#!/usr/bin/env python3
"""찍은 체스말 그림(폴더의 wK.png …)을 줄여 _build/chess/pieces.js의 IMG 묶음에 넣음: python3 pack.py 폴더"""
import base64, io, json, pathlib, re, sys
from PIL import Image
F = pathlib.Path(__file__).resolve().parents[1] / 'pieces.js'; D = pathlib.Path(sys.argv[1]); o = {}
for c in 'wb':
    for k in 'PNBRQK':
        b = io.BytesIO(); Image.open(D / f'{c}{k}.png').convert('RGBA').resize((300, 300), Image.LANCZOS).save(b, 'WEBP', quality=86, method=6)
        o[k if c == 'w' else k.lower()] = base64.b64encode(b.getvalue()).decode()
s = F.read_text(encoding='utf-8'); s = re.sub(r"  var IMG = \{.*?\};\n", lambda m: '  var IMG = ' + json.dumps(o) + ';\n', s, flags=re.S); F.write_text(s, encoding='utf-8'); print('그림', sum(map(len, o.values())) // 1024, 'KB')
