"""과학 체험 모음·수학 탐구 모음·음악 모음·두뇌 놀이 모음·국어 한자 모음·수학 연습 모음·생각 세계시민 모음·차근차근 수학·과학·사회 모음 아티팩트 만들기(2026-12-26 선생님 요청, 개인 자료방 카드).
원본은 고치지 않고 사이트의 쪽을 그대로 복사하며 <head>에 shim만 넣음. 목록 글은 각 메뉴에서 저절로 읽음. 결과는 저장소에 두지 않음.
화면 틀과 shim은 3D 게임 모음(../games3d/)을 같이 씀. 새 자료가 생기면 cover/<이름>.webp(480x300 표지, node shots.js)도 더할 것.
사용: python3 -B _build/library/bundle/build.py sci|math|music|play|lang|drill|think|stepm|steps|stepc <폴더>   → 바뀐 파일만 아티팩트에 올림"""
import ast, base64, html, json, re, shutil, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[2]; G3 = H.parent / 'games3d'
SITE = dict(
    sci=dict(t='과학 체험 모음', gr=[0, 3, 4, 5, 6], top='#BFEBD6,#12382E', hot='#0B6B4C,#6FD9B0', ph='단원이나 실험 이름 찾기',
             m='초등 3~6학년 과학 실험 @N@가지를 모은 화면. 자석, 물의 상태 변화, 산과 염기 같은 실험을 3D 실험대에서 한 단계씩 해 보고 기록하거나, 진짜 재료로 만드는 차례를 본다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 온라인 과학 실험실, 가상 실험 모음.',
             f="실험 기록은 이 기기의 브라우저에만 남아요. 인쇄와 파일 저장은 위쪽 '사이트에서 열기'에서 할 수 있어요."),
    math=dict(t='수학 탐구 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#FFDD80,#4A3606', hot='#A1430B,#FFC46B', ph='이름이나 내용 찾기',
              m='초등 1~6학년 수학 활동 @N@가지를 모은 화면. 마방진과 칠교 같은 퍼즐, 수 모형과 각도기 같은 교구, 사고력 문제, 수학 마술, 어림하기, 장보기, 대칭 그림, 코딩이 있다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 온라인 수학 교구와 퍼즐 모음.',
              f="기록은 이 기기의 브라우저에만 남아요. 인쇄와 파일 저장은 위쪽 '사이트에서 열기'에서 할 수 있어요."))

SITE['music'] = dict(t='음악 모음', gr=[0, 3, 4, 5, 6], top='#E6D5FF,#34205C', hot='#6A2FB5,#C9A6FF', ph='주제나 작품 이름 찾기',
    m='초등 3~6학년 음악 수업 화면 @N@가지를 모은 화면. 오선과 계이름부터 화음, 장단, 악기까지 소리를 들으며 배우는 음악이론과, 오페라, 발레, 뮤지컬, 이야기 관현악, 국악 공연을 만나는 감상실이 있다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 음악 감상, 악기 소리, 악보 읽기 모음.',
    f="기록은 이 기기의 브라우저에만 남아요. 활동지 인쇄는 위쪽 '사이트에서 열기'에서 할 수 있어요. 피아노 소리: Salamander Grand Piano, Alexander Holm, CC BY 3.0. 악기 소리: VSCO 2 Community Edition, CC0.")

SITE['play'] = dict(t='두뇌 놀이 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#FFD2C2,#4F2113', hot='#B23A12,#FFA27F', ph='놀이 이름 찾기',
    m='초등학생이 배우고 겨루는 두뇌 놀이 @N@가지를 모은 화면. 체스, 바둑, 큐브를 처음부터 차례로 배우고, 오목, 오셀로, 장기, 사목을 컴퓨터나 친구와 두고, 스도쿠, 미로찾기, 틀린 그림 찾기, 컬러링을 학년별로 한다. 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 보드게임과 퍼즐 모음.',
    f="기록은 이 기기의 브라우저에만 남아요. 인쇄와 그림 저장은 위쪽 '사이트에서 열기'에서 할 수 있어요.")

