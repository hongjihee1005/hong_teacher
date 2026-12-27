(function(){
'use strict';
/* 연수 이력 계산기 — 기록은 이 기기 localStorage(KEY)에만. 서버로 보내지 않음. */
const KEY='hj-training-v1';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{const n=parseFloat(String(v==null?'':v).replace(/[^\d.]/g,''));return isFinite(n)?n:0};
const fmtH=h=>(Math.round(h*10)/10).toLocaleString('ko-KR');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* 기본 분류(선생님이 '분류 더하기'로 늘림) — 영재 관련 낱말은 부산 초등영재교육원 강사 모집 계획에 나오는 이름 그대로 */
const CATS=[
 ['g1','영재 기초과정'],['g2','영재 심화과정'],['g3','영재 전문과정'],
 ['gc','영재상담'],['gs','영재선발'],['gl','영재리더십'],['gk','영재코디네이터'],['gn','국가영재교육프로그램기준 전문연수'],['gy','역량중심영재교육'],
 ['sx','과학실험·과학안전'],['sf','안전 관련'],['st','융합(STEAM)'],['ai','인공지능(AI)'],['bl','블렌디드'],
 ['ma','수학 교과'],['sc','과학 교과'],['dg','정보·디지털'],['sv','학교폭력 예방·생활지도']];
/* 연수 이름으로 분류 제안(확인은 선생님이) */
const GUESS=[
 ['gn',/국가\s*영재교육\s*(프로그램)?\s*기준/],['gy',/역량\s*중심\s*영재/],
 ['gc',/영재.*상담|영재상담/],['gs',/영재.*선발/],['gl',/영재.*리더십/],['gk',/코디네이터/],
 ['g1',/영재.*기초|기초.*영재|영재교육의\s*기초|재능\s*계발\s*영재|잠재력을?\s*깨우|AI\s*시대를\s*이끄는\s*창의.*영재|미래를\s*그리는\s*영재|수학\s*영재교육의\s*이론/],
 ['g2',/영재.*심화/],['g3',/영재.*전문과정|영재.*전문\s*연수(?!.*기준)/],
 ['sx',/과학.*(실험|안전)|실험.*안전/],['sf',/안전/],
 ['st',/STEAM|스팀|융합/i],['ai',/인공지능|(^|[^A-Za-z])AI([^A-Za-z]|$)|에이아이/],['bl',/블렌디드/],['ma',/수학/],['sc',/과학/],['dg',/정보|디지털|에듀테크|코딩|소프트웨어/],['sv',/학교\s*폭력|생활\s*지도|생활교육|인성/]];
function guess(title){const t=String(title||'');const o=[];for(const[c,re]of GUESS)if(re.test(t)&&!o.includes(c))o.push(c);
 if(o.includes('g3')&&o.includes('gn'))o.splice(o.indexOf('g3'),1);return o}
const guessWay=t=>/원격|온라인|사이버/.test(t)?'원격':/혼합|블렌디드/.test(t)?'혼합':/집합|대면|오프라인/.test(t)?'집합':'';

/* 목표는 미리 넣지 않음(2026-12-22 선생님: '목표 부분은 내가 입력하고, 공문을 추가하도록') — 선생님이 '목표 만들기·고치기'에서 만들고 근거 공문을 붙임 */

/* 저장 */
let D;
function load(){try{D=JSON.parse(localStorage.getItem(KEY)||'')}catch(e){D=null}
 if(!D||typeof D!=='object')D={};D.list=Array.isArray(D.list)?D.list:[];D.goals=D.goals&&typeof D.goals==='object'?D.goals:{};
 D.cats=Array.isArray(D.cats)?D.cats:[];D.pick=D.pick||'';D.area=D.area||{};D.del=Array.isArray(D.del)?D.del:[]}
function save(){D.at=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){alert('이 기기에 저장하지 못했어요. 파일로 내보내기를 해 두세요.')}}
const allCats=()=>CATS.concat(D.cats.map(c=>[c.id,c.name]));
const catName=id=>(allCats().find(c=>c[0]===id)||[id,'(지운 분류)'])[1];
const clone=o=>JSON.parse(JSON.stringify(o));
function goals(){return Object.keys(D.goals).map(id=>Object.assign(clone(D.goals[id]),{id}))}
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
 $('.tr-pick').hidden=!g;
 if(!g){out.innerHTML='<div class="lt-card"><h2>아직 목표가 없어요</h2><p>지원하려는 일(예: 영재교육원 강사)의 공문을 보며 목표를 만들어 주세요. 목표마다 근거 공문을 붙이고, 필요한 연수 시간·기간·점수를 적으면 여기에서 무엇을 더 받아야 하는지 보여 드려요.</p><div class="lt-row tr-act"><button class="lt-btn go" type="button" id="gMake">목표 만들기</button></div></div>';
  $('#gMake').onclick=()=>{tab('rule');newGoal()};$('#gSrc').innerHTML='';$('#gArea').innerHTML='';return}
 $('#gSrc').innerHTML=g.docs&&g.docs.length?'<span class="tr-dh">근거 공문</span>'+docsHtml(g,true):'<span class="tr-warn">근거 공문을 붙이지 않은 목표예요. \'목표 만들기·고치기\'에서 붙일 수 있어요.</span>';
 $$('#gSrc [data-dopen]').forEach(b=>b.onclick=()=>openDoc(g.id,b.dataset.dopen));
 $('#gArea').innerHTML=g.areas&&g.areas.length?`<span class="tr-seg" role="group" aria-label="지원 영역">${g.areas.map(a=>`<button type="button" data-area="${esc(a)}" aria-pressed="${(D.area[g.id]||g.areas[0])===a}">${esc(a)}</button>`).join('')}</span>`:'';
 if(!g.rules||!g.rules.length){out.innerHTML='<div class="lt-card"><p>이 목표에는 아직 기준이 없어요. \'목표 만들기·고치기\'에서 기준을 더해 주세요.</p></div>';return}
 const E=evalGoal(g,D.list);
 try{localStorage.setItem('hj-training-sum',JSON.stringify({id:g.id,name:g.name,ok:E.reqs.filter(x=>x.met).length,n:E.reqs.length}))}catch(e){}   // 업무 첫 화면의 고리가 읽음
 let h='<div class="tr-sum">';
 if(E.reqs.length)h+=`<div class="tr-box ${E.reqOk?'ok':'no'}"><div class="k">꼭 채울 조건</div><div class="v">${E.reqOk?'모두 충족':'아직'}</div><div class="d">${E.reqOk?'적은 조건을 연수로 모두 채웠어요':'채우지 못한 조건이 '+E.reqs.filter(x=>!x.met).length+'개 있어요'}</div></div>`;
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
/* 넣기·한꺼번에·보관 판은 단추를 누를 때만 펼침(2026-12-26) */
function pan(id,o){$$('[data-pan]').forEach(b=>{const p=$('#'+b.dataset.pan),v=b.dataset.pan===id&&(o||p.hidden);p.hidden=!v;b.setAttribute('aria-expanded',v)})}
$$('[data-pan]').forEach(b=>b.addEventListener('click',()=>{pan(b.dataset.pan);const n=$('#'+b.dataset.pan+' input:not([type=file])');if(b.dataset.pan==='pForm'&&!$('#pForm').hidden&&n)n.focus()}));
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
 pan('pForm',1);$('#pForm').scrollIntoView({behavior:'smooth',block:'start'});fm.elements.title.focus({preventScroll:true})}
