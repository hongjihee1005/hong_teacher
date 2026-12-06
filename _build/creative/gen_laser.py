#!/usr/bin/env python3
"""창의수학게임 › 빛 거울 길 문제 만들기 (2026-12-06)

    python3 gen_laser.py          # data/laser.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_laser.py check    # 다시 만들어 저장된 것과 같은지, 답·가장 적은 거울 수가 맞는지 확인

규칙: 모눈 판. 빛은 손전등 칸에서 정한 방향으로 칸 가운데를 지나 가로·세로로만 나아감.
    벽(#)·손전등 칸·판 끝에서 멈춤. 전구(T)는 빛이 지나가면 켜지고, 빛은 전구를 지나 계속 나아감.
    거울 '/'·'\\'에 닿으면 90° 꺾임. 빛을 나누는 거울(반투명 거울)은 반은 그대로 지나고 반은 꺾임.
    빛이 같은 칸을 같은 방향으로 다시 지나면 거기서 그만 따라감(빙빙 도는 빛 처리).
판 글자: '.' 빈칸, '#' 벽, 'S' 손전등, 'T' 전구, 'a' 고정 거울 '/', 'b' 고정 거울 '\\', 'A' 고정 나누는 거울 '/', 'B' 고정 나누는 거울 '\\'.
문제: {g: [줄 글자…], d: 손전등 방향(0 위·1 오른쪽·2 아래·3 왼쪽), m: 학생 거울 수, h: 학생 나누는 거울 수,
       s: [[풀이 [줄, 칸, 'm'|'h', 0('/')|1('\\')]…]…] (주어진 거울 수 이하로 되는 모든 배치)}
    모든 풀이가 주어진 거울을 다 씀 = 더 적게는 안 됨(가장 적은 수가 정확히 m+h). 풀이는 4가지 이하.
풀이 찾기: 빛을 따라가다 처음 닿는 빈칸마다 '그냥 지나감 / 거울 / 나누는 거울(두 방향)'을 골라 보는 깊이 우선 탐색.
    (더 적게 되는 배치가 없으면 모든 거울은 빛길 위에 있으므로 이것으로 모든 풀이를 빠짐없이 찾음)
check는 이 탐색과 다르게, 빈칸에 거울을 놓는 모든 조합(주어진 수보다 하나 적은 것까지 전부, 쉬움은 주어진 수까지 전부)을
    단순한 빛 흉내로 하나하나 비춰 보아 '더 적게는 안 됨'과 (쉬움) 풀이 개수를 견주고, 저장한 풀이를 모두 다시 비춰 봄.
단계: 쉬움 5×5, 거울 1개 10문제 + 2개 10문제, 전구 1개 / 보통 6×6 거울 3개 10문제 + 7×7 거울 4개 10문제, 벽, 전구 1~2개 /
    도전 7×7~8×8, 전구 2~3개, 고정 나누는 거울 10문제 + 학생이 놓는 나누는 거울 10문제.
"""
import json, random, sys, pathlib, itertools
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
DR = (-1, 0, 1, 0); DC = (0, 1, 0, -1)
def refl(o, d): return d ^ 1 if o == 0 else 3 - d     # '/' 위↔오른쪽·아래↔왼쪽, '\' 위↔왼쪽·오른쪽↔아래
FIX = {'a': ('m', 0), 'b': ('m', 1), 'A': ('h', 0), 'B': ('h', 1)}
MAXSOL = 4

def src_of(g):
    for r, row in enumerate(g):
        c = row.find('S')
        if c >= 0: return r, c

def targets(g): return {(r, c) for r, row in enumerate(g) for c, ch in enumerate(row) if ch == 'T'}

