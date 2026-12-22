(function(){
'use strict';
/* 연수 이력 계산기 — 기록은 이 기기 localStorage(KEY)에만. 서버로 보내지 않음. */
const KEY='hj-training-v1';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{const n=parseFloat(String(v==null?'':v).replace(/[^\d.]/g,''));return isFinite(n)?n:0};
const fmtH=h=>(Math.round(h*10)/10).toLocaleString('ko-KR');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* 기본 분류 — 영재 기준 공고(2027 모집 계획)의 낱말 그대로 */
const CATS=[
 ['g1','영재 기초과정'],['g2','영재 심화과정'],['g3','영재 전문과정'],
 ['gc','영재상담'],['gs','영재선발'],['gl','영재리더십'],['gk','영재코디네이터'],['gn','국가영재교육프로그램기준 전문연수'],['gy','역량중심영재교육'],
 ['sx','과학실험·과학안전'],['sf','안전 관련'],['st','융합(STEAM)'],['ai','인공지능(AI)'],['bl','블렌디드']];
/* 연수 이름으로 분류 제안(확인은 선생님이) */
const GUESS=[
 ['gn',/국가\s*영재교육\s*(프로그램)?\s*기준/],['gy',/역량\s*중심\s*영재/],
 ['gc',/영재.*상담|영재상담/],['gs',/영재.*선발/],['gl',/영재.*리더십/],['gk',/코디네이터/],
 ['g1',/영재.*기초|기초.*영재|영재교육의\s*기초|재능\s*계발\s*영재|잠재력을?\s*깨우|AI\s*시대를\s*이끄는\s*창의.*영재|미래를\s*그리는\s*영재|수학\s*영재교육의\s*이론/],
 ['g2',/영재.*심화/],['g3',/영재.*전문과정|영재.*전문\s*연수(?!.*기준)/],
 ['sx',/과학.*(실험|안전)|실험.*안전/],['sf',/안전/],
 ['st',/STEAM|스팀|융합/i],['ai',/인공지능|(^|[^A-Za-z])AI([^A-Za-z]|$)|에이아이/],['bl',/블렌디드/]];
function guess(title){const t=String(title||'');const o=[];for(const[c,re]of GUESS)if(re.test(t)&&!o.includes(c))o.push(c);
 if(o.includes('g3')&&o.includes('gn'))o.splice(o.indexOf('g3'),1);return o}
const guessWay=t=>/원격|온라인|사이버/.test(t)?'원격':/혼합|블렌디드/.test(t)?'혼합':/집합|대면|오프라인/.test(t)?'집합':'';

/* 기본 목표 — 출처: 부산광역시교육청어린이창의교육관 운영부 「2027학년도 부산광역시교육청초등영재교육원 지도(담임)강사 모집 계획」(2026. 11.) */
const W23={from:'2023-01-01',to:'2026-11-30'};
const GOALS=[{
 id:'gifted2027',name:'2027 부산 초등영재교육원 지도(담임)강사',
 src:'부산광역시교육청어린이창의교육관 운영부 「2027학년도 부산광역시교육청초등영재교육원 지도(담임)강사 모집 계획」(2026. 11.) 3. 지원 자격, 9. 선정 기준 1. 연수 실적',
 areas:['수학','과학'],max:20,caps:{'가산':3},scoreName:'연수 실적',
 note:'연수 실적 20점만 어림해요(기본 최대 17점 + 가산 최대 3점). 연구 실적·강사 경력 등 다른 항목은 셈하지 않아요. 2027학년도 모집은 2026. 12. 8.에 접수를 마감했어요. 다음 공고가 나오면 \'목표 기준 고치기\'에서 기간과 점수를 맞춰 주세요.',
 rules:[
  {kind:'req',name:'지원 자격(가): 영재교육 담당교원 연수과정 60시간 이상',cats:['g1','g2','g3'],hours:60,mode:'single',
   note:'수학·과학 영재교육원 강사 경력, 관련 강사 경력·연구 실적, 관련 석사 학위 이상(나~마)으로도 지원할 수 있어요. 이 도구는 연수만 봐요.'},
  {kind:'pts',grp:'기본',name:'영재 기초과정 이수',cats:['g1'],hours:0,mode:'single',pts:13,
   note:'영재교육진흥원 주관 연수만 인정. KEDI 영재교육 담당교원 직무연수(심화 또는 전문, 60시간 이상)와 인정 원격연수(60시간)는 기초과정으로 인정.'},
  {kind:'pts',grp:'기본',name:'영재 심화과정 이수',cats:['g2'],hours:0,mode:'single',pts:2,after:1,note:'기초과정이 있어야 15점이 돼요.'},
  {kind:'pts',grp:'기본',name:'영재 전문과정 이수',cats:['g3'],hours:0,mode:'single',pts:2,after:2,note:'기초·심화·전문을 모두 이수하면 17점.'},
  {kind:'pts',grp:'가산',name:'영재 관련 연수 합산 30시간 이상',cats:['gc','gs','gl','gk','gn','gy'],hours:30,mode:'sum',pts:1,
   note:'영재상담·영재선발·영재리더십·영재코디네이터·국가영재교육프로그램기준 전문연수·역량중심영재교육. 기간 제한 없음.'},
  {kind:'pts',grp:'가산',name:'(과학) 과학실험 및 과학안전 연수 15시간 이상',cats:['sx'],hours:15,mode:'single',pts:1,area:'과학',from:W23.from,to:W23.to,ways:['집합','혼합'],
   note:'집합·혼합 연수만. 한 과정으로 셀지 합산할지는 공고 문구로 알 수 없어 한 과정으로 셌어요(확인 필요).'},
  {kind:'pts',grp:'가산',name:'(수학) 안전 관련 직무연수 15시간 이상',cats:['sf','sx'],hours:15,mode:'single',pts:1,area:'수학',from:W23.from,to:W23.to,ways:['집합','혼합'],
   note:'집합·혼합 연수만. 한 과정으로 셀지 합산할지는 공고 문구로 알 수 없어 한 과정으로 셌어요(확인 필요).'},
  {kind:'pts',grp:'가산',name:'융합(STEAM)·인공지능(AI)·블렌디드 단일 과정 30시간 이상',cats:['st','ai','bl'],hours:30,mode:'single',pts:1,from:W23.from,to:W23.to,
   note:'한 과정이 30시간 이상이어야 해요.'}
 ]}];

/* 저장 */
let D;
function load(){try{D=JSON.parse(localStorage.getItem(KEY)||'')}catch(e){D=null}
 if(!D||typeof D!=='object')D={};D.list=Array.isArray(D.list)?D.list:[];D.goals=D.goals&&typeof D.goals==='object'?D.goals:{};
 D.cats=Array.isArray(D.cats)?D.cats:[];D.pick=D.pick||'gifted2027';D.area=D.area||{};D.del=Array.isArray(D.del)?D.del:[]}
function save(){D.at=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){alert('이 기기에 저장하지 못했어요. 파일로 내보내기를 해 두세요.')}}
const allCats=()=>CATS.concat(D.cats.map(c=>[c.id,c.name]));
const catName=id=>(allCats().find(c=>c[0]===id)||[id,'(지운 분류)'])[1];
const clone=o=>JSON.parse(JSON.stringify(o));
function goals(){const o=[];for(const g of GOALS)if(!D.del.includes(g.id))o.push(D.goals[g.id]?Object.assign(clone(D.goals[g.id]),{id:g.id,base:1}):Object.assign(clone(g),{base:1}));
 for(const id in D.goals)if(!GOALS.some(g=>g.id===id))o.push(Object.assign(clone(D.goals[id]),{id}));return o}
const goalById=id=>goals().find(g=>g.id===id);

/* 계산 */
const recDate=r=>r.end||r.start||'';
const recYear=r=>+(recDate(r).slice(0,4))||+r.year||0;
function inWin(r,ru){if(!ru.from&&!ru.to)return{ok:true};const d=recDate(r);
 if(d)return{ok:(!ru.from||d>=ru.from)&&(!ru.to||d<=ru.to)};
 const y=+r.year;if(!y)return{ok:false,why:'날짜 없음'};
 const fy=ru.from?+ru.from.slice(0,4):0,ty=ru.to?+ru.to.slice(0,4):9999;
 if(y<fy||y>ty)return{ok:false};
 const edge=(ru.from&&y===fy&&ru.from.slice(5)!=='01-01')||(ru.to&&y===ty&&ru.to.slice(5)!=='12-31');
 return{ok:true,unsure:edge?'날짜가 없어 연도로만 셌어요':''}}
function evalRule(ru,list){
 const used=[],unsure=[];
 for(const r of list){if(!(r.cats||[]).some(c=>ru.cats.includes(c)))continue;
  const w=inWin(r,ru);if(!w.ok)continue;
  if(ru.ways&&ru.ways.length){if(!r.way){unsure.push(r.title+': 방식(집합·원격) 모름');}else if(!ru.ways.includes(r.way))continue}
  if(w.unsure)unsure.push(r.title+': '+w.unsure);used.push(r)}
 const H=+ru.hours||0;let have,met,best=null;
 if(ru.mode==='sum'){have=used.reduce((a,r)=>a+num(r.hours),0);met=used.length>0&&have>=H}
 else{for(const r of used)if(!best||num(r.hours)>num(best.hours))best=r;have=best?num(best.hours):0;met=!!best&&have>=H}
 return{used:ru.mode==='sum'?used:(best?[best]:[]),all:used,have,met,short:Math.max(0,H-have),unsure}}
function evalGoal(g,list){
 const area=g.areas&&g.areas.length?(D.area[g.id]||g.areas[0]):'';
 const res=g.rules.map(ru=>{const skip=ru.area&&area&&ru.area!==area;return Object.assign({ru,skip},skip?{met:false}:evalRule(ru,list))});
 res.forEach((x,i)=>{x.blocked=false;const a=x.ru.after;if(a&&res[a]&&!(res[a].met&&!res[a].blocked)&&x.met)x.blocked=true});
 const grp={};let score=0,hasPts=false;
 for(const x of res){if(x.ru.kind!=='pts'||x.skip)continue;hasPts=true;const k=x.ru.grp||'기본';grp[k]=grp[k]||{got:0,max:0};grp[k].max+=+x.ru.pts||0;if(x.met&&!x.blocked)grp[k].got+=+x.ru.pts||0}
 for(const k in grp){const cap=g.caps&&g.caps[k];if(cap!=null&&cap!==''){grp[k].got=Math.min(grp[k].got,+cap);grp[k].max=Math.min(grp[k].max,+cap)}score+=grp[k].got}
 let max=Object.values(grp).reduce((a,v)=>a+v.max,0);if(g.max)max=Math.min(max,+g.max),score=Math.min(score,+g.max);
 const reqs=res.filter(x=>x.ru.kind==='req'&&!x.skip);
 return{area,res,grp,score,max,hasPts,reqOk:reqs.every(x=>x.met),reqs}}

/* 탭 */
function tab(id){for(const b of $$('.tr-tabs button')){const on=b.id==='tb-'+id;b.setAttribute('aria-selected',on);$('#'+b.getAttribute('aria-controls')).hidden=!on}
 try{history.replaceState(null,'','#'+id)}catch(e){}}
$$('.tr-tabs button').forEach(b=>b.addEventListener('click',()=>{tab(b.id.slice(3));render()}));

/* 목표별 확인 */
const kd=d=>d?d.split('-').map(Number).join('. ')+'.':'';
function ruleDesc(ru){const p=[];p.push(ru.cats.map(catName).join('·'));
 if(+ru.hours)p.push((ru.mode==='sum'?'합산 ':'한 과정 ')+fmtH(+ru.hours)+'시간 이상');else p.push('이수하면 인정');
 if(ru.from||ru.to)p.push(kd(ru.from)+'~'+kd(ru.to)+' 이수분');
 if(ru.ways&&ru.ways.length)p.push(ru.ways.join('·')+' 연수만');return p.join(' · ')}
function todoText(x){const t=todoText0(x),ru=x.ru;return ru.to&&ru.to<new Date().toISOString().slice(0,10)?t+' <span class="tr-warn">이 공고의 인정 기간('+esc(kd(ru.to))+'까지)은 지났어요. 새 공고의 기간으로 고쳐 보세요.</span>':t}
function todoText0(x){const ru=x.ru;
 if(x.blocked)return'앞 단계('+esc(goalById(D.pick).rules[ru.after].name)+')를 먼저 채워야 인정돼요.';
 if(!x.all||!x.all.length){let t=ru.cats.map(catName).join('·')+' 연수가 아직 없어요.';if(+ru.hours)t+=' '+(ru.mode==='sum'?'모두 합쳐 ':'한 과정으로 ')+fmtH(+ru.hours)+'시간 이상 필요해요.';return esc(t)}
 if(ru.mode==='sum')return esc('지금 합계 '+fmtH(x.have)+'시간이라 '+fmtH(x.short)+'시간 더 필요해요.');
 return esc('가장 긴 과정이 '+fmtH(x.have)+'시간이라, '+fmtH(+ru.hours)+'시간 이상인 과정이 하나 더 필요해요.')}
function renderGoal(){
 const gs=goals();if(!gs.some(g=>g.id===D.pick))D.pick=(gs[0]||{}).id;
 $('#gSel').innerHTML=gs.map(g=>`<option value="${esc(g.id)}"${g.id===D.pick?' selected':''}>${esc(g.name)}</option>`).join('');
 const g=goalById(D.pick);const out=$('#gOut');
 if(!g){out.innerHTML='<div class="lt-card"><p>목표가 없어요. \'목표 기준 고치기\'에서 만들어 주세요.</p></div>';$('#gSrc').textContent='';$('#gArea').innerHTML='';return}
 $('#gSrc').textContent=g.src?'기준 출처: '+g.src:'기준 출처를 적지 않은 목표예요.';
 $('#gArea').innerHTML=g.areas&&g.areas.length?`<span class="tr-seg" role="group" aria-label="지원 영역">${g.areas.map(a=>`<button type="button" data-area="${esc(a)}" aria-pressed="${(D.area[g.id]||g.areas[0])===a}">${esc(a)}</button>`).join('')}</span>`:'';
 const E=evalGoal(g,D.list);
 let h='<div class="tr-sum">';
 if(E.reqs.length)h+=`<div class="tr-box ${E.reqOk?'ok':'no'}"><div class="k">지원 자격(연수)</div><div class="v">${E.reqOk?'충족':'아직'}</div><div class="d">${E.reqOk?'연수로 지원 자격이 돼요':'연수만으로는 아직이에요'}</div></div>`;
 if(E.hasPts){h+=`<div class="tr-box"><div class="k">${esc(g.scoreName||'점수')} 어림</div><div class="v">${fmtH(E.score)}<small> / ${fmtH(E.max)}점</small></div><div class="d">${Object.entries(E.grp).map(([k,v])=>esc(k)+' '+fmtH(v.got)+'/'+fmtH(v.max)).join(' · ')}</div></div>`}
 const tot=D.list.reduce((a,r)=>a+num(r.hours),0);
 h+=`<div class="tr-box"><div class="k">적어 둔 연수</div><div class="v">${D.list.length}<small>개</small></div><div class="d">모두 ${fmtH(tot)}시간</div></div></div>`;
 const todo=E.res.filter(x=>!x.skip&&(!x.met||x.blocked)).sort((a,b)=>(a.ru.kind==='req'?-1:0)-(b.ru.kind==='req'?-1:0)||(+b.ru.pts||0)-(+a.ru.pts||0));
 // 가산 상한을 이미 채웠으면 그 묶음의 남은 줄은 '더 받을 연수'에서 뺌
 const full=k=>{const c=g.caps&&g.caps[k];return c!=null&&c!==''&&E.grp[k]&&E.grp[k].got>=+c};
 const todo2=todo.filter(x=>!(x.ru.kind==='pts'&&full(x.ru.grp||'기본')));
 h+='<div class="lt-card"><h2>더 받으면 좋은 연수</h2>';
 if(!D.list.length)h+='<p>먼저 \'내 연수 이력\'에 받은 연수를 넣어 주세요.</p>';
 if(todo2.length)h+='<ol class="tr-todo">'+todo2.map(x=>`<li><b>${esc(x.ru.name)}${x.ru.kind==='pts'?` <span class="tr-pt">(+${fmtH(+x.ru.pts)}점)</span>`:''}</b><p>${todoText(x)}</p></li>`).join('')+'</ol>';
 else if(D.list.length)h+='<p>이 목표의 연수 기준을 모두 채웠어요.</p>';
 if(g.note)h+=`<p class="lt-msg">${esc(g.note)}</p>`;
 h+='</div><div class="lt-card"><h2>기준마다 살펴보기</h2><ul class="tr-rules">';
 for(const x of E.res){const ru=x.ru;let st,cl;
  if(x.skip){st='다른 영역';cl='na'}else if(x.met&&!x.blocked){st=ru.kind==='req'?'충족':'인정';cl='ok'}else{st=x.blocked?'앞 단계 필요':'부족';cl='no'}
  h+=`<li><div class="tr-rh"><b>${esc(ru.name)}</b><span class="tr-st ${cl}">${st}</span>${ru.kind==='pts'?`<span class="tr-pt">${esc(ru.grp||'기본')} ${fmtH(+ru.pts)}점</span>`:''}</div>`;
  h+=`<p class="tr-rd">${esc(ruleDesc(ru))}</p>`;
  if(ru.note)h+=`<p class="tr-rd">${esc(ru.note)}</p>`;
  if(!x.skip&&x.used&&x.used.length)h+='<ul class="tr-used">'+x.used.map(r=>`<li>${esc(r.title)} · ${fmtH(num(r.hours))}시간${recYear(r)?' · '+recYear(r):''}${r.way?' · '+esc(r.way):''}</li>`).join('')+'</ul>';
  if(!x.skip&&x.unsure&&x.unsure.length)h+='<p class="tr-rd tr-warn">확인 필요: '+x.unsure.map(esc).join(' / ')+'</p>';
  h+='</li>'}
 h+='</ul></div>';out.innerHTML=h;
 $$('#gArea [data-area]').forEach(b=>b.onclick=()=>{D.area[g.id]=b.dataset.area;save();renderGoal()})}
$('#gSel').addEventListener('change',e=>{D.pick=e.target.value;save();renderGoal()});

/* 이력 넣기·고치기 */
let editing=null,touchedCats=false;
function catBoxes(el,sel,name){el.innerHTML='<div class="tr-chk">'+allCats().map(([id,n])=>`<label><input type="checkbox" name="${name}" value="${esc(id)}"${sel.includes(id)?' checked':''}>${esc(n)}</label>`).join('')+'</div>'}
const fm=$('#fm');
function resetForm(){fm.reset();editing=null;touchedCats=false;catBoxes($('#fCats'),[],'cat');$('#fTitle').textContent='연수 하나 넣기';$('#fSave').textContent='이력에 넣기';$('#fCancel').hidden=true}
fm.elements.title.addEventListener('input',()=>{if(touchedCats)return;const g=guess(fm.elements.title.value);$$('#fCats input').forEach(i=>i.checked=g.includes(i.value));if(!fm.elements.way.value){const w=guessWay(fm.elements.title.value+' '+fm.elements.org.value);if(w)fm.elements.way.value=w}});
$('#fCats').addEventListener('change',()=>touchedCats=true);
fm.addEventListener('submit',e=>{e.preventDefault();
 const r={id:editing||uid(),title:fm.elements.title.value.trim(),org:fm.elements.org.value.trim(),hours:num(fm.elements.hours.value),credits:fm.elements.credits.value?num(fm.elements.credits.value):'',way:fm.elements.way.value,start:fm.elements.start.value,end:fm.elements.end.value,year:fm.elements.year.value?+fm.elements.year.value:'',memo:fm.elements.memo.value.trim(),cats:$$('#fCats input:checked').map(i=>i.value)};
 if(!r.title){$('#fMsg').textContent='연수 이름을 적어 주세요.';return}
 if(!recYear(r)){$('#fMsg').textContent='마친 날이나 연도 가운데 하나는 적어 주세요.';return}
 if(editing){const i=D.list.findIndex(x=>x.id===editing);if(i>=0)D.list[i]=r}else D.list.push(r);
 save();$('#fMsg').textContent=(editing?'고쳤어요: ':'넣었어요: ')+r.title;resetForm();render()});
$('#fCancel').addEventListener('click',()=>{resetForm();$('#fMsg').textContent=''});
function editRec(id){const r=D.list.find(x=>x.id===id);if(!r)return;editing=id;touchedCats=true;
 for(const k of['title','org','hours','credits','way','start','end','year','memo'])fm.elements[k].value=r[k]==null?'':r[k];
 catBoxes($('#fCats'),r.cats||[],'cat');$('#fTitle').textContent='연수 고치기';$('#fSave').textContent='고친 내용 저장';$('#fCancel').hidden=false;
 fm.scrollIntoView({behavior:'smooth',block:'start'});fm.elements.title.focus({preventScroll:true})}
function renderList(){
 $('#cnt').textContent=D.list.length?D.list.length+'개':'';
 const by={};for(const r of D.list){const y=recYear(r)||0;(by[y]=by[y]||[]).push(r)}
 const ys=Object.keys(by).map(Number).sort((a,b)=>b-a);
 if(!D.list.length){$('#yrSum').innerHTML='';$('#lst').innerHTML='<p class="lt-msg">아직 넣은 연수가 없어요. 위에서 하나씩 넣거나 엑셀로 한꺼번에 넣으세요.</p>';return}
 $('#yrSum').innerHTML='<table class="tr-yr"><thead><tr><th scope="col">연도</th><th scope="col">연수</th><th scope="col">시간</th><th scope="col">학점</th></tr></thead><tbody>'+ys.map(y=>{const L=by[y];return`<tr><th scope="row">${y||'연도 모름'}</th><td>${L.length}개</td><td>${fmtH(L.reduce((a,r)=>a+num(r.hours),0))}시간</td><td>${fmtH(L.reduce((a,r)=>a+num(r.credits),0))}</td></tr>`}).join('')+'</tbody></table>';
 $('#lst').innerHTML=ys.map(y=>`<h3 class="tr-yh">${y||'연도 모름'}</h3><ul class="tr-li">`+by[y].sort((a,b)=>recDate(b).localeCompare(recDate(a))).map(r=>`<li><div><div class="t">${esc(r.title)}</div><div class="m">${[r.org,fmtH(num(r.hours))+'시간',r.credits!==''&&r.credits!=null?fmtH(num(r.credits))+'학점':'',r.way,(r.start||r.end)?(kd(r.start)+(r.end&&r.end!==r.start?'~'+kd(r.end):'')):''].filter(Boolean).map(esc).join(' · ')}</div><div>${(r.cats&&r.cats.length)?r.cats.map(c=>`<span class="tr-tag">${esc(catName(c))}</span>`).join(''):'<span class="tr-tag none">분류 없음</span>'}</div>${r.memo?`<div class="m">${esc(r.memo)}</div>`:''}</div><div class="tr-ib"><button type="button" data-ed="${esc(r.id)}">고치기</button><button type="button" class="del" data-del="${esc(r.id)}">지우기</button></div></li>`).join('')+'</ul>').join('');
}
$('#lst').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.ed)editRec(b.dataset.ed);
 if(b.dataset.del){const r=D.list.find(x=>x.id===b.dataset.del);if(r&&confirm(`'${r.title}'을(를) 지울까요?`)){D.list=D.list.filter(x=>x.id!==r.id);save();render()}}});

