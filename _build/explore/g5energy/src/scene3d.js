/* ───────── 입체 실험대: 자원과 에너지(두 집 모형) ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const both=k=>[f1(TL[k]),f1(TR[k])];
 function live(){const r=R(),s=curStep(),id=s.id,f=fxi(),nr=narrow()?1:0,st=r.st||{},P=prep();
  if(s.k==='concl')return Object.assign({},END,{nr,f:nr?{x:0,y:1.75,z:0,w:4.1,h:2.1,pit:.2}:{x:6.3,y:1.75,z:0,w:11.2,h:2.05,pit:.2}});
  if(id==='tools')return{k:'tools1',on:r.done.tools||f==='tools'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0,B={k:'house',bub:P.bub?1:0,ins:P.ins?1:0,pr:P.probe?1:0,nr,fx:f},O=o=>Object.assign(B,o);
  if(id==='plan')return{k:'nets',warm:1,fx:''};
  if(id==='build')return on?O({mv:f?'build':''}):{k:'nets',tape:1,fx:''};
  if(id==='bub')return O({mv:f?'bub':'',lay:on?'':'bub'});
  if(id==='insul')return O({mv:f?'insul':'',lay:on&&!f?'':'insul'});
  if(id==='probe')return O({mv:f?'probe':'',lay:on?'':'probe'});
  if(id==='heat')return on?O(f?{wm:1,mv:'warm',sw:'00:00',head:'5분 동안 데우는 중'}:{wm:1,val:both(0),sw:'05:00'}):O({lay:'warm'});
  if(id==='pred')return O({wm:1,val:both(0)});
  if(id==='cool'){const c=st.cl||0,i=['out','m1','m2','m3','m4','m5'].indexOf(f);
   if(f==='wide'||(c===0&&i<0))return O({wm:1,val:both(0),sw:'00:00',keep:1});
   if(i===0)return O({mv:'out',val:both(0),sw:'00:00',keep:1});
   if(i>0)return O({val:both(i-1),sw:mmss(i-1),head:'1분 기다리는 중',keep:1});
   const k=Math.max(0,c-1);return O({val:both(k),hot:UI.mq.hl?1:0,sw:mmss(k),keep:1})}
  if(id==='calc'){if(r.seen.tbl||f==='tbl')return{k:'tbl',tv:[0,1].map(j=>[0,1,2,3,4,5].map(k=>{const x=r.rec['t'+k];return x&&x.ok?String(x.v[j]):''})),fx:f};return O({val:both(5),sw:mmss(5)})}
  return O({})}
 const FULL={k:'house',bub:1,ins:1,pr:1,fx:''},END=Object.assign({},FULL,{val:both(5)});
 const home=()=>Object.assign({},FULL,{nl:1,lay:'warm',f:{x:0,y:1.62,z:0,w:4.2,h:2.2,pit:.2}});
 const I=(o,f)=>Object.assign({},FULL,{nl:1,ar:1.25,f:Object.assign({x:0,y:1.45,z:0,w:3.75,h:2,pit:.24},f)},o);
 const intro=(no,k)=>k==='build'?I({ins:0,pr:0}):k==='insul'?I({pr:0}):k==='heat'?I({wm:1},{y:1.8}):k==='cool'?I({lay:'warm',sw:'00:00'},{y:1.7,w:3.9}):null;
 const sheet=(no,cap)=>Object.assign({},FULL,{val:both(/직후/.test(cap)?0:5),ar:1.9,f:{x:0,y:1.75,z:0,w:3.7,h:2.05,pit:.18}});

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,contact,tag,setTag,canvas,tex,lcd,stopwatch,wood,cl,ease,sm,rnd,steel,dark,FF,cane}=K;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,X=[-2.2,2.2];
  const slab=(w,h,d,r,b)=>{const g=ext(rshape(w,h,r),d,b==null?.03:b);g.rotateX(HP);g.translate(0,0,-d/2);return g};
  const whP=phy('#F3F6F8',{roughness:.34,clearcoat:.5}),redP=phy('#D9473B',{roughness:.32,clearcoat:.6}),grayP=phy('#8C99A5',{roughness:.4,clearcoat:.3});
  const wallM=std('#F2E6CB',{roughness:.9}),frameM=std('#5E87A3',{roughness:.6}),cutM=std('#B08D5C',{roughness:.9}),inM=std('#4A3828',{roughness:1,side:T.DoubleSide}),woodM=std('#F1DE96',{roughness:.88}),woodE=std('#DCC26A',{roughness:.9}),clayM=std('#E8833A',{roughness:.72}),warmM=phy('#E25B45',{roughness:.55,clearcoat:.25}),warmL=std('#F7C1B6',{roughness:.7});
  const roofT=tex(canvas(512,256,(x,w,h)=>{x.fillStyle='#D0794A';x.fillRect(0,0,w,h);for(let r=0;r<6;r++){x.fillStyle=r%2?'#C97143':'#D68454';x.fillRect(0,r*h/6,w,h/6);x.fillStyle='rgba(110,50,22,.5)';x.fillRect(0,(r+1)*h/6-5,w,5);for(let i=0;i<13;i++)x.fillRect((i+(r%2?.5:0))*w/12-1.5,r*h/6,3,h/6)}})),roofM=std('#FFFFFF',{map:roofT,roughness:.85}),roofS=std('#B8643A',{roughness:.85});
  const shp=(pts,holes)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));(holes||[]).forEach(q=>{const h=new T.Path();h.moveTo(q[0],q[1]);h.lineTo(q[0],q[3]);h.lineTo(q[2],q[3]);h.lineTo(q[2],q[1]);h.closePath();s.holes.push(h)});return s};
  const exs=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});

  /* ── 탐침 온도계: 원점은 탐침 끝, len은 탐침 길이 ── */
  function probe(len,o){o=o||{};const g=G(),W=1.12,Hh=1.12;const nd=M(g,lat([[0,0],[.012,.03],[.034,.13],[.034,.3],[.034,len+.05]],16),steel,0,0,0);nd.castShadow=true;
   M(g,cyl(.1,.07,.16,24),grayP,0,len-.05,0);const b=G();b.position.y=len+.02+Hh/2;g.add(b);M(b,slab(W,Hh,.3,.2),whP);M(b,slab(W-.1,.54,.02,.08,.004),phy('#2B3742',{roughness:.3,clearcoat:.7}),0,.2,.155,1);
   const l=lcd(b,W-.18,.44,0,.2,.172);[[-.2,redP,.105],[.2,grayP,.085]].forEach(a=>{const m=M(b,cyl(a[2],a[2],.05,28),a[1],a[0],-.27,.17);m.rotation.x=HP});
   const cap=M(g,lat([[0,0],[.06,0],[.1,.05],[.11,.2],[.11,Math.min(1.15,len)],[.09,Math.min(1.15,len)+.02]],24),redP,0,len-.1-Math.min(1.15,len),0);cap.visible=!!o.cap;
   return{g,b,cap,len,set(v,hot){l.set(v,v==null?'':'℃',hot)}}}

  /* ── 뽁뽁이: 얇은 비닐에 볼록한 공기 방울 ── */
  const filmM=phy('#E9F5FB',{transparent:true,opacity:.5,roughness:.12,clearcoat:1,depthWrite:false,side:T.DoubleSide}),bubM=phy('#F8FDFF',{transparent:true,opacity:.78,roughness:.1,clearcoat:1}),bg0=new T.SphereGeometry(.052,14,8,0,Math.PI*2,0,HP);bg0.rotateX(HP);
  const film=(w,h,off)=>{const g=G();M(g,new T.PlaneGeometry(w,h),filmM,0,0,0,1).renderOrder=3;const nx=Math.floor((w-.04)/.125),ny=Math.floor((h-.04)/.125),m=new T.InstancedMesh(bg0,bubM,nx*ny),q=new T.Matrix4();let c=0;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){q.makeTranslation((i-(nx-1)/2)*.125+(off||0),(j-(ny-1)/2)*.125+(off||0),.004);m.setMatrixAt(c++,q)}m.renderOrder=4;g.add(m);return g};
  const warmer=()=>{const g=G();M(g,rbox(.6,.24,.78,.09),warmM,0,.13,0);[-.13,.13].forEach(z=>M(g,box(.34,.012,.05),warmL,0,.252,z,1));return g};

  /* ── 집 모형: 가로 2.4 · 벽 높이 1.7 · 깊이 1.8, 용마루 높이 2.5 ── */
  const W=2.4,HH=1.7,D=1.8,RY=2.5,WX=-.6,WY=1.0,WW=.86,WH=.78,OX=.6,OW=.78,OH=.44,PX=.12,PZ=.36,AN=Math.atan2(RY-HH,D/2),SL=Math.hypot(RY-HH,D/2)+.2;
  const frontS=shp([[-W/2,0],[W/2,0],[W/2,HH],[-W/2,HH]],[[WX-WW/2,WY-WH/2,WX+WW/2,WY+WH/2],[OX-OW/2,.05,OX+OW/2,.05+OH]]),sideS=shp([[-D/2,0],[D/2,0],[D/2,HH],[0,RY],[-D/2,HH]]);
  const GF=exs(frontS,.06),GS=exs(sideS,.06);
  function roofSlab(p,mat,th,wd,ln,lift){[1,-1].forEach(s=>{const q=G();q.position.set(0,RY+lift,0);q.rotation.x=s>0?AN:Math.PI-AN;p.add(q);const m=M(q,box(wd,th,ln),mat,0,s>0?th/2:-th/2,ln/2)})}
  function house(){const g=G();M(g,GF,wallM,0,0,D/2-.06);[-W/2,W/2-.06].forEach(x=>{const m=M(g,GS,wallM,x,0,0);m.rotation.y=HP});M(g,box(W,HH,.06),wallM,0,HH/2,-D/2+.03);M(g,box(W-.02,.03,D-.02),inM,0,.02,0);
   roofSlab(g,[roofS,roofS,roofM,roofS,roofS,roofS],.07,W+.34,SL,0);
   /* 창문: 틀 · 유리 */
   M(g,new T.PlaneGeometry(WW,WH),std('#A9CDE2',{roughness:.25}),WX,WY,D/2-.13,1);[[WX,WY+WH/2,WW+.1,.06],[WX,WY-WH/2,WW+.1,.06],[WX-WW/2,WY,.06,WH],[WX+WW/2,WY,.06,WH],[WX,WY,.04,WH],[WX,WY,WW,.04]].forEach(a=>M(g,box(a[2],a[3],.05),frameM,a[0],a[1],D/2+.012));
   const b1=film(WW-.02,WH-.02),b2=film(WW-.02,WH-.02,.03);b1.position.set(WX,WY,D/2-.1);b2.position.set(WX,WY,D/2-.05);g.add(b1,b2);
   /* 손난로 넣는 곳 */
   const flap=M(g,box(OW-.02,OH-.02,.03),std('#DFCCA3',{roughness:.9}),OX,.05+OH/2,D/2-.02),nk=M(g,box(.2,.03,.02),cutM,OX,.05+OH-.1,D/2);
   const hole=M(g,new T.PlaneGeometry(OW+.5,OH+.3),inM,OX,.3,D/2-1.0,1),w=warmer();g.add(w);
   /* 우드록: 양쪽 벽과 지붕 */
   const wd=G();g.add(wd);[-1,1].forEach(s=>{const m=M(wd,exs(sideS,.13),woodM,s>0?W/2+.005:-W/2-.135,0,0);m.rotation.y=HP});roofSlab(wd,[woodE,woodE,woodM,woodE,woodE,woodE],.12,W+.62,SL+.04,.075);M(wd,box(W-.1,.3,.09),woodM,0,HH-.17,D/2+.05);
   /* 색점토: 모서리와 이음매 */
   const cy=G();g.add(cy);const bl=(x,y,z,a,b,c)=>{const m=M(cy,sph(.1,14),clayM,x,y,z);m.scale.set(a||1,b||1,c||1)};[-1,1].forEach(s=>{for(let i=0;i<7;i++)bl(s*(W/2+.02),.1+i*.2,D/2+.03,.85+rnd(i,3)*.25,1.25,.7)});for(let i=0;i<11;i++)bl(-W/2+.05+i*(W-.1)/10,RY+.2,0,1.5,.75,.9+rnd(i,5)*.3);
   /* 탐침 온도계: 벽 안쪽에 있는 부분은 비쳐 보이게 */
   const p=probe(2.12);p.g.scale.setScalar(.84);p.g.position.set(PX,.84,PZ);g.add(p.g);const gm=new T.MeshBasicMaterial({color:'#35506B',transparent:true,opacity:.62,depthTest:false,depthWrite:false,toneMapped:false}),gh=M(p.g,lat([[0,0],[.014,.03],[.034,.13],[.034,1.62]],14),gm,0,0,0,1);gh.renderOrder=20;const tip=M(p.g,new T.RingGeometry(.1,.135,32),gm,0,.02,.02,1);tip.renderOrder=20;
   return{g,b1,b2,flap,nk,hole,w,wd,cy,p}}

  const MK={};
  MK.house=()=>{const g=G(),A=[house(),house()],sw=stopwatch(),sg=G();A.forEach((h,i)=>{h.g.position.x=X[i];g.add(h.g);contact(g,X[i],0,3.6,2.9,.6)});sg.add(sw.g);sg.scale.setScalar(.62);sg.position.set(0,0,.25);g.add(sg);const ss=contact(g,0,.25,1.2,1,.4);
   const N=[0,1].map(i=>{const q=G();q.position.set(X[i]-.25,0,2.05);g.add(q);q.t=tag(q,HN[i]+' 집 모형',0,0,2.5,-.5);return q});
   const L={bub:G(),insul:G(),probe:G(),warm:G()};Object.values(L).forEach(q=>g.add(q));
   [0,1].forEach(i=>{const f=film(.86,.78);f.rotation.x=-HP;f.position.set(i*.12-.06,.04+i*.06,1.2+i*.16);L.bub.add(f);const w=warmer();w.position.set(i?.45:-.45,0,1.6);L.warm.add(w);contact(L.warm,w.position.x,1.6,1,1.2,.45);const p=probe(1.5);p.set(null);const q=G();q.add(p.g);p.g.position.y=-1.35;q.scale.setScalar(.72);q.rotation.x=-HP*.8;q.position.set(i?.5:-.5,.2,2.45);L.probe.add(q);contact(L.probe,q.position.x,2.45,1.1,1.6,.4)});
   contact(L.bub,0,1.3,1.4,1.3,.4);const iw=G();M(iw,box(1.15,.12,.8),woodM,0,.06,0);iw.position.set(-1.25,0,2.55);iw.rotation.y=.15;const ic=clayI();ic.position.set(1.2,0,2.5);const ib=film(.86,.78);ib.rotation.x=-HP;ib.position.set(0,.05,2.5);L.insul.add(iw,ic,ib);contact(L.insul,-1.25,2.55,1.7,1.3,.45);contact(L.insul,0,2.5,1.3,1.2,.4);
   return{g,items:[0,1].map(i=>({x:X[i],y:1.55,z:0,w:1.7,h:1.75,pit:.2,n:HN[i]+' 집 모형',bx:[2.7,3,2,1.5]})),
    fit:s=>s.lay==='insul'||s.mv==='insul'?{x:0,y:.88,z:.4,w:4.1,h:2.2,pit:.4}:s.lay==='probe'?{x:0,y:.6,z:.3,w:4.1,h:2.6,pit:.38}:s.lay==='bub'?{x:0,y:1.0,z:0,w:4.1,h:1.95,pit:.32}:s.lay==='warm'&&!s.nl?{x:0,y:1.5,z:0,w:4.1,h:2.4,pit:.26}:s.pr?{x:0,y:1.62,z:0,w:4.1,h:s.mv==='probe'?2.42:2.25,pit:.2}:{x:0,y:1.06,z:0,w:4.1,h:1.85,pit:.3},
    pose(s,p,t){const m=s.mv||'';A.forEach((h,i)=>{
      const b=m==='build'?ease(sm(p,.15+i*.12,.65+i*.12)):1;h.g.scale.set(LP(.75,1,b),Math.max(.02,b),LP(.75,1,b));
      h.b1.visible=!!s.bub;const q=m==='bub'?sm(p,.15+i*.25,.5+i*.25):1;h.b1.position.z=D/2-.1+(1-q)*.9;h.b1.visible=!!s.bub&&(m!=='bub'||p>.02);
      const I=i===1&&!!s.ins,z=(a,c)=>m==='insul'?sm(p,a,c):1,u2=z(.06,.32),uw=z(.36,.6),uc=z(.66,.9);h.b2.visible=I&&u2>.01;h.b2.position.z=D/2-.05+(1-u2)*.9;h.wd.visible=I&&uw>.01;h.wd.position.y=(1-ease(uw))*.7;h.cy.visible=I&&uc>.01;h.cy.scale.setScalar(LP(.9,1,ease(uc)));
      const wa=!!s.wm||m==='out';h.flap.visible=h.nk.visible=!wa;h.hole.visible=wa;const o=m==='warm'?1-ease(sm(p,0,.35)):m==='out'?ease(sm(p,.05,.75)):0;h.w.visible=!!s.wm||m==='out';h.w.position.set(OX,.05,LP(D/2-.3,D/2+1.15,o));
      h.p.g.visible=!!s.pr;const pu=m==='probe'?1-ease(sm(p,.05+i*.2,.6+i*.2)):0;h.p.g.position.y=.84+pu*1.25;h.p.set(s.val?s.val[i]:null,s.hot);
      N[i].visible=!s.nl;N[i].position.z=s.nr?(s.lay?1.9:3.5):2.05;N[i].position.x=X[i]+(s.nr?(i?-.1:.2):-.25);setTag(N[i].t,s.ins?HL[i]:HN[i]+' 집 모형')});
     sg.visible=ss.visible=!!s.sw;if(s.sw)sw.face(s.sw);Object.keys(L).forEach(k=>L[k].visible=s.lay===k&&!(k==='insul'&&m&&p>.5))}}};

  /* ── 집 모형 전개도 ── */
  const netT=tex(canvas(900,810,(x,w,h)=>{x.fillStyle='#FFFDF8';x.fillRect(0,0,w,h);const S=6.2,cx=w/2-28,cy=h/2-14,P=(a,b)=>[cx+a*S,cy+b*S],poly=(q,f)=>{x.beginPath();q.forEach((r,i)=>{const z=P(r[0],r[1]);i?x.lineTo(z[0],z[1]):x.moveTo(z[0],z[1])});x.closePath();if(f){x.fillStyle=f;x.fill()}x.strokeStyle='#8C6A3E';x.lineWidth=7;x.setLineDash([]);x.stroke()};
   poly([[-26,-24],[0,-48],[26,-24]],'#DE9468');poly([[26,-24],[66,-24],[66,20],[26,20]],'#F5EACF');poly([[-26,-24],[-66,-24],[-66,20],[-26,20]],'#F5EACF');poly([[-26,20],[26,20],[26,60],[-26,60]],'#E9DCBB');poly([[-26,-24],[26,-24],[26,20],[-26,20]],'#F5EACF');x.setLineDash([20,14]);x.strokeStyle='#FFFFFF';x.lineWidth=7;[[[-26,-24],[-26,20]],[[26,-24],[26,20]],[[-26,20],[26,20]],[[-26,-24],[26,-24]]].forEach(q=>{const a=P(...q[0]),b=P(...q[1]);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()});x.setLineDash([]);const a=P(-18,-14);x.fillStyle='#BFDDEF';x.fillRect(a[0],a[1],18*S,16*S);x.strokeStyle='#5E87A3';x.lineWidth=6;x.strokeRect(a[0],a[1],18*S,16*S)}));
  const net=()=>{const g=G(),pm=std('#FFFFFF',{roughness:.92}),fm=std('#FFFFFF',{map:netT,roughness:.92});M(g,box(3.0,.04,2.7),[pm,pm,fm,pm,pm,pm],0,.02,0);return g};
  const tapeG=()=>{const g=G(),r=M(g,lat([[.3,0],[.62,0],[.62,.26],[.3,.26],[.3,0]],48),std('#F2EBCF',{roughness:.6}),0,0,0);M(g,lat([[.27,0],[.31,0],[.31,.262],[.27,.262],[.27,0]],40),std('#B99A66',{roughness:.9}),0,0,0);const s=M(g,box(.75,.012,.24),std('#EDE4C2',{roughness:.6}),.75,.012,.5);s.rotation.y=-.12;return g};
  function clayI(){const g=G();[[-.42,.1,'#E8833A',.36],[.38,.18,'#5FA867',.32],[.02,-.36,'#5B8FD6',.3]].forEach(a=>{const m=M(g,sph(a[3],24),std(a[2],{roughness:.72}),a[0],a[3]*.62,a[1]);m.scale.set(1.12,.68,.95)});contact(g,0,0,1.8,1.5,.45);return g}
  MK.nets=()=>{const g=G();X.forEach((x,i)=>{const n=net();n.position.set(x*.95,0,0);n.rotation.y=i?-.03:.03;g.add(n);contact(g,x*.95,0,3.5,3.2,.35)});const w=G(),t=tapeG();g.add(w,t);[-.16,.16].forEach((z,i)=>{const q=warmer();q.position.set(z*2.9,0,2.25);w.add(q);contact(w,q.position.x,q.position.z,1,1.2,.45)});t.position.set(0,0,2.0);const tc=contact(g,.15,2.1,2,1.8,.4);
   return{g,items:[],fit:()=>({x:0,y:.1,z:.4,w:3.9,h:2.1,pit:.85}),pose(s){w.visible=!!s.warm;t.visible=tc.visible=!!s.tape}}};

  /* ── 내 기록표 ── */
  MK.tbl=()=>{const g=G(),W=7.2,Hh=2.7,q=G();q.position.set(0,1.75,0);g.add(q);q.rotation.x=-.08;M(q,slab(W+.24,Hh+.24,.12,.12),wood('#B98752'),0,0,-.07);const w=2016,h=756,c=canvas(w,h,()=>{}),x=c.getContext('2d'),tx=tex(c);tx.generateMipmaps=false;tx.minFilter=T.LinearFilter;let key='';
   const draw=tv=>{x.setLineDash([]);x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1B2430';x.font='800 58px '+FF;x.fillText('내 기록표 · 집 모형 안의 온도(℃)',w/2,70);const y0=135,rh=(h-y0-28)/3,c0=560,cw=(w-56-c0)/6,XX=i=>i?28+c0+(i-1)*cw:28;
     [['구분','처음','1분 뒤','2분 뒤','3분 뒤','4분 뒤','5분 뒤'],[HL[0],...tv[0]],[HL[1],...tv[1]]].forEach((R,r)=>R.forEach((t,i)=>{const y=y0+r*rh,cwi=i?cw:c0;x.fillStyle=r?'#FFFFFF':'#E3EBF1';x.fillRect(XX(i),y,cwi,rh);x.strokeStyle='#8E9BA7';x.lineWidth=3;x.strokeRect(XX(i),y,cwi,rh);x.fillStyle='#141A26';x.font='800 '+(r&&i?74:r?48:54)+'px '+FF;x.fillText(t,XX(i)+cwi/2,y+rh/2+3)}));
     x.strokeStyle='#C25E00';x.lineWidth=10;x.setLineDash([26,18]);[1,6].forEach(i=>x.strokeRect(XX(i)+9,y0+9,cw-18,rh*3-18));tx.needsUpdate=true};
   M(q,new T.PlaneGeometry(W,Hh),std('#FFFFFF',{map:tx,roughness:.8,emissive:'#FFFFFF',emissiveMap:tx,emissiveIntensity:.28}),0,0,0,1);[-2.8,2.8].forEach(a=>cane(g,[a,1.0,-.25],[a,0,-1.0],.06,wood('#B98752')));contact(g,0,-.2,9,2.2,.5);
   return{g,items:[],fit:()=>({x:0,y:1.75,z:0,w:3.95,h:1.6,pit:.06}),pose(s,p){const k=JSON.stringify(s.tv);if(k!==key){key=k;draw(s.tv)}const u=s.fx?ease(sm(p,0,.5)):1;q.scale.setScalar(.7+.3*u);q.position.y=1.75-(1-u)*.5}}};

  /* ── 준비물 ── */
  const ITEM={net:p=>{const n=net();n.scale.setScalar(.62);p.add(n);contact(p,0,.03,2.3,2.1,.4)},tape:p=>{const t=tapeG();t.position.set(-.25,0,-.1);p.add(t);contact(p,0,.02,1.9,1.6,.45)},
   bub:p=>{[0,1,2].forEach(i=>{const f=film(1.35,1.0);f.rotation.x=-HP;f.rotation.z=i*.09-.09;f.position.set(i*.16-.16,.03+i*.07,i*.24-.24);p.add(f)});contact(p,0,.03,2.2,1.9,.4)},
   warm:p=>[0,1].forEach(i=>{const w=warmer();w.scale.setScalar(1.15);w.position.set(i?.45:-.45,0,i?.15:-.1);w.rotation.y=i?-.15:.15;p.add(w);contact(p,w.position.x,w.position.z,1.2,1.4,.45)}),
   probe:p=>[-.55,.55].forEach(x=>{const a=probe(1.5,{cap:1});a.set(null);const q=G();q.add(a.g);a.g.position.y=-1.35;q.scale.setScalar(.78);q.rotation.x=-HP*.82;q.position.set(x,.2,.05);p.add(q);contact(p,x,.05,1.2,1.7,.4)}),
   watch:p=>{const s=stopwatch();s.face(0);s.g.scale.setScalar(.42);p.add(s.g);contact(p,0,0,1,.8,.4)},
   wood:p=>{const m=M(p,box(1.7,.17,1.2),woodM,0,.085,0);m.rotation.y=.12;contact(p,.02,.03,2.3,1.8,.5)},clay:p=>{const c=clayI();c.scale.setScalar(1.1);p.add(c)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro,sheet,make}})();
