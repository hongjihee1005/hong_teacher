#!/usr/bin/env python3
"""봄 동산 그림 조각 만들기 (2026-12-29)

    python3 _build/spot/art_spring.py <캔바 원본 폴더> [PNG도 남길 폴더]

캔바로 그린 큰 그림 한 장(바탕)은 그대로 두고, 자리가 똑같이 맞는 짝 그림 두 장에서 동물 · 물건 · 꽃만
가장자리와 그림자까지 떠서 break/spot/art/spring/*.webp 로 둠. 그래서 조각은 화가가 그린 그 자리에 그대로 앉음.
색을 바꾼 덮개(윗옷 · 바지 · 가방 …)와 한 군데를 지운 판도 함께 만들고, 자리는 art_spring.js 에 적음(장면 400×300).
원본 폴더: 큰그림_바탕_고침.png, 큰그림_강아지토끼장면.png(P), 큰그림_고양이오리장면.png(Q), 큰그림_빈소풍장면.png(맞춤 기준) — 모두 1456×1088.
필요: pillow opencv-python-headless numpy scipy
"""
import sys, json, pathlib, cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy import ndimage as nd
from PIL import Image
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'break' / 'spot' / 'art' / 'spring'
W, H = 1456, 1088
U = H / 300; X0 = (W - 400 * U) / 2   # 장면 한 칸에 점 몇 개, 왼쪽에서 잘리는 만큼

COL = {'red': (222, 74, 58), 'orange': (240, 150, 62), 'yellow': (246, 212, 92), 'green': (92, 158, 96), 'mint': (150, 212, 196), 'sky': (150, 194, 226),
       'blue': (66, 116, 178), 'navy': (52, 66, 112), 'purple': (150, 118, 194), 'pink': (244, 160, 180), 'brick': (188, 84, 66), 'cream': (238, 224, 198), 'brown': (140, 96, 66), 'beige': (226, 200, 164),
       'grey': (150, 148, 146), 'white': (246, 241, 232), 'char': (84, 84, 92)}
