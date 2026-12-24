"""보석 광산 3D(3~6학년 수학, 혼자·함께, 2026-12-24 선생님 요청). 원본: logic.js(문제·보물 값) · scene.js(광산 모형) · main.js(장면·화면) · net.js(함께 캐기 연결) · page.html · mine.css(+ 가게 놀이 shop.css) · lines.json(말소리).
three.js·부품·소리·녹음은 _build/escape3d/, 광부 몸은 _build/shop3d/goods.js를 함께 씀. 필요한 묶음: three peerjs qrcode-generator
쓰는 법: NODE_PATH=<node_modules> python3 _build/mine3d/build.py [esbuild 실행 파일] → project/mine/index.html. 문제 검사: node --experimental-default-type=module _build/mine3d/test.mjs
python3 _build/mine3d/build.py lines 파일 → 아직 녹음하지 않은 말만 파일로"""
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
# 배경음악: 류트풍 대신 통통 튀는 광산 가락
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [40, 47, 52, 56], [45, 52, 57, 60]], ME = [69, 0, 72, 0, 76, 74, 72, 0, 69, 0, 72, 0, 65, 0, 69, 0, 67, 0, 71, 0, 74, 72, 71, 0, 72, 0, 76, 0, 79, 0, 76, 0, 81, 0, 79, 76, 77, 0, 72, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .23;')
es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
rep = dict(BRK=rd(H.parent / 'escape3d/brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.br-s):not(:has(.mn-fr,.mn-mx,.sd-w)),.sh-gi,.sh-bub p,.sh-how li," + '', 1), CSS=rd(H.parent / 'shop3d/shop.css') + rd(H / 'mine.css') + rd(H.parent / 'shop3d/home.css') + rd(H.parent / 'shop3d/play.css'), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: base64.b64encode(HAVE[k].read_bytes()).decode() for k in WANT if k in HAVE}, ensure_ascii=False), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/mine/index.html'; out.parent.mkdir(exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
