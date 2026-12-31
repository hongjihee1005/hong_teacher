#!/usr/bin/env python3
"""기타 › 창의수학게임 페이지 만들기 (2026-10-07)

    python3 _build/creative/build.py          # project/creative/<게임>.html. 먼저 문제 점검(gen_*.py check)을 돌립니다.
    python3 _build/creative/build.py check    # 점검만

게임마다 쉬움·보통·도전 세 단계(학년으로 나누지 않고 추천 학년을 적음), 단계마다 문제 20개.
문제는 gen_<게임>.py가 data/<게임>.json으로 만들고(같은 씨앗이면 언제나 같은 문제), 모든 문제가 '답이 하나뿐'인지 점검합니다.
화면: 공통 틀 page.html + page.css + shell.js, 게임마다 games/<게임>.js·games/<게임>.css. 아래쪽 '만든 사람'·홈 단추 조각은 _build/origami/의 것을 같이 씁니다.
목록 project/creative/index.html의 갈래 표는 menu.py가 GAMES·CATS로 만듦(<!--cr-menu--> 사이). 그 아래 숨긴 카드(.hj-gold)는 손으로 고치고 apply_theme.py(다른 메뉴의 펼침 목록이 읽음).
고친 뒤 루트에서 python3 _build/theme/apply_content_theme.py (자동 보완 run_all.py에도 들어 있음). 여러 번 실행해도 안전합니다.
"""
import re, sys, json, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OG = ROOT / '_build' / 'origami'
sys.dont_write_bytecode = True

