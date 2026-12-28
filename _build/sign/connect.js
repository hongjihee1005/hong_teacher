/* 서명 받기 › 만들기 전에 양식 연결 (2026-12-09 선생님 요청)
   '서명을 받아야 하는 파일이나 시트를 먼저 연결 → 어디에, 몇 개의 서명이 필요한지 저절로 찾기 → 맞는지 선생님 확인'
   · 양식 파일(HWPX·PDF·XLSX)은 이 기기 안에서만 읽고, 서명 받기마다 이 기기의 IndexedDB(hj-sign-tpl)에 둠 — 다른 기기에서는 다시 고름
   · 구글 시트는 선생님 Apps Script(Code.gs 버전 2)가 읽고(peek) 서명을 넣음(tosheet) — 시트를 공유하지 않아도 됨
   · 학생 명단은 서명 받기마다 이 기기의 localStorage(hj-sign-r:<id>)에만 — 서명하는 화면에는 나오지 않음
   window.SGC = {init(api), roster(id), rosterMap(text), tplFile(id), ...} */
(function(){
const T=()=>window.SGD._t;
const nz=s=>(s||'').replace(/\s+/g,'');
/* ── 이 기기에 양식 파일 두기(IndexedDB) ── */
function idb(){return new Promise((ok,no)=>{const q=indexedDB.open('hj-sign-tpl',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}
async function tput(id,v){const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('f','readwrite');t.objectStore('f').put(v,id);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function tget(id){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('f').objectStore('f').get(id);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)})}catch(e){return null}}
async function tdel(id){try{const d=await idb();d.transaction('f','readwrite').objectStore('f').delete(id)}catch(e){}}
/* ── 학생 명단 ── */
const RK=id=>'hj-sign-r:'+id;
function rosterText(id){try{return localStorage.getItem(RK(id))||''}catch(e){return''}}
function rosterSave(id,t){try{t?localStorage.setItem(RK(id),t):localStorage.removeItem(RK(id))}catch(e){}}
function rosterMap(t){const o={};String(t||'').split('\n').forEach(l=>{const m=/^\s*(\d{1,3})\s*번?[\s.:),\t]*(.*)$/.exec(l);if(m&&m[2].trim())o[+m[1]]=m[2].trim()});return o}
const lines=L=>L.filter(x=>x.no||x.name).sort((a,b)=>(a.no||999)-(b.no||999)).map(x=>(x.no?x.no+' ':'')+(x.name||'')).join('\n');
/* 우리 반 교실(hj-class-v1): 지금 반은 DB 맨 위, 다른 반은 classes[i].data */
function classList(){let D=null;try{D=JSON.parse(localStorage.getItem('hj-class-v1')||'null')}catch(e){}if(!D)return[];
 const one=(d,name)=>{const cnt=+d.count||0;if(!cnt)return null;const nm=String(d.names||'').split('\n'),nums=[];String(d.nums||'').split(/[,\s]+/).forEach(t=>{const m=/^(\d+)(?:[-~](\d+))?$/.exec(t);if(!m)return;for(let k=+m[1];k<=(m[2]?+m[2]:+m[1])&&nums.length<60;k++)nums.push(k)});
  const L=[];for(let n=1;n<=cnt;n++){const m=/^\s*(\d{1,3})\s*번?[\s.:)]*(.*)$/.exec(nm[n-1]||'');L.push(m?{no:+m[1],name:m[2].trim()}:{no:nums[n-1]||n,name:(nm[n-1]||'').trim()})}return{name,L}};
 const out=[];const cls=Array.isArray(D.classes)?D.classes:[];
 if(!cls.length){const x=one(D,'우리 반');if(x)out.push(x)}
 else cls.forEach(c=>{const x=c.id===D.cur?one(D,c.name):c.data?one(c.data,c.name):null;if(x)out.push(x)});return out}
