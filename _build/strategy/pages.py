#!/usr/bin/env python3
"""사고전략 화면(2026-12-26 재디자인). 메뉴는 탐구 다섯 단계의 '생각 도구 선반' 한 장(thinking/index.html, 교과를 고르면 그 교과의 쓰임으로 바뀜),
안쪽 39쪽은 자체 화면(hj-notheme): 교사용 안내(#teacher) · 학생 화면(#student, TV에서 한 장면씩) · 활동지(#sheet).
글은 data_routines.py·data_more.py, 활동지 칸은 build.py의 sheet_html(쓴 내용의 저장 열쇠가 칸 차례라 차례를 바꾸지 말 것), 그림은 thinking/img(art3d/). build.py가 부름."""
import base64, json, pathlib, re, sys
from concurrent.futures import ProcessPoolExecutor
H = pathlib.Path(__file__).resolve().parent; sys.path[:0] = [str(H), str(H.parent / 'break')]
import build as B, kit
from build import E, R, ST, STAGES, SUBJ, BY_ID, GUIDE, INK, rfile
OUT = B.OUT
EMO = re.compile('(?:[\U0001F000-\U0001FAFF\u2600-\u26FF\u2705\u2708-\u270F\u2728\u274C-\u2757\u2795-\u2797\u2B50\u2B55\u231A-\u23FF][\uFE0F\U0001F3FB-\U0001F3FF]?(?:\u200D[\U0001F000-\U0001FAFF\u2600-\u27BF]\uFE0F?)*) ?')
cl = lambda s: EMO.sub('', s)
nm = lambda x: x['ko'].split('(')[0]
uri = lambda i, s='': 'data:image/webp;base64,' + base64.b64encode((OUT / f'img/{s}{i}.webp').read_bytes()).decode()
SH = {'see-think-wonder': '사진 한\u00a0장에서 질문까지', 'think-puzzle-explore': '아는 것, 궁금한 것, 알아볼 방법', 'zoom-in': '조금씩 넓혀 보며 짐작 고치기', 'looking-ten-times-two': '열 가지 찾고 다시 열 가지', 'question-starts': '시작말로 질문 많이 만들기',
 'think-pair-share': '혼자, 둘이, 모두 함께', 'chalk-talk': '큰 종이에 글로만 이야기하기', 'compass-points': '제안을 네 방향으로 살피기', 'explanation-game': '이름 붙이고 까닭 설명하기', 'three-two-one-bridge': '배우기 전과 뒤를 잇기',
 'what-makes-you-say-that': '생각에 근거 붙이기', 'claim-support-question': '주장을 근거로 받치기', 'circle-of-viewpoints': '여러 사람의 눈으로 보기', 'step-inside': '그 사람의 마음으로 말하기', 'tug-of-war': '양쪽 까닭의 힘 견주기', 'red-light-yellow-light': '의심할 곳 찾아내기', 'parts-purposes-complexities': '부분으로 나누어 살피기',
 'generate-sort-connect-elaborate': '떠올린 것을 묶고 잇기', 'connect-extend-challenge': '아는 것에 새것 잇기', 'headlines': '핵심을 제목 한 줄로', 'color-symbol-image': '색과 상징, 그림으로 나타내기', 'sentence-phrase-word': '글에서 핵심 골라내기', 'i-used-to-think': '생각이 바뀐 까닭 돌아보기'}

