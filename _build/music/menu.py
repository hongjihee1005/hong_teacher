#!/usr/bin/env python3
"""음악이론 메뉴 common/music/index.html — 2026-12-26 재디자인: 스물두 주제가 피아노 세 옥타브의 흰 건반 스물두 개.

    python3 _build/music/menu.py && python3 _build/theme/apply_theme.py common/music/index.html

건반을 누르면 그 음이 울리고(진짜 피아노 녹음, 못 받으면 흉내 소리) 위에 주제가 나옴 → '시작하기'나 같은 건반을 한 번 더 누르면 열림.
이 기기에서 끝까지 본 주제는 건반 아래에 점(기록 hj-music-v1). 원래 카드는 .hj-gold로 숨겨 둠(지우지 말 것 — 자료 모음이 읽음). <!--mu-menu--> 사이는 직접 고치지 말 것.
주제를 더하면 건반 수(CSS의 22)와 GROUPS·DESC를 고칠 것."""
import html, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; sys.path.insert(0, str(HERE))
OUT = ROOT / 'common/music/index.html'; E = html.escape
GROUPS = [
    dict(id='g1', lo=1, hi=7, name='악보 읽기', q='오선·계이름·음표·쉼표·박자', c='#6A44B5', cd='#B79BF0', p='처음이라면 여기부터 차례로 보세요.'),
    dict(id='g2', lo=8, hi=10, name='빠르기와 셈여림', q='빠르기말·셈여림표·나타냄표', c='#A0500C', cd='#F2A560'),
    dict(id='g3', lo=11, hi=14, name='음계와 화음', q='음계·장조와 단조·조표·화음', c='#2358A0', cd='#7DB1EE'),
    dict(id='g4', lo=15, hi=18, name='국악', q='장단·정간보·국악기·판소리와 민요', c='#A82F4E', cd='#F08AA3'),
    dict(id='g5', lo=19, hi=22, name='악기와 합주', q='서양 악기·오케스트라·목소리·음악의 짜임', c='#17694D', cd='#5FCFA6'),
]
DESC = {
    1: '오선, 덧줄, 높은음자리표, 낮은음자리표',
    2: '도레미파솔라시와 다라마바사가나, 계이름 맞히기',
    3: '온음표부터 16분음표까지, 박 세기',
    4: '온쉼표, 2분쉼표, 4분쉼표, 8분쉼표',
    5: '점음표 길이 계산, 붙임줄',
    6: '2박자, 3박자, 4박자, 8분의 6박자, 마디',
    7: '도돌이표, 1번 2번 괄호, D.C. D.S. Fine',
    8: 'Andante, Moderato, Allegretto, Allegro, accel. rit.',
    9: 'pp p mp mf f ff, 점점 세게',
    10: '이음줄, 스타카토, 테누토, 악센트',
    11: '음계, 온음과 반음, 장음계의 짜임',
    12: '밝은 장조와 어두운 단조 듣고 구별하기',
    13: '올림표 내림표 제자리표, 사장조 바장조',
    14: '으뜸화음, 버금딸림화음, 딸림화음',
    15: '덩 쿵 덕, 세마치장단, 굿거리장단',
    16: '정간보 읽는 순서, 황 태 중 임 남',
    17: '가야금 거문고 해금 대금 단소 피리, 사물놀이',
    18: '소리꾼과 고수, 추임새, 다섯 마당, 지역 민요',
    19: '현악기, 목관악기, 금관악기, 타악기',
    20: '악기 자리, 지휘, 교향곡과 협주곡',
    21: '소프라노부터 베이스까지, 합창, 돌림노래',
    22: '동기와 악절, 한도막 두도막, 론도, 변주곡',
}
Q = 'html:not(#a):not(#b):not(#c) body main '
CSS = '''@.pm{color:#20222B;margin:0 0 26px}@.pm h3{margin:0;padding:0;border:0;color:inherit}@.pm h3::before{content:none!important}@.pm :is(a,button){font:inherit;color:inherit;text-decoration:none}
@.pm-t{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:0 40px;align-items:center;min-height:200px;margin-top:-14px;padding:0 0 8px}@.pm-t>div{align-self:center}@.pm-t img{display:block;width:100%;height:208px;object-fit:contain;object-position:center bottom}
@.pm-t .ar{margin:0;font-size:18px;font-weight:800;color:var(--c)}@.pm-t h3{font-size:clamp(32px,3.5vw,60px)!important;font-weight:900!important;letter-spacing:-.055em;line-height:1.15;margin:2px 0 6px}@.pm-t .de{margin:0;font-size:19px;font-weight:600;line-height:1.5;color:#3E424F}
@.pm-t .go{display:inline-flex;align-items:center;margin-top:12px;min-height:52px;padding:0 28px;border-radius:15px;background:var(--c);color:#fff;font-size:20px;font-weight:800}@.pm-t .go:hover{filter:brightness(.88)}
@.pm-g{display:grid;grid-template-columns:repeat(22,minmax(0,1fr));margin-bottom:6px}@.pm-g span{font-size:16px;font-weight:800;color:var(--c);padding-left:6px;white-space:nowrap;letter-spacing:-.04em}
@.pm-k{display:grid;grid-template-columns:repeat(22,minmax(0,1fr));height:clamp(290px,40vh,460px);border-radius:0 0 14px 14px;box-shadow:0 18px 30px -20px rgba(25,28,45,.5)}
@.pm-k a{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:calc(clamp(290px,40vh,460px)*.3 + 12px) 0 0;background:linear-gradient(#ECEDF2,#fff 34%);border-top:9px solid var(--c);box-shadow:inset 1px 0 #C9CCD6,inset 0 -9px #DFE1E9;transition:padding .08s,box-shadow .08s;touch-action:manipulation;-webkit-user-select:none;user-select:none}
@.pm-k a:first-child{border-bottom-left-radius:14px}@.pm-k a:last-child{border-bottom-right-radius:14px}
@.pm-k a.b::after{content:"";position:absolute;z-index:2;left:68%;top:0;width:64%;height:30%;border-radius:0 0 7px 7px;background:linear-gradient(#3A3D4A,#15171F);box-shadow:inset 0 -8px #2B2E39;pointer-events:none}
@.pm-k a span{writing-mode:vertical-rl;text-orientation:upright;font-size:clamp(17px,1.42vw,25px);font-weight:750;letter-spacing:0;word-spacing:-.4em;line-height:1;white-space:nowrap}
@.pm-k a:hover{background:color-mix(in srgb,var(--c) 13%,#fff)}@.pm-k a[aria-current],@.pm-k a:active{background:color-mix(in srgb,var(--c) 26%,#fff);box-shadow:inset 1px 0 #C9CCD6,inset 0 -2px #C9CCD6}@.pm-k a[aria-current] span{color:var(--c);font-weight:900}
@.pm-k a.done::before{content:"";position:absolute;bottom:15px;width:8px;height:8px;border-radius:50%;background:var(--c)}@.pm-k a:focus-visible{outline:3px solid var(--c);outline-offset:-3px;z-index:3}
@media (max-width:900px){@.pm-t{grid-template-columns:minmax(0,1fr) 42%;gap:0 10px;min-height:190px}@.pm-t img{height:190px}@.pm-t .de{font-size:16px}@.pm-g{display:none}@.pm-k{grid-template-columns:repeat(8,minmax(0,1fr));height:auto;row-gap:10px;box-shadow:none}@.pm-k a{height:246px;border-radius:0!important;padding-top:70px}@.pm-k a:nth-child(8n)::after{width:32%}@.pm-k a.b::after{height:26%}@.pm-k a span{font-size:17.5px}}
@media (max-width:480px){@.pm-t .ar{font-size:15px}@.pm-t h3{font-size:27px!important}@.pm-t .go{font-size:18px;min-height:48px;padding:0 20px;margin-top:10px}@.pm-k a{height:236px}@.pm-k a span{font-size:16px}}
'''.replace('@media', '\0').replace('@', Q).replace('\0', '@media')
JS = r'''(function(){var D=DATA,R=document.querySelector('.pm'),K=R.querySelectorAll('.pm-k a'),q=function(s){return R.querySelector(s)},cur=-1,A,buf={};
function set(i){cur=i;var d=D[i];R.style.setProperty('--c',d[3]);q('.ar').textContent=d[4]+', 추천 '+d[2]+'학년';q('.pm-t h3').textContent=d[0];q('.de').textContent=d[1];q('img').src='img/t'+('0'+(i+1)).slice(-2)+'.webp';q('.go').href=K[i].getAttribute('href');K.forEach(function(k,j){if(j===i)k.setAttribute('aria-current','true');else k.removeAttribute('aria-current')})}
/* 건반 소리: common/lib/piano 녹음에서 가까운 음을 골라 빠르기로 맞춤 */
var W=[0,2,4,5,7,9,11],S=['C','Ds','Fs','A'];
function play(i){var m=48+12*Math.floor(i/7)+W[i%7];try{A=A||new (window.AudioContext||window.webkitAudioContext)();A.resume()}catch(e){return}
var n=Math.round(m/3)*3,o=Math.floor(n/12)-1,f=S[(n%12)/3]+o,go=function(b){var s=A.createBufferSource(),g=A.createGain(),t=A.currentTime;s.buffer=b;s.playbackRate.value=Math.pow(2,(m-n)/12);g.gain.setValueAtTime(.55,t);g.gain.setValueAtTime(.55,t+.7);g.gain.exponentialRampToValueAtTime(.001,t+1.8);s.connect(g);g.connect(A.destination);s.start();s.stop(t+1.9)};
if(buf[f])return go(buf[f]);fetch('../lib/piano/'+f+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){return A.decodeAudioData(b)}).then(function(b){buf[f]=b;go(b)}).catch(function(){var s=A.createOscillator(),g=A.createGain(),t=A.currentTime;s.type='triangle';s.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);s.connect(g);g.connect(A.destination);s.start();s.stop(t+1.2)})}
K.forEach(function(k,i){k.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;if(cur===i&&k.dataset.on)return;e.preventDefault();K.forEach(function(x){delete x.dataset.on});k.dataset.on=1;play(i);set(i)})});
var s={};try{s=JSON.parse(localStorage.getItem('hj-music-v1')||'{}')}catch(e){}var f=0;K.forEach(function(k,i){if(s['t'+('0'+(i+1)).slice(-2)]){k.className+=' done';k.title='끝까지 본 주제'}});while(f<K.length-1&&/done/.test(K[f].className))f++;set(f)})()'''

