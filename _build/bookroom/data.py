"""글 파일(umbrella.txt·words.txt·quiz.txt)을 읽고 점검해 책 자료로 바꿈"""
import re, sys
from pathlib import Path
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parent / 'town3d')); from ban import stop
rd = lambda n: (H / n).read_text(encoding='utf-8').splitlines()
wl = lambda s: [w.strip("'").lower() for w in re.findall(r"[A-Za-z']+", s.replace('’', "'")) if w.strip("'")]
def load():
    B = {}; lv = pg = 0
    for l in rd('umbrella.txt'):
        if l.startswith('= '): lv = int(l[2:]); B[lv] = []
        elif l.startswith('- '): B[lv].append([]); assert len(B[lv]) == int(l[2:])
        elif l.strip() and l[0] != '#': e, k = l.split(' | '); e = re.sub(r'(^|[\s(])"', r'\1“', e.strip()).replace('"', '”').replace("'", '’'); B[lv][-1].append([e, k.strip()])
    assert len(B) == 6 and all(len(x) == 8 and all(x) for x in B.values())
    W = {}
    for l in rd('words.txt'):
        if not l.strip() or l[0] == '#': continue
        m = re.match(r"([a-z']+(?:, [a-z']+)*) (.+)$", l); f = m[1].split(', ')
        for w in f: assert w not in W, w; W[w] = [f[0], m[2]]
    U = {w for x in B.values() for p in x for e, _ in p for w in wl(e)}; assert not U - set(W), sorted(U - set(W)); X = sorted(set(W) - U)
    if X: print('책에 없는 낱말', X)
    Q = {}; lv = 0
    for l in rd('quiz.txt'):
        if l.startswith('= '): lv = int(l[2:]); Q[lv] = dict(q=[], w=None); continue
        if not l.strip() or l[0] == '#': continue
        c = l.replace("'", '’').split(' | ')
        if c[0] == 'W': Q[lv]['w'] = dict(q=c[1], ex=c[2].split(' / '), k=c[3])
        else: assert len(c) == 5, l; Q[lv]['q'].append(dict(q=c[0], a=c[1], x=c[2].split(' / '), k=c[3], p=int(c[4])))
    assert all(len(v['q']) == 4 and v['w'] for v in Q.values()) and len(Q) == 6
    stop([' '.join(e for e, _ in p) for x in B.values() for p in x] + [t for v in Q.values() for q in v['q'] for t in [q['q'], q['a'], *q['x']]] + [t for v in Q.values() for t in [v['w']['q'], *v['w']['ex']]])   # 절대 넣지 않는 말
    return B, W, Q
if __name__ == '__main__':
    B, W, Q = load(); print('문장', {k: sum(map(len, v)) for k, v in B.items()}, '낱말', {k: sum(len(wl(e)) for p in v for e, _ in p) for k, v in B.items()}, '뜻', len(W))
