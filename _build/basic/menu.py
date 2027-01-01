#!/usr/bin/env python3
"""기초 학습 메뉴(common/index.html) — 2026-12-26 재디자인 '오늘 할 것 + 학년에 맞는 방'.

    python3 _build/basic/menu.py && python3 _build/theme/apply_theme.py common/index.html

왼쪽은 오늘 날짜와 날마다 하는 두 가지(그 기기의 도장 기록도 보임), 오른쪽은 나머지 방을 과목별로. 위에서 학년을 고르면 모든 방이 그 학년 쪽으로 바로 이어지고,
학년에 맞지 않는 방은 흐려짐(눌리기는 함). 고른 학년은 첫 화면과 같은 hj-grade에 기억.
그림 common/img/<이름>.webp — 원본 art3d/(shoot.js → pack.py). 원래 카드는 .hj-gold로 숨겨 둠(펼침 메뉴·찾기·다른 빌드가 읽음 — 지우지 말 것).
방을 더하면 ROOMS와 원래 카드 묶음 둘 다에 넣을 것. <!--bs-menu--> 사이는 직접 고치지 말 것."""
import json, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parents[2]; OUT = ROOT / 'common/index.html'
HJ = {1: 'lv8', 2: 'lv7-2', 3: 'lv7', 4: 'lv6', 5: 'lv5-2', 6: 'lv5'}; HN = {1: '8급', 2: '7급Ⅱ', 3: '7급', 4: '6급', 5: '5급Ⅱ', 6: '5급'}
CNT = {g: len(re.findall(rf"ar: '\w+', g: {g},", (ROOT / '_build/arith/skills.js').read_text(encoding='utf-8'))) for g in range(1, 7)}
A = range(1, 7)
# (그림, 이름, 모든 학년 주소, 모든 학년 글, {학년: (주소, 글)}, 새 창)
DAY = [('study', '일일학습', 'study/index.html', '수학, 낱말, 속담을 하루 한 장', {g: (f'study/g{g}.html', '수학, 낱말, 속담을 하루 한 장') for g in A}),
       ('daily', '일일수학', '../project/daily/index.html', '계산 열 문제', {g: (f'../project/daily/g{g}.html', '계산 열 문제') for g in A})]