TOP = ['red', 'orange', 'yellow', 'green', 'mint', 'sky', 'blue', 'purple', 'pink', 'white', 'navy']
BOT = ['navy', 'beige', 'green', 'brown', 'grey', 'blue', 'red', 'yellow', 'pink']
box = lambda x0, y0, x1, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
# 물건: 이름: (짝 그림, 둘레 다각형, 더 할 일)
LIFT = {
 'dog': ('P', [(200, 735), (366, 735), (366, 1012), (190, 1012), (150, 985), (150, 920), (195, 900)], {'cut': [box(150, 970, 172, 990), [(352.4, 809), (358, 809), (358, 823), (350.6, 822), (352.6, 816)]]}), 'squirrel': ('P', box(132, 536, 238, 652), {}),
 'house': ('P', box(372, 172, 462, 320), {'sh': 0, 'cut': [[(366, 226), (398, 226), (383.6, 251), (366, 251)]]}), 'hen': ('P', [(1205, 565), (1366, 565), (1366, 690), (1322, 694), (1314, 722), (1205, 722)], {}), 'chick1': ('P', box(1366, 652, 1436, 745), {'gl': 52, 'add': [[(1413.6, 717), (1418.4, 717), (1417.4, 728), (1419.4, 731), (1417.4, 734), (1412, 733.4), (1405.4, 736), (1403.2, 734), (1407, 731), (1413.4, 729)], [(1393, 714), (1399, 716), (1396, 726.6), (1398, 730), (1393.4, 729.8), (1388.6, 734), (1386.4, 732.6), (1388.6, 730.6), (1381, 730.6), (1381, 728), (1390.6, 727), (1393.6, 720)]]}),
 'shoeY': ('P', box(728, 928, 888, 1070), {'gnd': 0.5}), 'shoeR': ('P', box(886, 936, 1048, 1080), {'gnd': 0.5}),
 'bag': ('P', [(1095, 825), (1240, 825), (1300, 960), (1292, 1040), (1285, 1070), (1095, 1070)], {'even': 1, 'gnd': 0.5, 'cut': [[(1180, 848), (1182.4, 843), (1188, 839.6), (1196, 838.8), (1203, 840.6), (1208, 845), (1210.6, 851.4), (1200, 852), (1190, 852.6), (1181, 854.4)], [(1365.5 - 81 * np.cos(t), 998.5 + 82 * np.sin(t)) for t in np.linspace(-1.3, 1.3, 40)]]}),
 'ball': ('P', box(1284, 905, 1452, 1088), {'gnd': 0.55, 'round': (1365.5, 998.5, 78.5, 80)}),
 'cat': ('Q', [(150, 735), (248, 735), (248, 1025), (65, 1025), (65, 830)], {}), 'duck': ('Q', box(32, 598, 172, 752), {}), 'rooster': ('Q', [(1222, 535), (1372, 535), (1372, 682), (1302, 684), (1294, 708), (1222, 708)], {'dim': box(1290, 680, 1420, 760)}), 'hedgehog': ('Q', box(1280, 688, 1386, 764), {'cut': [box(1276, 684, 1301, 707)]}),
 'racket': ('Q', box(680, 955, 892, 1080), {'gnd': 0.3, 'net': ((752, 1001.6), (64, 35.8), (58.6, 29.6), 2), 'cut': [box(852, 960, 895, 1022)]}), 'car': ('Q', box(905, 962, 1030, 1052), {'gnd': 0.45}),
 'umb': ('Q', box(1070, 938, 1268, 1085), {'even': 1, 'gnd': 0.4, 'cut': [[(1190, 930), (1275, 930), (1275, 1040), (1235, 1035), (1205, 985), (1190, 965)], [(1068, 938), (1136, 938), (1137, 961), (1129, 974), (1122, 983), (1115, 991), (1068, 997)]]}),
 'fly': ('Q', box(505, 905, 565, 975), {'sh': 0}),
}
# 둘레를 손으로 짚은 것(벚꽃·하늘 앞이라 저절로 떠지지 않음)
DRAW = {
 'magpie': ('P', dict(polys=[[(416, 161.4), (425, 157.6), (440, 152), (449, 149), (445, 147.6), (446, 145.4), (452, 142.6), (460, 135.6), (470, 129.6), (482, 124.4), (488.4, 123.6), (490.4, 118), (495.6, 112.8), (502, 111.4), (508, 114), (511.4, 118.4), (516.6, 121.6), (511.4, 123.8), (507.4, 127), (507.4, 136), (505.4, 145), (500.6, 151), (495, 156.8), (488, 160.8), (480, 161.6), (474, 161), (474.6, 167), (477.6, 172.4), (474.6, 173.4), (471.6, 168.6), (470.6, 161.6), (467.6, 157.4), (462, 154.4), (455, 153.4), (447, 155.6), (438, 159), (427, 162.6), (419, 164.4)], [(483.4, 160.6), (486, 168), (488.6, 170), (489, 167), (487.4, 160.6)]])),
 'kite': ('P', dict(polys=[[(1026, 34), (1034, 33), (1040, 36), (1086, 39), (1094, 38), (1097, 46), (1092, 52), (1086, 100), (1084, 118), (1076, 118), (1072, 109), (1020, 119), (1012, 128), (1012, 134), (1004, 138), (1000, 148), (992, 150), (988, 156), (976, 158), (972, 164), (960, 166), (956, 158), (948, 160), (944, 168), (930, 168), (930, 158), (934, 146), (944, 143), (958, 143), (970, 143), (974, 134), (986, 128), (996, 118), (1006, 112), (1010, 104), (1024, 40)]], blur=1.2, body=[(1031.6, 39), (1060, 43), (1088.6, 44.4), (1084, 76), (1078, 104.4), (1050, 106), (1013, 113.4), (1022, 78)], minus=[[(951, 157.4), (962, 157.4), (962, 176), (948, 176)], [(1011, 131.5), (1018, 133), (1018, 155), (1004, 155)]])),
 'sw1': ('Q', dict(polys=[box(912, 78, 968, 132)], blur=3)), 'sw2': ('Q', dict(polys=[box(884, 194, 942, 248)], blur=3)),
}
# 꽃: (짝 그림, 꽃송이 둘레, 빛깔 고르기, 줄기 다각형)
FLOWER = {
 'tulR': ('P', box(8, 954, 74, 1034), 'red', [(35.5, 1026), (43, 1026), (43, 1090), (34.6, 1090)]),
 'tulY': ('P', box(136, 994, 198, 1073), 'yel', [(159, 1066), (165.4, 1066), (163.6, 1090), (156.4, 1090)]),
 'dande': ('P', box(312, 1006, 386, 1064), 'yel', [(344, 1056), (350.6, 1056), (355, 1090), (347.4, 1090)]),
 'daisy1': ('Q', [(400, 1010), (412, 1006), (424, 998), (452, 1000), (460, 1012), (460, 1026), (448, 1042), (422, 1042), (412, 1032), (410, 1021), (400, 1019)], 'wh', [(434.4, 1038), (437.4, 1038), (438.6, 1062), (435.6, 1062)]),
 'daisy2': ('Q', box(454, 947, 510, 991), 'wh', [(489, 985), (492, 985), (490.6, 1020), (489, 1045), (486.4, 1045), (488, 1020)]),
}
MOVE = {'squirrel': (29, 0), 'hedgehog': (6, 22), 'duck': (-2, 12), 'tulR': (-6, 0)}   # 오리·튤립과 붙어 보이지 않게
LEAF = {'tulR': [(-20, 1046), (14, 1038), (60, 1042), (74, 1058), (78, 1110), (-20, 1110)], 'tulY': [(138, 1080), (150, 1066), (178, 1066), (208, 1072), (214, 1110), (130, 1110)]}   # 송이 아래 잎
# 색 덮개: 고르기 = (둘레 다각형들, (빛깔 각도 a~b, 짙기 최소~최대, 밝기 최소~최대), [바꿀 색])
R_, Y_, B_ = (18, 56), (66, 100), (215, 285)
DYE = {
 'base': {
  'top1': ([[(280, 745), (286, 700), (300, 650), (312, 622), (340, 599), (352, 601), (380, 634), (392, 610), (400, 606), (424, 614), (438, 642), (474, 633), (482, 666), (448, 686), (455, 705), (449, 731), (434, 747), (424, 728), (408, 725), (398, 734), (386, 760), (340, 755), (288, 748)]], (B_, (7, 99), (22, 96)), TOP),
  'bot1': ([[(250, 790), (256, 738), (430, 735), (450, 722), (504, 722), (504, 778), (484, 795), (452, 805), (440, 797), (388, 794), (377, 818), (370, 833), (350, 828), (330, 824), (300, 817), (268, 806)]], ((0, 360), (0, 10), (42, 68)), BOT, [[(385, 758), (384, 748), (392, 737), (404, 728), (420, 726), (432, 738), (427, 756), (415, 765.4), (404, 773), (398, 774), (392, 771), (389, 762)]]),
  'top2': ([[(570, 566), (702, 560), (748, 640), (748, 772), (650, 776), (640, 720), (574, 718)]], ((121, 178), (12, 99), (24, 90)), TOP, {'loose': [(618, 610), (672, 604), (668, 672), (636, 676), (620, 672)]}),
  'bot2': ([[(548, 694), (740, 694), (740, 796), (640, 796), (556, 744)]], ((66, 97), (40, 120), (38, 96)), BOT),
  'top3': ([[(806, 622), (822, 580), (838, 574), (849, 581), (862, 581), (872, 572), (900, 552), (918, 552), (950, 580), (964, 610), (978, 666), (964, 686), (905, 702), (858, 686), (858, 677), (926, 682), (938, 648), (905, 640), (905, 657), (862, 661), (848, 636)]], ((71, 100), (24, 99), (54, 99)), [c for c in TOP if c != 'navy']),
  'bot3': ([[(820, 728), (852, 676), (984, 670), (986, 740), (938, 772), (820, 772)]], ((225, 290), (11, 99), (14, 60)), BOT),
  'top4': ([[(1046, 666), (1066, 672), (1079, 622), (1150, 612), (1192, 640), (1208, 792), (1108, 792), (1068, 746), (1066, 720), (1046, 696)]], ((18, 53), (48, 120), (18, 80)), TOP),
  'bot4': ([[(1026, 730), (1080, 728), (1092, 746), (1202, 764), (1202, 806), (1178, 826), (1138, 834), (1126, 816), (1144, 806), (1080, 792)]], ((70, 105), (9, 31), (34, 83), (58, 75)), BOT),
  'box': ([[(478, 818), (532, 788), (648, 802), (648, 838), (596, 878), (480, 858)]], ((18, 53), (44, 120), (15, 80)), ['green', 'blue', 'brown', 'navy', 'yellow']),
  'bask': ([[(874, 822), (934, 800), (956, 770), (1002, 769), (1016, 812), (1068, 828), (1062, 908), (985, 936), (883, 908)]], ((40, 92), (15, 99), (10, 95)), ['cream', 'char', 'brick']),
 },
 'dog': {'scarf': ([[(222, 846), (252, 844), (262, 856), (300, 870), (340, 858), (340, 882), (328, 914), (290, 892), (256, 870), (228, 874)]], (R_, (36, 120), (12, 80)), ['blue', 'green', 'yellow', 'purple'])},
 'house': {'roof': ([box(372, 220, 462, 266)], ((18, 48), (32, 120), (12, 80)), ['blue', 'green', 'yellow', 'purple'])},
 'kite': {'top': ([[(1034, 40), (1086, 44), (1056, 71)]], (R_, (20, 120), (30, 90)), ['yellow', 'green', 'navy', 'purple']), 'low': ([[(1054, 74), (1014, 113), (1078, 104)]], ((270, 345), (8, 90), (25, 80)), ['yellow', 'green', 'red', 'orange'])},
 'shoeY': {'body': ([box(728, 928, 888, 1070)], (Y_, (32, 120), (25, 95)), ['green', 'pink', 'purple', 'orange'])},
 'shoeR': {'body': ([box(886, 936, 1048, 1080)], ((15, 62), (30, 120), (12, 80)), ['blue', 'green', 'pink', 'navy', 'yellow'])},
 'bag': {'body': ([box(1095, 825, 1300, 1070)], ((215, 290), (9, 99), (8, 85)), ['green', 'purple', 'pink', 'navy'])},
 'ball': {'mid': ([[(1354, 936), (1380, 936), (1404, 962), (1414, 1010), (1396, 1080), (1330, 1082), (1318, 1010)]], ((62, 100), (40, 120), (40, 95)), ['blue', 'green', 'purple', 'pink'])},
 'car': {'body': ([box(905, 962, 1030, 1052)], ((40, 82), (50, 120), (25, 95)), ['blue', 'green', 'red', 'navy', 'purple'])},
 'umb': {'body': ([[(1138, 955), (1128, 975), (1112, 991), (1108, 1012), (1262, 1092), (1290, 1070), (1180, 968)]], ((55, 100), (36, 120), (18, 95)), ['blue', 'green', 'red', 'purple', 'pink'])},
 'fly': {'wing': ([box(480, 890, 600, 990)], ((200, 290), (9, 99), (8, 95)), ['yellow', 'orange', 'pink', 'white'])},
 'tulR': {'head': ([box(0, 950, 74, 1034)], (R_, (28, 120), (15, 90)), ['purple', 'yellow', 'pink'], [box(10, 1031, 60, 1060)])},
 'tulY': {'head': ([box(136, 994, 198, 1073)], (Y_, (34, 120), (30, 98)), ['purple', 'white', 'red', 'pink'], [box(140, 1071, 190, 1087)])},
}
# 한 군데 지운 판: 이름: [(판, 다각형)]
FILL = {'bag': [('nostar', [(1153, 896), (1194, 896), (1194, 938), (1153, 938)])], 'house': [('nohole', [(416, 253), (437, 253), (437, 276), (416, 276)])]}

