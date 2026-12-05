#!/usr/bin/env python3
"""창의수학게임 › 수직선 개구리 문제 만들기 (2026-12-05)

    python3 gen_frog.py          # data/frog.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_frog.py check    # 다시 만들어 저장된 것과 같은지, 답이 맞는지 따로 계산해 확인

연못 = 수직선(0부터 N까지 연잎).
쉬움  {s: 출발, t: 목표, N, c: [뛰는 수 카드 3장], a: 맞는 카드, k: 뛰는 횟수}
      카드 하나를 골라 그 수만큼씩 앞으로만 뜀. (t − s)를 딱 맞게 뛰어 세는 카드가 하나뿐인 문제만.
보통  {s, t, N, f: 앞으로 뛰는 수, b: 뒤로 뛰는 수, m: 가장 적은 횟수}
      0보다 작거나 N보다 큰 곳으로는 못 감. 앞으로만·뒤로만 뛰어서는 닿을 수 없는 문제만, 가장 적은 횟수가 작은 것부터.
도전  {j: [개구리마다 뛰는 수 2~3개], N, a: 처음으로 모두 같이 앉는 연잎(최소공배수)}
      배수 관계 → 공약수가 있는 두 수 → 서로소 → 세 개구리 차례, 같은 묶음 안에서는 최소공배수가 작은 것부터.
check: 쉬움 맞는 카드가 하나뿐인지 모든 카드를 다시 뛰어 봄 / 보통 가장 적은 횟수를 너비 우선 탐색과 다른 방법(되풀이 완화)으로 다시 구함
       / 도전 연잎을 0부터 하나씩 세어 처음 같이 앉는 곳을 찾아 견줌 · N 안인지 / 단계 안 겹침 없음.
"""
import json, random, sys, pathlib
from collections import deque
from math import gcd
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

def lcm(*xs):
    r = 1
    for x in xs: r = r * x // gcd(r, x)
    return r

def bfs(N, s, t, f, b):
    d = {s: 0}; q = deque([s])
    while q:
        u = q.popleft()
        if u == t: return d[u]
        for v in (u + f, u - b):
            if 0 <= v <= N and v not in d: d[v] = d[u] + 1; q.append(v)
    return None

