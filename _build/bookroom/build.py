#!/usr/bin/env python3
"""영어 책방(2026-12-26 선생님 요청) → project/bookroom/index.html + v/<책>-<수준>.mp3. 책마다 한 이야기를 여섯 수준으로.
책 목록 data.py의 BOOKS · 글 <책>.txt·quiz_<책>.txt·words.txt(data.py가 점검, 금지한 말이 있으면 멈춤) · 그림 art.js(도구와 첫 책)·art_<책>.js · 화면 app.js·app.css·page.html · 채점과 마이크는 ../town3d/match.js·speak.js를 함께 씀 · 소리 rec.py → voice/
python3 build.py [한 파일로 만들 곳]  (fonttools·brotli 필요)"""
import base64, io, json, pathlib, re, shutil, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from data import BOOKS, FIELD, NAMES, load, more
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]; rd = lambda p: p.read_text(encoding='utf-8'); b64 = lambda b: base64.b64encode(b).decode()
L, W = load(); MO = more(); TM = json.loads(rd(H / 'voice/time.json'))
import os; DRY = os.environ.get('DRY')   # 녹음 전에 화면만 보기: DRY=폴더
if DRY: TM = {b: TM.get(b) or {str(k): [[0, .3]] * sum(map(len, x)) for k, x in B.items()} for b, (B, _) in L.items()}
assert all(len(TM[b][str(k)]) == sum(map(len, x)) for b, (B, _) in L.items() for k, x in B.items()), '녹음과 문장 수가 다름 — rec.py'
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
def mod(name, f, ex): s = rd(H.parent / 'town3d' / f); return f'const {name}=(()=>{{' + re.sub(r'^export ', '', s, flags=re.M) + f';return {{{ex}}}}})();\n'
js = mod('Match', 'match.js', 'hear,NAME') + mod('Mic', 'speak.js', 'SR,canRec,listen,record,replay,stopMic,free,hasRec') + rd(H / 'lab.js') + rd(H / 'app.js')
data = rd(H / 'art.js') + ''.join(rd(H / f'art_{b}.js') for b in list(BOOKS)[1:]) + 'window.BOOK=' + J(dict(W=W, F=FIELD, N=NAMES, L={b: dict(t=BOOKS[b][0], k=BOOKS[b][1], s=BOOKS[b][2], B=B, Q=Q, T=TM[b], M=MO[b]) for b, (B, Q) in L.items()})) + ';'; page, css = rd(H / 'page.html'), rd(H / 'app.css')
def cut(p, chars): f = TTFont(p); f.recalcTimestamp = False; o = subset.Options(); o.layout_features = ['kern', 'liga']; o.hinting = False; s = subset.Subsetter(o); s.populate(text=''.join(sorted(chars))); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()
face = lambda n, w, p, c, st='normal': f"@font-face{{font-family:'{n}';font-weight:{w};font-style:{st};font-display:swap;src:url(data:font/woff2;base64,{b64(cut(p, c))}) format('woff2')}}\n"
used = set(page + data + js) | {chr(0xAC00 + c * 588 + v * 28) for c in range(19) for v in range(21)} | {chr(c) for c in range(32, 127)}; lat = {chr(c) for c in range(32, 127)} | set('“”‘’—…·☂'); F = R / '_build/play3d/fonts'
fonts = face('bkK', 400, F / 'su-m.woff2', used) + face('bkK', 700, F / 'su-b.woff2', used) + face('bkE', 400, H / 'fonts/literata-400.woff2', lat) + face('bkE', 700, H / 'fonts/literata-700.woff2', lat) + face('bkI', 400, H / 'fonts/literata-i.woff2', lat) + face('bkA', 400, H / 'fonts/andika-400.woff2', lat)
rep = dict(CSS=fonts + css, LOGO='data:image/webp;base64,' + b64((R / '_build/logo/logo96.webp').read_bytes()), DATA=data, JS=js)
mk = lambda r: re.sub(r'\{\{([A-Z]+)\}\}', lambda m: r[m[1]], page)
O = pathlib.Path(DRY) if DRY else R / 'project/bookroom'; (O / 'v').mkdir(parents=True, exist_ok=True); s = mk(rep); (O / 'index.html').write_text(s, encoding='utf-8'); print(O, len(s) // 1024, 'KB')
VS = [f'{b}-{l}' for b, (B, _) in L.items() for l in B]
for v in [] if DRY else VS: shutil.copyfile(H / f'voice/{v}.mp3', O / f'v/{v}.mp3')
if sys.argv[1:]: rep['DATA'] += 'window.BV=' + J({v: b64((H / f'voice/{v}.mp3').read_bytes()) for v in VS}) + ';'; p = pathlib.Path(sys.argv[1]); p.write_text(mk(rep), encoding='utf-8'); print(p, p.stat().st_size // 1024, 'KB')
