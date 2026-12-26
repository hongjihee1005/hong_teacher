"""학교 뒤 배경: 학교마다 옅은 하늘빛에서 땅빛으로 이어지는 색만(2026-12-26 선생님 '너무 조잡한 느낌').
언덕·건물·구름·떨어지는 잎·별을 뒤에 다시 넣지 말 것 — 학교 하나가 주인공."""
W = {   # 하늘 위, 하늘 아래, 땅 앞
    'a': ('#D6E6F0', '#F1F5F6', '#DFE8D8'),
    'b': ('#DDE4EA', '#F7F2EA', '#E8DFCF'),
    'c': ('#CFE0EC', '#F0F5F8', '#DDE6DA'),
    'd': ('#D5D8EC', '#F4F0F6', '#DDDDEB'),
    'e': ('#D3E3DA', '#F3F5EC', '#D6E1CB'),
    'f': ('#DCE3EA', '#F8F2EE', '#E1DFD1'),
}
def css():
    o = '.hm .hm-pic,.hm .hm-pan{background:none}.hm-far,.hm-air{display:none!important}'
    for k, (t, m, g) in W.items():
        # 넓은 화면은 하늘과 땅이 오른쪽 글 자리까지 이어짐(흰 바탕이면 세로로 잘려 보임), 휴대폰은 그림 아래로 이어지다 흰색으로
        o += f'@media(min-width:1180px){{.hm[data-s="{k}"]{{background:linear-gradient({t},{m} 72%,{g})}}}}@media(max-width:1179px){{.hm[data-s="{k}"] .hm-pic{{background:linear-gradient({t},{m} 74%,{g})}}.hm[data-s="{k}"] .hm-pan{{background:linear-gradient({g},#fff 130px)}}}}'
        o += f'.hm[data-s="{k}"] .hm-sc::before{{display:none}}\n'
        o += f'.hm-ls [data-s="{k}"] i{{background:linear-gradient({t},{m} 70%,{g})}}\n'
    return o
