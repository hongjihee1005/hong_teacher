/* ───────── 입체 실험대: 혼합물의 분리 ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 도구와 물체의 움직임으로 나타냄. 높이는 draw.js 그림의 px 비율(비커 190px → 2.5) 그대로 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const HV=['가열하기 전','가열하는 동안','끝나 갈 때'];
 /* 증발 접시: [물 높이, 하얀 알갱이 수, 김] — heatScene의 값 */
 const EV=[[.8,0,0],[.45,14,1],[.1,40,.35]];
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),nr=narrow()?1:0,st=r.st||{},cu=UI.mq.cur;
  if(s.k==='concl')return conclS(no,nr);
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:'gear',on:r.done.gear||f==='gear'?1:0,fx:f};
  if(no===1){
   if(id==='mix')return{k:'mix',on:has('mix')?1:0,fx:f};
   if(id==='loupe'){const w=cu==='ls'?'s':cu==='lg'?'g':(st.lv||'');return{k:'lens1',w,fx:f}}
   if(id==='sieve')return{k:'lens2',w:/^v[ab]$/.test(f)?f:/^v[ab]$/.test(cu||'')?cu:'',fx:f,keep:1};
   if(id==='shake'){const c=st.sh||0,i=['s1','s2','s3'].indexOf(f);return{k:'shake',q:Math.max(c,i+1),i,fx:i>=0?f:'',keep:1}}
   return{k:'shake',q:0,i:-1,fx:''}}
  if(no===2){
   if(id==='side')return{k:'oil',m:'one',sd:r.seen.side||f==='side'?1:0,fx:f};
   if(id==='shake'){if(f==='soft'||f==='hard')return{k:'oil',m:'jig',w:f,fx:f};const w=cu==='soft'||cu==='hard'?cu:st.shv;return w?{k:'oil',m:'pair',w,fx:''}:{k:'oil',m:'one',fx:''}}
   if(id==='drop'){const n=st.dp||0;return{k:'oil',m:'drop',q:n+(f==='dp'?1:0),was:n,act:f,fx:f,keep:1}}
   if(id==='pad'){const n=st.pd||0;return{k:'oil',m:'pad',q:n+(f==='pd'?1:0),was:n,act:f,fx:f,keep:1}}
   return{k:'oil',m:'one',fx:''}}
  if(id==='loupe')return{k:'lens3',w:cu==='l1'||cu==='l2'?cu:(st.lv3||''),fx:f};
  if(id==='melt')return{k:'melt',a:f==='w1'?1:r.seen.w1?2:0,b:f==='w2'?1:r.seen.w2?2:0,fx:f,keep:1};
  if(id==='setup'){const i=['fu1','fu2','fu3'].indexOf(f);return{k:'filt',m:'set',q:Math.max(st.fu||0,i+1),i,fx:i>=0?f:'',keep:1}}
  if(id==='filt'){const i=['f1','f2','f3'].indexOf(f);return{k:'filt',m:'run',q:Math.max(st.fl||0,i+1),i,fx:i>=0?f:'',keep:1}}
  if(id==='heat'){const i=['h1','h2','h3','h4','h5'].indexOf(f),c=Math.max(st.h||0,i+1),w=cu&&/^t\d$/.test(cu)?+cu[1]:c>=4?2:0;return{k:'heat',c,w,i,head:c>=4&&i<0?HV[w]:'',fx:i>=0?f:'',keep:1}}
  if(id==='move')return{k:'heat',mv:has('move')?1:0,c:5,w:2,i:-1,fx:f};
  return{k:'pred3',fx:''}}

 /* 결론: 넓은 화면은 오른쪽에 기록 표가 있어 물체를 왼쪽에 */
 const CF=[null,[-.35,.6,1.15,3.3],[0,1.1,1.5,2.8],[0,.8,1.1,1.8]];
 function conclS(no,nr){const c=CF[no],w=Math.max(c[2]*4.4,c[3]*2.9);return Object.assign({},sheet(no,no===1?'남은':no===2?'흡착포':'증발'),{fx:'',ar:null,nt:0,f:nr?{x:c[0],y:c[1],z:0,w:c[3],h:c[2],pit:.4}:{x:c[0]+w*.51,y:c[1],z:0,w,h:c[2],pit:.4}})}
 const home=no=>[null,{k:'shake',q:0,i:-1,f:{x:.55,y:.6,z:0,w:4.3,h:1.35,pit:.4}},{k:'oil',m:'drop',q:0,was:0,nd:1,f:{x:.05,y:1.15,z:0,w:3.9,h:1.5,pit:.18}},{k:'filt',m:'run',q:0,i:-1,f:{x:1.2,y:1.8,z:0,w:4.7,h:2.1,pit:.14}}][no];
 const INTRO={'1mix':()=>({k:'mix',on:0,f:{x:0,y:.5,z:0,w:4.5,h:1.9,pit:.42}}),'1loupe':()=>({k:'lens1',w:'',f:{x:-.7,y:.5,z:.2,w:2.7,h:1.6,pit:.5}}),'1sieve':()=>({k:'lens2',w:'',plain:1,f:{x:-1.75,y:.2,z:.2,w:2.2,h:1.5,pit:.8}}),'1shake':()=>({k:'shake',q:1,i:0,p:.42,fx:'s1',f:{x:.5,y:1.35,z:0,w:2.9,h:2.1,pit:.3}}),
  '2side':()=>({k:'oil',m:'one',sd:1,f:{x:-.5,y:1.3,z:0,w:2.2,h:1.7,pit:.05}}),'2shake':()=>({k:'oil',m:'jig',w:'soft',calm:1,p:.3,fx:'soft',f:{x:0,y:1.5,z:0,w:1.9,h:1.9,pit:.14}}),'2drop':()=>({k:'oil',m:'drop',q:0,was:0,act:'',f:{x:.2,y:1.25,z:0,w:3.4,h:2,pit:.2}}),'2pad':()=>({k:'oil',m:'pad',q:0,was:0,act:'',f:{x:.3,y:1.2,z:0,w:3.4,h:2,pit:.24}}),
  '3loupe':()=>({k:'melt',a:0,b:0,f:{x:0,y:1.05,z:0,w:3.3,h:1.9,pit:.26}}),'3setup':()=>({k:'filt',m:'set',q:0,i:-1,f:{x:.9,y:1.7,z:0,w:3.6,h:2.3,pit:.2}}),'3filt':()=>({k:'filt',m:'run',q:0,i:-1,f:{x:.9,y:1.75,z:0,w:3.5,h:2.2,pit:.16}}),'3heat':()=>({k:'heat',c:2,w:0,i:-1,f:{x:.2,y:.65,z:0,w:2.4,h:1.5,pit:.34}})};
 function sheet(no,cap){
  if(no===1)return /돋보기/.test(cap)?{k:'lens1',w:'sg',ar:2.2,f:{x:0,y:1.38,z:0,w:3.0,h:1.42,pit:.1}}:{k:'shake',q:3,i:-1,ar:2.4,f:{x:-.25,y:.4,z:0,w:3.3,h:1.35,pit:.5}};
  if(no===2)return /흡착포/.test(cap)?{k:'oil',m:'pad',q:4,was:4,act:'',ar:2.3,f:{x:0,y:1.1,z:0,w:3.1,h:1.45,pit:.24}}:{k:'oil',m:'drop',q:4,was:4,act:'',ar:2.3,f:{x:0,y:1.12,z:0,w:3.1,h:1.45,pit:.2}};
  return /증발/.test(cap)?{k:'heat',c:5,w:2,i:-1,solo:1,ar:2.3,f:{x:0,y:.8,z:0,w:1.8,h:.95,pit:.55}}:{k:'filt',m:'run',q:3,i:-1,solo:1,ar:2.0,f:{x:.1,y:1.7,z:0,w:3.2,h:1.8,pit:.5}}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,at,cl,sm,rnd,steel,dark,glass,glassIn,edge,rim,paperM,wood,mixc,arrow,FF}=K;
  K.R.localClippingEnabled=true;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,UP=new T.Vector3(0,1,0),YA='#FFC93C';
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  const ink=(x,c,z,t,X,Y,al)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const clear=(p,ge)=>{M(p,ge,glassIn,0,0,0,1).renderOrder=2;M(p,ge,edge,0,0,0,1).renderOrder=5;const m=M(p,ge,glass,0,0,0,1);m.renderOrder=6;return m};
  const vis=(o,b)=>{o.visible=!!b};
  /* 두 점을 잇는 방향으로 놓기(물체는 아래 끝이 원점, 위로 뻗음) */
  const v1=new T.Vector3(),aim=(o,a,b)=>{o.position.set(...a);v1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();o.quaternion.setFromUnitVectors(UP,v1)};
  const patch=(p,r,y,h,a,w,t,o)=>{const m=M(p,new T.CylinderGeometry(r,r,h,24,1,true,a-w/2,w),new T.MeshStandardMaterial(Object.assign({map:t,transparent:true,roughness:.7},o||{})),0,y,0,1);m.renderOrder=8;return m};
  /* 눈금: 부피 mL → 실제 높이에 맞춤 */
  function marks(p,r,yOf,vals,H,a,small){const y0=yOf(0),y1=yOf(vals[vals.length-1])+.16,h=y1-y0,W=216,Hh=Math.round(216*h/(.52*r/.82));
   const t=tex(canvas(W,Hh,(x)=>{x.lineJoin='round';vals.forEach((v,i)=>{const Y=Hh-(yOf(v)-y0)/h*Hh;x.fillStyle='rgba(24,44,60,.55)';x.fillRect(4,Y-6,66,12);x.fillStyle='#FFFFFF';x.fillRect(7,Y-3.5,60,7);x.font='800 62px '+FF;x.textAlign='left';x.textBaseline='middle';x.strokeStyle='rgba(24,44,60,.6)';x.lineWidth=9;x.strokeText(v,80,Y+2);x.fillStyle='#FFFFFF';x.fillText(v,80,Y+2)});if(small)small(x,Hh,y0,h)}));
   return patch(p,r+.008,y0+h/2,h,a,.52*r/.82/r,t,{roughness:.4,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.25,depthWrite:false})}

  const WA='#7FC6EC',WO=.46;
  const waterM=()=>phy(WA,{transparent:true,opacity:WO,roughness:.06,clearcoat:.7,depthWrite:false,envMapIntensity:.8});
  function liquid(p,r,rb,W0){const g=G(),m=waterM(),q=G();p.add(g);g.add(q);const b=M(q,lat([[0,0],[r-.07,0],[r-.012,.03],[r,.07],[r,1],[0,1]],56),m,0,0,0,1);b.renderOrder=3;const rg=M(g,tor(r-.004,.012),std('#5FA6CC',{transparent:true,opacity:.75,roughness:.3}),0,0,0,1);rg.rotation.x=HP;rg.renderOrder=4;q.position.y=rb;let kc='';
   return{g,m,set(y,c,o){g.visible=y>rb+.02;q.scale.y=Math.max(.01,y-rb);rg.position.y=y;c=c||WA;const k=c+o;if(k===kc)return;kc=k;m.color.set(c);m.opacity=(o==null?WO:o)*(W0||1);m.roughness=o>.8?.25:.06;m.envMapIntensity=o>.55?.45:.8;rg.material.color.set(c===WA?'#5FA6CC':mixc(c,'#6B4A18',.28))}}}

  const o3=new T.Object3D();
  const spB=(()=>{const P=[];for(let i=0;i<=12;i++){const a=i/12*HP;P.push([Math.sin(a)*.27+1e-4,-Math.cos(a)*.13])}for(let i=12;i>=0;i--){const a=i/12*HP;P.push([Math.sin(a)*.25+1e-4,-Math.cos(a)*.11+.006])}const g=lat(P,40);g.scale(1.3,1,1);return g})(),spS=std('#BCC6CE',{metalness:.3,roughness:.32,emissive:'#DCE6EE',emissiveIntensity:.14,envMapIntensity:.7,side:T.DoubleSide});
  const rodM=phy('#E3F3FB',{transparent:true,opacity:.62,roughness:.04,clearcoat:1,envMapIntensity:1.6,depthWrite:false});
  function rod(L){const g=G();const a=M(g,new T.CapsuleGeometry(.05,L-.1,8,16),rodM,0,L/2,0);a.renderOrder=7;M(g,new T.CapsuleGeometry(.051,L-.1,8,16),edge,0,L/2,0,1).renderOrder=8;return g}
  /* 핀셋: 두 끝이 원점, 위로 뻗음. open(0~1) */
  function tweez(){const g=G(),A=[-1,1].map(d=>{const h=G();h.position.y=2.1;const s=new T.Shape();s.moveTo(-.02,-2.1);s.lineTo(.02,-2.1);s.lineTo(.075,-1.3);s.lineTo(.075,-.1);s.lineTo(-.075,-.1);s.lineTo(-.075,-1.3);s.closePath();const m=M(h,new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.006,bevelThickness:.005,bevelSegments:1}),steel);m.rotation.y=HP;m.position.x=d*.03;for(let i=0;i<7;i++)M(h,box(.03,.018,.13),dark,d*.055,-.75-i*.08,0,1);g.add(h);return h});M(g,box(.12,.24,.15),steel,0,2.08,0);g.open=v=>{A[0].rotation.z=-v;A[1].rotation.z=v};g.open(.1);return g}
  const smokeT=tex(canvas(128,128,x=>{const q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.5,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}));
  function steam(p,y){const S=[];for(let i=0;i<7;i++){const m=new T.Sprite(new T.SpriteMaterial({map:smokeT,transparent:true,opacity:.3,depthWrite:false}));m.renderOrder=12;p.add(m);S.push(m)}return(t,k)=>S.forEach((m,i)=>{m.visible=k>.02;const u=((t||0)/3400+i*.29)%1;m.position.set((i%3-1)*.3+Math.sin(u*5+i)*.1,y+u*1.5,(i%2-.5)*.4);const z=.4+u*.7;m.scale.set(z,z*1.3,1);m.material.opacity=Math.sin(u*Math.PI)*.42*k})}
  /* 떨어지는 물줄기 */
  const strG=cyl(.05,.035,1,16);
  function stream(p){const m=M(p,strG,phy('#A9DAF2',{transparent:true,opacity:.75,roughness:.05,clearcoat:1}),0,0,0,1);m.renderOrder=9;return(x,y0,y1,z,on)=>{m.visible=on&&y0>y1;m.scale.y=Math.max(.01,y0-y1);m.position.set(x,(y0+y1)/2,z||0)}}

  /* ── 비커 ── 반지름 r, 높이 h, 따르는 입은 왼쪽 */
  function bkG(r,h){const P=[[0,.03],[.9,.03],[.965,.05],[1,.13],[1,.6],[1,1.1],[1,1.6],[1,1.9],[1,2.05],[1.005,2.17],[1.03,2.27],[1.06,2.33],[1.05,2.36]].map(q=>[q[0]*r,q[1]*h/2.36]),g=lat(P,72),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,-x),d=Math.exp(-a*a/.07)*sm(y/h,.84,1);p.setXYZ(i,x-d*r*.17,y-d*h*.012,z*(1-d*.25))}g.computeVertexNormals();return g}
  const lipT=(r,h)=>{const L=[];for(let i=0;i<72;i++){const a=i/72*6.283,b=Math.atan2(Math.sin(a),-Math.cos(a)),d=Math.exp(-b*b/.07);L.push(new T.Vector3(Math.cos(a)*r*1.055-d*r*.17,h-.01-d*h*.012,Math.sin(a)*r*1.055*(1-d*.25)))}return new T.TubeGeometry(new T.CatmullRomCurve3(L,true),110,.022,8,true)};
  const BK={s:{r:.82,h:2,px:62,ph:150,k:1.2,v:[25,50,75,100]},b:{r:.98,h:2.5,px:78,ph:206,k:.8,v:[50,100,150,200,250]}};
  for(const q in BK){const o=BK[q];o.g=bkG(o.r,o.h);o.lip=lipT(o.r,o.h);o.y=ml=>.06+ml*o.k/o.ph*(o.h-.06)}
  function bkr(z,ns,a){const o=BK[z],g=G();clear(g,o.g);M(g,o.lip,rim,0,0,0,1).renderOrder=7;const b=M(g,tor(o.r*.93,.016),rim,0,.05,0,1);b.rotation.x=HP;marks(g,o.r,o.y,o.v,o.h,a==null?.86:a);if(!ns){g.sh=contact(g,.06,.03,o.r*3,o.r*2.8,.6)}return g}
  const MK={};MK.gear=()=>K.gearScene(['실험복','보안경','실험용 장갑']);
  /* ── 알갱이 ── 모양 네 가지(둥근 것·모난 것·세모난 것·길쭉한 것), 색은 그림의 SANDC·GRAVC */
  const SC=SANDC,GC=GRAVC,S3C=['#A0673A','#B07A4A','#8A5A34','#C08A5A'];
  const RKG={};function rkG(k,hi){const id=k+(hi?'h':'');if(RKG[id])return RKG[id];const g=new T.IcosahedronGeometry(1,k==='c'?0:hi?5:1),p=g.attributes.position,n=g.attributes.normal,f=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
   for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const w=1+.045*Math.sin(x*5+k*2)*Math.sin(y*6+k)+.04*Math.sin(z*7+k*3)*Math.sin(x*4);let X=x*w,Y=y*w,Z=z*w,e=1;
    if(k===0){Y*=.78;Z*=.9}else if(k===1){e=.52;X=f(x,e)*.86*w;Y=f(y,e)*.62*w;Z=f(z,e)*.72*w}else if(k===2){const a=Math.atan2(z,x),q=1-.24*Math.cos(3*a)*Math.sqrt(x*x+z*z);X*=q*1.08;Z*=q*1.08;Y*=.66}else{X*=1.28;Y*=.62;Z*=.74}
    p.setXYZ(i,X,Y,Z);if(hi){const q=2-e;let nx=f(x,q)/(k===3?1.28:1),ny=f(y,q)/.7,nz=f(z,q)/(k===3?.74:.95);const L=Math.hypot(nx,ny,nz)||1;n.setXYZ(i,nx/L,ny/L,nz/L)}}
   if(!hi)g.computeVertexNormals();return RKG[id]=g}
  const rkM=std('#FFFFFF',{roughness:.92}),saM=phy('#FFFFFF',{roughness:.28,clearcoat:.6,envMapIntensity:1.1}),cbG=box(1,1,1),tc=new T.Color();
  let gvT=null;const gvM=()=>gvT||(gvT=std('#FFFFFF',{roughness:.88,bumpMap:grit(),bumpScale:.7}));
  let gt=null;function grit(){return gt||(gt=tex(canvas(256,256,(x,w)=>{x.fillStyle='#808080';x.fillRect(0,0,w,w);for(let i=0;i<9000;i++){const v=Math.floor(60+rnd(i,3)*160);x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(rnd(i,1)*w,rnd(i,2)*w,2,2)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,colorSpace:T.NoColorSpace}))}
  /* set(fn): fn(i) → [x,y,z,크기,돌림] 또는 null. hi 큰 돌, cube 소금 */
  function rocks(p,N,C,o){o=o||{};const K4=o.cube?1:4,L=[];for(let k=0;k<Math.min(K4,N);k++){const m=new T.InstancedMesh(o.cube?cbG:rkG(k,o.hi),o.cube?saM:o.hi?gvM():rkM,Math.max(1,Math.ceil((N-k)/K4)));m.frustumCulled=false;m.visible=false;m.castShadow=m.receiveShadow=true;p.add(m);L.push(m)}
   for(let i=0;i<N;i++){tc.set(o.cube?'#FFFFFF':C[(i*7+Math.floor(i/4))%C.length]).multiplyScalar(o.cube?1:.86+rnd(i,33)*.28);L[i%K4].setColorAt(Math.floor(i/K4),tc)}
   return{L,set(fn){L.forEach(m=>m.visible=!!fn);if(!fn)return;for(let i=0;i<N;i++){const q=fn(i);if(q&&q[3]>0){o3.position.set(q[0],q[1],q[2]);if(o.flat)o3.rotation.set(HP+(rnd(i,5)-.5)*.5,rnd(i,6)*6.28,(rnd(i,7)-.5)*.5);else o3.rotation.set((rnd(i,5)-.5)*(o.cube?3:1.1)+(q[4]||0),rnd(i,6)*6.28,(rnd(i,7)-.5)*(o.cube?3:1.1));o3.scale.setScalar(q[3])}else{o3.position.set(0,-9,0);o3.scale.setScalar(0)}o3.updateMatrix();L[i%K4].setMatrixAt(Math.floor(i/K4),o3.matrix)}L.forEach(m=>m.instanceMatrix.needsUpdate=true)}}}
  const heapG=(()=>{const P=[];for(let i=0;i<=16;i++){const u=1-i/16;P.push([Math.max(1e-4,u),Math.pow(1-u*u,1.25)*.93])}const g=lat(P,44),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),n=1+.05*Math.sin(a*3+1)+.035*Math.sin(a*7+y*5);p.setXYZ(i,x*n,y,z*n)}g.computeVertexNormals();return g})();
  const spk=(base,C,n)=>tex(canvas(512,512,(x,w)=>{x.fillStyle=base;x.fillRect(0,0,w,w);for(let i=0;i<n;i++){x.fillStyle=C[i%C.length];x.globalAlpha=.55+rnd(i,4)*.45;const s=2+rnd(i,3)*4;x.fillRect(rnd(i,1)*w,rnd(i,2)*w,s,s)}x.globalAlpha=1}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,repeat:new T.Vector2(3,2)});
  const HM={};const hmat=k=>HM[k]||(HM[k]=std('#FFFFFF',{map:k==='sand'||k==='mix'?spk('#C39A66',SC,7000):k==='ss'?spk('#D9BE97',['#FFFFFF','#A0673A','#FFFFFF','#C08A5A','#F4F6F8'],7000):spk('#B07F4D',S3C,7000),roughness:.96,bumpMap:grit(),bumpScale:.9}));
  const dome=u=>u<1?Math.pow(1-u*u,1.25)*.93:0;
  /* 더미: kind sand(모래) · gravel(자갈) · mix(모래와 자갈) · ss(소금과 모래) · s3(모래, 실험 3) */
  function pile(p,kind,N){const g=G();p.add(g);const h=kind==='gravel'?null:M(g,heapG,hmat(kind)),A=kind==='gravel'?null:rocks(g,N||110,kind==='mix'||kind==='sand'?SC:S3C),B=kind==='gravel'||kind==='mix'?rocks(g,kind==='gravel'?46:22,GC,{hi:1}):kind==='ss'?rocks(g,90,null,{cube:1}):null;let k0='';g.visible=false;
   return{g,set(w,hh,q){const k=[w,hh,q].map(v=>(v||0).toFixed(3)).join();g.visible=w>.02&&hh>.004;if(!g.visible||k===k0)return;k0=k;if(h)h.scale.set(w,hh,w);const at0=(i,s,b)=>{const u=Math.sqrt(rnd(i,b+1))*1.05,a=i*2.399;return[Math.cos(a)*u*w,dome(u)*hh+s*.35,Math.sin(a)*u*w,s]};
    if(A)A.set(i=>at0(i,.017+rnd(i,4)*.014,0));
    if(kind==='gravel')B.set(i=>{const s=.085+rnd(i,4)*.055,u=Math.sqrt((i+.5)/46),a=i*2.399,l=i%2;return[Math.cos(a)*u*w*.92,Math.max(s*.6,dome(u*.96)*hh*(l?1:.55)+s*.2),Math.sin(a)*u*w*.92,s]});
    else if(kind==='mix')B.set(i=>{const s=.085+rnd(i,4)*.055,u=.12+.82*Math.sqrt((i+.5)/22),a=i*2.399;return[Math.cos(a)*u*w*.94,dome(u)*hh+s*.12,Math.sin(a)*u*w*.94,s]});
    else if(B)B.set(i=>at0(i+300,.026+rnd(i,4)*.016,0))}}}
  const bowlM=phy('#F4F6F8',{roughness:.4,clearcoat:.4,envMapIntensity:.45,emissive:'#DCE6EE',emissiveIntensity:.14,side:T.DoubleSide});
  const bowlG=lat([[0,.0],[.34,0],[.36,.05],[.62,.2],[.8,.42],[.83,.44],[.8,.46],[.6,.25],[.34,.09],[0,.08]],56);
  function bowl(kind,ns){const g=G();M(g,bowlG,bowlM);const w=G();w.position.y=.2;g.add(w);const h=kind?pile(w,kind):null;g.fill=k=>{if(h){w.position.y=.09+.13*Math.sqrt(Math.max(0,k));h.set(.55*Math.pow(Math.max(0,k),.4),.4*k)}};g.fill(1);if(!ns)g.sh=contact(g,.05,.03,2.3,2.1,.6);return g}

  /* ── 실험 1: 섞기 ── */
  MK.mix=()=>{const g=G(),A=bowl('sand'),B=bowl('gravel'),C=bowl('mix'),X=2.4,S=1.12,CS=1.38;[A,B].forEach((b,i)=>{b.scale.setScalar(S);g.add(b)});C.scale.setScalar(CS);g.add(C);const T1=tag(g,'모래',-X,1.2,1.1,-.62),T2=tag(g,'자갈',X,1.2,1.1,-.62),fa=rocks(g,70,SC),fb=rocks(g,16,GC,{hi:1}),sp=spoon();g.add(sp);
   return{g,items:[{x:0,y:.4,z:0,w:1.4,h:.8,pit:.6,n:'가운데 그릇',bx:[2.4,1,2.4,.4]}],noItems:s=>!!s.fx,fit:s=>s.fx?{x:0,y:.85,z:.2,w:3.9,h:1.55,pit:.42}:{x:0,y:.36,z:.3,w:3.8,h:1.25,pit:.42},
    pose(s,p){const on=s.on,q=s.fx?p:1;[[A,-1,0],[B,1,.3]].forEach(([b,d,t0])=>{const u=on?(s.fx?cl((q-t0)/.34):1):0,up=s.fx&&on?sm(u,0,.35)*(1-sm(u,.8,1)):0;b.position.set(d*(X-up*.85),up*1.15,0);b.rotation.z=-d*up*sm(u,.3,.6)*1.25;b.sh.visible=up<.03;b.fill(on?1-sm(u,.45,.78):1)});
     C.fill(on?(s.fx?.35*sm(q,.16,.32)+.65*sm(q,.44,.62):1):0);
     const fl=(t0,x,n,o)=>i=>{const v=cl((q-t0)/.15)*1.5-i/n*.5;if(!on||!s.fx||v<=0||v>=1)return null;return[x*(1-v)*.55+(rnd(i,1)-.5)*.3,LP(1.5,.45,v*v),(rnd(i,2)-.5)*.4,o+rnd(i,3)*o*.5,v*6]};fa.set(fl(.16,-1,70,.024));fb.set(fl(.46,1,16,.08));
     const w=s.fx&&on?sm(q,.62,.7)*(1-sm(q,.94,1)):0;vis(sp,w>.02);if(w>.02){const a=q*34;sp.position.set(Math.cos(a)*.3,.75+(1-w)*1.2,Math.sin(a)*.3);sp.rotation.set(0,0,.5)}C.rotation.y=on&&s.fx?sm(q,.62,.96)*1.6:on?1.6:0}}};
  function spoon(kind){const g=G(),q=G();g.add(q);M(q,spB,spS);const s=new T.Shape();s.moveTo(0,-.05);s.lineTo(.5,-.045);s.lineTo(1.7,-.085);s.quadraticCurveTo(1.8,0,1.7,.085);s.lineTo(.5,.045);s.lineTo(0,.05);const h=M(q,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),spS,.31,.0,0);h.rotation.set(-HP,-.14,0);let hp=null;if(kind==='salt'){const w=G();w.position.y=-.02;q.add(w);const c=rocks(w,60,null,{cube:1});hp={set:(w0,h0)=>c.set(w0<.02?null:i=>{const u=Math.sqrt(rnd(i,1)),a=i*2.4;return[Math.cos(a)*u*w0*1.2,dome(u)*h0,Math.sin(a)*u*w0,.036]})}}else if(kind){const w=G();w.position.y=-.03;w.scale.set(1.2,1,1);q.add(w);hp=pile(w,kind,50)}g.fill=v=>{if(hp)hp.set(.2*Math.min(1,v*1.4),.13*v)};g.fill(1);g.roll=a=>{q.rotation.x=a};return g}

  /* ── 체 ── 눈의 간격은 그림의 비율(반지름 110에 ㉮ 4 · ㉯ 11) 그대로 */
  const stM=std('#C6CFD6',{metalness:.45,roughness:.34,side:T.DoubleSide});
  const wireM=std('#8E99A3',{metalness:.7,roughness:.35});
  function mesh(p,r,sp,th,y){const n=Math.floor(r/sp),m=new T.InstancedMesh(box(1,1,1),wireM,(2*n+1)*2);let k=0;for(let i=-n;i<=n;i++){const L=2*Math.sqrt(Math.max(0,r*r-i*sp*i*sp));o3.rotation.set(0,0,0);o3.position.set(i*sp,y,0);o3.scale.set(th,th*.7,L);o3.updateMatrix();m.setMatrixAt(k++,o3.matrix);o3.position.set(0,y+th*.5,i*sp);o3.scale.set(L,th*.7,th);o3.updateMatrix();m.setMatrixAt(k++,o3.matrix)}m.castShadow=true;m.frustumCulled=false;p.add(m);return m}
  function sieve(k,r,ns){const g=G(),h=r*.34;M(g,lat([[r,0],[r+.03,0],[r+.035,h-.03],[r+.075,h-.02],[r+.075,h+.01],[r+.005,h+.01],[r,h-.03],[r,0]],72),stM);const ri=M(g,tor(r+.012,.022),stM,0,.03,0);ri.rotation.x=HP;mesh(g,r,(k==='a'?4:11)/110*r,k==='a'?r*.0125:r*.022,.045);g.h=h;if(!ns)g.sh=contact(g,.04,.02,r*2.6,r*2.5,.55);return g}

  /* ── 돋보기 ── 책상 위 물체(왼쪽)와 크게 본 모습(오른쪽 렌즈 속, 그림 반지름 150 → 1.2) */
  function lensG(){const g=G(),R0=1.2,b=M(g,new T.CircleGeometry(R0,72),std('#FFFDF8',{roughness:.9,emissive:'#FFFDF8',emissiveIntensity:.22}),0,0,-.05);b.receiveShadow=true;M(g,cyl(R0+.03,R0+.03,.05,72),dark,0,0,-.09).rotation.x=HP;const bk=g.children[g.children.length-1];M(g,tor(R0+.045,.075),dark,0,0,0);const c=M(g,new T.CircleGeometry(R0,72),phy('#E8F4FA',{transparent:true,opacity:.1,roughness:.04,clearcoat:1,depthWrite:false}),0,0,0,1);c.renderOrder=9;c.visible=false;c.material.opacity=.38;const hd=M(g,new T.CapsuleGeometry(.12,1.0,8,20),wood('#7A5230'),R0*.72+.62,-R0*.72-.62,0);hd.rotation.z=HP/2;const nk=M(g,cyl(.075,.075,.3,18),steel,R0*.72+.14,-R0*.72-.14,0);nk.rotation.z=HP/2;return{g,b,R0,rest(v){b.visible=bk.visible=!v;c.visible=v}}}
  function lensMK(o){const g=G(),L=lensG(),U=L.g,k=.008,C={},lab={};g.add(U);const add=(w,t)=>{const q=G();q.position.z=.0;U.add(q);C[w]=q;lab[w]=t;return q};
   const clip=(x,y,r)=>Math.hypot(x,y)<1.2-r-.02;
   const scat=(q,N,Cc,n0,sz,a,b,oo)=>{const P=[];for(let i=0;i<400&&P.length<N;i++){const x=(rnd(i,a)*2-1)*1.2,y=(rnd(i,b)*2-1)*1.2,s=(sz[0]+rnd(i,a+2)*sz[1])*k;if(!clip(x,y,s*1.2))continue;if(P.some(e=>Math.hypot(e[0]-x,e[1]-y)<(e[3]+s)*1.02))continue;P.push([x,y,-.05+s*.62,s])}const r=rocks(q,P.length,Cc,Object.assign({flat:1,hi:0},oo));r.set(i=>P[i])};
   if(o.one){scat(add('s','모래'),46,SC,0,[8,3],6,7,{hi:1});const q=add('g','자갈'),P=[[-52,-40],[30,-46],[-46,42],[40,40],[-4,0]].map((e,i)=>[e[0]*k*1.12,-e[1]*k*1.12,-.05+.16,(26+rnd(i,9)*8)*k]),r=rocks(q,5,GC,{hi:1,flat:1});r.set(i=>P[i])}
   if(o.three){scat(add('l1','소금'),34,null,0,[14,7],16,17,{cube:1});scat(add('l2','모래'),34,S3C,0,[8,5],26,27,{hi:1})}
   if(o.sv)['a','b'].forEach(z=>{const q=add('v'+z,z==='a'?'㉮ 체':'㉯ 체'),e=.0333,m=G();q.add(m);m.rotation.x=HP;m.position.z=-.0;mesh(m,1.19,(z==='a'?4:11)*e,z==='a'?.034:.055,0);const r=rocks(q,1,[SC[4]],{hi:1,flat:1}),r2=rocks(q,1,[GC[0]],{hi:1,flat:1});r.set(()=>[-14*e*1.05,-4*e,.05,2.2*e]);r2.set(()=>[16*e*.9,-2*e,.2,9*e])});
   const props=G();g.add(props);let sv=null;
   if(o.sv){sv=['a','b'].map((z,i)=>{const s=sieve(z,.92);s.position.set(-3.05+i*2.35,0,0);props.add(s);tag(g,z==='a'?'㉮ 체':'㉯ 체',-3.05+i*2.35,1.35,1.05,-.62);return s});}
   else{const b=bowl(o.one?'mix':'ss');b.scale.setScalar(1.35);b.position.x=-1.75;props.add(b)}
   const from=o.sv?w=>[-3.05+(w==='vb'?2.35:0),.6,0]:()=>[-1.75,1,0],LX=o.sv?2.05:1.45,T0=tag(g,'·',LX-(o.sv?.35:1.0),1.15,1.1,-.45);let U2=null;
   if(o.one){U2=lensG();U2.g.position.set(1.45,1.36,0);U2.g.rotation.x=-.1;U2.g.visible=false;g.add(U2.g);const P=[[-52,-40],[30,-46],[-46,42],[40,40],[-4,0]].map((e,i)=>[e[0]*k*1.12,-e[1]*k*1.12,-.05+.16,(26+rnd(i,9)*8)*k]),r=rocks(U2.g,5,GC,{hi:1,flat:1});r.set(i=>P[i])}
   const sh=contact(g,LX,.1,3,1.2,.4);const LY=1.42;
   const items=(o.sv?[['㉮ 체',-3.05],['㉯ 체',-.7]].map(e=>({x:e[1],y:.2,z:0,w:1.05,h:.95,pit:1.1,n:e[0],bx:[1.9,.5,1.9,.2]})):[{x:-1.75,y:.4,z:0,w:1.3,h:.75,pit:.6,n:'혼합물',bx:[2.3,.9,2.3,.4]}]);
   return{g,items,noItems:s=>!!s.fx,fit:()=>o.sv?{x:-.45,y:1.02,z:.1,w:4.2,h:1.75,pit:.34}:{x:-.05,y:1.08,z:.1,w:3.6,h:1.68,pit:.3},
    pose(s,p){if(s.w==='sg'){props.visible=false;vis(T0,0);U.position.set(-1.45,1.36,0);U.rotation.set(-.1,0,0);U.scale.setScalar(1);for(const w in C)C[w].visible=w==='s';U2.g.visible=true;sh.visible=false;return}
     const u=s.w?(s.fx?sm(p,.05,.62):1):0,a=from(s.w),R1=[LX-.35,.12,.0];/* 쉬는 자리: 책상 위에 눕힘 */
     if(!s.w){U.position.set(...R1);U.rotation.set(-HP,0,.35);U.scale.setScalar(.8)}else{U.position.set(LP(a[0],LX,u),LP(a[1],LY,u)+Math.sin(u*Math.PI)*.35,LP(.4,0,u));U.rotation.set(-.3*u-.9*(1-u),0,0);U.scale.setScalar(LP(.3,1,u))}
     vis(U,!s.plain);vis(sh,!s.plain);for(const w in C)C[w].visible=s.w===w&&u>.35;L.rest(!s.w);L.b.material.color.set(s.w==='l1'?'#5E6E7C':'#FFFDF8');L.b.material.emissive.set(s.w==='l1'?'#000000':'#FFFDF8');vis(T0,s.w&&u>.9);if(s.w)setTag(T0,lab[s.w])}}}
  MK.lens1=()=>lensMK({one:1});MK.lens2=()=>lensMK({sv:1});MK.lens3=()=>lensMK({three:1});

  /* ── 체에 붓고 흔들기 ── n 0 처음 · 1 부은 뒤 · 2·3 흔든 뒤 (쟁반에 떨어진 모래 0 → .55 → 1) */
  function tray(ns){const g=G(),m=phy('#9FB6C2',{roughness:.45,clearcoat:.3}),w=3.3,d=2.5,h=.26;M(g,rbox(w,.05,d,.16),m,0,0,0);[[0,d/2-.03,w-.1,.06],[0,-d/2+.03,w-.1,.06]].forEach(e=>M(g,rbox(e[2],h,e[3],.02),m,e[0],0,e[1]));[-1,1].forEach(q=>M(g,rbox(.06,h,d-.1,.02),m,q*(w/2-.03),0,0));if(!ns)g.sh=contact(g,.05,.03,w*1.25,d*1.3,.6);return g}
  MK.shake=()=>{const g=G(),t=tray(),r=1.08,S=G(),sv=sieve('b',r,1),b=bowl('mix'),FR=[0,.55,1];S.add(sv);g.add(t,S,b);const gv=rocks(S,12,GC,{hi:1}),sh=M(S,heapG,hmat('sand'),0,.07,0),sr=rocks(S,120,SC),pt=pile(g,'sand',170),fall=rocks(g,110,SC),pour=rocks(g,60,SC),pg=rocks(g,12,GC,{hi:1}),ss=contact(g,0,0,r*2.7,r*2.6,.5),tw=tag(g,'쟁반',0,1.75,1.0,-.62),ts=tag(g,'㉯ 체',-2.75,1.55,1.0,-.62);b.scale.setScalar(1.3);
   const G0=[...Array(12)].map((_,i)=>{const u=i===0?0:i<5?.42:.84,a=i<5?i*1.57+.4:i*.9;return[Math.cos(a)*u*.86*r,Math.sin(a)*u*.86*r,.115+rnd(i,4)*.045]}),TX=1.05,DX=-2.75;
   return{g,items:[{x:0,y:.6,z:0,w:1.5,h:.8,pit:.75,n:'체',bx:[2.4,.6,2.4,1]},{x:0,y:.1,z:.3,w:1.9,h:.9,pit:.7,n:'쟁반',bx:[3.3,.3,2.6,.15]}],noItems:s=>!!s.fx||s.q!==1,
    fit:s=>s.q>=3&&!s.fx?{x:-.35,y:.32,z:.2,w:3.9,h:1.3,pit:.5}:s.q?{x:.35,y:s.i===0?1.3:.95,z:0,w:3.6,h:s.i===0?1.7:1.45,pit:.34}:{x:.55,y:.55,z:.1,w:3.8,h:1.25,pit:.42},
    pose(s,p){const n=s.q,i=s.i,q=s.fx?p:1,done=n>=3?(i===2?sm(q,.84,1):1):0,up=n===0?0:i===0?sm(q,0,.2):1,shk=i>=1?Math.sin(cl(q/.8)*Math.PI):0,hY=.26+up*.95,ox=i>=1?Math.sin(cl(q/.8)*Math.PI*9)*.24*Math.min(1,shk*2.2):0;
     S.position.set(LP(ox,DX,done),done>=1?0:LP(hY,0,done)+Math.sin(done*Math.PI)*.4,0);t.position.x=done*TX;pt.g.position.set(done*TX,.05,0);ss.position.x=done*DX;ss.material.opacity=done>.97?.5:0;
     const fr=n<=1?0:i>=1?LP(FR[n-2],FR[n-1],sm(q,.08,.82)):FR[n-1];pt.set(fr>0?1.02*Math.sqrt(fr):0,.17+.12*fr);
     const inn=n===0?0:i===0?sm(q,.42,.86):1,rem=inn*(1-fr);sh.visible=rem>.02;sh.scale.set(r*.9*Math.pow(rem,.3),.28*rem,r*.9*Math.pow(rem,.3));sr.set(rem>.02?j=>{if(rnd(j,8)>rem*1.2)return null;const u=Math.sqrt(rnd(j,1)),a=j*2.4;return[Math.cos(a)*u*r*.9*Math.pow(rem,.3),.08+dome(u)*.28*rem,Math.sin(a)*u*r*.9*Math.pow(rem,.3),.02+rnd(j,4)*.013]}:null);
     gv.set(j=>{const e=G0[j],a=i===0?cl((q-.42-j*.03)/.08):1;if(!n||a<1)return null;const m=shk*.07;return[e[0]+Math.sin(q*40+j)*m,.06+e[2]*.6+dome(Math.hypot(e[0],e[1])/r)*.2*rem+Math.abs(Math.sin(q*31+j*2))*m*.8,e[1]+Math.cos(q*37+j)*m,e[2]]});
     fall.set(i>=1&&q<.86?j=>{const v=(q*5+rnd(j,3))%1;if(q<.05||q>.8&&rnd(j,9)>.4)return null;const u=Math.sqrt(rnd(j,1))*r*.85,a=j*2.4;return[Math.cos(a)*u+ox*(1-v),LP(hY,.16,v*v),Math.sin(a)*u,.02+rnd(j,4)*.012]}:null);
     /* 그릇으로 붓기 */
     const B0=[2.95,0,.1],B1=[1.45,2.0,0],a=i===0?sm(q,.12,.34)*(1-sm(q,.88,1)):0;vis(b,n===0||i===0);b.position.set(LP(B0[0],B1[0],a),LP(B0[1],B1[1],a),0);b.rotation.z=i===0?sm(q,.3,.48)*(1-sm(q,.86,.95))*1.35:0;b.sh.visible=a<.03;b.fill(i===0?1-sm(q,.4,.84):1);
     const pf=(N,o0)=>j=>{const v=cl((q-.38)/.46)*1.35-j/N*1.05;if(i!==0||v<=0||v>=.3)return null;const w=v/.3;return[LP(.72,.1+(rnd(j,1)-.5)*1.1,w),LP(1.95,hY+.12,w*w),(rnd(j,2)-.5)*(.2+w*.9),o0*(1+rnd(j,4)*.5),w*5]};pour.set(pf(60,.022));pg.set(pf(12,.1));
     vis(tw,n===0||n>=3&&done>=1);vis(ts,n>=3&&done>=1);tw.position.x=n>=3?TX:0}}};

  /* ── 실험 2: 물과 기름 ── 높이 px → 실제: 그림의 190px = 2.5 */
  const BB=BK.b,BR=BB.r*.965,py=v=>.06+v*2.44/190,OY='#F0BE2E',oilM=()=>phy(OY,{transparent:true,opacity:.86,roughness:.1,clearcoat:.8,depthWrite:false});
  function oilL(p,r){const g=G(),m=oilM();p.add(g);const c=M(g,cyl(r,r,1,64),m,0,0,0,1);c.renderOrder=4;const t=M(g,tor(r-.004,.012),std('#C99A1E',{roughness:.3}),0,0,0,1);t.rotation.x=HP;t.renderOrder=4;const b=M(g,tor(r-.002,.009),std('#C99A1E',{roughness:.3}),0,0,0,1);b.rotation.x=HP;b.renderOrder=4;return{g,set(y0,y1){g.visible=y1>y0+.004;if(!g.visible)return;c.scale.y=y1-y0;c.position.y=(y0+y1)/2;t.position.y=y1;b.position.y=y0}}}
  function oilB(p,ns){const g=G();p.add(g);const w=G();g.add(w);w.add(bkr('b',1));const L=liquid(w,BR,.06),O=oilL(w,BR),D=new T.InstancedMesh(new T.SphereGeometry(1,14,10),phy(OY,{roughness:.12,clearcoat:1,emissive:OY,emissiveIntensity:.12}),46);D.frustumCulled=false;D.renderOrder=3;w.add(D);const sh=contact(g,.06,.03,BB.r*3,BB.r*2.8,.6);
   /* cloud 0 없음 · 1 살살 · 2 세게, u 섞인 정도, mv 흔들리는 때 */
   g.set=(oil,cloud,u,mv)=>{const yT=py(120+oil),th=oil*(cloud?LP(1,cloud===2?.3:.7,u):1),yW=py(120+oil-th);L.set(yW,cloud===2?mixc(WA,'#EFE0A8',u*.85):cloud?mixc(WA,'#E4EBD2',u*.3):WA,LP(WO,cloud===2?.68:.56,cloud?u:0));O.set(yW,yT);const N=cloud===2?46:cloud?14:0;D.visible=N>0&&u>.02;if(D.visible){for(let i=0;i<46;i++){const px=(rnd(i,cloud)*2-1)*.86,pz=Math.sqrt(Math.max(0,1-px*px))*(.25+.72*rnd(i,cloud+9))*.96,y=py(8+rnd(i,cloud+3)*(110+oil*.5)),s=(cloud===2?2.5+rnd(i,7)*2.5:5+rnd(i,7)*5)*.0129*u,m=mv||0;o3.position.set(px*BR+Math.sin(m*9+i)*.05*(m?1:0),LP(yT-.1,y,u)+Math.sin(m*11+i*2)*.05*(m?1:0),pz*BR*.94);o3.scale.setScalar(i<N?s:0);o3.rotation.set(0,0,0);o3.updateMatrix();D.setMatrixAt(i,o3.matrix)}D.instanceMatrix.needsUpdate=true}};g.w=w;g.sh=sh;g.set(30);return g}
  /* 스포이트: 끝이 원점, 위로 뻗음. fill(0~1, 색) */
  const rubM=phy('#C8443A',{roughness:.5,clearcoat:.25});
  function dropper(){const g=G(),q=lat([[.018,0],[.03,.02],[.036,.5],[.075,.68],[.085,.8],[.085,1.9],[.07,1.94]],28);clear(g,q);const fl=M(g,lat([[0,.01],[.02,.02],[.027,.5],[.065,.68],[.072,.8],[.072,1],[0,1]],24),oilM(),0,0,0,1);fl.renderOrder=3;const bl=M(g,lat([[0,2.52],[.07,2.5],[.13,2.4],[.14,2.2],[.115,2.02],[.1,1.96],[.12,1.92],[.12,1.86],[0,1.86]],32),rubM);g.fill=(k,c)=>{fl.visible=k>.03;fl.scale.y=.45+.95*k;fl.material.color.set(c||OY)};g.sq=u=>bl.scale.set(1-.28*u,1,1-.1*u);g.fill(0);return g}
  /* 흡착포 */
  const clothT=tex(canvas(128,128,(x,w)=>{x.fillStyle='#8a8a8a';x.fillRect(0,0,w,w);for(let i=0;i<900;i++){const v=Math.floor(90+rnd(i,1)*110);x.strokeStyle='rgb('+v+','+v+','+v+')';x.beginPath();const a=rnd(i,2)*w,b=rnd(i,3)*w,c=rnd(i,4)*6.28;x.moveTo(a,b);x.lineTo(a+Math.cos(c)*9,b+Math.sin(c)*9);x.stroke()}}),{colorSpace:T.NoColorSpace});
  function pad(y){const g=G(),m=std('#FFFFFF',{roughness:.95,bumpMap:clothT,bumpScale:.8});M(g,K.lump(.42,.035,.36,.3,.05,3),m,0,0,0);g.dye=u=>m.color.set(mixc('#FFFFFF','#F0C02F',u));g.dye(y||0);return g}
  MK.oil=()=>{const g=G(),A=oilB(g),B=oilB(g),E=G(),eY=BK.s,es=.86;E.scale.setScalar(es);E.add(bkr('s',1));const eo=oilL(E,eY.r*.965);contact(E,.06,.03,2.6,2.4,.6);g.add(E);const dr=dropper(),dl=dropper(),P=K.dish({r:.95,h:.24}),pd=[0,1,2,3].map(i=>{const q=pad(1);g.add(q);return q}),wp=[0,1,2,3].map(()=>{const q=pad(0);g.add(q);return q}),mp=pad(0),tz=tweez(),tl=tweez();g.add(dr,dl,P.g,mp,tz,tl);
   const drip=M(g,sph(.05,18),oilM()),ey=arrow(g,[-3.1,py(120),0],[-1.55,py(120),0],YA,.065),wv=[-1,1].map(d=>arrow(g,[d*1.35,1.6,0],[d*2.05,1.6,0],YA,.06)),t1=tag(g,'흔든 바로 뒤',-1.65,1.65,1.7,-.62),t2=tag(g,'조금 기다린 뒤',1.65,1.65,1.7,-.62),t3=tag(g,'빈 비커(100 mL)',1.6,1.55,1.75,-.62),t4=tag(g,'페트리 접시',1.6,1.55,1.5,-.62),sd=contact(g,-1.45,1.4,2.1,.4,.4),oilAt=n=>Math.max(3,30*(1-n/4*.9)),EY=o=>.06+o*2.44/190/es;
   return{g,items:[{x:-1.65,y:1.55,z:0,w:1.3,h:.72,pit:.12,n:'비커 위쪽',bx:[2,1.2,2,1.6]}],noItems:s=>!!s.fx||s.m!=='pair'&&s.m!=='drop'&&s.m!=='pad',
    fit:s=>s.m==='one'?s.sd?{x:-.55,y:1.3,z:0,w:3.2,h:1.55,pit:.03}:{x:0,y:1.25,z:0,w:3.2,h:1.45,pit:.3}:s.m==='jig'?{x:0,y:1.5,z:0,w:3.2,h:1.7,pit:.14}:s.m==='pair'?{x:0,y:1.05,z:.2,w:3.5,h:1.65,pit:.16}:s.fx?{x:.2,y:2.1,z:.1,w:4.0,h:2.7,pit:.2}:{x:.2,y:1.15,z:.2,w:3.9,h:1.6,pit:.24},
    pose(s,p,t){const m=s.m,q=s.fx?p:1,pr=m==='pair',dp=m==='drop',pa=m==='pad',a=s.act||'',c=s.w==='hard'?2:1;
     A.position.x=pr||dp||pa?-1.65:0;vis(B,pr);B.position.x=1.65;vis(t1,pr);vis(t2,pr);vis(E,dp);E.position.x=1.6;vis(t3,dp);vis(t4,pa);vis(ey,m==='one'&&s.sd&&q>.5);
     A.w.position.set(0,0,0);A.w.rotation.z=0;A.sh.material.opacity=.6;wv.forEach(o=>vis(o,m==='jig'&&q<.92));
     if(m==='jig'){const e=Math.min(1,Math.sin(cl(q)*Math.PI)*2.5),n=c===2?7:3.5;A.w.position.set(Math.sin(q*Math.PI*2*n)*(c===2?.3:.12)*e,.14*e,0);A.w.rotation.z=-Math.sin(q*Math.PI*2*n)*(c===2?.09:.04)*e;A.sh.material.opacity=.6-.25*e;if(s.calm)A.set(30);else A.set(30,c,sm(q,.05,.6),q*4)}
     else if(pr){A.set(30,c,1);B.set(30)}
     else{const n=s.q==null?0:s.q,w=s.was==null?n:s.was,lv=dp?(a==='dp'?LP(oilAt(w),oilAt(n),sm(q,.3,.46)):oilAt(n)):pa?(a==='pd'?LP(oilAt(w),oilAt(n),sm(q,.26,.46)):oilAt(n)):30;A.set(lv);
      const yO=py(120+lv);
      if(dp){const go=a==='dp',de=a==='deep',on=go||de,got=LP(w,n,go?sm(q,.7,.86):1)*6.5;eo.set(.06,EY(Math.max(got,0)));vis(dl,!on&&!s.nd);vis(sd,!on&&!s.nd);vis(dr,on);dl.scale.setScalar(.8);dl.rotation.set(0,.06,-HP);dl.position.set(-2.45,.12,1.4);vis(drip,0);
       if(on){const tipY=go?py(120+oilAt(w))-.13:py(38),up=2.85;let x=-1.65,y=up,f=0,col=go?OY:'#8CCBEE';if(go){y=q<.26?LP(up,tipY,sm(q,.04,.24)):LP(tipY,up,sm(q,.46,.58));x=LP(-1.65,1.6,sm(q,.54,.7));if(q>.66)y=LP(up,2.35,sm(q,.66,.74));f=sm(q,.3,.46)*(1-sm(q,.72,.88));dr.sq(q<.3?sm(q,.05,.2):q<.46?1-sm(q,.3,.44):sm(q,.72,.8)*(1-sm(q,.9,1)));if(q>.72&&q<.9){const v=(q*28)%1;vis(drip,1);drip.position.set(1.6,LP(2.3,EY(got)*es,v*v),0)}}
        else{y=q<.45?LP(up,tipY,sm(q,.05,.36)):q<.72?tipY:LP(tipY,py(155)+.2,sm(q,.72,.95));f=sm(q,.45,.66);dr.sq(q<.45?sm(q,.08,.3):1-sm(q,.45,.64))}
        dr.fill(f,col);dr.position.set(x,y,.05)}}
      else{vis(dr,0);vis(dl,0);vis(sd,0);vis(drip,0)}
      vis(P.g,pa);P.g.position.set(1.6,0,0);const go=a==='pd',slot=i=>[1.6+[-.38,.36,-.02,.05][i],.13+(i>1?.08:0)+(i>2?.08:0),[-.18,.1,.42,-.3][i]];
      pd.forEach((o,i)=>{vis(o,pa&&i<(go?w:n));o.position.set(...slot(i));o.rotation.y=i*.9});wp.forEach((o,i)=>{vis(o,pa&&i<4-n);o.position.set(.12,.05+i*.075,.75);o.rotation.y=i*.12});
      vis(mp,pa&&go);vis(tz,pa&&go);vis(tl,pa&&!go);tl.open(.1);tl.position.set(2.75,.09,.95);tl.rotation.set(0,.75,-HP);
      if(pa&&go){const yS=py(120+oilAt(w))+.02,S0=[.12,.08+(3-w)*.075,.75],S1=[-1.65,yS,.1],E1=slot(w);let c0;const up=2.95;if(q<.1)c0=S0;else if(q<.3){const e=sm(q,.08,.3);c0=[LP(S0[0],S1[0],e),e<.75?LP(S0[1],up,Math.min(1,e*2)):LP(up,yS,sm(e,.75,1)),LP(S0[2],S1[2],e)]}else if(q<.5)c0=[S1[0],LP(yS,py(120+lv)+.02,1),S1[2]];else{const e=sm(q,.5,.8);c0=[LP(S1[0],E1[0],e),e<.3?LP(yS,up,e/.3):LP(up,E1[1]+.05,sm(e,.45,1)),LP(S1[2],E1[2],e)]}
       mp.position.set(...c0);mp.dye(sm(q,.3,.48));const e2=sm(q,.84,1);tz.open(q>.83?.15:.045);aim(tz,[c0[0],c0[1]+.02+e2*1.4,c0[2]],[c0[0]+.35,c0[1]+2+e2*1.4,c0[2]+.1])}}
     }}};

  /* ── 실험 3: 물에 넣고 젓기 ── */
  const wpx=.013;
  function solB(p,k,z){const o=BK.s,u=G();p.add(u);u.add(bkr('s',1));const L=liquid(u,o.r*.965,.06),sa=rocks(u,80,null,{cube:1}),sd=rocks(u,90,S3C),h=pile(u,k==='ss'?'s3':k,90),sh=contact(u,.06,.03,o.r*3,o.r*2.8,.6);h.g.position.y=.06;return{u,L,sa,sd,h,sh,o}}
  const YW=1.36;/* 그림 110/150 */
  MK.melt=()=>{const g=G(),X=[-1.75,1.75],U=X.map((x,i)=>{const b=solB(g,'s3');b.u.position.x=x;const s=spoon(i?'s3':'salt'),r=rod(3.05);b.u.add(s,r);tag(g,i?'모래를 넣은 물':'소금을 넣은 물',x,1.5,1.85,-.62);return Object.assign(b,{s,r})});
   return{g,items:X.map((x,i)=>({x,y:.7,z:0,w:1.25,h:.82,pit:.2,n:i?'오른쪽 비커':'왼쪽 비커',bx:[1.7,2,1.7,1]})),noItems:s=>!!s.fx,fit:s=>s.fx?{x:.3,y:1.45,z:.1,w:3.7,h:1.9,pit:.22}:{x:.2,y:.85,z:.2,w:3.7,h:1.5,pit:.26},
    pose(s,p){U.forEach((b,i)=>{const st=i?s.b:s.a,go=st===1,q=go?p:1,A=go?cl(q/.42):0,S=go?cl((q-.42)/.58):0,o=b.o;b.L.set(YW);
     const idle=st===0;vis(b.s,go?A<1:idle);b.s.roll(0);if(go){const c0=sm(A,0,.25),c1=sm(A,.8,1),ro=sm(A,.32,.56);b.s.position.set(.02+(1-c0)*1.5+c1*1.7,o.h+.42+(1-c0)*.5+c1*.6,.05);b.s.roll(ro*2.1);b.s.fill(1-sm(A,.38,.62))}else{b.s.fill(1);b.s.position.set(1.15,.13,.75);b.s.rotation.set(0,-.1,-.02)}if(go)b.s.rotation.set(0,0,0);
     const vis0=st>=1;if(i===0){const am=go?(S>0?1-sm(S,.08,.86):sm(A,.45,.95)):0;b.h.set(0,0);b.sa.set(am>.02?j=>{if(S>0){const a=rnd(j,9)*6.28+S*15*(.7+rnd(j,3)*.5),r=o.r*(.15+.7*rnd(j,8)),l=Math.sin(cl(S*1.02)*Math.PI),k=1-sm(S,.05+rnd(j,5)*.3,.5+rnd(j,5)*.36);return k<.04?null:[Math.cos(a)*r,.09+rnd(j,2)*1.1*Math.sqrt(l),Math.sin(a)*r,.045*k]}const v=(A-.36)/.5*1.6-j/80*.6;if(v<=0)return null;const w=Math.min(1,v),r=(.1+w*.45*Math.sqrt(rnd(j,8)))*1.2*o.r*.9,a=rnd(j,9)*6.28;return[Math.cos(a)*r*Math.min(1,.3+w),w<.4?LP(o.h+.3,YW,w*w/.16):LP(YW,.09+dome(r/(o.r*.62))*.14,(w-.4)/.6),Math.sin(a)*r*Math.min(1,.3+w),.045]}:null)}
     else{b.sa.set(null);const fin=st===2?1:go?(S>0?sm(S,.7,1):sm(A,.55,1)):0,lift=S>0?Math.sin(cl(S*1.05)*Math.PI):0;b.h.set(fin>.02||S>0?o.r*.84:0,vis0?.2*(S>0?1-.55*lift:fin):0);b.sd.set(go?j=>{if(S>0){if(S>.98)return null;const a=rnd(j,9)*6.28+S*15*(.7+rnd(j,3)*.5),r=o.r*(.15+.7*rnd(j,8));return[Math.cos(a)*r,.1+rnd(j,2)*1.0*Math.sqrt(Math.max(0,lift)),Math.sin(a)*r,.026+rnd(j,4)*.016]}const v=(A-.36)/.5*1.6-j/90*.6;if(v<=0||v>=1)return null;const r=(.1+v*.5)*o.r*Math.sqrt(rnd(j,8)),a=rnd(j,9)*6.28;return[Math.cos(a)*r,v<.4?LP(o.h+.3,YW,v*v/.16):LP(YW,.14,(v-.4)/.6),Math.sin(a)*r,.028+rnd(j,4)*.016]}:null)}
     stir(b.r,S>0&&S<1?S:0,o)})}}};
  function stir(rd,S,o){vis(rd,S>0);if(S<=0)return;const an=S*Math.PI*2*3.5-.6,r=o.r*.56,dn=(1-sm(S,0,.1))+sm(S,.92,1);aim(rd,[Math.cos(an)*r,.09+dn*2,Math.sin(an)*r],[.3+Math.cos(an)*r*.35,o.h+1.1+dn*2,Math.sin(an)*r*.35])}
  MK.pred3=()=>{const g=G(),b=bowl('ss');b.scale.setScalar(1.35);b.position.x=-1.6;g.add(b);const w=solB(g,'s3');w.u.position.x=1.5;w.L.set(YW);return{g,items:[{x:-1.6,y:.4,z:0,w:1.3,h:.75,pit:.6,n:'혼합물',bx:[2.3,.9,2.3,.4]}],fit:()=>({x:0,y:.85,z:0,w:3.6,h:1.28,pit:.32}),pose(){}}};

  /* ── 거름 장치 ── 깔때기 축 x=FX */
  const FX=.2,RIM=2.86,NK=2.05,TIP=1.22,LBS=.8,LBX=FX+.52;
  const paperC=std('#FFFFFF',{roughness:.95,side:T.DoubleSide,emissive:'#FFFFFF',emissiveIntensity:.34});
  function funnel(){const g=G(),q=lat([[.075,TIP],[.075,NK-.05],[.1,NK+.02],[.74,RIM-.03],[.77,RIM],[.75,RIM+.01],[.72,RIM-.03]],56);clear(g,q);const t=M(g,tor(.765,.018),rim,0,RIM,0,1);t.rotation.x=HP;return g}
  function coneG(r,h){const n=48,P=[];const g=lat([[.012,0],[r,h]],n);const p=g.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)>h*.5){const a=Math.atan2(p.getZ(i),p.getX(i));p.setY(i,h+Math.sin(a*2)*.008)}}g.computeVertexNormals();return g}
  function stand(){const g=G(),x=-1.25;M(g,rbox(1.5,.12,1.2,.06),dark,x+.1,0,-.35);M(g,cyl(.055,.055,3.7,22),steel,x,1.95,-.55);M(g,sph(.07,18),steel,x,3.8,-.55);const y=2.56,R1=.56;const ri=M(g,tor(R1,.045),steel,FX,y,0);ri.rotation.x=HP;cane(g,[x,y,-.55],[FX-R1*.95,y,-.12],.045,steel);M(g,rbox(.24,.26,.24,.04),dark,x,y-.13,-.55);const sc=M(g,cyl(.05,.05,.28,14),steel,x-.2,y,-.55);sc.rotation.z=HP;contact(g,x+.1,-.35,2.2,1.9,.6);return g}
  /* 거름종이: 동그라미 → 반 → 반의반 → 고깔 */
  function paper(){const g=G(),R1=.95,A=G(),B=G(),q=(p,a)=>{const m=M(p,new T.CircleGeometry(R1,18,a,HP),paperC);m.rotation.x=-HP;return m};g.add(A,B);q(A,0);const a2=G();A.add(a2);q(a2,-HP);q(B,HP);const b2=G();B.add(b2);q(b2,Math.PI);const fl=G();fl.add(A,B);g.add(fl);const cn=M(g,coneG(.62,.8),paperC);cn.rotation.x=0;const cr=[M(fl,box(R1*2,.004,.008),std('#D7D1C2'),0,.012,0,1),M(fl,box(.008,.004,R1*2),std('#D7D1C2'),0,.012,0,1)];
   g.fold=u=>{const u1=sm(u,.05,.34),u2=sm(u,.36,.62),u3=sm(u,.66,.96);a2.rotation.x=-Math.PI*u1*.994;b2.rotation.x=-Math.PI*u1*.994;a2.position.y=b2.position.y=.012*u1;B.rotation.z=-Math.PI*u2*.99;B.position.y=.03*u2;cr.forEach(c=>c.visible=u<.04);fl.visible=u3<.35;cn.visible=u3>=.35;const k=cl((u3-.35)/.65);cn.scale.set(LP(.7,1,k),1,LP(.12,1,k))};g.fold(0);return g}
  MK.filt=()=>{const g=G(),fn=funnel(),sd=stand(),pp=paper(),pf=M(g,coneG(.69,.78),std('#F4F0E4',{roughness:.95,side:T.DoubleSide,emissive:'#FFFFFF',emissiveIntensity:.3})),lb=G(),dr=dropper();pf.position.set(FX,NK+.1,0);fn.position.x=FX;g.add(fn,sd,pp,lb,dr);lb.scale.setScalar(LBS);lb.add(bkr('s',1));const lL=liquid(lb,BK.s.r*.965,.06),lsh=contact(g,LBX,.03,2.1,2,.6);
   /* 거름종이 속 모래: 뒤집힌 고깔 */
   const cs=G();g.add(cs);cs.position.set(FX,NK+.13,0);const cM=M(cs,new T.ConeGeometry(1,1,40),hmat('s3'));cM.rotation.x=Math.PI;const cT=rocks(cs,90,S3C),fL=M(g,new T.ConeGeometry(1,1,40),phy('#D8BE92',{transparent:true,opacity:.72,roughness:.1,depthWrite:false}),0,0,0,1);fL.rotation.x=Math.PI;fL.renderOrder=3;
   /* 혼합물 비커(따르는 입이 회전 중심) */
   const o=BK.s,P=G(),u=G();P.add(u);u.position.set(o.r*1.17,-o.h,0);g.add(P);u.add(bkr('s',1));const msh=contact(g,3.1,.03,o.r*3,o.r*2.8,.6),L=liquid(u,o.r*.965,.06),hs=pile(u,'ss',70),h3=pile(u,'s3',70),sa=rocks(u,70,null,{cube:1}),sg=rocks(u,80,S3C);hs.g.position.y=h3.g.position.y=.06;const pl=new T.Plane(new T.Vector3(0,-1,0),9),tl=M(u,cyl(o.r*.96,o.r*.96,o.h*.96,56),phy('#D9C29A',{transparent:true,opacity:.62,roughness:.1,depthWrite:false,side:T.DoubleSide,clippingPlanes:[pl]}),0,o.h*.49,0,1);tl.renderOrder=3;
   const sp=spoon('ss'),rd=rod(3.05),rf=rod(2.6),st=stream(g),s2=stream(g);u.add(sp,rd);g.add(rf);const rl=rod(2.6);g.add(rl);const mb=bowl('ss');mb.scale.setScalar(.95);mb.position.set(4.95,0,.35);g.add(mb);const MX=3.1,RP=[MX-o.r*1.17,o.h,0];
   return{g,items:[{x:FX,y:2.4,z:0,w:1.2,h:.72,pit:.42,n:'깔때기',bx:[1.6,1.1,1.6,2.45]},{x:FX+.3,y:.95,z:0,w:1.2,h:.95,pit:.1,n:'깔때기 끝',bx:[1.4,1.6,1.4,.85]}],noItems:s=>!!s.fx||s.m==='set'&&s.q<3,
    fit:s=>s.solo?{x:.2,y:1.8,z:0,w:2.6,h:1.9,pit:.5}:s.m==='set'?s.q>=3&&s.i<0?{x:0,y:1.75,z:0,w:3.2,h:1.95,pit:.16}:{x:.95,y:1.72,z:0,w:4.2,h:2.2,pit:.24}:s.q>=3&&!s.fx?{x:.95,y:1.65,z:0,w:3.9,h:2.05,pit:.5}:{x:1.3,y:s.fx?2.15:1.75,z:0,w:4.4,h:s.fx?2.5:2.1,pit:.18},
    pose(s,p){const set=s.m==='set',n=s.q,i=s.i,q=s.fx?p:1,run=!set;
     const pin=run||n>2||n===2&&(i!==1||q>.42);/* 종이가 깔때기 안에 */
     vis(pp,set&&!pin);if(set&&!pin){const PX=2.0;pp.fold(n===0?0:i===0?q:1);if(i===1){const e=cl(q/.42);hop(pp,[PX,.0,.35],[FX,NK+.1,0],e,1.6)}else pp.position.set(PX,n?.01:.02,.35)}
     vis(pf,pin);
     /* 스포이트로 물 묻히기 */
     const wt=set&&i===1&&q>.42;vis(dr,wt);if(wt){const e=(q-.42)/.58;dr.position.set(FX+.12+Math.sin(e*9)*.22,RIM+.12+(1-sm(e,0,.25))*.9+sm(e,.85,1)*.9,.05);dr.fill(1-sm(e,.25,.85),'#8CCBEE');dr.sq(sm(e,.25,.6)*.8)}
     /* 아래 비커 */
     const lk=run||n>=3?(i===2&&set?sm(q,.05,.8):1):0;lb.position.x=LP(3.45,LBX,lk);lsh.position.x=lb.position.x;const lo=run&&n>=3?(i===2?sm(q,.42,.97):1):0;lL.set(lo>0?.06+lo*44/120*1.94:0);
     /* 거름종이 위 모래 */
     const sn=run&&n>=3?(i===2?sm(q,.5,.95):1):0,k=Math.pow(sn,.4),sh=.5*k,sr=sh*.76;cs.visible=sn>.02;cM.scale.set(Math.max(.01,sr),Math.max(.01,sh),Math.max(.01,sr));cM.position.y=sh/2;cT.set(sn>.02?j=>{const a=j*2.4,e=Math.sqrt(rnd(j,1));return[Math.cos(a)*e*sr,sh+.012+(1-e*e)*.03,Math.sin(a)*e*sr,.02+rnd(j,4)*.012]}:null);
     const po=run&&i===2,fw=po?sm(q,.32,.45)*(1-sm(q,.8,.97)):0;fL.visible=fw>.03;const fh=.55*fw;fL.scale.set(fh*.84+.001,fh+.001,fh*.84+.001);fL.position.set(FX,NK+.13+fh/2,0);
     /* 혼합물 비커 */
     vis(mb,run&&!s.solo&&(n===0||i===0));mb.fill(i===0?1-.999*sm(q,.0,.2):1);vis(P,run&&!s.solo);vis(msh,run&&!s.solo&&!(po&&q>.03&&q<.97));const f1=run&&i===0,f2=run&&i===1,A=f1?q:0,S=f2?q:0;
     const T1=[FX+.42,3.42,0],e=po?sm(q,.02,.28)*(1-sm(q,.84,1)):0;P.position.set(LP(RP[0],T1[0],e),LP(RP[1],T1[1],e)+Math.sin(e*Math.PI)*.2,0);const an=po?sm(q,.24,.36)*.75+sm(q,.36,.78)*.65:0;P.rotation.z=an*(po?1-sm(q,.82,.93):0);
     const emp=n>=3&&!po;L.set(run&&!emp&&!po?YW:0,f2?mixc('#D3B98B',WA,sm(S,.55,.97)):WA,f2?LP(.72,WO,sm(S,.55,.97)):WO);
     tl.visible=po&&q<.82;if(tl.visible){g.updateMatrixWorld(true);v1.setFromMatrixPosition(P.matrixWorld);const drn=sm(q,.34,.8);v1.y+=.02;const lv=new T.Vector3(0,YW,0).applyMatrix4(u.matrixWorld).y;pl.constant=Math.min(lv,v1.y)-drn*1.4;tl.material.opacity=.62}
     const inn=n>=1;hs.set(inn&&n<2&&!f2?o.r*.8*(f1?Math.pow(sm(A,.45,.95),.4):1):f2&&S<.5?o.r*.8:0,.2*(f1?sm(A,.45,.95):f2?1-sm(S,.05,.5):1));h3.set(n>=2&&!emp&&!po?o.r*.82:0,n>=2?(f2?.17*sm(S,.6,1):.17):0);
     const swirl=(j,sz,k0)=>{const a=rnd(j,9)*6.28+S*15*(.7+rnd(j,3)*.5),r=o.r*(.15+.7*rnd(j,8)),l=Math.sin(cl(S*1.05)*Math.PI);return[Math.cos(a)*r,.1+rnd(j,2)*1.1*Math.sqrt(Math.max(0,l)),Math.sin(a)*r,sz*k0]},fal=(j,N,sz)=>{const v=(A-.22)/.6*1.7-j/N*.7;if(v<=0||v>=1)return null;const r=(.1+v*.5)*o.r*Math.sqrt(rnd(j,8)),a=rnd(j,9)*6.28;return[Math.cos(a)*r,v<.4?LP(o.h+.3,YW,v*v/.16):LP(YW,.14,(v-.4)/.6),Math.sin(a)*r,sz]};
     sa.set(f1?j=>fal(j,70,.042):f2&&S<.9?j=>{const k0=1-sm(S,.1+rnd(j,5)*.25,.5+rnd(j,5)*.35);return k0<.04?null:swirl(j,.042,k0)}:null);sg.set(f1?j=>fal(j,80,.026+rnd(j,4)*.014):f2&&S<.97?j=>swirl(j,.026+rnd(j,4)*.014,1):null);
     vis(sp,f1&&A<.98);if(sp.visible){const c0=sm(A,0,.2),c1=sm(A,.72,.96);sp.position.set(.02+(1-c0)*1.5+c1*1.7,o.h+.42+(1-c0)*.5+c1*.6,.05);sp.roll(sm(A,.2,.45)*2.1);sp.fill(1-sm(A,.25,.55))}
     stir(rd,f2&&S<1?S:0,o);
     /* 유리 막대를 타고 흐름 */
     vis(rf,po);const r0=[FX+.2,2.42,.0],r1=[FX+.62,4.6,.0];if(po){const e1=(1-sm(q,.1,.26))+sm(q,.84,.98);aim(rf,[r0[0],r0[1]+e1*1.4,r0[2]],[r1[0],r1[1]+e1*1.4,0])}vis(rl,run&&!po&&!f2&&!s.solo);rl.rotation.set(0,.08,-HP);rl.position.set(2.0,.06,1.35);
     st(FX+.3,3.4,2.5,.06,po&&q>.36&&q<.8);s2(FX+.02,TIP+.02,.06+Math.max(.02,lo)*.55,0,po&&q>.42&&q<.95)}}};

  /* ── 가열 장치 ── */
  const porM=phy('#FAFAF7',{roughness:.22,clearcoat:.8,side:T.DoubleSide,envMapIntensity:.6,emissive:'#DCE6EE',emissiveIntensity:.14}),dy=u=>.04+.42*u*u,ER=.98;/* 안쪽 면: 그림처럼 둥글게 파임 */
  function edish(ns){const g=G(),P=[];for(let i=0;i<=16;i++)P.push([i/16*ER+1e-4,dy(i/16)]);P.push([ER+.03,.475],[ER+.05,.45]);for(let i=15;i>=0;i--)P.push([i/16*ER+.03,Math.max(0,dy(i/16)-.045)]);P.push([1e-4,0]);const ge=lat(P,72),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),d=Math.exp(-a*a/.045)*sm(Math.hypot(x,z)/ER,.8,1);p.setXYZ(i,x+d*.13,y-d*.03,z*(1-d*.2))}ge.computeVertexNormals();M(g,ge,porM);
   const w=M(g,new T.CircleGeometry(1,64),phy('#A9DBF5',{transparent:true,opacity:.72,roughness:.05,clearcoat:1,depthWrite:false}),0,0,0,1);w.rotation.x=-HP;w.renderOrder=3;const wr=M(g,tor(1,.012),std('#6DB3D8',{transparent:true,opacity:.7}),0,0,0,1);wr.rotation.x=HP;wr.renderOrder=4;const c=rocks(g,176,null,{cube:1});if(!ns)g.sh=contact(g,0,0,2.2,2.1,.5);
   g.lv=l=>{w.visible=wr.visible=l>.01;const u=Math.sqrt(l*.92);w.scale.set(u*ER,u*ER,1);w.position.y=wr.position.y=dy(u)+.003;wr.scale.set(u*ER,u*ER,1)};
   /* 하얀 알갱이: 그림의 한 알 = 네 알 모인 것 */
   g.cr=N=>c.set(N>0?i=>{const j=Math.floor(i/4);if(j>=N)return null;const u=Math.sqrt(rnd(j,11))*.68,a=j*2.399,s=.05+rnd(i,12)*.035,x=Math.cos(a)*u*ER+(rnd(i,13)-.5)*.11,z=Math.sin(a)*u*ER+(rnd(i,14)-.5)*.11;return[x,dy(Math.hypot(x,z)/ER)+s*.42,z,s]}:null);g.lv(0);g.cr(0);return g}
  function hplate(){const g=G(),b=phy('#E3E6EA',{roughness:.4,clearcoat:.4});M(g,rbox(2.75,.62,2.3,.16),b,0,.05,0);M(g,rbox(2.4,.09,2.0,.1),std('#3C434C',{roughness:.5,metalness:.35}),0,.68,0);const hot=M(g,new T.CircleGeometry(.98,56),std('#C8452B',{transparent:true,opacity:0,roughness:.6,emissive:'#FF5A2A',emissiveIntensity:.5}),0,.776,0,1);hot.rotation.x=-HP;[-1,1].forEach(d=>[-1,1].forEach(e=>M(g,cyl(.1,.12,.06,16),dark,d*1.15,.03,e*.9)));const kn=G();kn.position.set(.85,.36,1.16);g.add(kn);const c=M(kn,cyl(.17,.19,.12,32),phy('#FFFFFF',{roughness:.35}),0,0,.04);c.rotation.x=HP;M(kn,box(.035,.15,.03),dark,0,.06,.11);const lm=std('#9AA3AD',{roughness:.3}),lp=M(g,sph(.065,20),lm,-.9,.36,1.17);lp.scale.z=.5;contact(g,.06,.05,3.7,3.1,.6);return{g,top:.775,on(u){hot.material.opacity=.42*u;kn.rotation.z=.75*u;lm.color.set(mixc('#9AA3AD','#E03A2E',u));lm.emissive.set('#FF2A1A');lm.emissiveIntensity=u*.9}}}
  /* 증발 접시 집게: 끝이 원점, 손잡이는 +x 위로 */
  function tongs(){const g=G(),A=[-1,1].map(d=>{const h=G();const P=[[0,0,d*.1],[.35,.04,d*.17],[.75,.16,d*.1],[1.25,.36,-d*.05],[2.1,.72,-d*.26]];const m=M(h,tube(P,.042,40),steel);M(h,rbox(.2,.05,.13,.02),dark,.0,-.02,d*.1);const r=M(h,tor(.15,.035),steel,2.24,.78,-d*.32);r.rotation.x=HP-.3;g.add(h);return h});const s=M(g,cyl(.07,.07,.16,20),dark,1.05,.29,0);s.rotation.x=0;s.rotation.z=.35;return g}
  const cotM=std('#F4F1EA',{roughness:.95,bumpMap:clothT,bumpScale:.6});
  function cgloves(){const g=G();[-1,1].forEach(d=>{const h=K.glove(d);h.traverse(o=>{if(o.isMesh)o.material=cotM});h.rotation.set(-HP,0,d*.16);h.position.set(d*.42,.1,0);g.add(h)});contact(g,0,-.1,1.9,1.6,.45);return g}
  function clock(){const g=G(),f=M(g,cyl(.5,.5,.12,48),dark,0,0,0);f.rotation.x=HP;M(g,new T.CircleGeometry(.44,48),std('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.2}),0,0,.065,1);for(let i=0;i<12;i++){const a=i/12*6.283;const t=M(g,box(.022,.07,.01),dark,Math.sin(a)*.37,Math.cos(a)*.37,.07,1);t.rotation.z=-a}const h=G(),h2=G();M(h,box(.03,.3,.012),std('#C2410C'),0,.14,.09,1);M(h2,box(.035,.2,.012),dark,0,.1,.08,1);g.add(h,h2);M(g,cyl(.035,.035,.05,14),dark,0,0,.09,1).rotation.x=HP;g.turn=u=>{h.rotation.z=-u*12.566;h2.rotation.z=-.6-u*1.05};return g}
  MK.heat=()=>{const g=G(),h=hplate(),e=edish(1),gl=cgloves(),lb=G(),P=G(),o=BK.s,bs=.8,sv=steam(g,h.top+.45),sp=rocks(g,8,null,{cube:1}),st=stream(g),ck=clock(),tg=tongs(),W=G(),es=contact(g,0,0,2.1,2,.4);es.position.y=h.top+.006;const T1=tag(g,'면장갑',-3.05,1.25,1.1,-.62);
   lb.add(bkr('s',1));const L=liquid(lb,o.r*.965,.06),pl=new T.Plane(new T.Vector3(0,-1,0),9),tl=M(lb,cyl(o.r*.96,o.r*.96,o.h*.96,56),phy(WA,{transparent:true,opacity:.6,roughness:.1,depthWrite:false,side:T.DoubleSide,clippingPlanes:[pl]}),0,o.h*.49,0,1);tl.renderOrder=3;lb.scale.setScalar(bs);lb.position.set(o.r*1.17*bs,-o.h*bs,0);P.add(lb);const lsh=contact(g,2.95,.03,2.1,2,.55);
   ck.traverse(o=>{o.castShadow=false});ck.position.set(2.1,1.9,-.5);M(W,cyl(1.15,1.15,.12,56),wood('#C99A5E'),0,.06,0);contact(W,0,0,2.7,2.6,.55);W.position.set(3.0,0,.1);g.add(h.g,e,gl,P,ck,tg,W);const DT=h.top+.005,YL=44/120*1.94+.06,BP=[2.95-o.r*1.17*bs,o.h*bs,0];
   return{g,items:[{x:0,y:1.05,z:0,w:1.35,h:.62,pit:.62,n:'증발 접시',bx:[2.1,.6,2.1,1]}],noItems:s=>!!s.fx||s.c<2,live:s=>s.c>=4&&s.w>0&&s.mv==null,
    fit:s=>s.mv!=null?s.mv&&!s.fx?{x:1.45,y:.6,z:.3,w:3.7,h:1.5,pit:.46}:{x:1.2,y:.95,z:.2,w:4.2,h:1.7,pit:.4}:s.c>=4?{x:.25,y:1.25,z:0,w:3.0,h:1.45,pit:.44}:{x:0,y:s.i===1?1.45:1.0,z:.1,w:4.3,h:s.i===1?1.85:1.45,pit:.36},
    pose(s,p,t){const c=s.c,i=s.i,q=s.fx?p:1,mv=s.mv!=null,on=mv?0:i===2?sm(q,.3,.6):i===4?1-sm(q,.3,.6):c>=3&&c<5?1:0;h.on(on);
     /* 접시 속 */
     let l,N,k;if(i===3){l=LP(.8,.1,sm(q,.08,.96));N=q<.4?LP(0,14,sm(q,.28,.45)):LP(14,40,sm(q,.45,.95));k=sm(q,.04,.2)*LP(1,.5,sm(q,.6,1))}else if(i===1){l=.8*sm(q,.36,.72);N=0;k=0}else if(c<2){l=0;N=0;k=0}else{const E=EV[mv?2:s.w];l=mv?LP(.1,.06,s.mv?1:0):E[0];N=mv?s.mv?44:40:E[1];k=mv?0:c>=5&&s.w===2?0:E[2]}
     e.lv(l);e.cr(Math.round(N));sv(t||p*4600,k);const spt=i===3&&q>.3&&q<.97||!mv&&i<0&&c>=4&&s.w===1;sp.set(spt?j=>{const v=(((i===3?p*4600:t)||0)/1200+j*.31)%1,d=j%2?1:-1,x=d*(.2+j*.075);return[x*(.3+v),DT+.3+Math.sin(v*Math.PI)*(.35+j*.05),(rnd(j,2)-.5)*.6,.045]}:null);
     vis(ck,i===3);ck.turn(q);
     /* 면장갑 */
     const g0=c>=1?(i===0?sm(q,.05,.8):1):0;vis(gl,!mv&&c<4&&!s.solo);gl.position.set(-3.05,.0+Math.sin(g0*Math.PI)*.7,.1);gl.scale.setScalar(LP(.8,1.05,g0));vis(T1,!mv&&c<4&&!s.solo);
     /* 비커로 붓기 */
     const b=i===1?sm(q,.02,.26)*(1-sm(q,.82,1)):0,TP=[.35,2.3,0];vis(P,!mv&&c<4&&!s.solo);vis(lsh,!mv&&c<4&&b<.03&&!s.solo);P.position.set(LP(BP[0],TP[0],b),LP(BP[1],TP[1],b)+Math.sin(b*Math.PI)*.15,0);P.rotation.z=i===1?(sm(q,.24,.38)*1.12+sm(q,.38,.72)*.16)*(1-sm(q,.74,.86)):0;const pouring=i===1&&Math.abs(P.rotation.z)>.02,y1=c>=2&&!(i===1&&q<.72)?LP(.06,YL,.5):YL;L.set(pouring?0:y1);tl.visible=pouring;if(pouring){g.updateMatrixWorld(true);const y=v1.set(0,YL,0).applyMatrix4(lb.matrixWorld).y,ly=P.position.y;pl.constant=Math.min(y,ly+.01)-sm(q,.38,.74)*.12}
     st(.33,2.27,DT+.1+l*.35,0,i===1&&q>.36&&q<.73);
     /* 옮기기 */
     vis(W,mv);vis(tg,mv);const m=mv?(s.mv?(s.fx?q:1):0):0,E0=[0,DT,0],E1=[3.0,.125,.1],u=s.fx?sm(m,.3,.8):m;e.position.set(LP(E0[0],E1[0],u),LP(E0[1],E1[1],u)+Math.sin(u*Math.PI)*.6,LP(0,.1,u));vis(es,!s.mv||u<.03);
     if(mv){const gr=s.fx?sm(m,.02,.24):0,rl2=s.fx?sm(m,.86,1):s.mv?1:0,hold=[e.position.x+.95,e.position.y+.46,e.position.z+.18],rest=[1.7,.1,1.7];if(s.fx&&m<.86){tg.position.set(LP(rest[0],hold[0],gr),LP(rest[1],hold[1],gr)+Math.sin(gr*Math.PI)*.7,LP(rest[2],hold[2],gr))}else if(s.fx)tg.position.set(LP(hold[0],hold[0]+.6,rl2),hold[1]+rl2*.6,hold[2]);else tg.position.set(...(rest));tg.rotation.y=0}}}};

  /* ── 준비물 ── */
  const lay=(g,o,s,x,y,z)=>{o.scale.setScalar(s);o.position.set(x||0,y||0,z||0);g.add(o);return o};
  const ITEM={mix1(g){lay(g,bowl('mix'),1.05)},mix3(g){lay(g,bowl('ss'),1.05)},loupe(g){const l=lensG();l.rest(true);const q=G();q.add(l.g);l.g.rotation.x=-HP;lay(g,q,.5,-.25,.06,-.2);contact(g,-.2,-.15,1.6,1.5,.4)},
   sieves(g){const a=sieve('a',.92,1),b=sieve('b',.92,1);lay(g,a,.62,-.6,0,.1);lay(g,b,.62,.62,0,-.05);contact(g,-.6,.1,1.5,1.4,.5);contact(g,.62,-.05,1.5,1.4,.5)},tray(g){lay(g,tray(),.58)},
   coat(g){const c=K.foldCoat();at(c,0,0,0,.8);g.add(c)},goggle(g){const o=K.goggles();at(o,0,.3,0,.85);o.rotation.x=-.16;g.add(o);contact(g,0,0,1.6,.8,.4)},lglove(g){[-1,1].forEach(d=>{const h=K.glove(d);h.rotation.set(-HP,0,d*.16);at(h,d*.36,.1,0,.82);g.add(h)});contact(g,0,0,1.7,1.4,.4)},cglove(g){lay(g,cgloves(),.82)},
   beakers2(g){[-.58,.58].forEach(x=>{const h=G(),b=oilB(h);lay(g,h,.52,x)})},beaker100(g){const b=bkr('s');lay(g,b,.72)},dropper(g){const d=dropper(),q=G();q.add(d);d.rotation.z=-HP;d.position.x=-1.25;q.rotation.y=.3;lay(g,q,.86,0,.12,0);contact(g,0,0,2.3,.8,.4)},pad(g){for(let i=0;i<4;i++){const p=pad(0);p.rotation.y=i*.14;lay(g,p,1.7,0,.07+i*.12,0)}contact(g,0,0,2.1,1.9,.5)},
   tweezers(g){const t=tweez();t.rotation.set(0,.4,HP);lay(g,t,.95,1,.09,0);contact(g,0,0,2.4,.8,.4)},petri(g){lay(g,K.dish({r:.95,h:.24}).g,.95)},
   wbeaker(g){const h=G(),b=solB(h,'s3');b.L.set(YW);lay(g,h,.72)},spoon(g){const s=spoon();s.fill(0);lay(g,s,.85,-.65,.12,0);s.rotation.y=.12;s.rotation.z=-.1;contact(g,.05,0,2.3,1.1,.35)},rod(g){const r=rod(2),q=G();r.position.set(-1,.06,0);r.rotation.z=-HP;q.add(r);q.rotation.y=.2;g.add(q);contact(g,0,0,2.4,.8,.4)},
   funnel(g){const q=G(),f=funnel(),p=M(q,coneG(.69,.78),paperC,FX,NK+.1,0),b=G();f.position.x=FX;q.add(f,stand());b.add(bkr('s'));b.scale.setScalar(LBS);b.position.x=LBX;q.add(b);lay(g,q,.44,.12)},hotplate(g){const h=hplate();h.on(0);lay(g,h.g,.66)},edish(g){lay(g,edish(),.95)},tongs(g){const t=tongs();lay(g,t,.85,-.95,.08,.15);t.rotation.set(0,.12,-.3);contact(g,0,.1,2.3,1,.4)},
   sticker(g){M(g,rbox(1.7,.03,1.45,.04),std('#FFFFFF'),0,0,0);[0,1,2].forEach(k=>decal(g,1.35,.36,(x,w,h)=>{x.fillStyle='#FFF1B8';x.fillRect(0,0,w,h);x.strokeStyle='#C9A93F';x.lineWidth=7;x.strokeRect(4,4,w-8,h-8)},0,.036,-.46+k*.46,{rx:-HP}));contact(g,0,0,2.2,1.9,.45)}};
  return{MK,ITEM}}
 const intro=(no,k)=>{const f=INTRO[no+k];return f?Object.assign({ar:1.3},f()):null};
 return{concl:1,live,home,intro,sheet,make}})();
