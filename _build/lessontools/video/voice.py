import json,sys,os
from supertonic import TTS
D=os.path.dirname(os.path.abspath(__file__));L=json.load(open(D+'/lines.json'))
os.makedirs(D+'/out/vo',exist_ok=True)
t=TTS(model='supertonic-3');st=t.get_voice_style(sys.argv[1] if len(sys.argv)>1 else 'F1')
man={}
for v,lines in L.items():
  for k,(cap,txt) in lines.items():
    wav,dur=t.synthesize(txt,voice_style=st,lang='ko',total_steps=10,speed=1.05,silence_duration=0.15)
    f=f'{D}/out/vo/{v}_{k}.wav';t.save_audio(wav,f);man[f'{v}_{k}']=float(dur[0]) if hasattr(dur,'__len__') else float(dur)
json.dump(man,open(D+'/out/vo/man.json','w'),ensure_ascii=False,indent=0);print(sum(man.values()),len(man))
