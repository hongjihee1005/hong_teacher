/* 교과 책 만들기 — 배운 낱말로 만드는 작은 책 네 가지와 반 전체가 한 쪽씩 맡는 우리 반 책(cls). 창체 자료실 약속 책(_build/changche/book/book.js)과 같은 틀(쪽마다 mm 단위 SVG 한 장, sheets()가 접는 자리에 놓음).
   글과 그림은 data/*.txt → <학년>.json(build.py) */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/[\uF100-\uF8FF]/g,frH);
/* 분수 : 활동지 글의 '3분의 2'(1과 2분의 1, [답]분의 3도)를 글자 하나(\uF100~)로 바꾸어 위아래 분수로 그림. 읽는 소리가 같아 뒤에 오는 조사는 그대로 맞음 */
const FR=[],frac=t=>typeof t!=='string'?t:t.replace(/(?:(\d+|\[\d+\])[과와] )?(\d+|\[\d+\])분의 (\d+|\[\d+\])/g,(m,w,d,n)=>{const k=(w||'')+'|'+n+'|'+d;let i=FR.findIndex(f=>f.k===k);if(i<0){i=FR.length;FR.push({k,w:w||'',n,d})}return(w&&w[0]==='['?w:'')+String.fromCharCode(0xF100+i)}),fq=t=>t[0]==='[',fd=t=>t.replace(/[[\]]/g,''),frw=f=>f.w[0]==='['?'':f.w,
FZ=.76,frg=c=>FR[c.charCodeAt(0)-0xF100],frW=f=>{const p=t=>fq(t)?1.5:rw(t,FZ);return Math.max(p(f.n),p(f.d))+.16},
frH=c=>{const f=frg(c),q=t=>fq(t)?`<u>${fd(t)}</u>`:t;return frw(f)+`<span class="fr"><i>${q(f.n)}</i><i>${q(f.d)}</i></span>`},
frT=(x,y,s,z,f,a,b,e)=>{const g=/textLength="([\d.]+)"/.exec(e),n=s.split(/[ \u00a0]/).length-1,W=g?+g[1]:tw(s,z),G=g&&n?(W-tw(s,z))/n:0,wd=t=>tw(t,z)+G*(t.split(/[ \u00a0]/).length-1),t1=(X,Y,t,Z,an)=>`<text x="${F(X)}" y="${F(Y)}" font-size="${F(Z)}" font-weight="${b}" fill="${f}" text-anchor="${an}"${an==='start'&&G?` word-spacing="${F(G)}"`:''}>${esc(t)}</text>`;let X=a==='middle'?x-W/2:a==='end'?x-W:x,o='';
 for(const p of s.split(/([\uF100-\uF8FF])/).filter(Boolean)){const c=p.charCodeAt(0);if(c<0xF100||c>0xF8FF){/^[ \u00a0]/.test(p)&&(X+=(z*LW[' ']/100+G)*p.match(/^[ \u00a0]+/)[0].length);const q=p.replace(/^[ \u00a0]+/,'');if(q)o+=t1(X,y,q.replace(/[ \u00a0]+$/,''),z,'start');X+=wd(q);continue}
  const r=frg(p),w=frw(r);if(w){o+=t1(X,y,w,z,'start');X+=tw(w,z)}const m=frW(r)*z,B=y-z*.33,bx=Y=>`<rect x="${F(X+m/2-z*.68)}" y="${F(Y)}" width="${F(z*1.36)}" height="${F(z*1.12)}" rx=".5" fill="none" stroke="#5F7388" stroke-width=".28"/>`;
  o+=`<path d="M${F(X+z*.05)} ${F(B)}h${F(m-z*.1)}" stroke="${f}" stroke-width="${F(z*.065)}"/>`+(fq(r.n)?bx(B-z*1.22):t1(X+m/2,B-z*.13,r.n,z*FZ,'middle'))+(fq(r.d)?bx(B+z*.1):t1(X+m/2,B+z*.67,r.d,z*FZ,'middle'));X+=m}
 return o};
const H=CCART.h,F=v=>Math.round(v*100)/100,KEY='hj-subjbook';
const P={g:3,s:'',id:'',off:{},k:'w',n:{},fill:null,bw:1,shp:'bag',how:1,ttl:''};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}P.ttl='';if(!P.v3){P.v3=1;P.k='w'}/* 2026-12-27 세 수준이 처음 값 */
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
const TT0='교과 책 만들기 · 초등교사 홍지희';let D=null,cur=null,B=[],seq=0,tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
/* 과목마다 [이름, 1학기 색, 2학기 색] — 색은 [짙은, 가운데, 옅은, 바탕] */
const SJ={tong:['통합',['#6B3550','#A94A75','#F8CBCF','#FEF1F2'],['#432668','#8049BE','#D8C0F4','#F4ECFD']],soc:['사회',['#123A5E','#2C6FA9','#B9DAF3','#E6F1FA'],['#0F3F4C','#0C7384','#A9DDE0','#E3F6F8']],sci:['과학',['#17503E','#23795A','#AEE3CB','#E8F8F2'],['#33502B','#4B7C30','#C4E2A4','#EEF7E6']],math:['수학',['#5A3A22','#B4531F','#FBD091','#FFF1DC'],['#6B1D17','#BF372B','#F8BFA9','#FEEDE7']],ko:['국어',['#4A3B12','#8A6A12','#F1DD9B','#FDF7E3'],['#2B3566','#4F5FB0','#C9D0F3','#EEF1FC']],en:['영어',['#4B2A63','#87489F','#E4C9F1','#F8F0FC'],['#12474A','#0F7672','#A6E0DA','#E5F7F5']]};const en=()=>cur.s==='en';
let K;const setK=()=>{const c=SJ[cur.s][(cur.q||cur.no)%2?1:2];K=P.bw?{d:'#1B2436',m:'#1B2436',s:'#fff',b:'#fff',st:'stroke="#8290A3" stroke-width=".3"'}:{d:c[0],m:c[1],s:c[2],b:c[3],st:''}};
const ttl=()=>P.ttl.trim()||(term1()?`우리 반 ${SJ[cur.s][0]} 책`:cls()?'우리 반 ':'')+(term1()?'':cur.u.replace(/\(\d\)$/,'')+(cls()?' 책':''));
/* 우리 반 책은 같은 낱말을 두 번째 맡을 때 다른 활동 — 쪽을 그리는 동안만 cf */
let cf=null;const fill=()=>L3()?0:cf!==null?cf:P.fill===null?(P.g<3?2:5):P.fill,withF=(p,f)=>{cf=p&&p.f!==undefined?p.f:null;try{return f()}finally{cf=null}};
const cls=()=>P.k==='cls',term1=()=>cls()&&P.rg!=='unit',units=()=>term1()?D.filter(u=>u.s===cur.s&&u.q===cur.q):[cur];
/* ---- 네 가지 책 : 한 쪽 크기, 약속 수 ---- */
/* 세 수준 : w 낱말 책 · c 개념 책 · s 한 장 활동지(글은 lv/*.txt). 나머지 다섯은 책 모양을 고르는 예전 책 */
const L3=()=>P.k==='w'||P.k==='c'||P.k==='s',fold=()=>P.k==='mini'||P.k==='w'||P.k==='c';
const KD={w:{n:'낱말 책',w:74.25,h:105,c:[6],d:'낱말의 뜻을 알고 써요'},c:{n:'개념 책',w:74.25,h:105,c:[6],d:'원리를 읽고 정리해요'},s:{n:'한 장 활동지',w:210,h:297,c:[3],d:'수업 한 시간에 한 장'},mini:{n:'한 장 책',w:74.25,h:105,c:[6],d:'A4 한 장을 접어요'},acc:{n:'병풍책',w:69,h:98,c:[6,10],d:'이어 붙여 길게 펼쳐요'},glue:{n:'도톰한 책',w:148.5,h:210,c:[4,6,8],d:'반 접은 종이를 붙여요'},ring:{n:'모양 책',w:90,h:130,c:[6,10],d:'오려서 고리로 묶어요'},cls:{n:'우리 반 책',w:148.5,h:210,c:Array.from({length:35},(_,i)=>i+6),df:24,d:'한 장씩 맡아 묶어요'}};
const FL=['읽고 생각 쓰기','빈칸에 낱말 쓰기','따라 쓰기','그림 보고 글 쓰기','그림도 글도 내가'],FN=i=>i===5?SJ[cur.s][0]+' 활동':FL[i];
const cnt=()=>{const k=KD[P.k],n=P.n[P.k];return k.c.includes(n)?n:k.df||k.c[0]};
/* ---- 글 ---- */
const nb=t=>String(t).replace(/\uE001 (?=\uE001)/g,'\uE001\u00a0').replace(/\bI (?=[a-z])/g,'I\u00a0').replace(/ ([÷×]) /g,'\u00a0$1\u00a0').replace(/(^| )(꼭|안|못|잘|더|또|한|두|세|내) (?=[가-힣])/g,'$1$2\u00a0').replace(/ (?=(?:줘|줄|준|주세요|봐|볼|보는|돼|수 |적 없|때|것|안에|뒤에|번 )(?![가-힣]*[을를] ))/g,'\u00a0');
/* 문장 첫 줄 들여쓰기(두 칸 = 한 글자 너비) : 맨 앞에 IN을 붙여 재고, 그릴 때는 떼고 한 글자만큼 오른쪽에서 시작 */
const IN='\uE002',ind=r=>{r.l=[r.l[0].slice(1),...r.l.slice(1)];return r};
const wrap=(t,w,z,raw)=>{const o=[''];for(const x of (raw?t:t[0]===IN?IN+nb(t.slice(1)):nb(t)).split(' ')){const k=o.length-1,n=o[k]?o[k]+' '+x:x;if(o[k]&&tw(n,z)>w)o.push(x);else o[k]=n}return o};
const T=(x,y,t,z,f,a='middle',b=700,e='')=>/[\uF100-\uF8FF]/.test(t)?frT(x,y,String(t),z,f,a,b,e):`<text x="${F(x)}" y="${F(y)}" font-size="${F(z)}" font-weight="${b}" fill="${f}" text-anchor="${a}" ${e}>${esc(t).replace(/\uE001+/g,m=>`(<tspan font-size="${F(z*BXL())}" font-weight="400" font-family="SBBox,'Malgun Gothic',sans-serif" fill="none">${'□'.repeat(m.length)}</tspan>)`)}</text>`;
/* 빈칸 : 낱말 하나를 괄호 하나로 — 글자마다(띄어쓰기도) 자리 표시 \uE001 하나, 한 글자 낱말은 쓸 자리가 있게 둘. T가 '(' 투명한 네모 ')'로 그림. 한 글자 낱말은 처음 나온 곳만, 숫자는 다른 수의 일부가 아닐 때만 */
/* 고운돋움 글꼴의 실제 글자 너비(글자 크기 100일 때). 한글은 가운뎃소리·받침 있음마다 — 양쪽 정렬이 고르려면 어림값을 쓰지 말 것 */
const HW=[92,92,90,89,93,93,91,91,87,88,89,89,87,88,90,89,90,96,94,94,90,90,88,87,90,96,94,96,89,88,90,91,88,88,94,96,90,96,88,87,86,87],LW={},RW={"20":"'","23":"i","24":"‘’j","25":"l","27":"I","29":",.","30":"!J","31":": ;°","32":"f","34":"\"","35":"tr","38":"“”","40":"[{]}()²³|","43":"s","44":"-xz","45":"1v·","46":"yc","47":"e","48":"ak","49":"g","50":"/*\\^","51":"dqF","52":"ou?pb","54":"023456789nh","55":"LS","56":"E","58":"PB$","59":"Z","60":"Y`","61":"TRKX","62":"V","64":"A","65":"+=−><×÷_~#","67":"wC","69":"D","70":"N","71":"U","72":"HG","76":"OQ","82":"mM","84":"%","85":"&","90":"@","91":"W"};for(const k in RW)for(const c of RW[k])LW[c]=+k;
const rw=(s,z)=>{let n=0;for(const c of String(s)){const k=c.charCodeAt(0)-0xac00;n+=c>='\uF100'&&c<='\uF8FF'?frW(frg(c))*100+rw(frw(frg(c)),100):k>=0&&k<11172?HW[Math.floor(k%588/28)*2+(k%28?1:0)]:c==='\u00a0'?LW[' ']:LW[c]||92}return n*z/100};
const /* 괄호 안 자리(\uE001 하나)의 너비와 낱말 사이를 벌릴 수 있는 한도 : 빈칸이 길면 줄이 덜 차므로 낱자 대신 낱말 사이를 벌림 빈칸이 있으면 fitJ가 그 너비(BS배)도 줄에 맞춰 고름 */BXL=()=>(en()?.72:1.08)*BS,GAP=()=>en()||fill()===1?1.1:.5,tw=(t,z)=>{const s=String(t),d=s[0]===IN?z:0,q=d?s.slice(1):s,n=(q.match(/\uE001/g)||[]).length;return rw(q.replace(/\uE001+/g,'()'),z)+n*z*BXL()+d},CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const box=w=>'\uE001'.repeat(Math.max(2,w.length)),rx=w=>new RegExp((/^[A-Za-z]/.test(w)?'(?<![A-Za-z])':/^[\d.]/.test(w)?'(?<![\\d.])':w.length<2?'(?<![가-힣])':'')+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(/\d$/.test(w)?'(?![\\d.]\\d|\\d)':''),/^[A-Za-z]/.test(w)?'gi':'g');
const blank=p=>{const o=p.t.replace(rx(p.w),box);return o===p.t?p.t.replace(p.w,box):o},qu=p=>fill()===1?p.u.replace(rx(p.w),/^[A-Za-z]/.test(p.w)?()=>box('five5'):box):p.u;
const hint=w=>/^[A-Za-z]/.test(w)?w.replace(/(\S)(\S*)/g,(m,a,b)=>a+'_'.repeat(Math.min(5,b.length))):[...w].map(c=>{const k=c.charCodeAt(0)-44032;return k>=0&&k<11172?CH[Math.floor(k/588)]:c===' '?' ':'\uE001'}).join('').replace(/(?<!\uE001)\uE001(?!\uE001)/g,'\uE001\uE001');
const head=p=>!p?'내가 더 찾은 것':fill()===1?hint(p.w):p.w;
/* 줄 길이를 고르게(even) — 상자에 들어가는 가장 큰 글자. 마지막 줄에 짧은 낱말만 남으면 조금 더 줄여 봄 */
const even=(t,w,r)=>{for(let q=w*.94;q>w*.45&&r.l.length>1;q-=w*.04){const l=wrap(t,q,r.z);if(l.length!==r.l.length||l.some(x=>tw(x,r.z)>q))break;r={z:r.z,l}}return r};
function fitT(t,w,h,max,lh){return even(t,w,fit0(t,w,h,max,lh))}
function fit0(t,w,h,max,lh){let best=null;for(let z=max;z>2.4;z-=.2){const l=wrap(t,w,z);if(l.some(x=>tw(x,z)>w)||l.length*lh*z>h)continue;const r={z,l};if(!best)best=r;if(l.length<2||l[l.length-1].length>2)return r;if(best.z-z>1)break}return best||{z:2.4,l:wrap(t,w,2.4)}}
let BS=1;const INK='#222B3D';
/* 본문 문장은 언제나 양쪽 정렬(an='both') : 마지막 줄만 왼쪽. 줄 나눔(붙는 빈칸을 풀거나, 한 줄에 4%까지 더 담기)과 글자 크기(처음의 78%까지)를
   함께 견주어 가장 덜 벌어지는 것을 고르고, 남는 너비는 낱말 사이(글자 폭의 절반까지)와 글자 사이에 나눔 */
