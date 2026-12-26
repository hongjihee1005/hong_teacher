#!/usr/bin/env python3
"""교과수학게임 첫 화면(project/mathgame/index.html) — 2026-12-26 '오락실 입구': 학년마다 색이 다른 게임기 여섯 대.

    python3 _build/mathgame/menu.py && python3 _build/theme/apply_theme.py project/mathgame/index.html

<!--mga--> 사이는 직접 고치지 말 것. 원래 학년 카드는 화면에서만 숨김(펼침 메뉴·개인 자료방이 읽음 — 지우지 말 것)."""
import base64, importlib.util, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/mathgame/index.html'
uri = lambda p: 'data:image/webp;base64,' + base64.b64encode((HERE / p).read_bytes()).decode()
SHOW = {1: 'balloon', 2: 'mole', 3: 'door', 4: 'invader', 5: 'ox', 6: 'boss'}
CSS = '''
#Z body main:has(>#mga)>*:not(#mga):not(footer):not(.hj-hero){display:none!important}
#Z body main:has(>#mga){max-width:none!important;width:auto!important;padding:0!important;display:flex;flex-direction:column}
#Z body main:has(>#mga)>.hj-hero{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;clip-path:inset(50%)}
&{position:relative;overflow:hidden;min-height:calc(100dvh - 124px);display:grid;align-content:center;padding:clamp(20px,4vh,52px) clamp(14px,2.6vw,52px) clamp(26px,5vh,60px);background:#FBEFE0;isolation:isolate}
#Z body main:has(>#mga)>footer{margin-top:0!important}
&::before{content:"";position:absolute;z-index:-1;left:50%;bottom:0;width:240vw;height:36%;transform-origin:50% 100%;transform:translateX(-50%) perspective(420px) rotateX(44deg);background:repeating-conic-gradient(#EBC9A4 0 25%,#FFF8EC 0 50%) 50% 0/150px 104px}
& *{box-sizing:border-box}
& h2{margin:0 0 clamp(16px,3.4vh,38px);padding:0;font-size:clamp(34px,4.2vw,70px)!important;font-weight:850;letter-spacing:-.05em;line-height:1.1;color:#3B1D12;text-align:center;display:block}& h2::before,& h2::after{content:none}
& nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(8px,1.3vw,26px);max-width:1640px;width:100%;margin:0 auto}
& a{position:relative;display:block;aspect-ratio:760/1226;container-type:inline-size;color:#2B2320;text-decoration:none;border-radius:14px;transition:transform .16s}
& a>img:first-child{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 12px 9px rgba(60,30,20,.3))}
& a>span{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);display:grid;place-items:center;overflow:hidden}
& .m{@m;font-size:11.5cqw;font-weight:850;letter-spacing:-.05em;color:#3B1D12;white-space:nowrap}
& .s{@s;border-radius:1.6cqw;box-shadow:inset 0 0 0 1px #000}& .s img{width:100%;height:100%;object-fit:cover;filter:brightness(.82);transition:filter .16s,transform .3s}
& .g{@g;font-size:6.6cqw;font-weight:850;color:#5E0B06}
& .p{@p;align-content:center;padding:0 5cqw;font-size:clamp(13px,6.5cqw,19px);font-weight:700;letter-spacing:-.055em;line-height:1.36;text-align:center;text-wrap:balance;color:#4A3F36}
& a:hover{transform:translateY(-8px)}& a:hover .s img{filter:none;transform:scale(1.05)}
& a.me::after{content:"";position:absolute;left:18%;right:18%;bottom:-13px;height:6px;border-radius:6px;background:#3B1D12}
& a:focus-visible{outline:4px solid #3B1D12;outline-offset:4px}
@media (max-width:900px){& nav{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 16px}}
@media (max-width:480px){& nav{grid-template-columns:repeat(2,minmax(0,1fr))}&{padding-left:18px;padding-right:18px}}
@media (prefers-reduced-motion:reduce){& *{transition:none!important}}
'''
WHAT = {1: '받아올림, 두 자리 수, 세 수의 계산', 2: '받아올림, 받아내림, 곱셈구구', 3: '덧셈과 뺄셈, 곱셈, 나눗셈, 분수와 소수', 4: '큰 수, 각도, 분수와 소수의 덧셈', 5: '약수와 배수, 통분, 분수와 소수의 곱셈', 6: '나눗셈, 비율, 부피, 원의 넓이'}

def main():
    s = o = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--mga-->.*?<!--/mga-->\n?', '', s, flags=re.S); R = json.loads((HERE / 'cabinet/rects.json').read_text())
    css = CSS
    for t, k in (('@m', 'mar'), ('@s', 'scr'), ('@g', 'go'), ('@p', 'plate')): css = css.replace(t + ';', '--x:%s%%;--y:%s%%;--w:%s%%;--h:%s%%;' % tuple(R[k]))
    Z = 'html:not(#z1):not(#z2):not(#z3)'; css = re.sub(r'&(?=[ .{:])', Z + ' body main>#mga', css.replace('#Z', Z))
    cab = ''.join(f'<a href="g{g}.html" data-g="{g}"><img src="{uri(f"cabinet/g{g}.webp")}" width="760" height="1226" alt=""><span class="m">{g}학년</span><span class="s"><img src="{uri(f"shots/{SHOW[g]}.webp")}" width="640" height="400" alt=""></span><span class="g" aria-hidden="true">시작</span><span class="p">{WHAT[g]}</span></a>\n' for g in range(1, 7))
    blk = (f'<!--mga--><style>{css}</style>\n<div id="mga"><h2>교과수학게임</h2><nav aria-label="학년 고르기">\n{cab}</nav></div>'
           "<script>try{var g=localStorage.getItem('hj-grade');if(/^[1-6]$/.test(g))document.querySelector('#mga a[data-g=\"'+g+'\"]').className='me'}catch(e){}</script><!--/mga-->\n")
    m = re.search(r'<!--/hj-hero-->\n?', s); s = s[:m.end()] + blk + s[m.end():]
    if s != o: OUT.write_text(s, encoding='utf-8')
    print('교과수학게임 첫 화면', len(blk) // 1024, 'KB')
if __name__ == '__main__': main()
