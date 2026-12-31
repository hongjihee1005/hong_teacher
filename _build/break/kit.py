#!/usr/bin/env python3
"""쉬는 시간 공통 틀(2026-12-26 재디자인). 스도쿠·컬러링·미로찾기·틀린 그림 찾기·판 놀이의 build.py가 함께 씁니다.

- page(): 위 막대(쉬는 시간 · 놀이 바꾸기 · 학년 · 이렇게 해요 · 전체 화면) + 방마다 다른 본문을 한 HTML로 묶음
- 공통 덮개(content.css)를 입히지 않는 자체 화면(<meta name="hj-notheme">). 로고는 _build/logo/logo.py가 '만든 사람' 줄에 넣음
- 글꼴: fonts/PretendardVariable.woff2(SIL OFL 1.1)에서 그 쪽에 쓰는 글자만 잘라 넣음(학교 망이 글꼴 주소를 막아도 같은 모양)
- '학생 부르기'(hj-watch)는 _build/theme/content.js에서 그대로 가져옴
"""
import base64, functools, hashlib, io, pathlib, re
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
P = dict(
 back='<path d="M15 5l-7 7 7 7"/>', down='<path d="M6 9l6 6 6-6"/>', prev='<path d="M15 5l-7 7 7 7"/>', next='<path d="M9 5l7 7-7 7"/>',
 full='<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', help='<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.6v.1"/>',
 grid='<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
 undo='<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6v1"/>', reset='<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 3v4.5h-4.5"/>', hint='<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2.2h5.4c0-1 .3-1.7.9-2.2A6 6 0 0 0 12 3z"/>',
 key='<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>', print='<path d="M7 9V4h10v5M7 17H4v-7h16v7h-3"/><path d="M7 14h10v6H7z"/>', memo='<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
 erase='<path d="M9 20h11"/><path d="M5 14l8-9 6 5.5-8 9H8z"/><path d="M9 9.5l6 5.5"/>', save='<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14"/>', check='<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 lock='<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', unlock='<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>',
 bot='<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4.5M9.5 13v1M14.5 13v1M2.5 12.5v3M21.5 12.5v3"/>', two='<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19c.4-3.5 2.6-5.5 5.5-5.5S13.6 15.5 14 19M15.5 14.2c2.9-.4 5 1.6 5.5 4.3"/>',
 zoom='<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.8v5.4M7.8 10.5h5.4"/>', flag='<path d="M6 21V4M6 5h11l-2.5 4L17 13H6"/>', home='<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5"/>', pass_='<path d="M5 12h13M13 6l6 6-6 6"/>', play='<path d="M8 5l11 7-11 7z"/>', up='<path d="M12 20V5M6 11l6-6 6 6"/>',
)
def ic(n): return f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{P[n]}</svg>'
def icons(s): return re.sub(r'\{i:(\w+)\}', lambda m: ic(m[1]), s)   # 글 속 {i:이름} → 아이콘
ROOMS = [('origami', '종이접기'), ('coloring', '컬러링'), ('sudoku', '스도쿠'), ('maze', '미로찾기'), ('spot', '틀린 그림 찾기'), ('hidden', '숨은 그림 찾기'), ('board', '판 놀이')]
FOOT = ('<footer class="hjfoot"><p>만든 사람: 초등교사 홍지희</p><p class="hj-contact">' +
        re.search(r'<p class="hj-contact">(.*?)</p>', rd(ROOT / '_build/origami/foot.html'), re.S)[1] + '</p></footer>')
def watch():
    s = rd(ROOT / '_build/theme/content.js'); a = s.index('/* hj-watch'); b = s.find('\n/* ', a + 10)
    w = s[a:b if b > 0 else len(s)].strip()
    assert w.endswith('();') or w.endswith('()'), 'hj-watch 조각의 끝을 찾지 못했습니다'
    return w

