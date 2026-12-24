/* 온도를 유지하는 장치 입체 장면. 단위 1 = 약 5 cm. 잘라 본 모습: z=0 앞쪽을 잘라 내고 자른 면(SEC)을 붙임 */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,sph,tor,cl,ease,sm,lerp,rshape,ext,rbox,contact,paperM,steel,dark,cane,cmat,curveArrow,canvas,tex,FF,lab,noise,bumpT,scissors,tapeCase,pencil,kitScene}=K,W=WET(K);
 const TAU=Math.PI*2,DS=T.DoubleSide,PL=new T.Plane(new T.Vector3(0,0,-1),0);
 const rep=(t,a,b)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(a,b);return t};
 const cT=(w,h,d,a,b)=>rep(tex(canvas(w,h,d)),a||1,b||1);
 const clipOn=()=>{if(G3.w)G3.w.R.localClippingEnabled=true};

 /* ── 겉감 ── */
 const kraftT=cT(512,512,x=>{x.fillStyle='#C99F6C';x.fillRect(0,0,512,512);for(let i=0;i<900;i++){x.strokeStyle=i%2?'rgba(120,80,38,.13)':'rgba(255,232,196,.14)';x.lineWidth=1+rnd(i,1);const X=rnd(i,2)*512,Y=rnd(i,3)*512;x.beginPath();x.moveTo(X,Y);x.lineTo(X+8+rnd(i,4)*20,Y+(rnd(i,5)-.5)*6);x.stroke()}for(let i=0;i<32;i++){x.fillStyle='rgba(96,62,28,.055)';x.fillRect(i*16,0,7,512)}},.32,.32);
 const waveT=cT(256,64,x=>{x.fillStyle='#8E6535';x.fillRect(0,0,256,64);x.strokeStyle='#E3BE8C';x.lineWidth=6;[3,32,61].forEach(y=>{x.beginPath();x.moveTo(0,y);x.lineTo(256,y);x.stroke()});x.lineWidth=4.5;[17,47].forEach((y,k)=>{x.beginPath();for(let i=0;i<=64;i++){const X=i*4,Y=y+Math.sin(i/64*TAU*(k?6:5))*12;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()})});
 const clothT=cT(256,256,x=>{x.fillStyle='#55717A';x.fillRect(0,0,256,256);for(let i=0;i<64;i++)for(let j=0;j<64;j++){x.fillStyle=(i+j)%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';x.fillRect(i*4,j*4,4,4)}x.strokeStyle='rgba(18,34,40,.5)';x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(256,256);x.moveTo(256,0);x.lineTo(0,256);x.stroke();x.strokeStyle='rgba(226,238,240,.4)';x.lineWidth=1.8;x.setLineDash([9,7]);x.stroke()},1.1,1.1);
 const padT=cT(64,64,x=>{x.fillStyle='#E9EAE4';x.fillRect(0,0,64,64);for(let i=0;i<70;i++){x.strokeStyle='rgba(120,124,116,.22)';x.lineWidth=1;const X=rnd(i,1)*64,Y=rnd(i,2)*64;x.beginPath();x.arc(X,Y,3+rnd(i,3)*6,rnd(i,4)*6,rnd(i,4)*6+2);x.stroke()}},1,1);
 const foamT=cT(256,256,x=>{x.fillStyle='#F2F1EC';x.fillRect(0,0,256,256);for(let j=0;j<16;j++)for(let i=0;i<16;i++){const X=i*16+(j%2)*8+rnd(i*17+j,1)*3,Y=j*16+rnd(i*17+j,2)*3;x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(X,Y,7.4,0,7);x.fill();x.strokeStyle='rgba(120,128,128,.25)';x.lineWidth=1.2;x.stroke()}},2.6,1);
 const knitT=(a,b)=>canvas(256,256,x=>{x.fillStyle=b;x.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const X=i*32+16,Y=j*32,c=j%8<5?a:'#F3EADB';x.lineCap='round';x.strokeStyle=c;x.lineWidth=11;x.beginPath();x.moveTo(X-11,Y);x.lineTo(X,Y+25);x.lineTo(X+11,Y);x.stroke();x.strokeStyle='rgba(255,255,255,.24)';x.lineWidth=2.4;x.beginPath();x.moveTo(X-13,Y+2);x.lineTo(X-4,Y+22);x.moveTo(X+9,Y+2);x.lineTo(X+1,Y+20);x.stroke()}});
 const sockT=rep(tex(knitT('#A78BB8','#6D557D')),7,3.2);
 const bubT=cT(64,128,x=>{x.fillStyle='#8FB2BF';x.fillRect(0,0,64,128);x.fillStyle='#EAF4F7';x.fillRect(0,0,10,128);[32,96].forEach(y=>{x.fillStyle='#E4F1F5';x.beginPath();x.ellipse(10,y,48,29,0,-Math.PI/2,Math.PI/2);x.fill();x.strokeStyle='#F8FCFD';x.lineWidth=5;x.stroke();x.fillStyle='rgba(255,255,255,.8)';x.beginPath();x.ellipse(36,y-10,7,5,0,0,7);x.fill()})});
 const kraftM=()=>std('#FFFFFF',{map:kraftT,roughness:.88}),clothM=()=>std('#FFFFFF',{map:clothT,roughness:.95,bumpMap:clothT,bumpScale:1.4});
 const cornM=std('#F0DFA6',{roughness:.9,emissive:'#F0DFA6',emissiveIntensity:.08}),cotM=std('#FBFAF6',{roughness:1,emissive:'#FFFFFF',emissiveIntensity:.13}),heatM=std('#D0562C',{emissive:'#D0562C',emissiveIntensity:.38,roughness:.5});
 const cotG=(()=>{const g=new T.IcosahedronGeometry(1,5),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.17*noise(x*1.7,y*1.7,z*1.7,2)+.05*Math.sin(x*13+z*5)*Math.sin(y*12);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g})(),capG=new T.CapsuleGeometry(.115,.17,5,12);

 /* ── 군고구마(가운데가 원점) ── */
 const yamM=phy('#6F3540',{roughness:.88,bumpMap:bumpT,bumpScale:2.4}),fleT=tex(canvas(256,256,x=>{const q=x.createRadialGradient(128,128,10,128,128,130);q.addColorStop(0,'#F0B548');q.addColorStop(.75,'#E9A63A');q.addColorStop(1,'#C9812A');x.fillStyle=q;x.fillRect(0,0,256,256);for(let i=0;i<150;i++){x.strokeStyle=i%2?'rgba(255,226,150,.3)':'rgba(170,96,24,.16)';x.lineWidth=1.5;const X=rnd(i,1)*256,Y=rnd(i,2)*256;x.beginPath();x.moveTo(X,Y);x.lineTo(X+rnd(i,3)*6-3,Y+8+rnd(i,4)*18);x.stroke()}}));
 const yk=(x,y,z)=>{const t=Math.pow(Math.max(0,1-y*y),.26),k=1+.08*noise(x*1.4,y*1.8,z*1.4,3);return k*(1-.13*y)*t};
 function yam(ma){const g=G(),ge=new T.SphereGeometry(1,48,36),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=yk(x,y,z);p.setXYZ(i,x*k,y,z*k)}ge.computeVertexNormals();const m=M(g,ge,ma||yamM);m.scale.set(.41,.84,.39);
  /* 자른 면: 껍질 안쪽 노란 속 */
  const sh=new T.Shape();for(let i=0;i<=60;i++){const a=i/60*TAU,x=Math.cos(a),y=Math.sin(a),k=yk(x,y,0);sh[i?'lineTo':'moveTo'](x*k*.41*.93,y*.84*.965)}const fg=new T.ShapeGeometry(sh),uv=fg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/.9+.5,uv.getY(i)/1.6+.5);g.cutF=M(g,fg,std('#FFFFFF',{map:fleT,roughness:.75,emissive:'#FFFFFF',emissiveMap:fleT,emissiveIntensity:.12}),0,0,.004);g.cutF.visible=false;
  const s2=sh.clone();const rim=M(g,new T.ShapeGeometry(s2),std('#6F3540',{roughness:.9}),0,0,.001);rim.scale.set(1.07,1.036,1);rim.visible=false;g.rim=rim;return g}
 /* ── 음료수 용기 ── */
 const BP=[[.4,.02],[.47,.06],[.5,.16],[.5,1.45],[.47,1.62],[.33,1.88],[.24,2.0],[.24,2.12]],bAt=y=>{for(let i=1;i<BP.length;i++)if(y<=BP[i][1]){const a=BP[i-1],b=BP[i];return lerp(a[0],b[0],cl((y-a[1])/(b[1]-a[1])))}return .24};
 function bottle(){const g=G(),v=W.vessel(BP,.03),w=W.water(v,'#D98A35',.82);w.set(1.6);W.order(v,3);W.order(w,2);w.children[0].castShadow=true;g.add(w,v);M(g,cyl(.29,.29,.24,34),phy('#F2EFE6',{roughness:.45,clearcoat:.4}),0,2.2,0);for(let i=0;i<22;i++)M(g,box(.018,.2,.018),std('#D8D2C4'),Math.cos(i/22*TAU)*.292,2.2,Math.sin(i/22*TAU)*.292,1);return g}

 /* ── 감는 판: 뒤쪽 가운데에서 시작해 양쪽이 앞으로 말림. put(감긴 정도 0~1) ── */
 function wrap(r,th,h,ma,bub){const g=G(),L=TAU*(r+th/2)*.992,ge=new T.BoxGeometry(L,h,th,72,1,1),P0=ge.attributes.position.array.slice(),m=M(g,ge,ma);m.frustumCulled=false;let B=null,Q=[];
  if(bub){const nx=Math.round(L/.21),ny=Math.floor(h/.19);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const s=-L/2+(i+.5+(j%2?.25:-.25))*L/nx;if(Math.abs(s)<L/2-.06)Q.push([s,(j+.5)/ny*h-h/2])}B=new T.InstancedMesh(new T.SphereGeometry(1,12,8),bub,Q.length);B.frustumCulled=false;B.castShadow=false;B.renderOrder=4;g.add(B)}
  const o=new T.Object3D(),at=(s,n,k)=>{const K1=Math.max(.02,k)/r,a=s*K1,R=1/K1;return[Math.sin(a)*(R+n),-r+R-Math.cos(a)*(R+n),a]};let key=-1;
  g.put=k=>{if(k===key)return;key=k;const p=ge.attributes.position;for(let i=0;i<p.count;i++){const q=at(P0[i*3],th/2-P0[i*3+2],k);p.setXYZ(i,q[0],P0[i*3+1]+h/2,q[1])}p.needsUpdate=true;ge.computeVertexNormals();if(B){Q.forEach((q,i)=>{const z=at(q[0],th,k);o.position.set(z[0],q[1]+h/2,z[1]);o.rotation.set(0,-z[2],0);o.scale.set(.092,.088,.06);o.updateMatrix();B.setMatrixAt(i,o.matrix)});B.instanceMatrix.needsUpdate=true}};g.put(1);g.mats=[ma].concat(bub?[bub]:[]);return g}
 const tapeM=phy('#F4EFDC',{transparent:true,opacity:.62,roughness:.25,clearcoat:.5});
 const tapes=(r,ys)=>{const g=G();ys.forEach((y,i)=>{const m=M(g,new T.CylinderGeometry(r,r,.17,18,1,true,-.42,.84),tapeM,0,y,0,1);m.renderOrder=6;m.rotation.y=.04*(i%2?1:-1)});return g};

 /* ── 자른 면 ── */
 const secM=(t,a,b,rot)=>{const q=t.clone();q.needsUpdate=true;q.repeat.set(a,b);if(rot){q.center.set(0,0);q.rotation=Math.PI/2}return std('#FFFFFF',{map:q,roughness:.85,side:DS,emissive:'#FFFFFF',emissiveMap:q,emissiveIntensity:.16})};
 const face=(p,x0,x1,y0,y1,ma,z)=>{const m=M(p,new T.PlaneGeometry(x1-x0,y1-y0),ma,(x0+x1)/2,(y0+y1)/2,z||0,1);m.receiveShadow=true;return m};
 /* 벽(세로 물결) · 바닥(가로 물결) */
 const wallF=(p,x0,x1,y0,y1,t)=>{const m=face(p,x0,x1,y0,y1,secM(t,1,1)),uv=m.geometry.attributes.uv;for(let i=0;i<4;i++){const u=uv.getX(i),v=uv.getY(i);uv.setXY(i,v*(y1-y0)/.62,u)}return m};
 const flrF=(p,x0,x1,y0,y1,t)=>{const m=face(p,x0,x1,y0,y1,secM(t,1,1)),uv=m.geometry.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,uv.getX(i)*(x1-x0)/.62);return m};

 /* ── 장치 ── */
 const SP={A:{W:3.3,D:3,H:2.95,t:.18,rc:.03,R:.68,h:1.86,bed:.42,top:2.42},B:{W:3,D:2.3,H:3.1,t:.2,rc:.5,R:.53,h:2.12,bed:.42,top:2.5}};
 function dev(d,o){o=o||{};const A=d==='A',S=SP[d],g=G(),in_=G(),cr=G(),sec=G(),clip=[],own=m=>{clip.push(m);return m};g.add(cr,in_,sec);
  const y0=S.t+S.bed;
  /* 안쪽: 통이나 용기와 감싼 겹 */
  const obj=A?yam(own(yamM.clone())):bottle();in_.add(obj);let can=null,lid=null,w1,w2,tp=G(),r1,r2,r3;in_.add(tp);
  if(A){const cm=own(phy('#DCE3E2',{roughness:.42,clearcoat:.4,side:DS}));can=G();M(can,lat([[0,.04],[.6,.04],[.6,S.h],[S.R,S.h],[S.R,.0],[0,0]],56),cm);in_.add(can);lid=G();const lm=own(phy('#7E9F9B',{roughness:.45,clearcoat:.4,side:DS}));M(lid,lat([[0,.13],[S.R*.9,.13],[S.R+.05,.09],[S.R+.05,-.12],[S.R+.01,-.12],[S.R+.01,.0],[0,.0]],56),lm);M(lid,cyl(.16,.19,.1,30),lm,0,.17,0);in_.add(lid);
   r1=S.R+.01;r2=r1+.14;r3=r2+.09;
   w1=wrap(r1,.14,S.h-.12,own(std('#FFFFFF',{map:foamT,roughness:.9,emissive:'#FFFFFF',emissiveIntensity:.06})));
   w2=wrap(r2+.01,.02,S.h-.2,own(phy('#D5E7EE',{roughness:.2,transparent:true,opacity:.42,clearcoat:.6,side:DS})),own(phy('#EDF7FA',{roughness:.08,transparent:true,opacity:.6,clearcoat:1,envMapIntensity:1.6})));in_.add(w1,w2)}
  else{r1=S.R;r2=r1+.12;r3=r2+.1;
   const N=40,A1=56,ge=new T.PlaneGeometry(1,1,A1,N),sm1=own(std('#FFFFFF',{map:sockT,roughness:1,bumpMap:sockT,bumpScale:3,side:DS}));w1=M(in_,ge,sm1);w1.frustumCulled=false;let kk=-1;
   w1.put=k=>{if(k===kk)return;kk=k;const top=lerp(.32,1.98,k),bn=(1-k),p=ge.attributes.position;for(let j=0;j<=N;j++)for(let i=0;i<=A1;i++){const v=j/N,a=i/A1*TAU;let y,r;if(v<.12){const q=v/.12;y=-.03+.1*q*q;r=(r1-.02)*Math.sqrt(q)}else{const q=(v-.12)/.88;y=.07+(top-.07)*Math.pow(q,1);r=bAt(Math.min(y,2.1))+.1+.03*Math.sin(q*42)*(.25+bn)+.12*bn*Math.sin(Math.PI*q);if(q>.93)r+=.035;if(q>.99)r-=.05}r*=1+.012*Math.sin(a*9+v*20);p.setXYZ(j*(A1+1)+i,Math.sin(a)*r,y,Math.cos(a)*r)}p.needsUpdate=true;ge.computeVertexNormals()};w1.put(1);
   const TN=15,pts=[];for(let i=0;i<=TN*28;i++){const a=i/28*TAU,y=.2+1.4*i/(TN*28)+.012*Math.sin(i*1.7);pts.push(new T.Vector3(Math.sin(a)*(bAt(y)+.155),y,Math.cos(a)*(bAt(y)+.155)))}
   const yt=cT(32,32,x=>{x.fillStyle='#D9A15B';x.fillRect(0,0,32,32);x.strokeStyle='rgba(120,70,20,.45)';x.lineWidth=5;x.beginPath();x.moveTo(0,32);x.lineTo(32,0);x.stroke();x.strokeStyle='rgba(255,235,200,.4)';x.lineWidth=3;x.beginPath();x.moveTo(0,20);x.lineTo(20,0);x.stroke()},340,1),yg=new T.TubeGeometry(new T.CatmullRomCurve3(pts),TN*48,.062,8),cnt=yg.index.count;w2=M(in_,yg,own(std('#FFFFFF',{map:yt,roughness:1})));w2.put=k=>yg.setDrawRange(0,Math.floor(cnt*k/48)*48);w2.end=k=>pts[Math.min(pts.length-1,Math.floor(k*(pts.length-1)))]}
  if(A)tp.add(tapes(r3+.045,[.45,1.25]));
  /* 겉: 상자 · 가방 */
  const om=own(A?kraftM():clothM()),sh=rshape(S.W+2*S.t,S.D+2*S.t,S.rc+(A?0:.1));sh.holes.push(rshape(S.W,S.D,S.rc));const bl=ext(rshape(S.W+2*S.t,S.D+2*S.t,S.rc+(A?0:.1)),S.t,0);
  M(cr,ext(sh,S.H-S.t,0),om,0,S.t,0);M(cr,bl,om);if(!A){const im=own(std('#D9DED9',{roughness:1,side:T.BackSide}));}
  const hz=S.D/2+S.t,pd=hz+.0,fl=[-1,1].map(q=>{const h=G();h.position.set(0,S.H,q*hz);const pw=S.W+2*S.t,m=M(h,A?box(pw,S.t*.8,pd-.01):rbox(pw,S.t*.9,pd-.03,.2),om,0,A?S.t*.4:0,-q*pd/2);if(!A){const z=M(h,new T.PlaneGeometry(pw-.5,.13),std('#FFFFFF',{map:cT(64,16,x=>{x.fillStyle='#39474D';x.fillRect(0,0,64,16);x.fillStyle='#C9CFD2';for(let i=0;i<4;i++)x.fillRect(i*16+3,q<0?6:0,9,10)},14,1),roughness:.5,metalness:.2}),0,S.t*.9+.012,-q*(pd-.08),1);z.rotation.x=-Math.PI/2}cr.add(h);return h});
  const sl=G();if(!A){M(sl,rbox(.2,.08,.2,.05),steel);const q=M(sl,rbox(.34,.04,.12,.05),steel,.24,.03,0);q.rotation.z=-.06;cr.add(sl)}
  /* 손잡이 */
  const hd=[];if(A){const p=G(),wx=S.W/2+S.t+.03,c=[];for(let i=0;i<=40;i++){const a=Math.PI*i/40;c.push(new T.Vector3(-Math.cos(a)*wx*(1+.02*Math.sin(a)),.42+Math.pow(Math.sin(a),.8)*1.12,0))}c.unshift(new T.Vector3(-wx,-.5,0));c.push(new T.Vector3(wx,-.5,0));const m=M(p,new T.TubeGeometry(new T.CatmullRomCurve3(c),90,.04,8),std('#5E7059',{roughness:.95}));m.scale.z=3.6;[-1,1].forEach(q=>{const t=M(p,box(.02,.5,.46),tapeM,q*(wx+.05),-.3,0,1);t.renderOrder=6});p.position.y=S.H-.35;cr.add(p);hd.push([p,-1])}
  else[-1,1].forEach(q=>{const p=G(),c=[[-.72,-1.5],[-.72,-.4],[-.66,.35],[-.36,.78],[0,.88],[.36,.78],[.66,.35],[.72,-.4],[.72,-1.5]].map(z=>new T.Vector3(z[0],z[1],z[1]>.3?0:0));const m=M(p,new T.TubeGeometry(new T.CatmullRomCurve3(c),70,.045,8),std('#3E545C',{roughness:.95}));m.scale.z=1.4;p.position.set(0,S.H-.35,q*(hz+.05));cr.add(p);hd.push([p,q])});
  const cs=contact(g,.18,.12,S.W*1.75,S.D*1.75,.42),is=contact(g,.1,.06,2.6,2.2,.42);
  /* 채우는 재료: bed 바닥, cut 자른 면, top 위쪽 */
  const st=A?.215:.31,rr=r3+(A?.13:.2),hw=S.W/2-(A?.1:.17),hd2=S.D/2-(A?.1:.17),TG=[],jit=(i,k,z)=>(rnd(i,k)-.5)*st*z;let ii=0;
  const okc=(x,z)=>A||Math.hypot(Math.max(0,Math.abs(x)-(hw-.4)),Math.max(0,Math.abs(z)-(hd2-.4)))<.42;
  for(let x=-hw;x<=hw+.01;x+=st)for(let z=-hd2;z<=hd2+.01;z+=st){for(let L=0;L<2;L++){ii++;const X=x+jit(ii,1,.6),Z=z+jit(ii,2,.6);if(!okc(X,Z))continue;TG.push(['bed',X,S.t+(A?.12:.16)+L*(S.bed-.26),Z]);if(Math.hypot(X,Z)>rr)TG.push(['top',X,S.top-.08-L*.16+jit(ii,3,.4),Z])}}
  for(let x=-hw;x<=hw+.01;x+=st*.92)for(let y=S.t+(A?.12:.2);y<=S.top;y+=st*.92)for(let L=0;L<2;L++){ii++;const X=x+jit(ii,4,.5),Y=y+jit(ii,5,.5);if(Math.abs(X)<r3+(A?.1:.12)&&Y>y0-(A?.1:.16)&&Y<y0+S.h+.1)continue;TG.push([Y<y0-.02?'cbed':'cut',Math.max(-hw,Math.min(hw,X)),Y,-.1-L*st*.8])}
  const F=new T.InstancedMesh(A?capG:cotG,A?cornM:cotM,TG.length);F.frustumCulled=false;F.castShadow=F.receiveShadow=true;g.add(F);TG.forEach((q,i)=>F.setColorAt(i,new T.Color().setScalar(.9+.1*rnd(i,9))));const O=new T.Object3D();
  const core=A?'#D9C78E':'#E9E7E0',bkM=std(core,{roughness:1}),back=G();g.add(back);[-1,1].forEach(q=>face(back,q<0?-S.W/2:r3,q<0?-r3:S.W/2,S.t,S.top-(A?.05:.14),bkM,A?-.3:-.36));face(back,-S.W/2,S.W/2,S.t,y0,bkM,-.31);
  const ts=rshape(S.W,S.D,S.rc),hl=new T.Path();hl.absarc(0,0,r3+.02,0,TAU);ts.holes.push(hl);const tpM=M(g,new T.ShapeGeometry(ts),bkM,0,S.top-.17,0,1);tpM.rotation.x=-Math.PI/2;const bdM=M(g,new T.ShapeGeometry(rshape(S.W,S.D,S.rc)),bkM,0,S.t+.08,0,1);bdM.rotation.x=-Math.PI/2;
  /* 자른 면 */
  const wt=A?waveT:padT,sx=S.W/2,SC={crate:G(),lidc:G(),can:G(),w1:G(),w2:G(),lid:G(),metal:G()};for(const k in SC)sec.add(SC[k]);
  wallF(SC.crate,-sx-S.t,-sx,S.t,S.H,wt);wallF(SC.crate,sx,sx+S.t,S.t,S.H,wt);flrF(SC.crate,-sx-S.t,sx+S.t,0,S.t,wt);flrF(SC.lidc,-sx-S.t,sx+S.t,S.H,S.H+S.t*(A?.8:.9),wt);
  const sw=(p,a,b,h0,h1,ma)=>[-1,1].forEach(q=>face(p,q<0?-b:a,q<0?-a:b,h0,h1,ma));
  if(A){const cc=std('#AEBBB9',{roughness:.6,side:DS});sw(SC.can,.6,S.R,0,S.h,cc);face(SC.can,-.62,.62,0,.05,cc);const fm=secM(foamT,.4,3);sw(SC.w1,r1,r1+.14,0,S.h-.12,fm);[-1,1].forEach(q=>{const m=face(SC.w2,q<0?-(r3+.04):r2+.005,q<0?-(r2+.005):r3+.04,0,S.h-.2,secM(bubT,1,1)),uv=m.geometry.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,q<0?1-uv.getX(i):uv.getX(i),uv.getY(i)*(S.h-.2)/.38)});const lc=std('#5F7F7B',{side:DS,roughness:.6});face(SC.lid,-S.R-.05,S.R+.05,0,.12,lc)}
  else{const kc=std('#8B709D',{roughness:1,side:DS});sw(SC.w1,r1,r1+.11,.05,1.55,kc);const yc=std('#D9A15B',{roughness:1});for(let i=0;i<15;i++)[-1,1].forEach(q=>M(SC.w2,sph(.062,12),yc,q*(r1+.155-.03),.22+i*1.4/15+(q<0?.045:0),0,1))}
  const cu=own(phy('#C77F52',{metalness:.85,roughness:.34,side:DS})),mt=M(in_,cyl(r1+.05,r1+.05,A?S.h-.12:1.5,56,1),cu,0,A?S.h/2-.06:.8,0);sw(SC.metal,r1-.01,r1+.05,.02,A?S.h-.12:1.55,std('#B06A3E',{metalness:.5,roughness:.4,side:DS}));
  const Q={g,in_,cr,S,obj,r3,y0,sec:SC,w1,w2,fl};let cutNow=null,fk='';
  /* s: w1 w2(감긴 정도, null 없음) tp crate(없으면 상자 없음) hd(손잡이 0~1) op[뒤, 앞] 열린 각 iy(통 높이 0 바닥~1, null 책상) iz ob(물체 0~1, null 없음) ld(통 뚜껑 0~1, null 없음) bed fill(0~1) full cut metal */
  Q.set=s=>{const cut=!!s.cut;if(cut!==cutNow){cutNow=cut;clip.forEach(m=>{m.clippingPlanes=cut?[PL]:null;m.clipShadows=true;m.needsUpdate=true})}clipOn();
   cr.visible=cs.visible=s.crate!==0;const y=s.iy==null?.01:s.iy;in_.position.set(s.ix||0,y,s.iz||0);in_.visible=!s.noin;is.visible=!cr.visible;is.position.x=(s.ix||0)+.1;
   const op=s.op||[0,0];fl[0].rotation.x=-op[0];fl[1].rotation.x=op[1];fl[1].visible=!cut;hd.forEach((h,i)=>{const k=s.hd==null?1:s.hd;h[0].visible=!(cut&&h[1]===1&&!A);h[0].position.y=S.H-.35+(A?(1-sm(k,.15,.8))*.6:0);h[0].rotation.x=A?-Math.min(1.25,op[0]*.7):h[1]*Math.min(1.3,Math.max(op[0],op[1])*.8);h[0].children.forEach((c,j)=>{if(A&&j)c.visible=k>.9})});
   if(!A){const z=s.zip==null?1:s.zip;sl.visible=op[0]<.3;sl.position.set(lerp(-S.W/2+.35,S.W/2-.45,z),S.H+S.t*.95+.06,0)}
   w1.visible=s.w1!=null;if(w1.visible)w1.put(s.w1);w2.visible=s.w2!=null;if(w2.visible)w2.put(s.w2);const wk=s.w2s||1;w2.scale.set(wk,1,wk);SC.w2.scale.x=wk;tp.visible=A&&!!s.tp&&!cut;mt.visible=!!s.metal;
   obj.visible=s.ob!=null;if(A){obj.position.set(.02,.9+(1-(s.ob||0))*2,0);obj.rotation.set(0,0,.1);obj.cutF.visible=obj.rim.visible=cut}
   if(lid){lid.visible=s.ld!=null;const k=s.ld||0;lid.position.set((1-sm(k,.1,.75))*(s.lx==null?1.75:s.lx),S.h+.02+(1-sm(k,.55,1))*(s.lup==null?.9:s.lup),0);lid.rotation.z=-(1-sm(k,.4,1))*.35}
   sec.visible=cut;if(cut){SC.can.visible=A&&!s.noin;SC.w1.visible=w1.visible;SC.w2.visible=w2.visible;SC.metal.visible=!!s.metal;SC.crate.visible=cr.visible;SC.lidc.visible=cr.visible&&op[0]<.02;SC.lid.visible=lid?lid.visible&&s.ld>.99:false;['can','w1','w2','metal','lid'].forEach(k=>{SC[k].position.set(in_.position.x,in_.position.y+(k==='lid'?S.h+.02:0),.002)})}
   const bd=s.bed||0,fi=s.fill||0,md=cut?1:0,key=[bd,fi,md,s.full?1:0].join();back.visible=cut&&fi>.96;back.children.forEach((c,i)=>c.visible=i<2||true);tpM.visible=!cut&&!!s.full;bdM.visible=cr.visible&&bd>.6&&!cut;
   if(key!==fk){fk=key;TG.forEach((q,i)=>{const k=q[0],on=k==='bed'?bd&&!cut&&!s.full:k==='top'?s.full&&!cut:k==='cbed'?cut&&bd:cut&&fi,v=k==='bed'||k==='cbed'?bd:k==='cut'?fi:1,o1=k==='cut'?cl((q[2]-S.t)/(S.top-S.t))*.66+rnd(i,6)*.12:rnd(i,6)*.62,e=on?cl((v-o1)/.22):0;if(!on||e<=0){O.position.set(0,-20,0);O.scale.setScalar(.001)}else{O.position.set(q[1],q[2]+Math.pow(1-e,2)*(S.H+.9-q[2]),q[3]);O.rotation.set(rnd(i,11)*6,rnd(i,12)*6,rnd(i,13)*6);O.scale.setScalar(A?.92+.2*rnd(i,14):.2+.07*rnd(i,14))}O.updateMatrix();F.setMatrixAt(i,O.matrix)});F.instanceMatrix.needsUpdate=true}};
  return Q}
 const FULL=d=>({w1:1,w2:1,tp:1,iy:SP[d].t+SP[d].bed,ob:1,ld:1,bed:1,fill:1,cut:1});

 /* 열의 이동을 나타내는 화살표. put(x,y,방향각,길이,굵기) */
 const arG=cyl(1,1,1,18),coG=new T.ConeGeometry(1,1,24);
 function heat(p){const g=G(),a=M(g,arG,heatM,0,0,0,1),b=M(g,coG,heatM,0,0,0,1);p.add(g);g.put=(x,y,an,L,r)=>{g.visible=L>.04;if(!g.visible)return;const h=Math.min(L*.55,r*3.4);a.scale.set(r,L-h,r);a.position.y=(L-h)/2;b.scale.set(r*2.2,h,r*2.2);b.position.y=L-h/2;g.position.set(x,y,.34);g.rotation.z=an-Math.PI/2};return g}
 /* 장치 하나의 화살표 묶음: side 옆으로 이동하는 정도, up 위로 이동하는 정도(0~1). 따뜻하면 밖으로, 차가우면 안으로 */
 function flow(D,d){const S=D.S,L=[0,1,2,3,4,5,6].map(()=>heat(D.g)),A=d==='A',cy=D.y0+S.h*.5;return(o,t)=>{const w=1+.05*Math.sin((t||0)/420),bx=o.bare?.62:.45;L.forEach((h,i)=>{const sd=i<4,k=sd?o.side:o.up;if(k==null||(!sd&&i===6&&k<.5)){h.put(0,0,0,0,.1);return}
   const len=(sd?lerp(.42,o.sl||1.75,k):lerp(.36,o.ul||1.5,k))*w,r=lerp(.035,.092,k);if(sd){const q=i%2?1:-1,y=(o.cy==null?cy:o.cy)+(i>1?.42:-.42),x0=(o.x0||D.r3*.62);if(A)h.put(q*x0,y,q>0?0:Math.PI,len,r);else h.put(q*((o.xo||S.W/2+S.t+.6)),y,q>0?Math.PI:0,len,r)}
   else{const x=[-.42,.42,0][i-4]*(o.ux||1),yy=o.uy==null?D.y0+S.h+.2:o.uy;if(A)h.put(x,yy,Math.PI/2+(x>0?-.12:x<0?.12:0),len,r);else h.put(x*1.4,(o.uyo||S.H+1.35),-Math.PI/2+(x>0?-.12:x<0?.12:0),len,r)}})}}

 /* ── 온도계와 초시계 ── */
 const lcd=(t,w)=>std('#FFFFFF',{map:tex(canvas(256,110,x=>{x.fillStyle='#C8D3C4';x.fillRect(0,0,256,110);x.fillStyle='#2A3230';x.font='800 66px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,60)})),roughness:.35});
 function probe(){const g=G(),b=M(g,rbox(.78,.2,1.25,.14),phy('#F1EFE8',{roughness:.45,clearcoat:.4}),0,0,0);const s=M(g,new T.PlaneGeometry(.58,.27),lcd('-- ℃'),0,.206,-.32,1);s.rotation.x=-Math.PI/2;[[-.17,'#6F8E88'],[.17,'#C9A05A']].forEach(q=>M(g,cyl(.09,.09,.06,22),std(q[1]),q[0],.22,.24,1));
  const c=new T.CatmullRomCurve3([[0,.1,-.62],[.05,.12,-1],[.55,.05,-1.05],[.8,.05,-.5],[.86,.05,.1]].map(q=>new T.Vector3(...q)));M(g,new T.TubeGeometry(c,40,.03,8),std('#3B4248',{roughness:.7}));const h=M(g,cyl(.055,.055,.4,18),std('#3B4248'),.87,.055,.28);h.rotation.x=Math.PI/2;const n=M(g,cyl(.022,.012,.75,14),steel,.87,.055,.84);n.rotation.x=Math.PI/2;contact(g,.15,.05,2.3,2.4,.36);return g}
 function watch(){const g=G(),c=M(g,cyl(.42,.42,.16,44),phy('#3D5F73',{roughness:.45,clearcoat:.4}),0,.08,0);M(g,cyl(.07,.07,.14,18),steel,0,.09,-.47).rotation.x=Math.PI/2;const s=M(g,new T.PlaneGeometry(.58,.25),lcd('00:00'),0,.166,0,1);s.rotation.x=-Math.PI/2;contact(g,.04,.04,1.35,1.3,.42);return g}
 function gloves(){const g=G();[[-.0,.0,.1],[.12,.09,-.12]].forEach(q=>{const m=M(g,rbox(.95,.1,.62,.2),std('#B9674B',{roughness:1}),q[0],q[1],q[2]);m.rotation.y=q[2]*2;});contact(g,.05,.05,1.6,1.3,.4);return g}

 /* ── 준비물 ── */
 function item(k){const g=G(),put=(o,x,y,z,ry,s)=>{o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
  if(k==='box'||k==='bag'){const D=dev(k==='box'?'A':'B');D.set({noin:1,hd:k==='box'?0:1,op:k==='box'?[2.5,3.9]:[0,0],zip:.12});put(D.g,0,0,0,.35,.46)}
  else if(k==='can'){const D=dev('A');D.set({crate:0,ld:1});put(D.g,0,0,0,0,.72)}
  else if(k==='foam'){const m=G();for(let i=0;i<3;i++){const q=M(m,rbox(1.55,.1,1.02,.03),std('#FFFFFF',{map:foamT,roughness:.9}),i*.05,.0+i*.11,-i*.06);q.rotation.y=i*.05}put(m,0,0,0,.2);contact(g,.05,.05,2.5,1.9,.42)}
  else if(k==='bubble'){const m=wrap(.36,.02,1.45,phy('#D5E7EE',{roughness:.2,transparent:true,opacity:.42,clearcoat:.6,side:DS}),phy('#EDF7FA',{roughness:.08,transparent:true,opacity:.6,clearcoat:1})),h=G();m.put(1);const m2=wrap(.24,.02,1.45,phy('#D5E7EE',{roughness:.2,transparent:true,opacity:.42,side:DS}));m.position.y=m2.position.y=-.72;h.add(m,m2);h.rotation.z=Math.PI/2;h.position.y=.42;const q=G();q.add(h);put(q,0,0,0,.2);contact(g,.04,.05,2.3,1.35,.4)}
  else if(k==='corn'||k==='cotton'){const n=k==='corn'?40:12;for(let i=0;i<n;i++){const u=i/n,L=u<.55?0:u<.85?1:2,a=i*2.4,r=(k==='corn'?.68:.55)*Math.sqrt(rnd(i,1))*(1-L*.3),m=M(g,k==='corn'?capG:cotG,k==='corn'?cornM:cotM,Math.cos(a)*r,(k==='corn'?.12+L*.19:.27+L*.36),Math.sin(a)*r);m.rotation.set(rnd(i,2)*6,rnd(i,3)*6,rnd(i,4)*6);if(k==='cotton')m.scale.setScalar(.36)}contact(g,.05,.05,2.2,1.9,.42)}
  else if(k==='tie'){const c=[];for(let i=0;i<=90;i++){const a=i/90*TAU*2.6;c.push(new T.Vector3(Math.cos(a)*(.5+.03*Math.sin(a*3)),.05+i*.0016,Math.sin(a)*.42))}c.push(new T.Vector3(-.75,.05,.35));const m=M(g,new T.TubeGeometry(new T.CatmullRomCurve3(c),180,.045,8),std('#5E7059',{roughness:.95}),-.45,0,-.4);put(tapeCase(),.62,0,-.45,.5,.8);put(scissors(),.12,.03,.42,1.1,.62)}
  else if(k==='sci')put(scissors(),0,.03,.1,-.5,.8);
  else if(k==='yam'){[[-.3,-.22,.35],[.32,.3,-.15]].forEach(q=>{const y=yam();y.rotation.set(-.5,0,Math.PI/2);const h=G();h.add(y);put(h,q[0]*.6,.36,q[1]*1.25,q[2],.86);contact(g,q[0]*.6+.05,q[1]*1.25+.05,1.9,1,.45)})}
  else if(k==='temp'){put(probe(),-.42,0,.12,.12,.82);put(watch(),.82,0,-.35,-.2,.86)}
  else if(k==='bottle')[[-.42,-.1],[.42,.12]].forEach(q=>{put(bottle(),q[0],0,q[1],0,.68);contact(g,q[0]+.06,q[1]+.05,1.15,.95,.42)});
  else if(k==='sock'){[-1,1].forEach(q=>{const s=new T.Shape();s.moveTo(-.22,-.85);s.lineTo(.22,-.85);s.lineTo(.22,.2);s.quadraticCurveTo(.24,.42,.5,.5);s.quadraticCurveTo(.86,.62,.72,.86);s.quadraticCurveTo(.6,1,.3,.96);s.quadraticCurveTo(-.24,.9,-.22,.35);s.closePath();const t=sockT.clone();t.needsUpdate=true;t.repeat.set(1.7,1.7);const m=M(g,ext(s,.2,.07),std('#FFFFFF',{map:t,roughness:1,bumpMap:t,bumpScale:3}),q<0?-.55:.25,q<0?0:.02,q*.02);m.rotation.y=q*.08;m.scale.set(.95,1,.95);const c=M(g,rbox(.5,.24,.28,.08),std('#F3EADB',{roughness:1}),(q<0?-.55:.25)+0,.0,.78);c.rotation.y=q*.08});contact(g,.05,0,2.3,2.1,.42)}
  else if(k==='yarn'){const m=std('#D9A15B',{roughness:1});M(g,sph(.6,30),std('#BE8745',{roughness:1}),0,.62,0);for(let i=0;i<34;i++){const t=M(g,new T.TorusGeometry(.6+.02*rnd(i,4),.045,8,48),m,0,.62,0);t.rotation.set(rnd(i,1)*3.1,rnd(i,2)*3.1,rnd(i,3)*3.1)}M(g,new T.TubeGeometry(new T.CatmullRomCurve3([[.3,.05,.5],[.7,.05,.62],[.95,.05,.35],[.7,.05,.1]].map(q=>new T.Vector3(...q))),30,.042,8),m);contact(g,.06,.05,1.9,1.6,.45)}
  return g}

 /* 설계도 종이: 연필 그림 */
 function plan(d){return tex(canvas(1024,720,(x,w,h)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,w,h);x.strokeStyle='#DCE5E8';x.lineWidth=1.5;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*w/20,0);x.lineTo(i*w/20,h);x.stroke()}for(let i=1;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}
   const ln=(p,k,c)=>{x.strokeStyle=c||'#4A5058';x.lineCap=x.lineJoin='round';for(let r=0;r<2;r++){x.globalAlpha=r?.45:.9;x.lineWidth=k||5;x.beginPath();p.forEach((q,i)=>{const X=q[0]+(rnd(i+r*9,3)-.5)*4,Y=q[1]+(rnd(i+r*9,4)-.5)*4;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}x.globalAlpha=1},rc=(a,b,c,e,k,co)=>ln([[a,b],[c,b],[c,e],[a,e],[a,b]],k,co),el=(X,Y,a,b,k,c)=>ln(Array.from({length:25},(q,i)=>[X+Math.cos(i/24*TAU)*a,Y+Math.sin(i/24*TAU)*b]),k,c);
   if(d==='A'){rc(262,220,762,620,7);rc(284,220,740,598,3,'#8A929A');ln([[262,250],[262,180],[380,90],[644,90],[762,180],[762,250]],6);rc(424,300,600,540,5);rc(396,316,628,540,3,'#8A929A');ln([[412,298],[612,298]],9);el(512,420,42,84,4);for(let i=0;i<34;i++){const X=305+rnd(i,1)*415,Y=300+rnd(i,2)*280;if(X>372&&X<652&&Y<560)continue;el(X,Y,15,10,3,'#8A929A')}}
   else if(d==='B'){ln([[300,210],[290,600],[330,630],[694,630],[734,600],[724,210],[300,210]],7);ln([[330,210],[700,210]],11,'#6A7480');ln([[430,200],[440,120],[584,120],[594,200]],6);ln([[462,560],[462,360],[490,300],[490,270],[534,270],[534,300],[562,360],[562,560],[462,560]],5);for(let i=0;i<8;i++)ln([[446,382+i*22],[578,372+i*22]],3,'#8A929A');for(let i=0;i<16;i++){const X=330+rnd(i,1)*370,Y=270+rnd(i,2)*320;if(X>410&&X<614)continue;el(X,Y,34,28,3,'#8A929A')}}}))}
 const paper=(p,t,w,z,q)=>{const pm=std('#FFFFFF',{map:t,roughness:.95,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.12}),m=new T.Mesh(box(w,.025,w*(q||.703)),[paperM,paperM,pm,paperM,paperM,paperM]);m.position.set(0,.03,z||0);m.castShadow=m.receiveShadow=true;p.add(m);return m};

 const camF=(n,b)=>({x:0,y:b?1.72:1.62,z:.1,w:n?2.55:3.1,h:b?2.3:2.02,pit:.3}),camC=(n,b)=>({x:0,y:b?1.9:1.55,z:0,w:n?2.35:3.1,h:b?2.45:1.98,pit:.13});
 const RM1=(p,a,b)=>sm(p,a,b);
 /* 만드는 차례 st와 그 안의 움직임 p */
 const seqA=(st,p)=>{const S=SP.A,Y=S.t+S.bed,O=[2.55,3.9];return st===1?{crate:0,w1:RM1(p,.08,.92),ld:1}:st===2?{crate:0,w1:1,w2:RM1(p,.08,.82),tp:p>.88,ld:1}:st===3?{noin:1,op:[0,0],hd:p}:st===4?{op:O,bed:cl(p/.5),w1:1,w2:1,tp:1,ld:1,iy:lerp(3.1,Y,RM1(p,.5,.95)),noin:p<.48}:st===5?{cut:1,op:[2.55,0],bed:1,fill:p,w1:1,w2:1,ld:1,iy:Y}:{op:[lerp(O[0],0,RM1(p,.74,.9)),lerp(O[1],0,RM1(p,.84,1))],bed:1,full:1,w1:1,w2:1,tp:1,iy:Y,ob:RM1(p,.08,.42),ld:cl((p-.42)/.3),lx:1.4,lup:.9}};
 const seqB=(st,p)=>{const S=SP.B,Y=S.t+S.bed,O=[2.45,3.9];return st===1?{crate:0,ob:1,w1:RM1(p,.1,.92)}:st===2?{crate:0,ob:1,w1:1,w2:RM1(p,.05,.95)}:st===3?{op:O,bed:cl(p/.5),ob:1,w1:1,w2:1,iy:lerp(3.2,Y,RM1(p,.5,.95)),noin:p<.48}:st===4?{cut:1,op:[2.45,0],bed:1,fill:p,ob:1,w1:1,w2:1,iy:Y}:{op:[lerp(O[0],0,RM1(p,.04,.34)),lerp(O[1],0,RM1(p,.12,.44))],zip:RM1(p,.48,.96),bed:1,full:1,ob:1,w1:1,w2:1,iy:Y}};

 const maker=d=>()=>{const g=G(),D=dev(d);g.add(D.g);const A=d==='A',ls=[],ln=std('#6C7480');const nm=A?[['상자',1.74,2.3],['옥수수 전분 포장재',1.2,1.72],['공기를 채운 포장재',.93,1.14],['스타이로폼 포장재',.77,.72]]:[['두꺼운 가방',1.6,2.55],['솜',1.15,1.95],['털실',.72,1.4],['수면 양말',.58,.95]];
   const tg=G();g.add(tg);nm.forEach(q=>{const x=2.72;cane(tg,[q[1],q[2],.06],[x,q[2],.06],.012,ln);M(tg,sph(.04,12),ln,q[1],q[2],.06,1);const w=q[0].length*.083+.2;ls.push(lab(tg,q[0],x+w,q[2]+.13,.06))});const cl_=lab(g,'잘라 본 모습',0,0,1.5);
   const yb=A?null:item('yarn'),th=A?null:M(g,cyl(1,1,1,10),std('#D9A15B',{roughness:1}),0,0,0,1);if(yb){yb.scale.setScalar(.85);g.add(yb)}
   const ar=curveArrow([[0,1.05,0],[0,.6,0],[0,0,0]],.05);g.add(ar);
   return{g,fit:s=>{const n=s.nar,b=A?0:1;if(s.st===(A?5:4)&&!s.still){const c=camC(n,b);if(!n){c.x=.95;c.w=3.7}c.h=b?2.5:2.2;c.y+=.1;return c}if(s.st<=2)return A?{x:0,y:1.02,z:0,w:n?2.4:3.1,h:1.38,pit:.3}:{x:n?.45:.5,y:1.18,z:0,w:n?1.9:2.8,h:1.5,pit:.26};if(s.st===(A?4:3))return{x:0,y:b?2.2:2.1,z:.1,w:n?2.7:3.3,h:b?3.3:3.2,pit:.74};return{x:0,y:b?2.1:2.05,z:.1,w:n?2.6:3.2,h:b?2.95:2.9,pit:.42}},
    pose(s,p,t){const x=A?seqA(s.st,p):seqB(s.st,p);D.set(x);const cutS=s.st===(A?5:4);tg.visible=cutS&&!s.nar&&p>.9;cl_.on=cutS&&s.nar;
     if(yb){const on=s.st===2;yb.visible=on;yb.position.set(s.nar?1.5:1.95,0,.45);yb.rotation.y=on?-p*5:0;th.visible=on&&p>.04&&p<.96;if(th.visible){const e=D.w2.end(x.w2),a=new T.Vector3(e.x,e.y,e.z),b=new T.Vector3(yb.position.x-.25,.75,.7),v=b.clone().sub(a);th.position.copy(a).addScaledVector(v,.5);th.scale.set(.05,v.length(),.05);th.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())}}
     const S=D.S;ar.visible=p>.03&&p<.97&&(A?[3,4,6]:[3]).indexOf(s.st)>=0||(!A&&s.st===1&&p<.97&&p>.03);if(ar.visible){if(!A&&s.st===1){ar.rotation.z=Math.PI;ar.position.set(1.05,.7,.2)}else{ar.rotation.z=0;ar.position.set(S.W/2+.75,s.st===3&&A?3:s.st===6?3.3:3.4,0);if(s.st===(A?4:3)&&p<.45)ar.visible=false}}}}};

 const MK={
  /* 고르기: 잘라 본 두 장치와 빈 설계도 */
  pick(){const g=G(),a=dev('A'),b=dev('B'),c=G();a.set(FULL('A'));b.set(FULL('B'));paper(c,plan(''),2.7,0);const pc=pencil();pc.rotation.set(-Math.PI/2+.04,0,.6);pc.position.set(.55,.12,.75);c.add(pc);contact(c,.05,.05,3.4,2.6,.28);g.add(a.g,b.g,c);
   const L=[lab(a.g,'군고구마를 따뜻하게',0,0,1.35,{sel:'A'}),lab(b.g,'음료수를 차갑게',0,0,1.35,{sel:'B'}),lab(c,'우리 모둠 생각대로',0,0,1.5,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:1.1,z:1.5,w:3.05,h:3.6,pit:.42}:{x:0,y:1.55,z:.3,w:7.2,h:2.35,pit:.24},pose(s,p,t){a.g.position.set(s.nar?-1.5:-4.5,0,0);b.g.position.set(s.nar?1.5:0,0,0);c.position.set(s.nar?0:4.45,0,s.nar?3.6:.5);a.g.scale.setScalar(s.nar?.68:1);b.g.scale.setScalar(s.nar?.68:1);L.forEach(l=>l.sel=s.id===l.o.sel);[[a.g,'A'],[b.g,'B'],[c,'C']].forEach(q=>{const on=s.id===q[1];q[0].position.y=on&&!RM?ease((t-s.t1)/420)*.12:on?.12:0})},live:s=>!!s.id&&performance.now()-s.t1<600,hit:[{o:a.g,sel:'A'},{o:b.g,sel:'B'},{o:c,sel:'C'}]}},
  /* 열이 이동하는 쪽 */
  flow(){const g=G(),S={};['A','B'].forEach(d=>{const D=dev(d),q=G();D.set({crate:0,ob:1,noin:0});q.add(D.g);if(d==='A'){D.g.visible=true}const f=flow(D,d);g.add(q);const l1=lab(q,d==='A'?'따뜻한 군고구마':'차가운 음료수',0,-.02,.95),l2=lab(q,d==='A'?'더 차가운 공기':'더 따뜻한 공기',2.35,2.1,0);S[d]={q,D,f,l1,l2}});
   return{g,fit:s=>({x:0,y:s.d==='A'?1.15:1.35,z:.1,w:s.nar?2.6:3.5,h:s.d==='A'?1.75:1.95,pit:.18}),live:s=>s.ok,pose(s,p,t){for(const d in S){const o=S[d];o.q.visible=d===s.d;o.l2.p.position.set(s.nar?1.75:2.45,s.nar?2.15:2,0);o.D.set({crate:0,ob:1,cut:d==='A'});o.D.set;o.f(s.ok?(d==='A'?{side:.62,up:.62,x0:.78,sl:1.35,cy:.95,uy:1.95,ul:.85}:{side:.62,up:.4,xo:2.0,sl:1.35,cy:.95,uyo:3.0,ul:.7}):{},t)}}}},
  /* 무엇으로 줄일까: co 감싸는 재료, cv 닫는 정도 */
  block(){const g=G(),S={};['A','B'].forEach(d=>{const D=dev(d);g.add(D.g);S[d]={D,f:flow(D,d)}});const cn=lab(g,'잘라 본 모습',0,0,1.6);
   return{g,fit:s=>{const b=s.d==='B';if(s.m==='co')return{x:0,y:b?1.15:1.0,z:.1,w:s.nar?2.6:3.4,h:b?1.75:1.68,pit:.2};return{x:0,y:b?2.05:1.85,z:0,w:s.nar?2.5:3.3,h:b?2.85:2.65,pit:.16}},live:s=>!!s.pick,pose(s,p,t){for(const d in S){const o=S[d],A=d==='A';o.D.g.visible=d===s.d;if(d!==s.d)continue;const Y=SP[d].t+SP[d].bed;cn.p.position.set(0,0,s.m==='co'?1.05:1.35);
     if(s.m==='co'){const v=s.pick;o.D.set({crate:0,cut:1,ob:1,ld:A?1:null,w1:!A&&v==='wrap'?1:null,w2:A&&v==='wrap'?1:null,metal:v==='metal',w2s:A?.855:1});cn.on=A||v==='wrap'||v==='metal';
      const k={none:.85,metal:.85,wrap:.12}[v];o.f(v?(A?{side:k,x0:.9,sl:1.35,cy:.95}:{side:k,xo:v==='wrap'?1.2:2.05,sl:1.35,cy:.95}):{},t)}
     else{cn.on=true;const v=s.pick,op={open:2.3,half:.62,shut:0}[v||'open'];o.D.set(Object.assign(FULL(d),{op:[op,0],ld:A?(v==='shut'?1:null):null}));const k={open:1,half:.55,shut:.08}[v];o.f(v?(A?{up:k,uy:v==='shut'?SP.A.H+.32:2.7,ul:1.35,ux:v==='half'?1.2:1}:{up:k,uyo:v==='shut'?SP.B.H+.75:SP.B.H+1.1,ul:1.5,ux:1}):{},t)}}}}},
  /* 설계도 */
  draw(){const g=G(),S={};const pc=pencil();pc.rotation.set(-Math.PI/2+.05,0,.75);pc.position.set(2.65,.13,1.2);pc.scale.setScalar(1.25);g.add(pc);contact(g,2.2,.75,2.6,1.7,.22);const j=item('foam');j.position.set(-3.45,0,-.75);j.scale.setScalar(.8);g.add(j);const sc=scissors();sc.position.set(-3.2,.03,1);sc.rotation.y=-.3;sc.scale.setScalar(.7);g.add(sc);contact(g,0,.1,6.2,4.4,.3);
   return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?2.55:4.3,h:1.9,pit:.95}),pose(s){const k=s.d+'_';for(const q in S)S[q].visible=q===k;if(!S[k])S[k]=paper(g,plan(s.d),4.7,0)}}},
  kit:()=>kitScene(id=>KIT[id],item),A:maker('A'),B:maker('B'),
  /* 시험하기: 장치에 넣은 것과 그냥 둔 것 */
  test(){const g=G(),S={};const pr=probe(),wa=watch();g.add(pr,wa);['A','B'].forEach(d=>{const q=G(),D=dev(d);D.set(Object.assign({},FULL(d),{cut:0,full:1,op:[0,0]}));D.g.position.set(-2.1,0,-.3);D.g.rotation.y=.12;q.add(D.g);const o=G();if(d==='A'){const y=yam();y.rotation.set(-.35,0,Math.PI/2);y.position.y=.52;o.add(y);M(o,lat([[0,.02],[.7,.02],[1.05,.12],[1.08,.14],[.72,.07],[0,.07]],56),phy('#F4F1EA',{roughness:.3,clearcoat:.6}));contact(o,.08,.05,2.9,2.5,.4)}else{o.add(bottle());contact(o,.08,.05,1.7,1.4,.42)}o.position.set(1.55,0,-.35);q.add(o);const l=[lab(q,'장치에 넣은 것',-2.1,0,1.75),lab(q,'그냥 둔 것',1.55,0,1.35)];g.add(q);S[d]={q,D,o,l}});
   return{g,fit:s=>({x:s.nar?0:.35,y:s.nar?1.3:1.55,z:.4,w:s.nar?3:4.6,h:s.nar?2.4:2.45,pit:.34}),pose(s){for(const d in S){const o=S[d];o.q.visible=d===(s.d||'A');o.D.g.scale.setScalar(s.nar?.72:.9);o.D.g.position.x=s.nar?-1.35:-2.0;o.o.position.x=s.nar?1.55:1.45;o.l[0].p.position.set(s.nar?-1.35:-2.0,0,s.nar?1.5:1.75);o.l[1].p.position.set(s.nar?1.55:1.45,0,s.nar?1.1:1.2);o.D.set(Object.assign({},FULL(d),{cut:0,full:1}))}pr.position.set(s.nar?-.5:3.35,0,s.nar?2.75:.1);pr.scale.setScalar(s.nar?.9:1);wa.position.set(s.nar?1.3:4.75,0,s.nar?2.6:.35)}}},
  /* 그래프 종이 */
  graph(){const g=G();const t=tex(canvas(1000,620,x=>{})),m=paper(g,t,5.2,0,.62);m.material[2]=new T.MeshBasicMaterial({map:t,toneMapped:false});m.castShadow=false;contact(g,0,.1,6.9,4.6,.3);const pr=probe();pr.position.set(3.65,0,.2);pr.scale.setScalar(.85);g.add(pr);const pc=pencil();pc.rotation.set(-Math.PI/2+.05,0,.25);pc.position.set(-3.3,.13,1.1);pc.scale.setScalar(1.15);g.add(pc);contact(g,-3.1,.1,.6,2.6,.25);let key='';
   return{g,fit:s=>({x:0,y:.1,z:s.nar?.05:.05,w:s.nar?2.7:4.2,h:1.62,pit:1.12}),pose(s){if(s.g===key)return;key=s.g;const x=t.image.getContext('2d');x.fillStyle='#FFFEFA';x.fillRect(0,0,1000,620);TM.draw(x,JSON.parse(s.g));t.needsUpdate=true}}},
  /* 고치기 전과 고친 뒤 */
  cmp(){const g=G(),S={};const la=lab(g,'고치기 전',0,0,0),lb2=lab(g,'고친 뒤',0,0,0);lb2.sel=true;
   return{g,fit:s=>s.nar?{x:0,y:1.45,z:0,w:3.4,h:2.4,pit:.16}:{x:0,y:s.d==='B'?1.95:1.9,z:0,w:5.2,h:s.d==='B'?2.75:2.7,pit:.15},live:()=>true,pose(s,p,t){for(const q in S)S[q].q.visible=q===s.d;if(!S[s.d]){const q=G(),a=dev(s.d),b=dev(s.d);q.add(a.g,b.g);g.add(q);S[s.d]={q,a,b,fa:flow(a,s.d),fb:flow(b,s.d)}}
     const o=S[s.d],A=s.d==='A',F=FULL(s.d),x=s.nar?1.68:2.75,k=s.nar?.62:1,b=Object.assign({},F);if(s.v==='gap')b.op=[.3,0];if(s.v==='layer')b.w2=null;if(s.v==='fill')b.fill=0;o.a.set(b);o.b.set(F);
     [[o.a,-1],[o.b,1]].forEach(z=>{z[0].g.position.set(z[1]*x,0,0);z[0].g.scale.setScalar(k)});const H=SP[s.d].H,sd={x0:A?1.05:null,sl:1.35,xo:A?null:SP.B.W/2+.62},hi=s.v==='gap'?{up:.62,uy:H+.0,uyo:H+1.25,ul:1.0,ux:1.4}:Object.assign({side:.62},sd),lo=s.v==='gap'?{up:.08,uy:H+.3,uyo:H+.72,ul:1.0,ux:1.4}:Object.assign({side:.1},sd);if(A&&s.v!=='gap')lo.x0=1.05;o.fa(hi,t);o.fb(lo,t);la.p.position.set(-x,0,s.nar?1.1:1.35);lb2.p.position.set(x,0,s.nar?1.1:1.35)}}},
  /* 모둠 생각대로: 쓸 만한 재료 */
  idea(){const g=G();cmat(g,11,4.9,0,.2,.006);const P=[['foam',-4.0,-.75,.95],['bubble',-2.0,-.85,.95],['corn',-.1,-.85,.95],['cotton',1.75,-.8,.95],['sock',3.85,-.75,.9],['can',-4.1,1.35,.95],['yarn',-2.4,1.45,.85],['tie',-.55,1.5,.95],['temp',1.45,1.5,.95]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]});const pg=G();paper(pg,plan(''),2.15,0);const pc=pencil();pc.rotation.set(-Math.PI/2+.04,0,.7);pc.position.set(.5,.12,.6);pg.add(pc);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.15,h:3.3,pit:.85}:{x:0,y:.35,z:.3,w:5.7,h:2.05,pit:.62},pose(s){P.forEach((q,i)=>{const[k,x,z,c]=q[1];q[0].scale.setScalar(c*(s.nar?.8:1));q[0].position.set(s.nar?((i%3)-1)*2.05:x,0,s.nar?(Math.floor(i/3)-1.5)*1.85:z)});pg.position.set(s.nar?0:3.75,0,s.nar?2.85:1.35)}}},
  one(){const g=G(),a=dev('A'),b=dev('B');g.add(a.g,b.g);return{g,fit:s=>s.id==='A'?{x:0,y:1.95,z:0,w:2.7,h:2.3,pit:.16}:{x:0,y:1.95,z:0,w:2.7,h:2.45,pit:.16},pose(s){a.set(FULL('A'));b.set(FULL('B'));a.g.visible=s.id==='A';b.g.visible=s.id==='B'}}}
 };
 return MK};
