"""앱 그림(호루라기) → app/icon/*.png. python3 app/icon.py"""
from PIL import Image, ImageFilter
import pathlib
H=pathlib.Path(__file__).resolve().parent;O=H/'icon';O.mkdir(exist_ok=True)
w=Image.open(H.parent/'web/img/w0.webp').convert('RGBA');w=w.crop(w.getbbox())
def mk(n,k,f):
    N=1024;g=Image.new('RGB',(1,N))
    for y in range(N):
        t=y/N;g.putpixel((0,y),tuple(round(a+(b-a)*t) for a,b in zip((64,150,84),(20,70,36))))
    g=g.resize((N,N)).convert('RGBA');s=N*k/max(w.size);i=w.resize((round(w.width*s),round(w.height*s)),Image.LANCZOS)
    p=((N-i.width)//2+round(N*.01),(N-i.height)//2+round(N*.02));g.alpha_composite(i,p);g.convert('RGB').resize((n,n),Image.LANCZOS).save(O/f,optimize=True)
mk(512,.84,'i512.png');mk(192,.84,'i192.png');mk(180,.82,'apple.png');mk(512,.64,'mask.png')
