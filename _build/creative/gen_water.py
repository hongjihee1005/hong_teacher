#!/usr/bin/env python3
"""창의수학게임 › 물통 옮기기 문제 만들기 (2026-12-05)

    python3 gen_water.py          # data/water.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_water.py check    # 다시 만들어 저장된 것과 같은지, 가장 적은 횟수가 맞는지 확인

규칙: 눈금 없는 물통(들이는 자연수 L, 12 L 이하, 한 문제 안에서 서로 다름).
    수도꼭지가 있으면 '가득 채우기'·'비우기'를 할 수 있고, 없으면 물을 더 넣거나 버릴 수 없음.
    '붓기 A→B'는 B가 가득 차거나 A가 빌 때까지 부음. 한 번의 채우기·비우기·붓기를 1번으로 셈.
문제: {c: [들이…], s: [처음 물의 양…], t: 1(수도꼭지 있음)|0, g: {k:'any'|'two', v: L}, m: 가장 적은 횟수}
    g.k 'any' = 어느 한 통에 v L가 담기면 성공, 'two' = 두 통에 v L씩 담기면 성공(나누기, 수도꼭지 없음).
단계: 쉬움 통 2개·수도꼭지·처음 빈 통, 2~4번 / 보통 통 2개·수도꼭지, 5~8번 /
    도전 수도꼭지 없는 통 3개 나누기 10문제 + 수도꼭지 있는 통 2~3개 10~15번 10문제. 단계마다 20문제, 가장 적은 횟수 작은 것부터.
check는 생성에 쓴 '모든 상태 거리 표'와 다르게, 문제마다 따로 너비 우선 탐색을 해서 가장 적은 횟수를 견줌.
"""
import json, random, sys, pathlib, itertools
from collections import deque
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
MAXC = 12

def moves(c, s, tap):
    n = len(c)
    for i in range(n):
        if tap and s[i] < c[i]: t = list(s); t[i] = c[i]; yield tuple(t)
        if tap and s[i] > 0: t = list(s); t[i] = 0; yield tuple(t)
        for j in range(n):
            if i != j and s[i] > 0 and s[j] < c[j]:
                a = min(s[i], c[j] - s[j]); t = list(s); t[i] -= a; t[j] += a; yield tuple(t)

def goal_ok(g, s):
    if g['k'] == 'any': return g['v'] in s
    return sum(1 for x in s if x == g['v']) >= 2

def dist_all(c, s, tap):   # 처음 상태에서 닿는 모든 상태까지의 거리
    s = tuple(s); d = {s: 0}; q = deque([s])
    while q:
        u = q.popleft()
        for v in moves(c, u, tap):
            if v not in d: d[v] = d[u] + 1; q.append(v)
    return d

def best(d, g):
    ds = [k for st, k in d.items() if goal_ok(g, st)]
    return min(ds) if ds else None

def pool_tap(ncap, lo, hi):
    out = []
    for c in itertools.combinations(range(2, MAXC + 1), ncap):
        d = dist_all(c, (0,) * ncap, 1)
        for v in range(1, max(c) + 1):
            m = best(d, {'k': 'any', 'v': v})
            if m is not None and lo <= m <= hi: out.append((c, v, m))
    return out

def pool_split():
    out = []
    for c in itertools.combinations(range(2, MAXC + 1), 3):
        A, B, C = sorted(c, reverse=True)
        if A % 2 or B < A // 2 or A // 2 == B and False: continue
        v = A // 2
        if v in (B, C): continue   # 한 번 붓기로 끝나지 않게
        d = dist_all((A, B, C), (A, 0, 0), 0)
        m = best(d, {'k': 'two', 'v': v})
        if m is not None and m >= 5: out.append(((A, B, C), v, m))
    return out

def pick(rng, pool, n, seen, tap, two=False):
    pool = pool[:]; rng.shuffle(pool); out = []
    used_c = {}
    for c, v, m in pool:
        key = (tuple(sorted(c)), v, two)
        if key in seen: continue
        if used_c.get(tuple(sorted(c)), 0) >= (2 if not two else 1): continue   # 같은 물통 묶음은 많아야 두 번
        seen.add(key); used_c[tuple(sorted(c))] = used_c.get(tuple(sorted(c)), 0) + 1
        if two: cc = list(c); s = [c[0], 0, 0]
        else: cc = list(c); rng.shuffle(cc); s = [0] * len(cc)
        out.append({'c': cc, 's': s, 't': 0 if two else 1, 'g': {'k': 'two' if two else 'any', 'v': v}, 'm': m})
        if len(out) == n: break
    if len(out) < n: raise SystemExit(f'문제가 모자라요 ({len(out)}/{n})')
    return out