CSS = r'''
@font-face{font-family:x}
:root{--c:COL;--b:color-mix(in srgb,var(--c) 13%,#fff);--bg:#fff;--acc:var(--c);--line:#DCE1E8}
body{font-size:18px;line-height:1.65}
.bk-top{border-bottom:1px solid var(--line)}
.bk-sw>div{width:min(860px,calc(100vw - 24px));padding:14px 18px 18px;max-height:calc(100dvh - 80px);overflow:auto}
.sw{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px 14px}.sw b{display:block;padding:6px 8px;font-size:14.5px;color:var(--soft)}.bk-top .sw a{height:auto;min-height:40px;padding:6px 8px;white-space:normal;line-height:1.3;font-size:16px}.sw.s1{grid-template-columns:repeat(2,minmax(0,1fr))}
.pane{display:none}.pane.on{display:block}
.w{width:min(1240px,100% - 48px);margin-inline:auto}
.hero{background:var(--b)}.hero .w{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:30px;align-items:end;padding-top:26px}.hero .tx{align-self:center;padding:6px 0 32px}
.hero img{display:block;width:100%;height:auto;max-height:290px;object-fit:contain;object-position:center bottom;margin-bottom:-14px}
.ki{font-size:17px;font-weight:700;color:var(--c)}h1{font-size:clamp(34px,4vw,54px);font-weight:800;line-height:1.18;letter-spacing:-.035em;margin:6px 0 12px;text-wrap:balance}.on1{font-size:20px;line-height:1.5}.en{font-size:15px;color:var(--soft);margin-top:10px}
.cols{display:grid;grid-template-columns:minmax(0,1fr) 370px;gap:56px;padding:40px 0 10px;align-items:start}
.pane h2{font-size:26px;font-weight:800;letter-spacing:-.025em;line-height:1.3;margin:0 0 14px}.pane h3{font-size:18px;font-weight:800;margin:0 0 4px}
.stp{list-style:none;padding:0;counter-reset:s}.stp li{counter-increment:s;display:grid;grid-template-columns:52px minmax(0,1fr);padding:18px 0;border-top:1px solid var(--line)}.stp li:first-child{border-top:3px solid var(--c)}
.stp li::before{content:counter(s);font-size:34px;font-weight:800;line-height:1.1;color:var(--c)}.stp .k{font-size:16px;font-weight:700;color:var(--soft)}.stp .q{font-size:25px;font-weight:800;line-height:1.35;letter-spacing:-.025em;margin:1px 0 6px}.stp .n{font-size:17px;color:#39445A}
.side{display:grid;gap:22px;font-size:17px;border-top:3px solid var(--ink);padding-top:18px}.side ul{padding-left:1.1em}.side li{margin:4px 0}.side dl{margin:0;display:grid;grid-template-columns:62px 1fr;gap:6px 10px}.side dt{font-weight:800}.side dd{margin:0}
.tb{width:100%;border-collapse:collapse;border-top:3px solid var(--ink);font-size:17.5px}.tb th,.tb td{text-align:left;vertical-align:top;padding:11px 14px 11px 0;border-bottom:1px solid var(--line)}.tb th{white-space:nowrap;font-weight:800;width:1%;padding-right:26px}.tb td a{font-weight:700;color:inherit;text-underline-offset:4px;text-decoration-color:var(--c)}.tb td:nth-child(2):not(:last-child){width:33%}
.blk{padding:34px 0 0}.tri{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:26px 44px;padding-top:36px}.tri ul{padding-left:1.1em;font-size:17px;border-top:3px solid var(--ink);padding-top:12px;margin-top:8px}.tri h2{font-size:21px;margin:0}.tri li{margin:5px 0}
.tools{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:20px 12px}.tools a{display:block;text-decoration:none;font-size:16.5px;font-weight:700;line-height:1.35;text-align:center}.tools img{display:block;width:100%;max-width:170px;margin:0 auto 8px;transition:transform .2s}.tools a:hover img{transform:translateY(-5px)}.tools a:hover{color:var(--c)}.tools small{display:block;font-weight:500;font-size:15px;color:var(--soft)}
.src{margin:44px 0 30px;padding-top:14px;border-top:1px solid var(--line);font-size:14.5px;line-height:1.6;color:var(--soft)}
/* 학생 화면 */
#student.on{display:flex;flex-direction:column;height:calc(100dvh - 57px);min-height:520px;background:var(--b)}#student:fullscreen{height:100vh}
.sl{flex:1;min-height:0;position:relative}.sl>div{position:absolute;inset:0;display:none;flex-direction:column;justify-content:center;padding:clamp(16px,3vh,40px) clamp(24px,6vw,120px);overflow:auto}.sl>div.on{display:flex}.sl>div>*{flex:none}
.sl .a{flex-direction:row;align-items:center;gap:4vw}.sl .a>div{flex:1;min-width:0}.sl .a img{flex:none;width:min(44vw,82vh);height:auto}
.st{font-size:clamp(22px,2.4vw,44px);font-weight:800;color:var(--c);line-height:1.3}#student .sq{font-size:clamp(38px,5.6vw,108px);font-weight:800;line-height:1.18;letter-spacing:-.04em;text-wrap:balance;margin:.12em 0 .45em}#student .sq.m{font-size:clamp(34px,4.4vw,84px)}
.sp{font-size:clamp(22px,2.3vw,44px);line-height:1.5;font-weight:600;text-wrap:pretty}
.say{list-style:none;padding:0;display:grid;gap:.45em;font-size:clamp(22px,2.4vw,46px);font-weight:600;line-height:1.35}.say li{padding-left:.75em;border-left:.16em solid var(--c)}
.ex{display:grid;gap:.6em;font-size:clamp(21px,2.1vw,40px);line-height:1.45;font-weight:600}.ex b{color:var(--c)}
.ck{list-style:none;padding:0;display:grid;gap:.5em}.ck button{display:flex;gap:.6em;align-items:center;text-align:left;font-size:clamp(23px,2.6vw,50px);font-weight:700;line-height:1.3;padding:.15em 0}.ck button::before{content:"";flex:none;width:1.15em;height:1.15em;border-radius:.2em;border:.1em solid var(--c);background:#fff}.ck button[aria-pressed=true]::before{background:var(--c) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7'/%3E%3C/svg%3E") center/84% no-repeat}
#student .tools{grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:1.4vh 1vw}#student .tools a{font-size:clamp(17px,1.35vw,28px)}#student .tools img{max-width:min(100%,23vh)}
.nv{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:18px;padding:10px clamp(16px,3vw,48px) 14px}.nv ol{display:flex;justify-content:center;list-style:none;padding:0;gap:4px;min-width:0}.nv ol button{padding:10px 14px;font-size:clamp(16px,1.2vw,22px);font-weight:700;color:var(--soft);border-bottom:4px solid transparent;white-space:nowrap}.nv ol button[aria-current]{color:var(--ink);border-color:var(--c)}
.nv>button,.nv>a{display:inline-flex;align-items:center;gap:8px;min-height:58px;padding:0 24px;border-radius:12px;font-size:20px;font-weight:800;text-decoration:none;white-space:nowrap}.nv .nx{background:var(--c);color:#fff}.nv .pv[disabled]{visibility:hidden}
/* 활동지 */
#sheet{background:#E9ECF1;padding-bottom:40px}.wbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;padding:16px 0;font-size:16px}.wbar button{min-height:48px;padding:0 14px;border-radius:10px;font-weight:700}.wbar button:hover{background:#0001}.wbar .go{background:var(--c);color:#fff;padding:0 22px;font-size:18px;font-weight:800}.wbar .go:hover{background:color-mix(in srgb,var(--c) 86%,#000)}.wbar span{color:var(--soft)}
WS
.ws{width:min(860px,100% - 24px);max-width:none;margin:0 auto;border:0;border-radius:2px;padding:34px 38px;box-shadow:0 1px 3px #0002,0 18px 40px -20px #0005;--wl:#C9D0DA;color:var(--ink)}
.ws-top{border-color:var(--c)}.ws-top h3{font-weight:800;letter-spacing:-.03em;color:var(--ink)}.ws-top small,.ws-hint,.ws-foot,.ten li,.bridge .ws-box .sub{color:#566175!important}.ws-box{border:1.5px solid #9AA5B5;border-radius:3px}.ws th,.ws td{border:1.5px solid #9AA5B5}.ws th{background:#EEF1F5}.fill{color:var(--ink)}.fill:focus{background-color:var(--b)}.ws-lab{font-weight:800}
.circ::before,.map::after,.zoom .frame{border-color:#9AA5B5}.compass .mid{border-color:#9AA5B5}.ws-note,.ws+*{display:revert}
@media (max-width:1000px){.cols{grid-template-columns:1fr;gap:30px}.side{grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}}
@media (max-width:760px){body{font-size:17px}.w{width:calc(100% - 36px)}.bk-top{gap:0;padding:0 6px;overflow:visible}.bk-top>i,.bk-top .fl{display:none}.bk-top a,.bk-top button,.bk-top summary{padding:0 8px;font-size:15.5px}.bk-top .bk-gr a{padding:0 8px}.bk-sw>summary{font-size:15.5px;max-width:31vw;overflow:hidden}.bk-sw>summary em{overflow:hidden;text-overflow:ellipsis}.bk-sw>div{position:fixed;left:12px;top:60px}.sw{grid-template-columns:1fr 1fr}
.hero .w{grid-template-columns:1fr;gap:0}.hero img{max-height:180px}.hero .tx{padding-bottom:12px;order:0}.stp li{grid-template-columns:38px 1fr}.stp .q{font-size:22px}.tb td:nth-child(2):not(:last-child){width:40%}
#student.on{height:auto;min-height:calc(100dvh - 57px)}.sl{display:grid}.sl>div{position:static;overflow:visible}.sl .a{flex-direction:column-reverse;text-align:left;gap:10px}.sl .a>div{flex:none;width:100%}.sl .a img{width:min(76vw,320px)}#student .tools{grid-template-columns:repeat(2,1fr)}.nv{position:sticky;bottom:0;background:var(--b);gap:6px;padding-inline:14px}.nv ol{display:none}.nv{grid-template-columns:auto auto;justify-content:space-between}.ws{padding:16px 14px}}
.bk-sw>summary em{font-style:normal}.no-dot{display:none}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
@media print{@page{size:A4;margin:12mm}:root{color-scheme:light}html,body{background:#fff!important}body{display:block;font-size:11.5pt}.bk-top,.wbar,.hjfoot,.nv,.hj-watch{display:none!important}main{display:block;overflow:visible}.pane{display:none!important}body[data-print=teacher] #teacher,body[data-print=sheet] #sheet,body:not([data-print]) #teacher{display:block!important}
#sheet{background:none;padding:0}.ws{box-shadow:none;padding:0;width:100%;zoom:.9}.ws,.ws *{-webkit-print-color-adjust:exact;print-color-adjust:exact}.fill:focus{background-color:transparent}
.w{width:100%}.hero{background:none}.hero .w{grid-template-columns:1fr 46mm;padding:0}.hero .tx{padding:0 0 4mm}.hero img{max-height:32mm;margin:0}h1{font-size:23pt}.on1{font-size:12pt}.en,.ki{font-size:10pt}.cols{grid-template-columns:1fr 56mm;gap:8mm;padding:4mm 0 0}.pane h2{font-size:14pt;margin-bottom:2mm}.stp li{grid-template-columns:9mm 1fr;padding:2.4mm 0;break-inside:avoid}.stp li::before{font-size:17pt}.stp .q{font-size:13.5pt}.stp .n,.stp .k,.side,.tb,.tri ul{font-size:10pt;line-height:1.5}.side{grid-template-columns:minmax(0,1fr);gap:3mm;padding-top:3mm}.side dl{grid-template-columns:12mm 1fr;gap:1mm 2mm}.side li,.tri li{margin:1px 0}.tb tr{break-inside:avoid}.tb th,.tb td{padding:1.6mm 3mm 1.6mm 0}.blk{padding-top:6mm}.tri{padding-top:6mm;gap:6mm;grid-template-columns:repeat(3,1fr)}.tri>div{break-inside:avoid}.tri h2{font-size:12.5pt}.same{display:none}.src{margin:5mm 0 0;font-size:8pt}}
'''.replace("@font-face{font-family:x}\n", '')
JS = r'''(function(){
var P=['teacher','student','sheet'],$=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},T=A('.bk-gr a'),B=document.body;
function show(id){if(P.indexOf(id)<0)id=P[0];T.forEach(function(t){if(t.dataset.p===id)t.setAttribute('aria-current','page');else t.removeAttribute('aria-current')});P.forEach(function(p){document.getElementById(p).classList.toggle('on',p===id)});B.dataset.v=id;$('#prT').hidden=id!=='teacher';$('#kidFull').hidden=id!=='student'||!document.documentElement.requestFullscreen}
A('[data-p]').forEach(function(t){t.addEventListener('click',function(e){e.preventDefault();history.replaceState(null,'','#'+t.dataset.p);show(t.dataset.p);scrollTo(0,0)})});addEventListener('hashchange',function(){show(location.hash.slice(1))});show(location.hash.slice(1));
/* 학생 화면: 한 장면씩 */
var S=A('.sl>div'),N=A('.nv ol button'),nx=$('.nx:not(a)'),pv=$('.pv'),go=$('a.nx'),n=0;
function sl(i){n=Math.max(0,Math.min(S.length-1,i));S.forEach(function(d,k){d.classList.toggle('on',k===n)});N.forEach(function(b,k){if(k===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});pv.disabled=!n;nx.hidden=n===S.length-1;go.hidden=!nx.hidden}
nx.onclick=function(){sl(n+1)};pv.onclick=function(){sl(n-1)};N.forEach(function(b,k){b.onclick=function(){sl(k)}});sl(0);
addEventListener('keydown',function(e){if(B.dataset.v!=='student'||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();sl(n+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();sl(n-1)}});
A('.ck button').forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}});
$('#kidFull').onclick=function(){if(document.fullscreenElement)document.exitFullscreen();else $('#student').requestFullscreen()};go.addEventListener('click',function(){if(document.fullscreenElement)document.exitFullscreen()});
addEventListener('click',function(e){A('details[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});
/* 활동지: 이 기기에만 저장(예전과 같은 열쇠) */
var KEY='hj-think-v1:'+location.pathname.replace(/^.*\/thinking\//,''),data={};try{data=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}}
var F=A('[data-k]');F.forEach(function(f){var k=f.dataset.k;
 if(f.tagName==='BUTTON'){if(data[k])f.setAttribute('aria-pressed','true');f.addEventListener('click',function(){var on=f.getAttribute('aria-pressed')!=='true';if(f.dataset.grp)A('[data-grp="'+f.dataset.grp+'"]').forEach(function(o){o.setAttribute('aria-pressed','false');delete data[o.dataset.k]});f.setAttribute('aria-pressed',on);if(on)data[k]=1;else delete data[k];save()});return}
 if(data[k])f.innerText=data[k];var tm;f.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){var v=f.innerText.replace(/\n$/,'');if(v.trim())data[k]=v;else delete data[k];save()},300)})});
addEventListener('beforeprint',function(){if(!B.dataset.print)B.dataset.print=B.dataset.v==='sheet'?'sheet':'teacher'});addEventListener('afterprint',function(){delete B.dataset.print});
A('[data-print]').forEach(function(b){if(b===B)return;b.addEventListener('click',function(){if(b.dataset.blank){var keep=F.map(function(f){return f.tagName==='BUTTON'?f.getAttribute('aria-pressed'):f.innerText});F.forEach(function(f){if(f.tagName==='BUTTON')f.setAttribute('aria-pressed','false');else f.innerText=''});
  var back=function(){F.forEach(function(f,i){if(f.tagName==='BUTTON')f.setAttribute('aria-pressed',keep[i]||'false');else f.innerText=keep[i]});removeEventListener('afterprint',back)};addEventListener('afterprint',back)}B.dataset.print=b.dataset.print;window.print()})});
$('#wsClear').onclick=function(){if(!confirm('이 활동지에 쓴 내용을 모두 지울까요?'))return;F.forEach(function(f){if(f.tagName==='BUTTON')f.setAttribute('aria-pressed','false');else f.innerText=''});data={};save()};
})();'''
_c = B.CSS; WS = _c[_c.index('/* 활동지 */'):_c.index('@media print{')].replace('var(--display)', 'inherit').replace('#2A221C', '#141A26')

