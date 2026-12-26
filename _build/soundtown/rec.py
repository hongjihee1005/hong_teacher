"""영어 소리 마을 녹음. 준비: pip install onnx onnxruntime soundfile scipy, GitHub thewh1teagle/kokoro-onnx 배포본 model-files-v1.0의 kokoro-v1.0.fp16.onnx → k.onnx, voices-v1.0.bin → voices.bin,
huggingface onnx-community/Kokoro-82M-v1.0-ONNX-timestamped의 tokenizer.json, ffmpeg(rubberband). 목소리 af_heart(Kokoro 82M, Apache 2.0).
낱말만 넣으면 앞에 없는 소리가 붙으므로 앞 문장(CAR)을 읽힌 뒤 조용한 곳에서 자름. 낱소리는 낱말에서 모음 앞까지 잘라 0.18초쯤으로 늘임(더 늘이면 다른 소리로 들림). fap은 만들지 않음(좋지 않은 속어)."""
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
for o,s,L in (('h','hat',.18),('m','mat',.2),('n','nap',.18),('v','vat',.18),('f','fan',.18)):
    x=O[s];v=vowel(x,o in'mnv');O['_'+o]=fade(stretch(x[:v],max(1,L*SR/v)),.004,.02)
for k,p in {'w_a':'ɐ','w_in':'ɪn','w_on':'ˌɔn','w_and':'ænd','w_the':'ðʌ','w_has':'hæz'}.items(): O[k]=fade(word(p))
D='voice';os.makedirs(D,exist_ok=True);tot=0
for k,x in O.items():
    pk=np.abs(x).max();g=(.55 if k in('_c','_t','_p','_h','_f') else .8)/pk;sf.write('_o.wav',np.r_[np.zeros(240),x*g,np.zeros(480)],SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_o.wav','-ac','1','-b:a','48k','-write_xing','1',f'{D}/{k}.mp3'],check=True);tot+=os.path.getsize(f'{D}/{k}.mp3')
print(len(O),tot//1024,'KB')
