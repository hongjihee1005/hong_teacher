"""영어 소리 마을 녹음. 준비: pip install onnx onnxruntime soundfile scipy, GitHub thewh1teagle/kokoro-onnx 배포본 model-files-v1.0의 kokoro-v1.0.fp16.onnx → k.onnx, voices-v1.0.bin → voices.bin,
huggingface onnx-community/Kokoro-82M-v1.0-ONNX-timestamped의 tokenizer.json, ffmpeg(rubberband). 목소리 af_heart(Kokoro 82M, Apache 2.0).
낱말만 넣으면 앞에 없는 소리가 붙으므로 앞 문장(CAR)을 읽힌 뒤 조용한 곳에서 자름. 낱소리는 낱말에서 모음 앞까지 잘라 0.18초쯤으로 늘임(더 늘이면 다른 소리로 들림). fap은 만들지 않음(좋지 않은 속어).
이미 있는 파일은 건드리지 않음 — 다시 만들려면 그 mp3를 지우고 돌릴 것. 글자를 더하면 I_ON·I_RI처럼 표를 더함."""
import onnx,onnxruntime as ort,numpy as np,json,os,soundfile as sf
from onnx import helper,TensorProto
if not os.path.exists('kd.onnx'):
    m=onnx.load('k.onnx');t=[v for v in m.graph.value_info if v.name=='/encoder/Clip_output_0'];m.graph.output.append(helper.make_tensor_value_info('/encoder/Clip_output_0',TensorProto.FLOAT,None));onnx.save(m,'kd.onnx')
try: S=ort.InferenceSession('kd.onnx',providers=['CPUExecutionProvider'])
except Exception as e:
    print(str(e)[:200]);m=onnx.load('kd.onnx');m.graph.output[-1].type.tensor_type.elem_type=TensorProto.FLOAT16;onnx.save(m,'kd.onnx');S=ort.InferenceSession('kd.onnx',providers=['CPUExecutionProvider'])
V=json.load(open('tokenizer.json'))['model']['vocab'];ST=np.load('voices.bin')
def say(ph,voice='af_heart',speed=1.):
    ids=[V[c] for c in ph];st=ST[voice][len(ids)-1].astype(np.float32).reshape(1,256)
    a,d=S.run(None,{'tokens':np.array([[0]+ids+[0]],dtype=np.int64),'style':st,'speed':np.array([speed],dtype=np.float32)})
    d=np.array(d).ravel().astype(int);e=np.cumsum(d)*600;return a.ravel(),[(c,int(s),int(t)) for c,s,t in zip('^'+ph+'$',np.r_[0,e[:-1]],e)]
import subprocess
from scipy.signal import butter,sosfiltfilt
SR=24000;CAR='plˈiz lˈɪsən ænd ɹᵻpˈit ˈæftəɹ mˌi. '
ON={'c':'k','h':'h','b':'b','m':'m','f':'f','p':'p','v':'v','n':'n','t':'t'};RI={'at':'ˈæt','an':'ˈæn','ap':'ˈæp'}
def env(x,lo,hi,h=120,w=360):
    y=sosfiltfilt(butter(4,[lo,hi],'band',fs=SR,output='sos'),x);y=np.convolve(y*y,np.ones(w)/w,'same')[::h];return np.sqrt(y+1e-12)
def word(ph,sp=.8,voice='af_heart'):
    a,s=say(CAR+ph+'.',voice,sp);n=len(CAR)+1;t=s[n][1];e=env(a,80,8000)
    # 앞말과 낱말 사이 가장 조용한 곳 → 소리가 커지는 곳
    lo=(t-9600)//120;q=lo+int(np.argmin(e[lo:t//120+1]));th=max(e[q]*3,e[t//120:].max()*.02);st=q+int(np.argmax(e[q:]>th))
    last=np.where(e>e.max()*.012)[0][-1]
    return a[max(0,st*120-240):min(len(a),last*120+1200)]
def fade(x,i=.004,o=.012):
    x=x.copy();n=int(i*SR);m=int(o*SR);x[:n]*=np.linspace(0,1,n);x[-m:]*=np.linspace(1,0,m);return x