def solve(g, d0, bm, bh, limit=MAXSOL + 1, work=None):
    """빛길 위 깊이 우선 탐색: 학생 거울 bm·나누는 거울 bh 이하로 모든 전구를 켜는 배치 모두(limit개 넘으면 멈춤)"""
    H, W = len(g), len(g[0]); T = targets(g); sr, sc = src_of(g); sols = []; cnt = [0]
    def run(dec, pend, vis, lit, um, uh):
        while pend:
            if len(sols) >= limit: return
            r, c, d = pend.pop()
            nr, nc = r + DR[d], c + DC[d]
            if not (0 <= nr < H and 0 <= nc < W): continue
            ch = g[nr][nc]
            if ch in '#S': continue
            if (nr, nc, d) in vis: continue
            vis.add((nr, nc, d))
            if ch == 'T': lit.add((nr, nc)); pend.append((nr, nc, d)); continue
            if ch in FIX:
                t, o = FIX[ch]; pend.append((nr, nc, refl(o, d)))
                if t == 'h': pend.append((nr, nc, d))
                continue
            key = (nr, nc)
            cnt[0] += 1
            if work and cnt[0] > work: sols.append(None); return
            if key in dec:
                p = dec[key]
                if p is None: pend.append((nr, nc, d))
                else:
                    pend.append((nr, nc, refl(p[1], d)))
                    if p[0] == 'h': pend.append((nr, nc, d))
                continue
            opts = [None]
            if um < bm: opts += [('m', 0), ('m', 1)]
            if uh < bh: opts += [('h', 0), ('h', 1)]
            for p in opts:
                nd = dict(dec); nd[key] = p
                np_ = pend + ([(nr, nc, d)] if p is None else [(nr, nc, refl(p[1], d))] + ([(nr, nc, d)] if p[0] == 'h' else []))
                run(nd, np_, set(vis), set(lit), um + (p is not None and p[0] == 'm'), uh + (p is not None and p[0] == 'h'))
                if len(sols) >= limit: return
            return
        if lit == T:
            sols.append(sorted([r, c, p[0], p[1]] for (r, c), p in dec.items() if p is not None))
    run({}, [(sr, sc, d0)], set(), set(), 0, 0)
    if None in sols: return None    # 너무 오래 걸리는 판은 버림(생성에서만)
    return sols

def shine(g, d0, place):
    """단순한 빛 흉내(점검용): place {(줄,칸): ('m'|'h', 방향)} → 켜진 전구 집합"""
    H, W = len(g), len(g[0]); sr, sc = src_of(g)
    beams = [(sr, sc, d0)]; seen = set(); lit = set()
    while beams:
        r, c, d = beams.pop()
        while True:
            r, c = r + DR[d], c + DC[d]
            if not (0 <= r < H and 0 <= c < W) or g[r][c] in '#S' or (r, c, d) in seen: break
            seen.add((r, c, d)); ch = g[r][c]
            if ch == 'T': lit.add((r, c)); continue
            p = FIX.get(ch) or place.get((r, c))
            if p:
                if p[0] == 'h': beams.append((r, c, d))
                d = refl(p[1], d)
    return lit

def plant(rng, g, d0, kinds):
    """빛을 따라가며 아무 빈칸에나 거울을 심어 봄 → (심은 것 [(줄,칸,종류,방향)], 지나간 빈칸 [(줄,칸,가지 번호, 차례)])"""
    H, W = len(g), len(g[0]); sr, sc = src_of(g); kinds = list(kinds)
    placed = {}; visited = []; vis = set(); pend = [(sr, sc, d0, 0)]; nb = [1]; order = 0
    while pend:
        r, c, d, br = pend.pop()
        while True:
            r, c = r + DR[d], c + DC[d]
            if not (0 <= r < H and 0 <= c < W) or g[r][c] in '#S' or (r, c, d) in vis: break
            vis.add((r, c, d)); ch = g[r][c]
            if ch in FIX:
                t, o = FIX[ch]
                if t == 'h': pend.append((r, c, d, nb[0])); nb[0] += 1; br2 = nb[0]; nb[0] += 1; d = refl(o, d); br = br2
                else: d = refl(o, d)
                continue
            if (r, c) in placed:
                t, o = placed[(r, c)]
                if t == 'h': pend.append((r, c, d, nb[0])); nb[0] += 1; br = nb[0]; nb[0] += 1
                d = refl(o, d); continue
            if (r, c) not in [v[:2] for v in visited] and kinds and order > 0 and rng.random() < 0.4:
                t = kinds.pop(0); o = rng.randrange(2); placed[(r, c)] = (t, o); order += 1
                if t == 'h': pend.append((r, c, d, nb[0])); nb[0] += 1; br = nb[0]; nb[0] += 1
                d = refl(o, d); continue
            order += 1; visited.append((r, c, br, order))
    return placed, visited, kinds

