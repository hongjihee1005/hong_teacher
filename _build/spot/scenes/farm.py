TOP, BOT = ['red', 'orange', 'yellow', 'green', 'mint', 'sky', 'blue', 'purple', 'pink', 'white', 'navy'], ['navy', 'beige', 'green', 'brown', 'grey', 'blue', 'red', 'yellow', 'pink']
OBJ = ['red', 'yellow', 'green', 'blue', 'purple', 'pink', 'orange', 'navy']
def box(a, b, c, d): return [(a, b), (c, b), (c, d), (a, d)]
SHADE = (18, 74, 58)
NOSPILL = ['bot3']
GROUND = lambda Lb, La, o: (Lb[..., 1] < -12) & (Lb[..., 2] > 34) & (Lb[..., 0] > o.get('gl', 25)) if 'gl' not in o or o['gl'] < 100 else np.zeros(Lb.shape[:2], bool)
LIFT = {
 'sp1': (box(281, 53, 352, 122), {'sh': 0, 'cut': [[(325, 101), (331, 96.5), (337, 95.5), (345, 97), (345, 112), (326, 112)]]}), 'sp2': (box(986, 73, 1059, 128), {'sh': 0}), 'bal': (box(783, 40, 901, 200), {'sh': 0}), 'hay': (box(248, 443, 384, 566), {}), 'crate': (box(1316, 501, 1456, 622), {}),
 'hen': (box(27, 815, 194, 988), {}), 'chick': (box(199, 889, 288, 990), {}), 'pig': (box(309, 824, 508, 994), {}), 'milk': (box(508, 798, 654, 1002), {}), 'cat': (box(656, 810, 790, 1005), {}), 'dog': (box(790, 813, 936, 1006), {}), 'duck': (box(934, 826, 1050, 1006), {}), 'pail': (box(1046, 872, 1156, 1004), {}), 'eggs': (box(1156, 858, 1282, 1008), {}), 'trac': ([(1282, 868), (1400, 868), (1400, 896), (1450, 896), (1450, 1000), (1282, 1000)], {'cut': [[(1346, 858), (1456, 858), (1456, 908), (1396, 908), (1392, 886), (1346, 878)]]}),
}
SOFT = ['milk', 'pail', 'eggs', 'trac', 'hay', 'crate']   # 풀잎이 앞을 가린 것: 풀까지 함께 부드럽게 옮김
MOVE = {'hen': (0, 24), 'chick': (6, 34), 'pig': (0, -8), 'milk': (0, 16), 'cat': (0, 40), 'dog': (0, -2), 'duck': (0, 34), 'pail': (0, 4), 'eggs': (0, 34), 'trac': (0, 4)}
def redraw(obj, E, P):
    q = obj['hen'][0]; L = K.bgr2lab(q[..., :3]); h = np.degrees(np.arctan2(L[..., 2], L[..., 1])) % 360; m = cv2.GaussianBlur(((h > 92) & (h < 160) & (np.hypot(L[..., 1], L[..., 2]) > 7) & K.fillp([box(20, 800, 80, 940)])).astype(np.float32), (0, 0), 1.2)[..., None].clip(0, .5) * 2; q[..., :3] = q[..., :3] * (1 - m) + np.array((214, 230, 236), np.float32) * m   # 닭 꽁지에 밴 풀빛 빼기
    obj['sp1'], obj['sp2'] = K.lend('snow/mag1', 312, 88, 72), K.lend('snow/mag2', 1004, 100, 68)   # 뭉개진 참새 대신 까치
