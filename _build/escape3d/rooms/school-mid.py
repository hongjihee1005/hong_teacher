"""밤 학교 3D판(4학년): 2D 원본(rooms_school_mid.py)의 수·물건을 바탕으로 보건실·급식실·방송실로 다시 짜고 등 뒤 단서를 더함. 2D 원본은 바꾸지 않음."""
import copy
from rooms import O, Lk, F
import rooms_school_mid as C
CFG = dict(id='school-mid3d', base='school-mid', out='school-mid-3d', g=4, title='정전된 밤 학교 탈출', env='env_space', chars=['Mage', 'Knight'], arts=['art_school.js'],
           desc="4학년 수학 방탈출 게임 '정전된 밤 학교 탈출'의 3D판. 마법사와 기사와 함께 깜깜한 보건실, 급식실, 방송실을 둘러보며 단서를 모으고 자물쇠를 풀어 별 보기 행사로 돌아가는 3D escape room.",
           load='밤 학교로 들어가는 중이에요', board='밤 학교',
           css=':root:root,:root[data-theme]{--bg:#EDF1FA;--ink:#1E2744;--soft:#535F85;--line:#CBD4EC;--acc:#3559B8}body{background:radial-gradient(120% 70% at 50% 0,#4A62A8 0,#26315F 48%,#0D1230 100%) fixed}.v3-head h1 span{color:#0D1230}.v3-head p{color:#D9E1F8}.v3-foot{color:#AEBBDD}.es-side{background:#E8EDF8}.es-mbody,.v3-nav button{background-color:rgba(13,18,48,.84)}.v3-nav button:hover{background:rgba(53,89,184,.95)}')
R = copy.deepcopy(C.ROOM); X = {o['id']: o for s in R['scenes'] for o in s['objs']}

HOUR = 4                                                                   # 멈춘 시계: 4시 → 작은 쪽의 각 120도
FOOD = [('떡볶이', 60), ('카레', 45), ('비빔밥', 35), ('불고기', 50)]          # 좋아하는 급식(명), 눈금 한 칸 5명
QUADS = [('사다리꼴', 1), ('평행사변형', 2), ('사각형', 0), ('마름모', 2), ('직사각형', 2)]  # 별자리 사각형과 평행한 변의 쌍 수
JUMP = [('하늘', '2.48'), ('도윤', '2.39'), ('서아', '2.5'), ('지호', '2.405')]    # 멀리뛰기 기록(m)
K1000 = lambda s: int(round(float(s) * 1000)); TOP = sorted((K1000(b) for _, b in JUMP), reverse=True); assert (TOP[0] + TOP[1]) % 10 == 0
BELL, STAR, MOON = max(a for _, a in C.KNOBS), max(n for _, n in FOOD) - min(n for _, n in FOOD), sum(q == 2 for _, q in QUADS)   # 종 150 · 별 25 · 달 3
FIN = BELL * STAR + MOON

R['intro'] = '별 보기 행사 날 밤, 보건실에 들렀다가 정전이 되어 문이 잠겼어요. 보건실과 급식실, 깜깜한 방송실을 뒤져 운동장으로 나가는 문을 열어요.'
R['mission'] = dict(title='운동장 문을 열어라!', goal='학교 곳곳의 단서를 잇고, 무늬 세 개의 암호로 운동장 문을 열어요.', tips=['단서는 다른 방이나 등 뒤에도 숨어 있어요', '연 물건도 다시 들여다보세요'])
R['dialog'] = [('nar', '별 보기 행사 날 밤, 마법사와 기사는 밴드를 붙이러 보건실에 들렀어요.'), ('tori', '밴드 붙였으니 얼른 별 보러 가자!'), ('nar', '그때 툭! 불이 꺼지고 문이 철컥 잠겼어요.'),
               ('momo', '정전이야. 우리가 여기 있는 걸 아무도 몰라.'), ('tori', '방송실에 가서 방송하면 되잖아!'), ('momo', '좋아. 먼저 보건실을 한 바퀴 둘러보자.')]
