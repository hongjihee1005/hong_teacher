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

/* 이름을 받지 않는 서명 받기(2026-12-23): 이미 배포한 Code.gs를 바꾸지 않도록 '보호자 칸' 이름 맨 앞의 보이지 않는 글자로 표시
   한 개 = 이름 안 받음, 두 개 = 이름 대신 고른 자리(위원장 등)로 구분. 서버에 보낼 때 enc, 받은 뒤 dec */
const NM='\u200b';
const enc=o=>{const x=Object.assign({},o);x.body=window.SGQ.pack(x.body,x.qs);delete x.qs;x.who=NM.repeat(x.nn||0)+(x.who||'');delete x.nn;return x};
const dec=o=>{if(!o)return o;if(o.body!=null){const u=window.SGQ.unpack(o.body);o.body=u.body;o.qs=u.qs}const w=String(o.who||''),m=/^\u200b*/.exec(w)[0].length;o.nn=Math.min(2,m);o.who=w.slice(m);return o};

/* ───────── 서명 패드 ───────── */
/* 손가락·펜은 칸을 누르면 화면 전체가 서명 칸(#sgFull)이 됨 — 작은 칸 밖을 건드려 페이지가 밀리던 것(2026-12-23). 마우스는 칸에 바로 씀.
   S는 쓴 그대로의 좌표, V는 화면에 보일 때의 배율·자리(크게 쓴 서명을 작은 칸에 맞춰 보여 줌) */
const PEN=5; /* 서명 굵기(화면 px) — 2026-12-23 선생님 요청으로 3 → 5, 저장 그림도 같은 비율로 */
function Pad(box){
 const cv=box.querySelector('canvas'),x=cv.getContext('2d'),F=$('#sgFull'),slot=$('#sgFullPad'),home=box.parentNode,mark=document.createComment('pad');
 let S=[],cur=null,pid=null,dpr=1,full=false,fw=0,sy=0,vp0='',t0=0,dn=null,h0=0,w0=0,warm=0,lastH=0,V={k:1,x:0,y:0},kind='mouse';
 home.insertBefore(mark,box);document.body.appendChild(F);
 /* 안드로이드 카카오톡(2026-12-23 선생님 녹화): 페이지를 내리면 위 주소줄·아래 단추 줄이 숨고, 큰 칸에서 첫 획을 아래로 그으면 다시 나오며 칸을 밀어냄.
    처음 화면 높이(두 줄이 보일 때)를 재어 두고, 숨어 있으면 서명 전에 한 번 쓸어내리게 해 두 줄이 먼저 나오게 함(warm = 남은 쓸기 횟수) */
 const KA=/KAKAOTALK/i.test(navigator.userAgent)&&/Android/i.test(navigator.userAgent);
 addEventListener('touchstart',()=>{if(!h0){h0=innerHeight;w0=innerWidth}},{capture:true,passive:true});
 const hid=()=>KA&&h0&&innerWidth===w0&&innerHeight>h0+20;
 const setWarm=n=>{warm=n;$('#sgWarm').hidden=!n};
 const say=t=>{const m=$('#sgFMsg');m.textContent=t;m.hidden=!t;clearTimeout(say.t);if(t)say.t=setTimeout(()=>{m.hidden=true},3500)};
 addEventListener('resize',()=>{const d=Math.abs(innerHeight-lastH);lastH=innerHeight;if(!full||innerWidth!==fw0)return;
  if(warm){if(!hid())setWarm(0);return}
  /* 획을 긋는 동안(또는 바로 뒤) 앱의 줄이 드나들어 칸이 밀리면 그 획은 지우고 알림 */
  if(d>20&&S.length&&(cur||Date.now()-lastUp<500)){if(cur){cur=null;pid=null}S.pop();draw();say('화면이 움직여 방금 쓴 획을 지웠어요. 이어서 다시 써 주세요.')}});
 let fw0=0,lastUp=0,wy=0;
 const box4=()=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;S.forEach(s=>s.forEach(p=>{a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}));return[a,b,c,d]};
 function view(w,h){V={k:1,x:0,y:0};if(!S.length)return;const[a,b,c,d]=box4();if(a>=0&&b>=0&&c<=w&&d<=h)return;
  const m=14,k=Math.min(1,(w-2*m)/Math.max(1,c-a),(h-2*m)/Math.max(1,d-b));V={k,x:(w-(c-a)*k)/2-a*k,y:(h-(d-b)*k)/2-b*k}}
 function size(){const r=cv.getBoundingClientRect();if(!r.width)return;dpr=Math.max(1,window.devicePixelRatio||1);cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);
  /* 큰 칸에서는 휴대폰을 돌릴 때(폭이 바뀔 때)만 자리를 다시 맞춤 — 주소창이 나오고 들어갈 때 쓴 획이 옮겨 가면 안 됨 */
  if(!full||Math.abs(r.width-fw)>2){view(r.width,r.height);fw=r.width}draw()}
 function line(ctx,s){if(!s.length)return;ctx.beginPath();ctx.moveTo(s[0][0],s[0][1]);
  if(s.length===1){ctx.lineTo(s[0][0]+.1,s[0][1]+.1)}else{for(let i=1;i<s.length-1;i++)ctx.quadraticCurveTo(s[i][0],s[i][1],(s[i][0]+s[i+1][0])/2,(s[i][1]+s[i+1][1])/2);const l=s[s.length-1];ctx.lineTo(l[0],l[1])}ctx.stroke()}
 function style(ctx,w){ctx.strokeStyle='#111';ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round'}
 function draw(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.setTransform(V.k*dpr,0,0,V.k*dpr,V.x*dpr,V.y*dpr);style(x,PEN/V.k);S.forEach(s=>line(x,s));box.classList.toggle('has',S.length>0)}
 const pt=e=>{const r=cv.getBoundingClientRect();const X=Math.min(r.width-2,Math.max(2,e.clientX-r.left)),Y=Math.min(r.height-2,Math.max(2,e.clientY-r.top));return[(X-V.x)/V.k,(Y-V.y)/V.k]};
 cv.addEventListener('pointerdown',e=>{kind=e.pointerType||'mouse';if(!full&&kind!=='mouse'){dn=e.pointerId;return}e.preventDefault();if(cur)return;if(warm){pid=e.pointerId;wy=e.clientY;return}
  try{cv.setPointerCapture(e.pointerId)}catch(_){}pid=e.pointerId;cur=[pt(e)];S.push(cur);draw()});
 cv.addEventListener('pointermove',e=>{if(!cur||e.pointerId!==pid)return;e.preventDefault();const l=e.getCoalescedEvents?e.getCoalescedEvents():[];(l.length?l:[e]).forEach(v=>cur.push(pt(v)));draw()});
 const up=e=>{if(!full&&dn===e.pointerId){dn=null;if(e.type==='pointerup')open();return}if(e.pointerId===pid){if(warm&&full&&!cur&&Math.abs(e.clientY-wy)>25)setTimeout(()=>{if(warm)setWarm(hid()?warm-1:0)},450);if(cur)lastUp=Date.now();cur=null;pid=null}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 /* 작은 칸: 누르든 바로 쓰기 시작하든 페이지는 밀리지 않고, 손을 떼면 큰 칸이 열림 */
 ['touchstart','touchmove','touchend'].forEach(t=>cv.addEventListener(t,e=>{if(e.cancelable)e.preventDefault()},{passive:false}));
 const VP=document.querySelector('meta[name=viewport]');
 function open(){full=true;t0=Date.now();fw=0;if(document.activeElement)document.activeElement.blur();sy=scrollY;slot.appendChild(box);F.hidden=false;document.documentElement.classList.add('sg-lock');
  /* 앱 안 브라우저(카카오톡 등)는 페이지가 맨 위일 때 아래로 긋는 획을 '당겨서 새로 고침·창 내리기'로 볼 수 있어 맨 위가 아닌 자리에 둠 */
  if(sy<2)scrollTo(0,2);
  fw0=innerWidth;lastH=innerHeight;say('');setWarm(0);if(hid()){scrollTo(0,Math.max(2,sy-200));setWarm(2)}
  if(VP){vp0=VP.content;VP.content=vp0+', maximum-scale=1, user-scalable=no'}
  try{history.pushState({sgFull:1},'')}catch(_){}size()}
 function shut(){if(!full)return;full=false;cur=null;pid=null;setWarm(0);mark.parentNode.insertBefore(box,mark.nextSibling);F.hidden=true;document.documentElement.classList.remove('sg-lock');if(VP)VP.content=vp0;scrollTo(0,sy);size()}
 /* 휴대폰의 '뒤로'(화면 끝 밀기)는 페이지를 떠나지 않고 큰 서명 칸만 닫음 */
 addEventListener('popstate',shut);
 $('#sgFOk').onclick=()=>{if(Date.now()-t0<350)return;shut();if(history.state&&history.state.sgFull)history.back()};
 $('#sgFClr').onclick=()=>{S=[];V={k:1,x:0,y:0};draw()};$('#sgFUndo').onclick=()=>{S.pop();draw()};
 /* 손가락을 떼었다 다시 댈 때 휴대폰이 두 번 누르기(확대)·밀기로 알아듣지 않게, 단추 말고는 모두 막음 */
 ['touchstart','touchmove','touchend','gesturestart','gesturechange','dblclick','contextmenu'].forEach(t=>F.addEventListener(t,e=>{if(e.cancelable&&(t==='touchmove'||!e.target.closest('button')))e.preventDefault()},{passive:false}));
 new ResizeObserver(size).observe(cv);size();
 return{
  clear(){S=[];size()},undo(){S.pop();size()},
  ink(){let n=0;S.forEach(s=>{for(let i=1;i<s.length;i++)n+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1])});return n},
  png(){let[a,b,c,d]=box4();
   const pad=8;a-=pad;b-=pad;c+=pad;d+=pad;const w=c-a,h=d-b,k=Math.min(2,600/w,300/h);
   const o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*k));o.height=Math.max(1,Math.round(h*k));const y=o.getContext('2d');
   y.scale(k,k);y.translate(-a,-b);style(y,Math.max(PEN,w/75,h/43));S.forEach(s=>line(y,s));return o.toDataURL('image/png')}}
}

