/* 말판놀이 — 놀이판·문제 카드·말과 주사위(A4) + 교실 TV로 하는 말판. 문제는 골든벨 자료, 약속과 그림은 game/<학년>.json */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=CCART.h,F=v=>Math.round(v*100)/100,KEY='hj-cc-game',RUN='hj-cc-game-run',N=24,W=297,HT=210;
const P={g:3,id:'',off:{},n:16,map:0,sz:1,bw:0,bl:0,t:4,tab:0,snd:1};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,B=null,cur=null,L=[],PL=[],Q=[],tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
const C={'생활안전':['#5A3A22','#B4531F','#FBD091','#FFEBD0'],'교통안전':['#1B4630','#1A7A50','#B5DDA0','#DDF1F7'],'폭력예방 및 신변보호':['#2F2C6B','#5A55C8','#C5C3F2','#E6E8FC'],'약물 및 사이버 중독예방':['#0F3F4C','#0C7384','#A9DDE0','#DDF4F6'],'재난안전':['#6B1D17','#BF372B','#F8BFA9','#FDE8E0'],'직업안전':['#123A5E','#2C6FA9','#F3DC94','#E0EEF8'],'응급처치':['#7A1D30','#C5324A','#F9C3C8','#FDE9EA'],'감염병 교육':['#17503E','#23795A','#AEE3CB','#E2F6EE'],'인성교육':['#6B3550','#A94A75','#F8CBCF','#FDEDEE'],'학교폭력 예방교육':['#553318','#AF4627','#F1CE93','#FCF0D9'],'장애인식 개선교육':['#1F4675','#2A6DB6','#B6D8F7','#E3F0FD'],'장애인권교육':['#33415C','#4C67A6','#C6D3E8','#E9EEF6'],'학생 인권 교육':['#432668','#8049BE','#D8C0F4','#F1E7FC'],'다문화 이해교육':['#74301C','#B5482A','#F7D29A','#FDF1DC'],'통일교육':['#1D3F63','#2F6A90','#B4D5C0','#E0EDF5'],'독도 교육':['#0B3C5D','#1B6E9F','#9CD3EC','#DCF1FA']};
const col=()=>C[cur&&cur.sub]||C['교통안전'],vars=()=>{const c=col();return`--D:${c[0]};--M:${c[1]};--S:${c[2]};--B:${c[3]}`};
const nb=t=>t.replace(/ (?=(?:줘|줄|준|주세요|주셔|봐|볼|보자|보는|돼|거야|거예요|수 있|적 없|때)(?![가-힣]*[을를이가은는] ))/g,'\u00a0');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pic=(a,q)=>{CCART.look=CCART.lookOf(q.id,q.i);return CCART.svg(a,{})};
const ttl=()=>cur?cur.sub:'모두 섞은';
/* ---- 고른 차시의 문제와 약속 ---- */
const key=(s,i)=>s.id+'/'+i;
function gather(){L=(cur?[cur]:D).flatMap(s=>s.l.map(([i,t,p])=>({id:s.id,sub:s.sub,i,t,p}))).filter(x=>!cur||!P.off[key(x,x.i)]);
 for(const x of L)x.q=B.find(b=>b.id===x.id).l[x.i][1].map(q=>({...q,id:x.id,i:x.i,t:x.t,sub:x.sub}))}
const qk=q=>q.q+(q.ch?q.ch.map(c=>c[0]).sort().join(''):'');
/* 차시가 골고루, 종류도 골고루 */
function pick(n,not=[]){const u=new Set(not.map(qk)),cnt={s:0,o:0,w:0},K=k=>k==='p'?'s':k,out=[],pool=mix(L).map(x=>mix(x.q));
 for(let r=0;out.length<n&&r<40;r++){let any=0;for(const p of pool){if(out.length>=n)break;const c=p.filter(q=>!u.has(qk(q)));if(!c.length)continue;any=1;c.sort((a,b)=>cnt[K(a.k)]-cnt[K(b.k)]);const q=c[0];u.add(qk(q));cnt[K(q.k)]++;out.push({...q,ch:q.ch&&mix(q.ch)})}if(!any)break}return out}
