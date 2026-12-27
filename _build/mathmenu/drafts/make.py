#!/usr/bin/env python3
"""수학게임 메뉴 보드게임 시안(2026-12-27 선생님 '보드게임처럼 하는 게 이쁘긴 했는데, 다른 시안은?') — python3 make.py 폴더 → 1.html 2.html 3.html (정적 그림용)"""
import sys, pathlib, random, math
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1])); import menu as M
import base64
out = pathlib.Path(sys.argv[1]); C = M.cards(M.OUT.read_text(encoding='utf-8')); G = {n: (c, L) for n, c, L in M.GROUPS}
img = lambda n: 'data:image/webp;base64,' + base64.b64encode((M.HERE / f'art3d/img/{n}.webp').read_bytes()).decode()
SH = {'쌓기나무 건축가': '쌓기나무', '톱니바퀴 시계탑': '톱니 시계탑', '교실 수학 놀이': '교실 놀이', '수학 보드게임': '보드게임', '우리 반 그래프': '반 그래프'}
def nm(k): t = C[k][1]; return SH.get(t, M.SHOW.get(t, t))
FF = '<style>@font-face{font-family:T;src:url(data:font/woff2;base64,' + M.font('수학게임출발도착 ' + ''.join(G)) + ')}*{box-sizing:border-box;margin:0}body{width:1620px;height:950px;overflow:hidden;font-family:Pretendard,"Noto Sans KR","Noto Sans CJK KR",sans-serif;color:#23262F;letter-spacing:-.04em}b{font-size:18.5px;font-weight:700;white-space:nowrap;text-align:center;display:block}img{display:block}.gr{display:flex;border-radius:12px;overflow:hidden}.gr span{padding:12px 24px;font-weight:700;font-size:19px;border-radius:12px}h1{font:400 66px/1 T}</style>'
gr = lambda: '<div class="gr">' + ''.join(f'<span class="{"on" if i == 0 else ""}">{t}</span>' for i, t in enumerate(['모든 학년'] + [f'{n}학년' for n in range(1, 7)])) + '</div>'
def tile(k, x, y, w, h, c, lab=''):
    return f'<div class="t" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;--c:{c}">{f"<u>{lab}</u>" if lab else ""}<img src="{M.uri(k)}"><b>{nm(k)}</b></div>'
TILE = '.t{position:absolute;border-radius:14px;background:#FFFAEC;border-top:26px solid var(--c);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 4px 8px}.t img{flex:1;min-height:0;width:100%;object-fit:contain;object-position:50% 100%;margin:4px 0 2px}.t u{position:absolute;top:-26px;left:0;right:0;text-align:center;font-size:16px;line-height:26px;font-weight:800;color:#fff;text-decoration:none}'
def seq(order): return [(k, G[g][0], g if i == 0 else '') for g in order for i, (k, _) in enumerate(G[g][1])]
top = lambda dx, y: f'<h1 style="position:absolute;left:{dx}px;top:{y}px">수학게임</h1>'
def dice(x, y, w, extra=''): return f'<div style="position:absolute;left:{x}px;top:{y}px;display:flex;align-items:center;gap:8px;{extra}"><img src="{img("dice")}" style="width:{w}px"><b>주사위로<br>고르기</b></div>'

# 1 달팽이 판: 바깥 스무 칸을 돌고 안으로 들어가 3D 모험 열두 칸
def one():
    S = seq(['수업 화면', '혼자 연습', '함께 겨루기', '생각하고 탐구', '읽을거리', '3D 모험']); P = [(x, 0) for x in range(8)] + [(7, 1), (7, 2)] + [(x, 3) for x in range(7, -1, -1)] + [(0, 2), (0, 1)] + [(x, 1) for x in range(1, 7)] + [(x, 2) for x in range(6, 0, -1)]
    w, h, g = 180, 186, 8; X = lambda x: 56 + x * (w + g) + (0 if x == 0 else 8 if x < 7 else 16) ; Y = lambda y: 118 + y * (h + g) + (0 if y == 0 else 8 if y < 3 else 16)
    b = ''.join(tile(k, X(x), Y(y), w, h, c, l) for (k, c, l), (x, y) in zip(S, P))
    return FF + '<style>body{background:#1D6B58}' + TILE + '.gr{position:absolute;right:56px;top:36px;background:#145143;color:#DDEFE7}.gr .on{background:#FFD24A;color:#33260A}h1{color:#FFE9B8}</style>' + f'<div style="position:absolute;left:{X(1)-9}px;top:{Y(1)-9}px;width:{6*(w+g)+10}px;height:{2*(h+g)+10}px;border-radius:20px;background:#12493C"></div>' + top(60, 32) + gr() + b + f'<div style="position:absolute;left:330px;top:14px">{""}</div>' + dice(350, 14, 104, 'color:#fff')

# 2 구불구불 길 판: 길 하나가 네 줄로 이어짐, 칸은 갈래 색
def two():
    S = seq(['수업 화면', '혼자 연습', '함께 겨루기', '생각하고 탐구', '3D 모험', '읽을거리']); w, h = 166, 150; x0, y0, dx, dy = 128, 152, 172, 200; b = ''; pts = []
    for i, (k, c, l) in enumerate(S):
        r = i // 8; q = i % 8; x = q if r % 2 == 0 else 7 - q; px, py = x0 + x * dx, y0 + r * dy; pts.append((px + w / 2, py + h / 2))
        b += f'<div class="s" style="left:{px}px;top:{py}px;width:{w}px;height:{h}px;--c:{c}">' + (f'<u>{l}</u>' if l else '') + f'<img src="{M.uri(k)}"><b>{nm(k)}</b></div>'
    L, R = x0 + w / 2, x0 + 7 * dx + w / 2; d = f'M{L-90} {pts[0][1]}H{R}'
    for r in range(3):
        y1 = y0 + r * dy + h / 2; e = R if r % 2 == 0 else L; s = 1 if r % 2 == 0 else -1; d += f'C{e+s*165} {y1} {e+s*165} {y1+dy} {e} {y1+dy}' + f'H{L if r % 2 == 0 else R}'
    d += f'H{L-90}'
    return FF + '<style>body{background:#CBE8D6}.gr{position:absolute;right:56px;top:36px;background:#fff8;color:#21493B}.gr .on{background:#21493B;color:#fff}h1{color:#1D5A47}.s{position:absolute;border-radius:16px;background:color-mix(in srgb,var(--c) 26%,#fff);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 4px 8px}.s img{flex:1;min-height:0;width:112%;object-fit:contain;object-position:50% 100%;margin-top:-22px}.s u{position:absolute;left:0;top:-34px;padding:3px 13px;border-radius:8px;background:var(--c);color:#fff;font-weight:800;font-size:17px;text-decoration:none;white-space:nowrap;z-index:2}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950" fill="none"><path d="{d}" stroke="#9CCBB0" stroke-width="176" transform="translate(0 8)"/><path d="{d}" stroke="#FFFDF4" stroke-width="172"/></svg>' + top(60, 32) + gr() + b + dice(350, 14, 104)

