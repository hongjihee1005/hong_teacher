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
          메뉴는 이 스크립트가 만들고 바로 apply_theme.py를 입힘(손으로 고치지 마세요 — 소개 글은 아래 AREA_NOTE·INTRO).
화면(2026-12-27): 주제 쪽은 topic() + page.css + app.js(공통 덮개 없는 자체 화면, _build/break/kit.py), 메뉴는 block(). 표지 그림 covers2.py.
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/gced-books/*/*.html (자동 보완 run_all.py에도 들어 있음).
"""
import re, sys, json, pathlib
from concurrent.futures import ProcessPoolExecutor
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
sys.path[:0] = [str(HERE), str(ROOT / '_build' / 'break')]
sys.dont_write_bytecode = True
import pages, kit, covers2 as cv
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
        if t not in cv.C.BOOK: say(t, '표지 그림 없음(covers2.py)')
        k = norm(t)
        if k in seen: say(t, '두 칸에 있음', seen[k], b.get('topic'))
        seen[k] = b.get('topic')
    return bad


def cell(t, band):
    L = [dict(b, id=norm(b['title'])) for b in BOOKS if b['topic'] == tid(t) and b['band'] == band]
    for b in L: b.setdefault('recs', []); b.setdefault('famous', ''); b.setdefault('made', [])
    L.sort(key=lambda b: (-len(b['recs']), not b['famous'], -b['year'], -(b.get('month') or 0), b['title']))
    return L


HOW = (f'<ul><li>국내에서 <b>{MIN_YEAR}년 이후 처음 나온 책</b>만 골랐어요. 번역한 책은 원서가 나온 해도 적었어요. 그 전에 나온 책을 다시 낸 것은 넣지 않았어요.</li>'
       '<li>제목, 지은이, 출판사, 나온 해는 서점과 출판사, 도서관 정보로 확인했어요. 책마다 ‘추천한 곳과 책 정보’를 펼치면 확인한 곳이 열려요.</li>'
       '<li>도서관, 교육청, 독서 단체가 추천한 것을 확인한 책을 먼저 놓았어요.</li>'
       '<li>학년은 책의 길이와 어려움, 주제의 무게를 보고 나누었어요. 앞뒤 학년 책도 함께 보세요.</li>'
       f'<li>{ASOF} 기준이에요. 아이에게 건네기 전에 선생님이나 보호자가 먼저 살펴봐 주세요. ‘읽었어요’ 표시는 이 기기에만 남아요.</li></ul>')
GN = {'low': '1·2학년', 'mid': '3·4학년', 'high': '5·6학년'}


def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
def summary(L, k=3): return ', '.join(b['title'] for b in L[:k]) + (' …' if len(L) > k else '')


def card(b):
    k = cv.C.colors(b['title']); s = cv.short(b['title']); z = '' if len(s) < 7 else ' m' if len(s) < 16 else ' x'
    when = f"{b['year']}년" + (f" {b['month']}월" if b.get('month') else '') + (f"(원서 {b['orig_year']}년)" if b.get('orig_year') else '')
    li = ''.join(f'<li><a href="{esc(r["url"])}" target="_blank" rel="noopener"><b>{esc(n)}</b></a> {esc(r["detail"])}</li>'
                 for n, r in [(r['org'], r) for r in b['recs']] + [('함께 만든 곳 ' + r['org'], r) for r in b['made']] + [('책 정보', b['src'])])
    note = '<b>주제와 이어지는 점</b> ' + esc(b['fit']) + (f" 널리 알려진 책이에요({esc(b['famous'])})." if b['famous'] else '')
    return (f'<article class="b" id="b-{b["id"]}"><div class="cv{z}" style="--b:{k[0]};--l:{k[1]}" aria-hidden="true"><b>{esc(s)}</b>{cv.C.cover(b["title"])}</div><div><h3>{esc(b["title"])}</h3>'
            f'<p class="by">{esc(b["author"])}, {esc(b["publisher"])}, {when}. {esc(b["kind"])}</p><p class="ds">{esc(b["desc"])}</p><p class="ask">{esc(b["ask"])}</p><p class="ft">{note}</p>'
            f'<label class="ck"><input type="checkbox" data-read="{b["id"]}">읽었어요</label><details><summary>' + (f'추천한 곳 {len(b["recs"])}곳과 책 정보' if b['recs'] else '책 정보 확인한 곳') + f'</summary><ul>{li}</ul></details></div></article>')


def topic(i):
    """주제 쪽 하나. index.html과 low|mid|high.html이 같은 쪽(여는 자리만 다름)"""
    t = TOPICS[i]; g = pages.grp(t['no']); q = lambda x: tdir(x) + '/index.html'
    sw = ''.join(f'<div style="--k:{h[2]}"><b>{h[3]}</b>' + ''.join(f'<a href="../{q(x)}"{" aria-current=page" if x is t else ""}>{x["no"]}. {esc(x["title"])}</a>' for x in TOPICS if h[0] <= x['no'] <= h[1]) + '</div>' for h in pages.GROUPS)
    pn = ''.join(f'<a href="../{q(TOPICS[j])}" aria-label="{w} 주제: {esc(TOPICS[j]["title"])}">{{i:{c}}}</a>' for j, w, c in ((i - 1, '앞', 'prev'), (i + 1, '다음', 'next')) if 0 <= j < len(TOPICS))
    top = (f'<header class="bk-top"><a href="../index.html" aria-label="함께 읽을 책 모두 보기로">{{i:back}}<span class="bk-hide">함께 읽을 책</span></a><i aria-hidden="true"></i><details class="bk-pop bk-sw"><summary><span class="tt">{esc(t["title"])}</span>{{i:down}}</summary><div><div class="sw">{sw}</div></div></details>{pn}'
           f'<span class="bk-sp"></span><details class="bk-pop rt bk-how"><summary>{{i:help}}<span class="bk-hide">고른 기준</span></summary><div>{HOW}</div></details></header>')
    L = {b[0]: cell(t, b[0]) for b in BANDS}; secs = nav = ''
    for k, nm, gr, *_ in BANDS:
        x = L[k]; nav += f'<a href="#{k}">{gr} 책 {len(x)}권</a>'
        pr = f'<button type="button" data-p="sheet" data-k="{k}">활동지 인쇄</button><button type="button" data-p="table" data-k="{k}">독서 기록표 인쇄</button>' if x else ''
        secs += f'<section class="bd" id="{k}"><div class="bh"><h2>{gr}</h2>{pr}</div>' + (f'<div class="bl">{"".join(card(b) for b in x)}</div>' if x else '<p class="no">이 학년 책은 아직 찾지 못했어요. 앞뒤 학년 책을 함께 보세요.</p>') + '</section>'
    body = (f'{top}\n<main>\n<section class="hd"><img src="../../global/img/t{t["no"]:02d}.webp" alt="" width="640" height="480"><div><p class="ar">{g[3]}</p><h1>{esc(t["title"])}</h1><p class="go">{esc(t["goal"])}</p>'
            f'<nav aria-label="학년과 수업">{nav}<a href="../../global/{tdir(t)}.html">이 주제로 수업하기</a></nav></div></section>\n{secs}\n<div id="rdOut" aria-hidden="true"></div>\n</main>')
    data = {'topic': f"{t['no']:02d}. {t['title']}", 'asof': ASOF, 'bands': {k: {'name': f'{nm}({gr})', 'books': [{f: b[f] for f in ('title', 'author', 'publisher', 'year', 'ask')} for b in L[k]]} for k, nm, gr, *_ in BANDS}}
    js = 'window.RD=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n' + kit.rd(HERE / 'app.js')
    body = kit.icons(body); css = kit.rd(HERE / 'page.css').replace('#17697A', g[2], 1)
    p0 = OUT / tdir(t) / 'index.html'; f = kit.font(body + js + kit.FOOT + '함께 읽을 책' + ''.join(GN.values()), p0.read_text(encoding='utf-8') if p0.exists() else '')
    return sum(_put(t, o, f, css, body, js) for o in ('', 'low', 'mid', 'high'))


def _put(t, opened, f, css, body, js):
    out = OUT / tdir(t) / f'{opened or "index"}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''
    title = f"{t['title']} · {GN[opened] + ' ' if opened else ''}함께 읽을 책"
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{title} · 초등교사 홍지희</title>\n<meta name="description" content="세계시민교육 ‘{esc(t["title"])}’ 주제와 이어지는 2015년 이후 출간 도서">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{f}\n{kit.rd(kit.HERE / "base.css")}\n{css}</style></head><body data-o="{opened}">\n{body}\n{kit.FOOT}\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return 0
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s, encoding='utf-8'); return 1


Q = 'html:not(#z1):not(#z2):not(#z3):not(#z4) body '
MCSS = f"""
{Q}main:has(>.sj .gk)>:not(.sj):not(footer):not(.hjfoot):not(script):not(style){{display:none!important}}
.gk{{background:linear-gradient(#D5EBF1,#EDF6F8 70%)}}.gk .lf-n{{padding-bottom:4px;color:#3C4A5E}}
.gk-c{{display:flex;flex-wrap:wrap;align-items:center;gap:6px 26px;padding:6px var(--px) 0}}.gk-c button{{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:9px;min-height:48px;font-size:clamp(17px,1.25vw,21px);font-weight:650;color:#3A4454;cursor:pointer;border-bottom:4px solid transparent}}.gk-c button i{{width:26px;height:13px;border-radius:2px;background:var(--b)}}.gk-c button:hover{{color:#141A26}}.gk-c button[aria-pressed=true]{{font-weight:800;color:#141A26;border-color:#141A26}}.gk-c button:focus-visible{{outline:3px solid #22375C;outline-offset:3px}}
{Q}.gk-c input{{margin-left:auto;width:min(100%,320px);height:50px;padding:0 16px;border:1px solid #93A9B5;border-radius:10px;background:#fff;color:#1B2434;font:600 17px/1 inherit;font-family:inherit}}{Q}.gk-c input::placeholder{{color:#5B6476;font-weight:500}}
.gk-g{{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(26px,2.8vw,54px) clamp(16px,2.2vw,46px);padding:clamp(8px,1vw,20px) var(--px) clamp(40px,4vw,76px);align-items:end}}
{Q}.gk h3{{margin:0!important;font-size:clamp(18px,1.4vw,24px)!important;font-weight:800!important;letter-spacing:-.035em;line-height:1.3;color:#1B2434!important;text-align:center;text-wrap:balance}}
.gk-t{{display:block;color:#1B2434;padding-top:10px}}.gk-t img{{display:block;width:100%;height:auto;margin:0 auto -5%;position:relative;z-index:1;filter:drop-shadow(0 6px 4px #22445540);transition:transform .22s}}.gk-t:hover img,.gk-t:focus-visible img{{transform:translateY(-7px)}}.gk-t:hover h3{{text-decoration:underline;text-underline-offset:5px}}
.gk ul{{list-style:none;margin:0;padding:0}}.gk li a{{display:flex;align-items:center;height:clamp(29px,2.1vw,38px);margin:0 var(--r) 0 var(--l);padding:0 10px 0 17px;border-radius:3px 6px 6px 3px;background:linear-gradient(#ffffff2e,#fff0 22% 72%,#00000026),linear-gradient(90deg,#0000 7px,#ffffff66 7px 9px,#0000 9px),var(--b);color:var(--t);font-size:clamp(14px,1.02vw,17.5px);font-weight:700;letter-spacing:-.03em;box-shadow:0 1px 2px #12304040;transition:transform .15s,opacity .15s}}.gk li span{{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}}
.gk li a:hover,.gk li a:focus-visible{{transform:translateX(9px)}}.gk ul::after{{content:"";display:block;height:9px;margin:0 2%;border-radius:50%;background:#1B455733;filter:blur(3px)}}.gk li.off a{{opacity:.16}}
.gk .low,.gk-c .low{{--b:#F0B23C;--t:#33240A}}.gk .mid,.gk-c .mid{{--b:#2C7F6C;--t:#fff}}.gk .high,.gk-c .high{{--b:#3A5698;--t:#fff}}
@media(max-width:1180px){{.gk-g{{grid-template-columns:repeat(4,minmax(0,1fr))}}}}@media(max-width:900px){{.gk-g{{grid-template-columns:repeat(3,minmax(0,1fr))}}{Q}.gk-c input{{margin:0;flex:1 1 200px}}}}@media(max-width:640px){{.gk-g{{grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 14px}}.gk li a{{padding-right:6px;height:34px}}}}@media(prefers-reduced-motion:reduce){{.gk *{{transition:none!important}}}}
"""
MJS = """(function(){var B=[].slice.call(document.querySelectorAll('.gk-c button')),q=document.getElementById('gkQ'),n=document.getElementById('gkN'),k='';function go(){var w=q.value.replace(/\\s/g,'').toLowerCase(),c=0;document.querySelectorAll('.gk li').forEach(function(l){var on=(!k||l.className.split(' ')[0]===k)&&(!w||l.dataset.w.indexOf(w)>=0);l.classList.toggle('off',!on);if(on)c++});n.textContent=c+'권'}B.forEach(function(b){b.onclick=function(){k=b.dataset.k;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});go()}});q.oninput=go})()"""


def block():
    """메뉴 화면(apply_theme → _build/home/prog.py의 gced()가 부름): 주제마다 그 주제의 땅이 책 더미 위에. 책등 하나가 책 한 권"""
    h = ''
    for t in TOPICS:
        d = tdir(t); li = ''
        for k in ('low', 'mid', 'high'):
            for b in cell(t, k):
                z = sum(map(ord, b['title'])); li += f'<li class="{k}" data-w="{esc(re.sub(r"\s", "", b["title"] + b["author"] + b["desc"]).lower())}"><a href="{d}/{k}.html#b-{b["id"]}" style="--l:{z % 4 * 2.2:.1f}%;--r:{z // 4 % 4 * 2.4:.1f}%" title="{esc(b["title"])}, {GN[k]}"><span>{esc(b["title"])}</span></a></li>'
        h += f'<section><a class="gk-t" href="{d}/index.html"><h3>{esc(t["title"])}</h3><img src="../global/img/t{t["no"]:02d}.webp" width="640" height="480" alt=""{" loading=lazy" if t["no"] > 10 else ""}></a><ul>{li}</ul></section>'
    bt = '<button type="button" data-k="" aria-pressed="true">모든 책</button>' + ''.join(f'<button type="button" class="{k}" data-k="{k}" aria-pressed="false"><i></i>{g}</button>' for k, g in GN.items())
    return (f'<style>{MCSS}</style>', f'<p class="lf-n">세계시민 스무 주제마다 함께 읽을 책을 쌓았어요. 책등 하나가 책 한 권이에요. 모두 {len(BOOKS)}권, 책마다 이야기 나눌 질문이 있어요.</p><div class="gk-c" role="group" aria-label="학년 고르기">{bt}<input type="search" id="gkQ" placeholder="책 제목이나 내용 찾기" aria-label="책 제목이나 내용 찾기" autocomplete="off"><span id="gkN" role="status" style="min-width:3em;font-weight:700">{len(BOOKS)}권</span></div><div class="gk-g">{h}</div>', f'<script>{MJS}</script>')


def menu(rel, title, body, note):
    """메뉴 페이지: 틀(menu.html)에 넣고 바로 메뉴 디자인(apply_theme)을 입힘. 바뀐 것이 없으면 그대로 둠"""
    import apply_theme
    out = OUT / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else None
    s = (HERE / 'menu.html').read_text(encoding='utf-8').replace('{TITLE}', title).replace('{FOOTNOTE}', note).replace('{BODY}', body)
    out.write_text(s, encoding='utf-8'); apply_theme.apply(out)
    if old is not None and out.read_text(encoding='utf-8') == old: return False
    return True


def build():
    with ProcessPoolExecutor(4) as ex: n = sum(ex.map(topic, range(len(TOPICS))))
    counts = {(tid(t), x[0]): cell(t, x[0]) for t in TOPICS for x in BANDS}
    note = '세계시민교육 주제마다 학년 묶음별로 함께 읽을 책을 모은 자료입니다.'
    # 첫 메뉴: 영역별 20개 주제
    tot = len(BOOKS); fm = sum(1 for b in BOOKS if b.get('famous'))
    parts = []; area = None
    for t in TOPICS:
        if t['area'] != area:
            if area: parts.append('</div>')
            area = t['area']; parts.append(f"<h2>{t['ico']} {esc(area)}</h2>\n<div class=\"grid g3 three\">")
        c = [len(counts[(tid(t), x[0])]) for x in BANDS]
        parts.append(f'<a class="card room" style="--acc:{AREA_ACC.get(area, "#1F7A8C")}" href="{tdir(t)}/index.html"><span class="ico">{t["ico"]}</span>'
                     f'<span class="nm">{t["no"]:02d}. {esc(t["title"])}</span><small>저학년 {c[0]} · 중학년 {c[1]} · 고학년 {c[2]}권</small></a>')
    parts.append('</div>')
    body = ('<nav class="crumb" aria-label="현재 위치"><a class="back" href="../../index.html">🏠 초등교사 홍지희</a><a href="../index.html">기타</a></nav>\n'
            '<h1>📖 도서 활용 세계시민교육</h1>\n'
            f'<p class="sub">{INTRO} 지금 {tot}권(🏅 {fm}권)이 있어요.</p>\n' + '\n'.join(parts) + '\n'
            f'<p class="verify">고르는 기준: 국내 초판 {MIN_YEAR}년 이후 · 책 정보(제목·지은이·출판사·나온 해)와 추천 근거는 서점·출판사·도서관·기관 자료를 {ASOF} 기준 검색으로 확인한 것만 적었어요. '
            '주제는 <a href="../global/index.html">세계시민교육</a>의 20개 주제(유네스코 「세계시민교육: 주제와 학습 목표」 2015)를 따랐어요. 아이에게 건네기 전에 먼저 살펴봐 주세요.</p>')
    n += menu('index.html', '도서 활용 세계시민교육 · 교육 프로그램 · 초등교사 홍지희', body, note)
    return n


if __name__ == '__main__':
    if check(): sys.exit('도서 활용 세계시민교육 자료 점검 실패')
    if sys.argv[1:] == ['check']:
        c = {(b['topic'], b['band']) for b in BOOKS}
        print(f'도서 활용 세계시민교육 점검 통과 (책 {len(BOOKS)}권, 🏅 {sum(1 for b in BOOKS if b.get("famous"))}권, 빈 칸 {60 - len(c)}개)'); sys.exit()
    print(f'도서 활용 세계시민교육 {build()}개 페이지 다시 만듦 (모두 {len(TOPICS) * 4 + 1}쪽)')
