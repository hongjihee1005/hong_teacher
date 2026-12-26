#!/usr/bin/env python3
"""책상 그림을 webp로: python3 pack2.py <폴더> → img/home/g<학년>-<과목>.webp (바닥 자리가 모두 같아 자르지 않음)"""
import sys, pathlib
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parents[3] / 'img/home'; n = 0
for f in sorted(src.glob('g?-*.png')): im = Image.open(f); im.crop((60, 0, im.width - 20, 840)).resize((720, 630), Image.LANCZOS).save(out / f'{f.stem}.webp', quality=84, method=5); n += 1
print(n, sum(x.stat().st_size for x in out.glob('g?-*.webp')) // 1024, 'KB')

def items(folder):
    """물건만 찍은 그림(ITEM=1): 가장자리를 잘라 300×220 아래 맞춤 → img/home/i<학년>-<과목>.webp"""
    for f in sorted(pathlib.Path(folder).glob('g?-*.png')):
        im = Image.open(f).convert('RGBA'); b = im.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox(); im = im.crop((max(0, b[0] - 6), max(0, b[1] - 6), b[2] + 6, b[3] + 8)); k = min(300 / im.width, 220 / im.height)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c = Image.new('RGBA', (300, 220)); c.paste(im, ((300 - im.width) // 2, 220 - im.height)); c.save(out / f'i{f.stem[1:]}.webp', quality=84, method=5)
if len(sys.argv) > 2: items(sys.argv[2])   # python3 pack2.py <책상 폴더> <물건 폴더>
