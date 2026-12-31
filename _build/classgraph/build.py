#!/usr/bin/env python3
"""기타 › 수학게임 › 우리 반 그래프 만들기 (2026-10-07, 2026-12-27 다시 짬)

    python3 -B _build/classgraph/build.py [check]     # project/classgraph/ survey·graph·news·sheet.html + 메뉴

묻기(survey) → 나타내기(graph) → 알리기(news, 신문) → 그려 보기(sheet)가 한 줄. 자료·세는 물건·그래프는 core.js를 네 화면과 메뉴가 함께 씀.
자체 화면(hj-notheme), 모양 room.css, 활동지 모양 sheet.css, 메뉴 menu.py·home.css·home.js. 저장 hj-cgraph-v1(자료)·hj-cgraph-survey·hj-cgraph-news·hj-cgraph-mk(세는 물건).
그림그래프 만들기(picto, 2026-12-28)는 이 줄과 따로인 한 화면 — 아이가 그림을 하나씩 놓아 만듦. picto.js·picto.css·그림 pic/(pic.py), 저장 hj-picto-v1.
그래프 공방(lab, 2026-12-28)도 따로인 한 화면 — 표를 쓰면 그래프로, 그래프를 끌면 표로. 셈과 그리기 lab_draw.js(GL)·화면 lab.js·lab.css·그림 pic/ + pic2/(pic2.js·pic2.py), 저장 hj-lab-v1. 점검 check_lab.js(셈)·walk_lab.js(눌러 보기).
고친 뒤 루트에서 python3 -B _build/logo/logo.py project/classgraph/*.html.
"""
import re, sys, base64, pathlib
from urllib.parse import quote
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/classgraph'
sys.dont_write_bytecode = True
rd = lambda f: (HERE / f).read_text(encoding='utf-8')
STEP = [('survey', '묻기', '우리 반 설문하기'), ('graph', '나타내기', '그래프 만들기'), ('news', '알리기', '우리 반 신문'), ('sheet', '그려 보기', '빈 그래프 활동지')]
PICTO = ('picto', '', '그림그래프 만들기'); LAB = ('lab', '', '그래프 공방'); PST = ['표 쓰기', '그림 고르기', '그림 놓기', '완성']
DESC = dict(lab='표를 쓰면 그래프로, 그래프를 끌면 표로 바뀌어요. 막대·꺾은선·그림·띠·원그래프부터 히스토그램·상자그림·산점도·함수의 그래프까지 제목과 색, 그림을 골라 꾸며요.', picto='조사한 수를 표에 쓰고 그림과 단위를 골라 그림을 하나씩 놓아 그림그래프를 만들어요.', survey='질문과 보기를 정하고 한 명씩 답하면 붙임딱지나 실내화가 하나씩 놓여요.', graph='놓은 것이 자리를 옮겨 그림그래프·막대그래프·꺾은선그래프·띠그래프·원그래프가 돼요.', news='조사한 것을 신문 한 장으로 만들어 인쇄해요.', sheet='표와 빈 막대·꺾은선·그림·띠·원그래프 칸을 인쇄해 손으로 그려요.')
HOW = dict(
 lab=(['‘표 쓰기’에서 표를 고치면 그래프가 바로 바뀌어요. 표 머리글도 눌러서 고쳐요.', '그래프의 막대나 점을 끌면 표의 수도 바뀌어요. 원그래프와 띠그래프는 경계를 끌어요.', '왼쪽 위 그래프 이름을 누르면 같은 표를 다른 그래프로 바꿀 수 있어요.', '만든 그래프는 이 기기에만 열두 개까지 남아요.'], ['‘문제 풀기’의 ‘읽고 답하기’는 지금 표로 다섯 문제가 새로 나와요. 우리 반이 조사한 표를 넣고 풀어 보기', '‘그래프 그리기’와 ‘표 채우기’를 짝끼리 번갈아 해 보기', '같은 자료를 두 그래프로 바꿔 보고 어느 쪽이 알맞은지 말하기', '예시의 수는 연습용으로 지은 것이에요.', '사분위수는 중앙값을 뺀 앞과 뒤에서 다시 가운데를 찾는 방법이에요. 교과서와 다르면 교과서를 따라요.']),
 picto=(['표를 쓰고, 그림과 그림이 나타내는 수를 고른 뒤, 줄을 눌러 그림을 놓아요.', '그림은 끌어서 놓거나 다른 줄로 옮길 수 있어요. 판 밖으로 끌면 빠져요.', '‘살펴보기’는 다시 볼 줄을 알려 줘요.', '만들던 것은 이 기기에만 남아요.'], ['같은 표를 모둠마다 다른 단위로 나타내고 견주어 보기', '표의 수를 빼고 인쇄해 친구가 그림만 보고 수를 맞히기', '어울리는 때(참고): 3학년 2학기 그림그래프']),
 survey=(['이름표나 그 위를 누르면 한 명이 놓여요.', '‘가리고 묻기’를 켜면 모두 회색으로 쌓여서 친구의 답에 끌리지 않아요. 다 모은 뒤 열어 보세요.', '답은 이 기기에만 저장돼요.'], ['열어 보기 전에 결과를 예상해 보기', '교실 바닥에서 진짜 실내화로 먼저 해 보고 화면과 견주기', '어울리는 때: 2~6학년']),
 graph=(['아래에서 그래프를 바꾸면 놓은 것이 자리를 옮겨요.', '‘수 고치기’에서 자료를 직접 쓰거나 예시를 골라요(12개까지).', '한 명씩 세는 자료가 아니면(온도 등) 막대와 선만 나와요.'], ['같은 자료를 두 그래프로 보고 무엇을 알기 좋은지 이야기하기', '수를 끄고 눈금을 읽어 맞히기', '교과서에서 주로 배우는 때(참고): 그림그래프 3학년 · 막대·꺾은선그래프 4학년 · 평균 5학년 · 띠·원그래프 6학년']),
 news=(['제목과 기사는 조사한 수로 저절로 나와요. 칸에 쓰면 바뀌어요.', '모둠의 생각을 비워 두면 종이에 손으로 쓰는 줄이 나와요.'], ['모둠마다 다른 질문을 조사해 신문을 벽에 붙이기', '제목이 결과를 바르게 말하는지 서로 확인하기']),
 sheet=(['그래프 종류와 칸 수를 골라 A4 한 장으로 인쇄해요.', '우리 반 자료를 넣으면 표가 채워져 나와요.'], ['화면 그래프와 손으로 그린 그래프가 맞는지 견주기', '눈금 한 칸의 크기를 바꾸어 그려 보기', '어울리는 때: 3~6학년']))

