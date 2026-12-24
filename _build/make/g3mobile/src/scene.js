/* 나를 소개하는 모빌 입체 장면. 단위 1 = 5 cm(U = 1 cm). 자리와 기울기는 own.js(MOB)가 셈 */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,sph,tor,cl,sm,lerp,contact,paperM,steel,cane,cmat,curveArrow,canvas,tex,FF,lab,scissors,pencil,kitScene}=K;
 const U=.2,PY=4.95,woodM=std('#D9B27C',{roughness:.6});
 /* 털실: 비스듬히 꼬인 결 */
 const yT=tex(canvas(64,64,x=>{x.fillStyle='#A9473D';x.fillRect(0,0,64,64);for(let i=-2;i<6;i++){x.strokeStyle='rgba(70,16,12,.45)';x.lineWidth=5;x.beginPath();x.moveTo(-8,i*21+30);x.lineTo(72,i*21-12);x.stroke();x.strokeStyle='rgba(255,196,180,.35)';x.lineWidth=4;x.beginPath();x.moveTo(-8,i*21+41);x.lineTo(72,i*21-1);x.stroke()}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping}),yarnM=std('#FFFFFF',{map:yT,roughness:.95});yT.repeat.set(2,7);
 /* 수수깡: 길이로 가는 결이 있는 겉, 하얀 속 */
 const bT=tex(canvas(128,512,(x,w,h)=>{x.fillStyle='#7FA598';x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,255,255,.11)':'rgba(30,60,50,.1)';x.fillRect(rnd(i,2)*w,rnd(i,5)*h-100,1+rnd(i,4)*2.5,120+rnd(i,3)*300)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping}),barM=std('#FFFFFF',{map:bT,roughness:.72}),pithM=std('#F4F0E4',{roughness:.98});
 const straw=(L,r)=>{const g=G(),m=new T.Mesh(cyl(r||.1,r||.1,L,24),[barM,pithM,pithM]);m.rotation.z=Math.PI/2;m.castShadow=m.receiveShadow=true;g.add(m);return g};
 const tapeM=phy('#FFFFFF',{transparent:true,opacity:.42,roughness:.25,clearcoat:.6,depthWrite:false});

 /* ── 카드: 도화지를 오린 모양 + 그림이나 쓴 글 ── */
 const paint=(cv,q,id)=>{const x=cv.getContext('2d'),W=cv.width,w=MOB.words(id)[q];x.setTransform(1,0,0,1,0,0);x.fillStyle=MOB.HUE[q];x.fillRect(0,0,W,W);for(let i=0;i<900;i++){x.fillStyle=i%2?'rgba(255,255,255,.12)':'rgba(90,60,30,.05)';x.fillRect(rnd(i,1)*W,rnd(i,2)*W,3,3)}
  if(!w.t){x.translate(W/2,W/2);x.scale(W*.0066,W*.0066);x.lineCap=x.lineJoin='round';MOB.ART[w.i].forEach(a=>{const p=new Path2D(a[0]);if(a[1]){x.fillStyle=a[1];x.fill(p)}if(a[2]){x.strokeStyle=a[2];x.lineWidth=a[3];x.stroke(p)}});return}
  const L=MOB.wrap(w.t),z=Math.min(W*.27,W*.74/Math.max(3,...L.map(t=>t.length)));x.fillStyle='#2F3A46';x.font='800 '+Math.round(z)+'px '+FF;x.textAlign='center';x.textBaseline='middle';L.forEach((t,i)=>x.fillText(t,W/2,W/2+(i-(L.length-1)/2)*z*1.12))};
 function card(c){const g=G(),sh=new T.Shape(MOB.pts(c.k,c.s*U,120).map(q=>new T.Vector2(q[0],q[1]))),S=c.s*U*1.02,cv=document.createElement('canvas');cv.width=cv.height=512;const t=tex(cv);t.repeat.set(1/S,1/S);t.offset.set(.5,.5);
  const e=new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false});e.translate(0,0,-.0175);M(g,e,std(MOB.HUE[c.q],{roughness:.95}));const f=M(g,new T.ShapeGeometry(sh),std('#FFFFFF',{map:t,roughness:.95,envMapIntensity:.8}),0,0,.0185,1);f.receiveShadow=true;
  const o={g,c,key:null,paint(id){const w=MOB.words(id)[c.q],k=w.i+'|'+w.t+'|'+(document.fonts&&document.fonts.status);if(k===o.key)return;o.key=k;paint(cv,c.q,id);t.needsUpdate=true}};return o}
 const seg=(p,r)=>{const m=M(p,cyl(r||.045,r||.045,1,10),yarnM);m.set=(a,b)=>{const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length()||.001;m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};return m};
 const loop=(p,r)=>{const g=G();[-.05,.05].forEach(x=>{M(g,tor(r||.125,.042),yarnM,x,0,0).rotation.y=Math.PI/2});p.add(g);return g};
 const clipG=()=>{const g=G(),q=[[-.09,.0],[-.09,-.36],[0,-.45],[.09,-.36],[.09,.1],[.0,.17],[-.055,.1],[-.055,-.26],[0,-.31],[.045,-.26],[.045,.03]].map(v=>new T.Vector3(v[0],v[1],0));M(g,new T.TubeGeometry(new T.CatmullRomCurve3(q,false,'catmullrom',.35),70,.02,8),steel);return g};

 /* ── 모빌 하나: 받침대 + 가운데 실 + 수수깡 + 카드 ── */
 function mobile(id){const g=G(),set=MOB.SET[id],st=G(),bz=-1.35;g.add(st);
  /* 나무 받침대(뒤에 세운 기둥과 앞으로 나온 팔) */
  M(st,lat([[0,0],[1.35,0],[1.35,.12],[1.28,.18],[0,.18]],56),woodM,0,0,bz);cane(st,[0,.1,bz],[0,PY+1,bz],.1,woodM);cane(st,[0,PY+.86,bz-.12],[0,PY+.86,.16],.075,woodM);contact(st,.12,bz+.1,3.8,3.2,.5);
  const tie=loop(st,.115);tie.rotation.y=Math.PI/2;tie.position.set(0,PY+.86,0);const cy=seg(st,.05);cy.set([0,PY+.78,0],[0,PY,0]);
  const bar=G();bar.position.y=PY;g.add(bar);const s=straw(30*U);s.position.y=-.8*U;bar.add(s);const kn=loop(bar,.13);kn.position.y=-.8*U;const kb=M(bar,sph(.085,16),yarnM);
  const C=set.map(c=>{const h=G(),k=card(c),y=seg(g),l=loop(bar),n=M(bar,sph(.07,14),yarnM);k.top=MOB.top(c.k,c.s)*U;h.add(k.g);const tp=M(h,box(.32,.3,.012),tapeM,0,-.12,.05,1);tp.renderOrder=2;seg(h).set([0,.02,.022],[0,-.2,.022]);g.add(h);return{c,h,k,y,l,n}});
  const cp=clipG();g.add(cp);const mk=M(bar,cyl(.104,.104,.03,24),std('#4F6F64',{roughness:.9}));mk.rotation.z=Math.PI/2;mk.position.y=-.8*U;
  const Q={g,bar,cy,kn,kb};
  /* m: MOB의 모습 {L,th,from,clip} · t: 살랑이는 시간 · who: 글을 가져올 모빌 */
  Q.set=(m,t,who)=>{const c=Math.cos(m.th),n=Math.sin(m.th);bar.rotation.z=-m.th;C.forEach((o,i)=>{const q=m.L[i],on=!!q;o.h.visible=o.y.visible=o.l.visible=o.n.visible=on;if(!on)return;o.k.paint(who||id);
    const x=q.x*U,wx=x*c-1.6*U*n,wy=PY-x*n-1.6*U*c,a=q.in==null?1:q.in,e=sm(a,0,.75),f=sm(a,.7,1);o.l.position.set(x,-.8*U,0);o.n.position.set(x,-1.5*U,0);o.l.visible=o.n.visible=a>.8;
    const yl=q.y*U,sy=t?Math.sin(t*.0011+i*1.9)*.16*Math.min(1,t/1500):0,k=q.s/o.c.s;o.k.g.scale.set(k,k,1);o.k.g.position.y=-o.k.top*k;
    /* 매달기 전에는 책상 앞쪽에 누워 있음 */
    const hx=lerp(x,wx,e),hy=lerp(.06,wy-yl,e),hz=lerp(-.35+(i>1?.4:0),0,e);o.h.position.set(hx,hy,hz);o.h.rotation.set(-(1-e)*Math.PI/2,sy*e,0);
    if(a<.999)o.y.set([hx,hy,hz],[wx,lerp(hy+yl*e+.02,wy,f),lerp(hz-yl*(1-e),0,e)]);else o.y.set([hx,hy,hz],[wx,wy,0])});
   cp.visible=m.clip!=null&&m.clip>0;if(cp.visible){const o=C[1],h=o.h.position,k=m.clip;cp.position.set(h.x+.42+(1-k)*.9,h.y-o.k.top*1.66-(1-k)*1.1,.02+(1-k)*.8);cp.rotation.z=(1-k)*.7}
   mk.visible=!!m.from;if(mk.visible)mk.position.x=m.from[0]*U};
  return Q}
 const fitM=n=>({x:0,y:3.22,z:0,w:n?3.95:4.2,h:3.45,pit:.1});
 /* 옮기는 쪽을 보여 주는 화살표 */
 const arr=(g,L)=>{const a=curveArrow([[0,0,0],[L/2,.13,0],[L,0,0]],.05);g.add(a);a.put=(c,th)=>{const x=c.x*U+(L<0?-.2:.2),C=Math.cos(th),S=Math.sin(th);a.position.set(x*C+.3*S,PY-x*S+.3*C,.2);a.rotation.z=-th};return a};
 const sway=(s,t)=>RM||s.hold!=null||!t?0:Math.max(0,t-(s.t0||0)-(s.ms||0));
 const solo=(get,o)=>()=>{o=o||{};const g=G(),d=mobile('A');g.add(d.g);if(o.lab)lab(g,'받침점',-.85,PY+.42,0);const ar=o.ar?arr(g,o.ar):null;return{g,fit:s=>fitM(s.nar),live:()=>true,pose(s,p,t){const m=get(p);d.set(m,sway(s,t),DB.cur);if(ar){ar.visible=p<.94;ar.put(m.L[o.i],m.th)}}}};

 /* ── 종이와 그린 모양 ── */
 const PC='#4A5560',lineP=(x,L,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();L.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()};
 const shp=(x,q,cx,y,k)=>{const B=MOB.pts(q.k,q.s*k,80).map(v=>[cx+v[0],y-v[1]]);x.save();x.beginPath();B.forEach((v,a)=>a?x.lineTo(v[0],v[1]):x.moveTo(v[0],v[1]));x.closePath();x.clip();x.strokeStyle=MOB.HUE[q.q];x.lineWidth=9;for(let a=-24;a<24;a++){x.beginPath();x.moveTo(cx+a*13-90,y+130);x.lineTo(cx+a*13+90,y-130);x.stroke()}x.restore();lineP(x,B.concat([B[0]]),PC,4)};
 const sketch=(x,L,cx,cy,k,up)=>{const j=(v,i)=>v+(rnd(i,7)-.5)*2.4;lineP(x,[[cx,cy-up],[cx+1,cy]],PC,4);[-.1,1.1].forEach(q=>lineP(x,[0,1,2,3,4,5,6].map(i=>[cx+(-15+i*5)*k,j(cy+q*k,i)]),PC,4));[-15,15].forEach(X=>lineP(x,[[cx+X*k,cy-.1*k],[cx+(X+Math.sign(X)*.3)*k,cy+.5*k],[cx+X*k,cy+1.1*k]],PC,4));x.fillStyle=PC;x.beginPath();x.arc(cx,cy,6,0,7);x.fill();
  L.forEach(q=>{const X=cx+q.x*k,Y=cy+1.2*k,T=MOB.top(q.k,q.s)*k;lineP(x,[[X,Y],[X,Y+q.y*k]],PC,4);shp(x,q,X,Y+q.y*k+T,k)})};
 const sheetT=d=>tex(canvas(1200,840,(x,W,H)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,W,H);x.strokeStyle='rgba(120,160,175,.22)';x.lineWidth=2;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*60,0);x.lineTo(i*60,H);x.moveTo(0,i*60);x.lineTo(W,i*60);x.stroke()}
  if(d==='A'||d==='one')sketch(x,MOB.AE,W/2,190,29,110);if(d==='B')sketch(x,MOB.BE,W/2,150,28,100);
  if(d==='two'){sketch(x,[{k:'st',s:9.4,q:2,x:-12,y:7}],560,120,25,80);sketch(x,MOB.AE.map(q=>Object.assign({},q,{s:7.6,x:q.x*.92})),810,360,22,212)}}));
 const paper=(p,d,w)=>{const e=std('#EFEBE0',{roughness:.95}),m=new T.Mesh(box(w,.024,w*.7),[e,e,std('#FFFFFF',{map:sheetT(d),roughness:.94}),e,e,e]);m.position.y=.014;m.receiveShadow=true;p.add(m);return m};
 /* 색연필(끝이 원점, 몸통이 +y) */
 function cpen(c){const g=G();M(g,cyl(.075,.075,1.75,6),phy(c,{roughness:.45,clearcoat:.3}),0,1.17,0);M(g,cyl(.075,.02,.24,16),std('#EBD3AC'),0,.175,0);M(g,cyl(.022,.004,.07,10),std(c),0,.035,0);M(g,cyl(.076,.076,.05,16),std('#F2EEE4'),0,2.03,0);return g}
 const penc=(g,x,z,r,c)=>{const p=c?cpen(c):pencil(),h=G();p.rotation.x=-Math.PI/2;h.add(p);h.rotation.y=r;h.position.set(x,.09,z);g.add(h);return h};
 const COL=['#B9574B','#5E93A8','#D9A441'];

 /* ── 준비물 ── */
 const ball=()=>{const g=G(),r=.62;M(g,sph(r*.95,28),std('#8F3A31',{roughness:1}),0,r,0);for(let i=0;i<34;i++){const a=M(g,new T.TorusGeometry(r*(.955+.03*rnd(i,3)),.036,7,54),yarnM,0,r,0,i%3);a.rotation.set(rnd(i,1)*3.14,rnd(i,2)*3.14,Math.floor(i/9)*.8)}const q=[[.45,.2,.42],[.75,.05,.55],[1.0,.045,.3],[.92,.045,-.1],[1.05,.045,-.4]].map(v=>new T.Vector3(...v));M(g,new T.TubeGeometry(new T.CatmullRomCurve3(q),40,.042,8),yarnM);contact(g,.06,.06,2,1.8,.55);return g};
 const tapeD=()=>{const g=G(),bd=phy('#5E7F86',{roughness:.45,clearcoat:.4}),s=new T.Shape();[[-.95,0],[1.05,0],[1.12,.42],[.92,.5],[.62,.28],[.2,.3],[-.3,.34],[-.7,.62],[-.95,.5]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));const e=new T.ExtrudeGeometry(s,{depth:.56,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3});e.translate(0,.03,-.28);M(g,e,bd);const r=G();r.position.set(-.22,.68,0);M(r,lat([[.3,-.2],[.56,-.2],[.56,.2],[.3,.2],[.3,-.2]],44),phy('#E9DFC4',{roughness:.25,clearcoat:.7})).rotation.x=Math.PI/2;M(r,cyl(.3,.3,.62,30),bd).rotation.x=Math.PI/2;g.add(r);M(g,box(.02,.02,.36),steel,1.09,.52,0);M(g,box(1.0,.012,.36),tapeM,.62,.86,0,1).rotation.z=-.62;contact(g,.05,.05,3,1.5,.5);return g};
 const item=k=>{const g=G();if(k==='paper'){for(let i=0;i<4;i++)M(g,box(1.9,.02,1.35),paperM,0,.012+i*.021,0).rotation.y=[.14,-.05,.06,-.02][i];contact(g,.05,.05,2.6,2,.35)}
  if(k==='draw'){COL.concat('#6E8F5C').forEach((c,i)=>penc(g,-.6+i*.42,1.0-(i%2)*.14,-.08+i*.03,c));contact(g,.05,0,2.3,2.5,.35)}
  if(k==='sci'){const s=scissors();s.scale.setScalar(.95);s.rotation.y=.5;s.position.set(.05,.03,.25);g.add(s);contact(g,.05,.1,2,2.2,.35)}
  if(k==='bar'){[[-.34,.02],[0,-.03],[.34,.05]].forEach(q=>{const s=straw(2.3,.12);s.position.set(0,.12,q[0]);s.rotation.y=q[1];g.add(s)});contact(g,.05,.05,3,1.5,.45)}
  if(k==='yarn'){const b=ball();b.scale.setScalar(.8);b.position.z=.15;g.add(b)}if(k==='tape'){const t=tapeD();t.scale.setScalar(.8);t.position.z=.15;g.add(t)}
  if(k==='clip')[[-.3,.1,.5],[.25,-.15,-.7],[.2,.45,1.6]].forEach(q=>{const c=clipG(),h=G();c.scale.setScalar(1.7);c.rotation.x=-Math.PI/2;h.add(c);h.rotation.y=q[2];h.position.set(q[0],.04,q[1]);g.add(h)});
  return g};

 /* 누운 카드(책상에서 위를 봄) */
 const flatC=(p,c,x,z)=>{const h=G(),k=card(c);k.g.rotation.x=-Math.PI/2;h.add(k.g);h.position.set(x,.05,z);p.add(h);k.h=h;return k};
 const two=()=>{const g=G(),D={A:mobile('A'),B:mobile('B')};g.add(D.A.g,D.B.g);return{g,on(s){const id=s.id==='B'?'B':'A';D.A.g.visible=id==='A';D.B.g.visible=id==='B';return[D[id],id]}}};
 const MK={
  pick(){const g=G(),a=mobile('A'),b=mobile('B'),c=G();a.set(MOB.done('A'),0,'A');b.set(MOB.done('B'),0,'B');paper(c,'',2.6);penc(c,.75,1.0,.75);contact(c,.05,.05,3.4,2.6,.28);const cs=scissors();cs.scale.setScalar(.7);cs.rotation.y=-.5;cs.position.set(-1.0,.04,1.55);c.add(cs);const yb=ball();yb.scale.setScalar(.72);yb.position.set(1.05,0,-1.25);c.add(yb);g.add(a.g,b.g,c);
   const L=[lab(g,'양쪽에 한 개씩',0,0,0,{sel:'A'}),lab(g,'양쪽에 두 개씩',0,0,0,{sel:'B'}),lab(g,'우리 생각대로',0,0,0,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:1.0,z:1.1,w:3.7,h:3.3,pit:.42}:{x:0,y:1.62,z:.3,w:6.2,h:2.1,pit:.2},hit:[{o:a.g,sel:'A'},{o:b.g,sel:'B'},{o:c,sel:'C'}],pose(s){const n=s.nar,k=n?.45:.6;yb.visible=!n;a.g.scale.setScalar(k);b.g.scale.setScalar(k);a.g.position.set(n?-1.85:-4.1,0,n?-.6:0);b.g.position.set(n?1.85:.15,0,n?-.6:0);c.position.set(n?0:4.15,0,n?2.75:-.35);c.scale.setScalar(.9);
     [a.g,b.g,c].forEach((q,i)=>{L[i].p.position.set(q.position.x,0,q.position.z+(i<2?(n?.75:1.25):n?1.35:1.55));L[i].sel=s.id==='ABC'[i]})}}},
  cards(){const g=G(),S={};cmat(g,11,5.2,0,.1);const P=COL.map(c=>penc(g,0,0,0,c));
   return{g,fit:s=>{const f=s.id!=='A';return s.nar?{x:0,y:.1,z:.1,w:2.35,h:f?2.5:1.6,pit:1.02}:{x:0,y:.1,z:.15,w:4.6,h:1.6,pit:.98}},pose(s){const k=(s.id==='A'?'A':'B')+(s.nar?'n':'');for(const q in S)S[q].g.visible=q===k;if(!S[k]){const h=G(),f=k[0]==='B',L=f?MOB.SET.B:MOB.SET.A;S[k]={g:h,C:L.map((c,i)=>{const n=L.length,z=f&&s.nar,o=flatC(h,c,z?(i%2?1:-1)*1.02:(i-(n-1)/2)*(f?1.95:s.nar?2.1:2.7),z?(i<2?-1:1)*1.02:0);o.h.rotation.y=[.08,-.06,.05,-.08][i];contact(h,o.h.position.x+.06,o.h.position.z+.06,c.s*U*1.5,c.s*U*1.5,.35,.045);return o})};g.add(h)}S[k].C.forEach(o=>o.paint(s.id));
     P.forEach((o,i)=>{o.visible=!s.nar&&s.id==='A';o.position.set(3.1+i*.42,.12,1);o.rotation.y=-.12+i*.07})}}},
  bal:solo(()=>MOB.ask('',1),{lab:1}),balin:solo(p=>MOB.ask('in',p),{ar:.8,i:0}),balout:solo(p=>MOB.ask('out',p),{ar:-.7,i:0}),
  draw(){const g=G(),S={};cmat(g,8.6,5,0,.1);penc(g,2.95,1.75,.5);COL.slice(0,2).forEach((c,i)=>penc(g,-3.1-i*.4,1.2,.06-i*.05,c));contact(g,.05,.12,6.4,4.6,.25,.03);
   return{g,fit:s=>({x:0,y:.1,z:.05,w:s.nar?2.6:4.1,h:1.95,pit:1.0}),pose(s){for(const k in S)S[k].visible=k===s.d;if(!S[s.d]){S[s.d]=paper(g,s.d,5);S[s.d].position.y=.04}}}},
  kit:()=>kitScene(()=>KITL,item),
  /* 1 카드 오리기: 도화지에 그린 카드를 가위로 돌아가며 오림 */
  cut(){const g=G(),S={};cmat(g,9.6,5.6,0,.1);const sc=scissors();sc.scale.setScalar(.72);g.add(sc);const P=COL.map((c,i)=>penc(g,3.75+i*.36,-.4+i*.1,-.06+i*.06,c));
   return{g,fit:s=>s.nar?{x:0,y:.1,z:.05,w:2.75,h:2.3,pit:1.05}:{x:0,y:.1,z:.12,w:4.6,h:2.05,pit:1.02},pose(s,p){const id=s.id==='B'?'B':'A',L=MOB.SET[id],B=id==='B',pos=i=>B?[(i%2?1:-1)*.95,(i<2?-1:1)*.92+.05]:[(i?1:-1)*1.12,.05];for(const q in S)S[q].g.visible=q===id;
     if(!S[id]){const h=G(),W=4.7,H=3.9,sh=new T.Shape([[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2]].map(q=>new T.Vector2(...q)));L.forEach((c,i)=>{const q=pos(i);sh.holes.push(new T.Path(MOB.pts(c.k,c.s*U*.985,90).map(v=>new T.Vector2(v[0]+q[0],v[1]-q[1]))))});const e=new T.ExtrudeGeometry(sh,{depth:.02,bevelEnabled:false});e.rotateX(-Math.PI/2);const m=M(h,e,std('#FFFDF7',{roughness:.95,transparent:true}),0,.03,0);
       const C=L.map((c,i)=>{const q=pos(i),o=flatC(h,c,q[0],q[1]),N=MOB.pts(c.k,c.s*U,160);N.push(N[0]);const ge=new T.TubeGeometry(new T.CatmullRomCurve3(N.map(a=>new T.Vector3(a[0]+q[0],.075,-a[1]+q[1]))),320,.013,5),ln=M(h,ge,new T.MeshBasicMaterial({color:'#5B4632'}),0,0,0,1);return{o,ln,N,q,n:ge.index.count}});S[id]={g:h,m,C};g.add(h)}
     const o=S[id],n=L.length,E=.74,f2=sm(p,.78,1);let on=0;o.C.forEach((q,i)=>{q.o.paint(id);const k=cl((p-i/n*E)/(E/n));q.ln.geometry.setDrawRange(0,Math.floor(q.n*k/15)*15);q.ln.visible=k>0&&p<.8;if(k>0)on=i;q.o.h.position.set(q.q[0]*(1+f2*.1),.05+f2*.02,q.q[1]*(1+f2*.08))});
     /* 가위 날이 오리는 선을 따라감 */
     const c=o.C[on],k=cl((p-on/n*E)/(E/n)),j=Math.min(159,Math.floor(k*159)),A=c.N[j],Z=c.N[j+1],a=Math.atan2(-(Z[0]-A[0]),Z[1]-A[1]),f=sm(p,.75,.9),bk=.75;sc.open(p<.74?.16+.13*Math.abs(Math.sin(p*70)):.2);
     sc.position.set(lerp(A[0]+c.q[0]+Math.sin(a)*bk,s.nar?1.75:3.4,f),.1,lerp(-A[1]+c.q[1]+Math.cos(a)*bk,s.nar?2.45:1.55,f));const e=s.nar?-1.2:.35,da=Math.atan2(Math.sin(e-a),Math.cos(e-a));sc.rotation.y=a+da*f;
     const w=sm(p,.76,1);o.m.position.set(0,.03,-w*3.4);o.m.material.opacity=1-sm(p,.86,1);o.m.visible=p<1;P.forEach(q=>q.visible=!s.nar)}}},
  /* 2 실 붙이기 */
  tie(){const g=G(),S={};cmat(g,10.4,5.6,0,.1);const yb=ball(),td=tapeD();td.scale.setScalar(.8);td.position.set(4.3,0,-1.35);td.rotation.y=-.25;yb.position.set(-4.35,0,-1.3);g.add(yb,td);
   return{g,fit:s=>s.nar?(s.id==='B'?{x:0,y:.1,z:.1,w:2.2,h:3.2,pit:1.05}:{x:0,y:.1,z:-.1,w:2.35,h:2.4,pit:1.05}):{x:0,y:.1,z:0,w:4.9,h:2.0,pit:1.0},pose(s,p){const id=s.id==='B'?'B':'A',L=MOB.SET[id],B=id==='B',k=id+(s.nar?'n':'');for(const q in S)S[q].g.visible=q===k;yb.visible=td.visible=!s.nar;
     if(!S[k]){const h=G(),n=L.length;S[k]={g:h,C:L.map((c,i)=>{const nb=s.nar&&B,x=nb?(i%2?1:-1)*1.02:(i-(n-1)/2)*(B?1.75:s.nar?2.15:2.9),z=nb?(i<2?-1.1:1.9):1.0,o=flatC(h,c,x,z),T0=MOB.top(c.k,c.s)*U,l=(c.y>6?1.75:1.05)*(nb&&c.y>6?.75:1),pts=[0,.18,.4,.65,.85,1].map((t,j)=>new T.Vector3(Math.sin(j*1.7+i)*.07*(j>1?1:0),0,-(T0-.22)-t*(l+.22))),y=M(h,new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.045,8),yarnM),tp=M(h,box(.42,.014,.3),tapeM,x,0,z-T0+.13,1);contact(h,x+.06,z+.06,c.s*U*1.45,c.s*U*1.45,.32,.045);return{o,y,tp,x,z}})};g.add(h)}
     const n=L.length;S[k].C.forEach((q,i)=>{q.o.paint(id);const a=i/n*.72,e=sm(p,a,a+.2),f=sm(p,a+.14,a+.3);q.y.position.set(lerp(q.x-1.2,q.x,e),lerp(1.1,.115,e),lerp(q.z-.9,q.z,e));q.y.visible=p>=a;q.tp.visible=f>0;q.tp.position.y=lerp(.9,.17,f);q.tp.rotation.z=(1-f)*.4})}}},
  /* 3~6 수수깡에 매달기 */
  mob(){const D=two(),g=D.g,lb=lab(g,'받침점',.72,PY+.4,0),a1=arr(g,.8),a2=arr(g,-.7);
   return{g,fit:s=>s.st===3?(s.nar?{x:0,y:4.6,z:0,w:3.3,h:1.9,pit:.14}:{x:0,y:4.75,z:0,w:3.6,h:1.55,pit:.14}):fitM(s.nar),live:s=>s.st!==3,pose(s,p,t){const[d,id]=D.on(s),m=MOB.make(id,s.st,p);d.set(m,sway(s,t),id);
     lb.on=s.st===3&&p>.8;const q=s.st===3?p:1,k=sm(q,0,.4),f=sm(q,.35,.85);d.bar.position.set((1-k)*.55,lerp(PY-1.05,PY,k),(1-k)*.9);d.cy.visible=q>.3;d.cy.set([0,PY+.78,0],[0,lerp(PY+.7,PY,f),0]);d.kn.scale.set(1,lerp(1.9,1,f),lerp(1.9,1,f));d.kn.visible=d.kb.visible=f>.05;
     const r=m.from,on=r&&p<.95;a1.visible=!!on&&r[2]<0;a2.visible=!!on&&r[2]>0;if(on)(r[2]<0?a1:a2).put(m.L[r[1]],m.th)}}},
  mine(){const D=two();return{g:D.g,fit:s=>fitM(s.nar),live:()=>true,pose(s,p,t){const[d,id]=D.on(s);d.set(MOB.mine(id,s.lev),sway(s,t),s.id)}}},
  fix0:solo(()=>MOB.fix('',0)),fnear:solo(p=>MOB.fix('near',p),{ar:.8,i:0}),ffar:solo(p=>MOB.fix('far',p),{ar:.8,i:1}),fclip:solo(p=>MOB.fix('clip',p)),fsmall:solo(p=>MOB.fix('small',p)),
  /* 우리 생각대로: 쓸 만한 재료를 늘어놓은 책상 */
  idea(){const g=G();cmat(g,11,5.2,0,.2);const P=[['paper',-4.0,-1.0],['draw',-1.75,-1.0],['yarn',.35,-1.15],['tape',2.6,-1.1],['bar',-3.7,1.35],['sci',-1.35,1.3],['clip',.55,1.45]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]}),pg=G();paper(pg,'',2.3);penc(pg,.7,.85,.7);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.1,z:.35,w:3.4,h:3.6,pit:.95}:{x:0,y:.3,z:.25,w:5.7,h:2.25,pit:.75},pose(s){P.forEach((q,i)=>{const n=s.nar;q[0].scale.setScalar(n?.86:1);q[0].position.set(n?((i%3)-1)*2.15:q[1][1],0,n?(Math.floor(i/3)-1)*2.1:q[1][2])});pg.position.set(s.nar?.75:3.4,.03,s.nar?2.35:1.35)}}},
  one(){const D=two();return{g:D.g,fit:()=>({x:0,y:3.02,z:0,w:3.7,h:3.3,pit:.1}),pose(s){const[d,id]=D.on(s);d.set(MOB.done(id),0,id)}}}
 };
 return MK};
