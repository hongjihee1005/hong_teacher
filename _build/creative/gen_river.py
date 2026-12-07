#!/usr/bin/env python3
"""창의수학게임 › 강 건너기 문제 만들기 (2026-12-05)

    python3 gen_river.py          # data/river.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_river.py check    # 다시 만들어 저장된 것과 같은지, 가장 적은 횟수가 맞는지, 겹치는 문제가 없는지 확인

규칙(모든 문제 같은 틀): 처음에는 모두 왼쪽 강가. 배에는 '자리 수'만큼, (무게 제한이 있으면) 무게의 합이 '실을 수 있는 무게' 이하로 탐.
    배에는 노를 저을 수 있는 것이 적어도 하나 있어야 건넘. 한 번 강을 건너는 것을 1번으로 셈.
    '함께 두면 안 되는 짝': 지키는 이(g)가 아무도 없는 강가에 짝 둘이 함께 있으면 안 됨(배가 닿아 있는 강가는 배에 탄 것도 그 강가에 있는 것으로 봄).
    모두 오른쪽 강가에 가면 성공.
문제: {it:[{n:이름, k:그림 종류, w:무게(0이면 무게 없음), r:노 젓기 1|0, g:지키는 이 1|0}], s: 배 자리 수, W: 실을 수 있는 무게(0 = 제한 없음),
       x:[[a, b, 약속을 어기면 일어나는 일]], m: 가장 적은 건너기 횟수}
단계: 쉬움 지키는 이 + 둘~넷(짝 금지), 3~7번 / 보통 무게 제한 + 노 젓는 이, 짝 없음 / 도전 무게 제한 + 짝 금지, 넷~다섯, 9번 이상을 섞음.
가장 적은 횟수는 상태(누가 어느 쪽 + 배 위치)를 너비 우선 탐색. check는 비트 묶음으로 따로 짠 탐색으로 다시 구해 견줌.
겹침: 이름을 빼고 구조(자리 수·무게 제한·저마다의 무게·노 젓기·지키기·짝)를 순서 바꿈까지 따져 같은 문제가 둘 있으면 안 됨.
"""
import json, random, sys, pathlib, itertools
from collections import deque
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

def batchim(w):
    c = w[-1]
    if '가' <= c <= '힣': return (ord(c) - 0xAC00) % 28 != 0
    return c in '013678LMN'

def jo(w, a, b): return w + (a if batchim(w) else b)

# 그림 종류 → (기본 이름)
EAT = {   # (먹는 쪽, 먹히는 쪽): 일어나는 일
    ('dog', 'sausage'): 'eat', ('cat', 'fish'): 'eat', ('mouse', 'cheese'): 'eat', ('rabbit', 'carrot'): 'eat',
    ('fox', 'hen'): 'eat', ('hen', 'grain'): 'eat', ('cat', 'mouse'): 'chase', ('dog', 'cat'): 'fight', ('monkey', 'banana'): 'eat',
    ('dog', 'bone'): 'eat', ('fox', 'rabbit'): 'chase', ('bear', 'honey'): 'eat', ('dog', 'fox'): 'fight',
}

def why(a, b):   # a, b: 등장 dict
    t = EAT.get((a['k'], b['k']))
    if t is None: a, b = b, a; t = EAT[(a['k'], b['k'])]
    if t == 'eat': return f"{jo(a['n'], '이', '가')} {jo(b['n'], '을', '를')} 먹어 버려요!"
    if t == 'chase': return f"{jo(a['n'], '이', '가')} {jo(b['n'], '을', '를')} 쫓아가요!"
    return f"{jo(a['n'], '과', '와')} {jo(b['n'], '이', '가')} 싸워요!"

def I(n, k, w=0, r=0, g=0): return {'n': n, 'k': k, 'w': w, 'r': r, 'g': g}

def P(items, s, W, pairs):
    """pairs: 이름 짝 목록"""
    idx = {it['n']: i for i, it in enumerate(items)}
    x = []
    for a, b in pairs:
        i, j = idx[a], idx[b]
        x.append([i, j, why(items[i], items[j])])
    return {'it': items, 's': s, 'W': W, 'x': x}

# ---------------- 탐색(생성용: 튜플 상태) ----------------
def bank_ok(p, side, where):
    on = [i for i in range(len(p['it'])) if where[i] == side]
    if any(p['it'][i]['g'] for i in on): return True
    return not any(where[a] == side and where[b] == side for a, b, _ in p['x'])

