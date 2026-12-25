/* 교과 책 만들기 — 배운 낱말로 만드는 작은 책 네 가지와 반 전체가 한 쪽씩 맡는 우리 반 책(cls). 창체 자료실 약속 책(_build/changche/book/book.js)과 같은 틀(쪽마다 mm 단위 SVG 한 장, sheets()가 접는 자리에 놓음).
   글과 그림은 data/*.txt → <학년>.json(build.py) */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=CCART.h,F=v=>Math.round(v*100)/100,KEY='hj-subjbook';
const P={g:3,s:'',id:'',off:{},k:'mini',n:{},fill:null,bw:1,shp:'bag',how:1,ttl:''};try{const v=localStorage.getItem(KEY);Object.assign(P,JSON.parse(v||'{}'));const a=+localStorage.getItem('hj-grade');if(!v&&a>=1&&a<=6)P.g=a}catch(e){}P.ttl='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let D=null,cur=null,B=[],seq=0,tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800)};
/* 과목마다 [이름, 1학기 색, 2학기 색] — 색은 [짙은, 가운데, 옅은, 바탕] */
const SJ={tong:['통합',['#6B3550','#A94A75','#F8CBCF','#FEF1F2'],['#432668','#8049BE','#D8C0F4','#F4ECFD']],soc:['사회',['#123A5E','#2C6FA9','#B9DAF3','#E6F1FA'],['#0F3F4C','#0C7384','#A9DDE0','#E3F6F8']],sci:['과학',['#17503E','#23795A','#AEE3CB','#E8F8F2'],['#33502B','#4B7C30','#C4E2A4','#EEF7E6']],math:['수학',['#5A3A22','#B4531F','#FBD091','#FFF1DC'],['#6B1D17','#BF372B','#F8BFA9','#FEEDE7']],ko:['국어',['#4A3B12','#8A6A12','#F1DD9B','#FDF7E3'],['#2B3566','#4F5FB0','#C9D0F3','#EEF1FC']],en:['영어',['#4B2A63','#87489F','#E4C9F1','#F8F0FC'],['#12474A','#0F7672','#A6E0DA','#E5F7F5']]};const en=()=>cur.s==='en';
let K;const setK=()=>{const c=SJ[cur.s][(cur.q||cur.no)%2?1:2];K=P.bw?{d:'#1B2436',m:'#1B2436',s:'#fff',b:'#fff',st:'stroke="#3A4456" stroke-width=".45"'}:{d:c[0],m:c[1],s:c[2],b:c[3],st:''}};
const ttl=()=>P.ttl.trim()||(term1()?`우리 반 ${SJ[cur.s][0]} 책`:cls()?'우리 반 ':'')+(term1()?'':cur.u.replace(/\(\d\)$/,'')+' 책');
/* 우리 반 책은 같은 낱말을 두 번째 맡을 때 다른 활동 — 쪽을 그리는 동안만 cf */
let cf=null;const fill=()=>cf!==null?cf:P.fill===null?(P.g<3?2:5):P.fill,withF=(p,f)=>{cf=p&&p.f!==undefined?p.f:null;try{return f()}finally{cf=null}};
const cls=()=>P.k==='cls',term1=()=>cls()&&P.rg!=='unit',units=()=>term1()?D.filter(u=>u.s===cur.s&&u.q===cur.q):[cur];
/* ---- 네 가지 책 : 한 쪽 크기, 약속 수 ---- */
const KD={mini:{n:'한 장 책',w:74.25,h:105,c:[6],d:'A4 한 장을 접어요'},acc:{n:'병풍책',w:69,h:98,c:[6,10],d:'이어 붙여 길게 펼쳐요'},glue:{n:'도톰한 책',w:148.5,h:210,c:[4,6,8],d:'반 접은 종이를 붙여요'},ring:{n:'모양 책',w:90,h:130,c:[6,10],d:'오려서 고리로 묶어요'},cls:{n:'우리 반 책',w:148.5,h:210,c:Array.from({length:35},(_,i)=>i+6),df:24,d:'한 장씩 맡아 묶어요'}};
const FL=['읽고 생각 쓰기','빈칸에 낱말 쓰기','따라 쓰기','그림 보고 글 쓰기','그림도 글도 내가'],FN=i=>i===5?SJ[cur.s][0]+' 활동':FL[i];
const cnt=()=>{const k=KD[P.k],n=P.n[P.k];return k.c.includes(n)?n:k.df||k.c[0]};
/* ---- 글 ---- */
const nb=t=>String(t).replace(/\bI (?=[a-z])/g,'I\u00a0').replace(/ ([÷×]) /g,'\u00a0$1\u00a0').replace(/(^| )(꼭|안|못|잘|더|또|한|두|세|내) (?=[가-힣])/g,'$1$2\u00a0').replace(/ (?=(?:줘|줄|준|주세요|봐|볼|보는|돼|수 |적 없|때|것|안에|뒤에|번 )(?![가-힣]*[을를] ))/g,'\u00a0');
const wrap=(t,w,z)=>{const o=[''];for(const x of nb(t).split(' ')){const k=o.length-1,n=o[k]?o[k]+' '+x:x;if(o[k]&&tw(n,z)>w)o.push(x);else o[k]=n}return o};
const T=(x,y,t,z,f,a='middle',b=700,e='')=>`<text x="${F(x)}" y="${F(y)}" font-size="${F(z)}" font-weight="${b}" fill="${f}" text-anchor="${a}" ${e}>${esc(t).replace(/\uE001+/g,m=>`<tspan font-size="${F(z*BX)}" font-weight="400" font-family="'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR',sans-serif" fill="#5B6E88">${'□'.repeat(m.length)}</tspan>`)}</text>`;
/* 빈칸 : 낱말을 글자마다 네모 한 칸(\uE001)으로. 한 글자 낱말은 처음 나온 곳만, 숫자는 다른 수의 일부가 아닐 때만 */
const BX=1.45,tw=(t,z)=>{const q=String(t),n=(q.match(/\uE001/g)||[]).length;return H.tw(q.replace(/\uE001/g,''),z)+n*z*BX},CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const box=w=>w.replace(/[^ ]/g,'\uE001'),rx=w=>new RegExp((/^[A-Za-z]/.test(w)?'(?<![A-Za-z])':/^[\d.]/.test(w)?'(?<![\\d.])':w.length<2?'(?<![가-힣])':'')+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(/\d$/.test(w)?'(?![\\d.]\\d|\\d)':''),/^[A-Za-z]/.test(w)?'gi':'g');
const blank=p=>{const o=p.t.replace(rx(p.w),box);return o===p.t?p.t.replace(p.w,box):o},qu=p=>fill()===1?p.u.replace(rx(p.w),/^[A-Za-z]/.test(p.w)?'_____':box):p.u;
const hint=w=>/^[A-Za-z]/.test(w)?w.replace(/(\S)(\S*)/g,(m,a,b)=>a+'_'.repeat(Math.min(5,b.length))):[...w].map(c=>{const k=c.charCodeAt(0)-44032;return k>=0&&k<11172?CH[Math.floor(k/588)]:c===' '?' ':'□'}).join('');
const head=p=>!p?'내가 더 찾은 것':fill()===1?hint(p.w):p.w;
/* 줄 길이를 고르게(even) — 상자에 들어가는 가장 큰 글자. 마지막 줄에 짧은 낱말만 남으면 조금 더 줄여 봄 */
const even=(t,w,r)=>{for(let q=w*.94;q>w*.45&&r.l.length>1;q-=w*.04){const l=wrap(t,q,r.z);if(l.length!==r.l.length||l.some(x=>tw(x,r.z)>q))break;r={z:r.z,l}}return r};
function fitT(t,w,h,max,lh){return even(t,w,fit0(t,w,h,max,lh))}
function fit0(t,w,h,max,lh){let best=null;for(let z=max;z>2.4;z-=.2){const l=wrap(t,w,z);if(l.some(x=>tw(x,z)>w)||l.length*lh*z>h)continue;const r={z,l};if(!best)best=r;if(l.length<2||l[l.length-1].length>2)return r;if(best.z-z>1)break}return best||{z:2.4,l:wrap(t,w,2.4)}}
const INK='#222B3D';
const say=(t,x,y,w,h,max,f=K.d,lh=1.42,key='',an='')=>{const r=fitT(t,w,h,max,lh),y0=y+(h-r.l.length*lh*r.z)/2;let L=r.l.map(esc);if(key){const j=r.l.join(' ').replace(/\u00a0/g,' '),on=new Set();for(const m of j.matchAll(rx(key)))for(let k=0;k<key.length;k++)on.add(m.index+k);let at=0;L=r.l.map(q=>{let o='',st=0;[...q].forEach((c,k)=>{const h=on.has(at+k)?1:0;if(h!==st){o+=h?`<tspan fill="${K.m}" ${P.bw?'text-decoration="underline"':''}>`:'</tspan>';st=h}o+=esc(c)});at+=q.length+1;return o+(st?'</tspan>':'')})}
 return r.l.map((q,i)=>{const e=T(an?x:x+w/2,y0+(i+.5)*lh*r.z+r.z*.36,q,r.z,f,an||'middle');return key?e.replace(/>[\s\S]*(?=<\/text>$)/,()=>'>'+L[i]):e}).join('')};
