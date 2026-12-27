#!/usr/bin/env python3
"""글쓰기 첫걸음(1·2학년) → project/writing/first.html. fonttools·brotli·node 필요. 녹음: SAY_JS=_build/writing/first/voice.js SAY_OUT=project/writing/voice python3 _build/g1math/say.py x <모델 폴더>"""
import base64, hashlib, importlib.util, json, pathlib, re, subprocess
H = pathlib.Path(__file__).resolve().parent; R = H.parents[2]; rd = lambda n: (H / n).read_text(encoding='utf-8')
import io
from fontTools import subset
from fontTools.ttLib import TTFont
b64 = lambda b: base64.b64encode(b).decode(); F = R / '_build/play3d/fonts'
def cut(k, ch):
    f = TTFont(F / f'{k}.woff2'); f.recalcTimestamp = False; o = subset.Options(); o.layout_features = ['kern']; o.hinting = False; s = subset.Subsetter(o); s.populate(text=''.join(sorted(ch))); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return b.getvalue()
face = lambda n, w, b: f"@font-face{{font-family:'{n}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(b)}) format('woff2')}}\n"
node = lambda c, **k: subprocess.run(['node', *c], capture_output=True, text=True, check=True, **k).stdout
P = json.loads(node(['-e', "const fs=require('fs');process.stdout.write(JSON.stringify(new Function(fs.readFileSync('" + str(H / 'data.js') + "','utf8')+';return Object.fromEntries(T.map(t=>[t.id,t.p]))')()))"]))
SC = {k: re.sub(r'\bid="|url\(#|href="#', lambda m: m[0] + k + '-', v) for k, v in json.loads(node([str(R / 'grade4/social/_build/art.js')], input=json.dumps({'p': P}))).items()}   # 그림마다 번짐 이름이 겹치지 않게
V = {t: hashlib.md5(t.encode()).hexdigest()[:10] for t in json.loads(node([str(H / 'voice.js')]))}; O = R / 'project/writing/voice'; miss = [t for t, h in V.items() if not (O / f'{h}.mp3').exists()]
if miss: print('[알림] 녹음 없음', len(miss), miss[:4])
ic = lambda d: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
sun, cl = '<circle cx="{0}" cy="{1}" r="{2}" fill="#F2BD4B" stroke="#B9822A" stroke-width="2.4"/>', '<path d="M22 {0}h36a13 13 0 0 0 1-26 19 19 0 0 0-36-4 15 15 0 0 0-1 30z" fill="{1}" stroke="#5B6675" stroke-width="2.6" stroke-linejoin="round"/>'
we = lambda d: '<svg viewBox="0 0 80 80" aria-hidden="true">' + d + '</svg>'; drop = lambda x, y: f'<path d="M{x} {y}l-4 11" stroke="#3C7FD0" stroke-width="4.5" stroke-linecap="round"/>'; fl = lambda x, y: f'<path d="M{x-5} {y}h10M{x-2.5} {y-4.4}l5 8.8M{x+2.5} {y-4.4}l-5 8.8" stroke="#4E8FC4" stroke-width="2.6" stroke-linecap="round"/>'
import math
ray = ''.join(f'<path d="M{40+24*math.cos(a):.1f} {40+24*math.sin(a):.1f}L{40+32*math.cos(a):.1f} {40+32*math.sin(a):.1f}" stroke="#E0A233" stroke-width="4.5" stroke-linecap="round"/>' for a in [i * math.pi / 4 for i in range(8)])
ICO = {'sp': ic('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'), 'off': ic('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>'),
       'we': [we(ray + sun.format(40, 40, 17)), we(cl.format(56, '#D5DBE3')), we(cl.format(46, '#B5BFCC') + drop(28, 55) + drop(42, 55) + drop(56, 55)), we(cl.format(46, '#EDF1F6') + fl(26, 60) + fl(42, 66) + fl(58, 60))]}
std = dict(re.findall(r'\[(2국\d\d-\d\d)\] (.+)', (R / '_build/changche/data/std2022.txt').read_text(encoding='utf-8'))); lis = ''.join(f'<li>[{k}] {std[k].strip()}</li>' for k in ('2국03-01', '2국03-02', '2국03-03', '2국03-04', '2국04-03'))
js = lambda n, x: f'const {n}={json.dumps(x, ensure_ascii=False)};'.replace('</', '<\\/')
page, data = rd('page.html'), rd('data.js'); used = set(page + data + rd('app.js') + lis) | {chr(c) for c in range(32, 127)}
fonts = face('wtH', 700, cut('gb-b', set('글쓰기첫걸음'))) + ''.join(face(n, w, (F / f'{k}.woff2').read_bytes()) for n, w, k in (('wtB', 400, 'su-m'), ('wtB', 700, 'su-b'), ('wtW', 400, 'gb-r')))
rep = {'CSS': fonts + rd('app.css'), 'LOGO': 'data:image/webp;base64,' + b64((R / '_build/logo/logo96.webp').read_bytes()), 'STD': lis, 'BACK': ic('<path d="M15 5l-7 7 7 7"/>'), 'DATA': data + js('SC', SC) + js('VO', V) + js('ICO', ICO), 'JS': rd('app.js')}
out = re.sub(r'\{\{([A-Z]+)\}\}', lambda m: rep[m[1]], page); p = R / 'project/writing/first.html'; p.write_text(out, encoding='utf-8'); print(p.relative_to(R), len(out) // 1024, 'KB')
