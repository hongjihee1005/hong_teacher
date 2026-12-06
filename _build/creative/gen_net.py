#!/usr/bin/env python3
"""창의수학게임 › 전개도 접기 문제 만들기 (2026-12-06)

    python3 gen_net.py          # data/net.json (같은 씨앗이면 언제나 같은 문제)
    python3 gen_net.py check    # 다시 만들어 저장된 것과 같은지, 답이 맞는지(다른 방법으로 다시 구해) 확인

전개도: 칸(정육면체) 또는 직사각형(직육면체) 6개. cells=[[칸, 줄]…], cells[0]이 밑면(바닥에 놓는 면).
접기 방법 ① 굴리기: 면마다 (바깥 방향 N, 전개도 오른쪽 R, 아래쪽 D)를 3차원 단위 벡터로 두고,
    오른쪽 이웃 → (R, −N, D), 왼쪽 → (−R, N, D), 아래 이웃 → (D, R, −N), 위 → (−D, R, N).
    직육면체는 면 크기 = (R 방향 길이, D 방향 길이)로 직사각형을 이어 붙임.
    꼭짓점 = 면 모서리 점을 3차원 상자 꼭짓점으로 옮긴 것, 모서리 = 꼭짓점 두 개.
접기 방법 ② (check): 전개도를 평면에 두고 붙은 변(경첩)마다 실제로 90° 돌려(회전 행렬, 실수 계산) 접은 뒤
    면 가운데 점·꼭짓점 좌표를 반올림해 마주 보는 면·만나는 점·맞닿는 모서리를 다시 구함.
    또 넓이가 6칸인 모든 모양(헥소미노)을 늘어놓아 정육면체 전개도가 돌리기·뒤집기를 빼면 정확히 11가지인지 셈.

문제 종류(t):
  pick  : 보기 4개(o: 칸 목록 4개) 가운데 정육면체 전개도 하나(a: 번호). 나머지는 6칸이지만 접으면 면이 겹침.
  opp   : 색칠한 면 f와 마주 보는 면(a: 면 번호).
  dice  : 주사위 전개도. v[면]=눈 수(0이면 빈칸), a[면]=정답 눈(마주 보는 두 면의 합 7). 빈칸의 마주 보는 면은 늘 눈이 있음.
  vert  : 점 p([x, y])와 접었을 때 만나는 점 모두(a: 점 목록).
  edge  : 모서리 e([면, 변])와 맞닿는 모서리(a: [면, 변]). 변 0 위·1 오른쪽·2 아래·3 왼쪽.
  len   : (직육면체) 모서리 q의 길이(a: cm). lb=[[면, 변, cm]…] 길이를 적은 모서리 셋.
  miss  : (직육면체) 면 하나가 빠진 전개도(cells 5개) + 놓을 자리 보기 c=[[x, y, w, h]…](cc: 그 자리의 칸), a: 맞는 자리 번호.
  직육면체 문제는 L=[x, y, z 방향 길이(cm)], 길이를 적은 모서리 lb를 함께 둠.
단계: 쉬움 opp 10 + pick 10 / 보통 dice 6 + vert 7 + edge 7 / 도전(직육면체) opp 5 + len 5 + edge 5 + miss 5, 단계마다 20문제.
"""
import json, random, sys, pathlib, itertools, math
from collections import deque
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True

DIRS = {(1, 0): 1, (0, 1): 2, (-1, 0): 3, (0, -1): 0}   # 이웃 방향 → 내 변 번호
def neg(v): return tuple(-a for a in v)
def ab(v, L): return sum(abs(a) * l for a, l in zip(v, L))   # 축 방향 길이

# ---------------- 방법 ①: 굴리기 ----------------
def roll(cells):
    """면마다 (N, R, D)와 부모·경첩. 칸 사이 붙음은 격자 이웃(정육면체 전개도는 늘 나무 꼴)."""
    idx = {tuple(c): i for i, c in enumerate(cells)}
    fr = {0: ((0, 0, -1), (1, 0, 0), (0, 1, 0))}; par = {0: None}; q = deque([0]); order = [0]
    while q:
        i = q.popleft(); N, R, D = fr[i]; c, r = cells[i]
        for (dc, dr), side in DIRS.items():
            j = idx.get((c + dc, r + dr))
            if j is None or j in fr: continue
            if (dc, dr) == (1, 0): f = (R, neg(N), D)
            elif (dc, dr) == (-1, 0): f = (neg(R), N, D)
            elif (dc, dr) == (0, 1): f = (D, R, neg(N))
            else: f = (neg(D), R, N)
            fr[j] = f; par[j] = (i, side); q.append(j); order.append(j)
    return fr, par, order

