#!/usr/bin/env python3
"""메뉴 페이지(첫 화면·학년·과목·학기 목록)에 공통 디자인을 입힙니다.

    python3 _build/theme/apply_theme.py            # 모든 메뉴 페이지
    python3 _build/theme/apply_theme.py a.html b.html

여러 번 실행해도 안전합니다(표시 사이를 새 내용으로 바꿉니다).
theme.css / theme.js 를 고친 뒤 다시 실행하면 전체에 반영됩니다.
"""
import json, pathlib, posixpath, re, sys, os

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = pathlib.Path(__file__).resolve().parent
FONT = '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css">'
HOME_SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9.2V20h13V9.2"/><path d="M10 20v-5.5h4V20"/></svg>')
SEP_SVG = ('<svg class="c-sep" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
           '<path d="m9 6 6 6-6 6"/></svg>')

def is_menu(f, s):
    if 'http-equiv="refresh"' in s: return False
    rel = f.relative_to(ROOT).as_posix()
    if rel.startswith('_') or '/_' in rel: return False
    return rel == 'index.html' or 'class="crumb"' in s

def subj(rel):
    """과목 색은 학년 안의 과목 폴더에만(project/math/ 같은 수학게임 모음에는 붙이지 않음)"""
    m = re.match(r'grade\d/(korean|math|social|science)/', rel)
    return m.group(1) if m else ''

def clean(label):
    label = re.sub(r'<[^>]+>', '', label).strip()
    return re.sub(r'^[^\w가-힣]+', '', label).strip() or label

def crumb(m, rel):
    links = re.findall(r'<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', m.group(1), re.S)
    root_rel = os.path.relpath('index.html', os.path.dirname(rel) or '.').replace('\\', '/')
    out = []
    for href, lab in links:
        if href == root_rel or '초등교사 홍지희' in lab:
            out.append(f'<a class="c-link c-home" href="{href}">{HOME_SVG}<span>홈</span></a>')
        else:
            lab = clean(lab); lab = RENAME.get(lab, lab)
            if posixpath.normpath(posixpath.join(posixpath.dirname(rel), href)) == 'special/index.html': href = posixpath.relpath('project/index.html', posixpath.dirname(rel) or '.')
            out.append(f'<a class="c-link" href="{href}">{lab}</a>')
    mm = re.match(r'grade\d/\w+/sem(\d)(?:-(\w+))?/index\.html$', rel.replace('\\', '/'))
    if mm and out:
        suf = {'hong': ' · 홍지희 버전', 'soop': ' · 홍지희 버전', 'inquiry': ' · 탐구 버전'}.get(mm.group(2) or '', '')
        out.append(f'<span class="c-link c-cur" aria-current="page">{mm.group(1)}학기{suf}</span>')
    return '<nav class="crumb" aria-label="현재 위치">' + SEP_SVG.join(out) + '</nav>'

CHEV = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
        '<path d="m6 9 6 6 6-6"/></svg>')
CARD = re.compile(r'<a class="card room([^"]*)"([^>]*)>(.*?)</a>', re.S)
WRAP = re.compile(r'<div class="rw" data-hj="1">(<a class="card room.*?</a>)<button class="r-tg".*?</button><div class="r-sub".*?</div></div>', re.S)

def text(h):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h)).strip()

def children(target):
    """누르면 펼쳐질 하위 메뉴: 대상 페이지의 방 카드, 없으면 종류 탭."""
    if not target.exists(): return []
    t = WRAP.sub(lambda m: m.group(1), target.read_text(encoding='utf-8'))
    out = []
    for m in CARD.finditer(t):
        attrs, body = m.group(2), m.group(3)
        href = re.search(r'href="([^"]+)"', attrs)
        if not href: continue
        nm = re.search(r'<span class="nm">(.*?)</span>', body, re.S)
        ico = re.search(r'<span class="ico">(.*?)</span>', body, re.S)
        acc = re.search(r'--acc:\s*(#[0-9A-Fa-f]{3,8})', attrs)
        out.append(dict(href=href.group(1), label=clean(nm.group(1)) if nm else '', ico=text(ico.group(1)) if ico else '',
                        wait='wait' in m.group(1), acc=acc.group(1) if acc else ''))
    if not out:
        for m in re.finditer(r'<a class="tab"[^>]*href="(#[\w-]+)"[^>]*>(.*?)</a>', t, re.S):
            lab = re.sub(r'<span class="cnt">.*?</span>', '', m.group(2))
            out.append(dict(href=m.group(1), label=clean(lab), ico=re.match(r'^\W*', text(lab)).group(0).strip(), wait=False, acc=''))
    return out

