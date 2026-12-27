/* 아침 5분 안전 — 날짜마다 정해진 이야기 하나(월~목), 금요일은 그 주 되돌아보기 */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hj-cc-morning',W7='일월화수목금토',store=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let g=3;try{const a=+localStorage.getItem(KEY)||+localStorage.getItem('hj-grade');if(a>=1&&a<=6)g=a}catch(e){}
const mid=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()),add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),same=(a,b)=>+a===+b,wk=d=>d.getDay()%6!==0;
const fwd=(d,s)=>{do d=add(d,s);while(!wk(d));return d};
const now=()=>{const h=/^#(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(location.hash),t=h?new Date(+h[1],h[2]-1,+h[3]):mid(new Date());return wk(t)?t:fwd(t,1)};
let D=null,day=now(),st=0,plan=null,pick=new Set(),extra=null;
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)};
const quiet=()=>{try{speechSynthesis.cancel()}catch(e){}};
/* ---- 그날 이야기 ---- */
const sp=d=>D.S[`${d.getMonth()+1}-${d.getDate()}`];
function uOf(d){const s=sp(d);if(s)return s[1];let n=0;for(let x=new Date(d.getFullYear(),d.getMonth(),1);x<d;x=add(x,1))if(wk(x)&&x.getDay()!==5&&!sp(x))n++;const L=D.D[d.getMonth()];return L[n%L.length]}
const week=d=>[4,3,2,1].map(n=>add(d,-n));
const isRev=d=>d.getDay()===5&&!sp(d);
const name=d=>{const s=sp(d);return s?s[0]:d.getDate()===4?'안전점검의 날':''};
function make(){if(extra!==null){const u=D.U[extra];return one(u)}
 if(isRev(day)){const L=week(day).map(d=>[d,D.U[uOf(d)]]);return {rev:1,t:'이번 주 되돌아보기',S:[...L.map(([d,u])=>({k:'ox',n:W7[d.getDay()]+'요일',u,o:u.ox[1]})),{k:'week',n:'약속',L}]}}
 return one(D.U[uOf(day)])}
