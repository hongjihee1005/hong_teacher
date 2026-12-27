#!/usr/bin/env python3
"""3D 놀이 서른 가지(2026-12-25 선생님 요청) → project/<폴더>/index.html
공용 틀 kit.js(3D 장면·카메라·누르기·소리·저장)·kit.css·page.html + 게임마다 games/<이름>/(meta.json · 배움 노트 learn.txt(note.js) · ui.html 화면 조각 · game.css · game.js, 있으면 data.js · 학생 안내 kid.txt · 설명서 edu.txt(guide.py가 project/guide3d/) · 더한 활동 more.js는 game.js의 /*@MORE*/ 자리에).
글꼴은 fonts/(모두 SIL OFL — 이름은 fonts/README.txt)에서 쓰는 글자만 잘라 넣음(fonttools·brotli 필요).
    python3 -B _build/play3d/build.py [이름…]"""
import base64, io, json, re, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[1]; rd = lambda f: Path(f).read_text(encoding='utf-8')
from fontTools import subset; from fontTools.ttLib import TTFont
def face(name, f, w, txt):
    ft = TTFont(f); ft['head'].modified = ft['head'].created; o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'tnum', 'ccmp']; o.recalc_timestamp = False
    no = sorted(set(txt) - {chr(c) for c in ft.getBestCmap()}); no and print('  글꼴에 없는 글자', Path(f).name, ''.join(no))
    s = subset.Subsetter(o); s.populate(text=txt); s.subset(ft); ft.flavor = 'woff2'; b = io.BytesIO(); ft.save(b); return f"@font-face{{font-family:{name};font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format('woff2')}}"
def edu(f='edu.txt'):
    E = {}; g = None; std = {}
    for l in rd(H.parent / 'changche/data/std2022.txt').splitlines():
        x = re.match(r'\[(\S+?)\] (.+)', l)
        if x: std.setdefault(x[1], x[2])
    for l in rd(H / f).splitlines():
        if l.startswith('## '): a = [x.strip() for x in l[3:].split(' | ')]; g = E[a[0]] = dict(sub=a[1], gr=a[2], what=a[3], name=(a + [''])[4], act=[])
        elif l.startswith('@ '): g['act'].append([x.strip() for x in (l[2:] + ' ').split(' | ')])
        elif g and ':' in l: k, v = l.split(':', 1); g[k] = [(c, std[c]) for c in v.split()] if k == 'std' else v.strip()
    return E
EDU = edu()
KID = {x[0].strip(): [y.strip() for y in x[1:]] for x in (l.split('|') for l in rd(H / 'kid.txt').splitlines()) if len(x) > 1 and not x[0].startswith('#')}
def learn():
    L = {}; g = None
    for l in rd(H / 'learn.txt').splitlines():
        if l.startswith('## '): g = L[l[3:].strip()] = dict(a={}, k={})
        elif l.startswith('@ '):
            x = [y.strip() for y in l[2:].split(' | ')]; assert len(x) == 4 and all(x), l; n, _, k = x[0].partition('='); g['a'][n] = x[1:]
            if k: g['k'][k] = n
    return L
LEARN = learn(); LOGO = '<img alt="" src="data:image/webp;base64,' + base64.b64encode((H.parent / 'logo/logo96.webp').read_bytes()).decode() + '">'
# '안내' 창 맨 아래 저작권 한 줄(2026-12-26 선생님 요청) — 놀이 화면은 가리지 않게 여기에만
CR = '<p class="kcr">© 초등교사 홍지희 · <a href="https://hongjihee1005.github.io/hong_teacher/copyright.html" target="_blank" rel="noopener">저작권 안내</a></p>'
def one(d):
    m = json.loads(rd(d / 'meta.json')); js = rd(H / 'kit.js') + 'window.LEARN=' + json.dumps(dict(LEARN[d.name], dir=m['dir'], logo=LOGO), ensure_ascii=False).replace('</', '<\\/') + ';\n' + rd(H / 'note.js') + rd(H / 'props.js') + (rd(H / 'zoo.js') if m.get('zoo') else '') + (rd(d / 'data.js') if (d / 'data.js').exists() else '') + (f"\nvar LEVELS={rd(d / 'levels.json')};\n" if (d / 'levels.json').exists() else '') + rd(d / 'game.js').replace('/*@MORE*/', (rd(d / 'more.js') if (d / 'more.js').exists() else '') + (rd(d / 'more2.js') if (d / 'more2.js').exists() else '') + (rd(d / 'more3.js') if (d / 'more3.js').exists() else '')); ui = rd(d / 'ui.html')
    bad = [n for n in LEARN[d.name]['a'] if f"['{n}'," not in js and f"'{n}'" not in js]; assert not bad, f'learn.txt에 없는 활동 {d.name} {bad}'
    kid = '<ol class="kd">' + ''.join(f'<li>{x}</li>' for x in KID[m['dir']]) + '</ol>'; learn = kid + f'<a class="kt" href="../guide3d/index.html#{m["dir"]}" target="_blank" rel="noopener">선생님용 설명서</a>' + CR
    txt = ''.join(chr(c) for c in range(32, 127)) + '×÷−…·○□°²³©' + ''.join(sorted(set(re.findall(r'[가-힣ㄱ-ㅎ①-⑩\u2010-\u2027\u3000-\u303f]', js + ui + json.dumps(m, ensure_ascii=False) + learn + rd(H / 'page.html')))))
    F = H / 'fonts'; fonts = face('P3T', F / m['font'], '400 900', txt) + face('P3B', F / m['body'][0], '400 600', txt) + face('P3B', F / m['body'][1], '700 900', txt)
    rep = dict(TITLE=m['title'], DESC=m['desc'], FONTS=fonts, CSS=rd(H / 'kit.css') + rd(d / 'game.css'), LIST=m['list'], LISTN=m['listn'], UI=ui, HOW=learn, JS=js)
    s = re.sub(r'\{(' + '|'.join(rep) + r')\}', lambda x: rep[x[1]], rd(H / 'page.html')); out = ROOT / 'project' / m['dir'] / 'index.html'; out.parent.mkdir(exist_ok=True)
    if not out.exists() or rd(out) != s: out.write_text(s, encoding='utf-8')
    print(out.relative_to(ROOT), len(s) // 1024, 'KB')
if __name__ == '__main__':
    import guide; guide.main(EDU, LEARN, edu)
    from multiprocessing import Pool; import os
    L = [d for d in sorted((H / 'games').iterdir()) if (d / 'game.js').exists() and (len(sys.argv) < 2 or d.name in sys.argv[1:])]
    with Pool(max(1, min(len(L), os.cpu_count() or 1))) as p: p.map(one, L, 1)
