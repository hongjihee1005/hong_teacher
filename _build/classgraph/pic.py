#!/usr/bin/env python3
"""그림그래프 만들기의 그림 24장(2026-12-28): 1학년 수학 물건 그림(grade1/math/img)에서 바닥 그림자를 떼고 둘레를 잘라 pic/에 둠.
    python3 -B _build/classgraph/pic.py     # 그림을 바꿀 때만(pillow·numpy 필요). 이름과 차례는 picto.js의 PIC"""
import pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFilter
H = pathlib.Path(__file__).resolve().parent; S = H.parents[1] / 'grade1/math/img'
L = 'straw apple mandarin melon2 cookie pizza note ball2 balloon gift robot duck ta flw clov acorn shell octo bus cup btn cir trb'.split()
def save(im, n):
    im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()); im.thumbnail((150, 150), Image.LANCZOS)
    c = Image.new('RGBA', (160, 160)); c.paste(im, ((160 - im.width) // 2, (160 - im.height) // 2)); c.save(H / f'pic/{n}.webp', quality=86, method=6)
def clean(n):
    a = np.array(Image.open(S / f'{n}.webp').convert('RGBA')); solid = Image.fromarray(((a[..., 3] > 215) * 255).astype('uint8'))
    near = np.array(solid.filter(ImageFilter.MaxFilter(3))) > 0; a[..., 3] = np.where(near, a[..., 3], 0); return Image.fromarray(a)
for n in L: save(clean(n), n)
f = clean('ciy').resize((600, 600), Image.LANCZOS); d = ImageDraw.Draw(f); k = '#5B3A12'
for x in (215, 385): d.ellipse((x - 24, 215, x + 24, 285), fill=k)
d.arc((185, 220, 415, 430), 25, 155, fill=k, width=24); save(f, 'face')
