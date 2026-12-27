"""과목방(gradeN/과목/index.html)과 학기 목록(gradeN/과목/sem*/index.html)의 화면(2026-12-27). apply_theme.py의 put_gdir()가 부름.
과목방 = 두 학기를 나란히(단원 이름은 학기 목록에서 읽음), 학기 목록 = 왼쪽 단원 차례, 오른쪽 그 단원의 차시(휴대폰은 예전처럼 펼침).
원래 카드와 글은 그대로 두고 자리만 옮김 — 메뉴를 더하는 방법은 예전과 같음. 아이콘 상자·남색 띠·흰 판으로 되돌리지 말 것."""
import re, importlib.util as U
from pathlib import Path
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sp = U.spec_from_file_location('hj_home', HERE / 'home.py'); hm = U.module_from_spec(sp); sp.loader.exec_module(hm)
def css(up):
    return (HERE / 'grade.css').read_text(encoding='utf-8').replace('../img/home/', up + 'img/home/') + (HERE / 'subj.css').read_text(encoding='utf-8')
def head(g, k, up, d, extra=''):
    """제목 줄: 과목 물건 그림 · '3학년 수학' · (학기 목록이면) 학기와 버전 고르기 · 다른 과목"""
    im = f'img/home/i{g}-{k}.webp'; pic = f'<img src="{up}{im}" width="600" height="440" alt="">' if (ROOT / im).exists() else ''
    ot = ''.join(f'<a href="{d}{x}/index.html"' + (' aria-current="page"' if x == k else '') + f'>{n}</a>' for x, n in hm.SUB.items())
    return (f'<div class="sj-top">{pic}<div class="sj-h"><a class="sj-bk" href="{d}index.html">{g}학년 교실</a><h2 class="sj-t">{g}학년 {hm.SUB[k]}</h2>{extra}</div><nav class="sj-o" aria-label="다른 과목">{ot}</nav></div>')
def wrap(g, k, up, body, js=''):
    a, b = hm.TINT[g]
    return f'<!--hj-gdir-->{hm.LIGHT}<style id="gr-css">{css(up)}</style><div class="gr sj" data-s="c" style="--ink:{b};--n:2">{body}</div>{hm.GRJS}{js}<!--/hj-gdir-->'
def room(g, k, gd):
    """과목방. gd = gdir(g, '../')"""
    h = dict(re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S)).get(k)
    if not h: return ''
    V = {}
    for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', h, re.S):
        for u, _, t in hm.links(c, 'hd-sem'): V.setdefault(t[0], {})[v == '교과서'] = u
    cols = ''
    for m in '12' if V else '':
        q = V.get(m, {}); L = hm.units(f'grade{g}/{k}/' + q[True].split(f'/{k}/')[-1]) if True in q else []
        inner = ('<ol class="gr-u">' + ''.join(f'<li><a href="{q[True]}#unit-{n}"><b>{n}</b>{x}</a></li>' for n, x in L) + '</ol><p class="gr-v">' + (f'<a href="{q[True]}">{"교과서 차시 모두" if g > 2 else "차시 모두 보기"}</a>' if True in q else '')
                 + (f'<a href="{q[False]}">홍지희 선생님 버전<small>{hm.WHAT[k]}</small></a>' if False in q else '') + '</p>') if q else f'<p class="gr-w">{m}학기 자료는 아직 없어요.</p>'
        cols += f'<section class="sj-c"><h3>{m}학기</h3>{inner}</section>'
    ex = ''
    for lab, c in re.findall(r'<div class="hd2-g"><i>(.*?)</i><span>(.*?)</span></div>', h, re.S):
        ex += f'<section class="sj-e"><h3>{lab}</h3><p>' + ''.join(f'<a href="{u}"{" target=_blank rel=noopener" if u.startswith("http") else ""}>{t}</a>' for u, _, t in hm.links(c, 'hd-gl')) + '</p></section>'
    return wrap(g, k, '../../', head(g, k, '../../', '../') + (f'<div class="sj-row">{cols}</div>' if cols else '') + f'<div class="sj-x">{ex}</div>')
def lst(g, k, sem):
    """학기 목록. sem = 'sem1' 'sem2-hong' …"""
    d = ROOT / f'grade{g}/{k}'; m = sem[3]; hong = '-' in sem; al = next((x.name[4:] for x in sorted(d.glob('sem?-*')) if (x / 'index.html').exists()), '')
    def ok(x): return (d / x / 'index.html').exists()
    def tab(x, n, on): return f'<a href="../{x}/index.html"' + (' aria-current="page"' if on else '') + f'>{n}</a>'
    s = ''
    for q in '12':
        x = f'sem{q}{al if hong else ""}'; x = x if ok(x) else f'sem{q}'
        s += tab(x, f'{q}학기', q == m) if ok(x) else f'<span>{q}학기</span>'
    v = ''
    if al and ok(f'sem{m}') and ok(f'sem{m}{al}'): v = f'<p class="sj-v">{tab(f"sem{m}", "교과서", not hong)}{tab(f"sem{m}{al}", "홍지희 선생님 버전", hong)}</p>'
    return wrap(g, k, '../../../', head(g, k, '../../../', '../../', f'<div class="sj-g"><p class="sj-m">{s}</p>{v}</div>'), '<script>' + (HERE / 'subj.js').read_text(encoding='utf-8') + '</script>')
