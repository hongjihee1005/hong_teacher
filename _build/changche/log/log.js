/* 창체 수업 기록장 — 연간 계획표의 수업을 달마다 보여 주고, 누르면 오늘 날짜로 적힘. 영역마다 마친 시간과 남은 시간을 셈 */
(()=>{
{CORE}
const LK='hj-cc-log-v1',T=new Date(),TD=`${T.getFullYear()}-${String(T.getMonth()+1).padStart(2,'0')}-${String(T.getDate()).padStart(2,'0')}`,TM=T.getMonth()+1,TY=TM>2?T.getFullYear():T.getFullYear()-1;
const PR=['아침','1교시','2교시','3교시','4교시','5교시','6교시'],V=[];let R={y:TY,v:'m',c:{}},F='',op='',sh=null;
/* ---- 기록: c['학년도|학년'] = {i: 지금 반, l:[{n:반 이름, r:[{k|t+sub, d:'2027-03-12' 또는 '2027-03', p:교시, b:편성, h:시간, m:메모}]}]} ---- */
const okK=k=>{const [i,n]=String(k).split('|');return !!(SETS[i]&&SETS[i].l[n-1])},str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const okR=x=>x&&/^\d{4}-(0[1-9]|1[0-2])(-\d\d)?$/.test(x.d)&&(x.k?okK(x.k):str(x.t,1)&&A[x.sub]);
const cutR=x=>({...(x.k?{k:x.k}:{t:str(x.t,60),sub:x.sub}),d:x.d,h:Math.min(6,Math.max(1,Math.round(+x.h)||1)),...(PR.includes(x.p)?{p:x.p}:{}),...(str(x.b,12)?{b:str(x.b,12)}:{}),...(str(x.m,60)?{m:str(x.m,60)}:{})});
function clean(o){const c={};if(o&&o.c&&typeof o.c==='object')for(const [k,v] of Object.entries(o.c))if(/^\d{4}\|[1-6]$/.test(k)&&v&&Array.isArray(v.l)&&v.l.length)c[k]={i:Math.min(v.l.length-1,Math.max(0,v.i|0)),l:v.l.map(q=>({n:str(q&&q.n,20)||'우리 반',r:(q&&Array.isArray(q.r)?q.r:[]).filter(okR).map(cutR)}))};
 return {y:+(o&&o.y)>2000&&+o.y<2100?+o.y:TY,v:o&&o.v==='d'?'d':'m',c}}
const readR=()=>{try{const s=localStorage.getItem(LK);if(s)R=clean(JSON.parse(s))}catch(e){}};readR();
let warned=0;const keep=()=>{try{localStorage.setItem(LK,JSON.stringify(R));localStorage.setItem('hj-grade',String(D.g))}catch(e){if(!warned++)setTimeout(()=>toast('이 기기에 저장하지 못했어요. 파일로 저장해 주세요'),50)}};
const box=()=>R.c[R.y+'|'+D.g]||(R.c[R.y+'|'+D.g]={i:0,l:[{n:'우리 반',r:[]}]}),cl=()=>{const b=box();return b.l[b.i]},rec=()=>cl().r;
const mon=x=>+x.d.slice(5,7),key=x=>x.k||x.t+'|'+x.sub,lo=()=>R.y+'-03-01',hi=()=>`${R.y+1}-02-${new Date(R.y+1,2,0).getDate()}`,inY=d=>d>=lo()&&d<=hi(),ym=m=>`${m>2?R.y:R.y+1}-${String(m).padStart(2,'0')}`;
const NOW=()=>inY(TD)?ix(TM):TD<lo()?-1:12;/* 이 학년도에서 지금이 몇 번째 달인지 */
const DW='일월화수목금토',day=x=>x.d.length<8?mon(x)+'월':`${mon(x)}월 ${+x.d.slice(8)}일`,dow=x=>x.d.length<8?'':DW[new Date(x.d+'T12:00').getDay()];
const byDay=()=>rec().map((x,i)=>({x,i,n:info(x)})).sort((a,b)=>a.x.d<b.x.d?-1:a.x.d>b.x.d?1:PR.indexOf(a.x.p)-PR.indexOf(b.x.p)||a.i-b.i);
/* 계획과 기록 짝짓기: 계획한 수업마다 같은 수업의 기록 하나, 남은 기록은 계획에 없던 수업 */
function pair(){const r=rec(),used=new Set(),S=sorted().map(o=>{const j=r.findIndex((q,i)=>!used.has(i)&&key(q)===key(o.x));if(j>=0)used.add(j);return {...o,j}});
 return {S,ex:r.map((x,i)=>({x,i,n:info(x)})).filter(o=>!used.has(o.i))}}
const did=(s,k)=>hr(rec().filter(x=>info(x).sub===s&&(!k||sem(mon(x))===k)));
/* ---- 고치기 ---- */
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3200)};
const snap=p=>{V.push([JSON.stringify(R),p?JSON.stringify(D):'']);if(V.length>60)V.shift()};
const act=(f,msg)=>{snap();f(rec());keep();draw();if(msg)toast(msg)};
function check(x){const m=x.m||TM,late=inY(TD)&&ix(m)<ix(TM),d=inY(TD)&&!late?TD:ym(m);
 act(r=>{r.push(cutR({...x,d,m:'',h:x.h||1,b:x.b}));if(x.memo)r[r.length-1].m=x.memo;op='r'+(r.length-1)},d.length>8?'오늘 한 수업으로 적었어요':`${m}월에 한 수업으로 적었어요. 날짜를 고르면 바뀌어요`)}