def make(rng, W, H, walls, fixmir, bm, bh, fixh, ntg):
    g = [['.'] * W for _ in range(H)]
    side = rng.randrange(4)
    if side == 0: sr, sc, d = 0, rng.randrange(1, W - 1), 2
    elif side == 1: sr, sc, d = rng.randrange(1, H - 1), W - 1, 3
    elif side == 2: sr, sc, d = H - 1, rng.randrange(1, W - 1), 0
    else: sr, sc, d = rng.randrange(1, H - 1), 0, 1
    g[sr][sc] = 'S'
    empt = [(r, c) for r in range(H) for c in range(W) if g[r][c] == '.' and abs(r - sr) + abs(c - sc) > 1]
    rng.shuffle(empt)
    for r, c in empt[:walls]: g[r][c] = '#'
    for r, c in empt[walls:walls + fixmir]: g[r][c] = rng.choice('ab')
    gs = [''.join(x) for x in g]
    kinds = (['h'] * (bh + fixh)) + ['m'] * bm
    rng.shuffle(kinds)
    placed, visited, left = plant(rng, gs, d, kinds)
    if left: return None
    last = max([o for _, _, _, o in visited] or [0])
    tail = [v for v in visited if v[3] > last * 0.45]
    if not tail: return None
    # 고정 나누는 거울: 심은 나누는 거울 가운데 fixh개를 판에 고정
    hs = [k for k, v in placed.items() if v[0] == 'h']
    for k in hs[:fixh]:
        g[k[0]][k[1]] = 'AB'[placed[k][1]]; del placed[k]
    brs = sorted({v[2] for v in tail})
    pick = []
    if ntg > 1 and len(brs) >= 2:
        rng.shuffle(brs)
        for b in brs[:ntg]:
            cand = [v for v in tail if v[2] == b]
            pick.append(rng.choice(cand)[:2])
    while len(pick) < ntg:
        v = rng.choice(tail)[:2]
        if v not in pick: pick.append(v)
        elif len(tail) < ntg: return None
    if len(set(pick)) < ntg: return None
    for r, c in pick: g[r][c] = 'T'
    gs = [''.join(x) for x in g]
    if (bh + fixh) and ntg > 1 and len({v[2] for v in visited if v[:2] in pick}) < 2: return None
    sols = solve(gs, d, bm, bh, work=60000)
    if not sols or len(sols) > MAXSOL: return None
    for s in sols:
        if sum(1 for p in s if p[2] == 'm') != bm or sum(1 for p in s if p[2] == 'h') != bh: return None
    # 빈 판(학생 거울 없이)으로 켜지는 전구가 있으면 너무 쉬움 — 전구가 하나도 켜지지 않아야 함
    if shine(gs, d, {}) & targets(gs) and ntg == 1: return None
    return dict(g=gs, d=d, m=bm, h=bh, s=sols)

def canon(p): return '|'.join(p['g']) + str(p['d'])

def gen():
    rng = random.Random(20261206)
    plan = {
        'easy':   [dict(W=5, H=5, walls=(0, 2), fixmir=(0, 0), bm=1, bh=0, fixh=0, ntg=1, n=10),
                   dict(W=5, H=5, walls=(1, 3), fixmir=(0, 0), bm=2, bh=0, fixh=0, ntg=1, n=10)],
        'normal': [dict(W=6, H=6, walls=(3, 6), fixmir=(0, 1), bm=3, bh=0, fixh=0, ntg=1, n=6),
                   dict(W=6, H=6, walls=(3, 6), fixmir=(0, 1), bm=3, bh=0, fixh=0, ntg=2, n=4),
                   dict(W=7, H=7, walls=(5, 8), fixmir=(0, 1), bm=4, bh=0, fixh=0, ntg=1, n=6),
                   dict(W=7, H=7, walls=(5, 8), fixmir=(0, 1), bm=4, bh=0, fixh=0, ntg=2, n=4)],
        'hard':   [dict(W=7, H=7, walls=(4, 7), fixmir=(0, 1), bm=2, bh=0, fixh=1, ntg=2, n=5),
                   dict(W=7, H=7, walls=(4, 7), fixmir=(0, 1), bm=3, bh=0, fixh=1, ntg=3, n=5),
                   dict(W=7, H=7, walls=(4, 7), fixmir=(0, 1), bm=2, bh=1, fixh=0, ntg=2, n=5),
                   dict(W=8, H=8, walls=(6, 9), fixmir=(0, 1), bm=3, bh=1, fixh=0, ntg=3, n=5)],
    }
    data = {}; seen = set()
    for lv, groups in plan.items():
        out = []
        for gp in groups:
            got = []; tries = 0
            while len(got) < gp['n']:
                tries += 1
                if tries > 3000000: raise SystemExit(f'{lv}: 문제를 만들지 못함 {gp}')
                p = make(rng, gp['W'], gp['H'], rng.randint(*gp['walls']), rng.randint(*gp['fixmir']), gp['bm'], gp['bh'], gp['fixh'], gp['ntg'])
                if not p or canon(p) in seen: continue
                seen.add(canon(p)); got.append(p)
            got.sort(key=lambda p: (-len(p['s']), len(targets(p['g'])), sum(r.count('#') for r in p['g'])))
            out += got; print(lv, gp['bm'], gp['bh'], gp['fixh'], gp['ntg'], 'tries', tries, file=sys.stderr, flush=True)
        data[lv] = out
    return data

