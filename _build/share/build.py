#!/usr/bin/env python3
"""우리 반 교실 › 학생 화면 만들기 (2026-12-29 선생님 요청: 학년과 보일 메뉴를 골라서 학생에게 주소 보내기)

    python3 _build/share/build.py          # share/index.html(선생님이 고르는 곳) · s/index.html(학생이 여는 화면)
    python3 _build/share/build.py check    # 메뉴 목록만 보기

메뉴 목록은 학년 길잡이(apply_theme.gdir)·학년 쪽 맨 아래 줄(home.also)·첫 화면의 숨긴 카드에서 저절로 읽음 — 여기에 따로 적을 것은 없음.
고른 것은 모두 주소 안에 들어감(?g=학년&m=메뉴 이름표 넉 자씩&t=이름&w=한마디). 서버에 남는 자료 없음.
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py share/index.html && python3 -B _build/logo/logo.py share/index.html s/index.html
"""
import base64, hashlib, importlib.util as U, json, pathlib, posixpath, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OG = ROOT / '_build/origami'
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
def load(name, p):
    sp = U.spec_from_file_location(name, ROOT / p); m = U.module_from_spec(sp); sys.path.insert(0, str((ROOT / p).parent)); sp.loader.exec_module(m); return m
AT = load('hj_at', '_build/theme/apply_theme.py'); HM = load('hj_home', '_build/home/home.py'); SP = load('hj_split', '_build/split/export.py')
# 자료의 주소를 옮기면 이미 보낸 학생 주소가 끊기지 않게: {새 주소: 옛 주소}
MOVED = {'common/steps/science.html': 'common/steps/index.html#science'}
SEEN = {}
def code(u):
    """메뉴 이름표 넉 자(주소에서 셈 — 메뉴 차례나 이름이 바뀌어도 그대로)"""
    n = int(hashlib.sha1(MOVED.get(u, u).encode()).hexdigest(), 16) % 36 ** 4; s = ''
    for _ in range(4): n, r = divmod(n, 36); s += '0123456789abcdefghijklmnopqrstuvwxyz'[r]
    if SEEN.setdefault(s, u) != u: sys.exit(f'[문제] 이름표가 겹침: {u} · {SEEN[s]} — MOVED에 {{"{u}": "{u}?2"}}를 넣으세요')
    return s
norm = lambda u: u if u.startswith('http') else posixpath.normpath(u.split('#')[0]) + ('#' + u.split('#')[1] if '#' in u else '')
def item(name, u, m=0):
    u = norm(u)
    if not u.startswith('http') and not (ROOT / u.split('#')[0]).exists(): sys.exit(f'[문제] 없는 자료: {u}')
    return [code(u), name, u, m]
def catalog(g, page):
    gd = AT.gdir(g, f'grade{g}/'); G = []; have = set()
    def put(name, img, L):
        out = []
        for x in L:
            if x[2] not in have: have.add(x[2]); out.append(x)
        if out: G.append([name, img, out])
    for k, h in re.findall(r'<section class="hd-col[^"]*" data-k="(\w+)"[^>]*>(.*?)</section>', gd, re.S):
        S = {}
        for v, c in re.findall(r'<div class="hd2-c" data-v="([^"]+)">(.*?)</div></div>', h, re.S):
            for u, _, t in HM.links(c, 'hd-sem'):
                m = int(t[0]); x = item(f'{m}학기 {"교과서" if v == "교과서" else v}', u, m)
                x.append([[code(f'{x[2]}#unit-{n}'), int(n), nm] for n, nm in HM.units(x[2])]); S.setdefault(m, []).append(x)
        L = [x for m in sorted(S) for x in S[m]]
        L += [item(re.sub('<.*?>', '', t), u) for u, _, t in HM.links(h, 'hd-gl')]
        im = f'img/home/i{g}-{k}.webp'; put(HM.SUB[k], im, L)
    also = [(n, u.replace('../', '', 1)) for _, q in HM.also(g) for n, u in q]
    more = [(re.sub(r'^[1-6]학년 ', '', n), u) for u, n in re.findall(r'<a class="hd-ext hd-wide" href="([^"]+)">.*?<span class="hd-wnm">(.*?)</span>', gd, re.S)]
    # 첫 화면의 방: 그 학년 쪽(gN.html)이 있으면 바로 그 쪽으로. 위에서 이미 나온 방은 빼고, 선생님 도구와 업무는 넣지 않음
    B = {}
    for body in re.findall(r'<section class="bn bn-\w[^"]*">(.*?)</section>', page, re.S):
        nm = re.search(r'<h2 class="sec-h">([^<]+)', body)[1]
        B[nm] = re.findall(r'<a class="(?!hj-tonly)[^"]*card room[^"]*"[^>]*?href="([^"]+)".*?<span class="nm">(.*?)</span></a>', body, re.S)
    own = set(); base = lambda u: posixpath.dirname(norm(u).split('#')[0])
    def rooms(n, skip=()):
        L = []
        for u, t in B[n]:
            if u.startswith('http') or t in skip or re.match(r'grade\d/', u): continue
            v = posixpath.join(posixpath.dirname(u), f'g{g}.html')
            if (ROOT / v).exists(): u = v
            if any(base(u) == base(w) for w in have | own if not w.startswith('http')): continue
            L.append(item(t, u))
        return L
    day = [item('일일학습', f'common/study/g{g}.html'), item('일일수학', f'project/daily/g{g}.html')]
    words = [item(n, u) for n, u in also + more if re.match(r'common/(words|hanja|music|listen)/|project/(soundtown|bookroom|town)/', norm(u))]
    own |= {x[2] for x in day + words}; rest = rooms('기초 학습', ('받아쓰기·맞춤법', '초등사회 활동', '초등역사')); own.clear()   # 과목 칸에 이미 있거나 그 학년 것이 아닌 방은 뺌
    put('기초 학습', 'img/home/i1-daily.webp', day + rest + words)
    put('놀이와 프로그램', 'img/home/p-3d.webp', [item(n, u) for n, u in more if 'play3d' in u] + rooms('교육 프로그램', ('독서교육', '세계시민교육', '창체 자료실')) + [item(n, u) for n, u in also if re.search('changche|reading|global|gced', u)] + rooms('온라인 배움터', ('초등역사',)))
    put('쉬는 시간', 'class/img/dice.webp', rooms('쉬는 시간'))
    return G
