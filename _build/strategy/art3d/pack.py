#!/usr/bin/env python3
"""찍은 png를 여백을 잘라 640×480 투명 webp로(바닥을 아래에 맞춤 — 메뉴의 선반에 놓이게). python3 pack.py <png 폴더> [이름…]"""
import sys, pathlib
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parents[3] / 'thinking/img'; (out / 's').mkdir(parents=True, exist_ok=True)
for f in [src / f'{n}.png' for n in sys.argv[2:]] or sorted(x for x in src.glob('*.png') if x.stem != 'all'):
    im = Image.open(f).convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 40 else 0); bx = a.getbbox()
    assert bx[0] > 0 and bx[1] > 0 and bx[2] < im.width and bx[3] < im.height, f'{f.stem}: 그림이 잘림'
    im = im.crop((max(0, bx[0] - 10), bx[1], min(im.width, bx[2] + 10), min(im.height, bx[3] + 14))); k = min(640 / im.width, 480 / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c = Image.new('RGBA', (640, 480)); c.paste(im, ((640 - im.width) // 2, 480 - im.height)); c.save(out / f'{f.stem}.webp', quality=84, method=6); c.resize((240, 180), Image.LANCZOS).save(out / f's/{f.stem}.webp', quality=80, method=6)
print('그림', len(list(out.glob('*.webp'))), sum(x.stat().st_size for x in out.glob('*.webp')) // 1024, 'KB')
