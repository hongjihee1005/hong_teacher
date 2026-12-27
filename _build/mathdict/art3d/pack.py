#!/usr/bin/env python3
"""찍은 그림 → project/mathdict/img/ · 이름표 자리 marks.json. python3 _build/mathdict/art3d/pack.py <폴더>
<id>.webp 1920×1080 · t-<id>.webp 작은 그림(바탕 없음) · <id>-0~2.webp 책을 펼칠 때 솟는 중간 그림. marks.json은 손으로 고치지 말 것"""
import sys, json, pathlib
from PIL import Image
D = pathlib.Path(sys.argv[1]); H = pathlib.Path(__file__).resolve().parent; O = H.parents[2] / 'project/mathdict/img'; O.mkdir(parents=True, exist_ok=True)
J = H / 'marks.json'; M = json.loads(J.read_text()) if J.exists() else {}
for f in sorted(D.glob('*.png')):
    n = f.stem; im = Image.open(f)
    if n[:2] == 't-': im.crop(im.getbbox()).save(O / f'{n}.webp', quality=84, method=6)
    elif n[-2:-1] == '-': im.convert('RGB').save(O / f'{n}.webp', quality=58, method=6)
    else: im.convert('RGB').save(O / f'{n}.webp', quality=82, method=6)
    if (j := f.with_suffix('.json')).exists():
        d = json.loads(j.read_text()); M[n] = d['mk'] if n != 'book' else dict(tab=d['tab'], page=d['page'])
J.write_text(json.dumps(M, ensure_ascii=False, separators=(',', ':')).replace('},"', '},\n"'), encoding='utf-8')
print(len(M), '곳', round(sum(p.stat().st_size for p in O.glob('*')) / 1e6, 2), 'MB')
