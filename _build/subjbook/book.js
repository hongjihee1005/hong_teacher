/* 교과 책 만들기 — 배운 낱말로 만드는 작은 책 네 가지. 창체 자료실 약속 책(_build/changche/book/book.js)과 같은 틀(쪽마다 mm 단위 SVG 한 장, sheets()가 접는 자리에 놓음).
   글과 그림은 data/*.txt → <학년>.json(build.py) */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=CCART.h,F=v=>Math.round(v*100)/100,KEY='hj-subjbook';
const P={g:3,s:'',id:'',off:{},k:'mini',n:{},fill:null,bw:1,shp:'bag',how:1,ttl:''};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}P.ttl='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,cur=null,B=[],seq=0,tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
/* 과목마다 [이름, 1학기 색, 2학기 색] — 색은 [짙은, 가운데, 옅은, 바탕] */
const SJ={ko:0,tong:['통합',['#6B3550','#A94A75','#F8CBCF','#FEF1F2'],['#432668','#8049BE','#D8C0F4','#F4ECFD']],soc:['사회',['#123A5E','#2C6FA9','#B9DAF3','#E6F1FA'],['#0F3F4C','#0C7384','#A9DDE0','#E3F6F8']],sci:['과학',['#17503E','#23795A','#AEE3CB','#E8F8F2'],['#33502B','#4B7C30','#C4E2A4','#EEF7E6']],math:['수학',['#5A3A22','#B4531F','#FBD091','#FFF1DC'],['#6B1D17','#BF372B','#F8BFA9','#FEEDE7']]};delete SJ.ko;
let K;const setK=()=>{const c=SJ[cur.s][(cur.q||cur.no)%2?1:2];K=P.bw?{d:'#1B2436',m:'#1B2436',s:'#fff',b:'#fff',st:'stroke="#3A4456" stroke-width=".45"'}:{d:c[0],m:c[1],s:c[2],b:c[3],st:''}};
const ttl=()=>P.ttl.trim()||cur.u.replace(/\(\d\)$/,'')+' 책';
const fill=()=>P.fill===null?(P.g<3?2:0):P.fill;
/* ---- 네 가지 책 : 한 쪽 크기, 약속 수 ---- */
const KD={mini:{n:'한 장 책',w:74.25,h:105,c:[6],d:'A4 한 장을 접어요'},acc:{n:'병풍책',w:69,h:98,c:[6,10],d:'이어 붙여 길게 펼쳐요'},glue:{n:'도톰한 책',w:148.5,h:210,c:[4,6,8],d:'반 접은 종이를 붙여요'},ring:{n:'모양 책',w:90,h:130,c:[6,10],d:'오려서 고리로 묶어요'}};
const FL=['읽고 생각을 써요','빈칸에 낱말을 써요','글을 따라 써요','그림을 보고 글을 써요','그림도 글도 내가 해요'];
const cnt=()=>{const k=KD[P.k],n=P.n[P.k];return k.c.includes(n)?n:k.c[0]};
/* ---- 글 ---- */
const nb=t=>String(t).replace(/(^| )(꼭|안|못|잘|더|또|한|두|세|내) (?=[가-힣])/g,'$1$2\u00a0').replace(/ (?=(?:줘|줄|준|주세요|봐|볼|보는|돼|수 |적 없|때|것|안에|뒤에|번 )(?![가-힣]*[을를] ))/g,'\u00a0');
const wrap=(t,w,z)=>{const o=[''];for(const x of nb(t).split(' ')){const k=o.length-1,n=o[k]?o[k]+' '+x:x;if(o[k]&&tw(n,z)>w)o.push(x);else o[k]=n}return o};
const T=(x,y,t,z,f,a='middle',b=700,e='')=>`<text x="${F(x)}" y="${F(y)}" font-size="${F(z)}" font-weight="${b}" fill="${f}" text-anchor="${a}" ${e}>${esc(t).replace(/\uE001+/g,m=>`<tspan font-size="${F(z*BX)}" font-weight="400" font-family="'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif" fill="#5B6E88">${'□'.repeat(m.length)}</tspan>`)}</text>`;
/* 빈칸 : 낱말을 글자마다 네모 한 칸(\uE001)으로. 한 글자 낱말은 처음 나온 곳만, 숫자는 다른 수의 일부가 아닐 때만 */
const BX=1.45,tw=(t,z)=>{const q=String(t),n=(q.match(/\uE001/g)||[]).length;return H.tw(q.replace(/\uE001/g,''),z)+n*z*BX},CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const box=w=>w.replace(/[^ ]/g,'\uE001'),rx=w=>new RegExp((/^[\d.]/.test(w)?'(?<![\\d.])':w.length<2?'(?<![가-힣])':'')+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(/\d$/.test(w)?'(?![\\d.]\\d|\\d)':''),'g');
const blank=p=>{const o=p.t.replace(rx(p.w),box);return o===p.t?p.t.replace(p.w,box):o},qu=p=>fill()===1?p.u.replace(rx(p.w),box):p.u;
const hint=w=>[...w].map(c=>{const k=c.charCodeAt(0)-44032;return k>=0&&k<11172?CH[Math.floor(k/588)]:c===' '?' ':'□'}).join('');
const head=p=>!p?'내가 더 찾은 것':fill()===1?hint(p.w):p.w;
/* 줄 길이를 고르게(even) — 상자에 들어가는 가장 큰 글자. 마지막 줄에 짧은 낱말만 남으면 조금 더 줄여 봄 */
const even=(t,w,r)=>{for(let q=w*.94;q>w*.45&&r.l.length>1;q-=w*.04){const l=wrap(t,q,r.z);if(l.length!==r.l.length||l.some(x=>tw(x,r.z)>q))break;r={z:r.z,l}}return r};
function fitT(t,w,h,max,lh){return even(t,w,fit0(t,w,h,max,lh))}
function fit0(t,w,h,max,lh){let best=null;for(let z=max;z>2.4;z-=.2){const l=wrap(t,w,z);if(l.some(x=>tw(x,z)>w)||l.length*lh*z>h)continue;const r={z,l};if(!best)best=r;if(l.length<2||l[l.length-1].length>2)return r;if(best.z-z>1)break}return best||{z:2.4,l:wrap(t,w,2.4)}}
const say=(t,x,y,w,h,max,f=K.d,lh=1.42)=>{const r=fitT(t,w,h,max,lh),y0=y+(h-r.l.length*lh*r.z)/2;return r.l.map((s,i)=>T(x+w/2,y0+(i+.5)*lh*r.z+r.z*.36,s,r.z,f)).join('')};
const cap=(t,x,y,w,h,z,c='#4A5568')=>{const r=fitT(t,w,h,z,1.25),y0=y+(h-r.l.length*1.25*r.z)/2;return r.l.map((s,i)=>T(x,y0+(i+.5)*1.25*r.z+r.z*.36,s,r.z,c,'start')).join('')};
const R=(x,y,w,h,r,f,a='')=>`<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" rx="${r}" fill="${f}" ${a}/>`;
const ln=(x,y,w,c='#9AA6B6')=>`<path d="M${F(x)} ${F(y)}h${F(w)}" stroke="${c}" stroke-width=".35"/>`;
const lines=(x,y,w,h,g)=>{const n=Math.max(1,Math.floor(h/g)),s=h/n;return Array.from({length:n},(_,i)=>ln(x,y+s*(i+1),w)).join('')};
/* 흐린 글씨 위에 따라 쓰기 : 글줄마다 밑줄 */
const trace=(t,x,y,w,h,max)=>{const lh=1.78,r=fitT(t,w,h,max,lh),n=Math.max(r.l.length,Math.min(r.l.length*2,Math.floor(h/(r.z*1.6)))),g=Math.min(h/n,r.z*2),y0=y+(h-g*n)/2;return Array.from({length:n},(_,i)=>ln(x,y0+g*(i+1)-g*.06,w,'#C3CCD8')+(r.l[i]?T(x+w/2,y0+g*(i+1)-g*.3,r.l[i],r.z,'#A9B4C3','middle',400):'')).join('')};
/* 문장 + 물음 + 쓰는 줄 */
const ask=(t,u,x,y,w,h,max)=>{const q=Math.min(4.1,w*.066),a=h-q*1.5-9.4,z=Math.min(q,q*w/tw(u,q));return say(t,x,y,w,a-1.8,max,K.d,fill()===1?1.62:1.42)+T(x,y+a+q*1.1,u,z,'#4A5568','start')+ln(x,y+h-1,w)};
const word=(p,x,y,w,h,max,g)=>{const f=fill();return!p||f>2?lines(x,y,w,h,g):f===2?trace(p.t,x,y,w,h,max):P.k==='glue'?say(f?blank(p):p.t,x,y,w,h,max,K.d,f?1.62:1.42):ask(f?blank(p):p.t,qu(p),x,y,w,h,max)};
/* ---- 그림 : 색칠용은 색이 달라지는 곳만 선으로(교실 포스터와 같은 방법) ---- */
let pid=0,jobs=[];const RAW=new Map(),LINE=new Map();
/* 빈칸 활동에서는 그림 속 글자에 답이 있으면 네모로 가림 */
const hide=(s,w)=>/[가-힣]/.test(w)?s.replace(/(<text[^>]*>)([^<]*)(?=<\/text>)/g,(m,a,t)=>a+(w.length>1?t.split(w).join('□'.repeat(w.replace(/ /g,'').length)):t.trim()===w?'□':t)):s;
const raw=(k,a,w)=>{if(!RAW.has(k)){const s=CCART.svg(a,{}).replace(/^<svg[^>]*>|<\/svg>$/g,'');RAW.set(k,w?hide(s,w):s)}return RAW.get(k)};
function pic(p,x,y,w,r=3,clip=''){const h=w*9/16,id='bk'+(++pid),lk=CCART.lookOf(p.id,p.i),h1=fill()===1&&p.w?p.w:'',k=lk+'|'+h1+'|'+p.a;CCART.look=lk;let s=raw(k,p.a,h1);if(P.bw){const l=LINE.get(k);if(!l)jobs.push([k,s]);s=l?`<image href="${l.u}" width="480" height="270"/><g fill="#111">${l.t}</g>`:''}
 return`<clipPath id="${id}">${clip||R(x,y,w,h,r,'#000')}</clipPath><g clip-path="url(#${id})"><svg x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice">${s}</svg></g>${P.bw&&!clip?R(x,y,w,h,r,'none','stroke="#3A4456" stroke-width=".45"'):''}`}
