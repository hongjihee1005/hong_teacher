"""공항 3D판(4학년): 2D 원본(rooms_airport.py)의 수·물건을 바탕으로 출국장·탑승구·관제탑으로 다시 짜고 등 뒤 단서를 더함. 2D 원본은 바꾸지 않음."""
import copy
from rooms import O, Lk, F
import rooms_airport as C
CFG = dict(id='airport3d', base='airport', out='airport-3d', g=4, title='공항 탈출', env='env_space', chars=['Mage', 'Knight'], arts=['art_airport.js'],
           desc="4학년 수학 방탈출 게임 '공항 탈출'의 3D판. 마법사와 기사와 함께 출국장, 탑승구, 관제탑을 둘러보며 단서를 모으고 자물쇠를 풀어 비행기에 오르는 3D escape room.",
           load='공항으로 가는 중이에요', board='공항',
           css=':root:root,:root[data-theme]{--bg:#EAF3FB;--ink:#15304A;--soft:#4A657F;--line:#C4DAEC;--acc:#2F6FB8}body{background:radial-gradient(120% 70% at 50% 0,#8CC3EA 0,#3F7FBC 48%,#173F6B 100%) fixed}.v3-head h1 span{color:#173F6B}.v3-head p{color:#F1F8FE}.v3-foot{color:#C6DDF0}.es-side{background:#E4F0FA}.es-mbody,.v3-nav button{background-color:rgba(18,44,74,.84)}.v3-nav button:hover{background:rgba(47,111,184,.95)}')
R = copy.deepcopy(C.ROOM); X = {o['id']: o for s in R['scenes'] for o in s['objs']}

TRI = [(5, 5, 8), (4, 6, 7), (6, 6, 6), (3, 5, 6), (7, 7, 5)]                 # 깃발 삼각형의 세 변(cm): 이등변삼각형 3개(정삼각형 포함)
SEAT = [[1104 + 1000 * r + 4 * c for c in range(4)] for r in range(3)]; HID = (2, 2)   # 좌석 번호판: 오른쪽 +4, 아래 +1000, 빈칸 3112
RADAR = [('HJ 302', 80), ('HJ 504', 40), ('HJ 811', 150)]                    # 북쪽에서 시계 방향으로 잰 각(도)
A = dict(RADAR); PLANE, CLOUD, SUN = sum(len(set(t)) < 3 for t in TRI), sum(C.WAITERS), C.OURS[4]    # 비행기 3 · 구름 230 · 해 12
FIN = CLOUD * SUN - PLANE

R['intro'] = '제주로 가는 HJ 504편을 기다리다 정전이 되어 출국장에 갇혔어요. 출국장과 탑승구, 깜깜한 관제탑을 뒤져 비행기로 가는 탑승 문을 열어요.'
R['mission'] = dict(title='탑승 문을 열어라!', goal='공항 곳곳의 단서를 잇고, 무늬 세 개의 암호로 비행기로\u00a0가는 문을 열어요.', tips=['단서는 다른 방이나 등 뒤에도 숨어 있어요', '연 물건도 다시 들여다보세요'])
R['dialog'] = [('nar', '마법사와 기사는 제주로 가는 HJ 504편을 타려고 공항에 왔어요.'), ('tori', '비행기 여행이다! 너무 설렌다!'), ('nar', '쿵! 정전이 되면서 문이 모두 닫히고 자물쇠가 걸렸어요.'),
               ('momo', '우리 비행기가 아직 기다리고 있어.'), ('tori', '관제탑에 가서 기장님께 알리자!'), ('momo', '좋아. 먼저 출국장을 한 바퀴 둘러보자.')]