def submenus(s, f):
    s = WRAP.sub(lambda m: m.group(1), s)
    n = [0]
    def one(m):
        cls, attrs = m.group(1), m.group(2)
        if 'wait' in cls or 'nosub' in cls: return m.group(0)
        href = re.search(r'href="([^"]+)"', attrs)
        if not href or href.group(1).startswith(('http', '#')): return m.group(0)
        tgt = (f.parent / href.group(1).split('#')[0]).resolve()
        kids = children(tgt)
        if len(kids) < 2: return m.group(0)
        base = os.path.relpath(tgt.parent, f.parent).replace('\\', '/')
        n[0] += 1; sid = f'rsub{n[0]}'
        nm = re.search(r'<span class="nm">(.*?)</span>', m.group(3), re.S)
        title = clean(nm.group(1)) if nm else ''
        items = []
        for k in kids:
            h = k['href'] if k['href'].startswith(('#', 'http', 'mailto:')) else (base + '/' + k['href'] if base != '.' else k['href'])
            if k['href'].startswith('#'): h = href.group(1).split('#')[0] + k['href']
            st = f' style="--acc:{k["acc"]}"' if k['acc'] else ''
            ico = f'<span class="r-ico" aria-hidden="true">{k["ico"]}</span>' if k['ico'] else ''
            if k['wait']:
                items.append(f'<span class="r-item r-wait"{st}>{ico}<span>{k["label"]}</span><small>준비 중</small></span>')
            else:
                items.append(f'<a class="r-item" href="{h}"{st}>{ico}<span>{k["label"]}</span></a>')
        btn = (f'<button class="r-tg" type="button" aria-expanded="false" aria-controls="{sid}" '
               f'aria-label="{title} 안의 메뉴 펼치기">{CHEV}</button>')
        return (f'<div class="rw" data-hj="1">{m.group(0)}{btn}<div class="r-sub" id="{sid}" hidden>'
                + ''.join(items) + '</div></div>')
    return CARD.sub(one, s)


# ───────── 학년 수업 길잡이(2026-10-27 선생님: '배열도 다시 설계'): 과목마다 교과서 1·2학기 / 홍지희 버전 1·2학기 / 더 보기를 한눈에 ─────────
# 학년 쪽(gradeN/index.html)과 첫 화면(학년 단추 → 그 학년 길잡이)에 apply()가 넣습니다. 표시 <!--hj-gdir-->.
GDIR_RE = re.compile(r'<!--hj-gdir-->.*?<!--/hj-gdir-->', re.S)
SUBJ_NM = {'korean': '국어', 'math': '수학', 'social': '사회', 'science': '과학'}
ARROW = ('<svg class="hd-arr" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" '
         'stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>')

# 과목 칸 아래 '그 밖의 방'이 많으면(2026-12-24 선생님: '수학 아래에 메뉴가 너무 많다') 같은 갈래끼리 한 줄로 묶음 —
# 이름표(게임·영상·차근차근) + 짧은 이름 글자 링크. 갈래에 하나뿐이면 예전처럼 한 줄 항목으로 둠.
GEXT = [('게임', lambda l: '게임' in l or '3D' in l or '놀이' in l, lambda l: re.sub(r'^우리 마을\s*|\s*3D$', '', l)),
        ('영상', lambda l: '영상' in l, lambda l: re.sub(r'\s*·\s*영상$', '', l)),
        ('차근차근', lambda l: l.startswith('차근차근'), lambda l: l.replace('차근차근', '', 1).strip())]

def gkind(label):
    """과목방 카드의 갈래 — 길잡이 '더 보기'와 과목방(_build/menutabs/rooms.py)이 함께 씀"""
    if re.search(r'^\d학기|선생님용', label): return '수업'
    if '영상' in label: return '영상'
    if re.search(r'받아쓰기|글쓰기|맞춤법|사전|기초연산|차근차근', label): return '연습'
    return '활동'

def gexts(items, root='', flat=False):
    if not items: return ''
    def a(e, inner, cls):
        tg = ' target="_blank" rel="noopener"' if e['url'].startswith('http') else ''
        return f'<a class="{cls}" href="{e["url"]}"{tg} title="{e["label"]}">{inner}</a>'
    groups, rest = {}, []
    for e in items:
        for name, hit, short in GEXT:
            if hit(e['label']): groups.setdefault(name, []).append(e); break
        else: rest.append(e)
    rows = []
    for name, hit, short in GEXT:
        g = groups.get(name, [])
        if len(g) == 1: rest.append(g[0])
        elif g and name == '차근차근':
            hub = dict(g[0], url=root + 'common/steps/' + ('science' if '/science/' in g[0]['url'] else 'social' if '/social/' in g[0]['url'] else 'math') + '.html', label='차근차근 시리즈', ico='🪜')
            rest.append(hub); items = items + [hub]
        elif g:
            links = ''.join(a(e, short(e['label']), 'hd-gl') for e in g)
            rows.append(f'<span class="hd2-g"><i>{name}</i>{links}</span>' if flat else f'<div class="hd-grp"><span class="hd-gn">{name}</span><span class="hd-gls">{links}</span></div>')
    if flat:   # 길잡이 표의 '더 보기'(2026-12-26 전체 메뉴 정리): 모든 과목이 연습 → 활동 → 영상 차례, 묶음마다 한 줄
        L = [e for e in items if e['label'] == '차근차근 시리즈' or not e['label'].startswith('차근차근') or any(e is r for r in rest)]
        out = ''
        for k in ('연습', '활동', '영상'):
            l = [e for e in L if gkind(e['label']) == k]
            if l: out += f'<div class="hd2-g"><i>{k}</i><span>' + ''.join(a(e, re.sub(r'\s*·\s*영상$', '', e['label']), 'hd-gl') for e in l) + '</span></div>'
        return f'<div class="hd2-x">{out}</div>'
    one = ''.join(a(e, f'<span class="r-ico" aria-hidden="true">{e["ico"]}</span><span>{e["label"]}</span>'
                    + (f'<small class="hd-sub">{e["label2"]}</small>' if e.get('label2') else ''), 'hd-ext') for e in items if any(e is r for r in rest))
    return f'<div class="hd-exts">{one}{"".join(rows)}</div>'

