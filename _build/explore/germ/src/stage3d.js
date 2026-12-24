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
 const cv=document.createElement('canvas');cv.className='gx-cv3';cv.setAttribute('aria-hidden','true');stage.insertBefore(cv,stage.firstChild);
 const lens=document.createElement('canvas');lens.className='gx-lens3';lens.width=lens.height=360;lens.setAttribute('aria-hidden','true');$('.gx-lens').appendChild(lens);
 const sw=document.createElement('button');sw.type='button';sw.className='gx-sw3';sw.addEventListener('click',()=>{ST.flat=!flat();save();ui()});stage.appendChild(sw);
 const on=()=>st==='ok'&&!flat()&&!!W3.has(SCENES[EX.sc].id);
 function ui(){const o=on();H.classList.toggle('gx-3on',o);sw.hidden=st!=='ok'||!W3.has(SCENES[EX.sc].id);sw.textContent=flat()?'입체로 보기':'평면 그림'}
 function make(){
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false});
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  let PR=Math.min(window.devicePixelRatio||1,1.75);
  const cam=new T.PerspectiveCamera(27,1.6,.3,60),lc=new T.PerspectiveCamera(9.5,1,.2,40);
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
  const kidT=(o,cb)=>{const k=JSON.stringify([o.face,o.mask,o.kneel,o.shirt,o.style,o.cap,o.hair,o.pants,o.stripe,o.pocket]);let c=cache[k];if(!c){c=cache[k]={t:null,q:[]};paper(kidSVG(o).replace(/<ellipse cx="2" cy="1"[^>]*\/>/,''),PW,PH,-PW/2,-PH+8,t=>{c.t=t;c.q.forEach(f=>f(t));c.q=[]})}if(c.t)cb(c.t);else c.q.push(cb);return k};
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
  /* 층층 종이공예 인형: 원래 아이 그림을 뒷머리·뒷팔 / 다리 / 옷 / 머리 / 앞머리 다섯 장으로 나눠 겹겹이 띄움(흰 테두리 없음) */
  const LZ=[-.12,-.06,0,.07,.14],LP=3.6;
  function leaf(svg,cb,face){const im=new Image();im.onload=()=>cb(tex(canvas(PW*LP,PH*LP,(x,W,H)=>{if(!face)for(let i=0;i<16;i++)x.drawImage(im,Math.cos(i*.393)*1.3*LP,Math.sin(i*.393)*1.3*LP,W,H);x.drawImage(im,0,0,W,H)})));
   im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+PW*LP+'" height="'+PH*LP+'" viewBox="'+(-PW/2)+' '+(8-PH)+' '+PW+' '+PH+'">'+svg+'</svg>')}
  function leaves(o){const f0=faceSVG('smile'),s=kidSVG(Object.assign({},o,{mask:0,face:'smile'})).replace(/<ellipse cx="2" cy="1"[^>]*\/>/,'').replace(/<path d="M33 -197[^>]*\/>/,'').replace(/<path d="M26.5 -130[^>]*\/>/,'');
   const g=s.indexOf('<g transform'),i0=s.indexOf('>',g)+1,b=s.indexOf('<path d="M-29 -78'),c=s.indexOf('<rect x="-6" y="-153"'),d=Math.max(s.indexOf('<path d="M-32 -180'),s.indexOf('<path d="M-31 -184')),e=s.indexOf(f0),dy=o.kneel?34:0,w=q=>'<g transform="translate(0,'+dy+')">'+q+'</g>';
   let bk=s.slice(i0,b),tie='';bk=bk.replace(/<circle cx="-2[78]" cy="-20[34][^>]*\/>/g,m=>{tie+=m;return ''});
   return [w(bk),s.slice(0,g),w(s.slice(b,c)),w(s.slice(c,d)),w(s.slice(d,e)+tie)]}
  const got=(key,svg,cb)=>{let c=cache[key];if(!c){c=cache[key]={t:null,q:[]};leaf(svg,t=>{c.t=t;c.q.forEach(f=>f(t));c.q=[]},key[0]==='f')}c.t?cb(c.t):c.q.push(cb)};
  function puppet(k){const g=new T.Group(),B=new T.Group(),foot=new T.Group(),o=k.o,ge=new T.PlaneGeometry(PW/100,PH/100),yo=(PH/2-8)/100;g.add(B);
   if(!o.sit){add(foot,rbox(.98,.07,.52,.03),kraft,0,.035,-.02);g.add(foot)}
   const L=LZ.map((z,i)=>{const G=new T.Group(),op={alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide},m=std('#fff',Object.assign({roughness:.92},op)),e=std('#B9ADA4',Object.assign({roughness:1},op));for(let n=0;n<5;n++){const q=add(G,ge,n?e:m,0,yo,-n*.011);q.castShadow=n===4;q.receiveShadow=!n}G.position.z=z;G.visible=false;B.add(G);return {G,set(t){if(!t){G.visible=false;return}const f=!m.map;m.map=e.map=t;if(f)m.needsUpdate=e.needsUpdate=true;G.visible=true}}});
   const fm=std('#fff',{transparent:true,roughness:.92}),fp=add(B,ge,fm,0,yo,.082,1);fp.visible=false;
   const am=std(o.shirt,{roughness:.9,side:T.DoubleSide}),hm=std(o.skin||'#F6D2B5',{roughness:.88}),arm=ribbon(),A=new T.Group(),m2=new T.Mesh(arm.g,am);m2.castShadow=m2.receiveShadow=true;m2.frustumCulled=false;A.add(m2);am.color.multiplyScalar(.93);
   const sh=add(A,cyl(.068,.068,.03,28),am),hd=add(A,cyl(.08,.08,.05,32),hm);[sh,hd].forEach(m=>m.rotation.x=Math.PI/2);
   const prop=new T.Group();A.add(prop);let kf='',kb='';const AZ=.19;
   return {k,g,A,update(z){const v=k.g.style.display!=='none';g.visible=A.visible=v;if(!v)return;
     const q=[o.hair,o.shirt,o.pants,o.skin,o.style,o.cap,o.stripe,o.pocket,o.tie,o.sit,o.kneel?1:0].join();if(q!==kb){kb=q;leaves(o).forEach((svg,i)=>got(q+'#'+i,svg,t=>{if(kb===q)L[i].set(svg.replace(/<\/?g[^>]*>/g,'')?t:null)}))}
     const fk=[o.face,o.mask?1:0,o.kneel?1:0].join();if(fk!==kf){kf=fk;got('f'+fk,'<g transform="translate(0,'+(o.kneel?34:0)+')">'+faceSVG(o.face||'smile',o.mask)+'</g>',t=>{if(kf===fk){const f=!fm.map;fm.map=t;if(f)fm.needsUpdate=true;fp.visible=true}})}
     g.position.set(wx(o.x),wy(o.y)+.07,z);B.scale.set(o.s*o.f,o.s,1);
     const d=(k.arm.getAttribute('d')||'').match(/-?[\d.]+/g);if(d){const p=d.map(Number),q=i=>[wx(p[i]),wy(p[i+1])+.07],S=q(0),C=q(2),E=q(4),s=o.s;
      arm.set(S,C,E,.068*s,z+AZ,.03);sh.position.set(S[0],S[1],z+AZ-.015);hd.position.set(E[0],E[1],z+AZ);sh.scale.set(s,1,s);hd.scale.set(s,1,s)}
     const ps=k.prop._s||'',ty=ps===BREAD?'bread':ps.indexOf('M-9 -12')>-1?'cup':'';if(prop._t!==ps){prop._t=ps;prop.clear();if(ty==='bread')bread(prop);if(ty==='cup')cup(prop,ps.indexOf('#9FD3EE')>-1)}
     if(ty){const t=(k.prop.getAttribute('transform')||'').match(/-?[\d.]+/g).map(Number);prop.position.set(wx(t[0]),wy(t[1])+.07,z+.3);prop.rotation.z=-t[2]*Math.PI/180;prop.scale.setScalar(t[3])}}}}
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
  function germs(P,zOf,t){for(let i=0;i<MAXP;i++){const p=P[i];if(!p||p.x===undefined||p.o<.02){m4.makeScale(0,0,0);gm.setMatrixAt(i,m4);dm.setMatrixAt(i,m4);continue}
    if(p._r===undefined){const c=p.el.firstChild,u=p.el.querySelector('use');p._r=c.tagName==='circle'?+c.getAttribute('r'):0;p._s=+(/[\d.]+/.exec(u.getAttribute('transform'))||[.8])[0];p._z=Math.sin(i*12.9)*.5}
    const fl=Math.max(0,p.y-434),y=Math.max(.05,wy(p.y)+.07),z=zOf(p)+p._z*.16+fl/60,s=p.o*(p._r?Math.max(.03,p._r/100*.78):.062*p._s/.8),ph=p.el._ph||0;
    eu.set(t*.5+ph,t*.7+ph*2,ph);qq.setFromEuler(eu);v1.set(wx(p.x),y,z);v2.setScalar(s*(1+.05*Math.sin(t*4+ph)));m4.compose(v1,qq,v2);gm.setMatrixAt(i,m4);gm.setColorAt(i,CL[p.el._c]||CL.germ);
    if(p._r){v2.setScalar(p._r/100*1.25*Math.min(1,p.o*1.4));m4.compose(v1,qq,v2);dm.setColorAt(i,p.el._c==='block'?DB:DC)}else m4.makeScale(0,0,0);dm.setMatrixAt(i,m4)}
   gm.instanceMatrix.needsUpdate=dm.instanceMatrix.needsUpdate=true;gm.instanceColor.needsUpdate=dm.instanceColor.needsUpdate=true}

  /* ── 종이 팻말(말풍선·방패·반짝): 원래 그림 요소를 읽어 세움 ── */
  function sign(el,svg,w,h,ox,oy,z,nb){const c=card(w/100,h/100,3),h0=(oy+h/2),x0=(ox+w/2);c.children.forEach(m=>m.castShadow=false);let ok=false;paper(svg,w,h,ox,oy,t=>{c.set(t);ok=true},nb);
   return {g:c,update(t){const o=+el.getAttribute('opacity')||0,m=(el.getAttribute('transform')||'translate(0,0)').match(/-?[\d.]+/g).map(Number),s=m[2]||1;c.visible=ok&&o>.04;c.scale.setScalar(Math.max(.01,s*(.6+.4*o)));c.position.set(wx(m[0]+x0*s),wy(m[1]+h0*s)+.07,z);c.rotation.z=Math.sin(t*2.2)*.03}}}

  const K={T,add,box,rbox,cyl,sph,std,phy,tex,canvas,card,paper,white,kraft,glassM,sign,puppet,wx,wy};
  /*ROOMS*/
  let cur=null;
  function load(){const S=SCENES[EX.sc],f=ROOMS[S.id];if(cur){cur.sc.traverse(o=>{if(o.geometry&&o!==gm&&o!==dm)o.geometry.dispose()})}
   const sc=new T.Scene();sc.environment=env;const sun=new T.DirectionalLight("#FFF1DA",2.7);sun.position.set(-4.5,8,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=7;sun.shadow.bias=-.0005;sun.shadow.normalBias=.025;Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-4,near:1,far:24});sc.add(sun);
   sc.add(gm,dm);cur=f(sc,S,sun);sc.traverse(o=>{const m=o.material;if(m&&m.isMeshStandardMaterial&&!m._e){m._e=1;m.envMapIntensity=(m.isMeshPhysicalMaterial?1:.52)*(cur.env||1)}});cur.S=S;cur.sc=sc;size(1)}
  let fk='';
  function size(f){const r=stage.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return;const d=$('.gx-obs').getBoundingClientRect(),pl=$('.gx-player').getBoundingClientRect(),wide=innerWidth>820,bot=wide?Math.max(0,r.bottom-Math.min(d.top,pl.top)):0,top=wide?64:0,k=[w,h,bot].join();if(k===fk&&!f)return;fk=k;
   R.setPixelRatio(PR);R.setSize(w,h,false);const fh=Math.max(120,h-bot-top);cam.aspect=w/fh;const c=cur.cam,need=c.w/(w/fh);cam.fov=2*Math.atan(Math.max(c.h,need)/2/c.d)*180/Math.PI;cam.setViewOffset(w,fh,0,-top,w,h);cam.updateProjectionMatrix()}
  let last=0,slow=0,lv=0;const lp=new T.Vector3(),sway={x:0,y:0};
  stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();sway.x=(e.clientX-r.left)/r.width-.5;sway.y=(e.clientY-r.top)/r.height-.5});
  const cp=new T.Vector3();
  function frame(t){if(!cur||cur.S!==SCENES[EX.sc]||cur.b!==SCENES[EX.sc].P)load();cur.b=cur.S.P;size();
   const dt=t-last;last=t;if(dt>.07&&dt<1.5){slow+=dt>.2?3:1;if(slow>9&&lv<3){lv++;slow=0;if(lv===1)PR=Math.min(PR,1);else if(lv===2){R.shadowMap.type=T.PCFShadowMap}else PR=.7;size(1)}}else if(dt<.04)slow=Math.max(0,slow-1);
   cur.update(t);
   const c=cur.cam;cp.set(c.x+(RM?0:sway.x*.9),c.y+(RM?0:-sway.y*.35),c.d);if(!cam._i){cam.position.copy(cp);cam._i=1}else cam.position.lerp(cp,.06);cam.lookAt(c.tx||0,c.ty,c.tz||0);
   if(EX.follow!==null){const x=wx(EX.lens[0]),y=wy(EX.lens[1])+.07;lp.set(x,y,cur.lz||.12);lc.position.set(x+(cam.position.x-x)*.35,y+.35,5.2);lc.lookAt(lp);lc.updateProjectionMatrix();
    const n=lens.width;R.setPixelRatio(1);const sv=new T.Vector4();R.getViewport(sv);R.setScissorTest(true);const m=Math.min(n,cv.width,cv.height);R.setViewport(0,0,m,m);R.setScissor(0,0,m,m);R.render(cur.sc,lc);lens.getContext('2d').drawImage(cv,0,cv.height-m,m,m,0,0,n,n);R.setScissorTest(false)}
   R.setPixelRatio(PR);R.setViewport(0,0,cv.width/PR,cv.height/PR);R.render(cur.sc,cam)}
  return {frame,has:id=>!!ROOMS[id],germs}}
 return {load(){if(st==='idle'){st='load';lib(0)}ui()},draw(t){if(on())W3.frame(t)},ui,on}})();
{const d0=draw;draw=function(T){d0(T);G3.draw(T)};const l0=loadScene;loadScene=function(i,n){l0(i,n);G3.ui()}}
G3.load();
