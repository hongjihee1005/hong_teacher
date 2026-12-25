/* 화면: 고르기 → 계획 → 만들기 → 고치기 → 작품 카드. 내용은 만들기마다 data.js의 WORK */
let DB={};try{DB=JSON.parse(localStorage.getItem(WORK.key))||{}}catch(e){}
DB=Object.assign({cur:'',st:'pick',pv:0,mk:0,fx:0,flat:0,P:{}},DB);
let memPhoto={};
function save(){try{localStorage.setItem(WORK.key,JSON.stringify(DB))}catch(e){const c=JSON.parse(JSON.stringify(DB));for(const k in c.P)if(c.P[k].photo){memPhoto[k]=c.P[k].photo;delete c.P[k].photo}try{localStorage.setItem(WORK.key,JSON.stringify(c))}catch(_){}flash('사진이 커서 이 화면을 닫으면 사진만 지워져요.')}}
const PO=id=>DB.P[id]||{},P=()=>DB.P[DB.cur]||(DB.P[DB.cur]={kit:{},ck:{}});
const ST=[['pick','고르기'],['plan','계획하기'],['make','만들기'],['fix',WORK.fixName||'고치기'],['card','작품 카드']];
let sel=DB.cur||'',T0='';
function flash(t){const f=$('#ggFlash');f.textContent=t;f.hidden=false;clearTimeout(flash.t);flash.t=setTimeout(()=>f.hidden=true,3200)}
const canGo=s=>s==='pick'||!!DB.cur;
function go(s){if(!canGo(s)){flash(WORK.ask);return}DB.st=s;save();render();const h=$('#ggH');if(h)h.focus({preventScroll:true});if(innerWidth<821)scrollTo(0,0)}

/* ── 지금 쪽 ── {t 제목, k 작은 머리, n 제목 아래 한 줄, b 받침, f 이동, ok 이어서 켜짐, s 장면, hit 장면에서 누름} */
let V=null;const clampI=(v,n)=>Math.max(0,Math.min(n-1,v||0));
function view(){const s=DB.st,id=DB.cur;let h;
 if(s==='pick'){h=WORK.pick(sel);h.s=WORK.pickScene(sel);h.f=pri('start',h.go,!sel);h.hit=v=>{sel=v;render()}}
 else if(s==='plan'){const L=WORK.plan(id,P()),v=DB.pv=clampI(DB.pv,L.length);h=L[v]();h.k='계획하기 '+(v+1)+' / '+L.length;const last=v===L.length-1;h.f=back()+(h.all&&!h.ok?btn('all','모두 챙겼어요','gg-txt'):'')+pri('nx',last?'만들기 시작':'이어서',last?!!h.must&&!h.ok:!h.ok)}
 else if(s==='make'){const S=WORK.steps(id),i=DB.mk=clampI(DB.mk,S.length),t=S[i];h={k:WORK.items[id].mk+' 만들기 '+(i+1)+' / '+S.length,t:t.d,big:1,n:t.c?note('care','조심해요',t.c+(t.csrc?SRC:'')):'',s:Object.assign({k:t.k,id,i,ms:t.ms},t.s),ok:t.ok!==false};
  h.b='<div class="gg-prog" aria-hidden="true">'+S.map((q,j)=>'<i class="'+(j<i?'d':j===i?'n':'')+'"></i>').join('')+'</div><div class="gg-say"><b class="gg-big">'+(i+1)+'. '+t.t+'</b><p>'+t.tip+(t.src?SRC:'')+'</p></div>'+(t.b?t.b():'');
  h.f=back()+(t.f?t.f():'')+pri('nx',i===S.length-1?WORK.last||'살펴보기':'이어서',!h.ok)}
 else if(s==='fix'){const L=WORK.fix(id,P()),v=DB.fx=clampI(DB.fx,L.length);h=L[v]();if(L.length>1)h.k=ST[3][1]+' '+(v+1)+' / '+L.length;h.f=back()+pri('nx',v===L.length-1?'작품 카드 쓰기':'이어서',h.ok===false)}
 return h}