const cap=(t,x,y,w,h,z,c='#4A5568')=>{const r=fitT(t,w,h,z,1.25),y0=y+(h-r.l.length*1.25*r.z)/2;return r.l.map((s,i)=>T(x,y0+(i+.5)*1.25*r.z+r.z*.36,s,r.z,c,'start')).join('')};
const R=(x,y,w,h,r,f,a='')=>`<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" rx="${r}" fill="${f}" ${a}/>`;
const ln=(x,y,w,c='#9AA6B6')=>`<path d="M${F(x)} ${F(y)}h${F(w)}" stroke="${c}" stroke-width=".35"/>`;
/* 영어는 밑줄 대신 네 줄. y는 맨 아랫줄, g는 줄 사이. 셋째 줄(글자가 앉는 줄)만 진하게 */
const four=(x,y,w,g)=>[3,2,1,0].map(i=>`<path d="M${F(x)} ${F(y-i*g)}h${F(w)}" stroke="${i===1?(P.bw?'#5B6E88':K.m):'#AEB8C6'}" stroke-width="${i===1?.4:.25}" ${i===2?'stroke-dasharray="1.200 1"':''}/>`).join(''),wl=(x,y,w,room,c)=>en()?four(x,y,w,Math.min(3.400,room*.25)):ln(x,y,w,c);
const lines=(x,y,w,h,g)=>{if(en()){const n=Math.max(1,Math.floor(h/(g*1.08))),s=h/n;return Array.from({length:n},(_,i)=>wl(x,y+s*(i+1),w,s)).join('')}const n=Math.max(1,Math.floor(h/g)),s=h/n;return Array.from({length:n},(_,i)=>ln(x,y+s*(i+1),w)).join('')};
/* 흐린 글씨 위에 따라 쓰기 : 글줄마다 밑줄 */
const trace=(t,x,y,w,h,max)=>{const lh=1.78,r=fitT(t,w,h,max,lh),n=Math.max(r.l.length,Math.min(r.l.length*2,Math.floor(h/(r.z*1.6)))),g=Math.min(h/n,r.z*2),y0=y+(h-g*n)/2;return Array.from({length:n},(_,i)=>(en()?four(x,y0+g*(i+1)-g*.3+r.z*.36,w,r.z*.36):ln(x,y0+g*(i+1)-g*.06,w,'#C3CCD8'))+(r.l[i]?T(x+w/2,y0+g*(i+1)-g*.3,r.l[i],r.z,'#A9B4C3','middle',400):'')).join('')};
/* 물음 칸 : 과목마다 다른 쪽지 모양 — 과학 관찰 카드, 사회 여행 수첩 표, 수학 모눈, 통합 말풍선 */
const note=(x,y,w,h)=>{const c=P.bw?'#3A4456':K.m,f=P.bw?'#fff':K.b,a=`fill="${f}" stroke="${c}" stroke-width=".45" stroke-linejoin="round"`;
 if(cur.s==='sci')return R(x,y,w,h,2,f,`stroke="${c}" stroke-width=".45"`)+`<path d="M${F(x+w-2)} ${F(y)}v5.500l-1.600-1.300-1.600 1.300v-5.500z" fill="${P.bw?'#fff':K.m}" stroke="${c}" stroke-width=".4"/>`;
 if(cur.s==='soc'){const n=2.2;return`<path d="M${F(x)} ${F(y)}h${F(w)}v${F(h/2-n)}a${n} ${n} 0 0 0 0 ${2*n}v${F(h/2-n)}h${F(-w)}v${F(n-h/2)}a${n} ${n} 0 0 0 0 ${-2*n}z" ${a}/>`}
 if(cur.s==='math'){let g='';for(let i=x+4;i<x+w-1;i+=4)g+=`M${F(i)} ${F(y)}v${F(h)}`;for(let i=y+4;i<y+h-1;i+=4)g+=`M${F(x)} ${F(i)}h${F(w)}`;return`<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" fill="#fff"/><path d="${g}" stroke="${P.bw?'#D5DBE4':K.s}" stroke-width=".22" ${P.bw?'':'opacity=".75"'}/><rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" fill="none" stroke="${c}" stroke-width=".55"/>`}
 if(cur.s==='ko')return`<path d="M${F(x)} ${F(y)}h${F(w-6)}l6 6v${F(h-6)}h${F(-w)}z" ${a}/><path d="M${F(x+w-6)} ${F(y)}v6h6z" fill="${P.bw?'#fff':K.s}" stroke="${c}" stroke-width=".45" stroke-linejoin="round"/>`;
 if(en())return R(x,y,w,h,2,f,`stroke="${c}" stroke-width=".45"`)+air(x+3,y+h-1.500,w-6,.7);
 return`<path d="M${F(x+5)} ${F(y)}h${F(w*.12)}l3-3.200 2 3.200H${F(x+w-5)}a5 5 0 0 1 5 5v${F(h-10)}a5 5 0 0 1-5 5H${F(x+5)}a5 5 0 0 1-5-5v${F(10-h)}a5 5 0 0 1 5-5z" ${a}/>`};
/* 항공 우편 무늬 */
const air=(x,y,w,t)=>{let a='',b='';const n=Math.round(w/(t*3.2)),q=w/n;for(let i=0;i<n;i++){const d=`M${F(x+i*q+t*.5)} ${F(y)}h${F(q*.55)}l${F(-t*.5)} ${F(t)}h${F(-q*.55)}z`;i%2?b+=d:a+=d}return`<path d="${a}" fill="${P.bw?'#3A4456':K.m}"/><path d="${b}" fill="${P.bw?'#C3CCD8':K.s}"/>`};
const think=(u,x,y,w,h,z,n=1)=>{const p=z*.85,q=Math.min(z,z*(w-p*2-(cur.s==='sci'?2.500:cur.s==='ko'?4:0))/tw(u,z)),a=y+z*1.75,g=(h-(a-y)-z*.75)/n;return note(x,y,w,h)+(cur.s==='math'?R(x+.4,y+.4,w-.8,z*2,0,P.bw?'#fff':K.b):'')+T(x+p,y+z*1.42,u,q,P.bw?INK:K.d,'start')+Array.from({length:n},(_,i)=>wl(x+p,a+g*(i+1),w-p*2,g*1.05,'#8290A3')).join('')};
/* 문장(위)과 물음 칸(아래) */
const word=(p,x,y,w,h,max,g)=>{const f=fill();if(!p||f>2)return lines(x+1,y,w-2,h-1,g);if(f===2)return trace(p.t,x+1,y,w-2,h,max);const t=f?blank(p):p.t,lh=f?1.6:1.42,k=f?'':p.w;if(P.k==='glue'||cls())return say(t,x,y,w,h,max,INK,lh,k);const q=P.k==='acc'?14.5:17;return say(t,x+1,y,w-2,h-q-1.2,max,INK,lh,k)+think(qu(p),x,y+h-q,w,q,P.k==='acc'?3.9:4.3)};
/* ---- 그림 : 색칠용은 색이 달라지는 곳만 선으로(교실 포스터와 같은 방법) ---- */
let pid=0,jobs=[];const RAW=new Map(),LINE=new Map();
/* 빈칸 활동에서는 그림 속 글자에 답이 있으면 네모로 가림 */
const hide=(s,w)=>/[가-힣]|[A-Za-z]{3}/.test(w)?s.replace(/(<text[^>]*>)([^<]*)(?=<\/text>)/g,(m,a,t)=>a+(w.length>1?t.split(w).join('□'.repeat(w.replace(/ /g,'').length)):t.trim()===w?'□':t)):s;
const raw=(k,a,w)=>{if(!RAW.has(k)){const s=CCART.svg(a.replace(/^classroom(?=;.*\bboard:)/,'classroomb'),{}).replace(/^<svg[^>]*>|<\/svg>$/g,'');RAW.set(k,w?hide(s,w):s)}return RAW.get(k)};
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
const badge=(x,y,r,n)=>{const f=P.bw?'#fff':K.m,a=`fill="${f}" stroke="${P.bw?'#1B2436':K.m}" stroke-width=".5" stroke-linejoin="round" stroke-linecap="round"`,t=T(x,y+r*.4,n,r*(n>9?1:1.15),P.bw?'#1B2436':'#fff');
 return(cur.s==='sci'?`<path d="M${F(x-r*.7)} ${F(y+r*.7)}l${F(-r*.55)} ${F(r*.6)}" stroke="${P.bw?'#1B2436':K.d}" stroke-width="${F(r*.42)}" stroke-linecap="round"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(r)}" ${a}/>`:cur.s==='soc'?`<path d="M${F(x)} ${F(y+r*1.5)}C${F(x-r*.5)} ${F(y+r)} ${F(x-r)} ${F(y+r*.6)} ${F(x-r)} ${F(y)}a${F(r)} ${F(r)} 0 0 1 ${F(2*r)} 0c0 ${F(r*.6)}${F(-r*.5)} ${F(r)}${F(-r)} ${F(r*1.5)}z" ${a}/>`:cur.s==='math'?`<rect x="${F(x-r*.95)}" y="${F(y-r*.95)}" width="${F(r*1.9)}" height="${F(r*1.9)}" ${a}/>`:cur.s==='ko'?`<path d="M${F(x-r*.85)} ${F(y-r)}h${F(r*1.7)}v${F(r*2.5)}l${F(-r*.85)} ${F(-r*.6)}l${F(-r*.85)} ${F(r*.6)}z" ${a}/>`:en()?`<path d="M${F(x-r*.5)} ${F(y-r)}h${F(r)}a${F(r*.5)} ${F(r*.5)} 0 0 1 ${F(r*.5)} ${F(r*.5)}v${F(r*.9)}a${F(r*.5)} ${F(r*.5)} 0 0 1 ${F(-r*.5)} ${F(r*.5)}h${F(-r*.6)}l${F(-r*.7)} ${F(r*.6)}v${F(-r*.7)}a${F(r*.5)} ${F(r*.5)} 0 0 1 ${F(-r*.2)} ${F(-r*.4)}v${F(-r*.9)}a${F(r*.5)} ${F(r*.5)} 0 0 1 ${F(r*.5)} ${F(-r*.5)}z" ${a}/>`:`<path d="${Array.from({length:8},(_,i)=>{const b=i*Math.PI/4,c=b+Math.PI/4,R1=r*.92;return(i?'':`M${F(x+Math.cos(b)*R1)} ${F(y+Math.sin(b)*R1)}`)+`A${F(r*.42)} ${F(r*.42)} 0 0 1 ${F(x+Math.cos(c)*R1)} ${F(y+Math.sin(c)*R1)}`}).join('')}Z" ${a}/>`)+t};
