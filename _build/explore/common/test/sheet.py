#!/usr/bin/env python3
"""찍은 그림을 한 장으로: python3 sheet.py 폴더 접두어 출력.png [칸 수=4] [칸 폭=460]"""
import sys,glob,os
from PIL import Image,ImageDraw
d,pre,out=sys.argv[1:4];n=int(sys.argv[4]) if len(sys.argv)>4 else 4;W=int(sys.argv[5]) if len(sys.argv)>5 else 460
F=sorted(glob.glob(os.path.join(d,pre+'*.png')));I=[Image.open(f).convert('RGB') for f in F]
I=[i.resize((W,int(i.height*W/i.width)),Image.LANCZOS) for i in I];H=max(i.height for i in I)+16
o=Image.new('RGB',(W*n,H*((len(I)+n-1)//n)),'#fff');D=ImageDraw.Draw(o)
for k,(f,i) in enumerate(zip(F,I)):
    x,y=k%n*W,k//n*H;o.paste(i,(x,y+14));D.text((x+4,y+1),os.path.basename(f)[:-4],fill='#c00')
o.save(out);print(out,len(I))
