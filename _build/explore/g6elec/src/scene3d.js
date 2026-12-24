/* ───────── 입체 실험대: 전기의 이용 ─────────
   행동 차례·결과·정한 값은 data.js·lab.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   전구의 불·날개·소리 표시·붙은 철 고리·바늘의 방향은 그 행동을 눌렀을 때만 보임 */
const LAB3=(function(){
 /* 모습의 차례 번호는 q (n은 공용 틀이 씀) */
 const mkOf=n=>((R().st||{})['mk'+n]||[]).slice(),nr=()=>narrow()?1:0;
 function concl(){const no=V().no,cam=(x,y,w,pit,z)=>narrow()?{x,y,z:z||0,w:w*.88,h:w*.3,pit}:{x:x+w*1.32,y,z:z||0,w:w*2.36,h:w*.3,pit};
  return [null,{k:'cir',i:2,j:1,c:1,nt2:1,f:cam(0,.3,4.5,.62)},{k:'duo',part:'bulb',j:1,c:1,nar:0,f:cam(-.1,.2,7.2,.66)},{k:'em1',q:2,c:1,rn:4,f:cam(0,1.95,5.1,.18)},{k:'two4',f:cam(0,1.95,5.4,.12)},{k:'cp',a:0,fl:1,c:1,put:1,f:cam(0,.2,4.5,.72)}][no]}
 function live(){const v=V(),s=curStep(),id=s.id,no=v.no,f=UI.fx?UI.fx.id:'',nar=nr();
  if(s.k==='plan'||s.k==='sheet'||s.k==='intro')return s.k==='plan'?(no===2?{k:'duo',part:'bulb',j:1,c:0,nar}:{k:'em1',q:0,c:0}):null;
  if(s.k==='concl')return concl();
  if(id==='tools')return{k:'tools'+no,on:R().done.tools||f==='tools'?1:0,fx:f==='tools'?f:''};
  if(id==='pred')return no===1?{k:'cards',nar}:no===2?{k:'duo',part:'bulb',j:1,c:0,nar}:no===5?{k:'cp',a:90,put:1,c:0}:{k:'em1',q:0,c:0};
  if(no===1){const m=/^c([1-4])$/.exec(id);if(m){const q=sq(id),S=SQ[id][1];return{k:'cir',i:+m[1],j:q>=1?1:0,c:q>=2?1:0,fx:S.indexOf(f)>=0?(f===S[0]?'j':'c'):''}}
   const c=UI.mq.cur||'',b=/^b[pgm]$/.test(c)?c:'-';return{k:'cir',i:2,j:1,c:0,bar:b,fx:f===b?'b':''}}
  if(no===2){if(id==='ser')return{k:'ser',on:has('ser')?1:0,fx:f==='ser'?f:''};const q=sq(id),S=SQ[id][1];return{k:'duo',part:id,j:q>=1?1:0,c:q>=2?1:0,nar,fx:f===S[0]?'j':f===S[1]?'c':''}}
  if(no===3){const mk={wrap:1,coil:2,sand:3,link:4}[id];if(mk)return{k:'make',q:has(id)?mk:mk-1,fx:f===id?f:''};
   const q=sq(id);if(id==='off')return{k:'em1',q,c:0,rn:0,fx:f==='o1'?'lo':f==='o2'?'up':''};
   return{k:'em1',q,c:q>=1&&q<3?1:0,rn:q>=1?4:0,fx:f==='n1'?'clo':f==='n2'?'up':f==='n3'?'drop':''}}
  if(no===4){const two=s.em>1,q0=sq(id),q=two?Math.max(0,q0-1):q0,ct=counting(),o={k:'em'+s.em,q,c:q>=1?1:0,rn:q>=1?RN[s.em]:0,fx:''};
   if(two){o.cells=q0>=1?2:1;o.fx={f1:'add',f2:'clo',f3:'up'}[f]||''}else o.fx={e1:'clo',e2:'up'}[f]||'';
   if(q>=2){o.mk=mkOf(s.em);if(!o.fx)o.f={x:0,y:.95,z:.6,w:1.75,h:1.0,pit:.1}}if(ct)o.ct=1;return o}
  if(id==='put')return{k:'cp',a:90,put:has('put')?1:0,c:0,fx:f==='put'?f:''};
  if(id==='dirA'){const q=sq(id);return{k:'cp',a:q?180:90,put:1,c:q?1:0,fx:f==='p1'?'c':''}}
  if(id==='flip'){const on=has('flip');return{k:'cp',a:on?90:180,put:1,c:on?0:1,fl:on?1:0,fx:f==='flip'?f:''}}
  if(id==='dirB'){const q=sq(id);return{k:'cp',a:q?0:90,put:1,fl:1,c:q?1:0,fx:f==='q1'?'c':''}}
  return null}
 const home=no=>[null,{k:'cir',i:2,j:0,c:0,nt2:1,f:{x:0,y:.5,z:0,w:5.4,h:1.85,pit:.42}},{k:'duo',part:'bulb',j:1,c:0,nar:0,f:{x:-.1,y:.4,z:-.1,w:7.4,h:2.15,pit:.6}},{k:'parts3'},{k:'em2',cells:2,q:0,c:0,f:{x:-.5,y:1.85,z:0,w:6,h:2.5,pit:.16}},{k:'cp',a:90,put:1,c:0,f:{x:0,y:.2,z:-.1,w:5.4,h:1.95,pit:.55}}][no];
 const SW1=1.9,CAMC={x:0,y:.25,z:0,w:4.3,h:2.4,pit:.65},CAME={x:0,y:1.9,z:0,w:4.2,h:2.5,pit:.2};
 const INTRO={'1card':()=>({k:'cards',nar:1}),'1join':()=>({k:'cir',i:2,j:0,c:0,nt2:1,f:CAMC}),'1close':()=>({k:'cir',i:2,j:1,c:0,arr:1,nt2:1,f:{x:SW1,y:.75,z:-1.2,w:1.75,h:1.25,pit:.45}}),'1bar':()=>({k:'cir',i:2,j:1,c:0,bar:'-',row:1,nt2:1,f:{x:0,y:.25,z:.5,w:4.3,h:2.9,pit:.72}}),
  '2ser':()=>({k:'ser',on:0,arr:1,f:{x:0,y:.3,z:0,w:3.4,h:1.6,pit:.6}}),'2two':()=>({k:'duo',part:'bulb',j:1,c:0,nar:1}),'2bulb':()=>({k:'duo',part:'bulb',j:1,c:0,arr:1,nar:1}),'2part':()=>({k:'mb'}),
  '3wrap':()=>({k:'make',q:1,f:{x:.3,y:.3,z:.4,w:2.8,h:1.5,pit:.55}}),'3sand':()=>({k:'make',q:2,sd:1,f:{x:0,y:.3,z:0,w:2.4,h:1.5,pit:.6}}),'3link':()=>({k:'make',q:4,f:{x:0,y:.2,z:-.3,w:4.3,h:2.2,pit:.65}}),'3near':()=>({k:'em1',q:0,c:0,arr:1,f:CAME}),
  '4one':()=>({k:'em1',q:0,c:0,f:CAME}),'4near':()=>({k:'em1',q:1,c:0,f:CAME}),'4cnt':()=>({k:'heap'}),'4two':()=>({k:'em2',cells:2,q:0,c:0,f:{x:-.7,y:1.9,z:0,w:5,h:2.5,pit:.2}}),
  '5put':()=>({k:'cp',a:90,put:1,c:0,f:{x:0,y:.2,z:0,w:4,h:2.2,pit:.7}}),'5close':()=>({k:'cp',a:90,put:1,c:0,arr:1,f:{x:0,y:.2,z:0,w:4,h:2.2,pit:.7}}),'5flip':()=>({k:'cp',a:90,put:0,c:0,turn:1,f:{x:-.1,y:.35,z:-.6,w:3.5,h:1.8,pit:.6}}),'5again':()=>({k:'cp',a:90,put:1,c:0,fl:1,arr:1,f:{x:0,y:.2,z:0,w:4,h:2.2,pit:.7}})};
 const F1={x:0,y:.2,z:0,w:3.9,h:1.9,pit:.65},F3={x:0,y:1.9,z:0,w:4.4,h:2.2,pit:.2},F4={x:0,y:1.35,z:.4,w:2.6,h:1.6,pit:.12},F5={x:0,y:.2,z:0,w:3.9,h:1.8,pit:.72};
 const SH={'불이 켜진 회로 카드 (나)':{k:'cir',i:2,j:1,c:1,nt2:1,f:F1},'불이 켜지지 않은 회로 카드 (다)':{k:'cir',i:3,j:1,c:1,nt2:1,f:F1},'전지 한 개와 두 개를 연결한 전구':{k:'duo',part:'bulb',j:1,c:1,nar:0,f:{x:-.1,y:.25,z:.2,w:6.6,h:2.6,pit:.66}},
  '스위치를 닫았을 때':{k:'em1',q:2,c:1,rn:4,f:F3},'스위치를 다시 열었을 때':{k:'em1',q:3,c:0,rn:4,f:F3},'전지 한 개를 연결한 전자석':{k:'em1',q:2,c:1,rn:4,f:F4},'전지 두 개를 연결한 전자석':{k:'em2',cells:2,q:2,c:1,rn:8,f:F4},
  '전지의 방향을 바꾸기 전':{k:'cp',a:180,put:1,c:1,f:F5},'전지의 방향을 바꾼 뒤':{k:'cp',a:0,put:1,c:1,fl:1,f:F5}};

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,cane,tube,contact,tag,setTag,canvas,tex,decal,arrow,at,cl,ease,sm,rnd,steel,dark,wood,FF}=K;
  const V3=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,p)=>a+(b-a)*p,txt=(x,c,z,t,X,Y)=>{x.fillStyle=c;x.font='900 '+z+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const stl=std('#B9C2CA',{metalness:.5,roughness:.32}),redM=phy('#D2352C',{roughness:.4,clearcoat:.4}),blkM=phy('#20262C',{roughness:.42,clearcoat:.4}),blue=phy('#2F68B0',{roughness:.35,clearcoat:.5}),whiteM=phy('#F1F4F6',{roughness:.45,clearcoat:.3}),cuM=std('#C9743A',{metalness:.55,roughness:.35}),cuB=std('#F0A678',{metalness:.9,roughness:.22}),paperW=std('#FFFBF0',{roughness:.9}),ORG='#FFC93C';
  const lab=(p,t,x,y,z,w)=>{const o=tag(p,t,x,z,w,-.5);o.at3=[x,y,z];return o};
  /* ── 전기 부품 ── */
  /* 전지와 끼우개: 가로로 길고 양쪽 끝이 금속. (+)극은 왼쪽(bat을 돌리면 오른쪽) */
  const CT=1.12;
  function cell(){const g=G(),b=G();M(g,rbox(2.02,.16,.82,.06),blue,0,0,0);[-1,1].forEach(s=>{M(g,rbox(2.0,.4,.08,.03),blue,0,.02,s*.37);M(g,box(.05,.46,.42),stl,s*.985,.3,0);M(g,box(.26,.04,.3),stl,s*1.1,.12,0)});
   g.add(b);b.position.y=.4;const c=(r,l,m,x)=>{const o=M(b,cyl(r,r,l,40),m,x,0,0);o.rotation.z=Math.PI/2;return o};c(.27,.62,phy('#23282E',{roughness:.3,clearcoat:.7}),-.54,0);c(.27,1.08,std('#D9DEE3',{metalness:.55,roughness:.3}),.31,0);c(.275,.03,cuM,-.225,0);c(.09,.1,stl,-.89,0);
   const sg=(x,c0,pl)=>decal(b,.4,.4,(X,w)=>{X.fillStyle=c0;X.fillRect(w*.14,w*.43,w*.72,w*.14);if(pl)X.fillRect(w*.43,w*.14,w*.14,w*.72)},x,.275,0,{rx:-Math.PI/2});sg(-.54,'#FFFFFF',1);sg(.55,'#1F2836',0);contact(g,0,0,2.7,1.25,.55);return{g,bat:b}}
  const post=(g,x,z)=>{M(g,box(.2,.05,.2),stl,x,.18,z||0);M(g,box(.05,.26,.2),stl,x,.3,z||0)};
  const base=(w,d)=>{const g=G();M(g,rbox(w,.16,d,.1),whiteM,0,0,0);contact(g,0,0,w*1.3,d*1.45,.5);return g};
  const PT=.8;   /* 부품의 금속 막대 자리 */
  const glowT=tex(canvas(128,128,x=>{const g=x.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(255,244,190,1)');g.addColorStop(.35,'rgba(255,216,90,.55)');g.addColorStop(1,'rgba(255,200,40,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}));
  function bulb(){const g=base(1.95,.95);[-1,1].forEach(s=>{post(g,s*PT);cane(g,[s*.7,.175,0],[s*.24,.175,0],.02,steel)});M(g,cyl(.24,.27,.2,32),dark,0,.26,0);M(g,cyl(.17,.17,.22,28),steel,0,.44,0);
   const gm=phy('#F2F7FA',{transparent:true,opacity:.34,roughness:.04,clearcoat:1,emissive:'#FFD45A',emissiveIntensity:0,depthWrite:false}),s=M(g,lat([[.14,0],[.16,.06],[.25,.18],[.3,.34],[.26,.5],[.15,.6],[0,.64]],36),gm,0,.53,0,1);s.renderOrder=5;
   const fm=std('#8B7A5A',{emissive:'#FFB020',emissiveIntensity:0});[-1,1].forEach(k=>cane(g,[k*.05,.5,0],[k*.1,.86,0],.012,steel));M(g,tube([[-.1,.86,0],[-.05,.9,0],[0,.85,0],[.05,.9,0],[.1,.86,0]],.014,20),fm,0,0,0,1);
   const h=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,toneMapped:false}));h.position.set(0,.88,0);h.renderOrder=8;g.add(h);const fl=M(g,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glowT,transparent:true,depthWrite:false,toneMapped:false}),0,.19,0,1);fl.rotation.x=-Math.PI/2;fl.renderOrder=3;
   return{g,set(l,p){/* l: 0 꺼짐 · 1 · 2 더 밝음 */const v=l*(p==null?1:p);h.visible=fl.visible=v>.02;const k=l>1?2.7:1.45;h.scale.setScalar(k*(.6+.4*v/Math.max(1,l)));h.material.opacity=Math.min(1,l>1?v*.5:v*.62);fl.scale.setScalar(l>1?3.7:2.3);fl.material.opacity=Math.min(1,l>1?v*.42:v*.5);gm.emissiveIntensity=l>1?v*.9:v*.7;gm.opacity=.34+.42*Math.min(1,v);fm.emissiveIntensity=v*2}}}
  /* 칼날 스위치: 왼쪽이 물리는 곳, 오른쪽이 도는 곳 */
  function sw(){const g=base(1.95,.85);[-1,1].forEach(s=>post(g,s*PT));[-1,1].forEach(s=>M(g,box(.24,.3,.05),stl,-.5,.3,s*.075));M(g,box(.5,.03,.18),stl,-.62,.17,0);M(g,box(.5,.03,.18),stl,.62,.17,0);[-1,1].forEach(s=>M(g,box(.2,.3,.05),stl,.48,.3,s*.08));const h=G();h.position.set(.48,.36,0);g.add(h);M(h,box(1.1,.16,.05),stl,-.52,0,0);M(h,rbox(.42,.2,.18,.06),phy('#A9A2D8',{roughness:.35,clearcoat:.5}),-1.2,-.1,0);const pn=M(h,cyl(.05,.05,.26,16),dark,0,0,0);pn.rotation.x=Math.PI/2;
   return{g,set:v=>{h.rotation.z=-1.02*(1-v)}}}
  const STICK={bp:phy('#F2C93A',{roughness:.35,clearcoat:.5}),bg:std('#24292E',{roughness:.85}),bm:std('#C3CBD2',{metalness:.6,roughness:.25})};
  function stick(k){const g=G();M(g,rbox(1.9,.1,.34,.03),STICK[k],0,.1,0);contact(g,0,0,2.2,.7,.4);return g}
  /* 전동기: 세워 둠, 날개는 위 */
  const fanM=phy('#E98A2B',{roughness:.35,clearcoat:.5,side:T.DoubleSide}),arcM=new T.MeshBasicMaterial({color:'#35D39A',transparent:true,opacity:.95,toneMapped:false,side:T.DoubleSide});
  function motor(){const g=base(1.95,.95);[-1,1].forEach(s=>{post(g,s*PT);M(g,tube([[s*.72,.2,0],[s*.5,.24,.1],[s*.3,.26,0]],.025,16),s<0?redM:blkM,0,0,0)});M(g,cyl(.33,.33,.62,40),std('#C3CAD1',{metalness:.85,roughness:.3}),0,.47,0);M(g,cyl(.12,.12,.08,24),dark,0,.81,0);M(g,cyl(.03,.03,.24,12),steel,0,.92,0);const f=G();f.position.y=1.02;g.add(f);M(f,cyl(.09,.09,.09,24),fanM,0,0,0);
   [0,1].forEach(i=>{const q=G();q.rotation.y=i*Math.PI;f.add(q);const s=new T.Shape();s.moveTo(.05,-.05);s.quadraticCurveTo(.35,-.24,.68,-.14);s.quadraticCurveTo(.8,0,.68,.12);s.quadraticCurveTo(.3,.16,.05,.05);const m=M(q,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),fanM,0,0,0);m.rotation.x=-Math.PI/2+.32});
   const A=[0,1,2].map(i=>{const q=G();q.position.y=1.12;g.add(q);[0,1].forEach(k=>{const m=M(q,new T.RingGeometry(.86+i*.13,.92+i*.13,40,1,k*Math.PI+.2,1.15),arcM,0,0,0,1);m.rotation.x=-Math.PI/2});return q});
   return{g,set(n,on,t){A.forEach((a,i)=>a.visible=!!on&&(n>1||i===0));const w=n>1?.0135:.0034;f.rotation.y=on?t*w:.5;A.forEach(a=>a.rotation.y=on?t*w*.12:0)}}}
  /* 버저: 소리는 줄로 */
  function buzz(){const g=base(1.95,.95);[-1,1].forEach(s=>{post(g,s*PT);M(g,tube([[s*.72,.2,0],[s*.52,.24,.1],[s*.34,.26,0]],.025,16),s<0?redM:blkM,0,0,0)});M(g,cyl(.38,.4,.34,44),blkM,0,.33,0);M(g,cyl(.1,.1,.01,28),steel,0,.505,0);
   const A=[0,1,2].map(i=>{const m=M(g,new T.TorusGeometry(.34+i*.2,.032,8,36,1.9),arcM,0,.62,0,1);m.rotation.z=Math.PI/2-.95;return m});return{g,set(n,on,t){A.forEach((a,i)=>{a.visible=!!on&&(n>1||i===0);const k=on?1+.045*Math.sin(t*.02+i):1;a.scale.set(k,k,1)})}}}

  /* ── 집게 달린 전선: 두 끝점과 끝에서 나가는 쪽 ── */
  const clipG=()=>{const pts=[[0,0],[.045,.0],[.05,.05],[.085,.13],[.1,.3],[.085,.46],[.05,.52],[0,.53]];return lat(pts,14)},CG=clipG(),JG=box(.075,.16,.13);
  function wire(red){const ma=red?redM:blkM,g=G(),mk=()=>{const q=G();M(q,CG,ma,0,.06,0).scale.z=.75;M(q,JG,stl,0,.03,0);g.add(q);return q},a=mk(),b=mk(),m=M(g,new T.BufferGeometry(),ma,0,0,0);m.frustumCulled=false;let key='';const Y=V3(0,1,0);
   return{g,set(p,d,q,e,mid,sag){const k=[p,d,q,e,mid||0,sag||0].map(x=>x.map?x.map(y=>(y.map?y.join():y.toFixed(3))).join():x).join('|');if(k===key)return;key=k;const P=V3(...p),Q=V3(...q),D=V3(...d).normalize(),E=V3(...e).normalize();a.position.copy(P);a.quaternion.setFromUnitVectors(Y,D);b.position.copy(Q);b.quaternion.setFromUnitVectors(Y,E);
     const A=P.clone().addScaledVector(D,.55),B=Q.clone().addScaledVector(E,.55),L=A.distanceTo(B),u=Math.min(.55,L*.28),fl=v=>{if(sag!==0)v.y=Math.max(.06,v.y-.16);return v},pt=[A,fl(A.clone().addScaledVector(D,u))];(mid||[]).forEach(v=>pt.push(V3(...v)));pt.push(fl(B.clone().addScaledVector(E,u)),B);
     m.geometry.dispose();m.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pt,false,'centripetal'),40,.036,8)}}}
  /* 놓는 중: 위에서 차례로 내려옴 */
  const drop=(o,on,p,i,n)=>{const u=on?cl((p*1.15-i/(n+.6))*(n+.6)/1.4):0;o.visible=u>.01;o.position.y=(1-ease(u))*1.7};

  /* ── 한 회로(카드) : 전지 뒤 왼쪽 · 스위치 뒤 오른쪽 · 전구 앞 ── */
  const CX=-2.05,CZ=-1.2,SX=2.1,BZ=1.15,TY=.2;
  function circuit(){const g=G(),c=cell(),s=sw(),b=bulb(),st={};at(c.g,CX,0,CZ);at(s.g,SX,0,CZ);at(b.g,0,0,BZ);g.add(c.g,s.g,b.g);['bp','bg','bm'].forEach(k=>{const o=stick(k);at(o,SX,0,CZ);g.add(o);st[k]=o});const W=[wire(1),wire(0),wire(0),wire(1),wire(0)];W.forEach(w=>g.add(w.g));
   W.forEach((w,i)=>{const L=[CX-CT,TY,CZ],Rr=[CX+CT,TY,CZ],pL=[-PT-.08,TY+.05,BZ],pR=[PT+.08,TY+.05,BZ],sL=[SX-PT-.08,TY+.05,CZ],sR=[SX+PT+.08,TY+.05,CZ];
    if(i===0||i===4)w.set(L,[-.35,0,1],pL,[-1,.05,0]);if(i===1)w.set(pR,[1,.05,0],sR,[.55,.05,1],[[2.7,.05,BZ-.1]]);if(i===2)w.set(Rr,[1,0,0],sL,[-1,.05,0]);if(i===3)w.set(L,[-.5,0,-1],sL,[-1,.05,-.25],[[CX,.05,CZ-1.15],[CX+1.6,.05,CZ-.95]])});
   return{g,c,s,b,set(i,o){const C=CARD[i],p=o.p==null?1:o.p,fj=o.fx==='j',fc=o.fx==='c',use=[C.flip?4:0,1].concat(C.miss?[]:[C.same?3:2]);W.forEach((w,j)=>{const q=use.indexOf(j);drop(w.g,q>=0&&o.j,fj?p:1,Math.max(0,q),use.length);if(o.lift&&q===2)w.g.position.y=.7});c.bat.rotation.y=C.flip?Math.PI:0;
     const bar=o.bar;s.g.visible=!bar;for(const k in st){st[k].visible=bar===k;st[k].position.y=o.fx==='b'?(1-ease(p/.45))*1.6:0}s.set(o.c?fc?sm(p,0,.4):1:0);const lit=bar==='bm'?(o.fx==='b'?sm(p,.5,.62):1):o.c&&C.lit?(fc?sm(p,.42,.52):1):0;b.set(1,lit)}}}
  const MK={};
  MK.cir=()=>{const g=G(),c=circuit(),a=arrow(g,[SX-1.15,1.75,CZ],[SX-1.15,.95,CZ],ORG,.08),row=G();g.add(c.g,row);['bp','bg','bm'].forEach((k,i)=>{const o=stick(k);at(o,(i-1)*2.2,0,2.55);row.add(o)});const tg=lab(g,'회로 카드 (가)',-2.7,.02,1.75,1.7),t2=['bp','bg','bm'].map((k,i)=>lab(g,['플라스틱 막대','고무 막대','금속 막대'][i],SX+.2,.02,CZ+.95,1.6));
   return{g,items:[{x:0,y:.55,z:BZ,w:1.5,h:1,pit:.35,n:'전구와 전구 끼우개',bx:[2.1,1.3,1.1,.6]},{x:CX,y:.35,z:CZ,w:1.7,h:1,pit:.5,n:'전지와 전지 끼우개',bx:[2.4,.8,1,.4]},{x:SX,y:.4,z:CZ,w:1.7,h:1,pit:.45,n:'스위치 자리',bx:[2.2,1,1,.4]}],noItems:s=>!!s.fx,fit:()=>({x:0,y:.3,z:.05,w:3.95,h:2.0,pit:.62}),
    pose(s,p){c.set(s.i,{j:s.j,c:s.c,bar:s.bar,fx:s.fx,p,lift:s.lift});a.visible=!!s.arr;row.visible=!!s.row;tg.visible=!s.bar&&!s.nt2;setTag(tg,'회로 카드 '+CARD[s.i].n);t2.forEach((t,i)=>t.visible=s.bar===['bp','bg','bm'][i]&&!s.nt2)}}};
  MK.cards=()=>{const g=G(),L=[1,2,3,4].map(i=>{const q=G(),c=circuit();c.set(i,{j:1,c:0});c.g.scale.setScalar(.56);c.g.position.set(.1,.05,.02);M(q,rbox(4.15,.05,2.3,.12),std('#FFFFFF',{roughness:.85}),0,0,0);const e=M(q,rbox(4.3,.045,2.45,.14),std('#7CC5D0',{roughness:.7}),0,0,0);q.add(c.g);q.t=lab(q,CARD[i].n,-1.62,.08,.92,.8);contact(q,0,0,4.9,3,.4);g.add(q);const X=((i-1)%2-.5)*4.6,Z=(Math.floor((i-1)/2)-.5)*2.75;at(q,X,0,Z);return[X,Z,i]});
   return{g,items:L.map(a=>({x:a[0],y:.2,z:a[1],w:2.3,h:1.25,pit:.75,n:'회로 카드 '+CARD[a[2]].n,bx:[4.2,.6,2.4,.3]})),fit:()=>({x:0,y:.1,z:.05,w:4.75,h:2.5,pit:.88})}};

  /* ── 전지 한 개와 두 개 ── */
  function loop(n){const g=G(),C=[],P={bulb:bulb(),motor:motor(),buzz:buzz()},s=sw(),W=[wire(1),wire(0),wire(0)],z0=-1.3,z1=1.0,H=n>1?CT*2:CT;for(let i=0;i<n;i++){const c=cell();at(c.g,(i-(n-1)/2)*2.24,0,z0);g.add(c.g);C.push(c)}const px=-1.08,sx=1.22;for(const k in P){at(P[k].g,px,0,z1);g.add(P[k].g)}at(s.g,sx,0,z1);g.add(s.g);W.forEach(w=>g.add(w.g));
   W[0].set([-H,TY,z0],[-.4,0,1],[px-PT-.08,TY+.05,z1],[-1,.05,n>1?-.25:-.1]);W[1].set([px+PT+.06,TY+.05,z1],[.55,.35,.9],[sx-PT-.06,TY+.05,z1],[-.55,.35,.9]);W[2].set([sx+PT+.08,TY+.05,z1],[1,.05,n>1?-.25:-.1],[H,TY,z0],[.4,0,1]);
   return{g,set(part,o,p,t){for(const k in P)P[k].g.visible=k===part;W.forEach((w,i)=>drop(w.g,o.j,o.fx==='j'?p:1,i,3));s.set(o.c?o.fx==='c'?sm(p,0,.35):1:0);const v=o.c?o.fx==='c'?sm(p,.36,.46):1:0;if(part==='bulb')P.bulb.set(n,v);else P[part].set(n,v>.5,t)}}}
  MK.duo=()=>{const g=G(),A=[loop(1),loop(2)],tg=['전지 한 개','전지 두 개'].map(t=>lab(g,t,0,.02,0,2)),ar=[0,1].map(i=>{const h=G();arrow(h,[0,1.7,0],[0,.95,0],ORG,.08);g.add(h);return h});A.forEach(a=>g.add(a.g));
   return{g,items:[],live:s=>!!s.c&&s.part!=='bulb',fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.3,h:4.4,pit:.95}:{x:.05,y:.3,z:.2,w:6.6,h:2.0,pit:.66},
    pose(s,p,t){const P=s.nar?[[0,-2.25],[0,2.45]]:[[-3.5,0],[3.3,0]];A.forEach((a,i)=>{a.g.position.set(P[i][0],0,P[i][1]);a.set(s.part,s,p,t||0);tg[i].position.set(P[i][0],.2,P[i][1]+(s.nar?1.95:2.0));ar[i].visible=!!s.arr;ar[i].position.set(P[i][0]+.3,0,P[i][1]+1)})}}};
  MK.ser=()=>{const g=G(),a=cell(),b=cell();g.add(a.g,b.g);const ar=[arrow(g,[-2.3,1.25,0],[-1.35,1.25,0],ORG,.08),arrow(g,[2.3,1.25,0],[1.35,1.25,0],ORG,.08)];
   return{g,items:[],fit:s=>s.f||{x:0,y:.3,z:0,w:3.2,h:1.3,pit:.6},pose(s,p){const e=s.on?s.fx?ease(p/.8):1:0,d=lerp(.62,0,e);a.g.position.x=-CT-d;b.g.position.x=CT+d;ar.forEach(o=>o.visible=!!s.arr)}}};
  MK.mb=()=>{const g=G(),a=motor(),b=buzz();a.set(1,0,0);b.set(1,0,0);at(a.g,-1.15,0,0);at(b.g,1.15,0,0);g.add(a.g,b.g);return{g,fit:()=>({x:0,y:.5,z:0,w:2.6,h:1.35,pit:.45})}};

  /* ── 전자석: 축은 x, 볼트 머리는 왼쪽. 앞쪽에서 보면 에나멜선이 왼쪽 아래에서 오른쪽 위로 감김 ── */
  const EL=1.25;
  const coilT=()=>tex(canvas(64,1024,(x,w,h)=>{for(let i=0;i<34;i++){const y=i*h/34,g=x.createLinearGradient(0,y,0,y+h/34);g.addColorStop(0,'#6E3513');g.addColorStop(.45,'#E39A62');g.addColorStop(1,'#7A3C17');x.fillStyle=g;/* 한 바퀴에 세 줄만큼 옮겨 감 */for(let j=0;j<w;j++){const v=y+j*3*h/34/w;x.save();x.translate(0,v-y);x.fillRect(j,y,1,h/34+1);if(v+h/34>h){x.translate(0,-h);x.fillRect(j,y,1,h/34+1)}x.restore()}}}),{wrapT:T.RepeatWrapping});
  function emag(kind){const g=G(),b=G();g.add(b);const X=(ge,m,x)=>{const o=M(b,ge,m,x,0,0);o.rotation.z=Math.PI/2;return o};X(cyl(.12,.12,2.5,28),stl,0);const hd=M(b,lat([[0,0],[.3,0],[.3,.04],[.25,.15],[.14,.24],[0,.27]],36),stl,-EL,0,0);hd.rotation.z=Math.PI/2;for(let i=0;i<5;i++)X(tor(.12,.016),stl,EL-.05-i*.055).rotation.set(0,Math.PI/2,0);
   const pa=X(cyl(.185,.185,1.95,32),paperW,.02),ct=coilT(),cm=std('#FFFFFF',{map:ct,metalness:.35,roughness:.4}),co=X(new T.CylinderGeometry(.26,.26,1.68,40,1,false),[cm,cuM,cuM],.02);
   const ld=G();b.add(ld);const V=kind==='v',E=V?[[-1.18,-1.12,0],[1.2,.72,.05]]:[[-1.02,-.18,-.88],[1.02,-.18,-.88]];const P=V?[[[-.8,-.22,.1],[-.95,-.5,.1],E[0]],[[.82,.22,.1],[.95,.45,.1],E[1]]]:[[[-.8,-.1,-.24],[-.95,-.2,-.5],E[0]],[[.82,-.1,-.24],[.97,-.2,-.5],E[1]]];
   const tips=P.map((q,i)=>{M(ld,tube(q,.03,24),cuM,0,0,0);const e=V3(...q[2]),d=e.clone().sub(V3(...q[1])).normalize(),f=e.clone().addScaledVector(d,-.24),mk=m=>cane(ld,f.toArray(),e.clone().addScaledVector(d,.02).toArray(),.036,m);return[mk(cuM),mk(cuB)]});const sh=contact(g,0,0,3.3,1.2,.5);
   return{g,b,pa,co,ld,sh,tips,E,set(st,p,fx){/* st 0 볼트만 · 1 종이 · 2 에나멜선 · 3 끝을 문지름 */pa.visible=st>=1;pa.scale.set(fx==='wrap'?ease(p/.8):1,1,fx==='wrap'?ease(p/.8):1);const u=st>=2?fx==='coil'?cl((p-.08)/.86):1:0;co.visible=u>.01;co.scale.y=Math.max(.01,u);co.position.x=.02-.84*(1-u);ct.repeat.y=Math.max(.02,u);ld.visible=u>=.99;const cu=st>=3&&(fx!=='sand'||p>.55);tips.forEach(a=>{a[0].visible=!cu;a[1].visible=cu})}}}
  /* 만들기: 감기 · 문지르기 · 연결 */
  const paperRoll=()=>{const g=G();M(g,box(1.25,.02,1),paperW,-.55,.02,0);const t=M(g,tor(.3,.09),phy('#CFE4EE',{transparent:true,opacity:.75,roughness:.1}),.6,.12,.1);t.rotation.x=Math.PI/2;contact(g,0,0,2.5,1.5,.4);return g};
  const spool=()=>{const g=G(),wd=wood('#D9B27C');[-.4,.4].forEach(x=>{const m=M(g,cyl(.42,.42,.09,36),wd,x,.42,0);m.rotation.z=Math.PI/2});const t=coilT();t.repeat.y=.5;const m=M(g,cyl(.34,.34,.72,36),std('#FFFFFF',{map:t,metalness:.35,roughness:.4}),0,.42,0);m.rotation.z=Math.PI/2;contact(g,0,0,1.3,1.1,.5);return g};
  const sandT=tex(canvas(128,128,x=>{x.fillStyle='#A66C3C';x.fillRect(0,0,128,128);for(let i=0;i<1500;i++){x.fillStyle=rnd(i,1)>.5?'#6F4320':'#D09A66';x.fillRect(rnd(i,2)*128,rnd(i,3)*128,1.4,1.4)}})),sandM=std('#FFFFFF',{map:sandT,roughness:1});
  MK.make=()=>{const g=G(),e=emag('h'),pr=paperRoll(),sp=spool(),S=[0,1].map(()=>{const q=G();M(q,box(.5,.03,.4),sandM,0,0,0);g.add(q);return q}),c=cell(),s=sw(),W=[wire(1),wire(0),wire(0)],EX=[.27,.3,.95];at(e.g,0,0,.95);g.add(e.g,pr,sp);at(pr,.2,0,-.75);e.b.position.y=.3;at(c.g,-1.75,0,-1.45);at(s.g,1.75,0,-1.45);s.set(0);g.add(c.g,s.g);W.forEach(w=>g.add(w.g));
   const l0=[-1.02,.12,.07],l1=[1.02,.12,.07];W[0].set([-1.75-CT,TY,-1.45],[-.4,0,1],l0,[-.6,.05,-.9]);W[1].set([-1.75+CT,TY,-1.45],[1,.05,.3],[1.75-PT-.08,TY+.05,-1.45],[-1,.05,.3]);W[2].set([1.75+PT+.08,TY+.05,-1.45],[.4,.05,1],l1,[.6,.05,-.9]);
   return{g,items:[],fit:s=>s.f||(s.q>=4||(s.q===3&&!s.fx)?{x:0,y:.2,z:-.3,w:3.7,h:1.95,pit:.62}:{x:0,y:.3,z:.2,w:2.7,h:1.35,pit:.58}),
    pose(s,p){const lk=s.q>=4,big=lk||(s.q===3&&!s.fx);e.set(Math.min(3,s.q),p,s.fx);e.b.rotation.x=s.fx==='wrap'?p*9:s.fx==='coil'?0:0;pr.visible=s.q===0||(s.fx==='wrap'&&p<.25);sp.visible=(s.q===1&&!s.fx)||s.fx==='coil';sp.position.set(s.fx==='coil'?lerp(-.8,.85,cl((p-.08)/.86)):.2,0,-.65);sp.children.forEach((o,i)=>{if(i<3)o.rotation.x=s.fx==='coil'?p*20:0});
     const sn=s.fx==='sand'||s.sd;S.forEach((q,i)=>{q.visible=!!sn;const k=i?1:-1,o=s.sd?0:Math.sin(p*32)*.13;q.position.set(k*1.03,.2,.2+o-.08);q.rotation.set(0,k*.1,0);if(s.fx==='sand')q.position.y=.2+(1-ease(p*6))*1.2+sm(p,.9,1)*1.2});c.g.visible=big;s2(s,big,p)}};
   function s2(q,big,p){s.g.visible=big;W.forEach((w,i)=>drop(w.g,q.q>=4,q.fx==='link'?p:1,i,3))}};
  /* 실험 3 카드: 볼트·에나멜선·철 고리 */
  const rg0=new T.TorusGeometry(.2,.036,9,30),rgM=std('#B9C2CA',{metalness:.95,roughness:.28});
  const heap=(n,r)=>{const g=G();for(let i=0;i<n;i++){const m=M(g,rg0,rgM,0,0,0),a=rnd(i,3)*6.28,q=Math.sqrt(rnd(i,7))*r;m.position.set(Math.cos(a)*q,.045+(i%3)*.05,Math.sin(a)*q*.8);m.rotation.set(Math.PI/2+(rnd(i,9)-.5)*.35,(rnd(i,11)-.5)*.3,0)}contact(g,0,0,r*3,r*2.6,.4);return g};
  MK.parts3=()=>{const g=G(),e=emag('h'),s=spool(),h=heap(12,.75);e.set(0,1);e.b.position.y=.3;at(e.g,-2.3,0,.1,1.25);at(s,.6,0,-.1,1.35);at(h,2.9,0,.2,1.15);g.add(e.g,s,h);return{g,fit:()=>({x:0,y:.35,z:0,w:5.6,h:1.7,pit:.45})}};
  MK.heap=()=>{const g=G(),h=heap(9,.95);g.add(h);return{g,fit:()=>({x:0,y:.1,z:0,w:1.6,h:1.1,pit:.8})}};

  /* ── 철 고리에 가까이 하기: 전자석을 세워 들고 있음 ── */
  const Z=.6,UP=1.2,LO=.1;   /* 전자석 아래 끝의 높이 */
  const numD=()=>{let v=-1;const m=decal({add(){}},.3,.3,()=>{},0,0,0,{});return{m,set(k){if(k===v)return;v=k;m.redraw((x,w)=>{x.fillStyle='#FFD54A';x.beginPath();x.arc(w/2,w/2,w*.47,0,6.3);x.fill();x.strokeStyle='#7A5A00';x.lineWidth=w*.05;x.stroke();txt(x,'#2A1E00',w*.64,String(k),w/2,w*.54)})}}};
  function hang(n,k){/* n 붙는 고리 자리 묶음, k = 놓인 고리 수 */const g=G(),e=emag('v');e.set(3,1);e.b.rotation.z=-Math.PI/2;e.sh.visible=false;g.add(e.g);const NR0=16,L=Array.from({length:NR0},(_,i)=>{const o=M(g,rg0,rgM,0,0,0),a=rnd(i,31)*6.28,q=Math.sqrt(rnd(i,37))*.8;return{o,x:Math.cos(a)*q,z:Z+Math.sin(a)*q*.62,y:.045+(i%3)*.045,a:(rnd(i,41)-.5)*.3}});contact(g,0,Z,2.6,1.9,.4);
   const D=RP[n].map(()=>{const d=numD();g.add(d.m);return d});
   return{g,e,set(tip,rn,o){e.b.position.set(0,tip+EL,Z);L.forEach((r,i)=>{let x=r.x,y=r.y,z=r.z,ti=0;if(rn&&i<RP[n].length){const T0=[RP[n][i][0],tip+RP[n][i][1]*1.0,Z+(i%2?.05:-.02)];/* 들어 올리면 끌려와 매달림 */const u=o.dr!=null?1:cl((T0[1]-.02)/.16)*(o.lf==null?1:sm(o.lf,0,.22)),yy=o.dr!=null?Math.max(r.y,T0[1]-o.dr*o.dr*5.2):T0[1],f=o.dr!=null&&yy<=r.y+.001?1:0;x=lerp(r.x,T0[0],u);z=lerp(r.z,T0[2],u);y=Math.max(r.y,lerp(r.y,yy,u));ti=o.dr!=null?1-sm(o.dr,.12,.5):u;if(f){x=lerp(T0[0],r.x,.35)}}r.o.position.set(x,y,z);r.o.rotation.set((1-ti)*(Math.PI/2+r.a),ti*((i%2?1:-1)*.35),0)});
     D.forEach((d,i)=>{const q=o.mk?o.mk.indexOf(i):-1;d.m.visible=q>=0;if(q>=0){d.set(q+1);d.m.position.set(RP[n][i][0],tip+RP[n][i][1],Z+.14)}})}}}
  function emScn(n){const g=G(),h=hang(n),C=[0,1].map(()=>{const c=cell();g.add(c.g);return c}),s=sw(),W=[wire(1),wire(0),wire(0)],zb=-1.35,cx=-2.05,ar=arrow(g,[1.0,1.9,Z],[1.0,1.0,Z],ORG,.08);at(s.g,2.5,0,zb+.1);g.add(h.g,s.g);W.forEach(w=>g.add(w.g));C[0].g.position.set(cx,0,zb);W[1].set([cx+CT,TY,zb],[1,0,0],[2.5-PT-.08,TY+.05,zb+.1],[-1,.05,0]);
   return{g,items:RP[n].map((p,i)=>({x:p[0],y:0,z:Z,w:1,h:1,n:'붙은 철 고리',bx:[.36,.36,.5,UP+p[1]],sel:'[data-rg="'+i+'"]'})),noItems:q=>!q.ct,fit:q=>q.cells>1?{x:-.75,y:1.9,z:0,w:4.75,h:2.25,pit:.2}:{x:-.1,y:1.9,z:0,w:4.0,h:2.25,pit:.2},
    pose(q,p){let tip=UP,o={mk:q.mk},rn=q.q>=2?q.rn:0,c=q.c?1:0;if(q.q===1)tip=LO;if(q.fx==='lo')tip=lerp(UP,LO,ease(p));if(q.fx==='clo'){c=sm(p,0,.22);tip=lerp(UP,LO,ease((p-.28)/.6))}if(q.fx==='up'){tip=lerp(LO,UP,sm(p,.04,.85));o.lf=p*1.4}if(q.q>=3){rn=q.rn;o.dr=q.fx==='drop'?Math.max(0,(p-.32)*1.5):9;c=q.fx==='drop'?1-sm(p,0,.25):0}
     h.set(tip,rn,o);s.set(c);const two=q.cells>1,a=two?q.fx==='add'?ease(p/.7):1:0;C[1].g.visible=two;C[1].g.position.set(cx-2.24-(1-a)*2.2,(1-a)*.5,zb);const x0=cx-CT-2.24*a,E=h.e.E,up=[E[0][1]*0+E[0][1],0];const L0=[E[0][1],tip+EL-E[0][0],Z],L1=[E[1][1],tip+EL-E[1][0],Z+.05];
     W[0].set([x0,TY,zb],[-.5,.1,1],L0,[-1,.12,0],[[Math.min(-1.9,x0*.8),.5+L0[1]*.32,.25]],0);W[2].set([2.5+PT+.08,TY+.05,zb+.1],[.4,.1,1],L1,[1,.05,0],[[2.4,.15+L1[1]*.3,.45]],0);ar.visible=!!q.arr}}}
  MK.em1=()=>emScn(1);MK.em2=()=>emScn(2);
  /* 결론: 전지 한 개와 두 개를 나란히 */
  MK.two4=()=>{const g=G();[1,2].forEach((n,i)=>{const h=hang(n);h.set(UP,RN[n],{});h.g.position.x=i?1.55:-1.55;g.add(h.g);lab(g,n>1?'전지 두 개':'전지 한 개',(i?1.55:-1.55)+(narrow()?0:.95),.02,Z+2.4,2.6)});return{g,fit:()=>({x:0,y:1.9,z:0,w:3.4,h:2.2,pit:.14})}};

  /* ── 나침반. ang(도): 빨간 바늘이 가리키는 쪽 — 0 오른쪽, 90 위(북), 180 왼쪽 ── */
  function compassObj(r){const g=G(),gold=std('#C9A24D',{metalness:.8,roughness:.3});M(g,lat([[0,0],[r*.98,0],[r,.05],[r,.26],[r*.95,.3],[r*.9,.28],[r*.9,.1],[0,.1]],64),gold,0,0,0);decal(g,r*1.8,r*1.8,(x,w)=>{const c=w/2;x.fillStyle='#FCFAF4';x.beginPath();x.arc(c,c,c*.99,0,6.3);x.fill();for(let i=0;i<72;i++){const a=i*5*Math.PI/180,q=i%18===0?.8:i%2?.92:.87;x.strokeStyle='#4B5663';x.lineWidth=i%18===0?w*.012:w*.005;x.beginPath();x.moveTo(c+Math.sin(a)*c*.97,c-Math.cos(a)*c*.97);x.lineTo(c+Math.sin(a)*c*q,c-Math.cos(a)*c*q);x.stroke()}['북','동','남','서'].forEach((t,i)=>{const a=i*Math.PI/2;txt(x,'#3E4650',w*.11,t,c+Math.sin(a)*c*.7,c-Math.cos(a)*c*.7)})},0,.105,0,{rx:-Math.PI/2});
   M(g,cyl(.05,.07,.12,20),gold,0,.16,0);const n=G();n.position.y=.235;g.add(n);const half=(s,m)=>{const q=new T.Shape();q.moveTo(0,-r*.12);q.lineTo(s*r*.6,0);q.lineTo(0,r*.12);const o=new T.ExtrudeGeometry(q,{depth:.02,bevelEnabled:true,bevelSize:.008,bevelThickness:.012,bevelSegments:2});M(n,o,m,0,0,0).rotation.x=-Math.PI/2};half(1,phy('#D8281E',{roughness:.35,clearcoat:.6}));half(-1,phy('#C8CFD6',{roughness:.35,metalness:.2}));M(n,sph(.06,18),steel,0,.03,0);M(g,cyl(r*.9,r*.9,.012,60),phy('#FFFFFF',{transparent:true,opacity:.1,roughness:.05,clearcoat:1,depthWrite:false}),0,.29,0,1).renderOrder=4;contact(g,0,.05,r*2.6,r*2.5,.6);return{g,set:d=>n.rotation.y=d*Math.PI/180}}
  /* 처음 각 a에서 b로 돌아 흔들리다 멈춤 */
  const swing=(a,b,q)=>q<=0?a:q>=1?b:b+(a-b)*Math.exp(-5*q)*Math.cos(q*15);
  MK.cp=()=>{const g=G(),e=emag('h'),N=[compassObj(.95),compassObj(.95)],c=cell(),s=sw(),W=[wire(1),wire(0),wire(0)],ez=.85,cz=-1.4;e.set(3,1);e.b.position.y=.3;at(e.g,0,0,ez);at(c.g,-1.65,0,cz);at(s.g,1.8,0,cz);g.add(e.g,c.g,s.g,N[0].g,N[1].g);W.forEach(w=>g.add(w.g));
   const y=.12,z=ez-.88;W[0].set([-1.65-CT,TY,cz],[-.4,0,1],[-1.02,y,z],[-.35,.05,-1]);W[1].set([-1.65+CT,TY,cz],[1,.05,-.2],[1.8-PT-.08,TY+.05,cz],[-1,.05,-.2]);W[2].set([1.8+PT+.08,TY+.05,cz],[.4,.05,1],[1.02,y,z],[.35,.05,-1]);
   const ar=arrow(g,[.65,1.75,cz],[.65,.95,cz],ORG,.08),tu=G();g.add(tu);const tr=M(tu,new T.TorusGeometry(.8,.045,10,40,2.4),std(ORG,{emissive:ORG,emissiveIntensity:.35}),0,0,0,1);tr.rotation.x=-Math.PI/2;tr.rotation.z=.35;const hd=M(tu,cyl(0,.14,.24,20),std(ORG,{emissive:ORG,emissiveIntensity:.35}),.8*Math.cos(2.75),0,-.8*Math.sin(2.75),1);hd.rotation.set(0,0,Math.PI);hd.rotation.y=.2;at(tu,-1.65,1.0,cz);
   return{g,items:[-2.5,2.5].map((x,i)=>({x,y:.2,z:ez,w:1.35,h:1.1,pit:.95,n:i?'오른쪽 나침반':'왼쪽 나침반',bx:[2,.5,2,.2]})),noItems:q=>!!q.fx||!q.put,fit:()=>({x:0,y:.2,z:-.05,w:3.85,h:1.85,pit:.76}),
    pose(q,p){N.forEach((n,i)=>{const u=q.put?q.fx==='put'?cl(p*1.6-i*.5):1:0;n.g.visible=u>.01;n.g.position.set(i?2.5:-2.5,(1-ease(u))*1.5,ez);n.set(q.fx==='c'?swing(90,q.a,cl((p-.18)/.8)):q.fx==='flip'?swing(180,90,cl((p-.12)/.8)):q.a)});s.set(q.fx==='c'?sm(p,0,.18):q.fx==='flip'?1-sm(p,0,.12):q.c?1:0);
     const f=q.fx==='flip'?sm(p,.35,.8):q.fl?1:0;c.bat.rotation.y=f*Math.PI;c.bat.position.y=.4+(q.fx==='flip'?(sm(p,.2,.36)-sm(p,.8,.95))*.75:0);ar.visible=!!q.arr;tu.visible=!!q.turn}}};

  /* ── 준비물 ── */
  const add=(g,o,s,x,y,z,r)=>{at(o,x||0,y||0,z||0,s);if(r)o.rotation.y=r;g.add(o);return o};
  const emI=st=>{const e=emag('h');e.set(st,1);e.b.position.y=.3;return e.g};
  const two=(g,f,s)=>{[-.62,.3].forEach(z=>add(g,f(),s,0,0,z))};
  const mB=()=>{const m=motor();m.set(1,0,0);return m.g},bB=()=>{const m=buzz();m.set(1,0,0);return m.g},lB=()=>{const m=bulb();m.set(0);return m.g},sB=()=>{const m=sw();m.set(0);return m.g};
  const wirePair=(g,s)=>{[0,1].forEach(i=>{const w=wire(!i);w.set([-.8,.1,i*.5-.25],[1,0,-.6],[.8,.1,i*.5-.1],[-1,0,.6],null,0);add(g,w.g,s||1)})};
  const gloveO=s=>{const g=G(),o=K.glove(s);o.traverse(m=>{if(m.isMesh)m.material=std('#F4F1E8',{roughness:.95,side:T.DoubleSide})});o.rotation.set(-Math.PI/2,0,0);o.position.y=.12;g.add(o);return g};
  const ITEM={card(g){[1,2,3,4].forEach((i,k)=>{const q=G();M(q,rbox(.92,.03,.66,.05),std('#FFFFFF',{roughness:.8}),0,0,0);M(q,rbox(.98,.025,.72,.05),std('#7CC5D0'),0,0,0);decal(q,.5,.5,(x,w)=>txt(x,'#22303F',w*.5,CARD[i].n,w/2,w/2),0,.036,0,{rx:-Math.PI/2});add(g,q,1,(k%2-.5)*1.05,0,(Math.floor(k/2)-.5)*.82)});contact(g,0,0,2.4,2,.35)},
   cell(g){add(g,cell().g,.82,0,0,0,.15)},cells2(g){two(g,()=>cell().g,.76)},cells3(g){[-.85,-.22,.41].forEach(z=>add(g,cell().g,.66,0,0,z))},bulb(g){add(g,lB(),.95,0,0,0,.12)},bulbs(g){two(g,lB,.78)},motors(g){[-.62,.3].forEach(z=>add(g,mB(),.74,z*.3,0,z))},buzzs(g){two(g,bB,.78)},
   sw(g){add(g,sB(),.95,0,0,0,.12)},sws(g){two(g,sB,.74)},wires(g){wirePair(g,1.15);contact(g,0,0,2.2,1.2,.3)},sticks(g){['bp','bg','bm'].forEach((k,i)=>add(g,stick(k),.9,0,0,(i-1)*.55))},glove(g){add(g,gloveO(1),1.05,.42,0,.05);add(g,gloveO(-1),1.05,-.42,0,.05);contact(g,0,0,2.2,1.8,.4)},
   bolt(g){add(g,emI(0),.74,0,0,0,.2)},emag(g){add(g,emI(3),.74,0,0,.2,.1)},paper(g){add(g,paperRoll(),.85)},wireE(g){add(g,spool(),1.3,0,0,0,.35)},sand(g){M(g,box(1.35,.03,1),sandM,0,.02,0).rotation.y=.15;contact(g,0,0,1.9,1.5,.4)},rings(g){add(g,heap(12,.75),1.05)},
   comps(g){[-.53,.53].forEach(x=>{const c=compassObj(.95);c.set(90);add(g,c.g,.54,x,0,0)})},
   stk(g){M(g,box(1.75,.02,1.25),std('#FFFFFF',{roughness:.8}),0,.01,0);decal(g,1.7,1.2,(x,w,h)=>{for(let i=0;i<6;i++){x.save();x.translate(w*(.19+(i%3)*.31),h*(.28+Math.floor(i/3)*.45));x.strokeStyle='#C3CCD5';x.lineWidth=3;x.beginPath();x.arc(0,0,h*.19,0,6.3);x.stroke();x.rotate(i*Math.PI/3);const L=h*.15,W=h*.045;x.fillStyle='#D8281E';x.beginPath();x.moveTo(L,0);x.lineTo(0,-W);x.lineTo(0,W);x.fill();x.fillStyle='#B9C2CB';x.beginPath();x.moveTo(-L,0);x.lineTo(0,-W);x.lineTo(0,W);x.fill();x.restore()}},0,.024,0,{rx:-Math.PI/2});contact(g,0,0,2,1.55,.4)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>{const o=INTRO[no+k]&&INTRO[no+k]();if(o){/* 칸의 가로세로비(화면 너비에 따라 다름)대로 그려 가장자리가 잘리지 않게 */const w=innerWidth;o.ar=w>1320?1.24:w>1230?1.1:w>1080?1:w>820?.88:w>560?3.3:1.65}return o},sheet:(no,cap)=>SH[cap]||null,make}})();