/* 낱말 줄 밑의 선 : 과학 눈금, 사회 길, 수학 곧은 두 줄, 통합 물결 */
const rule=(x,y,w,u=1)=>{const c=P.bw?'#8290A3':K.m,L=(d,sw,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${F(sw*u)}" stroke-linecap="round" ${e}/>`;
 if(cur.s==='sci'){let d=`M${F(x)} ${F(y)}h${F(w)}`;for(let i=0;i*2.4*u<=w;i++)d+=`M${F(x+i*2.4*u)} ${F(y)}v${F((i%5?-.9:-1.8)*u)}`;return L(d,.3)}
 if(cur.s==='soc')return L(`M${F(x)} ${F(y)}h${F(w-2*u)}`,.7,`stroke-dasharray="${F(2.2*u)} ${F(1.7*u)}"`)+`<circle cx="${F(x+w)}" cy="${F(y)}" r="${F(u)}" fill="${c}"/>`;
 if(cur.s==='math')return L(`M${F(x)} ${F(y-.9*u)}h${F(w)}`,.7)+L(`M${F(x)} ${F(y+.3*u)}h${F(w)}`,.25);
 if(cur.s==='ko')return L(`M${F(x)} ${F(y)}h${F(w-5*u)}`,.45)+`<path d="M${F(x+w)} ${F(y)}l${F(-2.200*u)} ${F(-1.100*u)}h${F(-4.800*u)}v${F(2.200*u)}h${F(4.800*u)}z" fill="${P.bw?'#fff':K.s}" stroke="${c}" stroke-width="${F(.35*u)}" stroke-linejoin="round"/><path d="M${F(x+w)} ${F(y)}l${F(-1*u)} ${F(-.5*u)}v${F(u)}z" fill="${c}"/>`;
 if(en())return air(x,y-.6*u,w,1.100*u);
 let d=`M${F(x)} ${F(y)}`;const n=Math.round(w/(4*u)),k=w/n;for(let i=0;i<n;i++)d+=`q${F(k/4)} ${F(-1.5*u)} ${F(k/2)} 0t${F(k/2)} 0`;return L(d,.45)};
const rad=()=>({sci:3,soc:1.2,math:0,tong:7,ko:1,en:2.5})[cur.s];
/* 낱말 줄 : 번호 + 큰 낱말 + 선 */
const gls=p=>p&&p.gl||'';
const top=(p,n,x,y,w,u=1)=>{const g=gls(p),gz=Math.max(3.500,3.700*u),gw=g?Math.min(w*.42,tw(g,gz)*1.04):0,G=g?fitT(g,gw,9*u,gz,1.2):null;return badge(x+4*u,y+4.200*u,4*u,n)+cap(head(p),x+(cur.s==='tong'?11:10.500)*u,y-.8*u,w-11*u-(gw?gw+1.500*u:0),10*u,6.600*u,P.bw?INK:K.d)+(G?G.l.map((t,i)=>T(x+w-.5*u,y+(G.l.length>1?3.600*u+i*G.z*1.2:6.600*u),t,G.z,'#4A5568','end',400)).join(''):'')+rule(x+10.500*u,y+10.300*u,w-(cur.s==='soc'?12:10.500)*u,u)};
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+F(x+Math.cos(a)*q)+' '+F(y+Math.sin(a)*q)}return`<path d="${d}Z" fill="#fff" stroke="${P.bw?'#3A4456':K.m}" stroke-width=".5" stroke-linejoin="round"/>`};
/* 표지 바탕 : 과목마다 다른 장면. (w,h)는 쪽, py는 그림 위, pb는 그림 아래 */
const g1=()=>P.bw?'#C3CCD8':K.s;
const deco=(w,h,py,pb)=>{const c=g1(),u=w/74.25,fl=P.bw?'none':K.s,bd=`stroke="${c}" stroke-width="${F(.5*u)}"`;
 if(cur.s==='sci')return[[.08,.1,9],[.93,.3,13],[.05,.93,14],[.9,.96,8]].map(([a,b,q],i)=>`<circle cx="${F(a*w)}" cy="${F(b*h)}" r="${F(q*u)}" fill="${i%2?'none':fl}" ${bd}/>`+(i%2?`<circle cx="${F(a*w)}" cy="${F(b*h)}" r="${F(q*u*.62)}" fill="none" ${bd}/>`:'')).join('');
 if(cur.s==='soc')return`<path d="M${F(-w*.05)} ${F(h*.05)}C${F(w*.3)} ${F(-h*.05)} ${F(w*.6)} ${F(h*.05)} ${F(w*1.05)} ${F(-h*.01)}M${F(-w*.05)} ${F(h*1.02)}C${F(w*.3)} ${F(h*.93)} ${F(w*.6)} ${F(h*1.05)} ${F(w*1.05)} ${F(h*.95)}" fill="none" stroke="${P.bw?'#E3E8EF':K.s}" stroke-width="${F(9*u)}"/><path d="M${F(-w*.05)} ${F(h*.05)}C${F(w*.3)} ${F(-h*.05)} ${F(w*.6)} ${F(h*.05)} ${F(w*1.05)} ${F(-h*.01)}M${F(-w*.05)} ${F(h*1.02)}C${F(w*.3)} ${F(h*.93)} ${F(w*.6)} ${F(h*1.05)} ${F(w*1.05)} ${F(h*.95)}" fill="none" stroke="#fff" stroke-width="${F(.8*u)}" stroke-dasharray="${F(3*u)} ${F(2.4*u)}"/>`;
 if(cur.s==='math'){let d='';const q=6*u;for(let i=q;i<w;i+=q)d+=`M${F(i)} 0V${h}`;for(let i=q;i<h;i+=q)d+=`M0 ${F(i)}H${w}`;return`<path d="${d}" stroke="${c}" stroke-width="${F(.25*u)}" opacity=".8"/><path d="M0 0H${F(17*u)}L0 ${F(17*u)}z" fill="${P.bw?'#fff':K.m}" ${bd}/><circle cx="${w}" cy="${F(h*.965)}" r="${F(12*u)}" fill="${P.bw?'#fff':K.s}" ${bd}/>`}
 if(cur.s==='ko'){const q=5.500*u;let d='';for(const[y,n]of[[-q*.3,1],[h-q*.7,1]])for(let k=0;k<n;k++)for(let i=0;i*q<w;i++)d+=`M${F(i*q+.35*u)} ${F(y+k*q*1.18)}h${F(q-.7*u)}v${F(q)}h${F(.7*u-q)}z`;return`<path d="${d}" fill="#fff" stroke="${c}" stroke-width="${F(.35*u)}"/>`}
 if(en()){const t=1.900*u;let e=`<rect width="${w}" height="${h}" fill="#fff"/><rect x="${F(t)}" y="${F(t)}" width="${F(w-2*t)}" height="${F(h-2*t)}" fill="${K.b}"/>`;e+=air(0,0,w,t)+air(0,h-t,w,t)+`<g transform="translate(${F(t)} 0) rotate(90)">${air(0,0,h,t)}</g><g transform="translate(${w} 0) rotate(90)">${air(0,0,h,t)}</g>`;return e+`<g fill="none" ${bd}><circle cx="${F(w*.86)}" cy="${F(h*.93)}" r="${F(8*u)}"/><circle cx="${F(w*.86)}" cy="${F(h*.93)}" r="${F(5.500*u)}"/><path d="M${F(w*.86-19*u)} ${F(h*.93-2*u)}q3-2 6 0t6 0M${F(w*.86-19*u)} ${F(h*.93+1.500*u)}q3-2 6 0t6 0"/></g>`}
 return`<circle cx="${F(w*.97)}" cy="${F(h*.015)}" r="${F(11*u)}" fill="${P.bw?'#fff':'#FFD98A'}" ${bd}/><path d="M0 ${F(h*.86)}C${F(w*.2)} ${F(h*.76)} ${F(w*.42)} ${F(h*.78)} ${F(w*.58)} ${F(h*.85)}S${F(w*.88)} ${F(h*.87)} ${w} ${F(h*.8)}V${h}H0z" fill="${P.bw?'#fff':K.s}" ${bd}/>`};
/* 그림 둘레 꾸밈 : 과학 돋보기, 사회 도장, 수학 삼각자, 통합 색 테이프 */
const over=(x,y,w)=>{const h=w*9/16,u=w/60,c=P.bw?'#3A4456':K.d,f=P.bw?'#fff':K.m,X=x+w,Y=y+h;
 if(cur.s==='sci')return`<g transform="translate(${F(X-2*u)} ${F(Y+1*u)}) scale(${F(u*.8)})"><path d="M5 5l6.500 6.500" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle r="6.500" fill="#fff" fill-opacity="${P.bw?1:.72}" stroke="${f==='#fff'?c:f}" stroke-width="1.600"/><path d="M-3.400-1.200a3.600 3.600 0 0 1 2.400-2.500" fill="none" stroke="${c}" stroke-width=".7" stroke-linecap="round"/></g>`;
 if(cur.s==='soc')return`<g transform="translate(${F(X-2.500*u)} ${F(Y+1*u)}) rotate(-12) scale(${F(u*.8)})"><circle r="8" fill="#fff" stroke="${f==='#fff'?c:f}" stroke-width=".9"/><circle r="6.300" fill="none" stroke="${f==='#fff'?c:f}" stroke-width=".4" stroke-dasharray="1 .8"/><path d="M0-4.200l1.200 3 3 1.200-3 1.200L0 4.200l-1.200-3-3-1.200 3-1.200z" fill="${f}" stroke="${c}" stroke-width=".35"/></g>`;
 if(cur.s==='math')return`<path transform="translate(${F(X-9*u)} ${F(Y+4*u)}) scale(${F(u)})" d="M0 0H15V-15zM5.500-2.300H12.700V-9.500z" fill="${P.bw?'#fff':'#FFD98A'}" fill-rule="evenodd" stroke="${c}" stroke-width=".5" stroke-linejoin="round"/>`;
 if(cur.s==='ko')return`<g transform="translate(${F(X-10*u)} ${F(Y+4*u)}) rotate(-52) scale(${F(u*.85)})" stroke="${c}" stroke-width=".6" stroke-linejoin="round"><path d="M0 0l5-2.300v4.600z" fill="#fff"/><path d="M5-2.300h15v4.600h-15z" fill="${P.bw?'#fff':K.s}"/><path d="M20-2.300h2.600a1.500 1.500 0 0 1 1.500 1.500v1.600a1.500 1.500 0 0 1-1.500 1.500h-2.600z" fill="${f}"/><path d="M0 0l1.700-.8v1.600z" fill="${c}"/><path d="M5 0h15" fill="none" stroke-width=".4"/></g>`;
 if(en())return`<g transform="translate(${F(X-3*u)} ${F(Y-1*u)}) rotate(8) scale(${F(u*.85)})"><rect x="-7" y="-8" width="14" height="16" fill="#fff" stroke="${c}" stroke-width=".7" stroke-dasharray="1.100 .7"/><rect x="-5.300" y="-6.300" width="10.600" height="12.600" fill="${P.bw?'#fff':K.b}" stroke="${c}" stroke-width=".4"/><path d="M-3.800 .5L4 -3.600L1.200 4L-.5 1.300z" fill="${f}" stroke="${c}" stroke-width=".45" stroke-linejoin="round"/></g>`;
 return[[x+2*u,y,-38],[X-2*u,y,38]].map(([a,b,q])=>`<rect transform="translate(${F(a)} ${F(b)}) rotate(${q}) scale(${F(u)})" x="-6.500" y="-2" width="13" height="4" fill="${P.bw?'#fff':'#FFD98A'}" stroke="${P.bw?'#3A4456':'none'}" stroke-width=".4"/>`).join('')};