function renderList(){
 $('#cnt').textContent=D.list.length?D.list.length+'개':'';
 const by={};for(const r of D.list){const y=recYear(r)||0;(by[y]=by[y]||[]).push(r)}
 const ys=Object.keys(by).map(Number).sort((a,b)=>b-a);
 if(!D.list.length){$('#yrSum').innerHTML='';$('#lst').innerHTML='<p class="lt-msg">아직 넣은 연수가 없어요. 위 단추로 하나씩 넣거나 엑셀에서 한꺼번에 넣으세요.</p>';return}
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
const b64=blob=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.readAsDataURL(blob)});
const unb64=(b,type)=>new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],{type:type||''});
$('#xJson').addEventListener('click',async()=>{const files={};
 for(const id in D.goals)for(const d of D.goals[id].docs||[])if(d.file){const v=await fget(d.file.key).catch(()=>null);if(v&&v.blob)files[d.file.key]={name:v.name||d.file.name,type:v.blob.type,text:v.text||'',data:await b64(v.blob)}}
 dl(`연수이력_${today()}.json`,JSON.stringify({app:'hj-training',v:2,at:new Date().toISOString(),data:D,files}),'application/json');
 $('#xMsg').textContent='파일로 내보냈어요(연수 이력·목표·붙인 공문 '+Object.keys(files).length+'개). 구글 드라이브 같은 곳에 보관해 두세요.'});