def bgr2lab(a): return cv2.cvtColor(a[..., :3].astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
def fillp(ps): m = np.zeros((H, W), np.uint8); [cv2.fillPoly(m, [np.round(np.array(p, np.float32)).astype(np.int32)], 1) for p in ps]; return m > 0
def aa(ps, blur=.5):
    m = np.zeros((H, W), np.uint8); [cv2.fillPoly(m, [np.round(np.array(p) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4) for p in ps]
    return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), blur)
def rd(k):
    f = [p for p in pathlib.Path(sys.argv[1]).iterdir() if p.stem == '큰그림_' + k]
    im = cv2.cvtColor(np.array(Image.open(f[0]).convert('RGB')), cv2.COLOR_RGB2BGR); assert im.shape[:2] == (H, W), k; return im
def warp(a, b):
    g = lambda x: cv2.GaussianBlur(cv2.cvtColor(x, cv2.COLOR_BGR2GRAY), (0, 0), 1).astype(np.float32) / 255
    _, M = cv2.findTransformECC(g(a), g(b), np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, (3, 200, 1e-7)); return cv2.warpAffine(b, M, (W, H), flags=cv2.INTER_LANCZOS4 + cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REFLECT)
def stroke(ls, w):   # 부드러운 가는 선
    m = np.zeros((H, W), np.uint8); [cv2.polylines(m, [np.round(np.array(l) * 16).astype(np.int32)], False, 255, max(1, round(w)), cv2.LINE_AA, 4) for l in ls]; return cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), .45)
def curve(p, n=8):   # 점을 지나는 부드러운 선
    p = [p[0]] + list(p) + [p[-1]]; o = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]):
        for i in range(n): t = i / n; o.append(tuple(.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3) for k in (0, 1)))
    return o + [p[-1]]
def over(im, m, col):   # 조각 위에 한 빛깔을 얹음
    a = im[..., 3] / 255; t = m + a * (1 - m); c = (np.array(col, np.float32) * m[..., None] + im[..., :3] * (a * (1 - m))[..., None]) / np.maximum(t, 1e-3)[..., None]; return np.dstack([c, t * 255])
def under(im, L):   # 조각 뒤에 선을 받쳐 그림
    b = im.copy(); im[..., 3] = 0
    for pts, w, col in L: im[:] = over(im, stroke([pts], w), col)
    a = b[..., 3:] / 255; t = a + im[..., 3:] / 255 * (1 - a); im[..., :3] = (b[..., :3] * a + im[..., :3] * (t - a)) / np.maximum(t, 1e-3); im[..., 3:] = t * 255
def big(A, lo, k):   # 부스러기 빼기
    L, n = nd.label(A)
    if not n: return A
    sz = nd.sum(A, L, range(1, n + 1)); return np.isin(L, [i + 1 for i, v in enumerate(sz) if v > max(lo, sz.max() * k)])
