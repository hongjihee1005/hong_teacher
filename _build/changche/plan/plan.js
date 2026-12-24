/* 창체 연간 계획표 — 학년을 고르면 바로 완성된 계획이 나오고, 옮기거나 빼거나 더해서 씀 */
(()=>{
const P=window.PLAN,A=P.area,NAMES=Object.keys(A),YM=[3,4,5,6,7,8,9,10,11,12,1,2],MAIN=[3,4,5,6,7,9,10,11,12],KEY='hj-cc-plan-v1';
const sem=m=>m>=3&&m<=8?1:2,ix=m=>YM.indexOf(m),$=q=>document.querySelector(q),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=x=>x==='생명존중 및 자살예방'?'생명존중교육':x;
const SH={'생활안전':'생활안전','교통안전':'교통안전','폭력예방 및 신변보호':'신변보호','약물 및 사이버 중독예방':'약물·사이버','재난안전':'재난안전','직업안전':'직업안전','응급처치':'응급처치','생명존중 및 자살예방':'생명존중','감염병 교육':'감염병','학교폭력 예방교육':'학교폭력','인성교육':'인성','장애인식 개선교육':'장애인식','장애인권교육':'장애인권','학생 인권 교육':'학생 인권','다문화 이해교육':'다문화','통일교육':'통일','독도 교육':'독도'};
const COL={'안전':'light-dark(#A3432B,#F0A58F)','건강':'light-dark(#1F6B4C,#8FD0B0)','인성':'light-dark(#7A5A0C,#E6C46E)','인권':'light-dark(#6B45A0,#C6AEEA)','다문화·통일·독도':'light-dark(#24579E,#9FC0F5)'};
const WAY=g=>['창체','국어','수학',...(g<3?['통합']:['도덕','사회','과학','영어','음악','미술','체육',...(g>4?['실과']:[])]),'학교 행사','보건','상담','영양'];
const now=new Date(),Y0=now.getMonth()>=10?now.getFullYear()+1:now.getMonth()<2?now.getFullYear():now.getFullYear();
let D={g:3,v:'m',std:{},p:{}};try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.p)D={...D,...o};else{const g=+localStorage.getItem('hj-grade');if(g>=1&&g<=6)D.g=g}}catch(e){}
const U=[];let open=-1,fresh=new Set();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));localStorage.setItem('hj-grade',String(D.g))}catch(e){}};
const need=s=>D.std[s]??A[s].n;
/* ---- 자료 ---- */
const LES=P.les,SETS=P.sets;/* id → {g,sub,l:[[제목,목표]],o:[[차시,달]…]} */
const setOf=(sub,g)=>Object.keys(SETS).find(i=>SETS[i].sub===sub&&SETS[i].g===g);
const info=x=>x.k?(()=>{const [i,n]=x.k.split('|'),s=SETS[i],l=s.l[n-1];return {t:l[0],goal:l[1],sub:s.sub,g:s.g,id:i,n:+n}})():{t:x.t,goal:'',sub:x.sub};
const hr=l=>l.reduce((a,x)=>a+(x.h||1),0);
/* ---- 저절로 짜기: 달이 정해진 차시를 먼저, 나머지는 가볍고 그 영역이 뜸한 달에 ---- */
const load=(it,m)=>hr(it.filter(x=>x.m===m));
function bestMonth(it,sub){const of=it.filter(x=>info(x).sub===sub),c=s=>of.filter(x=>sem(x.m)===s).length;
 const sc=m=>load(it,m)+of.filter(x=>x.m===m).length*6+(c(sem(m))>c(3-sem(m))?3:0);return MAIN.reduce((b,m)=>sc(m)<sc(b)?m:b,MAIN[0])}
function order(sub,g){const id=setOf(sub,g);if(!id)return [];const s=SETS[id],o=s.o.map(([n,m])=>({k:id+'|'+n,m}));s.l.forEach((_,i)=>{if(!s.o.some(q=>q[0]===i+1))o.push({k:id+'|'+(i+1)})});return o}
function make(g){const it=[];NAMES.forEach(s=>order(s,g).slice(0,need(s)).forEach(x=>{if(x.m)it.push({k:x.k,m:x.m})}));
 NAMES.forEach(s=>order(s,g).slice(0,need(s)).forEach(x=>{if(!x.m)it.push({k:x.k,m:bestMonth(it,s)})}));return {y:Y0,it}}