SITE['lang'] = dict(t='국어 한자 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#C9DDFF,#17305C', hot='#1F56B8,#9CC0FF', ph='이름이나 내용 찾기',
    m='초등 1~6학년 국어와 한자 활동 @N@가지를 모은 화면. 글 속 단서로 사건을 푸는 읽기, 차례대로 쓰는 글쓰기, 받아쓰기와 맞춤법, 속담, 관용어, 사자성어, 8급부터 1급까지 한자, 한글과 영어 타자 연습이 있다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 국어 연습, 한자 급수, 타자 연습 모음.',
    f="기록은 이 기기의 브라우저에만 남아요. 인쇄는 위쪽 '사이트에서 열기'에서 할 수 있어요. 한자 획순: KanjiVG(CC BY-SA 3.0), Hanzi Writer data(Arphic Public License). 배정한자: 한국어문회.")

SITE['drill'] = dict(t='수학 연습 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#FFE08A,#4A3700', hot='#9A5200,#FFC46B', ph='이름이나 내용 찾기',
    m='초등 1~6학년 수학 연습 자료 @N@가지를 모은 화면. 기초연산 단계별 연습과 급수 시험, 날마다 새로 나오는 일일수학과 일일학습, 단원을 골라 하는 교과수학게임, 모둠 퀴즈쇼, 빙고와 도미노 같은 교실 놀이, 우리 반 그래프, 그림 수학 사전, 수학자 이야기가 있다. 학년과 갈래를 고르거나 이름을 찾아 누르면 바로 열린다. 연산 연습, 계산 연습, 수학 게임 모음.',
    f="기록은 이 기기의 브라우저에만 남아요. 학습지와 놀이판 인쇄는 위쪽 '사이트에서 열기'에서 할 수 있어요. 기초연산 급수와 합격 기준은 연습용으로 정한 것이에요.")

SITE['think'] = dict(t='생각 세계시민 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#BFE8D6,#0F3B30', hot='#0F6B52,#7FE0BE', ph='이름이나 책 제목 찾기',
    m='초등 생각하는 수업과 세계시민교육, 독서 자료 @N@가지를 모은 화면. 사고전략 23가지와 탐구 5단계, 교과별 사고전략, 세계시민교육 20주제, 주제마다 함께 읽을 책 목록, 학년별과 교과별 추천도서가 있다. 학년과 갈래를 고르거나 이름과 책 제목을 찾아 누르면 바로 열린다. 사고 루틴, 세계시민, 추천도서 모음.',
    f="쓴 글과 읽은 책 표시는 이 기기의 브라우저에만 남아요. 활동지와 독서 기록표 인쇄는 위쪽 '사이트에서 열기'에서 할 수 있어요. 사고전략은 하버드 Project Zero의 사고 루틴을 바탕으로 새로 쓴 안내예요.")

# 차근차근 시리즈는 과목마다 하나(2027-01-02 선생님 요청): stepm 수학 · steps 과학 · stepc 사회
SITE['stepm'] = dict(t='차근차근 수학 모음', gr=[0, 1, 2, 3, 4, 5, 6], top='#FFE2C2,#4A2B0C', hot='#A1430B,#FFC08A', ph='주제나 배울 내용 찾기',
    m='초등 1~6학년 수학을 말과 그림으로 차근차근 설명하는 수업 화면. 분수, 곱셈구구와 곱셈, 나눗셈, 소수, 약수와 배수, 약분과 통분, 분수의 덧셈 뺄셈 곱셈 나눗셈, 시계 보기와 시간까지 @L@차시가 @N@묶음으로 있고, 차시마다 알아보기, 함께 해요, 혼자 해요 차례로 목소리와 함께 나아간다.',
    f="소리를 켜고 배움을 누르면 시작해요.")
SITE['steps'] = dict(t='차근차근 과학 모음', gr=[0, 3, 4, 5, 6], top='#CFE6FF,#173553', hot='#1B5FA8,#93C5FF', ph='주제나 배울 내용 찾기',
    m='초등 3~6학년 과학을 말과 그림으로 차근차근 설명하는 수업 화면. 달과 계절, 힘과 속력, 소리와 빛, 한살이와 우리 몸, 땅과 날씨, 물질과 용액, 전기와 불, 동물과 식물까지 @L@차시가 @N@묶음으로 있고, 차시마다 알아보기, 함께 해요, 혼자 해요 차례로 목소리와 함께 나아간다.',
    f="소리를 켜고 배움을 누르면 시작해요. 우리 몸 그림: BodyParts3D, © 라이프사이언스 통합데이터베이스센터, CC BY-SA 2.1 일본. 지구와 달 사진: NASA.")