# 3 보물섬 판: 섬 여섯을 뱃길이 이음
def three():
    I = [('수업 화면', 40, 140, 480, 235, 4), ('혼자 연습', 570, 140, 480, 235, 4), ('함께 겨루기', 1100, 140, 480, 235, 4), ('생각하고 탐구', 1010, 425, 570, 235, 5), ('3D 모험', 40, 425, 920, 480, 6), ('읽을거리', 1010, 705, 290, 200, 2)]; b = ''; sv = ''
    A = [(500, 262, 590, 262), (1030, 262, 1120, 262), (1340, 365, 1320, 435), (1030, 545, 940, 560), (930, 800, 1030, 805)]
    for a in A: sv += f'<path d="M{a[0]} {a[1]}Q{(a[0]+a[2])/2+14} {(a[1]+a[3])/2+20} {a[2]} {a[3]}" stroke="#fff" stroke-width="9" stroke-dasharray="1 20" stroke-linecap="round" fill="none"/>'
    rnd = random.Random(4)
    def blob(x, y, w, h, gr):
        n = 14; P = []
        for i in range(n):
            t = i / n * 2 * math.pi; e = 2 / 4.2; cx = math.copysign(abs(math.cos(t)) ** e, math.cos(t)); cy = math.copysign(abs(math.sin(t)) ** e, math.sin(t)); j = 1 + rnd.uniform(-.02, .035); P.append((x + w / 2 + cx * (w / 2 + gr) * j, y + h / 2 + cy * (h / 2 + gr) * j))
        q = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); s = q(P[-1], P[0]); d = f'M{s[0]:.0f} {s[1]:.0f}'
        for i in range(n): m = q(P[i], P[(i + 1) % n]); d += f'Q{P[i][0]:.0f} {P[i][1]:.0f} {m[0]:.0f} {m[1]:.0f}'
        return d
    for g, x, y, w, h, n in I:
        c, L = G[g]; d = blob(x, y, w, h, 14); sv += f'<path d="{d}" fill="#7CC4E4" transform="translate(0 16)" stroke="#7CC4E4" stroke-width="26"/><path d="{d}" fill="#F3DDA9" transform="translate(0 9)"/><path d="{d}" fill="#FBEFCB"/>'
        rows = math.ceil(len(L) / n); cw = (w - 30) / n; ch = (h - 46) / rows; b += f'<div style="position:absolute;left:{x+w/2-90}px;top:{y-2}px;width:180px;text-align:center"><span style="background:{c};color:#fff;font-weight:800;font-size:18px;border-radius:7px;padding:4px 14px">{g}</span></div>'
        for i, (k, _) in enumerate(L):
            r = i // n; m = min(n, len(L) - r * n) if n != 6 else (6 if r == 0 else 7); 
            if n == 6: r, q, m = (0, i, 6) if i < 6 else (1, i - 6, 7); rows = 2; ch = (h - 46) / 2
            else: q = i % n
            cw = (w - 30) / m; ih = min(ch - 34, 118); b += f'<div style="position:absolute;left:{x+15+q*cw:.0f}px;top:{y+36+r*ch:.0f}px;width:{cw:.0f}px;height:{ch-6:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:{ih:.0f}px;max-width:108%;object-fit:contain"><b>{nm(k)}</b></div>'
    return FF + '<style>body{background:#9AD6EF}.gr{position:absolute;right:56px;top:30px;background:#ffffff80;color:#17486A}.gr .on{background:#17486A;color:#fff}h1{color:#17486A}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{sv}</svg>' + top(60, 26) + gr() + b + dice(1350, 716, 150)

def mix(c, t): return '#%02X%02X%02X' % tuple(round(int(c[i:i+2], 16) * (1 - t) + 255 * t) for i in (1, 3, 5))
def dk(c, t=.25): return '#%02X%02X%02X' % tuple(round(int(c[i:i+2], 16) * (1 - t)) for i in (1, 3, 5))
# 4 벌집 타일 판: 여섯 모 타일이 갈래마다 땅 하나
def four():
    R = {'수업 화면': [(0, i) for i in range(4)], '혼자 연습': [(0, i) for i in range(4, 8)], '함께 겨루기': [(1, i) for i in range(4)], '생각하고 탐구': [(1, i) for i in range(4, 8)] + [(2, 7)], '읽을거리': [(2, 0), (2, 1)], '3D 모험': [(2, i) for i in range(2, 7)] + [(3, i) for i in range(8)]}
    W = 181; H = W / .866; x0, y0 = 38, 158; sv = b = ''
    def hexa(cx, cy, r): return ' '.join(f'{cx + r * math.sin(a * math.pi / 3):.1f},{cy - r * math.cos(a * math.pi / 3):.1f}' for a in range(6))
    A = [(g, k, x0 + W * (q + .5 + (.5 if r % 2 else 0)), y0 + H / 2 + r * H * .75, i == 0) for g, P in R.items() for i, ((r, q), (k, _)) in enumerate(zip(P, G[g][1]))]
    sv += ''.join(f'<polygon points="{hexa(x, y + 16, H / 2 + 12)}" fill="#3C86A8" stroke="#3C86A8" stroke-width="16" stroke-linejoin="round"/>' for _, _, x, y, _ in A) + ''.join(f'<polygon points="{hexa(x, y, H / 2 + 9)}" fill="#FFF6DC" stroke="#FFF6DC" stroke-width="16" stroke-linejoin="round"/>' for _, _, x, y, _ in A)
    for g, k, x, y, f in A:
        c = G[g][0]; sv += f'<polygon points="{hexa(x, y, H / 2 - 10)}" fill="{mix(c, .62)}" stroke="{mix(c, .62)}" stroke-width="12" stroke-linejoin="round"/>'
        b += f'<div style="position:absolute;left:{x-W/2:.0f}px;top:{y-H/2:.0f}px;width:{W}px;height:{H:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:{16 if f else 6}px"><img src="{M.uri(k)}" style="height:{96 if f else 106}px"><b>{nm(k)}</b></div>' + (f'<div style="position:absolute;left:{x-100:.0f}px;top:{y-H/2+17:.0f}px;width:200px;text-align:center"><span style="background:{dk(c, .1)};color:#fff;font-weight:800;font-size:16.5px;border-radius:7px;padding:3px 11px">{g}</span></div>' if f else '')
    return FF + '<style>body{background:#8CCBE4}.gr{position:absolute;right:56px;top:30px;background:#ffffff80;color:#17486A}.gr .on{background:#17486A;color:#fff}h1{color:#17486A}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{sv}</svg>' + top(60, 26) + gr() + b + f'<div style="position:absolute;left:345px;top:10px">{""}</div>' + dice(350, 12, 100)
