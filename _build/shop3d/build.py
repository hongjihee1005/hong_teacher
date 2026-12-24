"""우리 마을 가게 놀이 3D(1~4학년, 2026-12-24 선생님 요청). 원본: logic.js(문제) · goods.js(모형) · main.js(장면·화면) · page.html · shop.css · lines.json(말소리).
three.js와 공통 부품은 _build/escape3d/의 것을 함께 씀. 말소리 녹음도 _build/escape3d/voice/에 모아 둠.
쓰는 법: NODE_PATH=<node_modules> python3 _build/shop3d/build.py [esbuild 실행 파일] → project/shop/index.html. 문제 검사: node --experimental-default-type=module _build/shop3d/test.mjs
python3 _build/shop3d/build.py lines 파일 → 아직 녹음하지 않은 말만 파일로"""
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
# 배경음악: 류트풍 대신 밝은 장조 가락
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [48, 55, 60, 64], [40, 47, 52, 55], [41, 48, 53, 57], [43, 50, 55, 59]], ME = [76, 0, 79, 76, 72, 0, 74, 0, 72, 69, 72, 0, 77, 0, 76, 74, 72, 0, 74, 0, 79, 0, 74, 0, 76, 0, 79, 84, 83, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .23;')
es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
rep = dict(BRK=rd(H.parent / 'escape3d/brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.br-s):not(:has(.mn-fr,.mn-mx,.sd-w)),.sh-gi,.sh-bub p,.sh-how li," + '', 1), CSS=rd(H / 'shop.css') + rd(H / 'home.css') + rd(H / 'play.css'), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: base64.b64encode(HAVE[k].read_bytes()).decode() for k in WANT if k in HAVE}, ensure_ascii=False), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/shop/index.html'; out.parent.mkdir(exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