SITE['stepc'] = dict(t='차근차근 사회 모음', gr=[0, 4, 5, 6], top='#CFEBD9,#173F2C', hot='#1F6B45,#8FDCB2', ph='주제나 배울 내용 찾기',
    m='초등 4~6학년 사회를 말과 그림으로 차근차근 설명하는 수업 화면. 방위와 기호, 축척과 등고선, 우리 국토, 위도와 경도, 대륙과 대양, 선택과 생산, 시장경제, 경제성장과 무역, 민주주의와 선거, 국가기관까지 @L@차시가 @N@묶음으로 있고, 차시마다 알아보기, 함께 해요, 혼자 해요 차례로 목소리와 함께 나아간다.',
    f="소리를 켜고 배움을 누르면 시작해요. 지구 사진: NASA.")

def cards(d, skip=()):
    s = (ROOT / d / 'index.html').read_text('utf-8'); R = {}
    for m in re.finditer(r'<a ([^>]*class="card[^>]*)>(.*?)</a>', s, re.S):
        h = re.search(r'href="([\w-]+)\.html"', m[1])
        if not h or h[1] == 'index': continue
        t = [x.strip() for x in html.unescape(re.sub('<[^>]+>', '\n', m[2])).split('\n') if x.strip()]
        R.setdefault(h[1], t[1:])
    miss = {p.stem for p in (ROOT / d).glob('*.html')} - set(R) - {'index', *skip}
    assert not miss, f'{d} 메뉴에 없는 쪽: {miss}'
    return R
span = lambda s: (lambda n: (n[0], n[-1]))([int(x) for x in re.findall(r'\d', s)])

def sci():
    L = []
    for kind, f in (('탐구 실험관', 'explore'), ('만들기 공방', 'make')):
        for g in (3, 4, 5, 6):
            for i, t in cards(f'grade{g}/science/{f}').items():
                u = t[1]; d = re.sub(r'^\d학기 \d단원 · ', '', t[-1]).split(' — ')[0]
                L.append(dict(i=f'{f}{g}-{i}', n=t[0], k=kind, s=f'{g}학년 {kind}', a=g, z=g, w=u, d=d, p=f'grade{g}/science/{f}/{i}.html'))
    return L

def math():
    sys.path.insert(0, str(ROOT / '_build/creative')); import build as C, menu as M
    G = {g['id']: g for g in C.GAMES}; L = []; cards('project/creative')
    for c in C.CATS:
        for i in (c['games'].split() if isinstance(c['games'], str) else c['games']):
            r = [span(l['rec']) for l in G[i]['levels']]
            L.append(dict(i='creative-' + i, n=G[i]['title'], k='퍼즐', s='퍼즐: ' + c['nm'], a=min(r)[0], z=max(x[1] for x in r), w='세 단계', d=M.SHORT[i], p=f'project/creative/{i}.html'))
    TG = dict(pattern=(2, 6))
    for d, k in (('mathtools', '교구'), ('thinking', '사고력 문제'), ('magic', '수학 마술'), ('estimate', '어림하기'), ('lifemath', '생활 속 수학'), ('mathart', '수학 미술'), ('coding', '코딩')):
        for i, t in cards('project/' + d).items():
            p = ' · '.join(t[1:]).split(' · '); g = [x for x in p if re.search(r'\d(~\d)?학년', x)]
            a, z = span(re.search(r'\d(~\d)?학년', g[0])[0]) if g else (2, 6) if d == 'thinking' else (3, 6)
            de = p[0] if d != 'thinking' else ', '.join(p[:-1]); w = '15문제' if d == 'thinking' else ''
            L.append(dict(i=f'{d}-{i}', n=t[0], k=k, s=k, a=a, z=z, w=w, d=de, p=f'project/{d}/{i}.html'))
    return L