/* 엑셀·붙여 넣기 */
const FIELDS=[['title','연수 이름',/연수\s*(과정)?\s*명|과정\s*명|연수\s*과정|교육\s*과정|연수\s*명칭|^연수$|과정$/],['org','연수 기관',/기관|연수원|주관|운영/],['hours','이수 시간',/이수\s*시간|연수\s*시간|^시간|시수|총\s*시간/],['credits','학점',/학점/],
 ['start','시작한 날',/시작|부터|개시|연수\s*기간|기간/],['end','마친 날',/종료|까지|수료일|이수일|이수\s*일자|수료\s*일자|이수\s*년월일/],['year','연도',/연도|년도|학년도/],['way','방식',/방식|형태|유형|구분/]];
let IMP=null;
function loadXLSX(){return window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=ok;s.onerror=()=>no(new Error('엑셀 읽기 도구를 불러오지 못했어요. 인터넷 연결을 확인하거나, 엑셀에서 표를 복사해 붙여 넣어 주세요.'));document.head.appendChild(s)})}
function parseText(t){const lines=t.replace(/\r/g,'').split('\n').filter(l=>l.trim());if(!lines.length)return[];
 const sep=lines[0].includes('\t')?'\t':',';
 if(sep==='\t')return lines.map(l=>l.split('\t'));
 return lines.map(l=>{const o=[];let c='',q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(q){if(ch==='"'&&l[i+1]==='"'){c+='"';i++}else if(ch==='"')q=false;else c+=ch}else if(ch==='"')q=true;else if(ch===','){o.push(c);c=''}else c+=ch}o.push(c);return o})}
