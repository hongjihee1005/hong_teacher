"""학교 도서관 3D판(3학년): 2D 원본(rooms_library.py)의 수·물건을 바탕으로 숨은 방(비밀 이야기방)과 이어지는 단서를 더함. 2D 원본은 바꾸지 않음."""
import copy
from fractions import Fraction as Fr
from rooms import O, Lk, F
import rooms_library as C
CFG = dict(id='library3d', base='library', out='library-3d', g=3, title='학교 도서관 탈출', env='env_library', chars=['Mage', 'Knight'],
           desc="3학년 수학 방탈출 게임 '학교 도서관 탈출'의 3D 시험판. 이야기책에서 나온 마법사와 기사와 함께 열람실, 책 보관실, 비밀 이야기방을 둘러보며 단서를 모으고 숫자·색깔·방향·모양 자물쇠를 풀어 출구를 여는 3D escape room.",
           load='책장을 채우는 중이에요', board='학교 도서관',
           css=':root:root,:root[data-theme]{--bg:#F3F6EE;--ink:#22302A;--soft:#51625A;--line:#D8E3D6;--acc:#2E7D5B}body{background:radial-gradient(120% 70% at 50% 0,#3E7A5E 0,#234A3B 48%,#142A22 100%) fixed}.v3-head h1 span{color:#17352A}.v3-head p{color:#D2E8DA}.v3-foot{color:#BFD9CB}.es-side{background:#EEF5EF}.es-mbody,.v3-nav button{background-color:rgba(14,40,30,.8)}.v3-nav button:hover{background:rgba(46,125,91,.95)}')
R = copy.deepcopy(C.ROOM); X = {o['id']: o for s in R['scenes'] for o in s['objs']}

GRAPH = [('동화책', 42), ('과학책', 27), ('위인전', 16), ('만화책', 35)]          # 이달에 빌린 책(그림그래프)
SCALE_G, RED_G = 1900, 1250                                              # 저울 1 kg 900 g, 빨간 책 1 kg 250 g(받아내림 없음)
GLASS_N, GLASS_W = 3, 84                                                 # 맞닿은 둥근 유리 3개, 전체 가로 84 cm
RIB = [('빨강', '0.7 m', Fr('0.7')), ('노랑', '3/10 m', Fr(3, 10)), ('초록', '0.9 m', Fr('0.9')), ('파랑', '5/10 m', Fr(5, 10))]
REC = {c: v for c, _, v in C.LB_REC}
WAIT = (C.LB_CLOSE[0] * 60 + C.LB_CLOSE[1]) - (C.LB_CLOCK[0] * 60 + C.LB_CLOCK[1])
SUN, MOON, STAR = max(REC.values()), GLASS_W // GLASS_N, WAIT             # 해 18 · 달 28 · 별 90
FIN = SUN * MOON - STAR
kg = lambda g: f'{g // 1000} kg {g % 1000} g'

R['intro'] = '이야기책에서 튀어나온 마법사와 기사가 도서관에 갇혔어요! 열람실과 책 보관실, 그리고 숨은 방까지 찾아내 출구 문을 열어요.'
R['mission'] = dict(title='도서관 출구를 열어라!', goal='흩어진 단서를 이어 숨은 방을 찾아내고, 해와 달과 별의 암호로 출구 문을 열어요.', tips=['단서는 다른 방이나 등 뒤에도 숨어 있어요', '연 물건도 다시 들여다보세요'])
R['dialog'] = [('nar', '조용한 오후의 학교 도서관. 읽던 이야기책이 저절로 펼쳐지더니, 마법사와 기사가 톡 튀어나왔어요.'), ('tori', '우아, 여기가 책 밖이야? 책이 정말 많다!'),
               ('nar', '그때 딸깍! 도서관 출구 문이 저절로 잠겼어요.'), ('momo', '문이 닫히는 시각 전에 나가야 해. 출구 열쇠부터 찾자.'), ('tori', '이 도서관 어딘가에 비밀 이야기방이 있대!'), ('momo', '좋아. 책장 뒤까지 꼼꼼히 살펴보자.')]