$('#xLoad').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const j=JSON.parse(await f.text());const d=j&&j.app==='hj-training'?j.data:null;if(!d||!Array.isArray(d.list))throw 0;
  const ng=Object.keys(d.goals||{}).length;
  if((D.list.length||Object.keys(D.goals).length)&&!confirm(`지금 이 기기의 연수 ${D.list.length}개·목표 ${Object.keys(D.goals).length}개를 파일의 연수 ${d.list.length}개·목표 ${ng}개로 바꿀까요?`))return;
  for(const k in j.files||{}){const x=j.files[k];await fput(k,{blob:unb64(x.data,x.type),text:x.text||'',name:x.name})}
  localStorage.setItem(KEY,JSON.stringify(d));load();RE=null;render();renderRuleSel();$('#xMsg').textContent=`불러왔어요: 연수 ${D.list.length}개, 목표 ${ng}개.`}
 catch(_){$('#xMsg').textContent='이 계산기에서 내보낸 파일이 아니에요.'}});
$('#xCsv').addEventListener('click',()=>{const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 const rows=[['연도','연수 이름','연수 기관','이수 시간','학점','방식','시작한 날','마친 날','분류','메모']].concat(D.list.slice().sort((a,b)=>recDate(a).localeCompare(recDate(b))).map(r=>[recYear(r)||'',r.title,r.org,r.hours,r.credits,r.way,r.start,r.end,(r.cats||[]).map(catName).join(', '),r.memo]));
 dl(`연수이력_${today()}.csv`,'\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n'),'text/csv')});

/* 근거 공문 파일 — 이 기기 IndexedDB('hj-training-files')에만. 글자는 이 기기 안에서 읽음(hwpx: JSZip, pdf: pdf.js, cdnjs) */
const FDB=()=>new Promise((ok,no)=>{const r=indexedDB.open('hj-training-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function fdo(mode,fn){const db=await FDB();return new Promise((ok,no)=>{const t=db.transaction('f',mode);const st=t.objectStore('f');let out;const q=fn(st);if(q)q.onsuccess=()=>out=q.result;t.oncomplete=()=>ok(out);t.onerror=()=>no(t.error)})}
const fput=(k,v)=>fdo('readwrite',st=>st.put(v,k)),fget=k=>fdo('readonly',st=>st.get(k)),fdel=k=>fdo('readwrite',st=>st.delete(k));
function loadScript(src,test){return test()?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('읽기 도구를 받지 못했어요(인터넷 연결 확인)'));document.head.appendChild(s)})}
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const unent=t=>t.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,'&');
async function extract(f){const n=f.name.toLowerCase();
 if(/\.hwpx$/.test(n)){await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',()=>window.JSZip);
  const z=await JSZip.loadAsync(f);const ks=Object.keys(z.files).filter(k=>/^Contents\/section\d+\.xml$/i.test(k)).sort((a,b)=>+a.match(/\d+/)[0]-+b.match(/\d+/)[0]);let o='';
  for(const k of ks){let x=await z.file(k).async('string');x=x.replace(/<hp:tab[^>]*\/>/g,' ').replace(/<\/hp:p>/g,'\n').replace(/<[^>]+>/g,'');o+=unent(x)+'\n'}
  return o.replace(/\n{3,}/g,'\n\n').trim()}
 if(/\.pdf$/.test(n)){await loadScript(PDFJS+'pdf.min.js',()=>window.pdfjsLib);pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer())}).promise;let o='';
  for(let i=1;i<=pdf.numPages;i++){const c=await(await pdf.getPage(i)).getTextContent();o+=c.items.map(t=>t.str+(t.hasEOL?'\n':'')).join('')+'\n\n'}return o.trim()}
 if(/\.(txt|md|csv)$/.test(n))return(await f.text()).trim();
 return''}