R['outro'] = '탑승 문이 활짝 열렸어요! 기장님이 손을 흔들며 두 사람을 맞아 주었어요. HJ 504편은 구름 위로 훨훨 날아올랐어요.'
R['outro_dialog'] = [('tori', '우아, 구름이 발밑에 있어!'), ('momo', '이제 창밖을 실컷 구경하자.')]
R['items'] = {'pass': dict(nm='탑승권', k='card', c='#3B6FD6', de='보안 검색대에 대는 HJ 504편 탑승권이에요'), 'kh1': dict(nm='열쇠 손잡이', k='khead', c='#2F6FB8', de='파란 열쇠의 동그란 손잡이만 있어요'), 'kh2': dict(nm='열쇠 몸통', k='kblade', c='#2F6FB8', de='파란 열쇠의 길쭉한 몸통이에요'), 'key': dict(nm='관제탑 열쇠', k='key', c='#2F6FB8', de='파란 관제탑 문의 열쇠예요'),
              'bulb': dict(nm='전구', k='bulb', c='#F2C230', de='커다란 전등에 끼우는 전구예요'), 'bat': dict(nm='건전지', k='battery', c='#3DA35D', de='아직 쓸 수 있는 건전지예요'), 'rad0': dict(nm='꺼진 무전기', k='radio', c='#8A929C', de='단추를 눌러도 소리가 나지 않아요'), 'rad': dict(nm='무전기', k='radio', c='#E0863A', de='기장님과 이야기할 수 있는 무전기예요'),
              'okey': dict(nm='탑승 문 열쇠', k='key', c='#E5534B', de='빨간 탑승 문의 열쇠예요')}
R['combine'] = [dict(a='kh1', b='kh2', make='key', msg='손잡이와 몸통을 딸깍 끼웠더니 **관제탑 열쇠**가 되었어요!'), dict(a='rad0', b='bat', make='rad', msg='무전기에 건전지를 넣었더니 **치직!** 소리가 나요!')]
def lock(oid, **k): X[oid]['lock'].update(k)
def seal(id, nm, c, box, look, guide): return O(id, nm, 'scrap', 20, 20, 46, 36, dict(t=c), in_=box, keep=True, look=look, guide=guide)