def solve(p):
    n = len(p['it']); start = (0,) * n + (0,); goal = (1,) * n + (1,)
    d = {start: 0}; q = deque([start])
    while q:
        u = q.popleft()
        if u == goal: return d[u]
        b = u[-1]; here = [i for i in range(n) if u[i] == b]
        for k in range(1, p['s'] + 1):
            for grp in itertools.combinations(here, k):
                if not any(p['it'][i]['r'] for i in grp): continue
                if p['W'] and sum(p['it'][i]['w'] for i in grp) > p['W']: continue
                v = list(u)
                for i in grp: v[i] = 1 - b
                v[-1] = 1 - b; v = tuple(v)
                if v in d: continue
                if not (bank_ok(p, 0, v) and bank_ok(p, 1, v)): continue
                d[v] = d[u] + 1; q.append(v)
    return None

# ---------------- 탐색(점검용: 비트 묶음, 따로 짬) ----------------
def solve2(p):
    n = len(p['it']); full = (1 << n) - 1
    R = sum(1 << i for i, t in enumerate(p['it']) if t['r']); G = sum(1 << i for i, t in enumerate(p['it']) if t['g'])
    X = [(1 << a) | (1 << b) for a, b, _ in p['x']]
    def safe(m): return bool(m & G) or all(m & x != x for x in X)
    subs = [m for m in range(1, full + 1) if bin(m).count('1') <= p['s'] and m & R
            and (not p['W'] or sum(p['it'][i]['w'] for i in range(n) if m >> i & 1) <= p['W'])]
    frontier = {(0, 0)}; seen = {(0, 0)}; step = 0   # (오른쪽에 있는 것, 배 위치)
    while frontier:
        if (full, 1) in frontier: return step
        nxt = set()
        for right, b in frontier:
            here = right if b else full ^ right
            for m in subs:
                if m & here != m: continue
                r2 = right ^ m
                if not (safe(r2) and safe(full ^ r2)): continue
                st = (r2, 1 - b)
                if st not in seen: seen.add(st); nxt.add(st)
        frontier = nxt; step += 1
    return None

def canon(p):
    n = len(p['it']); best = None
    for perm in itertools.permutations(range(n)):   # perm[새 자리] = 옛 자리
        inv = {o: i for i, o in enumerate(perm)}
        its = tuple((p['it'][o]['w'], p['it'][o]['r'], p['it'][o]['g']) for o in perm)
        xs = tuple(sorted(tuple(sorted((inv[a], inv[b]))) for a, b, _ in p['x']))
        key = (its, xs)
        if best is None or key < best: best = key
    return (p['s'], p['W'], best)

# ---------------- 등장 고르기(그림 종류마다 이름 하나) ----------------
NAME = {'dog': '강아지', 'cat': '고양이', 'fish': '생선', 'sausage': '소시지', 'mouse': '쥐', 'cheese': '치즈', 'rabbit': '토끼', 'carrot': '당근',
        'fox': '여우', 'hen': '닭', 'grain': '곡식 자루', 'monkey': '원숭이', 'banana': '바나나', 'bone': '뼈다귀', 'bear': '곰', 'honey': '꿀단지',
        'ball': '공', 'bucket': '양동이'}
ANIMAL_ROW = ('monkey', 'bear', 'dog')   # 노를 저을 수 있게 하는 동물(지키지는 못함)
FREE = ('ball', 'bucket')                 # 아무와도 짝이 아닌 물건
GUARD = [('농부', 'farmer'), ('뱃사공', 'man'), ('할머니', 'grandma')]

def rel(a, b): return (a, b) in EAT or (b, a) in EAT

def cast(k, edges, rowi, rng, tries=400):
    """k개 자리에 그림 종류를 골라 짝 = 정확히 edges(그 밖의 둘은 아무 관계 없음)가 되게. rowi: 노 젓는 동물 자리(없으면 None)"""
    kinds = list(NAME)
    es = {tuple(sorted(e)) for e in edges}
    for _ in range(tries):
        ch = []
        for i in range(k):
            pool = [x for x in kinds if x not in ch and (i != rowi or x in ANIMAL_ROW)
                    and all(rel(x, ch[j]) == ((j, i) in es) for j in range(i))]
            if not pool: break
            ch.append(rng.choice(pool))
        if len(ch) == k and all(rel(ch[a], ch[b]) for a, b in es): return ch
    return None

