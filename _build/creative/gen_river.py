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

# ---------------- 쉬움: 지키는 이(노 젓기) + 짝 ----------------
FARM = lambda n='농부', k='farmer': I(n, k, r=1, g=1)
EASY_SRC = [
    P([FARM(), I('강아지', 'dog'), I('소시지', 'sausage')], 2, 0, [('강아지', '소시지')]),
    P([FARM('뱃사공', 'man'), I('고양이', 'cat'), I('생선', 'fish'), I('공', 'ball')], 2, 0, [('고양이', '생선')]),
    P([FARM(), I('여우', 'fox'), I('닭', 'hen'), I('곡식 자루', 'grain')], 2, 0, [('여우', '닭'), ('닭', '곡식 자루')]),
    P([FARM('뱃사공', 'man'), I('강아지', 'dog'), I('고양이', 'cat'), I('생선', 'fish')], 2, 0, [('강아지', '고양이'), ('고양이', '생선')]),
    P([FARM('할머니', 'grandma'), I('고양이', 'cat'), I('생선', 'fish'), I('쥐', 'mouse')], 3, 0, [('고양이', '생선'), ('고양이', '쥐')]),
    P([FARM(), I('토끼', 'rabbit'), I('당근', 'carrot'), I('공', 'ball')], 2, 0, [('토끼', '당근')]),
    P([FARM('뱃사공', 'man'), I('쥐', 'mouse'), I('치즈', 'cheese'), I('토끼', 'rabbit'), I('당근', 'carrot')], 3, 0, [('쥐', '치즈'), ('토끼', '당근')]),
    P([FARM('할머니', 'grandma'), I('여우', 'fox'), I('토끼', 'rabbit'), I('당근', 'carrot')], 2, 0, [('여우', '토끼'), ('토끼', '당근')]),
    P([FARM(), I('원숭이', 'monkey'), I('바나나', 'banana'), I('강아지', 'dog'), I('뼈다귀', 'bone')], 3, 0, [('원숭이', '바나나'), ('강아지', '뼈다귀')]),
    P([FARM('뱃사공', 'man'), I('곰', 'bear'), I('꿀단지', 'honey')], 2, 0, [('곰', '꿀단지')]),
    P([FARM(), I('닭', 'hen'), I('곡식 자루', 'grain'), I('강아지', 'dog'), I('소시지', 'sausage')], 3, 0, [('닭', '곡식 자루'), ('강아지', '소시지')]),
    P([FARM('할머니', 'grandma'), I('강아지', 'dog'), I('고양이', 'cat'), I('쥐', 'mouse')], 3, 0, [('강아지', '고양이'), ('고양이', '쥐')]),
    P([FARM(), I('고양이', 'cat'), I('쥐', 'mouse'), I('치즈', 'cheese')], 2, 0, [('고양이', '쥐'), ('쥐', '치즈')]),
    P([FARM('뱃사공', 'man'), I('토끼', 'rabbit'), I('당근', 'carrot'), I('여우', 'fox')], 3, 0, [('토끼', '당근'), ('여우', '토끼')]),
    P([FARM(), I('아이', 'kid', r=1, g=1), I('강아지', 'dog'), I('소시지', 'sausage'), I('고양이', 'cat')], 2, 0, [('강아지', '소시지'), ('강아지', '고양이')]),
    P([FARM('할머니', 'grandma'), I('강아지', 'dog'), I('뼈다귀', 'bone'), I('공', 'ball')], 2, 0, [('강아지', '뼈다귀')]),
    P([FARM('뱃사공', 'man'), I('원숭이', 'monkey'), I('바나나', 'banana'), I('곰', 'bear'), I('꿀단지', 'honey')], 3, 0, [('원숭이', '바나나'), ('곰', '꿀단지')]),
    P([FARM(), I('여우', 'fox'), I('닭', 'hen'), I('곡식 자루', 'grain')], 3, 0, [('여우', '닭'), ('닭', '곡식 자루')]),
    P([FARM('뱃사공', 'man'), I('쥐', 'mouse'), I('치즈', 'cheese'), I('공', 'ball'), I('곡식 자루', 'grain')], 2, 0, [('쥐', '치즈')]),
    P([FARM(), I('아이', 'kid', r=1, g=1), I('여우', 'fox'), I('닭', 'hen'), I('곡식 자루', 'grain')], 2, 0, [('여우', '닭'), ('닭', '곡식 자루')]),
    P([FARM('할머니', 'grandma'), I('강아지', 'dog'), I('여우', 'fox'), I('닭', 'hen')], 2, 0, [('강아지', '여우'), ('여우', '닭')]),
]

# ---------------- 보통: 무게 제한 + 노 젓는 이 ----------------
ROB = [('큰 로봇', 'robot3'), ('로봇', 'robot2'), ('꼬마 로봇', 'robot1'), ('아기 로봇', 'robot0')]
BOX = [('짐 상자', 'box'), ('수박', 'melon'), ('짐 가방', 'bag')]

