/* 약속 책 만들기 — 약속과 그림은 교실 포스터 자료(poster/<학년>.json). 쪽마다 mm 단위 SVG 한 장(page)이고, 종이(sheets)는 그 쪽을 접는 자리에 놓은 것 */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=CCART.h,F=v=>Math.round(v*100)/100,KEY='hj-cc-book';
const P={g:3,id:'',off:{},k:'mini',n:{},fill:null,bw:1,shp:'shield',how:1,ttl:''};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}P.ttl='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,cur=null,B=[],seq=0,tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
/* 주제마다 [짙은, 가운데, 옅은, 바탕, 책 이름 앞말] */
const C={'생활안전':['#5A3A22','#B4531F','#FBD091','#FFF1DC','생활 안전'],'교통안전':['#1B4630','#1A7A50','#B5DDA0','#E8F6EC','교통 안전'],'폭력예방 및 신변보호':['#2F2C6B','#5A55C8','#C5C3F2','#ECEDFD','나를 지키는'],'약물 및 사이버 중독예방':['#0F3F4C','#0C7384','#A9DDE0','#E3F6F8','건강하게 지내는'],'재난안전':['#6B1D17','#BF372B','#F8BFA9','#FEEDE7','재난 안전'],'직업안전':['#123A5E','#2C6FA9','#F3DC94','#E6F1FA','일터 안전'],'응급처치':['#7A1D30','#C5324A','#F9C3C8','#FEEFF0','응급 처치'],'감염병 교육':['#17503E','#23795A','#AEE3CB','#E8F8F2','건강을 지키는'],'인성교육':['#6B3550','#A94A75','#F8CBCF','#FEF1F2','바른 마음'],'학교폭력 예방교육':['#553318','#AF4627','#F1CE93','#FDF4E1','사이좋은 우리'],'장애인식 개선교육':['#1F4675','#2A6DB6','#B6D8F7','#E9F3FE','함께 사는 우리'],'장애인권교육':['#33415C','#4C67A6','#C6D3E8','#EEF2F8','모두를 위한'],'학생 인권 교육':['#432668','#8049BE','#D8C0F4','#F4ECFD','서로 존중하는'],'다문화 이해교육':['#74301C','#B5482A','#F7D29A','#FEF5E5','함께 어울리는'],'통일교육':['#1D3F63','#2F6A90','#B4D5C0','#E6F1F7','평화로 가는'],'독도 교육':['#0B3C5D','#1B6E9F','#9CD3EC','#E3F4FB','독도를 사랑하는'],'생명존중교육':['#33502B','#4B7C30','#C4E2A4','#EEF7E6','소중한 우리']};
let K;const setK=s=>{const c=C[s]||C['교통안전'];K=P.bw?{d:'#1B2436',m:'#1B2436',s:'#fff',b:'#fff',st:'stroke="#3A4456" stroke-width=".45"'}:{d:c[0],m:c[1],s:c[2],b:c[3],st:''}};
const sub=()=>cur?cur.sub:'교통안전',ttl=()=>P.ttl.trim()||(cur?C[cur.sub][4]:'우리 반')+' 약속 책';
const fill=()=>P.fill===null?(P.g<3?1:0):P.fill;
/* ---- 네 가지 책 : 한 쪽 크기, 약속 수 ---- */
const KD={mini:{n:'한 장 책',w:74.25,h:105,c:[6],d:'A4 한 장을 접어요'},acc:{n:'병풍책',w:69,h:98,c:[6,14],d:'이어 붙여 길게 펼쳐요'},glue:{n:'도톰한 책',w:148.5,h:210,c:[4,6,8],d:'반 접은 종이를 붙여요'},ring:{n:'모양 책',w:90,h:130,c:[6,10,14],d:'오려서 고리로 묶어요'}};
const FL=['읽고 생각을 써요','글을 따라 써요','그림을 보고 글을 써요','그림도 글도 내가 해요'];
const cnt=()=>{const k=KD[P.k],n=P.n[P.k];return k.c.includes(n)?n:k.c[0]};
/* ---- 글 ---- */
const nb=t=>String(t).replace(/(^| )(꼭|안|못|잘|더|또|한|두|세|내) (?=[가-힣])/g,'$1$2\u00a0').replace(/ (?=(?:줘|줄|준|주세요|봐|볼|보는|돼|수 |적 없|때|것|안에|뒤에|번 )(?![가-힣]*[을를] ))/g,'\u00a0');
const wrap=(t,w,z)=>{const o=[''];for(const x of nb(t).split(' ')){const k=o.length-1,n=o[k]?o[k]+' '+x:x;if(o[k]&&H.tw(n,z)>w)o.push(x);else o[k]=n}return o};
const T=(x,y,t,z,f,a='middle',b=700,e='')=>`<text x="${F(x)}" y="${F(y)}" font-size="${F(z)}" font-weight="${b}" fill="${f}" text-anchor="${a}" ${e}>${esc(t)}</text>`;
/* 줄 길이를 고르게(even) — 상자에 들어가는 가장 큰 글자. 마지막 줄에 짧은 낱말만 남으면 조금 더 줄여 봄 */
const even=(t,w,r)=>{for(let q=w*.94;q>w*.45&&r.l.length>1;q-=w*.04){const l=wrap(t,q,r.z);if(l.length!==r.l.length||l.some(x=>H.tw(x,r.z)>q))break;r={z:r.z,l}}return r};
function fitT(t,w,h,max,lh){return even(t,w,fit0(t,w,h,max,lh))}
function fit0(t,w,h,max,lh){let best=null;for(let z=max;z>2.4;z-=.2){const l=wrap(t,w,z);if(l.some(x=>H.tw(x,z)>w)||l.length*lh*z>h)continue;const r={z,l};if(!best)best=r;if(l.length<2||l[l.length-1].length>2)return r;if(best.z-z>1)break}return best||{z:2.4,l:wrap(t,w,2.4)}}
const say=(t,x,y,w,h,max,f=K.d,lh=1.42)=>{const r=fitT(t,w,h,max,lh),y0=y+(h-r.l.length*lh*r.z)/2;return r.l.map((s,i)=>T(x+w/2,y0+(i+.5)*lh*r.z+r.z*.36,s,r.z,f)).join('')};
const cap=(t,x,y,w,h,z)=>{const r=fitT(t,w,h,z,1.25),y0=y+(h-r.l.length*1.25*r.z)/2;return r.l.map((s,i)=>T(x,y0+(i+.5)*1.25*r.z+r.z*.36,s,r.z,'#4A5568','start')).join('')};
const R=(x,y,w,h,r,f,a='')=>`<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" rx="${r}" fill="${f}" ${a}/>`;
const ln=(x,y,w,c='#9AA6B6')=>`<path d="M${F(x)} ${F(y)}h${F(w)}" stroke="${c}" stroke-width=".35"/>`;
const lines=(x,y,w,h,g)=>{const n=Math.max(1,Math.floor(h/g)),s=h/n;return Array.from({length:n},(_,i)=>ln(x,y+s*(i+1),w)).join('')};
/* 흐린 글씨 위에 따라 쓰기 : 글줄마다 밑줄 */
const trace=(t,x,y,w,h,max)=>{const lh=1.78,r=fitT(t,w,h,max,lh),n=Math.max(r.l.length,Math.min(r.l.length*2,Math.floor(h/(r.z*1.6)))),g=Math.min(h/n,r.z*2),y0=y+(h-g*n)/2;return Array.from({length:n},(_,i)=>ln(x,y0+g*(i+1)-g*.06,w,'#C3CCD8')+(r.l[i]?T(x+w/2,y0+g*(i+1)-g*.3,r.l[i],r.z,'#A9B4C3','middle',400):'')).join('')};
const ask=(t,x,y,w,h,max)=>{const q=Math.min(4.1,w*.066),a=h-q*1.5-9.4;return say(t,x,y,w,a,max)+T(x,y+a+q*1.1,'언제 지킬까요?',q,'#4A5568','start')+ln(x,y+h-1,w)};
const word=(p,x,y,w,h,max,g)=>!p||fill()>1?lines(x,y,w,h,g):fill()===1?trace(p.t,x,y,w,h,max):P.k==='glue'||P.k==='ring'?say(p.t,x,y,w,h,max):ask(p.t,x,y,w,h,max);
/* ---- 그림 : 색칠용은 색이 달라지는 곳만 선으로(교실 포스터와 같은 방법) ---- */
let pid=0,jobs=[];const RAW=new Map(),LINE=new Map();
const raw=(k,a)=>{CCART.flat=P.bw?1:0;if(!RAW.has(k))RAW.set(k,CCART.svg(a,{}).replace(/^<svg[^>]*>|<\/svg>$/g,''));return RAW.get(k)};
function pic(p,x,y,w,r=3,clip=''){const h=w*9/16,id='bk'+(++pid),lk=CCART.lookOf(p.id,p.i),k=(P.bw?'f':'')+lk+'|'+p.a;CCART.look=lk;let s=raw(k,p.a);if(P.bw){const l=LINE.get(k);if(!l)jobs.push([k,s]);s=l?`<image href="${l.u}" width="480" height="270"/><g fill="#111">${l.t}</g>`:''}
 return`<clipPath id="${id}">${clip||R(x,y,w,h,r,'#000')}</clipPath><g clip-path="url(#${id})"><svg x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice">${s}</svg></g>${P.bw&&!clip?R(x,y,w,h,r,'none','stroke="#3A4456" stroke-width=".45"'):''}`}