def gen():
    rng = random.Random(20261205); seen = set(); data = {}
    # 통이 2개면 새 양은 붓기 뒤에만 생겨 가장 적은 횟수가 늘 짝수(2·4·6·8…)
    data['easy'] = pick(rng, pool_tap(2, 2, 2), 8, seen, 1) + pick(rng, pool_tap(2, 4, 4), 12, seen, 1)
    data['normal'] = pick(rng, pool_tap(2, 6, 6), 10, seen, 1) + pick(rng, pool_tap(2, 8, 8), 10, seen, 1)
    hard = pick(rng, pool_split(), 10, seen, 0, two=True)
    h2 = pool_tap(2, 10, 15); h3 = pool_tap(3, 10, 15)
    hard += pick(rng, h2, 8, seen, 1) + pick(rng, h3, 2, seen, 1)
    data['hard'] = hard
    for k in data: data[k].sort(key=lambda p: (p['m'], len(p['c']), p['t'], max(p['c'])))
    return data

def bfs(c, s, tap, g):   # 문제 하나를 따로 너비 우선 탐색(점검용)
    start = tuple(s)
    if goal_ok(g, start): return 0
    seen = {start}; frontier = [start]; k = 0
    while frontier:
        k += 1; nxt = []
        for u in frontier:
            for v in moves(c, u, tap):
                if v in seen: continue
                if goal_ok(g, v): return k
                seen.add(v); nxt.append(v)
        frontier = nxt
    return None

def check(data):
    bad = []; keys = set()
    RANGE = {'easy': (2, 4), 'normal': (5, 8), 'hard': (5, 99)}
    for lv, ps in data.items():
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        if [p['m'] for p in ps] != sorted(p['m'] for p in ps): bad.append(f'{lv}: 가장 적은 횟수 차례가 아님')
        for i, p in enumerate(ps, 1):
            c, s, t, g = p['c'], p['s'], p['t'], p['g']
            if len(set(c)) != len(c) or any(not (1 <= x <= MAXC) for x in c): bad.append(f'{lv} {i}: 들이')
            if any(not (0 <= a <= b) for a, b in zip(s, c)): bad.append(f'{lv} {i}: 처음 양')
            if not (1 <= g['v'] <= max(c)): bad.append(f'{lv} {i}: 목표')
            b = bfs(c, s, t, g)
            if b is None: bad.append(f'{lv} {i}: 목표에 닿을 수 없음')
            elif b != p['m']: bad.append(f'{lv} {i}: 가장 적은 횟수가 다름({p["m"]} / 탐색 {b})')
            lo, hi = RANGE[lv]
            if not (lo <= p['m'] <= hi): bad.append(f'{lv} {i}: 횟수 {p["m"]}가 단계 범위 밖')
            if lv in ('easy', 'normal') and (len(c) != 2 or not t or any(s)): bad.append(f'{lv} {i}: 통 2개·수도꼭지·빈 통이어야 함')
            if g['k'] == 'two' and (t or sum(s) != 2 * g['v'] or len(c) != 3): bad.append(f'{lv} {i}: 나누기 문제 꼴')
            if lv == 'hard' and t and p['m'] < 10: bad.append(f'{lv} {i}: 수도꼭지 있는 도전 문제는 10번 이상')
            key = (tuple(sorted(c)), g['k'], g['v'])
            if key in keys: bad.append(f'{lv} {i}: 같은 문제가 겹침')
            keys.add(key)
    h = data.get('hard', [])
    if not any(p['g']['k'] == 'two' for p in h) or not any(p['t'] and p['m'] > 9 for p in h): bad.append('hard: 나누기와 긴 문제가 섞여야 함')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'water.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/water.json이 생성기와 다름 — python3 gen_water.py로 다시 만드세요')
        print('\n'.join(bad) or '물통 옮기기 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('물통 옮기기', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [(p['c'], p['s'], p['t'], p['g']['k'], p['g']['v'], p['m']) for p in v])