def graphs(k):   # k개 꼭짓점의 그래프(같은 모양은 하나만)
    allp = list(itertools.combinations(range(k), 2)); seen = set()
    for r in range(1, len(allp) + 1):
        for es in itertools.combinations(allp, r):
            key = min(tuple(sorted(tuple(sorted((pm[a], pm[b]))) for a, b in es)) for pm in itertools.permutations(range(k)))
            if key in seen: continue
            seen.add(key); yield list(es)

def easy_pool(rng):
    out = []
    for ng in (1, 2):
        for k in (2, 3, 4):
            if ng + k > 5: continue
            for es in graphs(k):
                for rowi in (None, 0):
                    for s in (2, 3):
                        out.append((ng, k, es, rowi, s))
    res = []
    for ng, k, es, rowi, s in out:
        gi = rng.randrange(3); gs = [GUARD[gi]] + ([('아이', 'kid')] if ng == 2 else [])
        ch = cast(k, es, rowi, rng)
        if ch is None: continue
        its = [I(n, kk, r=1, g=1) for n, kk in gs] + [I(NAME[x], x, r=1 if i == rowi else 0) for i, x in enumerate(ch)]
        p = P(its, s, 0, [(NAME[ch[a]], NAME[ch[b]]) for a, b in es])
        m = solve(p)
        if m is None or not 3 <= m <= 7: continue
        res.append(p | {'m': m})
    return res

# ---------------- 보통: 무게 제한 + 노 젓는 이 ----------------
ROB = [('빨강 로봇', 'robot-r'), ('파랑 로봇', 'robot-b'), ('노랑 로봇', 'robot-y')]
BOX = [('짐 상자', 'box'), ('수박', 'melon'), ('짐 가방', 'bag')]

def normal_pool(rng):
    out = []
    for _ in range(6000):
        nr = rng.choice([2, 2, 3, 3, 3]); nb = rng.choice([0, 0, 1, 1, 2]) if nr + 2 <= 5 else rng.choice([0, 1])
        if nr + nb < 3 or nr + nb > 5: continue
        step = rng.choice([10, 10, 5])
        ws = sorted((rng.randrange(2, 9) * 10 if step == 10 else rng.randrange(4, 18) * 5 for _ in range(nr)), reverse=True)
        BW = {10: [[10, 20, 30, 40], [10], [10, 20]], 5: [[10, 15, 20, 25, 30, 35, 40], [5, 10], [10, 15, 20]]}[step]   # 짐 상자·수박·짐 가방(말이 되는 무게)
        bs = [rng.choice(BW[j]) for j in range(nb)]
        W = rng.choice(sorted(set([ws[0], ws[0] + ws[-1] - step, ws[-1] * 2, ws[0] + step, 100, 80])))
        if W < ws[0] or W >= sum(ws) + sum(bs): continue
        s = rng.choice([2, 3])
        its = [I(ROB[i][0], ROB[i][1], w=w, r=1) for i, w in enumerate(ws)]
        for j, w in enumerate(bs): n, k = BOX[j]; its.append(I(n, k, w=w))
        p = {'it': its, 's': s, 'W': W, 'x': []}
        m = solve(p)
        if m is None or not 5 <= m <= 13: continue
        out.append(p | {'m': m})
    return out

# ---------------- 도전: 무게 + 짝 ----------------
WT = {'bear': [150, 180, 200], 'dog': [15, 20, 25, 30], 'fox': [10], 'monkey': [15, 20], 'cat': [5], 'rabbit': [5], 'hen': [5],
      'grain': [20, 30], 'honey': [10], 'fish': [5]}   # kg, 실제에 가깝게(쥐·치즈·바나나·뼈다귀·당근·소시지처럼 아주 가벼운 것은 무게 문제에 넣지 않음)