def lift(E, P, La, Lb, ps, o):
    """짝 그림 P 에서 ps 안의 물건만 → 전체 크기 BGRA(그림자는 어두운 정도만 남김), 물건 자리"""
    R = fillp([ps]); lo = cv2.erode(La, np.ones((5, 5))); hi = cv2.dilate(La, np.ones((5, 5))); d = np.maximum(0, np.maximum(lo - Lb, Lb - hi)); d = np.sqrt((d * np.array([.8, 1.3, 1.3])) ** 2).sum(2)
    s = cv2.GaussianBlur(d, (0, 0), 1.6); sure = (s > 17) & R; prob = (s > 6.1) & R
    L, n = nd.label(nd.binary_closing(sure, iterations=3)); sz = nd.sum(sure, L, range(1, n + 1)); sure &= np.isin(L, [i + 1 for i, v in enumerate(sz) if v > sz.max() * .05]); sure = nd.binary_fill_holes(nd.binary_closing(sure, iterations=3))
    ys, xs = np.where(R); x0, x1, y0, y1 = max(xs.min() - 6, 0), min(xs.max() + 7, W), max(ys.min() - 6, 0), min(ys.max() + 7, H)
    m = np.full((H, W), cv2.GC_BGD, np.uint8); near = nd.binary_dilation(sure, iterations=7) & R; m[near] = cv2.GC_PR_BGD; m[prob & near] = cv2.GC_PR_FGD; m[sure] = cv2.GC_PR_FGD; core = nd.binary_erosion(sure, iterations=4); m[core] = cv2.GC_FGD
    c = m[y0:y1, x0:x1].copy(); cv2.setRNGSeed(7); cv2.grabCut(P[y0:y1, x0:x1].copy(), c, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    A = np.zeros((H, W), bool); A[y0:y1, x0:x1] = (c == 1) | (c == 3); A = big(nd.binary_opening(A) | core, 30, .02)
    gr = nd.binary_opening(GROUND(Lb, La, o)) if GROUND else np.zeros((H, W), bool); A &= ~nd.binary_dilation(gr); A = nd.binary_opening(A)   # 섞여 든 풀빛 빼기
    hol = nd.binary_fill_holes(A) & ~A; HL, k = nd.label(hol)
    for i in range(1, k + 1):
        q = HL == i
        if q.sum() < 14 or gr[q].mean() < .25: A |= q
    A = big(A, 24, .012)
    if 'round' in o: cx, cy, a, b = o['round']; A = cv2.ellipse(np.zeros((H, W), np.uint8), ((cx, cy), (2 * a + 1, 2 * b + 1), 0), 1, -1) > 0
    a = np.clip((cv2.GaussianBlur(A.astype(np.float32), (0, 0), .8) - .34) / .6, 0, 1)
    if 'even' in o: a = np.clip((cv2.GaussianBlur(A.astype(np.float32), (0, 0), 1.9) - .5) * 2.2 + .5, 0, 1); a = cv2.GaussianBlur(a, (0, 0), .4)
    if 'add' in o: q = aa(o['add'], .4); a = np.maximum(a, q); A |= q > .4
    if 'cut' in o: q = aa(o['cut'], .5); a = a * (1 - q); A &= q < .5
    col = P.astype(np.float32)
    if 'net' in o:   # 라켓: 테는 타원 두 개로 반듯하게, 줄은 자루 쪽으로 기운 그물로 다시 그림
        (cx, cy), (a1, b1), (a2, b2), rot = o['net']; el = lambda u, v: cv2.GaussianBlur(cv2.ellipse(np.zeros((H, W), np.uint8), ((cx, cy), (2 * u, 2 * v), rot), 255, -1, cv2.LINE_AA).astype(np.float32) / 255, (0, 0), .5)
        yy, xx = np.mgrid[0:H, 0:W]; a = np.where((xx < 800) & (yy < 1040) | (yy < 1022), 0, a); ring = el(a1, b1) * (1 - el(a2, b2)); A = (a > .4) | (ring > .4); a = np.maximum(a, ring); t = np.radians(47); R2 = np.radians(rot); L2 = []
        for i in range(-6, 7):
            u = i / 6.6; v = (1 - u * u) ** .5
            for sx in (0, 1): L2.append([(cx + a2 * (p * np.cos(q) - r_ * np.sin(q)), cy + b2 * (p * np.sin(q) + r_ * np.cos(q))) for q in [t + sx * np.pi / 2] for p, r_ in ((u, -v), (u, v))])
        w = stroke(L2, 1) * .92 * (1 - ring); col = np.where((w > a)[..., None], np.array([214, 240, 244], np.float32), col); a = np.maximum(a, w)
    out = np.dstack([col, a * 255])
    if o.get('sh', 1):   # 그림자: 풀 무늬는 바탕 것을 쓰고 어두운 정도만
        w = (1 - nd.binary_dilation(A, iterations=3)).astype(np.float32); bl = lambda x: cv2.GaussianBlur(x * w, (0, 0), 5) / np.maximum(cv2.GaussianBlur(w, (0, 0), 5), .02)
        q = 1 - bl(Lb[..., 0]) / np.maximum(bl(La[..., 0]), 1); dist = nd.distance_transform_edt(~A); S = cv2.GaussianBlur((np.clip(q - .035, 0, .5) * 1.35 * np.clip(1 - dist / 34, 0, 1)).astype(np.float32), (0, 0), 2.4)
        yy = np.where(A.any(1))[0]; S *= np.clip((np.arange(H) - yy.min() - (yy.max() - yy.min()) * .45) / 30, 0, 1)[:, None]
        if 'gnd' in o:   # 풀밭 앞줄: 돗자리 위 물건처럼 왼쪽으로 지는 그늘을 또렷하게
            y0_, y1_ = yy.min(), yy.max(); f = A.astype(np.float32); f[:int(y1_ - (y1_ - y0_) * .5)] = 0; f = np.maximum(np.roll(f, (3, -5), (0, 1)), np.maximum(np.roll(f, (4, -12), (0, 1)) * .8, np.roll(f, (4, 0), (0, 1)))); f[:int(y1_ - (y1_ - y0_) * .34)] *= .35
            S = np.maximum(S * 1.35, cv2.GaussianBlur(f, (0, 0), 3.2) * o['gnd'])
        if 'dim' in o: S *= 1 - aa([o['dim']], 5)   # 옆 물건 그림자는 빼기
        ta = a + S * (1 - a); out = np.dstack([(col * a[..., None] + np.array(SHADE, np.float32) * (S * (1 - a))[..., None]) / np.maximum(ta, 1e-3)[..., None], ta * 255])
    return out.clip(0, 255), A
GROUND = lambda Lb, La, o: (Lb[..., 1] < -9) & (Lb[..., 2] > 30) & (Lb[..., 0] > o.get('gl', 25))   # 물건에 섞여 드는 바닥 빛깔(봄 동산은 풀빛)
SHADE = (18, 60, 38)   # 바닥에 지는 그늘 빛깔(파랑·초록·빨강)
SPILL = {('base', 'box'), ('base', 'bot3'), ('base', 'top1'), ('bag', 'body'), ('shoeY', 'body'), ('shoeR', 'body'), ('dog', 'scarf')}   # 옆이 다른 빛깔이라 본디 색이 남으면 더 번지게 해도 되는 것
SPILL2 = {('base', 'top4'): .82, ('tulR', 'head'): -1, ('tulY', 'head'): -1, ('car', 'body'): .5}
HI = .35   # 밝은 곳에 남기는 짙기
HOLE = 60   # 색 덮개 속 이보다 작은 구멍은 메움
BLADE = {}   # 앞에 겹친 풀잎 자리(색 덮개가 물들이지 않게)
def blades(n, im, E, pts, seed=1, h=(4, 11)):
    """바닥에 풀잎 몇 가닥을 앞에 겹쳐 풀밭에 앉은 듯이"""
    r = np.random.default_rng(seed)
    for x, y in pts:
        g = np.median(E[int(min(y + 2, H - 9)):int(min(y + 12, H)), int(max(x - 6, 0)):int(min(x + 6, W))].reshape(-1, 3), 0); hh = r.uniform(*h); lean = r.uniform(-5.4, 5.4); v = r.uniform(-1, 1)
        a, b = curve([(x - .9, y + 3), (x - .7 + lean * .3, y - hh * .5), (x + lean, y - hh)], 5), curve([(x + .9, y + 3), (x + .7 + lean * .3, y - hh * .5), (x + lean, y - hh)], 5)
        m = aa([a + b[::-1]], .35) * .95; BLADE[n] = np.maximum(BLADE.get(n, 0), m); m = m * np.clip((y + 2 + v * 1.5 - np.arange(H)) / 7, 0, 1)[:, None] if h[1] > 11 else m; im[:] = over(im, m, (g * (.88 + .12 * v)).clip(0, 255))
def foot(A, step, seed):   # 물건 아래 가장자리를 따라 점
    r = np.random.default_rng(seed); o = []
    xs = np.where(A.any(0))[0]
    x = xs.min() + r.uniform(4, 12)
    while x < xs.max() - 4:   # 두세 가닥씩 모이고 사이는 비움
        for _ in range(r.integers(1, 5)):
            c = np.where(A[:, int(np.clip(x, 0, W - 1))])[0]
            if len(c): o.append((x, c.max()))
            x += r.uniform(2.2, 5)
        x += r.uniform(8, step * 2.6)
    ym = max(y for _, y in o); return [(x, y) for x, y in o if y > ym - 60]
def butterfly(o, A):
    """왼쪽 날개를 맞은편에 그대로 비추어 양쪽이 반듯한 나비로"""
    ax, ay = 536, 948; a = o.copy(); a[:, 541:] = 0; a[944:, 534:] = 0; LB = bgr2lab(a); a[:, :, 3] *= A & ((LB[..., 2] < -4) | (LB[..., 0] < 34))
    pre = a.copy(); pre[..., :3] *= pre[..., 3:] / 255
    pre = cv2.warpAffine(pre, cv2.getRotationMatrix2D((ax, ay), 24, 1), (W, H), flags=cv2.INTER_CUBIC); pre[:, ax:] = 0
    pre = np.maximum(pre, pre[:, np.clip(2 * ax - 1 - np.arange(W), 0, W - 1)]); k = 6; x0, y0 = ax - 40, ay - 50; t = np.zeros((100 * k, 80 * k), np.uint8); pt = lambda x, y: (int((x - x0) * k * 8), int((y - y0) * k * 8))
    cv2.ellipse(t, (int(40 * k), int((ay + 1 - y0) * k)), (int(2 * k), int(13 * k)), 0, 0, 360, 255, -1, cv2.LINE_AA); cv2.ellipse(t, (int(40 * k), int((ay - 3 - y0) * k)), (int(3.4 * k), int(7 * k)), 0, 0, 360, 255, -1, cv2.LINE_AA)
    for s in (-1, 1): cv2.polylines(t, [np.array([pt(ax + s * v, ay - y) for v, y in ((.6, 11), (1.6, 18), (3.4, 25), (6, 31))], np.int32)], False, 255, 6, cv2.LINE_AA, 3)
    t = cv2.resize(t, (80, 100), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; z = pre[y0:y0 + 100, x0:x0 + 80]; z[:] = z * (1 - t[..., None]) + np.dstack([np.full((100, 80, 3), (34, 40, 52), np.float32), np.full((100, 80), 255, np.float32)]) * t[..., None]
    pre[..., :3] /= np.maximum(pre[..., 3:], 1) / 255; pre = pre.clip(0, 255); m = big(pre[..., 3] > 40, 60, .05); pre[..., 3] *= nd.binary_dilation(m, iterations=2); return pre, m
def flower(P, Lb, ps, kind, stem, leaf=None):
    c = np.hypot(Lb[..., 1], Lb[..., 2]); h = np.degrees(np.arctan2(Lb[..., 2], Lb[..., 1])) % 360; q = fillp([ps])
    ok = {'red': (h < 58) & (c > 22), 'yel': (h < 88) & (c > 40), 'wh': ((Lb[..., 0] > 66) & (c < 36)) | ((h < 88) & (c > 40) & (Lb[..., 0] > 60))}[kind] & q
    ok = big(nd.binary_opening(nd.binary_closing(ok, iterations=2)), 60, .3); ok = nd.binary_fill_holes(ok); ok = nd.binary_dilation(ok) & q
    a = np.clip((cv2.GaussianBlur(ok.astype(np.float32), (0, 0), .8) - .3) / .6, 0, 1); a = np.maximum(a, aa([stem], .6)); a = np.maximum(a, aa([leaf], 5)) if leaf else a; return np.dstack([P.astype(np.float32), a * 255]), ok | fillp([stem])
def mask(im, ps, rule, al=None, minus=None, cloth=False, spill=False, near=None, hole=None):
    (h0, h1), (c0, c1), (l0, l1), *dk = rule; LB = bgr2lab(im); c = np.hypot(LB[..., 1], LB[..., 2]); h = np.degrees(np.arctan2(LB[..., 2], LB[..., 1])) % 360; q = fillp(ps)
    if al is not None: q &= al > 100
    ho = (h >= h0) | ((h >= dk[0][0]) & (LB[..., 0] < dk[0][1])) if dk else h >= h0   # dk: 그늘진 곳은 빛깔 각도를 조금 더 받아 줌
    if isinstance(minus, dict): zz = fillp([minus['loose']]) & (h >= 78) & (h < 178) & (c > 11); minus = None
    else: zz = np.zeros((H, W), bool)
    M = q & (ho | zz) & (h <= h1) & (c >= c0) & (c <= c1) & (LB[..., 0] >= l0) & (LB[..., 0] <= l1); M = big(nd.binary_opening(M) | (M & nd.binary_dilation(nd.binary_opening(M), iterations=2)), 12, .0015)
    hol = nd.binary_fill_holes(M) & ~M; HL, k = nd.label(hol)
    if k: M |= np.isin(HL, [i + 1 for i, s in enumerate(nd.sum(hol, HL, range(1, k + 1))) if s < (hole or HOLE)])
    M = nd.binary_closing(M, iterations=2) & q | M; M = (cv2.GaussianBlur(M.astype(np.float32), (0, 0), 1.1) > .42) & q; core = nd.binary_erosion(M, iterations=2); core = core if core.sum() > 40 else M
    med = np.median(LB[core], 0); med[0] = np.percentile(LB[core][:, 0], 62); L = cv2.GaussianBlur(LB[..., 0], (0, 0), .4); q3 = nd.binary_dilation(q, iterations=2)
    for _ in range(3):   # 테두리 선의 가장 어두운 곳까지만(그 너머 옆 물건으로는 넘어가지 않음)
        lo = nd.minimum_filter(np.where(M, L, 999), size=3); M = M | (nd.binary_dilation(M) & q3 & (L < lo) & (L < med[0] - 12))
    if al is None and cloth: M |= nd.binary_closing(M, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)), iterations=2) & q3
    M = cv2.GaussianBlur(M.astype(np.float32), (0, 0), 1.3 if cloth else .7) > .5
    if spill < 0: M |= nd.binary_dilation(M, iterations=2) & q3
    elif spill: M |= nd.binary_dilation(M, iterations=2) & q3 & (h >= h0) & (h <= h1) & (c > c0 * spill)   # 선 바깥에 남은 본디 색
    if near is not None: M |= nd.binary_dilation(near > .1, iterations=3) & nd.binary_dilation(M, iterations=6) & q & (LB[..., 2] < 4 if h0 > 180 else (h >= h0) & (h <= h1) & (c > c0 * .6))   # 풀잎 사이에 남은 본디 색
    if minus: M &= ~(fillp(minus) & (c > 14))
    return cv2.GaussianBlur(M.astype(np.float32), (0, 0), .95), med, [int(v) for v in np.median(im[core][:, 2::-1], 0)]
