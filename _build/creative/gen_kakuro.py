#!/usr/bin/env python3
"""창의수학게임 › 덧셈 십자말(카쿠로) 문제 만들기 (2026-12-05)

    python3 gen_kakuro.py          # data/kakuro.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_kakuro.py check    # 다시 만들어 저장본과 같은지, 실마리 합이 맞는지,
                                   # 모든 답을 세어 하나뿐인지(따로 만든 되짚기 풀이기), 찍지 않고 풀리는지 확인

규칙: 흰 칸에 1~9. 가로·세로로 이어진 흰 칸 묶음(2칸 이상)의 합 = 그 묶음 앞 실마리 칸의 수, 한 묶음 안에 같은 수 없음.
판은 R×C(맨 윗줄·맨 왼쪽 줄은 늘 검은 칸). 실마리 칸에는 [세로 합, 가로 합](없으면 0).
쉬움 4×4·5×5(두 칸 묶음 위주, 작은 수) · 보통 5×5·6×6(세 칸 묶음) · 도전 7×7(네 칸 이상 묶음), 단계마다 20문제.
'찍지 않고' 풀리는 문제만 씀: 묶음마다 남은 후보로 합을 만드는 방법을 모두 따져 칸의 후보를 지우는 일만으로 모든 칸이 정해져야 함
(이렇게 정해지면 답은 저절로 하나뿐 — check는 되짚기 풀이기로 모든 답을 세어 한 번 더 확인).
쉬운 것부터: 후보 지우기를 되풀이한 횟수가 적고 칸이 적은 것부터.
"""
import json, random, sys, pathlib
from itertools import permutations
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

LEVELS = {
    'easy':   dict(sizes=[(4, 4), (4, 5), (5, 4), (5, 5), (5, 6), (6, 5)], black=(0.0, 0.35), maxrun=4, min2=0.5, maxd=6, minrun=0, iters=60, shape=3, pool=26),
    'normal': dict(sizes=[(5, 5), (6, 6), (6, 6)], black=(0.15, 0.35), maxrun=4, min2=0.0, maxd=9, minrun=0, need3=4, iters=250, shape=1, pool=40),
    'hard':   dict(sizes=[(7, 7)], black=(0.18, 0.34), maxrun=5, min2=0.0, maxd=9, minrun=4, need4=3, iters=400, shape=1, pool=26),
}

def runs_of(R, C, white):
    """[[셀들], 방향 'a'|'d', 실마리 칸] 목록"""
    out = []
    for r in range(R):
        c = 0
        while c < C:
            if white[r * C + c]:
                s = c
                while c < C and white[r * C + c]: c += 1
                out.append(([r * C + x for x in range(s, c)], 'a', r * C + s - 1))
            else: c += 1
    for c in range(C):
        r = 0
        while r < R:
            if white[r * C + c]:
                s = r
                while r < R and white[r * C + c]: r += 1
                out.append(([x * C + c for x in range(s, r)], 'd', (s - 1) * C + c))
            else: r += 1
    return out

def pattern(rng, R, C, L):
    """검은 칸 몇 개를 흩어 놓고, 너무 긴 묶음은 가운데를 검게 해서(한 칸짜리가 생기지 않는 자리) 나눔"""
    inner = [r * C + c for r in range(1, R) for c in range(1, C)]
    for _ in range(300):
        white = [r > 0 and c > 0 for r in range(R) for c in range(C)]
        lo, hi = L['black']
        for i in rng.sample(inner, round(rng.uniform(lo, hi) * len(inner) * 0.5)): white[i] = False
        for _ in range(40):
            rs = runs_of(R, C, white)
            short = [x for x in rs if len(x[0]) < 2]
            if short:   # 한 칸짜리: 그 칸을 검게
                white[short[0][0][0]] = False; continue
            long = [x for x in rs if len(x[0]) > L['maxrun']]
            if not long: break
            cs = rng.choice(long)[0]
            ok = [i for q, i in enumerate(cs) if q >= 2 and len(cs) - q - 1 >= 2]
            if not ok: ok = [cs[0], cs[-1]]
            white[rng.choice(ok)] = False
        rs = runs_of(R, C, white)
        if any(len(x[0]) < 2 or len(x[0]) > L['maxrun'] for x in rs): continue
        if any(not any(white[r * C:(r + 1) * C]) for r in (1, R - 1)) or any(not any(white[r * C + c] for r in range(R)) for c in (1, C - 1)): continue   # 가장자리 줄·칸이 모두 검으면 판이 작아짐
        cells = [i for i in range(R * C) if white[i]]
        if len(cells) < 0.5 * len(inner) or len(cells) < 4: continue
        if (len(inner) - len(cells)) / len(inner) > L['black'][1] + 0.1: continue
        seen = {cells[0]}; st = [cells[0]]   # 이어져 있어야 함
        while st:
            i = st.pop()
            for j in (i - C, i + C, i - 1 if i % C else -1, i + 1 if i % C < C - 1 else -1):
                if 0 <= j < R * C and white[j] and j not in seen: seen.add(j); st.append(j)
        if len(seen) != len(cells): continue
        n2 = sum(len(x[0]) == 2 for x in rs) / len(rs)
        if n2 < L['min2']: continue
        if L.get('need3') and sum(len(x[0]) == 3 for x in rs) < L['need3']: continue
        if L.get('need4') and sum(len(x[0]) >= 4 for x in rs) < L['need4']: continue
        return white, rs
    return None

