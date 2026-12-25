# 4-2 과학 1단원 「밤하늘 관찰」 · 홍지희 선생님 버전 (실험·탐구 중심)
# 지도서: 「과학 4-2」 교사용 지도서 1단원(104~169쪽). 틀은 4학년 2학기 2~4단원(lessons2_u2~u4.py)과 같습니다.
# 넣은 차시: 2차시 · 3차시 · 4차시 · 5~6차시(80분) · 7~8차시(80분) · 9~10차시 창의가 팡팡(80분)
#   (1차시 '열려라 과학', 11~12차시 '과학이 톡톡'·'배움이 탄탄'은 넣지 않음)
# 단원 유의점(지도서 106쪽): 달의 모양이 바뀌는 원인 X, 실제 크기·거리·질량·자전 속도·대기 성분 X,
#   별은 '스스로 빛을 내는 천체' 수준까지만, 계절별 별자리 X, 별자리 이름 외우기 평가 X(144쪽).
# 그림은 모두 직접 그린 SVG. 달 모양은 음력 날짜로 밝은 부분을 계산하고, 별 자리는 별의 하늘 좌표(적경·적위)로 계산해 찍음.
import math

TOPIC = {
    'key': 'sci42u1',
    'name': '1단원 밤하늘 관찰',
    'bq': '밤하늘에는 무엇이 있을까? 달과 행성, 별은 어떤 모습이고, 여러 날 동안 보면 어떻게 달라질까?',
}

STD = {
    '01': '[4과13-01] 달의 모양과 표면, 달의 위상 변화를 관찰하여 밤하늘 관찰에 흥미를 가질 수 있다.',
    '02': '[4과13-02] 태양계 구성원을 알고, 태양과 행성을 조사할 수 있다.',
    '03': '[4과13-03] 별의 정의를 알고, 북극성 주변의 별자리를 관찰할 수 있다.',
}

UNIT_NOTES = ('<h3>단원 지도상의 유의점 (지도서 106쪽, 간추림)</h3><ul>'
              '<li>밤하늘을 관찰해야 하는 단원이므로 관찰하기 좋은 때에 맞추어 차시 순서를 바꾸어도 됩니다.</li>'
              '<li>여러 날 동안 달 관찰하기와 북극성 주변 별자리 관찰하기는 그 차시가 시작되기 전에 미리 관찰하도록 안내합니다. 달은 음력 3일~4일 무렵에 관찰을 시작하도록 미리 과제를 냅니다.</li>'
              '<li>관찰한 내용이 모자라면 천체 관측 프로그램으로 관찰하고 정리합니다.</li>'
              '<li>달의 모양이 주기적으로 바뀌는 것을 확인하는 데 초점을 두고, 바뀌는 원인은 다루지 않습니다.</li>'
              '<li>행성은 표면적인 특징 위주로 조사하고, 실제 크기·거리·질량·자전 속도·대기 성분은 다루지 않습니다.</li>'
              '<li>별은 행성과 비교해 스스로 빛을 내는 천체라는 수준에서만 다루고, 별자리는 북극성 주변만 다루며 계절별 별자리와 관련짓지 않습니다.</li></ul>')

# ===== 그림 도구 (직접 그림, viewBox 200x140) =====
def pic(body, bg='#EAF4FB', w=200, h=140):
    return ('<svg viewBox="0 0 %d %d" width="%d" height="%d"><rect width="%d" height="%d" fill="%s"/>' % (w, h, w * 4, h * 4, w, h, bg)) + body + '</svg>'


def ico(body, vb='0 0 120 100'):
    return '<svg viewBox="%s" style="width:clamp(74px,8vw,118px);height:auto">%s</svg>' % (vb, body)


def sico(body):  # 분류 카드 안 작은 그림
    return '<svg viewBox="0 0 120 100" style="width:clamp(46px,5vw,72px);height:auto;vertical-align:middle">%s</svg>' % body


NIGHT = '#0F1A33'


def dots(seed, n, w=200, h=140, avoid=None):  # 바탕의 작은 별(언제나 같은 자리)
    out, x = [], seed
    while len(out) < n:
        x = (x * 1103515245 + 12345) % 2147483648; a = x / 2147483648 * w
        x = (x * 1103515245 + 12345) % 2147483648; b = x / 2147483648 * h
        if avoid and (a - avoid[0]) ** 2 + (b - avoid[1]) ** 2 < avoid[2] ** 2: continue
        out.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="#DCE6FF" opacity=".7"/>' % (a, b, .5 + (len(out) % 3) * .25))
    return ''.join(out)


# 달 표면(지름 100 기준, 북반구에서 보는 방향: 위난의 바다가 오른쪽 위, 폭풍의 대양이 왼쪽)
_SEAS = ('<g fill="#8C9099" opacity=".85"><ellipse cx="34" cy="28" rx="15" ry="13"/><ellipse cx="60" cy="30" rx="9" ry="8.5"/><ellipse cx="69" cy="43" rx="10" ry="8"/>'
         '<ellipse cx="83" cy="33" rx="5" ry="6.5"/><ellipse cx="79" cy="55" rx="5.5" ry="7.5"/><ellipse cx="68" cy="58" rx="4.5" ry="4.5"/>'
         '<path d="M14 32 q-7 14 -3 27 q6 11 16 10 q12 -3 10 -16 q-2 -12 -10 -16 q-7 -6 -13 -5z"/><ellipse cx="40" cy="67" rx="8.5" ry="6"/><ellipse cx="25" cy="71" rx="4.5" ry="4.5"/>'
         '<path d="M30 13 q18 -6 38 1 q-18 0 -38 4z"/></g>')
_CRAT = ''.join('<circle cx="%s" cy="%s" r="%s" fill="#D9D8D2" stroke="#85858A" stroke-width=".8"/><path d="M%.1f %.1f a%s %s 0 0 1 %s 0" stroke="#fff" stroke-width=".7" fill="none"/>' % (x, y, r, x - r * .7, y + r * .5, r, r * .8, r * 1.4)
                for x, y, r in [(46, 85, 3.4), (56, 78, 2.4), (63, 84, 2.6), (52, 69, 2), (72, 74, 2.6), (34, 82, 2.2), (29, 48, 2.2), (57, 55, 1.8), (82, 70, 2), (49, 17, 1.7), (60, 92, 1.8), (75, 20, 1.6), (90, 48, 1.8)])
_RAYS = '<g stroke="#F4F3EE" stroke-width=".9" opacity=".8"><path d="M46 85 L30 62 M46 85 L62 60 M46 85 L22 88 M46 85 L70 92 M46 85 L44 60"/></g>'


def moon(cx, cy, r, day=15, seed='m', surf=True, dark='#26304A'):
    """음력 day일 무렵의 달(북반구). 밝은 부분 = 반원 + 타원(가로 반지름 r·|cos e|), e = 달이 해에서 떨어진 각"""
    e = min(max((day - 1) * 180 / 14.0, 0), 360) if day <= 15 else 180 + (day - 15) * 180 / 14.8
    c = math.cos(math.radians(e)); R = 50.0; k = abs(c) * R
    if abs(e - 180) < 4:
        path = 'M50 0 A50 50 0 1 1 50 100 A50 50 0 1 1 50 0z'
    elif e < 180:  # 오른쪽이 밝음
        path = 'M50 0 A50 50 0 0 1 50 100 A%.2f 50 0 0 %d 50 0z' % (k, 0 if c > 0 else 1)
    else:          # 왼쪽이 밝음
        path = 'M50 0 A50 50 0 0 0 50 100 A%.2f 50 0 0 %d 50 0z' % (k, 1 if c > 0 else 0)
    i = 'mn%s%s' % (seed, str(day).replace('.', '_'))
    body = '<rect width="100" height="100" fill="#DAD9D3"/>' + (_RAYS + _SEAS + _CRAT if surf else '')
    return ('<g transform="translate(%.2f %.2f) scale(%.4f)"><clipPath id="%s"><path d="%s"/></clipPath>' % (cx - r, cy - r, r / 50.0, i, path)
            + ('<circle cx="50" cy="50" r="50" fill="%s"/>' % dark) + '<g clip-path="url(#%s)">%s</g></g>' % (i, body))


def mcard(day):  # 달 이름 카드 그림
    return '<svg viewBox="0 0 160 100" style="width:clamp(130px,12vw,190px);height:auto"><rect width="160" height="100" rx="10" fill="%s"/>%s</svg>' % (NIGHT, moon(80, 50, 42, day, 'c'))


HOUSES = ('<path d="M0 116 q40 -10 90 -4 t110 -4 V140 H0z" fill="#1C2B25"/><g fill="#27344F"><rect x="16" y="94" width="26" height="24"/><path d="M12 95 L29 82 L46 95z"/><rect x="150" y="90" width="30" height="24"/><path d="M146 91 L165 77 L184 91z"/></g>'
          '<g fill="#FFD56B"><rect x="24" y="101" width="8" height="8"/><rect x="160" y="97" width="9" height="8"/></g>')
TOWN_MOON = pic(dots(7, 26, h=70, avoid=(100, 44, 30)) + moon(100, 44, 22, 15, 't') + HOUSES, NIGHT)
TOWN_A = pic(dots(3, 26, h=76, avoid=(130, 46, 28)) + moon(130, 46, 20, 4, 'ta', dark=NIGHT) + HOUSES, NIGHT)
TOWN_B = pic(dots(9, 26, h=76, avoid=(76, 42, 28)) + moon(76, 42, 20, 15, 'tb') + HOUSES, NIGHT)
SCOPE = pic(dots(5, 20, h=70) + '<path d="M0 118 h200 v22 h-200z" fill="#2B3A33"/><g stroke="#8A6234" stroke-width="5" stroke-linecap="round"><path d="M96 84 L76 124 M96 84 L118 124 M96 84 L98 126"/></g>'
            '<g transform="rotate(-32 96 78)"><rect x="42" y="70" width="86" height="15" rx="3" fill="#B9793C" stroke="#6E4319" stroke-width="2"/><rect x="126" y="67" width="20" height="21" rx="3" fill="#D9A55B" stroke="#6E4319" stroke-width="2"/><rect x="30" y="73" width="14" height="9" rx="2" fill="#6E4319"/><path d="M62 70v15M104 70v15" stroke="#6E4319" stroke-width="3"/></g>', NIGHT)
MOON_FULL = pic(moon(100, 70, 62, 15, 'f'), NIGHT)
# 표면 확대 그림(구덩이 많은 곳)
_BIG = [(40, 42, 24), (108, 30, 15), (150, 74, 30), (84, 96, 19), (30, 104, 13), (178, 24, 11), (118, 122, 12), (66, 16, 8), (188, 122, 13), (56, 74, 7), (112, 66, 8), (142, 18, 6), (8, 70, 9), (92, 50, 5), (134, 106, 5)]
MOON_NEAR = pic(''.join('<g><circle cx="%s" cy="%s" r="%s" fill="#AEADA8" stroke="#E9E7E0" stroke-width="%.1f"/><path d="M%.1f %.1f A%s %s 0 0 1 %.1f %.1f A%.1f %.1f 0 0 0 %.1f %.1f z" fill="#6F6F74"/></g>'
                        % (x, y, r, r * .16, x - r * .72, y + r * .62, r * .95, r * .95, x + r * .62, y - r * .72, r * 1.15, r * 1.15, x - r * .72, y + r * .62) for x, y, r in _BIG), '#C6C4BD')
# 밝은 곳과 어두운 곳의 경계
MOON_EDGE = pic('<path d="M0 0 H92 q18 20 4 42 q-16 20 6 44 q14 22 -4 54 H0z" fill="#7D818B"/><g fill="#8B8F98"><ellipse cx="38" cy="36" rx="26" ry="9"/><ellipse cx="54" cy="100" rx="30" ry="9"/></g><circle cx="30" cy="70" r="5" fill="#8F939C" stroke="#A9ACB3" stroke-width="1.5"/>'
                + ''.join('<circle cx="%s" cy="%s" r="%s" fill="#B9B7B0" stroke="#EFEDE6" stroke-width="2"/><path d="M%s %s a%s %s 0 0 1 %s -%s" stroke="#77777C" stroke-width="3" fill="none"/>' % (x, y, r, x - r + 2, y + 2, r - 2, r - 2, r, r - 1)
                          for x, y, r in [(130, 26, 13), (168, 52, 17), (136, 78, 10), (176, 104, 14), (134, 118, 12), (186, 18, 8)]), '#D3D1CA')


# ===== 행성 그림 =====
def planet(n, cx, cy, r, i='a', faint=False):
    """행성 하나. faint=True면 목성·천왕성·해왕성의 희미한 고리도 가늘게 그림"""
    c = {'수성': '#A7A9AC', '금성': '#E3BE62', '지구': '#2F78C8', '화성': '#C6603A', '목성': '#EADBC2', '토성': '#D9BE8C', '천왕성': '#8FD5D2', '해왕성': '#3566CF'}[n]
    k = r / 50.0; cid = 'pl%s%s' % (i, {'수성': 1, '금성': 2, '지구': 3, '화성': 4, '목성': 5, '토성': 6, '천왕성': 7, '해왕성': 8}[n])
    sf = {
        '수성': ''.join('<circle cx="%s" cy="%s" r="%s" fill="#8B8D91" stroke="#C9CACD" stroke-width="2"/>' % t for t in [(30, 34, 11), (66, 26, 7), (60, 62, 13), (30, 72, 8), (82, 52, 6), (48, 46, 5), (78, 78, 7)]),
        '금성': '<g fill="none" stroke-linecap="round"><path d="M4 30 q26 -12 50 0 t50 -6" stroke="#F4DC98" stroke-width="10"/><path d="M0 56 q30 12 56 -2 t50 4" stroke="#C99A3C" stroke-width="8"/><path d="M10 78 q24 -10 44 0 t44 -4" stroke="#F1D58A" stroke-width="8"/></g>',
        '지구': '<g fill="#5CA653"><path d="M16 20 q20 -14 34 -4 q4 12 -8 16 q-4 12 -16 10 q-14 -8 -10 -22z"/><path d="M40 52 q18 -4 20 10 q-4 18 -12 28 q-8 -8 -8 -20z"/><path d="M70 24 q20 0 28 18 q-2 18 -14 18 q-14 -8 -18 -20z"/></g><g fill="#B08A5A"><ellipse cx="82" cy="44" rx="8" ry="5"/></g><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M22 48 q14 -8 28 0 M58 72 q14 6 28 -2 M44 10 q12 -4 24 0"/></g>',
        '화성': '<g fill="#9E4527"><path d="M12 46 q22 -12 40 -2 q20 8 40 -4 q-4 18 -24 18 q-30 6 -56 -12z"/><ellipse cx="62" cy="74" rx="16" ry="6"/></g><ellipse cx="50" cy="5" rx="16" ry="6" fill="#F5E9DF"/>',
        '목성': '<g><rect y="16" width="100" height="9" fill="#B98A62"/><rect y="32" width="100" height="12" fill="#C99C74"/><rect y="56" width="100" height="13" fill="#B98A62"/><rect y="77" width="100" height="7" fill="#CBA27C"/><rect y="25" width="100" height="7" fill="#F8F0E2"/></g><ellipse cx="68" cy="63" rx="11" ry="6.5" fill="#C2583A"/>',
        '토성': '<g opacity=".7"><rect y="22" width="100" height="9" fill="#C6A56C"/><rect y="46" width="100" height="8" fill="#EAD6AC"/><rect y="68" width="100" height="10" fill="#C6A56C"/></g>',
        '천왕성': '<g opacity=".5"><rect y="28" width="100" height="6" fill="#B9E8E5"/><rect y="62" width="100" height="6" fill="#74BFC0"/></g>',
        '해왕성': '<ellipse cx="40" cy="58" rx="13" ry="7.5" fill="#1F3F94"/><g stroke="#8FB0F2" stroke-width="3.5" stroke-linecap="round"><path d="M50 30 h22 M24 74 h20"/></g>',
    }[n]
    g = '<g transform="translate(%.2f %.2f) scale(%.4f)">' % (cx - r, cy - r, k)
    ring_b = ring_f = ''
    if n == '토성':
        a = 'fill="none" stroke="#C9AE7C" stroke-width="13"'
        ring_b = '<g transform="rotate(-14 50 50)"><path d="M-32 50 A82 20 0 0 1 132 50" %s/></g>' % a
        ring_f = '<g transform="rotate(-14 50 50)"><path d="M-32 50 A82 20 0 0 0 132 50" %s/><path d="M-32 50 A82 20 0 0 0 132 50" fill="none" stroke="#8D774C" stroke-width="1.6"/></g>' % a
    elif faint and n in ('목성', '천왕성', '해왕성'):
        t = {'목성': 'rotate(-3 50 50)', '천왕성': 'rotate(-80 50 50)', '해왕성': 'rotate(-24 50 50)'}[n]
        a = 'fill="none" stroke="#B9C2D6" stroke-width="1.6" opacity=".75"'
        ring_b = '<g transform="%s"><path d="M-20 50 A70 9 0 0 1 120 50" %s/></g>' % (t, a)
        ring_f = '<g transform="%s"><path d="M-20 50 A70 9 0 0 0 120 50" %s/></g>' % (t, a)
    return (g + ring_b + '<clipPath id="%s"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#%s)"><rect width="100" height="100" fill="%s"/>%s<path d="M50 0 A50 50 0 0 1 50 100 A70 58 0 0 0 50 0z" fill="#000" opacity=".22"/></g>' % (cid, cid, c, sf)
            + ring_f + '</g>')


def _sun(x):
    return '<circle cx="%s" cy="70" r="46" fill="#F6A23A"/><circle cx="%s" cy="70" r="40" fill="#FFC24A"/>' % (x, x)


SOLAR = pic(dots(11, 40) + '<g fill="none" stroke="#5B6B93" stroke-width=".8">' + ''.join('<ellipse cx="-6" cy="70" rx="%s" ry="%s"/>' % (a, b) for a, b in [(54, 36), (65, 44), (76, 52), (92, 62), (124, 78), (150, 92), (174, 104), (196, 116)]) + '</g>'
            + _sun(-6) + planet('수성', 44.1, 83.5, 3, 's') + planet('금성', 52, 50, 5, 's') + planet('지구', 66, 91, 5.4, 's') + planet('화성', 83, 53, 4, 's')
            + ''.join('<circle cx="%.1f" cy="%.1f" r=".9" fill="#A89B86"/>' % (-6 + 107 * math.cos(math.radians(a)), 70 + 70 * math.sin(math.radians(a))) for a in range(-62, 64, 4))
            + planet('목성', 113, 90, 14, 's') + planet('토성', 134, 42, 10.5, 's') + planet('천왕성', 160, 97, 8, 's') + planet('해왕성', 182, 46, 7.6, 's')
            + '<path d="M91 15 L116 3 L93 19z" fill="#CFE3FF"/><circle cx="92" cy="17" r="2.2" fill="#fff"/>', '#0B1228')
_WD = [('일', '#E0506B'), ('월', '#5E6873'), ('화', '#C6603A'), ('수', '#2F78C8'), ('목', '#3E8E4E'), ('금', '#B98A2E'), ('토', '#8A6234')]
CAL = pic('<rect x="14" y="18" width="172" height="108" rx="6" fill="#fff" stroke="#5E6873" stroke-width="2"/><rect x="14" y="18" width="172" height="20" rx="6" fill="#33507E"/><g fill="#fff"><circle cx="50" cy="18" r="4"/><circle cx="150" cy="18" r="4"/></g>'
          + ''.join('<text x="%.1f" y="60" font-size="17" font-weight="bold" text-anchor="middle" fill="%s" font-family="sans-serif">%s</text>' % (28 + i * 24, c, n) for i, (n, c) in enumerate(_WD))
          + '<g fill="#C7CED6">' + ''.join('<rect x="%d" y="%d" width="13" height="8" rx="2"/>' % (22 + i * 24, y) for y in (74, 90, 106) for i in range(7)) + '</g>')
SIZES = [('목성', 27), ('토성', 21), ('천왕성', 14), ('해왕성', 12.6), ('지구', 7.6), ('금성', 6.8), ('화성', 5), ('수성', 3.6)]