def floor():
    s = "<svg xmlns='http://www.w3.org/2000/svg' width='780' height='420'><filter id='w' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.012 .4' numOctaves='3' seed='8' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .42 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .5 -.18'/></filter><rect width='780' height='420' fill='#DDB683'/>"
    for j in range(7): s += f"<path d='M0 {j*60}H780" + ''.join(f"M{(i*260+j%3*90)%780} {j*60}v60" for i in range(3)) + "' stroke='#B98C55' stroke-width='2' opacity='.55' fill='none'/>"
    return 'url("data:image/svg+xml,' + quote(s + "<rect width='780' height='420' filter='url(#w)' opacity='.75'/></svg>", safe=" '=:/(),.-") + '")'
def face(name, f):
    """아이가 쓴 글도 같은 글꼴로 보이게 한글이 모두 든 글꼴을 통째로(SUIT·마루 부리·고운바탕, SIL OFL)"""
    return f'@font-face{{font-family:{name};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((ROOT / f"_build/play3d/fonts/{f}.woff2").read_bytes()).decode()}) format("woff2")}}'
mkb = '<div class="g tk" role="group" aria-label="세는 물건"><button type="button" data-mk="dot" aria-label="붙임딱지" title="붙임딱지"></button><button type="button" data-mk="shoe" aria-label="실내화" title="실내화"></button></div>'
MKJ = "document.querySelectorAll('[data-mk]').forEach(function(b){b.innerHTML='<svg viewBox=\"-23 -21 46 42\">'+CG.token(b.dataset.mk,CG.COL[b.dataset.mk==='dot'?0:1])+'</svg>'});"
BODY = dict(
 survey=f'''<h2 id="svQ"></h2><div class="sv" id="svS"><svg id="svV" role="img" aria-label="지금까지 놓은 것"><g id="svB"></g><g id="svP"></g></svg></div><div class="op" id="svO"></div>
<div class="bt">{mkb}<button type="button" id="svEd">질문 바꾸기</button><button type="button" id="svH"></button><button type="button" id="svU">하나 되돌리기</button><button type="button" id="svZ">모두 치우기</button><div class="g"><span id="svT" role="status"></span></div><button type="button" class="go" id="svG">그래프로 나타내기</button></div>
<div class="pn" id="svE" hidden><button type="button" class="x" id="svEx" aria-label="닫기">✕</button><label>질문<input id="svEq" maxlength="50"></label><label>보기(쉼표로 나누어 2~8개)<input id="svEo" maxlength="90"></label><div id="svEl"></div><div class="e"><span id="svEm"></span><button type="button" class="go" id="svEs">이 질문으로 묻기</button></div></div>''',
 graph=f'''<h2 id="gT"></h2><div class="gm"><div class="gs" id="gS"><svg id="gV" role="img" aria-labelledby="gT"><g id="gB"></g><g id="gP"></g><g id="gF"></g></svg></div><div id="gQ" role="status"></div></div>
<div class="bt">{mkb}<button type="button" id="gEd">수 고치기</button><button type="button" id="gVa" class="sw">수</button><button type="button" id="gMe" class="sw">평균 선</button><div class="g" id="gBi"><span>큰 그림 하나가</span><button type="button" data-big="10">10</button><button type="button" data-big="5">5</button><button type="button" data-big="2">2</button><a href="picto.html#class">내가 놓아 만들기</a></div><a href="lab.html#class">공방에서 꾸미기</a><button type="button" id="gPr">인쇄</button><a class="go" href="news.html">신문으로 알리기</a></div>
<div class="bt w ty"><div class="g">TYPES</div></div>
<div class="pn" id="gE" hidden><button type="button" class="x" id="gEx" aria-label="닫기">✕</button><div class="r2"><label>제목<input id="gEt" maxlength="40"></label><label>단위<input id="gEu" maxlength="6"></label></div><div id="gEr"></div><button type="button" id="gEa">항목 더하기</button><div id="gEs"></div></div>''',
 news='''<div class="nm"><div id="nS"><div id="nP"></div></div><div class="sd"><div class="ro"><label>제목<input id="nHe" maxlength="34"></label><button type="button" id="nMo">다른 제목</button></div><div><span class="lb">그래프</span><div class="g" id="nTy"></div></div><label>기사<textarea id="nOw" maxlength="200"></textarea></label><label>우리 모둠의 생각<textarea id="nTh" maxlength="150" placeholder="비워 두면 종이에 쓰는 줄이 나와요"></textarea></label><div class="two"><label>신문 이름<input id="nNa" maxlength="14" placeholder="우리 반 신문"></label><label>학년과 반<input id="nCl" maxlength="14"></label><label>기자<input id="nBy" maxlength="24"></label></div><button type="button" class="go" id="nPr">신문 인쇄하기</button></div></div>''',
 sheet='''<div class="nm"><div id="nS"><div id="nP"></div></div><div class="sd"><div><span class="lb">그래프</span><div class="g big"><button type="button" data-k="bar">막대그래프</button><button type="button" data-k="line">꺾은선그래프</button><button type="button" data-k="pic">그림그래프</button><button type="button" data-k="circle">띠·원그래프</button></div></div><button type="button" id="shD" class="chk">우리 반 자료 넣기</button><div id="shN"><span class="lb">항목 수</span><div class="g">'''+''.join(f'<button type="button" data-n="{n}">{n}</button>' for n in range(3,9))+'''</div></div><div id="shM"><span class="lb">세로 눈금 칸 수</span><div class="g">'''+''.join(f'<button type="button" data-m="{n}">{n}</button>' for n in (5,10,15,20,30))+'''</div></div><button type="button" class="go" id="shP">활동지 인쇄하기</button></div></div>''')

