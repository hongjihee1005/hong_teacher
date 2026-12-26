#!/usr/bin/env python3
"""찍은 학교 그림을 webp로: python3 pack.py <폴더> → img/home/school.webp(불 끔)·school-on.webp(불 켬)"""
import sys, pathlib
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parents[3] / 'img/home'; out.mkdir(parents=True, exist_ok=True)
for a, b in (('off', 'school'), ('on', 'school-on')): Image.open(src / f'{a}.png').save(out / f'{b}.webp', quality=86, method=6); print(b, (out / f'{b}.webp').stat().st_size // 1024, 'KB')
