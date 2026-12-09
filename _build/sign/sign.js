/* 서명 받기 — 주소에 ?k=(배포 ID)&f=(서명 받기 ID)가 있으면 서명하는 화면, 없으면 선생님 화면 */
(function(){
const K='hj-sign-v1',KK='hj-sign-key';
const P=new URLSearchParams(location.search);
const idOk=s=>/^[\w-]{20,140}$/.test(s||'');
const domOk=s=>/^[a-z0-9.-]{3,80}$/i.test(s||'');
const exec=(k,d)=>'https://script.google.com/'+(d?'a/macros/'+d:'macros')+'/s/'+k+'/exec';
const jo=(w,a,b)=>{const c=(w||'').charCodeAt((w||'').length-1);return w+((c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b)};
async function call(url,d){const r=await fetch(url,{method:'POST',body:JSON.stringify(d),redirect:'follow'});const t=await r.text();try{return JSON.parse(t)}catch(e){throw new Error('Apps Script 답을 읽지 못했어요. 배포의 액세스 권한이 \'모든 사용자\'인지 확인해 주세요.')}}
async function get(url){const r=await fetch(url,{redirect:'follow'});const t=await r.text();try{return JSON.parse(t)}catch(e){throw new Error('서명 받기에 연결하지 못했어요.')}}
const fmt=ms=>{if(!ms)return'';const d=new Date(ms);return (d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};

/* ───────── 서명 패드 ───────── */
function Pad(box){
 const cv=box.querySelector('canvas'),x=cv.getContext('2d');let S=[],cur=null,dpr=1;
 function size(){dpr=Math.max(1,window.devicePixelRatio||1);const r=cv.getBoundingClientRect();cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);draw()}
 function line(ctx,s,k){if(!s.length)return;ctx.beginPath();ctx.moveTo(s[0][0]*k,s[0][1]*k);
  if(s.length===1){ctx.lineTo(s[0][0]*k+.1,s[0][1]*k+.1)}else{for(let i=1;i<s.length-1;i++){const m=[(s[i][0]+s[i+1][0])/2,(s[i][1]+s[i+1][1])/2];ctx.quadraticCurveTo(s[i][0]*k,s[i][1]*k,m[0]*k,m[1]*k)}const l=s[s.length-1];ctx.lineTo(l[0]*k,l[1]*k)}ctx.stroke()}
 function style(ctx,w){ctx.strokeStyle='#111';ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round'}
 function draw(){x.clearRect(0,0,cv.width,cv.height);style(x,3*dpr);S.forEach(s=>line(x,s,dpr));box.classList.toggle('has',S.length>0);box.dispatchEvent(new Event('change'))}
 const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);cur=[pt(e)];S.push(cur);draw()});
 cv.addEventListener('pointermove',e=>{if(!cur)return;e.preventDefault();(e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(v=>cur.push(pt(v)));draw()});
 const up=()=>{cur=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 new ResizeObserver(size).observe(cv);size();
 return{
  clear(){S=[];draw()},undo(){S.pop();draw()},
  ink(){let n=0;S.forEach(s=>{for(let i=1;i<s.length;i++)n+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1])});return n},
  png(){let a=1e9,b=1e9,c=-1e9,d=-1e9;S.forEach(s=>s.forEach(p=>{a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}));
   const pad=8;a-=pad;b-=pad;c+=pad;d+=pad;const w=c-a,h=d-b,k=Math.min(2,600/w,300/h);
   const o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*k));o.height=Math.max(1,Math.round(h*k));const y=o.getContext('2d');
   y.translate(-a*k,-b*k);style(y,3*k);S.forEach(s=>line(y,s,k));return o.toDataURL('image/png')}}
}