GAMES = [
  dict(id='magic', title='마방진', ico='✳️', acc='#C2571A',
       desc='가로·세로·대각선의 합이 모두 같아지도록 빈칸에 수를 넣는 마방진 퍼즐',
       intro='가로, 세로, 대각선에 있는 수를 더하면 모두 같은 수가 되는 신기한 네모, 마방진! 남은 수 카드를 빈칸에 알맞게 넣어 마방진을 완성해 보세요.',
       how='<ul><li>아래 <b>수 카드</b>를 하나 고르고 <b>빈칸</b>을 누르면 들어가요. 빈칸을 먼저 눌러도 돼요.</li>'
           '<li>넣은 수를 다시 누르면 카드로 돌아가요.</li>'
           '<li>오른쪽·아래의 작은 수는 그 줄의 합이에요(↘·↙는 대각선). 줄이 다 차면 <b style="color:var(--ok)">초록</b>(맞음)이나 <b style="color:var(--bad)">빨강</b>(다시 생각)으로 바뀌어요.</li>'
           '<li>💡 실마리: 3×3 마방진은 가운데 수가 아주 중요해요. 가운데를 지나는 줄이 4개나 되거든요!</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='1~9로 만드는 3×3 마방진(합 15). 몇 칸은 미리 채워져 있어요.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='2~10, 홀수, 10·20…90처럼 다른 수 묶음으로 만드는 3×3 마방진.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='1~16으로 만드는 4×4 마방진(합 34). 줄이 10개나 돼요!')]),
  dict(id='tangram', title='칠교놀이', ico='🔺', acc='#2F74E0',
       desc='칠교 조각 7개를 옮기고 돌려서 그림자 모양을 빈틈없이 채우는 칠교놀이',
       intro='큰 정사각형 하나를 잘라 만든 일곱 조각, 칠교! 조각을 옮기고 돌려서 회색 그림자 모양을 빈틈도 겹침도 없이 꼭 맞게 채워 보세요.',
       how='<ul><li>조각을 <b>끌어서</b> 그림자 위로 옮겨요. 가까운 꼭짓점에 착 붙어요.</li>'
           '<li>조각을 <b>살짝 누르면</b> 오른쪽으로 45° 돌아가요. 아래 단추로 왼쪽으로 돌리거나 <b>뒤집을</b> 수도 있어요(평행사변형은 뒤집어야 맞는 때가 있어요).</li>'
           '<li>7조각을 모두 써서 그림자를 꼭 맞게 채우면 완성! 풀이와 다른 방법으로 채워도 맞아요.</li>'
           '<li>💡 실마리: 큰 삼각형 두 개를 먼저 놓을 자리를 찾아보세요. 큰 조각이 갈 곳은 몇 군데 없거든요.</li>'
           '<li>도전 단계: 칠교 7조각으로 만들 수 있는 <b>볼록한 모양</b>(움푹 들어간 곳이 없는 모양)은 모두 13가지뿐이에요. 1942년 두 수학자(왕·슝)가 증명했어요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='1~2학년', de='그림자에 조각 선이 보여요. 1~8번은 조각 방향도 맞춰 놓았어요.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='선 없이 그림자만 보고 동물·탈것 모양을 만들어요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='칠교로 만들 수 있는 볼록한 모양 13가지(삼각형·사각형·오각형·육각형)를 모두 만들어 봐요.')]),
  dict(id='kenken', title='계산 스도쿠', ico='🧮', acc='#1F8060',
       desc='가로·세로줄마다 1~N이 한 번씩 들어가고 묶음의 계산이 맞게 수를 채우는 계산 스도쿠(켄켄) 퍼즐',
       intro='스도쿠에 계산을 더했어요! 가로줄·세로줄마다 1부터 N까지가 한 번씩 들어가고, 굵은 선으로 묶인 칸의 수는 적힌 셈을 하면 적힌 수가 되어야 해요.',
       how='<ul><li>칸을 누르고 아래 수 단추를 눌러 넣어요(키보드 숫자도 돼요).</li>'
           '<li>묶음 왼쪽 위의 <b>7+</b>는 “더하면 7”, <b>2−</b>는 “큰 수에서 작은 수를 빼면 2”, <b>12×</b>는 “곱하면 12”, <b>3÷</b>는 “큰 수를 작은 수로 나누면 3”이라는 뜻이에요. 셈이 없는 수는 그 칸의 수 그대로예요.</li>'
           '<li>같은 줄에 같은 수가 있으면 빨갛게 보여요. 묶음을 다 채우면 계산이 맞는지 초록·빨강으로 알려 줘요.</li>'
           '<li>💡 실마리: 한 칸짜리 묶음부터 채우고, 만들 수 있는 수 조합이 적은 묶음(예: 4×4에서 두 칸 3+는 1과 2뿐)을 찾아보세요. 모든 문제는 찍지 않고 풀려요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='4×4 칸에 1~4. 덧셈 묶음만 나와요.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='5×5 칸에 1~5. 덧셈과 뺄셈 묶음이 나와요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='6×6 칸에 1~6. 더하기·빼기·곱하기·나누기가 모두 나와요.')]),
  dict(id='hanoi', title='하노이 탑', ico='🗼', acc='#7B4FB0',
       desc='원판을 한 번에 하나씩, 큰 원판을 작은 원판 위에 놓지 않고 모두 목표 기둥으로 옮기는 하노이 탑 퍼즐',
       intro='세 기둥과 크기가 다른 원판들! 원판을 하나씩 옮겨서 모두 목표 기둥으로 보내 보세요. 가장 적은 횟수로 해낼 수 있을까요?',
       how='<ul><li>옮길 원판이 있는 <b>기둥을 누르면</b> 맨 위 원판이 올라가요. <b>놓을 기둥</b>을 누르면 내려놓아요(키보드 1·2·3).</li>'
           '<li>약속: 한 번에 <b>한 개</b>씩, 맨 위의 원판만 옮겨요. <b>큰 원판은 작은 원판 위에 놓을 수 없어요.</b></li>'
           '<li>화면에 <b>가장 적은 횟수</b>가 나와요. 그 횟수로 해내 보세요! 기록에는 내가 옮긴 가장 적은 횟수가 남아요.</li>'
           '<li>💡 실마리: 원판 2개는 3번, 3개는 7번, 4개는 15번… 원판이 하나 늘 때마다 가장 적은 횟수가 어떻게 바뀌는지 규칙을 찾아보세요. '
           '가장 큰 원판을 옮기려면 나머지 원판들이 모두 어디에 있어야 할까요?</li>'
           '<li>‘중간에서 시작’ 문제는 원판이 여러 기둥에 흩어져 있어요. 정답 보기를 누르면 가장 적은 횟수로 옮기는 모습을 보여 줘요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='원판 2~3개. 처음부터 시작하는 문제와 중간에서 시작하는 문제가 있어요.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='원판 4개. 가장 적은 횟수는 15번까지예요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='원판 5~6개. 6개를 처음부터 옮기면 가장 적게 해도 63번!')]),
  dict(id='nonogram', title='네모 로직', ico='🔳', acc='#C9463B',
       desc='줄 끝의 수를 보고 칸을 칠해 숨은 그림을 찾는 네모 로직(노노그램) 퍼즐',
       intro='줄 끝에 적힌 수만큼 칸을 이어서 칠하다 보면 숨은 그림이 나타나요! 수를 잘 따져서 어떤 칸을 칠하고 어떤 칸을 비울지 찾아보세요.',
       how='<ul><li>가로줄 왼쪽, 세로줄 위의 수는 그 줄에서 <b>이어서 칠한 칸 묶음의 길이</b>예요. 수가 여러 개면 그 차례대로 묶음이 있고, 묶음 사이에는 빈칸이 한 칸 이상 있어요. 예: <b>3 1</b> → ■■■□■</li>'
           '<li><b>■ 칠하기</b>로 칸을 칠하고, 칠하지 않을 게 확실한 칸은 <b>✕ X 표시</b>를 해 두면 생각하기 쉬워요. 눌러서 끌면 여러 칸이 한 번에 바뀌어요.</li>'
           '<li>줄이 수와 맞으면 그 수가 흐려져요. 모든 칸을 맞게 칠하면 그림 이름이 나와요.</li>'
           '<li>💡 실마리: 5칸 줄의 <b>5</b>나 10칸 줄의 <b>10</b>처럼 줄을 꽉 채우는 수부터 칠하세요. <b>4</b>(5칸 줄)처럼 큰 수는 왼쪽 끝에 붙여도, 오른쪽 끝에 붙여도 겹치는 칸이 있어요. 모든 문제는 찍지 않고 풀려요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='5×5 칸. 하트·집·나무 같은 쉬운 그림이 숨어 있어요.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='10×10 칸. 굵은 선으로 5칸씩 나뉘어 있어요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='15×15 칸. 동물·탈것·건물이 숨어 있어요.')]),
  dict(id='make', title='목표 수 만들기', ico='🎯', acc='#D9731A',
       desc='수 카드를 모두 한 번씩 쓰고 사칙연산으로 목표 수를 만드는 수 만들기 퍼즐(24 게임)',
       intro='수 카드와 + − × ÷ 를 이리저리 짜 맞춰 목표 수를 만들어요. 방법은 하나가 아닐 수도 있어요. 나만의 방법을 찾아보세요!',
       how='<ul><li><b>카드 하나 → 셈 → 다른 카드</b>를 차례로 누르면 두 카드가 계산 결과 한 장으로 합쳐져요.</li>'
           '<li>이렇게 합치다가 마지막에 남은 한 장이 <b>목표 수</b>면 성공! 카드는 <b>모두 한 번씩</b> 써야 해요.</li>'
           '<li>뺄셈은 큰 수에서 작은 수를 빼고, 나눗셈은 나누어떨어질 때만 할 수 있어요. 잘못 합쳤으면 ‘한 단계 되돌리기’.</li>'
           '<li>성공하면 내가 만든 방법을 괄호가 든 식 하나로 보여 줘요. 예: 8 × (5 − 2) = 24</li>'
           '<li>💡 실마리: 목표 수에 가까운 곱셈을 먼저 떠올려 보세요. 24라면 3×8, 4×6, 2×12 … 남은 카드로 그 수를 만들 수 있을까요?</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='카드 3장, 덧셈과 뺄셈으로 목표 수 만들기.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='카드 4장, + − × 로. 곱셈을 꼭 써야 만들 수 있어요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='카드 4장, + − × ÷ 모두. 24 만들기와 방법이 아주 적은 어려운 문제!')]),
  dict(id='balance', title='저울 퍼즐', ico='⚖️', acc='#1C8C7A',
       desc='수평인 양팔 저울들을 보고 모양 하나하나의 무게를 추리하는 저울 퍼즐',
       intro='저울이 모두 수평이에요! 양쪽 접시의 무게가 같다는 것을 실마리로, 동그라미·세모·네모·별 하나하나의 무게를 찾아보세요.',
       how='<ul><li>저울이 수평이면 <b>왼쪽 접시와 오른쪽 접시의 무게가 같아요.</b> 숫자가 적힌 추는 그 수만큼의 무게예요.</li>'
           '<li>아래 모양 칸을 누르고 수를 눌러 무게를 써요. 모두 쓰면 맞는지 알려 줘요(틀린 칸은 빨갛게).</li>'
           '<li>💡 실마리: 모양이 한 가지만 있는 저울부터 찾아요. 무게를 하나 알면 그 무게를 다른 저울에 넣어 보세요. '
           '양쪽에서 같은 것을 똑같이 빼도 저울은 수평이에요!</li>'
           '<li>모든 문제는 저울만 보고 무게가 딱 하나로 정해져요. 무게는 모두 자연수예요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='모양 2가지, 저울 2개. 한 저울에서 바로 무게를 알 수 있어요.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='모양 3가지, 저울 3개. 알아낸 무게를 다른 저울에 넣어 가며 풀어요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='모양 3~4가지. 모든 저울에 모양이 두 가지 이상 있어 여러 저울을 이어서 생각해야 해요.')]),
  dict(id='match', title='성냥개비 식 고치기', ico='🔥', acc='#C9463B',
       desc='틀린 성냥개비 식에서 성냥개비를 1~2개 옮겨 맞는 식으로 고치는 퍼즐',
       intro='성냥개비로 만든 식이 틀렸어요! 성냥개비를 딱 정해진 개수만큼 옮겨서 맞는 식으로 고쳐 보세요. 숫자 모양을 바꾸는 생각이 필요해요.',
       how='<ul><li>성냥개비를 <b>누르면 들리고</b>, 점선으로 된 <b>빈 자리</b>를 누르면 그리로 옮겨져요. 들린 성냥개비를 다시 누르면 내려놓아요.</li>'
           '<li>숫자는 디지털시계 숫자 모양이에요. 성냥개비 하나로 6이 0이나 9가 되기도 하고, + 가 − 가 되기도 해요. <b>=</b> 는 움직이지 않아요.</li>'
           '<li>정해진 개수만큼 옮겨서 맞는 식이 되면 성공! 아래에 ‘지금 식’이 나와요.</li>'
           '<li>💡 실마리: 성냥개비 한 개를 빼면 다른 숫자가 되는 숫자(8→0·6·9, 9→3·5, 7→1 …)와 한 개를 더하면 되는 숫자를 떠올려 보세요. 모든 문제는 답이 딱 하나예요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='한 자리 수 식, 성냥개비 1개 옮기기.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='답이 두 자리 수일 수 있는 식, 성냥개비 1개 옮기기.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='성냥개비 2개를 옮겨야 해요!')]),
  dict(id='pento', title='펜토미노 채우기', ico='🟩', acc='#3A8F3A',
       desc='정사각형 5개짜리 조각(펜토미노)을 돌리고 뒤집어 판을 빈틈없이 채우는 퍼즐',
       intro='정사각형 다섯 개를 이어 붙인 조각을 펜토미노라고 해요. 모양이 12가지나 돼요! 주어진 조각을 모두 써서 판을 빈틈도 겹침도 없이 채워 보세요.',
       how='<ul><li>조각을 <b>끌어서</b> 판에 놓으면 칸에 착 붙어요. 판 밖으로 나가거나 겹치면 붙지 않아요.</li>'
           '<li>조각을 <b>살짝 누르면</b> 90° 돌아가요. 아래 단추로 반대로 돌리거나 <b>뒤집을</b> 수 있어요(평면도형의 밀기·돌리기·뒤집기!).</li>'
           '<li>조각을 모두 놓아 판이 꽉 차면 성공. 채우는 방법이 여러 가지일 수 있고, 어떤 방법이든 맞아요.</li>'
           '<li>💡 실마리: 판의 모서리와 가장자리부터 채워요. I(일자)처럼 길거나 X(십자)처럼 들어갈 곳이 적은 조각을 먼저 놓으면 쉬워져요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='5×3 판에 3조각, 5×4 판에 4조각.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='5×5 판에 5조각, 6×5 판에 6조각.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='7×5·8×5 판에 7~8조각, 마지막은 12조각 모두로 10×6!')]),
  dict(id='nim', title='님 게임', ico='🤝', acc='#2B6FB8',
       desc='돌 무더기에서 번갈아 가져가며 마지막 돌을 가져가면 이기는 님 게임 — 컴퓨터나 친구와 대결하며 이기는 규칙 찾기',
       intro='돌을 번갈아 가져가요. 마지막 돌을 가져가는 사람이 이겨요! 컴퓨터나 친구와 겨루면서, 언제나 이기는 비밀 규칙을 찾아보세요.',
       how='<ul><li><b>🤖 컴퓨터와</b> 또는 <b>👫 친구와 둘이</b>를 골라요. 처음은 언제나 먼저 하는 사람(나 또는 ‘파랑’) 차례예요.</li>'
           '<li>가져갈 돌을 누르면 그 돌부터 줄 끝까지 골라져요. <b>가져가기</b>를 누르면 차례가 넘어가요.</li>'
           '<li>쉬움·보통은 한 줄에서 정해진 개수까지, 도전은 여러 줄 중 한 줄을 골라 몇 개든 가져가요.</li>'
           '<li>모든 판은 먼저 하는 사람이 <b>규칙대로 하면 반드시 이기는</b> 판이에요. 컴퓨터를 이기면 성공! (도전의 컴퓨터는 실수하지 않아요)</li>'
           '<li>💡 실마리: 돌이 조금 남았을 때부터 거꾸로 생각해 보세요. “내가 상대에게 몇 개를 남기면 상대가 꼭 지게 될까?”</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='돌 한 줄, 한 번에 1~2개. 컴퓨터가 가끔 실수해요.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='돌 한 줄, 한 번에 1~3개. 컴퓨터는 실수하지 않아요 — 4의 비밀을 찾아요!'),
               dict(id='hard', nm='도전', rec='5~6학년', de='돌 3~4줄, 한 줄에서 몇 개든. 2진법과 이어지는 ‘님 합’의 비밀!')]),
  dict(id='blocks', title='쌓기나무', ico='🧊', acc='#7B4FB0',
       desc='입체 그림이나 위·앞·옆에서 본 모양을 보고 3×3 판에 쌓기나무를 똑같이 쌓기 — 공간 감각과 논리',
       intro='쌓기나무를 판에 쌓아요. 입체 그림, 또는 위·앞·옆에서 본 모양만 보고 어떻게 쌓았는지 알아낼 수 있을까요?',
       how='<ul><li>오른쪽 <b>판</b>은 쌓기나무를 위에서 내려다본 모양이에요(아래쪽이 앞). 칸을 누르면 한 개씩 쌓이고, <b>➖ 빼기</b>를 고르면 한 개씩 빠져요. 한 칸에 3개까지.</li>'
           '<li>판 옆에 내가 쌓은 모습이 입체 그림으로 보여요. 쌓기나무는 바닥부터 빈틈없이 쌓아요.</li>'
           '<li><b>앞에서 본 모양</b>은 세로줄마다, <b>옆(오른쪽)에서 본 모양</b>은 가로줄마다 가장 높이 쌓은 개수만큼 보여요. 옆 모양은 왼쪽이 앞줄이에요.</li>'
           '<li>보통·도전에서는 내가 쌓은 것의 세 모양도 함께 보이고, 보기와 같으면 ✓가 붙어요.</li>'
           '<li>💡 실마리: 위에서 본 모양으로 쌓을 칸을 먼저 정하고, 앞과 옆 모양이 겹치는 칸부터 높이를 정해 보세요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='입체 그림을 보고 똑같이 쌓기(가려진 쌓기나무 없음). 모두 몇 개일까요?'),
               dict(id='normal', nm='보통', rec='4~5학년', de='위·앞·옆에서 본 모양만 보고 쌓기 — 쌓는 방법이 딱 하나인 문제'),
               dict(id='hard', nm='도전', rec='5~6학년', de='세 모양에 맞게 쌓기나무를 가장 적게 또는 가장 많이 쌓기')]),
  dict(id='water', title='물통 옮기기', ico='🪣', acc='#2B7FC0',
       desc='크기가 다른 물통으로 물을 채우고 붓고 비워서 원하는 양의 물을 만드는 들이 퍼즐',
       intro='눈금이 없는 물통만 있어요! 물을 가득 채우고, 다른 통에 붓고, 쏟아 버리면서 딱 원하는 만큼의 물을 만들어 보세요.',
       how='<ul><li>물통 아래 단추로 <b>가득 채우기</b>, <b>비우기</b>, <b>다른 통에 붓기</b>를 해요. 물통에는 눈금이 없어서 가득 채우거나 다 비우는 것만 정확히 알 수 있어요.</li>'
           '<li>붓기는 받는 통이 가득 차거나, 붓는 통이 빌 때까지 부어요.</li>'
           '<li>어느 한 통에 <b>목표만큼의 물</b>이 담기면 성공! 화면에 <b>가장 적은 횟수</b>가 나와요.</li>'
           '<li>💡 실마리: 큰 통을 채워 작은 통에 부으면 큰 통에는 (큰 통 − 작은 통)만큼 남아요. 남은 물을 잘 이용해 보세요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='물통 2개, 몇 번만 옮기면 돼요.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='물통 2개, 여러 번 붓고 비워야 해요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='수도꼭지 없이 물통 3개로 물을 나누거나, 아주 여러 번 옮겨야 해요.')]),
  dict(id='baseball', title='숫자 야구', ico='⚾', acc='#C9463B',
       desc='스트라이크·볼 힌트로 컴퓨터가 숨긴 수를 추리해 맞히는 숫자 야구 — 자릿값과 논리 추론',
       intro='컴퓨터가 서로 다른 숫자로 된 수를 숨겼어요. 수를 말하면 힌트를 줘요. 힌트를 모아 숨은 수를 가장 적은 횟수로 맞혀 보세요!',
       how='<ul><li>숫자 단추로 수를 넣고 <b>던지기</b>를 눌러요. 숫자는 서로 달라야 해요.</li>'
           '<li><b>스트라이크</b>: 숫자도 맞고 자리도 맞아요. <b>볼</b>: 숫자는 숨은 수에 있지만 자리가 달라요. <b>아웃</b>: 숫자가 하나도 없어요.</li>'
           '<li>모든 자리가 스트라이크면 성공! 던진 횟수가 기록으로 남아요(적을수록 좋아요).</li>'
           '<li>아래 <b>메모판</b>에서 숫자를 누르면 ‘없음’·‘있음’ 표시를 할 수 있어요.</li>'
           '<li>💡 실마리: 아웃이 나오면 그 숫자들은 모두 지울 수 있어요. 숫자 하나만 바꿔 던져 보면 그 숫자가 무엇을 했는지 알 수 있어요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='1~9로 된 두 자리 수를 맞혀요.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='1~9로 된 세 자리 수를 맞혀요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='0~9로 된 네 자리 수를 맞혀요(맨 앞은 0이 아니에요).')]),
  dict(id='pizza', title='분수 피자 가게', ico='🍕', acc='#D9731A',
       desc='손님 주문대로 똑같이 나눈 피자 조각을 상자에 담는 분수 퍼즐 — 분수의 뜻, 대분수, 크기가 같은 분수, 분수의 덧셈',
       intro='어서 오세요, 분수 피자 가게예요! 손님이 주문한 만큼 피자 조각을 골라 상자에 담아 주세요. 많지도 적지도 않게 딱 맞아야 해요.',
       how='<ul><li>피자 조각을 <b>누르면</b> 상자에 담기고, 상자의 조각을 누르면 다시 돌아와요.</li>'
           '<li>상자 아래에 지금 담은 양이 나와요. 주문과 <b>꼭 같은 양</b>이면 성공!</li>'
           '<li>조각 수가 가장 적은 방법도 알려 줘요. 기록은 담은 조각 수예요(적을수록 좋아요).</li>'
           '<li>💡 실마리: 피자 한 판을 몇 조각으로 똑같이 나눴는지 먼저 보세요. 4조각으로 나눈 피자의 2조각은 8조각으로 나눈 피자의 몇 조각과 같을까요?</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3학년', de='한 종류 피자로 주문(진분수·대분수)만큼 담아요.'),
               dict(id='normal', nm='보통', rec='4학년', de='조각 크기가 같은 피자 여러 판, 분모가 같은 분수의 덧셈.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='크기가 다른 조각을 섞어 담아요 — 크기가 같은 분수와 통분.')]),
  dict(id='frog', title='수직선 개구리', ico='🐸', acc='#3A8F3A',
       desc='수직선 위에서 개구리가 정해진 만큼씩 뛰어 목표 연잎에 닿게 하는 퍼즐 — 뛰어 세기, 덧셈·뺄셈 추론, 공배수',
       intro='연잎이 수직선처럼 놓인 연못이에요. 개구리가 정해진 만큼씩 폴짝폴짝! 개구리가 목표 연잎에 딱 닿도록 생각해 보세요.',
       how='<ul><li>개구리는 언제나 정해진 만큼씩 뛰어요. 단추를 누르면 한 번 뛰어요.</li>'
           '<li>쉬움: 뛰는 수 카드 중 하나를 골라 목표 연잎에 딱 닿게 해요.</li>'
           '<li>보통: 앞으로·뒤로 뛰기를 섞어 가장 적은 횟수로 목표 연잎에 닿아요.</li>'
           '<li>도전: 두 개구리가 0에서 함께 출발해요. 두 개구리가 처음으로 같이 앉는 연잎을 찾아 눌러요.</li>'
           '<li>💡 실마리: 같은 수만큼 계속 뛰면 그 수의 배수(뛰어 센 수)에만 앉아요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='뛰는 수 카드를 골라 목표 연잎에 닿기 — 뛰어 세기와 곱셈.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='앞으로·뒤로 뛰기로 가장 적게 뛰어 목표에 닿기.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='두 개구리가 처음 같이 앉는 연잎 찾기 — 공배수와 최소공배수.')]),
  dict(id='kakuro', title='덧셈 십자말', ico='➕', acc='#B4610F',
       desc='가로·세로 칸의 합이 실마리 수가 되도록 1~9를 채우는 덧셈 십자말(카쿠로) 퍼즐',
       intro='십자말풀이처럼 생긴 판에 낱말 대신 수를 넣어요! 이어진 흰 칸의 수를 모두 더하면 실마리 칸에 적힌 수가 되어야 해요.',
       how='<ul><li>칸을 누르고 수 단추(키보드 숫자)로 1~9를 넣어요.</li><li>실마리 칸의 <b>오른쪽 위 수</b>는 오른쪽으로 이어진 칸의 합, <b>왼쪽 아래 수</b>는 아래로 이어진 칸의 합이에요.</li><li>한 줄(이어진 칸) 안에는 <b>같은 수를 두 번 쓸 수 없어요.</b></li><li>💡 실마리: 두 칸으로 3을 만들려면 1과 2뿐이에요. 만들 수 있는 방법이 적은 합부터 찾아보세요. 모든 문제는 답이 하나예요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='작은 판, 두 칸짜리 합이 많아요.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='세 칸짜리 합이 나와요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='큰 판, 네 칸이 넘는 합도 나와요.')]),
  dict(id='pyramid', title='수 피라미드', ico='🧱', acc='#C9463B',
       desc='이웃한 두 칸의 합이 바로 위 칸이 되도록 빈칸을 채우는 수 피라미드 퍼즐',
       intro='벽돌로 쌓은 수 피라미드! 나란히 있는 두 벽돌의 수를 더하면 바로 위 벽돌의 수가 돼요. 빈 벽돌에 알맞은 수를 넣어 보세요.',
       how='<ul><li>빈 벽돌을 누르고 수를 써요(숫자판·키보드).</li><li>약속: <b>아래 두 벽돌의 합 = 위 벽돌</b>.</li><li>벽돌의 수는 모두 자연수(1, 2, 3 …)예요.</li><li>모든 벽돌이 맞으면 성공! 세 벽돌이 약속에 맞지 않으면 빨갛게 알려 줘요.</li><li>💡 실마리: 위 벽돌과 아래 벽돌 하나를 알면 뺄셈으로 다른 하나를 구할 수 있어요. 바로 구할 칸이 없으면 모르는 벽돌을 □로 두고 □+□처럼 생각해 보세요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='3층 피라미드, 덧셈으로 채워요(뒤쪽은 뺄셈도 조금).'),
               dict(id='normal', nm='보통', rec='3~4학년', de='4층 피라미드, 뺄셈도 필요해요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='5층 피라미드, 바로 구할 수 없는 칸을 여러 줄을 이어 생각해요.')]),
  dict(id='path', title='수 잇기 길', ico='🧭', acc='#2F74E0',
       desc='1부터 마지막 수까지 가로·세로로 이웃한 칸을 차례로 지나가도록 빈칸에 수를 채우는 퍼즐',
       intro='판 위에 1부터 마지막 수까지 한 줄로 이어지는 길이 숨어 있어요. 이웃한 수는 가로나 세로로 맞닿아 있어요. 빈칸에 알맞은 수를 넣어 길을 이어 보세요.',
       how='<ul><li>칸을 누르고 수를 넣어요. 모든 칸을 한 번씩 지나는 길이에요.</li><li>1 다음 2, 2 다음 3 … 이어진 수는 <b>가로나 세로로 이웃한 칸</b>에 있어요(대각선은 안 돼요).</li><li><b>수가 있는 칸</b>을 누른 뒤 이웃한 빈칸을 누르거나 손가락으로 끌면 이어지는 수가 저절로 들어가요.</li><li>💡 실마리: 이미 있는 두 수 사이에 칸이 몇 개 필요한지 세어 보세요. 5와 8 사이에는 6, 7 두 칸이 있어야 해요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='1~2학년', de='4×4 판, 1부터 16까지.'),
               dict(id='normal', nm='보통', rec='2~3학년', de='5×5 판, 1부터 25까지.'),
               dict(id='hard', nm='도전', rec='4~6학년', de='6×6·7×7 판, 빈칸이 많아요.')]),
  dict(id='lights', title='불 끄기', ico='💡', acc='#7B4FB0',
       desc='칸을 누르면 그 칸과 가로·세로 이웃의 불이 함께 바뀌는 판에서 모든 불을 끄는 퍼즐',
       intro='불이 켜진 판이 있어요. 칸을 누르면 그 칸과 위·아래·왼쪽·오른쪽 칸의 불이 함께 켜지고 꺼져요. 모든 불을 끌 수 있을까요?',
       how='<ul><li>칸을 누르면 그 칸과 가로·세로로 이웃한 칸이 <b>켜짐 ↔ 꺼짐</b>으로 바뀌어요.</li><li>모든 불이 꺼지면 성공! 가장 적게 누르는 횟수가 나와요.</li><li>💡 실마리: 같은 칸을 두 번 누르면 처음과 같아져요. 그러니 칸마다 누르거나 안 누르거나 둘 중 하나예요. 누르는 차례는 상관없어요!</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='3×3 판.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='4×4 판.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='5×5 판.')]),
  dict(id='slide', title='숫자 밀기', ico='🔲', acc='#1F8060',
       desc='빈칸 옆의 숫자 조각을 밀어 1부터 차례대로 맞추는 숫자 밀기 퍼즐',
       intro='조각이 뒤죽박죽 섞였어요! 빈칸 옆의 조각을 밀어서 1부터 차례대로 맞추고 빈칸을 오른쪽 아래로 보내 보세요.',
       how='<ul><li>빈칸과 이웃한 조각을 누르면 빈칸으로 밀려요(키보드 방향키도 돼요).</li><li>왼쪽 위부터 1, 2, 3 … 차례가 되고 빈칸이 오른쪽 아래에 오면 성공!</li><li>화면에 <b>가장 적은 횟수</b>가 나와요.</li><li>💡 실마리: 맨 윗줄부터 하나씩 맞추고, 맞춘 줄은 건드리지 않으면서 나머지를 맞춰요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='2×3·3×3 판, 조금만 섞였어요.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='3×3 판, 더 많이 섞였어요.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='3×3 판을 많이 섞거나 4×4 판.')]),
  dict(id='river', title='강 건너기', ico='⛵', acc='#2B7FC0',
       desc='배에 태울 수 있는 조건을 지키며 모두 강을 건너게 하는 강 건너기 논리 퍼즐',
       intro='강 건너편으로 모두 건너가야 해요! 그런데 배는 작고, 함께 두면 안 되는 짝도 있어요. 약속을 지키며 가장 적은 횟수로 건너 보세요.',
       how='<ul><li>건널 것을 눌러 배에 태우고 <b>건너기</b>를 눌러요. 배를 저을 수 있는 것이 있어야 배가 움직여요.</li><li>문제마다 약속(함께 두면 안 되는 짝, 배에 실을 수 있는 무게 등)이 위에 적혀 있어요.</li><li>약속을 어기면 무엇이 문제인지 알려 주고 그 전으로 돌아가요.</li><li>💡 실마리: 건넜던 것을 다시 데리고 돌아와도 돼요!</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='2~3학년', de='함께 두면 안 되는 짝이 있는 쉬운 문제.'),
               dict(id='normal', nm='보통', rec='3~4학년', de='배에 실을 수 있는 무게가 정해진 문제(덧셈).'),
               dict(id='hard', nm='도전', rec='5~6학년', de='조건이 여러 개 겹친 문제.')]),
  dict(id='mirror', title='거울 대칭 그림', ico='🪞', acc='#7B4FB0',
       desc='반쪽 그림을 보고 모눈에 나머지 반을 칠해 대칭인 그림을 완성하는 도형 퍼즐',
       intro='반쪽만 남은 그림이 있어요. 거울에 비춘 것처럼, 또는 돌린 것처럼 나머지 반을 모눈에 칠해 그림을 완성해 보세요.',
       how='<ul><li>모눈 칸을 눌러 칠하고, 다시 누르면 지워요. 눌러서 끌면 여러 칸을 칠해요.</li><li>굵은 선이 거울이 놓인 자리예요.</li><li>다 칠하면 저절로 맞았는지 알려 줘요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='세로 거울 하나, 작은 모눈의 좌우 뒤집기.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='가로·세로 거울, 반 바퀴 돌리기.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='선대칭·점대칭 도형 완성하기.')]),
  dict(id='net', title='전개도 접기', ico='🎲', acc='#2F74E0',
       desc='정육면체·직육면체의 전개도를 보고 접었을 때 마주 보는 면과 맞닿는 곳을 찾는 공간 퍼즐',
       intro='종이 상자를 펼친 그림, 전개도예요. 머릿속으로 접어 보고 어느 면이 마주 보는지, 어느 점과 모서리가 만나는지 찾아보세요.',
       how='<ul><li>문제에서 묻는 면·점·모서리를 전개도에서 눌러 골라요.</li><li>주사위 문제는 빈 면에 눈의 수를, 직육면체 문제는 ? 모서리의 길이를 써요.</li><li><b>접어 보기</b>를 누르면 전개도가 상자로 접히는 모습을 볼 수 있어요(정답을 고른 뒤에).</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='5학년', de='정육면체가 되는 전개도 고르기, 마주 보는 면 찾기.'),
               dict(id='normal', nm='보통', rec='5~6학년', de='만나는 점·겹치는 모서리 찾기, 주사위 눈 채우기.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='직육면체 전개도, 여러 조건을 함께 따지기.')]),
  dict(id='laser', title='빛 거울 길', ico='🔦', acc='#C9463B',
       desc='거울을 놓고 돌려 빛을 목표까지 보내는 반사 퍼즐',
       intro='손전등의 빛이 똑바로 나아가요. 거울을 알맞은 자리에 놓고 방향을 맞추어 빛을 모든 목표에 닿게 해 보세요.',
       how='<ul><li>상자에서 거울을 골라 판의 빈칸을 누르거나 끌어 놓아요. 놓인 거울을 누르면 방향이 바뀌고, 길게 누르거나 판 밖으로 끌면 빠져요.</li><li>빛은 거울에 닿으면 꺾여 나아가요. 벽에 막히면 멈추고, 켜진 전구는 지나가요.</li><li>모든 목표에 빛이 닿으면 성공이에요.</li></ul>',
       levels=[dict(id='easy', nm='쉬움', rec='3~4학년', de='거울 1~2개로 목표 하나.'),
               dict(id='normal', nm='보통', rec='4~5학년', de='거울 3~4개, 벽을 피해 가기.'),
               dict(id='hard', nm='도전', rec='5~6학년', de='목표 여러 개, 빛을 나누는 반투명 거울.')]),
]

# 메뉴 갈래(2026-12-25): menu.py와 위 막대의 '같은 갈래 게임' 줄이 같이 씀. 게임을 더하면 여기에도 넣을 것(빠지면 점검에서 멈춤)
CATS = [
  dict(id='num', nm='수와 계산', de='셈을 하며 알맞은 수를 찾아요.', games='magic make pyramid kakuro kenken match pizza frog'.split()),
  dict(id='logic', nm='논리와 추리', de='실마리를 모아 하나뿐인 답을 찾아요.', games='path balance baseball nonogram'.split()),
  dict(id='shape', nm='도형과 공간', de='모양을 옮기고 돌리고 접어요.', games='tangram pento blocks mirror laser net'.split()),
  dict(id='plan', nm='전략과 차례', de='몇 수 앞을 내다보며 풀어요.', games='hanoi water river slide nim lights'.split()),
]
assert sorted(x for c in CATS for x in c['games']) == sorted(g['id'] for g in GAMES), '창의수학게임: CATS에 빠졌거나 두 번 든 게임이 있음'

def sel():   # CR_ONLY=water,frog 처럼 몇 게임만 점검·빌드
    import os
    only = [x for x in os.environ.get('CR_ONLY', '').split(',') if x]
    return [g for g in GAMES if not only or g['id'] in only]

def check():   # 게임마다 따로 도는 검산이라 함께 돌림
    from concurrent.futures import ThreadPoolExecutor
    import os
    run = lambda g: subprocess.run([sys.executable, str(HERE / f"gen_{g['id']}.py"), 'check'], capture_output=True, text=True)
    with ThreadPoolExecutor(max(2, os.cpu_count() or 2)) as ex: R = list(ex.map(run, sel()))
    for r in R: print((r.stdout + r.stderr).strip()[-2000:])
    return all(r.returncode == 0 for r in R)

# 넓은 화면에서 판을 왼쪽에 크게, 숫자판·단추를 판 오른쪽에 두는 게임: 판 선택자, 판 아래 마지막 자식 번호(#crHost의 자식 차례)
SIDE = dict(kenken=('.kk-grid', 4), kakuro=('.kr-grid', 5), path=('.ph-wrap', 4), nonogram=('.ng-wrap', 4), balance=('.bl-scales', 5), mirror=('.mr-view', 4),
            lights=('.lt-board', 4), water=('.wj-row', 6), tangram=('.tg-board', 4), pento=('.pt-board', 4), pyramid=('.py-pyr', 4), magic=('.mg3-wrap', 4))
def side(i):
    if i not in SIDE: return ''
    b, k = SIDE[i]; H = '.cr-host:has(' + b + ')'; full = i in ('nonogram', 'tangram', 'pento')
    return ('\n@media (min-width:1000px){' + H + '{display:grid;grid-template-columns:' + ('minmax(0,1fr) 230px' if full else 'auto minmax(200px,360px)') + ';justify-content:center;column-gap:48px;row-gap:16px;'
            'grid-template-rows:auto 1fr repeat(' + str(k - 2) + ',auto) 1fr;justify-items:center}' + H + '>*{grid-column:2}' + H + '>p:first-child{grid-column:1/-1}' + H + '>:nth-child(2){align-self:end}'
            + ''.join(f'{H}>:nth-child({n}){{grid-row:{n}}}' for n in range(2, k + 1)) + H + '>' + b + '.' + b[1:] + '{grid-column:1;grid-row:2/-1;align-self:center}}')

def nodark(css):   # 어두운 화면 규칙은 뺌(나무 상자는 밝은 화면 하나)
    out = ''; i = 0
    while True:
        j = css.find('@media (prefers-color-scheme:dark)', i)
        if j < 0: out += css[i:]; break
        out += css[i:j]; k = css.index('{', j) + 1; d = 1
        while d: d += {'{': 1, '}': -1}.get(css[k], 0); k += 1
        i = k
    return re.sub(r'[^{}]*\[data-theme="?dark"?\][^{}]*\{[^{}]*\}', '', out)
def bold(css):   # 예전 제목 글꼴 자리는 굵게(글꼴은 kit.py의 하나)
    def one(m):
        b = m[2]
        if 'font-family:var(--display)' in b: b = re.sub(r'font-weight:400;?', '', b).replace('font-family:var(--display)', 'font-weight:700')
        return m[1] + '{' + b.replace('font-family:var(--body)', 'font-weight:600') + '}'
    return re.sub(r'([^{}]+)\{([^{}]*)\}', one, css)
def soft(s):   # 쨍한 색은 한 톤 가라앉힘(2026-12-26 선생님: '쨍한 느낌은 싫어')
    import colorsys
    def one(m):
        r, g, b = [int(m[0][i:i + 2], 16) / 255 for i in (1, 3, 5)]; h, l, s = colorsys.rgb_to_hls(r, g, b)
        if s <= .5 or not .25 < l < .8: return m[0]
        return '#%02X%02X%02X' % tuple(round(v * 255) for v in colorsys.hls_to_rgb(h, l + (.02 if l < .6 else 0), .5 + (s - .5) * .35))
    return re.sub(r'#[0-9A-Fa-f]{6}\b', one, s)
def noemo(t): return re.sub('[\U0001F000-\U0001FAFF\u26F5\uFE0F] ?', '', t).replace('➕', '＋').replace('➖', '－')
INK = dict(num='#B0503C', logic='#2A775B', shape='#3C62A3', plan='#8A5E12')   # 갈래마다 글자·단추에 쓰는 진한 색(흰 바탕에서 4.5:1 이상)

def build(g):
    import base64, menu
    sys.path.insert(0, str(ROOT / '_build/break')); import kit
    rd = lambda p: p.read_text(encoding='utf-8'); c = next(c['id'] for c in CATS if g['id'] in c['games']); B = HERE / 'box'
    out = ROOT / 'project' / 'creative' / f"{g['id']}.html"; old = rd(out) if out.exists() else ''
    data = json.dumps(dict(game=g['id'], levels=[{k: l[k] for k in ('id', 'nm', 'rec')} for l in g['levels']], data=json.loads(rd(HERE / 'data' / f"{g['id']}.json"))), ensure_ascii=False, separators=(',', ':'))
    wood = 'data:image/webp;base64,' + base64.b64encode((B / 'wood.webp').read_bytes()).decode()
    css = (f":root{{--rim:{menu.RIM[c][0]};--floor:{menu.RIM[c][1]};--acc:{INK[c]}}}\n" + soft(bold(nodark(rd(HERE / 'games' / f"{g['id']}.css")))) + rd(B / 'game.css').replace('{WOOD}', wood) + side(g['id'])
           + f"\n@font-face{{font-family:cgF;src:url(data:font/woff2;base64,{menu.fnt(g['title'] + '0123456789 /✓')}) format('woff2');font-display:block}}")
    how = noemo(f"<p><b>{g['intro']}</b></p>{g['how']}") + '<p id="cgTip" hidden></p>'
    top = kit.icons(f'<header class="bk-top"><a href="index.html" aria-label="창의수학게임 상자로">{{i:back}}<span class="bk-hide">상자</span></a><h1 class="cg-h">{g["title"]}</h1><div class="cr-levels" id="crLevels" role="tablist" aria-label="단계"></div><span class="bk-sp"></span>'
                    f'<details class="bk-pop rt bk-how"><summary aria-label="이렇게 해요">{{i:help}}<span class="bk-hide">이렇게 해요</span></summary><div>{how}</div></details><button type="button" id="bkFull">{{i:full}}<span class="bk-hide">전체 화면</span></button></header>')
    body = kit.icons('<section class="cr-play" id="crPlay" aria-live="polite"><div class="cr-host" id="crHost"></div><p class="cr-msg" id="crMsg"></p>'
                     '<div class="cr-done" id="crDone" hidden><b>해냈어요!</b><span id="crDoneT"></span><button type="button" class="cr-btn go" id="crNext">이어서 풀기</button></div></section>'
                     '<div class="cg-bot"><div><button type="button" id="crHint">{i:hint}힌트</button><button type="button" id="crUndo" hidden>{i:undo}되돌리기</button><button type="button" id="crReset">{i:reset}처음부터</button></div>'
                     '<div class="cg-nw"><button type="button" id="cgPrev" aria-label="앞 문제">{i:prev}</button><button type="button" id="cgNo" aria-label="문제 번호 고르기"></button><button type="button" id="cgNext" aria-label="뒤 문제">{i:next}</button><div class="cr-nums" id="crNums" hidden></div></div>'
                     '<div><button type="button" id="crAns">{i:key}정답 보기</button></div></div>')
    js = f"window.CR={data};\n" + soft(noemo(rd(HERE / 'games' / f"{g['id']}.js"))) + '\n' + rd(B / 'shell.js')
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{g["title"]} · 창의수학게임 · 교육 프로그램 · 초등교사 홍지희</title>\n<meta name="description" content="{g["desc"]}">\n<meta name="hj-notheme" content="1">\n'
         f'<style>{kit.font(re.sub(r"data:[^)]+", "", top + body + js + kit.FOOT), old)}\n{rd(ROOT / "_build/break/base.css")}\n{css}</style></head><body data-v="play">\n{top}\n<main>\n{body}\n</main>\n{kit.FOOT}\n'
         f'<script>{rd(ROOT / "_build/break/base.js")}</script>\n<script>{js}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return False
    out.write_text(s, encoding='utf-8'); return True

if __name__ == '__main__':
    if sys.argv[1:] != ['page'] and not check(): sys.exit('창의수학게임 점검 실패')   # page: 화면만 다시(문제 자료를 고치지 않았을 때)
    if sys.argv[1:] == ['check']: sys.exit(0)
    from multiprocessing import Pool
    with Pool() as pool: n = sum(pool.map(build, sel()))
    print(f'창의수학게임 {n}개 페이지 다시 만듦 (모두 {len(GAMES)}개)')
    import menu; menu.main()
