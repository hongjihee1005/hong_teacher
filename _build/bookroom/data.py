"""책마다 글(<책>.txt)·문제(quiz_<책>.txt), 함께 쓰는 낱말 뜻(words.txt)을 읽고 점검해 책 자료로 바꿈. 책을 더하면 BOOKS에 한 줄(차례 = 책장 차례, 세 권씩 한 줄)"""
import re, sys
from pathlib import Path
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parent / 'town3d')); from ban import stop
rd = lambda n: (H / n).read_text(encoding='utf-8').splitlines()
wl = lambda s: [w.strip("'").lower() for w in re.findall(r"[A-Za-z']+", s.replace('’', "'")) if w.strip("'")]
# id: (제목, 우리말 제목, 한 줄 소개, 수준마다 [목소리 번호, 빠르기])
BOOKS = {
    'umbrella': ('An Umbrella for Anyone', '누구나 쓰는 우산', '비 오는 정류장에서 시작된 이야기', {1: (1, .82), 2: (1, .85), 3: (1, .9), 4: (4, .94), 5: (4, .97), 6: (8, .98)}),
    'berry': ('The Strawberry Mystery', '사라진 딸기', '옥상 텃밭의 작은 추리 이야기', {1: (1, .82), 2: (1, .85), 3: (1, .9), 4: (3, .94), 5: (3, .97), 6: (5, .98)}),
    'robot': ('The Slowest Robot in Town', '우리 동네에서 가장 느린 로봇', '늘 늦는 로봇 피코', {1: (0, .82), 2: (0, .85), 3: (0, .9), 4: (8, .94), 5: (8, .97), 6: (2, .98)}),
    'sound': ('The Sound Collector', '소리를 모으는 아이', '할머니의 빗소리 찾기', {1: (2, .82), 2: (2, .85), 3: (2, .9), 4: (1, .94), 5: (1, .97), 6: (4, .98)}),
    'moon': ('The Moon Is Not for Sale', '달은 팔지 않아요', '달을 파는 사람과 보리', {1: (6, .82), 2: (6, .85), 3: (6, .9), 4: (9, .94), 5: (9, .97), 6: (7, .98)}),
    'word': ('Two Words a Day', '하루에 두 낱말', '말이 다른 짝꿍 이야기', {1: (3, .82), 2: (3, .85), 3: (3, .9), 4: (5, .94), 5: (5, .97), 6: (8, .98)}),
    'bear': ('The Bear Who Stayed Awake', '잠들지 않은 곰', '눈이 보고 싶은 아기 곰', {1: (0, .82), 2: (0, .85), 3: (0, .9), 4: (2, .94), 5: (2, .97), 6: (3, .98)}),
    'lights': ('The Night the Lights Went Out', '불이 꺼진 밤', '정전된 아파트의 이웃들', {1: (7, .82), 2: (7, .85), 3: (7, .9), 4: (5, .94), 5: (5, .97), 6: (9, .98)}),
    'kite': ('The Eleventh Kite', '열한 번째 연', '자꾸 떨어지는 연과 공책', {1: (4, .82), 2: (4, .85), 3: (4, .9), 4: (0, .94), 5: (0, .97), 6: (1, .98)}),
    'tiger': ('The Tiger and the Persimmon', '호랑이와 곶감', '무엇이 호랑이보다 무서울까', {1: (3, .82), 2: (3, .85), 3: (3, .9), 4: (5, .94), 5: (5, .97), 6: (4, .98)}),
    'king': ('The King’s Twenty-Eight Letters', '임금님의 스물여덟 글자', '세종 대왕과 글자를 처음 읽는 아이', {1: (5, .82), 2: (5, .85), 3: (5, .9), 4: (8, .94), 5: (8, .97), 6: (2, .98)}),
    'stall': ('The Third Day of Lemonade', '레모네이드 가게 셋째 날', '값을 세 번 바꾼 두 아이', {1: (8, .82), 2: (8, .85), 3: (8, .9), 4: (1, .94), 5: (1, .97), 6: (9, .98)}),
    'blue': ('Only Blue Was Left', '파란 물감만 남은 날', '한 색으로 그린 저녁 하늘', {1: (2, .82), 2: (2, .85), 3: (2, .9), 4: (4, .94), 5: (4, .97), 6: (3, .98)}),
    'relay': ('The Last Runner', '마지막 주자', '느린 아이가 맡은 마지막 자리', {1: (6, .82), 2: (6, .85), 3: (6, .9), 4: (7, .94), 5: (7, .97), 6: (5, .98)}),
    'seen': ('Seen at 4:05', '읽음 4시 5분', '짧은 문자 한 줄의 오해', {1: (1, .82), 2: (1, .85), 3: (1, .9), 4: (0, .94), 5: (0, .97), 6: (6, .98)}),
    'tide': ('While the Sea Was Out', '바다가 나간 사이', '갯벌에서 쓴 관찰 공책', {1: (4, .82), 2: (4, .85), 3: (4, .9), 4: (3, .94), 5: (3, .97), 6: (8, .98)}),
    'voyage': ('The Spacecraft That Kept Going', '멈추지 않은 탐사선', '보이저 1호의 긴 여행', {1: (7, .82), 2: (7, .85), 3: (7, .9), 4: (9, .94), 5: (9, .97), 6: (0, .98)}),
    'well': ('The Shadow in the Well', '우물 속 그림자', '막대 하나로 지구를 잰 사람', {1: (9, .82), 2: (9, .85), 3: (9, .9), 4: (6, .94), 5: (6, .97), 6: (7, .98)}),
    'note': ('One Note', '단 한 번의 소리', '연주회의 트라이앵글', {1: (0, .82), 2: (0, .85), 3: (0, .9), 4: (2, .94), 5: (2, .97), 6: (1, .98)}),
    'jar': ('The Moon Jar', '달항아리', '반쪽 두 개를 이은 항아리', {1: (5, .82), 2: (5, .85), 3: (5, .9), 4: (3, .94), 5: (3, .97), 6: (4, .98)}),
    'lot': ('The Empty Lot', '빈터', '마을이 함께 정한 땅', {1: (2, .82), 2: (2, .85), 3: (2, .9), 4: (8, .94), 5: (8, .97), 6: (6, .98)}),
}
import os, json; _T = json.loads((H / 'voice/time.json').read_text()); BOOKS = {k: v for k, v in BOOKS.items() if k in _T or k in os.environ.get('ALL', '').split(',')}   # 만드는 중
# 책장의 분야(모든 책이 한 분야에 꼭 한 번)
FIELD = {'마음과 이웃': ['umbrella', 'robot', 'word', 'lights', 'seen'], '과학과 수학': ['berry', 'bear', 'kite', 'tide', 'voyage', 'well'], '사회와 옛이야기': ['moon', 'king', 'stall', 'lot', 'tiger'], '음악·미술·체육': ['sound', 'note', 'blue', 'jar', 'relay']}
FIELD = {k: [b for b in v if b in BOOKS] for k, v in FIELD.items()}; assert sorted(sum(FIELD.values(), [])) == sorted(BOOKS), '분야'
# 이름은 음성 인식이 잘 못 알아들어 따라 읽기에서 세지 않음
NAMES = 'sora juno hana pico dash han cho yuna bori lina benny jiho yoon nari teo danbi sejong choe manri jeong inji korea ruby max lin ara park haru mira leo dan kang jena suho minji mina sunny sua boram somi jae ko oh min voyager io titan jupiter saturn pluto linda morabito florida bach eratosthenes syene alexandria stadia beta alpha'.split()
qt = lambda e: re.sub(r'(^|[\s(])"', r'\1“', e.strip()).replace('"', '”').replace("'", '’')
def text(bk):
    B = {}; lv = 0
    for l in rd(bk + '.txt'):
        if l.startswith('= '): lv = int(l[2:]); B[lv] = []
        elif l.startswith('- '): B[lv].append([]); assert len(B[lv]) == int(l[2:])
        elif l.strip() and l[0] != '#': e, k = l.split(' | '); e = qt(e); B[lv][-1].append([e, k.strip()])
    assert len(B) == 6 and all(len(x) == 8 and all(x) for x in B.values()), bk
    return B