function headRow(rows){let best=0,bs=-1;for(let i=0;i<Math.min(rows.length,15);i++){const s=rows[i].filter(c=>FIELDS.some(f=>f[2].test(String(c).trim()))).length;if(s>bs){bs=s;best=i}}return best}
function autoMap(head){const m={};const used=new Set();
 for(const[k,,re]of FIELDS){for(let i=0;i<head.length;i++){const h=String(head[i]||'').trim();if(!h||used.has(i))continue;if(re.test(h)){m[k]=i;used.add(i);break}}}return m}
function showImport(rows,name){
 rows=rows.map(r=>r.map(c=>c==null?'':String(c).trim())).filter(r=>r.some(c=>c));
 if(rows.length<2){$('#iMap').innerHTML='<p class="lt-msg bad">표를 읽지 못했어요. 머리줄과 내용이 함께 있는지 확인해 주세요.</p>';return}
 const hi=headRow(rows),head=rows[hi],body=rows.slice(hi+1);IMP={head,body,map:autoMap(head)};
 const opt=sel=>'<option value="">(없음)</option>'+head.map((h,i)=>`<option value="${i}"${sel===i?' selected':''}>${esc(h||('칸 '+(i+1)))}</option>`).join('');
 let h=`<p class="lt-msg">${esc(name||'붙여 넣은 표')}: ${body.length}줄을 찾았어요. 칸 맞춤을 확인하세요. 기간이 한 칸('2024.07.01~2024.07.05')에 있으면 '시작한 날'에 맞추면 둘로 나눠 읽어요.</p><div class="tr-map">`;
 for(const[k,n]of FIELDS)h+=`<label class="tr-f"><span>${n}</span><select class="lt-in" data-mk="${k}">${opt(IMP.map[k])}</select></label>`;
 h+='</div><div class="tr-pv"><table><thead><tr>'+head.map(c=>`<th>${esc(c)}</th>`).join('')+'</tr></thead><tbody>'+body.slice(0,5).map(r=>'<tr>'+head.map((_,i)=>`<td>${esc(r[i]||'')}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>';
 h+='<div class="lt-row tr-act"><button class="lt-btn go" type="button" id="iAdd">이력에 넣기</button><span class="lt-msg" id="iMsg"></span></div>';
 $('#iMap').innerHTML=h;
 $$('#iMap [data-mk]').forEach(s=>s.onchange=()=>{IMP.map[s.dataset.mk]=s.value===''?undefined:+s.value});
 $('#iAdd').onclick=doImport}
function toDate(v){v=String(v||'').trim();if(!v)return'';
 if(/^\d{5}(\.\d+)?$/.test(v)){const d=new Date(Math.round((+v-25569)*864e5));return d.toISOString().slice(0,10)}
 const m=v.match(/(\d{4})\s*[.\-\/년]\s*(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/);if(m)return`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
 const k=v.match(/^(\d{4})(\d{2})(\d{2})$/);if(k)return`${k[1]}-${k[2]}-${k[3]}`;return''}
function doImport(){const M=IMP.map;if(M.title==null){$('#iMsg').textContent='연수 이름 칸을 골라 주세요.';return}
 let add=0,dup=0;
 for(const r of IMP.body){const g=k=>M[k]==null?'':String(r[M[k]]||'').trim();const title=g('title');if(!title)continue;
  let start=g('start'),end=g('end');const both=start.split(/\s*[~∼〜]\s*|\s+-\s+/);
  if(both.length===2&&!end){start=both[0];end=both[1]}
  const rec={id:uid(),title,org:g('org'),hours:num(g('hours')),credits:g('credits')?num(g('credits')):'',way:'',start:toDate(start),end:toDate(end),year:'',memo:'',cats:guess(title)};
  const w=g('way');rec.way=/원격|온라인/.test(w)?'원격':/혼합/.test(w)?'혼합':/집합|대면/.test(w)?'집합':guessWay(title+' '+rec.org);
  const y=num(g('year'));if(!rec.end&&!rec.start&&y>1900&&y<2100)rec.year=Math.floor(y);
  if(!recYear(rec)){const yy=(title+' '+g('start')).match(/(19|20)\d{2}/);if(yy)rec.year=+yy[0]}
  if(D.list.some(x=>x.title===rec.title&&(x.end||x.start||x.year)===(rec.end||rec.start||rec.year))){dup++;continue}
  D.list.push(rec);add++}
 save();IMP=null;$('#iMap').innerHTML=`<p class="lt-msg ok">${add}개를 넣었어요.`+(dup?` 이미 있던 ${dup}개는 건너뛰었어요.`:'')+' 분류는 연수 이름으로 골라 두었으니 아래 목록에서 확인해 주세요.</p>';
 $('#iPaste').value='';render()}
$('#iRead').addEventListener('click',()=>{const t=$('#iPaste').value;if(!t.trim()){$('#iMap').innerHTML='<p class="lt-msg bad">붙여 넣은 내용이 없어요.</p>';return}showImport(parseText(t))});
$('#iFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#iName').textContent=f.name;
 try{if(/\.(csv|tsv|txt)$/i.test(f.name)){let t=await f.text();if(t.includes('\uFFFD')){const b=await f.arrayBuffer();try{t=new TextDecoder('euc-kr').decode(b)}catch(_){}}showImport(parseText(t),f.name)}
  else{await loadXLSX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const ws=wb.Sheets[wb.SheetNames[0]];showImport(XLSX.utils.sheet_to_json(ws,{header:1,raw:false,defval:''}),f.name)}}
 catch(err){$('#iMap').innerHTML=`<p class="lt-msg bad">${esc(err.message||'파일을 읽지 못했어요.')}</p>`}});

