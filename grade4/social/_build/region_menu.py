#!/usr/bin/env python3
"""사회방 '우리 지역 고르기' 쪽(grade3|4/social/region/index.html)과 사회방 카드의 차시 수. (2026-12-27 선생님 요청)
지역 고르기가 든 차시를 다 만든 HTML에서 저절로 찾으므로, 차시에 regions를 더하면 build.py 뒤에 이것만 다시 돌리면 됨. HTML 직접 고치지 말 것.
    python3 grade4/social/_build/region_menu.py [check]"""
import html, json, re, sys
from pathlib import Path
sys.dont_write_bytecode = True
R = Path(__file__).resolve().parents[3]; sys.path[:0] = [str(R / '_build/theme')]
import apply_theme as T
J = (R / 'grade4/social/_build/region.js').read_text('utf-8')
RG = json.loads(re.search(r'const RG=(\[\[.*?\]\]),MAPS', J, re.S)[1])
MAPS, MAPB = re.search(r'MAPS="([^"]*)"', J)[1], re.search(r'MAPB="([^"]*)"', J)[1]
CSS = '''<style id="rm-css">
.rm{display:grid;grid-template-columns:minmax(0,560px) minmax(0,1fr);gap:36px;align-items:start;margin-top:0}
.rm-l{position:sticky;top:76px;background:var(--paper,#fff);border-radius:14px;padding:20px 22px}
.rm-l p{margin:0 0 8px;font-size:17px}.rm-l p b{color:#C2410C}
.rm-m{position:relative;width:100%;max-width:min(540px,calc((100vh - 200px)*1.088));min-width:280px;margin:0 auto;aspect-ratio:620/570}
.rm-m svg{width:100%;height:100%;display:block;overflow:visible}
.rm-m .a{fill:#BFE0D0}.rm-m .b{fill:none;stroke:#fff;stroke-width:2.4;stroke-linejoin:round}
.rm-m text{font-size:14px;fill:#4B5465;text-anchor:middle}
html:not(#a):not(#b) body main .rm-m button{position:absolute;transform:translate(-50%,-50%);border:0;background:#1E3A5F;color:#fff;border-radius:6px;font-weight:700;font-size:13px;line-height:1;font-family:inherit;padding:6px 5px;min-width:30px;min-height:0;cursor:pointer;white-space:nowrap;box-shadow:none;margin:0}
html:not(#a):not(#b) body main .rm-m button:hover{background:#2B6FB8}
html:not(#a):not(#b) body main .rm-m button[aria-pressed="true"]{background:#C2410C}
.rm-m button:focus-visible{outline:3px solid #E8961E;outline-offset:2px}
.rm-r h2:first-child{margin-top:0!important}
html:not(#a):not(#b):not(#c):not(#d):not(#e):not(#f) body main .rm-r .grid.grid{grid-template-columns:minmax(0,1fr)!important}
html:not(#hjz):not(#hjy):not(#hjx):not(#hjw):not(#hjv) body main .rm-r .grid.hj-les>a.card{grid-template-columns:122px minmax(0,1fr) 12px!important}
@media(max-width:960px){.rm{grid-template-columns:minmax(0,1fr);gap:22px}.rm-l{position:static;padding:16px 10px}.rm-m{max-width:480px}.rm-l p{padding:0 6px}}
@media(max-width:480px){html:not(#a):not(#b) body main .rm-m button{font-size:11.5px;padding:6px 2px;min-width:26px}}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .rm-m .a{fill:#2C5546}:root:not([data-theme="light"]) .rm-m .b{stroke:#171E2A}:root:not([data-theme="light"]) .rm-m text{fill:#B9C2D0}:root:not([data-theme="light"]) .rm-l p b{color:#FF9A66}}
</style>'''
JS = '''<script id="rm-js">(function(){var K='hj-region',B=[].slice.call(document.querySelectorAll('.rm-m button')),n=document.getElementById('rmNow');
function show(){var v='';try{v=localStorage.getItem(K)||''}catch(e){}var f=null;B.forEach(function(b){var on=b.dataset.r===v;b.setAttribute('aria-pressed',on);if(on)f=b});
n.innerHTML=f?'지금 고른 지역은 <b>'+f.getAttribute('aria-label')+'</b>예요.':'지도에서 우리 지역을 눌러 보세요.'}
B.forEach(function(b){b.onclick=function(){try{localStorage.setItem(K,b.dataset.r)}catch(e){}show()}});addEventListener('storage',show);addEventListener('pageshow',show);show()})()</script>'''