/* 표에서 명단 읽기: 머리 줄의 번호·이름 칸, 없으면 '숫자 칸 + 이름 칸' 줄 */
function rosterFromTables(tables){const {role,numOf,tAt}=T();const out=[];
 for(const Tb of tables){let hr=-1,pairs=[];
  for(let r=0;r<Math.min(Tb.rows,15)&&hr<0;r++){const row=Tb.cells.filter(x=>x.r===r).sort((a,b)=>a.c-b.c);const rl=row.map(x=>role(x.text));
   if(rl.includes('name')){hr=r+Math.max(...row.map(x=>x.rs))-1;let lastNo=null;row.forEach((x,k)=>{if(rl[k]==='no')lastNo=x.c;if(rl[k]==='name'){pairs.push({no:lastNo,name:x.c});lastNo=null}})}}
  if(hr>=0){for(let r=hr+1;r<Tb.rows;r++)pairs.forEach(p=>{const nc=p.no!=null?tAt(Tb,r,p.no):null,na=tAt(Tb,r,p.name);if(!na||na.r!==r)return;const name=na.text.trim(),no=nc&&nc.r===r?numOf(nc.text):null;
   if(name&&name.length<=12&&!/합계|계$/.test(name))out.push({no,name})});if(out.length)return out}
  for(let r=0;r<Tb.rows;r++){const row=Tb.cells.filter(x=>x.r===r).sort((a,b)=>a.c-b.c);for(let k=0;k+1<row.length;k++){const n=numOf(row[k].text),nm=row[k+1].text.trim();if(n!=null&&/^[가-힣A-Za-z][가-힣A-Za-z ]{0,10}$/.test(nm))out.push({no:n,name:nm})}}
  if(out.length)return out}
 return out}
function rosterFromText(t){const out=[];String(t).split(/\r?\n/).forEach(l=>{const c=l.split(/[,\t;]/).map(x=>x.replace(/^"|"$/g,'').trim());
  const m=/^\s*(\d{1,3})\s*번?[\s.:)]*([가-힣A-Za-z][가-힣A-Za-z ]{0,12})\s*$/.exec(l);if(m){out.push({no:+m[1],name:m[2].trim()});return}
  const i=c.findIndex(x=>/^\d{1,3}$/.test(x));if(i>=0&&c[i+1]&&/^[가-힣A-Za-z]/.test(c[i+1]))out.push({no:+c[i],name:c[i+1]})});return out}

/* ── 양식에서 제목·고르는 칸 짐작 ── */
function textOf(doc){if(!doc)return'';if(doc.secs)return doc.secs.map(s=>doc.plain(s)).join('\n');if(doc.pages)return doc.pages.map((p,i)=>doc.words(i).map(w=>w.s).join(' ')).join('\n');
 return (doc.tables||[]).map(t=>t.cells.map(c=>c.text).join(' ')).join('\n')}
