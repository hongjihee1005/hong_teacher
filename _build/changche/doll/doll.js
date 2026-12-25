/* 스티커 인형 — 골라 만들기 / 역할놀이에 맞추기 → 막대·손가락·세우는 인형, 붙이는 스티커. 오리는 선은 그림의 바깥 모양을 따라 저절로 그림 */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=CCART.h,KEY='hj-cc-doll',KIDS=['girl','boy','girl2','boy2','girl3','boy3'];
const NM={girl:'여자아이 1',boy:'남자아이 1',girl2:'여자아이 2',boy2:'남자아이 2',girl3:'여자아이 3',boy3:'남자아이 3',baby:'아기',teacher:'선생님',teacherm:'남자 선생님',mom:'엄마',dad:'아빠',grandma:'할머니',grandpa:'할아버지',woman:'이모',adult:'삼촌',stranger:'모르는 사람',cop:'경찰관',firefighter:'소방관',medic:'구급대원',doctor:'의사',nurse:'간호사',driver:'운전기사',worker:'일하는 분',cook:'조리사',scientist:'과학자',lifeguard:'안전요원'};
const FC={smile:'미소',happy:'활짝 웃음',calm:'차분함',talk:'말하는 중',wow:'놀람',oops:'당황',worry:'걱정',sad:'슬픔',cry:'눈물',angry:'화남',hurt:'아픔',none:'빈 얼굴'};
const PS={stand:'서 있기',wave:'손 흔들기',cheer:'두 손 들기',pointup:'손 들기',point:'가리키기',stop:'멈춰 손',no:'팔짱',think:'생각하기',listen:'귀 기울이기',selfhug:'나를 안기'};
const AC={'':'없음',glasses:'안경',wheelchair:'휠체어',cane:'흰 지팡이',hearing:'보청기',hanbok:'한복',helmet:'안전모',lifevest:'구명조끼',mask:'마스크'};
/* 종류: 칸 수, 한 칸 단위(mm), 발아래 높이, 이름 자리 y, 오려서 만드는 차례 */
const K={stick:{n:'막대 인형',c:2,r:2,u:.64,b:26,s:['바깥 선을 따라 오려요','뒷면에 막대나 빨대를 붙여요']},
 finger:{n:'손가락 인형',c:3,r:3,u:.38,b:48,s:['바깥 선을 따라 오려요','아래 띠를 손가락에 감아요','빗금에 풀칠해 붙여요']},
 stand:{n:'세우는 인형',c:3,r:2,u:.5,b:75,s:['인형과 받침을 오려요','굵은 선만큼 가위로 잘라요','두 틈을 엇갈려 끼워요']},
 label:{n:'붙이는 스티커',c:4,r:4,u:.325,b:20,s:['라벨지에 인쇄해요','바깥 선을 따라 오려요','공책이나 활동지에 붙여요']}};
const P={k:'stick',two:1,ez:0,cl:0,fill:1,tab:0,g:3,D:[]};
try{const v=JSON.parse(localStorage.getItem(KEY)||'0'),a=+localStorage.getItem('hj-grade');if(v)Object.assign(P,v);else if(a>=1&&a<=6){P.g=a;P.ez=a<3?1:0}}catch(e){}
if(!K[P.k])P.k='stick';P.D=(P.D||[]).filter(d=>NM[d.w]&&PS[d.p]&&FC[d.f]&&FC[d.b]);
const mk=(w,o)=>({w,p:'stand',f:'smile',b:'worry',a:'',l:0,sk:'',n:'',...o});
if(!localStorage.getItem(KEY))P.D=[mk('girl'),mk('boy')];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let L=null,cur=null,R=[],q='',sel=-1,tt;const MAX=24;
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
const list=()=>P.tab?R:P.D,two=()=>P.k==='stick'&&P.two;
/* ---- 그림 ---- */
function raw(d,back){CCART.look=d.l;CCART.raw=1;const f=back?d.b:d.f;let s;try{s=H.person(d.w,`${/cane/.test(d.a)?'stand':d.p}/${f==='none'?'smile':f}${[...d.a.split('+'),d.sk].filter(Boolean).map(x=>'+'+x).join('')}`)}finally{CCART.raw=0;CCART.look=0}
 s=s.replace(/<ellipse[^>]*opacity="\.13"\/>/,'');if(f==='none')s=s.replace(/<!--f-->.*?<!--\/f-->/g,'');return s}