const frame=(x,y,w,h,r=3)=>R(x,y,w,h,r,'#fff',`stroke="${P.bw?'#8290A3':K.m}" stroke-width=".5" stroke-dasharray="2 1.500"`)+T(x+w/2,y+h/2+1.3,'그림을 그려요',Math.min(4.6,w*.055),'#8A96A8','middle',400);
const art=(p,x,y,w,r)=>!p||fill()===3?frame(x,y,w,w*9/16,r):pic(p,x,y,w,r);
const strip=(s,keep)=>{const d=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" width="1440" height="810">${s}</svg>`,'image/svg+xml'),v=d.documentElement;if(keep){$$('rect,circle,ellipse,path,line,polygon,polyline,image',v).forEach(e=>e.remove());$$('text',v).forEach(e=>e.setAttribute('fill','#111'));return v.innerHTML}
 $$('text',v).forEach(e=>e.remove());$$('g[transform="translate(1.3 2)"]',v).forEach(e=>e.remove());return new XMLSerializer().serializeToString(v)};
async function line(s){const W=1440,HH=810,im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(strip(s));await im.decode();const c=document.createElement('canvas');c.width=W;c.height=HH;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,W,HH);x.drawImage(im,0,0,W,HH);const I=x.getImageData(0,0,W,HH),d=I.data,n=W*HH,dk=new Uint8Array(n),out=new Uint8Array(n);
 for(let i=0,p=0;i<n;i++,p+=4)dk[i]=d[p]*.3+d[p+1]*.59+d[p+2]*.11<118?1:0;
 const box=(a,r,and)=>{const f=(src,step,len,num,st2)=>{const o=new Uint8Array(n);for(let k=0;k<num;k++){let s=0;const b=k*st2;for(let i=-r;i<len+r;i++){if(i+r<len)s+=src[b+(i+r)*step];if(i-r-1>=0)s-=src[b+(i-r-1)*step];if(i>=0&&i<len)o[b+i*step]=and?(s>=2*r+1?1:0):(s>0?1:0)}}return o};return f(f(a,1,W,HH,W),W,HH,W,1)};
 const big=box(box(dk,7,1),9,0),E=3;for(let y=0;y<HH-E;y++)for(let X=0;X<W-E;X++){const i=y*W+X,p=i*4;if(dk[i]&&!big[i]){out[i]=1;continue}const q=p+E*4,u=p+E*W*4;let m=0;for(let k=0;k<3;k++)m=Math.max(m,Math.abs(d[p+k]-d[q+k]),Math.abs(d[p+k]-d[u+k]));if(m>22)out[i]=1}
 for(let i=0,p=0;i<n;i++,p+=4){const v=out[i]?34:255;d[p]=d[p+1]=d[p+2]=v;d[p+3]=255}x.putImageData(I,0,0);return{u:c.toDataURL('image/png'),t:strip(s,1)}}