R['outro'] = '운동장 문이 활짝 열렸어요! 선생님과 친구들이 손전등을 흔들며 반겨 주었어요. 두 사람은 별이 쏟아지는 운동장에서 별 보기 행사를 마음껏 즐겼어요.'
R['outro_dialog'] = [('tori', '우아, 별이 쏟아질 것 같아!'), ('momo', '깜깜한 밤이라 별이 더 잘 보여.')]
R['items'] = {'torch0': dict(nm='꺼진 손전등', k='torch', c='#8A929C', de='단추를 눌러도 불이 켜지지 않아요'), 'bat': dict(nm='건전지', k='battery', c='#3DA35D', de='벽시계에 들어 있던 건전지예요'), 'torch': dict(nm='손전등', k='torch', c='#F2C230', de='깜깜한 곳을 밝힐 수 있어요'),
              'kh1': dict(nm='열쇠 손잡이', k='khead', c='#3559B8', de='파란 열쇠의 동그란 손잡이만 있어요'), 'kh2': dict(nm='열쇠 몸통', k='kblade', c='#3559B8', de='파란 열쇠의 길쭉한 몸통이에요'), 'key': dict(nm='급식실 열쇠', k='key', c='#3559B8', de='파란 급식실 문의 열쇠예요'),
              'card': dict(nm='방송실 출입 카드', k='card', c='#8A5BC9', de='방송실 문에 대는 카드예요'), 'fuse': dict(nm='퓨즈', k='fuse', c='#F2A93B', de='두꺼비집에 끼우는 부품이에요'), 'okey': dict(nm='운동장 문 열쇠', k='key', c='#E5534B', de='빨간 운동장 문의 열쇠예요')}
R['combine'] = [dict(a='kh1', b='kh2', make='key', msg='손잡이와 몸통을 딸깍 끼웠더니 **급식실 열쇠**가 되었어요!'), dict(a='torch0', b='bat', make='torch', msg='손전등에 건전지를 넣었더니 **불이 환하게** 켜졌어요!')]
def lock(oid, **k): X[oid]['lock'].update(k)
def seal(id, nm, c, box, look, guide): return O(id, nm, 'scrap', 20, 20, 46, 36, dict(t=c), in_=box, keep=True, look=look, guide=guide)