const kb=b=>b>1048576?(b/1048576).toFixed(1)+'MB':Math.max(1,Math.round(b/1024))+'KB';
function docLine(d){return[d.org,d.no,d.date?kd(d.date):''].filter(Boolean).map(esc).join(' · ')}
function docsHtml(g,withBtn){if(!g.docs||!g.docs.length)return'';
 return'<ul class="tr-docs">'+g.docs.map(d=>`<li><div><b>${esc(d.title||'제목 없는 공문')}</b>${docLine(d)?`<small>${docLine(d)}</small>`:''}${d.memo?`<small>${esc(d.memo)}</small>`:''}</div>${withBtn&&d.file?`<span class="tr-ib"><button type="button" data-dopen="${esc(d.id)}">파일 열기</button></span>`:''}</li>`).join('')+'</ul>'}
async function openDoc(gid,did){const g=goalById(gid)||RE;const d=g&&(g.docs||[]).find(x=>x.id===did);if(!d||!d.file)return;
 const v=await fget(d.file.key);if(!v||!v.blob){alert('이 기기에 파일이 없어요. 다른 기기에서 넣었다면 그 기기에서 파일로 내보낸 뒤 불러오세요.');return}
 const u=URL.createObjectURL(v.blob);const a=document.createElement('a');a.href=u;
 if(/pdf/.test(v.blob.type||'')||/\.pdf$/i.test(d.file.name))a.target='_blank';else a.download=d.file.name;
 document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},60000)}

/* 목표 만들기·고치기 */
let RE=null,DOCTXT={};
function renderRuleSel(keep){const gs=goals();const cur=keep&&gs.some(g=>g.id===keep)?keep:(RE&&gs.some(g=>g.id===RE.id)?RE.id:(gs.some(g=>g.id===D.pick)?D.pick:(gs[0]||{}).id));
 $('#rSel').innerHTML=gs.length?gs.map(g=>`<option value="${esc(g.id)}"${g.id===cur?' selected':''}>${esc(g.name)}</option>`).join(''):'<option value="">아직 만든 목표가 없어요</option>';
 $('#rSel').disabled=!gs.length;$('#rCopy').hidden=!gs.length;
 const g=goalById(cur);RE=g?clone(g):null;renderEditor()}
$('#rSel').addEventListener('change',e=>{RE=clone(goalById(e.target.value));renderEditor()});
const newRule=()=>({kind:'req',name:'',cats:[],hours:0,mode:'single',pts:0,grp:''});
function newGoal(){RE={id:'g'+uid(),name:'',areas:[],caps:{},docs:[],rules:[newRule()],isNew:1};
 if(!goals().length)$('#rSel').innerHTML='';$('#rSel').disabled=false;$('#rSel').insertAdjacentHTML('beforeend','<option selected>새 목표(저장 전)</option>');renderEditor();setTimeout(()=>{const n=$('#eName');if(n)n.focus()},50)}
