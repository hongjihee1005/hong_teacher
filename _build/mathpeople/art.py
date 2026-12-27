"""수학자 이야기 그림(2026-12-27): 해 보기의 바탕 near()와 발견 그림(figs.py)이 쓰는 도우미. 장소 열세 곳과 메뉴의 길은 art3d/에서 입체로 만들어 찍은 그림(project/mathpeople/img/)"""
import math, random
ID = ['thales', 'archimedes', 'eratosthenes', 'fibonacci', 'pascal', 'choi', 'euler', 'germain', 'gauss', 'lovelace', 'ramanujan', 'mirzakhani', 'huh']
T = lambda x, y, t, s, c='#26323A', a='start', e='': f'<text x="{x:.1f}" y="{y:.1f}" font-size="{s}" fill="{c}" text-anchor="{a}" {e}>{t}</text>'
R = lambda x, y, w, h, c, r=0, e='': f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{c}" {e}/>'
G = lambda x, y, z, r, b, e='': f'<g transform="translate({x:.1f} {y:.1f}) rotate({r}) scale({z})" {e}>{b}</g>'
P = lambda d, c='none', e='': f'<path d="{d}" fill="{c}" {e}/>'
C = lambda x, y, r, c, e='': f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" fill="{c}" {e}/>'
E = lambda x, y, a, b, c, e='': f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{a:.1f}" ry="{b:.1f}" fill="{c}" {e}/>'
ST = lambda c, w=2: f'stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"'
def lg(id, *st, v=1): return f'<linearGradient id="{id}" x1="0" y1="0" x2="{0 if v else 1}" y2="{1 if v else 0}">' + ''.join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{p}"/>' for o, c, p in st) + '</linearGradient>'
def rg(id, c, o=.75): return f'<radialGradient id="{id}"><stop offset="0" stop-color="{c}" stop-opacity="{o}"/><stop offset="1" stop-color="{c}" stop-opacity="0"/></radialGradient>'
# 어느 쪽에나 한 번만 넣는 물감(그림마다 앞글자 y)
DEFS = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + lg('yside', (0, '#fff', .34), (.5, '#fff', 0), (1, '#2a1c10', .34), v=0) + lg('ydn', (0, '#fff', .2), (1, '#20160a', .24)) + rg('ylamp', '#FFE7B0')
        + '<radialGradient id="yball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#1b1430" stop-opacity=".45"/></radialGradient>'
        + '<filter id="ysh" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#2b2a30" flood-opacity=".3"/></filter>'
        + '<filter id="ywood" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .22" numOctaves="4" seed="11" result="n"/><feColorMatrix in="n" values="0 0 0 0 .28 0 0 0 0 .15 0 0 0 0 .06 0 0 0 .9 -.3" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter>'
        + '<filter id="ygrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="5" result="n"/><feColorMatrix in="n" values="0 0 0 0 .3 0 0 0 0 .22 0 0 0 0 .12 0 0 0 .7 -.32" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in"/></filter></defs></svg>')
def shd(w, x=0): return E(x + w * .1, 1, w * .6, 7, '#4a3c22', 'opacity=".22"')
def cols(x, y, w, h, n, c='#F4EBDA'):
    s = ''
    for i in range(n):
        X = x + i * (w - 9) / (n - 1); s += R(X, y, 9, h, c) + R(X, y, 9, h, 'url(#yside)') + R(X - 2, y - 3, 13, 4, c) + R(X - 2, y + h - 2, 13, 4, c)
    return s
def tree(x, y, z=1, c='#5C8A5C'): return G(x, y, z, 0, E(4, 1, 17, 4, '#33402b', 'opacity=".25"') + R(-2, -14, 4, 15, '#7a5a3c') + C(0, -27, 16, c) + C(-6, -32, 9, '#fff', 'opacity=".16"') + C(6, -20, 9, '#1f3a26', 'opacity=".13"'))
def rab(x, y, z=1, c='#F7F0E6', f=1): return f'<g transform="translate({x} {y}) scale({z * f} {z})">' + E(2, 1, 15, 3, '#33402b', 'opacity=".25"') + E(0, -9, 13, 10, c) + C(-12, -7, 4.5, '#fff') + C(12, -18, 8, c) + E(8, -32, 3, 9, c, 'transform="rotate(-12 8 -32)"') + E(15, -32, 3, 9, c, 'transform="rotate(8 15 -32)"') + E(15, -32, 1.3, 6, '#E6B5AC', 'transform="rotate(8 15 -32)"') + C(15, -19, 1.4, '#3a2c26') + E(8, -1, 7, 3, c) + E(-2, -5, 10, 5, '#7a5a3c', 'opacity=".1"') + '</g>'
def gear(x, y, r, c, n=10): return f'<g transform="translate({x} {y})">' + ''.join(R(-r * .14, -r * 1.18, r * .28, r * .3, c, 1, f'transform="rotate({k * 360 / n:.0f})"') for k in range(n)) + C(0, 0, r, c) + C(0, 0, r, 'url(#yball)', 'opacity=".35"') + C(0, 0, r * .55, 'none', ST('#5c431c', 1.5) + ' opacity=".5"') + C(0, 0, r * .2, '#5c431c') + '</g>'
def cloud(x, y, z, o=.9, c='#fff'): return G(x, y + 85, z, 0, f'<g fill="{c}" opacity="{o}">' + E(0, 0, 74, 20, c) + C(-26, -10, 24, c) + C(12, -20, 32, c) + C(44, -5, 20, c) + '</g>')
def sky(a, b, c, y=768): return '<defs>' + lg('ysky', (0, a, 1), (.6, b, 1), (1, c, 1)) + '</defs>' + R(-20, -20, 1406, y + 40, 'url(#ysky)')
def sun(x, y, r=46, c='#FFF3D2'):
    y = max(y, 200); return C(x, y, r * 2.8, 'url(#ylamp)') + C(x, y, r, c)
