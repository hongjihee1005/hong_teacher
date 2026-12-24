"""한자 마법 서당 3D(한자 급수 8급~5급 500자, 혼자, 2026-12-24 선생님 요청). 원본: parts.txt(조각 풀이) · names.txt(조각 이름) · memo.txt(외우는 이야기) · words.txt(손으로 고른 낱말) → data.py가 _build/hanja 자료와 합쳐 점검 ·
quiz.js(문제·붓길 견주기) · things.js(글자가 바뀌는 물건) · yard.js(마당·벼루·글씨 판) · main.js(장면·화면) · page.html · seodang.css(+ shop.css·mine.css) · lines.json(말소리) · voice/(훈음 500개 녹음, 이름은 훈음의 md5 앞 10자)
three.js·부품·소리·말소리 녹음은 _build/escape3d/, 모형 일부는 _build/shop3d/goods.js를 함께 씀. 필요한 묶음: three
쓰는 법: NODE_PATH=<node_modules> python3 _build/seodang3d/build.py [esbuild 실행 파일] → project/seodang/index.html + v8.js … v5.js(급별 훈음 목소리). 문제 검사: python3 _build/seodang3d/data.py json 뒤 node --experimental-default-type=module _build/seodang3d/test.mjs
python3 _build/seodang3d/build.py lines 파일 → 아직 녹음하지 않은 말만 파일로"""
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
# 배경음악: 우리 가락 느낌의 다섯 음(궁상각치우)으로 느긋하게
i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
s = s[:i] + "var CH = [[45, 52, 57, 64], [43, 50, 55, 62], [45, 52, 57, 64], [40, 47, 52, 59], [45, 52, 57, 64], [43, 50, 57, 62], [40, 47, 55, 59], [45, 52, 57, 64]], ME = [69, 0, 0, 72, 74, 0, 76, 0, 0, 74, 0, 72, 69, 0, 0, 67, 0, 0, 64, 0, 67, 69, 0, 0, 0, 0, 76, 0, 79, 0, 76, 74, 0, 72, 0, 74, 69, 0, 0, 0], " + s[j:]
sub('var BT = .29;', 'var BT = .36;')
import hashlib, data
if data.bad: sys.exit('자료 문제 ' + str(data.bad))
VD = H / 'voice'; hv = lambda t: VD / (hashlib.md5(t.encode()).hexdigest()[:10] + '.mp3')
es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
if v.returncode: sys.exit(v.stderr)
rep = dict(BRK=rd(H.parent / 'escape3d/brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.br-s):not(:has(.mn-fr,.mn-mx,.sd-w)),.sh-gi,.sh-bub p,.sh-how li," + '', 1), CSS=rd(H.parent / 'shop3d/shop.css') + rd(H.parent / 'mine3d/mine.css') + rd(H / 'seodang.css') + rd(H.parent / 'shop3d/home.css') + rd(H.parent / 'shop3d/play.css'), SOUND=s, LINES=json.dumps(L, ensure_ascii=False), VOICE=json.dumps({k: base64.b64encode(HAVE[k].read_bytes()).decode() for k in WANT if k in HAVE}, ensure_ascii=False), DATA=json.dumps(dict(L=data.D, P=data.P), ensure_ascii=False, separators=(',', ':')), VIEW=v.stdout.replace('</script', '<\\/script'))
out = ROOT / 'project/seodang/index.html'; out.parent.mkdir(exist_ok=True); out.write_text(re.sub(r'\{(CSS|SOUND|LINES|VOICE|VIEW|DATA|BRK)\}', lambda m: rep[m.group(1)], rd(H / 'page.html')), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
miss = []
for d in data.D:
    T = sorted({c['h'] + ' ' + c['s'] for c in d['ch']}); miss += [t for t in T if not hv(t).exists()]
    (out.parent / f"v{d['id']}.js").write_text('Object.assign(window.V3V,' + json.dumps({'nar:' + re.sub(r'[^가-힣]', '', t): base64.b64encode(hv(t).read_bytes()).decode() for t in T if hv(t).exists()}, ensure_ascii=False, separators=(',', ':')) + ');', encoding='utf-8')
print('훈음 녹음 빠짐', len(miss), miss[:5])
