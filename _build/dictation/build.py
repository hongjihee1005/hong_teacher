#!/usr/bin/env python3
"""공통 › 받아쓰기·맞춤법 페이지 만들기 (2026-10-05)

    python3 _build/dictation/build.py          # common/dictation/g1.html … g6.html + 학년 국어방 하위 메뉴 gradeN/korean/dictation/index.html (먼저 자료를 점검)
    python3 _build/dictation/build.py check    # 자료 점검만

자료: data/gN.txt — '# 낱말' · '# 어절' · '# 문장' 아래 100줄씩, '# 문장 부호' 아래 50줄, 한 줄에 '바른 글|맞춤법 포인트|틀리기 쉬운 꼴'.
낱말은 소리가 같은 다른 말이 있으면 넷째 칸에 불러 줄 때 덧붙이는 예문(예: 닫히다|…|다치다|문이 닫히다).
학년끼리 같은 글, 숫자가 든 글은 점검에서 걸러요.
학년마다 35급(10개씩): 1~10급 낱말, 11~20급 어절, 21~30급 문장, 31~35급 문장 부호(파일의 차례 그대로).
문장 부호 급은 화면에 부호를 뺀 글(strip)을 보여 주고 부호를 넣어 다시 쓰게 함 — 틀린 꼴은 부호만 달라야 함.
화면은 page.html + page.css + app.js. 위 막대·글꼴·꼬리말은 쉬는 시간 공통 틀 _build/break/의 것을 같이 씁니다(공통 덮개는 입히지 않음, 로고는 logo.py).
목록 common/dictation/index.html은 메뉴 페이지(손으로 고치고 apply_theme.py).
고친 뒤 루트에서 python3 _build/logo/logo.py common/dictation/g*.html grade*/korean/dictation/index.html (자동 보완 run_all.py에도 들어 있음).
"""
import base64, hashlib, io, re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
KINDS = ['낱말', '어절', '문장', '문장 부호']
COUNT = {'낱말': 100, '어절': 100, '문장': 100, '문장 부호': 50}
PUN = re.compile(r'[.,?!"\'\u201C\u201D\u2018\u2019\u2026:·()~]')
def strip(t):
    """문장 부호를 뺀 글(문장 부호 급에서 화면에 보여 줌) — app.js의 strip과 같게"""
    return re.sub(r' +', ' ', re.sub(r'[\u2026.,?!"\'\u201C\u201D\u2018\u2019:)]', '', re.sub(r'[·~(]', ' ', t))).strip()
INTRO = {
    1: "모음(ㅐ·ㅔ·ㅚ·ㅟ…)과 받침, 소리 나는 대로 쓰지 않는 말, 겹받침 기초, 문장 부호를 익혀요.",
    2: "겹받침, 소리와 다르게 쓰는 말(같이·굳이…), 헷갈리는 말(낫다·낮다·낳다…), 흉내 내는 말과 기본 띄어쓰기를 익혀요.",
    3: "사이시옷(나뭇잎·햇볕…), '-이/-히', 되/돼, 안/않, 맞히다/맞추다, 높임말과 따옴표를 익혀요.",
    4: "반드시/반듯이, 가르치다/가리키다, 로서/로써, 던지/든지, 의존 명사·단위 띄어쓰기를 익혀요.",
    5: "두음 법칙, 율/률·열/렬, 일일이·번번이, -ㄹ게, 결재/결제, 보조 용언 띄어쓰기를 익혀요.",
    6: "외래어 표기, 헷갈리는 말 심화(이따가/있다가, 지그시/지긋이…), 띄어쓰기 심화와 문장 호응을 익혀요.",
}

