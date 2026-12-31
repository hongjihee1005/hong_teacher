#!/usr/bin/env python3
"""기타 › 수학게임 › 어림 왕 (2026-10-07, 2026-12-27 다시 짬 — 시장·들판에서 어림하고 줄자로 답하기)

    python3 -B _build/estimate/build.py [check]     # project/estimate/ length·angle·count·time·calc.html + 메뉴

그림 art.js(메뉴도 함께 씀), 놀이마다 한 판 만들기 games.js, 열 판 진행과 줄자 est.js, 모양 room.css, 메뉴 menu.py·home.css·home.js. check.js가 다섯 놀이 × 세 단계 × 600판의 값을 점검.
자체 화면(hj-notheme). 저장 hj-est-lv(단계)·hj-est-look(시장·들판)·hj-est-best(가장 많이 모은 별).
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/estimate/*.html.
"""
import sys, json, base64, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/estimate'
sys.dont_write_bytecode = True
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
STAR = '실제와 5% 안으로 가까우면 별 셋, 15% 안이면 둘, 30% 안이면 하나예요.'
TOOLS = [('length', '길이 어림', '추천 2~4학년', '짧은 것 하나가 몇 번 들어가는지 어림해요.', [STAR], ['교실 물건이 클립 몇 개만큼인지 어림하고 재어 보기']),
 ('angle', '각도 어림', '추천 4학년', '벌어진 각이 몇 도인지 어림해요.', ['보통은 5° 안이면 별 셋, 12° 안이면 둘, 25° 안이면 하나예요. 쉬움은 7·15·30°, 도전은 3·8·15°예요.', '확인하면 각도기가 나타나요.'], ['두 팔로 30°, 60°, 90°를 만들어 보기']),
 ('count', '개수 어림', '추천 1~4학년', '잠깐 보고 모두 몇 개인지 어림해요.', ['‘보기’를 누르면 4초·3초·2초 동안만 보여요.', '왼쪽에 있는 열 개를 눈에 익혀 두세요.', STAR], ['병 속 콩의 수를 어림하고 열씩 묶어 세어 보기']),
 ('time', '시간 어림', '추천 1~3학년', '시계를 보지 않고 정한 시간이 되면 멈춰요.', ['‘시작’을 누르고 마음속으로 세다가 ‘멈춤’을 눌러요.', STAR], ['모두 눈을 감고 1분이 되었다고 생각하면 손 들기']),
 ('calc', '어림셈', '추천 3~6학년', '정확히 계산하지 않고 얼마쯤인지 어림해요.', ['수를 몇십이나 몇백으로 바꾸어 생각해요.', '정확한 답과 8% 안이면 별 셋, 20% 안이면 둘, 40% 안이면 하나예요.'], ['장보기 영수증의 합계를 먼저 어림하고 확인하기'])]

def face(name, f):
    return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
def build(t, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    k, name, rec, desc, how, ideas = t; li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'
    body = kit.icons(f'''<h1 class="bk-sr">{name}</h1><header class="tb"><div><a href="index.html">{{i:back}}처음</a></div><div id="lv" role="group" aria-label="단계"></div><div class="rr"><span class="sc0"><span id="kk"></span><b id="ss"></b></span><details class="bk-pop"><summary>장소</summary><div id="pc"></div></details><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div><p><b>이렇게 해요</b> {rec}</p>{li(['줄자를 끌어당겨 어림한 만큼 맞추고 ‘이걸로 할게요’를 눌러요. 화살표 키로도 움직여요.' if k != 'time' else '걸린 시간이 줄자로 나와요.'] + how)}<p><b>수업에서</b></p>{li(ideas)}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></div></header>
<section class="sc"><h2 id="qq" aria-live="polite"></h2><svg id="sv" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMax meet" role="img" aria-labelledby="qq"></svg><div id="hc" aria-hidden="true"></div></section>
<section class="tw" aria-label="줄자"><div class="fl" id="fM" hidden></div><div class="fl" id="fR" hidden></div><div class="tp" id="tp" role="slider" aria-label="내 어림" aria-valuemin="0" tabindex="-1"><svg id="tS" aria-hidden="true"></svg><div id="cs"></div></div></section>
<div class="ct" id="ct"></div><section id="en" hidden aria-label="결과"></section>''')
    js = f'window.EID={json.dumps(k)};\n' + rd('art.js') + rd('games.js') + rd('est.js')
    if bk is None: return body + js
    out = OUT / f'{k}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{name} · 어림 왕 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{face("eF", "su-h")}\n{bs("base.css")}\n{rd("room.css")}</style></head><body data-v="play">\n<main>\n{body}\n</main>\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    if r.returncode: sys.exit('어림 왕 점검 실패:\n' + r.stdout + r.stderr)
    print(r.stdout.strip())
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'length.html'; bk = kit.font(''.join(build(t) for t in TOOLS) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'어림 왕 {sum(build(t, bk) for t in TOOLS)}쪽 다시 만듦 (모두 {len(TOOLS)}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
