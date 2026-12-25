/* 역할놀이 카드 — 상황 하나에 카드 다섯 장(A4 한 장) + 교실 TV로 하는 화면. 종이 위의 글은 눌러서 바로 고침 */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hj-cc-role',P={g:3,bw:0};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,cur=null,q='';
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
/* 짙은·가운데·연한·하늘 — 교실 포스터와 같은 색 */
const C={'생활안전':['#5A3A22','#B4531F','#FBD091','#FFEBD0'],'교통안전':['#1B4630','#1A7A50','#B5DDA0','#DDF1F7'],'폭력예방 및 신변보호':['#2F2C6B','#5A55C8','#C5C3F2','#E6E8FC'],'약물 및 사이버 중독예방':['#0F3F4C','#0C7384','#A9DDE0','#DDF4F6'],'재난안전':['#6B1D17','#BF372B','#F8BFA9','#FDE8E0'],'직업안전':['#123A5E','#2C6FA9','#F3DC94','#E0EEF8'],'응급처치':['#7A1D30','#C5324A','#F9C3C8','#FDE9EA'],'감염병 교육':['#17503E','#23795A','#AEE3CB','#E2F6EE'],'인성교육':['#6B3550','#A94A75','#F8CBCF','#FDEDEE'],'학교폭력 예방교육':['#553318','#AF4627','#F1CE93','#FCF0D9'],'장애인식 개선교육':['#1F4675','#2A6DB6','#B6D8F7','#E3F0FD'],'장애인권교육':['#33415C','#4C67A6','#C6D3E8','#E9EEF6'],'학생 인권 교육':['#432668','#8049BE','#D8C0F4','#F1E7FC'],'다문화 이해교육':['#74301C','#B5482A','#F7D29A','#FDF1DC'],'통일교육':['#1D3F63','#2F6A90','#B4D5C0','#E0EDF5'],'독도 교육':['#0B3C5D','#1B6E9F','#9CD3EC','#DCF1FA'],'생명존중교육':['#33502B','#4A7A30','#C4E2A4','#EAF6E1']};
const e=(k,t)=>`<span data-f="${k}" contenteditable="true" spellcheck="false">${esc(nb(t))}</span>`;
const nb=t=>t.replace(/ (?=(?:줘|줄|준|주세요|주셔|봐|볼|보자|보는|돼|거야|거예요|수 있|적 없|때)(?![가-힣]*[을를이가은는] ))/g,'\u00a0');
const hq=t=>/^\(/.test(t)?t:'“'+t.replace(' / ','” “')+'”';
const pic=u=>{CCART.look=CCART.lookOf(u.id,u.i);return CCART.svg(u.art,{}).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')};
const vars=u=>{const c=C[u.sub]||C['교통안전'];return`--D:${c[0]};--M:${c[1]};--S:${c[2]};--B:${c[3]}`};
const SEE=['잘 들어 준 모습을 찾아요','마음이 전해진 말을 찾아요','나라면 뭐라고 할지 떠올려요'];
function sheet(){const u=cur;
 return `<article class="pg${P.bw?' bw':''}" style="${vars(u)}">
<section class="cd sit"><div><p class="k">상황 카드</p><h2>${e('t',u.t)}</h2><p class="s">${e('s',u.s)}</p><p class="od">상황 → 놀이 → 이야기 → ${u.tch?'다른 친구가 하기':'역할 바꾸기'}</p></div><div class="pic">${pic(u)}</div></section>
<section class="cd"><p class="k">${u.tch?'선생님이 읽는 카드':'역할 카드'}</p><h2>${e('a',u.a)}</h2><p class="l">첫마디</p><p class="v f">${e('a1',hq(u.a1))}</p><p class="l">이어서 하는 말</p><p class="v">${e('a2',hq(u.a2))}</p>${u.tch?'<p class="end">이 역할은 친구에게 맡기지 않아요.</p>':''}</section>
<section class="cd me"><p class="k">역할 카드</p><h2>나</h2><p class="l">내 마음</p><p class="v f">${e('me',u.me)}</p><p class="end">상대의 말을 듣고, 내가 할 말과 행동을 스스로 정해요.</p></section>
<section class="cd see"><p class="k">역할 카드</p><h2>지켜보는 사람</h2><ul>${SEE.map((t,i)=>`<li>${e('w'+i,t)}</li>`).join('')}</ul><p class="end">놀이가 끝나면 찾은 것을 친구에게 말해 줘요.</p></section>
<section class="cd tk"><p class="k">이야기 나누기 카드</p><p class="v f">${e('q',u.q)}</p><p class="l">이렇게 할 수도 있어요</p><p class="v" style="font-size:15pt">${e('ans',u.ans)}</p><p class="end">${e('why',u.why)}</p></section>
<footer>${CCLOGO.tag('p')}만든 사람: 초등교사 홍지희</footer></article>`}
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
const nrm=s=>s.replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase();
function list(){const L=D.filter(u=>!q||nrm(u.t+u.sub+u.s+u.a+u.a1).includes(nrm(q)));let s='',a='';for(const u of L){if(u.sub!==a)s+=`${a?'</ul>':''}<h2>${esc(a=u.sub)}</h2><ul>`;s+=`<li><button type="button" data-u="${D.indexOf(u)}" ${u===cur?'aria-current="true"':''}>${esc(u.t)}<small>나, ${esc(u.a)}</small></button></li>`}return s?s+'</ul>':'<p>찾는 말이 든 차시가 없어요. 다른 말로 찾거나 학년을 바꿔 보세요.</p>'}
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar">${CCLOGO.tag('lt')}<h1>역할놀이 카드</h1><p>인쇄해서 모둠끼리, 또는 교실 화면으로 함께 해요.</p><a href="index.html">창체 자료실</a></header>
<section class="side" aria-label="차시 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="q"><input id="q" type="search" autocomplete="off" aria-label="차시 찾기" placeholder="${P.g}학년에서 찾기" value="${esc(q)}"></div><div class="ls">${list()}</div></section>
<section class="main"><div class="set"><p>종이 위의 글을 누르면 고칠 수 있어요.</p><div class="op"><a class="dl" href="doll.html" target="_blank" rel="noopener">이 상황 인형</a><button type="button" data-bw aria-pressed="${!!P.bw}">흑백</button><button type="button" data-pr>인쇄하기</button><button type="button" class="go" data-tv>화면으로 하기</button></div></div><div class="vw"><div class="fit"></div></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c)$('.ls').scrollTop=Math.max(0,c.offsetTop-$('.ls').offsetTop-90)}
function draw(){$('.dl').href=`doll.html#${cur.id}/${cur.i+1}.${cur.j}`;$('.fit').innerHTML=sheet();size()}
function size(){const v=$('.vw'),f=$('.fit'),p=$('.pg');if(!p)return;const w=p.offsetWidth,h=p.offsetHeight,z=Math.min(1.25,(v.clientWidth-(innerWidth<861?0:14))/w,innerWidth<861?9:Math.max(.72,1.05*(v.clientHeight)/h));p.style.transform=`scale(${z})`;f.style.width=w*z+'px';f.style.height=h*z+'px'}
addEventListener('resize',size);
const addr=()=>history.replaceState(null,'',`#${cur.id}/${cur.i+1}`+(D.some(u=>u!==cur&&u.id===cur.id&&u.i===cur.i)?'.'+cur.j:''));
function open(u){cur=u;addr();$$('.ls button').forEach(b=>{D[+b.dataset.u]===u?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});draw();$('.vw').scrollTop=0}
/* 교실 TV로 하기 */
let n=0,shown=0;const ST=['상황','역할','놀이','이야기'];
const hill='<div class="hill"><svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg></div>';
function tv(){const u=cur,T=$('#tv');T.hidden=false;T.style.cssText=vars(u);const a=esc(u.a);
 const b=[()=>`<div class="tb two"><div class="tp">${pic(u)}</div><div class="tc big"><small>상황</small><h2>${esc(u.t)}</h2><p>${esc(nb(u.s))}</p></div></div>`,
 ()=>`<div class="tb two"><div class="tc"><small>${u.tch?'선생님이 맡아요':'한 사람이 맡아요'}</small><h2>${a}</h2><p>${u.tch?'선생님이 읽는 말을 듣고 답해요.':'첫마디를 먼저 해요. 화면에 할 말이 나와요.'}</p></div><div class="tc me"><small>한 사람이 맡아요</small><h2>나</h2><p>${esc(nb(u.me))}</p></div><div class="tc" style="grid-column:1/-1"><small>다른 친구들은 지켜봐요</small><p>마음이 전해진 말을 하나 찾아요.</p></div></div>`,
 ()=>`<div class="tb two"><div class="tp">${pic(u)}</div><div class="sd"><div class="tc"><small>${a}</small><p class="say">${esc(nb(hq(u.a1)))}</p>${shown?`<small>이어서 하는 말</small><p class="say">${esc(nb(hq(u.a2)))}</p>`:''}</div>${shown?'':'<button type="button" class="lk" data-more>이어서 하는 말 보기</button>'}<div class="tc me"><small>나</small><p>내가 할 말과 행동을 스스로 정해요.</p></div></div></div>`,
 ()=>`<div class="tb"><div class="tc"><small>함께 이야기해요</small><h2>${esc(nb(u.q))}</h2></div>${shown?`<div class="tc me"><small>이렇게 할 수도 있어요</small><p class="say">${esc(nb(u.ans))}</p><p>${esc(nb(u.why))}</p></div>`:'<button type="button" class="lk" data-more>이렇게 할 수도 있어요</button>'}</div>`][n]();
 T.innerHTML=hill+`<header class="th"><b>${CCLOGO.tag('n')}역할놀이</b><nav aria-label="차례">${ST.map((s,i)=>`<button type="button" data-n="${i}" ${i===n?'aria-current="step"':''}>${s}</button>`).join('')}</nav><button type="button" data-out>닫기</button></header>${b}<footer class="tf"><button type="button" data-n="${n-1}" ${n?'':'style="visibility:hidden"'}>이전</button><button type="button" class="go" data-n="${n<3?n+1:2}">${['역할 나누기','놀이 시작','이야기 나누기',u.tch?'다른 친구가 해 보기':'역할 바꿔 한 번 더'][n]}</button></footer>`;T.scrollTop=0}
