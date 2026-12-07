#!/usr/bin/env python3
"""창의수학게임 › 숫자 밀기 문제 만들기 (2026-12-05)

    python3 gen_slide.py          # data/slide.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_slide.py check    # 다시 만들어 저장된 것과 같은지, 가장 적은 횟수·풀이가 맞는지 확인

규칙: 빈칸과 이웃한(위·아래·왼쪽·오른쪽) 조각 하나를 빈칸으로 미는 것이 한 번. 왼쪽 위부터 1, 2, 3 … 차례이고 빈칸이 오른쪽 아래면 성공.
문제: {w: 가로 칸 수, h: 세로 칸 수, s: [줄 차례로 조각 번호, 0 = 빈칸], m: 가장 적은 횟수, sol: [가장 적은 길에서 차례로 미는 조각 번호]}
    모든 문제는 맞춘 판에서 거꾸로 밀어 만든 배치라 언제나 풀 수 있음(sol을 실제로 밀어 확인).
가장 적은 횟수: 2×3·3×3은 맞춘 판에서 모든 배치까지 너비 우선 탐색 거리표(3×3은 181,440가지 전부)로 정함,
    4×4는 양쪽에서 동시에 하는 너비 우선 탐색으로 구함. check는 2×3·3×3을 거리표로, 4×4를 IDA*(맨해튼 거리 + 줄 충돌)로 따로 다시 구해 견줌.
단계 안에서는 판 크기 → 가장 적은 횟수 차례.
"""
import json, random, sys, pathlib
from collections import deque
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

def goal(w, h): return tuple(list(range(1, w * h)) + [0])

def nbrs(w, h):
    N = []
    for i in range(w * h):
        x, y = i % w, i // w; L = []
        if y > 0: L.append(i - w)
        if y < h - 1: L.append(i + w)
        if x > 0: L.append(i - 1)
        if x < w - 1: L.append(i + 1)
        N.append(L)
    return N

def succ(s, N):
    b = s.index(0)
    for j in N[b]:
        t = list(s); t[b], t[j] = t[j], 0; yield tuple(t)

def dist_table(w, h):   # 맞춘 판에서 모든 배치까지(밀기는 되돌릴 수 있으므로 거리는 양쪽이 같음)
    N = nbrs(w, h); g = goal(w, h); D = {g: 0}; q = deque([g])
    while q:
        u = q.popleft(); du = D[u] + 1
        for v in succ(u, N):
            if v not in D: D[v] = du; q.append(v)
    return D

def path_from_table(s, D, w, h):   # 거리가 1씩 줄어드는 이웃을 따라감 → 미는 조각 차례
    N = nbrs(w, h); sol = []
    while D[s]:
        b = s.index(0)
        for j in N[b]:
            t = list(s); t[b], t[j] = t[j], 0; t = tuple(t)
            if D[t] == D[s] - 1: sol.append(s[j]); s = t; break
    return sol

def bibfs(s, w, h):   # 양쪽 너비 우선 탐색: (가장 적은 횟수, 미는 조각 차례)
    N = nbrs(w, h); g = goal(w, h)
    if s == g: return 0, []
    A, B = {s: None}, {g: None}; fa, fb = [s], [g]
    while True:
        side = 'a' if len(fa) <= len(fb) else 'b'
        F, P, Q = (fa, A, B) if side == 'a' else (fb, B, A); nf = []; hit = None
        for u in F:
            for v in succ(u, N):
                if v in P: continue
                P[v] = u; nf.append(v)
                if v in Q and hit is None: hit = v
        if side == 'a': fa = nf
        else: fb = nf
        if hit is not None:
            # 이 층에서 만난 상태 가운데 가장 짧은 것(층 단위로 넓히므로 처음 만난 층이 가장 짧음; 같은 층 안 길이는 모두 같음)
            pa = []; x = hit
            while x is not None: pa.append(x); x = A[x]
            pa.reverse(); x = B[hit]
            while x is not None: pa.append(x); x = B[x]
            sol = []
            for a, b in zip(pa, pa[1:]): sol.append(b[a.index(0)])
            return len(pa) - 1, sol

def apply_sol(s, sol, w, h):
    N = nbrs(w, h); s = list(s)
    for t in sol:
        b = s.index(0); j = s.index(t)
        if j not in N[b]: return None
        s[b], s[j] = t, 0
    return tuple(s)

