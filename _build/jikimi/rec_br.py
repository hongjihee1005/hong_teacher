"""breaks.py의 말을 여러 번 만들어 cb/에 둠: python rec_br.py <나눈 수> <몇째> [개수]. 쉬는 자리는 받아쓰기 시각으로 확인하고 길이를 맞춤."""
import sys,re,os,hashlib,numpy as np,sherpa_onnx as S
from t import tts,gen,f0
from lines import L
from breaks import B
from sp import emb
SOFT,HARD=.17,.38;SID={'a':1,'b':5};H=lambda s:re.sub(r'[^가-힣]','',s)
P=lambda v,k:'cb/%s_%s.npz'%(v,hashlib.md5(k.encode()).hexdigest()[:8])
A='asr/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
def asr(): return S.OfflineRecognizer.from_sense_voice(model=A+'model.int8.onnx',tokens=A+'tokens.txt',language='ko',use_itn=False,num_threads=1)
def hear(R,x,sr):
    y=np.concatenate([np.zeros(sr//2,'f'),x,np.zeros(sr//2,'f')]);s=R.create_stream();s.accept_waveform(sr,y);R.decode_stream(s);r=s.result
    return r.text,[(c,t-.5) for c,t in zip(r.tokens,r.timestamps)]
def gaps(x,sr,mn=.06,thr=.06):
    w=sr//100;r=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]);on=np.where(r>thr*np.percentile(r,90))[0];g=[];s=None
    for i in range(on[0],on[-1]+1):
        q=r[i]<=thr*np.percentile(r,90)
        if q and s is None:s=i
        if not q and s is not None:
            if (i-s)*.01>=mn:g.append([s/100,(i-s)/100])
            s=None
    # 숨소리로 갈라진 쉼은 하나로
    o=[]
    for a,d in g:
        if o and a-(o[-1][0]+o[-1][1])<=.05:o[-1][1]=a+d-o[-1][0]
        else:o.append([a,d])
    return o
def want(m):
    w=[];n=0
    for p in re.split('(/+|~)',m):
        if p[:1] in('/','~') and p:w.append((n,HARD if p=='//' else SOFT if p=='/' else -.12))
        else:n+=len(H(p))
    return w,n
def check(x,sr,m,tk):
    """→ (맞는지, 까닭, 쉼 길이를 맞춘 소리)"""
    g=gaps(x,sr);w,n=want(m);N=max(1,sum(len(H(c)) or len(re.sub(r'\D','',c)) for c,_ in tk));left=list(g);cut=[];bad=''
    for at,d in w:
        q=[z for z in left if abs(sum(len(H(c)) or len(re.sub(r'\D','',c)) for c,t in tk if t<z[0]+z[1]*.6)*n/N-at)<=1.3]
        if not q:
            if d>0:bad+='쉼없음%d '%at
            continue
        z=max(q,key=lambda z:z[1]);d=d if d>0 else min(-d,z[1]);left.remove(z);cut.append((z,d))
    b=[z for z in left if z[1]>.15]
    if b:bad+='엉뚱한쉼%s '%[round(z[1],2) for z in b]
    o=[];p=0
    for (a,l),d in sorted(cut,key=lambda c:c[0][0]):
        e=int((a+l)*sr);s=int(a*sr);k=int(d*sr)
        if l>d: h=k//2;f=min(h,240);u=x[s:s+h].copy();v=x[e-(k-h):e].copy();u[-f:]*=np.linspace(1,0,f);v[:f]*=np.linspace(0,1,f);o+=[x[p:s],u,v]
        else: mid=(s+e)//2;o+=[x[p:mid],np.zeros(max(0,k-(e-s)),'f'),x[mid:e]]
        p=e
    o.append(x[p:]);return not bad,bad,np.concatenate(o)
if __name__=='__main__':
    R=asr();T=tts(1);N=int(sys.argv[3]) if len(sys.argv)>3 else 6
    from pz0 import near
    for v,k in [(v,k) for k in B for v in SID][int(sys.argv[2])::int(sys.argv[1])]:
        if os.path.exists(P(v,k)):continue
        C=[];M=[];m=B[k];txt=re.sub(r'([,.])?/+',lambda z:z[1] or ',',m.replace('~',''))
        for i in range(N):
            x,sr=gen(T,txt+'.',SID[v],.84 if '남학생' not in k else .95,(16,20,24)[i%3]);e=np.where(np.abs(x)>.015)[0];x=x[max(0,e[0]-800):e[-1]+2500]
            h,tk=hear(R,x,sr);ok,bad,y=check(x,sr,m,tk);C.append(y);M.append([near(L[k],h),ok,f0(y,sr)[0],emb(y,sr)])
        np.savez(P(v,k),sr=sr,q=[z[0] for z in M],ok=[z[1] for z in M],f=[z[2] for z in M],e=[z[3] for z in M],**{'x%d'%i:x for i,x in enumerate(C)})
        print(v,k,'|',' '.join('%.2f%s'%(z[0],'O' if z[1] else 'x') for z in M),bad,flush=True)