/* ---- 그리기 ---- */
const opt=(l,v)=>l.map(o=>`<option value="${esc(o[0])}"${String(o[0])===String(v)?' selected':''}>${esc(o[1])}</option>`).join('');
const TICK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
const links=n=>n.id?`<a class="t" href="index.html#${n.id}/${n.n}" target="_blank" rel="noopener">수업 자료 열기</a><a class="t" href="play/${n.id.replace(/-hjb1$/,'')}.html#${n.n}" target="_blank" rel="noopener">학생용 화면</a>`:'';
const area=n=>`<i style="--c:${COL[A[n.sub].f]}">${SH[n.sub]}</i>`,gr=n=>n.g&&n.g!==D.g?`<em>${n.g}학년 자료</em>`:'';
const when=x=>day(x)+(dow(x)?` (${dow(x)})`:'')+(x.p?' '+x.p:'');
function doneRow(i,n){const x=rec()[i],on=op==='r'+i;return `<li class="done${on?' on':''}"><div class="ln2"><button type="button" class="ck" data-un="${i}" aria-pressed="true" aria-label="${esc(n.t)} 기록 지우기"><span>${TICK}</span></button><button type="button" class="r" data-op="r${i}" aria-expanded="${on}">${area(n)}<span>${esc(n.t)}${gr(n)}${x.m?`<em>${esc(x.m)}</em>`:''}</span><u>${when(x)}${x.h>1?` ${x.h}시간`:''}</u></button></div>${on?`<div class="ed"><div class="dt d2"><label>수업한 날<input type="date" data-f="d" value="${x.d.length>8?x.d:''}" min="${lo()}" max="${hi()}"></label>${inY(TD)?`<button type="button" class="t" data-now="${i}">오늘</button>`:''}</div><label>몇 교시<select data-f="p">${opt([['','적지 않음'],...PR.map(p=>[p,p])],x.p||'')}</select></label><label>어느 시간에<select data-f="b">${opt([...new Set([...WAY(D.g),x.b||'창체'])].map(w=>[w,w]),x.b||'창체')}</select></label><label>시간<select data-f="h">${opt([1,2,3,4,5,6].map(h=>[h,h+'시간']),x.h)}</select></label><label class="m">메모<input data-f="m" value="${esc(x.m||'')}" maxlength="60" placeholder="예: 강당에서 6학년과 함께"></label><div class="b">${links(n)}<button type="button" class="t del" data-un="${i}">기록 지우기</button></div></div>`:''}</li>`}
function todoRow(o){const {x,i,n}=o,on=op==='p'+i;return `<li class="${on?'on':''}"><div class="ln2"><button type="button" class="ck" data-ck="${i}" aria-pressed="false" aria-label="${esc(n.t)} 했어요"><span>${TICK}</span></button><button type="button" class="r" data-op="p${i}" aria-expanded="${on}">${area(n)}<span>${esc(n.t)}${gr(n)}${x.memo?`<em>${esc(x.memo)}</em>`:''}</span><u></u></button></div>${on?`<div class="ed">${n.goal?`<p class="g">${esc(n.goal)}</p>`:''}<div class="b"><button type="button" class="go" data-ck="${i}">했어요</button>${links(n)}</div></div>`:''}</li>`}
/* 넓은 화면은 두 줄로 나눔 — 하나를 펼쳐도 다른 줄로 옮겨 가지 않게 묶음을 따로 둠 */
const two=l=>{const h=Math.ceil(l.length/2);return l.length?`<div class="tw"><ul>${l.slice(0,h).join('')}</ul>${l.length>1?`<ul>${l.slice(h).join('')}</ul>`:''}</div>`:''};
const isF=n=>!F||n.sub===F;
function months(q){const now=NOW(),B=YM.map(m=>({m,l:[...q.S.filter(o=>o.x.m===m&&isF(o.n)).map(o=>({...o,h:o.x.h||1})),...q.ex.filter(o=>mon(o.x)===m&&isF(o.n)).map(o=>({...o,j:o.i,h:o.x.h}))]})).filter(b=>b.l.length||ix(b.m)===now);
 if(!sh)sh=new Set([now<0?3:now>9&&now<12||now===5?YM[now]:now>11?3:YM[now]]);
 return B.map(({m,l})=>{const d=l.filter(o=>o.j>=0),k=l.length-d.length,on=sh.has(m)||!!F,late=ix(m)<now&&k;
 return `<section class="lm${on?' on':''}"><button type="button" data-m="${m}" aria-expanded="${on}"><h3>${m}월</h3><span class="pg"><i style="width:${l.length?d.length/l.length*100:0}%"></i></span><span class="ct${late?' late':l.length&&!k?' ok':''}">${!l.length?'계획한 수업 없음':!k?'모두 했어요':`<b>${d.length}</b> / ${l.length}${late?`, 남은 수업 ${k}`:''}`}</span><svg class="ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${on?`${two(l.map(o=>o.j>=0?doneRow(o.j,o.n):todoRow(o)))||'<ul><li class="no">이달에는 계획한 수업이 없어요. 한 수업이 있으면 위의 ‘계획에 없던 수업 적기’를 누르세요.</li></ul>'}`:''}</section>`}).join('')}