def dye(im, base, rgb, weave=0, th=.2):
    """주름과 그늘은 그대로 두고 빛깔만 바꿈"""
    LB = bgr2lab(im); t = bgr2lab(np.array([[rgb[::-1]]], np.float32))[0, 0]; dL = LB[..., 0] - base[0]
    if weave: dL = dL + weave * (LB[..., 0] - cv2.GaussianBlur(LB[..., 0], (0, 0), 3.4)) - 3   # 바구니 결을 또렷이
    r = np.clip(1 + dL / base[0] if weave else LB[..., 0] / base[0], 0, 1); rs = np.clip(cv2.GaussianBlur(LB[..., 0], (0, 0), .8) / base[0], 0, 1); N = np.empty_like(LB)
    N[..., 0] = np.where(dL > 0, t[0] + dL * np.clip((99 - t[0]) / max(99 - base[0], 1), .3, 1), np.minimum(t[0] * r, t[0] + dL) if t[0] > base[0] else t[0] * r ** 1.5)
    s = np.where((dL > 3) & (weave == 0), np.clip(1 - (dL - 3) * .03, HI, 1), np.clip(1 + np.minimum(dL, 0) * .006, .55, 1)); N[..., 1] = t[1] * s + (LB[..., 1] - base[1]) * .12; N[..., 2] = t[2] * s + (LB[..., 2] - base[2]) * .12
    w = np.clip((1 - rs - th) / .26, 0, 1); br = np.array([8, 11], np.float32); N[..., 1:] = N[..., 1:] * (1 - .6 * w[..., None]) + br * .6 * w[..., None]; N[..., 0] = np.minimum(N[..., 0], t[0] * (1 - .42 * w))   # 테두리 선은 본디 밤색에 가깝게, 옷보다는 늘 어둡게
    return (cv2.cvtColor(N, cv2.COLOR_LAB2BGR) * 255).clip(0, 255)