const cur=()=>D.p[D.g]||(D.p[D.g]=make(D.g));
const sorted=()=>cur().it.map((x,i)=>({x,i,n:info(x)})).sort((a,b)=>ix(a.x.m)-ix(b.x.m)||NAMES.indexOf(a.n.sub)-NAMES.indexOf(b.n.sub)||a.i-b.i);
const got=s=>hr(cur().it.filter(x=>info(x).sub===s));
const lack=()=>NAMES.map(s=>[s,need(s)-got(s)]).filter(x=>x[1]>0);
const left=(s,g)=>{const u=new Set(cur().it.map(x=>x.k));return order(s,g).filter(x=>!u.has(x.k))};
/* ---- 고치기(되돌리기 되게) ---- */
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
function act(f,msg){U.push(JSON.stringify(D));if(U.length>60)U.shift();const old=new Set(cur().it);f(cur());fresh=new Set(cur().it.filter(x=>!old.has(x)));save();draw();if(msg)toast(msg)}
const addOne=(p,s)=>{const x=left(s,D.g)[0];if(x){p.it.push({k:x.k,m:x.m||bestMonth(p.it,s)});return true}return false};
const spare=s=>{const u=cur().it.filter(x=>!x.k).map(x=>x.t);return (P.extra[s]||[]).filter(e=>!u.includes(e[0]))};
function fill(p){lack().forEach(([s,n])=>{while(n>0&&addOne(p,s))n--;spare(s).slice(0,n).forEach(([t,m])=>{p.it.push({t,sub:s,m,...(/^상담/.test(t)?{b:'상담'}:{})});n--})})}
/* ---- 그리기 ---- */
const row=({x,i,n})=>{const on=open===i;return `<li class="it${on?' open':''}${fresh.has(x)?' new':''}" draggable="${!on}" data-i="${i}"><button type="button" class="r" data-op="${i}" aria-expanded="${on}"><i style="--c:${COL[A[n.sub].f]}">${SH[n.sub]}</i><span>${esc(n.t)}${n.g&&n.g!==D.g?`<em>${n.g}학년 자료</em>`:''}${x.memo?`<em>${esc(x.memo)}</em>`:''}</span><u>${[x.b?esc(x.b):'',(x.h||1)>1?x.h+'시간':''].filter(Boolean).join(' ')}</u></button>${on?edit(x,i,n):''}</li>`};
const opt=(l,v)=>l.map(o=>`<option value="${esc(o[0])}"${String(o[0])===String(v)?' selected':''}>${esc(o[1])}</option>`).join('');
const edit=(x,i,n)=>`<div class="ed">${n.goal?`<p class="g">${esc(n.goal)}</p>`:`<label class="w">수업 이름<input data-f="t" value="${esc(x.t)}" maxlength="60"></label>`}
<label>달<select data-f="m">${opt(YM.map(m=>[m,m+'월']),x.m)}</select></label><label>어느 시간에<select data-f="b">${opt(WAY(D.g).map(w=>[w,w]),x.b||'창체')}</select></label><label>시간<select data-f="h">${opt([1,2,3,4].map(h=>[h,h+'시간']),x.h||1)}</select></label><label class="m">날짜나 메모<input data-f="memo" value="${esc(x.memo||'')}" maxlength="40" placeholder="예: 3월 12일 2교시"></label>
<div class="b">${n.id?`<a class="t" href="index.html#${n.id}/${n.n}" target="_blank" rel="noopener">수업 자료 열기</a><a class="t" href="play/${n.id.replace(/-hjb1$/,'')}.html#${n.n}" target="_blank" rel="noopener">학생용 화면</a>`:''}<button type="button" class="t del" data-del="${i}">계획에서 빼기</button></div></div>`;
function month(m,S){const l=S.filter(o=>o.x.m===m),h=hr(l.map(o=>o.x));return `<section class="mon${l.length?'':' e'}" data-m="${m}"><div><h3>${m}월</h3>${l.length?`<small>${h}시간</small>`:''}</div><ul>${l.map(row).join('')||'<li class="no">방학이 있어 비워 두었어요</li>'}</ul></section>`}
const months=S=>`<div class="two">${[1,2].map(k=>`<div class="sem"><h2>${k}학기<span>${hr(S.filter(o=>sem(o.x.m)===k).map(o=>o.x))}시간</span></h2>${YM.filter(m=>sem(m)===k).map(m=>month(m,S)).join('')}</div>`).join('')}</div>`;
const areas=S=>`<div class="byarea">${NAMES.map(s=>{const l=S.filter(o=>o.n.sub===s);return l.length?`<section class="tb"><h2>${nm(s)}<span>${hr(l.map(o=>o.x))}시간</span></h2><ul>${l.map((o,j)=>`<li><i>${j+1}</i><b>${o.x.m}월</b><span>${esc(o.n.t)}</span><u>${esc(o.x.b||'')}</u></li>`).join('')}</ul></section>`:''}).join('')}</div>`;
function side(){const L=lack(),n=L.reduce((a,x)=>a+x[1],0),F=[...new Set(NAMES.map(s=>A[s].f))];
 return `<aside class="side"><div class="h"><h2>영역별 시간</h2><button type="button" class="t" data-std>기준 시간</button></div>${F.map(f=>`<div><h3>${f}</h3>${NAMES.filter(s=>A[s].f===f).map(s=>{const g=got(s),w=need(s);return `<div class="ar${g<w?' no':''}"><button type="button" class="nm" data-way="${esc(s)}" title="이 영역을 어느 시간에 할지 정하기" ${g?'':'disabled'}>${nm(s)}</button><span class="n"><b>${g}</b> / ${w}</span><button type="button" class="pm" data-minus="${esc(s)}" aria-label="${nm(s)} 한 시간 빼기" ${g?'':'disabled'}>−</button><button type="button" class="pm" data-plus="${esc(s)}" aria-label="${nm(s)} 더하기">+</button></div>`}).join('')}</div>`).join('')}
${n?`<div class="lack"><p>기준보다 ${n}시간 모자라요. 체험학습이나 방학 전 안전교육처럼 자료실 밖에서 하는 수업으로 채울 수 있어요.</p><button type="button" class="ln" data-fill>모자란 시간 채우기</button></div>`:''}</aside>`}
function semWarn(){const S=cur().it;return NAMES.filter(s=>A[s].h&&need(s)>0).flatMap(s=>[1,2].filter(k=>S.filter(x=>info(x).sub===s&&sem(x.m)===k).length<A[s].h).map(k=>`${nm(s)} ${k}학기 ${A[s].h}번`))}
function draw(){const p=cur(),S=sorted(),all=hr(p.it),ch=hr(p.it.filter(x=>(x.b||'창체')==='창체')),sa=hr(p.it.filter(x=>A[info(x).sub].f==='안전')),W=semWarn();
 const k=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('[data-op],[data-way],[data-plus],[data-minus],[data-g],[data-v],[data-f]'),fk=k&&['op','way','plus','minus','g','v','f'].map(a=>k.dataset[a]!==undefined?`[data-${a}="${CSS.escape(k.dataset[a])}"]`:'').find(Boolean);
 $('#app').innerHTML=`<div class="hd"><h1>창체 연간 계획표</h1><label class="yr"><select data-y aria-label="학년도">${opt([Y0-1,Y0,Y0+1].concat(p.y<Y0-1||p.y>Y0+1?[p.y]:[]).map(y=>[y,y]),p.y)}</select>학년도</label><div class="acts"><button type="button" class="t" data-undo ${U.length?'':'disabled'}>되돌리기</button><button type="button" class="t" data-reset>처음 계획으로</button><button type="button" class="t" data-print>인쇄</button><button type="button" class="t" data-hwp>한글</button><button type="button" class="go" data-xls>엑셀 내려받기</button></div></div>
<div class="gt"><div role="group" aria-label="학년" style="display:contents">${[1,2,3,4,5,6].map(g=>`<button type="button" data-g="${g}" aria-pressed="${g===D.g}">${g}학년</button>`).join('')}</div><div class="vw" role="group" aria-label="보는 방법"><button type="button" data-v="m" aria-pressed="${D.v==='m'}">달마다</button><button type="button" data-v="a" aria-pressed="${D.v==='a'}">영역마다</button></div></div>
<div class="sum"><span>모두<b>${all}시간</b></span><span>안전교육<b>${sa}시간</b></span><span>창체 시간에<b>${ch}시간</b></span><span>교과나 행사에서<b>${all-ch}시간</b></span>${W.length?`<span style="color:var(--warn)">더 넣어야 해요: ${W.join(', ')}</span>`:''}${D.v==='m'?'<span class="tip">수업을 누르면 고칠 수 있어요.<b> 끌면 다른 달로 옮겨져요.</b></span>':''}</div>
<div class="wrap">${side()}<div>${D.v==='a'?areas(S):months(S)}</div></div>`;
 if(fk){const e=document.querySelector(fk);if(e)e.focus({preventScroll:true})}}