function days(){const l=byDay().filter(o=>isF(o.n));if(!l.length)return `<p class="emp">${F?`${nm(F)} 기록이 아직 없어요.`:'아직 적은 수업이 없어요. ‘달마다’에서 마친 수업의 네모 칸을 누르면 여기에 날짜 차례로 모여요.'}</p>`;
 return YM.map(m=>{const q=l.filter(o=>mon(o.x)===m);return q.length?`<section class="lm on"><button type="button" tabindex="-1" style="cursor:default;grid-template-columns:52px minmax(0,1fr)"><h3>${m}월</h3><span class="ct">${hr(q.map(o=>o.x))}시간</span></button>${two(q.map(o=>doneRow(o.i,o.n)))}</section>`:''}).join('')}
const side=()=>`<aside class="side"><div class="h"><h2>영역마다 마친 시간</h2>${F?'<button type="button" class="t" data-a="">모두 보기</button>':''}</div>${[...new Set(NAMES.map(s=>A[s].f))].map(f=>`<div><h3>${f}</h3>${NAMES.filter(s=>A[s].f===f&&(need(s)||did(s))).map(s=>{const g=did(s),w=need(s);return `<button type="button" class="ar${g>=w?' ok':''}" data-a="${esc(s)}" aria-pressed="${F===s}" style="--c:${COL[f]}"><span>${nm(s)}</span><span class="n">${g>=w?`<b>${g}</b> / ${w} 다 했어요`:`<b>${g}</b> / ${w}`}</span><s><i style="width:${w?Math.min(100,g/w*100):100}%"></i></s></button>`}).join('')}</div>`).join('')}</aside>`;
function hero(q){const w=NAMES.reduce((a,s)=>a+need(s),0),g=NAMES.reduce((a,s)=>a+Math.min(need(s),did(s)),0),all=hr(rec()),sa=NAMES.filter(s=>A[s].f==='안전'),p=w?Math.min(1,g/w):0,now=NOW(),mm=now>=0&&now<12?q.S.filter(o=>o.x.m===TM):[],s={3:'sp',4:'sp',5:'sp',6:'su',7:'su',8:'su',9:'au',10:'au',11:'au'}[TM]||'wi';
 CCART.look=0;const kid=CCART.h.person('girl',p>=1?'cheer/happy':'walk/smile')+`<g transform="translate(-52 0)">${CCART.h.person('boy',p>=1?'cheer/happy':'walk/smile')}</g>`;
 return `<section class="hero" data-s="${s}" aria-label="마친 수업과 남은 수업"><svg class="hl" viewBox="0 0 1600 112" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C260 8 520 14 800 44s560 34 800-14v82H0z" fill="var(--h1)"/><path d="M0 78c300-30 620-20 900-4s480 14 700-10v48H0z" fill="var(--h2)"/></svg>
<div class="hx"><p>마친 수업<b>${all}시간</b></p><p>기준까지 남은 수업<b>${w-g}시간</b></p><p>안전교육<b>${sa.reduce((a,x)=>a+did(x),0)} / ${sa.reduce((a,x)=>a+need(x),0)}</b></p>${mm.length?`<p>${TM}월 수업<b>${mm.filter(o=>o.j>=0).length} / ${mm.length}</b></p>`:''}</div>
<div class="trk" aria-hidden="true"><i style="width:${p*100}%"></i><svg class="kid" width="1" height="1" viewBox="0 0 1 1" style="left:${p*100}%"><g transform="scale(.62)">${kid}</g></svg><svg class="fl" width="34" height="62" viewBox="0 0 34 62"><path d="M5 62V4" stroke="#6B4A2B" stroke-width="4" stroke-linecap="round"/><path d="M7 5h25l-7 9 7 9H7z" fill="#E2574C"/></svg><em>기준 ${w}시간</em></div></section>`}
function draw(){const q=pair(),b=box(),p=cur(),now=NOW(),miss=q.S.filter(o=>o.j<0&&ix(o.x.m)<now).length;
 const k=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#app button,#app select,#app input'),fk=k&&['op','m','a','ck','un','g','v','f','y','c'].map(a=>k.dataset[a]!==undefined?`[data-${a}="${CSS.escape(k.dataset[a])}"]`:'').find(Boolean);
 $('#app').innerHTML=`<div class="hd">${CCLOGO.tag('lt')}<h1>창체 수업 기록장</h1><label class="yr"><select data-y aria-label="학년도">${opt([...new Set([TY-1,TY,TY+1,R.y])].sort().map(y=>[y,y]),R.y)}</select>학년도</label><label class="yr"><select data-c aria-label="반">${opt([...b.l.map((c,i)=>[i,c.n]),['+','반 이름 고치기·더하기']],b.i)}</select></label><div class="acts"><button type="button" class="t" data-undo ${V.length?'':'disabled'}>되돌리기</button><button type="button" class="t" data-back>파일로 저장</button><button type="button" class="t" data-print>인쇄</button><button type="button" class="t" data-hwp>한글</button><button type="button" class="go" data-xls>엑셀 내려받기</button></div></div>
<div class="gt"><div role="group" aria-label="학년" style="display:contents">${[1,2,3,4,5,6].map(g=>`<button type="button" data-g="${g}" aria-pressed="${g===D.g}">${g}학년</button>`).join('')}</div><div class="vw" role="group" aria-label="보는 방법"><button type="button" data-v="m" aria-pressed="${R.v==='m'}">달마다</button><button type="button" data-v="d" aria-pressed="${R.v==='d'}">날짜 차례로</button></div></div>
${hero(q)}<div class="wrap">${side()}<div><div class="bar"><p>${F?`<b>${nm(F)}</b> 수업만 보고 있어요.`:R.v==='d'?`마친 수업을 날짜 차례로 모았어요.`:'수업을 하고 네모 칸을 누르면 날짜가 적혀요.'}</p>${miss?`<button type="button" class="t" data-bulk>지난 수업 한꺼번에 적기</button>`:''}<button type="button" class="t" data-add>계획에 없던 수업 적기</button></div>${R.v==='d'?days():months(q)}</div></div>`;
 if(fk){const e=document.querySelector('#app '+fk);if(e)e.focus({preventScroll:true})}}
