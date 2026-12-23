/* ───────── 입체 실험대(three.js r159) — 견본: 실험 1 여섯 가지 용액 관찰하기 ─────────
   실험 차례·기록·판정·인쇄 그림은 그대로 두고, 점적병 여섯 개가 나오는 장면(예상·흰 종이·글씨 쓴 종이·흔들기)만
   원래 그림(SVG) 위에 입체 화면을 덮습니다. SVG는 투명하게만 해서 화면 읽기 이름은 그대로 남습니다.
   three.js를 못 받거나 WebGL이 없으면, 또는 '평면 그림'을 고르면 원래 그림이 보입니다.
   실제처럼 보이게 하는 것: 작은 방 장면으로 만든 환경 조명(PMREM) · 투명한 용액은 빛이 지나며 꺾이는 재질(transmission, 물 1.33) ·
   유리는 비치는 빛만 있는 얇은 투명 재질(유리까지 transmission이면 안의 용액이 사라짐) · 부드러운 그림자 · 나뭇결 책상 · 흐린 배경.
   용액의 색깔·투명한 정도·거품은 data.js SOL 그대로. 병 모양·거품 모양은 이 실험관에서 그린 것. */
const S3=(function(){
 const LIBS=['../../../common/lib/three.min.js','https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
 const STEPS={pred:1,white:1,text:1,foam:1};
 let T=null,state='idle',W=null,wrap=null,cv=null,cap=null;
 const flat=()=>!!DB.ui.flat;
 const wants=()=>!!(DB.cur==='e1'&&STEPS[curStep().id]);
 function lib(i){if(window.THREE){T=window.THREE;boot();return}
  if(i>=LIBS.length){state='no';sync();return}
  const s=document.createElement('script');s.src=LIBS[i];s.onload=()=>{T=window.THREE;if(T)boot();else lib(i+1)};s.onerror=()=>{s.remove();lib(i+1)};document.head.appendChild(s)}
 function boot(){try{W=make();state='ok'}catch(e){if(window.console)console.warn(e);state='no'}sync()}
 function btn(cls,html,fn){const b=document.createElement('button');b.type='button';b.className='lb-v3b '+cls;b.innerHTML=html;b.addEventListener('click',fn);return b}
 function shell(){wrap=document.createElement('div');wrap.className='lb-v3';cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');wrap.appendChild(cv);
  cap=document.createElement('div');cap.className='lb-v3cap';cap.setAttribute('role','status');wrap.appendChild(cap);
  const bar=document.createElement('div');bar.className='lb-v3bar';
  bar.appendChild(btn('lb-v3near',ic('eye')+'<span>하나씩 가까이</span>',()=>W.near()));
  bar.appendChild(btn('lb-v3all',ic('replay')+'<span>처음 모습</span>',()=>W.home()));
  bar.appendChild(btn('lb-v3sw',ic('image')+'<span></span>',()=>{DB.ui.flat=!flat();save();sync()}));wrap.appendChild(bar)}
 /* renderScene이 그린 뒤마다 부름 */
 function sync(){const el=$('#lbScene');const on=el&&wants();
  if(!on){if(el)el.classList.remove('lb-3on');if(wrap&&wrap.parentNode)wrap.remove();if(W)W.stop();return}
  if(state==='idle'){state='load';if(window.WebGLRenderingContext)lib(0);else state='no';return}
  if(state!=='ok')return;
  if(wrap.parentNode!==el){el.appendChild(wrap)}
  const f=flat();el.classList.toggle('lb-3on',!f);wrap.classList.toggle('lb-v3off',f);
  wrap.querySelector('.lb-v3sw span').textContent=f?'입체로 보기':'평면 그림';
  if(f)W.stop();else W.update()}

 function make(){
  shell();
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  let PR=Math.min(window.devicePixelRatio||1,1.75);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1.6,.5,80);
  const FF=getComputedStyle(document.body).fontFamily||'sans-serif';
  const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c};
  const tex=(c,o)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return Object.assign(t,o||{})};

  /* 환경 조명: 창문 하나·천장 등 둘·밝은 벽이 있는 작은 방 */
  (function(){const room=new T.Scene();const put=(w,h,d,x,y,z,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);room.add(m)};
   put(20,12,20,0,3,0,'#C9D0D6',.75);put(20,.2,20,0,-2.6,0,'#B98F62',.55);
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)put(.1,2.6,2.3,-9.6,2.6+i*3-1,3.4+j*2.7,'#F4FAFF',9);   /* 왼쪽 창 */
   put(5,.1,1.1,0,8.6,3,'#FFFFFF',9);put(5,.1,1.1,2,8.6,-3,'#FFFFFF',6);put(.1,4,.5,9.6,3,2,'#FFFFFF',3);
   const P=new T.PMREMGenerator(R);sc.environment=P.fromScene(room,.02).texture;P.dispose()})();
  const sun=new T.DirectionalLight('#FFF6E8',1.7);sun.position.set(-5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:6,bottom:-4,near:1,far:26});sc.add(sun);

  /* 흐린 배경(아주 작게 그려 크게 늘리면 초점이 나간 듯 흐려짐): 창·칠판·선반 */
  const back=canvas(56,24,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#D3DBE0');g.addColorStop(1,'#B9C4CB');x.fillStyle=g;x.fillRect(0,0,w,h);
   x.fillStyle='#F7FBFD';x.fillRect(3,3,5,10);x.fillRect(9,3,5,10);x.fillStyle='#8FA7A0';x.fillRect(21,5,15,7);
   x.fillStyle='#A98E72';x.fillRect(43,6,10,1);x.fillRect(43,12,10,1);['#8FB0C9','#C7A35F','#B9C9BE','#A66A5C'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(44+i*2.3,3+(i%2),1.5,3-(i%2));x.fillRect(44+i*2.1,9,1.4,3)})});
  const wall=new T.Mesh(new T.PlaneGeometry(56,24),new T.MeshBasicMaterial({map:tex(back,{magFilter:T.LinearFilter}),toneMapped:false}));wall.position.set(0,6.2,-13);sc.add(wall);

  /* 나무 책상 */
  const wood=canvas(1024,512,(x,w,h)=>{x.fillStyle='#C79A68';x.fillRect(0,0,w,h);const B=4,bh=h/B;
   for(let b=0;b<B;b++){x.save();x.beginPath();x.rect(0,b*bh,w,bh);x.clip();x.fillStyle=['rgba(255,226,180,.10)','rgba(90,50,20,.07)','rgba(255,226,180,.04)','rgba(90,50,20,.03)'][b];x.fillRect(0,b*bh,w,bh);
    for(let i=0;i<46;i++){const y=b*bh+rnd(i,b+31)*bh,a=2+rnd(i,b+41)*7;x.strokeStyle='rgba('+(rnd(i,b+51)>.35?'104,62,28':'240,208,160')+','+(.05+rnd(i,b+61)*.15).toFixed(3)+')';x.lineWidth=.6+rnd(i,b+71)*2.2;
     x.beginPath();for(let k=0;k<=w;k+=16){const f=k/w*Math.PI*2;x.lineTo(k,y+Math.sin(f+i)*a+Math.sin(f*3+b*2+i*.3)*a*.3)}x.stroke()}
    x.fillStyle='rgba(60,32,12,.35)';x.fillRect(0,b*bh,w,1.5);x.restore()}});
  const wt=tex(wood,{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});wt.repeat.set(2.6,3);
  const desk=new T.Mesh(new T.BoxGeometry(34,.5,20),new T.MeshStandardMaterial({map:wt,roughness:.42,envMapIntensity:.8}));desk.position.set(0,-.25,4.9);desk.receiveShadow=true;sc.add(desk);

  /* 점적병 모양 */
  const V2=a=>a.map(p=>new T.Vector2(p[0],p[1]));
  const bodyG=new T.LatheGeometry(V2([[0,.03],[.40,.03],[.47,.05],[.5,.12],[.5,1.5],[.485,1.6],[.42,1.7],[.3,1.77],[.235,1.81],[.235,1.98],[.26,2],[.26,2.04]]),64);
  const LV=1.36;   /* 용액 높이 */
  const liqG=new T.LatheGeometry(V2([[0,.09],[.36,.09],[.43,.115],[.46,.18],[.46,LV+.035],[.445,LV+.012],[.41,LV],[0,LV]]),64);
  const surfG=new T.TorusGeometry(.452,.011,8,64);
  const glass=new T.MeshPhysicalMaterial({color:'#EAF5FA',metalness:0,roughness:.03,transparent:true,opacity:.13,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:T.FrontSide});
  const glassIn=glass.clone();glassIn.side=T.BackSide;glassIn.opacity=.07;
  const rim=new T.MeshPhysicalMaterial({color:'#DCEBF2',roughness:.05,transparent:true,opacity:.45,envMapIntensity:1.6,depthWrite:false});
  /* 유리는 비스듬히 볼수록 진하게 보임 → 가장자리 윤곽 */
  const edge=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.33,.44,.51,pow(f,3.2)*.62);}'}); 
  const red=new T.MeshPhysicalMaterial({color:'#C8402C',roughness:.38,clearcoat:.35,clearcoatRoughness:.3});
  const capG=new T.LatheGeometry(V2([[0,1.94],[.31,1.94],[.325,1.96],[.325,2.2],[.3,2.24],[.2,2.27],[.155,2.33],[.125,2.52],[.075,2.72],[.055,2.78],[0,2.79]]),48);
  const ribG=new T.BoxGeometry(.022,.2,.03);
  /* 빛이 지나는 용액: 꺾임 정도는 물(1.33). 불투명한 용액은 속에서 빛이 퍼진 것처럼 부드러운 재질 */
  const mats=SOL.map(s=>s.tr?new T.MeshPhysicalMaterial({color:s.color?'#FFF1B8':'#F6FCFF',roughness:0,metalness:0,transmission:1,ior:1.33,thickness:.12,attenuationColor:new T.Color(s.color?'#F6CC46':'#C4E4F2'),attenuationDistance:s.color?.13:.9,envMapIntensity:.7,specularIntensity:.6})
   :new T.MeshPhysicalMaterial({color:s.c,roughness:.42,sheen:.4,sheenColor:new T.Color('#FFFFFF'),envMapIntensity:.95}));
  /* 거품: 용액 윗면에 겹겹이 */
  const NB=260,bubG=new T.SphereGeometry(1,10,8),bubM=new T.MeshPhysicalMaterial({color:'#FFFFFF',roughness:.12,transparent:true,opacity:.8,envMapIntensity:1.1,clearcoat:1,depthWrite:true});
  const BB=[];for(let i=0;i<NB;i++){const lay=i<130?0:i<215?1:2,a=i*2.39996,q=Math.sqrt((i<130?i+.5:i<215?i-129.5:i-214.5)/(i<130?130:i<215?85:45));BB.push([Math.cos(a)*q*(.40-lay*.05),LV+.02+lay*.05+rnd(i,5)*.025,Math.sin(a)*q*(.40-lay*.05),.024+rnd(i,9)*rnd(i,12)*.04])}
  const spot=canvas(128,128,x=>{const g=x.createRadialGradient(64,64,18,64,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.6,'rgba(0,0,0,.24)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const spotT=tex(spot),X=i=>-3.75+i*1.5,B=[],tags=[];
  /* 이름표. 좁은 화면(tall)은 두 줄로 크게 */
  const tagC=(t,tall)=>canvas(512,tall?256:144,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.strokeStyle='#C9CFD4';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1F2836';
   const L=tall?t.split(' '):[t];let z=tall?128:88;do{x.font='800 '+z+'px '+FF;z-=2}while(L.some(q=>x.measureText(q).width>w-26)&&z>30);L.forEach((q,k)=>x.fillText(q,w/2,h/2+4+(k-(L.length-1)/2)*Math.min(z*1.08,h*.47)))});
  SOL.forEach((s,i)=>{const g=new T.Group();g.position.x=X(i);const add=(ge,m,cast)=>{const o=new T.Mesh(ge,m);o.castShadow=!!cast;g.add(o);return o};
   const liq=add(liqG,mats[i],!s.tr);add(bodyG,glassIn).renderOrder=2;const b=add(bodyG,glass);b.renderOrder=6;add(bodyG,edge).renderOrder=5;const sf=add(surfG,rim);sf.rotation.x=Math.PI/2;sf.position.y=LV+.03;sf.renderOrder=3;
   add(capG,red,1);for(let k=0;k<26;k++){const r=add(ribG,red),a=k/26*Math.PI*2;r.position.set(Math.sin(a)*.325,2.08,Math.cos(a)*.325);r.rotation.y=a}
   const fo=new T.InstancedMesh(bubG,bubM,NB);fo.renderOrder=4;fo.visible=false;fo.frustumCulled=false;g.add(fo);
   const hit=new T.Mesh(new T.CylinderGeometry(.6,.6,2.9,12),new T.MeshBasicMaterial());hit.position.y=1.4;hit.visible=false;hit.userData.i=i;g.add(hit);
   sc.add(g);
   const sh=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:spotT,transparent:true,depthWrite:false,toneMapped:false,color:'#3A2412',opacity:.75}));sh.rotation.x=-Math.PI/2;sh.position.set(X(i)+.07,.006,-.03);sc.add(sh);
   const tm=new T.MeshStandardMaterial({map:tex(tagC(SN[i])),roughness:.8,envMapIntensity:.95}),tg=new T.Mesh(new T.BoxGeometry(1.34,.377,.03),[0,1,2,3,4,5].map(k=>k===4?tm:new T.MeshStandardMaterial({color:'#EDEFF1'})));
   tg.position.set(X(i),.17,.98);tg.rotation.x=-.42;tg.castShadow=true;tg.receiveShadow=true;sc.add(tg);tags.push([tm,i,tg]);
   B.push({g,fo,hit,liq,sh,amt:0})});
  let tall=false;
  function drawTags(){tags.forEach(([m,i,o])=>{m.map.dispose();m.map=tex(tagC(SN[i],tall));o.scale.set(tall?1.08:1,tall?1.72:1,1);o.position.y=tall?.29:.17})}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{drawTags();kick()});

  /* 종이(흰 종이 · 글씨 쓴 종이) — 병 바로 뒤에 세움 */
  const PW=9.3,PH=2.62,PZ=-.72;
  const letC=canvas(2048,576,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#1E2733';x.textAlign='center';x.textBaseline='middle';x.font='800 124px '+FF;for(let i=0;i<6;i++)x.fillText('가',w/2+X(i)*1.02/PW*w,h*(1-.72/PH))});
  const sheet=m=>{const o=new T.Mesh(new T.BoxGeometry(PW,PH,.025),m);o.position.set(0,PH/2,PZ);o.castShadow=true;o.visible=false;sc.add(o);return o};
  const pm=o=>new T.MeshStandardMaterial(Object.assign({color:'#FFFFFF',roughness:.92,emissive:'#FFFFFF',emissiveIntensity:.42},o||{}));
  const lt=tex(letC),pap={white:sheet(pm()),text:sheet([0,1,2,3,4,5].map(k=>k===4?pm({map:lt,emissiveMap:lt}):pm()))};

  /* 초시계(받침대에 걸어 둠) */
  const wc=canvas(256,256,()=>{}),wtx=tex(wc);let wSec=-1;
  function face(n){if(n===wSec)return;wSec=n;const x=wc.getContext('2d');x.fillStyle='#F4F6F8';x.fillRect(0,0,256,256);x.fillStyle='#17251C';x.beginPath();x.rect(30,82,196,92);x.fill();x.fillStyle='#8CF0A8';x.font='800 68px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('00:0'+n,128,131);wtx.needsUpdate=true}
  const watch=new T.Group(),dark=new T.MeshPhysicalMaterial({color:'#2C3640',roughness:.35,clearcoat:.6}),steel=new T.MeshStandardMaterial({color:'#B9C2C9',metalness:1,roughness:.28});
  (function(){const m=(g,ma,x,y,z,rx)=>{const o=new T.Mesh(g,ma);o.position.set(x,y,z);if(rx)o.rotation.x=rx;o.castShadow=true;watch.add(o);return o};
   m(new T.BoxGeometry(1.1,.07,.8),steel,0,.035,0);m(new T.CylinderGeometry(.035,.035,3.2,16),steel,0,1.6,-.12);m(new T.CylinderGeometry(.56,.56,.2,48),dark,0,3.25,.02,Math.PI/2);m(new T.CylinderGeometry(.08,.08,.16,20),steel,0,3.87,.02);
   const f=m(new T.CircleGeometry(.48,48),new T.MeshStandardMaterial({map:wtx,roughness:.3,emissive:'#FFFFFF',emissiveMap:wtx,emissiveIntensity:.35}),0,3.25,.125);f.castShadow=false;watch.position.set(0,0,-1.25);watch.visible=false;sc.add(watch)})();

  /* ── 카메라: 끌어서 둘러보기 · 병을 누르면 가까이 ── */
  const C={yaw:0,pit:.17,x:0,y:1.12,d:14,yaw1:0,pit1:.17,foc:-1};
  function want(){const a=cam.aspect,t=Math.tan(cam.fov*Math.PI/360);
   if(C.foc>=0)return{x:X(C.foc),y:1.62,d:Math.max(1.95/t,1.0/(t*a))};
   const top=watch.visible?3.95:2.95,y=(top-.2)/2;return{x:0,y,d:Math.max((top+.9)/2/t,4.62/(t*a))+.7}}
  function place(k){const w=want();C.x+=(w.x-C.x)*k;C.y+=(w.y-C.y)*k;C.d+=(w.d-C.d)*k;C.yaw+=(C.yaw1-C.yaw)*k;C.pit+=(C.pit1-C.pit)*k;
   cam.position.set(C.x+Math.sin(C.yaw)*Math.cos(C.pit)*C.d,C.y+Math.sin(C.pit)*C.d,Math.cos(C.yaw)*Math.cos(C.pit)*C.d);cam.lookAt(C.x,C.y,0);
   return Math.abs(w.x-C.x)+Math.abs(w.y-C.y)+Math.abs(w.d-C.d)+Math.abs(C.yaw1-C.yaw)*4+Math.abs(C.pit1-C.pit)*4>.004}
  function say(){cap.textContent=C.foc>=0?SOL[C.foc].n:'';cap.hidden=C.foc<0;wrap.querySelector('.lb-v3all').hidden=C.foc<0&&Math.abs(C.yaw1)<.02&&Math.abs(C.pit1-.17)<.02}
  function focus(i){C.foc=i;C.yaw1=0;C.pit1=.17;say();kick()}
  let dn=null;
  cv.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,y:e.clientY,yw:C.yaw1,p:C.pit1,mv:0,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.mv=Math.max(dn.mv,Math.hypot(dx,dy));if(dn.mv<6)return;const L=C.foc>=0?1.0:.55;
   C.yaw1=Math.max(-L,Math.min(L,dn.yw-dx*.006));C.pit1=Math.max(.04,Math.min(.7,dn.p+dy*.005));say();kick()});
  const up=e=>{if(!dn||e.pointerId!==dn.id)return;const d=dn;dn=null;if(e.type!=='pointerup'||d.mv>=6)return;
   const b=cv.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
   const h=B.map(o=>ray.intersectObject(o.hit)[0]).filter(Boolean).sort((p,q)=>p.distance-q.distance)[0];const i=h?h.object.userData.i:-1;focus(i===C.foc?-1:i)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

  /* ── 지금 단계의 모습 ── */
  let ST={paper:'',foam:0,fx:'',t0:0,dur:1,n:-1};
  const ease=p=>1-Math.pow(1-p,3),cl=x=>Math.max(0,Math.min(1,x));
  function read(){const id=curStep().id,f=fid()||'';const o={paper:'',foam:0,watch:0,fx:''};
   if(id==='white'){if(seqK('white',['wh']))o.paper='white';if(f==='wh')o.fx=f}
   if(id==='text'){if(seqK('text',['tx']))o.paper='text';if(f==='tx')o.fx=f}
   if(id==='foam'){o.foam=seqK('foam',['sk','w5']);o.watch=o.foam>=2;if(f==='sk'||f==='w5')o.fx=f}
   return o}
  const mx=new T.Matrix4();
  function foam(b,amt,sink){if(Math.abs(b.amt-amt)<.004&&b.sink===sink)return;b.amt=amt;b.sink=sink;b.fo.visible=amt>.01;if(!b.fo.visible)return;
   BB.forEach((p,k)=>{const q=cl(amt*1.5-rnd(k,17)*.5),r=p[3]*q;mx.makeScale(r||1e-5,(r||1e-5)*.9,r||1e-5);mx.setPosition(p[0],p[1],p[2]);b.fo.setMatrixAt(k,mx)});b.fo.instanceMatrix.needsUpdate=true}
  function pose(now){const p=ST.fx?cl((now-ST.t0)/ST.dur):1,go=ST.fx&&p<1;
   ['white','text'].forEach(k=>{pap[k].visible=ST.paper===k;pap[k].position.y=PH/2+(ST.fx&&ST.paper===k?(1-ease(cl(p*1.25)))*3.6:0)});
   B.forEach((b,i)=>{let am=0,rz=0,y=0,rx=0;
    if(ST.fx==='sk'){const q=cl(p*1.12-i*.02),env=Math.sin(Math.min(1,q)*Math.PI);rz=Math.sin(q*Math.PI*14)*.2*env;y=.35*env;rx=Math.sin(q*Math.PI*11)*.06*env;am=cl(q*1.6-.25)}
    else if(ST.foam===1)am=1;
    else if(ST.foam>=2)am=SOL[i].foam?1:ST.fx==='w5'?1-cl(p*2.1-.12-i*.03):0;
    b.g.rotation.set(rx,0,rz);b.g.position.y=y;b.sh.material.opacity=.75-y*.9;foam(b,am,0)});
   watch.visible=!!ST.watch;if(ST.watch)face(ST.fx==='w5'?Math.min(5,Math.floor(p*5.6)):5);
   return go}

  /* ── 그리기: 바뀔 때만. 느린 기기면 스스로 가볍게 ── */
  let raf=0,last=0,slow=0,lvl=0,vis=true;
  function lighten(){lvl++;if(lvl===1){PR=Math.min(PR,1);size(1)}else if(lvl===2){SOL.forEach((s,i)=>{if(s.tr){const m=mats[i];m.transmission=0;m.transparent=true;m.opacity=s.color?.6:.28;m.color.set(s.c);m.needsUpdate=true}});R.shadowMap.type=T.PCFShadowMap;sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}slow=0}
  function frame(now){raf=0;if(!wrap.isConnected||flat()||!vis)return;const dt=now-last;last=now;
   if(dt>70&&dt<900){if(++slow>=9&&lvl<2)lighten()}else if(dt<40)slow=Math.max(0,slow-1);
   const a=pose(now),b=place(RM?1:Math.min(1,.16*Math.max(1,Math.min(4,dt/16.7))));R.render(sc,cam);if(a||b)raf=requestAnimationFrame(frame)}
  function kick(){if(!raf&&wrap.isConnected&&!flat()){last=performance.now();raf=requestAnimationFrame(frame)}}
  let cw=0,ch=0;
  function size(f){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h||(!f&&w===cw&&h===ch))return;const first=!cw;cw=w;ch=h;R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=w/h;if((w<520)!==tall){tall=w<520;drawTags()}cam.updateProjectionMatrix();if(first||C.foc<0)place(1);kick()}
  if(window.ResizeObserver)new ResizeObserver(()=>size()).observe(wrap);else addEventListener('resize',()=>size());
  document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis)kick()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='no';const el=$('#lbScene');if(el)el.classList.remove('lb-3on');wrap.remove()});
  let step='';
  return{update(){const o=read(),key=DB.cur+curStep().id,n=UI.fx?UI.fx.n:-1;
    if(key!==step){step=key;C.foc=-1;C.yaw1=0;C.pit1=.17}
    if(o.fx&&n!==ST.n){o.t0=performance.now();o.dur=RM?1:(XMS[o.fx]||1500)*.94;if(C.foc>=0&&o.fx!=='w5')C.foc=-1}else{o.t0=ST.t0;o.dur=ST.dur}
    o.n=n;ST=o;pose(performance.now());say();size();kick()},
   stop(){if(raf)cancelAnimationFrame(raf);raf=0},
   near(){focus(C.foc>=5?-1:C.foc+1)},home(){focus(-1)},
   test:{C,B,cam,R,lighten,lvl:()=>lvl}}
 }
 return{sync,get w(){return W}}})();