const fitJ=(t,w,h,max,lh,lo=fill()===1?.62:.78,tg=1)=>{t=IN+t;BS=1;const a=fit0(t,w,h,max,lh),z0=Math.min(a.z,max*tg);let b=a,m=1e9,bs=1;for(const B of/\uE001/.test(t)?[1,1.12,1.25,1.38]:[1]){BS=B;for(let z=a.z;z>=a.z*lo&&z>2.4;z-=.05)for(const k of[1,1.04])for(const raw of[0,1]){const l=wrap(t,w*k,z,raw),e=l.length-1;if(l.length*lh*z>h||l.some((x,i)=>tw(x,z)>(i<e?w*k:w)))continue;const g=Math.max(0,...l.slice(0,-1).map(x=>Math.abs(w-tw(x,z))/z/Math.max(1,x.split(/[ \u00a0]/).length-1))),c=g+Math.abs(z0-z)/z0*1.5+(k>1?.05:0)+raw*.12+(B-1)*.12+(fill()===1||fill()===2?Math.max(0,g-GAP())*2:0)+(e&&tw(l[e],z)<w*.2?.5:0);if(c<m-.01){m=c;b={z,l};bs=B}}}BS=bs;return ind(b)};
const JU=(q,z,w,last)=>{const n=q.split(/[ \u00a0]/).length-1;return last?'':`textLength="${F(w)}" word-spacing="${F(Math.max(0,Math.min(z*GAP(),(w-tw(q,z))/Math.max(1,n))))}"`};
/* 색칠용 : 핵심 낱말 아래 밑줄(양쪽 정렬로 벌어진 만큼 함께 늘림) */
const under=(q,key,x,y,z,W)=>{const a=[...q.replace(/\u00a0/g,' ')].join(''),n=a.split(' ').length-1,t=tw(a,z),ws=W?Math.max(0,Math.min(z*GAP(),(W-t)/Math.max(1,n))):0,ls=W?(W-t-ws*n)/a.length:0,at=k=>{const b=a.slice(0,k);return tw(b,z)+ws*(b.split(' ').length-1)+ls*k};return[...a.matchAll(rx(key))].map(m=>{const l=at(m.index),e=at(m.index+key.length)-ls;return`<path d="M${F(x+l)} ${F(y)}h${F(e-l)}" stroke="${INK}" stroke-width="${F(z*.07)}"/>`}).join('')};
const say=(t,x,y,w,h,max,f=K.d,lh=1.42,key='',an='',lo)=>{const J=an==='both',r=(J?fitJ:fitT)(t,w,h,max,lh,lo,lo?.93:1),y0=y+(lo?0:(h-r.l.length*lh*r.z)/2);if(J)an='start';let L=r.l.map(esc);if(key){const j=r.l.join(' ').replace(/\u00a0/g,' '),on=new Set();for(const m of j.matchAll(rx(key)))for(let k=0;k<key.length;k++)on.add(m.index+k);let at=0;L=r.l.map(q=>{let o='',st=0;[...q].forEach((c,k)=>{const h=on.has(at+k)?1:0;if(h!==st){o+=h?`<tspan fill="${K.m}" >`:'</tspan>';st=h}o+=esc(c)});at+=q.length+1;return o+(st?'</tspan>':'')})}
 return r.l.map((q,i)=>{const e=T(an?x+(J&&!i?r.z:0):x+w/2,y0+(i+.5)*lh*r.z+r.z*.36,q,r.z,f,an||'middle',700,J?JU(q,r.z,i?w:w-r.z,i===r.l.length-1):'');return key?e.replace(/>[\s\S]*(?=<\/text>$)/,()=>'>'+L[i])+(P.bw?under(q,key,an?x+(J&&!i?r.z:0):x+(w-tw(q,r.z))/2,y0+(i+.5)*lh*r.z+r.z*.56,r.z,J&&i<r.l.length-1?(i?w:w-r.z):0):''):e}).join('')};
const cap=(t,x,y,w,h,z,c='#4A5568')=>{const r=fitT(t,w,h,z,1.25),y0=y+(h-r.l.length*1.25*r.z)/2;return r.l.map((s,i)=>T(x,y0+(i+.5)*1.25*r.z+r.z*.36,s,r.z,c,'start')).join('')};
const R=(x,y,w,h,r,f,a='')=>`<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" rx="${r}" fill="${f}" ${a}/>`;
const ln=(x,y,w,c='#9AA6B6')=>`<path d="M${F(x)} ${F(y)}h${F(w)}" stroke="${c}" stroke-width=".35"/>`;
/* 영어는 밑줄 대신 네 줄. y는 맨 아랫줄, g는 줄 사이. 셋째 줄(글자가 앉는 줄)만 진하게 */
const four=(x,y,w,g)=>[3,2,1,0].map(i=>`<path d="M${F(x)} ${F(y-i*g)}h${F(w)}" stroke="${i===1?(P.bw?'#5B6E88':K.m):'#AEB8C6'}" stroke-width="${i===1?.4:.25}" ${i===2?'stroke-dasharray="1.200 1"':''}/>`).join(''),wl=(x,y,w,room,c)=>en()?four(x,y,w,Math.min(3.400,room*.25)):ln(x,y,w,c);
const lines=(x,y,w,h,g)=>{if(en()){const n=Math.max(1,Math.floor(h/(g*1.08))),s=h/n;return Array.from({length:n},(_,i)=>wl(x,y+s*(i+1),w,s)).join('')}const n=Math.max(1,Math.floor(h/g)),s=h/n;return Array.from({length:n},(_,i)=>ln(x,y+s*(i+1),w)).join('')};
/* 흐린 글씨 위에 따라 쓰기 : 글줄마다 밑줄 */
const trace=(t,x,y,w,h,max)=>{const lh=1.78,r=fitJ(t,w,h,max,lh,.74),n=Math.max(r.l.length,Math.min(4,Math.floor(h/(r.z*1.6)))),g=Math.min(h/n,max*1.760),y0=y+(h-g*n)/2;return Array.from({length:n},(_,i)=>(en()?four(x,y0+g*(i+1)-g*.3+r.z*.36,w,r.z*.36):ln(x,y0+g*(i+1)-g*.06,w,'#C3CCD8'))+(r.l[i]?T(i?x:x+r.z,y0+g*(i+1)-g*.3,r.l[i],r.z,'#A9B4C3','start',400,JU(r.l[i],r.z,i?w:w-r.z,i===r.l.length-1)):'')).join('')};
/* 물음 칸 */
const note=(x,y,w,h)=>R(x,y,w,h,Math.min(rad(),3),P.bw?'#fff':K.b,P.bw?'stroke="#8290A3" stroke-width=".3"':'');
const think=(u,x,y,w,h,z,n=1)=>{const p=z*.85,q=Math.min(z,z*(w-p*2-0)/tw(u,z)),a=y+z*1.75,g=(h-(a-y)-z*.75)/n;return note(x,y,w,h)+T(x+p,y+z*1.42,u,q,P.bw?INK:K.d,'start')+Array.from({length:n},(_,i)=>wl(x+p,a+g*(i+1),w-p*2,g*1.05,'#8290A3')).join('')};
/* 문장(위)과 물음 칸(아래) */
const word=(p,x,y,w,h,max,g)=>{const f=fill();if(!p||f>2)return lines(x+1,y,w-2,h-1,g);if(f===2)return trace(p.t,x,y,w,h,max);const t=f?blank(p):p.t,lh=f?1.6:1.42,k=f?'':p.w;if(P.k==='glue'||cls())return say(t,x,y,w,h,max,INK,lh,k,'both');const q=P.k==='acc'?14.5:17;return say(t,x,y,w,h-q-1.2,max,INK,lh,k,'both')+think(qu(p),x,y+h-q,w,q,P.k==='acc'?3.9:4.3)};
/* ---- 그림 : 색칠용은 색이 달라지는 곳만 선으로(교실 포스터와 같은 방법) ---- */
let pid=0,jobs=[];const RAW=new Map(),LINE=new Map();
/* 빈칸 활동에서는 그림 속 글자에 답이 있으면 괄호로 가림 */
const PAR=n=>'('+'\u00a0'.repeat(Math.max(4,n*2))+')';
const hide=(s,w)=>/^\d[\d.]+°?$/.test(w)?s.replace(/(<text[^>]*>)([^<]*)(?=<\/text>)/g,(m,a,t)=>a+t.replace(new RegExp('(?<![\\d.])'+w.replace('.','\\.')+'(?![\\d.])','g'),PAR(w.length))):/[가-힣]|[A-Za-z]{3}/.test(w)?s.replace(/(<text[^>]*>)([^<]*)(?=<\/text>)/g,(m,a,t)=>a+(w.length>1?t.split(w).join(PAR(w.length)):t.trim()===w?PAR(1):t)):s;
const raw=(k,a,w)=>{if(!RAW.has(k)){CCART.flat=P.bw?1:0;const s=CCART.svg(a.replace(/^classroom(?=;.*\bboard:)/,'classroomb'),{}).replace(/^<svg[^>]*>|<\/svg>$/g,'');RAW.set(k,w?hide(s,w):s)}return RAW.get(k)};
function pic(p,x,y,w,r=3,clip=''){const h=w*9/16,id='bk'+(++pid),lk=CCART.lookOf(p.id,p.i),h1=fill()===1&&p.w?p.w:'',k=(p.bg?'bg|':'')+(P.bw?'f':'')+lk+'|'+h1+'|'+p.a;CCART.look=lk;CCART.calm=p.bg?1:0;let s=raw(k,p.a,h1);CCART.calm=0;if(p.bg)s=s.replace(/<circle[^>]*fill="(#F3E3B4|#E9B95A|#EBC25C)"[^>]*>/g,'');if(P.bw){const l=LINE.get(k);if(!l)jobs.push([k,s]);s=l?`<image href="${l.u}" width="480" height="270"/><g fill="#111">${l.t}</g>`:''}
 return`<clipPath id="${id}">${clip||R(x,y,w,h,r,'#000')}</clipPath><g clip-path="url(#${id})"><svg x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice">${s}</svg></g>${P.bw&&!clip?R(x,y,w,h,r,'none','stroke="#8290A3" stroke-width=".3"'):''}`}
/* 넓게 그리는 쪽(d·g)의 그림 : 장면은 그대로 두고 양옆에 같은 배경만 뒤집어 이어 붙여 쪽 너비를 채움(해·달·시계·창문이 둘이 되지 않게 bg에서는 뺌) */
const wide=(p,x,y,w,h,r)=>{const s=h*16/9,b={id:p.id,i:p.i,w:'',bg:1,a:p.a.split(';')[0].trim().replace(/^desert$/,'desert:1').replace(/^classroom$/,'cwall')},d=s*.014,e=(w-s)/2,one=(q,X)=>pic(q,X-d,y-d*9/16,s+2*d,0,R(X,y-d/2,s,h+d,0,'#000','shape-rendering="crispEdges"')),id='bw'+(++pid),flip=(X,a)=>`<g transform="translate(${F(2*X)} 0) scale(-1 1)">${one(b,a)}</g>`;
 return`<clipPath id="${id}">${R(x,y,w,h,r,'#000')}</clipPath><g clip-path="url(#${id})">${flip(x+e+.4*d,x+e)}${flip(x+e+s-.4*d,x+e)}${one(p,x+e)}</g>${P.bw?R(x,y,w,h,r,'none','stroke="#8290A3" stroke-width=".3"'):''}`};
const frame=(x,y,w,h,r=3)=>R(x,y,w,h,r,'#fff',`stroke="${P.bw?'#8290A3':K.m}" stroke-width=".5" stroke-dasharray="2 1.500"`)+T(x+w/2,y+h/2+1.3,'그림을 그려요',Math.min(4.6,w*.055),'#8A96A8','middle',400);
const art=(p,x,y,w,r)=>!p||fill()===4?frame(x,y,w,w*9/16,r):pic(p,x,y,w,r);
const strip=(s,keep,kind=1)=>{const d=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" width="1440" height="810">${s}</svg>`,'image/svg+xml'),v=d.documentElement;if(keep){$$('rect,circle,ellipse,path,line,polygon,polyline,image',v).forEach(e=>e.remove());$$('text',v).forEach(e=>e.setAttribute('fill','#111'));return v.innerHTML}
 $$('text',v).forEach(e=>e.remove());$$('g.ck',v).forEach(e=>e.remove());
 /* 사람: 흰 면에 까만 선(kind 1) · 사람 자리만 자홍색(kind 2) */
 $$('g.ln',v).forEach(e=>e.removeAttribute('display'));$$('g.pp',v).forEach(G=>$$('path,circle,ellipse,rect',G).forEach(e=>{const c=e.getAttribute('class')||'',f=e.getAttribute('fill')!=='none',k=e.hasAttribute('stroke'),m=kind===2?'#f0f':0;if(f){e.setAttribute('fill',m||(c==='k'?'#000':'#fff'));if(c==='n')e.setAttribute('fill','none')}if(k)e.setAttribute('stroke',m||(c==='f'?'#fff':'#000'))}));return new XMLSerializer().serializeToString(v)};
async function line(s,gray){const W=1440,HH=810,load=async k=>{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(strip(s,0,k));await im.decode();return im},im=await load(1),who=s.includes('class="pp"')?await load(2):0;const c=document.createElement('canvas');c.width=W;c.height=HH;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,W,HH);const M=new Uint8Array(W*HH);if(who){x.drawImage(who,0,0,W,HH);const q=x.getImageData(0,0,W,HH).data;for(let i=0,p=0;i<M.length;i++,p+=4)M[i]=q[p]>200&&q[p+1]<70&&q[p+2]>200?1:0;x.fillRect(0,0,W,HH)}x.drawImage(im,0,0,W,HH);const I=x.getImageData(0,0,W,HH),d=I.data,n=W*HH,dk=new Uint8Array(n),out=new Uint8Array(n);
 for(let i=0,p=0;i<n;i++,p+=4)dk[i]=d[p]*.3+d[p+1]*.59+d[p+2]*.11<118?1:0;
 const box=(a,r,and)=>{const f=(src,step,len,num,st2)=>{const o=new Uint8Array(n);for(let k=0;k<num;k++){let s=0;const b=k*st2;for(let i=-r;i<len+r;i++){if(i+r<len)s+=src[b+(i+r)*step];if(i-r-1>=0)s-=src[b+(i-r-1)*step];if(i>=0&&i<len)o[b+i*step]=and?(s>=2*r+1?1:0):(s>0?1:0)}}return o};return f(f(a,1,W,HH,W),W,HH,W,1)};
 const big=box(box(dk,7,1),9,0),E=3;for(let y=0;y<HH-E;y++)for(let X=0;X<W-E;X++){const i=y*W+X,p=i*4;if(M[i]||M[i+E]||M[i+E*W]){if(!M[i]&&dk[i])out[i]=1;continue}if(dk[i]&&(!big[i]||d[p]+d[p+1]+d[p+2]<12)){out[i]=1;continue}const q=p+E*4,u=p+E*W*4;let m=0;for(let k=0;k<3;k++)m=Math.max(m,Math.abs(d[p+k]-d[q+k]),Math.abs(d[p+k]-d[u+k]));if(m>22)out[i]=1}
 for(let i=0,p=0;i<n;i++,p+=4){const v=M[i]?34+d[p]*221/255:out[i]?34:gray&&Math.max(d[p],d[p+1],d[p+2])-Math.min(d[p],d[p+1],d[p+2])>54?212:255;d[p]=d[p+1]=d[p+2]=v;d[p+3]=255}x.putImageData(I,0,0);return{u:c.toDataURL('image/png'),t:strip(s,1)}}
