import sherpa_onnx as S,numpy as np,time
D='/tmp/claude-0/s/982569230208/scratchpad/tts/m/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
def tts(th=3):
    return S.OfflineTts(S.OfflineTtsConfig(model=S.OfflineTtsModelConfig(supertonic=S.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=th,provider='cpu')))
def gen(T,t,sid,sp=1.0,n=16):
    g=S.GenerationConfig();g.sid=sid;g.num_steps=n;g.speed=sp;g.extra['lang']='ko';a=T.generate(t,g);return np.array(a.samples,dtype=np.float32),a.sample_rate
def f0(x,sr):
    r=[];w=int(.04*sr)
    for i in range(0,len(x)-w,w):
        y=x[i:i+w];
        if np.sqrt((y**2).mean())<.03:continue
        y=y-y.mean();c=np.correlate(y,y,'full')[w-1:];a,b=int(sr/450),int(sr/70);k=a+c[a:b].argmax()
        if c[k]>.45*c[0]:r.append(sr/k)
    return (np.median(r),np.percentile(r,90)-np.percentile(r,10)) if r else (0,0)
if __name__=='__main__':
    T=tts()
    for s in range(10):
        t=time.time();x,sr=gen(T,'보물 창고랑 탑 꼭대기까지 가 보자! 수수께끼라면 계산으로 풀 수 있을 거야.',s);print(s,sr,'길이 %.1f'%(len(x)/sr),'F0 %.0f 폭 %.0f'%f0(x,sr),'계산 %.1fs'%(time.time()-t),flush=True)
