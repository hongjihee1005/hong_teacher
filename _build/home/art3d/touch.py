"""찍은 학교 그림 다듬기(2026-12-31 선생님 '글자와 이미지가 어울리는지, 위치나 크기는 적당한지'). pack.py가 새로 찍은 그림에만 한 번 부름 — 이미 넣은 webp에 다시 돌리지 말 것(이름판이 또 늘어남).
이름판이 낮아 글자가 테두리에 닿던 것(e·f)은 판을 아래로 늘리고, 미래학교(d)는 둥근 방 밖으로 비어져 나온 뒷벽 조각과 이름 밑줄을 지우고 천문대를 방 위 가운데로 옮김. 좌표는 1600×1500 그림의 점."""
import json, math, pathlib
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
P = pathlib.Path(__file__).resolve().parent / 'pts'
GROW = dict(e=14, f=10)   # 이름판을 늘린 길이(점) — home.py의 SEAT와 함께
# 미래학교: 방 밖으로 비어져 나온 뒷벽 조각
GHOST = [[(520, 326), (642, 326), (642, 338), (586, 338), (552, 341), (543, 336), (530, 333)], [(272, 334), (313, 334), (303, 344), (293, 355), (284, 367), (272, 380)], [(549, 336), (584, 336), (584, 372), (575, 362), (564, 350), (556, 342)],
         [(608, 335), (647, 335), (630, 356), (610, 374), (608, 376)], [(904, 337), (931, 337), (931, 374), (921, 363), (913, 350), (905, 342)],
         [(931, 335), (968, 336), (940, 366), (931, 376)], [(1228, 335), (1263, 335), (1263, 368), (1251, 355), (1240, 343)],
         [(379, 607), (407, 607), (400, 613), (380, 634)], [(641, 592), (658, 592), (671, 602), (684, 606), (690, 606), (690, 640), (674, 623), (662, 610)],
         [(710, 606), (737, 606), (720, 623), (711, 634)], [(970, 592), (996, 590), (1013, 599), (1032, 600), (1032, 637), (1018, 622), (1006, 608), (992, 601)],
         [(1030, 600), (1078, 600), (1055, 617), (1035, 640), (1030, 635)], [(1295, 589), (1315, 585), (1353, 599), (1353, 622), (1342, 609), (1322, 598)],
         [(282, 852), (321, 852), (305, 865), (283, 892)], [(572, 872), (590, 872), (590, 900), (580, 887)], [(615, 872), (634, 872), (625, 882), (615, 893)],
         [(903, 870), (936, 869), (936, 905), (921, 886)], [(936, 869), (971, 869), (953, 889), (936, 908)], [(1235, 861), (1266, 861), (1266, 896), (1253, 880), (1241, 868)]]
def mask(size, polys, blur=.6):
    m = Image.new('L', size, 0); d = ImageDraw.Draw(m)
    for q in polys: d.polygon(q, fill=255)
    return m.filter(ImageFilter.GaussianBlur(blur))
def grow(a, x0, x1, l, s, cut, end, n):
    """세로로 늘리기: 기준점 l에서 cut만큼 아래 줄을 n점 늘여 end까지를 아래로 밀어 냄(기울기 s)"""
    o = a.copy()
    for x in range(round(x0), round(x1) + 1):
        y = l[1] + s * (x - l[0]); c, e = round(y + cut), round(y + end); o[c + n:e + n + 1, x] = a[c:e + 1, x]; o[c:c + n, x] = a[c, x]
    return o
def fill(m):
    """가장자리에서 닿지 않는 안쪽 구멍을 메움"""
    q = Image.new('L', (m.shape[1] + 2, m.shape[0] + 2), 0); q.paste(Image.fromarray(m.astype('uint8') * 255), (1, 1)); ImageDraw.floodfill(q, (0, 0), 128); return np.asarray(q)[1:-1, 1:-1] != 128
