'use strict';
/* ===== 기본 도구 ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const DAYS=['일','월','화','수','목','금','토'];
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const lines=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const toMin=t=>{const m=/(\d{1,2}):(\d{2})/.exec(t||'');return m?(+m[1])*60+(+m[2]):null};
const weekNo=()=>Math.floor((Date.now()-new Date(1970,0,5).getTime())/(7*864e5));

/* ===== 저장 (이 기기의 브라우저에만) ===== */
const KEY='hj-class-v1';
const DEF={
 title:'우리 반 교실', count:25, names:'', pin:'', mode:'auto', hidden:{},
 notice:'오늘도 즐겁게 공부해요! 😊\n아침 활동: 책 읽기 15분',
 todo:[{t:'알림장 쓰기',ok:false},{t:'우유 마시기',ok:false}],
 bell:'1교시 09:00-09:40\n2교시 09:50-10:30\n3교시 10:40-11:20\n4교시 11:30-12:10\n점심시간 12:10-13:00\n5교시 13:00-13:40\n6교시 13:50-14:30',
 tt:[['국어','수학','사회','체육','창체'],['수학','국어','과학','음악',''],['국어','도덕','수학','미술','미술'],['과학','국어','영어','수학','체육'],['수학','사회','국어','영어','']],
 prep:'체육: 운동화, 물병\n미술: 색연필, 풀, 가위\n음악: 리코더\n과학: 실험 관찰 책',
 meals:{}, mealCache:{}, cal:[], goals:{d:'',p:{}},
 hw:[], links:'', absent:{d:'',list:[]},
 done:{d:'',mode:'seq',tasks:[{t:'',done:{},chk:{}}]}, doneLog:{}, doneFin:[], subFin:[], doneSheet:'', doneSheetUrl:'', sub:{items:[{t:'',on:{}}]}, fav:null, picked:[], score:{teams:['1모둠','2모둠','3모둠','4모둠','5모둠','6모둠'],pts:[0,0,0,0,0,0]},
 vote:{q:'오늘 체육 시간에 하고 싶은 놀이는?',opts:['피구','이어달리기','줄넘기'],cnt:[0,0,0],show:false},
 roulette:'떡볶이\n김밥\n라면\n짜장면\n피자\n치킨',
 curtain:'정답 1: 원의 중심\n정답 2: 반지름\n정답 3: 지름',
 dictation:'1. 우리 반 친구들은 사이좋게 지냅니다.\n2. 하늘이 맑고 파랗습니다.\n3. 도서관에서 책을 빌렸어요.',
 books:{}, bookGoal:300,
 roles:{list:'칠판 지우기\n우유·급식 도우미\n창문 열고 닫기\n전등 끄고 켜기\n화분 물 주기\n줄 반장\n학급 문고 정리\n신발장 정리\n분리수거\n우리 반 우체부(나눠 주기)\n학습지 걷기\n사물함 위 정리\nTV·컴퓨터 끄기 확인\n쓰레기통 비우기\n칠판 지우개 털기\n책상 줄 맞추기\n크롬북 충전 확인\n손 소독제 챙기기\n날짜·요일 바꾸기\n시간표 바꾸기\n알림장 쓰기 도우미\n체육 준비물 챙기기\n교실 문 닫기\n우산꽂이 정리\n오늘의 칭찬 기자',shift:0},
 rules:'친구의 말을 끝까지 들어요.\n고운 말을 써요.\n내 물건은 내가 정리해요.\n복도에서는 사뿐사뿐 걸어요.\n도움이 필요하면 손을 들고 말해요.',
 crules:'선생님이 말할 때는 화면을 내려요.\n수업과 관계없는 사이트는 열지 않아요.\n내 비밀번호는 나만 알아요.\n두 손으로 들고 다녀요.\n다 쓰면 충전함 제자리에 꽂아요.',
 thermo:{n:0,goal:30,reward:'우리 반 영화 보는 날 🎬'},
 seats:{rows:5,cols:6,order:[],view:'s'},
 clean:{areas:'교실 앞쪽 쓸기\n교실 뒤쪽 쓸기\n칠판·분필 받침\n복도\n창틀·사물함 위\n분리수거',shift:0},
 bdays:'', mood:{d:'',c:{}}, asks:[], praise:[],
 quiz:'한 시간은 몇 분일까요? | 60분\n1 L는 몇 mL일까요? | 1000 mL\n1 kg은 몇 g일까요? | 1000 g\n원의 지름은 반지름의 몇 배일까요? | 2배\n7 × 8은 얼마일까요? | 56',
 words:'무지개\n도서관\n운동장\n선생님\n지우개\n칠판\n급식\n연필\n친구\n교실',
 evac:'', evacImg:'',
 loc:{name:'부산 동구',lat:35.1295,lon:129.0454},
 neis:{key:'',office:'',school:'',schoolName:'',grade:'',cls:''},
 prog:{subs:[]}, progSem:{s:'',e:'',off:[]},
 work:{url:'',sheets:[],kw:'',only:false,home:'t',cache:{at:0,items:[],src:''},pdf:[],pdfName:'',my:[]}
};
let DB={};
try{DB=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){DB={}}
for(const k in DEF) if(DB[k]===undefined) DB[k]=JSON.parse(JSON.stringify(DEF[k]));
for(const k in DEF.work) if(DB.work[k]===undefined) DB.work[k]=JSON.parse(JSON.stringify(DEF.work[k]));
let saveT=0;
/* ===== 반(클래스) 여러 개(2026-12-03 선생님 요청: 전담 선생님이 3-1, 3-2 … 반마다 기록을 따로) =====
   지금 반의 자료는 늘 DB 맨 위에 있고(앱 코드는 그대로), 다른 반의 자료는 DB.classes[i].data에 둠. 반을 바꾸면 맞바꾸고 다시 불러옴.
   CLSK = 반마다 따로인 것(명단·기록), 그 밖(시간표·알림·날씨·나이스·업무·설정)은 모든 반이 함께 씀 */
const CLSK=['count','names','nums','absent','done','doneLog','doneFin','subFin','doneSheet','doneSheetUrl','sub','gdone','gsub','gdoneFin','gsubFin','picked','pickedG','pickedGN','pickN','pickEx','pickMode','boys','grpLast','gN','gSize','score','books','bookGoal','roles','seats','clean','thermo','bdays','mood','asks','praise','hw','goals','vote','prog'];
const jcl=o=>JSON.parse(JSON.stringify(o));
function clsFix(){if(!Array.isArray(DB.classes)||!DB.classes.length){DB.classes=[{id:'c'+Date.now().toString(36),name:'우리 반',data:null}];DB.cur=DB.classes[0].id}if(!DB.classes.some(c=>c.id===DB.cur))DB.cur=DB.classes[0].id}
const curCls=()=>{clsFix();return DB.classes.find(c=>c.id===DB.cur)};
const manyCls=()=>{clsFix();return DB.classes.length>1};
function clsGo(id,h){if(id===DB.cur)return;const c=DB.classes.find(x=>x.id===id);if(!c)return;const o=curCls();
 o.data={};CLSK.forEach(k=>{if(DB[k]!==undefined)o.data[k]=jcl(DB[k])});
 DB.cur=id;CLSK.forEach(k=>{delete DB[k]});const d=c.data||{};CLSK.forEach(k=>{if(d[k]!==undefined)DB[k]=jcl(d[k]);else if(DEF[k]!==undefined)DB[k]=jcl(DEF[k])});c.data=null;
 try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}try{cloudDirty()}catch(e){}
 toast(c.name+'(으)로 바꿨어요');setTimeout(()=>{location.hash=h||'';location.reload()},400)}
function clsAdd(names){const have=new Set(DB.classes.map(c=>c.name));let k=0;
 String(names||'').split(/[,\n]+/).map(x=>x.trim().slice(0,20)).filter(Boolean).forEach(nm=>{if(have.has(nm)||DB.classes.length>=30)return;have.add(nm);DB.classes.push({id:'c'+Date.now().toString(36)+(k++),name:nm,data:null})});save();return k}
function clsPick(){modal(`<h3>🏫 어느 반 수업인가요?</h3><div class="dn-pick">${DB.classes.map(c=>`<button class="btn big ${c.id===DB.cur?'pri':''}" type="button" data-c="${c.id}">${esc(c.name)}${c.id===DB.cur?' ✔':''}</button>`).join('')}</div>
 <div class="row" style="justify-content:space-between"><button class="btn" type="button" id="cn">반 더 만들기</button><button class="btn" type="button" id="x">닫기</button></div>`,
 (B,c)=>{$('#x',B).onclick=c;$('#cn',B).onclick=()=>{c();clsNew()};$$('[data-c]',B).forEach(y=>y.onclick=()=>{c();clsGo(y.dataset.c,curApp==='roster'?'roster':'')})})}
/* 반 만들기 창(2026-12-29 선생님 '전담 교사면 반을 선택할 수 있을까' — 선생님 설정 안에만 있어 못 찾던 것을 학생 명단·반 고르기에서도) */
function clsNew(){modal(`<h3>반 만들기</h3><div class="note">전담 선생님은 가르치는 반을 모두 만들어 두고 수업할 반을 골라요. 명단, 결석, 다했어요 같은 기록이 반마다 따로 남아요.</div>
 <label class="rs-f"><b>지금 반 이름</b><input class="inp" id="c0" maxlength="20" value="${esc(curCls().name)}"></label>
 <label class="rs-f"><b>더 만들 반</b><input class="inp" id="c1" maxlength="200" placeholder="3-2, 3-3, 3-4"><span class="small">쉼표로 여러 반을 한 번에 적어요. 한 반에서 두 교과를 가르치면 '3-1 과학'처럼 교과를 붙여도 돼요.</span></label>
 <div class="row" style="justify-content:flex-end"><button class="btn" type="button" id="cx">취소</button><button class="btn pri" type="button" id="ck">만들기</button></div>`,(B,c)=>{$('#cx',B).onclick=c;
 $('#ck',B).onclick=()=>{const n=$('#c0',B).value.trim(),cc=curCls(),v=$('#c1',B).value;if(n&&DB.classes.some(x=>x!==cc&&x.name===n)){toast('이미 있는 반 이름이에요');return}if(n)cc.name=n;const k=clsAdd(v);
  if(v.trim()&&!k){toast('이미 있는 반 이름이에요');clsChip();return}c();clsChip();refresh();if(k)clsPick()}})}
function clsChip(){const h=$('#title');if(!h)return;let x=$('#clsb');
 if(!x){x=document.createElement('button');x.id='clsb';x.type='button';x.className='chip clsb';h.insertAdjacentElement('afterend',x);
  x.onclick=()=>{if(!isT()){toast('반 바꾸기는 선생님 모드에서 할 수 있어요');return}clsPick()}}
 x.hidden=!manyCls();x.textContent='🏫 '+curCls().name+' ▾'}
function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('이 기기에 저장하지 못했어요')}cloudDirty()},120)}

/* ===== 구글 드라이브에 저장(2026-12-02 선생님 요청: 선생님마다 여러 컴퓨터에서 같은 반 자료) =====
   구글로 로그인(Google Identity Services, 브라우저에서 바로) → 그 선생님 드라이브의 파일 하나에 DB를 통째로 저장·불러오기.
   허락 범위 drive.file: 이 앱이 만든 파일만 볼 수 있음. 서버 없음 — 사이트 주인도 다른 선생님 자료를 볼 수 없음.
   이 기기의 연결 정보는 localStorage 'hj-class-cloud'(on·파일 id·드라이브 수정 시각 mod·맞춘 내용 표시 h·마지막 저장 시각 at). 출입증(토큰)은 메모리에만(1시간). */
const GCID='991481167407-3614hg1n91lh1a00r8gidtdmiu47jqbf.apps.googleusercontent.com';
const GSCOPE='https://www.googleapis.com/auth/drive.file';
const GFILE='우리 반 교실 자료 (초등교사 홍지희 자료실).json';
const CK='hj-class-cloud';
let CL={};try{CL=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){CL={}}
const FRESH=(()=>{try{return !localStorage.getItem(KEY)}catch(e){return false}})();
const GC={tok:'',exp:0,busy:false,st:''};
/* 출입증은 이 창(탭)을 닫을 때까지만 기억(sessionStorage) — 새로 고침해도 다시 로그인하지 않게 */
try{const t=JSON.parse(sessionStorage.getItem('hj-class-tok')||'null');if(t&&t.exp>Date.now()){GC.tok=t.tok;GC.exp=t.exp}}catch(e){}
function tokKeep(){try{GC.tok?sessionStorage.setItem('hj-class-tok',JSON.stringify({tok:GC.tok,exp:GC.exp})):sessionStorage.removeItem('hj-class-tok')}catch(e){}}
let gTok=null,pushT=0;
function clSave(){try{localStorage.setItem(CK,JSON.stringify(CL))}catch(e){}}
function packDB(){const o=JSON.parse(JSON.stringify(DB));delete o.mealCache;if(o.work){o.work.cache={at:0,items:[],src:''};(o.work.sheets||[]).forEach(x=>x.cache={at:0,items:[],src:''});if(o.work.cal)o.work.cal.cache={at:0,items:[]};if(o.work.neis)o.work.neis.cache={at:0,src:'',items:[]}}return o}
function hsh(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return h}
const curH=()=>hsh(JSON.stringify(packDB()));
const tokOk=()=>!!GC.tok&&Date.now()<GC.exp;
function loadGis(){return window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>ok();s.onerror=()=>no(new Error('구글 로그인 도구를 불러오지 못했어요(인터넷·학교 망 확인)'));document.head.appendChild(s)})}
function getToken(){return loadGis().then(()=>new Promise((ok,no)=>{
 if(!gTok)gTok=google.accounts.oauth2.initTokenClient({client_id:GCID,scope:GSCOPE,callback:()=>{}});
 gTok.callback=r=>{if(r&&r.error){no(new Error(r.error==='access_denied'?'허락하지 않았어요':'로그인하지 못했어요 ('+r.error+')'));return}
  if(google.accounts.oauth2.hasGrantedAllScopes&&!google.accounts.oauth2.hasGrantedAllScopes(r,GSCOPE)){no(new Error('드라이브 파일 허락에 체크해 주세요'));return}
  GC.tok=r.access_token;GC.exp=Date.now()+((+r.expires_in||3600)-90)*1000;tokKeep();ok()};
 gTok.error_callback=e=>no(new Error(e&&e.type==='popup_closed'?'로그인 창을 닫았어요':e&&e.type==='popup_failed_to_open'?'팝업이 막혀 있어요. 주소창 옆에서 팝업을 허용해 주세요':'로그인하지 못했어요'));
 gTok.requestAccessToken({prompt:''})}))}
async function gfetch(url,opt={}){const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({Authorization:'Bearer '+GC.tok},opt.headers||{})}));
 if(r.status===401){GC.tok='';tokKeep();throw new Error('로그인 시간이 끝났어요')}if(!r.ok)throw new Error('드라이브 오류 ('+r.status+')');return r}
const GD='https://www.googleapis.com/drive/v3/files',GU='https://www.googleapis.com/upload/drive/v3/files';
async function gFind(){
 if(CL.id){try{const j=await (await gfetch(`${GD}/${CL.id}?fields=id,modifiedTime,trashed`)).json();if(!j.trashed)return j}catch(e){if(!GC.tok)throw e}}
 const q=encodeURIComponent(`name='${GFILE.replace(/'/g,"\\'")}' and trashed=false`);
 const j=await (await gfetch(`${GD}?q=${q}&spaces=drive&orderBy=modifiedTime%20desc&fields=files(id,modifiedTime)`)).json();return (j.files&&j.files[0])||null}
async function gPull(id){return (await gfetch(`${GD}/${id}?alt=media`)).json()}
async function gPush(){const db=packDB(),body=JSON.stringify({v:1,at:Date.now(),db});let j;
 if(CL.id)j=await (await gfetch(`${GU}/${CL.id}?uploadType=media&fields=id,modifiedTime`,{method:'PATCH',headers:{'Content-Type':'application/json'},body})).json();
 else{const fd=new FormData();fd.append('metadata',new Blob([JSON.stringify({name:GFILE,mimeType:'application/json',description:'초등교사 홍지희 자료실 · 우리 반 교실 자료(저절로 저장). 지우면 다른 컴퓨터와 맞추지 못해요.'})],{type:'application/json'}));
  fd.append('file',new Blob([body],{type:'application/json'}));j=await (await gfetch(`${GU}?uploadType=multipart&fields=id,modifiedTime`,{method:'POST',body:fd})).json()}
 CL.id=j.id;CL.mod=j.modifiedTime;CL.h=hsh(JSON.stringify(db));CL.at=Date.now();clSave()}
function applyRemote(o,f){const mc=DB.mealCache||{},wc=DB.work&&DB.work.cache,wcs={},ccc=DB.work&&DB.work.cal&&DB.work.cal.cache;((DB.work&&DB.work.sheets)||[]).forEach(x=>{if(x.cache)wcs[x.url]=x.cache});
 DB=Object.assign(JSON.parse(JSON.stringify(DEF)),(o&&o.db)||{});for(const k in DEF.work)if(DB.work[k]===undefined)DB.work[k]=JSON.parse(JSON.stringify(DEF.work[k]));
 DB.mealCache=mc;if(wc&&wc.src===DB.work.url)DB.work.cache=wc;(DB.work.sheets||[]).forEach(x=>{const c=wcs[x.url];if(c&&c.src===x.url)x.cache=c});if(ccc&&DB.work.cal)DB.work.cal.cache=ccc;
 CL.id=f.id;CL.mod=f.modifiedTime;CL.h=curH();CL.at=Date.now();clSave();
 try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}
 if(typeof curApp!=='undefined'&&curApp)location.hash='';applyMode();refresh();loadWork(true).then(()=>{if(!curApp)renderHome()})}
/* 이 기기에서 처음 잇기(또는 다시 연결) */
async function cloudConnect(){if(GC.busy)return;GC.st='';GC.busy=true;cloudUI();
 try{await getToken();const f=await gFind();
  if(CL.on&&CL.id&&f&&f.id===CL.id){GC.busy=false;await syncNow(true);return}
  if(!f){CL={on:true};await gPush();toast('구글 드라이브에 새로 저장했어요',2600)}
  else{const o=await gPull(f.id),when=new Date(o.at||f.modifiedTime).toLocaleString('ko-KR');
   if(FRESH&&!CL.on||confirm(`내 구글 드라이브에 저장된 우리 반 자료가 있어요 (${when}).\n\n[확인] 드라이브 자료로 이 컴퓨터 화면을 바꿔요.\n[취소] 이 컴퓨터 자료를 드라이브에 올려요(드라이브 자료는 덮어써요).`)){CL={on:true};applyRemote(o,f);toast('드라이브 자료를 불러왔어요',2600)}
   else{CL={on:true,id:f.id};await gPush();toast('이 컴퓨터 자료를 드라이브에 올렸어요',2600)}}}
 catch(e){GC.st=e.message;toast(e.message,3200)}finally{GC.busy=false;cloudUI()}}
/* 저장·불러오기 맞추기: 드라이브가 다른 곳에서 바뀌었으면 불러오고, 이 기기에서 바뀐 것이 있으면 올림 */
async function syncNow(force){if(!CL.on||!tokOk()||GC.busy){cloudUI();return}GC.busy=true;cloudUI();
 try{const f=await gFind();const dirty=CL.h!==curH();
  if(!f){CL.id='';await gPush()}
  else if(f.id!==CL.id||f.modifiedTime!==CL.mod){const o=await gPull(f.id);
   if(dirty&&!confirm('다른 컴퓨터에서 드라이브 자료가 바뀌었는데, 이 컴퓨터에서도 바뀐 것이 있어요.\n\n[확인] 드라이브 자료를 불러와요(이 컴퓨터에서 바꾼 것은 사라져요).\n[취소] 이 컴퓨터 자료로 드라이브를 덮어써요.')){CL.id=f.id;await gPush()}
   else{applyRemote(o,f);toast('다른 컴퓨터에서 바뀐 자료를 불러왔어요',2600)}}
  else if(dirty||force)await gPush();
  GC.st=''}
 catch(e){GC.st=e.message}finally{GC.busy=false;cloudUI()}}
function cloudDirty(){if(!CL.on)return;clearTimeout(pushT);pushT=setTimeout(()=>syncNow(),2500);cloudUI()}
function cloudOff(){try{if(GC.tok&&window.google&&google.accounts&&google.accounts.oauth2)google.accounts.oauth2.revoke(GC.tok,()=>{})}catch(e){}GC.tok='';tokKeep();GC.st='';CL={};try{localStorage.removeItem(CK)}catch(e){}cloudUI()}
const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
function cloudStatus(){if(!CL.on)return '연결 안 됨 — 이 컴퓨터에만 저장돼요.';
 if(GC.busy)return '드라이브와 맞추는 중…';if(GC.st)return '⚠️ '+GC.st;
 if(!tokOk())return '드라이브와 이어져 있어요. 이 화면을 새로 열었으면 「다시 연결」을 한 번 눌러 주세요(그 전까지는 이 컴퓨터에 저장).';
 return '드라이브에 저장됨'+(CL.at?' · '+hm(CL.at):'')+(CL.h!==curH()?' · 곧 저장해요':'')}
function cloudUI(){const c=document.getElementById('cloudc');
 if(c){c.hidden=!CL.on;if(CL.on){c.textContent=GC.busy?'☁️ 저장 중…':!tokOk()?'☁️ 드라이브 다시 연결':GC.st?'☁️ 저장 안 됨 · 다시':'☁️ 드라이브 저장됨'+(CL.at?' '+hm(CL.at):'');c.classList.toggle('warn',!tokOk()||!!GC.st)}}
 const s=document.getElementById('clst');if(s)s.textContent=cloudStatus()}

const N=()=>Math.max(1,Math.min(40,+DB.count||25));
const nameList=()=>lines(DB.names);
const label=n=>{const nm=String(DB.names||'').split('\n')[n-1];return nm&&nm.trim()?nm.trim():rno(n)+'번'};
/* 진짜 번호(2026-12-03 선생님 요청): 이름 줄이 '0번 홍길동'처럼 번호로 시작하면 그 번호, 아니면 설정의 '실제 번호'(예: 1-9, 11, 21-35), 없으면 차례 번호.
   안에서는 늘 차례 번호(1~학생 수)로 기록하고, 화면에 보일 때만 바꿔 씀 */
const numList=()=>{const out=[];String(DB.nums||'').split(/[,\s]+/).forEach(t=>{const m=/^(\d+)(?:[-~](\d+))?$/.exec(t);if(!m)return;const a=+m[1],b=m[2]?+m[2]:a;for(let k=a;k<=b&&out.length<60;k++)out.push(k)});return out};
const nmPre=n=>/^\s*(\d{1,3})\s*번?[\s.:)]*(.*)$/.exec(String(DB.names||'').split('\n')[n-1]||'');
const rno=n=>{const m=nmPre(n);if(m)return +m[1];const L=numList();return L[n-1]||n};
const nmOf=n=>{const m=nmPre(n);if(m)return m[2].trim();const nm=String(DB.names||'').split('\n')[n-1];return nm?nm.trim():''};
const ixOf=r=>{for(let n=1;n<=N();n++)if(rno(n)===r)return n;return 0};
const realList=v=>[...new Set((String(v).match(/\d+/g)||[]).map(Number).map(ixOf).filter(Boolean))];
const absentToday=()=>DB.absent.d===ymd()?DB.absent.list:[];
const present=()=>{const a=absentToday();return Array.from({length:N()},(_,i)=>i+1).filter(n=>!a.includes(n))};
const isT=()=>document.body.classList.contains('teacher');

/* ===== 알림 · 창 ===== */
function toast(m,ms=1800){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),ms)}
function modal(html,mount){const M=$('#modal'),B=$('#mbox');B.innerHTML=html;M.hidden=false;const close=()=>{M.hidden=true;B.innerHTML=''};
 M.onclick=e=>{if(e.target===M)close()};mount&&mount(B,close);const f=B.querySelector('input,textarea,select,button');f&&f.focus();return close}
function editText(title,val,cb,hint='',rows=8){
 modal(`<h3>${esc(title)}</h3>${hint?`<div class="note">${hint}</div>`:''}<textarea class="inp" rows="${rows}" id="et">${esc(val)}</textarea>
 <div class="row" style="justify-content:flex-end"><button class="btn" id="ec" type="button">취소</button><button class="btn pri" id="eo" type="button">저장</button></div>`,(B,close)=>{
  $('#ec',B).onclick=close;$('#eo',B).onclick=()=>{cb($('#et',B).value);save();close();refresh()}})}
function askText(title,cb,{type='text',hint='',val=''}={}){
 modal(`<h3>${esc(title)}</h3>${hint?`<div class="note">${hint}</div>`:''}<input class="inp" id="at" type="${type}" value="${esc(val)}" autocomplete="off">
 <div class="row" style="justify-content:flex-end"><button class="btn" id="ac" type="button">취소</button><button class="btn pri" id="ao" type="button">확인</button></div>`,(B,close)=>{
  const go=()=>{const v=$('#at',B).value;close();cb(v)};$('#ac',B).onclick=close;$('#ao',B).onclick=go;$('#at',B).onkeydown=e=>{if(e.key==='Enter')go()}})}
function confetti(n=70){const C=['#E07A6E','#E39A4E','#F4C84B','#4FA987','#5E95CB','#9A7BD0','#D97BA6'];
 for(let i=0;i<n;i++){const c=document.createElement('i');c.className='confetti';c.style.left=Math.random()*100+'vw';c.style.background=C[i%C.length];
  c.style.animationDuration=(1.8+Math.random()*1.8)+'s';c.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),4500)}}
let AC=null;
/* 소리 준비: 누르지 않은 때 만든 AudioContext는 '멈춤'이라 소리가 안 남 → 깨운 뒤 fn. 늦게 깨어나면 지난 소리는 내지 않음 */
function wake(fn){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='running'){fn&&fn();return}const t0=Date.now();AC.resume().then(()=>{if(fn&&Date.now()-t0<1500)fn()}).catch(()=>{})}catch(e){}}
function beep(seq=[[880,.15],[0,.08],[880,.15],[0,.08],[1175,.35]],vol=.25){wake(()=>beepNow(seq,vol))}
function beepNow(seq,vol){try{let t=AC.currentTime;
 for(const [f,d] of seq){if(f){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}t+=d}}catch(e){}}
function say(text,rate=.85){if(!('speechSynthesis' in window)){toast('이 기기는 읽어 주기를 지원하지 않아요');return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.rate=rate;const v=speechSynthesis.getVoices().find(v=>/ko/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}
function blackout(msg='선생님을 봐 주세요 👀'){const d=document.createElement('div');d.className='blk';d.innerHTML=`<div>${esc(msg)}</div><div style="font-size:1.1rem;opacity:.7">화면을 누르면 돌아가요</div>`;d.onclick=()=>d.remove();document.body.appendChild(d)}
function fsToggle(el=document.documentElement){try{if(document.fullscreenElement)document.exitFullscreen();else (el.requestFullscreen||el.webkitRequestFullscreen).call(el)}catch(e){toast('이 기기에서는 전체 화면을 쓸 수 없어요')}}

/* ===== 시간표 · 종 ===== */
function bells(){return lines(DB.bell).map(l=>{const m=/^(.*?)\s*(\d{1,2}:\d{2})\s*[-~]\s*(\d{1,2}:\d{2})/.exec(l);if(!m)return null;const p=/(\d+)\s*교시/.exec(m[1]);return {n:m[1].trim(),p:p?+p[1]:0,s:toMin(m[2]),e:toMin(m[3]),st:m[2],et:m[3]}}).filter(Boolean).sort((a,b)=>a.s-b.s)}
/* 종 시간 한 번 입력(2026-12-17 선생님 요청: '학교마다 시간이 다르니 교사가 한 번 입력', '오늘 시간표는 1교시(8:50~9:30) 과목'):
   처음 기본값(DEF.bell)은 가짜 시간이라, 선생님이 입력하기 전(bellOk()=false)에는 시간을 숨기고 선생님에게 '⏰ 우리 학교 시간 입력' 단추를 보임.
   입력 창: 줄마다 이름·시작·끝(시각 칸) + '한 번에 채우기'(1교시 시작·수업·쉬는 시간·교시 수·점심 위치와 길이). 저장하면 DB.bell 글로 저장하고 DB.bellSet=1 */
const bellOk=()=>!!DB.bellSet||String(DB.bell||'').trim()!==DEF.bell.trim();
const hm0=t=>String(t||'').replace(/^0(\d)/,'$1');
function bellForm(after){const pad=n=>String(n).padStart(2,'0'),fm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
 let rows=(bellOk()?bells():[]).map(x=>({n:x.n,s:fm(x.s),e:fm(x.e)}));
 const auto=(st,cls,brk,np,lp,ll)=>{const out=[];let t=toMin(st);for(let p=1;p<=np;p++){out.push({n:p+'교시',s:fm(t),e:fm(t+cls)});t+=cls;if(p===lp&&p<np){out.push({n:'점심시간',s:fm(t),e:fm(t+ll)});t+=ll}else t+=brk}return out};
 if(!rows.length)rows=auto('08:50',40,10,6,4,50);
 modal(`<h3>⏰ 우리 학교 시간</h3><div class="note">학교마다 다르니 한 번만 적어 주세요. 오늘 시간표·지금 몇 교시·타이머 알림에 쓰여요.</div>
  <details class="bf-auto"><summary>⚡ 한 번에 채우기</summary><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">
   <label class="row">1교시 시작 <input class="inp" id="a1" type="time" value="08:50"></label><label class="row">수업 <input class="inp" id="a2" type="number" min="20" max="90" value="40" style="width:4.4rem">분</label>
   <label class="row">쉬는 시간 <input class="inp" id="a3" type="number" min="0" max="40" value="10" style="width:4.4rem">분</label><label class="row">교시 수 <input class="inp" id="a4" type="number" min="1" max="9" value="6" style="width:4rem"></label>
   <label class="row">점심 <input class="inp" id="a5" type="number" min="0" max="9" value="4" style="width:4rem">교시 뒤</label><label class="row"><input class="inp" id="a6" type="number" min="0" max="120" value="50" style="width:4.4rem">분</label>
   <button class="btn" id="ag" type="button">채우기</button></div></details>
  <div class="bf-list" id="bl"></div><div class="row"><button class="btn sm" id="ad" type="button">＋ 줄 추가</button></div>
  <div class="row" style="justify-content:flex-end"><button class="btn" id="bc" type="button">취소</button><button class="btn pri" id="bo" type="button">저장</button></div>`,(B,close)=>{
  const list=()=>{$('#bl',B).innerHTML=rows.map((r,i)=>`<div class="bf-r"><input class="inp bf-n" data-i="${i}" data-k="n" value="${esc(r.n)}" aria-label="이름"><input class="inp" type="time" data-i="${i}" data-k="s" value="${r.s}" aria-label="${esc(r.n)} 시작"><span>~</span><input class="inp" type="time" data-i="${i}" data-k="e" value="${r.e}" aria-label="${esc(r.n)} 끝"><button class="btn sm" data-x="${i}" type="button" aria-label="이 줄 지우기">✕</button></div>`).join('');
   $$('[data-k]',B).forEach(x=>x.oninput=()=>{rows[+x.dataset.i][x.dataset.k]=x.value});$$('[data-x]',B).forEach(x=>x.onclick=()=>{rows.splice(+x.dataset.x,1);list()})};list();
  $('#ag',B).onclick=()=>{const v=k=>+$(k,B).value;rows=auto($('#a1',B).value||'08:50',v('#a2')||40,v('#a3'),v('#a4')||6,v('#a5'),v('#a6'));list()};
  $('#ad',B).onclick=()=>{const L=rows[rows.length-1],p=rows.filter(r=>/교시/.test(r.n)).length+1,st=L?toMin(L.e)+10:530;rows.push({n:p+'교시',s:fm(st),e:fm(st+40)});list()};
  $('#bc',B).onclick=close;
  $('#bo',B).onclick=()=>{const ok=rows.filter(r=>r.n.trim()&&/^\d{1,2}:\d{2}$/.test(r.s)&&/^\d{1,2}:\d{2}$/.test(r.e));if(!ok.length){toast('시간을 한 줄 이상 적어 주세요',2600);return}
   const bad=ok.find(r=>toMin(r.e)<=toMin(r.s));if(bad){toast(`${bad.n}: 끝 시간이 시작보다 빨라요`,3000);return}
   DB.bell=ok.sort((x,y)=>toMin(x.s)-toMin(y.s)).map(r=>`${r.n.trim()} ${r.s}-${r.e}`).join('\n');DB.bellSet=1;save();close();refresh();if(typeof after==='function')after();toast('우리 학교 시간을 저장했어요',2400)}})}
function subj(p,wd=new Date().getDay()){if(wd<1||wd>5)return '';return ((DB.tt[wd-1]||[])[p-1]||'').trim()}
function prepFor(s){if(!s)return '';const l=lines(DB.prep).find(x=>x.split(':')[0].trim()===s);return l?l.split(':').slice(1).join(':').trim():''}
function nowInfo(){const d=new Date(),wd=d.getDay(),m=d.getHours()*60+d.getMinutes(),B=bells();
 if(wd===0||wd===6)return {txt:'즐거운 주말이에요 🌈',p:0};
 for(let i=0;i<B.length;i++){const b=B[i];if(m>=b.s&&m<b.e){const s=b.p?subj(b.p):'';return {txt:b.p?`${b.p}교시${s?' · '+s:''} (${b.e-m}분 남음)`:`${b.n} (${b.e-m}분 남음)`,p:b.p,cur:b}}
  if(m<b.s){const nx=B.slice(i).find(x=>x.p);if(i===0)return {txt:'수업 전이에요 · 아침 활동',p:0,next:nx};const s=nx?subj(nx.p):'';return {txt:`쉬는 시간${nx?` · 다음 ${nx.p}교시${s?' '+s:''}`:''}`,p:0,next:nx}}}
 return {txt:'오늘 수업 끝! 안녕히 가세요 👋',p:0,after:true}}

/* ===== 날씨 · 미세먼지 (Open-Meteo, 인증키 없음) ===== */
const WX={};
function wxName(c){if(c===0)return ['☀️','맑음'];if(c<=2)return ['🌤️','구름 조금'];if(c===3)return ['☁️','흐림'];if(c===45||c===48)return ['🌫️','안개'];
 if(c>=51&&c<=57)return ['🌦️','이슬비'];if(c>=61&&c<=67)return ['🌧️','비'];if(c>=71&&c<=77)return ['❄️','눈'];if(c>=80&&c<=82)return ['🌦️','소나기'];if(c>=85&&c<=86)return ['🌨️','눈'];if(c>=95)return ['⛈️','뇌우'];return ['🌡️','']}
function pmLv(v,kind){if(v==null)return [0,'-'];const t=kind==='pm10'?[30,80,150]:[15,35,75];return v<=t[0]?[1,'좋음']:v<=t[1]?[2,'보통']:v<=t[2]?[3,'나쁨']:[4,'매우 나쁨']}
async function loadWx(force){if(!force&&WX.t&&Date.now()-WX.t<20*60e3)return WX;const {lat,lon}=DB.loc;
 try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FSeoul&forecast_days=3`);
  const j=await r.json();WX.cur=j.current;WX.daily=j.daily;WX.err=''}catch(e){WX.err='날씨를 불러오지 못했어요'}
 try{const r=await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10,pm2_5&timezone=Asia%2FSeoul`);
  const j=await r.json();WX.air=j.current;WX.aerr=''}catch(e){WX.aerr='미세먼지를 불러오지 못했어요'}
 WX.t=Date.now();paintWxChips();return WX}
function paintWxChips(){const a=$('#wxc'),b=$('#dustc');if(!a||!b)return;
 if(WX.cur){const [e,n]=wxName(WX.cur.weather_code);a.innerHTML=`${e} ${Math.round(WX.cur.temperature_2m)}° ${n}`+(rainy()?' · ☂️':'')}else a.textContent=WX.err?'🌤️ 날씨 ?':'🌤️ 날씨';
 if(WX.air){const [l,n]=worstPm();b.innerHTML=`😷 미세먼지 <span class="lv lv${l}">${n}</span>`}else b.textContent='😷 미세먼지'}
function rainy(){return WX.daily&&(WX.daily.precipitation_probability_max[0]>=50||(WX.cur&&WX.cur.weather_code>=51))}
function worstPm(){const a=pmLv(WX.air.pm10,'pm10'),b=pmLv(WX.air.pm2_5,'pm25');return a[0]>=b[0]?a:b}

/* ===== 나이스 교육정보 개방 포털 ===== */
async function neis(svc,params){const n=DB.neis;const q=new URLSearchParams(Object.assign({Type:'json',pIndex:1,pSize:100},n.key?{KEY:n.key}:{},params));
 const r=await fetch(`https://open.neis.go.kr/hub/${svc}?${q}`);const j=await r.json();if(j.RESULT)throw new Error(j.RESULT.MESSAGE||'자료 없음');
 const k=Object.keys(j)[0];return (j[k][1]&&j[k][1].row)||[]}
const neisReady=()=>DB.neis.office&&DB.neis.school;
const ALG=['','난류','우유','메밀','땅콩','대두','밀','고등어','게','새우','돼지고기','복숭아','토마토','아황산류','호두','닭고기','쇠고기','오징어','조개류','잣'];
function parseMeal(s){return String(s||'').split(/<br\s*\/?>|\n/).map(x=>x.trim()).filter(Boolean).map(x=>{const m=/^(.*?)\s*\(?([\d.]+)\.?\)?\s*$/.exec(x);
 if(m&&/\d/.test(m[2])&&/[가-힣a-zA-Z]/.test(m[1]))return {n:m[1].replace(/[*#]/g,'').trim(),a:m[2].split('.').filter(Boolean).map(Number)};return {n:x.replace(/[*#]/g,''),a:[]}})}
async function mealOf(d){if(DB.meals[d])return {list:parseMeal(DB.meals[d]),src:'직접 입력'};
 if(!neisReady())return null;if(DB.mealCache[d])return DB.mealCache[d];
 try{const rows=await neis('mealServiceDietInfo',{ATPT_OFCDC_SC_CODE:DB.neis.office,SD_SCHUL_CODE:DB.neis.school,MLSV_YMD:d.replace(/-/g,'')});
  const r=rows.find(x=>/중식/.test(x.MMEAL_SC_NM))||rows[0];const o={list:parseMeal(r.DDISH_NM),cal:r.CAL_INFO,src:'나이스'};DB.mealCache[d]=o;
  const ks=Object.keys(DB.mealCache).sort();while(ks.length>20)delete DB.mealCache[ks.shift()];save();return o}
 catch(e){return {err:/없/.test(e.message)?'급식 정보가 없는 날이에요':'나이스에서 불러오지 못했어요 ('+e.message+')'}}}
function mealHTML(o,full){if(!o)return `<div class="small">급식표가 아직 없어요.${isT()?' 선생님 설정에서 나이스를 연결하거나 직접 적어 주세요.':''}</div>`;
 if(o.err)return `<div class="small">${esc(o.err)}</div>`;
 return `<ul class="meal">${o.list.map(x=>`<li>${esc(x.n)}${x.a.length?`<sup>${x.a.join('.')}</sup>`:''}</li>`).join('')}</ul>${full&&o.cal?`<div class="small">열량 ${esc(o.cal)}</div>`:''}`}

/* ===== 메뉴 목록 ===== */
const G=[   /* 도구 종류(2026-12-26): 아홉 묶음 → 여섯 + 선생님. '전체 도구'와 도구 창에서 씀 */
 {id:'day',nm:'하루',acc:'#B5472F'},{id:'class',nm:'수업',acc:'#1F6F5C'},{id:'team',nm:'뽑기, 모둠',acc:'#2F62B0'},{id:'rec',nm:'확인, 기록',acc:'#0F6E80'},
 {id:'life',nm:'우리 반',acc:'#3C7A2E'},{id:'play',nm:'쉬는 시간',acc:'#7B4BB3'},{id:'teach',nm:'선생님',acc:'#5E5348',t:1}];
/* 모둠·청소·룰렛 칸 색(예전 묶음 7색) */
const PAL7=['#E07A6E','#E39A4E','#5E95CB','#4FA987','#D97BA6','#9A7BD0','#D9A93A'];
const A={};const ORDER=[];
function app(id,g,ico,nm,render,o={}){A[id]=Object.assign({id,g,ico,nm,render},o);ORDER.push(id)}

/* --- 하루 시작 --- */
app('notice','day','📢','오늘의 안내판',b=>{
 b.innerHTML=`<div class="center">${pic('notice')}<div class="big" style="white-space:pre-wrap">${esc(DB.notice)||'오늘의 안내가 아직 없어요'}</div>
 <button class="btn t-only" id="e" type="button">✏️ 안내 고치기</button></div>`;
 $('#e',b).onclick=()=>editText('오늘의 안내',DB.notice,v=>DB.notice=v)});
app('weather','day','🌤️','날씨 · 미세먼지',b=>{
 const draw=()=>{if(!WX.t){b.innerHTML='<div class="center"><div class="big">불러오는 중…</div></div>';return}
  let h='<div class="cols">';
  if(WX.cur){const [e,n]=wxName(WX.cur.weather_code);const D=WX.daily;
   h+=`<div class="card" style="text-align:center"><div class="huge">${ep(e)}</div><div class="big">${Math.round(WX.cur.temperature_2m)}° ${n}</div>
   <div class="mid">최저 ${Math.round(D.temperature_2m_min[0])}° · 최고 ${Math.round(D.temperature_2m_max[0])}°</div><div>비 올 확률 ${D.precipitation_probability_max[0]}%</div>
   <div class="mid" style="margin-top:.5rem">${rainy()?'☂️ 우산을 챙겨요!':'우산은 필요 없을 것 같아요'}</div></div>`}else h+=`<div class="card">${esc(WX.err)}</div>`;
  if(WX.air){const a=pmLv(WX.air.pm10,'pm10'),c=pmLv(WX.air.pm2_5,'pm25'),w=worstPm();
   h+=`<div class="card" style="text-align:center"><div class="huge">${['','😊','🙂','😷','🚫'][w[0]]}</div>
   <div class="big">미세먼지 <span class="lv lv${a[0]}" style="font-size:.6em">${a[1]}</span></div><div>미세먼지(PM10) ${Math.round(WX.air.pm10)}㎍/㎥ · 초미세먼지(PM2.5) <span class="lv lv${c[0]}">${c[1]}</span> ${Math.round(WX.air.pm2_5)}㎍/㎥</div>
   <div class="mid" style="margin-top:.5rem">${w[0]>=3?'😷 마스크를 쓰고, 바깥 활동은 줄여요':'바깥 놀이를 해도 좋아요'}</div></div>`}else h+=`<div class="card">${esc(WX.aerr)}</div>`;
  if(WX.daily){const D=WX.daily;h+=`<div class="card"><div class="mid">앞으로 3일</div>${D.time.map((t,i)=>{const [e,n]=wxName(D.weather_code[i]);const d=new Date(t+'T00:00');
   return `<div class="row" style="justify-content:space-between;margin:.3rem 0"><span>${i?`${d.getMonth()+1}/${d.getDate()} (${DAYS[d.getDay()]})`:'오늘'}</span><span>${e} ${n}</span><span>${Math.round(D.temperature_2m_min[i])}°/${Math.round(D.temperature_2m_max[i])}° · ☂️${D.precipitation_probability_max[i]}%</span></div>`}).join('')}</div>`}
  h+='</div>';
  h+=`<div class="note">📍 ${esc(DB.loc.name)} 기준.${isT()?' 위치는 선생님 설정에서 바꿔요.':''} 날씨·미세먼지는 Open-Meteo 예보 모델 값이라 에어코리아 측정값과 다를 수 있어요.</div>
  <table class="wx-t"><tr><th></th><th>미세</th><th>초미세</th></tr><tr><th>좋음</th><td>0~30</td><td>0~15</td></tr><tr><th>보통</th><td>31~80</td><td>16~35</td></tr><tr><th>나쁨</th><td>81~150</td><td>36~75</td></tr><tr><th>매우 나쁨</th><td>151부터</td><td>76부터</td></tr></table>
  <div class="row"><button class="btn" id="r" type="button">🔄 새로 불러오기</button></div>`;
  b.innerHTML=h;$('#r',b).onclick=()=>{WX.t=0;draw();loadWx(true).then(()=>{if(curApp==='weather')draw()})}};
 draw();loadWx().then(()=>{if(curApp==='weather')draw()})});
app('timetable','day','🗓️','시간표',b=>{
 const draw=()=>{const B=bells(),wd=new Date().getDay(),ni=nowInfo(),maxP=Math.max(...B.map(x=>x.p),5);
  let h=`${bellOk()?`<div class="mid" style="text-align:center">${esc(ni.txt)}</div>`:`<div class="card t-only bf-ask"><b>⏰ 우리 학교 시간을 한 번 입력해 주세요</b> <span class="small">학교마다 달라서 입력하기 전에는 시간이 보이지 않아요.</span> <button class="btn pri" id="eb2" type="button">시간 입력</button></div>`}<div style="overflow-x:auto"><table class="t"><tr><th></th>${['월','화','수','목','금'].map((d,i)=>`<th style="${wd===i+1?'background:color-mix(in srgb,#E39A4E 30%,var(--paper))':''}">${d}</th>`).join('')}</tr>`;
  for(let p=1;p<=maxP;p++){const bb=B.find(x=>x.p===p);h+=`<tr><th>${p}교시<div class="small">${bb&&bellOk()?hm0(bb.st)+'~'+hm0(bb.et):''}</div></th>${[0,1,2,3,4].map(i=>`<td style="font-family:var(--display);font-size:1.15rem;${wd===i+1&&ni.p===p?'background:color-mix(in srgb,#E39A4E 30%,var(--paper))':''}">${esc((DB.tt[i]||[])[p-1]||'')}</td>`).join('')}</tr>`}
  h+='</table></div>';
  const nx=ni.p?{p:ni.p+1}:ni.next;if(nx){const s=subj(nx.p);if(s)h+=`<div class="card"><b class="mid">다음 시간: ${esc(s)}</b> ${prepFor(s)?'· 준비물: '+esc(prepFor(s)):''}</div>`}
  h+=`<div class="row t-only"><button class="btn" id="et" type="button">✏️ 시간표 고치기</button><button class="btn" id="eb" type="button">⏰ 우리 학교 시간</button><button class="btn" id="ep" type="button">🎒 과목별 준비물</button><button class="btn" id="nt" type="button">나이스에서 이번 주 불러오기</button></div>`;
  b.innerHTML=h;
  const e=(id,f)=>{const x=$(id,b);if(x)x.onclick=f};
  e('#et',()=>editText('시간표 (요일마다 한 줄, 쉼표로 나누기)',['월','화','수','목','금'].map((d,i)=>d+': '+(DB.tt[i]||[]).join(', ')).join('\n'),v=>{
   lines(v).forEach((l,i)=>{const m=/^\s*([월화수목금])\s*:?(.*)$/.exec(l);const di=m?'월화수목금'.indexOf(m[1]):i;if(di>=0&&di<5)DB.tt[di]=(m?m[2]:l).split(',').map(x=>x.trim())})},'예) 월: 국어, 수학, 사회, 체육, 창체',6));
  e('#eb',()=>bellForm());e('#eb2',()=>bellForm());
  e('#ep',()=>editText('과목별 준비물',DB.prep,v=>DB.prep=v,'한 줄에 하나씩: <b>과목: 준비물</b>'));
  e('#nt',async()=>{if(!neisReady()||!DB.neis.grade||!DB.neis.cls){toast('선생님 설정에서 학교·학년·반을 먼저 정해 주세요');return}
   const d=new Date();const mon=new Date(d);mon.setDate(d.getDate()-((d.getDay()+6)%7));const fri=new Date(mon);fri.setDate(mon.getDate()+4);
   try{const rows=await neis('elsTimetable',{ATPT_OFCDC_SC_CODE:DB.neis.office,SD_SCHUL_CODE:DB.neis.school,GRADE:DB.neis.grade,CLASS_NM:DB.neis.cls,TI_FROM_YMD:ymd(mon).replace(/-/g,''),TI_TO_YMD:ymd(fri).replace(/-/g,'')});
    const t=[[],[],[],[],[]];rows.forEach(r=>{const dd=new Date(r.ALL_TI_YMD.replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3T00:00'));const i=dd.getDay()-1;if(i>=0&&i<5)t[i][+r.PERIO-1]=r.ITRT_CNTNT});
    t.forEach((x,i)=>{if(x.length)DB.tt[i]=Array.from(x,v=>v||'')});save();draw();refresh();toast('이번 주 시간표를 불러왔어요')}catch(err){toast('불러오지 못했어요: '+err.message,3500)}})};
 draw();const iv=setInterval(draw,30000);return ()=>clearInterval(iv)});
app('meal','day','🍚','급식',b=>{
 let d=new Date();
 const draw=async()=>{const k=ymd(d);b.innerHTML=`<div class="row c"><button class="btn" id="p" type="button">앞날</button><span class="mid">${d.getMonth()+1}월 ${d.getDate()}일 (${DAYS[d.getDay()]})</span><button class="btn" id="n" type="button">다음 날</button></div><div class="card" id="m" style="font-size:1.75rem;font-weight:700;width:fit-content;min-width:min(100%,24rem)">불러오는 중…</div>
 <ol class="alg">${ALG.slice(1).map((x,i)=>`<li><b>${i+1}</b>${x}</li>`).join('')}</ol>
 <div class="row t-only"><button class="btn" id="e" type="button">✏️ 이날 급식 직접 적기</button></div>`;
  $('#p',b).onclick=()=>{d.setDate(d.getDate()-1);draw()};$('#n',b).onclick=()=>{d.setDate(d.getDate()+1);draw()};
  $('#e',b).onclick=()=>editText(`${k} 급식`,DB.meals[k]||'',v=>{if(v.trim())DB.meals[k]=v;else delete DB.meals[k]},'한 줄에 음식 하나. 알레르기 번호는 괄호로: <b>닭볶음탕 (5.6.13.15)</b>');
  const o=await mealOf(k);const m=$('#m',b);if(m)m.innerHTML=mealHTML(o,true)+(o&&o.src?`<div class="small">출처: ${esc(o.src)}</div>`:'')};
 draw()});
app('todo','day','✅','할 일 · 준비물',b=>{
 const draw=()=>{b.innerHTML=`<ul class="chk" style="font-size:2rem;font-weight:700;gap:.6rem">${DB.todo.map((x,i)=>`<li><label><input type="checkbox" data-i="${i}" ${x.ok?'checked':''}><span class="${x.ok?'ok':''}">${esc(x.t)}</span></label></li>`).join('')||'<li class="small">할 일이 없어요</li>'}</ul>
 <div class="row t-only"><button class="btn" id="e" type="button">✏️ 고치기</button><button class="btn" id="c" type="button">체크 모두 풀기</button></div>`;
  $$('input',b).forEach(x=>x.onchange=()=>{DB.todo[x.dataset.i].ok=x.checked;save();draw();renderHome()});
  $('#e',b).onclick=()=>editTodo();$('#c',b).onclick=()=>{DB.todo.forEach(x=>x.ok=false);save();draw();renderHome()}};draw();return draw});
function editTodo(){editText('할 일 · 준비물 (한 줄에 하나)',DB.todo.map(x=>x.t).join('\n'),v=>{const old=DB.todo;DB.todo=lines(v).map(t=>({t,ok:!!(old.find(o=>o.t===t)||{}).ok}))})}
app('calendar','day','📅','학급 달력',b=>{
 let cur=new Date();cur.setDate(1);
 const draw=()=>{const y=cur.getFullYear(),m=cur.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate(),t=ymd();
  let h=`<div class="row c"><button class="btn" id="p" type="button">앞 달</button><span class="big" style="font-size:2rem">${y}년 ${m+1}월</span><button class="btn" id="n" type="button">다음 달</button></div>
  <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px">${DAYS.map((d,i)=>`<div class="disp" style="text-align:center;color:${i===0?'#D2574B':i===6?'#3D86D6':'var(--soft)'}">${d}</div>`).join('')}`;
  for(let i=0;i<first;i++)h+='<div></div>';
  const NV=neisItems().filter(x=>!whideS()[skey(x)]),evOf=k=>DB.cal.filter(e=>e.d===k).concat(NV.filter(x=>(x.d===k||(x.e&&x.d<=k&&k<=x.e))&&!DB.cal.some(e=>e.d===k&&e.t===x.t)));
  for(let d=1;d<=days;d++){const k=`${y}-${pad(m+1)}-${pad(d)}`,ev=evOf(k);
   h+=`<div class="card" style="padding:.3rem .4rem;min-height:4.2rem;border-radius:12px;${k===t?'border-color:#E39A4E;border-width:3px':''}"><div class="disp">${d}</div>${ev.map(e=>`<div style="font-size:.78rem;line-height:1.25;background:var(--soft-acc);border-radius:6px;padding:0 .25rem;margin-top:2px">${esc(e.t)}</div>`).join('')}</div>`}
  h+='</div>';
  const up=DB.cal.concat(NV.filter(x=>!DB.cal.some(e=>e.d===x.d&&e.t===x.t))).filter(e=>e.d>=t).sort((a,b)=>a.d<b.d?-1:1).slice(0,5);
  if(up.length)h+=`<div class="card"><div class="mid">다가오는 일</div>${up.map(e=>{const dd=Math.round((new Date(e.d+'T00:00')-new Date(t+'T00:00'))/864e5);return `<div>${e.d.slice(5).replace('-','/')} ${esc(e.t)} <b>${dd?'D-'+dd:'오늘!'}</b></div>`}).join('')}</div>`;
  h+=`<div class="row t-only"><button class="btn" id="e" type="button">✏️ 일정 고치기</button><button class="btn" id="ni" type="button">나이스에서 이번 달 불러오기</button></div>`;
  b.innerHTML=h;$('#p',b).onclick=()=>{cur.setMonth(m-1);draw()};$('#n',b).onclick=()=>{cur.setMonth(m+1);draw()};
  $('#e',b).onclick=()=>editText('학급 일정',DB.cal.slice().sort((a,b)=>a.d<b.d?-1:1).map(e=>e.d+' '+e.t).join('\n'),v=>{DB.cal=lines(v).map(l=>{const m2=/^(\d{4}-\d{2}-\d{2})\s+(.+)$/.exec(l);return m2?{d:m2[1],t:m2[2]}:null}).filter(Boolean)},'한 줄에 하나: <b>2026-10-09 한글날</b>');
  $('#ni',b).onclick=async()=>{if(!neisReady()){toast('선생님 설정에서 학교를 먼저 정해 주세요');return}
   try{const rows=await neisGet(new Date(y,m,1),new Date(y,m,days));
    let n=0;rows.forEach(r=>{const d=r.AA_YMD.replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3');if(r.EVENT_NM&&r.EVENT_NM!=='토요휴업일'&&!DB.cal.some(e=>e.d===d&&e.t===r.EVENT_NM)){DB.cal.push({d,t:r.EVENT_NM});n++}});save();draw();toast(n+'개 일정을 더했어요')}catch(err){toast('불러오지 못했어요: '+err.message,3500)}}};
 draw()});


/* ===== 내 업무 일정(2026-12-02 선생님 요청): 선생님마다 자기 구글 시트를 연결하거나 PDF를 올려 '오늘 한눈에'에 오늘 업무를 띄움 =====
   주소·자료는 이 기기 브라우저에만(DB.work). 시트는 '링크가 있는 모든 사용자 보기' 또는 '웹에 게시'여야 읽힘(gviz CSV).
   읽는 꼴 ① 학교 행사 계획표: 탭 이름 'N월', 첫 줄 'N월 … 일'·'요일'·'행사…'·'추진업무'…, 칸 안의 줄마다 일정 하나(머리글 없는 칸은 메모라 뺌)
           ② 양식: 날짜·끝 날짜·시간·할 일·분류·메모 */
const WK={busy:false,err:'',p:null};
function csvParse(t){const R=[];let row=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];
 if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
 else if(ch==='"')q=true;else if(ch===','){row.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;row.push(c);R.push(row);row=[];c=''}else c+=ch}
 if(c!==''||row.length){row.push(c);R.push(row)}return R}
function sheetInfo(u){u=String(u||'').trim();let m=/\/spreadsheets\/d\/e\/([\w-]+)/.exec(u);
 if(m){const g=/[?&#]gid=(\d+)/.exec(u);return {pub:1,csv:`https://docs.google.com/spreadsheets/d/e/${m[1]}/pub?output=csv${g?'&gid='+g[1]:''}`}}
 m=/\/spreadsheets\/d\/([\w-]+)/.exec(u);if(!m)return null;const g=/[?&#]gid=(\d+)/.exec(u);
 return {id:m[1],gid:g?g[1]:'',csv:(x)=>`https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq?tqx=out:csv&`+(x?'sheet='+encodeURIComponent(x):(g?'gid='+g[1]:''))}}
/* ===== 학생 명단(2026-12-03 선생님 요청): 직접 입력(번호 이름 · 번호 · 이름 · 숫자 하나 = 1~그 수) · 구글 시트 · 엑셀(.xlsx·.xls·.csv) · 한글(.hwpx) =====
   어디서 읽든 '번호 이름' 줄로 바꿔 설정 칸에 넣고, 선생님이 확인한 뒤 저장 */
const RS_NO=/^(\d{1,3})\s*번?$/,RS_HN=/^(번호|번)$/,RS_HM=/^(이름|성명|학생이름|학생명)$/;
function rosterRows(rows){rows=rows.map(r=>r.map(c=>String(c==null?'':c).replace(/\s+/g,' ').trim())).filter(r=>r.some(Boolean));
 let ni=-1,mi=-1;const hi=rows.findIndex(r=>r.some(c=>RS_HN.test(c.replace(/\s/g,''))||RS_HM.test(c.replace(/\s/g,''))));
 if(hi>=0&&hi<6){const h=rows[hi].map(c=>c.replace(/\s/g,''));ni=h.findIndex(c=>RS_HN.test(c));mi=h.findIndex(c=>RS_HM.test(c));rows=rows.slice(hi+1)}
 const out=[];for(const r of rows){let no=null,nm='';
  if(ni>=0||mi>=0){if(ni>=0){const m=RS_NO.exec(r[ni]||'');if(m)no=+m[1]}if(mi>=0)nm=r[mi]||''}
  else if(r.length===1){const m=/^(\d{1,3})\s*번?[\s.:)]*(.*)$/.exec(r[0]);if(m){no=+m[1];nm=m[2].trim()}else nm=r[0]}
  else for(const c of r){const m=RS_NO.exec(c);if(m&&no===null){no=+m[1];continue}if(!nm&&/[가-힣A-Za-z]/.test(c))nm=c}
  if(no===null&&!nm)continue;out.push({no,nm:nm.slice(0,20)})}
 let last=0;out.forEach(x=>{if(x.no===null||x.no<0)x.no=last+1;last=x.no});return out.slice(0,40)}
function rosterParse(txt){const t=String(txt||'').trim();if(!t)return null;
 if(/^\d{1,2}$/.test(t)){const n=Math.max(1,Math.min(40,+t));return Array.from({length:n},(_,i)=>({no:i+1,nm:''}))}
 return rosterRows(t.split(/\r?\n/).map(l=>l.split(/\t|,|;/)))}
function rosterText(){if(!String(DB.names||'').trim()&&!numList().length)return String(N());
 return Array.from({length:N()},(_,i)=>{const n=i+1,nm=nmOf(n);return rno(n)+(nm?' '+nm:'')}).join('\n')}
function rosterLines(L){return L.map(x=>x.no+(x.nm?' '+x.nm:'')).join('\n')}
function loadLib(src,ok){return ok()?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=()=>ok()?res():rej(new Error('읽기 도구를 불러오지 못했어요'));s.onerror=()=>rej(new Error('읽기 도구를 받지 못했어요(인터넷 연결 확인)'));document.head.appendChild(s)})}
async function rosterFile(f){const nm=f.name.toLowerCase();
 if(/\.hwp$/.test(nm))throw new Error('한글 .hwp 파일은 읽을 수 없어요. 한글에서 [다른 이름으로 저장 → HWPX]로 저장해 올리거나, 표를 복사해 위 칸에 붙여 넣어 주세요.');
 if(/\.(csv|txt)$/.test(nm)){const t=await f.text();return /\.csv$/.test(nm)?rosterRows(csvParse(t)):rosterParse(t)||[]}
 if(/\.(xlsx|xls)$/.test(nm)){await loadLib('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',()=>!!window.XLSX);
  const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});let best=[];
  wb.SheetNames.forEach(sn=>{const L=rosterRows(XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:false,defval:''}));if(L.length>best.length)best=L});return best}
 if(/\.hwpx$/.test(nm)){await loadLib('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',()=>!!window.JSZip);
  const z=await JSZip.loadAsync(await f.arrayBuffer());const secs=Object.keys(z.files).filter(k=>/^Contents\/section\d+\.xml$/i.test(k)).sort();let rows=[],lines=[];
  for(const k of secs){const d=new DOMParser().parseFromString(await z.file(k).async('string'),'application/xml');const tx=e=>[...e.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join('');
   [...d.getElementsByTagNameNS('*','tr')].forEach(tr=>rows.push([...tr.children].filter(c=>c.localName==='tc').map(tx)));
   [...d.getElementsByTagNameNS('*','p')].forEach(pp=>{if(!pp.closest||!pp.parentElement)return;let up=pp.parentElement,inT=false;while(up){if(up.localName==='tc'){inT=true;break}up=up.parentElement}if(!inT){const t=tx(pp).trim();if(t)lines.push(t)}})}
  const A=rosterRows(rows),B=rosterParse(lines.join('\n'))||[];return A.length>=B.length?A:B}
 throw new Error('엑셀(.xlsx·.xls·.csv)이나 한글(.hwpx) 파일을 골라 주세요.')}
async function rosterSheet(u){const si=sheetInfo(u);if(!si)throw new Error('구글 시트 주소가 아니에요');
 const r=await fetch(si.pub?si.csv:si.csv());if(!r.ok)throw new Error('시트를 읽지 못했어요. 공유를 \'링크가 있는 모든 사용자 · 뷰어\'로 해 주세요.');
 const t=await r.text();if(/^\s*</.test(t))throw new Error('시트를 읽지 못했어요. 공유를 \'링크가 있는 모든 사용자 · 뷰어\'로 해 주세요.');return rosterRows(csvParse(t))}
const WD='일월화수목금토';
/* 연도 없는 날짜 → 요일이 맞는 해(올해 앞뒤), 요일이 없으면 오늘에서 가까운 해 */
function pickYear(mo,d,wd){const y0=new Date().getFullYear(),ys=[y0,y0+1,y0-1];
 if(wd){const k=WD.indexOf(wd);const f=ys.find(y=>new Date(y,mo-1,d).getDay()===k);if(f)return f}
 const now=Date.now();return ys.sort((a,b)=>Math.abs(new Date(a,mo-1,d)-now)-Math.abs(new Date(b,mo-1,d)-now))[0]}
function toYmd(y,mo,d){return y+'-'+pad(mo)+'-'+pad(d)}
/* 글에서 날짜 하나 찾기: 2026-12-03 · 2026.12.3 · 2026. 12. 3. · 12/3 · 12.3(수) · 12월 3일 */
function findDate(t,wdHint){t=String(t||'');let m=/(20\d\d)\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/.exec(t);
 if(m&&+m[2]<=12&&+m[3]<=31)return {d:toYmd(+m[1],+m[2],+m[3]),i:m.index,n:m[0].length};
 m=/(\d{1,2})\s*월\s*(\d{1,2})\s*일(?:\s*\(?([일월화수목금토])\)?)?/.exec(t)||/(?:^|[^\d.\/])(\d{1,2})\s*[./]\s*(\d{1,2})\.?\s*(?:\(([일월화수목금토])\))?/.exec(t);
 if(m&&+m[1]>=1&&+m[1]<=12&&+m[2]>=1&&+m[2]<=31){const y=pickYear(+m[1],+m[2],m[3]||wdHint);return {d:toYmd(y,+m[1],+m[2]),i:m.index,n:m[0].length}}
 return null}
/* 꼬리표 이름(2026-12-15 선생님: 행사 계획표의 '추진업무'는 내 업무가 아니라 학교 추진업무) — 읽어 둔 일정에도 보일 때 바꿈 */
const wcLab=c=>/^추진\s*업무$/.test(c)?'학교 추진업무':c;
const WCAT=h=>String(h||'').split(/[,·/(]/)[0].replace(/\s+/g,' ').trim();
/* 표 → 일정 목록 [{d,e,tm,t,c}] */
function tableItems(R){const H=R.findIndex(r=>r.some(c=>/날짜|일자|^\s*\d{1,2}\s*월.*일|^\s*일\s*$/.test(c)));if(H<0)return [];
 const h=R[H].map(x=>String(x||'').trim()),fi=re=>h.findIndex(x=>re.test(x));
 const mh=/(\d{1,2})\s*월/.exec(h.find(x=>/\d{1,2}\s*월/.test(x))||'');
 let dc=fi(/날짜|일자|시작/);let dayMode=false;if(dc<0){dc=fi(/^\s*\d{1,2}\s*월.*일|^\s*일\s*$/);dayMode=!!mh}
 const ec=fi(/끝|종료|까지/),wc=fi(/요일/),tc=fi(/^시간|^시각/),cc=fi(/^분류|^구분|^종류/),mc=fi(/^메모|^장소|^비고/);
 const used=new Set([dc,ec,wc,tc,cc,mc].filter(x=>x>=0));
 const tcols=h.map((x,i)=>i).filter(i=>!used.has(i)&&h[i]&&!/작성|주의|참고/.test(h[i]));
 const out=[];let last=null;
 for(const r of R.slice(H+1)){let d=null;const cell=String(r[dc]||'').trim(),wd=(String(r[wc]||'').trim().match(/[일월화수목금토]/)||[])[0];
  if(dayMode){const n=parseInt(cell,10);if(n>=1&&n<=31)d=toYmd(pickYear(+mh[1],n,wd),+mh[1],n)}else{const f=findDate(cell,wd);d=f&&f.d}
  if(!d){if(!cell&&last)d=last;else continue}last=d;
  const e=ec>=0?(findDate(r[ec])||{}).d||'':'',tm=tc>=0?String(r[tc]||'').trim():'';
  tcols.forEach(i=>{String(r[i]||'').split(/\n+/).map(x=>x.trim()).filter(x=>x&&!/^[-–—·]+$/.test(x)).forEach(t=>{
   out.push({d,e:e>d?e:'',tm:tm||((/(\d{1,2}:\d{2})/.exec(t)||[])[1]||''),t,c:cc>=0?String(r[cc]||'').trim():(tcols.length>1||!/^할\s*일|업무|내용|일정|제목/.test(h[i])?WCAT(h[i]):''),m:mc>=0?String(r[mc]||'').trim():''})})})}
 return out}
/* 받침에 따라 조사 붙이기 */
function jo(w,a,b){const c=String(w||'').trim().slice(-1).charCodeAt(0);return c>=0xAC00&&c<=0xD7A3?((c-0xAC00)%28?a:b):a+'('+b+')'}
async function fetchCsv(u){const r=await fetch(u,{cache:'no-store'});if(!r.ok)throw new Error('시트를 열지 못했어요('+r.status+')');const t=await r.text();
 if(/^\s*</.test(t))throw new Error('공유 설정을 확인해 주세요 — "링크가 있는 모든 사용자: 뷰어"여야 읽을 수 있어요');return csvParse(t)}
/* 구글 시트 여러 개(2026-12-04 선생님 요청: 업무별·학년별·학교 전체 — 개수 제한 없음): DB.work.sheets=[{id,name,url,on,cache:{at,items,src}}]
   예전 한 개(DB.work.url·cache)는 처음 열 때 '학교 일정'이라는 이름으로 옮김 */
function wsheets(){const W=DB.work;if(!Array.isArray(W.sheets))W.sheets=[];
 if(W.url){if(!W.sheets.some(x=>x.url===W.url))W.sheets.unshift({id:'s'+Date.now().toString(36),name:'학교 일정',url:W.url,on:true,cache:W.cache&&W.cache.src===W.url?W.cache:{at:0,items:[],src:''}});W.url='';W.cache={at:0,items:[],src:''};save()}
 W.sheets.forEach(x=>{if(!x.cache)x.cache={at:0,items:[],src:''};if(x.on===undefined)x.on=true});return W.sheets}
const WKE={};
/* 구글 캘린더 연결(2026-12-15 선생님 요청, 방법 1): 드라이브 저장과 같은 구글 로그인(GCID)에 '캘린더 보기'(calendar.readonly) 허락을 따로 받아
   선생님 캘린더의 일정을 브라우저에서 바로 읽음(서버 없음). 2주 전 ~ 75일 뒤, 반복 일정은 하나씩 펼침. DB.work.cal={on,list:[{id,name,primary,color,on}],cache:{at,items}}
   출입증은 이 탭에만(sessionStorage 'hj-class-ctok', 1시간) — 지나면 읽어 둔 일정은 그대로 보이고 '⟳ 새로 읽기'(누를 때 구글 창)로 다시 읽음.
   '내 캘린더'(primary) 일정은 선생님 자기 일정이라 '내 업무'로 보고, 휴일·공유 캘린더는 학교 업무 쪽(낱말이 들면 내 업무)(workMine). 구글 클라우드에서 Google Calendar API를 켜야 함. calendar.readonly는 구글이 '민감한 범위'로 봐서
   검토 전에는 '확인되지 않은 앱' 화면이 나오고, 검토 전 허락한 사용자 수는 100명까지. */
/* 구글 할 일(2026-12-16 선생님 요청: 캘린더에서 동그라미가 붙은 '할 일'이 안 보임 — 할 일은 캘린더 일정이 아니라 Tasks API로 따로 읽음):
   같은 로그인에 '할 일 보기'(tasks.readonly)도 함께 받음. 허락하지 않으면 캘린더만 읽음. 할 일은 목록마다 C.list에 {id:'@t:<목록 id>',task:1}로 넣고(처음엔 켜짐) 마감 날짜(시각은 API가 주지 않음)로 둠, '내 업무'로 봄, 한 일은 ok.
   구글 클라우드에서 Google Tasks API를 켜야 함. */
/* 구글 캘린더 지우기·고치기(2026-12-17 선생님 요청: '구글 캘린더는 내 것이니까 지워지거나 고치게, 학교 업무 시트는 수정되면 안 됨'):
   내가 주인(owner)인 캘린더의 일정과 구글 할 일만 구글에서 지우고 고침 — 캘린더 'calendar.events', 할 일 'tasks' 허락을 함께 받음(CT.cw·CT.tw).
   휴일·공유 캘린더와 학교 시트·PDF는 지금처럼 읽기만 하고 이 사이트에서만 숨김. 지우기는 확인 창을 거침. */
const CAL_S='https://www.googleapis.com/auth/calendar.readonly',CALW='https://www.googleapis.com/auth/calendar.events',TSCOPE='https://www.googleapis.com/auth/tasks.readonly',TSW='https://www.googleapis.com/auth/tasks',CSCOPE=[CAL_S,CALW,TSW].join(' ');
const CT={tok:'',exp:0,err:'',tk:false,cw:false,tw:false};
try{const t=JSON.parse(sessionStorage.getItem('hj-class-ctok')||'null');if(t&&t.exp>Date.now()){CT.tok=t.tok;CT.exp=t.exp;CT.tk=!!t.tk;CT.cw=!!t.cw;CT.tw=!!t.tw}}catch(e){}
let cTok=null;
function ctokKeep(){try{CT.tok?sessionStorage.setItem('hj-class-ctok',JSON.stringify({tok:CT.tok,exp:CT.exp,tk:CT.tk,cw:CT.cw,tw:CT.tw})):sessionStorage.removeItem('hj-class-ctok')}catch(e){}}
const calTokOk=()=>!!CT.tok&&Date.now()<CT.exp;
function wcal(){const W=DB.work;if(!W.cal||typeof W.cal!=='object')W.cal={on:false,list:[],cache:{at:0,items:[]}};const C=W.cal;
 if(!Array.isArray(C.list))C.list=[];if(!C.cache||!Array.isArray(C.cache.items))C.cache={at:0,items:[]};
 if(!C.hide||typeof C.hide!=='object')C.hide={};if(!C.edit||typeof C.edit!=='object')C.edit={};return C}
/* 이 사이트에서만 숨기기·고치기(2026-12-15 선생님 요청: 구글 캘린더는 그대로 두고) — C.hide={열쇠:1}, C.edit={열쇠:{t,tm,m}} */
const calKey=x=>x.cid+'|'+(x.eid||x.d+'|'+x.t);
function calToken(){return loadGis().then(()=>new Promise((ok,no)=>{
 if(!cTok)cTok=google.accounts.oauth2.initTokenClient({client_id:GCID,scope:CSCOPE,callback:()=>{}});
 cTok.callback=r=>{if(r&&r.error){no(new Error(r.error==='access_denied'?'허락하지 않았어요':'로그인하지 못했어요 ('+r.error+')'));return}
  if(google.accounts.oauth2.hasGrantedAllScopes&&!google.accounts.oauth2.hasGrantedAllScopes(r,CAL_S)){no(new Error('구글 창에서 \'캘린더 보기\'에 체크해 주세요'));return}
  const G=s=>google.accounts.oauth2.hasGrantedAllScopes?google.accounts.oauth2.hasGrantedAllScopes(r,s):true;
  CT.tw=G(TSW);CT.tk=CT.tw||G(TSCOPE);CT.cw=G(CALW);
  CT.tok=r.access_token;CT.exp=Date.now()+((+r.expires_in||3600)-90)*1000;ctokKeep();ok()};
 cTok.error_callback=e=>no(new Error(e&&e.type==='popup_closed'?'로그인 창을 닫았어요':e&&e.type==='popup_failed_to_open'?'팝업이 막혀 있어요. 주소창 옆에서 팝업을 허용해 주세요':'로그인하지 못했어요'));
 cTok.requestAccessToken({prompt:''})}))}
async function cfetch(path,base){const r=await fetch((base||'https://www.googleapis.com/calendar/v3/')+path,{headers:{Authorization:'Bearer '+CT.tok}});
 if(r.status===401){CT.tok='';ctokKeep();throw new Error('로그인 시간이 끝났어요 — ⟳ 새로 읽기를 눌러 주세요')}
 if(r.status===403){let m='';try{m=((await r.json()).error||{}).message||''}catch(e){}
  throw new Error(/has not been used|disabled|not enabled/i.test(m)?'구글 클라우드에서 Google '+(base?'Tasks':'Calendar')+' API가 꺼져 있어요':'캘린더를 읽을 허락이 없어요 (403)')}
 if(!r.ok)throw new Error('캘린더를 읽지 못했어요 ('+r.status+')');return r.json()}
const chm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
async function calList(){const j=await cfetch('users/me/calendarList?minAccessRole=reader&maxResults=250');
 return (j.items||[]).filter(x=>!x.deleted).map(x=>({id:x.id,name:x.summaryOverride||x.summary||'캘린더',primary:!!x.primary,own:x.accessRole==='owner',color:x.backgroundColor||'#4A6FB0'}))}
async function calEvents(c){const a=new Date(),z=new Date();a.setDate(a.getDate()-14);a.setHours(0,0,0,0);z.setDate(z.getDate()+75);
 const out=[];let pt='',n=0;
 do{const q=new URLSearchParams({singleEvents:'true',orderBy:'startTime',timeMin:a.toISOString(),timeMax:z.toISOString(),maxResults:'250'});if(pt)q.set('pageToken',pt);
  const j=await cfetch('calendars/'+encodeURIComponent(c.id)+'/events?'+q);
  (j.items||[]).forEach(v=>{if(v.status==='cancelled'||!v.start)return;let d,e='',tm='';
   if(v.start.date){d=v.start.date;if(v.end&&v.end.date){const x=new Date(v.end.date+'T00:00:00');x.setDate(x.getDate()-1);const k=ymd(x);if(k>d)e=k}}
   else if(v.start.dateTime){const s=new Date(v.start.dateTime);d=ymd(s);tm=chm(s);if(v.end&&v.end.dateTime){const k=ymd(new Date(new Date(v.end.dateTime).getTime()-1));if(k>d)e=k}}
   if(!d)return;out.push({eid:String(v.id||''),d,e,tm,t:String(v.summary||'(제목 없음)').trim(),m:String(v.location||'').trim(),src:'cal',cid:c.id})});
  pt=j.nextPageToken||''}while(pt&&++n<8);return out}
const TBASE='https://tasks.googleapis.com/tasks/v1/';
async function taskLists(){const j=await cfetch('users/@me/lists?maxResults=100',TBASE);
 return (j.items||[]).map(x=>({id:'@t:'+x.id,name:x.title||'할 일',primary:false,task:1,color:'#B0175A'}))}
async function taskItems(c){const a=new Date(),z=new Date();a.setDate(a.getDate()-14);a.setHours(0,0,0,0);z.setDate(z.getDate()+75);
 const out=[];let pt='',n=0;
 do{const q=new URLSearchParams({showCompleted:'true',showHidden:'true',maxResults:'100',dueMin:a.toISOString(),dueMax:z.toISOString()});if(pt)q.set('pageToken',pt);
  const j=await cfetch('lists/'+encodeURIComponent(c.id.slice(3))+'/tasks?'+q,TBASE);
  (j.items||[]).forEach(v=>{if(v.deleted||!v.due||!v.title)return;
   out.push({eid:String(v.id||''),d:String(v.due).slice(0,10),e:'',tm:'',t:String(v.title).trim(),m:String(v.notes||'').trim().split('\n')[0].slice(0,120),src:'cal',cid:c.id,task:1,ok:v.status==='completed'?1:0})});
  pt=j.nextPageToken||''}while(pt&&++n<8);return out}
async function loadCal(force){const C=wcal();if(!C.on)return;
 if(!force&&C.cache.at&&Date.now()-C.cache.at<30*60e3)return;
 if(!calTokOk()){CT.err=C.cache.at?'':'이 컴퓨터에서는 캘린더 로그인이 한 번 더 필요해요 — ⟳ 새로 읽기를 눌러 주세요';return}
 try{const L=await calList(),old={};C.list.forEach(x=>old[x.id]=x.on);let terr='';
  if(CT.tk){try{L.push(...await taskLists())}catch(e){terr=e.message||'할 일을 읽지 못했어요'}}
  if(!CT.tk||terr)C.list.filter(x=>x.task).forEach(x=>L.push(x));
  C.list=L.map(x=>Object.assign(x,{on:x.id in old?old[x.id]:(x.primary||!!x.task)}));
  let items=[];for(const c of C.list.filter(x=>x.on&&!x.task))items=items.concat(await calEvents(c));
  if(CT.tk&&!terr){for(const c of C.list.filter(x=>x.on&&x.task)){try{items=items.concat(await taskItems(c))}catch(e){terr=e.message||'할 일을 읽지 못했어요';break}}}
  if(!CT.tk||terr)items=items.filter(x=>!x.task).concat(C.cache.items.filter(x=>x.task&&C.list.some(c=>c.id===x.cid&&c.on)));
  /* 읽는 동안 드라이브에서 자료를 다시 불러와 DB가 바뀌었을 수 있어(2026-12-16 선생님: 캘린더 일정이 안 보임) 지금 DB의 캘린더 칸에 넣음 */
  const N=wcal();if(N!==C){N.list=C.list;N.on=N.on||C.on}N.cache={at:Date.now(),items};CT.err=terr?'할 일: '+terr:'';save()}
 catch(e){CT.err=e.message||'캘린더를 읽지 못했어요'}}
function calItems(){const C=wcal();if(!C.on)return [];const nm={};C.list.forEach(x=>{if(x.on)nm[x.id]=x.primary?'내 캘린더':x.task?(x.name&&!/^(내 할 일 목록|My Tasks)$/.test(x.name)?'할 일 · '+x.name:'할 일'):x.name});const pr={},ow={};C.list.forEach(x=>{pr[x.id]=x.primary||!!x.task;ow[x.id]=!!(x.own||x.primary||x.task)});
 return C.cache.items.filter(x=>x.cid in nm&&!C.hide[calKey(x)]).map(x=>{const k=calKey(x),ed=C.edit[k];
  return Object.assign({},x,{cn:nm[x.cid],pri:!!pr[x.cid],own:!!ow[x.cid],ck:k},ed?{t:ed.t||x.t,tm:ed.tm!==undefined?ed.tm:x.tm,m:ed.m!==undefined?ed.m:x.m,ed:1}:{})})}
function calFind(k){return wcal().cache.items.find(x=>calKey(x)===k)}
function calRedraw(){try{refresh()}catch(e){}}
function calHide(k){const C=wcal(),x=calFind(k);C.hide[k]=1;save();calRedraw();toast(`'${x?x.t:'일정'}'${jo(x?x.t:'일정','을','를')} 이 사이트에서만 숨겼어요 (구글 캘린더는 그대로예요)`,3200)}
function calEdit(k){const C=wcal(),x=calFind(k);if(!x)return;const ed=C.edit[k]||{},cur={t:ed.t||x.t,tm:ed.tm!==undefined?ed.tm:x.tm,m:ed.m!==undefined?ed.m:(x.m||'')};
 modal(`<h3>일정 고치기</h3><div class="note">이 사이트에서만 바뀌어요. 구글 캘린더의 일정은 그대로예요.</div>
  <div class="wk-ef"><label>제목<input class="inp" id="ceT" value="${esc(cur.t)}" maxlength="120"></label><label>시각<input class="inp" id="ceM" type="time" value="${esc(cur.tm||'')}"></label><label>메모<input class="inp" id="ceN" value="${esc(cur.m)}" maxlength="120" placeholder="예: 장소·준비물"></label></div>
  <div class="small">원래 제목: ${esc(x.t)}${x.tm?' · '+x.tm:''}</div>
  <div class="row" style="justify-content:flex-end">${C.edit[k]?'<button class="btn" id="ceR" type="button">원래대로</button>':''}<button class="btn" id="ceX" type="button">숨기기</button><button class="btn" id="ceC" type="button">취소</button><button class="btn pri" id="ceO" type="button">저장</button></div>`,(B,close)=>{
  $('#ceC',B).onclick=close;$('#ceX',B).onclick=()=>{close();calHide(k)};if($('#ceR',B))$('#ceR',B).onclick=()=>{delete C.edit[k];save();close();calRedraw();toast('원래 일정으로 되돌렸어요')};
  $('#ceO',B).onclick=()=>{const t=$('#ceT',B).value.trim(),tm=$('#ceM',B).value,m=$('#ceN',B).value.trim();if(!t){toast('제목을 적어 주세요');return}
   if(t===x.t&&tm===(x.tm||'')&&m===(x.m||''))delete C.edit[k];else C.edit[k]={t,tm,m};save();close();calRedraw();toast('이 사이트에서만 고쳤어요')};
  setTimeout(()=>$('#ceT',B).focus(),50)})}
/* 구글에 쓰기(2026-12-17) — 내 캘린더 일정·할 일만. 허락(CT.cw·CT.tw)이 없거나 시간이 지났으면 구글 창으로 다시 받음 */
async function gw(method,path,body,base){const r=await fetch((base||'https://www.googleapis.com/calendar/v3/')+path,{method,headers:Object.assign({Authorization:'Bearer '+CT.tok},body?{'Content-Type':'application/json'}:{}),body:body?JSON.stringify(body):undefined});
 if(r.status===401){CT.tok='';ctokKeep();throw new Error('로그인 시간이 끝났어요 — 다시 눌러 주세요')}
 if(r.status===404||r.status===410)return null;
 if(r.status===403){let m='';try{m=((await r.json()).error||{}).message||''}catch(e){}throw new Error(/insufficient|scope/i.test(m)?'구글 창에서 \'일정 고치기\' 허락에 체크해 주세요':/has not been used|disabled|not enabled/i.test(m)?'구글 클라우드에서 Google '+(base?'Tasks':'Calendar')+' API가 꺼져 있어요':'고칠 허락이 없어요 (403)')}
 if(!r.ok)throw new Error('구글에 저장하지 못했어요 ('+r.status+')');return r.status===204?{}:r.json()}
async function gwTok(task){if(!calTokOk()||!(task?CT.tw:CT.cw))await calToken();if(!(task?CT.tw:CT.cw))throw new Error('구글 창에서 \''+(task?'할 일 고치기':'일정 고치기')+'\' 허락에 체크해 주세요')}
const gpath=x=>x.task?'lists/'+encodeURIComponent(x.cid.slice(3))+'/tasks/'+encodeURIComponent(x.eid):'calendars/'+encodeURIComponent(x.cid)+'/events/'+encodeURIComponent(x.eid);
const gname=x=>x.task?'구글 할 일':'구글 캘린더';
function calOwn(k){const x=calFind(k);if(!x||!x.eid)return null;const c=wcal().list.find(y=>y.id===x.cid);return c&&(c.own||c.primary||c.task)?x:null}
function calDelAsk(k){const x=calOwn(k);if(!x){calHide(k);return}const C=wcal();
 modal(`<h3>'${esc(x.t)}' 지우기</h3><div class="note">${gname(x)}에서 지우면 휴대폰·다른 컴퓨터의 ${gname(x)}에서도 사라지고 되돌릴 수 없어요.${x.task?'':' 반복 일정이면 이날 하루만 지워요.'}</div>
  <div class="row" style="justify-content:flex-end;flex-wrap:wrap"><button class="btn" id="cdC" type="button">취소</button><button class="btn" id="cdH" type="button">이 사이트에서만 숨기기</button><button class="btn pri wk-danger" id="cdD" type="button">${gname(x)}에서 지우기</button></div>`,(B,close)=>{
  $('#cdC',B).onclick=close;$('#cdH',B).onclick=()=>{close();calHide(k)};
  $('#cdD',B).onclick=async e=>{const bt=e.currentTarget;bt.disabled=true;try{await gwTok(x.task);await gw('DELETE',gpath(x),null,x.task?TBASE:'');
   const N=wcal();N.cache.items=N.cache.items.filter(y=>calKey(y)!==k);delete N.hide[k];delete N.edit[k];save();close();calRedraw();toast(`'${x.t}'${jo(x.t,'을','를')} ${gname(x)}에서 지웠어요`,3200)}
   catch(er){bt.disabled=false;toast(er.message||'지우지 못했어요',4200)}};setTimeout(()=>$('#cdC',B).focus(),50)})}
function calEditG(k){const x=calOwn(k);if(!x){calEdit(k);return}const C=wcal(),T=!!x.task;
 modal(`<h3>${T?'할 일':'일정'} 고치기</h3><div class="note">${gname(x)}에 저장돼요. 휴대폰·다른 컴퓨터의 ${gname(x)}도 함께 바뀌어요.</div>
  <div class="wk-ef"><label>제목<input class="inp" id="ceT" value="${esc(x.t)}" maxlength="200"></label><label>날짜<input class="inp" id="ceD" type="date" value="${esc(x.d)}"></label>${T?`<label class="wk-ck"><input type="checkbox" id="ceK"${x.ok?' checked':''}> 한 일로 표시</label>`:`<label>시각<input class="inp" id="ceM" type="time" value="${esc(x.tm||'')}"><span class="small">비우면 하루 종일</span></label><label>장소<input class="inp" id="ceN" value="${esc(x.m||'')}" maxlength="200"></label>`}</div>
  <div class="row" style="justify-content:flex-end;flex-wrap:wrap"><button class="btn" id="ceX" type="button">지우기…</button><button class="btn" id="ceC" type="button">취소</button><button class="btn pri" id="ceO" type="button">${gname(x)}에 저장</button></div>`,(B,close)=>{
  $('#ceC',B).onclick=close;$('#ceX',B).onclick=()=>{close();calDelAsk(k)};
  $('#ceO',B).onclick=async e=>{const t=$('#ceT',B).value.trim(),d=$('#ceD',B).value||x.d;if(!t){toast('제목을 적어 주세요');return}const bt=e.currentTarget;bt.disabled=true;
   try{await gwTok(T);let upd={t,d};
    if(T){const ok=$('#ceK',B).checked;const body={title:t,due:d+'T00:00:00.000Z',status:ok?'completed':'needsAction'};if(!ok)body.completed=null;
     if(!await gw('PATCH',gpath(x),body,TBASE))throw new Error('구글 할 일에서 찾지 못했어요');upd.ok=ok?1:0}
    else{const tm=$('#ceM',B).value,m=$('#ceN',B).value.trim(),body={summary:t,location:m};upd.tm=tm;upd.m=m;
     if(d!==x.d||tm!==(x.tm||'')){const v=await cfetch(gpath(x));const tz=(v.start&&v.start.timeZone)||Intl.DateTimeFormat().resolvedOptions().timeZone;
      if(tm){let dur=36e5;if(v.start.dateTime&&v.end&&v.end.dateTime)dur=Math.max(0,new Date(v.end.dateTime)-new Date(v.start.dateTime));const s=new Date(d+'T'+tm+':00'),z=new Date(s.getTime()+dur);
       body.start={dateTime:s.toISOString(),timeZone:tz,date:null};body.end={dateTime:z.toISOString(),timeZone:tz,date:null};upd.e=ymd(new Date(z.getTime()-1))>d?ymd(new Date(z.getTime()-1)):''}
      else{let n=1;if(v.start.date&&v.end&&v.end.date)n=Math.max(1,Math.round((new Date(v.end.date+'T00:00:00')-new Date(v.start.date+'T00:00:00'))/864e5));const z=new Date(d+'T00:00:00');z.setDate(z.getDate()+n);
       body.start={date:d,dateTime:null,timeZone:null};body.end={date:ymd(z),dateTime:null,timeZone:null};const l=new Date(z);l.setDate(l.getDate()-1);upd.e=ymd(l)>d?ymd(l):''}}
     if(!await gw('PATCH',gpath(x),body))throw new Error('구글 캘린더에서 찾지 못했어요')}
    const N=wcal(),it=N.cache.items.find(y=>calKey(y)===k);if(it)Object.assign(it,upd);delete N.edit[k];save();close();calRedraw();toast(`${gname(x)}에 저장했어요`,2800)}
   catch(er){bt.disabled=false;toast(er.message||'저장하지 못했어요',4200)}};
  setTimeout(()=>$('#ceT',B).focus(),50)})}
/* 첫 화면에서 넘어온 지우기(#cdel=열쇠) — 구글 로그인 창은 누름이 있어야 열려서 이 쪽의 확인 창 단추로 지움 */
function calDelHash(){const h=location.hash.match(/^#cdel=(.+)$/);if(!h)return;let k='';try{k=decodeURIComponent(h[1])}catch(e){}history.replaceState(null,'',location.pathname+location.search);if(k&&calFind(k))setTimeout(()=>calDelAsk(k),300)}
/* 학교 일정(시트·PDF) 숨기기(2026-12-16 선생님 요청: 첫 화면 오늘의 업무의 ✕) — DB.work.hideS={열쇠:1}, 열쇠 = 's|날짜|제목'(PDF는 'p|…'). 첫 화면 theme.js도 같은 열쇠 */
const skey=x=>(x.src==='pdf'?'p':x.src==='neis'?'n':'s')+'|'+x.d+'|'+x.t;
function whideS(){const W=DB.work;if(!W.hideS||typeof W.hideS!=='object')W.hideS={};return W.hideS}
/* 나이스 학사 일정(2026-12-17 선생님 요청: 학급 달력 단추를 눌러야만 보여 번거로움) — 선생님 설정에서 학교를 정했으면 저절로 읽어(6시간마다)
   업무 쪽 '학교 업무'·'다가오는 일', 첫 화면 '오늘의 업무', 학급 달력에 보임. DB.work.neis={off,cache:{at,src,items}}.
   인증키가 없으면 나이스가 한 번에 5개만 주고 다음 쪽도 같은 5개를 줘서(2026-12-17 확인), 5개가 넘는 기간은 반으로 나눠 다시 읽음 */
function wneis(){const W=DB.work;if(!W.neis||typeof W.neis!=='object')W.neis={};if(!W.neis.cache)W.neis.cache={at:0,src:'',items:[]};return W.neis}
const neisSrc=()=>neisReady()?DB.neis.office+'/'+DB.neis.school:'';
const neisOn=()=>!!neisSrc()&&!wneis().off;
function neisItems(){const N=wneis();return neisOn()&&N.cache.src===neisSrc()?N.cache.items.map(x=>Object.assign({src:'neis'},x)):[]}
async function neisRaw(a,b){const n=DB.neis,q=new URLSearchParams(Object.assign({Type:'json',pIndex:1,pSize:n.key?1000:5},n.key?{KEY:n.key}:{},{ATPT_OFCDC_SC_CODE:n.office,SD_SCHUL_CODE:n.school,AA_FROM_YMD:a,AA_TO_YMD:b}));
 const j=await (await fetch('https://open.neis.go.kr/hub/SchoolSchedule?'+q)).json();
 if(j.RESULT){if(/INFO-200/.test(j.RESULT.CODE||''))return {n:0,rows:[]};throw new Error(j.RESULT.MESSAGE||'불러오지 못했어요')}
 const S=j.SchoolSchedule||[];return {n:+((S[0]||{}).head||[{}])[0].list_total_count||0,rows:(S[1]&&S[1].row)||[]}}
async function neisGet(a,b){const f=d=>ymd(d).replace(/-/g,''),r=await neisRaw(f(a),f(b));if(r.n<=r.rows.length)return r.rows;
 const days=Math.round((b-a)/864e5);if(days<1)return r.rows;const m=new Date(a);m.setDate(m.getDate()+Math.floor(days/2));const m2=new Date(m);m2.setDate(m2.getDate()+1);
 const [x,y]=await Promise.all([neisGet(a,m),neisGet(m2,b)]);return x.concat(y)}
function neisMerge(rows){const L=rows.filter(r=>r.EVENT_NM&&r.AA_YMD&&!/토요휴업일/.test(r.EVENT_NM)).map(r=>({d:String(r.AA_YMD).replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3'),t:String(r.EVENT_NM).trim()})).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
 /* 같은 이름이 사흘 안에 이어지면(방학·주간 행사) 한 줄로 '~끝 날' */
 const out=[],last={};L.forEach(x=>{const p=last[x.t];if(p&&(p.e||p.d)===x.d)return;if(p&&(new Date(x.d+'T00:00')-new Date((p.e||p.d)+'T00:00'))/864e5<=3)p.e=x.d;else{const o={d:x.d,t:x.t};out.push(o);last[x.t]=o}});return out}
async function loadNeis(force){if(!neisOn())return;const src=neisSrc(),N=wneis();if(!force&&N.cache.src===src&&Date.now()-N.cache.at<6*3600e3)return;
 try{const a=new Date();a.setDate(a.getDate()-14);const b=new Date();b.setDate(b.getDate()+75);const items=neisMerge(await neisGet(a,b));
  if(neisSrc()!==src)return;wneis().cache={at:Date.now(),src,items};delete WKE.neis;save()}catch(e){WKE.neis=e.message||'불러오지 못했어요'}}
function workItems(){const sh=wsheets(),many=sh.length>1,hs=whideS();let out=[];sh.forEach(x=>{if(x.on&&x.cache.src===x.url)out=out.concat(x.cache.items.map(y=>Object.assign({},y,many?{sn:x.name||'시트'}:{})))});
 return out.concat(DB.work.pdf.map(x=>Object.assign({src:'pdf'},x)),neisItems()).filter(x=>!hs[skey(x)]).concat(calItems())}
function workLinked(){return wsheets().length||DB.work.pdf.length||wcal().on||neisOn()}
function workErr(){const sh=wsheets(),e=sh.filter(x=>WKE[x.id]);const a=e.length?(sh.length>1?e.map(x=>(x.name||'시트')+': '+WKE[x.id]).join(' · '):WKE[e[0].id]):'';
 const c=wcal().on&&CT.err?'캘린더: '+CT.err:'',n=neisOn()&&WKE.neis?'나이스: '+WKE.neis:'';return [a,c,n].filter(Boolean).join(' · ')}
function workAt(){return Math.max(0,...wsheets().filter(x=>x.cache.src===x.url).map(x=>x.cache.at||0),wcal().on?wcal().cache.at||0:0,neisOn()&&wneis().cache.src===neisSrc()?wneis().cache.at||0:0)}
async function loadSheet(x,force){if(!force&&x.cache.src===x.url&&Date.now()-x.cache.at<30*60e3)return;
 const S=sheetInfo(x.url);if(!S){WKE[x.id]='구글 시트 주소가 아니에요';return}delete WKE[x.id];
 try{let items=[];
  if(S.pub){items=tableItems(await fetchCsv(S.csv))}
  else{/* 탭 이름이 'N월'이면 이번 달·다음 달 탭을 읽음(받은 표의 머리글 달이 맞을 때만) */
   const now=new Date(),ms=[now.getMonth()+1,(now.getMonth()+1)%12+1];let monthTabs=0;
   for(const mo of ms){try{const R=await fetchCsv(S.csv(mo+'월'));const hd=(R[0]||[]).join(' ');if(new RegExp('(^|\\D)'+mo+'\\s*월').test(hd)){items=items.concat(tableItems(R));monthTabs++}}catch(e){}}
   if(!monthTabs)items=tableItems(await fetchCsv(S.csv('')))}
  if(!items.length)throw new Error('날짜가 있는 일정을 찾지 못했어요');
  const nx=wsheets().find(y=>y.id===x.id&&y.url===x.url)||x;nx.cache={at:Date.now(),items,src:x.url};if(nx!==x)x.cache=nx.cache;save()}
 catch(e){WKE[x.id]=e.message||'불러오지 못했어요'}}
/* 이미 불러오는 중이면 끝날 때까지 기다렸다가 이어서 읽음(2026-12-24 요청 49번: 예전엔 그냥 건너뛰어, 다른 컴퓨터에서 시트를 읽는 사이 캘린더를 연결하면 캘린더 일정을 읽지 않았음) */
async function loadWork(force,only){while(WK.busy&&WK.p)await WK.p.catch(()=>{});if(WK.busy)return;
 const sh=wsheets().filter(x=>!only||x===only),cal=(!only||only==='cal')&&wcal().on,nis=(!only||only==='neis')&&neisOn();if(!sh.length&&!cal&&!nis)return;
 WK.busy=true;WK.p=Promise.all(sh.map(x=>loadSheet(x,force)).concat(cal?[loadCal(force)]:[],nis?[loadNeis(force)]:[]));try{await WK.p}finally{WK.busy=false;WK.err=workErr()}}
function workKw(){return String(DB.work.kw||'').split(/[,\n]/).map(x=>x.trim()).filter(Boolean)}
function workMine(t){if(t&&typeof t==='object'){if(t.src==='cal'&&t.pri)return true;t=t.t}const k=workKw();return k.length&&k.some(x=>t.includes(x))}
function workOn(day){const W=DB.work,all=workItems();
 let L=all.filter(x=>x.d===day||(x.e&&x.d<=day&&day<=x.e));if(W.only&&workKw().length)L=L.filter(x=>workMine(x));
 return L.sort((a,b)=>(a.tm||'99')<(b.tm||'99')?-1:(a.tm||'99')>(b.tm||'99')?1:(workMine(b)-workMine(a)))}
function workLi(x,big,ed){const mine=workMine(x);return `<li class="wk-i${mine?' mine':''}">${x.c?`<span class="wk-c">${esc(wcLab(x.c))}</span>`:''}${x.sn?`<span class="wk-c sn">${esc(x.sn)}</span>`:''}${x.src==='pdf'?'<span class="wk-c pdf">PDF</span>':''}${x.src==='neis'?'<span class="wk-c nis">나이스</span>':''}${x.src==='cal'?`<span class="wk-c cal${x.task?' tk':''}">${x.task?(x.ok?'✅':'☑️'):'📅'} ${esc(x.cn||'캘린더')}</span>`:''}<span${x.ok?' class="wk-done"':''}>${x.src==='cal'&&x.tm?`<b class="wk-tm">${x.tm}</b> `:''}${esc(x.t)}${x.e?` <span class="small">(~${+x.e.slice(5,7)}/${+x.e.slice(8)})</span>`:''}${big&&x.m?` <span class="small">· ${esc(x.m)}</span>`:''}${x.ed?' <span class="small wk-edm">(고침)</span>':''}</span>${ed&&(isT()||!DB.pin)?(x.ck?(x.own&&x.eid?`<span class="wk-ca"><button class="wk-cb" type="button" data-cedit="${esc(x.ck)}" aria-label="${gname(x)}에서 고치기" title="${gname(x)}에서 고치기">✏️</button><button class="wk-cb wk-cx" type="button" data-chide="${esc(x.ck)}" aria-label="지우기" title="${gname(x)}에서 지우기 또는 이 사이트에서만 숨기기">✕</button></span>`:`<span class="wk-ca"><button class="wk-cb" type="button" data-cedit="${esc(x.ck)}" aria-label="이 사이트에서만 고치기" title="이 사이트에서만 고치기">✏️</button><button class="wk-cb wk-cx" type="button" data-chide="${esc(x.ck)}" aria-label="이 사이트에서만 숨기기" title="이 사이트에서만 숨기기 (구글 캘린더는 그대로)">✕</button></span>`):x.src!=='cal'?`<span class="wk-ca"><button class="wk-cb wk-cx" type="button" data-shide="${esc(skey(x))}" aria-label="이 사이트에서만 숨기기" title="이 사이트에서만 숨기기 (시트는 그대로)">✕</button></span>`:''):''}</li>`}
function workHomeHTML(){const W=DB.work;if(W.home==='off'||!workLinked())return '';const L=workOn(ymd()),N=5;
 return `<div class="wk-home ${W.home==='all'?'':'t-only'}"><div class="wk-h">🗂️ 학교 일정 <button class="btn sm" data-open="work" type="button">자세히</button></div>
 ${L.length?`<ul class="wk-l">${L.slice(0,N).map(x=>workLi(x)).join('')}</ul>${L.length>N?`<div class="small">… ${L.length-N}개 더</div>`:''}`:`<div class="small">${WK.busy?'불러오는 중…':WK.err?esc(WK.err):'오늘은 적힌 일정이 없어요'}</div>`}</div>`}

/* ===== 업무 쪽(work/index.html, 2026-12-02 선생님 요청: 위 메뉴 '업무' — 오늘의 업무를 내 업무 · 학교 업무로 나눠서) =====
   같은 app.js를 body.pg-work로 엶. 학교 업무 = 연결한 시트·PDF의 그날 일정(내 낱말이 든 것은 내 업무로 옮김),
   내 업무 = 내 낱말이 든 학교 일정 + 이 쪽에서 직접 적는 할 일(DB.work.my, 이 기기에만). 비밀번호를 정했으면 선생님 모드에서만 보임. */
const PAGE=document.body.classList.contains('pg-work')?'work':'class';
let WDV=0;
/* 칸마다 '편집'을 눌러야 ✕(숨기기·지우기)가 나옴, '완료'를 누르면 사라짐(2026-12-16 선생님 요청 — 첫 화면 오늘의 업무와 같게) */
const WED={};
const wedB=c=>`<button class="wd-edit" type="button" data-wed="${c}" aria-pressed="${WED[c]?'true':'false'}">${WED[c]?'완료':'편집'}</button>`;
function workAll(day){const all=workItems();
 return all.filter(x=>x.d===day||(x.e&&x.d<=day&&day<=x.e)).sort((a,b)=>(a.tm||'99')<(b.tm||'99')?-1:(a.tm||'99')>(b.tm||'99')?1:0)}
function dayLabel(k){const d=new Date(k+'T00:00:00');return `${d.getMonth()+1}월 ${d.getDate()}일 ${DAYS[d.getDay()]}요일`}
function renderWorkDash(){const el=$('#workdash');if(!el)return;const W=DB.work;
 if(DB.pin&&!isT()){el.innerHTML=`<div class="wd-card wd-lock"><b>🔒 선생님 모드에서 볼 수 있어요</b><p class="small">업무 일정은 선생님 비밀번호를 정해 두어 잠겨 있어요.</p><button class="btn pri" type="button" id="wdT">선생님 모드 켜기</button></div>`;$('#wdT').onclick=()=>$('#tb').click();return}
 const x0=new Date();x0.setDate(x0.getDate()+WDV);const day=ymd(x0),today=day===ymd();
 const L=workAll(day),mine=L.filter(x=>workMine(x)),school=L.filter(x=>!workMine(x)),kw=workKw().length,linked=workLinked();
 const my=W.my.filter(x=>x.d===day);
 const at=new Date(workAt()),nsh=wsheets().length,ncal=wcal().on?1:0,nnis=neisOn()?1:0;
 const st=WK.busy?'불러오는 중…':WK.err?'⚠️ '+esc(WK.err):(nsh||ncal||nnis)&&workAt()?`${[nsh?'시트'+(nsh>1?' '+nsh+'개':''):'',ncal?'캘린더':'',nnis?'나이스':''].filter(Boolean).join('·')}에서 ${at.getHours()}:${pad(at.getMinutes())}에 불러옴`:'';
 const up=[];for(let i=1;i<=7;i++){const y=new Date(x0);y.setDate(y.getDate()+i);const k=ymd(y),l=workAll(k),m=W.my.filter(z=>z.d===k&&!z.ok);if(l.length||m.length)up.push([k,l,m])}
 const tab=(v,l,t)=>`<button class="wt-t${WDV===v?' on':''}" type="button" data-wdv="${v}"${WDV===v?' aria-current="date"':''}${t?` title="${t}"`:''}>${l}</button>`;
 const tdy=new Date(),md=`${tdy.getMonth()+1}/${tdy.getDate()}`;
 el.innerHTML=`<div class="wd-nav wd-tabs" role="navigation" aria-label="날짜 고르기">
  <button class="wt-t wt-ar" type="button" id="wdP" aria-label="전날" title="전날"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button>
  ${tab(-1,'어제')}${tab(0,'오늘 <span class="wt-md">'+md+'</span>')}${tab(1,'내일')}
  <button class="wt-t wt-ar" type="button" id="wdN" aria-label="뒷날" title="뒷날"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button>
  ${WDV<-1||WDV>1?`<span class="wt-t on wt-far" aria-current="date">${dayLabel(day)}</span>`:''}
  <span class="wt-cal"><button class="wt-t wt-ic" type="button" id="wdC" aria-label="날짜 고르기" title="날짜 고르기"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg></button><input type="date" id="wdD" value="${day}" tabindex="-1" aria-hidden="true"></span>
  <span class="sp"></span>
  <span class="wt-st" id="wdS">${st}</span>
  ${nsh||ncal||nnis?`<button class="wt-ib" type="button" id="wdR" aria-label="새로 불러오기" title="새로 불러오기"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></button>`:''}
  <button class="wt-gh" type="button" data-open="work" title="연결 설정"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>설정</button>${CL.on?'':'<button class="wt-gh" type="button" data-open="settings">드라이브에 저장</button>'}</div>
 ${linked?'':`<div class="wd-card wd-tip"><b>학교 업무 시트를 아직 연결하지 않았어요</b><p class="small">'⚙️ 연결 설정'에서 구글 시트 주소를 붙여 넣거나 PDF를 넣으면 날짜별 학교 일정이 여기에 나와요. 내 할 일은 지금 바로 적을 수 있어요.</p></div>`}
 <div class="wd-cols">
  <section class="wd-card wd-mine${WED.mine?' wd-ed':''}" aria-labelledby="wdh1"><h2 id="wdh1">내 업무<span class="cl-n">${mine.length+my.length}</span>${wedB('mine')}</h2>
   <form class="wd-add" id="wdF"><input class="inp" id="wdI" placeholder="할 일 적기 (예: 학부모 상담 2시)" autocomplete="off"><input class="inp wd-day" type="date" id="wdDay" value="${day}" aria-label="날짜" title="할 일 날짜"><button class="btn pri" type="submit">더하기</button></form>
   <ul class="wd-my">${my.map(z=>{const i=W.my.indexOf(z);return `<li><label><input type="checkbox" data-mi="${i}" ${z.ok?'checked':''}><span class="${z.ok?'ok':''}">${esc(z.t)}</span></label>${WED.mine?`<button class="wd-x" type="button" data-md="${i}" aria-label="지우기">✕</button>`:''}</li>`}).join('')}</ul>
   ${mine.length?`<div class="wd-sub">${mine.some(x=>x.src==='cal')?(mine.every(x=>x.src==='cal')?'내 캘린더':'학교 일정·내 캘린더'):'학교 일정 가운데 내 일'}</div><ul class="wk-l">${mine.map(x=>workLi(x,1,WED.mine)).join('')}</ul>`:''}
   ${!my.length&&!mine.length?`<div class="small wd-empty">${kw?'내 일이 없어요.':'⚙️ 연결 설정 › \'내 일정 고르기\'에 학년·반·이름 같은 낱말을 적으면, 학교 일정에서 그 낱말이 든 일을 이쪽으로 옮겨 보여 줘요.'}</div>`:''}
  </section>
  <section class="wd-card wd-school${WED.school?' wd-ed':''}" aria-labelledby="wdh2"><h2 id="wdh2">학교 업무<span class="cl-n">${school.length}</span>${wedB('school')}</h2>
   ${school.length?`<ul class="wk-l">${school.map(x=>workLi(x,1,WED.school)).join('')}</ul>`:`<div class="small wd-empty">${linked?(WK.busy?'불러오는 중…':'이날은 적힌 학교 일정이 없어요.'):'연결한 학교 일정이 없어요.'}</div>`}
  </section>
 </div>
 <section class="wd-card wd-up${WED.up?' wd-ed':''}" aria-labelledby="wdh3"><h2 id="wdh3">다가오는 일 <span class="small">(7일)</span>${wedB('up')}</h2>
  ${up.length?up.map(([k,l,m])=>`<div class="wd-ud"><div class="wd-udh">${dayLabel(k)}</div><ul class="wk-l">${m.map(z=>`<li class="wk-i mine"><span class="wk-c">내 할 일</span><span>${esc(z.t)}</span>${WED.up?`<span class="wk-ca"><button class="wk-cb wk-cx" type="button" data-md="${W.my.indexOf(z)}" aria-label="할 일 지우기" title="할 일 지우기">✕</button></span>`:''}</li>`).join('')}${l.map(x=>workLi(x,0,WED.up)).join('')}</ul></div>`).join(''):'<div class="small wd-empty">다가오는 일이 없어요.</div>'}
 </section>`;
 $('#wdP').onclick=()=>{WDV--;renderWorkDash()};$('#wdN').onclick=()=>{WDV++;renderWorkDash()};el.querySelectorAll('[data-wdv]').forEach(b=>b.onclick=()=>{WDV=+b.dataset.wdv;renderWorkDash()});
 {const di=$('#wdD');$('#wdC').onclick=()=>{try{di.showPicker()}catch(e){di.focus();di.click()}};di.onchange=()=>{if(!di.value)return;const a=new Date(di.value+'T00:00:00'),b=new Date(ymd()+'T00:00:00');WDV=Math.round((a-b)/864e5);renderWorkDash()}}
 if($('#wdR'))$('#wdR').onclick=async()=>{if(wcal().on&&!calTokOk()){try{await calToken();CT.err=''}catch(e){toast(e.message,3500)}}const p=loadWork(true);renderWorkDash();await p;renderWorkDash()};
 $('#wdF').onsubmit=e=>{e.preventDefault();const v=$('#wdI').value.trim();if(!v)return;const dd=/^\d{4}-\d\d-\d\d$/.test($('#wdDay').value)?$('#wdDay').value:day;W.my.push({d:dd,t:v,ok:false});save();renderWorkDash();if(dd!==day){const a=new Date(dd+'T00:00:00');toast(`${a.getMonth()+1}월 ${a.getDate()}일에 적었어요`,2400)}$('#wdI').focus()};
 el.querySelectorAll('[data-mi]').forEach(c=>c.onchange=()=>{W.my[c.dataset.mi].ok=c.checked;save();renderWorkDash()});
 el.querySelectorAll('[data-md]').forEach(c=>c.onclick=()=>{W.my=W.my.filter((z,j)=>j!==+c.dataset.md);save();renderWorkDash()});
 el.querySelectorAll('[data-wed]').forEach(b=>b.onclick=()=>{const c=b.dataset.wed;WED[c]=!WED[c];renderWorkDash();const nb=el.querySelector(`[data-wed="${c}"]`);if(nb)nb.focus()});
 /* 지난 할 일은 30일이 지나면 정리 */
 const old=new Date();old.setDate(old.getDate()-30);const ok=ymd(old);if(W.my.some(z=>z.d<ok)){W.my=W.my.filter(z=>z.d>=ok);save()}}

/* PDF: 이 기기 안에서 글자만 읽어(pdf.js, cdnjs) 날짜가 있는 줄을 찾고 → 확인 화면에서 고쳐 저장(파일은 어디로도 보내지 않음) */
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
function loadPdfJs(){return window.pdfjsLib?Promise.resolve(window.pdfjsLib):new Promise((ok,no)=>{const s=document.createElement('script');s.src=PDFJS+'pdf.min.js';
 s.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';ok(window.pdfjsLib)};s.onerror=()=>no(new Error('PDF 읽기 도구를 받지 못했어요(인터넷 연결 확인)'));document.head.appendChild(s)})}
async function pdfLines(file){const L=await loadPdfJs(),doc=await L.getDocument({data:await file.arrayBuffer()}).promise,out=[];
 for(let p=1;p<=doc.numPages;p++){const tc=await (await doc.getPage(p)).getTextContent(),rows=[];
  tc.items.forEach(it=>{const s=it.str;if(!s.trim())return;const y=it.transform[5],x=it.transform[4];let r=rows.find(r=>Math.abs(r.y-y)<3);if(!r){r={y,a:[]};rows.push(r)}r.a.push({x,s})});
  rows.sort((a,b)=>b.y-a.y).forEach(r=>out.push(r.a.sort((a,b)=>a.x-b.x).map(o=>o.s).join(' ').replace(/\s+/g,' ').trim()))}
 return out}
function pdfItems(lines){const out=[];let cur=null;
 lines.forEach(l=>{const f=findDate(l);if(f){cur=f.d;const rest=(l.slice(0,f.i)+' '+l.slice(f.i+f.n)).replace(/^[\s:·\-)]+|[\s:·\-(]+$/g,'').trim();if(rest.length>1)out.push({d:cur,tm:(/(\d{1,2}:\d{2})/.exec(rest)||[])[1]||'',t:rest})}
  else if(cur&&l.length>1&&!/^[\d\s.\-]+$/.test(l))out.push({d:cur,tm:(/(\d{1,2}:\d{2})/.exec(l)||[])[1]||'',t:l})});return out}
function pdfCheck(items,name,done){
 const row=(x,i)=>`<tr><td><input class="inp" type="date" data-k="d" data-i="${i}" value="${x.d}" style="width:9.5rem"></td><td><input class="inp" data-k="t" data-i="${i}" value="${esc(x.t)}" style="width:100%"></td><td><input type="checkbox" data-k="x" data-i="${i}" checked aria-label="넣기"></td></tr>`;
 modal(`<h3>PDF에서 읽은 일정 확인</h3><div class="note">「${esc(name)}」에서 날짜가 있는 줄 <b>${items.length}개</b>를 찾았어요. 날짜·내용을 고치고, 넣지 않을 줄은 체크를 빼 주세요. 학교마다 표 모양이 달라 잘못 읽은 줄이 있을 수 있어요.</div>
 <div style="max-height:55vh;overflow:auto"><table class="wk-tb"><thead><tr><th>날짜</th><th>내용</th><th>넣기</th></tr></thead><tbody>${items.map(row).join('')}</tbody></table></div>
 <div class="row" style="justify-content:flex-end"><button class="btn" id="pc" type="button">취소</button><button class="btn pri" id="po" type="button">이대로 저장</button></div>`,(B,close)=>{
  $('#pc',B).onclick=close;$('#po',B).onclick=()=>{const keep=[];items.forEach((x,i)=>{if(!$(`[data-k="x"][data-i="${i}"]`,B).checked)return;const d=$(`[data-k="d"][data-i="${i}"]`,B).value,t=$(`[data-k="t"][data-i="${i}"]`,B).value.trim();if(/^\d{4}-\d\d-\d\d$/.test(d)&&t)keep.push({d,tm:x.tm,t})});
   DB.work.pdf=keep;DB.work.pdfName=name;save();close();toast(keep.length+'개 일정을 저장했어요');done&&done();refresh()}})}

app('work','teach','🗂️','내 업무 일정',b=>{
 const W=DB.work;let view=0;
 const SH=wsheets(),C=wcal();
 const draw=()=>{const t=ymd();
  const dd=[];for(let i=0;i<7;i++){const x=new Date();x.setDate(x.getDate()+view*7+i);dd.push(x)}
  b.innerHTML=`
  <div class="card t-only"><h3 style="margin:0">📗 구글 시트 연결 <span class="small">${SH.length?SH.length+'개':''}</span></h3>
   ${SH.length?`<div class="wk-shs">${SH.map((x,i)=>{const c=x.cache.src===x.url?x.cache:null,e=WKE[x.id];return `<div class="wk-sh${x.on?'':' off'}">
    <label class="chip" title="이 시트의 일정을 보이기"><input type="checkbox" data-son="${i}" ${x.on?'checked':''}> 보기</label>
    <input class="inp" data-snm="${i}" value="${esc(x.name||'')}" placeholder="이름 (예: 학교 전체)" maxlength="20" aria-label="시트 이름"><button class="btn sm pri" data-ssv="${i}" type="button" hidden>이름 저장</button>
    <span class="small wk-sst" title="${esc(x.url)}">${WK.busy&&!c?'불러오는 중…':e?'⚠️ '+esc(e):c?`✅ ${c.items.length}개 · ${new Date(c.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}`:'아직 불러오지 않았어요'}</span>
    <a class="btn sm" href="${esc(x.url)}" target="_blank" rel="noopener" title="시트 열기">열기</a><button class="btn sm" data-srl="${i}" type="button" title="다시 불러오기">⟳</button><button class="btn sm" data-sdl="${i}" type="button">끊기</button></div>`}).join('')}</div>`:'<div class="small">연결한 시트가 없어요.</div>'}
   <div class="wk-add"><div class="wk-addh">새 시트 추가</div><div class="row"><input class="inp" id="nn" placeholder="이름 (예: 학교 전체 · 3학년 · 방과후 업무)" maxlength="20" style="width:15rem"><input class="inp" id="u" placeholder="구글 시트 주소를 붙여 넣으세요 (https://docs.google.com/spreadsheets/…)" style="flex:1;min-width:14rem"><button class="btn pri" id="go" type="button">＋ 시트 추가하기</button></div></div>${Object.keys(whideS()).length?`<div class="row" style="margin-top:8px"><button class="btn sm" id="shu" type="button">숨긴 학교 일정 ${Object.keys(whideS()).length}개 다시 보이기</button></div>`:''}
   <div class="small">학교 전체 · 학년 · 업무별처럼 <b>시트를 몇 개든</b> 더할 수 있어요. 일정에는 시트 이름이 꼬리표로 붙고, '보기'를 끄면 그 시트 일정만 잠시 숨겨요. 30분마다 새로 읽고, 탭 이름이 「12월」처럼 달이면 이번 달·다음 달 탭을 함께 읽어요.</div>
   <details><summary class="small" style="cursor:pointer">시트를 연결하는 방법 · 다른 학교 선생님도 바꿀 수 있어요</summary><ol class="small wk-how">
    <li><b>시트 추가:</b> 이름을 적고(예: 학교 전체) 시트 주소를 붙여 넣은 뒤 <b>＋ 시트 추가하기</b>를 누르면 바로 저장돼요. 이름을 고치면 옆의 <b>이름 저장</b>을 눌러요. 그만 쓰려면 그 줄의 <b>끊기</b>(시트 파일은 그대로예요).</li>
    <li><b>학교 시트가 없으면:</b> <button class="btn sm" id="tp" type="button">⬇️ 양식 파일 받기</button> → 구글 드라이브에 올리고 <b>Google 스프레드시트로 열기</b> → 내 업무를 적어 그 주소를 연결해요.</li>
    <li>구글 시트 오른쪽 위 <b>공유</b> → 일반 액세스를 <b>「링크가 있는 모든 사용자 · 뷰어」</b>로 (또는 파일 → 공유 → <b>웹에 게시</b>).</li>
    <li>주소창의 주소를 복사해 위 칸에 붙여 넣고 <b>＋ 시트 추가하기</b>.</li>
    <li>읽는 모양: ① 학교 행사 계획표처럼 탭이 「12월」, 첫 줄이 「12월 … 일 · 요일 · 행사 · 추진업무」, 칸 안의 줄마다 일정 하나 ② 첫 줄이 「날짜 · 끝 날짜 · 시간 · 할 일 · 분류 · 메모」인 표. 머리글이 빈 칸은 메모로 보고 읽지 않아요.</li>
    <li>주소와 일정은 <b>이 기기의 브라우저에만</b> 저장돼요. 다른 선생님은 자기 기기에서 자기 시트를 연결하면 돼요.</li>
    <li>⚠️ 링크로 공유한 시트는 주소를 아는 사람이면 볼 수 있어요. 학생 이름·상담 내용은 적지 마세요.</li></ol></details></div>
  <div class="card t-only wk-nis"><h3 style="margin:0">🏫 나이스 학사 일정 <span class="small">${neisSrc()?esc(DB.neis.schoolName||'학교'):''}</span></h3>
   ${neisSrc()?`<p class="small" style="margin:.3rem 0">학교가 나이스에 올린 학사 일정(방학·공휴일·행사)을 저절로 읽어 '학교 업무'에 보여 줘요. 6시간마다 새로 읽고, 학교 일정처럼 ✕로 이 사이트에서만 숨길 수 있어요.</p>
   <div class="row"><label><input type="checkbox" id="nisOn" ${wneis().off?'':'checked'}> 학사 일정 보이기</label><span class="small">${WKE.neis?'⚠️ '+esc(WKE.neis):wneis().cache.src===neisSrc()&&wneis().cache.at?`일정 ${wneis().cache.items.length}개 · ${new Date(wneis().cache.at).getHours()}:${pad(new Date(wneis().cache.at).getMinutes())}에 읽음`:''}</span>${wneis().off?'':'<button class="btn sm" id="nisR" type="button">⟳ 새로 읽기</button>'}</div>`
   :`<p class="small" style="margin:.3rem 0">우리 반 교실의 선생님 설정 '🍚 나이스 연결'에서 학교를 정하면 학사 일정을 저절로 읽어 와요.</p>`}</div>
  <div class="card t-only wk-cal"><h3 style="margin:0">📅 구글 캘린더 연결 <span class="small">${C.on?'연결됨':''}</span></h3>
   ${C.on?`<div class="wk-shs">${C.list.length?C.list.map((x,i)=>{const n=C.cache.items.filter(y=>y.cid===x.id).length;return `<div class="wk-sh${x.on?'':' off'}">
    <label class="chip" title="이 캘린더의 일정을 보이기"><input type="checkbox" data-con="${i}" ${x.on?'checked':''}> 보기</label>
    <span class="wk-cnm"><span class="wk-dot" style="background:${esc(x.color)}" aria-hidden="true"></span>${esc(x.primary?'내 캘린더':x.name)}${x.primary&&x.id.includes('@')?` <span class="small">(${esc(x.id)})</span>`:''}${x.on&&C.cache.at?` <span class="small">· ${n}개</span>`:''}</span></div>`}).join(''):'<div class="small">캘린더 목록을 아직 읽지 못했어요.</div>'}</div>
    <div class="row"><span class="small wk-cst">${WK.busy?'불러오는 중…':CT.err?'⚠️ '+esc(CT.err):C.cache.at?'✅ '+new Date(C.cache.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+'에 읽음 · 일정 '+calItems().length+'개':''}</span>
     <button class="btn sm pri" id="crl" type="button">⟳ 새로 읽기</button>${Object.keys(C.hide).length?`<button class="btn sm" id="chu" type="button">숨긴 일정 ${Object.keys(C.hide).length}개 다시 보이기</button>`:''}${Object.keys(C.edit).length?`<button class="btn sm" id="ceu" type="button">고친 일정 ${Object.keys(C.edit).length}개 원래대로</button>`:''}<button class="btn sm" id="cdl" type="button">연결 끊기</button></div>`
   :`<div class="row"><button class="btn pri" id="cgo" type="button">📅 내 구글 캘린더 연결하기</button></div>`}
   <div class="small">구글로 로그인해 <b>캘린더</b>와 <b>할 일</b> 허락을 하면 2주 전부터 두 달 반 뒤까지의 일정과 할 일(동그라미가 붙은 것, 마감 날짜만)을 읽어 와요. <b>내 캘린더·내 할 일만</b> 여기서 고치거나 지울 수 있고, 휴일·공유 캘린더는 읽기만 해요. '내 캘린더' 일정은 내 업무로, 휴일·공유 캘린더 일정은 학교 업무 쪽으로 보여요(내 낱말이 들면 내 업무).</div>
   <details><summary class="small" style="cursor:pointer">처음 연결할 때 · 알아 두기</summary><ol class="small wk-how">
    <li>구글 창에서 계정을 고르고 <b>캘린더 보기</b>·<b>캘린더 일정 보기·수정·삭제</b>·<b>Google Tasks의 할 일 만들기·수정·삭제</b>에 모두 체크한 뒤 계속을 눌러요.</li>
    <li><b>다른 컴퓨터에서는</b> 드라이브 저장으로 '연결됨'은 넘어가도 일정은 넘어가지 않아요. 그 컴퓨터에서 <b>⟳ 새로 읽기</b>를 한 번 눌러 로그인하면 보여요.</li>
    <li><b>'Google에서 확인하지 않은 앱'</b> 화면이 나오면 <b>고급 → (안전하지 않음)으로 이동</b>을 눌러요. 캘린더 읽기는 구글 검토가 필요한 허락이라, 검토를 받기 전에는 이 화면이 나와요.</li>
    <li>로그인은 이 창에서 1시간 유지돼요. 지나면 읽어 둔 일정은 그대로 보이고, <b>⟳ 새로 읽기</b>를 누르면 다시 읽어요.</li>
    <li>여러 캘린더가 있으면 '보기'로 고를 수 있어요(처음에는 내 캘린더만 켜져 있어요).</li>
    <li>칸 제목 옆 <b>편집</b>을 누르면 일정 옆에 <b>✏️</b>·<b>✕</b>가 나와요. <b>내 캘린더·내 할 일</b>은 ✏️로 고치면 구글에도 저장되고, ✕를 누르면 '구글에서 지우기'와 '이 사이트에서만 숨기기' 중에 골라요(지운 것은 되돌릴 수 없어요). 휴일·공유 캘린더는 이 사이트에서만 숨기거나 고쳐요. 학교 시트·PDF 일정은 바꾸지 않고 이 사이트에서만 숨겨요.</li>
    <li>일정은 <b>이 기기의 브라우저에만</b> 저장되고 어디로도 보내지 않아요. 구글 드라이브 저장을 켜도 캘린더 일정은 올리지 않아요.</li></ol></details></div>
  <div class="card t-only"><h3 style="margin:0">🔎 내 일정 고르기</h3>
   <div class="wk-set">
    <label class="wk-lb" for="kw">내 낱말</label>
    <div class="wk-fv"><div class="row"><input class="inp" id="kw" value="${esc(W.kw)}" placeholder="예: 3-2, 3학년, 홍지희" style="flex:1;min-width:12rem"><button class="btn pri" id="kws" type="button" hidden>낱말 저장</button></div>
     <div class="small">쉼표로 여러 개 적어요. 낱말이 든 일정은 색으로 표시하고 맨 위에 보여 줘요.</div>
     <label class="wk-ck"><input type="checkbox" id="on" ${W.only?'checked':''}> 이 낱말이 든 일정만 보기</label></div>
    <span class="wk-lb wk-l2">첫 화면에</span>
    <div class="wk-fv wk-l2"><div class="wk-seg" role="radiogroup" aria-label="첫 화면에 보이기">${[['t','선생님 모드에서만'],['all','학생 화면에도'],['off','안 보이기']].map(([k,x])=>`<button class="${W.home===k?'on':''}" data-hm="${k}" type="button" role="radio" aria-checked="${W.home===k}">${x}</button>`).join('')}</div>
     <div class="small">'오늘 한눈에'의 할 일 칸 아래에 학교 일정을 보여 줄지 정해요.</div></div>
   </div></div>
  <div class="card"><div class="row"><button class="btn sm" id="pv" type="button">앞으로</button><b class="disp">${view===0?'오늘부터 7일':`${dd[0].getMonth()+1}/${dd[0].getDate()} ~ ${dd[6].getMonth()+1}/${dd[6].getDate()}`}</b><button class="btn sm" id="nx" type="button">뒤로</button></div>
   ${dd.map(x=>{const k=ymd(x),L=workOn(k);return L.length?`<div class="wk-day${k===t?' today':''}"><div class="wk-dh">${x.getMonth()+1}/${x.getDate()} (${DAYS[x.getDay()]})${k===t?' · 오늘':''}</div><ul class="wk-l">${L.map(y=>workLi(y,1,1)).join('')}</ul></div>`:''}).join('')||'<div class="small">이 기간에는 일정이 없어요.</div>'}</div>
  <div class="card t-only"><h3 style="margin:0">📄 PDF로 넣기 (보조)</h3>
   <div class="row"><label class="btn">PDF 고르기<input type="file" id="pf" accept="application/pdf,.pdf" hidden></label>${W.pdf.length?`<span class="small">「${esc(W.pdfName)}」에서 ${W.pdf.length}개</span><button class="btn sm" id="pe" type="button">고치기</button><button class="btn sm" id="pd" type="button">지우기</button>`:''}</div>
   <div class="small">주간 업무 안내·학사 일정표 PDF에서 날짜가 적힌 줄을 찾아요. 파일은 이 기기 안에서만 읽고 어디로도 보내지 않아요. 스캔한 그림 PDF는 글자를 읽지 못해요. 읽은 뒤 꼭 확인 화면에서 고쳐 주세요.</div></div>`;
  if($('#shu',b))$('#shu',b).onclick=()=>{if(confirm('이 사이트에서 숨긴 학교 일정(시트·PDF)을 모두 다시 보이게 할까요?')){DB.work.hideS={};save();draw();renderHome()}};
  $('#go',b).onclick=async()=>{const u=$('#u',b).value.trim(),nm=$('#nn',b).value.trim();if(!sheetInfo(u)){toast('구글 시트 주소를 붙여 넣어 주세요');return}
   if(SH.some(x=>x.url===u)){toast('이미 연결한 시트예요');return}
   const x={id:'s'+Date.now().toString(36),name:nm||('시트 '+(SH.length+1)),url:u,on:true,cache:{at:0,items:[],src:''}};SH.push(x);save();draw();
   await loadWork(true,x);draw();renderHome();toast(WKE[x.id]?'⚠️ '+WKE[x.id]:`'${x.name}'${jo(x.name,'을','를')} 연결했어요 · 일정 ${x.cache.items.length}개`,3500)};
  if($('#nisOn',b))$('#nisOn',b).onchange=async e=>{wneis().off=!e.target.checked;save();draw();renderHome();if(!wneis().off){await loadWork(true,'neis');draw();renderHome()}};
  if($('#nisR',b))$('#nisR',b).onclick=async e=>{e.currentTarget.disabled=true;await loadWork(true,'neis');draw();renderHome();toast(WKE.neis?'⚠️ '+WKE.neis:'학사 일정 '+wneis().cache.items.length+'개를 읽었어요',3000)};
  /* 구글 캘린더(2026-12-15) */
  const calGo=async bt=>{if(bt)bt.disabled=true;try{await calToken();C.on=true;CT.err='';save();draw();await loadWork(true,'cal');
    const n=calItems().length,pm=wcal().list.find(x=>x.primary);toast(CT.err?'⚠️ '+CT.err:n?'캘린더를 읽었어요 · 일정 '+n+'개':`캘린더를 읽었는데 2주 전~두 달 반 뒤에 일정이 없어요${pm?' ('+pm.id+')':''} — 다른 구글 계정이면 연결 끊기 뒤 다시 연결해 주세요`,n?3500:6000)}catch(e){toast(e.message,3500)}finally{draw();renderHome()}};
  if($('#cgo',b))$('#cgo',b).onclick=e=>calGo(e.currentTarget);
  if($('#crl',b))$('#crl',b).onclick=e=>calGo(e.currentTarget);
  if($('#chu',b))$('#chu',b).onclick=()=>{if(confirm('이 사이트에서 숨긴 캘린더 일정을 모두 다시 보이게 할까요?')){C.hide={};save();draw();renderHome()}};
  if($('#ceu',b))$('#ceu',b).onclick=()=>{if(confirm('이 사이트에서 고친 캘린더 일정을 모두 원래대로 되돌릴까요?')){C.edit={};save();draw();renderHome()}};
  if($('#cdl',b))$('#cdl',b).onclick=()=>{if(confirm('구글 캘린더 연결을 끊을까요? (캘린더는 그대로예요)')){const tk=CT.tok;try{if(tk&&window.google&&google.accounts&&google.accounts.oauth2)google.accounts.oauth2.revoke(tk)}catch(e){}
   const n=wcal();n.on=false;n.list=[];n.cache={at:0,items:[]};n.hide={};n.edit={};CT.tok='';CT.err='';ctokKeep();save();draw();renderHome()}};
  $$('[data-con]',b).forEach(c=>c.onchange=async()=>{C.list[+c.dataset.con].on=c.checked;save();draw();renderHome();
   if(c.checked&&calTokOk()){await loadWork(true,'cal');draw();renderHome()}else if(c.checked)toast('⟳ 새로 읽기를 누르면 이 캘린더 일정을 읽어요',3000)});
  $$('[data-son]',b).forEach(c=>c.onchange=()=>{SH[+c.dataset.son].on=c.checked;save();draw();renderHome()});
  /* (2026-12-15 선생님: 저장 단추가 없어 헷갈림) 이름을 고치면 '이름 저장'이 나타나고, 누르거나 Enter로 저장 */
  $$('[data-snm]',b).forEach(c=>{const i=+c.dataset.snm,bt=$(`[data-ssv="${i}"]`,b),sv=()=>{const v=c.value.trim();if(!v){toast('이름을 적어 주세요');return}SH[i].name=v;save();draw();renderHome();toast('이름을 저장했어요')};
   c.oninput=()=>{bt.hidden=c.value.trim()===(SH[i].name||'')};c.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sv()}};bt.onclick=sv});
  $$('[data-srl]',b).forEach(c=>c.onclick=async()=>{const x=SH[+c.dataset.srl];c.disabled=true;await loadWork(true,x);draw();renderHome()});
  $$('[data-sdl]',b).forEach(c=>c.onclick=()=>{const x=SH[+c.dataset.sdl];if(confirm(`'${x.name||'시트'}' 연결을 끊을까요? (시트 파일은 그대로예요)`)){SH.splice(SH.indexOf(x),1);delete WKE[x.id];WK.err=workErr();save();draw();renderHome()}});
  $('#tp',b).onclick=()=>{const t=ymd(),csv='\ufeff날짜,끝 날짜,시간,할 일,분류,메모\n'+t+',,14:50,학년 협의회,회의,연구실\n'+t+',,,학습 준비물 신청 마감,업무,\n';
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='my-work-schedule.csv';a.click()};
  {const kw=$('#kw',b),ks=$('#kws',b),sv=()=>{W.kw=kw.value.trim();save();draw();renderHome();toast(W.kw?'내 낱말을 저장했어요':'내 낱말을 비웠어요')};
   kw.oninput=()=>{ks.hidden=kw.value.trim()===(W.kw||'').trim()};kw.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sv()}};ks.onclick=sv}$('#on',b).onchange=e=>{W.only=e.target.checked;save();draw();renderHome()};
  $$('[data-hm]',b).forEach(x=>x.onclick=()=>{W.home=x.dataset.hm;save();draw();renderHome()});
  $('#pv',b).onclick=()=>{view--;draw()};$('#nx',b).onclick=()=>{view++;draw()};
  $('#pf',b).onchange=async e=>{const f=e.target.files[0];if(!f)return;toast('PDF를 읽는 중이에요…',2500);
   try{const it=pdfItems(await pdfLines(f));if(!it.length){toast('날짜가 있는 줄을 찾지 못했어요(스캔한 그림 PDF일 수 있어요)',4000);return}pdfCheck(it,f.name,draw)}catch(err){toast('PDF를 읽지 못했어요: '+err.message,4000)}};
  if($('#pe',b))$('#pe',b).onclick=()=>pdfCheck(W.pdf,W.pdfName,draw);
  if($('#pd',b))$('#pd',b).onclick=()=>{if(confirm('PDF에서 넣은 일정을 지울까요?')){W.pdf=[];W.pdfName='';save();draw();renderHome()}}};
 draw();if(SH.some(x=>x.cache.src!==x.url))loadWork(false).then(draw);return draw},{t:1});
/* --- 수업 도구 --- */
app('board','tool','✍️','판서',b=>{
 b.classList.add('fill');b.innerHTML=`<div class="bd-tl" id="tl"></div><div style="flex:1;position:relative;min-height:0" id="cw"><canvas id="cv"></canvas></div>`;
 b.style.display='flex';b.style.flexDirection='column';
 const cv=$('#cv',b),cw=$('#cw',b),ctx=cv.getContext('2d');let strokes=[],cur=null,col='#222222',w=5,er=false,bg='white';
 const COLS=['#222222','#D2574B','#2F6FD0','#2E8B57','#E08A1E','#FFFFFF'];
 const tl=$('#tl',b);/* (2026-12-17 선생님: 하위 페이지 디자인 다듬기) 색은 동그란 견본(고른 색에 테두리) · 굵기는 붙은 분할 단추(선 굵기 그림) · 지우개·되돌리기·모두 지우기는 테두리 없는 글자 단추 · 칠판 종류·그림 저장은 오른쪽 끝 */
 tl.innerHTML=`<span class="bd-g" id="sws"></span><span class="bd-sep"></span>
  <span class="bd-g bd-seg" id="fsz" hidden title="글자 크기">${[[28,'작게',14],[40,'보통',18],[56,'크게',23],[80,'아주 크게',29]].map(([v,t,p])=>`<button class="${v===40?'on':''}" data-fs="${v}" type="button" title="글자 ${t}" aria-label="글자 ${t}"><b style="font-size:${p}px">가</b></button>`).join('')}</span>
  <span class="bd-g bd-seg" id="wsg">${[[3,'가늘게',2],[6,'보통',4],[14,'굵게',8]].map(([v,t,h])=>`<button class="${v===6?'on':''}" data-w="${v}" type="button"><i style="height:${h}px"></i>${t}</button>`).join('')}</span><span class="bd-sep"></span>
  <button class="bd-tb" id="hl" type="button" title="반투명하게 칠해요(아래 글씨가 비쳐요)">🖍️ 형광펜</button><button class="bd-tb" id="tx" type="button" title="칠판을 누른 곳에 글자를 적어요">🔤 글자</button><button class="bd-tb" id="er" type="button">🧽 지우개</button><button class="bd-tb" id="un" type="button">되돌리기</button><button class="bd-tb" id="cl" type="button">🗑️ 모두 지우기</button><span class="bd-sp"></span>
  <select class="inp" id="bg" title="칠판 종류"><option value="white">흰 칠판</option><option value="black">초록 칠판</option><option value="grid">모눈</option><option value="line">줄 공책</option></select>
  <button class="bd-tb save" id="sv" type="button" title="판서를 그림 파일로 저장">💾 저장</button>`;
 w=6;
  /* 형광펜·글자 크기(2026-12-17 선생님 요청): 형광펜을 켜면 견본이 형광 5색으로 바뀌고 반투명(.42)으로 칠함(흰 칠판은 multiply라 아래 글씨가 비침). 굵기는 HW로 넓게.
     글자 모드에서는 굵기 칸 대신 글자 크기 칸(작게 28·보통 40·크게 56·아주 크게 80px)이 보임 */
  const HCOLS=['#FFD43B','#69DB7C','#FF8CC6','#4DABF7','#FFA94D'],HW={3:14,6:24,14:40};let hl=false,hc=HCOLS[0],fs=40;
  const sws=()=>{const L=hl?HCOLS:COLS,cur=hl?hc:col;$('#sws',b).innerHTML=L.map(c=>`<button class="bd-sw${c===cur?' on':''}${hl?' hl':''}" data-c="${c}" type="button" aria-label="색 ${c}" title="${hl?'형광펜':'펜'} 색" style="background:${c}"></button>`).join('')};sws();
  const setHl=on=>{hl=on;$('#hl',b).classList.toggle('on',on);if(on){er=false;$('#er',b).classList.remove('on');if(tx)setTx(false)}sws()};
  /* 글자 쓰기(2026-12-17 선생님 요청: '판서에 타이핑도 가능하도록'): '🔤 글자'를 켜고 칠판을 누르면 그 자리에 글자 칸이 뜸.
     Enter = 적기(Shift+Enter 줄 바꿈), Esc = 취소, 다른 곳 누르기 = 적기. 색은 펜 색, 크기는 굵기(가늘게 28·보통 40·굵게 64px). 적은 글자는 strokes에 {t:1}로 들어가 되돌리기·지우개·그림 저장이 그대로 됨 */
  let tx=false,ed=null;const FS={3:28,6:40,14:64};const fnt=px=>`700 ${px}px Pretendard,'Pretendard Variable',sans-serif`;
  const txt=s=>{const W=cv.clientWidth,H=cv.clientHeight,px=s.f*H;ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=s.c;ctx.font=fnt(px);ctx.textBaseline='top';
   s.s.split('\n').forEach((l,i)=>ctx.fillText(l,s.x*W,s.y*H+i*px*1.3))};
  const edFit=()=>{if(!ed)return;const px=parseFloat(ed.style.fontSize);ctx.font=fnt(px);const L=ed.value.split('\n');
   ed.style.width=Math.max(px*4,...L.map(l=>ctx.measureText(l).width))+px+'px';ed.style.height=L.length*px*1.3+px*.5+'px'};
  const edDone=ok=>{if(!ed)return;const e2=ed;ed=null;const v=e2.value.replace(/\s+$/,'');
   if(ok&&v.trim()){strokes.push({t:1,s:v,x:+e2.dataset.x,y:+e2.dataset.y,c:e2.style.color,f:parseFloat(e2.style.fontSize)/cv.clientHeight});redraw()}e2.remove()};
  const edOpen=([x,y])=>{const W=cv.clientWidth,H=cv.clientHeight,px=fs;const t=document.createElement('textarea');t.className='bd-ed';t.rows=1;t.spellcheck=false;
   t.dataset.x=x;t.dataset.y=y;Object.assign(t.style,{left:x*W+'px',top:y*H+'px',font:fnt(px),fontSize:px+'px',color:col,lineHeight:'1.3'});
   t.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();edDone(true)}else if(e.key==='Escape'){e.preventDefault();edDone(false)}};
   t.oninput=edFit;t.onblur=()=>setTimeout(()=>{if(ed===t)edDone(true)},0);cw.appendChild(t);ed=t;edFit();t.focus()};
  const setTx=on=>{tx=on;$('#tx',b).classList.toggle('on',on);cw.classList.toggle('bd-txm',on);$('#fsz',b).hidden=!on;$('#wsg',b).hidden=on;if(on){er=false;$('#er',b).classList.remove('on');if(hl)setHl(false)}else edDone(true)};
  tl.addEventListener('pointerdown',e=>{if(ed&&e.target.closest('[data-c],[data-w],[data-fs]'))e.preventDefault()});
 const fit=()=>{const r=cw.getBoundingClientRect(),dp=window.devicePixelRatio||1;cv.width=r.width*dp;cv.height=r.height*dp;cv.style.width=r.width+'px';cv.style.height=r.height+'px';ctx.setTransform(dp,0,0,dp,0,0);redraw()};
 const line=s=>{ctx.globalAlpha=s.h?.42:1;ctx.globalCompositeOperation=s.er?'destination-out':s.h&&bg!=='black'?'multiply':'source-over';ctx.strokeStyle=s.c;ctx.lineWidth=s.er?s.w*4:s.w;ctx.lineCap='round';ctx.lineJoin='round';
  const W=cv.clientWidth,H=cv.clientHeight;ctx.beginPath();s.p.forEach(([x,y],i)=>i?ctx.lineTo(x*W,y*H):ctx.moveTo(x*W,y*H));if(s.p.length===1)ctx.lineTo(s.p[0][0]*W+.1,s.p[0][1]*H);ctx.stroke();ctx.globalAlpha=1};
 const redraw=()=>{ctx.clearRect(0,0,cv.width,cv.height);strokes.forEach(s=>s.t?txt(s):line(s))};
 const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 cv.onpointerdown=e=>{if(tx){e.preventDefault();if(ed)edDone(true);else edOpen(pt(e));return}cv.setPointerCapture(e.pointerId);cur=hl&&!er?{c:hc,w:HW[w]||24,h:1,p:[pt(e)]}:{c:col,w,er,p:[pt(e)]};strokes.push(cur);line(cur)};
 cv.onpointermove=e=>{if(!cur)return;cur.p.push(pt(e));if(cur.h){redraw();return}const s={...cur,p:cur.p.slice(-2)};line(s)};
 cv.onpointerup=cv.onpointercancel=()=>{cur=null};
 const setBg=v=>{bg=v;cw.className='bd-'+v;if(v==='black'&&col==='#222222')col='#FFFFFF';if(v!=='black'&&col==='#FFFFFF')col='#222222';if(ed)ed.style.color=col;sws();redraw()};
 tl.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.c){if(hl)hc=t.dataset.c;else col=t.dataset.c;er=false;$('#er',b).classList.remove('on');$$('[data-c]',tl).forEach(x=>x.classList.toggle('on',x===t));if(ed){ed.style.color=col;ed.focus()}}
   if(t.dataset.fs){fs=+t.dataset.fs;$$('[data-fs]',tl).forEach(x=>x.classList.toggle('on',x===t));if(ed){ed.style.font=fnt(fs);ed.style.fontSize=fs+'px';ed.style.lineHeight='1.3';edFit();ed.focus()}}
   if(t.id==='hl')setHl(!hl);
   if(t.dataset.w){w=+t.dataset.w;$$('[data-w]',tl).forEach(x=>x.classList.toggle('on',x===t))}
   if(t.id==='tx')setTx(!tx);
   if(t.id==='er'){er=!er;t.classList.toggle('on',er);if(er&&tx)setTx(false);if(er&&hl)setHl(false)}if(t.id==='un'){if(ed)edDone(false);else{strokes.pop();redraw()}}if(t.id==='cl'&&strokes.length&&confirm('판서를 모두 지울까요?')){edDone(false);strokes=[];redraw()}
  if(t.id==='sv'){edDone(true);const c2=document.createElement('canvas');c2.width=cv.width;c2.height=cv.height;const x=c2.getContext('2d');x.fillStyle=bg==='black'?'#24302A':'#fff';x.fillRect(0,0,c2.width,c2.height);x.drawImage(cv,0,0);
   const a=document.createElement('a');a.download='판서-'+ymd()+'.png';a.href=c2.toDataURL('image/png');a.click()}};
 $('#bg',b).onchange=e=>setBg(e.target.value);setBg('white');
 const ro=new ResizeObserver(fit);ro.observe(cw);return ()=>ro.disconnect()},{wide:1});
app('pick','tool','🎯','뽑기',b=>{
 /* (2026-10-30 선생님 요청) 대상: 개별·남학생·여학생·모둠, 한 번에 뽑는 수 1~6(모둠은 1~4) — 남학생 번호는 DB.boys, 모둠은 모둠 짜기의 마지막 결과(DB.grpLast) 또는 1~DB.gN모둠 */
 const MODES=[['all','🙋 개별'],['m','👦 남학생'],['f','👧 여학생'],['g','👥 모둠'],['gn','🔢 모둠 안 번호']];
 /* 모둠 안 번호(2026-10-30): '각 모둠의 N번'을 뽑음 — 모둠 짜기 결과가 있으면 모둠마다 그 번호 친구(모둠 안 작은 번호부터 1번)를 보여 줌, 없으면 DB.gSize(기본 4)명까지 */
 const gSize=()=>{const L=DB.grpLast;return L&&L.length?Math.max(...L.map(g=>g.length)):(DB.gSize||4)};
 const boys=()=>DB.boys||[];
 const groups=()=>{const L=DB.grpLast;if(L&&L.length)return L.map((g,i)=>({k:i+1,mem:g}));return Array.from({length:DB.gN||6},(_,i)=>({k:i+1,mem:null}))};
 const gLabel=g=>g.k+'모둠'+(g.mem?' ('+g.mem.map(label).join(' · ')+')':'');
 const pool0=()=>{const md=DB.pickMode||'all',P=present();
  if(md==='m')return P.filter(n=>boys().includes(n));if(md==='f')return P.filter(n=>!boys().includes(n));return P};
 const draw=()=>{const md=DB.pickMode||'all',isG=md==='g',isN=md==='gn',ex=DB.pickEx!==false,cnt=DB.pickN||1;
  if(!DB.pickedG)DB.pickedG=[];if(!DB.pickedGN)DB.pickedGN=[];
  const left=isN?Array.from({length:gSize()},(_,i)=>i+1).filter(k=>!DB.pickedGN.includes(k)).length:isG?groups().filter(g=>!DB.pickedG.includes(g.k)).length:pool0().filter(n=>!DB.picked.includes(n)).length;
  const maxN=isN?Math.min(3,gSize()):isG?4:6;
  /* (2026-10-30 선생님: 메뉴 정리) 위: 대상 한 줄(붙은 단추) + 한 번에·빼기 / 가운데: 결과·뽑기 단추 크게 / 아래: 뽑힌 기록 · 설정 단추 작게 */
  b.innerHTML=`<style>.pk-seg{display:inline-flex;flex-wrap:wrap;justify-content:center;background:var(--bg2);border-radius:999px;padding:4px;gap:2px}.pk-seg .btn{border:0;background:transparent;border-radius:999px;min-height:44px}.pk-seg .btn.on{background:var(--paper);box-shadow:0 1px 3px rgba(0,0,0,.15)}
  .pk-opt{display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;justify-content:center;align-items:center;font-size:1rem}.pk-sub{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}.pk-sub .btn{font-size:.95rem;min-height:40px;padding:.3rem .9rem}</style>
  <div class="center" style="gap:1rem">
  <div class="pk-seg" role="tablist">${MODES.map(([k,t])=>`<button class="btn ${md===k?'on':''}" data-pm="${k}" type="button">${t}</button>`).join('')}</div>
  <div class="pk-opt"><label class="row">한 번에 <select class="inp" id="pn" style="width:auto">${Array.from({length:maxN},(_,i)=>`<option value="${i+1}" ${Math.min(cnt,maxN)===i+1?'selected':''}>${i+1}${isN?'개 번호':isG?'모둠':'명'}</option>`).join('')}</select></label>
   <label class="row"><input type="checkbox" id="ex" ${ex?'checked':''}> 뽑힌 ${isN?'번호':isG?'모둠':'친구'} 빼기</label></div>
  <div id="r" class="huge" style="display:flex;flex-wrap:wrap;gap:.6rem 1.4rem;justify-content:center;max-width:94%;min-height:1.2em">${pic('pick')}</div>
  <div id="rd" class="row c" style="gap:.5rem"></div>
  <button class="btn big pri" id="go" type="button" style="min-width:12rem">🎯 뽑기</button>
  <div class="small">${isN?`남은 번호 ${left}개 (1~${gSize()}번)${DB.grpLast&&DB.grpLast.length?' · 모둠 짜기 결과의 모둠 안 차례(번호가 작은 친구부터 1번)':' · 모둠 짜기를 하면 모둠마다 누구인지 보여요'}`:isG?`남은 모둠 ${left}개${DB.grpLast&&DB.grpLast.length?' · 모둠 짜기 결과 그대로':' · 모둠 짜기를 하면 모둠 친구 이름도 보여요'}`:`남은 ${md==='m'?'남학생':md==='f'?'여학생':'친구'} ${left}명`} · 오늘 결석 ${absentToday().length?absentToday().map(rno).join(', ')+'번':'없음'}${(md==='m'||md==='f')&&!boys().length?' · 먼저 남학생 번호를 정해 주세요':''}</div>
  <div class="row c" id="hist">${(isN?DB.pickedGN.map(k=>'각 모둠 '+k+'번'):isG?DB.pickedG.map(k=>k+'모둠'):DB.picked.map(label)).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div>
  <div class="pk-sub"><button class="btn" id="rs" type="button">처음부터 다시</button><button class="btn" id="ab" type="button">😷 오늘 결석</button><button class="btn" id="bo" type="button">👦 남학생 번호</button></div></div>`;
  $$('[data-pm]',b).forEach(x=>x.onclick=()=>{DB.pickMode=x.dataset.pm;save();draw()});
  $('#pn',b).onchange=e=>{DB.pickN=+e.target.value;save()};
  $('#ex',b).onchange=e=>{DB.pickEx=e.target.checked;save()};
  $('#rs',b).onclick=()=>{DB.picked=[];DB.pickedG=[];DB.pickedGN=[];save();draw()};$('#ab',b).onclick=()=>setAbsent(draw);
  $('#bo',b).onclick=()=>askText('남학생 번호 (쉼표로) — 나머지는 여학생',v=>{DB.boys=realList(v);save();draw()},{val:boys().map(rno).join(', '),hint:'한 번 정하면 이 기기에 남아요.'});
  $('#go',b).onclick=()=>{const k=+$('#pn',b).value||1;
   let items=isN?Array.from({length:gSize()},(_,i)=>({id:i+1,t:'각 모둠 '+(i+1)+'번',s:(i+1)+'번'})):isG?groups().map(g=>({id:g.k,t:gLabel(g),s:g.k+'모둠'})):pool0().map(n=>({id:n,t:label(n),s:label(n)}));
   const used=isN?DB.pickedGN:isG?DB.pickedG:DB.picked;if(ex)items=items.filter(x=>!used.includes(x.id));
   if(!items.length){toast((md==='m'||md==='f')&&!boys().length?'먼저 남학생 번호를 정해 주세요':'모두 뽑았어요! 처음부터 다시 해요');return}
   const pick=shuffle(items).slice(0,Math.min(k,items.length));
   const r=$('#r',b),show=a=>{r.innerHTML=a.map(x=>`<span>${esc(x)}</span>`).join('');r.style.fontSize=isG||isN||a.length>2?'clamp(2rem,5vw,4rem)':''};let t=0;
   const iv=setInterval(()=>{show(shuffle(items).slice(0,pick.length).map(x=>x.s));beep([[400+rnd(400),.04]],.08);if(++t>18){clearInterval(iv);show(pick.map(x=>x.t));r.classList.add('pulse');beep();
    const det=isN&&DB.grpLast&&DB.grpLast.length?DB.grpLast.map((g,i)=>`<span class="chip">${i+1}모둠: ${pick.map(x=>g[x.id-1]?esc(label(g[x.id-1])):'(없음)').join(', ')}</span>`).join(''):'';$('#rd',b).innerHTML=det;
    if(ex)pick.forEach(x=>used.push(x.id));save();const h=r.innerHTML,fs=r.style.fontSize;setTimeout(()=>{r.classList.remove('pulse');draw();const r2=$('#r',b);r2.innerHTML=h;r2.style.fontSize=fs;$('#rd',b).innerHTML=det},1400)}},70)}};draw()});
function setAbsent(cb){askText('오늘 결석한 번호 (쉼표로)',v=>{DB.absent={d:ymd(),list:realList(v)};save();cb&&cb()},{val:absentToday().map(rno).join(', '),hint:'뽑기·모둠 짜기·다했어요에서 빠져요. 오늘만 적용돼요.'})}
/* ===== 다했어요(2026-12-02 처음, 2026-12-03 다시, 2026-12-04 선생님 요청으로 '완료할 때까지 이어짐'):
   과제는 날이 바뀌어도 남고(처음 만든 날 d0), 선생님이 '✔ 완료'를 누를 때 구글 시트에 올리고 '지난 기록'으로 옮김.
   처음 만든 날 뒤에 한 친구는 번호 칸과 시트에 그날 날짜(예: O 12/5). 가린 과제는 '지난 기록'에서 언제든 다시 불러옴. ===== */
const DN_TC=['#E0827A','#E8A15C','#D9B83A','#8DBF52','#4FA987','#3E9BB0','#5B7FD0','#8A6CC8','#C86C9F','#9A8F80'];
const DN_MAX=10;
const mdOf=d=>{const a=String(d||'').split('-');return a.length===3?(+a[1])+'/'+(+a[2]):''};
const dayOfMs=ms=>ms?ymd(new Date(ms)):'';
const lateOf=(ms,d0)=>{const d=dayOfMs(ms);return d&&d0&&d>d0?mdOf(d):''};
function doneDay(){let D=DB.done;const today=ymd();
 if(!D||!Array.isArray(D.tasks)){const old=D||{};const dn={};(old.list||[]).forEach(n=>dn[n]=0);D=DB.done={d:old.d||'',tasks:[{t:old.task||'',done:dn}]}}
 if(!D.tasks.length)D.tasks=[{t:'',done:{}}];
 D.tasks.forEach(t=>{t.done=t.done||{};t.later=t.later||{};delete t.chk;
  if(!t.d0)t.d0=D.d||today;
  if(!Array.isArray(t.abs))t.abs=(D.d===t.d0&&Array.isArray(D.abs))?D.abs.slice():[];
  if(!String(t.t||'').trim()&&!Object.keys(t.done).length&&!Object.keys(t.later).length)t.d0=today;  /* 빈 칸은 오늘 새로 만든 것으로 */
  if(t.d0===today)t.abs=absentToday().slice()});
 delete D.mode;delete D.abs;D.d=today;DB.doneFin=DB.doneFin||[];return D}
function doneCell(t,n){if(n in (t.done||{})){const l=lateOf(t.done[n],t.d0);return l?'O '+l:'O'}
 if((t.abs||[]).includes(n))return '결석';if((t.later||{})[n])return '나중에';return '미제출'}
const dnSubj=t=>(String(t||'').split(/[·:：\-]/)[0].trim()||'과제').replace(/[\[\]*?:\/\\']/g,'').slice(0,60)||'과제';
const hmOf=ms=>{if(!ms)return '';const d=new Date(ms);return pad(d.getHours())+':'+pad(d.getMinutes())};
app('done','tool','🙋','다했어요',b=>{
 let D=doneDay();
 const draw=()=>{D=doneDay();const P=present(),T=isT(),n=N(),today=ymd();
  const vis=D.tasks.map((t,i)=>i).filter(i=>!D.tasks[i].hide),show=vis.slice(0,3),wait=vis.slice(3);
  b.innerHTML=`<div class="dn-ops t-only"><button class="btn" id="dnAdd" type="button" ${D.tasks.length>=DN_MAX?'disabled':''}>＋ 과제 추가</button><button class="btn" id="dnDel" type="button" ${D.tasks.length<=1?'disabled':''}>－ 과제 삭제</button>
    <span class="dn-hd" role="group" aria-label="과제 가리기"><span class="small">보이기·가리기</span>${D.tasks.map((t,i)=>`<button class="btn dn-hb ${t.hide?'':'on'}" type="button" data-h="${i}" title="${esc((t.t||'과제 '+(i+1))+(t.d0!==today?' · '+mdOf(t.d0)+' 과제':''))}" aria-pressed="${!t.hide}">${i+1}</button>`).join('')}</span>
    <button class="btn pri" id="dnRec" type="button">📋 시트에 기록</button><button class="btn" id="dnLog" type="button">📚 지난 기록</button></div>
  ${T&&(wait.length||D.tasks.some(t=>t.hide))?`<div class="dn-wait t-only"><span class="small">${wait.length?`한 화면에는 3개까지 보여요. ${wait.map(i=>i+1).join('·')}번은 앞 과제를 가리면 보여요.`:'가린 과제'}</span>${D.tasks.map((t,i)=>i).filter(i=>!show.includes(i)).map(i=>`<label class="dn-wi"><span class="dn-no" style="background:${DN_TC[i]}">${i+1}</span><input class="inp dn-in" data-i="${i}" value="${esc(D.tasks[i].t)}" placeholder="과제 ${i+1}" maxlength="40">${D.tasks[i].d0!==today?`<span class="dn-d0">${mdOf(D.tasks[i].d0)}</span>`:''}${D.tasks[i].hide?'<span class="small">가림</span>':''}</label>`).join('')}</div>`:''}
  ${show.length?`<div class="sb-cols dn-cols" style="--k:${show.length}">${show.map(i=>{const t=D.tasks[i],got=P.filter(x=>x in t.done).length,lat=P.filter(x=>!(x in t.done)&&t.later[x]),rest=P.filter(x=>!(x in t.done)&&!t.later[x]);
   return `<section class="sb-col"><div class="sb-h"><span class="dn-no" style="background:${DN_TC[i]}">${i+1}</span>${T?`<input class="inp dn-in" data-i="${i}" value="${esc(t.t)}" placeholder="과제 ${i+1}" maxlength="40">`:`<b class="sb-tt">${t.t?esc(t.t):`<span class="dn-ph">과제 ${i+1}</span>`}</b>`}${t.d0!==today?`<span class="dn-d0" title="처음 낸 날">${mdOf(t.d0)} 과제</span>`:''}${T?`<button class="btn dn-fin" type="button" data-f="${i}" title="구글 시트에 기록하고 지난 기록으로 옮겨요">✔ 완료</button>`:''}</div>
    <div class="sb-cnt"><b>${got}</b> / ${P.length}명${rest.length?(rest.length<=10?` · 아직: ${rest.map(rno).join(', ')}`:''):(lat.length?'':' · 모두 끝! 🎉')}${lat.length?` · <span class="dn-lt">나중에 ${lat.map(rno).join(', ')}</span>`:''}</div>
    <div class="dn-sp"></div>
    <div class="dn-lab" style="--c:${DN_TC[i]}">다했어요 ${i+1}</div>
    <div class="sb-grid">${Array.from({length:n},(_,j)=>j+1).map(x=>{const ab=!P.includes(x),on=x in t.done,lt=!on&&!ab&&!!t.later[x],la=on?lateOf(t.done[x],t.d0):'';return `<button class="sb-n ${on?'on':''} ${ab&&!on?'off':''} ${lt?'later':''}" type="button" data-i="${i}" data-n="${x}" ${ab&&!T?'disabled':''} aria-pressed="${on}" aria-label="${esc(label(x))} 다했어요 ${i+1} ${on?'다 했음'+(la?' '+la:''):ab?'결석':lt?'나중에':'아직'}">${rno(x)}${la?`<small class="dn-la">${la}</small>`:nmOf(x)?`<small>${esc(nmOf(x))}</small>`:''}${ab&&!on?'<small>결석</small>':lt?'<small>나중에</small>':''}</button>`}).join('')}</div></section>`}).join('')}</div>`
   :`<div class="dn-none">모든 과제를 가렸어요. ${T?'위에서 보일 과제를 누르거나 \'지난 기록\'에서 불러와 주세요.':''}</div>`}`;
  $$('.dn-in',b).forEach(x=>x.oninput=()=>{D.tasks[+x.dataset.i].t=x.value;save()});
  $$('.sb-n',b).forEach(x=>{x.onclick=()=>{const t=D.tasks[+x.dataset.i],k=+x.dataset.n;if(!present().includes(k))return;
    if(k in t.done)delete t.done[k];else{t.done[k]=Date.now();delete t.later[k];beep([[1046,.12]],.15)}save();draw();
    const P2=present();if(P2.length&&P2.every(y=>y in t.done)){confetti();beep()}};
   x.oncontextmenu=e=>{if(!isT())return;e.preventDefault();dnMenu(e,+x.dataset.i,+x.dataset.n)}});
  $$('[data-h]',b).forEach(x=>x.onclick=()=>{const t=D.tasks[+x.dataset.h];if(t.hide)delete t.hide;else t.hide=1;save();draw()});
  /* 완료(2026-12-04): 시트에 그 과제를 올리고 지난 기록으로 옮김 — 완료 뒤에는 고칠 수 없음 */
  $$('[data-f]',b).forEach(x=>x.onclick=async()=>{const i=+x.dataset.f,t=D.tasks[i];if(!t.t.trim()){toast('과제 이름을 먼저 적어 주세요',2600);return}
   if(!confirm(`'${t.t}'${jo(t.t,'을','를')} 완료할까요?\n구글 시트에 기록하고 '지난 기록'으로 옮겨요. 고칠 것이 생기면 지난 기록에서 다시 불러올 수 있어요.`))return;
   const ok=await sheetRecord([doneEntry(t)],{quiet:1});
   if(!ok&&!confirm('구글 시트에 기록하지 못했어요. 시트 없이 완료할까요? (이 기기의 지난 기록에는 남아요)'))return;
   DB.doneFin.unshift({t:t.t,d0:t.d0,fin:ymd(),done:t.done,later:t.later,abs:t.abs});DB.doneFin=DB.doneFin.slice(0,150);
   D.tasks.splice(D.tasks.indexOf(t),1);if(!D.tasks.length)D.tasks.push({t:'',done:{},later:{},d0:ymd()});save();draw();
   toast(`'${t.t}' 완료${ok?' · 구글 시트에 기록했어요':''}`,3200)});
  const q=s=>$(s,b);
  if(q('#dnAdd'))q('#dnAdd').onclick=()=>{if(D.tasks.length<DN_MAX){D.tasks.push({t:'',done:{},later:{},d0:ymd()});save();draw();const ins=$$('.dn-in',b);ins.length&&ins[ins.length-1].focus()}};
  if(q('#dnDel'))q('#dnDel').onclick=()=>{const t=D.tasks[D.tasks.length-1];if(D.tasks.length<=1)return;
   if((Object.keys(t.done).length||t.t)&&!confirm(`과제 ${D.tasks.length}${t.t?' ('+t.t+')':''}을(를) 지울까요? 이 과제의 기록도 사라져요(시트에 남기려면 '✔ 완료'를 눌러요).`))return;D.tasks.pop();save();draw()};
  if(q('#dnRec'))q('#dnRec').onclick=()=>{const L=D.tasks.filter(t=>t.t.trim());if(!L.length){toast('과제 이름을 먼저 적어 주세요',2600);return}sheetRecord(L.map(doneEntry))};
  if(q('#dnLog'))q('#dnLog').onclick=()=>doneHistory(i=>{delete D.tasks[i].hide;
   /* 불러온 과제가 앞 3개 안에 보이게: 앞에서 보이는 과제 수가 3개를 넘으면 그 과제를 맨 앞으로 */
   const t=D.tasks[i];if(D.tasks.filter((x,j)=>!x.hide&&j<i).length>=3){D.tasks.splice(i,1);D.tasks.unshift(t)}save();draw()},
   /* 예전 날짜별 기록(2026-12-04 전) 불러오기: 그날 과제를 지금 과제로(처음 만든 날 = 그날) → '✔ 완료'로 완료한 과제로 */
   d=>{const R=(DB.doneLog||{})[d];if(!R)return;
    const add=R.tasks.filter(t=>String(t.t||'').trim()||Object.keys(t.done||{}).length).filter(t=>!D.tasks.some(x=>x.d0===d&&x.t===t.t));
    const blank=D.tasks.filter(x=>!String(x.t||'').trim()&&!Object.keys(x.done).length&&!Object.keys(x.later).length);
    if(D.tasks.length-blank.length+add.length>DN_MAX){toast(`과제는 ${DN_MAX}개까지예요. 지금 과제를 먼저 '✔ 완료'해 주세요`,4200);return}
    D.tasks=D.tasks.filter(x=>!blank.includes(x));
    add.slice().reverse().forEach(t=>D.tasks.unshift({t:t.t||'',d0:d,done:Object.assign({},t.done||{}),later:Object.assign({},t.later||{}),abs:(R.abs||[]).slice()}));
    if(!D.tasks.length)D.tasks.push({t:'',done:{},later:{},d0:ymd()});
    delete DB.doneLog[d];save();draw();toast(`${mdOf(d)} 기록 ${add.length}개를 불러왔어요. 다 확인하면 '✔ 완료'를 눌러요`,4200)})};
 /* 선생님: 번호에서 오른쪽 버튼 → 결석(오늘)·나중에 (2026-12-03 선생님 요청) */
 const dnMenu=(e,i,k)=>{$$('.dn-cm').forEach(m=>m.remove());const t=D.tasks[i],ab=absentToday().includes(k),lt=!!t.later[k],on=k in t.done;
  const m=document.createElement('div');m.className='dn-cm';m.setAttribute('role','menu');
  m.innerHTML=`<div class="dn-cmh">${esc(label(k))} · 과제 ${i+1}</div>
   <button type="button" role="menuitem" data-a="abs">${ab?'✔ 결석 풀기':'결석 (오늘 모든 과제)'}</button>
   ${ab?'':`<button type="button" role="menuitem" data-a="lat">${lt?'✔ 나중에 풀기':'나중에 (이 과제)'}</button>`}
   ${!ab&&(on||lt)?'<button type="button" role="menuitem" data-a="clr">표시 지우기</button>':''}`;
  document.body.appendChild(m);
  const W=m.offsetWidth,H=m.offsetHeight;m.style.left=Math.max(6,Math.min(e.clientX,innerWidth-W-6))+'px';m.style.top=Math.max(6,Math.min(e.clientY,innerHeight-H-6))+'px';
  const close=()=>{m.remove();document.removeEventListener('pointerdown',out,true);document.removeEventListener('keydown',esc_,true)};
  const out=ev=>{if(!m.contains(ev.target))close()},esc_=ev=>{if(ev.key==='Escape'){ev.stopPropagation();ev.preventDefault();close()}};
  setTimeout(()=>{document.addEventListener('pointerdown',out,true);document.addEventListener('keydown',esc_,true)},0);
  $$('[data-a]',m).forEach(y=>y.onclick=()=>{const a=y.dataset.a;
   if(a==='abs'){const L=absentToday().slice();const j=L.indexOf(k);if(j>=0)L.splice(j,1);else L.push(k);DB.absent={d:ymd(),list:L.sort((p,q)=>p-q)}}
   else if(a==='lat'){if(lt)delete t.later[k];else{t.later[k]=1;delete t.done[k]}}
   else{delete t.done[k];delete t.later[k]}
   save();close();draw()});
  const f=$('[data-a]',m);f&&f.focus()};
 draw()});
/* 지난 기록: 아직 완료하지 않은 과제(누르면 화면에 다시 불러옴) · 완료한 과제(보기만) · 예전 날짜별 기록(보기만) */
function recTable(title,sub,cols){return `<h3>📚 ${esc(title)}</h3>${sub?`<div class="note">${sub}</div>`:''}<div class="dn-hist"><table><thead><tr><th>번호</th>${cols.map(c=>`<th>${esc(c.h)}</th>`).join('')}</tr></thead><tbody>${Array.from({length:N()},(_,i)=>`<tr><td>${esc(label(i+1))}</td>${cols.map(c=>`<td>${esc(c.cell(i+1))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function finList(kind,go,load){const isD=kind==='done',L=isD?(DB.doneFin||[]):(DB.subFin||[]),A=isD?doneDay().tasks:subDay().items,today=ymd(),cnt=x=>Object.keys((isD?x.done:x.on)||{}).length,name=x=>x.t||(isD?'과제':'항목');
 const old=isD?Object.keys(DB.doneLog||{}).sort().reverse():[];
 /* 완료한 것도 다시 불러와 고칠 수 있음(2026-12-04 선생님 요청) → 다시 '✔ 완료'하면 시트의 같은 열(처음 만든 날·이름)을 덮어씀 */
 const reopen=x=>{const max=isD?DN_MAX:5,blank=A.filter(y=>!String(y.t||'').trim()&&!cnt(y)&&!Object.keys(y.later||{}).length);
  if(A.length-blank.length+1>max){toast(`${isD?'과제':'항목'}는 ${max}개까지예요. 지금 것을 먼저 '✔ 완료'해 주세요`,4200);return false}
  blank.forEach(y=>A.splice(A.indexOf(y),1));
  A.unshift(isD?{t:x.t,d0:x.d0,done:Object.assign({},x.done||{}),later:Object.assign({},x.later||{}),abs:(x.abs||[]).slice()}:{t:x.t,d0:x.d0,on:Object.assign({},x.on||{})});
  L.splice(L.indexOf(x),1);save();toast(`'${name(x)}'${jo(name(x),'을','를')} 다시 불러왔어요. 고친 뒤 '✔ 완료'를 누르면 시트도 다시 적혀요`,4200);return true};
 const view=x=>modal(recTable(name(x),`${mdOf(x.d0)}에 처음 냄 · ${mdOf(x.fin)}에 완료 · 'O 날짜'는 그 뒤에 한 친구`,[{h:name(x),cell:n=>isD?doneCell(x,n):subCell(x,n)}])+`<div class="row" style="justify-content:flex-end"><button class="btn" type="button" id="bk">목록으로</button><button class="btn" type="button" id="x">닫기</button><button class="btn pri t-only" type="button" id="re">✏️ 다시 불러와 고치기</button></div>`,(B,c)=>{$('#x',B).onclick=c;$('#bk',B).onclick=()=>finList(kind,go,load);$('#re',B).onclick=()=>{if(reopen(x)){c();go(0)}}});
 const viewOld=d=>{const R=DB.doneLog[d];modal(recTable(d+' 다했어요 기록','불러오면 이 과제들이 다했어요 화면에 다시 나오고, 번호를 더 누른 뒤 \'✔ 완료\'를 누르면 완료한 과제로 옮겨져요.',R.tasks.map(t=>({h:t.t||'과제',cell:n=>(R.abs||[]).includes(n)?'결석':(n in (t.done||{}))?'O':(t.later||{})[n]?'나중에':'미제출'})))+`<div class="row" style="justify-content:flex-end"><button class="btn" type="button" id="bk">목록으로</button><button class="btn" type="button" id="x">닫기</button>${load?'<button class="btn pri" type="button" id="ld">📥 다했어요 화면으로 불러오기</button>':''}</div>`,(B,c)=>{$('#x',B).onclick=c;$('#bk',B).onclick=()=>finList(kind,go,load);if(load)$('#ld',B).onclick=()=>{c();load(d)}})};
 modal(`<h3>📚 지난 기록 · ${isD?'다했어요':'제출했어요'}</h3>
  <div class="dn-sec">아직 완료하지 않은 ${isD?'과제':'항목'} <span class="small">— 누르면 화면에 다시 불러와요(번호를 계속 누를 수 있어요)</span></div>
  <div class="dn-pick">${A.map((x,i)=>x.t||cnt(x)?`<button class="btn" type="button" data-a="${i}"><b>${i+1}. ${esc(name(x))}${x.hide?' (가림)':''}</b><small>${mdOf(x.d0)}${x.d0===today?' (오늘)':''}부터 · ${cnt(x)}명</small></button>`:'').join('')||'<span class="small">없어요</span>'}</div>
  <div class="dn-sec">완료한 ${isD?'과제':'항목'} <span class="small">— 눌러서 보고, 고칠 것이 있으면 다시 불러와요</span></div>
  <div class="dn-pick">${L.map((x,i)=>`<button class="btn" type="button" data-f="${i}"><b>${esc(name(x))}</b><small>${mdOf(x.d0)} ~ ${mdOf(x.fin)} · ${cnt(x)}명</small></button>`).join('')||'<span class="small">아직 없어요</span>'}</div>
  ${old.length?`<div class="dn-sec">예전 기록(날짜별) <span class="small">— 눌러서 보고 불러올 수 있어요</span></div><div class="dn-pick">${old.map(d=>`<button class="btn" type="button" data-o="${d}"><b>${d}</b><small>${esc(DB.doneLog[d].tasks.filter(t=>t.t||Object.keys(t.done||{}).length).map(t=>(t.t||'과제')+' '+Object.keys(t.done||{}).length+'명').join(' · '))}</small></button>`).join('')}</div>`:''}
  <div class="note">완료한 기록은 이 기기(드라이브에 연결했으면 드라이브)에 150개까지 남아요.</div><button class="btn pri" type="button" id="x">닫기</button>`,
  (B,c)=>{$('#x',B).onclick=c;$$('[data-a]',B).forEach(y=>y.onclick=()=>{c();go(+y.dataset.a)});$$('[data-f]',B).forEach(y=>y.onclick=()=>view(L[+y.dataset.f]));$$('[data-o]',B).forEach(y=>y.onclick=()=>viewOld(y.dataset.o))})}
const doneHistory=(go,load)=>finList('done',go,load);
/* 구글 시트에 기록: 드라이브 저장과 같은 로그인(drive.file) — 이 앱이 만든 시트 파일 하나에, 과목(과제 이름의 '·' 앞)마다 탭, 한 줄 = 날짜·과제 */
async function sfetch(url,opt={}){const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({Authorization:'Bearer '+GC.tok,'Content-Type':'application/json'},opt.headers||{})}));
 if(r.ok)return r.json();let m='';try{m=(await r.json()).error.message||''}catch(e){}
 if(r.status===401){GC.tok='';throw new Error('로그인 시간이 끝났어요. 다시 눌러 주세요')}
 if(r.status===403&&/has not been used|disabled|SERVICE_DISABLED/i.test(m))throw new Error('구글 시트 기능이 아직 꺼져 있어요(구글 클라우드에서 Google Sheets API 사용)');
 if(r.status===404)throw Object.assign(new Error('시트를 찾지 못했어요'),{nf:1});
 throw new Error('구글 시트 오류 ('+r.status+')')}
/* 시트에 쓰기(다했어요·제출했어요 함께): A열 = A1 날짜 · A2 과제(항목) · A3부터 학생, 기록 하나 = 한 열 — 1행 처음 낸 날, 2행 이름, 3행부터 칸.
   같은 날 같은 이름은 그 열을 덮어씀. 다했어요는 과목(이름의 '·' 앞)마다 탭, 제출했어요는 '제출했어요' 탭 */
const doneEntry=t=>({tab:dnSubj(t.t),lab:'과제',d:t.d0,t:t.t,cells:Array.from({length:N()},(_,i)=>doneCell(t,i+1))});
async function sheetRecord(entries,opt={}){entries=entries.filter(e=>e.t.trim());if(!entries.length){toast('이름을 먼저 적어 주세요',2600);return false}
 const SH='https://sheets.googleapis.com/v4/spreadsheets',q=s=>"'"+s.replace(/'/g,"''")+"'";
 const colL=n=>{let t='';while(n>0){const m=(n-1)%26;t=String.fromCharCode(65+m)+t;n=Math.floor((n-1)/26)}return t};
 const put=(s,a1,col)=>sfetch(`${SH}/${id}/values/${encodeURIComponent(q(s)+'!'+a1)}?valueInputOption=RAW`,{method:'PUT',body:JSON.stringify({majorDimension:'COLUMNS',values:[col]})});
 let id;
 toast('구글 시트에 기록하는 중…',2000);
 try{if(!tokOk())await getToken();
  const getMeta=()=>sfetch(`${SH}/${id}?fields=spreadsheetUrl,sheets.properties`);
  let meta=null;if(DB.doneSheet){id=DB.doneSheet;try{meta=await getMeta()}catch(e){if(!e.nf)throw e}}
  if(!meta){meta=await sfetch(SH,{method:'POST',body:JSON.stringify({properties:{title:'다했어요·제출 기록 · '+(DB.title||'우리 반 교실')+(manyCls()?' · '+curCls().name:'')}})});DB.doneSheet=meta.spreadsheetId;DB.doneSheetUrl=meta.spreadsheetUrl;save()}
  id=DB.doneSheet;
  const names=Array.from({length:N()},(_,i)=>{const n=i+1;return nmOf(n)?rno(n)+' '+nmOf(n):rno(n)+'번'});
  const frz=sid=>({updateSheetProperties:{properties:{sheetId:sid,gridProperties:{frozenRowCount:2,frozenColumnCount:1}},fields:'gridProperties.frozenRowCount,gridProperties.frozenColumnCount'}});
  let props=(meta.sheets||[]).map(s=>s.properties);const have=props.map(p=>p.title);
  const need=[...new Set(entries.map(e=>e.tab))].filter(s=>!have.includes(s));
  if(need.length){const reqs=need.map(s=>({addSheet:{properties:{title:s,gridProperties:{rowCount:Math.max(60,N()+10),columnCount:40,frozenRowCount:2,frozenColumnCount:1}}}}));
   const blank=props.find(p=>/^(시트1|Sheet1)$/.test(p.title));
   if(blank&&props.length===1)reqs.push({deleteSheet:{sheetId:blank.sheetId}});
   await sfetch(`${SH}/${id}:batchUpdate`,{method:'POST',body:JSON.stringify({requests:reqs})});
   props=((await getMeta()).sheets||[]).map(s=>s.properties)}
  const did=new Set();
  for(const e of entries){const s=e.tab,pr=props.find(p=>p.title===s),hdr=['날짜',e.lab,...(e.rows||names)],col=[e.d,e.t,...e.cells];
   let vals=(await sfetch(`${SH}/${id}/values/${encodeURIComponent(q(s))}`)).values||[];
   /* 예전 모양(한 줄 = 기록, B1 '과제')이면 한 번 돌려 세움 */
   if(vals[0]&&vals[0][0]==='날짜'&&vals[0][1]==='과제'){const old=vals.slice(1).filter(r=>r.length);
    await sfetch(`${SH}/${id}/values/${encodeURIComponent(q(s))}:clear`,{method:'POST',body:'{}'});
    const cols=[hdr,...old.map(r=>[r[0]||'',r[1]||'',...r.slice(2)])];
    if(pr&&(pr.gridProperties||{}).columnCount<cols.length+5)await sfetch(`${SH}/${id}:batchUpdate`,{method:'POST',body:JSON.stringify({requests:[{appendDimension:{sheetId:pr.sheetId,dimension:'COLUMNS',length:cols.length+20}}]})}).then(()=>{pr.gridProperties.columnCount+=cols.length+20});
    await sfetch(`${SH}/${id}/values/${encodeURIComponent(q(s)+'!A1')}?valueInputOption=RAW`,{method:'PUT',body:JSON.stringify({majorDimension:'COLUMNS',values:cols})});
    if(pr)await sfetch(`${SH}/${id}:batchUpdate`,{method:'POST',body:JSON.stringify({requests:[frz(pr.sheetId)]})});
    vals=(await sfetch(`${SH}/${id}/values/${encodeURIComponent(q(s))}`)).values||[]}
   const r1=vals[0]||[],r2=vals[1]||[],w=Math.max(r1.length,r2.length,1);
   let c=-1;for(let k=1;k<w;k++)if(r1[k]===e.d&&r2[k]===e.t){c=k;break}
   if(c<0)c=Math.max(w,1);
   const gc=pr&&pr.gridProperties?pr.gridProperties.columnCount:26;
   if(pr&&c+1>gc){await sfetch(`${SH}/${id}:batchUpdate`,{method:'POST',body:JSON.stringify({requests:[{appendDimension:{sheetId:pr.sheetId,dimension:'COLUMNS',length:30}}]})});pr.gridProperties.columnCount=gc+30}
   const gr=pr&&pr.gridProperties?pr.gridProperties.rowCount:1000;
   if(pr&&hdr.length>gr){await sfetch(`${SH}/${id}:batchUpdate`,{method:'POST',body:JSON.stringify({requests:[{appendDimension:{sheetId:pr.sheetId,dimension:'ROWS',length:hdr.length-gr+10}}]})});pr.gridProperties.rowCount=hdr.length+10}
   await put(s,colL(c+1)+'1',col);
   if(!did.has(s)){await put(s,'A1',hdr);did.add(s)}}
  if(!opt.quiet)modal(`<h3>📋 구글 시트에 기록했어요</h3><div class="note">${entries.length}개 — 처음 낸 날·이름이 같으면 그 열을 덮어써요. 처음 낸 날 뒤에 한 친구는 'O 날짜'로 적혀요.</div><div class="row" style="justify-content:flex-end"><a class="btn" href="${esc(DB.doneSheetUrl||('https://docs.google.com/spreadsheets/d/'+id))}" target="_blank" rel="noopener">시트 열기</a><button class="btn pri" type="button" id="x">닫기</button></div>`,(B,c)=>$('#x',B).onclick=c);
  return true}
 catch(e){toast(e.message||'기록하지 못했어요',4200);return false}}

/* ===== 제출했어요(2026-12-02 처음, 2026-12-04 다했어요와 같은 방식): 가정통신문 회신 등 항목 5개까지, 항목마다 세로 칸, 내 번호를 누르면 동그라미.
   날이 바뀌어도 남고(처음 만든 날 d0), 늦게 낸 친구는 날짜 표시 · '✔ 완료'로 시트('제출했어요' 탭)에 올리고 지난 기록으로 ===== */
function subDay(){let S=DB.sub;const today=ymd();
 if(!S||!Array.isArray(S.items)||!S.items.length)S=DB.sub={items:[{t:'',on:{}}]};
 S.items.forEach(it=>{it.on=it.on||{};
  if(!it.d0){const v=Object.values(it.on).filter(Boolean);it.d0=v.length?dayOfMs(Math.min(...v)):today}
  if(!String(it.t||'').trim()&&!Object.keys(it.on).length)it.d0=today});
 DB.subFin=DB.subFin||[];return S}
function subCell(it,n){if(n in (it.on||{})){const l=lateOf(it.on[n],it.d0);return l?'O '+l:'O'}return '미제출'}
const subEntry=it=>({tab:'제출했어요',lab:'항목',d:it.d0,t:it.t,cells:Array.from({length:N()},(_,i)=>subCell(it,i+1))});
app('submit','tool','⭕','제출했어요',b=>{
 let S=subDay();
 const draw=()=>{S=subDay();const T=isT(),n=N(),K=S.items.length,today=ymd();
  b.innerHTML=`<div class="sb-ops t-only"><button class="btn" id="sbAdd" type="button" ${K>=5?'disabled':''}>＋ 항목 추가</button><button class="btn" id="sbDel" type="button" ${K<=1?'disabled':''}>－ 항목 삭제</button>
   <button class="btn pri" id="sbRec" type="button">📋 시트에 기록</button><button class="btn" id="sbLog" type="button">📚 지난 기록</button>
   <span class="small">날짜가 바뀌어도 동그라미는 남아요. 다 걷으면 '완료'를 눌러 구글 시트에 남겨요.</span></div>
  <div class="sb-cols" style="--k:${K}">${S.items.map((it,i)=>{const got=Object.keys(it.on).length,rest=Array.from({length:n},(_,j)=>j+1).filter(x=>!(x in it.on));
   return `<section class="sb-col"><div class="sb-h"><span class="dn-no" style="background:${DN_TC[i]}">${i+1}</span>${T?`<input class="inp sb-in" data-i="${i}" value="${esc(it.t)}" placeholder="항목 ${i+1} (예: 현장체험학습 동의서)" maxlength="40">`:`<b class="sb-tt">${esc(it.t)||'항목 '+(i+1)}</b>`}${it.d0!==today?`<span class="dn-d0" title="처음 낸 날">${mdOf(it.d0)} 항목</span>`:''}${T?`<button class="btn dn-fin" type="button" data-f="${i}" title="구글 시트에 기록하고 지난 기록으로 옮겨요">✔ 완료</button>`:''}</div>
    <div class="sb-cnt"><b>${got}</b> / ${n}명 제출${rest.length&&rest.length<=10?` · 아직: ${rest.map(rno).join(', ')}`:''}${T?` <button class="btn sb-clr" type="button" data-i="${i}">동그라미 모두 지우기</button>`:''}</div>
    <div class="dn-sp"></div>
    <div class="sb-grid">${Array.from({length:n},(_,j)=>j+1).map(x=>{const on=x in it.on,la=on?lateOf(it.on[x],it.d0):'';return `<button class="sb-n ${on?'on':''}" type="button" data-i="${i}" data-n="${x}" aria-pressed="${on}" aria-label="${esc(label(x))} ${esc(it.t||'항목 '+(i+1))} ${on?'제출함'+(la?' '+la:''):'아직'}">${rno(x)}${la?`<small class="dn-la">${la}</small>`:nmOf(x)?`<small>${esc(nmOf(x))}</small>`:''}</button>`}).join('')}</div></section>`}).join('')}</div>`;
  $$('.sb-in',b).forEach(x=>x.oninput=()=>{S.items[+x.dataset.i].t=x.value;save()});
  $$('.sb-n',b).forEach(x=>x.onclick=()=>{const it=S.items[+x.dataset.i],k=+x.dataset.n;if(k in it.on)delete it.on[k];else{it.on[k]=Date.now();beep([[988,.1]],.15)}save();draw();
   if(Object.keys(it.on).length===N()){confetti();beep()}});
  $$('.sb-clr',b).forEach(x=>x.onclick=()=>{const it=S.items[+x.dataset.i];if(confirm(`'${it.t||'항목 '+(+x.dataset.i+1)}'의 동그라미를 모두 지울까요?`)){it.on={};save();draw()}});
  $$('[data-f]',b).forEach(x=>x.onclick=async()=>{const it=S.items[+x.dataset.f];if(!it.t.trim()){toast('항목 이름을 먼저 적어 주세요',2600);return}
   if(!confirm(`'${it.t}'${jo(it.t,'을','를')} 완료할까요?\n구글 시트에 기록하고 '지난 기록'으로 옮겨요. 고칠 것이 생기면 지난 기록에서 다시 불러올 수 있어요.`))return;
   const ok=await sheetRecord([subEntry(it)],{quiet:1});
   if(!ok&&!confirm('구글 시트에 기록하지 못했어요. 시트 없이 완료할까요? (이 기기의 지난 기록에는 남아요)'))return;
   DB.subFin.unshift({t:it.t,d0:it.d0,fin:ymd(),on:it.on});DB.subFin=DB.subFin.slice(0,150);
   S.items.splice(S.items.indexOf(it),1);if(!S.items.length)S.items.push({t:'',on:{},d0:ymd()});save();draw();
   toast(`'${it.t}' 완료${ok?' · 구글 시트에 기록했어요':''}`,3200)});
  const q=s=>$(s,b);
  q('#sbAdd').onclick=()=>{if(S.items.length<5){S.items.push({t:'',on:{},d0:ymd()});save();draw()}};
  q('#sbDel').onclick=()=>{const it=S.items[S.items.length-1];if(S.items.length<=1)return;if((Object.keys(it.on).length||it.t)&&!confirm(`항목 ${S.items.length}${it.t?' ('+it.t+')':''}을(를) 지울까요? (시트에 남기려면 '✔ 완료'를 눌러요)`))return;S.items.pop();save();draw()};
  q('#sbRec').onclick=()=>{const L=S.items.filter(it=>it.t.trim());if(!L.length){toast('항목 이름을 먼저 적어 주세요',2600);return}sheetRecord(L.map(subEntry))};
  q('#sbLog').onclick=()=>finList('sub',i=>{draw()})};
 draw()});
const T={dur:300,end:0,left:300,run:false,beeped:false};
/* 타이머 알람(2026-12-29 선생님: '끝났을 때 알람이 안 울림'): 끝내는 일은 timerEnd 한 곳에서만 — 타이머 창의 loop가 먼저 끝내면 tick이 알람을 건너뛰던 것.
   약 5초 울리고(처음 12초 → 선생님 요청) 화면이나 키를 누르면 멈춤. 다른 창을 보는 동안에는 브라우저가 setInterval을 늦추므로 워커로 끝나는 때를 잼 */
let ring=null,TW=null;
function ringStop(){if(!ring)return;const g=ring;ring=null;try{g.gain.cancelScheduledValues(0);g.gain.setValueAtTime(0,AC.currentTime);setTimeout(()=>g.disconnect(),50)}catch(e){}}
/* 알림 소리 여덟 가지(2026-12-29 선생님: '조금 부드러운 느낌(오르골 등), 다른 분위기로 몇 가지'): 모두 여기서 만들어 내는 소리(녹음 파일 없음), 5초쯤. 고른 것은 DB.tsnd.
   tone(c,o,f,t,v,d,[배음 [배수,크기,길이]…],모양) — f 높이, t 시작, v 크기, d 울림 길이 */
function tone(c,o,f,t,v,d,P,ty,at){(P||[[1,1,1]]).forEach(([k,a,l])=>{const x=c.createOscillator(),g=c.createGain(),e=t+d*(l||1);x.type=ty||'sine';x.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+(at||.006));g.gain.exponentialRampToValueAtTime(.0008,e);g.gain.linearRampToValueAtTime(0,e+.02);x.connect(g).connect(o);x.start(t);x.stop(e+.04)})}
const MF=m=>440*Math.pow(2,(m-69)/12);
const SNDS=[
 {id:'alarm',nm:'기본 알람',ds:'또렷한 알람 소리',go:(c,o,t0)=>{for(let k=0;k<4;k++)[[0,880,.2],[.25,880,.2],[.5,880,.2],[.75,1175,.5]].forEach(([a,f,d])=>{const x=c.createOscillator(),g=c.createGain(),t=t0+k*1.3+a;x.type='triangle';x.frequency.value=f;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.6,t+.01);g.gain.setValueAtTime(.6,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);x.connect(g).connect(o);x.start(t);x.stop(t+d)})}},
 {id:'box',nm:'오르골',ds:'작은 별 가락, 부드럽게',go:(c,o,t0)=>{[72,72,79,79,81,81,79,0,77,77,76,76,74,74,72].forEach((m,i)=>{if(m)tone(c,o,MF(m+12),t0+i*.32,.42,1.5,[[1,1,1],[2,.22,.6],[3.98,.16,.3],[6.1,.05,.15]])});[60,65,64,62,60].forEach((m,i)=>tone(c,o,MF(m+12),t0+[0,1.28,1.92,3.2,4.48][i],.2,1.6,[[1,1,1],[2,.2,.5]]))}},
 {id:'bowl',v:1.1,nm:'명상 종',ds:'낮고 길게 울리는 소리',go:(c,o,t0)=>[0,2.4].forEach((a,i)=>tone(c,o,i?294:262,t0+a,.42,i?3:4.4,[[1,1,1],[1.006,.6,1],[2.71,.4,.7],[5.1,.16,.4]],'sine',.03))},
 {id:'wind',v:1.6,nm:'풍경',ds:'바람에 흔들리는 맑은 소리',go:(c,o,t0)=>[[0,84],[.35,88],[.6,91],[1.15,86],[1.4,93],[2.1,88],[2.3,96],[2.75,91],[3.3,84],[3.5,93],[3.95,88]].forEach(([a,m],i)=>tone(c,o,MF(m),t0+a,.34-(i%3)*.06,1.9,[[1,1,1],[2.76,.3,.5],[5.4,.1,.25]]))},
 {id:'school',v:1.7,nm:'학교 종',ds:'딩동댕동',go:(c,o,t0)=>[76,72,74,67,67,74,76,72].forEach((m,i)=>tone(c,o,MF(m),t0+i*.58+(i>3?.2:0),.42,i%4===3?2:1.4,[[1,1,1],[2,.35,.7],[3,.18,.45],[4.2,.08,.3]]))},
 {id:'xylo',v:1.3,nm:'실로폰',ds:'통통 튀는 밝은 소리',go:(c,o,t0)=>[0,1.7,3.4].forEach(b=>[[0,72],[.16,76],[.32,79],[.48,84],[.8,79],[.96,84]].forEach(([a,m])=>tone(c,o,MF(m),t0+b+a,.55,.45,[[1,1,1],[4,.28,.35],[10,.06,.1]],'sine',.003)))},
 {id:'bird',v:2.4,nm:'새소리',ds:'숲속에서 지저귀는 소리',go:(c,o,t0)=>[0,.75,1.7,2.45,3.5,4.2].forEach((a,i)=>{for(let k=0;k<(i%2?3:4);k++){const t=t0+a+k*.13,x=c.createOscillator(),g=c.createGain(),f=(i%2?2500:3100)+k*110;x.frequency.setValueAtTime(f,t);x.frequency.exponentialRampToValueAtTime(f*(i%2?1.35:.72),t+.09);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.34,t+.02);g.gain.linearRampToValueAtTime(0,t+.1);x.connect(g).connect(o);x.start(t);x.stop(t+.12)}})},
 {id:'drop',v:1.6,nm:'물방울',ds:'똑똑 떨어지는 조용한 소리',go:(c,o,t0)=>[[0,620],[.5,820],[.85,540],[1.5,900],[1.9,680],[2.5,1020],[2.95,620],[3.5,820],[3.85,540],[4.4,760]].forEach(([a,f])=>{const t=t0+a,x=c.createOscillator(),g=c.createGain();x.frequency.setValueAtTime(f,t);x.frequency.exponentialRampToValueAtTime(f*2.3,t+.13);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.6,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+.24);x.connect(g).connect(o);x.start(t);x.stop(t+.26)})}];
const sndOf=()=>SNDS.find(x=>x.id===DB.tsnd)||SNDS[0];
function ringStart(sd){const S=sd||sndOf();wake(()=>{ringStop();const m=AC.createGain(),k=AC.createDynamicsCompressor(),t0=AC.currentTime+.05;const vg=AC.createGain();vg.gain.value=S.v||1;vg.connect(m);m.connect(k).connect(AC.destination);ring=m;S.go(AC,vg,t0);
 m.gain.setValueAtTime(1,t0+4.9);m.gain.linearRampToValueAtTime(0,t0+5.5);setTimeout(()=>{if(ring===m)ringStop()},5700)})}
/* 누르면 들려주고 그 소리로 정해짐 */
function sndPick(cb){modal(`<h3>타이머가 끝날 때 나는 소리</h3><div class="snd-l" role="radiogroup" aria-label="알림 소리">${SNDS.map(x=>`<button class="snd-b" type="button" role="radio" data-id="${x.id}" aria-checked="${x===sndOf()}"><b>${x.nm}</b><span>${x.ds}</span></button>`).join('')}</div>
 <p class="snd-n">누르면 들려주고, 그 소리로 정해져요.</p><div class="row" style="justify-content:flex-end"><button class="btn pri" type="button" id="x">닫기</button></div>`,(B,close)=>{
 $$('.snd-b',B).forEach(q=>q.onclick=()=>{DB.tsnd=q.dataset.id;save();$$('.snd-b',B).forEach(z=>z.setAttribute('aria-checked',z===q));ringStart();cb()});$('#x',B).onclick=()=>{ringStop();close()}})}
['pointerdown','keydown'].forEach(k=>document.addEventListener(k,ringStop,true));
function timerEnd(){if(T.beeped)return;T.run=false;T.left=0;T.beeped=true;T.endT=Date.now();ringStart();toast('⏰ 시간이 다 됐어요! 화면을 누르면 소리가 멈춰요',8000)}
function timerArm(){try{if(TW){TW.terminate();TW=null}if(!T.run)return;const u=URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(1),e.data)']));TW=new Worker(u);URL.revokeObjectURL(u);
 TW.onmessage=()=>{if(T.run&&tLeft()<=.05){timerEnd();tick()}};TW.postMessage(Math.max(0,T.end-Date.now())+20)}catch(e){TW=null}}
function tLeft(){return T.run?Math.max(0,(T.end-Date.now())/1000):T.left}
const fmt=s=>{s=Math.ceil(s);return pad(Math.floor(s/60))+':'+pad(s%60)};
/* ===== 모둠 다했어요 · 모둠 제출(2026-12-17 선생님 요청: '다했어요·제출했어요를 모둠별로도, 우리 모둠 다했어요·우리 모둠 제출했어요'):
   학생 판과 같은 흐름 — 과제(항목) 5개까지 세로 칸, 모둠 칸을 누르면 ✓(누른 시각), 날이 바뀌어도 남고 늦게 한 모둠은 날짜 표시.
   모둠 이름·수는 모둠 점수판(DB.score.teams)과 같음. '✔ 완료' → 구글 시트('모둠 다했어요'/'모둠 제출' 탭, 줄 = 모둠 이름)에 올리고 지난 기록으로 ===== */
function grpBoard(kind){const isD=kind==='gdone',W=isD?'과제':'항목',ON=isD?'다했어요':'제출했어요',TAB=isD?'모둠 다했어요':'모둠 제출',FIN=kind+'Fin';
 const day=()=>{let G=DB[kind];if(!G||!Array.isArray(G.items)||!G.items.length)G=DB[kind]={items:[{t:'',on:{},d0:ymd()}]};
  G.items.forEach(it=>{it.on=it.on||{};if(!it.d0)it.d0=ymd();if(!String(it.t||'').trim()&&!Object.keys(it.on).length)it.d0=ymd()});DB[FIN]=DB[FIN]||[];return G};
 const teams=()=>DB.score.teams;
 const entry=it=>({tab:TAB,lab:W,d:it.d0,t:it.t,rows:teams().slice(),cells:teams().map((_,i)=>{if(i in it.on){const l=lateOf(it.on[i],it.d0);return l?'O '+l:'O'}return isD?'아직':'미제출'})});
 const hm=ms=>{const d=new Date(ms);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')};
 return b=>{let G=day();
  const draw=()=>{G=day();const T=isT(),TM=teams(),k=TM.length,K=G.items.length,today=ymd();
   b.innerHTML=`<div class="sb-ops t-only"><button class="btn" id="gAdd" type="button" ${K>=5?'disabled':''}>＋ ${W} 추가</button><button class="btn" id="gDel" type="button" ${K<=1?'disabled':''}>－ ${W} 삭제</button>
    <button class="btn" id="gNm" type="button">✏️ 모둠 이름·수</button><button class="btn pri" id="gRec" type="button">📋 시트에 기록</button><button class="btn" id="gLog" type="button">📚 지난 기록</button>
    <span class="small">모둠 이름은 모둠 점수판과 같아요. 다 되면 '완료'로 구글 시트에 남겨요.</span></div>
   <div class="sb-cols" style="--k:${K}">${G.items.map((it,i)=>{const got=TM.filter((_,j)=>j in it.on).length,rest=TM.map((t,j)=>j).filter(j=>!(j in it.on));
    return `<section class="sb-col"><div class="sb-h"><span class="dn-no" style="background:${DN_TC[i]}">${i+1}</span>${T?`<input class="inp gb-in" data-i="${i}" value="${esc(it.t)}" placeholder="${W} ${i+1}${isD?' (예: 모둠 토의지)':' (예: 모둠 보고서)'}" maxlength="40">`:`<b class="sb-tt">${it.t?esc(it.t):`<span class="dn-ph">${W} ${i+1}</span>`}</b>`}${it.d0!==today?`<span class="dn-d0" title="처음 낸 날">${mdOf(it.d0)} ${W}</span>`:''}${T?`<button class="btn dn-fin" type="button" data-f="${i}" title="구글 시트에 기록하고 지난 기록으로 옮겨요">✔ 완료</button>`:''}</div>
     <div class="sb-cnt"><b>${got}</b> / ${k}모둠 ${ON}${rest.length?` · 아직: ${rest.map(j=>esc(TM[j])).join(', ')}`:' · 모두 끝! 🎉'}${T&&got?` <button class="btn sb-clr" type="button" data-i="${i}">모두 지우기</button>`:''}</div>
     <div class="gb-grid" style="--gk:${k}">${TM.map((t,j)=>{const on=j in it.on,la=on?lateOf(it.on[j],it.d0):'';return `<button class="gb-t${on?' on':''}" type="button" data-i="${i}" data-g="${j}" style="--c:${PAL7[j%7]}" aria-pressed="${on}" aria-label="${esc(t)} ${esc(it.t||W+' '+(i+1))} ${on?ON:'아직'}">
      <span class="gb-ck">${on?'✓':''}</span><b>${esc(t)}</b><small>${on?(la?la+' '+ON:hm(it.on[j])+' '+ON):'우리 모둠 '+ON}</small></button>`}).join('')}</div></section>`}).join('')}</div>`;
   $$('.gb-in',b).forEach(x=>x.oninput=()=>{G.items[+x.dataset.i].t=x.value;save()});
   $$('.gb-t',b).forEach(x=>x.onclick=()=>{const it=G.items[+x.dataset.i],j=+x.dataset.g;
    if(j in it.on){if(!confirm(`${teams()[j]}의 '${ON}'를 취소할까요?`))return;delete it.on[j]}else{it.on[j]=Date.now();beep([[880,.08],[0,.03],[1175,.12]],.15)}save();draw();
    if(teams().every((_,q)=>q in it.on)){confetti();beep()}});
   $$('.sb-clr',b).forEach(x=>x.onclick=()=>{const it=G.items[+x.dataset.i];if(confirm(`'${it.t||W+' '+(+x.dataset.i+1)}'의 표시를 모두 지울까요?`)){it.on={};save();draw()}});
   $$('[data-f]',b).forEach(x=>x.onclick=async()=>{const it=G.items[+x.dataset.f];if(!it.t.trim()){toast(`${W} 이름을 먼저 적어 주세요`,2600);return}
    if(!confirm(`'${it.t}'${jo(it.t,'을','를')} 완료할까요?\n구글 시트('${TAB}' 탭)에 기록하고 '지난 기록'으로 옮겨요.`))return;
    const ok=await sheetRecord([entry(it)],{quiet:1});
    if(!ok&&!confirm('구글 시트에 기록하지 못했어요. 시트 없이 완료할까요? (이 기기의 지난 기록에는 남아요)'))return;
    DB[FIN].unshift({t:it.t,d0:it.d0,fin:ymd(),on:it.on,teams:teams().slice()});DB[FIN]=DB[FIN].slice(0,150);
    G.items.splice(G.items.indexOf(it),1);if(!G.items.length)G.items.push({t:'',on:{},d0:ymd()});save();draw();toast(`'${it.t}' 완료${ok?' · 구글 시트에 기록했어요':''}`,3200)});
   const q=x=>$(x,b);
   q('#gAdd').onclick=()=>{if(G.items.length<5){G.items.push({t:'',on:{},d0:ymd()});save();draw()}};
   q('#gDel').onclick=()=>{const it=G.items[G.items.length-1];if(G.items.length<=1)return;if((Object.keys(it.on).length||it.t)&&!confirm(`${W} ${G.items.length}${it.t?' ('+it.t+')':''}을(를) 지울까요? (시트에 남기려면 '✔ 완료'를 눌러요)`))return;G.items.pop();save();draw()};
   q('#gNm').onclick=()=>editText('모둠 이름 (한 줄에 하나, 2~10모둠) — 모둠 점수판에도 같이 바뀌어요',teams().join('\n'),v=>{const L=lines(v).slice(0,10);if(L.length<2){toast('모둠은 2개 이상이어야 해요',2600);return}const S2=DB.score;S2.teams=L;while(S2.pts.length<L.length)S2.pts.push(0);S2.pts.length=L.length});
   q('#gRec').onclick=()=>{const L=G.items.filter(it=>it.t.trim());if(!L.length){toast(`${W} 이름을 먼저 적어 주세요`,2600);return}sheetRecord(L.map(entry))};
   q('#gLog').onclick=()=>{const L=DB[FIN]||[];modal(`<h3>📚 ${TAB} · 지난 기록</h3>${L.length?`<div class="list">${L.map(x=>{const tm=x.teams||teams(),got=tm.filter((_,j)=>j in (x.on||{}));return `<div class="card" style="padding:.7rem 1rem"><b>${esc(x.t)}</b> <span class="small">${mdOf(x.d0)} 시작 · ${mdOf(x.fin)} 완료 · ${got.length}/${tm.length}모둠</span>${got.length<tm.length?`<div class="small">아직: ${tm.filter((_,j)=>!(j in (x.on||{}))).map(esc).join(', ')}</div>`:''}</div>`}).join('')}</div>`:'<div class="note">아직 완료한 기록이 없어요.</div>'}
    <div class="row" style="justify-content:flex-end">${DB.doneSheetUrl?`<a class="btn" href="${esc(DB.doneSheetUrl)}" target="_blank" rel="noopener">시트 열기</a>`:''}<button class="btn pri" type="button" id="x">닫기</button></div>`,(B,c)=>$('#x',B).onclick=c)}};
  draw();return draw}}
app('gdone','tool','🙋','모둠 다했어요',grpBoard('gdone'));
app('gsub','tool','⭕','모둠 제출했어요',grpBoard('gsub'));
/* 메모 포스트잇(2026-12-29 선생님: 안내 글이 늘 보이면 시선이 감 → '메모' 단추를 누를 때만 한 장씩, 세 장까지). DB.tnotes=[{t,c}]. ✕로 없애고, 다 지운 채 다른 곳을 눌러도 없어짐. 안내 글은 다시 넣지 말 것.
   적는 도중에 시간이 끝나도 화면을 다시 그리지 말 것 — 글 쓰던 자리가 사라짐 */
app('timer','tool','⏱️','타이머',b=>{
 if(!Array.isArray(DB.tnotes))DB.tnotes=[];if(DB.tmemo){DB.tnotes.unshift({t:DB.tmemo,c:0});DB.tmemo='';save()}DB.tnotes=DB.tnotes.filter(x=>x&&String(x.t||'').trim()).slice(0,3);
 const memo=()=>'<div class="tm-notes" id="tmn"></div>';
 const notes=fo=>{const N=DB.tnotes,g=$('#tmn',b);if(!g)return;b.classList.toggle('has-memo',!!N.length);g.dataset.n=N.length;$('#tma',b).disabled=N.length>=3;
  g.innerHTML=N.map((x,i)=>`<div class="tm-note" data-c="${x.c%3}"><textarea class="tm-memo" data-i="${i}" rows="1" maxlength="400" aria-label="메모 ${i+1}">${esc(x.t)}</textarea><button class="tm-x" type="button" data-i="${i}" aria-label="메모 ${i+1} 없애기" title="없애기"></button></div>`).join('');
  $$('.tm-memo',g).forEach(m=>{const x=N[+m.dataset.i];m.oninput=()=>{x.t=m.value;save();fit()};
   m.onblur=()=>setTimeout(()=>{if(m.isConnected&&document.hasFocus()&&document.activeElement!==m&&!m.value.trim())drop(x)},350)}); /* 바로 없애면 단추를 누르는 사이에 자리가 밀림 */
  $$('.tm-x',g).forEach(q=>q.onclick=()=>drop(N[+q.dataset.i]));fit();
  if(fo!==undefined){const m=$(`.tm-memo[data-i="${fo}"]`,g);if(m){m.focus();m.setSelectionRange(m.value.length,m.value.length)}}};
 const drop=x=>{const i=DB.tnotes.indexOf(x);if(i<0)return;const a=document.activeElement,k=a&&a.classList.contains('tm-memo')?DB.tnotes[+a.dataset.i]:null;DB.tnotes.splice(i,1);save();const f=k&&k!==x?DB.tnotes.indexOf(k):-1;notes(f<0?undefined:f)};
 const addNote=()=>{const N=DB.tnotes,e=N.findIndex(x=>!x.t.trim());if(e>=0){notes(e);return}if(N.length>=3)return;N.push({t:'',c:[0,1,2].find(c=>!N.some(x=>x.c%3===c))});notes(N.length-1)};
 /* 양쪽 정렬(2026-12-29 선생님 요청): 낱말은 끊지 않고, 줄마다 낱말 사이가 가장 덜 벌어지는 글자 크기와 글자 간격을 함께 고름. 마지막 줄만 왼쪽 */
 const cx=document.createElement('canvas').getContext('2d'),WM={};
 const wid=w=>WM[w]??(WM[w]=cx.measureText(w).width/100);
 const lay=(P,W,f,ls)=>{let n=0,gap=0,orp=0,big=0;const sp=wid(' ')*f+ls*f;for(const p of P){let w=0,k=0,from=n;for(const t of p){const x=wid(t)*f+[...t].length*ls*f;big=Math.max(big,x);
   if(k&&w+sp+x>W){gap=Math.max(gap,k>1?(W-w)/(k-1)/f:(W-w)/f);n++;w=x;k=1}else{w+=(k?sp:0)+x;k++}}if(n>from&&w<W*.25)orp=1;n++}return {n,gap,orp,big}};
 const fit=()=>{const M=$$('.tm-memo',b),n=M.length;if(!n)return;const nar=innerWidth<=900,mx=innerHeight*(nar?.36:[0,.38,.38,.36][n])/n;
  const F0=nar?Math.min(40,Math.max(26,innerWidth*.043)):Math.min([0,100,88,76][n],Math.max(26,innerWidth*[0,.041,.036,.032][n]));
  const pick=(m,F)=>{const q=getComputedStyle(m),W=m.clientWidth-parseFloat(q.paddingLeft)-parseFloat(q.paddingRight)-2,fn='700 100px '+q.fontFamily;if(fit.f!==fn){cx.font=fn;fit.f=fn;for(const k in WM)delete WM[k]}
   const P=m.value.split('\n').map(p=>p.split(' '));let best=1e9,f=Math.min(F,18),ls=0;
   /* 뒷자리에서도 보이게 큰 쪽 20% 안에서 먼저 고르고, 안 들어갈 때만 더 작게 */
   for(let g=F;g>=18&&(best===1e9||g>=F*.8);g-=1)for(let k=-4;k<=6;k++){const L=lay(P,W,g,k/100);if(L.big>W||L.n*g*1.35>mx)continue;const v=Math.max(0,L.gap-.08)*1.3+(F-g)/F*1.5+Math.abs(k)/100*1.5+L.orp*.12;if(v<best){best=v;f=g;ls=k/100}}
   return [f,ls]};
  /* 여러 장이면 글자 크기를 같게 */
  const f0=Math.min(...M.map(m=>pick(m,F0)[0]));
  M.forEach(m=>{let [f,ls]=pick(m,n>1?f0:F0);if(n>1&&f<f0){f=f0;ls=0}m.style.letterSpacing=ls+'em';
   for(;;f-=1){m.style.setProperty('--mf',f+'px');m.style.height='0';if(m.scrollHeight<=mx+2||f<=18)break}m.style.height=Math.min(m.scrollHeight,mx)+'px';m.style.overflowY=m.scrollHeight>mx+3?'auto':'hidden'})};
 let sw={run:false,base:0,start:0},mode='t',raf=0;
 const draw=()=>{b.innerHTML=`<div class="tabs"><button class="btn ${mode==='t'?'on':''}" data-m="t" type="button">⏳ 타이머</button><button class="btn ${mode==='s'?'on':''}" data-m="s" type="button">⏱️ 스톱워치</button><button class="btn ${mode==='c'?'on':''}" data-m="c" type="button">🕐 지금 시각</button></div>
  <div class="center">${mode==='c'?`<div class="huge" id="d" style="font-size:clamp(4rem,20vmin,13rem)"></div>${memo()}`:mode==='t'?`<div class="huge" id="d" style="font-size:clamp(4rem,22vmin,14rem)">${fmt(tLeft())}</div>
  <div style="width:min(900px,90%);height:2rem;background:var(--bg2);border-radius:999px;overflow:hidden"><div id="bar" style="height:100%;width:100%;background:#4FA987;border-radius:999px"></div></div>
  ${memo()}
  <div class="row c">${[1,2,3,5,10,15].map(m=>`<button class="btn ${T.dur===m*60?'on':''}" data-s="${m*60}" type="button">${m}분</button>`).join('')}<button class="btn ${[1,2,3,5,10,15].includes(T.dur/60)?'':'on'}" id="cu" type="button">직접 정하기</button></div>
  <div class="row c"><button class="btn big pri" id="go" type="button">${T.run?'⏸ 멈춤':'▶ 시작'}</button><button class="btn big" id="rs" type="button">다시</button></div>
  <div class="small">창을 닫아도 타이머는 계속 돌아가요.</div>`
  :`<div class="huge" id="d" style="font-size:clamp(4rem,20vmin,13rem)">00:00.0</div>${memo()}<div class="row c"><button class="btn big pri" id="sg" type="button">${sw.run?'⏸ 멈춤':'▶ 시작'}</button><button class="btn big" id="sr" type="button">다시</button></div>`}</div><button class="btn" id="tma" type="button">메모 붙이기</button>${mode==='t'?`<button class="btn" id="tsb" type="button">알림 소리<b class="wl-v">${esc(sndOf().nm)}</b></button>`:''}`;
  $('#tma',b).onclick=addNote;{const q=$('#tsb',b);if(q)q.onclick=()=>sndPick(()=>{q.lastElementChild.textContent=sndOf().nm})}notes();requestAnimationFrame(fit);
  $$('[data-m]',b).forEach(x=>x.onclick=()=>{mode=x.dataset.m;draw()});
  if(mode==='t'){$$('[data-s]',b).forEach(x=>x.onclick=()=>{T.dur=T.left=+x.dataset.s;T.run=false;T.beeped=false;draw()});
   $('#cu',b).onclick=()=>askText('몇 분? (예: 7 또는 2:30)',v=>{const m=/(\d+)(?::(\d+))?/.exec(v);if(m){T.dur=T.left=(+m[1])*60+(+(m[2]||0));T.run=false;T.beeped=false;draw()}});
   $('#go',b).onclick=()=>{if(T.run){T.left=tLeft();T.run=false}else{if(T.left<=0)T.left=T.dur;T.end=Date.now()+T.left*1000;T.run=true;T.beeped=false;wake()}timerArm();draw()};
   $('#rs',b).onclick=()=>{T.run=false;T.left=T.dur;T.beeped=false;draw()}}
  else if(mode==='s'){$('#sg',b).onclick=e=>{if(sw.run){sw.base+=Date.now()-sw.start;sw.run=false;e.target.textContent='▶ 시작'}else{sw.start=Date.now();sw.run=true;e.target.textContent='⏸ 멈춤'}};
   $('#sr',b).onclick=()=>{sw={run:false,base:0,start:0};draw()}}};
 const loop=()=>{const d=$('#d',b);if(d){if(mode==='c'){const n=new Date(),h=n.getHours(),x=(h%12||12)+':'+pad(n.getMinutes());if(d.textContent!==x)d.textContent=x}else if(mode==='t'){const l=tLeft();d.textContent=fmt(l);const br=$('#bar',b);if(br){br.style.width=(T.dur?l/T.dur*100:0)+'%';br.style.background=l/T.dur<.2?'#D2574B':l/T.dur<.5?'#E39A4E':'#4FA987'}
   if(T.run&&l<=0)timerEnd();const g=$('#go',b),st=T.run?'1':'0';if(g&&g.dataset.r!==st){if(g.dataset.r)g.textContent=T.run?'⏸ 멈춤':'▶ 시작';g.dataset.r=st}}else{const ms=sw.base+(sw.run?Date.now()-sw.start:0);d.textContent=pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60)+'.'+Math.floor(ms/100)%10}}raf=requestAnimationFrame(loop)};
 draw();loop();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(()=>{fit.f='';fit()});return ()=>{cancelAnimationFrame(raf);removeEventListener('resize',fit);b.classList.remove('has-memo')}});
app('signal','tool','🚦','활동 신호등',b=>{
 const L=[['🤫','조용히','혼자 생각하고 써요','#5E95CB'],['🗣️','소곤소곤','짝과 작게 이야기해요','#4FA987'],['👥','모둠 대화','모둠 친구들과 이야기해요','#E39A4E'],['🙌','발표해요','한 명씩 손 들고 크게 말해요','#D97BA6']];
 const draw=()=>{const i=DB.signal||0,l=L[i];b.innerHTML=`<div class="signal" style="background:color-mix(in srgb,${l[3]} 22%,var(--paper))"><div class="huge">${ep(l[0])}</div><div class="big" style="font-size:clamp(2.4rem,10vmin,6rem)">${l[1]}</div><div class="mid">${l[2]}</div><div class="mid" style="color:var(--soft)">목소리 크기 ${i}단계</div></div>
  <div class="row c sg-b">${L.map((x,j)=>`<button class="btn big ${i===j?'on':''}" data-i="${j}" type="button" style="${i===j?`background:${x[3]};color:#fff;border-color:${x[3]}`:''}">${x[0]} ${j} ${x[1]}</button>`).join('')}</div>`;
  $$('[data-i]',b).forEach(x=>x.onclick=()=>{DB.signal=+x.dataset.i;save();draw()})};draw()});
app('noise','tool','🔊','소음 측정기',b=>{
 /* (2026-10-30 선생님 요청) 시작·끝 시각과 시끄러웠던 시각을 기록 — 마지막 기록은 이 기기에 남김(DB.noiseLog) */
 let stream=null,raf=0,ctx=null,loud=0,cnt=0,log=null;
 const hm=t=>{const d=new Date(t),h=d.getHours();return(h<12?'오전 ':'오후 ')+((h+11)%12+1)+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0')};
 b.innerHTML=`<div class="center"><div class="huge" id="f">${pic("noise")}</div><div style="width:min(900px,92%);height:3rem;background:var(--bg2);border-radius:999px;overflow:hidden;position:relative">
  <div id="lv" style="height:100%;width:0;background:#4FA987;transition:width .1s"></div><div id="th" style="position:absolute;top:0;bottom:0;width:4px;background:#D2574B"></div></div>
  <div class="mid" id="msg">'시작'을 누르면 마이크로 교실 소리 크기를 봐요</div>
  <label class="row">기준 크기 <input type="range" id="rg" min="10" max="95" value="${DB.noiseTh2||55}" style="width:14rem"><b class="wl-v" id="rgv"></b></label>
  <div class="row c"><button class="btn big pri" id="go" type="button">🎤 시작</button><button class="btn big" id="st" type="button" disabled>⏹ 끝</button></div><div class="mid" id="stt"></div><div class="small" id="num"></div><div class="small" id="mic"></div><div class="small" id="ct"></div>
  <div id="lg" style="width:min(640px,92%);text-align:left"></div>
  <div class="note">소리는 녹음하거나 저장하지 않아요. 크기와 시각만 기록합니다. 처음 한 번 마이크 사용을 허락해야 해요.</div></div>`;
 const th=$('#th',b),rg=$('#rg',b);const setTh=()=>{th.style.left=rg.value+'%';$('#rgv',b).textContent=rg.value;DB.noiseTh2=+rg.value;save()};rg.oninput=setTh;setTh();
 const show=L=>{const el=$('#lg',b);if(!L){el.innerHTML='';return}
  el.innerHTML=`<div class="card" style="padding:.8rem 1rem;margin-top:.4rem"><div class="mid" style="margin-bottom:.3rem">📝 소리 기록${L.end?'':' (재는 중)'}</div>
   <div class="small">시작 ${hm(L.start)}${L.end?' · 끝 '+hm(L.end):''}</div>
   <div class="small" style="margin-top:.3rem">${L.loud.length?'시끄러웠던 시각 ('+L.loud.length+'번): '+L.loud.map(hm).join(', '):'시끄러웠던 때가 없었어요. 잘했어요!'}</div>
   ${L.end?'<div class="row" style="margin-top:.4rem"><button class="btn" id="lgx" type="button">기록 지우기</button></div>':''}</div>`;
  const x=$('#lgx',b);if(x)x.onclick=()=>{DB.noiseLog=null;save();show(null)}};
 show(DB.noiseLog||null);
 const stop=()=>{cancelAnimationFrame(raf);stream&&stream.getTracks().forEach(t=>t.stop());ctx&&ctx.close();stream=null;ctx=null;
  if(log&&!log.end){log.end=Date.now();DB.noiseLog=log;save();show(log);$('#stt',b).textContent='⏱ '+hm(log.start)+' ~ '+hm(log.end)}$('#go',b).disabled=false;$('#st',b).disabled=true;$('#lv',b).style.width='0';$('#f',b).textContent='🎤';$('#msg',b).textContent="기록을 마쳤어요. '시작'을 누르면 새로 기록해요"};
 $('#st',b).onclick=stop;
 /* (2026-11-30 선생님: 시끄러운데 조용하다고 나옴) ① 브라우저의 잡음 제거·자동 음량 조절을 끔(교실 떠드는 소리를 지워 버림)
    ② 허락 창을 거친 뒤 만든 AudioContext는 '멈춤'으로 시작해 소리가 0으로 들어오므로 resume() ③ 크기를 데시벨로 봄(-60 dB → 0, 0 dB → 100)
    ④ 쓰는 마이크 이름과 지금 크기 숫자를 보여 주고, 3초 동안 소리가 전혀 없으면 마이크를 확인하라고 알림 */
 $('#go',b).onclick=async()=>{if(stream)return;const md=navigator.mediaDevices;
  if(!md||!md.getUserMedia){$('#msg',b).textContent='이 브라우저(또는 주소)에서는 마이크를 쓸 수 없어요. 크롬·엣지로 https 주소에서 열어 주세요.';return}
  try{try{stream=await md.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e1){if(e1&&(e1.name==='NotAllowedError'||e1.name==='NotFoundError'))throw e1;stream=await md.getUserMedia({audio:true})}
  ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended'){try{await ctx.resume()}catch(_){}}
  const an=ctx.createAnalyser();an.fftSize=2048;ctx.createMediaStreamSource(stream).connect(an);
  const tr=stream.getAudioTracks()[0];$('#mic',b).textContent='🎤 쓰는 마이크: '+((tr&&tr.label)||'기본 마이크');
  const buf=new Float32Array(an.fftSize);$('#go',b).disabled=true;$('#st',b).disabled=false;let sm=0,silent=0,t0=performance.now();loud=0;cnt=0;$('#ct',b).textContent='';
  log={start:Date.now(),end:0,loud:[]};DB.noiseLog=log;save();show(log);$('#stt',b).textContent='⏱ 시작한 시각 '+hm(log.start);
  const loop=()=>{if(ctx.state==='suspended')ctx.resume().catch(()=>{});an.getFloatTimeDomainData(buf);let s=0,pk=0;for(const x of buf){s+=x*x;const a=Math.abs(x);if(a>pk)pk=a}const rms=Math.sqrt(s/buf.length);
   const lv=rms>0?Math.max(0,Math.min(100,(20*Math.log10(rms)+60)/60*100)):0;sm=sm*.8+lv*.2;
   $('#lv',b).style.width=sm+'%';$('#num',b).textContent='지금 소리 크기 '+Math.round(sm)+' / 기준 '+rg.value;
   if(pk<1e-4)silent++;else silent=0;
   const dead=silent>180||(tr&&tr.muted);
   const over=sm>+rg.value;$('#lv',b).style.background=over?'#D2574B':sm>rg.value*.7?'#E39A4E':'#4FA987';
   if(over){loud++;if(loud===30){cnt++;$('#ct',b).textContent=`조금 시끄러웠던 때: ${cnt}번`;log.loud.push(Date.now());DB.noiseLog=log;save();show(log)}}else loud=0;
   $('#f',b).textContent=dead?'🎤':over?'🙉':sm>rg.value*.7?'🙂':'😊';
   $('#msg',b).textContent=dead?'⚠️ 마이크에서 소리가 전혀 들어오지 않아요. 마이크가 꺼져(음소거) 있거나 다른 마이크가 골라져 있는지 확인해 주세요.':over?'목소리를 조금 낮춰 볼까요?':'좋아요! 이 크기를 지켜요';raf=requestAnimationFrame(loop)};loop()}
  catch(e){stream&&stream.getTracks().forEach(t=>t.stop());stream=null;ctx&&ctx.close();ctx=null;const n=e&&e.name;
   $('#msg',b).textContent=n==='NotAllowedError'?'마이크 사용이 막혀 있어요. 주소창 왼쪽 자물쇠(사이트 설정)에서 마이크를 ‘허용’으로 바꾼 뒤 다시 눌러 주세요.':n==='NotFoundError'?'연결된 마이크를 찾지 못했어요. 마이크(또는 웹캠)가 꽂혀 있는지 확인해 주세요.':n==='NotReadableError'?'다른 프로그램(줌·팀즈 등)이 마이크를 쓰고 있어요. 그 프로그램을 닫고 다시 눌러 주세요.':'마이크를 쓸 수 없어요. 마이크 허락을 확인해 주세요.'}};
 return ()=>{if(stream)stop()}});
app('groups','tool','👨‍👩‍👧','모둠 짜기 · 발표 순서',b=>{
 let res=null,order=null,oi=0,mode='g';
 const draw=()=>{b.innerHTML=`<div class="tabs"><button class="btn ${mode==='g'?'on':''}" data-m="g" type="button">👨‍👩‍👧 모둠 짜기</button><button class="btn ${mode==='o'?'on':''}" data-m="o" type="button">🔢 발표 순서</button><button class="btn" id="ab" type="button">😷 오늘 결석</button></div>`+
  /* (2026-12-17 선생님: '메뉴가 한쪽으로 쏠림 → 창 크기에 맞춰 가운데') 조작 줄은 가운데, 짜기 전에는 화면 한가운데, 결과는 점수판과 같은 줄 맞춤(3모둠까지 한 줄·4모둠부터 두 줄, 세로 화면 2칸) */
  (mode==='g'?(()=>{const ctl=`<div class="row c"><label class="row">모둠 수 <input class="inp" id="gn" type="number" min="2" max="12" value="${DB.gN||6}" style="width:5rem"></label><button class="btn pri big" id="go" type="button">🔀 ${res?'다시 섞기':'섞어서 짜기'}</button></div>`;
   if(!res)return `<div class="center">${ctl}<div class="small">모둠 수를 정하고 섞어서 짜기를 눌러요. 결석한 친구는 빠져요.</div></div>`;
   const k=res.length,port=b.clientWidth<b.clientHeight,c=port?Math.min(2,k):(k<=3?k:Math.ceil(k/2));
   return ctl+`<div class="gp-grid" style="--sc:${c}">${res.map((g,i)=>`<div class="card mix" style="--acc:${PAL7[i%7]}"><div class="mid" style="color:var(--ink-acc)">${i+1}모둠</div><div class="disp gp-mem">${g.map(n=>`<span class="nm1">${esc(label(n))}</span>`).join('')}</div></div>`).join('')}</div>`})()
  :`<div class="center">${order?`<div class="huge">${esc(label(order[oi]))}</div><div class="mid">${oi+1}번째 / ${order.length}명</div><div class="row c"><button class="btn big" id="pv" type="button">◀ 앞</button><button class="btn big pri" id="nx" type="button">다음 ▶</button></div>
   <div class="row c">${order.map((n,i)=>`<span class="chip" style="${i===oi?'background:#FFE2B8':i<oi?'opacity:.45':''}">${i+1}. ${esc(label(n))}</span>`).join('')}</div>`:''}
   <button class="btn big ${order?'':'pri'}" id="mk" type="button">🔀 발표 순서 새로 정하기</button></div>`);
  $$('[data-m]',b).forEach(x=>x.onclick=()=>{mode=x.dataset.m;draw()});$('#ab',b).onclick=()=>setAbsent(draw);
  if(mode==='g')$('#go',b).onclick=()=>{const k=Math.max(2,Math.min(12,+$('#gn',b).value||6));DB.gN=k;save();const s=shuffle(present());res=Array.from({length:k},()=>[]);s.forEach((n,i)=>res[i%k].push(n));res.forEach(g=>g.sort((a,c)=>a-c));DB.grpLast=res;DB.pickedG=[];save();draw()};
  else{$('#mk',b).onclick=()=>{order=shuffle(present());oi=0;draw()};if(order){$('#nx',b).onclick=()=>{if(oi<order.length-1){oi++;draw()}};$('#pv',b).onclick=()=>{if(oi>0){oi--;draw()}}}}};draw()});
/* 사다리타기(2026-12-17 선생님 요청: '뽑기·모둠에 사다리타기, 인원이나 모둠 선택'): 👤 인원(2~12명) / 👨‍👩‍👧 모둠(모둠 점수판 이름을 씀) 고르기.
   위 칸·아래 칸은 바로 고쳐 쓰기. 아래 칸 빠른 채우기: 당첨 1개+꽝 / 순서 1~n. 🎲 학생 무작위로 채우기(결석 빼고).
   공을 누르면 그 줄이 색 선으로 내려가고 도착한 칸에 이름이 붙음. 🙈 가리기를 켜면 처음 출발할 때까지 사다리를 가림. 사다리는 이웃 두 줄 사이에 가로줄이 꼭 하나 이상 */
app('ladder','tool','🪜','사다리타기',b=>{
 let mode=DB.ladM||'p',hide=DB.ladH!==false,top=[],bot=[],rungs=[],done={},busy=0;const LV=11;
 const N0=()=>mode==='g'?Math.max(2,Math.min(10,DB.score.teams.length)):Math.max(2,Math.min(12,DB.ladN||6));let n=N0();
 const defTop=i=>mode==='g'?(DB.score.teams[i]||`${i+1}모둠`):`${i+1}번`;
 const fill=k=>{top=Array.from({length:n},(_,i)=>defTop(i));if(k||bot.length!==n)bot=k==='ord'?Array.from({length:n},(_,i)=>`${i+1}등`):(()=>{const r=Array(n).fill('꽝');r[rnd(n)]='당첨';return r})()};
 const gen=()=>{rungs=Array.from({length:LV},()=>Array(n-1).fill(false));
  for(let r=0;r<LV;r++)for(let c=0;c<n-1;c++)if(!(c>0&&rungs[r][c-1])&&Math.random()<.42)rungs[r][c]=true;
  for(let c=0;c<n-1;c++)if(!rungs.some(row=>row[c])){const ok=[...Array(LV).keys()].filter(r=>!(c>0&&rungs[r][c-1])&&!(c<n-2&&rungs[r][c+1]));const r=ok.length?ok[rnd(ok.length)]:rnd(LV);rungs[r][c]=true;if(c>0)rungs[r][c-1]=false;if(c<n-2)rungs[r][c+1]=false}
  done={}};
 const X=c=>c*100+50,Y=r=>(r+1)*600/(LV+1);
 const path=s=>{let c=s;const p=[[X(c),0]];for(let r=0;r<LV;r++){const nc=c<n-1&&rungs[r][c]?c+1:c>0&&rungs[r][c-1]?c-1:c;if(nc!==c){p.push([X(c),Y(r)],[X(nc),Y(r)]);c=nc}}p.push([X(c),600]);return {p,end:c}};
 const col=i=>PAL7[i%7];
 const draw=()=>{const svgL=[...Array(n).keys()].map(c=>`<line x1="${X(c)}" y1="0" x2="${X(c)}" y2="600"/>`).join('')+rungs.map((row,r)=>row.map((on,c)=>on?`<line x1="${X(c)}" y1="${Y(r)}" x2="${X(c+1)}" y2="${Y(r)}"/>`:'').join('')).join('');
  const who={};Object.entries(done).forEach(([i,e])=>who[e]=+i);
  b.innerHTML=`<div class="tabs"><button class="btn ${mode==='p'?'on':''}" data-m="p" type="button">👤 인원</button><button class="btn ${mode==='g'?'on':''}" data-m="g" type="button">👨‍👩‍👧 모둠</button></div>
  <div class="row c ld-ctl"><label class="row">${mode==='g'?'모둠 수':'인원'} <input class="inp" id="ln" type="number" min="2" max="${mode==='g'?10:12}" value="${n}" style="width:4.6rem"></label>
   ${mode==='p'?`<button class="btn" id="rf" type="button" title="결석한 친구는 빼고 무작위로">🎲 학생 이름 채우기</button>`:''}
   <span class="ld-dv"></span><span class="small">아래 칸</span><button class="btn sm" id="pw" type="button">당첨·꽝</button><button class="btn sm" id="po" type="button">🔢 순서</button>
   <span class="ld-dv"></span><button class="btn ${hide?'on':''}" id="hd" type="button" title="처음 출발할 때까지 사다리를 가려요">🙈 가리기</button><button class="btn" id="nw" type="button">🔀 새 사다리</button></div>
  <div class="ld" style="--n:${n}">
   <div class="ld-row">${top.map((t,i)=>`<div class="ld-cell" style="--c:${col(i)}"><button class="ld-ball${i in done?' used':''}" data-s="${i}" type="button" title="${esc(t)} 출발">${i in done?'✓':'▼'}</button><input class="ld-in" data-t="${i}" value="${esc(t)}" aria-label="위 ${i+1}번째 칸"></div>`).join('')}</div>
   <div class="ld-mid"><svg viewBox="0 0 ${n*100} 600" preserveAspectRatio="none"><g class="ld-g">${svgL}</g><g id="tr"></g></svg>${hide&&!Object.keys(done).length?'<div class="ld-cover">🙈 사다리를 가렸어요<br><span class="small">위의 공을 누르면 출발해요</span></div>':''}</div>
   <div class="ld-row">${bot.map((t,i)=>`<div class="ld-cell" style="${i in who?`--c:${col(who[i])}`:''}"><input class="ld-in${i in who?' hit':''}" data-b="${i}" value="${esc(t)}" aria-label="아래 ${i+1}번째 칸"><div class="ld-who">${i in who?esc(top[who[i]]):''}</div></div>`).join('')}</div>
  </div>
  <div class="row c"><button class="btn big pri" id="all" type="button">▶ 모두 출발</button>${Object.keys(done).length?'<button class="btn" id="rs" type="button">↺ 결과 지우기</button>':''}</div>`;
  const tr=$('#tr',b);Object.keys(done).forEach(i=>{const {p}=path(+i);tr.insertAdjacentHTML('beforeend',`<polyline points="${p.map(q=>q.join(',')).join(' ')}" style="stroke:${col(+i)}"/>`)});
  $$('[data-m]',b).forEach(x=>x.onclick=()=>{if(busy)return;mode=x.dataset.m;DB.ladM=mode;save();n=N0();fill(1);gen();draw()});
  $('#ln',b).onchange=e=>{if(busy)return;n=Math.max(2,Math.min(mode==='g'?10:12,+e.target.value||n));if(mode==='p'){DB.ladN=n;save()}else{const T=DB.score.teams;while(T.length<n){T.push(`${T.length+1}모둠`);DB.score.pts.push(0)}}fill(1);gen();draw()};
  $$('[data-t]',b).forEach(x=>x.oninput=()=>{top[+x.dataset.t]=x.value});$$('[data-b]',b).forEach(x=>x.oninput=()=>{bot[+x.dataset.b]=x.value});
  if($('#rf',b))$('#rf',b).onclick=()=>{if(busy)return;const s=shuffle(present());if(s.length<n){toast(`출석한 학생이 ${s.length}명이라 ${s.length}명만 채웠어요`)}top=top.map((t,i)=>s[i]?label(s[i]):t);done={};draw()};
  $('#pw',b).onclick=()=>{if(busy)return;fill('win');top=$$('[data-t]',b).map(x=>x.value);done={};draw()};
  $('#po',b).onclick=()=>{if(busy)return;fill('ord');top=$$('[data-t]',b).map(x=>x.value);done={};draw()};
  $('#hd',b).onclick=()=>{hide=!hide;DB.ladH=hide;save();draw()};
  $('#nw',b).onclick=()=>{if(busy)return;gen();draw()};
  if($('#rs',b))$('#rs',b).onclick=()=>{if(busy)return;done={};draw()};
  $$('[data-s]',b).forEach(x=>x.onclick=()=>run([+x.dataset.s]));
  $('#all',b).onclick=()=>run([...Array(n).keys()].filter(i=>!(i in done)))};
 const run=list=>{if(busy||!list.length)return;const go=list.filter(i=>!(i in done));if(!go.length)return;busy=1;const cv=$('.ld-cover',b);if(cv)cv.remove();
  const tr=$('#tr',b);let k=0;
  const one=()=>{if(!b.isConnected)return;if(k>=go.length){busy=0;draw();return}const i=go[k++],{p,end}=path(i);
   const segs=p.slice(1).map((q,j)=>Math.hypot(q[0]-p[j][0],q[1]-p[j][1])),tot=segs.reduce((x,y)=>x+y,0),dur=Math.min(2600,900+tot*1.1),t0=performance.now();
   const pl=document.createElementNS('http://www.w3.org/2000/svg','polyline');pl.style.stroke=col(i);tr.appendChild(pl);let lastSeg=-1;
   const step=t=>{if(!b.isConnected)return;const d=Math.min(1,(t-t0)/dur)*tot;let acc=0,pts=[p[0]],j=0;for(;j<segs.length;j++){if(acc+segs[j]>=d){const f=segs[j]?(d-acc)/segs[j]:1;pts.push([p[j][0]+(p[j+1][0]-p[j][0])*f,p[j][1]+(p[j+1][1]-p[j][1])*f]);break}acc+=segs[j];pts.push(p[j+1])}
    if(j!==lastSeg&&j<segs.length&&p[j][1]===p[j+1][1]){beep([[700+j*15,.03]],.05)}lastSeg=j;
    pl.setAttribute('points',pts.map(q=>q.join(',')).join(' '));
    if(d<tot)requestAnimationFrame(step);else{done[i]=end;beep([[660,.08],[0,.03],[990,.14]],.12);
     const bc=$(`[data-b="${end}"]`,b);if(bc){bc.classList.add('hit');bc.parentNode.style.setProperty('--c',col(i));bc.nextElementSibling.textContent=top[i]}const bl=$(`[data-s="${i}"]`,b);if(bl){bl.classList.add('used');bl.textContent='✓'}
     setTimeout(one,go.length>1?250:0)}};requestAnimationFrame(step)};one()};
 fill(1);gen();draw()});
app('score','tool','🏆','모둠 점수판',b=>{
 /* 줄 맞춤(2026-12-17 선생님 요청: 모둠 수에 맞춰 자동 배열): 3모둠까지는 한 줄, 4모둠부터는 두 줄에 고르게 나눔
    (2→2, 3→3, 4→2+2, 5→3+2, 6→3+3, 7→4+3, 8→4+4, 9→5+4, 10→5+5). 세로로 긴 화면(전자칠판 세로·태블릿 세로)은 2칸씩, 820px 이하 좁은 화면도 2칸.
    창 크기가 바뀌면 다시 맞춤. 칸은 화면 높이를 꽉 채우고 점수 글자도 칸 크기에 맞춰 커짐 */
 const S=DB.score;
 const fitRC=n=>{if(b.clientWidth<b.clientHeight){const c=Math.min(2,n);return [Math.ceil(n/c),c]}const r=n<=3?1:2;return [r,Math.ceil(n/r)]};
 const ro=new ResizeObserver(()=>{const g=$('.sc-grid',b);if(!g){ro.disconnect();return}const [r,c]=fitRC(S.teams.length);g.style.setProperty('--sr',r);g.style.setProperty('--sc',c)});ro.observe(b);
 const draw=()=>{const mx=Math.max(...S.pts),n=S.teams.length,[rows,cols]=fitRC(n);
  b.innerHTML=`<div class="sc-grid" style="--sc:${cols};--sr:${rows}">${S.teams.map((t,i)=>`<div class="card mix${S.pts[i]===mx&&mx>0?' top':''}" style="--acc:${PAL7[i%7]}">
  <div class="mid">${S.pts[i]===mx&&mx>0?'👑 ':''}${esc(t)}</div><div class="huge">${S.pts[i]}</div>
  <div class="row c"><button class="btn" data-i="${i}" data-v="-1" type="button">−1</button><button class="btn pri" data-i="${i}" data-v="1" type="button">+1</button><button class="btn" data-i="${i}" data-v="5" type="button">+5</button></div></div>`).join('')}</div>
  <div class="row"><label class="row">모둠 수 <input class="inp" id="n" type="number" min="2" max="10" value="${S.teams.length}" style="width:5rem"></label><button class="btn" id="nm" type="button">✏️ 모둠 이름</button><button class="btn" id="rs" type="button">🔄 점수 0으로</button></div>`;
  $$('[data-v]',b).forEach(x=>x.onclick=()=>{S.pts[x.dataset.i]=Math.max(0,S.pts[x.dataset.i]+(+x.dataset.v));if(+x.dataset.v>0)beep([[880+S.pts[x.dataset.i]*10,.12]],.12);save();draw()});
  $('#n',b).onchange=e=>{const k=Math.max(2,Math.min(10,+e.target.value));while(S.teams.length<k){S.teams.push((S.teams.length+1)+'모둠');S.pts.push(0)}S.teams.length=k;S.pts.length=k;save();draw()};
  $('#nm',b).onclick=()=>editText('모둠 이름 (한 줄에 하나)',S.teams.join('\n'),v=>{lines(v).slice(0,S.teams.length).forEach((x,i)=>S.teams[i]=x)});
  $('#rs',b).onclick=()=>{if(confirm('점수를 모두 0으로 할까요?')){S.pts=S.pts.map(()=>0);save();draw()}}};draw();return draw});
app('vote','tool','🗳️','투표 · 의견 모으기',b=>{
 const V=DB.vote;let lock=false;const draw=()=>{const tot=V.cnt.reduce((a,c)=>a+c,0),mx=Math.max(1,...V.cnt);
  b.innerHTML=`<div class="big">${esc(V.q)}</div><div class="cols">${V.opts.map((o,i)=>`<button class="btn big" data-i="${i}" type="button" style="min-height:5rem">${esc(o)}</button>`).join('')}</div>
  <div class="center" style="flex:0"><div class="mid" id="ok">한 사람씩 하나를 눌러요 · 지금까지 ${tot}명</div></div>
  ${V.show?`<div class="card bars">${V.opts.map((o,i)=>`<div class="b"><span class="disp">${esc(o)}</span><div class="track"><div class="fillb" style="width:${V.cnt[i]/mx*100}%"></div></div><b>${V.cnt[i]}</b></div>`).join('')}</div>`:''}
  <div class="row"><button class="btn" id="sh" type="button">${V.show?'🙈 결과 숨기기':'📊 결과 보기'}</button><button class="btn t-only" id="e" type="button">✏️ 질문 바꾸기</button><button class="btn t-only" id="rs" type="button">🔄 처음부터</button></div>`;
  $$('[data-i]',b).forEach(x=>x.onclick=()=>{if(lock)return;V.cnt[x.dataset.i]++;save();lock=true;beep([[988,.12]],.12);const ok=$('#ok',b);ok.textContent='✅ 투표했어요! 다음 친구 차례예요';ok.classList.add('pulse');setTimeout(()=>{lock=false;draw()},1200)});
  $('#sh',b).onclick=()=>{V.show=!V.show;save();draw()};
  $('#e',b).onclick=()=>editText('질문과 보기',V.q+'\n'+V.opts.join('\n'),v=>{const l=lines(v);if(l.length>=3){V.q=l[0];V.opts=l.slice(1,9);V.cnt=V.opts.map(()=>0);V.show=false}},'첫 줄은 질문, 다음 줄부터 보기(2~8개)');
  $('#rs',b).onclick=()=>{V.cnt=V.opts.map(()=>0);V.show=false;save();draw()}};draw()});
app('dice','tool','🎲','주사위 · 룰렛 · 동전',b=>{
 let mode='d',n=1,ang=0,raf=0;const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
 const pips=v=>Array.from({length:9},(_,i)=>`<i class="${PIP[v].includes(i)?'d':''}"></i>`).join('');
 const ROT={1:[0,0],2:[-90,0],3:[0,-90],4:[0,90],5:[90,0],6:[0,180]};let spin=0,tmo=0,bg=null;
 /* 주사위·동전 판 배경 한 장(판 바탕 + 로고). 이 배경이 없으면 물건 크기(--hjk)가 0 — _build/mark3d/flat.src.js */
 const kk=p=>p&&p.style.setProperty('--hjk',bg?bg.k():0),stage=el=>{const p=document.createElement('div');p.className='dstage';el.before(p);p.append(el);bg=HJFLAT.back(p,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.55,0,w/2,h*.55,Math.max(w,h)*.6);g.addColorStop(0,'rgba(120,140,170,.13)');g.addColorStop(1,'rgba(120,140,170,.05)');x.fillStyle=g;x.beginPath();if(x.roundRect)x.roundRect(0,0,w,h,20);else x.rect(0,0,w,h);x.fill()},'br',(w,h)=>Math.max(26,Math.min(48,Math.min(w,h)*.13)));kk(p)};
 const die=v=>{const [x,y]=ROT[v];return `<div class="d3" data-v="${v}"><div class="d3c" style="transform:rotateX(${x}deg) rotateY(${y}deg)">${[1,2,3,4,5,6].map(k=>`<i class="d3k f${k}"></i>`).join('')}${[1,2,3,4,5,6].map(k=>`<div class="d3f f${k}">${pips(k)}</div>`).join('')}</div></div>`};
 const draw=()=>{cancelAnimationFrame(raf);b.innerHTML=`<div class="tabs">${[['d','🎲 주사위'],['r','🎡 룰렛'],['c','🪙 동전']].map(([k,t])=>`<button class="btn ${mode===k?'on':''}" data-m="${k}" type="button">${t}</button>`).join('')}</div><div class="center" id="st"></div>`;
  $$('[data-m]',b).forEach(x=>x.onclick=()=>{mode=x.dataset.m;draw()});const st=$('#st',b);
  if(mode==='d'){clearTimeout(tmo);st.innerHTML=`<div class="row c d3row" id="ds">${Array.from({length:n},()=>die(1+rnd(6))).join('')}</div><div class="big" id="sm"></div>
   <div class="row c"><button class="btn big pri" id="go" type="button">🎲 굴리기</button>${[1,2,3].map(k=>`<button class="btn ${n===k?'on':''}" data-n="${k}" type="button">${k}개</button>`).join('')}</div>`;
   stage($('#ds',st));$$('[data-n]',st).forEach(x=>x.onclick=()=>{n=+x.dataset.n;draw()});
   $('#go',st).onclick=()=>{const v=Array.from({length:n},()=>1+rnd(6));spin++;clearTimeout(tmo);kk($('.dstage',st));$('#sm',st).textContent='';
    $$('.d3',st).forEach((d,i)=>{const [x,y]=ROT[v[i]],c=$('.d3c',d);d.dataset.v=v[i];d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop');
     c.style.transform=`rotateX(${x+360*(spin*2+rnd(2))}deg) rotateY(${y+360*(spin*2+rnd(2))}deg) rotateZ(${360*(spin%2)}deg)`});
    beep([[300,.05],[0,.05],[400,.05],[0,.05],[600,.1]],.12);
    tmo=setTimeout(()=>{if(!st.isConnected)return;$('#sm',st).textContent=n>1?'합: '+v.reduce((a,c)=>a+c,0):v[0]+'!'},1150)}}
  else if(mode==='c'){clearTimeout(tmo);st.innerHTML=`<div class="c3" id="cn"><div class="c3c">${[-3,-2,-1,0,1,2,3].map(z=>`<i class="c3e" style="--z:${z}"></i>`).join('')}<div class="c3f">앞</div><div class="c3f bk">뒤</div></div></div><div class="big" id="cr"></div><button class="btn big pri" id="go" type="button">🪙 던지기</button>`;
   stage($('#cn',st));$('#go',st).onclick=()=>{const c=$('#cn',st),v=rnd(2);kk($('.dstage',st));spin++;clearTimeout(tmo);$('#cr',st).textContent='';c.classList.remove('toss');void c.offsetWidth;c.classList.add('toss');
    $('.c3c',c).style.transform=`rotateX(${360*(spin*5)+(v?0:180)}deg)`;beep([[700,.04],[0,.06],[900,.04]],.1);
    tmo=setTimeout(()=>{if(!st.isConnected)return;$('#cr',st).textContent=v?'앞면이 나왔어요!':'뒷면이 나왔어요!';beep([[520,.08]],.1)},1300)}}
  else{const items=lines(DB.roulette);st.innerHTML=`<div class="rl"><canvas id="wh" width="900" height="900"></canvas><div class="rl-pin" id="pin"></div><button class="rl-hub" id="hub" type="button">GO</button></div>
   <div class="rl-res" id="rr"></div><div class="row c"><button class="btn big pri" id="go" type="button">🎡 돌리기</button><button class="btn" id="e" type="button">✏️ 칸 바꾸기</button></div>`;
   const cv=$('#wh',st),x=cv.getContext('2d'),k=Math.max(1,items.length),W=2*Math.PI/k,C=450,R=400,NB=24;let busy=0,lit=0;
   const fs=k<=6?44:k<=8?40:k<=10?34:k<=12?30:26;
   const paint=(hi=-1)=>{x.clearRect(0,0,900,900);if(!HJFLAT.draw(x,812,812,84,()=>st.isConnected&&!busy&&paint(hi)))return;
    x.beginPath();x.arc(C,C,446,0,7);const rim=x.createLinearGradient(0,0,0,900);rim.addColorStop(0,'#4a5160');rim.addColorStop(1,'#22262e');x.fillStyle=rim;x.fill();
    for(let i=0;i<k;i++){const a0=ang+i*W-Math.PI/2,a1=a0+W,dim=hi>=0&&hi!==i;x.beginPath();x.moveTo(C,C);x.arc(C,C,R,a0,a1);x.closePath();
     const g=x.createRadialGradient(C,C,40,C,C,R);g.addColorStop(0,'#fff');g.addColorStop(.25,PAL7[i%7]);g.addColorStop(1,PAL7[i%7]);if(dim){x.fillStyle='#f1f3f5';x.fill()}x.fillStyle=g;x.globalAlpha=dim?.3:1;x.fill();
     if(k%2===0&&i%2){x.fillStyle='rgba(0,0,0,.08)';x.fill()}x.globalAlpha=1;x.strokeStyle='#fff';x.lineWidth=3;x.stroke();
     const m=(a0+a1)/2,left=Math.cos(m)<0,t=(items[i]||'').slice(0,10);x.save();x.translate(C,C);x.rotate(left?m+Math.PI:m);
     let f=fs;x.font=`bold ${f}px Jua, sans-serif`;while(f>18&&x.measureText(t).width>R-110){f-=2;x.font=`bold ${f}px Jua, sans-serif`}
     x.textAlign=left?'left':'right';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle=dim?'rgba(0,0,0,0)':'rgba(0,0,0,.25)';x.fillStyle=dim?'rgba(60,64,72,.55)':'#fff';
     const px=left?-(R-30):R-30;x.strokeText(t,px,0);x.fillText(t,px,0);x.restore()}
    if(hi>=0){const a0=ang+hi*W-Math.PI/2;x.beginPath();x.moveTo(C,C);x.arc(C,C,R,a0,a0+W);x.closePath();x.strokeStyle='#ffd43b';x.lineWidth=10;x.stroke()}
    for(let j=0;j<NB;j++){const p=j*2*Math.PI/NB,on=busy?(j+lit)%2===0:hi>=0?(j+lit)%2===0:true;x.beginPath();x.arc(C+423*Math.cos(p),C+423*Math.sin(p),10,0,7);
     x.fillStyle=on?'#ffe066':'#6b5a1e';x.shadowColor=on?'#ffd43b':'transparent';x.shadowBlur=on?18:0;x.fill();x.shadowBlur=0}};
   paint();
   $('#e',st).onclick=()=>editText('룰렛 칸 (한 줄에 하나, 2~16개)',DB.roulette,v=>{DB.roulette=lines(v).slice(0,16).join('\n')});
   const go=()=>{if(busy||k<2)return;busy=1;const t0=performance.now(),dur=4800,start=ang,spin=10*Math.PI+Math.random()*2*Math.PI,rr=$('#rr',st);rr.classList.remove('pop');rr.textContent='';
    const pin=$('#pin',st);let last=Math.floor(ang/W),lb=0;
    const step=t=>{if(!st.isConnected)return;const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);ang=start+spin*e;if(t-lb>90){lb=t;lit++}paint();
     const s=Math.floor(ang/W);if(s!==last){last=s;pin.classList.remove('tick');void pin.offsetWidth;pin.classList.add('tick');beep([[1100,.012]],.04)}
     if(p<1)raf=requestAnimationFrame(step);else{busy=0;const a=((-ang)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),i=Math.floor(a/W)%k;paint(i);rr.textContent='🎉 '+items[i];void rr.offsetWidth;rr.classList.add('pop');beep();
      let n2=0;const blink=()=>{if(!st.isConnected||busy||n2++>9)return;lit++;paint(i);setTimeout(blink,220)};setTimeout(blink,220)}};raf=requestAnimationFrame(step)};
   $('#go',st).onclick=go;$('#hub',st).onclick=go}};
 draw();return ()=>cancelAnimationFrame(raf)});
app('curtain','tool','🙈','화면 가리개',b=>{
 const draw=()=>{const L=lines(DB.curtain);b.innerHTML=`<div class="row"><button class="btn" id="all" type="button">👀 모두 열기</button><button class="btn" id="hide" type="button">🙈 모두 가리기</button><button class="btn" id="e" type="button">✏️ 내용 적기</button><button class="btn pri" id="bk" type="button">⬛ 화면 끄기 (선생님 보기)</button></div>
  <div class="list" style="gap:.6rem">${L.map(l=>`<button class="cover hid" type="button">${esc(l)}</button>`).join('')||'<div class="small">가릴 내용을 적어 주세요</div>'}</div>`;
  $$('.cover',b).forEach(c=>c.onclick=()=>c.classList.toggle('hid'));$('#all',b).onclick=()=>$$('.cover',b).forEach(c=>c.classList.remove('hid'));$('#hide',b).onclick=()=>$$('.cover',b).forEach(c=>c.classList.add('hid'));
  $('#e',b).onclick=()=>editText('가릴 내용 (한 줄에 하나)',DB.curtain,v=>DB.curtain=v);$('#bk',b).onclick=()=>blackout()};draw();return draw});
app('qr','tool','🔳','QR 코드',b=>{
 b.innerHTML=`<div class="row"><input class="inp" id="u" style="flex:1" value="${esc(DB.qrLast||location.href.split('#')[0])}" placeholder="주소나 글을 적어요"><button class="btn pri" id="go" type="button">만들기</button></div><div class="center" id="q"></div>`;
 const mk=()=>{const v=$('#u',b).value.trim();if(!v)return;DB.qrLast=v;save();try{qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const q=qrcode(0,'M');q.addData(v);q.make();
  $('#q',b).innerHTML=`<div style="background:#fff;padding:14px;border-radius:16px;width:min(70vmin,520px)">${q.createSvgTag({scalable:true,margin:2})}</div><div class="small" style="max-width:40rem;overflow-wrap:anywhere">${esc(v)}</div>`}catch(e){$('#q',b).textContent='너무 길어서 만들 수 없어요'}};
 $('#go',b).onclick=mk;$('#u',b).onkeydown=e=>{if(e.key==='Enter')mk()};mk()});

/* --- 학습 연결 --- */
const ROOMS=[['📖','3학년 국어방','../grade3/korean/index.html','국어','#E07A6E'],['🔢','3학년 수학방','../grade3/math/index.html','수학','#E39A4E'],['🗺️','3학년 사회방','../grade3/social/index.html','사회','#5E95CB'],['🔬','3학년 과학방','../grade3/science/index.html','과학','#4FA987'],['🚀','3학년 전체','../grade3/index.html','',"#9A7BD0"],['🏫','수업자료실 첫 화면','../index.html','',"#8C7B6E"]];
app('links','learn','📚','수업자료실 바로가기',b=>{
 const ni=nowInfo(),s=ni.p?subj(ni.p):(ni.next?subj(ni.next.p):'');const hit=ROOMS.find(r=>r[3]&&s.includes(r[3]));
 const cus=lines(DB.links).map(l=>{const i=l.indexOf('|');return i>0?[l.slice(0,i).trim(),l.slice(i+1).trim()]:null}).filter(x=>x&&/^https?:\/\//.test(x[1]));
 b.innerHTML=`${hit?`<a class="card mix" href="${hit[2]}" style="--acc:${hit[4]};text-decoration:none;color:inherit;background:var(--soft-acc)"><div class="mid">${ni.p?'지금':'다음'} 시간은 ${esc(s)}! 👉 ${hit[0]} ${hit[1]} 열기</div></a>`:''}
 <div class="cols">${ROOMS.map(r=>`<a class="card mix" href="${r[2]}" style="--acc:${r[4]};text-decoration:none;color:inherit;display:flex;gap:.8rem;align-items:center"><span style="font-size:2.4rem">${r[0]}</span><span class="mid">${r[1]}</span></a>`).join('')}</div>
 <h3 style="margin:.4rem 0 0">⭐ 선생님이 모은 링크</h3><div class="cols">${cus.map(c=>`<a class="card" href="${esc(c[1])}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><div class="mid">🔗 ${esc(c[0])}</div><div class="small" style="overflow-wrap:anywhere">${esc(c[1])}</div></a>`).join('')||'<div class="small">아직 없어요</div>'}</div>
 <div class="row t-only"><button class="btn" id="e" type="button">✏️ 링크 고치기</button></div>`;
 $('#e',b).onclick=()=>editText('링크 (한 줄에 하나)',DB.links,v=>DB.links=v,'<b>이름 | https://주소</b> 처럼 적어요')});
app('goal','learn','🎯','오늘의 학습 문제',b=>{
 if(DB.goals.d!==ymd())DB.goals={d:ymd(),p:{}};
 const draw=()=>{const ni=nowInfo(),p=ni.p||(ni.next&&ni.next.p)||1,mx=Math.max(5,...bells().map(x=>x.p));
  b.innerHTML=`<div class="center"><div class="mid" style="color:var(--soft)">${p}교시 ${esc(subj(p))}</div><div class="big" style="font-size:clamp(2rem,7vmin,4.4rem);white-space:pre-wrap">${esc(DB.goals.p[p]||'')||'학습 문제가 아직 없어요'}</div></div>
  <div class="card"><table class="t">${Array.from({length:mx},(_,i)=>i+1).map(k=>`<tr><th style="width:6rem">${k}교시 ${esc(subj(k))}</th><td>${esc(DB.goals.p[k]||'')}</td></tr>`).join('')}</table></div>
  <div class="row t-only"><button class="btn" id="e" type="button">✏️ 오늘 학습 문제 적기</button></div>`;
  $('#e',b).onclick=()=>editText('오늘 학습 문제 (교시마다 한 줄)',Array.from({length:mx},(_,i)=>`${i+1}: ${DB.goals.p[i+1]||''}`).join('\n'),v=>{lines(v).forEach(l=>{const m=/^(\d+)\s*[:.)]\s*(.*)$/.exec(l);if(m)DB.goals.p[m[1]]=m[2]})},'예) 2: 원의 중심과 반지름을 알아봅시다',7)};draw()});
app('drill','learn','🧮','기초 연습',b=>{
 let mode='g',dan=0,q=null,qi=0,score=0,inp='',kind='add';
 const mkQ=()=>{if(mode==='g'){const d=dan||2+rnd(8),k=1+rnd(9);return {t:`${d} × ${k}`,a:d*k}}
  if(kind==='add'){const x=100+rnd(900),y=100+rnd(900);return {t:`${x} + ${y}`,a:x+y}}if(kind==='sub'){let x=100+rnd(900),y=100+rnd(900);if(x<y)[x,y]=[y,x];return {t:`${x} − ${y}`,a:x-y}}
  if(kind==='mul'){const x=10+rnd(90),y=2+rnd(8);return {t:`${x} × ${y}`,a:x*y}}const y=2+rnd(8),a=1+rnd(9);return {t:`${y*a} ÷ ${y}`,a}};
 const draw=()=>{b.innerHTML=`<div class="tabs">${[['g','✖️ 구구단'],['c','➕ 셈 연습'],['p','🖨️ 연산 활동지'],['w','✏️ 받아쓰기']].map(([k,t])=>`<button class="btn ${mode===k?'on':''}" data-m="${k}" type="button">${t}</button>`).join('')}</div><div id="st" class="center"></div>`;
  $$('[data-m]',b).forEach(x=>x.onclick=()=>{mode=x.dataset.m;q=null;draw()});const st=$('#st',b);
  if(mode==='p'){const K=[['add','덧셈','세 자리 수 + 세 자리 수'],['sub','뺄셈','세 자리 수 − 세 자리 수'],['mul','곱셈','두·세 자리 × 한 자리, 두 자리 × 두 자리'],['div','나눗셈','두·세 자리 ÷ 한 자리 (나머지 포함)'],['frac','분수','분모가 같은 분수의 덧셈·뺄셈'],['mix','섞어서','다섯 가지를 골고루']];
   const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
   const gen=k=>{if(k==='mix')k=['add','sub','mul','div','frac'][rnd(5)];
    if(k==='add'){const x=100+rnd(900),y=100+rnd(900);return {q:`${x} + ${y} =`,a:''+(x+y)}}
    if(k==='sub'){let x=100+rnd(900),y=100+rnd(900);if(x===y)y--;if(x<y)[x,y]=[y,x];return {q:`${x} − ${y} =`,a:''+(x-y)}}
    if(k==='mul'){const t=rnd(3);if(t===0){const x=10+rnd(90),y=2+rnd(8);return {q:`${x} × ${y} =`,a:''+x*y}}if(t===1){const x=100+rnd(900),y=2+rnd(8);return {q:`${x} × ${y} =`,a:''+x*y}}const x=10+rnd(90),y=10+rnd(90);return {q:`${x} × ${y} =`,a:''+x*y}}
    if(k==='div'){const y=2+rnd(8);if(rnd(2)){const a=rnd(2)?10+rnd(90):3+rnd(20);return {q:`${y*a} ÷ ${y} =`,a:''+a}}const a=2+rnd(30),r=1+rnd(y-1);return {q:`${y*a+r} ÷ ${y} =`,a:`${a} … ${r}`}}
    const d=3+rnd(10);if(rnd(2)){const x=1+rnd(d-1),y=1+rnd(d-1);return {q:`${fr(x,d)} + ${fr(y,d)} =`,a:fr(x+y,d)}}let x=1+rnd(d-1),y=1+rnd(d-1);if(x===y)x=Math.min(d-1,x+1),y=Math.max(1,y-1);if(x<y)[x,y]=[y,x];if(x===y)return {q:`${fr(x,d)} − ${fr(1,d)} =`,a:fr(x-1,d)};return {q:`${fr(x,d)} − ${fr(y,d)} =`,a:fr(x-y,d)}};
   const kd=b._pk||'add';if(!b._ps||b._pkk!==kd){b._ps=Array.from({length:20},()=>gen(kd));b._pkk=kd}const P=b._ps,show=!!b._pa,KN=K.find(x=>x[0]===kd);
   st.innerHTML=`<div class="row c">${K.map(([k,t])=>`<button class="btn ${kd===k?'on':''}" data-pk="${k}" type="button">${t}</button>`).join('')}</div><div class="small">${KN[2]} · 20문제 · 새 문제를 누를 때마다 다른 문제가 나와요.</div>
    <div class="dsp ${show?'show':''}">${P.map((x,i)=>`<div><small>${i+1}.</small>${x.q} ${show?`<i>${x.a}</i>`:''}</div>`).join('')}</div>
    <div class="row c"><button class="btn big" id="pn" type="button">🔄 새 문제</button><button class="btn big" id="pa" type="button">${show?'🙈 답 숨기기':'👀 답 보기'}</button><button class="btn big pri" id="pp" type="button">🖨️ 인쇄 (뒤에 답지)</button></div>`;
   $$('[data-pk]',st).forEach(x=>x.onclick=()=>{b._pk=x.dataset.pk;b._ps=null;draw()});$('#pn',st).onclick=()=>{b._ps=null;draw()};$('#pa',st).onclick=()=>{b._pa=!b._pa;draw()};
   $('#pp',st).onclick=()=>{let w=document.getElementById('dws');if(!w){w=document.createElement('div');w.id='dws';document.body.appendChild(w)}const d=new Date(),dt=`${d.getMonth()+1}월 ${d.getDate()}일`;
    const head=(t)=>`<h2>${t}<small>우리 반 교실 · 기초 연습</small></h2>`;
    w.innerHTML=`<div class="pg">${head('연산 활동지 · '+KN[1])}<div class="nm"><span>(&nbsp;&nbsp;&nbsp;&nbsp;)학년 (&nbsp;&nbsp;&nbsp;&nbsp;)반 (&nbsp;&nbsp;&nbsp;&nbsp;)번 이름: (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span><span>${dt} · 맞힌 개수 (&nbsp;&nbsp;&nbsp;&nbsp;) / 20</span></div><ol>${P.map((x,i)=>`<li><span class="n">${i+1}.</span>${x.q}<span class="bx"></span></li>`).join('')}</ol><div class="ft">초등교사 홍지희 · hongjihee1005.github.io/hong_teacher</div></div>
     <div class="pg ans">${head('답지 · '+KN[1])}<div class="nm"><span>${KN[2]}</span><span>${dt}</span></div><ol>${P.map((x,i)=>`<li><span class="n">${i+1}.</span>${x.q} <b>${x.a}</b></li>`).join('')}</ol></div>`;
    document.body.classList.add('hj-dprint');setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove('hj-dprint'),400)},60)};return}
  if(mode==='w'){const L=lines(DB.dictation);st.innerHTML=`<div class="list" style="width:min(900px,100%)">${L.map((l,i)=>`<li><button class="btn" data-s="${i}" type="button">🔈 ${i+1}번 듣기</button><span class="grow mid cover hid" style="border:0;padding:.2rem .5rem;min-height:2.6rem;font-size:1.3rem">${esc(l.replace(/^\d+[.)]\s*/,''))}</span></li>`).join('')}</div>
   <div class="row c"><label class="row">빠르기 <input type="range" id="rt" min="0.5" max="1.2" step="0.05" value="${DB.rate||.8}"></label><button class="btn t-only" id="e" type="button">✏️ 받아쓰기 문장</button></div><div class="small">문장을 누르면 정답이 보여요.</div>`;
   $$('[data-s]',st).forEach(x=>x.onclick=()=>say(L[x.dataset.s].replace(/^\d+[.)]\s*/,''),DB.rate||.8));$$('.cover',st).forEach(c=>c.onclick=()=>c.classList.toggle('hid'));
   $('#rt',st).onchange=e=>{DB.rate=+e.target.value;save()};$('#e',st).onclick=()=>editText('받아쓰기 문장 (한 줄에 하나)',DB.dictation,v=>DB.dictation=v);return}
  if(!q){st.innerHTML=mode==='g'?`<div class="mid">몇 단을 연습할까요?</div><div class="row c">${[2,3,4,5,6,7,8,9].map(d=>`<button class="btn big" data-d="${d}" type="button">${d}단</button>`).join('')}<button class="btn big pri" data-d="0" type="button">🔀 섞어서</button></div>`
   :`<div class="mid">무엇을 연습할까요? (10문제)</div><div class="row c">${[['add','세 자리 덧셈'],['sub','세 자리 뺄셈'],['mul','두 자리 × 한 자리'],['div','나눗셈 (구구단 범위)']].map(([k,t])=>`<button class="btn big" data-k="${k}" type="button">${t}</button>`).join('')}</div>`;
   $$('[data-d]',st).forEach(x=>x.onclick=()=>{dan=+x.dataset.d;qi=0;score=0;q=mkQ();inp='';draw()});$$('[data-k]',st).forEach(x=>x.onclick=()=>{kind=x.dataset.k;qi=0;score=0;q=mkQ();inp='';draw()});return}
  if(qi>=10){st.innerHTML=`<div class="huge">${score>=9?'🏆':score>=6?'😊':'💪'}</div><div class="big">10문제 중 ${score}개 맞았어요!</div><button class="btn big pri" id="ag" type="button">다시 하기</button>`;$('#ag',st).onclick=()=>{q=null;draw()};if(score>=9)confetti(40);return}
  st.innerHTML=`<div class="mid">${qi+1} / 10 · 맞힌 개수 ${score}</div><div class="huge" style="font-size:clamp(3rem,11vmin,7rem)">${q.t} = </div><div class="ans" id="an">${inp||'&nbsp;'}</div><div class="mid" id="fb"></div>
   <div class="keypad">${[7,8,9,4,5,6,1,2,3].map(k=>`<button data-k="${k}" type="button">${k}</button>`).join('')}<button data-k="del" type="button">⌫</button><button data-k="0" type="button">0</button><button data-k="ok" type="button" style="background:#4FA987;color:#fff">확인</button></div>`;
  const chk=()=>{if(!inp)return;const ok=+inp===q.a;$('#fb',st).textContent=ok?'⭕ 정답!':`❌ 정답은 ${q.a}`;beep(ok?[[1046,.1],[1318,.18]]:[[220,.25]],.15);if(ok)score++;qi++;setTimeout(()=>{q=mkQ();inp='';draw()},ok?700:1600)};
  $$('.keypad button',st).forEach(x=>x.onclick=()=>{const k=x.dataset.k;if(k==='del')inp=inp.slice(0,-1);else if(k==='ok'){chk();return}else if(inp.length<5)inp+=k;$('#an',st).innerHTML=inp||'&nbsp;'});
  b.onkeydown=e=>{if(/^\d$/.test(e.key)&&inp.length<5){inp+=e.key;$('#an',st).textContent=inp}else if(e.key==='Backspace'){inp=inp.slice(0,-1);$('#an',st).innerHTML=inp||'&nbsp;'}else if(e.key==='Enter')chk()};b.tabIndex=-1;b.focus()};draw()});
app('reading','learn','📖','독서 기록',b=>{
 const draw=()=>{const tot=Object.values(DB.books).reduce((a,c)=>a+c,0),g=DB.bookGoal||300;
  b.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><span class="mid">📚 우리 반 책탑 ${tot}권 / 목표 ${g}권</span><span class="mid">${Math.min(100,Math.round(tot/g*100))}%</span></div>
  <div style="height:1.8rem;background:var(--bg2);border-radius:999px;overflow:hidden;margin-top:.4rem"><div style="height:100%;width:${Math.min(100,tot/g*100)}%;background:linear-gradient(90deg,#5E95CB,#9A7BD0)"></div></div></div>
  <div class="small">책을 한 권 다 읽으면 내 번호를 눌러요. (+1권)</div>
  <div class="numgrid">${Array.from({length:N()},(_,i)=>i+1).map(n=>`<button class="num" data-n="${n}" type="button">${esc(label(n))}<small>📕 ${DB.books[n]||0}권</small></button>`).join('')}</div>
  <div class="row t-only"><button class="btn" id="m" type="button">➖ 잘못 누른 것 빼기</button><button class="btn" id="g" type="button">🎯 목표 권수</button><button class="btn" id="rs" type="button">🔄 모두 0으로</button></div>`;
  $$('.num',b).forEach(x=>x.onclick=()=>{const n=x.dataset.n;DB.books[n]=(DB.books[n]||0)+1;save();beep([[784,.1],[1046,.15]],.12);toast(`${label(+n)} 📕 ${DB.books[n]}권 째! 멋져요`);draw();if(tot+1===g)confetti()});
  $('#m',b).onclick=()=>askText('몇 번의 기록을 1권 뺄까요?',v=>{const n=parseInt(v);if(DB.books[n]>0){DB.books[n]--;save();draw()}});
  $('#g',b).onclick=()=>askText('우리 반 목표 권수',v=>{if(+v>0){DB.bookGoal=+v;save();draw()}},{type:'number',val:g});
  $('#rs',b).onclick=()=>{if(confirm('독서 기록을 모두 지울까요?')){DB.books={};save();draw()}}};draw()});
app('homework','learn','📝','알림장 · 숙제',b=>{
 const draw=()=>{const L=DB.hw.slice().sort((a,c)=>a.d<c.d?1:-1).slice(0,7);
  b.innerHTML=L.length?L.map((h,i)=>`<div class="card" ${i===0?'style="border-color:#5E95CB;border-width:3px"':''}><div class="mid">${h.d===ymd()?'📌 오늘 ':''}${h.d.slice(5).replace('-','월 ')}일 (${DAYS[new Date(h.d+'T00:00').getDay()]})</div>
  <ol style="font-size:1.25rem;margin:.3rem 0">${lines(h.t).map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`).join(''):`<div class="center">${pic('homework')}<div class="big">알림장이 아직 없어요</div></div>`;
  b.innerHTML+=`<div class="row t-only"><button class="btn pri" id="e" type="button">✏️ 오늘 알림장 쓰기</button></div>`;
  $('#e',b).onclick=()=>{const h=DB.hw.find(x=>x.d===ymd());editText(`${ymd()} 알림장 (한 줄에 하나)`,h?h.t:'',v=>{DB.hw=DB.hw.filter(x=>x.d!==ymd());if(v.trim())DB.hw.push({d:ymd(),t:v});DB.hw=DB.hw.sort((a,c)=>a.d<c.d?1:-1).slice(0,40)})}};draw();return draw});

/* --- 학급 생활 --- */
function rotate(list,shift){const P=Array.from({length:N()},(_,i)=>i+1);const k=((shift%P.length)+P.length)%P.length;return P.slice(k).concat(P.slice(0,k))}
app('roles','life','🧹','1인 1역',b=>{
 const draw=()=>{const R=lines(DB.roles.list),sh=DB.roles.shift+weekNo(),P=rotate(null,sh);
  b.innerHTML=`<div class="row" style="justify-content:space-between"><div class="mid">이번 주 우리 반 역할 · 매주 월요일 한 칸씩 자동으로 바뀌어요</div><input class="inp" id="f" placeholder="번호로 찾기" style="width:10rem" inputmode="numeric"></div>
  <div class="cols" style="grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))">${P.map((n,i)=>`<div class="card" data-n="${n}" style="display:flex;gap:.8rem;align-items:center;padding:.6rem .9rem"><span class="disp" style="font-size:1.4rem;min-width:3.2rem">${esc(label(n))}</span><span style="font-size:1.1rem">${esc(R[i%Math.max(1,R.length)]||'쉬어요')}</span></div>`).join('')}</div>
  <div class="row t-only"><button class="btn" id="nx" type="button">⏭ 한 칸 돌리기</button><button class="btn" id="pv" type="button">⏮ 되돌리기</button><button class="btn" id="e" type="button">✏️ 역할 목록</button></div>`;
  $('#f',b).oninput=e=>{const v=e.target.value.trim();$$('[data-n]',b).forEach(c=>c.style.outline=v&&c.dataset.n===v?'4px solid #E39A4E':'')};
  $('#nx',b).onclick=()=>{DB.roles.shift++;save();draw()};$('#pv',b).onclick=()=>{DB.roles.shift--;save();draw()};
  $('#e',b).onclick=()=>editText('역할 목록 (한 줄에 하나)',DB.roles.list,v=>DB.roles.list=v,`학생 수(${N()}명)보다 역할이 적으면 앞에서부터 다시 나눠요.`,12)};draw()});
app('rules','life','🤝','우리 반 약속',b=>{
 let t='r';const draw=()=>{const L=lines(t==='r'?DB.rules:DB.crules);b.innerHTML=`<div class="tabs"><button class="btn ${t==='r'?'on':''}" data-t="r" type="button">🤝 우리 반 약속</button><button class="btn ${t==='c'?'on':''}" data-t="c" type="button">💻 크롬북·태블릿 약속</button></div>
  <div class="center"><ol class="list" style="width:min(1000px,100%)">${L.map((l,i)=>`<li style="font-family:var(--display);font-size:clamp(1.4rem,4.4vmin,2.4rem)"><span class="step"><span class="no">${i+1}</span></span><span class="grow">${esc(l)}</span></li>`).join('')}</ol></div>
  <div class="row t-only"><button class="btn" id="e" type="button">✏️ 약속 고치기</button></div>`;
  $$('[data-t]',b).forEach(x=>x.onclick=()=>{t=x.dataset.t;draw()});$('#e',b).onclick=()=>editText('약속 (한 줄에 하나)',t==='r'?DB.rules:DB.crules,v=>{if(t==='r')DB.rules=v;else DB.crules=v})};draw();return draw});
app('thermo','life','🌡️','학급 목표 온도계',b=>{
 const H=DB.thermo;const draw=()=>{const p=Math.min(100,H.n/H.goal*100);b.innerHTML=`<div class="therm"><div class="tube"><div class="lvl" style="height:${p}%"></div></div>
  <div style="text-align:center"><div class="mid">칭찬 온도</div><div class="huge">${H.n}<span style="font-size:.4em">/${H.goal}</span></div><div class="mid">🎁 ${esc(H.reward)}</div>
  ${p>=100?'<div class="big pulse">🎉 목표 달성!</div>':`<div class="mid">${H.goal-H.n}개 더 모으면 돼요!</div>`}
  <div class="row c t-only" style="margin-top:1rem"><button class="btn" data-v="-1" type="button">−1</button><button class="btn big pri" data-v="1" type="button">+1 칭찬</button><button class="btn" data-v="3" type="button">+3</button></div>
  <div class="row c t-only"><button class="btn sm" id="e" type="button">✏️ 목표·보상</button><button class="btn sm" id="rs" type="button">🔄 처음부터</button></div></div></div>
  <div class="note s-only">칭찬 온도는 선생님 모드에서 올릴 수 있어요.</div>`;
  $$('[data-v]',b).forEach(x=>x.onclick=()=>{const was=H.n>=H.goal;H.n=Math.max(0,H.n+(+x.dataset.v));save();beep([[660+H.n*8,.12]],.12);draw();if(!was&&H.n>=H.goal){confetti(120);beep()}});
  $('#e',b).onclick=()=>editText('목표 개수와 보상',H.goal+'\n'+H.reward,v=>{const l=lines(v);if(+l[0]>0)H.goal=+l[0];if(l[1])H.reward=l[1]},'첫 줄은 목표 개수, 둘째 줄은 보상',3);
  $('#rs',b).onclick=()=>{if(confirm('온도를 0으로 할까요?')){H.n=0;save();draw()}}};draw();return draw});
app('seats','life','🪑','자리 배치표',b=>{
 const S=DB.seats;let sel=-1;const fix=()=>{const k=S.rows*S.cols;if(S.order.length!==k||!S.order.some(Boolean)){const P=Array.from({length:N()},(_,i)=>i+1);S.order=Array.from({length:k},(_,i)=>P[i]||0)}};
 const draw=()=>{fix();const tv=S.view==='t',idx=[...S.order.keys()];if(tv)idx.reverse();
  b.innerHTML=`${tv?'':'<div class="boardlbl">칠판</div>'}<div class="seats" style="grid-template-columns:repeat(${S.cols},minmax(0,1fr))">${idx.map(i=>`<button class="seat ${S.order[i]?'':'empty'} ${sel===i?'sel':''}" data-i="${i}" type="button">${S.order[i]?esc(label(S.order[i])):'빈자리'}</button>`).join('')}</div>${tv?'<div class="boardlbl">칠판 (선생님 자리에서 본 모습)</div>':''}
  <div class="row"><button class="btn" id="v" type="button">🔄 ${tv?'학생':'선생님'} 쪽에서 보기</button><span class="t-only row"><button class="btn" id="sh" type="button">🔀 자리 섞기</button><label class="row">줄 <input class="inp" id="r" type="number" min="1" max="10" value="${S.rows}" style="width:4.4rem"></label><label class="row">칸 <input class="inp" id="c" type="number" min="1" max="10" value="${S.cols}" style="width:4.4rem"></label><button class="btn" id="pr" type="button">🖨️ 인쇄</button></span></div>
  <div class="small t-only">자리 두 개를 차례로 누르면 서로 바뀌어요.</div>`;
  $$('.seat',b).forEach(x=>x.onclick=()=>{if(!isT())return;const i=+x.dataset.i;if(sel<0)sel=i;else{[S.order[sel],S.order[i]]=[S.order[i],S.order[sel]];sel=-1;save()}draw()});
  $('#v',b).onclick=()=>{S.view=tv?'s':'t';save();draw()};
  $('#sh',b).onclick=()=>{if(!confirm('자리를 새로 섞을까요?'))return;const P=shuffle(Array.from({length:N()},(_,i)=>i+1));S.order=Array.from({length:S.rows*S.cols},(_,i)=>P[i]||0);save();draw()};
  const rc=()=>{S.rows=Math.max(1,Math.min(10,+$('#r',b).value));S.cols=Math.max(1,Math.min(10,+$('#c',b).value));S.order=[];save();draw()};$('#r',b).onchange=rc;$('#c',b).onchange=rc;$('#pr',b).onclick=()=>window.print()};draw()});
app('clean','life','🧽','청소 당번표',b=>{
 const draw=()=>{const Ar=lines(DB.clean.areas),P=rotate(null,DB.clean.shift+weekNo()),k=Math.max(1,Ar.length),g=Ar.map(()=>[]);P.forEach((n,i)=>g[i%k].push(n));
  b.innerHTML=`<div class="mid">이번 주 청소 구역 · 매주 자동으로 바뀌어요</div><div class="cols">${Ar.map((a,i)=>`<div class="card mix" style="--acc:${PAL7[i%7]}"><div class="mid" style="color:var(--ink-acc)">🧹 ${esc(a)}</div><div class="disp" style="font-size:1.35rem">${g[i].sort((x,y)=>x-y).map(n=>`<span class="nm1">${esc(label(n))}</span>`).join('')}</div></div>`).join('')}</div>
  <div class="row t-only"><button class="btn" id="nx" type="button">⏭ 한 칸 돌리기</button><button class="btn" id="e" type="button">✏️ 청소 구역</button></div>`;
  $('#nx',b).onclick=()=>{DB.clean.shift+=Math.ceil(N()/k);save();draw()};$('#e',b).onclick=()=>editText('청소 구역 (한 줄에 하나)',DB.clean.areas,v=>DB.clean.areas=v)};draw();return draw});
function bdayList(){return lines(DB.bdays).map(l=>{const m=/^(.*?)[\s,]+(\d{1,2})[-./월\s]+(\d{1,2})/.exec(l);return m?{who:m[1].trim(),m:+m[2],d:+m[3]}:null}).filter(Boolean)}
function bdayToday(){const d=new Date();return bdayList().filter(x=>x.m===d.getMonth()+1&&x.d===d.getDate())}
app('birthday','life','🎂','생일 축하',b=>{
 const draw=()=>{const t=bdayToday(),mo=new Date().getMonth()+1,L=bdayList().filter(x=>x.m===mo).sort((a,c)=>a.d-c.d);
  b.innerHTML=`<div class="center">${t.length?`<div class="huge pulse">${pic("birthday")}</div><div class="big">${t.map(x=>esc(x.who)).join(', ')}<br>생일 축하해요! 🎉</div><button class="btn big pri" id="cg" type="button">🎉 축하하기</button>`:`<div class="huge">${pic("birthday")}</div><div class="big">오늘은 생일인 친구가 없어요</div>`}
  <div class="card" style="min-width:min(600px,100%)"><div class="mid">${mo}월의 생일</div>${L.map(x=>`<div class="mid">🎁 ${mo}월 ${x.d}일 · ${esc(x.who)}</div>`).join('')||'<div class="small">없어요</div>'}</div>
  <button class="btn t-only" id="e" type="button">✏️ 생일 목록</button></div>`;
  const cg=$('#cg',b);if(cg)cg.onclick=()=>{confetti(120);beep([[523,.3],[523,.15],[587,.45],[523,.45],[698,.45],[659,.8]],.2)};
  $('#e',b).onclick=()=>editText('생일 목록',DB.bdays,v=>DB.bdays=v,'한 줄에 하나: <b>별명 3-15</b> 또는 <b>7번 3월 15일</b>. ⚠️ 이 화면은 공개 주소이므로 실명보다 번호나 별명을 권해요. 이 기기에만 저장돼요.')};draw();if(bdayToday().length)setTimeout(()=>confetti(80),300);return draw});

/* --- 마음 · 소통 --- */
const MOODS=[['sun','☀️','맑음','기분이 좋아요'],['cloud','🌤️','구름 조금','괜찮아요'],['gray','☁️','흐림','그저 그래요'],['rain','🌧️','비','속상해요'],['storm','⛈️','천둥 번개','화가 나요'],['rainbow','🌈','무지개','설레요']];
app('mood','heart','🌈','마음 날씨',b=>{
 if(DB.mood.d!==ymd())DB.mood={d:ymd(),c:{}};let busy=false;
 const draw=()=>{const tot=Object.values(DB.mood.c).reduce((a,c)=>a+c,0),mx=Math.max(1,...Object.values(DB.mood.c));
  b.innerHTML=`<div class="big">오늘 내 마음 날씨는 어때요?</div><div class="cols" style="grid-template-columns:repeat(auto-fit,minmax(9rem,1fr))">${MOODS.map(m=>`<button class="card" data-k="${m[0]}" type="button" style="text-align:center;cursor:pointer"><div class="rm-md">${ep(m[1],'rm-mp')}</div><div class="mid">${m[2]}</div><div class="small">${m[3]}</div></button>`).join('')}</div>
  <div class="center" style="flex:0"><div class="mid" id="ok">이름은 남지 않아요. 지금까지 ${tot}명이 골랐어요.</div></div>
  <div class="card bars t-only">${MOODS.map(m=>`<div class="b"><span>${m[1]} ${m[2]}</span><div class="track"><div class="fillb" style="width:${(DB.mood.c[m[0]]||0)/mx*100}%"></div></div><b>${DB.mood.c[m[0]]||0}</b></div>`).join('')}<button class="btn sm" id="rs" type="button">🔄 오늘 기록 지우기</button></div>
  <div class="note">마음이 힘들 때는 언제든지 선생님께 이야기해 주세요. 💛</div>`;
  $$('[data-k]',b).forEach(x=>x.onclick=()=>{if(busy)return;busy=true;DB.mood.c[x.dataset.k]=(DB.mood.c[x.dataset.k]||0)+1;save();const ok=$('#ok',b);
   ok.textContent=['rain','storm','gray'].includes(x.dataset.k)?'알려 줘서 고마워요. 선생님이 곁에 있어요 💛':'알려 줘서 고마워요! 😊';ok.classList.add('pulse');setTimeout(()=>{busy=false;draw()},1600)});
  $('#rs',b).onclick=()=>{DB.mood={d:ymd(),c:{}};save();draw()}};draw()});
app('ask','heart','📮','질문함 · 건의함',b=>{
 const draw=()=>{b.innerHTML=`<div class="card"><div class="mid">선생님께 하고 싶은 질문이나 우리 반을 위한 생각을 적어요</div>
  <textarea class="inp" id="t" rows="3" maxlength="300" placeholder="여기에 적어요"></textarea>
  <div class="row"><select class="inp" id="k"><option>질문</option><option>건의</option><option>고민</option></select><input class="inp" id="w" placeholder="이름 (안 써도 돼요)" style="width:12rem"><button class="btn pri" id="s" type="button">📮 넣기</button></div>
  <div class="small">적은 내용은 선생님만 볼 수 있어요.</div></div>
  <div class="t-only"><h3>📬 받은 쪽지 ${DB.asks.length}개</h3><ul class="list">${DB.asks.map((a,i)=>`<li style="${a.ok?'opacity:.5':''}"><span class="grow"><b>${esc(a.k)}</b> ${esc(a.t)}<br><span class="small">${esc(a.w||'이름 없음')} · ${esc(a.d)}</span></span><button class="btn sm" data-o="${i}" type="button">${a.ok?'↩':'✔ 읽음'}</button><button class="btn sm" data-x="${i}" type="button">🗑️</button></li>`).join('')||'<li>아직 없어요</li>'}</ul></div>`;
  $('#s',b).onclick=()=>{const t=$('#t',b).value.trim();if(!t){toast('내용을 적어 주세요');return}DB.asks.unshift({t,k:$('#k',b).value,w:$('#w',b).value.trim(),d:ymd(),ok:false});DB.asks=DB.asks.slice(0,100);save();toast('📮 선생님께 잘 전달했어요!');draw()};
  $$('[data-o]',b).forEach(x=>x.onclick=()=>{const a=DB.asks[x.dataset.o];a.ok=!a.ok;save();draw()});$$('[data-x]',b).forEach(x=>x.onclick=()=>{DB.asks.splice(x.dataset.x,1);save();draw()})};draw();return draw});
app('praise','heart','💌','칭찬 릴레이',b=>{
 const draw=()=>{b.innerHTML=`<div class="card"><div class="row"><input class="inp" id="to" placeholder="누구에게? (번호나 이름)" style="width:14rem"><input class="inp" id="m" style="flex:1;min-width:12rem" maxlength="120" placeholder="어떤 점을 칭찬할까요?"><button class="btn pri" id="s" type="button">💌 붙이기</button></div>
  <div class="small">칭찬을 받은 친구가 다음 칭찬을 이어서 써요. 고운 말로 써요 😊</div></div>
  <div class="sticky">${DB.praise.map((p,i)=>`<div class="s"><b>To. ${esc(p.to)}</b>${esc(p.m)}<div class="small" style="color:inherit;opacity:.7">${esc(p.d.slice(5))}</div><button class="btn sm x t-only" data-x="${i}" type="button" aria-label="지우기">✕</button></div>`).join('')}</div>
  <div class="row t-only"><button class="btn" id="cl" type="button">🗑️ 모두 지우기</button></div>`;
  $('#s',b).onclick=()=>{const to=$('#to',b).value.trim(),m=$('#m',b).value.trim();if(!to||!m){toast('받는 친구와 칭찬을 적어 주세요');return}DB.praise.unshift({to,m,d:ymd()});DB.praise=DB.praise.slice(0,80);save();beep([[784,.1],[988,.1],[1318,.2]],.12);draw()};
  $$('[data-x]',b).forEach(x=>x.onclick=()=>{DB.praise.splice(x.dataset.x,1);save();draw()});$('#cl',b).onclick=()=>{if(confirm('칭찬 쪽지를 모두 지울까요?')){DB.praise=[];save();draw()}}};draw();return draw});
app('conflict','heart','🕊️','갈등 해결 단계',b=>{
 const S=[['✋','멈춰요','하던 말과 행동을 멈추고, 숨을 크게 세 번 쉬어요. 하나… 둘… 셋…'],['💬','내 마음을 말해요','"나는 네가 ~할 때, ~해서 ~한 마음이 들었어."'],['👂','친구 마음을 들어요','친구의 말을 끝까지 듣고, "너는 ~해서 ~했구나." 하고 말해 줘요.'],['🤝','함께 방법을 찾아요','둘 다 괜찮은 방법을 찾아요. 필요하면 "미안해"라고 말해요.'],['🙋','그래도 어려우면','선생님께 도움을 요청해요. 도움을 구하는 것도 멋진 방법이에요.']];
 let i=0;const draw=()=>{b.innerHTML=`<div class="center"><div class="mid" style="color:var(--soft)">${i+1} / ${S.length} 단계</div><div class="huge">${ep(S[i][0])}</div><div class="big">${S[i][1]}</div><div class="mid" style="max-width:40rem">${S[i][2]}</div>
  <div class="row c"><button class="btn big" id="p" type="button" ${i?'':'disabled'}>◀ 앞</button><button class="btn big pri" id="n" type="button" ${i<S.length-1?'':'disabled'}>다음 ▶</button></div>
  <div class="row c">${S.map((s,j)=>`<button class="btn ${j===i?'on':''}" data-j="${j}" type="button">${s[1]}</button>`).join('')}</div></div>`;
  $$('[data-j]',b).forEach(x=>x.onclick=()=>{i=+x.dataset.j;draw()});$('#p',b).onclick=()=>{i--;draw()};$('#n',b).onclick=()=>{i++;draw()}};draw()});

/* --- 쉬는 시간 · 틈새 --- */
const MOVES=[['🙆','팔 쭉 뻗기','두 팔을 머리 위로 쭉 뻗고 기지개를 켜요.'],['🔄','목 돌리기','천천히 목을 오른쪽으로 한 바퀴, 왼쪽으로 한 바퀴 돌려요.'],['🤷','어깨 으쓱','어깨를 귀까지 올렸다가 툭 내려요. 다섯 번!'],['👋','손목 털기','손목을 탈탈 털고, 손가락을 쫙 폈다 오므려요.'],['👀','눈 쉬기','창밖 먼 곳을 바라보고 눈을 천천히 깜빡여요.'],['🦶','발목 돌리기','앉은 채로 발목을 빙글빙글 돌려요.'],['🌀','허리 비틀기','의자에 앉아 몸을 천천히 오른쪽, 왼쪽으로 돌려요.'],['🌬️','풍선 숨쉬기','코로 4초 들이마시고, 입으로 4초 천천히 내쉬어요.'],['👏','박수 리듬','짝짝 짝짝짝! 선생님 박수를 따라 해요.'],['🙏','손바닥 밀기','두 손바닥을 가슴 앞에서 마주 대고 꾹 밀어요.']];
app('brain','play','🤸','브레인 브레이크',b=>{
 let seq=[],i=-1,left=0,iv=0;const draw=()=>{if(i<0){b.innerHTML=`<div class="center"><div class="huge">${pic("brain")}</div><div class="big">앉아서 하는 몸 깨우기</div><div class="mid">동작 6개 · 하나에 20초</div><button class="btn big pri" id="go" type="button">▶ 시작</button></div>`;
   $('#go',b).onclick=()=>{seq=shuffle(MOVES).slice(0,6);i=0;left=20;tick();iv=setInterval(tick,1000)};return}
  if(i>=seq.length){b.innerHTML=`<div class="center"><div class="huge">${pic("star")}</div><div class="big">몸이 깨어났어요! 다시 공부해 볼까요?</div><button class="btn big" id="ag" type="button">다시 하기</button></div>`;$('#ag',b).onclick=()=>{i=-1;draw()};return}
  const m=seq[i];b.innerHTML=`<div class="center"><div class="mid" style="color:var(--soft)">${i+1} / ${seq.length}</div><div class="huge pulse">${m[0]}</div><div class="big">${m[1]}</div><div class="mid">${m[2]}</div><div class="huge" style="font-size:4rem">${left}</div><button class="btn" id="sk" type="button">다음 동작 ▶</button></div>`;
  $('#sk',b).onclick=()=>{i++;left=20;draw()}};
 const tick=()=>{if(i<0||i>=seq.length){clearInterval(iv);return}left--;if(left<=0){i++;left=20;beep([[880,.15]],.15);if(i>=seq.length){clearInterval(iv);beep()}}draw()};
 draw();return ()=>clearInterval(iv)});
app('quiz','play','❓','오늘의 퀴즈',b=>{
 let Q=[],i=0,show=false;const load=()=>{Q=shuffle(lines(DB.quiz).map(l=>{const k=l.split('|');return {q:k[0].trim(),a:(k[1]||'').trim()}}));i=0;show=false};load();
 const draw=()=>{if(!Q.length){b.innerHTML='<div class="center"><div class="big">퀴즈가 없어요</div><button class="btn t-only" id="e" type="button">✏️ 퀴즈 만들기</button></div>'}
  else{const x=Q[i];b.innerHTML=`<div class="center"><div class="mid" style="color:var(--soft)">${i+1} / ${Q.length}</div><div class="big" style="font-size:clamp(2rem,7vmin,4.2rem)">Q. ${esc(x.q)}</div>
  ${show?`<div class="big pulse" style="color:#3F9A6E">A. ${esc(x.a)}</div>`:'<button class="btn big pri" id="sh" type="button">👀 정답 보기</button>'}
  <div class="row c"><button class="btn big" id="p" type="button" ${i?'':'disabled'}>앞</button><button class="btn big" id="n" type="button">${i<Q.length-1?'다음 ▶':'🔀 다시 섞기'}</button></div><button class="btn t-only" id="e" type="button">✏️ 퀴즈 고치기</button></div>`;
  const sh=$('#sh',b);if(sh)sh.onclick=()=>{show=true;draw()};$('#p',b).onclick=()=>{i--;show=false;draw()};$('#n',b).onclick=()=>{if(i<Q.length-1){i++;show=false}else load();draw()}}
  $('#e',b).onclick=()=>editText('퀴즈 (한 줄에 하나)',DB.quiz,v=>{DB.quiz=v;load()},'<b>질문 | 정답</b> 처럼 적어요')};draw();return draw});
app('twenty','play','🕵️','스무고개',b=>{
 let st={w:'',log:[],end:false};const draw=()=>{if(!st.w){b.innerHTML=`<div class="center"><div class="huge">${pic("twenty")}</div><div class="big">스무고개</div><div class="mid">출제자가 정답을 몰래 정해요. 다른 친구들은 예/아니요로 답할 수 있는 질문을 20번까지 해요.</div><button class="btn big pri" id="s" type="button">🤫 정답 정하기</button></div>`;
   $('#s',b).onclick=()=>askText('정답 (화면에 보이지 않아요)',v=>{if(v.trim()){st={w:v.trim(),log:[],end:false};draw()}},{type:'password'});return}
  const n=st.log.length;b.innerHTML=`<div class="row" style="justify-content:space-between"><span class="big" style="font-size:2rem">${20-n}고개 남음</span><span class="row">${Array.from({length:20},(_,i)=>`<span style="width:1rem;height:1rem;border-radius:50%;background:${i<n?'#9A7BD0':'var(--bg2)'}"></span>`).join('')}</span></div>
  ${st.end?`<div class="center"><div class="big">정답은 「${esc(st.w)}」!</div><button class="btn big pri" id="nw" type="button">새 문제</button></div>`:`<div class="row"><input class="inp" id="q" style="flex:1" placeholder="질문을 적어요 (예: 살아 있나요?)"><button class="btn pri" data-a="예" type="button">⭕ 예</button><button class="btn" data-a="아니요" type="button">❌ 아니요</button></div>
  <div class="row"><button class="btn" id="g" type="button">🙋 정답 맞히기</button><button class="btn" id="rv" type="button">🏳️ 정답 공개</button></div>`}
  <ol class="list">${st.log.map((l,i)=>`<li><b>${i+1}.</b><span class="grow">${esc(l[0])}</span><b>${l[1]==='예'?'⭕ 예':'❌ 아니요'}</b></li>`).join('')}</ol>`;
  $$('[data-a]',b).forEach(x=>x.onclick=()=>{const q=$('#q',b).value.trim()||'(말로 한 질문)';st.log.push([q,x.dataset.a]);if(st.log.length>=20)st.end=true;draw()});
  const g=$('#g',b);if(g)g.onclick=()=>askText('정답은?',v=>{if(v.replace(/\s/g,'')===st.w.replace(/\s/g,'')){st.end=true;confetti();beep();draw()}else{toast('아니에요! 한 고개가 지나가요');st.log.push(['정답 도전: '+v,'아니요']);if(st.log.length>=20)st.end=true;draw()}});
  const rv=$('#rv',b);if(rv)rv.onclick=()=>{st.end=true;draw()};const nw=$('#nw',b);if(nw)nw.onclick=()=>{st={w:'',log:[],end:false};draw()}};draw()});
function syl(c){const k=c.charCodeAt(0)-0xAC00;if(k<0||k>11171)return null;return {i:Math.floor(k/588),v:Math.floor(k%588/28),f:k%28}}
function mk(i,v,f){return String.fromCharCode(0xAC00+i*588+v*28+f)}
function dueum(c){const s=syl(c);if(!s)return [c];const out=[c];const yv=[2,6,7,12,17,20];/* ㅑㅕㅖㅛㅠㅣ */
 if(s.i===5){out.push(mk(yv.includes(s.v)?11:2,s.v,s.f))}else if(s.i===2&&yv.includes(s.v)){out.push(mk(11,s.v,s.f))}return out}
app('wordchain','play','🔤','끝말잇기',b=>{
 let W=[],msg='첫 낱말을 적어요';const draw=()=>{const last=W.length?W[W.length-1].slice(-1):'';
  b.innerHTML=`<div class="center" style="flex:0"><div class="mid">${esc(msg)}</div>${last?`<div class="big">「${esc(last)}」${dueum(last).length>1?` 또는 「${dueum(last)[1]}」`:''}(으)로 시작해요</div>`:''}</div>
  <div class="row c"><input class="inp" id="w" style="font-size:1.6rem;width:min(26rem,90%)" placeholder="낱말" autocomplete="off"><button class="btn big pri" id="ok" type="button">이어 가기</button><button class="btn" id="rs" type="button">🔄 처음부터</button></div>
  <div class="row c" style="font-family:var(--display);font-size:1.4rem">${W.map((w,i)=>`<span class="chip" style="font-size:1.2rem">${esc(w)}</span>${i<W.length-1?'→':''}`).join('')}</div>
  <div class="note">두 글자 이상, 앞에 나온 낱말은 다시 못 써요. 두음 법칙(ㄹ→ㄴ·ㅇ, ㄴ→ㅇ)도 인정해요. 사전에 있는 낱말인지는 친구들과 함께 판단해요.</div>`;
  const go=()=>{const w=$('#w',b).value.trim().replace(/\s/g,'');if(!w)return;if(w.length<2)msg='❌ 두 글자 이상 적어요';else if(W.includes(w))msg='❌ 벌써 나온 낱말이에요';
   else if(last&&!dueum(last).includes(w[0]))msg=`❌ 「${last}」(으)로 시작해야 해요`;else{W.push(w);msg=`⭕ 좋아요! ${W.length}개째`;beep([[880,.1]],.12)}draw();$('#w',b).focus()};
  $('#ok',b).onclick=go;$('#w',b).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)go()};$('#rs',b).onclick=()=>{W=[];msg='첫 낱말을 적어요';draw()};$('#w',b).focus()};draw()});
const FILL='가나다라마바사아자차카타파하고노도로모보소오조초코토포호구누두루무부수우주추쿠투푸후기니디리미비시이지치키티피히';
/* 낱말 찾기 퍼즐 낱말 묶음(2026-10-30 선생님 요청: '새 퍼즐'마다 낱말도 바뀌게) — 주제마다 어린이가 아는 2~5글자 낱말 */
const PZB={
 school:['🏫 학교',['교실','운동장','도서관','급식실','보건실','칠판','책상','의자','사물함','연필','지우개','공책','필통','가방','크레파스','색종이','풀','가위','자','선생님','친구','짝꿍','숙제','방학','시간표','실내화','교과서','받아쓰기','줄넘기','체육관']],
 animal:['🐾 동물',['강아지','고양이','토끼','다람쥐','호랑이','사자','기린','코끼리','하마','원숭이','펭귄','거북이','돌고래','고래','상어','악어','여우','늑대','곰','판다','캥거루','얼룩말','낙타','부엉이','독수리','참새','오리','닭','병아리','개구리','나비','잠자리','개미','꿀벌','달팽이']],
 fruit:['🍎 과일·채소',['사과','바나나','포도','딸기','수박','참외','복숭아','자두','귤','오렌지','키위','망고','체리','레몬','감','배','블루베리','토마토','오이','당근','감자','고구마','양파','배추','무','호박','옥수수','시금치','브로콜리','파프리카','버섯','마늘']],
 food:['🍚 음식',['김밥','떡볶이','라면','비빔밥','불고기','된장국','김치','만두','잡채','냉면','짜장면','피자','햄버거','샌드위치','카레','볶음밥','계란말이','미역국','송편','떡국','과자','빵','우유','주스','아이스크림','팥빙수','붕어빵','호떡','도넛','케이크']],
 season:['🌸 계절·날씨',['봄','여름','가을','겨울','벚꽃','개나리','진달래','장마','소나기','무지개','태풍','단풍','낙엽','허수아비','눈사람','눈싸움','고드름','썰매','햇볕','바람','구름','안개','천둥','번개','우산','장화','부채','선풍기','난로','목도리','장갑']],
 nature:['⛰️ 자연',['하늘','바다','강','산','들판','숲','나무','꽃','풀잎','바위','모래','조개','파도','섬','호수','폭포','시냇물','계곡','동굴','해','달','별','지구','우주','은하수','화산','사막','빙하','새싹','열매','뿌리','씨앗']],
 job:['🚒 직업',['의사','간호사','소방관','경찰관','요리사','농부','어부','화가','가수','작가','기자','판사','변호사','약사','군인','조종사','과학자','발명가','건축가','디자이너','미용사','제빵사','우체부','택배기사','운동선수','선생님','사진작가','수의사','프로그래머','아나운서']],
 ride:['🚌 탈것·장소',['자동차','버스','택시','기차','지하철','비행기','헬리콥터','배','자전거','오토바이','트럭','소방차','구급차','경찰차','유모차','킥보드','로켓','시장','병원','약국','은행','우체국','공원','놀이터','박물관','미술관','영화관','동물원','수영장','정류장','공항','항구']],
 body:['🧍 몸·마음',['머리','얼굴','눈썹','코','입술','귀','어깨','팔꿈치','손가락','무릎','발가락','배꼽','심장','기쁨','슬픔','화남','걱정','설렘','용기','감사','사랑','우정','배려','친절','약속','인사','미소','웃음','눈물','하품']],
 home:['🏠 집·물건',['거실','부엌','욕실','침대','이불','베개','냉장고','세탁기','텔레비전','시계','거울','창문','현관','신발','양말','모자','칫솔','치약','수건','비누','숟가락','젓가락','그릇','컵','냄비','전화기','열쇠','화분','달력','사진']],
 sport:['⚽ 운동·놀이',['축구','야구','농구','배구','피구','탁구','수영','달리기','줄다리기','태권도','씨름','스케이트','스키','배드민턴','줄넘기','훌라후프','숨바꼭질','술래잡기','윷놀이','제기차기','팽이','연날리기','공기놀이','딱지','그네','미끄럼틀','시소','보물찾기','퍼즐','종이접기']],
 korea:['🏯 우리나라',['한글','태극기','무궁화','한복','김치','세종대왕','이순신','훈민정음','거북선','경복궁','석굴암','첨성대','독도','한라산','백두산','제주도','서울','부산','설날','추석','윷놀이','탈춤','판소리','아리랑','가야금','장구','부채춤','한옥','온돌','장독대']]
};
app('puzzle','play','🧩','낱말 찾기 퍼즐',b=>{
 let g=[],sz=8,found=[],placed=[],a=null,ans=false;
 if(!DB.pz)DB.pz={t:'mix',n:8};
 const pool=()=>{const t=DB.pz.t;if(t==='mine')return lines(DB.words);if(PZB[t])return PZB[t][1];return Object.values(PZB).flatMap(x=>x[1])};
 const pick=()=>{const all=[...new Set(pool().map(w=>w.replace(/\s/g,'')).filter(w=>w.length>=2&&w.length<=8))];
  if(DB.pz.t==='mine')return all;const out=[];for(const w of shuffle(all)){if(out.length>=DB.pz.n)break;if(out.some(o=>o.includes(w)||w.includes(o)))continue;out.push(w)}return out};
 const make=()=>{const words=pick();const L=words.reduce((s,w)=>s+w.length,0);
  sz=Math.min(12,Math.max(8,...words.map(w=>w.length),Math.ceil(Math.sqrt(L*1.9))));g=Array.from({length:sz*sz},()=>'');placed=[];found=[];a=null;
  for(const w of shuffle(words).sort((x,y)=>y.length-x.length)){for(let t=0;t<300;t++){const d=rnd(2),r=rnd(d?sz-w.length+1:sz),c=rnd(d?sz:sz-w.length+1);let ok=true;
    for(let k=0;k<w.length;k++){const i=(r+(d?k:0))*sz+c+(d?0:k);if(g[i]&&g[i]!==w[k]){ok=false;break}}
    if(ok){const cells=[];for(let k=0;k<w.length;k++){const i=(r+(d?k:0))*sz+c+(d?0:k);g[i]=w[k];cells.push(i)}placed.push({w,cells});break}}}
  g=g.map(x=>x||FILL[rnd(FILL.length)])};
 const draw=()=>{const fc=new Set(placed.filter(p=>found.includes(p.w)||ans).flatMap(p=>p.cells)),t=DB.pz.t;
  b.innerHTML=`<div class="row" style="flex-wrap:wrap;gap:.35rem">${[['mix','🔀 모두 섞기'],...Object.entries(PZB).map(([k,v])=>[k,v[0]]),['mine','✏️ 우리 반 낱말']].map(([k,n])=>`<button class="btn sm ${t===k?'on':''}" data-pt="${k}" type="button">${n}</button>`).join('')}</div>
  <div class="row" style="justify-content:space-between"><div class="mid">찾은 낱말 ${found.length} / ${placed.length} · 첫 글자와 끝 글자를 차례로 눌러요 (→ ↓)</div><div class="row">${t==='mine'?'':`<label class="row small">낱말 수 <select class="inp" id="pn">${[6,8,10,12].map(n=>`<option ${DB.pz.n===n?'selected':''}>${n}</option>`).join('')}</select></label>`}<button class="btn" id="nw" type="button">🔀 새 퍼즐</button><button class="btn" id="an" type="button">${ans?'🙈 정답 숨기기':'👀 정답 보기'}</button>${t==='mine'?'<button class="btn t-only" id="e" type="button">✏️ 낱말 바꾸기</button>':''}</div></div>
  <div style="display:flex;gap:1.2rem;flex-wrap:wrap;justify-content:center;align-items:flex-start"><div class="ws" style="grid-template-columns:repeat(${sz},1fr);width:min(92vw,62vh,640px)">${g.map((ch,i)=>`<button type="button" data-i="${i}" class="${fc.has(i)?'f':''} ${a===i?'a':''}">${ch}</button>`).join('')}</div>
  <ul class="list" style="min-width:10rem;display:grid;grid-template-columns:repeat(${placed.length>6?2:1},minmax(8rem,1fr));gap:.4rem;align-content:start">${placed.map(p=>`<li style="margin:0;${found.includes(p.w)?'text-decoration:line-through;opacity:.6':''}"><span class="disp" style="font-size:1.25rem">${esc(p.w)}</span>${found.includes(p.w)?' ✔':''}</li>`).join('')}</ul></div>
  <div class="note">${t==='mine'?'선생님이 적은 낱말로 만들어요. 새 퍼즐을 누르면 자리가 바뀌어요.':'새 퍼즐을 누를 때마다 고른 주제에서 낱말을 새로 뽑아요.'}</div>`;
  $$('.ws button',b).forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(a===null){a=i;draw();return}const hit=placed.find(p=>!found.includes(p.w)&&((p.cells[0]===a&&p.cells[p.cells.length-1]===i)||(p.cells[0]===i&&p.cells[p.cells.length-1]===a)));
   a=null;if(hit){found.push(hit.w);beep([[988,.1],[1318,.18]],.12);if(found.length===placed.length)confetti()}draw()});
  $$('[data-pt]',b).forEach(x=>x.onclick=()=>{DB.pz.t=x.dataset.pt;save();make();ans=false;draw()});
  const pn=$('#pn',b);if(pn)pn.onchange=()=>{DB.pz.n=+pn.value;save();make();ans=false;draw()};
  $('#nw',b).onclick=()=>{make();ans=false;draw()};$('#an',b).onclick=()=>{ans=!ans;draw()};
  const e=$('#e',b);if(e)e.onclick=()=>editText('찾을 낱말 (한 줄에 하나, 2~8글자)',DB.words,v=>{DB.words=v;make()})};
 make();draw();return draw});

/* --- 안전 --- */
app('safety','safe','🚒','안전 수칙 · 대피 경로',b=>{
 const T2={fire:['🔥 불이 났을 때',['"불이야!" 크게 외치고 선생님께 알려요.','젖은 수건이나 옷소매로 코와 입을 막아요.','몸을 낮추고 벽을 짚으며 계단으로 내려가요.','엘리베이터는 타지 않아요.','밖으로 나가면 정해진 곳에 모여 선생님과 인원을 확인해요.']],
  quake:['🌏 지진이 났을 때',['흔들리는 동안 책상 아래로 들어가 책상 다리를 꼭 잡아요.','책상이 없으면 가방이나 두 팔로 머리를 보호해요.','흔들림이 멈추면 선생님을 따라 계단으로 운동장처럼 넓은 곳으로 가요.','건물, 담장, 유리창에서 멀리 떨어져요.']],
  room:['🏫 교실 안전',['교실과 복도에서는 걸어 다녀요.','가위, 칼 같은 도구는 날을 아래로 해서 건네요.','창문 밖으로 몸을 내밀지 않아요.','다치거나 아프면 바로 선생님께 말해요.']]};
 let t='fire';const draw=()=>{b.innerHTML=`<div class="tabs">${Object.keys(T2).map(k=>`<button class="btn ${t===k?'on':''}" data-t="${k}" type="button">${T2[k][0]}</button>`).join('')}<button class="btn ${t==='evac'?'on':''}" data-t="evac" type="button">🚪 우리 반 대피 경로</button></div>`+
  (t==='evac'?`<div class="card"><div class="mid" style="white-space:pre-wrap">${esc(DB.evac)||'선생님이 우리 반 대피 경로를 적어 주세요.'}</div>${DB.evacImg?`<img src="${DB.evacImg}" alt="대피 경로 그림" style="max-width:100%;border-radius:12px;margin-top:.6rem">`:''}</div>
   <div class="row t-only"><button class="btn" id="e" type="button">✏️ 대피 경로 적기</button><label class="btn">🖼️ 그림 넣기<input type="file" id="im" accept="image/*" hidden></label>${DB.evacImg?'<button class="btn" id="dx" type="button">그림 지우기</button>':''}</div>`
  :`<ol class="list">${T2[t][1].map((s,i)=>`<li style="font-family:var(--display);font-size:clamp(1.3rem,4vmin,2.1rem)"><span class="step"><span class="no">${i+1}</span></span><span class="grow">${esc(s)}</span></li>`).join('')}</ol>`)+
  `<div class="note">국민재난안전포털의 국민행동요령을 바탕으로 쉽게 줄여 썼어요. 실제 대피는 우리 학교 안전 계획과 선생님 안내를 따라요.</div>`;
  $$('[data-t]',b).forEach(x=>x.onclick=()=>{t=x.dataset.t;draw()});
  if(t==='evac'){$('#e',b).onclick=()=>editText('우리 반 대피 경로',DB.evac,v=>DB.evac=v,'예) 교실 앞문 → 왼쪽 중앙 계단 → 1층 현관 → 운동장 3학년 자리');
   $('#im',b).onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image(),rd=new FileReader();rd.onload=()=>{img.onload=()=>{const c=document.createElement('canvas'),s=Math.min(1,1200/img.width);c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);DB.evacImg=c.toDataURL('image/jpeg',.8);save();draw()};img.src=rd.result};rd.readAsDataURL(f)};
   const dx=$('#dx',b);if(dx)dx.onclick=()=>{DB.evacImg='';save();draw()}}};draw();return draw});
app('wash','safe','🧼','손 씻기 타이머',b=>{
 const S=[['👐','손바닥','손바닥과 손바닥을 마주 대고 문질러요'],['🤚','손등','손등과 손바닥을 마주 대고 문질러요'],['🙌','손가락 사이','손바닥을 마주 대고 손깍지를 끼고 문질러요'],['🤝','손가락','손가락을 마주 잡고 문질러요'],['👍','엄지손가락','엄지손가락을 다른 손바닥으로 감싸 돌리며 문질러요'],['💅','손톱 밑','손가락을 반대쪽 손바닥에 놓고 문질러 손톱 밑을 깨끗하게 해요']];
 let i=-1,left=0,iv=0;const draw=()=>{if(i<0){b.innerHTML=`<div class="center"><div class="huge">${pic("wash")}</div><div class="big">흐르는 물에 비누로 30초 이상!</div><button class="btn big pri" id="go" type="button">▶ 손 씻기 시작</button><div class="note">질병관리청 「올바른 손 씻기 6단계」를 바탕으로 했어요.</div></div>`;
   $('#go',b).onclick=()=>{i=0;left=5;draw();iv=setInterval(()=>{left--;if(left<=0){i++;left=5;beep([[880,.1]],.12)}if(i>=S.length){clearInterval(iv);beep()}draw()},1000)};return}
  if(i>=S.length){b.innerHTML=`<div class="center"><div class="huge">✨</div><div class="big">깨끗해졌어요! 수건으로 잘 닦아요</div><button class="btn big" id="ag" type="button">다시</button></div>`;$('#ag',b).onclick=()=>{i=-1;draw()};return}
  b.innerHTML=`<div class="center"><div class="mid" style="color:var(--soft)">${i+1} / 6단계</div><div class="huge pulse">${S[i][0]}</div><div class="big">${S[i][1]}</div><div class="mid">${S[i][2]}</div><div class="huge" style="font-size:4rem">${left}</div>
  <div style="width:min(700px,90%);height:1.4rem;background:var(--bg2);border-radius:999px;overflow:hidden"><div style="height:100%;width:${(i*5+5-left)/30*100}%;background:#5E95CB"></div></div></div>`};
 draw();return ()=>clearInterval(iv)});

/* 학교 주소 → 위도·경도 (OpenStreetMap Nominatim, 인증키 없음) */
async function geoSchool(r){const addr=(r.ORG_RDNMA||'').replace(/\s*\(.*?\)\s*/g,' ').trim(),parts=addr.split(/\s+/);
 const qs=[addr,r.SCHUL_NM,parts.slice(0,3).join(' '),parts.slice(0,2).join(' ')].filter((v,i,a)=>v&&a.indexOf(v)===i);
 for(const q of qs){try{const x=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=kr&accept-language=ko&q='+encodeURIComponent(q));
  const j=await x.json();if(j&&j[0])return {lat:+(+j[0].lat).toFixed(4),lon:+(+j[0].lon).toFixed(4)}}catch(e){}}
 return null}
async function setWxSchool(r,done){const g=await geoSchool(r);if(!g){toast('학교 위치를 찾지 못했어요. 직접 적기를 써 주세요');return false}
 DB.loc={name:r.SCHUL_NM,lat:g.lat,lon:g.lon};WX.t=0;save();loadWx(true);toast(r.SCHUL_NM+' 날씨로 바꿨어요');if(done)done();return true}
function schoolList(rows,attr){return `<ul class="list">${rows.slice(0,10).map((r,i)=>`<li><span class="grow">${esc(r.SCHUL_NM)} <span class="small">${esc(r.ORG_RDNMA||'')}</span></span><button class="btn sm" ${attr}="${i}" type="button">고르기</button></li>`).join('')}</ul>`}

/* --- 선생님 전용 --- */
/* ===== 교과 진도표(2026-12-07 선생님 요청) =====
   DB.prog(반마다 따로) = {subs:[{nm, units:[{n,k}], log:['YYYY-MM-DD'|''…], wk}]} — log 하나 = 차시 하나(빈 글은 날짜 없이 맞춘 것)
   DB.progSem(모든 반 함께) = {s,e 학기 시작·끝 날, off:[쉬는 날]} — 남은 수업 시간은 시간표(DB.tt)에서 그 과목이 든 칸을 날마다 세어 구함(과목마다 주당 시간 wk를 정하면 그것으로) */
function progSemDef(){const S=DB.progSem,d=new Date(),y=d.getFullYear(),m=d.getMonth()+1;
 if(!S.s||!S.e){if(m>=3&&m<=7){S.s=S.s||y+'-03-02';S.e=S.e||y+'-07-18'}else{const yy=m<=2?y-1:y;S.s=S.s||yy+'-08-18';S.e=S.e||(yy+1)+'-02-10'}}
 if(!Array.isArray(S.off))S.off=[];return S}
function progSubs(){const P=DB.prog||(DB.prog={subs:[]});if(!Array.isArray(P.subs))P.subs=[];
 if(!P.subs.length){const seen=[];(DB.tt||[]).forEach(r=>(r||[]).forEach(x=>{x=String(x||'').trim();if(x&&!seen.includes(x))seen.push(x)}));
  const ORD=['국어','수학','사회','과학','도덕','영어','음악','미술','체육','실과','바른 생활','슬기로운 생활','즐거운 생활','창체'];
  seen.sort((a,b)=>(ORD.indexOf(a)<0?99:ORD.indexOf(a))-(ORD.indexOf(b)<0?99:ORD.indexOf(b)));P.subs=seen.map(nm=>({nm,units:[],log:[]}))}
 P.subs.forEach(x=>{if(!Array.isArray(x.units))x.units=[];if(!Array.isArray(x.log))x.log=[]});return P.subs}
const progTot=x=>x.units.reduce((a,u)=>a+(+u.k||0),0);
function progCur(x){let c=0,done=x.log.length;for(let i=0;i<x.units.length;i++){const k=+x.units[i].k||0;if(done<c+k)return {i,at:done-c+1,k};c+=k}return null}
/* 오늘(오늘 이미 적은 시간은 빼고)부터 학기 끝까지 남은 그 과목 수업 시간 */
function progLeft(x){const S=progSemDef(),t=ymd();if(!S.e||t>S.e)return 0;let d=new Date((t<S.s?S.s:t)+'T00:00'),n=0;const end=new Date(S.e+'T00:00');
 while(d<=end){const wd=d.getDay(),ds=ymd(d);if(wd>=1&&wd<=5&&!S.off.includes(ds))n+=x.wk>0?x.wk/5:(DB.tt[wd-1]||[]).filter(v=>String(v||'').trim()===x.nm).length;d.setDate(d.getDate()+1)}
 if(t>=S.s)n-=x.log.filter(v=>v===t).length;return Math.max(0,Math.round(n))}
function progParse(v){return lines(v).map(l=>{l=l.replace(/\t+/g,' ').trim();const m=/^(.*?)[\s,/·:|]*(\d+)\s*(차시|시간)?\s*$/.exec(l);return m&&m[1].trim()?{n:m[1].trim(),k:+m[2]}:{n:l,k:0}}).filter(u=>u.n)}
function progDates(x){const R=[];let c=0;x.units.forEach(u=>{const k=+u.k||0,L=x.log.slice(c,c+k).filter(Boolean);R.push({a:L[0]||'',z:x.log.length>=c+k&&k?L[L.length-1]||'':'',n:Math.max(0,Math.min(k,x.log.length-c))});c+=k});return R}
/* 3학년 단원 목록(2026-12-07 선생님 요청 '3학년 단원 목록 미리 채워 줘') — 이 사이트 자료에서 옮김:
   수학 grade3/math/sem1·sem2/README.md(지도서 차시 수) · 과학 grade3/science/sem1·sem2 교과서 버전 앱 차시(1차시 단원 도입 포함, '과학이 톡톡'은 뺌)
   · 사회 grade3/social/sem1·sem2/README.md 차시 범위 · 국어 grade3/korean/sem2 차시(2학기만, 1학기 국어와 그 밖의 과목은 이 사이트에 자료가 없어 넣지 않음) */
const PROG_TPL={
 '3-1':{note:'과학은 \'과학이 톡톡\' 차시를 빼고 셌어요. 국어·도덕·영어·음악·미술·체육은 이 사이트에 자료가 없어 넣지 않았어요.',
  subs:{'수학':[['1. 덧셈과 뺄셈',10],['2. 평면도형',12],['3. 나눗셈',9],['4. 곱셈',9],['5. 길이와 시간',11],['6. 분수와 소수',13]],
   '사회':[['1. 우리가 사는 곳 · 주제 1 여러 장소',10],['1. 우리가 사는 곳 · 주제 2 도움을 주는 장소',11],['2. 일상에서 만나는 과거 · 주제 1 시간의 흐름',9],['2. 일상에서 만나는 과거 · 주제 2 과거의 모습',8],['2. 일상에서 만나는 과거 · 주제 3 지역의 달라진 생활',10]],
   '과학':[['1. 힘과 우리 생활',10],['2. 동물의 생활',9],['3. 식물의 생활',9],['4. 생물의 한살이',11]]}},
 '3-2':{note:'과학은 \'과학이 톡톡\' 차시를 빼고 셌어요. 국어는 각 단원 마지막 차시까지 셌고, 독서 단원은 넣지 않았어요. 도덕·영어·음악·미술·체육은 넣지 않았어요.',
  subs:{'국어':[['1. 경험과 관련지으며 이해해요',12],['2. 유창하게 읽고 발표해요',12],['3. 정확하게 글을 써요',13],['4. 서로 존중하며 대화해요',13],['5. 사전으로 여는 세상',13],['6. 감상과 표현의 즐거움',13]],
   '수학':[['1. 곱셈',12],['2. 나눗셈',13],['3. 원',9],['4. 분수',10],['5. 들이와 무게',12],['6. 그림그래프',8]],
   '사회':[['1. 사회 변화와 다양한 문화',15],['2. 옛날과 오늘날의 생활 모습',27]],
   '과학':[['1. 물체와 물질',9],['2. 지구와 바다',10],['3. 소리의 성질',10],['4. 감염병과 건강한 생활',10]]}}};
const progSemKey=()=>{const m=new Date().getMonth()+1;return m>=3&&m<=7?'3-1':'3-2'};
const tplText=u=>u.map(x=>x[0]+' '+x[1]).join('\n');
function progTplApply(key,over){const T=PROG_TPL[key],L=progSubs();let n=0,skip=[];
 Object.entries(T.subs).forEach(([nm,U])=>{let x=L.find(y=>y.nm===nm);if(!x){x={nm,units:[],log:[]};L.push(x)}
  if(x.units.length&&!over){skip.push(nm);return}x.units=U.map(([a,k])=>({n:a,k}));const T2=progTot(x);if(x.log.length>T2)x.log=x.log.slice(0,T2);n++});
 save();return {n,skip}}
app('prog','teach','📊','교과 진도표',b=>{
 const S=progSemDef();
 const md=d=>d?(+d.slice(5,7))+'/'+(+d.slice(8)):'';
 const draw=()=>{const L=progSubs(),t=ymd(),wd=new Date().getDay(),today=wd>=1&&wd<=5?(DB.tt[wd-1]||[]).map(v=>String(v||'').trim()).filter(Boolean):[];
  const tc={};today.forEach(v=>tc[v]=(tc[v]||0)+1);
  const head=`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">📊 교과 진도표 <span class="small">${esc(curCls().name||'')}</span></h3>
   <div class="row"><button class="btn sm" id="ps" type="button">🗓️ 학기 ${md(S.s)} ~ ${md(S.e)}${S.off.length?' · 쉬는 날 '+S.off.length+'일':''}</button><button class="btn sm" id="pt" type="button">📚 3학년 단원 불러오기</button><button class="btn sm" id="pa" type="button">＋ 과목</button><button class="btn sm" id="pp" type="button">🖨️ 인쇄</button></div></div>
   ${today.length?`<div class="pg-today"><span class="small">오늘 한 수업 누르기</span>${Object.keys(tc).map(v=>{const x=L.find(y=>y.nm===v),n=x?x.log.filter(d=>d===t).length:0;return `<button class="btn${n>=tc[v]?' on':''}" data-td="${esc(v)}" type="button">${esc(v)} <small>${n}/${tc[v]}</small></button>`}).join('')}</div>`:''}
   <div class="small">과목 줄의 <b>＋1</b>을 누르면 다음 차시를 오늘 날짜로 적어요. 남은 수업 시간은 시간표와 학기 날짜(쉬는 날 뺌)로 세요 — 행사로 빠지는 시간은 세지 못하니 어림값이에요.</div></div>`;
  const rows=L.map((x,i)=>{const T=progTot(x),dn=x.log.length,c=progCur(x),left=progLeft(x),need=Math.max(0,T-dn),gap=left-need,pc=T?Math.min(100,Math.round(dn/T*100)):0;
   const st=!T?'<span class="pg-st">단원을 넣어 주세요</span>':dn>=T?'<span class="pg-st ok">✅ 다 끝냄</span>':gap<0?`<span class="pg-st bad">⚠️ ${-gap}시간 모자라요</span>`:gap<=2?`<span class="pg-st mid">빠듯해요 · 여유 ${gap}시간</span>`:`<span class="pg-st ok">여유 ${gap}시간</span>`;
   return `<div class="pg-row" data-i="${i}"><div class="pg-nm"><b>${esc(x.nm)}</b>${x.wk>0?`<small>주 ${x.wk}시간</small>`:''}</div>
    <div class="pg-mid"><div class="pg-bar"><i style="width:${pc}%"></i></div>
     <div class="small">${c?`다음: <b>${esc(x.units[c.i].n)}</b> ${c.at}/${c.k}차시`:T?'모든 단원을 끝냈어요':'아직 단원이 없어요'} · 한 차시 ${dn} / ${T} · 남은 수업 ${left}시간 ${st}</div></div>
    <div class="pg-act"><button class="btn pri" data-p="${i}" type="button" ${!T||dn>=T?'disabled':''}>＋1</button><button class="btn sm" data-m="${i}" type="button" ${dn?'':'disabled'} title="마지막 차시 지우기">−1</button><button class="btn sm" data-o="${i}" type="button">단원 보기</button></div></div>`}).join('');
  b.innerHTML=head+`<div class="card pg-list">${rows||'<div class="small">과목이 없어요. ＋ 과목으로 더해 주세요.</div>'}</div>`;
  $$('[data-p]',b).forEach(x=>x.onclick=()=>{const s=L[+x.dataset.p];s.log.push(t);save();draw()});
  $$('[data-m]',b).forEach(x=>x.onclick=()=>{const s=L[+x.dataset.m];s.log.pop();save();draw()});
  $$('[data-td]',b).forEach(x=>x.onclick=()=>{const v=x.dataset.td;let s=L.find(y=>y.nm===v);if(!s){s={nm:v,units:[],log:[]};L.push(s)}
   if(!progTot(s)){toast(`'${v}' 단원을 먼저 넣어 주세요`);unit(L.indexOf(s));return}
   const n=s.log.filter(d=>d===t).length;if(n>=tc[v]){if(!confirm(`오늘 ${v} ${n}시간을 이미 적었어요. 한 차시 더 적을까요?`))return}
   if(s.log.length>=progTot(s)){toast('모든 단원을 끝냈어요');return}s.log.push(t);save();draw();toast(`${v} ${s.log.length}차시를 적었어요`)});
  $$('[data-o]',b).forEach(x=>x.onclick=()=>unit(+x.dataset.o));
  $('#ps',b).onclick=sem;$('#pa',b).onclick=()=>askText('더할 과목 이름',v=>{v=v.trim();if(!v)return;if(L.some(y=>y.nm===v)){toast('이미 있는 과목이에요');return}L.push({nm:v,units:[],log:[]});save();draw();unit(L.length-1)});
  $('#pp',b).onclick=prt;$('#pt',b).onclick=tpl};
 /* 3학년 단원 한꺼번에 넣기 */
 const tpl=()=>{let k=progSemKey();const show=B=>{const T=PROG_TPL[k],L=progSubs();
   $('#tl',B).innerHTML=Object.entries(T.subs).map(([nm,U])=>{const x=L.find(y=>y.nm===nm);return `<li><b>${esc(nm)}</b> <span class="small">${U.length}단원 · ${U.reduce((a,u)=>a+u[1],0)}차시${x&&x.units.length?' · 지금 단원이 있음':''}</span></li>`}).join('');
   $('#tn',B).textContent=T.note;$$('[data-k]',B).forEach(x=>x.classList.toggle('on',x.dataset.k===k))};
  modal(`<h3>3학년 단원 불러오기</h3><div class="row"><button class="btn" data-k="3-1" type="button">1학기</button><button class="btn" data-k="3-2" type="button">2학기</button></div>
   <ul class="list" id="tl"></ul><div class="note" id="tn"></div>
   <label class="small"><input type="checkbox" id="to"> 이미 단원을 넣은 과목도 바꾸기(지금까지 한 차시 수는 그대로)</label>
   <div class="small">이 사이트의 3학년 자료에서 옮긴 목록이에요. 쓰시는 교과서·지도서와 다르면 과목마다 '단원 보기'에서 고쳐 주세요.</div>
   <div class="row" style="justify-content:flex-end"><button class="btn" id="tc" type="button">취소</button><button class="btn pri" id="tk" type="button">넣기</button></div>`,(B,close)=>{
   show(B);$$('[data-k]',B).forEach(x=>x.onclick=()=>{k=x.dataset.k;show(B)});$('#tc',B).onclick=close;
   $('#tk',B).onclick=()=>{const r=progTplApply(k,$('#to',B).checked);close();draw();refresh();
    toast(`${r.n}과목에 단원을 넣었어요`+(r.skip.length?` · ${r.skip.join('·')}${jo(r.skip[r.skip.length-1],'은','는')} 이미 있어 그대로 두었어요`:''),4000)}})};
 /* 한 과목: 단원 목록(차시 수), 단원마다 한 날, 주당 시간, 지금까지 한 차시 맞추기 */
 const unit=i=>{const L=progSubs(),x=L[i];if(!x)return;const D=progDates(x),c=progCur(x);
  modal(`<h3>${esc(x.nm)} 단원</h3>
   ${x.units.length?`<table class="pg-ut"><tr><th>단원</th><th>차시</th><th>한 차시</th><th>날짜</th></tr>${x.units.map((u,j)=>`<tr class="${c&&c.i===j?'now':''}"><td>${esc(u.n)}</td><td>${+u.k||0}</td><td>${D[j].n}</td><td>${D[j].a?md(D[j].a)+(D[j].z&&D[j].z!==D[j].a?' ~ '+md(D[j].z):D[j].z?'':' ~'):''}</td></tr>`).join('')}<tr><th>모두</th><th>${progTot(x)}</th><th>${x.log.length}</th><th></th></tr></table>`:'<div class="note">아직 단원이 없어요. 아래 칸에 단원을 한 줄에 하나씩 적어 주세요.</div>'}
   <div class="small" style="margin-top:.6rem">단원 목록 — 한 줄에 <b>단원 이름 차시 수</b> (예: <code>1. 재미있게 ㄱㄴㄷ 10</code>). 지도서·교육과정 엑셀에서 두 칸(단원·차시)을 그대로 복사해 붙여도 돼요.</div>
   <textarea class="inp" id="pu" rows="8">${esc(x.units.map(u=>u.n+' '+(+u.k||0)).join('\n'))}</textarea>
   <div class="row" style="align-items:center"><label class="small">과목 이름 <input class="inp" id="pn" value="${esc(x.nm)}" style="width:8rem"></label>
    <label class="small" title="시간표와 다를 때(전담 등)만 넣어요">주당 시간 <input class="inp" id="pw" type="number" min="0" max="20" value="${x.wk>0?x.wk:''}" placeholder="시간표대로" style="width:7rem"></label>
    <label class="small">지금까지 한 차시 <input class="inp" id="pd" type="number" min="0" value="${x.log.length}" style="width:6rem"></label></div>
   ${['3-1','3-2'].some(k=>PROG_TPL[k].subs[x.nm])?`<div class="row"><select class="inp" id="pk" style="width:auto"><option value="">3학년 단원 넣기…</option>${['3-1','3-2'].filter(k=>PROG_TPL[k].subs[x.nm]).map(k=>`<option value="${k}">3학년 ${k.slice(2)}학기 ${esc(x.nm)}</option>`).join('')}</select></div>`:''}
   ${DB.classes.length>1?`<div class="row"><select class="inp" id="pc" style="width:auto"><option value="">다른 반 단원 가져오기…</option>${DB.classes.filter(k=>k.id!==DB.cur&&k.data&&k.data.prog&&(k.data.prog.subs||[]).some(y=>y.nm===x.nm&&y.units.length)).map(k=>`<option value="${k.id}">${esc(k.name)}</option>`).join('')}</select></div>`:''}
   <div class="row" style="justify-content:space-between"><button class="btn" id="px" type="button">과목 지우기</button><span class="row"><button class="btn" id="pq" type="button">닫기</button><button class="btn pri" id="po" type="button">저장</button></span></div>`,(B,close)=>{
   $('#pq',B).onclick=close;
   if($('#pk',B))$('#pk',B).onchange=e=>{const T=PROG_TPL[e.target.value];if(T){$('#pu',B).value=tplText(T.subs[x.nm]);toast('단원을 넣었어요. 저장을 눌러 주세요')}};
   if($('#pc',B))$('#pc',B).onchange=e=>{const k=DB.classes.find(y=>y.id===e.target.value);const y=k&&k.data.prog.subs.find(z=>z.nm===x.nm);if(y){$('#pu',B).value=y.units.map(u=>u.n+' '+(+u.k||0)).join('\n');toast(`${k.name} 단원을 넣었어요. 저장을 눌러 주세요`)}};
   $('#px',B).onclick=()=>{if(confirm(`'${x.nm}' 과목과 진도 기록을 지울까요?`)){L.splice(i,1);save();close();draw()}};
   $('#po',B).onclick=()=>{const U=progParse($('#pu',B).value),nm=$('#pn',B).value.trim()||x.nm;
    if(nm!==x.nm&&L.some(y=>y!==x&&y.nm===nm)){toast('같은 이름의 과목이 있어요');return}
    if(U.some(u=>!u.k)&&!confirm('차시 수가 없는 줄이 있어요(0차시로 넣어요). 그대로 저장할까요?'))return;
    x.units=U;x.nm=nm;const w=+$('#pw',B).value;x.wk=w>0?w:0;
    const T=progTot(x);let dn=Math.max(0,Math.min(T||1e9,Math.floor(+$('#pd',B).value||0)));
    if(dn<x.log.length)x.log=x.log.slice(0,dn);else while(x.log.length<dn)x.log.unshift('');
    if(T&&x.log.length>T)x.log=x.log.slice(0,T);
    save();close();draw();refresh()}})};
 /* 학기 날짜·쉬는 날 */
 const sem=()=>{modal(`<h3>학기 날짜</h3><div class="row"><label class="small">시작 <input class="inp" id="ss" type="date" value="${S.s}"></label><label class="small">끝 <input class="inp" id="se" type="date" value="${S.e}"></label></div>
   <div class="small" style="margin-top:.5rem">쉬는 날(공휴일·재량 휴업일·방학 등) — 한 줄에 하나, <code>2026-12-25</code> 또는 <code>2026-12-29 ~ 2027-01-02</code></div>
   <textarea class="inp" id="so" rows="6">${esc(S.off.join('\n'))}</textarea>
   ${neisReady()?'<div class="row"><button class="btn" id="sn" type="button">🏫 나이스에서 휴업일 불러오기</button></div>':'<div class="small">선생님 설정에서 학교를 정하면 나이스 학사 일정의 휴업일을 불러올 수 있어요.</div>'}
   <div class="small">학기 날짜와 쉬는 날은 모든 반이 함께 써요.</div>
   <div class="row" style="justify-content:flex-end"><button class="btn" id="sc" type="button">취소</button><button class="btn pri" id="sk" type="button">저장</button></div>`,(B,close)=>{
   $('#sc',B).onclick=close;
   if($('#sn',B))$('#sn',B).onclick=async()=>{const s=$('#ss',B).value,e=$('#se',B).value;if(!s||!e||s>e){toast('시작과 끝 날짜를 먼저 정해 주세요');return}
    try{let got=[];let d=new Date(s+'T00:00');const end=new Date(e+'T00:00');
     while(d<=end){const y=d.getFullYear(),m=d.getMonth();const last=new Date(y,m+1,0);const to=last<end?last:end;
      const rows=await neisGet(new Date(d),new Date(to)).catch(()=>[]);
      rows.forEach(r=>{const w=String(r.AA_YMD||'');if(/휴업|공휴|방학/.test((r.SBTR_DD_SC_NM||'')+' '+(r.EVENT_NM||''))&&w.length===8)got.push(w.slice(0,4)+'-'+w.slice(4,6)+'-'+w.slice(6))});
      d=new Date(y,m+1,1)}
     const cur=lines($('#so',B).value);got=got.filter(x=>!cur.includes(x));$('#so',B).value=cur.concat(got).join('\n');toast(got.length?`쉬는 날 ${got.length}일을 넣었어요. 저장을 눌러 주세요`:'새로 넣을 쉬는 날이 없어요',3000)}
    catch(err){toast('불러오지 못했어요: '+err.message,3500)}};
   $('#sk',B).onclick=()=>{const s=$('#ss',B).value,e=$('#se',B).value;if(!s||!e||s>e){toast('시작 날짜가 끝 날짜보다 앞이어야 해요');return}
    const off=[];lines($('#so',B).value).forEach(l=>{const m=/(\d{4}-\d{2}-\d{2})(?:\s*[~-]\s*(\d{4}-\d{2}-\d{2}))?/.exec(l);if(!m)return;let d=new Date(m[1]+'T00:00');const z=new Date((m[2]||m[1])+'T00:00');let g=0;while(d<=z&&g++<400){off.push(ymd(d));d.setDate(d.getDate()+1)}});
    S.s=s;S.e=e;S.off=[...new Set(off)].sort();save();close();draw()}})};
 /* 인쇄: 과목마다 단원·차시·한 차시·날짜(A4) */
 const prt=()=>{const L=progSubs();let w=document.getElementById('pgP');if(!w){w=document.createElement('div');w.id='pgP';document.body.appendChild(w)}
  w.innerHTML=`<h2>교과 진도표 <small>${esc(curCls().name||'')} · ${md(S.s)} ~ ${md(S.e)} · ${md(ymd())} 기준</small></h2>`+L.filter(x=>x.units.length).map(x=>{const D=progDates(x),T=progTot(x);
   return `<section><h3>${esc(x.nm)} <small>${x.log.length} / ${T}차시 · 남은 수업 ${progLeft(x)}시간</small></h3><table><tr><th>단원</th><th>차시</th><th>한 차시</th><th>날짜</th><th>메모</th></tr>${x.units.map((u,j)=>`<tr><td>${esc(u.n)}</td><td>${+u.k||0}</td><td>${D[j].n}</td><td>${D[j].a?md(D[j].a)+(D[j].z&&D[j].z!==D[j].a?' ~ '+md(D[j].z):''):''}</td><td></td></tr>`).join('')}</table></section>`}).join('')+`<div class="ft">초등교사 홍지희 · 우리 반 교실</div>`;
  document.body.classList.add('hj-pprint');setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove('hj-pprint'),400)},60)};
 draw();return draw},{t:1});
/* 학생 명단(2026-12-29 선생님: '학생을 추가하거나 삭제하는 메뉴를 찾기 힘들다' — 선생님 설정 안에 있던 것을 도구로 꺼냄).
   기록은 모두 차례 번호(1~학생 수)로 남으므로, 명단이 바뀌면 rosterSet이 기록도 그 친구를 따라 옮김. L의 old = 바꾸기 전 차례(새 친구는 0) */
const rosterNow=()=>Array.from({length:N()},(_,i)=>({no:rno(i+1),nm:nmOf(i+1),old:i+1}));
const RSK=['count','names','nums','absent','done','doneLog','doneFin','sub','subFin','picked','boys','grpLast','books','seats','doneSheet','doneSheetUrl'];
let rsUndo=null;
function rosterSet(L){const n0=N(),snap={};RSK.forEach(k=>{if(DB[k]!==undefined)snap[k]=jcl(DB[k])});
 L=L.slice().sort((a,b)=>a.no-b.no);const to={};L.forEach((x,i)=>{if(x.old)to[x.old]=i+1});
 const mo=o=>{const r={};Object.keys(o||{}).forEach(k=>{if(to[k])r[to[k]]=o[k]});return r},ma=a=>(a||[]).map(n=>to[n]).filter(Boolean);
 let same=true;for(let n=1;n<=n0;n++)if(to[n]!==n)same=false;
 if(!same){const tk=t=>{['done','later','on'].forEach(k=>{if(t[k]&&typeof t[k]==='object')t[k]=mo(t[k])});if(Array.isArray(t.abs))t.abs=ma(t.abs)};
  ((DB.done&&DB.done.tasks)||[]).forEach(tk);((DB.sub&&DB.sub.items)||[]).forEach(tk);(DB.doneFin||[]).forEach(tk);(DB.subFin||[]).forEach(tk);
  Object.values(DB.doneLog||{}).forEach(R=>{((R&&R.tasks)||[]).forEach(tk);if(R&&Array.isArray(R.abs))R.abs=ma(R.abs)});
  if(DB.absent)DB.absent.list=ma(DB.absent.list);DB.picked=ma(DB.picked);if(DB.boys)DB.boys=ma(DB.boys);if(DB.grpLast)DB.grpLast=DB.grpLast.map(ma);DB.books=mo(DB.books);
  if(DB.seats)DB.seats.order=(DB.seats.order||[]).map(n=>to[n]||0);
  DB.doneSheet='';DB.doneSheetUrl=''}/* 시트는 줄마다 한 친구라 줄이 밀리면 옛 기록이 어긋남 → 다음 기록부터 새 시트 */
 if(DB.seats&&(DB.seats.order||[]).some(Boolean))L.forEach((x,i)=>{if(x.old)return;const S=DB.seats;let k=S.order.indexOf(0);if(k<0&&S.rows<10){k=S.order.length;S.rows++;for(let j=0;j<S.cols;j++)S.order.push(0)}if(k>=0)S.order[k]=i+1});
 DB.count=L.length;DB.nums='';DB.names=L.every((x,i)=>x.no===i+1&&!x.nm)?'':L.map(x=>x.no+'번'+(x.nm?' '+x.nm:'')).join('\n');save();
 return {snap,sheet:!same&&!!snap.doneSheet}}
/* 붙여 넣은 명단의 친구가 지금 명단의 누구인지: 이름이 같으면 그 친구, 아니면 번호가 같은 친구 */
function rosterMatch(L){const O=rosterNow(),used={},cnt={};O.forEach(o=>{if(o.nm)cnt[o.nm]=(cnt[o.nm]||0)+1});L=L.map(x=>({no:x.no,nm:x.nm,old:0}));
 L.forEach(x=>{const o=x.nm&&O.find(o=>!used[o.old]&&o.nm===x.nm&&(cnt[x.nm]===1||o.no===x.no));if(o){x.old=o.old;used[o.old]=1}});
 L.forEach(x=>{if(x.old)return;const o=O.find(o=>!used[o.old]&&o.no===x.no&&!(o.nm&&L.some(y=>y.nm===o.nm)));if(o){x.old=o.old;used[o.old]=1}});return L}
app('roster','teach','👥','학생 명단',b=>{rsUndo=null;
 const who=x=>x.no+'번'+(x.nm?' '+x.nm:'');
 const put=(L,msg)=>{const r=rosterSet(L);rsUndo={snap:r.snap,msg:msg+(r.sheet?' 구글 시트 기록은 다음부터 새 시트에 남아요.':'')};renderHome();draw()};
 const absH=()=>{const a=absentToday();return a.length?`오늘 결석 ${a.length}명 <span>${a.map(n=>esc(who({no:rno(n),nm:nmOf(n)}))).join(', ')}</span>`:'오늘 결석 없음'};
 const draw=()=>{const L=rosterNow(),ab=absentToday(),nx=Math.max(...L.map(x=>x.no))+1;b.innerHTML=`
 ${manyCls()?`<button class="btn" type="button" id="rcGo">${esc(curCls().name)}<span class="wl-v">바꾸기</span></button>`:''}<button class="btn" type="button" id="rcNew">반 더 만들기</button>${manyCls()?'':'<div class="small" id="rcT">여러 반을 가르치는 전담 선생님은 반을 만들어 골라 써요.</div>'}
 <form class="card" id="rsAdd" autocomplete="off"><div class="mid">학생 추가</div><div class="row"><input class="inp" id="ran" inputmode="numeric" maxlength="3" value="${nx}" aria-label="번호" style="width:4rem">번 <input class="inp" id="ram" maxlength="20" placeholder="이름 (비워도 돼요)" aria-label="이름" style="flex:1;min-width:8rem"></div><div class="row"><button class="btn pri" type="submit">추가</button></div></form>
 <div class="rs-many"><div class="row"><button class="btn" type="button" id="rmany">여러 명 한꺼번에 넣기</button></div><div class="small">엑셀·한글·구글 시트 명단도 여기에서 불러와요.</div></div>
 ${rsUndo?`<div class="rs-un" role="status"><span>${esc(rsUndo.msg)}</span><button class="btn" type="button" id="run">되돌리기</button></div>`:''}
 <h3 class="rs-h">${manyCls()?esc(curCls().name)+' ':''}모두 ${L.length}명</h3><p class="rs-ab" id="rsAb" role="status">${absH()}</p>
 <ul class="rs-l">${L.map((x,i)=>`<li class="${ab.includes(i+1)?'ab':''}"><input class="inp rs-no" data-no="${i}" inputmode="numeric" maxlength="3" value="${x.no}" aria-label="번호"><input class="inp rs-nm" data-nm="${i}" maxlength="20" value="${esc(x.nm)}" placeholder="이름 없음" aria-label="${x.no}번 이름"><button class="rs-a" type="button" data-ab="${i+1}" aria-pressed="${ab.includes(i+1)}" aria-label="${esc(who(x))} 결석">결석</button><button class="rs-x" type="button" data-rx="${i}" aria-label="${esc(who(x))} 삭제">삭제</button></li>`).join('')}</ul>
 <p class="small rs-tip">'결석'을 누르면 오늘만 뽑기, 모둠 짜기, 다했어요에서 빠지고, 다시 누르면 풀려요. 번호와 이름은 눌러서 바로 고칠 수 있고, 바꾸면 저절로 저장돼요. 명단은 이 기기의 브라우저에만 남아요(구글 드라이브 저장을 켰으면 내 드라이브에도). 여럿이 쓰는 기기에서는 실명 대신 번호나 별명을 권해요.</p>`;
  const noOf=(v,skip)=>{const n=/^\s*\d{1,3}\s*$/.test(v)?+v:-1;if(n<0){toast('번호는 숫자로 적어 주세요');return -1}if(L.some((x,i)=>i!==skip&&x.no===n)){toast(n+'번은 이미 있어요',2400);return -1}return n};
  $('#rsAdd',b).onsubmit=e=>{e.preventDefault();if(L.length>=40){toast('40명까지 넣을 수 있어요');return}const no=noOf($('#ran',b).value,-1);if(no<0)return;
   const x={no,nm:$('#ram',b).value.trim(),old:0};put([...L,x],who(x)+' 학생을 추가했어요.');$('#ram',b).focus()};
  $$('[data-ab]',b).forEach(y=>y.onclick=()=>{const n=+y.dataset.ab,A=absentToday().slice(),j=A.indexOf(n);if(j>=0)A.splice(j,1);else A.push(n);DB.absent={d:ymd(),list:A.sort((p,q)=>p-q)};save();
   y.setAttribute('aria-pressed',j<0);y.closest('li').classList.toggle('ab',j<0);$('#rsAb',b).innerHTML=absH();rsUndo=null;const u=$('.rs-un',b);if(u)u.remove()});
  if($('#rcGo',b))$('#rcGo',b).onclick=clsPick;$('#rcNew',b).onclick=clsNew;
  $$('[data-rx]',b).forEach(y=>y.onclick=()=>{if(L.length<2){toast('한 명은 있어야 해요');return}const i=+y.dataset.rx;put(L.filter((_,k)=>k!==i),who(L[i])+' 학생을 삭제했어요.')});
  $$('[data-nm]',b).forEach(y=>{y.onchange=()=>{L[y.dataset.nm].nm=y.value.trim();rosterSet(L);rsUndo=null;const u=$('.rs-un',b);if(u)u.remove()};
   y.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){const n=$(`[data-nm="${+y.dataset.nm+1}"]`,b);n?n.focus():y.blur()}}});
  $$('[data-no]',b).forEach(y=>y.onchange=()=>{const i=+y.dataset.no,no=noOf(y.value,i);if(no<0){y.value=L[i].no;return}const was=who(L[i]);L[i].no=no;put(L,`${was} 학생을 ${no}번으로 바꿨어요.`)});
  if($('#run',b))$('#run',b).onclick=()=>{RSK.forEach(k=>{if(rsUndo.snap[k]===undefined)delete DB[k];else DB[k]=rsUndo.snap[k]});rsUndo=null;save();renderHome();draw();toast('되돌렸어요')};
  $('#rmany',b).onclick=()=>modal(`<h3>여러 명 한꺼번에 넣기</h3><div class="note">한 줄에 한 명씩 <b>번호 이름</b>으로 적어요. 이름만 적거나 번호만 적어도 되고, <b>25</b>처럼 숫자 하나만 쓰면 1~25번이 돼요. 여기에 없는 친구는 명단에서 빠져요.</div>
   <textarea class="inp" id="rst" rows="9">${esc(rosterText())}</textarea>
   <div class="row"><label class="btn">엑셀·한글 파일<input type="file" id="rsf" accept=".xlsx,.xls,.csv,.txt,.hwpx,.hwp" hidden></label><input class="inp" id="rsu" placeholder="구글 시트 주소" style="flex:1;min-width:10rem"><button class="btn" id="rsg" type="button">불러오기</button></div>
   <div class="small">구글 시트는 '링크가 있는 모든 사용자 · 뷰어'로 공유해 주세요. 한글은 .hwpx만 읽을 수 있어요. 파일은 이 기기 안에서만 읽어요.</div>
   <div id="rp" class="rs-prev"></div><div class="row" style="justify-content:flex-end"><button class="btn" type="button" id="rc">취소</button><button class="btn pri" type="button" id="ro">저장</button></div>`,(B,close)=>{
    const read=()=>{const P=rosterParse($('#rst',B).value)||[],seen={},dup=new Set();P.forEach(x=>{if(seen[x.no])dup.add(x.no);seen[x.no]=1});$('#rp',B).innerHTML=`<b>${P.length}명</b>${dup.size?` <span style="color:#C9463B">번호가 겹쳐요: ${[...dup].join(', ')}</span>`:''}`;$('#ro',B).disabled=!P.length||dup.size>0;return P};
    $('#rst',B).oninput=read;read();
    const fill=P=>{if(!P.length){toast("명단을 찾지 못했어요. 첫 줄에 '번호'·'이름' 칸이 있는지 확인해 주세요",4000);return}$('#rst',B).value=rosterLines(P);read()};
    $('#rsf',B).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f)try{fill(await rosterFile(f))}catch(err){toast(err.message,5000)}};
    $('#rsg',B).onclick=async e=>{const u=$('#rsu',B).value.trim(),t=e.currentTarget;if(!u){toast('구글 시트 주소를 붙여 넣어 주세요');return}t.disabled=true;try{fill(await rosterSheet(u))}catch(err){toast(err.message,4500)}t.disabled=false};
    $('#rc',B).onclick=close;$('#ro',B).onclick=()=>{const P=read();close();put(rosterMatch(P),`명단을 ${P.length}명으로 바꿨어요.`)}})};
 draw();return ()=>{const a=document.activeElement;if($('#modal').hidden&&!(a&&b.contains(a)&&a.matches('input')))draw()}},{t:1});
app('settings','teach','⚙️','선생님 설정',b=>{
 const n=DB.neis;
 /* 학교 고르기 등으로 다시 그려도 아직 저장하지 않은 칸(제목·명단·비밀번호·학년·반 …)은 그대로 둠(2026-12-10 — 고르면 적던 명단이 사라지던 것) */
 b.classList.add('set-w');/* (2026-12-17 선생님: '메뉴 버튼이 너무 크다') 설정 창은 칸·단추를 작게 — CSS #win .set-w */
 const KEEP=['ti','pn','gr','cl','ky','ln','la','lo','wq','sq','clsNew'];
 const draw=()=>{const kept={},hd={};if(b.querySelector('#sv')){KEEP.forEach(k=>{const e=b.querySelector('#'+k);if(e)kept[k]=e.value});$$('[data-hd]',b).forEach(x=>hd[x.dataset.hd]=x.checked)}
  draw0();Object.entries(kept).forEach(([k,v])=>{const e=b.querySelector('#'+k);if(e&&e.value!==v)e.value=v});$$('[data-hd]',b).forEach(x=>{if(x.dataset.hd in hd)x.checked=hd[x.dataset.hd]})};
 /* 맨 위 안내 카드: 꼬리말에 있던 '이 기기에만 저장돼요'를 옮김(2026-12-26 선생님 요청) */
 const draw0=()=>{b.innerHTML=`
 <div class="card"><h3 style="margin:0">💾 적은 내용은 어디에 저장되나요?</h3>
  <ul class="small" style="margin:0;padding-left:1.2em;line-height:1.75"><li><b>${CL.on?'이 기기의 브라우저와 내 구글 드라이브에 저장돼요.':'이 기기의 브라우저에만 저장돼요.'}</b> 이 사이트를 만든 사람에게는 보내지 않아요.</li><li>${CL.on?'다른 컴퓨터에서도 같은 구글 계정으로 연결하면 똑같이 보여요.':"다른 컴퓨터에서도 보려면 아래 '구글 드라이브에 저장'을 켜세요."}</li><li>브라우저의 인터넷 사용 기록을 지우면 함께 지워질 수 있어요. 가끔 맨 아래 '파일로 내보내기'로 보관해 두세요.</li></ul>
  <div class="small"><a href="../class/privacy.html" target="_blank" rel="noopener">개인정보처리방침 보기</a></div></div>
 <div class="card"><h3 style="margin:0">🏷️ 우리 반</h3><div class="row"><label class="row">화면 제목 <input class="inp" id="ti" value="${esc(DB.title)}"></label></div></div>
 <div class="card"><h3 style="margin:0">🏫 반(클래스)</h3>
  <div class="small">전담 선생님은 반을 여러 개 만들어(예: 3-1, 3-2, 3-3) 반마다 <b>명단·다했어요·제출했어요·뽑기·모둠·자리·점수</b> 같은 기록을 따로 관리할 수 있어요. 시간표·안내·날씨·설정은 모든 반이 함께 써요. 반이 둘 이상이면 제목 아래 반 이름 단추로 바꿔요(선생님 모드).</div>
  <ul class="list">${DB.classes.map(c=>`<li><input class="inp cls-n" data-c="${c.id}" value="${esc(c.name)}" maxlength="20" style="width:10rem" aria-label="반 이름">${c.id===DB.cur?'<b class="small" style="margin-left:.5rem">지금 반</b>':`<button class="btn sm" type="button" data-go="${c.id}">이 반으로</button><button class="btn sm" type="button" data-del="${c.id}">지우기</button>`}</li>`).join('')}</ul>
  <div class="row"><input class="inp" id="clsNew" placeholder="새 반 이름 (여럿은 쉼표로: 3-1, 3-2, 3-3)" maxlength="200" style="flex:1;min-width:14rem"><button class="btn" id="clsAdd" type="button">＋ 반 만들기</button></div></div>
 <div class="card"><h3 style="margin:0">👥 학생 명단${manyCls()?` <span class="small">— ${esc(curCls().name)}</span>`:''}</h3>
  <div class="row"><span>지금 <b>${N()}명</b></span><button class="btn pri" type="button" data-open="roster">학생 추가·삭제</button><span class="small">첫 화면 맨 위 '학생 명단' 단추로도 열려요.</span></div></div>
 <div class="card"><h3 style="margin:0">🔒 선생님 비밀번호</h3><div class="row"><input class="inp" id="pn" type="password" value="${esc(DB.pin)}" placeholder="비워 두면 비밀번호 없이 열려요" autocomplete="new-password"></div>
  <div class="note">아이들이 실수로 설정을 바꾸지 않게 막는 정도의 잠금이에요. 중요한 정보를 지키는 보안 장치는 아니에요.</div></div>
 <div class="card"><h3 style="margin:0">🖥️ 화면 모드</h3><div class="row">${[['auto','자동'],['tv','교실 TV · 전자칠판 (크게)'],['dev','학생 크롬북 · 태블릿 (작게)']].map(([k,t])=>`<button class="btn ${DB.mode===k?'on':''}" data-md="${k}" type="button">${t}</button>`).join('')}</div></div>
 <div class="card"><h3 style="margin:0">🧩 메뉴 켜고 끄기</h3><div class="small">끈 메뉴는 학생 화면에서 보이지 않아요. (선생님 모드에서는 흐리게 보여요)</div>
  ${G.filter(g=>!g.t).map(g=>`<div style="margin-top:.5rem"><b class="disp">${g.nm}</b><div class="row">${ORDER.filter(id=>A[id].g===g.id).map(id=>`<label class="chip"><input type="checkbox" data-hd="${id}" ${DB.hidden[id]?'':'checked'}> ${A[id].ico} ${A[id].nm}</label>`).join('')}</div></div>`).join('')}</div>
 <div class="card"><h3 style="margin:0">📍 날씨 위치</h3>
  <div class="row"><span>지금 위치: <b>${esc(DB.loc.name)}</b></span>${n.school&&DB.loc.name!==n.schoolName?`<button class="btn sm" id="wn" type="button">🍚 나이스에 연결한 학교(${esc(n.schoolName)})로 맞추기</button>`:''}</div>
  <div class="row"><input class="inp" id="wq" placeholder="학교 이름으로 찾기 (예: 동일중앙초)" style="width:16rem"><button class="btn" id="ws" type="button">🔍 학교 찾기</button></div><div id="wr"></div>
  <details style="margin-top:.4rem"><summary class="small" style="cursor:pointer">직접 적기 (위도·경도)</summary>
  <div class="row"><input class="inp" id="ln" value="${esc(DB.loc.name)}" style="width:10rem"><label class="row">위도 <input class="inp" id="la" value="${DB.loc.lat}" style="width:7rem"></label><label class="row">경도 <input class="inp" id="lo" value="${DB.loc.lon}" style="width:7rem"></label></div></details>
  <div class="small">학교를 고르면 학교 주소로 위치를 찾아 그 동네 날씨·미세먼지를 보여 줘요. 처음 기본값은 부산 동구예요.</div></div>
 <div class="card"><h3 style="margin:0">🍚 나이스 연결 (급식·시간표·학사 일정)</h3>
  <div class="row nz-row"><input class="inp" id="sq" placeholder="학교 이름으로 찾기" style="width:13rem"><button class="btn" id="ss" type="button">🔍 찾기</button><span class="nz-dv"></span><label class="row">학년 <input class="inp" id="gr" value="${esc(n.grade)}" style="width:3.2rem" inputmode="numeric"></label><label class="row">반 <input class="inp" id="cl" value="${esc(n.cls)}" style="width:3.2rem" inputmode="numeric"></label><label class="row">인증키(선택) <input class="inp" id="ky" value="${esc(n.key)}" style="width:13rem"></label></div><div id="sr"></div>
  <div class="row"><span>선택한 학교: <b>${esc(n.schoolName||'없음')}</b> ${n.school?`(${esc(n.office)} / ${esc(n.school)})`:''}</span></div>
  <div class="row bf-set"><span>⏰ 우리 학교 시간: ${bellOk()?`<b>${bells().filter(x=>x.p).map(x=>x.p+'교시 '+hm0(x.st)+'~'+hm0(x.et)).slice(0,2).join(', ')} …</b> (${bells().filter(x=>x.p).length}교시)`:'<b style="color:#D2574B">아직 안 적었어요</b>'}</span><button class="btn ${bellOk()?'':'pri'}" id="bfs" type="button">${bellOk()?'✏️ 고치기':'⏰ 시간 입력'}</button><span class="small">학교마다 달라 나이스에서 불러올 수 없어요. 한 번만 적으면 돼요.</span></div>
  <div class="note">나이스 교육정보 개방 포털(open.neis.go.kr) 자료를 씁니다. 인증키가 없어도 적은 양은 불러올 수 있고, 포털에서 무료로 인증키를 받을 수 있어요. 학교 이름은 학생 화면에 나오지 않아요.</div></div>
 <div class="card"><h3 style="margin:0">☁️ 구글 드라이브에 저장 <span class="small">(여러 컴퓨터에서 같게)</span></h3><div class="small">구글로 로그인하면 이 반 자료를 <b>내 구글 드라이브</b>의 파일 하나(「우리 반 교실 자료 …json」)에 저절로 저장해요. 집·교실 등 다른 컴퓨터에서도 같은 계정으로 연결하면 똑같이 보여요. 이 사이트는 자기가 만든 그 파일만 볼 수 있고, 만든 사람을 포함해 다른 누구도 내 자료를 볼 수 없어요. 급식 캐시처럼 다시 받을 수 있는 것은 올리지 않아요.</div><div class="small" id="clst" style="font-weight:700;margin-top:.3rem"></div><div class="row">${CL.on?`<button class="btn pri" id="clsync" type="button">${tokOk()?'🔄 지금 맞추기':'🔑 다시 연결'}</button><button class="btn" id="cloff" type="button">연결 끊기</button>`:'<button class="btn pri" id="clon" type="button">구글로 로그인해 연결하기</button>'}</div><div class="small">팝업 창이 막혀 있으면 주소창 옆 알림에서 허용해 주세요. 연결을 끊어도 드라이브의 파일은 남아 있어요.</div></div>
 <div class="card"><h3 style="margin:0">💾 자료 백업</h3><div class="row"><button class="btn" id="ex" type="button">⬇️ 파일로 내보내기</button><label class="btn">⬆️ 파일 가져오기<input type="file" id="im" accept=".json,application/json" hidden></label><button class="btn" id="rs" type="button" style="color:#D2574B">🗑️ 모두 지우기</button></div>
  <div class="small">교실 TV에서 만든 설정을 내보내 다른 기기에서 가져오면 똑같이 쓸 수 있어요.</div></div>
 <div class="row"><button class="btn big pri" id="sv" type="button">💾 저장</button></div>`;
  $$('[data-md]',b).forEach(x=>x.onclick=()=>{DB.mode=x.dataset.md;save();applyMode();draw()});
  $('#bfs',b).onclick=()=>bellForm(draw);
  $('#ws',b).onclick=async()=>{const q=$('#wq',b).value.trim();if(!q)return;$('#wr',b).textContent='찾는 중…';
   try{const rows=await neis('schoolInfo',{SCHUL_NM:q});if(!rows.length)throw new Error('같은 이름의 학교가 없어요');$('#wr',b).innerHTML=schoolList(rows,'data-w');
    $$('[data-w]',b).forEach(x=>x.onclick=async()=>{x.disabled=true;x.textContent='위치 찾는 중…';if(!(await setWxSchool(rows[x.dataset.w],draw))){x.disabled=false;x.textContent='고르기'}})}
   catch(e){$('#wr',b).textContent='찾지 못했어요: '+e.message}};
  $('#wq',b).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#ws',b).click()};
  if($('#wn',b))$('#wn',b).onclick=async()=>{try{const rows=await neis('schoolInfo',{ATPT_OFCDC_SC_CODE:n.office,SD_SCHUL_CODE:n.school});if(rows[0])await setWxSchool(rows[0],draw)}catch(e){toast('학교 정보를 불러오지 못했어요')}};
  $('#sq',b).onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#ss',b).click()};
  $('#ss',b).onclick=async()=>{const q=$('#sq',b).value.trim();if(!q)return;$('#sr',b).textContent='찾는 중…';
   try{const rows=await neis('schoolInfo',{SCHUL_NM:q});$('#sr',b).innerHTML=`<ul class="list">${rows.slice(0,10).map((r,i)=>`<li><span class="grow">${esc(r.SCHUL_NM)} <span class="small">${esc(r.ORG_RDNMA||'')}</span></span><button class="btn sm" data-s="${i}" type="button">고르기</button></li>`).join('')}</ul>`;
    $$('[data-s]',b).forEach(x=>x.onclick=()=>{const r=rows[x.dataset.s];Object.assign(DB.neis,{office:r.ATPT_OFCDC_SC_CODE,school:r.SD_SCHUL_CODE,schoolName:r.SCHUL_NM});DB.mealCache={};save();draw();toast('학교를 정했어요');if(DB.loc.name==='부산 동구'||DB.loc.name==='우리 동네')setWxSchool(r,draw)})}
   catch(e){$('#sr',b).textContent='찾지 못했어요: '+e.message}};
  $$('.cls-n',b).forEach(x=>x.oninput=()=>{const c=DB.classes.find(y=>y.id===x.dataset.c);if(c){c.name=x.value.trim().slice(0,20)||c.name;save();clsChip()}});
  $$('[data-go]',b).forEach(x=>x.onclick=()=>clsGo(x.dataset.go));
  $$('[data-del]',b).forEach(x=>x.onclick=()=>{const c=DB.classes.find(y=>y.id===x.dataset.del);if(!c)return;if(!confirm(`'${c.name}' 반을 지울까요? 이 반의 명단과 기록이 모두 사라지고 되돌릴 수 없어요.`))return;DB.classes=DB.classes.filter(y=>y!==c);save();draw();clsChip()});
  $('#clsAdd',b).onclick=()=>{const v=$('#clsNew',b).value;if(!v.trim()){toast('새 반 이름을 적어 주세요');return}const k=clsAdd(v);toast(k?k+'개 반을 만들었어요':'이미 있는 이름이에요');draw();clsChip()};
  cloudUI();if($('#clon',b))$('#clon',b).onclick=()=>cloudConnect().then(()=>{if(curApp==='settings')draw()});
  if($('#clsync',b))$('#clsync',b).onclick=()=>(tokOk()?syncNow(true):cloudConnect()).then(()=>{if(curApp==='settings')draw()});
  if($('#cloff',b))$('#cloff',b).onclick=()=>{if(confirm('구글 드라이브 연결을 끊을까요? 이 컴퓨터의 자료와 드라이브 파일은 그대로 남아요.')){cloudOff();draw()}};
  $('#ex',b).onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(DB,null,1)],{type:'application/json'}));a.download='우리반교실-'+ymd()+'.json';a.click()};
  $('#im',b).onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const o=JSON.parse(t);if(typeof o!=='object')throw 0;DB=Object.assign(JSON.parse(JSON.stringify(DEF)),o);save();toast('가져왔어요');applyMode();draw();refresh()}catch(err){toast('파일을 읽지 못했어요')}})};
  $('#rs',b).onclick=()=>{if(confirm('이 기기에 저장된 우리 반 교실 자료를 모두 지울까요? 되돌릴 수 없어요.'+(CL.on?' (구글 드라이브 연결도 끊어요. 드라이브 파일은 남아요.)':''))){cloudOff();try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};
  $('#sv',b).onclick=()=>{DB.title=$('#ti',b).value.trim()||'우리 반 교실';DB.pin=$('#pn',b).value;
   $$('[data-hd]',b).forEach(x=>{if(x.checked)delete DB.hidden[x.dataset.hd];else DB.hidden[x.dataset.hd]=1});
   const la=parseFloat($('#la',b).value),lo=parseFloat($('#lo',b).value);if(isFinite(la)&&isFinite(lo)){if(la!==DB.loc.lat||lo!==DB.loc.lon)WX.t=0;DB.loc={name:$('#ln',b).value.trim()||'우리 동네',lat:la,lon:lo}}
   Object.assign(DB.neis,{grade:$('#gr',b).value.trim(),cls:$('#cl',b).value.trim(),key:$('#ky',b).value.trim()});save();toast('저장했어요');refresh();loadWx()}};draw()},{t:1});

/* 학생 화면 만들기(2026-12-29 선생님: '교사가 작업하는 거니까 우리 반 교실로'): 창이 아니라 share/index.html로 감 */
app('sshare','teach','📱','학생 화면 만들기',()=>{},{t:1,url:'../share/index.html'});

/* ===== 첫 화면 배치(2026-12-26 재디자인 '교실의 하루') =====
   위는 시계와 시간표 한 줄, 그 아래 때 고르기(MOM), 왼쪽은 그때 볼 것·오른쪽은 그때 쓰는 도구. 도구 그림은 class/img(art3d/). ICN은 선 아이콘 이름(build.py가 확인). */
const PIN=['board','pick','timer','done','signal','noise','groups','curtain'];
/* 묶음(2026-12-02 선생님 요청: '기록' 묶음 — 다했어요·제출했어요·독서 기록·알림장, 비슷한 것끼리) */
const LAYOUT={day:['notice','timetable','meal','weather','todo','calendar','homework','birthday'],class:['board','timer','goal','signal','noise','curtain','drill','links','qr'],
 team:['pick','groups','ladder','score','vote','dice'],rec:['done','submit','gdone','gsub','reading','thermo'],
 life:['roles','clean','seats','rules','mood','praise','ask','conflict','wash','safety'],play:['brain','quiz','twenty','wordchain','puzzle'],teach:['roster','sshare','work','prog','settings']};
const ICN={notice:'clipboard',weather:'cloudsun',timetable:'listnum',meal:'bowl',todo:'check',calendar:'calendar',homework:'file',birthday:'cake',
 board:'pencil',pick:'sparkle',timer:'timer',done:'hand',submit:'ocircle',signal:'traffic',noise:'vol',groups:'group',curtain:'eyeoff',
 score:'trophy',gdone:'hand',gsub:'ocircle',ladder:'ladder',vote:'ballot',dice:'dice',qr:'qr',goal:'target',links:'books',drill:'math',reading:'book',
 roles:'broom',rules:'scroll',seats:'rows',clean:'erase',thermo:'thermo',mood:'rainbow',praise:'mail',ask:'msg',conflict:'dove',
 brain:'brain',quiz:'help',twenty:'search',wordchain:'link',puzzle:'puzzle',wash:'drop',safety:'warn',work:'calendar',prog:'listnum',roster:'group',sshare:'phone',settings:'gear'};
(()=>{const all=[];Object.entries(LAYOUT).forEach(([g,ids])=>ids.forEach(id=>{if(A[id]){A[id].g=g;all.push(id)}}));
 ORDER.filter(id=>!all.includes(id)).forEach(id=>all.push(id));ORDER.splice(0,ORDER.length,...all)})();
/* 첫 화면 칸에는 짧은 이름(긴 이름은 title·창 제목에 그대로) */
const SHORT={gdone:'모둠 다했어요',gsub:'모둠 제출',groups:'모둠 짜기',vote:'투표',dice:'주사위',goal:'학습 문제',links:'수업자료실',homework:'알림장',
 notice:'안내판',weather:'날씨',todo:'할 일',thermo:'목표 온도계',ask:'질문함',conflict:'갈등 해결',wash:'손 씻기',safety:'안전 수칙',
 brain:'몸풀기 놀이',puzzle:'낱말 퍼즐'};
function icoHTML(id){const P=window.HJ_P||{},k=ICN[id];return P[k]?`<svg class="cl-li" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`:A[id].ico}

/* ===== 바탕화면 그리기 ===== */
/* 자주 쓰는 도구(2026-12-02 선생님 요청): 선생님이 넣고 뺌(DB.fav, 처음은 PIN), 아래 묶음에도 그대로 있음 */
const favs=()=>(Array.isArray(DB.fav)?DB.fav:PIN).filter(id=>A[id]&&!A[id].t);
function favEdit(){const cur=favs();
 modal(`<h3>⭐ 자주 쓰는 도구 고르기</h3><div class="note">'수업' 화면에 늘 둘 도구를 12개까지 골라요. '전체 도구'에도 그대로 있어요.</div>
 ${G.filter(g=>!g.t).map(g=>`<div style="margin-top:.4rem"><b class="disp">${g.nm}</b><div class="row">${ORDER.filter(id=>A[id].g===g.id&&!A[id].t).map(id=>`<label class="chip"><input type="checkbox" data-fv="${id}" ${cur.includes(id)?'checked':''}> ${esc(A[id].nm)}</label>`).join('')}</div></div>`).join('')}
 <div class="row" style="justify-content:space-between;margin-top:.6rem"><button class="btn" id="fr" type="button">처음대로</button><span class="row"><button class="btn" id="fc" type="button">취소</button><button class="btn pri" id="fo" type="button">저장</button></span></div>`,(B,c)=>{
  const lim=()=>{const on=$$('[data-fv]:checked',B).length;$$('[data-fv]',B).forEach(x=>{if(!x.checked)x.disabled=on>=12})};$$('[data-fv]',B).forEach(x=>x.onchange=lim);lim();
  $('#fc',B).onclick=c;$('#fr',B).onclick=()=>{DB.fav=null;save();c();refresh()};
  $('#fo',B).onclick=()=>{const pick=$$('[data-fv]:checked',B).map(x=>x.dataset.fv);DB.fav=ORDER.filter(id=>pick.includes(id));save();c();refresh()}})}
const pic=(id,c='rm-pic')=>`<img class="${c}" src="../class/img/${id}.webp" alt="" width="400" height="300" draggable="false">`;
/* 큰 이모지 자리에 넣는 입체 그림(없으면 이모지 그대로) */
const EP={'☀️':'w-sun','🌤️':'weather','⛅':'weather','☁️':'w-cloud','🌫️':'w-cloud','🌦️':'w-rain','🌧️':'w-rain','🌨️':'w-snow','❄️':'w-snow','⛈️':'w-storm','🌩️':'w-storm','🌈':'mood','🤫':'reading','🗣️':'pair','👥':'groups','🙌':'noise','✋':'signal','💬':'heart','👂':'conflict','🤝':'puzzle','🙋':'ask','🌟':'star','🎂':'birthday'};
const ep=(e,c)=>EP[e]?pic(EP[e],c):e;
/* 내용이 적은 도구는 오른쪽 아래 빈 곳에 그 도구 그림을 크게(글과 겹치면 숨김) */
const DECO=['todo','meal','weather','praise','ask','vote','wordchain','links','reading','homework','roles','clean','calendar','timetable','safety','thermo','curtain'];
function deco(){const W=$('#win'),b=$('#wb');if(!W||W.hidden||!curApp||document.body.classList.contains('rm'))return;let d=$('#rmDeco');if(!DECO.includes(curApp)||innerWidth<900){if(d)d.hidden=true;return}
 if(!d){d=document.createElement('img');d.id='rmDeco';d.alt='';W.appendChild(d)}const u='../class/img/'+curApp+'.webp';if(!d.src.endsWith(u.slice(2)))d.src=u;
 let y=0;[...b.children].forEach(x=>{const q=x.getBoundingClientRect();if(q.height)y=Math.max(y,x.classList.contains('row')&&x.lastElementChild?Math.min(q.bottom,x.lastElementChild.getBoundingClientRect().bottom):q.bottom)});
 const free=innerHeight-y-24,h=Math.min(free,innerHeight*.42);d.hidden=!!b.querySelector('.center:not([style*="flex:0"])')||h<innerHeight*.2;d.style.height=h+'px'}
if(window.MutationObserver)new MutationObserver(()=>{clearTimeout(deco.t);deco.t=setTimeout(deco,60)}).observe($('#wb'),{childList:true,subtree:true,characterData:true});addEventListener('resize',()=>deco());
/* 도구 창 = 왼쪽 벽(메뉴·설정) + 오른쪽 방(결과 하나만 크게) — 2026-12-27, 2026-12-29 선생님 '메뉴 재구조화하면서 정렬하기 · 세련된 디자인으로'.
   도구가 화면을 그리면(#wb가 바뀌면) 아래 표대로 단추와 칸을 벽(.wl)으로 옮김. 누르기는 옮겨도 그대로 됨.
   한 묶음 = [이름, 칸 수, 고르개…]. 칸 수 1~5는 가는 선으로 나눈 판(모든 줄의 왼쪽·오른쪽 끝이 같음 — 글이 안 들어가면 wallFit이 저절로 넓힘),
   't' 화면 고르기, 'p' 가장 중요한 단추, 'n' 안내 글, 'x' 그대로. 차례는 화면 고르기 → 정하는 것 → 고치기·기록 → 안내 글 */
const TB=".tabs [data-m],.tabs [data-t]";
const WALL={roster:[['반',1,'#rcGo','#rcNew'],['','n','#rcT'],['학생 추가','x','#rsAdd'],['',1,'#rmany'],['','n','.rs-many .small']],notice:[['',1,'#e']],weather:[['',1,'#r'],['등급 (㎍/㎥)','x','.wx-t'],['','n','.note']],
 timetable:[['','x','.card:not(.bf-ask)'],['고치기',2,'#et','#ep','#eb','#nt']],meal:[['',1,'#e'],['알레르기 번호','x','.alg']],todo:[['',2,'#e','#c']],calendar:[['','x','.card:has(>.mid)'],['일정',1,'#e','#ni']],
 pick:[['누구를 뽑을까요',3,'[data-pm]'],['',1,'label:has(#pn)','label:has(#ex)'],['명단',2,'#ab','#bo'],['뽑힌 차례','x','#hist'],['',1,'#rs'],['','n','.center>.small']],
 timer:[['','t',TB],['시간',4,'[data-s]','#cu'],['메모와 소리',1,'#tma','#tsb'],['','n','.center>.small']],signal:[['목소리 크기','t','.sg-b [data-i]']],noise:[['',1,'label:has(#rg)'],['','n','.note']],
 groups:[['','t',TB],['',1,'label:has(#gn)','#ab'],['','p','#go'],['발표 차례','x','.row:has(>.chip)'],['','n','.center>.small']],
 ladder:[['누구로 할까요',2,TB],['',1,'label:has(#ln)','#rf'],['아래 칸 채우기',2,'#pw','#po'],['사다리',2,'#hd','#nw']],score:[['',1,'label:has(#n)'],['',2,'#nm','#rs']],vote:[['',2,'#sh','#e','#rs']],
 dice:[['','t',TB],['주사위 개수',3,'[data-n]'],['',1,'#e']],curtain:[['가리기',2,'#all','#hide'],['',1,'#e','#bk']],qr:[['주소나 글','x','#u'],['','p','#go']],links:[['',1,'#e']],goal:[['교시마다','x','table'],['',1,'#e']],
 drill:[['','t',TB],['셈 고르기',2,'[data-pk]'],['',1,'label:has(#rt)','#e']],reading:[['기록 고치기',2,'#m','#g','#rs']],homework:[['','p','#e'],['지난 알림장','x','.card~.card']],
 roles:[['내 역할 찾기','x','#f'],['역할 돌리기',2,'#pv','#nx'],['',1,'#e']],rules:[['','t',TB],['',1,'#e']],thermo:[['',2,'#e','#rs'],['','n','.note']],
 seats:[['',2,'#sh','#v'],['책상 수',2,'label:has(#r)','label:has(#c)'],['',1,'#pr'],['','n','.small.t-only']],clean:[['',2,'#nx','#e']],birthday:[['','x','.card'],['',1,'#e']],
 mood:[['오늘 고른 수','x','.bars'],['',1,'#rs'],['','n','.note']],praise:[['칭찬 쓰기','x','#to','#m'],['','p','#s'],['','n','.card .small'],['',1,'#cl']],conflict:[['다섯 단계','t','[data-j]']],quiz:[['',1,'#e']],
 wordchain:[['',1,'#rs'],['','n','.note']],puzzle:[['주제',3,'[data-pt]'],['',1,'label:has(#pn)'],['',2,'#nw','#an','#e'],['','n','.note']],safety:[['','t',TB],['대피 경로',2,'#e','label:has(#im)','#dx'],['','n','.note']],
 done:[['과제',2,'#dnAdd','#dnDel'],['보이기, 가리기',5,'[data-h]'],['','x','.dn-wait'],['기록',2,'#dnRec','#dnLog']],submit:[['항목',2,'#sbAdd','#sbDel'],['기록',2,'#sbRec','#sbLog'],['','n','.sb-ops .small']],
 gdone:[['과제',2,'#gAdd','#gDel','#gNm'],['기록',2,'#gRec','#gLog'],['','n','.sb-ops .small']],gsub:[['항목',2,'#gAdd','#gDel','#gNm'],['기록',2,'#gRec','#gLog'],['','n','.sb-ops .small']]};
function wall(){const W=$('#win'),b=$('#wb');if(!W||W.hidden||!curApp||!W.classList.contains('side')||b.querySelector('.wl'))return;
 const L=document.createElement('div'),used=new Set(),P=[];L.className='wl';
 for(const [nm,c,...q] of WALL[curApp]||[]){const X=[];q.forEach(k=>$$(k,b).forEach(x=>{if(!used.has(x)){used.add(x);X.push(x)}}));if(X.length)P.push([nm,c,X])}
 for(const [nm,c,X] of P){const s=document.createElement('section'),g=document.createElement('div');s.className='wl-s';s.dataset.c=c;g.className='wl-g';
  if(nm){const h=document.createElement('h3');h.textContent=nm;s.append(h)}s.append(g);
  X.forEach(x=>{if(!x.classList.contains('t-only')&&x.closest('.t-only'))x.classList.add('t-only')});if(X.every(x=>x.classList.contains('t-only')))s.classList.add('t-only');
  X.forEach(x=>{let p=x.parentElement;g.append(x);while(p&&p!==b&&!p.children.length&&!p.textContent.trim()){const u=p.parentElement;p.remove();p=u}if(p&&p!==b&&p.classList.contains('row')&&!p.children.length)p.remove()});L.append(s)}
 $$('.dn-ops,.sb-ops,.ld-ctl',b).forEach(x=>x.remove()); /* 옮기고 남은 이름표 */
 if(L.children.length)b.prepend(L);wallTop()}
function wallTop(){const W=$('#win'),b=$('#wb');if(!W||W.hidden||!W.classList.contains('side'))return;const L=b.querySelector('.wl'),big=innerWidth>900;
 const put=()=>{W.style.setProperty('--wt',Math.round($('#wt').getBoundingClientRect().bottom)+'px');W.style.setProperty('--wb',Math.round(innerHeight-$('#wclk').getBoundingClientRect().top)+'px')};
 W.classList.remove('tight');W.style.removeProperty('--pic');put();if(!L)return;wallFit(L);if(!big)return;
 /* 자리가 모자라면 그림부터 줄이고, 그래도 모자라면 줄 높이를 줄임 — 단추가 눌리거나 잘리지 않게 */
 const over=()=>L.scrollHeight>L.clientHeight+1;for(const [h,t] of [[100],[72],[72,1],[48,1],[0,1]]){if(!over())break;W.style.setProperty('--pic',Math.min(h,innerHeight*.17)+'px');W.classList.toggle('tight',!!t);put();wallFit(L)}}
/* 칸 맞추기: 글이 안 들어가면 칸 수를 줄이고, 그래도 길면 한 줄을 다 쓰게. 줄 끝이 비면 마지막 칸을 늘려 오른쪽 끝을 맞춤 */
function wallFit(L){$$('.wl-s',L).forEach(s=>{const g=s.querySelector('.wl-g'),X=[...g.children].filter(x=>x.offsetParent);let c=s.dataset.c;if(c==='t')c=innerWidth>900?1:Math.min(3,X.length);c=+c;if(!c)return;c=Math.min(c,Math.max(1,X.length));
 const long=x=>x.scrollWidth>x.clientWidth+1,set=(n,w)=>{g.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;let col=0;X.forEach((x,i)=>{let k=w&&w.has(x)?n:1;if(col+k>n){X[i-1].style.gridColumn='span '+(n-col+(+X[i-1].dataset.sp||1));col=0}x.dataset.sp=k;x.style.gridColumn='span '+k;col=(col+k)%n;if(i===X.length-1&&col)x.style.gridColumn='span '+(k+n-col)})};
 for(;c>1;c--){set(c);const w=new Set(X.filter(long));if(!w.size)return;if(c<=2){set(c,w);return}}set(1)})}
new MutationObserver(wall).observe($('#wb'),{childList:true});addEventListener('resize',wallTop);if(document.fonts)document.fonts.ready.then(wallTop);
/* 교실에서 쓰는 때(2026-12-26 선생님 '메뉴 배치를 다르게 해도 괜찮아'): 때마다 크게 볼 것(show 첫째)과 도구(ids)가 다르고, 시각에 맞춰 저절로 바뀜.
   '수업'의 도구는 선생님이 고르는 자주 쓰는 도구(DB.fav). 도구는 여러 때에 겹쳐 넣어도 됨 — 종류별 묶음(G·LAYOUT)은 '전체 도구'와 도구 창의 '다른 도구'에. */
const MOM=[{id:'am',nm:'아침',show:['notice','todo','meal'],ids:['notice','weather','submit','mood','todo','roles','birthday','calendar']},
 {id:'class',nm:'수업',show:['now','notice','todo']},
 {id:'rest',nm:'쉬는 시간',show:['next','todo','notice'],ids:['brain','quiz','puzzle','twenty','wordchain','dice','ladder','conflict']},
 {id:'lunch',nm:'점심',show:['meal','todo','notice'],ids:['meal','wash','safety','reading','clean','weather']},
 {id:'end',nm:'마칠 때',show:['hw','todo','notice'],ids:['homework','clean','praise','thermo','reading','ask','calendar','gsub']},
 {id:'all',nm:'전체 도구',show:['notice','todo','meal']}];
function nowMom(){const d=new Date(),wd=d.getDay();if(wd<1||wd>5)return 'am';const n=nowInfo();if(n.after)return 'end';if(n.p)return 'class';if(n.cur)return /점심/.test(n.cur.n)?'lunch':/아침|조회/.test(n.cur.n)?'am':/종례|마침|청소/.test(n.cur.n)?'end':'rest';
 const m=d.getHours()*60+d.getMinutes(),B=bells();if(!B.length||m<B[0].s)return 'am';const i=B.findIndex(x=>x.s>m);return i>0&&B[i].s-B[i-1].e>=30?'lunch':'rest'}
let MM='',MA='';
/* 때가 바뀌면 저절로 넘어가고, 그 사이에는 선생님이 고른 것이 그대로 */
function autoMom(){const a=nowMom();if(a===MA)return;MA=a;MM=a;renderGroups()}
const momIds=k=>k==='class'?favs():(MOM.find(x=>x.id===k).ids||[]).filter(id=>A[id]);
const toolBtn=(id,cls)=>{const a=A[id],off=DB.hidden[id];return `<button class="${cls} ${off?'off t-only':''} ${a.t?'t-only':''}" data-open="${id}" type="button" title="${esc(a.nm)}">${pic(id,'')}<b>${SHORT[id]||a.nm}</b></button>`};
function renderGroups(){const el=$('#groups');if(PAGE==='work'||!el)return;if(!MM)MM=MA=nowMom();document.body.dataset.m=MM;
 const M=MOM.find(x=>x.id===MM),ids=MM==='all'?[]:momIds(MM),n=ids.filter(id=>isT()||!DB.hidden[id]).length,r=n>8?3:2;
 $$('#rmL>.rm-c').forEach(x=>{const i=M.show.indexOf(x.dataset.b);x.hidden=i<0;x.style.order=i;x.classList.toggle('lead',i===0)});
 el.innerHTML=`<div class="rm-dr" role="tablist" aria-label="지금은 언제인가요">${MOM.map(g=>`<button type="button" role="tab" data-drw="${g.id}" aria-selected="${g.id===MM}">${g.nm}${g.id===MA?'<small>지금</small>':''}</button>`).join('')}</div>
 ${MM==='all'?`<div class="rm-all">${moreTools()}</div>`:`<div class="rm-top" id="rmTop" role="tabpanel" aria-label="${M.nm}" data-r="${r}" style="--n:${Math.max(3,Math.ceil(n/r))}">${ids.map(id=>toolBtn(id,'rm-t')).join('')||'<p class="rm-no">선생님 모드에서 도구를 골라 넣어 주세요.</p>'}${MM==='class'?'<button class="rm-ed t-only" id="favEd" type="button">도구 고르기</button>':''}</div>`}`}
/* 창 위 막대의 '다른 도구' 그림판 */
function moreTools(){return G.map(g=>`<section class="${g.t?'t-only':''}"><h3>${g.nm}</h3><div>${ORDER.filter(id=>A[id].g===g.id).map(id=>toolBtn(id,'rm-m')).join('')}</div></section>`).join('')}
async function renderHome(){if(PAGE==='work'){renderWorkDash();return}document.title=DB.title;{const r=$('#rsb');if(r)r.innerHTML='<span>학생 명단</span> '+N()+'명'}$('#title').textContent=DB.title;clsChip();
 $('#w-notice').textContent=DB.notice||'';
 const ni=nowInfo(),B=bells().filter(x=>x.p),wd=new Date().getDay(),m=new Date().getHours()*60+new Date().getMinutes();
 const BO=bellOk();$('#w-tt').innerHTML=((wd>=1&&wd<=5)?B.filter(x=>subj(x.p)).map(x=>`<li class="${BO&&ni.p===x.p?'cur':BO&&m>=x.e?'past':''}"><span class="p">${x.p}교시${BO?`<small class="tm">(${hm0(x.st)}~${hm0(x.et)})</small>`:''}</span><b class="sj">${esc(subj(x.p))}</b></li>`).join('')||'<li class="small">시간표가 없어요</li>':'<li class="small">주말이에요</li>');$('#w-tt').classList.toggle('tm-on',BO);{const q=$('#w-tta');if(q){q.innerHTML=BO?'':'<button class="btn sm" type="button" id="ttAsk">⏰ 우리 학교 시간 입력 (한 번만)</button>';const k=$('#ttAsk');if(k)k.onclick=()=>bellForm()}}
 const nx=ni.p?{p:ni.p+1}:ni.next,ns=nx?subj(nx.p):'',pp=prepFor(ns);$('#w-prep').innerHTML=ns&&pp?`준비물<br><b>${esc(pp)}</b>`:'';$('#w-prep').hidden=!(ns&&pp);
 $('#w-next').textContent=nx&&ns?`${nx.p}교시 ${ns}`:'오늘 수업이 끝났어요';autoMom();
 const gp=ni.p||(ni.next&&ni.next.p);const gt=DB.goals.d===ymd()&&gp?DB.goals.p[gp]:'';$('#w-goal').innerHTML=gt?`학습 문제<br><b>${esc(gt)}</b>`:'';$('#w-goal').hidden=!gt;$('#w-nowh').textContent=ni.p?'지금':'다음 시간';$('#w-now').textContent=gp?`${gp}교시 ${subj(gp)}`:'수업이 없어요';
 {const h=(DB.hw||[]).find(x=>x.d===ymd());$('#w-hw').innerHTML=h?`<ol>${lines(h.t).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:'아직 쓰지 않았어요'}
 $('#w-todo').innerHTML=`<ul class="chk">${DB.todo.map((x,i)=>`<li><label><input type="checkbox" data-i="${i}" ${x.ok?'checked':''}><span class="${x.ok?'ok':''}">${esc(x.t)}</span></label></li>`).join('')||'<li class="small">없어요</li>'}</ul>`;
 $('#w-work').innerHTML=workHomeHTML();
 $$('#w-todo input').forEach(x=>x.onchange=()=>{DB.todo[x.dataset.i].ok=x.checked;save();renderHome()});
 const bd=bdayToday();$('#bday').hidden=!bd.length;if(bd.length)$('#bday').innerHTML=`🎂 오늘은 ${bd.map(x=>esc(x.who)).join(', ')}의 생일이에요! 축하해 주세요 🎉`;
 const h=new Date().getHours();$('#hello').textContent=h<9?'좋은 아침이에요! ☀️':h<12?'오늘도 반가워요! 😊':h<15?'오후도 힘내요! 💪':'오늘 하루도 수고했어요! 🌙';
 const k=ymd();$('#w-meal').innerHTML='<div class="small">불러오는 중…</div>';const o=await mealOf(k);$('#w-meal').innerHTML=mealHTML(o)}
/* 같은 기기의 다른 탭(첫 화면 오늘의 업무 등)에서 바꾸면 이 탭도 맞춤 — 드라이브에도 올림(2026-12-16 선생님 요청) */
window.addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;let o;try{o=JSON.parse(e.newValue)}catch(_){return}if(!o||typeof o!=='object')return;
 DB=o;for(const k in DEF) if(DB[k]===undefined) DB[k]=JSON.parse(JSON.stringify(DEF[k]));for(const k in DEF.work) if(DB.work[k]===undefined) DB.work[k]=JSON.parse(JSON.stringify(DEF.work[k]));
 try{refresh()}catch(_){}try{cloudDirty()}catch(_){}});
function refresh(){renderGroups();renderHome();if(curApp&&curRefresh)try{curRefresh()}catch(e){}}

/* ===== 창 열기 · 닫기 ===== */
/* 넓게 쓰는 도구는 위 막대, 나머지는 왼쪽 색 벽(2026-12-27 재디자인) */
const WIDEAPP=['board','settings','work','prog'];
var curApp=null,curClean=null,curRefresh=null;
function openApp(id){const a=A[id];if(!a)return;if((a.t&&!(id==='work'&&DB.work.home==='all')||DB.hidden[id])&&!isT()){toast('선생님 모드에서 열 수 있어요');location.hash='';return}
 if(a.url){location.replace(a.url);return}
 closeApp(true);curApp=id;const W=$('#win'),b=$('#wb');W.style.setProperty('--acc',G.find(g=>g.id===a.g).acc);{const m=$('#wmore');if(m){m.open=false;$('#wmoreP').innerHTML=moreTools()}}document.documentElement.classList.toggle('rm-big',a.g!=='teach');W.dataset.app=id;W.dataset.g=a.g;W.classList.toggle('side',document.body.classList.contains('rm')&&!WIDEAPP.includes(id));$('#wt').innerHTML=`${pic(id,'')}${esc(a.nm)}${manyCls()?` <span class="wt-cls">· ${esc(curCls().name)}</span>`:''}`;
 b.className='wbody';b.removeAttribute('style');b.onkeydown=null;b.innerHTML='';W.hidden=false;document.body.style.overflow='hidden';W.style.removeProperty('--wt');
 const r=a.render(b);curClean=typeof r==='function'&&['board','timer','noise','dice','brain','wash','timetable'].includes(id)?r:null;curRefresh=typeof r==='function'&&!curClean?r:null;wall();$('#wx').focus({preventScroll:true})}
function closeApp(silent){$('#modal').hidden=true;if(curClean)try{curClean()}catch(e){}curClean=null;curRefresh=null;curApp=null;$('#win').hidden=true;$('#wb').innerHTML='';document.body.style.overflow='';document.documentElement.classList.remove('rm-big');
 if('speechSynthesis' in window)speechSynthesis.cancel();if(!silent){renderHome()}}
function route(){const id=location.hash.slice(1);if(id&&A[id])openApp(decodeURIComponent(id));else if(curApp)closeApp()}
window.addEventListener('hashchange',route);
document.addEventListener('click',e=>{{const d=e.target.closest('[data-drw]');if(d){MM=d.dataset.drw;renderGroups();const x=$(`[data-drw="${MM}"]`);if(x)x.focus();return}const m=$('#wmore');if(m&&m.open&&!m.contains(e.target))m.open=false}if(e.target.closest('#favEd')){e.preventDefault();favEdit();return}
 {const sh=e.target.closest('[data-shide]');if(sh){e.preventDefault();e.stopPropagation();whideS()[sh.dataset.shide]=1;save();calRedraw();toast('이 사이트에서만 숨겼어요 (시트는 그대로예요)',2600);return}}
 {const ch=e.target.closest('[data-chide]'),ce=e.target.closest('[data-cedit]');if(ch){e.preventDefault();e.stopPropagation();calDelAsk(ch.dataset.chide);return}if(ce){e.preventDefault();e.stopPropagation();calEditG(ce.dataset.cedit);return}}const o=e.target.closest('[data-open]');if(o){e.preventDefault();const u=(A[o.dataset.open]||{}).url;if(u&&isT())location.href=u;else location.hash=o.dataset.open;return}
 const ed=e.target.closest('[data-edit]');if(ed){if(ed.dataset.edit==='notice')editText('오늘의 안내',DB.notice,v=>DB.notice=v);else editTodo()}});
$('#wx').onclick=()=>{if(location.hash.length>1)location.hash='';else closeApp()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#modal').hidden){$('#modal').hidden=true;return}if(curApp)location.hash=''}});
$('#wfs').onclick=()=>fsToggle();$('#fsb').onclick=()=>fsToggle();

/* ===== 선생님 모드 ===== */
function setTeacher(on){document.body.classList.toggle('teacher',on);$('#tb').textContent=on?'🔓 선생님 모드 끄기':'🔒 선생님';$('#tb').title=on?'선생님 모드 끄기':'선생님 모드 켜기';try{sessionStorage.setItem('hj-class-t',on?'1':'')}catch(e){}refresh()}
function askTeacher(then){if(!DB.pin){setTeacher(true);then();return}askText('선생님 비밀번호',v=>{if(v===DB.pin){setTeacher(true);then()}else toast('비밀번호가 달라요')},{type:'password'})}
$('#tb').onclick=()=>{if(isT()){setTeacher(false);return}askTeacher(()=>{if(!DB.pin)toast('선생님 모드예요. ✏️ 단추로 내용을 고칠 수 있어요',2600)})};
/* 위 막대의 '학생 명단'(2026-12-29 선생님: 학생을 추가·삭제하는 메뉴를 찾기 힘들다): 선생님 모드가 아니어도 보이고, 누르면 선생님 모드를 켜며(비밀번호가 있으면 묻고) 바로 엶 */
if($('#rsb'))$('#rsb').onclick=()=>{const go=()=>location.hash='roster';isT()?go():askTeacher(go)};
if($('#ssb'))$('#ssb').onclick=()=>{const go=()=>location.href=A.sshare.url;isT()?go():askTeacher(go)};
function applyMode(){const h=document.documentElement;h.classList.toggle('m-tv',DB.mode==='tv');h.classList.toggle('m-dev',DB.mode==='dev')}

/* ===== 시계 ===== */
function tick(){const d=new Date(),t=pad(d.getHours())+':'+pad(d.getMinutes());$('#clk').textContent=t;$('#wclk').textContent=t;
 $('#dt').innerHTML=`<b>${d.getMonth()+1}월 ${d.getDate()}일 ${DAYS[d.getDay()]}요일</b>${d.getFullYear()}년`;{const ni=nowInfo();$('#nowc').textContent='🔔 '+(ni.p?'지금 ':'')+ni.txt;const nc=$('#nextc');let nx=ni.next;if(!nx&&ni.cur){const B=bells();nx=B.slice(B.indexOf(B.find(x=>x.s===ni.cur.s))+1).find(x=>x.p)}const ns=nx&&nx.p?subj(nx.p):'';if(nc){if(nx&&nx.p&&!(ni.txt.indexOf('다음')>=0)){nc.innerHTML='다음 <b>'+nx.p+'교시'+(ns?' · '+esc(ns):'')+'</b> '+nx.st;nc.hidden=false}else nc.hidden=true}}
 const tc=$('#tmc');if(T.run||(T.left===0&&T.dur&&Date.now()-(T.endT||0)<20000)){const l=tLeft();tc.hidden=false;tc.textContent='⏱ '+fmt(l);tc.classList.toggle('end',l<=0);
  if(T.run&&l<=0)timerEnd()}else tc.hidden=true}
let lastMin=-1;setInterval(()=>{tick();const m=new Date().getMinutes();if(m!==lastMin){lastMin=m;if(!curApp)renderHome()}},1000);

/* ===== 시작 ===== */
applyMode();try{if(sessionStorage.getItem('hj-class-t')==='1'&&!DB.pin)document.body.classList.add('teacher')}catch(e){}
if(PAGE==='work'&&!DB.pin)document.body.classList.add('teacher');
if(isT()){$('#tb').textContent='🔓 선생님 모드 끄기';$('#tb').title='선생님 모드 끄기'}
renderGroups();renderHome();tick();loadWx();route();
loadWork().then(()=>{if(!curApp)renderHome();calDelHash()});setInterval(()=>loadWork().then(()=>{if(!curApp)renderHome()}),31*60e3);
$('#cloudc').onclick=()=>{tokOk()?syncNow(true):cloudConnect()};cloudUI();if(CL.on&&tokOk())syncNow();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()});setInterval(()=>syncNow(),5*60e3);
window.HJ={A,ORDER,DB:()=>DB};