R['outro'] = '출구 문이 활짝 열렸어요! 복도에서 사서 선생님이 "아직 있었구나!" 하며 웃어 주셨어요. 마법사와 기사는 인사를 하고 이야기책 속으로 돌아갔어요.'
R['outro_dialog'] = [('tori', '야호, 문이 열렸어! 책 밖 세상도 정말 재미있었어!'), ('momo', '단서를 차근차근 이은 덕분이야. 다음 이야기에서 또 만나자.')]
R['items'] = {'keyS': dict(nm='작은 열쇠', k='key', c='#C9A24B', de='고리에 \'사서 책상\'이라고 적혀 있어요'), 'lens': dict(nm='돋보기', k='lens', c='#2E7D5B', de='작은 글씨를 크게 볼 수 있어요'),
              'ml': dict(nm='안내도 왼쪽 조각', k='tornL', c='#E8D3A0', de='반으로 찢어진 도서관 안내도예요'), 'mr': dict(nm='안내도 오른쪽 조각', k='tornR', c='#E8D3A0', de='반으로 찢어진 도서관 안내도예요'),
              'map': dict(nm='도서관 안내도', k='paper', c='#E8D3A0', de='원래 걸려 있던 자리에 걸어야 길이 보여요'), 'card': dict(nm='도서 카드', k='card', c='#3B6FD6', de='도서관 기계에 꽂는 카드예요'),
              'bulb': dict(nm='전구', k='bulb', c='#F2C230', de='어두운 방의 등에 끼울 수 있어요'), 'sbook': dict(nm='별 무늬 책', k='book', c='#5B4FB0', de='책등에 커다란 별이 그려져 있어요'),
              'mirror': dict(nm='손거울', k='mirror', c='#C9A24B', de='무엇이든 거꾸로 비춰요'), 'kb1': dict(nm='열쇠 손잡이', k='khead', c='#E5534B', de='큰 열쇠의 동그란 손잡이만 있어요'),
              'kb2': dict(nm='열쇠 몸통', k='kblade', c='#E5534B', de='큰 열쇠의 길쭉한 몸통이에요'), 'keyB': dict(nm='출구 열쇠', k='key', c='#E5534B', de='출구 문에 맞는 빨간 큰 열쇠예요')}
R['combine'] = [dict(a='ml', b='mr', make='map', msg='찢어진 두 조각이 딱 맞아요! **도서관 안내도**가 되었어요. 원래 걸려 있던 자리를 찾아보세요.'),
                dict(a='kb1', b='kb2', make='keyB', msg='손잡이와 몸통을 딸깍 끼웠더니 **출구 열쇠**가 되었어요!')]
def lock(oid, **k): X[oid]['lock'].update(k)

# ── 열람실 ──
X['shelf'].update(look='큰 책장이에요. 칸마다 그림책이 똑같은 수만큼 꽂혀 있어요. 몇 칸이고, 한 칸에 몇 권씩 있을까요?')
lock('cart', q='수레 뚜껑에 붙은 쪽지: "**큰 책장**을 가득 채운 책은 모두 몇 권일까? 그 수가 나를 연다."')
X['cart'].update(after='수레 뚜껑이 열렸어요! 안에 **작은 열쇠**가 있어요. 고리에 \'사서 책상\'이라고 적혀 있어요.')
X['desk'].update(give=['lens', 'ml'], after='서랍 안에 **돋보기**와 반으로 찢어진 **안내도 왼쪽 조각**이 있어요. 나머지 반쪽은 어디 있을까요?', afterFig=None)
X['poster'].update(after='작은 글씨가 보여요. "우리 도서관 그림책의 두께는 한 권에 **2 cm 5 mm**입니다."', needMsg='깨알 같은 글씨라서 읽을 수 없어요. 작은 글씨를 **크게 보는 도구**가 필요해요.')
G = O('graph', '이달의 책 그림그래프', 'pgraph', 300, 60, 340, 250, dict(d=GRAPH), keep=True, look='한 달 동안 빌려 간 책의 수를 그림그래프로 나타냈어요. 큰 책은 **10권**, 작은 책은 **1권**이에요.', lookFig=F('pgraph', 340, 250, d=GRAPH),
      guide='열람실에서 뒤로 돌아 그림그래프를 읽어 보세요.', say=('tori', '책 그림이 크고 작고, 두 가지네!'))