const TITLE_RE=/설문|동의서|신청서|회신서|확인서|조사서|안내|동의|신청|회신|참가|참석|명단|확인|조사|서약/;
function titleOf(doc,fname,hr){const ok=t=>t&&t.length>=3&&t.length<=40&&!/^\d/.test(t);
 if(doc&&doc.secs){const ps=[];for(const s of doc.secs){const d=doc.docs[s];[...d.getElementsByTagNameNS('*','p')].forEach(p=>{let n=p.parentNode,inT=false;while(n){if(n.localName==='tbl'){inT=true;break}n=n.parentNode}
   const t=[...p.getElementsByTagNameNS('*','t')].map(x=>x.textContent).join('').trim();if(t&&!inT)ps.push(t)})}
  const a=ps.slice(0,12).find(t=>ok(t)&&TITLE_RE.test(t))||ps.slice(0,6).find(ok);if(a)return a.replace(/\s+/g,' ');
  /* 테두리 표 안에 글이 모두 든 가정통신문 */const b=window.SGQ&&window.SGQ.detHwpx(doc).L.map(l=>l.s.replace(/\s+/g,' ').trim()).find(t=>t.length>=8&&t.length<=60&&/설문|동의서|신청서|회신서|조사|안내|신청/.test(t)&&!/[.다요?)]$|^[\d□■*※]/.test(t.replace(/^20\d\d/,'')));if(b)return b}
 if(doc&&doc.pages&&doc.pages[0]&&window.SGQ){/* 큰 글씨 한 줄(가정통신문 제목) */const L=window.SGQ.pdfLines(doc,0),av=L.reduce((a,l)=>a+l.h,0)/(L.length||1);
  const b=L.map(l=>({h:l.h,s:l.s.replace(/\s+/g,' ').trim()})).filter(l=>l.h>av*1.15&&l.s.length>=6&&l.s.length<=60&&TITLE_RE.test(l.s)).sort((a,b)=>b.h-a.h)[0];if(b)return b.s}
 if(doc&&doc.pages&&doc.pages[0]){const W=doc.words(0).filter(w=>ok(w.s.trim()));if(W.length){const mx=Math.max(...W.map(w=>w.h));const big=W.filter(w=>w.h>=mx*.92).sort((a,b)=>b.y-a.y);if(big.length&&mx>W.reduce((a,w)=>a+w.h,0)/W.length*1.15)return big[0].s.trim()}
  const a=W.slice(0,10).find(w=>TITLE_RE.test(w.s));if(a)return a.s.trim()}
 if(doc&&doc.tables){const Tb=doc.tables[0];if(Tb){const top=Tb.cells.filter(c=>c.r<(hr!=null?hr:3)&&ok(c.text)).sort((a,b)=>a.r-b.r||a.c-b.c);const a=top.find(c=>TITLE_RE.test(c.text))||top[0];if(a)return a.text}}
 return (fname||'').replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim()}
function guessCh(head){head=nz(head);return /동의/.test(head)?['동의','동의하지 않음']:/참석|참가/.test(head)?['참석','불참']:/희망|신청/.test(head)?['신청','신청 안 함']:/여부/.test(head)?['예','아니요']:[]}