function pledges(){const pool=mix(L).map(x=>mix(x.p.filter(p=>p[1])).map(p=>({t:p[0],a:p[1],id:x.id,i:x.i}))),out=[],u=new Set();for(let r=0;out.length<4&&r<9;r++)for(const p of pool){const c=p[r];if(c&&out.length<4&&!u.has(c.t)&&!u.has(c.a)){u.add(c.t).add(c.a);out.push(c)}}return out}
function deal(){gather();Q=pick(P.n);PL=pledges();while(PL.length<4&&PL.length)PL.push(PL[PL.length%2])}
/* ---- 놀이판 ---- */
const MAPS=[{d:'M31 178H245a29.500 29.500 0 0 0 0-59H52a29.500 29.500 0 0 1 0-59H262',dx:{}},{d:'M31 182H240a28 28 0 0 0 28-28V88a28 28 0 0 0-28-28H57a28 28 0 0 0-28 28V97a28 28 0 0 0 28 28H196',dx:{19:32,22:24}}];
const pel=document.createElementNS('http://www.w3.org/2000/svg','path');
function cells(m){const M=MAPS[m>>1],f=m&1;pel.setAttribute('d',M.d);const T=pel.getTotalLength();return Array.from({length:N},(_,i)=>{const p=pel.getPointAtLength(T*i/(N-1));return[F(f?W-p.x:p.x),F(p.y)]})}
/* 약속 칸은 푯말이 바로 위에 서는 자리에서 고름 */
const TY=m=>{const o=Array(N).fill('q');o[0]='s';o[N-1]='e';(m>>1?[2,5,19,22]:[2,5,10,13]).forEach(i=>o[i]='p');(m>>1?[9,14]:[8,18]).forEach(i=>o[i]='h');(m>>1?[12]:[21]).forEach(i=>o[i]='a');return o};
const wrap=(t,w,fs)=>{const o=[''];for(const x of nb(t).split(' ')){const k=o.length-1,n=o[k]?o[k]+' '+x:x;if(o[k]&&H.tw(n,fs)>w)o.push(x);else o[k]=n}return o};
const T=(x,y,t,s,f,a='middle',b=700)=>`<text x="${F(x)}" y="${F(y)}" font-family="'Gowun Dodum',Pretendard,sans-serif" font-size="${s}" font-weight="${b}" fill="${f}" text-anchor="${a}">${esc(t)}</text>`;
const PEOPLE=['girl','boy2','girl3','boy','girl2','boy3'],TC=['#D8493A','#2F6FC8','#2F8F4A','#E09A12','#8A4FC4','#13909B'];
const man=(w,p,x,y,k)=>{CCART.look=0;return`<g transform="translate(${F(x)} ${F(y)}) scale(${k})">${H.person(w,p)}</g>`};
function board(pcs=''){const c=col(),m=P.map,X=cells(m),ty=TY(m),M=MAPS[m>>1],f=m&1,Z=N-1;let s='',n=0;
 s+=`<defs><linearGradient id="gmA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[3]}"/><stop offset="1" stop-color="#fff"/></linearGradient><clipPath id="gmC"><rect width="40" height="22.500" rx="2.500"/></clipPath></defs><rect width="${W}" height="${HT}" fill="url(#gmA)"/>`;
 const cl=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 0a6 6 0 0 1 2-11 9 9 0 0 1 17-3 7 7 0 0 1 11 5 5 5 0 0 1 1 9z" fill="#fff" opacity=".8"/>`;
 s+=cl(212,25,1.05)+cl(186,43,.62)+`<path d="M0 92C46 70 92 74 148 90s104 18 149-4v124H0z" fill="${c[2]}" opacity=".42"/><path d="M0 150c58-20 112-16 164-4s96 10 133-6v70H0z" fill="${c[2]}" opacity=".5"/>`;
 const g=f?`transform="translate(${W} 0) scale(-1 1)"`:'';s+=`<g ${g} fill="none" stroke-linecap="round"><path d="${M.d}" stroke="${c[0]}" stroke-opacity=".13" stroke-width="28" transform="translate(0 1.400)"/><path d="${M.d}" stroke="#fff" stroke-width="26.500"/><path d="${M.d}" stroke="${c[2]}" stroke-width="1" stroke-dasharray="0 3.400"/></g>`;
 s+=T(14,21,`${ttl()} 말판놀이`,11.5,c[0],'start')+T(14.500,32,`${P.g}학년`,6.5,c[1],'start',400);
 /* 푯말 */
 X.forEach(([x,y],i)=>{if(ty[i]!=='p'||!PL[n])return;const p=PL[n++],w=88,h=27.5,x0=Math.max(8,Math.min(W-w-8,x-w/2+(M.dx[i]||0)*(f?-1:1))),y0=y-43.5;let fs=5.6,l=wrap(p.t,w-49,fs);while((l.length>3||l.some(t=>H.tw(t,fs)>w-51))&&fs>4){fs-=.3;l=wrap(p.t,w-49,fs)}const lh=fs*1.32;
  s+=`<path d="M${x} ${y-10}V${y0+h-2}" stroke="#C99A2E" stroke-width="2.200" stroke-linecap="round"/><rect x="${F(x0)}" y="${F(y0+.9)}" width="${w}" height="${h}" rx="4.500" fill="${c[0]}" opacity=".14"/><rect x="${F(x0)}" y="${F(y0)}" width="${w}" height="${h}" rx="4.500" fill="#FFFBEC"/><g transform="translate(${F(x0+2.5)} ${F(y0+2.5)})" clip-path="url(#gmC)">${pic(p.a,p).replace('<svg ','<svg width="40" height="22.500" preserveAspectRatio="xMidYMid slice" ')}</g>`+l.map((t,k)=>T(x0+46,y0+h/2+fs*.36+(k-(l.length-1)/2)*lh,t,F(fs),'#4A3503','start')).join('')});
 /* 칸 */
 X.forEach(([x,y],i)=>{const t=ty[i],end=t==='s'||t==='e',r=end?12.6:10.8,fl={q:i%2?c[2]:c[3],p:'#FFD766',h:'#BFE6B4',a:'#AFD6F7',s:c[1],e:c[1]}[t];
  s+=`<circle cx="${x}" cy="${F(y+.7)}" r="${r}" fill="${c[0]}" opacity=".2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${fl}" stroke="#fff" stroke-width="1.300"/>`;
  s+=end?T(x,y+2.3,t==='s'?'출발':'도착',7,'#fff'):t==='q'?T(x,y+4.1,i,11.5,c[0]):T(x,y-2.4,i,5.4,'#33425A')+T(x,y+3,{p:'약속',h:'함께',a:'한 번'}[t],4.7,'#1B2436')+T(x,y+7.5,{p:'+2칸',h:'+1칸',a:'더'}[t],t==='a'?4.7:4.2,'#1B2436','middle',t==='a'?700:400)});
 const e=X[Z],o=f?-1:1,ex=e[0]+(m>>1?o*28:0),ey=m>>1?e[1]+13:e[1]-11.5;
 s+=pcs?'':man('girl','cheer/happy',ex,ey,m>>1?.2:.17);
 s+=CCLOGO.svg(f?14:W-17,HT-9.4,7,P.bw)+T(f?22.4:W-18.4,HT-4.5,'만든 사람: 초등교사 홍지희',3.6,'#5A6676',f?'start':'end',400);
 return`<svg viewBox="0 0 ${W} ${HT}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(ttl())} 놀이판">${s}<g id="pcs">${pcs}</g></svg>`}
