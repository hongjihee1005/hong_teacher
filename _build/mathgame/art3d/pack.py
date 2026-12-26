#!/usr/bin/env python3
"""찍은 png → 투명 webp(바닥을 아래에 맞춤). python3 pack.py <png 폴더>"""
import sys, pathlib
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent / 'img'; out.mkdir(exist_ok=True); W, H = 420, 330
for f in sorted(src.glob('*.png')):
    im = Image.open(f).convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 40 else 0); x0, y0, x1, y1 = a.getbbox()
    assert x0 > 0 and y0 > 0 and x1 < im.width and y1 < im.height, f'{f.stem}: 그림이 잘림'
    im = im.crop((max(0, x0 - 8), max(0, y0 - 4), min(im.width, x1 + 8), min(im.height, y1 + 12))); k = min(W / im.width, H / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c = Image.new('RGBA', (W, H)); c.paste(im, ((W - im.width) // 2, H - im.height)); c.save(out / f'{f.stem}.webp', quality=82, method=6)
print(len(list(out.glob('*.webp'))), sum(x.stat().st_size for x in out.glob('*.webp')) // 1024, 'KB')