ul = lambda xs: '<ul>' + ''.join(f'<li>{x}</li>' for x in xs) + '</ul>'
el = lambda xs: ul(map(E, xs))
def tri(*a): return '<div class="tri">' + ''.join(f'<div><h2>{h}</h2>{el(xs)}</div>' for h, xs in a) + '</div>'
def tools(xs, base, hash_='', txt=None, n=5):
    return f'<ul class="tools" style="--n:{n}">' + ''.join(f'<li><a href="{base}{rfile(x)}{hash_}"><img src="{uri(x["id"], "s/")}" alt="" width="240" height="180">{E(nm(x))}' + (f'<small>{E(txt[x["id"]])}</small>' if txt else '') + '</a></li>' for x in xs) + '</ul>'
def hero(ki, h1, one, img, en=''):
    return f'<header class="hero"><div class="w"><div class="tx"><p class="ki">{ki}</p><h1>{E(h1)}</h1><p class="on1">{E(one)}</p>' + (f'<p class="en">{E(en)}</p>' if en else '') + f'</div><img src="{uri(img)}" alt="" width="640" height="480"></div></header>'
def flow(l, more=''): return f'<div class="blk"><h2>수업 예시 40분: {E(l[0])}</h2><table class="tb">' + ''.join(f'<tr><th>{E(a)}</th><td>{E(b)}</td></tr>' for a, b in l[1]) + '</table></div>'
def s_first(k, t, p, img): return (k, f'<div class="a"><div><h2 class="sq m">{E(t)}</h2><p class="sp">{E(p)}</p></div><img src="{uri(img)}" alt="" width="640" height="480"></div>')
def s_check(k, t, xs): return (k, f'<div><p class="st">{t}</p><ul class="ck" style="margin-top:.8em">' + ''.join(f'<li><button type="button" aria-pressed="false">{E(x)}</button></li>' for x in xs) + '</ul></div>')
def s_say(k, t, xs): return (k, f'<div><h2 class="sq m">{t}</h2><ul class="say">' + ''.join(f'<li>{E(x)}</li>' for x in xs) + '</ul></div>')
def src(url=B.TOOLBOX, note=''): return '<div class="src">' + ''.join(f'<p>{x}</p>' for x in (f'출처: {B.SRC_LINE.format(u=url)}', note, B.LICENSE, '재구성, 글: 초등교사 홍지희') if x) + '</div>'

