#!/usr/bin/env python3
"""기타 › 수학게임 › 수학 보드게임 (2026-10-08, 2026-12-27 다시 짬 — 위에서 본 농장: 꽃밭·사과 상자·울타리)

    python3 -B _build/mathboard/build.py [check]     # project/mathboard/ 놀이 세 쪽 + 메뉴

규칙과 인공지능 <놀이>_engine.js(예전 그대로), 그림 art.js(메뉴도 함께 씀)·<놀이>_view.js(window.VIEW), 진행 farm.js, 모양 room.css, 메뉴 menu.py·home.css·home.js, 점검 check.js.
자체 화면(hj-notheme). 기록 hj-board-v1(판 놀이와 같은 열쇠, product·fifteen·dots). 고친 뒤 루트에서 python3 -B _build/logo/logo.py project/mathboard/*.html.
"""
import sys, json, base64, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/mathboard'
sys.dont_write_bytecode = True
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
NM = ['새싹', '떡잎', '꽃봉오리', '꽃', '열매', '나무', '숲', '산', '하늘', '별']
def lv(infos, ts, opt=None, draw_from=99):
    return [dict(name=NM[i], info=x, t=ts[i], **({'opt': opt(i + 1)} if opt else {}), **({'drawOk': True} if i + 1 >= draw_from else {})) for i, x in enumerate(infos)]
FAC = ['컴퓨터를 이기면 다음 단계의 밭에 싹이 터요.', '첫 수를 놓은 다음부터 내 차례마다 시간이 흘러요. 시간이 다 되면 그 판은 져요.']
GAMES = [
 dict(id='product', title='곱셈 꽃밭', make='makeProduct', seed=11, pad=12, trees=[[20, 470, 1.2], [1545, 120, 1], [1560, 800, 1.1], [430, 30, .7]], rec='추천 2~4학년, 곱셈구구와 약수',
      desc='물뿌리개를 옮겨 두 수의 곱 밭에 꽃을 심고, 네 칸을 한 줄로 이어요.',
      levels=lv(['아무 밭에나 심어요', '이기는 밭은 꼭 심어요', '내가 이기려는 밭을 막아요', '두 수 앞을 봐요', '세 수 앞을 봐요', '네 수 앞을 봐요', '다섯 수 앞을 봐요', '여섯 수 앞을 봐요', '일곱 수 앞을 봐요', '가장 멀리 내다봐요'], [30] * 3 + [25] * 3 + [20] * 4),
      how=['물뿌리개 두 개가 가리키는 수를 곱한 밭에 내 꽃이 피어요.', '차례마다 물뿌리개를 하나만 옮겨요. 맨 처음에는 은색 물뿌리개만 놓아요.', '노란 테두리 밭을 바로 눌러도 되고, 물뿌리개와 수를 차례로 눌러도 돼요.', '가로, 세로, 대각선으로 꽃 네 칸을 먼저 이으면 이겨요.'],
      ideas=['24에 심으려면 물뿌리개를 어디로 옮길지, 24의 약수 짝(3 × 8, 4 × 6) 찾기', '내가 옮긴 자리 때문에 상대가 심게 되는 밭도 생각하기']),
 dict(id='fifteen', title='사과 열다섯', make='makeFifteen', seed=23, pad=8, trees=[[10, 500, 1.1], [1530, 90, 1.1], [410, 20, .7], [1570, 840, .9]], rec='추천 2~4학년, 세 수의 합과 마방진',
      desc='사과 상자를 번갈아 가져와 세 상자의 사과를 꼭 15개로 만들어요.',
      levels=lv(['아무 상자나 가져가요', '15가 되는 상자는 꼭 가져가요', '내 15를 가끔 막아요', '내 15를 꼭 막아요', '끝까지 따지지만 실수가 많아요', '실수가 줄어요', '실수가 더 줄어요', '거의 실수하지 않아요', '아주 가끔만 실수해요', '실수하지 않아요'], [20] * 6 + [15] * 4, draw_from=7),
      how=['사과 상자를 번갈아 하나씩 가져와요.', '내 상자 가운데 세 상자의 사과가 꼭 15개이면 이겨요.', '눈금 아래의 수를 누르면 그 상자의 사과를 눈금에 쌓거나 내려 볼 수 있어요. 몇 개가 더 필요한지 보여요.', '7단계부터는 비기기만 해도 통과예요.'],
      ideas=['합이 15가 되는 세 수 묶음 여덟 가지를 모두 찾아보기', '끝난 뒤 상자가 옮겨 간 자리를 보고, 왜 세 개 잇기와 같은 놀이인지 설명해 보기']),
 dict(id='dots', title='울타리 목장', make='makeDots', seed=37, pad=6, trees=[[10, 490, 1.2], [1540, 110, 1.1], [410, 25, .7], [1560, 830, 1]], rec='추천 2~6학년, 넓이 세기와 전략',
      desc='말뚝 사이에 울타리를 쳐요. 네 번째 울타리를 친 사람이 양을 데려와요.',
      levels=lv(['아무 데나 울타리를 쳐요', '양은 꼭 데려가요', '세 번째 울타리를 가끔 피해요', '세 번째 울타리를 꼭 피해요', '줄 수밖에 없으면 가장 적게 줘요', '목장이 4 × 4로 넓어져요', '끝 11개를 끝까지 따져요', '끝 14개를 끝까지 따져요', '끝 16개를 끝까지 따져요', '가장 강한 단계예요'], [30] * 5 + [25] * 3 + [20] * 2, opt=lambda n: {'n': 3 if n <= 5 else 4}),
      how=['말뚝 두 개 사이를 눌러 울타리를 하나씩 쳐요.', '한 칸의 네 번째 울타리를 치면 내 양이 들어오고, 한 번 더 해요.', '세 번째 울타리를 치면 상대가 그 칸을 가져가요. 끝에는 조금 주고 더 많이 데려오는 방법도 있어요.', '울타리를 다 치면 양이 많은 쪽이 이겨요.'],
      ideas=['끝났을 때 두 쪽의 양을 더하면 목장의 칸 수와 같은지 확인하기', '세 번째 울타리를 피하기만 하면 끝에 어떻게 되는지 이야기하기'])]