function spec(){return V&&DB.st!=='card'?[V.s,DB.st+(DB.st==='pick'?'':DB.cur+'/'+(DB.st==='plan'?DB.pv:DB.st==='make'?DB.mk:DB.fx))]:null}
const use3=()=>!DB.flat&&G3.state==='ok';
function scene(){const q=spec(),el=$('#ggScene');document.documentElement.classList.toggle('gg-noscene',!q);if(!q)return;
 const on=use3();el.classList.toggle('gg-3on',on);$('#ggFlat').innerHTML=on?'':FL.scene(Object.assign({done:1},q[0]),{t:T0});
 const fl=$('#ggFlat');fl.style.top=fl.style.bottom='';if(!on&&matchMedia('(min-width:821px)').matches){const t=el.getBoundingClientRect(),z=t.height/el.clientHeight||1;fl.style.top=($('#ggHead').getBoundingClientRect().bottom-t.top)/z+14+'px';fl.style.bottom=(t.bottom-$('#ggDock').getBoundingClientRect().top)/z+14+'px'}
 if(on){G3.w.tone(isDark()?'dk':'lt');G3.w.show(Object.assign({},q[0]),q[1])}else G3.need();
 const fb=$('#ggFlatB');fb.hidden=G3.state!=='ok';$('span',fb).textContent=DB.flat?'입체로 보기':'평면 그림';
 $('#ggRe').hidden=!(q[0].ms&&on&&!RM);$('#ggTurn').hidden=!(on&&DB.st==='make'&&(WORK.turn||[]).indexOf(q[0].k)>=0)}
const isDark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};

/* ── 받침 부품 ── */
const btn=(a,t,c,x)=>'<button type="button" class="gg-b '+(c||'')+'" data-a="'+a+'"'+(x||'')+'>'+t+'</button>';
const pri=(a,t,dis)=>btn(a,'<span>'+t+'</span>'+I.next,'gg-pri',dis?' disabled':'');
const back=()=>btn('back',I.prev+'<span>이전</span>','gg-txt');
const SRC=' <small class="gg-src">(이 자료)</small>';
const say=(b,p)=>'<div class="gg-say"><b class="gg-big">'+b+'</b><p>'+p+'</p></div>';
const msg=(t,ok)=>t?'<p class="gg-msg'+(ok?' ok':'')+'" role="status">'+(ok?I.ok:'')+'<span>'+t+'</span></p>':'';
const tell=t=>t?'<p class="gg-msg ok" role="status"><span>'+t+'</span></p>':'';   /* 맞고 틀림이 없는 한 줄 */
const note=(c,k,t)=>'<p class="gg-note '+c+'">'+(c?I.care:'')+'<b>'+k+'</b><span>'+t+'</span></p>';
const seg=(a,k,opts,on,lab)=>'<div class="gg-seg" role="group"'+(lab?' aria-label="'+lab+'"':'')+'>'+opts.map(o=>'<button type="button" data-a="'+a+'" data-k="'+k+'" data-v="'+o[0]+'" aria-pressed="'+!!on(o[0])+'">'+o[1]+'</button>').join('')+'</div>';
/* 하나 고르기 · 여러 개 고르기 · 글 한 줄 · 준비물 · 살펴보기(네/고칠래요) */
const one=(k,opts)=>seg('one',k,opts,v=>P()[k]===v),many=(k,opts)=>seg('many',k,opts,v=>(P()[k]||[]).indexOf(v)>=0);
const line=(k,l,ph,max)=>'<label class="gg-in"><span>'+l+'</span><input type="text" data-f="'+k+'" maxlength="'+(max||60)+'" value="'+esc(P()[k])+'" placeholder="'+ph+'"></label>';
const has=k=>!!(P()[k]||'').trim();
const kitPage=(id,o)=>{const K=WORK.kit(id),p=P(),n=K.filter((q,i)=>p.kit[i]).length;return Object.assign({t:'준비물을 챙겨요',b:'<div class="gg-kit">'+K.map((q,i)=>'<button type="button" role="checkbox" aria-checked="'+!!p.kit[i]+'" data-a="kit" data-v="'+i+'"><i>'+I.ok+'</i>'+q[1]+'</button>').join('')+'</div>',ok:n===K.length,all:1,s:{k:'kit',id,on:K.map((q,i)=>!!p.kit[i])},hit:v=>A.kit(v.slice(3))},o||{})};
const checks=L=>'<div class="gg-cks">'+L.map(q=>'<div class="gg-ck"><span>'+q[1]+'</span>'+'<div class="gg-seg gg-sm" role="group" aria-label="'+q[1]+'">'+[['y','네'],['n','고칠래요']].map(o=>'<button type="button" data-a="ck" data-k="'+q[0]+'" data-v="'+o[0]+'" aria-pressed="'+(P().ck[q[0]]===o[0])+'">'+o[1]+'</button>').join('')+'</div></div>').join('')+'</div>';
/* 이름표 + 고르기 여러 줄 */
const rows=L=>'<div class="gg-cks">'+L.map(q=>'<div class="gg-ck"><span>'+q[0]+'</span>'+q[1].replace('class="gg-seg"','class="gg-seg gg-sm"')+'</div>').join('')+'</div>';

