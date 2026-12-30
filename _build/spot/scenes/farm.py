TOP, BOT = ['red', 'orange', 'yellow', 'green', 'mint', 'sky', 'blue', 'purple', 'pink', 'white', 'navy'], ['navy', 'beige', 'green', 'brown', 'grey', 'blue', 'red', 'yellow', 'pink']
OBJ = ['red', 'yellow', 'green', 'blue', 'purple', 'pink', 'orange', 'navy']
def box(a, b, c, d): return [(a, b), (c, b), (c, d), (a, d)]
SHADE = (18, 74, 58)
NOSPILL = ['bot3']
GROUND = lambda Lb, La, o: (Lb[..., 1] < -12) & (Lb[..., 2] > 34) & (Lb[..., 0] > o.get('gl', 25)) if 'gl' not in o or o['gl'] < 100 else np.zeros(Lb.shape[:2], bool)
LIFT = {
 'sp1': (box(281, 53, 352, 122), {'sh': 0}), 'sp2': (box(986, 73, 1059, 128), {'sh': 0}), 'bal': (box(783, 40, 901, 200), {'sh': 0}), 'hay': (box(248, 443, 384, 566), {}), 'crate': (box(1316, 501, 1456, 622), {}),
 'hen': (box(27, 815, 194, 988), {}), 'chick': (box(199, 889, 288, 990), {}), 'pig': (box(309, 824, 508, 994), {}), 'milk': (box(508, 798, 654, 1002), {}), 'cat': (box(656, 810, 790, 1005), {}), 'dog': (box(790, 813, 936, 1006), {}), 'duck': (box(934, 826, 1050, 1006), {}), 'pail': (box(1046, 872, 1156, 1004), {}), 'eggs': (box(1156, 858, 1282, 1008), {}), 'trac': ([(1282, 868), (1400, 868), (1400, 896), (1450, 896), (1450, 1000), (1282, 1000)], {'cut': [[(1346, 858), (1456, 858), (1456, 908), (1396, 908), (1392, 886), (1346, 878)]]}),
}
SOFT = ['milk', 'pail', 'eggs', 'trac', 'hay', 'crate']   # 풀잎이 앞을 가린 것: 풀까지 함께 부드럽게 옮김
MOVE = {'hen': (0, 10), 'chick': (6, 34), 'pig': (0, -8), 'milk': (0, 16), 'cat': (0, 40), 'dog': (0, -2), 'duck': (0, 34), 'pail': (0, 4), 'eggs': (0, 34), 'trac': (0, 4)}
def fix(B, P): m = K.fillp([[(241, 700), (253, 701), (262, 710), (263, 720), (254, 720), (246, 713)]]).astype(np.uint8); return cv2.inpaint(B.astype(np.uint8), m, 5, cv2.INPAINT_TELEA).astype(np.float32)   # 무릎의 얼룩
DYE = {'base': {
 'top1': ([box(86, 590, 252, 756)], ((40, 76), (50, 140), (10, 78)), TOP),
 'bot1': ([box(88, 700, 276, 846)], 'navy', ['beige', 'green', 'brown', 'red', 'yellow', 'pink']),
 'dung': ([box(603, 438, 728, 712)], ('at', (670, 580), 36, .36), ['red', 'green', 'purple', 'brown', 'pink']),
 'boot2': ([box(596, 696, 724, 780)], ('yellow', 44), ['red', 'blue', 'green', 'purple', 'pink']),
 'top3': ([[(880, 500), (900, 444), (930, 436), (964, 434), (1000, 440), (1030, 500), (1004, 512), (1002, 584), (904, 582), (902, 506)]], ('grey', 17, 55, 101), [c for c in TOP if c != 'white']),
 'bot3': ([[(900, 574), (1002, 576), (1003, 705), (964, 710), (958, 640), (950, 612), (945, 706), (900, 704)]], ('at', (975, 640), 34, .4), BOT),
 'top4': ([box(1194, 595, 1362, 756)], ('at', (1320, 690), 22, .5), TOP),
 'bot4': ([box(1186, 742, 1348, 842)], ('grey', 15, 14, 78), ['navy', 'beige', 'green', 'brown', 'blue', 'red', 'yellow']),
},
 'bal': {'body': ([box(783, 40, 901, 162)], ((8, 54), (36, 140), (10, 90)), ['navy', 'blue', 'purple'])},
 'pail': {'body': ([box(1046, 872, 1156, 1010)], ('blue', 12), ['red', 'green', 'yellow', 'pink'])},
 'trac': {'body': ([box(1282, 868, 1450, 1004)], ((8, 52), (36, 140), (8, 80)), ['blue', 'green', 'yellow', 'purple'])},
}