# (묶음 이름, 넓은 화면에서 한 방이 차지하는 칸(30칸 가운데), 방들) — 한 줄이 30칸이 되게
ROOMS = [
 ('국어', 5, [('dictation', '받아쓰기', 'dictation/index.html', '학년마다 35단계', {g: (f'dictation/g{g}.html', f'{g}학년 35단계') for g in A}),
  ('writing', '글쓰기 공방', '../project/writing/index.html', '글 한 편을 차례대로', {1: ('../project/writing/first.html#g1', '한 문장, 그림일기'), 2: ('../project/writing/first.html#g2', '겪은 일, 소개하는 글'), 3: ('../project/writing/index.html#g3', '의견, 마음, 관찰'), 4: ('../project/writing/index.html#g4', '제안, 조사, 소개'), 5: ('../project/writing/index.html#g5', '주장, 설명, 감상'), 6: ('../project/writing/index.html#g6', '논설문, 카드뉴스')}),
  ('words', '속담, 사자성어', 'words/index.html', '관용어까지 450개', {g: ('words/index.html', '관용어까지 450개') for g in A}),
  ('hanja', '한자 급수', 'hanja/index.html', '8급부터 1급까지', {g: (f'hanja/{HJ[g]}.html', f'{HN[g]}부터') for g in A})]),
 ('영어', 5, [('phonics', '영어 소리 마을', '../project/soundtown/index.html', '소리로 읽기, 3~4학년', {g: ('../project/soundtown/index.html', '소리로 읽기') for g in (3, 4)}),
  ('bookroom', '영어 책방', '../project/bookroom/index.html', '책 21권, 3학년부터', {g: ('../project/bookroom/index.html', '책 21권, 여섯 수준') for g in (3, 4, 5, 6)})]),
 ('수학', 5, [('arith', '기초연산', 'arith/index.html', '125단계와 급수 시험', {g: (f'arith/g{g}.html', f'{g}학년 {CNT[g]}단계') for g in A}),
  ('tools', '수학 교구실', '../project/mathtools/index.html', '수 모형, 각도기, 시계', {g: ('../project/mathtools/index.html', '수 모형, 각도기, 시계') for g in A}),
  ('steps', '차근차근 시리즈', 'steps/index.html', '수학, 과학, 사회 설명', {1: ('../grade4/math/time/index.html#1-2', '시각 읽기'), 2: ('steps/index.html', '곱셈, 시각과 시간'), 3: ('steps/index.html', '분수, 곱셈, 소리, 힘'), 4: ('steps/index.html', '소수, 지도, 물, 밤하늘'), 5: ('steps/index.html', '약분과 통분, 국토, 날씨'), 6: ('steps/index.html#science', '지구의 운동, 산과 염기')})]),
 ('만들고 찾아보기', 5, [('subjbook', '교과 책 만들기', 'subjbook/index.html', '접어 만드는 책', {g: (f'subjbook/index.html#{g}-ko', '접어 만드는 책') for g in A}),
  ('speller', '맞춤법 검사기', 'speller/index.html', '바깥 누리집으로', {g: ('speller/index.html', '바깥 누리집으로') for g in A}),
  ('dict', '국어사전', 'https://ko.dict.naver.com/', '네이버, 새 창', {g: ('https://ko.dict.naver.com/', '네이버, 새 창') for g in A})]),
 ('사회', 6, [('social', '초등사회 활동', 'social/index.html', '48가지, 3학년부터', {g: (f'social/g{g}.html', f'{g}학년 활동') for g in (3, 4, 5, 6)}),
  ('history', '초등역사', 'history/index.html', '영상, 5~6학년', {g: ('history/index.html', '영상 97편') for g in (5, 6)})]),
 ('음악', 6, [('music', '음악이론', 'music/index.html', '악보와 국악 22가지', {g: ('music/index.html', '악보와 국악 22가지') for g in (3, 4, 5, 6)}),
  ('listen', '음악 감상실', 'listen/index.html', '오페라, 발레 25편', {g: ('listen/index.html', '오페라, 발레 25편') for g in (3, 4, 5, 6)})]),
 ('여러 과목', 6, [('play3d', '3D 체험관', '../project/play3d/index.html', '과목별 3D 놀이', {g: (f'../project/play3d/index.html#g{g}', f'{g}학년 놀이') for g in A})]),
]
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = f'''
{Q}h2.hj-gold,{Q}.gsub.hj-gold{{display:none!important}}
{Q}.bs{{margin:0 0 20px;color:#16233B;font-size:17px;line-height:1.4}}
{Q}.bs-g{{display:flex;flex-wrap:wrap;gap:0 clamp(14px,2vw,34px);margin:0 0 20px;border-bottom:1px solid #C9D0DB}}
{Q}.bs-g button{{padding:8px 0 12px;border:0;border-radius:0;background:none;box-shadow:none;color:#4A5870;font:inherit;font-size:20px;font-weight:600;letter-spacing:-.03em;cursor:pointer}}{Q}.bs-g button:hover{{color:#16233B}}{Q}.bs-g button[aria-pressed=true]{{color:#16233B;font-weight:800;box-shadow:inset 0 -4px 0 #C2410C}}
{Q}.bs-m{{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,9fr);gap:0 clamp(20px,2.4vw,40px);align-items:stretch}}
{Q}.bs-d{{display:flex;flex-direction:column;padding:22px 18px 20px;border-radius:16px;background:#FFDD8A;text-align:center}}
{Q}.bs-d h2{{margin:0;padding:0;border:0;font-size:24px;font-weight:800;line-height:1.25;letter-spacing:-.04em;color:#16233B}}{Q}.bs-d h2::before,{Q}.bs-s h2::before{{content:none!important}}
{Q}.bs-d>div{{flex:1;display:grid;grid-auto-rows:1fr;align-items:center}}
{Q}.bs a{{display:block;min-width:0;color:inherit;text-decoration:none;text-align:center}}
{Q}.bs img{{display:block;width:100%;height:clamp(76px,5.9vw,112px);margin:0 auto;object-fit:contain;object-position:center bottom;transition:transform .18s;-webkit-user-drag:none}}{Q}.bs a:is(:hover,:focus-visible) img{{transform:translateY(-6px) scale(1.05)}}
{Q}.bs-d img{{height:clamp(104px,9vw,170px)}}
{Q}.bs strong{{display:block;margin-top:7px;font-size:18px;font-weight:750;line-height:1.3;letter-spacing:-.04em;white-space:nowrap}}{Q}.bs-d strong{{font-size:23px;font-weight:800}}
{Q}.bs small{{display:block;margin-top:1px;font-size:15px;line-height:1.35;letter-spacing:-.03em;color:#4A5870}}{Q}.bs-d small{{color:#5A430C;font-size:16px}}{Q}.bs-d a.ok small{{font-weight:700;color:#166A44}}
{Q}.bs-r{{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));gap:16px 0;align-content:space-between}}
{Q}.bs-s{{grid-column:span var(--w);display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px 0;align-content:start;border-top:1px solid #C9D0DB;padding-top:9px}}
{Q}.bs-s h2{{grid-column:1/-1;margin:0;padding:0;border:0;font-size:16px;font-weight:700;line-height:1.3;color:#4A5870}}
{Q}.bs-s a.no{{opacity:.38}}{Q}.bs-s a.no:is(:hover,:focus-visible){{opacity:1}}
@media (min-width:1001px){{{Q}.bs{{margin-top:-46px}}}}
@media (max-width:1000px){{{Q}.bs-m{{grid-template-columns:minmax(0,1fr)}}{Q}.bs-d{{margin-bottom:22px}}{Q}.bs-d>div{{grid-template-columns:1fr 1fr}}}}
@media (max-width:760px){{{Q}.bs-r{{grid-template-columns:repeat(4,minmax(0,1fr))}}{Q}.bs-s{{order:2;grid-column:span 2}}{Q}.bs-s:is(:nth-child(1),:nth-child(3),:nth-child(4)){{grid-column:1/-1}}{Q}.bs-s:is(:nth-child(1),:nth-child(2),:nth-child(7)){{order:1}}{Q}.bs strong{{white-space:normal;font-size:17px}}{Q}.bs-g{{gap:0 16px}}{Q}.bs-g button{{font-size:18px}}}}
'''
JS = '''(function(){var K='hj-grade',R=document.querySelector('.bs'),B=[].slice.call(R.querySelectorAll('.bs-g button')),L=[].slice.call(R.querySelectorAll('a')),d=new Date(),p=function(n){return(n<10?'0':'')+n},D=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
document.getElementById('bsT').textContent=(d.getMonth()+1)+'월 '+d.getDate()+'일 '+'일월화수목금토'[d.getDay()]+'요일';
function rd(k){try{return JSON.parse(localStorage.getItem(k)||'null')||{}}catch(e){return{}}}
function go(g){B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===g)});L.forEach(function(a){var m=JSON.parse(a.dataset.m),x=g?m[g]:null;a.href=x?x[0]:a.dataset.u;a.classList.toggle('no',!!g&&!x);a.classList.remove('ok');a.querySelector('small').textContent=x?x[1]:a.dataset.t});if(!g)return;
var v=((rd('hj-arith-v1').d||{})[g]||{})[D],a=document.getElementById('bs-daily');if(v!=null){a.classList.add('ok');a.querySelector('small').textContent='오늘 '+v+'문제 맞힘'}
var s=(rd('hj-study-v1')[g]||{})[D],n=s?Object.keys(s).length:0;a=document.getElementById('bs-study');if(n){a.classList.add('ok');a.querySelector('small').textContent='오늘 '+n+'가지 마침'}}
B.forEach(function(b){b.onclick=function(){go(b.dataset.g);try{b.dataset.g?localStorage.setItem(K,b.dataset.g):0;sessionStorage.setItem('hj-bs',b.dataset.g||'all')}catch(e){}}});
var g='';try{var s=sessionStorage.getItem('hj-bs');g=s?(s==='all'?'':s):(localStorage.getItem(K)||'')}catch(e){}g=String(g).replace(/[^1-6]/g,'').slice(0,1);go(g);window.addEventListener('pageshow',function(e){if(e.persisted)go((B.filter(function(b){return b.getAttribute('aria-pressed')==='true'})[0]||B[0]).dataset.g)})})();'''
def a(r, day=False):
    n, nm, u, t, m = r; out = ' target="_blank" rel="noopener"' if u.startswith('http') else ''
    return f'<a href="{u}"{out}' + (f' id="bs-{n}"' if day else '') + f" data-u=\"{u}\" data-t=\"{t}\" data-m='{json.dumps(m, ensure_ascii=False, separators=(',', ':'))}'><img src=\"img/{n}.webp\" alt=\"\" width=\"400\" height=\"300\"><strong>{nm}</strong><small>{t}</small></a>"
