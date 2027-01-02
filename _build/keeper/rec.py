"""녹음한 목소리 셋(Supertonic 3, AI 음성). words.txt를 바꾸면 다시: 모델과 t.py·sp.py(목소리 견주기)가 있는 작업 폴더에서
python rec.py <저장소>/_build/keeper <나눈 수> <몇째> → cand/에 말마다 여러 번 만든 것(있는 것은 건너뜀, 더 만들려면 그 파일을 지우고 NUM=20)
python rec.py <저장소>/_build/keeper mix <목소리> → voice-<목소리>.mp3·json
말마다 따로 만들면 다른 사람처럼 들려서(2027-01-02 선생님), 여러 번 만들어 받아쓰기가 맞는 것 가운데 그 목소리의 평균(목소리 견주기 + 높이)에 가장 가까운 것만 씀. 높이를 크게 바꿔 맞추지 말 것."""
import sys,re,json,hashlib,subprocess,os,numpy as np,soundfile as sf
sys.path.insert(0,'.')
from t import tts,gen,f0
from sp import emb
K=sys.argv[1];SID={'a':3,'b':4,'c':9}
L=[];[L.append(t) for l in open(K+'/words.txt',encoding='utf-8') if l.strip() and l[0]!='#' for t in l.strip().split('|')[3].split('/') if t not in L]
L+=['%d분 뒤에'%n for n in(1,3,5,10)]
SAY=lambda t:re.sub(r'^(\d+)분',lambda m:{'1':'일','3':'삼','5':'오','10':'십'}[m[1]]+' 분',t)
P=lambda v,k:'cand/%s_%s.npz'%(v,hashlib.md5(k.encode()).hexdigest()[:8]);os.makedirs('cand',exist_ok=True)
if sys.argv[2]!='mix':
    import sherpa_onnx as S
    A='asr/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
    R=S.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='ko',use_itn=False,num_threads=1);T=tts(1);N=lambda s:re.sub(r'[^가-힣]','',SAY(s))
    for v,k in [(v,k) for v in SID for k in L][int(sys.argv[3])::int(sys.argv[2])]:
        if os.path.exists(P(v,k)): continue
        t=SAY(k);pre=k[0] in '135';C=[];M=[]
        for i in range(int(os.environ.get('NUM',8 if pre else 6))):
            x,sr=gen(T,t+(',' if pre else '.'),SID[v],.9,(12,16,20)[i%3]);e=np.where(np.abs(x)>.015)[0];x=x[max(0,e[0]-800):e[-1]+2500]
            y=np.concatenate([np.zeros(8000,'f'),x,np.zeros(8000,'f')]);s=R.create_stream();s.accept_waveform(sr,y);R.decode_stream(s)
            C.append(x);M.append([N(t)==N(s.result.text),f0(x,sr)[0],emb(x,sr)])
        np.savez(P(v,k),sr=sr,ok=[m[0] for m in M],f=[m[1] for m in M],e=[m[2] for m in M],**{'x%d'%i:x for i,x in enumerate(C)});print(v,k,sum(m[0] for m in M),flush=True)
else:
    v=sys.argv[3];D={k:np.load(P(v,k)) for k in L};Z=[k for k in L if k[0] not in '135']
    c=np.mean([e for k in Z for e in D[k]['e']],0);c/=np.linalg.norm(c);mf=np.median([f for k in Z for f in D[k]['f'] if f])
    X=[];m={};n=0;Q=[]
    for k in L:
        d=D[k];s=[(0 if d['ok'][i] else -1)+float(d['e'][i]@c)-.9*abs(np.log2(max(d['f'][i],30)/mf)) for i in range(len(d['f']))];i=int(np.argmax(s));y=d['x%d'%i];sr=int(d['sr']);f=d['f'][i]
        p=float(np.clip(mf/f,.94,1.06)) if f else 1
        sf.write('kt_%s.wav'%v,y,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','kt_%s.wav'%v,'-af',f'rubberband=pitch={p:.4f}:formant=preserved:pitchq=quality','ku_%s.wav'%v],check=True)
        y,sr=sf.read('ku_%s.wav'%v,dtype='float32');y=np.tanh(y*.2/np.sqrt((y[np.abs(y)>.02]**2).mean())*1.1)*.95
        Q.append((round(float(d['e'][i]@c),2),round(f*p),k,bool(d['ok'][i])));m[k]=[round(n/sr+.03,3),round(len(y)/sr+.06,3)];y=np.concatenate([np.zeros(int(.06*sr),'f'),y,np.zeros(int(.2*sr),'f')]);X.append(y);n+=len(y)
    sf.write('ks_%s.wav'%v,np.concatenate(X),sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','ks_%s.wav'%v,'-af','highpass=f=70,volume=2.2,alimiter=limit=.95:level=0','-ac','1','-ar','24000','-b:a','48k',K+'/voice-%s.mp3'%v],check=True)
    json.dump(m,open(K+'/voice-%s.json'%v,'w',encoding='utf-8'),ensure_ascii=False)
    F=[q[1] for q in Q];print(v,len(m),'가지 %.0f초'%(n/sr),'닮음 평균 %.2f'%np.mean([q[0] for q in Q]),'높이',round(mf),min(F),'~',max(F),'못 알아들음',[q[2] for q in Q if not q[3]],'가장 다른 것',sorted(Q)[:5])