/* ---- 창 ---- */
function dlg(html){const d=document.createElement('dialog');d.innerHTML=html;document.body.append(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});d.showModal();return d}
function stdDlg(){const L=k=>`<a href="${esc(P.src[k].u)}" target="_blank" rel="noopener">${esc(P.src[k].t)}</a>`;
 const d=dlg(`<button type="button" class="t x" data-x>닫기</button><h2>기준 시간</h2><p>해마다, 학교마다 달라질 수 있어요. 올해 공문과 학교 교육과정을 보고 고쳐 주세요. 한 번 고치면 여섯 학년에 함께 쓰여요.</p><table><tr><th>영역</th><th>시간</th><th>어디서 온 숫자인가요</th></tr>${NAMES.map(s=>`<tr><td>${nm(s)}</td><td><input type="number" min="0" max="40" inputmode="numeric" data-s="${esc(s)}" value="${need(s)}" aria-label="${nm(s)} 기준 시간"></td><td><small>${A[s].w}${A[s].h?`, 학기마다 ${A[s].h}번 이상`:''}</small></td></tr>`).join('')}</table>
<h3>확인한 자료</h3><p>${['law','busan','safe','school'].map(L).join('<br>')}</p><p style="margin-top:8px">안전교육은 일곱 영역을 더해 한 해 51시간 이상이에요. 전체 시간 안에서 영역마다 20%까지 조정할 수 있다고 안내된 자료가 있으니, 조정할 때는 고시 원문을 확인해 주세요. 성교육, 도박 예방, 정보윤리처럼 이 표에 없는 의무교육도 있어요.</p>
<div class="foot"><button type="button" class="t" data-def>처음 숫자로</button><button type="button" class="go" data-ok>저장</button></div>`);
 d.querySelector('[data-def]').onclick=()=>d.querySelectorAll('[data-s]').forEach(i=>i.value=A[i.dataset.s].n);
 d.querySelector('[data-ok]').onclick=()=>{const v={};d.querySelectorAll('[data-s]').forEach(i=>{const n=Math.max(0,Math.min(40,Math.round(+i.value||0)));if(n!==A[i.dataset.s].n)v[i.dataset.s]=n});d.close();act(()=>{D.std=v},'기준 시간을 저장했어요')}}