def is_net(cells):
    fr, _, _ = roll(cells)
    return len(fr) == len(cells) == 6 and len({f[0] for f in fr.values()}) == 6

def layout(cells, L=(1, 1, 1)):
    """면 직사각형 [x, y, w, h] (실제 길이). 굴리며 이어 붙이고 왼쪽 위를 0으로."""
    fr, par, order = roll(cells); rect = {}
    for i in order:
        N, R, D = fr[i]; w, h = ab(R, L), ab(D, L)
        if par[i] is None: rect[i] = [0, 0, w, h]; continue
        p, side = par[i]; px, py, pw, ph = rect[p]
        rect[i] = {1: [px + pw, py, w, h], 3: [px - w, py, w, h], 2: [px, py + ph, w, h], 0: [px, py - h, w, h]}[side]
    mx = min(r[0] for r in rect.values()); my = min(r[1] for r in rect.values())
    return [[rect[i][0] - mx, rect[i][1] - my, rect[i][2], rect[i][3]] for i in range(len(cells))]

def corners(rc):   # 왼위, 오위, 오아래, 왼아래
    x, y, w, h = rc
    return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]

def vmap(cells, L=(1, 1, 1)):
    """(면, 모서리 점 번호) → 3차원 꼭짓점(좌표 튜플, 상자 [0,L]). 방법 ①."""
    fr, _, _ = roll(cells); out = {}
    for i, (N, R, D) in fr.items():
        for k, (u, v) in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))):
            p = tuple(l / 2 + n * l / 2 + (u - .5) * r * l + (v - .5) * d * l for l, n, r, d in zip(L, N, R, D))
            out[(i, k)] = tuple(round(a, 6) for a in p)
    return out

def side_pts(k): return [(0, 1), (1, 2), (2, 3), (3, 0)][k]

def analyze(cells, L=(1, 1, 1)):
    """방법 ①으로 답 재료: 마주 보는 면, 2D 점 → 3D 꼭짓점, 바깥 변 목록과 짝."""
    fr, par, _ = roll(cells); rects = layout(cells, L); vm = vmap(cells, L)
    opp = {}
    for i in fr:
        for j in fr:
            if fr[j][0] == neg(fr[i][0]): opp[i] = j
    pt = {}; conflict = False
    for (i, k), v in vm.items():
        p = corners(rects[i])[k]
        if p in pt and pt[p] != v: conflict = True
        pt.setdefault(p, v)
    inner = set()
    for j, pr in par.items():
        if pr: i, s = pr; inner.add((i, s)); inner.add((j, (s + 2) % 4))
    outer = [(i, k) for i in range(len(cells)) for k in range(4) if (i, k) not in inner]
    e3 = {e: frozenset(vm[(e[0], a)] for a in side_pts(e[1])) for e in outer}
    mate = {}
    for e in outer:
        m = [f for f in outer if f != e and e3[f] == e3[e]]
        mate[e] = m[0] if len(m) == 1 else None
    return dict(opp=opp, pt=pt, conflict=conflict, outer=outer, mate=mate, rects=rects, fr=fr)

def layout_ok(cells, L):
    """직사각형이 겹치지 않고, 경첩이 아닌 두 면이 변을 맞대지 않음."""
    rs = layout(cells, L); _, par, _ = roll(cells)
    hinge = {frozenset((j, p[0])) for j, p in par.items() if p}
    for a, b in itertools.combinations(range(len(rs)), 2):
        x1, y1, w1, h1 = rs[a]; x2, y2, w2, h2 = rs[b]
        ox = min(x1 + w1, x2 + w2) - max(x1, x2); oy = min(y1 + h1, y2 + h2) - max(y1, y2)
        if ox > 1e-9 and oy > 1e-9: return False
        if frozenset((a, b)) not in hinge and ((ox > 1e-9 and abs(oy) < 1e-9) or (oy > 1e-9 and abs(ox) < 1e-9)): return False
    return True