# ── 보건실 ──
X['hmeter'].update(look='키 재는 기계예요. 빨간 막대가 멈춘 곳을 읽어 보세요. 작은 눈금 한 칸은 **1 cm**예요.', guide='키 재는 기계의 빨간 막대가 가리키는 키를 읽어 보세요.')
X['visitors'].update(look='오늘 보건실에 온 친구들의 이름이 적힌 명단이에요. 모두 몇 명일까요?')
X['log'].update(look=f'보건 선생님의 일지예요. "밴드 **{C.BAND}개**를 오늘 보건실에 온 친구들에게 똑같이 나누어 주고, 남은 밴드는 구급상자에 넣어요."', guide='보건 일지를 읽어 보세요.'); X['log']['p']['lines'] = ['보건 일지', f'밴드 {C.BAND}개를 오늘 온 친구들에게', '똑같이 나누어 주고, 남은 밴드는', '구급상자에 넣어요.']
X['medb'].update(look='약병 네 개가 나란히 있어요. 병마다 눈금이 똑같이 **8칸**이에요. 약이 몇 칸만큼 들어 있는지 보세요.')
X['bed'].update(look='하얀 이불이 덮인 보건실 침대예요. 이불 위에 무언가 놓여 있어요.', guide='침대를 크게 보면 이불 위에 무언가 놓여 있어요.')
X['bscrap'].update(look=f'이불 위에 작은 쪽지가 있어요! "약장 속 작은 서랍은 **키 재는 기계에 나온 키(cm)와 약병의 수를 곱한 수**로 열린다."')
lock('firstaid', q='뚜껑에 적힌 글: "보건 일지대로 나누었을 때, **한 명이 받은 밴드 수 뒤에 남은 밴드 수를 이어** 써라."')
X['firstaid'].update(give=['torch0'], look='빨간 십자가가 그려진 구급상자예요. 숫자 자물쇠가 달려 있어요.', after=f'구급상자가 열렸어요! 남은 밴드 옆에 **꺼진 손전등**이 있어요. 건전지가 다 닳은 것 같아요.')
lock('medcab', q='약장 문에 적힌 글: "**약병에 든 약이 많은 것부터** 그 색을 차례로 눌러라."')
X['medcab'].update(look='약을 넣어 두는 약장이에요. 문에 색 단추가 달려 있어요.', after='약 상자 사이에 파란 **열쇠 손잡이**가 있어요! 안쪽에는 작은 서랍과 작은 무늬도 보여요.')
lock('mdraw', q='약장 안쪽의 작은 서랍이에요. 숫자판 옆에 **침대 그림**이 있어요.'); X['mdraw'].update(after='작은 서랍 안에 파란 **열쇠 몸통**이 들어 있어요.', guide='열린 약장 안쪽의 작은 서랍을 눌러 보세요.')
SM = seal('sealM', '약장 무늬', '달', 'medcab', '약장 안쪽에 달 무늬와 글이 새겨져 있어요. "달은 창밖 별자리 가운데 **평행한 변이 두 쌍인 사각형의 수**다."', '열린 약장을 다시 들여다보세요.')
X['kdoor'].update(needMsg='급식실로 가는 문이에요. **파란 열쇠 구멍**이 있어요.', after='문이 열리고 급식실이 보여요.', guide='열쇠 손잡이와 몸통을 합쳐 급식실 문을 열어 보세요.')
SK = O('sky', '밤하늘 창', 'sky5', 300, 60, 380, 260, dict(q=[list(q) for q in QUADS]), keep=True, look='뒤쪽의 커다란 창밖으로 별이 총총해요. 밝은 별끼리 이으면 **사각형 모양 별자리**가 다섯 개예요. 서로 **평행한 변**이 있는지 살펴보세요.', guide='보건실에서 뒤로 돌아 창밖의 별자리를 살펴보세요.', say=('tori', '별자리가 전부 사각형이네!'))
DR = O('exit', '운동장 문', 'door', 440, 200, 130, 220, dict(c='빨강', sign='운동장'), need='okey', needMsg='운동장으로 나가는 문이에요. **빨간 열쇠 구멍**과 숫자판이 있어요. 위에 달과 별과 종이 그려져 있어요.', useMsg='운동장 문 열쇠를 꽂아 돌렸어요. 이제 마지막 암호만 남았어요!',
       lock=Lk('num', str(FIN), '숫자판 위의 글: "**달과 별과 종**의 수로 셈하라. 셈하는 법은 **선생님**이 안다."',
               ['방송실의 마이크로 방송하면 선생님이 셈하는 법을 알려 주셔요. 종 × 별 + 달이에요. 무늬는 약장, 찬장, 트로피 장 안에 하나씩 있어요.',
                '종 = 조정기에서 가장 큰 각의 크기(도)\n별 = 가장 많은 급식과 가장 적은 급식의 학생 수의 차\n달 = 평행한 변이 두 쌍인 별자리의 수', '종은 150, 별은 25, 달은 3이에요. 150 × 25 = 3750'],
               '150 × 25 = 3750, 3750 + 3 = 3753', chk=lambda: 150 * (60 - 35) + 3),
       go='exit', after='문이 활짝 열렸어요!', guide='운동장 문 열쇠를 쓰고, 달과 별과 종의 수로 마지막 암호를 풀어요.')