/* ---- 창 ---- */
function dlg(html){const d=document.createElement('dialog');d.innerHTML='<button type="button" class="t x" data-x>닫기</button>'+html;document.body.append(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});d.showModal();return d}
const dayF=()=>`<div class="f3"><label>수업한 날<input type="date" id="nD" value="${inY(TD)?TD:lo()}" min="${lo()}" max="${hi()}"></label><label>몇 교시<select id="nP">${opt([['','적지 않음'],...PR.map(p=>[p,p])],'')}</select></label><label>어느 시간에<select id="nB">${opt(WAY(D.g).map(w=>[w,w]),'창체')}</select></label></div>`;
const dayV=d=>{const v=d.querySelector('#nD').value;if(!v||!inY(v)){toast(`${R.y}학년도 안의 날짜를 골라 주세요`);d.querySelector('#nD').focus();return null}return {d:v,p:d.querySelector('#nP').value,b:d.querySelector('#nB').value==='창체'?'':d.querySelector('#nB').value}};
const seeRec=i=>{op='r'+i;F='';if(R.v==='m'){const r=rec()[i],o=pair().S.find(o=>o.j===i);(sh=sh||new Set()).add(o?o.x.m:mon(r))}draw();const e=document.querySelector(`[data-op="r${i}"]`);if(e)e.scrollIntoView({block:'center'})};
function bulkDlg(){const now=NOW(),l=pair().S.filter(o=>o.j<0&&ix(o.x.m)<now),M=YM.filter(m=>l.some(o=>o.x.m===m));
 const d=dlg(`<h2>지난 수업 한꺼번에 적기</h2><p>이미 마친 수업을 고르세요. 계획한 달에 한 것으로 적히고, 날짜는 나중에 하나씩 고칠 수 있어요.</p><div class="bulk">${M.map(m=>`<div><h3>${m}월<button type="button" class="t" data-all="${m}">모두 고르기</button></h3>${l.map((o,i)=>o.x.m===m?`<label><input type="checkbox" value="${i}" data-mm="${m}"><small>${SH[o.n.sub]}</small><span>${esc(o.n.t)}</span></label>`:'').join('')}</div>`).join('')}</div><div class="foot"><button type="button" class="t" data-all="">전부 고르기</button><button type="button" class="go" data-ok>적기</button></div>`);
 d.addEventListener('click',e=>{const b=e.target.closest('[data-all]');if(!b)return;const c=[...d.querySelectorAll(b.dataset.all?`[data-mm="${b.dataset.all}"]`:'[data-mm]')],v=!c.every(x=>x.checked);c.forEach(x=>x.checked=v)});
 d.querySelector('[data-ok]').onclick=()=>{const c=[...d.querySelectorAll('.bulk input:checked')].map(i=>l[+i.value].x);if(!c.length)return toast('마친 수업을 골라 주세요');d.close();op='';act(r=>c.forEach(x=>r.push(cutR({...x,d:ym(x.m),m:x.memo}))),`${c.length}개를 적었어요`)}}
