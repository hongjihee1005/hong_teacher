"""차근차근 하늘의 태양·행성·지구·달 그림: python3 planets.py <텍스처 폴더> [이름…] → ../img/sky/*.webp
지구 earth-blue-marble.jpg(NASA 블루 마블)·달 lunar_surface.jpg(달 표면 사진)는 npm three-globe·globe.gl 꾸러미의 example에서 받음. 나머지 행성은 실제 모습의 특징을 보고 계산해 그린 것"""
import sys, numpy as np
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; OUT = H.parent / 'img/sky'; OUT.mkdir(parents=True, exist_ok=True); TX = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('.')
R0 = np.random.RandomState(7); GR = R0.rand(64, 64, 64).astype(np.float32)
def vn(p):
    i = np.floor(p).astype(int); f = p - i; f = f * f * (3 - 2 * f); i &= 63; j = (i + 1) & 63; g = lambda a, b, c: GR[a, b, c]
    x0, y0, z0 = i[..., 0], i[..., 1], i[..., 2]; x1, y1, z1 = j[..., 0], j[..., 1], j[..., 2]; fx, fy, fz = f[..., 0], f[..., 1], f[..., 2]; L = lambda a, b, t: a + (b - a) * t
    return L(L(L(g(x0, y0, z0), g(x1, y0, z0), fx), L(g(x0, y1, z0), g(x1, y1, z0), fx), fy), L(L(g(x0, y0, z1), g(x1, y0, z1), fx), L(g(x0, y1, z1), g(x1, y1, z1), fx), fy), fz)
def fbm(p, o=5):
    s = 0; a = .5; t = 0
    for k in range(o): s = s + a * vn(p * 2 ** k + 17.3 * k); t += a; a *= .52
    return s / t
def ball(n):
    """화면 점 → (x 오른쪽, y 위, z 앞), 안쪽인지"""
    g = (np.arange(n) + .5) / n * 2 - 1; X, Y = np.meshgrid(g, -g); r2 = X * X + Y * Y; Z = np.sqrt(np.clip(1 - r2, 0, 1)); return np.stack([X, Y, Z], -1).astype(np.float32), r2 < 1
def rot(p, ax, d):
    c, s = np.cos(np.radians(d)), np.sin(np.radians(d)); x, y, z = p[..., 0], p[..., 1], p[..., 2]
    return np.stack({'x': (x, c * y - s * z, s * y + c * z), 'y': (c * x + s * z, y, -s * x + c * z), 'z': (c * x - s * y, s * x + c * y, z)}[ax], -1)
def tex(im, p, lon0):
    A = np.asarray(im, np.float32) / 255; h, w = A.shape[:2]; la = np.arcsin(np.clip(p[..., 1], -1, 1)); lo = np.arctan2(p[..., 0], p[..., 2]) + np.radians(lon0)
    u = ((lo / np.pi + 1) / 2 % 1) * w - .5; v = np.clip((.5 - la / np.pi) * h - .5, 0, h - 1.001); i = np.floor(u).astype(int); j = np.floor(v).astype(int); f = (u - i)[..., None]; g = (v - j)[..., None]; a, b = i % w, (i + 1) % w
    return (A[j, a] * (1 - f) + A[j, b] * f) * (1 - g) + (A[j + 1, a] * (1 - f) + A[j + 1, b] * f) * g
