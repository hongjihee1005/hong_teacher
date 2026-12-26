#!/usr/bin/env python3
"""속담·관용어·사자성어 메뉴(common/words/index.html) — 2026-12-26 재디자인: 말 하나를 크게 쓴 색 판 셋, 판 안에서 단계를 바로 고름.

    python3 _build/words/menu.py && python3 _build/theme/apply_theme.py common/words/index.html

이 기기에서 세 놀이를 다 맞힌 단계는 숫자가 채워짐(기록 hj-words-v1). 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것). <!--wd-menu--> 사이는 직접 고치지 말 것."""
import re
import build as B
OUT = B.ROOT / 'common/words/index.html'
SAY = {'proverb': ('가는 말이 고와야<br>오는 말이 곱다', '옛날부터 전해 오는 지혜가 담긴 말'), 'idiom': ('발이 넓다', '낱말 뜻과 다른, 새로운 뜻으로 굳어진 말'), 'saja': ('일석이조', '한자 네 글자로 이루어진 말')}
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = f'''{Q}h2.hj-gold{{display:none!important}}
{Q}.wm{{display:grid;grid-template-columns:1.32fr 1fr;grid-template-rows:auto auto;gap:14px;margin:0 0 20px}}
{Q}.wm section{{display:flex;flex-direction:column;min-width:0;padding:22px 26px 18px;background:var(--f);color:var(--k);border-radius:6px}}{Q}.wm .proverb{{grid-row:1/3}}
{Q}.wm h3{{margin:0;padding:0;border:0;font-size:20px;font-weight:850;color:inherit}}{Q}.wm h3::before{{content:none!important}}{Q}.wm h3 small{{margin-left:10px;font-size:15.5px;font-weight:600;color:inherit;opacity:.85}}
{Q}.wm .say{{display:block;margin:auto 0;padding:14px 0;color:inherit;text-decoration:none;font-family:WMS,Batang,serif;font-weight:700;line-height:1.24;letter-spacing:-.045em;font-size:clamp(44px,4.9vw,86px)}}{Q}.wm .proverb .say{{font-size:clamp(38px,5vw,88px)}}{Q}.wm .say:hover{{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:10px}}
{Q}.wm p{{margin:0 0 8px;font-size:16.5px;font-weight:600;color:inherit}}
{Q}.wm nav{{display:grid;grid-template-columns:repeat(15,minmax(0,1fr));gap:3px;margin:0 -6px}}{Q}.wm .proverb nav{{grid-template-columns:repeat(15,minmax(0,1fr))}}
{Q}.wm nav a{{display:grid;place-items:center;height:46px;border-radius:8px;color:inherit;text-decoration:none;font-size:17.5px;font-weight:750}}{Q}.wm nav a:hover{{background:#ffffff8c}}{Q}.wm nav a.full{{background:var(--p);color:#fff}}
{Q}.wm-g{{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;grid-column:1/3;padding:6px 26px;color:#1D1B19;text-decoration:none;font-size:18px;font-weight:800}}{Q}.wm-g span{{font-size:16px;font-weight:600;color:#5A554F}}{Q}.wm-g:hover b{{text-decoration:underline;text-underline-offset:5px}}
@media (max-width:1000px){{{Q}.wm{{grid-template-columns:minmax(0,1fr)}}{Q}.wm .proverb{{grid-row:auto}}{Q}.wm-g{{grid-column:auto}}}}
@media (max-width:640px){{{Q}.wm section{{padding:18px 16px 12px}}{Q}.wm nav,{Q}.wm .proverb nav{{grid-template-columns:repeat(8,minmax(0,1fr))}}{Q}.wm .proverb .say{{font-size:10.4vw}}{Q}.wm .say{{font-size:15vw}}{Q}.wm h3 small{{display:block;margin:2px 0 0}}{Q}.wm-g{{padding:6px 2px}}}}
'''
JS = "(function(){try{var s=JSON.parse(localStorage.getItem('hj-words-v1')||'{}');document.querySelectorAll('.wm nav a').forEach(function(a){var r=(s[a.dataset.a]||{})[a.textContent]||{};if(r.mean===10&&r.expr===10&&r.pair===10){a.className='full';a.title='세 놀이를 모두 맞힌 단계'}})}catch(e){}})()"
def main():
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--wd-menu-->.*?<!--/wd-menu-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?![^"]*hj-gold)', '<div class="grid hj-gold', g)
    m = re.search(r'<!--wd-menu-->.*?<!--/wd-menu-->', old, re.S); f = B.gbt(''.join(re.sub('<br>', '', a) for a, _ in SAY.values()), m[0] if m else '')
    h = ''.join(f'<section class="{k}" style="--f:{bg};--k:{ink};--p:{mn}"><h3>{n}<small>{gr}</small></h3><a class="say" href="{u}">{SAY[k][0]}</a><p>{SAY[k][1]}</p><nav aria-label="{n} 단계">' + ''.join(f'<a data-a="{k}" href="{u}#{x}">{x}</a>' for x in range(1, 16)) + '</nav></section>' for k, u, n, bg, ink, mn, gr in B.AREAS)
    game = '<a class="wm-g" href="../../project/saja/index.html"><b>사자성어 두루마리 3D</b><span>두루마리를 펼치면 옛이야기가 일어서는 놀이, 3~6학년</span></a>'
    s = s[:i] + f'\n<!--wd-menu--><style>@font-face{{font-family:WMS;font-weight:700;src:{f}}}{CSS}</style><div class="wm">{h}{game}</div><script>{JS}</script><!--/wd-menu-->\n' + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">쉬운 말부터 열 마디씩 열다섯 단계예요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('말 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