function addDlg(){let s=F||NAMES[0];const d=dlg(`<h2>계획에 없던 수업 적기</h2><div class="f1"><label>영역<select id="nS">${opt(NAMES.map(x=>[x,nm(x)]),s)}</select></label></div><div id="nL"></div><h3>직접 쓰기</h3><div class="own" style="grid-template-columns:minmax(0,1fr) 92px"><label>수업 이름<input id="nT" maxlength="60" placeholder="예: 소방서와 함께한 대피 훈련"></label><label>시간<select id="nH">${opt([1,2,3,4,5,6].map(h=>[h,h+'시간']),1)}</select></label></div>${dayF()}<div class="foot"><button type="button" class="go" data-ok>적기</button></div>`);let l=[];
 const list=()=>{const u=new Set(rec().map(x=>x.k));l=[D.g,D.g-1,D.g+1].filter(g=>g>0&&g<7).flatMap(g=>order(s,g).filter(x=>!u.has(x.k)).map(x=>({...x,g})));d.querySelector('#nL').innerHTML=l.length?`<h3>자료실 수업에서 고르기</h3><div class="pick" style="max-height:26dvh">${l.map((x,i)=>`<label><input type="checkbox" value="${i}"><small>${x.g}학년</small><span>${esc(info(x).t)}</span></label>`).join('')}</div>`:''};list();
 d.querySelector('#nS').onchange=e=>{s=e.target.value;list()};
 d.querySelector('[data-ok]').onclick=()=>{const c=[...d.querySelectorAll('.pick input:checked')].map(i=>l[+i.value]),t=d.querySelector('#nT').value.trim();if(!c.length&&!t){d.querySelector('#nT').focus();return toast('수업을 고르거나 이름을 써 주세요')}const v=dayV(d);if(!v)return;d.close();
  act(r=>{c.forEach(x=>r.push(cutR({k:x.k,h:1,...v})));if(t)r.push(cutR({t,sub:s,h:+d.querySelector('#nH').value,...v}))},'적었어요');seeRec(rec().length-1)}}
