#!/usr/bin/env python3
"""쉬는 시간 › 숨은 그림 찾기 학년 페이지 만들기 (2026-12-31 다시 엶)

    python3 _build/hidden/build.py        # break/hidden/g1.html ~ g6.html

그림·정답 자리: art.py가 만든 break/hidden/art/*.webp 와 data.json. 화면: 아래 BODY + page.css + app.js, 위 막대·글꼴·공통 도구는 _build/break/.
학년마다 그림은 같고(장면 8 × 쉬움 8가지·도전 12가지), 1~3학년은 쉬움, 4~6학년은 도전이 먼저 열림. 기록은 학년마다 따로.
"""
import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit

INTRO = {1: '물건 8가지가 큼직하게 숨어 있어요. 옷 주름과 구름 속도 살펴봐요.', 2: '쉬움에는 8가지, 도전에는 12가지가 숨어 있어요.', 3: '쉬움을 다 찾았으면 도전으로 넘어가 봐요.',
         4: '도전에는 12가지가 더 작게 숨어 있어요.', 5: '나뭇잎 결과 돌 틈까지 꼼꼼히 들여다봐요.', 6: '힌트 없이 12가지를 모두 찾아봐요.'}
HOW = '<ul><li>옆에 있는 물건이 그림 속 어디에 숨었는지 찾아 눌러요.</li><li>색과 무늬가 둘레와 비슷해요. 모양의 테두리를 따라가 봐요.</li><li>작아서 안 보이면 크게 보기를 누르고 그림을 밀어 가며 봐요.</li><li>막히면 힌트를 눌러요. 노란 동그라미 안에 물건이 하나 있어요.</li><li>인쇄를 누르면 활동지가, 정답을 보이는 동안 누르면 정답지가 나와요.</li></ul>'
BODY = """<section id="hdPick"><div class="hd-hd"><div><h1>{G}학년 숨은 그림 찾기</h1><p>{INTRO}</p></div><div class="bk-lv" id="hdLv" role="tablist" aria-label="단계"></div></div><div class="hd-grid" id="hdList"></div></section>
<section id="hdPlay" hidden><div class="hd-stage">
<div class="hd-book"><div class="hd-win" id="hdWin"><div class="hd-pic" id="hdPic"><img id="hdImg" alt="" draggable="false"><svg id="hdMarks" viewBox="0 0 1456 1088" aria-hidden="true"></svg></div></div></div>
<div class="hd-side"><div class="hd-top"><h2 id="hdAsk"></h2><b id="hdCnt" aria-live="polite"></b></div><ul class="hd-box" id="hdBox" aria-label="찾을 물건"></ul>
<div class="hd-say"><p class="hd-msg" id="hdMsg" aria-live="polite"></p><div class="hd-done" id="hdDone" hidden><b>모두 찾았어요!</b><span id="hdDoneT"></span><button type="button" class="bk-btn go" id="hdNext">다음 그림{i:next}</button></div></div>
<div class="bk-tools"><button type="button" id="hdZoom" aria-pressed="false">{i:zoom}크게 보기</button><button type="button" id="hdHint">{i:hint}힌트</button><button type="button" id="hdReset">{i:reset}처음부터</button><button type="button" id="hdPrint">{i:print}인쇄</button><button type="button" id="hdAns" aria-pressed="false">{i:key}정답 보기</button></div></div>
</div></section>
<div id="hdSheet" aria-hidden="true"></div>"""

def build(g):
    return kit.page(ROOT / 'break' / 'hidden' / f'g{g}.html', room='hidden', grade=g, title=f'{g}학년 숨은 그림 찾기', desc=f'{g}학년 쉬는 시간 숨은 그림 찾기. 여덟 장면에서 숨은 물건 8가지와 12가지를 찾아요.',
                    css=kit.rd(HERE / 'page.css'), body=BODY.replace('{G}', str(g)).replace('{INTRO}', INTRO[g]),
                    js=f'window.HDG={g};window.HDD={kit.rd(HERE / "data.json")};\n' + kit.rd(HERE / 'app.js'), how=HOW)

if __name__ == '__main__':
    print(f'숨은 그림 찾기 {sum(build(g) for g in INTRO)}개 페이지 다시 만듦')