def gdir(g, pre):
    """g학년 길잡이 HTML. pre: 이 쪽에서 gradeN/ 폴더까지의 앞 경로('' 또는 'gradeN/')."""
    gi = ROOT / f'grade{g}' / 'index.html'
    cols, more = [], []
    for c in children(gi):
        h = c['href']; key = h.split('/')[0]
        if key not in SUBJ_NM or c['wait']:
            if not c['wait']: more.append(c)
            continue
        kids = children(ROOT / f'grade{g}' / h)
        base = posixpath.dirname(h)
        tb, hong, ext = {}, {}, []
        for k in kids:
            lab = k['label']; sem = '1' if '1학기' in lab else '2' if '2학기' in lab else ''
            url = k['href'] if re.match(r'https?://', k['href']) else pre + posixpath.normpath(base + '/' + k['href'])
            it = dict(k, url=url)
            if sem and '홍지희' in lab: hong[sem] = it
            elif sem and lab.replace('·', '').strip().startswith(f'{sem}학기') and len(lab) <= 6: tb[sem] = it
            else: ext.append(it)
        def sems(d, name):
            if not d: return ''
            cells = []
            for n in '12':
                it = d.get(n)
                if not it: cells.append(f'<span class="hd-sem hd-none">{n}학기</span>')
                elif it['wait']: cells.append(f'<span class="hd-sem hd-wait">{n}학기<small>준비 중</small></span>')
                else: cells.append(f'<a class="hd-sem" href="{it["url"]}">{n}학기</a>')
            return f'<div class="hd-row"><span class="hd-lab">{name}</span><div class="hd-sems">{"".join(cells)}</div></div>'
        def cell(d, v):
            if not d: return f'<div class="hd2-c hd2-no" data-v="{v}"><span class="hd2-dash">—</span></div>'
            return f'<div class="hd2-c" data-v="{v}"><span class="hd-lab">{v}</span><div class="hd-sems">' + ''.join(
                f'<span class="hd-sem hd-none">{n}학기</span>' if not d.get(n) else f'<span class="hd-sem hd-wait">{n}학기</span>' if d[n]['wait']
                else f'<a class="hd-sem" href="{d[n]["url"]}">{n}학기</a>' for n in '12') + '</div></div>'
        ex = gexts([e for e in ext if not e['wait']], {'': '../', '../': '../../'}.get(pre, ''), flat=True) or '<div class="hd2-x"></div>'
        acc = f' style="--acc:{c["acc"]}"' if c['acc'] else ''
        cols.append(f'<section class="hd-col hd2-r" data-k="{key}"{acc}><a class="hd-head hd2-h" href="{pre}{h}">'
                    f'<span class="r-ico" aria-hidden="true">{c["ico"]}</span><span class="hd-nm">{SUBJ_NM[key]}</span></a>'
                    f'{cell(tb, "교과서")}{cell(hong, "홍지희 선생님 버전")}{ex}</section>')
    foot = ''.join(f'<a class="hd-ext hd-wide" href="{pre}{posixpath.normpath(m["href"])}"><span class="r-ico" aria-hidden="true">{m["ico"]}</span><span class="hd-wnm">{g}학년 {m["label"]}</span>{ARROW}</a>' for m in more)
    head = '<div class="hd2-th"><span></span><span>교과서</span><span>홍지희 선생님 버전</span><span>더 보기</span></div>'
    return (f'<div class="hj-gdir hd2" data-g="{g}"><div class="hd2-t">{head}{"".join(cols)}</div>'
            + (f'<div class="hd-foot">{foot}</div>' if foot else '') + '</div>')