/* ───────── 카카오톡 안에서 열렸을 때(2026-12-23) ─────────
   앱이 창 자체를 끌어내리는 동작은 웹페이지가 막을 수 없어 크롬·사파리로 여는 단추를 맨 위에 둠.
   kakaotalk://web/openExternal 은 카카오 공식 문서에 없는, 널리 쓰이는 주소라 안 될 때의 방법(메뉴·주소 복사)도 함께 */
function kakao(){
 const ua=navigator.userAgent;if(!/KAKAOTALK/i.test(ua))return;
 const and=/Android/i.test(ua),B=$('#sgKko'),u=location.href.split('#')[0];B.hidden=false;
 $('#sgKkoB').textContent=(and?'크롬':'사파리')+'에서 열어 서명하기';
 $('#sgKkoH').textContent=and?'열리지 않으면 화면 구석의 ⋮(더 보기)에서 \'다른 브라우저로 열기\'를 누르세요.':'열리지 않으면 화면 아래 공유 단추에서 \'Safari로 열기\'를 누르세요.';
 $('#sgKkoB').onclick=()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(u);
  if(and)setTimeout(()=>{if(!document.hidden)location.href='intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end'},1200)};
 $('#sgKkoC').onclick=async()=>{try{await navigator.clipboard.writeText(u);$('#sgKkoC').textContent='주소를 복사했어요'}catch(_){prompt('아래 주소를 복사해 주세요',u)}};
}
/* 주소 끝에 &test=1 을 붙이면 무엇이 움직이는지 화면에 적음(선생님이 화면을 찍어 보내면 원인을 앎) */
function probe(){
 if(!/[?&]test=1/.test(location.search))return;
 const b=document.createElement('div');b.id='sgProbe';document.body.appendChild(b);const n={밀림:0,크기:0,확대:0,끊김:0,획:0},vv=window.visualViewport;let y=scrollY,h=innerHeight,top0=window.screenY;
 const kk=/KAKAOTALK/i.test(navigator.userAgent)?'카카오톡':/Android/i.test(navigator.userAgent)?'안드로이드':/iPhone|iPad/i.test(navigator.userAgent)?'아이폰':'그 밖';
 const w=()=>{b.textContent=kk+' '+(/Android/i.test(navigator.userAgent)?'A':'i')+' · 획 '+n.획+' · 밀림 '+n.밀림+' · 크기 '+n.크기+' · 확대 '+n.확대+' · 끊김 '+n.끊김+' · y'+Math.round(scrollY)+' h'+innerHeight+(vv?' z'+vv.scale.toFixed(2)+' o'+Math.round(vv.offsetTop):'')+' s'+(window.screenY-top0)};
 addEventListener('scroll',()=>{if(Math.abs(scrollY-y)>1&&document.documentElement.classList.contains('sg-lock'))n.밀림++;y=scrollY;w()});
 addEventListener('resize',()=>{if(innerHeight!==h)n.크기++;h=innerHeight;w()});
 if(vv){let z=vv.scale;vv.addEventListener('resize',()=>{if(Math.abs(vv.scale-z)>.01)n.확대++;z=vv.scale;w()});vv.addEventListener('scroll',w)}
 addEventListener('pointercancel',()=>{n.끊김++;w()},true);addEventListener('pointerup',()=>{n.획++;w()},true);w();
}