def hill(y, c, a=30, o=1): return P(f'M-20 {y}Q240 {y - a} 520 {y + 4}T980 {y - 4}T1390 {y - a * .5}V800H-20Z', c, f'opacity="{o}"')
FOG = dict(thales='#F3E9D2', archimedes='#EAF1EC', eratosthenes='#FBEFD6', fibonacci='#F0F4E0', pascal='#F1ECE0', choi='#F0F0DF', euler='#EFF2EC', germain='#131D36', gauss='#F3F4DF', lovelace='#F9E6CC', ramanujan='#EDEAE1', mirzakhani='#F3EBDB', huh='#F3F3E6')

# ── 해 보기의 바탕: 그 장소의 한 곳을 가까이 ──
W = lambda c, o=.5: R(-20, -20, 1406, 808, c) + R(-20, -20, 1406, 808, '#000', 0, f'filter="url(#ywood)" opacity="{o}"')
def near(k):
    if k == 'archimedes': return R(-20, -20, 1406, 808, '#E9D5A3') + R(-20, -20, 1406, 808, '#000', 0, 'filter="url(#ygrain)" opacity=".5"') + P('M-20 -20H1390V60Q1200 110 1000 66T560 70T160 60T-20 84Z', '#8FC0CE') + P('M-20 84Q80 40 160 60T560 70T1000 66T1390 60', 'none', ST('#fff', 9) + ' opacity=".8"')
    if k == 'eratosthenes': return R(-20, -20, 1406, 808, '#D8BC8D') + ''.join(R(-20 + (x * 172) - (y % 2) * 86, y * 80, 168, 76, ['#E0C79B', '#DCC192', '#E4CDA3'][(x * x + y * 7 + x * y) % 3], 3) for x in range(10) for y in range(10)) + R(-20, -20, 1406, 808, '#000', 0, 'filter="url(#ygrain)" opacity=".35"')
    if k == 'fibonacci': return sky('#A9D2E2', '#DCEBDD', '#DCEBDD') + hill(46, '#B9D198', 30) + hill(110, '#B0CC8F', 24)
    if k == 'pascal': return W('#8D5F39')
    if k == 'choi': return R(-20, -20, 1406, 808, '#C99E64') + R(-20, -20, 1406, 808, '#000', 0, 'filter="url(#ywood)" opacity=".38"') + ''.join(R(-20, y, 1406, 3, '#7a5228', 0, 'opacity=".45"') for y in range(90, 768, 130))
    if k == 'euler': return R(-20, -20, 1406, 808, '#EFE4C8') + R(-20, -20, 1406, 808, '#000', 0, 'filter="url(#ygrain)" opacity=".3"')
    if k == 'germain': return W('#4A3426', .5) + E(1120, 180, 560, 420, 'url(#ylamp)', 'opacity=".55"')
    if k == 'gauss': return R(-20, -20, 1406, 808, '#F0E2C4') + R(-20, 560, 1406, 240, '#C79D6B') + R(-20, 552, 1406, 14, '#A57B4B')
    if k == 'lovelace': return R(-20, -20, 1406, 808, '#3A3034') + ''.join(R(x, y, 330, 240, '#463A3E', 8) + ''.join(C(x + a, y + b, 4, '#6b5b5e') for a in (14, 316) for b in (14, 226)) for x in range(-10, 1390, 346) for y in range(-10, 780, 256)) + gear(1330, 60, 90, '#6B5238') + gear(1240, 730, 70, '#5E4833')
    if k == 'ramanujan': return R(-20, -20, 1406, 808, '#A8634C') + ''.join(R(-20 + x * 92 - (y % 2) * 46, y * 34, 88, 30, ['#B57059', '#AD6751', '#A8614A'][(x * x + y * 2 + x * y) % 3], 2) for x in range(17) for y in range(17)) + R(-20, 560, 1406, 40, '#C9C2B4') + R(-20, 596, 1406, 200, '#7C7F80')
    if k == 'mirzakhani': return W('#C09468', .35)
    if k == 'huh': return sky('#9BCBE4', '#D8EAEA', '#FBF0D8') + cloud(1120, 110, 1, .8) + cloud(560, 90, .8, .7) + hill(520, '#B5D09C', 40) + R(-20, 620, 1406, 180, '#CFC6B4')
    return sky('#8CBBDA', '#CFE4EA', '#F7E8C9')