/* 보관 */
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
const today=()=>new Date().toISOString().slice(0,10);
$('#xJson').addEventListener('click',()=>{dl(`연수이력_${today()}.json`,JSON.stringify({app:'hj-training',v:1,at:new Date().toISOString(),data:D},null,1),'application/json');$('#xMsg').textContent='파일로 내보냈어요. 구글 드라이브 같은 곳에 보관해 두세요.'});
$('#xLoad').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const j=JSON.parse(await f.text());const d=j&&j.app==='hj-training'?j.data:null;if(!d||!Array.isArray(d.list))throw 0;
  if(D.list.length&&!confirm(`지금 이 기기의 연수 ${D.list.length}개를 파일의 연수 ${d.list.length}개로 바꿀까요?`))return;
  localStorage.setItem(KEY,JSON.stringify(d));load();render();$('#xMsg').textContent=`불러왔어요: 연수 ${D.list.length}개.`}
 catch(_){$('#xMsg').textContent='이 계산기에서 내보낸 파일이 아니에요.'}});
$('#xCsv').addEventListener('click',()=>{const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 const rows=[['연도','연수 이름','연수 기관','이수 시간','학점','방식','시작한 날','마친 날','분류','메모']].concat(D.list.slice().sort((a,b)=>recDate(a).localeCompare(recDate(b))).map(r=>[recYear(r)||'',r.title,r.org,r.hours,r.credits,r.way,r.start,r.end,(r.cats||[]).map(catName).join(', '),r.memo]));
 dl(`연수이력_${today()}.csv`,'\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n'),'text/csv')});

