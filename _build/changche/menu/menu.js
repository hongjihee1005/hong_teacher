/* 창체 자료실 메뉴: 우리 학년 차시를 한 쪽에 모은 목차 + 전 학년 찾기 */
(()=>{
const ORDER=['생활안전','교통안전','폭력예방 및 신변보호','약물 및 사이버 중독예방','재난안전','직업안전','응급처치','감염병 교육','생명존중 및 자살예방','인성교육','학교폭력 예방교육','장애인식 개선교육','장애인권교육','학생 인권 교육','다문화 이해교육','통일교육','독도 교육'];
/* 분야: 이름 → 자료의 area. 앞의 '모두'는 그 학년 전체 */
const FIELDS=[['안전',['안전']],['건강',['건강']],['인성',['인성']],['인권',['인권']],['다문화·통일·독도',['다문화','통일','독도']]];
const WORDS=['학교폭력','감염병','장애','통일','독도','심폐소생술','지진'];
/* 선생님이 쓰는 말 → 자료에 적힌 말. 셋째 칸은 화면에 알려 줄 말 */
const ALIAS=[[['핸드폰','휴대폰','휴대전화'],['스마트폰']],[['왕따'],['따돌림']],[['딥페이크'],['합성']],[['다문화'],['여러\\s*나라','문화']],[['북한'],['북한','남북']],[['예절'],['예절','인사']],[['우울','자해','자살','슬픔'],['생명존중']],[['휠체어','점자','수어'],['장애','불편한 곳']],[['인공지능','ai'],['인공지능','가짜로 만든','합성']],[['강치','동해'],['독도']],[['외국인','이주'],['다문화']],[['손씻기','마스크','백신','예방접종'],['감염병']],[['코로나','독감','전염병'],['감염병']],[['cpr'],['심폐소생술']],[['제세동기','aed'],['심장충격기']],[['안전벨트'],['안전띠']],[['화재'],['불이\\s*나','불이\\s*났','불이\\s*나지'],'불'],[['킥보드'],['이동장치']],[['유괴','납치'],['유괴','낯선']],[['담배','흡연'],['담배','흡연','금연']],[['컴퓨터'],['인터넷']]];
const KEY='hj-cc-menu',MAX=30,G=[1,2,3,4,5,6];
/* 이 파일이 HJ_SITE보다 먼저 읽히므로 쓸 때 확인 */
const play=()=>window.HJ_SITE?'':'https://hongjihee1005.github.io/hong_teacher/project/changche/';
/* sel: 표에서 고른 칸(g 0이면 모든 학년), f: 찾은 것 좁히기 */
const st={q:'',all:false,area:'',sel:null,f:{g:0,sub:''},y:0,last:''};
let ctx=null,mq=null,wired=false,mine=3;
try{const o=JSON.parse(sessionStorage.getItem(KEY)||'{}');for(const k in st)if(o[k]!==undefined)st[k]=o[k]}catch(e){}
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const readG=()=>{try{const g=+localStorage.getItem('hj-grade');mine=g>=1&&g<=6?g:mine}catch(e){}};
const setG=g=>{mine=g;try{localStorage.setItem('hj-grade',String(g))}catch(e){}};

const I=(d,s)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={help:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 17h.01"/>',check:'<path d="M5 3.500h14v17H5z"/><path d="M8 9l1.500 1.500L12 8M8 15.500l1.500 1.500 2.500-2.500M14.500 9.500h2M14.500 16h2"/>',log:'<path d="M5 4h14v16H5zM9 4v16"/><path d="M12 10.500l1.800 1.800 3.200-3.600M12 16h4.500"/>',book:'<path d="M12 6.500C10 5 7 4.500 3.500 4.500v13c3.500 0 6.500.500 8.500 2 2-1.500 5-2 8.500-2v-13C17 4.500 14 5 12 6.500zM12 6.500v13"/>',game:'<path d="M4 4h16v16H4z"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.600"/>',doll:'<circle cx="12" cy="7" r="3.500"/><path d="M6.500 15.500c0-3 2.500-4.500 5.500-4.500s5.500 1.500 5.500 4.500zM12 15.500V21"/>',role:'<path d="M4 5h11v8H9l-3 3v-3H4zM18 9h2.500v8H19v3l-3-3h-5"/>',letter:'<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>',poster:'<path d="M5 3.500h14v13H5zM12 16.500V21M8.500 21h7M8.500 7.500h7M8.500 11h5"/>',sun:'<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 5v4M4.500 10.500l2 1.800M19.500 10.500l-2 1.800"/>',find:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 2h-15zM10 21.500h4M12 5V3"/>',plan:'<path d="M4 6h16v14H4zM4 10.500h16M8 3.500V7M16 3.500V7M8 14h3M8 17h6"/>',down:'<path d="m6 9 6 6 6-6"/>'};
const sid=s=>String(s.id||'').replace(/-hjb1$/,'');
const wide=()=>!mq||mq.matches;
const ar=s=>s.area||'안전';
const areas=()=>FIELDS.filter(f=>ctx.sets.some(s=>f[1].includes(ar(s)))).map(f=>f[0]);
const curArea=()=>areas().includes(st.area)?st.area:'';
const inA=(s,a)=>!a||FIELDS.find(f=>f[0]===a)[1].includes(ar(s));
const rank=n=>{const i=ORDER.indexOf(n);return i<0?99:i};
/* 학생도 보는 화면이라 이름을 부드럽게 */
const nm=x=>x==='생명존중 및 자살예방'?'생명존중교육':x;
const subs=a=>[...new Set(ctx.sets.filter(s=>inA(s,a)).map(s=>s.sub))].sort((x,y)=>rank(x)-rank(y));
/* 같은 칸에 묶음이 여럿이어도 빠지지 않게 배열로 */
const at=(sub,g)=>ctx.sets.filter(s=>inA(s,wide()?curArea():'')&&s.sub===sub&&(!g||+s.grade===g)).sort((a,b)=>a.grade-b.grade);
const total=l=>l.reduce((n,s)=>n+s.lessons.length,0);
const sel=()=>{const r=subs(wide()?curArea():''),o=st.sel;if(!o)return {g:mine,sub:''};
 if(!wide())return {g:mine,sub:r.includes(o.sub)?o.sub:''};
 return {g:o.g,sub:r.includes(o.sub)?o.sub:r[0]}};

/* ---- 찾기 ---- */
const rx=c=>c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const pat=w=>[...w.replace(/\s+/g,'')].map(rx).join('\\s*');
/* 한글을 짜 맞추는 중('자저', '자잔')에도 '자전거'가 보이게 */
function soft(w){const c=[...w.replace(/\s+/g,'')],l=c.pop();if(!l)return null;const n=l.charCodeAt(0)-0xAC00;if(n<0||n>11171)return null;
 const sp=x=>String.fromCharCode(0xAC00+x),b=n-n%28,j=n%28,F=[-1,0,1,9,2,12,18,3,5,0,6,7,9,16,17,18,6,7,9,9,10,11,12,14,15,16,17,18][j];
 const t=j?`(?:${l}|${sp(b)}\\s*[${sp(F*588)}-${sp(F*588+587)}])`:`[${sp(b)}-${sp(b+27)}]`;
 return c.map(x=>rx(x)+'\\s*').join('')+t}
function search(raw){let q=raw.normalize('NFC').toLowerCase().replace(/[\u3131-\u318E]+\s*$/,'').trim(),g=0;
 q=q.replace(/(?:초\s*)?([1-6])\s*학년|초\s*([1-6])(?=\s|$)/,(m,a,b)=>{g=+(a||b);return ' '}).trim();if(!q&&!g)return null;
 const words=q.split(/\s+/).filter(Boolean),used=[];
 const run=(ws,mk)=>{const res=ws.map(w=>mk(w).map(p=>new RegExp(p,'i')));const out=[];
  ctx.sets.forEach(s=>{if(g&&+s.grade!==g)return;s.lessons.forEach((l,i)=>{let r=0;for(const a of res){const k=a.some(x=>x.test(l.t))?0:a.some(x=>x.test(s.sub))?1:a.some(x=>x.test(l.g||''))?2:9;if(k===9)return;r=Math.max(r,k)}out.push({s,l,i,r})})});return {out,res:res.flat()}};
 let r=run(words,w=>{const f=ALIAS.find(a=>a[0].includes(w));if(!f)return [pat(w)];used.push([w,f[2]||f[1].filter(x=>x!==w).join(', ')]);return [pat(w),...f[1]]});
 if(!r.out.length&&words.length>1)r=run([words.join('')],w=>[pat(w)]);
 if(!r.out.length&&words.length)r=run(words,w=>[w===words[words.length-1]&&soft(w)||pat(w)]);
 r.out.sort((a,b)=>(+a.s.grade!==mine)-(+b.s.grade!==mine)||a.s.grade-b.s.grade||a.r-b.r||rank(a.s.sub)-rank(b.s.sub)||a.i-b.i);
 return {hits:r.out,res:r.res,used,q,g}}
function mark(t,res){const {esc}=ctx,sp=[];res.forEach(x=>{const m=x.exec(t);if(m&&m[0])sp.push([m.index,m.index+m[0].length])});sp.sort((a,b)=>a[0]-b[0]);let o='',p=0;sp.forEach(([a,b])=>{if(b<=p)return;a=Math.max(a,p);o+=esc(t.slice(p,a))+'<mark>'+esc(t.slice(a,b))+'</mark>';p=b});return o+esc(t.slice(p))}

/* ---- 차시 한 줄 ---- */
function row(s,l,i,res,showSub){const {esc}=ctx,m=t=>res?mark(t,res):esc(t);
 return `<li><button type="button" class="cm-one${showSub?' cm-f':''}" data-open="${esc(s.id)}" data-les="${i}">${showSub?'':`<i>${i+1}</i>`}<span><b>${m(l.t)}${showSub?` <em>${m(nm(s.sub))} ${i+1}차시</em>`:''}</b><small>${m(l.g||'')}</small></span></button>${l.play?`<a class="cm-stu" href="${play()}play/${sid(s)}.html#${i+1}" target="_blank" rel="noopener" aria-label="${esc(l.t)} 학생용 화면 새 창으로 열기">학생용</a>`:''}</li>`}
const ul=(l)=>`<ul>${l.join('')}</ul>`;
const setRows=l=>ul(l.flatMap(s=>s.lessons.map((x,i)=>row(s,x,i))));
const headBtn=(k,t)=>`<button type="button" class="cm-txt" data-${k}>${t}</button>`;

function found(r){const {esc}=ctx,{f}=st;
 const name=`${r.q?`‘${esc(r.q)}’ `:''}${r.g?r.g+'학년 ':''}`;
 if(!r.hits.length)return `<div class="cm-h"><h2 role="status">‘${esc(st.q.trim())}’ 수업은 아직 없어요</h2></div><p class="cm-note">더 짧은 낱말로 찾아보세요. ${headBtn('cclear','찾기 지우기')}</p>`;
 const list=r.hits.filter(h=>(!f.g||+h.s.grade===f.g)&&(!f.sub||h.s.sub===f.sub)),show=st.all?list:list.slice(0,MAX),on=f.g||f.sub;
 const used=r.used.filter(u=>u[1]).map(([w,x])=>`‘${esc(x)}’도 함께 찾았어요.`).join(' ');
 return `<div class="cm-h"><h2 role="status">${name}<span>${on?`${f.g?f.g+'학년 ':''}${esc(nm(f.sub))} `:''}${list.length}차시</span></h2>${on?headBtn('call',`모두 ${r.hits.length}차시 보기`):''}</div>${used?`<p class="cm-note">${used}</p>`:''}
${G.map(g=>g).sort((a,b)=>(a!==mine)-(b!==mine)||a-b).map(g=>{const l=show.filter(h=>+h.s.grade===g);return l.length?`<h3>${g}학년${g===mine?' <span>우리 학년</span>':''}</h3>${ul(l.map(h=>row(h.s,h.l,h.i,r.res,1)))}`:''}).join('')}
${list.length>show.length?`<button type="button" class="cm-more" data-cmore>나머지 ${list.length-show.length}차시도 보기</button>`:''}`}
const tabs=()=>{const A=areas(),a=curArea();const n=x=>total(ctx.sets.filter(s=>+s.grade===mine&&inA(s,x)));return A.length>1?`<div class="cm-tabs" role="group" aria-label="분야">${['',...A].map(x=>`<button type="button" data-carea="${ctx.esc(x)}" aria-pressed="${x===a}">${ctx.esc(x||'모두')}<small>${n(x)}</small></button>`).join('')}</div>`:''};
function gtabs(r){const f=st.f,c=g=>r.hits.filter(h=>+h.s.grade===g).length;
 return `<div class="cm-gtabs" role="group" aria-label="${r?'학년으로 좁히기':'학년'}">${G.map(g=>`<button type="button" data-cg="${g}" aria-pressed="${r?f.g===g:g===mine}" ${r&&!c(g)?'disabled':''}>${g}학년${r?`<small>${c(g)}</small>`:''}</button>`).join('')}</div>`}
const lk=(s,i)=>{if(window.CCART)CCART.look=CCART.lookOf(s.id,i)};
const art=s=>{const p=s.lessons[0].play;lk(s,0);return `<span class="cm-art" aria-hidden="true">${p?ctx.artOf(p.hero):''}</span>`};
function trow(s,l,i){const {esc}=ctx,on=st.last===s.id+'|'+i;
 return `<li${on?' class="cm-last"':''}><button type="button" class="cm-t" data-open="${esc(s.id)}" data-les="${i}"><i>${i+1}</i><span>${esc(l.t)}</span></button>${l.play?`<a class="cm-s" href="${play()}play/${sid(s)}.html#${i+1}" target="_blank" rel="noopener" aria-label="${esc(l.t)} 학생용 화면 새 창으로 열기">학생용</a>`:''}</li>`}
const toc=()=>`<div class="cm-toc">${subs(curArea()).map(sub=>{const l=at(sub,mine);return l.length?`<section class="cm-area"><h2>${art(l[0])}<span>${ctx.esc(nm(sub))}</span><small>${total(l)}차시</small></h2>${l.map(s=>`<ol style="--r:${Math.ceil(s.lessons.length/2)}">${s.lessons.map((x,i)=>trow(s,x,i)).join('')}</ol>`).join('')}</section>`:''}).join('')||'<p class="cm-note">이 학년 자료는 아직 없어요.</p>'}</div>`;
function phone(r){const {esc}=ctx,o=sel();
 if(r)return `${r.g||!r.hits.length?'':gtabs(r)}<div class="cm-list">${found(r)}</div>`;
 return `${gtabs()}<div class="cm-acc">${subs('').map(sub=>{const l=at(sub,mine),op=o.sub===sub&&l.length;return `<div class="cm-sec${op?' cm-o':''}"><button type="button" class="cm-row" data-cc="${mine}|${esc(sub)}" aria-expanded="${!!op}" ${l.length?'':'disabled'}>${l.length?art(l[0]):''}<b>${esc(nm(sub))}</b><span>${l.length?total(l)+'차시':'준비 중'}</span>${I(IC.down,20)}</button>${op?setRows(l):''}</div>`}).join('')}</div>`}
function below(){const r=search(st.q);if(!wide())return phone(r);
 return r?`${r.g||!r.hits.length?'':gtabs(r)}<div class="cm-two"><div class="cm-list">${found(r)}</div><figure class="cm-pv" aria-hidden="true"></figure></div>`:gtabs()+tabs()+toc()}

/* 가리킨 차시의 그림 한 장만 그림 */
let pvKey='';
function preview(b){const p=document.querySelector('.cm-pv');if(!p)return;b=b||document.querySelector('.cm-list .cm-one');if(!b){p.innerHTML='';pvKey='';return}
 const k=b.dataset.open+'|'+b.dataset.les;if(k===pvKey&&p.firstChild)return;const s=ctx.sets.find(x=>x.id===b.dataset.open),l=s&&s.lessons[+b.dataset.les];if(!l||!l.play||!l.play.hero){p.innerHTML='';return}
 pvKey=k;lk(s,+b.dataset.les);p.innerHTML=ctx.artOf(l.play.hero)+`<figcaption>${s.grade}학년 ${ctx.esc(nm(s.sub))} ${+b.dataset.les+1}차시</figcaption>`}
const $=q=>document.querySelector(q);
function draw(keep){const b=$('#cmBelow');if(!b)return;const k=keep&&`[data-${keep[0]}="${CSS.escape(keep[1])}"]`,e0=k&&b.querySelector(k),y0=e0&&e0.getBoundingClientRect().top;
 b.innerHTML=below();pvKey='';preview();save();const e1=k&&b.querySelector(k);if(!e1)return;e1.focus({preventScroll:true});
 if(!wide()){scrollBy(0,e1.getBoundingClientRect().top-y0);return}
 /* 긴 목록을 내려 본 뒤 다른 칸을 누르면 목록 머리부터 보이게 */
 const t=($('.cm-list')||$('.cm-toc')).getBoundingClientRect().top;if(t<0)scrollBy(0,t-10)}

function html(c){ctx=c;readG();if(!mq)mq=matchMedia('(min-width:760px)');
 return `<div class="cm"><section class="cm-top" role="search"><h1>창체 자료 찾기</h1><div class="cm-find">${I(IC.find,20)}<input id="cmQ" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="차시 제목과 목표에서 찾기" placeholder="${total(c.sets)}차시에서 찾기" value="${ctx.esc(st.q)}"><button type="button" id="cmX" data-cclear aria-label="찾기 지우기" ${st.q?'':'hidden'}>${I(IC.x,18)}</button></div><div class="cm-words" role="group" aria-label="많이 찾는 말">${WORDS.map(w=>`<button type="button" data-cw="${w}">${w}</button>`).join('')}</div>${window.HJ_SITE?`<span class="cm-go"><a class="cm-plan" href="guide.html">${I(IC.help,19)}사용법</a><a class="cm-plan" href="morning.html">${I(IC.sun,19)}아침 5분 안전</a><a class="cm-plan" href="poster.html">${I(IC.poster,19)}교실 포스터</a><a class="cm-plan" href="letter.html">${I(IC.letter,19)}가정 알림장</a><a class="cm-plan" href="plan.html">${I(IC.plan,19)}연간 계획표</a><a class="cm-plan" href="log.html">${I(IC.log,19)}수업 기록장</a><a class="cm-plan" href="check.html">${I(IC.check,19)}배움 확인지</a><a class="cm-plan" href="bell.html">${I(IC.bell,19)}골든벨</a><a class="cm-plan" href="role.html">${I(IC.role,19)}역할놀이</a><a class="cm-plan" href="doll.html">${I(IC.doll,19)}스티커 인형</a><a class="cm-plan" href="game.html">${I(IC.game,19)}말판놀이</a><a class="cm-plan" href="book.html">${I(IC.book,19)}약속 책</a></span>`:''}</section><div id="cmBelow">${below()}</div></div>`}

function wire(){if(wired)return;wired=true;const on=()=>document.body.classList.contains('cc-menu');
 /* 자료를 열기 전에 보던 자리를 기억(앱의 처리보다 먼저) */
 document.addEventListener('click',e=>{if(on()&&e.target.closest&&e.target.closest('[data-open]')){const b=e.target.closest('[data-open]');st.y=scrollY;st.last=b.dataset.open+'|'+b.dataset.les;save()}},true);
 mq.addEventListener('change',()=>{if(on())draw()})}
function mount(root,c){ctx=c;wire();pvKey='';preview();const w=root.querySelector('.cm'),q=root.querySelector('#cmQ'),x=root.querySelector('#cmX');
 const put=()=>{if(q.value===st.q)return;st.q=q.value;st.f={g:0,sub:''};st.all=false;x.hidden=!q.value;draw()};
 q.addEventListener('input',put);q.addEventListener('compositionend',put);
 const set=(v,foc)=>{q.value=v;put();if(foc)q.focus({preventScroll:true});scrollTo(0,0)};
 w.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Escape'&&st.q){e.preventDefault();return set('',1)}
  if(e.target===q&&e.key==='Enter'&&matchMedia('(pointer:coarse)').matches)return q.blur();
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&(e.target===q||e.target.closest('.cm-one'))){const l=[...w.querySelectorAll('.cm-one')],i=e.target===q?0:l.indexOf(e.target.closest('.cm-one'))+(e.key==='ArrowDown'?1:-1);if(e.target===q&&e.key==='ArrowUp')return;const t=i<0?q:l[i];if(t){e.preventDefault();t.focus()}}});
 const pv=e=>{const b=e.target.closest('.cm-list li');if(b&&wide())preview(b.querySelector('.cm-one'))};w.addEventListener('mouseover',pv);w.addEventListener('focusin',pv);
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,r=search(st.q),tog=(g,sub)=>{st.f=st.f.g===g&&st.f.sub===sub?{g:0,sub:''}:{g,sub};st.all=false};
  if(d.cclear!==undefined)set('',1);else if(d.cw)set(d.cw);
  else if(d.call!==undefined){st.f={g:0,sub:''};draw()}
  else if(d.cmore!==undefined){const n=w.querySelectorAll('.cm-one').length;st.all=true;draw();const f=w.querySelectorAll('.cm-one')[n];if(f)f.focus({preventScroll:true})}
  else if(d.carea!==undefined){st.area=d.carea;st.sel=null;draw(['carea',d.carea])}
  else if(d.cg){const g=+d.cg;if(r)tog(g,'');else{setG(g);st.sel=null}draw(['cg',d.cg])}
  else if(d.cr){if(r)tog(0,d.cr);else st.sel={g:0,sub:d.cr};draw(['cr',d.cr])}
  else if(d.cc){const i=d.cc.indexOf('|'),g=+d.cc.slice(0,i),sub=d.cc.slice(i+1);if(r)tog(g,sub);else st.sel=!wide()&&sel().sub===sub?{g,sub:''}:{g,sub};draw(['cc',d.cc])}});
 if(st.y){const y=st.y;st.y=0;save();requestAnimationFrame(()=>scrollTo(0,y))}}
window.CCMENU={html,mount};
})();