/* 색칠용: 색을 빼고 선만 */
const LN='#2E3440';
function lines(s){const face=[];s=s.replace(/<!--f-->(.*?)<!--\/f-->/g,(m,x)=>{face.push(x.replace(/<[a-z]+[^>]* opacity="[^"]*"[^>]*\/>/g,'').replace(/fill="#(A8403A|F08A86|7A5A4C|6BB7E8)"/g,`fill="#fff" stroke="${LN}" stroke-width=".8"`).replace(/stroke="#(?!fff)[0-9A-Fa-f]{6}"/g,`stroke="${LN}"`));return`\u0001${face.length-1}\u0002`});
 s=s.replace(/<(path|circle|ellipse|rect)([^>]*?)\/>/g,(m,t,a)=>{if(/ opacity="/.test(a))return'';const o=a.replace(/ ?(fill|fill-opacity|stroke|stroke-width|stroke-linejoin|stroke-linecap)="[^"]*"/g,''),w=+(/stroke-width="([\d.]+)"/.exec(a)||[0,0])[1],J='stroke-linejoin="round" stroke-linecap="round"';
  if(/fill="none"/.test(a)||(!/fill="/.test(a)&&w))return w>4.2?`<${t}${o} fill="none" stroke="${LN}" stroke-width="${w+1}" ${J}/><${t}${o} fill="none" stroke="#fff" stroke-width="${w-1}" ${J}/>`:`<${t}${o} fill="none" stroke="${LN}" stroke-width="${Math.min(w||1,1.2)}" ${J}/>`;
  return`<${t}${o} fill="#fff" stroke="${LN}" stroke-width="1.1" ${J}/>`}).replace(/(<g fill="none" stroke=")#\w+/g,'$1'+LN);
 return s.replace(/\u0001(\d+)\u0002/g,(m,i)=>face[i])}
/* ---- 오리는 선 : 그림을 작은 판에 칠해 바깥 모양을 따라감 ---- */
const X0=-94,Y0=-196,GW=188,GH=250,Q=2,W=GW*Q,HH=GH*Q,mem=new Map();
const base=(d)=>{const n=d.n?H.tw(d.n,10):0;return P.k==='finger'?{x:-81,y:7,w:162,h:37,r:3}:P.k==='stand'?{x:-Math.min(118,Math.max(80,n+16))/2,y:5,w:Math.min(118,Math.max(80,n+16)),h:28,r:4}:d.n?{x:-(Math.min(P.k==='stick'?136:134,n+16))/2,y:P.k==='stick'?6:3,w:Math.min(P.k==='stick'?136:134,n+16),h:P.k==='stick'?17:14,r:6}:null};
function blur(m,r){for(let k=0;k<2;k++){const o=new Float32Array(m.length);for(let y=0;y<HH;y++){let s=0;const b=y*W;for(let x=-r;x<W;x++){if(x+r<W)s+=m[b+x+r];if(x-r-1>=0)s-=m[b+x-r-1];if(x>=0)o[b+x]=s/(2*r+1)}}for(let x=0;x<W;x++){let s=0;for(let y=-r;y<HH;y++){if(y+r<HH)s+=o[(y+r)*W+x];if(y-r-1>=0)s-=o[(y-r-1)*W+x];if(y>=0)m[y*W+x]=s/(2*r+1)}}}return m}
async function cut(d){const b=base(d),key=[d.w,d.a,d.sk&&0,d.p,d.l,P.ez,JSON.stringify(b)].join('|');if(mem.has(key))return mem.get(key);
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${HH}" viewBox="${X0} ${Y0} ${GW} ${GH}">${H.ring(raw(d).replace(/<text.*?<\/text>/g,''),'#000',P.ez?15:13)}</svg>`);await im.decode();
 const cv=document.createElement('canvas');cv.width=W;cv.height=HH;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,W,HH);const px=g.getImageData(0,0,W,HH).data;let m=new Float32Array(W*HH);for(let i=0;i<m.length;i++)m[i]=px[i*4+3]>127?1:0;
 if(P.ez){for(let y=0;y<HH;y++){let a=-1,z=-1;for(let x=0;x<W;x++)if(m[y*W+x]){if(a<0)a=x;z=x}if(a>=0)m.fill(1,y*W+a,y*W+z+1)}for(let x=0;x<W;x++){let a=-1,z=-1;for(let y=0;y<HH;y++)if(m[y*W+x]){if(a<0)a=y;z=y}if(a>=0)for(let y=a;y<=z;y++)m[y*W+x]=1}m=blur(m,18).map(v=>v>.44?1:0)}else m=blur(m,7).map(v=>v>.42?1:0);
 if(b){const f=(u,o)=>Math.round((u-o)*Q),bar=(x,y,w,h)=>{for(let j=f(y,Y0);j<f(y+h,Y0);j++)m.fill(1,j*W+f(x,X0),j*W+f(x+w,X0))};bar(b.x,b.y,b.w,b.h);bar(-13,-24,26,b.y+26)/* 발이 떠 있는 몸짓도 이름표와 이어지게 */}
 /* 구멍 메우기: 바깥에서 닿지 않는 곳 */
 const out=new Uint8Array(m.length),stk=[0];out[0]=1;while(stk.length){const i=stk.pop(),x=i%W;for(const j of[x?i-1:-1,x<W-1?i+1:-1,i-W,i+W])if(j>=0&&j<m.length&&!out[j]&&!m[j]){out[j]=1;stk.push(j)}}
 m=blur(Float32Array.from(out,v=>1-v),3);const on=(x,y)=>x>=0&&y>=0&&x<W&&y<HH&&m[y*W+x]>.5;
 let s=m.findIndex(v=>v>.5),x=s%W,y=s/W|0;const sx=x,sy=y,pt=[];let dx=1,dy=0;/* 경계를 오른쪽(안쪽이 오른손)으로 따라감 */
 do{pt.push([x,y]);const A=on(x+(dx+dy-1)/2,y+(dy-dx-1)/2),B=on(x+(dx-dy-1)/2,y+(dy+dx-1)/2);if(A){[dx,dy]=[dy,-dx]}else if(!B){[dx,dy]=[-dy,dx]}x+=dx;y+=dy}while((x!==sx||y!==sy)&&pt.length<9e3);
 const n=pt.length,V=[];for(let i=0;i<n;i+=5){let a=0,c=0;for(let k=-4;k<=4;k++){const t=pt[(i+k+n)%n];a+=t[0];c+=t[1]}V.push([a/9/Q+X0,c/9/Q+Y0])}
 const F=H.f1,z=V.length,md=(a,b)=>`${F((a[0]+b[0])/2)} ${F((a[1]+b[1])/2)}`;let p='M'+md(V[z-1],V[0]);V.forEach((v,i)=>p+=`Q${F(v[0])} ${F(v[1])} ${md(v,V[(i+1)%z])}`);p+='z';
 const xs=V.map(v=>v[0]),ys=V.map(v=>v[1]);p={p,x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};if(mem.size>300)mem.clear();mem.set(key,p);return p}
/* ---- 한 칸 ---- */
const PALE=['#FFF0C2','#DDEFF9','#E3F3D6','#FCE1DC','#EAE3F8','#DDF1EA'];
function doll(d,i,back,ct){const k=K[P.k],w=190/k.c/k.u,h=260/k.r/k.u,b=base(d),bg=P.cl?'#fff':PALE[i%6];let s='',fs=10;const g=back?'transform="scale(-1 1)"':'';
 s+=`<path d="${ct.p}" ${g} fill="#fff" stroke="#6B7686" stroke-width="${H.f1(.36/k.u*10)/10}"/>`;
 if(b){if(d.n)fs=Math.min(10,10*(b.w-(P.k==='finger'?60:8))/H.tw(d.n,10));const ty=P.k==='stand'?b.y+13.5:b.y+b.h/2+3.6;
  s+=`<rect x="${b.x+2}" y="${b.y+2}" width="${b.w-4}" height="${b.h-4}" rx="${b.r}" fill="${bg}" ${P.cl?'stroke="#9AA4B2" stroke-width=".8"':''}/>`;
  if(P.k==='finger')s+=`<path d="${Array.from({length:7},(_,j)=>`M${62+j*2.6} ${b.y+34}l-3.500 -30`).join('')}" stroke="#7E8A9A" stroke-width=".7" fill="none"/>`;
  if(d.n)s+=H.t(0,P.k==='finger'?b.y+b.h/2+4.6:ty,d.n,H.f1(fs),'#1B2436');
  if(P.k==='stand')s+=`<path d="M0 ${b.y+b.h+.6}V${b.y+16}" stroke="#1B2436" stroke-width="1.5"/><path d="M-50 71V54Q-50 43 -38 43H38Q50 43 50 54V71z" fill="${bg}" stroke="#6B7686" stroke-width=".7"/><path d="M0 42.500V55" stroke="#1B2436" stroke-width="1.5"/>`}
 const r=raw(d,back);s+=`<g ${g}>${P.cl?lines(r):r}</g>`;
 const sx=back?0:Math.max(0,ct.x1-w/2+1)-Math.max(0,-w/2-ct.x0+1);/* 팔을 뻗어 칸을 넘으면 옆으로 */
 return`<svg viewBox="${H.f1(sx-w/2)} ${H.f1(k.b-h)} ${H.f1(w)} ${H.f1(h)}" aria-hidden="true">${s}</svg>`}
let tk=0;
async function draw(){const t=++tk,D=list(),k=K[P.k],cap=k.c*k.r;if(!D.length){$('.fit').innerHTML='<p class="none">왼쪽에서 사람을 누르면 여기에 인형이 나와요.</p>';$('.fit').style.cssText='';return}
 const C=await Promise.all(D.map(d=>cut(d).catch(()=>({p:'M0 0'}))));if(t!==tk)return;
 let S=D.flatMap((d,i)=>two()?[[i,0],[i,1]]:[[i,0]]);if(P.fill)for(let n=S.length,j=0;S.length%cap;j++)S.push(S[j%n]);/* 남는 자리는 처음부터 다시 채움 */
 const cell=([i,b])=>{const d=D[i],w=`${d.n||NM[d.w]}${two()?b?' 뒷면':' 앞면':''}`;return`<div class="c${i===sel?' on':''}"><button type="button" data-i="${i}" aria-label="${esc(w)} 고치기">${doll(d,i,b,C[i])}</button></div>`};
 let h='';for(let p=0;p<S.length;p+=cap)h+=`<article class="pg"><h2>${k.n}<small>${two()?'왼쪽은 앞, 오른쪽은 뒤':P.tab&&cur?esc(cur.t):''}</small></h2><div class="gd" style="grid-template-columns:repeat(${k.c},1fr);grid-auto-rows:${H.f1(2600/k.r)/10}mm">${S.slice(p,p+cap).map(cell).join('')}</div><div><ol>${(two()?['바깥 선을 따라 오려요','앞과 뒤 사이에 막대를 넣어요','풀로 마주 붙여요']:k.s).map((s,i)=>`<li><b>${i+1}</b>${s}</li>`).join('')}</ol><footer>만든 사람: 초등교사 홍지희${CCLOGO.tag('p')}</footer></div></article>`;
 $('.fit').innerHTML=`<div class="st">${h}</div>`;size()}
function size(){const v=$('.vw'),f=$('.fit'),p=$('.st');if(!p)return;const w=p.offsetWidth,h=p.offsetHeight,h1=$('.pg').offsetHeight,sm=innerWidth<861,z=Math.min(1.25,(v.clientWidth-(sm?0:14))/w,sm?9:Math.max(.72,1.05*v.clientHeight/h1));p.style.transform=`scale(${z})`;f.style.width=w*z+'px';f.style.height=h*z+'px'}
addEventListener('resize',size);
/* ---- 화면 ---- */
const nrm=s=>s.replace(/[^0-9A-Za-z가-힣]/g,'').toLowerCase(),opt=(o,v)=>Object.entries(o).map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('');
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
function rows(){let s='',a='';for(const u of L.filter(u=>!q||nrm(u.t+u.sub+u.a).includes(nrm(q)))){if(u.sub!==a)s+=`${a?'</ul>':''}<h2>${esc(a=u.sub)}</h2><ul>`;s+=`<li><button type="button" data-u="${L.indexOf(u)}" ${u===cur?'aria-current="true"':''}>${esc(u.t)}<small>나, ${esc(u.a)}</small></button></li>`}return s?s+'</ul>':'<p>찾는 말이 든 차시가 없어요. 다른 말로 찾거나 학년을 바꿔 보세요.</p>'}
const thumb=w=>{CCART.look=0;const v=w==='baby'?'-37 -98 74 102':KIDW(w)?'-46 -129 92 133':'-58 -166 116 171';return`<svg viewBox="${v}" aria-hidden="true">${H.person(w,'stand/smile')}</svg>`};
function side(){return`<div class="gr"><button type="button" data-tab="0" aria-pressed="${!P.tab}">골라 만들기</button><button type="button" data-tab="1" aria-pressed="${!!P.tab}">역할놀이 인형</button></div>`+(P.tab?`<div class="gr g2">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="q"><input id="q" type="search" autocomplete="off" aria-label="차시 찾기" placeholder="${P.g}학년에서 찾기" value="${esc(q)}"></div><div class="ls">${L?rows():'<p>가져오고 있어요</p>'}</div>`:`<div class="who"><p>누르면 종이에 더해져요.</p>${Object.keys(NM).map(w=>`<button type="button" data-w="${w}">${thumb(w)}${NM[w]}</button>`).join('')}</div>`)}
const KIDW=w=>KIDS.includes(w),DRESS=w=>KIDW(w)||['teacher','teacherm','mom','dad','grandma','grandpa'].includes(w);
function edit(){const d=list()[sel];if(!d)return P.tab&&cur?`<p>${cur.tch?`‘${esc(cur.a)}’ 인형은 선생님이 들어요. `:'인형을 누르면 표정과 옷을 바꿀 수 있어요. '}<a href="role.html#${esc(cur.id)}/${cur.i+1}.${cur.j}" target="_blank" rel="noopener">이 역할놀이 카드 보기</a></p>`+tog():'<p>인형을 누르면 이름, 표정, 옷을 바꿀 수 있어요.</p>'+tog();
 const a=d.a.split('+')[0]||'';return`<label>이름<input data-s="n" maxlength="14" value="${esc(d.n)}" placeholder="비워도 돼요"></label><label>${two()?'앞 표정':'표정'}<select data-s="f">${opt(FC,d.f)}</select></label>${two()?`<label>뒤 표정<select data-s="b">${opt(FC,d.b)}</select></label>`:''}<label>몸짓<select data-s="p">${opt(PS,d.p)}</select></label><label>꾸밈<select data-s="a">${a&&!AC[a]?`<option value="${esc(d.a)}" selected>그대로</option>`:''}${opt(AC,a)}</select></label>${DRESS(d.w)?'<button type="button" data-x="l">다른 옷</button>':''}<button type="button" data-x="sk">살빛</button><button type="button" data-x="del">빼기</button><button type="button" data-x="ok">완료</button>`}
const ops=()=>`<div class="kd" role="group" aria-label="인형 종류">${Object.entries(K).map(([k,v])=>`<button type="button" data-k="${k}" aria-pressed="${k===P.k}">${v.n}</button>`).join('')}</div><button type="button" class="go" data-pr>인쇄하기</button>`;
const tog=()=>`<div class="op">${P.k==='stick'?`<button type="button" data-t="two" aria-pressed="${!!P.two}">앞뒤 표정</button>`:''}<button type="button" data-t="fill" aria-pressed="${!!P.fill}">한 장 가득</button><button type="button" data-t="ez" aria-pressed="${!!P.ez}">쉬운 선</button><button type="button" data-t="cl" aria-pressed="${!!P.cl}">색칠용</button></div>`;
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar">${CCLOGO.tag('lt')}<h1>스티커 인형</h1><p>두꺼운 종이에 인쇄하면 튼튼해요.</p><a href="index.html">창체 자료실</a></header><section class="side${P.tab?' rl':''}" aria-label="인형 고르기">${side()}</section><section class="main"><div class="set">${ops()}</div><div class="ed">${edit()}</div><div class="vw"><div class="fit"></div></div></section></div>`;const c=$('.ls [aria-current]');if(c)$('.ls').scrollTop=Math.max(0,c.offsetTop-$('.ls').offsetTop-90);return draw()}
const ed=()=>{$('.ed').innerHTML=edit()};
function pick(i){sel=i;$$('.gd .c').forEach(c=>c.classList.toggle('on',+$('button',c).dataset.i===i));ed()}
function role(u){cur=u;sel=-1;const l=CCART.lookOf(u.id,u.i);R=u.c.map(c=>{const a=c.a.split('+').filter(Boolean);return mk(c.w,{a:a.filter(x=>!/^sk/.test(x)).join('+'),sk:a.find(x=>/^sk/.test(x))||'',f:c.f,b:c.b,l,n:c.n})});history.replaceState(null,'',`#${u.id}/${u.i+1}.${u.j}`)}
async function load(h){const g=P.g;L=null;try{const r=await fetch(`doll/${g}.json`);if(!r.ok)throw 0;const j=await r.json();if(g!==P.g)return;L=j}catch(e){L=[];toast('역할놀이 목록을 받지 못했어요. 인터넷을 확인해 주세요');return}
 const f=h&&L.find(u=>u.id===h[1]&&u.i===+h[3]-1&&(!h[4]||u.j===+h[4]));if(h&&!f)toast('이 차시는 역할놀이 인형이 없어요');role(f||h&&L.find(u=>u.id===h[1])||L[0])}
document.addEventListener('click',async x=>{const b=x.target.closest('button');if(!b)return;const d=b.dataset,back=s=>{const e=$(s);e&&e.focus({preventScroll:true})};
 if(d.k){P.k=d.k;save();$('.set').innerHTML=ops();ed();back(`[data-k=${d.k}]`);await draw()}
 else if(d.t){P[d.t]=P[d.t]?0:1;save();b.setAttribute('aria-pressed',!!P[d.t]);if(d.t==='two')ed();await draw()}
 else if(d.tab){P.tab=+d.tab;sel=-1;save();if(P.tab&&!cur)await load();if(!P.tab)history.replaceState(null,'',location.pathname);else if(cur)role(cur);await shell();back(`[data-tab="${d.tab}"]`)}
 else if(d.g){P.g=+d.g;q='';save();await load();await shell();back(`[data-g="${d.g}"]`)}
 else if(d.u){role(L[+d.u]);$$('.ls button').forEach(e=>e===b?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));ed();await draw();$('.vw').scrollTop=0;if(innerWidth<861)$('.main').scrollIntoView({behavior:'smooth'})}
 else if(d.w){if(P.D.length>=MAX)return toast(`한 번에 ${MAX}개까지 만들 수 있어요`);const n=P.D.filter(e=>e.w===d.w).length;P.D.push(mk(d.w,{l:DRESS(d.w)?n:0}));sel=P.D.length-1;save();ed();await draw();if(innerWidth>860){const c=$('.gd .on');if(c)c.scrollIntoView({block:'nearest'})}toast(`${NM[d.w]} 인형을 더했어요`)}
 else if(d.i!==undefined){pick(+d.i)}
 else if(d.x){const e=list()[sel];if(d.x==='ok'){pick(-1);return}if(d.x==='del'){list().splice(sel,1);sel=-1;ed()}else if(d.x==='l')e.l++;else{const S=['','sk1','sk2','sk3','sk4'];e.sk=S[(S.indexOf(e.sk)+1)%5]}save();await draw()}
 else if(d.pr!==undefined){if(!list().length)return toast('먼저 인형을 골라 주세요');await draw();await document.fonts.ready;print()}});
let it;document.addEventListener('input',x=>{const e=x.target;if(e.id==='q'){q=e.value;$('.ls').innerHTML=L?rows():'';return}if(e.dataset.s==='n'){list()[sel].n=e.value.trim();save();clearTimeout(it);it=setTimeout(draw,250)}});
document.addEventListener('change',x=>{const k=x.target.dataset.s;if(k&&k!=='n'){list()[sel][k]=x.target.value;save();draw()}});
const hs=()=>/^#(g(\d)[^/]*)\/(\d+)(?:\.(\d))?/.exec(location.hash);
addEventListener('hashchange',async()=>{const h=hs();if(h){P.tab=1;P.g=+h[2];sel=-1;await load(h);shell()}});
window.DLTEST={P,K,NM,PS,mk,cut,draw,base,get L(){return L},role,ed};
(async()=>{const h=hs();if(h){P.tab=1;P.g=+h[2]}if(P.tab)await load(h);await shell();document.fonts.ready.then(draw)})();
})();