def fill(rng, R, C, white, rs, maxd):
    cells = [i for i in range(R * C) if white[i]]
    runs_at = {i: [] for i in cells}
    for k, (cs, _, _) in enumerate(rs):
        for i in cs: runs_at[i].append(k)
    val = {}
    def go(idx):
        if idx == len(cells): return True
        i = cells[idx]; used = {val[j] for k in runs_at[i] for j in rs[k][0] if j in val}
        ds = [d for d in range(1, maxd + 1) if d not in used]; rng.shuffle(ds)
        for d in ds:
            val[i] = d
            if go(idx + 1): return True
            del val[i]
        return False
    return val if go(0) else None

def logic_solve(R, C, white, rs, sums):
    """찍지 않고 풀기: 묶음마다 후보로 합을 만드는 모든 방법을 따져 후보를 지움. (답 또는 None, 되풀이 횟수)"""
    dom, rounds = propagate(R, C, white, rs, sums)
    if dom and all(len(d) == 1 for d in dom.values()): return {i: next(iter(d)) for i, d in dom.items()}, rounds
    return None, rounds

from itertools import combinations
COMBO = {}
for _n in range(2, 10):
    for _c in combinations(range(1, 10), _n):
        COMBO.setdefault((_n, sum(_c)), []).append(sum(1 << d for d in _c))
_MEMO = {}

def run_allowed(t, doms):
    """묶음 하나: 칸마다 후보(비트) → 합 t를 만드는 방법에 쓰이는 수만 남긴 후보"""
    key = (t, doms)
    if key in _MEMO: return _MEMO[key]
    n = len(doms); allowed = [0] * n
    for M in COMBO.get((n, t), ()):
        if any(not (d & M) for d in doms): continue
        pick = [0] * n
        def go(p, left):
            if p == n:
                for q in range(n): allowed[q] |= pick[q]
                return
            m = doms[p] & left
            while m:
                b = m & -m; m ^= b
                pick[p] = b; go(p + 1, left ^ b)
        go(0, M)
    res = tuple(allowed); _MEMO[key] = res
    return res

def propagate(R, C, white, rs, sums):
    """후보를 지울 수 없을 때까지 되풀이. ({칸: 후보 집합}, 되풀이 횟수)"""
    dom = {i: 0b1111111110 for i in range(R * C) if white[i]}
    rounds = 0
    while True:
        rounds += 1; changed = False
        for k, (cs, _, _) in enumerate(rs):
            al = run_allowed(sums[k], tuple(dom[i] for i in cs))
            for q, i in enumerate(cs):
                nd = dom[i] & al[q]
                if nd != dom[i]: dom[i] = nd; changed = True
                if not nd: return None, rounds
        if not changed: break
    return {i: {d for d in range(1, 10) if m >> d & 1} for i, m in dom.items()}, rounds

def improve(rng, R, C, white, rs, val, maxd, iters):
    """찍지 않고 풀리도록 칸의 수를 하나씩 바꿔 봄(남은 후보 수가 줄거나 같으면 받아들임)"""
    runs_at = {i: [] for i in val}
    for k, (cs, _, _) in enumerate(rs):
        for i in cs: runs_at[i].append(k)
    def score(v):
        sums = [sum(v[i] for i in cs) for cs, _, _ in rs]
        dom, _ = propagate(R, C, white, rs, sums)
        return sum(len(d) - 1 for d in dom.values())
    cur = score(val); cells = sorted(val)
    for _ in range(iters):
        if cur == 0: return val
        i = rng.choice(cells); used = {val[j] for k in runs_at[i] for j in rs[k][0] if j != i}
        ds = [d for d in range(1, maxd + 1) if d not in used and d != val[i]]
        if not ds: continue
        old = val[i]; val[i] = rng.choice(ds); sc = score(val)
        if sc <= cur: cur = sc
        else: val[i] = old
    return val if cur == 0 else None

