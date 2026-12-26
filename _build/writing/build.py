#!/usr/bin/env python3
"""글쓰기 공방(3~5학년) → project/writing/index.html. fonttools·brotli 필요."""
import base64, io, pathlib, re
from fontTools import subset
from fontTools.ttLib import TTFont
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]
rd = lambda n: (H / n).read_text(encoding='utf-8')
b64 = lambda b: base64.b64encode(b).decode()
page, css, data, js = rd('page.html'), rd('app.css'), rd('data.js') + rd('data4.js') + rd('data5.js') + rd('art.js') + rd('art4.js') + rd('art5.js') + rd('check.js'), rd('app.js')
std = dict(re.findall(r'\[([46]국\d\d-\d\d)\] (.+)', (R / '_build/changche/data/std2022.txt').read_text(encoding='utf-8')))
lis = ''.join(f'<li>[{k}] {std[k].strip()}</li>' for k in ('4국03-01', '4국03-02', '4국03-03', '4국03-04', '4국03-05', '6국03-01', '6국03-02', '6국03-03', '6국03-05'))
F = R / '_build/play3d/fonts'
def cut(key, chars):
    f = TTFont(F / f'{key}.woff2'); f.recalcTimestamp = False
    o = subset.Options(); o.layout_features = ['kern']; o.hinting = False
    s = subset.Subsetter(o); s.populate(text=''.join(sorted(chars))); s.subset(f)
    b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()
face = lambda n, w, b: f"@font-face{{font-family:'{n}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(b)}) format('woff2')}}\n"
used = set(page + data + js + lis) | {chr(c) for c in range(32, 127)}
# 제목·본문은 아이가 쓴 글도 보여야 해서 한글을 다 넣고, 굵은 글자만 줄임
fonts = face('wtH', 400, (F / 'dh.woff2').read_bytes()) + face('wtB', 400, (F / 'ls-r.woff2').read_bytes()) + face('wtB', 700, cut('ls-b', used))
rep = {'CSS': fonts + css, 'LOGO': 'data:image/webp;base64,' + b64((R / '_build/logo/logo96.webp').read_bytes()), 'STD': lis, 'DATA': data, 'JS': js}
out = re.sub(r'\{\{([A-Z]+)\}\}', lambda m: rep[m[1]], page)
p = R / 'project/writing/index.html'; p.parent.mkdir(exist_ok=True); p.write_text(out, encoding='utf-8'); print(p, len(out) // 1024, 'KB')