def menus():
    """메뉴 쪽(다른 자료로 나가는 곳). 고르지 않은 메뉴 쪽은 학생 화면에서 열리지 않음"""
    M = []
    for p in ROOT.rglob('*.html'):
        r = p.relative_to(ROOT).as_posix()
        if r.startswith(('_', '.')) or '/_' in r: continue
        with open(p, encoding='utf-8', errors='ignore') as f: s = f.read()
        if '<header class="hj-top"' in s and 'http-equiv="refresh"' not in s: M.append(r)
    return sorted(M)
UP = re.compile(r'(index|copyright|(common|project|break|online|tools|work|today|lesson-tools|craft)/index|grade\d/.*)\.html')
def inner(u, M):
    """모음 메뉴(수학게임 등)를 고르면 그 안에 있는 다른 메뉴 폴더도 함께 열림"""
    r = u.split('#')[0]
    if r not in M or r.startswith('grade'): return []
    s = rd(ROOT / r); s = s[max(0, s.find('<!--/hj-hero-->')):]; d = posixpath.dirname(r); out = set()
    for h in re.findall(r'<a\b[^>]*?href="([^"#?:]+\.html)', s):
        t = posixpath.normpath(posixpath.join(d, h))
        if t in M and t != r and not UP.fullmatch(t) and not t.startswith(d + '/'): out.add(posixpath.dirname(t) + '/')
    return sorted(out)
def write(p, s):
    old = rd(p) if p.exists() else ''
    st = lambda t: re.sub(r'<!--(hj-(?:ctheme|cicons|cemfont|emfont|logo|keep|wide|crn))-->.*?<!--/\1-->', '', t, flags=re.S)
    if st(old) == st(s): return 0
    p.parent.mkdir(exist_ok=True); p.write_text(s, encoding='utf-8'); return 1
if __name__ == '__main__':
    page = rd(ROOT / 'index.html'); C = {g: catalog(g, page) for g in range(1, 7)}
    if sys.argv[1:] == ['check']:
        for g in C:
            print(f'== {g}학년')
            for n, _, L in C[g]: print(' ', n, '|', ', '.join(x[1] + (f'({len(x[4])}단원)' if len(x) > 4 else '') for x in L))
        sys.exit()
    M = menus(); X = {}
    for g in C:
        for _, _, L in C[g]:
            for x in L:
                r = x[2].split('#')[0]
                if r not in X and not r.startswith('http'): X[r] = inner(r, M)
    J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    site = {d: n for n in SP.LIVE for d in SP.SITES[n]}
    ink = {g: HM.TINT[g][1] for g in HM.TINT}
    T = rd(ROOT / '_build/linktools/page.html'); intro = '교과서와 홍지희 선생님 버전은 늘 보여요. 더 보일 메뉴를 눌러 켜고 주소를 보내세요.'
    rep = {'{TINT}': '#E9F1EA', '{IMG}': 'share', '{TITLE}': '학생 화면 만들기', '{INTRO}': intro, '{DESC}': intro, '{BODY}': rd(HERE / 'body.html'),
           '{CSS}': rd(ROOT / '_build/linktools/page.css') + rd(HERE / 'share.css'), '{HEADSNIP}': rd(OG / 'head_snip.html'),
           '{FOOT}': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '학생에게 보낼 화면을 만드는 우리 반 교실 도구입니다.') + rd(OG / 'home.html').replace('{HOME}', '../index.html')}
    for x, y in ((' · 선생님 컴퓨터 · ', ' · 우리 반 교실 · '), ('<a class="tolist" href="../tools/index.html">', '<a class="tolist" href="../class/index.html">')): assert x in T, x; T = T.replace(x, y)   # 우리 반 교실에서 들어오므로 그리로 돌아감
    for k, v in rep.items(): T = T.replace(k, v)
    T = T.replace('{QRLIB}', rd(ROOT / '_build/class/qr.min.js')).replace('{COMMON}', rd(ROOT / '_build/linktools/common.js')).replace('{APP}', f'const C={J(C)},INK={J(ink)};\n' + rd(HERE / 'share.js'))
    S = rd(HERE / 'student.html').replace('{CSS}', rd(HERE / 'student.css')).replace('{JS}', f'var C={J(C)},INK={J(ink)},X={J({k: v for k, v in X.items() if v})},SITE={J(site)},MENU={J(" ".join(M))}.split(" "),TOOL=new RegExp({J("^(" + AT.TONLY.pattern + ")$")});\n' + rd(HERE / 'student.js'))
    print('학생 화면 만들기', write(ROOT / 'share/index.html', T) + write(ROOT / 's/index.html', S), '쪽 다시 만듦')