def picto_body():
    ex = ['3학년이 좋아하는 과일', '일주일 동안 빌린 책의 수', '마을별 나무의 수', '농장별 사과 생산량']
    cs = [('#D9544A', '빨강'), ('#E58A4A', '주황'), ('#F0C23C', '노랑'), ('#4C9A63', '초록'), ('#4B8FC4', '파랑'), ('#7D68B0', '보라'), ('#E58FAE', '분홍'), ('#8A5F3A', '갈색'), ('#26323A', '검정')]
    return ('''<section class="st" id="st0"><div class="t1"><div><label class="lb" for="pT">무엇을 조사했나요?</label><input id="pT" maxlength="24" placeholder="예: 우리 반이 좋아하는 운동"><div id="pR"></div><div class="rt"><button type="button" class="l" id="pAdd">항목 더하기</button><span id="pS"></span></div></div>
<div><span class="lb">세는 단위</span><div class="us">''' + ''.join(f'<button type="button" data-u="{u}">{u}</button>' for u in ('명', '개', '권', '그루', '마리', '상자')) + '''</div><input id="pU" maxlength="4" placeholder="다른 단위 쓰기" aria-label="다른 단위 쓰기"><span class="lb">자료가 없으면</span><button type="button" class="l" id="pCl">우리 반 설문 자료 넣기</button>''' + ''.join(f'<button type="button" class="l" data-ex="{i}">{x}</button>' for i, x in enumerate(ex)) + '''</div></div><div class="ft"><p class="ms no" id="pM1" role="status"></p><button type="button" class="go" id="pGo1">그림 고르기</button></div></section>
<section class="st" id="st1" hidden><div class="t2"><div><h2>어떤 그림으로 나타낼까요?</h2><div id="pG"></div></div><div><h2>그림 하나는 얼마일까요?</h2><div id="pN"></div></div></div><div class="ft"><p class="ms" id="pM2" role="status"></p><button type="button" class="go" id="pGo2">그림 놓기</button></div></section>
<section class="st" id="st2" hidden><h2 id="pH"></h2><div class="t3"><div id="pB" role="group" aria-label="놓을 그림"></div><div id="pBd"><svg id="pV" role="group" aria-label="그림그래프"></svg></div></div><div class="ft"><button type="button" class="q" id="pUn">되돌리기</button><button type="button" class="q" id="pZ">모두 치우기</button><p class="ms" id="pM3" role="status"></p><button type="button" class="go" id="pGo3">살펴보기</button></div><img id="pGh" alt="" hidden></section>
<section class="st" id="st3" hidden><div class="nm"><div id="pPw"><div id="pP"></div></div><div class="sd"><label>가장 많은 것과 가장 적은 것은?<textarea id="pf1" maxlength="60"></textarea></label><label>또 알게 된 점<textarea id="pf2" maxlength="60"></textarea></label><label>만든 사람<input id="pnm" maxlength="16"></label><div class="g"><button type="button" class="sw" id="pTb">표도 넣기</button><button type="button" class="sw" id="pNo">수도 쓰기</button></div><p class="ms" id="pM4" role="status"></p><div class="g"><button type="button" id="pPn">그림으로 저장</button><button type="button" id="pNew">새로 만들기</button></div><button type="button" class="go" id="pPr">인쇄하기</button></div></div></section>
<dialog id="pD" aria-label="내 그림 그리기"><h2>내 그림 그리기</h2><canvas id="pC" width="400" height="400"></canvas><div class="cs">''' + ''.join(f'<button type="button" data-pc="{c}" style="--c:{c}" aria-label="{n}" aria-pressed="{"true" if not i else "false"}"></button>' for i, (c, n) in enumerate(cs)) + '''<button type="button" data-pc="x" aria-pressed="false">지우개</button></div><p id="pDm" role="status"></p><div class="ft"><button type="button" class="q" id="pDx">닫기</button><button type="button" class="q" id="pDu">되돌리기</button><button type="button" class="go" id="pDk">이 그림 쓰기</button></div></dialog>''')
BODY['picto'] = picto_body()
def lab_body():
    cs = [('#D9544A', '빨강'), ('#E58A4A', '주황'), ('#F0C23C', '노랑'), ('#4C9A63', '초록'), ('#4B8FC4', '파랑'), ('#7D68B0', '보라'), ('#E58FAE', '분홍'), ('#8A5F3A', '갈색'), ('#26323A', '검정')]
    return ('''<section id="gal"><div id="gSc" role="group" aria-label="무엇을 고를까요"></div><div class="grs" id="g-el"></div><div id="g-mi" hidden></div><div class="grs" id="g-my" hidden></div></section>
<section id="stu" hidden><div class="mm"><div class="pan"><div class="tabs t3" id="lMd" role="group" aria-label="문제 고르기" hidden><button type="button" data-md="ask">읽고 답하기</button><button type="button" data-md="draw">그래프 그리기</button><button type="button" data-md="read">표 채우기</button></div><div id="lT"></div><div id="rS" hidden><div class="tabs" role="tablist" aria-label="꾸미기">''' + ''.join(f'<button type="button" role="tab" data-tab="{a}">{b}</button>' for a, b in (('col', '색'), ('pic', '그림'), ('shp', '모양'), ('bg', '바탕'))) + '''</div><div id="lSb"></div></div></div>
<div class="stg"><div id="gG"><svg id="gV" role="group" aria-label="그래프"></svg></div><div class="bb"><p class="ms" id="lM" role="status"></p><button type="button" class="go" id="lCk" hidden>살펴보기</button></div></div></div></section>
<dialog class="dl" id="dT" aria-label="다른 그래프로 바꾸기"><h2>내 표를 어떤 그래프로 그릴까요?</h2><div class="grs" id="tL"></div><div class="ft"><button type="button" class="q" data-x="dT">닫기</button></div></dialog>
<dialog class="dl" id="dP" aria-label="엑셀 표 붙여 넣기"><h2>엑셀 표 붙여 넣기</h2><p>엑셀이나 한글에서 표를 골라 복사한 뒤 아래에 붙여 넣어요. 첫 칸은 이름, 다음 칸은 수예요.</p><textarea id="pTx" aria-label="붙여 넣을 표"></textarea><p id="pMs" role="status"></p><div class="ft"><button type="button" class="q" data-x="dP">닫기</button><button type="button" class="go" id="pOk">표에 넣기</button></div></dialog>
<dialog class="dl" id="dS" aria-label="저장하고 인쇄하기"><div><div id="sPw"><div id="sP"></div></div><div class="sd"><h2>저장하고 인쇄하기</h2><button type="button" class="ck" data-pp="pfT">표도 넣기</button><button type="button" class="ck" data-pp="pfK">알게 된 점 쓰는 칸 넣기</button><label>만든 사람<input id="pfN" maxlength="24"></label><label>알게 된 점<textarea id="pfM" maxlength="120" placeholder="비워 두면 손으로 쓰는 줄이 나와요"></textarea></label><button type="button" class="go" id="sPr">인쇄하기</button><button type="button" class="l" id="sPn">그림 파일로 저장</button><button type="button" class="l" id="sCp">그림 복사</button><button type="button" class="l" id="sTb">표 복사</button><p id="sMs" role="status"></p><button type="button" class="q" data-x="dS" style="margin-top:auto">닫기</button></div></div></dialog>
<dialog class="dl" id="dC" aria-label="내 그림 그리기"><h2>내 그림 그리기</h2><canvas id="cC" width="400" height="400"></canvas><div class="cl">''' + ''.join(f'<button type="button" data-pc="{c}" style="--c:{c}" aria-label="{n}" aria-pressed="{"true" if not i else "false"}"></button>' for i, (c, n) in enumerate(cs)) + '''<button type="button" data-pc="x" aria-pressed="false">지우개</button></div><p id="cMs" role="status"></p><div class="ft"><button type="button" class="q" data-x="dC">닫기</button><button type="button" class="q" id="cUn">되돌리기</button><button type="button" class="go" id="cOk">이 그림 쓰기</button></div></dialog>''')
BODY['lab'] = lab_body()
def imgs(more=0): return 'var IMG={' + ','.join(f'"{p.stem}":"data:image/webp;base64,{base64.b64encode(p.read_bytes()).decode()}"' for p in sorted(list((HERE / 'pic').glob('*.webp')) + (list((HERE / 'pic2').glob('*.webp')) if more else []))) + '};\n'

