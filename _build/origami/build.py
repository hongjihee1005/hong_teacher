#!/usr/bin/env python3
"""쉬는 시간 › 종이접기 학년 페이지 만들기 (2026-10-04)

    python3 _build/origami/build.py        # break/origami/g1.html ~ g6.html

작품 그림·설명 원본: models_g1.py ~ models_g6.py (좌표는 geo.py 도구로 계산)
화면: 아래 BODY + page.css + svg.css + engine.js(그림) + app.js, 위 막대·글꼴은 _build/break/(kit.py). 공통 덮개는 입히지 않습니다.
고친 뒤 루트에서 python3 _build/logo/logo.py break/origami/g*.html (자동 보완에도 들어 있음).
여러 번 실행해도 안전합니다(같은 원본이면 같은 결과).
"""
import os, sys, json, importlib, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE))
sys.dont_write_bytecode = True
from geo import finalize, P, V, M, U, B, L, A, FLIP, SQ

sys.path.insert(0, str(ROOT / '_build' / 'break'))
import kit

# 학년: (글자 색, 바탕 색, 소개)
GRADES = {
  1: ('#C23A5E', '#FBE9EC', '반으로 접고 모서리를 딱 맞추면 금방 완성돼요. 다 접으면 얼굴을 그려 보세요.'),
  2: ('#3A8F3A', '#E9F3E0', '비스듬히 접기와 한 장씩 접기를 배워요. 그림 속 점선이 접는 선이에요.'),
  3: ('#2F6FD6', '#E1ECF8', '접었다 펴기, 뒤집기, 산 접기가 나와요. 비행기는 사람을 향해 날리지 않아요.'),
  4: ('#8150C8', '#ECE6F7', '선에 딱 맞춰 접고 가위도 써 봐요. 어려우면 친구와 함께해요.'),
  5: ('#B5560F', '#FCEBD9', '접어 모으기, 주름 접기, 입체로 세우기에 도전해요. 앞 단계를 정확히 접으면 뒤가 쉬워요.'),
  6: ('#1C7F70', '#DFF1EC', '학 기본형과 안쪽 뒤집어 접기로 새를 접어요. 종이학 전에 날개 퍼덕이는 새로 연습해 보세요.'),
}
HOW = ('<div class="og-sym" id="ogSym"></div><ul><li>그림대로 접고 ‘이어서 접기’를 눌러요. 글자판의 화살표로도 넘겨요.</li><li>아래 작은 그림을 누르면 그 단계로 가요.</li></ul>'
       '<video controls preload="none" playsinline poster="media/symbols.jpg" aria-label="접기 기호 설명 영상: 골짜기 접기, 산 접기, 접었다 펴기, 뒤집기"><source src="media/symbols.mp4" type="video/mp4"></video>')
BODY = """<section id="ogPick"><div class="og-hd"><h1>{G}학년 종이접기</h1><p>{INTRO}</p></div><div class="og-lvs" id="ogLvs"></div></section>
<section id="ogView" hidden><div class="og-stage"><div class="og-fig" id="ogFig"></div>
<div class="og-side"><div id="ogDo"><p class="og-num" id="ogNum"></p><p class="og-txt" id="ogTxt" aria-live="polite"></p>
<div class="og-nav"><button type="button" class="go" id="ogNext"></button><button type="button" id="ogPrev">이전</button></div>
<div class="og-anim"><label class="og-tg"><input type="checkbox" id="ogMove" checked>접는 모습 보기</label><button type="button" class="og-q" id="ogReplay" hidden>방금 접은 모습 다시 보기</button></div></div>
<div class="og-done" id="ogDone" hidden><h2 id="ogDoneH" tabindex="-1">다 접었어요!</h2><p>친구에게 접는 방법을 알려 줄 수 있나요?</p><p class="tip" id="ogTip"></p>
<h3>또 접어 볼까요?</h3><div class="og-o" id="ogOther"></div>
<div class="og-anim"><button type="button" class="og-q" id="ogAgain">처음부터 다시</button><button type="button" class="og-q" id="ogPrint">접는 방법 인쇄</button><button type="button" class="og-q" id="ogList">작품 모두 보기</button></div></div></div></div>
<div class="og-line" id="ogLine" role="group" aria-label="접는 차례"></div><div id="ogSheet" aria-hidden="true"></div></section>"""

def legend():
    """접기 기호 그림 4개"""
    sq = [(50, 50), (190, 50), (190, 190), (50, 190)]
    return [
      dict(n='골짜기 접기', t='점선 쪽으로 앞으로 접어요', d=[P(sq, 'c'), V((120, 50), (120, 190)), A((60, 120), (180, 120), .35)]),
      dict(n='산 접기', t='점·선 쪽으로 뒤로 접어요', d=[P(sq, 'c'), M((120, 50), (120, 190)), B((60, 120), (180, 120), .35)]),
      dict(n='접었다 펴기', t='접어서 선을 만들고 다시 펴요', d=[P(sq, 'c'), V((120, 50), (120, 190)), U((60, 120), (180, 120), .35)]),
      dict(n='뒤집기', t='종이를 뒤집어요', d=[P(sq, 'w'), FLIP]),
    ]

def build(g):
    G = GRADES[g]
    ms = list(importlib.import_module(f'models_g{g}').MODELS)
    for suf in ('b', 'c', 'd'):                     # 새 작품 묶음 models_gNb.py, gNc.py …
        if (HERE / f'models_g{g}{suf}.py').exists():
            ms += importlib.import_module(f'models_g{g}{suf}').MODELS_B
    ms = finalize(ms)
    rd = lambda n: (HERE / n).read_text(encoding='utf-8')
    js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    acc, bg, intro = G
    return kit.page(ROOT / 'break' / 'origami' / f'g{g}.html', room='origami', grade=g, title=f'{g}학년 종이접기', desc=f'{g}학년 쉬는 시간 종이접기 — ' + ', '.join(m['name'] for m in ms),
                    css=rd('page.css').replace('{ACC}', acc).replace('{BG}', bg) + rd('svg.css'), body=BODY.replace('{G}', str(g)).replace('{INTRO}', intro),
                    js=rd('engine.js') + rd('fold3d.js') + f'\nwindow.OG_MODELS={js(ms)};\nwindow.OG_LEGEND={js(legend())};\n' + rd('app.js'), how=HOW)

if __name__ == '__main__':
    n = sum(build(g) for g in GRADES)
    print(f'종이접기 {n}개 페이지 다시 만듦')