function tabs(){const i=ST.findIndex(q=>q[0]===DB.st);$('#ggTabs').innerHTML=ST.map((q,j)=>'<button type="button" data-a="tab" data-v="'+q[0]+'"'+(j===i?' aria-current="step"':'')+(canGo(q[0])?'':' disabled')+'><i>'+(j+1)+'</i>'+q[1]+'</button>').join('')}
function render(){tabs();const card=DB.st==='card';$('#ggWork').hidden=card;$('#ggCard').hidden=!card;document.documentElement.classList.toggle('gg-card',card);
 if(card){scene();cardView();return}
 const h=V=view();T0=h.t;const H=$('#ggH');H.textContent=h.t;H.parentNode.classList.toggle('gg-mk',!!h.big);$('#ggK').textContent=h.k||'';$('#ggK').hidden=!h.k;$('#ggN').innerHTML=h.n||'';
 const keep=document.activeElement&&document.activeElement.dataset&&document.activeElement.closest&&document.activeElement.closest('#ggDock')?[document.activeElement.dataset.a,document.activeElement.dataset.v,document.activeElement.dataset.k]:null;
 $('#ggB').innerHTML=h.b;$('#ggF').innerHTML=h.f;$('#ggDock').dataset.s=DB.st+(DB.st==='plan'?DB.pv:'');$('#ggDock').dataset.i=DB.st==='fix'?DB.fx:'';if(keep&&keep[0]){const e=$$('#ggDock [data-a="'+keep[0]+'"]').filter(x=>x.dataset.v===keep[1]&&x.dataset.k===keep[2])[0];if(e)e.focus({preventScroll:true})}
 scene()}