def face(name, f):
    return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
def build(t, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'
    body = kit.icons(f'''<header class="tb"><div><a href="index.html">{{i:back}}처음</a><h1>{t['title']}</h1></div><div id="md" role="group" aria-label="누구와 할까요"><button type="button" data-m="ai">컴퓨터와</button><button type="button" data-m="two">친구와</button></div><div class="rr"><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div><p><b>이렇게 해요</b> {t['rec']}</p>{li(t['how'] + FAC)}<p><b>수업에서</b></p>{li(t['ideas'])}<button type="button" data-a="open">선생님: 모든 단계 열기</button></div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></div></header>
<div class="fm"><div id="ld"></div><section class="lf"><h2 id="tn"></h2><div id="fx"></div><p id="ms" aria-live="polite"></p><div id="nx"></div><div id="sc"></div></section><div class="md"><svg id="bd" role="group" aria-label="{t['title']} 놀이판"></svg></div><section class="rt"><svg class="ph" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M3 -2C13 20 -2 38 4 60S11 86 3 102H97C88 82 103 62 95 40S90 14 97 -2Z" fill="#CDB07A"/><path d="M6 -2C16 20 1 38 7 60S14 86 6 102H94C85 82 100 62 92 40S87 14 94 -2Z" fill="#E6D2A4"/></svg><div id="tm"></div><div id="op"></div><div id="ct"></div></section><div id="pt" aria-hidden="true"></div></div>''')
    eng = rd(t['id'] + '_engine.js'); q = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/')
    js = f"window.FD={q({k: t[k] for k in ('id', 'make', 'levels', 'seed', 'trees', 'pad')})};\n{eng}\nwindow.ENG_SRC={q(eng)};\n" + rd('art.js') + rd(t['id'] + '_view.js') + rd('farm.js')
    if bk is None: return body + js
    out = OUT / f"{t['id']}.html"; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t["title"]} · 수학 보드게임 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{t["desc"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{face("bF", "su-h")}\n{bs("base.css")}\n{rd("room.css")}</style></head><body data-v="play">\n<main>\n{body}\n</main>\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    if r.returncode: sys.exit('수학 보드게임 점검 실패:\n' + r.stdout + r.stderr)
    print(r.stdout.strip())
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'product.html'; bk = kit.font(''.join(build(t) for t in GAMES) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'수학 보드게임 {sum(build(t, bk) for t in GAMES)}쪽 다시 만듦 (모두 {len(GAMES)}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
