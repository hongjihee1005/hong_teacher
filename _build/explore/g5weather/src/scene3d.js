/* ───────── 입체 실험대: 날씨와 우리 생활 ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 /* 시간 칸: 지금 칸과 바로 앞 칸(처음 볼 때만 앞 칸의 모습에서 바뀌어 감) */
 function tv(key,m,d){const v=tView(key),L=TIMES[key].map(x=>x[0]),i=L.indexOf(v),se=R().seen;if(!v)return{v:'',a:d,b:d};const b=m[v],a=fxi()===v?(se[v]?b:i>0?m[L[i-1]]:d):b;return{v,a,b,h:tLabel(key,v)}}
 const KP=.01053,PX=WB.sx,CX3=(PX-480)*KP;
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),nr=narrow()?1:0,st=r.st;
  if(s.k==='concl')return conclS(no,nr);
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:'gear',on:r.done.gear||f==='gear'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0;
  if(no===1){
   if(id==='put')return{k:'can',at:on,mv:f?'put':'',fx:f};
   if(id==='wipe')return{k:'can',at:1,cl:1,mv:f?'wipe':'',fx:f};
   if(id==='watch'){const w=tv('e1t',MODEL.drops,0);return{k:'can',at:1,d0:w.a,d1:w.b,w0:w.v==='w2'&&w.a===w.b?1:0,w1:w.v==='w2'?1:0,ln:w.v?1:0,head:w.h||'',fx:f,keep:1}}
   if(id==='dab')return{k:'dab',a:sn('dA')||f==='dA'?1:0,b:sn('dB')||f==='dB'?1:0,mv:f==='dA'||f==='dB'?f:'',fx:f};
   return{k:'can',at:1,fx:''}}
  if(no===2){
   if(id==='water')return{k:'jar',wt:on,bk:1,pr:1,mv:f?'water':'',wl:on,fx:f};
   if(id==='smoke')return{k:'jar',wt:1,s0:f?0:on?1:0,s1:on,pr:1,ic:on&&!f?'rest':'',mv:f?'smoke':'',fx:f};
   if(id==='sand')return{k:'jar',wt:1,s0:.9,s1:.9,pr:1,ic:on&&!f?'in':'rest',mv:f?'sand':'',off:on,fx:f};
   if(id==='bag')return{k:'jar',wt:1,s0:.85,s1:on?.8:.85,sb:1,ic:'in',bg:on,mv:f?'bag':'',fx:f};
   if(id==='watch'){const a=tv('e2t',MODEL.smoke,.75),b=tv('e2t',MODEL.fog,0);return{k:'jar',wt:1,s0:a.a,s1:a.b,f0:b.a,f1:b.b,bg:1,cl:1,head:a.h||'',fx:f,keep:1}}
   if(id==='cmp'){const go=f==='set2',two=sn('set2')||go,a=tv('e2c',MODEL.cmpS,MODEL.cmpS.c0),b=tv('e2c',MODEL.cmpF,MODEL.cmpF.c0),c0=!a.v||a.v==='c0';
    if(!two)return{k:'jar',wt:1,f0:1,f1:1,bg:1,fx:''};
    return{k:'jar',wt:1,bg:1,two:1,A0:a.a,A1:a.b,f0:go?1:b.a,f1:b.b,s0:c0?.3:0,s1:c0?.3:0,mv:go?'set2':'',head:a.h||'',fx:f,keep:1}}
   return{k:'jar',wt:1,s0:.75,s1:.75,bg:1,fx:''}}
  const T1={k:'wind',fill:1};
  if(id==='bowls')return{k:'wind',fill:on,mv:f?'bowls':'',nm:on,fx:f};
  if(id==='temp'){const w=UI.mq.cur==='ts'||UI.mq.cur==='tw'?UI.mq.cur:st.tv||'',hl=UI.mq.hl?w:'';return Object.assign(T1,{nm:1,hl,f:w?{x:w==='ts'?CX3:-CX3,y:.62,z:0,w:1.5,h:.98,pit:.1}:null,fx:f,keep:1})}
  if(id==='inbox')return Object.assign(T1,{box:on,nm:1,mv:f?'inbox':'',fx:f});
  if(id==='incense')return Object.assign(T1,{box:1,sp:'side',cy:on,sk:1,mv:f?'incense':'',fx:f});
  if(id==='smoke')return Object.assign(T1,{box:1,sp:'side',cy:1,lt:on,lid:on,sm:on,lg:on&&!f?0:1,mv:f?'smoke':'',fx:f});
  if(id==='mid')return Object.assign(T1,{box:1,sp:on?'mid':'side',cy:1,lt:1,lid:1,sm:1,wide:1,nm:1,mv:f?'mid':'',fx:f});
  if(id==='open'){const w=tv('e3t',MODEL.wind,0),op=st.open||f==='lid'?1:0;return Object.assign(T1,{box:1,sp:'mid',cy:1,lt:1,lid:op?0:1,sm:1,op,w0:w.a,w1:w.b,nm:1,mv:f==='lid'?'lid':'',head:w.h||'',fx:f,keep:1})}
  return Object.assign(T1,{box:1,sp:'mid',cy:1,lt:1,lid:1,sm:1,nm:1,fx:''})}

 const WD={k:'wind',fill:1,box:1,sp:'mid',cy:1,lt:1,sm:1};
 const CONC=[null,{k:'dab',a:1,b:1},{k:'jar',wt:1,bg:1,two:1,A0:0,A1:0,f0:1,f1:1,s0:0,s1:0},Object.assign({},WD,{op:1,w0:1,w1:1,nm:1})];
 /* 결론: 넓은 화면은 오른쪽에 기록 표가 있어 물체를 왼쪽에 [x,y,z,h,물체 폭,pit] */
 const CF=[null,[0,.75,.3,1.85,3.9,.5],[0,1.1,0,1.85,4.3,.2],[0,1.35,0,1.9,4.5,.2]];
 function conclS(no,nr){const c=CF[no],w=Math.max(c[3]*4.4,c[4]*2.45);return Object.assign({},CONC[no],{fx:'',f:nr?{x:c[0],y:c[1],z:c[2],w:c[4],h:c[3],pit:c[5]}:{x:c[0]+w*.56,y:c[1],z:c[2],w,h:c[3],pit:c[5]}})}
 const home=no=>[null,{k:'can',at:1,f:{x:0,y:1.15,z:0,w:4,h:1.95,pit:.28}},{k:'jar',wt:1,bg:1,sb:1,ic:'lie',f:{x:.1,y:1.25,z:0,w:4.4,h:2,pit:.2}},Object.assign({},WD,{lid:1,f:{x:0,y:1.55,z:0,w:5,h:2.3,pit:.2}})][no];
 const W1=(o,f)=>()=>Object.assign({k:'wind',fill:1,ar:1.25,f},o);
 const INTRO={'1put':()=>({k:'can',at:1,mv:'put',fx:'put',p:.62,ar:1.25,f:{x:.1,y:1.5,z:0,w:1.9,h:1.85,pit:.25}}),'1wipe':()=>({k:'can',at:1,cl:1,mv:'wipe',fx:'wipe',p:.42,ar:1.25,f:{x:0,y:1.15,z:0,w:1.9,h:1.6,pit:.25}}),'1watch':()=>({k:'can',at:1,ar:1.25,f:{x:0,y:1.45,z:0,w:1.35,h:1.15,pit:.12}}),'1dab':()=>({k:'dab',a:0,b:0,dry:1,ar:1.25,f:{x:0,y:.8,z:.3,w:3.7,h:2.2,pit:.55}}),
  '2water':()=>({k:'jar',wt:1,ar:1.25,f:{x:0,y:1.1,z:0,w:1.7,h:1.5,pit:.24}}),'2smoke':()=>({k:'jar',wt:1,s0:0,s1:0,mv:'smoke',fx:'smoke',p:.52,ar:1.25,f:{x:0,y:1.6,z:0,w:1.9,h:1.9,pit:.18}}),'2bag':()=>({k:'jar',wt:1,bg:1,ar:1.25,f:{x:0,y:1.3,z:0,w:1.8,h:1.65,pit:.2}}),'2cmp':()=>({k:'jar',wt:1,bg:1,two:1,A0:0,A1:0,ar:1.25,f:{x:0,y:1.25,z:0,w:3.1,h:1.9,pit:.18}}),
  '3bowls':W1({},{x:0,y:.6,z:0,w:3.5,h:1.7,pit:.35}),'3inbox':W1({box:1},{x:0,y:1.45,z:0,w:4.1,h:2.2,pit:.22}),'3mid':W1({box:1,sp:'mid',cy:1,lt:1,lid:1,sm:1},{x:0,y:.95,z:0,w:2.9,h:1.7,pit:.25}),'3open':W1({box:1,sp:'mid',cy:1,lt:1,sm:0,op:1,w0:0,w1:0,mv:'lid',fx:'lid',p:.42},{x:0,y:1.2,z:0,w:2.6,h:1.7,pit:.2})};
 function sheet(no,cap){
  if(no===1)return/종이/.test(cap)?{k:'dab',a:1,b:1,nc:1,ar:2.2,f:{x:0,y:.1,z:.75,w:3.9,h:1.5,pit:.75}}:{k:'can',at:1,d0:1,d1:1,w0:1,w1:1,ln:1,ar:1.9,f:{x:1.1,y:1.15,z:0,w:2.9,h:1.55,pit:.24}};
  if(no===2)return/견주기/.test(cap)?Object.assign({ar:1.7},CONC[2],{f:{x:0,y:1.25,z:0,w:3.2,h:1.8,pit:.16}}):{k:'jar',wt:1,s0:.12,s1:.12,f0:1,f1:1,bg:1,ar:1.5,f:{x:0,y:1.3,z:0,w:2.1,h:1.55,pit:.18}};
  return/움직인/.test(cap)?Object.assign({},CONC[3],{ar:1.8,f:{x:0,y:1.45,z:0,w:3.8,h:2,pit:.18}}):{k:'wind',fill:1,nm:1,ar:2.2,f:{x:0,y:.55,z:.2,w:3.5,h:1.25,pit:.25}}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,canvas,tex,decal,beaker,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,edge,rim,wood,mixc,FF}=K;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,O3=new T.Object3D(),ink=(x,c,z,t,X,Y)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  const clear=(p,ge)=>{M(p,ge,glassIn,0,0,0,1).renderOrder=2;M(p,ge,edge,0,0,0,1).renderOrder=5;const m=M(p,ge,glass,0,0,0,1);m.renderOrder=6;return m};
  const ftag=(p,t,x,y,z,w,rx)=>{const q=G();q.position.set(x,y,z);p.add(q);tag(q,t,0,0,w,rx||0);return q};
  const puffT=tex(canvas(128,128,x=>{const q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.6)');q.addColorStop(.5,'rgba(255,255,255,.24)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}));
  const puffs=(p,n,c,ro)=>[...Array(n)].map(()=>{const m=new T.Sprite(new T.SpriteMaterial({map:puffT,color:c,transparent:true,opacity:0,depthWrite:false}));m.renderOrder=ro;p.add(m);return m});
  const MK={};
  /* ── 실험복 · 보안경 · 면장갑 ── */
  const cotM=std('#F3EFE4',{roughness:.98,bumpMap:K.weave,bumpScale:.9,side:T.DoubleSide}),cufM=std('#E7B64A',{roughness:.95});
  function cotton(s){const o=K.glove(s);o.traverse(m=>{if(m.isMesh)m.material=cotM});const L=o.children;L[L.length-1].material=cufM;return o}
  MK.gear=()=>{const N=['실험복','보안경','면장갑'],g=G(),X=[-2.7,0,2.7],bx=K.carton(g,'실험 안전 용품'),O=N.map((t,i)=>{const o=G();if(!i){const c=K.foldCoat();c.scale.setScalar(1.12);o.add(c)}else if(i===1){const c=K.goggles();c.position.set(0,.3,.35);c.rotation.x=-.16;o.add(c);contact(o,0,0,2.3,1,.5)}else{[1,-1].forEach(s=>{const c=cotton(s);c.rotation.set(-HP,0,-s*.08);c.position.set(s*.52,.12,.35);o.add(c)});contact(o,0,.2,2.3,2.1,.45)}g.add(o);return o}),tg=N.map((t,i)=>tag(g,t,X[i],1.72,1.5,-.8));
   return{g,items:N.map((t,i)=>({x:X[i],y:.2,z:0,w:1.35,h:1.35,pit:.8,n:t,bx:[2.2,.7,2.2,.3]})),noItems:s=>!s.on,fit:s=>s.on?{x:0,y:.1,z:.3,w:4.1,h:1.95,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},pose(s,p){const q=s.on?(s.fx?p:1):0;bx.visible=!s.on;O.forEach((o,i)=>{const u=sm(q,i/3*.62,i/3*.62+.38);o.visible=u>.02;tg[i].visible=u>.05;o.position.set(X[i],(1-ease(u))*2.2,0);o.scale.setScalar(.6+.4*ease(u))})}}};

  /* ── 물방울: 원래 그림과 같은 개수·크기 규칙(d = 0~1). mul = 둘레를 도는 만큼 곱함 ── */
  const PK=.0128,wetM=phy('#EAF6FE',{transparent:true,opacity:.42,roughness:.02,clearcoat:1,envMapIntensity:1.5,depthWrite:false});
  const CR=.64;
  function beads(p,mul,place,zoom){const N=60*mul,m=new T.InstancedMesh(new T.SphereGeometry(1,12,8),wetM,N),S=5*mul,ru=new T.InstancedMesh(new T.CapsuleGeometry(1,1,4,10),wetM,S),tip=new T.InstancedMesh(new T.SphereGeometry(1,12,10),wetM,S);[m,ru,tip].forEach(q=>{q.renderOrder=7;q.frustumCulled=false;p.add(q)});let d0=-1;
   return d=>{if(d===d0)return;d0=d;const n=d>.001?Math.round((14+d*46)*mul):0,r0=(1.3+d*1.9)*PK*(zoom||1),gr=Math.min(1,d/.2);
    for(let i=0;i<N;i++){const k=i<n?r0*(.55+rnd(i,9)*.9)*gr:0;place(O3,rnd(i,7),rnd(i,8));O3.scale.set(k||1e-5,(k||1e-5)*1.08,(k||1e-5)*.6);O3.updateMatrix();m.setMatrixAt(i,O3.matrix)}
    const e=cl((d-.75)/.25);for(let i=0;i<S;i++){const u=(i+.5+rnd(i,5)*.4-.2)/S,y0=.95-rnd(i,6)*.4,L=e*.9*y0,w=.02*(zoom||1);place(O3,u,y0-L/2,1);const hh=O3.H*L;O3.scale.set(e>.02?w:1e-5,e>.02?Math.max(w,hh/3):1e-5,e>.02?w*.55:1e-5);O3.updateMatrix();ru.setMatrixAt(i,O3.matrix);place(O3,u,y0-L,1);const t=e>.02?w*1.8:1e-5;O3.scale.set(t,t*1.2,t*.75);O3.updateMatrix();tip.setMatrixAt(i,O3.matrix)}
    [m,ru,tip].forEach(q=>q.instanceMatrix.needsUpdate=true)}}
  /* ── 음료수 캔 ── */
  const canT=tex(canvas(1024,512,(x,w,h)=>{x.fillStyle='#7D4AA8';x.fillRect(0,0,w,h);const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(255,255,255,.12)');l.addColorStop(1,'rgba(40,10,70,.22)');x.fillStyle=l;x.fillRect(0,0,w,h);
   [w/2,0,w].forEach(X=>{const Y=h*.4,k=1.9;[[0,0,24,'#5A2E82'],[-8,-6,7,'#9B6BC9'],[7,-4,7,'#9B6BC9'],[0,9,7,'#9B6BC9'],[-15,6,6,'#8C5ABC'],[14,8,6,'#8C5ABC']].forEach(a=>{x.fillStyle=a[3];x.beginPath();x.arc(X+a[0]*k*1.25,Y+a[1]*k*1.25,a[2]*k*1.1,0,7);x.fill()});x.strokeStyle='#6DB04A';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(X,Y-48);x.quadraticCurveTo(X+12,Y-70,X+34,Y-64);x.stroke();ink(x,'#FFFFFF',74,'포도',X,h*.72)});x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,h*.045,w,6);x.fillRect(0,h*.93,w,6)}));
  const canM=phy('#FFFFFF',{map:canT,metalness:.25,roughness:.3,clearcoat:.6}),alu=std('#C9D0D6',{metalness:.9,roughness:.3});
  function can(op){const g=G(),b=M(g,new T.CylinderGeometry(CR,CR,1.9,72,1,true,Math.PI),canM,0,1.15,0);b.castShadow=true;
   M(g,lat([[0,.07],[.4,.05],[.47,0],[.52,.02],[.6,.12],[CR,.2]],64),alu);M(g,lat([[CR,2.1],[.6,2.2],[.54,2.28],[.56,2.32],[.54,2.35],[.51,2.32],[.5,2.27],[0,2.27]],64),alu);
   const tb=M(g,ext(rshape(.2,.4,.09),.02,.004),alu,0,2.275,-.1);if(op){const o=M(g,new T.CircleGeometry(.15,28),std('#1B1024'),0,2.276,.28,1);o.rotation.x=-HP;o.scale.set(1,1.15,1)}else{const o=M(g,new T.TorusGeometry(.15,.008,6,28),std('#99A3AC',{metalness:.7,roughness:.4}),0,2.275,.28,1);o.rotation.x=HP}
   contact(g,.06,.03,2.1,2,.65);const sh=g.children[g.children.length-1];return{g,sh}}
  const onCan=(o,u,v)=>{const a=u*6.2832;o.position.set(Math.sin(a)*CR,.24+v*1.82,Math.cos(a)*CR);o.rotation.set(0,a,0);o.H=1.82};
  const cloT=c=>tex(canvas(256,256,(x,w,h)=>{x.fillStyle=c||'#F4F0E6';x.fillRect(0,0,w,h);for(let i=0;i<1500;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,255,255,.35)':'rgba(120,105,75,.13)';x.fillRect(rnd(i,2)*w,rnd(i,3)*h,3,3)}x.fillStyle='#CFC5AE';[.14,.2,.8,.86].forEach(q=>x.fillRect(0,q*h,w,5))}));
  const cloM=std('#EDE8DC',{map:cloT(),roughness:.97,side:T.DoubleSide,envMapIntensity:.7});
  function towel(w,d){const g=G(),ge=rbox(w,.09,d,.1),uv=ge.attributes.uv,q=ge.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,q.getX(i)/w+.5,q.getZ(i)/d+.5);M(g,ge,cloM);const u=M(g,ge,cloM,.02,.085,.01);u.scale.set(.985,1,.985);contact(g,.05,.05,w*1.35,d*1.4,.5);return g}
  const wetT=tex(canvas(256,256,x=>{const q=x.createRadialGradient(128,128,40,128,128,124);q.addColorStop(0,'rgba(70,104,130,.95)');q.addColorStop(.72,'rgba(86,120,146,.8)');q.addColorStop(1,'rgba(86,120,146,0)');x.fillStyle=q;x.fillRect(0,0,256,256)}));
  /* 확대 렌즈 속 캔 표면 */
  function lens(){const g=G(),r=.95,c=M(g,new T.CircleGeometry(r,56),phy('#7D4AA8',{roughness:.35,clearcoat:.5}),0,0,0,1);c.receiveShadow=true;const t=M(g,tor(r+.05,.075),dark,0,0,.03);const z=2.1,b=G();g.add(b);b.position.z=.012;
    const h=cane(g,[.72,-.72,0],[1.28,-1.28,0],.1,phy('#E07A4E',{roughness:.4,clearcoat:.4}));const f=beads(b,1,(o,u,v,run)=>{let x=(u-.5)*1.66,y=(v-.5)*1.66;if(run){x=(u-.5)*1.5;y=(v-.5)*1.5}else{const q=Math.hypot(x,y);if(q>.84){x*=.84/q;y*=.84/q}}o.position.set(x,y,0);o.rotation.set(0,0,0);o.H=1.5},z);return{g,set:f}}
  const dots=(p,a,b,n)=>{const m=std('#FFD15C',{emissive:'#FFD15C',emissiveIntensity:.5}),q=G();for(let i=0;i<n;i++)M(q,sph(.026,10),m,...a.map((v,k)=>LP(v,b[k],i/(n-1))),1);p.add(q);return q};
  MK.can=()=>{const g=G(),C=can(),T1=towel(3.3,2.5),w=M(g,new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({map:wetT,transparent:true,roughness:.25,depthWrite:false}),0,.182,.12,1),f=beads(C.g,3,onCan),L=lens(),dt=G(),c2=M(g,new T.CylinderGeometry(CR+.05,CR+.05,.85,40,1,true,-1.7,3.4),cloM),c2f=towel(1.15,.85);w.rotation.x=-HP;w.renderOrder=2;
   g.add(C.g,T1,L.g,dt,c2f);L.g.position.set(2.45,1.45,.5);dots(dt,[.42,1.35,.62],[1.42,1.42,.55],9);const rg=M(dt,tor(.23,.022),std('#FFD15C',{emissive:'#FFD15C',emissiveIntensity:.5}),.26,1.3,.62,1);rg.rotation.y=.4;const TY=.178;
   return{g,items:[{x:0,y:1.3,z:0,w:1.25,h:1.3,pit:.14,n:'차가운 음료수 캔',bx:[1.4,2.4,1.4,1.35]}],noItems:s=>!!s.fx||!s.at,fit:s=>s.ln?{x:.95,y:1.2,z:0,w:3.7,h:1.62,pit:.24}:s.cl?{x:.35,y:1.2,z:0,w:3.6,h:1.7,pit:.26}:s.mv==='put'||!s.at?{x:.9,y:1.35,z:0,w:4,h:1.85,pit:.27}:{x:0,y:1.2,z:0,w:3.4,h:1.7,pit:.26},
    pose(s,p){const u=s.fx?p:1,pu=s.mv==='put';if(pu)hop(C.g,[3.0,0,-.1],[0,TY,0],cl(u*1.05),.9);else C.g.position.set(s.at?0:3,s.at?TY:0,s.at?0:-.1);C.sh.visible=!pu||u>.93;
     const d=LP(s.d0||0,s.d1||0,sm(u,.05,.95));f(d);L.set(d);L.g.visible=dt.visible=!!s.ln;
     const W=LP(s.w0||0,s.w1||0,sm(u,.35,1));w.visible=W>.01;w.material.opacity=W*.8;const k=1.7+W*.75;w.scale.set(k,k*.9,1);
     const wi=s.mv==='wipe'&&u>.1&&u<.9;c2.visible=wi;c2f.visible=!!s.cl&&!wi;if(wi){const q=(u-.1)/.8;c2.position.set(0,TY+1.15+Math.sin(q*Math.PI*5)*.42,0);c2.rotation.y=Math.sin(q*Math.PI*3)*.7}c2f.position.set(2.55,0,.35);c2f.rotation.y=-.25}}};

  /* ── 흰 종이에 묻히기 ── */
  function blobT(kind){return tex(canvas(512,384,(x,w,h)=>{x.translate(w/2,h/2);x.scale(3.7,3.9);x.translate(-6,-26);x.beginPath();x.moveTo(-46,24);x.bezierCurveTo(-35,5,-17,-2,8,4);x.bezierCurveTo(36,8,49,18,46,36);x.bezierCurveTo(43,55,28,64,2,64);x.bezierCurveTo(-31,64,-47,51,-46,24);x.closePath();
   if(kind==='A'){x.fillStyle='rgba(125,60,152,.9)';x.fill();x.lineWidth=2.4;x.strokeStyle='rgba(90,36,118,.75)';x.stroke()}else{x.fillStyle='rgba(176,204,222,.42)';x.fill();x.lineWidth=2.2;x.strokeStyle='rgba(98,146,176,.85)';x.setLineDash([5,4]);x.stroke()}}))}
  const papM=std('#E9E7E1',{roughness:.95,envMapIntensity:.6});
  function sheetP(kind){const g=G(),m=M(g,box(2.3,.025,1.8),papM,0,.0125,0),b=M(g,new T.PlaneGeometry(1.5,1.12),new T.MeshStandardMaterial({map:blobT(kind),transparent:true,roughness:kind==='A'?.55:.12,depthWrite:false}),0,.03,0,1);b.rotation.x=-HP;b.renderOrder=2;return{g,b}}
  MK.dab=()=>{const g=G(),C=can(1),A=sheetP('A'),B=sheetP('B'),f=beads(C.g,3,onCan),X=2.35,sA=contact(g,-X,.55,3,2.4,.45),sB=contact(g,X,.55,3,2.4,.45),ta=ftag(g,'음료수',-X,.14,1.85,1.35,-.5),tb=ftag(g,'캔 표면의 물방울',X,.14,1.85,2.05,-.5),dr=[0,1,2].map(()=>M(g,sph(.055,14),phy('#7D3C98',{roughness:.1,clearcoat:1}),0,0,0,1));dr.forEach(q=>q.scale.set(1,1.35,1));g.add(C.g,A.g,B.g);
   return{g,items:[{x:-X,y:.1,z:.55,w:1.35,h:1.05,pit:.95,n:'음료수',bx:[2.3,.5,1.9,.1]},{x:X,y:.1,z:.55,w:1.35,h:1.05,pit:.95,n:'캔 표면의 물방울',bx:[2.3,.5,1.9,.1]}],noItems:s=>!!s.fx||!(s.a&&s.b),fit:()=>({x:0,y:.9,z:.35,w:4.3,h:1.8,pit:.5}),
    pose(s,p){const go=s.mv==='dA',gb=s.mv==='dB';f(s.dry?0:1);ta.visible=tb.visible=!s.nc;C.g.visible=!s.nc;A.g.position.set(-X,0,.55);
     /* 음료수: 캔을 기울여 몇 방울 떨어뜨림 */
     const t=go?sm(p,.0,.3)*(1-sm(p,.72,1)):0;C.g.position.set(LP(0,-1.05,t),t*1.75,LP(-.2,.4,t));C.g.rotation.z=t*1.95;C.sh.visible=t<.03;
     dr.forEach((q,i)=>{const e=(p-.34-i*.1)/.14;q.visible=go&&e>0&&e<1;q.position.set(-X-.02+i*.05,LP(.95,.06,e*e),.55)});const a=s.a?(go?sm(p,.46,.74):1):0;A.b.visible=a>.01;A.b.scale.setScalar(.25+.75*a);A.b.material.opacity=Math.min(1,a*2);
     /* 캔 표면의 물방울: 종이를 캔에 댔다가 내려놓음 */
     const e=gb?sm(p,0,.38)*(1-sm(p,.58,1)):0;B.g.position.set(LP(X,.0+CR+.07,e),LP(0,1.25,e),LP(.55,-.15,e));B.g.rotation.set(0,0,e*HP);sB.visible=e<.05;const b=s.b?(gb?sm(p,.4,.56):1):0;B.b.visible=b>.01;B.b.scale.setScalar(.6+.4*b);B.b.material.opacity=b;sA.visible=true}}};

  /* ── 집기병 ── */
  const JH=1.95,JR3=.74,JN=.5,WL=.27;
  const wtM=phy('#8FC8EA',{transparent:true,opacity:.55,roughness:.05,clearcoat:.8,depthWrite:false}),wsM=phy('#C6E5F6',{transparent:true,opacity:.5,roughness:.05,clearcoat:1,depthWrite:false});
  function gjar(){const g=G();clear(g,lat([[0,.08],[.52,.06],[.65,.0],[.72,.05],[JR3,.14],[JR3,1.4],[.72,1.5],[.65,1.6],[.56,1.68],[JN,1.74],[JN,JH-.06],[.59,JH-.06],[.61,JH-.03],[.6,JH],[JN-.01,JH]],64));const t=M(g,tor(.6,.02),rim,0,JH-.03,0,1);t.rotation.x=HP;const b=M(g,tor(.66,.014),rim,0,.03,0,1);b.rotation.x=HP;contact(g,.05,.02,2.4,2.3,.6);const sh=g.children[g.children.length-1];
   const w=G();g.add(w);M(w,cyl(JR3-.03,JR3-.05,1,48),wtM,0,.5,0,1).renderOrder=3;const s=M(w,new T.CircleGeometry(JR3-.03,48),wsM,0,1.005,0,1);s.rotation.x=-HP;s.renderOrder=4;w.position.y=.075;
   /* 향 연기(회색)와 뿌연 모습(흰색) */
   const cloud=tex(canvas(512,256,(x,W,H)=>{x.fillStyle='rgba(255,255,255,.62)';x.fillRect(0,0,W,H);for(let i=0;i<70;i++){const X=rnd(i,21)*W,Y=rnd(i,22)*H,r=24+rnd(i,23)*46;[0,-W,W].forEach(o=>{const q=x.createRadialGradient(X+o,Y,2,X+o,Y,r);q.addColorStop(0,'rgba(255,255,255,.32)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(X+o-r,Y-r,r*2,r*2)})}}));
   const V=(c,r)=>{const ge=lat([[r*.98,0],[r,.1],[r,1.12],[r*.96,1.24],[r*.86,1.34],[JN-.04,1.47],[JN-.05,1.66]],48),m=new T.MeshBasicMaterial({map:cloud,color:c,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}),o=M(g,ge,m,0,.29,0,1);o.renderOrder=3.5;return o},sv=V('#9AA3AB',JR3-.06),fv=V('#F3F7FA',JR3-.045),pf=puffs(g,14,'#B4BCC3',4),ff=puffs(g,14,'#FFFFFF',4);
   return{g,sh,water(v){w.visible=v>.01;w.scale.y=Math.max(.01,v*(WL-.02))},air(s,f,t){sv.visible=s>.01;sv.material.opacity=s*.42;sv.rotation.y=(t||0)*.00012;fv.visible=f>.01;fv.material.opacity=f*.86;fv.rotation.y=-(t||0)*.0001;
    pf.forEach((m,i)=>{const a=rnd(i,41)*6.28+(t||0)*.0002*(i%2?1:-1),r=rnd(i,43)*.42,k=.42+rnd(i,44)*.3;m.visible=s>.02;m.position.set(Math.cos(a)*r,.55+rnd(i,42)*.95+Math.sin((t||0)*.0008+i)*.04,Math.sin(a)*r);m.scale.set(k,k*.85,1);m.material.opacity=s*.55});
    ff.forEach((m,i)=>{const a=rnd(i,51)*6.28-(t||0)*.00016*(i%2?1:-1),r=rnd(i,53)*.4,k=.45+rnd(i,54)*.3;m.visible=f>.02;m.position.set(Math.cos(a)*r,.5+rnd(i,52)*1.0,Math.sin(a)*r);m.scale.set(k*1.2,k*.75,1);m.material.opacity=f*.4})}}}
  /* 얼음을 넣은 지퍼 백 */
  const iceM=phy('#F4FBFF',{roughness:.1,transparent:true,opacity:.78,clearcoat:1,envMapIntensity:1.3}),iceG=rbox(.32,.27,.3,.06),bagM=phy('#D4ECF8',{transparent:true,opacity:.34,roughness:.08,clearcoat:1,depthWrite:false,envMapIntensity:1.5});
  function zbag(ice){const g=G(),b=M(g,K.lump(1.12,.24,.74,.62,.03,4),bagM,0,.24,0,1);b.renderOrder=8;b.castShadow=true;M(g,box(1.94,.035,.05),phy('#3F86B4',{roughness:.35,clearcoat:.5}),0,.47,-.5);const fl=M(g,box(1.98,.16,.012),bagM,0,.55,-.52,1);fl.renderOrder=8;
   if(ice)[[-.72,-.2,.3],[-.35,.22,1],[-.02,-.22,.6],[.32,.18,.1],[.7,-.12,1.2],[-.72,.3,.8],[.68,.36,.5],[.02,.42,.2],[-.38,-.45,1.4],[.4,-.45,.9]].forEach((a,i)=>{const m=M(g,iceG,iceM,a[0],.12+rnd(i,3)*.08,a[1]*.9,1);m.rotation.set(rnd(i,5)*.5-.25,a[2],rnd(i,7)*.4-.2);m.renderOrder=6});return g}
  const inM=std('#8A5A2B',{roughness:.9}),inB=std('#5B3A1C',{roughness:.9}),emM=std('#E8492E',{emissive:'#FF4A1E',emissiveIntensity:1.1});
  /* 향: 원점은 손잡이 끝, 위로 섬 */
  function incense(){const g=G();M(g,cyl(.026,.026,1.35,12),inM,0,.68,0);M(g,cyl(.032,.032,.45,12),inB,0,.225,0);const e=M(g,sph(.042,14),emM,0,1.36,0,1);return{g,lit:v=>{e.visible=!!v}}}
  /* 점화기: 앞끝(불 나오는 곳)이 원점, 몸통은 +x */
  function lighter(){const g=G(),r=phy('#E06C3C',{roughness:.35,clearcoat:.6});const a=M(g,cyl(.045,.055,.62,20),steel,.31,0,0);a.rotation.z=HP;const b=M(g,rbox(1.0,.2,.2,.08),r,1.08,-.1,0);const t=M(g,tor(.12,.025),phy('#A84A24',{roughness:.5}),.85,-.16,0);t.scale.set(1.1,.8,1);
   const f=G();g.add(f);const F=(c,k,o)=>{const m=M(f,lat([[0,0],[.045,.03],[.06,.09],[.04,.18],[.012,.27],[0,.3]],20),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}),0,-.01,0,1);m.scale.setScalar(k);m.renderOrder=9;return m};F('#FF9A2E',1.15,.75);F('#FFE27A',.7,.95);return{g,fire:v=>{f.visible=!!v}}}
  function sandbox(){const g=G(),w=wood('#B98E5E');[[0,.25,.62,1.9,.5,.07],[0,.25,-.62,1.9,.5,.07],[.92,.25,0,.07,.5,1.2],[-.92,.25,0,.07,.5,1.2],[0,.03,0,1.84,.06,1.2]].forEach(a=>M(g,box(a[3],a[4],a[5]),w,a[0],a[1],a[2]));const ge=new T.PlaneGeometry(1.8,1.2,24,16),q=ge.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,.03*Math.sin(q.getX(i)*4+1)*Math.cos(q.getY(i)*5)+rnd(i,2)*.012);ge.computeVertexNormals();const s=M(g,ge,sandM,0,.4,0);s.rotation.x=-HP;contact(g,.06,.04,2.7,2,.55);return g}
  const sandT=tex(canvas(256,256,(x,w,h)=>{x.fillStyle='#D9B77A';x.fillRect(0,0,w,h);for(let i=0;i<5200;i++){x.fillStyle=['rgba(120,84,36,.4)','rgba(255,238,200,.5)','rgba(176,138,85,.55)'][i%3];x.fillRect(rnd(i,1)*w,rnd(i,2)*h,2,2)}})),sandM=std('#FFFFFF',{map:sandT,roughness:1,envMapIntensity:.7});
  const wisp=(g,n)=>{const P=puffs(g,n,'#D3D9DE',11);return(on,x,y,z,t,h)=>P.forEach((m,i)=>{m.visible=!!on;if(!on)return;const u=((t||0)*.00028+i/n)%1;m.position.set(x+Math.sin(u*7+(t||0)*.0006)*.09*u,y+u*(h||.8),z);const k=.07+u*.22;m.scale.set(k,k*1.3,1);m.material.opacity=Math.sin(u*Math.PI)*.75})};
  MK.jar=()=>{const g=G(),J=gjar(),J2=gjar(),lid=M(G(),cyl(.72,.72,.05,48),phy('#9AA6B2',{roughness:.3,clearcoat:.5}),0,JH+.03,0),Z=zbag(1),I=incense(),L=lighter(),S=sandbox(),bw=phy('#8FC8EA',{transparent:true,opacity:.55,roughness:.05,clearcoat:.8,depthWrite:false}),B=beaker({r:.6,h:1.35,liq:bw,fill:.55}),st=M(g,cyl(.045,.035,1,14),bw,0,1,0,1),wp=wisp(g,9),zsh=contact(g,0,0,3,2.2,.5),lsh=contact(g,0,0,2,.7,.4),t0=ftag(g,'미지근한 물 35 °C',0,.1,1.6,2.2,-.4),tA=ftag(g,'향 연기만 넣음',0,.1,1.75,1.8,-.4),tB=ftag(g,'물 · 향 연기 · 얼음',0,.1,1.75,2.1,-.4),tS=ftag(g,'향불 끔',2.55,.14,1.2,1.2,-.4);J2.g.add(lid);g.add(J.g,J2.g,Z,I.g,L.g,S,B.g);
   const SX=2.55,RE=[SX-.55,.56,.25],BZ=[-2.55,0,.25],BB=[-2.6,0,-.1],LG=[-2.9,.2,.95];
   return{g,items:[],live:s=>!!(s.s1||s.f1||s.A1||s.ic==='rest'||s.mv==='smoke'),fit:s=>s.two?{x:0,y:1.12,z:0,w:3.6,h:1.72,pit:.26}:s.cl?{x:0,y:1.3,z:0,w:2.4,h:1.6,pit:.18}:s.mv==='smoke'?{x:.2,y:1.75,z:0,w:4.1,h:2.15,pit:.2}:s.pr||s.sb||s.bk?{x:0,y:1.32,z:0,w:4.1,h:1.8,pit:.24}:{x:0,y:1.3,z:0,w:3,h:1.65,pit:.2},
    pose(s,p,t){const u=s.fx?p:1,m=s.mv||'';t=t||900;
     const X=s.two?(m==='set2'?LP(0,1.65,sm(u,0,.45)):1.65):0;J.g.position.x=X;J2.g.visible=!!s.two;const xa=m==='set2'?LP(-6,-1.65,sm(u,.2,.95)):-1.65;J2.g.position.x=xa;J2.water(0);J2.air(LP(s.A0||0,s.A1||0,sm(u,.05,.95)),0,t);tA.visible=tB.visible=!!s.two&&(m!=='set2'||u>.95);tA.position.x=xa;tB.position.x=X;
     J.water(s.wt?(m==='water'?sm(u,.32,.66):1):0);const sk=m==='smoke'?LP(0,1,sm(u,.42,.7)):LP(s.s0||0,s.s1||0,sm(u,.05,.95)),fg=LP(s.f0||0,s.f1||0,sm(u,.05,.95));J.air(sk,fg,t+(X?700:0));
     /* 미지근한 물 붓기 */
     B.g.visible=!!s.bk;t0.visible=!!s.wl&&(m!=='water'||u>.9);if(s.bk){const w=m==='water'?sm(u,0,.28)*(1-sm(u,.7,1)):0;B.g.position.set(LP(BB[0],-1.25,w),w*2.25,LP(BB[2],0,w));B.g.rotation.z=-w*1.18;B.level(m==='water'?.55-.2*sm(u,.32,.66):s.wt?.35:.55);st.visible=m==='water'&&u>.31&&u<.68;st.position.set(-.12,1.3,0);st.scale.y=2}else st.visible=false;
     /* 모래 상자·점화기·향 */
     S.visible=!!(s.pr||s.sb);S.position.set(SX,0,0);L.g.visible=!!s.pr||m==='smoke';I.g.visible=!!(s.pr||s.sb||m==='smoke');L.g.rotation.set(0,0,0);L.g.position.set(...LG);L.fire(0);lsh.visible=!!s.pr&&m!=='smoke';lsh.position.set(-2.1,.006,1.0);I.lit(0);wp(0);tS.visible=!!s.off&&(m!=='sand'||u>.8);
     let ti=null;const tip=()=>{I.g.updateMatrix();return new T.Vector3(0,1.36,0).applyMatrix4(I.g.matrix)};
     const lie=()=>{I.g.position.set(-2.75,.03,.55);I.g.rotation.set(0,0,-HP)},rest=()=>{I.g.position.set(RE[0]-.75,RE[1]-.0,RE[2]);I.g.rotation.set(0,0,-HP+.02)},inn=()=>{I.g.position.set(SX+.42,1.42,.1);I.g.rotation.set(0,0,Math.PI-.38)};
     if(s.sb&&s.ic==='lie')lie();
     else if(m==='smoke'){/* 켜기 → 병 속에 잠시 → 모래 상자 위 */
      const a=sm(u,0,.16),d=sm(u,.38,.5)*(1-sm(u,.64,.76)),z=sm(u,.8,1),lt=u>.27;I.g.rotation.set(0,0,LP(LP(-HP,-Math.PI+.35,a),-Math.PI,sm(u,.3,.42)));I.g.position.set(LP(LP(-2.75,-1.75,a),0,sm(u,.3,.42)),LP(.03,2.0,a)+sm(u,.28,.4)*1.15-d*.82,LP(.55,0,a));
      if(z>0){const P=I.g.position;I.g.position.set(LP(P.x,RE[0]-.75,z),LP(P.y,RE[1],z)+Math.sin(z*3.14)*.3,LP(P.z,RE[2],z));I.g.rotation.z=LP(-Math.PI,-HP+.02,z)}
      I.lit(lt);ti=lt?tip():null;const la=sm(u,.05,.18)*(1-sm(u,.28,.4)),q=tip();if(la>0){L.g.position.set(LP(LG[0],q.x-.04,la),LP(LG[1],q.y-.22,la),LP(LG[2],q.z+.02,la));L.g.rotation.y=Math.PI*la}L.fire(u>.17&&u<.29)}
     else if(m==='sand'){rest();const a=sm(u,0,.45),b=sm(u,.5,.75);I.g.position.set(LP(RE[0]-.75,SX+.42,a),LP(LP(RE[1],2.05,a),1.42,b),LP(RE[2],.1,a));I.g.rotation.z=LP(-HP+.02,-Math.PI-.38,a);const li=u<.68;I.lit(li);ti=li?tip():null}
     else if(s.ic==='rest'){rest();I.lit(1);ti=tip()}else if(s.ic==='in'){inn()}else lie();
     if(ti)wp(1,ti.x,ti.y+.03,ti.z,t,.85);
     /* 얼음 지퍼 백 */
     Z.visible=!!(s.bg||m==='bag'||(s.sb&&!s.bg));if(m==='bag')hop(Z,BZ,[X,JH-.03,0],cl(u*1.05),.75);else if(s.bg)Z.position.set(X,JH-.03,0);else Z.position.set(...BZ);zsh.visible=Z.visible&&Z.position.y<.05;zsh.position.set(Z.position.x,.006,Z.position.z)}}};

  /* ── 바람 모형 ── */
  const BX=-CX3,BR=1.08,BH=1.22,mx=(px,py)=>[(px-480)*KP,(432-py)*KP];
  const LCDV=LCD.map(String),lcC={};
  const lcT=(v,hl)=>{const k=v+'|'+(hl?1:0);return lcC[k]||(lcC[k]=tex(canvas(1536,256,(x,w,h)=>{x.fillStyle='#1B1F24';x.fillRect(0,0,w,h);x.strokeStyle=hl?'#F3C623':'#4A525C';x.lineWidth=hl?30:12;x.strokeRect(x.lineWidth/2,x.lineWidth/2,w-x.lineWidth,h-x.lineWidth);const cw=(w-90)/LCDV.length;LCDV.forEach((t,i)=>{const on=t===v,X=45+i*cw;if(on){x.fillStyle='#3FD27A';x.beginPath();x.roundRect(X+6,38,cw-12,h-76,18);x.fill()}ink(x,on?'#0B2414':'#6B757F',on?108:92,t,X+cw/2,h*.53)})})))};
  function strip(R0,R1,H){const m=new T.MeshStandardMaterial({map:lcT('',0),roughness:.4,emissive:'#FFFFFF',emissiveMap:lcT('',0),emissiveIntensity:.4,side:T.DoubleSide}),o=new T.Mesh(new T.CylinderGeometry(R1,R0,H,40,1,true,-.86,1.72),m);let k='';return{o,set(v,hl){const q=v+hl;if(q===k)return;k=q;m.map=m.emissiveMap=lcT(v,hl);m.needsUpdate=true}}}
  const rAt=y=>.96+.12*cl((y-.2)/1);
  function bowl(kind){const g=G();clear(g,lat([[0,.05],[.82,.05],[.86,.0],[.92,.02],[.95,.1],[rAt(.2),.2],[BR,BH-.03],[BR+.03,BH],[BR-.02,BH]],64));const t=M(g,tor(BR+.01,.02),rim,0,BH,0,1);t.rotation.x=HP;contact(g,.06,.04,3.1,2.9,.6);
   const f=G();g.add(f);f.position.y=.07;let top;const H=.92;if(kind==='s'){const ge=lat([[0,0],[.86,0],[.9,.06],[.925,.16],[1.02,H-.03],[.98,H],[.6,H+.035],[.3,H+.02],[0,H+.04]],56),u=ge.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*5,u.getY(i)*1.4);sandT.wrapS=sandT.wrapT=T.RepeatWrapping;M(f,ge,sandM)}else{M(f,lat([[0,0],[.86,0],[.9,.06],[.92,.16],[1.02,H]],56),wtM,0,0,0,1).renderOrder=3;top=M(f,new T.CircleGeometry(1.02,48),wsM,0,H,0,1);top.rotation.x=-HP;top.renderOrder=4;const r=M(f,tor(1.02,.012),phy('#4E9CCB',{transparent:true,opacity:.85}),0,H,0,1);r.rotation.x=HP;r.renderOrder=4}
   const L=strip(rAt(.27)-.0-.012,rAt(.61)-.012,.34);L.o.position.y=.44;L.o.renderOrder=3.6;g.add(L.o);return{g,L,fill(v){f.visible=v>.01;f.scale.y=Math.max(.02,v)}}}
  const glPl=phy('#CFE3EE',{transparent:true,opacity:.1,roughness:.04,clearcoat:1,depthWrite:false,envMapIntensity:1.2,side:T.DoubleSide}),frm=phy('#C9DCE7',{roughness:.12,transparent:true,opacity:.75,clearcoat:1});
  function tbox(W,H,D,r){const g=G(),q=r||.045;M(g,box(W,H,.05),std('#161B22',{roughness:.75,envMapIntensity:.35}),0,H/2,-D/2);M(g,box(W,.03,D),glPl,0,H,0,1).renderOrder=8;[-1,1].forEach(s=>M(g,box(.03,H,D),glPl,s*W/2,H/2,0,1).renderOrder=8);M(g,new T.PlaneGeometry(W,H),glPl,0,H/2,D/2,1).renderOrder=12;
   const E=(w,h,d,x,y,z)=>{M(g,box(w,h,d),frm,x,y,z,1).renderOrder=13};[0,H].forEach(y=>[-1,1].forEach(s=>{E(W+q,q,q,0,y||q/2,s*D/2);E(q,q,D,s*W/2,y||q/2,0)}));[-1,1].forEach(a=>[-1,1].forEach(b=>E(q,H,q,a*W/2,H/2,b*D/2)));return g}
  /* 작은 그릇·고무찰흙과 향·뚜껑 */
  const SR=.55,SH2=.66;
  function clay(){const g=G(),c=M(g,sph(.3,28),std('#7F8C8D',{roughness:.85}),0,.06,0);c.scale.set(1,.42,1);const E=[];[-.13,0,.13].forEach((d,i)=>{M(g,cyl(.02,.02,.34,10),inM,d,.3,i%2?.05:-.03);E.push(M(g,sph(.033,12),emM,d,.475,i%2?.05:-.03,1))});return{g,lit:v=>E.forEach(e=>e.visible=!!v)}}
  function lidO(){const g=G(),m=phy('#AAB7C4',{roughness:.3,clearcoat:.5});M(g,cyl(.62,.62,.06,48),m,0,.03,0);M(g,cyl(.07,.09,.1,20),phy('#6E7A86',{roughness:.4}),0,.11,0);return g}
  function sbowl(){const g=G();clear(g,lat([[0,.04],[.42,.04],[.46,0],[.49,.03],[.5,.1],[SR,SH2-.02],[SR+.02,SH2],[SR-.02,SH2]],48));const t=M(g,tor(SR+.01,.014),rim,0,SH2,0,1);t.rotation.x=HP;contact(g,.03,.02,1.6,1.5,.5);const sh=g.children[g.children.length-1],C=clay();C.g.position.y=.05;g.add(C.g);const P=puffs(g,9,'#DDE2E6',4);
   return{g,sh,C,smoke(v,t){P.forEach((m,i)=>{m.visible=v>.02;const a=rnd(i,31)*6.28+t*.0003,r=rnd(i,32)*.26,k=.38+rnd(i,33)*.2;m.position.set(Math.cos(a)*r,.24+rnd(i,34)*.28,Math.sin(a)*r);m.scale.set(k,k*.8,1);m.material.opacity=v*.8})}}}
  /* 향 연기의 길: 원래 그림의 점(SMK) */
  const PTH=new T.CatmullRomCurve3(SMK.map(q=>{const a=mx(q[0],q[1]);return new T.Vector3(a[0],a[1],.12)}));
  MK.wind=()=>{const g=G(),A=bowl('s'),B=bowl('w'),X=tbox(6.9,3.1,3.4),Sb=sbowl(),L=lidO(),lg=lighter(),bk=beaker({r:.6,h:1.35,liq:wtM,fill:.75}),st=M(g,cyl(.05,.04,1,14),wtM,0,1,0,1),gr=[...Array(26)].map((_,i)=>M(g,sph(.022,6),std('#D9B77A',{roughness:1}),0,0,0,1)),N=46,F=puffs(g,N,'#DCE1E6',11),wp=wisp(g,8),cs=contact(g,0,0,1,1,.45),tn=[ftag(g,'모래',-BX,.16,2.05,1.0,-.35),ftag(g,'따뜻한 물',BX,.16,2.05,1.45,-.35)];
   A.g.position.x=-BX;B.g.position.x=BX;g.add(A.g,B.g,X,Sb.g,L,lg.g,bk.g);const SPa=[7,0,.6],SPw=[4.75,0,.6],CP=[8.45,0,.75],v3=new T.Vector3();
   return{g,items:[{x:-BX,y:.6,z:.2,w:1.4,h:.95,pit:.1,n:'모래',bx:[2.2,1.3,2.2,.65]},{x:BX,y:.6,z:.2,w:1.4,h:.95,pit:.1,n:'따뜻한 물',bx:[2.2,1.3,2.2,.65]}],noItems:s=>!!s.fx||!s.fill||!!s.f||s.sp==='side',live:s=>!!(s.w1||s.lt),
    fit:s=>s.sp==='side'&&!s.wide?{x:s.lg||s.lt?7.45:7.15,y:.78,z:.5,w:s.lg||s.lt?2.75:2.5,h:1.12,pit:.26}:s.wide&&(s.sp==='side'||s.mv==='mid')?{x:.95,y:1.55,z:0,w:5.4,h:2.15,pit:.22}:s.box?{x:0,y:1.45,z:0,w:4.3,h:s.op?1.9:2.05,pit:.2}:{x:0,y:.75,z:.2,w:3.9,h:1.45,pit:.3},
    pose(s,p,t){const u=s.fx?p:1,m=s.mv||'',bo=m==='bowls',SP=s.wide?SPw:SPa;t=t||900;
     const l=s.fill?(bo?sm(u,0,.28):1):0;[A,B].forEach((q,i)=>{q.L.o.visible=l>.02;q.L.o.position.y=.44+(1-l)*1.3;q.L.o.rotation.y=(i?-1:1)*(s.f&&s.hl!=null&&!s.box&&!s.ar?0:.27);q.L.set(bo&&u<.92?'':i?MODEL.waterT:MODEL.sandT,s.hl===(i?'tw':'ts')?1:0)});
     const fa=s.fill?(bo?sm(u,.32,.6):1):0,fb=s.fill?(bo?sm(u,.62,.88):1):0;A.fill(fa);B.fill(fb);gr.forEach((q,i)=>{const e=(u*9+i*.37)%1;q.visible=bo&&u>.3&&u<.6;q.position.set(-BX+(rnd(i,1)-.5)*.35,LP(2.2,.1+fa*.9,e),(rnd(i,2)-.5)*.35)});
     const w=bo?sm(u,.5,.64)*(1-sm(u,.88,1)):0;bk.g.visible=bo&&w>.02;bk.g.position.set(LP(4.6,BX+1.25,w),w*1.55,0);bk.g.rotation.z=w*1.2;bk.level(.75-.5*fb);st.visible=bo&&u>.63&&u<.88;st.position.set(BX+.08,1.1,0);st.scale.y=1.7;
     const b=s.box?(m==='inbox'?u:1):0;X.visible=b>.01&&!(s.sp==='side'&&!s.wide);A.g.visible=B.g.visible=!(s.sp==='side'&&!s.wide);let up=0;if(m==='mid')up=sm(u,0,.24)*(1-sm(u,.72,1))*1.15;X.position.set(0,m==='inbox'?1.75*(1-sm(u,.5,.98)):up,m==='inbox'?-2.6*(1-sm(u,0,.5)):0);tn.forEach(q=>q.visible=!!s.nm&&(!bo||u>.92));
     /* 작은 그릇 */
     Sb.g.visible=!!s.sp;const mid=s.sp==='mid';if(m==='mid'){const e=sm(u,.2,.74);Sb.g.position.set(LP(SP[0],0,e),Math.sin(e*3.14)*.12,LP(SP[2],0,e))}else Sb.g.position.set(...(mid?[0,0,0]:SP));Sb.sh.visible=true;
     const C=Sb.C.g;cs.visible=false;C.visible=!!(s.cy||s.sk);if(s.sk){const from=[CP[0]-SP[0],0,CP[2]-SP[2]];if(m==='incense')hop(C,from,[0,.05,0],cl(u*1.05),1.0);else C.position.set(...(s.cy?[0,.05,0]:from));if(C.position.y<.02&&!s.cy){cs.visible=true;cs.position.set(CP[0],.006,CP[2])}}else C.position.set(0,.05,0);
     const li=s.lt?(m==='smoke'?(u>.24?1:0):1):0;Sb.C.lit(li);const sm1=s.sm&&!s.op?(m==='smoke'?sm(u,.34,.9):1):0;Sb.smoke(s.op?.45*(m==='lid'?1.6-.6*u:1):sm1,t);
     /* 점화기 */
     lg.g.visible=!!s.lg;if(s.lg){const a=m==='smoke'?sm(u,0,.16)*(1-sm(u,.3,.48)):0;lg.g.position.set(LP(8.25,SP[0]+.16,a),LP(.2,.36,a)+Math.sin(a*3.14)*.35,LP(.95,SP[2]+.02,a));lg.g.rotation.z=a*.95;lg.fire(m==='smoke'&&u>.12&&u<.34)}
     /* 뚜껑 */
     L.visible=!!s.sp&&(!!s.lid||!!s.op||(s.lg&&!s.lid));const P=Sb.g.position;L.rotation.set(0,0,0);if(s.op){const e=m==='lid'?sm(u,0,1):1;hop(L,[0,SH2,0],[0,.02,1.02],m==='lid'?u:1,.85);if(e<1)L.rotation.x=Math.sin(e*3.14)*.3}else if(m==='smoke'){const e=sm(u,.42,.62),c=sm(u,.84,.98);L.position.set(LP(SP[0]-1.35,P.x-.16*(1-c),e),LP(.02,SH2+.14*(1-c),e)+Math.sin(e*3.14)*.6,P.z);L.rotation.z=e*(1-c)*.24}else if(s.lid)L.position.set(P.x,P.y+SH2,P.z);else L.position.set(SP[0]-1.35,.02,P.z);
     wp(li&&m==='smoke'&&u<.62,P.x,P.y+.52,P.z,t,.8);
     /* 향 연기의 움직임 */
     const e=s.op?LP(s.w0||0,s.w1||0,sm(u,.03,.97)):0,W=Math.max(e,m==='lid'?.04*u:.05);F.forEach((q,i)=>{q.visible=!!s.op;if(!s.op)return;const f0=(i/N+t*.00006)%1,k=f0*W;PTH.getPoint(k,v3);const j=.1+k*.12;q.position.set(v3.x+(rnd(i,72)-.5)*j,v3.y+(rnd(i,73)-.5)*j*1.3,v3.z+(rnd(i,74)-.5)*.35);const r=(14+k*16+rnd(i,71)*6)*KP*2.9;q.scale.set(r,r*.85,1);q.material.opacity=(.78-k*.3)*Math.min(1,f0*8+.2)*Math.min(1,(1-f0)*5)})}}};

  const sc=(g,k)=>{g.scale.setScalar(k);return g};
  const ITEM={
   can(g){const c=can();g.add(sc(c.g,.68))},
   towel(g){g.add(sc(towel(2,1.5),.95))},
   wpaper(g){const c=M(g,box(1.35,.02,1.75),papM,0,.02,0);c.rotation.y=.06;const d=M(g,box(1.35,.02,1.75),papM,.05,.045,.03);d.rotation.y=-.05;contact(g,.05,.05,2,2.3,.45)},
   gear(g){const c=K.foldCoat();at(c,-.35,0,-.1,.62);const o=K.goggles();at(o,.55,.22,-.35,.55);o.rotation.x=-.16;const h=cotton(1);at(h,.62,.08,.6,.62);h.rotation.set(-HP,0,-.2);g.add(c,o,h);contact(g,.55,-.4,1.2,.6,.4);contact(g,.62,.55,.8,1,.4)},
   jar(g){const j=gjar();j.water(0);j.air(0,0,0);g.add(sc(j.g,.76))},
   lwater(g){g.add(beaker({r:.6,h:1.35,liq:wtM,fill:.6}).g)},
   wwater(g){g.add(beaker({r:.6,h:1.35,liq:wtM,fill:.7}).g)},
   incense(g){[-.16,.0,.17].forEach((z,i)=>{const o=incense();o.lit(0);o.g.rotation.set(0,.1*(i-1),-HP);o.g.position.set(-.68,.035,z);g.add(o.g)});contact(g,0,.02,1.8,.8,.4)},
   lighter(g){const l=lighter();l.fire(0);l.g.position.set(-.78,.2,0);g.add(l.g);contact(g,.1,0,2,.7,.45)},
   ice(g){[[-.35,.1,.2],[.1,-.25,.9],[.42,.2,.5],[-.02,.38,1.3]].forEach((a,i)=>{const m=M(g,iceG,iceM,a[0],0,a[1]);m.rotation.y=a[2];m.scale.setScalar(1.25)});contact(g,.05,.1,1.6,1.4,.45)},
   zbag(g){const m=M(g,rbox(1.7,.05,1.25,.08),bagM,0,.01,0);m.renderOrder=4;M(g,box(1.62,.04,.06),phy('#3F86B4',{roughness:.35,clearcoat:.5}),0,.06,-.48);M(g,box(1.62,.02,.02),phy('#8FC3E0',{roughness:.35}),0,.06,-.38,1);contact(g,.03,.04,2.2,1.7,.4)},
   sandbox(g){g.add(sc(sandbox(),.9))},
   tbox(g){g.add(tbox(1.9,1.25,1,.05));contact(g,.05,.05,2.6,1.7,.5)},
   bowls(g){[-.52,.52].forEach(x=>{const b=bowl('w');b.fill(0);b.L.o.visible=false;b.g.position.set(x,0,0);g.add(sc(b.g,.46))})},
   lcd(g){[-.3,.3].forEach(z=>{const m=M(g,box(1.75,.03,.36),[0,1,2,3,4,5].map(i=>i===2?new T.MeshStandardMaterial({map:lcT('',0),roughness:.4,emissive:'#FFFFFF',emissiveMap:lcT('',0),emissiveIntensity:.35}):dark),0,.02,z)});contact(g,.03,.03,2.3,1.4,.45)},
   sand(g){const m=M(g,lat([[.86,0],[.78,.08],[.5,.36],[.22,.52],[0,.56]],48),sandM);m.scale.z=.85;contact(g,.05,.05,2.3,2,.45)},
   sbowl(g){const s=sbowl();s.C.g.visible=false;s.smoke(0,0);g.add(s.g);const l=lidO();l.position.y=SH2;s.g.add(l);sc(s.g,1.25)},
   clay(g){const c=clay();c.lit(0);g.add(sc(c.g,1.9));contact(g,.03,.03,1.6,1.4,.45)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]?INTRO[no+k]():null,sheet,make}})();