def vowel(x,voiced):
    e=env(x,700,3000) if voiced else env(x,90,420);return int(np.argmax(e>e.max()*(.42 if voiced else .3)))*120
def stretch(x,r):
    sf.write('_a.wav',x,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_a.wav','-af',f'rubberband=tempo={1/r:.4f}:transients=smooth:formant=preserved','-ar','24000','_b.wav'],check=True);return sf.read('_b.wav')[0]
O={}
for r,p in RI.items(): O[r]=fade(word(p))
SRC={'c':'at','h':'at','b':'at','m':'at','f':'an','p':'an','v':'an','n':'ap','t':'ap'}
for o,k in ON.items():
    for r,p in RI.items():
        if o+r=='fap': continue
        O[o+r]=fade(word(k+p))
for o,k in ON.items():
    x=O[o+SRC[o]];v=vowel(x,o in'mnvb');
    if o in'mnv': y=stretch(x[:v],max(1,.42*SR/v))
    elif o in'fh': y=stretch(x[:v],max(1,.36*SR/v))
    elif o=='b': y=x[:v+1300]
    else: y=x[:v]
    O['_'+o]=fade(y,.004,.03);print(o,'자음 길이',round(v/SR*1000),'ms →',round(len(y)/SR*1000))
x=O['at'];O['_a']=fade(stretch(x[int(.03*SR):int(.17*SR)],2.4),.02,.06)
for k,t in {'s1':'ɐ kˈæt.','s2':'ɐ kˈæt ɪn ɐ kˈæp.','s3':'ɐ kˈæn ˌɔn ɐ mˈæt.','s4':'ɐ fˈæn ɪn ɐ vˈæn.','s5':'ɐ bˈæt ænd ɐ hˈæt.','s6':'ðə kˈæt hæz ɐ nˈæp.'}.items():
    a,s=say(t,'af_heart',.85);e=np.where(np.abs(a)>.01)[0];O[k]=fade(a[max(0,e[0]-600):e[-1]+1500])
# 짧은 i 골목: 첫소리 × 고를 수 있는 끝소리
I_ON={'p':'p','w':'w','b':'b','d':'d','f':'f','l':'l','z':'z','r':'ɹ','s':'s'};I_RI={'ig':'ˈɪɡ','in':'ˈɪn','ip':'ˈɪp'}
for r,p in I_RI.items(): O[r]=fade(word(p))
# (fot은 나쁜 말처럼 들려 만들지 않음) 짧은 o 골목: 미국식 ɑ로 맞춤(dog·log·fog도 — 사전에 두 가지가 있어 골목 안에서 모음이 같게)
O_ON={'p':'p','h':'h','d':'d','c':'k','l':'l','f':'f','j':'ʤ','m':'m','t':'t'};O_RI={'ot':'ˈɑt','og':'ˈɑɡ','op':'ˈɑp'}
for r,p in O_RI.items(): O[r]=fade(word(p))
for ons,rs in (('phdc',('ot','at','op')),('dlfj',('og','ig','op')),('mthp',('op','ip','og'))):
    for o in ons:
        for r in rs:
            if o+r not in O and not os.path.exists(f'voice/{o+r}.mp3'): O[o+r]=fade(word(O_ON[o]+{**RI,'ig':'ˈɪɡ','ip':'ˈɪp',**O_RI}[r]))
jog=O.get('jog');jog=word('ʤˈɑɡ') if jog is None else jog;x=jog;v=vowel(x,0);O['_j']=fade(x[:v+500],.004,.03);x=O['op'] if 'op' in O else word('ˈɑp');O['_o']=fade(stretch(x[int(.03*SR):int(.15*SR)],2.3),.02,.06)
for k,t in {'u1':'ɐ dˈɑɡ, ˈɑn ɐ lˈɑɡ.','u2':'hˈɑp, dˈɑɡ, hˈɑp!','u3':'ðə dˈɑɡ hæz ɐ pˈɑt.','u4':'ɐ hˈɑt pˈɑt!','u5':'pˈɑp, pˈɑp, pˈɑp!','u6':'ɐ dˈɑɡ ˈɔn ɐ kˈɑt.'}.items():
    a,s=say(t,'af_heart',.7 if k=='u6' else .85);e=np.where(np.abs(a)>.01)[0];O[k]=fade(a[max(0,e[0]-600):e[-1]+1500])
# 짧은 e 골목. 아래대로 한 번에 만들면 e가 a처럼 들리는 것이 많음(net→gnat, bed→bad). 지금 mp3는 앞 문장을 pin과 같은 것('…ˈæftəɹ mˌi, wˈʌn mˈɔɹ tˈIm. ')으로 바꾸고 빠르기 .75~1을 견주어 고른 것이니 지우지 말 것.
# vet·vat·ven은 'aɪ sˈi ɐ ' 뒤에서 잘랐고(앞에 'I see a'를 붙여 구별되는지 확인), et·en·ed·_e는 hˈɛt·hˈɛn·hˈɛd의 h 뒤를 자름.
E_ON={'n':'n','j':'ʤ','w':'w','v':'v','p':'p','h':'h','t':'t','m':'m','b':'b','r':'ɹ','f':'f'};E_RI={'et':'ˈɛt','en':'ˈɛn','ed':'ˈɛd','ad':'ˈæd'}
for r,p in E_RI.items(): O[r]=fade(word(p))
for ons,rs in (('njwv',('et','at','en')),('phtm',('en','in','an')),('brfw',('ed','ad','en'))):
    for o in ons:
        for r in rs:
            if o+r not in O and not os.path.exists(f'voice/{o+r}.mp3'): O[o+r]=fade(word(E_ON[o]+{**RI,'in':'ˈɪn',**E_RI}[r]))
x=O['ed'];O['_e']=fade(stretch(x[int(.03*SR):int(.13*SR)],2.4),.02,.06)
for k,t in {'v1':'ɐ ɹˈɛd hˈɛn.','v2':'ɐ hˈɛn ɪn ɐ ʤˈɛt.','v3':'ɐ hˈɛn ɪn ɐ nˈɛt!','v4':'ɐ wˈɛt hˈɛn!','v5':'ðə vˈɛt fˈɛd ðə hˈɛn.','v6':'ɐ hˈɛn ɪn ɐ bˈɛd.'}.items():
    a,s=say(t,'af_heart',.85);e=np.where(np.abs(a)>.01)[0];O[k]=fade(a[max(0,e[0]-600):e[-1]+1500])
# n 앞의 i는 e처럼 들리기 쉬워(pin → pen) 앞 문장을 바꿔 가장 또렷한 것을 고름
_C=CAR
for w,c,sp in (('pin','plˈiz lˈɪsən ænd ɹᵻpˈit ˈæftəɹ mˌi, wˈʌn mˈɔɹ tˈIm. ',.75),('bin','ðə nˈɛkst wˈɜɹd ɪz spˈɛld wɪð ˈI. ðə wˈɜɹd ɪz. ',.75),('fin','ðə nˈɛkst wˈɜɹd ɪz spˈɛld wɪð ˈI. ðə wˈɜɹd ɪz. ',.85)): CAR=c;O[w]=fade(word(w[0]+'ˈɪn',sp))
CAR=_C
for ons,rs in (('pwbd',('ig','in','ip')),('pfbw',('in','an','ip')),('lzrs',('ip','ap','in'))):
    for o in ons:
        for r in rs:
            if o+r not in O: O[o+r]=fade(word(I_ON[o]+{**RI,**I_RI}[r]))
for o,w,L in (('l','lip',.2),('r','rip',.18),('z','zip',.2),('s','sip',.2)):
    x=O[w];v=vowel(x,o in'wlrz');O['_'+o]=fade(stretch(x[:v],max(1,L*SR/v)),.004,.02);print(o,round(v/SR*1000),'ms')
for o,x in (('w',word('wˈɪɡ',.7)),('d',O['dig']),('g',word('ɡˈɪɡ'))): v=vowel(x,1);O['_'+o]=fade(x[:v+(700 if o=='w' else 1300)],.004,.03);print(o,round(v/SR*1000),'ms')
x=O['ip'];O['_i']=fade(stretch(x[int(.03*SR):int(.12*SR)],2.6),.02,.06)
for k,t in {'t1':'ɐ bˈɪɡ pˈɪɡ.','t2':'ɐ pˈɪɡ ɪn ɐ wˈɪɡ.','t3':'dˈɪɡ, pˈɪɡ, dˈɪɡ!','t4':'ɐ bˈɪɡ ɹˈɪp!','t5':'ɐ pˈɪn ɪn ðə wˈɪɡ.','t6':'ðə pˈɪɡ hæz ɐ sˈɪp.'}.items():
    a,s=say(t,'af_heart',.85);e=np.where(np.abs(a)>.01)[0];O[k]=fade(a[max(0,e[0]-600):e[-1]+1500])
for o,s,L in (('h','hat',.18),('m','mat',.2),('n','nap',.18),('v','vat',.18),('f','fan',.18)):
    x=O[s];v=vowel(x,o in'mnv');O['_'+o]=fade(stretch(x[:v],max(1,L*SR/v)),.004,.02)
for k,p in {'w_a':'ɐ','w_in':'ɪn','w_on':'ˌɔn','w_and':'ænd','w_the':'ðʌ','w_has':'hæz'}.items(): O[k]=fade(word(p))
D='voice';os.makedirs(D,exist_ok=True);tot=0
for k,x in O.items():
    if os.path.exists(f'{D}/{k}.mp3'): continue
    pk=np.abs(x).max();g=(.55 if k in('_c','_t','_p','_h','_f','_s') else .8)/pk;sf.write('_o.wav',np.r_[np.zeros(240),x*g,np.zeros(480)],SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_o.wav','-ac','1','-b:a','48k','-write_xing','1',f'{D}/{k}.mp3'],check=True);tot+=os.path.getsize(f'{D}/{k}.mp3')
print(len(O),tot//1024,'KB')

"""짧은 u와 바꾼 낱말(2026-12-26): 낱말은 앞 문장 세 가지(CAR) × 빠르기 .75·.85·1을 받아쓰기 프로그램으로 견주어 고름. 거의 모두 첫째 앞 문장에 .75나 .85(rig·ran·yap·cab은 둘째 앞 문장 .85, hig·mig·vab은 1).
끝소리 ug·um·am·ab은 h+끝소리에서 h 뒤를, un은 fun에서 f 뒤를 자름. 낱소리 u는 ug 가운데를 늘임, y는 yum에서 자름. 이야기 x3·x5는 한 문장으로 읽히면 뭉개져 낱말 녹음을 이어 붙임(x5 앞 a = w_a), x4는 앞 문장을 붙여 읽힌 뒤 자름."""

"""섞어 읽기 골목(2026-12-26): bag은 둘째 앞 문장 .85, pit은 첫째 앞 문장 .75, hut은 'A small house is called a.' 뒤 .8(다른 앞 문장에서는 hot처럼 들리기 쉬움). ag·ut·it은 h+끝소리에서 h 뒤를 자름. 이야기 y1~y6은 'Please read this sentence.'를 붙여 읽힌 뒤 자름(.8, y6만 .85)."""

"""2~5단계(2026-12-26): 낱말 67개는 앞 문장 셋 × 빠르기를 차례로 만들어 받아쓰기가 맞는 첫 녹음을 씀(ʃ sh, ʧ ch, θ th, A 긴 a, I 긴 i, O 긴 o). 낱소리 _sh·_ch는 ship·chip, _th는 thin에서 모음 앞까지.
긴 모음은 모음만 읽힌 것(_aL A, _iL I, _oL O, _eL i, _uL ju, _oo u). 이야기 b·c·d·f 1~6은 'Please read this sentence.' 뒤 .8, d5(Home, mule, home!)만 낱말 셋을 이어 붙임."""

"""밤 장터(2026-12-26): 뜻 없는 말 19개와 box·quilt는 첫째 앞 문장 .75(wug·shap·chun·voon은 .85, snop은 둘째 앞 문장 .85). 낱소리 _q는 quilt에서 모음 앞까지(kw), _x는 box에서 모음 뒤(ks). fum은 thumb처럼 들려 만들지 않음."""