/* ---- 꾸밈 ---- */
/* 낱말 줄 밑의 선 : 모든 과목이 가는 선 하나 */
const rule=(x,y,w,u=1)=>ln0(x,y,w,.28*u);const ln0=(x,y,w,sw)=>`<path d="M${F(x)} ${F(y)}h${F(w)}" stroke="${P.bw?'#3A4456':K.m}" stroke-width="${F(sw)}"/>`;
const rad=()=>1.6; /* 모서리는 모든 과목이 같게 조금만 둥글게 */
/* 낱말 줄 : 큰 낱말이 왼쪽에서 바로 시작, 쪽 번호는 오른쪽 끝에 작은 글자로 */
const gls=p=>p&&p.gl||'';
const top=(p,n,x,y,w,u=1)=>{const g=gls(p),nw=tw(n,3.300*u),r=x+w-nw-2.200*u,gz=3.700*u,gw=g?Math.min(Math.max(w*.42,w-nw-6*u-tw(head(p),7*u)),tw(g,gz)*1.04):0,G=g?fitT(g,gw,9*u,gz,1.2):null;return cap(head(p),x,y-1*u,w-nw-3*u-(gw?gw+2*u:0),10*u,7*u,P.bw?INK:K.d)+(G?G.l.map((t,i)=>T(r,y+(G.l.length>1?3.600*u+i*G.z*1.2:6.300*u),t,G.z,'#4A5568','end',400)).join(''):'')+T(x+w,y+6.300*u,n,3.300*u,P.bw?'#4A5568':K.m,'end')+rule(x,y+9.300*u,w,u)};
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+F(x+Math.cos(a)*q)+' '+F(y+Math.sin(a)*q)}return`<path d="${d}Z" fill="#fff" stroke="${P.bw?'#3A4456':K.m}" stroke-width=".5" stroke-linejoin="round"/>`};
const tag=()=>`${P.g}학년 ${cur.q?cur.q+'학기 ':''}${SJ[cur.s][0]}${cls()||P.k==='s'?'':P.k==='c'?' 개념 책':' 낱말 책'}`;
/* 표지 : 모든 단원이 같은 자리 — 학년·과목 작은 글자, 제목, 그림. 바탕 무늬·모서리 장식·상자 없음 */
const front=(x,y,w,h,z,px,py,pw)=>{const tz=Math.max(3.4,z*.42),r=fitT(ttl(),w,h-tz*1.6,z,1.22),L=r.l.length*1.22*r.z,y0=y+(h-tz*1.6-L)/2;return tagm(x+w/2,y0+tz,tz,P.bw?'#4A5568':K.m,1)+say(ttl(),x,y0+tz*1.6,w,L+.2,r.z,P.bw?INK:K.d,1.22)+pic(cov(),px,py,pw,rad())};
/* 뒤표지 : 기억에 남는 낱말 세 칸 */
const three=(x,y,w,h,u=1)=>[0,1,2].map(i=>{const g=2.5*u,q=(w-2*g)/3;return R(x+i*(q+g),y,q,h,Math.min(rad(),4)*u,'#fff',P.bw?`stroke="#8290A3" stroke-width="${F(.3*u)}"`:'')}).join('');
const area=(x,y,w,h,n)=>R(x,y,w,h,Math.min(rad(),4),'#fff',P.bw?'stroke="#8290A3" stroke-width=".3"':'')+Array.from({length:n},(_,i)=>ln(x+4,y+h*.84/n*(i+1),w-8)).join('');
const stars=(x,y,g,q)=>[0,1,2,3,4].map(i=>star(x+(i-2)*g,y,q)).join('');
const LG='{LOGO}';
/* 앞표지의 작은 글과 그 바로 앞 선생님 동그란 로고(인쇄물에서는 앞표지에만, 글자 없이). mid면 x가 가운데 */
const tagm=(x,y,z,c,mid)=>{const q=z*1.36,g=z*.36,a=mid?x-(q+g+tw(tag(),z))/2:x;return`<image class="lgm" href="${LG}" x="${F(a)}" y="${F(y-z*.36-q/2)}" width="${F(q)}" height="${F(q)}"${P.bw?' style="filter:grayscale(1)"':''}/>`+T(a+q+g,y,tag(),z,c,'start')};
const nm=(x,y,w,z)=>{const a=w*.66;return T(x,y,`${P.g}학년`,z,K.d,'start')+ln(x+H.tw(`${P.g}학년`,z)+1.5,y+1,Math.max(6,a-H.tw(`${P.g}학년`,z)-z-3),K.m)+T(x+a,y,'반',z,K.d,'end')+T(x,y+z*2.1,'이름',z,K.d,'start')+ln(x+H.tw('이름',z)+2,y+z*2.1+1,w-H.tw('이름',z)-2,K.m)};
const cov=()=>({a:cur.cv,id:cur.id,i:1});
const KEEP='기억에 남는 낱말 세 가지',SAY='새롭게 알게 된 것',STAR='재미있었던 만큼 별을 색칠해요',WHO='읽어 준 사람';
/* 종이를 접는 책의 표지·뒤표지 : 세 책 모두 가로세로 비가 같아 u(한 장 책을 1로 본 크기)로만 키움. 제목 · 쪽 너비를 가득 채운 그림 · 이름 줄 차례이고 글자는 모두 왼쪽 한 줄(m)에 맞춤 */
const front2=(w,h,u,m=6*u,name=1)=>{const ph=w*9/16,py=40.500*u,ink=P.bw?INK:K.d,z=4.100*u,y=h-9*u,q=tw(`${P.g}학년`,z),x2=m+q+12.500*u,x3=x2+tw('반',z)+4*u,x4=x3+tw('이름',z)+1.500*u,tw1=w-m-7*u,z1=Math.min(10.800*u,(w-m-9*u)/tw(ttl(),1)),r=z1>8.200*u?{z:z1,l:[ttl()]}:fitT(ttl(),tw1,25*u,10.800*u,1.22),L=r.l.length*1.22*r.z,y0=py-4*u-L;
 return R(0,0,w,h,0,K.b)+tagm(m,y0-1.800*u,3.700*u,P.bw?'#4A5568':K.m)+say(ttl(),m,y0,tw1,L+.3*u,r.z,ink,1.22,'','start')+pic(cov(),0,py,w,0)
 +(name?T(m,y,`${P.g}학년`,z,ink,'start')+ln(m+q+1.500*u,y+u,9.500*u,K.m)+T(x2,y,'반',z,ink,'start')+T(x3,y,'이름',z,ink,'start')+ln(x4,y+u,w-6*u-x4,K.m):'')};
const back2=(w,h,u,more)=>{const c=P.bw?INK:K.d,m=6*u,W=w-12*u,t=(y,a)=>T(m,y*u,a,4.100*u,c,'start'),[a,b,d,e,f,g]=more?[9.500,10,31,14,77,92.500]:[11.500,12,36,24,73,90],q=tw(WHO,4.100*u)+2*u;
 return R(0,0,w,h,0,K.b)+t(a,KEEP)+three(m,(a+3)*u,W,b*u,u)+t(d,SAY)+area(m,(d+3)*u,W,e*u,2)+(more?t(56.500,'더 알고 싶은 것')+area(m,59.500*u,W,9*u,1):'')+t(f,STAR)+stars(m+21.500*u,(f+6)*u,9*u,3.500*u)+t(g,WHO)+ln(m+q,(g+1)*u,W-q,K.m)};
/* ---- 과목 활동(fill 5) : 낱말마다 다른 짜임. p.act = [종류, 제목, 이름표] — 종류는 act.txt. (x,y,w,h)는 낱말 줄 아래 자리, u는 한 장 책을 1로 본 크기 */
const grid4=(x,y,w,h,g,e='')=>{let d='';for(let i=x+g;i<x+w-.4;i+=g)d+=`M${F(i)} ${F(y)}v${F(h)}`;for(let i=y+g;i<y+h-.4;i+=g)d+=`M${F(x)} ${F(i)}h${F(w)}`;return`<path d="${d}" stroke="${P.bw?'#D5DBE4':K.s}" stroke-width=".22" ${e}/>`};
/* 짜임은 하나 — 그림 · 문장(쪽 너비 그대로, 글자 크기 같게, 첫 줄 자리 같게) · 제목 줄 · 칸. 넓게 그리는 쪽(d·g)만 그림을 낮게 두고(wide — 너비는 다른 쪽과 같게) 칸을 크게. 세 가지·차례·생각은 가로줄에 씀(그리는 활동만 세로 칸) */
const act=(p,x,y,w,h,u)=>{const[k,q,lab]=p.act,edge=P.bw?'#8290A3':K.s,mk=P.bw?INK:K.m,dk=P.bw?INK:K.d,rr=Math.min(rad(),3)*u,g=1.8*u,sw=F(.35*u),big=k==='d'||k==='g',drw=/그려|그리/.test(q);
 const one=tw(IN+p.t,(en()?4.300:3.950)*u)<w,SH=(one?8.500:en()?12:16.800)*u,W=big?39*u:Math.min(one||!en()?w:w*.9,(h-48.5*u)*16/9),ph=W*9/16,sy=y+ph+2.600*u,Y=sy+SH,B=Y+7*u+(k==='c'||k==='s'&&drw?1.200*u:0),H=y+h-B;
 const hd=(W<w-1?wide(p,x,y,w,ph,rad()):pic(p,x,y,W,rad()))+say(p.t,x,sy,w,SH,4.550*u,INK,1.36,p.w,'both',.86);
 const z0=Math.min(4.400*u,4.400*u*w/tw(q,4.400*u)),tt=T(x,Y+4.500*u,q,z0,dk,'start');
 const bx=(X,Y,W,H,f='#fff')=>R(X,Y,W,H,rr,f,`stroke="${edge}" stroke-width="${sw}"`),hl=(X,Y,W,c=edge)=>`<path d="M${F(X)} ${F(Y)}h${F(W)}" stroke="${c}" stroke-width="${F(.3*u)}"/>`,lns=(X,Y,W,H,n)=>Array.from({length:n},(_,i)=>wl(X,Y+H/n*(i+1)-2.400*u,W,Math.min(H/n,12*u))).join('');
 /* 이름표가 달린 세로 칸 */
 const lb=(X,Y,W,H,t,n)=>{const z=Math.min(3.900*u,3.900*u*W/tw(t,3.900*u)),b=5.400*u;return n?T(X,Y+3.600*u,t,z,mk,'start')+lns(X,Y+b-1*u,W,H-b+3*u,n):T(X+W/2,Y+3.600*u,t,z,mk)+bx(X,Y+b,W,H-b)};
 /* 앞에 이름표나 번호가 달린 가로줄 */
 const rows=ls=>{ls=ls.join()==='하나,둘,셋'?['1','2','3']:ls;const n=ls.length,q=H/n,z=3.800*u,num=ls[0]==='1',b=num?6*u:Math.min(w*.4,Math.max(12*u,Math.max(...ls.map(t=>tw(t,z)))+3*u));
  return ls.map((t,i)=>{const zz=Math.min(z,z*(b-2*u)/tw(t,z)),y1=B+q*i,Z=y1+q-1.200*u;return T(x,en()?Z-1.6*u:Z-.9*u,t,zz,mk,'start')+(en()?four(x+b,Z,w-b,Math.min(3.200*u,(q-2.400*u)/3)):ln(x+b,Z,w-b))}).join('')};
 /* 예시 답(an)에 맞춘 칸 : 글자 하나는 십자 칸, 짧은 낱말은 그림 낱말 카드, 1·2학년 국어·통합 문장은 원고지, 짧은 답은 한 줄, 그 밖은 두 줄 */
 const an=String(p.an[0]).trim(),its=an.split(',').map(t=>t.trim()),len=Math.max(...its.map(t=>t.length)),kid=P.g<3&&(cur.s==='ko'||cur.s==='tong');
 const dash=d=>`<path d="${d}" stroke="${P.bw?'#B4BECB':K.s}" stroke-width="${F(.3*u)}" stroke-dasharray="${F(1.200*u)} ${F(u)}"/>`;
 const cross=()=>{const c=col(3,3*u);return[0,1,2].map(i=>{const[a,b]=c(i),z=Math.min(b,H),X=a+(b-z)/2,Z=B+(H-z)/2;return bx(X,Z,z,z)+dash(`M${F(X+z/2)} ${F(Z+.6*u)}v${F(z-1.200*u)}M${F(X+.6*u)} ${F(Z+z/2)}h${F(z-1.200*u)}`)}).join('')};
 const cards=()=>[0,1,2].map(i=>{const[a,b]=col(3,2.200*u)(i),t=B+H-8.500*u;return bx(a,B,b,H)+dash(`M${F(a+1.200*u)} ${F(t)}h${F(b-2.400*u)}`)}).join('');
 const cells=()=>{const n=9,z=w/n,m=Math.max(1,Math.floor((H+.9*u)/(z+.9*u))),v=m>1?(H-m*z)/(m-1):0;return Array.from({length:m},(_,j)=>{const Z=B+j*(z+Math.min(v,1.500*u));let d='';for(let i=1;i<n;i++)d+=`M${F(x+i*z)} ${F(Z)}v${F(z)}`;return R(x,Z,w,z,0,'#fff',`stroke="${edge}" stroke-width="${sw}"`)+`<path d="${d}" stroke="${P.bw?'#8290A3':K.m}" stroke-width="${F(.25*u)}"/>`}).join('')};
 const col=(n,m)=>i=>[x+i*((w-m*(n-1))/n+m),(w-m*(n-1))/n];let o;
 if(k==='d'){const q=w/12,m=cur.s==='math',Q=m?q*Math.floor((H+.4*u)/q):H;o=m?R(x,B,w,Q,0,'#fff')+grid4(x,B,w,Q,q)+R(x,B,w,Q,0,'none',`stroke="${edge}" stroke-width="${sw}"`):bx(x,B,w,H);if(/\?$/.test(p.act[1]))o+=T(x+2.200*u,B+5*u,'그림으로 그려요',3.300*u,'#7C8798','start',400)}
 else if(k==='g'){const q=w/14,n=Math.floor((H-7.500*u)/q);o=R(x,B,w,q*n,0,'#fff')+grid4(x,B,w,q*n,q)+R(x,B,w,q*n,0,'none',`stroke="${edge}" stroke-width="${sw}"`)+T(x+w-25*u,y+h-.9*u,'답',4*u,mk,'start')+ln(x+w-19*u,y+h,19*u)}
 else if(k==='m'){const q=H/3,L=i=>B+q*(i+1)-1.800*u,t=(X,i,a)=>T(X,L(i)-.9*u,a,3.800*u,mk,'start'),no=/자리 수|수 규칙|큰 수|도형|어림하기/.test(p.act[1])||P.g===3&&/^(소수|분수) 문제/.test(p.act[1]);o=t(x,0,'문제')+ln(x+10*u,L(0),w-10*u)+ln(x+10*u,L(1),w-10*u)+(no?'':t(x,2,'식')+ln(x+10*u,L(2),w*.62-14*u))+t(x+w*.62,2,'답')+ln(x+w*.62+6*u,L(2),w*.38-6*u)}
 else if(k==='c'){const c=col(2,4*u);o=[0,1].map(i=>{const[a,b]=c(i);return lb(a,B,b,H,lab[i],drw?0:2)}).join('')}
 else if(k==='w')o=drw?[0,1,2].map(i=>{const[a,b]=col(3,g)(i);return bx(a,B,b,H)}).join(''):its.length<4&&len<2&&kid?cross():its.length===3&&len<6&&!en()&&cur.s!=='math'?cards():rows(['1','2','3']);
 else if(k==='s')o=drw?[0,1,2].map(i=>{const[a,b]=col(3,g)(i);return lb(a,B,b,H,lab[i],0)}).join(''):rows(lab);
 else if(k==='p')o=rows(['처음 생각','알아본 것']);
 else if(kid)o=cells();
 else if(an.length<9&&!en())o=ln(x,B+H*.55,w,'#8290A3');
 else o=lns(x,B,w,H+1.6*u,2);
 return hd+tt+o};
