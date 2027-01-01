/* ---- 차근차근 지도: 우리나라·동아시아·세계 (자료 geo.json) ---- */
const GEO=/*@GEO@*/{};
const SEA='#bfe0f3',LAND='#e9efcf',EDGE='#8fae74';
const PAT=(rs,X,Y)=>rs.map(r=>'M'+r.map(p=>X(p[0],p[1]).toFixed(1)+' '+Y(p[0],p[1]).toFixed(1)).join('L')+'z').join('');
let GID=0;
/* 이름표: {n,x,y,z,c,f(바탕),k,q(물음표로 가렸다가 보임)} */
function TAG(n,x,y,z,o={}){const w=tw(n,z)+z*.6,h=z*1.35,c=o.q?C.pink:o.c||C.brown;return (o.q?G(R(x-w/2,y-h/2,w,h,h*.36,'#fff',C.pink,5)+T(x,y,'?',z,{c}),0,0,o.k):'')+G((o.f===null?'':R(x-w/2,y-h/2,w,h,h*.36,o.f||'#ffffffe6',o.q?C.pink:null,5))+T(x,y,n,z,{c}),o.k)}
const SPOT=(x,y,k,c,r)=>G(`<circle cx="${x}" cy="${y}" r="${r||11}" fill="${c||C.pink}" stroke="#fff" stroke-width="4"/>`,k);
const KP={동해:[130.5,39.5],서해:[124.72,37.45],남해:[128.35,33.75],백두산:[128.08,41.99],설악산:[128.47,38.12],지리산:[127.73,35.34],한라산:[126.53,33.36],서울:[126.98,37.56],부산:[129.07,35.17],독도:[131.87,37.24],울릉도:[130.87,37.5],제주도:[126.55,33.38],온성:[129.99,42.98],마라도:[126.27,33.12],비단섬:[124.22,39.82],평양:[125.75,39.03],대전:[127.38,36.35],광주:[126.85,35.16],대구:[128.6,35.87],강릉:[128.88,37.75],인천:[126.65,37.46]};
const RG={태백산맥:[[127.45,39.3],[128.05,38.6],[128.45,38.05],[128.75,37.5],[129,36.95],[129.1,36.3],[129.15,35.6]],소백산맥:[[128.85,36.98],[128.3,36.8],[127.95,36.45],[127.8,35.95],[127.65,35.4],[127.3,35.1]],낭림산맥:[[126.95,41.3],[126.85,40.5],[126.85,39.7],[127.1,39.35]],함경산맥:[[127.6,40.45],[128.4,40.8],[129.05,41.3],[129.6,42.1]]};
/* 우리나라: v 'all'(온 나라)·'s'(남쪽을 크게) · lab [{n,at,k,dx,dy,dot,q,c,z}] at은 KP 이름이나 [경도,위도] · sea 바다 이름 목록(또는 {n,k,q}) · ranges/rk 산맥 · riv/rvk 강 · ring [{at,r,k}] · ter 영해 차례 · ar [{f,t,k}] · dots 지역별 점 · tone 동서 높낮이 */
B.kor=b=>{const s0=b.v==='s',bx=b.box||(s0?[125.2,132.3,32.95,38.75]:[123.7,132.5,32.8,43.25]),H=b.H||600,U=H/(bx[3]-bx[2]),kx=s0?.806:.788,W=(bx[1]-bx[0])*kx*U,X=l=>(l-bx[0])*kx*U,Y=(l,a)=>(bx[3]-a)*U,XY=a=>{const p=typeof a==='string'?(s0&&{동해:[130.7,37.95],서해:[125.62,37.0],남해:[127.9,33.7]}[a])||KP[a]:a;return [X(p[0]),Y(0,p[1])]},id='kr'+(GID++),d=PAT(GEO.K,X,Y),nz=b.z||34,[dx,dy]=XY('독도');
 let s=`<clipPath id="${id}">${R(0,0,W,H,20)}</clipPath><g clip-path="url(#${id})">`+R(0,0,W,H,0,SEA)+(b.far!==false?P(PAT([...(GEO.E.cn||[]),...(GEO.E.ru||[]),...(GEO.E.jp||[])],X,Y),'#c9c6bb',2,'#e6e3d8'):'');
 if(b.ter!=null)s+=G(P(d,'#7fb7e0',U*.4,'#7fb7e0')+`<circle cx="${dx}" cy="${dy}" r="${U*.2}" fill="#7fb7e0"/>`,b.ter);
 s+=P(d,EDGE,6)+P(d,b.land||LAND,1.6,b.land||LAND);
 if(b.tone!=null)s+=`<clipPath id="${id}l"><path d="${d}"/></clipPath><linearGradient id="${id}g" x1="0" x2="1"><stop offset=".15" stop-color="#b7d99a"/><stop offset=".55" stop-color="#ecdc96"/><stop offset=".9" stop-color="#c98a4f"/></linearGradient>`+G(`<path d="${d}" fill="url(#${id}g)"/>`,b.tone);
 (b.ranges||[]).forEach(n=>{const q=RG[n].map(p=>XY(p));s+=G(P('M'+q.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L'),'#a9673a',U*.2,'none',' opacity=".6"'),b.rk)});
 (b.riv||[]).forEach(n=>s+=G(GEO.R[n].map(r=>P('M'+r.map(p=>XY(p).map(v=>v.toFixed(1)).join(' ')).join('L'),'#3d8fd1',U*.075)).join(''),b.rvk&&b.rvk[n]!=null?b.rvk[n]:typeof b.rvk==='number'?b.rvk:0));
 s+=`<circle cx="${dx}" cy="${dy}" r="${U*.045}" fill="#8f7a5a"/></g>`+R(0,0,W,H,20,'none','#9fbccb',5);
 (b.sea||['동해','서해','남해']).forEach(q=>{const o=typeof q==='string'?{n:q}:q,[x,y]=XY(o.n);s+=o.q?TAG(o.n,x,y,nz*1.1,{q:1,k:o.k}):T(x,y,o.n,nz*1.1,{c:'#2c6a94',k:o.k})});
 if(b.dots)for(const [x,y] of b.dots)s+=`<circle cx="${X(x)}" cy="${Y(0,y)}" r="${U*.085}" fill="${C.pink}" stroke="#fff" stroke-width="2"/>`;
 (b.ring||[]).forEach(q=>{const [x,y]=XY(q.at);s+=`<circle cx="${x}" cy="${y}" r="${(q.r||.35)*U}" fill="none" stroke="${C.pink}" stroke-width="9"${K(q.k)}/>`});
 (b.ar||[]).forEach(a=>{const p=XY(a.f),q=XY(a.t);s+=G(AR(p[0],p[1],q[0],q[1],C[a.c||'pink'],13),a.k)});
 (b.lab||[]).forEach(q=>{const [x,y]=XY(q.at||q.n),z=q.z||nz;if(q.dot!==0)s+=SPOT(x,y,q.q?0:q.k,q.c&&C[q.c]);s+=TAG(q.n,Math.max(tw(q.n,z)*.5+z*.4,Math.min(W-tw(q.n,z)*.5-z*.4,x+(q.dx||0))),y+(q.dy!=null?q.dy:z*1.15),z,{k:q.k,q:q.q,c:q.c&&C[q.c]})});
 return {w:W+4,h:H+4,s,fz:nz}};
/* 동아시아: lab [{n,k,q}] 나라·바다 이름 */
const EP={중국:[114.5,35],일본:[138.3,38.4],러시아:[137.5,48.6],몽골:[110.9,46.6],대한민국:[127.9,35.6],태평양:[144.2,30.4],동해:[133.8,40.6],서해:[123.4,35.6]};
B.east=b=>{const H=600,bx=[108,150,25,50],U=H/25,kx=.8,W=42*kx*U,X=l=>(l-108)*kx*U,Y=(l,a)=>(50-a)*U,id='ea'+(GID++),c={cn:'#f3dfb4',ru:'#e4dbea',mn:'#f0d6cf',jp:'#d9e6c4',x:'#ece8dd'};let s=`<clipPath id="${id}">${R(0,0,W,H,20)}</clipPath><g clip-path="url(#${id})">`+R(0,0,W,H,0,SEA);for(const k in c)s+=P(PAT(GEO.E[k]||[],X,Y),'#b9ac93',2,c[k]);s+=P(PAT(GEO.K,X,Y),'#b03a56',5)+P(PAT(GEO.K,X,Y),'#ec7f97',1.6,'#ec7f97')+`<circle cx="${X(131.87)}" cy="${Y(0,37.24)}" r="5" fill="#b03a56"/></g>`+R(0,0,W,H,20,'none','#9fbccb',5);
 (b.lab||[]).forEach(q=>{const [x,y]=EP[q.n].map((v,i)=>i?Y(0,v):X(v)),sea=/해$|양$/.test(q.n);s+=q.q?TAG(q.n,x,y,42,{q:1,k:q.k}):sea?T(x,y,q.n,42,{c:'#2c6a94',k:q.k}):q.n==='대한민국'?TAG(q.n,x-20,y+44,42,{c:C.pink,k:q.k}):T(x,y,q.n,42,{c:C.brown,k:q.k})});return {w:W+4,h:H+4,s,fz:42}};
/* 세계 지도: cc 대륙 색 · lab 이름 [{n,k,q}] · hlc 도드라지게 할 대륙 · na 나라 [{c,n,k,q}] · grid {k,la:[…],lo:[…],t:1 숫자} · pt [{lo,la,n,k}] · eq 적도 차례 · pm 본초 자오선 차례 */
const CC={as:'#f2c667',eu:'#97c376',af:'#eda469',na:'#e88a7d',sa:'#69b996',oc:'#c19ad8',an:'#eef3f7'};
const WP={아시아:[92,46],유럽:[17,53],아프리카:[19,8],북아메리카:[-103,46],남아메리카:[-59,-13],오세아니아:[135,-25],남극:[60,-74],태평양:[-148,2],대서양:[-35,24],인도양:[78,-22],북극해:[2,76],남극해:[-60,-62]},OCN=['태평양','대서양','인도양','북극해','남극해'];
const CO={kr:'대한민국'};
B.world=b=>{const u=3.34,W=360*u,top=84,bot=-(b.bot||84),H=(top-bot)*u,X=l=>(l+180)*u,Y=(l,a)=>(top-a)*u,id='wd'+(GID++);let s=`<clipPath id="${id}">${R(0,0,W,H,18)}</clipPath><g clip-path="url(#${id})">`+R(0,0,W,H,0,SEA);
 for(const k in GEO.W)s+=P(PAT(GEO.W[k],X,Y),'#ffffffcc',1.4,b.cc===0?LAND:CC[k],b.hlc&&!b.hlc.includes(k)?' opacity=".35"':'');
 if(b.hc)s+=P(PAT(GEO.W[b.hc.c],X,Y),C.pink,5,'none',K(b.hc.k));
 (b.na||[]).forEach(q=>{const rs=q.c==='kr'?[...GEO.C.kr,...GEO.C.kp]:GEO.C[q.c];s+=G(P(PAT(rs,X,Y),'#a8284a',2,C.pink)+(q.c==='ru'?P(PAT(rs,l=>X(l-360),Y),'#a8284a',2,C.pink):'')+(q.c==='kr'?`<circle cx="${X(127.5)}" cy="${Y(0,37)}" r="21" fill="none" stroke="${C.pink}" stroke-width="6"/>`:''),q.sk)});
 const g=b.grid;if(g){let q='';(g.la||[-60,-30,0,30,60]).forEach(a=>q+=Ln(0,Y(0,a),W,Y(0,a),a===0?C.pink:'#4a6fa5',a===0?4.5:2.4));s+=G(q,g.ka);q='';(g.lo||[-150,-120,-90,-60,-30,0,30,60,90,120,150]).forEach(a=>q+=Ln(X(a),0,X(a),H,a===0?C.pink:'#4a6fa5',a===0?4.5:2.4));s+=G(q,g.ko)}
 if(b.eq!=null)s+=G(Ln(0,Y(0,0),W,Y(0,0),C.pink,7),b.eq);if(b.pm!=null)s+=G(Ln(X(0),0,X(0),H,C.pink,7),b.pm);
 if(b.half)s+=G(R(0,b.half==='n'?0:Y(0,0),W,b.half==='n'?Y(0,0):H-Y(0,0),0,C[b.hcol||'gold'],null,0,' opacity=".22"'),b.hk);if(b.ew)s+=G(R(b.ew==='e'?X(0):0,0,W/2,H,0,C.blue,null,0,' opacity=".2"'),b.ek);
 s+='</g>'+R(0,0,W,H,18,'none','#9fbccb',5);
 if(g&&g.t){(g.la||[-60,-30,0,30,60]).forEach(a=>s+=T(W+12,Y(0,a),Math.abs(a)+'°',35,{a:'start',c:a===0?C.pink:'#2f5488',k:g.ka}));(g.lo||[-120,-60,0,60,120]).forEach(a=>{if(a%60===0||g.lo)s+=T(X(a),H+26,Math.abs(a)+'°',33,{c:a===0?C.pink:'#2f5488',k:g.ko})})}
 (b.pt||[]).forEach(p=>{const x=X(p.lo),y=Y(0,p.la);s+=G(`<circle cx="${x}" cy="${y}" r="15" fill="${C.pink}" stroke="#fff" stroke-width="5"/>`+(p.n?TAG(p.n,x+(p.dx||0),y-(p.dy!=null?p.dy:44),36,{c:C.pink}):''),p.k)});
 (b.lab||[]).forEach(q=>{const a=q.at||WP[q.n],x=X(a[0]),y=Y(0,a[1]);s+=q.q?TAG(q.n,x,y,36,{q:1,k:q.k}):OCN.includes(q.n)?T(x,y,q.n,36,{c:'#1f5c86',k:q.k}):TAG(q.n,x,y,36,{k:q.k,f:'#ffffffc9'})});
 return {w:W+(g&&g.t?84:6),h:H+(g&&g.t?50:4),s,fz:30}};
/* 지구본: lon·lat 가운데, la·lo 줄 */
B.globe=b=>{const Rr=b.R||270,l0=(b.lon!=null?b.lon:125)*Math.PI/180,f0=(b.lat!=null?b.lat:18)*Math.PI/180,c=Rr+12,pj=(l,a)=>{l=l*Math.PI/180-l0;a=a*Math.PI/180;const x=Math.cos(a)*Math.sin(l),y=Math.cos(f0)*Math.sin(a)-Math.sin(f0)*Math.cos(a)*Math.cos(l),z=Math.sin(f0)*Math.sin(a)+Math.cos(f0)*Math.cos(a)*Math.cos(l);return [x,y,z]},id='gb'+(GID++);
 let s=`<clipPath id="${id}"><circle cx="${c}" cy="${c}" r="${Rr}"/></clipPath><radialGradient id="${id}g" cx=".38" cy=".32" r=".75"><stop stop-color="#d9f0fb"/><stop offset="1" stop-color="#7fbde0"/></radialGradient><circle cx="${c}" cy="${c}" r="${Rr}" fill="url(#${id}g)"/><g clip-path="url(#${id})">`;
 for(const k in GEO.W)GEO.W[k].forEach(r=>{const q=[];r.forEach((p,i)=>{const n=r[(i+1)%r.length],m=Math.max(1,Math.ceil(Math.hypot(n[0]-p[0],n[1]-p[1])/6));for(let t=0;t<m;t++)q.push(pj(p[0]+(n[0]-p[0])*t/m,p[1]+(n[1]-p[1])*t/m))});if(!q.some(p=>p[2]>0))return;s+=P('M'+q.map(p=>{let [x,y,z]=p;if(z<0){const h=Math.hypot(x,y)||1;x=x/h*1.02;y=y/h*1.02}return (c+x*Rr).toFixed(1)+' '+(c-y*Rr).toFixed(1)}).join('L')+'z','#fff',1,b.cc===0?'#cfe0a8':CC[k])});
 const line=(fn,a,z,col,w,k)=>{let d='',on=0;for(let t=a;t<=z;t+=3){const [x,y,q]=fn(t);if(q>0){d+=(on?'L':'M')+(c+x*Rr).toFixed(1)+' '+(c-y*Rr).toFixed(1);on=1}else on=0}return P(d,col,w,'none',K(k))};
 (b.la||[]).forEach(a=>s+=line(t=>pj(t,a),-180,180,a===0?C.pink:'#33619c',a===0?7:3.5,b.ka));(b.lo||[]).forEach(a=>s+=line(t=>pj(a,t),-90,90,a===0?C.pink:'#33619c',a===0?7:3.5,b.ko));
 s+=`</g><circle cx="${c}" cy="${c}" r="${Rr}" fill="none" stroke="#5f93b8" stroke-width="5"/>`;(b.pt||[]).forEach(p=>{const [x,y]=pj(p.lo,p.la);s+=G(`<circle cx="${c+x*Rr}" cy="${c-y*Rr}" r="13" fill="${C.pink}" stroke="#fff" stroke-width="4"/>`+(p.n?TAG(p.n,c+x*Rr+(p.dx||0),c-y*Rr+(p.dy!=null?p.dy:44),38,{c:C.pink}):''),p.k)});
 return {w:c*2,h:c*2,s,fz:38}};
/* 나라 하나의 모양 */
B.ctry=b=>{const rs=(b.c==='kr'?[...GEO.K]:GEO.C[b.c]).map(r=>b.c==='ru'||b.c==='nz'?r.map(p=>[p[0]<-60?p[0]+360:p[0],p[1]]):r),big=b.c==='us'?rs.filter(r=>r[0][0]>-130&&r[0][1]<50):rs,P0=big.flat(),x0=Math.min(...P0.map(p=>p[0])),x1=Math.max(...P0.map(p=>p[0])),y0=Math.min(...P0.map(p=>p[1])),y1=Math.max(...P0.map(p=>p[1])),kx=Math.cos((y0+y1)/2*Math.PI/180),S=b.S||360,u=b.u||Math.min(S/((x1-x0)*kx),S/(y1-y0)),w=(x1-x0)*kx*u,h=(y1-y0)*u,BW=b.u?w:S,BH=b.u?h:S,ox=(BW-w)/2,oy=(BH-h)/2;
 return {w:BW+(b.pad||0)*2,h:BH+(b.n?66:0),s:(d=>P(d,'#7a5a46',b.c==='kr'?6:3,C[b.f]||b.f||'#f2c667')+(b.c==='kr'?P(d,C[b.f]||b.f||'#f2c667',1.6,C[b.f]||b.f||'#f2c667'):''))(PAT(big,l=>(b.pad||0)+ox+(l-x0)*kx*u,(l,a)=>oy+(y1-a)*u))+(b.n?T(BW/2+(b.pad||0),BH+40,b.n,b.nz||46,{c:C.brown,k:b.nk}):''),fz:46}};
/* 영토·영해·영공 단면: ks={land,sea,air}, q 물음표 */
B.sect=b=>{const W=1500,H=560,ks=b.ks||{},L=(n,x,y,k,q)=>TAG(n,x,y,64,{k,q:b.q===n,c:C.brown});let s=R(0,0,W,H,22,'#e6f3fb');const box=(x,w,y,h,c,k)=>R(x,y,w,h,0,c,null,0,K(k));
 s+=box(300,820,0,330,'#ffe9a8',ks.air)+R(0,360,W,200,0,'#8cc7ea')+box(300,820,360,200,'#4f9fd6',ks.sea);s+=P('M470 560V330Q560 250 640 290Q720 190 800 260Q900 290 950 340V560z','#7a8f5a',5,'#a9c987')+box(470,480,556,0,'none');if(ks.land!=null||1)s+=G(P('M470 560V330Q560 250 640 290Q720 190 800 260Q900 290 950 340V560z',C.pink,10),ks.land);
 s+=[300,1120].map(x=>Ln(x,0,x,H,C.brown,5,' stroke-dasharray="16 14"'+K(ks.sea))).join('')+SPR('plane',705,110,190,90)+SPR('ship',1040,380,120,80)+SPR('house',700,350,90,80);
 s+=L('영토',710,455,ks.land)+L('영해',385,455,ks.sea)+L('영공',470,90,ks.air);if(b.d!=null)s+=G(AR(960,520,1112,520,C.pink,9)+AR(1112,520,960,520,C.pink,9)+TAG('12해리',1215,520,44,{c:C.pink}),b.d);return {w:W,h:H,s:`<clipPath id="sec">${R(0,0,W,H,22)}</clipPath><g clip-path="url(#sec)">${s}</g>`+R(0,0,W,H,22,'none','#9fbccb',5),fz:50}};
/* 땅의 옆모습: 서쪽은 낮고 동쪽은 높음 */
B.prof=b=>{const W=1300,H=420;let s=R(0,0,W,H,20,'#eaf5fb')+R(0,340,190,80,0,'#8cc7ea')+R(1150,340,150,80,0,'#4f9fd6')+P('M180 420V345Q420 335 560 305Q700 290 800 220Q880 190 930 120L985 70L1030 130Q1080 190 1120 300L1155 345V420z','#7a6a45',5,'#b9cf8f')+P('M930 120L985 70L1030 130Q1080 190 1120 300L1155 345V420H800V220Q880 190 930 120z',null,0,'#c89a62');
 s+=T(95,385,'서해',44,{c:'#1f5c86'})+T(1228,385,'동해',44,{c:'#fff'})+(b.river!=null?G(P('M905 168Q760 270 560 322Q380 344 186 352','#2f86cb',13)+AR(420,300,260,318,'#2f86cb',11),b.river):'')+(b.lab!==false?TAG('낮은 들',390,270,44,{k:b.k1,c:'#2f7a4e'})+TAG('높은 산',985,40,44,{k:b.k2,c:'#8a4a1e'}):'');return {w:W,h:H,s:`<clipPath id="prf">${R(0,0,W,H,20)}</clipPath><g clip-path="url(#prf)">${s}</g>`+R(0,0,W,H,20,'none','#9fbccb',5),fz:44}};
