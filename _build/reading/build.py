#!/usr/bin/env python3
"""교육 프로그램 › 독서교육 추천도서 만들기 (2026-10-05, 2026-12-26 책장 하나로 새로 짬)

    python3 _build/reading/build.py         # project/reading/ 13쪽을 모두 만듦 → python3 _build/logo/logo.py project/reading/*.html
    python3 _build/reading/build.py check   # 자료 점검만

짜임(2026-12-26 저녁 '도서관 책장'으로 다시): 맨 위 선반에 꽂힌 학년·교과 책이 메뉴, 아래 나무 선반에 책이 표지를 보이며 섬. 누르면 책이 펼쳐지고, 읽은 책은 '내 책꽂이'(#v=read)에.
      예전 주소 g1~g6.html · s-*.html은 같은 책장이 그 학년·교과로 고른 채 열리는 쪽. orgs.html은 고른 기준과 추천 기관.
      책 칸은 이 파일이 HTML로 그려 두므로 스크립트가 안 돌아도 목록이 보임.

자료: data/grades.json(학년별) · data/subjects.json(교과별) — 책마다 추천 기관 recs=[{org, detail, url}]
      orgs.py — 추천 기관 소개(이름은 recs의 org와 같아야 함)
같은 책이 여러 곳(학년별·교과별)에 있으면 추천 기관을 합쳐서 셉니다(어느 페이지에서나 같은 수).
차례: 추천 기관 수가 많은 책부터(같으면 교과서 수록 → 제목 가나다).
화면: page.css + app.js(공통 덮개 없는 자체 화면, 뼈대 _build/break/kit.py), 표지 그림 covers.py(실제 표지 대신 새로 그린 그림 — 책을 더하면 여기에도 한 줄).
HTML은 직접 고치지 말 것(자동 보완 run_all.py에도 들어 있음).
"""
import html, re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'project' / 'reading'
sys.path[:0] = [str(HERE), str(ROOT / '_build/theme')]
from orgs import ORGS, ASOF
import covers

KINDS = {'그림책', '동화', '지식책', '시·동시', '옛이야기', '인물 이야기', '만화'}
SUBJ = {'국어', '수학', '사회', '과학', '도덕', '음악', '미술'}
BANDS = {'1-2', '3-4', '5-6'}
GRADES = json.loads((HERE / 'data' / 'grades.json').read_text(encoding='utf-8'))
SUBJECTS = json.loads((HERE / 'data' / 'subjects.json').read_text(encoding='utf-8'))
ORGN = {o['name']: o for o in ORGS}

PAGES = [  # (파일, 제목, 영역, 고르는 법, 설명, 앞 사이 칩)
    *[(f'g{g}.html', f'{g}학년 추천도서', '학년별', ('grade', g),
       f'{g}학년 어린이에게 여러 기관이 추천한 책이에요. 추천한 곳이 많은 책부터 놓았어요.', None) for g in range(1, 7)],
    ('s-korean.html', '국어 추천도서', '교과별', ('subj', '국어'), '국어 교과서에 실린 작품과, 읽기·쓰기·말하기 공부와 이어지는 책이에요.', None),
    ('s-math.html', '수학 추천도서', '교과별', ('subj', '수학'), '수와 셈, 도형, 규칙을 이야기로 만나는 수학 동화와 수학 지식책이에요.', None),
    ('s-social.html', '사회 추천도서', '교과별', ('subj', '사회'), '우리 고장, 지도, 경제, 민주주의, 역사, 세계 여러 나라와 이어지는 책이에요.', None),
    ('s-science.html', '과학 추천도서', '교과별', ('subj', '과학'), '생물, 우리 몸, 지구와 우주, 물질과 에너지, 환경과 이어지는 책이에요.', None),
    ('s-art.html', '음악·미술 추천도서', '교과별', ('subj', '음악', '미술'), '화가와 그림, 음악가와 악기, 우리 음악을 만나는 책이에요.', ['음악', '미술']),
]



def norm(t): return re.sub(r'[\s\W_]+', '', t)


