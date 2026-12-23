"""기차역 3D판(3학년): 2D 원본(rooms_station.py)의 수·물건을 바탕으로 승강장·대합실·기관실로 다시 짜고 등 뒤 단서를 더함. 2D 원본은 바꾸지 않음."""
import copy
from fractions import Fraction
from rooms import O, Lk, F
import rooms_station as C
CFG = dict(id='station3d', base='station', out='station-3d', g=3, title='기차역 탈출', env='env_station', chars=['Mage', 'Knight'], arts=['art_station.js'],
           desc="3학년 수학 방탈출 게임 '기차역 탈출'의 3D 시험판. 마법사와 기사와 함께 승강장, 대합실, 기관실을 둘러보며 단서를 모으고 자물쇠를 풀어 별빛호에 타는 3D escape room.",
           load='기차가 들어오는 중이에요', board='기차역',
           css=':root:root,:root[data-theme]{--bg:#EEF5F1;--ink:#173028;--soft:#4C6A5F;--line:#C9DED4;--acc:#1F7A58}body{background:radial-gradient(120% 70% at 50% 0,#3D7F8C 0,#1C4A55 48%,#0D2229 100%) fixed}.v3-head h1 span{color:#0D2229}.v3-head p{color:#CFE8E4}.v3-foot{color:#A9C9C6}.es-side{background:#E8F2ED}.es-mbody,.v3-nav button{background-color:rgba(13,34,41,.82)}.v3-nav button:hover{background:rgba(31,122,88,.95)}')
R = copy.deepcopy(C.ROOM); X = {o['id']: o for s in R['scenes'] for o in s['objs']}

LOST = [('빨강', '우산', 27), ('노랑', '모자', 31), ('초록', '공', 14), ('파랑', '장갑', 23)]   # 분실물 그림그래프
COAL, TIMES = 96, 4                                                       # 석탄 96삽을 4번에 똑같이
BELL, FLAG, STAR = C.WAIT, 31 - 14, C.WHEEL_R * 2                         # 종 45 · 깃발 17 · 별 50
FIN = BELL * FLAG + STAR

R['intro'] = '별빛호를 기다리다 깜빡 잠든 사이 기차역 문이 모두 잠겼어요! 승강장과 대합실, 깜깜한 기관실을 뒤져 별빛호의 문을 열어요.'
R['mission'] = dict(title='별빛호에 올라타라!', goal='기차역 곳곳의 단서를 잇고, 무늬 세 개의 암호로 별빛호의 문을 열어요.', tips=['단서는 다른 곳이나 등 뒤에도 숨어 있어요', '연 상자도 다시 들여다보세요'])
R['dialog'] = [('nar', '기차 여행을 떠나는 날, 마법사와 기사는 해님역 의자에서 깜빡 잠이 들었어요.'), ('tori', '하아암… 어? 역이 텅 비었어!'), ('nar', '별빛호는 문이 꼭 잠긴 채 승강장에 서 있었어요.'),
               ('momo', '기관사님도 안 보여. 우리가 문을 열어야겠다.'), ('tori', '좋아! 창가 자리는 내 거야!'), ('momo', '먼저 승강장을 한 바퀴 둘러보자.')]
R['outro'] = '별빛호의 문이 스르르 열렸어요! 두 사람이 자리에 앉자 기적 소리가 울리고, 별빛호는 달빛역을 향해 힘차게 달리기 시작했어요.'
R['outro_dialog'] = [('tori', '칙칙폭폭! 별빛호가 출발한다!'), ('momo', '이번에는 내릴 역에서 잠들지 말자.')]
R['items'] = {'t1': dict(nm='승차권 왼쪽', k='tick1', c='#F2C230', de='찢어진 승차권의 왼쪽 반이에요'), 't2': dict(nm='승차권 오른쪽', k='tick2', c='#F2C230', de='찢어진 승차권의 오른쪽 반이에요'),
              'ticket': dict(nm='승차권', k='card', c='#F2C230', de='별빛호 승차권이에요. 개찰구에 넣을 수 있어요'), 'fuse': dict(nm='퓨즈', k='fuse', c='#E8A02C', de='끊어진 전기를 이어 주는 부품이에요'),
              'kb1': dict(nm='열쇠 손잡이', k='khead', c='#2E7D5B', de='초록 열쇠의 동그란 손잡이만 있어요'), 'kb2': dict(nm='열쇠 몸통', k='kblade', c='#2E7D5B', de='초록 열쇠의 길쭉한 몸통이에요'),
              'key': dict(nm='별빛호 열쇠', k='key', c='#2E7D5B', de='별빛호 문에 맞는 초록 열쇠예요'), 'shovel': dict(nm='석탄 삽', k='shovel', c='#8A929C', de='석탄을 퍼 넣는 삽이에요'), 'handle': dict(nm='출발 손잡이', k='stick', c='#C9A24B', de='출발 장치에 끼우는 손잡이예요')}
