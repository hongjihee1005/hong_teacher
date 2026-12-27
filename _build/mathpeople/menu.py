"""수학자 이야기 메뉴(project/mathpeople/index.html) 만들기 (2026-12-27)

    python3 -B _build/mathpeople/menu.py     # build.py도 끝에 부름. <!--mp-menu--> 사이만 바꿈

옛날로 가는 길: 멀리 있을수록 옛날. 원래 카드 묶음은 화면에서만 숨김 — 수학게임 메뉴·따로 사이트·모음이 읽으므로 지우지 말 것."""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.dont_write_bytecode = True; sys.path.insert(0, str(HERE))
import art
from art import P, R, C, E, T, G, tree, rab
# 넓은 화면 1366×700 / 좁은 화면 600×1330: (x, y, 크기)
WIDE = dict(zip(art.ID, [(420, 236, .78), (700, 230, .74), (985, 238, .74), (1122, 366, .8), (812, 362, .8), (452, 362, .82), (262, 504, .88), (614, 512, .82), (914, 512, .8), (1150, 518, .78), (1010, 655, .96), (735, 654, 1), (410, 650, 1.02)]))
TALL = dict(zip(art.ID, [(165, 250, 1), (430, 258, .95), (435, 470, .98), (150, 478, 1), (165, 680, 1.05), (430, 690, 1.05), (430, 885, 1.1), (160, 900, 1.05), (165, 1110, 1.08), (430, 1115, 1.08), (425, 1318, 1.2), (165, 1322, 1.12), (300, 1512, 1.25)]))
def cub(a, b, c, d, t): return tuple((1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i] for i in (0, 1))
def road(seg, w):
    """가까울수록 넓은 길: 가운데 선 양쪽으로 벌린 띠"""
    L, U = [], []
    for s in seg:
        for k in range(0, 41):
            x, y = cub(*s, k / 40); x2, y2 = cub(*s, min(1, k / 40 + .01)); x1, y1 = cub(*s, max(0, k / 40 - .01)); dx, dy = x2 - x1, y2 - y1; n = (dx * dx + dy * dy) ** .5 or 1; h = w(y)
            L.append((x - dy / n * h * .42 * (1 + .9 * abs(dy / n)), y + dx / n * h * .42)); U.append((x + dy / n * h * .42 * (1 + .9 * abs(dy / n)), y - dx / n * h * .42))
    return P('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in L + U[::-1]) + 'Z', '#F7E9C8', 'stroke="#F7E9C8" stroke-width="4" stroke-linejoin="round"')
def sign(x, y, t, z=1): return G(x, y, z, 0, E(2, 23, 14, 4, '#33402b', 'opacity=".2"') + R(-3, -14, 6, 37, '#7a5636') + R(-52, -37, 104, 29, '#FFF9EA', 4, 'filter="url(#ysh)"') + T(0, -16, t, 17.5, '#5a3f26', 'middle'))
FLAG = '<g class="fl"><path d="M0 0V-40" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/><path d="M1 -40H27L20 -31L27 -22H1Z" fill="#C2503F"/></g>'
def spots(pos, names):
    s = ''
    for k in art.ID:
        x, y, z = pos[k]; f = 17 + z * 7.5; w = len(names[k]) * f * .5 + 14
        s += f'<a href="{k}.html" data-id="{k}" aria-label="{names[k]}"><rect x="{x - 86 * z:.0f}" y="{y - 104 * z:.0f}" width="{172 * z:.0f}" height="{104 * z + 40:.0f}" fill="#fff" fill-opacity="0"/><g class="vv">{G(x, y, z, 0, art.V[k]())}{G(x + 78 * z, y - 2, z * .95, 0, FLAG)}</g><text x="{x:.1f}" y="{y + f * 1.28 + 3:.1f}" font-size="{f:.1f}" text-anchor="middle" stroke="#F9F0D8" stroke-width="7" stroke-linejoin="round" paint-order="stroke" fill="#3C2C1C">{names[k]}</text></a>'
    return s
def wide(nm):
    s = C(860, 118, 40, '#FFF3D2') + C(860, 118, 110, 'url(#ylamp)') + P('M-900 200Q-200 150 0 198Q160 158 330 180T700 166T1040 176T1366 154Q1900 180 2300 150V700H-900Z', '#EACB97') + P('M470 202Q700 166 930 202Q800 216 700 214Q570 216 470 202Z', '#8CBBCB')
    s += P('M-900 280Q-200 240 0 270Q260 222 560 262T1366 230Q1900 260 2300 220V700H-900Z', '#CBC98E') + P('M-900 420Q-200 380 0 402Q360 342 720 392T1366 358Q1900 400 2300 340V700H-900Z', '#A3BF84') + P('M-900 560Q-200 520 0 550Q340 496 760 546T1366 514Q1900 560 2300 500V700H-900Z', '#83A974')
    s += road([((330, 236), (700, 258), (1330, 240), (1240, 312)), ((1240, 312), (1180, 380), (150, 330), (128, 414)), ((128, 414), (110, 500), (1290, 452), (1264, 552)), ((1264, 552), (1240, 630), (500, 600), (250, 740))], lambda y: 11 + (y - 230) * .115)
    s += ''.join(tree(x, y, z) for x, y, z in ((90, 360, .8), (1290, 410, .9), (1200, 240, .6), (60, 540, 1.1), (1330, 620, 1.5), (40, 676, 1.5), (640, 370, .6), (965, 370, .6), (590, 676, 1.1), (196, 660, 1.1), (1250, 220, .5), (880, 676, .9), (-120, 400, 1), (-60, 250, .6), (-200, 640, 1.5), (1470, 420, 1), (1560, 640, 1.6), (1440, 250, .6))) + rab(1200, 374, .7)
    s += sign(206, 240, '2,600년 전') + sign(1296, 344, '800년 전') + sign(92, 414, '300년 전') + sign(1290, 536, '200년 전') + sign(110, 676, '오늘날')
    return f'<svg class="wi" viewBox="0 0 1366 700" preserveAspectRatio="xMidYMax meet">{s}{spots(WIDE, nm)}</svg>'
def tall(nm):
    B = lambda y, a, c: P(f'M-600 {y}Q-100 {y - 40} 0 {y - 18}Q200 {y - 66} 400 {y - 28}T600 {y - 44}Q800 {y - 20} 1200 {y - 54}V1600H-600Z', c)
    s = C(500, 90, 34, '#FFF3D2') + C(500, 90, 92, 'url(#ylamp)') + B(200, 0, '#EACB97') + P('M250 202Q420 178 760 196V240Q420 254 250 202Z', '#8CBBCB') + B(345, 0, '#CBC98E') + B(760, 0, '#A3BF84') + B(1180, 0, '#83A974')
    Y = [258, 474, 684, 892, 1112, 1318, 1530]; seg = [((60, Y[0]), (250, Y[0] + 20), (400, Y[0] + 6), (500, Y[0] + 14))]
    for i in range(6):
        a, b = (500, 100) if i % 2 == 0 else (100, 500); o = 130 if i % 2 == 0 else -130
        seg.append(((a, Y[i] + 14), (a + o, Y[i] + 40), (a + o, Y[i + 1] - 30), (a, Y[i + 1] + 4))); seg.append(((a, Y[i + 1] + 4), (a - o, Y[i + 1] + 26), (b + o, Y[i + 1]), (b, Y[i + 1] + 14)))
    s += road(seg[:-1] + [((100, Y[6] + 4), (140, Y[6] + 40), (250, Y[6] + 30), (290, 1670))], lambda y: 15 + (y - 240) * .022)
    s += ''.join(tree(x, y, z) for x, y, z in ((300, 640, .9), (560, 620, 1), (30, 610, 1), (300, 1250, 1.2), (560, 1240, 1.2), (30, 1040, 1.1), (70, 1540, 1.6), (520, 1500, 1.5), (-120, 700, 1.4), (-180, 1100, 1.8), (720, 760, 1.4), (760, 1150, 1.9), (-90, 420, .9), (690, 430, .9)))
    s += sign(66, 340, '2,600년 전') + sign(296, 440, '800년 전') + sign(296, 850, '300년 전') + sign(300, 1064, '200년 전') + sign(92, 1436, '오늘날')
    return f'<svg class="ta" viewBox="0 0 600 1570" preserveAspectRatio="xMidYMax meet">{s}{spots(TALL, nm)}</svg>'
def main():
    from build import rd, face, PEOPLE
    p = ROOT / 'project/mathpeople/index.html'; s = o = p.read_text(encoding='utf-8'); nm = {x['id']: x['name'] for x in PEOPLE}
    css = re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#ppl', rd('home.css')).replace('#fa)', '#ppl)')
    block = f'<!--mp-menu--><style>{face("hF", "su-h")}\n{css}\n</style>\n<div id="ppl">{art.DEFS}<strong class="tl">수학자 이야기</strong>{wide(nm)}{tall(nm)}</div>\n<script>\n{rd("home.js")}\n</script><!--/mp-menu-->\n'
    s = re.sub(r'<!--mp-menu-->.*?<!--/mp-menu-->\n', '', s, flags=re.S)
    s = re.sub(r'<div class="grid g3([^"]*?)(?: hj-gold)?"', r'<div class="grid g3\1 hj-gold"', s)
    i = s.index('<!--/hj-hero-->\n') + len('<!--/hj-hero-->\n'); s = s[:i] + block + s[i:]
    if s != o: p.write_text(s, encoding='utf-8')
    print('수학자 이야기 메뉴', '바뀜' if s != o else '그대로')
if __name__ == '__main__': main()