/* ---- 쪽 : t = c 표지, p 약속, b 뒤표지 ---- */
const PG={
 mini:{c:(w,h)=>front2(w,h,1),
  p:(w,h,p,n)=>fill()===5&&p?top(p,n,5,4.500,w-10)+act(p,5,16,w-10,84.500,1):top(p,n,5,4.500,w-10)+art(p,5,16.500,w-10,rad())+word(p,5,55.500,w-10,44.500,6.600,10.500),
  b:(w,h)=>back2(w,h,1)},
 /* 병풍책 : 한 장 책과 같은 짜임을 .929배로 */
 acc:{
  c:(w,h)=>front2(w,h,w/74.25),
  p:(w,h,p,n)=>top(p,n,4.650,4.200,w-9.300,.929)+(fill()===5&&p?act(p,4.650,14.900,w-9.300,78.500,.929):art(p,4.650,15.300,w-9.300,rad())+word(p,4.650,51.600,w-9.300,41.300,6.100,9.750)),
  b:(w,h)=>back2(w,h,w/74.25)},
 glue:{c:(w,h)=>front2(w,h,2),
  p:(w,h,p,n)=>fill()===5&&p?top(p,n,10,8,w-20,1.75)+act(p,10,28.500,w-20,172,2):top(p,n,10,8,w-20,1.75)+art(p,10,29.200,w-20,rad()*1.5)+word(p,10,105,w-20,43,13,14)+think(p?qu(p):'어디에서 찾았나요?',10,152,w-20,48,7,2),
  b:(w,h)=>back2(w,h,2,1)}
};
/* 모양 책 : 책가방과 집, 위쪽 구멍 하나로 묶음 */
const SH={bag:{n:'책가방',d:'M19 22H31C31 9 36 3 45 3S59 9 59 22H71Q87 22 87 38V112Q87 127 72 127H18Q3 127 3 112V38Q3 22 19 22Z',hy:13,py:38,px:13,wy:76,wh:46,wx:13,ww:64},house:{n:'집',d:'M45 2L89 39H82V127H8V39H1Z',hy:14,py:41,px:13,wy:79.5,wh:44,wx:13,ww:64}};
const S0=()=>SH[P.shp];
const hull=(w,h)=>{const s=S0();return`<path d="${s.d}" fill="${K.b}" stroke="#6B7686" stroke-width=".45" stroke-linejoin="round"/><circle cx="45" cy="${s.hy}" r="3" fill="#fff" stroke="#6B7686" stroke-width=".45"/>`};
PG.ring={
 c:(w,h)=>{const s=S0(),k=P.shp==='house';return hull()+(k?front(23,19,44,21,7,s.px,43,64):tagm(13,28.500,3.600,P.bw?'#4A5568':K.m)+say(ttl(),13,30,65,11,7.600,P.bw?INK:K.d,1.24,'','start')+pic(cov(),13,44,64,rad()))+nm(13,95,64,5)},
 p:(w,h,p,n)=>{const s=S0(),k=P.shp==='house';return hull()+(k?T(45,22.800,n,3.200,P.bw?'#4A5568':K.m)+say(head(p),20,gls(p)?24:25.500,50,gls(p)?7.500:10,6.600,P.bw?INK:K.d)+(gls(p)?say(gls(p),19,31.800,52,5,3.600,'#4A5568'):''):top(p,n,12,25,66,.95))+(fill()===5&&p?k?act(p,13,40.500,64,83.500,1):act(p,12,36.400,66,85.100,1):art(p,s.px,s.py,64,rad())+word(p,s.wx,s.wy,s.ww,s.wh,6.600,10.500))},
 b:(w,h)=>{const y=P.shp==='house'?2:-4,c=P.bw?INK:K.d;return hull()+T(12,35+y,KEEP,4.300,c,'start')+three(12,38+y,66,11)+T(12,57.500+y,SAY,4.300,c,'start')+area(12,60+y,66,22,2)+T(12,91+y,STAR,4.300,c,'start')+stars(35,98+y,9.600,3.700)+T(12,110+y,WHO,4.300,c,'start')+ln(37,111+y,41,K.m)}
};
/* 우리 반 책 : A4 한 쪽(안에서는 148.5×210으로 그리고 키움), 왼쪽은 묶을 자리. 표지·차례·한 사람 한 쪽·읽은 사람 */
PG.cls={
 c:(w,h)=>{const U=units(),n=U.length,ink=P.bw?INK:K.d,box=T(17,193,`${P.g}학년`,5.400,ink,'start')+ln(31.500,194.300,12,K.m)+T(45.500,193,'반 친구들이 함께 만들었어요',5.400,ink,'start');if(n<2)return front2(w,h,2,17,0)+box;
  const one=n<3,W=one?88:56,H0=W*9/16,g=6,rows=one?n:Math.ceil(n/2),gh=rows*H0+(rows-1)*g,t0=Math.max(14,(174-gh-50)/2),y0=t0+50;return R(0,0,w,h,0,K.b)+tagm(17,t0+8,7.400,P.bw?'#4A5568':K.m)+say(ttl(),17,t0+12,w-26,30,18,ink,1.22,'','start')+U.map((u,i)=>{const last=!one&&n%2&&i===n-1,x=one?17:17+(i%2)*(W+g),y=y0+(one?i:i>>1)*(H0+g);return pic({a:u.cv,id:u.id,i:1},x,y,W,rad())}).join('')+box},
 i:(w,h)=>{const n=B.length,k=Math.ceil(n/2),g=Math.min(12,160/k),ink=P.bw?INK:K.d,z=Math.min(6,g*.6);return T(17,24,'차례',11,ink,'start')+T(w-9,24,'맡은 사람의 이름을 써요',5,'#4A5568','end',400)+rule(17,29,w-26,1.75)+B.map((p,i)=>{const x=17+(i<k?0:63),y=38+(i%k)*g+g*.4,t=p?p.w:'',q=Math.min(z,z*29/tw(t,z));return T(x+6,y,i+1,z*.86,P.bw?'#4A5568':K.m,'end')+T(x+8.500,y,t,q,ink,'start')+ln(x+39,y+1,20.500)}).join('')},
 p:(w,h,p,n)=>top(p,n,17,8,w-26,1.75)+(fill()===5&&p?act(p,17,28.500,w-26,162,1.9):art(p,17,29.200,w-26,rad()*1.5)+word(p,17,102,w-26,41,13,14)+think(p?qu(p):'어디에서 찾았나요?',17,147,w-26,43,7,2))+T(17,202,'만든 사람',5.600,P.bw?INK:K.d,'start')+ln(43,203,42,K.m)+T(w-9,202,p&&term1()?p.un:'',4.200,'#4A5568','end',400),
 b:(w,h)=>{const c=P.bw?INK:K.d;let l='';for(let i=0;i<12;i++){const x=23+(i%2)*56,y=133+(i>>1)*10.500;l+=ln(x,y,50,'#8290A3')}return R(0,0,w,h,0,K.b)+T(17,22,'함께 읽고 새롭게 알게 된 것',8,c,'start')+area(17,28,w-26,42,3)+T(17,84,'우리 반 책을 자랑해요',8,c,'start')+area(17,90,w-26,22,1)+R(17,117,w-26,76,rad(),'#fff',P.bw?'stroke="#8290A3" stroke-width=".3"':'')+T(23,125.500,'돌려 읽은 사람',5.800,c,'start')+l}
};
/* ---- 세 수준 활동지 ---- 글은 lv/*.txt. u.m = 낱말 뜻, u.c = 원리 셋 {t 제목, i 그림 낱말, s 원리, g 빈칸 글 둘, q 적용 물음, a 답, f 먼저 생각, d 그릴 것, b 칸 이름, k 확인 둘} */
const GL='#8FA0B2',L_=(x,y,w,n,g)=>en()?Array.from({length:n},(_,i)=>four(x,y+g*i,w,Math.min(3.200,g*.27))).join(''):Array.from({length:n},(_,i)=>ln(x,y+g*i,w,GL)).join('');
const sx=(x,y,t,z,c=INK,b=700,a='start')=>T(x,y,t,z,c,a,b),kid=()=>P.g<3,RED='#C8362D';
/* 빈칸이 든 글 : [답] 자리는 밑줄(답 길이에 맞춘 너비). 낱말마다 줄을 바꿈 */
const bfr=t=>[...t].some(c=>c>='\uF100'&&c<='\uF8FF'&&frg(c).k.split('|').slice(1).some(fq)),gap=(t,x,y,w,z,lh=2.05,show=0)=>{const tk=[];if(bfr(t))lh=Math.max(lh,2.55);nb(t.replace(/\[[^\]]+\]/g,m=>m.replace(/ /g,'\uE003'))).split(' ').forEach(q=>tk.push(q.split(/(\[[^\]]+\])/).filter(Boolean).map(b=>b.replace(/\uE003/g,' '))));let X=x,Y=y,o='';const sp=z*.3,wd=q=>q[0]==='['?(q.length===3&&/[\uF100-\uF8FF]/.test(t)&&/^\d$/.test(q[1])?z*2:Math.max(z*3.6,(q.length-2)*z*(en()?.8:1.15)+z*1.2)):tw(q,z);for(const q of tk){const n=q.reduce((a,b)=>a+wd(b),0);if(X>x&&X+n>x+w){X=x;Y+=z*lh}for(const b of q){const m=wd(b);if(b[0]==='['){o+=ln(X+.3,Y+z*.26,m-.6,'#5F7388')+(show?T(X+m/2,Y,b.slice(1,-1),z,RED):'')}else o+=sx(X,Y,b,z);X+=m}X+=sp}return[o,Y]};
/* 1·2학년 따라 쓰는 칸 : 흐린 글자 한 줄, 빈 줄 하나 */
const cell2=(t,x,y,w,h)=>{const a=[...t.replace(/ /g,'')],g=2.4,z=Math.min((h-g)/2,w/Math.max(a.length,4)),n=Math.max(a.length,Math.min(Math.floor(w/z),a.length*Math.max(1,Math.floor(w/z/a.length)))),W=z*n;return[0,1].map(j=>{const Y=y+j*(z+g);let d='';for(let i=1;i<n;i++)d+=`M${F(x+i*z)} ${F(Y)}v${F(z)}`;return R(x,Y,W,z,0,'#fff',`stroke="#8290A3" stroke-width=".35"`)+`<path d="${d}" stroke="#A9B5C3" stroke-width=".25"/>`+(j?'':Array.from({length:n},(_,i)=>T(x+(i+.5)*z,Y+z*.74,a[i%a.length],z*.7,'#B4BECB','middle',400)).join(''))}).join('')};
/* ① 낱말 책 : 한 쪽에 낱말 하나 */
const W1=(w,h,p,n)=>{const ph=w*9/16,x=6.5,W=w-13,zw=Math.min(11,W*.84/tw(p?p.w:'',1)||11),num=T(w-x,ph+12.5,n,3.2,K.m,'end');if(!p)return frame(0,0,w,ph,0)+num+ln(x,ph+14,W*.7)+sx(x,ph+22,'내가 더 찾은 낱말',4,K.m)+sx(x,ph+34,'뜻',4,K.m)+L_(x,ph+45,W,2,11);
 const hd=pic(p,0,0,w,0)+T(x,ph+13.5,p.w,zw,K.d,'start',800)+num;
 if(en())return hd+sx(x,ph+21,p.gl,Math.min(4.6,W/tw(p.gl,1)),K.m)+say(p.t,x,ph+23,W,11,4.3,INK,1.3,'','start',.9)+[0,1].map(i=>{const y=ph+46+i*12.5,z=Math.min(8,W/tw(p.w,1));return four(x,y,W,3)+(i?'':T(x+.5,y-3,p.w,z,'#B4BECB','start',400))}).join('');
 return hd+say(p.m,x,ph+17.5,W,15,5,INK,1.42,'','start',1)+(kid()?sx(x,ph+37.5,'낱말을 따라 써요',4,K.m)+cell2(p.w,x,ph+40.5,W,20.5):sx(x,ph+38.5,'내 말로 뜻을 써요',4,K.m)+L_(x,ph+48.5,W,2,9.5))};
/* ② 개념 책 : 왼쪽 원리, 오른쪽 내가 정리 */
const P2=(w,h,c,n)=>{const ph=w*9/16,x=7,W=w-14,y=27;return R(0,0,w,h,0,K.b)+T(x,18,c.t,Math.min(9.5,W/tw(c.t,1)),K.d,'start',800)+pic(item(c.i),0,y,w,0)+say(c.s,x,y+ph+4,W,28,5.1,INK,1.46,'','both',.86)+T(w-x,h-5,n,3,K.m,'end')};
const Q2=(w,h,c,n,sh)=>{const x=7,W=w-14;let y=18,s=sx(x,y,'빈칸을 채워 정리해요',5,K.d)+T(w-x,h-3.5,n,3,K.m,'end');y+=10;for(const g of c.g){const[o,Y]=gap(g,x,y,W,4.7,1.8,sh);s+=o;y=Y+11.5}const r=fitT(c.q,W,14,5,1.35),k=r.l.length;y=Math.max(y,k>1?70:73);r.l.forEach((l,i)=>s+=sx(x,y+i*r.z*1.35,l,r.z,K.d));const y1=Math.max(88,y+(k-1)*r.z*1.35+9.5);return s+L_(x,y1,W,y1>90?1:2,10)};
/* ③ 한 장 활동지 : 수업 흐름대로 */
const C3=(c,sh)=>{const x=17,W=176,wr=/써요/.test(c.d);let s=R(0,0,210,297,0,'#fff')+T(x,24,c.t,Math.min(11,W/tw(c.t,1)),K.d,'start',800)+`<image class="lgm" href="${LG}" x="${x}" y="26.9" width="5.8" height="5.8"${P.bw?' style="filter:grayscale(1)"':''}/>`+sx(x+7.4,31.5,tag()+', '+un(cur),Math.min(4.3,84/tw(tag()+', '+un(cur),1)),K.m)+sx(112,31.5,`${P.g}학년`,4.4,K.d)+ln(124,32.3,11,K.m)+sx(136.5,31.5,'반',4.4,K.d)+sx(146,31.5,'이름',4.4,K.d)+ln(156.5,32.3,36.5,K.m);
 const h=(y,n,t)=>T(x,y,n,7.2,K.m,'start',800)+sx(x+8,y-.4,t,5.4,K.d);
 s+=h(47,1,'먼저 생각해요')+sx(x+8,57,c.f,Math.min(4.9,(W-8)/tw(c.f,1)))+L_(x+8,en()?71:69,W-8,1,0);
 s+=h(84,2,c.d);const n=c.b.length,g=8,bw=(W-8-g*(n-1))/n;c.b.forEach((q,i)=>{const X=x+8+i*(bw+g);s+=sx(X,93.5,q,4.6,K.m)+R(X,97,bw,41,1.6,'#fff',`stroke="${K.s==='#fff'?'#8290A3':K.s}" stroke-width=".5"`)+(wr?L_(X+5,en()?111:110,bw-10,en()?2:3,en()?17:11.5):'')});
 s+=h(153,3,'빈칸을 채워 정리해요');let y=164;for(const t of c.g){const[o,Y]=gap(t,x+8,y,W-8,4.9,2.05,sh);s+=o;y=Y+12.5}
 s+=h(194,4,en()?'오늘 배운 말을 써요':'오늘 배운 것을 내 말로 써요')+(kid()&&!en()?(()=>{const z=(W-8)/14;return[0,1].map(j=>{const Y=200+j*(z+3);let d='';for(let i=1;i<14;i++)d+=`M${F(x+8+i*z)} ${F(Y)}v${F(z)}`;return R(x+8,Y,W-8,z,0,'#fff','stroke="#8290A3" stroke-width=".35"')+`<path d="${d}" stroke="#A9B5C3" stroke-width=".25"/>`}).join('')})():L_(x+8,en()?212:207,W-8,en()?2:3,en()?17:11.5));
 s+=h(246,5,'스스로 확인해요');c.k.forEach((t,i)=>{const Y=256.5+i*10;s+=sx(x+8,Y,t,Math.min(4.8,88/tw(t,1)));['잘해요','보통이에요','더 배울래요'].forEach((q,j)=>{const X=[118,138,165][j];s+=`<circle cx="${X}" cy="${F(Y-1.6)}" r="1.900" fill="#fff" stroke="${K.m}" stroke-width=".45"/>`+sx(X+3.3,Y,q,4,'#4A5568')})});
 return s};