def merged():
    """제목이 같은 책은 하나로 보고 추천 기관을 합침"""
    M = {}
    for src, L in (('g', GRADES), ('s', SUBJECTS)):
        for b in L:
            k = norm(b['title'])
            m = M.setdefault(k, {'recs': [], 'desc': '', 'awards': []})
            for r in b['recs']:
                if r['org'] not in [x['org'] for x in m['recs']]: m['recs'].append(r)
            if not m['desc'] and b.get('desc'): m['desc'] = b['desc']
            for a in b.get('awards', []):
                if a not in m['awards']: m['awards'].append(a)
    return M


def check():
    bad = 0
    def say(*a):
        nonlocal bad; bad += 1; print(*a)
    for name, L in (('학년별', GRADES), ('교과별', SUBJECTS)):
        seen = {}
        for b in L:
            t = b.get('title', '?')
            for k in ('title', 'author', 'publisher', 'kind', 'band', 'recs'):
                if not b.get(k): say(name, t, k, '비어 있음')
            if b.get('kind') not in KINDS: say(name, t, '갈래 이름', b.get('kind'))
            if b.get('band') not in BANDS: say(name, t, '학년 묶음', b.get('band'))
            g = b.get('grade')
            if name == '학년별' and (not isinstance(g, int) or not 1 <= g <= 6): say(name, t, '학년', g)
            if isinstance(g, int) and b.get('band') in BANDS and str(g) not in b['band'].split('-'): say(name, t, '학년이 묶음 밖', g, b['band'])
            if name == '교과별' and (not b.get('subjects') or not set(b['subjects']) <= SUBJ): say(name, t, '교과 이름', b.get('subjects'))
            orgs = [r.get('org') for r in b.get('recs', [])]
            if len(orgs) != len(set(orgs)): say(name, t, '추천 기관 겹침')
            for r in b.get('recs', []):
                if r.get('org') not in ORGN: say(name, t, '모르는 기관', r.get('org'))
                if not re.match(r'https?://', r.get('url', '')): say(name, t, '출처 주소', r.get('org'))
                if not r.get('detail'): say(name, t, '출처 설명 없음', r.get('org'))
            if len(b.get('desc', '')) > 90: say(name, t, '소개가 김', len(b['desc']))
            key = (norm(t), b.get('grade') if name == '학년별' else tuple(b.get('subjects', [])))
            if key in seen: say(name, t, '같은 페이지에 두 번')
            seen[key] = 1
    for t in sorted({b['title'] for b in GRADES + SUBJECTS}):
        if t not in covers.BOOK: say('그림', t, 'covers.py의 BOOK에 없음')
        elif covers.BOOK[t][0] not in covers.M or covers.BOOK[t][1] not in covers.P: say('그림', t, '모르는 그림·색', covers.BOOK[t])
    M = merged()
    for p in PAGES:
        n = len(pick(p, M))
        if n < 4: say(p[0], '책이 너무 적음', n)
    return bad


def kor_tb(b):
    """교과서 수록(국어)이 확인된 책 → 국어 페이지에 함께 싣고, 수록 정보를 '이어지는 공부'로"""
    for r in b['recs']:
        if r['org'] == '교과서 수록' and '국어' in r['detail']: return r['detail']
    return ''


def pick(p, M):
    how = p[3]; L = []; seen = set()
    def add(b, **over):
        k = norm(b['title'])
        if k in seen: return
        seen.add(k); L.append({**b, **over})
    if how[0] == 'grade':
        for b in GRADES:
            if b['grade'] == how[1]: add(b)
        gt = {norm(b['title']) for b in GRADES}   # 학년별 자료에 있는 책은 그 학년을 따름
        for b in SUBJECTS:
            if b.get('grade') == how[1] and norm(b['title']) not in gt: add(b, link='')
    else:
        for b in SUBJECTS:
            if set(b['subjects']) & set(how[1:]): add(b)
        if '국어' in how[1:]:
            for b in GRADES:
                if kor_tb(b): add(b, subjects=['국어'], link=kor_tb(b).replace(' 교과서', ''))
    out = []
    for b in L:
        m = M[norm(b['title'])]
        d = {k: b.get(k, '') for k in ('title', 'author', 'publisher', 'kind', 'band', 'grade', 'link')}
        d['subjects'] = b.get('subjects', [])
        d['recs'] = m['recs']; d['desc'] = b.get('desc') or m['desc']; d['awards'] = m['awards']
        d['id'] = norm(b['title'])
        out.append(d)
    tb = lambda d: any(r['org'] == '교과서 수록' for r in d['recs'])
    out.sort(key=lambda d: (-len(d['recs']), not tb(d), d['grade'] or 0, d['title']))
    return out