def crop(q): ys, xs = np.where(q > 6); return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1
def unit(b): return [round((b[0] - X0) / U, 2), round(b[1] / U, 2), round((b[2] - b[0]) / U, 2), round((b[3] - b[1]) / U, 2)]
PNG = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None
def save(n, a, q=86):
    a = a.clip(0, 255).astype(np.uint8); im = Image.fromarray(cv2.cvtColor(a, cv2.COLOR_BGRA2RGBA if a.shape[2] == 4 else cv2.COLOR_BGR2RGB)); im.save(OUT / f'{n}.webp', quality=q, method=6, alpha_quality=90)
    if PNG: im.save(PNG / f'{n}.png')

def fill(im, p, col, a=1, ln=None, w=1.4):   # 매끈한 모양 하나(테두리 선까지)
    q = curve(list(p) + [p[0]]); im[:] = over(im, aa([q], .4) * a, col)
    if ln is not None: im[:] = over(im, stroke([q], w) * .9, ln)
def scale(o, k, cx, cy, dx=0, dy=0):
    T = np.float32([[k, 0, cx - k * cx + dx], [0, k, cy - k * cy + dy]]); q = o[0].copy(); q[..., :3] *= q[..., 3:] / 255; q = cv2.warpAffine(q, T, (W, H), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC); q[..., :3] /= np.maximum(q[..., 3:], 1) / 255; return q.clip(0, 255), cv2.warpAffine(o[1].astype(np.uint8), T, (W, H)) > 0