R['combine'] = [dict(a='t1', b='t2', make='ticket', msg='찢어진 두 쪽이 딱 맞아요! 온전한 **승차권**이 되었어요.'), dict(a='kb1', b='kb2', make='key', msg='손잡이와 몸통을 딸깍 끼웠더니 **별빛호 열쇠**가 되었어요!')]
def lock(oid, **k): X[oid]['lock'].update(k)
def seal(id, nm, x, y, c, box, look, guide): return O(id, nm, 'scrap', x, y, 46, 36, dict(t=c), in_=box, keep=True, look=look, guide=guide)

# ── 승강장 ──
X['clock'].update(nm='승강장 시계', look='승강장 시계예요. 짧은바늘과 긴바늘이 가리키는 곳을 잘 보세요.', say=('momo', '우리가 꽤 오래 잤나 봐.'), guide='승강장 시계가 몇 시 몇 분인지 읽어 보세요.')
X['passb'].update(look='승강장 안내판이에요. 별빛호 손님이 어떻게 타는지 적혀 있어요.')
X['train'].update(look='별빛호가 서 있어요. 맨 앞 빨간 기관차 뒤로 파란 **손님 칸**이 이어져 있어요. 손님 칸은 모두 몇 칸일까요?', say=('tori', '손님 칸이 줄줄이 이어졌어!'))
lock('crewbox', q='뚜껑에 적힌 글: "**한 칸에 타는 손님 수**, 그 뒤에 **남은 손님 수**를 이어 써라."')
X['crewbox'].update(look='승무원이 쓰는 파란 상자예요.', give=['t1'], after='상자 안에 **선로 지도**와 **찢어진 승차권 반쪽**이 있어요! 안쪽에 작은 무늬도 보여요.', guide='손님 수와 손님 칸의 수로 나눗셈을 해서 승무원 상자를 열어 보세요.')
SB = seal('sealB', '승무원 상자 무늬', 70, 20, '종', 'crewbox', '상자 안쪽에 종 무늬와 글이 새겨져 있어요. "종은 별빛호가 떠나기까지 **몇 분 남았는지** 나타낸 수다."', '열린 승무원 상자를 다시 들여다보세요.')
lock('switch', q='선로 전환기에 적힌 글: "선로 지도에서 **방향이 바뀌는 차례대로** 화살표를 눌러라."')
X['switch']['lock']['hints'][0] = "수첩에서 선로 지도를 열어 보세요. '손수레'에서 출발해 빨간 점을 따라가요."
X['crewbox']['afterFig']['p'].update(sl='손수레', gl='승강장')
X['switch'].update(look='기차가 갈 선로를 바꾸는 장치예요. 화살표 단추가 달려 있어요.', give=['t2'], after='철컥! 선로가 바뀌자 멀리 있던 **손수레**가 데구루루 굴러왔어요. 수레 안에 **찢어진 승차권 반쪽**이 있어요!', guide='승무원 상자의 선로 지도대로 선로 전환기의 화살표를 눌러 보세요.')
X['bench'].update(look='우리가 잠들었던 파란 대기 의자예요. 등받이 틈에 무언가 끼어 있어요.', guide='대기 의자를 크게 보고 등받이 틈을 살펴보세요.')
X['bscrap'].update(look='의자 틈에 작은 쪽지가 끼어 있어요! "보관함의 작은 서랍은 **옛 기차 바퀴가 늘어선 길이**(cm)로 열린다."')
X['cleanb'].update(look='역의 네 구역을 청소한 만큼 색칠한 표예요. 막대마다 **똑같이 나눈 칸 가운데 한 칸**만 칠해져 있어요.')
HD = O('hdoor', '대합실 문', 'door', 830, 170, 130, 220, dict(c='초록', sign='대합실'),
       lock=Lk('color', C.CLEAN_ORDER, '문에 적힌 글: "청소 진행표에서 **색칠한 부분이 작은 것부터** 그 색을 눌러라."', X['lostbox']['lock']['hints'], '파랑 1/6 → 초록 1/4 → 빨강 1/3 → 노랑 1/2', chk=lambda: [c for _, c in sorted((Fraction(1, d), c) for c, d in C.CLEAN)]),
       go='b', after='대합실 문이 스르르 열렸어요. 안쪽에 불이 켜져 있어요.', guide='청소 진행표의 분수를 작은 것부터 늘어놓아 대합실 문의 색을 눌러 보세요.', say=('tori', '문에 색깔 단추가 있어!'))
