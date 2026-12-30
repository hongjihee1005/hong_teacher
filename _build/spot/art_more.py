#!/usr/bin/env python3
"""나머지 일곱 장면 그림 조각 만들기 (2026-12-30)

    python3 _build/spot/art_more.py <캔바 원본 폴더> <장면> [PNG도 남길 폴더]      # 장면: beach field snow farm living balcony kitchen

방법과 도구는 art_spring.py 와 같음: 장면마다 바탕 한 장과, 자리가 똑같이 맞는 짝 그림 한 장(물건을 더한 그림).
원본 이름: <장면>_바탕.png, <장면>_물건.png (1456×1088). 조각은 break/spot/art/<장면>/, 목록은 art_<장면>.js.
장면마다 다른 설정은 scenes/<장면>.py 에 둠: LIFT, DYE, FILL, MOVE, SPILL, SPILL2, SHADE, GROUND, fix(B)(바탕 손보기), redraw(obj, E).
"""
import sys, json, runpy, pathlib, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
sys.dont_write_bytecode = True
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
SRC, NAME = pathlib.Path(sys.argv[1]), sys.argv[2]; PNG = pathlib.Path(sys.argv[3]) if len(sys.argv) > 3 else None
import art_spring as K
from art_spring import H, W

def rd(k):
    im = cv2.cvtColor(np.array(Image.open(SRC / f'{NAME}_{k}.png').convert('RGB')), cv2.COLOR_RGB2BGR); assert im.shape[:2] == (H, W), (k, im.shape); return im
def shift(o, dx, dy): r = tuple(cv2.warpAffine(v.astype(np.float32), np.float32([[1, 0, dx], [0, 1, dy]]), (W, H)) for v in o); return r[0], r[1] > .5
HUE = {'red': (8, 54), 'orange': (44, 76), 'yellow': (68, 104), 'green': (104, 172), 'blue': (222, 292), 'purple': (288, 336), 'brown': (30, 85)}
def seed(im, rule):
    """빛깔 고르기를 짧게 적는 법: ('red', 짙기 최소, 밝기 최소, 밝기 최대) 또는 ('at', (x, y), 빛깔 폭, 짙기 배) = 그 자리 빛깔과 비슷한 곳, ('grey', 짙기 최대, 밝기 최소, 밝기 최대) = 흰·회색"""
    if rule == 'navy': return ((205, 308), (6, 75), (3, 52))
    if not isinstance(rule[0], str): return rule
    k, *r = rule
    if k == 'grey': c, l0, l1 = (r + [12, 40, 101][len(r):]); return ((0, 361), (0, c), (l0, l1))
    if k == 'at':
        (x, y), w, m = (r + [None, 20, .45][len(r):]); L = np.median(K.bgr2lab(im)[y - 4:y + 5, x - 4:x + 5].reshape(-1, 3), 0); h = np.degrees(np.arctan2(L[2], L[1])) % 360; c = np.hypot(L[1], L[2])
        return ((max(0, h - w), min(360, h + w)), (c * m, 140), (8, 99))
    c, l0, l1 = (r + [24, 8, 99][len(r):]); return (HUE[k], (c, 140), (l0, l1))
def paste(im, src, M):   # 전체 크기 조각 src 를 자리만 바꿔 im 위에 얹음
    a = src[..., 3:] / 255; t = cv2.warpAffine(np.dstack([src[..., :3] * a, a]).astype(np.float32), np.float32(M), (W, H), flags=cv2.INTER_AREA if abs(M[0][0]) < .7 else cv2.INTER_LINEAR); q = t[..., 3:]; b = im[..., 3:] / 255; o = q + b * (1 - q)
    im[:] = np.dstack([(t[..., :3] + im[..., :3] * b * (1 - q)) / np.maximum(o, 1e-3), o * 255])
def blades(x0, x1, by, d, seed=1):   # 물건 밑동을 가리는 풀잎 모양(바탕의 풀이 앞으로 보이게)
    r = np.random.RandomState(seed); q = []; x = x0 - 4
    while x < x1 + 4: w = r.uniform(3.5, 7); h = d * r.uniform(.45, 1.15); t = x + r.uniform(-3, 3); q.append([(x - w / 2, by + 6), (t, by - h), (x + w / 2, by + 6)]); x += w * r.uniform(.55, .95)
    return K.aa(q, .55)