/* ---- 문제 카드 ---- */
const O=(s,a='')=>`<svg viewBox="0 0 100 100" ${a}><circle cx="50" cy="50" r="34" fill="none" stroke="#2F6FC8" stroke-width="15"/></svg>`,XX=(s,a='')=>`<svg viewBox="0 0 100 100" ${a}><path d="M21 21l58 58M79 21 21 79" stroke="#D8493A" stroke-width="16" stroke-linecap="round"/></svg>`;
const ques=q=>q.k==='s'?q.q+(/\?["”]?$/.test(q.q)?'':' 어떻게 할까요?'):q.q;
const KN={s:'골라 봐요',p:'골라 봐요',o:'맞을까요?',w:'빈칸을 채워요'};
const ans=q=>{if(q.k==='o')return[q.a?'맞는 말':'틀린 말',q.w];if(q.k==='w')return[q.a,q.w];const i=q.ch.findIndex(c=>c[1]);return[`${i+1}번`,q.w||q.ch[i][2]]};
function card(q,i){const[a,w]=ans(q),h=esc(nb(ques(q))),im=q.art&&(q.k==='s'||q.k==='o')?`<div class="pic">${pic(q.art,q)}</div>`:'';
 const b=q.ch?`${im?`<div class="w"><p class="q">${h}</p>${im}</div>`:`<p class="q">${h}</p>`}<ol>${q.ch.map((c,j)=>`<li><b>${j+1}</b>${esc(nb(c[0]))}</li>`).join('')}</ol>`:q.k==='w'?`<p class="q">${h.replace('□','<u style="text-decoration-color:var(--M)">&emsp;&emsp;&emsp;&emsp;</u>')}</p>`:im?`<div class="w"><p class="q">${h}</p>${im}</div>`:`<p class="q">${h}</p>`;
 return`<button type="button" class="cd" data-c="${i}" title="누르면 다른 문제로 바뀌어요"><p class="k">${KN[q.k]}<span>${esc(q.t)}</span></p><div class="b">${b}</div><p class="a"><b>답 ${esc(a)}</b>&ensp;${esc(nb(w))}</p></button>`}
const blank='<div class="cd bl"><p class="k">우리가 만든 문제</p><div class="b"><i></i><i></i><i></i></div><p class="a"><b>답</b></p></div>';
const chunk=(a,n)=>a.length?[a.slice(0,n),...chunk(a.slice(n),n)]:[];
const foot=`<footer>${CCLOGO.tag('p')}만든 사람: 초등교사 홍지희</footer>`;
const cards=()=>[...chunk(Q.map(card),8),...(P.bl?[Array(8).fill(blank)]:[])].map(x=>`<article class="pg${P.bw?' bw':''}" style="${vars()}"><div class="gd">${x.join('')}</div>${foot}</article>`).join('');
const fitc=(e=document)=>$$('.cd:not(.bl)',e).forEach(c=>{c.classList.remove('t1','t2');const b=$('.b',c),o=()=>b.scrollHeight>b.clientHeight+1;if(o()){c.classList.add('t1');if(o()){c.classList.remove('t1');c.classList.add('t2')}}});
/* ---- 말과 주사위 ---- */
const DOT={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
const dots=(n,x,y,k,r)=>DOT[n].map(([a,b])=>`<circle cx="${F(x+a*k)}" cy="${F(y+b*k)}" r="${n===1?F(r*1.4):r}" fill="${n===1?'#D8493A':'#17305C'}"/>`).join('');
function dice(){const a=30,x0=9,y0=31,tab=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0l4.500-7h21L30 0z" fill="#EEF2F7" stroke="#6B7686" stroke-width=".4"/>`;const f=(n,x,y)=>`<rect x="${x}" y="${y}" width="${a}" height="${a}" fill="#fff" stroke="#6B7686" stroke-width=".4" stroke-dasharray="1.600 1.200"/>${dots(n,x+a/2,y+a/2,7.7,2.9)}`;
 const X=x0+a,t=y0-a,b=y0+a;return tab(X,t,0)+tab(X,y0,-90)+tab(X+a,t,90)+tab(X,b+a,-90)+tab(X+a,b,90)+tab(X+a,b+a,180)+tab(x0,b,-90)+f(1,x0,y0)+f(2,X,y0)+f(6,X+a,y0)+f(5,X+2*a,y0)+f(3,X,t)+f(4,X,b)}
function pawn(i,x){const w=28,h=33,c=TC[i],one=`<g><rect x="1.200" y="1.200" width="${w-2.4}" height="${h-7.500}" rx="2" fill="${c}" opacity=".13"/>${man(PEOPLE[i],'wave/smile',w/2,h-7,.128)}<rect x="1.200" y="${h-6}" width="${w-2.4}" height="4.800" rx="1.500" fill="${c}"/>${T(w/2,h-2.3,`${i+1}번 말`,3.6,'#fff')}</g>`;
 return`<g transform="translate(${x} 0)"><rect width="${w}" height="${2*h+20}" fill="#fff" stroke="#6B7686" stroke-width=".4"/><g transform="translate(0 ${10+h})">${one}</g><g transform="translate(${w} ${10+h}) rotate(180)">${one}</g>${[10,10+h,10+2*h].map(y=>`<path d="M0 ${y}H${w}" stroke="#6B7686" stroke-width=".4" stroke-dasharray="1.600 1.200"/>`).join('')}${T(w/2,6.3,'풀칠',3.6,'#7A8596','middle',400)}${T(w/2,2*h+16.300,'풀칠',3.6,'#7A8596','middle',400)}</g>`}
const HOW=['차례를 정하고 말을 출발 칸에 놓아요. 카드는 뒤집어 쌓아요.','주사위를 던져 나온 수만큼 가요.','숫자 칸이면 옆 사람이 카드를 읽어 줘요. 답은 읽는 사람만 봐요.','맞히면 그대로 있고, 틀리면 1칸 뒤로 가요.','약속 칸이면 푯말을 다 같이 읽고 2칸 앞으로 가요.','함께 칸이면 맨 뒤에 있는 말과 나란히 1칸씩 앞으로 가요.','한 번 더 칸이면 주사위를 다시 던져요.','옮겨 간 칸에서는 카드를 뽑지 않아요. 먼저 도착하면 끝나요.'];
const kit=()=>`<article class="pg${P.bw?' bw':''}" style="${vars()}"><h2>놀이 방법</h2><ol class="how">${HOW.map((t,i)=>`<li><b>${i+1}</b>${t}</li>`).join('')}</ol><h2>말</h2><svg viewBox="0 0 190 87" width="190mm" height="87mm">${PEOPLE.map((_,i)=>pawn(i,.5+i*32.2)).join('')}</svg><h2 style="margin-top:2mm">주사위</h2><svg viewBox="0 0 190 107" width="190mm" height="107mm"><g transform="translate(0 7)">${dice()}</g>${['굵은 종이에 인쇄해요.','바깥 선을 따라 오려요.','점선을 접어요.','풀칠해 붙여요. 말은 세모로 세워요.'].map((t,i)=>T(84,81+i*7.200,`${i+1}. ${t}`,4.6,'#33425A','start',400)).join('')}</svg>${foot}</article>`;
/* ---- 화면 ---- */
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
const lst=()=>`<button type="button" data-u="" class="${cur?'':'on'}" ${cur?'':'aria-current="true"'}>모두 섞기</button>`+D.map(s=>{const on=s===cur;return`<button type="button" data-u="${s.id}" class="${on?'on':''}" ${on?'aria-current="true"':''}>${esc(s.sub)}</button>${on?`<div class="sub"><p>배운 차시만 고를 수 있어요.</p>${s.l.map(([i,t])=>`<label><input type="checkbox" data-l="${i}" ${P.off[key(s,i)]?'':'checked'}><span>${esc(t)}</span></label>`).join('')}</div>`:''}`}).join('');
const TAB=['놀이판','문제 카드','말과 주사위'];
const ed=()=>P.tab===0?`<p>${P.sz===2?'A4 두 장을 이어 붙이면 A3 크기가 돼요.':'A4 한 장에 가득 나와요.'}</p><button type="button" data-map>길 바꾸기</button><button type="button" data-pl>약속 바꾸기</button><label>크기 <select data-sz><option value="1" ${P.sz===1?'selected':''}>A4 한 장</option><option value="2" ${P.sz===2?'selected':''}>A4 두 장 잇기</option></select></label>`
 :P.tab===1?`<p>카드를 누르면 다른 문제로 바뀌어요.</p><button type="button" data-mix>모두 다시 뽑기</button><button type="button" data-bl aria-pressed="${!!P.bl}">${P.bl?'빈 카드 빼기':'빈 카드 더하기'}</button><label>카드 <select data-n>${[8,16,24,32].map(n=>`<option ${n===P.n?'selected':''} value="${n}">${n}장</option>`).join('')}</select></label>`:`<p>모둠마다 한 장씩 인쇄해요. <a href="doll.html" target="_blank" rel="noopener">스티커 인형</a>을 말로 써도 돼요.</p>`;
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar">${CCLOGO.tag('lt')}<h1>말판놀이</h1><p>인쇄해서 모둠끼리, 또는 교실 화면으로 함께 해요.</p><a href="index.html">창체 자료실</a></header>
<section class="side" aria-label="주제 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="ls">${lst()}</div></section>
<section class="main"><div class="set"><div class="kd" role="group" aria-label="보기">${TAB.map((t,i)=>`<button type="button" data-t="${i}" aria-pressed="${i===P.tab}">${t}</button>`).join('')}</div><div class="op"><button type="button" data-bw aria-pressed="${!!P.bw}">흑백</button><button type="button" data-pr>모두 인쇄하기</button><button type="button" class="go" data-tv>${S?'하던 놀이 이어서':'화면으로 하기'}</button></div></div><div class="ed">${ed()}</div><div class="vw"><div class="fit"></div></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c){const y=c.offsetTop-$('.ls').offsetTop;if(y>$('.ls').clientHeight-260)$('.ls').scrollTop=y-60}}
function draw(){const e=$('.ed');e.innerHTML=ed();$('.fit').innerHTML=`<div class="st${P.tab?'':' bd'}">${P.tab===0?`<article class="pg bd${P.bw?' bw':''}">${board()}</article>`:P.tab===1?cards():kit()}</div>`;if(P.tab===1)fitc();size()}
function size(){const v=$('.vw'),f=$('.fit'),p=$('.st');if(!p)return;const w=p.offsetWidth,h=p.offsetHeight,z=P.tab===0?Math.min(1.6,v.clientWidth/w,innerWidth<861?9:v.clientHeight/h):Math.min(1.15,(v.clientWidth-(innerWidth<861?0:14))/w);p.style.transform=`scale(${z})`;f.style.width=w*z+'px';f.style.height=h*z+'px'}
addEventListener('resize',size);
/* 인쇄: 놀이판(한 장이면 눕혀서, 두 장이면 반씩) → 카드 → 말과 주사위 */
function sheet(){const k=P.bw?' bw':'',b=board();const half=i=>{const z=1.29,x=i?-W/2*z+12:8-0,y=(296.5-HT*z)/2;return`<article class="pg bd${k}"><svg viewBox="0 0 210 296.500" style="width:210mm;height:296.5mm"><svg x="${i?12:8}" y="${F(y)}" width="${F((W/2+(i?0:4))*z)}" height="${F(HT*z)}" viewBox="${i?W/2:0} 0 ${W/2+(i?0:4)} ${HT}">${b.replace("<svg ",`<svg width="${W}" height="${HT}" `)}</svg>${i?`<path d="M12 4V292" stroke="#6B7686" stroke-width=".4"/>${T(9,150,'이 선을 오려 왼쪽 장에 겹쳐 붙여요',3.4,'#5A6676','middle',400).replace('<text','<text transform="rotate(-90 9 150)"')}`:''}</svg></article>`};
 $('#sheet').innerHTML=(P.sz===2?half(0)+half(1):`<article class="pg bd one${k}">${b}</article>`)+cards()+kit();
 /* 숨은 채로는 잴 수 없어 잠깐 화면 밖에 펼쳐 잼 */const s=$('#sheet');s.style.cssText='display:block;position:absolute;left:-9999px;top:0;width:210mm';fitc(s);s.style.cssText=''}
addEventListener('beforeprint',()=>{if(D)sheet()});
/* ---- 교실 TV 말판 ---- */
let S=null,hist=[],busy=0,ac;try{const s=JSON.parse(sessionStorage.getItem(RUN)||'null');if(s&&!s.end)S=s}catch(e){}
const keepS=()=>{try{S&&!S.end?sessionStorage.setItem(RUN,JSON.stringify(S)):sessionStorage.removeItem(RUN)}catch(e){}};
const tone=(f,t=0,d=.25,v=.1,w='sine')=>{if(!P.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0005,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.05)}catch(e){}};
const nap=t=>new Promise(r=>setTimeout(r,t));
const spot=i=>{const X=cells(P.map),p=S.pos[i],a=S.pos.map((q,j)=>q===p?j:-1).filter(j=>j>=0),k=a.indexOf(i),n=a.length,st=Math.min(8.5,24/n);return[X[p][0]+(k-(n-1)/2)*st,X[p][1]+5+(k%2)*2]};
const pcs=()=>S.pos.map((_,i)=>{const[x,y]=spot(i);return`<g class="pc${i===S.now?' me':''}" data-p="${i}" style="transform:translate(${F(x)}px,${F(y)}px)"><ellipse cy="0" rx="6" ry="2.600" fill="${TC[i]}" stroke="#fff" stroke-width=".7"/><g transform="scale(.105)">${(CCART.look=0,H.person(PEOPLE[i],'stand/smile'))}</g><circle cx="5" cy="-1.600" r="2.700" fill="${TC[i]}" stroke="#fff" stroke-width=".6"/>${T(5,-.3,i+1,3.7,'#fff')}</g>`}).join('');
const place=()=>S.pos.forEach((_,i)=>{const e=$(`#tv [data-p="${i}"]`),[x,y]=spot(i);if(e)e.style.transform=`translate(${F(x)}px,${F(y)}px)`});
const face=n=>`<svg viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="12" fill="#fff" stroke="#C9D3DF" stroke-width="1.500"/>${dots(n,30,30,14,5)}</svg>`;
const left=i=>S.pos[i]>=N-1?'도착':`${N-1-S.pos[i]}칸 남음`;
function tv(){const E=$('#tv');E.hidden=false;E.style.cssText=vars();E.innerHTML=`<div class="bx">${board(pcs())}</div><aside class="pn"><nav><button type="button" data-undo ${hist.length?'':'disabled'}>되돌리기</button><button type="button" data-snd>${P.snd?'소리 끄기':'소리 켜기'}</button><button type="button" data-new>처음부터</button><button type="button" data-out>닫기</button></nav><ul class="tm">${S.pos.map((_,i)=>`<li class="${i===S.now?'on':''}"><i style="background:${TC[i]}"></i>${i+1}모둠<span>${left(i)}</span></li>`).join('')}</ul><div class="di">${face(S.d||1)}<p>${S.now+1}모둠 차례예요</p><button type="button" class="go" data-roll>주사위 던지기</button></div></aside>`;E.scrollTop=0;$('[data-roll]').focus({preventScroll:true})}
const lefts=()=>S.pos.forEach((_,i)=>{const e=$$('#tv .tm span')[i];if(e)e.textContent=left(i)});
async function go(i,n){const s=Math.sign(n);for(let k=0;k<Math.abs(n);k++){const t=S.pos[i]+s;if(t<0||t>N-1)break;S.pos[i]=t;place();tone(s>0?520+k*50:300,0,.12,.07,'triangle');await nap(270)}lefts()}
async function roll(){if(busy)return;busy=1;hist.push(JSON.stringify(S));if(hist.length>60)hist.shift();const my=S,b=$('[data-roll]');b.disabled=true;$('[data-undo]').disabled=true;const d=$('.di svg');d.classList.add('r');let v=1;for(let k=0;k<8;k++){v=1+Math.floor(Math.random()*6);d.innerHTML=face(v).replace(/^<svg[^>]*>|<\/svg>$/g,'');tone(200+Math.random()*160,0,.05,.05,'square');await nap(85);if(S!==my)return}
 d.classList.remove('r');S.d=v;$('.di p').textContent=`${v}칸 가요`;await nap(350);await go(S.now,v);if(S!==my)return;await nap(250);if(S!==my)return;const t=TY(P.map)[S.pos[S.now]];
 if(t==='e')return over();if(t==='q')return askQ();
 if(t==='p'){const k=TY(P.map).slice(0,S.pos[S.now]).filter(x=>x==='p').length,p=PL[k];return pop(`<small>약속 칸, 다 같이 읽어요</small><div class="pic">${pic(p.a,p)}</div><h2 style="text-align:center">${esc(nb(p.t))}</h2><div class="bt"><button type="button" class="go" data-ok="p">읽었어요, 2칸 앞으로</button></div>`)}
 if(t==='h'){let z=-1;S.pos.forEach((p,i)=>{if(i!==S.now&&(z<0||p<S.pos[z]))z=i});S.z=z;return pop(`<small>함께 칸</small><h2 style="text-align:center">맨 뒤에 있는 ${z+1}모둠과 나란히 1칸씩 가요</h2><div class="bt"><button type="button" class="go" data-ok="h">함께 1칸 앞으로</button></div>`)}
 return pop('<small>한 번 더 칸</small><h2 style="text-align:center">주사위를 한 번 더 던져요</h2><div class="bt"><button type="button" class="go" data-ok="a">좋아요</button></div>')}
