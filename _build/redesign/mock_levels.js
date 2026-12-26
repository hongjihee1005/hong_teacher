const GL='#8FA0B2',L_=(x,y,w,n,g)=>Array.from({length:n},(_,i)=>ln(x,y+g*i,w,GL)).join('');
const st=(x,y,t,z,c=INK,b=700,a='start')=>T(x,y,t,z,c,a,b);
/* 빈칸이 든 글 : [이름] 자리는 밑줄. 낱말마다 줄을 바꿈 */
const gap=(t,x,y,w,z,lh=2.05,show=0)=>{const tk=[];t.split(' ').forEach(q=>tk.push(q.split(/(\[[^\]]+\])/).filter(Boolean)));let X=x,Y=y,o='';const sp=z*.3,wd=q=>q[0]==='['?z*4:tw(q,z);for(const q of tk){const n=q.reduce((a,b)=>a+wd(b),0);if(X>x&&X+n>x+w){X=x;Y+=z*lh}for(const b of q){const m=wd(b);if(b[0]==='['){o+=ln(X+.3,Y+z*.26,m-.6,'#5F7388')+(show?T(X+m/2,Y,b.slice(1,-1),z,'#C8362D'):'')}else o+=st(X,Y,b,z);X+=m}X+=sp}return[o,Y]};
/* 수평대 그림 : 왼쪽·오른쪽 물체의 [거리, 크기] */
const beam=(x,y,k,a,b,t=0)=>{const c=(d,s)=>d===null?'':`<rect x="${d-s/2}" y="${-7-s}" width="${s}" height="${s}" rx="1.200" fill="${s>9?'#E0574A':'#F2B632'}" stroke="#22314A" stroke-width=".6"/>`;return`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-5L-6 8H6z" fill="#3E7FA8" stroke="#22314A" stroke-width=".6" stroke-linejoin="round"/><g transform="rotate(${t})"><rect x="-34" y="-7" width="68" height="2.600" rx=".8" fill="#D9A55F" stroke="#22314A" stroke-width=".6"/>${[-28,-21,-14,-7,7,14,21,28].map(q=>`<path d="M${q}-7v2.600" stroke="#22314A" stroke-width=".4"/>`).join('')}${c(...a)}${c(...b)}</g></g>`};
const N1=[['힘','물체를 밀거나 당기는 것'],['무게','물체의 무거운 정도'],['수평','어느 쪽으로도 기울지 않은 상태'],['저울','물체의 무게를 재는 도구'],['지레','막대를 받침대에 걸쳐 물체를 들어 올리는 도구'],['빗면','비스듬히 기울어진 면']];
/* 1. 낱말 책 : 한 쪽에 낱말 하나 */
const W1=(w,h,p,m,n)=>{const ph=w*9/16,x=6.5,W=w-13;return pic(p,0,0,w,0)+T(x,ph+13.5,p.w,Math.min(11,W*.8/tw(p.w,1)),K.d,'start',800)+T(w-x,ph+12.5,n,3.2,K.m,'end')+say(m,x,ph+17.5,W,15,5,INK,1.42,'','start',1)+st(x,ph+38.5,'내 말로 뜻을 써요',4,K.m)+L_(x,ph+48.5,W,2,9.5)};
/* 2. 개념 책 : 왼쪽 원리, 오른쪽 내가 정리 */
const N2=[{t:'무게와 힘',a:1,s:'무거운 물체를 들 때는 가벼운 물체를 들 때보다 힘이 더 많이 들어요.',g:['가벼운 물체를 들 때는 힘이 [적게] 들어요.','무거운 물체를 들 때는 힘이 [많이] 들어요.'],q:'힘이 많이 들었던 때는?'},
 {t:'수평 잡기',d:1,s:'무거운 물체를 받침점에 더 가까이 놓으면 수평을 잡을 수 있어요.',g:['무게가 같으면 받침점에서 [같은] 거리에 놓아요.','무게가 다르면 무거운 물체를 받침점에 더 [가까이] 놓아요.'],q:'어른과 시소를 탈 때 어른은 어디에 앉을까요?'},
 {t:'도구와 힘',a:5,s:'지레나 빗면을 쓰면 무거운 물체를 작은 힘으로 들어 올릴 수 있어요.',g:['지레는 막대를 [받침대]에 걸쳐서 써요.','빗면은 [비스듬한] 면을 따라 물체를 올려요.'],q:'우리 둘레에서 빗면을 찾아요'}];