const frame=(x,y,w,h,r=3)=>R(x,y,w,h,r,'#fff',`stroke="${P.bw?'#8290A3':K.m}" stroke-width=".5" stroke-dasharray="2 1.500"`)+T(x+w/2,y+h/2+1.3,'그림을 그려요',Math.min(4.6,w*.055),'#8A96A8','middle',400);
const art=(p,x,y,w,r)=>!p||fill()===4?frame(x,y,w,w*9/16,r):pic(p,x,y,w,r);
const strip=(s,keep)=>{const d=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" width="1440" height="810">${s}</svg>`,'image/svg+xml'),v=d.documentElement;if(keep){$$('rect,circle,ellipse,path,line,polygon,polyline,image',v).forEach(e=>e.remove());$$('text',v).forEach(e=>e.setAttribute('fill','#111'));return v.innerHTML}
 $$('text',v).forEach(e=>e.remove());$$('g[transform="translate(1.3 2)"]',v).forEach(e=>e.remove());return new XMLSerializer().serializeToString(v)};
async function line(s,gray){const W=1440,HH=810,im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(strip(s));await im.decode();const c=document.createElement('canvas');c.width=W;c.height=HH;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,W,HH);x.drawImage(im,0,0,W,HH);const I=x.getImageData(0,0,W,HH),d=I.data,n=W*HH,dk=new Uint8Array(n),out=new Uint8Array(n);
 for(let i=0,p=0;i<n;i++,p+=4)dk[i]=d[p]*.3+d[p+1]*.59+d[p+2]*.11<118?1:0;
 const box=(a,r,and)=>{const f=(src,step,len,num,st2)=>{const o=new Uint8Array(n);for(let k=0;k<num;k++){let s=0;const b=k*st2;for(let i=-r;i<len+r;i++){if(i+r<len)s+=src[b+(i+r)*step];if(i-r-1>=0)s-=src[b+(i-r-1)*step];if(i>=0&&i<len)o[b+i*step]=and?(s>=2*r+1?1:0):(s>0?1:0)}}return o};return f(f(a,1,W,HH,W),W,HH,W,1)};
 const big=box(box(dk,7,1),9,0),E=3;for(let y=0;y<HH-E;y++)for(let X=0;X<W-E;X++){const i=y*W+X,p=i*4;if(dk[i]&&!big[i]){out[i]=1;continue}const q=p+E*4,u=p+E*W*4;let m=0;for(let k=0;k<3;k++)m=Math.max(m,Math.abs(d[p+k]-d[q+k]),Math.abs(d[p+k]-d[u+k]));if(m>22)out[i]=1}
 for(let i=0,p=0;i<n;i++,p+=4){const v=out[i]?34:gray&&Math.max(d[p],d[p+1],d[p+2])-Math.min(d[p],d[p+1],d[p+2])>54?212:255;d[p]=d[p+1]=d[p+2]=v;d[p+3]=255}x.putImageData(I,0,0);return{u:c.toDataURL('image/png'),t:strip(s,1)}}
