"""사고력 수학 메뉴의 그림 일곱(2026-12-26): 영역마다 실제 문제에서 가져온 장면을 색연필로 그린 듯이. 한 그림은 250×170 안."""
import math
P = '#4A4640'
def T(x, y, s, z=44, a='middle'): return f'<text x="{x}" y="{y}" font-size="{z}" fill="{P}" text-anchor="{a}">{s}</text>'
def ln(d, c=P, w=2.8, fl='none'): return f'<path d="{d}" fill="{fl}" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def pattern(c):   # 바둑돌 정사각형 1·4·9·16
    return ''.join(f'<circle cx="{x + j * 21}" cy="{142 - i * 21}" r="8" fill="{c}"/>' for n, x in [(1, 12), (2, 44), (3, 98), (4, 174)] for i in range(n) for j in range(n))
def blank(c):     # 벌레가 숫자를 갉아 먹은 셈
    s = T(112, 48, '□ 8') + T(112, 100, '+ 4 □') + ln('M44 116H172') + T(112, 160, '7 5')
    return s + ''.join(f'<circle cx="{182 + i * 15}" cy="{38 - (i % 2) * 7}" r="10.5" fill="{c}"/>' for i in range(4)) + f'<circle cx="230" cy="28" r="2.2" fill="#fff"/>' + ln('M228 21l2-9M235 23l6-7', c, 2.4)
def logic(c):     # 키 견주기
    s = ''
    for x, h, k in [(28, 78, .38), (98, 112, .66), (168, 146, 1)]:
        s += f'<g opacity="{k}" fill="{c}"><rect x="{x}" y="{166 - h + 40}" width="46" height="{h - 40}" rx="16"/><circle cx="{x + 23}" cy="{166 - h + 19}" r="19"/></g>'
    return s + T(232, 62, '?', 48)
def count(c):     # 가장 짧은 길
    s = ''.join(ln(f'M36 {24 + i * 43}H208') for i in range(4)) + ''.join(ln(f'M{36 + i * 43} 24V153') for i in range(5))
    return s + ln('M36 153V110H79V67H165V24H208', c, 8) + f'<circle cx="36" cy="153" r="10" fill="{c}"/><circle cx="208" cy="24" r="10" fill="{c}"/>'
def shape(c):     # 크고 작은 삼각형
    return ln('M124 10L220 164H28Z', P, 2.8, c + '26') + ln('M92 61.3H156L124 112.7Z', c, 2.8, c) + ln('M92 61.3H156M60 112.7H188M60 112.7L92 164M92 61.3L156 164M156 61.3L92 164M188 112.7L156 164')
def clock(c):     # 두 바늘 사이의 각
    s = f'<circle cx="124" cy="88" r="76" fill="#fff" stroke="{P}" stroke-width="3.2"/><path d="M124 88V28A60 60 0 0 1 184 88Z" fill="{c}" opacity=".4"/>'
    for i in range(12):
        a = i * math.pi / 6; s += ln(f'M{124 + 64 * math.sin(a):.1f} {88 - 64 * math.cos(a):.1f}L{124 + 70 * math.sin(a):.1f} {88 - 70 * math.cos(a):.1f}', P, 3)
    return s + ln('M124 88V30', P, 5) + ln('M124 88H164', P, 7.5)
def strategy(c):  # 닭과 토끼
    hen = (ln('M50 142v16M62 142v16M50 158h8M62 158h8', '#D28E2C', 3) + ln('M26 112Q18 96 22 86Q34 92 42 100Q56 108 66 94Q66 70 80 70Q94 70 94 84Q94 134 58 142Q30 142 26 112Z', P, 2.8, '#fff') + f'<path d="M73 71q0-10 6-8 3-6 7-1 6-2 5 8z" fill="#C9503F"/><path d="M94 82l12 4-12 5z" fill="#E2A33B"/><circle cx="84" cy="83" r="2.4" fill="{P}"/>' + ln('M42 112Q54 122 66 110'))
    rab = (ln('M138 140v18M150 142v16M176 142v16M188 138v20', P, 7) + ln('M138 140v18M150 142v16M176 142v16M188 138v20', '#fff', 2) + f'<circle cx="126" cy="122" r="9" fill="#fff" stroke="{P}" stroke-width="2.8"/>' + ln('M130 124Q134 102 164 102Q198 102 198 124Q196 146 164 146Q134 146 130 124Z', P, 2.8, '#fff')
           + ln('M192 72Q184 40 192 34Q202 40 201 70', P, 2.8, '#fff') + ln('M205 70Q204 38 213 34Q221 42 213 74', P, 2.8, '#fff') + ln('M183 92Q183 70 203 70Q224 70 224 92Q222 112 203 112Q185 112 183 92Z', P, 2.8, '#fff') + f'<circle cx="209" cy="89" r="2.6" fill="{P}"/><circle cx="222" cy="95" r="2.8" fill="#D98A86"/>')
    return hen + rab + T(118, 62, '?', 48)
PENCIL = '<g transform="translate(66 142) rotate(-32)"><path d="M0 0h140v24H0z" fill="#E9BE5B"/><path d="M0 8.500h140v7H0z" fill="#DBA63C"/><path d="M0 0L-38 12 0 24z" fill="#F1DDBB"/><path d="M-26 8.200L-38 12-26 15.800z" fill="#4A4640"/><path d="M140 0h18v24h-18z" fill="#BFC4C7"/><path d="M158 0h20q8 0 8 12t-8 12h-20z" fill="#DE958C"/></g>'
