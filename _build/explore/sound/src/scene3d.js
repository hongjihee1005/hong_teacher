/* ───────── 입체 실험대: 소리의 성질 ─────────
   값·차례·소리는 data.js·app_body.js 그대로, 물체의 모양과 떨림만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   소리가 나는 동안만 떨리고(live) 멈추면 함께 멈춤. 움직임 줄이기 설정이면 움직이지 않고 떨리는 폭(옅은 그림자)과 떨림 선만 보임 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 /* 시작한 때를 적어 둠: 소리굽쇠 울림(5초)·두드리기·건반·스피커 */
 const T0={};function since(k,v){const o=T0[k];if(!v){T0[k]=null;return 0}if(!o||o.v!==v)T0[k]={v,t:performance.now()};return T0[k].t}
 let la=1,fn=-1,a0=1,kt=0;
 function live(){const o=live0();if(!o)return o;clearTimeout(kt);if(UI.spk)kt=setTimeout(()=>{if(UI.spk&&DB.cur)S3.sync()},6500);
  const s=curStep(),H=[];if(s.vib){if(sounding(s))H.push('소리가 나요');else if(stopped(s))H.push('소리가 멈췄어요')}
  if(UI.spk)H.push('스피커 소리 나는 중');if((s.k==='meas'||s.k==='more')&&!AU.ok())H.push(AU.fail?'이 기기에서는 소리를 낼 수 없어요. 그림으로 봐요':'소리 꺼짐 · 그림으로 봐요');
  if(H.length)o.head=H.join(' · ');return o}
 function live0(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),calm=s.k==='plan'||s.k==='pred'||s.k==='concl',slow=UI.slow?1:0,A=acted(s)?1:0;
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(no===1){
   if(calm)return{k:'two'};
   if(id==='neck')return null;   /* 사람이 나오는 장면은 원래 그림 */
   if(id==='band')return{k:'band',fx:f,slow,lens:A};
   if(id==='fork'){const on=!!UI.ring,off=f==='forkoff'||(!!r.seen['fork:off']&&!UI.ring&&!UI.fx);return{k:'fork',on:on?1:0,r0:since('ring',on?UI.ringT||1:0),touch:on?1:0,grab:off?1:0,fx:f,slow,lens:A}}
   return{k:'water',on:f==='wateron'?1:0,fx:f,slow,lens:A}}
  if(no===2){
   if(calm)return{k:'m2',inst:'glock',val:null,far:1};
   if(id==='place')return{k:'m2',inst:'glock',val:null,long:1,mv:r.done.place||f==='place'?1:0,fx:f};
   if(id==='quiet')return{k:'room',on:r.done.quiet||f==='quiet'?1:0,fx:f};
   if(id==='more')return{k:'drum',big:f==='drumS'?1:0,fx:f};
   const row=ROWS[f]?f:'',D=disp();
   return{k:'m2',inst:id==='glock'?'glock':'band',mv:1,row,big:row&&ROWS[row].lt===0?1:0,val:D.val,hl:UI.mq.hl?1:0,nm:D.row?ROWS[D.row].n:'',lens:A,stick:1,fx:row}}
  if(no===3){
   if(calm)return{k:'m3',inst:'kal',solo:1,key:null};
   if(id==='place')return{k:'m3',inst:'kal',val:null,long:1,mv:r.done.place||f==='place'?1:0,key:null,fx:f};
   if(id==='kscan'){const on=UI.key!=null;return{k:'m3',inst:'kal',mv:1,key:on?UI.key:null,r0:since('key',on?'k'+UI.key+'n'+(UI.fx?UI.fx.n:0):0),pl:on?1:0,val:on?KF[UI.key]:null}}
   if(id==='kone'){const on=f==='kone'||r.done.kone;return{k:'m3',inst:'kal',mv:1,key:3,val:on?KF[3]:null,pl:f?1:0,r0:since('kone',f?UI.fx.n:0),fx:f}}
   if(id==='more')return{k:'spk2',play:f==='hlA'?0:f==='hlB'?1:-1,n0:UI.mq.hlA?1:0,n1:UI.mq.hlB?1:0,fx:f};
   const D=disp(),fr=ROWS[f]?f:'',row=fr||D.row;
   return{k:'m3',inst:id==='kal'?'kal':'uke',mv:1,key:row==='ks'?6:row==='kl'?0:null,hold:row==='us'?1:row==='ul'?2:0,pl:fr?1:0,r0:since('pl',fr?UI.fx.n:0),val:D.val,hl:UI.mq.hl?1:0,nm:D.row?ROWS[D.row].n:'',lens:A,fx:fr}}
  if(no===4){if(UI.fx&&UI.fx.n!==fn){fn=UI.fx.n;a0=la}if(!UI.fx)a0=r.air;la=r.air;
   if(calm)return{k:'jar',cot:1,lid:1,air:1,a0:1};
   return{k:'jar',cot:has('cotton')?1:0,lid:has('lid')?1:0,on:UI.spk?1:0,r0:since('spk',UI.spk?UI.spkT||1:0),air:r.air,a0,bar:s.k==='meas'?1:0,side:s.k==='meas'?0:1,fx:f}}
  const p=UI.play,r0=since('play',p||0);
  if(calm)return{k:'mix5'};
  if(id==='cast')return{k:'cast',inw:p&&p.row==='ci'?1:0,taps:p?ROWS[p.row].taps:0,heard:p?ROWS[p.row].heard:0,r0};
  if(id==='desk'){const m=p?p.row:UI.deskMode;return{k:'desk',same:m==='ds'?1:0,prep:UI.prep?1:0,taps:p?ROWS[m].taps:0,heard:ROWS[m].heard,r0}}
  return{k:'cup',taut:!f||f==='taut'?1:0,play:f?1:0,fx:f}}

 const home=no=>[null,{k:'two',yaw:-.12,f:{x:.1,y:1.75,z:0,w:4.9,h:2.65,pit:.2}},{k:'m2',inst:'glock',val:null,far:1,stick:1,yaw:-.2,f:{x:.1,y:1.2,z:0,w:4.4,h:2.25,pit:.42}},{k:'m3',inst:'kal',solo:1,key:null,f:{x:0,y:.4,z:.1,w:4.4,h:1.4,pit:.72}},{k:'jar',cot:1,lid:1,air:1,a0:1,f:{x:.8,y:1.75,z:0,w:4.4,h:1.95,pit:.16}},{k:'mix5',f:{x:0,y:1.35,z:0,w:5.4,h:1.7,pit:.24}}][no];
 const INTRO={
  '1band':()=>({k:'band'}),'1fork':()=>({k:'fork',mal:1}),'1water':()=>({k:'water'}),
  '2meter':()=>({k:'m2',inst:'glock',val:null,mv:1,f:{x:1.7,y:1.15,z:.2,w:2.6,h:1.65,pit:.35}}),'2glock':()=>({k:'m2',inst:'glock',val:null,mv:1,stick:1,f:{x:-1.75,y:.7,z:0,w:2.6,h:1.55,pit:.5}}),'2num':()=>({k:'m2',inst:'glock',val:null,mv:1,f:{x:2.75,y:1.45,z:.2,w:1.6,h:1.55,pit:.1}}),'2band':()=>({k:'m2',inst:'band',val:null,mv:1,f:{x:-1.6,y:.8,z:0,w:2.5,h:1.4,pit:.4}}),
  '3phone':()=>({k:'m3',inst:'kal',val:null,mv:1,key:null,f:{x:2.4,y:1.15,z:.2,w:2.9,h:1.7,pit:.4}}),'3kal':()=>({k:'m3',inst:'kal',solo:1,key:null,f:{x:0,y:.3,z:.1,w:2.3,h:1.45,pit:.8}}),'3num':()=>({k:'m3',inst:'kal',val:null,mv:1,key:null,f:{x:3.83,y:1.35,z:.2,w:1.6,h:1.5,pit:.12}}),'3uke':()=>({k:'m3',inst:'uke',val:null,mv:1,hold:0,f:{x:-2.1,y:.4,z:0,w:3.3,h:1.5,pit:.75}}),
  '4jar':()=>({k:'jar',cot:1,lid:1,air:1,a0:1}),'4spk':()=>({k:'jar',cot:1,lid:1,air:1,a0:1,bar:1,f:{x:1.5,y:1.6,z:0,w:4.4,h:2.2,pit:.16}}),'4pump':()=>({k:'jar',cot:1,lid:1,air:1,a0:1,pul:1,f:{x:2.2,y:1.6,z:0,w:2.7,h:1.75,pit:.18}}),'4refill':()=>({k:'jar',cot:1,lid:1,air:.3,a0:.3,prs:1,f:{x:0,y:2.7,z:0,w:2.2,h:1.45,pit:.3}}),
  '5cast':()=>({k:'cast',f:{x:-.7,y:1.8,z:0,w:3.1,h:2,pit:.2}}),'5desk':()=>({k:'desk',same:1,f:{x:-1.4,y:2.35,z:0,w:2.7,h:1.55,pit:.35}}),'5ear':()=>({k:'desk',same:1,prep:1,f:{x:-2.1,y:2.35,z:0,w:2.6,h:1.55,pit:.45}}),'5count':()=>({k:'cast',ask:1,f:{x:2.9,y:1.8,z:0,w:2.2,h:1.6,pit:.1}})};
 const sheet=(no,cap)=>{const o=sheet0(no,cap);if(o){o.ar=o.ar||1.75;o.nt=1}return o};
 function sheet0(no,cap){
  if(no===1)return/^목/.test(cap)?null:/^고무줄/.test(cap)?{k:'band',fx:'pluck',p:.2,f:{x:0,y:.95,z:0,w:3,h:1.35,pit:.32}}:/물 ·/.test(cap)?{k:'water',on:1,fx:'wateron',p:.5,f:{x:0,y:2,z:0,w:3.6,h:2.2,pit:.22}}:{k:'fork',on:1,touch:1,f:{x:0,y:2.2,z:0,w:3.4,h:2.35,pit:.08}};
  const m=/· (\d+)$/.exec(cap),val=m?+m[1]:null,k=Object.keys(ROWS).find(q=>cap.indexOf(ROWS[q].n+' ·')===0);
  if(no===2)return{k:'m2',inst:k[0]==='g'?'glock':'band',mv:1,row:k,big:ROWS[k].lt===0?1:0,val,stick:1,fx:k,p:.3,f:{x:-.4,y:1.35,z:0,w:3.95,h:1.75,pit:.34}};
  if(no===3)return{k:'m3',inst:k[0]==='k'?'kal':'uke',mv:1,key:k==='ks'?6:0,hold:k==='us'?1:2,pl:1,val,f:k[0]==='k'?{x:1.15,y:1.05,z:.1,w:3.6,h:1.7,pit:.45}:{x:-.75,y:.95,z:0,w:4.75,h:1.9,pit:.5}};
  if(no===4){const lo=/^공기를 거의/.test(cap);return{k:'jar',cot:1,lid:1,on:1,bar:1,air:lo?airAfter(5):1,a0:lo?airAfter(5):1,f:{x:1.95,y:1.7,z:0,w:4.6,h:1.95,pit:.14}}}
  if(/^물/.test(cap)){const w=/^물속/.test(cap);return{k:'cast',inw:w?1:0,taps:w?4:3,heard:1,ar:1.9,f:{x:.55,y:1.75,z:0,w:4.3,h:2.1,pit:.17}}}
  const sm=/^같은/.test(cap);return{k:'desk',same:sm?1:0,prep:1,taps:sm?3:2,heard:sm?1:0,ar:1.9}}

 function make(K){const{T,R,sc,G,M,std,phy,box,cyl,lat,tor,sph,rbox,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,arrow,wood,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,rim,edge,tint,FF,RM}=K;
  const MINT='#35D39A',mint=std(MINT,{emissive:'#1FAE78',emissiveIntensity:.75,roughness:.45}),mintG=std(MINT,{emissive:'#1FAE78',emissiveIntensity:.6,transparent:true,opacity:.75,depthWrite:false});
  const metal=std('#C9D3DB',{metalness:.95,roughness:.22}),red=phy('#D4553F',{roughness:.42,clearcoat:.35}),water=tint('#5FB4E3',.62),hol=wood('#C79A64'),hol2=wood('#9A6B3C');K.onTone(d=>{water.opacity=d?.72:.6});
  const V3=(x,y,z)=>new T.Vector3(x,y,z),txt=(x,c,z,t,X,Y,al)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,X,Y)};
  /* 떨림: 보통 1초에 7번, 천천히 보기는 1초에 1번 남짓(눈으로 볼 수 있게 느리게 나타낸 것) */
  const wob=(s,t,h)=>s.still||RM?1:Math.sin(t*.001*Math.PI*2*(s.slow?1.3:h||7));
  /* 움직임 줄이기: 움직이는 대신 떨리는 순간의 모습을 멈춘 그림으로 */
  const rp=(s,p,q)=>RM&&s.fx&&!s.still?q:p;
  /* 이름표를 공중에: 글꼴·화면 폭이 바뀌면 공용 틀이 자리를 되돌리므로 그릴 때마다 제자리에 */
  const lab=(p,t,x,y,z,w)=>{const o=tag(p,t,x,z,w,-.12);o.at3=[x,y,z];return o},put=(o,x,y,z)=>o.position.set(x==null?o.at3[0]:x,y==null?o.at3[1]:y,z==null?o.at3[2]:z);
  /* 떨림 선: 화면을 보는 둥근 호 n개. ang = 벌어진 쪽 */
  function arcs(p,n,r,dr,th,ang,ma,span){const g=G();for(let i=0;i<n;i++){const m=M(g,new T.TorusGeometry(r+i*dr,th,8,24,span||1.15),ma||mint,0,0,0,1);m.rotation.z=(ang||0)-(span||1.15)/2}p.add(g);g.beat=(on,s,t)=>{g.visible=!!on;if(on){const k=s.still||RM?1:1+.07*Math.sin(t*.02);g.scale.setScalar(k)}};return g}
  /* 줄: x 방향으로 놓인 가는 줄. set(활처럼 휜 정도, 세모로 당긴 높이) */
  function str(len,r,zs,ma,fl){const ge=new T.CylinderGeometry(r,r,len,8,36,true);ge.rotateZ(-Math.PI/2);ge.scale(1,1,zs||1);const P=ge.attributes.position,a=new Float32Array(P.count*3),b=new Float32Array(P.count*3),q=fl?2:1;for(let i=0;i<P.count;i++){const u=P.getX(i)/len;a[i*3+q]=Math.cos(Math.PI*u);b[i*3+q]=1-2*Math.abs(u)}
   ge.morphAttributes.position=[new T.BufferAttribute(a,3),new T.BufferAttribute(b,3)];ge.morphTargetsRelative=true;const m=new T.Mesh(ge,ma);m.castShadow=true;m.frustumCulled=false;m.updateMorphTargets();m.set=(c,d)=>{m.morphTargetInfluences[0]=c||0;m.morphTargetInfluences[1]=d||0};m.set(0,0);return m}
  /* 확대 렌즈: 고른 곳을 다른 카메라로 한 번 더 찍어 둥근 창에 보여 줌 */
  function lens(g){const rt=new T.WebGLRenderTarget(420,420,{type:T.HalfFloatType,samples:4}),lc=new T.PerspectiveCamera(16,1,.5,60),q=G(),d=new T.Mesh(new T.CircleGeometry(1,56),new T.MeshBasicMaterial({map:rt.texture})),ring=new T.Mesh(new T.TorusGeometry(1,.055,12,64),mint),tr=new T.Mesh(new T.TorusGeometry(1,.022,8,48),mint),ln=new T.Mesh(new T.CylinderGeometry(.022,.022,1,8),mint);
   ring.position.z=.01;q.add(d,ring);const all=[q,tr,ln];g.add(...all);let in_=false,sk=0;
   d.onBeforeRender=(r,s,c)=>{if(in_)return;in_=true;all.forEach(o=>o.visible=false);const r0=r.getRenderTarget(),au=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;r.setRenderTarget(rt);r.clear();r.render(s,lc);r.setRenderTarget(r0);r.shadowMap.autoUpdate=au;all.forEach(o=>o.visible=true);in_=false};
   /* o: 볼 곳 x y z r → 렌즈 자리 X Y Z R, 내려다보는 정도 pit */
   return o=>{all.forEach(x=>x.visible=!!o);if(!o)return;const c=Math.cos(o.pit),n=Math.sin(o.pit),D=o.r*1.02/Math.tan(8*Math.PI/180);lc.position.set(o.x,o.y+n*D,o.z+c*D);lc.lookAt(o.x,o.y,o.z);lc.updateProjectionMatrix();
    q.position.set(o.X,o.Y,o.Z);q.scale.setScalar(o.R);q.rotation.x=tr.rotation.x=-o.pit;tr.position.set(o.x,o.y,o.z);tr.scale.setScalar(o.r);
    const A=V3(o.x,o.y,o.z),B=V3(o.X,o.Y,o.Z),v=B.clone().sub(A).normalize();A.addScaledVector(v,o.r);B.addScaledVector(v,-o.R*1.04);const L=B.clone().sub(A);ln.scale.y=L.length();ln.position.copy(A).addScaledVector(L,.5);ln.quaternion.setFromUnitVectors(V3(0,1,0),v)}}

  /* ── 물체 ── */
  /* 맑은 상자(플라스틱 상자·수조) */
  const rodM=phy('#A9CBDD',{transparent:true,opacity:.75,roughness:.15,clearcoat:1}),wall=phy('#CFE6F2',{transparent:true,opacity:.2,roughness:.08,clearcoat:1,depthWrite:false,side:T.DoubleSide});
  function clear(w,h,d,ma){const g=G(),t=.05,q=ma||wall;M(g,box(w,t,d),q,0,t/2,0,1);[[w,h,t,0,d/2],[w,h,t,0,-d/2],[t,h,d,w/2,0],[t,h,d,-w/2,0]].forEach(a=>{M(g,box(a[0],a[1],a[2]),q,a[3],h/2,a[4],1).renderOrder=a[4]>0?7:2});
   [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>cane(g,[s[0]*w/2,0,s[1]*d/2],[s[0]*w/2,h,s[1]*d/2],.028,rodM));[-1,1].forEach(s=>{[h,.03].forEach(y=>{cane(g,[-w/2,y,s*d/2],[w/2,y,s*d/2],y>1?.045:.03,rodM);cane(g,[s*w/2,y,-d/2],[s*w/2,y,d/2],y>1?.045:.03,rodM)})});contact(g,0,.05,w*1.35,d*1.45,.65);return g}
  const plas=phy('#BFDCF0',{transparent:true,opacity:.42,roughness:.18,clearcoat:.8,depthWrite:false,side:T.DoubleSide}),bandM=phy('#D9542F',{roughness:.5,clearcoat:.2}),ghost=phy('#F08B62',{transparent:true,opacity:.26,roughness:.6,depthWrite:false});
  function boxBand(){const g=clear(3.2,1.3,1.9,plas),w=3.3,y=1.38,b=str(w,.045,2.3,bandM),h=[str(w,.045,2.3,ghost),str(w,.045,2.3,ghost)];[b,...h].forEach(o=>{o.position.set(0,y,.15);g.add(o)});h.forEach(o=>o.castShadow=false);
   [-1,1].forEach(s=>M(g,box(.07,1.42,.2),bandM,s*1.645,.69,.15));M(g,box(3.3,.03,.2),bandM,0,.012,.15);
   /* a: 떨리는 폭, u: 지금 자리(-1~1), tri: 당긴 높이 */
   return{g,y,set(a,u,tri){b.set(a*u,tri||0);h.forEach((o,i)=>{o.visible=a>.02;o.set(i?-a:a)})}}}
  /* 소리굽쇠: 원점은 두 가지가 만나는 곳, 위로 뻗음 */
  function forkObj(){const g=G(),r=.13,L=2.5,x=.4,gm=std('#DCE6EC',{transparent:true,opacity:.28,roughness:.5,depthWrite:false});const u=M(g,new T.TorusGeometry(x,r,16,32,Math.PI),metal,0,x,0);u.rotation.z=Math.PI;M(g,cyl(.1,.09,1.05,24),metal,0,-.52,0);M(g,sph(.15),metal,0,-1.05,0);M(g,cyl(.17,.12,.2,24),metal,0,-.06,0);
   const P=[-1,1].map(s=>{const mk=(ma,ns)=>{const p=G();p.position.set(s*x,x,0);M(p,cyl(r,r,L,24),ma,0,L/2,0,ns);M(p,sph(r,18),ma,0,L,0,ns);g.add(p);return p};return{s,p:mk(metal),h:[mk(gm,1),mk(gm,1)]}});
   return{g,top:x+L,x,set(a,u){P.forEach(q=>{q.p.rotation.z=-q.s*a*u;q.h.forEach((o,i)=>{o.visible=a>.006;o.rotation.z=(i?-1:1)*a})})}}}
  function mallet(){const g=G();M(g,cyl(.07,.085,2,20),wood('#C99A5E'),0,-1.15,0);const h=M(g,cyl(.27,.27,.8,32),red,0,0,0);h.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const c=M(g,cyl(.24,.27,.07,32),std('#2F3338',{roughness:.8}),s*.42,0,0);c.rotation.z=-s*Math.PI/2});return g}
  function tankObj(lv){const g=clear(3.4,1.9,2.1),w=M(g,box(3.3,lv,2),water,0,.05+lv/2,0,1);w.renderOrder=3;return{g,wy:.05+lv}}
  /* 글로켄슈필 */
  const GX=i=>-1.54+i*.44,GD=i=>2.2-i*.17;
  function glockObj(){const g=G(),fr=hol2;[-1,1].forEach(s=>{const m=M(g,box(3.75,.26,.2),fr,0,.17,s*.62);m.rotation.y=s*.075});[-1,1].forEach(s=>M(g,box(.2,.24,s<0?1.75:1.15),fr,s*1.83,.16,0));const B=GL.map((c,i)=>{const b=G();b.position.set(GX(i),.35,0);const m=M(b,rbox(.37,.09,GD(i),.05),phy(c,{roughness:.28,metalness:.25,clearcoat:.9}),0,0,0);[-1,1].forEach(s=>M(b,sph(.05,12),metal,0,.1,s*(GD(i)/2-.2)));g.add(b);return b});contact(g,0,.05,4.7,3,.7);return{g,B}}
  const stick=()=>{const g=G();M(g,sph(.16),phy('#2B2F36',{roughness:.35,clearcoat:.6}),0,0,0);cane(g,[.05,.05,.03],[1.35,.95,.95],.045,wood('#D8B37C'));return g};
  /* 소리 측정기: 바늘 눈금 + 숫자 창 + 멈춤 표시 */
  function meterObj(){const g=G(),b=G();g.add(b);b.rotation.x=-.16;b.position.y=.02;const e=(w,h,d,r,ma,x,y,z)=>M(b,new T.ExtrudeGeometry(rshape(w,h,r),{depth:d,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3}),ma,x,y,z);
   e(1.4,2.5,.3,.2,phy('#2F3D4E',{roughness:.45,clearcoat:.4}),0,1.32,-.15);e(1.12,.12,.02,.05,phy('#4F6276'),0,.22,.17);M(b,cyl(.13,.16,.22,24),dark,0,2.68,0);const fo=M(b,sph(.27),std('#3C424B',{roughness:1}),0,2.93,0);fo.scale.y=1.08;
   decal(b,1.2,.82,(x,w,h)=>{x.fillStyle='#F6F3E7';x.fillRect(0,0,w,h);x.strokeStyle='#4A5560';x.lineWidth=5;x.beginPath();x.arc(w/2,h*.92,h*.62,-Math.PI*.89,-Math.PI*.11);x.stroke();for(let k=0;k<=12;k++){const a=(-70+k*140/12)*Math.PI/180,b=k%2?.08:.15;x.lineWidth=k%2?3:6;x.beginPath();x.moveTo(w/2+Math.sin(a)*h*.62,h*.92-Math.cos(a)*h*.62);x.lineTo(w/2+Math.sin(a)*h*(.62+b),h*.92-Math.cos(a)*h*(.62+b));x.stroke()}},0,2.02,.2,{solid:1});
   const nd=G();nd.position.set(0,1.66,.235);b.add(nd);M(nd,box(.028,.6,.012),phy('#D8322A',{roughness:.4}),0,.3,0,1);const hb=M(b,cyl(.06,.06,.05,20),dark,0,1.66,.23,1);hb.rotation.x=Math.PI/2;
   const l=lcd(b,1.2,.56,0,1.18,.2),hd=decal(b,.72,.27,(x,w,h)=>{x.fillStyle='#F2C94C';x.fillRect(0,0,w,h);txt(x,'#2E2410',h*.68,'HOLD',w/2,h*.55)},0,.66,.2,{solid:1});contact(g,0,.05,2.1,1.3,.7);
   return{g,set(v,p){const a=(v==null?-70:Math.max(-70,Math.min(70,-70+(v-40)*140/90)))*Math.PI/180;nd.rotation.z=-(-70*Math.PI/180+(a+70*Math.PI/180)*(p==null?1:p))},num:(v,hot)=>l.set(v==null?'- - -':String(v),'',hot),hold:o=>hd.visible=!!o,face:[0,1.2]}}
  /* 소리 높이를 재는 앱 */
  function phoneObj(noapp){const g=G(),b=G();b.rotation.x=-.2;b.position.set(0,.06,0);g.add(b);M(b,new T.ExtrudeGeometry(rshape(1.3,2.5,.17),{depth:.08,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),phy('#1E2632',{roughness:.3,clearcoat:.9}),0,1.3,-.06);
   const D=(v,hot)=>(x,w,h)=>{x.fillStyle='#F7F9FC';x.fillRect(0,0,w,h);if(noapp){x.fillStyle='#DDE9F6';x.fillRect(0,0,w,h*.5);['#4A8FD8','#5BB98C','#EFA64A','#D9604B','#8E72CC','#4AB0B8'].forEach((c,i)=>{x.fillStyle=c;x.beginPath();x.roundRect(w*(.12+(i%3)*.28),h*(.58+Math.floor(i/3)*.17),w*.2,w*.2,w*.05);x.fill()});return}
    x.fillStyle='#1B4A86';x.fillRect(0,0,w,h*.13);txt(x,'#FFFFFF',h*.062,'소리 높이',w/2,h*.07);x.strokeStyle='#3D7CC9';x.lineWidth=h*.014;x.beginPath();for(let i=0;i<=80;i++){const X=w*.1+i/80*w*.8,Y=h*.31+Math.sin(i/80*Math.PI*2*(v==null?0:Math.max(2,v/130)))*h*.08;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();if(hot){x.fillStyle='#FFE66B';x.fillRect(w*.06,h*.46,w*.88,h*.26)}txt(x,'#16243C',h*(v==null?.13:.19),v==null?'- - -':String(v),w/2,h*.6);x.strokeStyle='#C3CEDB';x.lineWidth=4;x.strokeRect(w*.06,h*.46,w*.88,h*.26)};
   const d=decal(b,1.16,2.3,D(null),0,1.3,.062,{solid:1});let k='null0';cane(g,[0,.9,-.35],[0,.03,-.95],.05,dark);M(g,rbox(1,.08,.9,.1),dark,0,0,-.15);contact(g,0,-.1,1.9,1.7,.65);
   return{g,num(v,hot){const n=v+(hot?'h':'0');if(n!==k){k=n;d.redraw(D(v,hot))}}}}
  /* 자: 0이 악기 끝. 1 cm = CM */
  const CM=.34;function rulerObj(n){const g=G(),w=CM*n+.24;M(g,box(w,.05,.5),phy('#F5D374',{roughness:.3,clearcoat:.6}),w/2-.12,.03,0);decal(g,w,.48,(x,W,h)=>{const u=W/w;for(let i=0;i<=n*2;i++){const X=(.12+i*CM/2)*u,b=i%2===0;x.fillStyle='#4F3D10';x.fillRect(X-1.5,0,3,b?h*.36:h*.2);if(b)txt(x,'#3A2C08',h*.44,String(i/2),X,h*.7)}},w/2-.12,.06,0,{rx:-Math.PI/2});contact(g,w/2-.12,.03,w*1.1,.9,.45);return g}
  /* 칼림바: 건반 끝이 앞쪽. KLEN[0] 가장 긴 건반 */
  const KLEN=[1.75,1.56,1.38,1.2,1.04,.9,.76],KPOS=[6,4,2,0,1,3,5];
  function kalObj(){const g=G(),b=G();b.rotation.x=.16;b.position.y=.2;g.add(b);const s=new T.Shape();s.moveTo(-1.25,-1.25);s.quadraticCurveTo(0,-1.5,1.25,-1.25);s.quadraticCurveTo(1.5,0,1.12,1.3);s.quadraticCurveTo(0,1.55,-1.12,1.3);s.quadraticCurveTo(-1.5,0,-1.25,-1.25);
   M(b,K.ext(s,.42,.05),hol,0,0,0);const ho=M(b,new T.CircleGeometry(.24,40),std('#3A2512',{roughness:1}),0,.425,.92,1);ho.rotation.x=-Math.PI/2;const hr=M(b,tor(.25,.025),hol2,0,.425,.92,1);hr.rotation.x=Math.PI/2;
   M(b,box(2.25,.1,.12),hol2,0,.46,-.98);M(b,box(2.25,.12,.1),hol2,0,.47,-.45);const rod=M(b,cyl(.05,.05,2.3,18),metal,0,.6,-.72);rod.rotation.z=Math.PI/2;
   const mm=std('#D5DCE2',{metalness:.9,roughness:.25}),gold=phy('#F2B92E',{metalness:.45,roughness:.25,emissive:'#7A5200',emissiveIntensity:.25}),gm=std('#F6D67E',{transparent:true,opacity:.3,depthWrite:false});
   const Q=[];KPOS.forEach((ki,p)=>{const o=G(),L=KLEN[ki]+.62;o.position.set(-.9+p*.3,.55,-1.02);const mk=(ma,ns)=>{const c=G();const m=M(c,box(.19,.035,L),ma,0,0,L/2,ns);const t=M(c,cyl(.095,.095,.035,18),ma,0,0,L,ns);o.add(c);return c};const a=mk(mm),h=[mk(gm,1),mk(gm,1)];b.add(o);Q[ki]={o,a,h,L,x:-.9+p*.3}});contact(g,0,.05,3.6,3.5,.7);
   return{g,Q,set(key,a,u){Q.forEach((q,i)=>{const on=i===key;q.a.children.forEach(m=>m.material=on?gold:mm);q.a.rotation.x=on?-a*u:0;q.h.forEach((o,k)=>{o.visible=on&&a>.006;o.rotation.x=(k?-1:1)*a})})},tip(i){const q=Q[i],z=-1.02+q.L,c=Math.cos(.16),n=Math.sin(.16);return[q.x,.2+.55*c-z*n,.55*n+z*c]}}}
  /* 우쿨렐레: 눕혀 놓음. 줄은 왼쪽 끝(-3.05)에서 줄받침(1.3)까지 */
  const UB=1.3,UN=-3.05,UL=UN+.62,US=UB-(UB-UL)/1.5;
  function ukeObj(){const g=G(),s=new T.Shape();s.moveTo(-.62,0);s.bezierCurveTo(-.62,.95,.35,.95,.55,.72);s.bezierCurveTo(.85,.55,1.05,1.12,1.6,1.08);s.bezierCurveTo(2.45,1,2.45,-1,1.6,-1.08);s.bezierCurveTo(1.05,-1.12,.85,-.55,.55,-.72);s.bezierCurveTo(.35,-.95,-.62,-.95,-.62,0);
   M(g,K.ext(s,.6,.06),wood('#D9A55E'),0,0,0);const ho=M(g,new T.CircleGeometry(.36,44),std('#2E1D0E',{roughness:1}),.62,.606,0,1);ho.rotation.x=-Math.PI/2;const ri=M(g,tor(.38,.03),hol2,.62,.606,0,1);ri.rotation.x=Math.PI/2;
   M(g,box(3.55,.2,.56),hol2,-1.35,.58,0);M(g,box(3.5,.05,.58),std('#4A3220',{roughness:.6}),-1.3,.7,0);M(g,box(.8,.2,.78),hol2,-3.45,.55,0);[[-3.65,1],[-3.28,1],[-3.65,-1],[-3.28,-1]].forEach(a=>{const c=M(g,cyl(.06,.06,.3,14),metal,a[0],.55,a[1]*.5);c.rotation.x=Math.PI/2;M(g,sph(.09,14),phy('#F2EFE6'),a[0],.55,a[1]*.68)});
   for(let k=0;k<9;k++)M(g,box(.03,.03,.56),metal,-2.7+k*.36,.735,0,1);M(g,box(.08,.09,.56),phy('#F2EFE6'),UN,.76,0);M(g,box(.2,.12,.8),std('#3A2614'),UB+.05,.66,0);M(g,box(.05,.09,.62),phy('#F2EFE6'),UB,.75,0);
   const wh=phy('#F1F3F4',{roughness:.4}),gold=phy('#F5B921',{roughness:.3,emissive:'#8A5C00',emissiveIntensity:.35}),gm=phy('#F9DB86',{transparent:true,opacity:.35,depthWrite:false}),zs=[-.2,-.067,.067,.2];zs.forEach(z=>{const m=str(UB-UN,.014,1,wh,1);m.position.set((UB+UN)/2,.8,z);g.add(m)});
   const A=[US,UL].map(x0=>{const L=UB-x0,q=G(),b=str(L,.03,1,gold,1),h=[str(L,.03,1,gm,1),str(L,.03,1,gm,1)];h.forEach(o=>o.castShadow=false);q.add(b,...h);q.position.set((UB+x0)/2,.82,.067);g.add(q);return{q,b,h,x0}});
   const pr=arrow(g,[0,2.1,.067],[0,.98,.067],'#FFC93C',.075);contact(g,.9,.05,4,3.2,.7);contact(g,-2.2,.05,4,1.2,.5);
   return{g,pr,set(h,a,u){A.forEach((q,i)=>{q.q.visible=h===i+1;q.b.set(a*u);q.h.forEach((o,k)=>{o.visible=a>.01;o.set(k?-a:a)})});pr.visible=!!h;if(h)pr.position.x=A[h-1].x0},X:h=>A[h-1].x0}}

  /* ── 실험 1 ── */
  const MK={},base=g=>{const b=M(g,rbox(1.3,.42,1.1,.1),wood('#B98652'),0,0,0);contact(g,0,.05,2.1,1.8,.7);return b};
  MK.two=()=>{const g=G(),b=boxBand(),f=forkObj(),bs=G(),m=mallet();at(b.g,-2,0,0);g.add(b.g);at(bs,1.75,0,0);base(bs);f.g.scale.setScalar(.8);f.g.position.y=1.2;bs.add(f.g);g.add(bs);m.rotation.set(Math.PI/2,0,-.5);at(m,3.1,.28,-.4);g.add(m);contact(g,3.5,.5,2,2.6,.4);
   return{g,items:[{x:-2,y:.9,z:0,w:2.2,h:1.2,pit:.35,n:'고무줄을 건 플라스틱 상자',bx:[3.4,1.6,2,.8]},{x:1.75,y:2.2,z:0,w:1.7,h:2.2,pit:.1,n:'소리굽쇠',bx:[1.2,4,.8,2]}],fit:()=>({x:0,y:1.72,z:0,w:4.4,h:2.2,pit:.2}),pose(){b.set(0,0);f.set(0,0)}}};
  MK.band=()=>{const g=G(),b=boxBand(),lz=lens(g),A=[arcs(g,3,.35,.17,.03,Math.PI/2),arcs(g,3,.35,.17,.03,-Math.PI/2)];g.add(b.g);
   return{g,live:s=>!!s.fx,fit:s=>s.f||{x:s.lens||s.fx?.95:.0,y:1.15,z:0,w:s.lens||s.fx?4.2:3,h:1.75,pit:.26},
    pose(s,p,t){p=rp(s,p,.2);const on=s.fx==='pluck'&&p<1,a=on&&p>.1?.42*Math.exp(-3.1*(p-.1))*(1-sm(p,.82,1)):0;b.set(a,wob(s,t),on&&p<=.1?.5*ease(p*10):0);A.forEach((q,i)=>{q.beat(a>.12&&!s.lens||s.still&&a>.12,s,t);q.position.set(i?-1.1:-1.1,i?1.2:1.55,.45)});A[1].visible=false;
     lz(s.lens&&!s.still?{x:.1,y:1.4,z:.15,r:.6,X:3.15,Y:1.75,Z:.6,R:1.15,pit:.2}:null)}}};
  MK.fork=()=>{const g=G(),bs=G(),f=forkObj(),m=mallet(),lz=lens(g);base(bs);f.g.position.y=1.4;bs.add(f.g);g.add(bs,m);const L=arcs(g,3,.28,.17,.035,Math.PI),Rr=arcs(g,3,.28,.17,.035,0),ha=arrow(g,[1.75,3.35,0],[.68,3.35,0],'#FFC93C',.08),gr=[arrow(g,[-1.6,3.3,0],[-.6,3.3,0],'#FFC93C',.1),arrow(g,[1.6,3.3,0],[.6,3.3,0],'#FFC93C',.1)],tt=lab(g,'손을 살짝 대는 곳',1.75,2.82,.2,1.7),tg=lab(g,'손으로 꽉 잡은 곳',1.75,2.82,.2,1.7);
   return{g,live:s=>!!s.on,fit:s=>({x:s.still&&!s.on?-.1:.75,y:2.25,z:0,w:4.2,h:2.45,pit:.08}),
    pose(s,p,t){const e=s.on?s.still||RM?1:cl((t-s.r0-330)/90):0,q=s.on&&!s.still&&!RM?cl((t-s.r0)/5000):0,a=e*.062*(1-.55*q);f.set(a,wob(s,t));
     const h=s.fx==='forkon'?p:1,sw=h<.22?ease(h/.22):1-sm(h,.24,.5);m.visible=!s.touch||h<.55||!!s.mal;m.position.set(-1.95+(1.08*sw),3.25-.1*sw,.02);m.rotation.z=.75-.75*sw;if(s.on&&h>=.5||s.grab)m.visible=false;
     L.position.set(-.45,3.95,0);Rr.position.set(.45,3.95,0);L.beat(a>.01,s,t);Rr.beat(a>.01,s,t);const tc=s.touch&&(s.fx!=='forkon'||p>.35);ha.visible=!!tc;put(tt);tt.visible=!!tc&&!s.nt;gr.forEach((o,i)=>{o.visible=!!s.grab;o.position.x=(i?1:-1)*(1.6+(s.fx==='forkoff'?.6*(1-ease(p*2)):0))});put(tg);tg.visible=!!s.grab;
     lz(s.lens&&!s.still?{x:.42,y:4.1,z:0,r:.48,X:3.65,Y:3.6,Z:.4,R:1.05,pit:.08}:null)}}};
  MK.water=()=>{const g=G(),tk=tankObj(1.1),f=forkObj(),F=G(),lz=lens(g),wy=tk.wy;g.add(tk.g,F);f.g.rotation.z=Math.PI;F.add(f.g);f.g.scale.setScalar(.72);
   const wm=new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.8,depthWrite:false}),rg=[0,1,2,3].map(()=>{const m=M(g,new T.TorusGeometry(1,.022,8,56),wm.clone(),0,wy+.02,0,1);m.rotation.x=Math.PI/2;m.renderOrder=5;return m}),dm=tint('#9BD6F5',.9),D=[];for(let i=0;i<22;i++)D.push(M(g,sph(.05+rnd(i,2)*.045,12),dm,0,0,0,1));D.forEach(d=>d.renderOrder=6);
   const A=[arcs(g,3,.28,.16,.035,Math.PI),arcs(g,3,.28,.16,.035,0)];
   return{g,live:s=>!!s.on,fit:s=>({x:s.still&&!s.on?0:.85,y:2.25,z:0,w:4.2,h:2.5,pit:.24}),
    pose(s,p,t){p=rp(s,p,.5);const go=s.fx==='wateron'||s.fx==='wateroff',dn=go?sm(p,.02,.18)*(1-sm(p,.9,1)):0,on=s.on&&p>.14&&p<.92,a=s.on&&p<.92?.055*Math.exp(-1.1*p):0;F.position.y=wy+2.0+.6*(1-dn);f.set(a,wob(s,t));
     A.forEach((q,i)=>{q.position.set(i?.34:-.34,F.position.y-1.2,0);q.beat(a>.01,s,t)});const k=s.still||RM?.45:t*.001*(s.slow?.55:1.2);
     rg.forEach((m,i)=>{const u=(k+i/4)%1;m.visible=!!on;m.scale.set(.25+u*1.15,(.25+u*1.15)*.66,1);m.material.opacity=.85*(1-u)});
     D.forEach((m,i)=>{const u=(k*1.3+rnd(i,5))%1,an=rnd(i,7)*6.283,v=.45+rnd(i,9)*.65,x=(i%2?.29:-.29)+Math.cos(an)*v*u;m.visible=!!on;m.position.set(x,wy+.04+(1.05+rnd(i,3)*.7)*4*u*(1-u)*.72,Math.sin(an)*v*u*.8)});
     lz(s.lens&&!s.still?{x:.0,y:wy+.12,z:.2,r:.78,X:3.3,Y:2.15,Z:.6,R:1.2,pit:.3}:null)}}};

  /* ── 실험 2: 악기 · 자 · 측정기 ── */
  const EX=0;   /* 악기 오른쪽 끝(자의 0) */
  MK.m2=()=>{const g=G(),I={},gl=glockObj(),bb=boxBand(),st=stick(),mt=meterObj(),r6=rulerObj(6),r10=rulerObj(10),lz=lens(g);at(gl.g,-1.98,0,0);at(bb.g,-1.7,0,0);g.add(gl.g,bb.g,st,mt.g,r6,r10);[r6,r10].forEach(o=>o.position.set(EX,0,1.5));
   const mk=M(g,box(.05,.07,.66),mint,EX+5*CM,.05,1.5,1),t5=lab(g,'5 cm',EX+5*CM,.02,2.12,.75),nm=lab(g,'음판 약하게',0,0,0,1.9),A=[1,2,3].map(n=>arcs(g,n===2?3:n,.22,.2,n===1?.028:.045,Math.PI/2));
   const MX=EX+5*CM+.78;
   return{g,live:s=>!!s.row,items:[{x:MX,y:1.5,z:.2,w:1.1,h:1.45,pit:.12,n:'소리 측정기',bx:[1.6,3.2,1,1.5]}],noItems:s=>!s.mv&&!s.far,
    fit:s=>s.long?{x:.7,y:1,z:.3,w:4.9,h:1.95,pit:.42}:{x:-.55,y:1.22,z:.3,w:4,h:2.1,pit:.36},
    pose(s,p,t){if(s.row)p=rp(s,p,.3);const go=!!s.row,G0=s.inst==='glock',H=.19;gl.g.visible=G0;bb.g.visible=!G0;r6.visible=!s.long&&!s.far;r10.visible=!!s.long;const near=s.mv||s.far,q=s.long?s.mv?s.fx?ease(p*1.15):1:0:1;mt.g.position.set(s.far?MX+.1:s.long?EX+10*CM+1.35-(EX+10*CM+1.35-MX)*q:MX,0,.35);mk.visible=!!s.mv&&(!s.long||q>.9);put(t5);t5.visible=mk.visible&&!s.nt;
     const a0=go&&p>H?Math.exp(-2.8*(p-H))*(1-sm(p,.8,1)):0,u=wob(s,t);
     const bar=gl.B[3];bar.position.y=.35+(G0?a0*(s.big?.075:.022)*u:0);st.visible=G0&&!!s.stick;const up=s.big||!go?1.15:.5,hy=go?p<H?up*(1-Math.pow(p/H,2)):up*.75*ease((p-H)*2.4):.62;st.position.set(-1.98+GX(3),.6+hy,.35);
     const am=(s.big?.42:.14)*a0;bb.set(G0?0:am,u,!G0&&go&&p<H?(s.big?1:.38)*ease(p/H*1.3):0);A.forEach(x=>x.visible=false);const ar=A[s.big?1:0];if(a0>.18){ar.position.set(G0?-1.98+GX(3):-1.7,G0?.75:1.75,G0?-.5:.15);ar.beat(1,s,t)}
     const seen=s.val!=null&&(!go||p>H+.04);mt.num(seen?s.val:null,s.hl);mt.set(seen?s.val:null,go?sm(p,H+.02,H+.22):1);mt.hold(seen);
     nm.visible=!!s.nm&&!s.still;if(s.nm)setTag(nm,s.nm);put(nm,-1.85,.02,1.85);
     lz(s.lens&&!s.still?{x:MX,y:1.2,z:.6,r:.7,X:EX+.45,Y:2.35,Z:.0,R:.86,pit:.3}:null)}}};
  /* 조용히 하기: 빈 책상 다섯, 떠드는 소리 선이 사라짐 */
  function seat(c){const g=G(),leg=std('#7C8894',{metalness:.7,roughness:.4});M(g,box(1.25,.08,.8),wood('#D9B27C'),0,1.05,.3);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(a=>cane(g,[a[0]*.55,0,.3+a[1]*.33],[a[0]*.55,1.03,.3+a[1]*.33],.035,leg));const ch=phy(c,{roughness:.5});M(g,box(.8,.07,.7),ch,0,.65,-.55);M(g,box(.8,.5,.07),ch,0,1.35,-.9);[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(a=>cane(g,[a[0]*.34,0,-.55+a[1]*.3],[a[0]*.34,a[1]<0?1.3:.65,-.55+a[1]*.33],.03,leg));contact(g,0,-.1,2,2.3,.6);return g}
  MK.room=()=>{const g=G(),X=[[-3.2,.6],[-1.6,-1],[0,.6],[1.6,-1],[3.2,.6]],A=X.map((x,i)=>{const o=seat(['#7FA9D9','#E59A6F','#8CC37A','#C79AD8','#F0C75E'][i]);at(o,x[0],0,x[1]);g.add(o);const a=arcs(g,3,.2,.17,.04,Math.PI/2);a.position.set(x[0],1.75,x[1]-.4);return a}),q=lab(g,'쉿, 조용히',0,3.05,-1,2.2);
   return{g,live:s=>!s.on,fit:()=>({x:0,y:1.45,z:0,w:4.6,h:1.95,pit:.34}),pose(s,p,t){const o=s.on?s.fx?p:1:0;A.forEach((a,i)=>{const u=1-sm(o,.08+i*.1,.3+i*.1);a.visible=u>.03;a.scale.setScalar(Math.max(.01,u)*(1+(s.on||RM?0:.12*Math.sin(t*.009+i*2))))});put(q);q.visible=o>.72}}};
  MK.drum=()=>{const g=G(),B=G(),sh=M(B,cyl(1.5,1.5,1.15,64),phy('#C23A2E',{roughness:.35,clearcoat:.6}),0,.62,0),hd=M(B,cyl(1.46,1.46,.06,64),std('#F7F3E6',{roughness:.7}),0,1.2,0);[.06,1.18].forEach(y=>{const r=M(B,tor(1.52,.06),metal,0,y,0);r.rotation.x=Math.PI/2});for(let i=0;i<10;i++){const a=i/10*6.283;cane(B,[Math.cos(a)*1.55,.1,Math.sin(a)*1.55],[Math.cos(a)*1.55,1.15,Math.sin(a)*1.55],.03,metal)}contact(B,0,.1,4.4,4,.7);g.add(B);
   const bm=std('#FFFFFF',{roughness:.95}),P=[[-.65,.2],[-.2,-.35],[.3,.4],[.55,-.25],[-.15,.75]],Q=P.map(a=>M(g,sph(.14,20),bm,a[0],1.37,a[1])),st=G();M(st,sph(.13),wood('#D8B37C'),0,0,0);cane(st,[0,0,0],[1.9,1.15,.5],.05,wood('#D8B37C'));g.add(st);const A=[arcs(g,1,.3,.2,.035,Math.PI*.12),arcs(g,3,.3,.2,.05,Math.PI*.12)];
   return{g,live:s=>!!s.fx,fit:()=>({x:.35,y:1.5,z:0,w:3.6,h:2.1,pit:.3}),pose(s,p,t){p=rp(s,p,.42);const go=!!s.fx,H=.16,h=go?p<H?(s.big?1.3:.5)*(1-Math.pow(p/H,2)):(s.big?1.3:.5)*ease((p-H)*2.2):.75;st.position.set(.95,1.36+h,-.05);const a=go&&p>H?Math.exp(-3*(p-H)):0;hd.position.y=1.2+(s.big?.05:.016)*a*wob(s,t);A[0].visible=A[1].visible=false;const ar=A[s.big?1:0];ar.position.set(1.65,1.3,0);if(a>.25)ar.beat(1,s,t);
     Q.forEach((b,i)=>{let y=0;if(go&&p>H){const u=(p-H)/(1-H),mx=(s.big?1.75:.42)*(1-i%2*.14);/* 튀어 올랐다가 작아지며 세 번 */const T1=[.46,.3,.17],hh=[1,.42,.13];let c=u-i*.015;if(c>0)for(let k=0;k<3;k++){if(c<T1[k]){const w=c/T1[k];y=mx*hh[k]*4*w*(1-w);break}c-=T1[k]}}b.position.y=1.37+y})}}};

  /* ── 실험 3: 칼림바 · 우쿨렐레 · 소리 높이 앱 ── */
  MK.m3=()=>{const g=G(),kl=kalObj(),uk=ukeObj(),ph=phoneObj(),r6=rulerObj(6),r10=rulerObj(10),lz=lens(g),KX=-1.5,UX=-1.95;at(kl.g,0,0,0);at(uk.g,UX,0,0);g.add(kl.g,uk.g,ph.g,r6,r10);
   const mk=M(g,box(.05,.07,.66),mint,0,.05,1.5,1),t5=lab(g,'5 cm',0,.02,2.12,.75),nm=lab(g,'우쿨렐레 짧게 잡기',0,0,0,2.2),hd=lab(g,'누르는 곳',0,2.3,0,1.2),A=arcs(g,2,.22,.17,.032,Math.PI/2);
   return{g,live:s=>!!s.pl,items:[{x:0,y:.5,z:0,w:1.8,h:1.5,pit:.8,n:'칼림바',bx:[2.8,1,2.9,.5]}],noItems:s=>!s.solo,
    fit:s=>s.solo?{x:0,y:.35,z:.1,w:2.7,h:1.55,pit:.75}:s.long?{x:1.2,y:.95,z:.2,w:4.7,h:1.95,pit:.5}:s.inst==='uke'?{x:-.6,y:.88,z:.3,w:5,h:2.05,pit:.55}:{x:.55,y:.97,z:.2,w:3.6,h:2,pit:.5},
    pose(s,p,t){const uke=s.inst==='uke',X=uke?.62:0,E0=uke?.62:1.45,PX=E0+5*CM+.68;kl.g.position.x=uke?0:0;kl.g.visible=!uke;uk.g.visible=uke;const so=!!s.solo;ph.g.visible=!so;r6.visible=!so&&!s.long;r10.visible=!!s.long;[r6,r10].forEach(o=>o.position.set(E0,0,1.55));
     const q=s.long?s.mv?s.fx?ease(p*1.15):1:0:1,fx=E0+10*CM+1.2;ph.g.position.set(s.long?fx-(fx-PX)*q:PX,0,.35);mk.position.x=E0+5*CM;mk.visible=!so&&!!s.mv&&(!s.long||q>.9);put(t5,E0+5*CM);t5.visible=mk.visible&&!s.nt;
     const e=s.pl?s.still||RM?1:cl((t-s.r0)/60)*Math.exp(-(t-s.r0)/520):0,u=wob(s,t);A.visible=false;
     if(!uke){const k=s.key;kl.set(k,k==null?0:.1*e,u);if(k!=null&&e>.12){const c=kl.tip(k);A.position.set(c[0],c[1]+.12,c[2]);A.beat(1,s,t)}}else{uk.set(s.hold||0,.17*e,u);if(s.hold&&e>.12){A.position.set(UX+(UB+uk.X(s.hold))/2,1.05,.1);A.beat(1,s,t)}}
     hd.visible=uke&&!!s.hold;if(hd.visible)put(hd,UX+uk.X(s.hold),2.3,.07);hd.visible=hd.visible&&!s.nt;
     ph.num(s.val,s.hl);nm.visible=!!s.nm&&!s.still;if(s.nm)setTag(nm,s.nm);put(nm,uke?-2.2:-.1,.02,uke?1.45:1.95);
     lz(s.lens&&!s.still?{x:PX,y:1.18,z:.62,r:.62,X:E0+.5,Y:uke?2:2.15,Z:-.3,R:.85,pit:.4}:null)}}};
  function spkObj(w){const g=G();w=w||1.7;M(g,(()=>{const q=new T.ExtrudeGeometry(rshape(w,w*1.12,.24),{depth:w*.62,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3});return q})(),phy('#2E3A4A',{roughness:.5,clearcoat:.3}),0,w*.6,-w*.4);const z=w*.29;const c=M(g,lat([[0,.06],[w*.12,.05],[w*.3,.0],[w*.33,.05],[w*.36,.05]],48),std('#566371',{roughness:.7,side:T.DoubleSide}),0,w*.55,z);c.rotation.x=Math.PI/2;M(g,sph(w*.13),dark,0,w*.55,z+.02).scale.z=.5;const r=M(g,tor(w*.36,.045),metal,0,w*.55,z);const lt=M(g,sph(.045,12),std('#35D39A',{emissive:'#35D39A',emissiveIntensity:1.2}),w*.32,w*1.02,z,1);return{g,c,lt,y:w*.55,z}}
  /* 소리가 퍼지는 고리: 화면을 보는 둥근 고리 */
  function waves(p,n,th){const Q=[];for(let i=0;i<n;i++)Q.push(M(p,new T.TorusGeometry(1,th,8,72),std(MINT,{emissive:'#1FAE78',emissiveIntensity:.8,transparent:true,opacity:.8,depthWrite:false}),0,0,0,1));Q.forEach(m=>m.renderOrder=8);return Q}
  MK.spk2=()=>{const g=G(),S=[-2.1,2.1].map((x,i)=>{const s=spkObj(1.9);s.g.position.x=x;g.add(s.g);contact(g,x,0,3.1,2.3,.7);lab(g,i?'나 소리':'가 소리',x,.02,1.5,1.3);const c=G();c.position.set(x,s.y,s.z+.12);g.add(c);return{s,c,w:waves(c,i?3:7,i?.055:.022),n:lab(g,i?'261':'784',x,2.75,.2,1.35)}});
   return{g,live:s=>s.play>=0,fit:()=>({x:0,y:1.4,z:0,w:4.4,h:1.9,pit:.14}),pose(s,p,t){p=rp(s,p,.3);S.forEach((o,i)=>{const on=s.play===i&&(p<1||s.still),f=on?(1-sm(p,.75,1)):0;o.s.c.position.z=o.s.z+(on?(i?.05:.015)*wob(s,t,i?5:12)*f:0);o.w.forEach((m,k)=>{const n=o.w.length,u=((RM?.3:t*.001*(i?1.1:1.6))+k/n)%1,mx=i?2:1.25;m.visible=on;m.scale.setScalar(.65+u*(mx-.65));m.material.opacity=(i?.9:.75)*(1-u)*f});put(o.n);o.n.visible=!!(i?s.n1:s.n0)})}}};

  /* ── 실험 4: 공기를 빼는 장치 ── */
  const fluff=std('#FDFBF6',{roughness:1});
  function cotton(w){const g=G();for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*w,m=M(g,sph(.3+rnd(i,2)*.13,14),fluff,Math.cos(a)*r,.16+rnd(i,4)*.05,Math.sin(a)*r*.9);m.scale.y=.55}return g}
  const JR=1.5,JH=2.95;
  function dome(){const g=G(),b=lat([[JR,0],[JR,1.75],...[...Array(12)].map((x,i)=>{const a=(i+1)/12*1.42;return[JR*Math.cos(a)**.62,1.75+1.2*Math.sin(a)]})],72);M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=9;M(g,b,edge,0,0,0,1).renderOrder=10;const r=M(g,tor(JR+.03,.06),rim,0,.05,0,1);r.rotation.x=Math.PI/2;M(g,cyl(.32,.38,.2,32),dark,0,JH+.05,0);const bt=M(g,cyl(.2,.2,.2,32),red,0,JH+.24,0);return{g,bt}}
  function jarObj(){const g=G(),B=M(g,cyl(1.78,1.85,.28,64),phy('#56636F',{roughness:.45,clearcoat:.4}),0,.14,0);M(g,cyl(1.6,1.6,.03,64),std('#8A98A5',{roughness:.6}),0,.29,0);contact(g,0,.1,5,4.4,.7);
   const P=G();P.position.set(3.05,0,0);g.add(P);M(P,rbox(1,.14,.9,.12),dark,0,0,0);M(P,cyl(.33,.33,1.75,36),phy('#B9C5CF',{roughness:.3,metalness:.3,clearcoat:.6}),0,1,0);M(P,cyl(.37,.37,.14,36),dark,0,1.9,0);const h=G();P.add(h);M(h,cyl(.07,.07,1.3,18),metal,0,1.55,0);const hd=M(h,cyl(.13,.13,1.15,24),red,0,2.2,0);hd.rotation.z=Math.PI/2;contact(P,0,.05,1.9,1.7,.6);M(g,tube([[1.75,.17,0],[2.1,.2,.25],[2.4,.35,.25],[2.75,.4,0]],.075,30),std('#39434D',{roughness:.7}));return{g,h}}
  function gauge(){const g=G(),on=std(MINT,{emissive:'#1E9E6D',emissiveIntensity:.55,roughness:.4}),off=std('#E9EEF1',{transparent:true,opacity:.45,roughness:.6}),Q=[0,1,2,3,4].map(i=>{const h=.38*(i+1);return M(g,rbox(.3,h,.3,.05),off,(i-2)*.38,0,0)});contact(g,0,0,2.6,.9,.4);return{g,set:n=>Q.forEach((m,i)=>m.material=i<n?on:off)}}
  MK.jar=()=>{const g=G(),J=jarObj(),D=dome(),co=cotton(1.05),S=G(),sp=spkObj(1.05),gu=gauge(),wv=waves(g,3,.035);S.add(sp.g);g.add(J.g,D.g,co,S,gu.g);gu.g.position.set(4.95,0,.2);const tg=lab(g,'소리 막대',4.95,.02,.95,1.35),N=36,am=std('#7CC0F2',{emissive:'#3D8FD0',emissiveIntensity:.45,roughness:.4}),im=new T.InstancedMesh(sph(.05,10),am,N),mx=new T.Matrix4();im.frustumCulled=false;g.add(im);
   const pos=[];for(let i=0;i<N;i++){const a=i*2.39996,r=(.25+.75*Math.sqrt(rnd(i,3)))*1.28,y=.75+rnd(i,6)*2;pos.push([Math.cos(a)*r*(y>2.3?.7:1),y,Math.sin(a)*r*(y>2.3?.7:1)])}
   const up=arrow(g,[4,1.9,0],[4,2.9,0],'#FFC93C',.08),dn=arrow(g,[0,4.35,0],[0,3.5,0],'#FFC93C',.08);
   return{g,live:s=>!!s.on||s.fx==='pump',items:[{x:0,y:1.1,z:0,w:1.7,h:1.4,pit:.14,n:'장치 안의 스피커',bx:[3,3.1,3,1.6]}],noItems:s=>!s.lid||!!s.side,
    fit:s=>s.side?{x:-.7,y:1.65,z:0,w:5,h:2.2,pit:.26}:{x:s.bar?1.85:.8,y:1.8,z:0,w:s.bar?4.6:3.7,h:2.2,pit:.16},
    pose(s,p,t){const cf=s.fx==='cotton',lf=s.fx==='lid';co.visible=!!s.cot;co.position.set(0,.3+(cf?(1-ease(p*1.2))*2.4:0),0);S.visible=!!s.lid;S.position.set(0,.52+(lf?(1-ease(p*2))*2.6:0),0);sp.lt.visible=!!s.on;
     const m=s.lid?lf?sm(p,.4,.95):1:0;D.g.position.set(-3.75*(1-m),(m>0&&m<1?Math.sin(m*Math.PI)*2.6:0)+(m===1||m>.5?.28*Math.min(1,m*2-1):0),0);
     const pr=s.prs?1:s.fx==='refill'?sm(p,0,.12)*(1-sm(p,.85,1)):0;D.bt.position.y=JH+.24-.1*pr;dn.visible=pr>.3;dn.position.y=4.4-.2*pr;
     const pu=s.pul?.9:s.fx==='pump'?Math.sin(cl(p)*Math.PI):0;J.h.position.y=.95*pu;up.visible=s.fx==='pump'||!!s.pul;
     const air=s.fx==='pump'?s.a0+(s.air-s.a0)*sm(p,.1,.9):s.fx==='refill'?s.a0+(s.air-s.a0)*p:s.air,n=m===1?Math.round(N*air):0,dr=s.still||RM?0:t*.0006;im.count=n;for(let i=0;i<n;i++){const q=pos[i];mx.makeTranslation(q[0]+Math.sin(dr*1.7+i)*.06,q[1]+Math.cos(dr*1.3+i*2)*.06,q[2]);im.setMatrixAt(i,mx)}im.instanceMatrix.needsUpdate=true;
     /* 스피커는 1초 소리·1초 쉼. 고리가 퍼지는 크기·진하기 = 들리는 정도 */
     const L=loudOf(air),k=.35+L*.65;sp.c.position.z=sp.z;let any=0;wv.forEach((w,i)=>{const c=s.still||RM?.3+i*.28:((t-(s.r0||0))%2000)/1100-i*.22,on=!!s.on&&c>0&&c<1;any|=on;w.visible=on;w.position.set(0,.52+sp.y,.55);w.scale.setScalar(.45+c*1.75*k);w.material.opacity=(.15+.8*L)*(s.still?1-.2*i:1-c)});if(any)sp.c.position.z=sp.z+.03*L*wob(s,t);
     gu.g.visible=!!s.bar;gu.set(s.on?Math.max(1,Math.round(L*5)):0);put(tg);tg.visible=!!s.bar&&!s.nt}}};

  /* ── 실험 5: 캐스터네츠 · 책상 · 실 전화기 ── */
  function castObj(){const g=G(),sh=lat([[0,.3],[.3,.27],[.55,.14],[.66,.02],[.6,0],[.42,.03],[0,.05]],44),U=G(),D=G();[[U,'#D4553F',1],[D,'#3B78C4',-1]].forEach(([o,c,s])=>{o.position.set(-.62,0,0);const m=M(o,sh,phy(c,{roughness:.32,clearcoat:.8,side:T.DoubleSide}),.62,0,0);m.scale.y=s;g.add(o)});M(g,tor(.16,.028),std('#2B2F36'),-.78,0,0).rotation.y=.5;return{g,set(o){U.rotation.z=.08+.34*o;D.rotation.z=-.08-.34*o}}}
  /* 듣는 곳 표시 */
  function spotMark(big){const g=G(),r=big||.62;M(g,cyl(r,r+.06,.1,48),phy('#FFFFFF',{roughness:.5}),0,.05,0);const a=M(g,tor(r*.72,.05),mint,0,.11,0,1);a.rotation.x=Math.PI/2;const b=M(g,cyl(r*.3,r*.3,.03,32),mint,0,.11,0,1);contact(g,0,.02,r*3.2,r*2.8,.5);return g}
  const tapU=(s,t,i)=>s.still||RM?-1:(t-s.r0-200-i*550)/1000;   /* i번째로 부딪친 뒤 지난 초 */
  MK.cast=()=>{const g=G(),tk=tankObj(1.55),c=castObj(),st=G(),X=3.35;c.g.scale.setScalar(.85);at(tk.g,-1.1,0,0);g.add(tk.g,c.g,st);st.position.set(X,0,0);M(st,cyl(.45,.5,.1,40),dark,0,.05,0);cane(st,[0,.08,0],[0,1.6,0],.05,metal);const pl=M(st,cyl(.55,.55,.08,48),phy('#FFFFFF',{roughness:.5}),0,2.1,0);pl.rotation.x=Math.PI/2;const r1=M(st,tor(.4,.05),mint,0,2.1,.05,1),r2=M(st,cyl(.16,.16,.03,28),mint,0,2.1,.05,1);r2.rotation.x=Math.PI/2;contact(st,0,.05,1.7,1.5,.6);const tg=lab(g,'듣는 곳',X,.02,1.05,1.2),qt=lab(g,'몇 번?',X,3.15,.1,1.4);
   const wv=[0,1,2,3].map(()=>({a:arcs(g,3,.22,.16,.035,0),b:arcs(g,2,.3,.2,.045,Math.PI/2)})),bub=M(g,new T.TorusGeometry(1,.02,8,48),new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.7,depthWrite:false}),0,0,0,1);bub.rotation.x=Math.PI/2;bub.renderOrder=5;
   return{g,live:s=>s.taps>0,items:[{x:-1.1,y:1.4,z:0,w:2.3,h:1.7,pit:.2,n:'물이 든 수조',bx:[3.4,1.9,2.1,.95]}],noItems:s=>s.taps>0,fit:s=>s.f||({x:.75,y:1.75,z:0,w:4,h:2.15,pit:.17}),
    pose(s,p,t){const cy=s.inw?.85:2.75,cx=-1.1;let op=1,sp=0;for(let i=0;i<s.taps;i++){const u=tapU(s,t,i);if(u>-.14&&u<.16)op=Math.min(op,Math.abs(u)/.15);if(u>=0&&u<.5)sp=u}if((s.still||RM)&&s.taps)op=.15;c.g.position.set(cx,cy,0);c.set(op);
     wv.forEach((w,i)=>{const u=i<s.taps?tapU(s,t,i):-9,a=u>=0&&u<.34,b=!!s.heard&&((s.still||RM)&&i<s.taps||u>=.26&&u<.62);w.a.visible=a||!!((s.still||RM)&&i===0&&s.taps);const q=(s.still||RM)?.45:cl(u/.34);w.a.position.set(cx+.8+(X-cx-1.7)*q,cy+(2.1-cy)*q,.2);w.a.rotation.z=Math.atan2(2.1-cy,X-cx);w.a.scale.setScalar(s.inw?.8:1.05);w.b.visible=b;const n=s.taps;w.b.position.set(X+((s.still||RM)?(i-(n-1)/2)*.62:0),(s.still||RM)?2.85:2.75+cl((u-.26)*3)*.3,.15);w.b.scale.setScalar((s.still||RM)?.62:.8+cl((u-.26)*4)*.3)});
     bub.visible=!!s.inw&&sp>0;if(bub.visible){bub.position.set(cx,tk.wy+.02,0);const k=.3+sp*1.9;bub.scale.set(k,k*.6,1)}put(tg);tg.visible=!s.nt;put(qt);qt.visible=!!s.ask}}};
  const DT=2;   /* 책상 높이 */
  function deskObj(w){const g=G(),leg=std('#8894A0',{metalness:.75,roughness:.35});M(g,rbox(w,.14,2.1,.1),wood('#D9B27C'),0,DT-.14,0);M(g,box(w-.5,.42,1.6),std('#A9B3BC',{metalness:.4,roughness:.5}),0,DT-.42,-.1);[-1,1].forEach(s=>{[-1,1].forEach(z=>cane(g,[s*(w/2-.2),.05,z*.85],[s*(w/2-.2),DT-.14,z*.7],.06,leg));cane(g,[s*(w/2-.2),.08,-.95],[s*(w/2-.2),.08,.95],.06,leg)});contact(g,0,.05,w*1.3,3,.6);return g}
  function pencil(){const g=G();g.scale.setScalar(.8);M(g,cyl(.1,.1,1.9,6),phy('#F2BE3A',{roughness:.35,clearcoat:.6}),0,1.3,0);M(g,cyl(.1,.025,.3,18),std('#F0D3AE'),0,.2,0);M(g,cyl(.03,.004,.09,12),dark,0,.05,0);M(g,cyl(.105,.105,.16,18),metal,0,2.3,0);M(g,cyl(.1,.1,.18,18),phy('#E38B8B'),0,2.46,0);return g}
  MK.desk=()=>{const g=G(),A=deskObj(3.8),B=deskObj(3.8),pc=pencil(),mk=spotMark();at(A,-2.15,0,0);at(B,2.35,0,0);g.add(A,B,pc,mk);mk.position.set(-3.3,DT,.1);const te=lab(g,'귀를 대는 곳',-3.1,DT+.8,.1,2.4),nm=lab(g,'다른 책상(떨어져 있어요)',0,.85,1.25,2.9),W=[0,1,2].map(()=>[0,1,2].map(k=>{const m=M(g,new T.TorusGeometry(.2+k*.17,.03,8,36),mintG.clone(),0,0,0,1);m.rotation.x=Math.PI/2;return m})),P=[0,1,2,3].map(()=>arcs(g,2,.26,.19,.045,Math.PI/2));
   return{g,live:s=>s.taps>0,items:[{x:-3.3,y:DT+.2,z:.1,w:1.5,h:1.1,pit:.4,n:'귀를 대는 곳',bx:[1.5,.6,1.5,DT+.2]}],noItems:s=>s.taps>0,fit:()=>({x:.05,y:1.95,z:0,w:4.9,h:2,pit:.28}),
    pose(s,p,t){const px=s.same?-.95:2.2,S0=px,E=s.same?-3.3:.55;let h=.42;for(let i=0;i<s.taps;i++){const u=tapU(s,t,i);if(u>-.16&&u<.18)h=Math.min(h,Math.abs(u)*2.5)}if((s.still||RM)&&s.taps)h=0;pc.position.set(px,DT+.01+h,.1);pc.rotation.set(-.2,0,-.78);
     W.forEach((r,i)=>{const u=i<s.taps?tapU(s,t,i):-9,on=(s.still||RM)?i<s.taps:u>=0&&u<.42,q=(s.still||RM)?(i+.6)/(s.taps+.3):cl(u/.4);r.forEach((m,k)=>{m.visible=on;m.position.set(S0+(E-S0)*q,DT+.03,.1);m.material.opacity=(s.same?.95:.95*(1-q*.95))*(1-k*.2)})});
     P.forEach((a,i)=>{const u=i<s.taps?tapU(s,t,i):-9;a.visible=!!s.heard&&((s.still||RM)?i<s.taps:u>=.34&&u<.68)&&s.taps>0;a.position.set(-3.3+((s.still||RM)?(i-(s.taps-1)/2)*.7:0),DT+.3+((s.still||RM)?.05:cl((u-.34)*3)*.25),.1);a.scale.setScalar((s.still||RM)?.75:1)});
     const pop=s.taps>0&&!!s.heard;put(te);te.visible=!s.taps;setTag(te,s.prep&&!s.still?'눈 감고 반대쪽 귀 막기':'귀를 대는 곳');setTag(nm,s.same?'같은 책상':'다른 책상(떨어져 있어요)');put(nm,s.same?-2.15:.1);nm.visible=!s.nt}}};
  MK.mix5=()=>{const g=G(),tk=tankObj(1.55),c=castObj(),d=deskObj(3.4),pc=pencil();tk.g.scale.setScalar(.85);at(tk.g,-2.5,0,0,.85);c.g.position.set(-2.5,2.35,0);c.set(1);at(d,2.2,0,0);pc.position.set(2.9,DT+.1,.1);pc.rotation.set(-.2,0,-.78);g.add(tk.g,c.g,d,pc);
   return{g,items:[{x:-2.5,y:1.4,z:0,w:2.1,h:1.6,pit:.2,n:'물이 든 수조와 캐스터네츠',bx:[3,2.8,2,1.4]},{x:2.3,y:2.3,z:0,w:2.2,h:1.6,pit:.3,n:'책상과 연필',bx:[3.4,3.4,2,1.8]}],fit:()=>({x:0,y:1.95,z:0,w:4.8,h:2.15,pit:.22})}};
  function cupObj(c){const g=G();const q=M(g,lat([[0,0],[.5,0],[.72,1.25],[.76,1.28],[.7,1.28],[.46,.05],[0,.05]],48),std(c,{roughness:.75,side:T.DoubleSide}),0,0,0);return g}
  MK.cup=()=>{const g=G(),y=1.75,A=cupObj('#EBC446'),B=cupObj('#79BD58'),X=2.7;A.rotation.z=Math.PI/2;A.position.set(-X,y,0);B.rotation.z=-Math.PI/2;B.position.set(X,y,0);g.add(A,B);[-1,1].forEach(s=>{const b=G();b.position.x=s*(X+.65);M(b,rbox(1,.12,1,.1),dark,0,0,0);cane(b,[0,.1,0],[0,y-.72,0],.07,metal);const c=M(b,new T.TorusGeometry(.72,.07,10,30,Math.PI),dark,0,y,0);c.rotation.set(0,Math.PI/2,Math.PI);contact(b,0,.05,1.9,1.7,.6);g.add(b)});
   const sm0=std('#8A6237',{roughness:.9}),l=str(X*2,.03,1,sm0);l.position.y=y;g.add(l);const bd=[0,1,2,3].map(()=>M(g,new T.TorusGeometry(.2,.035,8,32),mintG,0,y,0,1));bd.forEach(m=>m.rotation.y=Math.PI/2-.5);const tk=lab(g,'말하는 쪽',-X-.65,.02,1.05,1.25),te=lab(g,'듣는 곳',X+.65,.02,1.05,1.2),pp=arcs(g,3,.3,.2,.045,0);pp.position.set(X+1.45,y,.1);
   return{g,live:s=>!!s.play,fit:()=>({x:.1,y:1.4,z:0,w:4.9,h:1.75,pit:.2}),pose(s,p,t){p=rp(s,p,.45);const a=s.play&&s.taut?.07*(1-sm(p,.7,1)):0;l.set(s.taut?a*wob(s,t):-1.05*(s.fx?ease(p*3):1),0);bd.forEach((m,i)=>{const u=((s.still||RM?.4:t*.0011)+i/4)%1;m.visible=!!s.play&&!!s.taut&&p<.92;m.position.set(-X+.2+u*(2*X-.4),y,0)});pp.beat(!!s.play&&!!s.taut&&p>.22&&p<.95,s,t);put(tk);put(te)}}};

  /* ── 준비물 ── */
  const flatOn=(g,o,s,x,y,z)=>{o.scale.setScalar(s);o.position.set(x||0,y||0,z||0);g.add(o);return o};
  const ITEM={box(g){flatOn(g,clear(3.2,1.3,1.9,plas),.6)},band(g){[[0,0,.62,0],[.25,.45,.4,.6]].forEach((a,i)=>{const m=M(g,tor(a[2],.045),bandM,a[0]-.1,.05+i*.03,a[1]-.15);m.rotation.set(Math.PI/2,0,a[3]);m.scale.set(1.25,.8,1.4)});contact(g,0,0,2.1,1.6,.4)},
   tank(g){flatOn(g,tankObj(1.2).g,.58)},fork(g){const f=forkObj();f.set(0,0);f.g.rotation.set(-Math.PI/2,0,.5);flatOn(g,f.g,.58,.45,.1,.55);contact(g,0,0,1.8,2,.4)},mallet(g){const m=mallet();m.rotation.set(Math.PI/2,0,.45);flatOn(g,m,.8,-.4,.24,-.55);contact(g,0,0,1.8,2.1,.45)},
   glock(g){flatOn(g,glockObj().g,.56)},stick(g){const s=G();M(s,sph(.17),phy('#2B2F36',{roughness:.35,clearcoat:.6}),-.8,.17,.3);cane(s,[-.8,.17,.3],[.9,.06,-.45],.05,wood('#D8B37C'));g.add(s);contact(g,0,0,2.1,1.4,.4)},
   meter(g){const m=meterObj();m.num(null);m.hold(0);m.set(null);flatOn(g,m.g,.56)},ruler(g){const r=rulerObj(10);r.rotation.y=.35;flatOn(g,r,.58,-.95,.0,.35)},kalimba(g){flatOn(g,kalObj().g,.66)},uke(g){const u=ukeObj();u.set(0,0,0);u.g.rotation.y=.45;flatOn(g,u.g,.4,.25,0,.15)},
   phone(g){flatOn(g,phoneObj().g,.6)},phone2(g){flatOn(g,phoneObj(1).g,.6)},jar(g){const j=jarObj(),d=dome();d.g.position.y=.28;j.g.add(d.g);flatOn(g,j.g,.4,-.35,0,0)},cotton(g){flatOn(g,cotton(1.05),.8,0,.03);contact(g,0,0,2.2,2,.5)},speaker(g){flatOn(g,spkObj(1.05).g,1);contact(g,0,0,1.8,1.5,.6)},
   cast(g){const c=castObj();c.set(.9);c.g.rotation.x=.25;flatOn(g,c.g,1.15,0,.48,0);contact(g,0,0,2,1.7,.5)},pencil(g){const p=pencil();p.rotation.set(0,.4,-Math.PI/2);flatOn(g,p,.8,-.95,.1,.35);contact(g,0,0,2.2,1,.45)},desk(g){[-1,1].forEach(s=>{const d=deskObj(2.6);flatOn(g,d,.36,s*.52,0,s*.1)})}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