def soft(m, r=.7): return Image.fromarray(m.astype('uint8') * 255).filter(ImageFilter.GaussianBlur(r))
# 배움터 팻말 앞 빨간 재생 상자가 팻말 모서리를 가리던 것: 상자를 떼어 줄이고 팻말 오른쪽 바닥으로. 가렸던 모서리와 기둥은 옆 팻말(교실 산책)에서 가져옴
# 학교마다 (상자 둘레를 자른 곳의 왼쪽 위, 상자 네 변, 두 팻말의 거리, 팻말 오른쪽 끝, 기둥 왼쪽·바닥, 길 왼쪽 변의 두 점, 팻말 아래 끝) — 자른 곳 안은 5/3배로 잰 값
BOX = {'a': ((594, 1224), (159, 190, 332, 346), (271, -16), 216, (138, 350), (112, 48, 332, 383), 42), 'b': ((602, 1224), (165, 190, 331, 338), (257, -7), 225, (152, 343), (232, 85, 375, 383), 41),
       'c': ((603, 1202), (165, 193, 331, 338), (256, -9), 225, (151, 343), (250, 70, 403, 383), 40), 'd': ((618, 1208), (175, 195, 330, 331), (240, -7), 232, (163, 337), (260, 85, 403, 383), 37),
       'e': ((574, 1229), (174, 195, 329, 331), (238, -6), 232, (164, 336), (280, 65, 397, 383), 37), 'f': ((578, 1197), (172, 194, 330, 331), (241, -5), 231, (162, 338), (290, 145, 400, 383), 40)}
def box(k, im):
    (ox, oy), (l, t, r, b), (dx, dy), sr, (gl, gb), (ax, ay, bx, by), sb = BOX[k]; X = lambda v: ox + v * .6; Y = lambda v: oy + v * .6; im = im.convert('RGBA'); a = np.asarray(im).copy()
    x0, y0, x1, y1 = round(X(l)) - 5, round(Y(t)) - 5, round(X(r)) + 5, round(Y(b)) + 5; c = a[y0:y1, x0:x1].astype(int); m = fill((c[..., 0] - c[..., 2] > 75) & (c[..., 0] > 190) & (c[..., 0] - c[..., 1] > 82) & (c[..., 3] > 200))
    m = np.asarray(Image.fromarray(np.pad(m, 12).astype('uint8') * 255).filter(ImageFilter.MinFilter(11)).filter(ImageFilter.MaxFilter(11)))[12:-12, 12:-12] > 128   # 둘레에 붙은 팻말 테두리와 기둥 조각은 떼어 냄
    xs = np.where(m.sum(0) > 20)[0]; xs = xs[xs >= round(X(l)) - x0]; ys = np.where(m.sum(1) > 20)[0]; ok = (c[..., 0] > 205) & (c[..., 0] - c[..., 2] > 60) & (c[..., 3] > 200); cs = np.arange(round(X(sr)) - x0 + 8, xs[-1] - 10); f = np.polyfit(cs, [np.argmax(ok[:, x]) for x in cs], 1)   # 윗변의 기울기
    q = Image.new('L', (m.shape[1] * 4, m.shape[0] * 4), 0); h = ys[-1] - np.polyval(f, xs.mean()); ImageDraw.Draw(q).rounded_rectangle((xs[0] * 4, 0, xs[-1] * 4 + 3, h * 4), 52, fill=255); q = q.transform(q.size, Image.AFFINE, (1, 0, 0, -f[0], 1, -f[1] * 4), Image.BICUBIC).resize((m.shape[1], m.shape[0]), Image.LANCZOS); m = np.asarray(q) > 100
    cc = a[y0:y1, x0:x1].copy(); cc[cc[..., 0] < 205] = (232, 112, 92, 255); sp = Image.fromarray(cc); sp.putalpha(ImageChops.multiply(soft(m, .5), sp.getchannel('A'))); hole = Image.new('L', im.size, 0); hole.paste(Image.fromarray(m.astype('uint8') * 255).filter(ImageFilter.MaxFilter(9)), (x0, y0))
    w = Image.new('RGBA', im.size); W = np.zeros_like(a); path = a[round(Y(255)), x1 + 8]; W[..., :3] = path[:3]
    pm = Image.new('L', im.size, 0); ImageDraw.Draw(pm).polygon([(X(ax), Y(ay)), (x1 + 30, Y(ay)), (x1 + 60, Y(by)), (X(bx), Y(by))], fill=255); W[..., 3] = np.asarray(pm.filter(ImageFilter.GaussianBlur(.6))); w = Image.fromarray(W)
    pts = json.loads((P / f'{k}.json').read_text(encoding='utf-8')); L = pts['tl']; s = math.tan(math.radians(L['rot'])); bot = lambda x: L['l'][1] * 15 + dy + sb + s * (x - dx - L['l'][0] * 16)   # 배움터 팻말 아랫변
    g = np.zeros_like(a); sx = round(X(gl)) - 5; e = lambda x: 42 * math.sqrt(max(0, 1 - ((x - X(338) + 361) / 361) ** 2))
    for x in range(sx, x1):   # 잔디: 기둥 왼쪽 줄을 타원을 따라 조금씩 내려 이어 그림
        d = round(e(sx) - e(x)); q = round(bot(sx)) + 3; h = min(y1 + 8 - q - d, y1 + 8 - q); g[q + d:q + d + h, x] = a[q:q + h, sx]
    w.alpha_composite(Image.fromarray(g))
    n = a[max(0, y0 - dy - 6):y1 - dy + 12, x0 - dx - 20:x1 - dx].copy(); N = np.zeros_like(a); N[y0 - 6:y0 - 6 + n.shape[0], x0 - 20:x1] = n; yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]; R = X(sr) + .5
    B = bot(xx); board = (xx <= R) & (yy <= B) & ~((xx > R - 5) & (yy > B - 5) & ((xx - R + 5) ** 2 + (yy - B + 5) ** 2 > 25)); v = N.astype(int); leg = (yy > B - 1) & (yy <= Y(gb) + 1) & (xx >= X(gl) - 1) & (xx <= X(gl) + 20) & (v[..., 0] - v[..., 2] > 35) & (v[..., 0] < 222) & (v[..., 3] > 128)
    q = Image.fromarray(N); q.putalpha(ImageChops.multiply(soft(board | leg, .5), q.getchannel('A'))); w.alpha_composite(q); im.paste(w, mask=hole.filter(ImageFilter.GaussianBlur(.5)))
    z = .7; sp = sp.resize((round(sp.width * z), round(sp.height * z)), Image.LANCZOS); at = (round(X(r + 22)) + 3 - sp.width, round(Y(b + 18)) + 3 - sp.height)
    sh = Image.new('L', im.size, 0); sh.paste(sp.getchannel('A'), (at[0] + 5, at[1] + 3)); sh = sh.filter(ImageFilter.GaussianBlur(3)).point(lambda v: v * .16); lay = Image.new('RGBA', im.size, '#2A3550'); lay.putalpha(sh); im.alpha_composite(lay); im.alpha_composite(sp, at); return im