@functools.lru_cache(None)
def _src(): return (HERE / 'fonts/PretendardVariable.woff2').read_bytes()
def font(text, old=''):
    """쓰는 글자만 남긴 글꼴 CSS. 글꼴 도구가 없으면 있던 것을 그대로"""
    ch = ''.join(sorted({c for c in text if ord(c) > 31} | set(map(chr, range(32, 127))) | set('·×÷−→←…‘’“”')))
    tag = hashlib.md5(ch.encode()).hexdigest()[:10]
    m = re.search(r'/\*bkf:(\w+)\*/@font-face\{.*?\}', old, re.S)
    if m and m[1] == tag: return m[0]
    try:
        from fontTools import subset
        import brotli  # noqa: F401
    except ImportError:
        return m[0] if m else ''
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'tnum', 'ccmp']; o.notdef_outline = True; o.name_IDs = [1, 2]
    f = subset.load_font(io.BytesIO(_src()), o); f['head'].modified = 3800000000; f.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in ch]); s.subset(f)
    b = io.BytesIO(); subset.save_font(f, b, o)
    return f'/*bkf:{tag}*/@font-face{{font-family:BK;font-weight:45 920;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'

def bare(t):
    """로고·지킴이 조각을 뺀 글(다시 만들 것이 있는지 견줄 때)"""
    return re.sub(r'<!--hj-(logo|keep|wide)-->.*?<!--/hj-\1-->', '', t, flags=re.S)

def page(out, *, room, title, desc, css, body, js, how, grade=0, switch=None, play=True, extra=''):
    """switch: [(주소, 이름, 지금?)] — 없으면 여섯 방. grade가 있으면 학년 탭"""
    out = pathlib.Path(out); old = out.read_text(encoding='utf-8') if out.exists() else ''
    name = dict(ROOMS)[room]
    links = ''.join(f'<a href="../{r}/index.html"' + (' aria-current="page"' if r == room else '') + f' data-main="1">{n}</a>' for r, n in ROOMS)
    if switch: links = ''.join(f'<a href="{u}"' + (' aria-current="page"' if on else '') + f'>{n}</a>' for u, n, on in switch); name = next(n for _, n, on in switch if on)
    gr = ('<i class="bk-pick-only" aria-hidden="true"></i><nav class="bk-gr bk-pick-only" aria-label="학년">' + ''.join(f'<a href="g{g}.html"' + (' aria-current="page"' if g == grade else '') + f'>{g}학년</a>' for g in range(1, 7)) + '</nav>') if grade else ''
    pl = (f'<button type="button" class="bk-play-only" id="bkBack">{ic("grid")}<span class="bk-hide">고르기</span></button><button type="button" class="bk-play-only" id="bkPrev" aria-label="앞 번호">{ic("prev")}</button>'
          f'<span class="bk-now bk-play-only"><span id="bkNo"></span><small id="bkLv"></small></span><button type="button" class="bk-play-only" id="bkNext" aria-label="뒤 번호">{ic("next")}</button>') if play else ''
    up = 'index.html' if switch else '../index.html'
    top = (f'<header class="bk-top"><a href="{up}" aria-label="{"판 놀이 목록" if switch else "쉬는 시간"}으로"' + ('' if switch else ' data-main="1"') + f'>{ic("back")}<span class="bk-hide">{"판 놀이" if switch else "쉬는 시간"}</span></a><i aria-hidden="true"></i>'
           f'<details class="bk-pop bk-sw"><summary>{name}{ic("down")}</summary><div>{links}</div></details>{gr}{'<i class="bk-play-only" aria-hidden="true"></i>' if pl else ''}{pl}<span class="bk-sp"></span>'
           f'<span class="bk-time bk-play-only" id="bkTime"></span><details class="bk-pop rt bk-how"><summary>{ic("help")}<span class="bk-hide">이렇게 해요</span></summary><div>{how}</div></details>'
           f'<button type="button" id="bkFull">{ic("full")}<span class="bk-hide">전체 화면</span></button></header>')
    body, js, top = icons(body), icons(js), icons(top)
    f = font(re.sub(r'data:[^"\')]+', '', title + body + js + top + FOOT), old)
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{title} · 쉬는 시간 · 초등교사 홍지희</title>\n'
         f'<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n<style>{f}\n{rd(HERE / "base.css")}\n{css}</style></head><body data-v="pick" data-room="{room}">\n{top}\n<main>\n{body}\n</main>\n{FOOT}{extra}\n'
         f'<script>{rd(HERE / "base.js")}\n{js}</script>\n<script>{watch()}</script>\n</body></html>\n')
    if bare(old) == s: return False
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s, encoding='utf-8'); return True
