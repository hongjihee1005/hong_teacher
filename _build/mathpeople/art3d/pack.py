#!/usr/bin/env python3
"""찍은 그림 → project/mathpeople/img/*.webp(이야기 장면·메뉴 길·작은 그림), 해 보기 그림은 art3d/sprites.json(data URI), 자리표 → art3d/pts.json. python3 _build/mathpeople/art3d/pack.py <폴더>"""
import sys, io, json, base64, shutil, pathlib
from PIL import Image
H = pathlib.Path(__file__).resolve().parent; O = H.parents[2] / 'project/mathpeople/img'; O.mkdir(parents=True, exist_ok=True); S = pathlib.Path(sys.argv[1]); D = {}
if (H / 'sprites.json').exists(): D = json.loads((H / 'sprites.json').read_text())
for f in sorted(S.glob('*.png')):
    n = f.stem; im = Image.open(f)
    if n[:2] == 's-' or (n[0] == 'h' and n[1].isdigit()):
        im = im.convert('RGBA'); k = {'s-pyr': 1, 's-tree': .8, 's-tower': .8}.get(n, .85); im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS); b = io.BytesIO(); im.save(b, 'WEBP', quality=80, method=6); D[n] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    elif n[:2] == 't-': im = im.convert('RGBA'); im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()); im.thumbnail((520, 400), Image.LANCZOS); im.save(O / f'{n}.webp', 'WEBP', quality=84, method=6)
    else: im = im.convert('RGB'); im.thumbnail({'wide': (2560, 2560), 'tall': (1080, 3000), 'map': (2550, 1080)}.get(n, (1600, 900)), Image.LANCZOS); im.save(O / f'{n}.webp', 'WEBP', quality=80, method=6)
(H / 'sprites.json').write_text(json.dumps(D)); shutil.copy(S / 'pts.json', H / 'pts.json'); print({f.name: f.stat().st_size // 1024 for f in sorted(O.glob('*.webp'))}, 'sprites', (H / 'sprites.json').stat().st_size // 1024)