# 한옥은 이름판이 물건 아래를 가려서, 같은 물건이 온전히 보이는 벽돌 학교에서 물건만 떼어 줄여 이름판 위에 놓음
SRC = [(354, 1016, 574, 1160), (684, 1020, 915, 1157), (1040, 984, 1245, 1143), (362, 720, 566, 884), (683, 716, 916, 880), (1020, 774, 1240, 876), (346, 440, 566, 604), (712, 464, 892, 609), (1042, 428, 1248, 604)]   # 벽돌 학교에서 물건 자리
OLD = [(376, 1000, 602, 1142), (684, 1010, 918, 1136), (1006, 980, 1212, 1128), (394, 690, 600, 850), (692, 690, 918, 846), (992, 740, 1214, 842), (378, 416, 600, 546), (712, 420, 892, 544), (1016, 398, 1180, 543)]   # 한옥에서 지울 자리
ROOM = {3: (347, 634, 641), 4: (668, 934, 956), 5: (984, 1229, 1268), 6: (344, 633, 640), 7: (667, 935, 957), 8: (985, 1231, 1270)}   # 2·3층 방의 왼쪽 끝, 옆벽이 꺾이는 곳, 오른쪽 끝
def flat(a, b, s):
    """물건 둘레의 벽과 바닥: 네모 왼쪽 끝과 오른쪽 끝 빛깔을 기울기를 따라 이음"""
    x0, y0, x1, y1 = b; H, W = y1 - y0, x1 - x0; yy = np.arange(H)[:, None]; xx = np.arange(W)[None]; l = np.median(a[y0 - 8:y1 + 8, x0 - 2:x0 + 3, :3], 1); r = np.median(a[y0 - 8:y1 + 8, x1 - 3:x1 + 2, :3], 1)
    for v in (l, r): v[:45] = np.median(v[45:55], 0)   # 위쪽은 창틀이 걸리므로 벽 빛깔로
    at = lambda v, d: v[np.clip(np.round(yy + 8 - d).astype(int), 0, H + 15)]; t = (xx / W)[..., None]; return at(l, s * xx) * (1 - t) + at(r, -s * (W - xx)) * t