def load(g):
    sec, out, bad = None, {k: [] for k in KINDS}, []
    for n, line in enumerate((HERE / 'data' / f'g{g}.txt').read_text(encoding='utf-8').splitlines(), 1):
        s = line.strip()
        if not s: continue
        if s.startswith('#'):
            k = s[1:].strip()
            if k in KINDS: sec = k
            continue
        if sec is None: bad.append(f'g{g}:{n} 구역 밖'); continue
        p = s.split('|')
        if len(p) not in (3, 4): bad.append(f'g{g}:{n} | 개수'); continue
        if len(p) == 4 and (sec != '낱말' or not p[3].strip()): bad.append(f'g{g}:{n} 예문은 낱말에만'); continue
        it = [x.strip() for x in p]
        # 문장 부호 규정에서 둘 다 허용하는 차이(느낌표·물음표 자리의 마침표, 따옴표 안 마침표)만 있는 틀린 꼴은 고르기 문제에서 뺌
        if it[0][-1:] in '!?' and it[2] == it[0][:-1] + '.': it[2] = ''   # 물음표 자리도 같음(물음의 정도가 약하면 마침표)
        if sec == '문장 부호' and it[0].endswith('.') and it[2] == it[0][:-1] + '?': it[2] = ''   # '-요'로 끝나는 말은 물음으로도 바른 글
        if it[2] and re.sub(r'\.(?=["\'])', '', it[2]) == re.sub(r'\.(?=["\'])', '', it[0]): it[2] = ''   # 따옴표 안 마침표는 써도 되고 안 써도 됨
        out[sec].append(it)
    return out, bad

def check(g, d):
    bad = []
    seen = set()
    for k in KINDS:
        L = d[k]
        if len(L) != COUNT[k]: bad.append(f'{g}학년 {k} {len(L)}개({COUNT[k]}개여야 함)')
        for t, p, w, *ex in L:
            if not t or not p: bad.append(f'{g}학년 {k} 빈 칸: {t}')
            if t in seen: bad.append(f'{g}학년 겹침: {t}')
            seen.add(t)
            if w and w == t: bad.append(f'{g}학년 틀린 꼴이 바른 글과 같음: {t}')
            if '  ' in t or t != t.strip(): bad.append(f'{g}학년 공백 이상: {t}')
            if k == '낱말' and ' ' in t: bad.append(f'{g}학년 낱말에 띄어쓰기: {t}')
            if k == '어절' and (' ' not in t or re.search(r'[.?!]$', t)): bad.append(f'{g}학년 어절 모양: {t}')
            if k == '문장' and not re.search(r'[.?!]$', t): bad.append(f'{g}학년 문장 부호 없음: {t}')
            if k == '문장 부호':
                if not re.search(r'[.?!]["\']?$', t): bad.append(f'{g}학년 문장 부호 문장 끝: {t}')
                if w and strip(w) != strip(t): bad.append(f'{g}학년 문장 부호: 틀린 꼴이 부호 말고 글자도 다름: {t} / {w}')
                if re.search(r'[\u201C\u201D\u2018\u2019]|\.\.\.', t + w): bad.append(f'{g}학년 곧은 따옴표·줄임표(……)만 쓰기: {t}')
                if re.search(r'[^가-힣ㄱ-ㅎㅏ-ㅣ \.,?!"\'…:·()~]', t): bad.append(f'{g}학년 쓸 수 없는 부호: {t}')
            if re.search(r'[A-Za-z|]', t): bad.append(f'{g}학년 이상한 글자: {t}')
            if p.count("'") % 2: bad.append(f'{g}학년 따옴표 짝: {p}')
    return bad

def cross(D):
    """학년끼리 같은 글이 없는지"""
    seen, bad = {}, []
    for g, d in D.items():
        for k in KINDS:
            for it in d[k]:
                if it[0] in seen and seen[it[0]] != g: bad.append(f'{seen[it[0]]}학년과 {g}학년에 같은 글: {it[0]}')
                seen.setdefault(it[0], g)
                if re.search(r'\d', it[0]): bad.append(f'{g}학년 숫자가 든 글(소리로 구별 안 됨): {it[0]}')
    return bad

