import json,base64,hashlib,subprocess,numpy as np,soundfile as sf
from lines import L,P
from t import f0
from concurrent.futures import ThreadPoolExecutor
import os
# 말마다 다른 높이를 목소리의 가운데 높이로 맞춤(사람 목소리 울림은 그대로)
KEEP={('b','아웃'):1,('b','반칙'):1,('b','H4'):1,('a','H4'):1,('a','선 밟았어요'):1,('b','모둠끼리 모이세요'):1,('b','여기서'):1.12,('a','세이프'):.85}  # 높이를 바꾸면 발음이 흐려지는 말
MID={'a':238,'b':162}
def lev(a):
    v,k=a;f='out/%s_%s.wav'%(v,hashlib.md5(k.encode()).hexdigest()[:8]);g=f.replace('out/','lev/')
    if os.path.exists(g) and os.path.getmtime(g)>os.path.getmtime(f): return
    y,sr=sf.read(f,dtype='float32');m=f0(y,sr)[0];p=min(1.35,max(.74,MID[v]/m)) if m else 1
    p=KEEP.get((v,k),p)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af',f'rubberband=pitch={p:.4f}:formant=preserved:pitchq=quality',g],check=True)
os.makedirs('lev',exist_ok=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(lev,[(v,k) for v in 'ab' for k in L]))
A={}
for v in 'ab':
    x=[];m={};n=0
    for k in L:
        y,sr=sf.read('lev/%s_%s.wav'%(v,hashlib.md5(k.encode()).hexdigest()[:8]),dtype='float32')
        rm=np.sqrt((y[np.abs(y)>.02]**2).mean());y=np.tanh(y*.3/rm)*.9
        m[k]=[round(n/sr+.03,3),round(len(y)/sr+.06,3)];y=np.concatenate([np.zeros(int(.06*sr),'f'),y,np.zeros(int(.2*sr),'f')]);x.append(y);n+=len(y)
    sf.write('s.wav',np.concatenate(x),sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','s.wav','-af','highpass=f=120,equalizer=f=2800:t=q:w=1:g=3,alimiter=limit=.95','-ac','1','-ar','24000','-b:a','40k',f'web/s_{v}.mp3'],check=True)
    A[v]={'m':m}
g='data:image/webp;base64,'+base64.b64encode(open('/home/user/hong_teacher/_build/logo/logo96.webp','rb').read()).decode()
s=open('page.html').read().replace('{LOGO}',g).replace('{AUD}',json.dumps(A,ensure_ascii=False)).replace('{PLACES}',json.dumps(P,ensure_ascii=False)).replace('{SAY}',json.dumps({k:t for k,t in L.items() if k!=t},ensure_ascii=False))
open("web/index.html",'w').write(s);print(len(s))