X['wheels'].update(look=f'옛날 증기 기관차의 바퀴 **{C.WHEEL_N}개**가 옆으로 꼭 맞닿아 있어요. 첫 바퀴에 "가운데에서 끝까지 **{C.WHEEL_R} cm**"라고 적혀 있어요.', say=('tori', '우아, 나만큼 오래된 바퀴다!'), guide='승강장에서 뒤로 돌아 옛 기차 바퀴를 살펴보세요.')
DR = O('exit', '별빛호 문', 'door', 440, 200, 130, 220, dict(c='파랑', sign='별빛호'), need='key', needMsg='별빛호의 문이에요. **초록 열쇠 구멍**과 숫자판이 있어요. 문 위에 종과 깃발과 별이 그려져 있어요.', useMsg='별빛호 열쇠를 꽂아 돌렸어요. 이제 마지막 암호만 남았어요!',
       lock=Lk('num', str(FIN), '숫자판 위의 글: "**종과 깃발과 별**의 수로 셈하라. 셈하는 법은 **기차를 움직이는 이**가 안다."',
               ['기관실의 출발 장치를 움직이면 셈하는 법이 나와요. 종 × 깃발 + 별이에요. 무늬는 승무원 상자, 분실물 보관함, 석탄 상자 안에 하나씩 있어요.', '종 = 2시 35분부터 3시 20분까지 몇 분인지 센 수\n깃발 = 노란 물건 31개와 초록 물건 14개의 차\n별 = 반지름이 25 cm인 바퀴의 지름', '종은 45, 깃발은 17, 별은 50이에요. 45 × 17 = 765'],
               '45 × 17 = 765, 765 + 50 = 815', chk=lambda: (200 - 155) * (31 - 14) + 25 * 2),
       go='exit', after='문이 스르르 열렸어요!', guide='별빛호 열쇠를 쓰고, 종과 깃발과 별의 수로 마지막 암호를 풀어요.')