/* 자료실 차시에서 '수업 기록장에 적기'로 들어왔을 때 */
function oneDlg(k){const n=info({k});D.g=n.g;const j=rec().findIndex(x=>x.k===k);if(j>=0){seeRec(j);toast('이미 적은 수업이에요. 날짜를 고칠 수 있어요');return}draw();
 const d=dlg(`<h2>${esc(n.t)}</h2><p>${n.g}학년 ${nm(n.sub)}. ${esc(cl().n)} 기록장에 적어요.</p>${dayF()}<div class="foot"><button type="button" class="go" data-ok>적기</button></div>`);
 d.querySelector('[data-ok]').onclick=()=>{const v=dayV(d);if(!v)return;d.close();act(r=>r.push(cutR({k,h:1,...v})),'적었어요');seeRec(rec().length-1)}}
function clsDlg(){const d=dlg('<h2>반</h2><p>여러 반을 가르치면 반마다 기록을 따로 적을 수 있어요.</p><div class="cls"></div><div class="foot"><button type="button" class="t" data-more>반 더하기</button><button type="button" class="go" data-ok>저장</button></div>'),l=box().l.map((c,i)=>({n:c.n,i})),w=d.querySelector('.cls');
 const g=()=>{w.innerHTML=l.map((c,j)=>`<div><input value="${esc(c.n)}" maxlength="20" data-j="${j}" aria-label="반 이름"><small>${c.i>=0?`기록 ${box().l[c.i].r.length}개`:'새 반'}</small><button type="button" class="t del" data-rm="${j}" ${l.length>1?'':'disabled'}>지우기</button></div>`).join('')};g();
 w.oninput=e=>{l[e.target.dataset.j].n=e.target.value};w.onclick=e=>{const b=e.target.closest('[data-rm]');if(b){l.splice(+b.dataset.rm,1);g()}};
 d.querySelector('[data-more]').onclick=()=>{if(l.length>19)return toast('스무 반까지 더할 수 있어요');l.push({n:`${l.length+1}반`,i:-1});g();const i=w.querySelector('div:last-child input');i.focus();i.select()};
 d.querySelector('[data-ok]').onclick=()=>{const b=box(),now=b.i,add=l.findIndex(c=>c.i<0);d.close();op='';act(()=>{const o=b.l;b.l=l.map((c,j)=>({n:c.n.trim()||`${j+1}반`,r:c.i>=0?o[c.i].r:[]}));b.i=Math.max(0,add>=0?add:l.findIndex(c=>c.i===now))},'저장했어요')}}
function backDlg(){const d=dlg(`<h2>파일로 저장하고 불러오기</h2><div class="bk2"><div><h3>저장</h3><p>기록은 이 기기에만 있어요. 가끔 파일로 저장해 두면 다른 컴퓨터에서도 이어서 쓸 수 있어요. 연간 계획표도 함께 저장돼요.</p><button type="button" class="ln" data-s>기록 파일 저장</button></div><div><h3>불러오기</h3><p>저장한 파일을 고르면 이 기기의 기록과 계획표가 그 파일의 내용으로 바뀌어요.</p><button type="button" class="ln" data-l>기록 파일 고르기</button><input type="file" accept=".json,application/json" hidden></div></div>`),i=d.querySelector('input');
 d.querySelector('[data-s]').onclick=()=>{put(new Blob([JSON.stringify({app:LK,at:TD,log:R,plan:D})],{type:'application/json'}),`changche-log-${TD}.json`);toast('파일을 저장했어요')};
 d.querySelector('[data-l]').onclick=()=>i.click();
 i.onchange=async()=>{const f=i.files[0];if(!f)return;i.value='';let o;try{o=JSON.parse(await f.text())}catch(e){}if(!o||o.app!==LK||!o.log)return toast('이 기록장에서 저장한 파일이 아니에요');snap(1);R=clean(o.log);
  const p=o.plan;if(p&&p.p){const q={};for(const g of [1,2,3,4,5,6]){const u=p.p[g];if(u&&Array.isArray(u.it))q[g]={y:+u.y||Y0,it:u.it.filter(x=>x&&YM.includes(x.m)&&(x.k?okK(x.k):typeof x.t==='string'&&A[x.sub]))}}
   const s={};if(p.std)for(const n of NAMES)if(p.std[n]>=0&&p.std[n]<=40)s[n]=+p.std[n];D={g:p.g>=1&&p.g<=6?+p.g:D.g,v:p.v==='a'?'a':'m',std:s,p:q};save()}
  op='';sh=null;keep();d.close();draw();toast('불러왔어요. 되돌리기를 누르면 앞의 기록으로 돌아가요')}}