/* 목표 기준 고치기 */
let RE=null;
function renderRuleSel(keep){const gs=goals();const cur=keep&&gs.some(g=>g.id===keep)?keep:(RE&&gs.some(g=>g.id===RE.id)?RE.id:D.pick);
 $('#rSel').innerHTML=gs.map(g=>`<option value="${esc(g.id)}"${g.id===cur?' selected':''}>${esc(g.name)}</option>`).join('');
 const g=goalById(cur);RE=g?clone(g):null;renderEditor()}
$('#rSel').addEventListener('change',e=>{RE=clone(goalById(e.target.value));renderEditor()});
function ruleHtml(ru,i){const area=RE.areas&&RE.areas.length;
 return`<div class="tr-rule" data-ri="${i}"><div class="tr-rhd"><span>${i+1}. ${esc(ru.name||'새 기준')}</span><span class="tr-ib"><button type="button" data-rup="${i}">위로</button><button type="button" class="del" data-rdel="${i}">빼기</button></span></div><div class="tr-grid">
<label class="tr-f w3"><span>기준 이름</span><input class="lt-in" data-k="name" value="${esc(ru.name)}"></label>
<label class="tr-f"><span>종류</span><select class="lt-in" data-k="kind"><option value="req"${ru.kind==='req'?' selected':''}>자격(충족/부족)</option><option value="pts"${ru.kind==='pts'?' selected':''}>점수</option></select></label>
<label class="tr-f"><span>필요 시간</span><input class="lt-in" type="number" min="0" step="0.5" data-k="hours" value="${esc(ru.hours||0)}"></label>
<label class="tr-f"><span>세는 법</span><select class="lt-in" data-k="mode"><option value="single"${ru.mode!=='sum'?' selected':''}>한 과정</option><option value="sum"${ru.mode==='sum'?' selected':''}>모두 합산</option></select></label>
<label class="tr-f"><span>점수</span><input class="lt-in" type="number" min="0" step="0.5" data-k="pts" value="${esc(ru.pts||0)}"></label>
<label class="tr-f"><span>점수 묶음</span><input class="lt-in" data-k="grp" value="${esc(ru.grp||'')}" placeholder="기본"></label>
<label class="tr-f"><span>이 날부터 이수</span><input class="lt-in" type="date" data-k="from" value="${esc(ru.from||'')}"></label>
<label class="tr-f"><span>이 날까지 이수</span><input class="lt-in" type="date" data-k="to" value="${esc(ru.to||'')}"></label>
<label class="tr-f"><span>앞 기준을 채워야</span><select class="lt-in" data-k="after"><option value="">상관없음</option>${RE.rules.map((r,j)=>j<i?`<option value="${j}"${+ru.after===j&&ru.after!==''&&ru.after!=null?' selected':''}>${j+1}. ${esc(r.name)}</option>`:'').join('')}</select></label>
${area?`<label class="tr-f"><span>영역</span><select class="lt-in" data-k="area"><option value="">모든 영역</option>${RE.areas.map(a=>`<option${ru.area===a?' selected':''}>${esc(a)}</option>`).join('')}</select></label>`:''}
<div class="tr-f w6"><span>방식 제한</span><div class="tr-chk">${['집합','원격','혼합'].map(w=>`<label><input type="checkbox" data-way="${w}"${(ru.ways||[]).includes(w)?' checked':''}>${w}만</label>`).join('')}<small class="lt-msg">하나도 고르지 않으면 모든 방식</small></div></div>
<div class="tr-f w6"><span>셀 분류</span><div class="tr-chk">${allCats().map(([id,n])=>`<label><input type="checkbox" data-cat="${esc(id)}"${ru.cats.includes(id)?' checked':''}>${esc(n)}</label>`).join('')}</div></div>
<label class="tr-f w6"><span>메모</span><input class="lt-in" data-k="note" value="${esc(ru.note||'')}"></label></div></div>`}
function renderEditor(){const el=$('#rEd');if(!RE){el.innerHTML='';return}
 const caps=RE.caps||{};
 el.innerHTML=`<div class="lt-card"><div class="tr-grid">
<label class="tr-f w2"><span>목표 이름</span><input class="lt-in" id="eName" value="${esc(RE.name)}"></label>
<label class="tr-f w2"><span>기준 출처(공고 이름·날짜)</span><input class="lt-in" id="eSrc" value="${esc(RE.src||'')}"></label>
<label class="tr-f"><span>영역 고르기(쉼표로)</span><input class="lt-in" id="eAreas" value="${esc((RE.areas||[]).join(', '))}" placeholder="예: 수학, 과학"></label>
<label class="tr-f"><span>점수 이름</span><input class="lt-in" id="eScore" value="${esc(RE.scoreName||'')}" placeholder="예: 연수 실적"></label>
<label class="tr-f"><span>최대 점수</span><input class="lt-in" type="number" min="0" id="eMax" value="${esc(RE.max||'')}"></label>
<label class="tr-f"><span>묶음 상한(예: 가산=3)</span><input class="lt-in" id="eCaps" value="${esc(Object.entries(caps).map(([k,v])=>k+'='+v).join(', '))}"></label>
<label class="tr-f w2" style="grid-column:1/-1"><span>메모</span><input class="lt-in" id="eNote" value="${esc(RE.note||'')}"></label></div>
<div id="eRules">${RE.rules.map(ruleHtml).join('')}</div>
<div class="lt-row tr-act"><button class="lt-btn" type="button" id="eAdd">기준 더하기</button></div>
<div class="lt-row tr-act"><button class="lt-btn go" type="button" id="eSave">이 목표 저장</button>${RE.base&&D.goals[RE.id]?'<button class="lt-btn" type="button" id="eReset">처음 기준으로 되돌리기</button>':''}<button class="lt-btn" type="button" id="eDel">이 목표 지우기</button><span class="lt-msg" id="eMsg"></span></div></div>`;
 $('#eAdd').onclick=()=>{collect();RE.rules.push({kind:'pts',name:'',cats:[],hours:0,mode:'single',pts:1,grp:''});renderEditor()};
 $('#eSave').onclick=()=>{collect();if(!RE.name.trim()){$('#eMsg').textContent='목표 이름을 적어 주세요.';return}
  const o=clone(RE);delete o.base;delete o.id;D.goals[RE.id]=o;D.del=D.del.filter(x=>x!==RE.id);save();renderRuleSel(RE.id);render();$('#eMsg').textContent='저장했어요.'};
 if($('#eReset'))$('#eReset').onclick=()=>{if(!confirm('처음 기준(공고 내용)으로 되돌릴까요?'))return;delete D.goals[RE.id];save();renderRuleSel(RE.id);render()};
 $('#eDel').onclick=()=>{if(!confirm(`'${RE.name}' 목표를 지울까요?`))return;delete D.goals[RE.id];if(RE.base)D.del.push(RE.id);save();RE=null;renderRuleSel();render()};
 el.querySelectorAll('[data-rdel]').forEach(b=>b.onclick=()=>{collect();RE.rules.splice(+b.dataset.rdel,1);fixAfter();renderEditor()});
 el.querySelectorAll('[data-rup]').forEach(b=>b.onclick=()=>{collect();const i=+b.dataset.rup;if(i>0){[RE.rules[i-1],RE.rules[i]]=[RE.rules[i],RE.rules[i-1]];fixAfter()}renderEditor()})}