# ---- 따로 확인용 IDA*(맨해튼 거리 + 줄 충돌) ----
def ida(s, w, h):
    n = w * h; GX = {t: (t - 1) % w for t in range(1, n)}; GY = {t: (t - 1) // w for t in range(1, n)}; N = nbrs(w, h)
    def heur(st):
        m = 0
        for i, t in enumerate(st):
            if t: m += abs(i % w - GX[t]) + abs(i // w - GY[t])
        for y in range(h):   # 같은 줄에서 목표도 그 줄인데 순서가 뒤바뀐 짝
            row = [(i % w, GX[t]) for i, t in enumerate(st) if t and i // w == y and GY[t] == y]
            for a in range(len(row)):
                for b in range(a + 1, len(row)):
                    if (row[a][0] < row[b][0]) != (row[a][1] < row[b][1]): m += 2; break
        for x in range(w):
            col = [(i // w, GY[t]) for i, t in enumerate(st) if t and i % w == x and GX[t] == x]
            for a in range(len(col)):
                for b in range(a + 1, len(col)):
                    if (col[a][0] < col[b][0]) != (col[a][1] < col[b][1]): m += 2; break
        return m
    # 줄 충돌은 줄마다 '충돌이 있으면 2' 만 더해 늘 실제 횟수 이하(허용 가능)
    st = list(s); g = list(goal(w, h)); bound = heur(st)
    def dfs(gc, bound, prev):
        hh = heur(st); f = gc + hh
        if f > bound: return f
        if hh == 0 and st == g: return -1
        mn = 10 ** 9; b = st.index(0)
        for j in N[b]:
            if j == prev: continue
            st[b], st[j] = st[j], 0
            r = dfs(gc + 1, bound, b)
            st[j], st[b] = st[b], 0
            if r == -1: return -1
            mn = min(mn, r)
        return mn
    while True:
        r = dfs(0, bound, -1)
        if r == -1: return bound
        bound = r

LEVELS = {   # (가로, 세로, [가장 적은 횟수 …])
    'easy':   [(3, 2, [3, 4, 5, 6, 7, 8]), (3, 3, [4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10])],
    'normal': [(3, 3, [11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20])],
    'hard':   [(3, 3, [21, 23, 24, 25, 26, 27, 28, 29, 30, 31]), (4, 4, [15, 17, 18, 20, 21, 22, 24, 26, 28, 30])],
}

def gen():
    rng = random.Random(20261205); data = {}; T = {}
    for lv, spec in LEVELS.items():
        out, seen = [], set()
        for w, h, ms in spec:
            if w * h <= 9:
                D = T.get((w, h)) or T.setdefault((w, h), dist_table(w, h))
                by = {}
                for st, d in D.items(): by.setdefault(d, []).append(st)
                for m in ms:
                    while True:
                        s = rng.choice(by[m])
                        if s not in seen: break
                    seen.add(s); out.append({'w': w, 'h': h, 's': list(s), 'm': m, 'sol': path_from_table(s, D, w, h)})
            else:
                N = nbrs(w, h)
                for m in ms:
                    while True:   # 맞춘 판에서 되돌아가지 않게 무작위로 밀고, 가장 적은 횟수가 꼭 m인 배치만
                        s = goal(w, h); prev = None
                        for _ in range(m + rng.randrange(0, 14)):
                            b = s.index(0); c = [j for j in N[b] if j != prev]; j = rng.choice(c)
                            t = list(s); t[b], t[j] = t[j], 0; s = tuple(t); prev = b
                        if s in seen: continue
                        d, sol = bibfs(s, w, h)
                        if d == m: break
                    seen.add(s); out.append({'w': w, 'h': h, 's': list(s), 'm': m, 'sol': sol})
        data[lv] = sorted(out, key=lambda p: (p['w'] * p['h'], p['m']))
    return data

def check(data):
    bad = []; T = {}; allseen = set()
    for lv, ps in data.items():
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        for i, p in enumerate(ps, 1):
            w, h, s = p['w'], p['h'], tuple(p['s'])
            if sorted(s) != list(range(w * h)): bad.append(f'{lv} {i}: 조각 번호'); continue
            if (w, h, s) in allseen: bad.append(f'{lv} {i}: 겹치는 문제')
            allseen.add((w, h, s))
            if apply_sol(s, p['sol'], w, h) != goal(w, h) or len(p['sol']) != p['m']: bad.append(f'{lv} {i}: 저장한 풀이가 맞지 않음')
            if w * h <= 9:
                D = T.get((w, h)) or T.setdefault((w, h), dist_table(w, h)); d = D.get(s)
            else:
                d = ida(s, w, h)
            if d != p['m']: bad.append(f'{lv} {i}: 가장 적은 횟수가 다름({p["m"]} / 탐색 {d})')
            if p['m'] == 0: bad.append(f'{lv} {i}: 이미 맞춰져 있음')
        keys = [(p['w'] * p['h'], p['m']) for p in ps]
        if keys != sorted(keys): bad.append(f'{lv}: 쉬운 것부터 놓이지 않음')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'slide.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/slide.json이 생성기와 다름 — python3 gen_slide.py로 다시 만드세요')
        print('\n'.join(bad) or '숫자 밀기 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('숫자 밀기', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [(f"{p['w']}x{p['h']}", p['m']) for p in v])
