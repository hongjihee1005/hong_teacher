/* 만들기 공방 입체 작업대(three.js r159). 못 받거나 WebGL이 없거나 '평면 그림'을 고르면 flat.js의 평면 그림. 장면은 만들기마다 scene.js의 SCENE(K) */
const G3=(function(){
 const LIBS=['../../../common/lib/three.min.js','https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
 let T=null,state='idle',W=null,cb={};
 function need(){if(state!=='idle')return;state='load';if(window.WebGLRenderingContext)lib(0);else{state='no';cb.state()}}
 function lib(i){if(window.THREE){T=window.THREE;boot();return}if(i>=LIBS.length){state='no';cb.state();return}const s=document.createElement('script');s.src=LIBS[i];s.onload=()=>{T=window.THREE;if(T)boot();else lib(i+1)};s.onerror=()=>{s.remove();lib(i+1)};document.head.appendChild(s)}
 function boot(){try{W=make();state='ok'}catch(e){if(window.console)console.warn(e);state='no'}cb.state()}

 function make(){
  const cv=cb.canvas,tl=cb.tags;
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.06;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  let PR=Math.min(window.devicePixelRatio||1,1.75);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1.6,.5,120),FF='Pretendard,"Malgun Gothic",sans-serif';
  const canvas=(w,h,d)=>{const c=document.createElement('canvas');c.width=w;c.height=h;d(c.getContext('2d'),w,h);return c};
  const tex=(c,o)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return Object.assign(t,o||{})};
  /* 빛: 왼쪽 큰 창 하나, 위쪽 등 */
  (function(){const room=new T.Scene(),put=(w,h,d,x,y,z,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);room.add(m)};
   put(20,12,20,0,3,0,'#E4DBCB',.8);put(20,.2,20,0,-2.6,0,'#D2A874',.62);for(let i=0;i<2;i++)for(let j=0;j<2;j++)put(.1,2.6,2.2,-9.6,2.8+i*3-1,2.4+j*2.6,'#F7FBFF',9);put(5,.1,1.2,1,8.6,1,'#FFF6E6',6);put(.1,4,.6,9.6,3,2,'#FFF1DC',2.4);
   const P=new T.PMREMGenerator(R);sc.environment=P.fromScene(room,.02).texture;P.dispose()})();
  const sun=new T.DirectionalLight('#FFF1DC',1.9);sun.position.set(-6,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-11,right:11,top:9,bottom:-8,near:1,far:32});sc.add(sun);
  /* 벽: 무늬 없는 밝은 벽(눈길이 모형으로 가게) */
  const wallT=dk=>tex(canvas(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);(dk?['#2A2622','#38322C','#453D34']:['#F7F2E8','#F1E9DB','#E6DAC5']).forEach((c,i)=>g.addColorStop(i/2,c));x.fillStyle=g;x.fillRect(0,0,w,h);}));
  const wall=new T.Mesh(new T.PlaneGeometry(84,28),new T.MeshBasicMaterial({toneMapped:false}));wall.position.set(0,8,-13);sc.add(wall);
  /* 작업대: 밝은 나무 널 */
  const deskT=dk=>{const t=tex(canvas(1024,1024,(x,w,h)=>{const n=5;for(let i=0;i<n;i++){const y=i*h/n,c=dk?['#7A6044','#71593F','#80664A','#755C41','#7C6246'][i]:['#E9CFA4','#E4C899','#EDD5AD','#E6CB9E','#EBD1A7'][i];x.fillStyle=c;x.fillRect(0,y,w,h/n);x.save();x.beginPath();x.rect(0,y,w,h/n);x.clip();for(let k=0;k<34;k++){const yy=y+rnd(i*50+k,1)*h/n;x.strokeStyle='rgba(134,88,40,'+(.05+rnd(i*50+k,2)*.13)+')';x.lineWidth=.8+rnd(i*50+k,3)*2.2;x.beginPath();x.moveTo(0,yy);for(let q=1;q<=8;q++)x.lineTo(w*q/8,yy+Math.sin(q/8*Math.PI*2+k)*5);x.stroke()}x.restore();x.fillStyle='rgba(96,62,28,.34)';x.fillRect(0,y,w,2);const jx=rnd(i,9)*w;x.fillRect(jx,y,2,h/n)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});t.repeat.set(6,3.6);return t};
  const desk=new T.Mesh(new T.BoxGeometry(90,.5,54),new T.MeshStandardMaterial({roughness:.58,envMapIntensity:.75}));desk.position.set(0,-.25,14.6);desk.receiveShadow=true;sc.add(desk);
  const TN={};let tn='';function tone(k){if(k===tn)return;tn=k;if(!TN[k])TN[k]={w:wallT(k==='dk'),d:deskT(k==='dk')};wall.material.map=TN[k].w;desk.material.map=TN[k].d;wall.material.needsUpdate=desk.material.needsUpdate=true;sc.background=new T.Color(k==='dk'?'#38322C':'#EFE7D9');sun.intensity=k==='dk'?1.75:1.9;kick()}

  /* ── 도우미 ── */
  const G=()=>new T.Group(),std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{})),phy=(c,o)=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.35},o||{}));
  const M=(p,ge,ma,x,y,z,ns)=>{const m=new T.Mesh(ge,ma);m.position.set(x||0,y||0,z||0);m.castShadow=!ns;m.receiveShadow=!ns;p.add(m);return m};
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n,o)=>new T.CylinderGeometry(a,b,h,n||40,1,!!o),lat=(a,n)=>new T.LatheGeometry(a.map(p=>new T.Vector2(p[0],p[1])),n||48),sph=(r,n)=>new T.SphereGeometry(r,n||30,Math.round((n||30)*.7)),tor=(r,t)=>new T.TorusGeometry(r,t,12,60);
  const cl=x=>Math.max(0,Math.min(1,x)),ease=p=>1-Math.pow(1-cl(p),3),sm=(p,a,b)=>{const q=cl((p-a)/(b-a));return q*q*(3-2*q)},lerp=(a,b,t)=>a+(b-a)*t;
  const rshape=(w,d,r)=>{const s=new T.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s};
  const ext=(s,h,bv)=>{const g=new T.ExtrudeGeometry(s,{depth:h-2*bv,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:3,curveSegments:40});g.rotateX(-Math.PI/2);g.translate(0,bv,0);return g};
  const rbox=(w,h,d,r)=>ext(rshape(w-.06,d-.06,r||.12),h,.03);
  const spotT=tex(canvas(128,128,x=>{const g=x.createRadialGradient(64,64,14,64,64,64);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(.55,'rgba(0,0,0,.24)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}));
  const contact=(p,x,z,w,d,o,y)=>{const m=M(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:spotT,transparent:true,depthWrite:false,toneMapped:false,color:'#3A2410',opacity:o||.5}),x,y||.012,z,1);m.rotation.x=-Math.PI/2;m.renderOrder=-1;return m};
  const paperM=std('#FFFFFF',{roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.22,side:T.DoubleSide}),steel=std('#C9CFD4',{metalness:1,roughness:.28}),dark=phy('#2C3640',{roughness:.4,clearcoat:.5}),blackP=phy('#26282C',{roughness:.45,clearcoat:.4});
  const cane=(p,a,b,r,ma,r2)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),m=M(p,cyl(r2==null?r:r2,r,d.length(),18),ma);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
  const sheet=(p,w,d,x,z,ry)=>{const m=M(p,box(w,.02,d),paperM,x,.012,z);m.rotation.y=ry||0;return m};
  /* 재단 매트: 흰 재료가 잘 보이게 */
  const matT=tex(canvas(1024,512,(x,w,h)=>{x.fillStyle='#7FA08F';x.fillRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1.5;for(let i=1;i<24;i++){x.beginPath();x.moveTo(i*w/24,0);x.lineTo(i*w/24,h);x.stroke()}for(let i=1;i<12;i++){x.beginPath();x.moveTo(0,i*h/12);x.lineTo(w,i*h/12);x.stroke()}x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=3;x.strokeRect(14,14,w-28,h-28)}));
  const matM=std('#FFFFFF',{map:matT,roughness:.86,envMapIntensity:.6});
  const cmat=(p,w,d,x,z,ry)=>{const e=std('#6B8C7C',{roughness:.9}),m=new T.Mesh(box(w,.04,d),[e,e,matM,e,e,e]);m.position.set(x,.0,z);m.rotation.y=ry||0;m.receiveShadow=true;p.add(m);return m};
  /* 굽은 화살표(움직이는 방향) */
  const arM=std('#1F8060',{emissive:'#1F8060',emissiveIntensity:.35,roughness:.55});
  function curveArrow(pts,r){const g=G(),c=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),L=c.getLength(),hl=Math.min(.42,L*.4),e=1-hl/L,pp=[];for(let i=0;i<=24;i++)pp.push(c.getPoint(e*i/24));M(g,new T.TubeGeometry(new T.CatmullRomCurve3(pp),30,r||.05,10),arM,0,0,0,1);const a=c.getPoint(e),b=c.getPoint(1),h=M(g,new T.ConeGeometry((r||.05)*2.9,hl,22),arM,0,0,0,1);h.position.copy(a).lerp(b,.5);h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());return g}

  /* ── 이름표(화면 글자). sel을 주면 누를 수 있는 단추 ── */
  const labs=[];const pv=new T.Vector3();
  function lab(p,t,x,y,z,o){const e={p:new T.Object3D(),t,o:o||{}};e.p.position.set(x,y,z);p.add(e.p);labs.push(e);return e}
  function labels(){labs.forEach(e=>{let v=e.on!==false;for(let q=e.p;q&&v;q=q.parent)if(!q.visible)v=false;if(!v){if(e.d)e.d.hidden=true;return}
    const btn=!!e.o.sel;if(!e.d){e.d=document.createElement(btn?'button':'span');if(btn){e.d.type='button';e.d.addEventListener('click',()=>cb.pick(e.o.sel))}tl.appendChild(e.d)}
    if(e.last!==e.t){e.last=e.t;const a=e.t.split('|');e.d.innerHTML='';const b=document.createElement('b');b.textContent=a[0];e.d.appendChild(b);if(a[1]){const s=document.createElement('small');s.textContent=a[1];e.d.appendChild(s)}}
    e.d.hidden=false;const c='gg-lb'+(btn?' gg-lbb':'')+(e.sel?' gg-lbs':'')+(e.ok?' gg-lbk':'');if(e.d.className!==c)e.d.className=c;if(btn)e.d.disabled=!!e.dis;if(btn)e.d.setAttribute('aria-pressed',e.sel?'true':'false');
    e.p.getWorldPosition(pv);pv.project(cam);e.d.style.transform='translate('+((pv.x+1)/2*cw).toFixed(1)+'px,'+((1-pv.y)/2*ch).toFixed(1)+'px) translate(-50%,0)'})}

  /* ── 자주 쓰는 도구 ── */
  const bumpT=(()=>{const t=new T.CanvasTexture(canvas(512,256,x=>{x.fillStyle='#808080';x.fillRect(0,0,512,256);for(let i=0;i<240;i++){const g=x.createRadialGradient(0,0,0,0,0,1),r=10+rnd(i,1)*34,d=rnd(i,2)>.5;g.addColorStop(0,d?'rgba(255,255,255,.16)':'rgba(0,0,0,.17)');g.addColorStop(1,'rgba(128,128,128,0)');x.save();x.translate(rnd(i,3)*512,rnd(i,4)*256);x.scale(r*1.5,r);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}
  for(let i=0;i<26;i++){const X=rnd(i,6)*512,Y=30+rnd(i,7)*196,a=rnd(i,8)*3;for(let k=0;k<7;k++){x.strokeStyle='rgba(0,0,0,.13)';x.lineWidth=1.3;x.beginPath();x.ellipse(X,Y,4+k*3.1,3+k*2.2,a,.3,3.6);x.stroke()}}}));t.wrapS=T.RepeatWrapping;return t})();   /* 손자국 */
  const noise=(x,y,z,s)=>Math.sin(x*2.1+s)*Math.cos(y*1.7+s*2)*.5+Math.sin(y*3.3+z*2.2+s)*.3+Math.sin(z*4.1-x*3.2+s*3)*.2;
  const bandM=std('#F3EBDC',{roughness:.93,side:T.DoubleSide,emissive:'#F3EBDC',emissiveIntensity:.12});
  /* 펜: 끝이 원점, 몸통이 +y */
  function pen(c,mk){const g=G(),w=mk?.155:.115,L=mk?2.5:2.35,bd=phy(mk?'#FAFAF8':'#34373D',{roughness:.35,clearcoat:.5}),cm=phy(c,{roughness:.4,clearcoat:.5});M(g,cyl(.03,.02,.1,14),std(c),0,.05,0);M(g,cyl(w*.55,.032,.17,20),std('#D7DADD',{roughness:.5}),0,.17,0);M(g,cyl(w*.8,w*.62,.22,22),cm,0,.36,0);M(g,cyl(w,w*.92,L-.75,26),bd,0,.47+(L-.75)/2,0);M(g,cyl(w*1.02,w*1.02,.42,26),cm,0,.62+(L-.75)*.62,0,0);M(g,cyl(w*.86,w,.22,24),cm,0,.47+(L-.75)+.11,0);return g}
  function penSide(c,mk){const g=G(),q=pen(c,mk);q.rotation.z=-Math.PI/2;q.position.set(-1.25,mk?.155:.115,0);g.add(q);contact(g,0,.06,3,.5,.4);return g}
  function scissors(){const g=G(),bl=(s)=>{const h=G(),sh=new T.Shape();sh.moveTo(-.05,-.1);sh.lineTo(.0,1.55);sh.lineTo(.09*1,1.42);sh.lineTo(.14,-.1);sh.closePath();const m=M(h,ext(sh,.035,.006),steel);m.rotation.y=0;const r=M(h,tor(.3,.075),phy('#E2674A',{roughness:.4,clearcoat:.4}),.18,0,0);r.rotation.x=Math.PI/2;r.position.set(.17,.02,.82);r.scale.set(.86,1.25,1);cane(h,[.04,.02,.05],[.1,.02,.5],.06,phy('#E2674A',{roughness:.4,clearcoat:.4}));h.scale.x=s;return h};
   const a=bl(1),b=bl(-1);b.position.y=.045;g.add(a,b);M(g,cyl(.055,.055,.12,20),steel,0,.05,-.12);g.open=v=>{a.rotation.y=v;b.rotation.y=-v};g.open(.22);return g}      /* 날 끝이 -z */
  function clayLump(c,s,seed){const ge=new T.SphereGeometry(1,40,28),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*noise(x*1.3,y*1.3,z*1.3,seed||1);p.setXYZ(i,x*k,Math.max(-.72,y*k*.86),z*k)}ge.computeVertexNormals();const g=G(),m=M(g,ge,phy(c,{roughness:.82,bumpMap:bumpT,bumpScale:1.6,sheen:.35,sheenRoughness:.7}));m.scale.setScalar(s||1);m.position.y=.7*(s||1);contact(g,.05,.04,2.9*(s||1),2.6*(s||1),.5);g.m=m;return g}
  function block(c,w,h,d){const g=G();M(g,rbox(w,h,d,.16),phy(c,{roughness:.8,bumpMap:bumpT,bumpScale:1.2}));contact(g,.04,.05,w*1.5,d*1.6,.5);return g}
  function smallBox(t,c,w,h,d){const g=G(),f=tex(canvas(512,Math.round(512*h/w),(x,a,b)=>{x.fillStyle=c;x.fillRect(0,0,a,b);x.fillStyle='#FFFFFF';x.fillRect(a*.09,b*.24,a*.82,b*.52);x.fillStyle='#2B3442';x.font='800 '+Math.round(b*.25)+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a/2,b*.51)}));const m=std('#FFFFFF',{map:f,roughness:.7}),e=std(c,{roughness:.75});const o=new T.Mesh(box(w,h,d),[e,e,e,e,m,e]);o.position.y=h/2;o.castShadow=o.receiveShadow=true;g.add(o);M(g,new T.CircleGeometry(w*.22,32),std('#F4F1EA',{roughness:.9}),0,h+.004,0,1).rotation.x=-Math.PI/2;const s=M(g,sph(w*.17,18),phy('#EEF4F7',{transparent:true,opacity:.75,roughness:.35}),.02,h+.02,0);s.scale.set(1.1,.8,.6);contact(g,.05,.05,w*1.5,d*2,.5);return g}
  const tapeT=(n)=>tex(canvas(1024,72,(x,w,h)=>{x.fillStyle='#F7D34B';x.fillRect(0,0,w,h);x.fillStyle='#2A2A2A';x.font='700 26px '+FF;x.textAlign='center';for(let i=0;i<=n;i++){const X=8+i/n*(w-16);x.fillRect(X-1.2,0,2.4,i%5?20:34);if(i%5===0&&i)x.fillText(i,Math.min(w-18,X),60)}}));
  function tapeCase(){const g=G();const c=M(g,cyl(.42,.42,.3,40),phy('#F0B93A',{roughness:.4,clearcoat:.5}),0,.42,0);c.rotation.x=Math.PI/2;const d=M(g,cyl(.24,.24,.32,32),dark,0,.42,0);d.rotation.x=Math.PI/2;contact(g,.04,.03,1.1,.7,.5);return g}
  function glue(){const g=G(),y=M(g,cyl(.17,.17,1.15,28),phy('#F6D44F',{roughness:.4,clearcoat:.4}),0,.17,0);y.rotation.z=Math.PI/2;const c=M(g,cyl(.18,.18,.36,28),phy('#3E8E62',{roughness:.4,clearcoat:.4}),.7,.18,0);c.rotation.z=Math.PI/2;contact(g,.1,.05,2,.6,.45);return g}
  function pencil(){const g=G();M(g,cyl(.07,.07,1.7,6),phy('#E9B53B',{roughness:.5}),0,1.12,0);M(g,cyl(.07,.012,.27,16),std('#E8CFA6'),0,.135,0);M(g,cyl(.02,.004,.07,10),std('#2B2B2B'),0,.035,0);M(g,cyl(.072,.072,.16,16),std('#D77A78'),0,2.03,0);return g}
  /* 준비물 늘어놓기 장면: list(id) = [[물체 키, 이름, 좁은 화면 이름?]…], item(키, id) = 물체(가로·깊이 2 안쪽) */
  function kitScene(list,item){const g=G(),S={};const sh=cmat(g,1,1,0,.2);
    return{g,fit:s=>{const n=list(s.id).length,c=s.nar?3:n>5?4:n,r=Math.ceil(n/c);return s.nar?{x:0,y:.1,z:.45,w:3.95,h:r*1.32,pit:.82}:{x:0,y:.3,z:.45,w:c*1.5+.3,h:r>1?2.75:1.75,pit:.68}},
     pose(s){const key=s.id+(s.nar?'n':'');for(const k in S)S[k].g.visible=k===key;if(!S[key]){const K=list(s.id),n=K.length,c=s.nar?3:n>5?4:n,rows=Math.ceil(n/c),q=G(),I=K.map((a,i)=>{const r=Math.floor(i/c),m=r===rows-1?n-r*c:c,o=G(),t=item(a[0],s.id);o.add(t);o.position.set((i%c-(m-1)/2)*(s.nar?2.6:3),0,(r-(rows-1)/2)*(s.nar?3:3.05));q.add(o);return{t,o,l:lab(o,s.nar?(a[2]||a[1]).replace(/ (점토|유성펜|페인트 마커)$/,'|$1'):a[1],0,0,1.12,{sel:'kit'+i})}});g.add(q);S[key]={g:q,I,w:c*(s.nar?2.6:3)+.6,d:rows*3.05+.5}}
      const q=S[key];sh.scale.set(q.w,1,q.d);sh.position.z=.3;q.I.forEach((o,i)=>{const on=!!s.on[i];o.l.sel=on;o.t.position.y=on?.1:0})},
     hitOf:s=>S[s.id+(s.nar?'n':'')].I.map((o,i)=>({o:o.o,sel:'kit'+i}))}}
  const K={T,G,std,phy,M,box,cyl,lat,sph,tor,cl,ease,sm,lerp,rshape,ext,rbox,contact,paperM,steel,dark,blackP,cane,sheet,cmat,arM,curveArrow,canvas,tex,FF,lab,noise,bumpT,pen,penSide,scissors,clayLump,block,smallBox,tapeT,tapeCase,glue,pencil,kitScene,bandM};
  const MK=SCENE(K);

  /* ── 진행 ── */
  const S={};let now=null,ST={k:''};
  const nar=()=>cw/Math.max(1,F[3])<1.25;
  function show(s){if(!S[s.k]){S[s.k]=MK[s.k]();sc.add(S[s.k].g)}for(const k in S)S[k].g.visible=k===s.k;now=S[s.k];if(now.prep)now.prep(s);desk.visible=!now.up;wall.position.y=now.up?9:8}
  const C={yaw:0,pit:.2,x:0,y:1,z:0,d:16,yaw1:0,pit1:.2,sp:0};let F=[0,0,1,1];
  const want=()=>{const a=cam.aspect,t=Math.tan(cam.fov*Math.PI/360),f=now.fit(ST);return{x:f.x,y:f.y,z:f.z,d:Math.max(f.h/t,f.w/(t*a))}};
  function place(k){const w=want();for(const q of ['x','y','z','d'])C[q]+=(w[q]-C[q])*k;C.yaw+=(C.yaw1-C.yaw)*k;C.pit+=(C.pit1-C.pit)*k;const cp=Math.cos(C.pit);cam.position.set(C.x+Math.sin(C.yaw)*cp*C.d,C.y+Math.sin(C.pit)*C.d,C.z+Math.cos(C.yaw)*cp*C.d);cam.lookAt(C.x,C.y,C.z);
   return Math.abs(w.x-C.x)+Math.abs(w.y-C.y)+Math.abs(w.z-C.z)+Math.abs(w.d-C.d)+Math.abs(C.yaw1-C.yaw)*4+Math.abs(C.pit1-C.pit)*4>.004}
  let dn=null;
  cv.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,y:e.clientY,yw:C.yaw1,p:C.pit1,s:C.sp,mv:0,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.mv=Math.max(dn.mv,Math.hypot(dx,dy));if(dn.mv<6)return;const b=now.fit(ST).pit;C.pit1=Math.max(.05,Math.min(b+.5,1.25,dn.p+dy*.004));if(now.spin&&now.spin(ST))C.sp=dn.s+dx*.009;else C.yaw1=Math.max(-.5,Math.min(.5,dn.yw-dx*.005));cb.moved&&cb.moved();kick()});
  const up=e=>{if(!dn||e.pointerId!==dn.id)return;const d=dn;dn=null;if(e.type!=='pointerup'||d.mv>=6)return;const H=now.hitOf?now.hitOf(ST):now.hit;if(!H)return;const b=cv.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);let best=null;H.forEach(h=>{const q=ray.intersectObject(h.o,true)[0];if(q&&(!best||q.distance<best[0]))best=[q.distance,h.sel]});if(best)cb.pick(best[1])};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  let raf=0,last=0,slow=0,lvl=0,calm=false,vis=true,cw=0,ch=0;
  function pose(t){const p=ST.hold!=null?ST.hold:ST.ms?cl((t-ST.t0)/ST.ms):1;ST.nar=nar();now.pose(ST,p,t);const s=now.spin&&now.spin(ST);if(s)s.rotation.y=C.sp;return(ST.ms&&p<1)||(!RM&&!calm&&now.live&&now.live(ST)&&t-ST.t1<12000)}
  function lighten(){lvl++;if(lvl===1)PR=Math.min(PR,1);else if(lvl===2){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}R.shadowMap.type=T.PCFShadowMap}else PR=Math.min(PR,.7);size(1);slow=0}
  function frame(t){raf=0;if(!vis||cb.flat()||!cv.isConnected||!ST.k||!cw)return;const dt=t-last;last=t;if(dt>70&&dt<900){slow+=dt>200?3:1;if(slow>=9){if(lvl<3)lighten();else calm=true}}else if(dt<40)slow=Math.max(0,slow-1);const a=pose(t),b=place(RM?1:Math.min(1,.15*Math.max(1,Math.min(4,dt/16.7))));R.render(sc,cam);labels();if(cb.tick)cb.tick(ST,t);if(a||b)raf=requestAnimationFrame(frame)}
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  function size(f){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const q=cb.free(w,h);if(!f&&w===cw&&h===ch&&q.join()===F.join())return;const big=!cw||Math.abs(q[3]-F[3])>60||w!==cw;cw=w;ch=h;F=q;R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=q[2]/q[3];cam.setViewOffset(q[2],q[3],-q[0],-q[1],w,h);cam.updateProjectionMatrix();if(now){ST.nar=nar();if(big)place(1)}kick()}
  if(window.ResizeObserver){const o=new ResizeObserver(()=>size());o.observe(cv.parentNode);o.observe(cb.dock)}addEventListener('resize',()=>size());document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis)kick()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='no';cb.state()});
  return{tone,size,show(s,key){const t=performance.now(),nw=key!==ST.key||s.k!==ST.k;s.key=key;s.t1=nw||s.id!==ST.id||s.pick!==ST.pick||s.ok!==ST.ok?t:ST.t1;s.t0=nw?t:ST.t0;if(RM)s.ms=0;ST=s;show(s);size();ST.nar=nar();if(nw){C.sp=0;C.yaw=C.yaw1=0;C.pit=C.pit1=now.fit(ST).pit;pose(t);place(1)}kick()},replay(){ST.t0=performance.now();C.sp=0;kick()},
   /* 그림 한 장 찍기 */
   shot(q,w,h){const k=[ST,cam.aspect,Object.assign({},C)];q=Object.assign({},q,{ms:0,t0:0,t1:0});show(q);ST=q;now.pose(ST,1,0);cam.clearViewOffset();cam.aspect=w/h;cam.updateProjectionMatrix();R.setPixelRatio(1);R.setSize(w,h,false);C.yaw=C.yaw1=0;C.pit=C.pit1=now.fit(ST).pit;place(1);R.render(sc,cam);const u=cv.toDataURL('image/jpeg',.9);ST=k[0];Object.assign(C,k[2]);cw=0;if(ST.k)show(ST);return u},
   /* 시험용 */seek(p){ST.hold=p;C.sp=0;pose(performance.now());place(1);R.render(sc,cam);labels()},R,get ST(){return ST},sc}
 }
 return{init(o){cb=o},need,get state(){return state},get w(){return W}}})();