PG.w={c:(w,h)=>front2(w,h,1),p:(w,h,p,n)=>W1(w,h,p,n),b:(w,h)=>back2(w,h,1)};
PG.c={c:(w,h)=>front2(w,h,1),p:(w,h,p,n)=>(p.q?Q2:P2)(w,h,cur.c[p.j],n),b:(w,h)=>back2(w,h,1)};
PG.s={s:(w,h,c)=>C3(c)};
const on3=i=>!(P.so||{})[cur.id+'/'+i];
const pages=()=>P.k==='s'?cur.c.map((c,i)=>['s',c,i]).filter(a=>on3(a[2])):[['c'],...(cls()?[['i']]:[]),...B.map((p,i)=>['p',p,i+1]),['b']];
const inner=(a)=>withF(a[1],()=>PG[P.k][a[0]](KD[P.k].w,KD[P.k].h,a[1],a[2]));
const svg=(b,w,h,a='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="'Gowun Dodum',Pretendard,'Malgun Gothic',sans-serif" ${a}>${b}</svg>`;
/* 쪽 안의 그림이 쪽 밖으로 나가지 않게 안쪽 svg로 자름 */
const put=(a,x,y,rot)=>{const{w,h}=KD[P.k];return`<g transform="translate(${F(rot?x+w:x)} ${F(rot?y+h:y)})${rot?' rotate(180)':''}"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${P.k==='ring'?'overflow="visible"':''}>${inner(a)}</svg></g>`};
const DASH='stroke="#8290A3" stroke-width=".4" stroke-dasharray="2 1.600" fill="none"',CUT='stroke="#1B2436" stroke-width=".55" fill="none"';
/* ---- 종이 : [방향, 안쪽 그림] ---- */
function sheets(){const G=pages(),o=[],{w,h}=KD[P.k];
 if(P.k==='s')return G.map(a=>['p',inner(a)]);
 if(fold()){let s='';[7,0,1,2].forEach((k,i)=>s+=put(G[k],i*w,h));[6,5,4,3].forEach((k,i)=>s+=put(G[k],i*w,0,1));
  s+=`<path d="M${w} 0V210M${2*w} 0V210M${3*w} 0V210M0 105H${w}M${3*w} 105H297" ${DASH}/><path d="M${w} 105H${3*w}" stroke="#fff" stroke-width="1.600"/><path d="M${w} 105H${3*w}" stroke="#1B2436" stroke-width=".9"/>`;o.push(['l',s])}
 else if(P.k==='acc'){const nr=Math.ceil(G.length/4);for(let r=0;r<nr;r+=2){let s='';for(let q=0;q<2&&r+q<nr;q++){const x0=6,y0=5.5+q*101,row=r+q,last=row===nr-1;for(let i=0;i<4;i++)s+=put(G[row*4+i],x0+i*w,y0);
   if(!last)s+=`<path d="M${x0+4*w} ${y0}l8 3v${h-6}l-8 3z" fill="#EEF2F7" stroke="#1B2436" stroke-width=".45"/>`+T(0,0,'풀칠',3.6,'#4A5568','middle',400,`transform="translate(${x0+4*w+3} ${y0+h/2}) rotate(90)"`);
   s+=`<path d="M${x0+w} ${y0}v${h}M${x0+2*w} ${y0}v${h}M${x0+3*w} ${y0}v${h}${last?'':`M${x0+4*w} ${y0}v${h}`}" ${DASH}/><path d="M${x0+4*w} ${y0}H${x0}v${h}H${x0+4*w}${last?`V${y0}`:''}" ${CUT}/>`}
   o.push(['l',s])}}
 else if(P.k==='glue'){const f=`<path d="M${w} 0V210" ${DASH}/>`;o.push(['l',put(G[G.length-1],0,0)+put(G[0],w,0)+f]);for(let i=1;i<G.length-1;i+=2)o.push(['l',put(G[i],0,0)+put(G[i+1],w,0)+f])}
 else if(cls())G.forEach(a=>o.push(['p',`<svg width="210" height="297" viewBox="0 0 ${w} ${h}">${inner(a)}</svg>`]));
 else for(let i=0;i<G.length;i+=4)o.push(['p',G.slice(i,i+4).map((a,j)=>put(a,11+(j%2)*98,14+(j>>1)*139)).join('')]);
 return o}
const wh=o=>o[0]==='l'?[297,210]:[210,297];
/* ---- 만드는 방법 ---- 그림은 160×100 */
const PA='#fff',SI='#D7E4F2',ED='#2B3A52';
const pl=(d,f=PA,e='')=>`<path d="${d}" fill="${f}" stroke="${ED}" stroke-width=".8" stroke-linejoin="round" ${e}/>`,ds=d=>`<path d="${d}" fill="none" stroke="#5B6E88" stroke-width=".7" stroke-dasharray="2.400 1.800"/>`,rd=(d,w=1.5)=>`<path d="${d}" fill="none" stroke="#C5324A" stroke-width="${w}" stroke-linecap="round"/>`;
const ar=(d,x,y,r)=>`<path d="${d}" fill="none" stroke="#2F6FC8" stroke-width="1.500" stroke-linecap="round"/><path transform="translate(${x} ${y}) rotate(${r})" d="M-4-3L1 0l-5 3" fill="none" stroke="#2F6FC8" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/>`;
const scis=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="none" stroke="${ED}" stroke-width="1.200" stroke-linecap="round"><path d="M0 0L13 4M0 0L13-4" stroke="#7A8AA0" stroke-width="1.600"/><circle cx="16" cy="5.200" r="3"/><circle cx="16" cy="-5.200" r="3"/></g>`;
const pen=(x,y)=>`<g transform="translate(${x} ${y}) rotate(35)"><rect x="-2" y="-24" width="4" height="19" fill="#F2B632" stroke="${ED}" stroke-width=".7"/><path d="M-2-5L0 0l2-5z" fill="#fff" stroke="${ED}" stroke-width=".7" stroke-linejoin="round"/></g>`;
const mp=(x,y,w,h,f='#CFE3F6')=>`<rect x="${x+w*.12}" y="${y+h*.14}" width="${w*.76}" height="${h*.36}" rx="1" fill="${f}"/><path d="M${x+w*.16} ${y+h*.66}h${w*.68}M${x+w*.16} ${y+h*.8}h${w*.46}" stroke="#9AA6B6" stroke-width=".7"/>`;
const glueS=(x,y)=>`<g transform="translate(${x} ${y}) rotate(25)"><rect x="-4" y="-22" width="8" height="16" rx="1.500" fill="#3F9B62" stroke="${ED}" stroke-width=".7"/><rect x="-3" y="-7" width="6" height="6" rx="1" fill="#fff" stroke="${ED}" stroke-width=".7"/></g>`;
const bookI=(x,y,s,f='#CFE3F6')=>`<g transform="translate(${x} ${y}) scale(${s})">${pl('M6-4h42v60H6z',SI)}${pl('M3-2h42v60H3z',PA)}${pl('M0 0h42v60H0z',f)}<path d="M8 12h26M12 19h18" stroke="${ED}" stroke-width="2" stroke-linecap="round"/><circle cx="21" cy="38" r="9" fill="#FFD766" stroke="${ED}" stroke-width=".8"/></g>`;
const grid=(x,y,w,h,c,r)=>{let s=pl(`M${x} ${y}h${w}v${h}h${-w}z`);for(let i=0;i<c;i++)for(let j=0;j<r;j++)s+=r===2&&!j?`<g transform="rotate(180 ${x+(i+.5)*w/c} ${y+(j+.5)*h/r})">${mp(x+i*w/c,y+j*h/r,w/c,h/r)}</g>`:mp(x+i*w/c,y+j*h/r,w/c,h/r);return s};
const zig=(x,y,n,w,h,dx)=>{let s='';for(let i=0;i<n;i++){const a=x+i*dx,u=i%2?0:9,v=i%2?9:0;s+=pl(`M${a} ${y+9-u}L${a+dx} ${y+9-v}V${y+9-v+h}L${a} ${y+9-u+h}Z`,i%2?SI:PA)}return s};
const shp=(x,y,k,f=PA,e='')=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="${S0().d}" fill="${f}" stroke="${ED}" stroke-width="${.8/k}" stroke-linejoin="round" ${e}/><circle cx="45" cy="${S0().hy}" r="3" fill="#fff" stroke="${ED}" stroke-width="${.7/k}"/></g>`;
const DO=()=>['읽고, 물음에 내 생각을 써요.','첫소리와 그림을 보고 빈칸에 낱말을 써요.','색칠하고 글을 따라 써요.','색칠하고 그림에 맞는 글을 써요.','배운 것을 그리고 써요.','읽고, 쪽마다 다른 활동을 해요.'][fill()];
const HOW={
 mini:()=>[[DO(),'종이를 펼친 채로 해요. 윗줄은 종이를 돌려서 해요.',grid(25,12,110,76,4,2)+pen(98,78)],
  ['점선을 모두 접었다가 펴요.','꾹꾹 눌러 접으면 책이 반듯해져요.',grid(25,12,110,76,4,2)+ds('M52.500 12V88M80 12V88M107.500 12V88M25 50H135')],
  ['짧은 쪽끼리 반으로 접고, 접힌 쪽에서 굵은 선만 오려요.','가운데까지만 오려요. 끝까지 오리면 책이 되지 않아요.',pl('M57 14h56v72H57z',SI)+pl('M53 12h56v76H53z')+ds('M81 12V88M81 50H109')+rd('M53 50H81',1.8)+scis(52,50,180)+T(44,22,'접힌 쪽',5,'#2F6FC8','end')+ar('M34 25C38 34 42 36 49 36',50,36,0)],
  ['펼친 다음, 긴 쪽끼리 반으로 접어요.','그림이 바깥으로 나오게 접어요.',pl('M25 34L33 26H143L135 34Z',SI)+pl('M25 34H135V74H25Z')+[0,1,2,3].map(i=>mp(25+i*27.5,34,27.5,40)).join('')+ds('M52.500 34V74M80 34V74M107.500 34V74')+rd('M52.500 34H107.500',1.6)],
  ['양 끝을 잡고 가운데로 밀어요.','가운데가 벌어지면서 네 갈래가 돼요.',pl('M52 26L80 16L108 26L80 36Z','#EAF2FA')+pl('M20 34L52 26V66L20 74Z')+pl('M52 26L80 36V76L52 66Z',SI)+pl('M80 36L108 26V66L80 76Z')+pl('M108 26L140 34V74L108 66Z',SI)+ar('M6 88H34',35,88,0)+ar('M154 88H126',125,88,180)],
  ['한쪽으로 모아 눌러요. 표지가 앞에 오면 다 됐어요.','등 쪽을 한 번 더 꾹 눌러 주세요.',bookI(52,16,1.15)]],
 acc:()=>[[DO(),'오리기 전에 해요.',[14,54].map(y=>grid(24,y,104,34,4,1)).join('')+pen(110,82)],
  ['바깥 선을 따라 길게 오려요.','풀칠하는 곳은 남겨 두어요.',grid(24,14,104,34,4,1)+pl('M128 14l6 2v30l-6 2z','#F7E3B0')+grid(24,56,104,34,4,1)+scis(20,52,180)+rd('M22 52H60',1.2)],
  ['풀칠하는 곳에 풀을 바르고 다음 줄을 이어 붙여요.','쪽 번호 차례로 이어요.',grid(6,30,66,36,3,1)+pl('M72 30l8 2.500v31l-8 2.500z','#F7E3B0')+grid(90,30,66,36,3,1)+glueS(80,28)+ar('M112 80H90',88,80,180)],
  ['점선을 앞으로 한 번, 뒤로 한 번 번갈아 접어요.','표지가 맨 앞에 오게 해요.',zig(16,24,8,0,44,16)+ar('M20 88C40 94 60 94 80 90',82,89,-10)],
  ['모아서 누르면 책이 돼요.','펼치면 길이 끝까지 이어져요.',bookI(16,22,.95)+zig(78,34,6,0,36,12)],
  ['친구와 바꾸어 읽어요.','재미있었던 만큼 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]],
 glue:()=>[[DO(),'종이를 펼친 채로 해요.',grid(25,14,110,72,2,1)+ds('M80 14V86')+pen(116,80)],
  ['종이마다 글이 안쪽으로 오게 반으로 접어요.','표지만 그림이 바깥으로 오게 접어요.',pl('M80 22L132 14V78L80 86Z')+pl('M80 22L36 8V70L80 86Z',SI)+ar('M30 20C14 34 14 54 28 64',29,65,40)],
  ['쪽 번호 차례로 놓고, 빈 뒷면끼리 풀로 붙여요.','두 쪽이 한 장처럼 도톰해져요.',pl('M22 24L66 16V80L22 88Z',SI)+pl('M94 16L138 24V88L94 80Z',SI)+glueS(80,40)+ar('M66 92H74',76,92,0)+ar('M94 92H86',84,92,180)],
  ['표지로 바깥을 감싸 붙여요.','표지를 살짝 넉넉하게 감싸면 잘 펴져요.',pl('M44 18h60v66H44z',SI)+pl('M47 20h58v62H47z')+pl('M40 14h66v74H40z','#CFE3F6','fill-opacity=".85"')+`<path d="M52 32h42M58 42h30" stroke="${ED}" stroke-width="2" stroke-linecap="round"/><circle cx="73" cy="64" r="10" fill="#FFD766" stroke="${ED}" stroke-width=".8"/>`+glueS(122,40)],
  ['무거운 책을 올려 눌러 말려요.','풀이 마르면 넘기며 읽어요.',pl('M34 74h92v8H34z','#CFE3F6')+pl('M30 50h100v22H30z','#C5324A')+pl('M38 28h84v22H38z','#3F9B62')+ar('M80 6V20',80,22,90)],
  ['친구와 바꾸어 읽어요.','재미있었던 만큼 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]],
 ring:()=>{const m=(x,y,k)=>shp(x,y,k)+`<rect x="${x+13*k}" y="${y+S0().py*k}" width="${64*k}" height="${36*k}" rx="1" fill="#CFE3F6"/><path d="M${x+20*k} ${y+84*k}h${50*k}M${x+20*k} ${y+94*k}h${50*k}" stroke="#9AA6B6" stroke-width=".7"/>`;return[[DO(),'오리기 전에 해요.',m(12,10,.6)+m(84,10,.6)+pen(128,84)],
  ['바깥 선을 따라 모양대로 오려요.','먼저 네모로 나누어 자르면 오리기 쉬워요.',m(50,6,.68)+scis(48,60,150)],
  ['위쪽 동그라미에 구멍을 뚫어요.','한 장씩 뚫고, 펀치는 선생님과 함께 써요.',m(50,12,.62)+ar('M112 8C100 2 90 4 82 14',81,16,118)+T(116,11,'구멍',6,'#2F6FC8','start')],
  ['표지를 맨 위에 놓고 번호 차례로 모아요.','구멍이 겹치는지 보아요.',m(66,14,.6)+m(58,11,.6)+shp(50,8,.6,'#CFE3F6')+T(77,45,'내 책',7,ED)],
  ['고리나 끈으로 묶어요.','너무 꽉 묶으면 넘기기 어려워요.',shp(62,16,.6,SI)+shp(50,14,.6,'#CFE3F6')+T(77,52,'내 책',7,ED)+`<circle cx="77" cy="${14+S0().hy*.6-5}" r="7" fill="none" stroke="#C99A2E" stroke-width="2"/>`],
  ['친구와 바꾸어 읽어요.','재미있었던 만큼 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]]},
 cls:()=>{const pg=(x,y,k=1,f=PA)=>pl(`M${x} ${y}h${38*k}v${54*k}h${-38*k}z`,f)+mp(x+4*k,y+2*k,32*k,48*k);return[['맡을 낱말을 정해요.','종이를 뒤집어 놓고 한 장씩 뽑아도 좋아요.',pg(14,30)+pg(61,18,1,'#FFF6DC')+pg(108,30)+ar('M80 88V78',80,76,-90)],
  [DO(),'왼쪽은 묶을 자리라 비워 두어요.',pg(50,8,1.55)+ds('M56 8V92')+pen(118,80)],
  ['쪽 아래에 내 이름을 써요. 차례에도 써요.','같은 낱말을 둘이 맡으면 활동이 달라요.',pg(26,18,1.2)+pg(92,18,1.2)+rd('M31 78H54')+rd('M108 46H132M108 56H132')+ar('M66 90C76 96 90 94 98 88',99,87,-35)],
  ['번호 차례로 모아 표지와 차례를 맨 위에 놓아요.','빠진 번호가 없는지 함께 세어요.',pl('M62 14h52v74H62z',SI)+pl('M58 17h52v74H58z')+pl('M54 20h52v74H54z','#CFE3F6')+T(80,50,'우리 반',8,ED)+T(80,61,'책',8,ED)],
  ['왼쪽에 구멍을 뚫고 끈이나 고리로 묶어요.','장수가 많으니 몇 장씩 나누어 뚫어요. 펀치는 선생님과 함께 써요.',pl('M52 12h56v78H52z','#CFE3F6')+[28,51,74].map(y=>`<circle cx="58" cy="${y}" r="2" fill="#fff" stroke="${ED}" stroke-width=".7"/><circle cx="53" cy="${y}" r="5" fill="none" stroke="#C99A2E" stroke-width="1.800"/>`).join('')+T(84,50,'우리 반',8,ED)+T(84,61,'책',8,ED)],
  ['한 사람씩 내가 만든 쪽을 읽어 줘요.','교실에 두고 돌려 읽은 뒤 맨 뒤에 이름을 써요.',pl('M80 26C68 18 46 18 30 24V80C46 74 68 74 80 82Z')+pl('M80 26C92 18 114 18 130 24V80C114 74 92 74 80 82Z',SI)+mp(34,28,40,44)+mp(86,28,40,44)]]}
};
HOW.w=()=>[[kid()?'그림을 보고 뜻을 읽은 뒤, 낱말을 따라 써요.':en()?'소리 내어 읽고, 네 줄에 맞추어 따라 써요.':'뜻을 읽고, 내 말로 바꾸어 써요.','종이를 펼친 채로 해요. 윗줄은 종이를 돌려서 해요.',HOW.mini()[0][2]],...HOW.mini().slice(1)];HOW.c=()=>[['왼쪽을 읽고, 오른쪽 빈칸을 채워요.','종이를 펼친 채로 해요. 윗줄은 종이를 돌려서 해요.',HOW.mini()[0][2]],...HOW.mini().slice(1)];
HOW.s=()=>[['1번에 짐작한 것을 쓰고 수업을 시작해요.','틀려도 지우지 않아요.',HOW.mini()[0][2]]];
const step=i=>svg(HOW[P.k]()[i][2],160,100);
const howS=()=>{const S=HOW[P.k](),ans=fill()===1&&!cls()?B.map((p,i)=>p&&`${i+1} ${p.w}`).filter(Boolean).join(', '):'';setK();let s=T(12,20,`${KD[P.k].n} 만드는 방법`,9.5,'#17305C','start')+T(12,29,MATS(),4.8,'#4A5568','start',400);S.forEach((a,i)=>{const x=10+(i%2)*97,y=34.500+(i>>1)*84;s+=R(x,y,93,81,4,'#F3F7FC')+`<svg x="${x+8}" y="${y+4}" width="77" height="48" viewBox="0 0 160 100">${a[2]}</svg><rect x="${x+4}" y="${y+4}" width="8.500" height="8.500" rx="2.600" fill="#17305C"/>`+T(x+8.25,y+10.4,i+1,6,'#fff')+say(a[0],x+5,y+53,83,15,5.4,'#1B2436',1.36)+say(a[1],x+5,y+68.5,83,10.5,4.1,'#4A5568',1.3)});
 if(ans)s+=cap('빈칸 정답: '+ans,12,284.8,132,7.6,3.4);
 return['p',s]};
const MATS=()=>'준비물: '+{w:'가위, 색연필, 연필',c:'가위, 색연필, 연필',s:'연필, 색연필',mini:'가위, 색연필, 연필',acc:'가위, 풀, 색연필, 연필',glue:'풀, 색연필, 연필',ring:'가위, 펀치, 고리나 끈, 색연필, 연필',cls:'색연필, 연필, 펀치, 끈이나 고리'}[P.k];
/* ---- 낱말 고르기 ---- 한 단원의 낱말에서. l = [낱말, 문장, 물음, 그림, 1이면 여덟 가지일 때 넣는 것] */
const key=i=>cur.id+'/'+i,les=()=>cur.l.map((_,i)=>i).filter(i=>!P.off[key(i)]);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const itm=(c,i,f)=>{const q=c.l[i];return{w:q[0],t:q[1],u:q[2],a:q[3],act:q[5],an:q[6]||[''],id:c.id,un:c.u,i,m:c.m?c.m[i]:'',gl:c.gl?c.gl[i]:'',...(f===undefined?{}:{f})}},item=i=>itm(cur,i),pool=()=>units().flatMap(u=>u.l.map((_,i)=>[u,i]));
/* 모자라면 '내가 더 찾은 것' 쪽 */
/* 우리 반 책 : 단원마다 돌아가며 하나씩 뽑아 고루 나눔. 아이가 낱말보다 많으면 같은 낱말을 다른 활동으로 한 번 더 */
function dealC(rand){const n=cnt(),U=units(),L=U.map(u=>{const a=u.l.map((_,i)=>i).filter(i=>!P.off[u.id+'/'+i]);return rand?mix(a):a.sort((x,y)=>(u.l[x][4]||0)-(u.l[y][4]||0)||x-y)}),V=[];for(let k=0;k<Math.max(...L.map(a=>a.length));k++)L.forEach((a,j)=>{if(a.length>k)V.push([j,a[k]])});const b=fill(),M=[b,...[5,0,3,1,4].filter(f=>f!==b)],o=[];for(let i=0;i<n;i++){const r=Math.floor(i/V.length),[j,k]=V[i%V.length];o.push([j,k,r])}
 B=o.sort((x,y)=>x[0]-y[0]||x[1]-y[1]||x[2]-y[2]).map(([j,k,r])=>itm(U[j],k,r%M.length?M[r%M.length]:undefined))}
function deal(rand){if(cls())return dealC(rand);if(P.k==='c'){B=[0,1,2].flatMap(j=>[{j},{j,q:1}]);return}if(P.k==='s'){B=[];return}const n=cnt(),L=les(),V=rand?mix(L):[...L].sort((a,b)=>(cur.l[a][4]||0)-(cur.l[b][4]||0)||a-b);B=V.slice(0,n).sort((a,b)=>a-b).map(item);while(B.length<n)B.push(null)}
/* ---- 화면 ---- (2026-12-27 선생님이 고른 시안 1) 화면은 하나. 문장 하나가 메뉴이고, 밑줄 친 말을 누르면 그 아래로 고를 것이 그림으로 펼쳐짐(pick).
   왼쪽 목록·탭 줄·카드 화면으로 되돌리지 말 것 */
let pi=1,OP='';const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`,HOME=ic('<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9.2V20h13V9.2"/><path d="M10 20v-5.5h4V20"/>'),LF=ic('<path d="M15 4l-8 8 8 8"/>'),RT=ic('<path d="M9 4l8 8-8 8"/>');
const LK='<nav class="lk"><a href="../index.html">기초 학습</a><a class="hm" href="../../index.html">'+HOME+'홈</a></nav>';
const tint=()=>{const c=SJ[cur.s][(cur.q||cur.no)%2?1:2],e=document.documentElement.style;e.setProperty('--n',c[0]);e.setProperty('--km',c[1]);e.setProperty('--ks',c[2]);e.setProperty('--kb',c[3])};
const ORD=['ko','math','tong','soc','sci','en'],subj=()=>ORD.filter(k=>D.some(u=>u.s===k)),un=u=>u.u.replace(/\(\d\)$/,'');
/* 받침에 맞는 조사. 영어 단원은 우리말로 읽었을 때 받침이 남는 글자(l m n)만 '을' */
const jo=(w,a,b)=>{const c=w[w.length-1],k=c.charCodeAt(0)-44032;return k>=0&&k<11172?k%28?a:b:/[lmn]/i.test(c)?a:b};
const wd=(o,t)=>`<button type="button" class="wd" data-o="${o}" aria-expanded="false">${esc(t)}</button>`;
const sent=()=>{const f=fill(),q=cur.q?`${cur.q}학기 낱말`:'한 해 낱말',t=term1()?q:un(cur);const hd=`${wd('g',P.g+'학년')} ${wd('s',SJ[cur.s][0])} <span class="nb">${wd('u',t)}${jo(t,'을','를')}</span> <br>`;if(L3())return hd+(P.k==='s'?`<span class="nb">${wd('k',KD.s.n)}</span> <span class="nb">${wd('q',pages().length+'장')}으로 정리해요.</span>`:`<span class="nb">${P.k==='w'?wd('w','낱말 '+B.filter(Boolean).length+'가지'):'원리 3가지'}로</span> <span class="nb">${wd('k',KD[P.k].n)}을 만들어요.</span>`);return hd+`<span class="nb">${cls()?`<span class="nk">${wd('w',B.length+'명')}이</span> 나누어`:wd('w','낱말 '+B.length+'가지')+'로'}</span> <span class="nb">${wd('k',KD[P.k].n)}을 만들고,</span> <span class="nb">${wd('f',FN(f))}${f===4?' 만들어요.':jo(FN(f),'을','를')+' 해요.'}</span>`};
/* 다른 책 모양으로 잠깐 바꾸어 그리기 */
const as=(o,f)=>{const k=P.k;P.k=o.k;setK();try{return f()}finally{P.k=k;setK()}};
const face=a=>svg(inner(a),KD[P.k].w,KD[P.k].h,'aria-hidden="true"');
/* 펼친 모습 : 한 장 책·도톰한 책은 두 쪽씩, 병풍책은 길게, 모양 책·우리 반 책은 한 장씩 */
const leaves=()=>{const A=pages(),n={mini:2,glue:2,w:2,c:2,s:1,acc:A.length>8?6:8,ring:1,cls:1}[P.k];if(n===2){const o=[[A[0]]];for(let i=1;i<A.length-1;i+=2)o.push(A.slice(i,Math.min(i+2,A.length-1)));o.push([A[A.length-1]]);return o}const o=[];for(let i=0;i<A.length;i+=n)o.push(A.slice(i,i+n));return o};
const nmL=a=>a[0]==='s'?a[1].t:a[0]==='p'?a[2]+'쪽':{c:'표지',i:'차례',b:'뒤표지'}[a[0]];
/* 책 아래 차례 : 낱말을 적어 무엇을 배우는 책인지 보이고, 누르면 그 쪽으로 */
const way=V=>{const A=pages();if(cls()||V.length<2)return`<span aria-live="polite">${V[pi].map(nmL).join(', ')}</span>`;return`<span class="wy">${A.filter(a=>!(P.k==='c'&&a[1]&&a[1].q)).map((a,i)=>{const at=V.findIndex(v=>v.some(q=>q===a||q[0]===a[0]&&q[2]===a[2]));return`<button type="button" data-at="${at}" ${at===pi?'aria-current="true"':''}>${a[0]==='p'?esc(P.k==='c'?cur.c[a[1].j].t:a[1]?a[1].w:'내가 찾은 것'):nmL(a)}</button>`}).join('')}</span><span class="wn" aria-live="polite">${V[pi].map(nmL).join(', ')}</span>`};
/* 처음에는 표지 하나가 아니라 첫 펼침을 보임 — 하는 일이 바로 보이고 양옆이 비지 않게 */
const first=()=>({mini:1,w:1,c:1,s:1,glue:1,ring:1,cls:2}[P.k]||0);
const leaf=(a,s,on)=>{const{w,h}=KD[P.k],pg=a[0]==='p'&&P.k!=='c',l=P.k==='c'&&a[0]==='p'?`${a[2]}쪽 ${esc(cur.c[a[1].j].t)}`:a[0]==='p'?`${a[2]}쪽 ${esc(a[1]?a[1].t:'내가 더 찾은 것')}. 누르면 낱말을 바꿔요`:nmL(a),b=svg(s,w,h,on?`role="img" aria-label="${l}"`:'aria-hidden="true"');return on&&pg?`<button type="button" class="lf" data-p="${a[2]-1}">${b}</button>`:`<span class="lf">${b}</span>`};
function shell(){document.title=un(cur)+' · '+TT0;tint();$('#app').innerHTML=`<div class="one"><header><h1>교과 책 만들기</h1><p class="by">초등교사 홍지희</p>${LK}</header><p class="se" aria-label="만들 책 고르기">${sent()}</p><section class="stg" aria-label="책 미리 보기"></section>
<footer><div class="fo2"><span class="bw" role="group" aria-label="그림"><button type="button" data-bw="1" aria-pressed="${!!P.bw}">색칠용</button><button type="button" data-bw="0" aria-pressed="${!P.bw}">색 그림</button></span><label class="tt">책 이름 <input type="text" data-tt maxlength="24" value="${esc(ttl())}"></label></div><div class="fo2 r"><button type="button" data-te>선생님용</button><button type="button" data-tv>만드는 방법</button><button type="button" data-o="x" aria-expanded="false">인쇄할 종이</button><label><input type="checkbox" data-hw ${P.how?'checked':''}>방법도 한 장</label></div><button type="button" class="go" data-pr>인쇄하기<small></small></button></footer><p class="mk">글은 새로 썼어요. 교과서와 다른 말은 낱말에서 빼거나 바꾸어 주세요. <span>만든 사람: 초등교사 홍지희</span></p></div>`;$('.one').dataset.k=P.k;draw()}
const re1=()=>{tint();$('.one').dataset.k=P.k;document.title=un(cur)+' · '+TT0;$('.se').innerHTML=sent();const e=$('[data-tt]');if(document.activeElement!==e)e.value=ttl()};
/* 색칠용은 선 그림을 먼저 만들고 다시 그림 */
async function ready(f){setK();jobs=[];let r=f();if(jobs.length){const J=jobs;for(const[k,s]of J)if(!LINE.has(k))LINE.set(k,await line(s,cur.s==='math'&&k.includes('|plain:')));setK();jobs=[];r=f()}return r}
async function draw(d=0){const n=++seq,v=$('.stg');if(!v)return;const V=leaves();pi=Math.max(0,Math.min(pi,V.length-1));try{const{w,h}=KD[P.k],m=V.length>1?2:0,W=[];for(let i=pi-m;i<=pi+m;i++)W.push(i);
 const G=await ready(()=>W.map(i=>V[i]?V[i].map(inner):null));if(n!==seq)return;const gp=(x,k)=>G[x]?`<div class="gp${k?'':' on'}${V[W[x]].length===1?' s1':''}"${k?` data-t="${W[x]-pi}"`:''}>${G[x].map((s,i)=>leaf(V[W[x]][i],s,!k)).join('')}</div>`:'',A=V[pi];
 v.className=`stg k-${fold()?'mini':P.k}`;v.style.cssText=`--r:${F(w/h)};--c:${P.k==='acc'?V[0].length:P.k==='ring'||P.k==='s'||P.k==='cls'?1:2};--dx:${d*46}px`;
 v.innerHTML=`<div class="rw"><div class="sd0 l">${m?gp(0,1)+gp(1,1):''}</div>${gp(m)}<div class="sd0">${m?gp(m+1,1)+gp(m+2,1):''}</div></div>${m?`<p class="wh"><button type="button" data-t="-1" aria-label="앞 쪽" ${pi?'':'disabled'}>${LF}</button>${way(V)}<button type="button" data-t="1" aria-label="뒤 쪽" ${pi<V.length-1?'':'disabled'}>${RT}</button></p>`:''}`;
 const q=cls()?pages().length:(await ready(sheets)).length,e=$('.go[data-pr] small');if(n===seq&&e)e.textContent=(cls()?'반 전체 ':'아이마다 ')+`A4 ${q+0}장`}
 catch(x){if(n===seq)v.innerHTML='<p class="wh">책을 그리지 못했어요. 다른 단원을 골라 주세요.</p>';console.error(x)}}
const turn=d=>{const n=leaves().length,q=Math.max(0,Math.min(n-1,pi+d));if(q===pi)return;pi=q;const k=document.activeElement&&document.activeElement.dataset.t;draw(Math.sign(d)).then(()=>k&&re(`.wh [data-t="${k}"]:not(:disabled)`))};
/* ---- 펼침 ---- 문장 바로 아래에, 고를 것마다 실제 그림·실제 쪽을 보여 줌 */
const artw=(a,id,i)=>{CCART.look=CCART.lookOf(id,i);CCART.flat=0;return CCART.svg(a,{})};
const it2=()=>[0,1].map(item),B3=()=>B.length<3||B[0]&&B[0].w===undefined?[0,1,2].map(item):B.slice(0,3),pv={w:()=>it2().map((p,i)=>face(['p',p,i+1])).join(''),c:()=>face(['p',{j:0},1])+face(['p',{j:0,q:1},2]),s:()=>face(['s',cur.c[0],0]),mini:()=>B3().slice(0,2).map((p,i)=>face(['p',p,i+1])).join(''),glue:()=>B3().slice(0,2).map((p,i)=>face(['p',p,i+1])).join(''),acc:()=>face(['c'])+B3().map((p,i)=>face(['p',p,i+1])).join(''),ring:()=>face(['c']),cls:()=>face(['c'])};
const PK={
 g:()=>['몇 학년 책인가요?',`<div class="gs">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" ${n===P.g?'aria-current="true"':''}>${n}<small>학년</small></button>`).join('')}</div>`],
 s:()=>['어느 과목인가요?',`<ul class="ti c${subj().length}">${subj().map(k=>{const u=D.find(u=>u.s===k);return`<li><button type="button" data-j="${k}" style="--c:${SJ[k][1][1]}" ${k===cur.s?'aria-current="true"':''}>${artw(u.cv,u.id,0)}<b>${SJ[k][0]}</b></button></li>`}).join('')}</ul>`],
 u:()=>{const U=D.filter(u=>u.s===cur.s),Q=[...new Set(U.map(u=>u.q))],t=k=>cls()?`<button type="button" class="ln" data-tm="${k}" ${term1()&&cur.q===k?'aria-current="true"':''}>${k?k+'학기':'모든'} 낱말 고루 넣기</button>`:'';return['무엇을 배웠나요?',Q.map(q=>{const g=U.filter(u=>u.q===q);return`${q||cls()?`<h3>${q?q+'학기':''}${t(q)}</h3>`:''}<ul class="ti c${g.length===5||g.length===6?6:4}">${g.map((u,i)=>`<li><button type="button" data-u="${u.id}" ${u===cur&&!term1()?'aria-current="true"':''}>${artw(u.cv,u.id,0)}<b>${esc(un(u))}</b></button></li>`).join('')}</ul>`}).join('')+(cur.s==='soc'&&P.g>3||cur.s==='ko'||cur.s==='en'?'<p class="nt">교과서 단원이 아니라 큰 주제로 묶었어요.</p>':'')]},
 w:()=>{const U=term1()?units():[cur],c=KD[P.k].c,q=B.filter(p=>!p).length;return[cls()?'몇 명이 만드나요?':'배운 낱말을 골라요',`<div class="tl">${cls()?`<label>만드는 아이 <select data-n>${c.map(n=>`<option value="${n}" ${n===cnt()?'selected':''}>${n}명</option>`).join('')}</select></label>`:c.length>1?`<span class="cs">${c.map(n=>`<button type="button" data-kn="${n}" aria-pressed="${n===cnt()}">${n}가지</button>`).join('')}</span>`:''}<span>그림을 누르면 빼거나 다시 넣어요.${q?` 지금은 ${q}쪽이 아이가 스스로 찾은 것을 쓰는 쪽이에요.`:''}</span><button type="button" class="ln" data-re>다른 낱말로 섞기</button></div>${U.map(u=>`${U.length>1?`<h3>${esc(un(u))}</h3>`:''}<ul class="ti c4 wt">${u.l.map((w,i)=>{const on=!P.off[u.id+'/'+i],n=B.findIndex(p=>p&&p.id===u.id&&p.i===i);return`<li><button type="button" data-w="${u.id}/${i}" aria-pressed="${on}">${artw(w[3],u.id,i)}<b>${esc(w[0])}</b><small>${on?n<0?'남는 낱말':n+1+'쪽':'뺐어요'}</small></button></li>`}).join('')}</ul>`).join('')}`]},
 k:async()=>{const G=await ready(()=>Object.keys(KD).map(k=>as({k},()=>pv[k]())));const bk=(a,b)=>Object.entries(KD).slice(a,b).map(([k,v],i0)=>{const i=a+i0;return`<div class="k-${k}"><button type="button" data-k="${k}" ${k===P.k?'aria-current="true"':''}><span>${G[i]}</span><b>${v.n}</b><small>${v.d}</small></button>${k==='ring'?`<p>${Object.entries(SH).map(([s,q])=>`<button type="button" class="ln" data-sh="${s}" ${k===P.k&&s===P.shp?'aria-current="true"':''}>${q.n} 모양</button>`).join('')}</p>`:''}</div>`}).join('');return['무엇으로 만들까요?',`<div class="ks lv3">${bk(0,3)}</div><h3>책 모양을 골라 만들기 <span>낱말 책을 다섯 가지 모양과 여섯 가지 활동으로 만들어요.</span></h3><div class="ks">${bk(3)}</div>`]},
 q:async()=>{const G=await ready(()=>cur.c.map(c=>svg(C3(c),210,297,'aria-hidden="true"')));return['몇 장을 인쇄할까요? <small>누르면 빼거나 다시 넣어요.</small>',`<div class="ks lv3 q3">${cur.c.map((c,i)=>`<div class="k-s"><button type="button" data-s3="${i}" aria-pressed="${on3(i)}"><span>${G[i]}</span><b>${esc(c.t)}</b><small>${on3(i)?'인쇄해요':'뺐어요'}</small></button></div>`).join('')}</div>`]},
 f:async()=>{const p=B.find(Boolean)||item(0),f0=P.fill,L=[5,0,1,2,3,4],G=await ready(()=>L.map(f=>{P.fill=f;try{return face(['p',{...p,f:undefined},1])}finally{P.fill=f0}}));return[`쪽마다 무엇을 할까요? <small>'${esc(p.w)}' 쪽으로 견주어 보세요.</small>`,`<div class="fs">${L.map((f,i)=>`<button type="button" data-f="${f}" ${f===fill()?'aria-current="true"':''}>${G[i]}<b>${FN(f)}</b></button>`).join('')}</div>`]},
 x:async()=>{const{w,h}=KD[P.k],S=await ready(()=>cls()?pages().map(a=>svg(inner(a),w,h)):sheets().map(o=>svg(o[1],...wh(o)))),l=!cls()&&sheets()[0][0]==='l';return[cls()?`반 전체 A4 ${S.length}장 <small>한 아이가 한 장씩 맡아요.</small>`:`아이마다 A4 ${S.length}장 <small>${KD[P.k].d}.</small>`,`<div class="ps${S.length===1?' n1':''}" style="--sw:${cls()?200:l?420:300}px">${S.join('')}</div>`]},
 p:()=>{const c=B[at],L=pool(),use=new Set(cls()?[]:B.filter((p,j)=>p&&j!==at).map(p=>p.i));return[`${at+1}쪽에 넣을 낱말`,`<ul class="ti c6 wt">${L.map(([u,i],k)=>use.has(k)&&!cls()?'':`<li><button type="button" data-ch="${k}" ${c&&c.id===u.id&&c.i===i?'aria-current="true"':''}>${artw(u.l[i][3],u.id,i)}<b>${esc(u.l[i][0])}</b></button></li>`).join('')}<li><button type="button" data-ch="x" ${c?'':'aria-current="true"'}><span class="em">아이가 그리고<br>쓰는 쪽</span><b>내가 더 찾은 것</b></button></li></ul>`]}};
async function pick(o,keep){const y=keep&&$('.dr>div')?$('.dr>div').scrollTop:0;OP=o;const r=await PK[o]();if(OP!==o)return;let e=$('.dr');if(!e){e=document.createElement('section');e.className='dr';e.setAttribute('aria-live','off');$('.one').append(e)}e.setAttribute('role','dialog');e.dataset.k=o;e.innerHTML=`<header><h2>${r[0]}</h2><button type="button" data-cx>닫기</button></header><div tabindex="-1">${r[1]}</div>`;const s=$('.se'),a=o==='x'||o==='p'?'':$(`.se [data-o="${o}"]`);$('.one').classList.add('op');$('.one').style.setProperty('--dt',(!a?s.offsetTop+10:innerWidth<761?s.offsetTop+s.offsetHeight+6:a.offsetTop+a.offsetHeight+14)+'px');$$('[data-o]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.o===o));e.lastChild.scrollTop=y;if(!keep){const c=$('[aria-current]',e)||$('.dr div button',e)||$('[data-cx]',e);c.focus({preventScroll:true});if(c.offsetTop+c.offsetHeight>e.lastChild.clientHeight)c.scrollIntoView({block:'nearest'})}}
/* ---- 선생님용 한 장 ---- 고른 낱말·책·활동에 맞춘 수업 흐름, 쪽마다의 답(ans/*.txt), 살펴볼 점(tip). 활동 0·1·2는 물음의 답, 3·4는 보기 문장 */
const tRow=(p,i)=>{const f=fill();if(!p)return[i,'내가 더 찾은 것','어디에서 찾았나요?','단원에서 배운 다른 낱말이나 둘레에서 찾은 것을 쓰고 그려요.'];const a=p.act,[x,y]=p.an,b=y||x,gg=p.gl?` (${esc(p.w)}: ${esc(p.gl)})`:'';
 if(f===5&&a)return[i,p.w,a[1],a[2]?x.split(' / ').map((s,k)=>`<b>${esc(a[2][k])}</b> ${esc(s)}`).join('<br>'):esc(x)];
 if(f>2)return[i,f===3?p.w:'아이가 정한 낱말',f===3?'그림에 어울리는 글':'그림과 글',esc((f===4?p.w+': ':'')+p.t)];
 return[i,p.w,p.u,esc(b)+gg]};
const tDo=()=>({5:{tong:'낱말마다 그리고, 쓰고, 차례대로 늘어놓아요.',soc:'낱말마다 옛날과 오늘날, 좋은 점과 고칠 점을 견주거나 내 둘레에서 찾아 써요.',sci:'낱말마다 처음 생각을 먼저 쓰고, 살펴보거나 견주어 알아본 것을 써요.',math:'낱말마다 모눈에 풀고 답을 써요. 문제를 만든 쪽은 짝과 바꾸어 풀어요.',ko:'낱말마다 견주고, 차례대로 늘어놓고, 떠오르는 말을 찾아 써요.',en:'문장을 소리 내어 읽고, 낱말을 넣어 네 줄에 맞추어 써요. 모르는 낱말은 그림으로 나타내도 돼요.'}[cur.s],0:'글을 읽고, 물음에 내 생각을 써요. 답이 하나가 아닌 물음은 까닭도 말해요.',1:'앞뒤 글을 읽고 빈칸에 들어갈 낱말을 떠올려 써요. 첫소리 글자를 보고 찾아도 돼요.',2:'글을 소리 내어 읽고 흐린 글씨 위에 또박또박 따라 써요.',3:'그림에서 보이는 것을 짝에게 말한 뒤, 낱말을 넣어 글을 써요.',4:'넣고 싶은 낱말을 스스로 고르고 그림과 글로 나타내요.'}[fill()]);
/* 답이 길면 여러 장으로. 줄 수를 글자 폭으로 어림해 나눔(우리 반 책) */
const tH=r=>{const z=4.15,l=(t,w)=>Math.max(1,Math.ceil(tw(t.replace(/<[^>]*>|&[a-z#0-9]+;/g,' '),z)*1.06/w));return Math.max(r[3].split('<br>').reduce((a,t)=>a+l(t,86),0),l(r[2],46),l(r[1],28))*6.05+3.300};
const tTab=(R0,own)=>`<table><thead><tr><th>쪽</th><th>낱말</th><th>${own?'하는 일':'물음'}</th><th>${own?'보기':'답'}</th></tr></thead><tbody>${R0.map(r=>`<tr><td>${r[0]}</td><th>${esc(r[1])}</th><td>${esc(r[2])}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>`;
function tcls(){const n=B.length,U=units(),k=SJ[cur.s][0],t=term1()?`${P.g}학년 ${cur.q?cur.q+'학기 ':''}${k}`:cur.u,R0=B.map((p,i)=>withF(p,()=>tRow(p,i+1))),pg=[[]];let h=0;for(const r of R0){const q=tH(r);if(h+q>236){pg.push([]);h=0}pg[pg.length-1].push(r);h+=q}
 const fl=[['마음 열기',10,'한 사람이 한 쪽씩 맡아 반 전체가 책 한 권을 만든다고 알려 줘요. 종이를 뽑아 맡을 낱말을 정해요.'],['낱말 살피기',20,'맡은 낱말을 교과서에서 찾아 읽고, 뜻을 짝에게 말해요. 낱말이 어려운 아이는 짝과 쪽을 바꾸어도 좋아요.'],['쪽 채우기',30,tDo()+' 먼저 마친 아이는 표지를 색칠해요.'],['묶고 나누기',20,'차례에 이름을 쓰고 번호대로 모아 묶어요. 한 사람씩 내가 만든 쪽을 읽어 줘요.']],hd=(m,c)=>`<header><h1>${esc(t)} <small>${m}</small></h1><p>${c}</p></header>`,ft=i=>`<footer><span>${MATS()}. 반 전체 A4 ${n+3}장.</span><span>${i} / ${pg.length+1}</span></footer>`;
 return[`<div class="tp">${hd('우리 반 책, 선생님용',`${n}명이 한 쪽씩, ${FN(fill())}`)}<section><h2>수업 흐름 <small>두 시간(80분)에 맞춘 보기예요.</small></h2><ol>${fl.map(q=>`<li><b>${q[0]}</b><i>${q[1]}분</i><span>${q[2]}</span></li>`).join('')}</ol></section><section><h2>살펴볼 점</h2>${U.filter(u=>B.some(p=>p&&p.id===u.id)).map(u=>`<p class="tq">${U.length>1?`<b>${esc(u.u)}</b> `:''}${esc(u.tip)}</p>`).join('')}</section><section><h2>빠진 쪽이 있을 때</h2><p>쉬는 아이의 쪽은 다음 날 채워 끼우거나, 먼저 마친 아이가 한 쪽 더 맡아요. 아이 수가 바뀌면 화면의 '만드는 아이'에서 고쳐 다시 인쇄해요.</p></section>${ft(1)}</div>`,...pg.map((a,i)=>`<div class="tp">${hd('예시 답','생각을 묻는 물음은 답이 여러 가지예요.')}<section>${tTab(a)}</section>${ft(i+2)}</div>`)]}
const tpages=()=>L3()?[tlv()]:cls()?tcls():[tpage()];
function tlv(){const w=P.k==='w',red=t=>esc(t).replace(/\[([^\]]+)\]/g,'<u>$1</u>'),fl={w:[['낱말 읽기',10,'그림을 보고 어떤 낱말일지 말한 뒤, 낱말과 뜻을 함께 읽어요.'],['쓰기',20,en()?'소리 내어 읽으며 네 줄에 맞추어 따라 쓰고, 한 번 더 써요.':kid()?'흐린 글자를 따라 쓰고, 아래 칸에 한 번 더 써요.':'뜻을 덮고 짝에게 말해 본 다음, 내 말로 바꾸어 써요.'],['책 만들기',10,'오려 접어 책으로 세우고 짝과 바꾸어 읽어요.']],c:[['원리 읽기',10,'왼쪽 그림에서 보이는 것을 말하고 원리를 읽어요.'],['정리하기',20,'왼쪽을 가리고 오른쪽 빈칸을 채운 뒤, 물음에 내 생각을 써요.'],['책 만들기',10,'오려 접어 책으로 세우고 배운 것을 짝에게 설명해요.']],s:[['시작할 때',5,'1번에 짐작한 것을 써요. 틀려도 지우지 않고 끝에 다시 견주어요.'],['배우며',25,'살펴보거나 해 본 것을 2번에 나타내고, 3번 빈칸으로 정리해요.'],['마칠 때',10,'4번은 책을 덮고 써요. 5번에서 더 배우고 싶은 것을 골라요.']]}[P.k];
 return`<div class="tp"><header><h1>${esc(cur.u)} <small>선생님용</small></h1><p>${tag()}, ${KD[P.k].n}</p></header><section><h2>쓰는 차례 <small>한 시간(40분)에 맞춘 보기예요.</small></h2><ol>${fl.map(q=>`<li><b>${q[0]}</b><i>${q[1]}분</i><span>${q[2]}</span></li>`).join('')}</ol></section><section><h2>살펴볼 점</h2><p>${esc(cur.tip)}</p></section><section><h2>${w?'낱말과 뜻':'예시 답'} <small>${w?'아이가 제 말로 쓴 뜻은 달라도 좋아요.':'물음의 답은 여러 가지예요. 빈칸은 뜻이 같으면 맞아요.'}</small></h2>${w?`<table class="tw"><thead><tr><th>쪽</th><th>낱말</th><th>뜻</th><th>글에서</th></tr></thead><tbody>${B.map((p,i)=>p?`<tr><td>${i+1}</td><th>${esc(p.w)}</th><td>${esc(p.m||p.gl)}</td><td>${esc(p.t)}</td></tr>`:'').join('')}</tbody></table>`:cur.c.map(c=>`<div class="tc3"><h3>${esc(c.t)}</h3><p>${red(c.g[0])}</p><p>${red(c.g[1])}</p>${P.k==='c'?`<p><b>${esc(c.q)}</b> ${esc(c.a)}</p>`:`<p><b>${esc(c.f)}</b> ${esc(c.s)}</p><p><b>${esc(c.d)}</b> ${c.b.map(esc).join(', ')}</p>`}</div>`).join('')}</section><footer><span>${MATS()}. 아이마다 A4 ${sheets().length}장.</span></footer></div>`}
function tpage(){const n=B.length,two=n>7||P.k==='glue',m=two?[10,20,30,20]:[5,10,15,10],p=B.find(Boolean),W=B.filter(Boolean).map(q=>q.w),S=KD[P.k],k=SJ[cur.s],own=fill()===3||fill()===4,e=B.indexOf(null);
 const fl=[['마음 열기',`표지 그림에서 보이는 것을 말해요.${cur.s==='math'?' 이 단원에서 배운 것 가운데 떠오르는 것을 나누어요.':p?` “${esc(p.u)}” 하고 물으며 시작해요.`:''}`],['낱말 살피기',`낱말 ${W.length}개를 함께 읽고, 아는 것과 처음 보는 것을 나누어요. 아래 '살펴볼 점'을 이때 짚어 주세요.`],['책 채우기',tDo()+' 먼저 마친 아이는 그림을 색칠해요.'],['만들고 나누기',{mini:'한 번 접어 오린 뒤 책 모양으로 세워요.',acc:'길게 오려 이어 붙이고 번갈아 접어요.',glue:'반으로 접은 종이를 차례대로 붙여요.',ring:'모양대로 오려 구멍을 뚫고 묶어요.'}[P.k]+' 짝과 바꾸어 읽고 뒤표지에 새롭게 알게 된 것을 써요.']];
 return`<div class="tp n${n}"><header><h1>${esc(cur.u)} <small>선생님용</small></h1><p>${P.g}학년 ${cur.q?cur.q+'학기 ':''}${k[0]}, ${S.n} ${n}가지 낱말, ${FN(fill())}</p></header>
<section><h2>수업 흐름 <small>${two?'두 시간(80분)':'한 시간(40분)'}에 맞춘 보기예요.</small></h2><ol>${fl.map((q,i)=>`<li><b>${q[0]}</b><i>${m[i]}분</i><span>${q[1]}</span></li>`).join('')}</ol></section>
<section><h2>살펴볼 점</h2><p>${esc(cur.tip)}</p></section>
<section><h2>${own?'보기 글':'예시 답'} <small>${own?'아이마다 다르게 써도 좋아요.':'생각을 묻는 물음은 답이 여러 가지예요.'}</small></h2>${tTab((e<0||B.slice(e).some(Boolean)?B:B.slice(0,e+1)).map((q,i,A)=>tRow(q,i===A.length-1&&A.length<n?`${i+1}~${n}`:i+1)),own)}</section>
<footer><span>${MATS()}. 아이마다 A4 ${sheets().length}장.</span></footer></div>`}
function teach(){setK();const e=document.createElement('div');e.className='ov';e.innerHTML=`<section class="cb tc" role="dialog" aria-modal="true" aria-label="선생님용 한 장"><header><h2>선생님용</h2><button type="button" class="go" data-tpr>인쇄하기</button><button type="button" data-cx>닫기</button></header><div tabindex="0">${tpages().join('')}</div></section>`;at=-2;document.body.append(e);$('.go',e).focus()}
/* 인쇄 : 종이 + 만드는 방법 한 장. 선생님용 창이 열려 있으면 그 한 장만 */
const paper=()=>[...sheets(),...(P.how&&P.k!=='s'?[howS()]:[])].map(o=>`<article class="pg ${o[0]}">${svg(o[1],...wh(o))}</article>`).join('');
function sheet(){setK();$('#sheet').innerHTML=$('.ov .tp')?tpages().map(t=>`<article class="pg">${t}</article>`).join(''):paper()}
addEventListener('beforeprint',()=>{if(D)sheet()});
/* ---- 만드는 방법 화면 ---- */
let si=0;function tv(){const E=$('#tv'),S=HOW[P.k]();E.hidden=false;E.innerHTML=`<nav><b>${KD[P.k].n} 만드는 방법</b><span>${MATS()}</span><button type="button" data-out>닫기</button></nav><div class="sc">${step(si)}<p>${esc(S[si][0])}<small>${esc(S[si][1])}</small></p></div><div class="fo"><button type="button" class="bk2" data-s="-1" ${si?'':'disabled'}>앞으로</button><ol>${S.map((_,i)=>`<li class="${i===si?'on':''}" ${i===si?'aria-current="step"':''}>${i+1}</li>`).join('')}</ol><button type="button" class="go" data-s="1">${si===S.length-1?'마치기':'이어서'}</button></div>`;$('#tv .go').focus({preventScroll:true})}
const out=()=>{$('#tv').hidden=true;$('#tv').innerHTML='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});re('[data-tv]')};
const go=d=>{const n=HOW[P.k]().length;if(si+d>=n)return out();si=Math.max(0,si+d);tv()};
/* ---- 약속 바꾸는 창 ---- */
let at=-1;const choose=i=>{at=i;return pick('p')};
const shut=q=>{const e=$('.ov'),d=$('.dr');if(e){e.remove();return re('[data-te]')}if(!d)return;const o=OP;OP='';d.remove();$('.one').classList.remove('op');$$('[data-o]').forEach(b=>b.setAttribute('aria-expanded','false'));if(q!==0)re(o==='p'?`.lf[data-p="${at}"]`:`[data-o="${o}"]`)};
const re=q=>{const e=$(q);e&&e.focus({preventScroll:true})};
addEventListener('keydown',x=>{if($('.ov')||$('.dr')){if(x.key==='Escape')shut();return}if($('#tv').hidden){if(D&&!/INPUT|SELECT/.test(document.activeElement.tagName)){if(x.key==='ArrowRight')turn(1);else if(x.key==='ArrowLeft')turn(-1)}return}if(x.key==='Escape')out();else if(x.key==='ArrowRight')go(1);else if(x.key==='ArrowLeft')go(-1)});
const addr=()=>history.replaceState(null,'','#'+cur.id);
const to=u=>{cur=u;P.s=u.s;P.id=u.id;P.ttl='';pi=first();if(!les().length)cur.l.forEach((_,i)=>delete P.off[key(i)]);save();addr();deal();re1();draw()};
document.addEventListener('click',x=>{if(x.target.classList&&x.target.classList.contains('ov')||$('.dr')&&!x.target.closest('.dr,.se,footer'))return shut();const gp=x.target.closest('.gp[data-t]');if(gp)return turn(+gp.dataset.t);const b=x.target.closest('button');if(!b||b.disabled||!D)return;const d=b.dataset;
 if(d.o)OP===d.o?shut():pick(d.o);
 else if(d.g){P.g=+d.g;P.id='';P.ttl='';try{localStorage.setItem('hj-grade',d.g)}catch(e){}save();load(null,'u')}
 else if(d.j){to(D.find(u=>u.s===d.j));pick('u')}
 else if(d.u!==undefined){if(cls())P.rg='unit';to(D.find(s=>s.id===d.u));shut()}
 else if(d.tm!==undefined){P.rg='term';to(D.find(u=>u.s===cur.s&&u.q===+d.tm));shut()}
 else if(d.at)turn(+d.at-pi);
 else if(d.t)turn(+d.t);
 else if(d.s3){const o=P.so=P.so||{},q=cur.id+'/'+d.s3;if(o[q])delete o[q];else if(pages().length>1)o[q]=1;else return toast('한 장은 인쇄해야 해요');save();pi=0;re1();draw();pick('q',1).then(()=>re(`[data-s3="${d.s3}"]`))}
 else if(d.k||d.sh){const was=P.k,l0=L3();P.k=d.k||'ring';if(d.sh)P.shp=d.sh;save();if(l0||L3()||was==='cls'||cls()||B.length!==cnt())deal();P.ttl='';pi=first();re1();shut();draw()}
 else if(d.kn){P.n[P.k]=+d.kn;save();deal();pi=first();re1();draw();pick('w',1).then(()=>re(`[data-kn="${d.kn}"]`))}
 else if(d.bw!==undefined){P.bw=+d.bw;save();$$('[data-bw]').forEach(e=>e.setAttribute('aria-pressed',e===b));draw();if(OP&&'kfxq'.includes(OP))pick(OP,1)}
 else if(d.f!==undefined){P.fill=+d.f;save();if(cls())deal();if(!pi&&P.k!=='acc')pi=cls()?2:1;re1();shut();draw()}
 else if(d.w){const k=d.w.lastIndexOf('/'),id=d.w.slice(0,k),u=D.find(u=>u.id===id);if(P.off[d.w])delete P.off[d.w];else if(u.l.filter((_,i)=>!P.off[id+'/'+i]).length===1)return toast('낱말을 하나는 남겨 주세요');else P.off[d.w]=1;save();deal();re1();draw();pick('w',1).then(()=>re(`[data-w="${d.w}"]`))}
 else if(d.re!==undefined){deal(1);re1();draw();pick('w',1).then(()=>re('[data-re]'))}
 else if(d.pr!==undefined)ready(sheets).then(()=>document.fonts.ready).then(()=>print())
 else if(d.te!==undefined)teach();else if(d.tpr!==undefined)document.fonts.ready.then(()=>print())
 else if(d.tv!==undefined){si=0;tv();document.documentElement.requestFullscreen&&innerWidth>860&&document.documentElement.requestFullscreen().catch(()=>{})}
 else if(d.s)go(+d.s);else if(d.out!==undefined)out();else if(d.p!==undefined)choose(+d.p);else if(d.cx!==undefined)shut();
 else if(d.ch){if(d.ch==='x')B[at]=null;else B[at]=itm(...pool()[+d.ch],cls()&&B[at]?B[at].f:undefined);const i=at;shut(0);re1();draw().then(()=>re(`.lf[data-p="${i}"]`))}});
document.addEventListener('change',x=>{const e=x.target,d=e.dataset;if(d.hw!==undefined){P.how=e.checked?1:0;save();draw()}else if(d.n!==undefined){P.n.cls=+e.value;save();deal();pi=first();re1();draw();pick('w',1).then(()=>re('[data-n]'))}});
let it;document.addEventListener('input',x=>{if(x.target.dataset.tt===undefined)return;P.ttl=x.target.value;clearTimeout(it);it=setTimeout(draw,350)});
/* 주소 : #3 · #3-sci · #3-sci-1-2(학년-과목-학기-단원) */
const hs=()=>/^#([1-6])(?:-([a-z]+))?/.exec(location.hash);
async function load(h,o){if(h)P.g=+h[1];if(!D)$('#app').innerHTML='<p class="wait">낱말을 가져오고 있어요</p>';let a;try{const r=await fetch(`${P.g}.json`);if(!r.ok)throw 0;a=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>자료를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';D=null;return}
 for(const u of a.units||a)if(u.s==='math'&&u.c){u.m=(u.m||[]).map(frac);u.c.forEach(c=>{for(const k in c)c[k]=Array.isArray(c[k])?c[k].map(frac):frac(c[k])})}
 D=a;const id=h?location.hash.slice(1):P.id,j=h&&h[2]||P.s;cur=D.find(u=>u.id===id)||D.find(u=>u.s===j)||D[0];P.s=cur.s;P.id=cur.id;pi=first();if(!les().length)cur.l.forEach((_,i)=>delete P.off[key(i)]);save();deal();if(h&&h[2]&&cur.id!==id)o='u';addr();shell();if(o)pick(o)}
/* 주소만 바뀌었을 때. #3-sci처럼 과목까지만 적힌 주소는 단원을 고르는 그림을 펼쳐 둠 */
addEventListener('hashchange',()=>{const h=hs();if(h&&(!cur||cur.id!==location.hash.slice(1))){P.ttl='';load(h)}});
window.BKTEST={P,KD,SH,get D(){return D},get B(){return B},set B(v){B=v},blank,qu,hint,set(id,k,o={}){cur=D.find(s=>s.id===id);P.s=cur.s;P.k=k;P.ttl='';Object.assign(P,o);deal()},ready,pages,inner,svg,sheets,wh,paper,item,HOW,step,draw,pick,tpage,tpages,teach,cnt,C3,W1,P2,Q2};
load(hs());
})();
