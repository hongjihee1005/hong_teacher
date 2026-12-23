/* ───────── 입체 실험대: 동물의 생활 ─────────
   값·차례는 data.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   예상 전 그림(준비물·예상·오늘의 실험·실험 고르기)의 허물은 상자 속 솜에 싸여 다리와 머리 앞쪽이 보이지 않음 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 function live(){const r=R(),s=curStep(),id=s.id,no=V().no,f=fxi(),st=r.st||{};
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(no===1){
   if(s.k==='concl')return{k:'shell',m:[],hl:'fore',f:{x:0,y:.3,z:0,w:2.6,h:1.95,pit:.95}};
   if(id==='pred')return{k:'wrap',q:1};
   if(id==='dish')return{k:'shell',mv:r.done.dish||f?1:0,box:1,m:[],fx:f};
   if(id==='head'){const on=r.seen.lh||f;return{k:'shell',m:[],lp:on?'head':'side',f:on?VW.head:null,fx:f,keep:1}}
   if(id==='legs'){const on=r.act.legs,m=[];if(on)for(let i=0;i<NLEG;i++)m.push(st.lg&&st.lg[i]?1:0);return{k:'shell',m,tap:on&&!f?1:0,lp:f?'legs':on?'':'side',f:on?VW.legs:null,fx:f,keep:1}}
   if(id==='fore'){const c=UI.mq.cur;return{k:'shell',m:[],hl:c==='f'?'fore':c==='m'?'mid':'',lp:c==='f'?'fore':c==='m'?'mid':'side',f:c==='f'?VW.fore:c==='m'?VW.mid:null,fx:f,keep:1}}
   if(id==='draw')return{k:'shell',m:[],lp:f?'pan':'side',fx:f};
   if(id==='clean')return{k:'wash',on:r.done.clean||f?1:0,fx:f};
   return{k:'shell',m:[]}}
  if(no===2){
   if(s.k==='concl')return CMP(1,1,'');
   if(id==='float')return{k:'tank',cap:r.done.float||f?1:0,d:0,A:0,g:null,fx:f};
   if(id==='fanA'||id==='fanB'){const k=id==='fanA'?'A':'B',on=!!r.seen[k==='A'?'sa':'sb'],go=f==='sa'||f==='sb',hd=f==='hard'||f==='hard2';
    return{k:'tank',web:k==='B'?1:0,cap:1,d:on||go?CAPD[k]:0,A:on||go?AMP[k]:0,g:[k==='A'?'㈎':'㈏',on||go?PUSH[k]:0],hd:hd?1:0,fx:f}}
   if(id==='tape')return{k:'fan',web:r.done.tape||f?1:0,fx:f};
   if(id==='cmp')return CMP(r.seen.sab||f?1:0,0,f);
   if(id==='wipe')return{k:'tank',web:1,cap:1,d:CAPD.B,A:0,g:null,wipe:r.done.wipe||f?2:1,fx:f};
   return{k:'tank',cap:1,d:0,A:0,g:null}}
  if(s.k==='concl')return{k:'ice',dn:1,in:1,ch:1};
  if(id==='gear')return{k:'gear2',on:r.done.gear||f?1:0,fx:f};
  if(id==='vas')return{k:'bag',b:'V',vas:r.done.vas||f?1:0,sm:0,fx:f};
  if(id==='in1')return{k:'bag',b:'V',vas:1,sm:r.done.in1||f?1:0,sh:1,fx:f};
  if(id==='in2')return{k:'bag',b:'2',vas:1,sm:r.done.in2||f?1:0,sh:1,fx:f};
  if(id==='plan')return{k:'bag',b:'P',vas:0,sm:0};
  if(id==='dip'){const dp=r.seen.dp||f==='dp',out=r.seen.out||f==='out';return{k:'ice',in:1,dn:dp&&!out?1:0,ch:dp?1:0,aw:!dp?-1:0,fx:f==='long'?'':f}}
  return{k:'ice',in:0,dn:0,ch:0}}
 const AMP={A:.045,B:.15};
 const CMP=(on,cc,f)=>({k:'cmp',on,fx:f||''});
 const VW={head:{x:0,y:.4,z:-1.2,w:1.5,h:.74,pit:.72},legs:{x:0,y:.3,z:.02,w:2.6,h:1.86,pit:1.05},fore:{x:-.95,y:.35,z:-1.08,w:1.2,h:.62,pit:.8},mid:{x:-1.1,y:.35,z:-.55,w:1.6,h:.98,pit:.85}};
 const home=no=>[null,{k:'wrap',lp:1,f:{x:1.0,y:.35,z:0,w:6.2,h:1.5,pit:.66}},{k:'tank',cap:1,d:0,A:0,g:null,yaw:-.12,f:{x:0,y:1.35,z:0,w:4.2,h:2.0,pit:.42}},{k:'ice',in:0,dn:0,ch:0,yaw:-.12,nl:1,f:{x:0,y:2.05,z:0,w:4.6,h:2.5,pit:.22}}][no];
 const INTRO={'1dish':{k:'wrap',up:1,f:{x:.35,y:.4,z:0,w:4.3,h:2.1,pit:.72}},'1head':{k:'wrap',lp:2,f:{x:-1.75,y:.7,z:-.55,w:1.75,h:1.1,pit:.8}},'1legs':{k:'wrap',lp:3,q:2,f:{x:-1.75,y:.7,z:0,w:2.3,h:1.5,pit:.85}},'1fore':{k:'wrap',lp:4,q:3,f:{x:-1.75,y:.7,z:-.4,w:2,h:1.3,pit:.85}},
  '2float':{k:'tank',cap:1,d:0,A:0,g:null,nf:1,up:1,f:{x:0,y:1.2,z:0,w:3.6,h:2,pit:.5}},'2stir':{k:'tank',cap:1,d:0,A:0,g:null,sw:1,f:{x:-.3,y:1.5,z:0,w:3.6,h:2.1,pit:.4}},'2tape':{k:'fan',web:1,f:{x:.3,y:.1,z:0,w:3.1,h:1.9,pit:.95}},'2stir2':{k:'tank',web:1,cap:1,d:0,A:0,g:null,sw:1,f:{x:-.3,y:1.5,z:0,w:3.6,h:2.1,pit:.4}},
  '3vas':{k:'bag',b:'V',vas:1,sm:0,sp:1,f:{x:.75,y:.3,z:0,w:2.9,h:1.75,pit:.8}},'3in':{k:'bag',b:'2',vas:1,v0:1,sm:1,out:1,f:{x:0,y:.2,z:-.75,w:3.2,h:2.15,pit:.95}},'3dip':{k:'ice',in:1,dn:0,ch:0,aw:-1,nl:1,f:{x:0,y:2.25,z:0,w:3.6,h:2.35,pit:.2}},'3out':{k:'ice',in:1,dn:1,ch:0,aw:1,nl:1,f:{x:0,y:2.25,z:0,w:3.6,h:2.35,pit:.2}}};
 function sheet(no,cap){
  if(no===1){if(/^허물/.test(cap))return{k:'shell',m:rowDone('legs')?[1,1,1,1,1,1]:[],ar:1.5,f:{x:0,y:.3,z:0,w:2.75,h:2.05,pit:1.1}};if(/^앞/.test(cap))return{k:'shell',m:[],hl:rowDone('fore')?'fore':'',ar:1.7,f:{x:0,y:.35,z:-1,w:1.55,h:.8,pit:.8}};return{k:'shell',m:[],ar:1.7,f:{x:0,y:.45,z:-1.15,w:1.1,h:.65,pit:.75}}}
  if(no===2){const k=/^㈎/.test(cap)?'A':'B',on=rowDone(k==='A'?'rA':'rB');return{k:'tank',web:k==='B'?1:0,cap:1,d:on?CAPD[k]:0,A:on?AMP[k]:0,g:null,ar:2,f:{x:0,y:1.45,z:0,w:3.5,h:1.75,pit:.45}}}
  return{k:'ice',in:1,dn:1,ch:rowDone('feel')?1:0,ar:2.1,f:{x:0,y:1.75,z:0,w:5.2,h:2.1,pit:.2}}}

 function make(K){const{T,R,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,arrow,magnifier,dish,wood,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,edge,rim,tint,FF}=K;
  const V3=a=>new T.Vector3(a[0],a[1],a[2]);
  /* ── 모양 도우미 ── */
  function geo(P,U,C,I){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));if(C)g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
  /* z 방향으로 이어 붙인 고리들. r=[z, 반너비, 반높이, 가운데 y, 색 밝기]. e<1이면 네모에 가까운 단면 */
  function loft(rs,n,e){n=n||32;e=e||1;const P=[],U=[],C=[],I=[];rs.forEach((r,j)=>{for(let i=0;i<=n;i++){const a=i/n*6.28318,c=Math.cos(a),s=Math.sin(a),f=(v)=>Math.sign(v)*Math.pow(Math.abs(v),e);P.push(f(c)*r[1],r[3]+f(s)*r[2],r[0]);U.push(i/n*2,r[0]*.6);const k=r[4]==null?1:r[4];C.push(k,k*(.98),k*.94)}});
   for(let j=0;j<rs.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,a+1,b,b+1)}
   return geo(P,U,C,I.reverse())}
  /* 굵기가 바뀌는 관(다리·더듬이·가시) */
  function sweep(pts,rf,seg,n){const cv=new T.CatmullRomCurve3(pts.map(V3)),S=seg||16;n=n||12;const F=cv.computeFrenetFrames(S,false),P=[],U=[],C=[],I=[];for(let j=0;j<=S;j++){const u=j/S,c=cv.getPointAt(u),r=Math.max(.0015,rf(u));for(let i=0;i<=n;i++){const a=i/n*6.28318,v=F.normals[j].clone().multiplyScalar(Math.cos(a)*r).addScaledVector(F.binormals[j],Math.sin(a)*r).add(c);P.push(v.x,v.y,v.z);U.push(i/n,u*2);const k=1-.28*u;C.push(k,k*.97,k*.92)}}
   for(let j=0;j<S;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b,a+1,b+1,b)}return geo(P,U,C,I)}
  const speck=(c,cs,n,w)=>tex(canvas(256,256,(x,W)=>{x.fillStyle=c;x.fillRect(0,0,W,W);for(let i=0;i<n;i++){x.fillStyle=cs[i%cs.length];x.globalAlpha=.10+rnd(i,2)*.22;x.beginPath();x.ellipse(rnd(i,4)*W,rnd(i,6)*W,1+rnd(i,8)*w,1+rnd(i,9)*w*.6,rnd(i,3)*3,0,7);x.fill()}x.globalAlpha=1}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});

  /* ── 매미 애벌레의 허물: 갈색의 얇고 윤기 있는 껍질, 등이 세로로 갈라짐, 마디가 있는 배, 굵고 뾰족한 앞다리 ── */
  const shT=speck('#A9692C',['#5E3110','#D39A54','#7E4517','#DDAE6C'],460,8);
  const shM=()=>phy('#FFFFFF',{map:shT,vertexColors:true,roughness:.36,clearcoat:.55,clearcoatRoughness:.3,emissive:'#7A3E0C',emissiveIntensity:.16});
  const bodyM=shM(),jM=phy('#8A5020',{roughness:.34,clearcoat:.6}),dkM=std('#1E0F05',{roughness:.95}),thM=std('#F4EEE0',{roughness:.8}),eyeM=phy('#8A4E1C',{roughness:.12,clearcoat:1,emissive:'#5A2B08',emissiveIntensity:.25});
  function exuvia(o){o=o||{};const g=G(),legs=[];
   /* 배: 마디마다 뒤쪽이 살짝 겹침 */
   const ab=[],N=9,Wf=z=>.63*Math.sqrt(Math.max(.0,1-Math.pow((z-.62)/1.12,2)));for(let i=0;i<N;i++){const a=.02+i*1.68/N,b=a+1.68/N;[[a,.93,.5],[a+.012,.955,.72],[a+(b-a)*.35,1,.98],[a+(b-a)*.8,1.035,1.08],[b-.004,1.045,.9],[b,.985,.55]].forEach(q=>{const w=Math.max(.02,Wf(q[0]))*q[1];ab.push([q[0],w,w*.66,.43-Math.max(0,q[0]-.9)*.1,q[2]])})}
   ab.push([1.73,.12,.09,.34,.7],[1.75,.001,.001,.34,.6]);M(g,loft(ab,40),bodyM);
   /* 가슴: 앞판 + 등이 솟은 뒤판 */
   M(g,loft([[-.98,.36,.2,.46,.7],[-.95,.52,.29,.46,.95],[-.8,.64,.34,.46,1.05],[-.62,.69,.37,.46,1.02],[-.52,.67,.36,.46,.8],[-.49,.6,.3,.46,.55]],40),bodyM);
   const TH=[[-.53,.56,.33,.46,.6],[-.48,.64,.4,.46,.9],[-.3,.68,.45,.46,1.05],[-.08,.66,.45,.46,1.05],[.1,.6,.4,.45,.95],[.2,.54,.34,.44,.7],[.24,.4,.24,.42,.55]];M(g,loft(TH,40),bodyM);
   const top=(z,x)=>{const L=z<-.5?[[-.98,.36,.2],[-.95,.52,.29],[-.8,.64,.34],[-.62,.69,.37],[-.5,.67,.36]]:TH;let a=L[0],b=L[L.length-1];for(let i=0;i<L.length-1;i++)if(z>=L[i][0]&&z<=L[i+1][0]){a=L[i];b=L[i+1]}const u=cl((z-a[0])/(b[0]-a[0]||1)),w=a[1]+(b[1]-a[1])*u,h=a[2]+(b[2]-a[2])*u;return .46+h*Math.sqrt(Math.max(0,1-x*x/w/w))};
   /* 등의 갈라진 틈: 어두운 속 + 들린 가장자리 + 흰 실 */
   {const P=[],U=[],I=[],n=22,Lp=[[],[]];for(let i=0;i<=n;i++){const u=i/n,z=-.94+u*1.12,w=(.015+.1*Math.pow(Math.max(0,Math.sin(u*3.1416)),.8))*(1+.09*Math.sin(i*2.3)),y=top(z,0)+.012;P.push(-w,y,z,0,y-.0,z,w,y,z);U.push(0,u,.5,u,1,u);Lp[0].push([-w,y+.012,z]);Lp[1].push([w,y+.012,z])}for(let i=0;i<n;i++){const a=i*3;I.push(a,a+3,a+1,a+1,a+3,a+4,a+1,a+4,a+2,a+2,a+4,a+5)}
    M(g,geo(P,U,null,I),std('#1E0F05',{roughness:.95,side:T.DoubleSide}),0,0,0,1);Lp.forEach(L=>M(g,sweep(L,u=>.02*Math.sin(Math.max(.08,u)*3)+.006,30,8),bodyM));[[-.62,.05],[-.3,-.03],[-.1,.04]].forEach((q,i)=>M(g,tube([[-.07,top(q[0],0)+.02,q[0]],[q[1],top(q[0],0)+.05,q[0]+.05],[.07,top(q[0],0)+.02,q[0]+.1]],.006,10),thM,0,0,0,1))}
   /* 짧은 날개 싹 두 쌍: 가슴 옆에 붙은 납작한 덮개 */
   [-1,1].forEach(s=>[[.60,.50,.0,.15,.5,.98],[.565,.6,-.12,.13,.42,1]].forEach((w,i)=>{const m=M(g,loft([[-1,.05,.12,0,.6],[-.85,.5,.5,0,.9],[-.3,.95,.9,0,1],[.3,1,1,0,1.05],[.75,.72,.8,0,.9],[.95,.3,.5,0,.6],[1,.05,.1,0,.5]],20),bodyM,s*w[0],w[1],w[2]+.12);m.scale.set(w[3],.05,w[4]);m.rotation.set(.08,-s*.1,-s*.95)}));
   /* 머리 */
   M(g,loft([[-1.3,.1,.06,.4,.6],[-1.27,.24,.14,.41,.9],[-1.18,.38,.2,.43,1.05],[-1.05,.47,.23,.45,1.05],[-.95,.47,.23,.45,.85],[-.9,.4,.2,.45,.6]],36),bodyM);
   M(g,loft([[-1.42,.03,.03,.34,.6],[-1.39,.11,.09,.35,.9],[-1.3,.165,.14,.37,1.05],[-1.18,.17,.14,.41,1],[-1.08,.1,.1,.46,.8]],24),bodyM);
   for(let i=0;i<4;i++)[-1,1].forEach(s=>{const m=M(g,box(.09,.012,.012),dkM,s*.09,.485-i*.018,-1.2-i*.045,1);m.rotation.z=-s*.35});
   [-1,1].forEach(s=>{const e=M(g,sph(.135,24),eyeM,s*.455,.5,-1.05);e.scale.set(.95,1.02,1.1)});
   const an=G();g.add(an);if(!o.wrap)[-1,1].forEach(s=>{const L=[[s*.17,.46,-1.28],[s*.23,.53,-1.42],[s*.34,.56,-1.6],[s*.5,.5,-1.8]];M(an,sweep(L,u=>.034-.026*u,22,10),bodyM);const c=new T.CatmullRomCurve3(L.map(V3));for(let i=1;i<7;i++){const q=c.getPointAt(i/7.4);M(an,sph(.037-.0036*i,10),jM,q.x,q.y,q.z)}});
   /* 다리: 번호는 draw.js의 다리 차례(0 왼쪽 앞 … 5 오른쪽 뒤)와 같음 */
   if(!o.wrap)for(let i=0;i<6;i++){const s=i%2?1:-1,q=i>>1,L=G(),m=shM(),m2=jM.clone();g.add(L);const a=(p)=>[p[0]*-s*-1,p[1],p[2]],mm=(x,y,z)=>[s*x,y,z];
    if(q===0){/* 앞다리: 굵은 넓적다리 + 낫처럼 굽고 끝이 뾰족한 종아리 + 가시 */
     M(L,sph(.15,18),m2,s*.5,.34,-.62);M(L,sweep([mm(.46,.36,-.6),mm(.72,.46,-.76),mm(1.0,.5,-.9),mm(1.13,.45,-.98)],u=>.105+.075*Math.sin(u*3.1)-.015*u,20,16),m);M(L,sph(.105,16),m2,s*1.13,.45,-.98);
     M(L,sweep([mm(1.13,.45,-.97),mm(1.2,.42,-1.16),mm(1.17,.33,-1.36),mm(1.03,.2,-1.55),mm(.92,.08,-1.63)],u=>.105*Math.pow(1-u,.62)+.004,26,14),m);
     [[1.0,.5,-1.05,.86,.42,-1.2,.05],[.84,.47,-.94,.74,.4,-1.06,.036],[1.1,.36,-1.28,.95,.28,-1.33,.042],[1.12,.29,-1.42,1.02,.2,-1.43,.03]].forEach(t=>M(L,sweep([mm(t[0],t[1],t[2]),mm((t[0]+t[3])/2,(t[1]+t[4])/2+.01,(t[2]+t[5])/2),mm(t[3],t[4],t[5])],u=>t[6]*(1-u)+.003,8,10),m))}
    else{const A=q===1?[[.55,.36,-.2],[.92,.62,-.16],[1.3,.68,-.12],[1.46,.36,.2],[1.54,.07,.46]]:[[.5,.36,.16],[.85,.62,.36],[1.18,.7,.56],[1.34,.38,.98],[1.4,.07,1.3]];
     M(L,sph(.1,16),m2,s*A[0][0],A[0][1],A[0][2]);M(L,sweep([mm(...A[0]),mm(...A[1]),mm(...A[2])],u=>.062+.024*Math.sin(u*3.1),16,12),m);M(L,sph(.066,14),m2,s*A[2][0],A[2][1],A[2][2]);M(L,sweep([mm(...A[2]),mm(...A[3]),mm(...A[4])],u=>.056-.02*u,18,12),m);
     const e=A[4],d=q===1?[.08,-.05,.13]:[.05,-.05,.15];M(L,sweep([mm(...e),mm(e[0]+d[0],e[1]+d[1]+.02,e[2]+d[2]),mm(e[0]+d[0]*2,.03,e[2]+d[2]*1.8)],u=>.034-.022*u,8,8),m);
     for(let h=0;h<5;h++){const u=.15+h*.17,x=A[3][0]+(A[4][0]-A[3][0])*u,y=A[3][1]+(A[4][1]-A[3][1])*u,z=A[3][2]+(A[4][2]-A[3][2])*u;M(L,sweep([mm(x,y,z),mm(x+.05,y-.03,z+.02),mm(x+.1,y-.07,z+.03)],v=>.009*(1-v)+.001,4,5),m,0,0,0,1)}}
    legs.push({g:L,m,m2})}
   contact(g,0,.15,2.2,3.5,.62);if(!o.wrap)[-1,1].forEach(s=>{contact(g,s*1.05,-1.1,1,1.1,.4);contact(g,s*1.3,.2,1,1.3,.3);contact(g,s*1.2,.95,1,1.2,.3)});
   return{g,legs}}
  /* 솜 */
  const cotT=speck('#FFFFFF',['#DCE3E8','#F3F6F8','#CBD5DC'],500,14),cotM=std('#FFFFFF',{map:cotT,bumpMap:cotT,bumpScale:3,roughness:1});
  /* 두꺼운 종이 상자(뚜껑 없음) + 솜 */
  function specBox(w,d,h){const g=G(),k=std('#C99A62',{roughness:.9}),k2=std('#B5834B',{roughness:.92}),t=.07;M(g,box(w,t,d),k2,0,t/2,0);[[0,-d/2,w+t,t],[0,d/2,w+t,t]].forEach(a=>M(g,box(a[2],h,a[3]),k,a[0],h/2,a[1]));[-1,1].forEach(s=>M(g,box(t,h,d),k,s*w/2,h/2,0));
   const n=70,im=new T.InstancedMesh(sph(.34,14),cotM,n),o=new T.Object3D();for(let i=0;i<n;i++){const kx=1+rnd(i,5)*.4,kz=1+rnd(i,7)*.4;o.position.set((rnd(i,1)-.5)*(w-.75*kx-.12),h*.36+rnd(i,3)*.09,(rnd(i,2)-.5)*(d-.75*kz-.12));o.scale.set(kx,.55+rnd(i,6)*.3,kz);o.rotation.y=0;o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.receiveShadow=true;im.castShadow=true;g.add(im);contact(g,0,.05,w*1.4,d*1.35,.7);return g}
  /* 허물을 솜으로 감쌈: 다리·머리 앞쪽 자리를 솜이 덮음 */
  function cotRing(s){const g=G(),n=44,im=new T.InstancedMesh(sph(.3,14),cotM,n),o=new T.Object3D();for(let i=0;i<n;i++){const a=i/n*6.283,f=Math.max(0,-Math.sin(a)),k=1+rnd(i,1)*.16;o.position.set(Math.cos(a)*.86*k,.32+rnd(i,2)*.12+f*.1,Math.sin(a)*(Math.sin(a)<0?1.36:1.78)*k+.06);o.scale.set(1.1+rnd(i,3)*.35,.9+rnd(i,4)*.35,1.1+rnd(i,5)*.4);o.rotation.set(rnd(i,6)*3,rnd(i,7)*3,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=im.receiveShadow=true;g.add(im);if(s)g.scale.setScalar(s);return g}
  function wrapped(s){const g=G();g.add(exuvia({wrap:1}).g,cotRing());g.scale.setScalar(s);return g}
  function qSign(p,x,y,z,s){const m=decal(p,s,s,(c,w,h)=>{c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=w*.05;c.strokeStyle='#2F68B0';c.stroke();c.fillStyle='#1F3F70';c.font='800 '+w*.68+'px '+FF;c.textAlign='center';c.textBaseline='middle';c.fillText('?',w/2,h*.54)},x,y,z,{rx:-.75});m.renderOrder=20;m.material.depthTest=false;return m}
  function chk(p){const g=G();const d=M(g,cyl(.17,.17,.05,28),phy('#1F6FD0',{roughness:.3,clearcoat:.6}),0,0,0);const r=M(g,tor(.17,.022),std('#FFFFFF'),0,.02,0,1);r.rotation.x=Math.PI/2;decal(g,.28,.28,(x,w,h)=>{x.strokeStyle='#FFFFFF';x.lineWidth=w*.15;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(w*.2,h*.52);x.lineTo(w*.42,h*.74);x.lineTo(w*.82,h*.28);x.stroke()},0,.032,0,{rx:-Math.PI/2});p.add(g);return g}
  const flatLoupe=()=>{const g=G(),m=magnifier();m.rotation.set(-Math.PI/2,0,.55);g.add(m);return g};

  const MK={};
  /* 솜에 싸인 허물이 든 상자 · 빈 접시 */
  MK.wrap=()=>{const g=G(),b=specBox(2.7,3.3,.62),w=wrapped(.72),d=dish({r:1.75,h:.32}),lp=flatLoupe(),ar=arrow(g,[-.55,1.35,0],[1.25,1.1,0],'#FFC93C',.08);b.position.x=-1.75;w.position.set(-1.75,.22,0);d.g.position.x=2;g.add(b,w,d.g,lp);const q=qSign(g,2,.6,0,.95);
   return{g,items:[{x:-1.75,y:.4,z:0,w:1.6,h:1.35,pit:.8,n:'매미 애벌레의 허물',bx:[2.7,1.1,3.3,.5]},{x:2,y:.2,z:0,w:1.8,h:1.5,pit:.75,n:'페트리 접시',bx:[3.5,.6,3.5,.3]}],fit:()=>({x:.15,y:.25,z:0,w:4.2,h:1.75,pit:.72}),
    pose(s){ar.visible=!!s.up;q.visible=!!s.q;if(s.q>1)q.position.set(-1.75+[0,0,.98,.62][s.q],1.05,[0,0,.1,-.75][s.q]);else q.position.set(2,.55,0);lp.visible=!!s.lp;if(s.lp){const L=[0,[4.72,.12,-.5,.85],[-1.75,1.25,-.82,.62],[-2.62,1.2,.05,.62],[-2.3,1.2,-.78,.55]][s.lp];lp.position.set(L[0],L[1],L[2]);lp.scale.setScalar(L[3])}}}};
  /* 페트리 접시 위의 허물 */
  MK.shell=()=>{const g=G(),d=dish({r:2.25,h:.3}),E=exuvia(),lp=flatLoupe(),b=specBox(3.5,3.9,.62),mk=[],KN=[[-1.13,.75,-.98],[1.13,.75,-.98],[-1.3,.95,-.12],[1.3,.95,-.12],[-1.18,.97,.56],[1.18,.97,.56]];M(d.g,cyl(2.18,2.18,.012,64),std('#F2F5F6',{roughness:.7}),0,.058,0,1).receiveShadow=true;g.add(d.g,E.g,lp,b);b.position.set(-4.9,0,0);KN.forEach(k=>{const c=chk(g);c.position.set(...k);mk.push(c)});
   const glow=new T.Color('#FF8A1E');
   const HB=[[-.98,.35,-1.12,.85,1.1],[.98,.35,-1.12,.85,1.1],[-1.15,.4,.02,1,.75],[1.15,.4,.02,1,.75],[-1.1,.4,.88,.95,1],[1.1,.4,.88,.95,1]];
   const items=[{x:0,y:.45,z:-1.12,w:1.3,h:.75,pit:.75,n:'머리',bx:[1.1,.9,.9,.5]},{x:0,y:.4,z:.75,w:1.4,h:1.1,pit:.8,n:'몸',bx:[1.1,.9,1.9,.5]}].concat(HB.map((q,i)=>({x:q[0],y:q[1],z:q[2],w:1,h:.8,pit:.8,n:i<2?'앞다리':i<4?'가운데 다리':'뒷다리',bx:[q[3],1.2,q[4],.6],sel:s=>s.tap?'[data-leg="'+i+'"]':''})));
   return{g,items,noItems:s=>!!s.box||!!s.fx,fit:s=>s.box?{x:-1.7,y:.3,z:0,w:5.4,h:2.1,pit:.78}:{x:.65,y:.2,z:0,w:3.55,h:1.95,pit:.88},
    pose(s,p){const q=s.fx?p:1,u=s.box?(s.mv?sm(q,.08,.9):0):1;b.visible=!!s.box;E.g.position.set(-4.9*(1-u),(s.box?.34*(1-u):0)+.065+Math.sin(u*Math.PI)*1.25,0);E.g.rotation.z=Math.sin(u*Math.PI)*-.07;
     mk.forEach((c,i)=>c.visible=!!(s.m&&s.m[i]));items.forEach((it,i)=>{if(it.hit)it.hit.position.y=s.tap&&i<2?-50:it.bx[3]});
     E.legs.forEach((l,i)=>{const h=s.hl==='fore'&&i<2||s.hl==='mid'&&(i===2||i===3);l.m.emissive.set(h?glow:'#7A3E0C');l.m.emissiveIntensity=h?.42:.16;l.m2.emissive.set(h?glow:'#000000');l.m2.emissiveIntensity=.35});
     const S=[3.35,.12,-.5,1],D={side:S,head:[0,1.0,-1.12,.92],legs:[-1.1,1.3,.1,1.05],fore:[-1.05,1.05,-1.2,.74],mid:[-1.38,1.2,.05,.72]}[s.lp];lp.visible=!!s.lp&&!s.box&&(s.lp==='side'||(!!s.fx&&p<.97));if(s.lp==='pan'){const a=q*Math.PI*2-1.57;lp.position.set(Math.cos(a)*1.0,1.15,Math.sin(a)*.95+.25);lp.scale.setScalar(.95)}
     else if(D){const e=s.fx?ease(q*1.2):1;lp.position.set(S[0]+(D[0]-S[0])*e,S[1]+(D[1]-S[1])*e+Math.sin(e*3.14)*.5,S[2]+(D[2]-S[2])*e);lp.scale.setScalar(S[3]+(D[3]-S[3])*e)}}}};
  /* 정리: 허물은 상자에, 손은 세면대에서 */
  function sink(){const g=G(),w=phy('#F6F9FB',{roughness:.22,clearcoat:.8}),s=rshape(4.4,3.5,.45),h=new T.Path();h.absellipse(0,-.2,1.6,1.12,0,Math.PI*2);s.holes.push(h);M(g,ext(s,.3,.05),w,0,.75,0);
   const bw=M(g,new T.LatheGeometry([[0,.0],[.5,.02],[.82,.16],[.97,.5],[1.01,.86]].map(p=>new T.Vector2(p[0],p[1])),48),phy('#EEF4F7',{roughness:.25,clearcoat:.8,side:T.DoubleSide}),0,.16,.2);bw.scale.set(1.6,1,1.12);
   M(g,cyl(.13,.13,.03,24),steel,0,.19,.2);const wt=M(g,cyl(1,1,.02,48),tint('#A8D8EE',.55),0,.48,.2,1);wt.scale.set(1.3,1,.92);
   M(g,cyl(.24,.28,.12,28),steel,0,1.1,-1.25);M(g,cyl(.13,.15,.9,24),steel,0,1.55,-1.25);M(g,tube([[0,1.95,-1.25],[0,2.12,-1.05],[0,2.12,-.55],[0,2.0,-.3],[0,1.85,-.28]],.105,30),steel);const lv=M(g,rbox(.16,.07,.6,.06),steel,0,2.12,-1.4);lv.rotation.x=.25;
   const st=M(g,cyl(.06,.075,1.4,16),phy('#CDEBF8',{transparent:true,opacity:.7,roughness:.05,clearcoat:1}),0,1.17,-.28,1);
   const so=G();M(so,rbox(.8,.05,.55,.12),phy('#DCE5EA',{roughness:.3}),0,0,0);M(so,rbox(.62,.2,.38,.14),phy('#F2B8CE',{roughness:.35,clearcoat:.4}),0,.05,0);so.position.set(1.72,1.05,-1.2);g.add(so);
   const n=46,bb=new T.InstancedMesh(sph(.13,14),phy('#FFFFFF',{transparent:true,opacity:.82,roughness:.12,clearcoat:1}),n),o=new T.Object3D();for(let i=0;i<n;i++){const a=rnd(i,1)*6.28,r=Math.sqrt(rnd(i,2));o.position.set(Math.cos(a)*r*1.05,.52+rnd(i,3)*.16,.38+Math.sin(a)*r*.68);o.scale.setScalar(.45+rnd(i,4)*1.05);o.updateMatrix();bb.setMatrixAt(i,o.matrix)}g.add(bb);contact(g,0,0,5.6,4.6,.7);return{g,st,bb,wt}}
  MK.wash=()=>{const g=G(),b=specBox(2.5,3,.62),E=exuvia(),d=dish({r:1.55,h:.28}),S=sink();E.g.scale.setScalar(.62);b.position.set(-3.9,0,.2);d.g.position.set(-.55,0,.35);S.g.position.set(3.15,0,0);S.g.scale.setScalar(.92);g.add(b,E.g,d.g,S.g);
   return{g,items:[{x:-3.9,y:.5,z:.2,w:1.6,h:1.3,pit:.8,n:'허물을 담은 상자',bx:[2.5,1,3,.5]},{x:3.15,y:.9,z:0,w:2.4,h:1.6,pit:.6,n:'세면대',bx:[4,2,3.2,1]}],noItems:s=>!s.on||!!s.fx,fit:()=>({x:0,y:.65,z:.1,w:5.9,h:2.05,pit:.62}),live:s=>!!s.on,
    pose(s,p,t){const q=s.fx?p:1,u=s.on?sm(q,.04,.5):0;E.g.position.set(-.55-3.35*u,.06+.33*u+Math.sin(u*Math.PI)*1.1,.35-.15*u);const v=s.on?sm(q,.5,.75):0;S.st.visible=v>.05;S.st.scale.set(1+Math.sin(t*.02)*.05,v,1);S.st.position.y=1.86-.69*v;S.wt.visible=v>.4;S.bb.visible=v>.6;S.bb.scale.y=.4+.6*(s.on?sm(q,.65,1):0);S.bb.position.y=.3*(1-S.bb.scale.y)}}};

  /* ── 원형 수조 · 뚜껑 · 부챗살 ── */
  const TR=3.1,TH0=1.55,WL=1.08,X0=-1.1,UN=.48,watM=tint('#57AEDD',.5);K.onTone(d=>{watM.opacity=d?.62:.5});
  const capG=(()=>{const L=[];return{b:lat([[0,.17],[.225,.17],[.262,.145],[.27,.11],[.27,-.12],[.245,-.12],[.24,.1],[0,.1]],44),r:box(.016,.2,.022)}})(),capM=phy('#DE3E31',{roughness:.38,clearcoat:.4});
  function pcap(){const g=G();M(g,capG.b,capM);const n=44,im=new T.InstancedMesh(capG.r,capM,n),o=new T.Object3D();for(let i=0;i<n;i++){const a=i/n*6.283;o.position.set(Math.cos(a)*.272,-.01,Math.sin(a)*.272);o.rotation.y=-a;o.updateMatrix();im.setMatrixAt(i,o.matrix)}g.add(im);const r=M(g,tor(.17,.009),std('#B52A20'),0,.171,0,1);r.rotation.x=Math.PI/2;return g}
  /* 부챗살: 대나무 살 여섯, 손잡이 쪽이 못으로 묶임. 원점 = 못, 살은 -y로 펼쳐짐 */
  const NR=6,SP=1.02,FL=2.45,ribM=wood('#C89456'),tapM=phy('#F4E29A',{transparent:true,opacity:.66,roughness:.18,clearcoat:.8,side:T.DoubleSide,depthWrite:false});
  function fan(){const g=G(),A=[];for(let i=0;i<NR;i++)A.push(-SP/2+SP*i/(NR-1));const rs=new T.Shape();rs.moveTo(-.05,.38);rs.quadraticCurveTo(0,.44,.05,.38);rs.lineTo(.062,-.6);rs.lineTo(.045,-FL);rs.quadraticCurveTo(0,-FL-.05,-.045,-FL);rs.lineTo(-.062,-.6);rs.closePath();const rg=new T.ExtrudeGeometry(rs,{depth:.035,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2});
   A.forEach((a,i)=>{const m=M(g,rg,ribM,0,0,(i-(NR-1)/2)*.03);m.rotation.z=a});const pn=M(g,cyl(.065,.065,.3,20),steel,0,0,.02);pn.rotation.x=Math.PI/2;
   const W=[];for(let i=0;i<NR-1;i++){const a=A[i],b=A[i+1],pt=(t,r)=>[Math.sin(t)*r,-Math.cos(t)*r],s=new T.Shape(),q=[pt(a,.95),pt(a,FL-.06),pt(b,FL-.06),pt(b,.95)];q.forEach((c,j)=>j?s.lineTo(c[0],c[1]):s.moveTo(c[0],c[1]));s.closePath();const m=M(g,new T.ShapeGeometry(s),tapM,0,0,.075,1);m.castShadow=true;m.renderOrder=7;const e=M(g,new T.ShapeGeometry(s),tapM,0,0,-.055,1);e.renderOrder=6;W.push([m,e,(a+b)/2])}
   return{g,W}}
  /* 물결이 이는 물 윗면 */
  function surf(r){const n=46,m=84,P=[],U=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const a=i/m*6.28318,q=r*j/n;P.push(Math.cos(a)*q,0,Math.sin(a)*q);U.push(0,0)}for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i,b=a+m+1;I.push(a,a+1,b,a+1,b+1,b)}const g=geo(P,U,P.map(()=>1),I),pa=g.attributes.position,na=g.attributes.normal,ca=g.attributes.color,c0=new T.Color('#57AEDD'),c1=new T.Color('#FFFFFF');let key='';
   return{g,set(A,ph){const k=A.toFixed(4)+ph.toFixed(2);if(k===key)return;key=k;for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),dx=x+1.7,R0=Math.hypot(dx,z)+.001,e=A*Math.exp(-.2*R0)*Math.min(1,R0*1.6),f=6.2*R0-ph;pa.setY(i,e*Math.sin(f));{const w=sm(Math.sin(f),.45,1)*Math.min(1,e*13);ca.setXYZ(i,c0.r+(c1.r-c0.r)*w,c0.g+(c1.g-c0.g)*w,c0.b+(c1.b-c0.b)*w)}const d=e*6.2*Math.cos(f),nx=-d*dx/R0,nz=-d*z/R0,L=Math.hypot(nx,1,nz);na.setXYZ(i,nx/L,1/L,nz/L)}pa.needsUpdate=na.needsUpdate=ca.needsUpdate=true}}}
  function tankSet(){const g=G(),b=lat([[0,.03],[TR-.2,.03],[TR-.05,.08],[TR,.2],[TR,TH0],[TR+.07,TH0+.05],[TR+.05,TH0+.09],[TR-.03,TH0+.05],[TR-.05,.24]],96);
   const wb=M(g,lat([[0,.07],[TR-.22,.07],[TR-.08,.2],[TR-.06,WL]],80),watM,0,0,0,1);wb.renderOrder=3;const sf=surf(TR-.06),wm=watM.clone();wm.side=T.DoubleSide;wm.vertexColors=true;wm.color.set('#FFFFFF');wm.roughness=.06;wm.envMapIntensity=1.5;K.onTone(d=>{wm.opacity=d?.66:.55});const ws=M(g,sf.g,wm,0,WL,0,1);ws.renderOrder=4;
   M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=6;M(g,b,edge,0,0,0,1).renderOrder=5;[[TR+.05,TH0+.07,.035],[TR-.05,WL+.01,.012]].forEach(a=>{const t=M(g,new T.TorusGeometry(a[0],a[2],10,96),rim,0,a[1],0,1);t.rotation.x=Math.PI/2;t.renderOrder=6});contact(g,.1,.1,8,7.8,.6);
   /* 물속 눈금(이 실험관에서 그려 넣은 것) */
   const rl=decal(g,UN*8,.72,(x,w,h)=>{const u=w/8;x.fillStyle='rgba(255,255,255,.94)';x.beginPath();x.roundRect(2,2,w-4,h-4,14);x.fill();x.fillStyle='#17344E';for(let i=0;i<=7;i++){const X=u*(i+.5);x.fillRect(X-2,4,4,h*.3);x.font='800 '+h*.54+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(String(i),X,h*.67)}},X0+UN*3.5,WL-.02,.8,{rx:-Math.PI/2,mat:{emissive:'#FFFFFF',emissiveIntensity:.12}});rl.renderOrder=8;rl.material.depthTest=true;rl.position.y=WL+.125;
   const c=pcap();g.add(c);const F=fan(),FG=G();FG.add(F.g);FG.position.set(-2.12,3.02,-.15);FG.rotation.y=.98;g.add(FG);
   return{g,F,FG,c,rl,set(o){const A=o.A||0,ph=o.ph||0;sf.set(A,ph);c.visible=!!o.cap;const x=X0+UN*(o.d||0),R0=x+1.7,wv=A*Math.exp(-.2*R0)*Math.sin(6.2*R0-ph);c.position.set(x,WL+.07+(o.cy||0)+wv,0);c.rotation.z=-A*1.6*Math.cos(6.2*R0-ph);c.scale.setScalar(1.12);
     FG.visible=!o.nf;F.g.rotation.x=o.sw||0;F.W.forEach(w=>{w[0].visible=w[1].visible=!!o.web});}}}
  /* '손에 드는 힘'·'차가운 느낌' 다섯 칸 기둥 */
  const onG=std('#35B587',{emissive:'#1E8D65',emissiveIntensity:.5,roughness:.4}),onB=std('#3F8BE8',{emissive:'#1C5FC0',emissiveIntensity:.55,roughness:.35}),offM=std('#E9EEF1',{transparent:true,opacity:.42,roughness:.6});
  function cols(p,n,on,nm,ttl,gap){const g=G(),L=[];for(let i=0;i<n;i++)L.push([0,1,2,3,4].map(k=>M(g,box(.62,.3,.5),offM,(i-(n-1)/2)*(gap||.95),.2+k*.37,0)));const tg=(nm||[]).map((t,i)=>tag(g,t,(i-(n-1)/2)*(gap||.95),.62,.8,-.5)),c=tag(g,ttl,0,0,1.9,0);c.position.set(0,2.42,0);p.add(g);
   return{g,tg,c,ty:2.42,set(v){c.position.set(0,this.ty,0);c.visible=!narrow();L.forEach((a,i)=>a.forEach((m,k)=>m.material=k<v[i]?on:offM))}}}
  const cnt=(v,q)=>Math.min(v,Math.floor(cl(q)*5.01));
  const dropG=lat([[0,-.09],[.05,-.06],[.062,-.02],[.04,.05],[0,.12]],14),drM=phy('#8FD0F0',{transparent:true,opacity:.85,roughness:.05,clearcoat:1});
  function clothG(){const s=new T.PlaneGeometry(1.9,1.3,30,20);const a=s.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);a.setZ(i,.09+.07*Math.sin(x*4+y*2.4)*Math.cos(y*3.4)+.02*Math.sin(x*11))}s.computeVertexNormals();return s}
  const clT=tex(canvas(256,256,(x,w)=>{x.fillStyle='#7FB2E0';x.fillRect(0,0,w,w);x.fillStyle='rgba(255,255,255,.75)';[30,46,210,226].forEach(q=>{x.fillRect(0,q,w,6);x.fillRect(q,0,6,w)});for(let i=0;i<w;i+=4){x.fillStyle='rgba(30,70,120,.10)';x.fillRect(0,i,w,1);x.fillRect(i,0,1,w)}}));
  function cloth(){const g=G(),m=M(g,clothG(),std('#FFFFFF',{map:clT,roughness:.95,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;contact(g,0,.05,2.5,1.9,.6);return g}
  MK.tank=()=>{const g=G(),t=tankSet(),C=cols(g,1,onG,['㈎'],'손에 드는 힘'),pu=G(),cw=cloth(),ar=arrow(g,[-1.1,2.75,0],[-1.1,1.6,0],'#FFC93C',.09),a2=arrow(g,[-1.55,2.3,.95],[-.15,2.3,.95],'#FFC93C',.09);g.add(t.g,pu,cw);C.g.position.set(4.35,0,.3);
   const sp=new T.InstancedMesh(dropG,drM,26),o=new T.Object3D();sp.frustumCulled=false;g.add(sp);
   [[3.55,1.35,.34],[3.95,.9,.22],[4.35,1.6,.28],[4.75,1.05,.36],[3.3,2.0,.24],[5.1,1.7,.2],[4.1,2.15,.3]].forEach(a=>{const m=M(pu,sph(a[2],20),drM,a[0],0,a[1],1);m.scale.set(1.15,.13,.8);m.receiveShadow=true});
   return{g,items:[{x:.5,y:1.1,z:.2,w:2.3,h:.95,pit:.75,n:'뚜껑과 눈금',bx:[4,.5,1.7,1.15]},{x:-1.95,y:2,z:0,w:1.9,h:1.5,pit:.25,n:'부챗살',bx:[1.8,2.2,1.6,2.6]}],noItems:s=>!!s.fx||!s.cap,live:s=>s.A>0,
    fit:s=>s.wipe?{x:1.1,y:1.2,z:.3,w:5.2,h:2.25,pit:.5}:s.g?{x:.8,y:1.3,z:0,w:4.8,h:2.25,pit:.42}:{x:s.cap?0:.4,y:1.3,z:0,w:4.8,h:2.25,pit:.42},
    pose(s,p,tm){const q=s.fx?p:1,go=s.fx==='sa'||s.fx==='sb',ph=(tm%62832)*.0052;let A=s.A,d=s.d,sw=s.sw?-.2:0,cy=0;
     if(go){A=s.A*sm(q,.04,.35);d=s.d*sm(q,.12,.96);sw=Math.sin(q*Math.PI*6)*.2*(1-sm(q,.9,1))}else if(s.hd){A=.17*sm(q,0,.3);sw=Math.sin(q*Math.PI*6)*.3}
     if(s.fx==='float'){cy=(1-ease(q*1.6))*1.9;A=.02*sm(q,.45,.6)*(1-sm(q,.7,1))}if(s.up)cy=1.1;ar.visible=!!s.up;if(s.up){ar.position.set(-1.1,2.0,0);ar.scale.setScalar(.55)}a2.visible=!!s.sw;
     t.set({A,ph,d,cy,cap:s.cap,web:s.web,sw,nf:s.nf});if(s.hd)t.c.position.x=X0;if(!s.cap){t.c.visible=true;t.c.position.set(4.1,.14,1.2);t.c.scale.setScalar(1.25)}
     sp.visible=!!s.hd;if(s.hd)for(let i=0;i<26;i++){const u=cl((q-rnd(i,1)*.35)*1.7),a=rnd(i,2)*6.28,v=.7+rnd(i,3)*1.5;o.position.set(-1.8+Math.cos(a)*v*u*1.4,WL+u*2.6*v*.9-u*u*3.1*v*.9,Math.sin(a)*v*u);o.scale.setScalar(u>0&&u<1?.8+rnd(i,4):.001);o.updateMatrix();sp.setMatrixAt(i,o.matrix)}sp.instanceMatrix.needsUpdate=true;
     C.g.visible=!!s.g;if(s.g){setTag(C.tg[0],s.g[0]);C.set([go?cnt(s.g[1],q*1.4):s.hd?0:s.g[1]])}
     cw.visible=!!s.wipe;const w=s.wipe===2?q:0;pu.visible=!!s.wipe&&w<.97;pu.children.forEach((m,i)=>{const h=s.wipe===2?1-sm(q,.1+i*.09,.3+i*.09):1;m.visible=h>.02;m.scale.set(1.15*h,.13*h,.8*h)});if(s.wipe===2&&s.fx)cw.position.set(4.2+Math.sin(q*12)*.65,.02,1.5+Math.cos(q*7)*.45);else cw.position.set(s.wipe===2?5:5.2,.02,s.wipe===2?.1:-.6);cw.rotation.y=s.wipe===2&&s.fx?Math.sin(q*9)*.3:.25}}};
  MK.cmp=()=>{const g=G(),L=[-3.55,3.55].map((x,i)=>{const t=tankSet();t.g.position.x=x;t.g.scale.setScalar(.8);g.add(t.g);const n=tag(g,i?'㈏':'㈎',x,-2.35,.95,-.2);t.n=n;return t}),C=cols(g,2,onG,['㈎','㈏'],'손에 드는 힘',.82);C.g.position.set(0,0,1.25);C.g.scale.setScalar(.92);C.ty=2.4;
   return{g,items:[-1,1].map((s,i)=>({x:s*3.55,y:1.1,z:0,w:2.7,h:1.5,pit:.5,n:i?'㈏ 물갈퀴처럼 만든 부챗살':'㈎ 펼친 부챗살',bx:[4.6,2.6,4.6,1.3]})),noItems:s=>!!s.fx,live:s=>!!s.on,fit:()=>({x:0,y:1.15,z:.25,w:6.5,h:2.15,pit:.52}),
    pose(s,p,tm){const q=s.fx?p:1,ph=(tm%62832)*.0052;L.forEach((t,i)=>{t.n.position.y=1.95;const k=i?'B':'A',u=s.on?cl(q*2-i):0;t.set({A:s.on?AMP[k]*sm(u,.05,.4):0,ph,d:CAPD[k]*sm(u,.1,.96),cap:1,web:i,sw:s.fx?Math.sin(u*Math.PI*6)*.2:0})});C.set(s.on?[cnt(PUSH.A,q*2.6),cnt(PUSH.B,q*2.6-1.3)]:[0,0])}}};
  /* 부챗살에 테이프 붙이기(위에서) */
  function tapeRoll(){const g=G(),r=lat([[.36,0],[.72,0],[.72,.42],[.36,.42],[.36,0]],56);M(g,r,phy('#EBD688',{transparent:true,opacity:.92,roughness:.22,clearcoat:.9}));M(g,lat([[.31,-.0],[.365,-.0],[.365,.43],[.31,.43],[.31,0]],48),std('#C49A62',{roughness:.9}));const t=M(g,new T.PlaneGeometry(1,.4),tapM,1.02,.2,.66,1);t.rotation.set(0,0,0);t.position.set(.45,.21,.72);contact(g,0,0,2.1,2,.65);return g}
  function scissors(){const g=G(),rd=phy('#D2453A',{roughness:.35,clearcoat:.5}),bl=new T.Shape();bl.moveTo(-.1,-.1);bl.lineTo(1.35,-.02);bl.quadraticCurveTo(1.4,.02,1.3,.04);bl.lineTo(-.1,.12);bl.closePath();const bg=ext(bl,.045,.008);
   [1,-1].forEach((s,i)=>{const h=G();const b=M(h,bg,steel,0,.06+i*.045,0);b.scale.z=s;const r=M(h,new T.TorusGeometry(.27,.075,12,36),rd,-.72,.1,s*.26);r.rotation.x=Math.PI/2;r.scale.set(1.2,.86,1);cane(h,[-.08,.1,0],[-.46,.1,s*.14],.075,rd);h.rotation.y=s*.2;g.add(h)});M(g,cyl(.065,.065,.18,20),dark,0,.1,0);contact(g,.1,0,2.8,1.5,.55);return g}
  MK.fan=()=>{const g=G(),F=fan(),H=G(),tr=tapeRoll(),sc=scissors(),st=M(g,new T.PlaneGeometry(.5,1.55),tapM,0,0,0,1);H.add(F.g);F.g.add(st);F.g.rotation.x=-Math.PI/2;H.rotation.y=Math.PI/2;H.position.set(-2.3,.13,0);H.scale.setScalar(1.35);g.add(H,tr,sc);contact(g,-.55,0,4.6,3.6,.4);tr.position.set(2.95,0,-.75);sc.position.set(2.75,0,1.0);sc.rotation.y=.25;
   const ang=F.W.map(w=>w[2]);
   return{g,items:[{x:-.4,y:.1,z:0,w:2.3,h:1.6,pit:1,n:'부챗살',bx:[4,.5,3.4,.2]},{x:2.95,y:.2,z:-.75,w:1.2,h:.9,pit:.7,n:'넓은 셀로판테이프',bx:[1.6,.6,1.6,.3]},{x:2.75,y:.1,z:1.0,w:1.6,h:.9,pit:.85,n:'가위',bx:[2.4,.4,1.2,.2]}],noItems:s=>!!s.fx,fit:()=>({x:.55,y:.1,z:.1,w:4,h:1.75,pit:1.0}),
    pose(s,p){const q=s.fx?p:1;let cur=-1,cu=0;F.W.forEach((w,i)=>{const u=s.web?cl(q*5.6-i):0;w[0].visible=w[1].visible=u>.98;if(u>0&&u<=.98){cur=i;cu=u}});st.visible=cur>=0;if(cur>=0){const e=ease(cu),a=ang[cur],R0=1.68+(1-e)*1.9;st.position.set(Math.sin(a)*R0,-Math.cos(a)*R0,.1+(1-e)*.8);st.rotation.set(0,0,a)}}}};

  /* ── 지퍼 백 · 바셀린 · 얼음물 ── */
  const filmM=phy('#DDEDF6',{transparent:true,opacity:.3,roughness:.12,clearcoat:1,side:T.DoubleSide,depthWrite:false,envMapIntensity:1.5}),weldM=phy('#C5DAE6',{transparent:true,opacity:.75,roughness:.3,clearcoat:.6}),vasM=phy('#EFD98C',{roughness:.28,clearcoat:.9,clearcoatRoughness:.2,transparent:true,opacity:.9}),redZ=phy('#D6483F',{roughness:.4,clearcoat:.4}),bluZ=phy('#3F86C9',{roughness:.4,clearcoat:.4});
  /* 눕힌 지퍼 백: 입구가 -z. 너비 w, 길이 l, 두께 t */
  function bag(w,l,t,z){const g=G(),a=w/2,b=l/2,H=u=>t*Math.pow(Math.sin(Math.min(1,.12+u*1.02)*2.75),.7)*.5+.012,rs=[];for(let i=0;i<=18;i++){const u=i/18;rs.push([-b+l*u,a*(1-.02*Math.sin(u*3.1)),Math.max(.012,H(u)),t*.5+.02])}
   const m=M(g,loft(rs,40,.75),filmM,0,0,0,1);m.renderOrder=8;m.castShadow=true;[-1,1].forEach(s=>M(g,box(.045,.02,l),weldM,s*(a-.01),t*.5+.02,0,1));M(g,box(w,.02,.045),weldM,0,t*.5+.02,b,1);M(g,rbox(w,.07,.1,.03),z,0,t*.5-.015,-b+.24);M(g,box(w,.012,.26),weldM,0,t*.5+.02,-b+.1,1);return g}
  const vasG=(z0,z1,w,h)=>{const rs=[],n=30;for(let i=0;i<=n;i++){const u=i/n,e=Math.pow(Math.sin(Math.max(.02,Math.min(.985,u*.93+.05))*3.1416),.42);rs.push([z0+(z1-z0)*u,w*e*(1+.02*Math.sin(i*.8)),h*e*(1+.035*Math.sin(i*.75)),.03+h])}return loft(rs,36,.8)};
  function bigBag(){const g=G(),b=bag(1.75,2.4,.34,redZ),v1=M(g,vasG(.36,1.12,.8,.12),vasM),v2=M(g,vasG(-.18,1.13,.82,.17),vasM),s=bag(1.3,2.05,.24,bluZ),gl=K.glove(1);v1.renderOrder=v2.renderOrder=3;g.add(b,s);gl.rotation.set(Math.PI/2,0,0);gl.scale.set(1.18,1.2,.8);gl.position.set(0,.19,-.52);g.add(gl);contact(g,0,.05,2.4,3,.45);const ct=g.children[g.children.length-1];
   return{g,s,ct,set(o){v1.visible=!!o.vas&&!(o.sm>.5);v2.visible=!!o.vas&&o.sm>.5;if(v1.visible)v1.scale.set(.5+.5*o.vas,.25+.75*o.vas,1);s.visible=o.sm!=null&&o.sm>0;s.position.set(0,.06,-.16-(1-(o.sm||0))*2.5);s.position.y=.06+(1-(o.sm||0))*.35;gl.visible=!!o.hand}}}
  function jar(open){const g=G();M(g,lat([[0,0],[.6,0],[.66,.05],[.66,.78],[.6,.84],[.57,.84],[.57,.62],[0,.62]],48),phy('#F8F3E2',{roughness:.3,clearcoat:.5,side:T.DoubleSide}));M(g,cyl(.565,.565,.05,40),vasM,0,.66,0);const d=M(g,sph(.3,20),vasM,.1,.68,.02);d.scale.set(1.2,.35,.9);const l=decal(g,.9,.42,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#3E77B6';x.fillRect(0,0,w,h*.16);x.fillRect(0,h*.84,w,h*.16);x.fillStyle='#1F3F70';x.font='800 '+h*.46+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('바셀린',w/2,h*.52)},0,.4,.68,{solid:1});l.position.z=.675;
   const c=M(g,lat([[0,.2],[.66,.2],[.7,.16],[.7,0],[.66,0],[.66,.15],[0,.15]],48),phy('#3E77B6',{roughness:.35,clearcoat:.5,side:T.DoubleSide}),1.15,.02,.45);contact(g,0,0,2,1.9,.65);contact(g,1.15,.45,1.8,1.7,.5);return g}
  function spoonG(){const g=G(),s=new T.Shape();s.moveTo(.35,-.05);s.lineTo(1.7,-.085);s.quadraticCurveTo(1.82,0,1.7,.085);s.lineTo(.35,.05);s.closePath();M(g,ext(s,.05,.012),steel,0,.06,0);const b=M(g,new T.SphereGeometry(.32,28,14,0,6.283,Math.PI*.52,Math.PI*.48),phy('#C3CBD1',{metalness:1,roughness:.22,side:T.DoubleSide}),0,.13,0);b.scale.set(1.35,.42,.92);const d=M(g,sph(.26,20),vasM,0,.13,0);d.scale.set(1.25,.5,.85);return{g,d}}
  MK.bag=()=>{const g=G(),A=bigBag(),B=bigBag(),j=jar(),sp=spoonG(),s2=bag(1.3,2.05,.24,bluZ),ar=arrow(g,[0,1.1,-1.9],[0,.75,-.7],'#FFC93C',.08);g.add(A.g,B.g,j,sp.g,s2);const te=tag(g,'빈 지퍼 백',-1.45,1.72,1.6,-.85),tv=tag(g,'바셀린이 든 지퍼 백',1.45,1.72,2.2,-.85);
   return{g,items:[{x:0,y:.2,z:0,w:1.5,h:1.4,pit:.95,n:'큰 지퍼 백',bx:[0,0,0,-60]}].slice(1),noItems:()=>true,fit:s=>s.b==='V'&&!s.sh?{x:.95,y:.3,z:0,w:3.3,h:1.45,pit:.85}:s.b==='P'?{x:1.0,y:.3,z:0,w:4.7,h:1.6,pit:.85}:s.b==='V'?{x:.6,y:.15,z:-.25,w:3,h:1.5,pit:.92}:s.sm?{x:.0,y:.15,z:0,w:3.6,h:1.68,pit:.92}:{x:-.75,y:.15,z:0,w:4.2,h:1.68,pit:.92},
    pose(s,p){const q=s.fx?p:1,two=s.b!=='V';te.visible=tv.visible=s.b==='2'&&!s.out;B.g.visible=two;A.g.position.x=two?1.45:s.sh?0:-.25;B.g.position.x=-1.45;
     let vs=s.vas?(s.fx==='vas'?sm(q,.25,.95):1):0;if(s.b==='V')A.set({vas:vs,sm:s.sm?ease(q):null});else if(s.b==='P'){A.set({});B.set({})}else{A.set({vas:1,sm:s.out?null:1});B.set({sm:s.out?.58:s.sm?ease(q):null})}
     ar.visible=!!s.out;if(s.out){ar.position.set(-1.45,1.1,-2.0)}
     s2.visible=!!s.sh&&!s.sm;s2.position.set(s.b==='2'?-3.75:2.6,.02,-.1);j.visible=s.b==='V'&&!s.sh||s.b==='P';j.position.set(s.b==='P'?3.9:2.35,0,-.35);
     sp.g.visible=s.b==='V'&&!s.sh;if(sp.g.visible){let x=1.9,y=.04,z=1.05,ry=-.05,d=0;if(s.sp){x=-.1;y=.75;z=-.7;d=1;ry=-.5}else if(s.fx==='vas'){const c=(q*3)%1,u=c<.5?sm(c,.05,.5):1-sm(c,.55,1);x=2.35-2.5*u;y=1.05-.3*u+Math.sin(u*3.14)*.5;z=-.35+(-.05)*u;d=c<.55?1:0;ry=-.5}else d=0;sp.g.position.set(x,y,z);sp.g.rotation.y=ry;sp.d.visible=!!d}}}};
  /* 얼음물이 든 네모 수조 */
  const icM=phy('#F2FAFE',{transparent:true,opacity:.72,roughness:.12,clearcoat:1,envMapIntensity:1.5});
  function iceT(w,d,h,lv,n){const g=G(),W=tint('#6BBCE6',.5),wb=M(g,box(w-.1,lv,d-.1),W,0,lv/2+.06,0,1);wb.renderOrder=4;K.onTone(dm=>{W.opacity=dm?.56:.46});M(g,box(w,.06,d),glass,0,.03,0,1);const bg=box(w,h,d);M(g,bg,glassIn,0,h/2,0,1).renderOrder=2;M(g,bg,glass,0,h/2,0,1).renderOrder=6;const em=phy('#CFE4EE',{transparent:true,opacity:.75,roughness:.1,clearcoat:1}),x=w/2,z=d/2;[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(a=>cane(g,[a[0]*x,0,a[1]*z],[a[0]*x,h,a[1]*z],.03,em));[0,h].forEach(y=>{[-1,1].forEach(s=>{cane(g,[-x,y||.02,s*z],[x,y||.02,s*z],.03,em);cane(g,[s*x,y||.02,-z],[s*x,y||.02,z],.03,em)})});[-1,1].forEach(s=>cane(g,[-x,lv+.06,s*(z-.05)],[x,lv+.06,s*(z-.05)],.014,em));
   const ic=[],ig=rbox(.46,.42,.44,.09);for(let i=0;i<n;i++){const m=M(g,ig,icM);m.renderOrder=5;const c=(i+.5)/n;ic.push([m,(c-.5)*(w-.8)+(rnd(i,2)-.5)*.2,(i%3-1)*(d*.3)+(rnd(i,3)-.5)*.2,rnd(i,4)*3,(.8+rnd(i,7)*.4)]);m.scale.setScalar(ic[i][4])}contact(g,0,.05,w*1.3,d*1.7,.65);return{g,float(t,skip){ic.forEach((q,i)=>{let x=q[1],z=q[2];if(skip)skip.forEach(s=>{if(Math.abs(x-s)<1.02&&Math.abs(z)<.62)z=(i%2?1:-1)*d*.36});q[0].position.set(x,lv-.17+Math.sin(t*.0016+i*1.7)*.03,z);q[0].rotation.set(Math.sin(i*3.1)*.35,q[3],Math.sin(t*.0012+i)*.08+Math.cos(i*2)*.3)})}}}
  MK.ice=()=>{const g=G(),I=iceT(6.2,2.7,2.35,1.75,15),A=bigBag(),B=bigBag(),HA=G(),HB=G(),ar=G();g.add(I.g,HA,HB,ar);HA.add(A.g);HB.add(B.g);[A,B].forEach(o=>{o.g.rotation.x=Math.PI/2;o.ct.visible=false;o.g.position.z=-.17});HA.position.x=1.5;HB.position.x=-1.5;[HA,HB].forEach(h=>h.scale.setScalar(.92));
   const up=arrow(ar,[0,1.15,0],[0,2.4,0],'#FFC93C',.09),dn=arrow(ar,[0,4.1,0],[0,2.85,0],'#FFC93C',.09);ar.position.z=.6;
   const C=[-4.35,4.35].map(x=>{const c=cols(g,1,onB,null,'차가운 느낌');c.g.position.set(x,.45,.3);return c}),te=tag(g,'빈 지퍼 백',-1.5,1.9,1.7,-.35),tv=tag(g,'바셀린이 든 지퍼 백',1.5,1.9,2.3,-.35);
   return{g,items:[{x:-1.5,y:1.9,z:0,w:1.7,h:1.55,pit:.12,n:'빈 지퍼 백',bx:[1.8,3.6,1,2]},{x:1.5,y:1.9,z:0,w:1.7,h:1.55,pit:.12,n:'바셀린이 든 지퍼 백',bx:[1.8,3.6,1,2]}],noItems:s=>!!s.fx,live:()=>true,fit:s=>s.ch||s.fx?{x:0,y:1.95,z:0,w:5.6,h:2.65,pit:.2}:{x:0,y:2.0,z:0,w:4.6,h:2.7,pit:.2},
    pose(s,p,t){const q=s.fx?p:1,u=s.dn?(s.fx==='dp'?sm(q,0,.4):1):s.fx==='out'?1-ease(q):0,y=3.18-1.7*u;HA.position.y=HB.position.y=y;A.set({vas:1,sm:1,hand:s.in});B.set({sm:1,hand:s.in});I.float(t,u>.2?[-1.5,1.5]:null);
     up.visible=s.aw>0;dn.visible=s.aw<0;te.visible=tv.visible=!s.nl;C.forEach((c,i)=>{c.g.visible=!!s.ch;c.set([s.fx==='dp'?cnt([CHILL.E,CHILL.V][i],(q-.35)*1.7):[CHILL.E,CHILL.V][i]])})}}};
  MK.gear2=()=>{const g=G(),c=K.foldCoat(),gs=[K.glove(1),K.glove(-1)],bx=K.carton(g,'실험 안전 용품');g.add(c,...gs);const tg=[tag(g,'실험복',-1.6,1.72,1.5,-.8),tag(g,'실험용 장갑',1.7,1.72,1.7,-.8)];
   return{g,items:[{x:-1.6,y:.2,z:0,w:1.35,h:1.45,pit:.85,n:'실험복',bx:[2.1,.6,2.4,.3]},{x:1.7,y:.15,z:.1,w:1.4,h:1.25,pit:.85,n:'실험용 장갑',bx:[2.1,.5,1.9,.25]}],noItems:s=>!s.on,fit:s=>s.on?{x:.05,y:.1,z:.3,w:3.6,h:2.05,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.55),sm(q,.4,.97)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=U[i]>.05);const put=(o,u,x,y,z,k)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(k*(.6+.4*ease(u)))};put(c,U[0],-1.6,0,0,1.12);gs.forEach((o,i)=>{const e=i?1:-1;put(o,U[1],1.7+e*.52,.12,.35,1.12);o.rotation.set(-Math.PI/2,0,-e*.08)})}}};

  const ITEM={
   shell(g){const b=specBox(2.7,3.3,.62),w=wrapped(.72),h=G();w.position.y=.22;h.add(b,w);h.scale.setScalar(.54);h.rotation.y=.12;h.position.z=-.15;g.add(h)},
   dish(g){g.add(dish({r:.95,h:.26}).g)},loupe(g){const m=magnifier();m.rotation.set(-Math.PI/2,0,.6);m.scale.setScalar(.66);m.position.set(-.4,.08,-.45);g.add(m);contact(g,-.4,-.45,1.5,1.4,.45);contact(g,.3,.4,1,.9,.4)},
   tank2(g){const t=tankSet();t.set({A:0,nf:1});t.rl.visible=false;t.g.scale.setScalar(.33);g.add(t.g)},cap(g){const c=pcap();c.scale.setScalar(2.3);c.position.y=.28;g.add(c);contact(g,0,0,1.9,1.8,.7)},
   fan(g){const f=fan();f.W.forEach(w=>w[0].visible=w[1].visible=false);f.g.rotation.x=-Math.PI/2;f.g.rotation.z=.12;f.g.scale.setScalar(.82);f.g.position.set(0,.1,-.95);g.add(f.g);contact(g,0,.1,2,2.2,.4)},
   tapew(g){const t=tapeRoll();t.scale.setScalar(1.05);t.position.x=-.1;g.add(t)},scis(g){const s=scissors();s.scale.setScalar(.82);s.position.x=-.15;s.rotation.y=.45;g.add(s)},
   bigbag(g){[0,1].forEach(i=>{const b=bag(1.75,2.4,.2,redZ);b.scale.setScalar(.66);b.position.set(i*.62-.32,.02+i*.12,i*.2-.1);b.rotation.y=.12-i*.22;g.add(b)});contact(g,0,0,2.2,2,.45)},
   smallbag(g){[0,1].forEach(i=>{const b=bag(1.3,2.05,.18,bluZ);b.scale.setScalar(.62);b.position.set(i*.6-.3,.02+i*.11,i*.2-.1);b.rotation.y=.12-i*.22;g.add(b)});contact(g,0,0,1.9,1.8,.45)},
   spoon(g){const s=spoonG();s.d.visible=false;s.g.position.set(-.75,.02,.3);s.g.rotation.y=.4;g.add(s.g);contact(g,.05,0,2.3,.9,.45)},vas(g){const j=jar();j.position.x=-.4;j.scale.setScalar(.95);g.add(j)},
   icetank(g){const i=iceT(6.2,3,2.35,1.75,12);i.float(0);i.g.scale.setScalar(.34);g.add(i.g)},
   coat(g){const c=K.foldCoat();c.scale.setScalar(.72);c.position.set(-.35,0,-.1);g.add(c);[1,-1].forEach((s,i)=>{const o=K.glove(s);o.rotation.set(-Math.PI/2,0,-s*.12);o.scale.setScalar(.62);o.position.set(.72,.1+i*.03,i?.5:-.35);g.add(o)});contact(g,.75,.1,1,1.8,.4)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]||null,sheet,make}})();
