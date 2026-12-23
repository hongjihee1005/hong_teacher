/* ───────── 입체 실험대: 빛의 성질 ─────────
   값·차례는 data.js, 빛이 지나가는 길은 draw.js의 계산(spotX·wallY·mirrorPath·lensRay·inc6·ref6·toBottom)을 그대로 불러 씀. 여기서는 자리만 입체로 옮김(그림 100칸 = 1).
   공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md). 손으로 하는 일은 화살표와 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const half=(x,y,z,a,b,pit)=>{const w=Math.max(a/.4,b*4.4);return{x:x+.575*w,y,z,w,h:.1,pit}};   /* 결론: 오른쪽은 내 기록 판, 그림은 왼쪽에 */
 const oldOf=(key,v)=>TIMES[key].map(x=>x[0]).filter(k=>k!==v&&R().seen[k]);
 const OLDH='점선: 앞에서 햇빛이 닿았던 자리';
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),st=r.st||{},cc=s.k==='concl'&&!narrow(),pr=s.k==='pred';
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:'gear'+no,on:has('gear')?1:0,fx:f};
  if(id==='dark')return{k:'room',on:has('dark')?1:0,fx:f};
  if(no===1){const ob=st.obj==null?0:st.obj,o={k:'box',ob,fl:1,on:0,vw:'none',fx:''};
   if(id==='put')return Object.assign(o,{fl:0,vw:'',put:has('put')?1:0,fx:f});
   if(id==='cover')return Object.assign(o,{fl:has('cover')?1:0,side:1,vw:'',fx:f});
   if(pr)return Object.assign(o,{pk:1});
   if(id==='dark0')return Object.assign(o,{pk:1,vw:sn('look0')?'dark':'none',fx:f});
   if(id==='lit'){const c=st.lt||0;return Object.assign(o,{pk:1,on:c>=1||f==='lon'?1:0,vw:c>=2||f==='look1'?'lit':'none',fx:f})}
   return Object.assign(o,{on:1,vw:'lit',f:cc?half(.3,1.95,0,3.95,1.9,.2):null})}
  if(no===2){const o={k:'sun',ray:1,top:1,low:null,old:[],st:0,fx:''};
   if(id==='hold')return Object.assign(o,{ray:has('hold')?1:0,top:has('hold')?1:0,q:has('hold')?0:1,fx:f});
   if(pr)return Object.assign(o,{q:2});
   if(id==='low'){const k=tView('e2h'),L=oldOf('e2h',k);if(L.length)o.head=OLDH;return Object.assign(o,{low:k,old:L,fx:f})}
   if(id==='stand')return Object.assign(o,{st:sn('vt')?1:0,lay:1,fx:f});
   return Object.assign(o,{st:1,f:cc?half(.1,2.0,0,3.9,2.0,.16):null})}
  if(no===3){const o={k:'wall',on:0,a:0,mist:0,sp:0,fx:''};
   if(pr)return Object.assign(o,{q:1});
   if(id==='on')return Object.assign(o,{on:sn('lzon')?1:0,fx:f});
   if(id==='spray'){const k=tView('e3s');return Object.assign(o,{on:1,sp:1,a:k?MODEL.lasDeg[k]:0,mist:k?1:0,v:k,fx:f})}
   return Object.assign(o,{on:1,sp:1,mist:1,f:cc?half(.55,1.75,0,3.6,1.8,.2):null})}
  if(no===4){const o={k:'mir',v:null,old:[],mk:1,fx:''};
   if(id==='setm')return Object.assign(o,{set:has('setm')?1:0,mk:0,las:0,dk:0,fx:f});
   if(pr)return Object.assign(o,{q:1,dk:1});
   if(id==='aim'){const k=tView('e4a');return Object.assign(o,{dk:1,v:k,old:oldOf('e4a',k),fx:f})}
   if(id==='more'){const q=UI.mq;return{k:'mir',more:1,la:q.la||0,mi:q.mi||0,got:(q.got||[]).slice(),dk:1,fx:''}}
   return Object.assign(o,{dk:1,all:1,mk:cc?0:1,lt:cc?.78:null,f:cc?half(-.05,.3,.1,4.3,2.5,1.0):null})}
  if(no===5){const o={k:'lens',t:'cv',v:null,old:[],las:1,fx:''};
   if(id==='setl')return Object.assign(o,{set:has('setl')?1:0,las:0,fx:f});
   if(pr)return Object.assign(o,{q:1});
   if(id==='cvx'){const k=tView('e5v');return Object.assign(o,{v:k,old:oldOf('e5v',k),fx:f})}
   if(id==='ccv'){const k=tView('e5c'),w=st.swap||f==='swap';return Object.assign(o,{t:w?'cc':'cv',v:w&&f!=='swap'?k:null,old:w&&f!=='swap'?oldOf('e5c',k):[],fx:f})}
   return cc?{k:'lens2',f:half(0,1.1,0,2.9,2.0,1.0)}:{k:'lens2'}}
  const o={k:'tank',milk:1,dk:1,i:null,on:0,fx:''};
  if(id==='milk')return Object.assign(o,{milk:has('milk')?1:0,dk:0,ing:has('milk')&&f!=='milk'?0:1,fx:f});
  if(pr)return Object.assign(o,{i:MODEL.tilt.i2,q:1});
  if(id==='slant'){const k=tView('e6s'),gh=k&&UI.mq.ghost?1:0;if(gh)o.head='흰 점선: 처음 방향';return Object.assign(o,{i:MODEL.tilt[k||'i1'],on:k?1:0,gh,fx:f})}
  if(id==='vert')return Object.assign(o,{i:0,on:sn('vt1')?1:0,fx:f});
  return Object.assign(o,{i:MODEL.tilt.i2,on:1,f:cc?half(-.1,2.2,0,3.4,2.25,.14):null})}

 const home=no=>Object.assign({ar:2.7},[null,{k:'box',ob:0,fl:1,vw:'',pk:1,yaw:-.12,f:{x:-1.2,y:1.85,z:0,w:3,h:2.3,pit:.26}},{k:'sun',ray:1,top:1,low:null,old:[],f:{x:0,y:2.85,z:0,w:4.4,h:2.25,pit:.24}},{k:'wall',on:0,a:0,mist:0,sp:1,f:{x:.2,y:1.75,z:0,w:4.4,h:2.0,pit:.18}},{k:'mir',mk:0,las:1,v:null,old:[],dk:0,f:{x:0,y:.55,z:.1,w:4.4,h:2.45,pit:.85}},{k:'lens',t:'cv',v:null,old:[],las:1,f:{x:-.6,y:1.6,z:0,w:4.8,h:2.2,pit:.75}},{k:'tank',milk:1,dk:0,i:MODEL.tilt.i1,on:0,f:{x:.1,y:2.4,z:0,w:3.6,h:2.75,pit:.18}}][no]);
 const I=(o,f)=>Object.assign({ar:1.25,f},o),FM={x:0,y:.35,z:.1,w:4.5,h:2.6,pit:.9},FL={x:-.2,y:1.9,z:0,w:4.9,h:2.4,pit:.95},FT={x:0,y:2.2,z:0,w:3.4,h:2.6,pit:.16},FR={x:0,y:2.2,z:0,w:3.5,h:2.5,pit:.1};
 const INTRO={
  '1put':()=>I({k:'box',ob:0,vw:'',put:1,fx:'put',p:.32},{x:-1.2,y:2.05,z:0,w:2.6,h:2.3,pit:.34}),'1cover':()=>I({k:'box',ob:0,fl:1,vw:''},{x:-1.2,y:1.95,z:0,w:2.6,h:2.2,pit:.34}),'1look0':()=>I({k:'box',ob:0,fl:1,vw:'',pk:1},{x:-1.6,y:1.95,z:0,w:2.8,h:2.3,pit:.26}),'1look1':()=>I({k:'box',ob:0,fl:1,on:1,vw:'',pk:1},{x:-1.3,y:1.95,z:0,w:2.8,h:2.3,pit:.26}),
  '2gear':()=>I({k:'gear2',on:1},{x:0,y:.35,z:0,w:1.5,h:1.1,pit:.42}),'2hold':()=>I({k:'sun',ray:1,top:1,low:null,old:[]},{x:0,y:2.7,z:0,w:4.4,h:3,pit:.24}),'2low':()=>I({k:'sun',ray:1,top:1,low:'y2',old:[],dry:1},{x:0,y:2.4,z:0,w:4.4,h:3,pit:.24}),'2stand':()=>I({k:'sun',ray:1,top:1,low:null,old:[],st:1,dry:1},{x:0,y:2.4,z:0,w:4.4,h:3,pit:.18}),
  '3gear':()=>I({k:'gear3',on:1},{x:0,y:.2,z:.1,w:3.0,h:1.9,pit:.72}),'3dark':()=>I({k:'room',on:1},FR),'3on':()=>I({k:'wall',on:0,a:0,mist:0,sp:0,ar1:1},{x:.4,y:1.6,z:0,w:4.4,h:2.6,pit:.18}),'3spray':()=>I({k:'wall',on:0,a:0,mist:1,sp:1},{x:.4,y:1.6,z:0,w:4.4,h:2.6,pit:.18}),
  '4setm':()=>I({k:'mir',mk:0,las:0,v:null,old:[],dk:0},FM),'4dark':()=>I({k:'room',on:1},FR),'4aim':()=>I({k:'mir',mk:0,v:'a1',cut:1,old:[],dk:1},FM),'4again':()=>I({k:'mir',mk:1,v:null,at:'a2',old:[],dk:1},FM),
  '5setl':()=>I({k:'lens',t:'cv',v:null,old:[],las:0},FL),'5aim':()=>I({k:'lens',t:'cv',v:'x',h:-130,cut:1,old:[],las:1},FL),'5move':()=>I({k:'lens',t:'cv',v:null,old:[],las:1,mv:1},FL),'5swap':()=>I({k:'lens',t:'cc',v:null,old:[],las:0,sw:1},FL),
  '6milk':()=>I({k:'tank',milk:1,dk:0,i:null,on:0,ing:1,fx:'milk',p:.42},FT),'6dark':()=>I({k:'room',on:1},FR),'6slant':()=>I({k:'tank',milk:1,dk:1,i:MODEL.tilt.i1,on:1,cut:1},FT),'6vert':()=>I({k:'tank',milk:1,dk:1,i:0,on:1,cut:1},FT)};
 function sheet(no,cap){const ob=R().st.obj||0;
  if(no===1)return{k:'view',ob,vw:/켜기/.test(cap)?'dark':'lit',ar:1.5};
  if(no===2)return/자리/.test(cap)?{k:'sun',ray:1,top:1,low:null,old:['y1','y2','y3'],ar:1.7,f:{x:.1,y:2.1,z:0,w:3.9,h:2.0,pit:.24}}:{k:'sun',ray:1,top:1,low:null,old:[],st:1,ar:1.7,f:{x:.1,y:2.1,z:0,w:3.9,h:2.0,pit:.14}};
  if(no===3)return{k:'wall',on:1,a:0,mist:1,sp:1,f:{x:.3,y:1.7,z:0,w:4.3,h:1.85,pit:.18}};
  if(no===4)return{k:'mir',all:1,mk:0,old:[],v:null,dk:1,f:{x:0,y:.3,z:.05,w:4.6,h:1.95,pit:1.0}};
  if(no===5)return{k:'lens',t:/오목/.test(cap)?'cc':'cv',v:null,old:[],all:1,las:0,nax:1,ar:1.8,f:{x:.1,y:2.05,z:0,w:4.8,h:2.1,pit:1.1}};
  return{k:'tank',milk:1,dk:1,i:/수직/.test(cap)?0:MODEL.tilt.i2,on:1,ar:1.5,f:{x:.1,y:2.25,z:0,w:3.3,h:2.4,pit:.14}}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,canvas,tex,decal,arrow,wood,cl,ease,sm,rnd,steel,dark,glass,glassIn,rim,edge,tint,FF,beaker}=K;
  const PI=Math.PI,V3=(x,y,z)=>new T.Vector3(x,y||0,z||0),D2=PI/180,MK={},ITEM={},bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c,toneMapped:false},o||{}));
  const txt=(x,c,z,t,X,Y)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const q3=(p,x,y,z,s,rx)=>{const m=decal(p,s,s,(c,w,h)=>{c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=w*.05;c.strokeStyle='#1F8060';c.stroke();txt(c,'#1A5F48',w*.68,'?',w/2,h*.54)},x,y,z,{rx:rx||0});m.renderOrder=70;m.material=bas('#FFFFFF',{map:m.material.map,transparent:true,depthTest:false});return m};
  /* 교실 어둡게: 물체를 모두 그린 뒤 화면 전체에 어두운 막을 한 겹(빛은 그 위에 그려서 또렷함) */
  const veil=p=>{const u={o:{value:0}},m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:u,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float o;void main(){gl_FragColor=vec4(.02,.035,.075,o);}'}));m.frustumCulled=false;m.renderOrder=50;p.add(m);let lit=0;K.onTone(d=>{lit=d?0:1});return v=>{u.o.value=lit?v*1.36:v*1.1;m.visible=v>.005}};
  /* ── 빛줄기: 가는 심 + 둘레의 붉은 기운. set([{P:점들,q:나아간 정도,op,thin}]) ── */
  const RED='#FF2F22',U1=cyl(1,1,1,10),UP=V3(0,1,0);
  const glowM=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{o:{value:1}},vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float o;varying vec3 n;varying vec3 v;void main(){float f=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(1.,.16,.1,pow(f,2.2)*.42*o);}'});
  function beams(p,n,mod){const L=[];for(let i=0;i<n;i++){const c=M(p,U1,bas(RED,{transparent:true}),0,0,0,1),g=M(p,U1,glowM(),0,0,0,1);c.renderOrder=61;g.renderOrder=60;if(mod){mod(c);mod(g)}L.push([c,g])}
   const dir=V3(0);return A=>{let k=0;A.forEach(b=>{let tot=0;for(let i=1;i<b.P.length;i++)tot+=b.P[i].distanceTo(b.P[i-1]);let left=tot*(b.q==null?1:b.q);for(let i=1;i<b.P.length&&k<n;i++){const a=b.P[i-1],l=b.P[i].distanceTo(a),u=Math.min(l,left);left-=u;if(u<.004)break;dir.copy(b.P[i]).sub(a).normalize();L[k].forEach((m,j)=>{const w=j?(b.thin?.045:.1):(b.thin?.014:.024);m.visible=true;m.position.copy(a).addScaledVector(dir,u/2);m.quaternion.setFromUnitVectors(UP,dir);m.scale.set(w,u,w);if(j)m.material.uniforms.o.value=b.op==null?1:b.op;else m.material.opacity=b.op==null?1:b.op});k++}});for(;k<n;k++)L[k][0].visible=L[k][1].visible=false}}
  const glowT=tex(canvas(128,128,x=>{const g=x.createRadialGradient(64,64,3,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.16,'rgba(255,255,255,.75)');g.addColorStop(.45,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}));
  const glow=(p,c,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,depthWrite:false,toneMapped:false}));m.scale.setScalar(s);m.renderOrder=62;p.add(m);return m};
  /* ── 레이저 지시기: 끝이 원점, +x쪽으로 빛이 나감 ── */
  const lsB=phy('#3E444E',{metalness:.55,roughness:.32,clearcoat:.5}),lsN=phy('#AEB7BF',{metalness:.9,roughness:.25}),btOff=phy('#A3ABB3',{roughness:.4}),btOn=phy('#FF4A3A',{emissive:'#FF2A1C',emissiveIntensity:1.2,roughness:.35});
  function laser(fan,mod){const g=G(),A=(ge,ma,x,y,z)=>{const m=M(g,ge,mod?mod(ma):ma,x,y,z,mod?1:0);return m},rz=(m)=>{m.rotation.z=PI/2;return m};
   rz(A(cyl(.115,.115,1.12,28),lsB,-.74,0,0));rz(A(cyl(.125,.125,.05,28),lsN,-.2,0,0));rz(A(cyl(.085,.115,.16,28),lsN,-.09,0,0));rz(A(cyl(.05,.05,.02,20),mod?lsB:dark,-.004,0,0));rz(A(cyl(.1,.115,.08,28),lsN,-1.33,0,0));
   const b=A(rbox(.2,.06,.1,.04),btOff,-.66,.095,0);const cp=A(box(.62,.018,.03),lsN,-1.0,.13,0),cp2=A(box(.05,.05,.03),lsN,-1.29,.115,0);
   if(fan&&!mod){const m=decal(g,.3,.16,(x,w,h)=>{x.strokeStyle='#E8EEF2';x.lineWidth=w*.05;x.lineCap='round';[-1,0,1].forEach(k=>{x.beginPath();x.moveTo(w*.15,h/2);x.lineTo(w*.85,h/2+k*h*.36);x.stroke()})},-.4,.117,.0,{rx:-PI/2})}
   const h=mod?null:glow(g,RED,.34);if(h)h.position.x=.02;return{g,on(v){b.material=v?(mod?mod(btOn):btOn):(mod?mod(btOff):btOff);if(h)h.visible=!!v}}}
  /* 레이저 지시기를 물린 받침대: 막대는 뒤에 */
  const baseM=phy('#3A444E',{roughness:.4,clearcoat:.5});
  function clamp(p,z){const g=G();p.add(g);const bs=M(g,rbox(1.0,.1,.72,.1),baseM,0,0,z),rd=M(g,cyl(.035,.035,1,16),steel,0,.5,z),arm=M(g,cyl(.028,.028,1,12),steel,0,0,z/2),nut=M(g,box(.13,.17,.15),baseM,0,0,z),jaw=M(g,box(.13,.15,.1),baseM,0,0,-.13);arm.rotation.x=PI/2;contact(g,.05,z+.05,1.7,1.4,.5);
   return(x,y,h)=>{g.visible=y>-5;g.position.x=x;rd.scale.y=h;rd.position.y=h/2;arm.scale.y=Math.abs(z)-.1;arm.position.set(0,y,z/2);nut.position.y=y;jaw.position.y=y}}
  /* 분무기: 물이 나오는 곳은 왼쪽 위 */
  function sprayer(){const g=G(),bl=phy('#2F68B0',{roughness:.35,clearcoat:.6}),lp=[[0,.02],[.42,.02],[.47,.08],[.47,1.0],[.4,1.2],[.2,1.38],[.17,1.5]];M(g,lat([[0,.05],[.41,.05],[.44,.1],[.44,.86],[0,.86]],40),tint('#8CCDEB',.5),0,0,0,1).renderOrder=3;const b=lat(lp,48);M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=6;M(g,b,edge,0,0,0,1).renderOrder=5;M(g,cyl(.21,.21,.2,28),bl,0,1.53,0);for(let i=0;i<20;i++){const a=i/20*6.283;M(g,box(.02,.17,.02),bl,Math.cos(a)*.212,1.53,Math.sin(a)*.212,1).rotation.y=-a}
   const hs=new T.Shape();hs.moveTo(-.5,.0);hs.lineTo(.18,-.06);hs.quadraticCurveTo(.42,-.1,.44,.08);hs.quadraticCurveTo(.44,.26,.2,.28);hs.lineTo(-.46,.22);hs.lineTo(-.5,.18);const he=new T.ExtrudeGeometry(hs,{depth:.24,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3});he.translate(0,0,-.12);M(g,he,phy('#F2F5F8',{roughness:.35,clearcoat:.5}),0,1.68,0);const nz=M(g,cyl(.07,.1,.16,20),bl,-.6,1.79,0);nz.rotation.z=PI/2;const tr=M(g,tube([[-.2,1.66,0],[-.3,1.5,0],[-.34,1.32,0],[-.42,1.2,0]],.045,16),bl);cane(g,[0,.12,0],[0,1.45,0],.025,phy('#E8F2F8',{transparent:true,opacity:.7}));return{g,tr}}
  /* 물방울 구름: 빛의 길 위에 있는 것은 붉게 빛남 */
  function mistP(p,n){const q=new T.BufferGeometry(),P=new Float32Array(n*3),Cc=new Float32Array(n*3);q.setAttribute('position',new T.BufferAttribute(P,3));q.setAttribute('color',new T.BufferAttribute(Cc,3));const m=new T.Points(q,new T.PointsMaterial({size:.085,map:glowT,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false,sizeAttenuation:true}));m.frustumCulled=false;m.renderOrder=63;p.add(m);
   return(x0,x1,y0,y1,u,line,t)=>{m.visible=u>.02;if(!m.visible)return;m.material.opacity=Math.min(1,u*1.3);for(let i=0;i<n;i++){const a=rnd(i,71),s=.03*Math.sin((t||0)/700+i),x=x0+a*(x1-x0)+s,y=y0+rnd(i,72)*(y1-y0)+s*.6,z=(rnd(i,75)-.5)*(i%2?.12:1.1);P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;let d=9;if(line){const[a0,b0]=line,vx=b0.x-a0.x,vy=b0.y-a0.y;d=Math.hypot(Math.abs((x-a0.x)*vy-(y-a0.y)*vx)/Math.hypot(vx,vy),z)}const h=Math.max(0,1-d/.13),k=i/n<u*1.2?1:0;Cc[i*3]=(.72+.28*h)*k;Cc[i*3+1]=(.82-.5*h)*k;Cc[i*3+2]=(.95-.68*h)*k}q.attributes.position.needsUpdate=q.attributes.color.needsUpdate=true}}
  const lines=(p,n,c,r,o)=>{const A=[];for(let i=0;i<n;i++){const m=M(p,U1,bas(c,Object.assign({transparent:true},o||{})),0,0,0,1);m.renderOrder=59;if(o&&o.depthTest===false)m.renderOrder=66;A.push(m)}const d=V3(0);return(a,b,gap)=>{const l=b?a.distanceTo(b):0,st=l/n;A.forEach((m,i)=>{m.visible=!!b;if(!b)return;d.copy(b).sub(a).normalize();m.position.copy(a).addScaledVector(d,(i+.5)*st);m.quaternion.setFromUnitVectors(UP,d);m.scale.set(r,st*(gap||.55),r)})}};

  /* ═════ 입을 것 ═════ */
  const LENC={sun:['#23272E',.86,'#1B1F25'],las:['#FF8A28',.62,'#A8500F']};
  function gog(kind){const g=K.goggles(),c=LENC[kind],lm=phy(c[0],{transparent:true,opacity:c[1],roughness:.06,clearcoat:1,envMapIntensity:1.3,depthWrite:false}),fm=phy(c[2],{roughness:.3,clearcoat:.7});g.traverse(o=>{if(o.isMesh)o.material=o.material.transparent?lm:fm});return g}
  const gearS=(kind,coat)=>()=>{const g=G(),c=coat?K.foldCoat():null,gg=gog(kind),nm=kind==='sun'?'햇빛 보안경':'레이저 보안경',X=coat?[1.5,-1.55]:[0,0],bx=K.carton(g,'실험 안전 용품');g.add(gg);if(c)g.add(c);const sg=contact(g,X[0],.05,2.6,1.1,.5),t1=tag(g,nm,X[0],coat?1.72:1.0,1.8,-.8),t2=coat?tag(g,'실험복',X[1],1.72,1.4,-.8):null;
   return{g,items:[{x:X[0],y:.35,z:.1,w:1.3,h:.9,pit:.45,n:nm,bx:[2.2,1,1.5,.4]}].concat(c?[{x:X[1],y:.2,z:0,w:1.35,h:1.45,pit:.85,n:'실험복',bx:[2.1,.6,2.4,.3]}]:[]),noItems:s=>!s.on,fit:s=>s.on?coat?{x:0,y:.1,z:.3,w:3.3,h:1.95,pit:.78}:{x:0,y:.4,z:.2,w:2.4,h:1.25,pit:.52}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=coat?[sm(q,.42,.95),sm(q,0,.5)]:[sm(q,0,.9)];bx.visible=!s.on;t1.visible=U[0]>.05;sg.visible=U[0]>.9;const put=(o,u,x,y,z,k)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(k*(.6+.4*ease(u)))};put(gg,U[0],X[0],.34,.4,1.25);gg.rotation.x=-.16;if(c){t2.visible=U[1]>.05;put(c,U[1],X[1],0,0,1.12)}}}};
  MK.gear2=gearS('sun',0);MK.gear3=gearS('las',1);MK.gear4=gearS('las',0);

  /* ═════ 교실: 창문·커튼·전등·스위치 ═════ */
  MK.room=()=>{const g=G(),wl=std('#E9E3D6',{roughness:.95}),W=M(g,box(9.6,5.2,.12),wl,0,2.6,-.6);M(g,box(9.6,.22,.16),std('#B98B55',{roughness:.7}),0,.11,-.52);
   const sky=tex(canvas(256,256,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7FC4F0');q.addColorStop(.75,'#DFF2FC');x.fillStyle=q;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.85)';[[60,70,1],[180,110,1.2]].forEach(a=>[[0,0,22],[24,6,18],[-22,7,16]].forEach(b=>{x.beginPath();x.arc(a[0]+b[0]*a[2],a[1]+b[1]*a[2],b[2]*a[2],0,7);x.fill()}));x.fillStyle='#8DB86A';x.beginPath();x.moveTo(0,h);x.lineTo(0,212);x.quadraticCurveTo(80,180,150,208);x.quadraticCurveTo(210,190,w,206);x.lineTo(w,h);x.fill()}));
   const wx=1.7,wy=2.55,fr=phy('#F7F8F9',{roughness:.45});M(g,new T.PlaneGeometry(3,2.5),bas('#FFFFFF',{map:sky}),wx,wy,-.52,1);[[wx,wy+1.29,3.3,.14],[wx,wy-1.29,3.3,.14],[wx-1.57,wy,.14,2.7],[wx+1.57,wy,.14,2.7],[wx,wy,.1,2.5]].forEach(a=>M(g,box(a[2],a[3],.16),fr,a[0],a[1],-.48));M(g,box(3.7,.08,.4),fr,wx,wy-1.4,-.35);
   const rod=M(g,cyl(.05,.05,4.6,16),wood('#A9743F'),wx,wy+1.62,-.18);rod.rotation.z=PI/2;[-2.32,2.32].forEach(x=>M(g,sph(.1,18),wood('#A9743F'),wx+x,wy+1.62,-.18));
   const cm=std('#5F82B4',{roughness:.95,side:T.DoubleSide,bumpMap:K.weave,bumpScale:.5}),cg=new T.PlaneGeometry(1,1,80,1),cp=cg.attributes.position;for(let i=0;i<cp.count;i++)cp.setZ(i,Math.sin((cp.getX(i)+.5)*PI*2*7)*.07);cg.computeVertexNormals();
   const C=[-1,1].map(()=>M(g,cg,cm,0,wy-.02,-.16));
   const L=G();g.add(L);L.position.set(-2.4,4.15,.3);M(L,cyl(.02,.02,1.1,8),dark,0,.55,0);M(L,lat([[.08,.28],[.2,.26],[.55,-.05],[.6,-.12],[.57,-.12],[.52,-.05],[.17,.2],[0,.22]],48),phy('#E4EAEE',{roughness:.4,side:T.DoubleSide}),0,0,0);const bOn=bas('#FFF3C4'),bOff=phy('#DCE2E6',{roughness:.2}),bl=M(L,sph(.2,24),bOn,0,-.08,0,1),hl=glow(L,'#FFE9A0',2.6);hl.position.y=-.1;hl.renderOrder=8;
   const cone=M(g,new T.CylinderGeometry(.55,1.7,3.4,48,1,true),new T.MeshBasicMaterial({color:'#FFF0B0',transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide}),-2.4,2.3,.3,1);cone.renderOrder=7;
   const sw=G();g.add(sw);sw.position.set(-.55,2.0,-.52);M(sw,rbox(.42,.05,.62,.05),phy('#FBFCFC',{roughness:.35}),0,0,0).rotation.x=PI/2;const tg=M(sw,box(.18,.3,.06),phy('#DDE3E7',{roughness:.35}),0,0,.07);
   const tb=std('#C99B62');M(g,rbox(2.6,.1,1.2,.08),wood('#D9B27C'),-2.4,.62,.5);[[-3.5,.05],[-1.3,.05],[-3.5,.95],[-1.3,.95]].forEach(a=>M(g,cyl(.05,.05,.62,12),steel,a[0],.31,a[1]));const V=veil(g);
   return{g,fit:s=>s.ar?FR:{x:0,y:2.3,z:0,w:4.6,h:2.35,pit:.1},pose(s,p){const u=s.on?(s.fx?p:1):0,c=sm(u,.05,.62),of=u>.72;C.forEach((m,i)=>{const e=i?1:-1,w=.55+1.32*c;m.scale.set(w,3.15,.55+.45*(1-c));m.position.x=wx+e*(1.98-w/2)});bl.material=of?bOff:bOn;hl.visible=cone.visible=!of;tg.rotation.x=of?.35:-.35;V(.18*c+(of?.5:0))}}};

  /* ═════ 실험 1: 어둠상자 ═════ */
  const bxT=tex(canvas(256,256,(x,w)=>{x.fillStyle='#3A3F47';x.fillRect(0,0,w,w);for(let i=0;i<2600;i++){x.fillStyle=i%2?'rgba(255,255,255,.045)':'rgba(0,0,0,.09)';x.fillRect(rnd(i,1)*w,rnd(i,2)*w,1+rnd(i,3)*3,1)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping}),boxM=std('#FFFFFF',{map:bxT,roughness:.9}),boxI=std('#17191D',{roughness:1}),blk=bas('#050608'),BW=3.6,BH=2,BD=2.3,BC=-1.3;
  function plate(w,h,t,hx,hy,r,m){const s=new T.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.closePath();if(r){const c=new T.Path();c.absarc(hx,hy,r,0,PI*2,true);s.holes.push(c)}return new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:36})}
  function darkBox(){const g=G();M(g,box(BW,.06,BD),boxM,0,.03,0);M(g,box(BW,BH,.06),boxM,0,BH/2,-BD/2+.03);[-1,1].forEach(e=>M(g,box(.06,BH,BD-.12),boxM,e*(BW/2-.03),BH/2,0));M(g,plate(BW,BH,.06,-.9,0,.18),boxM,0,BH/2,BD/2-.06);const hr=M(g,tor(.2,.028),phy('#C9D0D6',{metalness:.7,roughness:.3}),-.9,BH/2,BD/2+.005);
   const hf=M(g,new T.CircleGeometry(.185,32),blk,-.9,BH/2,BD/2-.05,1);const lid=G();g.add(lid);const lp=M(lid,plate(BW+.1,BD+.1,.09,0,0,.26),boxM,0,BH+.01,0);lp.rotation.x=-PI/2;[[0,BD/2+.05,BW+.1,.05],[0,-BD/2-.05,BW+.1,.05],[BW/2+.05,0,.05,BD+.1],[-BW/2-.05,0,.05,BD+.1]].forEach(a=>M(lid,box(a[2],.24,a[3]),boxM,a[0],BH-.02,a[1]));const lr=M(lid,tor(.28,.025),phy('#C9D0D6',{metalness:.7,roughness:.3}),0,BH+.105,0);lr.rotation.x=PI/2;const lh=M(lid,new T.CircleGeometry(.265,32),blk,0,BH+.05,0,1);lh.rotation.x=-PI/2;contact(g,.1,.1,5,3.6,.7);return{g,lid,hf}}
  const flB=phy('#2F62A8',{roughness:.35,metalness:.25,clearcoat:.6}),flH=phy('#25508C',{roughness:.35,metalness:.3,clearcoat:.6}),swOn=bas('#FFC93C'),swOff=phy('#B9C2CA',{roughness:.4});
  function torch(){const g=G();M(g,lat([[.3,0],[.31,.05],[.31,.3],[.2,.52],[.19,.55]],44),flH,0,0,0);M(g,lat([[.19,.52],[.19,1.62],[.17,1.72],[0,1.74]],40),flB,0,0,0);for(let i=0;i<5;i++){const t=M(g,tor(.192,.014),flH,0,1.16+i*.09,0);t.rotation.x=PI/2}const r=M(g,tor(.3,.022),steel,0,.03,0);r.rotation.x=PI/2;const s=M(g,rbox(.12,.05,.26,.05),swOff,0,.86,.17);s.rotation.x=PI/2;const len=M(g,new T.CircleGeometry(.28,32),phy('#EAF4F8',{roughness:.05,clearcoat:1}),0,.012,0,1);len.rotation.x=PI/2;const h=glow(g,'#FFC93C',.6);h.position.set(0,.86,.26);return{g,on(v){s.material=v?swOn:swOff;h.visible=!!v}}}
  /* 관찰할 물체 넷: 원점은 바닥 가운데, 높이 1.4 안쪽 */
  const OBJ=[()=>{const g=G(),b=phy('#26323B',{roughness:.5,clearcoat:.4}),w=std('#FDFDFB',{roughness:.7}),o=phy('#F29A2E',{roughness:.45});const bd=M(g,sph(.44,36),b,0,.56,0);bd.scale.set(1,1.22,.9);const be=M(g,sph(.36,32),w,0,.5,.13);be.scale.set(.86,1.12,.84);M(g,sph(.32,32),b,0,1.14,0);const fc=M(g,sph(.22,28),w,0,1.08,.14);fc.scale.set(1.02,.76,.88);[-1,1].forEach(e=>{M(g,sph(.045,16),b,e*.1,1.17,.3);const f=M(g,sph(.16,20),o,e*.18,.05,.2);f.scale.set(1,.34,1.35);const a=M(g,sph(.2,20),b,e*.45,.6,.02);a.scale.set(.34,1.35,.75);a.rotation.z=e*.35});const k=M(g,new T.ConeGeometry(.075,.16,20),o,0,1.05,.38);k.rotation.x=PI/2;return g},
   ()=>{const g=G(),c=phy('#2F7FD0',{roughness:.25,clearcoat:.9}),w=phy('#CFEAFF',{roughness:.05,clearcoat:1}),k=std('#22282E',{roughness:.8}),s=new T.Shape();[[-.72,.18],[.72,.18],[.74,.4],[.5,.46],[.26,.76],[-.3,.76],[-.52,.48],[-.74,.44]].forEach((q,i)=>s[i?'lineTo':'moveTo'](q[0],q[1]));const e=new T.ExtrudeGeometry(s,{depth:.56,bevelEnabled:true,bevelSize:.04,bevelThickness:.05,bevelSegments:4});e.translate(0,0,-.28);M(g,e,c);[[[-.42,.5],[-.24,.7],[-.04,.7],[-.04,.5]],[[.04,.5],[.04,.7],[.22,.7],[.38,.5]]].forEach(q=>{const h=new T.Shape();q.forEach((a,i)=>h[i?'lineTo':'moveTo'](a[0],a[1]));const x=new T.ExtrudeGeometry(h,{depth:.685,bevelEnabled:false});x.translate(0,0,-.3425);M(g,x,w)});[[-.42,1],[.42,1],[-.42,-1],[.42,-1]].forEach(a=>{const t=M(g,cyl(.19,.19,.14,28),k,a[0],.19,a[1]*.33);t.rotation.x=PI/2;const h=M(g,cyl(.09,.09,.15,20),steel,a[0],.19,a[1]*.335);h.rotation.x=PI/2});[.18,-.18].forEach(z=>M(g,sph(.06,14),phy('#FFE07A',{roughness:.2}),.76,.34,z));return g},
   ()=>{const g=G(),a=lat([[0,.1],[.12,.04],[.3,.06],[.46,.24],[.55,.52],[.52,.8],[.38,.98],[.2,1.0],[.06,.92],[0,.88]],48),p=a.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=Math.atan2(z,x),k=1+.025*Math.cos(t*5)*(y<.4?1:.4);p.setXYZ(i,x*k,y,z*k)}a.computeVertexNormals();M(g,a,phy('#D22F2A',{roughness:.28,clearcoat:.8}));M(g,tube([[0,.86,0],[.02,1.05,0],[.09,1.22,0]],.03,14),std('#6B4A2A'));const l=M(g,sph(.2,20),std('#4E9A3A',{roughness:.6}),.24,1.14,.02);l.scale.set(1,.12,.5);l.rotation.z=.35;return g},
   ()=>{const g=G(),c=phy('#F1C84B',{roughness:.25,clearcoat:.9,side:T.DoubleSide});M(g,lat([[0,.02],[.34,.02],[.38,.06],[.47,1.0],[.49,1.02],[.45,1.02],[.36,.1],[0,.08]],48),c);const h=M(g,new T.TorusGeometry(.27,.055,12,30,PI*1.15),c,.42,.55,0);h.rotation.z=-PI*.575;h.scale.set(.85,1,1);return g}];
  /* 관찰 구멍으로 본 모습: 둥근 창. 안은 상자 속(켰을 때만 보임) */
  function viewer(){const g=G(),RR=1.42,ob=OBJ.map(f=>{const o=f();o.scale.setScalar(1.18);o.position.set(0,-.78,-.55);g.add(o);return o});const crm=std('#DCCDB0',{roughness:.95,emissive:'#E6D9BF',emissiveIntensity:.35,side:T.DoubleSide}),flr=std('#C4B28E',{roughness:.95,emissive:'#D4C3A2',emissiveIntensity:.25});
   const wl=M(g,new T.CylinderGeometry(RR,RR,1.5,48,1,true),crm,0,0,-.75,1);wl.rotation.x=PI/2;const bk=M(g,new T.CircleGeometry(RR,48),crm,0,0,-1.5,1),fl=M(g,box(2.36,.05,1.5),flr,0,-.81,-.75);fl.castShadow=false;const lt=glow(g,'#FFF3C8',2.6);lt.position.set(0,.75,-1.3);lt.renderOrder=3;lt.material.opacity=.8;
   const fr=M(g,tor(RR+.03,.085),dark,0,0,.02);const dk=M(g,new T.CircleGeometry(RR,48),bas('#040507',{transparent:true}),0,0,.01,1);dk.renderOrder=9;const nm=M(g,new T.CircleGeometry(RR,48),bas('#FFFFFF',{map:tex(canvas(512,512,(x,w)=>{x.fillStyle='#DCE4EA';x.fillRect(0,0,w,w);txt(x,'#2A3342',58,'눈을 대면',w/2,w*.44);txt(x,'#2A3342',58,'보여요',w/2,w*.58)}))}),0,0,.012,1);
   return{g,set(v,o,u){nm.visible=v==='none';dk.visible=v==='dark'||(v==='lit'&&u<1);dk.material.opacity=v==='dark'?1:1-u;const L=v==='lit';[wl,bk,fl,lt].forEach(m=>m.visible=L);ob.forEach((m,i)=>m.visible=L&&i===o)}}}
  MK.view=()=>{const g=G(),v=viewer();g.add(v.g);v.g.position.y=1.7;return{g,fit:()=>({x:0,y:1.7,z:0,w:1.7,h:1.62,pit:.04}),pose(s){v.set(s.vw,s.ob,1)}}};
  MK.box=()=>{const g=G(),B=darkBox(),F=torch(),v=viewer();B.g.position.x=BC;g.add(B.g,F.g,v.g);v.g.position.set(2.75,1.95,0);const post=G();g.add(post);M(post,cyl(.05,.05,.5,14),steel,2.75,.3,0);M(post,cyl(.5,.55,.08,36),baseM,2.75,.04,0);contact(post,2.8,.05,1.9,1.5,.5);
   const cloth=G();g.add(cloth);const cb=new T.SphereGeometry(.62,64,40),cq=cb.attributes.position;for(let i=0;i<cq.count;i++){const x=cq.getX(i),y=cq.getY(i),z=cq.getZ(i),a=Math.atan2(z,x),k=1+.05*Math.sin(a*9+y*4)*Math.max(0,.4+y)+.04*Math.sin(a*4+1),n=y>.42?Math.max(.24,1-(y-.42)*3.6):1;cq.setXYZ(i,x*k*n,Math.max(-.46,y)*1.0+(y>.42?(y-.42)*1.1:0),z*k*n)}cb.computeVertexNormals();const cm=std('#8E62A6',{roughness:.95,bumpMap:K.weave,bumpScale:.7});M(cloth,cb,cm,0,.46,0);const kn=M(cloth,tor(.17,.055),std('#6E4A80',{roughness:.9}),0,1.02,0);kn.rotation.x=PI/2;for(let i=0;i<9;i++){const a=i/9*6.283,l=M(cloth,new T.ConeGeometry(.1,.34,10),cm,Math.cos(a)*.13,1.22,Math.sin(a)*.13);l.rotation.set(-Math.sin(a)*.55+PI,0,Math.cos(a)*.55)}
   const q=q3(g,2.2,1.9,0,.8),A=G();g.add(A);arrow(A,[BC-1.9,1.6,3.1],[BC-1.12,1.12,1.62],'#FFC93C',.055);const z1=lines(g,11,'#FFD15C',.014,{depthTest:false,opacity:.8}),z2=lines(g,11,'#FFD15C',.014,{depthTest:false,opacity:.8});const tv=tag(g,'관찰 구멍으로 본 모습',2.75,.95,2.7,-.3),tn=tag(g,'손전등 켜짐',0,.2,1.3,-.2),up=G();up.position.set(BC+1.15,3.05,0);g.add(up);up.add(tn);tn.position.set(0,0,0);
   return{g,items:[{x:BC,y:1.4,z:0,w:2.4,h:1.6,pit:.3,n:'어둠상자',bx:[3.7,2.1,2.4,1]},{x:2.75,y:1.95,z:0,w:1.7,h:1.65,pit:.06,n:'관찰 구멍으로 본 모습',bx:[2.9,2.9,.3,1.95]}],noItems:s=>!s.vw,fit:s=>s.vw?{x:.25,y:1.95,z:0,w:4.3,h:2.05,pit:.2}:{x:.2,y:1.8,z:0,w:3.9,h:2.35,pit:.3},
    pose(s,p,t){const pg=s.fx==='put',pu=s.put?1:0,isPut=s.put!=null,vw=s.vw;v.g.visible=post.visible=tv.visible=!!vw;const U=s.fx==='look0'||s.fx==='look1'?p:1;if(vw)v.set(s.fx==='look0'&&p<.1?'none':vw,s.ob,vw==='lit'?sm(U,.15,.85):1);
     B.lid.position.y=isPut?(pu?(pg?1.55*(1-sm(p,.62,.95)):0):1.55):0;B.lid.position.x=isPut?(pu?(pg?-.0:0):0):0;B.lid.rotation.z=isPut&&!pu?0:0;
     cloth.visible=isPut&&(!pu||pg&&p<.7);if(cloth.visible){const u=pg?p:0,a=sm(u,0,.28),b=sm(u,.28,.6);cloth.position.set(2.35+(BC-2.35)*a,2.35*a*(1-b)+.1*b+Math.sin(a*PI)*.4,.5*(1-a))}
     if(isPut&&pg&&p<.28)B.lid.position.y=1.55+Math.sin(sm(p,0,.28)*PI)*1.1;q.visible=isPut&&!pu;
     F.g.visible=!isPut;const cg=s.fx==='cover',d=s.side?(s.fl?(cg?p:1):0):1,a=sm(d,.0,.4),b=sm(d,.45,.95);if(F.g.visible){if(d<=0){F.g.position.set(1.75,.32,.9);F.g.rotation.set(0,.0,-PI/2)}else{F.g.rotation.set(0,0,-PI/2*(1-a));F.g.position.set(1.75+(BC-1.75)*a,.32+(BH+1.35-.32)*a-(1.35-.1)*b,.9*(1-a))}}
     const on=s.on&&!(s.fx==='lon'&&p<.35);F.on(on);up.visible=!!on;A.visible=!!s.pk;if(s.pk&&!s.still)A.position.set(-Math.sin((t||0)/420)*.04,Math.sin((t||0)/420)*.03,0);const c=V3(BC-.9,1,BD/2+.06);z1(c,vw?V3(2.75-.4,1.95+1.4,.05):null,.5);z2(c,vw?V3(2.75-.4,1.95-1.4,.05):null,.5)},live:s=>!!s.pk&&!s.fx}};

  /* ═════ 실험 2: 구멍을 통과한 햇빛 ═════ 그림의 y를 높이로(땅 470) */
  const sx=x=>(x-480)/100,sy=y=>(470-y)/100,HX=(SN.h0+SN.h1)/2,HW=(SN.h1-SN.h0)/100,blkP=std('#1B1D22',{roughness:.95}),sunM=o=>bas('#FFE14D',Object.assign({transparent:true},o||{}));
  function hPaper(w,d,hx){const s=new T.Shape();s.moveTo(-w/2,-d/2);s.lineTo(w/2,-d/2);s.lineTo(w/2,d/2);s.lineTo(-w/2,d/2);s.closePath();if(hx!=null){const c=new T.Path(),a=HW/2;c.moveTo(hx-a,-a);c.lineTo(hx-a,a);c.lineTo(hx+a,a);c.lineTo(hx+a,-a);c.closePath();s.holes.push(c)}const e=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});e.rotateX(-PI/2);return e}
  MK.sun=()=>{const g=G(),TX=sx((150+820)/2),TW=6.7,LX=sx((190+830)/2),LW=6.4,DP=2.3,top=M(g,hPaper(TW,DP,sx(HX)-TX),blkP,TX,0,0),low=M(g,hPaper(LW,DP),blkP,LX,0,0);top.castShadow=low.castShadow=false; /* 구멍 모양 그림자가 바닥에 미리 보이지 않게 */
   
   const RX=[-3.75,3.95],nt=[],nl=[];RX.forEach(x=>{M(g,rbox(.8,.1,.8,.1),baseM,x,0,-.55);M(g,cyl(.04,.04,3.75,16),steel,x,1.87,-.55);contact(g,x,-.5,1.5,1.4,.5);[nt,nl].forEach((L,j)=>{const o=G();g.add(o);M(o,box(.16,.16,.16),baseM,0,0,-.55);const e=x<0?1:-1,ln=j?(x<0?.9:.5):(x<0?.5:.6);const c=M(o,cyl(.025,.025,ln,12),steel,e*ln/2,0,-.55);c.rotation.z=PI/2;M(o,box(.12,.14,.34),phy('#C8402C',{roughness:.4,clearcoat:.4}),e*ln,0,-.55);o.position.x=x;L.push(o)})});
   const sg=G();g.add(sg);const sn2=M(sg,sph(.36,32),bas('#FFD23C'),-4.25,4.55,-2.6,1),sh=glow(sg,'#FFD75A',2.4);sh.position.copy(sn2.position);sh.renderOrder=4;
   const ray=G();g.add(ray);const rm=bas('#FFC21A',{transparent:true,opacity:.5,depthWrite:false}),R0=(x,z)=>{const X=sx(x),x0=X-(SN.hy+30)/100*SN.k*1.0,A=V3(x0,sy(SN.hy)+(SN.hy+30)/100,z),B=V3(X,sy(SN.hy)+.05,z),d=B.clone().sub(A),m=M(ray,cyl(.018,.018,d.length(),8),rm,0,0,0,1);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(UP,d.normalize())};
   for(let x=170,i=0;x<=840;x+=46,i++){[-.75,0,.75].forEach((z,j)=>{if((i+j)%2)return;if(z===0&&x>SN.h0-14&&x<SN.h1+14)return;if(x>815)return;R0(x,z)})}R0(SN.h0+3,0);R0(SN.h1-3,0);
   const spot=G();g.add(spot);const sp1=M(spot,new T.PlaneGeometry(HW,HW),sunM(),0,0,0,1),sp2=M(spot,new T.PlaneGeometry(HW+.16,HW+.16),sunM({opacity:.3,depthWrite:false}),0,-.003,0,1);[sp1,sp2].forEach(m=>m.rotation.x=-PI/2);
   const olds={};TIMES.e2h.forEach(x=>{const o=G();g.add(o);const Y=MODEL.paperY[x[0]],c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(a=>V3(a[0]*HW/2,0,a[1]*HW/2));for(let i=0;i<4;i++)lines(o,4,'#FF9A2E',.02)(c[i],c[(i+1)%4],.6);M(o,new T.PlaneGeometry(HW,HW),bas('#FFC36B',{transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide}),0,0,0,1).rotation.x=-PI/2;o.position.set((spotX(Y)-480)/100+HW/2,sy(Y)+.02,0);olds[x[0]]=o});
   /* 세운 도화지와 그 위의 햇빛(그림과 같은 네모꼴) */
   const y0=SN.hy+14,y1=SN.gy,x1=SN.h1+(y1-y0)*SN.k,SW=(x1-SN.h0+70)/100,SX=sx(SN.h0-30)+SW/2,SH=(y1-y0)/100,sd=G();g.add(sd);M(sd,box(SW,SH,.05),blkP,SX,SH/2,-.03);[-1,1].forEach(e=>M(sd,rbox(.5,.12,.5,.08),baseM,SX+e*(SW/2-.45),0,-.05));const sl=new T.Shape();[[SN.h0,y0],[SN.h1,y0],[x1,y1],[x1-(SN.h1-SN.h0),y1]].forEach((a,i)=>sl[i?'lineTo':'moveTo'](sx(a[0]),sy(a[1])));const lt=M(sd,new T.ShapeGeometry(sl),sunM(),0,0,.002,1);contact(sd,SX,0,SW+1,1.2,.6);
   const lay=M(g,hPaper(2.6,1.7),blkP,1.7,.02,-.1),tl=tag(g,'아래 검은색 도화지',1.7,1.05,2.3,-.6),q=q3(g,0,0,0,.8),A=G();g.add(A);arrow(A,[3.6,sy(300),1.0],[3.6,sy(225),1.0],'#FFC93C',.06);arrow(A,[3.6,sy(350),1.0],[3.6,sy(425),1.0],'#FFC93C',.06);
   return{g,items:[{x:sx(HX)+.2,y:3.2,z:0,w:1.8,h:1.1,pit:.5,n:'구멍 뚫린 도화지',bx:[3,.4,2.4,3.2]}],fit:s=>s.st?{x:0,y:2.5,z:0,w:5,h:2.8,pit:.17}:{x:0,y:2.5,z:0,w:5,h:2.8,pit:.25},
    pose(s,p){const hd=s.fx==='hold',u=s.top?(hd?ease(sm(p,.05,.8)):1):0,Y=sy(SN.hy)-.05;top.position.y=.03+(Y-.03)*u;top.position.z=s.top||hd?0:0;nt.forEach(o=>{o.position.y=Math.max(.35,top.position.y+.02)});ray.visible=!!s.ray&&(!hd||p>.8);if(ray.visible)rm.opacity=.5*(hd?sm(p,.8,1):1);
     const k=s.low,go=k&&s.fx===k,yy=k?sy(MODEL.paperY[k])-.05:0,pu=go?ease(sm(p,0,.55)):1;low.visible=!!k;const from=k==='y1'?.05:sy(MODEL.paperY[k==='y3'?'y2':'y1']||330)-.05,ly=k?from+(yy-from)*pu:0;low.position.y=ly;nl.forEach(o=>{o.visible=!!k;o.position.y=ly+.02});
     spot.visible=!!k&&!s.dry&&(!go||p>.55);if(spot.visible){spot.position.set((spotX(MODEL.paperY[k])-480)/100+HW/2,yy+.058,0);const a=go?sm(p,.55,.8):1;sp1.material.opacity=a;sp2.material.opacity=.3*a}
     for(const j in olds)olds[j].visible=s.old.indexOf(j)>=0;A.visible=!!s.dry&&!!k;const vt=s.fx==='vt',w=s.st?(vt?p:1):0;sd.visible=!!s.st;sd.position.z=vt?(1-ease(sm(w,0,.6)))*1.6:0;lt.visible=!s.dry;lt.material.opacity=vt?sm(p,.6,.9):1;lay.visible=!!s.lay&&!s.st;tl.visible=lay.visible;q.visible=!!s.q;if(s.q===1)q.position.set(sx(480),1.6,.4);else q.position.set(sx(SN.h0+150),1.35,.2)}}};

  /* ═════ 실험 3: 벽 쪽으로 켠 레이저 지시기 ═════ 벽의 붉은 점이 보이게 전체를 조금 돌려 놓음 */
  const ly3=y=>(480-y)/100;
  MK.wall=()=>{const g=G(),h=G();g.add(h);h.rotation.y=.3;const wx=sx(L3.wall),wm=std('#E6E1D6',{roughness:.95});M(h,box(.16,3.5,3.6),wm,wx+.08,1.75,0);M(h,box(.2,.2,3.62),wood('#B98B55'),wx+.07,.1,0);contact(h,wx,0,1.6,4.6,.5);
   const L=laser(0);h.add(L.g);const C=clamp(h,-.75),X0=sx(L3.x),Y0=ly3(L3.y);L.g.position.set(X0,Y0,0);const B=beams(h,2),dt=glow(h,RED,.62),dc=M(h,new T.CircleGeometry(.055,24),bas('#FF5A48'),0,0,0,1);dc.rotation.y=-PI/2;dc.renderOrder=62;
   const S=sprayer();h.add(S.g);const mc=mistP(h,520),cone=mistP(h,120),q=q3(g,.35,1.75,.4,.8),A=G();h.add(A);arrow(A,[X0+.3,Y0+.5,0],[X0+1.5,Y0+.5,0],'#FFC93C',.06);const up=G();h.add(up);const tw=tag(up,'벽',0,0,.7,-.1);up.position.set(wx-.25,3.1,1.0);const V=veil(g);
   return{g,items:[{x:-2.7,y:.8,z:.6,w:1.7,h:1.0,pit:.2,n:'레이저 지시기',bx:[1.9,.9,1.2,.8]}],fit:()=>({x:.3,y:1.75,z:0,w:4.5,h:1.95,pit:.18}),
    pose(s,p,t){const a=s.a||0,go=s.fx&&s.fx===s.v,on=s.on&&!(s.fx==='lzon'&&p<.3);L.g.rotation.z=-a*D2;L.on(on);const cx=X0-.95*Math.cos(a*D2),cy=Y0+.95*Math.sin(a*D2);C(cx,cy,1.9);
     const yw=ly3(wallY(a)),bo=on?(s.fx==='lzon'?sm(p,.3,.45):1):0;dt.visible=dc.visible=bo>.02;dt.position.set(wx-.03,yw,0);dc.position.set(wx-.006,yw,0);dt.material.opacity=bo;dt.scale.setScalar(.62*(.6+.4*bo));
     S.g.visible=!!s.sp;const sq=go?Math.sin(cl((p-.05)/.5)*PI*3):0;S.g.position.set(2.72,2.02,.0);S.g.rotation.set(0,0,.42);S.g.scale.setScalar(.82);S.tr.rotation.z=sq*.1;S.g.position.y+=go?-.02*Math.abs(sq):0;
     const u=s.mist?(go?sm(p,.12,.6):1):0,at=v=>V3(sx(v),ly3(L3.y+(v-L3.x)*Math.tan(a*D2)),0),A0=at(420),B0=at(690);mc(sx(410),sx(700),ly3(470),ly3(230),u,on?[A0,B0]:null,t);cone(1.55,2.15,1.9,3.1,0,null,t);
     B(on&&u>.05?[{P:[A0,B0],q:go?sm(p,.3,.75):1,op:.95}]:[]);A.visible=!!s.ar1;q.visible=!!s.q;V(s.still&&!s.on?.32:.44)},live:s=>!!s.mist&&!s.still}};

  /* ═════ 실험 4: 평면거울 ═════ 그림의 y를 앞뒤(z)로. 거울 앞면이 보이게 전체를 조금 돌려 놓음 */
  const zy=y=>(y-270)/100,BY=.12,P4=a=>V3(sx(a[0]),BY,zy(a[1])),LT=.32;
  const papT=()=>std('#FFFDF8',{roughness:.93});
  const sten=(m)=>{const c=m.clone();c.stencilWrite=true;c.stencilFunc=T.EqualStencilFunc;c.stencilRef=1;c.depthTest=false;c.depthWrite=false;c.transparent=true;return c},stM=new Map(),stOf=m=>{if(!stM.has(m))stM.set(m,sten(m));return stM.get(m)};
  function mirrorObj(H){const g=G(),fm=phy('#B9D6E4',{metalness:.55,roughness:.08,envMapIntensity:1.1});const f=M(g,new T.PlaneGeometry(2*MH/100,H),fm,-.002,H/2+.1,0,1);f.rotation.y=-PI/2;f.renderOrder=10;fm.transparent=true;fm.stencilWrite=true;fm.stencilRef=1;fm.stencilZPass=T.ReplaceStencilOp;M(g,box(.09,H,2*MH/100),phy('#8FB9CC',{roughness:.2,clearcoat:1}),.05,H/2+.1,0);M(g,box(.07,H,2*MH/100),std('#5B6670',{roughness:.7}),.13,H/2+.1,0);
   const st=phy('#7B8791',{roughness:.45,clearcoat:.4});M(g,rbox(.78,.1,1.0,.08),st,.22,0,0);M(g,box(.12,.46,.8),st,.24,.3,0);M(g,box(.1,.3,.8),st,-.07,.13,0).visible=false;return g}
  MK.mir=()=>{const g=G(),h=G();g.add(h);h.rotation.y=LT;const pw=(PP.x1-PP.x0)/100,pd=(PP.y1-PP.y0)/100,px=sx((PP.x0+PP.x1)/2),pz=zy((PP.y0+PP.y1)/2),pm=papT(),pp=M(h,box(pw,.014,pd),pm,px,.012,pz);const cs=contact(h,px+.05,pz+.06,pw+.9,pd+.8,.35);
   const mr=mirrorObj(1.6),ms=contact(h,0,0,1.6,3.6,.45);h.add(mr);const LS=[0,1,2].map(()=>{const l=laser(1);h.add(l.g);return l}),B=beams(h,9);
   /* 거울 속에 비친 모습: 거울 면을 가운데 두고 뒤집은 레이저 지시기·종이(빛은 넣지 않음 — 빛이 거울을 지나간 것처럼 보이지 않게) */
   const A1=G(),A2=G(),A3=G(),A4=G();h.add(A1);A1.add(A2);A2.add(A3);A3.add(A4);A2.scale.x=-1;const rp=M(A4,box(pw,.014,pd),stOf(std('#C6CED2',{roughness:1})),px,.012,pz,1);rp.renderOrder=11;const RL=laser(1,stOf);A4.add(RL.g);RL.g.traverse(o=>{if(o.isMesh)o.renderOrder=13});
   const MKS=TIMES.e4a.map((x,i)=>{const a=MODEL.aim[x[0]],o=G();h.add(o);o.position.set(sx(a[0]-[60,125,125][i]),0,zy(a[1]-[74,58,34][i]));o.rotation.y=-LT;tag(o,x[1].charAt(0),0,0,.55,-.9);return o});
   const tc={'':'#5B6B78',hit:'#E74C3C',got:'#2E9E5B'},TGS=TG.map(t=>{const o=G();h.add(o);o.position.set(sx(t.x),0,zy(t.y));o.rotation.y=-LT;M(o,rbox(.5,.08,.3,.05),wood('#D9B27C'),0,0,0);M(o,box(.62,.62,.05),std('#FDF2D6',{roughness:.85}),0,.38,0);const m=std('#5B6B78',{roughness:.6});let s;if(t.k==='tri'){s=new T.Shape();s.moveTo(0,.2);s.lineTo(.21,-.17);s.lineTo(-.21,-.17);s.closePath();s=ext(s,.04,.006);s.rotateX(PI/2)}else if(t.k==='sq')s=box(.34,.34,.04);else{s=cyl(.19,.19,.04,36);s.rotateX(PI/2)}M(o,s,m,0,.38,t.k==='tri'?.02:.035);contact(o,0,0,1.1,.8,.4);const gl=glow(o,RED,.7);gl.position.set(0,BY,.05);return{o,m,gl,k:t.k}});
   const q=q3(g,-.2,1.3,.3,.8,-.88),pc=[G(),G(),G()];pc.forEach(o=>g.add(o));/* 놓기 전: 흰 종이 · 거울 · 받침대 */M(pc[0],box(1.9,.014,1.4),pm,0,.012,0);contact(pc[0],0,0,2.4,1.9,.35);const mc=mirrorObj(1.6);mc.rotation.y=PI*.32;mc.scale.setScalar(.82);pc[1].add(mc);contact(pc[1],.1,0,2.4,1.8,.5);pc[0].position.set(-1.7,0,.2);pc[1].position.set(1.4,0,0);const V=veil(g);
   return{g,items:[{x:1.1,y:.8,z:-.3,w:1.9,h:1.3,pit:.5,n:'평면거울',bx:[1.6,1.7,2.4,.9]}],noItems:s=>s.set===0||!!s.more,fit:s=>s.set===0?{x:0,y:.6,z:.1,w:3.2,h:1.5,pit:.5}:{x:.0,y:.3,z:.3,w:4.9,h:2.45,pit:.88},
    pose(s,p){const un=s.set===0,sg=s.fx==='setm',a=sg?sm(p,0,.45):1,b=sg?sm(p,.45,.95):1;h.visible=!un;h.rotation.y=s.lt||LT;pc.forEach(o=>o.visible=un);if(un){q.visible=false;V(0);return}
     const mp=s.more?MC2:MC,mi=s.more?s.mi:0;pp.scale.set(Math.max(.02,a),1,1);pp.position.x=px-pw/2*(1-a);cs.visible=a>.98;mr.visible=ms.visible=b>.01;mr.position.set(sx(mp[0]),.02+(1-ease(b))*2.2,zy(mp[1]));mr.rotation.y=-mi*D2;ms.position.set(sx(mp[0])+.2,.022,zy(mp[1]));ms.visible=b>.95;
     MKS.forEach(m=>m.visible=!!s.mk);TGS.forEach(o=>o.o.visible=!!s.more);const go=!!s.fx&&s.fx===s.v,LL=[],BB=[];let main=null;
     if(s.more){const H=e4Hits(s.la,s.mi),P=H.p.pts.slice();if(H.end)P[2]=H.end;else if(H.p.hit){const A=P[1],Q=P[2],vx=Q[0]-A[0],vy=Q[1]-A[1],u=((LP2[0]-A[0])*vx+(LP2[1]-A[1])*vy)/(vx*vx+vy*vy);if(u>0&&u<1&&Math.hypot(A[0]+vx*u-LP2[0],A[1]+vy*u-LP2[1])<14)P[2]=[A[0]+vx*u,A[1]+vy*u]}
      BB.push({P:P.map(P4)});main=[LP2[0],LP2[1],s.la,1];LL.push(main);TGS.forEach(o=>{const k=H.keys.indexOf(o.k)>=0?'hit':s.got.indexOf(o.k)>=0?'got':'';o.m.color.set(tc[k]);o.gl.visible=k==='hit'})}
     else if(s.all)TIMES.e4a.forEach(x=>{const A=MODEL.aim[x[0]];BB.push({P:mirrorPath([A[0],A[1]],A[2],MC,MH,0).pts.map(P4)});LL.push([A[0],A[1],A[2],1])});
     else{s.old.forEach(k=>{const A=MODEL.aim[k];BB.push({P:mirrorPath([A[0],A[1]],A[2],MC,MH,0).pts.map(P4),op:.38,thin:1})});
      if(s.v){const A=MODEL.aim[s.v],P=mirrorPath([A[0],A[1]],A[2],MC,MH,0).pts;BB.push({P:(s.cut?P.slice(0,2):P).map(P4),q:go?sm(p,.28,.85):1});main=[A[0],A[1],A[2],go&&p<.25?0:1];LL.push(main)}else if(s.las!==0){const A=MODEL.aim[s.at||'a1'];main=[A[0],A[1],A[2],0];LL.push(main)}}
     B(BB);LS.forEach((l,i)=>{const A=LL[i];l.g.visible=!!A;if(!A)return;l.g.position.set(sx(A[0]),BY,zy(A[1]));l.g.rotation.y=-A[2]*D2;l.on(A[3])});
     const rf=b>.95;A1.visible=rf;if(rf){A1.position.set(sx(mp[0]),.0,zy(mp[1]));A1.rotation.y=-mi*D2;A3.rotation.y=mi*D2;A4.position.set(-sx(mp[0]),0,-zy(mp[1]));RL.g.visible=!!main;if(main){RL.g.position.set(sx(main[0]),BY,zy(main[1]));RL.g.rotation.y=-main[2]*D2;RL.on(main[3])}}
     q.visible=!!s.q;V(s.dk?.4:0)}}};

  /* ═════ 실험 5: 렌즈 ═════ 둥근 렌즈(가운데 축 = 빛이 나란히 가는 방향). 단면은 draw.js의 lensDef 그대로 */
  const LYC=2.12;
  function lensGeo(t){const S=lensDef(t),Hh=LN.H,P=[],n=22,x=(q,d)=>(S[q].c[0]+S[q].side*Math.sqrt(LN.R*LN.R-d*d)-LN.x)/100;for(let i=0;i<=n;i++){const d=Hh*i/n;P.push([d/100,x(1,d)])}for(let i=n;i>=0;i--){const d=Hh*i/n;P.push([d/100,x(0,d)])}const g=lat(P.map(a=>[Math.max(0,a[0]),a[1]]),72);g.rotateZ(-PI/2);return g}
  const lnA=phy('#BFE6FB',{transparent:true,opacity:.3,roughness:.03,clearcoat:1,envMapIntensity:1.5,depthWrite:false}),lnB=lnA.clone();lnB.side=T.BackSide;lnB.opacity=.2;
  const lnE=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:edge.vertexShader,fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.72,.9,1.,pow(f,2.6)*.8);}'});
  const lnC=lnA.clone();lnC.opacity=.46;lnC.color.set('#8CCBEA');
  function lensObj(t,li){const g=G(),e=lensGeo(t);[[lnB,52],[li?lnC:lnA,53],[lnE,54]].forEach(a=>{const m=M(g,e,a[0],0,0,0,1);m.renderOrder=a[1];if(a[0]===lnE)g.userData.L=m});const d=M(g,e,edge,0,0,0,1);d.renderOrder=54;g.userData.A=g.children[1];g.userData.D=d;g.userData.L.visible=false;return g}
  function lensStand(yb){const g=G(),w=wood('#C79A62');M(g,rbox(1.1,.14,2.0,.1),w,0,0,0);const n=22,r=1.74,pts=[];for(let i=0;i<=n;i++){const a=-PI/2-.62+1.24*i/n;pts.push([0,yb+Math.sin(a)*r,Math.cos(a)*r])}[-.2,.2].forEach(x=>M(g,tube(pts.map(p=>[x,p[1]-.02,p[2]]),.05,30),w));[-.6,0,.6].forEach(z=>M(g,box(.5,yb-Math.sqrt(r*r-z*z)-.1,.13),w,0,(yb-Math.sqrt(r*r-z*z)-.1)/2+.12,z));contact(g,.1,.1,2.2,3.0,.6);return g}
  function block(){const g=G();const b=M(g,box(1.25,LYC-.13,.46),wood('#D9B27C'),-.78,(LYC-.13)/2,0);return g}
  function lensRig(p,nb){const cv=lensObj('cv'),cc=lensObj('cc'),st=lensStand(LYC);p.add(cv,cc,st);cv.position.y=cc.position.y=LYC;const L=laser(1),bk=block();p.add(L.g,bk);const B=beams(p,nb),ax=lines(p,26,'#8FA0B8',.012,{opacity:.7});const P5=a=>V3((a[0]-LN.x)/100,LYC,(a[1]-LN.y)/100);
   return{cv,cc,st,L,bk,B,ax,P5}}
  MK.lens=()=>{const g=G(),r=lensRig(g,9),q=q3(g,2.4,LYC+.6,-.9,.85,-.9),A=G();g.add(A);arrow(A,[-3.0,LYC,.1],[-3.0,LYC,1.2],'#FFC93C',.07);arrow(A,[-3.0,LYC,-.1],[-3.0,LYC,-1.2],'#FFC93C',.07);const A5=G();g.add(A5);arrow(A5,[-.9,LYC+1.6,1.2],[-.9,LYC+.2,1.2],'#FFC93C',.07);const V=veil(g);
   return{g,items:[{x:0,y:LYC,z:0,w:2.2,h:1.95,pit:.45,n:'렌즈',bx:[1.1,3.5,3.4,LYC]}],name:s=>s.t==='cc'?'오목 렌즈':'볼록 렌즈',fit:s=>s.set===0?{x:0,y:1.5,z:.1,w:3.6,h:2.35,pit:.4}:{x:-.25,y:LYC-.15,z:0,w:5.3,h:2.05,pit:1.02},
    pose(s,p){const un=s.set===0,sg=s.fx==='setl',sw=s.fx==='swap',go=!!s.fx&&s.fx===s.v,d=sg?ease(sm(p,.05,.6)):1;
     r.st.position.set(un?1.7:sg?1.7*(1-d):0,0,0);const put=(o,x,y,z,ry,vis)=>{o.visible=vis;o.position.set(x,y,z);o.rotation.y=ry};
     if(un)put(r.cv,-1.8,1.74,0,-.42,true);else if(sg)put(r.cv,-1.8*(1-d),LYC+Math.sin(d*PI)*1.2-(1-d)*(LYC-1.74),0,-.42*(1-d),true);else if(sw){const a=sm(p,0,.4),b=ease(sm(p,.45,.95));put(r.cv,-2.6*a,LYC+Math.sin(a*PI/2)*.9,-1.2*a,0,p<.42);put(r.cc,2.6*(1-b),LYC+(1-b)*.9,1.2*(1-b),0,p>=.42)}else put(r.cv,0,LYC,0,0,s.t==='cv');
     if(!sw)put(r.cc,0,LYC,0,0,s.t==='cc'&&!un&&!sg);
     const dk=un?0:sg?sm(p,.65,.95):1,hh=s.v?(s.h!=null?s.h:MODEL.lensH[s.v]):-130,X=(96-LN.x)/100,Z=hh/100,on=s.v&&!(go&&p<.2);r.L.g.visible=r.bk.visible=!!s.las;r.L.g.position.set(X,LYC,Z);r.bk.position.set(X,0,Z);r.L.on(on);const BB=[];
     s.old.forEach(k=>BB.push({P:lensRay(s.t,MODEL.lensH[k]).map(r.P5),op:.4,thin:1}));if(s.v){const P=lensRay(s.t,hh).map(r.P5);BB.push({P:s.cut?P.slice(0,2):P,q:go?sm(p,.22,.85):1})}if(s.all)['v0','v1','v2'].forEach(k=>BB.push({P:lensRay(s.t,MODEL.lensH[k]).map(r.P5)}));
     [r.cv,r.cc].forEach(o=>{o.userData.L.visible=dk>.5;o.userData.D.visible=dk<=.5;o.userData.A.material=dk>.5?lnA:lnC});r.B(BB);const axo=!un&&!s.nax&&dk>.5;r.ax(V3(-4.6,LYC,0),axo?V3(4.6,LYC,0):null,.4);q.visible=!!s.q;A.visible=!!s.mv;A5.visible=!!s.sw;V(.58*dk)}}};
  /* 결론: 두 렌즈를 위아래로 나란히 */
  MK.lens2=()=>{const g=G(),L=['cv','cc'].map((t,i)=>{const o=G();g.add(o);o.scale.setScalar(.56);o.position.set(0,0,i?1.32:-1.32);const r=lensRig(o,9);r.L.g.visible=r.bk.visible=false;r.cv.visible=t==='cv';r.cc.visible=t==='cc';[r.cv,r.cc].forEach(o=>{o.userData.L.visible=true;o.userData.D.visible=false});r.ax(V3(0),null);r.B(['v0','v1','v2'].map(k=>({P:lensRay(t,MODEL.lensH[k]).map(r.P5)})));return r}),V=veil(g);tag(g,'볼록 렌즈',-2.0,-2.1,1.3,-.9);tag(g,'오목 렌즈',-2.0,.52,1.3,-.9);return{g,fit:()=>({x:0,y:1.1,z:0,w:3.2,h:2.2,pit:1.0}),pose(){V(.55)}}};

  /* ═════ 실험 6: 물이 든 통 ═════ 옆에서 본 그림 그대로 세움. 빛은 통 한가운데 */
  const F6=.06,X6=x=>(x-480)/100,Y6=y=>(TK6.by-y)/100+F6,TWD=(TK6.x1-TK6.x0)/100,TCX=X6((TK6.x0+TK6.x1)/2),TDP=1.5,THH=(TK6.by-200)/100,WH=(TK6.by-TK6.wy)/100;
  const wl6=phy('#EAF5FA',{transparent:true,opacity:.12,roughness:.04,clearcoat:1,envMapIntensity:1.3,depthWrite:false}),ed6=phy('#D9EEF8',{transparent:true,opacity:.62,roughness:.08,envMapIntensity:1.5});
  function tank6(){const g=G(),t=.05,o=[[0,THH/2,TDP/2,TWD,THH,t],[0,THH/2,-TDP/2,TWD,THH,t],[-TWD/2,THH/2,0,t,THH,TDP],[TWD/2,THH/2,0,t,THH,TDP],[0,.025,0,TWD,t,TDP]];o.forEach((a,i)=>M(g,box(a[3],a[4],a[5]),wl6,a[0],a[1],a[2],1).renderOrder=i===0?7:2);[-1,1].forEach(a=>[-1,1].forEach(b=>M(g,box(.055,THH,.055),ed6,a*TWD/2,THH/2,b*TDP/2,1).renderOrder=8));[0.02,THH].forEach(y=>{[-1,1].forEach(b=>{M(g,box(TWD+.08,.055,.06),ed6,0,y,b*TDP/2,1).renderOrder=8;M(g,box(.06,.055,TDP),ed6,b*TWD/2,y,0,1).renderOrder=8})});contact(g,.1,.1,TWD+1.4,TDP+1.4,.6);return g}
  function carton6(){const g=G(),w=phy('#F7FAFC',{roughness:.45}),b=phy('#3F78BE',{roughness:.45});M(g,box(.8,1.15,.8),w,0,.58,0);M(g,box(.806,.42,.806),b,0,.48,0,1);const s=new T.Shape();s.moveTo(-.4,0);s.lineTo(.4,0);s.lineTo(.03,.34);s.lineTo(-.03,.34);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:.8,bevelEnabled:false});e.translate(0,1.155,-.4);M(g,e,w);M(g,box(.05,.18,.8),b,0,1.56,0);decal(g,.62,.3,(x,W,H)=>txt(x,'#FFFFFF',H*.72,'우유',W/2,H*.55),0,.48,.405);contact(g,.05,.05,1.5,1.4,.55);return g}
  const rubM=phy('#E06C3C',{roughness:.5,clearcoat:.3});
  function dropper(){const g=G(),b=lat([[.02,0],[.035,.12],[.075,.3],[.08,1.0],[.08,1.05]],24);M(g,b,glassIn,0,0,0,1).renderOrder=9;M(g,b,glass,0,0,0,1).renderOrder=11;M(g,b,edge,0,0,0,1).renderOrder=12;const mk=M(g,cyl(.05,.045,.5,16),std('#FFFFFF',{roughness:.6}),0,.45,0,1);M(g,cyl(.1,.1,.1,20),rubM,0,1.05,0);const h=M(g,sph(.14,22),rubM,0,1.28,0);h.scale.y=1.5;return{g,mk}}
  const rod=()=>{const g=G();const r=phy('#D8EEF7',{transparent:true,opacity:.6,roughness:.04,clearcoat:1,envMapIntensity:1.6});M(g,cyl(.05,.05,2.8,16),r,0,1.4,0).renderOrder=9;M(g,sph(.055,14),r,0,2.8,0);return g};
  MK.tank=()=>{const g=G(),tk=tank6();tk.position.set(TCX,0,0);g.add(tk);const cC=new T.Color('#7CC4E8'),cM=new T.Color('#E8EEF2'),wm=phy('#7CC4E8',{transparent:true,opacity:.4,roughness:.08,envMapIntensity:.8,depthWrite:false}),wt=M(g,box(TWD-.07,WH-.02,TDP-.07),wm,TCX,F6+WH/2-.01,0,1);wt.renderOrder=4;const wl=G();g.add(wl);const wlm=bas('#CFE8F6',{transparent:true,opacity:.75});[[TCX,TDP/2-.03,TWD,.02],[TCX,-TDP/2+.03,TWD,.02]].forEach(a=>M(wl,box(a[2],.022,a[3]),wlm,a[0],F6+WH,a[1],1).renderOrder=6);
   /* 어두운 교실에서도 통과 물의 윤곽이 보이게 */
   const nd=G();g.add(nd);const nl=bas('#A9BED2',{transparent:true,opacity:.55,depthWrite:false}),ns=bas('#D6E6F4',{transparent:true,opacity:.8,depthWrite:false});[[-1,1],[1,1]].forEach(a=>M(nd,box(.045,THH,.045),nl,TCX+a[0]*TWD/2,THH/2,TDP/2,1).renderOrder=55);M(nd,box(TWD,.045,.045),nl,TCX,.03,TDP/2,1).renderOrder=55;M(nd,box(TWD-.05,.02,.03),ns,TCX,F6+WH,TDP/2-.03,1).renderOrder=56;M(nd,box(TWD-.05,.012,.03),nl,TCX,F6+WH,-TDP/2+.03,1).renderOrder=55;M(nd,new T.PlaneGeometry(TWD-.06,WH),bas('#C9DCEC',{transparent:true,opacity:.15,depthWrite:false}),TCX,F6+WH/2,TDP/2-.04,1).renderOrder=54;
   const L=laser(0);g.add(L.g);const C=clamp(g,-1.25),B=beams(g,3),dt=glow(g,RED,.4),gh=lines(g,13,'#FFFFFF',.018),mc=mistP(g,300),q=q3(g,1.75,3.0,0,.8);
   const ck=carton6(),dp=dropper(),rd=rod();g.add(ck,dp.g,rd);const dr=[0,1,2,3,4].map(()=>M(g,sph(.055,14),std('#FFFFFF',{roughness:.3}),0,0,0,1)),pf=[0,1,2,3,4].map(()=>{const m=M(g,sph(1,20),std('#FFFFFF',{transparent:true,opacity:.5,depthWrite:false,roughness:1}),0,0,0,1);m.renderOrder=5;return m}),sr=G();g.add(sr);const sa=M(sr,new T.TorusGeometry(.5,.035,10,40,PI*1.5),std('#FFC93C',{emissive:'#FFC93C',emissiveIntensity:.4}),0,0,0,1);sa.rotation.x=PI/2;const V=veil(g);
   return{g,items:[{x:TCX,y:1.4,z:0,w:3.3,h:1.6,pit:.12,n:'투명한 플라스틱 통',bx:[5.8,2.7,1.5,1.35]}],noItems:s=>!!s.ing,fit:s=>s.ing?{x:.2,y:2.0,z:0,w:4.6,h:2.25,pit:.2}:{x:.1,y:2.35,z:0,w:4.0,h:2.4,pit:.13},
    pose(s,p,t){const mk=s.fx==='milk',m=s.milk?(mk?sm(p,.3,.95):1):0;wm.color.copy(cC).lerp(cM,m);wm.opacity=.4+.32*m;
     ck.visible=dp.g.visible=rd.visible=!!s.ing;if(s.ing){ck.position.set(4.1,0,.2);const a=mk?sm(p,0,.1)*(1-sm(p,.5,.6)):0,X=TCX-.9;dp.g.position.set(-3.5+(X+3.5)*a,.12+2.55*a+Math.sin(a*PI)*.4,.4*(1-a));dp.g.rotation.z=0;dp.mk.visible=mk&&p<.45;dp.mk.scale.y=mk?Math.max(.1,1-p*2):1;const b=mk?sm(p,.55,.66)*(1-sm(p,.94,1)):0,w=mk?(p-.6)*26:0;rd.position.set(-4.1+(TCX+.7+4.1)*b+Math.cos(w)*.45*b,.05+.1*b+Math.sin(b*PI)*1.6,.1+Math.sin(w)*.32*b);rd.rotation.z=.05-.2*b;sr.visible=b>.8;sr.position.set(TCX+.7,F6+WH+.25,0);sr.rotation.y=-w}else sr.visible=false;
     dr.forEach((o,i)=>{const u=mk?(p-.1-i*.075)/.1:-1;o.visible=u>0&&u<1;if(o.visible)o.position.set(TCX-.9,2.62-(2.62-F6-WH)*u*u,0);const v=mk?(p-.19-i*.075)/.5:-1,f=pf[i];f.visible=v>0&&v<1;if(f.visible){f.position.set(TCX-.9+(rnd(i,3)-.5)*.5,F6+WH-.2-v*1.0,(rnd(i,4)-.5)*.4);f.scale.set(.12+v*.6,.1+v*.35,.12+v*.35);f.material.opacity=.55*(1-v)}});
     const has=s.i!=null;L.g.visible=has;C(0,-9,1);if(has){const i=s.i,d=inc6(i),H=TK6.hp,tx=H[0]-d[0]*140,ty=H[1]-d[1]*140,a=Math.atan2(d[1],d[0]),go=/^(i1|i2|vt1)$/.test(s.fx),on=s.on&&!(go&&p<.18);L.g.position.set(X6(tx),Y6(ty),0);L.g.rotation.z=-a;L.on(on);C(X6(tx)-Math.cos(a)*.95,Y6(ty)+Math.sin(a)*.95,Math.max(3.0,Y6(ty)+Math.sin(a)*.95+.35));
      const hp=V3(X6(H[0]),Y6(H[1]),0),BB=[],mi=s.fx==='mist',mu=mi?sm(p,.05,.4)*(1-sm(p,.88,1)):0,tip=V3(X6(tx),Y6(ty),0);if(on&&mi)BB.push({P:[tip,hp],op:.9*mu});if(on&&!s.cut){const e=toBottom(H,ref6(i));BB.push({P:[hp,V3(X6(e[0]),Y6(e[1]),0)],q:go?sm(p,.22,.8):1})}B(BB);dt.visible=!!on;dt.position.copy(hp);
      const G0=toBottom(H,d);gh(hp,s.gh&&i>0?V3(X6(G0[0]),Y6(G0[1]),0):null,.5);mc(Math.min(tip.x,hp.x)-.6,Math.max(tip.x,hp.x)+.6,F6+WH+.06,Math.max(tip.y,hp.y)+.3,mu,[tip,hp],t)}else{B([]);dt.visible=false;gh(V3(0),null);mc(0,0,0,0,0)}
     nd.visible=!!s.dk;q.visible=!!s.q;V(s.dk?.55:0)}}};

  /* ═════ 준비물 ═════ */
  const lay=(g,o,k,x,y,z)=>{o.scale.setScalar(k);o.position.set(x||0,y||0,z||0);g.add(o);return o};
  ITEM.dbox=g=>lay(g,darkBox().g,.56);
  ITEM.flash=g=>{const o=torch();o.on(0);const h=G();h.add(o.g);o.g.rotation.z=PI/2;o.g.position.set(.87,.31,0);h.rotation.y=.35;lay(g,h,1.0);contact(g,0,.05,2.3,1.1,.55)};
  ITEM.toys=g=>{[[1,-.05,-.42,.72,.2],[2,-.6,.42,.72,0],[3,.55,.42,.68,-.3]].forEach(a=>{const o=OBJ[a[0]]();o.rotation.y=a[4];lay(g,o,a[3],a[1],0,a[2]);contact(g,a[1],a[2],1.1,1.0,.45)})};
  const sheetP=(h)=>g=>{const s=new T.Shape();s.moveTo(-1,-.7);s.lineTo(1,-.7);s.lineTo(1,.7);s.lineTo(-1,.7);s.closePath();if(h){const c=new T.Path();c.moveTo(-.2,-.2);c.lineTo(-.2,.2);c.lineTo(.2,.2);c.lineTo(.2,-.2);c.closePath();s.holes.push(c)}const e=new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false});e.rotateX(-PI/2);const m=M(g,e,blkP,0,.03,0);m.rotation.y=.08;contact(g,0,.05,2.7,2.0,.5)};
  ITEM.hpaper=sheetP(1);ITEM.bpaper=sheetP(0);
  const gi=k=>g=>{const o=gog(k);o.rotation.x=-.16;lay(g,o,1.0,0,.32,.35);contact(g,0,0,2.2,1.0,.5)};ITEM.sung=gi('sun');ITEM.lgog=gi('las');
  ITEM.coat=g=>lay(g,K.foldCoat(),.82);
  const li=f=>g=>{const l=laser(f);l.on(0);const h=G();h.add(l.g);l.g.position.x=.7;h.rotation.y=.3;lay(g,h,1.35,0,.16,0);contact(g,0,.05,2.4,.8,.55)};ITEM.laser=li(0);ITEM.laserd=li(1);
  ITEM.spray=g=>{lay(g,sprayer().g,.8);contact(g,.05,.05,1.3,1.2,.55)};
  ITEM.water=g=>{const b=beaker({r:.6,h:1.4,liq:tint('#6FBCE6',.42),fill:.72,marks:['50','100','150','200']});g.add(b.g)};
  ITEM.mirror=g=>{const o=G();M(o,box(1.5,1.3,.07),phy('#8FB9CC',{roughness:.2,clearcoat:1}),0,.65,0);M(o,new T.PlaneGeometry(1.42,1.22),phy('#DCEBF2',{metalness:1,roughness:.04,envMapIntensity:1.25}),0,.65,.037,1);o.rotation.x=-.32;o.position.z=-.1;g.add(o);contact(g,0,.1,2.2,1.3,.55)};
  ITEM.mstand=g=>{const s=phy('#7B8791',{roughness:.45,clearcoat:.4});M(g,rbox(1.5,.14,.9,.1),s,0,0,0);[-.14,.14].forEach(z=>M(g,box(1.2,.42,.1),s,0,.34,z));contact(g,0,.05,2.2,1.5,.55)};
  ITEM.wpaper=g=>{M(g,box(1.9,.016,1.4),papT(),0,.02,0).rotation.y=.08;contact(g,0,.05,2.5,1.9,.4)};
  ITEM.shapes=g=>TG.forEach((t,i)=>{const o=G();M(o,rbox(.5,.08,.3,.05),wood('#D9B27C'),0,0,0);M(o,box(.62,.62,.05),std('#FDF2D6',{roughness:.85}),0,.38,0);const m=std('#5B6B78',{roughness:.6});let s;if(t.k==='tri'){s=new T.Shape();s.moveTo(0,.2);s.lineTo(.21,-.17);s.lineTo(-.21,-.17);s.closePath();s=ext(s,.04,.006);s.rotateX(PI/2)}else if(t.k==='sq')s=box(.34,.34,.04);else{s=cyl(.19,.19,.04,36);s.rotateX(PI/2)}M(o,s,m,0,.38,t.k==='tri'?.02:.035);lay(g,o,1.05,(i-1)*.72,0,i===1?.2:-.1);contact(g,(i-1)*.72,i===1?.25:-.05,1,.8,.4)});
  const len=t=>g=>{const o=lensObj(t,1);o.rotation.y=.36;lay(g,o,.44,0,.76,0);contact(g,0,0,1.2,1.2,.45)};ITEM.cvx=len('cv');ITEM.ccv=len('cc');
  ITEM.lstand=g=>{const o=lensStand(LYC);o.rotation.y=.6;lay(g,o,.8)};
  ITEM.tank=g=>lay(g,tank6(),.36,0,0,0);
  ITEM.milk=g=>lay(g,carton6(),.86);
  ITEM.pipet=g=>{const d=dropper();d.mk.visible=false;d.g.rotation.z=PI/2-.06;d.g.rotation.y=0;const h=G();h.add(d.g);d.g.position.set(.75,.1,0);h.rotation.y=.4;lay(g,h,1.15);contact(g,0,.05,2.0,.7,.45)};
  ITEM.rod=g=>{const r=rod(),h=G();r.rotation.z=PI/2;r.position.set(1.4,.06,0);h.add(r);h.rotation.y=.45;lay(g,h,.78);contact(g,0,.05,2.2,.8,.45)};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