def gfind(g, gd):
    """학년 쪽 맨 위 '이 학년 자료 찾기' 칸과 찾을 목록(2026-12-24 선생님 요청).
    길잡이의 모든 링크 + 학기 목록 쪽의 수업 카드(.html만)를 '이름|주소|어디' 목록으로 넣고 theme.js가 찾음."""
    import html as H
    rows, seen = [], set()
    def add(nm, href, where):
        nm = re.sub(r'<[^>]+>', '', nm); nm = H.unescape(re.sub(r'\s+', ' ', nm)).strip()
        nm = re.sub(r'^[^\w가-힣]+', '', nm).strip()
        if not nm or href in seen: return
        seen.add(href); rows.append([nm, href, where])
    # 단원 이름(2026-12-26): 선생님은 보통 단원으로 찾으므로 맨 앞에. 누르면 그 단원이 펼쳐짐(#unit-N)
    import importlib.util as U; sp = U.spec_from_file_location('hj_home', ROOT / '_build/home/home.py'); hm = U.module_from_spec(sp); sp.loader.exec_module(hm)
    for k, v, c in [(k, v, c) for k, b in re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S) for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', b, re.S)]:
        for u, _, t in hm.links(c, 'hd-sem'):
            for n, x in hm.units(f'grade{g}/{u}'): add(x, f'{u}#unit-{n}', f'{SUBJ_NM.get(k, "")} {"교과서" if v == "교과서" else "홍지희 버전"} {t} {n}단원')
    for k, body in re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S):
        sub = SUBJ_NM.get(k, '')
        for lab, cells in re.findall(r'<span class="hd-lab">(.*?)</span><div class="hd-sems">(.*?)</div>', body, re.S):
            ver = '홍지희 버전' if '홍지희' in lab else '교과서'
            for href, sem in re.findall(r'<a class="hd-sem" href="([^"]+)">(\d)학기</a>', cells):
                where = f'{sub} {ver} {sem}학기'
                if re.match(r'https?://', href): continue
                f = ROOT / f'grade{g}' / href
                if not f.exists(): continue
                t = f.read_text(encoding='utf-8'); i = t.find('<!--/hj-hero-->'); t = t[i if i > 0 else 0:]
                t = re.sub(r'<div class="r-sub".*?</div>', '', t, flags=re.S)
                for h2, nm in re.findall(r'<a class="card[^"]*"[^>]*href="([^"#]+\.html)"[^>]*>.*?class="nm">(.*?)</span>', t, re.S):
                    add(nm, posixpath.normpath(posixpath.join(posixpath.dirname(href), h2)), where)
        for href, nm in re.findall(r'<a class="hd-(?:ext|gl)"[^>]*href="([^"]+)"[^>]*title="([^"]+)"', body):
            add(nm, href, sub)
    for href, nm in re.findall(r'<a class="hd-ext hd-wide" href="([^"]+)">.*?<span class="hd-wnm">(.*?)</span>', gd, re.S):
        add(nm, href, '')
    for k, L in hm.also(g):
        for nm, u in L: add(nm, u, k)
    for i, nm in play3d(g): add(nm + ' 3D', f'../project/{i}/index.html', '3D 체험관')   # 메뉴에는 '3D 체험관' 한 줄뿐이라 이름은 여기서 찾음(2026-12-26)
    js = json.dumps(rows, ensure_ascii=False).replace('</', '<\\/')
    return (f'<div class="hj-gfind"><label class="hj-gfs"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
            f'<input type="search" placeholder="{g}학년 자료 찾기 (예: {GEX.get(g, "분수, 실험")})" aria-label="{g}학년 자료 찾기"></label>'
            f'<div class="hj-gfr" hidden></div><script type="application/json" class="hj-gidx">{js}</script></div>')
def play3d(g):
    """g학년이 하는 3D 놀이(방탈출 빼고) — 3D 체험관과 같은 목록"""
    for ln in (ROOT / '_build/library/games3d/games.txt').read_text(encoding='utf-8').splitlines():
        if not ln.strip() or ln[0] == '#': continue
        c = [x.strip() for x in ln.split('|')]; a, z = map(int, c[3].split('-'))
        if a <= g <= z: yield c[0], c[1]
GEX = {1: '받아쓰기, 게임', 2: '받아쓰기, 곱셈', 3: '분수, 동물, 소리', 4: '각도, 자석, 지역', 5: '분수, 날씨, 유물', 6: '비와 비율, 산과 염기'}   # 예시는 실제로 찾아지는 말만(고치면 한 번씩 넣어 볼 것)

def put_gdir(s, rel):
    s = GDIR_RE.sub('', s)
    # 2026-12-26: 첫 화면은 '앞이 열린 학교', 학년 쪽은 '교실 책상' — 화면은 _build/home/home.py
    import importlib.util as U; sp = U.spec_from_file_location('hj_home', ROOT / '_build/home/home.py'); hm = U.module_from_spec(sp); sp.loader.exec_module(hm)
    m = re.fullmatch(r'grade(\d)/index\.html', rel)
    if m:
        g = int(m.group(1)); gd = gdir(g, '')
        blk = '<!--hj-gdir-->' + hm.grade(g, gd, gfind(g, gd)) + '<!--/hj-gdir-->'
        # 원래 카드 묶음은 처음엔 'grid', 한 번 적용한 뒤엔 'grid hj-gold' — 둘 다 찾아야 다시 돌려도 길잡이가 남음(2026-10-29 학년 쪽이 비던 일)
        return re.sub(r'<div class="grid(?: hj-gold)?">', lambda m: blk + '<div class="grid hj-gold">', s, count=1)
    m = re.fullmatch(r'grade(\d)/(korean|math|social|science)/(?:(sem\d(?:-\w+)?)/)?index\.html', rel)   # 과목방·학기 목록(2026-12-27, _build/home/subj.py)
    if m:
        sp = U.spec_from_file_location('hj_subj', ROOT / '_build/home/subj.py'); sj = U.module_from_spec(sp); sp.loader.exec_module(sj); g, k = int(m[1]), m[2]
        blk = sj.lst(g, k, m[3]) if m[3] else sj.room(g, k, gdir(g, '../'))
        return re.sub(r'(<h1[ >].*?</h1>(?:\s*<p class="sub">.*?</p>)?)', lambda x: x[1] + blk, s, count=1, flags=re.S)
    m = re.fullmatch(r'grade([3-6])/science/(explore|make)/index\.html', rel)   # 실험관·공방 메뉴(_build/home/lab.py)
    if m:
        sp = U.spec_from_file_location('hj_lab', ROOT / '_build/home/lab.py'); lb = U.module_from_spec(sp); sp.loader.exec_module(lb)
        blk = getattr(lb, m[2])(int(m[1]), s)
        return re.sub(r'(<h1[ >].*?</h1>(?:\s*<p class="sub">.*?</p>)?)', lambda x: x[1] + blk, s, count=1, flags=re.S)
    if rel in ('project/index.html', 'project/escape/index.html', 'tools/index.html', 'lesson-tools/index.html', 'craft/index.html', 'project/gced-books/index.html', 'common/steps/index.html'):   # _build/home/prog.py
        sp = U.spec_from_file_location('hj_prog', ROOT / '_build/home/prog.py'); pg = U.module_from_spec(sp); sp.loader.exec_module(pg)
        blk = {'project/index.html': pg.program, 'project/escape/index.html': pg.escape, 'tools/index.html': pg.tools, 'lesson-tools/index.html': pg.screen, 'craft/index.html': pg.craft, 'project/gced-books/index.html': pg.gced, 'common/steps/index.html': pg.steps}.get(rel, pg.hub)(s)
        return re.sub(r'(<h1[ >].*?</h1>(?:\s*<p class="sub">.*?</p>)?)', lambda x: x[1] + blk, s, count=1, flags=re.S)
    m = re.fullmatch(r'common/steps/(math|science|social)\.html', rel)   # 차근차근 과목 방(2027-01-02)
    if m:
        sp = U.spec_from_file_location('hj_prog', ROOT / '_build/home/prog.py'); pg = U.module_from_spec(sp); sp.loader.exec_module(pg); blk = pg.steproom(m[1])
        return re.sub(r'(<h1[ >].*?</h1>(?:\s*<p class="sub">.*?</p>)?)', lambda x: x[1] + blk, s, count=1, flags=re.S)
    if re.fullmatch(r'grade\d/\w+/([\w-]*videos/index|sem\d)\.html|common/social/(index|g\d)\.html|common/history/index\.html|youtube/index\.html|copyright\.html|grade\d/korean/dictation/index\.html|common/dictation/index\.html|grade\d/social/region/index\.html', rel):   # 맨 아래 메뉴 쪽
        sp = U.spec_from_file_location('hj_prog', ROOT / '_build/home/prog.py'); pg = U.module_from_spec(sp); sp.loader.exec_module(pg); blk = pg.leaf(rel, s)
        return re.sub(r'(<h1[ >].*?</h1>(?:\s*<p class="sub">.*?</p>)?)', lambda x: x[1] + blk, s, count=1, flags=re.S)
    if rel == 'index.html':
        blk = hm.block(gdir, s)
        return re.sub(r'(<div class="grid[^"]*\bsix\b[^"]*")', lambda m: blk + m[1], s, count=1)
    return s