X['globe'] = O('globe', '지구본', 'globe', 280, 410, 110, 130,
               lock=Lk('num', str(max(n for _, n in GRAPH) - min(n for _, n in GRAPH)), '지구본 받침에 새겨진 글: "**가장 많이 빌려 간 책**은 **가장 적게 빌려 간 책**보다 몇 권 더 많을까? 답은 **등 뒤**에 있다."',
                       ['열람실에서 뒤로 돌면 벽에 이달의 책 그림그래프가 있어요. 큰 책은 10권, 작은 책은 1권이에요.', '가장 많은 것은 동화책 42권, 가장 적은 것은 위인전 16권이에요.', '42 − 16을 계산해요. 일의 자리에서 받아내림이 있어요.'],
                       '42 − 16 = 26(권)', chk=lambda: 42 - 16),
               give=['mr'], after='달칵! 지구본이 반으로 열렸어요. 돌돌 말린 **안내도 오른쪽 조각**이 들어 있어요.', guide='그림그래프에서 가장 많은 책과 가장 적은 책의 차를 구해 지구본을 열어 보세요.', say=('momo', '지구본 가운데에 틈이 있어. 열리는 걸까?'))
MB = O('mboard', '빈 안내판', 'mboard', 560, 60, 180, 150, need='map', needMsg='안내판이 텅 비었어요. 압정 네 개만 남아 있고 "**안내도**를 걸어 주세요"라고 적혀 있어요.', useMsg='도서관 안내도를 안내판에 걸었어요.',
       after='책상에서 보관실까지 가는 길이 빨간 점으로 그려져 있어요. 아래에 작은 글이 있어요. "**방향이 바뀔 때마다** 화살표 하나."', afterFig=F('map', 300, 300, **C.LB_MAP), guide='찢어진 안내도를 합쳐 빈 안내판에 걸어 보세요.')
X['sdoor'].update(guide='안내판에 건 안내도의 길을 보고 보관실 문의 화살표 단추를 눌러 보세요.')
lock('sdoor', q='화살표 단추 위의 글: "길을 아는 사람만 들어올 수 있다. 책상에서 보관실까지, **방향이 바뀌는 차례대로**."', hints=['안내판에 건 안내도를 수첩에서 보세요. 책상에서 출발해 빨간 점을 따라가요.', '처음에는 오른쪽으로 3칸 가요. 같은 쪽으로 여러 칸 가도 화살표는 하나예요.', '오른쪽, 위, 왼쪽, 위 차례예요.'])
MF = O('mframe', '이상한 액자', 'mframe', 700, 60, 170, 170, need='mirror', needMsg='액자 속 글씨가 모두 **거꾸로** 적혀 있어서 읽을 수가 없어요.', useMsg='손거울에 비추자 글씨가 바로 보여요!',
       after='거울에 비친 글: "마지막 문은 **해 × 달 − 별**로 열린다. 세 무늬는 **이미 연 물건 안쪽**에 숨어 있다."', guide='손거울로 이상한 액자의 글씨를 비춰 보세요.', say=('tori', '이 글씨, 꼭 내 주문책 글씨 같아. 하나도 못 읽겠어!'))