# ---------------- 6칸 모양 ----------------
def norm(cells):
    mx = min(c for c, r in cells); my = min(r for c, r in cells)
    return tuple(sorted((c - mx, r - my) for c, r in cells))

def syms(cells):
    out = []; cur = list(cells)
    for f in range(2):
        for k in range(4):
            out.append(norm(cur)); cur = [(-r, c) for c, r in cur]
        cur = [(-c, r) for c, r in cur]
    return out

def canon(cells): return min(syms(cells))

def hexominoes():
    shapes = {((0, 0),)}
    for _ in range(5):
        nx = set()
        for s in shapes:
            for c, r in s:
                for dc, dr in DIRS:
                    t = (c + dc, r + dr)
                    if t not in s: nx.add(canon(list(s) + [t]))
        shapes = nx
    return sorted(shapes)

def has_block(cells):
    s = set(cells)
    return any({(c + 1, r), (c, r + 1), (c + 1, r + 1)} <= s for c, r in s)

def maxrun(cells):
    s = set(map(tuple, cells)); b = 1
    for c, r in s:
        for dc, dr in ((1, 0), (0, 1)):
            k = 1
            while (c + dc * k, r + dr * k) in s: k += 1
            b = max(b, k)
    return b

def tree_dist(cells, a, b):
    idx = {tuple(c): i for i, c in enumerate(cells)}; d = {a: 0}; q = deque([a])
    while q:
        i = q.popleft(); c, r = cells[i]
        for dc, dr in DIRS:
            j = idx.get((c + dc, r + dr))
            if j is not None and j not in d: d[j] = d[i] + 1; q.append(j)
    return d[b]

def arrange(shape, rng):
    """모양 하나를 무작위로 돌리고/뒤집고 칸 차례를 섞어 [[칸, 줄]…]로. 밑면(0번)은 이웃이 많은 칸 가운데 하나."""
    s = rng.choice(syms(shape)); s = list(s); rng.shuffle(s)
    deg = lambda c: sum((c[0] + dc, c[1] + dr) in set(s) for dc, dr in DIRS)
    hi = max(deg(c) for c in s); root = rng.choice([c for c in s if deg(c) == hi])
    s.remove(root); return [list(root)] + [list(c) for c in s]

