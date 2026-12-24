/* ═════════ 입체 종이 인형 무대(three.js r159) ═════════
   장면 차례·움직임·글은 SCENES 그대로. 여기서는 SCENES가 계산해 둔 자리(아이·손·병원체)를 읽어 입체로 보여 주기만 함.
   그림 100칸 = 1, 바닥은 그림 y 442. 아이는 원래 그림을 두꺼운 종이로 오려 세운 인형(사람 입체 모형은 만들지 않음).
   three.js를 못 받거나 WebGL이 없거나 '평면 그림'이면 원래 그림이 보임. 방(배경)은 ROOMS[장면 id]. */
const G3=(function(){
 const LIBS=['../../../common/lib/three.min.js','https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
 const stage=$('.gx-stage'),H=document.documentElement;let T=null,W3=null,st='idle';
 const wx=x=>(x-400)/100,wy=y=>(442-y)/100,flat=()=>!!ST.flat;
 function lib(i){if(window.THREE){boot();return}if(i>=LIBS.length){st='no';ui();return}
  const s=document.createElement('script');s.src=LIBS[i];s.onload=()=>window.THREE?boot():lib(i+1);s.onerror=()=>{s.remove();lib(i+1)};document.head.appendChild(s)}
 function boot(){T=window.THREE;try{W3=make();st='ok'}catch(e){if(window.console)console.warn(e);st='no'}ui()}
 const cv=document.createElement('canvas');cv.className='gx-cv3';cv.setAttribute('aria-hidden','true');
 const lens=document.createElement('canvas');lens.className='gx-lens3';lens.width=lens.height=360;lens.setAttribute('aria-hidden','true');$('.gx-lens').appendChild(lens);
 const sw=document.createElement('button');sw.type='button';sw.className='gx-sw3';sw.addEventListener('click',()=>{ST.flat=!flat();save();ui()});
 /* 화면 셋(살펴보기·실험실·숨은 위험 찾기)이 캔버스 하나를 옮겨 가며 씀 */
 const lab=document.createElement('div');lab.className='gx-lab3';{const c=$('#gxCanvas');c.parentNode.insertBefore(lab,c);lab.appendChild(c)}
 const HOST={1:stage,2:lab,3:$('.gx-hunt')},tab=()=>EX.vis?1:SIM.vis?2:3;
 const on=()=>st==='ok'&&!flat();
 function ui(){const h=HOST[tab()];if(cv.parentNode!==h)h.insertBefore(cv,h.firstChild);if(sw.parentNode!==h)h.appendChild(sw);H.classList.toggle('gx-3on',on());sw.hidden=st!=='ok';sw.textContent=flat()?'입체로 보기':'평면 그림'}
 function make(){
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  let PR=Math.min(window.devicePixelRatio||1,1.75);
  const cam=new T.PerspectiveCamera(27,1.6,.3,60),hc=new T.PerspectiveCamera(27,1.6,.3,60),lc=new T.PerspectiveCamera(9.5,1,.2,40);
  const canvas=(w,h,d)=>{const c=document.createElement('canvas');c.width=w;c.height=h;d(c.getContext('2d'),w,h);return c};
  const tex=(c,o)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return Object.assign(t,o||{})};
  const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.75},o||{})),phy=(c,o)=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.3},o||{}));
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n)=>new T.CylinderGeometry(a,b,h,n||32),sph=(r,n)=>new T.SphereGeometry(r,n||24,Math.round((n||24)*.7));
  const add=(p,g,m,x,y,z,ns)=>{const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=!ns;o.receiveShadow=true;p.add(o);return o};
  /* 모서리가 둥근 판(종이·나무 조각) */
  const rbox=(w,h,d,r)=>{const s=new T.Shape(),a=w/2,b=h/2;r=Math.min(r||.04,a,b);s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
   const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:6});g.translate(0,0,-d/2);return g};
  const env=(()=>{const room=new T.Scene();const put=(w,h,d,x,y,z,c,k)=>{const m=new T.Mesh(box(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);room.add(m)};
   put(20,12,20,0,3,0,'#D8D3CB',.8);put(20,.2,20,0,-2.6,0,'#C79E70',.6);put(.1,5,6,-9.6,4,3,'#FFF8EC',7);put(6,.1,2,0,8.6,3,'#fff',9);put(.1,4,2,9.6,3,2,'#fff',3);
   const P=new T.PMREMGenerator(R),t=P.fromScene(room,.03).texture;P.dispose();return t})();

  /* ── 종이 인형: 원래 그림을 흰 테두리까지 오려 여러 겹 겹침 ── */
  const PW=150,PH=250,PX=2.6,cache={};
  function paper(svg,w,h,ox,oy,cb,nb){const im=new Image();im.onload=()=>{const c=canvas(w*PX,h*PX,(x,W,Hh)=>{
     const s=canvas(W,Hh,y=>{y.drawImage(im,0,0,W,Hh);y.globalCompositeOperation='source-in';y.fillStyle='#FFFDF6';y.fillRect(0,0,W,Hh)});
     if(!nb)for(let i=0;i<20;i++){const a=i/20*6.283;x.drawImage(s,Math.cos(a)*4.6*PX,Math.sin(a)*4.6*PX)}x.drawImage(im,0,0,W,Hh)});const t=tex(c);cb(t)};
   svg=svg.replace(/font-family="Jua, sans-serif"/g,'font-weight="800" font-family="Pretendard,Malgun Gothic,Apple SD Gothic Neo,Noto Sans CJK KR,sans-serif"');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*PX+'" height="'+h*PX+'" viewBox="'+ox+' '+oy+' '+w+' '+h+'">'+svg+'</svg>')}
  const kidT=(o,cb,ex)=>{const k=JSON.stringify([o.face,o.mask,o.kneel,o.shirt,o.style,o.cap,o.hair,o.pants,o.stripe,o.pocket,o.skin,o.sit,ex?1:0]);let c=cache[k];if(!c){c=cache[k]={t:null,q:[]};paper(kidSVG(o).replace(/<ellipse cx="2" cy="1"[^>]*\/>/,'')+(ex||''),PW,PH,-PW/2,-PH+8,t=>{c.t=t;c.q.forEach(f=>f(t));c.q=[]})}if(c.t)cb(c.t);else c.q.push(cb);return k};
  /* 두꺼운 종이 한 장: 앞(그림) + 뒤로 다섯 겹(옅은 골판지 색) */
  function card(w,h,n){const g=new T.Group(),ge=new T.PlaneGeometry(w,h),fm=std('#fff',{alphaTest:.5,roughness:.9,side:T.DoubleSide}),bm=std('#E3CFAE',{alphaTest:.5,roughness:1,side:T.DoubleSide});
   const f=add(g,ge,fm,0,0,0);n=n||6;for(let i=1;i<=n;i++){const b=add(g,ge,bm,0,0,-i*.013,i<n);b.receiveShadow=false}
   g.set=t=>{if(fm.map===t)return;const first=!fm.map;fm.map=t;bm.alphaMap=null;bm.map=t;if(first){fm.needsUpdate=bm.needsUpdate=true}};
   /* 뒷겹은 그림 모양만 쓰고 색은 종이 색 */
   bm.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#ifdef USE_MAP\n vec4 mc=texture2D(map,vMapUv);diffuseColor.a*=mc.a;\n#endif')};
   g.visible=true;return g}
  const kraft=std('#D9BE93',{roughness:.95}),white=std('#FFFDF6',{roughness:.9});
  /* 팔: 어깨-팔꿈치-손을 잇는 종이 띠(핀으로 이은 듯) */
  function ribbon(){const N=14,g=new T.BufferGeometry(),pos=new Float32Array((N+1)*4*3),idx=[];
   for(let i=0;i<N;i++){const a=i*4;[[0,1],[1,3],[3,2],[2,0]].forEach(e=>{idx.push(a+e[0],a+e[1],a+4+e[0],a+e[1],a+4+e[1],a+4+e[0])})}
   g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(idx);
   return {g,set(S,C,E,w,z,d){for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*S[0]+2*u*t*C[0]+t*t*E[0],y=u*u*S[1]+2*u*t*C[1]+t*t*E[1];let dx=2*u*(C[0]-S[0])+2*t*(E[0]-C[0]),dy=2*u*(C[1]-S[1])+2*t*(E[1]-C[1]);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
      const nx=-dy*w,ny=dx*w,o=i*12;pos.set([x+nx,y+ny,z,x-nx,y-ny,z,x+nx,y+ny,z-d,x-nx,y-ny,z-d],o)}g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}}}
  function puppet(k){const g=new T.Group(),bodyC=card(PW/100,PH/100),foot=new T.Group(),o=k.o;g.add(bodyC);
   bodyC.position.y=(PH/2-8)/100;                                   /* 그림 원점(발바닥)이 바닥 */
   if(!o.sit)add(foot,rbox(.98,.07,.46,.03),kraft,0,.035,-.03);g.add(foot);
   const am=std(o.shirt,{roughness:.9,side:T.DoubleSide}),hm=std(o.skin||'#F6D2B5',{roughness:.85}),arm=ribbon(),arE=ribbon(),A=new T.Group();
   const m1=new T.Mesh(arE.g,white),m2=new T.Mesh(arm.g,am);[m1,m2].forEach(m=>{m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;A.add(m)});
   const he=add(A,cyl(.105,.105,.035,28),white),hd=add(A,cyl(.083,.083,.05,28),hm),pin=add(A,cyl(.028,.028,.05,16),std('#D8A93E',{metalness:.8,roughness:.35}));[he,hd,pin].forEach(m=>m.rotation.x=Math.PI/2);
   const prop=new T.Group();A.add(prop);let kk='';am.color.multiplyScalar(.93);
   return {k,g,A,update(z,warp){const v=k.g.style.display!=='none';g.visible=A.visible=v;if(!v)return;
     const key=[o.face,o.mask,o.kneel].join();if(key!==kk){kk=key;kidT(o,t=>{if(kk===key)bodyC.set(t)})}
     g.position.set(wx(o.x),wy(o.y)+.07,z);bodyC.scale.set(o.s*o.f,o.s,1);bodyC.position.y=(PH/2-8)/100*o.s;
     let dy=0;const d=(k.arm.getAttribute('d')||'').match(/-?[\d.]+/g);if(d){const p=d.map(Number),q=i=>[wx(p[i]),wy(p[i+1])+.07],S=q(0),C=q(2),E=q(4),s=o.s;dy=warp?warp(E):0;E[1]-=dy;
      arE.set(S,C,E,.1*s,z+.075,.012);arm.set(S,C,E,.074*s,z+.1,.02);he.position.set(E[0],E[1],z+.075);hd.position.set(E[0],E[1],z+.1);he.scale.setScalar(s);hd.scale.setScalar(s);he.scale.y=hd.scale.y=1;pin.position.set(S[0],S[1],z+.105)}
     const ps=k.prop._s||'',ty=!ps?'':ps.indexOf(BREAD)===0?'bread':ps.indexOf('M-9 -12')>-1?'cup':/^(<g>)?<circle cx[^>]*(#CDEBFA|#8CC6EA)/.test(ps)?'balls':'paper';
     if(prop._t!==ps){prop._t=ps;prop.clear();if(ty==='bread'){bread(prop);if(ps!==BREAD)dirt(prop)}if(ty==='cup')cup(prop,ps.indexOf('#9FD3EE')>-1);if(ty==='balls')balls(prop,ps);if(ty==='paper'){const c=card(.8,.8,3);paper(ps,80,80,-40,-40,t=>c.set(t));prop.add(c)}}
     if(ty){const t=(k.prop.getAttribute('transform')||'').match(/-?[\d.]+/g).map(Number);prop.position.set(wx(t[0]),wy(t[1])+.07-dy,z+.2);prop.rotation.z=-t[2]*Math.PI/180;prop.scale.setScalar(t[3])}}}}
  function dirt(p){[[-.13,-.06],[-.075,-.095],[-.11,-.115],[-.07,-.05]].forEach(a=>add(p,sph(.017,10),std('#8A6238'),a[0],a[1],.05,1))}
  function balls(p,s){const m=phy(s.indexOf('#CDEBFA')>-1?'#BFE6FA':'#FFFFFF',{transparent:true,opacity:.72,roughness:.06,clearcoat:1});for(const c of s.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g))add(p,sph(c[3]/100*1.15,16),m,c[1]/100,-c[2]/100,((c[1]*7.3)%5)*.01,1)}
  function bread(p){const m=add(p,sph(.115,28),std('#E0A052',{roughness:.6}));m.scale.set(1,.72,.8);for(let i=-1;i<2;i++){const s=add(p,cyl(.012,.012,.09,8),std('#B9783A'),i*.05,.062,.05,1);s.rotation.set(.9,0,.5)}}
  const glassM=()=>phy('#EAF6FC',{transparent:true,opacity:.34,roughness:.06,side:T.DoubleSide,depthWrite:false});
  function cup(p,w){add(p,new T.CylinderGeometry(.095,.074,.22,32,1,true),glassM(),0,0,0,1);add(p,cyl(.074,.074,.012),glassM(),0,-.105,0,1);if(w)add(p,cyl(.086,.073,.14),phy('#7CC4EA',{transparent:true,opacity:.75,roughness:.08}),0,-.03,0,1)}

  /* ── 병원체·침방울(여러 개를 한 번에) ── */
  const germG=(()=>{const L=[];const push=(g,m)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);L.push(g)};push(new T.IcosahedronGeometry(.62,3),new T.Matrix4());
    const n=20;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996,v=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v);
     push(new T.CylinderGeometry(.045,.07,.34,6),new T.Matrix4().compose(v.clone().multiplyScalar(.74),q,new T.Vector3(1,1,1)));push(new T.SphereGeometry(.12,8,6),new T.Matrix4().compose(v.clone().multiplyScalar(.94),q,new T.Vector3(1,.7,1)))}
    const tot=L.reduce((s,g)=>s+g.attributes.position.count,0),P=new Float32Array(tot*3),N=new Float32Array(tot*3);let o=0;L.forEach(g=>{P.set(g.attributes.position.array,o);N.set(g.attributes.normal.array,o);o+=g.attributes.position.array.length});
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));return g})();
  const MAXP=64,gm=new T.InstancedMesh(germG,phy('#fff',{roughness:.32,clearcoat:.6,emissive:'#3A1050',emissiveIntensity:.35}),MAXP);gm.frustumCulled=false;gm.castShadow=true;
  const dm=new T.InstancedMesh(sph(1,20),phy('#BFE6FA',{transparent:true,opacity:.3,roughness:.05,clearcoat:1,depthWrite:false}),MAXP);dm.frustumCulled=false;dm.renderOrder=3;
  for(const m of [gm,dm])for(let i=0;i<MAXP;i++)m.setColorAt(i,new T.Color('#fff'));
  const CL={germ:new T.Color('#9A2BD0'),block:new T.Color('#8D97A8'),wash:new T.Color('#2479CC'),weak:new T.Color('#C6B6DD')},DC=new T.Color('#C6E9FB'),DB=new T.Color('#D5DAE2');
  const m4=new T.Matrix4(),qq=new T.Quaternion(),eu=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3();
  function germs(P,zOf,t,at){for(let i=0;i<MAXP;i++){const p=P[i];if(!p||p.x===undefined||p.o<.02){m4.makeScale(0,0,0);gm.setMatrixAt(i,m4);dm.setMatrixAt(i,m4);continue}
    if(p._r===undefined){const c=p.el.firstChild,u=p.el.querySelector('use');p._r=c.tagName==='circle'?+c.getAttribute('r'):0;p._s=+(/[\d.]+/.exec(u.getAttribute('transform'))||[.8])[0];p._z=Math.sin(i*12.9)*.5}
    const fl=Math.max(0,p.y-434),y=Math.max(.05,wy(p.y)+.07),z=zOf(p)+p._z*.16+fl/60,s=p.o*(p._r?Math.max(.03,p._r/100*.78):.062*p._s/.8),ph=p.el._ph||0;
    eu.set(t*.5+ph,t*.7+ph*2,ph);qq.setFromEuler(eu);v1.set(wx(p.x),y,z);{const a=at&&at(p,i);if(a)v1.set(a[0],a[1],a[2])}v2.setScalar(s*(1+.05*Math.sin(t*4+ph)));m4.compose(v1,qq,v2);gm.setMatrixAt(i,m4);gm.setColorAt(i,CL[p.el._c]||CL.germ);
    if(p._r){v2.setScalar(p._r/100*1.25*Math.min(1,p.o*1.4));m4.compose(v1,qq,v2);dm.setColorAt(i,p.el._c==='block'?DB:DC)}else m4.makeScale(0,0,0);dm.setMatrixAt(i,m4)}
   gm.instanceMatrix.needsUpdate=dm.instanceMatrix.needsUpdate=true;gm.instanceColor.needsUpdate=dm.instanceColor.needsUpdate=true}

  let gn=0;const one=(x,y,z,s,c,t)=>{if(gn>=MAXP)return;eu.set(t*.5+gn,t*.7+gn*2,gn);qq.setFromEuler(eu);v1.set(x,y,z);v2.setScalar(s);m4.compose(v1,qq,v2);gm.setMatrixAt(gn,m4);gm.setColorAt(gn,c);gn++};
  const onesEnd=()=>{m4.makeScale(0,0,0);for(let i=gn;i<MAXP;i++)gm.setMatrixAt(i,m4);for(let i=0;i<MAXP;i++)dm.setMatrixAt(i,m4);gn=0;gm.instanceMatrix.needsUpdate=dm.instanceMatrix.needsUpdate=gm.instanceColor.needsUpdate=true};
  /* ── 종이 팻말(말풍선·방패·반짝): 원래 그림 요소를 읽어 세움 ── */
  function sign(el,svg,w,h,ox,oy,z,nb){const c=card(w/100,h/100,3),h0=(oy+h/2),x0=(ox+w/2);c.children.forEach(m=>m.castShadow=false);let ok=false;paper(svg,w,h,ox,oy,t=>{c.set(t);ok=true},nb);
   return {g:c,update(t){const o=+el.getAttribute('opacity')||0,m=(el.getAttribute('transform')||'translate(0,0)').match(/-?[\d.]+/g).map(Number),s=m[2]||1;c.visible=ok&&o>.04;c.scale.setScalar(Math.max(.01,s*(.6+.4*o)));c.position.set(wx(m[0]+x0*s),wy(m[1]+h0*s)+.07,z);c.rotation.z=Math.sin(t*2.2)*.03}}}

    /*ROOMS*/
  let cur=null;const key=()=>{const n=tab();return n===1?SCENES[EX.sc].P:n===2?LABK:HU.kids},LABK={};
  function load(){const n=tab(),k=key();if(cur)cur.sc.traverse(o=>{if(o===gm||o===dm)return;if(o.geometry)o.geometry.dispose();const m=o.material;if(m){if(m.map)m.map.dispose();m.dispose()}});
   const sc=new T.Scene();sc.environment=env;const sun=new T.DirectionalLight('#FFF1DA',2.7);sun.position.set(-4.5,8,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0005;sun.shadow.normalBias=.025;Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-4,near:1,far:24});sc.add(sun);
   if(n!==3)sc.add(gm,dm);cur=n===1?ROOMS[SCENES[EX.sc].id](sc,SCENES[EX.sc],sun):n===2?LAB(sc,sun):HUNT(sc,PLACES[HU.pl],sun);sc.traverse(o=>{const m=o.material;if(m&&m.isMeshStandardMaterial&&!m._e){m._e=1;m.envMapIntensity=(m.isMeshPhysicalMaterial?1:.52)*(cur.env||1)}});cur.k=k;cur.sc=sc;cam._i=0;size(1)}
  let fk='';
  function size(f){const n=tab(),h0=HOST[n],wide=innerWidth>820,hr=h0.getBoundingClientRect();let r=hr;
   if(!wide){r=$(n===1?'#gxStage':n===2?'#gxCanvas':'#gxHunt').getBoundingClientRect()}
   const w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return;
   const low=e=>Math.max(0,r.bottom-$(e).getBoundingClientRect().top),bot=!wide?0:n===1?Math.max(low('.gx-obs'),low('.gx-player')):n===2?low('.gx-labpanel'):0,top=wide&&n<3?(n===1?64:16):0;
   let m=null;if(n===3){m=$('#gxHunt').getScreenCTM();if(!m)return}
   const k=[n,w,h,bot,r.left-hr.left,r.top-hr.top,m?[m.a,m.e-r.left,m.f-r.top]:''].join();if(k===fk&&!f)return;fk=k;
   cv.style.cssText=wide?'':'left:'+(r.left-hr.left-h0.clientLeft)+'px;top:'+(r.top-hr.top-h0.clientTop)+'px;width:'+w+'px;height:'+h+'px;right:auto;bottom:auto';
   R.setPixelRatio(PR);R.setSize(w,h,false);
   if(m){cur.fr=[(-(m.e-r.left)/m.a-400)/100,((w-(m.e-r.left))/m.a-400)/100,(442+(m.f-r.top)/m.a)/100,(442-(h-(m.f-r.top))/m.a)/100];return}
   const fh=Math.max(120,h-bot-top);cam.aspect=w/fh;const c=cur.cam,need=c.w/(w/fh);cam.fov=2*Math.atan(Math.max(c.h,need)/2/(c.dist||c.d))*180/Math.PI;cam.setViewOffset(w,fh,0,-top,w,h);cam.updateProjectionMatrix()}
  let last=0,slow=0,lv=0;const lp=new T.Vector3(),sway={x:0,y:0,X:0,Y:0};
  [1,2,3].forEach(n=>HOST[n].addEventListener('pointermove',e=>{const r=HOST[n].getBoundingClientRect();sway.x=(e.clientX-r.left)/r.width-.5;sway.y=(e.clientY-r.top)/r.height-.5}));
  const cp=new T.Vector3();
  function frame(t){const n=tab();if(!cur||cur.k!==key())load();size();
   const dt=t-last;last=t;if(dt>.07&&dt<1.5){slow+=dt>.2?3:1;if(slow>9&&lv<3){lv++;slow=0;if(lv===1)PR=Math.min(PR,1);else if(lv===2){R.shadowMap.type=T.PCFShadowMap}else PR=.7;size(1)}}else if(dt<.04)slow=Math.max(0,slow-1);
   cur.update(t);const sx=RM?0:sway.x,sy=RM?0:sway.y;
   if(n===3){ /* 가까운 면(z=0)이 원래 그림 자리와 언제나 똑같이 겹치는 비스듬한 눈 — 누르는 자리가 그대로 맞음 */
    if(!cur.fr)return;sway.X+=(sx-sway.X)*.06;const ex=sway.X*.8,ey=HY,N=.3,q=N/HD,f=cur.fr;hc.position.set(ex,ey,HD);hc.rotation.set(0,0,0);hc.projectionMatrix.makePerspective((f[0]-ex)*q,(f[1]-ex)*q,(f[2]-ey)*q,(f[3]-ey)*q,N,60,hc.coordinateSystem);hc.projectionMatrixInverse.copy(hc.projectionMatrix).invert();R.setPixelRatio(PR);R.render(cur.sc,hc);return}
   const c=cur.cam;cp.set((c.x||0)+sx*.9,c.y-sy*.35,c.d);if(!cam._i){cam.position.copy(cp);cam._i=1}else cam.position.lerp(cp,.06);cam.lookAt(c.tx||0,c.ty,c.tz||0);
   if(n===1&&EX.follow!==null){const a=cur.at&&cur.at(EX.lens[0],EX.lens[1]),x=a?a[0]:wx(EX.lens[0]),y=a?a[1]:wy(EX.lens[1])+.07,z=a?a[2]:cur.lz||.12,g=a&&!a[3];lp.set(x,y,z);lc.position.set(x+(cam.position.x-x)*.35*(g?.3:1),y+(g?2.6:.35),(g?z:0)+5.2);lc.lookAt(lp);lc.updateProjectionMatrix();
    const q=lens.width;R.setPixelRatio(1);R.setScissorTest(true);const m=Math.min(q,cv.width,cv.height);R.setViewport(0,0,m,m);R.setScissor(0,0,m,m);R.render(cur.sc,lc);lens.getContext('2d').drawImage(cv,0,cv.height-m,m,m,0,0,q,q);R.setScissorTest(false)}
   R.setPixelRatio(PR);R.setViewport(0,0,cv.width/PR,cv.height/PR);R.render(cur.sc,cam)}
  return {frame}}
 return {load(){if(st==='idle'){st='load';lib(0)}ui()},draw(t){if(on())W3.frame(t)},ui,on}})();
{const d0=draw;draw=function(T){d0(T);G3.draw(T)};const sd=simDraw;simDraw=function(T){if(G3.on())G3.draw(T);else sd(T)};const st0=showTab;showTab=function(n){st0(n);G3.ui()}}
(function hl(n){if(!EX.vis&&!SIM.vis&&!document.hidden&&!$('#gxMis1').hidden)G3.draw(n/1000);requestAnimationFrame(hl)})(0);
G3.load();