def redraw(obj, E):
    """크게 보면 이상한 곳만 같은 그림체로 다시(색은 파랑·초록·빨강 차례)"""
    LN = (34, 44, 74)
    # 수탉 머리: 볏 · 눈 · 부리 · 턱볏
    im, A = obj['rooster']; z = np.zeros((H, W), bool); z[540:592, 1230:1272] = 1; z[588:592] = 0; ne = fillp([[(1251, 552), (1258, 556), (1264, 563), (1273, 580), (1278, 592), (1240, 594), (1242, 584), (1244, 570)]]); im[z & ~ne, 3] = 0
    fill(im, [(1243.6, 566), (1245, 559.6), (1250, 555.4), (1256, 555.6), (1261.6, 560), (1267, 569), (1271, 580), (1264, 588), (1252, 591), (1244, 586), (1243, 578)], (30, 118, 202)); im[:] = over(im, stroke([curve([(1257, 556), (1262.4, 560.6), (1268, 570), (1273, 582), (1277, 593)])], 1.4) * .85, LN); im[:] = over(im, stroke([curve([(1243.4, 580), (1241.4, 588), (1239.4, 595)])], 1.4) * .85, LN)
    for l in ([(1262, 568), (1264, 576), (1264.6, 584)], [(1267, 577), (1269, 585), (1269.6, 591)], [(1255, 580), (1256, 587), (1255, 593)]): im[:] = over(im, stroke([curve(l)], 1) * .5, (20, 78, 146))
    fill(im, [(1244.4, 559), (1241.6, 553), (1243.4, 548.6), (1246.4, 551), (1247.4, 545), (1250.6, 542.4), (1252.4, 547.6), (1255.4, 542.8), (1259, 543), (1259.2, 548.8), (1263.4, 546.6), (1265.4, 550.4), (1262.6, 554.6), (1264.6, 559), (1259, 560.6), (1251, 558.4)], (56, 72, 200), 1, LN)
    fill(im, [(1243, 572.6), (1246.6, 572), (1249.2, 577), (1249, 584), (1245.6, 588), (1242, 585), (1241.2, 578)], (56, 72, 200), 1, LN); fill(im, [(1249, 572), (1252, 573), (1253.4, 578.4), (1251.6, 583.4), (1248.8, 582), (1248, 577)], (48, 62, 176), 1, LN, 1)
    fill(im, [(1244, 562), (1248, 557.8), (1254, 558), (1257.4, 562.4), (1256.4, 568.6), (1251.4, 572.6), (1245.6, 571.4), (1243.4, 567)], (74, 98, 212), 1, LN, 1)
    for l in ([(1247.6, 546), (1248.6, 552), (1249.6, 557)], [(1256.6, 545), (1256.4, 551), (1255.4, 557)], [(1262, 550), (1260, 555), (1258, 558)]): im[:] = over(im, stroke([curve(l)], 1) * .45, (40, 48, 140))
    im[:] = over(im, aa([curve([(1246, 579), (1248.4, 582), (1246.4, 586.6), (1243.4, 584)])], .8) * .4, (42, 50, 150)); fill(im, [(1244.6, 561.8), (1239.6, 563.4), (1235.4, 567), (1236, 568.6), (1240, 569.6), (1244.6, 570.4)], (62, 178, 236), 1, LN, 1.2); im[:] = over(im, stroke([[(1236, 567.4), (1240.6, 566.8), (1244.6, 566.6)]], 1) * .7, LN)
    fill(im, [(1247.4, 564), (1249.8, 561.6), (1252.4, 563.8), (1250, 566.4)], (150, 210, 246)); fill(im, [(1248.4, 564), (1249.9, 562.4), (1251.6, 563.9), (1250, 565.6)], (24, 26, 34)); im[:] = over(im, stroke([[(1249.2, 563.2), (1249.4, 563.2)]], 1) * .9, (250, 250, 250)); A[540:600] = im[540:600, :, 3] > 90
    # 까치: 굵은 가지를 딛고 앉게
    obj['magpie'] = tuple(np.roll(v, (-20, 2), (0, 1)) for v in obj['magpie'])
    # 라켓 자루: 테에서 손잡이까지 곧게
    im, A = obj['racket']; ax = lambda t, d=0: (800 + 86 * t - .46 * d, 1018.4 + 44.6 * t + .888 * d); z = fillp([[(797, 1026), (806, 1021.6), (815, 1012), (900, 1048), (890, 1078), (830, 1054)]]); im[..., 3] *= 1 - np.clip(aa([[(797, 1030), (808, 1023.4), (813, 1010), (905, 1030), (905, 1087), (800, 1087)]], 1), 0, 1) * (1 - np.clip(aa([[(690, 960), (806, 960), (816, 1005), (809, 1022.6), (797, 1030), (690, 1050)]], .4), 0, 1)); sd = cv2.GaussianBlur(np.maximum(stroke([[ax(.12, 3), ax(.55, 4)]], 4), stroke([[ax(.55, 5), ax(.98, 5)]], 9)), (0, 0), 2.6) * .42; im[:] = over(im, np.roll(sd, -3, 1), (18, 60, 38))
    im[:] = over(im, stroke([[ax(.08), ax(.55)]], 6), (52, 58, 58)); im[:] = over(im, stroke([[ax(.08), ax(.55)]], 4), (176, 172, 160)); im[:] = over(im, stroke([[ax(.1, -1), ax(.53, -1)]], 1) * .8, (226, 222, 212))
    im[:] = over(im, aa([[ax(.05, -4.5), ax(.13, -2.4), ax(.13, 2.4), ax(.05, 5)]], .5), (146, 128, 92)); fill(im, [ax(.5, -2.6), ax(.56, -4.6), ax(.75, -5), ax(.97, -5.4), ax(1.0, 0), ax(.97, 5.4), ax(.75, 5), ax(.56, 4.6), ax(.5, 2.6)], (160, 132, 72), 1, (62, 52, 36), 1.6); im[:] = over(im, stroke([[ax(.57, -2.2), ax(.95, -2.6)]], 2) * .55, (204, 180, 120))
    for t in (.62, .7, .78, .86, .94): im[:] = over(im, stroke([[ax(t, -4.4), ax(t + .035, 4.4)]], 1) * .5, (92, 74, 44))
    A |= fillp([[ax(.05, -5), ax(1, -5), ax(1, 5), ax(.05, 5)]])
    # 연: 튀어나온 막대 지우고 꼬리 리본을 가지런히, 줄은 구름 쪽으로 옅게
    im, A = obj['kite']; z = fillp([[(925, 180), (925, 112), (1006, 100), (1013.6, 112.6), (1016.6, 118), (1010, 180)], [(1077, 106.6), (1092, 103), (1092, 124), (1074, 124)]]); im[z, 3] = 0; A[z] = 0; T = curve([(1014, 114), (1009, 126), (1000, 138), (987, 148), (972, 154.6), (956, 157.6), (941, 163)], 10); im[:] = over(im, stroke([T], 1), (70, 60, 56))
    L = curve([(1056, 72), (1064, 100), (1076, 128), (1094, 160)], 20); [im.__setitem__(slice(None), over(im, stroke([L[i:i + 5]], 1) * (.75 * (1 - i / len(L))), (96, 84, 80))) for i in range(0, len(L) - 1, 4)]
    for k, (i, col) in enumerate(zip((12, 22, 32, 42, 52), ((74, 92, 232), (196, 146, 92), (80, 200, 246), (74, 92, 232), (196, 146, 92)))):
        (x, y), (u, v) = T[i], T[min(i + 2, len(T) - 1)]; t = np.arctan2(v - y, u - x); R = lambda a, b: (x + a * np.cos(t) - b * np.sin(t), y + a * np.sin(t) + b * np.cos(t))
        for sg in (-1, 1): q = [R(0, 0), R(-3, sg * 6.4), R(3, sg * 6.4)]; im[:] = over(im, aa([q], .3), col); im[:] = over(im, stroke([q + [q[0]]], 1) * .8, (52, 48, 66))
    A[:] = im[..., 3] > 130
    # 고양이: 조금 작게, 아이 무릎에서 떨어지게 · 다람쥐 턱의 흰 점
    obj['cat'] = scale(obj['cat'], .88, 76, 1005, 2, -20)
    # 풀잎: 앞줄 물건과 들꽃 밑동
    for i, n in enumerate(('shoeY', 'shoeR', 'bag', 'ball', 'car')): im, A = obj[n]; blades(n, im, E, foot(A, 13, i + 3), i + 3)
    for i, (n, x, y) in enumerate((('daisy1', 436.6, 1060), ('daisy2', 486.6, 1044))):   # 들꽃 밑동: 잎과 풀 덤불
        im, A = obj[n]
        for sg, k in ((-1, 1.1), (1, .85)): fill(im, [(x, y), (x + sg * 4 * k, y - 7 * k), (x + sg * 9 * k, y - 12 * k), (x + sg * 6.6 * k, y - 4 * k)], (52, 150, 122), 1, (42, 118, 92), .9)
        blades(n, im, E, [(x + d, y + 3 + abs(d) * -.12) for d in (-12, -9, -7, -5, -2.4, 0, 2, 4.4, 7, 10)], i + 31, (6, 13)); A |= im[..., 3] > 120
    im, A = obj['squirrel']; im[:] = over(im, aa([curve([(241.2, 594), (244, 591.4), (247, 593.6), (245.6, 598), (241.8, 598)])], .7), (62, 104, 156))   # 턱 밑 흰 점
