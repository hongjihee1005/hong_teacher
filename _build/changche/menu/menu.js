/* 창체 자료실 첫 화면 '스티커북'(2026-12-26): 학년 = 옆 색인표, 분야 = 색종이 다섯 장, 주제 = 스티커.
   스티커를 누르면 그 주제의 차시가 그림으로, 도구 12가지는 따로 한 쪽(#m/학년/tools), 찾기는 전 학년.
   주소: #m/학년 · #m/학년/주제 번호(ORDER) · #m/학년/tools — 브라우저 '뒤로'가 그대로 먹음 */
(()=>{
const ORDER=['생활안전','교통안전','폭력예방 및 신변보호','약물 및 사이버 중독예방','재난안전','직업안전','응급처치','감염병 교육','생명존중 및 자살예방','인성교육','학교폭력 예방교육','장애인식 개선교육','장애인권교육','학생 인권 교육','다문화 이해교육','통일교육','독도 교육'];
/* 스티커에 적는 짧은 이름(학생도 보는 화면이라 부드럽게) */
const NM={'폭력예방 및 신변보호':'폭력예방·신변보호','약물 및 사이버 중독예방':'약물·사이버 중독예방','감염병 교육':'감염병','생명존중 및 자살예방':'생명존중','인성교육':'인성','학교폭력 예방교육':'학교폭력 예방','장애인식 개선교육':'장애 이해','장애인권교육':'장애 인권','학생 인권 교육':'학생 인권','다문화 이해교육':'다문화','통일교육':'통일','독도 교육':'독도'};
/* 분야: 이름, 자료의 area, 클래스 */
const FIELDS=[['안전',['안전'],'a'],['건강',['건강'],'b'],['인성',['인성'],'c'],['인권',['인권'],'d'],['다문화·통일·독도',['다문화','통일','독도'],'e']];
const WORDS=['학교폭력','감염병','장애','통일','독도','심폐소생술','지진'];
/* 도구 그림(art/README.md 문법). art/tools.js에 도구를 더하면 여기에도 한 줄 — 없으면 빌드가 멈춤 */
const TART={'guide.html':'plain:yellow; teacher:point/happy@120; rules:수업/놀이/인쇄@320,140*1.2','plan.html':'plain:blue; calendar:3월@110,150*1.1; girl:cheer/happy@240; calendar:9월@370,150*1.1','log.html':'classroom; teacher:hold/happy+=check@180; ok@330,120*1.6',
'morning.html':'hallway; girl:walk/happy+bag@150; boy2:wave/happy+bag@270; clock:9@390,120*1.3','bell.html':'plain:purple; bell@240,150*1.2; boy:cheer/happy@110; girl2:cheer/happy@370','role.html':'playground; girl:stop/smile@160; boy2:stand/sad@320; say:그만해!@230,50','game.html':'plain:mint; girl3:wave/happy@90; num:1@190,190*1.3; num:2@240,140*1.3; num:3@290,190*1.3; boy3:cheer/happy@390',
'check.html':'classroom; table@240; girl2:sit/think@240; ok@390,120*1.5','doll.html':'plain:pink; girl:wave/happy@110; scissors@240,180*1.3; boy:wave/happy@370','book.html':'plain:warm; girl3:point/happy@140; book:약속@330,190*1.6',
'poster.html':'plain:mint; boy3:point/happy@130; board:우리 반/약속@320,150*1.2','letter.html':'home; mom:hold/happy+=letter@170; girl:wave/happy@300; heart@390,120'};
/* 선생님이 쓰는 말 → 자료에 적힌 말. 셋째 칸은 화면에 알려 줄 말 */
const ALIAS=[[['핸드폰','휴대폰','휴대전화'],['스마트폰']],[['왕따'],['따돌림']],[['딥페이크'],['합성']],[['다문화'],['여러\\s*나라','문화']],[['북한'],['북한','남북']],[['예절'],['예절','인사']],[['우울','자해','자살','슬픔'],['생명존중']],[['휠체어','점자','수어'],['장애','불편한 곳']],[['인공지능','ai'],['인공지능','가짜로 만든','합성']],[['강치','동해'],['독도']],[['외국인','이주'],['다문화']],[['손씻기','마스크','백신','예방접종'],['감염병']],[['코로나','독감','전염병'],['감염병']],[['cpr'],['심폐소생술']],[['제세동기','aed'],['심장충격기']],[['안전벨트'],['안전띠']],[['화재'],['불이\\s*나','불이\\s*났','불이\\s*나지'],'불'],[['킥보드'],['이동장치']],[['유괴','납치'],['유괴','낯선']],[['담배','흡연'],['담배','흡연','금연']],[['컴퓨터'],['인터넷']]];
const MAX=24,G=[1,2,3,4,5,6];
/* 이 파일이 HJ_SITE보다 먼저 읽히므로 쓸 때 확인 */
const play=()=>window.HJ_SITE?'':'https://hongjihee1005.github.io/hong_teacher/project/changche/';
const st={q:'',all:false};
let ctx=null,mine=3,io=null,ys={};
const readG=()=>{try{const g=+localStorage.getItem('hj-grade');mine=g>=1&&g<=6?g:mine}catch(e){}};
const setG=g=>{mine=g;try{localStorage.setItem('hj-grade',String(g))}catch(e){}};
const I=(d,s)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={find:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>'};
const sid=s=>String(s.id||'').replace(/-hjb1$/,''),ar=s=>s.area||'안전',nm=x=>NM[x]||x;
const rank=n=>{const i=ORDER.indexOf(n);return i<0?99:i};
const field=s=>FIELDS.find(f=>f[1].includes(ar(s)))||FIELDS[0];
const at=(sub,g)=>ctx.sets.filter(s=>s.sub===sub&&+s.grade===g);
const total=l=>l.reduce((n,s)=>n+s.lessons.length,0);
const subs=(f,g)=>[...new Set(ctx.sets.filter(s=>+s.grade===g&&f[1].includes(ar(s))).map(s=>s.sub))].sort((a,b)=>rank(a)-rank(b));
const url=(g,x)=>'#m/'+g+(x===undefined||x===''?'':'/'+x);
function where(){const m=/^#m\/([1-6])(?:\/(tools|\d+))?/.exec(location.hash);if(!m)return {g:mine,v:''};setG(+m[1]);return {g:+m[1],v:m[2]===undefined?'':m[2]}}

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

/* ---- 그림 ---- 화면에 보일 때 그림 */
const LK=(s,i)=>{if(window.CCART)CCART.look=CCART.lookOf(s.id,i)};
const slot=(s,i)=>`<span class="pic" data-p="${ctx.esc(s.id)}|${i}" aria-hidden="true"></span>`;
function fill(e){const [k,i]=e.dataset.p.split('|');if(k==='t'){CCART.look=0;e.innerHTML=ctx.artOf(TART[i])}else{const s=ctx.sets.find(x=>x.id===k),l=s.lessons[+i];LK(s,+i);e.innerHTML=l.play&&l.play.hero?ctx.artOf(l.play.hero):''}e.removeAttribute('data-p')}
function pics(){const l=document.querySelectorAll('.cm [data-p]');if(io)io.disconnect();if(!('IntersectionObserver' in window)){l.forEach(fill);return}
 l.forEach(e=>{if(e.getBoundingClientRect().top<innerHeight)fill(e)});
 io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);fill(e.target)}}),{rootMargin:'500px'});document.querySelectorAll('.cm [data-p]').forEach(e=>io.observe(e))}