HOW = ('<ul><li><b>출처가 분명한 책만</b> 골랐어요. 책을 펼치면 추천한 곳과 그 목록 이름이 나오고, 이름을 누르면 확인한 출처가 열려요. 출처는 기관 누리집, 교육청과 도서관 자료, 출판사와 서점의 추천 표시예요.</li>'
       '<li><b>여러 곳이 함께 추천한 책을 먼저</b> 놓았어요. 몇 곳인지는 이 자료를 만들며 확인한 수예요. 실제로는 더 많은 곳에서 추천했을 수 있어요. 상은 이 수에 넣지 않았어요.</li>'
       '<li>학년은 기관이 정한 학년 묶음(1·2학년, 3·4학년, 5·6학년)을 따르고, 묶음 안에서는 책의 길이와 어려움을 보고 나누었어요. 아이마다 읽는 힘이 다르니 앞뒤 학년도 함께 보세요.</li>'
       '<li>' + ASOF + ' 기준이에요. 추천 목록은 해마다 새로 나와요. 아이에게 건네기 전에 선생님이나 보호자가 먼저 살펴봐 주세요.</li>'
       '<li>표지 그림은 이 자료에서 새로 그린 것이라 실제 책 표지와 달라요.</li>'
       '<li>\'읽었어요\' 표시는 이 기기에만 저장돼요.</li></ul>')
SUBS = [('국어', 's-korean.html', '국어'), ('수학', 's-math.html', '수학'), ('사회', 's-social.html', '사회'), ('과학', 's-science.html', '과학'), ('음악·미술', 's-art.html', '음악·미술')]
SKEY = {'s-korean.html': 'korean', 's-math.html': 'math', 's-social.html': 'social', 's-science.html': 'science', 's-art.html': 'art'}
SNAME = {SKEY[f]: n for n, f, _ in SUBS}
e = html.escape
sys.path.insert(0, str(ROOT / '_build/break'))
import kit
kit.P.update(find='<path d="m20 20-4.200-4.200"/><circle cx="11" cy="11" r="6.500"/>', x='<path d="m6 6 12 12M18 6 6 18"/>')
# 표지 제목 글꼴: 갈래마다 다르게(play3d/fonts, 모두 SIL OFL) — 진짜 책장처럼 보이게
FACE = {'그림책': 'ju', '동화': 'nm', '지식책': 'wa-xk', '시·동시': 'ys', '옛이야기': 'ys', '인물 이야기': 'nm', '만화': 'ju'}


def face_css(L, old):
    """표지·책등 글꼴: 쓰는 글자만"""
    use = {}
    for b in L: use.setdefault(FACE[b['k']], set()).update(b['t'])
    use.setdefault('wa-xk', set()).update('전체학년국어수사회과음악미술0123456789내책꽂이권 ')
    out = ''
    for f, ch in sorted(use.items()):
        ch = ''.join(sorted(ch)); tag = kit.hashlib.md5(ch.encode()).hexdigest()[:10]; nm = 'rb-' + f
        m = re.search(r'/\*rbf:' + f + ':' + tag + r'\*/@font-face\{.*?\}', old, re.S)
        if m: out += m[0]; continue
        try:
            from fontTools import subset
            import brotli  # noqa: F401
        except ImportError:
            m = re.search(r'/\*rbf:' + f + r':\w+\*/@font-face\{.*?\}', old, re.S); out += m[0] if m else ''; continue
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; o.notdef_outline = True
        ft = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); ft['head'].modified = 3800000000; ft.recalcTimestamp = False
        s = subset.Subsetter(o); s.populate(text=ch); s.subset(ft); w = kit.io.BytesIO(); subset.save_font(ft, w, o)
        out += f'/*rbf:{f}:{tag}*/@font-face{{font-family:{nm};font-display:swap;src:url(data:font/woff2;base64,{kit.base64.b64encode(w.getvalue()).decode()}) format("woff2")}}'
    return out