/* ═════════ 화면 ═════════ */
function init(api){const {A,esc,$,getV}=api;const st={kind:'',mode:'',name:'',file:null,gs:null,info:null,ok:false,tpl:null,doc:null};
 const msg=(t,c)=>{const m=$('#tpMsg');m.innerHTML=t||'';m.className='lt-msg'+(c?' '+c:'')};
 const fields=on=>{$('#tcFields').hidden=!on};
 /* 만들기 차례(2026-12-23 선생님: 자리 고친 뒤 '맞아요' 단추가 가운데 있어 헷갈림) — 한 번에 한 단계만 보이고, 앞으로 가는 단추는 늘 맨 아래 오른쪽 */
 const step=(n,nofile)=>{$('#tcMake').dataset.step=n;const S3=$('#tpSteps');S3.hidden=!n;S3.classList.toggle('two',!!nofile);S3.querySelectorAll('li').forEach(l=>{const s=+l.dataset.s;l.className=s<n?'done':s===n?'now':'';s===n?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')})};
 const top=()=>$('#tcMake').scrollIntoView({behavior:'smooth',block:'start'});let lastSet='';
 const needV2=()=>{if((getV()||1)<2){msg('구글 시트를 쓰려면 Apps Script 코드를 새것으로 바꿔야 해요. 화면 맨 위 노란 안내대로 해 주세요.','bad');$('#tcV2').hidden=false;$('#tcV2').scrollIntoView({behavior:'smooth'});return true}return false};
 /* 양식 고르기 */
 $('#tpFile').onchange=async e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;
  try{msg('양식을 읽는 중…');const buf=await fl.arrayBuffer();const nm=fl.name.toLowerCase(),u=new Uint8Array(buf.slice(0,4));
   if(/\.hwp$/.test(nm)||(u[0]===0xD0&&u[1]===0xCF))throw new Error(/\.xls$/.test(nm)?'옛 엑셀 .xls 파일은 읽을 수 없어요. 엑셀에서 .xlsx로 저장해 다시 골라 주세요.':'한글 .hwp 파일은 읽을 수 없어요. 한글에서 [다른 이름으로 저장 → 파일 형식: HWPX]로 저장해 다시 골라 주세요.');
   const {Hwpx,Pdf,Xlsx,tDetect}=T();let kind,doc,mode;
   if(u[0]===0x25&&u[1]===0x50){kind='pdf';doc=await Pdf.open(buf);mode=doc.detect().length?'roster':'each'}
   else if(u[0]===0x50&&u[1]===0x4B&&/\.xlsx$/.test(nm)){kind='xlsx';doc=await Xlsx.open(buf);mode='roster'}
   else if(u[0]===0x50&&u[1]===0x4B){kind='hwpx';doc=await Hwpx.open(buf);mode=tDetect(doc.tables)?'roster':'each'}
   else throw new Error('한글(HWPX)·PDF·엑셀(XLSX) 파일을 골라 주세요.');
   Object.assign(st,{kind,mode,name:fl.name,file:{name:fl.name,buf},gs:null,doc,ok:false,info:null});msg('');start()}catch(err){msg(esc(err.message),'bad')}};
 $('#tpGs').onclick=async()=>{const url=$('#tpUrl').value.trim();if(!/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[\w-]{20,}/.test(url))return msg('구글 시트 주소(https://docs.google.com/spreadsheets/d/…)를 붙여 넣어 주세요.','bad');
  if(needV2())return;const gid=(/[#&?]gid=(\d+)/.exec(url)||[])[1]||'';
  try{msg('구글 시트를 읽는 중…');const r=await A({a:'peek',url,gid});if(!r.ok)throw new Error(r.msg&&/모르는 요청/.test(r.msg)?'Apps Script 코드가 옛것이에요. 화면 맨 위 노란 안내대로 새 코드를 붙여 넣고 새 버전으로 배포해 주세요.':(r.msg||'시트를 읽지 못했어요.'));
   const g={url,gid:String(r.gid),title:r.title,tab:r.tab,vals:r.vals,merges:r.merges};Object.assign(st,{kind:'gsheet',mode:'roster',name:r.title+' · '+r.tab,file:null,gs:g,doc:null,ok:false,info:null});
   st.tabs=r.tabs;msg('');start()}catch(err){msg(esc(err.message)+' (내 드라이브에 있는 시트인지, 주소가 맞는지 확인해 주세요)','bad')}};
 const picked=t=>{$('#tpStep').classList.toggle('picked',!!t);$('#tpPicked').hidden=!t;$('#tpPickedT').innerHTML=t||''};
 $('#tpNone').onclick=()=>{Object.assign(st,{kind:'',mode:'',name:'',file:null,gs:null,doc:null,ok:true,info:null});$('#tpRes').hidden=true;msg('');picked('<b>✍️ 서명만 모으기</b> · 서명은 나중에 인쇄하거나 엑셀·한글·PDF 파일에 넣을 수 있어요.');
  $('#tpOkL').hidden=true;fields(true);$('#tpH3').textContent='서명 받기 내용';step(3,true);$('#tpBack').textContent='◀ 방식 다시 고르기';$('#fT').focus()};
 const back=()=>{reset();top()};
 $('#tpBack2').onclick=back;$('#tpRe').onclick=back;$('#tpYes').onclick=()=>confirmIt();
 /* 내용 쓰기에서 뒤로: 양식이 있으면 자리 확인으로(쓴 내용은 그대로) */
 $('#tpBack').onclick=()=>{if(!st.kind)return back();fields(false);$('#tpRes').hidden=false;st.ok=false;step(2);top()};
 /* 분석: docfill을 '설정 모드'로 붙여 자리 찾기·바로잡기를 함께 씀 */
 function start(){$('#tpRes').hidden=false;fields(false);st.ok=false;lastSet='';step(2);$('#tpBack2').textContent=st.kind==='gsheet'?'◀ 시트 다시 고르기':'◀ 파일 다시 고르기';const box=$('#tpPrev');picked((st.kind==='gsheet'?'<b>📊 구글 시트에 서명 받기</b> · ':'<b>📄 파일에 서명 받기</b> · ')+esc(st.kind==='gsheet'?st.gs.title+' · '+st.gs.tab:st.name));
  if(st.kind==='gsheet'&&st.tabs&&st.tabs.length>1){$('#tpTabs').hidden=false;$('#tpTabs').innerHTML='<span>시트 탭:</span>'+st.tabs.map(t=>`<button type="button" class="lt-btn${String(t.gid)===st.gs.gid?' on':''}" data-gid="${t.gid}">${esc(t.name)}</button>`).join('');
   $('#tpTabs').querySelectorAll('[data-gid]').forEach(b=>b.onclick=()=>{$('#tpUrl').value=st.gs.url.replace(/#.*$/,'')+'#gid='+b.dataset.gid;$('#tpGs').click()})}else $('#tpTabs').hidden=true;
  window.SGD.mount(box,{f:{id:'tp',t:'',who:''},by:{},extra:[],esc,setup:true,file:st.file,gsheet:st.gs,mode:st.mode,onSet:i=>{st.info=i;st.mode=i.mode;summary()}});
  summary();top()}
 function summary(){const i=st.info,el=$('#tpSum');if(!i){el.innerHTML='<p class="lt-msg">양식을 살펴보는 중…</p>';return}
  const {choicesIn,role}=T();const doc=st.doc||(st.gs?{tables:[]}:null);
  const KIND={hwpx:'한글(HWPX)',pdf:'PDF',xlsx:'엑셀',gsheet:'구글 시트'}[st.kind];const R=[];let n=0,k=0,names=[],who='',ch=[],chFrom='',warn='',multi=false,grid=null,staff=false,col=false;
  if(i.mode==='roster'&&i.list){const L=i.list,COL=(i.set.groups||[]).some(T().isCol);const per=Math.max(1,...L.map(s=>s.signs.length));k=per;
   n=L.length;const nums=L.map(s=>s.nv).filter(v=>v!=null);names=L.filter(s=>s.name&&nz(s.name.text)).map(s=>({no:s.nv,name:s.name.text.trim()}));
   if(!n)warn='서명 넣을 줄을 찾지 못했어요. 아래 단추를 고른 뒤 표의 칸 이름(번호·이름·서명)을 눌러 정해 주세요.';
   const g=(i.set.groups||[]);const head=q=>{for(const G of g)if(G[q]!=null){const c=i.T.cells.find(x=>x.r>=i.set.head&&x.r<=i.set.hr&&x.c<=G[q]&&G[q]<x.c+x.cs);if(c)return c.text}return''};
   if(g.some(G=>G.who!=null))who=head('who');
   if(g.some(G=>G.ch!=null)){const tx=i.list.map(s=>s.ch?s.ch.text:'').join(' ');ch=choicesIn(tx);chFrom=ch.length?'표의 □ 표시':'';if(!ch.length){ch=guessCh(head('ch'));chFrom=ch.length?`'${head('ch')}' 칸 이름(짐작)`:''}}
   R.push(['✍️','서명 넣을 자리',`<b>${n}${COL?'칸</b> (한 칸에 한 사람)':'줄</b>'}${nums.length?` (번호 ${Math.min(...nums)}~${Math.max(...nums)})`:i.seq?' (빈 명단 — 받은 차례대로 번호·이름도 채워요)':''}${g.length>1?` · 한 줄에 학생 ${g.length}명씩 묶음`:''}`]);
   const PG=g.find(G=>G.pk&&G.pk.length&&G.sign==null);
   if(PG){const labs=[...new Set(PG.pk.map(c=>T().pkLab(i.T,i.set,c)).filter(Boolean))];if(labs.length>12)warn='고를 칸은 12개까지 저장돼요. 아래에서 칸을 줄여 주세요.';k=1;multi=true;ch=labs;chFrom='표의 칸 이름';
    R.push(['📅','고를 칸',`<b>${labs.length}개</b> — ${labs.map(x=>'<b>'+esc(x)+'</b>').join(' · ')}<br><small>${COL?'서명하는 분이 자기 자리를 고르면 <b>그 아래 빈칸에</b> 서명을 넣어요.':'\'서명\' 칸이 없는 표예요. 서명하는 분이 해당하는 칸을 고르면(여러 개 가능) <b>그 줄의 고른 칸에만</b> 서명을 넣어요.'}</small>`])}
   else R.push(['🔁','한 사람의 서명 칸',per>1?`<b>${per}칸</b> — 같은 서명을 ${per}번 넣어요 (모두 최대 <b>${n*per}개</b>)`:'<b>1칸</b>']);
   const rows=L.map(s=>[s.nv!=null?String(s.nv):'',s.name?s.name.text.trim():'']).filter(r=>r[0]||r[1]);
   if(rows.length&&rows.some(r=>r[1])){const nh=head('name');grid={h:PG?ch.slice():['서명'],rows,pk:!!PG,nh:nh&&nh.length<=12?nh:'이름'}}
   staff=!g.some(G=>G.no!=null||G.who!=null)&&(names.length>0||COL);col=COL;
   if(names.length)R.push(['👥','표에 적힌 이름',`<b>${names.length}명</b> <label class="sg-tpck"><input type="checkbox" id="tpUseNames"${($('#tpUseNames')||{checked:true}).checked?' checked':''}> 학생 명단으로 쓰기</label>`])}
  else if(i.mode==='roster'&&i.spots){const nos=[...new Set(i.spots.map(s=>s.no))];n=nos.length;k=n?Math.round(i.spots.length/n):0;
   if(!n)warn='서명 줄을 찾지 못했어요. 아래 \'서명 줄 직접 정하기\'로 정해 주세요.';
   R.push(['✍️','서명 넣을 자리',`<b>${n}명</b>${n?` (번호 ${Math.min(...nos)}~${Math.max(...nos)})`:''}`]);R.push(['🔁','한 사람의 서명 칸',k>1?`<b>${k}칸</b> — 같은 서명을 ${k}번 (모두 <b>${i.spots.length}개</b>)`:'<b>1칸</b>'])}
  else{k=i.k||0;if(!k)warn=st.kind==='pdf'?'서명 자리를 찾지 못했어요. 아래 미리 보기에서 서명 넣을 곳을 눌러 주세요.':'서명 자리를 찾지 못했어요. 양식에 {서명} 또는 (서명)을 써 넣고 다시 골라 주세요.';
   R.push(['📄','양식 짜임','<b>한 사람에 한 장</b>(회신서·동의서) — 서명한 사람마다 한 부씩 만들어요']);R.push(['✍️','한 장의 서명 자리',k?`<b>${k}곳</b>${k>1?' — 같은 서명을 모두에':''}`:'<b>0곳</b>']);
   if(i.ph&&i.ph.filter(x=>x!=='서명').length)R.push(['🔤','바꿔 넣을 글',i.ph.filter(x=>x!=='서명').map(x=>'{'+esc(x)+'}').join(' ')])}
  const tx=textOf(doc),qs=i.mode==='each'&&i.qs&&i.qs.length?i.qs:null;if(!qs&&!ch.length&&tx&&!multi){ch=choicesIn(tx);if(ch.length)chFrom='양식의 □ 표시'}
  if(!who&&!col&&/보호자|학부모/.test(tx))who='보호자';if(who)staff=false;
  if(qs)R.push(['☑️','물어볼 문항',`<b>${qs.length}개</b> <small>고른 보기 자리에 V표도 넣어요</small><ol class="sq-sum">${qs.map(q=>`<li>${esc(q.q)}<br><small>${q.o.map(esc).join(' / ')}${q.i?` · ${q.i[0]+1}번에서 '${esc(qs[q.i[0]].o[q.i[1]])}'를 고르면 물어요`:''}</small></li>`).join('')}</ol>`]);
  else if(!multi)R.push(['☑️','고르는 칸',ch.length?`${ch.map(c=>'<b>'+esc(c)+'</b>').join(' / ')} <small>(${esc(chFrom)})</small>`:'없음 — 서명만 받아요']);
  if(staff)R.push(['🧑','서명하는 분',`번호·보호자 칸이 없어 <b>동료 교사·어른(이름만)</b>으로 받아요 — 서명하는 화면에 번호·보호자 칸이 나오지 않아요`]);
  else R.push(['🧑','서명하는 분',who?`'${esc(who)}' 칸이 있어 <b>보호자 이름</b>도 받아요`:'이름 칸 없음 — 기본값(보호자 이름)으로 받아요']);
  const title=titleOf(st.doc,st.kind==='gsheet'?st.gs.title:st.name,i.set&&i.set.head);
  st.guess={qs,col,title,n,k,ch,multi,grid,aud:staff?'staff':'',who:who?'보호자 이름':null,names};
  const MAIN=r=>/자리|짜임|적힌 이름|문항/.test(r[1]),LI=r=>`<li><span class="i">${r[0]}</span><span class="k">${r[1]}</span><span class="v">${r[2]}</span></li>`,od=el.querySelector('.sg-tpmore'),more=od&&od.open;
  el.innerHTML=`<p class="sg-tpf">📄 <b>${esc(st.name)}</b> <span>${KIND} · ${i.mode==='roster'?(col?'명단형 · 자리 고르기(자리 이름 아래 서명)':multi?'명단형 · 칸 고르기(이름 줄 × 고를 칸)':'명단형(한 장에 여러 명)'):'개별형(한 사람에 한 장)'}</span></p>
   <ul class="sg-tpl">${R.filter(MAIN).map(LI).join('')}</ul><details class="sg-tpmore"${more?' open':''}><summary>파일에서 찾은 다른 내용</summary><ul class="sg-tpl">${R.filter(r=>!MAIN(r)).map(LI).join('')}</ul></details>
   ${warn?`<p class="lt-msg bad">${warn}</p>`:''}
`;
  const no=!!(warn&&(!n&&st.mode==='roster'||!n&&!k));$('#tpYes').disabled=no;$('#tpNo').hidden=!no}
 function confirmIt(){const G=st.guess||{};st.ok=true;st.tpl={kind:st.kind,mode:st.mode,name:st.kind==='gsheet'?st.gs.title+' · '+st.gs.tab:st.name,n:G.n||0,k:G.k||0,set:st.info&&st.info.set||null};
  if(st.gs){st.tpl.url=st.gs.url;st.tpl.gid=st.gs.gid}
  const now=JSON.stringify([st.tpl,$('#tpUseNames')&&$('#tpUseNames').checked]);if(now!==lastSet)api.prefill({title:G.title,n:st.mode==='roster'?G.n:0,ch:G.ch,qs:G.qs,multi:!!G.multi,aud:G.aud||'',grid:G.grid||null,who:G.who,names:$('#tpUseNames')&&$('#tpUseNames').checked?G.names:null});
  lastSet=now;step(3);$('#tpBack').textContent='◀ 서명 자리 다시 보기';
  fields(true);$('#tpOkL').hidden=false;$('#tpOk').checked=true;$('#tpH3').textContent='서명 받기 내용 (파일에서 찾아 채웠어요 · 고칠 것만 고쳐요)';$('#tpRes').hidden=true;
  $('#tpOkT').innerHTML=`✔ <b>${esc(st.tpl.name)}</b> 서명 자리 (${st.mode==='roster'?(G.col?G.n+'칸':G.multi?G.n+'줄 × 고를 칸 '+G.ch.length+'개':G.n+'줄 × '+(G.k||1)+'칸'):(G.k||0)+'곳, 한 사람에 한 장'})를 확인했어요`;
  top()}
 /* 학생 명단 가져오기 */
 const putRoster=(L,from)=>{if(!L.length)return api.fmsg('명단을 찾지 못했어요. 첫 줄에 \'번호\'·\'이름\' 칸이 있는지 확인해 주세요.','bad');$('#fRoster').value=lines(L);$('#fRoster').dispatchEvent(new Event('input'));
  const nums=L.map(x=>x.no).filter(Boolean);if(nums.length&&!+$('#fN').value)$('#fN').value=Math.max(...nums);api.fmsg(`${from}에서 ${L.length}명을 가져왔어요. 아래 칸에서 확인하고 고칠 수 있어요.`,'ok')};
 $('#rClass').onclick=()=>{const C=classList();if(!C.length)return api.fmsg('이 기기의 \'우리 반 교실\'에 학생 명단이 없어요. 우리 반 교실 → 선생님 설정 → 학생 명단에서 먼저 적어 주세요.','bad');
  if(C.length===1)return putRoster(C[0].L,'우리 반 교실('+C[0].name+')');const box=$('#rPick');box.hidden=false;
  box.innerHTML='<span>어느 반?</span>'+C.map((c,j)=>`<button type="button" class="lt-btn" data-j="${j}">${esc(c.name)} (${c.L.length}명)</button>`).join('');box.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{box.hidden=true;putRoster(C[+b.dataset.j].L,'우리 반 교실('+C[+b.dataset.j].name+')')})};
 $('#rFile').onchange=async e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;const nm=fl.name.toLowerCase();
  try{const {Hwpx,Xlsx}=T();if(/\.xlsx$/.test(nm))putRoster(rosterFromTables((await Xlsx.open(await fl.arrayBuffer())).tables),fl.name);
   else if(/\.hwpx$/.test(nm)){const h=await Hwpx.open(await fl.arrayBuffer());let L=rosterFromTables(h.tables);if(!L.length)L=rosterFromText(h.secs.map(s=>h.plain(s)).join('\n'));putRoster(L,fl.name)}
   else if(/\.(csv|txt)$/.test(nm)){const b=new Uint8Array(await fl.arrayBuffer());let t=new TextDecoder('utf-8').decode(b);if(/�/.test(t)){try{t=new TextDecoder('euc-kr').decode(b)}catch(e){}}putRoster(rosterFromText(t),fl.name)}
   else api.fmsg('엑셀(.xlsx)·CSV·한글(.hwpx) 파일을 골라 주세요. 옛 .xls·.hwp는 새 형식으로 저장해 주세요.','bad')}catch(err){api.fmsg(err.message,'bad')}};
 $('#rGs').onclick=async()=>{const url=prompt('학생 명단이 있는 구글 시트 주소를 붙여 넣어 주세요(선생님 드라이브의 시트).');if(!url)return;if(needV2())return;
  try{const r=await A({a:'peek',url:url.trim(),gid:(/[#&?]gid=(\d+)/.exec(url)||[])[1]||''});if(!r.ok)throw new Error(r.msg);
   const {Hwpx}=T();putRoster(rosterFromTables(window.SGD._t.gsT({vals:r.vals,merges:r.merges,tab:r.tab}).tables),r.title)}catch(err){api.fmsg('시트를 읽지 못했어요: '+err.message,'bad')}};
 function reset(){Object.assign(st,{kind:'',mode:'',name:'',file:null,gs:null,doc:null,ok:false,info:null,tpl:null});$('#tpRes').hidden=true;$('#tpStep').hidden=false;fields(false);$('#tpOkL').hidden=true;$('#tpBack').hidden=false;msg('');picked('');lastSet='';step(1);$('#tpBack').textContent='◀ 방식 다시 고르기';$('#tpH3').textContent='서명 받기 내용';const fi=$('#tpFile');if(fi)fi.value=''}
 return{st,reset,
  edit(){step(0);$('#tpStep').hidden=true;$('#tpBack').hidden=true;fields(true);$('#tpOkL').hidden=true;$('#tpH3').textContent='서명 받기 고치기'},
  async saved(id){if(st.file)await tput(id,{name:st.file.name,buf:st.file.buf,at:Date.now()}).catch(()=>{})}}}
window.SGC={init,rosterText,rosterSave,rosterMap,tget,tput,tdel,classList,rosterFromTables,rosterFromText,choicesIn:()=>T().choicesIn,titleOf};
})();
