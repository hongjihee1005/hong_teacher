/* ───────── 입체 실험대: 식물의 생활 ─────────
   값·차례는 data.js 그대로, 물체의 모양과 움직임만 여기서 그림. 잎의 테두리·잎맥은 draw.js의 lshape·lveins(교과서 버전 앱과 같은 모양)를 그대로 씀.
   공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md) */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 /* 잎 여섯 장의 자리: 넓은 화면은 기록 칸과 같은 차례로 한 줄(n3=0), 좁은 화면·작은 그림은 세 장씩 두 줄(n3=1) */
 const LU=.0118,LX=(i,n3)=>n3?[(i%3-1)*1.72,(i<3?-1:1)*.98]:[[-2.53,-1.06,-.1,.78,1.93,2.95][i],0];
 const SPOT={c:[60,66]};
 function leafF(k,t,n3){const i=LEAFK.indexOf(k),[x,z]=LX(i,n3),u=t==='c'?[60,64]:LSP[LEAF[k].kind][t];
  if(t==='c')return{x,y:.05,z:z-.03,w:1.05,h:.96,pit:1.12};if(t==='v')return{x:x+(u[0]-60)*LU,y:.3,z:z+(u[1]-72)*LU+.22,w:1.3,h:.98,pit:1.12};
  return{x:x+(u[0]-60)*LU,y:.06,z:z+(u[1]-72)*LU,w:.62,h:.43,pit:.95}}
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),st=r.st||{},cur=UI.mq.cur,n3=narrow()?1:0;
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:no===4?'gearB':'gearA',on:has('gear')?1:0,fx:f};
  if(no===1){
   if(id==='sticker')return{k:'leaf',n3,loose:1,stk:has('sticker')?1:0,sheet:1,fx:f};
   if(id==='paper')return{k:'leaf',n3,loose:has('paper')?0:1,stk:1,paper:has('paper')?1:0,wait:has('paper')?0:1,fx:f};
   if(id==='pred')return{k:'sort',two:1,n3,c:null,a:null,b:null,fx:''};
   if(id==='shape'||id==='edge'||id==='stalk'||id==='vein'){const t={shape:'c',edge:'e',stalk:'s',vein:'v'}[id],D=UI.draft[s.rows[0]],pick=D&&D.f&&D.f.some(x=>x!=null),all=rowReady(s.rows[0])&&!f&&(pick||rowDone(s.rows[0])||id==='shape');
    const o={k:'leaf',n3,stk:1,paper:1,fx:f};if(!cur||all)return o;o.on=cur;o.t=t;o.head=LN(cur);o.f=leafF(cur,t,n3);return o}
   if(id==='crit'){const c=cur;return{k:'sort',two:1,n3,c:c||null,a:c?critYes(c,'A'):null,b:c?critYes(c,'B'):null,sign:c?CRIT[c].t:'',fx:/^k/.test(f)?f:''}}
   if(id==='sort1'||id==='sort2'){const c=st[id==='sort1'?'c1':'c2'],F=sortRowF(id);return{k:'sort',n3,c:c||null,F:LEAFK.map((k,i)=>F&&F[i]!=null?F[i]:null),sign:c?CRIT[c].t:'',fx:''}}
   return{k:'leaf',n3:1,stk:1,paper:1,fx:'',half:n3?0:1}}
  if(no===2){
   if(id==='look'){const o={k:'hyac',fx:f},all=rowReady('bLook')&&!f;if(cur&&!all)o.f=HYF[cur];return o}
   if(id==='touch')return{k:'hyac',sq:f==='bt'?1:0,fx:f,f:f||r.seen.bt?HYF.bt:null};
   if(id==='cut'){const o={k:'cut',fx:f};if(cur&&(f||!rowReady('bIn')))o.f=CUTF[cur];return o}
   if(id==='press'){const n=/^bp/.test(f)?+f[2]+1:st.bp||0;return{k:'press',st:n,fx:/^bp/.test(f)?f:'',f:n>=1&&f!=='bp0'?{x:0,y:1.42,z:0,w:2.3,h:1.28,pit:.14}:null}}
   return{k:'hyac',fx:'',half:s.k==='concl'&&!n3?1:0}}
  if(no===3){
   if(id==='thick')return{k:'aloe',fx:f,rub:f==='as'?1:0,f:f==='as'||(!f&&cur==='as')?ALF.s:f==='ad'||cur==='ad'?ALF.d:null};
   if(id==='aedge')return{k:'aloe',fx:f,f:f||r.seen.ae?ALF.e:null};
   if(id==='acut')return{k:'acut',open:1,fx:f,f:f||r.seen.ac?{x:-.05,y:.62,z:.45,w:1.75,h:.82,pit:.36}:null};
   if(id==='atouch')return{k:'acut',open:1,tis:1,wet:r.seen.ah||f==='ah'?1:0,wipe:f==='ah'?1:0,gel:r.seen.at||f==='at'?1:0,poke:f==='at'?1:0,fx:f};
   return{k:'aloe',fx:'',half:s.k==='concl'&&!n3?1:0}}
  if(id==='surf')return{k:'lotus',fx:f,rub:f==='lh'?1:0,f:f==='le'||(!f&&cur==='le')?{x:LOX,y:.35,z:.1,w:1.7,h:1.0,pit:.5}:null};
  if(id==='drop'){const go=/^ld/.test(f)?+f[2]:0,n=st.ld||0;return{k:'lotus',cnt:go||n,go:go?1:0,dr:1,fx:go?f:''}}
  if(id==='tilt'){const on=r.seen.lt||f==='lt';return{k:'lotus',cnt:3,tilt:on?1:0,big:on?1:0,fx:f}}
  if(id==='shake'){const sh=st.sh||0,o={k:'lotus',big:sh===0?1:0,off:f==='ls'?1:0,fx:f};if(f==='lk'||r.seen.lk)o.f={x:LOX+1,y:.35,z:.95,w:1.5,h:.85,pit:.72};return o}
  return{k:'lotus',dr:s.k==='concl'?0:1,fx:'',half:s.k==='concl'&&!n3?1:0}}

 const LOX=-.55;
 /* 부레옥잠·알로에에서 가까이 볼 곳(장면을 만들 때 채움) */
 const HYF={bl:{x:0,y:2.8,z:.2,w:1.9,h:1.05,pit:.62},bs:{x:.1,y:1.98,z:.6,w:1.3,h:.64,pit:.18},br:{x:0,y:1.12,z:.2,w:1.7,h:.78,pit:.1},bt:{x:.5,y:2.02,z:.7,w:1.6,h:.8,pit:.2}};
 const CUTF={bx:{x:-1.35,y:.62,z:.2,w:1.2,h:.7,pit:.6},by:{x:.95,y:.4,z:.2,w:1.75,h:.72,pit:.75}};
 const ALF={d:{x:1.25,y:2.0,z:.1,w:1.2,h:.66,pit:.04},s:{x:.32,y:2.2,z:.9,w:1.3,h:.8,pit:.3},e:{x:.6,y:2.35,z:1,w:.85,h:.5,pit:.24}};

 const home=no=>[null,{k:'leaf',stk:1,paper:1,n3:1,ar:2.05,f:{x:0,y:.05,z:0,w:2.8,h:1.95,pit:1.0}},{k:'hyac',ar:2.05,f:{x:0,y:1.98,z:0,w:3,h:1.95,pit:.2}},{k:'aloe',ar:2.05,f:{x:0,y:2.0,z:0,w:3.4,h:2.0,pit:.16}},{k:'lotus',dr:1,ar:2.05,f:{x:.35,y:1.0,z:0,w:4,h:2.4,pit:.62}}][no];
 const G1=(n)=>({k:n===4?'gearB':'gearA',on:1,fx:''});
 const INTRO={
  '1sticker':()=>({k:'leaf',n3:1,loose:1,stk:1,sheet:1,fx:'sticker',p:.5}),'1paper':()=>({k:'leaf',n3:1,stk:1,paper:1}),'1look':()=>({k:'leaf',n3:1,stk:1,paper:1,on:'L5',t:'v',f:Object.assign(leafF('L5','v',1),{w:1.7,h:1.15})}),'1sort':()=>({k:'sort',n3:1,c:null,F:[null,null,null,null,null,null]}),
  '2gear':()=>G1(2),'2look':()=>({k:'hyac'}),'2cut':()=>({k:'cut',plain:1}),'2press':()=>({k:'press',st:1}),
  '3gear':()=>G1(3),'3look':()=>({k:'aloe'}),'3cut':()=>({k:'acut',open:0}),'3touch':()=>({k:'acut',open:0,tis:1,f:{x:.85,y:.35,z:.3,w:4.15,h:1.6,pit:.55}}),
  '4gear':()=>G1(4),'4surf':()=>({k:'lotus',rub:1,fx:'lh',p:.45,f:{x:LOX,y:.4,z:0,w:2.7,h:2.05,pit:.72}}),'4drop':()=>({k:'lotus',dr:1,hang:1,f:{x:LOX,y:1.0,z:-.1,w:3.0,h:2.4,pit:.66}}),'4tilt':()=>({k:'lotus',tilt:1,ask:1,f:{x:LOX+.3,y:.6,z:.1,w:3.6,h:2.3,pit:.7}})};
 function sheet(no,cap){const r=R();
  if(no===1){if(cap.indexOf('번호')===0)return{k:'leaf',n3:1,stk:1,paper:1,ar:1.5};const x=['sort1','sort2'].map(k=>r.rec[k]).find(q=>q&&q.ok&&q.c&&cap.indexOf(CRIT[q.c].t)===0);return x?{k:'sort',n3:1,c:x.c,F:x.f,ar:1.6}:null}
  if(no===2)return cap.indexOf('자른')===0?{k:'cut',nt:1}:cap.indexOf('물속')===0?{k:'press',st:2,p:1,ar:1.7,f:{x:0,y:1.55,z:0,w:2.7,h:1.62,pit:.14}}:{k:'hyac',ar:1.5};
  if(no===3)return cap==='알로에'?{k:'aloe',ar:1.4}:cap.indexOf('자른')===0?{k:'acut',open:1,nt:1,ar:2}:{k:'acut',open:1,tis:1,wet:1,ar:1.6,f:{x:3.55,y:.1,z:.55,w:1.15,h:.75,pit:.85}};
  return cap.indexOf('기울')===0?{k:'lotus',cnt:3,tilt:1,big:1,ar:1.9,f:{x:LOX,y:.45,z:.1,w:3.1,h:2.1,pit:.72}}:{k:'lotus',cnt:3,ar:1.9,f:{x:LOX,y:.45,z:.1,w:3.1,h:2.1,pit:.72}}}

 function make(K){const{T,G,M,std,phy,tint,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,beaker,arrow,magnifier,wood,at,cl,ease,sm,rnd,steel,dark,paperM,glass,glassIn,rim,edge,carton,FF}=K;
  const num=s=>s.match(/-?[\d.]+/g).map(Number),MK={},HP=Math.PI/2;
  /* ═════ 잎 ═════ : 테두리(lshape)를 따라 면을 만들고, 잎맥(lveins)을 색과 오목볼록으로 그림 */
  const COL={palm:['#4E9A3E','#2F7430'],ellipse:['#3F8B3C','#256A2C'],grass:['#7DB34B','#578F34'],feather:['#5DA044','#3B7C32'],ovate:['#4C9440','#2C6F2E'],lance:['#66A84C','#3F8238']};
  const NET={palm:1,ellipse:1,feather:1,ovate:1},LFS={};
  const outline=k=>{const S=lshape(LEAF[k].kind),n=num(S.d),P=[];for(let i=0;i<n.length;i+=2)P.push([n[i],n[i+1]]);return{S,P}};
  /* 잎 그림(잎 칸 좌표로 그림). bump면 높낮이용 */
  function paint(x,k,bump){const kind=LEAF[k].kind,{S,P}=LFS[k]||outline(k),path=new Path2D(S.d),V0=(lveins(kind,S).match(/ d="[^"]+"/g)||[]).map(t=>t.slice(4,-1)),c=COL[kind];
   x.save();if(bump){x.fillStyle='#909090';x.fillRect(-20,-20,170,190)}else{x.fillStyle=c[0];x.fillRect(-20,-20,170,190);}
   if(!bump){const g=x.createRadialGradient(60,60,4,60,64,62);g.addColorStop(0,'rgba(190,225,120,.20)');g.addColorStop(1,'rgba(10,50,15,.26)');x.fillStyle=g;x.fillRect(-20,-20,170,190);
    for(let i=0;i<260;i++){x.fillStyle=i%2?'rgba(20,60,20,.05)':'rgba(210,235,150,.06)';x.beginPath();x.arc(rnd(i,1)*130-5,rnd(i,2)*150-5,1+rnd(i,3)*5,0,7);x.fill()}}
   x.lineCap='round';x.lineJoin='round';
   if(NET[kind]){/* 잔 그물 */x.strokeStyle=bump?'rgba(40,40,40,.34)':'rgba(214,238,170,.26)';x.lineWidth=.42;const q=kind==='palm'?5:5.4;x.beginPath();for(let j=-2;j<32;j++)for(let i=-2;i<26;i++){const a=(n,m)=>[n*q+(m%2?q/2:0)+(rnd(n*31+m,5)-.5)*3,m*q*.86+(rnd(n*17+m,6)-.5)*3],A=a(i,j),B=a(i+1,j),C=a(j%2?i+1:i,j+1);x.moveTo(...B);x.lineTo(...A);if(rnd(i*7+j,8)>.25)x.lineTo(...C)}x.stroke()}
   else{const[bx,by]=S.base,[tx,ty]=S.tip,w=kind==='lance'?27:10.5;x.strokeStyle=bump?'rgba(40,40,40,.4)':'rgba(222,242,178,.34)';x.lineWidth=.5;x.beginPath();for(let q=-1;q<=1.001;q+=kind==='lance'?.1:.2){x.moveTo(bx,by-1);x.quadraticCurveTo(bx+q*w,(by+ty)/2,tx,ty+1)}x.stroke()}
   /* 굵은 잎맥: 옆에 그늘을 두고 밝은 선 */
   V0.forEach((d,i)=>{const p=new Path2D(d),main=NET[kind]?(kind==='palm'?i<1||/L/.test(d)&&!/ l/.test(d):i<1):Math.abs(i-(V0.length-1)/2)<.6,small=/ l/.test(d);const w=main?2.3:small?.8:1.35;
    if(bump){x.strokeStyle='#383838';x.lineWidth=w*1.2;x.stroke(p);return}
    x.strokeStyle='rgba(15,60,20,.30)';x.lineWidth=w+2.2;x.stroke(p);x.strokeStyle=main?'#D9EDB0':'#C4E199';x.lineWidth=w;x.stroke(p)});
   if(!bump){x.strokeStyle='rgba(24,66,22,.75)';x.lineWidth=1.3;x.stroke(path)}x.restore()}
  function leafGeo(k){const kind=LEAF[k].kind,{S,P}=LFS[k],pos=[],uv=[],idx=[],top=S.tip[1],bot=S.base[1],W=Math.max(...P.map(p=>Math.abs(p[0]-60)));
   const arch={palm:.05,ellipse:.13,grass:.10,feather:.10,ovate:.12,lance:.11}[kind],hy=(u,v)=>{const t=cl((v-top)/(bot-top)),d=(u-60)/W,a=Math.abs(d);
    let y=.03+arch*Math.sin(Math.PI*Math.pow(t,.9))*(1-.55*a*a)+(kind==='palm'?.05*Math.pow(Math.hypot(u-60,v-66)/50,2):0);y-=.028*Math.exp(-Math.pow(a*W/2.6,2))*(kind==='grass'?1.6:1);
    if(kind==='ellipse'||kind==='ovate')y+=.016*Math.cos((t*6-a*1.3)*Math.PI*2)*a*(1-a)*2.4;if(kind==='feather')y+=.02*Math.sin(v*.42+d*3)*a;y+=.012*Math.sin(u*.21+v*.13)*a;return Math.max(.012,y)};
   const add=(u,v)=>{pos.push((u-60)*LU,hy(u,v),(v-72)*LU);uv.push((u+10)/140,1-(v+5)/155);return pos.length/3-1};
   if(kind==='feather'){const n=61,C=5;for(let i=0;i<n;i++){const r=P[i],l=P[2*n-1-i];for(let j=-C;j<=C;j++){const e=j<0?l:r,q=Math.abs(j)/C;add(60+(e[0]-60)*q,118-104*i/(n-1)+(e[1]-(118-104*i/(n-1)))*q)}}
    const w=2*C+1;for(let i=0;i<n-1;i++)for(let j=0;j<w-1;j++){const a=i*w+j;idx.push(a,a+1,a+w,a+1,a+w+1,a+w)}}
   else{const cx=60,cy=kind==='palm'?66:(top+bot)/2,N=P.length,Q=9;add(cx,cy);for(let q=1;q<=Q;q++)for(let i=0;i<N;i++)add(cx+(P[i][0]-cx)*q/Q,cy+(P[i][1]-cy)*q/Q);
    for(let i=0;i<N;i++){const j=(i+1)%N;idx.push(0,1+j,1+i);for(let q=0;q<Q-1;q++){const a=1+q*N+i,b=1+q*N+j,c=a+N,d=b+N;idx.push(a,b,c,b,d,c)}}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+1];idx[i+1]=t}g.setIndex(idx);g.computeVertexNormals()}return{g,hy}}
  const petM=std('#6E9E48',{roughness:.6}),stkM=phy('#FFD23F',{roughness:.5});
  LEAFK.forEach(k=>{LFS[k]=outline(k);const F=LFS[k],m=(b)=>canvas(700,775,(x)=>{x.setTransform(5,0,0,5,50,25);paint(x,k,b)});const q=leafGeo(k);F.geo=q.g;F.hy=q.hy;
   F.mat=phy('#FFFFFF',{map:tex(m(0)),bumpMap:Object.assign(new T.CanvasTexture(m(1)),{anisotropy:4}),bumpScale:1.6,roughness:LEAF[k].kind==='ellipse'?.34:.5,clearcoat:LEAF[k].kind==='ellipse'?.4:.12,clearcoatRoughness:.4,side:T.DoubleSide,envMapIntensity:.8})});
  const numT={},numTex=n=>numT[n]||(numT[n]=tex(canvas(160,160,x=>{x.fillStyle='#FFD23F';x.fillRect(0,0,160,160);x.fillStyle='#33270A';x.font='800 112px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(String(n),80,86)})));
  /* 번호 붙임딱지 */
  function chip(n,r){const g=G();M(g,cyl(r,r,.012,40),stkM,0,.006,0);const f=M(g,new T.CircleGeometry(r*.93,36),new T.MeshStandardMaterial({map:numTex(n),roughness:.55}),0,.0135,0,1);f.rotation.x=-HP;const o=M(g,tor(r*.96,r*.03),std('#C99A12'),0,.012,0,1);o.rotation.x=HP;return g}
  /* 잎 하나. o.chip 붙임딱지 크기 배율 */
  function leaf(k,s){const g=G(),F=LFS[k],L=LEAF[k],m=M(g,F.geo,F.mat),b=F.S.base;
   if(L.st){const z=(b[1]-72)*LU,y=F.hy(60,b[1]-2),e=L.kind==='palm'?.5:.3;M(g,tube([[0,y+.012,z-.10],[0,y+.006,z],[.015,.045,z+e*.5],[.05,.035,z+e]],.026,18),petM);M(g,sph(.027,12),petM,.05,.035,z+e)}
   const p=STK[L.kind],c=chip(L.n,.125*(s||1));let cy=0;for(let i=0;i<=12;i++)for(let q=0;q<=2;q++)cy=Math.max(cy,F.hy(p[0]+Math.cos(i*.5236)*q*.0625*(s||1)/LU,p[1]+Math.sin(i*.5236)*q*.0625*(s||1)/LU));c.position.set((p[0]-60)*LU,cy+.008,(p[1]-72)*LU);g.add(c);g.userData={c,y:c.position.y,z:c.position.z};return g}
  const JIT=[[-.05,.1,.35],[-.06,-.06,-.3],[.05,-.1,.4],[-.06,.12,-.3],[.05,-.1,.25],[.05,.06,-.4]];
  const sheetM=std('#F4F6F8',{roughness:.7});
  function stkSheet(){const g=G();M(g,rbox(1.5,.03,1.1,.05),sheetM);return g}
  const slot=i=>[(i%3-1)*.44,(i<3?-.24:.24)];
  MK.leaf=()=>{const g=G(),L=LEAFK.map(k=>leaf(k)),pw=[M(g,box(7.15,.02,2.35),paperM({roughness:.95,emissiveIntensity:.12})),M(g,box(5.35,.02,4.05),paperM({roughness:.95,emissiveIntensity:.12}))],sh=stkSheet();L.forEach(l=>g.add(l));g.add(sh);
   /* 전체 모양: 테두리를 따라가는 선 */
   const trM=std('#FFC93C',{emissive:'#FFB400',emissiveIntensity:.7}),TR={},ring=M(g,tor(1,.03),trM,0,0,0,1);ring.rotation.x=HP;
   const trace=k=>TR[k]||(TR[k]=(()=>{const F=LFS[k],P=F.P,n=P.length,c=new T.CatmullRomCurve3(P.map(p=>new T.Vector3((p[0]-60)*LU,F.hy(p[0],p[1])+.02,(p[1]-72)*LU)),true),m=new T.Mesh(new T.TubeGeometry(c,n*2,.014,6,true),trM);g.add(m);return m})());
   /* 돋보기: 렌즈 속에 그 자리의 잎을 크게 그림 */
   const mg=magnifier(),lc=canvas(512,512,()=>{}),lt=tex(lc),ld=new T.Mesh(new T.CircleGeometry(.775,56),new T.MeshStandardMaterial({map:lt,roughness:.35,envMapIntensity:.5}));ld.position.z=-.02;mg.add(ld);g.add(mg);let lk='';
   const lens=k=>{if(lk===k)return;lk=k;const x=lc.getContext('2d'),[u,v]=LSP[LEAF[k].kind].v,z=512/38;x.setTransform(1,0,0,1,0,0);x.fillStyle='#FBFAF6';x.fillRect(0,0,512,512);x.save();x.setTransform(z,0,0,z,256-u*z,256-v*z);x.clip(new Path2D(LFS[k].S.d));paint(x,k,0);x.restore();const q=x.createRadialGradient(256,256,170,256,256,256);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(10,25,20,.32)');x.fillStyle=q;x.fillRect(0,0,512,512);lt.needsUpdate=true};
   const it=LEAFK.map(k=>({x:0,y:.08,z:0,w:1.05,h:.96,pit:1.12,n:LN(k),bx:[1.45,.3,1.75,.1]}));
   return{g,items:it,noItems:s=>!!s.on||s.loose,
    fit:s=>s.half?{x:4.15,y:0,z:0,w:7.3,h:2.05,pit:1.0}:s.n3?{x:s.sheet?.85:0,y:0,z:s.wait?-1.6:0,w:s.sheet?3.9:2.85,h:s.wait?3.7:1.95,pit:1.0}:{x:s.sheet?.95:0,y:0,z:s.wait?-1.1:0,w:s.sheet?4.7:3.85,h:s.wait?2.25:1.12,pit:1.0},
    pose(s,p){const q=s.fx?p:1,mv=s.fx==='paper'?q:1;ring.visible=false;
     L.forEach((l,i)=>{const[x,z]=LX(i,s.n3),j=JIT[i],o=s.loose?1:s.fx==='paper'?1-sm(q,.45,.95):0,up=s.fx==='paper'?Math.sin(cl(q/.98)*Math.PI)*.5:0;l.position.set(x+j[0]*o,(s.paper?.022:0)*sm(mv,.4,.6)+up,z+j[1]*o);l.rotation.y=j[2]*.35*o;
      it[i].x=x;it[i].z=z;if(it[i].hit)it[i].hit.position.set(x,.1,z);
      const c=l.userData.c;c.visible=!!s.stk||!!s.sheet;if(c.visible){let u=s.stk?(s.fx==='sticker'?sm(q,i*.12,i*.12+.32):1):0;const a=slot(i),sx=(s.n3?3.55:4.5)+a[0],sz=a[1],w=new T.Vector3(sx,.04,sz);l.updateMatrixWorld();l.worldToLocal(w);c.position.set(w.x*(1-u),w.y+(l.userData.y-w.y)*u+Math.sin(u*Math.PI)*.7,w.z+(l.userData.z-w.z)*u)}});
     sh.visible=!!s.sheet&&!(s.stk&&!s.fx);sh.position.set(s.n3?3.55:4.5,0,0);
     pw.forEach((m,i)=>{m.visible=i===(s.n3?1:0)&&(!!s.paper||!!s.wait);m.position.set(0,.011,s.wait?(s.n3?-3.6:-2.25):s.fx==='paper'?(s.n3?-3.6:-2.25)*(1-sm(q,.05,.6)):0)});
     for(const k in TR)TR[k].visible=false;const k=s.on;if(k&&s.t==='c'){const m=trace(k),i=LEAFK.indexOf(k);m.visible=true;m.position.copy(L[i].position);const n=m.geometry.index.count;m.geometry.setDrawRange(0,Math.floor(cl(q*1.25)*n/6)*6)}
     mg.visible=!!k&&s.t==='v';if(mg.visible){lens(k);const i=LEAFK.indexOf(k),u=LSP[LEAF[k].kind].v,e=1-ease(q*1.6);mg.rotation.x=-1.12;mg.scale.setScalar(.72);mg.position.set(L[i].position.x+(u[0]-60)*LU+e*1.6,.55,L[i].position.z+(u[1]-72)*LU)}}}};

  /* 두 상자에 나누기. two: 친구 둘 / 아니면 그렇다·그렇지 않다 */
  const trayM=c=>std(c,{roughness:.75}),felt=std('#F3EFE4',{roughness:.95});
  function tray(w,d,c){const g=G(),t=.07,h=.2,m=trayM(c);M(g,rbox(w,.05,d,.1),felt,0,0,0);[[w,t,0,-d/2],[w,t,0,d/2]].forEach(a=>M(g,rbox(a[0]+t,h,a[1]+.04,.03),m,a[2],0,a[3]));[-1,1].forEach(s=>M(g,rbox(t+.04,h,d+t,.03),m,s*w/2,0,0));contact(g,0,.05,w*1.25,d*1.35,.5);return g}
  MK.sort=()=>{const g=G(),CW=1.92,CD=1.86,A=G(),B=G();g.add(A,B);
   /* A: 친구 둘 × 두 칸, B: 큰 상자 둘 */
   const FR=[['친구 1','#4F86C6'],['친구 2','#D26079']].map((f,j)=>{const q=G();A.add(q);[0,1].forEach(i=>{q.add(at(tray(CW,CD,f[1]),(i?1:-1)*(CW/2+.06),0,0));tag(q,['그렇다','그렇지 않다'][i],(i?1:-1)*(CW/2+.06),CD/2+.27,1.5,-.9)});tag(q,f[0],0,-CD/2-.28,1.2,-.9);return q});
   const BX=[0,1].map(i=>{const q=G();q.add(tray(3.5,CD,i?'#9A938A':'#2F9C74'));tag(q,['그렇다','그렇지 않다'][i],0,CD/2+.27,1.7,-.9);B.add(q);return q});
   const S=.56,mk=()=>LEAFK.map(k=>{const l=leaf(k,1.8);l.scale.setScalar(S);g.add(l);return l}),L1=mk(),L2=mk();
   const mid=(i,n3)=>n3?[(i-2.5)*.86,-.02]:[(i%2-.5)*.8,(Math.floor(i/2)-1)*.92];
   const cell=(n,x,w,z,all)=>[x+(n%3-1)*w,z+(all<4?0:n<3?-.44:.44)];
   return{g,items:[],fit:s=>s.two?(s.n3?{x:0,y:0,z:0,w:2.5,h:3.4,pit:1.05}:{x:0,y:0,z:-.05,w:5.5,h:1.45,pit:1.0}):s.n3?{x:0,y:0,z:-.1,w:4.25,h:2.05,pit:1.0}:{x:0,y:0,z:.05,w:4.95,h:1.38,pit:1.0},
    pose(s,p){A.visible=!!s.two;B.visible=!s.two;const n3=s.n3,z0=n3?.62:0;
     FR.forEach((q,j)=>q.position.set(n3?0:(j?1:-1)*3.12,0,n3?(j?1:-1)*1.75:0));BX.forEach((q,j)=>q.position.set((j?1:-1)*(n3?1.95:2.95),0,z0));
     const go=(ls,to,delay)=>ls.forEach((l,i)=>{const m=s.two&&n3?[(i-2.5)*.8,0]:mid(i,n3);if(!s.two&&n3)m[1]=-1.35;const d=to(i),u=d?(s.fx?sm(p,.04+i*.09,.42+i*.09):1):0;l.position.set(m[0]+((d?d[0]:0)-m[0])*u,(u>0?.055*u:0)+Math.sin(u*Math.PI)*.8,m[1]+((d?d[1]:0)-m[1])*u)});
     if(s.two){const f=(yes,j)=>{let a=0,b=0;const P={};LEAFK.forEach((k,i)=>{if(!yes)return;const y=yes.indexOf(k)>=0,n=y?a++:b++,Q=FR[j].position;P[i]=cell(n,Q.x+(y?-1:1)*(CW/2+.06),.6,Q.z,y?yes.length:6-yes.length)});return i=>P[i]};go(L1,f(s.a,0));go(L2,f(s.b,1));L2.forEach(l=>l.visible=!!s.b)}
     else{const c=[0,0],P={};LEAFK.forEach((k,i)=>{const a=s.F&&s.F[i];if(a===0||a===1){const n=c[a]++;P[i]=cell(n,BX[a].position.x,1.08,z0,s.F.filter(q=>q===a).length)}});go(L1,i=>P[i]);L2.forEach(l=>l.visible=false)}}}};

  /* ═════ 실험 2 부레옥잠 ═════ */
  const TW=5.4,TD=2.9,THH=2.45,WL=1.75,waterM=tint('#7DC4E6',.27),watTop=tint('#A9DDF3',.36);waterM.depthWrite=watTop.depthWrite=false;
  function tank(){const g=G(),e=std('#D5E6EE',{transparent:true,opacity:.55,roughness:.1,depthWrite:false});
   const w=M(g,box(TW-.1,WL-.06,TD-.1),waterM,0,WL/2+.03,0,1);w.renderOrder=3;const t=M(g,new T.PlaneGeometry(TW-.1,TD-.1),watTop,0,WL+.002,0,1);t.rotation.x=-HP;t.renderOrder=4;
   M(g,box(TW,.06,TD),e,0,.03,0,1).renderOrder=2;[[TW,THH,.05,0,TD/2],[TW,THH,.05,0,-TD/2],[.05,THH,TD,TW/2,0],[.05,THH,TD,-TW/2,0]].forEach((a,i)=>{M(g,box(a[0],a[1],a[2]),glass,a[3],THH/2,a[4],1).renderOrder=i?2:7});
   [[TW,.05,0,TD/2],[TW,.05,0,-TD/2]].forEach(a=>M(g,box(a[0],.05,a[1]),rim,a[2],THH,a[3],1).renderOrder=8);[-1,1].forEach(s=>M(g,box(.05,.05,TD),rim,s*TW/2,THH,0,1).renderOrder=8);
   [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(a=>M(g,box(.055,THH,.055),rim,a[0]*TW/2,THH/2,a[1]*TD/2,1).renderOrder=8);contact(g,0,.1,TW*1.25,TD*1.6,.6);return g}
  /* 둥근 잎(부레옥잠): 가운데가 살짝 오목하고 잎맥이 휘어 모임 */
  const padM=(()=>{const f=b=>canvas(384,384,(x,w)=>{x.fillStyle=b?'#888':'#3F9334';x.fillRect(0,0,w,w);if(!b){const g=x.createRadialGradient(192,330,20,192,200,220);g.addColorStop(0,'rgba(200,235,130,.5)');g.addColorStop(1,'rgba(12,60,18,.28)');x.fillStyle=g;x.fillRect(0,0,w,w)}x.lineCap='round';for(let i=-12;i<=12;i++){x.strokeStyle=b?'#555':i===0?'rgba(214,240,170,.85)':'rgba(190,228,140,.32)';x.lineWidth=i===0?5:2;x.beginPath();x.moveTo(192,376);x.bezierCurveTo(192+i*22,300,192+i*24,120,192+i*3,14);x.stroke()}});return phy('#FFFFFF',{map:tex(f(0)),bumpMap:new T.CanvasTexture(f(1)),bumpScale:1,roughness:.3,clearcoat:.55,clearcoatRoughness:.25,side:T.DoubleSide})})();
  const padG=(()=>{const g=new T.CircleGeometry(1,40,0,Math.PI*2),R0=8,N=44,P=[],U=[],I=[];P.push(0,0,0);U.push(.5,.5);for(let r=1;r<=R0;r++)for(let i=0;i<N;i++){const a=i/N*6.283,q=r/R0,x=Math.cos(a)*q*(1-.07*Math.max(0,Math.sin(a))),y=Math.sin(a)*q*.96;P.push(x,y,.26*q*q*(1+.25*Math.sin(a*3+.6))-.05*Math.exp(-Math.pow(x/.07,2)));U.push(.5+x*.49,.5+y*.49)}for(let i=0;i<N;i++){const j=(i+1)%N;I.push(0,1+i,1+j);for(let r=0;r<R0-1;r++){const a=1+r*N+i,b=1+r*N+j;I.push(a,a+N,b,b,a+N,b+N)}}g.dispose();const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);q.computeVertexNormals();return q})();
  const bulbC=canvas(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'#D8E6A8');g.addColorStop(.3,'#A6D26A');g.addColorStop(.7,'#86BE50');g.addColorStop(1,'#5E9C3A');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<22;i++){x.fillStyle='rgba(60,110,40,'+(.05+rnd(i,2)*.1)+')';x.fillRect(rnd(i,3)*w,0,1.2,h)}}),bulbM=phy('#FFFFFF',{map:tex(bulbC),roughness:.36,clearcoat:.45,clearcoatRoughness:.3});
  const BP=[[.06,0],[.13,.06],[.215,.2],[.262,.38],[.265,.5],[.225,.68],[.15,.84],[.09,.96],[.068,1.1],[.058,1.35]],bulbG=lat(BP,30);
  /* 잎자루가 부푼 부레옥잠 한 포기. [방위, 기울기, 키, 잎 크기] */
  const HY=[[1.0,.62,.92,.5],[-.12,.78,1.0,.54],[2.2,.66,1.0,.55],[3.3,.8,1.02,.54],[4.35,.5,1.16,.55],[5.4,.55,1.14,.52],[1.65,.2,1.2,.46]];
  function hyac(){const g=G(),B=[];HY.forEach((h,i)=>{const a=G(),b=G();a.rotation.y=-h[0];b.rotation.z=-h[1];b.position.x=.2;a.add(b);const m=M(b,bulbG,bulbM);m.scale.set(1,h[2],1);const l=M(b,padG,padM,0,1.35*h[2]+h[3]*.72,0);l.scale.setScalar(h[3]);const e=G();e.position.set(0,1.32*h[2],0);b.add(e);b.remove(l);e.add(l);l.position.set(0,h[3]*.8,0);l.rotation.y=-HP;e.rotation.z=-.35;l.rotation.order='YXZ';g.add(a);B.push(m)});
   M(g,sph(.3,20),std('#8FA85A',{roughness:.7}),0,-.02,0).scale.set(1,.55,1);
   const rm=std('#46323A',{roughness:.85}),hp=[];for(let i=0;i<34;i++){const a=rnd(i,1)*6.283,r=.05+rnd(i,2)*.22,l=.75+rnd(i,3)*.62,bx=(rnd(i,4)-.5)*.55,bz=(rnd(i,5)-.5)*.4,x=Math.cos(a)*r,z=Math.sin(a)*r,pt=t=>[x+bx*t*t+x*t*.7+.03*Math.sin(t*9+i),-.1-l*t,z+bz*t*t+z*t*.7];M(g,tube([0,.25,.5,.75,1].map(pt),.011+.004*rnd(i,6),12),rm);for(let j=2;j<26;j++){const t=j/26,q=pt(t);for(let s=-1;s<=1;s+=2){const b=rnd(i*31+j,7+s)*6.28;hp.push(q[0],q[1],q[2],q[0]+Math.cos(b)*.075,q[1]-.045,q[2]+Math.sin(b)*.075)}}}
   const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(hp,3));g.add(new T.LineSegments(hg,new T.LineBasicMaterial({color:'#5A424A',transparent:true,opacity:.75})));return{g,B}}
  MK.hyac=()=>{const g=G(),h=hyac();h.g.position.set(0,WL-.18,0);h.g.scale.setScalar(.95);g.add(tank(),h.g);const ar=[arrow(g,[1.75,2.3,1.35],[.78,2.02,.95],'#FFC93C',.045)];
   return{g,items:[],fit:s=>s.half?{x:3.9,y:1.92,z:0,w:7.2,h:2.0,pit:.2}:{x:0,y:1.92,z:0,w:3.1,h:1.98,pit:.2},pose(s,p){const q=s.sq?Math.sin(cl(p)*Math.PI):0,b=h.B[0];b.scale.x=1-.34*Math.pow(q,.6);b.scale.z=1+.1*q;ar.forEach(a=>{a.visible=!!s.sq&&p<.98;a.position.x=1.75-.22*q})}}};
  /* 자른 면: 벌집처럼 작은 구멍 */
  const honeyT=(b,plain)=>tex(canvas(512,512,(x,w)=>{x.fillStyle=b?'#C8C8C8':'#DDEFC2';x.fillRect(0,0,w,w);if(plain)return;const d=25;for(let j=-1;j<24;j++)for(let i=-1;i<22;i++){const X=i*d+(j%2?d/2:0)+(rnd(i*13+j,3)-.5)*5,Y=j*d*.88+(rnd(i*7+j,4)-.5)*5,r=9.6+rnd(i*5+j,5)*2.2;x.beginPath();for(let k=0;k<6;k++){const a=k*1.0472+.52+(rnd(i+j*9+k,6)-.5)*.3;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();if(b)x.fillStyle='#303030';else{const g=x.createRadialGradient(X+2,Y+3,1,X,Y,r);g.addColorStop(0,'#A8CB7E');g.addColorStop(.75,'#6F9E4C');g.addColorStop(1,'#5A8A3C');x.fillStyle=g}x.fill()}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});
  const honeyM=std('#FFFFFF',{map:honeyT(0),bumpMap:honeyT(1),bumpScale:2.4,roughness:.6}),plainM=std('#CFE6AE',{roughness:.6});
  const board=()=>{const g=G();M(g,rbox(5.6,.2,2.5,.18),wood('#DDB781'));contact(g,0,.1,6.6,3.6,.6);return g};
  function knife(){const g=G(),b=phy('#F4F5F1',{roughness:.35,clearcoat:.4}),h=phy('#3F7CC2',{roughness:.4,clearcoat:.4}),s=new T.Shape();s.moveTo(0,-.13);s.lineTo(1.5,-.13);s.quadraticCurveTo(1.78,-.02,1.5,.13);for(let i=14;i>=0;i--){s.lineTo(i*.1+.05,.17);s.lineTo(i*.1,.12)}s.closePath();M(g,ext(s,.05,.008),b,0,.05,0);const q=M(g,cyl(.13,.115,1.25,20),h,-.62,.09,0);q.rotation.z=HP;q.scale.z=1.25;q.scale.x=.72;return g}
  /* 부푼 잎자루의 옆모습(세로로 자른 면) */
  const bulbProfile=()=>{const s=new T.Shape(),c=new T.SplineCurve([[-1.15,.13],[-.85,.27],[-.35,.42],[.1,.44],[.55,.36],[.95,.2],[1.15,.13]].map(p=>new T.Vector2(...p))).getPoints(30);s.moveTo(-1.15,-.13);c.forEach(p=>s.lineTo(p.x,p.y));s.lineTo(1.15,-.13);c.slice().reverse().forEach(p=>s.lineTo(p.x,-p.y));return{s,c}};
  const uvBy=(g,k)=>{const p=g.attributes.position,u=[];for(let i=0;i<p.count;i++)u.push(p.getX(i)*k+.5,p.getY(i)*k+.5);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g};
  MK.cut=()=>{const g=G(),k=knife(),Fs=[];g.add(board());k.position.set(1.65,.2,.86);k.rotation.y=.06;k.scale.setScalar(.82);g.add(k);
   /* 가로로 자른 것: 자른 면이 앞을 봄 */
   const a=G(),r=.52;const by=M(a,lat([[r,0],[r*1.04,-.22],[r*.98,-.5],[r*.72,-.78],[0,-.86]],44),bulbM);by.rotation.x=HP;const f1=M(a,uvBy(new T.CircleGeometry(r*.985,48),.62),honeyM,0,0,.004);const ri=M(a,tor(r*.985,.028),phy('#7FB548',{roughness:.4}),0,0,.004);a.rotation.x=-.62;a.position.set(-1.35,.62,.05);g.add(a);Fs.push(f1);contact(g,-1.35,-.15,1.5,1.5,.5).position.y=.206;
   /* 세로로 자른 것: 반쪽, 자른 면이 위를 봄 */
   const b=G(),{s,c}=bulbProfile(),hl=new T.LatheGeometry(c.map(p=>new T.Vector2(p.y,p.x)),28,HP,Math.PI);const hm=M(b,hl,new T.MeshPhysicalMaterial({color:'#9CCB62',roughness:.4,clearcoat:.4,side:T.DoubleSide}));hm.rotation.set(0,0,-HP);const f2=M(b,uvBy(new T.ShapeGeometry(s,24),.62),honeyM,0,0,.004);const ol=c.map(p=>[p.x,p.y,.004]).concat(c.slice().reverse().map(p=>[p.x,-p.y,.004]));M(b,tube(ol.concat([ol[0]]),.024,90),phy('#7FB548',{roughness:.4}));b.rotation.x=-1.12;b.position.set(.95,.58,-.12);g.add(b);Fs.push(f2);contact(g,.95,-.05,2.9,1.2,.5).position.y=.206;
   const t=[tag(g,'가로로 자른 것',-1.35,1.0,1.55,-.7),tag(g,'세로로 자른 것',.95,.62,1.55,-.7),tag(g,'선생님이 미리 잘라 두었어요',-.1,1.62,3.1,-.7)];t[0].position.y=t[1].position.y=.42;
   return{g,items:[],fit:()=>({x:0,y:.3,z:.3,w:3.2,h:1.55,pit:.72}),pose(s){Fs.forEach(f=>f.material=s.plain?plainM:honeyM);t.forEach((q,i)=>q.visible=!s.plain&&!(i===2&&(s.f||s.nt)))}}};
  /* 물속에서 누르기 */
  MK.press=()=>{const g=G(),a=G(),pr=[[.25,-.72],[.31,-.45],[.345,-.1],[.34,.2],[.29,.52],[.24,.72]],b=M(a,lat(pr,36),bulbM);[-1,1].forEach(s=>{const r=s>0?.24:.25,f=M(a,uvBy(new T.CircleGeometry(r*.97,32),.9),honeyM,0,s*.722,0);f.rotation.x=s>0?-HP:HP});const w=G();w.add(a);a.rotation.z=HP;g.add(tank(),w);
   const N=26,bm=new T.InstancedMesh(sph(1,18),new T.MeshPhysicalMaterial({color:'#FFFFFF',transparent:true,opacity:.6,roughness:.02,clearcoat:1,envMapIntensity:2.4,emissive:'#DDF3FF',emissiveIntensity:.35}),N),mt=new T.Matrix4();bm.renderOrder=5;bm.frustumCulled=false;g.add(bm);
   const ar=[arrow(g,[0,2.6,0],[0,1.6,0],'#FFC93C',.07)];
   return{g,items:[],live:s=>s.st===2,fit:()=>({x:0,y:1.85,z:0,w:3.1,h:1.95,pit:.18}),
    pose(s,p,t){const q=s.fx?p:1,Y=.95;let y=Y,k=1;if(s.st===0)y=3.0;if(s.fx==='bp0')y=3.0+(Y-3.0)*sm(q,.05,.9);if(s.st===2)k=s.fx?1-.42*sm(q,.08,.35):.58;if(s.fx==='bp2')k=.58+.42*sm(q,.1,.6)+Math.sin(cl((q-.6)/.4)*6.28)*.04*(1-q);
     w.position.set(0,y,0);w.scale.set(1+(1-k)*.12,k,1+(1-k)*.35);const top=Y+.345*k;ar[0].visible=s.st===2||s.fx==='bp2'&&q<.45;ar[0].position.y=top+1.04+(s.fx==='bp2'?sm(q,0,.4)*.5:s.fx==='bp1'?(1-sm(q,.05,.35))*.4:0);
     const on=s.st===2&&(!s.fx||q>.22);bm.visible=on;if(on)for(let i=0;i<N;i++){const c=((t||0)/1700*(.7+rnd(i,2)*.6)+rnd(i,3))%1,sd=i%3,x=sd===0?-.78-rnd(i,4)*.12:sd===1?.78+rnd(i,4)*.12:(rnd(i,4)-.5)*1.3,z=(rnd(i,5)-.5)*.42,y0=sd===2?top-.05:Y+(rnd(i,8)-.5)*.25,r=(.026+rnd(i,6)*.045)*(s.fx?sm(q,.22,.4):1)*(c>.97?.01:1),yy=y0+(WL-.05-y0)*c;mt.makeScale(r,r,r);mt.setPosition(x+Math.sin(c*9+i)*.05,yy,z);bm.setMatrixAt(i,mt)}bm.instanceMatrix.needsUpdate=true}}};

  /* ═════ 실험 3 알로에 ═════ */
  const aloeT=tex(canvas(256,512,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'#B4CF8E');g.addColorStop(.22,'#74A867');g.addColorStop(.8,'#5C9458');g.addColorStop(.96,'#7A8A4C');g.addColorStop(1,'#9A6A48');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<150;i++){x.fillStyle='rgba(232,244,214,'+(.35+rnd(i,4)*.4)+')';x.beginPath();x.ellipse(rnd(i,1)*w,h*(.12+rnd(i,2)*.8),2+rnd(i,3)*2,5+rnd(i,5)*7,0,0,7);x.fill()}}));
  const aloeM=phy('#FFFFFF',{map:aloeT,roughness:.34,clearcoat:.35,clearcoatRoughness:.35}),toothM=phy('#F1EBCB',{roughness:.4});
  /* 두꺼운 잎: 길 P(u) → 앞면은 오목·뒷면은 볼록한 단면. th0 = 바닥에서 바깥으로 누운 각 */
  function aloeLeaf(len,W,th0,o){o=o||{};const NU=o.nu||26,NS=22,C=[],P=[],U=[],I=[];let x=0,y=0;for(let i=0;i<=NU;i++){const u=i/NU,a=th0*(1-.62*u);C.push([x,y,a]);x+=Math.sin(a)*len/NU;y+=Math.cos(a)*len/NU}
   const hw=u=>W*Math.pow(Math.max(0,1-u*(o.cut||1)),.72)*(1+.18*u),sec=(u,f)=>{const w=hw(u),c=Math.cos(f),s=Math.sin(f),e=Math.sign(c)*Math.pow(Math.abs(c),.86);return[w*e,s>0?w*(.17*s-.10*(1-c*c)*s):w*.86*s*Math.pow(1-Math.pow(Math.abs(c),3.2),.35)]};
   for(let i=0;i<=NU;i++){const[px,py,a]=C[i],u=i/NU;for(let j=0;j<=NS;j++){const[sx,n]=sec(u,j/NS*6.2832);P.push(px-Math.cos(a)*n,py+Math.sin(a)*n,sx);U.push(j/NS,u*(o.cut||1))}}
   for(let i=0;i<NU;i++)for(let j=0;j<NS;j++){const a=i*(NS+1)+j,b=a+NS+1;I.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();
   const T0=[];for(let u=.06;u<.95;u+=.058/(len/2.2)){const f=u*NU,i=Math.min(NU-1,Math.floor(f)),q=f-i,A=C[i],B=C[i+1];[-1,1].forEach(s=>T0.push([A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q,s*hw(u)*.985,s,A[2]]))}
   return{g,teeth:T0,C,hw,sec}}
  const coneG=new T.ConeGeometry(.026,.1,8);coneG.translate(0,.04,0);
  function teethMesh(L,k){const m=new T.InstancedMesh(coneG,toothM,L.length),o=new T.Object3D();L.forEach((t,i)=>{o.position.set(t[0],t[1],t[2]);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.sin(t[4])*.45,Math.cos(t[4])*.45,t[3]).normalize());o.scale.setScalar(k||1);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=true;m.frustumCulled=false;return m}
  /* [방위, 길이, 너비, 기울기] */
  const AO=[[0,2.55,.36,1.12],[1.12,2.35,.38,.92],[2.2,2.3,.36,.98],[Math.PI,2.5,.36,1.1],[4.1,2.4,.34,.85],[5.2,2.4,.34,.82],[.62,2.65,.33,.52],[2.7,2.7,.33,.5],[3.7,2.75,.3,.42],[5.8,2.75,.3,.4],[1.7,2.5,.26,.22],[4.7,2.8,.24,.12]];
  function aloe(){const g=G(),cl0=phy('#C46A3E',{roughness:.75,clearcoat:.08});M(g,lat([[0,0],[.68,0],[.7,.04],[.93,.92],[1.02,.94],[1.04,1.2],[.97,1.22],[.93,1.12],[.0,1.1]],56),cl0);M(g,cyl(.93,.93,.05,40),std('#4A3526',{roughness:1}),0,1.12,0);for(let i=0;i<46;i++){const a=rnd(i,1)*6.283,r=Math.sqrt(rnd(i,2))*.86,s=.03+rnd(i,3)*.045;M(g,sph(s,8),std(['#6B5140','#3A2A1E','#8A7560'][i%3],{roughness:1}),Math.cos(a)*r,1.15,Math.sin(a)*r,1)}
   AO.forEach(a=>{const q=G(),L=aloeLeaf(a[1],a[2],a[3]);M(q,L.g,aloeM);q.add(teethMesh(L.teeth));q.rotation.y=-a[0];q.position.set(Math.cos(a[0])*.12,1.08,Math.sin(a[0])*.12);g.add(q)});contact(g,0,.1,3.4,3,.7);return g}
  MK.aloe=()=>{const g=G();g.add(aloe());const ar=arrow(g,[0,0,0],[.75,.0,0],'#FFC93C',.045);
   return{g,items:[],fit:s=>s.half?{x:3.9,y:2.05,z:0,w:7.1,h:2.15,pit:.16}:{x:0,y:2.05,z:0,w:3.3,h:2.15,pit:.16},pose(s,p){ar.visible=!!s.rub&&p<.98;if(ar.visible){const a=AO[1],u=.28+.3*(.5-.5*Math.cos(p*12.5)),L=a[1],th=a[3]*(1-.62*u*.5),r=Math.sin(th)*L*u+.12,y=1.08+Math.cos(th)*L*u;ar.position.set(Math.cos(a[0])*r-.32,y+.42,Math.sin(a[0])*r+.42);ar.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.42,-.62,-.55).normalize())}}}};
  /* 자른 잎 조각: 두툼한 초록 껍질과 촉촉한 속 */
  const gelM=phy('#E3F2C4',{roughness:.06,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.93,emissive:'#B9D98A',emissiveIntensity:.18,envMapIntensity:1.5});
  function tongs(){const g=G();[-1,1].forEach(s=>{const t=M(g,tube([[0,.12,0],[.5,.13,s*.16],[1.3,.1,s*.2],[1.9,.08,s*.09]],.035,24),steel);const e=M(g,rbox(.36,.04,.13,.05),steel,2,.07,s*.09)});const b=M(g,tor(.09,.035),steel,-.02,.12,0);b.rotation.x=HP;return g}
  function aloeCut(){const g=G(),W=.86,s=new T.Shape(),si=new T.Shape(),pr=(w,h1,h2)=>{const A=[];for(let i=0;i<=30;i++){const c=Math.cos(Math.PI*i/30);A.push([w*c,h1*Math.pow(1-Math.pow(Math.abs(c),2.6),.62)])}for(let i=30;i>=0;i--){const c=Math.cos(Math.PI*i/30);A.push([w*c,-h2*Math.pow(1-Math.pow(Math.abs(c),2.6),.5)])}return A},O=pr(W,.2,.42),N=pr(W*.83,.125,.335);[[s,O],[si,N]].forEach(([q,A])=>A.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1])));
   /* 뒤로 갈수록 좁아지는 몸통 */
   const n=O.length,R0=14,L=2.5,P=[],U=[],I=[];for(let r=0;r<=R0;r++){const u=r/R0,k=1-.34*u-.12*u*u;O.forEach((p,i)=>{P.push(p[0]*k,p[1]*k+u*.03,-L*u);U.push(i/n,.25+u*.4)})}for(let r=0;r<R0;r++)for(let i=0;i<n-1;i++){const a=r*n+i,b=a+n;I.push(a,b,a+1,b,b+1,a+1)}const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(P,3));bg.setAttribute('uv',new T.Float32BufferAttribute(U,2));bg.setIndex(I);bg.computeVertexNormals();M(g,bg,Object.assign(aloeM.clone(),{side:T.DoubleSide}));
   const e2=new T.ShapeGeometry(s,8);const bk=M(g,e2,phy('#5E9150',{roughness:.5,side:T.DoubleSide}),0,.03,-L);bk.scale.set(.54,.54,1);
   const te=[];for(let u=.03;u<.97;u+=.065){const k=1-.34*u-.12*u*u;[-1,1].forEach(q=>te.push([q*W*k*.985,u*.03,-L*u,q]))}const im=new T.InstancedMesh(coneG,toothM,te.length),o=new T.Object3D();te.forEach((t,i)=>{o.position.set(t[0],t[1],t[2]);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(t[3],0,-.35).normalize());o.scale.setScalar(1.35);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=true;im.frustumCulled=false;g.add(im);
   const shut=M(g,new T.ShapeGeometry(s,8),phy('#6E9F5C',{roughness:.5}),0,0,.003),rind=M(g,new T.ShapeGeometry(s,8),phy('#4E8440',{roughness:.45,clearcoat:.4}),0,0,.003);
   const gel=M(g,new T.ExtrudeGeometry(si,{depth:.02,bevelEnabled:true,bevelSize:.035,bevelThickness:.05,bevelSegments:5}),gelM,0,0,.0,1);gel.receiveShadow=true;
   /* 겉껍질 바로 안쪽의 옅은 띠와 물기 */
   const dr=[[-.42,-.05,.03],[-.12,.05,.022],[.2,-.14,.034],[.44,.0,.022],[-.24,-.2,.026],[.06,-.24,.02]].map(d=>M(g,sph(d[2]*1.3,14),phy('#F6FFE8',{roughness:.02,clearcoat:1,transparent:true,opacity:.75,envMapIntensity:2}),d[0],d[1],.075,1));
   const dp=[[-.3,-.36],[.1,-.42],[.38,-.32]].map(d=>{const m=M(g,sph(.05,14),dr[0].material,d[0],d[1],.07,1);m.scale.set(.8,1.7,.7);return m});
   return{g,open(v,wet){rind.visible=gel.visible=!!v;shut.visible=!v;dr.forEach(d=>d.visible=!!v);dp.forEach(d=>d.visible=!!v&&!!wet)}}}
  const tisG=(()=>{const g=new T.PlaneGeometry(1.35,1.15,26,22),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.035+.028*Math.sin(x*5+y*2)+.02*Math.sin(y*8-x*3)+.05*Math.pow(Math.abs(x)/.68,6))}g.computeVertexNormals();return g})();
  const tisM=std('#FFFFFF',{roughness:.98,side:T.DoubleSide,emissive:'#FFFFFF',emissiveIntensity:.12,bumpMap:new T.CanvasTexture(canvas(256,256,(x,w)=>{x.fillStyle='#888';x.fillRect(0,0,w,w);for(let i=0;i<w;i+=8)for(let j=0;j<w;j+=8){x.fillStyle=(i+j)%16?'#7A7A7A':'#9A9A9A';x.fillRect(i,j,5,5)}})),bumpScale:.6});
  function tissue(){const g=G();M(g,tisG,tisM);const w=M(g,tisG,new T.MeshPhysicalMaterial({map:tex(canvas(256,220,(x,W,H)=>{x.clearRect(0,0,W,H);x.translate(W/2,H/2);x.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,r=1+.09*Math.sin(a*5)+.06*Math.sin(a*9+1);x.lineTo(Math.cos(a)*82*r,Math.sin(a)*48*r)}x.fillStyle='rgba(120,158,150,.62)';x.shadowColor='rgba(120,158,150,.9)';x.shadowBlur=16;x.fill();x.shadowBlur=0;x.strokeStyle='rgba(84,122,116,.55)';x.lineWidth=3;x.stroke()})),transparent:true,roughness:.25,clearcoat:.6,depthWrite:false,side:T.DoubleSide}),0,0,.004,1);return{g,w}}
  MK.acut=()=>{const g=G(),c=aloeCut(),t=tissue(),k=knife(),to=tongs();g.add(board(),c.g,t.g,k,to);c.g.position.set(-.15,.63,.85);c.g.rotation.set(-.08,-.5,0);const L0=[-.15,.63,.85];k.position.set(1.75,.2,.72);k.scale.setScalar(.7);k.rotation.y=.25;to.position.set(-2.35,.2,1.0);to.scale.setScalar(.72);to.rotation.y=.12;contact(g,.45,-.1,2.7,2.7,.5).position.y=.206;
   const tg=tag(g,'선생님이 미리 잘라 두었어요',-.1,1.75,3.1,-.7),ar=arrow(g,[0,0,0],[0,0,-.9],'#FFC93C',.05),ts=contact(g,3.6,.55,1.7,1.5,.35),n=new T.Vector3(Math.sin(-.5),.08,Math.cos(-.5));
   return{g,items:[],fit:s=>s.tis?{x:.75,y:.35,z:.3,w:3.75,h:1.6,pit:.5}:{x:0,y:.45,z:.3,w:3.1,h:1.55,pit:.52},
    pose(s,p){const q=s.fx?p:1;c.open(s.open,s.gel&&(!s.poke||q>.45));tg.visible=!!s.open&&!s.tis&&!s.f&&!s.nt;t.g.visible=ts.visible=!!s.tis;
     ar.visible=!!s.poke&&q<.97;if(ar.visible){const d=.95+.45*Math.abs(Math.cos(q*6.28));ar.position.set(L0[0]+n.x*d,L0[1]+.06+n.y*d,L0[2]+n.z*d);ar.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n.clone().negate())}
     if(s.tis){const u=s.wipe?sm(q,.05,.38)*(1-sm(q,.62,.95)):0,A=[3.6,.03,.55],B=[L0[0]+n.x*.16,L0[1]-.08,L0[2]+n.z*.16];t.g.position.set(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+Math.sin(u*Math.PI)*.5,A[2]+(B[2]-A[2])*u+Math.sin(u*Math.PI)*.4);t.g.rotation.set(-HP*(1-u)-.08*u,-.5*u,-.12*(1-u));t.w.visible=!!s.wet&&(!s.wipe||q>.45);t.w.material.opacity=s.wipe?sm(q,.45,.62):1;ts.visible=u<.15}}}};

  /* ═════ 실험 4 연잎 ═════ */
  const LR=2.45,lh=(x,z)=>{const r=Math.hypot(x,z)/LR,a=Math.atan2(z,x);return .3+.2*r*r-.24*Math.exp(-Math.pow(r/.24,2))+.12*Math.pow(r,4)*Math.sin(a*5+.6)+.05*Math.pow(r,5)*Math.sin(a*9)+.012*Math.cos(a*21)*Math.min(1,r*2)*r};
  const lotT=b=>canvas(1024,1024,(x,w)=>{x.fillStyle=b?'#8A8A8A':'#5B9A5A';x.fillRect(0,0,w,w);if(!b){const g=x.createRadialGradient(512,512,30,512,512,512);g.addColorStop(0,'#8DBE7E');g.addColorStop(.18,'#5F9F5C');g.addColorStop(.8,'#4C8C50');g.addColorStop(1,'#3C7A44');x.fillStyle=g;x.fillRect(0,0,w,w);for(let i=0;i<900;i++){x.fillStyle=i%2?'rgba(210,235,215,.05)':'rgba(20,60,35,.05)';x.beginPath();x.arc(rnd(i,1)*w,rnd(i,2)*w,3+rnd(i,3)*16,0,7);x.fill()}}
   x.lineCap='round';const br=(px,py,a,l,wd,d)=>{const ex=px+Math.cos(a)*l,ey=py+Math.sin(a)*l;if(!b){x.strokeStyle='rgba(25,70,35,.28)';x.lineWidth=wd+4;x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke()}x.strokeStyle=b?'#3E3E3E':'rgba(176,214,152,.9)';x.lineWidth=wd;x.beginPath();x.moveTo(px,py);x.lineTo(ex,ey);x.stroke();if(d>0){br(ex,ey,a-.17-.03*d,l*.55,wd*.66,d-1);br(ex,ey,a+.17+.03*d,l*.55,wd*.66,d-1)}};
   for(let i=0;i<21;i++)br(512,512,i/21*6.2832+.1,235,6,2);x.fillStyle=b?'#BBB':'#C9E0A8';x.beginPath();x.arc(512,512,20,0,7);x.fill();
   if(!b){x.strokeStyle='rgba(216,238,220,.10)';x.lineWidth=1;for(let i=0;i<340;i++){const a=rnd(i,7)*6.283,r=90+rnd(i,8)*400;x.beginPath();x.arc(512,512,r,a,a+.12);x.stroke()}}});
  const lotM=phy('#FFFFFF',{map:tex(lotT(0)),bumpMap:new T.CanvasTexture(lotT(1)),bumpScale:2,roughness:.78,sheen:.7,sheenRoughness:.5,sheenColor:new T.Color('#CFE8D6'),side:T.DoubleSide,envMapIntensity:.7});
  const lotG=(()=>{const N=126,Q=26,P=[0,lh(0,0),0],U=[.5,.5],I=[];for(let r=1;r<=Q;r++)for(let i=0;i<N;i++){const a=i/N*6.2832,q=r/Q*LR*(1+.014*Math.sin(a*9)+.01*Math.sin(a*4+1)),x=Math.cos(a)*q,z=Math.sin(a)*q;P.push(x,lh(x,z),z);U.push(.5+x/LR*.485,.5-z/LR*.485)}for(let i=0;i<N;i++){const j=(i+1)%N;I.push(0,1+j,1+i);for(let r=0;r<Q-1;r++){const a=1+r*N+i,b=1+r*N+j;I.push(a,b,a+N,b,b+N,a+N)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g})();
  const lotusLeaf=()=>{const g=G();M(g,lotG,lotM);return g};
  /* 물방울: 속이 비쳐 보이고 테두리와 반사점이 또렷함 */
  const beadM=new T.MeshPhysicalMaterial({color:'#DDF3FF',transparent:true,opacity:.34,roughness:.01,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.6,depthWrite:false}),hlM=new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.95,depthWrite:false}),caT=tex(canvas(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(8,40,20,.10)');g.addColorStop(.72,'rgba(8,40,20,.42)');g.addColorStop(1,'rgba(8,40,20,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const h=x.createRadialGradient(80,82,2,80,82,26);h.addColorStop(0,'rgba(235,255,225,.95)');h.addColorStop(1,'rgba(235,255,225,0)');x.fillStyle=h;x.fillRect(0,0,128,128)}));
  function bead(){const g=G(),o=G();g.add(o);const s=M(o,sph(1,30),beadM,0,.86,0,1);s.scale.y=.88;s.renderOrder=6;const e=M(o,sph(1.005,30),edge,0,.86,0,1);e.scale.y=.88;e.renderOrder=7;const h=M(o,sph(.17,12),hlM,-.42,1.42,.42,1);h.scale.set(1.25,.7,.8);h.renderOrder=8;const h2=M(o,sph(.07,10),hlM,.42,.5,.72,1);h2.renderOrder=8;const c=M(o,new T.PlaneGeometry(2.7,2.7),new T.MeshBasicMaterial({map:caT,transparent:true,depthWrite:false,toneMapped:false}),.12,.05,.1,1);c.rotation.x=-HP;c.renderOrder=4;return g}
  const drM=tint('#8FD0F2',.75);
  function dropper(){const g=G(),gl=lat([[.0,0],[.028,0],[.03,.08],[.075,.42],[.085,.55],[.085,1.5],[.1,1.52],[.1,1.6]],24);M(g,lat([[0,.02],[.02,.03],[.024,.09],[.066,.42],[.074,.55],[.074,.95],[0,.95]],24),drM,0,0,0,1).renderOrder=3;M(g,gl,glass,0,0,0,1).renderOrder=6;M(g,gl,edge,0,0,0,1).renderOrder=5;M(g,lat([[.1,1.55],[.125,1.6],[.125,1.68],[.105,1.72],[.15,1.85],[.165,2.05],[.13,2.28],[.06,2.38],[0,2.4]],28),phy('#D24A6E',{roughness:.45,clearcoat:.25}));return g}
  const D0=DROPS.map(d=>[(d[0]-LO.cx)/100,(d[1]-LO.cy)/76]),MG=[(MERGE[0]-LO.cx)/100,(MERGE[1]-LO.cy)/76*.93];
  MK.lotus=()=>{const g=G(),L=G(),S=G(),dr=dropper(),bk=beaker({r:.62,h:1.55,liq:drM.clone(),fill:.55}),B=[0,1,2,3].map(()=>{const b=bead();L.add(b);return b}),fd=M(g,sph(.075,16),beadM,0,0,0,1),fe=M(g,sph(.076,16),edge,0,0,0,1),sp=[...Array(7)].map((_,i)=>{const b=bead();g.add(b);return b});L.add(lotusLeaf());S.add(L);S.position.x=LOX;g.add(S,dr,bk.g);dr.scale.setScalar(.92);bk.g.position.set(3.35,0,.55);const sh=contact(g,LOX+.1,.12,6.4,5.9,.55);
   const ar=arrow(g,[LOX+LR+.35,1.25,.2],[LOX+LR+.15,.45,1.15],'#FFC93C',.06),ar2=arrow(g,[0,0,0],[.75,0,0],'#FFC93C',.05);
   const put=(b,x,z,r,u)=>{b.position.set(x,lh(x,z)-.01,z);b.scale.setScalar(r*(u==null?1:u))};
   return{g,items:[],fit:s=>s.half?{x:3.3,y:.55,z:0,w:6.9,h:2.1,pit:.68}:{x:s.f?0:.45,y:s.dr?.95:.5,z:s.dr?-.1:0,w:3.9,h:s.dr?2.4:2.0,pit:.68},
    pose(s,p){const q=s.fx?p:1,tl=s.tilt?(s.fx==='lt'?sm(q,0,.28):1):s.off?sm(q,.05,.25)*(1-sm(q,.8,1)):0;S.rotation.set(tl*.2,0,-tl*.17);S.position.y=tl*.42+(s.off?.35*tl:0)+(s.off&&q>.2&&q<.75?Math.sin(q*70)*.05:0);if(s.off&&q>.2&&q<.75)S.rotation.z+=Math.sin(q*70)*.05;
     B.forEach(b=>b.visible=false);sp.forEach(b=>b.visible=false);fd.visible=fe.visible=false;const n=s.cnt||0;
     if(s.big){const go=s.fx==='lt',m=go?sm(q,.3,.74):1;if(go&&m<.98)D0.forEach((d,i)=>{B[i].visible=true;const e=cl(m*1.05-i*.02);put(B[i],d[0]+(MG[0]+(i-1)*.12-d[0])*e,d[1]+(MG[1]-d[1])*e,.23)});else{B[3].visible=true;put(B[3],MG[0],MG[1],.35,go?.8+.2*sm(q,.74,.86):1)}
     }else if(s.off){if(q<.42){B[3].visible=true;const e=sm(q,.18,.42);put(B[3],MG[0]+e*.55,MG[1]+e*.62,.35)}else sp.forEach((b,i)=>{const e=(q-.42)/.58,a=.5+rnd(i,3)*.9;b.visible=e<.96;b.position.set(LOX+MG[0]+.5+Math.cos(a)*(.3+e*1.3*rnd(i,4)),Math.max(.0,.7+e*1.1*rnd(i,5)-2.6*e*e),MG[1]+.5+Math.sin(a)*(.3+e*1.1*rnd(i,6)));b.scale.setScalar(.05+rnd(i,7)*.06)})}
     else D0.forEach((d,i)=>{if(i>=n)return;const last=s.go&&i===n-1,u=last?sm(q,.55,.72):1;B[i].visible=u>.02;put(B[i],d[0],d[1],.23,last?u*(1+.12*Math.sin(cl((q-.7)/.3)*9)*(1-q)):1)});
     dr.visible=!!s.dr;if(s.dr){const t=D0[Math.min(s.go?n-1:n,2)],Y=lh(t[0],t[1])+.95;dr.position.set(LOX+t[0],Y,t[1]);dr.rotation.set(.3,0,-.42);if(s.go||s.hang){const e=s.hang?.0:cl((q-.2)/.36);fd.visible=fe.visible=s.hang?true:q>.06&&q<.56;const k=s.hang?1:sm(q,.06,.2);[fd,fe].forEach(m=>{m.position.set(LOX+t[0],Y-.06-e*e*.75,t[1]);m.scale.set(k,k*(1.25-.2*e),k)})}}
     ar.visible=!!s.tilt&&(!!s.fx&&p<.6||!!s.ask);ar2.visible=!!s.rub&&q<.98;if(ar2.visible){const e=.5-.5*Math.cos(q*12.56);ar2.position.set(LOX-.95+e*1.5,.95,.75);ar2.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.35,-.8,-.1).normalize())}
     bk.g.visible=!s.f&&!s.half;sh.material.opacity=.55*(1-.35*tl)}}};

  /* 실험복·장갑(kit3d.js의 foldCoat·glove와 같은 모양 — 그쪽은 쓰는 재질·도우미 이름이 빠져 있어 여기 둠) */
  const weave=(()=>{const t=new T.CanvasTexture(canvas(128,128,x=>{x.fillStyle='#808080';x.fillRect(0,0,128,128);for(let i=0;i<64;i++){x.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.2)';x.fillRect(i*2,0,1,128);x.fillRect(0,i*2,128,1)}}));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(14,7);return t})();
  function lump(w,h,d,e,no,seed){const g=new T.SphereGeometry(1,36,26),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+no*(Math.sin(x*5+seed)*Math.sin(y*6+seed*2)*Math.sin(z*5+seed*3));p.setXYZ(i,f(x)*w*n,f(y)*h*n,f(z)*d*n)}g.computeVertexNormals();return g}
  const gloveM=phy('#6F9FD8',{roughness:.45,clearcoat:.25});
  function foldCoat(){const g=G(),m=std('#F6F8FA',{roughness:.93,side:T.DoubleSide,bumpMap:weave,bumpScale:.5,envMapIntensity:.85});
   [[.80,.055,.98,.055],[.785,.05,.965,.145],[.795,.055,.975,.235]].forEach((a,i)=>M(g,lump(a[0],a[1],a[2],.2,.004,i+1),m,i%2?.012:0,a[3],i%2?-.01:0));const Y=.292;
   M(g,box(.022,.012,1.5),std('#D3DAE0',{roughness:.95}),.0,Y,.2);for(let i=0;i<4;i++)M(g,cyl(.036,.036,.022,20),phy('#E9EDF0',{roughness:.3,clearcoat:.6}),-.07,Y+.01,-.12+i*.29);
   [-1,1].forEach(s=>{const h=new T.Shape();h.moveTo(.015*s,-.62);h.lineTo(.2*s,-.02);h.lineTo(.43*s,.2);h.lineTo(.47*s,.05);h.lineTo(.37*s,-.06);h.lineTo(.42*s,-.13);h.closePath();const l=M(g,ext(h,.03,.008),m,0,Y+.004,-.68);l.rotation.z=s*.02});
   const nk=M(g,new T.TorusGeometry(.23,.055,12,30,Math.PI),m,0,Y+.03,-.8);nk.rotation.x=-Math.PI/2;nk.scale.set(1,.45,1);
   const pk=M(g,rbox(.36,.03,.36,.04),m,.42,Y-.012,.3);pk.castShadow=false;M(g,box(.34,.008,.012),std('#C9D1D8'),.42,Y+.022,.17);contact(g,0,.03,2.2,2.6,.65);return g}
  function glove(s){const g=G(),ma=gloveM,K=[];const cap2=(x0,y0,x1,y1,r)=>{const m=cane(g,[x0*s,y0,0],[x1*s,y1,0],r,ma);[[x0,y0],[x1,y1]].forEach(q=>M(g,sph(r,18),ma,q[0]*s,q[1],0))};
   const p=lump(.29,.36,.12,.62,.02,2);M(g,p,ma,0,.3,0);[[-.2,.52,-.27,.86,.068],[-.07,.58,-.09,1.0,.074],[.06,.58,.075,.98,.074],[.19,.53,.245,.86,.07]].forEach(a=>cap2(...a));cap2(.2,.16,.46,.46,.082);
   const w=M(g,new T.CylinderGeometry(.225,.25,.5,32,1,true),ma,0,-.13,0);w.scale.z=.5;w.material.side=T.DoubleSide;const r=M(g,tor(.25,.022),ma,0,-.38,0);r.rotation.x=Math.PI/2;r.scale.y=.5;g.children.forEach(o=>{if(o!==w&&o!==r)o.position.z*=.6});return g}
  /* 실험복·장갑(두 가지만) */
  const gear=(nm)=>()=>{const g=G(),c=foldCoat(),gs=[glove(1),glove(-1)];g.add(c,...gs);const X=[-1.55,1.55],tg=['실험복',nm].map((t,i)=>tag(g,t,X[i],1.72,1.6,-.8)),bx=carton(g,'실험 안전 용품');
   return{g,items:[{x:X[0],y:.2,z:0,w:1.35,h:1.45,pit:.85,n:'실험복',bx:[2.1,.6,2.4,.3]},{x:X[1],y:.15,z:.1,w:1.4,h:1.25,pit:.85,n:nm,bx:[2.1,.5,1.9,.25]}],noItems:s=>!s.on,fit:s=>s.on?{x:0,y:.1,z:.3,w:3.3,h:2.05,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.5),sm(q,.45,.95)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=U[i]>.05);const put=(o,u,x,y,z,k)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(k*(.6+.4*ease(u)))};put(c,U[0],X[0],0,0,1.12);gs.forEach((o,i)=>{const e=i?1:-1;put(o,U[1],X[1]+e*.52,.12,.35,1.12);o.rotation.set(-HP,0,-e*.08)})}}};
  MK.gearA=gear('안전 장갑');MK.gearB=gear('실험용 장갑');

  const gl2=(g,clear)=>{[1,-1].forEach((s,i)=>{const o=glove(s);if(clear)o.traverse(m=>{if(m.isMesh){m.material=clear;m.renderOrder=6}});o.rotation.set(-HP,0,(i?-1:1)*.1);o.position.set((i?.48:-.48),.12,.2);o.scale.setScalar(.95);g.add(o)});contact(g,0,0,2.1,1.9,.45)};
  const ITEM={leaves(g){[['L1',-.62,-.25,.4],['L2',.1,.1,-.15],['L3',.72,-.1,-.35]].forEach((a,i)=>{const l=leaf(a[0]);l.userData.c.visible=false;l.scale.setScalar(.95);l.position.set(a[1],.01+i*.03,a[2]);l.rotation.y=a[3];g.add(l)});contact(g,0,0,2.2,1.8,.3)},
   sticker(g){const s=stkSheet();LEAFK.forEach((k,i)=>{const a=slot(i),c=chip(i+1,.16);c.position.set(a[0],.03,a[1]);s.add(c)});s.scale.setScalar(1.25);s.rotation.y=.12;g.add(s);contact(g,0,0,2.2,1.7,.4)},
   paper(g){const m=paperM({emissiveIntensity:.12});[0,1,2].forEach(i=>{const p=M(g,box(1.35,.016,1.75),m,i*.03,.01+i*.018,0);p.rotation.y=.1+i*.05});contact(g,0,0,1.9,2.2,.4)},
   lens(g){const m=magnifier();m.rotation.set(-HP+.12,0,.5);m.position.set(-.3,.16,-.42);m.scale.setScalar(.78);g.add(m);contact(g,0,0,1.8,1.9,.35)},
   vglove(g){gl2(g,phy('#EAF5FB',{transparent:true,opacity:.42,roughness:.12,clearcoat:1,envMapIntensity:1.6,depthWrite:false}))},
   hyac(g){const h=hyac();h.g.scale.setScalar(.5);h.g.position.y=.64;h.g.rotation.x=.12;g.add(h.g);contact(g,0,0,1.6,1.4,.5)},
   tank(g){const t=tank();t.scale.setScalar(.4);g.add(t)},
   knife(g){const k=knife();k.scale.setScalar(.72);k.rotation.y=.35;k.position.set(-.15,0,0);g.add(k);contact(g,0,0,2.3,.9,.4)},
   board(g){const b=board();b.scale.set(.37,.7,.5);b.rotation.y=.15;g.add(b)},
   coat(g){const c=foldCoat();c.scale.setScalar(.9);g.add(c)},glove(g){gl2(g)},
   aloe(g){const a=aloe();a.scale.setScalar(.47);g.add(a)},tongs(g){const t=tongs();t.scale.setScalar(.95);t.position.set(-.95,0,.3);t.rotation.y=.35;g.add(t);contact(g,0,0,2.2,.9,.35)},
   tissue(g){[0,1,2].forEach(i=>{const t=M(g,tisG,tisM,i*.05,.02+i*.05,i*-.03);t.rotation.set(-HP,0,.12+i*.12);t.scale.setScalar(1.15)});contact(g,0,0,2.1,1.8,.4)},
   lotus(g){const l=lotusLeaf();l.scale.setScalar(.42);g.add(l);contact(g,0,0,2.5,2.4,.5)},
   dropper(g){const d=dropper();d.scale.setScalar(.88);d.rotation.z=-HP;d.rotation.y=.35;d.position.set(-.95,.16,.35);g.add(d);contact(g,0,0,2.1,.8,.35)},
   beaker(g){g.add(beaker({r:.58,h:1.4,liq:drM.clone(),fill:.55}).g)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
