"""지도 바탕 그림: python3 maps.py <텍스처 폴더> → ../img/map/*.webp
earth-topology.png·earth-blue-marble.jpg·earth-water.png(NASA 공개 자료, npm three-globe 꾸러미의 example/img), 나라 범위는 ../geo.json"""
import sys, json, numpy as np
from pathlib import Path
from PIL import Image
T = Path(sys.argv[1]); H = Path(__file__).resolve().parent.parent; O = H / 'img/map'; GEO = json.loads((H / 'geo.json').read_text())
A = lambda f, m: np.asarray(Image.open(T / f).convert(m), np.float32) / 255
topo = A('earth-topology.png', 'L'); bm = A('earth-blue-marble.jpg', 'RGB'); wat = A('earth-water.png', 'L')
def smp(a, lo, la, cub=False):
    h, w = a.shape[:2]; u = ((lo + 180) / 360 % 1) * w - .5; v = np.clip((90 - la) / 180 * h - .5, 0, h - 1.001); i = np.floor(u).astype(int); j = np.floor(v).astype(int); f, g = u - i, v - j
    if cub: f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g)
    if a.ndim == 3: f, g = f[..., None], g[..., None]
    p, q = i % w, (i + 1) % w; return (a[j, p] * (1 - f) + a[j, q] * f) * (1 - g) + (a[j + 1, p] * (1 - f) + a[j + 1, q] * f) * g
def grid(x0, x1, y0, y1, w, h): return np.meshgrid(x0 + (np.arange(w) + .5) / w * (x1 - x0), y1 - (np.arange(h) + .5) / h * (y1 - y0))
lerp = lambda x, k, c: np.stack([np.interp(x, k, np.array(c)[:, i]) for i in range(3)], -1) / 255
def shade(h, k): gy, gx = np.gradient(h); return np.clip(1 - (gx + gy) * k, .7, 1.25)
def sea(lo, la):
    c = smp(bm, lo, la, True); d = np.clip((c[..., 2] - .06) / .34, 0, 1); return lerp(d, [0, .35, .7, 1], [[142, 199, 234], [163, 212, 240], [188, 226, 246], [208, 236, 248]])
def land(lo, la, k, pale=1):
    """연한 자연 빛깔의 땅: 낮은 곳 초록 → 높은 곳 누런빛, 마른 곳은 모래빛, 눈 덮인 곳은 흰빛"""
    h = np.clip(smp(topo, lo, la, True) / .55, 0, 1) ** .6; b = smp(bm, lo, la, True); dry = np.clip((b[..., 0] - b[..., 1] * .98) * 7, 0, 1) * np.clip(b.mean(-1) * 2.2, 0, 1); ice = np.clip((b.min(-1) - .72) * 6, 0, 1)
    c = lerp(h, [0, .3, .55, .8, 1], [[203, 224, 166], [216, 226, 166], [233, 219, 160], [222, 190, 134], [196, 158, 112]]); c = c * (1 - dry[..., None] * .75) + np.array([240, 222, 172]) / 255 * dry[..., None] * .75; c = c * (1 - ice[..., None]) + np.array([248, 251, 253]) / 255 * ice[..., None]; return np.clip(c * shade(h, k)[..., None], 0, 1)