def shelf():
    """책장의 책 전부(학년 차례, 학년 안에서는 추천한 곳이 많은 책부터) — 학년별·교과별 쪽에 실리던 책을 그대로 모음"""
    M = merged(); subj = {}; link = {}
    for p in PAGES[6:]:
        for b in pick(p, M):
            subj.setdefault(b['id'], []).append(SKEY[p[0]])
            if b['link']: link.setdefault(b['id'], b['link'])
    out = []
    for g, p in enumerate(PAGES[:6], 1):
        for b in pick(p, M):
            aw = []   # 띄어쓰기만 다른 같은 상은 한 번만
            for a in b['awards']:
                if norm(a) not in [norm(x) for x in aw]: aw.append(a)
            out.append({'id': b['id'], 't': b['title'], 'a': b['author'], 'p': b['publisher'], 'k': b['kind'], 'g': g, 's': subj.get(b['id'], []),
                        'd': b['desc'], 'l': link.get(b['id'], ''), 'w': aw, 'r': [[r['org'], r['detail'], r['url']] for r in b['recs']]})
    assert len(out) == len({b['id'] for b in out}) == len(M), '책장 권수가 자료와 다름'
    return out


def look(b):
    c = covers.colors(b['t']); t = covers.SHORT.get(b['t'], b['t']); n = len(t)
    return c, t, 's' if n <= 5 and ' ' not in t else 'm' if n <= 9 else 'l' if n <= 18 else 'x'


def card(b, on):
    c, t, z = look(b)
    return (f'<li class="bk" data-i="{e(b["id"])}"{"" if on else " hidden"}><button type="button" class="cv {FACE[b["k"]]} {z}" style="--b:{c[0]};--l:{c[1]};--a:{c[2]}" aria-haspopup="dialog" aria-label="{e(b["t"])}, {e(b["a"])}">'
            f'<b>{e(t)}</b>{covers.cover(b["t"])}</button></li>')


SPINE = [('#C8553D', 0), ('#E0A030', -10), ('#3F7D58', 6), ('#2F6690', -4), ('#6A4C93', 10), ('#33415C', 0)]
def menu(L, g, s):
    """맨 위 선반: 꽂힌 책이 곧 메뉴"""
    cur = lambda on: ' aria-current="true"' if on else ''
    gr = f'<a class="sp all" href="index.html" data-g="0"{cur(not g)} style="--c:#EFE9DB;--h:-14px"><span>전체</span></a>' + ''.join(
        f'<a class="sp" href="g{i}.html" data-g="{i}"{cur(i == g)} style="--c:{SPINE[i - 1][0]};--h:{SPINE[i - 1][1]}px"><b>{i}</b><span>학년</span></a>' for i in range(1, 7))
    col = ('#9E3D3D', '#B5651D', '#28689B', '#2D7D6B', '#7A4E8A'); h = (0, -8, 5, -3, 8)
    sr = ''.join(f'<a class="sp sj" href="{f}" data-s="{SKEY[f]}"{cur(SKEY[f] == s)} style="--c:{col[i]};--h:{h[i]}px"><span>{nm.replace("·", "<br>")}</span></a>' for i, (nm, f, _) in enumerate(SUBS))
    cnt = lambda f: sum(map(f, L))
    ks = sorted({b['k'] for b in L}, key=lambda k: -cnt(lambda b: b['k'] == k)); os_ = sorted({r[0] for b in L for r in b['r']}, key=lambda o: (-cnt(lambda b: o in [r[0] for r in b['r']]), o))
    opt = lambda a: ''.join(f'<option value="{e(x)}">{e(x)}</option>' for x in a)
    return (f'<div class="top"><nav class="row" aria-label="학년 고르기">{gr}</nav><nav class="row" aria-label="교과 고르기">{sr}</nav>'
            '<div class="slip"><label class="q">{i:find}<input type="search" id="rbQ" placeholder="책 찾기" aria-label="제목, 지은이, 내용으로 책 찾기" autocomplete="off"></label>'
            f'<div class="se"><select id="rbK" aria-label="갈래"><option value="">모든 갈래</option>{opt(ks)}</select><select id="rbO" aria-label="추천한 곳"><option value="">추천한 곳 모두</option>{opt(os_)}</select></div></div></div>')