/* ───────── 서명하는 화면 ───────── */
function signer(k,dom,fid){
 document.documentElement.classList.add('sg-signer');
 $('#tcWrap').hidden=true;$('#sgWrap').hidden=false;
 const url=exec(k,dom),mark='hj-sign-done:'+k+':'+fid;
 const err=m=>{$('#sgForm').hidden=true;$('#sgDone').hidden=true;$('#sgErr').hidden=false;$('#sgErrM').textContent=m};
 let F=null,pad=null,busy=false;
 get(url+'?a=form&f='+encodeURIComponent(fid)).then(r=>{
  if(!r.ok)return err(r.msg||'서명 받기를 열지 못했어요.');
  F=r.form;$('#sgLoad').hidden=true;
  document.title=F.t+' · 서명 받기';$('h1').textContent='✍️ '+F.t;
  $('#sgBody').textContent=F.body||'';$('#sgBody').hidden=!F.body;
  $('#sgKeep').textContent=F.keep||'';$('#sgKeep').hidden=!F.keep;
  $('#sgWhoL').textContent=F.who||'';$('#sgWhoBox').hidden=!F.who;
  const ch=$('#sgCh');ch.hidden=!(F.ch&&F.ch.length);ch.querySelector('.sg-chs').innerHTML=(F.ch||[]).map(c=>`<label><input type="${F.multi?'checkbox':'radio'}" name="sgc" value="${esc(c)}"> ${esc(c)}</label>`).join('');
  if(F.multi&&F.ch&&F.ch.length){const h=ch.querySelector('.sg-chh');if(h)h.textContent='해당하는 것을 모두 골라 주세요. 고른 칸에 서명이 들어가요.'}
  if(F.aud==='staff'){$('#sgNoBox').hidden=true;$('#sgWhoBox').hidden=true;$('#sgNameL').textContent='이름'}
  if(F.grid&&F.grid.rows&&F.grid.rows.length)gridUI(F.grid);
  if(!F.open)return err('이 서명 받기는 마감되었어요. 선생님께 여쭤 주세요.');
  const prev=store(mark);
  if(prev){done(prev,true)}else{$('#sgForm').hidden=false;pad=pad||Pad($('#sgPad'))}
 }).catch(e=>err(e.message+' 인터넷 연결을 확인하고 다시 열어 주세요.'));
 /* 양식의 표: 내 줄의 칸을 눌러 고름 → 이름(번호)·고른 칸이 저절로 */
 let GS=null;
 function gridUI(G){GS={G,row:-1,cols:new Set()};$('#sgGrid').hidden=false;if(G.pk)$('#sgCh').hidden=true;
  $('#sgGridH').textContent=G.pk?'표에서 내 이름 줄의 해당하는 칸을 모두 눌러 주세요. 누른 칸에 서명이 들어가요.':'표에서 내 이름 줄의 서명 칸을 눌러 주세요.';
  const hasNo=G.rows.some(r=>r[0]);
  $('#sgGridT').innerHTML=`<thead><tr>${hasNo?'<th>번호</th>':''}<th>${esc(G.nh||'이름')}</th>${G.h.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${G.rows.map((r,i)=>`<tr data-i="${i}">${hasNo?`<td class="n">${esc(r[0])}</td>`:''}<td class="n">${esc(r[1])}</td>${G.h.map((h,c)=>`<td><button type="button" class="sg-gc" data-i="${i}" data-c="${c}" aria-label="${esc((r[1]||r[0]+'번')+' '+h)}"></button></td>`).join('')}</tr>`).join('')}</tbody>`;
  $('#sgGridT').onclick=e=>{const b=e.target.closest('.sg-gc');if(!b)return;const i=+b.dataset.i,c=+b.dataset.c;
   if(GS.row!==i){GS.row=i;GS.cols=new Set();const r=G.rows[i];$('#sgName').value=r[1]||'';$('#sgNo').value=r[0]||''}
   if(G.pk){GS.cols.has(c)?GS.cols.delete(c):GS.cols.add(c);if(!GS.cols.size)GS.row=-1}else{GS.cols=new Set([c])}
   document.querySelectorAll('#sgGridT .sg-gc').forEach(x=>{const on=+x.dataset.i===GS.row&&GS.cols.has(+x.dataset.c);x.classList.toggle('on',on);x.textContent=on?'✍':''});
   document.querySelectorAll('#sgGridT tr[data-i]').forEach(tr=>tr.classList.toggle('me',+tr.dataset.i===GS.row))}}
 function done(info,old){$('#sgForm').hidden=true;$('#sgDone').hidden=false;
  $('#sgDoneT').textContent=old?'이 기기에서 이미 서명을 냈어요.':'서명을 잘 받았어요. 고맙습니다!';
  $('#sgDoneM').textContent=(info.no?info.no+'번 ':'')+info.name+(info.ch?' · '+info.ch:'')+(info.at?' · '+fmt(info.at):'');
  $('#sgDoneI').src=info.png||'';$('#sgDoneI').hidden=!info.png}
 $('#sgAgain').onclick=()=>{if(GS){GS.row=-1;GS.cols=new Set();document.querySelectorAll('#sgGridT .sg-gc').forEach(x=>{x.classList.remove('on');x.textContent=''});document.querySelectorAll('#sgGridT tr.me').forEach(x=>x.classList.remove('me'));$('#sgName').value='';$('#sgNo').value=''}$('#sgDone').hidden=true;$('#sgForm').hidden=false;pad=pad||Pad($('#sgPad'));pad.clear()};
 $('#sgClear').onclick=()=>pad&&pad.clear();$('#sgUndo').onclick=()=>pad&&pad.undo();
 $('#sgSend').onclick=async()=>{if(busy||!pad)return;const m=$('#sgMsg');m.className='lt-msg bad';
  const no=$('#sgNo').value.trim(),name=$('#sgName').value.trim(),who=$('#sgWho').value.trim(),c=GS&&GS.G.pk?[...GS.cols].sort((a,b)=>a-b).map(i=>GS.G.h[i]).join(', '):[...document.querySelectorAll('[name=sgc]:checked')].map(x=>x.value).join(', ');
  if(GS&&GS.row<0)return m.textContent='위 표에서 내 칸을 눌러 주세요.';
  if(no&&!/^\d{1,3}$/.test(no))return m.textContent='번호는 숫자로 적어 주세요.';
  if(!name)return m.textContent=(F.aud==='staff'?'':'학생 ')+'이름을 적어 주세요.',$('#sgName').focus();
  if(F.who&&!who)return m.textContent=jo(F.who,'을','를')+' 적어 주세요.',$('#sgWho').focus();
  if(F.ch&&F.ch.length&&!c)return m.textContent=F.multi?'위에서 해당하는 것을 하나 넘게 골라 주세요.':'위에서 하나를 골라 주세요.';
  if(pad.ink()<40)return m.textContent='서명 칸에 서명해 주세요. (너무 짧으면 받지 않아요)';
  if(!$('#sgOk').checked)return m.textContent='위 내용을 읽었다는 칸에 표시해 주세요.';
  busy=true;const b=$('#sgSend');b.disabled=true;b.textContent='보내는 중…';m.className='lt-msg';m.textContent='';
  const png=pad.png();
  try{const r=await call(url,{a:'sign',f:fid,no,name,who,ch:c,png});
   if(!r.ok){m.className='lt-msg bad';m.textContent=r.msg||'보내지 못했어요.'}
   else{const info={no,name,ch:c,at:r.at,png};store(mark,info);done(info,false)}}
  catch(e){m.className='lt-msg bad';m.textContent='보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'}
  busy=false;b.disabled=false;b.textContent='서명 내기'};
}