def normal_pool(rng):
    out = []
    for _ in range(6000):
        nr = rng.choice([2, 2, 3, 3, 3]); nb = rng.choice([0, 0, 1, 1, 2]) if nr + 2 <= 5 else rng.choice([0, 1])
        if nr + nb < 3 or nr + nb > 5: continue
        step = rng.choice([10, 10, 5])
        ws = sorted((rng.randrange(2, 9) * 10 if step == 10 else rng.randrange(4, 18) * 5 for _ in range(nr)), reverse=True)
        bs = [rng.randrange(1, 5) * 10 if step == 10 else rng.randrange(2, 9) * 5 for _ in range(nb)]
        W = rng.choice(sorted(set([ws[0], ws[0] + ws[-1] - step, ws[-1] * 2, ws[0] + step, 100, 80])))
        if W < ws[0] or W >= sum(ws) + sum(bs): continue
        s = rng.choice([2, 3])
        its = []
        names = ROB[:] if nr <= 3 else ROB
        for i, w in enumerate(ws):
            n, k = names[min(i, 3)] if nr == 2 and i == 1 else names[i]
            its.append(I(n, k, w=w, r=1))
        if nr == 2: its[1] = I(*ROB[2], w=ws[1], r=1)   # 큰 로봇 + 꼬마 로봇
        # 무게가 같으면 이름이 겹치지 않게
        for j, w in enumerate(bs): n, k = BOX[j]; its.append(I(n, k, w=w))
        p = {'it': its, 's': s, 'W': W, 'x': []}
        m = solve(p)
        if m is None or not 5 <= m <= 13: continue
        out.append(p | {'m': m})
    return out

# ---------------- 도전: 무게 + 짝 ----------------
CASTS = [   # (지키는 이들, 동물·물건들, 될 수 있는 짝)
    ([('로봇 사공', 'robot2')], [('강아지', 'dog'), ('고양이', 'cat'), ('생선', 'fish'), ('소시지', 'sausage')], [('강아지', '고양이'), ('고양이', '생선'), ('강아지', '소시지')]),
    ([('로봇 사공', 'robot2')], [('여우', 'fox'), ('닭', 'hen'), ('곡식 자루', 'grain'), ('강아지', 'dog')], [('여우', '닭'), ('닭', '곡식 자루'), ('강아지', '여우')]),
    ([('농부', 'farmer')], [('고양이', 'cat'), ('쥐', 'mouse'), ('치즈', 'cheese'), ('생선', 'fish')], [('고양이', '쥐'), ('쥐', '치즈'), ('고양이', '생선')]),
    ([('뱃사공', 'man')], [('여우', 'fox'), ('토끼', 'rabbit'), ('당근', 'carrot'), ('닭', 'hen')], [('여우', '토끼'), ('토끼', '당근'), ('여우', '닭')]),
    ([('할머니', 'grandma')], [('곰', 'bear'), ('꿀단지', 'honey'), ('원숭이', 'monkey'), ('바나나', 'banana')], [('곰', '꿀단지'), ('원숭이', '바나나')]),
]
ROWERS = {'곰': 1, '원숭이': 1, '강아지': 1, '여우': 0}   # 도전에서 노를 저을 수 있는 동물(지키지는 못함)

def hard_pool(rng):
    out = []
    for _ in range(9000):
        gs, ani, prs = rng.choice(CASTS)
        k = rng.choice([3, 3, 4]); chosen = rng.sample(ani, k)
        names = {a for a, _ in chosen}
        pairs = [pr for pr in prs if pr[0] in names and pr[1] in names]
        if not pairs: continue
        if len(pairs) > 1 and rng.random() < .3: pairs = rng.sample(pairs, len(pairs) - 1)
        g = gs[0]; gw = rng.randrange(4, 9) * 10
        its = [I(g[0], g[1], w=gw, r=1, g=1)]
        for a, kk in chosen:
            w = rng.randrange(1, 7) * 10 if kk not in ('fish', 'sausage', 'cheese', 'carrot', 'grain', 'honey', 'banana', 'bone') else rng.randrange(1, 4) * 10
            its.append(I(a, kk, w=w, r=1 if ROWERS.get(a) and rng.random() < .6 else 0))
        rest = sorted(t['w'] for t in its[1:])
        W = rng.choice([gw + rest[0], gw + rest[-1], gw + rest[0] + rest[1], max(gw, rest[-1] + rest[0]) + 10, gw + 20])
        s = rng.choice([2, 3, 3])
        p = P(its, s, W, pairs)
        if W >= sum(t['w'] for t in its): continue
        m = solve(p)
        if m is None or not 7 <= m <= 17: continue
        out.append(p | {'m': m})
    return out

def pick(pool, n, rng, lo=None, prefer=None):
    seen, out = set(), []
    rng.shuffle(pool)
    if prefer: pool.sort(key=prefer)
    for p in pool:
        c = canon(p)
        if c in seen: continue
        seen.add(c); out.append(p)
        if len(out) >= n: break
    return out

def gen():
    rng = random.Random(20261205); data = {}
    easy = []
    for p in EASY_SRC:
        m = solve(p)
        if m is not None and 3 <= m <= 7: easy.append(p | {'m': m})
    data['easy'] = sorted(easy, key=lambda p: (p['m'], len(p['it'])))
    nor = normal_pool(rng)
    # 횟수마다 고르게
    byM = {}
    for p in nor: byM.setdefault(p['m'], []).append(p)
    sel, seen = [], set()
    while len(sel) < 20 and any(byM.values()):
        for m in sorted(byM):
            while byM[m]:
                p = byM[m].pop(0); c = canon(p)
                if c in seen: continue
                seen.add(c); sel.append(p); break
            if len(sel) >= 20: break
    data['normal'] = sorted(sel, key=lambda p: (p['m'], len(p['it'])))
    hp = hard_pool(rng)
    byM = {}
    for p in hp: byM.setdefault(p['m'], []).append(p)
    sel, seen = [], set()
    while len(sel) < 20 and any(byM.values()):
        for m in sorted(byM, key=lambda m: (m < 9, m)):   # 9번 이상을 먼저 채움
            while byM[m]:
                p = byM[m].pop(0); c = canon(p)
                if c in seen: continue
                seen.add(c); sel.append(p); break
            if len(sel) >= 20: break
    data['hard'] = sorted(sel, key=lambda p: (p['m'], len(p['it'])))
    return data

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
