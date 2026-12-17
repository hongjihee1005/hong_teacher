#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 교구실 페이지 만들기 (2026-10-07)

    python3 _build/mathtools/build.py          # project/mathtools/<교구>.html (먼저 점검)
    python3 _build/mathtools/build.py check    # 점검만

교구 목록은 tools.py, 공통 틀 page.html·page.css·shell.js, 교구마다 tools/<id>.js(window.TOOL(host, api))·tools/<id>.css.
메뉴 project/mathtools/index.html은 손으로 고치는 메뉴(apply_theme.py). 고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py.
"""
import re, sys, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
OUT = ROOT / 'project' / 'mathtools'
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE))
from tools import TOOLS

def check():
    bad, ids = [], set()
    for t in TOOLS:
        if t['id'] in ids: bad.append(f"{t['id']}: 겹침")
        ids.add(t['id'])
        for k in ('title', 'ico', 'acc', 'desc', 'rec', 'how', 'ideas'):
            if not t.get(k): bad.append(f"{t['id']}: {k} 빔")
        js = HERE / 'tools' / f"{t['id']}.js"
        if not js.exists() or 'window.TOOL = function' not in js.read_text(encoding='utf-8'): bad.append(f"{t['id']}: tools/{t['id']}.js 없음")
        if not (HERE / 'tools' / f"{t['id']}.css").exists(): bad.append(f"{t['id']}: css 없음")
    return bad

MAIN = 'https://hongjihee1005.github.io/hong_teacher/project/mathtools/'
def video(t):
    """설명 영상(있는 교구만, 2026-12-17). 수학 사이트(html만 복사)에서는 media/가 없으니 자료실 주소로 한 번 더 찾음(포스터도)."""
    v = t.get('video')
    if not v: return ''
    return (f'<section class="tl-vid"><h2>🎬 영상으로 보기: {v["title"]}</h2>'
            f'<video controls preload="none" playsinline width="1280" height="720" poster="{v["poster"]}">'
            f'<source src="{v["src"]}" type="video/mp4"><source src="{MAIN}{v["src"]}" type="video/mp4"></video>'
            f'<script>(function(v){{var i=new Image();i.onerror=function(){{v.poster="{MAIN}{v["poster"]}"}};i.src=v.getAttribute("poster")}})(document.currentScript.previousElementSibling)</script>'
            f'<p class="tl-vidcap">{v["cap"]}</p></section>\n')

AREAS = [('수와 연산', ['base10', 'fracbar', 'numline']), ('도형과 측정', ['geoboard', 'pattern', 'angle', 'clock']), ('자료와 가능성', ['dice'])]
def pick(t):
    """다른 교구 고르기(2026-12-17 선생님: 메뉴가 너무 나열됨) — 8개를 늘어놓지 않고 메뉴(index)와 같은 영역 3묶음으로 접어 둠."""
    by = {x['id']: x for x in TOOLS}
    left = [x['id'] for x in TOOLS if not any(x['id'] in ids for _, ids in AREAS)]
    areas = AREAS + ([('그 밖의 교구', left)] if left else [])
    g = ''.join('<div class="tl-pickg"><b>' + nm + '</b>' + ''.join(
        f'<a href="{i}.html"' + (' aria-current="page"' if i == t['id'] else '') + f'>{by[i]["title"]}</a>' for i in ids if i in by) + '</div>' for nm, ids in areas)
    return ('<details class="tl-pick"><summary>다른 교구</summary><nav class="tl-pickp" aria-label="다른 교구">' + g
            + '<a class="tl-pickall" href="index.html">교구 메뉴 모두 보기</a></nav></details>'
            '<script>(function(d){document.addEventListener("click",function(e){if(d.open&&!d.contains(e.target))d.open=false});'
            'document.addEventListener("keydown",function(e){if(e.key==="Escape"&&d.open){d.open=false;d.querySelector("summary").focus()}})})(document.currentScript.previousElementSibling)</script>')

def build(t):
    rd = lambda f: f.read_text(encoding='utf-8')
    gnav = pick(t)
    rep = {'TITLE': t['title'], 'DESC': t['desc'], 'ICO': t['ico'], 'REC': t['rec'], 'GNAV': gnav,
           'HOW': '<ul>' + ''.join(f'<li>{x}</li>' for x in t['how']) + '</ul>', 'IDEAS': ''.join(f'<li>{x}</li>' for x in t['ideas']),
           'DATA': json.dumps({'id': t['id']}), 'TOOL': rd(HERE / 'tools' / f"{t['id']}.js"), 'SHELL': rd(HERE / 'shell.js'),
           'CSS': rd(HERE / 'page.css').replace('{ACC}', t['acc']).replace('{TOOLCSS}', rd(HERE / 'tools' / f"{t['id']}.css") + ('\n' + rd(HERE / 'video.css') if t.get('video') else '')),
           'HEADSNIP': rd(OG / 'head_snip.html'),
           'FOOT': rd(OG / 'foot.html').replace('쉬는 시간에 친구와 함께 즐기는 종이접기 자료입니다.', '화면에서 직접 만지며 배우는 수학 교구 자료입니다.'),
           'HOMEFRAG': rd(OG / 'home.html').replace('{HOME}', '../../index.html'), 'VIDEO': video(t)}
    s = re.sub(r'\{([A-Z]+)\}', lambda m: rep.get(m.group(1), m.group(0)), rd(HERE / 'page.html'))
    out = OUT / f"{t['id']}.html"; out.parent.mkdir(parents=True, exist_ok=True)
    old = out.read_text(encoding='utf-8') if out.exists() else ''
    strip = lambda x: re.sub(r'<!--hj-c(?:theme|icons)-->.*?<!--/hj-c(?:theme|icons)-->', '', x, flags=re.S)
    if strip(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check()
    if bad: print('\n'.join(bad)); sys.exit('수학 교구실 점검 실패')
    print('수학 교구실 점검 통과')
    if sys.argv[1:] == ['check']: sys.exit(0)
    n = sum(build(t) for t in TOOLS)
    print(f'수학 교구실 {n}쪽 다시 만듦 (모두 {len(TOOLS)}가지)')