function out(){$('#tv').hidden=true;$('#app').inert=false;if(document.fullscreenElement)document.exitFullscreen();const b=$('[data-tv]');b&&b.focus()}
addEventListener('keydown',x=>{if($('#tv').hidden)return;if(x.key==='Escape')out();else if(x.key==='ArrowRight'&&n<3){n++;shown=0;tv()}else if(x.key==='ArrowLeft'&&n){n--;shown=0;tv()}});
document.addEventListener('click',x=>{const b=x.target.closest('button');if(!b||!D)return;const d=b.dataset;
 if(d.g){P.g=+d.g;save();q='';load().then(()=>{const n=$(`[data-g="${d.g}"]`);n&&n.focus({preventScroll:true})})}else if(d.u){open(D[+d.u]);if(innerWidth<861)$('.main').scrollIntoView({behavior:'smooth'})}
 else if(d.tv!==undefined){n=0;shown=0;$('#app').inert=true;tv();$('#tv .go').focus();const r=document.documentElement.requestFullscreen;r&&r.call(document.documentElement).catch(()=>{})}else if(d.n){n=+d.n;shown=0;tv();$('#tv .go').focus()}else if(d.more!==undefined){shown=1;tv();$('#tv .go').focus()}else if(d.out!==undefined)out()
 else if(d.bw!==undefined){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);$('.pg').classList.toggle('bw',!!P.bw)}else if(d.pr!==undefined)document.fonts.ready.then(()=>print())});