/* ---- 꾸밈 ---- */
const badge=(x,y,r,n)=>`<rect x="${F(x-r)}" y="${F(y-r)}" width="${2*r}" height="${2*r}" rx="${F(r*.42)}" fill="${P.bw?'#fff':K.m}" ${P.bw?'stroke="#1B2436" stroke-width=".5"':''}/>`+T(x,y+r*.42,n,r*1.2,P.bw?'#1B2436':'#fff');
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+F(x+Math.cos(a)*q)+' '+F(y+Math.sin(a)*q)}return`<path d="${d}Z" fill="#fff" stroke="${P.bw?'#3A4456':K.m}" stroke-width=".5" stroke-linejoin="round"/>`};
const hills=(w,h,y,id)=>`<path d="M0 ${y}C${w*.22} ${y-9} ${w*.4} ${y-8} ${w*.56} ${y-1}S${w*.86} ${y+4} ${w} ${y-4}V${h}H0z" fill="${K.s}" ${K.st}/>`;
const nm=(x,y,w,z)=>{const a=w*.66;return T(x,y,`${P.g}학년`,z,K.d,'start')+ln(x+H.tw(`${P.g}학년`,z)+1.5,y+1,Math.max(6,a-H.tw(`${P.g}학년`,z)-z-3),K.m)+T(x+a,y,'반',z,K.d,'end')+T(x,y+z*2.1,'이름',z,K.d,'start')+ln(x+H.tw('이름',z)+2,y+z*2.1+1,w-H.tw('이름',z)-2,K.m)};
const cov=()=>{const u=B.u;return{a:u.h||u.pa[0],id:u.id,i:u.i}};
/* ---- 쪽 : t = c 표지, p 약속, b 뒤표지 ---- */
const PG={
 mini:{c:(w,h)=>R(3.5,3.5,w-7,h-7,5,K.b,K.st)+say(ttl(),8,8,w-16,27,9.6)+pic(cov(),7,38,w-14,4)+nm(10,84,w-20,4.6),
  p:(w,h,p,n)=>badge(9,9.5,4,n)+(p?cap(p.u,16,5,w-21,9,4):T(16,11,'내가 정한 약속',4,'#4A5568','start'))+art(p,5,16.5,w-10,3.5)+word(p,6.5,56,w-13,42,7.6,10.5),
  b:(w,h)=>R(3.5,3.5,w-7,h-7,5,K.b,K.st)+T(w/2,15,'가장 지키고 싶은 약속',4.7,K.d)+R(7,20,w-14,34,3,'#fff',P.bw?K.st:'')+lines(10,21,w-20,29,9.6)+T(w/2,64,'지킨 날마다 별을 색칠해요',4.1,K.d)+[0,1,2,3,4,5,6].map(i=>star(w/2+(i-3)*8.3,72.5,3.8)).join('')+T(8,89,'읽어 준 사람',4.1,K.d,'start')+ln(32,90,w-40,K.m)+CCLOGO.svg(w/2-18.5,94.1,4.8,P.bw)+T(w/2+2.6,97.4,'만든 사람: 초등교사 홍지희',2.5,'#5A6676','middle',400)},
 /* 병풍책 : 길이 모든 쪽을 지나 이어짐 */
 acc:{road:(w,h,i)=>`<path d="M0 ${h-15}C${w*.25} ${h-21} ${w*.75} ${h-21} ${w} ${h-15}V${h}H0z" fill="${K.s}" ${K.st}/><path d="M0 ${h-7}H${w}" stroke="${P.bw?'#fff':'#5A6676'}" stroke-width="7"/>${P.bw?`<path d="M0 ${h-10.5}H${w}M0 ${h-3.5}H${w}" stroke="#3A4456" stroke-width=".45"/>`:''}<path d="M2 ${h-7}H${w}" stroke="${P.bw?'#3A4456':'#fff'}" stroke-width=".9" stroke-dasharray="5 4.857"/>`,
  c:(w,h)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+say(ttl(),5,4,w-10,22,9)+pic(cov(),5,28,w-10,4)+nm(7,69,w-14,3.9),
  p:(w,h,p,n)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+(p?cap(p.u,14,3.5,w-18,9,3.9):T(14,9.4,'내가 정한 약속',3.9,'#4A5568','start'))+badge(8,8,3.8,n)+art(p,4,14.5,w-8,3.5)+R(4,51,w-8,29,3,'#fff',P.bw?K.st:'')+word(p,6.5,51.5,w-13,27.5,7,9.1),
  b:(w,h)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+T(w/2,11,'가장 지키고 싶은 약속',4.6,K.d)+R(4,15.5,w-8,31,3,'#fff',P.bw?K.st:'')+lines(7,17,w-14,26,8.6)+T(w/2,55,'지킨 날마다 별을 색칠해요',4,K.d)+[0,1,2,3,4,5,6].map(i=>star(w/2+(i-3)*8,62.5,3.6)).join('')+T(6,76,'읽어 준 사람',4,K.d,'start')+ln(29.5,77,w-45,K.m)+CCLOGO.svg(w-12.5,70.8,6.4,P.bw)},
 glue:{c:(w,h)=>R(0,0,w,h,0,K.b)+hills(w,h,150)+say(ttl(),14,14,w-28,46,19)+pic(cov(),12,64,w-24,6)+R(20,150,w-40,40,5,'#fff',K.st)+nm(30,164,w-60,8),
  p:(w,h,p,n)=>badge(18,18,6.5,n)+(p?cap(p.u,29,11,w-41,14,6.6):T(29,20.4,'내가 정한 약속',6.6,'#4A5568','start'))+art(p,10,29,w-20,5)+word(p,14,105,w-28,46,13,15)+R(10,157,w-20,43,5,K.b,K.st)+T(17,167,p?'언제 지킬까요?':'왜 정했나요?',6,K.d,'start')+lines(17,169,w-34,26,13),
  b:(w,h)=>R(0,0,w,h,0,K.b)+hills(w,h,166)+T(w/2,30,'가장 지키고 싶은 약속',9,K.d)+R(12,38,w-24,58,5,'#fff',K.st)+lines(20,40,w-40,50,16)+T(w/2,114,'지킨 날마다 별을 색칠해요',7.6,K.d)+[0,1,2,3,4,5,6].map(i=>star(w/2+(i-3)*16.5,128,7.2)).join('')+T(18,154,'읽어 준 사람',7,K.d,'start')+ln(61,155.5,w-79,K.m)+CCLOGO.svg(w/2-25,194.4,6.6,P.bw)+T(w/2+3.6,199,'만든 사람: 초등교사 홍지희',3.4,'#3E4A5C','middle',400)}
};
/* 모양 책 : 방패와 집, 위쪽 구멍 하나로 묶음 */
const SH={shield:{n:'방패',d:'M4 11C20 13 34 9 45 2C56 9 70 13 86 11V72C86 101 66 119 45 128C24 119 4 101 4 72Z',hy:12,ty:19.5,py:30,px:13,wy:68,wh:32,wx:14},house:{n:'집',d:'M45 2L89 39H82V127H8V39H1Z',hy:14,ty:29,py:41,px:13,wy:79.5,wh:43,wx:14}};
const S0=()=>SH[P.shp];
const hull=(w,h)=>{const s=S0();return`<path d="${s.d}" fill="${K.b}" stroke="#6B7686" stroke-width=".45" stroke-linejoin="round"/><circle cx="45" cy="${s.hy}" r="3" fill="#fff" stroke="#6B7686" stroke-width=".45"/>`};
PG.ring={
 c:(w,h)=>{const s=S0(),k=P.shp==='house';return hull()+say(ttl(),k?21:12,k?20:17,k?48:66,k?19:17,8.4)+pic(cov(),s.px,k?42:36,64,4)+(k?nm(16,91,58,5.2):nm(21,83,48,4.7))},
 p:(w,h,p,n)=>{const s=S0(),k=P.shp==='house',a=p?p.u:'내가 정한 약속';return hull()+(k?badge(45,23.5,3.9,n)+say(a,20,28.5,50,10,3.9,'#4A5568'):badge(15.5,22,3.9,n)+cap(a,22,17,57,10,4))+art(p,s.px,s.py,64,3.5)+word(p,s.wx,s.wy,62,s.wh,8.6,10.5)+(k?'':T(45,115,'♥',7,P.bw?'#8290A3':K.m))},
 b:(w,h)=>{const k=P.shp==='house',y=k?0:-14;return hull()+T(45,(k?37:27),'가장 지키고 싶은 약속',k?4.4:4.7,K.d)+R(12,43+y,66,33,3,'#fff',P.bw?K.st:'')+lines(15,44+y,60,28,9.3)+T(45,86+y,'지킨 날마다 별을 색칠해요',4.2,K.d)+[0,1,2,3,4,5,6].map(i=>star(45+(i-3)*(k?8.6:8.2),94.5+y,3.8)).join('')+T(k?14:19,112+y,'읽어 준 사람',4.2,K.d,'start')+ln(k?38:43,113+y,k?29:20,K.m)+CCLOGO.svg(k?69.5:65.5,107+y,6.4,P.bw)}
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
const DO=()=>[P.k==='ring'?'그림과 약속을 읽고 이름을 써요.':'읽고, 언제 지킬지 써요.','색칠하고 글을 따라 써요.','색칠하고 그림에 맞는 약속을 써요.','약속을 정해 그리고 써요.'][fill()];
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
  ['모아서 누르면 책이 돼요.','펼치면 약속 길이 끝까지 이어져요.',bookI(16,22,.95)+zig(78,34,6,0,36,12)],
  ['친구와 바꾸어 읽어요.','약속을 지킨 날에는 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]],
 glue:()=>[[DO(),'종이를 펼친 채로 해요.',grid(25,14,110,72,2,1)+ds('M80 14V86')+pen(116,80)],
  ['종이마다 글이 안쪽으로 오게 반으로 접어요.','표지만 그림이 바깥으로 오게 접어요.',pl('M80 22L132 14V78L80 86Z')+pl('M80 22L36 8V70L80 86Z',SI)+ar('M30 20C14 34 14 54 28 64',29,65,40)],
  ['쪽 번호 차례로 놓고, 빈 뒷면끼리 풀로 붙여요.','두 쪽이 한 장처럼 도톰해져요.',pl('M22 24L66 16V80L22 88Z',SI)+pl('M94 16L138 24V88L94 80Z',SI)+glueS(80,40)+ar('M66 92H74',76,92,0)+ar('M94 92H86',84,92,180)],
  ['표지로 바깥을 감싸 붙여요.','표지를 살짝 넉넉하게 감싸면 잘 펴져요.',pl('M44 18h60v66H44z',SI)+pl('M47 20h58v62H47z')+pl('M40 14h66v74H40z','#CFE3F6','fill-opacity=".85"')+`<path d="M52 32h42M58 42h30" stroke="${ED}" stroke-width="2" stroke-linecap="round"/><circle cx="73" cy="64" r="10" fill="#FFD766" stroke="${ED}" stroke-width=".8"/>`+glueS(122,40)],
  ['무거운 책을 올려 눌러 말려요.','풀이 마르면 넘기며 읽어요.',pl('M34 74h92v8H34z','#CFE3F6')+pl('M30 50h100v22H30z','#C5324A')+pl('M38 28h84v22H38z','#3F9B62')+ar('M80 6V20',80,22,90)],
  ['친구와 바꾸어 읽어요.','약속을 지킨 날에는 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]],
 ring:()=>{const m=(x,y,k)=>shp(x,y,k)+`<rect x="${x+13*k}" y="${y+S0().py*k}" width="${64*k}" height="${36*k}" rx="1" fill="#CFE3F6"/><path d="M${x+20*k} ${y+84*k}h${50*k}M${x+20*k} ${y+94*k}h${50*k}" stroke="#9AA6B6" stroke-width=".7"/>`;return[[DO(),'오리기 전에 해요.',m(12,10,.6)+m(84,10,.6)+pen(128,84)],
  ['바깥 선을 따라 모양대로 오려요.','먼저 네모로 나누어 자르면 오리기 쉬워요.',m(50,6,.68)+scis(48,60,150)],
  ['위쪽 동그라미에 구멍을 뚫어요.','한 장씩 뚫고, 펀치는 선생님과 함께 써요.',m(50,12,.62)+ar('M112 8C100 2 90 4 82 14',81,16,118)+T(116,11,'구멍',6,'#2F6FC8','start')],
  ['표지를 맨 위에 놓고 번호 차례로 모아요.','구멍이 겹치는지 보아요.',m(66,14,.6)+m(58,11,.6)+shp(50,8,.6,'#CFE3F6')+T(77,45,'약속 책',7,ED)],
  ['고리나 끈으로 묶어요.','너무 꽉 묶으면 넘기기 어려워요.',shp(62,16,.6,SI)+shp(50,14,.6,'#CFE3F6')+T(77,52,'약속 책',7,ED)+`<circle cx="77" cy="${14+S0().hy*.6-5}" r="7" fill="none" stroke="#C99A2E" stroke-width="2"/>`],
  ['친구와 바꾸어 읽어요.','약속을 지킨 날에는 뒤표지의 별을 색칠해요.',bookI(14,22,.95)+bookI(100,22,.95,'#F8D9A8')+ar('M66 36C74 30 84 30 92 35',93,36,35)+ar('M94 66C86 72 76 72 68 67',67,66,215)]]}
};
const step=i=>svg(HOW[P.k]()[i][2],160,100);
const howS=()=>{const S=HOW[P.k](),o=K;setK(sub());let s=T(12,20,`${KD[P.k].n} 만드는 방법`,9.5,'#17305C','start')+T(12,29,MATS(),4.8,'#4A5568','start',400);S.forEach((a,i)=>{const x=10+(i%2)*97,y=36+(i>>1)*84.5;s+=R(x,y,93,81,4,'#F3F7FC')+`<svg x="${x+8}" y="${y+4}" width="77" height="48" viewBox="0 0 160 100">${a[2]}</svg><rect x="${x+4}" y="${y+4}" width="8.500" height="8.500" rx="2.600" fill="#17305C"/>`+T(x+8.25,y+10.4,i+1,6,'#fff')+say(a[0],x+5,y+53,83,15,5.4,'#1B2436',1.36)+say(a[1],x+5,y+68.5,83,10.5,4.1,'#4A5568',1.3)});
 s+=CCLOGO.svg(193.4,287.5,6.6)+T(192,292,'만든 사람: 초등교사 홍지희',3,'#5A6676','end',400);return['p',s]};
const MATS=()=>'준비물: '+{mini:'가위, 색연필, 연필',acc:'가위, 풀, 색연필, 연필',glue:'풀, 색연필, 연필',ring:'가위, 펀치, 고리나 끈, 색연필, 연필'}[P.k];
/* ---- 약속 고르기 ---- */
const key=u=>u.id+'/'+u.i,les=()=>(cur?cur.l:D.flatMap(s=>s.l)).filter(u=>!cur||!P.off[key(u)]);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const item=(u,k)=>({t:u.pl[k],a:u.pa[k],u:u.t,id:u.id,i:u.i,o:D.findIndex(s=>s.id===u.id)*100+u.i});
/* 차시마다 하나씩, 모자라면 한 번 더. 그래도 모자라면 '내가 정한 약속' 쪽 */
function deal(rand){const n=cnt(),L=les(),V=cur&&!rand?L:mix(L),o=[],t=new Set(),a=new Set();for(let r=0;r<3&&o.length<n;r++)for(const u of V){if(o.length>=n)break;const ks=(rand?mix([0,1,2]):[0,1,2]).filter(k=>u.pl[k]&&!t.has(u.pl[k])&&!a.has(u.pa[k])&&!o.some(p=>r<1&&p.id===u.id&&p.i===u.i));if(!ks.length)continue;t.add(u.pl[ks[0]]);a.add(u.pa[ks[0]]);o.push(item(u,ks[0]))}
 o.sort((x,y)=>x.o-y.o);while(o.length<n)o.push(null);B=o;B.u=L[0]}
/* ---- 화면 ---- */
$('#sky').innerHTML='<svg viewBox="0 0 1600 340" preserveAspectRatio="none"><path d="M0 170C260 60 520 70 800 150s560 90 800-10v200H0z" fill="#C2E3A6"/><path d="M0 250c300-90 620-60 900-10s480 40 700-30v130H0z" fill="#93CC86"/></svg>';
const lst=()=>`<button type="button" data-u="" class="${cur?'':'on'}" ${cur?'':'aria-current="true"'}>여러 주제 섞기</button>`+D.map(s=>{const on=s===cur;return`<button type="button" data-u="${s.id}" class="${on?'on':''}" ${on?'aria-current="true"':''}>${esc(s.sub)}</button>${on?`<div class="sub"><p>배운 차시만 고를 수 있어요.</p>${s.l.map(u=>`<label><input type="checkbox" data-l="${u.i}" ${P.off[key(u)]?'':'checked'}><span>${esc(u.t)}</span></label>`).join('')}</div>`:''}`}).join('');
const sel=(d,l,a,v)=>`<label>${l} <select data-${d}>${a.map(([x,t])=>`<option value="${x}" ${x===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
const ed=()=>`${sel('f','활동',FL.map((t,i)=>[i,t]),fill())}${KD[P.k].c.length>1?sel('n','약속',KD[P.k].c.map(n=>[n,n+'가지']),cnt()):''}${P.k==='ring'?sel('sh','모양',Object.entries(SH).map(([k,s])=>[k,s.n]),P.shp):''}<label class="fl">책 이름 <input type="text" data-tt maxlength="24" value="${esc(ttl())}"></label><button type="button" data-re>약속 다시 고르기</button>`;
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar">${CCLOGO.tag('lt')}<h1>약속 책 만들기</h1><p>배운 약속으로 아이마다 작은 책을 만들어요.</p><a href="index.html">창체 자료실</a></header>
<section class="side" aria-label="주제 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="ls">${lst()}</div></section>
<section class="main"><div class="set"><div class="kd" role="group" aria-label="책 종류">${Object.entries(KD).map(([k,v])=>`<button type="button" data-k="${k}" title="${v.d}" aria-pressed="${k===P.k}">${v.n}</button>`).join('')}</div><div class="op"><button type="button" data-bw aria-pressed="${!!P.bw}">색칠용</button><button type="button" data-tv>만드는 방법</button><button type="button" class="go" data-pr>인쇄하기</button></div></div><div class="ed">${ed()}</div><div class="vw"></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c){const y=c.offsetTop-$('.ls').offsetTop;if(y>$('.ls').clientHeight-260)$('.ls').scrollTop=y-60}}
/* 색칠용은 선 그림을 먼저 만들고 다시 그림 */
async function ready(f){setK(sub());jobs=[];let r=f();if(jobs.length){const J=jobs;for(const[k,s]of J)if(!LINE.has(k))LINE.set(k,await line(s));setK(sub());jobs=[];r=f()}return r}
async function draw(){const n=++seq,v=$('.vw');if(!v)return;try{const[G,S]=await ready(()=>[pages().map(inner),sheets()]);if(n!==seq)return;const{w,h}=KD[P.k],y=v.scrollTop;
 v.innerHTML=`<h2>이런 책이 돼요 <span>약속 쪽을 누르면 다른 약속으로 바꿀 수 있어요.</span></h2><div class="bk${P.k==='ring'?' sp':''}" style="--pw:${P.k==='glue'?210:165}px">${G.map((s,i)=>{const p=i>0&&i<G.length-1,b=svg(s,w,h,`role="img" aria-label="${p?`${i}쪽 ${esc(B[i-1]?B[i-1].t:'내가 정한 약속')}`:i?'뒤표지':'표지'}"`);return p?`<button type="button" data-p="${i-1}">${b}</button>`:`<div>${b}</div>`}).join('')}</div><h2>인쇄할 종이 <span>아이마다 A4 ${S.length}장, ${KD[P.k].d}.</span></h2><div class="ps" style="--sw:${P.k==='ring'?320:430}px">${S.map(o=>svg(o[1],...wh(o))).join('')}</div>`;v.scrollTop=y}catch(x){if(n===seq)v.innerHTML='<p>책을 그리지 못했어요. 다른 주제를 골라 주세요.</p>';console.error(x)}}
/* 인쇄 : 종이 + 만드는 방법 한 장 */
const paper=()=>[...sheets(),howS()].map(o=>`<article class="pg ${o[0]}">${svg(o[1],...wh(o))}</article>`).join('');
function sheet(){setK(sub());$('#sheet').innerHTML=paper()}
addEventListener('beforeprint',()=>{if(D)sheet()});
/* ---- 만드는 방법 화면 ---- */
let si=0;function tv(){const E=$('#tv'),S=HOW[P.k]();E.hidden=false;E.innerHTML=`<nav><b>${CCLOGO.tag('n')}${KD[P.k].n} 만드는 방법</b><span>${MATS()}</span><button type="button" data-out>닫기</button></nav><div class="sc">${step(si)}<p>${esc(S[si][0])}<small>${esc(S[si][1])}</small></p></div><div class="fo"><button type="button" class="bk2" data-s="-1" ${si?'':'disabled'}>앞으로</button><ol>${S.map((_,i)=>`<li class="${i===si?'on':''}" ${i===si?'aria-current="step"':''}>${i+1}</li>`).join('')}</ol><button type="button" class="go" data-s="1">${si===S.length-1?'마치기':'이어서'}</button></div>`;$('#tv .go').focus({preventScroll:true})}
const out=()=>{$('#tv').hidden=true;$('#tv').innerHTML='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});re('[data-tv]')};
const go=d=>{const n=HOW[P.k]().length;if(si+d>=n)return out();si=Math.max(0,si+d);tv()};
/* ---- 약속 바꾸는 창 ---- */
let at=-1;function choose(i){at=i;const e=document.createElement('div');e.className='ov';const use=new Set(B.filter((p,j)=>p&&j!==i).map(p=>p.t));e.innerHTML=`<section class="cb" role="dialog" aria-modal="true" aria-label="약속 고르기"><header><h2>${i+1}번 약속 고르기</h2><button type="button" data-cx>닫기</button></header><div><ul><li><button type="button" data-ch="x" ${B[i]?'':'aria-current="true"'}>내가 정한 약속(그리고 쓰는 쪽)</button></li></ul>${les().map(u=>{const l=u.pl.map((t,k)=>use.has(t)?'':`<li><button type="button" data-ch="${key(u)}/${k}" ${B[i]&&B[i].t===t?'aria-current="true"':''}>${esc(t)}</button></li>`).join('');return l?`<h3>${esc(u.t)}</h3><ul>${l}</ul>`:''}).join('')}</div></section>`;document.body.append(e);($('[aria-current]',e)||$('button',e)).focus();const c=$('[aria-current]',e);if(c)c.scrollIntoView({block:'center'})}
const shut=()=>{const e=$('.ov');if(e){e.remove();re(`[data-p="${at}"]`)}};
const re=q=>{const e=$(q);e&&e.focus({preventScroll:true})};
addEventListener('keydown',x=>{if($('.ov')){if(x.key==='Escape')shut();return}if($('#tv').hidden)return;if(x.key==='Escape')out();else if(x.key==='ArrowRight')go(1);else if(x.key==='ArrowLeft')go(-1)});
const addr=()=>history.replaceState(null,'',cur?'#'+cur.id:location.pathname+location.search);
document.addEventListener('click',x=>{if(x.target.classList&&x.target.classList.contains('ov'))return shut();const b=x.target.closest('button');if(!b||b.disabled||!D)return;const d=b.dataset;
 if(d.g){P.g=+d.g;P.id='';P.ttl='';save();load().then(()=>re(`[data-g="${d.g}"]`))}
 else if(d.u!==undefined){const y=$('.ls').scrollTop;cur=D.find(s=>s.id===d.u)||null;P.id=d.u;P.ttl='';save();addr();deal();$('.ls').innerHTML=lst();$('.ls').scrollTop=y;$('.ed').innerHTML=ed();$('.vw').scrollTop=0;draw();re(`[data-u="${d.u}"]`)}
 else if(d.k){P.k=d.k;save();$$('[data-k]').forEach(e=>e.setAttribute('aria-pressed',e===b));$('.ed').innerHTML=ed();const o=B;if(o.length!==cnt())deal();$('.vw').scrollTop=0;draw()}
 else if(d.bw!==undefined){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);draw()}
 else if(d.re!==undefined){deal(1);draw()}
 else if(d.pr!==undefined)ready(sheets).then(()=>document.fonts.ready).then(()=>print())
 else if(d.tv!==undefined){si=0;tv();document.documentElement.requestFullscreen&&innerWidth>860&&document.documentElement.requestFullscreen().catch(()=>{})}
 else if(d.s)go(+d.s);else if(d.out!==undefined)out();else if(d.p!==undefined)choose(+d.p);else if(d.cx!==undefined)shut();
 else if(d.ch){if(d.ch==='x')B[at]=null;else{const m=/^(.*)\/(\d+)\/(\d+)$/.exec(d.ch),u=les().find(u=>u.id===m[1]&&u.i===+m[2]);B[at]=item(u,+m[3])}const i=at;shut();draw().then(()=>re(`[data-p="${i}"]`))}});
document.addEventListener('change',x=>{const e=x.target,d=e.dataset;if(d.l){const u=cur.l.find(u=>u.i===+d.l),k=key(u);if(!e.checked&&les().length===1){e.checked=true;toast('차시를 하나는 골라야 해요');return}e.checked?delete P.off[k]:P.off[k]=1;save();deal();draw();const n=B.filter(p=>!p).length;if(n)toast(`약속이 모자라 ${n}쪽은 아이가 정하는 쪽이 돼요`)}
 else if(d.f!==undefined){P.fill=+e.value;save();draw()}else if(d.n!==undefined){P.n[P.k]=+e.value;save();deal();draw()}else if(d.sh!==undefined){P.shp=e.value;save();draw()}});
let it;document.addEventListener('input',x=>{if(x.target.dataset.tt===undefined)return;P.ttl=x.target.value;clearTimeout(it);it=setTimeout(draw,350)});
const hs=()=>/^#(g(\d)[^/]*)(?:\/(\d+))?/.exec(location.hash);
const NO=new Set({NO});
async function load(h){if(h)P.g=+h[2];if(!D)$('#app').innerHTML='<p class="wait">약속을 가져오고 있어요</p>';let a;try{const r=await fetch(`poster/${P.g}.json`);if(!r.ok)throw 0;a=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>자료를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 D=[];for(const u of a){if(NO.has(u.id+'/'+u.i))continue;let s=D.find(s=>s.id===u.id);if(!s)D.push(s={id:u.id,sub:u.sub,l:[]});s.l.push(u)}
 const id=h?h[1]:P.id;cur=D.find(s=>s.id===id)||(!h&&id===''&&P.v?null:D[0]);P.v=1;P.id=cur?cur.id:'';save();if(cur&&cur.l.every(u=>P.off[key(u)]))cur.l.forEach(u=>delete P.off[key(u)]);addr();deal();shell();if(h&&!cur)toast('이 주제는 약속 책이 없어요')}
addEventListener('hashchange',()=>{const h=hs();if(h&&(!cur||cur.id!==h[1])){P.ttl='';load(h)}});
window.BKTEST={P,KD,SH,get D(){return D},get B(){return B},set B(v){const u=B.u;B=v;B.u=u},set(id,k,o={}){cur=D.find(s=>s.id===id)||null;P.k=k;P.ttl='';Object.assign(P,o);deal()},ready,pages,inner,svg,sheets,wh,paper,item,HOW,step,draw};
load(hs());
})();
