/* 화면: 고르기 → 계획 → 만들기 → 고치기 → 작품 카드 */
const KEY='hj-g4planetmake-v1',$=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[].slice.call((r||document).querySelectorAll(s));
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const jo=(w,a,b)=>w+((w.charCodeAt(w.length-1)-44032)%28?a:b);
let DB={};try{DB=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
DB=Object.assign({cur:'',st:'pick',pv:0,mk:0,flat:0,P:{}},DB);
let memPhoto={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){const c=JSON.parse(JSON.stringify(DB));for(const k in c.P)if(c.P[k].photo){memPhoto[k]=c.P[k].photo;delete c.P[k].photo}try{localStorage.setItem(KEY,JSON.stringify(c))}catch(_){}flash('사진이 커서 이 화면을 닫으면 사진만 지워져요.')}}
const P=()=>DB.P[DB.cur]||(DB.P[DB.cur]={surf:[],kit:{},ck:{}});
const cmOf=id=>{const v=+((DB.P[id]||{}).cm);return v>=6&&v<=30?v:PL[id].cm};
const ST=[['pick','고르기'],['plan','계획하기'],['make','만들기'],['fix','고치기'],['card','작품 카드']];
let sel=DB.cur||'',msg='';
function flash(t){const f=$('#ggFlash');f.textContent=t;f.hidden=false;clearTimeout(flash.t);flash.t=setTimeout(()=>f.hidden=true,3200)}
const canGo=s=>s==='pick'||!!DB.cur;
function go(s){if(!canGo(s)){flash('먼저 만들 행성을 골라요.');return}DB.st=s;msg='';save();render();const h=$('#ggH');if(h)h.focus({preventScroll:true});if(innerWidth<821)scrollTo(0,0)}

/* ── 지금 장면 ── */
function spec(){const s=DB.st,id=DB.cur;
 if(s==='pick')return[{k:'line',id:sel,mats:1},'line'];
 if(s==='plan'){const p=P(),v=DB.pv;
  if(v===0)return[id==='ea'?{k:'line',id:p.size==='5'?'ea':''}:{k:'size',pid:id,pick:p.size||'',ok:p.size===PL[id].sz},'size'+id];
  if(v===1)return[{k:'mat',pick:p.mat||'',ok:p.mat===PL[id].m},'mat'];
  if(v===2)return[{k:'surf',pick:p.surf},'surf'];
  return[{k:'kit',id,on:KIT[id].map((q,i)=>!!p.kit[i])},'kit'+id]}
 if(s==='make'){const S=steps(id),t=S[Math.min(DB.mk,S.length-1)];const o={k:t.k==='air'?'gap':t.k,id,i:Math.min(DB.mk,S.length-1),ms:t.ms};if(t.k==='gap'||t.k==='air'){o.cm=cmOf(id);o.air=t.k==='air'?1:0}return[o,'mk'+id+t.id]}
 if(s==='fix')return[{k:'line',id,mats:0},'fix'];
 return null}
const use3=()=>!DB.flat&&G3.state==='ok';
function scene(){const q=spec(),el=$('#ggScene');document.documentElement.classList.toggle('gg-noscene',!q);if(!q)return;
 const on=use3();el.classList.toggle('gg-3on',on);$('#ggFlat').innerHTML=on?'':FL.scene(Object.assign({done:1},q[0]),{t:title()});
 const fl=$('#ggFlat');fl.style.top=fl.style.bottom='';if(!on&&matchMedia('(min-width:821px)').matches){const t=el.getBoundingClientRect(),z=t.height/el.clientHeight||1;fl.style.top=($('#ggHead').getBoundingClientRect().bottom-t.top)/z+14+'px';fl.style.bottom=(t.bottom-$('#ggDock').getBoundingClientRect().top)/z+14+'px'}
 if(on){G3.w.tone(isDark()?'dk':'lt');G3.w.show(Object.assign({},q[0]),q[1])}else G3.need();
 const fb=$('#ggFlatB');fb.hidden=G3.state!=='ok';$('span',fb).textContent=DB.flat?'입체로 보기':'평면 그림';
 const mk=DB.st==='make';$('#ggRe').hidden=!(mk&&on&&!RM);$('#ggTurn').hidden=!(on&&mk&&['paint','roll','tie','fit','stand','put'].indexOf(q[0].k)>=0)}
