#!/usr/bin/env python3
"""창의수학게임 › 수 피라미드 문제 만들기 (2026-12-05)

    python3 gen_pyramid.py          # data/pyramid.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_pyramid.py check    # 다시 만들어 저장된 것과 같은지, 답이 하나뿐인지, 풀이 걸음이 맞는지 확인

규칙: 나란히 있는 두 벽돌의 합 = 바로 위 벽돌. 모든 수는 1 이상의 자연수(0 없음).
칸 번호: 위층부터 r = 0…n−1, 층 안에서 왼쪽부터 i = 0…r → 번호 r(r+1)/2 + i. 칸 (r, i) = (r+1, i) + (r+1, i+1).
문제: {n: 층 수, v: [모든 칸의 수(번호 차례)], g: [주어진 칸 번호], s: 풀이 걸음 수, j: '함께 생각' 걸음 수, b: 뺄셈 걸음 수}
답이 하나뿐: 맨 아래 n칸을 미지수로 두면 모든 칸이 그 일차식 → 주어진 칸의 식들을 분수로 가우스 소거해 계수가 n(꽉 참)이면 답이 하나.
풀이(화면 힌트와 같은 규칙): ① 아래 두 칸을 알면 더하기(add) ② 위 칸과 옆 칸을 알면 빼기(sub)
③ 막히면(도전만) 3층짜리 작은 피라미드에서 꼭대기와 맨 아래 셋 중 둘을 알 때 남은 하나 — 가운데면 (꼭대기 − 양 끝) ÷ 2, 끝이면 꼭대기 − 가운데 − 가운데 − 다른 끝(mid).
쉬움 3층: 15문제는 덧셈만(맨 아래가 모두 주어짐), 5문제는 뺄셈도 조금, 꼭대기 100 이하.
보통 4층: 주어진 칸 4~5개, ①② 만으로 풀리고 뺄셈이 꼭 필요, 꼭대기 200 이하.
도전 5층: 주어진 칸 5개, 앞 6문제는 ①②만, 나머지 14문제는 ③이 꼭 필요, 꼭대기 1000 이하.
"""
import json, random, sys, pathlib
from fractions import Fraction
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

def idx(r, i): return r * (r + 1) // 2 + i
def rc(n):
    out = []
    for r in range(n):
        for i in range(r + 1): out.append((r, i))
    return out

def build(bottom):
    n = len(bottom); rows = [list(bottom)]
    while len(rows[0]) > 1: rows.insert(0, [rows[0][k] + rows[0][k + 1] for k in range(len(rows[0]) - 1)])
    return [x for row in rows for x in row]

def coef(n):
    """칸마다 맨 아래 칸들의 계수(이항계수)"""
    C = {}
    for r in range(n - 1, -1, -1):
        for i in range(r + 1):
            if r == n - 1: C[(r, i)] = [1 if k == i else 0 for k in range(n)]
            else: C[(r, i)] = [a + b for a, b in zip(C[(r + 1, i)], C[(r + 1, i + 1)])]
    return C

def unique(n, v, g):
    """주어진 칸들로 맨 아래가 하나로 정해지면 그 값들, 아니면 None"""
    C = coef(n); cells = rc(n)
    M = [[Fraction(x) for x in C[cells[k]]] + [Fraction(v[k])] for k in g]
    r = 0
    for col in range(n):
        piv = next((i for i in range(r, len(M)) if M[i][col] != 0), None)
        if piv is None: return None
        M[r], M[piv] = M[piv], M[r]; M[r] = [x / M[r][col] for x in M[r]]
        for i in range(len(M)):
            if i != r and M[i][col] != 0: f = M[i][col]; M[i] = [a - f * b for a, b in zip(M[i], M[r])]
        r += 1
    for i in range(r, len(M)):
        if M[i][n] != 0: return None   # 서로 맞지 않음
    return [M[i][n] for i in range(n)]

def solve(n, v, g, joint=False):
    """풀이 걸음 [(칸, 종류)] — 다 못 풀면 None. 한 번에 한 칸씩, 덧셈 → 뺄셈 → (도전) 함께 생각 차례로 먼저 되는 것"""
    known = set(g); steps = []; total = n * (n + 1) // 2
    while len(known) < total:
        found = None
        for (r, i) in rc(n):   # ① 덧셈
            k = idx(r, i)
            if k not in known and r < n - 1 and idx(r + 1, i) in known and idx(r + 1, i + 1) in known: found = (k, 'add'); break
        if not found:   # ② 뺄셈: 위 칸과 옆 칸
            for (r, i) in rc(n):
                if r == 0: continue
                k = idx(r, i)
                if k in known: continue
                if i > 0 and idx(r - 1, i - 1) in known and idx(r, i - 1) in known: found = (k, 'sub'); break
                if i < r and idx(r - 1, i) in known and idx(r, i + 1) in known: found = (k, 'sub'); break
        if not found and joint:   # ③ 3층 작은 피라미드
            for (r, i) in rc(n):
                if r > n - 3 or idx(r, i) not in known: continue
                b = [idx(r + 2, i + t) for t in range(3)]
                miss = [x for x in b if x not in known]
                if len(miss) == 1: found = (miss[0], 'mid'); break
        if not found: return None
        known.add(found[0]); steps.append(found)
    return steps

def info(n, v, g, joint):
    st = solve(n, v, g, joint)
    if st is None: return None
    return {'n': n, 'v': v, 'g': sorted(g), 's': len(st), 'j': sum(1 for _, t in st if t == 'mid'), 'b': sum(1 for _, t in st if t == 'sub')}