function fixAfter(){RE.rules.forEach((r,i)=>{if(r.after!=null&&r.after!==''&&+r.after>=i)delete r.after})}
function collect(){if(!RE)return;RE.name=$('#eName').value.trim();RE.src=$('#eSrc').value.trim();RE.note=$('#eNote').value.trim();RE.scoreName=$('#eScore').value.trim();
 RE.areas=$('#eAreas').value.split(/[,，]/).map(s=>s.trim()).filter(Boolean);RE.max=$('#eMax').value?+$('#eMax').value:'';
 RE.caps={};$('#eCaps').value.split(/[,，]/).forEach(p=>{const m=p.split('=');if(m.length===2&&m[0].trim())RE.caps[m[0].trim()]=+m[1]});
 RE.rules=$$('#eRules .tr-rule').map(el=>{const g=k=>el.querySelector(`[data-k="${k}"]`);const r={kind:g('kind').value,name:g('name').value.trim()||'이름 없는 기준',hours:num(g('hours').value),mode:g('mode').value,pts:num(g('pts').value),grp:g('grp').value.trim(),note:g('note').value.trim(),
  cats:[...el.querySelectorAll('[data-cat]:checked')].map(i=>i.dataset.cat),ways:[...el.querySelectorAll('[data-way]:checked')].map(i=>i.dataset.way)};
  if(g('from').value)r.from=g('from').value;if(g('to').value)r.to=g('to').value;if(g('after').value!=='')r.after=+g('after').value;if(g('area')&&g('area').value)r.area=g('area').value;if(!r.ways.length)delete r.ways;return r})}