# 5 둥근 트랙 판: 바깥 한 바퀴 스물, 안쪽 한 바퀴 열둘, 한가운데 제목과 학년
def five():
    S = seq(['수업 화면', '혼자 연습', '함께 겨루기', '생각하고 탐구', '읽을거리']) ; T = seq(['3D 모험']); S.append(T.pop(0)); cx, cy = 810, 482
    def ring(n, a, b, st):
        P = [(cx + a * math.cos(t), cy + b * math.sin(t)) for t in (i / 3600 * 2 * math.pi + st for i in range(3601))]; L = [0]
        for p, q in zip(P, P[1:]): L.append(L[-1] + math.dist(p, q))
        out = []; j = 0
        for i in range(n):
            while L[j] < L[-1] * i / n: j += 1
            out.append(P[j])
        return out
    b = sv = ''
    for (a, h, w) in ((700, 366, 166), (424, 158, 150)): sv += f'<ellipse cx="{cx}" cy="{cy+12}" rx="{a}" ry="{h}" stroke="#C98F2E" stroke-width="{w}" fill="none"/><ellipse cx="{cx}" cy="{cy}" rx="{a}" ry="{h}" stroke="#FFF8E6" stroke-width="{w}" fill="none"/>'
    for L, P, r in ((S, ring(20, 700, 366, math.radians(-154)), 73), (T, ring(12, 424, 158, math.radians(-165)), 66)):
        for (k, c, l), (x, y) in zip(L, P):
            sv += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{mix(c, .72)}"/>'
            b += f'<div style="position:absolute;left:{x-82:.0f}px;top:{y-r:.0f}px;width:164px;height:{2*r}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:{84 if r > 70 else 78}px"><b style="font-size:{17 if r > 70 else 16}px">{nm(k)}</b></div>' + (f'<div style="position:absolute;left:{x-100:.0f}px;top:{y-r-13:.0f}px;width:200px;text-align:center"><span style="background:{c};color:#fff;font-weight:800;font-size:16px;border-radius:7px;padding:3px 11px">{l}</span></div>' if l else '')
    mid = '<div style="position:absolute;left:560px;top:424px;width:500px;text-align:center"><h1 style="font-size:64px;color:#7A4A06">수학게임</h1><div style="display:inline-flex;gap:4px;margin-top:10px;font-weight:700;font-size:20px;color:#7A4A06"><span style="background:#7A4A06;color:#fff;border-radius:9px;padding:5px 14px">모두</span>' + ''.join(f'<span style="padding:5px 11px">{n}</span>' for n in range(1, 7)) + '<span style="padding:5px 4px">학년</span></div></div>'
    return FF + '<style>body{background:#F2BE55}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{sv}</svg>' + b + mid + dice(1400, 26, 112)
# 6 카드 놀이 판: 갈래마다 손에 쥔 카드처럼 펼침
def six():
    b = ''
    def hand(g, x, y, w, cw, ch):
        c, L = G[g]; n = len(L); o = ''; st = (w - cw) / max(1, n - 1)
        for i, (k, _) in enumerate(L):
            t = (i - (n - 1) / 2) / max(1, (n - 1) / 2); o += f'<div class="c" style="left:{x+i*st:.0f}px;top:{y+abs(t)**2*13:.0f}px;width:{cw}px;height:{ch}px;transform:rotate({t*(3.2 if n < 9 else 2.4):.1f}deg);--c:{c}"><img src="{M.uri(k)}"><b>{nm(k)}</b></div>'
        return f'<h3 style="position:absolute;left:{x}px;top:{y-44}px;width:{w}px;text-align:center;font-size:22px;color:#fff">{g}</h3>' + o
    b = hand('수업 화면', 46, 172, 488, 130, 196) + hand('혼자 연습', 566, 172, 488, 130, 196) + hand('함께 겨루기', 1086, 172, 488, 130, 196) + hand('생각하고 탐구', 200, 442, 640, 134, 196) + hand('읽을거리', 920, 442, 280, 134, 196) + hand('3D 모험', 34, 712, 1552, 126, 196)
    return FF + '<style>body{background:#2E4C8C}.gr{position:absolute;right:46px;top:34px;background:#24407A;color:#DCE5F8}.gr .on{background:#FFD24A;color:#33260A}h1{color:#FFE9B8}.c{position:absolute;border-radius:12px;background:#FFFDF6;border-bottom:9px solid var(--c);box-shadow:0 5px 10px rgba(8,16,44,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}.c img{width:94%}.c b{font-size:17px}</style>' + top(48, 28) + gr() + b + dice(1290, 470, 160, 'color:#fff')
LAY = [['수업 화면'] * 4 + ['혼자 연습'] * 4, ['함께 겨루기'] * 4 + ['생각하고 탐구'] * 4, ['읽을거리'] * 2 + ['3D 모험'] * 5 + ['생각하고 탐구'], ['3D 모험'] * 8]   # 8 × 4에 갈래마다 한 덩어리로
def cells():
    n = {}; o = []
    for r, L in enumerate(LAY):
        for q, g in enumerate(L): i = n.get(g, 0); n[g] = i + 1; o.append((r, q, g, G[g][1][i][0], i == 0))
    return o