# ── 대합실 ──
X['depart'].update(look='오늘 떠나는 기차가 적힌 안내판이에요. 우리가 탈 기차는 **별빛호**예요.')
lock('kiosk', q='발매기 화면에 적힌 글: "별빛호가 떠나기까지 **남은 시간은 몇 분**일까요?"')
X['kiosk'].update(look='승차권을 파는 기계예요. 화면이 깜빡거려요.', give=['fuse'], after='딩동! 승차권은 다 팔리고, 대신 고장 수리용 **퓨즈**가 툭 떨어졌어요.', guide='승강장 시계와 출발 안내판으로 남은 시간을 계산해 보세요.')
GR = O('graph', '분실물 그림그래프', 'graph3', 300, 60, 260, 200, dict(d=[list(r) for r in LOST]), keep=True, look='지난주에 역에서 주운 물건의 수를 나타낸 그림그래프예요. **큰 동그라미는 10개, 작은 동그라미는 1개**를 나타내요.', guide='분실물 그림그래프를 보고 물건이 각각 몇 개인지 세어 보세요.', say=('momo', '큰 동그라미와 작은 동그라미가 다르네.'))
ORD = [c for c, _, n in sorted(LOST, key=lambda r: -r[2])]
X['lostbox']['lock'] = Lk('color', ORD, '보관함 문에 적힌 글: "그림그래프에서 **많이 주운 물건부터** 그 색을 눌러라."', ['벽의 분실물 그림그래프를 보세요. 큰 동그라미는 10개, 작은 동그라미는 1개예요.', '빨간 우산은 큰 동그라미 2개와 작은 동그라미 7개이니 27개예요.', '노란 모자는 31개, 파란 장갑은 23개, 초록 공은 14개예요.'], '노랑 31 → 빨강 27 → 파랑 23 → 초록 14', chk=lambda: [c for _, c in sorted([(27, '빨강'), (31, '노랑'), (14, '초록'), (23, '파랑')], reverse=True)])
X['lostbox'].update(look='손님이 놓고 간 물건을 넣어 두는 보관함이에요.', give=['kb1'], after='우산들 사이에 초록 **열쇠 손잡이**가 있어요! 안쪽에는 작은 서랍과 작은 무늬도 보여요.', guide='분실물 그림그래프를 읽어 분실물 보관함을 열어 보세요.')
SS = seal('sealS', '보관함 안쪽 무늬', 60, 60, '별', 'lostbox', '보관함 안쪽에 별 무늬와 글이 새겨져 있어요. "별은 옛 기차 바퀴 **하나의 지름**(cm)이다."', '열린 분실물 보관함을 다시 들여다보세요.')
lock('ldraw', q='보관함 안쪽의 작은 서랍이에요. 숫자판 옆에 **기차 바퀴 그림**이 있어요.')
X['ldraw'].update(give=['kb2'], after='작은 서랍 안에 **열쇠 몸통**이 들어 있어요. 손잡이는 없어요.')
X['gate'].update(look='기관실로 가는 개찰구예요.', needMsg='개찰구가 닫혀 있어요. **승차권** 넣는 곳이 보여요.', useMsg='승차권을 넣었더니 삑! 막대가 올라갔어요.', go='c', after='개찰구 너머는 별빛호의 기관실이에요. 그런데 아주 깜깜해요.', guide='찢어진 승차권 두 쪽을 합쳐 개찰구에 넣어 보세요.')
X['route'].update(look='벽을 가득 채운 노선도예요. 역과 역 사이의 거리가 적혀 있어요.', say=('momo', '달빛역은 세 번째 역이구나.'), guide='대합실에서 뒤로 돌아 노선도를 읽어 보세요.')