/* 바탕 없는 스티커 한 장 */
function kid(t){CCART.BG.none=CCART.BG.none||(()=>'');CCART.look=0;try{return ctx.artOf('none; '+t)}catch(e){return ''}}

/* ---- 화면 셋 ---- */
const KID={1:'girl:cheer/happy+bag@240',2:'boy:wave/happy@240',3:'girl2:point/happy@240',4:'boy2:cheer/happy@240',5:'girl3:wave/happy@240',6:'boy3:point/happy@240'};
function sheet(g){return `<div class="book g${g}"><nav class="idx" aria-label="학년">${G.map(x=>`<a href="${url(x)}" data-go${x===g?' aria-current="true"':''}><b>${x}</b>학년</a>`).join('')}</nav><div class="page">${FIELDS.map(f=>{const l=subs(f,g);
 return `<section class="pt ${f[2]}" aria-labelledby="f${f[2]}"><h2 id="f${f[2]}">${f[0]}</h2><ul>${l.map((sub,i)=>{const s=at(sub,g)[0];return `<li><a href="${url(g,rank(sub))}" data-go class="stk" style="--r:${[-1.6,1.2,-.7,1.8,-1.1,.8,-1.4][(i+g)%7]}deg">${slot(s,0)}<b>${ctx.esc(nm(sub))}</b><small>${total(at(sub,g))}차시</small></a></li>`}).join('')}${f[2]==='a'?`<li class="kid" aria-hidden="true">${kid(KID[g])}</li>`:''}</ul></section>`}).join('')}</div></div>`}
