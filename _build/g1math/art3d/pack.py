#!/usr/bin/env python3
"""shoot.js가 찍은 그림 → grade1/math/img/<이름>.webp + pic.json(물건마다 너비·높이, 단위는 장면의 길이라 물건끼리 크기가 맞음). python3 pack.py <폴더>"""
import sys, json, pathlib, subprocess
from PIL import Image
src = pathlib.Path(sys.argv[1]); H = pathlib.Path(__file__).resolve().parent; out = H.parents[2] / 'grade1/math/img'; out.mkdir(parents=True, exist_ok=True)
R = json.loads((src / 'r.json').read_text()); J = H.parent / 'pic.json'; D = json.loads(J.read_text()) if J.exists() else {}
for k, r in R.items():
    im = Image.open(src / f'{k}.png').convert('RGBA'); u = 2 * r / im.width; b = im.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox(); im = im.crop(b)
    D[k] = [round(im.width * u, 2), round(im.height * u, 2)]; m = 520 if k in ('basket', 'plate', 'pond', 'tray', 'tray10', 'robot', 'car', 'castle', 'splank', 'ramp', 'clk', 'pd', 'pc', 'fc', 'flat', 'kilo', 'dsk', 'rug', 'bnch') else 300; q = min(1, m / im.width)
    im.resize((round(im.width * q), round(im.height * q)), Image.LANCZOS).save(out / f'{k}.webp', quality=86, method=5)
J.write_text(json.dumps(D)); print(D)