const one=u=>({t:u.t,u,S:u.sp?[{k:'find',n:'그림에서 찾기',u},{k:'ox',n:'맞을까요?',u,o:u.ox[0]},{k:'ox',n:'한 번 더',u,o:u.ox[1]},{k:'pl',n:'약속',u}]:[{k:'see',n:'그림 보기',u},{k:'pick',n:'고르기',u},{k:'ox',n:'맞을까요?',u,o:u.ox[0]},{k:'pl',n:'약속',u}]});
/* ---- 그림 ---- */
const pic=(a,u,c='')=>{if(!a)return '';CCART.look=CCART.lookOf(u.id,u.i);return `<div class="pic ${c}">${CCART.svg(a,{})}</div>`};
const O='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#fff"/><circle cx="50" cy="50" r="34" fill="none" stroke="#2F7FD0" stroke-width="15"/></svg>',X='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 20l60 60M80 20 20 80" stroke="#fff" stroke-width="25" stroke-linecap="round"/><path d="M20 20l60 60M80 20 20 80" stroke="#E0563C" stroke-width="16" stroke-linecap="round"/></svg>';
const ar=d=>`<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const SN=m=>m>=3&&m<=5?'sp':m>=6&&m<=8?'su':m>=9&&m<=11?'au':'wi';
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="var(--h1)"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="var(--h2)"/></svg>';
/* ---- 화면 ---- */
const lg=(t,n)=>t.length>n?' class="lg"':'',ask=q=>/(\?|봐요\.|까요\.?)["”]?$/.test(q)?q:q+' 어떻게 할까요?';
function body(s){const u=s.u;
 if(s.k==='see')return `<p class="lead">무슨 일이 일어나고 있나요? 보이는 것을 이야기해 봐요.</p>${pic(u.art,u)}<h2${lg(u.q,40)}>${esc(u.q)}</h2>`;
 if(s.k==='pick'){const ok=u.ch.findIndex(c=>c[1]),dn=pick.has(ok);return `<h2${lg(u.q,40)}>${esc(ask(u.q))}</h2><div class="two">${pic(dn&&u.ch[ok][3]||u.art,u)}<ol class="cs">${u.ch.map((c,i)=>`<li class="${pick.has(i)?(c[1]?'y':'no'):''}"><button type="button" data-c="${i}" aria-pressed="${pick.has(i)}"><i>${i+1}</i><span>${esc(c[0])}</span>${pick.has(i)?`<small>${esc(c[2])}</small>`:''}</button></li>`).join('')}</ol></div>`}
 if(s.k==='find')return `<h2${lg(u.q,34)}>${esc(u.q)}</h2><div class="two"><div class="fd">${(CCART.calm=1,u=>{const s=pic(u.art,u);CCART.calm=0;return s})(u)}</div><ol class="fl" aria-live="polite">${u.sp.map(([k,a,b])=>pick.has(k)?`<li class="f"><b>${esc(a)}</b>${esc(b)}</li>`:'').join('')}${u.sp.filter(x=>!pick.has(x[0])).map(()=>'<li></li>').join('')}</ol></div>`;
 if(s.k==='ox'){const d=pick.size,[t,a,w,art]=s.o;return `<p class="lead">${esc(u.t)}</p><h2${lg(t,34)}>${esc(t)}</h2><div class="ox"><button type="button" data-c="1" aria-label="동그라미, 맞아요" class="${d?(a?'y':'no'):''}" ${d?'disabled':''}>${O}</button><button type="button" data-c="0" aria-label="가위표, 틀려요" class="${d?(a?'no':'y'):''}" ${d?'disabled':''}>${X}</button></div>${d?`<div class="why">${pic(art,u)}<p>${esc(w)}</p></div>`:''}`}
 if(s.k==='week')return `<p class="lead">이번 주 약속을 다 함께 읽어요.</p><ul class="wk">${s.L.map(([d,u])=>`<li><span>${W7[d.getDay()]}요일</span>${esc(u.pl)}</li>`).join('')}</ul><p class="lead">잘 지킨 약속에 손을 들어 봐요.</p>`;
 return `<div class="pr">${pic(u.end,u)}<div><p class="lead">오늘의 약속</p><h2>${esc(u.pl)}</h2><p class="to">다 함께 큰 소리로 읽어요.</p><a class="lk" href="index.html#${esc(u.id)}/${u.i+1}">이 내용의 40분 수업 자료 열기</a></div></div>`}
const done=s=>s.k==='pick'?pick.has(s.u.ch.findIndex(c=>c[1])):s.k==='ox'?pick.size>0:s.k==='find'?s.u.sp.every(x=>pick.has(x[0])):true;
function render(f){const s=plan.S[st],d=done(s),L=st===plan.S.length-1,nm=name(day),t=same(day,mid(new Date()));document.body.dataset.s=SN(day.getMonth()+1);document.title=`${day.getMonth()+1}월 ${day.getDate()}일 아침 5분 안전 · 초등교사 홍지희`;
 $('#app').innerHTML=`<div class="am${d&&s.k==='ox'?' dn':''}"><header class="bar">${CCLOGO.tag('lt')}<div class="day"><button type="button" data-d="-1" aria-label="앞 날">${ar('M15 5l-7 7 7 7')}</button><h1>${day.getMonth()+1}월 ${day.getDate()}일 ${W7[day.getDay()]}요일</h1><button type="button" data-d="1" aria-label="뒷날">${ar('M9 5l7 7-7 7')}</button></div>