# 학습 화면(2026-12-26 재디자인)은 공통 덮개를 입히지 않는 자체 화면 — 위 막대·글꼴·'학생 부르기'는 쉬는 시간 공통 틀(_build/break/kit.py)을 함께 씀
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit
kit.P.update(x='<path d="M5 5l14 14M19 5L5 19"/>', book='<path d="M12 6.5C10 5 7 4.500 4 5v13.500c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500z"/><path d="M12 6.500V20"/>',
             snd='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
             slow='<path d="M4 15.500a6.500 6.500 0 0 1 13 0z"/><path d="M17 14.500c.3-2 1.200-3.200 2.500-3.200a1.800 1.800 0 0 1 0 3.700c-.6 1.500-1.400 2-2.500 .5M6.500 15.500V18M14 15.500V18M10.500 9.500v3"/>')
def wfont(text, old):
    """바른 글에 쓰는 고운바탕(굵은 것, SIL OFL)에서 쓰는 글자만"""
    ch = ''.join(sorted({c for c in text if ord(c) > 31} | set(map(chr, range(32, 127))))); tag = hashlib.md5(ch.encode()).hexdigest()[:10]
    m = re.search(r'/\*dtw:(\w+)\*/@font-face\{.*?\}', old, re.S)
    if m and m[1] == tag: return m[0]
    try: from fontTools import subset; import brotli  # noqa: E401,F401
    except ImportError: return m[0] if m else ''
    o = subset.Options(); o.flavor = 'woff2'; o.notdef_outline = True
    f = subset.load_font(str(ROOT / '_build/play3d/fonts/gb-b.woff2'), o); f['head'].modified = 3800000000; f.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in ch]); s.subset(f)
    b = io.BytesIO(); subset.save_font(f, b, o)
    return f'/*dtw:{tag}*/@font-face{{font-family:DTW;font-weight:700;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'

def build(g, d):
    rd = lambda p: p.read_text(encoding='utf-8')
    nav = ''.join(f'<a href="g{i}.html"' + (' aria-current="page"' if i == g else '') + f'>{i}학년</a>' for i in range(1, 7))
    data = json.dumps({'g': g, 'name': f'{g}학년', 'kinds': KINDS, 'items': [d[k] for k in KINDS]}, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    out = ROOT / 'common' / 'dictation' / f'g{g}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    page, app = kit.icons(rd(HERE / 'page.html')), kit.icons(rd(HERE / 'app.js'))
    words = ''.join(x for k in KINDS for it in d[k] for x in it if x)
    css = kit.font(page + app + data + INTRO[g] + kit.FOOT, old) + '\n' + wfont(words, old) + '\n' + rd(ROOT / '_build/break/base.css') + '\n' + rd(HERE / 'page.css')
    rep = {'NAME': f'{g}학년', 'INTRO': INTRO[g], 'GRNAV': nav, 'CSS': css, 'FOOT': kit.FOOT, 'DATA': data, 'APP': rd(ROOT / '_build/break/base.js') + '\n' + app, 'WATCH': kit.watch()}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), page)
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