def hard_pool(rng):
    out = []
    for _ in range(60000):
        k = rng.choice([3, 3, 4])
        rowi = rng.choice([None, 0, 0])
        kinds = [x for x in NAME if x in WT]
        ch = rng.sample(kinds, k)
        if rowi is not None:
            ra = [x for x in ANIMAL_ROW if x not in ch and x in WT]
            if not ra: continue
            ch[0] = rng.choice(ra)
        if len(set(ch)) < k: continue
        es = [(a, b) for a, b in itertools.combinations(range(k), 2) if rel(ch[a], ch[b])]
        if not es: continue
        g = rng.choice(GUARD + [('로봇 사공', 'robot-b')]); gw = rng.choice([40, 50, 60, 70, 80] if g[1] == 'robot-b' else [60, 70, 80])
        its = [I(g[0], g[1], w=gw, r=1, g=1)]
        if k == 3 and rng.random() < .5: its.append(I('아이', 'kid', w=rng.choice([25, 30, 35]), r=1, g=1))   # 둘째 지키는 이
        for i, x in enumerate(ch):
            w = rng.choice(WT[x])
            its.append(I(NAME[x], x, w=w, r=1 if i == rowi else 0))
        rest = sorted(t['w'] for t in its[1:]); light = min(t['w'] for t in its if t['r'])
        W = rng.choice([gw + rest[0], gw + rest[-1], gw + rest[0] + rest[1], max(gw, rest[-1] + rest[0]) + 10, gw + 20, gw + 10, gw, gw + 5, light + rest[-1], light + rest[1]])
        if W < light: continue
        s = rng.choice([2, 3, 3, 3])
        if W >= sum(t['w'] for t in its): continue
        p = P(its, s, W, [(NAME[ch[a]], NAME[ch[b]]) for a, b in es])
        m = solve(p)
        if m is None or not 7 <= m <= 17: continue
        if solve(p | {'W': 0}) == m: continue   # 무게 제한이 실제로 길을 바꾸는 문제만
        out.append(p | {'m': m})
    return out

def spread(pool, n, order):   # 횟수마다 고르게, 같은 구조는 하나만
    byM = {}
    for p in pool: byM.setdefault(p['m'], []).append(p)
    sel, seen = [], set()
    while len(sel) < n and any(byM.values()):
        for m in sorted(byM, key=order):
            while byM[m]:
                p = byM[m].pop(0); c = canon(p)
                if c in seen: continue
                seen.add(c); sel.append(p); break
            if len(sel) >= n: break
    return sorted(sel, key=lambda p: (p['m'], len(p['it']), p['s']))

def gen():
    rng = random.Random(20261205)
    return {'easy': spread(easy_pool(rng), 20, lambda m: m),
            'normal': spread(normal_pool(rng), 20, lambda m: m),
            'hard': spread(hard_pool(rng), 20, lambda m: (m < 9, m))}

def check(data):
    bad, allc = [], {}
    for lv, ps in data.items():
        if not 12 <= len(ps) <= 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        for i, p in enumerate(ps, 1):
            m2 = solve2(p)
            if m2 != p['m']: bad.append(f'{lv} {i}: 가장 적은 횟수가 다름({p["m"]} / 탐색 {m2})')
            if not any(t['r'] for t in p['it']): bad.append(f'{lv} {i}: 노 젓는 이가 없음')
            if p['W'] and max(t['w'] for t in p['it'] if t['r']) > p['W']: pass
            if lv != 'easy' and not p['W']: bad.append(f'{lv} {i}: 무게 제한 없음')
            if lv in ('easy', 'hard') and not p['x']: bad.append(f'{lv} {i}: 짝 없음')
            if lv == 'easy' and not 3 <= p['m'] <= 7: bad.append(f'{lv} {i}: 횟수 범위')
            if lv == 'hard' and not 4 <= len(p['it']) <= 5: bad.append(f'{lv} {i}: 등장 수')
            names = [t['n'] for t in p['it']]
            if len(set(names)) != len(names): bad.append(f'{lv} {i}: 이름 겹침')
            c = canon(p)
            if c in allc: bad.append(f'{lv} {i}: {allc[c]}와 같은 문제')
            allc[c] = f'{lv} {i}'
        ms = [p['m'] for p in ps]
        if ms != sorted(ms): bad.append(f'{lv}: 쉬운 것부터가 아님')
    if not any(p['m'] >= 9 for p in data['hard']): bad.append('도전에 9번 이상 문제가 없음')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'river.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/river.json이 생성기와 다름 — python3 gen_river.py로 다시 만드세요')
        print('\n'.join(bad) or '강 건너기 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('강 건너기', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [(len(p['it']), p['s'], p['W'], p['m']) for p in v])
