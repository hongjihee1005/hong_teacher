/* 만들기 공방 입체 작업대(three.js r159). 못 받거나 WebGL이 없거나 '평면 그림'을 고르면 flat.js의 평면 그림 */
const G3=(function(){
 const LIBS=['../../../common/lib/three.min.js','https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
 let T=null,state='idle',W=null,cb={};
 function need(){if(state!=='idle')return;state='load';if(window.WebGLRenderingContext)lib(0);else{state='no';cb.state()}}
 function lib(i){if(window.THREE){T=window.THREE;boot();return}if(i>=LIBS.length){state='no';cb.state();return}const s=document.createElement('script');s.src=LIBS[i];s.onload=()=>{T=window.THREE;if(T)boot();else lib(i+1)};s.onerror=()=>{s.remove();lib(i+1)};document.head.appendChild(s)}
 function boot(){try{W=make();state='ok'}catch(e){if(window.console)console.warn(e);state='no'}cb.state()}
 const RS={ju:1.5,sa:1.24,ur:1.04,ne:.9,ea:.58,ve:.51,ma:.45,me:.38};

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

  /* ── 겉 재질: 바탕색 위에 칠한 겹 셋을 얹고, 펜이 지나간 만큼만 드러냄 ── */
  const bumpT=(()=>{const t=new T.CanvasTexture(SKIN.bump());t.wrapS=T.RepeatWrapping;return t})(),blank=tex(canvas(2,2,()=>{}));
  const LT={};const lt=(k,c)=>LT[k]||(LT[k]=tex(c(),{wrapS:T.RepeatWrapping,premultiplyAlpha:false}));
  /* REV: [줄 수, 밀기(반 줄)] — 펜이 위에서 아래로 줄마다 한 바퀴 */
  const REV={me:[[1,0]],ve:[[1,0]],ma:[[1,0]],ea:[[1,0],[2,0],[4,0]],ju:[[6,0],[6,.5]],sa:[[5,0]],ur:[[5,0],[4,0]],ne:[[5,0],[1,0]]};
  function skin(id,kind){const loon=kind==='loon',clay=kind==='clay',c=COL[id],u={L0:{value:blank},L1:{value:blank},L2:{value:blank},LM:{value:blank},pr:{value:new T.Vector3(0,0,0)},mo:{value:0},rv:{value:[new T.Vector2(1,0),new T.Vector2(1,0),new T.Vector2(1,0)]},ba:{value:loon?.4:1}};
   REV[id].forEach((r,i)=>u.rv.value[i].set(r[0],r[1]));for(let i=0;i<SKIN.n(id);i++)u['L'+i].value=lt(id+i,()=>SKIN.layer(id,i));if(clay)u.LM.value=lt(id+'s',()=>SKIN.specks(id));
   const m=clay?phy(c.mix,{roughness:.82,bumpMap:bumpT,bumpScale:1.6,sheen:.12,sheenRoughness:.7}):loon?phy('#D3E0E7',{roughness:.2,clearcoat:.75,clearcoatRoughness:.14,transparent:true,envMapIntensity:1.05}):phy('#FDFCF9',{roughness:.42,clearcoat:.25,clearcoatRoughness:.4});
   m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec2 gUv;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\ngUv=uv;');
    s.fragmentShader='varying vec2 gUv;uniform sampler2D L0,L1,L2,LM;uniform vec3 pr;uniform float mo,ba;uniform vec2 rv[3];\nvoid gl(sampler2D t,float p,vec2 r,inout vec3 c,inout float a){if(p<=0.)return;vec4 q=texture2D(t,gUv);float y=(1.-gUv.y)*r.x+r.y,n=r.x+(r.y>0.?1.:0.),o=(floor(min(y,n-.001))+fract(gUv.x-.25))/n;float k=q.a*(p>=1.?1.:smoothstep(o-.004,o+.004,p));c=mix(c,q.rgb,k);a=mix(a,.97,k);}\n'+
     s.fragmentShader.replace('#include <map_fragment>','vec3 gc=diffuseColor.rgb;float ga=ba;vec4 gm=texture2D(LM,gUv);gc=mix(gc,gm.rgb,gm.a*mo);gl(L0,pr.x,rv[0],gc,ga);gl(L1,pr.y,rv[1],gc,ga);gl(L2,pr.z,rv[2],gc,ga);diffuseColor.rgb=gc;diffuseColor.a*=ga;')
      .replace('#include <opaque_fragment>',loon?'float gf=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.2);outgoingLight=mix(outgoingLight,vec3(.42,.52,.58),gf*.55*(1.-ga));diffuseColor.a=min(1.,diffuseColor.a+gf*.6);\n#include <opaque_fragment>':'#include <opaque_fragment>')};
   m.customProgramCacheKey=()=>'gg'+kind;m.u=u;return m}
  const noise=(x,y,z,s)=>Math.sin(x*2.1+s)*Math.cos(y*1.7+s*2)*.5+Math.sin(y*3.3+z*2.2+s)*.3+Math.sin(z*4.1-x*3.2+s*3)*.2;
  /* 고무풍선: 입구 쪽이 살짝 갸름함 */
  const loonGeo=(()=>{const g=new T.SphereGeometry(1,72,52),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<0){const k=-y;p.setY(i,y-.1*k*k*k);const q=1-.05*Math.pow(k,2)*(1-k);p.setX(i,p.getX(i)*q);p.setZ(i,p.getZ(i)*q)}}g.computeVertexNormals();return g})();
  const clayGeo=(()=>{const g=new T.SphereGeometry(1,64,46),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.014*noise(x*1.6,y*1.6,z*1.6,2);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g})();
  const ballGeo=new T.SphereGeometry(1,64,46);
  const latexM=phy('#E9EEF1',{roughness:.3,transparent:true,opacity:.72,clearcoat:.5});
  /* 토성 고리(종이) */
  const ringT=(()=>tex(canvas(1024,1024,(x,w)=>{x.fillStyle='#FFFDF8';x.fillRect(0,0,w,w);x.lineCap='round';for(let i=0;i<150;i++){const r=(.56+.42*rnd(i,1))*w/2,q=r/(w/2);if(q>.79&&q<.825)continue;x.strokeStyle=['#D9B27A','#C99E63','#E7CC9E','#B98D55'][i%4];x.globalAlpha=.3+rnd(i,2)*.4;x.lineWidth=3+rnd(i,3)*7;const a=rnd(i,4)*6.28;x.beginPath();x.arc(w/2,w/2,r,a,a+1.4+rnd(i,5)*3);x.stroke()}x.globalAlpha=1})))();
  const ringGeo=(ri,ro)=>{const s=new T.Shape();s.absarc(0,0,ro,0,Math.PI*2);const h=new T.Path();h.absarc(0,0,ri,0,Math.PI*2,true);s.holes.push(h);const g=new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false,curveSegments:72}),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/ro/2,.5+p.getY(i)/ro/2);g.rotateX(-Math.PI/2);return g};
  const ringM=new T.MeshStandardMaterial({map:ringT,roughness:.92,side:T.DoubleSide,emissive:'#FFFFFF',emissiveMap:ringT,emissiveIntensity:.14});
  const RI=1.02,RO=1.66;
  /* 행성 모형 하나(반지름 1, 가운데가 원점). set([겹1,겹2,겹3], 섞인 얼룩) */
  function planet(id){const kind=PL[id].m,g=G(),b=G(),m=skin(id,kind);g.add(b);const o=M(b,kind==='clay'?clayGeo:kind==='ball'?ballGeo:loonGeo,m);if(kind==='loon'){const back=M(b,loonGeo,phy('#DDE5EA',{side:T.BackSide,transparent:true,opacity:.3,roughness:.3,depthWrite:false}),0,0,0,1);back.scale.setScalar(.992);back.renderOrder=-.5;
     M(b,cyl(.055,.09,.13,20),latexM,0,-1.14,0);const t=M(b,tor(.075,.034),latexM,0,-1.2,0);t.rotation.x=Math.PI/2;M(b,cyl(.13,.05,.1,20),latexM,0,-1.27,0)}
   let rg=null;if(id==='sa'){rg=M(g,ringGeo(RI,RO),ringM,0,0,0);rg.visible=false}
   const N=SKIN.n(id),o2={g,b,m,id,kind,ring:rg,mesh:o,set(v,mo){m.u.pr.value.set(v[0]||0,v[1]||0,v[2]||0);m.u.mo.value=mo==null?(kind==='clay'?1:0):mo},full(){o2.set([N>0?1:0,N>1?1:0,N>2?1:0]);if(rg)rg.visible=true;g.rotation.z=id==='sa'?-.2:0;g.rotation.x=id==='sa'?.2:0},upTo(n){o2.set([n>0?1:0,n>1?1:0,n>2?1:0])}};return o2}
  /* 종이 띠 받침. top(r) = 반지름 r인 공의 가운데 높이 */
  const bandM=std('#F3EBDC',{roughness:.93,side:T.DoubleSide,emissive:'#F3EBDC',emissiveIntensity:.12});
  function stand(r,h){const g=G();M(g,cyl(r,r,h,48,1),bandM,0,h/2,0);M(g,box(.02,h*.98,.16*r+.05),std('#E2D6C0',{roughness:.95}),r,h/2,0);contact(g,.06*r,.04,r*3.3,r*3,.5);return g}
  const stOf=(id,r)=>{const k=PL[id].m==='loon',sr=r*(k?.52:.6),sh=r*(k?.42:.34)+.05;return{sr,sh,y:sh+Math.sqrt(r*r-sr*sr)}};
  function onStand(id,r){const g=G(),q=planet(id),s=stOf(id,r);q.g.scale.setScalar(r);q.g.position.y=s.y;g.add(stand(s.sr,s.sh),q.g);contact(g,.12*r,.06*r,r*3.1,r*2.5,.42);return{g,q,s}}

  /* ── 도구 ── */
  /* 펜: 끝이 원점, 몸통이 +y */
  function pen(c,mk){const g=G(),w=mk?.155:.115,L=mk?2.5:2.35,bd=phy(mk?'#FAFAF8':'#34373D',{roughness:.35,clearcoat:.5}),cm=phy(c,{roughness:.4,clearcoat:.5});M(g,cyl(.03,.02,.1,14),std(c),0,.05,0);M(g,cyl(w*.55,.032,.17,20),std('#D7DADD',{roughness:.5}),0,.17,0);M(g,cyl(w*.8,w*.62,.22,22),cm,0,.36,0);M(g,cyl(w,w*.92,L-.75,26),bd,0,.47+(L-.75)/2,0);M(g,cyl(w*1.02,w*1.02,.42,26),cm,0,.62+(L-.75)*.62,0,0);M(g,cyl(w*.86,w,.22,24),cm,0,.47+(L-.75)+.11,0);return g}
  function penSide(c,mk){const g=G(),q=pen(c,mk);q.rotation.z=-Math.PI/2;q.position.set(-1.25,mk?.155:.115,0);g.add(q);contact(g,0,.06,3,.5,.4);return g}
  function scissors(){const g=G(),bl=(s)=>{const h=G(),sh=new T.Shape();sh.moveTo(-.05,-.1);sh.lineTo(.0,1.55);sh.lineTo(.09*1,1.42);sh.lineTo(.14,-.1);sh.closePath();const m=M(h,ext(sh,.035,.006),steel);m.rotation.y=0;const r=M(h,tor(.3,.075),phy('#E2674A',{roughness:.4,clearcoat:.4}),.18,0,0);r.rotation.x=Math.PI/2;r.position.set(.17,.02,.82);r.scale.set(.86,1.25,1);cane(h,[.04,.02,.05],[.1,.02,.5],.06,phy('#E2674A',{roughness:.4,clearcoat:.4}));h.scale.x=s;return h};
   const a=bl(1),b=bl(-1);b.position.y=.045;g.add(a,b);M(g,cyl(.055,.055,.12,20),steel,0,.05,-.12);g.open=v=>{a.rotation.y=v;b.rotation.y=-v};g.open(.22);return g}      /* 날 끝이 -z */
  function clayLump(c,s,seed){const ge=new T.SphereGeometry(1,40,28),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*noise(x*1.3,y*1.3,z*1.3,seed||1);p.setXYZ(i,x*k,Math.max(-.72,y*k*.86),z*k)}ge.computeVertexNormals();const g=G(),m=M(g,ge,phy(c,{roughness:.82,bumpMap:bumpT,bumpScale:1.6,sheen:.35,sheenRoughness:.7}));m.scale.setScalar(s||1);m.position.y=.7*(s||1);contact(g,.05,.04,2.9*(s||1),2.6*(s||1),.5);g.m=m;return g}
  function block(c,w,h,d){const g=G();M(g,rbox(w,h,d,.16),phy(c,{roughness:.8,bumpMap:bumpT,bumpScale:1.2}));contact(g,.04,.05,w*1.5,d*1.6,.5);return g}
  function smallBox(t,c,w,h,d){const g=G(),f=tex(canvas(512,Math.round(512*h/w),(x,a,b)=>{x.fillStyle=c;x.fillRect(0,0,a,b);x.fillStyle='#FFFFFF';x.fillRect(a*.09,b*.24,a*.82,b*.52);x.fillStyle='#2B3442';x.font='800 '+Math.round(b*.25)+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a/2,b*.51)}));const m=std('#FFFFFF',{map:f,roughness:.7}),e=std(c,{roughness:.75});const o=new T.Mesh(box(w,h,d),[e,e,e,e,m,e]);o.position.y=h/2;o.castShadow=o.receiveShadow=true;g.add(o);M(g,new T.CircleGeometry(w*.22,32),std('#F4F1EA',{roughness:.9}),0,h+.004,0,1).rotation.x=-Math.PI/2;const s=M(g,sph(w*.17,18),phy('#EEF4F7',{transparent:true,opacity:.75,roughness:.35}),.02,h+.02,0);s.scale.set(1.1,.8,.6);contact(g,.05,.05,w*1.5,d*2,.5);return g}
  function flatLoon(){const g=G(),m=phy('#E6EDF1',{roughness:.3,transparent:true,opacity:.86,clearcoat:.6}),s=new T.Shape();s.moveTo(-.09,-.95);s.bezierCurveTo(-.12,-.55,-.62,-.3,-.62,.3);s.bezierCurveTo(-.62,.85,-.3,1.05,0,1.05);s.bezierCurveTo(.3,1.05,.62,.85,.62,.3);s.bezierCurveTo(.62,-.3,.12,-.55,.09,-.95);s.closePath();const e=ext(s,.13,.05);M(g,e,m);const t=M(g,tor(.1,.035),m,0,.06,.98);t.scale.y=.6;contact(g,.03,.04,1.8,2.7,.35);return g}
  function pump(){const g=G(),rd=phy('#D64B3C',{roughness:.35,clearcoat:.6});M(g,cyl(.26,.26,1.9,32),rd,0,0,0);M(g,cyl(.28,.28,.14,32),blackP,0,.98,0);M(g,cyl(.06,.13,.42,20),blackP,0,1.24,0);M(g,cyl(.28,.28,.14,32),blackP,0,-.98,0);const h=G();M(h,cyl(.055,.055,1.9,14),steel,0,.1,0);const q=M(h,cyl(.115,.115,.95,20),blackP,0,-.85,0);q.rotation.z=Math.PI/2;g.add(h);g.hand=h;return g}      /* 위가 나오는 곳 */
  const tapeT=(n)=>tex(canvas(1024,72,(x,w,h)=>{x.fillStyle='#F7D34B';x.fillRect(0,0,w,h);x.fillStyle='#2A2A2A';x.font='700 26px '+FF;x.textAlign='center';for(let i=0;i<=n;i++){const X=8+i/n*(w-16);x.fillRect(X-1.2,0,2.4,i%5?20:34);if(i%5===0&&i)x.fillText(i,Math.min(w-18,X),60)}}));
  function tapeCase(){const g=G();const c=M(g,cyl(.42,.42,.3,40),phy('#F0B93A',{roughness:.4,clearcoat:.5}),0,.42,0);c.rotation.x=Math.PI/2;const d=M(g,cyl(.24,.24,.32,32),dark,0,.42,0);d.rotation.x=Math.PI/2;contact(g,.04,.03,1.1,.7,.5);return g}
  function glue(){const g=G(),y=M(g,cyl(.17,.17,1.15,28),phy('#F6D44F',{roughness:.4,clearcoat:.4}),0,.17,0);y.rotation.z=Math.PI/2;const c=M(g,cyl(.18,.18,.36,28),phy('#3E8E62',{roughness:.4,clearcoat:.4}),.7,.18,0);c.rotation.z=Math.PI/2;contact(g,.1,.05,2,.6,.45);return g}
  function pencil(){const g=G();M(g,cyl(.07,.07,1.7,6),phy('#E9B53B',{roughness:.5}),0,1.12,0);M(g,cyl(.07,.012,.27,16),std('#E8CFA6'),0,.135,0);M(g,cyl(.02,.004,.07,10),std('#2B2B2B'),0,.035,0);M(g,cyl(.072,.072,.16,16),std('#D77A78'),0,2.03,0);return g}
  /* 준비물 물체(가로·깊이 2 안쪽) */
  function item(k,id){const g=G(),c=COL[id]||COL.ne;const put=(o,x,y,z,ry,s)=>{o.position.set(x,y,z);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
   if(k==='glove')put(smallBox('비닐장갑','#7FB4C9',1.7,.85,1),0,0,0,-.14);
   else if(k==='clay'){const cs={me:['#F2EFE8','#2F3033'],ve:['#F2EFE8','#F3C22E','#EE8E2C'],ma:['#C93F33','#E8863F','#7E4028']}[id]||['#F2EFE8','#F3C22E'];cs.forEach((q,i)=>put(block(q,.66,.4,1.1),(i-(cs.length-1)/2)*.76,0,(i%2)*.12,.06*(i-1)))}
   else if(k==='pen'||k==='mk'){const cs={me:['#1E1E22'],ea:['#2F9A55','#8F6238','#2C6FD0'],ne:['#2A5BD0','#16296F'],ju:['#FFFFFF','#D9A06A'],sa:['#DDB67C'],ur:['#5FC3BE','#FFFFFF']}[id]||(k==='mk'?['#D9A06A','#FFFFFF']:['#1E1E22','#2C6FD0']);cs.forEach((q,i)=>put(penSide(q,k==='mk'),0,0,(i-(cs.length-1)/2)*.42,.1*(i-1),.82))}
   else if(k==='paper'){sheet(g,1.5,1.9,-.06,0,.1);const s=sheet(g,1.5,1.9,.05,.05,-.06);s.position.y=.034;contact(g,.05,.06,2.4,2.9,.3)}
   else if(k==='sciglue'){put(scissors(),-.42,.03,.05,-.3,.72);put(glue(),.5,0,.1,1.15,.85)}
   else if(k==='ball'){const b=M(g,sph(.58,48),phy('#FDFCF9',{roughness:.42,clearcoat:.25}),0,.58,0);contact(g,.08,.05,1.8,1.5,.5)}
   else if(k==='loon')put(flatLoon(),0,.02,-.05,.25,.92);
   else if(k==='pump'){const p=pump();p.rotation.z=Math.PI/2+.0;p.position.set(0,.29,0);const h=G();h.add(p);h.scale.setScalar(.72);h.rotation.y=.2;g.add(h);contact(g,0,.06,2.6,.8,.45)}
   else if(k==='tape'){put(tapeCase(),-.55,0,0,.15);const t=M(g,box(1.25,.012,.24),std('#FFFFFF',{map:tapeT(10),roughness:.5}),.45,.015,.12);t.rotation.y=.12}
   return g}

  /* ── 장면 ── */
  const MK={
   /* 여덟 모형이 크기 차례로 놓인 작업대 */
   line(){const g=G(),A={};const pl=sheet(g,1,1,0,0);ORDER.forEach(id=>{const o=onStand(id,RS[id]);o.q.full();o.spin=0;g.add(o.g);o.lab=lab(o.g,PL[id].n,0,0,0,{sel:id});A[id]=o});
    /* 작업대 위 도구 조금 */
    const pr=G();const a=penSide('#D9A06A',1),b=penSide('#2A5BD0',0),c=scissors();pr.add(a,b,c);g.add(pr);
    let nw=null;const place=n=>{if(n===nw)return;nw=n;const P=n?{ju:[-1.95,-2.7],sa:[1.75,-2.9],ur:[-1.9,.9],ne:[.6,1.0],ea:[2.65,1.35],ve:[-1.8,3.9],ma:[.1,3.9],me:[1.85,3.9]}:{ju:[-6.35,0],sa:[-2.75,-.15],ur:[.45,.05],ne:[2.72,.2],ea:[4.62,.45],ve:[6.05,.6],ma:[7.36,.7],me:[8.52,.75]};
      ORDER.forEach(id=>{const o=A[id],r=RS[id];o.g.position.set(P[id][0],0,P[id][1]);o.lab.p.position.set(0,n?o.s.y-r*.92:0,r*(n?.8:.9)+(n?0:.32))});
      pl.scale.set(n?8:18.6,1,n?9.4:3.9);pl.position.set(n?0:.72,.012,n?.7:.2);a.position.set(-1.1,0,4.35);a.rotation.y=.1;b.position.set(-4.0,0,4.25);b.rotation.y=-.1;c.position.set(4.6,.02,4.3);c.rotation.y=1.35};
    return{g,fit:s=>s.nar?{x:0,y:.62,z:.35,w:3.9,h:5,pit:.86}:{x:.52,y:1.0,z:.3,w:9.3,h:2.4,pit:.27},
     pose(s,p,t){place(!!s.nar);pr.visible=!s.nar&&!!s.mats;ORDER.forEach(id=>{const o=A[id],on=s.id===id,m=s.mine===id;o.lab.sel=on||m;o.lab.dis=!s.mats;o.lab.t=PL[id].n+(s.mats?'|'+{clay:'점토',ball:'탁구공',loon:'풍선'}[PL[id].m]:'');const k=on&&!RM?ease((t-s.t1)/420):on?1:0;o.q.g.position.y=o.s.y+k*.22;if(on&&!RM)o.q.b.rotation.y=(t-s.t1)*.0007;else o.q.b.rotation.y=0})},
     live:s=>!!s.id,hitOf:s=>s.mats?ORDER.map(id=>({o:A[id].g,sel:id})):[],
     spin:s=>null}},
   /* 지구 모형과 견주어 작게·크게 */
   size(){const g=G();sheet(g,11,5,0,.2,.01);const e=onStand('ea',.95);e.q.full();e.q.b.rotation.y=.3;g.add(e.g);lab(e.g,'지구 모형',0,0,1.25);
    const mk=(x,r,sel,t)=>{const o=G(),s=stOf(r>1?'ju':'me',r),w=M(o,sph(r,56),phy('#F7F4EC',{roughness:.75,sheen:.3}));w.position.y=s.y;o.add(stand(s.sr,s.sh));contact(o,.1*r,.06*r,r*3.1,r*2.5,.42);o.position.x=x;g.add(o);return{o,w,s,r,l:lab(o,t,0,0,r+.32,{sel})}};
    const a=mk(-2.9,.56,'small','더 작게'),b=mk(3.35,1.62,'big','더 크게');const P={};
    return{g,fit:s=>s.nar?{x:.55,y:.95,z:.3,w:4.75,h:2.4,pit:.3}:{x:.4,y:1.35,z:.3,w:5.4,h:2.3,pit:.24},hit:[{o:a.o,sel:'small'},{o:b.o,sel:'big'}],
     pose(s,p,t){[a,b].forEach(q=>{const on=s.pick===q.l.o.sel;q.l.sel=on;q.l.ok=s.ok&&on;q.w.visible=!(s.ok&&on)});if(s.ok&&s.pid!=='ea'){const q=s.pick==='small'?a:b;if(!P[s.pid]){const m=planet(s.pid);m.full();P[s.pid]=m;q.o.add(m.g)}for(const k in P)P[k].g.visible=k===s.pid;const m=P[s.pid],r=s.pid==='sa'?1.3:q.r;m.g.scale.setScalar(r);m.g.position.y=q.s.y+(s.pid==='sa'?.1:0);if(!RM)m.b.rotation.y=(t-s.t1)*.0006}else for(const k in P)P[k].g.visible=false},live:s=>!!s.ok}},
   /* 재료 고르기 */
   mat(){const g=G();cmat(g,12.6,5.2,0,.25,-.006);const a=G();a.add(clayLump('#F2EFE8',.72,1));[['#F3C22E',-1.12,.5],['#C93F33',1.12,.55],['#2F3033',.35,1.05]].forEach((q,i)=>{const l=clayLump(q[0],.34,i+2);l.position.set(q[1],0,q[2]);a.add(l)});a.position.x=-3.9;g.add(a);
    const b=G();M(b,ballGeo,phy('#FDFCF9',{roughness:.42,clearcoat:.25}),0,.8,0).scale.setScalar(.8);contact(b,.1,.06,2.5,2,.5);g.add(b);
    const c=G(),f=flatLoon();f.scale.setScalar(1.1);f.position.set(-1.05,.02,.35);f.rotation.y=.3;c.add(f);const q=planet('ju');q.set([0,0,0]);q.g.scale.setScalar(1.08);const s=stOf('ju',1.08);q.g.position.set(.95,s.y,-.1);const st=stand(s.sr,s.sh);st.position.set(.95,0,-.1);c.add(st,q.g);contact(c,1.05,0,3.3,2.6,.35);c.position.x=3.75;g.add(c);
    const L=[lab(a,'수지 점토',0,0,1.65,{sel:'clay'}),lab(b,'탁구공',0,0,1.65,{sel:'ball'}),lab(c,'투명한 둥근 풍선',.1,0,1.65,{sel:'loon'})];
    return{g,fit:s=>s.nar?{x:0,y:.7,z:.5,w:5.9,h:2.4,pit:.42}:{x:0,y:.95,z:.55,w:6.4,h:2.1,pit:.34},hit:[{o:a,sel:'clay'},{o:b,sel:'ball'},{o:c,sel:'loon'}],pose(s){L.forEach(l=>{l.sel=s.pick===l.o.sel;l.ok=l.sel&&s.ok})}}},
   /* 표면을 나타낼 재료 */
   surf(){const g=G();cmat(g,12.8,4.9,0,.25,.006);const O=SURF.map((q,i)=>{const o=G(),n=item(q[0],'');n.scale.setScalar(1.28);o.add(n);o.position.x=(i-1.5)*3.1;g.add(o);return{o,n,l:lab(o,q[1],0,0,1.5,{sel:q[0]})}});
    return{g,fit:s=>s.nar?{x:0,y:.2,z:.4,w:6.3,h:2.2,pit:.75}:{x:0,y:.45,z:.45,w:6.5,h:1.9,pit:.6},hit:O.map((q,i)=>({o:q.o,sel:SURF[i][0]})),pose(s){O.forEach(q=>{const on=s.pick.indexOf(q.l.o.sel)>=0;q.l.sel=on;q.n.position.y=on?.16:0})}}},
   /* 준비물 늘어놓기 */
   kit(){const g=G(),S={};const sh=cmat(g,1,1,0,.2);
    return{g,fit:s=>{const n=KIT[s.id].length,c=s.nar?3:n>5?4:n,r=Math.ceil(n/c);return s.nar?{x:0,y:.1,z:.45,w:3.95,h:r*1.32,pit:.82}:{x:0,y:.3,z:.45,w:c*1.5+.3,h:r>1?2.75:1.75,pit:.68}},
     pose(s){const key=s.id+(s.nar?'n':'');for(const k in S)S[k].g.visible=k===key;if(!S[key]){const K=KIT[s.id],n=K.length,c=s.nar?3:n>5?4:n,rows=Math.ceil(n/c),q=G(),I=K.map((a,i)=>{const r=Math.floor(i/c),m=r===rows-1?n-r*c:c,o=G(),t=item(a[0],s.id);o.add(t);o.position.set((i%c-(m-1)/2)*(s.nar?2.6:3),0,(r-(rows-1)/2)*(s.nar?3:3.05));q.add(o);return{t,o,l:lab(o,s.nar?a[1].replace(/ (점토|유성펜|페인트 마커)$/,'|$1'):a[1],0,0,1.12,{sel:'kit'+i})}});g.add(q);S[key]={g:q,I,w:c*(s.nar?2.6:3)+.6,d:rows*3.05+.5}}
      const q=S[key];sh.scale.set(q.w,1,q.d);sh.position.z=.3;q.I.forEach((o,i)=>{const on=!!s.on[i];o.l.sel=on;o.t.position.y=on?.1:0})},
     hitOf:s=>S[s.id+(s.nar?'n':'')].I.map((o,i)=>({o:o.o,sel:'kit'+i}))}},
   /* 점토: 떼기 */
   cut(){const g=G();sheet(g,9.4,4.6,.2,.2,-.012);const S={};const e=G();M(e,ballGeo,phy('#FDFCF9',{roughness:.42,clearcoat:.25}),0,.95,0).scale.setScalar(.95);contact(e,.1,.06,2.9,2.4,.5);e.position.set(3.2,0,0);g.add(e);lab(e,'탁구공',0,0,1.3);const ar=curveArrow([[-1.35,1.95,.2],[-.6,2.35,.25],[.15,1.95,.3]],.055);g.add(ar);
    return{g,fit:s=>({x:.1,y:1.05,z:.3,w:s.nar?4.6:4.9,h:1.95,pit:.34}),pose(s,p){for(const k in S)S[k].g.visible=k===s.id;if(!S[s.id]){const q=G(),c=COL[s.id].a,b=block(c,2.5,1.15,1.7);b.position.set(-2.55,0,0);b.rotation.y=.12;const l=clayLump(c,s.id==='me'?.6:s.id==='ma'?.68:.8,4);q.add(b,l);lab(b,{me:'흰색 점토',ve:'흰색 점토',ma:'빨간색 점토'}[s.id],0,0,1.35);g.add(q);S[s.id]={g:q,l}}
      const u=sm(p,.1,.9);S[s.id].l.position.set(lerp(-1.5,.6,u),Math.sin(u*Math.PI)*.85+(1-u)*.35,.1);ar.visible=p>.05&&p<.96}}},
   /* 점토: 섞기 */
   mix(){const g=G();sheet(g,8.6,4.8,0,.2,.012);const ge=new T.SphereGeometry(1,60,42),P0=ge.attributes.position.array.slice();const S={};const a1=curveArrow([[1.5,1.05,.5],[2.2,1.05,.5],[2.9,1.05,.5]],.06),a2=curveArrow([[-1.5,1.05,.5],[-2.2,1.05,.5],[-2.9,1.05,.5]],.06);g.add(a1,a2);
    const morph=(m,sx,sy,sz,am,tw)=>{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=P0[i*3],y=P0[i*3+1],z=P0[i*3+2],k=1+am*noise(x*1.4,y*1.4,z*1.4,3),wa=1-.28*Math.exp(-x*x*3.4)*Math.max(0,sx-1.05)*1.9,a=x*tw,Y=y*sy*k*wa,Z=z*sz*k*wa;p.setXYZ(i,x*sx*k,Y*Math.cos(a)-Z*Math.sin(a),Y*Math.sin(a)+Z*Math.cos(a))}p.needsUpdate=true;m.geometry.computeVertexNormals()};
    return{g,fit:s=>({x:0,y:.95,z:.3,w:s.nar?3.6:4.2,h:1.75,pit:.36}),pose(s,p){for(const k in S)S[k].g.visible=k===s.id;if(!S[s.id]){const q=G(),c=COL[s.id],A=clayLump(c.a,.92,1),B=c.b.map((z,i)=>clayLump(z,s.id==='ve'?.5:.42,i+5));q.add(A,...B);const mat=skin(s.id,'clay');mat.u.LM.value=lt(s.id+'m',()=>SKIN.marbleC(s.id));mat.u.mo.value=1;const m=M(q,ge.clone(),mat);const sh=contact(q,.08,.06,4,3,.5);g.add(q);S[s.id]={g:q,A,B,m,sh}}
      const o=S[s.id],j=sm(p,0,.24),on=p>.22;o.A.visible=!on;o.B.forEach((b,i)=>{b.visible=!on;const sd=i?-1:1;b.position.set(sd*lerp(2.5,.75,j),Math.sin(j*Math.PI)*.5+j*.42,.45)});o.m.visible=o.sh.visible=on;a1.visible=a2.visible=on&&p<.9;
      if(on){const q=(p-.22)/.78,w=q<.92?Math.pow(Math.sin(q/.92*Math.PI*3),2):0,sx=1.02+w*.95;const y=.95/Math.sqrt(sx);morph(o.m,sx,y*.86,y,.09,Math.sin(q*Math.PI*3)*1.1*(q<.92?1:0));o.m.position.y=y*.86;o.m.material.u.mo.value=lerp(1,s.id==='ve'?.42:.16,sm(q,.2,1));a1.position.x=w*.5;a2.position.x=-w*.5;o.sh.scale.set(sx*.86,.8,1)}}}},
   /* 점토: 굴리기 */
   roll(){const g=G();sheet(g,8.6,5,0,.2,-.012);const S={},ge0=new T.SphereGeometry(1,60,42),P0=ge0.attributes.position.array.slice();const ar=[curveArrow([[-1.9,.08,.9],[-1.2,.08,1.75],[0,.08,2.05],[1.2,.08,1.75],[1.95,.08,.85]],.055),curveArrow([[1.9,.08,-.9],[1.2,.08,-1.75],[0,.08,-2.05],[-1.2,.08,-1.75],[-1.95,.08,-.85]],.055)];g.add(...ar);
    return{g,fit:s=>({x:0,y:.78,z:.35,w:s.nar?3.2:4,h:1.85,pit:.5}),spin:s=>S[s.id]&&S[s.id].sp,pose(s,p){for(const k in S)S[k].g.visible=k===s.id;if(!S[s.id]){const q=G(),mat=skin(s.id,'clay'),sp=G();mat.u.mo.value=1;const m=M(sp,ge0.clone(),mat);q.add(sp);const sh=contact(q,.1,.06,3.2,2.7,.5);g.add(q);S[s.id]={g:q,m,sp,sh}}
      const o=S[s.id],k=1-sm(p,.05,.92),A=o.m.geometry.attributes.position;if(o.k!==k){o.k=k;for(let i=0;i<A.count;i++){const x=P0[i*3],y=P0[i*3+1],z=P0[i*3+2],f=1+(.014+k*.17)*noise(x*1.5,y*1.5,z*1.5,2);A.setXYZ(i,x*f*(1+k*.22),y*f*(1-k*.12),z*f)}A.needsUpdate=true;o.m.geometry.computeVertexNormals()}
      const a=p*Math.PI*6,rr=.62*Math.sin(p*Math.PI);o.sp.position.set(Math.cos(a)*rr,1,Math.sin(a)*rr);o.sh.position.set(o.sp.position.x+.1,.013,o.sp.position.z+.06);if(p<1){o.m.rotation.set(Math.sin(a)*2.4,0,-Math.cos(a)*2.4)}else o.m.rotation.set(0,0,0);ar.forEach(x=>x.visible=p<1)}}},
   /* 칠하기·무늬(모든 재료) */
   paint(){const g=G();sheet(g,8.4,4.8,0,.2,.012);const S={};const hold=[penSide('#D9A06A',1),penSide('#2A5BD0',0)];
    return{g,fit:s=>({x:.15,y:1.42,z:.2,w:s.nar?2.65:3.6,h:1.72,pit:.16}),spin:s=>S[s.id]&&S[s.id].sp,pose(s,p){const st=steps(s.id)[s.i],n=st.L;for(const k in S)S[k].g.visible=k===s.id;
      if(!S[s.id]){const q=G(),m=planet(s.id),z=stOf(s.id,1.35),sp=G();m.g.scale.setScalar(1.35);sp.position.y=z.y;sp.add(m.g);q.add(stand(z.sr,z.sh),sp);contact(q,.15,.08,4.2,3.4,.42);g.add(q);S[s.id]={g:q,m,sp,y:z.y,T:{}}}
      const o=S[s.id],R0=REV[s.id][n-1],N=R0[0]+(R0[1]?1:0),pp=[0,0,0];for(let i=0;i<n-1;i++)pp[i]=1;const w=cl(p/.97);pp[n-1]=w;o.m.set(pp);const q=w*N;o.m.b.rotation.y=p<1?-Math.PI*2*(q%1):0;
      const kk=n+st.tool;for(const k in o.T)o.T[k].visible=k===kk&&p<1;if(!o.T[kk]){const c=s.id==='ea'?COL.ea.pen[n-1]:COL[s.id].pen[Math.min(n-1,COL[s.id].pen.length-1)];const t=G();if(st.tool==='bit'){const b=M(t,sph(.24,24),phy(COL[s.id].pen[0],{roughness:.82}));b.scale.set(1.1,.7,1.1);b.position.y=.16;const ar=curveArrow([[0,1.5,0],[0,1,0],[0,.5,0]],.055);t.add(ar)}else t.add(pen(c,st.tool==='mk'));o.g.add(t);o.T[kk]=t;t.visible=p<1}
      const t=o.T[kk],v=N===1?.5+(st.tool==='bit'?.15:.27)*Math.sin(w*Math.PI*7):(Math.floor(Math.min(q,N-.001))+.5-R0[1])/N,th=Math.max(.1,Math.min(.9,v))*Math.PI,r=1.36,ny=Math.cos(th),nz=Math.sin(th);t.position.set(0,o.y+ny*r,nz*r);const d=new T.Vector3(.75,.55+ny*.4,.62).normalize();if(st.tool==='bit')d.set(.86,.42+ny*.3,.42).normalize();t.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);if(st.tool!=='bit')t.position.x+=Math.sin(w*N*40)*.03}}},
   /* 종이 띠 받침 */
   stand(){const g=G();sheet(g,8.6,4.8,0,.2,-.012);const gM=bandM;let sp=G();const N=48;const ge=new T.PlaneGeometry(1,1,N,1),m=M(g,ge,gM);const r=.8,h=.52,L=2*Math.PI*r;const q=planet('ea');q.set([0,0,0]);q.g.scale.setScalar(1.35);sp.add(q.g);g.add(sp);contact(g,.1,.06,3.4,2.9,.45);const ar=curveArrow([[0,4.0,0],[0,3.6,0],[0,3.15,0]],.055);g.add(ar);const gl=glue();gl.position.set(2.7,0,.75);gl.rotation.y=.6;g.add(gl);const sc2=scissors();sc2.position.set(-2.8,.03,.35);sc2.rotation.y=.5;sc2.scale.setScalar(.85);g.add(sc2);
    return{g,fit:s=>({x:.15,y:1.42,z:.3,w:s.nar?3.7:4.2,h:1.85,pit:.24}),spin:()=>sp,pose(s,p){const c=sm(p,.08,.55),P=ge.attributes.position,k=Math.max(.001,c)*2*Math.PI/L,R1=1/k;for(let i=0;i<=N;i++){const a=(i/N-.5)*L*k,x=Math.sin(a)*R1,z=Math.cos(a)*R1-R1+r*c+(1-c)*.4;P.setXYZ(i,x,h,z);P.setXYZ(i+N+1,x,0,z)}P.needsUpdate=true;ge.computeVertexNormals();const d=sm(p,.62,.96);const ty=h+Math.sqrt(1.35*1.35-r*r);sp.position.set(lerp(3.15,0,d),lerp(1.35,ty,d)+Math.sin(d*Math.PI)*.42,lerp(-1.5,0,d));ar.visible=false}}},
   /* 책상 사이 재기 · 공기 넣기 */
   gap(){const g=G(),wd=std('#FFFFFF',{roughness:.6}),fl=M(g,box(60,.1,40),std('#D9D3C8',{roughness:.8}),0,-.02,6);const dt=tex(canvas(512,256,(x,w,h)=>{x.fillStyle='#E9C893';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.strokeStyle='rgba(134,88,40,'+(.05+rnd(i,2)*.12)+')';x.lineWidth=1+rnd(i,3)*2;const y=rnd(i,1)*h;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+6,w*.6,y-6,w,y+3);x.stroke()}}));wd.map=dt;const leg=phy('#8E99A3',{roughness:.4,metalness:.5}),H=2.7;
    const dk=s=>{const d=G();const t=M(d,rbox(4.2,.2,2.9,.14),wd,s*2.1,H,0);M(d,box(3.7,.5,2.3),std('#C9CED3',{roughness:.6}),s*2.1,H-.27,0);[[.25,1.15],[.25,-1.15],[3.95,1.15],[3.95,-1.15]].forEach(q=>M(d,cyl(.08,.08,H,14),leg,s*q[0],H/2,q[1]));contact(d,s*2.1,0,5.4,3.6,.4,.05);g.add(d);return d};const a=dk(-1),b=dk(1);
    const tp=M(g,box(1,.02,.3),std('#FFFFFF',{roughness:.5}),0,H+.23,.95),tc=tapeCase();tc.scale.setScalar(.85);g.add(tc);let tn0=0;const TX={};const lb=lab(g,'',0,H+.55,.95);const pm=pump();pm.scale.setScalar(1.02);g.add(pm);const S={};const hz=G();
    return{g,up:1,fit:s=>{return s.air?{x:0,y:H+1.05,z:0,w:s.nar?3.1:4.8,h:2.85,pit:.12}:{x:0,y:H-.15,z:.2,w:s.nar?3.5:4.6,h:1.75,pit:.34}},spin:s=>s.air&&S[s.id]?S[s.id].b:null,
     pose(s,p){const R=.95+s.cm/18*.6,air=!!s.air,q=air?1:sm(p,0,.42),gp=lerp(.25,R,q);a.position.x=-gp;b.position.x=gp;const tq=air?0:sm(p,.45,.95);tp.visible=tc.visible=!air&&tq>.01;if(!TX[s.cm])TX[s.cm]=tapeT(s.cm);tp.material.map=TX[s.cm];const tl2=2*R*tq;tp.scale.x=Math.max(.01,tl2);tp.position.x=-R+tl2/2;tc.position.set(-R+tl2+.32,H+.2,.95);if(tq<=.01)tc.position.x=99;lb.t=s.cm+' cm';lb.on=!air&&tq>.98;
      pm.visible=air;for(const k in S)S[k].g.visible=air&&k===s.id;if(!air)return;
      if(!S[s.id]){const m=planet(s.id);m.set([0,0,0]);m.g.rotation.z=Math.PI;g.add(m.g);S[s.id]=m}
      const m=S[s.id],n=5,f=cl(p/.94)*n,ph=p>=.94?1:f%1,push=sm(ph,.3,1),v=p>=.94?1:Math.min(1,(Math.floor(f)+push)/n),r=lerp(.3,R*.998,Math.pow(v,.6)),w=1-.14*(1-v);
      m.g.scale.set(r*w,r,r*w);m.g.position.set(0,H+.12,0);const K=.74;pm.scale.setScalar(K);pm.rotation.z=Math.PI;pm.position.set(0,H+.12+r*1.2+1.42*K,0);pm.hand.position.y=p>=.94?-.36:-(ph<.3?lerp(.36,1.1,sm(ph,0,.3)):lerp(1.1,.36,push))}}},
   tie(){const g=G();sheet(g,8.4,4.8,0,.2,.012);const S={};const ar=curveArrow([[2.05,2.9,0],[2.05,2.4,0],[2.05,1.8,0]],.055);g.add(ar);
    return{g,fit:s=>({x:.1,y:1.62,z:.2,w:s.nar?2.7:3.6,h:1.95,pit:.16}),spin:s=>S[s.id]&&S[s.id].sp,pose(s,p){for(const k in S)S[k].g.visible=k===s.id;if(!S[s.id]){const q=G(),m=planet(s.id),z=stOf(s.id,1.35),sp=G();m.set([0,0,0]);m.g.scale.setScalar(1.35);sp.add(m.g);q.add(stand(z.sr,z.sh),sp);const sh=contact(q,.15,.08,4.2,3.4,.42);g.add(q);S[s.id]={g:q,sp,y:z.y,sh}}const o=S[s.id],d=sm(p,.15,.92);o.sp.position.y=o.y+(1-d)*.6;o.sh.material.opacity=.42*(.4+.6*d);ar.visible=p>.05&&p<.95}}},
   /* 고리 오리기 */
   ring(){const g=G();const ri=1.36,ro=2.22,pg=(()=>{const s=rshape(5.2,5.2,.02),h=new T.Path();h.absarc(0,0,ro,0,Math.PI*2,true);s.holes.push(h);return ext(s,.02,0)})();cmat(g,9.6,6.2,0,0,0);const pa=M(g,pg,paperM,0,.025,0),rg=M(g,ringGeo(ri,ro),std('#FFFFFF',{roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.22}),0,.027,0),disc=M(g,cyl(ri,ri,.02,64),paperM,0,.036,0);
    const ln=(r)=>{const m=M(g,new T.TorusGeometry(r,.014,8,96),std('#7A828C'),0,.05,0,1);m.rotation.x=-Math.PI/2;return m};const l1=ln(ro),l2=ln(ri);const s=scissors();s.scale.setScalar(.95);g.add(s);
    const cutG=r=>new T.TubeGeometry(new (class extends T.Curve{getPoint(t){const a=Math.PI/2-t*Math.PI*2;return new T.Vector3(Math.cos(a)*r,.054,Math.sin(a)*r)}})(),96,.032,8),cM=std('#4A3A28',{roughness:.9}),c1=M(g,cutG(ro),cM,0,0,0,1),c2=M(g,cutG(ri),cM,0,0,0,1),cnt=c1.geometry.index.count,part=(m,k)=>{m.visible=k>.001;m.geometry.setDrawRange(0,Math.floor(cnt*k/48)*48)};
    return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?3:4.4,h:2.35,pit:1.02}),pose(s2,p){const a=sm(p,0,.52),b=sm(p,.55,.84),o=p<.545,r=o?ro:ri,q=o?a:b,th=-q*Math.PI*2+Math.PI*.5;part(c1,p>.87?0:a);part(c2,p>.87?0:b);
      s.visible=p<.86;s.position.set(Math.cos(th)*r,.05,Math.sin(th)*r);s.rotation.y=-th+0;s.open(.12+.16*Math.abs(Math.sin(p*70)));const u=sm(p,.87,1);rg.position.y=.027+u*.85;rg.rotation.z=u*-.13;rg.rotation.x=u*.1;pa.visible=true;l1.visible=true;l2.visible=true;if(u>.02){l1.visible=l2.visible=false}}}},
   fit(){const g=G();sheet(g,8.8,5,0,.2,.012);const m=planet('sa'),r=1.35,z=stOf('sa',r),sp=G();m.upTo(1);m.g.scale.setScalar(r);sp.position.y=z.y;sp.add(m.g);g.add(stand(z.sr,z.sh),sp);contact(g,.15,.08,4.4,3.6,.42);m.ring.visible=true;const ar=[-1,1].map(s=>{const a=curveArrow([[s*2.75,3.35,0],[s*2.75,2.8,0],[s*2.75,2.15,0]],.055);g.add(a);return a});
    return{g,fit:s=>({x:0,y:1.72,z:.2,w:s.nar?2.75:3.8,h:2.05,pit:.24}),spin:()=>sp,pose(s,p){const d=sm(p,.05,.9),k=1/1.35;m.ring.position.y=(1-d)*1.55;m.ring.rotation.z=d*-.2;m.ring.rotation.x=d*.12;ar.forEach(a=>a.visible=p>.04&&p<.93)}}},
   /* 작품 카드에 넣을 한 장 */
   one(){const g=G();sheet(g,11,8,0,.9,.012);const S={};return{g,fit:s=>({x:0,y:1.6,z:.2,w:s.id==='sa'?2.7:2.2,h:2.05,pit:.2}),pose(s){for(const k in S)S[k].visible=k===s.id;if(!S[s.id]){const o=onStand(s.id,1.35);o.q.full();g.add(o.g);S[s.id]=o.g}}}},
   /* 견주기 */
   put(){const g=G();sheet(g,11,5,0,.2,.012);const S={};
    return{g,fit:s=>{const o=S[s.id];const w=o?o.w:4;const t=o?o.tp:3;return{x:0,y:t/2-.42,z:.2,w:s.nar?w+.35:w+.8,h:t/2+.6,pit:.2}},prep(s){if(S[s.id])return;const q=G(),mine=s.id,L=mine==='ea'?['ne','ea','ve']:PL[mine].sz==='big'?[mine,'ea']:['ea',mine],K=1.22,O={};let x=0,A=[];L.forEach((id,i)=>{const r=RS[id]*K,w=id==='sa'?r*1.62:r;x+=i?w+.55:w;const o=onStand(id,r);o.q.full();o.g.position.x=x;x+=w;q.add(o.g);lab(o.g,PL[id].n+' 모형',0,0,r*.8+.36).sel=id===mine;O[id]=o});g.add(q);q.position.x=-x/2;S[s.id]={g:q,O,w:x/2,cx:0,tp:Math.max(...L.map(k=>O[k].s.y+RS[k]*K)),m:O[mine]}},
     spin:s=>S[s.id]&&S[s.id].m.q.b,pose(s,p){for(const k in S)S[k].g.visible=k===s.id;const o=S[s.id].m,d=sm(p,.1,.8);o.q.g.position.y=o.s.y+(1-d)*.7}}}
  };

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
  return{tone,size,show(s,key){const t=performance.now(),nw=key!==ST.key;s.key=key;s.t1=nw||s.id!==ST.id||s.pick!==ST.pick||s.ok!==ST.ok?t:ST.t1;s.t0=nw?t:ST.t0;if(RM)s.ms=0;ST=s;show(s);size();ST.nar=nar();if(nw){C.sp=0;C.yaw=C.yaw1=0;C.pit=C.pit1=now.fit(ST).pit;pose(t);place(1)}kick()},replay(){ST.t0=performance.now();C.sp=0;kick()},
   /* 그림 한 장 찍기 */
   shot(id,w,h){const k=[ST,cam.aspect,Object.assign({},C)];show({k:'one',id});ST={k:'one',id,ms:0,t0:0,t1:0};now.pose(ST,1,0);cam.clearViewOffset();cam.aspect=w/h;cam.updateProjectionMatrix();R.setPixelRatio(1);R.setSize(w,h,false);C.yaw=C.yaw1=0;C.pit=C.pit1=.2;place(1);R.render(sc,cam);const u=cv.toDataURL('image/jpeg',.9);ST=k[0];Object.assign(C,k[2]);cw=0;if(ST.k)show(ST);return u},
   /* 시험용 */seek(p){ST.hold=p;C.sp=0;pose(performance.now());place(1);R.render(sc,cam);labels()},R,get ST(){return ST},sc}
 }
 return{init(o){cb=o},need,get state(){return state},get w(){return W}}})();
