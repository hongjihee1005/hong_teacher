"""python3 pack.py <찍은 폴더> <그림 폴더 이름> → ../img/<이름>/*.webp (_i 물건은 둘레를 자름, _s 장면, _w 넓은 장면)"""
import sys
from pathlib import Path
from PIL import Image
S = Path(sys.argv[1]); O = Path(__file__).resolve().parent.parent / 'img' / sys.argv[2]; O.mkdir(parents=True, exist_ok=True)
for f in sorted(S.glob('*_[isw].png')):
    m = Image.open(f).convert('RGBA'); k = f.stem[-1]
    if k == 's': m.convert('RGB').resize((616, 440), Image.LANCZOS).save(O / (f.stem + '.webp'), quality=82, method=6)
    elif k == 'w': m.convert('RGB').resize((1200, 600), Image.LANCZOS).save(O / (f.stem + '.webp'), quality=82, method=6)
    else: m = m.crop(m.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox()); m.thumbnail((900, 420) if 'plank' in f.stem else (460, 460), Image.LANCZOS); m.save(O / (f.stem + '.webp'), quality=86, method=6)
print(sum(f.stat().st_size for f in O.iterdir()) // 1024, 'KB')