X['exit'].update(needMsg='굳게 닫힌 출구 문이에요. **빨간 열쇠 구멍**과 숫자판이 있어요. 문 위에 해와 달과 별이 그려져 있어요.', useMsg='출구 열쇠를 꽂아 돌렸어요. 이제 마지막 암호만 남았어요!', guide='출구 열쇠를 쓰고, 해와 달과 별의 수로 마지막 암호를 풀어요.', say=None)
X['exit'].pop('say')
X['exit']['lock'] = Lk('num', str(FIN), '숫자판 위의 글: "**해와 달과 별**의 수로 셈하라. 셈하는 법은 **거꾸로 쓴 글씨**가 안다."',
    ['열람실의 이상한 액자에 셈하는 법이 있어요. 해 × 달 − 별이에요. 무늬는 색깔 단추판, 비밀 상자, 오래된 여행 가방 안에 하나씩 있어요.', '해 = 가장 많이 빌린 모둠의 책 수\n달 = 둥근 유리 하나의 지름\n별 = 벽시계 시각부터 문 닫을 때까지 몇 분', '해 18, 달 28, 별 90이에요. 18 × 28 = 504'],
    '18 × 28 = 504, 504 − 90 = 414', chk=lambda: 3 * 6 * (84 // 3) - ((4 * 60 + 10) - (2 * 60 + 40)))

# ── 책 보관실 ──
lock('case', q='자물쇠 옆 글: "**큰 책장 한 칸의 그림책**을 모두 눕혀 쌓으면 높이는 몇 cm일까?"')
X['case'].update(guide='큰 책장 한 칸의 책 수와 포스터에 적힌 책 두께로 진열장 자물쇠를 열어요.')
lock('panel', q='화면에 뜬 글: "이번 주에 책을 **많이 빌린 모둠부터** 그 모둠의 색을 눌러라."')
X['panel'].update(after='삐리릭! 책더미가 스르륵 밀려나고 숨어 있던 **비밀 상자**가 나타났어요. 열린 단추판 안쪽에 작은 무늬도 보여요.')
SS = O('sealS', '단추판 안쪽 무늬', 'scrap', 132, 102, 46, 36, dict(t='별'), in_='panel', keep=True, look='단추판 안쪽에 별 무늬와 글이 새겨져 있어요. "별은 **열람실 벽시계의 시각부터 도서관 문을 닫는 시각까지** 몇 분인지다."', guide='열린 색깔 단추판을 다시 들여다보세요.')
X['memo'].update(guide='메모판에서 도서관 문을 닫는 시각을 확인하세요.')
X['mscrap'].update(look='메모판 구석에 아주 작은 쪽지가 꽂혀 있어요! "진열장 속 작은 서랍은 **두 수의 곱**으로 열린다. **큰 책장 한 칸**의 책과 **초록 모둠**이 빌린 책을 세어라."')
lock('cdraw', q='진열장 아래쪽에 아주 작은 서랍이 숨어 있어요! 숫자판 옆에 **메모판 그림**이 있어요.')
X['cdraw'].update(give=['bulb'], after='작은 서랍 안에 반짝이는 **전구**가 들어 있어요. 어디에 끼우는 걸까요?')
lock('chest', q='뚜껑에 새겨진 글: "스티커가 **많은 모양부터** 차례로 눌러라."')
X['chest'].update(after='비밀 상자 안에 커다란 **열쇠 손잡이**가 있어요. 몸통은 없어요. 상자 바닥에 작은 무늬도 보여요.')
SB = O('sealB', '상자 바닥 무늬', 'scrap', 66, 84, 46, 34, dict(t='해'), in_='chest', keep=True, look='상자 바닥에 해 무늬와 글이 새겨져 있어요. "해는 이번 주에 **책을 가장 많이 빌린 모둠의 책 수**다."', guide='열린 비밀 상자를 다시 들여다보세요.')
SC = O('scale', '책 저울', 'wscale', 330, 300, 190, 190, dict(t=kg(SCALE_G)), keep=True, look=f'저울에 빨간 책과 파란 책이 함께 놓여 있어요. 바늘이 **{kg(SCALE_G)}**을 가리켜요.', lookFig=F('wscale', 200, 200, t=kg(SCALE_G)),
       guide='책 저울이 가리키는 무게를 수첩에 남겨 두세요.', say=('momo', '두 권을 한꺼번에 달았네.'))
REP = O('repair', '책 수리대', 'repair', 300, 300, 260, 180, dict(t=kg(RED_G)), keep=True, look=f'찢어진 책을 고치는 책상이에요. 빨간 책의 수리 쪽지가 남아 있어요. "**빨간 책만** 달아 보니 **{kg(RED_G)}**."', lookFig=F('repair', 260, 180, t=kg(RED_G)),
        guide='책 보관실에서 뒤로 돌아 책 수리대의 쪽지를 읽어 보세요.', say=('tori', '여기는 책 병원인가 봐!'))
CR = O('crate', '책 상자', 'crate3', 540, 400, 170, 140, dict(lock=True),
       lock=Lk('num', str(SCALE_G - RED_G), '상자 뚜껑에 파란 책이 그려져 있고 글이 적혀 있어요. "**파란 책 한 권**은 몇 g일까?"',
               ['저울에는 빨간 책과 파란 책이 함께 놓여 있어요. 빨간 책만의 무게는 보관실 뒤쪽 책 수리대에 적혀 있어요.', '1 kg 900 g에서 1 kg 250 g을 빼요. kg은 kg끼리, g은 g끼리 계산해요.', '1 kg − 1 kg = 0 kg, 900 g − 250 g은 몇 g일까요?'],
               '1 kg 900 g − 1 kg 250 g = 650 g', chk=lambda: 1900 - 1250),
       give=['sbook'], after='상자 안에 책등에 커다란 별이 그려진 **별 무늬 책**이 있어요!', guide='저울의 무게에서 빨간 책의 무게를 빼서 책 상자를 열어 보세요.')
GS = O('gshelf', '빈자리 있는 책장', 'gshelf', 760, 200, 200, 260, need='sbook', needMsg='책이 빼곡한데 딱 한 자리만 비어 있어요. 빈자리 안쪽에 **별**이 그려져 있어요.', useMsg='별 무늬 책을 빈자리에 꽂았어요!', go='c',
       after='드르륵! 책장이 문처럼 돌아가고, 그 뒤로 어두운 방이 나타났어요!', guide='빈자리 있는 책장에 꼭 맞는 책을 꽂아 보세요.', say=('tori', '어? 이 책장만 바람이 솔솔 나와!'))

# ── 비밀 이야기방(새 방) ──
LAMP = O('lamp', '꺼진 등', 'flamp', 60, 120, 120, 260, need='bulb', needMsg='방이 어두컴컴해요. 커다란 등이 있는데 **전구**가 빠져 있어요.', useMsg='전구를 끼우고 줄을 당겼어요!', after='방이 환해졌어요! 이야기책 옆에 **책갈피 네 개**가 걸려 있는 게 보여요.', guide='등에 전구를 끼워 방을 밝혀 보세요.', say=('tori', '으, 깜깜해! 나 빛 마법은 아직 못 배웠는데.'))
RBN = O('ribbons', '책갈피 네 개', 'ribbons', 240, 60, 260, 200, dict(r=[[c, t, float(v)] for c, t, v in RIB]), req=['lamp'], keep=True, look='길이가 다른 책갈피 네 개가 걸려 있어요. 저마다 길이가 적혀 있어요. 어떤 것은 **소수**로, 어떤 것은 **분수**로 적혀 있어요.', lookFig=F('ribbons', 280, 200, r=[[c, t, float(v)] for c, t, v in RIB]),
        guide='환해진 이야기방에서 책갈피의 길이를 살펴보세요.', say=('momo', '소수와 분수가 섞여 있네.'))
QU = O('quilt', '벽걸이 이불', 'quilt', 300, 60, 260, 200, keep=True, look='조각 이불에 글이 수놓아져 있어요. "이야기는 **가장 짧은 책갈피**에서 시작해 **점점 길어진다**."', guide='비밀 이야기방에서 뒤로 돌아 벽걸이 이불의 글을 읽어 보세요.', say=('tori', '이불에 글자가 있어! 한 땀 한 땀 수놓았나 봐.'))
RB = O('rbook', '커다란 이야기책', 'bigbook', 400, 300, 240, 200, dict(lock=True),
       lock=Lk('color', [c for c, _, v in sorted(RIB, key=lambda r: r[2])], '책을 묶은 띠에 색 단추 네 개가 있어요. "**책갈피의 색**을 이야기가 흘러가는 차례로 눌러라. 차례는 **이불**이 안다."',
               ['이야기방에서 뒤로 돌아 벽걸이 이불의 글을 읽어 보세요. 가장 짧은 책갈피부터예요.', '분수를 소수로 바꿔요. 3/10 = 0.3, 5/10 = 0.5예요.', '0.3, 0.5, 0.7, 0.9 차례예요. 각각 무슨 색인지 찾아요.'],
               '노랑 0.3 → 파랑 0.5 → 빨강 0.7 → 초록 0.9', chk=lambda: [c for _, c in sorted([(Fr('0.7'), '빨강'), (Fr(3, 10), '노랑'), (Fr('0.9'), '초록'), (Fr(1, 2), '파랑')])]),
       give=['mirror'], after='책이 활짝 펼쳐지며 반짝이는 **손거울**이 떠올랐어요! 책에 한 줄이 적혀 있어요. "거꾸로 된 것은 나에게 비춰 보렴."', guide='책갈피의 길이를 견주어 이야기책의 색 단추를 차례로 눌러 보세요.')
GL = O('glass', '둥근 유리창', 'glass3', 560, 60, 300, 170, dict(w=f'{GLASS_W} cm'), keep=True, look=f'똑같은 **둥근 유리 3개**가 옆으로 꼭 맞닿아 있어요. 왼쪽 끝에서 오른쪽 끝까지 **{GLASS_W} cm**라고 적혀 있어요.', lookFig=F('glass3', 320, 170, w=f'{GLASS_W} cm'),
       guide='둥근 유리창에 적힌 길이를 수첩에 남겨 두세요.', say=('momo', '크기가 똑같은 원이 나란히 있어.'))
TR = O('trunk', '오래된 여행 가방', 'trunk3', 700, 380, 190, 140,
       lock=Lk('num', str(GLASS_W // GLASS_N // 2), '가방에 새겨진 글: "달빛이 드는 **둥근 유리 하나**, 그 **반지름**은 몇 cm인가?"',
               ['벽의 둥근 유리창을 보세요. 똑같은 원 3개가 맞닿아 있고 전체 길이는 84 cm예요.', '84 ÷ 3 = 28이니 원 하나의 지름은 28 cm예요.', '반지름은 지름의 반이에요.'], '84 ÷ 3 = 28, 28 ÷ 2 = 14(cm)', chk=lambda: 84 // 3 // 2),
       give=['kb2'], after='여행 가방 안에 길쭉한 **열쇠 몸통**이 들어 있어요! 뚜껑 안쪽에 작은 무늬도 보여요.', guide='둥근 유리 하나의 반지름을 구해 여행 가방을 열어 보세요.')
SO = O('sealO', '가방 안쪽 무늬', 'scrap', 74, 14, 46, 34, dict(t='달'), in_='trunk', keep=True, look='뚜껑 안쪽에 달 무늬와 글이 새겨져 있어요. "달은 **둥근 유리 하나의 지름**(cm)이다."', guide='열린 여행 가방을 다시 들여다보세요.')

R['scenes'][0]['objs'] = [X['clock'], X['shelf'], X['poster'], X['cart'], X['desk'], X['globe'], MB, MF, X['sdoor'], X['exit'], G]
R['scenes'][1]['objs'] = [X['memo'], X['mscrap'], X['record'], X['panel'], SS, X['case'], X['cdraw'], X['chest'], SB, SC, CR, GS, REP]
R['scenes'].append(dict(id='c', nm='비밀 이야기방', bg=dict(wall='#4A3F5C', floor='#5A4636', deco='brick'), objs=[LAMP, RBN, RB, GL, TR, SO, QU]))
R['flow'] = ['clock', 'shelf', 'cart', 'desk', 'graph', 'globe', 'ml+mr', 'mboard', 'poster', 'sdoor', 'case', 'record', 'panel', 'chest', 'memo', 'mscrap', 'cdraw', 'scale', 'repair', 'crate', 'gshelf',
             'lamp', 'ribbons', 'quilt', 'rbook', 'glass', 'trunk', 'kb1+kb2', 'mframe', 'sealS', 'sealB', 'sealO', 'exit']