function ruleHtml(ru,i){const area=RE.areas&&RE.areas.length;const adv=ru.from||ru.to||(ru.ways&&ru.ways.length)||(ru.after!=null&&ru.after!=='')||ru.area||ru.grp;
 return`<div class="tr-rule" data-ri="${i}"><div class="tr-rhd"><span>기준 ${i+1}</span><span class="tr-ib"><button type="button" data-rup="${i}"${i?'':' disabled'}>위로</button><button type="button" class="del" data-rdel="${i}">빼기</button></span></div><div class="tr-grid">
<label class="tr-f w3"><span>기준 이름</span><input class="lt-in" data-k="name" value="${esc(ru.name)}" placeholder="예: 영재교육 연수 60시간 이상"></label>
<label class="tr-f"><span>종류</span><select class="lt-in" data-k="kind"><option value="req"${ru.kind==='req'?' selected':''}>꼭 채울 조건</option><option value="pts"${ru.kind==='pts'?' selected':''}>점수 항목</option></select></label>
<label class="tr-f"><span>필요 시간</span><input class="lt-in" type="number" min="0" step="0.5" data-k="hours" value="${esc(ru.hours||0)}"></label>
<label class="tr-f"><span>세는 법</span><select class="lt-in" data-k="mode"><option value="single"${ru.mode!=='sum'?' selected':''}>한 과정으로</option><option value="sum"${ru.mode==='sum'?' selected':''}>모두 합쳐서</option></select></label>
<div class="tr-f w6"><span>셀 연수 분류 <small>이 분류가 붙은 연수만 셉니다</small></span><div class="tr-chk">${allCats().map(([id,n])=>`<label><input type="checkbox" data-cat="${esc(id)}"${ru.cats.includes(id)?' checked':''}>${esc(n)}</label>`).join('')}</div></div>
<label class="tr-f s tr-pts"${ru.kind==='pts'?'':' hidden'}><span>점수</span><input class="lt-in" type="number" min="0" step="0.5" data-k="pts" value="${esc(ru.pts||0)}"></label>
<details class="tr-adv w6"${adv?' open':''}><summary>조건 더 걸기 <small>기간·방식·앞 기준·점수 묶음·영역</small></summary><div class="tr-grid">
<label class="tr-f"><span>이 날부터 이수</span><input class="lt-in" type="date" data-k="from" value="${esc(ru.from||'')}"></label>
<label class="tr-f"><span>이 날까지 이수</span><input class="lt-in" type="date" data-k="to" value="${esc(ru.to||'')}"></label>
<label class="tr-f"><span>앞 기준을 채워야 인정</span><select class="lt-in" data-k="after"><option value="">상관없음</option>${RE.rules.map((r,j)=>j<i?`<option value="${j}"${ru.after!=null&&ru.after!==''&&+ru.after===j?' selected':''}>기준 ${j+1}${r.name?'. '+esc(r.name):''}</option>`:'').join('')}</select></label>
<label class="tr-f"><span>점수 묶음</span><input class="lt-in" data-k="grp" value="${esc(ru.grp||'')}" placeholder="예: 기본, 가산"></label>
${area?`<label class="tr-f"><span>영역</span><select class="lt-in" data-k="area"><option value="">모든 영역</option>${RE.areas.map(a=>`<option${ru.area===a?' selected':''}>${esc(a)}</option>`).join('')}</select></label>`:''}
<div class="tr-f w6"><span>인정하는 방식</span><div class="tr-chk">${['집합','원격','혼합'].map(w=>`<label><input type="checkbox" data-way="${w}"${(ru.ways||[]).includes(w)?' checked':''}>${w}</label>`).join('')}<small class="lt-msg">하나도 고르지 않으면 모든 방식을 인정해요</small></div></div>
</div></details>
<label class="tr-f w6"><span>메모 <small>공문의 문구를 옮겨 두면 나중에 확인하기 좋아요</small></span><input class="lt-in" data-k="note" value="${esc(ru.note||'')}"></label></div></div>`}
function docEdHtml(d,i){return`<li class="tr-doc" data-di="${i}"><div class="tr-grid">
<label class="tr-f w2"><span>공문 제목</span><input class="lt-in" data-dk="title" value="${esc(d.title||'')}" placeholder="예: 2028학년도 초등영재교육원 강사 모집 계획"></label>
<label class="tr-f"><span>보낸 기관</span><input class="lt-in" data-dk="org" value="${esc(d.org||'')}"></label>
<label class="tr-f"><span>문서 번호</span><input class="lt-in" data-dk="no" value="${esc(d.no||'')}" placeholder="예: 어린이창의교육관-1234"></label>
<label class="tr-f"><span>날짜</span><input class="lt-in" type="date" data-dk="date" value="${esc(d.date||'')}"></label>
<label class="tr-f w3"><span>메모</span><input class="lt-in" data-dk="memo" value="${esc(d.memo||'')}" placeholder="예: 9. 선정 기준 1. 연수 실적 참고"></label></div>
<div class="lt-row tr-act">${d.file?`<span class="tr-fn">📎 ${esc(d.file.name)} <small>${kb(d.file.size)}</small></span><button class="lt-btn" type="button" data-dopen="${esc(d.id)}">파일 열기</button><button class="lt-btn" type="button" data-dtxt="${esc(d.id)}">공문 내용 보기</button>`:`<label class="lt-btn tr-file">공문 파일 붙이기<input type="file" data-dfile="${i}" accept=".hwpx,.hwp,.pdf,.txt,.jpg,.jpeg,.png"></label><small class="lt-msg">hwpx·pdf는 내용도 읽어 보여 줘요</small>`}<button class="lt-btn del" type="button" data-ddel="${i}">이 공문 빼기</button></div>
<div class="tr-txt" data-tbox="${esc(d.id)}" hidden></div></li>`}
function renderEditor(){const el=$('#rEd');
 if(!RE){el.innerHTML=`<div class="lt-card"><p>아직 만든 목표가 없어요. 받은 공문을 보며 목표와 기준을 적어 보세요.</p><div class="lt-row tr-act"><button class="lt-btn go" type="button" id="eFirst">목표 만들기</button></div></div>`;$('#eFirst').onclick=newGoal;return}
 const caps=RE.caps||{};RE.docs=RE.docs||[];
 el.innerHTML=`<div class="lt-card"><h2>${RE.isNew?'새 목표':'목표 고치기'}</h2><div class="tr-grid">
<label class="tr-f w2"><span>목표 이름</span><input class="lt-in" id="eName" value="${esc(RE.name)}" placeholder="예: 2028 초등영재교육원 강사 지원"></label>
<label class="tr-f w2"><span>메모</span><input class="lt-in" id="eNote" value="${esc(RE.note||'')}" placeholder="예: 접수 2027. 12. 초"></label></div>
<details class="tr-adv"${(RE.areas&&RE.areas.length)||RE.max||Object.keys(caps).length||RE.scoreName?' open':''}><summary>점수 계산 설정 <small>영역 고르기·점수 이름·최대 점수·묶음 상한</small></summary><div class="tr-grid">
<label class="tr-f"><span>영역 고르기(쉼표로)</span><input class="lt-in" id="eAreas" value="${esc((RE.areas||[]).join(', '))}" placeholder="예: 수학, 과학"></label>
<label class="tr-f"><span>점수 이름</span><input class="lt-in" id="eScore" value="${esc(RE.scoreName||'')}" placeholder="예: 연수 실적"></label>
<label class="tr-f"><span>최대 점수</span><input class="lt-in" type="number" min="0" id="eMax" value="${esc(RE.max||'')}"></label>
<label class="tr-f"><span>묶음 상한(예: 가산=3)</span><input class="lt-in" id="eCaps" value="${esc(Object.entries(caps).map(([k,v])=>k+'='+v).join(', '))}"></label></div></details></div>
<div class="lt-card"><h2>근거 공문</h2><p class="lt-msg">이 목표의 기준이 나온 공문을 붙여 두세요. 파일은 이 기기에만 보관되고, '공문 내용 보기'로 글을 보며 아래 기준을 적을 수 있어요.</p>
<ul class="tr-dl">${RE.docs.map(docEdHtml).join('')}</ul><div class="lt-row tr-act"><button class="lt-btn" type="button" id="eDoc">공문 추가</button></div></div>
<div class="lt-card"><h2>기준</h2><p class="lt-msg">공문에 나온 조건을 하나씩 적어요. '꼭 채울 조건'은 충족/부족으로, '점수 항목'은 점수로 셉니다.</p>
<div id="eRules">${RE.rules.map(ruleHtml).join('')}</div>
<div class="lt-row tr-act"><button class="lt-btn" type="button" id="eAdd">기준 더하기</button></div>
<div class="lt-row tr-act tr-save"><button class="lt-btn go" type="button" id="eSave">이 목표 저장</button>${RE.isNew?'<button class="lt-btn" type="button" id="eCancel">만들기 그만두기</button>':'<button class="lt-btn del" type="button" id="eDel">이 목표 지우기</button>'}<span class="lt-msg" id="eMsg"></span></div></div>`;
 $('#eAdd').onclick=()=>{collect();RE.rules.push(newRule());renderEditor()};
 $('#eDoc').onclick=()=>{collect();RE.docs.push({id:'d'+uid()});renderEditor()};
 $('#eSave').onclick=()=>{collect();if(!RE.name){$('#eMsg').textContent='목표 이름을 적어 주세요.';$('#eName').focus();return}
  RE.rules.forEach((r,i)=>{if(!r.name)r.name='기준 '+(i+1)});const o=clone(RE);delete o.id;delete o.isNew;D.goals[RE.id]=o;D.pick=RE.id;save();delete RE.isNew;renderRuleSel(RE.id);render();$('#eMsg').textContent='저장했어요. \'목표별 확인\'에서 결과를 볼 수 있어요.'};
 if($('#eCancel'))$('#eCancel').onclick=async()=>{for(const d of RE.docs)if(d.file)await fdel(d.file.key).catch(()=>{});RE=null;renderRuleSel()};
 if($('#eDel'))$('#eDel').onclick=async()=>{if(!confirm(`'${RE.name}' 목표와 붙인 공문 파일을 지울까요?`))return;for(const d of RE.docs||[])if(d.file)await fdel(d.file.key).catch(()=>{});delete D.goals[RE.id];save();RE=null;renderRuleSel();render()};
 el.querySelectorAll('[data-rdel]').forEach(b=>b.onclick=()=>{collect();RE.rules.splice(+b.dataset.rdel,1);fixAfter();renderEditor()});
 el.querySelectorAll('[data-rup]').forEach(b=>b.onclick=()=>{collect();const i=+b.dataset.rup;if(i>0){[RE.rules[i-1],RE.rules[i]]=[RE.rules[i],RE.rules[i-1]];fixAfter()}renderEditor()});
 el.querySelectorAll('[data-k="kind"]').forEach(s=>s.onchange=()=>{s.closest('.tr-rule').querySelector('.tr-pts').hidden=s.value!=='pts'});
 el.querySelectorAll('[data-ddel]').forEach(b=>b.onclick=async()=>{collect();const d=RE.docs[+b.dataset.ddel];if(d&&(d.title||d.file)&&!confirm('이 공문을 뺄까요?'))return;if(d&&d.file)await fdel(d.file.key).catch(()=>{});RE.docs.splice(+b.dataset.ddel,1);renderEditor()});
 el.querySelectorAll('[data-dopen]').forEach(b=>b.onclick=()=>openDoc(RE.id,b.dataset.dopen));
 el.querySelectorAll('[data-dtxt]').forEach(b=>b.onclick=()=>showText(b.dataset.dtxt,b));
 el.querySelectorAll('[data-dfile]').forEach(inp=>inp.onchange=async()=>{const f=inp.files[0];if(!f)return;collect();const d=RE.docs[+inp.dataset.dfile];
  if(f.size>20*1048576){alert('20MB보다 큰 파일은 붙일 수 없어요.');return}
  const msg=$('#eMsg');msg.textContent='공문을 읽는 중이에요…';let text='';
  try{text=await extract(f)}catch(e){text=''}
  try{const key='f'+uid();await fput(key,{blob:f,text,name:f.name});d.file={key,name:f.name,size:f.size,type:f.type};
   if(!d.title)d.title=f.name.replace(/\.[^.]+$/,'').replace(/^\(.*?\)\s*/,'').trim();
   msg.textContent=text?'공문을 붙였어요. \'공문 내용 보기\'로 글을 볼 수 있어요. 저장을 눌러야 목표에 남아요.':'공문을 붙였어요(이 파일은 글을 읽지 못해 파일로만 보관해요). 저장을 눌러야 목표에 남아요.'}
  catch(e){msg.textContent='이 기기에 파일을 보관하지 못했어요. 브라우저 저장 공간을 확인해 주세요.'}
  renderEditor();$('#eMsg').textContent=msg.textContent})}
