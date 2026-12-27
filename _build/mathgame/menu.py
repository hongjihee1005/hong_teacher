#!/usr/bin/env python3
"""교과수학게임 첫 화면(project/mathgame/index.html) — 2026-12-26 학년 여섯 칸 그림판(학년 쪽의 '입체 그림판'과 같은 모양).

    python3 _build/mathgame/menu.py && python3 _build/theme/apply_theme.py project/mathgame/index.html

<!--mga--> 사이는 직접 고치지 말 것. 원래 학년 카드는 화면에서만 숨김(펼침 메뉴·개인 자료방이 읽음 — 지우지 말 것)."""
import base64, importlib.util, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/mathgame/index.html'
uri = lambda p: 'data:image/webp;base64,' + base64.b64encode((HERE / p).read_bytes()).decode()
# 학년 → (바탕색, 글자색, 그림, 배우는 계산)
G = {1: ('#FFD0BF', '#1D2230', 'balloon', '10까지의 덧셈부터 두 자리 수까지'), 2: ('#CBE9A9', '#1D2230', 'mole', '받아올림, 받아내림, 곱셈구구'), 3: ('#C9E2FF', '#1D2230', 'snake', '곱셈, 나눗셈, 분수와 소수'),
     4: ('#FFE59A', '#1D2230', 'tug', '큰 수, 각도, 분수와 소수의 덧셈'), 5: ('#E3D6FF', '#1D2230', 'boss', '약수와 배수, 통분, 소수의 곱셈'), 6: ('#28336E', '#FFFFFF', 'rocket', '나눗셈, 비율, 부피, 원의 넓이')}
CSS = """
#Z body main:has(>#mga)>*:not(#mga):not(footer):not(.hj-hero){display:none!important}
#Z body main:has(>#mga){max-width:none!important;width:auto!important;padding:0!important;display:flex;flex-direction:column}
#Z body main:has(>#mga)>.hj-hero{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;clip-path:inset(50%)}
#Z body main:has(>#mga)>footer{margin-top:0!important}
& *{box-sizing:border-box}
& h2{display:block;margin:0;padding:clamp(16px,2.6vh,28px) clamp(18px,2.6vw,48px);font-size:clamp(30px,2.9vw,48px)!important;font-weight:850;letter-spacing:-.055em;line-height:1.2;color:#1D2230;background:#fff}& h2::before,& h2::after{content:none}
& nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:clamp(230px,calc((100dvh - 198px)/2),440px)}
& a{position:relative;overflow:hidden;container-type:size;background:var(--b);color:var(--t);text-decoration:none}
& a img{position:absolute;right:2%;bottom:3%;width:62%;height:80%;object-fit:contain;object-position:100% 100%;transition:transform .2s}
& a:hover img{transform:scale(1.06) translateY(-2%)}
& a b{position:absolute;left:clamp(16px,6cqw,38px);top:clamp(10px,5cqh,26px);font-size:clamp(30px,10cqw,58px);font-weight:850;letter-spacing:-.06em;line-height:1.1}
& a b i{font-style:normal;font-size:1.75em;letter-spacing:-.04em}
& a span{position:absolute;left:clamp(16px,6cqw,38px);top:calc(clamp(10px,5cqh,26px) + clamp(62px,21cqw,118px));width:39%;text-wrap:balance;font-size:clamp(16px,3.9cqw,22px);font-weight:700;letter-spacing:-.045em;line-height:1.35;word-break:keep-all}
& a em{display:none;position:absolute;right:16px;top:16px;padding:3px 11px;border-radius:8px;background:#fff;color:#1D2230;font-style:normal;font-weight:800;font-size:16px}& a.me em{display:block}
& a:focus-visible{outline:5px solid #1D2230;outline-offset:-5px}
@media (max-width:820px){& nav{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:clamp(210px,30vw,300px)}}
@media (max-width:560px){& nav{grid-template-columns:minmax(0,1fr);grid-auto-rows:190px}}
@media (prefers-reduced-motion:reduce){& *{transition:none!important}}
"""

def main():
    s = o = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--mga-->.*?<!--/mga-->\n?', '', s, flags=re.S)
    Z = 'html:not(#z1):not(#z2):not(#z3)'; css = re.sub(r'&(?=[ .{:])', Z + ' body main>#mga', CSS.replace('#Z', Z))
    a = ''.join(f'<a href="g{g}.html" data-g="{g}" style="--b:{b};--t:{t}"><img src="{uri(f"art3d/img/{p}.webp")}" width="420" height="330" alt=""><b><i>{g}</i>학년</b><span>{w}</span><em>지난번 학년</em></a>\n' for g, (b, t, p, w) in G.items())
    blk = (f'<!--mga--><style>{css}</style>\n<div id="mga"><h2>교과수학게임</h2><nav aria-label="학년 고르기">\n{a}</nav></div>'
           "<script>try{var g=localStorage.getItem('hj-grade');if(/^[1-6]$/.test(g))document.querySelector('#mga a[data-g=\"'+g+'\"]').className='me'}catch(e){}</script><!--/mga-->\n")
    m = re.search(r'<!--/hj-hero-->\n?', s); s = s[:m.end()] + blk + s[m.end():]
    if s != o: OUT.write_text(s, encoding='utf-8')
    print('교과수학게임 첫 화면', len(blk) // 1024, 'KB')
if __name__ == '__main__': main()