const isDark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};

/* ── 글 ── */
let T0='';const title=()=>T0;
const btn=(a,t,c,x)=>'<button type="button" class="gg-b '+(c||'')+'" data-a="'+a+'"'+(x||'')+'>'+t+'</button>';
const pri=(a,t,dis)=>btn(a,'<span>'+t+'</span>'+I.next,'gg-pri',dis?' disabled':'');
const back=()=>btn('back',I.prev+'<span>이전</span>','gg-txt');
const seg=(a,opts,v)=>'<div class="gg-seg" role="group">'+opts.map(o=>'<button type="button" data-a="'+a+'" data-v="'+o[0]+'" aria-pressed="'+(v===o[0])+'">'+o[1]+'</button>').join('')+'</div>';
function view(){const s=DB.st,id=DB.cur,Q=PL[id],p=id?P():null;let h={t:'',n:'',b:'',f:''};
 if(s==='pick'){h.t='어떤 행성을 만들까요?';h.n='';const q=PL[sel];h.b=q?'<div class="gg-say"><b class="gg-big">'+q.n+'</b><p>'+q.f+' '+q.f2+'</p></div><p class="gg-mat">'+MAT[q.m]+(q.m==='ball'?'으로 만들어요.':q.m==='loon'?'으로 만들어요.':'로 만들어요.')+'</p>':'<div class="gg-say"><b class="gg-big">만들 행성을 눌러 골라요</b><p>모둠 친구 여덟 명이 하나씩 맡아요. 그림은 크기의 차례만 나타냈어요.</p></div>';h.f=pri('start',q?q.n+' 만들기':'행성 만들기',!q)}
 else if(s==='plan'){const v=DB.pv;h.k='계획하기 '+(v+1)+' / 4';
  if(v===0){if(id==='ea'){h.t='지구는 큰 것부터 몇째일까요?';h.b=seg('size',[['3','셋째'],['5','다섯째'],['7','일곱째']],p.size)+m(p.size&&(p.size==='5'?'맞아요. 지구 모형이 다른 모형의 크기를 정하는 기준이에요.':'목성부터 차례대로 다시 세어 봐요.'),p.size==='5');h.f=back()+pri('nx','이어서',p.size!=='5')}
   else{h.t=Q.n+' 모형은 지구 모형보다 어떻게 만들까요?';const ok=p.size===Q.sz;h.b=seg('size',[['small','더 작게'],['big','더 크게']],p.size)+m(p.size&&(ok?'맞아요. '+jo(Q.n,'은','는')+' 지구보다 '+(Q.sz==='small'?'작아요.':'커요.')+' 크기의 차례만 맞으면 돼요.':'크기 차례를 떠올려 봐요. 목성, 토성, 천왕성, 해왕성, 지구, 금성, 화성, 수성 차례예요.'),ok);h.f=back()+pri('nx','이어서',!ok)}}
  if(v===1){const ok=p.mat===Q.m;h.t='무엇으로 '+Q.n+' 모형을 만들까요?';h.b=seg('mat',[['clay','수지 점토'],['ball','탁구공'],['loon','투명한 둥근 풍선']],p.mat)+m(p.mat&&(ok?{clay:'좋아요. 점토는 탁구공보다 작게 빚을 수 있어요.',ball:'좋아요. 탁구공을 지구 모형의 크기로 정해요.',loon:'좋아요. 풍선은 탁구공보다 크게 만들 수 있어요.'}[p.mat]:{clay:Q.sz==='big'?'크게 빚으면 점토가 많이 들어요. 다른 재료를 골라요.':'다른 모형의 기준이 될 둥근 공을 골라요.',ball:'탁구공은 지구 모형으로 써요. 다른 재료를 골라요.',loon:Q.sz==='small'?'풍선으로는 지구 모형보다 작게 만들기 어려워요.':'풍선은 큰 행성을 만들 때 써요.'}[p.mat]),ok);h.f=back()+pri('nx','이어서',!ok)}
  if(v===2){h.t=Q.n+'의 특징을 무엇으로 나타낼까요?';h.n=note('','특징',Q.f+(Q.faint?' 희미한 고리도 있지만 사진에서는 잘 보이지 않아요.':''));h.b='<div class="gg-seg" role="group">'+SURF.map(o=>'<button type="button" data-a="surf" data-v="'+o[0]+'" aria-pressed="'+(p.surf.indexOf(o[0])>=0)+'">'+o[1]+'</button>').join('')+'</div><label class="gg-in"><span>나타낼 방법</span><input type="text" data-f="how" maxlength="60" value="'+esc(p.how)+'" placeholder="무엇으로 어떻게 나타낼지 써요"></label>';h.f=back()+pri('nx','이어서',!(p.surf.length&&(p.how||'').trim()))}
  if(v===3){const K=KIT[id],n=K.filter((q,i)=>p.kit[i]).length;h.t='준비물을 챙겨요';h.b='<div class="gg-kit">'+K.map((q,i)=>'<button type="button" role="checkbox" aria-checked="'+!!p.kit[i]+'" data-a="kit" data-v="'+i+'"><i>'+I.ok+'</i>'+q[1]+'</button>').join('')+'</div>';h.f=back()+(n===K.length?pri('nx','만들기 시작'):btn('all','모두 챙겼어요','gg-txt')+pri('nx','만들기 시작'))}}
 else if(s==='make'){const S=steps(id),i=Math.min(DB.mk,S.length-1),t=S[i];h.k=Q.n+' 만들기 '+(i+1)+' / '+S.length;h.t=t.d;h.big=1;h.n=note('care','조심해요',t.c+(t.csrc?SRC:''));
  h.b='<div class="gg-prog" aria-hidden="true">'+S.map((q,j)=>'<i class="'+(j<i?'d':j===i?'n':'')+'"></i>').join('')+'</div><div class="gg-say"><b class="gg-big">'+(i+1)+'. '+t.t+'</b><p>'+t.tip+(t.src?SRC:'')+'</p></div>'+(t.cm?'<label class="gg-cm"><span>책상 사이</span><button type="button" data-a="cm" data-v="-1" aria-label="1 cm 줄이기">－</button><input type="number" inputmode="numeric" min="6" max="30" data-f="cm" value="'+cmOf(id)+'" aria-label="책상 사이의 거리(cm)"><button type="button" data-a="cm" data-v="1" aria-label="1 cm 늘리기">＋</button><b>cm</b></label>':'')+(t.ringp?btn('pring',I.print+'<span>고리 도안 인쇄</span>','gg-txt gg-lnk'):'');
  h.f=back()+pri('nx',i===S.length-1?'살펴보기':'이어서')}
 else if(s==='fix'){const C=[['ord','여덟 모형이 크기 차례대로 놓였나요?'],['fea',Q.ck],['own','어떤 특징을 나타냈는지 말할 수 있나요?']];h.t='완성한 모형을 살펴보고 고쳐요';h.b='<div class="gg-cks">'+C.map(q=>'<div class="gg-ck"><span>'+q[1]+'</span>'+'<div class="gg-seg gg-sm" role="group" aria-label="'+q[1]+'"><button type="button" data-a="ck" data-k="'+q[0]+'" data-v="y" aria-pressed="'+(p.ck[q[0]]==='y')+'">네</button><button type="button" data-a="ck" data-k="'+q[0]+'" data-v="n" aria-pressed="'+(p.ck[q[0]]==='n')+'">고칠래요</button></div></div>').join('')+'</div><label class="gg-in"><span>고칠 점</span><input type="text" data-f="fix" maxlength="60" value="'+esc(p.fix)+'" placeholder="고친 곳이나 고칠 곳을 써요"></label>';h.f=back()+pri('nx','작품 카드 쓰기')}
 return h}