def music():
    def pick(f, *names):
        T = ast.parse((ROOT / f).read_text('utf-8')); return [next(ast.literal_eval(n.value) if n.value.__class__ is not ast.List else [{k.arg: ast.literal_eval(k.value) for k in c.keywords} for c in n.value.elts] for n in T.body if isinstance(n, ast.Assign) and n.targets[0].id == x) for x in names]
    GR, = pick('_build/music/build.py', 'GR'); GP, = pick('_build/music/menu.py', 'GROUPS'); L = []
    for i, t in cards('common/music').items():
        n = int(i[1:3]); a, z = span(GR[n]); g = next(x['name'] for x in GP if x['lo'] <= n <= x['hi'])
        L.append(dict(i=i, n=t[0], k='음악이론', s='음악이론: ' + g, a=a, z=z, w='', d=t[1], p=f'common/music/{i}.html'))
    h = (ROOT / 'common/listen/index.html').read_text('utf-8')
    for i, t in cards('common/listen').items():
        k = re.findall(r'<h2[^>]*>\S+ ([가-힣 ]+?) <small>', h[:h.rindex(i + '.html')])[-1]; p = t[1].split(' · '); a, z = span(p.pop())
        L.append(dict(i=i, n=re.sub('[「」]', '', t[0]), k=k, s=k, a=a, z=z, w='', d=', '.join(p), p=f'common/listen/{i}.html'))
    return L

def play():
    L = []; add = lambda i, n, k, d, p, a=1, z=6, s=None, w='', **o: L.append(dict(i=i, n=n.replace('마당 · ', '마당: '), k=k, s=s or k, a=a, z=z, w=w, d=d.replace(' → ', ', '), p=p, **o))
    # 인쇄만 하는 쪽(바둑 종이판·수업 계획, 큐브 카드)은 아티팩트에서 인쇄가 막혀 있어 뺌
    ch = cards('special/chess')
    for i, t in ch.items(): p = t[1].split(' · '); add('chess-' + i, '체스 ' + t[0], '체스', p[0], f'special/chess/{i}.html', w=p[1].split(' + ')[0])
    for i, t in ch.items(): add('chessclass-' + i, t[0], '체스', '선생님이 칠판에서 한 장면씩 넘기고, 학생이 판을 눌러 풀기', f'special/chess/class/{i}.html', s='체스: 전자칠판 수업 판')
    for i, t in cards('special/baduk', ('plan', 'print', 'league')).items():
        if i[0] == 'm': p = t[1].split(' · '); add('baduk-' + i, '바둑 ' + t[0], '바둑', p[0], f'special/baduk/{i}.html')
    add('baduk-league', '바둑 반 대회 점수판', '바둑', '리그전, 토너먼트, 조 1등 결승', 'special/baduk/league.html')
    for i, t in cards('special/cube').items():
        if i != 'cards': add('cube-' + i, ('큐브 ' if i[0] == 'm' and i[1:].isdigit() else '') + t[0], '큐브', t[1].split(' · ')[0], f'special/cube/{i}.html', u=1)   # u: 학년을 정해 두지 않은 자료
    for i, t in cards('break/board').items(): add('board-' + i, t[0], '겨루기', t[1].split(' · ')[0], f'break/board/{i}.html', 3 if i == 'janggi' else 1, s='컴퓨터나 친구와 겨루기', w='10단계')
    for i, t in cards('project/mathboard').items(): a, z = span(re.search(r'추천 ([\d~]+)학년', t[1])[1]); add('mboard-' + i, t[0], '겨루기', t[1].split(' · ')[0], f'project/mathboard/{i}.html', a, z, s='컴퓨터나 친구와 겨루기', w='10단계')
    for d, n in (('sudoku', '스도쿠'), ('maze', '미로찾기'), ('spot', '틀린 그림 찾기'), ('coloring', '컬러링')):
        for i, t in cards('break/' + d).items(): add(f'{d}-{i}', f'{n} {t[0]}', n, t[1].replace(' · ', ', '), f'break/{d}/{i}.html', int(i[1]), int(i[1]))
    return L