function wayDlg(s){const l=cur().it.filter(x=>info(x).sub===s),c={};l.forEach(x=>c[x.b||'창체']=(c[x.b||'창체']||0)+(x.h||1));
 const d=dlg(`<button type="button" class="t x" data-x>닫기</button><h2>${nm(s)}, 어느 시간에 할까요?</h2><p>고르면 이 영역 ${hr(l)}시간이 한 번에 바뀌어요. 수업 하나만 바꾸려면 달력에서 그 수업을 누르세요.</p><div class="ways">${WAY(D.g).map(w=>`<button type="button" data-w="${w}">${w}${c[w]?`<small>지금 ${c[w]}시간</small>`:''}</button>`).join('')}</div>`);
 d.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;d.close();act(p=>p.it.forEach(x=>{if(info(x).sub===s){if(w==='창체')delete x.b;else x.b=w}}),`${nm(s)} 수업을 모두 ${w} 시간으로 바꿨어요`);fresh=new Set()})}
function addDlg(s){const near=[D.g,D.g-1,D.g+1].filter(g=>g>=1&&g<=6),l=near.flatMap(g=>left(s,g).map(x=>({...x,g}))),e=spare(s)[0];
 const d=dlg(`<button type="button" class="t x" data-x>닫기</button><h2>${nm(s)} 더하기</h2>${l.length?`<p>자료실에 있는 수업을 고르세요. 이웃 학년 자료도 쓸 수 있어요.</p><div class="pick">${l.map((x,i)=>`<label><input type="checkbox" value="${i}"><small>${x.g}학년</small><span>${esc(info(x).t)}</span></label>`).join('')}</div>`:''}<h3>직접 쓰기</h3><div class="own"><label>수업 이름<input id="oT" maxlength="60" placeholder="${esc(e?'예: '+e[0]:'예: 교과 시간에 함께 배우기')}"></label><label>달<select id="oM">${opt([['','알맞게'],...YM.map(m=>[m,m+'월'])],'')}</select></label><label>시간<select id="oH">${opt([1,2,3,4,5,6].map(h=>[h,h+'시간']),1)}</select></label></div><div class="foot"><button type="button" class="go" data-ok>계획에 넣기</button></div>`);
 d.querySelector('[data-ok]').onclick=()=>{const c=[...d.querySelectorAll('.pick input:checked')].map(i=>l[+i.value]),t=d.querySelector('#oT').value.trim(),m=+d.querySelector('#oM').value,h=+d.querySelector('#oH').value;
  if(!c.length&&!t){d.querySelector(l.length?'.pick input':'#oT').focus();toast('수업을 고르거나 이름을 써 주세요');return}d.close();
  act(p=>{c.forEach(x=>p.it.push({k:x.k,m:x.m||bestMonth(p.it,s)}));if(t){if(m)p.it.push({t,sub:s,m,h});else for(let i=0;i<h;i++)p.it.push({t:h>1?`${t} ${i+1}`:t,sub:s,m:bestMonth(p.it,s)})}},'계획에 넣었어요')}}