function pop(h){$('.ov')&&$('.ov').remove();$('#tv').insertAdjacentHTML('beforeend',`<div class="ov" role="dialog" aria-modal="true"><div class="cb">${h}</div></div>`);const b=$('.ov .go')||$('.ov button');b&&b.focus({preventScroll:true})}
function askQ(){if(!S.q.length){S.q=pick(60);if(!S.q.length)S.q=Q.slice()}S.c=S.q.shift();S.c.done=0;show()}
function show(sel){const q=S.c,d=q.done,h=esc(nb(ques(q))),im=q.art&&q.k!=='w'?`<div class="pic">${pic(d&&q.k==='s'&&q.ch.find(c=>c[1])[3]||q.art,q)}</div>`:'';let b;
 if(q.ch){const l=`<div class="cs">${q.ch.map((c,i)=>`<button type="button" data-ch="${i}" ${d?'disabled':''} class="${d?c[1]?'y':i===sel?'n':'':''}"><b>${i+1}</b>${esc(nb(c[0]))}</button>`).join('')}</div>`;b=`<h2>${h}</h2>${im&&q.k==='s'?`<div class="w">${im}${l}</div>`:l}`}
 else if(q.k==='o')b=`<h2>${h}</h2><div class="ox"><button type="button" data-ox="1" aria-label="맞는 말" ${d?'disabled':''} class="${d?q.a?'y':'n':''}">${O()}</button><button type="button" data-ox="0" aria-label="틀린 말" ${d?'disabled':''} class="${d?q.a?'n':'y':''}">${XX()}</button></div>`,d&&im&&(b=`<div class="w"><div>${b}</div>${im}</div>`);
 else b=`<h2>${h.replace('□',d?`<u>${esc(q.a)}</u>`:'<u style="text-underline-offset:.2em">&emsp;&emsp;&emsp;&emsp;</u>')}</h2>`;
 const r=q.r;pop(`<small>${S.now+1}모둠 문제, ${esc(q.t)}</small>${b}${d?`<p class="why">${r===undefined?'':`<b>${r?'맞혔어요!':'아쉬워요.'}</b> `}${esc(nb(ans(q)[1]))}</p>`:''}<div class="bt">${!d?q.k==='w'?'<button type="button" class="go" data-see>정답 보기</button>':'':r===undefined?'<button type="button" class="go" data-r="1">맞혔어요</button><button type="button" class="g2" data-r="0">틀렸어요, 1칸 뒤로</button>':`<button type="button" class="go" data-r="${r}">${r?'이어서 하기':'1칸 뒤로 가기'}</button>`}</div>`);
 if(!d&&q.k!=='w')$('.ov .cb').tabIndex=-1,$('.ov .cb').focus({preventScroll:true})}
