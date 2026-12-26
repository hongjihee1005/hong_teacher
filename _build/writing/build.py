#!/usr/bin/env python3
"""글쓰기 공방(3~6학년) → project/writing/index.html. fonttools·brotli 필요."""
import base64, io, pathlib, re
from fontTools import subset
from fontTools.ttLib import TTFont
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]
rd = lambda n: (H / n).read_text(encoding='utf-8')
b64 = lambda b: base64.b64encode(b).decode()
# 그림은 원색으로 그려 두었고, 화면에는 한 톤 가라앉힌 색으로 나감
SOFT = {'EF5B4C': 'E0634F', 'F7C948': 'F2BD4B', '3B6FE0': '4467BD', '2E9E6B': '3E8C70', 'EF7A3C': 'E78446', '1D4FB8': '2F4A94', '1B2B3A': '2A3044', '8A5A2E': '86603F', 'B9762F': 'B27F4C', '7CC4E8': '86BEDC', '1F7A51': '2C6E57'}
art = re.sub(r'#([0-9A-F]{6})', lambda m: '#' + SOFT.get(m[1], m[1]), rd('art.js') + rd('art4.js') + rd('art5.js') + rd('art6.js'))
page, css, data, js = rd('page.html'), rd('app.css'), rd('data.js') + rd('data4.js') + rd('data5.js') + rd('data6.js') + art + rd('check.js'), rd('app.js')
std = dict(re.findall(r'\[([46]국\d\d-\d\d)\] (.+)', (R / '_build/changche/data/std2022.txt').read_text(encoding='utf-8')))
lis = ''.join(f'<li>[{k}] {std[k].strip()}</li>' for k in ('4국03-01', '4국03-02', '4국03-03', '4국03-04', '4국03-05', '6국03-01', '6국03-02', '6국03-03', '6국03-04', '6국03-05'))
F = R / '_build/play3d/fonts'
def cut(key, chars):
    f = TTFont(F / f'{key}.woff2'); f.recalcTimestamp = False
    o = subset.Options(); o.layout_features = ['kern']; o.hinting = False
    s = subset.Subsetter(o); s.populate(text=''.join(sorted(chars))); s.subset(f)
    b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()
face = lambda n, w, b: f"@font-face{{font-family:'{n}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(b)}) format('woff2')}}\n"
used = set(page + data + js + lis) | {chr(c) for c in range(32, 127)}
# 아이가 쓴 글이 나오는 글꼴은 한글을 다 넣고(본문 SUIT, 쓴 글 고운바탕), 화면 제목(SUIT 가장 굵은 것)만 줄임
full = lambda n, w, k: face(n, w, (F / f'{k}.woff2').read_bytes())
fonts = face('wtH', 400, cut('su-h', used)) + full('wtB', 400, 'su-m') + full('wtB', 700, 'su-b') + full('wtW', 400, 'gb-r')
rep = {'CSS': fonts + css, 'LOGO': 'data:image/webp;base64,' + b64((R / '_build/logo/logo96.webp').read_bytes()), 'STD': lis, 'DATA': data, 'JS': js}
out = re.sub(r'\{\{([A-Z]+)\}\}', lambda m: rep[m[1]], page)
p = R / 'project/writing/index.html'; p.parent.mkdir(exist_ok=True); p.write_text(out, encoding='utf-8'); print(p, len(out) // 1024, 'KB')