def page(path, title, col, sw, name, teacher, slides, sheet, url=B.TOOLBOX, note=''):
    up = '../' if '/' in path else ''
    sh = re.sub(r'<div class="btns">.*?</div><p class="ws-note">.*?</p>', '', sheet, count=1, flags=re.S); assert 'btns' not in sh
    top = (f'<header class="bk-top"><a href="{up}index.html" aria-label="사고전략으로">{{i:back}}<span class="bk-hide">사고전략</span></a><i aria-hidden="true"></i><details class="bk-pop bk-sw"><summary><em>{E(name)}</em>{{i:down}}</summary><div>{sw}</div></details><i aria-hidden="true"></i>'
           '<nav class="bk-gr" aria-label="보기"><a href="#teacher" data-p="teacher">교사용<span class="fl">안내</span></a><a href="#student" data-p="student">학생<span class="fl">화면</span></a><a href="#sheet" data-p="sheet">활동지</a></nav><span class="bk-sp"></span>'
           '<button type="button" id="prT" data-print="teacher">{i:print}<span class="fl">안내 인쇄</span></button><button type="button" id="kidFull">{i:full}<span class="fl">크게 띄우기</span></button></header>')
    stu = ''.join(h.replace('<div', f'<div data-n="{i}"', 1) for i, (_, h) in enumerate(slides))
    nav = '<div class="nv"><button type="button" class="pv">{i:prev}앞으로</button><ol>' + ''.join(f'<li><button type="button">{E(k)}</button></li>' for k, _ in slides) + '</ol><button type="button" class="nx">이어서{i:next}</button><a class="nx" href="#sheet" data-p="sheet" hidden>활동지 쓰기{i:next}</a></div>'
    body = (f'{top}\n<main>\n<section class="pane" id="teacher">{teacher}<div class="w">{src(url, note)}</div></section>\n<section class="pane" id="student" aria-label="학생 화면"><div class="sl">{stu}</div>{nav}</section>\n'
            f'<section class="pane" id="sheet"><div class="wbar"><button type="button" class="go" data-print="sheet" data-blank="1">빈 활동지 인쇄</button><button type="button" data-print="sheet">쓴 내용과 함께 인쇄</button><button type="button" id="wsClear">모두 지우기</button><span>칸을 눌러 바로 써도 돼요. 쓴 내용은 이 기기에만 남아요.</span></div>{sh}</section>\n</main>')
    return path, title, kit.icons(cl(body)), CSS.replace('COL', col, 1).replace('WS', WS, 1)