# ── 출국장 ──
X['fids'].update(look='오늘 떠나는 비행기가 적힌 전광판이에요. 우리가 탈 비행기는 **HJ 504편**이에요. 떠나는 시각과 도착하는 시각, 탑승구가 적혀 있어요.', guide='출발 안내 전광판에서 HJ 504편을 찾아보세요.', say=('tori', '우리가 탈 비행기를 찾아봐!'))
X['ads'].update(look='항공사 네 곳이 올해 태운 손님 수를 자랑하는 광고판이에요. 수가 아주 커요!')
X['bags'].update(look=f'가방 두 개를 저울에 하나씩 올렸어요. 화면에 **{C.kg(C.BAGS[0])} kg**과 **{C.kg(C.BAGS[1])} kg**이 나와 있어요.')
lock('counter', q='카운터 화면: "**가방 두 개의 무게를 더하면 몇 kg**일까요? 소수점은 빼고 숫자만 눌러 주세요."')
X['counter'].update(look='탑승 수속을 하는 카운터예요. 화면에 숫자를 넣는 곳이 있어요.', after='삐빅! 수속이 끝나고 **HJ 504편 탑승권**이 나왔어요.')
lock('shop', q='진열장에 적힌 글: "**손님을 많이 태운 항공사부터** 그 색을 차례로 눌러라."')
X['shop'].update(look='비행기 모형이 든 기념품 진열장이에요. 색 단추가 달려 있어요.', after='비행기 모형 옆에 파란 **열쇠 손잡이**가 있어요! 안쪽에는 작은 서랍과 작은 무늬도 보여요.')
lock('sdraw', q='진열장 안쪽의 작은 서랍이에요. 숫자판 옆에 **의자 그림**이 있어요.'); X['sdraw'].update(after='작은 서랍 안에 파란 **열쇠 몸통**이 들어 있어요.', guide='열린 기념품 진열장 안쪽의 작은 서랍을 눌러 보세요.')
X['chairs'].update(look='파란 대기 의자예요. 의자 위에 무언가 놓여 있어요.', guide='대기 의자를 크게 보면 무언가 놓여 있어요.')
X['cscrap'].update(look='의자 위에 작은 쪽지가 있어요! "진열장 속 작은 서랍은 **HJ 504편이 날아가는 시간**으로 열린다. **몇 시간 뒤에 몇 분을 이어** 써라."', guide='대기 의자를 크게 보고 작은 쪽지를 찾아보세요.')
SP = seal('sealP', '진열장 무늬', '비행기', 'shop', '진열장 안쪽에 비행기 무늬와 글이 새겨져 있어요. "비행기는 창가 깃발 가운데 **이등변삼각형의 수**다."', '열린 기념품 진열장을 다시 들여다보세요.')
X['security'].update(needMsg='보안 검색대에 빨간 불이 켜져 있어요. **탑승권을 대는 곳**이 보여요.', after='검색대를 지나 탑승구로 가는 길이 열렸어요.')
WV = O('flags', '창가의 삼각 깃발', 'tri5', 300, 60, 380, 260, dict(t=[list(t) for t in TRI]), keep=True, look='커다란 창밖에 비행기가 서 있어요. 창가에는 **삼각형 깃발** 다섯 장이 걸려 있고, 깃발마다 세 변의 길이(cm)가 적혀 있어요. ' + ', '.join(f'{c} **{a}·{b}·{d}**' for c, (a, b, d) in zip(['빨강', '노랑', '초록', '주황', '보라'], TRI)) + '. 길이가 같은 변이 있을까요?', guide='출국장에서 뒤로 돌아 창가의 삼각형 깃발을 살펴보세요.', say=('tori', '와, 비행기다! 깃발도 멋진데?'))
DR = O('exit', '탑승 문', 'door', 440, 200, 130, 220, dict(c='빨강', sign='탑승 문'), need='okey', needMsg='비행기로 가는 탑승 문이에요. **빨간 열쇠 구멍**과 숫자판이 있어요. 위에 비행기와 구름과 해가 그려져 있어요.', useMsg='탑승 문 열쇠를 꽂아 돌렸어요. 이제 마지막 암호만 남았어요!',
       lock=Lk('num', str(FIN), '숫자판 위의 글: "**비행기와 구름과 해**의 수로 셈하라. 셈하는 법은 **기장님**이 안다."',
               ['관제탑에서 무전을 하면 기장님이 셈하는 법을 알려 주셔요. 구름 × 해 - 비행기예요. 무늬는 진열장, 보관함, 기장 가방 안에 하나씩 있어요.',
                '구름 = 네 탑승구에서 기다리는 사람 수의 합\n해 = HJ 504편의 탑승구 번호\n비행기 = 이등변삼각형 깃발의 수', '구름은 230, 해는 12, 비행기는 3이에요. 230 × 12 = 2760'],
               '230 × 12 = 2760, 2760 - 3 = 2757', chk=lambda: (40 + 65 + 75 + 50) * 12 - 3),
       go='exit', after='탑승 문이 활짝 열렸어요!', guide='탑승 문 열쇠를 쓰고, 비행기와 구름과 해의 수로 마지막 암호를 풀어요.')

