"""맞춤법 빵집 3D(1~6학년 받아쓰기·맞춤법 2,100개, 혼자, 2026-12-24 선생님 요청). 원본: data.py(_build/dictation/data를 문제로 바꿈) · okword.json(보기로 쓰지 않을 글자) · glyph.py(나눔고딕 굵은체 → 3D 글자) · breads.js(빵 35가지·글자 빵) · shop.js(학년별 가게·꾸밈) · main.js(놀이) · page.html · bread.css(+ shop·mine·seodang.css) · lines.json(말소리) · voice/(낱말·문장 녹음, 이름은 글의 md5 앞 10자)
필요한 묶음: three, fonttools(파이썬). 글꼴 파일은 https://raw.githubusercontent.com/google/fonts/main/ofl/nanumgothic/NanumGothic-ExtraBold.ttf
쓰는 법: NODE_PATH=<node_modules> python3 _build/bread3d/build.py <esbuild> <NanumGothic-ExtraBold.ttf> → project/bread/index.html + g1~g6.js(문제와 글자 모양) + v/학년-일.js(읽어 주는 목소리)
python3 _build/bread3d/build.py lines 파일 → 아직 녹음하지 않은 말만 파일로"""
import sys, json, re, base64, subprocess, os
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parent.parent; E = H.parent / 'escape3d'; rd = lambda f: Path(f).read_text(encoding='utf-8')
L = json.loads(rd(H / 'lines.json')); key = lambda w, t: w + ':' + re.sub(r'[^가-힣A-Za-z0-9]', '', t); WANT = {key(w, t): t for v in L.values() for w, t in v}
HAVE = {json.loads(rd(f.with_suffix('.json')))[0]: f for f in sorted((E / 'voice').glob('*.mp3'))}
if sys.argv[1:2] == ['lines']: D = {k: t for k, t in WANT.items() if k not in HAVE}; Path(sys.argv[2]).write_text(json.dumps(D, ensure_ascii=False, indent=0), encoding='utf-8'); sys.exit(print('새로 녹음할 말', len(D)))
print('말소리', len(WANT), '빠짐', [t for k, t in WANT.items() if k not in HAVE])
s = rd(E / 'sound3d.js')
def sub(a, b):
    global s
    assert s.count(a) == 1, a[:60]; s = s.replace(a, b)
# 배경음악: 밝고 느긋한 다장조
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 53, 57, 60], [43, 50, 55, 59], [48, 55, 60, 64], [40, 52, 55, 59], [41, 53, 57, 60], [43, 50, 55, 59]], ME = [76, 0, 79, 0, 76, 74, 72, 0, 0, 74, 76, 0, 69, 0, 72, 0, 74, 0, 0, 0, 72, 0, 76, 0, 79, 0, 81, 79, 0, 76, 74, 0, 72, 0, 74, 71, 72, 0, 0, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .36;')
import hashlib, data, glyph
VD = H / 'voice'; hv = lambda t: VD / (hashlib.md5(t.encode()).hexdigest()[:10] + '.mp3')
es = next((a for a in sys.argv[1:]), 'esbuild'); font = sys.argv[2]; v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
rep = dict(BRK=rd(H.parent / 'escape3d/brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.br-s):not(:has(.mn-fr,.mn-mx,.sd-w)),.sh-gi,.sh-bub p,.sh-how li," + '', 1), BPIC=json.dumps(['data:image/webp;base64,' + base64.b64encode((H / f'pic/b{i}.webp').read_bytes()).decode() for i in range(35)]), CSS=''.join(rd(H.parent / f) for f in ('shop3d/shop.css', 'mine3d/mine.css', 'seodang3d/seodang.css', 'bread3d/bread.css', 'shop3d/home.css', 'shop3d/play.css')), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: base64.b64encode(HAVE[k].read_bytes()).decode() for k in WANT if k in HAVE}, ensure_ascii=False), DATA=J(data.MARK), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/bread/index.html'; (out.parent / 'v').mkdir(parents=True, exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|DATA|BPIC|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
miss = []; FX = ''.join(''.join(k) for k in data.MARK) + '… '
for g, I in enumerate(data.D, 1):
    G = glyph.pick(''.join(q.get(k, '') for q in I for k in ('a', 'b', 't')).replace('◯', '') + ''.join(c for q in I for c in q.get('ch', [])) + FX, font)
    (out.parent / f'g{g}.js').write_text(f'(window.BRD=window.BRD||{{}})[{g}]=' + J(dict(Q=I, G=G)) + ';', encoding='utf-8')
    for d in range(30):
        T = [t for i in range(d * 10, d * 10 + 10) for t in (data.RAW[g - 1][i], I[i].get('x')) if t]; miss += [t for t in T if not hv(t).exists()]
        (out.parent / f'v/{g}-{d + 1}.js').write_text('Object.assign(window.V3V,' + J({'nar:' + re.sub(r'[^가-힣A-Za-z0-9]', '', t): base64.b64encode(hv(t).read_bytes()).decode() for t in T if hv(t).exists()}) + ');', encoding='utf-8')
print('읽어 주는 녹음 빠짐', len(miss), miss[:5])