# ---------------- 문제 만들기 ----------------
def gen():
    rng = random.Random(20261206)
    H = hexominoes(); NETS = [h for h in H if is_net(list(h))]
    BAD = [h for h in H if not is_net(list(h)) and not has_block(h) and max(c for c, r in h) < 5 and max(r for c, r in h) < 5]
    BAD = [h for h in BAD if max(max(c for c, r in h), max(r for c, r in h)) <= 4]
    data = {}

    # 쉬움: 마주 보는 면 10
    opp = []; seen = set()
    while len(opp) < 60:
        cells = arrange(rng.choice(NETS), rng); A = analyze(cells); f = rng.randrange(6); a = A['opp'][f]
        key = (canon([tuple(c) for c in cells]), tuple(sorted((tuple(cells[f]), tuple(cells[a])))))
        if key in seen: continue
        seen.add(key)
        d = tree_dist(cells, f, a); straight = cells[f][0] == cells[a][0] or cells[f][1] == cells[a][1]
        opp.append(dict(t='opp', cells=cells, f=f, a=a, _d=d * 2 + (0 if straight else 1) + (6 - maxrun(cells)) * .3 + rng.random() * .1))
    opp.sort(key=lambda p: p['_d']); opp = [opp[i * 6] for i in range(10)]; opp.sort(key=lambda p: p['_d'])

    # 쉬움: 정육면체 전개도 고르기 10
    pick = []; used = set()
    for n in range(40):
        net = NETS[n % 11] if n < 11 else rng.choice(NETS)
        bad = rng.sample(BAD, 3); key = (net, tuple(sorted(bad)))
        if key in used: continue
        used.add(key)
        opts = [arrange(net, rng)] + [arrange(b, rng) for b in bad]
        order = list(range(4)); rng.shuffle(order)
        o = [opts[k] for k in order]; a = order.index(0)
        score = (6 - maxrun(net)) + sum(1 for b in bad if maxrun(b) <= 4) * .7 + rng.random() * .1
        pick.append(dict(t='pick', o=o, a=a, _d=score))
    pick.sort(key=lambda p: p['_d']); pick = [pick[i * 4] for i in range(10)]
    data['easy'] = [x for pr in zip(opp, pick) for x in pr]

    # 보통: 주사위 6
    dice = []; seen = set()
    while len(dice) < 36:
        cells = arrange(rng.choice(NETS), rng); A = analyze(cells); o = A['opp']
        pairs = sorted({tuple(sorted((i, o[i]))) for i in range(6)})
        vals = {}
        for (i, j) in pairs:
            x = rng.randint(1, 6)
            while x in vals.values() or 7 - x in vals.values(): x = rng.randint(1, 6)
            if rng.random() < .5: vals[i], vals[j] = x, 7 - x
            else: vals[i], vals[j] = 7 - x, x
        nb = 2 if len(dice) < 18 else 3
        blank = [rng.choice(pr) for pr in rng.sample(pairs, nb)]
        key = (canon([tuple(c) for c in cells]), tuple(sorted(tuple(cells[b]) for b in blank)))
        if key in seen: continue
        seen.add(key)
        v = [0 if i in blank else vals[i] for i in range(6)]
        dd = sum(tree_dist(cells, b, o[b]) for b in blank) + nb * 3 + rng.random() * .1
        dice.append(dict(t='dice', cells=cells, v=v, a=[vals[i] for i in range(6)], _d=dd))
    dice.sort(key=lambda p: p['_d']); dice = [dice[i * 6] for i in range(6)]

    # 보통: 만나는 점 7
    vert = []; seen = set()
    while len(vert) < 70:
        cells = arrange(rng.choice(NETS), rng); A = analyze(cells)
        if A['conflict']: continue
        pts = sorted(A['pt']); groups = {}
        for p in pts: groups.setdefault(A['pt'][p], []).append(p)
        cand = [g for g in groups.values() if len(g) >= 2]
        g = rng.choice(cand); p = rng.choice(g); ans = sorted(q for q in g if q != p)
        key = (canon([tuple(c) for c in cells]), p, tuple(ans))
        if key in seen: continue
        seen.add(key)
        far = max(abs(q[0] - p[0]) + abs(q[1] - p[1]) for q in ans)
        vert.append(dict(t='vert', cells=cells, p=list(p), a=[list(q) for q in ans], _d=len(ans) * 3 + far + rng.random() * .1))
    vert.sort(key=lambda p: p['_d'])
    v1 = [p for p in vert if len(p['a']) == 1]; v2 = [p for p in vert if len(p['a']) == 2]
    vert = [v1[i * (len(v1) // 3)] for i in range(3)] + [v2[i * (len(v2) // 4)] for i in range(4)]

    # 보통: 맞닿는 모서리 7
    edge = []; seen = set()
    while len(edge) < 70:
        cells = arrange(rng.choice(NETS), rng); A = analyze(cells)
        e = rng.choice(A['outer']); m = A['mate'][e]
        key = (canon([tuple(c) for c in cells]), tuple(sorted((tuple(cells[e[0]]) + (e[1],), tuple(cells[m[0]]) + (m[1],)))))
        if key in seen: continue
        seen.add(key)
        pe = set(corners(A['rects'][e[0]])[k] for k in side_pts(e[1])); pm = set(corners(A['rects'][m[0]])[k] for k in side_pts(m[1]))
        dd = tree_dist(cells, e[0], m[0]) * 2 + (0 if pe & pm else 2) + rng.random() * .1
        edge.append(dict(t='edge', cells=cells, e=list(e), a=list(m), _d=dd))
    edge.sort(key=lambda p: p['_d']); edge = [edge[i * 10] for i in range(7)]
    nm = []
    for i in range(7):
        if i < 6: nm.append(dice[i])
        nm += [vert[i], edge[i]]
    data['normal'] = nm

    # 도전: 직육면체
    def cuboid():
        while True:
            L = rng.sample([2, 3, 4, 5, 6, 7], 3); cells = arrange(rng.choice(NETS), rng)
            if layout_ok(cells, L): return cells, L
    def labels(cells, L, A, avoid=()):
        """길이 x·y·z를 하나씩 적을 바깥 모서리(avoid 모서리의 방향과 같은 축은 그 모서리·짝과 다른 면에서)."""
        out = []; fr = A['fr']
        for ax in range(3):
            cand = []
            for (i, k) in A['outer']:
                if (i, k) in avoid or A['mate'][(i, k)] in avoid: continue
                if any(i == a for a, _ in avoid): continue
                N, R, D = fr[i]; v = R if k in (0, 2) else D
                if abs(v[ax]) == 1: cand.append([i, k, L[ax]])
            if not cand: return None
            out.append(rng.choice(cand))
        return out
    copp = []; clen = []; cedg = []; cmis = []; seen = set()
    while len(copp) < 20:
        cells, L = cuboid(); A = analyze(cells, L); f = rng.randrange(6); a = A['opp'][f]
        lb = labels(cells, L, A)
        if not lb: continue
        d = tree_dist(cells, f, a)
        copp.append(dict(t='opp', cells=cells, L=L, lb=lb, f=f, a=a, _d=d + rng.random() * .1))
    while len(clen) < 20:
        cells, L = cuboid(); A = analyze(cells, L); q = rng.choice(A['outer']); m = A['mate'][q]
        lb = labels(cells, L, A, avoid=(q, m))
        if not lb: continue
        N, R, D = A['fr'][q[0]]; v = R if q[1] in (0, 2) else D; ans = ab(v, L)
        clen.append(dict(t='len', cells=cells, L=L, lb=lb, q=list(q), a=ans, _d=tree_dist(cells, q[0], m[0]) + rng.random() * .1))
    while len(cedg) < 20:
        cells, L = cuboid(); A = analyze(cells, L); e = rng.choice(A['outer']); m = A['mate'][e]
        lb = labels(cells, L, A)
        if not lb: continue
        cedg.append(dict(t='edge', cells=cells, L=L, lb=lb, e=list(e), a=list(m), _d=tree_dist(cells, e[0], m[0]) + rng.random() * .1))
    tries = 0
    while len(cmis) < 20:
        tries += 1
        cells, L = cuboid(); r = miss(cells, L, rng)
        if not r: continue
        cells5, cand, a = r; A5 = analyze_part(cells5, L)
        lb = labels5(cells5, L, A5, rng, cand)
        if not lb: continue
        cmis.append(dict(t='miss', cells=cells5, L=L, lb=lb, c=[x[:4] for x in cand], cc=[x[4:] for x in cand], a=a, _d=rng.random()))
    for lst in (copp, clen, cedg, cmis): lst.sort(key=lambda p: p['_d'])
    pick5 = lambda lst: [lst[i * 4] for i in range(5)]
    hd = []
    for a, b, c, d in zip(pick5(copp), pick5(clen), pick5(cedg), pick5(cmis)): hd += [a, b, c, d]
    data['hard'] = hd
    for ps in data.values():
        for p in ps: p.pop('_d', None)
    return data

def analyze_part(cells, L):   # 5면 전개도: 굴리기만(직사각형·바깥 변)
    fr, par, _ = roll(cells); rects = layout(cells, L)
    inner = set()
    for j, pr in par.items():
        if pr: i, s = pr; inner.add((i, s)); inner.add((j, (s + 2) % 4))
    outer = [(i, k) for i in range(len(cells)) for k in range(4) if (i, k) not in inner]
    return dict(fr=fr, rects=rects, outer=outer)

def labels5(cells, L, A, rng, near=()):
    """길이를 적을 바깥 변(놓을 자리 점선과 맞닿은 변은 빼서 글이 자리를 가리지 않게)."""
    def touch(i, k):
        x, y, w, h = A['rects'][i]; (ax_, ay), (bx, by) = [corners(A['rects'][i])[t] for t in side_pts(k)]
        for c in near:
            cx, cy, cw, ch = c[:4]
            if min(max(ax_, bx), cx + cw) - max(min(ax_, bx), cx) > -1e-9 and min(max(ay, by), cy + ch) - max(min(ay, by), cy) > -1e-9: return True
        return False
    out = []
    for ax in range(3):
        cand = []
        for (i, k) in A['outer']:
            if touch(i, k): continue
            N, R, D = A['fr'][i]; v = R if k in (0, 2) else D
            if abs(v[ax]) == 1: cand.append([i, k, L[ax]])
        if not cand: return None
        out.append(rng.choice(cand))
    return out

def place(cells5, L, i, k):
    """5면 전개도의 면 i 변 k에 붙일 칸/직사각형. (새 칸 목록, 새 면 직사각형) — 붙일 수 없으면 None."""
    c, r = cells5[i]; dc, dr = [(0, -1), (1, 0), (0, 1), (-1, 0)][k]; t = [c + dc, r + dr]
    if t in cells5: return None
    cells6 = cells5 + [t]
    if not layout_ok(cells6, L): return None
    rs = layout(cells6, L)
    # 5면 부분의 왼쪽 위로 다시 맞춤
    rs5 = layout(cells5, L); ox = rs[0][0] - rs5[0][0]; oy = rs[0][1] - rs5[0][1]
    x, y, w, h = rs[5]; return cells6, [x - ox, y - oy, w, h]

def miss(cells, L, rng):
    """잎 면 하나를 빼고, 붙일 수 있는 자리 가운데 맞는 곳 1 + 틀린 곳 3."""
    _, par, _ = roll(cells)
    leaves = [j for j in range(1, 6) if not any(p and p[0] == j for p in par.values())]
    rng.shuffle(leaves)
    for lf in leaves:
        cells5 = [c for k, c in enumerate(cells) if k != lf]
        good, badl = [], []
        for i in range(5):
            for k in range(4):
                r = place(cells5, L, i, k)
                if not r: continue
                (good if is_net(r[0]) else badl).append(r[1] + r[0][-1])
        if not good or len(badl) < 3: continue
        g = rng.choice(good); rng.shuffle(badl); chosen = [g]
        def clash(a, b):
            return min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0]) > 1e-9 and min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1]) > 1e-9
        for b in badl:
            if len(chosen) == 4: break
            if not any(clash(b, x) for x in chosen): chosen.append(b)
        if len(chosen) < 4: continue
        # 보여 주는 자리 가운데 맞는 곳은 하나뿐인지(다른 맞는 자리와 같은 자리면 안 됨)
        order = list(range(4)); rng.shuffle(order); cand = [chosen[k] for k in order]
        return cells5, cand, order.index(0)
    return None

