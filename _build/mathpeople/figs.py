"""'발견' 그림: 사람마다 finds 차례대로 하나씩(300×170)"""
import math
from art import T, R, G, P, C, E, ST, gear, rab, V, shd
INK, RED, BLU, GRN, GLD, PAP = '#2F3B45', '#C2503F', '#3F78A8', '#4E8A63', '#D09A35', '#FFFDF6'
L = lambda d, c=INK, w=3, e='': P(d, 'none', ST(c, w) + ' ' + e)
poly = lambda x, y, r, n, a=0: 'M' + 'L'.join(f'{x + r * math.cos(a + k * 2 * math.pi / n):.1f} {y + r * math.sin(a + k * 2 * math.pi / n):.1f}' for k in range(n)) + 'Z'
def tiles(rows, x, y, w, f=16, col=lambda v, r, c: PAP, tc=lambda v, r, c: INK): return ''.join(R(x + c * w, y + r * w, w - 3, w - 3, col(v, r, c), 3, f'stroke="{INK}" stroke-opacity=".25"') + T(x + c * w + w / 2 - 1.5, y + r * w + w / 2 + f * .34, str(v), f, tc(v, r, c), 'middle') for r, row in enumerate(rows) for c, v in enumerate(row))
def bars(ns): return ''.join(R(22 + i * 34, 150 - n * 6, 26, n * 6, [GLD, RED, BLU, GRN][i % 4], 2) + T(35 + i * 34, 143 - n * 6, str(n), 15, INK, 'middle') for i, n in enumerate(ns))
def pasc(n, x, y, w): 
    s, row = '', [1]
    for r in range(n):
        s += ''.join(C(x + (c - r / 2) * w, y + r * w * .8, w * .43, GLD) + C(x + (c - r / 2) * w, y + r * w * .8, w * .43, 'url(#yball)', 'opacity=".25"') + T(x + (c - r / 2) * w, y + r * w * .8 + 5, str(v), 15, '#3a2a10', 'middle') for c, v in enumerate(row)); row = [1] + [a + b for a, b in zip(row, row[1:])] + [1]
    return s
def env(x, y, z=1): return G(x, y, z, -4, R(-50, -32, 100, 66, '#FFF9EC', 3, 'filter="url(#ysh)"') + L('M-50 -30L0 8L50 -30', '#cdb58a', 2.5) + C(0, 10, 10, RED) + C(0, 10, 10, 'url(#yball)', 'opacity=".3"'))
def torus(x, y, z=1): return G(x, y, z, 0, E(0, 0, 100, 56, '#BFD9E6') + E(0, 0, 100, 56, 'url(#ydn)') + E(0, 0, 100, 56, 'none', ST(INK, 2.5)) + P('M-42 -4Q0 30 42 -4Q0 -26 -42 -4Z', PAP) + L('M-50 -10Q0 34 50 -10M-42 -4Q0 -26 42 -4', INK, 2.5) + L('M-74 20C-40 52 40 52 74 20', RED, 4) + L('M0 13Q-13 34 0 56', BLU, 4))
def flags(): 
    pts = [(1 + math.cos(-math.pi / 2 + k * 2 * math.pi / 17), 1 + math.sin(-math.pi / 2 + k * 2 * math.pi / 17)) for k in range(17)]
    return C(150, 85, 72, 'none', ST(INK, 1.5) + ' stroke-dasharray="3 5" opacity=".5"') + P(poly(150, 85, 72, 17, -math.pi / 2), '#F3DDA8', ST(RED, 3)) + ''.join(L(f'M150 85L{78 + 72 * x:.1f} {13 + 72 * y:.1f}', RED, 1, 'opacity=".45"') for x, y in pts) + C(150, 85, 3, INK)