def lang():
    L = []; add = lambda i, n, k, d, p, a=1, z=6, w='', **o: L.append(dict(i=i, n=n, k=k, s=k, a=a, z=z, w=w, d=d.replace(' · ', ', '), p=p, **o))
    for g in range(1, 7): add(f'detective-g{g}', f'글 탐정 사무소 {g}학년', '읽기와 쓰기', '글 속 단서 문장을 찾아 사건 풀기', f'project/detective/index.html#g{g}', g, g)
    for g, d in ((3, '의견, 마음, 관찰한 일을 전하는 글'), (4, '제안하는 글, 조사한 것을 알리는 글, 문단으로 소개하는 글'), (5, '주장하는 글, 견주어 설명하는 글, 다녀온 곳의 감상을 쓰는 글'), (6, '반대 의견에도 답하는 논설문, 카드뉴스, 나를 돌아보는 글')): add(f'writing-g{g}', f'글쓰기 공방 {g}학년', '읽기와 쓰기', d, f'project/writing/index.html#g{g}', g, g)
    for g, d in ((1, '그림을 보고 한 문장 쓰기, 그림일기'), (2, '겪은 일을 쓰는 글, 소개하는 글')): add(f'writing-g{g}', f'글쓰기 첫걸음 {g}학년', '읽기와 쓰기', d, f'project/writing/first.html#g{g}', g, g)
    for i, t in cards('common/dictation').items(): g = int(i[1]); add('dictation-' + i, '받아쓰기·맞춤법 ' + t[0], '받아쓰기·맞춤법', t[1].split(' · ')[0].replace('·', ', '), f'common/dictation/{i}.html', g, g, '35단계')
    for i, t in cards('common/words').items():
        a, z = span(re.search(r'추천 ([\d~]+)학년', (ROOT / f'common/words/{i}.html').read_text('utf-8'))[1]); add('words-' + i, t[0], '속담·관용어·사자성어', t[1].split(' 150개')[0], f'common/words/{i}.html', a, z, '150개')
    for i, t in cards('common/hanja').items():
        o = dict(zip('az', span(t[1]))) if '학년' in t[1] else dict(u=1); add('hanja-' + i, '한자 ' + t[0], '한자 급수', t[2], f'common/hanja/{i}.html', w='' if '학년' in t[1] else t[1], **o)
    for i, t in cards('common/typing').items(): add('typing-' + i, t[0], '타자 연습', t[1], f'common/typing/{i}.html', u=1)
    return L

def drill():
    L = []; add = lambda i, n, k, d, p, a=1, z=6, w='', **o: L.append(dict(i=i, n=n, k=k, s=k, a=a, z=z, w=w, d=d.replace(' · ', ', '), p=p, **o))
    AR = dict(add=(1, 3), sub=(1, 3), mul=(2, 4), div=(3, 4), mix=(5, 5), factor=(5, 5), frac=(3, 6), dec=(3, 6), more=(3, 6))
    for i, t in cards('common/arith').items():
        d, _, w = t[1].rpartition(' · '); p = f'common/arith/{i}.html'
        if i[0] == 'g': g = int(i[1]); add('arith-' + i, f'기초연산 {g}학년', '기초연산', '그 학년에서 주로 배우는 계산을 단계대로', p, g, g, re.search(r'\d+단계', t[1])[0])
        elif i == 'rank': add('arith-rank', '기초연산 급수 시험', '기초연산', '12급부터 1급까지, 급마다 20문제 시험 20회', p)
        else: add('arith-' + i, t[0], '기초연산', d, p, *AR[i], w)
    L.sort(key=lambda g: (g['i'][6] != 'g' or not g['i'][7:].isdigit(), 0))
    for i, t in cards('project/daily').items(): g = int(i[1]); add('daily-' + i, f'일일수학 {g}학년', '날마다 연습', t[1], f'project/daily/{i}.html', g, g, '하루 10문제')
    for i, t in cards('common/study').items(): g = int(i[1]); add('study-' + i, f'일일학습 {g}학년', '날마다 연습', t[1], f'common/study/{i}.html', g, g)
    for i, t in cards('project/mathgame').items(): g = int(i[1]); add('mathgame-' + i, f'교과수학게임 {g}학년', '교과수학게임', t[1], f'project/mathgame/{i}.html', g, g, '게임 20가지')
    for i, t in cards('project/quizshow').items():
        if i == 'my': add('quiz-my', t[0], '교실에서 함께', t[1], 'project/quizshow/my.html', u=1)
        else: add('quiz-' + i, '퀴즈쇼 ' + t[0].replace(' · ', ' '), '교실에서 함께', t[1].split(' (')[0], f'project/quizshow/{i}.html', *span(t[0].split('학년')[0]), '25문제')
    for i, t in cards('project/mathplay').items(): add('mathplay-' + i, t[0], '교실에서 함께', t[1].split(' · ')[0], f'project/mathplay/{i}.html', *span(re.search(r'추천 ([\d~]+)학년', t[1])[1]))
    for i, t in cards('project/classgraph').items(): i == 'sheet' or add('graph-' + i, t[0], '교실에서 함께', t[1], f'project/classgraph/{i}.html', 2 if i == 'survey' else 3, 6)
    for i, n, d in (('book', '그림 수학 사전 팝업북', '피자 가게, 은행, 캠핑장처럼 장소에서 솟아오르는 낱말 그림 보기'), ('quiz', '수학 낱말 맞히기', '뜻이나 그림을 보고 알맞은 낱말 고르기')): add('mathdict-' + i, n, '그림 수학 사전', d, f'project/mathdict/{i}.html', w='낱말 115개')
    for i, t in cards('project/mathpeople').items(): y, d, h = t[1].split(' · ', 2); add('people-' + i, t[0], '수학자 이야기', d + ' · ' + h, f'project/mathpeople/{i}.html', w=y, u=1)
    return L