# ---------------- 방법 ②: 실제로 접기(회전 행렬) ----------------
def fold_real(cells, L=(1, 1, 1)):
    """평면 전개도의 경첩마다 90° 돌려 접음. 면마다 꼭짓점 4개의 3차원 좌표(반올림)."""
    rects = layout(cells, L); idx = {tuple(c): i for i, c in enumerate(cells)}
    par = {0: None}; q = deque([0])
    while q:
        i = q.popleft(); c, r = cells[i]
        for dc, dr in DIRS:
            j = idx.get((c + dc, r + dr))
            if j is not None and j not in par: par[j] = i; q.append(j)
    def hinge(p, j):   # 부모 p와 자식 j 사이 경첩: 점 A, 방향 u, 자식 쪽 s
        x, y, w, h = rects[p]; cx, cy = rects[j][0], rects[j][1]
        if cx >= x + w - 1e-9: return (x + w, y, 0), (0, 1, 0), (1, 0, 0)
        if cx + rects[j][2] <= x + 1e-9: return (x, y, 0), (0, 1, 0), (-1, 0, 0)
        if cy >= y + h - 1e-9: return (x, y + h, 0), (1, 0, 0), (0, 1, 0)
        return (x, y, 0), (1, 0, 0), (0, -1, 0)
    def tf(j, p3):
        while par[j] is not None:
            p = par[j]; A, u, s = hinge(p, j)
            d = [p3[k] - A[k] for k in range(3)]
            al = sum(d[k] * u[k] for k in range(3)); be = sum(d[k] * s[k] for k in range(3)); ze = d[2]
            # s 방향과 z(위)를 90° 돌림: s → z, z → −s
            p3 = tuple(A[k] + al * u[k] + be * (1 if k == 2 else 0) - ze * s[k] for k in range(3))
            j = p
        return p3
    out = {}
    for i, rc in enumerate(rects):
        out[i] = [tuple(round(a, 6) for a in tf(i, (x, y, 0.0))) for x, y in corners(rc)]
    return out, rects