/* ── 작품 카드 ── */
function cardView(){const id=DB.cur,Q=WORK.card(id,P()),p=P(),ph=p.photo||memPhoto[id],sh=WORK.shot(id,p);
 const F=q=>'<label class="gg-cf'+(q[3]>1?' gg-ar':'')+'"><span>'+q[1]+'</span>'+(q[3]>1?'<textarea data-f="'+q[0]+'" rows="'+q[3]+'" maxlength="140" placeholder="'+q[2]+'">'+esc(p[q[0]])+'</textarea>':'<input type="text" data-f="'+q[0]+'" maxlength="30" value="'+esc(p[q[0]])+'" placeholder="'+q[2]+'">')+'</label>';
 $('#ggCard').innerHTML='<div class="gg-ch"><h1 id="ggH2" tabindex="-1">작품 카드를 써요</h1><div class="gg-cb">'+btn('back',I.prev+'<span>이전</span>','gg-txt')+btn('phow',I.print+'<span>만드는 방법 한 장</span>','gg-txt')+btn('pcard',I.print+'<span>작품 카드 인쇄</span>','gg-pri')+'</div></div>'+
 '<article class="gg-paper"><header><small>'+Q.small+'</small><h2>'+esc(Q.h)+'</h2><p>'+esc(Q.p)+'</p></header><div class="gg-ph'+(ph?' has':'')+'">'+(ph?'<img alt="내가 만든 '+esc(Q.alt)+' 사진" src="'+ph+'">':!sh?'<span class="gg-pe">작품 사진을 넣어요</span>':use3()?(G3.w.tone(isDark()?'dk':'lt'),'<img alt="" src="'+G3.w.shot(sh,1000,720)+'">'):FL.one(id))+'</div><div class="gg-phb"><label class="gg-b gg-txt gg-file">'+I.cam+'<span>'+(ph?'사진 바꾸기':'작품 사진 넣기')+'</span><input type="file" accept="image/*" id="ggFile"></label>'+(ph?btn('noph',I.x+'<span>사진 빼기</span>','gg-txt'):'')+'<p><span class="gg-ib">얼굴이 나오지 않게 '+WORK.thing+'만 찍어요.</span> <span class="gg-ib">사진은 이 기기에만 있어요.</span></p></div><div class="gg-cfs">'+Q.f.map(F).join('')+'</div></article>'}
function photo(f){if(!f)return;if(!/^image\//.test(f.type)){flash('그림 파일을 골라요.');return}const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);P().photo=c.toDataURL('image/jpeg',.82);URL.revokeObjectURL(u);save();cardView()};im.onerror=()=>{URL.revokeObjectURL(u);flash('이 사진은 열 수 없어요. 다른 사진을 골라요.')};im.src=u}

/* ── 누르기 ── */
function nx(){const s=DB.st,id=DB.cur;if(s==='plan'){if(DB.pv<WORK.plan(id,P()).length-1){DB.pv++;save();render()}else{DB.mk=0;go('make')}}else if(s==='make'){if(DB.mk<WORK.steps(id).length-1){DB.mk++;save();render()}else{DB.fx=0;go('fix')}}else if(s==='fix'){if(DB.fx<WORK.fix(id,P()).length-1){DB.fx++;save();render()}else go('card')}}
function bk(){const s=DB.st,id=DB.cur;if(s==='plan'){if(DB.pv>0){DB.pv--;save();render()}else go('pick')}else if(s==='make'){if(DB.mk>0){DB.mk--;save();render()}else{DB.pv=99;go('plan')}}else if(s==='fix'){if(DB.fx>0){DB.fx--;save();render()}else{DB.mk=99;go('make')}}else if(s==='card'){DB.fx=99;go('fix')}}
const upd=()=>{save();render()};
const A=Object.assign({pl(v){pick(v)},tab(v){go(v)},start(){if(!sel)return;if(DB.cur!==sel){DB.cur=sel;DB.pv=DB.mk=DB.fx=0}P();go('plan')},nx,back:bk,
 one(v,b){P()[typeof b==='string'?b:b.dataset.k]=v;upd()},many(v,b){const k=typeof b==='string'?b:b.dataset.k,a=P()[k]||(P()[k]=[]),i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);upd()},
 kit(v){const k=P().kit;k[v]=k[v]?0:1;upd()},all(){WORK.kit(DB.cur).forEach((q,i)=>P().kit[i]=1);upd()},ck(v,b){P().ck[b.dataset.k]=v;upd()},
 noph(){delete P().photo;delete memPhoto[DB.cur];save();cardView()},pcard(){PR.card()},phow(){PR.how(DB.cur)}},WORK.act||{});
function pick(v){if(V&&V.hit)V.hit(v)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){if(A[b.dataset.a])A[b.dataset.a](b.dataset.v,b);return}const pr=e.target.closest('[data-pr]');if(pr){$('#ggPrint').hidden=true;const k=pr.dataset.pr;if(WORK.print&&WORK.print[k]){WORK.print[k]();return}const id=DB.cur||(k==='how'?sel:'');if(!id){flash(WORK.ask);return}PR[k](id);return}
 const mn=e.target.closest('[data-menu]');$$('.gg-pop').forEach(p=>{const o=mn&&mn.dataset.menu===p.id&&p.hidden;if(e.target.closest('.gg-pop')===p)return;p.hidden=!o;const q=$('[data-menu="'+p.id+'"]');if(q)q.setAttribute('aria-expanded',o?'true':'false')})});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.f;if(!k||!DB.cur)return;if(WORK.input&&WORK.input(k,e.target))return;P()[k]=e.target.value;save();if(DB.st!=='card'){const h=view(),b=$('#ggF .gg-pri'),m=document.createElement('div');m.innerHTML=h.f;V=h;if(b)b.disabled=!!$('.gg-pri:disabled',m)}});
