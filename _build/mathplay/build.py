#!/usr/bin/env python3
"""기타 › 수학게임 › 교실 수학 놀이 (2026-10-07, 2026-12-27 다시 짬 — 한 교실: 책상 위 깔판과 칠판 앞 추첨 통)

    python3 -B _build/mathplay/build.py [check]     # project/mathplay/ 놀이 일곱 쪽 + 메뉴

문제와 인쇄물 sheets.js, 그림 art.js(메뉴도 함께 씀), 화면 놀이 games.js, 공통 진행 play.js, 모양 room.css(인쇄물 print.css), 메뉴 menu.py·home.css·home.js. check.js가 문제와 짝을 점검.
도형 그림은 그림 수학 사전의 figs.js·dict.css(.fd-). 자체 화면(hj-notheme). 저장 hj-play-lv(단계)·hj-play-set(고른 것), 놀이 기록은 남기지 않음.
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/mathplay/*.html.
"""
import sys, json, base64, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/mathplay'; MD = ROOT / '_build/mathdict'
sys.dont_write_bytecode = True
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
PR = '종이를 누르면 크게 보고 인쇄할 수 있어요. 화면에서 바로 해도 돼요.'
GAMES = [('bingo', '수학 빙고', '추천 1~4학년, 반 전체', '통을 돌려 문제를 뽑고 답에 동그라미를 쳐요.', ['학생마다 다르게 섞인 빙고판을 인쇄해요. 한 쪽에 두 판이에요.', '통을 돌려 나온 문제를 풀고, 답이 판에 있으면 동그라미를 쳐요.', '종이 없이 두 모둠이 칠판의 판을 눌러 겨루어도 돼요.'], ['빙고를 외친 학생은 동그라미 한 수의 문제를 다시 말해 확인하기', '3 × 3 판으로 짧게 여러 판, 5 × 5 판으로 길게 한 판']),
 ('bignum', '가장 큰 수 만들기', '추천 2~4학년, 반 전체', '숫자를 뽑을 때마다 자리를 정해 가장 큰 수를 만들어요.', ['놀이판을 인쇄해 나누어 주고, 통에서 나온 숫자를 바로 빈칸 하나에 써요.', '한 번 쓴 숫자는 바꿀 수 없어요. 0부터 9까지 한 번씩만 나와요.', '칠판의 칸을 누르면 화면에서도 놓을 수 있어요.'], ['9가 먼저 나오면 어디에 쓸지 이야기하기', '다섯·여섯 자리로 큰 수 읽기 연습(4학년)']),
 ('fracwar', '분수 카드 대결', '추천 3~5학년, 둘이서', '카드를 한 장씩 뒤집어 더 큰 분수를 찾아요.', [PR, '함께 뒤집고 더 큰 분수를 먼저 찾아 눌러요. 그 색의 카드가 두 장을 가져가요.', '크기가 같으면 전쟁! 다음 카드까지 모두 걸려요.'], ['막대 그림 없는 카드로 하면 통분과 크기 비교 연습이 돼요(5학년)']),
 ('area', '넓이 땅따먹기', '추천 3~5학년, 둘이서', '주사위 두 눈으로 직사각형을 그려 땅을 차지해요.', [PR, '주사위를 굴려 나온 두 눈을 가로와 세로로 하는 직사각형을 놓아요. 돌려도 돼요.', '놓을 곳을 누르고 넓이를 구하면 내 땅이 돼요.'], ['끝난 뒤 남은 빈칸의 넓이도 세어 보기', '3학년은 칸을 세어 곱셈 확인, 5학년은 넓이 단위(cm²)와 잇기']),
 ('race', '주사위 경주판', '추천 1~3학년, 2~4명', '주사위 두 개의 합이나 곱을 맞히고 앞으로 가요.', [PR, '두 수의 합(곱, 차)을 맞히면 큰 눈의 수만큼 앞으로 가요.', '색칠된 칸에 멈추면 칸에 쓰인 대로 해요.'], ['곱은 곱셈구구 복습에, 차는 받아내림 없는 뺄셈 연습에']),
 ('pairs', '짝 맞추기 카드', '추천 1~5학년, 2~4명', '카드를 두 장씩 뒤집어 짝을 찾아요.', [PR, '두 장을 뒤집어 짝이면 가져가고 한 번 더 해요.', '화면에서는 여덟 짝, 종이에는 여덟에서 열두 짝이 들어 있어요.'], ['처음에는 카드를 펼쳐 놓고 짝 찾기, 익숙해지면 뒤집어 기억력 놀이로']),
 ('domino', '도미노', '추천 2~6학년, 2~4명', '그림과 이름, 식과 답을 이어 한 바퀴를 만들어요.', [PR, '깜빡이는 끝과 짝이 되는 조각을 골라 이어요.', '열두 조각을 다 이으면 처음과 끝도 짝이 돼요.'], ['다 이은 도미노를 사진으로 찍어 모둠끼리 견주기', '도형 도미노 뒤에 그 도형의 특징을 한 가지씩 써 보기'])]