<p class="nm">${extra!==null?'<b>오늘 날씨에 맞춘 이야기</b>':nm?`<b>${nm}</b>${nm==='안전점검의 날'?' 교실에 위험한 곳이 없는지 둘러봐요':''}`:plan.rev?'<b>이번 주 되돌아보기</b>':'아침 5분 안전'}</p>
<div class="r">${t?'':'<button type="button" data-today>오늘로</button>'}<select id="gr" aria-label="학년">${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${n===g?'selected':''}>${n}학년</option>`).join('')}</select><button type="button" data-wt>날씨에 맞추기</button><button type="button" data-cal>한 달 보기</button><button type="button" data-say>읽어 주기</button><button type="button" data-full>크게 보기</button><a href="index.html">창체 자료실</a></div></header>
<section class="mid">${body(s)}</section>
<footer class="dock"><nav class="sts" aria-label="차례">${plan.S.map((x,i)=>`<button type="button" data-s="${i}" ${i===st?'aria-current="step"':''}>${x.n}</button>`).join('')}</nav>${L?'<button type="button" class="go" data-end>처음으로</button>':`<button type="button" class="go" data-next>${d?'이어서':'답 보기'}</button>`}</footer></div>`;
 if(s.k==='find'){rings(s.u);const v=$('.fd svg');$$('.it',v).forEach(e=>{e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label','그림 속 물건')})}
 const e=$(f||(L?'[data-end]':'[data-next]'));if(e)e.focus({preventScroll:true})}
function rings(u){const p=$('.fd .pic');if(!p)return;const b=p.getBoundingClientRect();$$('.rg',p).forEach(e=>e.remove());u.sp.forEach(([k])=>{if(!pick.has(k))return;const e=$(`.it[data-i="${k}"]`,p);if(!e)return;const r=e.getBoundingClientRect(),z=Math.max(Math.min(Math.max(r.width,r.height)*1.12,b.height*.8),b.width*.09),i=document.createElement('i');i.className='rg';i.style.cssText=`width:${z/b.width*100}%;height:${z/b.height*100}%;left:${(r.left+r.width/2-z/2-b.left)/b.width*100}%;top:${(r.top+r.height/2-z/2-b.top)/b.height*100}%`;p.append(i)})}
const go=i=>{quiet();st=i;pick=new Set();render();const m=$('.mid');m.scrollTop=0;if(innerWidth<861)scrollTo(0,0)};
const open=(d,x=null)=>{day=d;extra=x;plan=make();history.replaceState(null,'',same(d,mid(new Date()))?location.pathname+location.search:`#${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`);go(0)};
function tap(k){const s=plan.S[st];if(s.k==='ox'){pick.add(k);const ok=k===s.o[1];toast(ok?'맞았어요!':'다시 생각해 봐요. 까닭을 읽어 볼까요?');render()}
 else if(s.k==='pick'){if(done(s)&&!pick.has(k)){pick.add(k);render(`[data-c="${k}"]`);return}pick.add(k);if(!s.u.ch[k][1])toast('까닭을 읽고 다른 답을 골라 봐요');render(s.u.ch[k][1]?'':`[data-c="${k}"]`)}}
function next(){const s=plan.S[st];if(!done(s)){if(s.k==='pick')pick.add(s.u.ch.findIndex(c=>c[1]));else if(s.k==='ox')pick.add(s.o[1]);else s.u.sp.forEach(x=>pick.add(x[0]));render()}else if(st<plan.S.length-1)go(st+1)}
/* ---- 창 ---- */
function dlg(h,c=''){const e=document.createElement('dialog');e.className=c;e.innerHTML=h;document.body.append(e);e.addEventListener('close',()=>e.remove());e.addEventListener('click',v=>{if(v.target===e||v.target.closest('[data-x]'))e.close()});e.showModal();return e}
const WN=[['비','비 오는 날'],['눈','눈 오는 날, 추운 날'],['더위','더운 날'],['먼지','미세먼지가 많은 날'],['나들이','나들이 가는 날']];
function weather(){const e=dlg(`<div class="dh"><h2>오늘은 어떤 날인가요?</h2><div class="r"><button type="button" data-x>닫기</button></div></div><p>고르면 오늘 이야기 대신 그 날씨에 맞는 이야기가 나와요.</p><div class="wt">${WN.filter(([k])=>D.W[k]).map(([k,t])=>`<button type="button" data-w="${k}">${t}</button>`).join('')}${extra!==null?'<button type="button" data-w="">원래 오늘 이야기로</button>':''}</div>`,'s');
 e.addEventListener('click',v=>{const b=v.target.closest('[data-w]');if(!b)return;const k=b.dataset.w;e.close();if(!k)return open(day);const L=D.W[k],n=Math.round(+day/864e5);let j=L[n%L.length];if(j===extra)j=L[(L.indexOf(j)+1)%L.length];open(day,j)})}
const cells=(y,m,f)=>{const a=[];let r=[],d=new Date(y,m,1);for(;d.getMonth()===m;d=add(d,1)){if(!wk(d))continue;if(!r.length&&!a.length)for(let i=1;i<d.getDay();i++)r.push('<td></td>');r.push(f(d));if(d.getDay()===5){a.push(r);r=[]}}if(r.length){while(r.length<5)r.push('<td></td>');a.push(r)}return `<table class="cal"><thead><tr>${[1,2,3,4,5].map(i=>`<th scope="col">${W7[i]}</th>`).join('')}</tr></thead><tbody>${a.map(r=>`<tr>${r.join('')}</tr>`).join('')}</tbody></table>`};
const ttl=d=>isRev(d)?'이번 주 되돌아보기':D.U[uOf(d)].t;
function month(y=day.getFullYear(),m=day.getMonth()){const e=dlg('');const dr=()=>{const T=mid(new Date());e.innerHTML=`<div class="dh"><h2>${y}년 ${m+1}월, ${g}학년</h2><button type="button" data-m="-1">이전 달</button><button type="button" data-m="1">다음 달</button><div class="r"><button type="button" data-pr>인쇄하기</button><button type="button" data-x>닫기</button></div></div>${cells(y,m,d=>`<td class="${same(d,T)?'td':''}"><button type="button" data-go="${d.getDate()}"><b>${d.getDate()}</b>${name(d)?`<em>${name(d)}</em>`:''}${esc(ttl(d))}</button></td>`)}`};dr();
 e.addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;const k=b.dataset;if(k.m){const x=new Date(y,m+ +k.m,1);y=x.getFullYear();m=x.getMonth();dr();$(`[data-m="${k.m}"]`,e).focus()}else if(k.go){e.close();open(new Date(y,m,+k.go))}else if(k.pr!==undefined)paper(y,m)})}
function paper(y,m){$('#sheet').innerHTML=`<h1>${m+1}월 아침 5분 안전 약속</h1><p>${g}학년&nbsp;&nbsp;&nbsp;날마다 한 가지씩 지켜요. 지킨 날에는 숫자에 동그라미를 그려요.</p>${cells(y,m,d=>`<td><b>${d.getDate()}</b>${name(d)?`<em>${name(d)}</em>`:''}${isRev(d)?'이번 주 되돌아보기':`<strong>${esc(D.U[uOf(d)].pl)}</strong>${esc(D.U[uOf(d)].t)}`}</td>`)}<p class="mk">${CCLOGO.tag('p')}만든 사람: 초등교사 홍지희</p>`;document.fonts.ready.then(()=>print())}
/* ---- 읽어 주기 ---- */
function say(){const s=plan.S[st],u=s.u,d=done(s);let t='';if(s.k==='see')t=u.q;else if(s.k==='pick'){const c=u.ch.find(c=>c[1]);t=d?`${c[0]} ${c[2]}`:ask(u.q)+' '+u.ch.map((c,i)=>`${i+1}번, ${c[0]}`).join(' ')}else if(s.k==='ox')t=d?(s.o[1]?'동그라미. ':'가위표. ')+s.o[2]:s.o[0];else if(s.k==='find')t=d?u.sp.map(x=>`${x[1]}. ${x[2]}`).join(' '):u.q;else if(s.k==='week')t=s.L.map(([,u])=>u.pl+'.').join(' ');else t='오늘의 약속. '+u.pl;
 try{speechSynthesis.cancel();const V=speechSynthesis.getVoices(),v=V.find(v=>/^ko/i.test(v.lang)),x=new SpeechSynthesisUtterance(t);x.lang='ko-KR';if(v)x.voice=v;else if(V.length)return toast('이 기기에는 한국어 목소리가 없어요');x.rate=.95;speechSynthesis.speak(x)}catch(e){toast('이 기기에서는 읽어 줄 수 없어요')}}
/* ---- 누르기 ---- */
/* 가는 물건(전선·연필)은 둘레를 눌러도 찾은 것으로 */
const spot=(it,e,u)=>{if(it)return +it.dataset.i;let k=0,z=1e9;for(const [n] of u.sp){const o=$(`.fd .it[data-i="${n}"]`);if(!o)continue;const r=o.getBoundingClientRect(),p=10;if(e.clientX>r.left-p&&e.clientX<r.right+p&&e.clientY>r.top-p&&e.clientY<r.bottom+p&&r.width*r.height<z){z=r.width*r.height;k=n}}return k};
document.addEventListener('click',e=>{if(!D||e.target.closest('dialog'))return;const it=e.target.closest('.fd .it'),s=plan.S[st];if(e.target.closest('.fd')&&s.k==='find'){if(done(s))return;const k=spot(it,e,s.u);if(k&&s.u.sp.some(x=>x[0]===k)){if(!pick.has(k)){pick.add(k);render();toast(done(s)?'모두 찾았어요!':'찾았어요!')}}else toast('다른 곳을 찾아봐요');return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.c!==undefined)tap(+d.c);else if(d.next!==undefined)next();else if(d.s!==undefined)go(+d.s);else if(d.end!==undefined)go(0);else if(d.d)open(fwd(day,+d.d));else if(d.today!==undefined){location.hash='';open(now())}else if(d.wt!==undefined)weather();else if(d.cal!==undefined)month();else if(d.say!==undefined)say();
 else if(d.full!==undefined){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('이 기기에서는 크게 보기를 쓸 수 없어요'))}});
document.addEventListener('keydown',e=>{if(!D||$('dialog')||e.target.tagName==='SELECT')return;if(e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();if(st)go(st-1)}else if((e.key==='Enter'||e.key===' ')&&e.target.closest('.fd .it')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('change',e=>{if(e.target.id==='gr'){g=+e.target.value;store(KEY,g);load()}});
addEventListener('hashchange',()=>{if(D)open(now())});
let base=+mid(new Date());const wake=()=>{const t=+mid(new Date());if(D&&t!==base){base=t;history.replaceState(null,'',location.pathname);open(now())}};document.addEventListener('visibilitychange',wake);addEventListener('focus',wake);setInterval(wake,60000);   /* 켜 둔 채 날이 바뀌면 새 날로 */
async function load(){quiet();if(!D)$('#app').innerHTML='<p class="wait">오늘 이야기를 가져오고 있어요</p>';try{const r=await fetch(`morning/${g}.json`);if(!r.ok)throw 0;D=await r.json()}catch(e){$('#app').innerHTML='<div class="wait"><p>이야기를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}open(day)}
window.AMTEST={get D(){return D},get P(){return plan},open,go,next,uOf};
load();
})();