# 7 퍼즐 조각 판: 조각 서른둘이 맞물림
def seven():
    W, H, x0, y0 = 188, 196, 58, 132; sv = b = ''; rnd = random.Random(7); hs = [[rnd.choice((1, -1)) for _ in range(8)] for _ in range(5)]; vs = [[rnd.choice((1, -1)) for _ in range(9)] for _ in range(4)]
    def edge(p, q, s):   # p에서 q로, s=볼록한 쪽(진행 방향 왼쪽이 +)
        (x1, y1), (x2, y2) = p, q; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = uy, -ux
        if not s: return f'L{x2} {y2}'
        P = lambda a, d: f'{x1 + ux * a * L + nx * d * s:.1f} {y1 + uy * a * L + ny * d * s:.1f}'
        return f'L{P(.42, 0)}C{P(.455, 3)} {P(.45, 7)} {P(.435, 11)}C{P(.39, 27)} {P(.61, 27)} {P(.565, 11)}C{P(.55, 7)} {P(.545, 3)} {P(.58, 0)}L{x2} {y2}'
    for r, q, g, k, f in cells():
        x, y = x0 + q * W, y0 + r * H; A, B_, C_, D = (x, y), (x + W, y), (x + W, y + H), (x, y + H); c = G[g][0]
        d = f'M{x} {y}' + edge(A, B_, hs[r][q] if r else 0) + edge(B_, C_, vs[r][q + 1] if q < 7 else 0) + edge(C_, D, -hs[r + 1][q] if r < 3 else 0) + edge(D, A, -vs[r][q] if q else 0) + 'Z'
        sv += f'<path d="{d}" fill="{mix(c, .66)}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>'
        b += f'<div style="position:absolute;left:{x}px;top:{y+(24 if r == 0 else 28)}px;width:{W}px;height:{H-46}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:112px"><b>{nm(k)}</b></div>' + (f'<span style="position:absolute;left:{x+12}px;top:{y+10}px;background:{dk(c, .08)};color:#fff;font-weight:800;font-size:16.5px;border-radius:7px;padding:3px 11px">{g}</span>' if f else '')
    return FF + '<style>body{background:#EAF1F7}.gr{position:absolute;right:56px;top:34px;background:#fff;color:#2B3A55}.gr .on{background:#2B3A55;color:#fff}h1{color:#2B3A55}</style>' + f'<svg style="position:absolute;inset:0;filter:drop-shadow(0 9px 0 #C3D0DE)" width="1620" height="950">{sv}</svg>' + top(60, 32) + gr() + b + dice(350, 14, 104)
# 8 기차 판: 갈래마다 화물칸 하나
def eight():
    b = sv = ''
    def car(g, x, y, w, h, rows=1):
        nonlocal b, sv
        c, L = G[g]; n = math.ceil(len(L) / rows); cw = (w - 24) / n
        sv += f'<rect x="{x}" y="{y+h-62}" width="{w}" height="62" rx="12" fill="{c}"/><rect x="{x}" y="{y+h-62}" width="{w}" height="13" rx="6" fill="{dk(c)}"/>' + ''.join(f'<circle cx="{u}" cy="{y+h+8}" r="25" fill="#39424E"/><circle cx="{u}" cy="{y+h+8}" r="10" fill="#C9D2DC"/>' for u in ([x + 60, x + w - 60] if w < 700 else [x + 60, x + w / 2, x + w - 60]))
        b += f'<div style="position:absolute;left:{x}px;top:{y+h-47}px;width:{w}px;text-align:center;color:#fff;font-weight:800;font-size:23px">{g}</div>'
        rh = (h - 66) / rows
        for i, (k, _) in enumerate(L): b += f'<div style="position:absolute;left:{x+12+(i%n)*cw:.0f}px;top:{y+(i//n)*rh:.0f}px;width:{cw:.0f}px;height:{rh:.0f}px;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:0"><img src="{M.uri(k)}" style="height:{min(rh-26, 112):.0f}px;max-width:104%;object-fit:contain;object-position:50% 100%"><b>{nm(k)}</b></div>'
    def rail(y): return f'<rect x="0" y="{y}" width="1620" height="9" fill="#7D8794"/>' + ''.join(f'<rect x="{u}" y="{y+9}" width="34" height="11" rx="3" fill="#B58A5B"/>' for u in range(10, 1620, 62))
    def join(x, y): return f'<rect x="{x}" y="{y}" width="34" height="9" rx="4" fill="#39424E"/>'
    sv += '<path d="M0 372Q400 300 810 346T1620 330V950H0Z" fill="#BFE3B4"/><path d="M0 660Q500 610 900 650T1620 640V950H0Z" fill="#A9D79E"/>' + rail(391) + rail(655) + rail(919)
    for x in (518, 1034): sv += join(x, 344)
    sv += join(236, 608) + join(964, 608) + join(1300, 608)
    car('수업 화면', 24, 148, 500, 210); car('혼자 연습', 546, 148, 500, 210); car('함께 겨루기', 1068, 148, 528, 210)
    car('생각하고 탐구', 264, 412, 706, 210); car('읽을거리', 992, 412, 314, 210); car('3D 모험', 24, 676, 1572, 210)
    loco = f'<div style="position:absolute;left:28px;top:452px;width:214px;height:196px;overflow:visible"><img src="{M.uri("switch")}" style="width:236px;transform:scaleX(-1)"></div>'
    return FF + '<style>body{background:#CFEAF7}.gr{position:absolute;right:46px;top:30px;background:#ffffff99;color:#24506B}.gr .on{background:#24506B;color:#fff}h1{color:#24506B}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{sv}</svg>' + top(48, 24) + gr() + b.replace('PLACE', '') + dice(1336, 470, 150)