def check_problem(lv, n, p, bad):
    L = tuple(p.get('L', (1, 1, 1)))
    t = p['t']
    if t == 'pick':
        ok = [is_net(o) for o in p['o']]
        if ok.count(True) != 1 or not ok[p['a']]: bad.append(f'{lv} {n}: 보기 가운데 전개도가 하나가 아님')
        for o in p['o']:
            F, _ = fold_real(o); cs = {tuple(round(sum(c[k] for c in v) / 4, 6) for k in range(3)) for v in F.values()}
            if (len(cs) == 6) != is_net(o): bad.append(f'{lv} {n}: 두 방법이 전개도 판정이 다름')
        return
    if t == 'miss':
        cells5 = p['cells']; rs5 = layout(cells5, L); goods = []
        for ci, (x, y, w, h) in enumerate(p['c']):
            hit = None
            for i in range(5):
                for k in range(4):
                    r = place(cells5, L, i, k)
                    if r and all(abs(a - b) < 1e-9 for a, b in zip(r[1], (x, y, w, h))): hit = r[0]
            if hit is None: bad.append(f'{lv} {n}: 자리 {ci}를 붙일 곳이 없음'); continue
            if hit[-1] != p['cc'][ci]: bad.append(f'{lv} {n}: 자리 {ci}의 칸이 다름')
            F, _ = fold_real(hit, L); cs = {tuple(round(sum(c[k] for c in v) / 4, 6) for k in range(3)) for v in F.values()}
            if len(cs) == 6: goods.append(ci)
            if (len(cs) == 6) != is_net(hit): bad.append(f'{lv} {n}: 두 방법이 다름(빠진 면)')
            for (a, b, c2, d) in rs5:
                if min(a + c2, x + w) - max(a, x) > 1e-9 and min(b + d, y + h) - max(b, y) > 1e-9: bad.append(f'{lv} {n}: 자리 {ci}가 면과 겹침')
        if goods != [p['a']]: bad.append(f'{lv} {n}: 맞는 자리가 {goods} (정답 {p["a"]})')
        return
    cells = p['cells']
    if not is_net(cells) or not layout_ok(cells, L): bad.append(f'{lv} {n}: 전개도가 아님'); return
    F, rects = fold_real(cells, L)
    cen = {i: tuple(sum(c[k] for c in v) / 4 for k in range(3)) for i, v in F.items()}
    mid = tuple(sum(cen[i][k] for i in range(6)) / 6 for k in range(3))
    if lv == 'hard' and len(set(L)) != 3: bad.append(f'{lv} {n}: 직육면체 길이가 서로 달라야 함')
    def opp2(f):
        o = [j for j in range(6) if all(abs(cen[j][k] + cen[f][k] - 2 * mid[k]) < 1e-6 for k in range(3)) and j != f]
        return o[0] if len(o) == 1 else None
    pt3 = {}
    for i, rc in enumerate(rects):
        for k, xy in enumerate(corners(rc)): pt3.setdefault(xy, set()).add(F[i][k])
    def e3(e): return frozenset(F[e[0]][a] for a in side_pts(e[1]))
    _, par, _ = roll(cells); inner = set()
    for j, pr in par.items():
        if pr: inner.add((pr[0], pr[1])); inner.add((j, (pr[1] + 2) % 4))
    outer = [(i, k) for i in range(6) for k in range(4) if (i, k) not in inner]
    if 'lb' in p:
        axes = set()
        for i, k, v in p['lb']:
            if (i, k) not in outer: bad.append(f'{lv} {n}: 길이를 적은 변이 바깥 변이 아님')
            a, b = (corners(rects[i])[x] for x in side_pts(k)); ln = abs(a[0] - b[0]) + abs(a[1] - b[1])
            if abs(ln - v) > 1e-9: bad.append(f'{lv} {n}: 적은 길이가 틀림')
            axes.add(v)
        if axes != set(L): bad.append(f'{lv} {n}: 세 길이를 모두 적지 않음')
    if t == 'opp':
        if opp2(p['f']) != p['a']: bad.append(f'{lv} {n}: 마주 보는 면이 다름')
    elif t == 'dice':
        for i in range(6):
            j = opp2(i)
            if p['a'][i] + p['a'][j] != 7: bad.append(f'{lv} {n}: 주사위 합이 7이 아님')
            if p['v'][i] == 0 and p['v'][j] == 0: bad.append(f'{lv} {n}: 마주 보는 두 면이 모두 빈칸')
            if p['v'][i] and p['v'][i] != p['a'][i]: bad.append(f'{lv} {n}: 보이는 눈이 다름')
        if sorted(p['a']) != [1, 2, 3, 4, 5, 6]: bad.append(f'{lv} {n}: 눈이 1~6이 아님')
    elif t == 'vert':
        if any(len(v) != 1 for v in pt3.values()): bad.append(f'{lv} {n}: 한 점이 두 꼭짓점으로 감')
        P = tuple(p['p']); V = next(iter(pt3[P]))
        ans = sorted(list(q) for q, v in pt3.items() if q != P and V in v)
        if ans != sorted(p['a']): bad.append(f'{lv} {n}: 만나는 점이 다름 {ans} / {p["a"]}')
        if not p['a']: bad.append(f'{lv} {n}: 만나는 점이 없음')
    elif t in ('edge', 'len'):
        e = tuple(p['e'] if t == 'edge' else p['q'])
        if e not in outer: bad.append(f'{lv} {n}: 바깥 모서리가 아님'); return
        m = [f for f in outer if f != e and e3(f) == e3(e)]
        if len(m) != 1: bad.append(f'{lv} {n}: 맞닿는 모서리가 하나가 아님'); return
        if t == 'edge' and list(m[0]) != p['a']: bad.append(f'{lv} {n}: 맞닿는 모서리가 다름')
        if t == 'len':
            a, b = sorted(e3(e)); ln = math.dist(a, b)
            if abs(ln - p['a']) > 1e-6: bad.append(f'{lv} {n}: 길이가 다름')
            if any((i, k) in (e, m[0]) for i, k, _ in p['lb']): bad.append(f'{lv} {n}: 묻는 모서리 길이가 이미 적혀 있음')

