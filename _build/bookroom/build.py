#!/usr/bin/env python3
"""영어 책방(2026-12-26 선생님 요청) → project/bookroom/index.html + v/1~6.mp3. 한 이야기를 여섯 수준으로.
글 umbrella.txt·words.txt·quiz.txt(data.py가 점검, 금지한 말이 있으면 멈춤) · 그림 art.js · 화면 app.js·app.css·page.html · 채점과 마이크는 ../town3d/match.js·speak.js를 함께 씀 · 소리 rec.py → voice/
python3 build.py [한 파일로 만들 곳]  (fonttools·brotli 필요)"""
import base64, io, json, pathlib, re, shutil, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from data import load
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]; rd = lambda p: p.read_text(encoding='utf-8'); b64 = lambda b: base64.b64encode(b).decode()
B, W, Q = load(); tm = H / 'voice/time.json'; T = {int(k): v for k, v in json.loads(rd(tm)).items()} if tm.exists() else {}
assert all(len(T[k]) == sum(map(len, B[k])) for k in B), '녹음과 문장 수가 다름 — rec.py'
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
def mod(name, f, ex): s = rd(H.parent / 'town3d' / f); return f'const {name}=(()=>{{' + re.sub(r'^export ', '', s, flags=re.M) + f';return {{{ex}}}}})();\n'
js = mod('Match', 'match.js', 'hear') + mod('Mic', 'speak.js', 'SR,canRec,listen,record,replay,stopMic,free,hasRec') + rd(H / 'app.js')
data = rd(H / 'art.js') + 'window.BOOK=' + J(dict(B=B, W=W, Q=Q, T=T)) + ';'; page, css = rd(H / 'page.html'), rd(H / 'app.css')
def cut(p, chars): f = TTFont(p); f.recalcTimestamp = False; o = subset.Options(); o.layout_features = ['kern', 'liga']; o.hinting = False; s = subset.Subsetter(o); s.populate(text=''.join(sorted(chars))); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()
face = lambda n, w, p, c, st='normal': f"@font-face{{font-family:'{n}';font-weight:{w};font-style:{st};font-display:swap;src:url(data:font/woff2;base64,{b64(cut(p, c))}) format('woff2')}}\n"
used = set(page + data + js) | {chr(c) for c in range(32, 127)}; lat = {chr(c) for c in range(32, 127)} | set('“”‘’—…·☂'); F = R / '_build/play3d/fonts'
fonts = face('bkK', 400, F / 'su-m.woff2', used) + face('bkK', 700, F / 'su-b.woff2', used) + face('bkE', 400, H / 'fonts/literata-400.woff2', lat) + face('bkE', 700, H / 'fonts/literata-700.woff2', lat) + face('bkI', 400, H / 'fonts/literata-i.woff2', lat) + face('bkA', 400, H / 'fonts/andika-400.woff2', lat)
rep = dict(CSS=fonts + css, LOGO='data:image/webp;base64,' + b64((R / '_build/logo/logo96.webp').read_bytes()), DATA=data, JS=js)
mk = lambda r: re.sub(r'\{\{([A-Z]+)\}\}', lambda m: r[m[1]], page)
O = R / 'project/bookroom'; (O / 'v').mkdir(parents=True, exist_ok=True); s = mk(rep); (O / 'index.html').write_text(s, encoding='utf-8'); print(O, len(s) // 1024, 'KB')
for l in B: shutil.copyfile(H / f'voice/{l}.mp3', O / f'v/{l}.mp3')
if sys.argv[1:]: rep['DATA'] += 'window.BV=' + J({l: b64((H / f'voice/{l}.mp3').read_bytes()) for l in B}) + ';'; p = pathlib.Path(sys.argv[1]); p.write_text(mk(rep), encoding='utf-8'); print(p, p.stat().st_size // 1024, 'KB')