mix = lambda a, b, t: np.asarray(a) * (1 - t[..., None]) + np.asarray(b) * t[..., None]
hx = lambda s: np.array([int(s[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def ramp(t, cs):
    k = np.linspace(0, 1, len(cs)); C = np.array([hx(c) for c in cs]); return np.stack([np.interp(t, k, C[:, i]) for i in range(3)], -1)
LT = np.array([-.5, .45, .74]); LT = LT / np.linalg.norm(LT)
def light(c, n, amb=.2, l=LT, g=1.12): d = np.clip((n * l).sum(-1), 0, 1); return c * (amb + (1 - amb) * d ** .8 * g)[..., None]
EN = dict(태양='sun', 수성='mercury', 금성='venus', 지구='earth', 화성='mars', 목성='jupiter', 토성='saturn', 천왕성='uranus', 해왕성='neptune')
def save(nm, c, a, n, q=86): nm = EN.get(nm, nm); im = Image.fromarray((np.clip(np.concatenate([c, a[..., None]], -1), 0, 1) * 255).astype(np.uint8), 'RGBA').resize((n, n) if isinstance(n, int) else n, Image.LANCZOS); im.save(OUT / f'{nm}.webp', quality=q, method=6); print(nm, (OUT / f'{nm}.webp').stat().st_size // 1024, 'KB')
N = 640; OT = 320
def crater(p, n, seed, lo=.02, hi=.2):
    r = np.random.RandomState(seed); h = np.zeros(p.shape[:2], np.float32)
    for _ in range(n):
        c = r.normal(size=3); c /= np.linalg.norm(c); s = lo * (hi / lo) ** (r.rand() ** 2.2); d = np.arccos(np.clip((p * c).sum(-1), -1, 1)) / s; h += s * np.where(d < 1, d * d * 1.1 - .85, .25 * np.exp(-((d - 1) / .28) ** 2)) * (d < 2)
    return h
def bump(n, h, k): gy, gx = np.gradient(h); q = n.copy(); q[..., 0] -= gx * k; q[..., 1] += gy * k; return q / np.linalg.norm(q, axis=-1, keepdims=True)
def P_수성(p, n): h = crater(p, 420, 3, .018, .17) + .03 * fbm(p * 5); t = fbm(p * 3 + 4); return light(ramp(np.clip(t * 1.5 - .3 + h * 1.6, 0, 1), ['6f6a63', '9b958c', 'c9c2b6']), bump(n, h, 95), .14)
def P_금성(p, n): w = fbm(p * 2.2, 4); q = p * np.array([1.2, 4.2, 1.2]); q[..., 1] += np.abs(p[..., 0]) * 1.6 + w * 2.4; t = fbm(q + 9); return light(ramp(np.clip(t * 2 - .5, 0, 1), ['b98534', 'dcb35c', 'f2d98f', 'fff3cd']), n, .24)
def P_화성(p, n):
    t = fbm(p * 2.1 + 31, 6); d = ss(.5, .62, t); c = mix(hx('d9814f'), hx('7c3a22'), d * .85); c = mix(c, hx('efb183'), ss(.55, .75, fbm(p * 3 + 2)) * .6); v = np.exp(-((p[..., 1] + .1 - .05 * np.sin(p[..., 0] * 9)) / .022) ** 2) * (np.abs(p[..., 0] + .1) < .42) * .55
    c = mix(c, hx('5a2413'), v); cap = ss(.9, .945, p[..., 1] + .05 * fbm(p * 9)); c = mix(c, hx('fdf7f0'), np.maximum(cap, ss(.945, .975, -p[..., 1] + .03 * fbm(p * 9)))); return light(c, bump(n, .03 * fbm(p * 9) + crater(p, 90, 5, .015, .06) * .6, 60), .16)
def bands(la, cs, p, w, f=5): la = la + w * (fbm(p * np.array([f, f * 3, f]) + 3, 5) - .5); return ramp(np.clip((la + 1) / 2, 0, 1), cs)
def P_목성(p, n):
    c = bands(p[..., 1], ['a5998c', 'b7a38f', 'd8c3a5', 'c79c74', 'efe3cd', 'e9d6b5', 'b27a50', '9e6239', 'e8d3b0', 'f7efdf', 'f3e6cb', 'a96b43', '8f5532', 'd9b48b', 'f0e4cf', 'cfae88', 'e0cdb0', 'a89684', '988c80'], p, .11, 4)
    u, v = (p[..., 0] - .3) / .2, (p[..., 1] + .36) / .105; r = np.sqrt(u * u + v * v) + .12 * (fbm(p * 14) - .5); c = mix(c, hx('f6ead6'), (1 - ss(1, 1.45, r)) * .85); c = mix(c, hx('c2512f'), (1 - ss(.72, 1.02, r)) * .95); return light(c, n, .2)
def P_천왕성(p, n): return light(ramp(np.clip((p[..., 1] * .7 + p[..., 0] * .5 + 1) / 2 + .03 * (fbm(p * np.array([2, 7, 2])) - .5), 0, 1), ['7cc8cf', '9adbde', 'b7ebe9', 'd2f6f2']), n, .26)
def P_해왕성(p, n):
    c = bands(p[..., 1], ['24479f', '2f5bc0', '3d72da', '3567cf', '4b86e6', '3868cd', '2b53b4'], p, .3, 2.4); u, v = (p[..., 0] + .22) / .2, (p[..., 1] + .2) / .11; c = mix(c, hx('182f78'), (1 - ss(.6, 1.1, np.sqrt(u * u + v * v))) * .9)
    k = ss(.66, .8, fbm(p * np.array([2.2, 15, 2.2]) + 8)) * .75 + np.exp(-((p[..., 1] + .07) / .016) ** 2) * (np.abs(p[..., 0] + .2) < .2) * .7; return light(mix(c, hx('eaf3ff'), np.clip(k, 0, 1)), n, .22)
def planet(nm):
    n, m = ball(N); p = n
    if nm == '토성':
        W = 4.4; w, h = 1320, 660; X, Y = np.meshgrid((np.arange(w) + .5) / w * W - W / 2, W / 4 - (np.arange(h) + .5) / h * W / 2); a = np.radians(-13); x, y = X * np.cos(a) - Y * np.sin(a), X * np.sin(a) + Y * np.cos(a); B = .3
        r2 = x * x + y * y; z = np.sqrt(np.clip(1 - r2, 0, 1)); q = np.stack([x, y, z], -1); q = rot(q, 'x', 17); c = bands(q[..., 1], ['9f8a63', 'b99f6e', 'd8bd83', 'e7d09a', 'cfae73', 'efdcae', 'f5e8c4', 'e2c68d', 'efdcae', 'd3b67d', 'c6a86f', 'a08a63'], q, .05, 3); nn = np.stack([X, Y, z], -1); c = light(c, nn, .2); al = (r2 < 1).astype(np.float32)
        d = np.sqrt(x * x + (y / B) ** 2); rg = ((d > 1.24) & (d < 2.1)).astype(np.float32); t = np.interp(d, [1.24, 1.5, 1.55, 1.9, 1.93, 1.985, 2.0, 2.1], [.25, .5, .95, .8, .05, .05, .62, .5]) * (.86 + .28 * vn(np.stack([d * 46, d * 0, d * 0], -1))); rc = ramp(np.clip(t, 0, 1), ['7d6a4c', 'b59b6c', 'e0c995', 'f6e7c0'])
        sh = np.exp(-((y - .0 + np.sqrt(np.clip(1 - x * x, 0, 1)) * B * 1.02) / .05) ** 2) * (r2 < 1) * .0; c = c * (1 - sh[..., None]); front = (y < 0) | (r2 >= 1); ra = rg * np.clip(t * 1.25, 0, 1) * front; shadow = ((x > .35) & (y > 0) & (np.abs(y / B * .95 - (x - .2) * 0) < 9) & (x < 1.35) & (r2 >= 1) & (x * .5 - y * .2 < .78)) * .55
        rc = rc * (1 - shadow * ss(1.5, .9, x))[..., None]; c = c * (1 - ra[..., None]) + rc * ra[..., None]; al = np.maximum(al, ra); return save(nm, c, al, (528, 264))
    if nm == '태양':
        n2 = 900; g = (np.arange(n2) + .5) / n2 * 2.8 - 1.4; X, Y = np.meshgrid(g, -g); r = np.sqrt(X * X + Y * Y); z = np.sqrt(np.clip(1 - r * r, 0, 1)); q = np.stack([X, Y, z], -1); t = fbm(q * 9, 5) * .6 + fbm(q * 26 + 4, 3) * .4; c = ramp(np.clip((t - .3) * 2 * (.55 + .55 * z), 0, 1), ['d9580e', 'f58a14', 'ffb52c', 'ffdb63', 'fff3b0'])
        for a, b, s in ((.3, .22, .05), (.42, .18, .028), (-.36, -.3, .04)): d = np.hypot(X - a, (Y - b)) / s; c = mix(c, hx('8a3208'), (1 - ss(.6, 1.15, d + .3 * (fbm(q * 30) - .5))) * .85)
        gl = np.clip(1 - (r - 1) / .4, 0, 1) ** 2.2 * .62 * (.75 + .5 * fbm(np.stack([X * 3, Y * 3, r], -1))); ins = (r < 1).astype(np.float32); return save(nm, c * ins[..., None] + hx('ffc13d') * (1 - ins[..., None]), np.maximum(ins, gl), 448)
    save(nm, globals()['P_' + nm](p, n), m.astype(np.float32), OT)
def cloud(p, c, k=.5): t = ss(.56, .74, fbm(p * np.array([3.2, 5, 3.2]) + 12, 6)); return mix(c, np.ones(3), t * k)
def earth(nm, lon, lat=0, tilt=0, l=LT, amb=.2, n=OT, lit=True, k=.5):
    q, m = ball(N); im = Image.open(TX / 'earth-blue-marble.jpg').convert('RGB'); im = im.resize((2048, 1024), Image.LANCZOS); p = rot(rot(q, 'z', tilt), 'x', lat); c = tex(im, p, lon) ** .6 * 1.2 + np.array([.0, .03, .07]); c = cloud(p, c, k); z = q[..., 2]; c = mix(c, hx('9fd4ff'), (1 - z) ** 3 * .55)
    save(nm, light(c, q, amb, l, 1.05) if lit else c * (.72 + .3 * z)[..., None], m.astype(np.float32), n)
def moon(age):
    q, m = ball(N); im = Image.open(TX / 'lunar_surface.jpg').convert('RGB'); c = tex(im, q, 0); g = c.mean(-1, keepdims=True); c = np.clip((g - .16) * 1.5 + .2, 0, 1) * np.array([1.06, 1.0, .88]); a = np.radians(age * 12); d = q[..., 0] * np.sin(a) - q[..., 2] * np.cos(a); t = ss(-.02, .1, d) * (.84 + .16 * np.clip(d, 0, 1)); dk = np.array([.17, .2, .33]) * (.75 + .5 * g); save(f'moon{age:g}', dk * (1 - t[..., None]) + c * t[..., None], m.astype(np.float32), OT)
ALL = {**{k: (lambda k=k: planet(k)) for k in '태양 수성 금성 화성 목성 토성 천왕성 해왕성'.split()}, '지구': lambda: earth('지구', 118, -24), 'pole': lambda: earth('pole', 128, -90, lit=False, n=440, k=.3),
 **{f'tl{i}{s}': (lambda i=i, s=s: earth(f'tl{i}{s}', 38 if i == 0 else 218, 0, 23.5 if s == 't' else 0, lit=False, n=340, k=.3)) for i in (0, 1) for s in 'tu'}, **{f'moon{a:g}': (lambda a=a: moon(a)) for a in (3.5, 7.5, 15, 22.5, 27)}}
for k in sys.argv[2:] or ALL: ALL[k]()