# ───────── 사이트 틀(2026-10-27): 위 머리 막대 · 제목 띠 · 꼬리말 상표 ─────────
# 메뉴 페이지마다 같은 짜임이 되게 apply()가 넣습니다. 다른 스크립트가 메뉴 HTML을 잘라 쓸 때는
# unchrome()으로 먼저 걷어 내고(원래 짜임: main 바로 아래 crumb → h1 → p.sub), 다 만든 뒤 hero()로 제목 띠만 다시 씌웁니다.
TOP_RE = re.compile(r'<!--hj-top-->.*?<!--/hj-top-->', re.S)
FB_RE = re.compile(r'<!--hj-fb-->.*?<!--/hj-fb-->', re.S)
HERO_OFF = re.compile(r'<!--hj-hero--><div class="hj-hero"><div class="hj-hero-in">(.*?)</div></div><!--/hj-hero-->', re.S)
HERO_ON = re.compile(r'(<main[^>]*>)(\s*)((?:<nav class="crumb".*?</nav>\s*)?<h1[ >].*?</h1>'
                     r'(?:\s*(?:<!--hj-today-->.*?<!--/hj-today-->|<p class="sub">.*?</p>))?)', re.S)
# 주 메뉴(2026-10-27 선생님 요청으로 묶고 이름 지음): 학년별 수업 · 기초 학습 · 교육 프로그램 · 교실 도구 · 쉬는 시간
GRADES = [(f'{n}학년', f'grade{n}/index.html') for n in range(1, 7)]
# 교실 도구 펼침은 묶음으로(2026-12-24 선생님: '교실 도구 메뉴도 정리') — (이름, None)은 묶음 제목
TOOLS = [('수업 화면', None), ('교실 안 선생님 지킴이', 'lesson-tools/keeper.html'), ('화면 캡처', 'lesson-tools/capture.html'), ('부분 확대', 'lesson-tools/zoom.html'), ('화면 띄워 두기', 'lesson-tools/pin.html'), ('화면 스팟', 'lesson-tools/spot.html'), ('포스트잇 보드', 'lesson-tools/postit.html'),
         ('문서·링크', None), ('PDF 자르기·합치기', 'pdf/index.html'), ('서명 받기', 'sign/index.html'), ('QR 코드 만들기', 'qr/index.html'), ('인터넷 주소 줄이기', 'shorturl/index.html'),
         ('만들기·인쇄', None), ('이름표·라벨 인쇄', 'label/index.html'), ('상장·수료증 만들기', 'cert/index.html'), ('도장 만들기', 'project/stamp/index.html'), ('계절·행사 만들기', 'craft/index.html'),
         ('그 밖에', None), ('T할일모아', 'work/todo/index.html'), ('모든 도구 보기', 'tools/index.html')]
