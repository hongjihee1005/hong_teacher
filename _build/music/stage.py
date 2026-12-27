#!/usr/bin/env python3
"""음악이론(common/music)·음악 감상실(common/listen)이 함께 쓰는 화면 틀(2026-12-26 재디자인). 두 build.py가 부름.
공통 덮개를 입히지 않는 자체 화면(hj-notheme). 고치면 두 방을 모두 다시 빌드하고 logo.py로 로고 조각을 넣을 것."""
import base64, html, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / '_build/break'))
import kit
kit.P['out'] = '<path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"/>'
EMO = re.compile('(?:[\U0001F000-\U0001FAFF\u2700-\u27BF\u2600-\u2604\u260E-\u2638](?:\uFE0F)?) ?')
rd = lambda p: pathlib.Path(p).read_text(encoding='utf-8')
JS = [rd(HERE / n) for n in ('engine.js', 'app.js', 'model3d.js')]
CSS = '\n'.join([rd(ROOT / '_build/break/base.css'), rd(HERE / 'page.css'), rd(HERE / 'stage.css')])

def small(texts):
    """모든 쪽 글자로 글꼴을 한 번만 줄여 둠(쪽마다 다시 줄일 때 빠르게)"""
    try:
        t = kit.font(''.join(texts) + ''.join(JS)); b = base64.b64decode(re.search(r'base64,([^)]+)\)', t)[1]); kit._src = lambda: b
    except (TypeError, AttributeError): pass

def menu(groups, cur):
    """groups = [(이름, 색, [(주소, 이름)…])]"""
    return '<div class="g">' + ''.join(f'<div style="--k:{c}"><b>{html.escape(n)}</b>' + ''.join(f'<a href="{u}"' + (' aria-current="page"' if u == cur else '') + f'>{html.escape(x)}</a>' for u, x in L) + '</div>' for n, c, L in groups) + '</div>'

def build(out, *, d, title, tail, desc, color, groups, back, src, find=None, show=False, app=None):
    old = rd(out) if out.exists() else ''; E = html.escape
    data = json.dumps(json.loads(EMO.sub('', json.dumps(d, ensure_ascii=False))), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    top = kit.icons(f'<header class="bk-top"><a href="index.html" aria-label="{back} 메뉴로">{{i:back}}<span class="bk-hide">{back}</span></a><i aria-hidden="true"></i>'
        f'<details class="bk-pop bk-sw mu-sw"><summary>{E(title)}{{i:down}}</summary><div>{menu(groups, out.name)}</div></details><span class="bk-sp"></span>'
        '<details class="bk-pop rt"><summary>{i:print}<span class="bk-hide">활동지</span></summary><div><button type="button" data-act="sheet">활동지 보기</button><br><button type="button" id="muPrint">활동지 인쇄</button><br><button type="button" id="muPrintKey">정답 인쇄</button></div></details>'
        '<button type="button" id="bkFull">{i:full}<span class="bk-hide">전체 화면</span></button></header>')
    body = kit.icons('<div id="sc" aria-live="polite"></div>\n<nav id="nv" aria-label="장면 차례"><button type="button" id="nP" aria-label="앞 장면">{i:prev}</button><div class="nl"><div class="nt"></div><div class="ng"></div></div><button type="button" id="nN">이어서{i:next}</button><span id="nNo"></span></nav>\n'
        '<section id="shv"><div class="shb"><button type="button" class="mu-b" data-act="les">{i:back}수업 화면으로</button></div><div id="muSheetView" class="mu-sheetv"></div></section>\n<div id="muOut" aria-hidden="true"></div>')
    eng, a, m3 = JS; a = kit.icons(app(a) if app else a)
    if find: a = a.replace("FIND = '소리 찾아 듣기'", f"FIND = '{find}'")
    srcp = f'<p class="mu-src">{src}</p>'
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{E(title)} · {tail} · 초등교사 홍지희</title>\n<meta name="description" content="{E(desc)}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{kit.font(re.sub("data:[^)]+", "", top + body + a + eng + m3 + data + srcp + kit.FOOT), old)}\n{CSS}\n:root{{--c:{color}}}</style></head><body data-v="les" data-k="0"{" class=show" if show else ""}>\n{top}\n<main>\n{body}\n</main>\n{kit.FOOT}\n{srcp}\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>window.MU_GLYPHS={rd(HERE / "glyphs.json").strip()};\n{eng}\nwindow.MT={data};\n{a}\n{m3}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(s, encoding='utf-8'); return True