def main():
    s = old = OUT.read_text(encoding='utf-8')
    s = re.sub(r'<!--bs-menu-->.*?<!--/bs-menu-->\n?', '', s, flags=re.S); s = re.sub(r'<!--mg-tabs-->.*?<!--/mg-tabs-->', '', s, flags=re.S)
    for *_, L in ROOMS:
        for r in L:
            assert (ROOT / f'common/img/{r[0]}.webp').exists(), r[0]
            for u in [r[2]] + [x[0] for x in r[4].values()]: assert u.startswith('http') or (OUT.parent / u.split('#')[0]).exists(), u
    s = s.replace('<h2 class="sec-h">', '<h2 class="sec-h hj-gold">').replace('<p class="gsub">', '<p class="gsub hj-gold">')
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); body = s[i:]; j = body.index('</main>')
    s = s[:i] + re.sub(r'<div class="grid(?! hj-gold)', '<div class="grid hj-gold', body[:j]) + body[j:]
    blk = ('\n<!--bs-menu--><style>' + CSS + '</style><div class="bs"><div class="bs-g" role="group" aria-label="학년 고르기"><button type="button" data-g="" aria-pressed="true">모든 학년</button>' + ''.join(f'<button type="button" data-g="{g}" aria-pressed="false">{g}학년</button>' for g in A)
           + '</div><div class="bs-m"><section class="bs-d"><h2 id="bsT">날마다</h2><div>' + ''.join(a(r, True) for r in DAY) + '</div></section><div class="bs-r">'
           + ''.join(f'<section class="bs-s" style="--n:{len(L)};--w:{w * len(L)}"><h2>{nm}</h2>' + ''.join(map(a, L)) + '</section>' for nm, w, L in ROOMS) + f'</div></div></div><script>{JS}</script><!--/bs-menu-->\n')
    s = s[:i] + blk + s[i:].lstrip('\n')
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">학년을 고르면 그 학년 자료로 바로 들어가요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('기초 학습 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
