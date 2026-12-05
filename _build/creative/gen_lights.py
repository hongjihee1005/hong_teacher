#!/usr/bin/env python3
"""창의수학게임 › 불 끄기 문제 만들기 (2026-12-05)

    python3 gen_lights.py          # data/lights.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_lights.py check    # 다시 만들어 저장된 것과 같은지, 가장 적은 횟수가 맞는지 확인

규칙: n×n 판. 칸을 누르면 그 칸과 위·아래·왼쪽·오른쪽 칸의 불이 켜짐 ↔ 꺼짐으로 바뀜. 모든 불이 꺼지면 성공.
    같은 칸을 두 번 누르면 처음과 같고 누르는 차례는 상관없으므로, 풀이는 '누를 칸의 묶음'이고
    '켜진 불 = 누른 칸들의 효과를 2진(GF(2))으로 더한 것'이라는 일차식을 풀면 됨.
문제: {n: 판 크기, b: [켜진 칸 번호(줄×n+칸)…], m: 가장 적게 누르는 횟수, x: 가장 적게 누르는 풀이 하나(칸 번호)}
    꺼진 판에서 칸 몇 개를 눌러 만들므로 언제나 풀 수 있음.
    3×3은 풀이가 하나뿐, 4×4는 풀이가 16가지, 5×5는 4가지라 가우스 소거로 한 풀이를 구한 뒤 '눌러도 아무것도 안 바뀌는 묶음'(영공간)을
    모두 더해 보아 가장 적은 것을 고름.
단계: 쉬움 3×3 2~4번 / 보통 4×4 4~7번 / 도전 5×5 6~12번, 단계마다 20문제, 가장 적은 횟수 작은 것부터.
    돌리기·뒤집기로 같아지는 판은 한 번만.
check는 가우스 소거와 다르게, 3×3·4×4는 누를 칸 묶음 2^(n×n)가지를 모두 눌러 보고,
5×5는 첫 줄 2^5가지를 정한 뒤 '윗줄에 켜진 불 바로 아래 칸을 누르는' 따라 누르기로 모든 풀이를 구해 가장 적은 횟수를 견줌.
"""
import json, random, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

def effect(n, i):   # 칸 i를 누르면 바뀌는 칸들(비트)
    r, c = divmod(i, n); m = 1 << i
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        rr, cc = r + dr, c + dc
        if 0 <= rr < n and 0 <= cc < n: m |= 1 << (rr * n + cc)
    return m

def press_all(n, cells):
    s = 0
    for i in cells: s ^= effect(n, i)
    return s

def bits(m): return [i for i in range(m.bit_length()) if m >> i & 1]

def solve_gf2(n, b):
    """가우스 소거: 한 풀이와 영공간 기저(누를 칸 묶음 비트). 풀 수 없으면 None."""
    N = n * n
    rows = []   # 식마다 (계수 비트, 우변): 칸 j의 불 = 칸 j를 바꾸는 누름들의 합
    for j in range(N):
        coef = 0
        for i in range(N):
            if effect(n, i) >> j & 1: coef |= 1 << i
        rows.append([coef, b >> j & 1])
    piv = []; r = 0
    for col in range(N):
        k = next((k for k in range(r, N) if rows[k][0] >> col & 1), None)
        if k is None: continue
        rows[r], rows[k] = rows[k], rows[r]
        for k in range(N):
            if k != r and rows[k][0] >> col & 1: rows[k][0] ^= rows[r][0]; rows[k][1] ^= rows[r][1]
        piv.append(col); r += 1
    if any(rows[k][0] == 0 and rows[k][1] for k in range(r, N)): return None
    x = 0
    for k, col in enumerate(piv):
        if rows[k][1]: x |= 1 << col
    free = [c for c in range(N) if c not in piv]; null = []
    for f in free:
        v = 1 << f
        for k, col in enumerate(piv):
            if rows[k][0] >> f & 1: v |= 1 << col
        null.append(v)
    return x, null

def min_solution(n, b):
    x, null = solve_gf2(n, b); best = None
    for mask in range(1 << len(null)):
        y = x
        for t in range(len(null)):
            if mask >> t & 1: y ^= null[t]
        if best is None or (bin(y).count('1'), y) < (bin(best).count('1'), best): best = y
    return best