$('#rNew').addEventListener('click',()=>{RE={id:'g'+uid(),name:'새 목표',src:'',areas:[],caps:{},rules:[{kind:'req',name:'',cats:[],hours:0,mode:'single'}]};
 $('#rSel').insertAdjacentHTML('beforeend','<option selected>새 목표(저장 전)</option>');renderEditor()});
$('#rCopy').addEventListener('click',()=>{if(!RE)return;collect();RE=Object.assign(clone(RE),{id:'g'+uid(),name:RE.name+' (복사)'});delete RE.base;
 $('#rSel').insertAdjacentHTML('beforeend',`<option selected>${esc(RE.name)}(저장 전)</option>`);renderEditor()});
function renderCats(){$('#cList').innerHTML=D.cats.length?'<ul class="tr-cl">'+D.cats.map(c=>`<li><span>${esc(c.name)}</span><span class="tr-ib"><button type="button" class="del" data-cdel="${esc(c.id)}">지우기</button></span></li>`).join('')+'</ul>':''}
$('#cAdd').addEventListener('click',()=>{const n=$('#cNew').value.trim();if(!n)return;if(allCats().some(c=>c[1]===n)){$('#cNew').value='';return}
 if(RE)collect();D.cats.push({id:'u'+uid(),name:n});$('#cNew').value='';save();render();renderEditor()});
$('#cList').addEventListener('click',e=>{const b=e.target.closest('[data-cdel]');if(!b)return;const c=D.cats.find(x=>x.id===b.dataset.cdel);
 if(c&&confirm(`'${c.name}' 분류를 지울까요? 연수에 붙은 이 분류도 함께 빠져요.`)){if(RE)collect();D.cats=D.cats.filter(x=>x.id!==c.id);D.list.forEach(r=>r.cats=(r.cats||[]).filter(x=>x!==c.id));save();render();renderEditor()}});

function render(){renderGoal();renderList();renderCats()}
load();resetForm();render();renderRuleSel();
const h=location.hash.slice(1);if(['goal','list','rule'].includes(h))tab(h);
window.addEventListener('storage',e=>{if(e.key===KEY){load();render()}});
})();