function lcard(s,i,cap,res){const l=s.lessons[i],{esc}=ctx;return `<li class="cml"><button type="button" data-open="${esc(s.id)}" data-les="${i}">${slot(s,i)}<span class="ct">${cap?'':`<i>${i+1}</i>`}<b>${res?mark(l.t,res):esc(l.t)}</b></span>${cap?`<small>${s.grade}학년 ${esc(nm(s.sub))} ${i+1}차시</small>`:''}</button>${l.play?`<a class="stu" href="${play()}play/${sid(s)}.html#${i+1}" target="_blank" rel="noopener" aria-label="${esc(l.t)} 학생용 화면 새 창으로 열기">학생용 화면</a>`:''}</li>`}
function topic(g,n){const sub=ORDER[n],l=at(sub,g);if(!l.length)return sheet(g);const f=field(l[0]),sib=subs(f,g);
 return `<div class="tp ${f[2]}"><div class="in"><div class="th"><a class="bk" href="${url(g)}" data-go aria-label="${g}학년 모든 주제로">${I(IC.back,26)}</a><h1><small>${g}학년 ${f[0]===nm(sub)?'':f[0]}</small>${ctx.esc(nm(sub))}</h1>${sib.length>1?`<nav class="sib" aria-label="같은 분야의 주제">${sib.map(x=>`<a href="${url(g,rank(x))}" data-go${x===sub?' aria-current="true"':''}>${slot(at(x,g)[0],0)}<span>${ctx.esc(nm(x))}</span></a>`).join('')}</nav>`:''}</div>
<ol class="ls">${l.map(s=>s.lessons.map((_,i)=>lcard(s,i)).join('')).join('')}</ol></div></div>`}
function tools(){return `<div class="tl"><h1>놀이와 인쇄물</h1>${CCTOOLS.map(([t,l])=>`<section><h2>${t}</h2><ul>${l.map(([u,n])=>`<li><a href="${u}"><span class="pic" data-p="t|${u}" aria-hidden="true"></span><b>${n}</b></a></li>`).join('')}</ul></section>`).join('')}<div class="kd" aria-hidden="true">${kid('girl2:cheer/happy@150; boy:wave/happy@300')}</div></div>`}
function found(r){const {esc}=ctx,h=r.hits;
 if(!h.length)return `<div class="fd"><h1 role="status">‘${esc(st.q.trim())}’ 수업은 아직 없어요</h1><p>더 짧은 낱말로 찾아보세요.</p>${words()}</div>`;
 const show=st.all?h:h.slice(0,MAX),u=r.used.filter(x=>x[1]).map(x=>`‘${esc(x[1])}’`).join(', ');
 return `<div class="fd"><h1 role="status">${r.q?`‘${esc(r.q)}’ `:''}${r.g?r.g+'학년 ':''}<small>${h.length}차시</small></h1>${u?`<p>${u}도 함께 찾았어요.</p>`:''}<ol class="ls">${show.map(x=>lcard(x.s,x.i,1,r.res)).join('')}</ol>${h.length>show.length?`<button type="button" class="more" data-cmore>나머지 ${h.length-show.length}차시도 보기</button>`:''}</div>`}