/* ---- 내보내기 ---- */
const title=()=>`${cur().y}학년도 ${D.g}학년 창의적 체험활동 연간 계획`;
const HEAD=['달','영역','수업 이름','학습 목표','시간','편성','날짜·메모'];
const rowsM=()=>sorted().map(o=>[o.x.m+'월',nm(o.n.sub),o.n.t,o.n.goal,o.x.h||1,o.x.b||'창체',o.x.memo||'',o.n]);
const base=()=>location.href.replace(/[^/]*(#.*)?$/,'').replace(/\?.*$/,'');
const url=n=>n.id?base()+`index.html#${n.id}/${n.n}`:'';
const tot=()=>NAMES.filter(s=>need(s)||got(s)).map(s=>{const l=cur().it.filter(x=>info(x).sub===s),h=k=>hr(l.filter(x=>sem(x.m)===k));return [nm(s),need(s),h(1),h(2),h(1)+h(2)]});
function tabM(){let q='';return `<table><thead><tr>${HEAD.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rowsM().map(r=>{const f=r[0]!==q;q=r[0];return `<tr${f?' class="f"':''}><td>${r[0]}</td><td>${r[1]}</td><td class="l">${esc(r[2])}</td><td class="l">${esc(r[3])}</td><td>${r[4]}</td><td>${esc(r[5])}</td><td>${esc(r[6])}</td></tr>`}).join('')}</tbody></table>`}
function tabA(){const S=sorted();let o='';NAMES.forEach(s=>{const l=S.filter(q=>q.n.sub===s);l.forEach((q,j)=>o+=`<tr${j?'':' class="f"'}><td>${nm(s)}</td><td>${j+1}</td><td>${q.x.m}월</td><td class="l">${esc(q.n.t)}</td><td class="l">${esc(q.n.goal)}</td><td>${q.x.h||1}</td><td>${esc(q.x.b||'창체')}</td><td>${esc(q.x.memo||'')}</td></tr>`)});return `<table><thead><tr><th>영역</th><th>차시</th><th>달</th><th>수업 이름</th><th>학습 목표</th><th>시간</th><th>편성</th><th>날짜·메모</th></tr></thead><tbody>${o}</tbody></table>`}
const tabT=()=>{const T=tot(),z=i=>T.reduce((a,r)=>a+r[i],0);return `<table><thead><tr><th>영역</th><th>기준 시간</th><th>1학기</th><th>2학기</th><th>합계</th></tr></thead><tbody>${T.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}<tr><th>합계</th>${[1,2,3,4].map(i=>`<th>${z(i)}</th>`).join('')}</tr></tbody></table>`};
const line=()=>{const p=cur(),a=hr(p.it),c=hr(p.it.filter(x=>(x.b||'창체')==='창체'));return `모두 ${a}시간 (창체 ${c}시간, 교과나 행사 ${a-c}시간)`};
function put(b,name){const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000)}
const fn=x=>`changche-plan-${cur().y}-grade${D.g}.${x}`;
function hwp(){put(htmlToHwpx(`<h1>${esc(title())}</h1><p>${line()}</p>${D.v==='a'?tabA():tabM()}<h2>영역별 시간</h2>${tabT()}`,{orient:'landscape',size:11,font:'맑은 고딕',creator:'초등교사 홍지희',cols:D.v==='a'?[16,5,6,22,34,5,8,10]:[6,16,23,36,5,8,12]}),fn('hwpx'));toast('한글 파일을 내려받았어요')}
function print_(){$('#print').innerHTML=`<h1>${esc(title())}</h1><p>${line()}</p>${D.v==='a'?tabA():tabM()}<p class="mk">자료: 초등교사 홍지희 창체 자료실</p>`;window.print()}
/* 엑셀: 시트 셋(달마다 · 영역마다 · 시간 합계). 합계는 수식이라 엑셀에서 고쳐도 다시 더해짐 */
function xls(){const X=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,''),C=i=>'ABCDEFGHIJ'[i];
 const cell=(r,c,v,s,f)=>f?`<c r="${C(c)}${r}" s="${s}"><f>${X(f)}</f><v>${v}</v></c>`:typeof v==='number'?`<c r="${C(c)}${r}" s="${s}"><v>${v}</v></c>`:v===''?`<c r="${C(c)}${r}" s="${s}"/>`:`<c r="${C(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`;
 const NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"',files=[];
 const sheet=(n,w,head,rows,links,fz)=>{const last=C(head.length-1),lk=links.map((l,i)=>l&&[l,i]).filter(Boolean);
  const body=rows.map((r,i)=>{const len=Math.max(...r.map((v,c)=>typeof v[0]==='string'?Math.ceil([...v[0]].reduce((a,q)=>a+(q>'\u00ff'?2:1.1),0)/(w[c]*1.08)):1));return `<row r="${i+4}" ht="${Math.max(20,len*16.5)}" customHeight="1">${r.map((v,c)=>cell(i+4,c,v[0],v[1],v[2])).join('')}</row>`}).join('');
  files.push({name:`xl/worksheets/sheet${n}.xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet ${NS}><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"${n===1?' tabSelected="1"':''}><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${w.map((x,i)=>`<col min="${i+1}" max="${i+1}" width="${x}" customWidth="1"/>`).join('')}</cols><sheetData><row r="1" ht="30" customHeight="1">${cell(1,0,title(),1)}</row><row r="2" ht="20" customHeight="1">${cell(2,0,line(),2)}</row><row r="3" ht="24" customHeight="1">${head.map((h,c)=>cell(3,c,h,3)).join('')}</row>${body}</sheetData>${fz?`<autoFilter ref="A3:${last}${rows.length+3}"/>`:''}<mergeCells count="2"><mergeCell ref="A1:${last}1"/><mergeCell ref="A2:${last}2"/></mergeCells>${lk.length?`<hyperlinks>${lk.map(([l,i],j)=>`<hyperlink ref="${last}${i+4}" r:id="rId${j+1}" location="${X(l.split('#')[1])}"/>`).join('')}</hyperlinks>`:''}<pageMargins left="0.45" right="0.45" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`});
  if(lk.length)files.push({name:`xl/worksheets/_rels/sheet${n}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${lk.map(([l],j)=>`<Relationship Id="rId${j+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${X(l.split('#')[0])}" TargetMode="External"/>`).join('')}</Relationships>`})};
 const M=rowsM(),S=sorted(),al=[];NAMES.forEach(s=>S.filter(o=>o.n.sub===s).forEach((o,j)=>al.push([nm(s),j+1,o.x.m+'월',o.n.t,o.n.goal,o.x.h||1,o.x.b||'창체',o.x.memo||'',o.n])));
 const ln=n=>n.id?'자료 열기':'';
 sheet(1,[8,24,34,64,7,11,20,11],[...HEAD,'자료'],M.map(r=>[[r[0],4],[r[1],4],[r[2],5],[r[3],5],[r[4],4],[r[5],4],[r[6],5],[ln(r[7]),r[7].id?6:4]]),M.map(r=>url(r[7])),1);
 sheet(2,[24,7,8,34,64,7,11,20,11],['영역','차시','달','수업 이름','학습 목표','시간','편성','날짜·메모','자료'],al.map(r=>[[r[0],4],[r[1],4],[r[2],4],[r[3],5],[r[4],5],[r[5],4],[r[6],4],[r[7],5],[ln(r[8]),r[8].id?6:4]]),al.map(r=>url(r[8])),1);
 const T=tot(),e=Math.max(M.length+3,4),q=(i,k)=>`SUMPRODUCT(('달마다'!$B$4:$B$${e+60}=A${i+4})*(${(k===1?[3,4,5,6,7,8]:[9,10,11,12,1,2]).map(m=>`('달마다'!$A$4:$A$${e+60}="${m}월")`).join('+')})*'달마다'!$E$4:$E$${e+60})`;
 const z=i=>T.reduce((a,r)=>a+r[i],0),R=T.map((r,i)=>[[r[0],4],[r[1],4],[r[2],4,q(i,1)],[r[3],4,q(i,2)],[r[4],4,`C${i+4}+D${i+4}`]]);const en=T.length+3;R.push([['합계',3],...[1,2,3,4].map(i=>[z(i),3,`SUM(${C(i)}4:${C(i)}${en})`])]);
 sheet(3,[28,12,12,12,12],['영역','기준 시간','1학기','2학기','합계'],R,[],0);
 const bd='<border><left style="thin"><color rgb="FFB9BFCA"/></left><right style="thin"><color rgb="FFB9BFCA"/></right><top style="thin"><color rgb="FFB9BFCA"/></top><bottom style="thin"><color rgb="FFB9BFCA"/></bottom><diagonal/></border>',ft=(z,x='')=>`<font>${x.includes('b')?'<b/>':''}${x.includes('u')?'<u/>':''}<sz val="${z}"/><color rgb="${x.includes('u')?'FF24579E':x.includes('w')?'FFFFFFFF':'FF1B2230'}"/><name val="맑은 고딕"/><family val="2"/></font>`;
 const xf=(f,b,o,h)=>`<xf numFmtId="0" fontId="${f}" fillId="${b}" borderId="${o}" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${h}" vertical="center" wrapText="1"/></xf>`;
 files.push({name:'xl/styles.xml',data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="5">${ft(11)}${ft(17,'b')}${ft(11,'bw')}${ft(11,'u')}${ft(11)}</fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3356"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${bd}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7">${xf(0,0,0,'left')}${xf(1,0,0,'center')}${xf(0,0,0,'center')}${xf(2,2,1,'center')}${xf(0,0,1,'center')}${xf(0,0,1,'left')}${xf(3,0,1,'center')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`});
 const N=['달마다','영역마다','시간 합계'],rt='http://schemas.openxmlformats.org/officeDocument/2006/relationships',H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 files.unshift({name:'[Content_Types].xml',data:`${H}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${N.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
  {name:'_rels/.rels',data:`${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${rt}/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
  {name:'xl/workbook.xml',data:`${H}<workbook ${NS}><sheets>${N.map((n,i)=>`<sheet name="${n}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><definedNames>${[0,1].map(i=>`<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${N[i]}'!$A$3:$${'HI'[i]}$${M.length+3}</definedName>`).join('')}${N.map((n,i)=>`<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${n}'!$1:$3</definedName>`).join('')}</definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`},
  {name:'xl/_rels/workbook.xml.rels',data:`${H}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${N.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${rt}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId9" Type="${rt}/styles" Target="styles.xml"/></Relationships>`});
 put(new Blob([zipStore(files)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),fn('xlsx'));toast('엑셀 파일을 내려받았어요')}
/* ---- 누르기 ---- */
document.addEventListener('click',e=>{const b=e.target.closest('#app button');if(!b)return;const d=b.dataset;fresh=new Set();
 if(d.g){D.g=+d.g;open=-1;save();draw()}else if(d.v){D.v=d.v;open=-1;save();draw()}
 else if(d.op!==undefined){open=open===+d.op?-1:+d.op;draw()}
 else if(d.del!==undefined){open=-1;act(p=>p.it.splice(+d.del,1),'뺐어요. 되돌리기를 누르면 다시 들어가요')}
 else if(d.plus){const s=d.plus;open=-1;if(left(s,D.g).length)act(p=>addOne(p,s),'이 학년 자료에서 하나 더 넣었어요');else addDlg(s)}
 else if(d.minus){const s=d.minus;open=-1;act(p=>{const o=order(s,D.g).map(x=>x.k),r=x=>x.k?(o.indexOf(x.k)<0?90:o.indexOf(x.k)):99;let k=-1;p.it.forEach((x,i)=>{if(info(x).sub===s&&(k<0||r(x)>=r(p.it[k])))k=i});if(k>=0)p.it.splice(k,1)},'하나 뺐어요')}
 else if(d.fill!==undefined){open=-1;act(fill);const n=lack().reduce((a,x)=>a+x[1],0);toast(n?`채웠어요. ${n}시간은 + 를 눌러 직접 써 주세요`:'모자란 시간을 모두 채웠어요')}
 else if(d.undo!==undefined){if(U.length){D=JSON.parse(U.pop());open=-1;save();draw();toast('되돌렸어요')}}
 else if(d.reset!==undefined){open=-1;act(()=>{D.p[D.g]={...make(D.g),y:cur().y}},`${D.g}학년을 처음 계획으로 바꿨어요. 되돌리기를 누르면 돌아가요`)}
 else if(d.way)wayDlg(d.way);else if(d.std!==undefined)stdDlg();else if(d.print!==undefined)print_();else if(d.hwp!==undefined)hwp();else if(d.xls!==undefined)xls()});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-y]')){act(p=>{p.y=+t.value});return}
 if(!t.matches('#app [data-f]'))return;const f=t.dataset.f,i=open;act(p=>{const x=p.it[i],v=t.value.trim();if(f==='m')x.m=+v;else if(f==='h')x.h=+v;else if(f==='t'){if(v)x.t=v}else if(f==='b'){if(v==='창체')delete x.b;else x.b=v}else if(v)x.memo=v;else delete x.memo});
 if(f==='m'){const el=document.querySelector(`[data-i="${i}"]`);if(el)el.scrollIntoView({block:'nearest'})}});
/* 끌어서 다른 달로 */
let dg=-1;document.addEventListener('dragstart',e=>{const l=e.target.closest&&e.target.closest('.it');if(!l)return;dg=+l.dataset.i;l.classList.add('drag');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','')});
const over=m=>document.querySelectorAll('.mon.over').forEach(x=>x!==m&&x.classList.remove('over'));
document.addEventListener('dragover',e=>{const m=dg>=0&&e.target.closest('.mon');over(m);if(m){e.preventDefault();m.classList.add('over')}});
document.addEventListener('drop',e=>{const m=dg>=0&&e.target.closest('.mon');if(!m)return;e.preventDefault();const i=dg,to=+m.dataset.m;dg=-1;over();if(cur().it[i].m!==to){open=-1;act(p=>{p.it[i].m=to},`${to}월로 옮겼어요`)}else draw()});
document.addEventListener('dragend',()=>{dg=-1;over();document.querySelectorAll('.drag').forEach(x=>x.classList.remove('drag'))});
window.PLANTEST={make,info,A,need,order,sem,lack,semWarn,cur,get D(){return D}};
draw();
})();