async function showText(did,btn){const box=document.querySelector(`[data-tbox="${CSS.escape(did)}"]`);if(!box)return;
 if(!box.hidden){box.hidden=true;btn.textContent='공문 내용 보기';return}
 const d=RE.docs.find(x=>x.id===did);const v=d&&d.file?await fget(d.file.key):null;const t=v&&v.text||'';
 box.hidden=false;btn.textContent='공문 내용 닫기';
 if(!t){box.innerHTML='<p class="lt-msg">이 파일은 글을 읽지 못했어요(hwp·그림 파일 등). \'파일 열기\'로 보며 기준을 적어 주세요.</p>';return}
 box.innerHTML=`<div class="lt-row"><input class="lt-in tr-find" placeholder="찾을 낱말(예: 연수, 시간, 점)" value="연수"><span class="lt-msg tr-fc"></span></div><pre class="tr-pre"></pre>`;
 const pre=box.querySelector('pre'),fi=box.querySelector('.tr-find'),fc=box.querySelector('.tr-fc');
 const draw=()=>{const q=fi.value.trim();if(!q){pre.textContent=t;fc.textContent='';return}
  const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g');let n=0;pre.innerHTML=esc(t).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),m=>{n++;return`<mark>${m}</mark>`});
  fc.textContent=n?`'${q}' ${n}곳`:`'${q}'이(가) 없어요`;const m=pre.querySelector('mark');if(m)pre.scrollTop=m.offsetTop-pre.offsetTop-40};
 fi.oninput=draw;draw()}