def save(n, c, a=None, q=80):
    c = (np.clip(c, 0, 1) * 255).astype(np.uint8); im = Image.fromarray(c) if a is None else Image.fromarray(np.dstack([c, (np.clip(a, 0, 1) * 255).astype(np.uint8)]), 'RGBA'); im.save(O / f'{n}.webp', quality=q, method=6); print(n, im.size, (O / f'{n}.webp').stat().st_size // 1024)
def pair(n, box, w, h, k):  # 바다 그림 + 땅 그림(해안선으로 오려 씀)
    lo, la = grid(*box, w, h); save('sea_' + n, sea(lo, la), q=70); save('land_' + n, land(lo, la, k))
if len(sys.argv) < 3: pair('world', (-180, 180, -84, 84), 1300, 607, 3.4); pair('east', (108, 150, 25, 50), 820, 610, 7)
def kor():  # 우리나라는 크게 늘려 쓰므로 부드럽게 키우고 잔주름을 더함
    b = (123.5, 132.9, 32.6, 43.4); w, h = 620, 712; lo, la = grid(*b, w, h); save('sea_kor', sea(lo, la), q=70); t = Image.open(T / 'earth-topology.png').convert('L'); W, H_ = t.size
    g = np.asarray(t.transform((w, h), Image.EXTENT, ((b[0] + 180) / 360 * W, (90 - b[3]) / 180 * H_, (b[1] + 180) / 360 * W, (90 - b[2]) / 180 * H_), Image.BICUBIC), np.float32); v = np.clip(g / 78, 0, 1) ** .62; n = np.random.RandomState(3).rand(104, 90); n = np.asarray(Image.fromarray((n * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
    save('land_kor', lerp(v, [0, .2, .45, .7, 1], [[214, 232, 180], [224, 233, 182], [236, 228, 176], [232, 208, 158], [214, 178, 130]]) * shade(v + (n - .5) * .14 * v, 9)[..., None])
kor()
def globe(lon, lat, n=560):
    g = (np.arange(n) + .5) / n * 2 - 1; X, Y = np.meshgrid(g, -g); r2 = X * X + Y * Y; Z = np.sqrt(np.clip(1 - r2, 0, 1)); f = np.radians(lat); y = Y * np.cos(f) + Z * np.sin(f); z = Z * np.cos(f) - Y * np.sin(f); la = np.degrees(np.arcsin(np.clip(y, -1, 1))); lo = np.degrees(np.arctan2(X, z)) + lon
    w = np.clip((smp(wat, lo, la) - .5) * 4 + .5, 0, 1)[..., None]; c = land(lo, la, 5) * (1 - w) + sea(lo, la) * w; d = np.clip(-X * .42 + Y * .46 + Z * .78, 0, 1); c = c * (.62 + .46 * d)[..., None]; c = c + (np.clip(d, .9, 1) - .9)[..., None] * 1.2; save(f'globe_{lon}_{lat}', c, np.clip((1 - np.sqrt(r2)) * n / 2, 0, 1), 84)
for p in ((125, 18), (125, 12), (125, 25), (10, 30)): globe(*p)
for c in 'cl it mn ru eg jp fr nz gb au br us kr'.split():  # draw_geo.js B.ctry와 같은 범위 셈
    rs = GEO['K'] if c == 'kr' else GEO['C'][c]
    if c in ('ru', 'nz'): rs = [[[p[0] + 360 if p[0] < -60 else p[0], p[1]] for p in r] for r in rs]
    if c == 'us': rs = [r for r in rs if r[0][0] > -130 and r[0][1] < 50]
    P = [p for r in rs for p in r]; x0, x1 = min(p[0] for p in P), max(p[0] for p in P); y0, y1 = min(p[1] for p in P), max(p[1] for p in P); kx = np.cos(np.radians((y0 + y1) / 2)); m = 420 / max((x1 - x0) * kx, y1 - y0); lo, la = grid(x0, x1, y0, y1, max(40, int((x1 - x0) * kx * m)), max(40, int((y1 - y0) * m)))
    b = np.clip(smp(bm, lo, la, True) ** .5 * 1.16, 0, 1); save('c_' + c, b * shade(np.clip(smp(topo, lo, la, True) / .5, 0, 1), 4)[..., None], q=78)
# 산 그늘(비치는 어두운 무늬, 그대로 겹쳐 씀): 산줄기 무늬
r = np.random.RandomState(4); W, Hh = 620, 400; h = 0
for i in range(6):
    s = 2 ** i; n = r.rand(3 * s + 3, 4 * s + 3).astype(np.float32); h = h + np.abs(np.asarray(Image.fromarray((n * 255).astype(np.uint8)).resize((W, Hh), Image.BICUBIC), np.float32) / 255 - .5) * 2 * .55 ** i
g = np.clip(.5 - (np.gradient(-h)[1] + np.gradient(-h)[0]) * 11, 0, 1); save('hill', np.zeros((Hh, W, 3)) + np.array([.24, .25, .12]), .42 * (1 - np.clip(g * 1.9, 0, 1)), 60)