document.addEventListener('input',x=>{if(x.target.id==='q'){q=x.target.value;$('.ls').innerHTML=list()}else if(x.target.dataset.f){const i=x.target.closest('.cd');if(i.scrollHeight>i.clientHeight+2)toast('글이 길어 카드를 넘어요. 조금 줄여 주세요')}});
document.addEventListener('keydown',x=>{if(x.key==='Enter'&&x.target.dataset&&x.target.dataset.f){x.preventDefault();x.target.blur()}});
document.addEventListener('paste',x=>{const t=x.target.closest&&x.target.closest('[data-f]');if(!t)return;x.preventDefault();document.execCommand('insertText',false,(x.clipboardData.getData('text/plain')||'').replace(/\s+/g,' '))});
async function load(){const h=/^#(g(\d)[^/]*)\/(\d+)(?:\.(\d))?/.exec(location.hash);if(h&&!D)P.g=+h[2];if(!D)$('#app').innerHTML='<p class="wait">카드를 가져오고 있어요</p>';try{const r=await fetch(`role/${P.g}.json`);if(!r.ok)throw 0;D=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>카드를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 const f=h&&D.find(u=>u.id===h[1]&&u.i===+h[3]-1&&(!h[4]||u.j===+h[4]));cur=f||h&&D.find(u=>u.id===h[1])||D[0];addr();shell();if(h&&!f)toast('이 차시는 역할놀이 카드가 없어요');document.fonts.ready.then(size)}
addEventListener('hashchange',()=>{const h=/^#(g\d[^/]*)\/(\d+)(?:\.(\d))?/.exec(location.hash);if(!h||!D)return;const u=D.find(u=>u.id===h[1]&&u.i===+h[2]-1&&(!h[3]||u.j===+h[3]));if(u){if(u!==cur)open(u)}else{D=null;load()}});
window.ROTEST={get D(){return D},open,set(u){cur=u;draw()}};
load();
})();
