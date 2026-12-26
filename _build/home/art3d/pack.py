#!/usr/bin/env python3
"""찍은 학교를 첫 화면에 넣기: python3 pack.py <shoot3.js 폴더> a|b → img/home/school.webp·school-on.webp·pts.json. 그다음 apply_theme.py index.html"""
import shutil, sys, pathlib
from PIL import Image, ImageEnhance as I
src, k = pathlib.Path(sys.argv[1]), sys.argv[2]; here = pathlib.Path(__file__).resolve().parent; out = here.parents[2] / 'img/home'
for t in ('', '-on'):
    a = Image.open(src / f'{k}{t}.png'); r = I.Brightness(I.Color(a.convert('RGB')).enhance(1.22)).enhance(1.05); r.putalpha(a.getchannel('A')); r.save(out / f'school{t}.webp', quality=86, method=6)
shutil.copy(src / f'{k}.json', here / 'pts.json')