/* ---- 꾸밈 ---- */
const badge=(x,y,r,n)=>`<rect x="${F(x-r)}" y="${F(y-r)}" width="${2*r}" height="${2*r}" rx="${F(r*.42)}" fill="${P.bw?'#fff':K.m}" ${P.bw?'stroke="#1B2436" stroke-width=".5"':''}/>`+T(x,y+r*.42,n,r*1.2,P.bw?'#1B2436':'#fff');
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+F(x+Math.cos(a)*q)+' '+F(y+Math.sin(a)*q)}return`<path d="${d}Z" fill="#fff" stroke="${P.bw?'#3A4456':K.m}" stroke-width=".5" stroke-linejoin="round"/>`};
const hills=(w,h,y,id)=>`<path d="M0 ${y}C${w*.22} ${y-9} ${w*.4} ${y-8} ${w*.56} ${y-1}S${w*.86} ${y+4} ${w} ${y-4}V${h}H0z" fill="${K.s}" ${K.st}/>`;
const nm=(x,y,w,z)=>{const a=w*.66;return T(x,y,`${P.g}학년`,z,K.d,'start')+ln(x+H.tw(`${P.g}학년`,z)+1.5,y+1,Math.max(6,a-H.tw(`${P.g}학년`,z)-z-3),K.m)+T(x+a,y,'반',z,K.d,'end')+T(x,y+z*2.1,'이름',z,K.d,'start')+ln(x+H.tw('이름',z)+2,y+z*2.1+1,w-H.tw('이름',z)-2,K.m)};
const cov=()=>{const p=B.find(p=>p)||item(0);return{a:p.a,id:p.id,i:p.i}};
const SAY='가장 새롭게 안 것',STAR='재미있었던 만큼 별을 색칠해요',WHO='읽어 준 사람';
/* ---- 쪽 : t = c 표지, p 약속, b 뒤표지 ---- */
const PG={
 mini:{c:(w,h)=>R(3.5,3.5,w-7,h-7,5,K.b,K.st)+say(ttl(),8,8,w-16,27,9.6)+pic(cov(),7,38,w-14,4)+nm(10,84,w-20,4.6),
  p:(w,h,p,n)=>badge(9,9.5,4,n)+cap(head(p),16,4.6,w-21,10,5.6,K.d)+art(p,5,16.5,w-10,3.5)+word(p,6.5,56,w-13,42,7.6,10.5),
  b:(w,h)=>R(3.5,3.5,w-7,h-7,5,K.b,K.st)+T(w/2,15,SAY,4.7,K.d)+R(7,20,w-14,34,3,'#fff',P.bw?K.st:'')+lines(10,21,w-20,29,9.6)+T(w/2,64,STAR,4.1,K.d)+[0,1,2,3,4].map(i=>star(w/2+(i-2)*10.5,72.5,3.8)).join('')+T(8,89,WHO,4.1,K.d,'start')+ln(32,90,w-40,K.m)+T(w/2,97.4,'만든 사람: 초등교사 홍지희',2.5,'#5A6676','middle',400)},
 /* 병풍책 : 길이 모든 쪽을 지나 이어짐 */
 acc:{road:(w,h,i)=>`<path d="M0 ${h-15}C${w*.25} ${h-21} ${w*.75} ${h-21} ${w} ${h-15}V${h}H0z" fill="${K.s}" ${K.st}/><path d="M0 ${h-7}H${w}" stroke="${P.bw?'#fff':'#5A6676'}" stroke-width="7"/>${P.bw?`<path d="M0 ${h-10.5}H${w}M0 ${h-3.5}H${w}" stroke="#3A4456" stroke-width=".45"/>`:''}<path d="M2 ${h-7}H${w}" stroke="${P.bw?'#3A4456':'#fff'}" stroke-width=".9" stroke-dasharray="5 4.857"/>`,
  c:(w,h)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+say(ttl(),5,4,w-10,22,9)+pic(cov(),5,28,w-10,4)+nm(7,69,w-14,3.9),
  p:(w,h,p,n)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+cap(head(p),14,3,w-18,10,5.4,K.d)+badge(8,8,3.8,n)+art(p,7.5,13.500,w-15,3.5)+R(4,46.500,w-8,36,3,'#fff',P.bw?K.st:'')+word(p,6.500,47.500,w-13,34,7,9.1),
  b:(w,h)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+T(w/2,11,SAY,4.6,K.d)+R(4,15.5,w-8,31,3,'#fff',P.bw?K.st:'')+lines(7,17,w-14,26,8.6)+T(w/2,55,STAR,4,K.d)+[0,1,2,3,4].map(i=>star(w/2+(i-2)*10.500,62.5,3.6)).join('')+T(6,76,WHO,4,K.d,'start')+ln(29.5,77,w-36,K.m)},
 glue:{c:(w,h)=>R(0,0,w,h,0,K.b)+hills(w,h,150)+say(ttl(),14,14,w-28,46,19)+pic(cov(),12,64,w-24,6)+R(20,150,w-40,40,5,'#fff',K.st)+nm(30,164,w-60,8),
  p:(w,h,p,n)=>badge(18,18,6.5,n)+cap(head(p),29,10,w-41,16,10.5,K.d)+art(p,10,29,w-20,5)+word(p,14,105,w-28,46,13,15)+R(10,157,w-20,43,5,K.b,K.st)+cap(p?qu(p):'어디에서 찾았나요?',17,158.5,w-34,10,6.4,K.d)+lines(17,169,w-34,26,13),
  b:(w,h)=>R(0,0,w,h,0,K.b)+hills(w,h,170)+T(w/2,22,SAY,8.4,K.d)+R(12,28,w-24,44,5,'#fff',K.st)+lines(20,29,w-40,39,13)+T(w/2,87,'더 알고 싶은 것',8.4,K.d)+R(12,93,w-24,32,5,'#fff',K.st)+lines(20,94,w-40,27,13)+T(w/2,139,STAR,7.4,K.d)+[0,1,2,3,4].map(i=>star(w/2+(i-2)*20,152,7.2)).join('')+T(18,181,WHO,7,K.d,'start')+ln(61,182.5,w-79,K.m)+T(w/2,199,'만든 사람: 초등교사 홍지희',3.4,'#3E4A5C','middle',400)}
};
/* 모양 책 : 책가방과 집, 위쪽 구멍 하나로 묶음 */
const SH={bag:{n:'책가방',d:'M19 22H31C31 9 36 3 45 3S59 9 59 22H71Q87 22 87 38V112Q87 127 72 127H18Q3 127 3 112V38Q3 22 19 22Z',hy:13,py:39.5,px:13,wy:78,wh:44,wx:12,ww:66},house:{n:'집',d:'M45 2L89 39H82V127H8V39H1Z',hy:14,py:41,px:13,wy:79.5,wh:44,wx:13,ww:64}};
const S0=()=>SH[P.shp];
const hull=(w,h)=>{const s=S0();return`<path d="${s.d}" fill="${K.b}" stroke="#6B7686" stroke-width=".45" stroke-linejoin="round"/><circle cx="45" cy="${s.hy}" r="3" fill="#fff" stroke="#6B7686" stroke-width=".45"/>`};
PG.ring={
 c:(w,h)=>{const s=S0(),k=P.shp==='house';return hull()+say(ttl(),k?21:12,k?20:23,k?48:66,k?19:15.5,8.4)+pic(cov(),s.px,k?42:40,64,4)+nm(16,k?91:95,58,5.2)},
 p:(w,h,p,n)=>{const s=S0(),k=P.shp==='house';return hull()+(k?badge(45,22.8,3.8,n)+say(head(p),19,27.5,52,12,5.4):badge(16,31.4,4,n)+cap(head(p),23,26,54,11,5.8,K.d))+art(p,s.px,s.py,64,3.5)+word(p,s.wx,s.wy,s.ww,s.wh,7.6,10.5)},
 b:(w,h)=>{const k=P.shp==='house',y=k?0:-4;return hull()+T(45,37+y,SAY,4.6,K.d)+R(12,43+y,66,33,3,'#fff',P.bw?K.st:'')+lines(15,44+y,60,28,9.3)+T(45,86+y,STAR,4.1,K.d)+[0,1,2,3,4].map(i=>star(45+(i-2)*11,94.5+y,3.9)).join('')+T(14,112+y,WHO,4.2,K.d,'start')+ln(38,113+y,38,K.m)}
};
const pages=()=>[['c'],...B.map((p,i)=>['p',p,i+1]),['b']];
const inner=(a)=>PG[P.k][a[0]](KD[P.k].w,KD[P.k].h,a[1],a[2]);
const svg=(b,w,h,a='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="'Gowun Dodum',Pretendard,'Malgun Gothic',sans-serif" ${a}>${b}</svg>`;
/* 쪽 안의 그림이 쪽 밖으로 나가지 않게 안쪽 svg로 자름 */
const put=(a,x,y,rot)=>{const{w,h}=KD[P.k];return`<g transform="translate(${F(rot?x+w:x)} ${F(rot?y+h:y)})${rot?' rotate(180)':''}"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${P.k==='ring'?'overflow="visible"':''}>${inner(a)}</svg></g>`};
const DASH='stroke="#8290A3" stroke-width=".4" stroke-dasharray="2 1.600" fill="none"',CUT='stroke="#1B2436" stroke-width=".55" fill="none"';
/* ---- 종이 : [방향, 안쪽 그림] ---- */
function sheets(){const G=pages(),o=[],{w,h}=KD[P.k];
 if(P.k==='mini'){let s='';[7,0,1,2].forEach((k,i)=>s+=put(G[k],i*w,h));[6,5,4,3].forEach((k,i)=>s+=put(G[k],i*w,0,1));
  s+=`<path d="M${w} 0V210M${2*w} 0V210M${3*w} 0V210M0 105H${w}M${3*w} 105H297" ${DASH}/><path d="M${w} 105H${3*w}" stroke="#fff" stroke-width="1.600"/><path d="M${w} 105H${3*w}" stroke="#1B2436" stroke-width=".9"/>`;o.push(['l',s])}
 else if(P.k==='acc'){const nr=Math.ceil(G.length/4);for(let r=0;r<nr;r+=2){let s='';for(let q=0;q<2&&r+q<nr;q++){const x0=6,y0=5.5+q*101,row=r+q,last=row===nr-1;for(let i=0;i<4;i++)s+=put(G[row*4+i],x0+i*w,y0);
   if(!last)s+=`<path d="M${x0+4*w} ${y0}l8 3v${h-6}l-8 3z" fill="#EEF2F7" stroke="#1B2436" stroke-width=".45"/>`+T(0,0,'풀칠',3.6,'#4A5568','middle',400,`transform="translate(${x0+4*w+3} ${y0+h/2}) rotate(90)"`);
   s+=`<path d="M${x0+w} ${y0}v${h}M${x0+2*w} ${y0}v${h}M${x0+3*w} ${y0}v${h}${last?'':`M${x0+4*w} ${y0}v${h}`}" ${DASH}/><path d="M${x0+4*w} ${y0}H${x0}v${h}H${x0+4*w}${last?`V${y0}`:''}" ${CUT}/>`}
   o.push(['l',s])}}
 else if(P.k==='glue'){const f=`<path d="M${w} 0V210" ${DASH}/>`;o.push(['l',put(G[G.length-1],0,0)+put(G[0],w,0)+f]);for(let i=1;i<G.length-1;i+=2)o.push(['l',put(G[i],0,0)+put(G[i+1],w,0)+f])}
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
const DO=()=>['읽고, 물음에 내 생각을 써요.','첫소리와 그림을 보고 빈칸에 낱말을 써요.','색칠하고 글을 따라 써요.','색칠하고 그림에 맞는 글을 써요.','배운 것을 그리고 써요.'][fill()];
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
  ['친구와 바꾸어 읽어요.','재미있었던 만큼 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]]}
};
const step=i=>svg(HOW[P.k]()[i][2],160,100);
const howS=()=>{const S=HOW[P.k](),ans=fill()===1?B.map((p,i)=>p&&`${i+1} ${p.w}`).filter(Boolean).join(', '):'';setK();let s=T(12,20,`${KD[P.k].n} 만드는 방법`,9.5,'#17305C','start')+T(12,29,MATS(),4.8,'#4A5568','start',400);S.forEach((a,i)=>{const x=10+(i%2)*97,y=34.500+(i>>1)*84;s+=R(x,y,93,81,4,'#F3F7FC')+`<svg x="${x+8}" y="${y+4}" width="77" height="48" viewBox="0 0 160 100">${a[2]}</svg><rect x="${x+4}" y="${y+4}" width="8.500" height="8.500" rx="2.600" fill="#17305C"/>`+T(x+8.25,y+10.4,i+1,6,'#fff')+say(a[0],x+5,y+53,83,15,5.4,'#1B2436',1.36)+say(a[1],x+5,y+68.5,83,10.5,4.1,'#4A5568',1.3)});
 if(ans)s+=cap('빈칸 정답: '+ans,12,284.8,132,7.6,3.4);
 s+=T(200,292,'만든 사람: 초등교사 홍지희',3,'#5A6676','end',400);return['p',s]};
const MATS=()=>'준비물: '+{mini:'가위, 색연필, 연필',acc:'가위, 풀, 색연필, 연필',glue:'풀, 색연필, 연필',ring:'가위, 펀치, 고리나 끈, 색연필, 연필'}[P.k];
/* ---- 낱말 고르기 ---- 한 단원의 낱말에서. l = [낱말, 문장, 물음, 그림, 1이면 여덟 가지일 때 넣는 것] */
const key=i=>cur.id+'/'+i,les=()=>cur.l.map((_,i)=>i).filter(i=>!P.off[key(i)]);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const item=i=>{const q=cur.l[i];return{w:q[0],t:q[1],u:q[2],a:q[3],id:cur.id,i}};
/* 모자라면 '내가 더 찾은 것' 쪽 */
function deal(rand){const n=cnt(),L=les(),V=rand?mix(L):[...L].sort((a,b)=>(cur.l[a][4]||0)-(cur.l[b][4]||0)||a-b);B=V.slice(0,n).sort((a,b)=>a-b).map(item);while(B.length<n)B.push(null)}
/* ---- 화면 ---- */
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
const term=u=>u.q?u.q+'학기':'';
const lst=()=>{let t='';return D.filter(u=>u.s===P.s).map(u=>{const on=u===cur,h=term(u)!==t?`<h2>${t=term(u)}</h2>`:'';return`${h}<button type="button" data-u="${u.id}" class="${on?'on':''}" ${on?'aria-current="true"':''}>${u.no}. ${esc(u.u)}</button>${on?`<div class="sub"><p>배운 낱말만 골라요.</p>${u.l.map((q,i)=>`<label><input type="checkbox" data-l="${i}" ${P.off[key(i)]?'':'checked'}><span>${esc(q[0])}</span></label>`).join('')}</div>`:''}`}).join('')+`<p>${P.s==='soc'&&P.g>3?'4~6학년 사회는 교과서 단원이 아니라 큰 주제로 묶었어요. ':''}글은 그 학년에서 배우는 내용으로 새로 썼어요. 교과서와 다른 말이 있으면 책에서 빼거나 바꾸어 주세요.</p><p>만든 사람: 초등교사 홍지희</p>`};
const sjs=()=>[...new Set(D.map(u=>u.s))].map(k=>`<button type="button" data-j="${k}" aria-pressed="${k===P.s}">${SJ[k][0]}</button>`).join('');
const sel=(d,l,a,v)=>`<label>${l} <select data-${d}>${a.map(([x,t])=>`<option value="${x}" ${x===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
const ed=()=>`${sel('f','활동',FL.map((t,i)=>[i,t]),fill())}${KD[P.k].c.length>1?sel('n','낱말',KD[P.k].c.map(n=>[n,n+'가지']),cnt()):''}${P.k==='ring'?sel('sh','모양',Object.entries(SH).map(([k,s])=>[k,s.n]),P.shp):''}<label class="fl">책 이름 <input type="text" data-tt maxlength="24" value="${esc(ttl())}"></label><label class="fl"><input type="checkbox" data-hw ${P.how?'checked':''}>만드는 방법도 인쇄</label><button type="button" data-re>낱말 다시 고르기</button>`;
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar"><h1>교과 책 만들기</h1><p>배운 낱말로 아이마다 작은 책을 만들어요.</p><a href="../index.html">기초 학습</a></header>
<section class="side" aria-label="단원 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="gr sj">${sjs()}</div><div class="ls">${lst()}</div></section>
<section class="main"><div class="set"><div class="kd" role="group" aria-label="책 종류">${Object.entries(KD).map(([k,v])=>`<button type="button" data-k="${k}" title="${v.d}" aria-pressed="${k===P.k}">${v.n}</button>`).join('')}</div><div class="op"><button type="button" data-bw aria-pressed="${!!P.bw}">색칠용</button><button type="button" data-tv>만드는 방법</button><button type="button" class="go" data-pr>인쇄하기</button></div></div><div class="ed">${ed()}</div><div class="vw"></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c){const y=c.offsetTop-$('.ls').offsetTop;if(y>$('.ls').clientHeight-260)$('.ls').scrollTop=y-60}}
/* 색칠용은 선 그림을 먼저 만들고 다시 그림 */
async function ready(f){setK();jobs=[];let r=f();if(jobs.length){const J=jobs;for(const[k,s]of J)if(!LINE.has(k))LINE.set(k,await line(s,cur.s==='math'&&k.includes('|plain:')));setK();jobs=[];r=f()}return r}
async function draw(){const n=++seq,v=$('.vw');if(!v)return;try{const[G,S]=await ready(()=>[pages().map(inner),sheets()]);if(n!==seq)return;const{w,h}=KD[P.k],y=v.scrollTop;
 v.innerHTML=`<h2>이런 책이 돼요 <span>쪽을 누르면 다른 낱말로 바꿀 수 있어요.</span></h2><div class="bk${P.k==='ring'?' sp':''}" style="--pw:${P.k==='glue'?210:165}px">${G.map((s,i)=>{const p=i>0&&i<G.length-1,b=svg(s,w,h,`role="img" aria-label="${p?`${i}쪽 ${esc(B[i-1]?B[i-1].t:'내가 더 찾은 것')}`:i?'뒤표지':'표지'}"`);return p?`<button type="button" data-p="${i-1}">${b}</button>`:`<div>${b}</div>`}).join('')}</div><h2>인쇄할 종이 <span>아이마다 A4 ${S.length}장, ${KD[P.k].d}.</span></h2><div class="ps" style="--sw:${P.k==='ring'?320:430}px">${S.map(o=>svg(o[1],...wh(o))).join('')}</div>`;v.scrollTop=y}catch(x){if(n===seq)v.innerHTML='<p>책을 그리지 못했어요. 다른 단원을 골라 주세요.</p>';console.error(x)}}
/* 인쇄 : 종이 + 만드는 방법 한 장 */
const paper=()=>[...sheets(),...(P.how?[howS()]:[])].map(o=>`<article class="pg ${o[0]}">${svg(o[1],...wh(o))}</article>`).join('');
function sheet(){setK();$('#sheet').innerHTML=paper()}
addEventListener('beforeprint',()=>{if(D)sheet()});
/* ---- 만드는 방법 화면 ---- */
let si=0;function tv(){const E=$('#tv'),S=HOW[P.k]();E.hidden=false;E.innerHTML=`<nav><b>${KD[P.k].n} 만드는 방법</b><span>${MATS()}</span><button type="button" data-out>닫기</button></nav><div class="sc">${step(si)}<p>${esc(S[si][0])}<small>${esc(S[si][1])}</small></p></div><div class="fo"><button type="button" class="bk2" data-s="-1" ${si?'':'disabled'}>앞으로</button><ol>${S.map((_,i)=>`<li class="${i===si?'on':''}" ${i===si?'aria-current="step"':''}>${i+1}</li>`).join('')}</ol><button type="button" class="go" data-s="1">${si===S.length-1?'마치기':'이어서'}</button></div>`;$('#tv .go').focus({preventScroll:true})}
const out=()=>{$('#tv').hidden=true;$('#tv').innerHTML='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});re('[data-tv]')};
const go=d=>{const n=HOW[P.k]().length;if(si+d>=n)return out();si=Math.max(0,si+d);tv()};
/* ---- 약속 바꾸는 창 ---- */
let at=-1;function choose(i){at=i;const e=document.createElement('div');e.className='ov';const use=new Set(B.filter((p,j)=>p&&j!==i).map(p=>p.i)),c0=B[i]?B[i].i:-1;e.innerHTML=`<section class="cb" role="dialog" aria-modal="true" aria-label="낱말 고르기"><header><h2>${i+1}번 쪽 낱말 고르기</h2><button type="button" data-cx>닫기</button></header><div><ul>${cur.l.map((q,k)=>use.has(k)?'':`<li><button type="button" data-ch="${k}" ${k===c0?'aria-current="true"':''}><b>${esc(q[0])}</b> ${esc(q[1])}</button></li>`).join('')}<li><button type="button" data-ch="x" ${B[i]?'':'aria-current="true"'}><b>내가 더 찾은 것</b> 아이가 그리고 쓰는 쪽</button></li></ul></div></section>`;document.body.append(e);($('[aria-current]',e)||$('button',e)).focus();const c=$('[aria-current]',e);if(c)c.scrollIntoView({block:'center'})}
const shut=()=>{const e=$('.ov');if(e){e.remove();re(`[data-p="${at}"]`)}};
const re=q=>{const e=$(q);e&&e.focus({preventScroll:true})};
addEventListener('keydown',x=>{if($('.ov')){if(x.key==='Escape')shut();return}if($('#tv').hidden)return;if(x.key==='Escape')out();else if(x.key==='ArrowRight')go(1);else if(x.key==='ArrowLeft')go(-1)});
const addr=()=>history.replaceState(null,'','#'+cur.id);
document.addEventListener('click',x=>{if(x.target.classList&&x.target.classList.contains('ov'))return shut();const b=x.target.closest('button');if(!b||b.disabled||!D)return;const d=b.dataset;
 if(d.g){P.g=+d.g;P.id='';P.ttl='';try{localStorage.setItem('hj-grade',d.g)}catch(e){}save();load().then(()=>re(`[data-g="${d.g}"]`))}
 else if(d.j){P.s=d.j;P.ttl='';cur=D.find(u=>u.s===d.j);P.id=cur.id;save();addr();deal();shell();re(`[data-j="${d.j}"]`)}
 else if(d.u!==undefined){const y=$('.ls').scrollTop;cur=D.find(s=>s.id===d.u);P.id=d.u;P.ttl='';save();addr();deal();$('.ls').innerHTML=lst();$('.ls').scrollTop=y;$('.ed').innerHTML=ed();$('.vw').scrollTop=0;draw();re(`[data-u="${d.u}"]`)}
 else if(d.k){P.k=d.k;save();$$('[data-k]').forEach(e=>e.setAttribute('aria-pressed',e===b));$('.ed').innerHTML=ed();const o=B;if(o.length!==cnt())deal();$('.vw').scrollTop=0;draw()}
 else if(d.bw!==undefined){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);draw()}
 else if(d.re!==undefined){deal(1);draw()}
 else if(d.pr!==undefined)ready(sheets).then(()=>document.fonts.ready).then(()=>print())
 else if(d.tv!==undefined){si=0;tv();document.documentElement.requestFullscreen&&innerWidth>860&&document.documentElement.requestFullscreen().catch(()=>{})}
 else if(d.s)go(+d.s);else if(d.out!==undefined)out();else if(d.p!==undefined)choose(+d.p);else if(d.cx!==undefined)shut();
 else if(d.ch){if(d.ch==='x')B[at]=null;else B[at]=item(+d.ch);const i=at;shut();draw().then(()=>re(`[data-p="${i}"]`))}});
document.addEventListener('change',x=>{const e=x.target,d=e.dataset;if(d.hw!==undefined){P.how=e.checked?1:0;save()}else if(d.l){const k=key(+d.l);if(!e.checked&&les().length===1){e.checked=true;toast('낱말을 하나는 골라야 해요');return}e.checked?delete P.off[k]:P.off[k]=1;save();deal();draw();const n=B.filter(p=>!p).length;if(n)toast(`낱말이 모자라 ${n}쪽은 아이가 쓰는 쪽이 돼요`)}
 else if(d.f!==undefined){P.fill=+e.value;save();draw()}else if(d.n!==undefined){P.n[P.k]=+e.value;save();deal();draw()}else if(d.sh!==undefined){P.shp=e.value;save();draw()}});
let it;document.addEventListener('input',x=>{if(x.target.dataset.tt===undefined)return;P.ttl=x.target.value;clearTimeout(it);it=setTimeout(draw,350)});
/* 주소 : #3 · #3-sci · #3-sci-1-2(학년-과목-학기-단원) */
const hs=()=>/^#([1-6])(?:-([a-z]+))?/.exec(location.hash);
async function load(h){if(h)P.g=+h[1];if(!D)$('#app').innerHTML='<p class="wait">낱말을 가져오고 있어요</p>';let a;try{const r=await fetch(`${P.g}.json`);if(!r.ok)throw 0;a=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>자료를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 D=a;const id=h?location.hash.slice(1):P.id,j=h&&h[2]||P.s;cur=D.find(u=>u.id===id)||D.find(u=>u.s===j)||D[0];P.s=cur.s;P.id=cur.id;save();if(!les().length)cur.l.forEach((_,i)=>delete P.off[key(i)]);addr();deal();shell()}
addEventListener('hashchange',()=>{const h=hs();if(h&&(!cur||cur.id!==location.hash.slice(1))){P.ttl='';load(h)}});
window.BKTEST={P,KD,SH,get D(){return D},get B(){return B},set B(v){B=v},blank,qu,hint,set(id,k,o={}){cur=D.find(s=>s.id===id);P.s=cur.s;P.k=k;P.ttl='';Object.assign(P,o);deal()},ready,pages,inner,svg,sheets,wh,paper,item,HOW,step,draw};
load(hs());
})();