def put(o, C, n):
    """PLACE = {이름: dict(k=크기, at=(가운데 x, 바닥 y), flip=뒤집기, hide=[앞에 있는 사람·나무 자리], grass=밑동을 가릴 풀 높이)} → 자리를 옮기는 함수"""
    P = C.get('PLACE', {}).get(n)
    if not P: return lambda q: q
    b = K.crop(o[1] * 255.); k = P.get('k', 1); x, y = P['at']; f = -k if P.get('flip') else k; M = np.float32([[f, 0, x - f * (b[0] + b[2]) / 2], [0, k, y - k * b[3]]]); g = np.ones((H, W), np.float32)
    if P.get('hide'): g *= 1 - K.aa(P['hide'], .6)
    if P.get('front'): g *= 1 - np.clip(C['FRONT'], 0, 1)
    w = (b[2] - b[0]) * k / 2
    if P.get('grass'): g *= 1 - blades(x - w - 12, x + w + 12, y, P['grass'], len(n) + int(x)); g[y + 1:] *= .0 if P['grass'] > 14 else 1
    def go(q): z = np.zeros((H, W, 4), np.float32); paste(z, q.astype(np.float32), M); z[..., 3] *= g; return z
    return go
def near(o):   # 눈 바탕까지 함께 뜬 조각: 물건과 그림자 둘레만 남기고 맨눈은 비워, 네모난 자국이 보이지 않게
    im, A = o; L = K.bgr2lab(im[..., :3]); q = cv2.morphologyEx(((np.hypot(L[..., 1], L[..., 2]) > 6.5) | (L[..., 0] < 88)).astype(np.uint8) * (im[..., 3] > 120).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))); n, lb, st, _ = cv2.connectedComponentsWithStats(q); q = np.isin(lb, [i for i in range(1, n) if st[i, 4] > 400]).astype(np.uint8)
    im = im.copy(); im[..., 3] *= cv2.GaussianBlur(cv2.dilate(cv2.morphologyEx(q, cv2.MORPH_CLOSE, np.ones((15, 15))), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))).astype(np.float32), (0, 0), 3); return im, A
def trace(o, P, ps):   # 손으로 딴 테두리(놓인 자리 기준)로 물건만 남김(바닥과 빛깔이 비슷해 테두리가 끊기는 것)
    im, A = o; b = K.crop(A * 255.); k = P.get('k', 1); x, y = P['at']; q = K.fillp([[((u - x) / k + (b[0] + b[2]) / 2, (v - y) / k + b[3]) for u, v in ps]]).astype(np.uint8); m = cv2.dilate(q, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); im = im.copy(); im[..., 3] = cv2.GaussianBlur(m.astype(np.float32), (0, 0), .7) * 255; return im, m > 0
def shade(o, col=(92, 128, 164), d=.34):   # 떠내면서 사라진 바닥 그림자를 물건 밑에 깔아 줌
    im, A = o; b = K.crop(A * 255.); w = (b[2] - b[0]) / 2; x = (b[0] + b[2]) / 2; e = K.aa([[(x + w * 1.02 * np.cos(t), b[3] - min(w * .12, 9) + w * .13 * np.sin(t)) for t in np.linspace(0, 6.283, 60)]], 3) * d
    a = im[..., 3] / 255; al = a + e * (1 - a); return np.dstack([(im[..., :3] * a[..., None] + np.array(col, np.float32) * (e * (1 - a))[..., None]) / np.maximum(al, 1e-3)[..., None], al * 255]), A