# 업무 펼침(2026-12-11 선생님 요청: 반편성 도우미를 업무 메뉴에) — 묶음 단추도 선생님 모드에서만
WORK = [('오늘의 업무', 'work/index.html'), ('반편성 도우미', 'work/class-assign/index.html'), ('예산요구서 근거 찾기', 'work/budget/index.html'), ('감염병 코드 판별기', 'work/disease-code/index.html'), ('연수 이력 계산기', 'work/training/index.html'), ('T할일모아', 'work/todo/index.html'), ('개인 방', 'work/private/index.html')]  # 2026-12-26: 업무 전체 보기는 오늘의 업무에, 개인 자료방은 개인 방에 합침. 목록을 바꾸면 _build/work/shell.py의 TOOLS도
GNAV = [('a', '우리 반 교실', 'class/index.html'), ('dd', '학년별 수업', GRADES), ('a', '기초 학습', 'common/index.html'), ('a', '교육 프로그램', 'project/index.html'),
        ('a', '온라인 배움터', 'online/index.html'), ('a', '쉬는 시간', 'break/index.html'), ('dd', '선생님 컴퓨터', TOOLS), ('dd', '업무', WORK)]   # 2026-12-27 선생님 요청: 교실 도구는 '선생님 컴퓨터'로, 교사 메뉴를 끄면 안 보임. 유튜브 영상은 '온라인 배움터'으로
# 위치 표시줄에 보이는 묶음 이름도 새 이름으로(폴더·파일 이름은 그대로). 특색교육은 교육 프로그램에 합침.
RENAME = {'공통': '기초 학습', '기타': '교육 프로그램', '특색교육': '교육 프로그램'}

def section(rel):
    """rel이 주 메뉴의 어느 묶음에 드는지"""
    if re.match(r'grade\d/', rel): return '학년별 수업'
    if rel.startswith(('class/', 'share/')): return '우리 반 교실'
    if rel.startswith(('online/', 'youtube/')): return '온라인 배움터'
    if rel.startswith('today/'): return ''
    if rel.startswith(('tools/', 'project/stamp/', 'craft/', 'qr/', 'shorturl/', 'label/', 'cert/', 'lesson-tools/', 'pdf/', 'sign/')): return '선생님 컴퓨터'
    if rel.startswith('common/typing/'): return '교육 프로그램'   # 2026-12-24 기초 학습에서 옮김(폴더는 그대로)
    if rel.startswith('common/'): return '기초 학습'
    if rel.startswith(('project/', 'special/')): return '교육 프로그램'
    if rel.startswith('break/'): return '쉬는 시간'
    if rel.startswith('work/'): return '업무'
    return ''
DOWN = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
        '<path d="m6 9 6 6 6-6"/></svg>')
BURGER = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">'
          '<path d="M4 7h16M4 12h16M4 17h16"/></svg>')
MARK = '<span class="hj-mark" aria-hidden="true">홍</span>'

CR_RE = re.compile(r'<!--hj-cr-->.*?<!--/hj-cr-->', re.S)

def copyline(rel):
    """꼬리말 맨 아래 저작권 한 줄(2026-12-26 선생님 요청) — 자세한 글은 copyright.html"""
    u = posixpath.relpath('copyright.html', posixpath.dirname(rel) or '.')
    return ('<!--hj-cr--><p class="hj-cr"><span class="hj-c">초등교사 홍지희.</span> <span>수업에는 자유롭게 쓰실 수 있습니다.</span> '
            '<span>허락 없이 고쳐서 나누거나, 다른 곳에 올리거나, 파는 것은 안 됩니다.</span> '
            f'<a href="{u}">저작권 안내</a></p><!--/hj-cr-->')

def unchrome(s):
    s = TOP_RE.sub('', s); s = FB_RE.sub('', s); s = CR_RE.sub('', s)
    return HERO_OFF.sub(lambda m: m.group(1), s)

def hero(s):
    if '<!--hj-hero-->' in s and '<!--/hj-hero-->' not in s:   # 닫는 표시가 빠진 띠(목록을 다시 만든 쪽) — 걷고 다시 씌움
        s = s.replace('<!--hj-hero--><div class="hj-hero"><div class="hj-hero-in">', '', 1)
    if '<!--hj-hero-->' in s: return s
    return HERO_ON.sub(lambda m: m.group(1) + m.group(2) + '<!--hj-hero--><div class="hj-hero"><div class="hj-hero-in">'
                       + m.group(3) + '</div></div><!--/hj-hero-->', s, count=1)

# 교사 메뉴(2026-12-02 선생님 요청): 이 주소로 가는 링크는 hj-tonly — 꼬리말 '선생님' 단추로 켠 기기에서만 보임(theme.js)
TONLY = re.compile(r'(class|work|work/menu|work/class-assign|work/budget|work/disease-code|work/training|work/todo|work/private|work/library|craft|tools|share|qr|shorturl|label|cert|project/stamp)/index\.html|grade\d/science/labs\.html|project/escape/board\.html|special/baduk/plan\.html|special/baduk/print\.html|special/baduk/league\.html')  # 교실 도구는 오늘의 교실 산책만 모두에게(2026-12-02)
TMODE = ("<script>(function(){var h=document.documentElement;h.classList.add('hj-tm');"
         "try{if(localStorage.getItem('hj-teacher')==='1')h.classList.add('hj-t')}catch(e){}})()</script>")