# ── 기관실(깜깜함) ──
PW = O('power', '두꺼비집', 'fusebox', 60, 160, 130, 170, need='fuse', needMsg='기관실이 깜깜해요. 벽의 두꺼비집을 보니 **퓨즈** 하나가 빠져 있어요.', useMsg='퓨즈를 끼우고 손잡이를 올렸어요!', after='번쩍! 기관실에 불이 들어왔어요. 바늘과 단추가 반짝여요.', guide='두꺼비집에 퓨즈를 끼워 기관실을 밝혀 보세요.', say=('tori', '깜깜해! 뭔가 밟은 것 같아.'))
lock('panel', q='단추 판에 적힌 글: "**곱이 작은 것부터** 그 모양을 눌러라."')
X['panel'].update(req=['power'], look='모양 단추마다 곱셈이 하나씩 적혀 있어요.', guide='불이 켜진 기관실에서 단추 판의 곱셈을 계산해 보세요.')
CO = O('coal', '석탄 칸', 'coal3', 300, 60, 380, 220, dict(a=f'석탄 {COAL}삽', b=f'{TIMES}번에 똑같이 나누어 넣기'), req=['power'], keep=True, look=f'석탄이 산처럼 쌓여 있어요. 판에 "석탄 **{COAL}삽**, **{TIMES}번에 똑같이** 나누어 넣기"라고 적혀 있어요.', guide='불을 켠 기관실에서 뒤로 돌아 석탄 칸을 살펴보세요.', say=('tori', '이걸 다 누가 옮겼을까?'))
CB = O('coalbox', '삽 상자', 'toolbox', 250, 380, 170, 130, lock=Lk('num', str(COAL // TIMES), '상자에 적힌 글: "화로에 석탄을 **한 번에 몇 삽** 넣어야 할까?"', ['불을 켠 기관실에서 뒤로 돌면 석탄 칸이 있어요.', '석탄 96삽을 4번에 똑같이 나누어요. 96 ÷ 4를 구해요.', '80 ÷ 4 = 20, 16 ÷ 4 = 4예요. 둘을 더해요.'], '96 ÷ 4 = 24(삽)', chk=lambda: 80 // 4 + 16 // 4),
       give=['shovel'], after='상자 안에 **석탄 삽**이 있어요! 뚜껑 안쪽에 작은 무늬도 보여요.', guide='석탄 칸의 판을 보고 나눗셈을 해서 삽 상자를 열어 보세요.')
SF = seal('sealF', '삽 상자 무늬', 60, 14, '깃발', 'coalbox', '뚜껑 안쪽에 깃발 무늬와 글이 새겨져 있어요. "깃발은 주운 물건 가운데 **노란 것과 초록 것의 차**다."', '열린 삽 상자를 다시 들여다보세요.')
FB = O('firebox', '화로', 'fire3', 450, 300, 220, 220, need='shovel', needMsg='기차를 움직이는 화로예요. 불씨가 꺼져 가요. **석탄을 퍼 넣을 도구**가 필요해요.', useMsg='석탄을 한 삽 가득 퍼 넣었어요!', after='화르르! 불길이 살아나고 기관실의 바늘이 움직이기 시작했어요.', guide='삽으로 화로에 석탄을 넣어 보세요.', say=('momo', '불이 약해서 기차가 못 움직이나 봐.'))
TH = O('throttle', '출발 장치', 'stThrottle', 700, 270, 220, 240, req=['firebox'], need='handle', needMsg='출발 장치에 **손잡이**를 끼우는 구멍이 비어 있어요.', useMsg='출발 손잡이를 끼웠어요! 숫자판에 불이 들어왔어요.', lock=copy.copy(X['exit']['lock']),
       after='덜컹! 기관차가 숨을 내쉬더니 작은 종이가 나왔어요. "별빛호의 문은 **종 × 깃발 + 별**. 세 무늬는 **이미 연 물건 안쪽**에 있다."', guide='화로에 불을 살리고 손잡이를 끼운 뒤, 달빛역까지의 거리를 계산해 보세요.', say=('tori', '저걸 당기면 기차가 가는 거지?'))
TH['lock'].update(q='숫자판에 적힌 글: "**해님역**에서 별빛호가 **가는 역**까지 모두 몇 **m**인가?"')
X['ldraw']['lock']['hints'][0] = '승강장의 의자 틈 쪽지를 보면, 옛 기차 바퀴가 늘어선 길이로 열린대요. 바퀴는 승강장에서 뒤로 돌면 있어요.'
TH['lock']['hints'][0] = '대합실의 출발 안내판에서 별빛호가 가는 역을 찾고, 대합실 뒤쪽 노선도에서 거리를 보세요.'
TH['lock']['hints'][1] = f'해님역에서 은하역까지 {C.km(C.ROUTE_M[0])}, 은하역에서 달빛역까지 {C.km(C.ROUTE_M[1])}예요. 둘을 더해요. 1000 m가 넘으면 1 km로 바꾸어요.'

R['scenes'] = [dict(id='a', nm='승강장', bg=dict(wall='#CFE0EA', floor='#9C9488', deco='stripe'), objs=[X['clock'], X['passb'], X['train'], X['crewbox'], SB, X['switch'], X['bench'], X['bscrap'], X['cleanb'], HD, X['wheels'], DR]),
               dict(id='b', nm='대합실', bg=dict(wall='#E3EEF3', floor='#B9A58C', deco='tile'), objs=[X['depart'], X['kiosk'], GR, X['lostbox'], X['ldraw'], SS, X['gate'], X['route']]),
               dict(id='c', nm='기관실', bg=dict(wall='#3A4250', floor='#5E5A55', deco='brick'), objs=[PW, X['panel'], CB, SF, FB, TH, CO])]
R['flow'] = ['clock', 'passb', 'train', 'crewbox', 'switch', 't1+t2', 'cleanb', 'hdoor', 'depart', 'kiosk', 'graph', 'lostbox', 'bench', 'bscrap', 'wheels', 'ldraw', 'gate', 'power', 'coal', 'coalbox', 'panel', 'firebox', 'route', 'throttle',
             'kb1+kb2', 'sealB', 'sealS', 'sealF', 'exit']