def gen_easy(rng):
    out, seen = [], set()
    # 덧셈만: 맨 아래 3칸(+앞 5문제는 가운데 줄 한 칸도) — 수가 차츰 커짐
    for k in range(15):
        hi = [5, 5, 8, 8, 9, 12, 15, 20, 20, 25, 25, 30, 30, 35, 40][k]
        while True:
            bot = [rng.randint(1, hi) for _ in range(3)]; v = build(bot)
            if v[0] > 100 or tuple(bot) in seen: continue
            if k >= 8 and v[0] < 40: continue
            g = [3, 4, 5] + ([rng.choice([1, 2])] if k < 5 else [])
            p = info(3, v, g, False)
            if p and p['b'] == 0: seen.add(tuple(bot)); out.append(p); break
    # 뺄셈도 조금: 주어진 칸 3개
    for k in range(5):
        hi = [10, 15, 20, 25, 30][k]
        while True:
            bot = [rng.randint(1, hi) for _ in range(3)]; v = build(bot)
            if v[0] > 100 or tuple(bot) in seen: continue
            g = rng.sample(range(6), 3)
            if unique(3, v, g) is None: continue
            p = info(3, v, g, False)
            if p and 1 <= p['b'] <= (1 if k < 2 else 2): seen.add(tuple(bot)); out.append(p); break
    out[15:] = sorted(out[15:], key=lambda p: (p['b'], p['v'][0]))
    return out

def gen_normal(rng):
    out, seen = [], set()
    for k in range(20):
        ng = 5 if k < 6 else 4; hi = 12 + k * 2
        while True:
            bot = [rng.randint(1, hi) for _ in range(4)]; v = build(bot)
            if v[0] > 200 or tuple(bot) in seen or (k >= 10 and v[0] < 100): continue
            g = rng.sample(range(10), ng)
            if 0 not in g and k >= 6 and rng.random() < .5: continue   # 꼭대기가 주어진 문제를 더 자주
            if all(x in g for x in (6, 7, 8, 9)): continue
            if unique(4, v, g) is None: continue
            p = info(4, v, g, False)
            if p and p['b'] >= (1 if k < 6 else 2): seen.add(tuple(bot)); out.append(p); break
    return sorted(out, key=lambda p: (len(p['g']) == 4, p['b'], p['v'][0]))

def gen_hard(rng):
    out, seen = [], set()
    for k in range(20):
        need = k >= 6; hi = 25 + k * 2
        while True:
            bot = [rng.randint(1, hi) for _ in range(5)]; v = build(bot)
            if v[0] > 1000 or tuple(bot) in seen or v[0] < 250: continue
            g = rng.sample(range(15), 5)
            if sum(1 for x in g if x >= 10) >= 4: continue
            if unique(5, v, g) is None: continue
            if need:
                if solve(5, v, g, False) is not None: continue
                p = info(5, v, g, True)
                if not p or p['j'] > (1 if k < 13 else 2): continue
            else:
                p = info(5, v, g, False)
                if not p or p['b'] < 3: continue
            seen.add(tuple(bot)); out.append(p); break
    return sorted(out, key=lambda p: (p['j'], p['b'], p['v'][0]))

def gen():
    rng = random.Random(20261205)
    return {'easy': gen_easy(rng), 'normal': gen_normal(rng), 'hard': gen_hard(rng)}

LIM = {'easy': (3, 100, False), 'normal': (4, 200, False), 'hard': (5, 1000, True)}

def check(data):
    bad = []
    for lv, ps in data.items():
        n0, top, joint = LIM[lv]
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        keys = set()
        for no, p in enumerate(ps, 1):
            n, v, g = p['n'], p['v'], p['g']; w = f'{lv} {no}번'
            if n != n0 or len(v) != n * (n + 1) // 2: bad.append(w + ': 층 수'); continue
            if build(v[-n:]) != v: bad.append(w + ': 아래 두 칸의 합이 위 칸과 다름')
            if min(v) < 1: bad.append(w + ': 0 이하인 수')
            if max(v) > top: bad.append(w + f': {top}보다 큰 수')
            u = unique(n, v, g)
            if u is None or [int(x) for x in u] != v[-n:] or any(x.denominator != 1 for x in u): bad.append(w + ': 답이 하나로 정해지지 않음')
            st = solve(n, v, g, joint)
            if st is None: bad.append(w + ': 풀이 규칙으로 다 풀리지 않음'); continue
            if (len(st), sum(t == 'mid' for _, t in st), sum(t == 'sub' for _, t in st)) != (p['s'], p['j'], p['b']): bad.append(w + ': 풀이 걸음 수가 다름')
            if lv != 'hard' and p['j']: bad.append(w + ': 쉬움·보통에 함께 생각 걸음')
            if lv == 'easy' and no <= 15 and p['b']: bad.append(w + ': 덧셈만 문제에 뺄셈')
            if lv == 'normal' and not p['b']: bad.append(w + ': 보통인데 뺄셈 없음')
            if lv == 'hard' and no > 6 and not p['j']: bad.append(w + ': 도전 뒤쪽인데 함께 생각 걸음 없음')
            if len(g) >= len(v): bad.append(w + ': 빈칸 없음')
            key = (tuple(v), tuple(g))
            if key in keys: bad.append(w + ': 같은 문제')
            keys.add(key)
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'pyramid.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/pyramid.json이 생성기와 다름 — python3 gen_pyramid.py로 다시 만드세요')
        print('\n'.join(bad) or '수 피라미드 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('수 피라미드', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [(p['v'][0], len(p['g']), p['s'], p['b'], p['j']) for p in v])
