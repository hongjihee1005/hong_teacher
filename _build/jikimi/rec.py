import sys,re,json,difflib,hashlib,subprocess,numpy as np,soundfile as sf,sherpa_onnx as S
from t import tts,gen,f0
from lines import L,X
v,part=sys.argv[1],int(sys.argv[2]);sid,sp={'a':(1,.84),'b':(5,.84)}[v]
A='asr/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
R=S.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='ko',use_itn=False,num_threads=1);T=tts(1)
F=lambda s:s.replace(' ','').replace('10분','십분').replace('5분','오분').replace('1분','일분')
N=lambda s:re.sub(r'[^가-힣0-9]','',F(s))
for j,(k,t) in enumerate(L.items()):
    if j%2!=part or __import__('os').path.exists('out/%s_%s.wav'%(v,hashlib.md5(k.encode()).hexdigest()[:8])): continue
    best=None
    for n in (16,20,24,28):
        x,sr=gen(T,t+'.',sid,sp,n);e=np.where(np.abs(x)>.015)[0];x=x[max(0,e[0]-800):e[-1]+2500]
        y=np.concatenate([np.zeros(6000,'f'),x,np.zeros(6000,'f')]);s=R.create_stream();s.accept_waveform(sr,y);R.decode_stream(s);h=s.result.text
        q=1.0 if N(h)==X.get(k) else difflib.SequenceMatcher(None,N(t),N(h)).ratio()
        if best is None or q>best[0]: best=(q,h,x)
        if q>=.95 or k[0].isdigit() and N(h)==k: q=best[0]; break
    q,h,x=best;f='out/%s_%s.wav'%(v,hashlib.md5(k.encode()).hexdigest()[:8]);sf.write(f,x/np.abs(x).max()*.9,sr)
    print(v,'%.2f'%q,k,'|',h,'%.1f'%(len(x)/sr),'%.0f'%f0(x,sr)[0],flush=True)
