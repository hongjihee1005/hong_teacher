"""말판 여행 3D(말 배우기 보드게임, 1~6학년, 혼자 또는 한 화면에서 여러 명이나 여러 팀(12까지), 2026-12-25 선생님 요청). 원본: data.py(다른 자료에서 문제를 만듦) · board.js(말판·말·주사위) · main.js(놀이) · page.html · trip.css(+ shop·mine·seodang·bread·look.css) · lines.json(한국어 말소리) · voice/(영어 낱말 녹음)
쓰는 법: NODE_PATH=<node_modules> python3 _build/trip3d/build.py <esbuild> → project/trip/index.html + v/2.js · v/3.js(학년 묶음마다 영어 낱말 목소리)
python3 _build/trip3d/build.py lines 파일 → 아직 녹음하지 않은 한국어 말만 파일로"""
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
# 배경음악: 통통 튀는 여행 가락
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 53, 57, 60], [43, 50, 55, 59], [48, 55, 60, 64], [40, 52, 55, 59], [41, 53, 57, 60], [43, 50, 55, 59]], ME = [72, 0, 76, 79, 0, 76, 74, 0, 77, 0, 74, 71, 0, 0, 72, 0, 76, 0, 79, 84, 0, 79, 77, 0, 76, 0, 74, 0, 72, 0, 0, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .33;')
import hashlib
sys.path.insert(0, str(H)); sys.dont_write_bytecode = True; import data
assert not data.bad, data.bad[:3]
VD = H / 'voice'; hv = lambda t: VD / (hashlib.md5(f'4:{t}'.encode()).hexdigest()[:10] + '.mp3')   # 영어 낱말, 목소리 4
es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')); ky = lambda t: 'e4:' + re.sub(r'[^가-힣A-Za-z0-9]', '', t); b64 = lambda f: base64.b64encode(f.read_bytes()).decode()
rep = dict(BRK=rd(E / 'brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.big),.tr-w,.sh-how li," + '', 1), CSS=''.join(rd(H.parent / f) for f in ('shop3d/shop.css', 'mine3d/mine.css', 'seodang3d/seodang.css', 'bread3d/bread.css', 'shop3d/look.css', 'trip3d/trip.css', 'trip3d/who.css')), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: b64(HAVE[k]) for k in WANT if k in HAVE}, ensure_ascii=False), DATA=J(data.D), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/trip/index.html'; (out.parent / 'v').mkdir(parents=True, exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|DATA|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
miss = []
for g in (2, 3):
    T = list(dict.fromkeys(q[2] for q in data.D[g] if q[0] == 'e')); miss += [t for t in T if not hv(t).exists()]
    (out.parent / f'v/{g}.js').write_text('Object.assign(window.V3V,' + J({ky(t): b64(hv(t)) for t in T if hv(t).exists()}) + ');', encoding='utf-8')
print('영어 녹음 빠짐', len(miss), miss[:5])