document.addEventListener('change',e=>{if(e.target.id==='ggFile')photo(e.target.files[0]);if(WORK.change&&e.target.dataset&&e.target.dataset.f)WORK.change(e.target.dataset.f,e.target)});
document.addEventListener('keydown',e=>{const gb=e.target.closest&&e.target.closest('g[data-a]');if(gb&&(e.key==='Enter'||e.key===' ')){e.preventDefault();A[gb.dataset.a](gb.dataset.v);const q=$('g[data-v="'+gb.dataset.v+'"]');if(q)q.focus();return}if(e.key==='Escape')$$('.gg-pop').forEach(p=>p.hidden=true);if(e.target.closest('input,textarea,[role=dialog]'))return;if(e.key==='ArrowRight'){const b=$('#ggF .gg-pri');if(DB.st==='make'&&b&&!b.disabled)nx()}if(e.key==='ArrowLeft'&&DB.st==='make')bk()});
$('#ggRe').addEventListener('click',()=>{G3.w.replay()});
$('#ggFlatB').addEventListener('click',()=>{DB.flat=DB.flat?0:1;save();render()});
const fsE=()=>document.fullscreenElement||document.webkitFullscreenElement;
$('#ggBig').addEventListener('click',()=>{const el=document.documentElement;if(fsE())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else if(el.requestFullscreen||el.webkitRequestFullscreen){const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.catch)r.catch(()=>big(!el.classList.contains('gg-full')))}else big(!el.classList.contains('gg-full'))});
function big(v){$('#ggBig').setAttribute('aria-label',v?'작게 보기':'크게 보기');document.documentElement.classList.toggle('gg-full',v);$('#ggBig').innerHTML=(v?I.small+'<span>작게 보기</span>':I.big+'<span>크게 보기</span>')}
['fullscreenchange','webkitfullscreenchange'].forEach(n=>document.addEventListener(n,()=>big(!!fsE())));
$('#ggClear').addEventListener('click',()=>{if(confirm('이 기기에 적은 기록과 사진을 모두 지울까요?')){DB={cur:'',st:'pick',pv:0,mk:0,fx:0,flat:DB.flat,P:{}};memPhoto={};sel='';save();render();$('#ggTeach').hidden=true}});
addEventListener('resize',()=>{if(!use3())scene()});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>scene());
new MutationObserver(()=>scene()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
if(WORK.init)WORK.init();
G3.init({canvas:$('#ggCv'),tags:$('#ggTags'),dock:$('#ggDock'),flat:()=>!use3(),pick,state:()=>render(),
 free(w,h){if(!matchMedia('(min-width:821px)').matches)return[0,0,w,h];const t=$('#ggScene').getBoundingClientRect(),z=t.height/h||1,a=($('#ggHead').getBoundingClientRect().bottom-t.top)/z+6,b=($('#ggDock').getBoundingClientRect().top-t.top)/z-14;return[0,Math.round(a),w,Math.round(Math.max(140,b-a))]}});
if(DB.cur&&!WORK.items[DB.cur]){DB.cur=sel='';DB.st='pick'}if(!canGo(DB.st))DB.st='pick';
if(/[?&]test\b/.test(location.search))window.__gg={get w(){return G3.w},pick,get db(){return DB}};
big(false);render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(use3())G3.w.size(1)});