def fix(B, P):   # 무릎에 번진 살빛을 바지로 고치고 둘레 선을 이음
    c = B[708:716, 228:238].reshape(-1, 3).mean(0); m = K.aa([[(241, 700.5), (252, 701.5), (262, 710.5), (265, 721), (254, 722), (243, 714)]], .8)[..., None]; B = B * (1 - m) + c * m; m = K.stroke([K.curve([(236, 699), (247, 699.8), (256, 703.6), (263, 711), (266, 722)])], 1.1)[..., None]; B = B * (1 - m) + np.array((50, 58, 60), np.float32) * m
    L = K.bgr2lab(B); m = cv2.GaussianBlur((K.fillp([[(1028, 808), (1040, 804), (1053, 808), (1052, 834), (1028, 832)]]) & (np.hypot(L[..., 1], L[..., 2]) < 34) & (L[..., 1] > 2) & (L[..., 0] < 58)).astype(np.float32), (0, 0), .8)[..., None]   # 끈처럼 보이는 송아지 발굽 빛깔을 털빛으로
    N = L.copy(); N[..., 0] = np.minimum(L[..., 0] + 30, 74); N[..., 1] = 14; N[..., 2] = 42; L = L * (1 - m) + N * m; return (cv2.cvtColor(L.astype(np.float32), cv2.COLOR_LAB2BGR) * 255).clip(0, 255)
PLACE = {
 'hen': dict(k=.62, at=(784, 654), grass=4), 'chick': dict(k=.9, at=(846, 668), grass=3), 'pig': dict(k=.58, at=(1106, 616), grass=4), 'dog': dict(k=0.94, at=(356, 982), grass=7), 'cat': dict(k=0.9, at=(1262, 1012), grass=7),
 'milk': dict(k=0.86, at=(902, 976), tight='grass', grass=8), 'pail': dict(k=0.8, at=(1008, 962), tight='grass', grass=7), 'eggs': dict(k=.7, at=(1410, 704), tight='grass', grass=5), 'trac': dict(k=1.35, at=(477, 556), tight='grass', grass=6), 'duck': dict(k=0.88, at=(590, 926), grass=7),
}
DYE = {'base': {
 'top1': ([box(86, 590, 252, 756)], ((40, 76), (50, 140), (10, 78)), TOP),
 'bot1': ([box(88, 700, 276, 846)], 'navy', ['beige', 'green', 'brown', 'red', 'yellow', 'pink']),
 'dung': ([box(603, 438, 728, 712)], ('at', (670, 580), 36, .36), ['red', 'green', 'purple', 'brown', 'pink']),
 'boot2': ([box(596, 696, 724, 780)], ('yellow', 44), ['red', 'blue', 'green', 'purple', 'pink']),
 'top3': ([[(880, 500), (900, 444), (930, 436), (964, 434), (1000, 440), (1030, 500), (1004, 512), (1002, 584), (904, 582), (902, 506)]], ('grey', 17, 55, 101), [c for c in TOP if c != 'white']),
 'bot3': ([[(901, 574), (1002, 576), (1003, 705), (1000, 711), (966, 711), (960, 702), (959, 688), (956, 664), (950.5, 638), (948.5, 640), (946, 665), (946, 700), (941, 709), (903, 709), (901, 690)]], ('at', (975, 640), 36, .34), BOT, None, [[(950, 641), (955, 664), (958, 688), (959, 703), (964, 714), (943, 714), (947, 700), (947, 668)]]),
 'top4': ([box(1194, 595, 1362, 756)], ('at', (1320, 690), 22, .5), TOP),
 'bot4': ([box(1186, 742, 1348, 842)], ('grey', 15, 14, 78), ['navy', 'beige', 'green', 'brown', 'blue', 'red', 'yellow']),
},
 'bal': {'body': ([box(783, 40, 901, 162)], ((8, 54), (36, 140), (10, 90)), ['navy', 'blue', 'purple'])},
 'pail': {'body': ([box(1046, 872, 1156, 1010)], ('blue', 12), ['red', 'green', 'yellow', 'pink'])},
 'trac': {'body': ([box(1282, 868, 1450, 1004)], ((8, 52), (36, 140), (8, 80)), ['blue', 'green', 'yellow', 'purple'])},
}
