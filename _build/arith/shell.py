"""기초연산·일일수학·일일학습이 함께 쓰는 화면 틀(2026-12-26 재디자인 '모눈 공책과 숫자판').

공통 덮개를 입히지 않는 자체 화면(<meta name="hj-notheme">). 위 막대·글꼴·꼬리말·'학생 부르기'는 _build/break/kit.py·base.css·base.js.
page.css = 문제 모양과 인쇄(예전 그대로), pad.css = 새 화면. 빌드 뒤 python3 -B _build/logo/logo.py <만든 쪽>."""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / '_build/break')); sys.path.insert(0, str(ROOT / '_build/theme'))
import kit, emfont
kit.P.update(del_='<path d="M9 6h11v12H9l-6-6z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/>', sound='<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>', cal='<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
             pad='<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 11h.1M12 11h.1M15 11h.1M9 14h.1M12 14h.1M15 14h.1M9 17h.1M12 17h.1M15 17h.1"/>')
kit.P['del'] = kit.P.pop('del_')
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')

def page(out, *, title, tail, desc, kind, acc, name, back, nav, tools, body, scripts, css='', head='', emoji=False):
    out = pathlib.Path(out); old = out.read_text(encoding='utf-8') if out.exists() else ''
    top = (f'<header class="bk-top"><a href="{back[0]}">{kit.ic("back")}<span class="bk-hide">{back[1]}</span></a><i aria-hidden="true"></i><h1 class="ap-h">{name}</h1>'
           f'<nav class="bk-gr ap-nav" id="arNav" aria-label="{nav}"></nav><span class="bk-sp"></span>{tools}<button type="button" id="bkFull">{kit.ic("full")}<span class="bk-hide">전체 화면</span></button></header>')
    top, body, scripts = map(kit.icons, (top, body, scripts))
    foot = kit.FOOT
    text = re.sub(r'data:[^"\')]+', '', title + top + body + scripts + foot)
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{title} · {tail} · 초등교사 홍지희</title>\n'
         f'<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n{head}<style>{kit.font(text, old)}\n{rd(ROOT / "_build/break/base.css")}\n{rd(HERE / "page.css").replace("{ACC}", acc)}\n{css}\n{rd(HERE / "pad.css")}</style>'
         + ((emfont.block(re.sub(r'<style>.*?</style>', '', body + scripts, flags=re.S)) or '') if emoji else '') +
         f'</head><body data-k="{kind}">\n{top}\n<main>\n{body}\n<div id="arOut" aria-hidden="true"></div>\n</main>\n{foot}\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>{scripts}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if emoji and not emfont.OK: return False   # 글꼴 도구가 없으면 있던 쪽을 그대로
    if kit.bare(old) == s: return False
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s, encoding='utf-8'); return True

def scripts(pg, extra=''):
    return f'{rd(HERE / "skills.js")}\n{extra}\nwindow.ARP={json.dumps(pg)};\n{rd(HERE / "app.js")}'

def small(texts):
    """여러 쪽의 글자로 글꼴을 한 번만 줄여 두면 쪽마다 자르는 일이 빨라짐"""
    import base64
    try:
        f = kit.font(re.sub(r'data:[^"\')]+', '', ''.join(texts) + kit.FOOT + ''.join(rd(HERE / n) for n in ('skills.js', 'app.js', 'shell.py', 'area.html', 'rank.html', 'daily.html')))); b = base64.b64decode(re.search(r'base64,([^)]+)\)', f)[1]); kit._src = lambda: b
    except (TypeError, AttributeError): pass

KPT = '<button type="button" class="ar-kpt" aria-pressed="false">{i:pad}<span class="bk-hide">숫자판</span></button>'
def pop(label, items, ico='print'):
    return f'<details class="bk-pop rt ap-pop"><summary>{{i:{ico}}}<span class="bk-hide">{label}</span></summary><div>' + ''.join(f'<button type="button" id="{i}">{t}</button>' for i, t in items) + '</div></details>'
