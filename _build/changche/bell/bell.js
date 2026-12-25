/* 안전 골든벨 — 교실 TV로 반 전체가 푸는 문제. 끝까지 남기(번호) / 모둠 대항 */
(()=>{
const I=window.BELL,$=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='hj-cc-bell',RUN='hj-cc-bell-run',FIELD=['안전','건강','인성','인권','다문화','통일','독도'];
const roster=()=>{try{const o=JSON.parse(localStorage.getItem('hj-class-v1')||'null');if(!o)return null;const n=Math.max(0,Math.min(45,+o.count||0));if(!n)return null;const L=String(o.names||'').split('\n');return Array.from({length:n},(_,i)=>{const m=/^\s*(\d+)\s*번/.exec(L[i]||'');return m?+m[1]:i+1})}catch(e){return null}};
let C={g:3,f:'안전',sub:[],off:{},m:'bell',n:24,ab:[],t:4,c:10,s:20,k:['s','o','w'],snd:true};
try{const g=+localStorage.getItem('hj-grade');if(g>=1&&g<=6)C.g=g;const R=roster();if(R)C.n=R.length;C={...C,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}};
const nums=()=>{const R=roster();return R&&R.length===C.n?R:Array.from({length:C.n},(_,i)=>i+1)};
const sets=()=>I[C.g].filter(s=>s.area===C.f),all_=()=>sets().flatMap(s=>s.l.map((t,i)=>({s,i,t}))).filter(x=>x.t),les=()=>all_().filter(x=>!C.off[x.s.id+'/'+x.i]);
const head=()=>`${C.f} 골든벨`;
const BELL='<svg viewBox="0 0 200 180" class="bell" aria-hidden="true"><path d="M100 4v18" stroke="#B9831E" stroke-width="9" stroke-linecap="round"/><path d="M100 18c-37 0-52 28-54 62-2 30-9 42-22 55h152c-13-13-20-25-22-55-2-34-17-62-54-62z" fill="#FFCB52"/><path d="M100 18c37 0 52 28 54 62 2 30 9 42 22 55h-42c-6-10-4-30-6-58-2-31-10-55-28-59z" fill="#EBA92F"/><path d="M66 72c2-18 9-29 20-34" stroke="#FFF0C4" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="16" y="131" width="168" height="15" rx="7.500" fill="#D8932A"/><circle cx="100" cy="158" r="15" fill="#B9771E"/></svg>';
const O='<svg viewBox="0 0 100 100" class="{c}" role="img" aria-label="동그라미"><circle cx="50" cy="50" r="36" fill="none" stroke="#6CB4F2" stroke-width="15"/></svg>',X='<svg viewBox="0 0 100 100" class="{c}" role="img" aria-label="가위표"><path d="M19 19l62 62M81 19 19 81" stroke="#FF8D77" stroke-width="16" stroke-linecap="round"/></svg>';
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
/* ---- 소리(누른 뒤에만) ---- */
let ac;const tone=(f,t=0,d=.3,v=.13,w='sine')=>{if(!C.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0005,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.05)}catch(e){}};
const SFX={tick:()=>tone(880,0,.09,.07,'triangle'),end:()=>{tone(440,0,.3,.12,'triangle');tone(330,.2,.5,.12,'triangle')},ok:()=>[523,659,784].forEach((f,i)=>tone(f,i*.1,.4)),bell:()=>[0,.75,1.5].forEach(t=>[[660,.16],[1320,.07],[1782,.05],[2640,.03]].forEach(([f,v])=>tone(f,t,2,v)))};
/* ---- 준비 화면 ---- */
const cho=(k,l,v)=>`<div class="ch" role="group">${l.map(([a,b])=>`<button type="button" data-set="${k}" data-v="${a}" aria-pressed="${Array.isArray(v)?v.includes(a):String(v)===String(a)}">${b}</button>`).join('')}</div>`;
let show=false;
function setup(){document.body.classList.remove('on');stop();if(!sets().length)C.f='안전';const L=les(),tot=all_().length,run=load();document.title=head()+' · 초등교사 홍지희';
 $('#app').innerHTML=`<div class="set"><nav><a href="index.html">← 창체 자료실</a><a href="../../index.html">홈</a></nav><header class="hero"><div><h1>${head()}</h1><p>배운 내용을 교실 TV로 함께 풀어요. 학생은 공책이나 작은 칠판에 답을 써서 들면 돼요.</p></div>${BELL}</header>
<div class="gt" role="group" aria-label="학년">${[1,2,3,4,5,6].map(g=>`<button type="button" data-set="g" data-v="${g}" aria-pressed="${C.g===g}">${g}학년</button>`).join('')}</div>
<div class="o"><h2>무엇으로</h2><div>${cho('f',FIELD.filter(f=>I[C.g].some(s=>s.area===f)).map(f=>[f,f]),C.f)}<p class="sm">${L.length===tot?`${tot}차시에서 골고루 나와요.`:`${tot}차시 가운데 ${L.length}차시에서 나와요.`} <button type="button" class="tx" data-les aria-expanded="${show}">${show?'차시 고르기 접기':'배운 차시만 고르기'}</button></p>${show?`<div class="les"><div>${sets().map(s=>{const all=s.l.every((_,i)=>!C.off[s.id+'/'+i]);return `<section><h3>${esc(s.sub)}<button type="button" class="tx" data-all="${s.id}">${all?'모두 빼기':'모두 넣기'}</button></h3>${s.l.map((t,i)=>!t?'':`<label><input type="checkbox" data-l="${s.id}/${i}" ${C.off[s.id+'/'+i]?'':'checked'}><span>${esc(t)}</span></label>`).join('')}</section>`}).join('')}</div></div>`:''}</div></div>
<div class="o"><h2>놀이 방법</h2><div class="tw"><button type="button" data-set="m" data-v="bell" aria-pressed="${C.m==='bell'}"><b>끝까지 남기</b><span>틀린 번호를 누르면 쉬어요. 패자 부활로 다시 들어와요.</span></button><button type="button" data-set="m" data-v="team" aria-pressed="${C.m==='team'}"><b>모둠 대항</b><span>맞힌 모둠이 10점씩 받아요. 아무도 쉬지 않아요.</span></button></div></div>
${C.m==='bell'?`<div class="o"><h2>우리 반</h2><div><div class="st"><button type="button" data-n="-1" aria-label="한 명 줄이기">−</button><b>${C.n}명</b><button type="button" data-n="1" aria-label="한 명 늘리기">+</button></div><p class="sm">오늘 못 온 친구 번호를 누르면 빠져요.</p><div class="nums">${nums().map(n=>`<button type="button" data-ab="${n}" class="${C.ab.includes(n)?'off':''}" aria-pressed="${C.ab.includes(n)}">${n}</button>`).join('')}</div></div></div>`:`<div class="o"><h2>모둠</h2><div class="st"><button type="button" data-t="-1" aria-label="모둠 줄이기">−</button><b>${C.t}모둠</b><button type="button" data-t="1" aria-label="모둠 늘리기">+</button></div></div>`}
<div class="o"><h2>문제 수</h2>${cho('c',[[5,'5문제'],[10,'10문제'],[15,'15문제'],[20,'20문제'],[30,'30문제']],C.c)}</div>
<div class="o"><h2>생각할 시간</h2>${cho('s',[[0,'재지 않기'],[10,'10초'],[20,'20초'],[30,'30초'],[60,'1분']],C.s)}</div>
<div class="o"><h2>문제 종류</h2>${cho('k',[['s','번호 고르기'],['o','OX'],['w','빈칸 쓰기']],C.k)}</div>
<div class="bot"><p>${L.length?'할 때마다 다른 문제가 나와요.':'차시를 하나 넘게 골라 주세요.'}</p><div>${run?'<button type="button" class="tx" data-res>하던 골든벨 이어서 하기</button> ':''}<button type="button" class="go" data-start ${L.length?'':'disabled'}>시작하기</button></div></div><p class="maker">${CCLOGO.tag('n')}만든 사람: 초등교사 홍지희</p></div>`}
/* ---- 문제 뽑기: 차시가 골고루, 쉬운 것(OX)부터, 마지막은 골든벨 문제 ---- */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const kind=k=>k==='p'?'s':k;
function draw(D){const P=les().map(x=>{const s=D.find(d=>d.id===x.s.id);return {id:s.id,sub:s.sub,i:x.i,t:x.t,q:mix(s.l[x.i][1].filter(q=>C.k.includes(kind(q.k))))}}).filter(x=>x.q.length);
 const out=[],used=new Set(),cnt={s:0,o:0,w:0},want={s:C.g<3?.45:.42,o:C.g<3?.4:.33,w:C.g<3?.15:.25};let r=0;
 while(out.length<C.c&&r<30){let any=false;for(const x of mix(P)){if(out.length>=C.c)break;const c=x.q.filter(q=>!used.has(q.q+(q.ch?q.ch[0][0]:'')));if(!c.length)continue;any=true;
   const ks=[...new Set(c.map(q=>kind(q.k)))].sort((a,b)=>(cnt[a]+.5)/want[a]-(cnt[b]+.5)/want[b]),q=c.find(q=>q.k===ks[0])||c.find(q=>kind(q.k)===ks[0]);used.add(q.q+(q.ch?q.ch[0][0]:''));x.q=x.q.filter(y=>y!==q);cnt[ks[0]]++;out.push({...q,ch:q.ch?mix(q.ch):undefined,id:x.id,sub:x.sub,i:x.i,t:x.t})}if(!any)break;r++}
 const w={o:0,s:1,w:2};const l=out.map((q,i)=>[w[kind(q.k)]+Math.random()*1.3,q]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const j=l.map(q=>q.k).lastIndexOf('w');if(j>=0)l.push(l.splice(j,1)[0]);return l}
/* ---- 놀이 ---- */
let S=null,H=[],tm=0,iv=0,lang=null;
const saveRun=()=>{try{sessionStorage.setItem(RUN,JSON.stringify(S))}catch(e){}},load=()=>{try{const s=JSON.parse(sessionStorage.getItem(RUN)||'null');return s&&!s.end?s:null}catch(e){return null}};
const snap=()=>{H.push(JSON.stringify(S));if(H.length>80)H.shift()};
function stop(){clearInterval(iv);iv=0;try{speechSynthesis.cancel()}catch(e){}}
async function start(){const b=$('[data-start]');b.disabled=true;b.textContent='문제를 고르는 중';let D;try{const r=await fetch(`bell/${C.g}.json`);if(!r.ok)throw 0;D=await r.json()}catch(e){toast('문제를 받지 못했어요. 인터넷을 확인하고 다시 눌러 주세요');b.disabled=false;b.textContent='시작하기';return}
 const Q=draw(D);if(!Q.length){toast('고른 차시와 종류에 맞는 문제가 없어요');b.disabled=false;b.textContent='시작하기';return}
 S={m:C.m,h:head(),g:C.g,s:C.s,Q,i:0,done:false,x:[],ch:false,miss:Q.map(()=>0),in:nums().filter(n=>!C.ab.includes(n)),out:[],pt:Array(C.t).fill(0),end:false};H=[];SFX.ok();ask()}
const final=()=>S.i===S.Q.length-1||(S.m==='bell'&&S.in.length===1);
function ask(){stop();S.done=false;S.x=[];S.ch=false;tm=S.s;render();saveRun();if(S.s){const t0=performance.now();let last=S.s;iv=setInterval(()=>{const l=Math.max(0,S.s-(performance.now()-t0)/1000),c=Math.ceil(l);const e=$('.tm'),b=$('.tl i');if(b)b.style.transform=`scaleX(${l/S.s})`;if(c!==last){last=tm=c;if(e){e.textContent=c;e.classList.toggle('hot',c<=5)}if(c<=5&&c>0)SFX.tick()}if(l<=0){clearInterval(iv);iv=0;SFX.end();if(e)e.textContent='그만'}},100)}}
const pic=(a,q)=>{CCART.look=CCART.lookOf(q.id,q.i);return a?`<div class="pic">${CCART.svg(a,{})}</div>`:''};
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',cs=w=>[...w].map(c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?CHO[Math.floor(n/588)]:c}).join('');
function body(){const q=S.Q[S.i],d=S.done,src=`<p class="src">${esc(q.sub)}, ${esc(q.t)}</p>`;
 if(q.k==='o'){const o=O.replace('{c}',d?(q.a?'y':'no'):''),x=X.replace('{c}',d?(q.a?'no':'y'):'');return `${src}<h1>${esc(q.q)}</h1><div class="ox">${o}${x}</div>${d?`<div class="why">${pic(q.art,q)}<p>${esc(q.w)}</p></div>`:''}`}
 if(q.k==='w'){const n=[...q.a.replace(/\s/g,'')].length;return `${src}<h1 class="${q.q.length>62?'lg':''}">${esc(q.q).replace('□',`<span class="blk">${d?esc(q.a):'&nbsp;'}</span>`)}</h1>${d?`<div class="why">${pic(q.art,q)}<p>${esc(q.w)}</p></div>`:`<div class="hint">${/[0-9]/.test(q.a)?'<span>숫자를 써요</span>':`<span>${n}글자</span>${S.ch?`<b>${esc(cs(q.a))}</b>`:'<button type="button" data-cho>첫소리 보기</button>'}`}</div>`}`}
 const ok=q.ch.find(c=>c[1]),li=`<ol class="cs" style="margin:0;padding:0;list-style:none">${q.ch.map((c,i)=>`<li class="${d&&c[1]?'y':''}"><i>${i+1}</i><span>${esc(c[0])}</span></li>`).join('')}</ol>`,why=d?`<div class="why">${q.k==='p'?pic(q.art,q):''}<p>${esc(q.k==='s'?ok[2]:q.w)}</p></div>`:'';
 return q.k==='s'?`<h1 class="${q.q.length>46?'lg':''}">${esc(q.q)}${/\?["”]?$/.test(q.q)?'':' 어떻게 할까요?'}</h1><div class="two">${pic(d&&ok[3]||q.art,q)}${li}</div>${why}`:`${src}<h1>${esc(q.q)}</h1><div class="solo">${li}</div>${why}`}
const teamBar=b=>`<div class="tm2" style="--c:${S.pt.length}">${S.pt.map((p,i)=>b?`<button type="button" data-tm="${i}" class="${S.x.includes(i)?'y':''}" aria-pressed="${S.x.includes(i)}">${i+1}모둠<b>${S.x.includes(i)?'+10':p+'점'}</b></button>`:`<div>${i+1}모둠<b>${p}점</b></div>`).join('')}</div>`;
const same=()=>S.Q[S.i].k==='w'?' 다른 말로 썼어도 뜻이 같으면 맞은 것으로 해 주세요.':'';
function dock(){if(!S.done)return `${S.s?`<div class="tl"><i></i></div>`:''}<div class="ctl">${S.s?`<span class="tm">${tm}</span>`:''}<button type="button" class="go" data-ans>정답 보기</button></div>${S.m==='team'?teamBar(false):''}`;
 const nx=S.i===S.Q.length-1||(S.m==='bell'&&S.one)?'결과 보기':'이어서';
 return S.m==='bell'?`<div class="mk"><div><h2>${S.x.length?`<b>${S.x.length}명</b>이 쉬어요. 잘못 눌렀으면 한 번 더 누르세요.`:'<b>틀린 친구 번호</b>를 누르세요. 모두 맞혔으면 그대로 이어서 해요.'}${same()}</h2><div class="kd">${S.in.map(n=>`<button type="button" data-k="${n}" class="${S.x.includes(n)?'x':''}" aria-pressed="${S.x.includes(n)}">${n}</button>`).join('')}</div></div><button type="button" class="go" data-next>${nx}</button></div>`:`<div class="mk"><div><h2><b>맞힌 모둠</b>을 누르세요.${same()}</h2>${teamBar(true)}</div><button type="button" class="go" data-next>${nx}</button></div>`}
function render(){document.body.classList.add('on');const f=final(),k=document.activeElement&&document.activeElement.dataset,fk=k&&['k','tm'].map(a=>k[a]!==undefined?`[data-${a}="${k[a]}"]`:'').find(Boolean);
 $('#app').innerHTML=`<div class="play${f?' last':''}${S.done?' dn':''}"><div class="bar"><span class="q">${CCLOGO.tag('n')}${f?'골든벨 문제':'문제'} <b>${S.i+1}</b> / ${S.Q.length}</span>${S.m==='bell'?`<span>남은 친구 <b>${S.in.length}명</b></span>`:''}<div class="r"><button type="button" data-say>읽어 주기</button>${S.m==='bell'?`<button type="button" data-rev ${S.out.length?'':'disabled'}>패자 부활</button>`:''}<button type="button" data-undo ${H.length?'':'disabled'}>되돌리기</button><button type="button" data-chg>문제 바꾸기</button><button type="button" data-snd aria-pressed="${C.snd}">${C.snd?'소리 켜짐':'소리 꺼짐'}</button><button type="button" data-full>크게 보기</button><button type="button" data-quit>그만하기</button></div></div><div class="mid">${body()}</div><div class="dock">${dock()}</div></div>`;
 const e=$(fk||(S.done?'[data-next]':'[data-ans]'));if(e)e.focus({preventScroll:true})}
function next(){snap();const q=S.i;if(S.m==='team'){S.x.forEach(i=>S.pt[i]+=10);S.miss[q]=S.pt.length-S.x.length}else{S.miss[q]=S.x.length;const left=S.in.filter(n=>!S.x.includes(n));
  if(!left.length&&S.in.length>1&&S.i<S.Q.length-1)toast('모두 틀렸으니 이번 문제는 모두 살아남아요');else{if(left.length||S.in.length===1){S.out.push(...S.x)}else S.all=true;if(!S.all)S.in=left}}
 if(S.one||S.i>=S.Q.length-1||(S.m==='bell'&&!S.in.length)){finish();return}
 S.i++;if(S.m==='bell'&&S.in.length===1){S.one=true;toast('마지막 한 명이에요. 골든벨 문제에 도전해요!')}ask()}
function finish(){stop();S.end=true;S.n=S.i+1;saveRun();const T=S.m==='team',W=S.in;
 const R=S.Q.slice(0,S.n).map((q,i)=>[S.miss[i],q]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,5),A=q=>q.k==='o'?(q.a?'맞는 말이에요. ':'틀린 말이에요. ')+q.w:q.k==='w'?`답은 ‘${q.a}’. ${q.w}`:(c=>c[0]+(/[.!?]$/.test(c[0])?' ':'. ')+(q.w||c[2]))(q.ch.find(c=>c[1]));
 const rk=T?S.pt.map((p,i)=>({p,i})).sort((a,b)=>b.p-a.p):[],top=rk.length?rk.filter(x=>x.p===rk[0].p):[];
 const ti=T?(rk[0].p?`${top.map(x=>x.i+1+'모둠').join(', ')} ${top.length>1?'공동 우승!':'우승!'}`:'다음에 다시 도전해요'):W.length&&!S.all?`${W.length===1?W[0]+'번이':W.length+'명이'} 골든벨을 울렸어요!`:'아깝게 골든벨을 울리지 못했어요';
 const win=T?rk[0].p>0:W.length>0&&!S.all;document.body.classList.remove('on');
 $('#app').innerHTML=`<div class="end">${BELL}<h1>${ti}</h1>${T?`<ul class="rk">${rk.map(x=>`<li><span>${rk.filter(y=>y.p>x.p).length+1}등</span><span>${x.i+1}모둠</span><span>${x.p}점</span></li>`).join('')}</ul>`:win&&W.length>1?`<div class="win">${W.map(n=>`<span>${n}번</span>`).join('')}</div>`:''}
<div class="bt"><button type="button" class="go" data-again>한 판 더</button><button type="button" class="g2" data-undo>앞 문제로 돌아가기</button><button type="button" class="g2" data-home>처음 화면</button></div>
${R.length?`<section class="re"><h2>다시 살펴볼 문제</h2><ul>${R.map(([n,q])=>`<li><span>${esc(q.k==='p'?q.t:q.q.replace('□','(   )'))}</span><small>${esc(A(q))} <b>${T?`모둠 ${n}개가`:`${n}명이`} 틀렸어요.</b></small><a href="play/${q.id.replace(/-hjb1$/,'')}.html#${q.i+1}" target="_blank" rel="noopener">이 차시 다시 보기</a></li>`).join('')}</ul></section>`:''}</div>`;scrollTo(0,0);if(win)SFX.bell();$('[data-again]').focus({preventScroll:true})}
function dlg(h){const d=document.createElement('dialog');d.innerHTML=h;document.body.append(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});d.showModal();return d}
function revive(){const l=[...S.out].sort((a,b)=>a-b),d=dlg(`<h2>패자 부활</h2><p>다시 들어올 친구 번호를 누르세요.</p><div class="nums">${l.map(n=>`<button type="button" data-b="${n}" aria-pressed="false">${n}</button>`).join('')}</div><div class="df"><button type="button" class="g2" data-x>닫기</button><button type="button" class="g2" data-a>모두 다시</button><button type="button" class="go" data-ok>고른 친구 다시</button></div>`);
 const go=b=>{if(!b.length){toast('번호를 먼저 눌러 주세요');return}d.close();snap();S.out=S.out.filter(n=>!b.includes(n));S.in=[...S.in,...b].sort((a,c)=>a-c);S.one=false;saveRun();const T=iv;render();if(T)paint();toast(`${b.length}명이 다시 들어왔어요`)};
 d.addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b){b.classList.toggle('y');b.setAttribute('aria-pressed',b.classList.contains('y'))}else if(e.target.closest('[data-a]'))go(l);else if(e.target.closest('[data-ok]'))go($$('.y',d).map(b=>+b.dataset.b))})}