const tag=()=>`${P.g}학년 ${cur.q?cur.q+'학기 ':''}${SJ[cur.s][0]}`;
/* 표지 글과 그림 : 단원 번호에 따라 짜임 셋 — 0 제목 아래 그림, 1 그림 아래 제목, 2 색 띠 제목. 집 모양(one)은 지붕이 좁아 0만 */
const framed=(px,py,pw)=>R(px-1.2*pw/60,py-1.2*pw/60,pw*(1+2.4/60),pw*9/16+2.4*pw/60,rad(),'#fff')+pic(cov(),px,py,pw,Math.max(0,rad()-1));
const front=(x,y,w,h,z,px,py,pw,one)=>{const u=pw/60,ph=pw*9/16,m=one?0:cur.no%3,tz=Math.max(3.4,z*.42),ink=P.bw?INK:K.d,c2=P.bw?'#4A5568':K.m;
 const grp=(Y,H)=>{const r=fitT(ttl(),w,H-tz*1.6,z,1.22),L=r.l.length*1.22*r.z,y0=Y+(H-tz*1.6-L)/2;return T(x+w/2,y0+tz,tag(),tz,c2)+say(ttl(),x,y0+tz*1.6,w,L+.2,r.z,ink,1.22)};
 if(m===1){const Y=y+ph+3*u,H=py+ph-Y;return framed(px,y+1.2*u,pw)+over(px,cur.s==='tong'?y+1.2*u:y+1.2*u+(cur.s==='math'?-2*u:0),pw)+grp(Y,H+4*u)}
 if(m===2)return R(x,y,w,h,Math.min(rad(),4)*u,P.bw?'#fff':K.m,P.bw?'stroke="#3A4456" stroke-width=".6"':'')+T(x+w/2,y+tz*1.5,tag(),tz,P.bw?'#4A5568':'#fff')+say(ttl(),x+2.5*u,y+tz*1.7,w-5*u,h-tz*2,z*.94,P.bw?INK:'#fff',1.22)+framed(px,py,pw)+over(px,py,pw);
 return grp(y,h)+framed(px,py,pw)+over(px,py,pw)};
/* 뒤표지 : 기억에 남는 낱말 세 칸 */
const three=(x,y,w,h,u=1)=>[0,1,2].map(i=>{const g=2.5*u,q=(w-2*g)/3;return R(x+i*(q+g),y,q,h,Math.min(rad(),4)*u,'#fff',`stroke="${P.bw?'#3A4456':K.m}" stroke-width="${F(.45*u)}"`)}).join('');
const area=(x,y,w,h,n)=>R(x,y,w,h,Math.min(rad(),4),'#fff',`stroke="${P.bw?'#3A4456':K.s}" stroke-width=".45"`)+Array.from({length:n},(_,i)=>ln(x+4,y+(h-2)/n*(i+1),w-8)).join('');
const stars=(x,y,g,q)=>[0,1,2,3,4].map(i=>star(x+(i-2)*g,y,q)).join('');
const wrt='만든 사람: 초등교사 홍지희';
const nm=(x,y,w,z)=>{const a=w*.66;return T(x,y,`${P.g}학년`,z,K.d,'start')+ln(x+H.tw(`${P.g}학년`,z)+1.5,y+1,Math.max(6,a-H.tw(`${P.g}학년`,z)-z-3),K.m)+T(x+a,y,'반',z,K.d,'end')+T(x,y+z*2.1,'이름',z,K.d,'start')+ln(x+H.tw('이름',z)+2,y+z*2.1+1,w-H.tw('이름',z)-2,K.m)};
const cov=()=>({a:cur.cv,id:cur.id,i:1});
const KEEP='기억에 남는 낱말 세 가지',SAY='새롭게 알게 된 것',STAR='재미있었던 만큼 별을 색칠해요',WHO='읽어 준 사람';
/* ---- 과목 활동(fill 5) : 낱말마다 다른 짜임. p.act = [종류, 제목, 이름표] — 종류는 act.txt. (x,y,w,h)는 낱말 줄 아래 자리, u는 한 장 책을 1로 본 크기 */
const grid4=(x,y,w,h,g,e='')=>{let d='';for(let i=x+g;i<x+w-.4;i+=g)d+=`M${F(i)} ${F(y)}v${F(h)}`;for(let i=y+g;i<y+h-.4;i+=g)d+=`M${F(x)} ${F(i)}h${F(w)}`;return`<path d="${d}" stroke="${P.bw?'#D5DBE4':K.s}" stroke-width=".22" ${e}/>`};
/* 짜임은 둘뿐 — 쓰는 쪽은 그림(크게) · 문장 · 제목 줄 · 칸이 언제나 같은 자리, 넓게 그리는 쪽(d·g)은 작은 그림 옆에 문장을 두고 칸을 크게. 세 가지·차례·생각은 가로줄에 씀(그리는 활동만 세로 칸) */
const act=(p,x,y,w,h,u)=>{const[k,q,lab]=p.act,edge=P.bw?'#3A4456':K.m,dk=P.bw?INK:K.d,rr=Math.min(rad(),3)*u,g=1.8*u,sw=F(.42*u),big=k==='d'||k==='g',drw=/그려|그리/.test(q);
 const W=big?32*u:Math.min(w,(h-47.5*u)*16/9),ph=W*9/16,sy=y+ph+.8*u,Y=big?y+25*u:sy+16.600*u,B=Y+6.800*u,H=y+h-B;
 const hd=pic(p,big?x:x+(w-W)/2,big?y+2.800*u:y,W,Math.min(rad(),W/9))+(big?say(p.t,x+W+3*u,y,w-W-3*u,23.600*u,4.900*u,INK,1.34,p.w,'start'):say(p.t,x,sy,w,15.800*u,5.450*u,INK,1.38,p.w));
 const z0=Math.min(4.400*u,4.400*u*(w-4.500*u)/tw(q,4.400*u)),tt=R(x,Y+.5*u,1.500*u,4.400*u,cur.s==='tong'?.75*u:0,edge)+T(x+3.400*u,Y+4.300*u,q,z0,dk,'start');
 const bx=(X,Y,W,H,f='#fff')=>R(X,Y,W,H,rr,f,`stroke="${edge}" stroke-width="${sw}"`),hl=(X,Y,W,c=edge)=>`<path d="M${F(X)} ${F(Y)}h${F(W)}" stroke="${c}" stroke-width="${F(.3*u)}"/>`,lns=(X,Y,W,H,n)=>Array.from({length:n},(_,i)=>wl(X,Y+H/n*(i+1)-1.800*u,W,Math.min(H/n,9*u))).join('');
 /* 이름표가 달린 세로 칸 */
 const lb=(X,Y,W,H,t,n)=>{const z=Math.min(3.900*u,3.900*u*(W-2.500*u)/tw(t,3.900*u)),b=6*u;return bx(X,Y,W,H)+(P.bw?hl(X,Y+b,W):`<path d="M${F(X+rr)} ${F(Y)}h${F(W-2*rr)}a${F(rr)} ${F(rr)} 0 0 1 ${F(rr)} ${F(rr)}V${F(Y+b)}h${F(-W)}V${F(Y+rr)}a${F(rr)} ${F(rr)} 0 0 1 ${F(rr)} ${F(-rr)}z" fill="${K.b}" stroke="${edge}" stroke-width="${F(.3*u)}"/>`)+T(X+W/2,Y+4.400*u,t,z,dk)+(n?lns(X+2*u,Y+b,W-4*u,H-b,n):'')};
 /* 앞에 이름표나 번호가 달린 가로줄 */
 const rows=(ls,arrow)=>{const n=ls.length,q=H/n,z=3.800*u,num=k==='w',b=num?8*u:Math.min(w*.4,Math.max(15*u,Math.max(...ls.map(t=>tw(t,z)))+4*u));
  return bx(x,B,w,H)+(P.bw?'':`<path d="M${F(x+b)} ${F(B)}H${F(x+rr)}a${F(rr)} ${F(rr)} 0 0 0 ${F(-rr)} ${F(rr)}v${F(H-2*rr)}a${F(rr)} ${F(rr)} 0 0 0 ${F(rr)} ${F(rr)}H${F(x+b)}z" fill="${K.b}"/>`+R(x,B,w,H,rr,'none',`stroke="${edge}" stroke-width="${sw}"`))+`<path d="M${F(x+b)} ${F(B)}v${F(H)}" stroke="${edge}" stroke-width="${F(.3*u)}"/>`
   +ls.map((t,i)=>{const zz=Math.min(z,z*(b-2*u)/tw(t,z)),y1=B+q*i;return(i?hl(x,y1,w):'')+T(x+b/2,y1+q/2+zz*.36,t,zz,dk)+(en()?four(x+b+2*u,y1+q-1.500*u,w-b-4*u,Math.min(3.400*u,(q-2.600*u)/3)):k==='p'?ln(x+b+2.500*u,y1+q-2.400*u,w-b-5*u):'')}).join('')
   +(arrow?ls.slice(1).map((_,i)=>{const X=x+b/2,Y1=B+q*(i+1);return`<circle cx="${F(X)}" cy="${F(Y1)}" r="${F(1.350*u)}" fill="${P.bw?'#fff':edge}" stroke="${edge}" stroke-width="${F(.3*u)}"/><path d="M${F(X-.600*u)} ${F(Y1-.250*u)}l${F(.600*u)} ${F(.600*u)}l${F(.600*u)} ${F(-.600*u)}" fill="none" stroke="${P.bw?edge:'#fff'}" stroke-width="${F(.4*u)}" stroke-linecap="round" stroke-linejoin="round"/>`}).join(''):'')};
 const col=(n,m)=>i=>[x+i*((w-m*(n-1))/n+m),(w-m*(n-1))/n];let o;
 if(k==='d')o=bx(x,B,w,H)+(cur.s==='math'?grid4(x,B,w,H,w/12):'');
 else if(k==='g')o=R(x,B,w,H,0,'#fff')+grid4(x,B,w,H,w/14)+R(x,B,w,H,0,'none',`stroke="${edge}" stroke-width="${sw}"`)+R(x+w-27*u,y+h-9*u,27*u,9*u,0,'#fff',`stroke="${edge}" stroke-width="${sw}"`)+T(x+w-25*u,y+h-3*u,'답',4*u,dk,'start');
 else if(k==='m'){const H1=H*.66,H2=H-H1;o=bx(x,B,w,H)+T(x+2.500*u,B+5*u,'문제',3.700*u,dk,'start')+lns(x+12*u,B,w-15*u,H1,2)+hl(x,B+H1,w)+T(x+2.500*u,B+H1+H2/2+1.400*u,'식',3.700*u,dk,'start')+T(x+w*.62,B+H1+H2/2+1.400*u,'답',3.700*u,dk,'start')}
 else if(k==='c'){const c=col(2,g);o=[0,1].map(i=>{const[a,b]=c(i);return lb(a,B,b,H,lab[i],drw?0:2)}).join('')}
 else if(k==='w')o=drw?[0,1,2].map(i=>{const[a,b]=col(3,g)(i);return bx(a,B,b,H)}).join(''):rows(['1','2','3']);
 else if(k==='s')o=drw?[0,1,2].map(i=>{const[a,b]=col(3,3.400*u)(i);return lb(a,B,b,H,lab[i],0)+(i<2?`<path d="M${F(a+b+.9*u)} ${F(B+H/2-1.500*u)}l${F(1.600*u)} ${F(1.500*u)}l${F(-1.600*u)} ${F(1.500*u)}" fill="none" stroke="${edge}" stroke-width="${F(.7*u)}" stroke-linecap="round" stroke-linejoin="round"/>`:'')}).join(''):rows(lab,1);
 else if(k==='p')o=rows(['처음 생각','알아본 것']);
 else o=bx(x,B,w,H)+lns(x+3*u,B,w-6*u,H-.6*u,2);
 return hd+tt+o};
