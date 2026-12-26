#!/usr/bin/env python3
"""속담·관용어·사자성어 메뉴(common/words/index.html) — 2026-12-26 두 번째 재디자인: 왼쪽은 날마다 바뀌는 '오늘의 한마디'(그림 보고 뒷말 떠올리기), 오른쪽은 세 방과 열다섯 단계.

    python3 _build/words/menu.py && python3 _build/theme/apply_theme.py common/words/index.html

오늘의 한마디는 그림이 있는 말에서 날짜로 고름(모두 같은 날 같은 말). 이 기기에서 세 놀이를 다 맞힌 단계는 숫자가 채워짐(기록 hj-words-v1). 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것). <!--wd-menu--> 사이는 직접 고치지 말 것."""
import json, re
import build as B
OUT = B.ROOT / 'common/words/index.html'
FACE = {'proverb': 8, 'idiom': 9, 'saja': 9}   # 방마다 보여 줄 그림(몇 번째 말)
SAY = {'proverb': '옛날부터 전해 오는 지혜', 'idiom': '낱말 뜻과 다른 새로운 뜻', 'saja': '한자 네 글자에 담긴 뜻'}
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = f'''{Q}h2.hj-gold{{display:none!important}}
{Q}.wm{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.16fr);gap:18px 34px;margin:0 0 22px;color:#20201F}}
{Q}.wm h3{{margin:0;padding:0;border:0;color:inherit}}{Q}.wm h3::before{{content:none!important}}{Q}.wm :is(a,button){{color:inherit;text-decoration:none;font:inherit}}
{Q}.wm .pc{{display:block;overflow:hidden}}{Q}.wm .pc img{{display:block;width:100%;height:auto}}
{Q}.wm .c0{{background:#FFE2BA}}{Q}.wm .c1{{background:#D2E8F8}}{Q}.wm .c2{{background:#DAEECF}}{Q}.wm .c3{{background:#FADCDD}}{Q}.wm .c4{{background:#E7E0F6}}
{Q}.wd-t{{display:flex;flex-direction:column;border-radius:26px;min-height:0;padding:20px 28px 22px}}{Q}.wd-t img{{width:100%;max-width:440px;height:auto;margin:auto}}
{Q}.wm [hidden]{{display:none!important}}{Q}.wd-t small{{font-size:17px;font-weight:700}}{Q}.wd-t h3{{margin:4px 0 12px;font-size:clamp(29px,3.1vw,54px)!important;font-weight:900!important;line-height:1.24;letter-spacing:-.055em}}{Q}.wd-t h3 span{{display:block;min-height:1.24em}}{Q}.wd-t .gap{{width:5.4em;border-bottom:5px solid #20201F;color:transparent}}
{Q}.wd-t p{{margin:0 0 12px;font-size:18px;font-weight:650;line-height:1.45;color:inherit}}{Q}.wd-t div{{display:flex;gap:8px}}{Q}.wd-t div>*{{display:grid;place-items:center;min-height:52px;padding:0 24px;border:0;border-radius:14px;background:#20201F;color:#fff;font-size:18px;font-weight:750;cursor:pointer}}
{Q}.wm-r{{display:grid;gap:18px;align-content:space-between}}{Q}.wm-a{{display:grid;grid-template-columns:200px minmax(0,1fr);gap:0 22px;align-items:center}}{Q}.wm-a .pc{{border-radius:20px;transition:transform .18s}}{Q}.wm-a>a:hover .pc{{transform:translateY(-4px)}}
{Q}.wm-a h3 a{{font-size:clamp(25px,2vw,34px)!important;font-weight:900!important;letter-spacing:-.045em}}{Q}.wm-a h3 a:hover{{color:var(--p)}}{Q}.wm-a p{{margin:0 0 6px;font-size:16px;font-weight:600;color:#5C5A56}}
{Q}.wm nav{{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));margin:0 -8px}}{Q}.wm nav a{{display:grid;place-items:center;height:42px;border-radius:11px;font-size:18px;font-weight:750}}{Q}.wm nav a:hover{{background:#fff;color:var(--p)}}{Q}.wm nav a.full{{background:var(--p);color:#fff}}
{Q}.wm-g{{grid-column:1/3;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 14px;font-size:18px;font-weight:800}}{Q}.wm-g span{{font-size:16px;font-weight:600;color:#5C5A56}}{Q}.wm-g:hover b{{text-decoration:underline;text-underline-offset:5px}}
@media (max-width:1000px){{{Q}.wm{{grid-template-columns:minmax(0,1fr)}}{Q}.wm-g{{grid-column:auto}}}}
@media (max-width:560px){{{Q}.wd-t{{padding:16px 18px 18px}}{Q}.wm-a{{grid-template-columns:104px minmax(0,1fr);gap:4px 14px}}{Q}.wm-a .pc{{border-radius:16px}}{Q}.wm nav{{grid-column:1/3;margin:0 -4px}}{Q}.wm-a>div{{display:contents}}{Q}.wm-a .tx{{align-self:center}}}}
'''
JS = """(function(){var W=DATA,E=document.querySelector('.wd-t'),n=new Date(),d=Math.floor((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,0,1))/864e5),k=((d*7+3)%W.length+W.length)%W.length,x=W[k],U={p:'proverb',i:'idiom',s:'saja'}[x[0][0]],i=+x[0].slice(1)-1,Z=function(s){return E.querySelector(s)};
E.className='wd-t c'+i%5;Z('img').src='img/'+x[0]+'.webp';Z('small').textContent='오늘의 한마디';Z('h3').innerHTML='<span></span><span class="gap"></span>';Z('h3').firstChild.textContent=x[1];var g=Z('.gap'),b=Z('button');b.onclick=function(){g.className='';g.textContent=x[2];Z('p').hidden=false;Z('p').textContent=x[3];b.hidden=true;Z('a').hidden=false};Z('a').href=U+'.html#'+(Math.floor(i/10)+1)+'.'+(i%10+1);
try{var s=JSON.parse(localStorage.getItem('hj-words-v1')||'{}');document.querySelectorAll('.wm nav a').forEach(function(a){var r=(s[a.dataset.a]||{})[a.textContent]||{};if(r.mean===10&&r.expr===10&&r.pair===10){a.className='full';a.title='세 놀이를 모두 맞힌 단계'}})}catch(e){}})()"""
def main():
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--wd-menu-->.*?<!--/wd-menu-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?![^"]*hj-gold)', '<div class="grid hj-gold', g)
    D, h = [], ''; img = B.ROOT / 'common/words/img'
    for k, u, n, p, gr in B.AREAS:
        its = B.items(k, B.load(k)[0], {}); D += [[f'{k[0]}{x + 1:03d}', it['a'], it['b'], it['m']] for x, it in enumerate(its) if (img / f'{k[0]}{x + 1:03d}.webp').exists()]
        f = FACE[k]; assert (img / f'{k[0]}{f:03d}.webp').exists()
        h += (f'<section class="wm-a" style="--p:{p}"><a href="{u}" aria-label="{n}"><span class="pc c{(f - 1) % 5}"><img src="img/{k[0]}{f:03d}.webp" alt="" width="640" height="480"></span></a><div><div class="tx"><h3><a href="{u}">{n}</a></h3><p>{SAY[k]}, {gr}</p></div><nav aria-label="{n} 단계">'
              + ''.join(f'<a data-a="{k}" href="{u}#{x}">{x}</a>' for x in range(1, 16)) + '</nav></div></section>')
    today = '<section class="wd-t c0"><img src="data:," alt="" width="640" height="480"><small></small><h3></h3><p hidden></p><div><button type="button">뒷말 보기</button><a hidden>자세히 보기</a></div></section>'
    game = '<a class="wm-g" href="../../project/saja/index.html"><b>사자성어 두루마리 3D</b><span>두루마리를 펼치면 옛이야기가 일어서는 놀이, 3~6학년</span></a>'
    s = s[:i] + f'\n<!--wd-menu--><style>{CSS}</style><div class="wm">{today}<div class="wm-r">{h}</div>{game}</div><script>{JS.replace("DATA", json.dumps(D, ensure_ascii=False, separators=(",", ":")), 1)}</script><!--/wd-menu-->\n' + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">그림을 보고 뜻을 떠올려요. 열 마디씩 열다섯 단계예요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('말 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
