/* ───────── 탐구 실험관 공용 입체 틀(three.js r159) ─────────
   쓰는 법은 KIT3D.md. 실험관마다 src/scene3d.js가 LAB3={live,home,intro,sheet,make}를 만들고, build.py가 그 뒤에 이 파일을 붙임.
   실험 차례·기록·판정은 그대로 두고 그림만 입체로 덮음(원래 SVG는 투명하게 남아 화면 읽기 이름이 됨).
   three.js를 못 받거나 WebGL이 없거나 '평면 그림'을 고르거나 live()가 null이면 원래 그림이 보임. */
const S3=(function(L3){
 const LIBS=['../../../common/lib/three.min.js','https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
 let T=null,state='idle',W=null,wrap=null,cv=null,cap=null,tl=null;
 const flat=()=>!!DB.ui.flat;
 const wants=()=>!!(DB.cur&&V()&&(L3.concl?['sheet','intro']:['concl','sheet','intro']).indexOf(curStep().k)<0&&!!L3.live());
 function need(){if(state!=='idle')return state==='ok';state='load';if(window.WebGLRenderingContext)lib(0);else state='no';return false}
 function lib(i){if(window.THREE){T=window.THREE;boot();return}
  if(i>=LIBS.length){state='no';sync();return}
  const s=document.createElement('script');s.src=LIBS[i];s.onload=()=>{T=window.THREE;if(T)boot();else lib(i+1)};s.onerror=()=>{s.remove();lib(i+1)};document.head.appendChild(s)}
 function boot(){try{W=make();state='ok'}catch(e){if(window.console)console.warn(e);state='no'}sync();deco()}
 function btn(cls,html,fn){const b=document.createElement('button');b.type='button';b.className='lb-v3b '+cls;b.innerHTML=html;b.addEventListener('click',fn);return b}
 function shell(){wrap=document.createElement('div');wrap.className='lb-v3';cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');wrap.appendChild(cv);
  tl=document.createElement('div');tl.className='lb-v3tags';tl.setAttribute('aria-hidden','true');wrap.appendChild(tl);
  cap=document.createElement('div');cap.className='lb-v3cap';cap.setAttribute('role','status');wrap.appendChild(cap);
  const bar=document.createElement('div');bar.className='lb-v3bar';
  bar.appendChild(btn('lb-v3near',ic('eye')+'<span>하나씩 가까이</span>',()=>W.near()));
  bar.appendChild(btn('lb-v3all',ic('replay')+'<span>처음 모습</span>',()=>W.home()));
  bar.appendChild(btn('lb-v3tone',ic('sun')+'<span></span>',()=>{DB.ui.lit=!DB.ui.lit;save();sync()}));
  bar.appendChild(btn('lb-v3sw',ic('image')+'<span></span>',()=>{DB.ui.flat=!flat();save();sync()}));wrap.appendChild(bar)}
 /* renderScene이 그린 뒤마다 부름 */
 function sync(){const el=$('#lbScene'),st=$('#lbCard .lb-stat');if(st)$$('#lbCard .lb-gb>p').forEach(p=>{p.hidden=p.textContent===st.textContent});const on=el&&wants(),H=document.documentElement,d3=on&&state==='ok'&&!flat();H.classList.toggle('lb-dim',!!d3&&!DB.ui.lit);H.classList.toggle('lb-lit',!!d3&&!!DB.ui.lit);
  if(!on){if(el)el.classList.remove('lb-3on');if(wrap&&wrap.parentNode)wrap.remove();if(W)W.stop();if(PQ.length)deco();return}
  if(!need())return;
  if(wrap.parentNode!==el){el.appendChild(wrap)}
  const f=flat();el.classList.toggle('lb-3on',!f);wrap.classList.toggle('lb-v3off',f);
  wrap.querySelector('.lb-v3sw span').textContent=f?'입체로 보기':'평면 그림';
  wrap.querySelector('.lb-v3tone span').textContent=DB.ui.lit?'실험대 어둡게':'실험대 밝게';wrap.querySelector('.lb-v3tone').hidden=f;
  if(f)W.stop();else{W.tone(DB.ui.lit);W.update()}}

 /* ── 작은 그림(실험 고르기·오늘의 실험·결과 한 장): 같은 장면을 한 장씩 찍어 둠. 다 찍기 전에는 원래 그림 ── */
 const PC={},PQ=[];let pt=0;
 function pic(key,spec,ar,label,hide,meet){if(flat()||PC[key]==='')return '';
  if(PC[key])return '<svg viewBox="0 0 '+Math.round(400*ar)+' 400" preserveAspectRatio="xMidYMid '+(meet?'meet':'slice')+'" '+(hide?'aria-hidden="true"':'role="img" aria-label="'+esc(label||'')+'"')+'><image href="'+PC[key]+'" width="'+Math.round(400*ar)+'" height="400" preserveAspectRatio="none"/></svg>';
  if(state!=='no'&&!PQ.some(q=>q.key===key))PQ.push({key,spec,ar});need();if(state==='ok')deco();return ''}
 /* 그림이 보이는 화면이면 한 장씩 찍고, 모두 찍으면 화면을 다시 그림 */
 function deco(){if(state!=='ok'){PQ.length=0;return}if(wants()&&!flat()&&$('#lbScene'))return;if(pt||!PQ.length)return;
  const go=()=>{pt=setTimeout(()=>{pt=0;if(wants()&&!flat()&&$('#lbScene')){if(W)W.free();return}const q=PQ.shift();if(q)try{PC[q.key]=W.shot(q.spec,q.ar)}catch(e){PC[q.key]='';if(window.console)console.warn(e)}
    if(PQ.length)go();else{if(W)W.free();if(!UI.fx&&!window.matchMedia('print').matches)render()}},16)};
  pt=1;W.ready.then(go)}

 function make(){
  shell();
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  const rnd=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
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
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-7,near:1,far:28});sc.add(sun);

  /* 배경: 밝은 벽 하나(눈길이 실험 물체로 가게) */
  /* 두 가지 밝기: 차분한 청회색(처음) · 밝은 실험대(교실이 밝을 때, 작은 그림과 인쇄도 이쪽) */
  const TN={dim:{d:'#3F5A70',w:['#2C4357','#38536A','#48657C']},lit:{d:'#9DB0BC',w:['#F3F6F8','#E3EAEE','#D3DDE3']}};
  const back=k=>canvas(8,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);TN[k].w.forEach((c,i)=>g.addColorStop(i/2,c));x.fillStyle=g;x.fillRect(0,0,w,h)});
  const wall=new T.Mesh(new T.PlaneGeometry(170,24),new T.MeshBasicMaterial({map:null,toneMapped:false}));wall.position.set(0,6.2,-13);sc.add(wall);

  /* 실험대: 무늬 없는 차분한 상판 — 흰 홈판·투명한 유리·용액 색깔이 잘 보이게 */
  const top=k=>canvas(512,512,(x,w)=>{x.fillStyle=TN[k].d;x.fillRect(0,0,w,w);for(let i=0;i<5200;i++){x.fillStyle=rnd(i,3)>.5?'rgba(255,255,255,.05)':'rgba(30,45,60,.07)';x.fillRect(rnd(i,5)*w,rnd(i,7)*w,1+rnd(i,9)*1.6,1+rnd(i,11)*1.6)}});
  for(const k in TN){const wt=tex(top(k),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});wt.repeat.set(24.7,9.2);TN[k].dt=wt;TN[k].wt=tex(back(k),{magFilter:T.LinearFilter})}
  /* 어두운 쪽: 유리를 조금 더 진하게. 색깔 있는 투명한 액체는 실험관이 onTone으로 비치는 정도를 줄임 */
  const toneFns=[];let tn0='';function tone(k){if(k===tn0)return;tn0=k;desk.material.map=TN[k].dt;wall.material.map=TN[k].wt;sc.background.set(TN[k].w[0]);desk.material.needsUpdate=wall.material.needsUpdate=true;glass.opacity=k==='dim'?.2:.13;toneFns.forEach(f=>f(k==='dim',lvl));sun.intensity=k==='dim'?2:1.7}
  const desk=new T.Mesh(new T.BoxGeometry(120,.5,46),new T.MeshStandardMaterial({map:TN.dim.dt,roughness:.5,envMapIntensity:.7}));desk.position.set(0,-.25,17.9);desk.receiveShadow=true;sc.add(desk);

  const V2=a=>a.map(p=>new T.Vector2(p[0],p[1]));
  const glass=new T.MeshPhysicalMaterial({color:'#EAF5FA',metalness:0,roughness:.03,transparent:true,opacity:.13,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:T.FrontSide});
  const glassIn=glass.clone();glassIn.side=T.BackSide;glassIn.opacity=.07;
  const rim=new T.MeshPhysicalMaterial({color:'#DCEBF2',roughness:.05,transparent:true,opacity:.45,envMapIntensity:1.6,depthWrite:false});
  /* 유리는 비스듬히 볼수록 진하게 보임 → 가장자리 윤곽 */
  const edge=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.33,.44,.51,pow(f,3.2)*.62);}'}); 
  const spot=canvas(128,128,x=>{const g=x.createRadialGradient(64,64,18,64,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.6,'rgba(0,0,0,.24)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const spotT=tex(spot);
  sc.background=new T.Color('#DCE4E9');
  /* ── 물체 만들기 도우미 ── */
  const G=()=>new T.Group(),std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{})),phy=(c,o)=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.3},o||{}));
  const M=(p,ge,ma,x,y,z,ns)=>{const m=new T.Mesh(ge,ma);m.position.set(x||0,y||0,z||0);m.castShadow=!ns;m.receiveShadow=!ns;p.add(m);return m};
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n)=>new T.CylinderGeometry(a,b,h,n||40),lat=(a,n)=>new T.LatheGeometry(V2(a),n||56),tor=(r,t)=>new T.TorusGeometry(r,t,10,56),sph=(r,n)=>new T.SphereGeometry(r,n||28,Math.round((n||28)*.7));
  const cl=x=>Math.max(0,Math.min(1,x)),ease=p=>1-Math.pow(1-cl(p),3),sm=(p,a,b)=>{const q=cl((p-a)/(b-a));return q*q*(3-2*q)};
  const rshape=(w,d,r)=>{const s=new T.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s};
  const ext=(s,h,bv)=>{const g=new T.ExtrudeGeometry(s,{depth:h-2*bv,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:3,curveSegments:28});g.rotateX(-Math.PI/2);g.translate(0,bv,0);return g};
  const rbox=(w,h,d,r)=>ext(rshape(w-.04,d-.04,r),h,.02);
  const contact=(p,x,z,w,d,o)=>{const m=M(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:spotT,transparent:true,depthWrite:false,toneMapped:false,color:'#1C2A36',opacity:o||.6}),x,.006,z,1);m.rotation.x=-Math.PI/2;return m};
  const steelM=()=>std('#C3CBD1',{metalness:1,roughness:.26}),paperM=o=>std('#FFFFFF',Object.assign({roughness:.92,emissive:'#FFFFFF',emissiveIntensity:.34},o||{}));
  const steel=steelM(),dark=phy('#2C3640',{roughness:.35,clearcoat:.6});
  const cane=(p,a,b,r,ma)=>{const A=new T.Vector3(...a),Bv=new T.Vector3(...b),d=Bv.clone().sub(A),m=M(p,cyl(r,r,d.length(),14),ma);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};

  /* 이름표. 좁은 화면(tall)은 두 줄로 크게 */
  const tags=[];let tall=false;
  const tagC=(t,tl)=>canvas(512,tl?256:144,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.strokeStyle='#C9CFD4';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1F2836';
   const S=t.split(' ');let L=[t];if(S.length>1&&(tl||t.length>7)){const h2=S.reduce((a,_,i)=>i&&Math.abs(S.slice(0,i).join(' ').length-t.length/2)<Math.abs(S.slice(0,a).join(' ').length-t.length/2)?i:a,1);L=[S.slice(0,h2).join(' '),S.slice(h2).join(' ')]}
   let z=tl?(L.length>1?106:128):L.length>1?66:92;do{x.font='800 '+z+'px '+FF;z-=2}while(L.some(q=>x.measureText(q).width>w-26)&&z>30);L.forEach((q,k)=>x.fillText(q,w/2,h/2+4+(k-(L.length-1)/2)*Math.min(z*1.08,h*.47)))});
  function tag(p,t,x,z,w,rx){const m=std('#FFFFFF',{map:tex(tagC(t,tall)),roughness:.8,envMapIntensity:.95}),o=new T.Mesh(box(1,.281,.02),[0,1,2,3,4,5].map(k=>k===4?m:std('#EDEFF1')));
   w=w||1.34;o.rotation.x=rx==null?-.42:rx;o.castShadow=true;o.receiveShadow=true;p.add(o);o.layers.set(1);const e={t,m,o,w,x,z};tags.push(e);fitTag(e);return o}
  function fitTag(e){const h=tall?1.72:1;e.o.scale.set(e.w*(tall?1.08:1),e.w*h,1);e.o.position.set(e.x,.02+e.w*.281*h/2*Math.cos(e.o.rotation.x),e.z+(tall&&e.w>1.9?.22:0))}
  function drawTags(){tags.forEach(e=>{e.m.map.dispose();e.m.map=tex(tagC(e.t,tall));fitTag(e)})}
  /* 살아 있는 화면에서는 종이 이름표 대신 또렷한 글자(HTML)를 그 자리에. 작은 그림을 찍을 때만 종이 이름표(layer 1) */
  const pv=new T.Vector3(),pq=new T.Vector3();
  function labels(){tl.classList.toggle('lb-v3many',tags.length>=9&&curStep().id==='tools');const w=cw,h=ch,fs=Math.max(11.5,Math.min(w<520?11.5:24,w*.0132));tags.forEach(e=>{let o=e.o,vis=true;for(let q=o;q;q=q.parent)if(!q.visible){vis=false;break}if(!vis){if(e.d)e.d.hidden=true;return}
    if(!e.d){e.d=document.createElement('span');tl.appendChild(e.d)}e.d.hidden=false;if(e.d.textContent!==e.t)e.d.textContent=e.t;o.getWorldPosition(pv);pq.copy(pv);pq.x+=e.w*.56;pv.project(cam);pq.project(cam);const mw=Math.max(44,Math.abs(pq.x-pv.x)*w*(w<520?.98:1.08)),f=Math.min(fs*(C.foc>=0?1.25:1),30);e.d.style.fontSize=f+'px';e.d.style.maxWidth=mw+'px';e.d.style.width='max-content';e.d.style.transform='translate('+((pv.x+1)/2*w).toFixed(1)+'px,'+((1-pv.y)/2*h).toFixed(1)+'px) translate(-50%,-50%)'})}
  function setTag(e0,t){const e=tags.find(q=>q.o===e0);if(e.t===t)return;e.t=t;e.m.map.dispose();e.m.map=tex(tagC(t,tall))}

  const tint=(c,op)=>phy(c,{transparent:true,opacity:op==null?.9:op,roughness:.08,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9});
  function carton(g,label){
   const cart=std('#C99A62',{roughness:.9,side:T.DoubleSide}),bx=G();g.add(bx);[[0,1.2,1.1,3.6,2.4,.06],[0,1.2,-1.1,3.6,2.4,.06],[1.8,1.2,0,.06,2.4,2.2],[-1.8,1.2,0,.06,2.4,2.2]].forEach(a=>M(bx,box(a[3],a[4],a[5]),cart,a[0],a[1],a[2]));[[1,1],[1,-1]].forEach(([_,s])=>{const f=M(bx,box(3.6,.05,1.1),cart,0,2.42,s*.56);f.rotation.x=s*.04});M(bx,box(.5,.02,2.26),std('#E3C79A',{roughness:.5}),0,2.47,0,1);const l=tag(bx,label,0,1.17,1.7,0);tags[tags.length-1].z=1.17;contact(bx,0,.1,5.2,3.6,.7);return bx}

  /* ── 여러 실험관이 함께 쓰는 물체 ── */
  /* 글·그림을 그린 얇은 판. draw(x,w,h) — 이모지·긴 글은 쓰지 말고 숫자·눈금·표시만 */
  function decal(p,w,h,draw,x,y,z,o){o=o||{};const c=canvas(Math.round(512*Math.min(1,w/h)),Math.round(512*Math.min(1,h/w)),draw),t=tex(c),m=M(p,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial(Object.assign({map:t,transparent:!o.solid,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2},o.mat||{})),x,y,z,1);m.receiveShadow=true;if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;m.redraw=d=>{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);d(g,c.width,c.height);t.needsUpdate=true;return m};return m}
  /* 글자 화면(저울·측정기·초시계). set('8.3') */
  function lcd(p,w,h,x,y,z,o){o=o||{};let v=null;const pw=512,ph=Math.round(512*h/w),c=canvas(pw,ph,()=>{}),t=tex(c),m=M(p,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.3,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.45}),x,y,z,1);if(o.rx)m.rotation.x=o.rx;if(o.ry)m.rotation.y=o.ry;
   m.set=(s,unit,hot)=>{const k=s+'|'+unit+hot;if(k===v)return;v=k;const g=c.getContext('2d');g.fillStyle=s==null?'#10161B':'#0F1C14';g.fillRect(0,0,pw,ph);if(s==null){t.needsUpdate=true;return}g.fillStyle=hot?'#FFE66B':'#8CF0A8';g.textBaseline='middle';g.textAlign='right';const u=unit?ph*.36:0;let z0=ph*.74;do{g.font='800 '+z0+'px ui-monospace,Consolas,monospace';z0-=4}while(g.measureText(s).width>pw-u-50&&z0>20);g.fillText(s,pw-24-(unit?u*1.1:0),ph*.54);if(unit){g.font='800 '+u+'px '+FF;g.fillText(unit,pw-18,ph*.66)}t.needsUpdate=true};m.set(null);return m}
  const markTx={};
  /* 비커(반지름 r, 높이 h). liq 재질을 주면 o.liq(높이 1, scale.y로 조절)·o.level(높이 0~1). marks: 눈금 글자 배열(아래부터) */
  function beaker(o){o=o||{};const r=o.r||1,h=o.h||2.36,g=G(),R0={g};const bg=lat([[0,.03],[.92,.03],[.985,.06],[1,.14],[1,2.24],[1.05,2.33],[1.04,2.36]].map(p=>[p[0]*r,p[1]*h/2.36]),64);
   if(o.liq){const q=G();g.add(q);const b=M(q,lat([[0,0],[.9*r,0],[.955*r,.03],[.965*r,.06],[.965*r,1],[0,1]],56),o.liq,0,0,0,1);b.renderOrder=3;const u=M(q,new T.CircleGeometry(.963*r,48),o.liq,0,1.002,0,1);u.rotation.x=-Math.PI/2;u.renderOrder=4;q.position.y=.07;R0.liq=q;R0.level=v=>{q.visible=v>.01;q.scale.y=Math.max(.01,v*h*.88)};R0.level(o.fill==null?.6:o.fill)}
   M(g,bg,glassIn,0,0,0,1).renderOrder=2;M(g,bg,glass,0,0,0,1).renderOrder=6;M(g,bg,edge,0,0,0,1).renderOrder=5;const t=M(g,tor(1.045*r,.02),rim,0,h-.01,0,1);t.rotation.x=Math.PI/2;
   if(o.marks){const tx=tex(canvas(256,512,(x,w,hh)=>{x.fillStyle='#FFFFFF';x.font='700 44px '+FF;x.textBaseline='middle';const n=o.marks.length,st=(hh-80)/(n*2-1||1);for(let i=0;i<n*2-1;i++){const y=hh-40-i*st,b=i%2===0;x.fillRect(40,y-3,b?90:54,6);if(b)x.fillText(o.marks[i/2],140,y)}})),k=M(g,new T.CylinderGeometry(1.012*r,1.012*r,h*.72,24,1,true,-.35,.75),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,opacity:.9}),0,h*.49,0,1);k.renderOrder=7}
   if(!o.ns)contact(g,.1,0,3*r,2.8*r,.6);return R0}
  /* 얕은 둥근 접시(페트리 접시) */
  function dish(o){o=o||{};const r=o.r||1.1,h=o.h||.3,g=G(),R0={g},b=lat([[0,.02],[r-.02,.02],[r,.05],[r,h],[r-.03,h],[r-.03,.06],[0,.05]],64);if(o.liq){const q=M(g,cyl(r-.04,r-.04,1,56),o.liq,0,.1,0,1);R0.liq=q;R0.level=v=>{q.visible=v>.01;q.scale.y=Math.max(.01,v*(h-.08));q.position.y=.055+q.scale.y/2};R0.level(o.fill==null?.5:o.fill)}M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=6;M(g,b,edge,0,0,0,1).renderOrder=5;if(!o.ns)contact(g,.05,0,r*2.5,r*2.4,.45);return R0}
  /* 전자저울: 윗면 높이 o.top, 화면 o.lcd.set(글,'g'). bt 전원·영점 단추 */
  function escale(){const g=G(),wh=phy('#E9EDF0',{roughness:.4,clearcoat:.4}),pan=M(g,cyl(1.05,1.05,.08,56),steel,0,.62,-.25);M(g,rbox(2.9,.42,2.7,.22),wh,0,.04,.1);M(g,cyl(.25,.3,.2,24),dark,0,.5,-.25);const f=M(g,box(2.5,.02,.72),dark,0,.47,1.03);const l=lcd(g,1.35,.42,-.42,.485,1.03,{rx:-Math.PI/2});const bt=[.62,1.02].map(x=>M(g,cyl(.13,.13,.05,24),phy('#F6F7F8'),x,.5,1.03));contact(g,.1,.2,4.2,3.9,.6);return{g,pan,lcd:l,bt,top:.66,at:[0,.66,-.25]}}
  /* 초시계(받침대). face(초) 정수 */
  function stopwatch(){const g=G(),c=canvas(256,256,()=>{}),t=tex(c);let v=-1;const m=(ge,ma,x,y,z,rx)=>{const o=M(g,ge,ma,x,y,z);if(rx)o.rotation.x=rx;return o};m(box(1.1,.07,.8),steel,0,.035,0);m(cyl(.035,.035,3.2,16),steel,0,1.6,-.12);m(cyl(.56,.56,.2,48),dark,0,3.25,.02,Math.PI/2);m(cyl(.08,.08,.16,20),steel,0,3.87,.02);const f=m(new T.CircleGeometry(.48,48),new T.MeshStandardMaterial({map:t,roughness:.3,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.35}),0,3.25,.125);f.castShadow=false;
   return{g,face(n){if(n===v)return;v=n;const x=c.getContext('2d'),s=typeof n==='string'?n:String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');x.fillStyle='#F4F6F8';x.fillRect(0,0,256,256);x.fillStyle='#17251C';x.fillRect(30,82,196,92);x.fillStyle='#8CF0A8';x.font='800 68px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(s,128,131);t.needsUpdate=true}}}
  /* 붉은 액체 기둥이 있는 재는 관: 길이 h, set(0~1) 붉은 기둥 높이 */
  function thermo(h){h=h||3;const g=G();M(g,cyl(.09,.09,h,20),glass,0,h/2,0,1).renderOrder=6;M(g,cyl(.09,.09,h,20),edge,0,h/2,0,1).renderOrder=5;const rd=phy('#D8322A',{roughness:.3});M(g,sph(.11,18),rd,0,.08,0);const c=M(g,cyl(.035,.035,1,12),rd,0,.5,0,1);return{g,set(v){c.scale.y=Math.max(.01,v*(h-.3));c.position.y=.12+c.scale.y/2}}}
  /* 납작한 화살표(힘·움직임 방향): a→b */
  function arrow(p,a,b,c,w){const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),n=d.length();w=w||.09;const g=G(),ma=std(c||'#FFD15C',{emissive:c||'#FFD15C',emissiveIntensity:.35,roughness:.5});M(g,cyl(w,w,n-w*4,16),ma,0,(n-w*4)/2,0,1);M(g,cyl(0,w*2.6,w*4.4,24),ma,0,n-w*2.2,0,1);g.position.copy(A);g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());p.add(g);return g}
  /* 돋보기 */
  function magnifier(){const g=G(),r=M(g,tor(.8,.08),dark,0,0,0);M(g,new T.CircleGeometry(.78,48),new T.MeshPhysicalMaterial({color:'#EAF6FB',transparent:true,opacity:.16,roughness:0,clearcoat:1,side:T.DoubleSide,depthWrite:false}),0,0,0,1);cane(g,[0,-.86,0],[0,-2.2,0],.12,phy('#B5522F',{roughness:.4,clearcoat:.4}));return g}
  /* 여러 물체를 한 번에: 자리 옮기기 */
  const at=(o,x,y,z,s)=>{o.position.set(x,y||0,z||0);if(s)o.scale.setScalar(s);return o};
  const mixc=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
  /* 나무 재질(결이 있는 판) */
  const woods={};const wood=c=>{c=c||'#D9B27C';if(woods[c])return woods[c];const t=tex(canvas(512,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<46;i++){const y=rnd(i,1)*h;x.strokeStyle='rgba(90,55,20,'+(.05+rnd(i,2)*.12)+')';x.lineWidth=1+rnd(i,3)*2.4;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+rnd(i,4)*14-7,w*.6,y+rnd(i,5)*14-7,w,y+rnd(i,6)*8-4);x.stroke()}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});return woods[c]=std('#FFFFFF',{map:t,roughness:.62})};
  /* 부드러운 곡선 관 */
  const tube=(pts,r,n)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n||30,r,12);
  /* 실험복·보안경·장갑 꺼내기(실험 안전 용품 상자) */
  const gloveM=phy('#6F9FD8',{roughness:.45,clearcoat:.25}),frM=phy('#2F68B0',{roughness:.3,clearcoat:.7}),lenM=phy('#D6EDF7',{transparent:true,opacity:.2,roughness:.04,envMapIntensity:1.4,depthWrite:false});
  const lump=(w,h,d,e,no,seed)=>{const g=new T.SphereGeometry(1,36,26),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+no*(Math.sin(x*5+seed)*Math.sin(y*6+seed*2)*Math.sin(z*5+seed*3));p.setXYZ(i,f(x)*w*n,f(y)*h*n,f(z)*d*n)}g.computeVertexNormals();return g};
  const weave=tex(canvas(128,128,x=>{x.fillStyle='#808080';x.fillRect(0,0,128,128);for(let i=0;i<64;i++){x.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.2)';x.fillRect(i*2,0,1,128);x.fillRect(0,i*2,128,1)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});weave.repeat.set(14,7);
  function foldCoat(){const g=G(),m=std('#F6F8FA',{roughness:.93,side:T.DoubleSide,bumpMap:weave,bumpScale:.5,envMapIntensity:.85});
   [[.80,.055,.98,.055],[.785,.05,.965,.145],[.795,.055,.975,.235]].forEach((a,i)=>M(g,lump(a[0],a[1],a[2],.2,.004,i+1),m,i%2?.012:0,a[3],i%2?-.01:0));const Y=.292;
   M(g,box(.022,.012,1.5),std('#D3DAE0',{roughness:.95}),.0,Y,.2);for(let i=0;i<4;i++)M(g,cyl(.036,.036,.022,20),phy('#E9EDF0',{roughness:.3,clearcoat:.6}),-.07,Y+.01,-.12+i*.29);
   [-1,1].forEach(s=>{const h=new T.Shape();h.moveTo(.015*s,-.62);h.lineTo(.2*s,-.02);h.lineTo(.43*s,.2);h.lineTo(.47*s,.05);h.lineTo(.37*s,-.06);h.lineTo(.42*s,-.13);h.closePath();const l=M(g,ext(h,.03,.008),m,0,Y+.004,-.68);l.rotation.z=s*.02});
   const nk=M(g,new T.TorusGeometry(.23,.055,12,30,Math.PI),m,0,Y+.03,-.8);nk.rotation.x=-Math.PI/2;nk.scale.set(1,.45,1);
   const pk=M(g,rbox(.36,.03,.36,.04),m,.42,Y-.012,.3);pk.castShadow=false;M(g,box(.34,.008,.012),std('#C9D1D8'),.42,Y+.022,.17);contact(g,0,.03,2.2,2.6,.65);return g}
  function goggles(){const g=G(),RR=.72,W2=.88,H2=.29,pt=(a,k)=>{const c=Math.cos(a),n=Math.sin(a),e=.55,x=Math.sign(c)*Math.pow(Math.abs(c),e)*W2*k;let y=Math.sign(n)*Math.pow(Math.abs(n),e)*H2*k;const nose=Math.exp(-Math.pow(x/.17,2));if(y<0)y+=.15*nose*Math.min(1,-y/H2);const t=x/RR;return new T.Vector3(Math.sin(t)*RR,y,Math.cos(t)*RR-RR)};
   const P=[],I=[],N=72,K=8;for(let r=0;r<=K;r++)for(let i=0;i<=N;i++){const q=pt(i/N*Math.PI*2,Math.max(.001,r/K));P.push(q.x,q.y,q.z)}for(let r=0;r<K;r++)for(let i=0;i<N;i++){const a=r*(N+1)+i,b=a+N+1;I.push(a,b,a+1,a+1,b,b+1)}
   const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setIndex(I);ge.computeVertexNormals();M(g,ge,lenM,0,0,0,1).renderOrder=8;
   const L=[];for(let i=0;i<N;i++)L.push(pt(i/N*Math.PI*2,1));M(g,new T.TubeGeometry(new T.CatmullRomCurve3(L,true),160,.032,10,true),frM);
   [-1,1].forEach(s=>{const e=pt(s>0?0:Math.PI,1);M(g,new T.TubeGeometry(new T.CatmullRomCurve3([[e.x,.05,e.z],[e.x+s*.05,.06,e.z-.3],[e.x+s*.03,.04,e.z-.75],[e.x-s*.0,-.1,e.z-.98]].map(q=>new T.Vector3(...q))),24,.03,8),frM)});return g}
  function glove(s){const g=G(),ma=gloveM,K=[];const cap2=(x0,y0,x1,y1,r)=>{const m=cane(g,[x0*s,y0,0],[x1*s,y1,0],r,ma);[[x0,y0],[x1,y1]].forEach(q=>M(g,sph(r,18),ma,q[0]*s,q[1],0))};
   const p=lump(.29,.36,.12,.62,.02,2);M(g,p,ma,0,.3,0);[[-.2,.52,-.27,.86,.068],[-.07,.58,-.09,1.0,.074],[.06,.58,.075,.98,.074],[.19,.53,.245,.86,.07]].forEach(a=>cap2(...a));cap2(.2,.16,.46,.46,.082);
   const w=M(g,new T.CylinderGeometry(.225,.25,.5,32,1,true),ma,0,-.13,0);w.scale.z=.5;w.material.side=T.DoubleSide;const r=M(g,tor(.25,.022),ma,0,-.38,0);r.rotation.x=Math.PI/2;r.scale.y=.5;g.children.forEach(o=>{if(o!==w&&o!==r)o.position.z*=.6});return g}
  /* gear(['실험복','보안경','실험용 장갑']) — 입을 것 셋 */
  const gearScene=names=>{const g=G(),c=foldCoat(),gg=goggles(),gs=[glove(1),glove(-1)];g.add(c,gg,...gs);const tg=names.map((t,i)=>tag(g,t,[-2.55,.1,2.75][i],1.72,1.5,-.8)),sg=contact(g,.1,.1,2.4,1,.5),bx=carton(g,'실험 안전 용품');
   return{g,items:[{x:-2.55,y:.2,z:0,w:1.35,h:1.45,pit:.85,n:names[0],bx:[2.1,.6,2.4,.3]},{x:.1,y:.35,z:.1,w:1.2,h:1,pit:.5,n:names[1],bx:[2,1,1.4,.4]},{x:2.75,y:.15,z:.1,w:1.4,h:1.25,pit:.85,n:names[2],bx:[2.1,.5,1.9,.25]}],
    noItems:s=>!s.on,fit:s=>s.on?{x:.1,y:.1,z:.3,w:4.05,h:2.05,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.4),sm(q,.28,.68),sm(q,.56,.98)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=U[i]>.05);sg.visible=U[1]>.9;
     const put=(o,u,x,y,z,k)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(k*(.6+.4*ease(u)))};put(c,U[0],-2.55,0,0,1.12);put(gg,U[1],.1,.3,.35,1.02);gg.rotation.x=-.16;
     gs.forEach((o,i)=>{const e=i?1:-1;put(o,U[2],2.75+e*.52,.12,.35,1.12);o.rotation.set(-Math.PI/2,0,-e*.08)})}}};

  const lightFns=[];
  /* 준비물: LAB3의 ITEM[키](o)가 물체를 o에 그림(가로·깊이 2, 높이 1.6 안쪽) */
  /* 준비물: 상자 → 꺼내어 늘어놓기 */
  function toolsOf(e){const v=EXPS[e],g=G(),n=v.tools.length,cols=n<=6?3:Math.ceil(n/2),rows=Math.ceil(n/cols),cw=2.55,cd=3.25;
   const bx=carton(g,'준비물');
   const O=v.tools.map((t,i)=>{const r=Math.floor(i/cols),inR=r===rows-1?n-r*cols:cols,x=(i%cols-(inR-1)/2)*cw,z=(r-(rows-1)/2)*cd-.2,h=G(),o=G();(ITEM[t[0]]||(()=>{throw new Error('준비물 그림 없음 '+t[0])}))(o);h.add(o);h.position.set(x,0,z);g.add(h);const tg=tag(g,t[1],x,z+1.2,1.95,-.85);return{h,tg,x,z}});
   return{g,items:O.map((o,i)=>({x:o.x,y:.5,z:o.z+.1,w:1.3,h:1.35,pit:.55,n:v.tools[i][1],bx:[2.3,1.4,2.3,.6]})),noItems:s=>!s.on,
    fit:s=>s.on?{x:0,y:.35,z:.4,w:cols*cw/2+(n%cols?-.3:.15),h:rows*cd*.31+(rows>1?.55:.75),pit:.82}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.fx?p:1;bx.visible=!s.on;O.forEach((o,i)=>{const u=s.on?cl(q*1.5-i/n*.5):0;o.h.visible=o.tg.visible=u>.01;o.h.position.y=(1-ease(u))*2.4;o.h.scale.setScalar(.6+.4*ease(u))})}}}

  const K={lump,weave,T,R,sc,sun,G,M,std,phy,tint,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,beaker,dish,escale,stopwatch,thermo,arrow,magnifier,wood,at,mixc,cl,ease,sm,rnd,V2,FF,
   steel,steelM,dark,paperM,glass,glassIn,rim,edge,red:phy('#C8402C',{roughness:.38,clearcoat:.35}),foldCoat,goggles,glove,gearScene,carton,RM,onTone:f=>toneFns.push(f),onLight:f=>lightFns.push(f)};
  const DEF=L3.make(K),MK=DEF.MK,ITEM=DEF.ITEM||{};
  Object.keys(EXPS).forEach(e=>{const n=EXPS[e].no;if(EXPS[e].tools&&!MK['tools'+n])MK['tools'+n]=()=>toolsOf(e)});
  const S={};let now=null;
  function show(k){if(!S[k]){S[k]=Object.assign({items:[],pose(){},fit:()=>({x:0,y:1.2,z:0,w:4,h:2,pit:.3})},MK[k]());sc.add(S[k].g);S[k].items.forEach((it,i)=>{const b=it.bx,h=new T.Mesh(box(b[0],b[1],b[2]),new T.MeshBasicMaterial());h.position.set(it.x,b[3],it.z);h.visible=false;h.userData.i=i;S[k].g.add(h);it.hit=h})}
   for(const q in S)S[q].g.visible=q===k;now=S[k];return now}
  /* 위에서 내려다보는 장면은 상판이 화면을 꽉 채우게(벽 띠가 얇게 남지 않게) */
  const deskZ=()=>{const up=(ST.f||now.fit(ST)).pit>.5;desk.position.z=up?-7:17.9;wall.visible=!up};
  let ST={k:'_0',fx:'',t0:0,dur:1,n:-1};
  const items=()=>now.noItems&&now.noItems(ST)?[]:now.items;

  /* ── 카메라: 끌어서 둘러보기 · 물체를 누르면 가까이 ── */
  const C={yaw:0,pit:.17,x:0,y:1.12,z:0,d:14,yaw1:0,pit1:.17,foc:-1,p0:.17};
  function want(){const a=cam.aspect,t=Math.tan(cam.fov*Math.PI/360),f=C.foc>=0?now.items[C.foc]:ST.f||now.fit(ST);return{x:f.x,y:f.y,z:f.z,d:Math.max(f.h/t,f.w/(t*a))+(f.m||0)+(f.pit>.4&&C.foc<0?f.h*.35:0)}}
  const base=()=>{const f=C.foc>=0?now.items[C.foc]:ST.f||now.fit(ST);return f.pit==null?.17:f.pit};
  function place(k){const w=want();for(const q of ['x','y','z','d'])C[q]+=(w[q]-C[q])*k;C.yaw+=(C.yaw1-C.yaw)*k;C.pit+=(C.pit1-C.pit)*k;
   cam.position.set(C.x+Math.sin(C.yaw)*Math.cos(C.pit)*C.d,C.y+Math.sin(C.pit)*C.d,C.z+Math.cos(C.yaw)*Math.cos(C.pit)*C.d);cam.lookAt(C.x,C.y,C.z);
   return Math.abs(w.x-C.x)+Math.abs(w.y-C.y)+Math.abs(w.z-C.z)+Math.abs(w.d-C.d)+Math.abs(C.yaw1-C.yaw)*4+Math.abs(C.pit1-C.pit)*4>.004}
  function say(){const i=C.foc,n=i<0?'':now.name?now.name(ST,i):now.items[i].n,t=[ST.head,n].filter(Boolean).join(' · ');if(cap.textContent!==t)cap.textContent=t;cap.hidden=!t;wrap.querySelector('.lb-v3all').hidden=i<0&&Math.abs(C.yaw1)<.02&&Math.abs(C.pit1-base())<.02;wrap.querySelector('.lb-v3near').hidden=!items().filter(q=>!q.sel).length}
  function focus(i){C.foc=i;C.yaw1=0;C.pit1=base();say();kick()}
  let dn=null;
  cv.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,y:e.clientY,yw:C.yaw1,p:C.pit1,mv:0,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.mv=Math.max(dn.mv,Math.hypot(dx,dy));if(dn.mv<6)return;const L=C.foc>=0?1.0:.55;
   C.yaw1=Math.max(-L,Math.min(L,dn.yw-dx*.006));C.pit1=Math.max(.04,Math.min(base()+.55,dn.p+dy*.005));say();kick()});
  const up=e=>{if(!dn||e.pointerId!==dn.id)return;const d=dn;dn=null;if(e.type!=='pointerup'||d.mv>=6)return;
   const b=cv.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
   const h=items().map(o=>ray.intersectObject(o.hit)[0]).filter(Boolean).sort((p,q)=>p.distance-q.distance)[0];const i=h?h.object.userData.i:-1,sl=i>=0&&now.items[i].sel,q=sl&&$(typeof sl==='function'?sl(ST):sl,$('#lbScene'));if(q){q.dispatchEvent(new MouseEvent('click',{bubbles:true}));return}focus(i===C.foc?-1:i)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

  /* ── 그리기: 바뀔 때만(기포·김은 8초쯤 움직이다 멈춤). 느린 기기면 스스로 가볍게 ── */
  function pose(t){deskZ();const p=ST.fx?cl((t-ST.t0)/ST.dur):1;now.pose(ST,p,t);return(ST.fx&&p<1)||(!RM&&!!now.live&&now.live(ST)&&t-ST.t1<8000)}
  let raf=0,last=0,slow=0,lvl=0,vis=true,busy=false;
  function lighten(){lvl++;if(lvl===1){PR=Math.min(PR,1);size(1)}else if(lvl===2){lightFns.forEach(f=>f());R.shadowMap.type=T.PCFShadowMap;sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}else{PR=Math.min(PR,.7);size(1)}slow=0}
  function frame(t){raf=0;if(!wrap.isConnected||flat()||!vis||busy)return;const dt=t-last;last=t;
   if(dt>70&&dt<900){slow+=dt>200?3:1;if(slow>=9&&lvl<3)lighten()}else if(dt<40)slow=Math.max(0,slow-1);
   const a=pose(t),b=place(RM?1:Math.min(1,.16*Math.max(1,Math.min(4,dt/16.7))));R.render(sc,cam);labels();if(a||b)raf=requestAnimationFrame(frame)}
  function kick(){if(!raf&&wrap.isConnected&&!flat()){last=performance.now();raf=requestAnimationFrame(frame)}}
  let cw=0,ch=0;
  /* 제목·받침을 뺀 남은 자리: 장면을 여기에 꽉 맞춤(넓은 화면만) */
  function free(w,h){const st=wrap.closest('.lb-stage'),hd=st&&st.querySelector('.lb-head'),cd=st&&st.querySelector('.lb-card');if(!cd||!matchMedia('(min-width:821px)').matches)return[0,0,w,h];
    const t=wrap.getBoundingClientRect(),nt=st.querySelector('.lb-notes'),b=wrap.querySelector('.lb-v3bar'),z=t.height/h||1,y0=Math.max(hd.getBoundingClientRect().bottom,nt?nt.getBoundingClientRect().bottom:0),y1=cd.getBoundingClientRect().top;
    const a=(y0-t.top)/z+8,e=(y1-t.top)/z-20;wrap.style.setProperty('--ct',a+'px');return[0,a,w,Math.max(120,e-a)]}
  /* 받침 높이가 나중에 바뀌어도(글이 늘거나 창이 열릴 때) 남은 자리를 다시 잼 */
  let fk='',co=null,cel=null;const watchCard=()=>{const c=document.getElementById('lbCard');if(!window.ResizeObserver||c===cel)return;if(!co)co=new ResizeObserver(()=>{if(wrap.isConnected&&!busy)size()});if(cel)co.unobserve(cel);cel=c;if(c)co.observe(c)};
  function size(f){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;const F=free(w,h),k=[w,h].concat(F.map(Math.round)).join();if(!f&&k===fk&&cw)return;fk=k;const first=!cw;cw=w;ch=h;R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=F[2]/F[3];cam.setViewOffset(F[2],F[3],-F[0],-F[1],w,h);if((w<520)!==tall){tall=w<520;drawTags()}cam.updateProjectionMatrix();if(first||C.foc<0)place(1);kick()}
  if(window.ResizeObserver)new ResizeObserver(()=>size()).observe(wrap);else addEventListener('resize',()=>size());
  document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis)kick()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='no';const el=$('#lbScene');if(el)el.classList.remove('lb-3on');wrap.remove()});
  const fr=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(q=>setTimeout(q,2500))]):Promise.resolve();fr.then(()=>{drawTags();kick()});
  let step='';
  return{ready:fr,tone:l=>tone(l?'lit':'dim'),update(){const o=L3.live(),key=DB.cur+curStep().id,n=UI.fx?UI.fx.n:-1,k0=ST.k;show(o.k);busy=false;
    if(key!==step||o.k!==k0){step=key;C.foc=-1;C.yaw1=0;o.new=1}
    const tn=performance.now();o.t1=tn;if(o.fx&&n!==ST.n){o.t0=tn;o.dur=RM?1:(UI.fx.ms||1500)*.94;if(C.foc>=0&&!o.keep)C.foc=-1}else{o.t0=ST.t0;o.dur=ST.dur}
    const b0=o.new?null:C.pit1-base();o.n=n;ST=o;if(C.foc>=items().length)C.foc=-1;C.pit1=base()+(b0||0);if(C.foc<0&&!C.yaw1&&b0==null)C.pit1=base();pose(tn);say();size();watchCard();requestAnimationFrame(()=>{if(wrap.isConnected&&!busy)size()});if(o.new){C.yaw=0;C.pit=C.pit1;place(1)}kick()},
   /* 작은 그림 한 장 찍기 */
   shot(spec,ar){busy=true;const keep=[ST,Object.assign({},C),cam.aspect],h=400,w=Math.round(h*ar);show(spec.k);ST=Object.assign({fx:'',t0:0,t1:0,dur:1,n:-1,still:1},spec);C.foc=-1;C.yaw=C.yaw1=spec.yaw||0;C.pit=C.pit1=base();const t0=tn0;tone('lit');cam.clearViewOffset();deskZ();now.pose(ST,spec.p==null?1:spec.p,900);
    R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();place(1);cam.layers.enable(1);const tv=tags.map(e=>e.o.visible);if(spec.nt)tags.forEach(e=>e.o.visible=false);R.render(sc,cam);tags.forEach((e,i)=>e.o.visible=tv[i]);cam.layers.disable(1);const u=cv.toDataURL('image/jpeg',.88);if(t0)tone(t0);ST=keep[0];Object.assign(C,keep[1]);cam.aspect=keep[2];cw=0;if(MK[ST.k])show(ST.k);step='';return u},
   free(){busy=false;if(wrap.isConnected)size(1)},
   stop(){if(raf)cancelAnimationFrame(raf);raf=0},
   near(){focus(C.foc>=items().filter(q=>!q.sel).length-1?-1:C.foc+1)},home(){focus(-1)},
   test:{C,S,cam,R,lighten,lvl:()=>lvl,get ST(){return ST},sc}}
 }


 /* 작은 그림: 모습(spec)은 순수한 자료(JSON)여야 함 — 같은 모습이면 한 번만 찍음 */
 const shotOf=(s,ar,l,hide,meet,nt)=>{if(!s)return '';const q=Object.assign(nt?{nt:1}:{},s),a=s.ar||ar;return pic(JSON.stringify(q)+a,q,a,l,hide,meet)};
 return{sync,
  /* 실험 고르기 카드 */home:(no,l)=>shotOf(L3.home&&L3.home(no),3.4,l,0,0,1),
  /* 오늘의 실험 1~4 */intro:(no,k)=>shotOf(L3.intro&&L3.intro(no,k),1.55,'',1,0,1),
  /* 결과 한 장. cap = 그림 설명 글 */sheet:(no,cap)=>shotOf(L3.sheet&&L3.sheet(no,cap),2.4,cap,0,1),get w(){return W}}})(LAB3);
