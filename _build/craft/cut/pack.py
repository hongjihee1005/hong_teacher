#!/usr/bin/env python3
"""달마다 만들기 (2) 찍은 도안에서 가장 큰 조각 하나를 오려 흰 테두리를 두른 투명 그림으로 → craft/img/<작품>.webp"""
import sys, pathlib, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
SRC = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(__file__).resolve().parents[3] / 'craft' / 'img'; OUT.mkdir(parents=True, exist_ok=True)
def cut(k):
    im = Image.open(SRC / f'{k}.png').convert('RGB'); a = np.asarray(im).astype(int)
    if k in ('treepop', 'cutearch', 'cutesnow'):     # 완성 그림(도안 쪽이 아님): 바탕색이 아닌 곳
        h = int((np.abs(a[:, 20] - a[20, 20]).max(1) < 6).nonzero()[0].max()) - 1; im = im.crop((0, 0, 1260, h)); a = a[:h]; ink = np.abs(a - a[20, 20]).max(2) > 5; ink[:4] = ink[-4:] = False; ink[:, :4] = ink[:, -4:] = False
    else:
        ink = (a.min(2) < 244)
        ink[:125] = False; ink[1690:] = False        # 도안 맨 위·아래 띠
    lab, n = nd.label(ink)                            # 이어진 조각마다
    best, bi = 0, 0
    for i, s in enumerate(nd.find_objects(lab), 1):
        ar = (s[0].stop - s[0].start) * (s[1].stop - s[1].start)
        if ar > best: best, bi = ar, i
    m = nd.binary_fill_holes(lab == bi)
    m = nd.binary_opening(m, iterations=2)
    r = 13; yy, xx = np.ogrid[-r:r+1, -r:r+1]
    big = nd.distance_transform_edt(~m) <= r
    al = Image.fromarray((big * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1))
    rgb = a.copy(); rgb[~m] = 255
    o = Image.fromarray(rgb.astype('uint8')).convert('RGBA'); o.putalpha(al)
    o = o.crop(al.getbbox()); s = min(1, 720 / max(o.size)); o = o.resize((round(o.width * s), round(o.height * s)), Image.LANCZOS)
    o.save(OUT / f'{k}.webp', quality=88, method=6); return o.size
for f in sorted(SRC.glob('*.png')): print(f.stem, cut(f.stem))
