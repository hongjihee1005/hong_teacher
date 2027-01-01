"""업무 도구 그림(2026-12-26). 도구가 실제로 하는 일을 그대로 그림: 반 판·장부·판정·달성 고리·책장. 320×200, 색은 도구 색(tool 색 묶음 C)"""
# 열쇠: (진한 색, 바탕, 옅은 바탕, 어두운 화면에서 글자 색, 어두운 바탕)
C = dict(today=('#2C4A6B', '#E9EDF1', '#F6F8FA', '#A9C6E6', '#1C2631'), assign=('#1D5B4B', '#CFE5DA', '#EFF6F2', '#8FD0B8', '#1A2B26'),
         budget=('#7A4A12', '#F6DFB4', '#FCF6EA', '#EDC07C', '#2E2618'), disease=('#9A2F3F', '#F8D6D3', '#FDF2F0', '#F2A5A8', '#311E21'),
         training=('#4B3F8F', '#DDD9F5', '#F5F4FC', '#BDB4F2', '#23203A'), private=('#2B3036', '#D9D6CE', '#F5F4F0', '#D3CFC4', '#26272A'),
         todo=('#1F6B4A', '#D5E8C8', '#F4F9F0', '#9AD6A9', '#1D2B20'))
def _r(x, y, w, h, f, r=4, e=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"{e}/>'
def _t(x, y, s, t, f='#23282F', w=700, a='start'): return f'<text x="{x}" y="{y}" font-size="{s}" font-weight="{w}" fill="{f}" text-anchor="{a}">{t}</text>'

def assign():
    P = ['#F2A79A', '#F6CF73', '#8FC7A8', '#92B9E3']; g = [[0, 1, 2, 3], [1, 2, 3, 0], [2, 3, 0, None], [3, 0, 1, 2]]; h = ''
    for i in range(4):
        x = 14 + i * 74; h += _r(x, 26, 68, 160, '#fff', 8) + _t(x + 10, 47, 14, f'{i+1}반', '#1D5B4B', 800)
        for j, c in enumerate(g[i]):
            y = 58 + j * 30
            if c is None: h += f'<rect x="{x+7}" y="{y}" width="54" height="23" rx="5" fill="none" stroke="#1D5B4B" stroke-width="1.6" stroke-dasharray="4 4"/>'
            else: h += _r(x + 7, y, 54, 23, P[c], 5) + _r(x + 14, y + 9, 24 + (i * j * 5) % 14, 5, '#23282F', 2.5, ' opacity=".55"')
    h += '<g transform="rotate(-7 205 150)">' + _r(174, 132, 62, 27, '#F6CF73', 6, ' stroke="#1D5B4B" stroke-width="2"') + _r(183, 143, 34, 6, '#23282F', 3, ' opacity=".6"') + '</g>'
    return h + '<path d="M226 158l3 23 5.500-6.500 8.500-.5z" fill="#23282F" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'
def budget():
    h = '<g transform="rotate(-3 160 110)">' + _r(48, 18, 176, 176, '#fff', 4) + _r(48, 18, 176, 26, '#7A4A12', 4) + _t(60, 36, 13, '2027 예산요구서', '#fff')
    for i, (a, b) in enumerate([(62, '900,000'), (80, '300,000'), (54, '2,400,000'), (72, '1,312,500'), (46, '500,000')]):
        y = 66 + i * 26; h += _r(60, y - 7, a, 6, '#8E8375', 3) + _t(212, y, 12, b, '#23282F', 700, 'end') + f'<path d="M58 {y+8}H214" stroke="#E6DCC8"/>'
    h += '</g>'
    for y, a, f in ((64, 58, '#F0B44A'), (112, 70, '#F7D27F'), (152, 48, '#F0B44A')): h += f'<path d="M232 {y}h{a}v25h-{a}l-10-12.500z" fill="{f}"/>' + _r(240, y + 10, a - 18, 5, '#7A4A12', 2.5)
    return h
def disease():
    return (_r(24, 30, 272, 52, '#fff', 12, ' stroke="#23282F" stroke-width="2.500"') + _t(44, 65, 24, 'B01.9', '#23282F', 800) + '<path d="M122 44v25" stroke="#9A2F3F" stroke-width="2.500"/>' + _r(232, 38, 56, 36, '#9A2F3F', 8) +
            '<circle cx="257" cy="54" r="7" fill="none" stroke="#fff" stroke-width="3"/><path d="M262 59l7 7" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
            _r(24, 96, 272, 84, '#9A2F3F', 12) + _t(44, 142, 34, '제2급', '#fff', 800) + _t(44, 165, 14, '수두', '#fff', 600) +
            '<g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"><circle cx="246" cy="138" r="20"/><path d="M246 118v-9M246 158v9M226 138h-9M266 138h9M232 124l-6-6M260 152l6 6M260 124l6-6M232 152l-6 6"/></g><circle cx="240" cy="134" r="4" fill="#fff"/><circle cx="252" cy="143" r="5" fill="#fff"/>')
def training():
    return ('<circle cx="96" cy="102" r="62" fill="none" stroke="#fff" stroke-width="22"/><circle cx="96" cy="102" r="62" fill="none" stroke="#4B3F8F" stroke-width="22" stroke-dasharray="273 390" stroke-linecap="round" transform="rotate(-90 96 102)"/>' +
            _t(96, 113, 30, '70%', '#4B3F8F', 800, 'middle') + '<g transform="rotate(5 238 104)">' + _r(186, 42, 108, 124, '#fff', 4) + _t(240, 70, 15, '이수증', '#23282F', 800, 'middle') + _r(202, 82, 76, 5, '#B9B2DD', 2.5) + _r(202, 95, 60, 5, '#B9B2DD', 2.5) + _r(202, 108, 68, 5, '#B9B2DD', 2.5) +
            '<path d="M232 142l-6 20 10-5 10 5-6-20z" fill="#D9682F"/><circle cx="236" cy="136" r="12" fill="#F0A23C"/><circle cx="236" cy="136" r="6" fill="#fff"/></g>')
def private():
    h = _r(20, 20, 280, 164, '#6E563C', 6) + _r(28, 28, 264, 70, '#4C3A27', 2) + _r(28, 106, 264, 70, '#4C3A27', 2)
    B = [(34, 20, 58, '#C7503E'), (55, 14, 50, '#E3B04B'), (70, 24, 62, '#3F6E8C'), (95, 16, 54, '#EDE6D6'), (112, 20, 60, '#5F8A5A'), (133, 13, 48, '#C7503E'), (190, 22, 60, '#EDE6D6'), (213, 15, 52, '#3F6E8C'), (229, 22, 63, '#8A6BA8'), (252, 14, 50, '#E3B04B'), (267, 20, 58, '#5F8A5A')]
    for x, w, k, f in B: h += _r(x, 98 - k, w, k, f, 1.5) + _r(x, 98 - k + 9, w, 4, '#23282F', 0, ' opacity=".28"')
    for x, w, k, f in [(34, 58, 12, '#3F6E8C'), (38, 50, 11, '#E3B04B'), (31, 62, 13, '#C7503E')]:
        pass
    h += _r(36, 163, 62, 13, '#3F6E8C', 1.5) + _r(41, 151, 54, 12, '#E3B04B', 1.5) + _r(38, 139, 58, 12, '#C7503E', 1.5)
    for x, w, k, f in [(214, 20, 56, '#5F8A5A'), (235, 16, 60, '#EDE6D6'), (252, 21, 52, '#C7503E'), (274, 14, 58, '#3F6E8C')]: h += _r(x, 176 - k, w, k, f, 1.5) + _r(x, 176 - k + 9, w, 4, '#23282F', 0, ' opacity=".28"')
    return h + '<path d="M138 128v-14a18 18 0 0 1 36 0v14" fill="none" stroke="#D9D6CE" stroke-width="7"/>' + _r(126, 126, 60, 50, '#F0B44A', 8) + '<circle cx="156" cy="146" r="6.500" fill="#4C3A27"/><path d="M156 148v13" stroke="#4C3A27" stroke-width="5" stroke-linecap="round"/>'
def today():
    h = _r(60, 24, 200, 160, '#fff', 8) + _r(60, 24, 200, 34, '#2C4A6B', 8) + _r(60, 48, 200, 10, '#2C4A6B', 0) + _t(160, 47, 16, '오늘', '#fff', 800, 'middle')
    for i, w in enumerate((104, 80, 118)):
        y = 78 + i * 34; h += _r(78, y, 20, 20, '#2C4A6B' if i < 1 else '#fff', 5, ' stroke="#2C4A6B" stroke-width="2.500"') + _r(110, y + 7, w, 7, '#7D8894', 3.5)
    return h + '<path d="M82 88l5 5 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
def todo():
    h = ''
    for x, y, c, t in ((18, 24, '#3F7FD0', '캘린더'), (18, 84, '#2F9A63', '시트'), (18, 144, '#2F9A63', '시트')):   # 여러 곳의 할 일이 칠판 하나로
        h += _r(x, y, 86, 42, '#fff', 8) + _r(x + 10, y + 11, 20, 20, c, 4) + _t(x + 37, y + 27, 14, t)
        h += f'<path d="M110 {y+21}C132 {y+21} 126 104 148 104" fill="none" stroke="#1F6B4A" stroke-width="3" stroke-linecap="round"/>'
    h += _r(152, 20, 150, 168, '#C98A3E', 12) + _r(161, 29, 132, 150, '#1F5A41', 6)
    for i, w in enumerate((66, 52, 72, 46)):
        y = 44 + i * 33; h += f'<rect x="174" y="{y}" width="20" height="20" rx="5" fill="{"#fff" if i < 2 else "none"}" stroke="#fff" stroke-width="2.4"/>' + _r(204, y + 7, w, 6, '#fff', 3, ' opacity=".5"' if i < 2 else '')
        if i < 2: h += f'<path d="M178 {y+10}l5 5 8-9" fill="none" stroke="#1F5A41" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
    return h
F = dict(todo=todo, today=today, assign=assign, budget=budget, disease=disease, training=training, private=private)
def svg(k): return f'<svg class="w-art" viewBox="0 0 320 200" aria-hidden="true">{F[k]().replace(".500", ".5")}</svg>'
