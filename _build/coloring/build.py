#!/usr/bin/env python3
"""쉬는 시간 › 컬러링 학년 페이지 만들기 (2026-10-04)

    python3 _build/coloring/build.py        # break/coloring/g1.html ~ g6.html

도안: specs.py(학년별 90개 설정 — 화면에서 칸 수 순서로 쉬움·보통·도전 30개씩) → designs.js(설정으로 그림을 그리는 생성기, 페이지 안에서 그림)
화면: 아래 BODY + page.css + app.js, 위 막대·글꼴·공통 도구는 _build/break/. 공통 덮개는 입히지 않습니다.
고친 뒤 루트에서 python3 _build/logo/logo.py (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.dont_write_bytecode = True
sys.path[:0] = [str(HERE), str(ROOT / '_build' / 'break')]
import specs, kit

GRADES = {
  1: (3, '큼직한 칸으로 된 쉬운 그림이에요. 좋아하는 색으로 칠해 봐요.'),
  2: (2.6, '그림 속에 작은 무늬가 생겼어요. 칸마다 다른 색을 골라 봐요.'),
  3: (1.8, '되풀이되는 무늬와 쉬운 만다라예요. 같은 모양끼리 같은 색으로 칠해 봐요.'),
  4: (1.6, '무늬가 촘촘해졌어요. 색 두세 가지를 번갈아 써 봐요.'),
  5: (1.3, '여러 겹으로 된 만다라예요. 가운데부터 바깥으로 차근차근 칠해 봐요.'),
  6: (1.1, '칸이 아주 많은 정교한 만다라예요. 천천히 완성해 봐요.'),
}   # 선 굵기, 소개
HOW = '<ul><li>색연필을 고르고 칸을 누르면 색이 칠해져요.</li><li>잘못 칠하면 되돌리기를 눌러요. 지우개로 한 칸만 지울 수도 있어요.</li><li>칠한 그림은 이 기기에 저장돼서 나중에 이어서 칠할 수 있어요.</li><li>도안을 인쇄해서 진짜 색연필로 칠해도 좋아요.</li></ul>'
BODY = """<section id="clPick"><div class="cl-hd"><div><h1>{G}학년 컬러링</h1><p>{INTRO}</p></div><div class="bk-lv" id="clLv" role="tablist" aria-label="단계"></div></div><div class="cl-list" id="clList"></div></section>
<section id="clPlay" hidden><div class="cl-stage"><div class="cl-art" id="clArt"></div>
<div class="cl-side"><div class="cl-now"><b id="clName"></b><span id="clMsg" aria-live="polite"></span></div>
<div class="cl-pal" id="clPal" role="radiogroup" aria-label="색 고르기"></div>
<div class="bk-tools"><button type="button" id="clUndo">{i:undo}되돌리기</button><button type="button" id="clClear">{i:reset}처음부터</button><button type="button" id="clSave">{i:save}그림 저장</button><button type="button" id="clPrint">{i:print}도안 인쇄</button></div>
</div></div></section>
<div id="clSheet" aria-hidden="true"></div>"""

def build(g):
    sw, intro = GRADES[g]
    data = json.dumps(dict(g=g, sw=sw, s=specs.grade(g)), ensure_ascii=False, separators=(',', ':'))
    return kit.page(ROOT / 'break' / 'coloring' / f'g{g}.html', room='coloring', grade=g, title=f'{g}학년 컬러링', desc=f'{g}학년 쉬는 시간 컬러링 도안 90개(쉬움·보통·도전)',
                    css=kit.rd(HERE / 'page.css'), body=BODY.replace('{G}', str(g)).replace('{INTRO}', intro),
                    js=kit.rd(HERE / 'designs.js') + f'\nwindow.CL={data};\n' + kit.rd(HERE / 'app.js'), how=HOW)

if __name__ == '__main__':
    print(f'컬러링 {sum(build(g) for g in GRADES)}개 페이지 다시 만듦')
