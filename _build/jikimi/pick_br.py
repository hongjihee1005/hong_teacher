"""cb/에서 고르기: 받아쓰기가 맞고, 정한 자리에서만 쉬고, 그 목소리의 평균에 가장 가까운 것 → out/. python pick_br.py <a|b>"""
import difflib,soundfile as sf
from rec_br import *
from pz0 import F
RR=asr();MID={'a':238,'b':162}
def sure(x,sr,m,k):
    # 쉰 뒤만 받아써서 정말 그 낱말 사이인지('보/고'처럼 낱말 가운데가 벌어진 것을 거름)
    t=F(L[k]);w,_=want(m);g=sorted(sorted([z for z in gaps(x,sr) if z[1]>.13],key=lambda z:-z[1])[:len(w)]);need=[a for a,d in w if d>0];got=[]
    for z in g:
        h=F(hear(RR,x[int((z[0]+z[1]-.03)*sr):],sr)[0]);got.append(max(range(1,len(t)),key=lambda a:(difflib.SequenceMatcher(None,t[a:],h).ratio()+(.2 if h[:1]==t[a] else 0))))
    return set(need)<=set(got) and set(got)<={a for a,_ in w}
K=lambda v,k:'%s_%s.wav'%(v,hashlib.md5(k.encode()).hexdigest()[:8])
os.makedirs('out_old',exist_ok=True)
for v in sys.argv[1]:
    E=[]
    for k in [k for k in L if k not in B and not re.match(r'(H|M)|\d',k)][::3]:
        y,sr=sf.read('lev/'+K(v,k),dtype='float32');E.append(emb(y,sr))
    c=np.mean(E,0);c/=np.linalg.norm(c);base=np.mean([e@c for e in E]);R=[]
    for k in list(B):
        if not os.path.exists(P(v,k)):print('없음',v,k);continue
        d=dict(np.load(P(v,k)));d['ok']=list(d['ok']);sr=int(d['sr'])
        if k in B:
            d['ok']=list(d['ok'])
            for i in range(len(d['f'])):
                d['ok'][i],_,d['x%d'%i]=check(d['x%d'%i],sr,B[k],hear(RR,d['x%d'%i],sr)[1])
        s=[(float(d['q'][i])-1)*3+(0 if d['ok'][i] else -2)+float(d['e'][i]@c)-.9*abs(np.log2(max(d['f'][i],30)/MID[v])) for i in range(len(d['f']))];O=sorted(range(len(s)),key=lambda i:-s[i]);G=[i for i in O if d['ok'][i] and (k not in B or not want(B[k])[0] or sure(d['x%d'%i],sr,B[k],k))] if k in B else O;i=(G or O)[0];d['ok'][i]=bool(G)
        o='out/'+K(v,k)
        if not os.path.exists('out_old/'+K(v,k)):os.rename(o,'out_old/'+K(v,k))
        y=d['x%d'%i];sf.write(o,y/np.abs(y).max()*.9,int(d['sr']));R.append((bool(d['ok'][i]),round(float(d['q'][i]),2),round(float(d['e'][i]@c),2),round(float(d['f'][i])),round(len(y)/int(d['sr']),2),k))
    print(v,'기존 닮음 %.2f'%base,'새것 %.2f'%np.mean([r[2] for r in R]));[print('  확인',r) for r in R if not r[0] or r[1]<.95 or r[2]<base-.12]
