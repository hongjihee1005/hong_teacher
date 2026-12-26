#!/usr/bin/env python3
"""음악 감상실 메뉴 common/listen/index.html — 2026-12-26 재디자인: 갈래를 고르면 포스터 다섯 장. 포스터에 올리면 그 장이 넓게 펼쳐짐.

    python3 _build/listen/menu.py && python3 _build/theme/apply_theme.py common/listen/index.html

그림은 common/listen/img(원본 _build/music/pic3d/s2.js). 주소 끝 #ballet처럼 갈래로 바로 열림. 끝까지 본 작품은 '봤어요'(기록 hj-music-v1).
원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것 — 자료 모음이 읽음). <!--ls-menu--> 사이는 직접 고치지 말 것"""
import html, importlib.util, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; sys.path.insert(0, str(HERE))
import build as B
OUT = ROOT / 'common/listen/index.html'; E = html.escape
AREA = [('opera', '노래로 이야기를 펼쳐요', '#6A44B5'), ('ballet', '춤과 몸짓으로 이야기를 전해요', '#A0500C'), ('musical', '노래와 대사와 춤이 어우러져요', '#2358A0'), ('story', '오케스트라가 소리로 그림을 그려요', '#A82F4E'), ('gukak', '판소리, 사물놀이, 탈춤', '#17694D')]
BG = ['#FFE0B2', '#CDE7FA', '#D5EECB', '#FBD5D9', '#E3DAF7']
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = '''@.lm{color:#20222B;margin:0 0 26px}@.lm h3{margin:0;padding:0;border:0;color:inherit}@.lm h3::before{content:none!important}@.lm :is(a,button){font:inherit;color:inherit;text-decoration:none}@.lm [hidden]{display:none!important}
@.lm-t{display:flex;flex-wrap:wrap;gap:0 34px;margin:-14px 0 2px}@.lm-t button{border:0;background:none;padding:6px 0 8px;font-size:clamp(23px,2.05vw,36px);font-weight:850;letter-spacing:-.05em;color:#6B7080;border-bottom:5px solid transparent;cursor:pointer}@.lm-t button:hover{color:var(--c)}@.lm-t [aria-selected=true]{color:var(--c);border-color:var(--c)}
@.lm-s{margin:8px 0 14px;font-size:18px;font-weight:600;color:#3E424F}
@.lm-p{display:flex;gap:12px;height:clamp(370px,50vh,640px)}
@.lm-p a{position:relative;flex:1 1 0;min-width:0;overflow:hidden;border-radius:22px;background:var(--b);transition:flex-grow .32s cubic-bezier(.3,.8,.3,1)}@.lm-p a.on{flex-grow:2.3}
@.lm-p .tx{position:absolute;z-index:1;left:20px;top:18px;width:min(380px,calc(100% - 36px))}@.lm-p h3{font-size:clamp(23px,1.85vw,34px)!important;font-weight:900!important;line-height:1.2;letter-spacing:-.055em;text-wrap:balance}@.lm-p p{margin:6px 0 0;font-size:16px;font-weight:650;line-height:1.4}@.lm-p p.m{opacity:0;transition:opacity .2s;white-space:nowrap}@.lm-p a.on p.m{opacity:1}
@.lm-p img{position:absolute;left:50%;bottom:6px;height:66%;width:auto;max-width:none;transform:translateX(-50%)}
@.lm-p .see{position:absolute;z-index:1;right:14px;bottom:12px;font-size:15px;font-weight:800}@.lm-p a:focus-visible{outline:4px solid var(--c);outline-offset:2px}
@media (max-width:900px){@.lm-t{gap:0 clamp(9px,2.6vw,20px)}@.lm-t button{font-size:clamp(17px,4.7vw,23px);padding:4px 0 6px}@.lm-p{flex-direction:column;height:auto}@.lm-p a{flex:none;height:168px}@.lm-p img{left:auto;right:-6px;height:100%;bottom:0;transform:none}@.lm-p .tx{width:46%}@.lm-p p.m{opacity:1;white-space:normal}@.lm-p a:nth-child(n) .see{right:auto;left:20px}}
@media (max-width:480px){@.lm-p a{height:150px}@.lm-p img{right:-22px;height:92%}@.lm-p .tx{left:16px;top:14px;width:48%}@.lm-p p{font-size:14.5px}@.lm-p h3{font-size:22px!important}}
@media (prefers-reduced-motion:reduce){@.lm-p a{transition:none}}
'''.replace('@media', '\0').replace('@', Q).replace('\0', '@media')
JS = '''(function(){var R=document.querySelector('.lm'),T=R.querySelectorAll('.lm-t button'),P=R.querySelectorAll('.lm-p'),s=R.querySelector('.lm-s');
function on(p,a){p.querySelectorAll('a').forEach(function(x){x.classList.toggle('on',x===a)})}
function tab(i,h){T.forEach(function(t,j){t.setAttribute('aria-selected',j===i);P[j].hidden=j!==i});s.textContent=T[i].dataset.s;if(h)history.replaceState(null,'','#'+T[i].dataset.k)}
T.forEach(function(t,i){t.onclick=function(){tab(i,1)}});P.forEach(function(p){on(p,p.firstElementChild);p.querySelectorAll('a').forEach(function(a){a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on(p,a)});a.addEventListener('focus',function(){on(p,a)})})});
function h(){var k=location.hash.slice(1),i=0;T.forEach(function(t,j){if(t.dataset.k===k)i=j});tab(i)}h();window.addEventListener('hashchange',h);
try{var d=JSON.parse(localStorage.getItem('hj-music-v1')||'{}');R.querySelectorAll('.lm-p a').forEach(function(a){if(d[a.dataset.i]){var b=document.createElement('span');b.className='see';b.textContent='봤어요';a.appendChild(b)}})}catch(e){}})()'''

def main():
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--ls-menu-->.*?<!--/ls-menu-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<h2(?: class="[^"]*")?>', '<h2 class="hj-gold">', g); g = re.sub(r'<div class="grid(?![^"]*hj-gold)', '<div class="grid hj-gold', g)
    names = []
    for w in B.WORKS:
        if w['area'] not in names: names.append(w['area'])
    tabs = ''.join(f'<button type="button" role="tab" data-k="{k}" data-s="{t}" style="--c:{c}" aria-selected="{str(not x).lower()}">{names[x]}</button>' for x, (k, t, c) in enumerate(AREA))
    P = ''
    for x, a in enumerate(names):
        P += f'<div class="lm-p" style="--c:{AREA[x][2]}"' + (' hidden' if x else '') + '>'
        for n, w in enumerate([w for w in B.WORKS if w['area'] == a]):
            by = w['by'].split(' · '); q = 'w%02d' % w['no']
            P += f'<a data-i="{q}" style="--b:{BG[(n + x) % 5]}" href="{B.fname(w)}"><div class="tx"><h3>{E(B.short(w))}</h3><p>{E(by[0])}</p><p class="m">추천 {w["gr"]}학년</p></div><img src="img/{q}.webp" alt="" width="640" height="480"' + (' loading="lazy"' if x else '') + '></a>'
        P += '</div>'
    s = s[:i] + f'\n<!--ls-menu--><style>{Q}h2.hj-gold{{display:none!important}}{CSS}</style><div class="lm"><div class="lm-t" role="tablist" aria-label="갈래">{tabs}</div><p class="lm-s">{AREA[0][1]}</p>{P}</div><script>{JS}</script><!--/ls-menu-->\n' + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">공연 스물다섯 편을 이야기로 만나고, 찾아 들어요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('음악 감상실 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