def refit(im, brick, mb, L, z=.84):
    """im 한옥, brick 벽돌 학교, mb 벽돌 학교 보통 그림(물건 모양을 여기서 가려냄)"""
    a = np.asarray(im).copy(); B = np.asarray(brick); M = np.asarray(mb).astype(float); lb = json.loads((P / 'b.json').read_text(encoding='utf-8'))['rooms']
    for i in range(9):
        x0, y0, x1, y1 = SRC[i]; m = np.abs(M[y0:y1, x0:x1, :3] - flat(M, SRC[i], math.tan(math.radians(lb[i]['rot'])))).max(2) > 9
        f = lambda v, q, n: np.asarray(Image.fromarray(np.pad(v, 9).astype('uint8') * 255).filter(q(n)))[9:-9, 9:-9] > 128
        m = fill(f(f(m, ImageFilter.MaxFilter, 3), ImageFilter.MinFilter, 3)); m = f(f(m, ImageFilter.MinFilter, 5), ImageFilter.MaxFilter, 5); q = Image.fromarray(m.astype('uint8') * 255).copy()
        for x in range(m.shape[1]):   # 위로 걸린 창틀은 뺌
            for y in range(7):
                if q.getpixel((x, y)): ImageDraw.floodfill(q, (x, y), 0)
        m = np.asarray(q) > 128
        sp = Image.fromarray(B[y0:y1, x0:x1].copy()); sp.putalpha(soft(m, .6)); bb = Image.fromarray(m.astype('uint8') * 255).getbbox(); sp = sp.crop(bb)
        (lx, ly), s = L[i]; ox0, oy0, ox1, oy1 = OLD[i]; pl = lambda x: ly - 29 + s * (x - lx)   # 이름판 윗변
        w0 = np.median(a[oy0 + 60:oy0 + 90, ox1 - 3:ox1 + 2].reshape(-1, 4), 0); yy, xx = np.mgrid[oy0 - 40:oy1, ox0:ox1]; cs = [x for x in (*range(ox0 - 8, ox0 + 1, 2), *range(ox1, ox1 + 9, 2))]
        ev = [next(y for y in range(oy0 - 60, oy1) if np.abs(a[y:y + 5, x, :3].astype(int) - w0[:3]).max() < 7) for x in cs]; mid = (sum(ev[:5]) / 5 + sum(ev[5:]) / 5) / 2; u = (xx - (ox0 + ox1) / 2) / (ox1 - ox0) * 2; eave = mid + (ev[-1] - ev[0]) / 2 * u + 2.5 * (1 - u * u)   # 처마 아랫선(가운데가 조금 처짐)
        new = np.broadcast_to(w0[:3], (*yy.shape, 3)).copy()
        if i < 3: new[100:] = flat(a, OLD[i], s)[60:]
        k = a[oy0 - 40:oy1, ox0:ox1]; v = k.astype(int); gr = (np.abs(yy - eave) < 18) & (v[..., 1] > v[..., 0] + 18) & (v[..., 2] < v[..., 1] + 4) & (v[..., 1] < 190); eave = np.maximum(eave, np.where(gr, yy, 0).max(0)[None] + 1)
        ok = (yy < pl(xx) - .5) & (yy > eave); k[ok, :3] = np.round(new[ok])   # 있던 물건 지우기
        if i in ROOM:   # 바닥을 조금 올려 물건이 바닥에 놓여 보이게
            xl, xs, xr = ROOM[i]; o = Image.new('L', im.size, 0); top = lambda x: pl(x) - 13; ImageDraw.Draw(o).polygon([(xl, top(xl)), (xs, top(xs)), (xr, pl(xr) + 4), (xr, pl(xr) + 7), (lx + 128, pl(lx + 128) + 7), (lx + 125, pl(lx + 125) + .5), (lx - 125, pl(lx - 125) + .5), (lx - 128, pl(lx - 128) + 7), (xl, pl(xl) + 7)], fill=255)
            q = Image.fromarray(a); q.paste(Image.new('RGBA', im.size, tuple(int(v) for v in np.median(B[1118:1130, 590:640].reshape(-1, 4), 0))), mask=o.filter(ImageFilter.GaussianBlur(.6))); a = np.asarray(q).copy()
        w, h = round(sp.width * z), round(sp.height * z); sp = sp.resize((w, h), Image.LANCZOS); cx = (ox0 + ox1) / 2; q = Image.fromarray(a); q.alpha_composite(sp, (round(cx - w / 2), round(pl(cx) - 5 - h))); a = np.asarray(q).copy()
    return Image.fromarray(a)
def apply(k, im, brick=None, mb=None):
    """brick·mb: 한옥(f)을 다듬을 때 쓰는 벽돌 학교 그림(같은 불빛의 것과 보통 것, 다듬기 전)"""
    if k == 'f':
        L = [((q['l'][0] * 16, q['l'][1] * 15), math.tan(math.radians(q['rot']))) for q in json.loads((P / 'f.json').read_text(encoding='utf-8'))['rooms']]; im = refit(im.convert('RGBA'), brick, mb, L)
    return box(k, base(k, im))