/* ---- 쪽 : t = c 표지, p 약속, b 뒤표지 ---- */
const PG={
 mini:{c:(w,h)=>R(0,0,w,h,0,K.b)+deco(w,h)+front(8,7,w-16,30,9.6,8,40,w-16)+R(8,80,w-16,18,Math.min(rad(),4),'#fff',P.bw?K.st:'')+nm(11,87,w-22,4.300),
  p:(w,h,p,n)=>fill()===5&&p?top(p,n,5,4.500,w-10)+act(p,5,17.200,w-10,83.300,1):top(p,n,5,4.500,w-10)+art(p,5,17.500,w-10,rad())+word(p,5,55.500,w-10,44.500,6.600,10.500),
  b:(w,h)=>R(0,0,w,h,0,K.b)+deco(w,h)+T(w/2,12.500,KEEP,4.500,P.bw?INK:K.d)+three(8,15.500,w-16,12)+T(w/2,37,SAY,4.500,P.bw?INK:K.d)+area(8,40,w-16,24,2)+R(8,67,w-16,27.500,Math.min(rad(),4),'#fff',P.bw?K.st:'')+T(w/2,73,STAR,3.900,P.bw?INK:K.d)+stars(w/2,79,9.500,3.500)+T(11,89.500,WHO,3.900,P.bw?INK:K.d,'start')+ln(34,90.500,w-45,K.m)+T(w/2,98.500,wrt,2.300,'#5A6676','middle',400,`paint-order="stroke" stroke="${K.b}" stroke-width="1"`)},
 /* 병풍책 : 길이 모든 쪽을 지나 이어짐 */
 acc:{road:(w,h,i)=>`<path d="M0 ${h-13}C${w*.25} ${h-18} ${w*.75} ${h-18} ${w} ${h-13}V${h}H0z" fill="${K.s}" ${K.st}/><path d="M0 ${h-6}H${w}" stroke="${P.bw?'#fff':'#5A6676'}" stroke-width="6"/>${P.bw?`<path d="M0 ${h-9}H${w}M0 ${h-3}H${w}" stroke="#3A4456" stroke-width=".45"/>`:''}<path d="M2 ${h-6}H${w}" stroke="${P.bw?'#3A4456':'#fff'}" stroke-width=".9" stroke-dasharray="5 4.857"/>`,
  c:(w,h)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+front(5,4,w-10,24,8.800,8,30,w-16)+R(8,63.500,w-16,16.500,Math.min(rad(),4),'#fff',P.bw?K.st:'')+nm(11,69.800,w-22,3.900),
  p:(w,h,p,n)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+R(3,3,w-6,81.500,Math.min(rad(),4),'#fff',P.bw?K.st:'')+top(p,n,5.500,4.700,w-11,.92)+(fill()===5&&p?act(p,5.500,15.800,w-11,67,.9):art(p,8,16.300,w-16,rad())+word(p,5.500,47.300,w-11,35.500,6,8.600)),
  b:(w,h)=>R(0,0,w,h,0,K.b)+PG.acc.road(w,h)+T(w/2,9.500,KEEP,4.300,P.bw?INK:K.d)+three(5,12,w-10,11)+T(w/2,31.500,SAY,4.300,P.bw?INK:K.d)+area(5,34,w-10,20,2)+T(w/2,61,STAR,3.900,P.bw?INK:K.d)+stars(w/2,67.500,9,3.500)+T(6,79,WHO,3.900,P.bw?INK:K.d,'start')+ln(29,80,w-35,K.m)},
 glue:{c:(w,h)=>R(0,0,w,h,0,K.b)+deco(w,h)+front(14,16,w-28,54,20,15,78,w-30)+R(22,158,w-44,36,Math.min(rad()*2,8),'#fff',P.bw?K.st:'')+nm(31,171,w-62,8),
  p:(w,h,p,n)=>fill()===5&&p?top(p,n,10,8,w-20,1.75)+act(p,10,30.500,w-20,170,2):top(p,n,10,8,w-20,1.75)+art(p,10,31,w-20,rad()*1.5)+word(p,14,105,w-28,43,13,14)+think(p?qu(p):'어디에서 찾았나요?',10,152,w-20,48,7,2),
  b:(w,h)=>R(0,0,w,h,0,K.b)+deco(w,h)+T(w/2,20,KEEP,8,P.bw?INK:K.d)+three(14,26,w-28,21,1.6)+T(w/2,61,SAY,8,P.bw?INK:K.d)+area(14,66,w-28,38,2)+T(w/2,118,'더 알고 싶은 것',8,P.bw?INK:K.d)+area(14,123,w-28,22,1)+R(14,150,w-28,43,Math.min(rad()*2,8),'#fff',P.bw?K.st:'')+T(w/2,160,STAR,7,P.bw?INK:K.d)+stars(w/2,170.500,17,6)+T(20,185.500,WHO,6.500,P.bw?INK:K.d,'start')+ln(59,187,w-79,K.m)+T(w/2,199,wrt,3.200,'#5A6676','middle',400,`paint-order="stroke" stroke="${K.b}" stroke-width="1"`)}
};
/* 모양 책 : 책가방과 집, 위쪽 구멍 하나로 묶음 */
const SH={bag:{n:'책가방',d:'M19 22H31C31 9 36 3 45 3S59 9 59 22H71Q87 22 87 38V112Q87 127 72 127H18Q3 127 3 112V38Q3 22 19 22Z',hy:13,py:38,px:13,wy:76,wh:46,wx:12,ww:66},house:{n:'집',d:'M45 2L89 39H82V127H8V39H1Z',hy:14,py:41,px:13,wy:79.5,wh:44,wx:13,ww:64}};
const S0=()=>SH[P.shp];
const hull=(w,h)=>{const s=S0();return`<path d="${s.d}" fill="${K.b}" stroke="#6B7686" stroke-width=".45" stroke-linejoin="round"/><circle cx="45" cy="${s.hy}" r="3" fill="#fff" stroke="#6B7686" stroke-width=".45"/>`};
PG.ring={
 c:(w,h)=>{const s=S0(),k=P.shp==='house';return hull()+(k?front(23,19,44,21,7,s.px+2,43,60,1):front(11,22.500,68,19,8,s.px+2,43,60))+R(13,86,64,26,Math.min(rad(),4),'#fff',P.bw?K.st:'')+nm(18,96,54,5)},
 p:(w,h,p,n)=>{const s=S0(),k=P.shp==='house';return hull()+(k?badge(45,23.200,3.800,n)+(gls(p)?say(head(p),19,27.500,52,7.200,5.800,P.bw?INK:K.d)+say(gls(p),19,34.200,52,5,3.600,'#4A5568'):say(head(p),19,28,52,11,6.200,P.bw?INK:K.d)):top(p,n,12,25,66,.95))+(fill()===5&&p?k?act(p,13,40.500,64,83.500,1):act(p,12,37.500,66,84,1):art(p,s.px,s.py,64,rad())+word(p,s.wx,s.wy,s.ww,s.wh,6.600,10.500))},
 b:(w,h)=>{const y=P.shp==='house'?2:-4,c=P.bw?INK:K.d;return hull()+T(45,35+y,KEEP,4.300,c)+three(12,38+y,66,11)+T(45,57.500+y,SAY,4.300,c)+area(12,60+y,66,22,2)+T(45,89.500+y,STAR,3.900,c)+stars(45,96.500+y,10,3.700)+T(14,109+y,WHO,4,c,'start')+ln(37,110+y,40,K.m)+T(45,117+y,wrt,2.300,'#5A6676','middle',400)}
};
/* 우리 반 책 : A4 한 쪽(안에서는 148.5×210으로 그리고 키움), 왼쪽은 묶을 자리. 표지·차례·한 사람 한 쪽·읽은 사람 */
PG.cls={
 c:(w,h)=>{const U=units(),n=U.length,ink=P.bw?INK:K.d,box=R(20,178,w-40,20,Math.min(rad()*2,8),'#fff',P.bw?K.st:'')+T(27,190,`${P.g}학년`,5.400,ink,'start')+ln(41.500,191.300,12,K.m)+T(55.500,190,'반 친구들이 함께 만들었어요',5.400,ink,'start');if(n<2)return R(0,0,w,h,0,K.b)+deco(w,h)+front(17,16,w-31,54,19,18,84,w-33)+box;
  const one=n<3,W=one?88:56,H0=W*9/16,g=6,rows=one?n:Math.ceil(n/2),gh=rows*H0+(rows-1)*g,t0=Math.max(14,(174-gh-50)/2),y0=t0+50;return R(0,0,w,h,0,K.b)+deco(w,h)+T(w/2,t0+8,tag(),8,P.bw?'#4A5568':K.m)+say(ttl(),17,t0+12,w-31,30,18,ink,1.22)+U.map((u,i)=>{const last=!one&&n%2&&i===n-1,x=one||last?(w-W)/2:w/2-W-g/2+(i%2)*(W+g),y=y0+(one?i:i>>1)*(H0+g);return R(x-1.200,y-1.200,W+2.400,H0+2.400,rad(),'#fff')+pic({a:u.cv,id:u.id,i:1},x,y,W,Math.max(0,rad()-1))}).join('')+box},
 i:(w,h)=>{const n=B.length,k=Math.ceil(n/2),g=Math.min(12,160/k),ink=P.bw?INK:K.d,z=Math.min(6,g*.6);return T(17,24,'차례',11,ink,'start')+T(w-9,24,'맡은 사람의 이름을 써요',5,'#4A5568','end',400)+rule(17,29,w-26,1.75)+B.map((p,i)=>{const x=17+(i<k?0:63),y=38+(i%k)*g+g*.4,t=p?p.w:'',q=Math.min(z,z*29/tw(t,z));return T(x+6,y,i+1,z*.86,P.bw?'#4A5568':K.m,'end')+T(x+8.500,y,t,q,ink,'start')+ln(x+39,y+1,20.500)}).join('')},
 p:(w,h,p,n)=>top(p,n,17,8,w-26,1.75)+(fill()===5&&p?act(p,17,30.500,w-26,160,1.9):art(p,17,31,w-26,rad()*1.5)+word(p,19,102,w-30,41,13,14)+think(p?qu(p):'어디에서 찾았나요?',17,147,w-26,43,7,2))+T(17,202,'만든 사람',5.600,P.bw?INK:K.d,'start')+ln(43,203,42,K.m)+T(w-9,202,p&&term1()?p.un:'',4.200,'#4A5568','end',400),
 b:(w,h)=>{const c=P.bw?INK:K.d;let l='';for(let i=0;i<12;i++){const x=23+(i%2)*56,y=133+(i>>1)*10.500;l+=ln(x,y,50,'#8290A3')}return R(0,0,w,h,0,K.b)+deco(w,h)+T(w/2+4,22,'함께 읽고 새롭게 알게 된 것',8,c)+area(17,28,w-26,42,3)+T(w/2+4,84,'우리 반 책을 자랑해요',8,c)+area(17,90,w-26,22,1)+R(17,117,w-26,76,Math.min(rad(),6),'#fff',P.bw?K.st:'')+T(23,125.500,'돌려 읽은 사람',5.800,c,'start')+l+T(w/2+4,199,wrt,3.200,'#5A6676','middle',400,`paint-order="stroke" stroke="${K.b}" stroke-width="1"`)}
};
const pages=()=>[['c'],...(cls()?[['i']]:[]),...B.map((p,i)=>['p',p,i+1]),['b']];
const inner=(a)=>withF(a[1],()=>PG[P.k][a[0]](KD[P.k].w,KD[P.k].h,a[1],a[2]));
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
const step=i=>svg(HOW[P.k]()[i][2],160,100);
const howS=()=>{const S=HOW[P.k](),ans=fill()===1&&!cls()?B.map((p,i)=>p&&`${i+1} ${p.w}`).filter(Boolean).join(', '):'';setK();let s=T(12,20,`${KD[P.k].n} 만드는 방법`,9.5,'#17305C','start')+T(12,29,MATS(),4.8,'#4A5568','start',400);S.forEach((a,i)=>{const x=10+(i%2)*97,y=34.500+(i>>1)*84;s+=R(x,y,93,81,4,'#F3F7FC')+`<svg x="${x+8}" y="${y+4}" width="77" height="48" viewBox="0 0 160 100">${a[2]}</svg><rect x="${x+4}" y="${y+4}" width="8.500" height="8.500" rx="2.600" fill="#17305C"/>`+T(x+8.25,y+10.4,i+1,6,'#fff')+say(a[0],x+5,y+53,83,15,5.4,'#1B2436',1.36)+say(a[1],x+5,y+68.5,83,10.5,4.1,'#4A5568',1.3)});
 if(ans)s+=cap('빈칸 정답: '+ans,12,284.8,132,7.6,3.4);
 s+=T(200,292,'만든 사람: 초등교사 홍지희',3,'#5A6676','end',400);return['p',s]};
