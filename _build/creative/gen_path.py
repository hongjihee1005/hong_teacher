#!/usr/bin/env python3
"""창의수학게임 › 수 잇기 길 문제 만들기 (2026-12-05)

    python3 gen_path.py          # data/path.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_path.py check    # 다시 만들어 저장된 것과 같은지, 모든 문제의 답이 하나뿐인지 확인

규칙: n×n 판의 모든 칸을 한 번씩 지나는 길(가로·세로 이웃만, 대각선 안 됨)에 1 … n²을 차례로 적음. 몇 칸은 수가 주어지고 나머지를 채움.
문제: {n, g: 칸마다 주어진 수(빈칸 0), s: 칸마다 답}. 1과 n²은 언제나 주어짐.
쉬움 4×4 · 보통 5×5 · 도전 6×6 10문제 + 7×7 10문제, 단계마다 20문제. 단계 안에서는 판 크기 → 빈칸 수 → 풀이 탐색 크기가 작은 것부터.
길은 지그재그 길에서 시작해 '끝 물기(backbite)'를 많이 되풀이해 무작위로 만들고, 꺾이는 곳이 적은(너무 뻔한) 길은 버림.
빈칸은 무작위 차례로 하나씩 비워 보고 답이 여전히 하나뿐일 때만 비움(정한 빈칸 수까지).
답 세기: 생성기는 거리·연결·막다른 칸 가지치기를 쓰는 풀이기(solve), check는 따로 만든 단순한 풀이기(count_simple: 주어진 수 자리와 거리만 봄)로 다시 셈.
"""
import json, random, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

# 단계: (판 크기, 문제 수, 빈칸 수 범위(쉬운 문제 → 어려운 문제))
LEVELS = {
    'easy':   [(4, 20, (6, 9))],
    'normal': [(5, 20, (12, 16))],
    'hard':   [(6, 10, (22, 27)), (7, 10, (32, 38))],
}

def nbrs(n):
    return [[j for j in (i - n if i >= n else -1, i + n if i < n * n - n else -1, i - 1 if i % n else -1, i + 1 if i % n < n - 1 else -1) if j >= 0] for i in range(n * n)]

def rand_path(rng, n):
    NB = nbrs(n)
    p = [r * n + (c if r % 2 == 0 else n - 1 - c) for r in range(n) for c in range(n)]
    for _ in range(60 * n * n):
        if rng.random() < .5: p.reverse()
        end = p[-1]; j = rng.choice(NB[end])
        i = p.index(j)
        if i == len(p) - 2: continue
        p = p[:i + 1] + p[i + 1:][::-1]
    return p

def turns(p, n):
    t = 0
    for k in range(1, len(p) - 1):
        if p[k] - p[k - 1] != p[k + 1] - p[k]: t += 1
    return t

def full_runs(p, n):   # 판 끝에서 끝까지 곧게 가는 줄(n칸)의 수
    c = 0; run = 1
    for k in range(1, len(p)):
        run = run + 1 if k >= 2 and p[k] - p[k - 1] == p[k - 1] - p[k - 2] else 2
        if run == n: c += 1
    return c

def plain(p, n):   # 너무 뻔한 길(지그재그·나선에 가까움)
    if n == 4: return full_runs(p, n) >= 3          # 4×4는 길 모양이 38가지뿐이라 지그재그만 뺌
    return turns(p, n) < int(n * n * .4) or full_runs(p, n) >= 2