def quiz(bk):
    Q = {}; lv = 0
    for l in rd(f'quiz_{bk}.txt'):
        if l.startswith('= '): lv = int(l[2:]); Q[lv] = dict(q=[], w=None); continue
        if not l.strip() or l[0] == '#': continue
        c = [' / '.join(qt(y) for y in x.split(' / ')) for x in l.split(' | ')]
        if c[0] == 'W': Q[lv]['w'] = dict(q=c[1], ex=c[2].split(' / '), k=c[3])
        else: assert len(c) == 5 and len(c[2].split(' / ')) == 2, l; Q[lv]['q'].append(dict(q=c[0], a=c[1], x=c[2].split(' / '), k=c[3], p=int(c[4])))
    assert all(len(v['q']) == 4 and v['w'] for v in Q.values()) and len(Q) == 6, bk
    return Q
STD = dict(re.findall(r'^\[(\S+?)\]\s*(.+)$', (H.parent / 'changche/data/std2022.txt').read_text(encoding='utf-8'), flags=re.M))
def more():
    M = {}
    for l in rd('more.txt'):
        if l.startswith('= '): m = M[l[2:].strip()] = dict(f=[], s=[]); continue
        if not l.strip() or l[0] == '#': continue
        k, *c = l.split(' | ')
        if k == '교과': m['c'] = c[0]; m['s'] = [[x, STD[x]] for x in re.findall(r'\[(\S+?)\]', c[0])]   # 없는 번호면 여기서 멈춤
        elif k == '물음': m['q'] = c[0]
        elif k == '낱말': m['w'] = c[0].split()
        elif k == '사실': m['f'].append(c[0])
        elif k == '지어냄': m['z'] = c[0]
        elif k == '활동': assert len(c) == 4, l; m['a'] = [c[0], c[1], c[2].split(' / '), c[3]]
        else: raise SystemExit(l)
    for b in BOOKS: m = M[b]; assert all(m.get(k) for k in 'cqwfzas') and len(m['a'][2]) == 3, b
    return {b: M[b] for b in BOOKS}
