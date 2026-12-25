"""말판 놀이 공통 빌드. 놀이 폴더의 build.py가 mk.run(폴더, 이름, 자료, 가락, 빠르기)을 부름"""
from pathlib import Path
import base64, hashlib, json, os, re, subprocess, sys
B = Path(__file__).resolve().parent.parent; E = B / 'escape3d'; rd = lambda f: Path(f).read_text(encoding='utf-8'); J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
key = lambda w, t: w + ':' + re.sub(r'[^가-힣A-Za-z0-9]', '', t); b64 = lambda f: base64.b64encode(f.read_bytes()).decode()
def run(H, name, data, ME, BT='.31', CH=None, extra=None):
    H = Path(H); L = json.loads(rd(H / 'lines.json')); WANT = {key(w, t): t for v in L.values() for w, t in v}
    HAVE = {json.loads(rd(f.with_suffix('.json')))[0]: f for f in sorted((E / 'voice').glob('*.mp3'))}
    if sys.argv[1:2] == ['lines']: D = {k: t for k, t in WANT.items() if k not in HAVE}; Path(sys.argv[2]).write_text(json.dumps(D, ensure_ascii=False, indent=0), encoding='utf-8'); sys.exit(print('새로 녹음할 말', len(D)))
    print('말소리', len(WANT), '빠짐', [t for k, t in WANT.items() if k not in HAVE])
    s = rd(E / 'sound3d.js'); i = s.index('var CH = [['); j = s.index('PT = [0, 2, 1, 3, 2, 1];', i)
    CH = CH or [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 53, 57, 60]] * 2; assert len(ME) == 32
    s = s[:i] + f'var CH = {CH}, ME = {ME}, ' + s[j:]; assert s.count('var BT = .29;') == 1; s = s.replace('var BT = .29;', f'var BT = {BT};')
    es = next((a for a in sys.argv[1:]), 'esbuild'); v = subprocess.run([es, str(H / 'main.js'), '--bundle', '--loader:.bin=binary', '--minify', '--format=iife', '--charset=utf8', '--legal-comments=inline'], capture_output=True, text=True, env=dict(os.environ))
    if v.returncode: sys.exit(v.stderr)
    rep = dict(BRK=rd(E / 'brk.js').replace("var SEL = '", "var SEL = '.sh-panel h2,.sh-panel p:not(.big),.tr-w,.sh-how li,", 1), CSS=''.join(rd(B / f) for f in ('shop3d/shop.css', 'mine3d/mine.css', 'seodang3d/seodang.css', 'bread3d/bread.css', 'shop3d/look.css', 'board3d/board.css', 'trip3d/who.css')) + rd(H / 'game.css'), SOUND=s, LINES=J(L), VOICE=J({**{k: b64(HAVE[k]) for k in WANT if k in HAVE}, **(extra or {})}), DATA=J(data), VIEW=v.stdout.replace('</script', '<\\/script'))
    P = json.loads(rd(H / 'page.json')); rep.update({k.upper(): v for k, v in P.items()}, NAME=name)
    pg = rd(B / 'board3d/page.html'); out = B.parent / f'project/{name}/index.html'; out.parent.mkdir(parents=True, exist_ok=True); out.write_text(re.sub(r'\{([A-Z]+)\}', lambda m: rep[m.group(1)], pg), encoding='utf-8'); print(out, out.stat().st_size // 1024, 'KB')