const SRC=' <small class="gg-src">(이 자료)</small>';
const m=(t,ok)=>t?'<p class="gg-msg'+(ok?' ok':'')+'" role="status">'+(ok?I.ok:'')+'<span>'+t+'</span></p>':'';
const note=(c,k,t)=>'<p class="gg-note '+c+'">'+(c?I.care:'')+'<b>'+k+'</b><span>'+t+'</span></p>';

function tabs(){const i=ST.findIndex(q=>q[0]===DB.st);$('#ggTabs').innerHTML=ST.map((q,j)=>'<button type="button" data-a="tab" data-v="'+q[0]+'"'+(j===i?' aria-current="step"':'')+(canGo(q[0])?'':' disabled')+'><i>'+(j+1)+'</i>'+q[1]+'</button>').join('')}
function render(){tabs();const card=DB.st==='card';$('#ggWork').hidden=card;$('#ggCard').hidden=!card;document.documentElement.classList.toggle('gg-card',card);
 if(card){scene();cardView();return}
 const h=view();T0=h.t;const H=$('#ggH');H.textContent=h.t;H.parentNode.classList.toggle('gg-mk',!!h.big);$('#ggK').textContent=h.k||'';$('#ggK').hidden=!h.k;$('#ggN').innerHTML=h.n;
 const keep=document.activeElement&&document.activeElement.dataset&&document.activeElement.closest&&document.activeElement.closest('#ggDock')?[document.activeElement.dataset.a,document.activeElement.dataset.v,document.activeElement.dataset.k]:null;
 $('#ggB').innerHTML=h.b;$('#ggF').innerHTML=h.f;$('#ggDock').dataset.s=DB.st+(DB.st==='plan'?DB.pv:'');if(keep&&keep[0]){const e=$$('#ggDock [data-a="'+keep[0]+'"]').filter(x=>x.dataset.v===keep[1]&&x.dataset.k===keep[2])[0];if(e)e.focus({preventScroll:true})}
 scene()}