def lineup():
    pos = [(38, 36), (112, 36), (176, 36), (220, 36), (42, 100), (96, 100), (146, 100), (192, 100)]
    return pic(dots(13, 30, 250, 130) + ''.join(planet(n, x, y, r * .98, 'l', True) for (n, r), (x, y) in zip(SIZES, pos))
               + ''.join('<text x="%s" y="%s" font-size="10" text-anchor="middle" fill="#fff" font-family="sans-serif">%s</text>' % (x, 76 if i < 4 else 123, n) for i, ((n, r), (x, y)) in enumerate(zip(SIZES, pos))), '#0B1228', 250, 130)


LINEUP = lineup()


def picon(n):  # 분류·결과표에 쓰는 행성 작은 그림
    return '<svg viewBox="0 0 120 100" style="width:clamp(70px,8vw,120px);height:auto"><rect width="120" height="100" rx="10" fill="#0B1228"/>%s</svg>' % planet(n, 60, 50, 26 if n == '토성' else 36, 'c')


# ===== 별 (적경 시, 적위 도) — 북쪽을 보고 선 모습. 시계 방향 각 = 적경 − 지금 위에 있는 적경, 북극에서 거리 = 90−적위 =====
DIP = [(11.062, 61.75), (11.031, 56.38), (11.897, 53.69), (12.257, 57.03), (12.900, 55.96), (13.399, 54.93), (13.792, 49.31)]  # 국자 끝 두 별(0,1)부터 손잡이 끝까지 7개
CAS = [(0.153, 59.15), (0.675, 56.54), (0.945, 60.72), (1.430, 60.24), (1.907, 63.67)]  # 5개
UMI = [(2.53, 89.26), (17.537, 86.59), (16.766, 82.04), (15.734, 77.79), (16.292, 75.76), (15.345, 71.83), (14.845, 74.16)]  # 북극성부터 7개


def sky(p, lst, s, cx, cy):
    a = math.radians((p[0] - lst) * 15); r = (90 - p[1]) * s
    return cx + r * math.sin(a), cy - r * math.cos(a)


def _ln(ps, idx, col, w=1.1, d=''):
    return ''.join('<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="%s"%s/>' % (*ps[a], *ps[b], col, w, (' stroke-dasharray="%s"' % d) if d else '') for a, b in idx)


def _st(ps, r=2, col='#fff'):
    return ''.join('<circle cx="%.1f" cy="%.1f" r="%s" fill="%s"/>' % (x, y, r, col) for x, y in ps)


L_DIP = [(0, 1), (1, 2), (2, 3), (3, 0), (3, 4), (4, 5), (5, 6)]
L_CAS = [(0, 1), (1, 2), (2, 3), (3, 4)]
L_UMI = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 3)]


def north(lst, lines=False, s=1.42, cx=100, cy=62, extra='', bg=NIGHT, ground=True):
    d, c, u = [[sky(p, lst, s, cx, cy) for p in g] for g in (DIP, CAS, UMI)]
    b = dots(21, 26)
    if lines: b += _ln(d, L_DIP, '#8FB8FF') + _ln(c, L_CAS, '#FFC98A') + _ln(u, L_UMI, '#A9E3B8', .8)
    b += _st(d, 2.1) + _st(c, 2.1) + _st(u[1:], 1.1) + _st(u[:1], 2.1)
    if ground: b += '<path d="M0 132 q50 -6 100 -2 t100 -3 V140 H0z" fill="#17241F"/>'
    return pic(b + extra, bg)


NORTH_PLAIN = north(5.5)   # 선 없는 북쪽 하늘
NIGHT_WALK = pic(dots(31, 44, h=92) + '<path d="M0 98 q50 -20 100 -6 t100 -8 V140 H0z" fill="#1A2A3E"/><path d="M0 116 q40 -4 100 0 t100 -2 V140 H0z" fill="#17345A"/><g><path d="M66 112 h68 l-10 14 h-48z" fill="#7A5230"/><path d="M100 110 V66" stroke="#8A6234" stroke-width="3"/><path d="M103 68 q28 16 0 38z" fill="#E9E0CB"/></g><g stroke="#3F6596" stroke-width="1.5"><path d="M20 128 h26 M150 130 h30"/></g>', NIGHT)


def howto(which):  # 북극성 찾기 그림 (가까이)
    if which == 'dip':
        lst, s, cx, cy = 5.5, 2.15, 40, 42
        d = [sky(p, lst, s, cx, cy) for p in DIP]; a, b = d[1], d[0]
        out = dots(41, 16, 160, 100) + _ln(d, L_DIP, '#8FB8FF', 1.4) + _st(d, 2.6)
    else:
        lst, s, cx, cy = 19.0, 2.15, 40, 48
        d = [sky(p, lst, s, cx, cy) for p in CAS]
        x1, y1 = d[1]; x2, y2 = d[0]; x3, y3 = d[3]; x4, y4 = d[4]
        den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4)
        t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den
        a = (x1 + t * (x2 - x1), y1 + t * (y2 - y1)); b = d[2]
        out = dots(43, 16, 160, 100) + _ln(d, L_CAS, '#FFC98A', 1.4) + '<path d="M%.1f %.1f L%.1f %.1f M%.1f %.1f L%.1f %.1f" stroke="#FFC98A" stroke-width="1" stroke-dasharray="2 2"/>' % (*d[1], *a, *d[3], *a) + _st(d, 2.6) + '<circle cx="%.1f" cy="%.1f" r="1.6" fill="none" stroke="#fff"/>' % a
    P = sky(UMI[0], lst, s, cx, cy)
    out += '<path d="M%.1f %.1f L%.1f %.1f" stroke="#FFE27A" stroke-width="1.8"/><path d="M%.1f %.1f L%.1f %.1f" stroke="#FFE27A" stroke-width="1.4" stroke-dasharray="4 3"/>' % (*a, *b, *b, *P)
    out += '<circle cx="%.1f" cy="%.1f" r="3" fill="#fff"/><circle cx="%.1f" cy="%.1f" r="7" fill="none" stroke="#E0506B" stroke-width="1.6"/>' % (*P, *P)
    f = lambda p, q, t, dy: '<text x="%.1f" y="%.1f" font-size="10" font-weight="bold" fill="#FFE27A" text-anchor="middle" font-family="sans-serif">%s</text>' % ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + dy, t)
    mid = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy); nx, ny = -dy / L * 9, dx / L * 9
    if ny > 0: nx, ny = -nx, -ny
    out += '<text x="%.1f" y="%.1f" font-size="10" font-weight="bold" fill="#FFE27A" text-anchor="middle" font-family="sans-serif">㉠</text>' % ((mid[0] + nx, mid[1] + ny + 3) if which == 'dip' else (a[0] + dx / L * -9, a[1] + 4)) + f(b, P, '㉡', -6)
    out += '<text x="%.1f" y="%.1f" font-size="9" fill="#fff" text-anchor="middle" font-family="sans-serif">북극성</text>' % (P[0], P[1] + 18)
    return pic(out, NIGHT, 160, 100)


FIND_DIP, FIND_CAS = howto('dip'), howto('cas')
_u = [sky(p, 0.5, 3.6, 80, 26) for p in UMI]
FIND_UMI = pic(dots(47, 16, 160, 100) + _ln(_u, L_UMI, '#A9E3B8', 1.4) + _st(_u, 2.6) + '<circle cx="%.1f" cy="%.1f" r="7" fill="none" stroke="#E0506B" stroke-width="1.6"/><text x="%.1f" y="%.1f" font-size="9" fill="#fff" font-family="sans-serif">북극성</text>' % (*_u[0], _u[0][0] + 11, _u[0][1] - 4), NIGHT, 160, 100)
STAR_I = '<rect width="120" height="100" rx="10" fill="#0F1A33"/>'
SUN_C = STAR_I + '<circle cx="60" cy="50" r="24" fill="#FFC24A"/><g stroke="#FFC24A" stroke-width="5" stroke-linecap="round"><path d="M60 8v10M60 82v10M18 50h10M92 50h10M30 20l7 7M83 73l7 7M90 20l-7 7M37 73l-7 7"/></g>'
POLE_C = STAR_I + '<circle cx="60" cy="50" r="5" fill="#fff"/><circle cx="24" cy="26" r="2" fill="#9FB3D8"/><circle cx="98" cy="74" r="2" fill="#9FB3D8"/>'


def _fit(g, lst):
    ps = [sky(p, lst, 1, 0, 0) for p in g]; xs = [p[0] for p in ps]; ys = [p[1] for p in ps]
    k = min(84 / (max(xs) - min(xs)), 64 / (max(ys) - min(ys)))
    ox, oy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    return [(60 + (x - ox) * k, 50 + (y - oy) * k) for x, y in ps]


DIP_C = STAR_I + _st(_fit(DIP, 0.5), 3.6)
DIP_L = STAR_I + _ln(_fit(DIP, 0.5), L_DIP, '#8FB8FF', 2) + _st(_fit(DIP, 0.5), 3.6)
CAS_L = STAR_I + _ln(_fit(CAS, 1.0), L_CAS, '#FFC98A', 2) + _st(_fit(CAS, 1.0), 3.6)
UMI_L = STAR_I + _ln(_fit(UMI, 0.5), L_UMI, '#A9E3B8', 2) + _st(_fit(UMI, 0.5), 3.2)


def pc(n):  # 분류 카드용 행성
    return '<rect width="120" height="100" rx="10" fill="#0F1A33"/>' + planet(n, 60, 50, 30, 'k')


# 4차시 구성원 카드 그림
COMET_C = STAR_I + '<path d="M84 34 L12 74 L20 84z" fill="#9FC6FF" opacity=".55"/><path d="M84 34 L8 62 L26 78z" fill="#DCEBFF" opacity=".5"/><circle cx="86" cy="34" r="9" fill="#fff"/>'
AST_C = STAR_I + '<path d="M34 48 q6 -24 30 -22 q28 2 28 22 q-4 24 -26 26 q-32 0 -32 -26z" fill="#9A8D7A" stroke="#C9BCA6" stroke-width="2"/><g fill="#7B6F5E"><circle cx="54" cy="44" r="6"/><circle cx="74" cy="56" r="5"/><circle cx="66" cy="36" r="3"/></g>'
SAT_C = STAR_I + planet('지구', 44, 54, 24, 'w') + moon(94, 34, 8, 15, 'w') + '<path d="M60 12 q44 2 48 40" stroke="#5B6B93" stroke-width="2" stroke-dasharray="4 4" fill="none"/>'
PLA_C = STAR_I + '<circle cx="12" cy="50" r="20" fill="#FFC24A"/><g fill="none" stroke="#5B6B93" stroke-width="2"><ellipse cx="12" cy="50" rx="46" ry="26"/><ellipse cx="12" cy="50" rx="84" ry="42"/></g>' + planet('지구', 56, 58, 9, 'v') + planet('목성', 90, 36, 14, 'v')

# 9~10차시 그림
SPEAKER = pic('<rect y="96" width="200" height="44" fill="#D9B98C"/><rect x="66" y="46" width="60" height="64" rx="16" fill="#4A5A78"/><ellipse cx="96" cy="48" rx="30" ry="9" fill="#6E80A3"/><g fill="#2E3A52"><circle cx="80" cy="74" r="3"/><circle cx="96" cy="74" r="3"/><circle cx="112" cy="74" r="3"/><circle cx="80" cy="88" r="3"/><circle cx="96" cy="88" r="3"/><circle cx="112" cy="88" r="3"/></g>'
              '<g fill="none" stroke="#2F74E0" stroke-width="4" stroke-linecap="round"><path d="M138 58 q10 18 0 36 M150 48 q18 28 0 56 M54 58 q-10 18 0 36 M42 48 q-18 28 0 56"/></g>', '#EAF1F8')
AUTOCAR = pic('<rect y="98" width="200" height="42" fill="#8A97A6"/><path d="M0 120 h200" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/><path d="M40 98 l12 -24 q4 -8 14 -8 h48 q10 0 16 10 l12 14 h14 q8 0 8 10 v8 h-124z" fill="#2F74E0" stroke="#1F4C94" stroke-width="2.5"/><g fill="#CFE6F7"><path d="M60 88 l8 -14 h22 v14z"/><path d="M96 74 h18 l12 14 h-30z"/></g><g fill="#2E3440"><circle cx="66" cy="110" r="11"/><circle cx="138" cy="110" r="11"/></g>'
              '<rect x="88" y="56" width="16" height="9" rx="3" fill="#E8961E"/><g fill="none" stroke="#E8961E" stroke-width="3" stroke-linecap="round"><path d="M112 54 q8 -8 6 -18 M124 58 q14 -14 10 -30 M80 54 q-8 -8 -6 -18"/></g>', '#EAF1F8')
SORTPIC = pic('<rect x="18" y="16" width="164" height="104" rx="8" fill="#2E3440"/><rect x="25" y="23" width="150" height="90" fill="#fff"/><rect x="86" y="120" width="28" height="10" fill="#5E6873"/><rect x="34" y="34" width="56" height="50" rx="4" fill="#CFE6F7"/><path d="M40 76 l12 -20 l10 12 l8 -8 l14 16z" fill="#5CA653"/><circle cx="76" cy="46" r="6" fill="#FFC24A"/>'
              '<g fill="#E4E8EE"><rect x="104" y="40" width="60" height="9" rx="4"/><rect x="104" y="58" width="60" height="9" rx="4"/><rect x="104" y="76" width="60" height="9" rx="4"/></g><g fill="#2F74E0"><rect x="104" y="40" width="48" height="9" rx="4"/><rect x="104" y="58" width="12" height="9" rx="4"/><rect x="104" y="76" width="6" height="9" rx="4"/></g>', '#EAF1F8')

# ===== 표 정의 =====
# 줄이 많은 표(행성 8줄·달 6줄 등)를 크롬북 한 화면에 넣으려고 줄 높이를 줄이는 작은 스타일.
# 표의 첫 줄 이름표(rows[0].svg)에 넣어 그 표가 보일 때만 적용됨 — 공용 엔진·css는 그대로.
def tight(h):
    return ('<style>#body table.gt td,#body table.gt th{padding-top:1px;padding-bottom:1px}#body .rsv{display:contents}#body table.cmp td,#body table.cmp th{padding:0 6px;line-height:1.3}'
            '@media (orientation:landscape){#body button.gc{min-height:%dpx;padding-top:0;padding-bottom:0;line-height:1.25}#body input.gn{padding-top:0;padding-bottom:0;height:%dpx}}'
            '@media (orientation:landscape){#body table.sum .bar{display:none}#body table.sum td .nlist{display:inline-flex;margin-right:8px;vertical-align:middle}#body table.sum td{line-height:1.15}#body table.sum td .cnt{display:inline-block;line-height:1.18}}</style>' % (h, h))


# 휴대폰(세로)에서 열이 넷인 표가 옆으로 잘리지 않게 글자와 칸 여백을 줄임
NARROW = '<style>@media (max-width:600px){#body table.gt{font-size:12px}#body table.gt th,#body table.gt td{padding:3px 2px!important;font-size:12px}#body table.gt th .rh,#body table.gt th .rh span{font-size:11.5px;min-width:0}#body table.gt button.gc{font-size:12px;padding:4px 2px;min-width:0}#body table.gt input.gn{min-width:0;width:44px}#body table.sum .cnt,#body table.sum .cnt b{font-size:11px;white-space:normal}}</style>'

MOON_GRID = {
    'corner': '달을 설명한 말',
    'rows': [{'n': '달은 둥근 공 모양이에요'}, {'n': '표면에 구덩이가 있어요'}, {'n': '표면의 밝기가 모두 같아요'}, {'n': '어두운 곳에는 물이 있어요'}],
    'cols': [{'n': '달의 모습과 맞나요?', 'o': '맞아요', 'x': '아니에요', 'ev': ''},
             {'n': '근거로 찾은 자료', 'type': 'num', 'unit': '개', 'ev': '근거로 찾은 자료'}],
}
PHASE_GRID = {
    'corner': '관찰한 때',
    'rows': [{'n': '음력 3일~4일 무렵', 'svg': tight(38)}, {'n': '음력 7일~8일 무렵'}, {'n': '음력 15일 무렵'}, {'n': '음력 22일~23일 무렵'}, {'n': '음력 27일~28일 무렵'}, {'n': '약 30일 뒤'}],
    'cols': [{'n': '밝게 보이는 부분', 'opts': ['둥근 모양', '왼쪽 반달', '오른쪽 반달', '왼쪽 가늘게', '오른쪽 가늘게'], 'ev': ''},
             {'n': '밤하늘에서 직접 본 친구', 'type': 'num', 'unit': '명', 'ev': '직접 본 친구'}],
}
PLANETS = ['수성', '금성', '지구', '화성', '목성', '토성', '천왕성', '해왕성']
PLANET_GRID = {
    'corner': '행성',
    'rows': [dict({'n': n}, **({'svg': tight(31)} if n == '수성' else {})) for n in PLANETS],
    'cols': [{'n': '표면 상태는?', 'opts': ['단단한 땅', '기체'], 'ev': '표면이'},
             {'n': '고리가 있나요?', 'o': '있어요', 'x': '없어요', 'ev': '고리가'}],
}
MODEL_GRID = {
    'corner': '행성 모형',
    'rows': [{'n': '목성', 'svg': tight(40)}, {'n': '토성'}, {'n': '지구'}, {'n': '화성'}, {'n': '수성'}],
    'cols': [{'n': '어떤 재료로 만들까요?', 'opts': ['둥근 풍선', '탁구공', '수지 점토', '다른 재료'], 'ev': '재료는'},
             {'n': '모형의 지름', 'type': 'num', 'unit': 'cm', 'ev': '지름'}],
    'pl': '계획', 'rl': '만든 결과',
}
SKY_GRID = {
    'corner': '북쪽 하늘',
    'rows': [{'n': '북극성', 'svg': NARROW}, {'n': '북두칠성'}, {'n': '카시오페이아자리'}],
    'cols': [{'n': '시각을 바꾸면 보이는 자리는?', 'opts': ['거의 그대로예요', '바뀌어요'], 'ev': '보이는 자리가'},
             {'n': '늘 북쪽 하늘에 있나요?', 'o': '늘 있어요', 'x': '없을 때도 있어요', 'ev': '북쪽 하늘에'},
             {'n': '이어진 별의 수', 'type': 'num', 'unit': '개', 'ev': '별이'}],
}
FIVE_GRID = {
    'corner': '이용한 것',
    'rows': [{'n': '북두칠성', 'svg': NARROW}, {'n': '카시오페이아자리'}],
    'cols': [{'n': '㉠의 길이', 'type': 'num', 'unit': 'mm', 'ev': '㉠'},
             {'n': '㉡의 길이(북극성까지)', 'type': 'num', 'unit': 'mm', 'ev': '㉡'},
             {'n': '㉡은 ㉠의 약 몇 배?', 'type': 'num', 'unit': '배', 'ev': '약'}],
}
GUESS_GRID = {
    'corner': '우리 모둠 그림',
    'rows': [{'n': '①번 그림'}, {'n': '②번 그림'}, {'n': '③번 그림'}, {'n': '④번 그림'}],
    'cols': [{'n': '모둠원은?', 'o': '맞혀요', 'x': '못 맞혀요', 'ev': '모둠원이'},
             {'n': '인공지능은?', 'o': '맞혀요', 'x': '못 맞혀요', 'ev': '인공지능이'},
             {'n': '인공지능이 가장 높게 답한 값', 'type': 'num', 'unit': '%', 'ev': '답한 값'}],
}