def base(k, im):
    if k == 'b': return im
    R = json.loads((P / f'{k}.json').read_text(encoding='utf-8'))['rooms']; im = im.convert('RGBA'); L = [((q['l'][0] * 16, q['l'][1] * 15), math.tan(math.radians(q['rot']))) for q in R]
    if k in 'cd':   # 3학년 방: 흰 바닥 위 흰 지도가 안 보여 핀만 떠 보이던 것 — 지도에 옅은 풀빛
        q = dict(c=[(1137, 1067), (1220, 1066), (1227, 1084), (1146, 1086)], d=[(1113, 1030), (1182, 1030), (1190, 1046), (1119, 1047)])[k]; v = np.asarray(im).astype(float); m = np.asarray(mask(im.size, [q])) / 255 * (v[..., 0] - v[..., 2] < 60)
        im = Image.fromarray(np.dstack([v[..., i] * (1 - m * f) for i, f in enumerate((.25, .1, .2))] + [v[..., 3]]).round().astype('uint8'))
        if k == 'c': return im
    if k == 'a':   # 1학년 창 안으로 비집고 들어온 바깥 나뭇잎
        a = np.asarray(im).copy()
        for y in range(1008, 1056): a[y, 176:194] = np.where((a[y, 176:194, 1:2].astype(int) - a[y, 176:194, 0:1] > 6), a[y, 197], a[y, 176:194])
        return Image.fromarray(a)
    if k == 'e':   # 왼쪽·가운데·오른쪽 집마다 앞 선반의 양 끝이 다름
        a = np.asarray(im).copy()
        for i, (l, s) in enumerate(L):
            (A, B), (C, D) = [((-163, 162), (-154, 153)), ((-171, 165), (-160, 148)), ((-181, 160), (-172, 147))][i % 3]   # 선반 끝 · 기둥 끝
            for p, q, c in ((A, C - 1, 17), (C, D, 8), (D + 1, B, 8)): a = grow(a, l[0] + p, l[0] + q, l, s, c, 35, GROW['e'])
        return Image.fromarray(a)
    if k == 'f':
        src, a = im, np.asarray(im).copy()
        for l, s in L: a = grow(a, l[0] - 128, l[0] + 126, l, s, 16, 29, GROW['f'])
        o = Image.fromarray(a)   # 앞에 선 석등은 그대로 앞에
        m = mask(im.size, [[(673, 1141), (712, 1172), (711, 1174), (700, 1174), (699, 1210), (640, 1210), (640, 1168)], [(1008, 1134), (1048, 1166), (1047, 1168), (1036, 1168), (1035, 1204), (975, 1204), (975, 1160)]]); o.paste(src, mask=m); return o
    # d
    dome = im.crop((360, 0, 640, 330)); W, H = dome.size; z = .8; im.paste((0, 0, 0, 0), (360, 0, 640, 330)); a = np.asarray(im).copy()
    for x0, y0, y1 in ((290, 850, 1130), (282, 335, 600)):   # 왼쪽 방 테두리의 세로 금
        for y in range(y0, y1):
            for x in range(x0 - 2, x0 + 4):
                v = a[y, x - 2:x + 3].astype(int)
                if v[:, 3].min() > 250 and v[2, :3].sum() < min(v[0, :3].sum(), v[4, :3].sum()) - 10: a[y, x - 1:x + 2] = [v[0] * .75 + v[4] * .25, (v[0] + v[4]) / 2, v[0] * .25 + v[4] * .75]
    c = Image.new('RGBA', im.size, tuple(int(v) for v in np.median(a[856:868, 336:350].reshape(-1, 4), 0))); q = Image.fromarray(a); q.paste(c, mask=mask(im.size, [[(280, 897), (306, 862), (322, 850), (331, 853), (329, 874), (303, 898), (288, 912), (279, 908)]], 1.2)); a = np.asarray(q).copy()
    for l, s in L:   # 이름 밑줄
        for x in range(round(l[0]) - 96, round(l[0]) + 97):
            y = l[1] + s * (x - l[0]); c, e = round(y + 16), round(y + 30); g = lambda v: np.array([v[:3].mean() + 1, v[:3].mean() - 1, v[:3].mean(), 255]); t = np.linspace(0, 1, e - c + 1)[:, None]; a[c:e + 1, x] = np.round(g(a[c].reshape(-1, 4)[x]) * (1 - t) + g(a[e, x]) * t)
    im = Image.fromarray(a); al = ImageChops.subtract(im.getchannel('A'), mask(im.size, GHOST)); im.putalpha(al)
    n = dome.resize((round(W * z), round(H * z)), Image.LANCZOS); lay = Image.new('RGBA', im.size); lay.paste(n, (439 - round(150 * z), 333 - n.height)); lay.alpha_composite(im); return lay