/* ── 작품 카드 ── */
function cardView(){const id=DB.cur,Q=PL[id],p=P(),ph=p.photo||memPhoto[id];
 const F=(k,l,ph2,n)=>'<label class="gg-cf'+(n>1?' gg-ar':'')+'"><span>'+l+'</span>'+(n>1?'<textarea data-f="'+k+'" rows="'+n+'" maxlength="140" placeholder="'+ph2+'">'+esc(p[k])+'</textarea>':'<input type="text" data-f="'+k+'" maxlength="30" value="'+esc(p[k])+'" placeholder="'+ph2+'">')+'</label>';
 $('#ggCard').innerHTML='<div class="gg-ch"><h1 id="ggH2" tabindex="-1">작품 카드를 써요</h1><div class="gg-cb">'+btn('back',I.prev+'<span>이전</span>','gg-txt')+btn('phow',I.print+'<span>만드는 방법 한 장</span>','gg-txt')+btn('pcard',I.print+'<span>작품 카드 인쇄</span>','gg-pri')+'</div></div>'+
 '<article class="gg-paper"><header><small>태양계 행성 모형</small><h2>'+Q.n+'</h2><p>'+MAT[Q.m]+'</p></header><div class="gg-ph'+(ph?' has':'')+'">'+(ph?'<img alt="내가 만든 '+Q.n+' 모형 사진" src="'+ph+'">':(use3()?(G3.w.tone(isDark()?'dk':'lt'),'<img alt="" src="'+G3.w.shot(id,1000,720)+'">'):'<svg viewBox="-150 -110 300 220" aria-hidden="true">'+FL.any(id,id==='sa'?66:92)+'</svg>'))+'</div><div class="gg-phb"><label class="gg-b gg-txt gg-file">'+I.cam+'<span>'+(ph?'사진 바꾸기':'작품 사진 넣기')+'</span><input type="file" accept="image/*" id="ggFile"></label>'+(ph?btn('noph',I.x+'<span>사진 빼기</span>','gg-txt'):'')+'<p><span class="gg-ib">얼굴이 나오지 않게 모형만 찍어요.</span> <span class="gg-ib">사진은 이 기기에만 있어요.</span></p></div><div class="gg-cfs">'+
  F('maker','만든 사람','이름이나 번호')+F('mats','쓴 재료',KIT[id].filter(q=>['paper','sciglue','glove','tape','pump'].indexOf(q[0])<0).map(q=>q[1]).join(', '))+F('feat','내가 나타낸 특징','예: 무엇을 어떻게 나타냈어요',2)+F('praise','친구가 찾은 잘된 점','다른 친구가 써 줘요',2)+'</div></article>';
 }