/* ───────── 서명하는 화면 ───────── */
function signer(k,dom,fid){
 document.documentElement.classList.add('sg-signer');
 $('#tcWrap').hidden=true;$('#sgWrap').hidden=false;kakao();probe();
 const url=exec(k,dom),mark='hj-sign-done:'+k+':'+fid;
 const err=m=>{$('#sgForm').hidden=true;$('#sgDone').hidden=true;$('#sgErr').hidden=false;$('#sgErrM').textContent=m};
 let F=null,pad=null,busy=false,SQ=null;
 get(url+'?a=form&f='+encodeURIComponent(fid)).then(r=>{
  if(!r.ok)return err(r.msg||'서명 받기를 열지 못했어요.');
  F=dec(r.form);$('#sgLoad').hidden=true;
  document.title=F.t+' · 서명 받기';$('h1').textContent='✍️ '+F.t;
  $('#sgBody').textContent=F.body||'';$('#sgBody').hidden=!F.body;
  $('#sgKeep').textContent=F.keep||'';$('#sgKeep').hidden=!F.keep;
  $('#sgWhoL').textContent=F.who||'';$('#sgWhoBox').hidden=!F.who;
  const ch=$('#sgCh');ch.hidden=!(F.ch&&F.ch.length);ch.querySelector('.sg-chs').innerHTML=(F.ch||[]).map(c=>`<label><input type="${F.multi?'checkbox':'radio'}" name="sgc" value="${esc(c)}"> ${esc(c)}</label>`).join('');
  if(F.multi&&F.ch&&F.ch.length){$('#sgChH').textContent='해당하는 것을 모두 골라 주세요'}
  if(F.qs){$('#sgQs').hidden=false;SQ=window.SGQ.signer($('#sgQsB'),F.qs);$('#sgQsB').addEventListener('input',()=>{$('#sgMsg').textContent=''});$('#sgS2H').textContent='3. 아래 칸에 서명해 주세요'}
  if(F.aud==='staff'){$('#sgNoBox').hidden=true;$('#sgWhoBox').hidden=!F.who;$('#sgNameL').textContent=F.who?'학생 이름':'이름'}
  if(F.nn){const asks=F.aud!=='staff'||F.who,picks=F.ch&&F.ch.length;$('#sgNameBox').hidden=true;$('#sgS1H').hidden=!asks;if(!asks&&!picks&&!F.grid){$('#sgS1').hidden=true;$('#sgS2H').textContent=(F.qs?'2. ':'')+'아래 칸에 서명해 주세요';$('#sgQsH').textContent='1. 물음에 답해 주세요'}else if(!asks)$('#sgS2H').textContent='아래 칸에 서명해 주세요';if(F.nn===2)$('#sgChH').textContent='내 자리를 골라 주세요'}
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
  $('#sgDoneM').textContent=(info.no?info.no+'번 ':'')+[info.name,info.ch,info.at?fmt(info.at):''].filter(Boolean).join(' · ');
  $('#sgDoneI').src=info.png||'';$('#sgDoneI').hidden=!info.png}
 $('#sgAgain').onclick=()=>{if(GS){GS.row=-1;GS.cols=new Set();document.querySelectorAll('#sgGridT .sg-gc').forEach(x=>{x.classList.remove('on');x.textContent=''});document.querySelectorAll('#sgGridT tr.me').forEach(x=>x.classList.remove('me'));$('#sgName').value='';$('#sgNo').value=''}$('#sgDone').hidden=true;$('#sgForm').hidden=false;pad=pad||Pad($('#sgPad'));pad.clear()};
 $('#sgClear').onclick=()=>pad&&pad.clear();$('#sgUndo').onclick=()=>pad&&pad.undo();
 $('#sgSend').onclick=async()=>{if(busy||!pad)return;const m=$('#sgMsg');m.className='lt-msg bad';
  let name=$('#sgName').value.trim();const no=$('#sgNo').value.trim(),who=$('#sgWho').value.trim();let c=GS&&GS.G.pk?[...GS.cols].sort((a,b)=>a-b).map(i=>GS.G.h[i]).join(', '):[...document.querySelectorAll('[name=sgc]:checked')].map(x=>x.value).join(', ');
  if(GS&&GS.row<0)return m.textContent='위 표에서 내 칸을 눌러 주세요.';
  if(no&&!/^\d{1,3}$/.test(no))return m.textContent='번호는 숫자로 적어 주세요.';
  if(F.nn&&!name){if(F.aud!=='staff'&&!no)return m.textContent='번호를 적어 주세요.',$('#sgNo').focus();
   name=no?no+'번':F.nn===2&&c?c.slice(0,20):'이름 없음 '+Math.random().toString(36).slice(2,7).toUpperCase()}
  if(!name)return m.textContent=(F.aud==='staff'&&!F.who?'':'학생 ')+'이름을 적어 주세요.',$('#sgName').focus();
  if(F.who&&!who)return m.textContent=jo(F.who,'을','를')+' 적어 주세요.',$('#sgWho').focus();
  if(F.ch&&F.ch.length&&!c)return m.textContent=F.multi?'위에서 해당하는 것을 하나 넘게 골라 주세요.':'위에서 하나를 골라 주세요.';
  if(SQ){const b=SQ.bad();if(b)return m.textContent=b;c=SQ.get()}
  if(pad.ink()<40)return m.textContent='서명 칸에 서명해 주세요. (너무 짧으면 받지 않아요)';
  if(!$('#sgOk').checked)return m.textContent='위 내용을 읽었다는 칸에 표시해 주세요.';
  busy=true;const b=$('#sgSend');b.disabled=true;b.textContent='보내는 중…';m.className='lt-msg';m.textContent='';
  const png=pad.png();
  try{const r=await call(url,{a:'sign',f:fid,no,name,who:NM.repeat(F.nn||0)+who,ch:c,png});
   if(!r.ok){m.className='lt-msg bad';m.textContent=r.msg||'보내지 못했어요.'}
   else{const info={no:F.nn&&name===no+'번'?'':no,name:/^이름 없음 /.test(name)||name===c?'':name,ch:c,at:r.at,png};store(mark,info);done(info,false)}}
  catch(e){m.className='lt-msg bad';m.textContent='보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'}
  busy=false;b.disabled=false;b.textContent='서명 내기'};
}

/* ───────── 선생님 화면 ───────── */
function teacher(){
 const S=store(K)||{url:'',n:0};
 let key='';try{key=sessionStorage.getItem(KK)||localStorage.getItem(KK)||''}catch(e){}
 if(!S.n){try{const c=JSON.parse(localStorage.getItem('hj-class-v1')||'null');if(c&&c.count)S.n=Number(c.count)||0}catch(e){}}
 /* 처음 준비: 한 단계씩 (2026-12-09 선생님: '60대 교장 선생님도 바로') — ①에서 정한 비밀번호를 넣은 코드를 복사 */
 const codeWith=k=>k?window.SG_CODE.replace("const KEY = '여기에-관리-비밀번호';","const KEY = '"+k.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+"';"):window.SG_CODE;
 let wz=1;const WN=6;
 function wzShow(n){wz=Math.max(1,Math.min(WN,n));document.querySelectorAll('.sg-wz').forEach(d=>d.hidden=+d.dataset.s!==wz);
  document.querySelectorAll('#wzDots li').forEach((d,i)=>{d.classList.toggle('on',i+1===wz);d.classList.toggle('done',i+1<wz)});$('#wzNo').textContent=wz+' / '+WN;
  $('#wzPrev').disabled=wz===1;$('#wzNext').hidden=wz===WN;$('#tcCode').value=codeWith($('#wzPw').value.trim())}
 $('#wzPrev').onclick=()=>{wzShow(wz-1)};
 $('#wzNext').onclick=()=>{if(wz===1){const v=$('#wzPw').value.trim();if(v.length<8){$('#wzPwM').className='sg-wzm bad';$('#wzPwM').textContent='8글자 넘게 적어 주세요.';$('#wzPw').focus();return}$('#tcKey').value=v}
  wzShow(wz+1);$('#tcSetup').scrollIntoView({behavior:'smooth',block:'start'})};
 $('#wzPw').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#wzNext').click()}});
 $('#wzPw').oninput=()=>{const n=$('#wzPw').value.trim().length;$('#wzPwM').className='sg-wzm'+(n&&n<8?' bad':'');$('#wzPwM').textContent=n&&n<8?`지금 ${n}글자예요. 8글자 넘게 적어 주세요.`:'잊지 않게 수첩에 적어 두세요.'};
 $('#wzEye').onclick=()=>{const i=$('#wzPw'),sh=i.type==='password';i.type=sh?'text':'password';$('#wzEye').textContent=sh?'🙈 가리기':'👁 보기'};
 $('#tcCopy').onclick=e=>{const k=$('#wzPw').value.trim();if(k.length<8){wzShow(1);$('#wzPwM').className='sg-wzm bad';$('#wzPwM').textContent='먼저 비밀번호를 정해 주세요.';return}copyText(codeWith(k),e.currentTarget)};
 $('#wzGoConn').onclick=()=>{const k=$('#wzPw').value.trim();if(k)$('#tcKey').value=k;$('#tcUrl').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>$('#tcUrl').focus(),400)};
 $('#wzHave').onclick=()=>{$('#tcSetup').hidden=true;$('#tcFirst').hidden=true;$('#tcUrl').focus()};
 wzShow(1);
 $('#tcUrl').value=S.url||'';$('#tcKey').value=key;$('#tcRem').checked=!!(()=>{try{return localStorage.getItem(KK)}catch(e){}})();
 $('#fN').value=S.n||'';
 let FORMS=[],open={};
 const parse=u=>{const m=/script\.google\.com\/(?:a\/macros\/([a-z0-9.-]+)|macros)\/s\/([\w-]{20,140})\/(?:exec|dev)/i.exec(u||'');return m?{k:m[2],d:m[1]||''}:null};
 const link=f=>{const p=parse(S.url);return new URL('index.html?k='+p.k+(p.d?'&d='+p.d:'')+'&f='+f.id,location.href).href};
 const msg=(t,c)=>{const m=$('#tcMsg');m.textContent=t;m.className='lt-msg'+(c?' '+c:'')};
 async function A(d){const p=parse(S.url);if(!p)throw new Error('웹 앱 주소가 올바르지 않아요.');const q=Object.assign({key},d);if(q.form)q.form=enc(q.form);const r=await call(exec(p.k,p.d),q);if(r.forms)r.forms.forEach(dec);if(r.form)dec(r.form);if(r.rows)r.rows.forEach(x=>{dec(x);if(x.nn&&x.no!==''&&x.name===x.no+'번')x.name=''});return r}
 function conn(on){$('#tcMain').hidden=!on;if(on){$('#tcBack').hidden=true;$('#tcShowSetup').hidden=true;$('#tcConnH').textContent='2. 연결'}$('#tcSetup').hidden=on;$('#tcOut').hidden=!on;$('#tcGo').textContent=on?'다시 연결':'연결하기';
  $('#tcBar').hidden=!on;$('#tcConn').hidden=on;$('#tcSet').setAttribute('aria-expanded','false');if(on)$('#tcKnow').open=false;if(!on)$('#tcV2').hidden=true}
 $('#tcSet').onclick=()=>{const h=!$('#tcConn').hidden;$('#tcConn').hidden=h;$('#tcSet').setAttribute('aria-expanded',String(!h));if(!h)$('#tcConn').scrollIntoView({behavior:'smooth'})};
 $('#tcKey').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#tcGo').click()}});
 $('#tcUrl').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#tcKey').focus()}});
 $('#tcEye').onclick=()=>{const i=$('#tcKey'),sh=i.type==='password';i.type=sh?'text':'password';$('#tcEye').setAttribute('aria-label',sh?'비밀번호 가리기':'비밀번호 보이기')};
 $('#tcV2Copy').onclick=e=>copyText(codeWith(key),e.currentTarget);
 $('#tcGo').onclick=async()=>{const u=$('#tcUrl').value.replace(/\s+/g,''),kk=$('#tcKey').value.trim();$('#tcUrl').value=u;
  if(/googleusercontent\.com/i.test(u))return msg('이 주소는 웹 앱을 연 뒤 바뀐 주소예요. Apps Script의 [배포] → [배포 관리]에서 \'웹 앱 URL\'(script.google.com/macros/s/…/exec)을 복사해 붙여 넣어 주세요.','bad');
  if(!parse(u))return msg('웹 앱 주소를 붙여 넣어 주세요. https://script.google.com/macros/s/…/exec 꼴이에요.','bad');
  if(!kk)return msg('Code.gs 맨 위에 적은 관리 비밀번호를 넣어 주세요.','bad');
  S.url=u;key=kk;store(K,S);
  try{sessionStorage.setItem(KK,kk);if($('#tcRem').checked)localStorage.setItem(KK,kk);else localStorage.removeItem(KK)}catch(e){}
  msg('연결하는 중…');await load()};
 $('#tcOff').onclick=()=>{if(!confirm('이 기기에서 연결 정보(주소·비밀번호)를 지울까요? 드라이브에 모인 서명은 그대로 남아요.'))return;
  S.url='';key='';store(K,S);try{sessionStorage.removeItem(KK);localStorage.removeItem(KK)}catch(e){}
  $('#tcUrl').value='';$('#tcKey').value='';conn(false);msg('연결을 끊었어요.')};
 let lastLoad=0;
 async function load(){try{const r=await A({a:'list'});
   if(!r.ok){conn(false);return msg(r.msg||'연결하지 못했어요.','bad')}
   FORMS=r.forms;S.v=r.v||1;$('#tcFolder').href=r.folder;$('#tcSheet').href=r.sheet;conn(true);$('#tcV2').hidden=S.v>=5;msg('연결됐어요.','ok');lastLoad=Date.now();render();if(!FORMS.length&&$('#tcMake').hidden)openMake()}
  catch(e){conn(false);msg(e.message+' (주소·배포 설정을 확인해 주세요)','bad')}}
 /* 만들기·고치기 */
 const chSel=$('#fChS'),whoSel=$('#fWhoS');
 const CHS=['','동의, 동의하지 않음','참석, 불참','신청, 신청 안 함'];
 const sync=()=>{const st=$('#fAud').value==='staff',who=whoSel.value==='x'?$('#fWho').value.trim()||'보호자 이름':whoSel.value;
  $('#fNL').textContent=st?'서명할 사람 수':'우리 반 학생 수';document.querySelector('label[for=fRoster]').textContent=st&&!who?'명단 (고르면 좋아요 · 이 기기에만 저장)':'학생 명단 (고르면 좋아요 · 이 기기에만 저장)';
  $('#fGridL').hidden=!GRID;if(GRID)$('#fGridT').textContent=` — 표의 ${GRID.rows.length}줄${GRID.pk?' × 고를 칸 '+GRID.h.length+'개':''}. 링크를 받은 사람은 표에 적힌 이름을 볼 수 있어요.`;
  $('#fCh').hidden=chSel.value!=='x';$('#fMultiL').hidden=!chSel.value||chSel.value==='q';$('#fQs').hidden=$('#fQsN').hidden=chSel.value!=='q';
  const pq=chSel.value==='q'?QE.get().qs:[];
  /* 미리 보기: 서명하는 화면에 나올 칸 */
  const chs=(chSel.value==='q'?'':chSel.value==='x'?$('#fCh').value:chSel.value).split(/[,，]/).map(x=>x.trim()).filter(Boolean),multi=$('#fMulti').checked&&chs.length>1;
  const box=l=>`<div class="f"><span>${esc(l)}</span><i></i></div>`;
  $('#fPv').innerHTML=`<b class="t">${esc($('#fT').value.trim()||'제목')}</b>${(()=>{const bd=$('#fBody').value.trim();return bd?`<p class="bd">${esc(bd.length>90?bd.slice(0,90)+'…':bd)}</p>`:''})()}<div class="fs">${st?'':box('번호')}${$('#oName').checked?box(st&&!who?'이름':'학생 이름'):''}${who?box(who):''}</div>`+
   (chs.length?`<div class="c">${chs.map(c=>`<span>${multi?'☐':'○'} ${esc(c)}</span>`).join('')}</div>`:'')+pq.map((q,i)=>`<div class="sq-p"><b>${i+1}. ${esc(q.q||'물음')}</b>${q.i?`<small>${q.i[0]+1}번에서 '${esc(pq[q.i[0]].o[q.i[1]]||'')}'일 때만 나와요</small>`:''}${q.t?'<i></i>':`<div class="c">${q.o.map(o=>`<span>${q.m?'☐':'○'} ${esc(o)}</span>`).join('')}</div>`}</div>`).join('')+`<div class="pad">✍️ 여기에 서명</div><div class="go">서명 내기</div>`};
 const QE=window.SGQ.editor($('#fQs'),()=>{if(chSel.value==='q')sync()});
 const optsFromHidden=()=>{$('#oNo').checked=$('#fAud').value!=='staff';$('#oWho').checked=!!whoSel.value;
  const v=chSel.value;document.querySelectorAll('[name=oCh]').forEach(x=>x.checked=x.value===v);
  const stu=$('#oNo').checked||$('#oWho').checked;document.querySelectorAll('[name=sgAud]').forEach(x=>x.checked=x.value===(stu?'':'staff'));document.body.classList.toggle('sg-staff',!stu)};
 const optsToHidden=()=>{$('#fAud').value=$('#oNo').checked?'':'staff';if(!$('#oWho').checked)whoSel.value='';else if(!whoSel.value)whoSel.value='보호자 이름';
  const r=document.querySelector('[name=oCh]:checked');chSel.value=r?r.value:'';const stu=$('#oNo').checked||$('#oWho').checked;document.querySelectorAll('[name=sgAud]').forEach(x=>x.checked=x.value===(stu?'':'staff'));document.body.classList.toggle('sg-staff',!stu);sync()};
 const setAud=v=>{$('#fAud').value=v;optsFromHidden()};
 $('#oName').onchange=()=>sync();
 ['#oNo','#oWho'].forEach(i=>$(i).onchange=optsToHidden);document.querySelectorAll('[name=oCh]').forEach(x=>x.onchange=()=>{if(x.value==='q')QE.start();optsToHidden();if(x.value==='x')$('#fCh').focus();if(x.value==='q'){const t=$('#fQs textarea');if(t)t.focus()}});
 $('#fCh').oninput=$('#fMulti').onchange=$('#fT').oninput=$('#fBody').oninput=sync;
 /* 누가 서명하나요: 알맞게 미리 골라 줌(그다음 체크로 바꿀 수 있음) */
 document.querySelectorAll('[name=sgAud]').forEach(x=>x.onchange=()=>{const t=x.value==='staff';$('#oNo').checked=!t;$('#oWho').checked=!t;
  const r=document.querySelector('[name=oCh]:checked');if(t&&r&&r.value==='동의, 동의하지 않음')document.querySelector('[name=oCh][value=""]').checked=true;if(!t&&(!r||!r.value))document.querySelector('[name=oCh][value="동의, 동의하지 않음"]').checked=true;
  optsToHidden();exRender()});
 let GRID=null,GRIDNEW=false;
 let editId='';
 const fmsg=(t,c)=>{const fm=$('#fMsg');fm.className='lt-msg'+(c?' '+c:'');fm.textContent=t};
 const C=window.SGC.init({A,esc,$,getV:()=>S.v,fmsg,prefill(g){
   if(g.title)$('#fT').value=g.title;if(g.n)$('#fN').value=g.n;
   const ch=(g.ch||[]).join(', ');chSel.value=CHS.includes(ch)?ch:'x';$('#fCh').value=chSel.value==='x'?ch:'';QE.set(g.qs||[]);if(g.qs&&g.qs.length)chSel.value='q';
   whoSel.value=g.who?'보호자 이름':'';if(g.names&&g.names.length){$('#fRoster').value=g.names.filter(x=>x.name).map(x=>(x.no!=null?x.no+' ':'')+x.name).join('\n')}if(g.multi!=null)$('#fMulti').checked=!!g.multi;
   setAud(g.aud==='staff'?'staff':'');$('#oName').checked=true;GRID=g.grid||null;GRIDNEW=true;$('#fGrid').checked=!!(GRID&&$('#fAud').value==='staff');sync();exRender()}});
 function fill(f){editId=f?f.id:'';$('#fT').value=f?f.t:'';$('#fBody').value=f?f.body:'';$('#fRoster').value=f?window.SGC.rosterText(f.id):'';$('#fMore').open=!!$('#fRoster').value.trim();if(f)C.edit();else C.reset();
  const ch=f?f.ch.join(', '):'동의, 동의하지 않음';chSel.value=CHS.includes(ch)?ch:'x';$('#fCh').value=chSel.value==='x'?ch:'';QE.set(f&&f.qs||[]);if(f&&f.qs)chSel.value='q';
  const who=f?f.who:'보호자 이름';whoSel.value=['','보호자 이름'].includes(who)?who:'x';$('#fWho').value=whoSel.value==='x'?who:'';
  $('#fKeep').value=f?f.keep:'이 서명은 확인하는 데에만 쓰고, 학년이 끝나면 지웁니다.';if(f&&f.n)$('#fN').value=f.n;
  $('#fSave').textContent=f?'고친 것 저장':'서명 받기 만들기';$('#fMulti').checked=!!(f&&f.multi);$('#oName').checked=!(f&&f.nn);setAud(f?f.aud||'':'');GRID=f&&f.gl?{rows:{length:f.gl},h:[]}:null;GRIDNEW=false;$('#fGrid').checked=!!GRID;$('#fCancel').hidden=!f;sync()}
 $('#fCancel').onclick=()=>closeMake();
 /* 예시로 채우기 (2026-12-09 선생님 요청: 더 쉽게) */
 const EX={'':[
   {t:'현장 체험 학습 참가 동의서',b:'○월 ○일(○) ○학년 현장 체험 학습(장소: ○○)에 자녀가 참가하는 것에 동의하시면 아래에 서명해 주세요.',ch:'동의, 동의하지 않음'},
   {t:'가정통신문 확인',b:'보내 드린 가정통신문(○○ 안내)을 읽으셨으면 아래에 서명해 주세요.',ch:''},
   {t:'방과후 학교 신청',b:'○○ 방과후 학교 프로그램에 신청하시면 \'신청\'을 고르고 서명해 주세요.',ch:'신청, 신청 안 함'},
   {t:'유상 우유급식 희망 조사',b:'○○○○학년도 유상 우유급식 희망 여부를 조사합니다. 자녀의 의견을 들어 답하고 서명해 주세요. (조사 기간: ○월 ○일 ~ ○월 ○일)',ch:'q',qs:[{q:'유상 우유급식에 참여하시겠습니까?',o:['예','아니요']},{q:'참여하신다면 어떤 종류를 희망하십니까?',o:['일반 흰우유','백색시유 순환급식','백색시유 순환 + 기타 유제품'],i:[0,0]}]},
   {t:'개인 정보 수집·이용 동의서',b:'○○ 활동을 위해 학생 이름·사진을 수집·이용합니다. 수집 항목: ○○ / 이용 목적: ○○ / 보관 기간: ○○. 동의 여부를 고르고 서명해 주세요.',ch:'동의, 동의하지 않음'}],
  staff:[
   {t:'교직원 연수 참석 확인',b:'○월 ○일(○) ○○ 연수에 참석하신 선생님은 아래에 서명해 주세요.',ch:''},
   {t:'협의회 회의록 확인',b:'○월 ○일 ○○ 협의회 회의록을 확인하셨으면 서명해 주세요.',ch:''},
   {t:'동아리 활동 참석',b:'참석하신 날짜를 모두 고르고 서명해 주세요.',ch:'x',multi:1},
   {t:'업무 확인',b:'○○ 업무 안내를 확인하셨으면 서명해 주세요.',ch:''}]};
 function exRender(){const a=$('#fAud').value==='staff'?'staff':'';$('#fEx').hidden=!!C.st.kind;$('#fEx').innerHTML='<span>예시</span>'+EX[a].map((x,i)=>`<button class="lt-btn" type="button" data-x="${i}">${esc(x.t)}</button>`).join('')}
 $('#fEx').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=EX[$('#fAud').value==='staff'?'staff':''][+b.dataset.x];
  if(($('#fT').value.trim()||$('#fBody').value.trim())&&!confirm('제목과 안내 글을 예시로 바꿀까요?'))return;
  $('#fT').value=x.t;$('#fBody').value=x.b;chSel.value=x.ch;QE.set(x.qs||[]);if(x.ch==='x'){$('#fCh').value='10월 1일, 10월 8일, 10월 15일'}$('#fMulti').checked=!!x.multi;optsFromHidden();sync();$('#fBody').focus();
  fmsg('예시를 넣었어요. ○ 표시를 우리 학교·반에 맞게 고쳐 주세요.','ok')};
 function openMake(f,dup){$('#tcMake').hidden=false;$('#tcNew').hidden=true;fill(f||null);
  if(dup){editId='';$('#fT').value=f.t+' (복사)';$('#fSave').textContent='서명 받기 만들기';$('#fCancel').hidden=true;DUP=f;$('#tcMakeH').textContent='복사해서 새로 만들기';$('#tpH3').textContent='새 서명 받기 내용 (복사한 것)';
   if(f.gl){const q=parse(S.url);get(exec(q.k,q.d)+'?a=form&f='+f.id).then(r=>{if(r.ok&&r.form.grid){GRID=r.form.grid;GRIDNEW=true;$('#fGrid').checked=true;sync()}}).catch(()=>{})}}
  else{DUP=null;$('#tcMakeH').textContent=f?'고치기: '+f.t:'새 서명 받기 만들기'}
  exRender();setTimeout(()=>$('#tcMake').scrollIntoView({behavior:'smooth',block:'start'}),30)}
 function closeMake(){fill(null);DUP=null;$('#tcMake').hidden=true;$('#tcNew').hidden=false}
 let DUP=null;
 $('#tcNew').onclick=()=>openMake();$('#tcMakeX').onclick=()=>closeMake();
 $('#tcRe').onclick=async e=>{const b=e.currentTarget;b.disabled=true;await load();b.disabled=false};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!$('#tcMain').hidden&&Date.now()-lastLoad>20000)load()});
 $('#fSave').onclick=async()=>{const t=$('#fT').value.trim(),fm=$('#fMsg');if(!t){fm.className='lt-msg bad';return fm.textContent='제목을 적어 주세요.'}
  const isQ=chSel.value==='q',qg=isQ?QE.get():null,qerr=isQ?window.SGQ.check(qg.qs):'';if(qerr){fm.className='lt-msg bad';return fm.textContent=qerr}
  const chs=(isQ?'':chSel.value==='x'?$('#fCh').value:chSel.value).split(/[,，]/).map(s=>s.trim()).filter(Boolean);
  if(chs.length===1){fm.className='lt-msg bad';return fm.textContent='고르는 칸은 둘 넘게 적어 주세요(쉼표로 나눔).'}
  const who=whoSel.value==='x'?$('#fWho').value.trim():whoSel.value;
  if(!editId&&!$('#tpOkL').hidden&&!$('#tpOk').checked){fm.className='lt-msg bad';return fm.textContent='양식에서 찾은 서명 자리와 개수를 확인했는지 체크해 주세요.'}
  const aud=$('#fAud').value,useGrid=!!(GRID&&$('#fGrid').checked);
  if((S.v||1)<4&&(aud==='staff'||useGrid||(chs.length>1&&$('#fMulti').checked))){fm.className='lt-msg bad';fm.innerHTML=`선생님 Apps Script 코드가 옛것(버전 ${S.v||1})이라 <b>${[aud==='staff'?'교사·어른용(이름만)':'',chs.length>1&&$('#fMulti').checked?'여러 개 고르기':'',useGrid?'표 보여 주기':''].filter(Boolean).join('·')}</b> 기능이 저장되지 않아요. 화면 맨 위 노란 안내대로 새 코드를 붙여 넣고 새 버전으로 배포한 뒤, 이 화면을 새로 고침하고 다시 눌러 주세요.`;$('#tcV2').hidden=false;$('#tcV2').scrollIntoView({behavior:'smooth'});return}
  /* 이름을 받지 않을 때: 양식이 이름 줄로 되어 있으면 누구 서명인지 알 수 없음 */
  const tp0=editId?(FORMS.find(x=>x.id===editId)||{}).tpl:C.st.ok&&C.st.tpl?C.st.tpl:DUP&&DUP.tpl,isC=!!(tp0&&tp0.set&&(tp0.set.groups||[]).some(window.SGD._t.isCol));
  const nn=$('#oName').checked?0:isC&&chs.length?2:1;
  if(nn&&tp0&&tp0.kind&&tp0.mode==='roster'&&!isC&&!useGrid&&aud==='staff'){fm.className='lt-msg bad';return fm.textContent='이 양식은 이름 줄에 맞춰 서명을 넣어요. 이름이나 번호 가운데 하나는 받아 주세요.'}
  S.n=Number($('#fN').value)||0;store(K,S);
  fm.className='lt-msg';fm.textContent='저장하는 중…';
  const form={id:editId,t,body:$('#fBody').value,ch:chs,multi:chs.length>1&&$('#fMulti').checked,aud:$('#fAud').value,who,nn,keep:$('#fKeep').value,n:S.n};if(!editId)form.tpl=C.st.ok&&C.st.tpl?C.st.tpl:DUP&&DUP.tpl?DUP.tpl:null;
  form.qs=isQ?qg.qs:null;
  const was0=editId?FORMS.find(x=>x.id===editId):null;
  if(was0&&was0.cnt&&JSON.stringify(was0.qs||null)!==JSON.stringify(form.qs)&&!confirm('이미 받은 답이 있어요. 문항이나 보기를 바꾸면 앞서 받은 답과 맞지 않을 수 있어요. 그래도 저장할까요?')){fm.textContent='';return}
  /* 양식에서 찾은 V표 자리를 고친 문항 차례에 맞춤 */
  {const base=editId?(was0||{}).tpl:form.tpl;if(base&&base.kind&&base.mode==='each'&&(isQ||base.set&&base.set.sv)){const s=Object.assign({},base.set||{});
    if(base.kind==='pdf'){if(isQ)s.sv=window.SGQ.remap(s.sv,qg.map);else{delete s.sv;delete s.tx}}
    else if(base.kind==='hwpx'&&isQ){const os=s.sr;s.sr=qg.map.map(m=>{if(!os)return[m.r,m.ro];const o=m.r!=null?os[m.r]:null;return o&&o[0]!=null?[o[0],m.ro.map(k=>k==null||o[1][k]==null?null:o[1][k])]:[null,m.ro.map(()=>null)]})}
    form.tpl=Object.assign({},base,{set:s});if(JSON.stringify(s).length>2900){fm.className='lt-msg bad';return fm.textContent='문항과 자리가 너무 많아 저장할 수 없어요. 문항을 줄여 주세요.'}}}
  {const pb=window.SGQ.pack(form.body,form.qs),by=new TextEncoder().encode(JSON.stringify([pb,form.tpl||null,form.keep])).length;if(pb.length>3000||by>8300){fm.className='lt-msg bad';return fm.textContent='안내 글과 문항이 너무 길어요. 안내 글을 줄이거나 문항을 나눠 주세요.'}}
  if(GRID&&!$('#fGrid').checked)form.grid=null;else if(GRID&&GRIDNEW&&$('#fGrid').checked)form.grid=GRID;
  try{const r=await A({a:'save',form});
   if(!r.ok){fm.className='lt-msg bad';return fm.textContent=r.msg}
   window.SGC.rosterSave(r.form.id,$('#fRoster').value.trim());if(!editId){await C.saved(r.form.id);if(DUP&&!(C.st.ok&&C.st.file)){const fl=await window.SGC.tget(DUP.id);if(fl)await window.SGC.tput(r.form.id,fl).catch(()=>{})}}
   const was=editId;fm.textContent='';closeMake();await load();
   const card=document.querySelector(`.sg-form[data-id="${r.form.id}"]`);if(card){card.classList.add('new');const n=document.createElement('p');n.className='sg-newm';n.textContent=was?'고쳤어요.':'만들었어요! 이제 아래에서 링크를 보내거나 QR을 띄워 주세요.';card.querySelector('.sg-fh').after(n);if(!was){card.querySelector('.sg-sendp').hidden=false;card.querySelector('[data-a=send]').setAttribute('aria-expanded','true')}card.scrollIntoView({behavior:'smooth',block:'center'})}}
  catch(e){fm.className='lt-msg bad';fm.textContent=e.message}};
 /* 목록 */
 function render(){const box=$('#tcForms');
  if(!FORMS.length){box.innerHTML='<p class="sg-empty">아직 만든 서명 받기가 없어요. 만들면 여기에 모여요.</p>';return}
  box.innerHTML=FORMS.map(f=>{const gs=f.tpl&&f.tpl.kind==='gsheet';
   return `<div class="sg-form${f.open?'':' off'}" data-id="${f.id}"><div class="sg-fh"><b>${esc(f.t)}</b><span class="sg-tag aud${f.aud==='staff'&&!f.who?' t':''}">${f.aud==='staff'?(f.who?'👧 '+(f.nn?'':'이름·')+esc(f.who):f.nn?'🧑‍🏫 이름 없이':'🧑‍🏫 이름만'):'👧 번호'+(f.nn?'':'·이름')+(f.who?'·'+esc(f.who):'')}${f.qs?' · 문항 '+f.qs.length+'개':f.ch&&f.ch.length?' · 고르기':''}</span><span class="sg-tag${f.open?'':' off'}">${f.open?'받는 중':'마감'}</span></div>
   ${prog(f)}
   ${f.tpl&&f.tpl.kind?`<p class="sg-ftp">📎 ${esc(f.tpl.name)} · ${f.tpl.mode==='roster'?'서명 자리 '+f.tpl.n+(f.tpl.set&&(f.tpl.set.groups||[]).some(window.SGD._t.isCol)?'칸':'줄')+(f.tpl.k>1?' × '+f.tpl.k+'칸':''):'한 사람에 한 장 · 서명 자리 '+f.tpl.k+'곳'}</p>`:''}
   <div class="sg-acts">
    <button class="lt-btn go" data-a="send" type="button" aria-expanded="false">🔗 보내기</button><button class="lt-btn" data-a="view" type="button" aria-expanded="false">✍️ 서명 보기</button><button class="lt-btn" data-a="doc" type="button" aria-expanded="false">${gs?'📊 시트에 서명 넣기':f.tpl&&f.tpl.kind?'📄 파일에 서명 넣기':'📄 파일로 받기'}</button></div>
   <div class="sg-pan sg-sendp" hidden><p>서명할 분에게 링크를 보내거나, 교실 화면에 QR을 띄워 주세요.</p><div class="lt-row"><button class="lt-btn go" data-a="copy" type="button">🔗 링크 복사</button><button class="lt-btn" data-a="msg" type="button">💬 안내문과 함께 복사</button><button class="lt-btn" data-a="qr" type="button">🔳 QR 크게 보기</button><a class="lt-btn" href="${esc(link(f))}" target="_blank" rel="noopener">👀 서명 화면 미리 보기</a></div></div>
   <div class="sg-view" hidden></div><div class="sg-dfbox" hidden></div>
   <div class="sg-amore"><span class="sg-amh">이 서명 받기 관리</span><div class="lt-row"><button class="lt-btn" data-a="print" type="button">🖨️ 서명 모아 인쇄</button><button class="lt-btn" data-a="edit" type="button">✏️ 고치기</button><button class="lt-btn" data-a="dup" type="button">📑 복사해서 새로 만들기</button><button class="lt-btn" data-a="open" type="button">${f.open?'⏸ 마감하기':'▶ 다시 받기'}</button><span class="sg-gap"></span><button class="lt-btn bad" data-a="del" type="button">🗑 서명 받기 지우기</button></div></div></div>`}).join('')}
 function prog(f){const pc=f.n?Math.min(100,Math.round(f.cnt/f.n*100)):0;return `<div class="sg-prog"><span class="c">받은 서명 <b>${f.cnt}</b>${f.n?' / '+f.n+'명':'명'}</span>${f.n?`<span class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${f.n}" aria-valuenow="${f.cnt}" aria-label="받은 서명"><i style="width:${pc}%"></i></span><span class="p">${f.cnt>=f.n?'모두 받았어요 🎉':'아직 '+(f.n-f.cnt)+'명'}</span>`:''}</div>`}
 const rowsCache={};
 async function rows(f){const r=await A({a:'rows',f:f.id,img:true});if(!r.ok)throw new Error(r.msg);rowsCache[f.id]=r.rows;return r.rows}
 const nk=s=>String(s||'').replace(/\s+/g,'');
 function latest(rs,f){const by={},extra=[],at={},old=[],more=[];
  /* 여러 칸 고르기(연수 1차·2차 등): 같은 사람이라도 고른 칸이 다르면 앞의 서명도 살려 파일에 넣음(more). 같은 칸을 다시 내면 마지막 것만. */
  if(f&&f.multi){const last={};rs.forEach(r=>{const k=(r.no!==''?'n'+r.no:'m'+nk(r.name))+'|'+String(r.ch||'').replace(/\s+/g,'');const o=last[k];if(o)old.push(o);last[k]=r});
   rs=rs.filter(r=>Object.values(last).includes(r));}
  rs.forEach(r=>{if(r.no===''){const k=nk(r.name),i=at[k];if(i===undefined){at[k]=extra.length;extra.push(Object.assign({cnt:1},r))}else{(f&&f.multi?more:old).push(extra[i]);extra[i]=Object.assign({cnt:extra[i].cnt+1},r)}return}
  const o=by[r.no];if(o)(f&&f.multi?more:old).push(o);by[r.no]=Object.assign({cnt:(o?o.cnt:0)+1},r)});old.sort((a,b)=>a.at-b.at);return{by,extra,old,more}}
 function view(f,rs){const {by,extra,old}=latest(rs,f),RM=window.SGC.rosterMap(window.SGC.rosterText(f.id)),byName=!Object.keys(by).length&&(f.aud==='staff'||extra.length>0);
  let n=Math.max(f.n||0,...Object.keys(RM).map(Number),f.n?0:Math.max(0,...Object.keys(by).map(Number))),miss=[],nos;
  if(byName){const got=new Set(extra.map(r=>nk(r.name))),names=Object.values(RM).filter(Boolean);nos=[];
   if(names.length){n=Math.max(n,names.length);miss=names.filter(x=>!got.has(nk(x)))}else miss=Array.from({length:Math.max(0,(f.n||0)-extra.length)},()=>'')}
  else{for(let i=1;i<=n;i++)if(!by[i])miss.push(RM[i]?i+'번 '+RM[i]:i);nos=[...new Set([...Array.from({length:n},(_,i)=>i+1),...Object.keys(by).map(Number)])].sort((a,b)=>a-b)}
  const named=miss.filter(Boolean);
  const dl=r=>r.fid?`<button class="sg-rdel" type="button" data-a="delr" data-fid="${esc(r.fid)}" aria-label="${esc((r.no!==''?r.no+'번 ':'')+r.name)} 서명 지우기">🗑 지우기</button>`:'';
  const cell=(r,no,isOld)=>r?`<div class="sg-cell${isOld?' old':''}"><div class="h"><b>${r.no!==''?r.no+'번 ':''}${esc(r.name)}</b>${r.ch&&r.ch!==r.name&&!f.qs?`<span>${esc(r.ch)}</span>`:''}</div>${f.qs?`<div class="sq-a">${window.SGQ.chHtml(r.ch,f.qs)}</div>`:''}${r.img?`<img alt="${esc(r.name)} 서명" src="${r.img}">`:''}<div class="t">${esc(r.who)}${r.who?' · ':''}${fmt(r.at)}</div>${!isOld&&r.cnt>1?`<div class="r">${r.cnt}번 냄 · 마지막 것을 써요</div>`:''}<div class="d">${dl(r)}</div></div>`:`<div class="sg-cell none"><div class="h"><b>${no}번${RM[no]?' '+esc(RM[no]):''}</b><span>아직</span></div></div>`;
  const cc={};[...Object.values(by),...extra].forEach(r=>String(r.ch||'').split(/,\s*/).filter(Boolean).forEach(c=>cc[c]=(cc[c]||0)+1));
  const chs=(f.ch||[]).length?f.ch.map(c=>`${esc(c)} <b>${cc[c]||0}</b>`).join(' · '):'';
  const mt=named.length?`[${f.t}] 아직 서명하지 않은 ${byName?'분':'번호'}: ${named.join(', ')}`:'';
  return `<div class="sg-vh"><p class="sg-miss">${n?(miss.length?`아직 안 낸 ${byName?'':'번호 '}<b>${miss.length}명</b>${named.length?': '+esc(named.join(', ')):''}`:'모두 냈어요! 🎉'):(byName?'서명할 사람 수나 명단을 적으면 아직 안 낸 분을 알려 줘요.':'학생 수를 적으면 아직 안 낸 번호를 알려 줘요.')}</p>
   <span class="sp"></span>${mt?`<button class="lt-btn" type="button" data-a="miss" data-t="${esc(mt)}">📋 안 낸 사람 복사</button>`:''}<button class="lt-btn" type="button" data-a="reload">🔄 새로 고침</button></div>
   ${f.qs?window.SGQ.tallyHtml(f.qs,[...Object.values(by),...extra]):''}${chs?`<p class="sg-chc">고른 것: ${chs}</p>`:''}
   <div class="sg-cells">${nos.map(no=>cell(by[no],no)).join('')}${extra.map(r=>cell(r)).join('')}</div>
   ${old.length?`<details class="sg-old"><summary>다시 내기 전에 낸 서명 <b>${old.length}개</b> — 쓰지 않는 것이니 필요 없으면 지워도 돼요</summary><div class="sg-cells">${old.map(r=>cell(r,null,true)).join('')}</div></details>`:''}
   <p class="sg-dhint">잘못 낸 서명은 칸 아래 <b>🗑 지우기</b>로 지워요. 같은 ${f.nn===2?'자리':byName?'이름으':'번호'}로 두 번 내면 마지막 것만 써요.</p>
   <p class="lt-msg">서명 그림 파일은 <a href="${esc($('#tcFolder').href)}" target="_blank" rel="noopener">드라이브 폴더</a>, 목록은 <a href="${esc($('#tcSheet').href)}" target="_blank" rel="noopener">기록 시트</a>(탭 이름 ${f.id})에도 있어요.</p>`}
 function printF(f,rs){const {by,extra}=latest(rs,f),RM=window.SGC.rosterMap(window.SGC.rosterText(f.id)),byName=!Object.keys(by).length&&(f.aud==='staff'||extra.length>0),n=byName?0:Math.max(f.n||0,...Object.keys(RM).map(Number));const nos=[...new Set([...Array.from({length:n},(_,i)=>i+1),...Object.keys(by).map(Number)])].sort((a,b)=>a-b);
  const got=new Set(extra.map(r=>nk(r.name))),missN=byName?Object.values(RM).filter(x=>x&&!got.has(nk(x))):[];
  const tr=(r,no)=>r?`<tr><td>${r.no}</td><td>${esc(r.name)}</td><td>${esc(r.who)}</td><td${f.qs?' class="l"':''}>${f.qs?window.SGQ.chHtml(r.ch,f.qs):esc(r.ch)}</td><td>${r.img?`<img src="${r.img}" alt="">`:''}</td><td>${fmt(r.at)}</td></tr>`:`<tr><td class="no">${no}</td><td>${esc(RM[no]||'')}</td><td></td><td></td><td class="no">미제출</td><td></td></tr>`;
  const p=$('#ltPrint');p.className='sg-pr';p.innerHTML=`<h1>${esc(f.t)}</h1><p class="m">받은 서명 ${rs.length?Object.keys(by).length+extra.length:0}명${n||f.n?' / '+(n||f.n)+'명':''} · 인쇄 ${fmt(Date.now())}</p>${f.qs?window.SGQ.tallyHtml(f.qs,[...Object.values(by),...extra]):''}
   <table><thead><tr><th style="width:9%">번호</th><th style="width:16%">학생 이름</th><th style="width:16%">${esc(f.who||'서명한 분')}</th><th style="width:${f.qs?28:15}%">고른 것</th><th>서명</th><th style="width:14%">받은 시각</th></tr></thead><tbody>${nos.map(no=>tr(by[no],no)).join('')}${extra.map(r=>tr(r)).join('')}${missN.map(x=>`<tr><td></td><td>${esc(x)}</td><td></td><td></td><td class="no">미제출</td><td></td></tr>`).join('')}</tbody></table>`;
  const imgs=[...p.querySelectorAll('img')];Promise.all(imgs.map(i=>i.complete?1:new Promise(o=>{i.onload=i.onerror=o}))).then(()=>setTimeout(()=>print(),80))}
 window.addEventListener('afterprint',()=>{const p=$('#ltPrint');p.className='';p.innerHTML=''});
 /* 한 카드에서는 판을 하나만 열어요 */
 function shut(card,keep){[['send','.sg-sendp'],['view','.sg-view'],['doc','.sg-dfbox']].forEach(([k,sel])=>{if(k===keep)return;const v=card.querySelector(sel),bt=card.querySelector(`.sg-acts [data-a=${k}]`);if(!v||v.hidden)return;v.hidden=true;if(!bt)return;bt.setAttribute('aria-expanded','false');if(k==='view')bt.textContent='✍️ 서명 보기';if(k==='doc'&&bt.dataset.o)bt.textContent=bt.dataset.o})}
 $('#tcForms').onclick=async e=>{const b=e.target.closest('[data-a]');if(!b)return;const card=b.closest('.sg-form'),f=FORMS.find(x=>x.id===card.dataset.id),a=b.dataset.a;if(!f)return;
  if(a==='copy')return copyText(link(f),b);
  if(a==='miss')return copyText(b.dataset.t,b);
  if(a==='qr')return showFull(qrSvg(link(f),'M'),f.t);
  if(a==='edit')return openMake(f);
  if(a==='dup')return openMake(f,true);
  if(a==='msg'){const who=f.aud==='staff'?'':'(휴대폰에서 손가락으로 서명하면 돼요. 로그인은 필요 없어요.)';return copyText(`[${f.t}]\n아래 링크를 열어 ${f.qs?'물음에 답하고 ':f.ch&&f.ch.length?'고르고 ':''}서명해 주세요.${who?' '+who:''}\n${link(f)}`,b)}
  if(['send','view','doc'].includes(a))shut(card,a);
  if(a==='send'){const m=card.querySelector('.sg-sendp');m.hidden=!m.hidden;b.setAttribute('aria-expanded',String(!m.hidden));return}
  const o=b.textContent;b.disabled=true;
  try{
   if(a==='view'||a==='reload'){const v=card.querySelector('.sg-view'),vb=card.querySelector('[data-a=view]');if(a==='view'&&!v.hidden){v.hidden=true;vb.textContent='✍️ 서명 보기';vb.setAttribute('aria-expanded','false');return}
    b.textContent='불러오는 중…';const rs=await rows(f);const {by,extra}=latest(rs,f);f.cnt=Object.keys(by).length+extra.length;card.querySelector('.sg-prog').outerHTML=prog(f);v.innerHTML=view(f,rs);v.hidden=false;vb.textContent='✍️ 서명 닫기';vb.setAttribute('aria-expanded','true');if(a==='reload')b.textContent=o;return}
   if(a==='doc'){const v=card.querySelector('.sg-dfbox');if(!v.hidden&&o.includes('닫기')){v.hidden=true;b.textContent=b.dataset.o||o;b.setAttribute('aria-expanded','false');return}b.dataset.o=o;
    b.textContent='불러오는 중…';const rs=await rows(f);const {by,extra,more}=latest(rs,f);const ctx={f,by,extra:extra.concat(more),esc,roster:window.SGC.rosterMap(window.SGC.rosterText(f.id))};const tp=f.tpl;let note='';
    if(tp&&tp.kind==='gsheet'){const r=await A({a:'peek',url:tp.url,gid:tp.gid});if(r.ok){Object.assign(ctx,{gsheet:{url:tp.url,gid:String(r.gid),title:r.title,tab:r.tab,vals:r.vals,merges:r.merges},kind:'gsheet',set:tp.set,
       place:async items=>{const q=await A({a:'place',f:f.id,url:tp.url,gid:String(r.gid),items});if(!q.ok)throw new Error(q.msg);return q},
       toSheet:async(set,seq)=>{const T0=window.SGD._t.gsT({vals:r.vals,merges:r.merges}).tables[0];const g=set.groups.map(G=>{const o=Object.assign({},G);if(G.pk)o.pkl=G.pk.map(c=>({c,label:window.SGD._t.pkLab(T0,set,c)}));return o});const q=await A({a:'tosheet',f:f.id,url:tp.url,gid:String(r.gid),hr:set.hr,map:g,seq:!!seq});if(!q.ok)throw new Error(q.msg);return q}})}
      else note='연결한 구글 시트를 읽지 못했어요: '+(r.msg||'')}
    else if(tp&&tp.kind){const fl=await window.SGC.tget(f.id);if(fl)Object.assign(ctx,{file:fl,mode:tp.mode,kind:tp.kind,set:tp.set});else note=`만들 때 연결한 양식 '${tp.name}'이 이 기기에는 없어요. 아래에서 그 파일을 다시 골라 주세요.`}
    if(note)ctx.tpNote=note;window.SGD.mount(v,ctx);v.hidden=false;b.textContent='파일 넣기 닫기';b.setAttribute('aria-expanded','true');return}
   if(a==='delr'){const r0=(rowsCache[f.id]||[]).find(x=>x.fid===b.dataset.fid);
    if((S.v||1)<5){$('#tcV2').hidden=false;$('#tcV2').scrollIntoView({behavior:'smooth',block:'center'});alert('서명을 하나씩 지우려면 Apps Script 코드를 새것으로 바꿔야 해요.\n화면 맨 위 노란 안내대로 새 코드를 붙여 넣고 새 버전으로 배포해 주세요.\n(그 전에는 기록 시트에서 그 줄을 지워도 돼요.)');return}
    if(!confirm(`${r0?(r0.no!==''?r0.no+'번 ':'')+r0.name+' ('+fmt(r0.at)+')':'이'} 서명을 지울까요?\n기록 시트에서 그 줄이 지워지고, 서명 그림 파일은 드라이브 휴지통으로 가요.`))return;
    b.textContent='지우는 중…';const r=await A({a:'delrow',f:f.id,fid:b.dataset.fid});if(!r.ok)throw new Error(r.msg);
    const v=card.querySelector('.sg-view'),rs=await rows(f),L=latest(rs,f);f.cnt=Object.keys(L.by).length+L.extra.length;card.querySelector('.sg-prog').outerHTML=prog(f);v.innerHTML=view(f,rs);v.insertAdjacentHTML('afterbegin','<p class="lt-msg ok" role="status">지웠어요.</p>');return}
   if(a==='print'){b.textContent='불러오는 중…';printF(f,await rows(f));b.textContent=o;return}
   if(a==='open'){const r=await A({a:'save',form:Object.assign({},f,{open:!f.open})});if(!r.ok)throw new Error(r.msg);await load();return}
   if(a==='del'){if(!confirm(`'${f.t}' 서명 받기를 지울까요?\n모인 서명 그림 폴더는 드라이브 휴지통으로, 기록 시트의 탭은 지워져요.`)||!confirm('정말 지울까요? 되돌릴 수 없어요.'))return;
    const r=await A({a:'del',f:f.id});if(!r.ok)throw new Error(r.msg);window.SGC.rosterSave(f.id,'');window.SGC.tdel(f.id);await load();return}
  }catch(err){alert(err.message)}finally{b.disabled=false;if(b.isConnected&&b.textContent==='불러오는 중…')b.textContent=o}};
 fill(null);
 if(S.url&&key){msg('연결하는 중…');load()}else{conn(false);if(S.url){$('#tcSetup').hidden=true;$('#tcBack').hidden=false;$('#tcShowSetup').hidden=false;$('#tcConnH').textContent='내 서명 받기 열기';setTimeout(()=>$('#tcKey').focus(),50)}}
 $('#tcShowSetup').onclick=()=>{$('#tcSetup').hidden=false;$('#tcShowSetup').hidden=true;$('#tcSetup').scrollIntoView({behavior:'smooth'})};
}

const k=P.get('k'),f=P.get('f'),d=P.get('d')||'';
if(k||f){if(idOk(k)&&/^[a-z0-9]{8}$/.test(f||'')&&(!d||domOk(d)))signer(k,d,f);
 else{$('#tcWrap').hidden=true;$('#sgWrap').hidden=false;$('#sgLoad').hidden=true;$('#sgErr').hidden=false;$('#sgErrM').textContent='링크가 잘못되었어요. 선생님께 링크를 다시 받아 주세요.'}}
else teacher();
})();