def think():
    sys.path.insert(0, str(ROOT / '_build/strategy')); from data_routines import R; from data_more import STAGES
    L = []; add = lambda i, n, k, d, p, s='', a=1, z=6, w='', **o: L.append(dict(i=i, n=n, k=k, s=s or k, a=a, z=z, w=w, d=d.replace(' · ', ', '), p=p, **o)); T = '사고전략'
    add('guide', '사고전략, 이렇게 시작해요', T, '사고전략이 무엇인지, 어떻게 시작하는지', 'thinking/guide.html', '시작 안내와 탐구 5단계', u=1)
    for g in STAGES: add(f"stage-{g['n']}", g['name'], T, g['q'], f"thinking/stage/{g['id']}.html", '시작 안내와 탐구 5단계', w=f"탐구 {g['n']}단계", u=1)
    for g in R: add('r-' + g['id'], g['ko'].split('(')[0], T, g['one'].removesuffix(' 사고전략'), f"thinking/routines/r-{g['id']}.html", '사고전략 23가지', w=f"{g['stage']}단계, {g['time'].split('(')[0]}", u=1)
    for i, n in dict(korean='국어', math='수학', social='사회', science='과학', moral='도덕', practical='실과', pe='체육', music='음악', art='미술', english='영어').items():
        add('subject-' + i, n + ' 수업과 사고전략', T, '추천 사고전략, 수업 예시와 발문, 활동지', f'thinking/subject/{i}.html', '교과별 사고전략', u=1)
    G = cards('project/global'); bk = json.loads((ROOT / '_build/gced-books/data/books.json').read_text('utf-8'))
    for i, t in G.items(): add('global-' + i[:3], t[0], '세계시민교육', t[1], f'project/global/{i}.html', '세계시민교육 20주제', 3, 6)
    for a, b in ((1, 'low'), (3, 'mid'), (5, 'high')):
        for i, t in G.items():
            B = [x['title'] for x in bk if x['topic'] == i[:3] and x['band'] == b]; assert B, (i, b)
            add(f'books-{i[:3]}-{b}', '책: ' + t[0], '함께 읽을 책', ', '.join(B), f'project/gced-books/{i}/{b}.html', f'세계시민 주제마다 함께 읽을 책 {a}·{a + 1}학년', a, a + 1, f'{len(B)}권')
    for i, t in cards('project/reading').items():
        n, _, d = t[1].partition(' — ')
        if i == 'orgs': add('reading-orgs', t[0], '추천도서', d, 'project/reading/orgs.html', u=1)
        else: add('reading-' + i, t[0] + ' 추천도서', '추천도서', d.rstrip(' …'), f'project/reading/{i}.html', w=n.split(' · ')[0], **(dict(zip('az', span(t[0]))) if i[0] == 'g' else {}))
    return L

def _steps(nm):
    sys.path.insert(0, str(ROOT / '_build/home')); import prog; L = []
    for d, im, _, Q, *N in getattr(prog, nm):
        N = N[0] if N else {'u2': '5학년 약수와 배수', 'u4': '5학년 약분과 통분'}
        k = Path(d).name; n = [x.rsplit('-', 1)[0] for x in json.loads((ROOT / d / 'scenes.json').read_text('utf-8'))]; t = re.search('<title>([^·<]+)', (ROOT / d / 'index.html').read_text('utf-8'))[1].strip()
        for q, w in Q.items(): g, x = N[q].split('학년 ', 1) if q in N else (q[0], f'{t[5:]} {q[2]}학기'); L.append(dict(i=f'step-{k}-{q}', n=x, k=t.replace('차근차근 ', ''), s=t, a=int(g), z=int(g), w=f'{n.count(q)}차시', d=w, p=f'{d}/index.html#{q}'))
    return L