const words=()=>`<p class="wd" aria-label="많이 찾는 말">${WORDS.map(w=>`<button type="button" data-cw="${w}">${w}</button>`).join('')}</p>`;

const $=q=>document.querySelector(q);
function body(){const r=st.q.trim()?search(st.q):null,w=where();return r?found(r):w.v==='tools'?tools():w.v!==''?topic(w.g,+w.v):sheet(w.g)}
function draw(){const b=$('#cmB');if(!b)return;b.innerHTML=body();const w=where(),t=w.v==='tools'&&!st.q.trim();
 $('#cmT0').toggleAttribute('data-on',!t);$('#cmT1').toggleAttribute('data-on',t);$('#cmT0').href=url(mine);$('#cmT1').href=url(mine,'tools');$('#cmX').hidden=!st.q;pics()}
function go(h){ys[location.hash]=scrollY;history.pushState({cc:1},'',h);if(st.q){st.q='';$('#cmQ').value=''}draw();const f=$('.tp .bk,.idx [aria-current]');scrollTo(0,0);if(f)f.focus({preventScroll:true})}

function html(c){ctx=c;readG();const w=where();
 return `<div class="cm"><header class="cb"><a class="up" href="../index.html" aria-label="교육 프로그램으로">${I(IC.back,20)}<span>교육 프로그램</span></a><b class="nm"><img src="${($('.cclg')||{}).src||''}" alt="">창체 자료실</b><nav aria-label="창체 자료실"><a id="cmT0" data-go href="${url(w.g)}">수업 자료</a><a id="cmT1" data-go href="${url(w.g,'tools')}">놀이와 인쇄물</a></nav><div class="fi" role="search">${I(IC.find,20)}<input id="cmQ" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="모든 학년의 차시 제목과 목표에서 찾기" placeholder="${total(c.sets)}차시에서 찾기" value="${ctx.esc(st.q)}"><button type="button" id="cmX" data-cclear aria-label="찾기 지우기" hidden>${I(IC.x,18)}</button><div class="pop">${words()}</div></div></header><div id="cmB"></div></div>`}
function mount(root,c){ctx=c;const w=root.querySelector('.cm'),q=root.querySelector('#cmQ');draw();
 const put=()=>{if(q.value===st.q)return;st.q=q.value;st.all=false;draw();scrollTo(0,0)};
 q.addEventListener('input',put);q.addEventListener('compositionend',put);
 const set=v=>{q.value=v;put();q.focus({preventScroll:true})};
 w.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Escape'&&st.q){e.preventDefault();set('')}if(e.target===q&&e.key==='Enter')q.blur()});
 w.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.button){e.preventDefault();go(a.getAttribute('href'));return}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.open)ys[location.hash]=scrollY;else if(d.cclear!==undefined)set('');else if(d.cw)set(d.cw);else if(d.cmore!==undefined){st.all=true;draw()}});
 const y=ys[location.hash];if(y){delete ys[location.hash];requestAnimationFrame(()=>scrollTo(0,y))}}
/* '뒤로': 첫 화면 안에서 움직인 것은 여기서, 차시 화면과 오가는 것은 app.html이 render로 */
window.CCMENU={html,mount,TART,field:s=>field(s)[2],home:s=>url(+s.grade,rank(s.sub)),back(){draw();const y=ys[location.hash]||0;scrollTo(0,y)}};
})();