def main():
    import build as B
    s = old = OUT.read_text(encoding='utf-8'); s = re.sub(r'<style id="mu-tk5">.*?</style>', '', s, flags=re.S)
    i = s.index('<!--/hj-hero-->') + len('<!--/hj-hero-->'); j = s.index('<footer class="hjfoot">', i)
    G = lambda n: next(g for g in GROUPS if g['lo'] <= n <= g['hi'])
    keys = ''.join(f'<a style="--c:{G(t["no"])["c"]}" href="{B.fname(t)}"' + ('' if k % 7 in (2, 6) or k == len(B.TOPICS) - 1 else ' class="b"') + f' aria-label="{t["no"]}. {E(t["title"])}"><span>{B.KEY[k]}</span></a>' for k, t in enumerate(B.TOPICS))
    area = ''.join(f'<span style="grid-column:span {g["hi"] - g["lo"] + 1};--c:{g["c"]}">{g["name"]}</span>' for g in GROUPS)
    data = [[t['title'], DESC[t['no']], B.GR[t['no']], G(t['no'])['c'], G(t['no'])['name']] for t in B.TOPICS]
    gold = ''.join(f'<h2 class="hj-gold">{g["name"]}</h2>\n<div class="grid hj-gold" id="{g["id"]}">' + ''.join(f'<a class="card" href="{B.fname(t)}"><span class="tag">주제 {t["no"]:02d}</span><span class="nm">{E(t["title"])}</span><span class="de">{E(DESC[t["no"]])}</span></a>' for t in B.TOPICS if g['lo'] <= t['no'] <= g['hi']) + '</div>\n' for g in GROUPS)
    s = (s[:i] + f'\n<!--mu-menu--><style>{Q}h2.hj-gold{{display:none!important}}{CSS}</style><div class="pm"><div class="pm-t"><div aria-live="polite"><p class="ar"></p><h3></h3><p class="de"></p><a class="go">시작하기</a></div><img alt="" width="640" height="480" src="data:,"></div>'
         f'<div class="pm-g" aria-hidden="true">{area}</div><nav class="pm-k" aria-label="음악이론 주제 22가지">{keys}</nav></div><script>{JS.replace("DATA", json.dumps(data, ensure_ascii=False, separators=(",", ":")), 1)}</script><!--/mu-menu-->\n{gold}' + s[j:])
    s = re.sub(r'<p class="sub">.*?</p>', '<p class="sub">건반을 눌러 보세요. 흰 건반 하나가 주제 하나예요.</p>', s, count=1, flags=re.S)
    if s != old: OUT.write_text(s, encoding='utf-8')
    print('음악이론 메뉴', 'O' if s != old else '그대로')
if __name__ == '__main__': main()
