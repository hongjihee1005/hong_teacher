#!/usr/bin/env python3
"""steps_rt.cpp가 만든 그림(1330×980, float32 RGBA)을 img/home/<이름>.webp로(600×440 왼쪽 아래 맞춤, pack2.py와 같음)
g++ -O3 -ffast-math -march=native -pthread steps_rt.cpp -o /tmp/rt && for k in p-dec p-same p-clock; do /tmp/rt $k /tmp/$k.pam 160; done; python3 pack_rt.py /tmp p-dec p-same p-clock"""
import sys, pathlib
import numpy as np
from PIL import Image
D, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).resolve().parents[3] / 'img/home'
for k in sys.argv[2:]:
    a = np.fromfile(D / f'{k}.pam', np.float32).reshape(980, 1330, 4); al = a[..., 3:]; rgb = np.where(al > 1e-4, a[..., :3] / np.maximum(al, 1e-4), 0)
    im = Image.fromarray((np.concatenate([rgb, al], 2).clip(0, 1) * 255 + .5).astype('uint8')); b = im.getchannel('A').point(lambda v: 255 if v > 5 else 0).getbbox(); im = im.crop((max(0, b[0] - 6), max(0, b[1] - 6), b[2] + 6, b[3] + 8)); r = min(600 / im.width, 440 / im.height)
    im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS); c = Image.new('RGBA', (600, 440)); c.paste(im, (0, 440 - im.height)); c.save(OUT / f'{k}.webp', quality=84, method=5)
