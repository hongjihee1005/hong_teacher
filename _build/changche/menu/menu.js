/* 창체 자료실 첫 화면(2026-12-26 선생님이 시안 셋 가운데 1을 고름): 왼쪽 글자 목록 + 오른쪽 큰 그림 한 장.
   학년 → 주제 → 차시가 한 화면. 차시 제목에 올리면 그 차시 그림으로 바뀜. '놀이와 인쇄물'·'찾기'도 같은 짜임.
   주소: #m/학년/주제 번호(ORDER) · #m/tools · #m/find */
(()=>{
const ORDER=['생활안전','교통안전','폭력예방 및 신변보호','약물 및 사이버 중독예방','재난안전','직업안전','응급처치','감염병 교육','생명존중 및 자살예방','인성교육','학교폭력 예방교육','장애인식 개선교육','장애인권교육','학생 인권 교육','다문화 이해교육','통일교육','독도 교육'];
/* 화면에 적는 짧은 이름(학생도 보는 화면이라 부드럽게) */
const NM={'폭력예방 및 신변보호':'폭력예방·신변보호','약물 및 사이버 중독예방':'약물·사이버 중독예방','감염병 교육':'감염병 예방','생명존중 및 자살예방':'생명존중','인성교육':'인성','학교폭력 예방교육':'학교폭력 예방','장애인식 개선교육':'장애 이해','장애인권교육':'장애 인권','학생 인권 교육':'학생 인권','다문화 이해교육':'다문화','통일교육':'통일','독도 교육':'독도'};
const FIELDS=[['안전',['안전']],['건강',['건강']],['인성',['인성']],['인권',['인권']],['다문화·통일·독도',['다문화','통일','독도']]];
const WORDS=['학교폭력','감염병','장애','통일','독도','심폐소생술','지진'];
/* 도구 그림(art/README.md 문법)과 한 줄 소개. art/tools.js에 도구를 더하면 두 곳에도 한 줄 — 없으면 빌드가 멈춤 */
const TART={'guide.html':'plain:yellow; teacher:point/happy@160; rules:수업/놀이/인쇄@310,140*1.1','plan.html':'plain:blue; calendar:3월@140,150; girl:cheer/happy@240; calendar:9월@340,150','log.html':'classroom; teacher:hold/happy+=check@200; ok@310,120*1.5',
'morning.html':'hallway; girl:walk/happy+bag@170; boy2:wave/happy+bag@270; clock:9@355,110*1.1','bell.html':'plain:purple; bell@240,90; boy:cheer/happy@165; girl2:cheer/happy@315','role.html':'playground; girl:stop/smile@180; boy2:stand/sad@310; say:그만해!@240,50','game.html':'plain:mint; girl3:wave/happy@140; num:1@210,190*1.1; num:2@242,150*1.1; num:3@274,190*1.1; boy3:cheer/happy@345',
'check.html':'classroom; table@240; girl2:sit/think@240; ok@340,120*1.3','doll.html':'plain:pink; girl:wave/happy@150; scissors@240,180*1.2; boy:wave/happy@330','book.html':'plain:warm; girl3:point/happy@170; book:약속@305,190*1.4',
'poster.html':'plain:mint; boy3:point/happy@160; board:우리 반/약속@305,150*1.1','letter.html':'home; mom:hold/happy+=letter@180; girl:wave/happy@280; heart@350,120'};
const TD={'guide.html':'어떤 자료를 언제 쓰면 좋은지 한 장으로 봅니다.',
'plan.html':'학년을 고르면 한 해 창체 수업을 달마다 나누어 줍니다.',
'log.html':'마친 수업을 표시하고 남은 시간을 셉니다.',
'morning.html':'아침마다 그날의 안전 이야기 하나를 함께 봅니다.',
'bell.html':'반 전체가 교실 화면을 보며 문제를 풉니다.',
'role.html':'상황 카드로 역할을 맡아 말과 행동을 연습합니다.',
'game.html':'배운 내용 문제를 풀며 말판을 돕니다.',
'check.html':'배운 것을 묻는 문제지와 답지를 인쇄합니다.',
'doll.html':'오려서 역할놀이에 쓰는 종이 인형입니다.',
'book.html':'배운 약속으로 나만의 작은 책을 만듭니다.',
'poster.html':'교실 벽에 붙이는 약속 포스터를 인쇄합니다.',
'letter.html':'배운 내용을 집에 알리는 안내장입니다.'};
/* 선생님이 쓰는 말 → 자료에 적힌 말. 셋째 칸은 화면에 알려 줄 말 */
const ALIAS=[[['핸드폰','휴대폰','휴대전화'],['스마트폰']],[['왕따'],['따돌림']],[['딥페이크'],['합성']],[['다문화'],['여러\\s*나라','문화']],[['북한'],['북한','남북']],[['예절'],['예절','인사']],[['우울','자해','자살','슬픔'],['생명존중']],[['휠체어','점자','수어'],['장애','불편한 곳']],[['인공지능','ai'],['인공지능','가짜로 만든','합성']],[['강치','동해'],['독도']],[['외국인','이주'],['다문화']],[['손씻기','마스크','백신','예방접종'],['감염병']],[['코로나','독감','전염병'],['감염병']],[['cpr'],['심폐소생술']],[['제세동기','aed'],['심장충격기']],[['안전벨트'],['안전띠']],[['화재'],['불이\\s*나','불이\\s*났','불이\\s*나지'],'불'],[['킥보드'],['이동장치']],[['유괴','납치'],['유괴','낯선']],[['담배','흡연'],['담배','흡연','금연']],[['컴퓨터'],['인터넷']]];
const MAX=60,G=[1,2,3,4,5,6];
const st={q:''};
let ctx=null,mine=3,sel=0,key='',lh=0;
const readG=()=>{try{const g=+localStorage.getItem('hj-grade');mine=g>=1&&g<=6?g:mine;sel=+(sessionStorage.getItem('hj-cc-t')||0)}catch(e){}};
const keep=()=>{try{localStorage.setItem('hj-grade',String(mine));sessionStorage.setItem('hj-cc-t',sel)}catch(e){}};
const I=(d,s)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={find:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="M15 5l-7 7 7 7"/>'};
const ar=s=>s.area||'안전',nm=x=>NM[x]||x;
const rank=n=>{const i=ORDER.indexOf(n);return i<0?99:i};
const at=(n,g)=>ctx.sets.filter(s=>s.sub===ORDER[n]&&+s.grade===g);
const total=l=>l.reduce((n,s)=>n+s.lessons.length,0);
const subs=(f,g)=>[...new Set(ctx.sets.filter(s=>+s.grade===g&&f[1].includes(ar(s))).map(s=>rank(s.sub)))].sort((a,b)=>a-b);
const url=(g,n)=>`#m/${g}/${n}`;
function where(){const m=/^#m\/(tools|find|([1-6])(?:\/(\d+))?)/.exec(location.hash);if(m&&!m[2])return m[1];if(m){mine=+m[2];if(m[3]!==undefined)sel=+m[3]}
 if(!ORDER[sel]||!at(sel,mine).length)sel=rank(ctx.sets.filter(s=>+s.grade===mine).map(s=>s.sub).sort((a,b)=>rank(a)-rank(b))[0]);keep();return 'main'}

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

/* ---- 큰 그림: 바뀔 때 앞 그림 위에 겹쳐 부드럽게 ---- */
const $=q=>document.querySelector(q);
function scene(k,make){const b=$('.cc-sc');if(!b||k===key)return;key=k;const d=document.createElement('div');d.innerHTML=make().replace('<svg','<svg preserveAspectRatio="xMidYMid slice"');b.append(d);const old=[...b.children].slice(0,-1);clearTimeout(lh);lh=setTimeout(()=>old.forEach(x=>x.remove()),260)}
const les=(s,i)=>scene(s.id+i,()=>{CCART.look=CCART.lookOf(s.id,i);const l=s.lessons[i];return l.play&&l.play.hero?ctx.artOf(l.play.hero):''});
const tool=u=>scene(u,()=>{CCART.look=0;return ctx.artOf(TART[u])});

/* ---- 왼쪽 목록 | 오른쪽 아래 판 ---- */
function main(){const {esc}=ctx,L=at(sel,mine),n=total(L);let k=0;
 return [`<nav class="gr" aria-label="학년">${G.map(g=>`<a href="${url(g,sel)}" data-rep${g===mine?' aria-current="true"':''}><b>${g}</b><span>학년</span></a>`).join('')}</nav>
<nav class="li" aria-label="주제">${FIELDS.map(f=>{const l=subs(f,mine);return l.length?`<section><h2>${f[0]}</h2><ul>${l.map(x=>`<li><a href="${url(mine,x)}" data-rep${x===sel?' aria-current="true"':''}>${esc(nm(ORDER[x]))}<small>${total(at(x,mine))}</small></a></li>`).join('')}</ul></section>`:''}).join('')}</nav>`,
`<h1>${esc(nm(ORDER[sel]))}<small>${mine}학년 ${n}차시</small></h1><ol style="--r:${Math.ceil(n/2)}">${L.map(s=>s.lessons.map((l,i)=>`<li><button type="button" data-open="${esc(s.id)}" data-les="${i}"><i>${++k}</i><span>${esc(l.t)}</span></button></li>`).join('')).join('')}</ol>`]}
const tl=()=>CCTOOLS.flatMap(g=>g[1]);
function tcap(u){const t=tl().find(x=>x[0]===u);return `<h1>${t[1]}</h1><p>${TD[u]}</p>`}
function tools(){return [`<p class="hh">놀이와 인쇄물</p><nav class="li" aria-label="놀이와 인쇄물">${CCTOOLS.map(([t,l])=>`<section><h2>${t}</h2><ul>${l.map(([u,n])=>`<li><a href="${u}" data-tool="${u}">${n}</a></li>`).join('')}</ul></section>`).join('')}</nav>`,tcap(tl()[0][0])]}
function fcap(h){return h?`<h1>${ctx.esc(h.l.t)}<small>${h.s.grade}학년 ${ctx.esc(nm(h.s.sub))}</small></h1><p>${ctx.esc(h.l.g||'')}</p>`:`<h1>창체 자료 ${total(ctx.sets)}차시</h1><p>1학년부터 6학년까지 한꺼번에 찾습니다.</p>`}
let hits=[];
function flist(){const {esc}=ctx,r=st.q.trim()?search(st.q):null;hits=r?r.hits:[];
 if(!r)return `<p class="wd">${WORDS.map(w=>`<button type="button" data-cw="${w}">${w}</button>`).join('')}</p>`;
 if(!hits.length)return `<p class="nt" role="status">맞는 수업이 없어요. 더 짧은 낱말로 찾아보세요.</p>`;
 const u=r.used.filter(x=>x[1]).map(x=>`‘${esc(x[1])}’`).join(', ');
 return `<p class="nt" role="status">${hits.length}차시${u?` (${u} 포함)`:''}</p><ul class="rs">${hits.slice(0,MAX).map((h,i)=>`<li><button type="button" data-open="${esc(h.s.id)}" data-les="${h.i}" data-h="${i}"><b>${mark(h.l.t,r.res)}</b><small>${h.s.grade}학년 ${esc(nm(h.s.sub))}</small></button></li>`).join('')}</ul>${hits.length>MAX?`<p class="nt">앞의 ${MAX}차시만 보여요. 낱말을 더하면 줄어들어요.</p>`:''}`}
const find=()=>[`<div class="fi" role="search">${I(IC.find,26)}<input id="cmQ" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="모든 학년의 차시 제목과 목표에서 찾기" placeholder="낱말로 찾기" value="${ctx.esc(st.q)}"><button type="button" id="cmX" data-cclear aria-label="찾기 지우기">${I(IC.x,20)}</button></div><div id="cmF">${flist()}</div>`,fcap(hits[0])];
function pic(v){if(v==='tools')return tool(tl()[0][0]);if(v==='find'&&hits[0])return les(hits[0].s,hits[0].i);if(v==='find')return scene('find',()=>{CCART.look=0;return ctx.artOf('plain:blue; magnifier@240,150*2; girl:point/happy@110; boy2:think/smile@370')});const s=at(sel,mine)[0];les(s,0)}
function draw(foc){const v=where(),f=foc&&document.activeElement&&document.activeElement.getAttribute('href'),[a,b]=v==='tools'?tools():v==='find'?find():main();$('#cmL').innerHTML=a;$('#cmR').innerHTML=b;$('.cm').dataset.v=v;
 document.querySelectorAll('.cm .nv a').forEach(x=>x.toggleAttribute('aria-current',x.dataset.n===v));$('.cm .nv a').href=url(mine,sel);pic(v);
 const e=f&&document.querySelector(`#cmL a[href="${CSS.escape(f)}"]`);if(e)e.focus({preventScroll:true})}

function html(c){ctx=c;readG();key='';
 return `<div class="cm"><div class="lf"><header><a class="up" href="../index.html" aria-label="교육 프로그램으로">${I(IC.back,20)}</a><img src="${($('.cclg')||{}).src||''}" alt=""><b>창체 자료실</b></header><div id="cmL"></div><nav class="nv" aria-label="창체 자료실"><a data-go data-n="main" href="#">수업 자료</a><a data-go data-n="tools" href="#m/tools">놀이와 인쇄물</a><a data-go data-n="find" href="#m/find">찾기</a></nav></div><div class="rt"><div class="cc-sc" aria-hidden="true"></div><div id="cmR"></div></div></div>`}
function mount(root,c){ctx=c;const w=root.querySelector('.cm');draw();
 w.addEventListener('input',e=>{if(e.target.id!=='cmQ')return;st.q=e.target.value;$('#cmF').innerHTML=flist();$('#cmR').innerHTML=fcap(hits[0]);pic('find')});
 const set=v=>{const q=$('#cmQ');q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}));q.focus({preventScroll:true})};
 w.addEventListener('keydown',e=>{if(e.key==='Escape'&&st.q&&!e.isComposing){e.preventDefault();set('')}});
 w.addEventListener('click',e=>{const a=e.target.closest('a');
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.button&&(a.dataset.rep!==undefined||a.dataset.go!==undefined)){e.preventDefault();const h=a.getAttribute('href');
   if(a.dataset.go!==undefined){if(h!==location.hash)history.pushState({cc:1},'',h);draw();scrollTo(0,0);const q=$('#cmQ');if(q)q.focus()}
   else{history.replaceState(history.state,'',h);draw(1);if(a.closest('.li')&&innerWidth<=900)$('.rt').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}return}
  const b=e.target.closest('button');if(!b)return;if(b.dataset.cclear!==undefined)set('');else if(b.dataset.cw)set(b.dataset.cw)});
 /* 올리거나 초점이 가면 그 그림으로 */
 const hov=e=>{const b=e.target.closest('[data-les],[data-tool]');if(!b)return;if(b.dataset.tool){tool(b.dataset.tool);$('#cmR').innerHTML=tcap(b.dataset.tool);document.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('hv',x===b));return}
  const s=ctx.sets.find(x=>x.id===b.dataset.open);les(s,+b.dataset.les);if(b.dataset.h!==undefined)$('#cmR').innerHTML=fcap(hits[+b.dataset.h])};
 w.addEventListener('mouseover',hov);w.addEventListener('focusin',hov);
 if(!location.hash.startsWith('#m/'))history.replaceState(history.state,'',url(mine,sel))}
/* '뒤로': 첫 화면 안에서 움직인 것은 여기서, 차시 화면과 오가는 것은 app.html이 render로 */
window.CCMENU={html,mount,TART,home:s=>url(+s.grade,rank(s.sub)),back(){draw();scrollTo(0,0)}};
})();
