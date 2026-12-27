#!/usr/bin/env python3
"""covers.js가 찍은 PNG → _build/break/cover/<이름>.webp (긴 쪽 720px).   python3 covers.py PNG폴더"""
import pathlib, sys
from PIL import Image
O = pathlib.Path(__file__).resolve().parent / 'cover'; O.mkdir(exist_ok=True)
for f in sorted(pathlib.Path(sys.argv[1]).glob('*.png')):
    im = Image.open(f).convert('RGBA' if f.stem.startswith('board-') else 'RGB'); im.thumbnail((720, 720))
    im.save(O / (f.stem + '.webp'), quality=80, method=6); print(f.stem, im.size, (O / (f.stem + '.webp')).stat().st_size)