# ── 탑승구 ──
X['gbars'].update(guide='대기 인원 그래프에서 우리 탑승구의 막대를 읽어 보세요.')
lock('gatedesk', q=f'데스크 화면: "**우리 탑승구에서 기다리는 사람**이 한 줄에 {C.LINE}명씩 서면 **모두 몇 줄**일까요? 남는 사람도 한 줄로 섭니다."')
X['gatedesk'].update(look='탑승구 앞의 안내 데스크예요. 화면에 숫자를 넣는 곳이 있어요.', after='"탑승을 준비합니다!" 데스크 옆 직원 문이 열리며 **기내식 수레**가 밀려 나왔어요.', guide='우리 탑승구의 사람 수로 몇 줄인지 구해 보세요.')
lock('cart', q='수레에 적힌 글: "수레에 실린 **주스는 모두 몇 병**일까?"')
X['cart'].update(look=f'칸마다 주스 상자가 실린 기내식 수레예요. "**한 상자에 주스 {C.JUICE}병**"이라고 적혀 있어요.', after='수레 맨 아래 서랍에서 **건전지**가 나왔어요!')
LK = O('locker', '짐 보관함', 'cabinet', 640, 200, 160, 200, dict(label='보관함', c='#F2C230'), look='여행 짐을 맡기는 보관함이에요. 노란 칸에만 숫자 자물쇠가 달려 있어요.',
       lock=Lk('num', str(SEAT[HID[0]][HID[1]]), '보관함에 적힌 글: "좌석 번호판에서 **지워진 자리의 번호**를 눌러라."',
               ['탑승구에서 뒤로 돌면 좌석 번호판이 있어요. 가로와 세로의 규칙을 찾아보세요.', '오른쪽으로 갈수록 4씩 커지고, 아래로 갈수록 1000씩 커져요.', '지워진 자리의 왼쪽은 3108이에요.'],
               '3108보다 4 큰 수는 3112, 2112보다 1000 큰 수도 3112예요.', chk=lambda: 1104 + 1000 * 2 + 4 * 2),
       give=['bulb'], after='보관함 안에 커다란 **전구**가 있어요! 안쪽에 작은 무늬도 보여요.', guide='좌석 번호판의 규칙을 찾아 짐 보관함을 열어 보세요.')
SC = seal('sealC', '보관함 무늬', '구름', 'locker', '보관함 안쪽에 구름 무늬와 글이 새겨져 있어요. "구름은 **네 탑승구에서 기다리는 사람을 모두 더한 수**다."', '열린 짐 보관함을 다시 들여다보세요.')
X['tdoor'].update(needMsg='관제탑으로 올라가는 문이에요. **파란 열쇠 구멍**이 있어요.', after='계단을 빙글빙글 올라 깜깜한 관제탑에 도착했어요.', guide='열쇠 손잡이와 몸통을 합쳐 관제탑 문을 열어 보세요.')
ST = O('seats', '좌석 번호판', 'seat12', 300, 60, 380, 240, dict(n=SEAT, h=list(HID)), keep=True, look='뒤쪽 벽에 비행기 **좌석 번호판**이 있어요. 번호가 규칙대로 적혀 있는데, 한 자리의 번호가 지워져 있어요.', guide='탑승구에서 뒤로 돌아 좌석 번호판의 규칙을 찾아보세요.', say=('momo', '가로와 세로를 따로 살펴봐.'))

# ── 관제탑(깜깜함) ──
LP = O('lampx', '비상 전등', 'lamp3', 60, 160, 130, 170, need='bulb', needMsg='관제탑이 깜깜해요. 커다란 비상 전등이 있는데 **전구**가 빠져 있어요.', useMsg='전등에 전구를 끼우고 스위치를 눌렀어요!', after='반짝! 관제탑이 환해졌어요.', guide='비상 전등에 전구를 끼워 관제탑을 밝혀 보세요.', say=('tori', '으, 너무 깜깜해!'))
lock('console', q='콘솔에 적힌 글: "도형마다 **지워진 각을 구해, 큰 것부터** 모양을 눌러라."')
X['console'].update(req=['lampx'], give=['rad0'], look='콘솔 화면에 삼각형과 사각형이 있어요. 도형마다 한 각이 지워져 있어요.', after='콘솔 아래 칸이 열리며 **꺼진 무전기**가 나왔어요. 건전지가 다 닳은 것 같아요.')
RM = O('rmap', '활주로 지도', 'map', 620, 40, 230, 190, C.MAP, req=['lampx'], keep=True, look='벽에 붙은 활주로 지도예요. 탑승구에서 활주로까지 가는 길이 빨간 점으로 그려져 있어요.', guide='관제탑의 활주로 지도에서 빨간 점을 따라가 보세요.')
CM = O('comm', '통신 책상', 'desk', 520, 250, 260, 230, req=['lampx'], need='rad', needMsg='비행기에 신호를 보내는 통신 책상이에요. 가운데에 **무전기를 꽂는 자리**가 비어 있어요.', useMsg='무전기를 꽂았더니 화살표 단추에 불이 들어왔어요!', lock=copy.deepcopy(X['exit']['lock']),
       after='치직! "여기는 HJ 504편 기장입니다. 탑승 문은 **구름 × 해 - 비행기**! 세 무늬는 **이미 연 물건 안쪽**에 있습니다."', guide='무전기를 통신 책상에 꽂고, 활주로 지도대로 화살표를 눌러 보세요.')