function answer(ok,sel){S.c.done=1;S.c.r=ok?1:0;ok?[523,659,784].forEach((f,i)=>tone(f,i*.09,.35)):[330,262].forEach((f,i)=>tone(f,i*.15,.3));show(sel)}
async function close(k){$('.ov')&&$('.ov').remove();const my=S;let again=k==='a';if(k==='p')await go(S.now,2);else if(k==='h'){await go(S.z,1);if(S!==my)return;await go(S.now,1)}else if(k==='0')await go(S.now,-1);if(S!==my)return;delete S.c;if(S.pos.some(p=>p>=N-1))return over();if(!again)S.now=(S.now+1)%S.pos.length;busy=0;keepS();tv()}
function over(){busy=0;S.end=1;keepS();[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.5));const r=S.pos.map((p,i)=>[p,i]).sort((a,b)=>b[0]-a[0]),w=r.filter(x=>x[0]>=N-1);
 pop(`<h2 style="text-align:center">${w.map(x=>x[1]+1+'모둠').join(', ')} 도착!</h2><ul class="rk">${r.map(([p,i])=>`<li><span>${i+1}모둠</span><span>${left(i)}</span></li>`).join('')}</ul><p style="text-align:center">가장 기억에 남는 약속을 하나씩 말해\u00a0봐요.</p><div class="bt"><button type="button" class="go" data-new>한 판 더</button><button type="button" class="g2" data-out>닫기</button></div>`);slim()}