# 9 사다리 판: 바둑무늬 칸 위에 사다리와 미끄럼틀
def nine():
    W, H, x0, y0 = 189, 198, 54, 128; sv = b = ''
    for r, q, g, k, f in cells():
        x, y = x0 + q * W, y0 + r * H; c = G[g][0]; no = r * 8 + (q if r % 2 == 0 else 7 - q) + 1
        sv += f'<rect x="{x}" y="{y}" width="{W}" height="{H}" fill="{mix(c, .58 if (r + q) % 2 else .78)}"/>'
        b += f'<div style="position:absolute;left:{x}px;top:{y+18}px;width:{W}px;height:{H-24}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><img src="{M.uri(k)}" style="height:122px"><b>{nm(k)}</b></div>' + (f'<span style="position:absolute;left:{x}px;top:{y}px;background:{dk(c, .08)};color:#fff;font-weight:800;font-size:17px;border-radius:0 0 9px 0;padding:4px 13px">{g}</span>' if f else '') + f'<span style="position:absolute;right:{1620-x-W+10}px;top:{y+5}px;font-weight:800;font-size:20px;color:{dk(c, .2)}">{no}</span>'
    def ladder(x1, y1, x2, y2):
        o = ''; L = math.hypot(x2 - x1, y2 - y1); nx, ny = (y2 - y1) / L * 13, -(x2 - x1) / L * 13; n = int(L // 24)
        for s in (1, -1): o += f'<path d="M{x1+nx*s:.0f} {y1+ny*s:.0f}L{x2+nx*s:.0f} {y2+ny*s:.0f}" stroke="#B9772F" stroke-width="7" stroke-linecap="round"/>'
        for i in range(1, n): t = i / n; X, Y = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t; o += f'<path d="M{X+nx:.0f} {Y+ny:.0f}L{X-nx:.0f} {Y-ny:.0f}" stroke="#D9A05A" stroke-width="6"/>'
        return o
    X = lambda q: x0 + q * W; Y = lambda r: y0 + r * H
    la = ladder(X(2) + 12, Y(1) + 78, X(2) + 22, Y(0) + 118) + ladder(X(6) + 22, Y(2) + 74, X(6) + 12, Y(1) + 116) + ladder(X(3) + 22, Y(3) + 76, X(3) + 12, Y(2) + 116)
    return FF + '<style>body{background:#2F7F79}.gr{position:absolute;right:54px;top:34px;background:#256661;color:#DDF0EC}.gr .on{background:#FFD24A;color:#33260A}h1{color:#FFF0C4}</style>' + f'<div style="position:absolute;left:{x0-12}px;top:{y0-12}px;width:{8*W+24}px;height:{4*H+24}px;border-radius:20px;background:#FFF9E8;box-shadow:0 9px 0 #1D5551"></div><svg style="position:absolute;inset:0" width="1620" height="950"><clipPath id="k"><rect x="{x0}" y="{y0}" width="{8*W}" height="{4*H}" rx="10"/></clipPath><g clip-path="url(#k)">{sv}</g></svg>' + top(56, 30) + gr() + b + f'<svg style="position:absolute;inset:0" width="1620" height="950" fill="none">{la}</svg>' + dice(350, 10, 100, 'color:#fff')
NO = lambda r, q: r * 8 + (q if r % 2 == 0 else 7 - q) + 1
# 10 입체 판(9 + 섬): 눕힌 판 위에 물건이 서 있음
def ten():
    ys = [156, 322, 502, 696, 904]; sx = lambda y: .79 + (y - 168) / 750 * .21; X = lambda q, y: 810 + (q - 4) * 187 * sx(y); sv = b = ''
    P = lambda L: ' '.join(f'{x:.1f},{y:.1f}' for x, y in L); a, z = ys[0] - 14, ys[4] + 10
    sv += f'<polygon points="{P([(X(0,z)-16,z),(X(8,z)+16,z),(X(8,z)+16,z+20),(X(0,z)-16,z+20)])}" fill="#C98A3B" stroke="#C98A3B" stroke-width="10" stroke-linejoin="round"/><polygon points="{P([(X(0,a)-14,a),(X(8,a)+14,a),(X(8,z)+16,z),(X(0,z)-16,z)])}" fill="#FFF3D3" stroke="#FFF3D3" stroke-width="10" stroke-linejoin="round"/>'
    for r, q, g, k, f in cells():
        y0, y1 = ys[r], ys[r + 1]; c = G[g][0]; s0, s1 = sx(y0), sx(y1); h = y1 - y0
        sv += f'<polygon points="{P([(X(q,y0)+2,y0+2),(X(q+1,y0)-2,y0+2),(X(q+1,y1)-2,y1-2),(X(q,y1)+2,y1-2)])}" fill="{mix(c, .5 if (r + q) % 2 else .66)}"/>'
        m = X(q + .5, y1); w = 187 * s1; b += f'<div style="position:absolute;z-index:{r+1};left:{m-w/2:.0f}px;top:{y0-26:.0f}px;width:{w:.0f}px;height:{h+20:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><img src="{M.uri(k)}" style="height:{h*.67:.0f}px;filter:drop-shadow(0 3px 2px rgba(30,40,60,.18))"><b style="font-size:{18.5*s1+.8:.1f}px;margin-top:1px">{nm(k)}</b></div>'
        b += f'<span style="position:absolute;left:{X(q, y0)+ (h*.05):.0f}px;top:{y0+4}px;font-weight:800;font-size:{17*s1:.0f}px;color:{dk(c, .3)}">{NO(r, q)}</span>'
        if f: b += f'<span style="position:absolute;z-index:9;left:{X(q, y0)+38:.0f}px;top:{y0+3}px;background:{dk(c, .05)};color:#fff;font-weight:800;font-size:15.5px;border-radius:7px;padding:2px 10px">{g}</span>'
    return FF + '<style>body{background:#5BB3A6}.gr{position:absolute;right:56px;top:30px;background:#3F9185;color:#fff}.gr .on{background:#FFD24A;color:#33260A}h1{color:#fff}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{sv}</svg>' + top(60, 26) + gr() + b + dice(350, 8, 104, 'color:#fff')
# 11 큰 퍼즐 조각(7 + 한눈에 판): 갈래마다 조각 하나, 여섯 조각이 맞물림
def eleven():
    b = sv = ''; I = [('수업 화면', 44, 132, 504, 236, 4), ('혼자 연습', 558, 132, 504, 236, 4), ('함께 겨루기', 1072, 132, 504, 236, 4), ('3D 모험', 44, 378, 924, 526, 5), ('생각하고 탐구', 978, 378, 598, 292, 3), ('읽을거리', 978, 680, 340, 224, 2)]
    def knob(x, y, d, c):   # 볼록: 방향 d로 튀어나온 꼭지
        dx, dy = {'r': (1, 0), 'd': (0, 1), 'l': (-1, 0), 'u': (0, -1)}[d]; X, Y = x + dx * 22, y + dy * 22
        return f'<path d="M{x-dy*17-dx*6} {y-dx*17-dy*6}L{x+dy*17-dx*6} {y+dx*17-dy*6}L{X+dy*12} {Y+dx*12}L{X-dy*12} {Y-dx*12}Z" fill="{c}"/><circle cx="{X}" cy="{Y}" r="23" fill="{c}"/>', f'<circle cx="{X}" cy="{Y}" r="33" fill="#F3F6FA"/><path d="M{x-dy*27} {y-dx*27}L{x+dy*27} {y+dx*27}L{X+dy*22} {Y+dx*22}L{X-dy*22} {Y-dx*22}Z" fill="#F3F6FA"/>' + (f'<rect x="{x-16 if dx > 0 else x-45}" y="{y-45 if dx else y-16}" width="{16 if dx else 90}" height="{90 if dx else 16}" fill="{c}"/>')
    F = {g: mix(G[g][0], .62) for g, *_ in I}; base = holes = kn = ''
    for g, x, y, w, h, n in I: base += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="{F[g]}"/>'
    for x, y, d, g in ((548, 184, 'r', '수업 화면'), (1062, 184, 'r', '혼자 연습'), (296, 368, 'd', '수업 화면'), (810, 368, 'd', '혼자 연습'), (1324, 368, 'd', '함께 겨루기'), (968, 560, 'r', '3D 모험'), (1148, 670, 'd', '생각하고 탐구')):
        if y == 378: y = 379
        k, o = knob(x, y, d, F[g]); holes += o; kn += k
    for g, x, y, w, h, n in I:
        c, L = G[g]; b += f'<h3 style="position:absolute;left:{x+(62 if g in ('혼자 연습', '함께 겨루기') else 26)}px;top:{y+13}px;font-size:25px;font-weight:800;color:{dk(c, .3)}">{g}</h3>'
        rows = math.ceil(len(L) / n); rh = (h - 56) / rows
        for i, (k, _) in enumerate(L):
            r = i // n; m = min(n, len(L) - r * n); cw = (w - 40) / n; ox = (w - 40 - m * cw) / 2; b += f'<div style="position:absolute;left:{x+20+ox+(i%n)*cw:.0f}px;top:{y+(50 if rows > 1 else 54)+r*rh:.0f}px;width:{cw:.0f}px;height:{rh:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:{min(rh-32, 118):.0f}px;max-width:112%;object-fit:contain"><b>{nm(k)}</b></div>'
    return FF + '<style>body{background:#F3F6FA}.gr{position:absolute;right:46px;top:34px;background:#fff;color:#2B3A55}.gr .on{background:#2B3A55;color:#fff}h1{color:#2B3A55}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{base}{holes}{kn}</svg>' + top(50, 30) + gr() + b + dice(1356, 716, 140)
# 12 두툼한 벌집(4 + 9): 타일마다 두께와 번호, 말이 첫 칸에
def twelve():
    W = 184; H = W / .866; x0, y0 = 28, 160; sv = b = ''
    def hx(cx, cy, r): return ' '.join(f'{cx + r * math.sin(a * math.pi / 3):.1f},{cy - r * math.cos(a * math.pi / 3):.1f}' for a in range(6))
    for r, q, g, k, f in cells():
        x = x0 + W * (q + .5 + (.5 if r % 2 else 0)); y = y0 + H / 2 + r * H * .775; c = G[g][0]; R_ = H / 2 - 12
        sv += f'<polygon points="{hx(x, y + 15, R_)}" fill="{dk(c, .06)}" stroke="{dk(c, .06)}" stroke-width="15" stroke-linejoin="round"/><polygon points="{hx(x, y, R_)}" fill="{mix(c, .8)}" stroke="{mix(c, .8)}" stroke-width="15" stroke-linejoin="round"/>'
        b += f'<div style="position:absolute;left:{x-W/2:.0f}px;top:{y-H/2+8:.0f}px;width:{W}px;height:{H-8:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:104px"><b>{nm(k)}</b><span style="font-weight:800;font-size:16px;line-height:1.3;color:{dk(c, .15)}">{NO(r, q)}</span></div>' + (f'<div style="position:absolute;left:{x-100:.0f}px;top:{y-H/2+15:.0f}px;width:200px;text-align:center"><span style="background:{dk(c, .1)};color:#fff;font-weight:800;font-size:16px;border-radius:7px;padding:3px 11px">{g}</span></div>' if f else '')
    return FF + '<style>body{background:#1F6F6A}.gr{position:absolute;right:46px;top:32px;background:#185854;color:#DDF0EC}.gr .on{background:#FFD24A;color:#33260A}h1{color:#FFE9B8}</style>' + f'<svg style="position:absolute;inset:0" width="1620" height="950">{sv}</svg>' + top(50, 28) + gr() + b + dice(340, 10, 104, 'color:#fff')
# 13 큰 퍼즐 판 + 두께 + 초록 판 + 주사위 말(add=갈래마다 더 넣어 본 수 — 늘어났을 때를 보는 그림)
def thirteen(add=None):
    add = add or {}; bg = '#1D6B58'; e = 11; b = lo = up = mid_ = ''
    I = [('수업 화면', 40, 124, 502, 236), ('혼자 연습', 559, 124, 502, 236), ('함께 겨루기', 1078, 124, 502, 236), ('3D 모험', 40, 384, 922, 530), ('생각하고 탐구', 979, 384, 601, 290), ('읽을거리', 979, 698, 330, 216)]
    def shape(x, y, d, k=0):
        dx, dy = d; X, Y = x + dx * 25, y + dy * 25
        return f'<path d="M{x-dy*(17+k)-dx*12} {y-dx*(17+k)-dy*12}L{x+dy*(17+k)-dx*12} {y+dx*(17+k)-dy*12}L{X+dy*(13+k)} {Y+dx*(13+k)}L{X-dy*(13+k)} {Y-dx*(13+k)}Z"/><circle cx="{X}" cy="{Y}" r="{23+k}"/>'
    N = [(542, 170, (1, 0), '수업 화면'), (1061, 170, (1, 0), '혼자 연습'), (300, 360, (0, 1), '수업 화면'), (800, 360, (0, 1), '혼자 연습'), (1330, 360, (0, 1), '함께 겨루기'), (962, 628, (1, 0), '3D 모험'), (1150, 674, (0, 1), '생각하고 탐구')]
    col = {g: mix(G[g][0], .66) for g in G}; sd = {g: mix(G[g][0], .12) for g in G}; box = {g: (x, y, w, h) for g, x, y, w, h in I}
    for g, x, y, w, h in I: lo += f'<rect x="{x}" y="{y+e}" width="{w}" height="{h}" rx="22" fill="{sd[g]}"/>'; up += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="{col[g]}"/>'
    for x, y, d, g in N:
        x0, y0, w0, h0 = box[g]; hole = shape(x, y, d, 9); clip = f'<clipPath id="q{x}{y}"><path clip-rule="evenodd" d="M0 0H1620V950H0Z M{x0} {y0}V{y0+h0+(e if d[0] else 0)}H{x0+w0}V{y0}Z"/></clipPath>'
        mid_ += clip + f'<g clip-path="url(#q{x}{y})" fill="{bg}">{hole}</g><g fill="{sd[g]}" transform="translate(0 {e})" clip-path="url(#q{x}{y})">{shape(x, y, d)}</g><g fill="{col[g]}">{shape(x, y, d)}</g>'
    pos = {}
    for g, x, y, w, h in I:
        c, L = G[g]; L = [k for k, _ in L] + [None] * add.get(g, 0); n = len(L); W, H = w - 32, h - 58
        m = max(range(1, n + 1), key=lambda q: (min(W / q / 1.22, H / math.ceil(n / q) - 27), -q)); rows = math.ceil(n / m); cw, rh = W / m, H / rows; ih = min(rh - 30, cw / 1.16, 122)
        left = 66 if g in ('혼자 연습', '함께 겨루기') else 24; b += f'<h3 style="position:absolute;left:{x+left}px;top:{y+12}px;font-size:25px;font-weight:800;color:{dk(c, .38)}">{g}</h3>'
        for i, k in enumerate(L):
            r = i // m; u = min(m, n - r * m); ox = (W - u * cw) / 2; cx = x + 16 + ox + (i % m + .5) * cw; ty = y + 50 + r * rh; pos[k] = (cx, ty + rh)
            pic = f'<img src="{M.uri(k)}" style="height:{ih:.0f}px">' if k else f'<div style="height:{ih:.0f}px;width:{ih*1.05:.0f}px;border:3px dashed {dk(c, .1)};border-radius:14px;display:grid;place-items:center;font:400 {ih*.42:.0f}px T;color:{dk(c, .1)}">+</div>'
            b += f'<div style="position:absolute;left:{cx-cw/2:.0f}px;top:{ty:.0f}px;width:{cw:.0f}px;height:{rh:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px">{pic}<b style="font-size:{min(18.5, max(16, cw/6.6)):.1f}px">{nm(k) if k else "새 방"}</b></div>'
    px, py = pos['mine']; pw = f'<img src="{img("pawn")}" style="position:absolute;left:{px+22:.0f}px;top:{py-100:.0f}px;width:74px;filter:drop-shadow(0 6px 4px rgba(0,0,0,.3))">' if not add else ''
    return FF.replace("수학게임", "수학게임") + f'<style>body{{background:{bg}}}.gr{{position:absolute;right:40px;top:30px;background:#145143;color:#DDEFE7}}.gr .on{{background:#FFD24A;color:#33260A}}h1{{color:#FFE9B8}}</style><svg style="position:absolute;inset:0" width="1620" height="950">{lo}{up}{mid_}</svg>' + top(46, 26) + gr() + b + pw + dice(1346, 738, 142, 'color:#fff')
# 15 오락실 방: 게임기 여섯 대가 나란히, 화면마다 그 갈래의 방이 모두 보임 / 16 게임기 하나를 눌러 가까이 간 모습
ORD = ['수업 화면', '혼자 연습', '함께 겨루기', '3D 모험', '생각하고 탐구', '읽을거리']
def cab(g, x, y, w, h, n, big=0):
    c, L = G[g]; d = dk(c, .28); u = 2 if big else 1; sh = h * (.71 if big else .66); m = 74 * (1.25 if big else 1); rows = math.ceil(len(L) / n); iw = w - 44 * u; cw = (iw - 12) / n; rh = (sh - 16) / rows; o = ''
    o += f'<div style="position:absolute;left:{x-9*u}px;top:{y+14}px;width:{w+18*u}px;height:{h-14}px;border-radius:{22*u}px {22*u}px 12px 12px;background:{d}"></div><div style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-radius:{20*u}px {20*u}px 8px 8px;background:{c}"></div>'
    o += f'<div style="position:absolute;left:{x+14*u}px;top:{y+13}px;width:{w-28*u}px;height:{m-20}px;border-radius:12px;background:#FFF7D9;display:grid;place-items:center;font:400 {44 if big else 30 if w > 300 else 25}px/1 T;white-space:nowrap;color:{d}">{g}</div>'
    sx, sy = x + 22 * u, y + m + 6; o += f'<div style="position:absolute;left:{sx-7}px;top:{sy-7}px;width:{iw+14}px;height:{sh+14}px;border-radius:20px;background:#2A3142"></div><div style="position:absolute;left:{sx}px;top:{sy}px;width:{iw}px;height:{sh}px;border-radius:14px;background:{mix(c, .86)}"></div>'
    for i, (k, _) in enumerate(L):
        r = i // n; t = min(n, len(L) - r * n); ox = (iw - 12 - t * cw) / 2; ih = min(rh - (40 if big else 32), cw / (1.12 if big else 1.18), 150 if big else 112)
        o += f'<div style="position:absolute;left:{sx+6+ox+(i%n)*cw:.0f}px;top:{sy+8+r*rh:.0f}px;width:{cw:.0f}px;height:{rh:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:{ih:.0f}px"><b style="font-size:{22 if big else 16.5}px">{nm(k)}</b></div>'
    py = sy + sh + 16; ph = 58 * (1.15 if big else 1); o += f'<div style="position:absolute;left:{x-9*u}px;top:{py}px;width:{w+18*u}px;height:{ph}px;border-radius:12px;background:{mix(c, .3)};border-bottom:9px solid {d}"></div><div style="position:absolute;left:{x+(34 if big or w > 300 else 22)*u}px;top:{py-14}px;width:9px;height:48px;border-radius:5px;background:#39424E"></div><div style="position:absolute;left:{x+(34 if big or w > 300 else 22)*u-10}px;top:{py-30}px;width:29px;height:29px;border-radius:50%;background:#E5483D;box-shadow:inset -5px -5px 0 rgba(0,0,0,.14)"></div>'
    for j, q in enumerate(('#FFD24A', '#59C08A', '#fff')): o += f'<div style="position:absolute;left:{x+w-(34 if big or w > 300 else 14)*u-28-j*32}px;top:{py+14}px;width:25px;height:22px;border-radius:50%;background:{q};box-shadow:0 5px 0 {d}"></div>'
    return o
def arcade():
    b = ''; x = 36
    for g, w, n in zip(ORD, (176, 176, 176, 500, 176, 176), (1, 1, 1, 3, 1, 1)): b += cab(g, x, 150, w, 736, n); x += w + 34
    return FF + '<style>body{background:linear-gradient(#DCE6FA 0 800px,#B9A6DD 800px)}.gr{position:absolute;right:30px;top:34px;background:#fff;color:#3B3A6B}.gr .on{background:#3B3A6B;color:#fff}h1{color:#3B3A6B}</style>' + top(34, 30) + gr() + ''.join(f'<div style="position:absolute;left:{-60+q*240}px;top:800px;width:120px;height:150px;background:#AD98D6;transform:skewX(-22deg)"></div>' for q in range(8)) + b + dice(340, 14, 104)
def arcade2():
    side = f'<div style="position:absolute;inset:0;overflow:hidden"><div style="opacity:.6">{cab("함께 겨루기", -190, 190, 330, 700, 2)}{cab("생각하고 탐구", 1480, 190, 330, 700, 2)}</div></div>'
    ar = lambda x, d: f'<div style="position:absolute;left:{x}px;top:470px;width:74px;height:74px;border-radius:50%;background:#3B3A6B;display:grid;place-items:center"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="{d}"/></svg></div>'
    return FF + '<style>body{background:linear-gradient(#DCE6FA 0 800px,#B9A6DD 800px)}</style>' + ''.join(f'<div style="position:absolute;left:{-60+q*240}px;top:800px;width:120px;height:150px;background:#AD98D6;transform:skewX(-22deg)"></div>' for q in range(8)) + side + cab('3D 모험', 250, 26, 1120, 906, 5, 1) + ar(158, 'M15 5l-7 7 7 7') + ar(1388, 'M9 5l7 7-7 7')
# 17·18 입체 게임기(../arcade/arcade.js로 찍은 그림 위에 방 그림과 이름을 얹음): room.jpg·zoom.jpg와 자리 json이 같은 폴더에 있어야 함
def real(name, cols, big=0):
    import json
    b = ''; f = out / f'{name}.json'
    if not f.exists(): return ''
    for g, P in json.loads(f.read_text(encoding='utf-8')):
        X = [p[0] * 16.2 for p in P]; Y = [p[1] * 9.5 for p in P]; x, w, y, h = max(X[0], X[3]), 0, max(Y[0], Y[1]), 0; w = min(X[1], X[2]) - x; h = min(Y[2], Y[3]) - y; p = 14 if big and g == '3D 모험' else 4; x += p; w -= 2 * p; y += p + 2; h -= 2 * p + (18 if big and g == '3D 모험' else 12)
        c, L = G[g]; n = cols.get(g, 1); rows = math.ceil(len(L) / n)
        if len(L) == 2: y += h * .11; h *= .78
        cw, rh = w / n, h / rows; z = big and g == '3D 모험'; ih = min(rh - (46 if z else 31), cw / 1.18, 186 if z else 116)
        for i, (k, _) in enumerate(L):
            r = i // n; q = i % n; t = min(n, len(L) - r * n)
            if len(L) == 13 and n == 5: r, q, t = (0, i, 4) if i < 4 else (1, i - 4, 5) if i < 9 else (2, i - 9, 4)
            if len(L) == 13 and n == 4: r, q, t = (0, i, 3) if i < 3 else (1, i - 3, 4) if i < 7 else (2, i - 7, 3) if i < 10 else (3, i - 10, 3)
            if len(L) == 5 and n == 2: r, q, t = [(0, 0, 2), (0, 1, 2), (1, 0, 1), (2, 0, 2), (2, 1, 2)][i]
            cx = cw
            if len(L) == 13: m = w * (.03 if t == n else .01); cx = (w - 2 * m) / t; ox = m
            else: ox = (w - t * cx) / 2
            b += f'<div style="position:absolute;left:{x+ox+q*cx:.0f}px;top:{y+r*rh:.0f}px;width:{cx:.0f}px;height:{rh:.0f}px;display:flex;flex-direction:column;align-items:center;justify-content:center"><img src="{M.uri(k)}" style="height:{(ih * (.92 if t == 5 or len(L) == 5 else 1)) if n != 4 else 88 if t == 4 else 110:.0f}px"><b style="font-size:{25 if z else 19.5}px">{nm(k)}</b></div>'
    return b
def room3(): return FF + '<style>.gr{position:absolute;right:26px;top:26px;background:#fff;color:#3A3532}.gr .on{background:#3A3532;color:#fff}h1{color:#3A3532}</style><img src="room.jpg" style="position:absolute;inset:0;width:1620px;height:950px">' + top(28, 24) + gr() + dice(330, 4, 104) + real('room', {'3D 모험': 4, '생각하고 탐구': 2})
def zoom3():
    ar = lambda x, d: f'<div style="position:absolute;left:{x}px;top:430px;width:78px;height:78px;border-radius:50%;background:#3A3532;box-shadow:0 5px 12px rgba(40,30,20,.3);display:grid;place-items:center"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="{d}"/></svg></div>'
    return FF + '<img src="zoom.jpg" style="position:absolute;inset:0;width:1620px;height:950px">' + real('zoom', {'3D 모험': 5, '생각하고 탐구': 2}, 1) + ar(150, 'M15 5l-7 7 7 7') + ar(1392, 'M9 5l7 7-7 7')
for n, f in ((1, one), (2, two), (3, three), (4, four), (5, five), (6, six), (7, seven), (8, eight), (9, nine), (10, ten), (11, eleven), (12, twelve), (13, thirteen), (14, lambda: thirteen({'3D 모험': 4, '생각하고 탐구': 2, '함께 겨루기': 1, '읽을거리': 1})), (15, arcade), (16, arcade2), (17, room3), (18, zoom3)): (out / f'{n}.html').write_text('<!doctype html><meta charset="utf-8">' + f(), encoding='utf-8')