/* ───────── 선생님 화면 ───────── */
function teacher(){
 const S=store(K)||{url:'',n:0};
 let key='';try{key=sessionStorage.getItem(KK)||localStorage.getItem(KK)||''}catch(e){}
 if(!S.n){try{const c=JSON.parse(localStorage.getItem('hj-class-v1')||'null');if(c&&c.count)S.n=Number(c.count)||0}catch(e){}}
 $('#tcCode').value=window.SG_CODE;
 $('#tcCopy').onclick=e=>copyText(window.SG_CODE,e.currentTarget);
 $('#tcUrl').value=S.url||'';$('#tcKey').value=key;$('#tcRem').checked=!!(()=>{try{return localStorage.getItem(KK)}catch(e){}})();
 $('#fN').value=S.n||'';
 let FORMS=[],open={};
 const parse=u=>{const m=/script\.google\.com\/(?:a\/macros\/([a-z0-9.-]+)|macros)\/s\/([\w-]{20,140})\/(?:exec|dev)/i.exec(u||'');return m?{k:m[2],d:m[1]||''}:null};
 const link=f=>{const p=parse(S.url);return new URL('index.html?k='+p.k+(p.d?'&d='+p.d:'')+'&f='+f.id,location.href).href};
 const msg=(t,c)=>{const m=$('#tcMsg');m.textContent=t;m.className='lt-msg'+(c?' '+c:'')};
 async function A(d){const p=parse(S.url);if(!p)throw new Error('웹 앱 주소가 올바르지 않아요.');return call(exec(p.k,p.d),Object.assign({key},d))}
 function conn(on){$('#tcMain').hidden=!on;$('#tcSetup').open=!on;$('#tcOut').hidden=!on;$('#tcGo').textContent=on?'다시 연결':'연결하기'}
 $('#tcGo').onclick=async()=>{const u=$('#tcUrl').value.trim(),kk=$('#tcKey').value;
  if(/googleusercontent\.com/i.test(u))return msg('이 주소는 웹 앱을 연 뒤 바뀐 주소예요. Apps Script의 [배포] → [배포 관리]에서 \'웹 앱 URL\'(script.google.com/macros/s/…/exec)을 복사해 붙여 넣어 주세요.','bad');
  if(!parse(u))return msg('웹 앱 주소를 붙여 넣어 주세요. https://script.google.com/macros/s/…/exec 꼴이에요.','bad');
  if(!kk)return msg('Code.gs 맨 위에 적은 관리 비밀번호를 넣어 주세요.','bad');
  S.url=u;key=kk;store(K,S);
  try{sessionStorage.setItem(KK,kk);if($('#tcRem').checked)localStorage.setItem(KK,kk);else localStorage.removeItem(KK)}catch(e){}
  msg('연결하는 중…');await load()};
 $('#tcOff').onclick=()=>{if(!confirm('이 기기에서 연결 정보(주소·비밀번호)를 지울까요? 드라이브에 모인 서명은 그대로 남아요.'))return;
  S.url='';key='';store(K,S);try{sessionStorage.removeItem(KK);localStorage.removeItem(KK)}catch(e){}
  $('#tcUrl').value='';$('#tcKey').value='';conn(false);msg('연결을 끊었어요.')};
 async function load(){try{const r=await A({a:'list'});
   if(!r.ok){conn(false);return msg(r.msg||'연결하지 못했어요.','bad')}
   FORMS=r.forms;S.v=r.v||1;$('#tcV2').hidden=S.v>=4;$('#tcFolder').href=r.folder;$('#tcSheet').href=r.sheet;conn(true);msg('연결됐어요.','ok');render()}
  catch(e){conn(false);msg(e.message+' (주소·배포 설정을 확인해 주세요)','bad')}}
 /* 만들기·고치기 */
 const chSel=$('#fChS'),whoSel=$('#fWhoS');
 const sync=()=>{const st=$('#fAud').value==='staff';$('#fWhoBox').hidden=st;if(st)whoSel.value='';$('#fNL').textContent=st?'서명할 사람 수':'우리 반 학생 수';
  $('#fGridL').hidden=!GRID;if(GRID)$('#fGridT').textContent=` — 표의 ${GRID.rows.length}줄${GRID.pk?' × 고를 칸 '+GRID.h.length+'개':''}. 링크를 받은 사람은 표에 적힌 이름을 볼 수 있어요.`;
  $('#fCh').hidden=chSel.value!=='x';$('#fMultiL').hidden=!chSel.value;$('#fWho').hidden=whoSel.value!=='x'};chSel.onchange=whoSel.onchange=sync;$('#fAud').onchange=()=>{if($('#fAud').value!=='staff'&&!whoSel.value)whoSel.value='보호자 이름';sync()};
 let GRID=null,GRIDNEW=false;
 let editId='';
 const fmsg=(t,c)=>{const fm=$('#fMsg');fm.className='lt-msg'+(c?' '+c:'');fm.textContent=t};
 const C=window.SGC.init({A,esc,$,getV:()=>S.v,fmsg,prefill(g){
   if(g.title)$('#fT').value=g.title;if(g.n)$('#fN').value=g.n;
   const ch=(g.ch||[]).join(', ');chSel.value=['','동의, 동의하지 않음','참석, 불참'].includes(ch)?ch:'x';$('#fCh').value=chSel.value==='x'?ch:'';
   if(g.who)whoSel.value='보호자 이름';if(g.names&&g.names.length){$('#fRoster').value=g.names.filter(x=>x.name).map(x=>(x.no!=null?x.no+' ':'')+x.name).join('\n')}if(g.multi!=null)$('#fMulti').checked=!!g.multi;
   if(g.aud!=null)$('#fAud').value=g.aud;GRID=g.grid||null;GRIDNEW=true;$('#fGrid').checked=!!(GRID&&g.aud==='staff');sync()}});
 function fill(f){editId=f?f.id:'';$('#fT').value=f?f.t:'';$('#fBody').value=f?f.body:'';$('#fRoster').value=f?window.SGC.rosterText(f.id):'';if(f)C.edit();else C.reset();
  const ch=f?f.ch.join(', '):'동의, 동의하지 않음';chSel.value=['','동의, 동의하지 않음','참석, 불참'].includes(ch)?ch:'x';$('#fCh').value=chSel.value==='x'?ch:'';
  const who=f?f.who:'보호자 이름';whoSel.value=['','보호자 이름'].includes(who)?who:'x';$('#fWho').value=whoSel.value==='x'?who:'';
  $('#fKeep').value=f?f.keep:'이 서명은 확인하는 데에만 쓰고, 학년이 끝나면 지웁니다.';if(f&&f.n)$('#fN').value=f.n;
  $('#fSave').textContent=f?'고친 것 저장':'만들기';$('#fMulti').checked=!!(f&&f.multi);$('#fAud').value=f&&f.aud||'';GRID=f&&f.gl?{rows:{length:f.gl},h:[]}:null;GRIDNEW=false;$('#fGrid').checked=!!GRID;$('#fCancel').hidden=!f;sync()}
 $('#fCancel').onclick=()=>fill(null);
 $('#fSave').onclick=async()=>{const t=$('#fT').value.trim(),fm=$('#fMsg');if(!t){fm.className='lt-msg bad';return fm.textContent='제목을 적어 주세요.'}
  const chs=(chSel.value==='x'?$('#fCh').value:chSel.value).split(/[,，]/).map(s=>s.trim()).filter(Boolean);
  if(chs.length===1){fm.className='lt-msg bad';return fm.textContent='고르는 칸은 둘 넘게 적어 주세요(쉼표로 나눔).'}
  const who=whoSel.value==='x'?$('#fWho').value.trim():whoSel.value;
  if(!editId&&!$('#tpOkL').hidden&&!$('#tpOk').checked){fm.className='lt-msg bad';return fm.textContent='양식에서 찾은 서명 자리와 개수를 확인했는지 체크해 주세요.'}
  S.n=Number($('#fN').value)||0;store(K,S);
  fm.className='lt-msg';fm.textContent='저장하는 중…';
  const form={id:editId,t,body:$('#fBody').value,ch:chs,multi:chs.length>1&&$('#fMulti').checked,aud:$('#fAud').value,who,keep:$('#fKeep').value,n:S.n};if(!editId)form.tpl=C.st.ok&&C.st.tpl?C.st.tpl:null;
  if(GRID&&!$('#fGrid').checked)form.grid=null;else if(GRID&&GRIDNEW&&$('#fGrid').checked)form.grid=GRID;
  try{const r=await A({a:'save',form});
   if(!r.ok){fm.className='lt-msg bad';return fm.textContent=r.msg}
   window.SGC.rosterSave(r.form.id,$('#fRoster').value.trim());if(!editId)await C.saved(r.form.id);
   const done=editId?'고쳤어요.':'만들었어요. 아래 4번에서 링크를 보내세요.';fm.textContent='';fill(null);const tm=$('#tpMsg');tm.className='lt-msg ok';tm.textContent=done;await load();open[r.form.id]=open[r.form.id]||0}
  catch(e){fm.className='lt-msg bad';fm.textContent=e.message}};
 /* 목록 */
 function render(){const box=$('#tcForms');
  if(!FORMS.length){box.innerHTML='<p class="lt-msg">아직 만든 서명 받기가 없어요. 위에서 만들어 보세요.</p>';return}
  box.innerHTML=FORMS.map(f=>`<div class="sg-form${f.open?'':' off'}" data-id="${f.id}"><div class="sg-fh"><b>${esc(f.t)}</b><span class="c">받은 서명 ${f.cnt}${f.n?' / '+f.n+'명':''}</span><span class="sg-tag${f.open?'':' off'}">${f.open?'받는 중':'마감'}</span></div>${f.tpl&&f.tpl.kind?`<p class="sg-ftp">📎 ${esc(f.tpl.name)} · ${f.tpl.mode==='roster'?'서명 자리 '+f.tpl.n+'줄'+(f.tpl.k>1?' × '+f.tpl.k+'칸':''):'한 사람에 한 장 · 서명 자리 '+f.tpl.k+'곳'}</p>`:''}
   <div class="lt-row"><button class="lt-btn go" data-a="copy" type="button">🔗 링크 복사</button><button class="lt-btn" data-a="qr" type="button">🔳 QR 크게</button><a class="lt-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="${esc(link(f))}" target="_blank" rel="noopener">열어 보기</a>
   <button class="lt-btn" data-a="view" type="button">✍️ 서명 보기</button><button class="lt-btn" data-a="print" type="button">🖨️ 인쇄</button><button class="lt-btn" data-a="doc" type="button">📄 ${f.tpl&&f.tpl.kind==='gsheet'?'구글 시트·파일에 넣기':'양식 파일에 넣기'}</button>
   <button class="lt-btn" data-a="edit" type="button">고치기</button><button class="lt-btn" data-a="open" type="button">${f.open?'마감하기':'다시 받기'}</button><button class="lt-btn" data-a="del" type="button">지우기</button></div>
   <div class="sg-view" hidden></div><div class="sg-dfbox" hidden></div></div>`).join('')}
 const rowsCache={};
 async function rows(f){const r=await A({a:'rows',f:f.id,img:true});if(!r.ok)throw new Error(r.msg);rowsCache[f.id]=r.rows;return r.rows}
 function latest(rs){const by={},extra=[];rs.forEach(r=>{if(r.no===''){extra.push(Object.assign({cnt:1},r));return}const o=by[r.no];by[r.no]=Object.assign({cnt:(o?o.cnt:0)+1},r)});return{by,extra}}
 function view(f,rs){const {by,extra}=latest(rs),RM=window.SGC.rosterMap(window.SGC.rosterText(f.id)),n=Math.max(f.n||0,...Object.keys(RM).map(Number),f.n?0:Math.max(0,...Object.keys(by).map(Number)));
  const miss=[];for(let i=1;i<=n;i++)if(!by[i])miss.push(RM[i]?i+'번 '+RM[i]:i);
  const nos=[...new Set([...Array.from({length:n},(_,i)=>i+1),...Object.keys(by).map(Number)])].sort((a,b)=>a-b);
  const cell=(r,no)=>r?`<div class="sg-cell"><div class="h"><b>${r.no!==''?r.no+'번 ':''}${esc(r.name)}</b>${r.ch?`<span>${esc(r.ch)}</span>`:''}</div>${r.img?`<img alt="${esc(r.name)} 서명" src="${r.img}">`:''}<div class="t">${esc(r.who)}${r.who?' · ':''}${fmt(r.at)}</div>${r.cnt>1?`<div class="r">${r.cnt}번 냄 · 마지막 것</div>`:''}</div>`:`<div class="sg-cell none"><div class="h"><b>${no}번${RM[no]?' '+esc(RM[no]):''}</b><span>아직</span></div></div>`;
  return `<p class="sg-miss">${n?(miss.length?`아직 안 낸 번호 <b>${miss.length}명</b>: ${esc(miss.join(', '))}`:'모두 냈어요! 🎉'):'학생 수를 적으면 아직 안 낸 번호를 알려 줘요.'}</p>
   <div class="sg-cells">${nos.map(no=>cell(by[no],no)).join('')}${extra.map(r=>cell(r)).join('')}</div>
   <p class="lt-msg">서명 그림 파일은 <a href="${esc($('#tcFolder').href)}" target="_blank" rel="noopener">드라이브 폴더</a>, 목록은 <a href="${esc($('#tcSheet').href)}" target="_blank" rel="noopener">기록 시트</a>(탭 이름 ${f.id})에도 있어요.</p>`}
 function printF(f,rs){const {by,extra}=latest(rs),RM=window.SGC.rosterMap(window.SGC.rosterText(f.id)),n=Math.max(f.n||0,...Object.keys(RM).map(Number));const nos=[...new Set([...Array.from({length:n},(_,i)=>i+1),...Object.keys(by).map(Number)])].sort((a,b)=>a-b);
  const tr=(r,no)=>r?`<tr><td>${r.no}</td><td>${esc(r.name)}</td><td>${esc(r.who)}</td><td>${esc(r.ch)}</td><td>${r.img?`<img src="${r.img}" alt="">`:''}</td><td>${fmt(r.at)}</td></tr>`:`<tr><td class="no">${no}</td><td>${esc(RM[no]||'')}</td><td></td><td></td><td class="no">미제출</td><td></td></tr>`;
  const p=$('#ltPrint');p.className='sg-pr';p.innerHTML=`<h1>${esc(f.t)}</h1><p class="m">받은 서명 ${rs.length?Object.keys(by).length+extra.length:0}명${n?' / '+n+'명':''} · 인쇄 ${fmt(Date.now())}</p>
   <table><thead><tr><th style="width:9%">번호</th><th style="width:16%">학생 이름</th><th style="width:16%">${esc(f.who||'서명한 분')}</th><th style="width:15%">고른 것</th><th>서명</th><th style="width:14%">받은 시각</th></tr></thead><tbody>${nos.map(no=>tr(by[no],no)).join('')}${extra.map(r=>tr(r)).join('')}</tbody></table>`;
  const imgs=[...p.querySelectorAll('img')];Promise.all(imgs.map(i=>i.complete?1:new Promise(o=>{i.onload=i.onerror=o}))).then(()=>setTimeout(()=>print(),80))}
 window.addEventListener('afterprint',()=>{const p=$('#ltPrint');p.className='';p.innerHTML=''});
 $('#tcForms').onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;const card=b.closest('.sg-form'),f=FORMS.find(x=>x.id===card.dataset.id),a=b.dataset.a;if(!f)return;
  if(a==='copy')return copyText(link(f),b);
  if(a==='qr')return showFull(qrSvg(link(f),'M'),f.t);
  if(a==='edit'){fill(f);$('#tcMake').scrollIntoView({behavior:'smooth'});return}
  const o=b.textContent;b.disabled=true;
  try{
   if(a==='view'){const v=card.querySelector('.sg-view');if(!v.hidden&&o.includes('닫기')){v.hidden=true;b.textContent='✍️ 서명 보기';return}
    b.textContent='불러오는 중…';v.innerHTML=view(f,await rows(f));v.hidden=false;b.textContent='서명 닫기';return}
   if(a==='doc'){const v=card.querySelector('.sg-dfbox');if(!v.hidden&&o.includes('닫기')){v.hidden=true;b.textContent='📄 양식 파일에 넣기';return}
    b.textContent='불러오는 중…';const rs=rowsCache[f.id]||await rows(f);const {by,extra}=latest(rs);const ctx={f,by,extra,esc,roster:window.SGC.rosterMap(window.SGC.rosterText(f.id))};const tp=f.tpl;let note='';
    if(tp&&tp.kind==='gsheet'){const r=await A({a:'peek',url:tp.url,gid:tp.gid});if(r.ok){Object.assign(ctx,{gsheet:{url:tp.url,gid:String(r.gid),title:r.title,tab:r.tab,vals:r.vals,merges:r.merges},kind:'gsheet',set:tp.set,
       place:async items=>{const q=await A({a:'place',f:f.id,url:tp.url,gid:String(r.gid),items});if(!q.ok)throw new Error(q.msg);return q},
       toSheet:async(set,seq)=>{const T0=window.SGD._t.gsT({vals:r.vals,merges:r.merges}).tables[0];const g=set.groups.map(G=>{const o=Object.assign({},G);if(G.pk)o.pkl=G.pk.map(c=>({c,label:window.SGD._t.pkLab(T0,set,c)}));return o});const q=await A({a:'tosheet',f:f.id,url:tp.url,gid:String(r.gid),hr:set.hr,map:g,seq:!!seq});if(!q.ok)throw new Error(q.msg);return q}})}
      else note='연결한 구글 시트를 읽지 못했어요: '+(r.msg||'')}
    else if(tp&&tp.kind){const fl=await window.SGC.tget(f.id);if(fl)Object.assign(ctx,{file:fl,mode:tp.mode,kind:tp.kind,set:tp.set});else note=`만들 때 연결한 양식 '${tp.name}'이 이 기기에는 없어요. 아래에서 그 파일을 다시 골라 주세요.`}
    window.SGD.mount(v,ctx);if(tp&&tp.kind)v.querySelector('.sg-dfh').insertAdjacentHTML('afterend',`<p class="sg-dftp">연결한 양식: <b>${esc(tp.name)}</b>${note?`<br><span class="bad">${esc(note)}</span>`:' — 만들 때 확인한 자리대로 넣어요.'}</p>`);v.hidden=false;b.textContent='파일 넣기 닫기';return}
   if(a==='print'){b.textContent='불러오는 중…';printF(f,rowsCache[f.id]||await rows(f));b.textContent=o;return}
   if(a==='open'){const r=await A({a:'save',form:Object.assign({},f,{open:!f.open})});if(!r.ok)throw new Error(r.msg);await load();return}
   if(a==='del'){if(!confirm(`'${f.t}' 서명 받기를 지울까요?\n모인 서명 그림 폴더는 드라이브 휴지통으로, 기록 시트의 탭은 지워져요.`)||!confirm('정말 지울까요? 되돌릴 수 없어요.'))return;
    const r=await A({a:'del',f:f.id});if(!r.ok)throw new Error(r.msg);window.SGC.rosterSave(f.id,'');window.SGC.tdel(f.id);await load();return}
  }catch(err){alert(err.message)}finally{b.disabled=false;if(b.isConnected&&b.textContent==='불러오는 중…')b.textContent=o}};
 fill(null);
 if(S.url&&key){msg('연결하는 중…');load()}else conn(false);
}

const k=P.get('k'),f=P.get('f'),d=P.get('d')||'';
if(k||f){if(idOk(k)&&/^[a-z0-9]{8}$/.test(f||'')&&(!d||domOk(d)))signer(k,d,f);
 else{$('#tcWrap').hidden=true;$('#sgWrap').hidden=false;$('#sgLoad').hidden=true;$('#sgErr').hidden=false;$('#sgErrM').textContent='링크가 잘못되었어요. 선생님께 링크를 다시 받아 주세요.'}}
else teacher();
})();