const slim=()=>$('.cb').style.width='min(100%,25em)';
function begin(){busy=1;const E=$('#tv');E.hidden=false;E.style.cssText=vars();E.innerHTML=`<div class="bx">${board(' ')}</div><aside class="pn"><nav><button type="button" data-out>닫기</button></nav></aside>`;S=null;
 pop(`<small>${esc(ttl())} 말판놀이</small><h2>몇 모둠이 할까요?</h2><div class="bt">${[2,3,4,5,6].map(n=>`<button type="button" class="${n===P.t?'go':'g2'}" data-tm="${n}">${n}모둠</button>`).join('')}</div><p>차례가 된 모둠이 주사위를 던지고, 숫자 칸에 서면 문제를 풀어요. 맞히면 그대로, 틀리면 1칸 뒤로 가요.</p>`)}
function out(){busy=0;$('#tv').hidden=true;$('#tv').innerHTML='';$('#app').inert=false;if(S&&S.end)S=null;if(document.fullscreenElement)document.exitFullscreen();const b=$('[data-tv]');if(b){b.textContent=S?'하던 놀이 이어서':'화면으로 하기';b.focus()}}
/* 이어서 할 때는 그 판의 주제와 길로 */
const enter=()=>{const r=document.documentElement.requestFullscreen;r&&r.call(document.documentElement).catch(()=>{});$('#app').inert=true;hist=[];if(S){busy=0;if(S.c){show0()}else tv()}else begin()};
const show0=()=>{tv();busy=1;show()};
const reset=()=>{S=null;keepS();const b=$('[data-tv]');if(b)b.textContent='화면으로 하기'};
addEventListener('keydown',x=>{if($('#tv').hidden)return;if(x.key==='Escape'&&!document.fullscreenElement)out()});
const re=(q)=>{const e=$(q);e&&e.focus({preventScroll:true})};
document.addEventListener('click',x=>{const b=x.target.closest('button');if(!b||b.disabled||!D)return;const d=b.dataset;
 if(d.g){P.g=+d.g;P.id='';reset();save();load().then(()=>re(`[data-g="${d.g}"]`))}
 else if(d.u!==undefined){const y=$('.ls').scrollTop;cur=D.find(s=>s.id===d.u)||null;P.id=d.u;reset();save();addr();deal();$('.ls').innerHTML=lst();$('.ls').scrollTop=y;draw();re(`[data-u="${d.u}"]`);if(innerWidth<861&&!cur)$('.main').scrollIntoView({behavior:'smooth'})}
 else if(d.t){P.tab=+d.t;save();$$('[data-t]').forEach(e=>e.setAttribute('aria-pressed',e===b));draw();$('.vw').scrollTop=0}
 else if(d.map!==undefined){P.map=(P.map+1)%4;reset();save();draw();re('[data-map]')}else if(d.pl!==undefined){PL=pledges();while(PL.length<4)PL.push(PL[PL.length%2]);reset();draw();re('[data-pl]')}
 else if(d.mix!==undefined){Q=pick(P.n);draw();re('[data-mix]')}else if(d.bl!==undefined){P.bl=P.bl?0:1;save();draw();re('[data-bl]');if(P.bl)$('.vw').scrollTop=1e6}
 else if(d.c){const n=pick(1,Q)[0];if(!n)toast('바꿀 문제가 더 없어요');else{Q[+d.c]=n;const y=$('.vw').scrollTop;draw();$('.vw').scrollTop=y;re(`[data-c="${d.c}"]`)}}
 else if(d.bw!==undefined){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);draw()}else if(d.pr!==undefined)document.fonts.ready.then(()=>print())
 else if(d.tv!==undefined)enter();else if(d.out!==undefined)out();else if(d.tm){P.t=+d.tm;save();S={pos:Array(P.t).fill(0),now:0,d:1,q:pick(60),pl:PL,map:P.map,g:P.g,id:P.id};busy=0;hist=[];keepS();tv()}
 else if(d.roll!==undefined)roll();else if(d.new!==undefined){hist=[];S=null;keepS();begin()}
 else if(d.undo!==undefined){if(!hist.length||busy)return;S=JSON.parse(hist.pop());keepS();tv()}else if(d.snd!==undefined){P.snd=P.snd?0:1;save();b.textContent=P.snd?'소리 끄기':'소리 켜기'}
 else if(d.ch){answer(S.c.ch[+d.ch][1],+d.ch)}else if(d.ox)answer(+d.ox===S.c.a);else if(d.see!==undefined){S.c.done=1;show()}else if(d.r)close(d.r);else if(d.ok)close(d.ok)});