/* ---- 내보내기 ---- */
const title=()=>`${R.y}학년도 ${D.g}학년 ${cl().n==='우리 반'?'':cl().n.replace(new RegExp(`^${D.g}학년\\s*`),'')+' '}창의적 체험활동 수업 기록`;
const url=n=>n.id?location.href.replace(/[?#].*$/,'').replace(/[^/]*$/,'')+`index.html#${n.id}/${n.n}`:'';
const tot=()=>NAMES.filter(s=>(need(s)||did(s))&&(!F||s===F)).map(s=>{const a=did(s,1),b=did(s,2);return [nm(s),need(s),a,b,a+b,Math.max(0,need(s)-a-b)]});
const line=l=>{const T=tot(),z=i=>T.reduce((a,r)=>a+r[i],0);return `${F?nm(F)+' ':''}마친 수업 ${z(4)}시간, 기준까지 남은 수업 ${z(5)}시간`};
const H1=['날짜','요일','교시','영역','수업 이름','학습 목표','시간','편성','메모'];
const dd=x=>x.d.length>8?`${+x.d.slice(5,7)}. ${+x.d.slice(8)}.`:mon(x)+'월';
function tables(){const l=byDay().filter(o=>isF(o.n)),T=tot(),z=i=>T.reduce((a,r)=>a+r[i],0);
 return [`<table class="lg"><thead><tr>${H1.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${l.map(({x,n})=>`<tr><td>${dd(x)}</td><td>${dow(x)}</td><td>${x.p||''}</td><td>${nm(n.sub)}</td><td class="l">${esc(n.t)}</td><td class="l">${esc(n.goal)}</td><td>${x.h}</td><td>${esc(x.b||'창체')}</td><td>${esc(x.m||'')}</td></tr>`).join('')}</tbody></table>`,
 `<table><thead><tr>${['영역','기준 시간','1학기','2학기','합계','남은 시간'].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${T.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}<tr><th>합계</th>${[1,2,3,4,5].map(i=>`<th>${z(i)}</th>`).join('')}</tr></tbody></table>`]}
function put(b,name){const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000)}
const fn=x=>`changche-log-${R.y}-grade${D.g}${box().l.length>1?'-'+(box().i+1):''}.${x}`,none=()=>!rec().some(x=>isF(info(x)))&&(toast('적은 수업이 없어요. 마친 수업의 네모 칸을 먼저 눌러 주세요'),true);
function hwp(){if(none())return;const [a,b]=tables();put(htmlToHwpx(`<h1>${esc(title())}</h1><p>${line()}</p>${a}<h2>영역마다 마친 시간</h2>${b}`,{orient:'landscape',size:11,font:'맑은 고딕',creator:'초등교사 홍지희',footerImg:CCLOGO.png,cols:[7,5,7,15,22,33,5,8,10]}),fn('hwpx'));toast('한글 파일을 내려받았어요')}
function print_(){if(none())return;const [a,b]=tables();$('#print').innerHTML=`<h1>${esc(title())}</h1><p>${line()}</p>${a}<div class="c2"><h2>영역마다 마친 시간</h2>${b}</div><p class="mk">${CCLOGO.tag('p')}자료: 초등교사 홍지희 창체 자료실</p>`;window.print()}
function xls(){if(!rec().length&&none())return;const f=F;F='';const l=byDay(),T=tot(),e=l.length+63,tl=title(),ln=line(),G=c=>`'수업 기록'!$${c}$4:$${c}$${e}`,mm=`MID(${G('A')},6,2)`,one=`(${mm}>="03")*(${mm}<="08")`,z=i=>T.reduce((a,r)=>a+r[i],0),en=T.length+3,no=pair().S.filter(o=>o.j<0);F=f;
 const S=[{name:'수업 기록',title:tl,line:ln,w:[13,7,9,24,34,60,7,11,24,11],head:[...H1,'자료'],left:[4,5,8],filter:1,rows:l.map(({x,n})=>[x.d,dow(x),x.p||'',nm(n.sub),n.t,n.goal,x.h,x.b||'창체',x.m||'',n.id?'자료 열기':'']),links:l.map(o=>url(o.n))},
 {name:'영역별 시간',title:tl,line:ln,w:[28,12,12,12,12,12],head:['영역','기준 시간','1학기','2학기','합계','남은 시간'],total:1,rows:[...T.map((r,i)=>{const q=i+4,s=`SUMPRODUCT((${G('D')}=A${q})*`;return [r[0],r[1],{f:`${s}${one}*${G('G')})`,v:r[2]},{f:`${s}(1-${one})*${G('G')})`,v:r[3]},{f:`C${q}+D${q}`,v:r[4]},{f:`MAX(0,B${q}-E${q})`,v:r[5]}]}),['합계',...[1,2,3,4,5].map(i=>{const c='ABCDEF'[i];return {f:`SUM(${c}4:${c}${en})`,v:z(i)}})]]}];
 if(no.length)S.push({name:'아직 못 한 수업',title:tl,line:`계획표에 있지만 아직 적지 않은 수업 ${no.length}개`,w:[8,24,34,64,7,11],head:['달','영역','수업 이름','학습 목표','시간','자료'],left:[2,3],filter:1,rows:no.map(({x,n})=>[x.m+'월',nm(n.sub),n.t,n.goal,x.h||1,n.id?'자료 열기':'']),links:no.map(o=>url(o.n))});
 put(xlsx(S),fn('xlsx'));toast('엑셀 파일을 내려받았어요')}
/* ---- 누르기 ---- */
document.addEventListener('click',e=>{const b=e.target.closest('#app button');if(!b)return;const d=b.dataset,has=k=>d[k]!==undefined;
 if(has('g')){D.g=+d.g;op='';sh=null;keep();draw()}else if(has('v')){R.v=d.v;op='';keep();draw()}
 else if(has('a')){F=F===d.a?'':d.a;op='';draw()}
 else if(has('m')){const m=+d.m;if(F)return;sh.has(m)?sh.delete(m):sh.add(m);draw()}
 else if(has('ck'))check(cur().it[+d.ck]);
 else if(has('un')){op='';act(r=>r.splice(+d.un,1),'기록을 지웠어요. 되돌리기를 누르면 다시 들어가요')}
 else if(has('op')){op=op===d.op?'':d.op;draw()}
 else if(has('now'))act(r=>{r[+d.now].d=TD},'오늘 날짜로 바꿨어요');
 else if(has('undo')){const v=V.pop();if(v){R=JSON.parse(v[0]);if(v[1]){D=JSON.parse(v[1]);save()}op='';keep();draw();toast('되돌렸어요')}}
 else if(has('bulk'))bulkDlg();else if(has('add'))addDlg();else if(has('back'))backDlg();else if(has('print'))print_();else if(has('hwp'))hwp();else if(has('xls'))xls()});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-y]')){R.y=+t.value;op='';sh=null;keep();draw();return}
 if(t.matches('[data-c]')){if(t.value==='+'){draw();clsDlg()}else{box().i=+t.value;op='';keep();draw()}return}
 if(!t.matches('#app [data-f]')||op[0]!=='r')return;const f=t.dataset.f,i=+op.slice(1),v=t.value.trim();
 if(f==='d'){if(v&&!inY(v)){toast(`${R.y}학년도 안의 날짜를 골라 주세요`);draw();return}act(r=>{r[i].d=v||r[i].d.slice(0,7)});return}
 act(r=>{const x=r[i];if(f==='h')x.h=+v;else if(!v||f==='b'&&v==='창체')delete x[f];else x[f]=v})});
/* 다른 창에서 계획표나 기록을 고치면 따라 바뀜 */
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){const g=D.g;try{const o=JSON.parse(e.newValue);if(o&&o.p)D={...D,...o,g}}catch(x){}draw()}else if(e.key===LK){readR();op='';draw()}});
window.LOGTEST={get R(){return R},get D(){return D},pair,tot,rec,xlsx};
draw();
const go=()=>{const m=decodeURIComponent(location.hash).match(/^#(.+)\/(\d+)$/);if(m&&okK(m[1]+'|'+m[2])){history.replaceState(null,'',location.pathname+location.search);oneDlg(m[1]+'|'+m[2])}};go();addEventListener('hashchange',go);
})();
