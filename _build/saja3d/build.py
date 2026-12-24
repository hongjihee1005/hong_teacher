"""사자성어 두루마리 3D(3~6학년 사자성어 60개, 혼자, 2026-12-24 선생님 요청). 원본: saja.txt(자료) · scenes.js(이야기 장면 60개) · stage.js(두루마리·책상·도장) · main.js(놀이) · page.html · saja.css(+ shop·mine·seodang·bread·look.css) · lines.json(말소리) · voice/(풀이·상황 녹음, 이름은 글의 md5 앞 10자)
쓰는 법: NODE_PATH=<node_modules> python3 _build/saja3d/build.py <esbuild> → project/saja/index.html + v/1~10.js(두루마리마다 읽어 주는 목소리)
python3 _build/saja3d/build.py lines 파일 → 아직 녹음하지 않은 말만 파일로"""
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
# 배경음악: 다섯 음으로 된 느린 가락
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 53, 57, 60], [43, 50, 55, 59], [48, 55, 60, 64], [40, 52, 55, 59], [41, 53, 57, 60], [43, 50, 55, 59]], ME = [72, 0, 0, 74, 76, 0, 79, 0, 81, 0, 0, 79, 76, 0, 74, 0, 72, 0, 0, 69, 67, 0, 69, 0, 72, 0, 74, 0, 72, 0, 0, 0, 76, 0, 74, 72, 69, 0, 0, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .42;')
import hashlib
VD = H / 'voice'; hv = lambda t: VD / (hashlib.md5(t.encode()).hexdigest()[:10] + '.mp3')
S, W = [], []
for l in rd(H / 'saja.txt').splitlines()[1:]:
    if l.startswith('# '): S.append(l[2:])
    elif l.strip(): n, h, r, m, li, a, c = l.split('|'); W.append(dict(n=n, h=h, r=r.split(','), m=m, l=li, s=[a, c]))
DU = {'용두사미', '오비이락', '감언이설'}  # 두음 법칙 등으로 훈음의 소리와 읽는 소리가 다른 말
assert len(S) == 10 and len(W) == 60 and all(len(w['n']) == len(w['h']) == len(w['r']) == 4 for w in W) and {w['n'] for w in W if any(x.split()[-1] != k for x, k in zip(w['r'], w['n']))} == DU
es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
rep = dict(BRK=rd(E / 'brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p,.sh-how li," + '', 1), CSS=''.join(rd(H.parent / f) for f in ('shop3d/shop.css', 'mine3d/mine.css', 'seodang3d/seodang.css', 'bread3d/bread.css', 'shop3d/look.css', 'saja3d/saja.css')), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: base64.b64encode(HAVE[k].read_bytes()).decode() for k in WANT if k in HAVE}, ensure_ascii=False), DATA=J(dict(S=S, W=W)), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/saja/index.html'; (out.parent / 'v').mkdir(parents=True, exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|DATA|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
miss = []
for r in range(10):
    T = [t for w in W[r * 6:r * 6 + 6] for t in (f"{w['n']}. {w['l']}. {w['m']}.", *w['s'])]; miss += [t for t in T if not hv(t).exists()]
    (out.parent / f'v/{r + 1}.js').write_text('Object.assign(window.V3V,' + J({'nar:' + re.sub(r'[^가-힣A-Za-z0-9]', '', t): base64.b64encode(hv(t).read_bytes()).decode() for t in T if hv(t).exists()}) + ');', encoding='utf-8')
print('읽어 주는 녹음 빠짐', len(miss), miss[:5])