LESSONS = [
# =====================================================================================
{
 'file': 'u1-l2.html', 'lessonKey': 'sci42-u1-l2', 'short': '2차시', 'soop': 'S',
 'title': '🌕 달의 생김새가 궁금해!',
 'sub': '4학년 2학기 과학 1단원 · 2차시 · 「과학」 18~19쪽 · 「실험관찰」 6쪽',
 'goal': '달의 모양과 표면을 관찰하고, 그 특징을 설명해 봅시다.',
 'grids': {'moon': MOON_GRID},
 'groups': 6,
 'photos': {
   'town': {'svg': TOWN_MOON, 'name': '마을 위에 뜬 달'},
   'scope': {'svg': SCOPE, 'name': '망원경'},
   'full': {'svg': MOON_FULL, 'name': '달 전체'},
   'near': {'svg': MOON_NEAR, 'name': '달 표면 ㉮'},
   'edge': {'svg': MOON_EDGE, 'name': '달 표면 ㉯'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>탐구 질문</b>: “달을 가까이에서 자세히 보면 어떤 모습일까?” 갈릴레이가 놀란 까닭(지도서 115쪽 도입)을 궁금해하며 시작합니다.</li>'
   '<li><b>예상 → 관찰 → 우리 반 자료판</b>: 달을 설명한 말 네 가지가 맞는지 먼저 예상하고, 관찰한 뒤 판정과 ‘근거로 찾은 자료 수’를 모읍니다. 네 가지 말과 자료 수 세기는 이 자료에서 더한 것입니다.</li>'
   '<li><b>조사 방법을 아이들이 고릅니다</b>(지도서 115쪽 지도 길잡이 2: 방법을 학생 스스로 찾게 하기).</li>'
   '<li>관찰한 달을 「실험관찰」 6쪽에 그림으로 나타내고(교과서 활동), 달과 지구를 견줍니다(「과학」 19쪽 생각이).</li>'
   '<li>흐름(40분): 보기-생각하기 3분 → 예상 3분 → 조사 설계 3분 → 그림 관찰 4분 → 관찰하고 그리기 11분 → 자료판 4분 → 예상과 결과 비교 2분 → 근거로 결론 4분 → 달과 지구 견주기 3분 → 개념 확인 3분 (지도서: 도입 3분·전개 30분·정리 7분, 115쪽)</li>'
   '<li>「과학」 18~19쪽 · 「실험관찰」 6쪽 · 지도서 114~121쪽</li></ul>'
   '<h3>학습 목표 (지도서 114쪽)</h3><ul><li>달의 모양과 표면을 관찰하고 특징을 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 114쪽)</h3><ul><li>모둠별: 스마트 기기</li><li>개인별: 참고 도서, 그림 도구</li><li>달과 관련된 참고 도서를 모둠별로 미리 준비하게 할 수 있습니다.</li></ul>'
   '<h3>지도상의 유의점 (지도서 114쪽)</h3><ul><li>검색할 낱말과 범위를 미리 정해 둡니다(교과서 검색어: 달의 모양, 달의 표면).</li><li>달의 색깔은 노란색이나 붉은색 등으로도 보일 수 있으니 여러 의견을 존중합니다.</li><li>이 차시는 모양과 표면 관찰에 집중합니다. 여러 날 동안 보이는 모양은 다음 차시에 다룹니다(116쪽).</li><li>스마트 기기로 탐구 활동 밖의 것을 하지 않도록 미리 안내합니다.</li></ul>'
   '<h3>차시 평가 (지도서 117쪽)</h3><ul><li>평가 방법: 관찰 평가, 서술·논술 평가</li><li>지식·이해 — 상: 모양과 표면의 특징을 설명함 / 중: 한 가지만 설명함 / 하: 설명하기 어려워함</li><li>과정·기능 — 상: 관찰하고 특징을 글과 그림으로 잘 표현함 / 중: 관찰했으나 표현하기 어려워함 / 하: 관찰하고 표현하는 데 어려움을 겪음</li><li>가치·태도 — 상: 즐겁게 참여하고 밤하늘 관찰에 흥미를 가짐 / 중: 즐겁게 참여함 / 하: 관찰하기 어려워함</li></ul>'
   '<h3>그림 안내</h3><p>달 그림은 모두 직접 그린 그림입니다. 실제 사진은 스마트 기기나 참고 도서로 꼭 함께 보게 해 주세요.</p>'
   '<h3>성취기준</h3><p>' + STD['01'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '그림 보기', 'min': 3, 'hd': '갈릴레이는 달을 보고 왜 놀랐을까요?',
   'ask': '갈릴레이는 망원경을 만들어 달을 관찰했어요. 그림을 보고 세 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'town', 'cap': '그림 ①', 'sub': '맨눈으로 본 달'}, {'p': 'scope', 'cap': '그림 ②', 'sub': '옛날 망원경'}],
   'f': ['달에서 ~이 보여요.', '갈릴레이는 ~을 보고 놀랐을 것 같아요.', '달을 가까이에서 보면 ~할까?'],
   'note': ('<h3>발문 (지도서 115쪽 도입)</h3><ul><li>갈릴레이가 누구일까요?</li><li>갈릴레이가 망원경으로 달을 보고 놀란 까닭은 무엇일까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>망원경을 만들어 달을 관찰한 과학자입니다.</li><li>달이 울퉁불퉁해서, 달의 모습이 지구와 달라서 놀랐을 것 같습니다.</li></ul>'
            '<h3>지도 길잡이</h3><p>달을 직접 보았거나 영상으로 본 경험을 이야기하게 합니다(115쪽). 놀란 까닭의 답은 여기서 알려 주지 말고 결론 뒤에 다시 물어 주세요. 옛날에는 달이 매끈하고 완전한 공 모양이라고 알려져 있었습니다(118쪽 과학자 이야기).</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'moon', 'hd': '달을 설명한 말, 맞을까요?',
   'ask': '달을 자세히 보기 전에 예상해요. 칸을 눌러 고르고, 그렇게 예상한 까닭도 붙여요.',
   'ph': '~일 것 같아요. 왜냐하면 ~',
   'tip': '예상은 틀려도 괜찮아요. 관찰을 시작하면 예상을 바꾸지 않아요.',
   'note': ('<h3>발문 (이 자료에서 더함)</h3><ul><li>네 가지 말 가운데 맞을 것 같은 것은 무엇인가요? 왜 그렇게 생각하나요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>달의 어두운 곳에는 바다처럼 물이 있을 것 같습니다.</li><li>달은 밝으니까 표면이 매끈할 것 같습니다.</li></ul>'
            '<h3>근거</h3><p>‘어두운 곳에는 물이 있어요’는 갈릴레이도 가졌던 생각입니다(지도서 118쪽). 채점하지 않습니다.</p>')},
  {'k': 'design', 't': '조사 설계', 'min': 3, 'hd': '달의 모습을 어떻게 알아볼까요?',
   'ask': '알맞은 카드를 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 살펴볼까요? (여러 개 골라요)',
      'items': [
        {'x': '달의 전체 모양', 'ok': True, 'w': '오늘 관찰할 것은 달의 모양과 표면이에요. (「과학」 18쪽)'},
        {'x': '달 표면의 울퉁불퉁한 정도와 밝기', 'ok': True, 'w': '확대한 모습도 보면 표면의 특징을 찾을 수 있어요. (지도서 121쪽)'},
        {'x': '지구에서 달까지의 거리', 'ok': None, 'w': '궁금할 수 있지만 오늘은 겉모습을 관찰해요. 질문 판에 올려 두어요.'},
      ]},
     {'q': '② 어떻게 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '‘달의 표면’처럼 알맞은 낱말로 검색하기', 'ok': True, 'w': '검색어를 정하면 필요한 자료를 쉽게 찾아요. (「과학」 18쪽)'},
        {'x': '달에 관한 책 찾아보기', 'ok': True, 'w': '참고 도서에서도 달의 모습을 볼 수 있어요. (지도서 115쪽)'},
        {'x': '찾은 자료의 출처 적기', 'ok': True, 'w': '인터넷으로 검색한 자료는 출처를 꼭 기록해요. (「과학」 18쪽)'},
        {'x': '밤에 혼자 나가서 달 보기', 'ok': False, 'w': '달을 직접 볼 때는 꼭 보호자와 함께, 너무 늦지 않은 시간에 봐요. (지도서 115쪽)'},
      ]},
   ],
   'note': ('<h3>발문 (지도서 115쪽)</h3><ul><li>달의 모양과 표면은 어떻게 알 수 있을까요?</li><li>달을 직접 관찰할 때 주의할 점을 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>인터넷 검색, 참고 도서 찾기, 밤에 직접 관찰하기</li><li>보호자와 함께, 너무 늦지 않은 시간에, 주변이 탁 트인 곳에서 관찰합니다.</li></ul>'
            '<h3>안전 (지도서 115쪽)</h3><p>달을 직접 볼 때는 보호자와 함께, 공원처럼 차가 다니지 않는 안전한 곳에서 보게 합니다.</p>')},
  {'k': 'cards', 't': '달 그림 관찰', 'routine': '그림 자료 관찰하기', 'min': 4, 'hd': '전체를 보고, 점점 가까이 들여다봐요',
   'ask': '그림을 누르면 크게 보여요. 전체 모습부터 표면까지 차례로 살펴봐요.',
   'cards': [
     {'p': 'full', 't': '달 전체', 'd': '어떤 모양인가요? 밝기는 어떤가요?', 's': '직접 그린 그림'},
     {'p': 'near', 't': '표면 ㉮ 가까이', 'd': '무엇이 있나요? 크기는 어떤가요?', 's': '직접 그린 그림'},
     {'p': 'edge', 't': '표면 ㉯ 가까이', 'd': '왼쪽과 오른쪽은 무엇이 다른가요?', 's': '직접 그린 그림'},
   ],
   'qs': ['실제 달 사진에서도 같은 것을 찾을 수 있을까요?'],
   'note': ('<h3>지도서 근거</h3><p>달은 전체 모습에서 표면의 모습 순서로 관찰하면서 특징을 찾게 합니다(지도서 121쪽 유의점). 특징을 먼저 말해 주지 말고 물음에 답하게 해 주세요.</p>'
            '<h3>예상 반응 (지도서 119쪽)</h3><ul><li>둥근 공 모양입니다, 구슬 모양입니다.</li><li>짙은 회색과 밝은 회색이 있습니다. 크고 작은 둥근 구덩이가 있습니다. 매끈한 곳과 울퉁불퉁한 곳이 있습니다.</li></ul>'
            '<h3>스마트 기기가 없을 때</h3><p>「과학」 19쪽 그림(펼쳐 보는 그림)과 이 화면으로 관찰할 수 있습니다(지도서 115쪽).</p>')},
  {'k': 'lab', 't': '관찰하고 그리기', 'routine': '관찰하고 그림으로 나타내기', 'min': 11, 'hd': '실제 달의 모습을 찾아 관찰하고 그려요',
   'ask': '스마트 기기나 책에서 달의 모습을 찾아요. 찾은 것을 표에 쓰고 「실험관찰」 6쪽에 그려요.',
   'list': ['① ‘달의 모양’, ‘달의 표면’을 검색하거나 책에서 찾아요.', '② 전체 모양을 관찰해 써요.', '③ 확대한 표면을 관찰해 써요.', '④ 자료마다 출처를 적어요.', '⑤ 모양과 표면이 드러나게 그림으로 그려요.'],
   'safe': ['스마트 기기로는 달에 관한 것만 찾아요.', '밤에 직접 볼 때는 보호자와 함께 봐요.'],
   'table': {'corner': '관찰한 것', 'cols': ['내가 찾은 것'], 'rows': ['달의 모양', '달의 표면 1', '달의 표면 2', '자료의 출처'], 'ph': ['관찰한 대로 써요'], 'note': '「실험관찰」 6쪽에도 써요.'},
   'note': ('<h3>교과서 활동 (「과학」 18쪽 조사해요)</h3><ol><li>스마트 기기로 달의 모양과 표면을 관찰합니다.</li><li>관찰한 달의 모양과 표면을 그림으로 나타냅니다.</li></ol>'
            '<h3>예시 (「실험관찰」 6쪽 · 지도서 119쪽)</h3><ul><li>모양: 둥글다. / 표면: 밝게 보이는 곳과 어둡게 보이는 곳이 있다. 울퉁불퉁하다. 크고 작은 구덩이가 많다.</li></ul>'
            '<h3>지도 길잡이</h3><ul><li>올바른 정보인지 확인하고 출처를 밝히게 합니다(115쪽). 표면의 특징이 드러나게 그리도록 안내합니다(119쪽).</li><li>미국항공우주국 누리집에서 달을 돌려 보며 관찰할 수 있습니다(118쪽 디지털 활용).</li></ul>')},
  {'k': 'board', 't': '자료판', 'min': 4, 'g': 'moon', 'hd': '모둠이 관찰한 결과를 모아요',
   'ask': '모둠 단추를 누르고 결과를 넣어요. 근거가 된 자료(사진·그림·책)가 몇 개인지도 세어 써요.',
   'note': ('<h3>반 전체를 본 뒤 발문</h3><ul><li>모든 모둠이 같게 판정한 말은 무엇인가요?</li><li>근거로 찾은 자료가 가장 적은 말은 무엇인가요? 더 찾아볼까요?</li></ul>'
            '<h3>맞는 판정 (지도서 116·121쪽)</h3><p>둥근 공 모양 — 맞아요 / 구덩이가 있음 — 맞아요 / 밝기가 모두 같음 — 아니에요(밝은 곳과 어두운 곳이 있음) / 어두운 곳에 물 — 아니에요(달의 바다에는 물이 없음).</p>'
            '<h3>자료 수 세기 (이 자료에서 더함)</h3><p>자료 한 개만 믿지 않고 여러 자료에서 확인하는 습관을 기르려는 것입니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 2, 'g': 'moon', 'hd': '예상과 관찰 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~인 줄 알았는데 ~였어요.', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>예상과 가장 달랐던 말은 무엇인가요?</li><li>갈릴레이가 놀란 까닭을 이제 어떻게 설명할 수 있을까요?</li></ul>'
            '<h3>지도 길잡이</h3><p>갈릴레이는 어둡게 보이는 곳에 물이 있다고 생각해 달의 바다라고 불렀습니다(지도서 118쪽). 예상이 달랐던 것은 자연스러운 일임을 이야기해 주세요.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'moon', 'hd': '달의 모양과 표면의 특징을 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 달의 특징을 써요. 다 쓰면 교과서 문장과 견줘요.',
   'f1': '우리 반 관찰을 보니', 'f2': '그래서 달은', 'ph': '달의 모양은 ~이고, 표면은 ~해요.',
   'src': '「과학」 19쪽',
   'book': '달은 지구처럼 둥근 공 모양입니다. 달의 표면은 크고 작은 충돌 구덩이가 많아 울퉁불퉁합니다. 달 표면에는 밝게 보이는 곳과 어둡게 보이는 곳이 있습니다. 달의 표면에서 어둡게 보이는 곳을 달의 바다라고 합니다.',
   'note': ('<h3>발문 (지도서 116·121쪽)</h3><ul><li>달의 모양과 표면의 특징을 설명해 볼까요?</li><li>달의 표면에서 어둡게 보이는 곳을 무엇이라고 하나요? 달의 바다에는 물이 있나요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>달은 둥근 공 모양이고 표면에 크고 작은 충돌 구덩이가 많습니다.</li><li>달의 바다라고 합니다. 물은 없습니다.</li></ul>'
            '<h3>한눈에</h3><p>달의 표면에서 어둡게 보이는 곳을 달의 (바다)라고 합니다. (「과학」 19쪽)</p>'
            '<h3>진행 팁</h3><p>‘충돌 구덩이’와 ‘달의 바다’라는 말은 여기서 처음 알려 줍니다. 구덩이가 생기는 과정이나 바다가 어두운 까닭(암석)은 교사용 보충 자료라 다루지 않습니다.</p>')},
  {'k': 'venn', 't': '달과 지구 견주기', 'min': 3, 'hd': '달과 지구는 어떤 점이 비슷하고 다를까요?',
   'ask': '달에만 있는 것, 지구에만 있는 것, 같은 점을 써서 붙여요.',
   'a': '달', 'b': '지구', 'fa': '달에는 ~이 많아요.', 'fs': '달과 지구는 모두 ~', 'fb': '지구에는 ~이 있어요.',
   'note': ('<h3>교과서 생각이 (「과학」 19쪽)</h3><p>달의 모양과 표면은 지구와 비교했을 때 어떤 점이 비슷하거나 다른지 이야기해 봅시다.</p>'
            '<h3>예상 반응 (지도서 116쪽)</h3><ul><li>같은 점: 둘 다 둥근 공 모양입니다.</li><li>다른 점: 지구에는 물이 있지만 달에는 없습니다. 달에는 충돌 구덩이가 많지만 지구에는 많지 않습니다. 달의 바다는 검은색이지만 지구의 바다는 파란색입니다.</li></ul>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '달에 대한 설명으로 옳지 않은 것은?', 'o': ['달은 네모 모양이다.', '달의 표면에는 충돌 구덩이가 있다.', '달의 표면에는 밝게 보이는 곳과 어둡게 보이는 곳이 있다.'], 'a': 0, 'w': '달은 둥근 공 모양이에요. (지도서 116쪽 형성 평가 1)'},
     {'q': '달의 바다는 어떤 곳인가요?', 'o': ['표면에서 어둡게 보이는 곳', '물이 가득 찬 곳', '표면에서 가장 밝은 곳'], 'a': 0, 'w': '달의 바다에는 물이 없어요. 어둡게 보이는 곳을 부르는 이름이에요. (「과학」 19쪽)'},
     {'q': '달의 표면이 울퉁불퉁한 까닭은?', 'o': ['크고 작은 충돌 구덩이가 많아서', '나무와 풀이 많아서', '바닷물이 출렁거려서'], 'a': 0, 'w': '달의 표면에는 크고 작은 충돌 구덩이가 많아요. (「과학」 19쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번은 형성 평가 1(116쪽)을 고르기 문제로 바꾼 것이고, 2·3번은 「과학」 19쪽 본문입니다.</p>'
            '<h3>형성 평가 2 서술형 (지도서 116쪽)</h3><p>달의 특징 두 가지 쓰기. 예: 둥글다, 어둡게 보이는 곳이 있다, 울퉁불퉁한 곳이 있다. 상: 두 가지 / 중: 한 가지 / 하: 쓰지 못함.</p>'
            '<h3>차시 예고</h3><p>다음 시간은 여러 날 동안 보이는 달의 모양입니다. 달 관찰 과제(음력 3일~4일 무렵 시작)를 함께 안내해 주세요.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u1-l3.html', 'lessonKey': 'sci42-u1-l3', 'short': '3차시', 'soop': 'O1',
 'title': '🌙 달의 모양을 여러 날 동안 관찰해 볼까?',
 'sub': '4학년 2학기 과학 1단원 · 3차시(오늘 준비 + 여러 날 뒤 정리) · 「과학」 20~21쪽 · 「실험관찰」 7쪽',
 'goal': '여러 날 동안 보이는 달의 모양을 관찰하고, 어떻게 바뀌는지 설명해 봅시다.',
 'grids': {'phase': PHASE_GRID},
 'groups': 6,
 'photos': {
   'ta': {'svg': TOWN_A, 'name': '어느 날 저녁의 달'}, 'tb': {'svg': TOWN_B, 'name': '다른 날 저녁의 달'},
 },
 'notes0': ('<h3>이 차시는 이렇게 나누어 해요 (이 자료의 제안)</h3><ul>'
   '<li><b>① 오늘 준비(16분, 음력 3일이 되기 전)</b>: 그림 보기 3분 → 예상 4분 → 관찰 계획 4분 → 관찰 준비 5분</li>'
   '<li><b>② 여러 날 밤에 관찰(집에서, 약 30일)</b>: 음력 3일~4일 무렵부터 3일~4일 간격으로, 저녁 7시 무렵에 보호자와 함께. 약 30일 뒤에 한 번 더 봅니다.</li>'
   '<li><b>③ 관찰이 끝난 뒤(24분)</b>: 자료판에 모으기 6분 → 예상과 결과 비교 3분 → 달의 이름 5분 → 근거로 결론 5분 → 개념 확인 3분 → 생각 나누기 2분 (모두 40분)</li>'
   '<li>한 달을 기다리기 어려우면 ①에 이어 바로 천체 관측 프로그램으로 관찰하고 ③을 할 수 있습니다(지도서 125쪽 같은 주제 다른 탐구). 그때도 실제 밤하늘 관찰은 과제로 이어 가 주세요.</li></ul>'
   '<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>탐구 질문</b>: “여러 날 동안 보면 달의 모양은 어떻게 바뀔까? 약 30일 뒤에는 어떤 모양일까?”</li>'
   '<li>언제·어디서·어떻게 볼지 계획을 세우고, 달의 모양 관찰 보고서(「실험관찰」 71쪽)에 그립니다. 밝게 보이는 부분을 연필로 칠합니다(지도서 127쪽).</li>'
   '<li>우리 반 자료판에 때마다 본 모양과 ‘밤하늘에서 직접 본 친구 수’를 모읍니다. 직접 본 친구 수는 이 자료에서 더한 것입니다.</li>'
   '<li>「과학」 20~21쪽 · 「실험관찰」 7쪽(보고서 71쪽) · 지도서 122~129쪽</li></ul>'
   '<h3>학습 목표 (지도서 122쪽)</h3><ul><li>여러 날 동안 보이는 달의 모양을 관찰하고 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 122쪽)</h3><ul><li>모둠별: 스마트 기기(천체 관측 프로그램)</li><li>개인별: 달의 모양 관찰 보고서(「실험관찰」 71쪽)</li><li>음력이 함께 적힌 달력(이 자료에서 더함)</li></ul>'
   '<h3>지도상의 유의점 (지도서 122~123쪽)</h3><ul><li>단원을 시작하기 전에 관찰 시기와 방법을 안내하고 과제로 냅니다.</li>'
   '<li>저녁 7시 무렵에는 초승달, 상현달, 보름달 등을 볼 수 있습니다. 하현달과 그믐달은 늦은 밤이나 새벽에 보이므로 천체 관측 프로그램이나 참고 도서로 관찰하게 합니다. <b>늦은 밤에 나가 보게 하지 않습니다.</b></li>'
   '<li>흐린 날처럼 직접 보지 못한 날은 천체 관측 프로그램에서 그 날짜의 달을 봅니다. 사용법은 수업 전에 미리 지도합니다.</li>'
   '<li>안전: 보호자와 함께, 너무 늦지 않은 시간에, 공원처럼 차가 다니지 않고 주변이 탁 트인 곳에서 봅니다.</li>'
   '<li>달의 모양이 바뀌는 원인은 다루지 않습니다(106쪽).</li></ul>'
   '<h3>차시 평가 (지도서 125쪽)</h3><ul><li>평가 방법: 관찰 평가, 실험·실습 평가 (수행 평가 활동지 128쪽)</li><li>지식·이해 — 상: 모양 변화와 그것이 되풀이됨을 설명함 / 중: 모양 변화를 설명함 / 하: 설명하기 어려워함</li><li>과정·기능 — 상: 여러 날 관찰해 되풀이됨을 확인함 / 중: 여러 날 관찰함 / 하: 관찰하는 데 어려움을 겪음</li><li>가치·태도 — 상: 흥미를 갖고 참여함 / 중: 참여함 / 하: 소극적으로 참여함</li></ul>'
   '<h3>성취기준</h3><p>' + STD['01'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '그림 보기', 'min': 3, 'hd': '달의 모양은 언제나 똑같을까요?',
   'ask': '오늘 준비 ① 같은 곳에서 다른 날 저녁에 본 달이에요. 세 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'ta', 'cap': '그림 ①', 'sub': '어느 날 저녁의 달'}, {'p': 'tb', 'cap': '그림 ②', 'sub': '다른 날 저녁의 달'}],
   'f': ['달의 밝은 부분이 ~해요.', '달의 모양은 ~인 것 같아요.', '며칠이 지나면 ~할까?'],
   'note': ('<h3>발문 (지도서 123쪽 도입)</h3><ul><li>달을 그릴 때 어떤 모양으로 그리나요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>동그랗게 그립니다. 반원 모양이나 바나나 모양으로 그립니다.</li></ul>'
            '<h3>지도 길잡이</h3><p>여러 날 동안 보이는 달의 변화와 관련된 경험을 이야기하게 합니다(123쪽). 달의 이름은 아직 말하지 않아도 됩니다. 그림은 직접 그린 것으로, 하늘에서의 높이나 위치는 나타내지 않았습니다.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 4, 'g': 'phase', 'hd': '날마다 달의 어느 부분이 밝게 보일까요?',
   'ask': '오늘 준비 ② 칸을 눌러 밝게 보이는 부분을 예상해요. 까닭도 붙여요. 직접 본 친구 수는 나중에 써요.',
   'ph': '음력 ~일에는 ~일 것 같아요. 왜냐하면 ~',
   'tip': '음력은 달의 모양을 기준으로 만든 달력이에요.',
   'note': ('<h3>발문 (이 자료에서 더함)</h3><ul><li>음력 3일부터 27일까지 달의 밝은 부분은 어떻게 바뀔까요? 약 30일 뒤에는 어떤 모양일까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>점점 커질 것 같습니다. 추석(음력 15일)에는 둥근 달을 본 적이 있습니다.</li></ul>'
            '<h3>진행 팁</h3><p>채점하지 않습니다. ‘음력’은 「과학」 21쪽 말풍선의 뜻만 알려 줍니다. 이 기기에 예상이 남으므로 약 30일 뒤에도 같은 기기로 열어 주세요. 다른 기기를 쓰게 되면 예상 표를 찍어 두면 좋습니다.</p>')},
  {'k': 'design', 't': '관찰 계획', 'min': 4, 'hd': '달을 어떻게 관찰할까요?',
   'ask': '오늘 준비 ③ 알맞은 카드를 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 모양이 바뀌는 것을 잘 알아보려면? (여러 개 골라요)',
      'items': [
        {'x': '3일~4일 간격으로 여러 번 보기', 'ok': True, 'w': '날마다 보는 것보다 모양의 차이를 쉽게 알 수 있어요. (지도서 123쪽)'},
        {'x': '저녁 7시 무렵에 보기', 'ok': True, 'w': '음력 3일~15일에는 저녁에 달을 볼 수 있어요. (「과학」 20쪽)'},
        {'x': '약 30일 뒤에 한 번 더 보기', 'ok': True, 'w': '처음 본 달과 견주어 볼 수 있어요. (「과학」 20쪽)'},
        {'x': '딱 하루만 보기', 'ok': False, 'w': '하루만 보면 모양이 어떻게 바뀌는지 알 수 없어요.'},
      ]},
     {'q': '② 안전하게, 빠짐없이 보려면? (여러 개 골라요)',
      'items': [
        {'x': '보호자와 함께 보기', 'ok': True, 'w': '밤에는 꼭 보호자와 함께, 너무 늦지 않은 시간에 봐요. (「과학」 20쪽)'},
        {'x': '차가 다니지 않고 탁 트인 곳에서 보기', 'ok': True, 'w': '안전하고 달도 잘 보여요. (지도서 123쪽)'},
        {'x': '흐린 날은 천체 관측 프로그램으로 보기', 'ok': True, 'w': '직접 보지 못한 날의 달도 볼 수 있어요. (「과학」 20쪽)'},
        {'x': '새벽에 혼자 나가서 보기', 'ok': False, 'w': '늦은 밤이나 새벽에 뜨는 달은 프로그램이나 책으로 봐요. (지도서 122쪽)'},
      ]},
   ],
   'note': ('<h3>발문 (지도서 123쪽)</h3><ul><li>여러 날 동안 달을 직접 관찰할 때 주의할 점을 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>보호자와 함께, 너무 늦지 않은 시간에, 공원처럼 주변이 탁 트인 곳에서 관찰합니다.</li></ul>'
            '<h3>진행 팁</h3><p>달력에서 음력 3일~4일이 되는 날을 함께 찾아 표시하고(지도서 125쪽), 그날부터 3일~4일 간격으로 볼 날을 정합니다. 음력 1일 무렵에는 달이 보이지 않습니다(「과학」 21쪽).</p>')},
  {'k': 'lab', 't': '준비 → 밤 관찰', 'routine': '오늘 준비하고 여러 날 밤에 관찰하기', 'min': 5, 'hd': '오늘은 준비! 여러 날 밤에 관찰해요',
   'ask': '①~②는 지금 해요. ③~⑤는 약 30일 동안 집에서 해요. 볼 날짜를 표에 미리 써요.',
   'list': ['① 달력에서 음력 3일~4일을 찾아 표시해요.', '② 볼 날짜와 장소를 정해 보고서에 써요.', '③ 저녁 7시 무렵 보호자와 함께 달을 봐요.', '④ 밝게 보이는 부분을 보고서에 칠해요.', '⑤ 못 본 날은 천체 관측 프로그램으로 봐요.'],
   'safe': ['꼭 보호자와 함께, 너무 늦지 않게 봐요.', '차가 다니지 않는 탁 트인 곳에서 봐요.'],
   'table': {'corner': '관찰할 때(음력)', 'cols': ['날짜', '본 방법'], 'rows': ['3일~4일', '7일~8일', '15일', '22일~23일', '27일~28일', '약 30일 뒤'], 'ph': ['월 일', '하늘·프로그램'], 'note': '모양은 「실험관찰」 71쪽 보고서에 그려요.'},
   'note': ('<h3>교과서 활동 (「과학」 20쪽 관찰해요)</h3><ol><li>달을 3일~4일 간격으로 관찰하고 보고서를 씁니다.</li><li>실제로 관찰하지 못한 날의 달은 천체 관측 프로그램으로 관찰합니다.</li><li>처음 관찰한 날부터 약 30일 뒤에 달을 관찰해 처음 모양과 견줍니다.</li></ol>'
            '<h3>직접 볼 수 있는 달과 그렇지 않은 달 (지도서 122쪽)</h3><p>음력 3일~15일은 저녁에 직접 봅니다. 음력 22일~23일, 27일~28일 무렵의 달은 늦은 밤이나 새벽에 보이므로 스마트 기기로 보게 하세요(127쪽).</p>'
            '<h3>천체 관측 프로그램 (지도서 125쪽)</h3><p>날짜를 음력 3일~4일이 되는 날로, 시각을 정한 뒤 달을 찾아 확대합니다. 약 30일 뒤로 날짜를 바꾸어 견줄 수도 있습니다. 교사가 쓰는 프로그램을 함께 쓰면 수월합니다.</p>'
            '<h3>과제 안내</h3><p>날씨 때문에 못 봐도 괜찮다고 미리 말해 주세요. 보호자와 함께 보기 어려운 학생은 처음부터 프로그램으로 관찰해도 됩니다(이 자료).</p>')},
  {'k': 'board', 't': '자료판에 모으기', 'min': 6, 'g': 'phase', 'hd': '여러 날 관찰한 달의 모양을 모아요',
   'ask': '관찰이 끝난 뒤에 해요. 보고서를 보며 칸을 눌러 모양을 고르고, 하늘에서 직접 본 친구 수를 써요.',
   'note': ('<h3>언제 하나요?</h3><p>약 30일 동안의 관찰이 끝난 뒤, 또는 천체 관측 프로그램으로 관찰을 마친 뒤에 채웁니다. 보고서는 교실 게시판에 붙여 함께 봅니다(지도서 127쪽).</p>'
            '<h3>반 전체를 본 뒤 발문</h3><ul><li>밝게 보이는 부분이 점점 커진 때는 언제인가요? 점점 작아진 때는 언제인가요?</li><li>약 30일 뒤의 모양은 어느 때의 모양과 비슷한가요?</li><li>직접 본 친구가 적은 날은 왜 그럴까요?</li></ul>'
            '<h3>맞는 결과 (지도서 124쪽)</h3><p>3일~4일: 오른쪽 가늘게 / 7일~8일: 오른쪽 반달 / 15일: 둥근 모양 / 22일~23일: 왼쪽 반달 / 27일~28일: 왼쪽 가늘게 / 약 30일 뒤: 처음과 비슷(오른쪽 가늘게).</p>'
            '<h3>모둠마다 다르면</h3><p>관찰한 날짜(음력)가 달랐는지, 보고서에 밝은 부분과 어두운 부분을 바꾸어 칠했는지 살펴보게 하세요.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'phase', 'hd': '예상한 모양과 관찰한 모양을 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['음력 ~에는 ~일 줄 알았는데 ~', '~한 날이 모둠마다 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>예상과 가장 달랐던 때는 언제인가요?</li><li>처음 본 달과 약 30일 뒤의 달을 견주면 어떤가요?</li></ul>'
            '<h3>예상 반응 (지도서 123쪽)</h3><ul><li>약 30일 뒤 달의 모양은 처음 관찰한 달의 모양과 비슷합니다.</li></ul>')},
  {'k': 'sort', 't': '달의 이름', 'routine': '관찰한 때로 달의 이름 찾기', 'min': 5, 'hd': '이 모양의 달은 언제 보였을까요?',
   'ask': '달 그림의 밝은 부분을 보고, 우리 반 자료판에서 그 모양이 보인 때를 떠올려 이름 칸을 눌러요.',
   'items': [
     {'e': mcard(7.6), 'x': '달 ㉮', 'k': 'b', 'w': '오른쪽 반달 모양이에요. 음력 7일~8일 무렵에 보여요.'},
     {'e': mcard(27.5), 'x': '달 ㉯', 'k': 'e', 'w': '왼쪽이 가늘게 밝아요. 음력 27일~28일 무렵에 보여요.'},
     {'e': mcard(15), 'x': '달 ㉰', 'k': 'c', 'w': '둥근 모양이에요. 음력 15일 무렵에 보여요.'},
     {'e': mcard(3.6), 'x': '달 ㉱', 'k': 'a', 'w': '오른쪽이 가늘게 밝아요. 음력 3일~4일 무렵에 보여요.'},
     {'e': mcard(22.4), 'x': '달 ㉲', 'k': 'd', 'w': '왼쪽 반달 모양이에요. 음력 22일~23일 무렵에 보여요.'},
   ],
   'bins': [{'k': 'a', 'n': '초승달', 'e': '', 'c': '#2F74E0', 'c2': '음력 3일~4일 무렵'}, {'k': 'b', 'n': '상현달', 'e': '', 'c': '#1F9E63', 'c2': '음력 7일~8일 무렵'},
            {'k': 'c', 'n': '보름달', 'e': '', 'c': '#E8961E', 'c2': '음력 15일 무렵'}, {'k': 'd', 'n': '하현달', 'e': '', 'c': '#6A4FC9', 'c2': '음력 22일~23일 무렵'},
            {'k': 'e', 'n': '그믐달', 'e': '', 'c': '#E0506B', 'c2': '음력 27일~28일 무렵'}],
   'after': '다섯 달을 초승달부터 차례로 말해 볼까요?',
   'note': ('<h3>지도 길잡이</h3><p>이름을 외우게 하기보다 ‘언제 보인 모양인지’를 자료판에서 찾아 이름과 잇게 합니다. 이름은 「과학」 21쪽 사진 아래에 있습니다.</p>'
            '<h3>해설 (지도서 124·129쪽)</h3><p>오른쪽이 밝은 눈썹 모양 초승달, 오른쪽 반달 상현달, 둥근 보름달, 왼쪽 반달 하현달, 왼쪽이 밝은 눈썹 모양 그믐달입니다.</p>'
            '<h3>그림 안내</h3><p>달 그림은 음력 날짜에 맞추어 밝은 부분을 계산해 그렸고, 어두운 부분도 흐리게 보이게 했습니다. 실제 밤하늘에서는 밝은 부분만 보입니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'phase', 'hd': '달의 모양은 어떻게 바뀌나요?',
   'ask': '근거 단추를 두세 개 눌러 근거 칸에 넣고, 결론 칸에 달의 모양 변화를 써요.',
   'f1': '우리 반 관찰을 보니', 'f2': '그래서 달의 모양은', 'ph': '밝은 부분이 점점 ~하다가 ~해요. 약 30일 뒤에는 ~',
   'src': '「과학」 21쪽',
   'book': '달은 여러 날 동안 보이는 모양이 달라지며, 보이는 모양에 따라 초승달, 상현달, 보름달, 하현달, 그믐달로 부릅니다. 이러한 달의 모양 변화는 약 30일 주기로 반복됩니다.',
   'note': ('<h3>발문 (지도서 123~124쪽)</h3><ul><li>여러 날 동안 관찰한 달의 모양이 어떻게 바뀌었는지 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>밝게 보이는 부분이 점점 커져 둥근 모양이 되었다가 다시 점점 작아집니다.</li><li>약 30일 주기로 반복됩니다.</li></ul>'
            '<h3>한눈에</h3><p>초승달 → (상현달) → (보름달) → (하현달) → 그믐달 순서로 바뀝니다. (「과학」 21쪽)</p>'
            '<h3>왜 바뀌는지 묻는다면</h3><p>좋은 질문이라고 칭찬하고 질문 판에 올려 두게 하세요. 원인은 이 단원에서 다루지 않습니다(지도서 106쪽).</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '음력 15일 무렵에 보이는 둥근 모양의 달은?', 'o': ['보름달', '초승달', '하현달'], 'a': 0, 'w': '둥근 모양의 달을 보름달이라고 해요. (지도서 124쪽 형성 평가 1)'},
     {'q': '달의 모양이 바뀌는 순서로 옳은 것은?', 'o': ['초승달 → 상현달 → 보름달 → 하현달 → 그믐달', '초승달 → 하현달 → 보름달 → 상현달 → 그믐달', '보름달 → 초승달 → 상현달 → 그믐달 → 하현달'], 'a': 0, 'w': '밝은 부분이 점점 커졌다가 점점 작아져요. (「과학」 21쪽)'},
     {'q': '흐려서 달을 직접 보지 못한 날에는 어떻게 할까요?', 'o': ['천체 관측 프로그램으로 그 날짜의 달을 봐요.', '상상해서 그려요.', '늦은 밤에 혼자 다시 나가요.'], 'a': 0, 'w': '프로그램에서 날짜를 맞추면 그날의 달을 볼 수 있어요. (「과학」 20쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 124쪽 형성 평가 1(정답 ③ 보름달), 2번 「과학」 21쪽 한눈에, 3번 「과학」 20쪽 관찰해요 2입니다.</p>'
            '<h3>형성 평가 2 서술형 (지도서 124쪽)</h3><p>여러 날 동안 보이는 달의 모양 변화 쓰기. 상: 변화와 반복됨을 모두 씀 / 중: 변화만 씀 / 하: 일부분만 씀. 수행 평가 활동지는 128쪽에 있습니다.</p>')},
  {'k': 'talk', 't': '생각 나누기', 'min': 2, 'hd': '오늘 밤 보름달을 보았다면, 약 30일 뒤에는?',
   'ask': '어떤 모양의 달을 볼 수 있을지, 왜 그렇게 생각하는지 써서 붙여요.',
   'cols': ['🌕 약 30일 뒤에 볼 달과 그 까닭'], 'frames': ['~을 볼 수 있어요. 왜냐하면 ~'],
   'note': ('<h3>교과서 생각이 (「과학」 21쪽)</h3><p>예상 반응: 보름달을 볼 수 있습니다. 달의 모양 변화가 약 30일을 주기로 반복되기 때문입니다(지도서 124·128쪽).</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u1-l4.html', 'lessonKey': 'sci42-u1-l4', 'short': '4차시', 'soop': 'O2',
 'title': '🪐 태양계 구성원을 소개할게!',
 'sub': '4학년 2학기 과학 1단원 · 4차시 · 「과학」 22~25쪽 · 「실험관찰」 8~9쪽',
 'goal': '태양계 구성원을 알고, 태양과 행성의 특징을 조사해 설명해 봅시다.',
 'grids': {'planet': PLANET_GRID},
 'groups': 6,
 'photos': {'cal': {'svg': CAL, 'name': '달력'}, 'solar': {'svg': SOLAR, 'name': '태양계'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>탐구 질문</b>: “행성의 표면은 모두 지구처럼 단단한 땅일까? 고리가 있는 행성은 토성뿐일까?” 지도서의 오개념(행성 중 토성에만 고리가 있다, 133쪽)을 예상 표로 꺼내 조사로 확인합니다.</li>'
   '<li><b>예상 → 조사 → 우리 반 자료판</b>: 여덟 행성의 표면 상태와 고리를 먼저 예상하고, 한 사람이 행성 하나씩 조사해(「실험관찰」 8쪽) 자료판에 모읍니다.</li>'
   '<li>무엇을 어떻게 조사할지 카드로 골라 까닭을 봅니다.</li>'
   '<li>흐름(40분): 보기-생각하기 3분 → 태양계 구성원 3분 → 예상 3분 → 조사 설계 3분 → 조사 11분 → 발표·자료판 6분 → 예상과 결과 비교 3분 → 근거로 결론 5분 → 개념 확인 3분 (지도서: 도입 3분·전개 30분·정리 7분, 131쪽)</li>'
   '<li>「과학」 22~25쪽 · 「실험관찰」 8~9쪽 · 지도서 130~137쪽</li></ul>'
   '<h3>학습 목표 (지도서 130쪽)</h3><ul><li>태양계 구성원을 설명할 수 있다.</li><li>태양과 태양계 행성의 표면적인 특징을 조사하고 설명할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 130쪽)</h3><ul><li>개인별: 스마트 기기(충전과 무선 인터넷을 미리 확인, 없으면 컴퓨터실)</li><li>참고 누리집: 한국천문연구원 천문우주지식정보(astro.kasi.re.kr)</li></ul>'
   '<h3>지도상의 유의점 (지도서 130쪽)</h3><ul><li>실제 크기, 태양에서의 거리, 질량, 자전 속도, 대기 성분 같은 구체적인 양은 다루지 않습니다.</li><li>검색할 낱말과 범위를 미리 정해 둡니다(교과서 찾아보기: 행성, 태양계 행성).</li><li>토성뿐만 아니라 목성, 천왕성, 해왕성에도 고리가 있는데 사진에는 뚜렷하지 않을 수 있음을 알려 줍니다.</li><li>위성, 혜성, 소행성은 자세히 다루지 않습니다.</li></ul>'
   '<h3>차시 평가 (지도서 134쪽)</h3><ul><li>평가 방법: 관찰 평가, 구술·발표 평가</li><li>지식·이해 — 상: 구성원을 알고 태양과 행성의 여러 가지 특징을 설명함 / 중: 특징을 설명함 / 하: 특징을 설명하기 어려워함</li><li>과정·기능 — 상: 조사하고 특징을 잘 정리함 / 중: 조사함 / 하: 조사하기 어려워함</li><li>가치·태도 — 상: 참여하고 친구가 발표하는 행성에 흥미를 가짐 / 중: 참여했으나 흥미를 느끼지 못함 / 하: 참여하기 어려워함</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '그림 보기', 'min': 3, 'hd': '달력의 요일은 하늘의 무엇과 관련 있을까요?',
   'ask': '월요일은 달, 일요일은 태양과 관련이 있어요. 그림을 보고 세 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'cal', 'cap': '그림 ①', 'sub': '달력의 요일'}, {'p': 'solar', 'cap': '그림 ②', 'sub': '태양과 그 둘레 (크기·거리는 실제와 달라요)'}],
   'f': ['그림에서 ~이 보여요.', '~요일은 ~과 관련 있을 것 같아요.', '~은 왜 ~할까?'],
   'note': ('<h3>발문 (지도서 131쪽 도입)</h3><ul><li>다른 요일은 무엇과 관련 있을까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>화요일은 화성, 수요일은 수성, 목요일은 목성, 금요일은 금성, 토요일은 토성과 관련 있습니다.</li></ul>'
            '<h3>그림 안내</h3><p>그림 ②는 「과학」 24~25쪽처럼 천체의 크기와 거리를 생각하지 않고 직접 그린 그림입니다. 선은 행성이 도는 길을 나타내려고 그은 것입니다. 그림에는 토성의 고리만 뚜렷하게 보입니다. 지금은 그대로 두고, 조사한 뒤 “그림에 안 보인다고 없는 것일까?”를 물어 주세요.</p>')},
  {'k': 'cards', 't': '태양계 구성원', 'min': 3, 'hd': '태양계에는 어떤 천체가 있을까요?',
   'ask': '카드를 읽고 교과서 그림에서 하나씩 찾아봐요. (「과학」 23쪽)',
   'cards': [
     {'e': ico(SUN_C), 't': '태양', 'd': '어떤 특징이 있을까요? 오늘 조사해요.', 's': '「과학」 23쪽'},
     {'e': ico(PLA_C), 't': '행성', 'd': '지구처럼 태양의 주위를 도는 천체예요.', 's': '「과학」 22쪽'},
     {'e': ico(SAT_C), 't': '위성', 'd': '달처럼 행성 주위를 도는 천체예요.', 's': '「과학」 23쪽'},
     {'e': ico(COMET_C), 't': '혜성', 'd': '태양계 구성원이에요.', 's': '「과학」 23쪽'},
     {'e': ico(AST_C), 't': '소행성', 'd': '태양계 구성원이에요.', 's': '「과학」 23쪽'},
   ],
   'qs': ['태양을 중심으로 태양의 영향을 받는 천체와 태양의 영향이 미치는 공간을 통틀어 태양계라고 해요.'],
   'note': ('<h3>발문 (지도서 131~132쪽)</h3><ul><li>태양계가 무엇일까요? 태양계 구성원에는 무엇이 있을까요? 행성은 무엇일까요?</li></ul>'
            '<h3>지도 길잡이 (지도서 131쪽)</h3><p>구성원에 무엇이 있는지만 확인하고 자세히 알아보지는 않습니다. 천체는 우주에 있는 별, 행성 등을 모두 가리키는 말입니다(「과학」 22쪽). 혜성과 소행성을 묻는 학생이 있으면 134쪽 보충 자료를 참고하세요.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 3, 'g': 'planet', 'hd': '행성의 표면과 고리를 예상해요',
   'ask': '칸을 눌러 예상해요. 그렇게 예상한 까닭도 붙여요.',
   'ph': '~은 ~일 것 같아요. 왜냐하면 ~',
   'tip': '모르는 행성은 비워 두어도 괜찮아요.',
   'note': ('<h3>발문 (이 자료에서 더함)</h3><ul><li>다른 행성에도 지구처럼 발을 디딜 땅이 있을까요? 고리가 있는 행성은 몇 개일까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>모두 단단한 땅일 것 같습니다. 고리는 토성에만 있을 것 같습니다.</li></ul>'
            '<h3>진행 팁</h3><p>채점하지 않습니다. 「과학」 24~25쪽에는 고리 설명이 나오므로 예상한 뒤에 펴게 하세요.</p>')},
  {'k': 'design', 't': '조사 설계', 'min': 3, 'hd': '행성을 어떻게 조사할까요?',
   'ask': '알맞은 카드를 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 무엇을 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '행성의 색깔', 'ok': True, 'w': '겉으로 보이는 특징이에요. (「과학」 22쪽)'},
        {'x': '표면 상태', 'ok': True, 'w': '단단한 땅인지 기체인지 알아봐요. (「실험관찰」 8쪽)'},
        {'x': '고리가 있는지 없는지', 'ok': True, 'w': '사진에 안 보여도 있을 수 있으니 글도 찾아봐요. (지도서 130쪽)'},
        {'x': '행성의 무게와 도는 빠르기', 'ok': None, 'w': '궁금할 수 있지만 오늘은 겉모습의 특징을 조사해요. 질문 판에 올려 두어요.'},
      ]},
     {'q': '② 어떻게 조사할까요? (여러 개 골라요)',
      'items': [
        {'x': '모둠에서 행성을 나누어 맡기', 'ok': True, 'w': '한 사람이 행성 하나를 자세히 조사하고 발표로 나눠요. (「실험관찰」 8쪽)'},
        {'x': '믿을 만한 곳인지 확인하기', 'ok': True, 'w': '한국천문연구원 같은 곳의 자료를 찾아요. (「과학」 22쪽 학습 지킴이)'},
        {'x': '출처 적기', 'ok': True, 'w': '인터넷으로 검색한 자료는 출처를 꼭 기록해요. (「과학」 22쪽)'},
        {'x': '사진 한 장만 보고 정하기', 'ok': False, 'w': '사진에는 뚜렷하게 나타나지 않는 특징도 있어요. (지도서 130쪽)'},
      ]},
   ],
   'note': ('<h3>지도서 근거</h3><ul><li>조사할 것: 색깔, 표면 상태, 고리의 유무, 그 밖의 특징(「과학」 22쪽). 학생이 크기·질량·자전 속도·대기 성분을 조사하려 하면 겉으로 보이는 특징으로 이끌어 줍니다(136쪽).</li><li>행성은 한 개만 조사하게 합니다(136쪽). 우리 반이 여덟 행성을 모두 맡도록 나누고, 빠진 행성이 있으면 한 사람이 두 개를 맡습니다.</li></ul>')},
  {'k': 'lab', 't': '조사하기', 'routine': '태양과 행성 조사하기', 'min': 11, 'hd': '태양과 내가 맡은 행성을 조사해요',
   'ask': '태양의 특징을 함께 찾고, 내가 맡은 행성을 조사해 표에 써요.',
   'list': ['① 태양의 특징을 찾아요.', '② 태양계 행성의 이름을 모두 찾아요.', '③ 맡은 행성의 색깔·표면 상태·고리를 찾아요.', '④ 그 밖의 특징을 한 가지 더 찾아요.', '⑤ 출처를 적고 발표를 준비해요.'],
   'safe': ['태양은 절대로 맨눈이나 망원경으로 직접 보지 않아요. 자료로만 조사해요.', '스마트 기기로는 정해진 것만 찾아요.'],
   'table': {'corner': '조사한 것', 'cols': ['내가 찾은 것'], 'rows': ['태양의 특징', '맡은 행성', '색깔', '표면 상태', '고리', '그 밖의 특징', '출처'], 'ph': ['찾은 대로 써요']},
   'note': ('<h3>교과서 활동 (「과학」 22쪽 조사해요 · 「실험관찰」 8쪽)</h3><ol><li>태양의 특징을 조사합니다.</li><li>태양계의 행성에는 어떤 것이 있는지 조사합니다.</li><li>행성 하나를 골라 색깔, 표면 상태, 고리의 유무, 그 밖의 특징을 조사합니다.</li></ol>'
            '<h3>예상 반응 (지도서 132쪽)</h3><ul><li>태양은 태양계의 중심에 있고, 유일하게 스스로 빛을 냅니다.</li><li>목성은 흰색이나 연한 갈색이고, 표면이 기체이며, 고리가 있고, 줄무늬가 있습니다.</li></ul>'
            '<h3>안전</h3><p>‘태양을 직접 보지 않기’는 이 자료에서 더한 안전 약속입니다. 스마트 기기를 쓰기 어려우면 「과학」 24~25쪽 그림으로 특징을 찾습니다(135쪽 같은 주제 다른 탐구).</p>')},
  {'k': 'board', 't': '발표·자료판', 'min': 6, 'g': 'planet', 'hd': '친구들의 발표를 듣고 행성 표를 채워요',
   'ask': '모둠 단추를 누르고, 발표를 들으며 확인한 결과대로 칸을 눌러요.',
   'note': ('<h3>교과서 활동 (「과학」 22쪽 발표해요·정리해요 · 「실험관찰」 9쪽)</h3><p>조사한 내용을 발표하고, 친구의 발표를 들으며 정리합니다. 발표할 때 행성 사진을 함께 보여 주면 좋습니다(136쪽).</p>'
            '<h3>정리한 표 (지도서 132쪽)</h3><ul><li>수성: 회색 · 단단한 땅 · 고리 없음 · 충돌 구덩이가 많음</li><li>금성: 노란색 · 단단한 땅 · 없음 · 표면이 얼룩진 것처럼 보임</li><li>지구: 파란색, 초록색 · 단단한 땅 · 없음 · 많은 생물이 살고 있음</li><li>화성: 붉은색 · 단단한 땅 · 없음 · 지구의 밤하늘에서 붉게 보임</li><li>목성: 흰색, 연한 갈색 · 기체 · 있음 · 줄무늬가 있음</li><li>토성: 연한 갈색 · 기체 · 있음 · 고리가 뚜렷하게 보임</li><li>천왕성: 청록색 · 기체 · 있음 · 희미한 줄무늬가 있음</li><li>해왕성: 파란색 · 기체 · 있음 · 동그란 무늬가 있음</li></ul>'
            '<h3>반 전체를 본 뒤 발문</h3><ul><li>표면이 단단한 땅인 행성과 기체인 행성은 각각 무엇인가요? 표면이 기체인 행성의 고리는 어떤가요?</li></ul>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'planet', 'hd': '예상과 조사 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~에는 고리가 없는 줄 알았는데 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>오개념 바로잡기 (지도서 133쪽)</h3><p>‘행성 중 토성에만 고리가 있다’고 생각하기 쉽습니다. 토성의 고리가 뚜렷할 뿐, 목성·천왕성·해왕성에도 희미한 고리가 있습니다.</p>'
            '<h3>발문</h3><ul><li>왜 토성에만 고리가 있다고 생각했을까요? 처음 본 그림에서는 어떻게 보였나요?</li></ul>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'planet', 'hd': '태양계 행성의 특징을 정리해요',
   'ask': '근거 단추를 누르고, 행성과 태양의 특징을 결론 칸에 써요.',
   'f1': '우리 반 조사를 보니', 'f2': '그래서', 'ph': '행성의 표면은 ~. 태양은 ~',
   'evs': ['태양: 태양계의 중심에 있어요', '태양: 스스로 빛을 내요'],
   'src': '「과학」 23쪽',
   'book': '수성, 금성, 지구, 화성은 표면이 단단한 땅으로 이루어져 있습니다. 목성, 토성, 천왕성, 해왕성은 표면이 기체로 이루어져 있습니다.',
   'note': ('<h3>교과서 문장 더 읽기 (「과학」 23쪽)</h3><p>태양은 태양계의 중심에 있으며, 태양계에서 유일하게 스스로 빛을 내는 천체입니다. 행성은 색깔이 모두 다르고 크기도 다양하며, 고리나 위성이 있는 행성도 있습니다.</p>'
            '<h3>한눈에 (「과학」 23쪽)</h3><p>태양을 중심으로 태양의 영향을 받는 천체와 태양의 영향이 미치는 공간을 통틀어 (태양계)라고 합니다. 생각이: 지구와 표면 상태가 비슷한 행성은? → 수성, 금성, 화성(지도서 133쪽).</p>'
            '<h3>진행 팁</h3><p>태양에 관한 근거 두 개는 학생들이 조사한 내용(지도서 132쪽)을 자료판 밖에서 넣어 둔 것입니다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '태양계 행성이 아닌 것은?', 'o': ['달', '수성', '천왕성'], 'a': 0, 'w': '달은 지구 주위를 도는 위성이에요. (지도서 133쪽 형성 평가 1)'},
     {'q': '고리가 있는 행성끼리 묶은 것은?', 'o': ['목성, 토성, 천왕성, 해왕성', '수성, 금성, 지구, 화성', '토성, 지구, 화성, 금성'], 'a': 0, 'w': '토성의 고리가 뚜렷하고, 목성·천왕성·해왕성에는 희미한 고리가 있어요. (「과학」 24~25쪽)'},
     {'q': '태양계의 중심에 있고 스스로 빛을 내는 천체는?', 'o': ['태양', '지구', '목성'], 'a': 0, 'w': '태양은 태양계에서 유일하게 스스로 빛을 내요. (「과학」 23쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 133쪽 형성 평가 1(정답 ② 달), 2번 132쪽 정리 표, 3번 형성 평가 2(서술형: 태양계의 중심에 있는 천체와 특징 한 가지 쓰기)를 고르기로 바꾼 것입니다.</p>'
            '<h3>차시 예고</h3><p>다음 시간에는 행성 모형을 만듭니다. 모둠이 맡을 행성과 더 필요한 재료를 정해 오게 하면 좋습니다(지도서 138쪽).</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u1-l56.html', 'lessonKey': 'sci42-u1-l56', 'short': '5~6차시', 'soop': 'P',
 'title': '🎈 태양계 행성 모형을 만들자!',
 'sub': '4학년 2학기 과학 1단원 · 5~6차시(80분) · 「과학」 26~27쪽 · 「실험관찰」 10~11쪽',
 'goal': '태양계 행성의 표면적인 특징이 드러나도록 모형을 만들어 봅시다.',
 'grids': {'model': MODEL_GRID},
 'groups': 6,
 'photos': {'line': {'svg': LINEUP, 'name': '태양계 행성'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>탐구 질문</b>: “여덟 행성의 크기 순서와 겉모습을 모형으로 어떻게 나타낼까?”</li>'
   '<li><b>계획 → 만들기 → 재어 확인하기</b>: 크기 순서로 행성을 나누고, 재료를 계획표에 고른 뒤, 만든 모형의 지름을 재어 크기 순서가 맞는지 자료판에서 확인합니다. 지름을 재어 순서를 확인하는 활동은 이 자료에서 더한 것입니다(재는 방법은 지도서 142쪽 지도 길잡이).</li>'
   '<li>자료판에는 크기가 뚜렷이 다른 다섯 행성(목성·토성·지구·화성·수성)만 넣습니다. 모둠은 여덟 행성을 모두 만들어도 됩니다.</li>'
   '<li>흐름(80분): 보기 5분 → 지구보다 작은·큰 행성 5분 → 모형 설계 6분 → 재료 계획표 4분 → 만들기 40분 → 지름 재기·자료판 6분 → 전시·칭찬 6분 → 근거로 결론 5분 → 개념 확인 3분 (지도서: 도입 5분·계획해요 15분·만들어요 40분·발표해요 20분, 139쪽)</li>'
   '<li>「과학」 26~27쪽 · 「실험관찰」 10~11쪽 · 지도서 138~143쪽</li></ul>'
   '<h3>학습 목표 (지도서 138쪽)</h3><ul><li>태양계 행성의 표면적인 특징이 드러나도록 모형을 만들 수 있다.</li></ul>'
   '<h3>준비물 (지도서 138쪽)</h3><ul><li>모둠별: 탁구공, 수지 점토, 투명한 둥근 풍선, 공기 주입기, 유성펜, 페인트 마커, 흰 종이, 가위, 풀, 모둠별 준비물</li><li>개인별: 비닐장갑</li><li>지름을 잴 자 또는 줄자(이 자료에서 더함, 줄자는 142쪽)</li></ul>'
   '<h3>지도상의 유의점 (지도서 138~140쪽)</h3><ul><li>실제 크기의 비를 맞추는 것이 아니라 <b>크기 순서만</b> 나타냅니다.</li><li>지구 모형을 탁구공으로 정하면, 지구보다 작은 행성은 수지 점토로, 큰 행성은 둥근 풍선으로 만들어 재료를 줄일 수 있습니다.</li><li>모둠은 8명으로 하면 한 사람이 하나씩 만들 수 있습니다(139쪽). 모둠 인원이 적으면 두 모둠이 나누어 만듭니다(이 자료).</li><li>안전: 비닐장갑을 끼고, 유성펜·페인트 마커가 피부에 닿지 않게 합니다. 풍선에 공기를 무리하게 넣지 않습니다. 가위를 조심하고, 점토나 탁구공을 던지지 않습니다.</li></ul>'
   '<h3>차시 평가 (지도서 140쪽)</h3><ul><li>평가 방법: 실험·실습 평가, 자기 평가·동료 평가</li><li>지식·이해 — 상: 행성의 특징을 구체적으로 설명함 / 중: 설명함 / 하: 일부 설명함</li><li>과정·기능 — 상: 표면적인 특징에 따라 모형을 잘 만듦 / 중: 만듦 / 하: 만들기 어려워함</li><li>가치·태도 — 상: 창의적으로 생각하고 표현함 / 중: 생각은 창의적이나 표현은 일반적임 / 하: 창의적으로 생각하기 어려워함</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '그림 보기', 'min': 5, 'hd': '여덟 행성은 겉모습이 어떻게 다른가요?',
   'ask': '색깔·무늬·고리·크기를 견주어 보고, 세 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'line', 'cap': '태양계 행성', 'sub': '크기 순서만 나타낸 그림 (실제 크기의 비와는 달라요)'}],
   'f': ['~성은 ~ 색이고 ~이 있어요.', '~성은 ~으로 만들면 좋을 것 같아요.', '~은 모형으로 어떻게 나타낼까?'],
   'note': ('<h3>발문 (지도서 139쪽 도입)</h3><ul><li>태양계 행성의 특징을 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>수성은 회색을 띠고 충돌 구덩이가 있습니다. 가장 작습니다.</li><li>목성은 흰색, 연한 갈색 등의 줄무늬가 있습니다. 가장 큽니다.</li></ul>'
            '<h3>그림 안내</h3><p>직접 그린 그림입니다. 크기는 순서만 맞게 그렸고, 목성·천왕성·해왕성의 희미한 고리는 가는 선으로 나타냈습니다.</p>')},
  {'k': 'sort', 't': '크기로 나누기', 'routine': '지구보다 작은 행성, 큰 행성', 'min': 5, 'hd': '지구보다 작을까요, 클까요?',
   'ask': '큰 순서: 목성 › 토성 › 천왕성 › 해왕성 › 지구 › 금성 › 화성 › 수성. 순서를 보고 나누어요.',
   'items': [{'e': picon(n), 'x': n, 'k': k, 'w': w} for n, k, w in [
     ('금성', 's', '크기 순서에서 지구 바로 다음이에요. 지구보다 작아요. (「과학」 26쪽)'), ('목성', 'b', '여덟 행성 가운데 가장 커요. (「과학」 24쪽)'),
     ('수성', 's', '여덟 행성 가운데 가장 작아요. (「과학」 24쪽)'), ('해왕성', 'b', '크기 순서에서 지구 바로 앞이에요. 지구보다 커요. (「과학」 26쪽)'),
     ('화성', 's', '지구와 금성보다 작아요. (「과학」 26쪽)'), ('토성', 'b', '목성 다음으로 커요. (「과학」 26쪽)'), ('천왕성', 'b', '토성 다음으로 커요. (「과학」 26쪽)')]],
   'bins': [{'k': 's', 'n': '지구보다 작아요', 'e': '', 'c': '#2F74E0'}, {'k': 'b', 'n': '지구보다 커요', 'e': '', 'c': '#E8961E'}],
   'after': '내가 만들 행성은 지구 모형보다 작게 만들까요, 크게 만들까요?',
   'note': ('<h3>교과서 활동 (「과학」 26쪽 계획해요 1 · 「실험관찰」 10쪽)</h3><p>지구보다 크기가 작은 행성: 금성, 화성, 수성 / 큰 행성: 목성, 토성, 천왕성, 해왕성(지도서 139쪽).</p>'
            '<h3>지도 길잡이</h3><p>카드 그림은 모두 같은 크기로 그려서 그림의 크기로는 알 수 없습니다. 크기 순서를 읽고 판단하게 하세요. 정확한 크기의 비보다 순서에 초점을 둡니다(139쪽).</p>')},
  {'k': 'design', 't': '모형 설계', 'min': 6, 'hd': '행성 모형을 어떻게 만들까요?',
   'ask': '알맞은 카드를 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 모형에 무엇을 나타낼까요? (여러 개 골라요)',
      'items': [
        {'x': '행성의 색깔', 'ok': True, 'w': '행성마다 표면의 색깔이 달라요. (「과학」 26쪽)'},
        {'x': '줄무늬·구덩이 같은 무늬', 'ok': True, 'w': '목성은 줄무늬, 수성은 충돌 구덩이로 나타낼 수 있어요. (지도서 140쪽)'},
        {'x': '고리', 'ok': True, 'w': '고리도 행성의 겉모습 특징이에요. (「과학」 26쪽)'},
        {'x': '행성에서 태양까지의 실제 거리', 'ok': None, 'w': '오늘은 겉모습과 크기 순서를 나타내요. 거리는 나타내지 않아요.'},
      ]},
     {'q': '② 크기는 어떻게 정할까요? (여러 개 골라요)',
      'items': [
        {'x': '지구 모형의 크기를 먼저 정하기', 'ok': True, 'w': '지구 모형을 기준으로 다른 행성의 크기를 정해요. (「과학」 26쪽)'},
        {'x': '크기 순서에 맞게 만들기', 'ok': True, 'w': '몇 배인지까지 맞추지 않고 순서만 맞추면 돼요. (지도서 138쪽)'},
        {'x': '공처럼 둥글게 만들기', 'ok': None, 'w': '탁구공·점토·풍선으로 둥근 모양을 나타낼 수 있어요.'},
        {'x': '모두 같은 크기로 만들기', 'ok': False, 'w': '행성은 크기가 모두 달라요. (「과학」 26쪽)'},
      ]},
   ],
   'note': ('<h3>발문 (지도서 139~140쪽)</h3><ul><li>주변의 공을 생각하면서 지구 모형의 크기를 정하고, 다른 행성의 크기를 정해 볼까요?</li><li>행성 모형의 표면을 어떻게 표현할까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>지구 모형은 탁구공으로 만듭니다. 수성은 지구보다 작게, 목성은 크게 만듭니다.</li><li>수성: 수지 점토에 검은색을 섞어 둥글게 만들고 검은색 유성펜으로 구덩이 / 금성: 수지 점토에 노란색·주황색 / 목성: 풍선에 밝은 갈색·흰색 페인트 마커 / 해왕성: 풍선에 파란색 유성펜</li></ul>')},
  {'k': 'pgrid', 't': '재료 계획표', 'routine': '우리 모둠 계획 세우기', 'min': 4, 'g': 'model', 'hd': '어떤 재료로 만들지 계획해요',
   'ask': '크기와 겉모습을 생각하며 칸을 눌러 재료를 골라요. 지름은 만든 뒤에 재어 써요.',
   'ph': '~은 ~으로 만들어요. 왜냐하면 ~',
   'tip': '내가 맡은 행성의 계획은 「실험관찰」 10쪽에도 써요.',
   'note': ('<h3>교과서 활동 (「과학」 26쪽 계획해요 2~4 · 「실험관찰」 10쪽)</h3><p>크기를 정하고, 알맞은 준비물을 생각하고, 표면을 어떻게 나타낼지 이야기합니다.</p>'
            '<h3>지도 길잡이 (지도서 139~142쪽)</h3><p>지구가 탁구공이면 작은 행성은 수지 점토, 큰 행성은 둥근 풍선이 알맞습니다. 점토 모형을 너무 크게 만들면 나머지를 만들기 어렵습니다. 정답은 아니니 다른 재료를 골라도 됩니다.</p>')},
  {'k': 'lab', 't': '모형 만들기', 'routine': '행성 모형 만들기', 'min': 40, 'hd': '맡은 행성의 특징이 드러나게 만들어요',
   'ask': '지구 모형을 먼저 놓고, 크기 순서를 견주며 만들어요. 다 만든 친구는 다른 친구를 도와요.',
   'list': ['① 비닐장갑을 끼고 재료를 나누어요.', '② 지구 모형을 먼저 만들어 가운데에 놓아요.', '③ 지구보다 작게 또는 크게 모양을 만들어요.', '④ 색깔·무늬·고리를 나타내요.', '⑤ 크기 순서대로 늘어놓고 고쳐요.'],
   'safe': ['풍선에 공기를 너무 많이 넣지 않아요.', '가위를 조심하고, 펜이 피부에 묻지 않게 해요.', '점토와 탁구공을 던지지 않아요.'],
   'table': {'corner': '내가 맡은 행성', 'cols': ['내 계획'], 'rows': ['행성 이름', '크기(지구보다)', '색깔', '무늬·고리', '재료'], 'ph': ['생각한 대로 써요']},
   'note': ('<h3>교과서 활동 (「과학」 26쪽 만들어요)</h3><ol><li>특징을 잘 나타낼 준비물을 준비합니다.</li><li>크기 순서와 표면의 특징에 맞게 모형을 만듭니다.</li></ol>'
            '<h3>지도 길잡이 (지도서 140쪽)</h3><ul><li>국립청소년우주센터 공식 영상 채널에서 ‘태양계’를 검색해 행성 영상을 보면서 만들면 좋습니다.</li><li>만들기 어려워하면 「실험관찰」 11쪽 예시 사진을 보여 줍니다(143쪽).</li></ul>'
            '<h3>시간 나누기 (이 자료)</h3><p>모양 만들기 15분 → 색깔·무늬 나타내기 20분 → 늘어놓고 고치기·정리 5분. 페인트 마커가 마르는 동안 고리를 흰 종이로 만들 수 있습니다.</p>')},
  {'k': 'board', 't': '지름 재기', 'routine': '모형의 지름을 재어 모으기', 'min': 6, 'g': 'model', 'hd': '모형의 지름을 재어 크기 순서를 확인해요',
   'ask': '모둠 단추를 누르고, 쓴 재료를 고르고 지름을 cm로 써요. 만들지 않은 행성은 비워 두어요.',
   'note': ('<h3>지름 재는 방법</h3><p>작은 모형은 자 위에 놓고 책이나 상자 두 개 사이에 끼워 그 사이를 잽니다(이 자료). 풍선은 만들 때 책상 두 개를 떨어뜨려 그 거리를 줄자로 잰 뒤, 책상 사이에 꼭 맞게 공기를 넣으면 지름을 알 수 있습니다(지도서 142쪽 지도 길잡이). 다 만든 풍선도 책상 사이에 끼워 잴 수 있습니다(이 자료).</p>'
            '<h3>반 전체를 본 뒤 발문</h3><ul><li>우리 모둠 모형의 지름은 목성 › 토성 › 지구 › 화성 › 수성 순서인가요?</li><li>모둠마다 지름은 다른데 순서는 어떤가요?</li></ul>'
            '<h3>지도 길잡이</h3><p>모둠마다 잰 값이 다른 것은 당연합니다. 값이 아니라 순서를 견주게 하세요. 순서가 뒤바뀐 모형은 어떻게 고칠지 이야기합니다. 실제 행성의 크기는 다루지 않습니다.</p>')},
  {'k': 'talk', 't': '전시·칭찬', 'routine': '전시하고 칭찬하기', 'min': 6, 'hd': '다른 모둠의 모형에서 잘 나타낸 점을 찾아요',
   'ask': '모형을 전시하고 돌아보며, 행성의 특징을 잘 나타낸 점을 써서 붙여요.',
   'cols': ['👏 잘 나타낸 점', '🔧 더 나타내면 좋을 점'], 'frames': ['~모둠은 ~성의 ~을 잘 나타냈어요.', '~을 더하면 ~성의 특징이 더 잘 보일 것 같아요.'],
   'note': ('<h3>교과서 활동 (「과학」 27쪽 발표해요 · 「실험관찰」 11쪽)</h3><ol><li>우리 모둠의 모형을 발표합니다.</li><li>다른 모둠의 모형에서 잘 표현한 부분을 이야기합니다.</li></ol>'
            '<h3>예상 반응 (지도서 140쪽)</h3><ul><li>수성의 충돌 구덩이를 잘 표현했습니다. 목성의 줄무늬를 잘 표현했습니다.</li></ul>'
            '<h3>지도 길잡이</h3><p>잘 표현한 점을 찾아 칭찬하고 발표를 귀 기울여 듣게 합니다(140쪽). ‘더 나타내면 좋을 점’은 이 자료에서 더한 칸입니다. 「실험관찰」 11쪽 ‘함께 평가하기’도 합니다.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 5, 'g': 'model', 'hd': '우리 모형은 행성의 특징을 잘 나타냈나요?',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 모형이 행성의 어떤 특징을 나타냈는지 결론을 써요.',
   'f1': '우리가 만든 모형을 보니', 'f2': '그래서 우리 모형은', 'ph': '크기 순서는 ~. 겉모습은 ~으로 나타냈어요.',
   'btn': '교과서 문장과 비교하기', 'src': '「과학」 26쪽',
   'book': '태양계 행성은 각각 표면의 색깔이나 무늬, 고리 등 겉모습이 다르고 크기도 모두 다릅니다.',
   'note': ('<h3>발문</h3><ul><li>모형이 실제 행성과 같은 점은 무엇이고, 다른 점은 무엇인가요?</li></ul>'
            '<h3>예상 반응 (지도서 140쪽)</h3><ul><li>행성의 크기 순서에 따라 만들었습니다. 표면적인 특징을 생각하며 만들었습니다.</li><li>(이 자료) 색깔과 무늬는 비슷하지만, 크기는 순서만 같고 몇 배인지는 다릅니다.</li></ul>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '지구보다 크기가 작은 행성끼리 묶은 것은?', 'o': ['금성, 화성, 수성', '목성, 토성, 천왕성', '해왕성, 금성, 토성'], 'a': 0, 'w': '금성, 화성, 수성은 지구보다 작아요. (지도서 139쪽)'},
     {'q': '여덟 행성 가운데 가장 큰 행성은?', 'o': ['목성', '토성', '지구'], 'a': 0, 'w': '크기 순서에서 목성이 맨 앞이에요. (「과학」 26쪽)'},
     {'q': '줄무늬가 있는 모형을 만들었어요. 어떤 행성의 특징을 나타낸 것일까요?', 'o': ['목성', '수성', '화성'], 'a': 0, 'w': '목성은 흰색과 연한 갈색 줄무늬가 있어요. (지도서 139쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 「실험관찰」 10쪽 계획해요 1, 2번 「과학」 26쪽 크기 순서, 3번 지도서 139쪽 도입 예상 반응입니다. 이 차시에는 지도서 형성 평가가 따로 없어 이 자료에서 만든 문제입니다.</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u1-l78.html', 'lessonKey': 'sci42-u1-l78', 'short': '7~8차시', 'soop': 'O1',
 'title': '✨ 북극성 주변의 별자리를 찾아라!',
 'sub': '4학년 2학기 과학 1단원 · 7~8차시(80분) · 「과학」 28~31쪽 · 「실험관찰」 12~13쪽',
 'goal': '별이 무엇인지 알고, 북극성 주변의 별자리를 관찰해 설명해 봅시다.',
 'grids': {'sky': SKY_GRID, 'five': FIVE_GRID},
 'groups': 6,
 'photos': {
   'walk': {'svg': NIGHT_WALK, 'name': '밤바다의 배'}, 'plain': {'svg': NORTH_PLAIN, 'name': '북쪽 밤하늘'},
   'fd': {'svg': FIND_DIP, 'name': '북두칠성과 북극성'}, 'fc': {'svg': FIND_CAS, 'name': '카시오페이아자리와 북극성'}, 'fu': {'svg': FIND_UMI, 'name': '작은곰자리와 북극성'},
 },
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>탐구 질문</b>: “시간이 지나도 거의 움직이지 않는 별이 있을까? 그 별은 어떻게 찾을까?”</li>'
   '<li><b>예상 → 관찰 → 우리 반 자료판</b>: 천체 관측 프로그램에서 시각을 바꾸면 북극성·북두칠성·카시오페이아자리가 보이는 자리가 어떻게 되는지 예상하고 관찰합니다(「과학」 28쪽 조사해요 2·3).</li>'
   '<li><b>재어 확인하기</b>: 별자리 투영판(지도서 148~149쪽)에서 두 길이를 자로 재어 ‘약 5배’를 스스로 찾습니다. 길이를 재어 자료판에 모으는 활동은 이 자료에서 더한 것입니다.</li>'
   '<li><b>맑은 날 밤 관찰</b>은 수업 뒤 보호자와 함께하는 과제입니다. 흐리면 천체 관측 프로그램으로 대신합니다(지도서 151쪽).</li>'
   '<li>흐름(80분): 보기 5분 → 별일까 아닐까 6분 → 예상 4분 → 관찰 설계 5분 → 프로그램으로 관찰 14분 → 자료판 5분 → 예상과 결과 비교 4분 → 근거로 결론 7분 → 북극성 찾는 방법 4분 → 길이 재기 10분 → 잰 값 모으기 4분 → 밤 관찰 준비 5분 → 새 이름 붙이기 4분 → 개념 확인 3분</li>'
   '<li>두 시간을 이어서 하면 좋습니다. 나누어 한다면 첫 시간은 ‘예상과 결과 비교’까지(43분) 하고, 둘째 시간을 ‘근거로 결론’으로 시작합니다. 지도서의 수업 흐름은 도입 3분·전개 30분·정리 7분(145쪽)이라, 늘린 시간은 길이 재기와 밤 관찰 준비, 이름 붙이기에 썼습니다.</li>'
   '<li>「과학」 28~31쪽 · 「실험관찰」 12~13쪽 · 지도서 144~157쪽</li></ul>'
   '<h3>학습 목표 (지도서 144쪽)</h3><ul><li>별의 정의를 알고, 북극성 주변의 별자리를 관찰해 설명할 수 있다.</li></ul>'
   '<h3>준비물</h3><ul><li>모둠별: 스마트 기기(천체 관측 프로그램 — 스마트 기기 대신 나침반을 쓸 수도 있음)</li><li>개인별: 손전등, 별자리 붙임딱지(「실험관찰」 73쪽) (지도서 144쪽)</li><li>별자리 투영판(지도서 148쪽 — 프로그램에서 북쪽 하늘을 캡처해 색을 뒤집어 인쇄하는 방법은 149쪽), 자(이 자료에서 더함)</li></ul>'
   '<h3>지도상의 유의점 (지도서 144쪽)</h3><ul><li>별의 정의는 행성과 비교해 스스로 빛을 내는 천체라는 수준으로만 다룹니다.</li><li>큰곰자리, 북두칠성, 작은곰자리, 카시오페이아자리만 다루고 계절별 별자리와 관련짓지 않습니다. 탄생 별자리를 말하는 학생이 있으면 별자리의 뜻에만 초점을 둡니다(145쪽).</li><li>별자리 이름을 모두 외우는 평가는 하지 않습니다.</li><li>안전: 밤 관찰은 보호자와 함께, 너무 늦지 않은 시간에, 불빛이 없고 탁 트인 곳에서 합니다. 어두우므로 손전등을 씁니다. 보름달이 뜨지 않는 날이 좋습니다.</li></ul>'
   '<h3>차시 평가 (지도서 147쪽)</h3><ul><li>평가 방법: 관찰 평가, 서술·논술 평가 (수행 평가 활동지 154쪽)</li><li>지식·이해 — 상: 별과 별자리의 의미를 잘 설명함 / 중: 일부 설명함 / 하: 설명하기 어려워함</li><li>과정·기능 — 상: 북극성과 주변 별자리를 찾아 관찰하고 기록함 / 중: 찾아 관찰함 / 하: 관찰하기 어려워함</li><li>가치·태도 — 상: 흥미를 갖고 적극적으로 참여함 / 중: 참여함 / 하: 소극적으로 참여함</li></ul>'
   '<h3>이런 곳이 있어요 (「과학」 30~31쪽)</h3><p>천문대: 국립과천과학관 천문대, 국립중앙과학관 천체 관측소, 국립광주과학관 별빛 천문대, 국립부산과학관 천체 관측소(지도서 156~157쪽). 방문하기 전에 날짜와 시간을 확인하고, 맑은 날에 갑니다.</p>'
   '<h3>성취기준</h3><p>' + STD['03'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '그림 보기', 'min': 5, 'hd': '나침반이 없던 옛날, 북쪽을 어떻게 알았을까요?',
   'ask': '옛날 사람들은 별을 보고 북쪽을 알아냈어요. 그림을 보고 세 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'walk', 'cap': '그림 ①', 'sub': '밤바다의 배'}, {'p': 'plain', 'cap': '그림 ②', 'sub': '북쪽 밤하늘'}],
   'f': ['별이 ~ 모양으로 모여 있어요.', '~한 별을 보고 북쪽을 알았을 것 같아요.', '별은 밤새 ~할까?'],
   'note': ('<h3>발문 (지도서 145쪽 도입)</h3><ul><li>옛날 사람들은 어떤 별을 보고 북쪽을 알았을까요?</li><li>별을 본 경험을 이야기해 볼까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>항상 북쪽에 떠 있는 별을 보고 알았을 것 같습니다. 움직이지 않는 별을 보고 알았을 것 같습니다.</li><li>공원이나 천문대에서 별을 본 적이 있습니다.</li></ul>'
            '<h3>그림 안내</h3><p>그림 ②는 북극성 주변 별들의 실제 자리를 계산해 찍고, 작은 별은 꾸밈으로 더한 그림입니다. 별자리 선과 이름은 일부러 넣지 않았습니다.</p>')},
  {'k': 'sort', 't': '별일까, 아닐까', 'routine': '별과 별이 아닌 것 나누기', 'min': 6, 'hd': '스스로 빛을 낼까요?',
   'ask': '별은 행성과 달리 태양처럼 스스로 빛을 내는 천체예요. 카드를 보고 별인지 아닌지 나누어요.',
   'items': [
     {'e': sico(SUN_C), 'x': '태양', 'k': 'y', 'w': '스스로 빛을 내는 별이에요. 태양계에 있는 단 하나의 별이에요. (지도서 145쪽)'},
     {'e': sico(pc('금성')), 'x': '금성', 'k': 'n', 'w': '금성은 태양의 주위를 도는 행성이에요. 스스로 빛을 내지 않아요. (「과학」 22~23쪽)'},
     {'e': sico(POLE_C), 'x': '북극성', 'k': 'y', 'w': '스스로 빛을 내는 별이에요. (「과학」 28쪽)'},
     {'e': sico(STAR_I + moon(60, 50, 30, 15, 'st')), 'x': '달', 'k': 'n', 'w': '달은 지구 주위를 도는 위성이에요. 스스로 빛을 내지 않아요. (「과학」 23쪽)'},
     {'e': sico(DIP_C), 'x': '북두칠성을 이루는 별', 'k': 'y', 'w': '하나하나가 스스로 빛을 내는 별이에요. (「과학」 28~29쪽)'},
     {'e': sico(pc('지구')), 'x': '지구', 'k': 'n', 'w': '지구는 행성이에요. 스스로 빛을 내지 않아요. (「과학」 22쪽)'},
   ],
   'bins': [{'k': 'y', 'n': '별이에요', 'e': '', 'c': '#E8961E', 'c2': '스스로 빛을 내요'}, {'k': 'n', 'n': '별이 아니에요', 'e': '', 'c': '#5E6873', 'c2': '스스로 빛을 내지 않아요'}],
   'after': '무리 지어 있는 것처럼 보이는 별을 서로 연결해 이름을 붙인 것을 별자리라고 해요.',
   'note': ('<h3>발문 (지도서 145쪽)</h3><ul><li>별, 별자리, 북극성이 무엇인지 알아볼까요?</li></ul>'
            '<h3>지도 길잡이</h3><p>태양이 태양계에 있는 유일한 별임을 알게 하고, 별은 스스로 빛을 내는 천체라는 수준에서 정의합니다(145쪽). 태양계에서 스스로 빛을 내는 천체는 태양뿐이라는 4차시 결론을 떠올리게 하세요. 금성이나 달이 밝게 보이는 까닭은 자세히 다루지 않습니다.</p>'
            '<h3>이 자료에서 더한 것</h3><p>카드로 나누는 활동은 이 자료에서 더한 것입니다. 별 하나와 별자리(별을 이어 이름 붙인 것)를 헷갈리지 않게 해 주세요.</p>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 4, 'g': 'sky', 'hd': '시간이 지나면 별이 보이는 자리는?',
   'ask': '몇 시간 뒤에 다시 보면 어떨지 칸을 눌러 예상해요. 별의 수는 관찰하면서 세어요.',
   'ph': '~은 ~할 것 같아요. 왜냐하면 ~',
   'tip': '예상은 틀려도 괜찮아요. 프로그램을 켜면 예상을 바꾸지 않아요.',
   'note': ('<h3>발문 (이 자료에서 더함)</h3><ul><li>저녁에 본 별이 몇 시간 뒤에도 같은 자리에 보일까요?</li></ul>'
            '<h3>진행 팁</h3><p>북두칠성과 카시오페이아자리를 모르는 학생이 많으면 「과학」 29쪽 그림에서 모양만 보여 주고 예상하게 하세요. 채점하지 않습니다.</p>')},
  {'k': 'design', 't': '관찰 설계', 'min': 5, 'hd': '북쪽 하늘을 어떻게 관찰할까요?',
   'ask': '알맞은 카드를 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 프로그램에서 어떻게 할까요? (여러 개 골라요)',
      'items': [
        {'x': '화면을 북쪽 하늘로 맞추기', 'ok': True, 'w': '북극성은 북쪽 하늘에 있어요. (「실험관찰」 12쪽)'},
        {'x': '별자리 선과 이름이 보이게 하기', 'ok': True, 'w': '별자리를 찾기 쉬워요. (「실험관찰」 12쪽)'},
        {'x': '시각만 조금씩 바꾸며 보기', 'ok': True, 'w': '보는 방향은 그대로 두고 시각을 바꾸면 자리가 바뀌는지 알 수 있어요. (지도서 145쪽)'},
        {'x': '볼 때마다 다른 쪽 하늘 보기', 'ok': False, 'w': '방향이 달라지면 별의 자리가 바뀐 것인지 알 수 없어요.'},
      ]},
     {'q': '② 밤에 직접 볼 때는? (여러 개 골라요)',
      'items': [
        {'x': '보호자와 함께 가기', 'ok': True, 'w': '너무 늦지 않은 시간에 꼭 보호자와 함께 봐요. (「과학」 28쪽)'},
        {'x': '불빛이 없고 탁 트인 곳 고르기', 'ok': True, 'w': '주변이 어두워야 별이 잘 보여요. (「과학」 28쪽)'},
        {'x': '손전등 챙기기', 'ok': True, 'w': '어두운 곳에서 주변을 확인할 수 있어요. (지도서 146쪽)'},
        {'x': '보름달이 뜬 날 고르기', 'ok': False, 'w': '달빛이 밝으면 별이 잘 안 보여요. 보름달이 뜨지 않는 날이 좋아요. (지도서 144쪽)'},
      ]},
   ],
   'note': ('<h3>지도서 근거</h3><ul><li>천체 관측 프로그램 쓰는 차례: 실행 → 날짜와 시간 설정 → 북쪽 하늘로 → 별자리 그림·선·이름 표시 → 관찰(「실험관찰」 12쪽, 지도서 145·150쪽)</li><li>처음에는 자유롭게 살펴보게 하고, 알아낸 것을 물어본 뒤 시간 간격을 정해 관찰하게 합니다(145쪽).</li></ul>')},
  {'k': 'lab', 't': '프로그램으로 관찰', 'routine': '천체 관측 프로그램으로 관찰하기', 'min': 14, 'hd': '시각을 바꾸며 북쪽 하늘을 관찰해요',
   'ask': '북극성, 북두칠성, 카시오페이아자리를 찾아요. 시각을 바꾸며 보이는 자리를 살펴 표에 써요.',
   'list': ['① 오늘 날짜, 밤 9시로 맞추고 북쪽 하늘을 봐요.', '② 별자리를 찾고 별의 수를 세어요.', '③ 1시간씩 여러 번 뒤로 바꾸며 봐요.', '④ 1일, 1개월, 1년 뒤로도 바꾸어 봐요.', '⑤ 거의 움직이지 않는 별을 찾아요.'],
   'safe': ['필요한 정보만 조사해요.', '스마트 기기는 쓴 뒤 충전 상태를 확인해요.'],
   'table': {'corner': '바꾼 시각', 'cols': ['거의 그대로인 것', '자리가 바뀐 것'], 'rows': ['1시간씩 뒤', '1일 뒤', '1개월 뒤', '1년 뒤'], 'ph': ['본 대로 써요', '본 대로 써요'], 'note': '찾은 별자리는 「실험관찰」 12쪽에 써요.'},
   'note': ('<h3>교과서 활동 (「과학」 28쪽 조사해요 · 「실험관찰」 12쪽)</h3><ol><li>북쪽 하늘에 어떤 별자리가 있는지 찾습니다. (큰곰자리, 작은곰자리, 카시오페이아자리 등)</li><li>시각을 바꾸면서 북쪽 하늘 별자리의 모습을 관찰합니다.</li><li>시간이 지나도 거의 움직이지 않는 별을 찾습니다. (북극성)</li></ol>'
            '<h3>시간 간격 (지도서 145쪽)</h3><p>1시간, 1일, 1개월, 1년 간격 등으로 바꾸어 봅니다. 1일 뒤와 1년 뒤의 같은 시각에는 별자리의 자리가 거의 그대로 보이고, 1시간씩 여러 번 바꾸거나 1개월 뒤로 바꾸면 북극성 둘레에서 자리가 바뀌어 보입니다(이 자료에서 덧붙인 설명 — 프로그램으로 미리 확인해 주세요).</p>'
            '<h3>지도 길잡이</h3><ul><li>별자리가 도는 까닭은 다루지 않습니다. 날짜와 시각에 따라 북두칠성이나 카시오페이아자리가 땅 가까이 내려가 일부가 가려져 보일 수 있습니다. 프로그램에서 땅(지평선) 표시를 끄면 모두 보입니다(이 자료).</li><li>날짜·시각 단위를 못 바꾸는 프로그램이면 1시간씩만 바꾸어도 됩니다.</li></ul>')},
  {'k': 'board', 't': '자료판', 'min': 5, 'g': 'sky', 'hd': '모둠이 관찰한 결과를 모아요',
   'ask': '모둠 단추를 누르고 1시간씩 바꾸며 본 결과를 넣어요. 별의 수도 세어 써요.',
   'note': ('<h3>맞는 결과</h3><ul><li>북극성: 거의 그대로 · 늘 있음 · 1개</li><li>북두칠성: 자리가 바뀜 · 늘 있음 · 7개</li><li>카시오페이아자리: 자리가 바뀜 · 늘 있음 · 5개</li></ul>'
            '<h3>지도서 문장과 견주기</h3><p>지도서 146쪽은 북극성과 주변 별자리가 ‘항상 북쪽 하늘에 떠 있다’고 정리하고, 정리해요의 예시 답으로 ‘시간이 지나도 북쪽 하늘에서 거의 움직이지 않습니다’도 들고 있습니다. 프로그램에서 1시간씩 바꾸면 주변 별자리는 북극성 둘레에서 자리가 바뀌어 보이므로, 이 자료에서는 ‘거의 움직이지 않는 별은 북극성, 주변 별자리는 늘 북극성 가까이에서 볼 수 있음’으로 나누어 정리합니다.</p>'
            '<h3>발문</h3><ul><li>자리가 거의 바뀌지 않은 것은 무엇인가요? 자리가 바뀐 별자리도 북쪽 하늘을 떠났나요?</li></ul>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 4, 'g': 'sky', 'hd': '예상과 관찰 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 다른 칸의 까닭을 써서 붙여요.',
   'f': ['~은 ~할 줄 알았는데 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>옛날 사람들이 북쪽을 알아낸 별은 어떤 별이었을까요? 왜 그 별이 알맞을까요?</li></ul>'
            '<h3>모둠마다 다르면</h3><p>바꾼 시간 간격이 달랐는지, 보는 방향이 함께 움직였는지 살펴보게 하세요.</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 7, 'g': 'sky', 'hd': '북극성과 주변 별자리의 특징을 써요',
   'ask': '근거 단추를 눌러 근거 칸에 넣고, 결론 칸에 북극성과 주변 별자리의 특징을 써요.',
   'f1': '우리 반 관찰을 보니', 'f2': '그래서', 'ph': '북극성은 ~. 북극성 주변의 별자리는 ~',
   'src': '「과학」 28~29쪽',
   'book': '북쪽 하늘에는 거의 움직이지 않는 별인 북극성이 있습니다. 북극성 주변의 별자리에는 큰곰자리, 작은곰자리, 카시오페이아자리 등이 있습니다.',
   'note': ('<h3>교과서 문장 더 읽기 (「과학」 29쪽)</h3><p>큰곰자리의 꼬리 쪽에 있는 7개의 별을 우리나라에서는 북두칠성이라고 하며 국자 모양처럼 보입니다. 작은곰자리에는 북극성이 있습니다. 카시오페이아자리는 엠(M) 자 또는 더블유(W) 자 모양처럼 보입니다.</p>'
            '<h3>한눈에</h3><p>북쪽 하늘에서 거의 움직이지 않는 별은 (북극성)입니다.</p>'
            '<h3>오개념 바로잡기 (지도서 145쪽)</h3><p>북극성이 밤하늘에서 가장 밝은 별이라고 생각하기 쉽지만 그렇지 않습니다. 늘 북쪽에서 보인다는 데 뜻이 있습니다.</p>')},
  {'k': 'cards', 't': '북극성 찾는 방법', 'min': 4, 'hd': '밝지 않은 북극성, 어떻게 찾을까요?',
   'ask': '북극성은 아주 밝지 않아서 다른 별자리로 찾아요. 그림을 눌러 ㉠과 ㉡을 찾아요.',
   'cards': [
     {'p': 'fu', 't': '북극성이 있는 곳', 'd': '작은곰자리의 꼬리 끝에 있는 별이에요.', 's': ''},
     {'p': 'fd', 't': '북두칠성으로 찾기', 'd': '국자 끝의 두 별을 이은 길이가 ㉠이에요. ㉡만큼 더 이어요.', 's': ''},
     {'p': 'fc', 't': '카시오페이아자리로 찾기', 'd': '바깥쪽 두 선이 만나는 점과 가운데 별을 이은 길이가 ㉠이에요.', 's': ''},
   ],
   'qs': ['㉡은 ㉠의 몇 배쯤 될까요? 다음 단계에서 자로 재어 봐요.'],
   'note': ('<h3>지도서 근거 (149쪽 보충 자료)</h3><p>두 방법 모두 ㉠의 5배만큼 떨어진 곳에서 북극성을 찾습니다. ‘5배’는 미리 말하지 말고 재어 찾게 하세요.</p>'
            '<h3>그림 안내</h3><p>별의 실제 자리를 계산해 그린 그림이라, 재면 꼭 5배가 아니라 5배쯤이 나옵니다.</p>')},
  {'k': 'lab', 't': '길이 재기', 'routine': '별자리 투영판에서 북극성 찾고 재기', 'min': 10, 'hd': '별자리 투영판에서 북극성을 찾아 재요',
   'ask': '투영판에서 두 별자리를 찾아 잇고, ㉠과 ㉡을 자로 재어 몇 배인지 구해요.',
   'list': ['① 북두칠성과 카시오페이아자리를 찾아요.', '② 별과 별을 연필로 이어요.', '③ ㉠을 재고, 곧게 이어 북극성을 찾아요.', '④ ㉡을 재고, ㉠의 약 몇 배인지 구해요.', '⑤ 두 방법으로 찾은 별이 같은지 봐요.'],
   'safe': ['자와 연필로 장난하지 않아요.'],
   'table': {'corner': '잰 것', 'cols': ['북두칠성', '카시오페이아자리'], 'rows': ['㉠ (mm)', '㉡ (mm)', '㉡은 ㉠의 약 몇 배?'], 'ph': ['잰 값', '잰 값'], 'note': '딱 맞지 않으면 ‘○배쯤’처럼 써요.'},
   'note': ('<h3>지도서 활동 (148쪽 같은 주제 다른 탐구)</h3><p>별자리 투영판에서 북두칠성과 카시오페이아자리를 찾아 선으로 잇고, 두 별자리를 이용해 북극성을 찾아 표시합니다. 원래는 스마트 기기를 쓰지 못할 때 대신하는 탐구인데, 여기서는 재어 보는 활동으로 이어 썼습니다.</p>'
            '<h3>투영판 만들기 (지도서 149쪽 디지털 활용)</h3><p>천체 관측 프로그램에서 북쪽 하늘 화면을 캡처해 문서에 붙이고, 그림을 반전해 별이 검은 점이 되게 한 뒤 인쇄합니다. 별자리 선은 끄고 캡처하세요.</p>'
            '<h3>계산 돕기</h3><p>몇 배인지는 ㉠ 길이의 종이띠를 만들어 ㉡에 몇 번 들어가는지 대어 보아도 됩니다(이 자료). 화면 모양에 따라 4~6배 사이가 나올 수 있습니다.</p>')},
  {'k': 'board', 't': '잰 값 모으기', 'min': 4, 'g': 'five', 'hd': '우리 반이 잰 값을 모아 견주어요',
   'ask': '모둠 단추를 누르고 잰 값을 써요. 다 넣으면 ‘반 전체’를 눌러 몇 배가 많은지 봐요.',
   'note': ('<h3>반 전체를 본 뒤 발문</h3><ul><li>㉡은 ㉠의 몇 배쯤인가요? 모둠마다 조금씩 다른 까닭은 무엇일까요?</li><li>두 별자리로 찾은 별이 같은 별이었나요?</li></ul>'
            '<h3>정리</h3><p>두 방법 모두 ㉠의 5배만큼 떨어진 곳에서 북극성을 찾을 수 있습니다(지도서 149쪽). 잰 길이는 인쇄한 크기에 따라 다르므로 ‘몇 배’를 견주게 하세요. 잰 값을 모으는 표는 이 자료에서 더한 것입니다.</p>')},
  {'k': 'task', 't': '밤 관찰 준비', 'routine': '맑은 날 밤 관찰 준비하기', 'min': 5, 'hd': '맑은 날 밤, 보호자와 함께 북극성을 찾아봐요',
   'ask': '오늘은 계획을 세우고, 관찰은 맑은 날 집에서 해요. 하나씩 확인하며 표시해요.',
   'list': ['보호자와 함께 갈 날과 장소를 정해요. (불빛이 적고 탁 트인 곳)', '손전등과 별자리 붙임딱지, 실험관찰 책을 챙겨요.', '밤 9시 무렵, 나침반이나 스마트 기기로 북쪽을 확인해요.', '북두칠성이나 카시오페이아자리를 먼저 찾고, 북극성을 찾아요.', '본 모습대로 붙임딱지를 붙이고 날짜와 시각을 써요.'],
   'tip': '흐린 날이거나 밖에 나가기 어려우면 천체 관측 프로그램으로 관찰해요.',
   'note': ('<h3>교과서 활동 (「과학」 28쪽 관찰해요 · 「실험관찰」 13쪽)</h3><p>밤 9시 무렵 주변이 탁 트인 곳에서 북쪽을 확인하고, 북두칠성 또는 카시오페이아자리를 찾아 북극성을 찾습니다. 맞는지는 프로그램으로 확인합니다(지도서 146쪽).</p>'
            '<h3>안전 (지도서 144·146쪽)</h3><p>꼭 보호자와 함께하고, 너무 늦은 시간에 관찰하지 않습니다. 어두우므로 손전등을 씁니다. 함께 나갈 수 없는 학생은 프로그램으로 관찰해도 됩니다.</p>'
            '<h3>다음 시간 처음에</h3><p>관찰한 날짜와 시각을 친구들과 견주어 봅니다.</p>')},
  {'k': 'talk', 't': '새 이름 붙이기', 'min': 4, 'hd': '북극성 주변의 별자리에 새 이름을 붙여요',
   'ask': '별자리 모양을 보고 새 이름과 그 까닭을 써서 붙여요.',
   'cols': ['✨ 내가 붙인 이름', '💡 그렇게 붙인 까닭'], 'frames': ['~자리예요.', '~ 모양을 닮았기 때문이에요.'],
   'note': ('<h3>교과서 생각이 (「과학」 29쪽)</h3><p>예상 반응: 국자자리입니다. 국자 모양이기 때문입니다. / 낙타자리입니다. 더블유(W) 자를 거꾸로 하면 낙타의 봉우리와 비슷하기 때문입니다(지도서 147쪽).</p>'
            '<h3>지도 길잡이</h3><p>학생들의 다양한 생각을 받아들여 별과 별자리에 흥미를 갖게 합니다. 시간이 남으면 큰곰자리와 작은곰자리 이야기(149쪽)를 들려주세요.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '북쪽 하늘에서 거의 움직이지 않는 별은 어느 별자리에 있나요?', 'o': ['작은곰자리', '큰곰자리', '카시오페이아자리'], 'a': 0, 'w': '북극성은 작은곰자리에 있어요. (지도서 147쪽 형성 평가 1)'},
     {'q': '별에 대한 설명으로 옳은 것은?', 'o': ['태양처럼 스스로 빛을 내는 천체예요.', '태양의 주위를 도는 천체예요.', '행성의 주위를 도는 천체예요.'], 'a': 0, 'w': '별은 행성과 달리 스스로 빛을 내요. (「과학」 28쪽)'},
     {'q': '국자 모양처럼 보이는 7개의 별을 무엇이라고 하나요?', 'o': ['북두칠성', '북극성', '카시오페이아자리'], 'a': 0, 'w': '큰곰자리의 꼬리 쪽에 있는 7개의 별이에요. (「과학」 29쪽)'},
     {'q': '북극성을 쉽게 찾으려면 무엇을 먼저 찾으면 좋을까요?', 'o': ['북두칠성이나 카시오페이아자리', '밤하늘에서 가장 밝은 별', '금성'], 'a': 0, 'w': '북두칠성이나 카시오페이아자리를 이용하면 쉽게 찾을 수 있어요. (「실험관찰」 13쪽)'},
   ],
   'note': ('<h3>지도서 근거</h3><p>1번 지도서 147쪽 형성 평가 1(정답 ㉢ 작은곰자리), 2번 형성 평가 2(서술형 ‘별의 특징 한 가지 쓰기 — 스스로 빛을 낸다’)를 고르기로 바꾼 것, 3번 「과학」 29쪽, 4번 「실험관찰」 13쪽입니다. 별자리 이름을 모두 외우는 평가는 하지 않습니다(144쪽).</p>')},
 ],
},
# =====================================================================================
{
 'file': 'u1-l910.html', 'lessonKey': 'sci42-u1-l910', 'short': '9~10차시', 'soop': 'P',
 'title': '🤖 내가 그린 행성 이름을 맞혀 봐',
 'sub': '4학년 2학기 과학 1단원 · 9~10차시(80분) · 「과학」 32~33쪽 · 「실험관찰」 14~15쪽 · 창의가 팡팡',
 'goal': '행성의 특징이 드러나게 그리고, 행성을 학습한 인공지능과 친구들이 내 그림을 알아맞히는지 비교해 봅시다.',
 'grids': {'guess': GUESS_GRID},
 'groups': 6,
 'photos': {'sp': {'svg': SPEAKER, 'name': '말을 알아듣는 스피커'}, 'car': {'svg': AUTOCAR, 'name': '스스로 달리는 자동차'}, 'im': {'svg': SORTPIC, 'name': '사진을 나누는 화면'}},
 'notes0': ('<h3>이 차시에서 아이들이 직접 하는 것</h3><ul>'
   '<li><b>탐구 질문</b>: “행성의 특징을 잘 나타낸 그림이라면 인공지능도 알아맞힐 수 있을까?”</li>'
   '<li><b>설계 → 학습 → 예상 → 확인</b>: 인공지능에게 어떤 사진을 얼마나 보여 줄지 정하고, 행성을 그린 뒤 모둠원과 인공지능이 맞힐지 예상하고 확인합니다. 예상 표와 맞힌 결과를 모으는 자료판은 이 자료에서 더한 것입니다.</li>'
   '<li>흐름(80분): 보기 5분 → 학습 설계 6분 → 사진 모으고 학습시키기 14분 → 행성 그리기 18분 → 예상 4분 → 그림 문제 내기 18분 → 자료판 5분 → 예상과 결과 비교 3분 → 근거로 결론 4분 → 개념 확인 3분 (지도서: 도입 5분·계획하기 20분·해 보기 40분·나누기 15분, 159쪽)</li>'
   '<li>「과학」 32~33쪽 · 「실험관찰」 14~15쪽 · 지도서 158~163쪽</li></ul>'
   '<h3>학습 목표 (지도서 158쪽)</h3><ul><li>태양계 행성을 그리고, 행성 그림과 태양계 행성을 학습한 인공지능이 대답한 결과를 비교할 수 있다.</li></ul>'
   '<h3>준비물 (지도서 158쪽)</h3><ul><li>개인별: 스마트 기기, 그림 도구</li><li>행성 사진은 행성마다 5장 이상 모읍니다. 학급 공유 폴더를 만들어 함께 모으면 더 많이 모을 수 있습니다.</li><li>인공지능 도구: 사진을 올려 학습시키는 기계 학습 누리집(지도서 158·161쪽). 수업 전에 학교 기기에서 되는지, 나이 제한과 개인 정보 규정을 확인하세요(확인하라는 안내는 이 자료).</li></ul>'
   '<h3>지도상의 유의점 (지도서 158~161쪽)</h3><ul><li>무선 인터넷을 미리 점검하고, 스마트 기기에서 실행이 어려우면 컴퓨터실을 씁니다. 교사용 기기 한 대에 사진을 모아 함께 해도 됩니다(159쪽).</li><li>인공지능의 답에만 의존하지 않고 맞는지 확인하게 합니다.</li><li>친구 그림의 특징이 다르더라도 비난하지 않게 합니다(163쪽).</li><li>얼굴 사진 등 개인 정보가 담긴 사진은 올리지 않습니다(이 자료에서 더함).</li></ul>'
   '<h3>차시 평가 (지도서 160쪽)</h3><ul><li>평가 방법: 실험·실습 평가, 자기 평가·동료 평가</li><li>지식·이해 — 상: 행성의 표면적인 특징을 이해하고 설명함 / 중: 설명함 / 하: 설명하기 어려워함</li><li>과정·기능 — 상: 특징을 그림으로 잘 표현함 / 중: 표현함 / 하: 표현하기 어려워함</li><li>가치·태도 — 상: 흥미를 갖고 적극적으로 참여함 / 중: 참여함 / 하: 소극적으로 참여함</li></ul>'
   '<h3>성취기준</h3><p>' + STD['02'] + '</p>' + UNIT_NOTES),
 'steps': [
  {'k': 'see', 't': '그림 보기', 'min': 5, 'hd': '우리 생활의 어디에 인공지능이 있을까요?',
   'ask': '그림을 보고 인공지능이 하는 일을 생각해, 세 칸에 한 가지씩 써서 붙여요.',
   'items': [{'p': 'sp', 'cap': '그림 ①', 'sub': '말을 알아듣는 스피커'}, {'p': 'car', 'cap': '그림 ②', 'sub': '스스로 달리는 자동차'}, {'p': 'im', 'cap': '그림 ③', 'sub': '사진이 무엇인지 답하는 화면'}],
   'f': ['그림 ~에서 ~이 보여요.', '인공지능은 ~을 하는 것 같아요.', '내가 그린 그림도 ~할까?'],
   'note': ('<h3>발문 (지도서 159쪽 도입)</h3><ul><li>일상생활에서 이용하는 인공지능에는 어떤 것이 있을까요?</li></ul>'
            '<h3>예상 반응</h3><ul><li>자율 주행차, 스마트 스피커, 스마트 상담, 이미지 인식 등이 있습니다.</li></ul>'
            '<h3>지도 길잡이</h3><p>인공지능이 생활에 많이 쓰이고 있음을 느끼게 합니다. 원리(기계 학습, 딥 러닝)는 교사용 보충 자료(161쪽)이니 설명하지 않아도 됩니다.</p>')},
  {'k': 'design', 't': '학습 설계', 'min': 6, 'hd': '인공지능에게 행성을 어떻게 알려 줄까요?',
   'ask': '알맞은 카드를 모두 고른 뒤 ‘생각 확인하기’를 눌러요.',
   'parts': [
     {'q': '① 어떤 사진을 모을까요? (여러 개 골라요)',
      'items': [
        {'x': '행성마다 여러 장(5장 이상)', 'ok': True, 'w': '사진이 많을수록 좋아요. (지도서 158쪽)'},
        {'x': '행성 이름대로 나누어 저장한 사진', 'ok': True, 'w': '행성별로 저장해야 알맞은 이름에 올릴 수 있어요. (「과학」 32쪽)'},
        {'x': '믿을 만한 곳에서 찾은 사진', 'ok': True, 'w': '믿을 만한 정보인지 확인하고 출처를 밝혀요. (「과학」 32쪽 학습 지킴이)'},
        {'x': '이름이 맞는지 모르는 사진', 'ok': False, 'w': '이름이 틀린 사진으로 학습하면 잘못 대답할 수 있어요.'},
      ]},
     {'q': '② 인공지능의 답은 어떻게 볼까요? (여러 개 골라요)',
      'items': [
        {'x': '맞는지 확인하기', 'ok': True, 'w': '인공지능이 답변한 정보가 맞는지 확인해요. (「과학」 33쪽)'},
        {'x': '친구들의 답과 비교하기', 'ok': True, 'w': '모둠원의 대답과 비교하면 내 그림의 특징을 알 수 있어요. (「과학」 33쪽)'},
        {'x': '무조건 믿기', 'ok': False, 'w': '인공지능의 답변에만 의존하지 않아요. (「과학」 33쪽)'},
      ]},
   ],
   'note': ('<h3>지도서 근거</h3><ul><li>모둠별로 누가 어떤 행성 사진을 찾을지 역할을 나눕니다(「과학」 32쪽 계획하기 1). 네 명이면 한 사람이 행성 둘씩 맡습니다(「실험관찰」 14쪽 예시: 수성·토성 / 금성·해왕성 / 목성·지구 / 화성·천왕성).</li><li>사진은 최소 5장이 필요합니다(161쪽 지도 길잡이 5).</li></ul>')},
  {'k': 'lab', 't': '사진 모아 학습', 'routine': '사진을 모아 인공지능 학습시키기', 'min': 14, 'hd': '행성 사진을 모아 인공지능을 학습시켜요',
   'ask': '맡은 행성의 사진을 찾아 행성별로 저장하고, 이름에 맞게 올려 학습시켜요.',
   'list': ['① 누가 어떤 행성을 찾을지 나누어요.', '② 행성마다 사진을 5장 이상 찾아 저장해요.', '③ 누리집의 분류 항목에 행성 이름을 써요.', '④ 이름에 맞게 사진을 올려요.', '⑤ 학습 단추를 누르고 끝날 때까지 기다려요.'],
   'safe': ['행성 사진만 찾고 출처를 적어요.', '친구 얼굴이나 이름이 나온 사진은 올리지 않아요.'],
   'table': {'corner': '맡은 행성', 'cols': ['찾은 사람', '사진 수', '출처'], 'rows': ['행성 1', '행성 2', '행성 3', '행성 4'], 'ph': ['이름', '장', '찾은 곳'], 'note': '다 찾은 친구는 다른 친구를 도와요.'},
   'note': ('<h3>교과서 활동 (「과학」 32쪽 계획하기 · 「실험관찰」 14쪽)</h3><ol><li>역할 나누기</li><li>맡은 행성의 사진을 여러 장 찾아 행성별로 저장하기</li><li>인공지능 누리집에 들어가 분류 항목에 행성 이름 적기</li><li>사진을 올려 인공지능이 학습하게 하기</li></ol>'
            '<h3>기기 환경에 따라 (지도서 159쪽)</h3><ul><li>교사용 기기에 행성별 폴더를 만들어 학생이 찾은 사진을 모아 함께 학습시킬 수 있습니다.</li><li>어려우면 사진을 미리 찾아 오는 과제를 냅니다.</li></ul>')},
  {'k': 'lab', 't': '행성 그리기', 'routine': '행성 그리고 사진 찍기', 'min': 18, 'hd': '행성의 특징이 드러나게 그려요',
   'ask': '그리고 싶은 행성을 비밀로 정하고, 색깔·무늬·고리가 잘 드러나게 그려요.',
   'list': ['① 그릴 행성을 정해요. (친구에게는 비밀!)', '② 색깔·무늬·고리를 떠올려 계획을 써요.', '③ 종이에 크게 그리고 색칠해요.', '④ 그림만 나오게 사진을 찍어 저장해요.', '⑤ 그림 뒤에 행성 이름을 써요.'],
   'safe': ['그림에 행성 이름을 쓰지 않아요.'],
   'table': {'corner': '그림 계획', 'cols': ['나타낼 특징'], 'rows': ['색깔', '무늬', '고리', '바탕색'], 'ph': ['어떻게 그릴까요?'], 'note': '「실험관찰」 14쪽에 그려도 돼요.'},
   'note': ('<h3>교과서 활동 (「과학」 33쪽 해 보기 1·2)</h3><p>각자 그리고 싶은 행성을 정해 그리고, 완성한 그림을 촬영해 저장합니다.</p>'
            '<h3>지도 길잡이</h3><ul><li>행성의 표면적인 특징을 잘 나타내게 안내합니다(162쪽). 그리기 어려워하면 「과학」 24~25쪽 그림을 다시 봅니다(160쪽).</li><li>비밀로 그리기, 뒤에 이름 쓰기, 바탕색 정하기는 이 자료에서 더한 것입니다. 학습시킨 사진의 바탕이 대부분 검은색이므로 바탕색에 따라 답이 달라질 수 있습니다.</li></ul>')},
  {'k': 'pgrid', 't': '예상하기', 'min': 4, 'g': 'guess', 'hd': '모둠원과 인공지능은 알아맞힐까요?',
   'ask': '그림을 ①~④번으로 정해요. 모둠원과 인공지능이 맞힐지 칸을 눌러 예상해요.',
   'ph': '~번 그림은 ~일 것 같아요. 왜냐하면 ~',
   'tip': '그림이 넷보다 적으면 남는 줄은 비워 두어요.',
   'note': ('<h3>발문 (이 자료에서 더함)</h3><ul><li>친구들은 맞히는데 인공지능은 못 맞힐 것 같은 그림이 있나요? 왜 그런가요?</li></ul>'
            '<h3>진행 팁</h3><p>행성 이름을 말하지 않고 그림 번호로만 이야기하게 하세요. 그린 사람은 자기 그림의 답을 말하지 않습니다.</p>')},
  {'k': 'lab', 't': '그림 문제 내기', 'routine': '모둠원과 인공지능에게 문제 내기', 'min': 18, 'hd': '친구와 인공지능에게 그림 문제를 내요',
   'ask': '먼저 모둠원에게 묻고, 그다음 인공지능에게 물어요. 대답을 표에 그대로 써요.',
   'list': ['① 그림을 보여 주고 모둠원의 대답을 들어요.', '② 그렇게 생각한 까닭을 물어봐요.', '③ 사진을 누리집에 올리거나 카메라에 비춰요.', '④ 가장 높게 나온 이름과 값(%)을 써요.', '⑤ 그림 뒤의 이름과 견줘요.'],
   'safe': ['인공지능의 답이 맞는지 꼭 확인해요.', '친구의 그림을 놀리지 않아요.'],
   'table': {'corner': '그림', 'cols': ['그린 행성', '모둠원의 대답', '인공지능의 대답', '값(%)'], 'rows': ['①번', '②번', '③번', '④번'], 'ph': ['나중에 써요', '행성 이름', '행성 이름', '숫자']},
   'note': ('<h3>교과서 활동 (「과학」 33쪽 해 보기 3 · 나누기 1 · 「실험관찰」 15쪽)</h3><ul><li>저장한 그림을 누리집에 올리거나 카메라에 비추어 미리 보기로 분류 결과를 확인합니다(지도서 160쪽 지도 길잡이 3).</li><li>모둠원의 대답이 같으면 그렇게 생각한 까닭을, 다르면 다른 까닭을 이야기합니다(160쪽).</li></ul>'
            '<h3>왜 모둠원에게 먼저 묻나요? (이 자료)</h3><p>인공지능의 답을 먼저 보면 따라 말할 수 있기 때문입니다. 교과서에서는 인공지능에게 먼저 문제를 냅니다.</p>'
            '<h3>기기가 한 대일 때</h3><p>모둠원에게 묻는 활동을 먼저 하면서, 모둠별로 차례대로 인공지능에게 문제를 냅니다.</p>')},
  {'k': 'board', 't': '자료판', 'min': 5, 'g': 'guess', 'hd': '맞힌 결과를 모아요',
   'ask': '모둠 단추를 누르고 결과를 넣어요. 인공지능이 가장 높게 답한 값도 써요.',
   'note': ('<h3>반 전체를 본 뒤 발문</h3><ul><li>모둠원과 인공지능 가운데 누가 더 많이 맞혔나요?</li><li>값(%)이 높은데 틀린 그림이 있었나요? 인공지능의 답을 그대로 믿어도 될까요?</li></ul>'
            '<h3>지도 길잡이</h3><p>모둠마다 학습시킨 사진과 그림이 달라 결과가 다른 것이 당연합니다. 그림의 번호가 같다고 같은 행성은 아닙니다. 정해진 정답은 없습니다.</p>')},
  {'k': 'gcmp', 't': '예상과 결과 비교', 'min': 3, 'g': 'guess', 'hd': '예상과 결과를 견주어 봐요',
   'ask': '초록 칸은 예상과 같은 칸, 주황 칸은 다른 칸이에요. 우리 모둠 그림에서 다른 까닭을 써서 붙여요.',
   'f': ['인공지능이 ~번 그림을 ~ 줄 알았는데 ~', '모둠마다 ~이 달랐어요. ~ 때문인 것 같아요.'],
   'note': ('<h3>발문</h3><ul><li>인공지능이 헷갈린 그림은 어떤 점이 부족했을까요? 색깔, 무늬, 고리 가운데 무엇을 고치면 좋을까요?</li></ul>'
            '<h3>시간이 남으면</h3><p>그림을 고쳐 한 번 더 물어보거나, 사진을 더 모아 다시 학습시켜 봅니다. 사진 자료가 많으면 더 잘 맞힙니다(지도서 161쪽).</p>')},
  {'k': 'claim', 't': '근거로 결론', 'min': 4, 'g': 'guess', 'hd': '잘 알아맞힌 그림은 어떤 점이 달랐나요?',
   'ask': '근거 단추를 누르고, 어떤 그림을 잘 알아맞혔는지 결론을 써요.',
   'f1': '우리 반 결과를 보니', 'f2': '그래서', 'ph': '~을 잘 나타낸 그림은 ~. 인공지능의 답은 ~',
   'btn': '교과서 도우미와 비교하기', 'bookLabel': '교과서 도우미', 'src': '「과학」 33쪽',
   'book': '인공지능의 답변에만 의존하지 않습니다. 인공지능이 답변한 정보가 맞는지 확인합니다.',
   'note': ('<h3>교과서 활동 (「과학」 33쪽 나누기 2·3 · 「실험관찰」 15쪽)</h3><p>인공지능과 모둠원의 대답을 견주고 내 그림에서 잘 표현한 점을 이야기합니다. 같은 행성을 그린 다른 모둠의 그림에서도 잘 표현한 점을 찾습니다.</p>'
            '<h3>예상 반응 (지도서 160쪽)</h3><ul><li>목성 표면의 줄무늬를 잘 표현했습니다. 토성의 고리를 잘 표현했습니다.</li></ul>'
            '<h3>지도 길잡이</h3><p>자료판만으로는 ‘어떤 특징’인지 알 수 없으니, 「실험관찰」 15쪽에 쓴 대답과 그림을 함께 보며 쓰게 하세요. ‘함께 평가하기’(15쪽)도 합니다.</p>')},
  {'k': 'check', 't': '개념 확인', 'min': 3, 'hd': '확인해 봐요', 'ask': '문제를 읽고 알맞은 답을 눌러요.',
   'items': [
     {'q': '뚜렷한 고리가 있는 행성을 그렸어요. 어떤 행성일까요?', 'o': ['토성', '화성', '금성'], 'a': 0, 'w': '토성은 연한 갈색이고 고리가 뚜렷하게 보여요. (「과학」 25쪽)'},
     {'q': '전체적으로 붉게 보이는 행성은?', 'o': ['화성', '해왕성', '천왕성'], 'a': 0, 'w': '화성은 전체적으로 붉게 보여요. (「과학」 24쪽)'},
     {'q': '인공지능의 답을 대하는 태도로 알맞은 것은?', 'o': ['맞는지 확인해요.', '언제나 그대로 믿어요.', '값이 높으면 확인하지 않아요.'], 'a': 0, 'w': '인공지능이 답변한 정보가 맞는지 확인해요. (「과학」 33쪽)'},
   ],
   'note': ('<h3>근거</h3><p>1·2번 「과학」 24~25쪽 행성의 특징, 3번 「과학」 33쪽 도우미입니다. 이 차시에는 지도서 형성 평가가 따로 없어 이 자료에서 만든 문제입니다.</p>')},
 ],
},
]
