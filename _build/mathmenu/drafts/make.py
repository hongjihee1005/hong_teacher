#!/usr/bin/env python3
"""수학게임 메뉴 보드게임 시안(2026-12-27 선생님 '보드게임처럼 하는 게 이쁘긴 했는데, 다른 시안은?') — python3 make.py 폴더 → 1.html 2.html 3.html (정적 그림용)"""
import sys, pathlib, random, math
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1])); import menu as M
import base64
out = pathlib.Path(sys.argv[1]); C = M.cards(M.OUT.read_text(encoding='utf-8')); G = {n: (c, L) for n, c, L in M.GROUPS}
img = lambda n: 'data:image/webp;base64,' + base64.b64encode((M.HERE / f'art3d/img/{n}.webp').read_bytes()).decode()
def nm(k): t = C[k][1]; return M.SHOW.get(t, t)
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
for n, f in ((1, one), (2, two), (3, three)): (out / f'{n}.html').write_text('<!doctype html><meta charset="utf-8">' + f(), encoding='utf-8')
