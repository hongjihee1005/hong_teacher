import json,sys,os,re,hashlib,subprocess,difflib,numpy as np,soundfile as sf,sherpa_onnx as S
from t import tts,gen
i,n=int(sys.argv[1]),int(sys.argv[2]);D=json.load(open('lines.json'));os.makedirs('out',exist_ok=True)
A='asr/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
R=S.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='ko',use_itn=False,num_threads=2);T=tts(2)
SID={'tori':(1,1.05),'momo':(8,1.0),'nar':(4,.95)};N=lambda s:re.sub(r'[^가-힣0-9]','',s)
for j,(k,t) in enumerate(D.items()):
    if j%n!=i:continue
    h='out/'+hashlib.md5(k.encode()).hexdigest()[:10]
    if os.path.exists(h+'.json'):continue
    best=None
    for tr in range(3):
        sid,sp=SID[k.split(':')[0]];x,sr=gen(T,t,sid,sp,16+tr*4);s=R.create_stream();s.accept_waveform(sr,x);R.decode_stream(s);q=difflib.SequenceMatcher(None,N(t),N(s.result.text)).ratio()
        if best is None or q>best[0]:best=(q,s.result.text,x)
        if q>=.93:break
    q,txt,x=best;e=np.where(np.abs(x)>.01)[0];x=x[max(0,e[0]-1500):e[-1]+4000];x=x/np.abs(x).max()*.9;sf.write(h+'.wav',x,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',h+'.wav','-af','acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5','-ac','1','-ar','24000','-b:a','48k',h+'.mp3'],check=True)
    json.dump([k,t,q,txt,len(x)/sr],open(h+'.json','w'),ensure_ascii=False)