def stepm(): return _steps('ST')
def steps(): return _steps('STK')
def stepc(): return _steps('STS')

def main(kind, out):
    out = Path(out); c = SITE[kind]; L = globals()[kind](); assert not out.exists() or (out / 'cover.js').exists() or not any(out.iterdir()), '다른 폴더'
    shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True); CV = {}
    shim = (G3 / 'shim.js').read_text('utf-8'); a = "a.href=new URL(h,S+P).href"; assert shim.count(a) == 1
    # 이 묶음에 있는 다른 쪽으로 가는 링크는 묶음 안에서 엶
    shim = shim.replace(a, "var q=new URL(h,S+P).href.slice(S.length).split(/[?#]/)[0];if(parent!==window&&@IN@.indexOf(q)>=0){e.preventDefault();e.stopPropagation();parent.postMessage({g3:q},'*');return}" + a)
    shim += (H / 'shim_more.js').read_text('utf-8')
    for g in L:
        p0 = g['p'].split('#')[0]; o = out / p0; o.parent.mkdir(parents=True, exist_ok=True); s = (ROOT / p0).read_text('utf-8'); m = re.search(r'<head[^>]*>', s)
        near = [x['p'].split('#')[0] for x in L if Path(x['p']).parent.parent == Path(g['p']).parent.parent]
        o.write_text(s[:m.end()] + '<script>' + shim.replace('@PATH@', p0).replace('@IN@', json.dumps(near)) + '</script>' + s[m.end():], 'utf-8')
        f = H / 'cover' / (g['i'] + '.webp')
        if f.exists(): CV[g['i']] = 'data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode()
        else: print('[알림] 표지 없음:', g['i'])
    if kind == 'math': shutil.copytree(ROOT / 'project/mathtools/media', out / 'project/mathtools/media')
    if kind == 'math': shutil.copytree(ROOT / 'project/lifemath/img', out / 'project/lifemath/img', ignore=shutil.ignore_patterns('h-*'))   # h-는 메뉴에만 쓰는 그림
    if kind == 'play': shutil.copytree(ROOT / 'break/board/media', out / 'break/board/media')
    if kind == 'play': shutil.copytree(ROOT / 'special/baduk/img', out / 'special/baduk/img')
    if kind == 'drill':   # 쪽 밖에 있는 그림 : 수학 사전의 장소, 수학자의 장소, 퀴즈쇼에 가려진 속담 그림
        for x in ('mathdict', 'mathpeople'): shutil.copytree(ROOT / 'project' / x / 'img', out / 'project' / x / 'img', ignore=shutil.ignore_patterns('wide.webp', 'tall.webp', *(['t-*'] if x == 'mathdict' else [])))   # 메뉴에만 쓰는 그림은 뺌
        (out / 'common/words/img').mkdir(parents=True, exist_ok=True)
        for n in {n for f in (out / 'project/quizshow').glob('*.html') for n in re.findall(r'"(p\d{3})"', f.read_text('utf-8'))}: shutil.copy(ROOT / f'common/words/img/{n}.webp', out / 'common/words/img')
    for d in dict(music=('common/music', 'common/listen'), lang=('common/typing',), think=('project/global',)).get(kind, ()): shutil.copytree(ROOT / d / 'img', out / d / 'img', ignore=shutil.ignore_patterns('s', 'c-*', 'books.webp') if kind == 'think' else None)
    if kind == 'lang':   # 말 그림 450장은 낱낱이 올리면 너무 많아 영역마다 글 파일 하나로 묶음
        for x in ('proverb', 'idiom', 'saja'):
            o = out / f'common/words/{x}.html'; s = o.read_text('utf-8'); a = "'<img src=\"img/' + W.area[0] + ('00' + (i + 1)).slice(-3) + '.webp\""; assert s.count(a) == 1 and s.count('img/') == 1, x
            s = s.replace(a, "'<img src=\"' + WIMG[i] + '\"").replace('</head>', f'<script src="{x}-img.js"></script></head>', 1); o.write_text(s, 'utf-8')
            F = sorted((ROOT / 'common/words/img').glob(x[0] + '[0-9]*.webp')); assert len(F) == 150, (x, len(F))
            (out / f'common/words/{x}-img.js').write_text('window.WIMG=' + json.dumps(['data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode() for f in F], indent=0), 'utf-8')
    if kind in ('stepm', 'steps', 'stepc'):   # 그림이 530장이라 묶음마다 pic.js 하나로 모으고, 화면이 부르는 주소를 그때그때 blob 주소로 바꿈
        for d in {str(Path(g['p'].split('#')[0]).parent) for g in L}:
            shutil.copytree(ROOT / d / 'sprites', out / d / 'sprites'); shutil.copy(ROOT / d / 'scenes.json', out / d)
            I = {str(f.relative_to(ROOT / d)): base64.b64encode(f.read_bytes()).decode() for f in sorted((ROOT / d / 'img').rglob('*')) if f.is_file()}
            (out / d / 'pic.js').write_text('window.PIC=' + json.dumps(I, indent=0), 'utf-8')
            o = out / d / 'index.html'; h = o.read_text('utf-8'); a = re.search('<head[^>]*>', h).end()
            h = h[:a] + '<script src="pic.js"></script><script>' + (H / 'steps_pic.js').read_text('utf-8') + '</script>' + re.sub(r'(<img[^>]*? src=")(img/[\w./-]+)"', lambda m: f'{m[1]}data:image/png;base64,{I[m[2]]}"', h[a:]); o.write_text(h, 'utf-8')
    if kind == 'music':
        for x in ('piano', 'orch'): shutil.copytree(ROOT / 'common/lib' / x, out / 'common/lib' / x, ignore=shutil.ignore_patterns('*.txt'))
    if not kind.startswith('step'): (out / 'common/lib').mkdir(parents=True, exist_ok=True); shutil.copy(ROOT / 'common/lib/three.min.js', out / 'common/lib')
    shutil.copy(ROOT / '_build/logo/logo96.webp', out / 'logo.webp')
    s = (G3 / 'page.html').read_text('utf-8')
    def rp(a, b, n=1):
        nonlocal s; assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
    rp('3D 게임 모음', c['t'], 2); s = re.sub(r'(<meta name="claude:search" content=")[^"]*', lambda m: m[1] + c['m'], s)
    rp('light-dark(#BFE3FF,#16324D)', f"light-dark({c['top']})"); rp('light-dark(#C8371B,#FF9478)', f"light-dark({c['hot']})")
    rp('게임 이름이나 내용 찾기', c['ph']); rp('aria-label="게임 찾기"', 'aria-label="자료 찾기"')
    s = re.sub(r'<p><a href="#guide".*?</p>', '', s)   # 3D 놀이 설명서는 3D 게임 모음에만 있음
    s = re.sub(r'<p>놀이 기록은.*?</p>', '<p>' + c['f'] + '</p>', s)
    (out / 'cover.js').write_text('window.CV=' + json.dumps(CV, indent=0), 'utf-8')
    rp('.c:hover b{', '.c{align-self:start}.c span:last-child{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.c:hover b{'); rp("'g3-", f"'{kind}-", 5); rp(f"'{kind}-close'", "'g3-close'")
    rp('[0,1,2,3,4,5,6].map', json.dumps(c['gr']) + '.map'); rp('KD.map(k=>{const l=L.filter(g=>g.k===k)', '[...new Set(G.map(g=>g.s))].map(k=>{const l=L.filter(g=>g.s===k)')
    rp('${gt(g)}, ${g.w}', "${[gt(g),g.w].filter(Boolean).join(', ')||g.k}"); rp('맞는 게임이 없어요', '맞는 자료가 없어요')
    rp("addEventListener('message',e=>{", "addEventListener('message',e=>{const w=e.data&&e.data.g3&&$('f')&&e.source===$('f').contentWindow&&G.find(g=>g.p.split('#')[0]===e.data.g3);if(w){location.hash=w.i;return}\n ")
    rp('@L@', str(sum(int(g['w'][:-2]) for g in L))) if '@L@' in s else None; rp('@N@', str(len(L)), s.count('@N@')) if '@N@' in s else None; rp('@DATA@', json.dumps(L, ensure_ascii=False).replace('<', '\\u003c'))
    if kind in ('play', 'lang', 'drill', 'think'): rp("const gt=g=>", "const gt=g=>g.u?'':g.a===1&&g.z===6?'모든 학년':")
    (out / 'index.html').write_text(s, 'utf-8'); print(c['t'], len(L), out)

if __name__ == '__main__': main(*sys.argv[1:])