def build(k, bk=None):
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    li = lambda L: '<ul>' + ''.join(f'<li>{x}</li>' for x in L) + '</ul>'; t = {a: (b, c) for a, b, c in STEP + [PICTO, LAB]}[k]
    core = rd('core.js'); types = re.findall(r"\['(\w+)', '([^']+)'\]", core[core.index('var TYPES'):core.index('function ink')])
    head = kit.icons('<header class="tb"><a href="index.html">{i:back}처음</a><nav class="fl" aria-label="우리 반 그래프 차례">' + ''.join(f'<a href="{a}.html"{" aria-current=page" if a == k else ""}>{b}</a>' for a, b, c in STEP) + f'</nav><span class="rr"><details class="bk-pop bk-how"><summary aria-label="이렇게 써요">{{i:help}}</summary><div><p><b>이렇게 써요</b></p>{li(HOW[k][0])}<p><b>수업에서</b></p>{li(HOW[k][1])}</div></details><button type="button" id="bkFull" aria-label="전체 화면">{{i:full}}</button></span></header>')
    if k == 'picto': head = re.sub(r'<nav class="fl".*?</nav>', '<nav class="fl" aria-label="만드는 차례">' + ''.join(f'<button type="button" data-go="{i}">{x}</button>' for i, x in enumerate(PST)) + '</nav>', head, flags=re.S)
    if k == 'lab':
        head = re.sub(r'<nav class="fl".*?</nav>', '<nav class="fl" id="lVw" aria-label="하는 일" hidden>' + ''.join(f'<button type="button" data-vw="{a}">{b}</button>' for a, b in (('tb', '표 쓰기'), ('dc', '꾸미기'), ('qz', '문제 풀기'))) + '</nav>', head, flags=re.S)
        head = re.sub(r'<a href="index.html">(.*?)처음</a>', r'<a href="index.html" id="lHm">\1처음</a><button type="button" id="lBk" hidden aria-label="그래프 고르기로">\1</button><button type="button" id="lTy" hidden aria-label="다른 그래프로 바꾸기" aria-haspopup="dialog"><b></b></button>', head, count=1, flags=re.S)
        head = head.replace('</button></span></header>', '</button></span><button type="button" id="lUn" hidden>되돌리기</button><button type="button" class="go" id="lSv" hidden>저장하고 인쇄하기</button></header>')
    body = f'<h1 class="bk-sr">{t[1]}</h1>' + head + BODY[k].replace('TYPES', ''.join(f'<button type="button" data-ty="{a}">{b}</button>' for a, b in types))
    js = core + (MKJ if k in ('survey', 'graph') else '') + (imgs(k == 'lab') if k in ('picto', 'lab') and bk is not None else '') + (rd('lab_draw.js') + rd('lab_ask.js') if k == 'lab' else '') + rd(f'{k}.js')
    if bk is None: return body + js
    out = OUT / f'{k}.html'; old = out.read_text(encoding='utf-8') if out.exists() else ''; bs = lambda f: (ROOT / '_build/break' / f).read_text(encoding='utf-8')
    css = rd('room.css').replace('{FLOOR}', floor() if k == 'survey' else '').replace('{SHEET}', rd('sheet.css') if k == 'sheet' else '') + (rd(f'{k}.css') if k in ('picto', 'lab') else '')
    fs = face('cgF', 'su-h') + (face('cgN', 'sr-eb') + face('cgT', 'gb-r') if k == 'news' else '') + (face('cgB', 'su-b') if k in ('picto', 'lab') else '') + (face('cgR', 'sr-eb') + face('cgP', 'bf') + face('cgD', 'dg') + face('cgS', 'sm') if k == 'lab' else '')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{t[1]} · 우리 반 그래프 · 수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{DESC[k]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{bk}\n{fs}\n{bs("base.css")}\n{css}</style></head><body data-v="play" data-pg="{k}">\n<main>\n{body}\n</main>\n<div id="pr"></div>\n{kit.FOOT}\n<script>{bs("base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    bad = [k for k, *_ in STEP + [PICTO, LAB] if not (HERE / f'{k}.js').exists() or k not in HOW]
    if bad: sys.exit('우리 반 그래프 점검 실패: ' + ', '.join(bad))
    print('우리 반 그래프 점검 통과')
    if sys.argv[1:] == ['check']: sys.exit(0)
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    f = OUT / 'survey.html'; bk = kit.font(''.join(build(k) for k, *_ in STEP + [PICTO, LAB]) + kit.FOOT, f.read_text(encoding='utf-8') if f.exists() else '')
    print(f'우리 반 그래프 {sum(build(k, bk) for k, *_ in STEP + [PICTO, LAB])}쪽 다시 만듦 (모두 {len(STEP) + 2}쪽)')
    sys.path.insert(0, str(HERE)); import menu; menu.main()
