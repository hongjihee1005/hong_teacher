/* 실 전화기 입체 장면. 단위 1 = 약 5 cm (실은 짧게 줄여 그림) */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,sph,tor,cl,ease,sm,lerp,rbox,contact,paperM,steel,cane,cmat,curveArrow,canvas,tex,lab,scissors,pencil,tapeCase,kitScene}=K;
 const PI=Math.PI,V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0);
 const cupM=std('#FAF6EC',{roughness:.86,side:T.DoubleSide}),inM=std('#F3EDDF',{roughness:.9,side:T.DoubleSide}),edgeM=std('#D8CDB6',{roughness:.9}),plM=phy('#BFD9DC',{roughness:.18,transparent:true,opacity:.5,side:T.DoubleSide,clearcoat:.6,depthWrite:false}),plR=phy('#A9CBCF',{roughness:.2,clearcoat:.6});
 const strM=std('#B5523B',{roughness:.92,side:T.DoubleSide}),clipM=phy('#3F6C99',{roughness:.3,clearcoat:.7}),woodM=std('#CFA36B',{roughness:.62}),holeM=new T.MeshBasicMaterial({color:'#3A3128'});
 const PAL=[['#D9A441','#3F7F86'],['#3F7F86','#C9694A'],['#C9694A','#D9A441']],R0=.5,R1=.715,H=1.55,rAt=y=>R0+(R1-R0)*y/H;

 /* 종이컵: 바닥이 y=0, 입구가 y=H. cut = 앞쪽을 잘라 속이 보이게(φ가 잘린 곳 가운데) */
 function cupObj(o){o=o||{};const g=G(),ma=o.pl?plM:cupM,has=o.cut!=null,len=has?2*PI-2.15:2*PI,f0=has?o.cut+1.075:0;
  const w=M(g,new T.LatheGeometry([[R0,0],[rAt(.5),.5],[rAt(1),1],[R1,H]].map(p=>new T.Vector2(p[0],p[1])),56,f0,len),ma);if(o.pl)w.castShadow=false;
  const rim=M(g,new T.TorusGeometry(R1+.015,.038,10,60,len),o.pl?plR:cupM,0,H,0);rim.rotation.set(PI/2,0,PI/2-f0-len);
  const b=M(g,new T.CircleGeometry(rAt(.1),48),o.pl?plM:inM,0,.1,0);b.rotation.x=PI/2;
  if(has)[f0,f0+len].forEach(f=>cane(g,[Math.sin(f)*R0,0,Math.cos(f)*R0],[Math.sin(f)*R1,H,Math.cos(f)*R1],.014,edgeM));
  const h=M(g,new T.CircleGeometry(.05,20),holeM,0,.092,0,1);h.rotation.x=PI/2;g.hole=h;return g}
 /* 꾸미기: 색종이 띠 하나와 붙임딱지 */
 const poly=(P,a)=>{let b=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],c=Math.cos(a),n=Math.sin(a),ex=q[0]-p[0],ey=q[1]-p[1],D=c*ey-n*ex;if(Math.abs(D)<1e-6)continue;const t=(p[0]*ey-p[1]*ex)/D,u=(p[0]*n-p[1]*c)/D;if(t>0&&u>=-1e-6&&u<=1+1e-6)b=Math.max(b,t)}return b};
 const ST=Array.from({length:10},(q,i)=>{const a=PI/2+i*PI/5,z=i%2?.075:.16;return[Math.cos(a)*z,Math.sin(a)*z]}),RF=[a=>poly(ST,a),()=>.115,a=>poly([[0,.15],[-.13,-.09],[.13,-.09]],a)];
 /* curve=1이면 컵 옆면(높이 .56 가운데)을 따라 휨 */
 const sticker=(f,curve)=>{const A=60,B=4,v=[],ix=[];for(let j=0;j<=B;j++)for(let i=0;i<A;i++){const a=PI/2+i/A*2*PI,z=f(a)*j/B,x=Math.cos(a)*z,y=Math.sin(a)*z;if(curve){const w=rAt(.56+y)+.012,q=x/w;v.push(Math.sin(q)*w,.56+y,Math.cos(q)*w)}else v.push(x,y,0)}for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*A+i,b=j*A+(i+1)%A;ix.push(a,a+A,b,b,a+A,b+A)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g},SH=RF.map(f=>sticker(f,0)),SC=RF.map(f=>sticker(f,1));
 function decoObj(i){const g=G(),c=PAL[i],bm=std(c[0],{roughness:.9,side:T.DoubleSide}),st=std(c[1],{roughness:.8,side:T.DoubleSide}),th=std('#FFFDF6',{roughness:.9,side:T.DoubleSide}),r=y=>rAt(y)+.012;
  const bd=M(g,lat([[r(1.02),1.02],[r(1.26),1.26]],56),bm),b2=M(g,lat([[r(1.12)+.006,1.12],[r(1.16)+.006,1.16]],56),th),S=[];
  for(let k=0;k<7;k++){const q=G(),m=M(q,SC[i],st);q.rotation.y=k/7*2*PI+.35;g.add(q);S.push([q,m])}
  g.set=k=>{g.visible=k>0;const b=sm(k,0,.4);bd.visible=b2.visible=b>0;bd.position.y=b2.position.y=(1-b)*.7;bd.scale.setScalar(1+.12*(1-b));b2.scale.copy(bd.scale);S.forEach((q,j)=>{const e=sm(k,.4+j*.06,.6+j*.06);q[0].visible=e>0;q[1].position.z=(1-e)*.55})};g.set(0);return g}
 function clipObj(){const g=G(),p=[],arc=(x,y,r,a0,a1)=>{for(let i=0;i<=8;i++){const a=a0+(a1-a0)*i/8;p.push(V(x+Math.cos(a)*r,y+Math.sin(a)*r,0))}};p.push(V(-.05,.13,0));arc(0,-.16,.05,PI,2*PI);arc(-.02,.25,.07,0,PI);arc(0,-.24,.09,PI,2*PI);p.push(V(.09,.17,0));M(g,new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'centripetal'),110,.017,8),clipM);const k=M(g,sph(.05,14),strM);k.scale.set(1.1,.8,1.1);g.knot=k;return g}
 /* 받침대: 손 대신 컵을 잡음 */
 function standObj(y){const g=G();M(g,rbox(.95,.13,.62,.1),woodM);cane(g,[0,.1,0],[0,y-.66,0],.055,woodM);const c=M(g,new T.TorusGeometry(.665,.05,10,36,PI),woodM,0,y,0);c.rotation.set(0,PI/2,PI);contact(g,.05,.05,1.6,1.15,.45);return g}
 /* 실: 점들을 잇는 관 */
 function rope(p,n,r){const S=7,ge=new T.BufferGeometry(),P=new Float32Array(n*S*3),N=new Float32Array(n*S*3),ix=[];for(let i=0;i<n-1;i++)for(let j=0;j<S;j++){const a=i*S+j,b=i*S+(j+1)%S;ix.push(a,b,a+S,b,b+S,a+S)}ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setAttribute('normal',new T.BufferAttribute(N,3));ge.setIndex(ix);const m=M(p,ge,strM);m.frustumCulled=false;const t=V(),a=V(),b=V();
  m.set=L=>{const e=L.length-1;for(let i=0;i<n;i++){const k=Math.min(i,e),q=L[k];t.copy(L[Math.min(k+1,e)]).sub(L[Math.max(0,k-1)]);if(t.lengthSq()<1e-9)t.set(1,0,0);t.normalize();a.set(-t.z,.001,t.x);if(a.lengthSq()<1e-3)a.set(0,0,1);a.addScaledVector(t,-a.dot(t)).normalize();b.crossVectors(t,a);for(let j=0;j<S;j++){const w=j/S*2*PI,c=Math.cos(w),s=Math.sin(w),o=(i*S+j)*3;N[o]=a.x*c+b.x*s;N[o+1]=a.y*c+b.y*s;N[o+2]=a.z*c+b.z*s;P[o]=q.x+N[o]*r;P[o+1]=q.y+N[o+1]*r;P[o+2]=q.z+N[o+2]*r}}ge.attributes.position.needsUpdate=ge.attributes.normal.needsUpdate=true};return m}
 const arcM=()=>new T.MeshBasicMaterial({color:'#1F8060',transparent:true,toneMapped:false,depthWrite:false});
 const place=(o,b,d)=>{const Z=V().crossVectors(UP,d);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(UP,d,Z));o.position.copy(b)};

 /* ── 실 전화기: 컵 n개, 실은 저마다 구멍에서 가운데 J까지 ── */
 const YC=1.72,L3N=1.85;
 function dev(n,o){o=Object.assign({l:n===3?L3N:2.2,pl:0,r:.026},o||{});const g=G(),C=[];
  for(let i=0;i<n;i++){const c=G(),full=cupObj({pl:o.pl}),half=cupObj({cut:i===1?PI-.25:.25}),de=decoObj(i),cp=clipObj(),st=standObj(YC),ar=G();c.add(full,half,de,cp);g.add(c,st);const am=[0,1,2].map(k=>{const m=M(ar,new T.TorusGeometry(.42+k*.2,.024,8,26,1.15),arcM(),0,0,0,1);m.rotation.z=PI/2-.575;return m});ar.position.y=H-.02;c.add(ar);C.push({c,full,half,de,cp,st,ar,am,rp:rope(g,44,o.r)})}
  const jk=M(g,sph(.07,16),strM),MN=26,mk=new T.InstancedMesh(cyl(.06,.06,.036,14),std('#FFFFFF',{roughness:.6}),MN*n),ob=new T.Object3D(),c0=new T.Color('#E8D9BC'),c1=new T.Color('#1F8060'),cc=new T.Color();mk.frustumCulled=false;mk.castShadow=true;g.add(mk);
  const Q={g,C,J:V(),P:[]};
  /* s: ps 당긴 정도(0 느슨~1 팽팽) · y 셋일 때 벌린 정도 · cut 속 보이게 · deco 꾸민 정도 · e[i] 클립이 바닥에서 떨어진 거리 · ext[i] 컵 안의 실 길이 · clz[i] 클립이 다가온 정도 · in3 third 셋째 컵과 실 끝 · no3 셋째 컵 없음 · m 떨림(taut loose touch off) · T 흐른 초 · quiet 떨림 안 보임 */
  Q.set=s=>{const ps=s.ps==null?1:s.ps,l=o.l,r=l*lerp(.84,1,ps),S=Math.sqrt(Math.max(0,l-r)*1.5*r),an=n===3?lerp(0,PI/6,s.y==null?ps:s.y):0,J=Q.J.set(0,YC-S,0),D=n===3?[V(-Math.cos(an),0,Math.sin(an)),V(Math.cos(an),0,Math.sin(an)),V(0,0,-1)]:[V(-1,0,0),V(1,0,0)];
   const m=s.quiet?0:s.m,TT=s.T||0,k=6.6,w=5.2,front=TT*1.9,stop=m==='touch'?(n===3?l*.55:l):m==='off'?l*.5:99,env=q=>{if(!m)return 0;let e=m==='loose'?Math.exp(-q/.28):q>stop?(m==='touch'?.03:.12):1;if(n===3&&q>l)e*=.8;return e*cl((front-q)*1.6)},wav=q=>env(q)*Math.sin(k*q-w*TT);
   for(let i=0;i<n;i++){const c=C[i],d=D[i],hid=i===2&&s.no3;c.c.visible=c.st.visible=c.rp.visible=!hid;if(hid)continue;
    const yw=s.yaw&&i<2?s.yaw:0,dq=yw?V(d.x*Math.cos(yw),0,d.z+Math.sin(yw)):d,back=i===2&&s.in3!=null?(1-s.in3)*2.6:0,R=r+back,b=V(0,YC,0).addScaledVector(d,R).addScaledVector(dq,-.1);
    place(c.c,V().copy(b).addScaledVector(d,wav(i?2*l:0)*(i?.05:-.05)),dq);c.st.position.set(b.x+dq.x*.95,0,b.z+dq.z*.95);c.st.rotation.y=Math.atan2(-dq.z,dq.x);
    const cut=!!s.cut&&i<2;c.full.visible=!cut;c.half.visible=cut;c.de.set(cut?0:s.deco||0);
    const e=s.e&&s.e[i]!=null?s.e[i]:0,ci=s.clz&&s.clz[i]!=null?s.clz[i]:1;c.cp.visible=ci>0&&cut;c.cp.position.set((1-ci)*.25,.13+e+(1-ci)*1.5,0);c.cp.rotation.set(PI/2-Math.min(1,e*3)*1.35,0,PI/2);c.cp.knot.visible=ci>.97;
    /* 실 점 */
    const tr=i===2&&s.third!=null&&s.third<1,hp=V(0,YC,0).addScaledVector(d,R),E=tr?V(hp.x+.1,hp.y-1.2,hp.z+.4).lerp(J,s.third):J,ex=s.ext&&s.ext[i]!=null?s.ext[i]:e+.03,L=[V().copy(hp).addScaledVector(dq,ex),V().copy(hp)];
    for(let u=1;u<=40;u++){const f=u/40,z=1-(1-f)*(1-f),p=V().copy(hp).lerp(E,f);if(tr){const h=1-Math.pow(1-f,2);p.x=lerp(hp.x,E.x,f);p.z=lerp(hp.z,E.z,lerp(h,f,s.third));p.y=lerp(hp.y,E.y,lerp(f*f*.6+f*.4,z,s.third))}else p.y=lerp(hp.y,E.y,z);L.push(p)}
    c.rp.set(L);const P=L.slice(1),cum=[0];for(let u=1;u<P.length;u++)cum.push(cum[u-1]+P[u].distanceTo(P[u-1]));const TL=cum[40],at=x=>{x=Math.max(0,Math.min(TL-1e-4,x));let u=1;while(u<40&&cum[u]<x)u++;const f=(x-cum[u-1])/(cum[u]-cum[u-1]||1);return[V().copy(P[u-1]).lerp(P[u],f),V().copy(P[u]).sub(P[u-1]).normalize()]};Q.P[i]=at;
    /* 띠: 실을 따라 앞뒤로 떠는 모습 */
    for(let j=0;j<MN;j++){const id=i*MN+j;if(!m){ob.position.set(0,-9,0);ob.scale.setScalar(.001)}else{const s0=(j+.6)/MN*TL,gq=i?2*l-s0*l/TL:s0*l/TL,a=at(s0+(i?-1:1)*wav(gq)*.115),ee=env(gq);ob.position.copy(a[0]);ob.quaternion.setFromUnitVectors(UP,a[1]);ob.scale.setScalar(.75+.35*ee);mk.setColorAt(id,cc.copy(c0).lerp(c1,Math.min(1,ee*1.15)))}ob.updateMatrix();mk.setMatrixAt(id,ob.matrix)}
    /* 입구의 소리 */
    const ae=!m?0:i?env(2*l):1;c.ar.visible=ae>.2;c.am.forEach((a,h)=>{const ph=((i?h/3-TT*.8:h/3+TT*.8)%1+1)%1;a.material.opacity=ae*(.35+.6*Math.pow(1-ph,1.5))})}
   mk.instanceMatrix.needsUpdate=true;if(mk.instanceColor)mk.instanceColor.needsUpdate=true;jk.visible=n===3&&!s.no3&&(s.third==null||s.third>=.98);jk.position.copy(J)};
  return Q}
 const books=(p,x,z,h)=>{const g=G(),c=['#8E5B4A','#5E7F78','#C29A52','#6C7488','#A67C5B'];for(let i=0;i<5;i++){const y=h/5,b=M(g,box(1.05-i%2*.08,y-.02,.8),std(c[i],{roughness:.75}),i%2*.03,y*(i+.5),0);b.rotation.y=(i%3-1)*.06;const pg=M(g,box(1.04-i%2*.08,y-.09,.72),paperM,i%2*.03+.03,y*(i+.5),0);pg.rotation.y=b.rotation.y}contact(g,.05,.05,1.9,1.5,.5);g.position.set(x,0,z);p.add(g);return g};

 /* ── 준비물 ── */
 const awlObj=()=>{const g=G();M(g,cyl(.028,.004,.62,14),steel,0,.31,0);M(g,cyl(.06,.05,.12,20),steel,0,.66,0);M(g,lat([[0,.7],[.09,.7],[.12,.85],[.17,1.15],[.18,1.35],[.14,1.52],[.06,1.58],[0,1.58]],32),phy('#A8623C',{roughness:.4,clearcoat:.4}));return g};
 const spool=()=>{const g=G();M(g,cyl(.4,.4,.1,40),woodM,0,.05,0);M(g,cyl(.4,.4,.1,40),woodM,0,.85,0);for(let i=0;i<15;i++){const t=M(g,tor(.3,.032),strM,0,.125+i*.047,0);t.rotation.set(PI/2+(i%2?.03:-.03),0,0)}M(g,cyl(.3,.3,.7,32),strM,0,.45,0);const h=M(g,new T.CircleGeometry(.1,24),holeM,0,.903,0,1);h.rotation.x=-PI/2;contact(g,.06,.05,1.35,1.15,.5);return g};
 const yarn=c=>{const g=G(),m=std(c,{roughness:1});M(g,sph(.5,24),m,0,.52,0);for(let i=0;i<26;i++){const t=M(g,tor(.51,.034),m,0,.52,0);t.rotation.set(rnd(i,1)*3.1,rnd(i,2)*3.1,0)}contact(g,.06,.05,1.6,1.35,.5);return g};
 const decoSet=()=>{const g=G();[['#D9A441',-.28,-.2,.12],['#3F7F86',-.12,.06,-.05],['#C9694A',.02,.32,.1]].forEach((q,i)=>{const m=M(g,box(1.25,.014,.17),std(q[0],{roughness:.9}),q[1],.02+i*.012,q[2]);m.rotation.y=q[3]});const p=G();M(p,box(.82,.016,1),paperM,0,.012,0);for(let i=0;i<6;i++){const m=M(p,SH[i%3],std(PAL[i%3][1],{roughness:.8,side:T.DoubleSide}),(i%2-.5)*.38,.024,(Math.floor(i/2)-1)*.3);m.rotation.x=-PI/2}p.position.set(.55,.05,-.05);p.rotation.y=-.22;g.add(p);contact(g,.1,.05,2.2,1.6,.35);return g};
 function item(k){const g=G(),put=(o,x,y,z,ry,s)=>{o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
  if(/^cup\d/.test(k)){const n=+k[3],L=n===1?[[0,0]]:n===2?[[-.46,.1],[.46,-.12]]:[[-.55,.28],[.55,.28],[0,-.45]];L.forEach(q=>{const c=cupObj();c.hole.visible=false;c.rotation.x=PI;put(c,q[0],H*.56+.02,q[1],0,.56);contact(g,q[0]+.05,q[1]+.04,1.25,1.1,.45)})}
  else if(k==='plas'){const c=cupObj({pl:1});c.hole.visible=false;put(c,0,.02,0,0,.6);contact(g,.05,.05,1.3,1.1,.4)}
  else if(k==='str')put(spool(),0,0,0,0,1.05);
  else if(k==='strs'){put(spool(),-.4,0,.05,0,.95);put(spool(),.52,0,.12,0,.62)}
  else if(/^clip/.test(k)){const n=+k[4];for(let i=0;i<n;i++){const c=clipObj(),q=G();c.knot.visible=false;c.rotation.x=-PI/2;c.position.y=.03;q.add(c);put(q,(i-(n-1)/2)*.55,0,i%2*.14,.3-i*.35,1.45)}contact(g,0,.04,.7*n,1.1,.3)}
  else if(k==='awl'){const a=awlObj(),q=G();a.rotation.z=-PI/2;a.position.set(-.8,.18,0);q.add(a);put(q,0,0,.1,.35);contact(g,.1,.15,2,.7,.4)}
  else if(k==='sci')put(scissors(),0,.03,.1,-.5,.8);
  else if(k==='deco')put(decoSet(),-.05,0,0,0,.95);
  else if(k==='tape')put(tapeCase(),0,0,0,-.4,1);
  else if(k==='yarn')put(yarn('#5E7F78'),0,0,0,0,.95);
  return g}
 /* 설계도 종이: 연필 그림 */
 function plan(d){return tex(canvas(1024,720,(x,w,h)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,w,h);x.strokeStyle='#DCE5E8';x.lineWidth=1.5;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*w/20,0);x.lineTo(i*w/20,h);x.stroke()}for(let i=1;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}
   const ln=(p,k)=>{x.strokeStyle='#4A5058';x.lineCap=x.lineJoin='round';for(let r=0;r<2;r++){x.globalAlpha=r?.45:.9;x.lineWidth=k||5;x.beginPath();p.forEach((q,i)=>{const X=q[0]+(rnd(i+r*9,3)-.5)*4,Y=q[1]+(rnd(i+r*9,4)-.5)*4;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}x.globalAlpha=1};
   const cup=(X,Y,a,s)=>{const c=Math.cos(a),n=Math.sin(a),q=(u,v)=>[X+(u*c-v*n)*s,Y+(u*n+v*c)*s];ln([q(0,-50),q(160,-74)],6);ln([q(160,74),q(0,50),q(0,-50)],6);ln(Array.from({length:25},(z,i)=>q(160+Math.cos(i/24*2*PI)*22,Math.sin(i/24*2*PI)*74)),5);ln([q(100,-65),q(100,65)],4);ln([q(124,-69),q(124,69)],4);[-25,25].forEach(v=>ln(Array.from({length:13},(z,i)=>q(52+Math.cos(i/12*2*PI)*13,v+Math.sin(i/12*2*PI)*13)),4))};
   if(d==='A'){cup(270,360,PI,1);cup(754,360,0,1);ln([[270,360],[754,360]],4)}
   else if(d==='B'){cup(330,450,PI-.52,.95);cup(694,450,.52,.95);cup(512,205,-PI/2,.9);ln([[330,450],[512,345],[694,450]],4);ln([[512,345],[512,205]],4)}}))}
 const paper=(p,d,w)=>{const pm=std('#FFFFFF',{map:plan(d),roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.1}),m=new T.Mesh(box(w,.025,w*.703),[paperM,paperM,pm,paperM,paperM,paperM]);m.position.y=.03;m.castShadow=m.receiveShadow=true;p.add(m);return m};
 const DV=(S,g,n,o)=>{const k=n+(o?JSON.stringify(o):'');for(const q in S)S[q].g.visible=q===k;if(!S[k]){S[k]=dev(n,o);g.add(S[k].g)}return S[k]};
 const YW=.72;
 const cam=(n,nr)=>n===3?{x:0,y:1.05,z:-.75,w:nr?3.95:4.1,h:nr?2.5:2.42,pit:.42}:{x:0,y:1.02,z:0,w:nr?4.25:4.7,h:1.68,pit:.17};
 const L3=g=>[lab(g,'말하는 쪽',0,0,0),lab(g,'듣는 쪽',0,0,0),lab(g,'듣는 쪽',0,0,0)];
 const putL=(L,d,n,on,nr)=>L.forEach((l,i)=>{l.on=on&&i<n;if(i<n){const c=d.C[i].st.position;if(i===2)l.p.position.set(c.x+1.15,YC+.35,c.z);else if(n===3&&!nr)l.p.position.set(c.x+(i?1.15:-1.15),0,c.z+.1);else l.p.position.set(c.x,0,c.z+(n===3?.8:.72))}});

 const MK={
  pick(){const g=G(),a=dev(2,{l:1.35}),b=dev(3,{l:1.3}),c=G();a.set({deco:1});b.set({deco:1});paper(c,'',2.5);const pc=pencil();pc.rotation.set(-PI/2+.04,0,.6);pc.position.set(.5,.12,.7);c.add(pc);contact(c,.05,.05,3.2,2.4,.28);g.add(a.g,b.g,c);
   const L=[lab(a.g,'둘이 쓰는 실 전화기',0,0,1.25,{sel:'A'}),lab(b.g,'셋이 쓰는 실 전화기',0,0,2.3,{sel:'B'}),lab(c,'우리 생각대로',0,0,1.35,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:.7,z:1.95,w:3.05,h:5,pit:.68}:{x:-.2,y:.5,z:.35,w:7.45,h:1.95,pit:.36},pose(s,p,t){const n=s.nar;a.g.position.set(n?0:-4.05,0,n?-3:.5);b.g.position.set(n?0:.55,0,n?2:-.2);c.position.set(n?0:4.75,0,n?5.9:.6);a.g.scale.setScalar(n?.86:.78);b.g.scale.setScalar(n?.76:.8);L.forEach(l=>l.sel=s.id===l.o.sel);L[0].p.position.set(0,n?1.0:0,n?0:1.25);[[a.g,'A'],[b.g,'B'],[c,'C']].forEach(q=>{const on=s.id===q[1];q[0].position.y=on&&!RM?ease((t-s.t1)/420)*.12:on?.12:0})},live:s=>!!s.id&&performance.now()-s.t1<600,hit:[{o:a.g,sel:'A'},{o:b.g,sel:'B'},{o:c,sel:'C'}]}},
  /* 소리가 지나가는 것 찾기 */
  where(){const g=G(),S={},L=[lab(g,'클립',0,0,0,{sel:'clip'}),lab(g,'실',0,0,0,{sel:'str'}),lab(g,'책상',0,0,0,{sel:'desk'})];
   return{g,fit:s=>cam(s.n,s.nar),pose(s){const d=DV(S,g,s.n),b3=s.n===3;d.set({ps:0,y:0,cut:1,yaw:YW,no3:0});const c=d.C[0].c.position;L[0].p.position.set(c.x+.35,c.y-.75,c.z+.3);L[1].p.position.set(0,d.J.y+(b3?-.2:.45),b3?.1:0);L[2].p.position.set(0,.02,b3?1.5:1.05);L.forEach(q=>{q.sel=s.pick===q.o.sel;q.ok=q.sel&&s.ok})}}},
  draw(){const g=G(),S={},pc=pencil();pc.rotation.set(-PI/2+.05,0,.75);pc.position.set(2.65,.13,1.2);pc.scale.setScalar(1.25);g.add(pc);contact(g,2.2,.75,2.6,1.7,.22);const c=item('cup1');c.position.set(-3.25,0,-.7);c.scale.setScalar(1.35);g.add(c);const q=spool();q.position.set(-3.3,0,1);q.scale.setScalar(.95);g.add(q);contact(g,0,.1,6.2,4.4,.3);
   return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?2.55:4.1,h:1.9,pit:.95}),pose(s){const k=s.d+'_';if(!S[k])S[k]=paper(g,s.d,4.7);for(const j in S)S[j].visible=j===k}}},
  kit:()=>kitScene(id=>KIT[id],item),
  /* 구멍 내기: 송곳이 컵마다 한 번씩 */
  hole(){const g=G(),A=[0,1,2].map(()=>{const c=cupObj(),q=G();c.rotation.x=PI;c.position.y=H+.05;q.add(c);contact(q,.08,.06,2.3,2,.45);g.add(q);return{q,c}}),mt=cmat(g,1,1,0,.2),aw=awlObj(),sh=contact(g,0,0,2,.7,.35),l=lab(g,'송곳은 선생님만 써요',0,0,0);aw.scale.setScalar(.8);g.add(aw);
   return{g,fit:s=>({x:0,y:1.22,z:.4,w:s.nar?s.n===3?3:2.6:3.6,h:2.02,pit:.56}),pose(s,p){const n=s.n,gap=n===3?1.95:2.2,Y=H-.05,X=i=>(i-(n-1)/2)*gap;mt.scale.set(n*gap+1.6,1,4);A.forEach((a,i)=>{a.q.visible=i<n;a.q.position.set(X(i),0,-.25);a.c.hole.visible=p>=(i+.5)/(n+.6)});
     const u=p*(n+.6),i=Math.min(n-1,Math.floor(u)),f=u-i,k=i===n-1?p>=1?1:sm(f,.95,1.6):0,dn=sm(f,.25,.5)-sm(f,.65,.92),px=X(i?i-1:0),x=lerp(px,X(i),sm(f,0,.25));
     aw.position.set(lerp(x,-.85,k),lerp(Y+.32-dn*.5,.2,k),lerp(-.25,1.35,k));aw.rotation.set(0,0,-PI/2*k);sh.visible=k>.6;sh.position.set(-.1,.05,1.38);l.on=p>=1;l.p.position.set(0,0,1.72)}}},
  /* 실 넣기 · 클립에 묶기: 앞쪽을 잘라 속이 보이는 컵 하나 */
  inn(){const g=G(),y=1.15,x0=.35,c=cupObj({cut:.25}),st=standObj(y),cp=clipObj(),sp=spool();const dx=V(-Math.cos(YW),0,Math.sin(YW));place(c,V(x0,y,0).addScaledVector(dx,-.1),dx);st.position.set(x0+dx.x*.85,0,dx.z*.85);st.rotation.y=Math.atan2(-dx.z,dx.x);sp.position.set(3.1,0,-.35);g.add(c,st,cp,sp);const rp=rope(g,90,.028),cb=new T.Matrix4().makeBasis(V().crossVectors(UP,dx),UP,dx);
   const cv=new T.CatmullRomCurve3([V(x0,y,0),V(x0+.45,y-.06,.02),V(x0+.95,y-.55,.12),V(x0+1.35,.1,.25),V(x0+1.9,.03,.35),V(2.6,.05,.25),V(3,.35,.02)],false,'centripetal'),OUT=cv.getSpacedPoints(70),l1=lab(g,'컵 안쪽|속이 보이게 그렸어요',x0-2.05,1.25,.6),l2=lab(g,'컵 바깥쪽',x0+1.0,1.75,0);
   return{g,fit:s=>s.nar?{x:.62,y:.95,z:0,w:2.6,h:1.75,pit:.2}:{x:.75,y:.86,z:0,w:3.1,h:1.48,pit:.2},pose(s,p){const inS=s.st==='in',ex=inS?lerp(-.42,1.12,sm(p,.1,.9)):p<.58?1.12:lerp(1.12,.03,sm(p,.6,.96)),L=[],dr=u=>.1*Math.pow(u/1.12,2);
     if(ex>0){for(let i=0;i<=16;i++){const u=ex*(1-i/16);L.push(V(x0,y-dr(u),0).addScaledVector(dx,u))}OUT.slice(1).forEach(q=>L.push(q))}else OUT.slice(Math.round(-ex/cv.getLength()*70)).forEach(q=>L.push(q));rp.set(L);
     cp.visible=!inS&&p>.02;if(cp.visible){const a=sm(p,.04,.38),e=Math.max(0,ex-.03),t=Math.min(1,e*3);const o=.05+e+(1-a)*1.7;cp.position.set(x0,y-dr(e)+(1-a)*.35,0).addScaledVector(dx,o);cp.quaternion.setFromRotationMatrix(cb);cp.rotateX(PI/2*t*.92);cp.knot.visible=p>.44}
     l1.p.position.set(...(s.nar?[x0-.75,0,1.3]:[x0-2.05,1.25,.6]))}}},
  /* 두 컵 잇기 · 셋째 컵 · 꾸미기 · 당기기 */
  dev(){const g=G(),S={},L=L3(g),kl=lab(g,'가운데에 묶어요',0,0,0);
   return{g,fit:s=>cam(s.st==='join'?2:s.n,s.nar),pose(s,p){const d=DV(S,g,s.n),n=s.n;let q;
     if(s.st==='join'){const ex=p<.34?lerp(.05,1.1,sm(p,.02,.3)):p<.64?1.1:lerp(1.1,.03,sm(p,.66,.96));q={ps:0,y:0,cut:1,yaw:YW,no3:1,ext:[.03,ex],e:[0,Math.max(0,ex-.03)],clz:[1,sm(p,.34,.56)]}}
     else if(s.st==='tie')q={ps:0,y:0,cut:1,yaw:YW,in3:sm(p,0,.3),third:sm(p,.34,.82)};
     else if(s.st==='deco')q={ps:0,y:0,yaw:YW*(1-sm(p,0,.2)),deco:sm(p,.12,1)};
     else q={ps:ease(sm(p,.08,.85)),deco:1};
     d.set(q);putL(L,d,n,s.st==='pull'&&p>.88,s.nar);kl.on=s.st==='tie'&&p>.85;kl.p.position.set(0,d.J.y-.28,.1)}}},
  /* 떨림이 전해지는 모습 */
  run(){const g=G(),S={},L=L3(g),tl=lab(g,'살짝 잡는 곳',0,0,0),ag=G();ag.add(curveArrow([[0,1.05,0],[0,.6,0],[0,.13,0]],.045),curveArrow([[0,-1.0,0],[0,-.55,0],[0,-.13,0]],.045));g.add(ag);
   return{g,fit:s=>{const c=cam(s.n,s.nar);if(s.nar&&s.n===2)c.w=4.75;return c},pose(s,p){const d=DV(S,g,s.n),n=s.n;d.set({ps:s.m==='loose'?0:1,y:1,deco:1,m:s.m,quiet:s.q,T:3+p*(s.ms||12000)/1000});putL(L,d,n,true,s.nar);
     const on=s.m==='touch';ag.visible=tl.on=on;if(on){const q=n===3?d.P[0](L3N*.55)[0]:d.J;ag.position.copy(q);tl.p.position.set(q.x,q.y-1.12,q.z+.05)}}}},
  /* 나란히 견주기 */
  cmp(){const g=G(),S={},mk=t=>t.map(q=>lab(g,q,0,0,0)),LB={tight:mk(['느슨할 때','팽팽할 때']),fix:mk(['바꾸기 전','바꾼 뒤']),str:mk(['짧은 실','긴 실']),cup:mk(['종이컵','플라스틱 컵']),ask:[lab(g,'느슨하게',0,0,0,{sel:'loo'}),lab(g,'팽팽하게',0,0,0,{sel:'tau'})]};
   return{g,fit:s=>s.nar?{x:0,y:.75,z:.6,w:s.n===3?2.7:3.15,h:s.n===3?3.9:3.4,pit:s.n===3?.66:.6}:s.n===3?{x:0,y:.6,z:-.1,w:6,h:1.75,pit:.46}:{x:0,y:.72,z:.1,w:5.9,h:1.35,pit:.2},
    pose(s,p){const k=s.v+s.n;if(!S[k]){const q=G(),o=s.v==='str'?[{l:1.25},{l:2.2}]:s.v==='cup'?[{l:1.8},{l:1.8,pl:1}]:[{l:2.1},{l:2.1}],a=dev(s.n,o[0]),b=dev(s.n,o[1]);q.add(a.g,b.g);g.add(q);if(s.v==='off')books(a.g,s.n===3?-.91:-1.05,s.n===3?.52:0,YC+.015);S[k]={g:q,a,b}}for(const q in S)S[q].g.visible=q===k;
     const o=S[k],T0=3+p*(s.ms||12000)/1000,sc=s.nar?s.n===3?.62:.72:s.n===3?.58:.62,qt=s.q;o.a.set({ps:s.v==='tight'?0:1,y:1,deco:1,m:s.v==='tight'?'loose':'off',quiet:qt,T:T0});o.b.set({ps:1,y:1,deco:1,m:'taut',quiet:qt,T:T0});[o.a,o.b].forEach((d,i)=>{d.g.scale.setScalar(sc);d.g.position.set(s.nar?0:i?2.8:-2.8,0,s.nar?s.n===3?(i?3.1:-1.9):(i?2.35:-1.55):0)});
     const key=s.ask?'ask':qt?s.v:'fix';for(const q in LB)LB[q].forEach((l,i)=>{l.on=q===key;const d=i?o.b:o.a;if(s.nar&&s.n===3)l.p.position.set(-1.75,1.25,d.g.position.z-1.05);else l.p.position.set(d.g.position.x,0,d.g.position.z+(s.n===3?1.55:.85));l.sel=s.ask?s.pick===l.o.sel:key==='fix'&&i===1})},hitOf:s=>s.ask?[{o:S[s.v+s.n].a.g,sel:'loo'},{o:S[s.v+s.n].b.g,sel:'tau'}]:[]}},
  idea(){const g=G();const mt=cmat(g,10.6,4.7,0,.2,.006),P=[['cup2',-3.7,-.75,1.05],['plas',-1.85,-.75,1.15],['str',-.25,-.75,1.05],['yarn',1.45,-.75,1.05],['clip3',3.5,-.7,1.05],['tape',-3.7,1.35,1.1],['sci',-2,1.35,1],['deco',.2,1.35,1.15]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]}),pg=G();paper(pg,'',2.2);const pc=pencil();pc.rotation.set(-PI/2+.04,0,.7);pc.position.set(.5,.12,.6);pg.add(pc);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.05,h:3.1,pit:.85}:{x:0,y:.35,z:.3,w:5.6,h:2.0,pit:.62},pose(s){mt.scale.set(s.nar?.62:1,1,s.nar?1.45:1);P.forEach((q,i)=>{const[k,x,z,c]=q[1];q[0].scale.setScalar(c*(s.nar?.85:1));q[0].position.set(s.nar?((i%3)-1)*2.05:x,0,s.nar?(Math.floor(i/3)-1)*2-.4:z)});pg.position.set(s.nar?1.7:3.3,0,s.nar?1.75:1.3)}}},
  one(){const g=G(),S={};return{g,fit:s=>s.n===3?{x:0,y:1.0,z:-.3,w:3.7,h:2.3,pit:.5}:{x:0,y:1.05,z:0,w:3.35,h:1.6,pit:.22},pose(s){DV(S,g,s.n,{l:s.n===3?1.9:1.5}).set({deco:1})}}}
 };
 return MK};
