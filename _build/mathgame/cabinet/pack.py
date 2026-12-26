#!/usr/bin/env python3
"""찍은 게임기 png → 여백을 자른 webp와 자리(rects.json, 그림에 대한 %). python3 pack.py <임시 폴더>"""
import json, pathlib, sys
from PIL import Image
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent; r = json.loads((src / 'rects.json').read_text()); r.pop('W'); r.pop('H')
for f in sorted(src.glob('g?.png')):
    im = Image.open(f).convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 150 else 0); x0, y0, x1, y1 = a.getbbox(); y1 = min(im.height, y1 + 22); im = im.crop((x0, y0, x1, y1))
    J = {k: [round((v[0] - x0) / (x1 - x0) * 100, 2), round((v[1] - y0) / (y1 - y0) * 100, 2), round(v[2] / (x1 - x0) * 100, 2), round(v[3] / (y1 - y0) * 100, 2)] for k, v in r.items()}; J['size'] = [x1 - x0, y1 - y0]
    im.resize((760, round(im.height * 760 / im.width)), Image.LANCZOS).save(out / f'{f.stem}.webp', quality=86, method=6)
(out / 'rects.json').write_text(json.dumps(J)); print(J, [x.stat().st_size // 1024 for x in sorted(out.glob('*.webp'))])