CM['lock'].update(q='단추 옆의 글: "활주로 지도에서 **방향이 바뀌는 차례대로** 화살표를 눌러라."')
CM['lock']['hints'][0] = "관제탑 벽의 활주로 지도를 보세요. 같은 쪽으로 여러 칸 가도 화살표는 하나예요."
RD = O('radar', '레이더', 'radar3', 300, 60, 380, 260, dict(d=[list(q) for q in RADAR]), req=['lampx'], keep=True, look='뒤쪽 벽의 커다란 레이더예요. 비행기 세 대가 떠 있어요. **북쪽(0°)에서 시계 방향으로** 잰 각을 읽을 수 있고, 눈금 한 칸은 **10°** 예요.', guide='불을 켠 관제탑에서 뒤로 돌아 레이더를 살펴보세요.', say=('tori', '저 점이 다 비행기야?'))
CS = O('case', '기장 가방', 'box', 700, 300, 160, 120, dict(c='갈색'), req=['lampx'], look='기장님의 여행 가방이에요. 숫자 자물쇠가 달려 있어요.',
       lock=Lk('num', str(A['HJ 811'] - A['HJ 504']), '가방에 적힌 글: "레이더에서 **HJ 504편과 HJ 811편 사이의 각은 몇 도**일까?"',
               ['불을 켠 관제탑에서 뒤로 돌면 커다란 레이더가 있어요. 눈금 한 칸은 10°예요.', '북쪽에서 HJ 504편까지는 40°, HJ 811편까지는 150°예요.', '두 각의 차를 구하면 두 비행기 사이의 각이에요.'],
               '150 - 40 = 110, 110°예요.', chk=lambda: 150 - 40),
       give=['okey'], after='가방 안에 빨간 **탑승 문 열쇠**가 있어요! 뚜껑 안쪽에 작은 무늬도 보여요.', guide='레이더에서 두 비행기 사이의 각을 구해 기장 가방을 열어 보세요.')
SS = seal('sealS', '기장 가방 무늬', '해', 'case', '뚜껑 안쪽에 해 무늬와 글이 새겨져 있어요. "해는 **HJ 504편의 탑승구 번호**다."', '열린 기장 가방을 다시 들여다보세요.')

R['scenes'] = [dict(id='a', nm='출국장', bg=dict(wall='#E6EEF6', floor='#B8B2A6', deco='tile'), objs=[X['fids'], X['ads'], X['bags'], X['counter'], X['shop'], X['sdraw'], SP, X['chairs'], X['cscrap'], X['security'], WV, DR]),
               dict(id='b', nm='탑승구', bg=dict(wall='#DCE8F2', floor='#9AA6B2', deco='stripe'), objs=[X['gbars'], X['gatedesk'], X['cart'], X['tdoor'], LK, SC, ST]),
               dict(id='c', nm='관제탑', bg=dict(wall='#26324A', floor='#4E5868', deco='stars'), objs=[LP, X['console'], RM, CM, CS, SS, RD])]
R['flow'] = ['bags', 'counter', 'ads', 'shop', 'fids', 'chairs', 'cscrap', 'sdraw', 'kh1+kh2', 'security', 'gbars', 'gatedesk', 'cart', 'seats', 'locker', 'tdoor', 'lampx', 'console', 'rad0+bat', 'rmap', 'comm', 'radar', 'case', 'flags', 'sealP', 'sealC', 'sealS', 'exit']