const paint=()=>{const e=$('.tm');if(e)e.textContent=tm};
async function change(){const b=$('[data-chg]');b.disabled=true;try{const D=await(await fetch(`bell/${S.g}.json`)).json(),q=S.Q[S.i],c0=q.k,u=new Set(S.Q.map(x=>x.q+(x.ch?x.ch.map(c=>c[0]).sort().join(''):''))),ids=new Set(S.Q.map(x=>x.id));const P=D.filter(s=>ids.has(s.id)).flatMap(s=>s.l.flatMap(([t,l],i)=>C.off[s.id+'/'+i]?[]:l.map(x=>({...x,id:s.id,sub:s.sub,i,t})))).filter(x=>kind(x.k)===kind(c0)&&!u.has(x.q+(x.ch?x.ch.map(c=>c[0]).sort().join(''):'')));
  if(!P.length){toast('바꿀 문제가 없어요');b.disabled=false;return}snap();const n=mix(P)[0];S.Q[S.i]={...n,ch:n.ch?mix(n.ch):undefined};ask()}catch(e){toast('문제를 받지 못했어요');b.disabled=false}}
function say(){try{const q=S.Q[S.i],t=S.done?(q.k==='s'||q.k==='p'?(c=>c[0]+' '+(q.w||c[2]))(q.ch.find(c=>c[1])):(q.k==='w'?q.a+'. ':q.a?'동그라미. ':'가위표. ')+q.w):q.q.replace('□',' 무엇무엇 ')+(q.ch?' '+q.ch.map((c,i)=>`${i+1}번, ${c[0]}.`).join(' '):'');speechSynthesis.cancel();const v=speechSynthesis.getVoices().find(v=>/^ko/i.test(v.lang)),u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';if(v)u.voice=v;else if(speechSynthesis.getVoices().length){toast('이 기기에는 한국어 목소리가 없어요');return}u.rate=.95;speechSynthesis.speak(u)}catch(e){toast('이 기기에서는 읽어 줄 수 없어요')}}
document.addEventListener('click',e=>{const b=e.target.closest('#app button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.set){const k=d.set,v=d.v;if(k==='k'){const l=C.k.includes(v)?C.k.filter(x=>x!==v):[...C.k,v];if(!l.length){toast('한 가지는 골라야 해요');return}C.k=l}else C[k]=['g','c','s'].includes(k)?+v:v;if(k==='g')try{localStorage.setItem('hj-grade',v)}catch(e){}keep();setup();const f=$(`[data-set="${k}"][data-v="${v}"]`);if(f)f.focus({preventScroll:true})}
 else if(d.les!==undefined){show=!show;setup();$('[data-les]').focus({preventScroll:true})}
 else if(d.all){const s=sets().find(x=>x.id===d.all),on=s.l.every((_,i)=>!C.off[s.id+'/'+i]),y=$('.les').scrollTop;s.l.forEach((_,i)=>{if(on)C.off[s.id+'/'+i]=1;else delete C.off[s.id+'/'+i]});keep();setup();$('.les').scrollTop=y}
 else if(d.n){C.n=Math.max(2,Math.min(45,C.n+ +d.n));C.ab=C.ab.filter(n=>nums().includes(n));keep();setup();$(`[data-n="${d.n}"]`).focus({preventScroll:true})}
 else if(d.t){C.t=Math.max(2,Math.min(10,C.t+ +d.t));keep();setup();$(`[data-t="${d.t}"]`).focus({preventScroll:true})}
 else if(d.ab){const n=+d.ab;C.ab=C.ab.includes(n)?C.ab.filter(x=>x!==n):[...C.ab,n];if(nums().every(x=>C.ab.includes(x)))C.ab=[];keep();setup();$(`[data-ab="${n}"]`).focus({preventScroll:true})}
 else if(d.start!==undefined)start();else if(d.res!==undefined){S=load();H=[];if(S.done){render()}else ask()}
 else if(d.ans!==undefined){stop();snap();S.done=true;SFX.ok();render();saveRun()}
 else if(d.k){const n=+d.k;S.x=S.x.includes(n)?S.x.filter(x=>x!==n):[...S.x,n];render();saveRun()}
 else if(d.tm!==undefined){const n=+d.tm;S.x=S.x.includes(n)?S.x.filter(x=>x!==n):[...S.x,n];render();saveRun()}
 else if(d.next!==undefined)next();else if(d.cho!==undefined){S.ch=true;const T=iv;render();paint()}
 else if(d.undo!==undefined){if(H.length){S=JSON.parse(H.pop());stop();if(S.done)render();else ask();saveRun()}}
 else if(d.rev!==undefined)revive();else if(d.chg!==undefined)change();else if(d.say!==undefined)say();
 else if(d.snd!==undefined){C.snd=!C.snd;keep();b.textContent=C.snd?'소리 켜짐':'소리 꺼짐';b.setAttribute('aria-pressed',C.snd)}
 else if(d.full!==undefined){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('이 기기에서는 크게 보기를 쓸 수 없어요'))}
 else if(d.quit!==undefined){const g=dlg('<h2>골든벨을 그만할까요?</h2><p>처음 화면에서 이어서 할 수 있어요.</p><div class="df"><button type="button" class="g2" data-x>계속하기</button><button type="button" class="go" data-ok>그만하기</button></div>');$('[data-ok]',g).onclick=()=>{g.close();saveRun();setup();scrollTo(0,0)}}
 else if(d.again!==undefined){C.g=S.g;setup();start()}else if(d.home!==undefined){setup();scrollTo(0,0)}});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.l;if(!k)return;if(e.target.checked)delete C.off[k];else C.off[k]=1;const y=$('.les').scrollTop;keep();setup();$('.les').scrollTop=y;const f=$(`[data-l="${k}"]`);if(f)f.focus({preventScroll:true})});
window.BELLTEST={get S(){return S},get C(){return C},draw,render,ask,set S(v){S=v}};
setup();
})();