def write(a):
    path, title, body, css = a; out = OUT / path; old = out.read_text(encoding='utf-8') if out.exists() else ''
    f = kit.font(re.sub(r'data:[^"\')]+', '', title + body + JS + kit.FOOT), old)
    s = (f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>{E(title)} · 초등교사 홍지희</title>\n<meta name="hj-notheme" content="1">\n<style>{f}\n{kit.rd(kit.HERE / "base.css")}\n{css}</style></head><body>\n{body}\n{kit.FOOT}\n<script>{JS}</script>\n<script>{kit.watch()}</script>\n</body></html>\n')
    if kit.bare(old) == s: return 0
    out.write_text(s, encoding='utf-8'); return 1

def sw_r(cur): return '<div class="sw">' + ''.join(f'<div><b>{s["n"]}. {E(s["name"])}</b>' + ''.join(f'<a href="{rfile(x)}"' + (' aria-current="page"' if x['id'] == cur else '') + f'>{E(nm(x))}</a>' for x in R if x['stage'] == s['n']) + '</div>' for s in STAGES) + '</div>'
def sw_l(xs, cur): return '<div class="sw s1">' + ''.join(f'<a href="{i}.html"' + (' aria-current="page"' if i == cur else '') + f'>{E(t)}</a>' for i, t in xs) + '</div>'

def routine(x):
    st = ST[x['stage']]; k = x['kid']; also = ''.join(f', {n}단계에도 알맞음' for n in x['also'])
    same = [y for y in R if y is not x and (y['stage'] == x['stage'] or x['stage'] in y['also'])]
    side = (f'<div><h3>목적</h3><p>{E(x["purpose"])}</p></div><div><h3>이럴 때 써요</h3>{el(x["when"])}</div><div><h3>학년에 맞게</h3><dl>' + ''.join(f'<dt>{E(a)}</dt><dd>{E(b)}</dd>' for a, b in x['levels'].items()) + '</dl></div>'
            + '<p class="en">' + (f'원래 묶음: 『Making Thinking Visible』 “{B.MTV[x["mtv"]]}”' if x['mtv'] else '원래 묶음: PZ 사고 루틴 도구 상자 수록') + '</p>')
    te = (hero(f'탐구 {st["n"]}단계 {E(st["name"])}{also}', nm(x), x['one'], x['id'], f'{x["en"]}, {x["time"]}, {x["group"]}') + '<div class="w"><div class="cols"><div><h2>이렇게 진행해요</h2><ol class="stp">'
          + ''.join(f'<li><div><p class="k">{E(a)}</p><p class="q">{E(q)}</p>' + (f'<p class="n">{E(n)}</p>' if n else '') + '</div></li>' for a, q, n in x['steps']) + f'</ol></div><aside class="side">{side}</aside></div>'
          + '<div class="blk"><h2>교과마다 이렇게</h2><table class="tb">' + ''.join(f'<tr><th>{E(a)}</th><td>{E(b)}</td></tr>' for a, b in x['subj'].items()) + '</table></div>'
          + tri(('이렇게 하면 더 좋아요', x['tips']), ('주의할 점', x['caution']), ('무엇을 볼까요', x['look']))
          + f'<div class="blk same"><h2>{st["n"]}단계의 다른 생각 도구</h2>{tools(same, "")}</div></div>')
    sl = [s_first('처음', nm(x), k['intro'], x['id'])]
    for i, (a, q, stems) in enumerate(k['steps'], 1): sl.append((f'{i}. {a}', f'<div><p class="st">{i}. {E(a)}</p><h2 class="sq">{E(q)}</h2><ul class="say">' + ''.join(f'<li>{E(z)}</li>' for z in stems) + '</ul></div>'))
    ex = [re.sub(r'^([^—]{1,30}?) — ', r'<b>\1</b> ', E(p)) for p in re.split(r' / ', re.sub(r'^(\([^)]*\)) ', r'\1 / ', k['ex']))]
    sl += [('예시', '<div><p class="st">이렇게 해 봐요</p><div class="ex" style="margin-top:.7em">' + ''.join(f'<p>{p}</p>' for p in ex) + '</div></div>'), s_check('돌아보기', '스스로 돌아봐요', k['check'])]
    return page(f'routines/{rfile(x)}', f'{x["ko"]} ({x["en"]}) · 사고전략', INK[x['stage']], sw_r(x['id']), nm(x), te, sl, B.sheet_html(x['ko'], f'{x["en"]}, {st["n"]}단계 {st["name"]}', x['sheet']), x['url'])

def stage(s):
    rs = [x for x in R if x['stage'] == s['n'] or s['n'] in x['also']]
    te = (hero(f'탐구 {s["n"]}단계, {E(s["short"])}', s['name'], s['q'], rs[0]['id']) + f'<div class="w"><div class="cols"><div><h2>이 단계에서 물어요</h2><ol class="stp">' + ''.join(f'<li><p class="q" style="margin:0">{E(q)}</p></li>' for q in s['questions'])
          + f'</ol></div><aside class="side"><div><h3>이 단계는</h3><p>{E(s["purpose"])}</p></div><div><h3>학생이 하는 일</h3>{el(s["kids_do"])}</div><div><h3>교사의 역할</h3>{el(s["teacher"])}</div></aside></div>'
          + '<div class="blk"><h2>어떤 생각 도구를 고를까요</h2><table class="tb">' + ''.join(f'<tr><td style="width:33%"><a href="../routines/{rfile(BY_ID[i])}">{E(nm(BY_ID[i]))}</a></td><td>{E(w)}</td></tr>' for i, w in s['choose']) + '</table></div>'
          + flow(s['lesson']) + tri(('무엇을 볼까요', s['assess']), ('주의할 점', s['pitfall'])) + '</div>')
    sl = [s_first('처음', f'{s["n"]}단계 {s["name"]}', s['kid_intro'], rs[0]['id']), s_say('하는 일', '이 단계에서 우리는', s['kids_do']), ('생각 도구', f'<div><p class="st" style="margin-bottom:.6em">이 단계의 생각 도구</p>{tools(rs, "../routines/", "#student", n=min(5, len(rs)) if len(rs) != 7 else 4)}</div>'),
          s_say('말하기', '이렇게 말해요', s['kid_stems']), s_check('약속', '우리의 약속', s['kid_promise'])]
    return page(f'stage/{s["id"]}.html', f'{s["n"]}단계 {s["name"]} · 사고전략', INK[s['n']], sw_l([(t['id'], f'{t["n"]}단계 {t["name"]}') for t in STAGES], s['id']), f'{s["n"]}단계 {s["name"]}', te, sl, B.sheet_html(f'{s["n"]}단계 {s["name"]} 노트', f'{s["short"]}, {s["q"]}', s['sheet']), note=B.STAGE_NOTE)

def subj(j):
    im = j['picks'][0][1]; kc = [(BY_ID[i], t) for i, t in j['kid_cards']]
    te = (hero('교과별 사고전략', f'{j["nm"]} 수업과 사고전략', j['why'], im) + '<div class="w"><div class="blk"><h2>탐구 단계마다 고른 생각 도구</h2><table class="tb">'
          + ''.join(f'<tr><th>{n}단계 {E(ST[n]["name"])}</th><td><a href="../routines/{rfile(BY_ID[i])}">{E(nm(BY_ID[i]))}</a></td><td>{E(t)}</td></tr>' for n, i, t in j['picks']) + '</table></div>' + flow(j['lesson']) + tri(('이렇게 하면 더 좋아요', j['tips'])) + '</div>')
    sl = [s_first('처음', f'{j["nm"]} 시간의 생각 도구', j['kid_intro'], im), ('생각 도구', f'<div><p class="st" style="margin-bottom:.6em">하나를 골라 볼까요?</p>{tools([x for x, _ in kc], "../routines/", "#student", {x["id"]: t for x, t in kc}, n=min(5, len(kc)))}</div>'),
          s_check('약속', '생각 약속', ['먼저 혼자 생각해요.', '생각에 “왜냐하면”을 붙여요.', '친구 생각을 끝까지 듣고 이어 말해요.', '생각이 바뀌어도 괜찮아요. 자란 거예요!'])]
    return page(f'subject/{j["id"]}.html', f'{j["nm"]} 수업과 사고전략', f'color-mix(in srgb,{j["acc"]} 82%,#000)', sw_l([(t['id'], t['nm']) for t in SUBJ], j['id']), j['nm'], te, sl, B.sheet_html(f'{j["nm"]} 생각 활동지', '사고전략으로 생각을 보이게 해요', j['sheet']))

def guide():
    old = B.guide_page(); sheet = old[old.index('<h2>🖨️ 활동지</h2>') + len('<h2>🖨️ 활동지</h2>'):]; sheet = sheet[:sheet.index('</section>')]
    pz = re.search(r'<h3>Project Zero는</h3><p[^>]*>(.*?)</p>', old, re.S)[1]; kid = re.search(r'<p class="bubble">.*?— (.*?)</p>', old, re.S)[1]
    te = (hero('처음 읽는 안내', '사고전략, 이렇게 시작해요', '하버드 대학교 Project Zero의 사고 루틴으로 학생의 생각을 보이게 하는 수업 안내', 'i-used-to-think', 'Project Zero Thinking Routines') + '<div class="w"><div class="cols"><div><h2>시작하는 방법</h2><ol class="stp">'
          + ''.join(f'<li><div><p class="q">{E(a)}</p><p class="n">{E(b)}</p></div></li>' for a, b in GUIDE['start']) + f'</ol></div><aside class="side"><div><h3>사고전략(사고 루틴)이란</h3>{ul(GUIDE["core"])}</div><div><h3>Project Zero는</h3><p>{pz}</p></div></aside></div>'
          + f'<div class="blk"><h2>탐구 다섯 단계와 생각 도구</h2><p style="margin-bottom:12px">{E(GUIDE["cycle"])}</p><table class="tb">' + ''.join(f'<tr><th><a style="color:inherit" href="stage/{s["id"]}.html">{s["n"]}. {E(s["name"])}</a></th><td>' + ', '.join(f'<a href="routines/{rfile(BY_ID[i])}">{E(nm(BY_ID[i]))}</a>' for i, _ in s['choose']) + '</td></tr>' for s in STAGES) + '</table></div>'
          + '<div class="tri"><div><h2>이 방을 쓰는 법</h2><ul><li>사고전략 첫 화면에서 탐구 단계의 선반을 보고 고르거나, 위에서 교과를 고르면 그 교과에 맞는 도구와 쓰임만 남아요.</li><li>생각 도구마다 교사용 안내, 학생 화면, 활동지가 있어요.</li><li>학생 화면은 “크게 띄우기”로 TV에 한 장면씩 보여 줄 수 있고, 활동지는 화면에서 쓰거나 A4로 인쇄할 수 있어요.</li></ul></div></div></div>')
    sl = [('처음', f'<div class="a"><div><h2 class="sq m">생각 도구가 뭐예요?</h2><p class="sp">{kid}</p></div><img src="{uri("i-used-to-think")}" alt="" width="640" height="480"></div>')]
    sl += [(f'{s["n"]}. {s["name"].split()[0]}', f'<div><p class="st">{s["n"]}. {E(s["name"])}</p><h2 class="sq">{E(s["q"])}</h2><ul class="say">' + ''.join(f'<li>{E(z)}</li>' for z in s['kid_stems'][:2]) + '</ul></div>') for s in STAGES]
    sl.append(s_check('약속', '생각하는 교실의 약속', ['천천히 자세히 봐요.', '먼저 혼자 생각해요.', '생각에 “왜냐하면”을 붙여요.', '친구 생각을 끝까지 듣고 이어 말해요.', '생각이 바뀌는 건 생각이 자란 거예요.']))
    return page('guide.html', '사고전략, 이렇게 시작해요', '#5A46A8', sw_l([('guide', '사고전략, 이렇게 시작해요')], 'guide').replace('s1', 's1 one'), '처음 안내', te, sl, sheet, note=B.STAGE_NOTE)

# ── 메뉴: 생각 도구 선반 ──
Q = 'html:not(#a):not(#b):not(#c) body main '
MCSS = f'''
{Q}h2.hj-gold{{display:none!important}}
{Q}.tk{{margin:0 0 26px;font-size:17px}}
{Q}.tk-s{{display:flex;flex-wrap:wrap;align-items:end;gap:0 2px;border-bottom:1px solid #CDD4DE;margin:0 0 4px}}{Q}.tk-s button{{position:relative;border:0;background:none;border-radius:0;box-shadow:none;padding:9px 12px 13px;font:inherit;font-size:18px;font-weight:600;color:#515C6E;cursor:pointer}}{Q}.tk-s button:hover{{color:#141A26}}{Q}.tk-s button[aria-pressed=true]{{color:#141A26;font-weight:800;box-shadow:inset 0 -4px 0 #14213D}}{Q}.tk-s a{{margin-left:auto;padding:9px 4px 13px;color:#14213D;font-weight:700;text-underline-offset:5px}}
{Q}.tk-w{{display:flex;flex-wrap:wrap;gap:4px 24px;align-items:baseline;margin:0;padding:14px 0 2px;max-width:none;font-size:17px}}{Q}.tk-w a{{color:inherit;font-weight:700;text-underline-offset:4px}}{Q}.tk-wt{{flex:1 1 100%}}{Q}.tk-w[hidden]{{display:none}}
{Q}.tk-r{{display:grid;grid-template-columns:236px minmax(0,1fr);gap:0 22px;margin:14px 0 0;padding:16px 26px 16px 26px;border-radius:12px;background:color-mix(in srgb,var(--c) 12%,#fff);color:#141A26;scroll-margin-top:80px}}{Q}.tk-r[hidden]{{display:none}}
{Q}.tk-h{{align-self:center}}{Q}.tk-h b{{display:block;font-size:16px;font-weight:700;color:var(--c)}}{Q}.tk-h h2{{margin:1px 0 6px;padding:0;border:0;font-size:25px;font-weight:800;line-height:1.25;letter-spacing:-.03em;color:#141A26}}{Q}.tk-h h2::before{{content:none}}{Q}.tk-h p{{margin:0 0 10px;font-size:16px;line-height:1.45;color:#3C475B}}{Q}.tk-h nav{{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:15.5px}}{Q}.tk-h nav a{{color:#141A26;font-weight:700;text-underline-offset:4px;text-decoration-color:var(--c)}}
{Q}.tk-l{{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:14px 0;list-style:none;margin:0;padding:0}}
{Q}.tk-l a{{display:block;height:100%;color:inherit;text-decoration:none;text-align:center}}{Q}.tk-l i{{display:flex;align-items:end;justify-content:center;height:138px;padding:0 9px;border-bottom:9px solid color-mix(in srgb,var(--c) 42%,#fff);box-shadow:inset 0 -2px 0 color-mix(in srgb,var(--c) 70%,#fff)}}{Q}.tk-l img{{display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom;transition:transform .2s}}{Q}.tk-l a:hover img,{Q}.tk-l a:focus-visible img{{transform:translateY(-7px)}}
{Q}.tk-l strong{{display:block;padding:10px 6px 0;font-size:17.5px;font-weight:800;line-height:1.3;letter-spacing:-.03em;text-wrap:balance}}{Q}.tk-l small{{display:block;padding:3px 8px 0;font-size:15px;line-height:1.4;color:#3C475B;text-wrap:balance}}{Q}.tk-l a:hover strong{{color:var(--c)}}
@media (max-width:1180px){{{Q}.tk-e{{display:none}}{Q}.tk-r{{grid-template-columns:1fr;gap:14px}}{Q}.tk-h{{display:flex;flex-wrap:wrap;gap:0 12px;align-items:baseline}}{Q}.tk-h nav{{flex:1 1 100%;padding-top:4px}}{Q}.tk-h h2,{Q}.tk-h p{{margin:0}}{Q}.tk-l{{grid-template-columns:repeat(min(5,var(--n)),minmax(0,1fr))}}}}
@media (max-width:820px){{{Q}.tk-h{{display:block}}{Q}.tk-h p{{margin:2px 0 6px}}{Q}.tk-l{{grid-template-columns:repeat(3,minmax(0,1fr))}}{Q}.tk-r{{padding:16px}}}}
@media (max-width:520px){{{Q}.tk{{margin-inline:-6px}}{Q}.tk-l{{grid-template-columns:1fr 1fr}}{Q}.tk-l i{{height:112px}}{Q}.tk-s button{{padding:8px 9px 11px;font-size:17px}}{Q}.tk-s a{{margin:0;width:100%;padding:6px 9px 12px}}}}'''
MJS = r'''(function(){var D=JSON.parse(document.getElementById('tkD').textContent),R=[].slice.call(document.querySelectorAll('.tk-r')),B=[].slice.call(document.querySelectorAll('.tk-s button')),w=document.querySelector('.tk-w'),
O=R.map(function(r){return r.querySelector('.tk-l').innerHTML}),K={};document.querySelectorAll('.tk-l li').forEach(function(l){K[l.dataset.i]=l.outerHTML});
function pick(k,put){if(!D[k])k='';B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});w.hidden=!k;R.forEach(function(r,i){var u=r.querySelector('.tk-l'),L=k?D[k].p.filter(function(q){return q[0]===i+1}):null;r.hidden=!!L&&!L.length;u.innerHTML=L?'':O[i];if(L)L.forEach(function(q){var t=document.createElement('ul');t.innerHTML=K[q[1]];t.querySelector('small').textContent=q[2];u.appendChild(t.firstChild)});if(L)for(var m=L.length;m<5;m++){var e=document.createElement('li');e.className='tk-e';e.innerHTML='<i></i>';u.appendChild(e)}u.style.setProperty('--n',L?Math.max(5,L.length):+u.dataset.n)});
if(k){w.innerHTML='';var p=document.createElement('span');p.className='tk-wt';p.textContent=D[k].w;w.appendChild(p);[['teacher','교사용 안내'],['student','학생 화면'],['sheet','활동지']].forEach(function(q){var a=document.createElement('a');a.href='subject/'+k+'.html#'+q[0];a.textContent=D[k].n+' '+q[1];w.appendChild(a)})}
if(put)history.replaceState(null,'',k?'#'+k:location.pathname+location.search)}
B.forEach(function(b){b.onclick=function(){pick(b.dataset.k,1)}});function hash(){var h=location.hash.slice(1);if(D[h])pick(h);else if(/^s[1-5]$/.test(h)){pick('');document.getElementById(h).scrollIntoView()}}addEventListener('hashchange',hash);hash()})()'''
def menu():
    rows = ''
    for s in STAGES:
        rs = [x for x in R if x['stage'] == s['n'] or s['n'] in x['also']]
        rows += (f'<section class="tk-r" id="{s["id"]}" style="--c:{INK[s["n"]]}"><div class="tk-h"><b>{s["n"]}단계</b><h2>{E(s["name"])}</h2><p>{E(s["q"])}</p><nav aria-label="{s["n"]}단계 자료">' + ''.join(f'<a href="stage/{s["id"]}.html#{h}">{t}</a>' for h, t in (('teacher', '단계 안내'), ('student', '학생 화면'), ('sheet', '활동지')))
                 + f'</nav></div><ul class="tk-l" data-n="{len(rs)}" style="--n:{len(rs)}">' + ''.join(f'<li data-i="{x["id"]}"><a href="routines/{rfile(x)}"><i><img src="img/{x["id"]}.webp" alt="" width="640" height="480"{" loading=lazy" if s["n"] > 3 else ""}></i><strong>{E(nm(x))}</strong><small>{SH[x["id"]]}</small></a></li>' for x in rs) + '</ul></section>')
    D = {j['id']: dict(n=j['nm'], w=j['why'], p=[list(p) for p in j['picks']]) for j in SUBJ}
    blk = (f'<!--tk-menu--><style>{MCSS}</style><div class="tk"><div class="tk-s" role="group" aria-label="교과 고르기"><button type="button" data-k="" aria-pressed="true">모든 교과</button>' + ''.join(f'<button type="button" data-k="{j["id"]}" aria-pressed="false">{j["nm"]}</button>' for j in SUBJ)
           + f'<a href="guide.html">처음이라면, 시작 안내</a></div><div class="tk-w" hidden></div>{rows}</div><script type="application/json" id="tkD">{json.dumps(D, ensure_ascii=False).replace("<", "&lt;")}</script><script>{MJS}</script><!--/tk-menu-->\n')
    gold = re.sub(r'<h2>', '<h2 class="hj-gold">', B.root_menu()); a, b = gold.index('<h2 class="hj-gold">탐구 5단계'), gold.index('<h2 class="hj-gold">다른 방법')
    s = gold[:a] + blk + gold[b:].replace('<div class="grid">', '<div class="grid hj-gold">', 1)   # 카드는 숨겨 둠(교육 프로그램 펼침 메뉴가 읽음)
    return re.sub(r'<p class="sub">.*?</p>', '<p class="sub">학생의 생각을 보이게 하는 생각 도구 23가지. 수업의 어느 단계에 쓸지 보고 골라요.</p>', s, count=1, flags=re.S)
MOVE = '<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="robots" content="noindex"><title>사고전략으로 옮겨 가요</title><script>location.replace("../index.html"+location.hash)</script><meta http-equiv="refresh" content="1; url=../index.html"></head><body><p><a href="../index.html">사고전략 첫 화면으로 가기</a></p></body></html>\n'

def main():
    ps = [guide()] + [stage(s) for s in STAGES] + [subj(j) for j in SUBJ] + [routine(x) for x in R]
    for d in ('stage', 'subject', 'routines'): (OUT / d / 'index.html').write_text(MOVE, encoding='utf-8')   # 예전 메뉴 세 쪽의 주소
    (OUT / 'index.html').write_text(menu(), encoding='utf-8')
    try:   # 모든 쪽에 쓰는 글자로 한 번 줄여 두면 쪽마다 자르는 일이 빨라짐
        f = kit.font(re.sub(r'data:[^"\')]+', '', ''.join(a[1] + a[2] for a in ps) + JS + kit.FOOT)); small = base64.b64decode(re.search(r'base64,([^)]+)\)', f)[1])
        kit._src = lambda: small
    except (TypeError, AttributeError): pass
    with ProcessPoolExecutor(4) as ex: n = sum(ex.map(write, ps))
    print(f'사고전략: 메뉴 1, 자료 {len(ps)}쪽(바뀜 {n})')
if __name__ == '__main__': main()