const P2=(w,h,c,n)=>{const ph=w*9/16,x=7,W=w-14,y=27;return R(0,0,w,h,0,K.b)+T(x,18,c.t,Math.min(9.5,W/tw(c.t,1)),K.d,'start',800)+(c.d?R(0,y,w,ph,0,'#fff')+beam(w/2,y+15,.78,[-21,8],[21,8])+beam(w/2,y+34,.78,[-14,11],[28,7]):pic(c.a===5?{...item(6),a:'town; incline@250'}:item(c.a),0,y,w,0))+say(c.s,x,y+ph+4,W,28,5.1,INK,1.46,'','both',.86)+T(w-x,h-5,n,3,K.m,'end')};
const Q2=(w,h,c,n,sh)=>{const x=7,W=w-14;let y=18,s=st(x,y,'빈칸을 채워 정리해요',5,K.d)+T(w-x,h-3.500,n,3,K.m,'end');y+=10;for(const g of c.g){const[o,Y]=gap(g,x,y,W,4.7,1.8,sh);s+=o;y=Y+11.5}const r=fitT(c.q,W,14,5,1.35),k=r.l.length;y=Math.max(y,k>1?70:73);r.l.forEach((l,i)=>s+=st(x,y+i*r.z*1.35,l,r.z,K.d));return s+L_(x,88,W,2,10)};
const S2=o=>o;
/* 3. 한 장 활동지 : 수업 흐름대로 */
const C3=sh=>{const x=17,W=176;let s=T(x,24,'수평 잡기',11,K.d,'start',800)+st(x,31.5,tag()+', '+cur.u,4.3,K.m)+st(112,31.5,`${P.g}학년`,4.4,K.d)+ln(124,32.3,11,K.m)+st(136.500,31.5,'반',4.4,K.d)+st(146,31.5,'이름',4.4,K.d)+ln(156.500,32.3,36.500,K.m);
 const h=(y,n,t)=>T(x,y,n,7.200,K.m,'start',800)+st(x+8,y-.4,t,5.400,K.d);
 s+=h(47,1,'먼저 생각해요')+st(x+8,57,'무게가 다른 두 물체로 수평을 잡을 수 있을까요?',4.900)+L_(x+8,69,W-8,1,0);
 s+=h(84,2,'살펴본 것을 그려요');const c=(W-8-8)/2;[['무게가 같을 때',[null,8],[null,8]],['무게가 다를 때',[null,11],[null,7]]].forEach((q,i)=>{const X=x+8+i*(c+8);s+=st(X,93.500,q[0],4.600,K.m)+R(X,97,c,41,1.6,'#fff',`stroke="${K.s}" stroke-width=".5"`)+beam(X+c/2,127,1.02,q[1],q[2]);if(sh){}});
 s+=h(153,3,'빈칸을 채워 정리해요');let y=164;for(const g of N2[1].g){const[o,Y]=gap(g,x+8,y,W-8,4.900,2.05,sh);s+=o;y=Y+12.500}
 s+=h(194,4,'오늘 배운 것을 내 말로 써요')+L_(x+8,207,W-8,3,11.500);
 s+=h(246,5,'스스로 확인해요');['수평이 무엇인지 말할 수 있어요.','수평을 잡는 방법을 말할 수 있어요.'].forEach((t,i)=>{const Y=256.500+i*10;s+=st(x+8,Y,t,4.800);['잘해요','보통이에요','더 배울래요'].forEach((q,j)=>{const X=[118,138,165][j];s+=`<circle cx="${X}" cy="${Y-1.600}" r="1.900" fill="#fff" stroke="${K.m}" stroke-width=".45"/>`+st(X+3.300,Y,q,4,'#4A5568')})});
 return s+T(193,286,wrt,3,'#5A6676','end',400)};
window.MOCK=async()=>{BKTEST.set('3-sci-1-1','mini',{bw:0});const w=74.25,h=105,ix=[0,1,2,3,5,6],it=N1.map((m,i)=>item(ix[i]));const cv=(t)=>{P.ttl='힘과 우리 생활';const r=PG.mini.c(w,h).replace('1학기 과학<','1학기 과학 '+t.slice(-4)+'<');P.ttl='';return r},bk=()=>PG.mini.b(w,h);
 const F1=()=>[cv('힘과 우리 생활 낱말 책'),...it.map((p,i)=>W1(w,h,p,N1[i][1],i+1)),bk()],F2=()=>[cv('힘과 우리 생활 개념 책'),...N2.flatMap((c,i)=>[P2(w,h,c,i*2+1),Q2(w,h,c,i*2+2)]),bk()];
 const cell=(b,x,y)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${R(0,0,w,h,0,'#fff')}${b}</svg>`;
 const land=G=>{let s='';const q=(b,x,y,r)=>`<g transform="translate(${r?x+w:x} ${r?y+h:y})${r?' rotate(180)':''}"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg></g>`;[7,0,1,2].forEach((k,i)=>s+=q(G[k],i*w,h));[6,5,4,3].forEach((k,i)=>s+=q(G[k],i*w,0,1));return s+`<path d="M${w} 0V210M${2*w} 0V210M${3*w} 0V210M0 105H${w}M${3*w} 105H297" ${DASH}/><path d="M${w} 105H${3*w}" stroke="#1B2436" stroke-width=".9"/>`};
 const o={},all=await ready(()=>{const a=F1(),b=F2();return{v1:a.map((q,i)=>cell(q,(i%4)*78,(i>>2)*109)).join(''),v2:[[0],[1,2],[3,4],[5,6]].map((g,r)=>g.map((k,j)=>cell(b[k],[0,78.25,0,152.5][r]+j*w,r<2?0:110)).join('')).join(''),p1:land(a),p2:land(b),c:C3()}});
 o['1']=svg(all.v1,308,214);o['2']=svg(all.v2,301,215);o['3']=svg(R(0,0,210,297,0,'#fff')+all.c,210,297);o.pdf=`<section class=l>${svg(all.p1,297,210)}</section><section class=l>${svg(all.p2,297,210)}</section><section class=p>${svg(all.c,210,297)}</section>`;return o};