def main():
    OUT.mkdir(parents=True, exist_ok=True); [p.unlink() for p in OUT.glob('*.webp')]
    if PNG: PNG.mkdir(parents=True, exist_ok=True); [p.unlink() for p in PNG.glob('*.png')]
    E, B = rd('빈소풍장면'), rd('바탕_고침'); pool = ThreadPoolExecutor(4); P, Q = pool.map(lambda k: warp(E, rd(k)), ['강아지토끼장면', '고양이오리장면'])
    La = bgr2lab(E); S = {'P': (P, bgr2lab(P)), 'Q': (Q, bgr2lab(Q))}; obj = {}
    jobs = {n: pool.submit(lift, E, S[k][0], La, S[k][1], ps, o) for n, (k, ps, o) in LIFT.items()}
    for n, j in jobs.items(): obj[n] = j.result()
    obj['fly'] = butterfly(*obj['fly'])
    c = obj['chick1']; T = np.float32([[-.9, 0, 1332 + .9 * 1403], [0, .9, 769 - .9 * 734]]); q = c[0].copy(); q[..., :3] *= q[..., 3:] / 255; q = cv2.warpAffine(q, T, (W, H), flags=cv2.INTER_AREA); q[..., :3] /= np.maximum(q[..., 3:], 1) / 255; obj['chick2'] = (q.clip(0, 255), cv2.warpAffine(c[1].astype(np.uint8), T, (W, H)) > 0)   # 둘째 병아리: 첫째를 마주 보게
    for n, (k, o) in DRAW.items():
        a = aa(o['polys'], o.get('blur', .5)); a = a * (1 - aa(o['minus'], 1.2)) if 'minus' in o else a; col = S[k][0].astype(np.float32)
        if n != 'magpie':   # 하늘에 뜬 것: 하늘빛은 비치게 하고 물건만
            sky = cv2.GaussianBlur(E, (0, 0), 2).astype(np.float32); d = np.sqrt(((S[k][1] - bgr2lab(sky)) ** 2).sum(2)); m = np.clip((cv2.GaussianBlur(d, (0, 0), .5) - 5) / 17, 0, 1); m = np.maximum(m, aa([o['body']], .5)) if 'body' in o else m; a = a * m; col = np.where(a[..., None] > .04, (col - (1 - a[..., None]) * sky) / np.maximum(a[..., None], .04), col).clip(0, 255)
        obj[n] = (np.dstack([col, a * 255]), a > .4)
    for n, (k, ps, kind, stem) in FLOWER.items(): obj[n] = flower(S[k][0], S[k][1], ps, kind, stem, LEAF.get(n))
    for n, (dx, dy) in MOVE.items(): obj[n] = tuple(cv2.warpAffine(v.astype(np.float32), np.float32([[1, 0, dx], [0, 1, dy]]), (W, H), borderMode=cv2.BORDER_REPLICATE if n == 'tulR' else cv2.BORDER_CONSTANT) for v in obj[n]); obj[n] = (obj[n][0], obj[n][1] > .5)
    im, A = obj['bag']; K2 = curve([(1279, 936), (1286, 962), (1289.6, 986), (1288, 1006), (1279, 1019), (1268, 1024)]); under(im, [(K2, 8, (74, 52, 30)), (K2, 5.4, (166, 116, 62))]); A |= stroke([K2], 8) > .4   # 공 뒤에 가려진 가방 끈
    im, A = obj['umb']; HK = [(1130, 984), (1117, 976.6), (1099, 965.4), (1091, 962.6), (1084, 964.6), (1080.4, 971), (1082, 978.6), (1087.6, 982.4)]   # 우산 손잡이: 원본이 끊겨 있어 J 모양으로 다시
    HC = curve(HK); under(im, [(HC, 8, (34, 52, 78)), (HC, 5, (72, 118, 172)), ([(x - .8, y - 1.3) for x, y in HC[6:-4]], 1, (110, 156, 200))]); A |= stroke([HC], 8) > .4
    im, A = obj['house']; im[:] = over(im, stroke([[(414, 226), (416.4, 206), (418.6, 176)], [(424, 226), (421.4, 206), (419.6, 176)]], 1.7), (52, 84, 118)); A |= fillp([[(413, 176), (425, 176), (425, 226), (413, 226)]])
    redraw(obj, E)
    man = {}
    def one(n):
        im, A = (B.astype(np.float32), None) if n == 'base' else obj[n]; b = (0, 0, W, H) if n == 'base' else crop(im[..., 3]); e = {'b': unit(b), 'o': unit(b if A is None else crop(A * 255)), 'c': {}, 'v': {}}
        save(n, im[b[1]:b[3], b[0]:b[2]], 84 if n == 'base' else 88)
        for key, (ps, rule, names, *mn) in DYE.get(n, {}).items():
            mk, base, org = mask(im, ps, rule, None if A is None else im[..., 3], mn[0] if mn else None, key[:3] in ('top', 'bot') and n == 'base', (n, key) in SPILL and .5 or SPILL2.get((n, key), 0), BLADE.get(n)); lo = bgr2lab(np.array([[org[::-1]]], np.float32))[0, 0]; al = mk * (255 if A is None else im[..., 3]) * (1 - BLADE.get(n, 0)); z = crop(al)
            nm = [c for c in names if np.linalg.norm(bgr2lab(np.array([[COL[c][::-1]]], np.float32))[0, 0] - lo) > 24]
            side = aa([[(884, 846), (975, 879), (1062, 846), (1062, 910), (985, 940), (880, 912)]], 1.2)[..., None] if key == 'bask' else 0   # 뚜껑보다 옆면을 한 톤 어둡게
            for c in nm: save(f'{n}_{key}_{c}', np.dstack([(1 - .11 * side) * dye(im, base, COL[c], .55 if key == 'bask' else 0, .42 if n == 'bag' else .2), al])[z[1]:z[3], z[0]:z[2]])
            e['c'][key] = {'b': unit(z), 'n': nm, 'o': org}
        for v, p in FILL.get(n, []):
            m = fillp([p]); s = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)[..., None]; src = cv2.inpaint(im[..., :3].clip(0, 255).astype(np.uint8), m.astype(np.uint8), 5, cv2.INPAINT_TELEA); z = crop(s[..., 0] * 255)
            save(f'{n}_{v}', np.dstack([src, s * 255])[z[1]:z[3], z[0]:z[2]]); e['v'][v] = unit(z)
        return n, e
    for n, e in pool.map(one, ['base'] + list(obj)): man[n] = e; print(n, e['o'], {k: len(v['n']) for k, v in e['c'].items()})
    (HERE / 'art_spring.js').write_text('/* art_spring.py 가 만든 목록(손으로 고치지 말 것): 조각마다 b 그림 자리(그림자까지)·o 물건 자리 [왼, 위, 너비, 높이], c 색 덮개 {b 자리, n 색, o 본디 색}, v 한 군데 지운 덮개 자리 */\nvar SDART = ' + json.dumps(man, ensure_ascii=False, separators=(',', ':')) + ';\nvar SDCOL = ' + json.dumps({k: list(v) for k, v in COL.items()}, separators=(',', ':')) + ";\nif (typeof module !== 'undefined') module.exports = { A: SDART, C: SDCOL };\n")
    fs = list(OUT.glob('*.webp')); print(len(fs), '개', round(sum(p.stat().st_size for p in fs) / 1024), 'KB, 배경', round((OUT / 'base.webp').stat().st_size / 1024), 'KB')
if __name__ == '__main__': main()
