#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 퀴즈쇼 (2026-10-07, 2026-12-27 다시 짬 — 열기구·서랍장·가려진 그림)

    python3 -B _build/quizshow/build.py [check]     # project/quizshow/<판>.html 열 쪽 + 메뉴

문제 boards.py(분야 5 × 100~500점, 값이 있는 문제는 chk로 다시 계산). 함께 쓰는 그림 look.js, 판 quiz.js·room.css, 메뉴 menu.py·home.css·home.js.
문제 꺼내기(서랍·그림)와 점수 보기(열기구·구슬 병)는 선생님이 고름(hj-quiz-look, 메뉴와 모든 판이 함께). 가려진 그림은 속담 방의 그림(common/words/img)이고 속담 글은 _build/words/data/proverb.txt에서 읽음.
자체 화면(hj-notheme). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/quizshow/*.html.
"""
import re, sys, json, base64, pathlib
from fractions import Fraction
from urllib.parse import quote
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/quizshow'
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
from boards import BOARDS

MY = dict(id='my', title='우리 반 퀴즈 만들기', ico='✏️', acc='#1C8C7A', rec='모든 학년 · 선생님이 분야와 문제를 직접 써요',
          desc='빈 판에 분야 이름과 문제·답을 직접 써서 우리 반만의 퀴즈쇼를 열어요. 쓴 문제는 이 기기에 저장돼요.',
          cats=[(f'분야 {i + 1}', [dict(q='', a='') for _ in range(5)]) for i in range(5)])
ALL = BOARDS + [MY]
PICN = dict(low=[1, 2, 3, 6, 12, 13, 16, 17, 25, 28], mid=[1, 4, 5, 6, 7, 10, 13, 14, 15, 16, 19, 20], high=[4, 14, 15, 21, 24, 29, 30, 33, 35, 37, 42, 49, 53, 59])   # 그림만 보고 떠올릴 수 있는 속담(번호 = common/words/img/p번호)
HOW = ['분야와 점수를 골라 누르면 문제가 나와요. ‘정답 보기’를 누른 뒤 맞힌 모둠을 누르고 ‘점수 주기’.',
       '모둠마다 작은 칠판에 답을 쓰면 여러 모둠이 함께 맞힐 수 있어요.',
       '100점마다 열기구가 떠오르거나 구슬이 하나씩 쌓여요. ‘모양’에서 언제든 바꿔요.',
       '그림 판에서는 종이를 떼다가 ‘무슨 속담일까요?’에 언제든 도전해요.',
       '모둠 이름은 눌러서 바꿔요. 하던 퀴즈는 이 기기에 남아 다시 열면 이어져요.']
IDEAS = ['단원을 마치고 복습 시간에 모둠 대항으로', '학생들이 만든 문제로 ‘우리 반 문제’ 판 채우기', '두 배 칸은 어디 있는지 몰라서 끝까지 역전할 수 있어요']
lab = lambda t: t['title'].replace(' 퀴즈쇼 · ', ' ')
wall = lambda i: next((w for w in ('low', 'mid', 'high') if i.startswith(w)), 'my')

def pics(w):
    P = [x.split('|')[0] for x in (ROOT / '_build/words/data/proverb.txt').read_text(encoding='utf-8').splitlines() if x.strip() and not x.startswith('#')]
    return [[f'p{n:03}', P[n - 1].replace('/', ' ')] for n in (PICN[w] if w in PICN else PICN['mid'])]
def grain():
    s = "<svg xmlns='http://www.w3.org/2000/svg' width='420' height='300'><filter id='w' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.007 .2' numOctaves='4' seed='11' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .27 0 0 0 0 .14 0 0 0 0 .05 0 0 0 .8 -.3'/></filter><rect width='420' height='300' filter='url(#w)'/></svg>"
    return 'url("data:image/svg+xml,' + quote(s, safe=" '=:/(),.-") + '")'
def face(name, f):
    """선생님과 아이가 쓴 글도 같은 글꼴로 보이게 한글이 모두 든 글꼴을 통째로(SUIT, SIL OFL)"""
    return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
rd = lambda f: (HERE / f).read_text(encoding='utf-8')

def check():
    bad = []
    for b in BOARDS:
        if len(b['cats']) != 5: bad.append(f"{b['id']}: 분야 {len(b['cats'])}개")
        for n, qs in b['cats']:
            if len(qs) != 5: bad.append(f"{b['id']} {n}: 문제 {len(qs)}개")
            for j, q in enumerate(qs):
                where = f"{b['id']} {n} {(j + 1) * 100}점"
                if not q['q'].strip() or not q['a'].strip(): bad.append(where + ': 빈 칸')
                if q['chk'] is not None:
                    got = q['chk']()
                    if isinstance(q['v'], (int, Fraction)) and not isinstance(got, str): ok = Fraction(got) == Fraction(q['v'])
                    else: ok = got == q['v']
                    if not ok: bad.append(f'{where}: 계산 {got} ≠ {q["v"]}')
                    v = q['v']; txt = (f'{v.numerator}/{v.denominator}' if isinstance(v, Fraction) and v.denominator != 1 else str(v)) if not isinstance(v, str) else v
                    if txt not in q['a'].replace(',', ''): bad.append(f'{where}: 답 글 "{q["a"]}"에 {txt} 없음')
    return bad

def build(t, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'; w = wall(t['id'])
    board = dict(id=t['id'], title=t['title'].replace(' · ', ' '), cats=[dict(n=n, qs=[dict(q=q['q'], a=q['a']) for q in qs]) for n, qs in t['cats']])
    js = lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
    body = kit.icons(f'''<header class="tb"><div><a href="index.html">{{i:back}}처음</a></div><h1>{lab(t)}<span id="lf"></span></h1><div class="rr"><details class="bk-pop mn"><summary>모양</summary><div id="lk"></div></details><details class="bk-pop mn"><summary>문제</summary><div><button type="button" id="mE">문제 바꾸기</button><button type="button" id="mK">문제와 정답 인쇄</button><button type="button" id="mT">모둠 답판 인쇄</button></div></details><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div><p><b>이렇게 해요</b></p>{li(HOW)}<p><b>수업에서</b></p>{li(IDEAS)}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></div></header>
<div class="rm"><section class="bd" id="bd" aria-label="문제 판"><div id="fu"></div><div class="pp" id="pp" role="dialog" aria-label="문제" hidden></div></section><section class="rt" aria-label="점수"><div id="sc"></div><div id="ct"></div></section></div>''')
    ed = '<dialog class="ed" id="ed"><div class="h"><h2>문제 바꾸기</h2><button type="button" id="eR">처음 문제로 되돌리기</button></div><div id="eT"></div><div id="eB"></div><div class="f"><span></span><button type="button" class="go" id="eX">다 썼어요</button></div></dialog>'
    code = f'window.QB={js(board)};window.QP={js(pics(w))};\n' + rd('look.js') + rd('quiz.js')
    if bk is None: return body + ed + code
    out = OUT / f"{t['id']}.html"; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t["title"]} · 수학 퀴즈쇼 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{t["desc"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{face("qF", "su-h")}\n{bs("base.css")}\n{rd("room.css").replace("{GRAIN}", "var(--gr)")}\n:root{{--gr:{grain()}}}</style></head><body data-v="play" data-w="{w}">\n<main>\n{body}\n</main>\n{ed}\n<div id="pr"></div>\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{code}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = check() + [f'속담 그림 없음 {p}' for w in PICN for p, _ in pics(w) if not (ROOT / f'common/words/img/{p}.webp').exists()]
    if bad: sys.exit('수학 퀴즈쇼 점검 실패:\n' + '\n'.join(bad))
    print(f'수학 퀴즈쇼 점검 통과 (판 {len(BOARDS)}개 · 문제 {sum(len(q) for b in BOARDS for _, q in b["cats"])}개)')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'mid.html'; bk = kit.font(''.join(build(t) for t in ALL) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'수학 퀴즈쇼 {sum(build(t, bk) for t in ALL)}쪽 다시 만듦 (모두 {len(ALL)}판)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
