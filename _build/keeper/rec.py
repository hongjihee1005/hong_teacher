"""컴퓨터에 한국어 목소리가 없거나 막힐 때 쓰는 녹음(Supertonic 3, AI 음성). words.txt를 바꾸면 다시: 모델과 t.py가 있는 작업 폴더에서
python rec.py <저장소>/_build/keeper <나눈 수> <몇째> (out/에 wav) → python rec.py <저장소>/_build/keeper mix (voice.mp3·voice.json)."""
import sys,re,json,hashlib,subprocess,difflib,os,numpy as np,soundfile as sf
sys.path.insert(0,'.')
from t import tts,gen,f0
K=sys.argv[1]
L=[];[L.append(t) for l in open(K+'/words.txt',encoding='utf-8') if l.strip() and l[0]!='#' for t in l.strip().split('|')[3].split('/') if t not in L]
L+=['%d분 뒤에'%n for n in(1,3,5,10)]
SAY=lambda t:re.sub(r'^(\d+)분',lambda m:{'1':'일','3':'삼','5':'오','10':'십'}[m[1]]+' 분',t)
P=lambda k:'kout/%s.wav'%hashlib.md5(k.encode()).hexdigest()[:8]
os.makedirs('kout',exist_ok=True);os.makedirs('klev',exist_ok=True)
if sys.argv[2]!='mix':
    import sherpa_onnx as S
    A='asr/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
    R=S.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='ko',use_itn=False,num_threads=1);T=tts(1);N=lambda s:re.sub(r'[^가-힣]','',s)
    for k in L[int(sys.argv[3])::int(sys.argv[2])]:
        if os.path.exists(P(k)): continue
        t=SAY(k);b=None
        for n in(16,20,24,28):
            x,sr=gen(T,t+('.' if k[0] not in '135' else ','),1,.9,n);e=np.where(np.abs(x)>.015)[0];x=x[max(0,e[0]-800):e[-1]+2500]
            y=np.concatenate([np.zeros(6000,'f'),x,np.zeros(6000,'f')]);s=R.create_stream();s.accept_waveform(sr,y);R.decode_stream(s);h=s.result.text
            q=difflib.SequenceMatcher(None,N(t),N(h)).ratio()
            if b is None or q>b[0]: b=(q,h,x)
            if q>=.97: break
        sf.write(P(k),b[2]/np.abs(b[2]).max()*.9,sr);print('%.2f'%b[0],k,'|',b[1],'%.0f'%f0(b[2],sr)[0],flush=True)
else:
    X=[];m={};n=0
    for k in L:
        g=P(k).replace('kout','klev');y,sr=sf.read(P(k),dtype='float32');f=f0(y,sr)[0];p=min(1.25,max(.8,238/f)) if f else 1
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',P(k),'-af',f'rubberband=pitch={p:.4f}:formant=preserved:pitchq=quality',g],check=True)
        y,sr=sf.read(g,dtype='float32');y=np.tanh(y*.3/np.sqrt((y[np.abs(y)>.02]**2).mean()))*.9
        m[k]=[round(n/sr+.03,3),round(len(y)/sr+.06,3)];y=np.concatenate([np.zeros(int(.06*sr),'f'),y,np.zeros(int(.2*sr),'f')]);X.append(y);n+=len(y)
    sf.write('ks.wav',np.concatenate(X),sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','ks.wav','-af','highpass=f=120,equalizer=f=2800:t=q:w=1:g=3,alimiter=limit=.95','-ac','1','-ar','24000','-b:a','40k',K+'/voice.mp3'],check=True)
    json.dump(m,open(K+'/voice.json','w',encoding='utf-8'),ensure_ascii=False);print(len(m),'가지','%.0f초'%(n/sr))
