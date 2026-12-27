#!/usr/bin/env python3
"""과목 물건 그림을 webp로: ITEM=1 … shoot2.js <폴더> → python3 pack2.py <폴더> → img/home/i<학년>-<과목>.webp"""
import sys, pathlib
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parents[3] / 'img/home'

def items(folder):
    """물건만 찍은 그림(ITEM=1): 가장자리를 잘라 600×440 왼쪽 아래 맞춤 → img/home/i<학년>-<과목>.webp"""
    for f in sorted(pathlib.Path(folder).glob('[gpt]*-*.png')):
        im = Image.open(f).convert('RGBA'); b = im.getchannel('A').point(lambda v: 255 if v > 5 else 0).getbbox(); im = im.crop((max(0, b[0] - 6), max(0, b[1] - 6), b[2] + 6, b[3] + 8)); k = min(600 / im.width, 440 / im.height)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); c = Image.new('RGBA', (600, 440)); c.paste(im, (0, 440 - im.height)); c.save(out / (f'i{f.stem[1:]}.webp' if f.stem[0] == 'g' else f'{f.stem}.webp'), quality=84, method=5)
items(sys.argv[1])