def canon(s, n):   # 돌리기·뒤집기 8가지와 거꾸로 세기를 같은 것으로 봄
    N = n * n; out = []
    for t in range(8):
        def f(r, c):
            if t & 4: r, c = c, r
            if t & 1: r = n - 1 - r
            if t & 2: c = n - 1 - c
            return r * n + c
        a = [0] * N
        for i in range(N): a[f(i // n, i % n)] = s[i]
        out.append(tuple(a)); out.append(tuple(N + 1 - v for v in a))
    return min(out)

def solve(n, g, limit=2):
    """답 개수(limit까지)와 탐색한 마디 수. 가지치기: 다음 주어진 수까지의 거리·홀짝, 남은 칸 연결, 막다른 칸."""
    N = n * n; NB = nbrs(n); pos = [-1] * (N + 2); given = 0
    for i, v in enumerate(g):
        if v: pos[v] = i; given |= 1 << i
    nxt = [0] * (N + 2); last = N + 1
    for k in range(N, 0, -1):
        nxt[k] = last
        if pos[k] >= 0: last = k
    nbm = [sum(1 << j for j in NB[i]) for i in range(N)]
    full = (1 << N) - 1
    cnt = [0, 0]
    def dist(a, b): return abs(a // n - b // n) + abs(a % n - b % n)
    def connected(un, start):   # un: 아직 안 지난 칸(start 포함)이 모두 start에서 이어지는지
        seen = 1 << start; front = seen
        while front:
            new = 0; f = front
            while f:
                b = f & -f; f ^= b; new |= nbm[b.bit_length() - 1]
            new &= un & ~seen; seen |= new; front = new
        return seen == un
    def ok(used, head, k):
        un = full & ~used
        if un and not connected(un | (1 << head), head): return False
        free = un & ~given; f = free
        while f:
            b = f & -f; f ^= b; i = b.bit_length() - 1
            d = nbm[i] & (un | (1 << head))
            if d & (d - 1) == 0: return False
        return True
    def go(cur, k, used):
        cnt[1] += 1
        if k == N: cnt[0] += 1; return
        if pos[k + 1] >= 0:
            j = pos[k + 1]
            if (nbm[cur] >> j) & 1: go(j, k + 1, used | (1 << j))
            return
        g2 = nxt[k + 1]
        for j in NB[cur]:
            if (used >> j) & 1 or (given >> j) & 1: continue
            if g2 <= N:
                d = dist(j, pos[g2])
                if d > g2 - k - 1 or (g2 - k - 1 - d) % 2: continue
            u2 = used | (1 << j)
            if not ok(u2, j, k + 1): continue
            go(j, k + 1, u2)
            if cnt[0] >= limit: return
    s = pos[1]
    go(s, 1, 1 << s)
    return cnt[0], cnt[1]

def count_simple(n, g, limit=2):
    """check용 단순한 풀이기: 1부터 차례로, 주어진 수는 그 자리에만, 빈칸에는 주어진 수 아닌 칸만, 다음 주어진 수까지 거리만 봄."""
    N = n * n; NB = nbrs(n); at = {v: i for i, v in enumerate(g) if v}; givencells = set(at.values())
    gl = sorted(at)
    def nextg(k):
        for v in gl:
            if v > k: return v
    res = [0]; sol = [None]; path = [0] * (N + 1); used = [False] * N
    def go(cur, k):
        if k == N:
            res[0] += 1; sol[0] = path[:]; return
        cand = [at[k + 1]] if k + 1 in at else [j for j in NB[cur] if j not in givencells]
        v = nextg(k + 1) if k + 1 not in at else None
        for j in cand:
            if used[j] or j not in NB[cur]: continue
            if v is not None and abs(j // n - at[v] // n) + abs(j % n - at[v] % n) > v - k - 1: continue
            used[j] = True; path[k + 1] = j; go(j, k + 1); used[j] = False
            if res[0] >= limit: return
    used[at[1]] = True; path[1] = at[1]; go(at[1], 1)
    s = None
    if sol[0]:
        s = [0] * N
        for k in range(1, N + 1): s[sol[0][k]] = k
    return res[0], s

def make(rng, n, blanks):
    N = n * n
    while True:
        p = rand_path(rng, n)
        if plain(p, n): continue   # 너무 뻔한 길은 버림
        s = [0] * N
        for k, c in enumerate(p): s[c] = k + 1
        g = s[:]; order = [i for i in range(N) if s[i] not in (1, N)]; rng.shuffle(order); b = 0
        for i in order:
            if b >= blanks: break
            v = g[i]; g[i] = 0
            if solve(n, g)[0] == 1: b += 1
            else: g[i] = v
        if b == blanks: return dict(n=n, g=g, s=s)

def gen():
    rng = random.Random(20261205); data = {}; seen = set()
    for lv, parts in LEVELS.items():
        out = []
        for n, cnt, (lo, hi) in parts:
            ps = []
            for k in range(cnt):
                blanks = lo + round((hi - lo) * k / (cnt - 1))
                while True:
                    p = make(rng, n, blanks); c = canon(p['s'], n)   # 같은 길 모양(돌리기·뒤집기·거꾸로 포함)은 한 번만
                    if c not in seen: seen.add(c); break
                p['_w'] = (blanks, solve(n, p['g'])[1]); ps.append(p)
            ps.sort(key=lambda p: p['_w'])
            for p in ps: del p['_w']
            out += ps
        data[lv] = out
    return data

def check(data):
    bad = []
    for lv, ps in data.items():
        want = sum(c for _, c, _ in LEVELS[lv])
        if len(ps) != want: bad.append(f'{lv}: 문제 수 {len(ps)} (≠ {want})')
        for i, p in enumerate(ps, 1):
            n, g, s = p['n'], p['g'], p['s']; N = n * n
            if sorted(s) != list(range(1, N + 1)): bad.append(f'{lv} {i}: 답에 1~{N}이 한 번씩이 아님'); continue
            where = {v: c for c, v in enumerate(s)}
            for v in range(1, N):
                a, b = where[v], where[v + 1]
                if abs(a // n - b // n) + abs(a % n - b % n) != 1: bad.append(f'{lv} {i}: {v}과 {v + 1}이 이웃하지 않음')
            if any(x and x != s[c] for c, x in enumerate(g)): bad.append(f'{lv} {i}: 주어진 수가 답과 다름')
            if g[where[1]] != 1 or g[where[N]] != N: bad.append(f'{lv} {i}: 1이나 {N}이 주어지지 않음')
            k, sol = count_simple(n, g)
            if k != 1: bad.append(f'{lv} {i}: 답이 {k}개')
            elif sol != s: bad.append(f'{lv} {i}: 하나뿐인 답이 저장된 답과 다름')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'path.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/path.json이 생성기와 다름 — python3 gen_path.py로 다시 만드세요')
        print('\n'.join(bad) or '수 잇기 길 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('수 잇기 길', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [(p['n'], p['g'].count(0)) for p in v])
