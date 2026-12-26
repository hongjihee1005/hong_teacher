#!/usr/bin/env python3
"""영어 소리 마을 → project/soundtown/index.html. fonttools·brotli 필요. 녹음은 rec.py로 만든 voice/*.mp3."""
import base64, io, json, pathlib, re
from fontTools import subset
from fontTools.ttLib import TTFont
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]
rd = lambda n: (H / n).read_text(encoding='utf-8'); b64 = lambda b: base64.b64encode(b).decode()
page, css, data, js = rd('page.html'), rd('app.css'), rd('data.js') + rd('data2.js') + rd('cast.js') + rd('art.js') + rd('art2.js') + rd('art5.js') + rd('art4.js') + rd('art6.js') + rd('art3.js'), rd('app.js')
# 영어 자료에 넣지 않는 말(영어 마을 심부름과 같은 목록) — 낱말·끝소리를 바꾼 말·이야기를 모두 봄
import subprocess, sys; sys.path.insert(0, str(H.parent / 'town3d')); import ban
said = json.loads(subprocess.run(['node', '-e', 'globalThis.window=globalThis;' + rd('data.js') + rd('data2.js') + ';const AR=(p,n)=>n?p.flatMap((x,i)=>AR(p.filter((_,j)=>j!=i),n-1).map(y=>x+y)):[""];console.log(JSON.stringify(window.LANES.flatMap(l=>l.houses.flatMap(h=>h.pt?h.on.flatMap(w=>AR(h.pt[w].concat(h.dx.filter(g=>!h.pt[w].includes(g))),h.pt[w].length)):h.on.flatMap(o=>h.mx?[h.mx[0]+o+h.mx[1]]:h.alt.map(a=>o+a))).concat(l.story.map(s=>s.t)))))'], capture_output=True, text=True, check=True).stdout)
no = sorted({t for t in said if ban.bad(t)})
if no: sys.exit(f'넣지 않는 말: {no}')
voice = {p.stem: b64(p.read_bytes()) for p in sorted((H / 'voice').glob('*.mp3'))}
for f in ('pap',): voice.pop(f, None)
std = dict(re.findall(r'\[(4영\d\d-\d\d)\] (.+)', (R / '_build/changche/data/std2022.txt').read_text(encoding='utf-8')))
lis = ''.join(f'<li>[{k}] {std[k].strip()}</li>' for k in ('4영01-01', '4영01-04', '4영02-03'))
def cut(p, chars):
    f = TTFont(p); f.recalcTimestamp = False; o = subset.Options(); o.layout_features = ['kern']; o.hinting = False
    s = subset.Subsetter(o); s.populate(text=''.join(sorted(chars))); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()
face = lambda n, w, b: f"@font-face{{font-family:'{n}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(b)}) format('woff2')}}\n"
used = set(page + data + js + lis) | {chr(c) for c in range(32, 127)}; F = R / '_build/play3d/fonts'
fonts = face('stB', 400, cut(F / 'wa-m.woff2', used)) + face('stB', 700, cut(F / 'wa-b.woff2', used)) + face('stB', 800, cut(F / 'wa-xk.woff2', used)) + face('stE', 700, cut(H / 'fonts/andika-700.woff2', {chr(c) for c in range(32, 127)}))
rep = {'CSS': fonts + css, 'LOGO': 'data:image/webp;base64,' + b64((R / '_build/logo/logo96.webp').read_bytes()), 'STD': lis, 'DATA': data + 'window.VOICE=' + json.dumps(voice) + ';', 'JS': js}
p = R / 'project/soundtown/index.html'; p.parent.mkdir(exist_ok=True); out = re.sub(r'\{\{([A-Z]+)\}\}', lambda m: rep[m[1]], page); p.write_text(out, encoding='utf-8'); print(p, len(out) // 1024, 'KB')
