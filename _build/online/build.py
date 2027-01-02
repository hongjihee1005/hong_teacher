"""온라인 배움터(online/index.html, 2026-12-27 선생님 요청): 학교 바깥 팻말 '체험관'이 여는 쪽. python3 -B _build/online/build.py
새로 넣을 것(수학문화관 등, 공개하실 때)은 HALLS에 한 묶음만 더하면 화면이 저절로 나눠짐 — 그리고 index.html의 숨긴 카드 묶음(bn-f)에도 한 줄. HTML 직접 고치지 말 것."""
import base64, json, re, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent; ROOT = H.parents[1]; OUT = ROOT / 'online/index.html'
P3 = '../project/play3d/'
# (열쇠, 이름, 한마디, 주소, 바탕색, 그림들, 바로 가는 곳 [(묶음, [(이름, 주소)…])…])
HALLS = [
    ('tube', '유튜브 영상', '한 편에 몇 분, 배운 것을 영상으로 다시 봐요.', '../youtube/index.html', '#FFD0C2', ['tv.webp'],
     [('수학', [(f'{g}학년', f'../grade{g}/math/videos/index.html') for g in range(1, 7)]),
      ('과학', [(f'{g}학년', f'../grade{g}/science/videos/index.html') for g in (3, 4, 5)]),
      ('사회', [('3학년', '../grade3/social/videos/index.html'), ('4학년', '../grade4/social/videos/index.html'), ('초등역사', '../common/history/index.html')])]),
    ('three', '3D 체험관', '입체 놀이와 방탈출에서 직접 움직여 봐요.', P3 + 'index.html', '#BFE3EE', [P3 + f'img/{k}.webp' for k in ('world', 'balloon', 'robot', 'forest')],
     [('학년', [(f'{g}학년', f'{P3}index.html#g{g}') for g in range(1, 7)]),
      ('과목', [('수학', P3 + 'index.html#all-math'), ('과학', P3 + 'index.html#all-science'), ('국어, 영어', P3 + 'index.html#all-lang'), ('사회', P3 + 'index.html#all-social'), ('예술', P3 + 'index.html#all-art')]),
      ('방탈출', [('서른한 방', P3 + 'index.html#all-escape')])]),
    # 차근차근 시리즈(2027-01-02 선생님 요청 '다 넣어줘'): 묶음과 차례는 common/steps와 같게(_build/home/prog.py의 ST·STK·STS) — 빠진 묶음이 있으면 main()이 멈춤
    ('steps', '차근차근 시리즈', '목소리를 들으며 그림으로 하나씩 익혀요.', '../common/steps/index.html', '#F7E0A0', [f'../img/home/p-{k}.webp' for k in ('clock', 'frac', 'light', 'map')],
     [('수학', [('분수', '../grade3/math/fraction/index.html'), ('곱셈', '../grade3/math/multiply/index.html'), ('나눗셈', '../grade3/math/divide/index.html'), ('소수', '../grade4/math/decimal/index.html'), ('약분과 통분', '../grade5/math/reduce/index.html'), ('분수의 계산', '../grade5/math/fraccalc/index.html'), ('시각과 시간', '../grade4/math/time/index.html')]),
      ('과학', [('하늘', '../grade6/science/sky/index.html'), ('힘과 빠르기', '../grade6/science/force/index.html'), ('빛과 소리', '../grade6/science/light/index.html'), ('생물과 우리 몸', '../grade6/science/life/index.html'), ('땅과 날씨', '../grade6/science/land/index.html'), ('물질의 상태', '../grade6/science/matter/index.html'), ('용액', '../grade6/science/solution/index.html'), ('전기와 자석', '../grade6/science/elec/index.html'), ('열과 연소', '../grade6/science/heat/index.html')]),
      ('사회', [('지도', '../grade4/social/map/index.html')])]),
]
def main():
    s = (ROOT / '_build/play3dhub/page.html').read_text('utf-8')
    a, b = s.index('<nav class="crumb">'), s.index('<footer class="hjfoot">')
    secs = ''.join(f'<section class="h h-{k}" style="--c:{c}"><a class="m" href="{u}"><strong>{n}</strong><small>{d}</small><span class="p">' + ''.join(f'<img src="{i}" alt="" loading="eager">' for i in im) + '</span></a><div class="l">'
                   + ''.join(f'<p><b>{t}</b>' + ''.join(f'<a href="{v}">{x}</a>' for x, v in q) + '</p>' for t, q in L) + '</div></section>' for k, n, d, u, c, im, L in HALLS)
    for _, _, _, u, _, im, L in HALLS:
        for v in [u, *im, *(v for _, q in L for _, v in q)]: assert (OUT.parent / v.split('#')[0]).resolve().exists(), v
    sys.path.insert(0, str(ROOT / '_build/home')); import prog; want = {x[0] + '/index.html' for l in (prog.ST, prog.STK, prog.STS) for x in l}; have = {v[3:] for h in HALLS if h[0] == 'steps' for _, q in h[6] for _, v in q}
    assert want and want == have, ('차근차근 시리즈와 다름', want ^ have)
    s = s[:a] + '<nav class="crumb"><a class="back" href="../index.html">🏠 초등교사 홍지희</a></nav>\n<h1>온라인 배움터</h1>\n<p class="sub">영상으로 보고, 입체로 움직여 보고, 차근차근 익히는 곳이에요.</p>\n<div id="ol"><strong class="t">온라인 배움터</strong><div class="r">' + secs + '</div></div>\n' + s[b:]
    ff = base64.b64encode((ROOT / '_build/play3d/fonts/su-h.woff2').read_bytes()).decode()
    css = f'@font-face{{font-family:oF;font-display:swap;src:url(data:font/woff2;base64,{ff}) format("woff2")}}\n' + re.sub(r'&(?=[ >.{:\[])', 'html:not(#z1):not(#z2):not(#z3) body main>#ol', (H / 'page.css').read_text('utf-8'))
    s = s.replace('@CSS@', css).replace('id="d3-css"', 'id="ol-css"').replace('<script>@JS@</script>', '').replace('3D 체험관 · 교육 프로그램 ·', '온라인 배움터 ·').replace('둘러보고 움직이며 배우는 입체 놀이 자료입니다.', '영상과 입체 놀이, 차근차근 시리즈를 모은 곳입니다.')
    OUT.write_text(s, 'utf-8'); subprocess.run([sys.executable, '-B', str(ROOT / '_build/theme/apply_theme.py'), str(OUT)], check=True); print('온라인 배움터', len(HALLS), '관')
if __name__ == '__main__': main()