WALL = ('bingo', 'bignum')

def face(name, f):
    return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
def build(t, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    k, name, rec, desc, how, ideas = t; w = k in WALL; li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'
    top = f'''<header class="tb"><div><a href="index.html">{{i:back}}처음</a><h1>{name}</h1></div><div id="lv" role="group" aria-label="단계"></div><div class="rr"><span id="de"></span><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div><p><b>이렇게 해요</b> {rec}</p>{li(how)}<p><b>수업에서</b></p>{li(ideas)}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></div></header>'''
    body = kit.icons(top + (f'<div id="fg" aria-hidden="true"></div><div class="bdw"><section id="gm" class="gm"></section><div id="dw"><button type="button" id="dr"><svg viewBox="-110 -106 220 218" aria-hidden="true"></svg><span id="dl"></span></button><div id="dc" aria-live="polite"></div></div></div><div class="wd"><button type="button" class="pb" data-pr>{"빙고판" if k == "bingo" else "놀이판"} 인쇄</button><div id="op"></div><div id="tn"></div></div>' if w else
        '<div class="mt"><div class="pr"><button type="button" id="pp" class="pp" data-pr aria-label="인쇄할 종이 크게 보기"></button><svg id="sc" viewBox="-170 -100 310 200" aria-hidden="true"></svg><button type="button" class="pb" data-pr>인쇄하기</button></div><section id="gm" class="gm"></section></div><div class="wd"><div id="op"></div><div id="tn" aria-live="polite"></div></div>') + '<div id="bg" hidden></div><div id="en" hidden></div>')
    fig = (MD / 'figs.js').read_text(encoding='utf-8') if k == 'domino' else ''
    js = f'window.PID={json.dumps(k)};\n' + fig + rd('sheets.js') + rd('art.js') + rd('games.js') + rd('play.js')
    if bk is None: return body + js
    fd = '\n'.join(l for l in (MD / 'dict.css').read_text(encoding='utf-8').splitlines() if l.startswith('.fd-')) if k == 'domino' else ''
    out = OUT / f'{k}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{name} · 교실 수학 놀이 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{face("pF", "su-h")}\n{bs("base.css")}\n{fd}\n{rd("room.css")}\n{rd("print.css")}</style></head><body data-v="play">\n<main{" class=wall" if w else ""}>\n{body}\n</main>\n<div id="cpSheet"></div>\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    if r.returncode: sys.exit('교실 수학 놀이 점검 실패:\n' + r.stdout + r.stderr)
    print(r.stdout.strip())
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'bingo.html'; bk = kit.font(''.join(build(t) for t in GAMES) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'교실 수학 놀이 {sum(build(t, bk) for t in GAMES)}쪽 다시 만듦 (모두 {len(GAMES)}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