def lessons(G):
    out = []
    for sem in (1, 2):
        ix = R / f'grade{G}/social/sem{sem}/index.html'
        if not ix.exists(): continue
        for h, c in re.findall(r'<a class="card" href="(u\d-l\d+\.html)"[^>]*>(.*?)</a>', ix.read_text('utf-8'), re.S):
            s = (ix.parent / h).read_text('utf-8')
            if not re.search(r'"regions"\s*:|C\.zip', s) or 'const RG=' not in s: continue
            t = html.unescape(T.clean(re.search(r'class="nm">(.*?)</span>', c, re.S)[1])); tag = re.sub('<.*?>', '', re.search(r'class="tag"[^>]*>(.*?)</span>', c, re.S)[1])
            out.append(dict(url=f'../sem{sem}/{h}', tag=tag, nm=t, act=not re.search(r'"regOpt"\s*:\s*(1|true)', s), sem=sem, book='"book"' in s))
    return out

def page(G):
    L = lessons(G); sem = sorted({x['sem'] for x in L}); f = R / f'grade{G}/social/region/index.html'
    assert L and len(sem) == 1, (G, sem)
    s = T.unchrome((R / 'grade3/social/sem2/index.html').read_text('utf-8'))
    s = re.sub(r'<!--hj-(theme-js|gidx|logo|keep)-->.*?<!--/hj-\1-->', '', s, flags=re.S)
    s = re.sub(r'<title>[^<]*</title>', f'<title>우리 지역 고르기 · {G}학년 사회</title>', s)
    a, b = s.index('<main'), s.index('<footer'); m = s[a:s.index('>', a) + 1]
    # 앞의 보이지 않는 글자(&#8288;)는 theme.js가 차시 목록에서 'N단원'을 떼지 않게 함(단원이 섞인 목록이라 있어야 함)
    grid = lambda l: '<div class="grid">\n' + ''.join(f'<a class="card" href="{x["url"]}"><span class="tag">&#8288;{x["tag"]}</span><span class="nm">{html.escape(x["nm"])}</span></a>\n' for x in l) + '</div>\n'
    body = f'''{m}
<nav class="crumb" aria-label="현재 위치"><a class="back" href="../../../index.html">🏠 초등교사 홍지희</a><a class="back" href="../../index.html">🚀 {G}학년</a><a class="back" href="../index.html">🗺️ 사회방</a><span class="cur" aria-current="page">우리 지역 고르기</span></nav>
<h1>우리 지역 고르기</h1>
<p class="sub">지역을 고르고 {sem[0]}학기 차시를 열면 그 지역 자료가 나와요.</p>
{CSS}
<div class="rm"><div class="rm-l"><p id="rmNow" aria-live="polite">지도에서 우리 지역을 눌러 보세요.</p>
<div class="rm-m"><svg viewBox="0 0 620 570" aria-hidden="true"><path class="a" d="{MAPS}"/><path class="b" d="{MAPB}"/><circle class="a" cx="604" cy="151" r="3.5"/><text x="527" y="112">울릉도</text><text x="600" y="172">독도</text></svg>
{''.join(f'<button type="button" data-r="{r[0]}" style="left:{r[3]}%;top:{r[4]}%" aria-pressed="false" aria-label="{r[2]}">{r[1]}</button>' for r in RG)}</div></div>
<div class="rm-r"><h2>활동이 우리 지역 이야기로 바뀌어요</h2>
{grid([x for x in L if x['act']])}<h2>우리 지역 누리집과 도움말이 나와요</h2>
{grid([x for x in L if not x['act']])}</div></div>
{JS}
'''
    f.parent.mkdir(exist_ok=True); f.write_text(s[:a] + body + s[b:], 'utf-8'); T.apply(f)
    print(f.relative_to(R), [x['tag'] for x in L if x['act']], [x['tag'] for x in L if not x['act']])
    return len(L)

def card(G, n):
    """사회방 카드: 없으면 놀이·활동 묶음 맨 앞에 넣고, 있으면 차시 수만 맞춤"""
    f = R / f'grade{G}/social/index.html'; s = o = f.read_text('utf-8')
    c = f'<a class="card room wide nosub" href="region/index.html"><span class="head"><span class="ico">🗺️</span><span class="nm">우리 지역 고르기</span><span class="cnt-b">차시 {n}개</span></span><span class="sum">지역을 고르면 그 지역 자료로 바뀌는 차시 모음</span></a>'
    s, k = re.subn(r'<a class="card room[^"]*" href="region/index\.html">.*?</a>', lambda m: c, s, flags=re.S)
    if not k: s = s.replace('<h2 class="sec-h">🎲 놀이·활동</h2>\n<div class="grid list">\n', '<h2 class="sec-h">🎲 놀이·활동</h2>\n<div class="grid list">\n' + c + '\n', 1); assert c in s
    if s != o: f.write_text(s, 'utf-8'); T.apply(f)

if __name__ == '__main__':
    for G in (3, 4):
        if sys.argv[1:] == ['check']: print(G, [(x['tag'], x['act']) for x in lessons(G)]); continue
        card(G, page(G))