def young(p, x, y, w, c): return ''.join(R(x + i * w, y + r * w, w - 2, w - 2, c, 2) for r, n in enumerate(p) for i in range(n))
FIGS = dict(
 thales=[lambda: C(262, 30, 16, '#F2C14E') + L('M10 150H290', '#9a7a4a', 3) + R(40, 110, 6, 40, INK) + P('M46 148H86L46 112Z', INK, 'opacity=".25"') + R(150, 50, 26, 100, GRN, 2) + P('M176 148H276L176 52Z', INK, 'opacity=".25"') + L('M40 110L86 150M160 48L276 150', GLD, 2, 'stroke-dasharray="5 6"'),
         lambda: P('M50 140A100 100 0 0 1 250 140Z', '#DCE9F0', ST(INK, 3)) + P('M50 140L190 48.3L250 140Z', '#F4D9A0', ST(RED, 3)) + P('M175 58.1L184.500 72.6L199.500 62.800', 'none', ST(RED, 3)) + C(190, 48.3, 5, RED)],
 archimedes=[lambda: C(150, 85, 66, '#fff', ST(INK, 3)) + P(poly(150, 85, 66, 12), 'none', ST(RED, 3)) + P(poly(150, 85, 66 / math.cos(math.pi / 12), 12, math.pi / 12), 'none', ST(BLU, 3)),
             lambda: P('M40 40H60V146Q60 156 70 156H230Q240 156 240 146V40H260', 'none', ST(INK, 4)) + R(62, 74, 176, 80, '#9CCBDD', 6) + R(120, 48, 60, 56, GLD, 4) + R(120, 48, 60, 56, 'url(#yside)', 4) + L('M150 140V112M138 122L150 108L162 122', RED, 5) + L('M62 74H118M182 74H238', '#fff', 3),
             lambda: L('M26 62L272 118', '#8a6238', 9) + P('M92 84L72 146H112Z', INK) + C(40, 40, 25, '#8D949A') + C(40, 40, 25, 'url(#yball)', 'opacity=".5"') + L('M258 60V98M246 86L258 102L270 86', RED, 5)],
 eratosthenes=[lambda: tiles([[2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13], [14, 15, 16, 17, 18, 19]], 33, 26, 40, 18, lambda v, r, c: '#F0B94A' if v in (2, 3, 5, 7, 11, 13, 17, 19) else '#E9E2D2', lambda v, r, c: INK if v in (2, 3, 5, 7, 11, 13, 17, 19) else '#b3a890'),
               lambda: C(110, 92, 64, '#A9CFDD') + C(110, 92, 64, 'url(#yball)', 'opacity=".45"') + L('M110 92L174 92M110 92L168 64', INK, 2.5) + P('M150 92A40 40 0 0 0 146 75', 'none', ST(RED, 4)) + ''.join(L(f'M290 {y}H196', GLD, 3) for y in (64, 92)) + L('M168 64L182 57', INK, 5) + L('M174 92H188', INK, 5)],
 fibonacci=[lambda: bars([1, 1, 2, 3, 5, 8, 13, 21]),
            lambda: T(76, 72, 'MCCII', 34, '#9a8a6a', 'middle') + L('M136 60H166M156 50L168 60L156 70', INK, 4) + T(232, 74, '1202', 40, RED, 'middle') + ''.join(R(178 + i * 28, 94, 25, 34, PAP, 3, ST(INK, 1.5)) + T(190.5 + i * 28, 117, t, 15, INK, 'middle') for i, t in enumerate(('천', '백', '십', '일')))],
 pascal=[lambda: pasc(5, 150, 24, 38),
         lambda: R(24, 36, 252, 104, '#C99B4C', 8, 'filter="url(#ysh)"') + ''.join(R(44 + i * 56, 46, 44, 30, INK, 3) + T(66 + i * 56, 69, t, 22, '#FFE9A8', 'middle') + gear(66 + i * 56, 108, 17, '#E3BC68') for i, t in enumerate('0142')),
         lambda: ''.join(G(x, y, 1, a, R(-30, -30, 60, 60, PAP, 10, 'filter="url(#ysh)"') + ''.join(C(px * 16, py * 16, 5.5, RED if n == 1 else INK) for px, py in d)) for x, y, a, n, d in ((84, 92, -10, 5, ((-1, -1), (1, -1), (0, 0), (-1, 1), (1, 1))), (166, 78, 12, 1, ((0, 0),)))) + E(246, 100, 28, 28, GLD) + E(246, 100, 28, 28, 'url(#yball)', 'opacity=".4"') + T(246, 109, '½', 26, '#5c431c', 'middle')],
 choi=[lambda: tiles([['1가', '2나', '3다'], ['2다', '3가', '1나'], ['3나', '1다', '2가']], 82, 18, 46, 18, lambda v, r, c: {'가': '#F5CFC4', '나': '#CFE3D2', '다': '#D3DFEE'}[v[1]]),
       lambda: turtle()],
 euler=[lambda: G(82, 78, 1, 0, L('M-50 30V-20L0 -58L50 -20V30Z', INK, 4) + ''.join(C(x, y, 8, c) for x, y, c in ((-50, 30, GRN), (-50, -20, GRN), (0, -58, GRN), (50, -20, GRN), (50, 30, GRN)))) + T(82, 150, '홀수점 0개', 17, GRN, 'middle') + G(222, 78, 1, 0, L('M-46 -46H46V40H-46ZM-46 -46L46 40M46 -46L-46 40', INK, 4) + ''.join(C(x, y, 8, RED) for x in (-46, 46) for y in (-46, 40))) + T(222, 150, '홀수점 4개', 17, RED, 'middle'),
        lambda: T(84, 122, 'π', 110, RED, 'middle') + T(212, 104, 'f(x)', 54, BLU, 'middle')],
 germain=[lambda: ''.join(C(54, 34 + i * 50, 21, GLD) + C(54, 34 + i * 50, 21, 'url(#yball)', 'opacity=".3"') + T(54, 41 + i * 50, str(p), 22, '#3a2a10', 'middle') + T(140, 41 + i * 50, '× 2 + 1', 19, INK, 'middle') + L(f'M184 {34 + i * 50}H208M200 {27 + i * 50}L210 {34 + i * 50}L200 {41 + i * 50}', INK, 3) + C(246, 34 + i * 50, 21, '#F0B94A') + T(246, 41 + i * 50, str(2 * p + 1), 22, '#3a2a10', 'middle') for i, p in enumerate((2, 3, 5))),
          lambda: R(84, 18, 132, 132, '#5a4a3c', 4, 'filter="url(#ysh)"') + ''.join(L(d, '#F3E3BE', 5) for d in ('M150 18V150', 'M84 84H216', 'M100 18Q100 68 84 68', 'M200 18Q200 68 216 68', 'M100 150Q100 100 84 100', 'M200 150Q200 100 216 100', 'M122 18Q122 56 150 56T178 18', 'M122 150Q122 112 150 112T178 150'))],
 gauss=[lambda: ''.join(C(33 + i * 26, 88, 12, '#fff', ST(INK, 1.5)) + T(33 + i * 26, 93, str(i + 1), 14, INK, 'middle') for i in range(10)) + ''.join(L(f'M{33 + i * 26} 74Q150 {74 - (117 - i * 26) * .9:.0f} {267 - i * 26} 74', [RED, BLU, GRN, GLD, INK][i], 3) for i in range(5)) + T(150, 142, '11이 다섯 번', 21, RED, 'middle'),
        flags],
 lovelace=[lambda: ''.join(R(30 + i * 84, 34, 72, 100, '#F5EAD0', 4, 'filter="url(#ysh)"') + T(66 + i * 84, 62, str(i + 1), 22, RED, 'middle') + ''.join(C(46 + i * 84 + a * 20, 82 + b * 18, 4.5, INK if (a * 2 + b + i) % 3 == 0 else '#dcc9a0') for a in range(3) for b in range(3)) + (L(f'M{105 + i * 84} 84h7', INK, 3) if i < 2 else '') for i in range(3)),
           lambda: L('M24 60H276M24 78H276M24 96H276M24 114H276', '#9a8a74', 2) + ''.join(E(x, y, 9, 7, INK) + L(f'M{x + 8} {y}V{y - 42}', INK, 3) for x, y in ((60, 105), (104, 96), (148, 87), (192, 78))) + gear(248, 87, 26, GLD)],
 ramanujan=[lambda: T(150, 48, '1729', 40, INK, 'middle') + T(150, 98, '1×1×1 + 12×12×12', 23, RED, 'middle') + T(150, 138, '9×9×9 + 10×10×10', 23, BLU, 'middle'),
            lambda: young([4], 24, 40, 17, RED) + young([3, 1], 118, 40, 17, BLU) + young([2, 2], 198, 40, 17, GRN) + young([2, 1, 1], 62, 98, 17, GLD) + young([1, 1, 1, 1], 178, 92, 17, INK)],
 mirzakhani=[lambda: torus(150, 85, 1.2),
             lambda: R(34, 22, 232, 130, '#6e4526', 12) + R(48, 36, 204, 102, '#2F8A73', 4) + L('M48 138L150 36L252 138', '#EAF7EF', 3, 'stroke-dasharray="4 7"') + ''.join(C(x, y, 8, '#15312a') for x in (50, 250) for y in (38, 136)) + C(99, 87, 9, '#FBF6E8') + C(99, 87, 9, 'url(#yball)')],
 huh=[lambda: L('M70 40L150 85L70 134ZM150 85L232 44M150 85L232 130M232 44V130', INK, 4) + ''.join(C(x, y, 19, c) + C(x, y, 19, 'url(#yball)', 'opacity=".3"') for x, y, c in ((70, 40, RED), (150, 85, GLD), (70, 134, BLU), (232, 44, BLU), (232, 130, RED))),
      lambda: ''.join(C(40 + (i % 3) * 26, 60 + (i // 3) * 26, 9, [RED, GLD, BLU][i % 3]) for i in range(9)) + T(150, 98, '=', 44, INK, 'middle') + P(poly(224, 86, 56, 6, .5), '#CFE0EA', ST(INK, 3)) + ''.join(L(f'M224 86L{224 + 56 * math.cos(.5 + k * math.pi / 3):.1f} {86 + 56 * math.sin(.5 + k * math.pi / 3):.1f}', INK, 2) for k in (0, 2, 4))],
)
def turtle():
    h = lambda x, y, c: P(poly(x, y, 21, 6, math.pi / 2), c, ST('#3f5a3c', 2.5)); w, s = 36.4, 31.5; q = []
    for r, n in enumerate((2, 3, 2)):
        for i in range(n): q.append((150 + (i - (n - 1) / 2) * w, 88 + (r - 1) * s))
    return E(150, 92, 92, 70, '#5B7A56') + E(258, 92, 22, 16, '#8FAA74') + C(266, 86, 2.5, '#222') + ''.join(h(x, y, '#A9C48F') for x, y in q) + T(q[3][0], q[3][1] + 7, '93', 20, '#fff', 'middle')
def fig(k, i): return f'<svg viewBox="0 0 300 170" aria-hidden="true">{FIGS[k][i]()}</svg>'
