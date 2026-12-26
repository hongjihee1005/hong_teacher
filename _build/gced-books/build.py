#!/usr/bin/env python3
"""프로젝트 › 도서 활용 세계시민교육 페이지 만들기 (2026-10-06)

    python3 _build/gced-books/build.py         # project/gced-books/ 아래 메뉴 21쪽 + 책 목록 60쪽
    python3 _build/gced-books/build.py check   # 자료 점검만

주제: 세계시민교육(_build/gced/topics_*.py)의 20개 주제를 그대로 씀 → 주제마다 저학년(1·2) · 중학년(3·4) · 고학년(5·6)
자료: data/books.json — 책 하나 {topic:'t10', band:'low|mid|high', title, author, publisher, year, month?, orig_year?, kind,
      desc(어린이용 소개), fit(주제와 이어지는 점), ask(함께 이야기할 질문), src{detail,url}(책 정보를 확인한 곳),
      recs[{org,detail,url}](추천 근거), made[{org,detail,url}](책을 함께 만든 기관 — 추천 수에 넣지 않음), famous(널리 알려진 까닭: 상·교과서 수록 등, 없으면 '')}
원칙: 국내 초판이 2015년 이후인 책만(MIN_YEAR). 책 정보와 추천 근거는 검색으로 확인한 것만. 한 책은 한 칸에만.
만드는 것: project/gced-books/index.html(주제 메뉴) · tNN-slug/index.html(학년 묶음 메뉴) · tNN-slug/low|mid|high.html(책 목록)
          메뉴는 이 스크립트가 만듦(손으로 고치지 마세요).
화면(2026-12-26 다시 짬): 첫 화면은 비행 항로(가운데 지구본에서 다섯 영역 항로), 주제 화면은 탑승권 + 짐 찾는 곳(학년 묶음 셋). 공통 덮개 없는 자체 화면 — page.css·print.css·app.js·sheet.js(인쇄), 표지 그림 art.py. 고친 뒤 python3 _build/logo/logo.py (자동 보완 run_all.py에도 들어 있음).
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
OUT = ROOT / 'project' / 'gced-books'
sys.path.insert(0, str(ROOT / '_build' / 'gced'))
sys.path.insert(0, str(ROOT / '_build' / 'theme'))
from topics_a import T as A
from topics_b import T as B
from topics_c import T as C
TOPICS = A + B + C
BOOKS = json.loads((HERE / 'data' / 'books.json').read_text(encoding='utf-8'))
ASOF = '2026년 10월'
MIN_YEAR = 2015
KINDS = {'그림책', '동화', '지식책', '시·동시', '인물 이야기', '만화'}
BANDS = [('low', '저학년', '1·2학년', '🐣', '#E0567A'), ('mid', '중학년', '3·4학년', '🌱', '#3E9A3E'), ('high', '고학년', '5·6학년', '🌳', '#2F74E0')]
AREA_ACC = {'세계시민교육 첫걸음': '#1F7A8C', '정체성·다양성·인권': '#E0567A', '지구촌 문제와 평화': '#2F74E0',
            '지속가능발전(SDGs)': '#3E9A3E', '참여와 실천': '#D9731A'}
INTRO = '세계시민교육 20개 주제마다 함께 읽을 책을 저학년 · 중학년 · 고학년으로 나눠 모았어요(2015년 이후 나온 책, 🏅 널리 알려진 책).'


def tid(t): return f"t{t['no']:02d}"
def tdir(t): return f"t{t['no']:02d}-{t['slug']}"
def norm(s): return re.sub(r'[\s\W_]+', '', s)


def check():
    bad = 0
    def say(*a):
        nonlocal bad; bad += 1; print(*a)
    ids = {tid(t) for t in TOPICS}; seen = {}
    for b in BOOKS:
        t = b.get('title', '?')
        for k in ('topic', 'band', 'title', 'author', 'publisher', 'year', 'kind', 'desc', 'fit', 'ask', 'src'):
            if not b.get(k): say(t, k, '비어 있음')
        if b.get('topic') not in ids: say(t, '주제 번호', b.get('topic'))
        if b.get('band') not in [x[0] for x in BANDS]: say(t, '학년 묶음', b.get('band'))
        if b.get('kind') not in KINDS: say(t, '갈래', b.get('kind'))
        if not isinstance(b.get('year'), int) or not MIN_YEAR <= b['year'] <= 2026: say(t, f'{MIN_YEAR}년 이후가 아님', b.get('year'))
        if b.get('month') and not 1 <= b['month'] <= 12: say(t, '달', b['month'])
        for r in [b.get('src') or {}] + b.get('recs', []) + b.get('made', []):
            if not re.match(r'https?://', r.get('url', '')): say(t, '출처 주소', r)
            if not r.get('detail'): say(t, '출처 설명 없음', r)
        for r in b.get('recs', []):
            if not r.get('org'): say(t, '추천 기관 이름 없음')
        if len(b.get('desc', '')) > 90: say(t, '소개가 김', len(b['desc']))
        if t not in art.BOOK: say(t, 'art.py의 BOOK에 표지 그림이 없음')
        k = norm(t)
        if k in seen: say(t, '두 칸에 있음', seen[k], b.get('topic'))
        seen[k] = b.get('topic')
    return bad


def cell(t, band):
    L = [dict(b, id=norm(b['title'])) for b in BOOKS if b['topic'] == tid(t) and b['band'] == band]
    for b in L: b.setdefault('recs', []); b.setdefault('famous', ''); b.setdefault('made', [])
    L.sort(key=lambda b: (-len(b['recs']), not b['famous'], -b['year'], -(b.get('month') or 0), b['title']))
    return L


HOW = ('<ul><li><b>국내에서 ' + str(MIN_YEAR) + '년 이후 처음 나온 책</b>만 골랐어요. 번역한 책은 원서가 나온 해도 함께 적었어요. 그 전에 나온 책을 다시 낸 책(개정판)은 넣지 않았어요.</li>'
       '<li>제목·지은이·출판사·나온 해는 서점·출판사·도서관 정보로 확인했고, 책을 펼쳐 \'책 정보\'를 누르면 확인한 곳이 열려요.</li>'
       '<li>도서관·교육청·독서 단체 등이 추천한 것을 확인한 책은 그 기관을 함께 적고, 먼저 놓았어요.</li>'
       '<li><b>널리 알려진 책</b>: 상을 받았거나 교과서에 실렸거나 많이 읽히는 책이에요. 이미 읽은 아이가 있을 수 있으니 수업 전에 확인해 보세요.</li>'
       '<li>학년 묶음은 책의 길이와 어려움, 주제의 무게를 보고 나누었어요. 아이마다 읽는 힘이 다르니 앞뒤 묶음도 함께 보세요.</li>'
       '<li>' + ASOF + ' 기준으로 확인했어요. 아이에게 건네기 전에 선생님·보호자가 먼저 살펴봐 주세요. \'읽었어요\' 표시는 이 기기에만 저장돼요.</li></ul>')


sys.path.insert(0, str(ROOT / '_build/break')); sys.path.insert(0, str(HERE))
import kit, art
kit.P.update(find='<path d="m20 20-4.200-4.200"/><circle cx="11" cy="11" r="6.500"/>', x='<path d="m6 6 12 12M18 6 6 18"/>', sheet='<path d="M6 3h9l4 4v14H6z"/><path d="M9.500 11h6M9.500 15h6"/>', list='<path d="M5 5h14v14H5zM5 10h14M10 10v9"/>', ask='<path d="M4 5h16v11H11l-4 4v-4H4z"/>')
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
esc = lambda s: str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
PLANE = '<svg class="pl" viewBox="0 0 48 48" aria-hidden="true"><path d="M45 24c0-2-2-3.500-5-3.500H29L18 4h-5l5.500 16.500H10L6 15H2l2.500 9L2 33h4l4-5.500h8.500L13 44h5l11-16.500h11c3 0 5-1.500 5-3.500Z"/></svg>'
# 첫 화면 항로(1400×700 자리): 영역 → (색, 항로 선, 이름표 자리, 비행기 자리·기울기, 주제 자리들). 주제를 나라·대륙 위에 놓지 않음(편견을 줄 수 있어서)
ROUTE = {
    '세계시민교육 첫걸음': ('#0B7F93', 'M640 330C560 270 420 250 60 300', (60, 222), (60, 300, 172), [(455, 268), (215, 277)]),
    '정체성·다양성·인권': ('#C93A6B', 'M700 280C690 170 640 128 560 112S240 90 130 130M700 280C710 170 780 120 880 108S1200 96 1345 60', (60, 34), (1345, 60, -14), [(150, 122), (365, 99), (585, 117), (815, 118), (1015, 100), (1220, 88)]),
    '지구촌 문제와 평화': ('#2B5BB8', 'M762 330C850 262 960 262 1340 300M762 372C850 440 960 452 1290 436', (1190, 222), (1340, 300, 6), [(925, 276), (1165, 282), (935, 442), (1175, 446)]),
    '지속가능발전(SDGs)': ('#2F8A45', 'M700 420C690 540 600 580 480 590S250 600 150 580M700 420C710 540 800 584 900 592S1180 606 1345 560', (60, 512), (1345, 560, -20), [(170, 584), (415, 593), (672, 540), (945, 594), (1195, 592)]),
    '참여와 실천': ('#C8620F', 'M640 372C560 440 440 452 60 420', (60, 354), (60, 420, 186), [(530, 432), (340, 443), (150, 430)]),
}
CLOUD = ''.join(f'<path d="M{x} {y}h{w}a{w * .16:.0f} {w * .16:.0f} 0 0 0-{w * .1:.0f}-{w * .3:.0f}a{w * .24:.0f} {w * .24:.0f} 0 0 0-{w * .44:.0f}-{w * .1:.0f}a{w * .2:.0f} {w * .2:.0f} 0 0 0-{w * .34:.0f} {w * .16:.0f}a{w * .13:.0f} {w * .13:.0f} 0 0 0-{w * .12:.0f} {w * .24:.0f}Z"/>' for x, y, w in ((60, 210, 150), (1010, 220, 190), (430, 380, 120), (1230, 400, 130), (300, 540, 170), (790, 540, 130), (1120, 690, 190), (470, 60, 110)))
GLOBE = ('<g transform="translate(700 350)"><circle r="78" fill="#fff" opacity=".55"/><circle r="66" fill="#4FA3CF"/><path d="M-46-34q18-20 38-22 10 8 0 16 14 4 8 16-10 10-20 8-2 12-14 8-8-14-12-26ZM10-20q16-14 34-10 12 16 14 32-10 16-24 10-6-10-18-8-14-10-6-24ZM-30 12q20-4 32 10-4 20-16 32-10-4-14-18-8-12-2-24ZM22 26q14-4 20 4-4 14-18 22-8-14-2-26Z" fill="#8CC77A"/>'
         '<path d="M-52-40A66 66 0 0 1 20-63 74 74 0 0 0-52-40Z" fill="#fff" opacity=".4"/></g>')


def card(b, mini=0):
    c, t, svg, z = art.look(b['title']); st = f'style="--b:{c[0]};--l:{c[1]};--a:{c[2]}"'
    if mini: return f'<span class="cv {z}" {st}><b>{esc(t)}</b>{svg}</span>'
    return f'<li class="bk" data-i="{esc(b["id"])}"><button type="button" class="cv {z}" {st} aria-haspopup="dialog" aria-label="{esc(b["title"])}, {esc(b["author"])}"><b>{esc(t)}</b>{svg}</button></li>'


def dialog(): return ('<dialog class="open" id="rbDg" aria-labelledby="rbDt"><button type="button" class="x" id="rbDc" aria-label="닫기">{i:x}</button><button type="button" class="pg p" id="rbDp" aria-label="앞 책">{i:prev}</button><div class="spread" id="rbDi"></div><button type="button" class="pg n" id="rbDn" aria-label="뒤 책">{i:next}</button></dialog><div id="rdOut" aria-hidden="true"></div>')


def fonts(old, text):
    """책 제목 고운바탕, 메뉴 SUIT — 쓰는 글자만(독서교육과 같은 글꼴)"""
    out = ''
    for f, w in (('gb-b', 400), ('su-b', 700), ('su-h', 900)):
        ch = ''.join(sorted(set(text) | set(map(chr, range(32, 127))))); tag = kit.hashlib.md5((f + ch).encode()).hexdigest()[:10]
        if tag not in MEMO:
            m = re.search(r'/\*gbf:' + f + r':(\w+)\*/@font-face\{.*?\}', old, re.S)
            if m and m[1] == tag: MEMO[tag] = m[0]
            else:
                try:
                    from fontTools import subset
                    import brotli  # noqa: F401
                    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; o.notdef_outline = True
                    ft = subset.load_font(kit.io.BytesIO(raw(f)), o); ft['head'].modified = 3800000000; ft.recalcTimestamp = False
                    s = subset.Subsetter(o); s.populate(text=ch); s.subset(ft); b = kit.io.BytesIO(); subset.save_font(ft, b, o)
                    MEMO[tag] = f'/*gbf:{f}:{tag}*/@font-face{{font-family:{"rb-gb-b" if f == "gb-b" else "GS"};font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{kit.base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'
                except ImportError: return ''.join(x[0] for x in re.finditer(r'/\*gbf:.*?\}', old, re.S))
        out += MEMO[tag]
    return out
MEMO = {}
def raw(f):
    """압축을 푼 글꼴(한 번만 풀어 둠)"""
    if f not in MEMO:
        from fontTools.ttLib import TTFont
        t = TTFont(str(ROOT / f'_build/play3d/fonts/{f}.woff2')); t.flavor = None; b = kit.io.BytesIO(); t.save(b); MEMO[f] = b.getvalue()
    return MEMO[f]


def page(rel, title, desc, body, js, up, attrs='', tools=''):
    """자체 화면(공통 덮개 없음) — 뼈대는 _build/break/kit.py, 책 펼치기·표지 모양은 _build/reading/page.css를 함께 씀"""
    out = OUT / rel; out.parent.mkdir(parents=True, exist_ok=True); old = out.read_text(encoding='utf-8') if out.exists() else ''
    r = (ROOT / '_build/reading/page.css').read_text(encoding='utf-8')
    share = '\n'.join(l for l in r.split('\n') if re.match(r'(button)?\.cv|\.tabs|\.bk-top \.tabs', l)) + '\n' + r[r.index('/* 책 펼치기 */'):r.index('/* 고른 기준')]
    P = up + '../'
    top = (f'<header class="bk-top"><a href="{P}index.html" aria-label="교육 프로그램으로">{{i:back}}<span class="bk-hide">교육 프로그램</span></a><i aria-hidden="true"></i><nav class="tabs" aria-label="독서교육"><a href="{P}reading/index.html">추천도서</a><a href="{P}reading/index.html#v=read">내 책꽂이</a><a href="{up}index.html" aria-current="page">세계시민 책</a><a href="{P}goldenbell/index.html">독서골든벨</a></nav><span class="bk-sp"></span>{tools}'
           f'<details class="bk-pop rt bk-how"><summary>{{i:help}}<span class="bk-hide">고른 기준</span></summary><div>{HOW}</div></details></header>')
    top, body, js = kit.icons(top), kit.icons(body), kit.icons(js)
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{esc(title)} · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{esc(desc)}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{fonts(old, re.sub(r'"url":"[^"]*"', '', title + top + body + js + kit.FOOT))}\n{kit.rd(kit.HERE / "base.css")}\n{share}\n{rd("page.css")}\n{rd("print.css")}</style></head><body {attrs}>\n{top}\n<main>\n{body}\n</main>\n{kit.FOOT}\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n').replace("'BK'", "'GS'")
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True


def build():
    js_ = lambda d: json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    cells = {(tid(t), x[0]): cell(t, x[0]) for t in TOPICS for x in BANDS}; n = 0
    col = {t['no']: ROUTE[t['area']][0] for t in TOPICS}
    for i, t in enumerate(TOPICS):
        pv, nx = (TOPICS[i - 1] if i else None), (TOPICS[i + 1] if i + 1 < len(TOPICS) else None)
        def go(o, c, w): return f'<a class="{c}" href="../{tdir(o)}/index.html"><small>{w}</small>{esc(o["title"])}</a>' if o else f'<a class="{c}" href="../index.html"><small>{w}</small>항로 지도</a>'
        belts = ''.join(f'<section class="belt" id="{x[0]}"><h2>{x[2]}</h2><p class="do"><button type="button" data-sheet="{x[0]}">{{i:sheet}}활동지</button><button type="button" data-rec="{x[0]}">{{i:list}}독서 기록표</button></p><ul>' + ''.join(card(b) for b in cells[(tid(t), x[0])]) + '</ul></section>' for x in BANDS)
        body = (f'<div class="sky" style="--c:{col[t["no"]]}"><div class="nx">{go(pv, "pv", "앞 주제")}{go(nx, "nt", "뒤 주제")}</div>'
                f'<article class="pass"><div class="ps"><p class="ar">{esc(t["area"])}</p><h1>{esc(t["title"])}</h1><p class="gl">{esc(t["goal"])}</p></div><div class="sb"><span>주제</span><b>{t["no"]:02d}</b>{PLANE}<a href="../../global/{tdir(t)}.html">수업 자료 열기</a></div></article></div>'
                f'<div class="belts" style="--c:{col[t["no"]]}">{belts}</div>' + dialog())
        d = {'topic': f"{t['no']:02d}. {t['title']}", 'asof': ASOF, 'bands': {x[0]: {'name': f'{x[1]}({x[2]})', 'g': x[2], 'books': cells[(tid(t), x[0])]} for x in BANDS}}
        js = 'window.RD=' + js_(d) + ';\n' + rd('sheet.js') + rd('app.js')
        for f, tt, bd in [('index', '', '')] + [(x[0], ' ' + x[2], x[0]) for x in BANDS]:   # 예전 주소 low·mid·high도 같은 쪽(그 학년이 먼저 보임)
            n += page(f'{tdir(t)}/{f}.html', f"{t['title']}{tt} 함께 읽을 책", f"세계시민교육 {t['title']}{tt}: 2015년 이후 나온 함께 읽을 책", body, js, '../', f'data-p="topic" data-b="{bd}"')
    # 첫 화면: 항로 지도
    svg = '<svg class="map" viewBox="0 0 1400 700" preserveAspectRatio="none" aria-hidden="true"><g fill="#fff" opacity=".75">' + CLOUD + '</g>' + ''.join(f'<path d="{r[1]}" fill="none" stroke="{r[0]}" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/>' for r in ROUTE.values()) + GLOBE + '</svg>'
    pct = lambda x, y: f'left:{x / 14:.2f}%;top:{y / 7:.2f}%'
    lines = ''
    for ar, r in ROUTE.items():
        L = [t for t in TOPICS if t['area'] == ar]; assert len(L) == len(r[4]), ar
        lines += (f'<section class="line" style="--c:{r[0]}"><h2 style="{pct(*r[2])}">{esc(ar)}</h2><span class="fly" style="{pct(*r[3][:2])};--t:{r[3][2]}deg">{PLANE}</span><ol>'
                  + ''.join(f'<li style="{pct(*xy)}"{" class=up" if xy[1] > 400 else ""}><a href="{tdir(t)}/index.html"><i></i><b>{esc(t["title"])}</b></a><span class="pop" aria-hidden="true">{"".join(card(b, 1) for x in BANDS for b in cells[(tid(t), x[0])][:2])}</span></li>' for t, xy in zip(L, r[4])) + '</ol></section>')
    find = '<label class="fq">{i:find}<input type="search" id="gbQ" placeholder="책 찾기" aria-label="스무 주제의 책을 제목, 지은이, 내용으로 찾기" autocomplete="off"></label>'
    every = [dict(b, topic=t['title'], g=x[2]) for t in TOPICS for x in BANDS for b in cells[(tid(t), x[0])]]
    gold = '<template id="gb-menu">' + '\n'.join(f'<a class="card room nosub" style="--acc:{col[t["no"]]}" href="{tdir(t)}/index.html"><span class="ico">{t["ico"]}</span><span class="nm">{t["no"]:02d}. {esc(t["title"])}</span></a>' for t in TOPICS) + '</template>'   # 화면에 안 나옴(메뉴 펼침이 읽음)
    body = (f'<h1 class="sr">세계시민 주제마다 함께 읽을 책</h1><div class="air" id="gbAir">{svg}{lines}</div><section class="res" id="gbRes" hidden><p id="gbN" aria-live="polite"></p><ul>{"".join(card(b) for b in every)}</ul></section>' + dialog() + gold)
    n += page('index.html', '세계시민 주제마다 함께 읽을 책', f'세계시민교육 20개 주제마다 함께 읽을 책 {len(BOOKS)}권', body, 'window.RD=' + js_({'all': every, 'asof': ASOF}) + ';\n' + rd('app.js'), '', 'data-p="map"', find)
    return n


if __name__ == '__main__':
    if check(): sys.exit('도서 활용 세계시민교육 자료 점검 실패')
    if sys.argv[1:] == ['check']:
        c = {(b['topic'], b['band']) for b in BOOKS}
        print(f'도서 활용 세계시민교육 점검 통과 (책 {len(BOOKS)}권, 🏅 {sum(1 for b in BOOKS if b.get("famous"))}권, 빈 칸 {60 - len(c)}개)'); sys.exit()
    print(f'도서 활용 세계시민교육 {build()}개 페이지 다시 만듦 (모두 {len(TOPICS) * 4 + 1}쪽)')
