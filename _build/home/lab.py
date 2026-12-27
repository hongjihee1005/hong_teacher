"""탐구 실험관 메뉴(gradeN/science/explore/)와 만들기 공방 메뉴(gradeN/science/make/)의 화면(2026-12-27). apply_theme.py의 put_gdir()가 부름.
실험관 = 왼쪽 단원, 오른쪽 그 단원의 실험 사진(누르면 그 실험이 바로 열림), 공방 = 작품 사진. 단원과 작품은 원래 카드에서, 실험 이름은 실험관 원본 data.js에서 읽음.
사진 img/lab/<학년>-<파일>-<실험 id>.webp · <학년>-make-<파일>.webp — 실험관·공방 화면의 입체 장면을 그대로 찍은 것(labphoto.js). 실험을 더하면 사진도 하나."""
import re, sys, html
from pathlib import Path
import importlib.util as U
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sp = U.spec_from_file_location('hj_subj', HERE / 'subj.py'); sj = U.module_from_spec(sp); sp.loader.exec_module(sj); hm = sj.hm
sys.path.insert(0, str(ROOT / '_build/explore')); import hong_links as HL
UP = '../../../'
def cards(s): return [(m[1], m[2], m[3], m[4]) for m in re.finditer(r'<a class="card room"[^>]*href="([^"]+)".*?class="nm">(.*?)</span><span class="hj-mt">(.*?)</span><small>(.*?)</small>', s, re.S)]
def pic(n, a=''):
    f = f'img/lab/{n}.webp'; return f'<img src="{UP}{f}" width="630" height="360" alt="" loading="lazy" decoding="async">' if (ROOT / f).exists() else '<i class="lx-no"></i>'
def subs(g, f):
    p = ROOT / '_build/explore' / HL.SRC[g].get(f, '-') / 'src/data.js'; t = p.read_text(encoding='utf-8') if p.exists() else ''
    return {m[1]: m[2] for m in re.finditer(r"\b(e\d+):\{no:\d+,[^}]*?sub:'([^']*)'", t)}
def head(g, on):
    d = ROOT / f'grade{g}/science'; T = [('explore', '탐구 실험관', '../explore/index.html', ''), ('make', '만들기 공방', '../make/index.html', ''), ('labs', '실험 준비 길잡이', '../labs.html', ' class="hj-tonly"')]
    t = ''.join(f'<a{c} href="{u}"' + (' aria-current="page"' if k == on else '') + f'>{n}</a>' for k, n, u, c in T if (d / u[3:]).exists())
    o = ''.join(f'<a href="{UP}grade{x}/science/{on}/index.html"' + (' aria-current="page"' if x == g else '') + f'>{x}</a>' for x in range(3, 7))
    return f'<div class="sj-top"><div class="sj-h"><a class="sj-bk" href="../index.html">{g}학년 과학</a><h2 class="sj-t">{dict((a, b) for a, b, *_ in T)[on]}</h2><div class="sj-g"><p class="sj-v">{t}</p></div></div><nav class="sj-o lx-g" aria-label="학년">{o}<span>학년</span></nav></div>'
def tile(u, p, no, n, s='', x=''):
    s = s.replace(' · ', '\u00a0· '); return f'<li><a href="{u}">{pic(p)}<span class="lx-n">{f"<b>{no}</b>" if no else ""}{n}</span>{f"<small>{s}</small>" if s else ""}</a>{x}</li>'
def explore(g, s):
    U_ = {}
    for u, n, mt, _ in cards(s): U_.setdefault(mt, []).append((u[:-5], n))
    L = ''; sem = ''; i = 0
    for mt in sorted(U_):
        m, un = re.match(r'(\d)학기 (\d)단원', mt).groups()
        if m != sem: sem = m; L += f'<p class="lx-s">{m}학기</p>'; i += 1
        t = ''
        for f, n in U_[mt]:
            nm = HL.names(g, f); sb = subs(g, f)
            if f == 'life':
                C = lambda k, q: '<p class="lx-c">조건 고르기' + ''.join(f'<a href="life.html#{k}-{a}">{b}</a>' for a, b in q) + '</p>'
                t += tile('life.html#seed-water', '3-life-seed-water', 1, nm['seed-water'], '', C('seed', [('water', '물'), ('temp', '온도'), ('light', '빛')])) + tile('life.html#kale-water', '3-life-kale-water', 2, nm['kale-water'], '', C('kale', [('water', '물'), ('light', '햇빛')]))
            elif nm: t += ''.join(tile(f'{f}.html#{k}', f'{g}-{f}-{k}', q + 1 if len(nm) > 1 else 0, v, sb.get(k, '')) for q, (k, v) in enumerate(nm.items()))
            else: t += tile(f + '.html', f'{g}-{f}', 0, n, '그림으로 살펴보고 미션을 풀어요')
        t1 = U_[mt][0][1]; i += 1
        L += f'<h3 class="lx-u"><button type="button" aria-expanded="false" data-m="{m}" id="u{m}{un}"><b>{un}</b>{t1}</button></h3><div class="lx-p" hidden><h4>{t1}</h4><ul>{t}</ul></div>'
    return sj.wrap(g, 'science', UP, head(g, 'explore') + f'<div class="lx" style="grid-template-rows:repeat({i},auto) 1fr;--sp:{i + 1}">{L}</div>', '<script>' + (HERE / 'lab.js').read_text(encoding='utf-8') + '</script>')
def make(g, s):
    C = sorted(cards(s), key=lambda c: c[2])
    t = ''.join(tile(u, f'{g}-make-{u[:-5]}', 0, n, mt + ' · ' + sm.split(' · ', 1)[-1]) for u, n, mt, sm in C)
    return sj.wrap(g, 'science', UP, head(g, 'make') + f'<div class="lx-w"><ul class="lx-m n{len(C)}">{t}</ul></div>')
