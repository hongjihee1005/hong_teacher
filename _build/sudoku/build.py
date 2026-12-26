#!/usr/bin/env python3
"""쉬는 시간 › 스도쿠 학년 페이지 만들기 (2026-10-04)

    python3 _build/sudoku/build.py        # break/sudoku/g1.html ~ g6.html

문제 원본: puzzles.json (gen.py가 만들고 검증한 학년별 30문제 — 답이 하나뿐, 논리로만 풀림)
화면: 아래 BODY + page.css + app.js, 위 막대·글꼴·공통 도구는 _build/break/(kit.py·base.css·base.js). 공통 덮개는 입히지 않습니다.
고친 뒤 루트에서 python3 _build/logo/logo.py (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit

GRADES = {
  1: '작은 판부터 시작해요. 1, 2, 3, 4가 겹치지 않게 넣어 봐요.',
  2: '작은 판인데 빈칸이 더 많아요. 줄을 하나씩 차례로 살펴봐요.',
  3: '6×6 판이에요. 굵은 칸은 가로 3칸, 세로 2칸이에요.',
  4: '6×6 판에 빈칸이 많아졌어요. 들어갈 수 있는 수를 메모해 봐요.',
  5: '9×9 진짜 스도쿠예요. 앞 번호일수록 주어진 수가 넉넉해요.',
  6: '빈칸이 많은 9×9 판이에요. 메모를 잘 쓰면 꼭 풀 수 있어요.',
}
HOW = """<ol><li>빈칸을 누르고 수를 골라요. 숫자 키와 방향키도 돼요.</li><li>같은 줄이나 굵은 칸에 똑같은 수가 있으면 빨간 줄이 그어져요.</li><li>수 옆의 작은 숫자는 앞으로 더 넣을 개수예요.</li><li>빈칸 하나를 골라 이미 있는 수를 지워 보세요. 남는 수가 하나뿐이면 그 수가 답이에요.</li></ol>"""
BODY = """<section id="sdPick"><div class="sd-side0"><h1>{G}학년 스도쿠</h1><p>{INTRO}</p><div class="sd-rule" id="sdRule"></div></div><div class="sd-set" id="sdList"></div></section>
<section id="sdPlay" hidden><div class="sd-stage"><div class="sd-board" id="sdBoard" role="grid" aria-label="스도쿠 판"></div>
<div class="sd-side"><div class="sd-pad" id="sdPad"></div>
<div class="sd-two"><button type="button" id="sdErase">{i:erase}지우개</button>{MEMO}</div>
<p class="sd-msg" id="sdMsg" aria-live="polite"></p>
<div class="sd-done" id="sdDone" hidden><b>다 풀었어요!</b><span id="sdDoneT"></span><button type="button" class="bk-btn go" id="sdNext">이어서 풀기{i:next}</button></div>
<div class="bk-tools"><button type="button" id="sdUndo">{i:undo}되돌리기</button><button type="button" id="sdHint">{i:hint}힌트</button><button type="button" id="sdReset">{i:reset}처음부터</button><button type="button" id="sdPrint">{i:print}인쇄</button><button type="button" id="sdAns">{i:key}정답 보기</button></div>
</div></div></section>"""

def build(g):
    d = json.loads((HERE / 'puzzles.json').read_text(encoding='utf-8'))[str(g)]
    data = json.dumps(dict(g=g, n=d['n'], bh=d['bh'], bw=d['bw'], p=d['p'], s=d['s']), separators=(',', ':'))
    memo = '<button type="button" id="sdMemo" aria-pressed="false"' + (' hidden' if d['n'] == 4 else '') + '>{i:memo}메모</button>'
    return kit.page(ROOT / 'break' / 'sudoku' / f'g{g}.html', room='sudoku', grade=g, title=f'{g}학년 스도쿠', desc=f"{g}학년 쉬는 시간 스도쿠 — {d['n']}×{d['n']} 판 30문제",
                    css=kit.rd(HERE / 'page.css'), body=BODY.replace('{G}', str(g)).replace('{INTRO}', GRADES[g]).replace('{MEMO}', memo),
                    js=f'window.SD={data};\n' + kit.rd(HERE / 'app.js'), how=HOW)

if __name__ == '__main__':
    print(f'스도쿠 {sum(build(g) for g in GRADES)}개 페이지 다시 만듦')