function fixAfter(){RE.rules.forEach((r,i)=>{if(r.after!=null&&r.after!==''&&+r.after>=i)delete r.after})}
function collect(){if(!RE||!$('#eName'))return;RE.name=$('#eName').value.trim();RE.note=$('#eNote').value.trim();RE.scoreName=$('#eScore').value.trim();
 RE.areas=$('#eAreas').value.split(/[,，]/).map(s=>s.trim()).filter(Boolean);RE.max=$('#eMax').value?+$('#eMax').value:'';
 RE.caps={};$('#eCaps').value.split(/[,，]/).forEach(p=>{const m=p.split('=');if(m.length===2&&m[0].trim())RE.caps[m[0].trim()]=+m[1]});
 RE.docs=$$('#rEd .tr-doc').map(el=>{const d=RE.docs[+el.dataset.di]||{id:'d'+uid()};for(const k of['title','org','no','date','memo'])d[k]=el.querySelector(`[data-dk="${k}"]`).value.trim();return d});
 RE.rules=$$('#eRules .tr-rule').map((el,i)=>{const g=k=>el.querySelector(`[data-k="${k}"]`);const r={kind:g('kind').value,name:g('name').value.trim(),hours:num(g('hours').value),mode:g('mode').value,pts:g('kind').value==='pts'?num(g('pts').value):0,grp:g('grp').value.trim(),note:g('note').value.trim(),
  cats:[...el.querySelectorAll('[data-cat]:checked')].map(x=>x.dataset.cat),ways:[...el.querySelectorAll('[data-way]:checked')].map(x=>x.dataset.way)};
  if(g('from').value)r.from=g('from').value;if(g('to').value)r.to=g('to').value;if(g('after').value!=='')r.after=+g('after').value;if(g('area')&&g('area').value)r.area=g('area').value;if(!r.ways.length)delete r.ways;return r})}
$('#rNew').addEventListener('click',newGoal);
$('#rCopy').addEventListener('click',async()=>{if(!RE)return;collect();const c=clone(RE);c.id='g'+uid();c.name=(RE.name||'목표')+' (복사)';c.isNew=1;
 for(const d of c.docs||[]){d.id='d'+uid();if(d.file){const v=await fget(d.file.key).catch(()=>null);if(v){const k='f'+uid();await fput(k,v);d.file=Object.assign({},d.file,{key:k})}else delete d.file}}
 RE=c;$('#rSel').insertAdjacentHTML('beforeend',`<option selected>${esc(c.name)}(저장 전)</option>`);renderEditor()});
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