def up5(x): return -(-x // 5) * 5

def gen_easy(rng):
    out, seen = [], set()
    def one(zero):
        while True:
            c = rng.randint(2, 9); k = rng.randint(2, 8 if c <= 5 else 5)
            s = 0 if zero else rng.randint(1, 12)
            t = s + c * k
            if t > 41 or t - s < 6: continue
            d = t - s
            wrong = [x for x in range(2, 10) if x != c and d % x]
            if len(wrong) < 2: continue
            cards = sorted([c] + rng.sample(wrong, 2))
            key = (s, t)
            if key in seen: continue
            seen.add(key)
            return {'s': s, 't': t, 'N': min(50, max(20, up5(t + 9))), 'c': cards, 'a': c, 'k': k}
    zs = [one(True) for _ in range(10)]; ns = [one(False) for _ in range(10)]
    zs.sort(key=lambda p: (p['t'], p['a'])); ns.sort(key=lambda p: (p['t'] - p['s'], p['s']))
    return zs + ns

NORMAL_M = [3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 7, 7, 7, 8, 8]

def gen_normal(rng):
    out, seen = [], set()
    for m in NORMAL_M:
        while True:
            N = rng.choice([20, 25, 30])
            f, b = rng.sample(range(2, 10), 2)
            s, t = rng.randint(0, N), rng.randint(0, N)
            if s == t: continue
            if t > s and (t - s) % f == 0: continue        # 앞으로만 뛰어도 닿음
            if s > t and (s - t) % b == 0: continue        # 뒤로만 뛰어도 닿음
            if bfs(N, s, t, f, b) != m: continue
            key = (N, s, t, f, b)
            if key in seen: continue
            seen.add(key); out.append({'s': s, 't': t, 'N': N, 'f': f, 'b': b, 'm': m}); break
    return out

def gen_hard(rng):
    pairs = [(a, b) for a in range(2, 13) for b in range(a + 1, 13) if lcm(a, b) <= 60]
    mult = [p for p in pairs if p[1] % p[0] == 0]
    comm = [p for p in pairs if p[1] % p[0] and gcd(*p) > 1]
    cop = [p for p in pairs if gcd(*p) == 1 and p[0] > 2]   # 2와의 짝은 너무 쉬워서 뺌
    tri = [(a, b, c) for a in range(2, 11) for b in range(a + 1, 11) for c in range(b + 1, 11)
           if lcm(a, b, c) <= 60 and b % a and c % a and c % b]
    out = []
    for grp, n in ((mult, 5), (comm, 6), (cop, 5), (tri, 4)):
        pick = sorted(rng.sample(grp, n), key=lambda j: (lcm(*j), j))
        for j in pick:
            L = lcm(*j); out.append({'j': list(j), 'N': max(20, up5(L + max(j))), 'a': L})
    return out

def gen():
    rng = random.Random(20261205)
    return {'easy': gen_easy(rng), 'normal': gen_normal(rng), 'hard': gen_hard(rng)}

def check(data):
    bad = []
    for lv in ('easy', 'normal', 'hard'):
        ps = data.get(lv, [])
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        keys = [json.dumps(p, sort_keys=True) for p in ps]
        if len(set(keys)) != len(keys): bad.append(f'{lv}: 겹치는 문제')
        if lv == 'easy' and len({(p['s'], p['t']) for p in ps}) != len(ps): bad.append('easy: 출발·목표가 같은 문제')
    for i, p in enumerate(data['easy'], 1):
        hit = []
        for c in p['c']:   # 카드마다 실제로 뛰어 봄
            x, n = p['s'], 0
            while x < p['t']: x += c; n += 1
            if x == p['t']: hit.append((c, n))
        if hit != [(p['a'], p['k'])]: bad.append(f'easy {i}: 맞는 카드 {hit} / 저장 {p["a"]},{p["k"]}')
        if len(set(p['c'])) != 3 or not all(2 <= c <= 9 for c in p['c']): bad.append(f'easy {i}: 카드')
        if not (0 <= p['s'] < p['t'] <= p['N'] - 9 and p['N'] <= 50): bad.append(f'easy {i}: 수직선 범위')
    prev = 0
    for i, p in enumerate(data['normal'], 1):
        N, s, t, f, b = p['N'], p['s'], p['t'], p['f'], p['b']
        INF = 10 ** 9; d = [INF] * (N + 1); d[s] = 0
        for _ in range(N + 2):   # 너비 우선 탐색과 다른 방법: 거리를 되풀이해서 줄여 감
            for u in range(N + 1):
                if d[u] < INF:
                    for v in (u + f, u - b):
                        if 0 <= v <= N and d[u] + 1 < d[v]: d[v] = d[u] + 1
        if d[t] != p['m'] or bfs(N, s, t, f, b) != p['m']: bad.append(f'normal {i}: 가장 적은 횟수 {p["m"]} / 다시 구함 {d[t]}')
        if (t > s and (t - s) % f == 0) or (s > t and (s - t) % b == 0): bad.append(f'normal {i}: 한쪽으로만 뛰어도 닿음')
        if f == b or not (0 <= s <= N and 0 <= t <= N): bad.append(f'normal {i}: 값')
        if p['m'] < prev: bad.append(f'normal {i}: 쉬운 것부터가 아님')
        prev = p['m']
    for i, p in enumerate(data['hard'], 1):
        j, x = p['j'], 1
        while x <= p['N'] and not all(x % a == 0 for a in j): x += 1   # 연잎을 하나씩 셈
        if x != p['a'] or p['a'] != lcm(*j): bad.append(f'hard {i}: 처음 같이 앉는 연잎 {x} / 저장 {p["a"]}')
        if p['a'] > 60 or p['N'] <= p['a'] or p['N'] > 75: bad.append(f'hard {i}: 범위')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'frog.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/frog.json이 생성기와 다름 — python3 gen_frog.py로 다시 만드세요')
        if not bad: bad = check(json.loads(out.read_text()))
        print('\n'.join(bad) or '수직선 개구리 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('수직선 개구리', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, v)
