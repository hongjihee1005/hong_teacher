#!/usr/bin/env python3
"""찍은 그림 → special/baduk/img/*.webp, 자리표 → art3d/pts.json, 판 위 돌·나무판 → art3d/board.json(data URI). python3 _build/baduk/art3d/pack.py <폴더>"""
import sys, json, io, base64, shutil, pathlib
from PIL import Image
H = pathlib.Path(__file__).resolve().parent; O = H.parents[2] / 'special/baduk/img'; O.mkdir(parents=True, exist_ok=True); S = pathlib.Path(sys.argv[1])
uri = lambda im, q: (lambda b: (im.save(b, 'WEBP', quality=q, method=6), 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode())[1])(io.BytesIO())
for f in sorted(S.glob('*.png')):
    n = f.stem; im = Image.open(f)
    if n in ('sb', 'sw', 'wood'): continue
    if n[0] == 'm': im = im.convert('RGB')
    elif n[0] == 'p' and n[1:].isdigit(): im.thumbnail((220, 220), Image.LANCZOS)
    im.save(O / f'{n}.webp', 'WEBP', quality=84 if n[0] == 'm' else 88, method=6)
if (S / 'wood.png').exists(): (H / 'board.json').write_text(json.dumps({'b': uri(Image.open(S / 'sb.png').resize((132, 132), Image.LANCZOS), 88), 'w': uri(Image.open(S / 'sw.png').resize((132, 132), Image.LANCZOS), 88), 'wood': uri(Image.open(S / 'wood.png').convert('RGB').resize((800, 800), Image.LANCZOS), 72)}))
shutil.copy(S / 'pts.json', H / 'pts.json'); print(sum(f.stat().st_size for f in O.glob('*.webp')) // 1024, 'KB', len(list(O.glob('*.webp'))))