def check(data):
    bad = []
    H = hexominoes()
    if len(H) != 35: bad.append(f'헥소미노가 35가지가 아님({len(H)})')
    n1 = [h for h in H if is_net(list(h))]
    n2 = []
    for h in H:
        F, _ = fold_real(list(h)); cs = {tuple(round(sum(c[k] for c in v) / 4, 6) for k in range(3)) for v in F.values()}
        if len(cs) == 6: n2.append(h)
    if len(n1) != 11 or n1 != n2: bad.append(f'정육면체 전개도 수: 굴리기 {len(n1)} · 실제로 접기 {len(n2)}(11이어야 함)')
    want = {'easy': {'opp': 10, 'pick': 10}, 'normal': {'dice': 6, 'vert': 7, 'edge': 7}, 'hard': {'opp': 5, 'len': 5, 'edge': 5, 'miss': 5}}
    keys = set()
    for lv, ps in data.items():
        if len(ps) != 20: bad.append(f'{lv}: 문제 수 {len(ps)}')
        cnt = {}
        for n, p in enumerate(ps, 1):
            cnt[p['t']] = cnt.get(p['t'], 0) + 1
            if (lv == 'hard') != ('L' in p): bad.append(f'{lv} {n}: 직육면체는 도전 단계에만')
            check_problem(lv, n, p, bad)
            k = json.dumps(p, sort_keys=True)
            if k in keys: bad.append(f'{lv} {n}: 같은 문제가 겹침')
            keys.add(k)
        if cnt != want[lv]: bad.append(f'{lv}: 종류 수 {cnt}')
    return bad

if __name__ == '__main__':
    out = HERE / 'data' / 'net.json'
    data = gen(); bad = check(data)
    if sys.argv[1:2] == ['check']:
        if not bad and json.loads(out.read_text()) != json.loads(json.dumps(data)): bad.append('data/net.json이 생성기와 다름 — python3 gen_net.py로 다시 만드세요')
        print('\n'.join(bad) or '전개도 접기 점검 통과'); sys.exit(1 if bad else 0)
    if bad: print('\n'.join(bad)); sys.exit(1)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print('전개도 접기', {k: len(v) for k, v in data.items()}, '문제를 만들고 점검했어요')
    for k, v in data.items(): print(' ', k, [p['t'] for p in v])