# 학년 국어방 › '받아쓰기·맞춤법' 하위 메뉴 (2026-10-11 선생님 요청) — gradeN/korean/dictation/index.html
# 35급을 낱말·어절·문장·문장 부호로 나눈 표 한 장(한 줄에 10단계, 2026-12-26 선생님: 카드 35장은 너무 펼쳐진 느낌)이고, 번호는 공통 급 페이지(common/dictation/gN.html#급)로 바로 갑니다.
# 메뉴도 이 스크립트가 만들고 바로 apply_theme을 입힘(손으로 고치지 마세요). 틀은 도서활용세계시민교육의 menu.html.
KIND_UI = {'낱말': ('📖', '낱말', '낱말 하나를 바르게 써요'), '어절': ('🧩', '어절', '띄어 쓴 말 한 덩이(어절)를 바르게 써요'),
           '문장': ('📝', '문장', '띄어쓰기까지 생각하며 문장을 바르게 써요'), '문장 부호': ('✏️', '문장 부호', '부호가 빠진 글에 알맞은 문장 부호를 넣어 써요')}

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def menu(g, d):
    sys.path.insert(0, str(ROOT / '_build' / 'theme'))
    import apply_theme
    sys.path.insert(0, str(ROOT / '_build')); from lvtab import apply as lvtab   # 표 모양은 기초 학습 받아쓰기 메뉴와 같은 것
    url = f'../../../common/dictation/g{g}.html'
    body = (f'<nav class="crumb" aria-label="현재 위치"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a> <a class="back" href="../../index.html">{g}학년</a> <a class="back" href="../index.html">국어방</a></nav>\n'
            f'<h1>✏️ {g}학년 받아쓰기·맞춤법</h1>\n'
            f'<p class="sub">{INTRO[g]}</p>\n'
            '<div class="lt-p on"><div class="lt-r h"><span></span><span>단계</span><span>하는 일</span></div>')
    lv = 0
    for k in KINDS:
        _, nm, de = KIND_UI[k]; L = d[k]; a = ''
        for j in range(len(L) // 10):
            lv += 1
            ws = [strip(it[0]) if k == '문장 부호' else it[0] for it in L[j * 10:j * 10 + 3]]
            if k in ('문장', '문장 부호'): ws = ws[:1]
            ex = ' · '.join(esc(w) for w in ws)
            a += f'<a href="{url}#{lv}" title="{ex}" aria-label="{nm} {lv}단계">{lv}</a>'
        body += f'<div class="lt-r"><b>{nm}</b><div class="lt-s">{a}</div><p>{de}</p></div>'
    body += (f'<div class="lt-r"><b>모두 보기</b><div class="lt-s"><a href="{url}">{lv}단계 모두 보기</a></div><p>단계표, 전체 단계 시험지와 정답 인쇄</p></div></div>\n{lvtab.CSS}\n'
             f'<h2>🎮 게임으로 익히기</h2>\n<div class="grid g3 three"><a class="card room" href="../../../project/bread/index.html#g{g}"><span class="ico">🍞</span><span class="nm">맞춤법 빵집 3D</span><small>35단계를 게임으로 · 글자 빵을 바르게 구워 진열장을 채워요</small></a></div>\n')
    s = (ROOT / '_build' / 'gced-books' / 'menu.html').read_text(encoding='utf-8')
    s = s.replace('{TITLE}', f'{g}학년 받아쓰기·맞춤법 · 국어 · 초등교사 홍지희').replace('{FOOTNOTE}', '학년별 받아쓰기·맞춤법 자료입니다.').replace('{BODY}', body)
    out = ROOT / f'grade{g}' / 'korean' / 'dictation' / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else None
    out.write_text(s, encoding='utf-8'); apply_theme.apply(out)
    return old is None or out.read_text(encoding='utf-8') != old

if __name__ == '__main__':
    allbad, D = [], {}
    for g in range(1, 7):
        d, b = load(g); D[g] = d; allbad += b + check(g, d)
    allbad += cross(D)
    if allbad: print('\n'.join(allbad[:60])); sys.exit('받아쓰기 자료 점검 실패')
    print(f'받아쓰기 자료 점검 통과 — 6개 학년 × {sum(COUNT.values())}개')
    if sys.argv[1:] == ['check']: sys.exit(0)
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as ex: print(f'받아쓰기 {sum(ex.map(build, range(1, 7), [D[g] for g in range(1, 7)]))}개 페이지 다시 만듦')   # 글꼴 자르기가 학년마다 십몇 초
    print(f'학년 국어방 받아쓰기 메뉴 {sum(menu(g, D[g]) for g in range(1, 7))}개 다시 만듦')