const MATS=()=>'준비물: '+{mini:'가위, 색연필, 연필',acc:'가위, 풀, 색연필, 연필',glue:'풀, 색연필, 연필',ring:'가위, 펀치, 고리나 끈, 색연필, 연필',cls:'색연필, 연필, 펀치, 끈이나 고리'}[P.k];
/* ---- 낱말 고르기 ---- 한 단원의 낱말에서. l = [낱말, 문장, 물음, 그림, 1이면 여덟 가지일 때 넣는 것] */
const key=i=>cur.id+'/'+i,les=()=>cur.l.map((_,i)=>i).filter(i=>!P.off[key(i)]);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const itm=(c,i,f)=>{const q=c.l[i];return{w:q[0],t:q[1],u:q[2],a:q[3],act:q[5],an:q[6]||[''],id:c.id,un:c.u,i,gl:c.gl?c.gl[i]:'',...(f===undefined?{}:{f})}},item=i=>itm(cur,i),pool=()=>units().flatMap(u=>u.l.map((_,i)=>[u,i]));
/* 모자라면 '내가 더 찾은 것' 쪽 */
/* 우리 반 책 : 단원마다 돌아가며 하나씩 뽑아 고루 나눔. 아이가 낱말보다 많으면 같은 낱말을 다른 활동으로 한 번 더 */
function dealC(rand){const n=cnt(),U=units(),L=U.map(u=>{const a=u.l.map((_,i)=>i).filter(i=>!P.off[u.id+'/'+i]);return rand?mix(a):a.sort((x,y)=>(u.l[x][4]||0)-(u.l[y][4]||0)||x-y)}),V=[];for(let k=0;k<Math.max(...L.map(a=>a.length));k++)L.forEach((a,j)=>{if(a.length>k)V.push([j,a[k]])});const b=fill(),M=[b,...[5,0,3,1,4].filter(f=>f!==b)],o=[];for(let i=0;i<n;i++){const r=Math.floor(i/V.length),[j,k]=V[i%V.length];o.push([j,k,r])}
 B=o.sort((x,y)=>x[0]-y[0]||x[1]-y[1]||x[2]-y[2]).map(([j,k,r])=>itm(U[j],k,r%M.length?M[r%M.length]:undefined))}
