#!/usr/bin/env python3
"""창의수학게임 › 분수 피자 가게 문제 만들기 (2026-12-05)

    python3 gen_pizza.py          # data/pizza.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_pizza.py check    # 다시 만들어 저장된 것과 같은지, 답이 맞는지 확인

규칙: 진열대 피자는 판마다 d조각으로 똑같이 나눴고 left조각이 남아 있음(조각 하나 = 1/d판).
조각을 골라 상자에 담아, 담은 양의 합이 주문과 꼭 같으면 성공. 'k'가 있으면 조각을 꼭 k개로 담아야 함.
문제: {o: 주문 [[자연수, 분자, 분모], …](둘이면 두 손님 주문의 합), p: 진열대 [[d, left], …], k?: 조각 수 조건, m: 가장 적은 조각 수, s: 그 방법(판마다 조각 수)}
  쉬움(3학년)  한 종류(분모 2~8) 1~3판, 주문은 진분수·대분수·가분수(분모 = 피자 조각 수, 약분 없음) → 조각 수 = 분자
  보통(4학년)  같은 분모 피자 여러 판(남은 조각이 판마다 다름), 대분수·가분수 주문 또는 두 손님 주문의 합(분모가 같은 분수의 덧셈)
  도전(5~6학년) 조각 수가 다른 피자 2~3판(2·3·4·6·8·12조각)을 섞어 담음(크기가 같은 분수·통분), 진열대에 없는 분모의 주문도, 조각 수 조건이 있는 문제도
check: 모든 문제를 Fraction으로 모든 조합을 다시 따져 만들 수 있는지, 가장 적은 조각 수, 저장한 방법, 조각 수 조건, 단계 조건(쉬움·보통은 한 분모), 겹침을 확인.
"""
import json, random, sys, pathlib, itertools
from fractions import Fraction as F
from math import lcm
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

def total(o): return sum((F(w) + F(n, d) for w, n, d in o), F(0))

def combos(p):
    for c in itertools.product(*[range(l + 1) for _, l in p]):
        yield c, sum((F(x, d) for x, (d, _) in zip(c, p)), F(0))

def solve(p, T, k=None):
    """(가장 적은 조각 수, 그 방법, 방법 수, 조각 수 모음)"""
    best, bs, nsol, cnts = None, None, 0, set()
    for c, v in combos(p):
        if v != T: continue
        n = sum(c); cnts.add(n)
        if k is not None and n != k: continue
        nsol += 1
        if best is None or n < best: best, bs = n, list(c)
    return best, bs, nsol, cnts

def mixed(T):
    """Fraction → [자연수, 분자, 분모] (약분된 값을 대분수로)"""
    w = T.numerator // T.denominator
    return [w, T.numerator - w * T.denominator, T.denominator]

