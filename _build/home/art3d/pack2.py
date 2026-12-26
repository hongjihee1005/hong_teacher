#!/usr/bin/env python3
"""책상 그림을 webp로: python3 pack2.py <폴더> → img/home/g<학년>-<과목>.webp (바닥 자리가 모두 같아 자르지 않음)"""
import sys, pathlib
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parents[3] / 'img/home'; n = 0
for f in sorted(src.glob('g?-*.png')): im = Image.open(f); im.crop((60, 0, im.width - 20, 840)).resize((720, 630), Image.LANCZOS).save(out / f'{f.stem}.webp', quality=84, method=5); n += 1
print(n, sum(x.stat().st_size for x in out.glob('g?-*.webp')) // 1024, 'KB')
