/* ───────── 입체 실험대: 생물의 한살이 ─────────
   싹 튼 씨·케일이 자라는 값은 data.js(seedStage·kaleAt) 그대로, 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   무씨를 누르면 숨은 원래 그림의 [data-seed]를 눌러 번호가 붙음 */
let lump,weave,lenM,frM,gloveM;   /* 공용 틀의 물건이 찾는 재질(make에서 채움) */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const RX=t=>t==='temp'?[-3.5,-.6]:[-1.95,1.95],LX=1.62,KX=[-1.95,1.95];
 const cond=(t,p,cup)=>{const v=VARS[(t[0]==='k'?'kale-'+t.slice(1):'seed-'+t)];return cup===p?v.cA:v.cB};
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,f=fxi(),p=pIdx(),kn=r.p!=null&&has(v.dec)?1:0,t=v.cond;
  if(id==='tools'||id==='ktools')return{k:'tools'+v.no,on:r.done[id]||f===id?1:0,fx:f};
  /* 좁은 화면은 그림 아래 글(LEG)이 있어 이름표를 짧게 */const nm=[0,1].map(c=>narrow()?(v.exp==='kale'?'':L2(c)):L2(c)+' · '+(kn?labOf(v,c):'?'));
  if(v.exp==='kale'){const ob=s.k==='obs',d=s.k==='concl'?14:ob?KDAYS[r.dk]:0;
   const o={k:'kale',v:t,p,d,tag:has('ktag')||s.k==='plan'?1:0,nm:has('ktag')||s.k==='plan'?nm:['',''],ap:id==='kplace'&&!has('kplace')?1:0,sh:t==='light'&&kn&&!ob&&s.k!=='concl'?1:0,fx:f,aw:has(t==='water'?'kwater':'kwater2')&&(!ob||r.care[r.dk])&&s.k!=='concl'?1:0};
   if(UI.fx&&f==='days'){o.d0=UI.fx.from;o.d=UI.fx.to}
   if(id==='kplace'&&has('kplace'))o.note=t==='light'?'같은 곳 · 같은 온도와 바람':'같은 곳 · 같은 햇빛과 온도';
   if(narrow()&&ob)o.f={x:0,y:1.7,z:0,w:3.6,h:1.9,pit:.14};return o}
  if(s.k==='obs'||s.k==='concl'){const d=s.k==='concl'?5:SDAYS[r.dk],ob=s.k==='obs',ct=ob&&!r.rec[r.dk];
   const o={k:'lens',v:t,p,d,nm,mk:ob?UI.marks.map(m=>m.slice()):[[],[]],hint:ob&&UI.hint||null,fx:f,keep:1};
   if(narrow()){const c=UI.lens;o.f={x:c?LX:-LX,y:1.48,z:0,w:1.62,h:1.75,pit:.42}}return o}
  const pv=s.k==='plan'?1:0,h=q=>pv||has(q)?1:0,wat=c=>has('water')&&(kn||t!=='water')&&cond(t,p,c).water?1:0;
  const o={k:'rig',v:t,id,p,wick:h('wick'),lie:h('felt'),nest:h('nest'),small:id==='water'?0:1,water:[wat(0),wat(1)],seeds:has('seed')?1:0,
   box:[0,1].map(c=>(t==='light'&&kn&&c!==p)||(t==='temp'&&has('boxes'))?1:0),fr:t==='temp'&&has('fridge')?1-p:-1,nm,fx:f};
  if((id==='place'||id==='darkbox')&&has(id))o.note=t==='light'?'같은 곳 · 같은 온도':'같은 곳 · 같은 온도와 빛';
  return o}
 const B={wick:1,lie:1,nest:0,small:1,water:[0,0],seeds:0,box:[0,0],fr:-1,nm:['',''],v:'water',p:0,k:'rig',id:'',one:1};
 function intro(no,k){const K0={k:'kale',v:'water',p:0,d:0,tag:0,nm:['',''],sh:0};
  if(k==='wick')return Object.assign({},B,{f:{x:0,y:2.72,z:0,w:1.7,h:1.36,pit:.32}});
  if(k==='nest')return Object.assign({},B,{nest:.45,arr:1,f:{x:0,y:1.95,z:0,w:2.2,h:2,pit:.24}});
  if(k==='seed')return Object.assign({},B,{nest:1,seeds:1,pk:1,f:{x:.2,y:2.05,z:0,w:1.9,h:1.55,pit:.62}});
  if(k==='obs')return{k:'lens',v:'water',p:0,d:0,nm:['',''],mk:[[],[]],one:1,f:{x:-LX-.1,y:1.25,z:0,w:1.9,h:1.55,pit:.42}};
  if(k==='pots')return Object.assign(K0,{f:{x:0,y:1.35,z:0,w:3.7,h:2.5,pit:.16}});
  if(k==='tag')return Object.assign(K0,{tag:1,f:{x:KX[0],y:1.05,z:0,w:1.7,h:1.35,pit:.14}});
  if(k==='care')return Object.assign(K0,{one:1,fx:'kwater',p:0,still2:.6,f:{x:KX[0]+.5,y:1.85,z:0,w:2.5,h:2,pit:.14},P:.6});
  if(k==='look')return Object.assign(K0,{f:{x:KX[0],y:1.95,z:0,w:1.7,h:1.25,pit:.22}});return null}
 const home=no=>no===1?Object.assign({},B,{one:0,nest:1,seeds:1,f:{x:0,y:1.1,z:0,w:4.4,h:1.42,pit:.4}}):{k:'kale',v:'water',p:0,d:0,tag:0,nm:['',''],sh:0,f:{x:0,y:1.5,z:0,w:4.4,h:1.62,pit:.16}};
 const sheet=q=>q&&(q.k==='lens'?Object.assign({nm:['가','나'],mk:[[],[]],f:{x:0,y:.86,z:0,w:3.3,h:1.76,pit:.42}},q):Object.assign({nm:['',''],sh:0,f:{x:0,y:1.75,z:0,w:4,h:1.95,pit:.14}},q));

 function make(K){const{T,R,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,arrow,at,mixc,cl,ease,sm,rnd,steel,dark,glass,glassIn,rim,edge,FF}=K;
  R.localClippingEnabled=true;
  lump=function(w,h,d,e,no,seed){const g=new T.SphereGeometry(1,36,26),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+no*(Math.sin(x*5+seed)*Math.sin(y*6+seed*2)*Math.sin(z*5+seed*3));p.setXYZ(i,f(x)*w*n,f(y)*h*n,f(z)*d*n)}g.computeVertexNormals();return g};
  gloveM=phy('#F1F4F7',{roughness:.6});frM=phy('#2F68B0',{roughness:.3});lenM=phy('#D6EDF7',{transparent:true,opacity:.24,depthWrite:false});
  const rep=(t,x,y)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
  const say=(e,t)=>{e.visible=!!t;if(t)setTag(e,t)};

  /* ── 부직포: 섬유가 엉킨 결 ── */
  const fibre=(c,w)=>canvas(512,512,(x,W)=>{x.fillStyle=c;x.fillRect(0,0,W,W);for(let i=0;i<900;i++){const a=rnd(i,1)*6.28,l=20+rnd(i,2)*70,px=rnd(i,3)*W,py=rnd(i,4)*W;x.strokeStyle=rnd(i,5)>.5?'rgba(255,255,255,'+w+')':'rgba(110,98,72,'+w*.42+')';x.lineWidth=.8+rnd(i,6)*1.4;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a)*l*.5+8,py+Math.sin(a)*l*.5-8,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}});
  const fT=tex(fibre('#F3ECDA',.5)),fB=tex(fibre('#808080',.6)),wT=tex(fibre('#C9D3CE',.3));[fT,fB,wT].forEach(t=>rep(t,1,1));
  weave=fB;
  const feltM=std('#FFFFFF',{map:fT,bumpMap:fB,bumpScale:1.6,roughness:.97,side:T.DoubleSide}),wetM=phy('#FFFFFF',{map:wT,bumpMap:fB,bumpScale:1.1,roughness:.42,clearcoat:.35,clearcoatRoughness:.4,side:T.DoubleSide});

  /* ── 무씨와 싹: 0 마른 씨 · 1 부푼 씨 · 2 뿌리 · 3~5 떡잎 ── */
  const cs=canvas(128,128,(x,w)=>{x.fillStyle='#9A5F38';x.fillRect(0,0,w,w);for(let i=0;i<700;i++){x.fillStyle=rnd(i,2)>.5?'rgba(60,28,12,.22)':'rgba(220,160,110,.16)';x.fillRect(rnd(i,3)*w,rnd(i,4)*w,2,2)}});
  const coatD=std('#FFFFFF',{map:tex(cs),roughness:.62}),coatW=phy('#B98566',{map:tex(cs),roughness:.35,clearcoat:.4}),rootM=std('#FBF6E6',{roughness:.6}),stemL=std('#A9CF7C',{roughness:.55}),stemD=std('#F2E9BE',{roughness:.55}),flesh=std('#E9DDB4',{roughness:.7});
  const leafL=[std('#5CA637',{roughness:.5,side:T.DoubleSide}),std('#74BD4C',{roughness:.5,side:T.DoubleSide})],leafD=[std('#E9DD86',{roughness:.55,side:T.DoubleSide}),std('#DCCF70',{roughness:.55,side:T.DoubleSide})];
  const sG=(()=>{const g=sph(.1,20);g.scale(1,.8,.84);return g})(),rG=tube([[0,.03,0],[.05,.04,.08],[.09,.0,.16],[.06,-.005,.25],[.1,-.01,.34]],.02,20),hG=cyl(.026,.032,1,10);
  const cG=(()=>{const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.05,.02,.13,.05,.135,.13);s.bezierCurveTo(.135,.2,.06,.225,0,.175);s.bezierCurveTo(-.06,.225,-.135,.2,-.135,.13);s.bezierCurveTo(-.13,.05,-.05,.02,0,0);const g=new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:14}),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,p.getZ(i)+x*x*1.7-y*y*.7)}g.computeVertexNormals();g.rotateX(-Math.PI/2);return g})();
  /* 떡잎이 -z 쪽으로 뻗음 */
  function sprout(i){const g=G(),coat=M(g,sG,coatD,0,.07,0),cap2=M(g,sG,coatW,.13,.05,.1),rt=M(g,rG,rootM,.02,.02,.03),tp=G(),st=M(g,hG,stemL,0,.5,0),L=[0,1].map(k=>{const o=G();o.rotation.y=k*Math.PI;const m=M(o,cG,leafL[k]);m.rotation.x=.32;tp.add(o);return m}),ng=M(tp,sph(.03,10),stemL,0,0,0);g.add(tp);g.rotation.y=rnd(i,21)*6.28;coat.rotation.set(rnd(i,3)*.5,rnd(i,4)*3,0);cap2.scale.set(.85,.7,.6);const yw=g.rotation.y;
   let key='';g.set=(st0,dk,u,pr)=>{const k=[st0,dk,u.toFixed(3),pr].join();if(k===key)return;key=k;const q=s=>s>=3?1:0,on=q(st0),lp=(a,b)=>a+(b-a)*u,HL=[0,0,0,.13,.22,.3],HD=[0,0,0,.24,.38,.5],H=dk?HD:HL,SL=[0,0,0,1,1.2,1.36],h=lp(H[pr],H[st0]),sc=lp(pr>=3?SL[pr]:0,on?SL[st0]:0)*(dk?.78:1);
     coat.visible=!on||(pr<3&&u<.4);coat.material=st0>=1&&(pr>=1||u>.3)?coatW:coatD;const sw=lp(pr>=1?1.24:1,st0>=1?1.24:1);coat.scale.set(sw,sw,sw*(st0===2?1.06:1));cap2.visible=!!on&&!coat.visible;
     rt.visible=st0>=2;const rl=st0>=2?(pr>=2?1:Math.max(.02,u)):0;rt.scale.set(Math.max(.3,rl),1,Math.max(.02,rl))
     ;st.visible=tp.visible=!!on&&h>.01&&sc>.01;if(st.visible){const ln=dk?.24:.12*(rnd(i,9)-.5);st.material=ng.material=dk?stemD:stemL;st.scale.set(dk?1.15:1,h,dk?1.15:1);st.rotation.z=ln;st.position.set(-Math.sin(ln)*h/2,.03+Math.cos(ln)*h/2,0);tp.position.set(-Math.sin(ln)*h,.03+Math.cos(ln)*h,0);tp.scale.setScalar(sc);tp.rotation.y=dk?.6:0;L.forEach((m,k)=>{m.material=(dk?leafD:leafL)[k];m.rotation.x=lp(pr>=3?.3:1.1,.3)})}
     /* 화면 앞쪽에서 떡잎 두 장이 좌우로 보이게 */g.rotation.y=on?(rnd(i,22)-.5)*1.1+Math.PI/2*(rnd(i,23)>.75?.35:1)*u+(1-u)*0:yw};return g}
  /* TP(원래 그림의 씨 자리)를 그대로 씀 → 돋보기와 컵 속이 같은 자리 */
  function bed(r){const g=G(),S=TP.map((q,i)=>{const s=sprout(i);s.position.set(q[0]/114*r,0,q[1]/114*r);g.add(s);return s});g.S=S;return g}

  /* ── 투명 용기 ── */
  const wall=(p,geo,ns)=>{M(p,geo,glassIn,0,0,0,1).renderOrder=2;M(p,geo,glass,0,0,0,1).renderOrder=6;M(p,geo,edge,0,0,0,1).renderOrder=6};
  const ring=(p,r,y,t)=>{const m=M(p,tor(r,t||.02),rim,0,y,0,1);m.rotation.x=Math.PI/2;m.renderOrder=7;return m};
  const liqM=()=>phy('#4FAEE4',{transparent:true,opacity:.66,roughness:.12,clearcoat:.6,side:T.DoubleSide,depthWrite:false});
  function vessel(prof,o){o=o||{};const Hh=prof[prof.length-1][1],rAt=h=>{for(let i=1;i<prof.length;i++)if(h<=prof[i][1]){const a=prof[i-1],b=prof[i];return a[0]+(b[0]-a[0])*(h-a[1])/((b[1]-a[1])||1)}return prof[prof.length-1][0]};
   const g=G(),t=.05,b0=o.foot||0,out=(o.outer||[[0,0]]).concat(prof.map(q=>[q[0]+t,q[1]+(q[1]===0?-t*.6:0)])),wall=lat(out,56);
   const body=G();g.add(body);body.position.y=b0+t;M(body,wall,glassIn,0,0,0,1).renderOrder=2;M(body,wall,glass,0,0,0,1).renderOrder=6;M(body,wall,edge,0,0,0,1).renderOrder=6;const r=M(body,tor(rAt(Hh)+t/2,.028),rim,0,Hh,0,1);r.rotation.x=Math.PI/2;r.renderOrder=7;
   if(o.foot){M(body,cyl(.09,.13,o.foot-.05,24),glass,0,-(o.foot)/2-.02,0,1).renderOrder=6;M(body,cyl(.09,.13,o.foot-.05,24),edge,0,-(o.foot)/2-.02,0,1).renderOrder=6;const f=lat([[0,0],[.6,0],[.6,.04],[.12,.1]],48);[glass,edge].forEach(m=>M(body,f,m,0,-o.foot-t,0,1).renderOrder=6);const f2=M(body,tor(.6,.022),rim,0,-o.foot-t+.02,0,1);f2.rotation.x=Math.PI/2}
   const m=liqM(o.ju),pl=new T.Plane(new T.Vector3(0,-1,0),0);m.clippingPlanes=[pl];const full=M(body,lat([[0,0]].concat(prof),48),m,0,.01,0,1);full.renderOrder=3;const dm=liqM(o.ju);dm.color.set(o.ju?'#FFB04A':'#8FD3F5');const disc=M(body,new T.CircleGeometry(1,48),dm,0,0,0,1);disc.rotation.x=-Math.PI/2;disc.renderOrder=4;
   const st=.105,P=[];for(let y=st/2;y<Hh;y+=st){const R1=rAt(y);for(let x=-R1;x<=R1;x+=st)for(let z=-R1;z<=R1;z+=st)if(x*x+z*z<=R1*R1)P.push(x,y)}
   const vol=h=>{let a=0;const n=60;for(let i=0;i<n;i++){const q=rAt((i+.5)*h/n);a+=Math.PI*q*q*h/n}return a};const lev=v=>{let a=0,b=Hh;for(let i=0;i<24;i++){const c=(a+b)/2;if(vol(c)<v)a=c;else b=c}return a};
   const buf=new Float32Array(P.length/2),wp=new T.Vector3();
   return{g,body,rAt,H:Hh,lev,b0:b0+t,col(ju){m.color.set(ju?'#F08E1E':'#4FAEE4');dm.color.set(ju?'#FFB04A':'#8FD3F5');m.opacity=ju?.9:.68;dm.opacity=ju?.9:.68},
    /* 똑바로 선 용기에 v만큼 */
    fill(v){const on=v>.004;full.visible=disc.visible=on;if(!on)return;const h=lev(v);g.updateWorldMatrix(true,true);body.getWorldPosition(wp);pl.normal.set(0,-1,0);pl.constant=wp.y+h+.01;disc.position.y=h+.008;disc.scale.setScalar(rAt(h))},
    /* 기울인 용기(회전 z = a)에 처음 v만큼 담겼을 때 → 남은 양을 돌려줌 */
    tilt(v,a){const c=Math.cos(a),q=Math.sin(a),n=buf.length;for(let i=0;i<n;i++)buf[i]=P[i*2]*q+P[i*2+1]*c;const S=buf.slice().sort(),i0=Math.min(n-1,Math.floor(v/(st*st*st))),R1=rAt(Hh),lip=Hh*c-R1*Math.abs(q);const y=Math.min(S[i0],lip);let k=0;while(k<n&&S[k]<y)k++;const left=Math.min(v,k*st*st*st);disc.visible=false;full.visible=left>.02;g.updateWorldMatrix(true,true);body.getWorldPosition(wp);pl.constant=wp.y+y;return left}}}
  const bigG=lat([[0,.02],[.74,.02],[.79,.07],[1,2.1],[1.05,2.13]],64),smG=lat([[.075,0],[.49,0],[.53,.04],[.965,1.0],[1.075,1.02],[1.08,.99]],64),watG=lat([[0,0],[.755,0],[.77,.05],[.845,1]],56),LV=.78;
  const wtM=phy('#4FAEE4',{transparent:true,opacity:.62,roughness:.1,clearcoat:.8,depthWrite:false}),wtT=phy('#8FD3F5',{transparent:true,opacity:.75,roughness:.08,clearcoat:1,depthWrite:false});
  function bigCup(){const g=G(),q=G();g.add(q);q.position.y=.07;M(q,watG,wtM,0,0,0,1).renderOrder=3;const d=M(q,new T.CircleGeometry(.84,48),wtT,0,1,0,1);d.rotation.x=-Math.PI/2;d.renderOrder=4;wall(g,bigG);ring(g,1.03,2.12);ring(g,.76,.05,.014);return{g,lev:v=>{q.visible=v>.01;q.scale.y=Math.max(.01,v*(LV-.07))}}}
  const strip=(w,h)=>{const g=new T.BoxGeometry(w,h,.034,3,18,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+Math.sin(p.getY(i)*7)*.022);g.computeVertexNormals();return g};
  function smallCup(){const g=G(),w=G(),up=G();g.add(w);wall(g,smG);ring(g,1.07,1.01);ring(g,.51,.02,.014);ring(g,.085,.005,.012);
   const tl=M(w,strip(.15,1.02),feltM,0,-.49,0),tw=M(w,strip(.156,1.02),wetM,0,-.49,0);tw.scale.set(1,1,1.12);w.add(up);up.position.y=.02;M(up,strip(.15,.42),feltM,0,.21,0);
   const f=G();g.add(f);M(f,cyl(.545,.53,.06,56),feltM,0,.09,0);const fw=M(f,cyl(.547,.532,.062,56),wetM,0,.091,0),b=bed(.55);b.S.forEach(s=>s.scale.setScalar(.55));b.position.y=.118;g.add(b);
   return{g,w,up,f,fw,tl,tw,b,wet(u){tw.visible=u>.01;const h=sm(u,0,.55);tw.scale.y=Math.max(.02,h);tw.position.y=-1+.51*Math.max(.02,h);const r=sm(u,.45,1);fw.visible=r>.01;fw.scale.set(Math.max(.02,r),1,Math.max(.02,r))}}}
  const sLab=(p,t,w,h,x,y,z,o)=>decal(p,w,h,(c,W,H)=>{c.fillStyle='#FFFFFF';c.fillRect(0,0,W,H);c.strokeStyle='#8D98A3';c.lineWidth=W*.02;c.strokeRect(W*.02,W*.02,W*.96,H-W*.04);c.fillStyle='#1F2836';c.textAlign='center';c.textBaseline='middle';let z=H*.6;do{c.font='800 '+z+'px '+FF;z-=2}while(c.measureText(t).width>W*.84&&z>10);c.fillText(t,W/2,H*.53)},x,y,z,Object.assign({solid:1},o||{}));
  const boxM=std('#FFFFFF',{roughness:.86,map:tex(canvas(256,256,(x,w)=>{x.fillStyle='#3A332D';x.fillRect(0,0,w,w);for(let i=0;i<64;i++){x.fillStyle='rgba('+(i%2?'255,235,210,.035':'0,0,0,.09')+')';x.fillRect(i*4,0,2,w)}}))}),tapeM=std('#5A4F45',{roughness:.5});
  function darkBox(){const g=G();M(g,rbox(2.5,2.78,2.5,.05),boxM,0,0,0);M(g,box(.34,.012,2.52),tapeM,0,2.785,0,1);[1.256,-1.256].forEach(z=>M(g,box(.34,.7,.01),tapeM,0,2.43,z,1));[[1,0],[-1,0]].forEach(([s])=>M(g,box(.012,.05,2.5),tapeM,s*1.25,.03,0,1));sLab(g,'어둠상자',1.25,.44,0,1.35,1.262);return g}
  function shadeBox(){const m=std('#F4F6F7',{roughness:.7}),g=G(),W=2.95,H=3.75;M(g,rbox(W,H,W,.08),m,0,0,0);M(g,box(W+.06,.09,W+.06),std('#DDE3E7',{roughness:.7}),0,H-.02,0);M(g,box(W+.05,.07,W+.05),std('#DDE3E7',{roughness:.7}),0,.035,0);
   const hl=std('#46525D',{roughness:.9}),hg=new T.CircleGeometry(.085,24),rg=new T.RingGeometry(.085,.12,28),rm2=std('#C4CCD2',{roughness:.6});for(let q=0;q<4;q++){const f=G();f.rotation.y=q*Math.PI/2;g.add(f);[.42,H-.42].forEach(y=>{for(let i=0;i<6;i++){M(f,hg,hl,-1.05+i*.42,y,W/2+.004,1);M(f,rg,rm2,-1.05+i*.42,y,W/2+.006,1)}})}
   return g}
  function packet(){const g=G(),b=lump(.5,.68,.075,.42,.0,1);M(g,b,std('#D8B27C',{roughness:.85}),0,0,0);M(g,box(.94,.13,.1),std('#B98F55',{roughness:.8}),0,.62,0);decal(g,.72,.78,(x,w,h)=>{x.fillStyle='#FFFFFF';x.beginPath();x.roundRect(4,4,w-8,h-8,w*.08);x.fill();x.fillStyle='#8A5230';[[.3,.62],[.52,.7],[.7,.58],[.42,.84],[.64,.86]].forEach(q=>{x.beginPath();x.ellipse(q[0]*w,q[1]*h,w*.07,w*.055,q[0]*4,0,7);x.fill()});x.fillStyle='#1F2836';x.font='800 '+w*.3+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('무씨',w/2,h*.28)},0,-.08,.079);return g}

  /* ── 창문(햇빛이 드는 곳) ── */
  function windowOf(){const g=G(),f=std('#EDF0F2',{roughness:.5});const sk=canvas(256,256,(x,w)=>{const q=x.createLinearGradient(0,0,0,w);q.addColorStop(0,'#8EC6EC');q.addColorStop(1,'#DDF0FA');x.fillStyle=q;x.fillRect(0,0,w,w);const s=x.createRadialGradient(185,58,8,185,58,70);s.addColorStop(0,'#FFFDF0');s.addColorStop(.28,'#FFEFA8');s.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=s;x.fillRect(0,0,w,w);x.fillStyle='rgba(255,255,255,.85)';[[60,150,34],[92,140,40],[126,152,30],[40,158,24]].forEach(c=>{x.beginPath();x.ellipse(c[0],c[1],c[2],c[2]*.5,0,0,7);x.fill()});x.fillStyle='#9CC69A';x.beginPath();x.moveTo(0,215);x.quadraticCurveTo(80,185,150,212);x.quadraticCurveTo(210,190,256,208);x.lineTo(256,256);x.lineTo(0,256);x.fill()});
   M(g,new T.PlaneGeometry(2.7,2.7),new T.MeshBasicMaterial({map:tex(sk),color:'#E6EAEE',toneMapped:false}),0,0,0,1);[[0,1.42,2.98,.16],[0,-1.42,2.98,.16]].forEach(a=>M(g,box(a[2],a[3],.16),f,a[0],a[1],.05));[[-1.42],[1.42],[0]].forEach(a=>M(g,box(a[0]?.14:.09,2.8,.14),f,a[0],0,.05));M(g,box(2.7,.08,.12),f,0,0,.05);M(g,box(3.3,.1,.5),f,0,-1.54,.2);return g}

  /* ── 작은 냉장고 ── */
  function fridgeOf(){const g=G(),w=phy('#EEF2F4',{roughness:.32,clearcoat:.5}),inn=std('#FAFCFD',{roughness:.5,emissive:'#EAF4FA',emissiveIntensity:.18}),W=3.2,H=3.9,D=2.7,t=.16;
   M(g,box(W,H,t),w,0,H/2+.1,-D/2+t/2);[-1,1].forEach(s=>{M(g,box(t,H,D),w,s*(W/2-t/2),H/2+.1,0);M(g,box(.02,H-2*t,D-t),inn,s*(W/2-t-.012),H/2+.1,.05,1)});M(g,box(W,t,D),w,0,H+.02,0);M(g,box(W,t+.1,D),w,0,.13,0);M(g,box(W-2*t,H-2*t,.02),inn,0,H/2+.1,-D/2+t+.02,1);M(g,box(W-2*t,.02,D-t),inn,0,.24,.05,1);
   const sh=phy('#DDF0F6',{transparent:true,opacity:.45,roughness:.1,depthWrite:false});M(g,box(W-2*t-.04,.05,D-.5),sh,0,2.72,-.05,1);M(g,box(W-2*t-.04,.07,.05),rim,0,2.72,D/2-.3,1);const lp=M(g,box(.9,.06,.3),new T.MeshBasicMaterial({color:'#FFFFFF',toneMapped:false}),0,H-.1,-.3,1);
   /* 냉장실에 있는 물건 조금: 달걀 */[-.9,-.55,-.2].forEach(x=>M(g,sph(.17,18),std('#EBC9A4',{roughness:.6}),x,2.9,-.3).scale.y=1.2);
   const dr=G();dr.position.set(W/2,0,D/2);g.add(dr);const dm=M(dr,rbox(W,H-.12,.22,.05),w,-W/2,.16,.12);M(dr,box(W-.24,H-.4,.05),inn,-W/2,H/2+.1,-.03,1);M(dr,box(.1,1.5,.09),steel,-W+.26,2.15,.33);[1.45,2.85].forEach(y=>M(dr,box(.08,.08,.14),steel,-W+.26,y,.27));sLab(dr,'냉장고',.95,.36,-W/2,3.2,.236);contact(g,0,.15,4.3,3.9,.65);
   return{g,open(u){dr.rotation.y=1.95*u;lp.visible=u>.05}}}

  const pour=(g,V0)=>{const v=vessel([[.62,0],[.66,.08],[.7,1.5]]);g.add(v.g);const st=M(g,cyl(.055,.045,1,12),phy('#8FD3F5',{transparent:true,opacity:.8,roughness:.1}),0,0,0,1);const rA=.7;
   /* p 0~1 동안 (cx) 컵에 부음 → 남은 양 비율로 컵 물 높이 */
   v.run=(p,cx)=>{const on=p>0&&p<1;v.g.visible=on;st.visible=false;if(!on)return p>=1?1:0;const a=1.42*sm(p,.16,.66)*(1-sm(p,.8,.95)),A=1.42*sm(Math.min(p,.78),.16,.66),lx=-rA*Math.cos(a)-1.5*Math.sin(a),ly=-rA*Math.sin(a)+1.5*Math.cos(a),dn=ease(cl(p/.16)),aw=sm(p,.86,1);
    v.g.position.set(cx+.18-lx+aw*1.1,2.42-ly+(1-dn)*1.6+aw*.7,.35);v.body.rotation.z=a;let lf=v.left(A);if(a>.02&&p<.8)v.tilt(V0,a);else{if(a>.02)v.tilt(lf,a);else v.fill(p>.5?lf:V0)}
    const fr=cl((V0-lf)/(V0-v.left(1.42))),go=a>.62&&p<.76&&p>.2;if(go){st.visible=true;const y0=2.36,y1=.1+fr*LV;st.scale.y=y0-y1;st.position.set(cx+.12,(y0+y1)/2,.35)}return fr};
   v.off=()=>{v.g.visible=false;st.visible=false};const memo={};v.left=a=>{const k=a.toFixed(2);if(memo[k]==null){const keep=v.g.visible;memo[k]=a>.02?v.tilt(V0,a):V0}return memo[k]};return v};

  const MK={};
  /* 장치 두 벌 */
  MK.rig=()=>{const g=G(),B2=[bigCup(),bigCup()],S2=[smallCup(),smallCup()],H=[G(),G()],BX=[darkBox(),darkBox()],PV=[pour(g,1.72),pour(g,1.72)],PK=[packet(),packet()],W=windowOf(),F=fridgeOf(),SH=[contact(g,0,.04,2.3,2.1,.42),contact(g,0,.04,2.3,2.1,.42)],BS=[contact(g,0,.1,4.2,4,.6),contact(g,0,.1,4.2,4,.6)];
   H.forEach((h,i)=>{h.add(B2[i].g,S2[i].g,BX[i]);g.add(h);g.add(PK[i])});g.add(W,F.g);W.position.set(-6.1,2.35,-3.4);F.g.position.set(3.55,0,-.35);
   const tg=[tag(g,'가',0,1.75,2.5,-.5),tag(g,'나',0,1.75,2.5,-.5)],nt=tag(g,'같은 곳',0,2.35,2.9,-.5),ar=arrow(g,[0,3.85,.1],[0,3.05,.1],'#FFD15C',.07);
   const drops=[0,1].map(()=>TP.map((q,i)=>{const m=M(g,sG,coatD);m.scale.setScalar(.55);return m}));
   const X=t=>RX(t),items=[0,1].map(c=>({x:RX('water')[c],y:1.2,z:0,w:1.6,h:1.35,pit:.45,n:c?'나 컵':'가 컵',bx:[2.2,2.3,2,1.15]}));
   return{g,items,fit(s){const tp=s.v==='temp',u=!s.nest||(s.id==='nest'&&s.fx);if(tp){if(s.id==='fridge'||s.fr>=0)return{x:.6,y:1.8,z:0,w:5.9,h:2.3,pit:.17};if(s.box[0])return{x:.6,y:1.8,z:0,w:5.9,h:2.3,pit:.2}}
     if(s.id==='seed')return s.fx?{x:tp?.75:0,y:1.6,z:0,w:tp?5.7:4.6,h:2.2,pit:.5}:{x:tp?.75:0,y:.95,z:0,w:tp?5.7:4.4,h:1.75,pit:.55};
     if(s.box[0]||s.box[1])return{x:0,y:s.fx?1.8:1.25,z:0,w:4.6,h:s.fx?2.2:1.9,pit:.24};
     if(s.id==='water')return{x:tp?.75:.2,y:1.72,z:0,w:5,h:2.02,pit:.22};
     if(u)return{x:tp?.75:0,y:1.58,z:0,w:tp?5.6:4.8,h:2.15,pit:.3};return{x:tp?.6:0,y:tp?1.8:.98,z:0,w:tp?5.9:4.4,h:tp?2.25:1.68,pit:tp?.2:.34}},
    noItems:s=>s.fr>=0||!s.nest||s.box[0]||s.box[1],name:(s,i)=>s.nm[i]||'',
    pose(s,p){const xs=X(s.v),f=s.fx,q=f?p:1,lift=1.15;items.forEach((it,i)=>{it.x=xs[i];it.hit.position.x=xs[i]});W.visible=s.v!=='temp'&&!s.one;F.g.visible=s.v==='temp';let dop=0;
     [0,1].forEach(c=>{const h=H[c],b=B2[c],m=S2[c],on=f===''?1:p;h.visible=!(s.one&&c);let x=s.one?0:xs[c],y=0,z=0,k=1;
      if(f==='place'||f==='darkbox')x+=(c?1.7:-1.7)*(1-ease(p/(f==='place'?1:.4)));
      const nest=f==='nest'?ease(cl(p/.42)):s.nest;m.g.visible=!!s.small;m.g.position.set(0,1.12+lift*(1-nest),0);
      m.w.visible=!!s.wick;const wu=f==='wick'?ease(p*1.05):1;m.w.position.y=-(1-wu)*1.25;m.up.rotation.z=-(f==='felt'?sm(p,.05,.4):s.lie?1:0)*1.5;m.up.position.x=(s.lie?1:0)*.0;
      m.f.visible=!!s.lie&&(f!=='felt'||p>.36);m.f.position.y=f==='felt'?(1-sm(p,.38,.95))*1.9:0;
      const wv=s.water[c];let L=wv?1:0;if(f==='water'&&wv)L=PV[c].run(p,x);b.lev(L);
      m.wet(s.nest===1&&wv?(f==='nest'?sm(p,.42,1):1):0);
      m.b.visible=!!s.seeds;
      m.b.S.forEach((e,i)=>{e.set(0,0,1,0);const u=f==='seed'?sm(p,.24+i*.055,.4+i*.055):1;e.visible=u>=1;const d=drops[c][i];d.visible=f==='seed'&&u>.001&&u<1&&!(s.one&&c);if(d.visible){const tx=x+TP[i][0]/114*.55,tz=TP[i][1]/114*.55;d.position.set(x+.35+(tx-x-.35)*u,3.15+(1.3-3.15)*u*u,.05+(tz-.05)*u)}});
      const pk=PK[c];pk.visible=(f==='seed'&&p<.99||!!s.pk)&&!(s.one&&c);if(pk.visible){const e=s.pk?1:sm(p,0,.16)*(1-sm(p,.9,1));pk.position.set(x+(s.pk?.95:.75)+(1-e)*1.2,(s.pk?2.75:3.55)+(1-e)*.7,.1);pk.rotation.z=s.pk?1.95:2.25*sm(p,.06,.22)+(f==='seed'?Math.sin(p*70)*.05*(p>.2&&p<.85?1:0):0);pk.scale.setScalar(.92)}
      BX[c].visible=!!s.box[c];const bf=f==='darkbox'&&s.box[c]||f==='boxes',bu=bf?sm(p,f==='boxes'?.05:.38,.92):1;BX[c].position.y=(1-bu)*3.4;BX[c].visible=BX[c].visible&&bu>.01;
      if(s.fr===c){const u=f==='fridge'?p:1,a=sm(u,.2,.5),b1=sm(u,.42,.74);dop=f==='fridge'?sm(p,0,.24)*(1-sm(p,.76,1)):0;const Zf=2.3;x=xs[c]+(3.55-xs[c])*a;z=Zf*a*(1-b1)+(-.35)*b1;y=.3*sm(u,.12,.32);k=1-.26*sm(u,.16,.5)}
      h.position.set(x,y,z);h.scale.setScalar(k);const bx=s.box[c]&&bu>.9;SH[c].visible=h.visible&&!bx&&y<.05;BS[c].visible=h.visible&&bx&&y<.05;SH[c].position.x=BS[c].position.x=x;
      say(tg[c],s.one&&c?'':s.nm[c]);tg[c].position.x=s.fr===c&&(f!=='fridge'||p>.55)?3.55:x});
     PV.forEach((v,c)=>{if(!(f==='water'&&s.water[c]))v.off()});F.open(dop);say(nt,s.note);ar.visible=!!s.arr;nt.position.x=0}}};
  /* 돋보기로 본 모습: 양옆에 실제 장치, 가운데에 돋보기 두 개 */
  MK.lens=()=>{const g=G(),TL=.8,items=[],Q=[0,1].map(c=>{const s=c?1:-1,L=G(),x=s*LX;L.position.set(x,1.28,0);L.rotation.x=TL;g.add(L);
     const ring1=M(L,tor(1.36,.085),dark,0,.02,0);ring1.rotation.x=Math.PI/2;const r2=M(L,tor(1.285,.02),steel,0,.06,0);r2.rotation.x=Math.PI/2;cane(L,[s*.98,.0,.98],[s*1.12,.0,1.12],.09,steel);cane(L,[s*1.1,0,1.1],[s*1.62,0,1.62],.13,phy('#B5522F',{roughness:.4,clearcoat:.4}));
     M(L,cyl(1.3,1.3,.03,64),std('#DCE4E8',{roughness:.6}),0,-.09,0);const fd=M(L,cyl(1.2,1.19,.09,72),feltM,0,-.05,0),fw=M(L,cyl(1.202,1.192,.092,72),wetM,0,-.05,0),b=bed(1.2);L.add(b);const lc=contact(g,x,.35,3.2,2.1,.5);
     /* 옆의 실제 장치 */
     const bc=bigCup(),sc=smallCup(),h=G();h.add(bc.g,sc.g);sc.g.position.y=1.12;sc.up.rotation.z=-1.5;h.position.set(s*4.55,0,-.55);h.scale.setScalar(.98);g.add(h);const cs=contact(g,s*4.55,-.5,2.3,2.1,.42);
     const tg=tag(g,'가',x,1.75,2.5,-.5),t2=tag(g,'씨',x*1,1.75,2.2,-.5);
     const bd=TP.map((q,i)=>{const m=new T.Mesh(new T.CircleGeometry(.125,32),new T.MeshBasicMaterial({map:null,toneMapped:false,transparent:true,depthTest:false}));m.renderOrder=30;m.rotation.x=-.4;const w=new T.Vector3(q[0]/114*1.2+.19,.12,q[1]/114*1.2-.03).applyEuler(L.rotation).add(L.position);m.position.copy(w);g.add(m);return m});
     const ht=M(L,tor(.27,.024),std('#35C48D',{emissive:'#35C48D',emissiveIntensity:.8}),0,.05,0,1);ht.rotation.x=Math.PI/2;
     return{lc,s,x,L,fw,fd,b,bc,sc,h,cs,tg,t2,bd,ht}});
   [0,1].forEach(c=>items.push({x:Q[c].x,y:1.28,z:0,w:1.6,h:1.42,pit:.42,n:c?'나 컵':'가 컵',bx:[2.6,.1,.1,.05]}));
   [0,1].forEach(c=>TP.forEach((q,i)=>{const w=new T.Vector3(q[0]/114*1.2,.12,q[1]/114*1.2).applyEuler(Q[c].L.rotation).add(Q[c].L.position);items.push({x:w.x,y:w.y,z:w.z,w:.7,h:.55,pit:.42,n:'',bx:[.44,.44,.44,w.y+.03],sel:'[data-seed="'+c+':'+i+'"]'})}));
   const ar=[0,1].map(c=>arrow(g,[Q[c].h.position.x-(c?1.9:-1.9),.72,.35],[Q[c].h.position.x-(c?1.08:-1.08),.72,.35],'#8FD3F5',.07));
   const num={},numT=(c,n)=>num[c+'-'+n]||(num[c+'-'+n]=tex(canvas(96,96,x=>{x.fillStyle='#FFFFFF';x.beginPath();x.arc(48,48,47,0,7);x.fill();x.fillStyle=c?'#B4560F':'#2461A8';x.beginPath();x.arc(48,48,41,0,7);x.fill();x.fillStyle='#FFFFFF';x.font='800 '+(n>9?46:56)+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(n,48,51)})));
   return{g,items,fit:s=>s.sheet?s.f:{x:0,y:1.1,z:0,w:5.75,h:1.7,pit:.42},name:(s,i)=>i<2?s.nm[i]:'',
    live:s=>!!s.hint,pose(s,p,t){const f=s.fx,gr=f==='grow',u=gr?sm(p,.05,.95):1;
     Q.forEach((q,c)=>{const C=cond(s.v,s.p,c),wet=!!C.water,dk=C.light?0:1,d=s.d,hd=!!(s.one&&c);q.L.visible=q.lc.visible=!hd;q.fw.visible=wet;q.h.visible=q.cs.visible=!s.sheet&&!s.one;q.sc.wet(wet?1:0);q.bc.lev(wet?(f==='care'?.86+.14*sm(p,.3,.9):1):0);
      q.b.S.forEach((e,i)=>{const a=seedStage(C,i,d),b=gr?seedStage(C,i,d-1):a;e.set(a,dk,u,b)});q.sc.b.S.forEach((e,i)=>{const a=seedStage(C,i,d),b=gr?seedStage(C,i,d-1):a;e.set(a,dk,u,b)});
      const m=s.mk[c]||[];q.bd.forEach((o,i)=>{const n=m.indexOf(i);o.visible=n>=0;if(n>=0){const x=numT(c,n+1);if(o.material.map!==x){o.material.map=x;o.material.needsUpdate=true}}});
      const h=s.hint&&s.hint[0]===c?s.hint[1]:-1;q.ht.visible=h>=0;if(h>=0){q.ht.position.x=TP[h][0]/114*1.2;q.ht.position.z=TP[h][1]/114*1.2;q.ht.scale.setScalar(1+.12*Math.sin(t/260))}
      say(q.tg,hd?'':s.nm[c]);say(q.t2,s.nm[c]&&!s.sheet&&!s.one?seedTxt(C,d):'');q.tg.position.x=s.sheet?q.x:q.s*4.2;ar[c].visible=f==='care'&&wet&&p<.98&&!s.one})}}};

  /* ── 케일: 잎마다 길쭉한 자루 + 가장자리가 물결치는 넓은 잎몸(잎맥이 보임) ── */
  const lfT=(()=>{const mk=(lam,ve,bump)=>canvas(512,512,(x,w)=>{x.fillStyle=lam;x.fillRect(0,0,w,w);if(!bump)for(let i=0;i<260;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.06)';x.beginPath();x.ellipse(rnd(i,2)*w,rnd(i,3)*w,14+rnd(i,4)*26,8+rnd(i,5)*16,rnd(i,6)*3,0,7);x.fill()}
     x.strokeStyle=ve;x.lineCap='round';const c=w/2;for(let y=w;y>0;y-=8){x.lineWidth=5+13*(y/w);x.beginPath();x.moveTo(c,y);x.lineTo(c,y-9);x.stroke()}
     for(let i=0;i<8;i++){const y=w*(.93-i*.112);[-1,1].forEach(s=>{x.lineWidth=6.5-i*.45;const y0=y-s*7;x.beginPath();x.moveTo(c,y0);x.quadraticCurveTo(c+s*w*.2,y0-w*.05,c+s*w*.44,y0-w*.2);x.stroke();x.lineWidth=2.4;[.3,.55,.78].forEach((q,k)=>{const px=c+s*w*.42*q,py=y0-w*.2*q*q-w*.02;x.beginPath();x.moveTo(px,py);x.lineTo(px+s*w*.05,py-w*.075);x.moveTo(px,py);x.lineTo(px+s*w*.07,py+w*.03);x.stroke()})})}});
     return{map:tex(mk('#A8A8A8','#F4F4F4')),bump:tex(mk('#B8B8B8','#4A4A4A',1))}})();
  const grid=(nu,nv)=>{const I=[],uv=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){uv.push(j/nv,i/nu);if(i<nu&&j<nv){const a=i*(nv+1)+j,b=a+nv+1;I.push(a,a+1,b,a+1,b+1,b)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array((nu+1)*(nv+1)*3),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(I);return g};
  const NU=18,NV=12,PU=9,PV2=8;
  function plant(seed){const g=G(),lm=std('#FFFFFF',{map:lfT.map,bumpMap:lfT.bump,bumpScale:2.2,roughness:.6,side:T.DoubleSide,envMapIntensity:.7}),sm2=std('#8DB465',{roughness:.6}),stG=grid(12,10),stm=M(g,stG,sm2),LF=[];
   for(let i=0;i<9;i++){const b=grid(NU,NV),q=grid(PU,PV2),m=M(g,b,lm),k=M(g,q,sm2);LF.push({b,q,m,k})}
   const V3=T.Vector3,P0=new V3(),D0=new V3(),N0=new V3(),S0=new V3();let key='';
   g.set=(d,c)=>{const ky=d.toFixed(2)+c.water+c.light;if(ky===key)return;key=ky;const k=kaleAt(c,d),sH=.52+(k.h-10)*.0976,rS=.095*(1-.5*k.thin),wl=k.wilt;
    const base=mixc('#3F8A35','#B4CF7C',k.pale),lf=mixc(base,'#C2B04E',wl*.85);lm.color.set(lf).multiplyScalar(2.45);lm.emissive.set(lf).multiplyScalar(.2);sm2.color.set(mixc(mixc('#8DB465','#D3E2A2',k.pale),'#BFB469',wl*.6));
    const cen=y=>[wl*.3*Math.pow(y/sH,2.4),y-wl*.05*(y/sH)];
    {const p=stG.attributes.position;for(let i=0;i<=12;i++){const y=sH*i/12,e=cen(y),r=rS*(1.12-.3*i/12);for(let j=0;j<=10;j++){const a=j/10*Math.PI*2;p.setXYZ(i*11+j,e[0]+Math.cos(a)*r,e[1],Math.sin(a)*r)}}p.needsUpdate=true;stG.computeVertexNormals()}
    LF.forEach((o,i)=>{let gs=1;if(i>=6){const st=c.light&&c.water?(i-5)*5:(i-5)*10;gs=c.water&&d>=st?.5+.5*cl((d-st)/3.5):0}const on=gs>0&&i<Math.max(6,k.n)||gs>0;o.m.visible=o.k.visible=on;if(!on)return;
     const in1=i>=6?1:i/7,az=seed+i*2.4,L=(1.0+.27*rnd(i+seed*3,5)-(i>=6?.3:0))*k.size*(1-.06*k.pale)*gs*(1-.1*wl),pl=L*(.36+.12*k.pale),bl=L*(.86-.1*k.pale),W=bl*.47*(1-.3*wl)*(1-.12*k.pale),e0=(.68+.55*in1+(rnd(i,7)-.5)*.16)*(1-.14*k.pale)-wl*(.32+.3*rnd(i,8)),bd=.55+.35*rnd(i,9)+.35*k.pale+wl*1.5,ro=.95*Math.cos(az)*(1-.35*wl),cr=Math.cos(ro),sr=Math.sin(ro),ys=sH*(.58+.42*(i>=6?1:(i+1)/7)),st=cen(ys);
     D0.set(Math.cos(az),0,Math.sin(az));S0.set(-Math.sin(az),0,Math.cos(az));let x=0,y=0,th=e0;const pts=[],tot=pl+bl,n=PU+NU;
     for(let s=0;s<=n;s++){const u=s<=PU?s/PU*pl/tot:(pl+(s-PU)/NU*bl)/tot;const pr=s?pts[s-1]:null;th=e0-bd*u*u*1.15-(wl*.35*u);if(pr){const du=(u-pr.u)*tot;x+=Math.cos(th)*du;y+=Math.sin(th)*du}pts.push({u,x,y,th})}
     const pp=o.q.attributes.position,rp=(.034-.012*k.thin)*(.7+.3*gs);for(let s=0;s<=PU;s++){const e=pts[s];N0.copy(D0).multiplyScalar(-Math.sin(e.th));N0.y=Math.cos(e.th);const r=rp*(1.3-.45*s/PU);for(let j=0;j<=PV2;j++){const a=j/PV2*Math.PI*2,ca=Math.cos(a)*r,sa=Math.sin(a)*r;P0.copy(D0).multiplyScalar(e.x).addScaledVector(S0,ca).addScaledVector(N0,sa);pp.setXYZ(s*(PV2+1)+j,P0.x+st[0],P0.y+e.y+st[1],P0.z)}}pp.needsUpdate=true;o.q.computeVertexNormals();
     const bp=o.b.attributes.position,fold=.16+wl*.75;for(let s=0;s<=NU;s++){const e=pts[PU+s],u=s/NU,w=W*Math.pow(Math.sin(Math.PI*Math.pow(.03+.97*u,.72)*.985),.72)*(1+.045*Math.sin(u*27+i));N0.copy(D0).multiplyScalar(-Math.sin(e.th));N0.y=Math.cos(e.th);for(let j=0;j<=NV;j++){const v=j/NV*2-1,av=Math.abs(v),rf=av*av*av*W*(.17+.14*wl)*Math.sin(u*19+(v>0?0:1.7)+i*2),cu=fold*av*av*w*(wl>.4?-.5:1);const sd=v*w*(1-.18*wl*av);const hn=cu+rf;P0.copy(D0).multiplyScalar(e.x).addScaledVector(S0,sd*cr+hn*sr).addScaledVector(N0,hn*cr-sd*sr);bp.setXYZ(s*(NV+1)+j,P0.x+st[0],P0.y+e.y+st[1],P0.z)}}bp.needsUpdate=true;o.b.computeVertexNormals()})};
   return g}
  const tcT=rep(tex(canvas(256,256,(x,w)=>{x.fillStyle='#C06C44';x.fillRect(0,0,w,w);for(let i=0;i<1600;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,210,180,.10)':'rgba(90,35,15,.10)';x.fillRect(rnd(i,2)*w,rnd(i,3)*w,2+rnd(i,4)*3,2)}})),3,1),terra=std('#FFFFFF',{map:tcT,roughness:.86});
  const potG=lat([[0,.02],[.62,.02],[.66,.05],[.84,.98],[.93,.98],[.95,1.0],[.95,1.2],[.93,1.225],[.86,1.225],[.85,1.2],[.84,1.08]],64);
  const soT=rep(tex(canvas(256,256,(x,w)=>{x.fillStyle='#8E8E8E';x.fillRect(0,0,w,w);for(let i=0;i<1500;i++){const v=rnd(i,1)>.5;x.fillStyle=v?'rgba(255,255,255,.2)':'rgba(0,0,0,.26)';x.beginPath();x.arc(rnd(i,2)*w,rnd(i,3)*w,1+rnd(i,4)*4,0,7);x.fill()}})),1,1);
  const soG=(()=>{const g=new T.CircleGeometry(.85,48,0,Math.PI*2),q=new T.PlaneGeometry(1.7,1.7,34,34),p=q.attributes.position;q.rotateX(-Math.PI/2);for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);const r=Math.hypot(x,z);if(r>.845){x*=.845/r;z*=.845/r}p.setXYZ(i,x,(rnd(i,3)-.5)*.055+.05*Math.cos(Math.min(1,r)*1.5),z)}q.computeVertexNormals();return q})();
  const letter=(p,t,c,s)=>decal(p,s,s,(x,w)=>{x.fillStyle='#FFFFFF';x.beginPath();x.roundRect(6,6,w-12,w-12,w*.14);x.fill();x.strokeStyle=c;x.lineWidth=w*.055;x.stroke();x.fillStyle=c;x.font='800 '+w*.62+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,w*.55)},0,0,0);
  function kalePot(seed,t,c){const g=G();M(g,potG,terra);const sM=std('#6B4A32',{map:soT,bumpMap:soT,bumpScale:3,roughness:1}),so=M(g,soG,sM,0,1.09,0),pl=plant(seed);pl.position.y=1.1;g.add(pl);const ck=[[-.45,.35,.1,.52],[.12,.62,.48,.45],[.35,.5,.62,.2]].map(a=>cane(g,[a[0],1.145,a[1]],[a[2],1.145,a[3]],.012,std('#4A3524',{roughness:1})));const st=G();if(t){letter(st,t,c,.62);st.position.set(0,.55,.795);st.rotation.x=.19;g.add(st)}
   return{g,pl,st,set(d,C,w){const dry=!C.water?cl((d-1)/3):0;sM.color.set(mixc(mixc('#6B4A32','#B79A78',dry),'#3A2618',w||0));ck.forEach(m=>m.visible=dry>.6);pl.set(d,C)}}}
  function canOf(){const g=G(),b=phy('#4E9BCB',{roughness:.34,clearcoat:.6}),b2=phy('#3A7FAC',{roughness:.34,clearcoat:.6});M(g,lat([[0,0],[.5,0],[.53,.04],[.45,.92],[.46,.97],[.42,.97],[.4,.9]],48),b,0,0,0).material.side=T.DoubleSide;[.05,.93].forEach((y,i)=>{const r=M(g,tor(i?.455:.52,.022),b2,0,y,0);r.rotation.x=Math.PI/2});
   M(g,tube([[-.42,.22,0],[-.75,.5,0],[-1.02,.95,0],[-1.16,1.16,0]],.07,24),b);const rs=M(g,cyl(.21,.075,.24,28),b2,-1.24,1.26,0);rs.rotation.z=.62;const fc=M(g,cyl(.215,.215,.03,28),phy('#CFE4EF',{roughness:.3}),-1.315,1.365,0);fc.rotation.z=.62;M(g,tube([[.44,.2,0],[.85,.4,0],[.88,.85,0],[.42,.9,0]],.05,30),b2);M(g,tube([[-.36,.95,0],[-.2,1.35,0],[.2,1.35,0],[.36,.95,0]],.045,30),b2);return g}
  MK.kale=()=>{const g=G(),P=[kalePot(.35,'가','#2461A8'),kalePot(1.15,'나','#B4560F')],W=windowOf(),SB=shadeBox(),CN=canOf(),SH=[0,1].map(i=>contact(g,KX[i],.05,2.7,2.4,.6)),bs=contact(g,0,.1,4.6,4.2,.6),tg=[tag(g,'가',0,1.65,2.6,-.5),tag(g,'나',0,1.65,2.6,-.5)],nt=tag(g,'같은 곳',0,2.25,3.1,-.5);
   P.forEach(o=>g.add(o.g));g.add(W,SB,CN);W.position.set(-5.35,2.5,-3.2);const wM=phy('#A9DDF6',{transparent:true,opacity:.78,roughness:.08}),JT=[...Array(9)].map(()=>M(g,cyl(.016,.012,1,8),wM,0,0,0,1));
   const items=[0,1].map(c=>({x:KX[c],y:1.8,z:0,w:1.7,h:1.65,pit:.16,n:c?'나 화분':'가 화분',bx:[2.2,3.2,2,1.6]}));
   return{g,items,fit:s=>s.sh||s.fx==='kshade'?{x:0,y:1.8,z:0,w:5,h:s.fx?2.55:2.4,pit:.16}:s.d>5||s.fx==='days'||/water|care/.test(s.fx)?{x:0,y:1.7,z:0,w:5,h:2.15,pit:.14}:{x:0,y:1.4,z:0,w:5,h:1.88,pit:.15},name:(s,i)=>s.nm[i]||(i?'나 화분':'가 화분'),noItems:s=>!!s.sh,
    pose(s,p0){const f=s.fx,p=s.P!=null?s.P:p0,dd=f==='days'?s.d0+(s.d-s.d0)*p:s.d;W.visible=s.f?!!s.win||!!s.sheet:true;
     /* 물 주는 때: [화분, 시작, 끝] */
     const wt=f==='kwater'||(f==='care'&&s.v==='water')?[[s.p,0,1]]:f==='kwater2'||(f==='care'&&s.v==='light')?[[0,0,.52],[1,.48,1]]:[];let cj=null,ce=0;const wet=[0,0];wt.forEach(w=>{const q=cl((p-w[1])/(w[2]-w[1]));wet[w[0]]=sm(q,.45,.85);if(q>0&&q<1&&(cj===null||q<.9)){cj=w[0];ce=q}});
     const fin=['kwater','kwater2','care'].indexOf(f)<0;
     P.forEach((o,c)=>{const C=cond('k'+s.v,s.p,c),x=KX[c]+(c?1:-1)*(f==='kplace'?1.7*(1-ease(p)):s.ap?1.7:0);o.g.position.x=x;SH[c].position.x=x;tg[c].position.x=x;o.set(dd,C,fin?(s.aw&&C.water?1:0):wet[c]);const su=f==='ktag'?sm(p,.12+c*.3,.5+c*.3):s.tag;o.st.visible=su>.02;o.st.scale.setScalar(.3+.7*su);o.st.position.z=.795+(1-su)*1.2;say(tg[c],s.nm[c]);o.g.visible=SH[c].visible=!(s.one&&c)});
     const q=1-s.p;SB.visible=!!s.sh;if(s.sh){const lf=f==='kwater2'?(()=>{const w=wt[q],a=w[1],b=w[2];return sm(p,Math.max(0,a-.02),a+.12)*(1-sm(p,b-.1,b))})():0,dr=f==='kshade'?1-sm(p,.08,.9):0;SB.position.set(KX[q]+lf*(q?2.6:-2.6),dr*3.8+lf*.35,-lf*2.2);bs.position.x=KX[q];bs.visible=lf<.1&&dr<.1}else bs.visible=false;
     CN.visible=cj!==null;JT.forEach(j=>j.visible=false);if(cj!==null){const e=ce,in1=ease(cl(e/.16))*(1-sm(e,.88,1)),a=.78*sm(e,.14,.32)*(1-sm(e,.78,.9)),px=KX[cj],sd=s.sh&&q===1&&cj===0?-1:1;CN.scale.x=sd;CN.position.set(px+sd*(1.72+(1-in1)*1.3),2.15+(1-in1)*.9,.62);CN.rotation.z=a*sd;CN.updateMatrixWorld(true);const m=new T.Vector3(-1.33,1.39,0).applyMatrix4(CN.matrixWorld);
      if(a>.5&&e>.26&&e<.8)JT.forEach((j,i)=>{const ox=(i%3-1)*.1,oz=(Math.floor(i/3)-1)*.1,y1=1.2,H=m.y+.03-y1;j.visible=true;j.scale.y=H;j.position.set(m.x-.14*sd+ox,y1+H/2,m.z+oz-.05);j.rotation.z=.05;j.scale.x=j.scale.z=.75+.5*rnd(i,Math.floor(p0*24))})}
     say(nt,s.note)}}};

  /* ── 준비물(가로·깊이 2, 높이 1.6 안쪽) ── */
  const put=(o,m,x,y,z,s,ry)=>{m.position.set(x,y||0,z||0);if(s)m.scale.setScalar(s);if(ry)m.rotation.y=ry;o.add(m);return m};
  const ITEM={
   small:o=>[-.52,.52].forEach((x,i)=>{const c=G();wall(c,smG);ring(c,1.07,1.01,.03);ring(c,.51,.02,.024);ring(c,.085,.005,.03);put(o,c,x,.02,i*.12-.06,.5);contact(o,x,.05,1.1,1,.45)}),
   wick:o=>[-.28,.28].forEach((x,i)=>{const m=M(o,strip(.26,1.5),feltM,x,.05,0);m.rotation.set(-Math.PI/2,0,i?-.12:.1);contact(o,x,.02,.6,1.8,.45)}),
   felt:o=>[[-.36,.04,.1],[.36,.06,-.12]].forEach(a=>{M(o,cyl(.62,.61,.08,56),feltM,a[0],a[1]+(a[0]>0?.06:0),a[2]);contact(o,a[0],a[2],1.6,1.5,.45)}),
   big:o=>[-.54,.54].forEach((x,i)=>{const c=G();wall(c,bigG);ring(c,1.03,2.12,.034);ring(c,.76,.05,.024);put(o,c,x,.0,i*.14-.07,.5);contact(o,x,.05,1.3,1.2,.5)}),
   water:o=>{const q=K.beaker({r:.62,h:1.35,liq:wtM,fill:.72,marks:['','','','']});o.add(q.g)},
   seeds:o=>{const q=packet();q.rotation.set(-1.32,0,.12);q.scale.setScalar(.92);q.position.set(-.18,.16,-.1);o.add(q);for(let i=0;i<9;i++){const m=M(o,sG,coatD,.52+rnd(i,1)*.5,.055,-.15+rnd(i,2)*.85);m.scale.setScalar(.72);m.rotation.y=i}contact(o,-.15,0,1.8,1.8,.5)},
   box:o=>{const b=darkBox();b.scale.setScalar(.56);b.rotation.y=-.32;o.add(b);contact(o,.05,.05,2.4,2.2,.55)},
   box2:o=>[-.52,.52].forEach((x,i)=>{const b=darkBox();b.scale.setScalar(.38);b.position.set(x,0,i*.16-.08);b.rotation.y=-.2;o.add(b);contact(o,x,.05,1.5,1.5,.5)}),
   kale:o=>[-.62,.62].forEach((x,i)=>{const q=kalePot(i?1.15:.35);q.set(0,{water:1,light:1},0);q.st.visible=false;q.g.scale.setScalar(.5);q.g.position.set(x,0,i*.1);o.add(q.g);contact(o,x,.08,1.4,1.3,.5)}),
   tag:o=>[['가','#2461A8',-.42,.1],['나','#B4560F',.42,-.12]].forEach(a=>{const b=G();letter(b,a[0],a[1],.72);b.rotation.set(-Math.PI/2,0,a[3]);b.position.set(a[2],.02,a[3]);o.add(b);contact(o,a[2],a[3],1,1,.35)}),
   can:o=>{const c=canOf();c.scale.setScalar(.86);c.position.set(.2,0,0);c.rotation.y=-.25;o.add(c);contact(o,.2,.05,1.6,1.4,.55)},
   shade:o=>{const b=shadeBox();b.scale.setScalar(.33);b.position.z=.25;b.rotation.y=-.3;o.add(b);contact(o,.05,.3,1.7,1.6,.55)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro,sheet,make}})();
