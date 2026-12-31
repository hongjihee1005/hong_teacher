#!/usr/bin/env python3
"""기타 › 수학게임 › 생활 속 수학 (2026-10-07, 2026-12-27 다시 짬 — 하루가 흐르는 길 · 진짜 종이 · 그림 풀이)

    python3 -B _build/lifemath/build.py [check]     # project/lifemath/ shop·change·recipe·time·allow·day.html + 메뉴

그림과 그림 풀이 art.js(메뉴도 함께 씀), 문제 acts.js, 진행 life.js, 모양 room.css, 메뉴 menu.py·home.css·home.js. check.js가 22,500문제의 채점과 풀이를 점검.
day.html(하루 이어서)은 다섯 곳을 두 문제씩. 자체 화면(hj-notheme). 저장 hj-life-lv(단계).
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/lifemath/*.html.
"""
import sys, json, base64, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/lifemath'
sys.dont_write_bytecode = True
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
TEN = '열 문제예요. 처음에 맞히면 점수가 되고, 한 번 틀리면 그림으로 다시 생각해 봐요.'
TOOLS = [('shop', '장보기', '추천 2~4학년', '영수증의 빈칸에 모두 얼마인지와 거스름돈을 써요.', ['물건마다 값 × 개수를 구해 더하고, 낸 돈에서 빼요.'], ['교실 시장 놀이 전에 연습으로 하기', '광고지를 오려 우리 반 장바구니 만들기']),
 ('change', '거스름돈', '추천 2~3학년', '돈을 놓아 거스름돈을 만들어 건네요.', ['돈을 누르면 쟁반에 놓이고, 쟁반의 돈을 누르면 빠져요.', '도전에서는 가장 적은 개수로 주어야 맞아요.'], ['짝과 가게 주인, 손님 역할 놀이 하기']),
 ('recipe', '요리', '추천 5~6학년', '사람 수가 바뀌면 재료가 얼마나 필요한지 구해요.', ['몇 인분씩 묶으면 똑같이 나누어지는지 먼저 찾아요.'], ['실과 요리 실습 전에 모둠 인원수에 맞게 재료 계산하기']),
 ('time', '시간', '추천 3학년', '시작한 시각, 걸린 시간, 끝난 시각을 구해요.', ['오후 2시는 2로 써도, 14로 써도 맞아요.'], ['우리 반 시간표에서 쉬는 시간이 모두 몇 분인지 구하기']),
 ('allow', '용돈 기입장', '추천 3~5학년', '들어온 돈은 더하고 쓴 돈은 빼서 남은 돈을 써요.', ['아래 단추로 빈 용돈 기입장을 인쇄해 직접 써 보세요.'], ['일주일 동안 쓰고 가장 많이 쓴 곳 찾기', '저금 목표를 세우고 몇 주가 걸릴지 구하기']),
 ('day', '하루 이어서', '추천 3~6학년', '가게부터 내 방까지, 다섯 곳에서 두 문제씩 풀어요.', ['장보기, 거스름돈, 요리, 시간, 용돈 기입장 차례로 이어져요.'], ['수학 시간 마무리로 모두 함께 하루 보내기'])]

def face(name, f):
    return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
SHEET = '<div id="pr"><div class="lp"><div class="lh"><b>나의 용돈 기입장</b><span>이름 ______________</span></div><table><tr><th style="width:14%">날짜</th><th>내용</th><th style="width:17%">들어온 돈</th><th style="width:17%">쓴 돈</th><th style="width:17%">남은 돈</th></tr><tr><td></td><td>처음 가진 돈</td><td></td><td></td><td></td></tr>' + ('<tr>' + '<td></td>' * 5 + '</tr>') * 18 + '</table><p class="lf">생활 속 수학 · 초등교사 홍지희</p></div></div>'
def build(t, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    k, name, rec, desc, how, ideas = t; li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'
    pt = '<button type="button" id="pt">빈 용돈 기입장 인쇄</button>' if k == 'allow' else ''
    body = kit.icons(f'''<h1 class="bk-sr">{name}</h1><header class="tb"><div><a href="index.html">{{i:back}}처음</a><span id="pl"></span></div><div id="lv" role="group" aria-label="단계"></div><div class="rr"><span class="sc0"><span id="kk"></span><b id="ss"></b></span><details class="bk-pop bk-how"><summary aria-label="이렇게 해요">{{i:help}}</summary><div><p><b>이렇게 해요</b> {rec}</p>{li([TEN] + how)}<p><b>수업에서</b></p>{li(ideas)}{pt}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></div></header>
{'<ol id="dy" aria-label="하루"></ol>' if k == 'day' else ''}<div class="rm"><section id="pw" aria-label="문제"><div id="pp" class="pp"></div></section><section class="sd"><h2 id="qq" aria-live="polite"></h2><div id="ms" class="ms" aria-live="polite"></div><div id="pd" class="pd"></div></section></div><section id="en" hidden aria-label="결과"></section>''')
    js = f'window.LID={json.dumps(k)};\n' + rd('art.js') + rd('acts.js') + rd('life.js')
    if bk is None: return body + js + SHEET
    out = OUT / f'{k}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{name} · 생활 속 수학 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{desc}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{face("lF", "su-h")}\n{bs("base.css")}\n{rd("room.css")}</style></head><body data-v="play" data-a="{"shop" if k == "day" else k}">\n<main>\n{body}\n</main>\n{SHEET if k == "allow" else ""}\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    r = subprocess.run(['node', str(HERE / 'check.js')], capture_output=True, text=True)
    if r.returncode: sys.exit('생활 속 수학 점검 실패:\n' + r.stdout + r.stderr)
    print(r.stdout.strip())
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'shop.html'; bk = kit.font(''.join(build(t) for t in TOOLS) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'생활 속 수학 {sum(build(t, bk) for t in TOOLS)}쪽 다시 만듦 (모두 {len(TOOLS)}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