def count_solutions(R, C, white, rs, sums, cap=2):
    """따로 만든 되짚기 풀이기(후보 지우기 없이): 빈칸마다 넣을 수 있는 수(묶음에 아직 없고, 남은 칸으로 합을 채울 수 있는 수)를
    세어 가장 적은 칸부터 하나씩 넣어 보며 모든 답을 셈(cap개에서 멈춤)"""
    cells = [i for i in range(R * C) if white[i]]
    runs_at = {i: [] for i in cells}
    for k, (cs, _, _) in enumerate(rs):
        for i in cs: runs_at[i].append(k)
    val = {}; n = [0]
    def fits(k, d):
        cs = rs[k][0]; used = [val[j] for j in cs if j in val]
        if d in used: return False
        s = sum(used) + d; left = len(cs) - len(used) - 1
        free = sorted(x for x in range(1, 10) if x not in used and x != d)
        return s + sum(free[:left]) <= sums[k] <= s + sum(free[len(free) - left:]) if left else s == sums[k]
    def go():
        if n[0] >= cap: return
        best = None
        for i in cells:
            if i in val: continue
            cand = [d for d in range(1, 10) if all(fits(k, d) for k in runs_at[i])]
            if best is None or len(cand) < len(best[1]): best = (i, cand)
            if not cand: return
        if best is None: n[0] += 1; return
        i, cand = best
        for d in cand:
            val[i] = d; go(); del val[i]
    go()
    return n[0]

def puzzle(R, C, white, rs, val):
    s = [val.get(i, 0) for i in range(R * C)]
    clue = {}
    for cs, d, k in rs:
        clue.setdefault(k, [0, 0])[0 if d == 'd' else 1] = sum(val[i] for i in cs)
    return {'R': R, 'C': C, 's': s, 'k': [[k, v[0], v[1]] for k, v in sorted(clue.items())]}

def unpack(p):
    R, C = p['R'], p['C']; white = [v > 0 for v in p['s']]
    rs = runs_of(R, C, white); cl = {k: (d, a) for k, d, a in p['k']}
    sums = [cl.get(k, (0, 0))[0 if d == 'd' else 1] for _, d, k in rs]
    return R, C, white, rs, sums

def gen():
    rng = random.Random(20261205)
    data, seen = {}, set()
    for lv, L in LEVELS.items():
        cand = []; shapes = {}
        guard = 0
        while len(cand) < L['pool']:
            guard += 1
            if guard > 20000: sys.exit(f'{lv}: 문제를 {L["pool"]}개 만들지 못함 — LEVELS를 고치세요')
            R, C = rng.choice(L['sizes'])
            pt = pattern(rng, R, C, L)
            if not pt: continue
            white, rs = pt
            shp = str(R) + ''.join('1' if x else '0' for x in white)
            if shapes.get(shp, 0) >= L['shape']: continue
            val = fill(rng, R, C, white, rs, L['maxd'])
            if not val: continue
            val = improve(rng, R, C, white, rs, val, L['maxd'], L.get('iters', 60))
            if not val: continue
            p = puzzle(R, C, white, rs, val)
            key = json.dumps(p['k']) + str(p['R'])
            if key in seen: continue
            _, _, _, _, sums = unpack(p)
            sol, rounds = logic_solve(R, C, white, rs, sums)
            if not sol or any(sol[i] != val[i] for i in val): continue
            shapes[shp] = shapes.get(shp, 0) + 1; seen.add(key); cand.append((rounds, len(val), p))
        cand.sort(key=lambda x: (x[1] + 3 * x[0], x[1]))
        pick = {'easy': cand[:20], 'normal': cand[::2][:20], 'hard': cand[-20:]}[lv]
        data[lv] = [x[2] for x in sorted(pick, key=lambda x: (x[1] + 3 * x[0], x[1]))]
    return data

def check(data):
    bad = []
    for lv, ps in data.items():
        if len(ps) != 20: bad.append(f'{lv}: 문제가 20개가 아님')
        for i, p in enumerate(ps, 1):
            R, C, white, rs, sums = unpack(p)
            if any(white[i2] for i2 in range(C)) or any(white[r * C] for r in range(R)): bad.append(f'{lv} {i}: 맨 윗줄·왼쪽 줄에 흰 칸')
            if any(len(cs) < 2 for cs, _, _ in rs): bad.append(f'{lv} {i}: 한 칸짜리 묶음')
            for (cs, _, _), t in zip(rs, sums):
                v = [p['s'][j] for j in cs]
                if len(set(v)) != len(v) or sum(v) != t or not all(1 <= x <= 9 for x in v): bad.append(f'{lv} {i}: 묶음 합·같은 수가 틀림')
            keys = {k for _, _, k in rs}
            if {k for k, _, _ in p['k']} != keys: bad.append(f'{lv} {i}: 실마리 칸이 묶음과 맞지 않음')
            if count_solutions(R, C, white, rs, sums) != 1: bad.append(f'{lv} {i}: 답이 하나가 아님')
            sol, _ = logic_solve(R, C, white, rs, sums)
            if not sol or any(sol[j] != p['s'][j] for j in sol): bad.append(f'{lv} {i}: 찍지 않고는 풀리지 않음')
        lens = [len(cs) for p in ps for cs, _, _ in unpack(p)[3]]
        if lv == 'hard' and not any(n >= 4 for n in lens): bad.append('hard: 네 칸 묶음이 없음')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'kakuro.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/kakuro.json이 생성기와 다름 — python3 gen_kakuro.py로 다시 만드세요')
        print('\n'.join(bad) or '덧셈 십자말 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('덧셈 십자말', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