def load():
    """{책: (글, 문제)}, 낱말 뜻"""
    W = {}
    for l in rd('words.txt'):
        if not l.strip() or l[0] == '#': continue
        m = re.match(r"([a-z']+(?:, [a-z']+)*) (.+)$", l); f = m[1].split(', ')
        for w in f: assert w not in W, w; W[w] = [f[0], m[2]]
    L = {b: (text(b), quiz(b)) for b in BOOKS}
    U = {w for B, _ in L.values() for x in B.values() for p in x for e, _ in p for w in wl(e)}; no = sorted(U - set(W)); assert not no, ('뜻이 없는 낱말', no); X = sorted(set(W) - U)
    if X: print('책에 없는 낱말', X)
    for B, Q in L.values(): stop([' '.join(e for e, _ in p) for x in B.values() for p in x] + [t for v in Q.values() for q in v['q'] for t in [q['q'], q['a'], *q['x']]] + [t for v in Q.values() for t in [v['w']['q'], *v['w']['ex']]])   # 절대 넣지 않는 말
    return L, W
if __name__ == '__main__':
    L, W = load()
    for b, (B, _) in L.items(): print(b, '문장', {k: sum(map(len, v)) for k, v in B.items()}, '낱말', {k: sum(len(wl(e)) for p in v for e, _ in p) for k, v in B.items()}, '가장 긴 쪽', {k: max(sum(len(wl(e)) for e, _ in p) for p in v) for k, v in B.items()})
    print('뜻', len(W))
