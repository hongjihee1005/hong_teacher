"""게임 무대의 바탕 그림(2026-12-25 재디자인) — 갈래마다 그림 하나, 색은 게임 색. 판을 방해하지 않게 두 아래 귀퉁이에만 그림.
scene(갈래, 색)은 CSS background에 넣을 data 주소, tone(색)은 흰 글자·흰 바탕에서 읽히는(4.5:1 이상) 진한 게임 색"""
from urllib.parse import quote

def _rgb(h): return [int(h[i:i+2], 16) for i in (1, 3, 5)]
def _lum(c):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = [f(v / 255) for v in c]; return .2126 * r + .7152 * g + .0722 * b
def tone(h, want=5.6):
    c = _rgb(h)
    while 1.05 / (_lum(c) + .05) < want: c = [v * .97 for v in c]
    return '#%02X%02X%02X' % tuple(round(v) for v in c)
def bright(h, want=7):   # 어두운 화면용
    c = _rgb(h)
    while (_lum(c) + .05) / (_lum(_rgb('#1B2130')) + .05) < want: c = [v + (255 - v) * .06 for v in c]
    return '#%02X%02X%02X' % tuple(round(v) for v in c)

def _tile(x, y, s, r, g, o):   # 셈 기호가 적힌 조각
    a = s * .26
    p = {'+': f'M{-a} 0H{a}M0 {-a}V{a}', '-': f'M{-a} 0H{a}', 'x': f'M{-a*.8} {-a*.8}L{a*.8} {a*.8}M{a*.8} {-a*.8}L{-a*.8} {a*.8}', '/': f'M{-a} 0H{a}M0 {-a*.95}v.1M0 {a*.95}v.1', '=': f'M{-a} {-a*.4}H{a}M{-a} {a*.4}H{a}'}[g]
    return (f'<g transform="translate({x} {y}) rotate({r})" opacity="{o}"><rect x="{-s/2}" y="{-s/2}" width="{s}" height="{s}" rx="{s*.2}" fill="C"/>'
            f'<path d="{p}" fill="none" stroke="#fff" stroke-width="{s*.1}" stroke-linecap="round"/></g>')
def _num():
    return ''.join(_tile(*t) for t in [(70, 610, 150, -12, '+', .16), (205, 670, 110, 9, '-', .12), (48, 470, 74, 14, '=', .10),
                                       (1130, 600, 160, 11, 'x', .16), (995, 672, 104, -9, '/', .12), (1160, 455, 70, -15, '+', .10)])
def _logic():
    pts = [(30, 420), (110, 500), (40, 590), (170, 610), (250, 690), (90, 690), (1170, 410), (1085, 505), (1165, 590), (1030, 620), (940, 690), (1110, 690)]
    pts = [(x, 545 + (y - 410) * .55) for x, y in pts]   # 판 옆 안내 글과 겹치지 않게 아래로
    ed = [(0, 1), (1, 2), (1, 3), (2, 3), (3, 4), (3, 5), (2, 5), (6, 7), (7, 8), (7, 9), (8, 9), (9, 10), (9, 11), (8, 11)]
    s = '<g stroke="C" stroke-width="7" opacity=".14">' + ''.join(f'<path d="M{pts[a][0]} {pts[a][1]}L{pts[b][0]} {pts[b][1]}"/>' for a, b in ed) + '</g>'
    return s + ''.join(f'<circle cx="{x}" cy="{y}" r="{[22, 14, 18][i % 3]}" fill="C" opacity="{[.16, .2, .13][i % 3]}"/>' for i, (x, y) in enumerate(pts))
def _shape():
    P = lambda p, o: f'<path d="{p}z" fill="C" opacity="{o}"/>'
    cube = lambda x, y, s: P(f'M{x} {y}l{s} {-s*.5} {s} {s*.5} {-s} {s*.5}', .10) + P(f'M{x} {y}v{s}l{s} {s*.5}v{-s}', .17) + P(f'M{x+2*s} {y}v{s}l{-s} {s*.5}v{-s}', .24)
    return (P('M0 700V500L200 700', .18) + P('M0 500L100 400V600', .10) + P('M100 600L200 500V700', .13) + P('M215 700L285 630L355 700', .09)
            + cube(1050, 560, 75) + cube(975, 672, 75) + cube(1125, 672, 75))
def _plan():
    st = ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{700-y}" rx="10" fill="C" opacity="{o}"/>' for x, y, w, o in
                 [(-20, 540, 90, .16), (76, 592, 90, .12), (172, 646, 90, .09), (1130, 500, 90, .16), (1034, 552, 90, .13), (938, 602, 90, .10), (842, 652, 90, .07)])
    return st
_S = dict(num=_num, logic=_logic, shape=_shape, plan=_plan)
def scene(cat, color):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice">{_S[cat]()}</svg>'.replace('"C"', f'"{color}"')
    return 'url("data:image/svg+xml,' + quote(s, safe=" /:=,.-()'<>").replace("'", '%27').replace('<', '%3C').replace('>', '%3E') + '")'