document.addEventListener('change',x=>{const d=x.target.dataset;if(d.l){const k=key(cur,d.l),n=cur.l.filter(([i])=>!P.off[key(cur,i)]);if(!x.target.checked&&n.length===1){x.target.checked=true;toast('차시를 하나는 골라야 해요');return}x.target.checked?delete P.off[k]:P.off[k]=1;save();reset();deal();draw();if(Q.length<P.n)toast(`고른 차시에는 문제가 ${Q.length}개 있어요`)}else if(d.sz!==undefined){P.sz=+x.target.value;save();draw();re('[data-sz]')}else if(d.n!==undefined){P.n=+x.target.value;save();Q=Q.length>P.n?Q.slice(0,P.n):[...Q,...pick(P.n-Q.length,Q)];draw();re('[data-n]')}});
const addr=()=>history.replaceState(null,'',cur?'#'+cur.id:location.pathname+location.search);
const hs=()=>/^#(g(\d)[^/]*)/.exec(location.hash);
async function load(h){if(h)P.g=+h[2];if(!D)$('#app').innerHTML='<p class="wait">놀이판을 가져오고 있어요</p>';try{const[a,b]=await Promise.all(['game','bell'].map(async f=>{const r=await fetch(`${f}/${P.g}.json`);if(!r.ok)throw 0;return r.json()}));D=a;B=b}catch(x){$('#app').innerHTML='<div class="wait"><p>자료를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 if(h&&S&&S.id!==h[1])S=null;if(S){P.map=S.map;P.id=S.id}const id=h?h[1]:P.id;cur=D.find(s=>s.id===id)||(h||id===''&&P.v?null:D[0]);P.v=1;P.id=cur?cur.id:'';save();if(cur&&cur.l.every(([i])=>P.off[key(cur,i)]))cur.l.forEach(([i])=>delete P.off[key(cur,i)]);addr();deal();if(S)PL=S.pl;shell();if(h&&!cur)toast('이 주제는 말판놀이가 없어요');document.fonts.ready.then(()=>{if(P.tab===1)fitc();size()})}
addEventListener('hashchange',()=>{const h=hs();if(h&&(!cur||cur.id!==h[1])){reset();load(h)}});
window.GMTEST={P,get D(){return D},get S(){return S},get Q(){return Q},set(id,m,tab){cur=D.find(s=>s.id===id)||null;P.map=m;P.tab=tab;deal();draw()},ask(q){S.c={...q,done:0};show()},all(){gather();return L.flatMap(x=>x.q)},cards(q){Q=q;P.tab=1;draw()},sheet};
if(S)P.g=S.g;load(hs());
})();