def gen_easy(rng):
    out, seen = [], set()
    plan = [(1, 'p')] * 6 + [(2, 'm')] * 7 + [(2, 'i')] * 3 + [(3, 'm')] * 2 + [(3, 'i')] * 2
    for npz, kind in plan:
        while True:
            d = rng.randint(2, 8)
            left = [d] * npz
            if npz >= 2 or rng.random() < .5: left[-1] = rng.randint(1, d - 1) if d > 2 else 1
            if npz == 1 and left[0] < 2: continue
            avail = sum(left)
            if kind == 'p': n = rng.randint(1, min(d - 1, left[0] - 1)); o = [[0, n, d]]
            else:
                lo = d + 1; hi = avail - 1
                if hi < lo: continue
                n = rng.randint(lo, hi)
                if n % d == 0: continue
                o = [[n // d, n % d, d]] if kind == 'm' else [[0, n, d]]
            p = [[d, l] for l in left]
            key = json.dumps([o, p])
            if key in seen: continue
            seen.add(key); out.append(dict(o=o, p=p)); break
    return out

def gen_normal(rng):
    out, seen = [], set()
    for i in range(20):
        two = i % 2 == 1
        while True:
            d = rng.choice([3, 4, 5, 6, 8, 10, 12])
            npz = rng.choice([2, 3, 3, 4]) if i >= 6 else rng.choice([2, 3])
            left = [rng.randint(1, d - 1) for _ in range(npz)]
            if rng.random() < .35: left[0] = d
            avail = sum(left)
            need = avail - rng.randint(1, 3)
            if need <= max(left) or need <= d or need % d == 0 or need > 18: continue   # 여러 판에서 모아야 하고, 1보다 큼
            if two:
                a = rng.randint(2, need - 2); b = need - a
                if a % d == 0 or b % d == 0: continue
                t = lambda x: [x // d, x % d, d] if x > d and rng.random() < .5 else [0, x, d]
                o = [t(a), t(b)]
            else:
                o = [[need // d, need % d, d]] if rng.random() < .6 else [[0, need, d]]
            p = [[d, l] for l in left]
            key = json.dumps([o, p])
            if key in seen: continue
            seen.add(key); out.append(dict(o=o, p=p)); break
    return out

DS = [2, 3, 4, 6, 8, 12]

def gen_hard(rng):
    out, seen = [], set()
    # (판 수, 주문 꼴, 조각 수 조건) — 주문 꼴: 's' 한 분수, 'n' 진열대에 없는 분모, 't' 두 손님 주문
    plan = [(2, 's', 0)] * 4 + [(2, 'n', 0)] * 3 + [(2, 's', 1)] * 2 + [(3, 's', 0)] * 3 + [(3, 'n', 0)] * 3 + [(3, 't', 0)] * 2 + [(3, 's', 1)] * 3
    for npz, kind, lim in plan:
        tries = 0
        while True:
            tries += 1
            ds = sorted(rng.sample(DS, npz))
            if lcm(*ds) > 24: continue
            p = [[d, rng.randint(1, d)] for d in ds]
            c = [rng.randint(0, l) for _, l in p]
            if sum(1 for x in c if x) < 2: continue
            T = sum((F(x, d) for x, (d, _) in zip(c, p)), F(0))
            if T <= 0 or T > F(5, 2): continue
            if kind == 'n' and T.denominator in ds: continue
            if kind != 'n' and T.denominator not in ds and rng.random() < .6: continue
            # 한 판만으로는 안 되게
            if any(F(l, d) >= T and (T * d).denominator == 1 for d, l in p): continue
            m, s, nsol, cnts = solve(p, T)
            if m < 2 or m > 9: continue
            k = None
            if lim:
                if len(cnts) < 2: continue
                k = m
            elif nsol > 6: continue
            if kind == 't':
                a = None
                for _ in range(40):
                    b1 = rng.choice(DS); x1 = rng.randint(1, b1 - 1); A = F(x1, b1); B = T - A
                    if B > 0 and B.denominator in DS and A.denominator == b1 and B.denominator != b1:
                        a = [mixed(A), mixed(B)]; break
                if not a: continue
                o = a
            else: o = [mixed(T)]
            key = json.dumps([o, sorted(p)])
            if key in seen: continue
            seen.add(key)
            q = dict(o=o, p=p, m=m, s=s)
            if k: q['k'] = k
            out.append(q); break
    return out

def finish(lst):
    for q in lst:
        if 'm' not in q:
            m, s, _, _ = solve(q['p'], total(q['o'])); q['m'] = m; q['s'] = s
    return lst

def gen():
    rng = random.Random(20261205)
    data = {'easy': finish(gen_easy(rng)), 'normal': finish(gen_normal(rng)), 'hard': finish(gen_hard(rng))}
    data['easy'].sort(key=lambda q: (len(q['p']), q['m']))
    data['normal'].sort(key=lambda q: (len(q['o']), len(q['p']), q['m']))
    data['hard'].sort(key=lambda q: (len(q['p']), 'k' in q, len(q['o']), q['m']))
    return data

def check(data):
    bad, keys = [], set()
    for lv, ps in data.items():
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        for i, q in enumerate(ps, 1):
            T = total(q['o']); k = q.get('k')
            key = json.dumps([q['o'], sorted(q['p'])])
            if key in keys: bad.append(f'{lv} {i}: 겹치는 문제')
            keys.add(key)
            m, s, nsol, cnts = solve(q['p'], T, k)
            if m is None: bad.append(f'{lv} {i}: 만들 수 없음'); continue
            if m != q['m']: bad.append(f'{lv} {i}: 가장 적은 조각 수 {q["m"]} / 다시 구함 {m}')
            if len(q['s']) != len(q['p']) or any(not 0 <= x <= l for x, (_, l) in zip(q['s'], q['p'])) or sum(q['s']) != q['m'] \
                    or sum((F(x, d) for x, (d, _) in zip(q['s'], q['p'])), F(0)) != T:
                bad.append(f'{lv} {i}: 저장한 방법이 틀림')
            if k is not None and k not in cnts: bad.append(f'{lv} {i}: 조각 {k}개로 만들 수 없음')
            for w, n, d in q['o']:
                if n <= 0 and w <= 0 or n >= d and w > 0 or d < 2: bad.append(f'{lv} {i}: 주문 꼴 {q["o"]}')
            if any(l < 1 or l > d for d, l in q['p']): bad.append(f'{lv} {i}: 남은 조각 수')
            ds = {d for d, _ in q['p']}
            if lv in ('easy', 'normal'):
                if len(ds) != 1 or any(d not in ds for _, _, d in q['o']): bad.append(f'{lv} {i}: 분모가 한 가지가 아님')
                if k is not None: bad.append(f'{lv} {i}: 조각 수 조건은 도전만')
            if lv == 'easy':
                if not all(2 <= d <= 8 for d in ds) or len(q['o']) != 1 or len(q['p']) > 3: bad.append(f'{lv} {i}: 쉬움 조건')
                if sum(l for _, l in q['p']) <= q['m']: bad.append(f'{lv} {i}: 진열대가 넉넉하지 않음')
            if lv == 'normal' and max(l for _, l in q['p']) >= q['m']: bad.append(f'{lv} {i}: 한 판만으로 됨')
            if lv == 'normal' and q['m'] > 18: bad.append(f'{lv} {i}: 조각이 너무 많음')
            if lv == 'hard':
                if q['m'] > 9: bad.append(f'{lv} {i}: 조각이 너무 많음')
                if len(ds) < 2 or not ds <= set(DS): bad.append(f'{lv} {i}: 도전 피자 조건')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'pizza.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/pizza.json이 생성기와 다름 — python3 gen_pizza.py로 다시 만드세요')
        print('\n'.join(bad) or '분수 피자 가게 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('분수 피자 가게', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items():
        for q in v: print(' ', k, q['o'], q['p'], 'm', q['m'], 'k', q.get('k', '-'))
