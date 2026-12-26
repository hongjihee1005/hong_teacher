#!/usr/bin/env python3
"""타자 연습 메뉴 common/typing/index.html — 2026-12-26 재디자인: 한글 길·영어 길을 달리는 친구 + 낙하산 선물 게임.

    python3 _build/typing/menu.py && python3 _build/theme/apply_theme.py common/typing/index.html

길마다 네 구간(자리 → 낱말 → 짧은 글 → 긴 글)에 이 기기에서 해 본 단계 수가 보이고, 친구는 아직 다 하지 않은 첫 구간에 서 있음(기록 hj-typing-v1).
학년을 누르면 그 학년 낱말로 바로 감(ko.html#g3). 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것 — 자료 모음이 읽음). <!--ty-menu--> 사이는 직접 고치지 말 것"""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; sys.path.insert(0, str(HERE))
OUT = ROOT / 'common/typing/index.html'
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = '''@h2.hj-gold{display:none!important}
@.tm{display:grid;grid-template-columns:minmax(0,2.15fr) minmax(0,1fr);gap:18px;margin:-10px 0 24px;color:#17243A}@.tm h3{margin:0!important;padding:0;border:0;color:inherit;font-size:clamp(30px,2.7vw,48px)!important;font-weight:900!important;letter-spacing:-.06em;line-height:1.15}@.tm h3::before{content:none!important}@.tm a{color:inherit;text-decoration:none}
@.tm-l{display:grid;gap:18px}@.tm-r{position:relative;overflow:hidden;border-radius:26px;background:var(--b);padding:16px clamp(18px,2vw,34px) 0}
@.tm-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 22px}@.tm-g{display:flex;gap:2px;margin-left:auto}@.tm-g a{display:grid;place-items:center;min-height:44px;padding:0 11px;border-radius:11px;font-size:18px;font-weight:800}@.tm-g a:hover{background:#fff;color:var(--c)}
@.tm ol{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));list-style:none;margin:4px 0 0;padding:0 0 22px}@.tm ol::after{content:"";position:absolute;left:-60px;right:-60px;bottom:0;height:22px;background:var(--g)}
@.tm li{margin:0;padding:0}@.tm li a{position:relative;display:flex;flex-direction:column;justify-content:flex-end;height:clamp(146px,19.6vh,250px);padding:0 8px 12px 0;border-bottom:7px solid #fff}@.tm li a b{font-size:clamp(23px,1.95vw,34px);font-weight:900;letter-spacing:-.05em}@.tm li a span{font-size:16px;font-weight:650;color:#3A475C;white-space:nowrap}@.tm li a:hover b{color:var(--c);text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:4px}
@.tm li a::after{content:"";position:absolute;left:0;bottom:-7px;height:7px;width:var(--p,0%);background:var(--c)}@.tm li img{position:absolute;left:-4px;top:0;height:min(calc(100% - 76px),150px);width:auto}
@.tm-p{display:flex;flex-direction:column;border-radius:26px;background:#CFE6FA;padding:20px clamp(18px,2vw,34px) 24px;--c:#1D5FB4}@.tm-p img{display:block;width:100%;height:auto;margin:auto 0;max-height:330px;object-fit:contain}@.tm-p p{margin:4px 0 0!important;font-size:18px;font-weight:650;line-height:1.45;color:#33425A}@.tm-p .go{display:grid;place-items:center;min-height:58px;border-radius:16px;background:var(--c);color:#fff;font-size:21px;font-weight:850}@.tm-p .go:hover{background:#154A8E}@.tm-p small{display:block;margin-top:8px;font-size:16px;font-weight:650;min-height:1.4em;color:#33425A}
@.tm-n{grid-column:1/-1;margin:0!important;font-size:16px;font-weight:600;color:#4C5666}
@media (max-width:1000px){@.tm{grid-template-columns:minmax(0,1fr)}@.tm-p img{max-height:240px}}
@media (max-width:620px){@.tm ol{grid-template-columns:1fr 1fr;row-gap:6px}@.tm li a{height:150px}@.tm-g{margin-left:-6px;gap:0}@.tm-g a{padding:0 6px;font-size:16.5px}}
'''.replace('@media', '\0').replace('@', Q).replace('\0', '@media')
JS = '''(function(){var s={};try{s=JSON.parse(localStorage.getItem('hj-typing-v1')||'{}')||{}}catch(e){}
document.querySelectorAll('.tm ol').forEach(function(o){var r=s[o.dataset.l]||{},K=Object.keys(r),L=[].slice.call(o.querySelectorAll('a')),at=-1;L.forEach(function(a,i){var n=K.filter(function(k){return k.indexOf(a.dataset.t+':')===0}),N=+a.dataset.n,c=Math.min(n.length,N),m=0;n.forEach(function(k){m=Math.max(m,r[k].cpm||0)});a.style.setProperty('--p',c/N*100+'%');if(c)a.querySelector('span').textContent=c+' / '+N+', 최고 '+m+'타';if(at<0&&c<N)at=i});
if(at<0)at=L.length-1;var g=document.createElement('img');g.src='img/'+(o.dataset.l==='ko'?'ka':'ea')+'.webp';g.alt='';L[at].insertBefore(g,L[at].firstChild)});
var g=s.game||{},b=0;Object.keys(g).forEach(function(k){b=Math.max(b,g[k])});if(b)document.querySelector('.tm-p small').textContent='내 최고 점수 '+b+'점'})()'''
def main():
    import build as B
    D, _, _ = B.data()
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--ty-menu-->.*?<!--/ty-menu-->\n?', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); f = s.find('<footer class="hjfoot"', i); j = f if f > 0 else s.index('</main>', i); g = s[i:j]
    g = re.sub(r'<div class="grid(?![^"]*hj-gold)', '<div class="grid hj-gold', g); h = ''
    for l, n, b, gr, c in (('ko', '한글', '#FFE6BF', '#E3B96B', '#A24A06'), ('en', '영어', '#DDF0D3', '#94C985', '#17694D')):
        li = ''.join(f'<li><a data-t="{t}" data-n="{len(D[l][t])}" href="{l}.html#{t}"><b>{x}</b><span>{len(D[l][t])}{u}</span></a></li>' for t, x, u in (('keys', '자리', '단계'), ('words', '낱말', '묶음' if l == 'ko' else '단계'), ('short', '짧은 글', '묶음' if l == 'ko' else '단계'), ('long', '긴 글', '편')))
        pick = '<nav class="tm-g" aria-label="학년 낱말로 바로 가기">' + ''.join(f'<a href="ko.html#g{k}">{k}학년</a>' for k in range(1, 7)) + '</nav>' if l == 'ko' else ''
        h += f'<section class="tm-r" style="--b:{b};--g:{gr};--c:{c}"><div class="tm-h"><h3><a href="{l}.html">{n} 타자</a></h3>{pick}</div><ol data-l="{l}">{li}</ol></section>'
    game = '<section class="tm-p"><h3><a href="game.html">낙하산 선물</a></h3><p>떨어지는 선물의 낱말을 쳐서 받아요. 한글과 영어 모두 있어요.</p><img src="img/game.webp" alt="" width="640" height="480"><a class="go" href="game.html">게임 하기</a><small></small></section>'
    s = s[:i] + f'\n<!--ty-menu--><style>{CSS}</style><div class="tm"><div class="tm-l">{h}</div>{game}<p class="tm-n">글자판이 달린 컴퓨터에서 해요. 한/영 키를 누르지 않아도 알아서 한글과 영어로 쳐져요.</p></div><script>{JS}</script><!--/ty-menu-->\n' + g.lstrip('\n') + s[j:]
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">맞게 친 만큼 친구가 앞으로 달려요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('타자 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