def check(data):
    bad = []
    SIZE = {'easy': {5}, 'normal': {6, 7}, 'hard': {7, 8}}
    for lv, ps in data.items():
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        for i, p in enumerate(ps, 1):
            g, d, bm, bh = p['g'], p['d'], p['m'], p['h']; H, W = len(g), len(g[0]); T = targets(g)
            if H != W or H not in SIZE[lv] or any(len(r) != W for r in g): bad.append(f'{lv} {i}: 판 크기')
            if sum(r.count('S') for r in g) != 1: bad.append(f'{lv} {i}: 손전등'); continue
            sr, sc = src_of(g); nr, nc = sr + DR[d], sc + DC[d]
            if not (0 <= nr < H and 0 <= nc < W): bad.append(f'{lv} {i}: 손전등이 판 밖을 봄')
            nt = len(T)
            if lv == 'easy' and (nt != 1 or bh or bm not in (1, 2) or any(ch in r for r in g for ch in 'abAB')): bad.append(f'{lv} {i}: 쉬움 꼴')
            if lv == 'normal' and (nt not in (1, 2) or bh or bm not in (3, 4) or any(ch in r for r in g for ch in 'AB')): bad.append(f'{lv} {i}: 보통 꼴')
            if lv == 'hard':
                fh = sum(r.count('A') + r.count('B') for r in g)
                if nt not in (2, 3) or fh + bh < 1: bad.append(f'{lv} {i}: 도전 꼴')
            # 저장한 풀이를 단순한 빛 흉내로 다시 비춰 봄
            if not p['s'] or len(p['s']) > MAXSOL: bad.append(f'{lv} {i}: 풀이 수 {len(p["s"])}')
            for s in p['s']:
                pl = {(r, c): (t, o) for r, c, t, o in s}
                if any(g[r][c] != '.' for r, c in pl): bad.append(f'{lv} {i}: 풀이가 빈칸이 아닌 곳에 놓임')
                if sum(1 for x in s if x[2] == 'm') != bm or sum(1 for x in s if x[2] == 'h') != bh: bad.append(f'{lv} {i}: 풀이 거울 수')
                if shine(g, d, pl) != T: bad.append(f'{lv} {i}: 풀이로 전구가 다 켜지지 않음')
            # 모든 조합 비춰 보기: 거울을 하나 덜 써서는(쉬움은 주어진 수까지 모두) 안 되는지
            empt = [(r, c) for r in range(H) for c in range(W) if g[r][c] == '.']
            top = bm + bh if lv == 'easy' else bm + bh - 1
            found = []
            for k in range(top + 1):
                for cells in itertools.combinations(empt, k):
                    for kinds in set(itertools.permutations(['m'] * min(bm, k) + ['h'] * min(bh, k), k)) if k else [()]:
                        if sum(1 for x in kinds if x == 'm') > bm or sum(1 for x in kinds if x == 'h') > bh: continue
                        for os_ in itertools.product((0, 1), repeat=k):
                            pl = {cells[j]: (kinds[j], os_[j]) for j in range(k)}
                            if shine(g, d, pl) == T: found.append(sorted([r, c, t, o] for (r, c), (t, o) in pl.items()))
            if lv == 'easy':
                if sorted(found) != sorted(p['s']): bad.append(f'{lv} {i}: 모든 조합 비춰 보기와 풀이가 다름')
            elif found: bad.append(f'{lv} {i}: 거울을 덜 써도 됨 {found[0]}')
            # 깊이 우선 탐색 다시
            if sorted(solve(g, d, bm, bh)) != sorted(p['s']): bad.append(f'{lv} {i}: 탐색 풀이가 다름')
    keys = [canon(p) for ps in data.values() for p in ps]
    if len(keys) != len(set(keys)): bad.append('같은 문제가 겹침')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'laser.json'
    data = gen()
    if sys.argv[1:2] == ['check']:
        bad = check(data)
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/laser.json이 생성기와 다름 — python3 gen_laser.py로 다시 만드세요')
        print('\n'.join(bad) or '빛 거울 길 점검 통과'); sys.exit(1 if bad else 0)
    bad = check(data)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('빛 거울 길', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items():
        for p in v: print(' ', k, p['m'], p['h'], len(targets(p['g'])), len(p['s']), ' '.join(p['g']), p['d'])