def tight(o, kind, hole=900, bare=0):   # 바닥까지 함께 뜬 조각에서 바닥 빛깔(눈·풀·모래와 양탄자)을 걷어 내고 물건만 남긴 뒤, 새 그림자를 깔아 줌
    im, A = o; L = K.bgr2lab(im[..., :3]); c = np.hypot(L[..., 1], L[..., 2]); h = np.degrees(np.arctan2(L[..., 2], L[..., 1])) % 360
    g = (c < 11) & (L[..., 0] > 68) | (h > 215) & (h < 305) & (c < 28) & (L[..., 0] > 58) if kind == 'snow' else (h > 60) & (h < 102) & (L[..., 0] > 70) & (c < 46) if kind == 'sand' else (h > 40) & (h < 105) & (L[..., 0] > 66) & (c > 9.5) & (c < 30) if kind == 'tile' else (h > 92) & (h < 140) & (c > 26)
    q = cv2.morphologyEx((~g & (im[..., 3] > 215)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((2, 2))); n, lb, st, _ = cv2.connectedComponentsWithStats(q); q = (lb == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
    q = cv2.morphologyEx(q, cv2.MORPH_CLOSE, np.ones((5, 5))); hh = cv2.findContours(q, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    for e, r in zip(hh[0], hh[1][0]):
        if r[3] >= 0 and cv2.contourArea(e) < hole: cv2.drawContours(q, [e], -1, 1, -1)
    a = cv2.GaussianBlur(q.astype(np.float32), (0, 0), .7); b = K.crop(q * 255.); w = (b[2] - b[0]) / 2; x = (b[0] + b[2]) / 2
    e = K.aa([[(x + w * 1.05 * np.cos(t), b[3] - min(w * .12, 9) + w * .13 * np.sin(t)) for t in np.linspace(0, 6.283, 60)]], 3) * (0 if bare else .34); col = np.array({'snow': (206, 170, 140), 'sand': (92, 128, 164), 'tile': (120, 146, 172)}.get(kind, (30, 74, 62)), np.float32); al = a + e * (1 - a)
    return np.dstack([(im[..., :3] * a[..., None] + col * (e * (1 - a))[..., None]) / np.maximum(al, 1e-3)[..., None], al * 255]), q > 0
def lend(name, cx, cy, w, keep=None, shade=None):
    """다른 장면의 온전한 그림(lend/ 에 따로 둔 원본, 장면/이름)을 빌려 가운데 (cx, cy), 너비 w 로 놓은 조각. keep 은 남길 자리(그 그림의 점), shade 는 바닥 그림자 (cx, cy, 반너비, 반높이)"""
    r = cv2.imread(str(HERE / 'lend' / (name.split('/')[-1] + '.webp')), cv2.IMREAD_UNCHANGED).astype(np.float32); h0, w0 = r.shape[:2]; full = np.zeros((H, W, 4), np.float32); full[200:200 + h0, 200:200 + w0] = r; s = w / w0
    if keep: full[..., 3] *= K.aa([[(x + 200, y + 200) for x, y in keep]], .6)
    im = np.zeros((H, W, 4), np.float32); im[..., :3] = K.SHADE
    if shade: x, y, a, b = shade; im[..., 3] = K.aa([[(x + a * np.cos(t), y + b * np.sin(t)) for t in np.linspace(0, 6.283, 60)]], 5) * 107
    paste(im, full, [[s, 0, cx - s * (200 + w0 / 2)], [0, s, cy - s * (200 + h0 / 2)]]); return im, im[..., 3] > 200
def spill(n, key, rule, C):   # 테두리 바깥에 남은 본디 색까지: 바닥과 빛깔이 비슷한 노랑·베이지·회색은 빼고
    (h0, h1), (c0, _) = rule[:2]; return .55 if c0 > 0 and key not in C.get('NOSPILL', []) and not (h0 >= 55 and h1 <= 112) else 0
def main():
    C = runpy.run_path(str(HERE / 'scenes' / f'{NAME}.py'), init_globals={'K': K, 'np': np, 'cv2': cv2})
    K.OUT = HERE.parents[1] / 'break' / 'spot' / 'art' / NAME; K.PNG = PNG
    for k, d in (('SPILL', set()), ('SPILL2', {}), ('SHADE', (60, 60, 60)), ('GROUND', None)): setattr(K, k, C.get(k, d))
    K.paste, K.lend, K.blades = paste, lend, blades; K.HOLE = 500; K.HI = .8
    for q, e in ((K.OUT, 'webp'), (PNG, 'png')):
        if q: q.mkdir(parents=True, exist_ok=True); [p.unlink() for p in q.glob('*.' + e)]
    E = rd('바탕'); P = K.warp(E, rd('물건')); La, Lb = K.bgr2lab(E), K.bgr2lab(P); pool = ThreadPoolExecutor(4)
    jobs = {n: pool.submit(K.lift, E, P, La, Lb, ps, o) for n, (ps, o) in C['LIFT'].items()}; obj = {n: j.result() for n, j in jobs.items()}
    for n in C.get('SOFT', []):   # 바닥까지 함께: 둘레는 바탕 빛깔에 맞추고 가장자리를 흐림
        R = K.fillp([C['LIFT'][n][0]]); R[:3] = R[-3:] = 0; s = np.abs(P.astype(np.float32) - E).max(2); w = cv2.GaussianBlur((cv2.GaussianBlur(s, (0, 0), 3) < 7).astype(np.float32), (0, 0), 1); g = cv2.GaussianBlur((E.astype(np.float32) - P) * w[..., None], (0, 0), 14) / np.maximum(cv2.GaussianBlur(w, (0, 0), 14), .02)[..., None]
        a = np.clip((cv2.distanceTransform(cv2.copyMakeBorder(R.astype(np.uint8), 0, 0, 20, 20, cv2.BORDER_REPLICATE), cv2.DIST_L2, 5)[:, 20:-20] - 1) / 8, 0, 1); a = a * a * (3 - 2 * a); a = a * (1 - K.aa(C['LIFT'][n][1]['cut'], 2)) if 'cut' in C['LIFT'][n][1] else a; obj[n] = (np.dstack([(P + g).clip(0, 255), a * 255]).astype(np.float32), cv2.erode(R.astype(np.uint8), np.ones((19, 19))) > 0)
    for n, (dx, dy) in C.get('MOVE', {}).items(): obj[n] = shift(obj[n], dx, dy)
    B = C['fix'](E.astype(np.float32), P.astype(np.float32)) if 'fix' in C else E.astype(np.float32)
    if 'redraw' in C: C['redraw'](obj, E, P)
    for n, q in C.get('PLACE', {}).items():
        if q.get('trace'): obj[n] = trace(obj[n], q, q['trace'])
        if q.get('near'): obj[n] = near(obj[n])
        if q.get('shade'): obj[n] = shade(obj[n])
        if q.get('tight'): obj[n] = tight(obj[n], q['tight'], q.get('hole', 900), q.get('bare', 0))
    def one(n):
        im, A = (B, None) if n == 'base' else obj[n]; go = (lambda q: q) if n == 'base' else put(obj[n], C, n); im2 = go(im); A2 = A if A is None or n not in C.get('PLACE', {}) else im2[..., 3] > 170; b = (0, 0, W, H) if n == 'base' else K.crop(im2[..., 3]); e = {'b': K.unit(b), 'o': K.unit(b if A is None else K.crop(A2 * 255)), 'c': {}, 'v': {}}
        K.save(n, im2[b[1]:b[3], b[0]:b[2]], 84 if n == 'base' else 88)
        for key, (ps, rule, names, *mn) in C['DYE'].get(n, {}).items():
            rule = seed(im, rule); print(n, key, [[round(float(v)) for v in q] for q in rule], flush=True)
            try: mk, base, org = K.mask(im, ps, rule, None if A is None else im[..., 3], mn[0] if mn else None, n == 'base' and key[:3] in ('top', 'bot'), spill(n, key, rule, C) or K.SPILL2.get((n, key), 0), K.BLADE.get(n), C.get('HOLE', {}).get(n))
            except IndexError: print('!!', n, key, '고른 곳이 없음', flush=True); continue
            mk = mk * (1 - K.aa(mn[1], .7)) if len(mn) > 1 and mn[1] else mk
            if len(mn) > 2 and mn[2]:   # 잎 사이로 비친 본디 색 조각까지: (자리, 빛깔 a~b, 짙기, 밝기 최소)
                q, h0, h1, c0, l0 = mn[2]; L = K.bgr2lab(im); h = np.degrees(np.arctan2(L[..., 2], L[..., 1])) % 360; mk = np.maximum(mk, cv2.GaussianBlur((K.fillp([q]) & (h > h0) & (h < h1) & (np.hypot(L[..., 1], L[..., 2]) > c0) & (L[..., 0] > l0)).astype(np.float32), (0, 0), .7))
            if len(mn) > 3: mk = np.maximum(mk, K.aa(mn[3], .7))   # 빛깔로 골라지지 않는 그늘
            lo = K.bgr2lab(np.array([[org[::-1]]], np.float32))[0, 0]; al = mk * (255 if A is None else im[..., 3]) * (1 - K.BLADE.get(n, 0)); z = K.crop(go(np.dstack([im[..., :3], al]))[..., 3])
            nm = [c for c in names if np.linalg.norm(K.bgr2lab(np.array([[K.COL[c][::-1]]], np.float32))[0, 0] - lo) > 24]
            for c in nm: K.save(f'{n}_{key}_{c}', go(np.dstack([K.dye(im, base, K.COL[c]), al]))[z[1]:z[3], z[0]:z[2]])
            e['c'][key] = {'b': K.unit(z), 'n': nm, 'o': org}
        for v, p in C.get('FILL', {}).get(n, []):
            m = K.fillp([p]); s = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)[..., None]; src = cv2.inpaint(im[..., :3].clip(0, 255).astype(np.uint8), m.astype(np.uint8), 5, cv2.INPAINT_TELEA); z = K.crop(s[..., 0] * 255)
            K.save(f'{n}_{v}', np.dstack([src, s * 255])[z[1]:z[3], z[0]:z[2]]); e['v'][v] = K.unit(z)
        return n, e
    man = dict(pool.map(one, ['base'] + list(obj)))
    for n, e in man.items(): print(n, e['o'], {k: len(v['n']) for k, v in e['c'].items()})
    (HERE / f'art_{NAME}.js').write_text(f'/* art_more.py 가 만든 목록(손으로 고치지 말 것) */\nvar SDART_{NAME} = ' + json.dumps(man, ensure_ascii=False, separators=(',', ':')) + f";\nif (typeof module !== 'undefined') module.exports = SDART_{NAME};\n")
    fs = list(K.OUT.glob('*.webp')); print(len(fs), '개', round(sum(p.stat().st_size for p in fs) / 1024), 'KB')
if __name__ == '__main__': main()