# ── 급식실 ──
X['menu'].update(look='오늘의 급식 식단표예요. 맨 아래에 "**우유 한 갑 = 200 mL**"라고 적혀 있어요.', guide='급식실의 식단표를 읽어 보세요.')
X['milk'].update(look='우유가 줄을 맞추어 꽉 찬 상자예요. 모두 몇 갑일까요?')
CK = O('clock', '멈춘 벽시계', 'clock', 300, 40, 120, 120, dict(h=HOUR, m=0), look=f'정각에 멈춰 버린 커다란 벽시계예요. 짧은바늘이 **{HOUR}**, 긴바늘이 **12**를 가리켜요. 뒷면 뚜껑에 숫자 자물쇠가 있어요.',
       lock=Lk('num', str(HOUR * 30), '시계 뚜껑에 적힌 글: "두 바늘이 이루는 **작은 쪽의 각은 몇 도**일까?"',
               ['시계 한 바퀴는 360°이고, 숫자는 12개가 똑같은 간격으로 있어요.', '숫자와 숫자 사이 한 칸은 360 ÷ 12 = 30(도)예요.', '12에서 4까지는 네 칸이에요. 30을 네 번 더해 보세요.'], '숫자 한 칸은 30°이고 네 칸이므로 30 × 4 = 120, 120°예요.', chk=lambda: 360 // 12 * HOUR),
       give=['bat'], after='시계 뒤에서 **건전지**를 꺼냈어요. 아직 쓸 수 있을 것 같아요.', guide='멈춘 벽시계의 두 바늘이 이루는 각을 구해 보세요.', say=('momo', '시계가 정각에 멈춰 있어.'))
MP = O('smap', '학교 안내도', 'map', 620, 40, 230, 190, C.MAP, keep=True, look='벽에 붙은 학교 안내도예요. 급식실에서 방송실까지 가는 길이 빨간 점으로 그려져 있어요.', guide='급식실의 학교 안내도에서 빨간 점을 따라가 보세요.')
lock('cupboard', q='찬장에 적힌 글: "상자에 든 **우유는 모두 몇 mL**일까?"')
X['cupboard'].update(give=['card', 'fuse'], look='배식대 아래의 찬장이에요. 숫자 자물쇠가 달려 있어요.', needMsg='배식대 아래가 너무 깜깜해서 자물쇠가 보이지 않아요. **손전등**이 있으면 좋겠어요.', useMsg='손전등으로 비추니 숫자 자물쇠가 보여요!', after='찬장 안에 **방송실 출입 카드**와 **퓨즈**가 있어요! 안쪽에 작은 무늬도 보여요.', guide='손전등으로 찬장을 비추고, 우유가 모두 몇 mL인지 구해 보세요.'); X['cupboard'].pop('afterFig')
SS = seal('sealS', '찬장 무늬', '별', 'cupboard', '찬장 안쪽에 별 무늬와 글이 새겨져 있어요. "별은 급식 그래프에서 **학생 수가 가장 많은 급식과 가장 적은 급식의 차**다."', '열린 찬장을 다시 들여다보세요.')
lock('bdoor', q='화살표 단추 위의 글: "학교 안내도에서 **방향이 바뀌는 차례대로** 화살표를 눌러라."')
X['bdoor']['lock']['hints'][0] = "급식실의 학교 안내도를 보세요. 같은 쪽으로 여러 칸 가도 화살표는 하나예요."
X['bdoor'].update(needMsg='문 옆에 **카드를 대는 곳**이 있어요.', after='문이 열리고 깜깜한 방송실이 나왔어요.', guide='출입 카드를 대고, 학교 안내도대로 화살표를 눌러 보세요.')
GR = O('graph', '급식 그래프', 'food4', 300, 60, 380, 240, dict(d=[list(f) for f in FOOD], u=5), keep=True, look='뒤쪽 벽에 우리 학교 학생들이 **좋아하는 급식**을 조사한 막대그래프가 있어요. 눈금 한 칸이 몇 명인지 먼저 살펴보세요.', guide='급식실에서 뒤로 돌아 급식 그래프를 읽어 보세요.', say=('tori', '역시 떡볶이가 최고지!'))

# ── 방송실(깜깜함) ──
FB = O('fbox', '두꺼비집', 'fbox3', 60, 160, 130, 170, need='fuse', needMsg='방송실이 깜깜해요. 두꺼비집을 열어 보니 가운데 **퓨즈** 자리가 비어 있어요.', useMsg='빈자리에 퓨즈를 끼우고 스위치를 올렸어요!', after='딸깍! 방송실에 불이 환하게 들어왔어요.', guide='두꺼비집에 퓨즈를 끼워 방송실을 밝혀 보세요.', say=('tori', '여긴 진짜 하나도 안 보여!'))
X['sched'].update(req=['fbox'], look='오늘 밤 방송 순서표예요. 방송마다 걸리는 시간이 적혀 있어요.', guide='방송 순서표에 적힌 시간을 살펴보세요.')
lock('mixer', q='조정기에 적힌 글: "바늘이 **둔각**을 가리키는 손잡이만, **각이 큰 것부터** 모양을 눌러라."')
X['mixer'].update(req=['fbox'], give=[], look='손잡이마다 각도 눈금이 있는 방송 조정기예요. **파란 선에서 빨간 바늘까지**의 각을 읽어 보세요. 작은 눈금 한 칸은 **10°** 예요.', after=f'조정기 화면이 켜졌어요. "방송 순서표의 방송을 모두 한 뒤, 마지막에 **끝인사 {C.BYE}초**를 꼭 넣어요."', guide='조정기 바늘의 각을 읽고, 둔각만 큰 것부터 눌러 보세요.')
RC = O('record', '멀리뛰기 기록판', 'jump4', 300, 60, 380, 240, dict(d=[list(j) for j in JUMP]), req=['fbox'], keep=True, look='뒤쪽 벽에 운동회 **멀리뛰기 기록**이 붙어 있어요. 하늘 **2.48 m**, 도윤 **2.39 m**, 서아 **2.5 m**, 지호 **2.405 m**예요. 누가 가장 멀리 뛰었을까요?', guide='불을 켠 방송실에서 뒤로 돌아 멀리뛰기 기록을 살펴보세요.', say=('momo', '숫자가 많다고 더 큰 소수는 아니야.'))
TR = O('trophy', '트로피 장', 'cabinet', 700, 200, 160, 200, dict(label='트로피', c='#B98552'), req=['fbox'], look='반짝이는 트로피를 넣어 둔 장이에요. 숫자 자물쇠가 달려 있어요.',
       lock=Lk('num', str((TOP[0] + TOP[1]) // 10), '트로피 장에 적힌 글: "멀리뛰기 **1등과 2등의 기록을 더하면 몇 m**일까? 소수점은 빼고 숫자만 눌러라."',
               ['불을 켠 방송실에서 뒤로 돌면 멀리뛰기 기록판이 있어요.', '2.5는 2.50과 같아요. 자연수, 소수 첫째 자리, 둘째 자리 차례로 견주어 보세요.', '1등은 2.5 m, 2등은 2.48 m예요. 소수점의 자리를 맞추어 더해요.'],
               '2.5 + 2.48 = 4.98이므로 498이에요.', chk=lambda: 250 + 248),
       give=['okey'], after='트로피 속에서 빨간 **운동장 문 열쇠**를 찾았어요! 안쪽에 작은 무늬도 보여요.', guide='멀리뛰기 1등과 2등의 기록을 더해 트로피 장을 열어 보세요.')
SB = seal('sealB', '트로피 장 무늬', '종', 'trophy', '트로피 장 안쪽에 종 무늬와 글이 새겨져 있어요. "종은 방송 조정기에서 **가장 큰 각이 몇 도인지** 나타낸 수다."', '열린 트로피 장을 다시 들여다보세요.')
for k in ('need', 'needMsg', 'useMsg'): X['mic'].pop(k)
lock('mic', q='마이크의 숫자판: "끝인사까지 모두 하면 **몇 분 몇 초**인지 분과 초를 이어서 눌러라."')
X['mic'].update(req=['mixer'], go=None, look='학교 전체에 방송하는 마이크예요. 방송 시간을 맞춰야 켜져요.', after='"여기는 방송실입니다!" 방송을 들은 선생님이 스피커로 대답하셨어요. "운동장 문은 **종 × 별 + 달**! 세 무늬는 **이미 연 물건 안쪽**에 있단다."', guide='방송 순서표와 끝인사의 시간을 모두 더해 마이크를 켜 보세요.'); X['mic'].pop('go')

R['scenes'] = [dict(id='a', nm='보건실', bg=dict(wall='#22354A', floor='#5E6E78', deco='tile'), objs=[X['hmeter'], X['visitors'], X['log'], X['medb'], X['bed'], X['bscrap'], X['firstaid'], X['medcab'], X['mdraw'], SM, X['kdoor'], SK, DR]),
               dict(id='b', nm='급식실', bg=dict(wall='#3A3024', floor='#7A6B58', deco='tile'), objs=[X['menu'], CK, X['milk'], X['cupboard'], SS, MP, X['bdoor'], GR]),
               dict(id='c', nm='방송실', bg=dict(wall='#2A2442', floor='#4B4358', deco='stripe'), objs=[FB, X['sched'], X['mixer'], X['mic'], TR, SB, RC])]
R['flow'] = ['visitors', 'log', 'firstaid', 'medb', 'medcab', 'hmeter', 'bed', 'bscrap', 'mdraw', 'kh1+kh2', 'kdoor', 'clock', 'torch0+bat', 'menu', 'milk', 'cupboard', 'smap', 'bdoor', 'fbox', 'mixer', 'sched', 'mic', 'record', 'trophy', 'sky', 'graph', 'sealM', 'sealS', 'sealB', 'exit']