function photo(f){if(!f)return;if(!/^image\//.test(f.type)){flash('그림 파일을 골라요.');return}const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);P().photo=c.toDataURL('image/jpeg',.82);URL.revokeObjectURL(u);save();cardView()};im.onerror=()=>{URL.revokeObjectURL(u);flash('이 사진은 열 수 없어요. 다른 사진을 골라요.')};im.src=u}

/* ── 누르기 ── */
function nx(){const s=DB.st,id=DB.cur;if(s==='plan'){if(DB.pv<3){DB.pv++;save();render()}else{DB.mk=0;go('make')}}else if(s==='make'){if(DB.mk<steps(id).length-1){DB.mk++;save();render()}else go('fix')}else if(s==='fix')go('card')}
function bk(){const s=DB.st;if(s==='plan'){if(DB.pv>0){DB.pv--;save();render()}else go('pick')}else if(s==='make'){if(DB.mk>0){DB.mk--;save();render()}else{DB.pv=3;go('plan')}}else if(s==='fix'){DB.mk=steps(DB.cur).length-1;go('make')}else if(s==='card')go('fix')}
const A={pl(v){pick(v)},tab(v){if(v==='make'&&DB.st!=='make'&&DB.mk>=99)DB.mk=0;go(v)},start(){if(!sel)return;if(DB.cur!==sel){DB.cur=sel;DB.pv=0;DB.mk=0}P();go('plan')},nx,back:bk,
 size(v){P().size=v;save();render()},mat(v){P().mat=v;save();render()},surf(v){const a=P().surf,i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);save();render()},
 kit(v){const k=P().kit;k[v]=k[v]?0:1;save();render()},all(){KIT[DB.cur].forEach((q,i)=>P().kit[i]=1);save();render()},
 ck(v,b){P().ck[b.dataset.k]=v;save();render()},cm(v){P().cm=Math.max(6,Math.min(30,cmOf(DB.cur)+ +v));save();render()},
 noph(){delete P().photo;delete memPhoto[DB.cur];save();cardView()},pcard(){PR.card()},phow(){PR.how(DB.cur)},pring(){PR.ringAsk()}};
function pick(v){const s=DB.st;if(s==='pick'){sel=sel===v&&false?'':v;render()}else if(s==='plan'){if(v.indexOf('kit')===0)A.kit(v.slice(3));else if(DB.pv===0&&DB.cur!=='ea')A.size(v);else if(DB.pv===1)A.mat(v);else if(DB.pv===2)A.surf(v)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){if(A[b.dataset.a])A[b.dataset.a](b.dataset.v,b);return}const mn=e.target.closest('[data-menu]');$$('.gg-pop').forEach(p=>{const o=mn&&mn.dataset.menu===p.id&&p.hidden;if(e.target.closest('.gg-pop')===p)return;p.hidden=!o;const q=$('[data-menu="'+p.id+'"]');if(q)q.setAttribute('aria-expanded',o?'true':'false')})});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.f;if(!k||!DB.cur)return;if(k==='cm'){const v=+e.target.value;if(v>=6&&v<=30){P().cm=v;save();scene()}return}P()[k]=e.target.value;save();if(k==='how'){const p=P(),b=$('#ggF .gg-pri');if(b)b.disabled=!(p.surf.length&&p.how.trim())}});
document.addEventListener('change',e=>{if(e.target.id==='ggFile')photo(e.target.files[0]);if(e.target.dataset&&e.target.dataset.f==='cm')e.target.value=cmOf(DB.cur)});
document.addEventListener('keydown',e=>{const gb=e.target.closest&&e.target.closest('g[data-a]');if(gb&&(e.key==='Enter'||e.key===' ')){e.preventDefault();A[gb.dataset.a](gb.dataset.v);const q=$('g[data-v="'+gb.dataset.v+'"]');if(q)q.focus();return}if(e.key==='Escape')$$('.gg-pop').forEach(p=>p.hidden=true);if(e.target.closest('input,textarea,[role=dialog]'))return;if(e.key==='ArrowRight'){const b=$('#ggF .gg-pri');if(DB.st==='make'&&b)nx()}if(e.key==='ArrowLeft'&&DB.st==='make')bk()});
$('#ggRe').addEventListener('click',()=>{G3.w.replay()});
$('#ggFlatB').addEventListener('click',()=>{DB.flat=DB.flat?0:1;save();render()});
const fsE=()=>document.fullscreenElement||document.webkitFullscreenElement;
$('#ggBig').addEventListener('click',()=>{const el=document.documentElement;if(fsE())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(el.requestFullscreen||el.webkitRequestFullscreen){const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.catch)r.catch(()=>big(!el.classList.contains('gg-full')))}else big(!el.classList.contains('gg-full'))});
function big(v){$('#ggBig').setAttribute('aria-label',v?'작게 보기':'크게 보기');document.documentElement.classList.toggle('gg-full',v);$('#ggBig').innerHTML=(v?I.small+'<span>작게 보기</span>':I.big+'<span>크게 보기</span>')}
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,()=>big(!!fsE())));
$('#ggClear').addEventListener('click',()=>{if(confirm('이 기기에 적은 기록과 사진을 모두 지울까요?')){DB={cur:'',st:'pick',pv:0,mk:0,flat:DB.flat,P:{}};memPhoto={};sel='';save();render();$('#ggTeach').hidden=true}});
$('#ggPmHow').addEventListener('click',()=>{$('#ggPrint').hidden=true;const id=DB.cur||sel;if(!id){flash('먼저 만들 행성을 골라요.');return}PR.how(id)});
$('#ggPmCard').addEventListener('click',()=>{$('#ggPrint').hidden=true;if(!DB.cur){flash('먼저 만들 행성을 골라요.');return}PR.card()});
$('#ggPmRing').addEventListener('click',()=>{$('#ggPrint').hidden=true;PR.ringAsk()});
addEventListener('resize',()=>{if(!use3())scene()});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>scene());
new MutationObserver(()=>scene()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
G3.init({canvas:$('#ggCv'),tags:$('#ggTags'),dock:$('#ggDock'),flat:()=>!use3(),pick,state:()=>render(),
 free(w,h){if(!matchMedia('(min-width:821px)').matches)return[0,0,w,h];const t=$('#ggScene').getBoundingClientRect(),z=t.height/h||1,a=($('#ggHead').getBoundingClientRect().bottom-t.top)/z+6,b=($('#ggDock').getBoundingClientRect().top-t.top)/z-14;return[0,Math.round(a),w,Math.round(Math.max(140,b-a))]}});
if(DB.cur&&!PL[DB.cur]){DB.cur='';DB.st='pick'}if(!canGo(DB.st))DB.st='pick';
big(false);render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(use3())G3.w.size(1)});
