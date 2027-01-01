"""차근차근 사회 만들기: python3 -B _build/steps_soc/build.py [map …]
화면 틀은 차근차근 소수(grade4/math/decimal/index.html)를 빌려 글 몇 곳만 바꾸고, 수학 그림판 대신 draw.js를 넣음(바꿀 곳을 못 찾으면 멈춤).
대본 map.py → 말을 바꾸면 voice.py로 다시 녹음(녹음과 글이 다르면 멈춤, DRY=1이면 소리 없이 화면만)"""
import sys, re, os, json, shutil, importlib
from pathlib import Path
H0 = H = Path(__file__).resolve().parent; sys.path.append(str(H.parent / 'steps_sci')); R = H.parent.parent; BASE = R / 'grade4/math/decimal'; J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
def one(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
def scenes(m, k, T):
    who, ss = m.L[k]; i = 0; out = []
    for s in ss:
        o = {'stage': s['stage']}; ls = []
        for l in s['lines']:
            if isinstance(l, (int, float)): ls.append({'act': 'timer', 'arg': l}); continue
            w, t, kk = (who, l['t'], l['k']) if isinstance(l, dict) else ('선생님', *l) if isinstance(l, tuple) else ('선생님', l, None)
            d = {'who': w, 'text': t}
            if kk: d.update(act='reveal', arg=kk)
            if T:
                assert i < len(T) and T[i][0] == t, ('녹음과 글이 달라요 — voice.py를 다시 돌리세요', k, t); d['t'], d['d'] = T[i][1:]
            else: d['t'], d['d'] = 0, 0
            i += 1; ls.append(d)
        if 'title' in s: o['title'] = s['title']
        else: o.update(c=s['c'], **({'w': s['w']} if 'w' in s else {}))
        if 'num' in s: o.update(num=s['num'], tot=10)
        o['lines'] = ls; out.append(o)
    n = [o['num'] for o in out if 'num' in o]; assert n == list(range(1, 11)), (k, n); return out
PAL = "function pal(t){return /방위|위도|경도|위치/.test(t)?['#f7a8b5','#fbd5dc','#d3546b']:/기호|범례|대륙|대양/.test(t)?['#ffd27a','#f6e2b3','#b07a12']:/넓은|축척|거리|크기/.test(t)?['#b9c8f5','#d9e1fa','#4a62b8']:/높낮이|산|강|바다/.test(t)?['#9fd8bb','#cfe9da','#2f7d5a']:['#c9b5ef','#e4dafa','#6c4bb4']}"
def draw():
    return one((H0 / 'draw.js').read_text(encoding='utf-8'), '/*@SPRITES@*/{}', (H0 / 'sprites.json').read_text(encoding='utf-8'))
def main(nm):
    m = importlib.import_module(nm); H = Path(m.__file__).resolve().parent; out = R / m.OUT; (out / 'img').mkdir(parents=True, exist_ok=True); up = '../' * len(Path(m.OUT).parts); g = int(m.OUT[5])
    for f in ('teacher', 'girl', 'boy'): shutil.copy(BASE / f'img/{f}.png', out / f'img/{f}.png')
    if hasattr(m, 'IMG'): shutil.copytree(H / 'img' / m.IMG, out / 'img' / m.IMG, dirs_exist_ok=True)
    T = {} if os.environ.get('DRY') else json.loads((H / f'times/{nm}.json').read_text(encoding='utf-8'))
    (out / 'scenes.json').write_text(J({k: scenes(m, k, T.get(k)) if T else scenes(m, k, None) for k in m.L}), encoding='utf-8')
    s = BASE.joinpath('index.html').read_text(encoding='utf-8')
    s = one(s, '<title>차근차근 소수 ·', f'<title>{m.TITLE} ·'); s = one(s, '<h1>차근차근 소수</h1>', f'<h1>{m.TITLE}</h1>'); s = one(s, "const KEY='dec'", f"const KEY='{m.KEY}'")
    s, n = re.subn(r'const LESSONS=\{.*?\};\n', lambda _: f'const LESSONS={J(m.LESSONS)};\n', s, count=1); assert n == 1
    s = one(s, "const SEMNAME=s=>({})[s]||s+'학기'", f'const SEMNAME=s=>({J(m.NAMES)})[s]||s'); s = one(s, 'aria-label="학기"', 'aria-label="묶음"')
    s, n = re.subn(r'function pal\(t\)\{.*?\n', lambda _: getattr(m, 'PAL', PAL) + '\n', s, count=1); assert n == 1
    s, n = re.subn(r'<nav class="mfn">.*?</nav>', f'<nav class="mfn"><a id="hj-home" href="{up}index.html">홈</a><a class="tolist" href="../index.html">{g}학년 {getattr(m, 'ROOM', '사회방')}</a><a href="{up}common/steps/index.html">차근차근 시리즈</a></nav>', s, count=1); assert n == 1
    if hasattr(m, 'CREDIT'): s = one(s, '차근차근 시리즈</a></nav>', f'차근차근 시리즈</a></nav><p style="margin:10px auto 0;text-align:center;font-size:13px;line-height:1.5;color:#6b7280;padding:0 16px">{m.CREDIT}</p>')
    a, b = s.index('/* 소수 한 자리 띠'), s.index('/* ---- 배치 ---- */'); d = m.draw(draw(), H) if hasattr(m, 'draw') else draw() + one((H / 'draw_geo.js').read_text(encoding='utf-8'), '/*@GEO@*/{}', (H / 'geo.json').read_text(encoding='utf-8')); s = s[:a] + d + s[b:]
    s = one(s, '.sub b{flex-shrink:0}', '.sub b{flex-shrink:0}\n.sub span{text-wrap:balance}')
    s = one(s, 'const CW={', 'const CW={"°":380,"²":380,'); s = one(s, 's.textContent=text;', "s.textContent=text.replace(/°/g,'°\\u2060');")
    (out / 'index.html').write_text(s, encoding='utf-8'); print(nm, len(m.L), '차시', len(s) // 1024, 'KB')
if __name__ == '__main__':
    for x in sys.argv[1:] or ['map']: main(x)