def tmark(s, rel):
    d = posixpath.dirname(rel) or '.'
    def f(m):
        tag, href = m.group(0), m.group(2)
        if re.match(r'[a-z]+:|#', href): return tag
        tag = re.sub(r'\bhj-oonly ?', '', tag).replace(' class=""', '')   # 2026-12-22 잠깐 쓴 '만든 사람 기기에서만' 표시 걷기
        t = posixpath.normpath(posixpath.join(d, href.split('#')[0]))
        if 'hj-tonly' in tag: return tag
        if not TONLY.fullmatch(t): return tag
        if ' class="' in tag: return tag.replace(' class="', ' class="hj-tonly ', 1)
        return tag[:2] + ' class="hj-tonly"' + tag[2:]
    return re.sub(r'<a\b([^>]*?)\bhref="([^"]+)"[^>]*>', f, s)

# 밝은 그림과 글자색을 정해 둔 메뉴: 어두운 설정에서도 밝게(2026-12-27 — 기초 학습·기초연산 등에서 글자가 안 보이던 것)
LITE = re.compile(r'(common|today|online|project/play3d|project/daily|project/global|project/goldenbell|special/(baduk|chess|cube)|thinking)(/(arith|study|hanja|music|listen|typing|words|speller|dictation))?/index\.html|grade\d/korean/dictation/index\.html')
def topbar(rel):
    d = posixpath.dirname(rel) or '.'
    r = lambda p: posixpath.relpath(p, d)
    sec = section(rel); items = []
    for i, (kind, name, tgt) in enumerate(GNAV):
        on = ' is-on' if sec == name else ''
        if kind == 'a':
            items.append(f'<a class="hj-gl{on}" href="{r(tgt)}">{name}</a>'); continue
        one = lambda t, p: f'<a href="{r(p)}"' + (' aria-current="true"' if rel.startswith(p.rsplit('/', 1)[0] + '/') else '') + f'>{t}</a>'
        if any(p is None for t, p in tgt):   # 묶음 제목이 있으면 묶음마다 div
            grp, cur = [], None
            for t, p in tgt:
                if p is None: cur = [t, []]; grp.append(cur)
                else: cur[1].append(one(t, p))
            links = ''.join(f'<div class="hj-ddg"><span class="hj-ddh">{t}</span>{"".join(ls)}</div>' for t, ls in grp)
        else:
            links = ''.join(one(t, p) for t, p in tgt)
        items.append(f'<div class="hj-dd{" hj-tonly" if tgt in (WORK, TOOLS) else ""}"><button class="hj-ddb{on}" type="button" aria-expanded="false" aria-controls="hj-ddm{i}">{name}{DOWN}</button>'
                     f'<div class="hj-ddm{" hj-ddm-g" if tgt is GRADES else " hj-ddm-t" if tgt is TOOLS else ""}" id="hj-ddm{i}" hidden>{links}</div></div>')
    return tmark('<!--hj-top-->' + ("<script>document.documentElement.dataset.theme='light'</script>" if LITE.fullmatch(rel) else '') + TMODE + '<header class="hj-top"><div class="hj-top-in">'
            f'<a class="hj-brand" href="{r("index.html")}">{MARK}<span class="hj-bt"><b>초등교사 홍지희</b><small>수업 자료실</small></span></a>'
            '<nav class="hj-gnav" id="hj-gnav" aria-label="주 메뉴">' + ''.join(items) + '</nav>'
            f'<button class="hj-mbtn" type="button" aria-expanded="false" aria-controls="hj-gnav" aria-label="메뉴 열기">{BURGER}<span>메뉴</span></button>'
            '</div></header><!--/hj-top-->', rel)

def footbrand():
    return ('<!--hj-fb--><div class="hj-fb" id="hj-end">' + MARK +
            '<span class="hj-bt"><b>초등교사 홍지희</b><small>수업 자료실</small></span>'
            '<i class="hj-tbr"></i><button class="hj-tbtn" type="button">선생님</button></div><!--/hj-fb-->')

def chrome(s, rel):
    s = re.sub(r'(<body[^>]*>)', lambda m: m.group(1) + topbar(rel), s, count=1)
    s = s.replace('<footer class="hjfoot">', '<footer class="hjfoot">' + footbrand(), 1)
    i = s.find('<footer class="hjfoot">'); j = s.find('</footer>', i)
    if i >= 0 and j > 0:
        f = s[i:j].replace('2022 개정 교육과정, 지도서, 교과서를 바탕으로 만든 학습 자료입니다.', '').replace('<p></p>', '').replace('<p> ', '<p>')   # 이 문장은 꼬리말에서 뺌(2026-12-26 선생님: 남색 줄이 너무 길다)
        s = s[:i] + f + copyline(rel) + s[j:]
    return hero(s)

