#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 교구실 만들기 (2026-10-07, 2026-12-26 다시 짬)

    python3 _build/mathtools/build.py [check]     # project/mathtools/<교구>.html 여덟 + 메뉴

교구 목록·쓰는 법 tools.py, 수업 장면 scenes.py, 교구 그림 art.js(메뉴와 함께 씀), 화면 틀 room.js·room.css, 교구마다 tools/<id>.js(window.TOOL). 자체 화면(hj-notheme).
**page.css·shell.js는 이 방이 아니라 다른 수학 방들(우리 반 그래프·어림 왕 …)이 읽음 — 지우지 말 것.**
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/mathtools/*.html.
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'project' / 'mathtools'
MAIN = 'https://hongjihee1005.github.io/hong_teacher/project/mathtools/'
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE))
from tools import TOOLS
from scenes import SC
SKIN = {'base10': ('#EFE6D2', '#A8660F'), 'fracbar': ('#F6E3DA', '#B0402B'), 'numline': ('#F3EBD3', '#A85A17'), 'geoboard': ('#E3EDE4', '#35704A'), 'pattern': ('#E2EAF3', '#2C5E93'), 'angle': ('#EAE5F3', '#5B3F8C'), 'clock': ('#E1ECF4', '#2C6497'), 'dice': ('#E3EEEB', '#20756A')}   # 책상 색, 글자·단추 색
ORDER = ['base10', 'fracbar', 'numline', 'geoboard', 'pattern', 'angle', 'clock', 'dice']
GR = {'base10': '1~3학년', 'fracbar': '3~6학년', 'numline': '1~6학년', 'geoboard': '3~6학년', 'pattern': '1~6학년', 'angle': '3~4학년', 'clock': '1~3학년', 'dice': '2~6학년'}
T = {t['id']: t for t in TOOLS}

def fnt(name, text, old='', f='su-h'):
    """글꼴(SUIT, SIL OFL)에서 쓰는 글자만 남긴 CSS. 같은 글자면 예전 쪽(old)에 든 것을 그대로 씀(만들기가 느려서)"""
    import io, base64, hashlib
    text = ''.join(sorted(set(text))); tag = hashlib.md5((f + text).encode()).hexdigest()[:10]
    m = re.search(r'/\*mtf:' + tag + r'\*/@font-face\{.*?\}', old, re.S)
    if m: return m[0]
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; t = subset.load_font(str(ROOT / f'_build/play3d/fonts/{f}.woff2'), o); t['head'].modified = 3800000000; t.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=text); s.subset(t); b = io.BytesIO(); t.flavor = 'woff2'; t.save(b)
    return f'/*mtf:{tag}*/@font-face{{font-family:{name};font-weight:900;font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format("woff2")}}'
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
hangul = lambda s: ''.join(re.findall('[가-힣]', s))

def check():
    bad = [t for t in ORDER if not (HERE / 'tools' / f'{t}.js').exists()]
    for k, L in SC.items():
        if k not in T: bad.append(k)
        for n, g, q in L:
            if not g or not q or any(not x[0] for x in q): bad.append(n)
    return bad

def build(t, bk=None, f9=''):
    """bk가 없으면 화면에 쓰는 글만 돌려줌(글꼴은 여덟 쪽이 같은 것을 한 번만 만들어 씀)"""
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    i = t['id']; li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'; v = t.get('video')
    how = f'<p><b>이렇게 써요</b></p>{li(t["how"])}<p><b>수업에서</b> ({t["rec"].replace("어울리는 때: ", "")})</p>{li(t["ideas"])}'
    body = kit.icons(f'<header class="tb"><a href="index.html">{{i:back}}책상</a><h1>{t["title"]}</h1><nav class="ot" aria-label="다른 교구">' + ''.join(f'<a href="{k}.html" aria-label="{T[k]["title"]}" title="{T[k]["title"]}" data-ic="{k}"{" aria-current=page" if k == i else ""}></a>' for k in ORDER) + '</nav><span class="rr">'
        + ('<button type="button" data-v="1">{i:play}영상</button>' if v else '') + f'<details class="bk-pop bk-how"><summary aria-label="이렇게 써요">{{i:help}}</summary><div>{how}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></span></header>'
        f'<div class="sg" id="mtS"><svg id="mtV" role="img" aria-label="{t["title"]}"></svg><p class="mg" id="mtM" role="status" hidden></p></div><div class="ct" id="mtC" role="group" aria-label="교구 조절"></div><section class="qs" id="mtQ" aria-label="수업 장면"></section>')
    if v: body += f'<dialog id="mtMov"><video controls preload="none" playsinline width="1280" height="720" src="{v["src"]}" data-m="{MAIN}{v["src"]}"></video><div><span>{v["cap"]}</span><button type="button" id="mtClose">닫기</button></div></dialog>'
    js = 'window.MTR=' + json.dumps(dict(id=i, sc=[dict(t=n, q=q) for n, g, q in SC[i]]), ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n' + rd('art.js') + rd('icons.js') + rd(f'tools/{i}.js') + rd('room.js')
    if bk is None: return body + js
    out = OUT / f'{i}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t["title"]} · 수학 교구실 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{t["desc"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{f9}\n{bs("base.css")}\n:root{{--m:{SKIN[i][0]};--d:{SKIN[i][1]};--acc:{SKIN[i][1]}}}\n{rd("room.css")}</style></head><body data-v="play">\n<main>\n{body}\n</main>\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check()
    if bad: sys.exit('수학 교구실 점검 실패: ' + ', '.join(bad))
    print(f'수학 교구실 점검 통과 (교구 {len(ORDER)}가지, 장면 {sum(map(len, SC.values()))}개)')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'base10.html'; old = f.read_text(encoding='utf-8') if f.exists() else ''; TX = ''.join(map(build, TOOLS))
    bk = kit.font(TX + kit.FOOT, old); f9 = fnt('mtF', hangul(''.join(rd(f'tools/{k}.js') for k in ORDER)) + ''.join(map(chr, range(33, 127))) + ' ·−°×÷=✕?', old)
    print(f'수학 교구실 {sum(build(t, bk, f9) for t in TOOLS)}쪽 다시 만듦 (모두 {len(TOOLS)}가지)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