def syms(n, b):   # 돌리기·뒤집기 8가지 중 가장 작은 것(겹침 확인용)
    out = []
    for k in range(8):
        m = 0
        for i in bits(b):
            r, c = divmod(i, n)
            for _ in range(k % 4): r, c = c, n - 1 - r
            if k >= 4: c = n - 1 - c
            m |= 1 << (r * n + c)
        out.append(m)
    return min(out)

LEVELS = {'easy': (3, 2, 4), 'normal': (4, 4, 7), 'hard': (5, 6, 12)}   # (판 크기, 가장 적은 횟수 범위)
COUNT = 20

def gen():
    rng = random.Random(20261205); data = {}
    for lv, (n, lo, hi) in LEVELS.items():
        pool = {m: [] for m in range(lo, hi + 1)}; seen = set()
        for _ in range(6000):   # 후보 모으기(돌리기·뒤집기로 같은 판은 한 번만)
            cells = rng.sample(range(n * n), rng.randint(lo, min(n * n, hi + 3)))
            b = press_all(n, cells)
            if not b or syms(n, b) in seen: continue
            seen.add(syms(n, b)); x = min_solution(n, b); m = bin(x).count('1')
            if m in pool: pool[m].append({'n': n, 'b': bits(b), 'm': m, 'x': bits(x)})
        take = {m: 0 for m in pool}; k = 0
        while sum(take.values()) < COUNT:   # 횟수마다 고르게 나눔(모자라면 다른 횟수에서)
            ms = [m for m in pool if take[m] < len(pool[m])]
            if not ms: raise SystemExit(f'{lv}: 문제가 모자람')
            m = ms[k % len(ms)]; take[m] += 1; k += 1
        out = []
        for m in pool: out += rng.sample(pool[m], take[m])
        data[lv] = sorted(out, key=lambda p: (p['m'], len(p['b']), p['b']))
    return data

_tables = {}
def brute_min(n, b):   # 누를 칸 묶음을 모두 눌러 봄(3×3·4×4)
    if n not in _tables:
        N = n * n; eff = [effect(n, i) for i in range(N)]; st = [0] * (1 << N); t = {}
        for mask in range(1, 1 << N):
            low = (mask & -mask).bit_length() - 1; st[mask] = st[mask & (mask - 1)] ^ eff[low]
            w = bin(mask).count('1')
            if st[mask] not in t or w < t[st[mask]]: t[st[mask]] = w
        _tables[n] = t
    return _tables[n].get(b)

def chase_min(n, b):   # 첫 줄을 정하고 아래로 따라 누르기(모든 풀이)
    best = None
    for first in range(1 << n):
        s, cnt = b, 0
        for c in range(n):
            if first >> c & 1: s ^= effect(n, c); cnt += 1
        for r in range(1, n):
            for c in range(n):
                if s >> ((r - 1) * n + c) & 1: s ^= effect(n, r * n + c); cnt += 1
        if s == 0 and (best is None or cnt < best): best = cnt
    return best

def check(data):
    bad = []
    for lv, ps in data.items():
        n, lo, hi = LEVELS[lv]; seen = set()
        if len(ps) != COUNT: bad.append(f'{lv}: 문제 수 {len(ps)}')
        for i, p in enumerate(ps, 1):
            b = sum(1 << k for k in p['b'])
            if p['n'] != n or not b: bad.append(f'{lv} {i}: 판 크기·빈 판')
            if press_all(n, p['x']) != b: bad.append(f'{lv} {i}: 저장한 풀이로 꺼지지 않음')
            if len(p['x']) != p['m']: bad.append(f'{lv} {i}: 풀이 길이')
            ref = brute_min(n, b) if n <= 4 else chase_min(n, b)
            if ref is None: bad.append(f'{lv} {i}: 풀 수 없는 판')
            elif ref != p['m']: bad.append(f'{lv} {i}: 가장 적은 횟수가 다름({p["m"]} / 따로 센 값 {ref})')
            if not lo <= p['m'] <= hi: bad.append(f'{lv} {i}: 횟수 범위')
            k = syms(n, b)
            if k in seen: bad.append(f'{lv} {i}: 겹치는 판')
            seen.add(k)
        if [p['m'] for p in ps] != sorted(p['m'] for p in ps): bad.append(f'{lv}: 쉬운 것부터가 아님')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'lights.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/lights.json이 생성기와 다름 — python3 gen_lights.py로 다시 만드세요')
        print('\n'.join(bad) or '불 끄기 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('불 끄기', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [(p['m'], len(p['b'])) for p in v])
