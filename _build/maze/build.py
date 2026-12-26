#!/usr/bin/env python3
"""쉬는 시간 › 미로찾기 학년 페이지 만들기 (2026-10-04)

    python3 _build/maze/build.py        # break/maze/g1.html ~ g6.html (+ node가 있으면 check.js로 540개 점검)

미로: maze.js(생성기 — 학년 설정 GR, 조건 RULES, 모양 MASKS, 학년별 300개 specs). 페이지 안에서 미로를 만들어 그립니다.
화면: 아래 BODY + page.css + app.js, 위 막대·글꼴·공통 도구는 _build/break/. 공통 덮개는 입히지 않습니다.
고친 뒤 루트에서 python3 _build/logo/logo.py (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import sys, shutil, subprocess, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit

GRADES = {
  1: '작은 네모 미로부터 하트와 별 모양 미로, 과일과 동물만 따라가는 조건 미로까지 있어요.',
  2: '조금 더 큰 미로와 뛰어 세기, 덧셈 조건 미로가 기다려요.',
  3: '원형 미로와 벌집 미로, 곱셈구구 순서 미로에 도전해요.',
  4: '큰 수, 소수, 배수를 따라가는 조건 미로와 여러 모양의 큰 미로예요.',
  5: '약수와 배수, 크기가 같은 분수를 찾아가는 미로와 아주 큰 미로예요.',
  6: '소수(素數), 비와 비율 조건 미로와 가장 복잡한 미로에 도전해요.',
}
HOW = '<ul><li>흰 동그라미에서 손가락이나 마우스로 길을 그려요. 방향키로도 움직여요.</li><li>지나온 칸을 누르면 거기까지 되돌아가요.</li><li>조건 미로는 조건에 맞는 칸만 밟을 수 있어요.</li><li>도착한 미로는 이 기기에 표시돼요.</li></ul>'
BODY = """<section id="mzPick"><div class="mz-hd"><div><h1>{G}학년 미로찾기</h1><p>{INTRO}</p></div><div class="bk-lv" id="mzLv" role="tablist" aria-label="단계"></div></div>
<div class="mz-kind" id="mzKind" role="group" aria-label="미로 종류"><button type="button" data-k="">모두</button><button type="button" data-k="wall">벽 미로</button><button type="button" data-k="rule">조건 미로</button></div><div class="mz-grid" id="mzList"></div></section>
<section id="mzPlay" hidden><div class="mz-stage"><div class="mz-board" id="mzBoard"></div>
<div class="mz-side"><div class="mz-t"><p class="mz-ask" id="mzAsk"></p><p id="mzSub"></p></div>
<p class="mz-msg" id="mzMsg" aria-live="polite"></p>
<div class="mz-done" id="mzDone" hidden><b>도착했어요!</b><span id="mzDoneT"></span><button type="button" class="bk-btn go" id="mzNext">이어서 가기{i:next}</button></div>
<div class="bk-tools"><button type="button" id="mzUndo">{i:undo}한 칸 되돌리기</button><button type="button" id="mzReset">{i:reset}처음부터</button><button type="button" id="mzPrint">{i:print}인쇄</button><button type="button" id="mzAns" aria-pressed="false">{i:key}정답 보기</button></div>
</div></div></section>
<div id="mzSheet" aria-hidden="true"></div>"""

def build(g):
    return kit.page(ROOT / 'break' / 'maze' / f'g{g}.html', room='maze', grade=g, title=f'{g}학년 미로찾기', desc=f'{g}학년 쉬는 시간 미로찾기 300개(쉬움·보통·도전 100개씩)',
                    css=kit.rd(HERE / 'page.css'), body=BODY.replace('{G}', str(g)).replace('{INTRO}', GRADES[g]),
                    js=kit.rd(HERE / 'maze.js').replace("if (typeof module !== 'undefined') module.exports = MZ;", '') + f'\nwindow.MZG={g};\n' + kit.rd(HERE / 'app.js'), how=HOW)

if __name__ == '__main__':
    if shutil.which('node'):
        r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
        if r.returncode: print(r.stdout[-1500:]); sys.exit('미로 점검 실패')
    print(f'미로찾기 {sum(build(g) for g in GRADES)}개 페이지 다시 만듦')