def shelf_page(L, g=0, s=''):
    hit = lambda b: (not g or b['g'] == g) and (not s or s in b['s'])
    N = sum(map(hit, L)); flat = g or N / max(1, len({b['g'] for b in L if hit(b)})) < 5; li = ''
    for i in range(1, 7):
        G = [b for b in L if b['g'] == i]
        li += f'<li class="sign" data-g="{i}"{" hidden" if flat or not any(map(hit, G)) else ""}><h2><b>{i}</b>학년</h2></li>' + ''.join(card(b, hit(b)) for b in G)
    body = (f'<h1 class="sr">독서교육 추천도서</h1>{menu(L, g, s)}'
            f'<section class="case" id="rbCase"><div class="ln"><p id="rbN" aria-live="polite">{f"{g}학년" if g else SNAME.get(s, "모두")} {N}권</p><button type="button" id="rbX" hidden>{{i:x}}고른 것 지우기</button></div>'
            f'<ul class="shelf" id="rbW">{li}</ul><p class="none" id="rbE" hidden>고른 조건에 맞는 책이 없어요.</p></section>'
            '<section class="mine" id="rbMine" hidden><div class="ln"><h2 id="rbMn"></h2><button type="button" id="rbP2">{i:print}독서 기록표 인쇄</button></div><ul id="rbMy"></ul><p class="none" id="rbMe">아직 꽂힌 책이 없어요. 책을 펼쳐 \'읽었어요\'를 누르면 여기에 꽂혀요.</p></section>'
            '<dialog class="open" id="rbDg" aria-labelledby="rbDt"><button type="button" class="x" id="rbDc" aria-label="닫기">{i:x}</button><button type="button" class="pg p" id="rbDp" aria-label="앞 책">{i:prev}</button><div class="spread" id="rbDi"></div><button type="button" class="pg n" id="rbDn" aria-label="뒤 책">{i:next}</button></dialog>'
            '<div id="rbOut" aria-hidden="true"></div>' + ('' if g or s else menu_list(L)))
    data = {'g': g, 's': s, 'file': {SKEY[f]: f for _, f, _ in SUBS}, 'subj': SNAME, 'asof': ASOF, 'books': L}
    js = 'window.RB=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n' + rd('app.js')
    return body, js