function deal(rand){if(cls())return dealC(rand);const n=cnt(),L=les(),V=rand?mix(L):[...L].sort((a,b)=>(cur.l[a][4]||0)-(cur.l[b][4]||0)||a-b);B=V.slice(0,n).sort((a,b)=>a-b).map(item);while(B.length<n)B.push(null)}
/* ---- 화면 ---- */
const kp=(d,f)=>`<path d="${d}" fill="${f}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,KI=Object.fromEntries(Object.entries({mini:kp('M9 5h22v26H9z','var(--ks)')+kp('M9 5h19v26H9z','#fff')+'<path d="M13 12h11M13 17h11" stroke="currentColor" stroke-width="1.6"/>',acc:kp('M3 9l8.500-4v22L3 31z','#fff')+kp('M11.500 5l8.500 4v22l-8.500-4z','var(--ks)')+kp('M20 9l8.500-4v22L20 31z','#fff')+kp('M28.500 5L37 9v22l-8.500-4z','var(--ks)'),glue:kp('M20 9C15 5 9 5 3 6v23c6-1 12-1 17 3z','#fff')+kp('M20 9c5-4 11-4 17-3v23c-6-1-12-1-17 3z','var(--ks)'),ring:kp('M14 12c0-10 12-10 12 0h3q5 0 5 5v11q0 5-5 5H11q-5 0-5-5V17q0-5 5-5z','var(--ks)')+'<circle cx="20" cy="9" r="1.800" fill="#fff" stroke="currentColor" stroke-width="1.200"/>',cls:kp('M10 8h23v24H10z','var(--ks)')+kp('M7 5h23v24H7z','#fff')+'<path d="M4.500 10h5M4.500 17h5M4.500 24h5M14 12h11M14 17h11" stroke="currentColor" stroke-width="1.6"/>'}).map(([k,v])=>[k,`<svg viewBox="0 0 40 36" aria-hidden="true">${v}</svg>`]));
const tint=()=>{const c=SJ[cur.s][(cur.q||cur.no)%2?1:2],e=document.documentElement.style;e.setProperty('--n',c[0]);e.setProperty('--km',c[1]);e.setProperty('--ks',c[2]);e.setProperty('--kb',c[3])};
const term=u=>u.q?u.q+'학기':'';
const lst=()=>{let t='';return D.filter(u=>u.s===P.s).map(u=>{const on=u===cur,h=term(u)!==t?`<h2>${t=term(u)}</h2>`:'';return`${h}<button type="button" data-u="${u.id}" class="${on?'on':''}" ${on?'aria-current="true"':''}>${u.no}. ${esc(u.u)}</button>${on?`<div class="sub"><p>배운 낱말만 골라요.</p>${u.l.map((q,i)=>`<label><input type="checkbox" data-l="${i}" ${P.off[key(i)]?'':'checked'}><span>${esc(q[0])}</span></label>`).join('')}</div>`:''}`}).join('')+`<p>${P.s==='soc'&&P.g>3?'4~6학년 사회는 교과서 단원이 아니라 큰 주제로 묶었어요. ':P.s==='ko'||P.s==='en'?`${SJ[P.s][0]}는 교과서 단원이 아니라 큰 주제로 묶었어요. `:''}글은 그 학년에서 배우는 내용으로 새로 썼어요. 교과서와 다른 말이 있으면 책에서 빼거나 바꾸어 주세요.</p><p>만든 사람: 초등교사 홍지희</p>`};
const sjs=()=>[...new Set(D.map(u=>u.s))].map(k=>`<button type="button" data-j="${k}" aria-pressed="${k===P.s}">${SJ[k][0]}</button>`).join('');
const sel=(d,l,a,v)=>`<label>${l} <select data-${d}>${a.map(([x,t])=>`<option value="${x}" ${x===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
const ed=()=>`<div class="fk" role="group" aria-label="활동">${[5,0,1,2,3,4].map(i=>`<button type="button" data-f="${i}" aria-pressed="${i===fill()}">${FN(i)}</button>`).join('')}</div>${KD[P.k].c.length>1?sel('n',cls()?'만드는 아이':'낱말',KD[P.k].c.map(n=>[n,n+(cls()?'명':'가지')]),cnt()):''}${cls()?sel('rg','낱말',[['term',cur.q?'한 학기 고루':'한 해 고루'],['unit','이 단원만']],P.rg==='unit'?'unit':'term'):''}${P.k==='ring'?sel('sh','모양',Object.entries(SH).map(([k,s])=>[k,s.n]),P.shp):''}<label class="fl">책 이름 <input type="text" data-tt maxlength="24" value="${esc(ttl())}"></label><label class="fl"><input type="checkbox" data-hw ${P.how?'checked':''}>만드는 방법도 인쇄</label><button type="button" data-re>낱말 다시 고르기</button>`;
function shell(){$('#app').innerHTML=`<div class="po"><header class="bar"><h1>교과 책 만들기</h1><p>배운 낱말로 아이마다 작은 책을 만들어요.</p><a href="../index.html">기초 학습</a><a class="hm" href="../../index.html"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9.2V20h13V9.2"/><path d="M10 20v-5.5h4V20"/></svg>홈</a></header>
<section class="side" aria-label="단원 고르기"><div class="gr">${[1,2,3,4,5,6].map(n=>`<button type="button" data-g="${n}" aria-pressed="${n===P.g}">${n}학년</button>`).join('')}</div><div class="gr sj">${sjs()}</div><div class="ls">${lst()}</div></section>
<section class="main"><div class="set"><div class="kd" role="group" aria-label="책 종류">${Object.entries(KD).map(([k,v])=>`<button type="button" data-k="${k}" title="${v.d}" aria-pressed="${k===P.k}">${KI[k]}<span><b>${v.n}</b><small>${v.d}</small></span></button>`).join('')}</div><div class="op"><button type="button" data-bw aria-pressed="${!!P.bw}">색칠용</button><button type="button" data-tv>만드는 방법</button><button type="button" data-te>선생님용</button><button type="button" class="go" data-pr>인쇄하기</button></div></div><div class="ed">${ed()}</div><div class="vw"></div></section></div>`;draw();const c=$('.ls [aria-current]');if(c){const y=c.offsetTop-$('.ls').offsetTop;if(y>$('.ls').clientHeight-260)$('.ls').scrollTop=y-60}}
/* 색칠용은 선 그림을 먼저 만들고 다시 그림 */
async function ready(f){setK();jobs=[];let r=f();if(jobs.length){const J=jobs;for(const[k,s]of J)if(!LINE.has(k))LINE.set(k,await line(s,cur.s==='math'&&k.includes('|plain:')));setK();jobs=[];r=f()}return r}
async function draw(){const n=++seq,v=$('.vw');if(!v)return;tint();try{const A=pages(),[G,S]=await ready(()=>[A.map(inner),cls()?[]:sheets()]);if(n!==seq)return;const{w,h}=KD[P.k],y=v.scrollTop;
 v.innerHTML=`<h2>이런 책이 돼요 <span>쪽을 누르면 다른 낱말로 바꿀 수 있어요.</span></h2><div class="bk${P.k==='ring'?' sp':''}" style="--pw:${P.k==='glue'?230:170}px">${G.map((s,i)=>{const m=A[i],p=m[0]==='p',b=svg(s,w,h,`role="img" aria-label="${p?`${m[2]}쪽 ${esc(m[1]?m[1].t:'내가 더 찾은 것')}`:{c:'표지',i:'차례',b:'뒤표지'}[m[0]]}"`);return p?`<button type="button" data-p="${m[2]-1}">${b}</button>`:`<div>${b}</div>`}).join('')}</div>${cls()?`<h2>인쇄할 종이 <span>반 전체 A4 ${G.length}장이에요. 한 아이가 한 장씩 맡아요.</span></h2>`:`<h2>인쇄할 종이 <span>아이마다 A4 ${S.length}장, ${KD[P.k].d}.</span></h2><div class="ps" style="--sw:${P.k==='ring'?320:430}px">${S.map(o=>svg(o[1],...wh(o))).join('')}</div>`}`;v.scrollTop=y}catch(x){if(n===seq)v.innerHTML='<p>책을 그리지 못했어요. 다른 단원을 골라 주세요.</p>';console.error(x)}}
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
 const fl=[['마음 열기',10,'한 사람이 한 쪽씩 맡아 반 전체가 책 한 권을 만든다고 알려 줘요. 종이를 뽑아 맡을 낱말을 정해요.'],['낱말 살피기',20,'맡은 낱말을 교과서에서 찾아 읽고, 뜻을 짝에게 말해요. 낱말이 어려운 아이는 짝과 쪽을 바꾸어도 좋아요.'],['쪽 채우기',30,tDo()+' 먼저 마친 아이는 표지를 색칠해요.'],['묶고 나누기',20,'차례에 이름을 쓰고 번호대로 모아 묶어요. 한 사람씩 내가 만든 쪽을 읽어 줘요.']],hd=(m,c)=>`<header><h1>${esc(t)} <small>${m}</small></h1><p>${c}</p></header>`,ft=i=>`<footer><span>${MATS()}. 반 전체 A4 ${n+3}장.</span><span>${i} / ${pg.length+1}</span><span>만든 사람: 초등교사 홍지희</span></footer>`;
 return[`<div class="tp">${hd('우리 반 책, 선생님용',`${n}명이 한 쪽씩, ${FN(fill())}`)}<section><h2>수업 흐름 <small>두 시간(80분)에 맞춘 보기예요.</small></h2><ol>${fl.map(q=>`<li><b>${q[0]}</b><i>${q[1]}분</i><span>${q[2]}</span></li>`).join('')}</ol></section><section><h2>살펴볼 점</h2>${U.filter(u=>B.some(p=>p&&p.id===u.id)).map(u=>`<p class="tq">${U.length>1?`<b>${esc(u.u)}</b> `:''}${esc(u.tip)}</p>`).join('')}</section><section><h2>빠진 쪽이 있을 때</h2><p>쉬는 아이의 쪽은 다음 날 채워 끼우거나, 먼저 마친 아이가 한 쪽 더 맡아요. 아이 수가 바뀌면 화면의 '만드는 아이'에서 고쳐 다시 인쇄해요.</p></section>${ft(1)}</div>`,...pg.map((a,i)=>`<div class="tp">${hd('예시 답','생각을 묻는 물음은 답이 여러 가지예요.')}<section>${tTab(a)}</section>${ft(i+2)}</div>`)]}
const tpages=()=>cls()?tcls():[tpage()];
function tpage(){const n=B.length,two=n>7||P.k==='glue',m=two?[10,20,30,20]:[5,10,15,10],p=B.find(Boolean),W=B.filter(Boolean).map(q=>q.w),S=KD[P.k],k=SJ[cur.s],own=fill()===3||fill()===4,e=B.indexOf(null);
 const fl=[['마음 열기',`표지 그림에서 보이는 것을 말해요.${cur.s==='math'?' 이 단원에서 배운 것 가운데 떠오르는 것을 나누어요.':p?` “${esc(p.u)}” 하고 물으며 시작해요.`:''}`],['낱말 살피기',`낱말 ${W.length}개를 함께 읽고, 아는 것과 처음 보는 것을 나누어요. 아래 '살펴볼 점'을 이때 짚어 주세요.`],['책 채우기',tDo()+' 먼저 마친 아이는 그림을 색칠해요.'],['만들고 나누기',{mini:'한 번 접어 오린 뒤 책 모양으로 세워요.',acc:'길게 오려 이어 붙이고 번갈아 접어요.',glue:'반으로 접은 종이를 차례대로 붙여요.',ring:'모양대로 오려 구멍을 뚫고 묶어요.'}[P.k]+' 짝과 바꾸어 읽고 뒤표지에 새롭게 알게 된 것을 써요.']];
 return`<div class="tp n${n}"><header><h1>${esc(cur.u)} <small>선생님용</small></h1><p>${P.g}학년 ${cur.q?cur.q+'학기 ':''}${k[0]}, ${S.n} ${n}가지 낱말, ${FN(fill())}</p></header>
<section><h2>수업 흐름 <small>${two?'두 시간(80분)':'한 시간(40분)'}에 맞춘 보기예요.</small></h2><ol>${fl.map((q,i)=>`<li><b>${q[0]}</b><i>${m[i]}분</i><span>${q[1]}</span></li>`).join('')}</ol></section>
<section><h2>살펴볼 점</h2><p>${esc(cur.tip)}</p></section>
<section><h2>${own?'보기 글':'예시 답'} <small>${own?'아이마다 다르게 써도 좋아요.':'생각을 묻는 물음은 답이 여러 가지예요.'}</small></h2>${tTab((e<0||B.slice(e).some(Boolean)?B:B.slice(0,e+1)).map((q,i,A)=>tRow(q,i===A.length-1&&A.length<n?`${i+1}~${n}`:i+1)),own)}</section>
<footer><span>${MATS()}. 아이마다 A4 ${sheets().length}장.</span><span>만든 사람: 초등교사 홍지희</span></footer></div>`}
function teach(){setK();const e=document.createElement('div');e.className='ov';e.innerHTML=`<section class="cb tc" role="dialog" aria-modal="true" aria-label="선생님용 한 장"><header><h2>선생님용</h2><button type="button" class="go" data-tpr>인쇄하기</button><button type="button" data-cx>닫기</button></header><div tabindex="0">${tpages().join('')}</div></section>`;at=-2;document.body.append(e);$('.go',e).focus()}
/* 인쇄 : 종이 + 만드는 방법 한 장. 선생님용 창이 열려 있으면 그 한 장만 */
const paper=()=>[...sheets(),...(P.how?[howS()]:[])].map(o=>`<article class="pg ${o[0]}">${svg(o[1],...wh(o))}</article>`).join('');
function sheet(){setK();$('#sheet').innerHTML=$('.ov .tp')?tpages().map(t=>`<article class="pg">${t}</article>`).join(''):paper()}
addEventListener('beforeprint',()=>{if(D)sheet()});
/* ---- 만드는 방법 화면 ---- */
let si=0;function tv(){const E=$('#tv'),S=HOW[P.k]();E.hidden=false;E.innerHTML=`<nav><b>${KD[P.k].n} 만드는 방법</b><span>${MATS()}</span><button type="button" data-out>닫기</button></nav><div class="sc">${step(si)}<p>${esc(S[si][0])}<small>${esc(S[si][1])}</small></p></div><div class="fo"><button type="button" class="bk2" data-s="-1" ${si?'':'disabled'}>앞으로</button><ol>${S.map((_,i)=>`<li class="${i===si?'on':''}" ${i===si?'aria-current="step"':''}>${i+1}</li>`).join('')}</ol><button type="button" class="go" data-s="1">${si===S.length-1?'마치기':'이어서'}</button></div>`;$('#tv .go').focus({preventScroll:true})}
const out=()=>{$('#tv').hidden=true;$('#tv').innerHTML='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});re('[data-tv]')};
const go=d=>{const n=HOW[P.k]().length;if(si+d>=n)return out();si=Math.max(0,si+d);tv()};
/* ---- 약속 바꾸는 창 ---- */
let W0=P.k,at=-1;function choose(i){at=i;const e=document.createElement('div');e.className='ov';const L=pool(),use=new Set(cls()?[]:B.filter((p,j)=>p&&j!==i).map(p=>p.i)),c0=B[i]?L.findIndex(([u,k])=>u.id===B[i].id&&k===B[i].i):-1;e.innerHTML=`<section class="cb" role="dialog" aria-modal="true" aria-label="낱말 고르기"><header><h2>${i+1}번 쪽 낱말 고르기</h2><button type="button" data-cx>닫기</button></header><div><ul>${L.map(([u,j],k)=>[u.l[j],k]).map(([q,k])=>use.has(k)?'':`<li><button type="button" data-ch="${k}" ${k===c0?'aria-current="true"':''}><b>${esc(q[0])}</b> ${esc(q[1])}</button></li>`).join('')}<li><button type="button" data-ch="x" ${B[i]?'':'aria-current="true"'}><b>내가 더 찾은 것</b> 아이가 그리고 쓰는 쪽</button></li></ul></div></section>`;document.body.append(e);($('[aria-current]',e)||$('button',e)).focus();const c=$('[aria-current]',e);if(c)c.scrollIntoView({block:'center'})}
const shut=()=>{const e=$('.ov');if(e){e.remove();re(at===-2?'[data-te]':`[data-p="${at}"]`)}};
const re=q=>{const e=$(q);e&&e.focus({preventScroll:true})};
addEventListener('keydown',x=>{if($('.ov')){if(x.key==='Escape')shut();return}if($('#tv').hidden)return;if(x.key==='Escape')out();else if(x.key==='ArrowRight')go(1);else if(x.key==='ArrowLeft')go(-1)});
const addr=()=>history.replaceState(null,'','#'+cur.id);
document.addEventListener('click',x=>{if(x.target.classList&&x.target.classList.contains('ov'))return shut();const b=x.target.closest('button');if(!b||b.disabled||!D)return;const d=b.dataset;
 if(d.g){P.g=+d.g;P.id='';P.ttl='';try{localStorage.setItem('hj-grade',d.g)}catch(e){}save();load().then(()=>re(`[data-g="${d.g}"]`))}
 else if(d.j){P.s=d.j;P.ttl='';cur=D.find(u=>u.s===d.j);P.id=cur.id;save();addr();deal();shell();re(`[data-j="${d.j}"]`)}
 else if(d.u!==undefined){const y=$('.ls').scrollTop;cur=D.find(s=>s.id===d.u);P.id=d.u;P.ttl='';save();addr();deal();$('.ls').innerHTML=lst();$('.ls').scrollTop=y;$('.ed').innerHTML=ed();$('.vw').scrollTop=0;draw();re(`[data-u="${d.u}"]`)}
 else if(d.k){P.k=d.k;save();$$('[data-k]').forEach(e=>e.setAttribute('aria-pressed',e===b));$('.ed').innerHTML=ed();const was=W0;W0=P.k;if(was==='cls'||cls()||B.length!==cnt())deal();$('.vw').scrollTop=0;draw()}
 else if(d.bw!==undefined){P.bw=P.bw?0:1;save();b.setAttribute('aria-pressed',!!P.bw);draw()}
 else if(d.f!==undefined){P.fill=+d.f;save();if(cls())deal();$$('[data-f]').forEach(e=>e.setAttribute('aria-pressed',e===b));draw()}
 else if(d.re!==undefined){deal(1);draw()}
 else if(d.pr!==undefined)ready(sheets).then(()=>document.fonts.ready).then(()=>print())
 else if(d.te!==undefined)teach();else if(d.tpr!==undefined)document.fonts.ready.then(()=>print())
 else if(d.tv!==undefined){si=0;tv();document.documentElement.requestFullscreen&&innerWidth>860&&document.documentElement.requestFullscreen().catch(()=>{})}
 else if(d.s)go(+d.s);else if(d.out!==undefined)out();else if(d.p!==undefined)choose(+d.p);else if(d.cx!==undefined)shut();
 else if(d.ch){if(d.ch==='x')B[at]=null;else B[at]=itm(...pool()[+d.ch],cls()&&B[at]?B[at].f:undefined);const i=at;shut();draw().then(()=>re(`[data-p="${i}"]`))}});
document.addEventListener('change',x=>{const e=x.target,d=e.dataset;if(d.hw!==undefined){P.how=e.checked?1:0;save()}else if(d.l){const k=key(+d.l);if(!e.checked&&les().length===1){e.checked=true;toast('낱말을 하나는 골라야 해요');return}e.checked?delete P.off[k]:P.off[k]=1;save();deal();draw();const n=B.filter(p=>!p).length;if(n)toast(`낱말이 모자라 ${n}쪽은 아이가 쓰는 쪽이 돼요`)}
 else if(d.n!==undefined){P.n[P.k]=+e.value;save();deal();draw()}else if(d.rg!==undefined){P.rg=e.value;P.ttl='';save();deal();$('.ed').innerHTML=ed();draw();re('[data-rg]')}else if(d.sh!==undefined){P.shp=e.value;save();draw()}});
let it;document.addEventListener('input',x=>{if(x.target.dataset.tt===undefined)return;P.ttl=x.target.value;clearTimeout(it);it=setTimeout(draw,350)});
/* 주소 : #3 · #3-sci · #3-sci-1-2(학년-과목-학기-단원) */
const hs=()=>/^#([1-6])(?:-([a-z]+))?/.exec(location.hash);
async function load(h){if(h)P.g=+h[1];if(!D)$('#app').innerHTML='<p class="wait">낱말을 가져오고 있어요</p>';let a;try{const r=await fetch(`${P.g}.json`);if(!r.ok)throw 0;a=await r.json()}catch(x){$('#app').innerHTML='<div class="wait"><p>자료를 받지 못했어요. 인터넷을 확인해 주세요.</p><p><button type="button" class="go" onclick="location.reload()">다시 열기</button></p></div>';return}
 D=a;const id=h?location.hash.slice(1):P.id,j=h&&h[2]||P.s;cur=D.find(u=>u.id===id)||D.find(u=>u.s===j)||D[0];P.s=cur.s;P.id=cur.id;save();if(!les().length)cur.l.forEach((_,i)=>delete P.off[key(i)]);addr();deal();shell()}
addEventListener('hashchange',()=>{const h=hs();if(h&&(!cur||cur.id!==location.hash.slice(1))){P.ttl='';load(h)}});
window.BKTEST={P,KD,SH,get D(){return D},get B(){return B},set B(v){B=v},blank,qu,hint,set(id,k,o={}){cur=D.find(s=>s.id===id);P.s=cur.s;P.k=k;P.ttl='';Object.assign(P,o);deal()},ready,pages,inner,svg,sheets,wh,paper,item,HOW,step,draw,tpage,tpages,teach,cnt};
load(hs());
})();
