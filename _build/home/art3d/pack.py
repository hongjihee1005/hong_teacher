#!/usr/bin/env python3
"""찍은 학교 그림을 첫 화면에 넣기: python3 pack.py <shoot3.js 폴더> [a b …] → img/home/school-<k>.webp·-on·-s(고르기 작은 그림), pts/<k>.json. 그다음 apply_theme.py index.html"""
import shutil, sys, pathlib
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageEnhance as I
src = pathlib.Path(sys.argv[1]); here = pathlib.Path(__file__).resolve().parent; out = here.parents[2] / 'img/home'
def one(k):
    for t in ('', '-on'):
        a = Image.open(src / f'{k}{t}.png'); r = I.Brightness(I.Color(a.convert('RGB')).enhance(1.22)).enhance(1.05); r.putalpha(a.getchannel('A')); r.save(out / f'school-{k}{t}.webp', quality=86, method=6)
        if not t: r.resize((320, 300), Image.LANCZOS).save(out / f'school-{k}-s.webp', quality=82, method=6)
    shutil.copy(src / f'{k}.json', here / 'pts'); return k, sum(x.stat().st_size for x in out.glob(f'school-{k}*')) // 1024
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: print(*ex.map(one, sys.argv[2:] or 'abcdef'))