def menu_list(L):
    """화면에는 나오지 않는 목록: 교육 프로그램 메뉴의 펼침(apply_theme.py children)과 업무 자료실 묶음(_build/library/bundle)이 이 카드들을 읽어 감"""
    out = []
    def one(f, nm, ic, col, B):
        two = sum(len(b['r']) >= 2 for b in B); t = sorted(B, key=lambda b: -len(b['r']))
        out.append(f'<a class="card room nosub" style="--acc:{col}" href="{f}"><span class="ico">{ic}</span><span class="nm">{nm}</span><small>{len(B)}권 · 두 곳 이상 추천 {two}권 — {e(", ".join(b["t"] for b in t[:3]))} …</small></a>')
    for g in range(1, 7): one(f'g{g}.html', f'{g}학년', '🐣🌱🌳'[(g - 1) // 2], ('#E0567A', '#3E9A3E', '#2F74E0')[(g - 1) // 2], [b for b in L if b['g'] == g])
    for (nm, f, _), ic, col in zip(SUBS, ('✏️', '🔢', '🗺️', '🔬', '🎨'), ('#C9463B', '#B4610F', '#2B6FB8', '#1F8060', '#7B4FB0')): one(f, nm, ic, col, [b for b in L if SKEY[f] in b['s']])
    out.append('<a class="card room nosub" style="--acc:#B7791F" href="../gced-books/index.html"><span class="ico">📖</span><span class="nm">도서활용세계시민교육</span><small>세계시민교육 20개 주제마다 함께 읽을 책</small></a>')
    out.append('<a class="card room nosub" style="--acc:#7B4FB0" href="orgs.html"><span class="ico">🏛️</span><span class="nm">고른 기준과 추천 기관</span><small>기관 소개 — 어린이도서연구회, 행복한아침독서, 국립어린이청소년도서관, 교육청 등 기관 소개와 기관별 책</small></a>')
    return '<template id="rb-menu">' + '\n'.join(out) + '</template>'


def orgs_page(L):
    from urllib.parse import quote
    n = {o['name']: sum(o['name'] in [r[0] for r in b['r']] for b in L) for o in ORGS}
    li = ''.join(f'<li><a class="dr" href="index.html#o={quote(o["name"])}" aria-label="{e(o["name"])}, 추천한 책 {n[o["name"]]}권 보기"><span class="lb"><b>{e(o["name"])}</b><i>{n[o["name"]]}권</i></span><span class="kn"></span></a><p>{e(o["about"])}'
                 + (f' <a href="{e(o["home"])}" target="_blank" rel="noopener">누리집</a>' if o['home'] else '') + '</p></li>'
                 for o in sorted(ORGS, key=lambda o: -n[o['name']]) if n[o['name']])
    return f'<div class="desk"><section class="how"><h1>이렇게 골랐어요</h1>{HOW}</section><section class="cab"><h2>추천한 곳 <small>서랍을 열면 그곳이 추천한 책이 나와요</small></h2><ul>{li}</ul></section></div>', ''


def rd(f): return (HERE / f).read_text(encoding='utf-8')


def write(name, title, desc, body, js, L, here):
    """자체 화면(공통 덮개 없음) — 위 막대·글꼴·'학생 부르기'는 _build/break/kit.py를 함께 씀. 바뀐 것이 없으면 그대로 둠"""
    out = OUT / name; out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    shelf_ = here == 'shelf'
    top = ('<header class="bk-top"><a href="../index.html" aria-label="교육 프로그램으로">{i:back}<span class="bk-hide">교육 프로그램</span></a><i aria-hidden="true"></i><nav class="tabs" aria-label="독서교육">'
           f'<a href="index.html" id="rbT0"{" aria-current=page" if shelf_ else ""}>추천도서</a><a href="index.html#v=read" id="rbT1">내 책꽂이</a><a href="../gced-books/index.html">세계시민 책</a><a href="../goldenbell/index.html">독서골든벨</a></nav><span class="bk-sp"></span>'
           + ('<button type="button" id="rbP">{i:print}<span class="bk-hide">독서 기록표</span></button>' if shelf_ else '')
           + f'<a href="orgs.html"{"" if shelf_ else " aria-current=page"}>{{i:help}}<span class="bk-hide">고른 기준</span></a></header>')
    top, body, js = kit.icons(top), kit.icons(body), kit.icons(js)
    f = kit.font(re.sub(r'data:[^"\')]+', '', title + body + js + top + kit.FOOT), old) + (face_css(L, old) if shelf_ else '')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{title} · 교육 프로그램 · 초등교사 홍지희</title>\n'
         f'<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n<style>{f}\n{kit.rd(kit.HERE / "base.css")}\n{rd("page.css")}</style></head><body data-p="{here}">\n{top}\n<main>\n{body}\n</main>\n{kit.FOOT}\n'
         f'<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True


def build():
    L = shelf(); n = 0
    D = '여러 도서관, 교육청, 독서 단체가 함께 추천한 책 목록과 추천 기관'
    n += write('index.html', '독서교육 추천도서', f'독서교육 추천도서: {D}', *shelf_page(L), L, 'shelf')
    for i, p in enumerate(PAGES):
        g, s = (i + 1, '') if i < 6 else (0, SKEY[p[0]])
        n += write(p[0], p[1], f'{p[1]}: {D}', *shelf_page(L, g, s), L, 'shelf')
    n += write('orgs.html', '고른 기준과 추천 기관', '독서교육 추천도서를 고른 기준과 추천한 기관 소개', *orgs_page(L), L, 'orgs')
    return n, len(L)


if __name__ == '__main__':
    if check(): sys.exit('독서교육 자료 점검 실패')
    M = merged()
    if sys.argv[1:] == ['check']:
        print(f'독서교육 점검 통과 (학년별 {len(GRADES)}권, 교과별 {len(SUBJECTS)}권, 서로 다른 책 {len(M)}권, 두 곳 이상 추천 {sum(len(m["recs"]) >= 2 for m in M.values())}권)'); sys.exit()
    n, k = build()
    print(f'독서교육 {n}쪽 다시 만듦 (모두 {len(PAGES) + 2}쪽, 책 {k}권)')