# 메인 첫 화면 묶음 제목 옆 '사용법 영상' 단추 (2026-12-14 선생님 요청)
# 채널 자료(_build/youtube/channel.json)에서 '[초등교사 홍지희]' 영상을 제목 낱말로 골라 붙임
# — 새 사용법 영상을 올리면 제목 낱말이 맞는 묶음에 저절로 들어감(유튜브 가져오기 Actions 뒤 apply_theme)
VIDS = [
    ('학년별 수업', ['자료실둘러보기', '수업 자료로 수업하기', '탐구 실험관']),
    ('기초 학습', ['일일학습', '받아쓰기', '기초연산', '차근차근']),   # 차근차근 분수·곱셈·나눗셈 사용법(2026-12-31)
    ('교육 프로그램', ['창의수학게임', '방탈출', '교과수학게임']),
    ('선생님 컴퓨터', ['우리반교실', '서명받기', '화면도구']),
    ('업무', ['반편성', '업무일정', '감염병코드판별기']),
]
def vids(s, rel):
    s = re.sub(r'<!--hj-vid-->.*?<!--/hj-vid-->', '', s, flags=re.S)
    if rel != 'index.html': return s
    import json, html as H
    try: d = json.loads((ROOT / '_build/youtube/channel.json').read_text(encoding='utf-8'))
    except Exception: return s
    seen, allv = set(), []
    for v in [x for pl in d.get('playlists', []) for x in pl.get('videos', [])] + d.get('others', []) + d.get('recent', []):
        t = v.get('title', '')
        if not t.startswith('[초등교사 홍지희]'): continue
        k = re.sub(r'\s+', '', t)
        if k in seen: continue
        seen.add(k); allv.append(v)
    for name, keys in VIDS:
        got = []
        for ki, key in enumerate(keys):
            for v in allv:
                if key.replace(' ', '') in re.sub(r'\s+', '', v['title']) and v not in got:
                    m = re.search(r'(\d+)\s*[-:]', v['title'][12:])
                    got.append((ki, int(m.group(1)) if m else 0, v))
        got.sort(key=lambda x: (x[0], x[1]))
        if not got: continue
        data = [[v['id'], re.sub(r'^\[초등교사 홍지희\]\s*', '', v['title']), v.get('len', '')] for _, _, v in got]
        b = ('<!--hj-vid--><button class="hj-vid" type="button" aria-haspopup="dialog" data-v="'
             + H.escape(json.dumps(data, ensure_ascii=False)) + '" data-n="' + name + '" title="사용법 영상 ' + str(len(data)) + '개">'
             '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor"/><path d="m10 9 5 3-5 3z" fill="#fff"/></svg>'
             f'<span class="hj-vw">사용법 </span><span class="hj-vw2">영상 </span><b>{len(data)}</b></button><!--/hj-vid-->')
        s = s.replace(f'<h2 class="sec-h">{name}</h2>', f'<h2 class="sec-h">{name}{b}</h2>', 1)
    return s

def apply(f):
    s = f.read_text(encoding='utf-8'); o = s
    if not is_menu(f, s): return False
    s = unchrome(s)
    rel = f.relative_to(ROOT).as_posix()
    css = (HERE / 'theme.css').read_text(encoding='utf-8')
    foot = (HERE / 'foot.js').read_text(encoding='utf-8')
    a = 'gap=Math.floor(h-(end+top-m0)-16),m=gap>16?gap:0'   # 메뉴 쪽 남색 줄은 화면 끝에 딱 붙임(2026-12-31) — 자료 쪽은 예전처럼 16px 띄움
    assert foot.count(a) == 1, 'foot.js가 바뀌어 남색 줄을 붙일 곳을 찾지 못함'
    foot = foot.replace(a, 'gap=Math.floor(h-(end+top-m0)),m=gap>1?gap:0')
    js = (HERE / 'icons.js').read_text(encoding='utf-8') + (HERE / 'theme.js').read_text(encoding='utf-8') + '\n' + foot
    # 꼬리말까지 읽은 뒤에 첫 화면을 그림 — 쪽을 옮기거나 뒤로 갈 때 빈 화면이 한 번 비치지 않게(모르는 브라우저는 그냥 지나침)
    head = f'<!--hj-theme--><link rel="expect" href="#hj-end" blocking="render">{FONT}<style id="hj-theme">{css}</style><!--/hj-theme-->'
    s = re.sub(r'<!--hj-theme-->.*?<!--/hj-theme-->', '', s, flags=re.S)
    s = s.replace('</head>', head + '</head>', 1)
    tail = f'<!--hj-theme-js--><script>{js}</script><!--/hj-theme-js-->'
    s = re.sub(r'<!--hj-theme-js-->.*?<!--/hj-theme-js-->', '', s, flags=re.S)
    i = s.rfind('</body>'); s = s[:i] + tail + s[i:]
    s = re.sub(r'<nav class="crumb"[^>]*>(.*?)</nav>', lambda m: crumb(m, rel), s, count=1, flags=re.S)
    s = re.sub(r'<h1>([^\w\s가-힣<&]+)\s*', lambda m: f'<h1><span class="h-ico" aria-hidden="true">{m.group(1)}</span>', s, count=1)
    s = submenus(s, f)
    s = put_gdir(s, rel)
    k = subj(rel)
    s = re.sub(r'(<html[^>]*?) data-subj="\w+"', r'\1', s, count=1)
    if k:
        s = re.sub(r'<html([^>]*)>', lambda m: f'<html{m.group(1)} data-subj="{k}">', s, count=1)
    s = chrome(s, rel)
    s = tmark(s, rel)
    s = vids(s, rel)
    if s != o: f.write_text(s, encoding='utf-8'); return True
    return False

if __name__ == '__main__':
    files = [pathlib.Path(a).resolve() for a in sys.argv[1:]] or sorted(ROOT.rglob('*.html'), key=lambda f: (-len(f.parts), f))   # 안쪽 쪽부터: 학년 쪽이 과목 목록의 단원 이름을 읽으므로(2026-12-29)
    n = sum(apply(f) for f in files if '.git' not in f.parts)
    print(f'{n}개 페이지에 적용')
