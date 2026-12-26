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
}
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
