/* 거울 한 판 · 간이 프로젝터 입체 장면. 단위 1 = 5 cm */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,sph,tor,cl,ease,sm,lerp,ext,rbox,contact,paperM,steel,cane,sheet,cmat,curveArrow,canvas,tex,FF,lab,scissors,smallBox,pencil,tapeCase,kitScene,rshape}=K,W=WET(K);
 const PI=Math.PI,D2=PI/180,R=1.6,ML=3,MH=2.35;
 const dk=()=>typeof isDark==='function'&&isDark();

 /* ── 한 조각 그림 천(가운데 위 = 뾰족한 끝). q: 0~1 그리는 정도 ── */
 const SZ=1024,US=2.1;/* 천 한 변 = 2.1 단위 */
 function sliceTex(){const c=canvas(SZ,SZ,()=>{}),t=new T.CanvasTexture(c);t.anisotropy=8;const t2=new T.CanvasTexture(c);t2.anisotropy=8;t2.colorSpace=T.SRGBColorSpace;let key='';
  return{raw:t,lit:t2,set(art,q){q=q==null?1:Math.round(q*60)/60;const k=art+q;if(k===key)return;key=k;const x=c.getContext('2d'),z=SZ/US*R/100;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,SZ,SZ);x.translate(SZ/2,SZ*.05);x.scale(z,z);const P=new Path2D(GL.sec(100)),L=GL.ART[art];x.save();x.clip(P);
    const f=cl((q-.42)/.55);if(f<1){x.beginPath();for(let i=0;i<=26;i++){const a=-.62+1.24*i/26,rr=f*122*(1+.05*Math.sin(i*2.7)+.03*Math.sin(i*5.1));x[i?'lineTo':'moveTo'](Math.sin(a)*rr,Math.cos(a)*rr)}x.lineTo(0,-2);x.clip()}if(f>0)GL.put(x,L);
    if(q>=.42)for(let i=0;i<70;i++){x.strokeStyle='rgba(255,255,255,'+(.05+rnd(i,3)*.07)*cl(f)+')';x.lineWidth=.8+rnd(i,4);const X=-70+i*2.1;x.beginPath();x.moveTo(X+18,0);x.lineTo(X-18+rnd(i,5)*4,104);x.stroke()}
    x.restore();const ln=200+104.72;x.strokeStyle='#5F4630';x.lineWidth=1.9;x.lineJoin=x.lineCap='round';x.setLineDash([ln*cl(q/.4),999]);if(q>0)x.stroke(P);x.setLineDash([]);t.needsUpdate=t2.needsUpdate=true}}}
 /* 연필이 지나는 자리(0~1): 뾰족한 끝 → 왼쪽 → 둥근 쪽 → 오른쪽 */
 const along=k=>{const s=cl(k)*304.72;let x,y;if(s<100){x=-s*.5;y=s*.866}else if(s<204.72){const a=-PI/6+(s-100)/100;x=100*Math.sin(a);y=100*Math.cos(a)}else{const u=(304.72-s);x=u*.5;y=u*.866}return[x*R/100,y*R/100]};

 /* ── 거울: 눈에서 나온 길을 거울마다 접어서 책상 위 어디를 보는지 셈함(비친 횟수만큼 뒤집힘) ── */
 const VS='varying vec3 vL;uniform mat4 uInv;void main(){vec4 w=modelMatrix*vec4(position,1.);vL=(uInv*w).xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
 const FS=`precision highp float;varying vec3 vL;uniform vec3 uCam,uPap,uWood,uWall;uniform float uTh,uOff,uL,uH,uB;uniform vec4 uP;uniform sampler2D uT;
 const float PI=3.14159265;float cr(vec2 a,vec2 b){return a.x*b.y-a.y*b.x;}
 void main(){vec3 D=normalize(vL-uCam);vec3 col=uWall;float n=1.;
  if(D.y<-.002){vec3 H=vL+D*(vL.y/-D.y);float r=length(H.xz),pc=atan(uCam.x,uCam.z),d=atan(H.x,H.z)-pc;d=mod(d+PI,2.*PI)-PI;float az=pc+d,k=az/uTh+.5,fl=floor(k),f=fract(k);n=max(1.,abs(fl));if(mod(fl,2.)>.5)f=1.-f;float a=(f-.5)*uTh;vec2 q=vec2(sin(a),cos(a))*r;
   vec2 g=fract(q*vec2(.0,1.8));col=uWood*(.95+.05*step(.03,g.y));
   if(q.x>uP.x&&q.x<uP.y&&q.y>uP.z&&q.y<uP.w)col=uPap*(1.-.10*smoothstep(1.4,.0,r)*.8);
   vec2 u=vec2(q.x/2.1+.5,1.-((q.y-uOff)/2.1+.05));if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 t=texture2D(uT,u);col=mix(col,t.rgb,t.a);}
   float e=r*sin(min(f,1.-f)*uTh);if(r<uL&&fl!=0.)col*=mix(.62,1.,smoothstep(.0,.022,e));
   for(int i=0;i<5;i++){float s=sign(d),j=float(i)+.5+1.;if(j>abs(fl)-.4)break;float b=s*j*uTh;vec2 v=vec2(sin(b),cos(b));float dn=cr(D.xz,v);if(abs(dn)<1e-4)continue;float t=-cr(vL.xz,v)/dn;if(t<0.)continue;vec3 X=vL+D*t;float rr=dot(X.xz,v);if(X.y>0.&&X.y<uH&&abs(rr-uL)<.022){col=vec3(.52,.58,.60);break;}}}
  col*=pow(.955,n)*vec3(.965,.99,.985);col=mix(col,vec3(1.),.05*smoothstep(uH*.3,uH,vL.y));gl_FragColor=vec4(col*uB,1.);}`;
 const cv=c=>{const q=new T.Color(c);q.convertLinearToSRGB();return new T.Vector3(q.r,q.g,q.b)};
 const backM=std('#77868E',{roughness:.7}),edgeM=phy('#BFD0D4',{roughness:.2,clearcoat:.6}),tapeM=phy('#EFE6C8',{transparent:true,opacity:.62,roughness:.25,clearcoat:.5,side:T.DoubleSide});
 /* 도화지 + 한 조각 */
 const PB=[-2.75,2.75,-1.35,2.65];
 function paperS(p,S){const m=new T.Mesh(box(PB[1]-PB[0],.02,PB[3]-PB[2]),paperM);m.position.set(0,.012,(PB[2]+PB[3])/2);m.castShadow=m.receiveShadow=true;p.add(m);contact(p,.05,(PB[2]+PB[3])/2+.05,6.6,5,.26);
  const s=M(p,new T.PlaneGeometry(US,US),new T.MeshBasicMaterial({map:S.lit,transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}),0,.026,US/2-US*.05,1);s.rotation.x=-PI/2;s.receiveShadow=true;return{m,s}}
 function devA(){const g=G(),S=sliceTex(),pp=paperS(g,S),mg=G();g.add(mg);const U={uInv:{value:new T.Matrix4()},uCam:{value:new T.Vector3()},uPap:{value:cv('#F4F0E6')},uWood:{value:cv('#DDBE92')},uWall:{value:cv('#EFE7D9')},uTh:{value:1},uOff:{value:0},uL:{value:ML},uH:{value:MH},uB:{value:1},uP:{value:new T.Vector4(...PB)},uT:{value:S.raw}};
  const fm=new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,toneMapped:false}),fg=new T.PlaneGeometry(ML-.05,MH-.05);
  const ms=[1,-1].map(s=>{const q=G(),b=M(q,box(.06,MH,ML),[backM,backM,edgeM,edgeM,edgeM,edgeM],s*.035,MH/2,ML/2);b.castShadow=false;const f=M(q,fg,fm,0,MH/2,ML/2,1);f.rotation.y=PI/2;f.position.x=-.002*s;f.onBeforeRender=(r,sc,cam)=>{g.updateWorldMatrix(true,false);U.uInv.value.copy(g.matrixWorld).invert();U.uCam.value.setFromMatrixPosition(cam.matrixWorld).applyMatrix4(U.uInv.value)};mg.add(q);return q});
  const tp=M(mg,new T.CylinderGeometry(.085,.085,MH*.94,18,1,true),tapeM,0,MH/2,-.03,1);const cs=[1,-1].map(s=>{const c=contact(g,0,0,.9,ML*1.15,.3,.03);return c});
  /* s: art · q 그린 정도 · th 거울 사이(도) · off 뾰족한 끝이 어긋난 만큼 · lift 든 높이 · mir 거울 보임 */
  const Q={g,mg,S,pp,U};Q.set=s=>{S.set(s.art||'pizza',s.q);const th=(s.th||60)*D2,o=s.off||0;pp.s.position.z=US/2-US*.05+o;U.uTh.value=th;U.uOff.value=o;U.uB.value=s.b||1;const d=dk();U.uPap.value.copy(cv(d?'#EFEAE0':'#F6F2E9'));U.uWood.value.copy(cv(d?'#8A6F50':'#E3C79C'));U.uWall.value.copy(cv(d?'#4A4038':'#EFE7D9'));
   mg.visible=s.mir!==0;mg.position.y=.03+(s.lift||0);ms[0].rotation.y=th/2;ms[1].rotation.y=-th/2;cs.forEach((c,i)=>{const b=(i?-1:1)*(th/2+.06);c.visible=mg.visible;c.rotation.z=b;c.position.set(Math.sin(b)*ML/2,.03,Math.cos(b)*ML/2);c.material.opacity=.3*(1-cl((s.lift||0)/1.6)*.8)})};
  return Q}

 /* ── 비출 그림과 흐린 정도 ── */
 const picT={};const picTex=k=>{if(!picT[k]){const c=canvas(1040,480,x=>{x.scale(8,8);GL.put(x,GL.PIC[k])});const a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;a.anisotropy=8;const b=new T.CanvasTexture(c);b.generateMipmaps=true;b.minFilter=T.LinearMipmapLinearFilter;picT[k]={lit:a,raw:b}}return picT[k]};
 const PW=2.6,PH=1.2,EX=1.5;/* 화면 13×6 cm, 비친 그림 둘레 여유 */
 const imgM=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uT:{value:null},uR:{value:new T.Vector2()},uF:{value:0},uK:{value:1},uA:{value:.2}},vertexShader:'varying vec2 u;void main(){u=(uv-.5)*'+EX.toFixed(1)+'+.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'precision highp float;varying vec2 u;uniform sampler2D uT;uniform vec2 uR;uniform float uF,uK,uA;vec4 g(vec2 p){vec2 e=smoothstep(vec2(-.002,-.004),vec2(.002,.004),min(p,1.-p));p=clamp(p,.002,.998);if(uF<.5)p.y=1.-p.y;else p.x=1.-p.x;return vec4(texture2D(uT,p,log2(max(1.,uR.x*150.))).rgb,1.)*e.x*e.y;}void main(){vec4 c=vec4(0.);for(int i=0;i<56;i++){float r=sqrt((float(i)+.5)/56.),a=float(i)*2.39996;c+=g(u+uR*r*vec2(cos(a),sin(a)));}c/=56.;float m=c.a*uK;gl_FragColor=vec4(c.rgb/max(c.a,.001)*1.02,m/(m+uA));}'});
 /* 화면 전체를 어둡게(교실 불을 끈 느낌). x0: 여기부터 오른쪽만 */
 function dim(p){const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{uD:{value:0},uX:{value:-2}},vertexShader:'varying float x;void main(){x=position.x;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying float x;uniform float uD,uX;void main(){gl_FragColor=vec4(.045,.05,.085,uD*smoothstep(uX,uX+.02,x));}'}));m.frustumCulled=false;m.renderOrder=60;p.add(m);return(d,x0)=>{m.visible=d>.01;const c=document.documentElement.classList;c.toggle('gl-night',d>.3&&x0==null);c.toggle('gl-half',d>.3&&x0!=null);m.material.uniforms.uD.value=d;m.material.uniforms.uX.value=x0==null?-2:x0}}

 /* ── 어두운 종이 상자 · 렌즈 · 스마트 기기 ── */
 const HC=1.7,BL=4,BW=3.5,BH=3.35,LR=.5,cardM=std('#4A4F57',{roughness:.94}),cardI=std('#33373D',{roughness:.97}),lensM=phy('#D5E8EC',{transparent:true,opacity:.5,roughness:.03,clearcoat:1,envMapIntensity:2,side:T.DoubleSide,depthWrite:false});
 function lens(p,r,k){const n=14,a=[],h=.16*(k||1);for(let i=0;i<=n;i++){const x=r*i/n;a.push([x,h*(1-Math.pow(x/r,2))+.012])}for(let i=n;i>=0;i--){const x=r*i/n;a.push([x,-h*(1-Math.pow(x/r,2))-.012])}const m=M(p,lat(a.map(q=>[Math.max(.0001,q[0]),q[1]]),56),lensM);m.castShadow=false;m.renderOrder=6;const rm=M(p,tor(r,.034),phy('#6F929C',{roughness:.2,clearcoat:.6}),0,0,0,1);rm.rotation.x=PI/2;return m}
 const holeG=(()=>{const s=new T.Shape();s.moveTo(-BW/2,0);s.lineTo(BW/2,0);s.lineTo(BW/2,BH);s.lineTo(-BW/2,BH);s.closePath();const h=new T.Path();h.absarc(0,HC,LR*.9,0,PI*2,true);s.holes.push(h);const e=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false,curveSegments:40});e.rotateY(PI/2);return e})();
 const halfG=(()=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(BW/2,0);s.lineTo(BW/2,BH);s.lineTo(0,BH);s.lineTo(0,HC+LR*.9);s.absarc(0,HC,LR*.9,PI/2,-PI/2,true);s.lineTo(0,0);const e=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false,curveSegments:40});e.rotateY(PI/2);return e})();
 function phone(p,k){const g=G(),b=M(g,rbox(3,.16,1.52,.14),phy('#22262C',{roughness:.35,clearcoat:.6}),0,0,0);const sc=M(g,new T.PlaneGeometry(PW,PH),new T.MeshBasicMaterial({map:picTex(k||'boat').lit,toneMapped:false,transparent:true}),0,.166,0,1);sc.renderOrder=71;sc.rotation.x=-PI/2;p.add(g);g.pic=q=>{sc.material.map=picTex(q).lit};g.scr=sc;return g}
 function board(p){const g=G(),b=M(g,box(.07,4.15,7.8),std('#FBFAF6',{roughness:.95}),.035,2.12,0);[-2.6,2.6].forEach(z=>{const f=M(g,box(1.3,.34,.09),std('#D9C39B',{roughness:.9}),.2,.17,z);});contact(g,.15,0,1.9,8.6,.4);const im=new T.Mesh(new T.PlaneGeometry(1,1),imgM());im.rotation.y=-PI/2;im.position.set(-.03,HC,0);im.renderOrder=70;g.add(im);p.add(g);
  /* D 렌즈와 도화지 사이(cm) */
  g.show=(D,pic,o)=>{o=o||{};const q=GL.proj(D),u=im.material.uniforms,w=PW*q.m,h=PH*q.m;im.visible=(o.k==null?1:o.k)>.01;im.scale.set(w*EX,h*EX,1);u.uT.value=picTex(pic).raw;u.uR.value.set(q.blur/5/2/w,q.blur/5/2/h);u.uF.value=o.flip?1:0;u.uK.value=(o.k==null?1:o.k)*Math.pow(2/q.m,1.2);u.uA.value=o.amb==null?.12:o.amb};return g}
 function devB(){const g=G(),bx=G();g.add(bx);const wl=(w,h,d,x,y,z,m)=>M(bx,box(w,h,d),m||[cardM,cardI,cardM,cardM,cardM,cardM],x,y,z);
  wl(BL,.06,BW,-BL/2,.03,0,cardI);wl(.07,BH,BW,-BL+.035,BH/2,0,[cardI,cardM,cardM,cardM,cardM,cardM]);const far=wl(BL,BH,.07,-BL/2,BH/2,-BW/2+.035,[cardM,cardM,cardM,cardM,cardI,cardM]),near=wl(BL,BH,.07,-BL/2,BH/2,BW/2-.035,[cardM,cardM,cardM,cardM,cardM,cardI]);
  const fr=M(bx,holeG,cardM,-.07,0,0),plain=wl(.07,BH,BW,-.035,BH/2,0,[cardM,cardI,cardM,cardM,cardM,cardM]);
  const pg=M(bx,cyl(LR*.9,LR*.9,.07,40),cardM,0,HC,0);pg.rotation.z=PI/2;const rg=M(bx,tor(LR*.9,.012),std('#E9E4D8'),.01,HC,0,1);rg.rotation.y=PI/2;
  const lg=G();lens(lg,LR);lg.rotation.z=PI/2;bx.add(lg);const tp=[0,1,2,3].map(i=>{const m=M(bx,box(.012,.2,.42),tapeM,.045,HC+Math.sin(i*PI/2+PI/4)*LR*1.04,Math.cos(i*PI/2+PI/4)*LR*1.04,1);m.rotation.x=-(i*PI/2+PI/4)+PI/2;return m});
  const ph=G(),pb=phone(ph);pb.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(1,0,0),new T.Vector3(0,-1,0)));const st=M(bx,box(.75,HC-.78,2.2),std('#B9905C',{roughness:.92}),-3.2,(HC-.78)/2+.05,0);bx.add(ph);
  const ld=G();M(ld,box(BL+.14,.07,BW+.14),cardM,-BL/2,0,0);[[-BL/2,-.16,BW/2+.05,BL+.14,.3,.06],[-BL/2,-.16,-BW/2-.05,BL+.14,.3,.06],[.05,-.16,0,.06,.3,BW+.14],[-BL-.05,-.16,0,.06,.3,BW+.14]].forEach(q=>M(ld,box(q[3],q[4],q[5]),cardM,q[0],q[1],q[2]));bx.add(ld);
  const cs=contact(g,-BL/2+.15,.1,BL*1.6,BW*1.55,.5),bd=board(g);
  /* s: hole 0~1 · len 0~1 · ph 0~1 · lid 0~1(null 없음) · D 도화지(null 없음) · pic · flip · k 밝기 · amb 둘레 빛 · cut 앞 옆면 떼기 */
  const nm=near.material,cT=phy('#6C737D',{transparent:true,opacity:.2,roughness:.5,depthWrite:false});const Q={g,bx,ph,lg,ld,bd,near};Q.set=s=>{const h=s.hole==null?1:s.hole;plain.visible=h<.5;fr.visible=pg.visible=h>=.5;rg.visible=h>.05&&h<.98;rg.scale.setScalar(lerp(1.35,1,sm(h,.05,.4)));if(h>=.5){const u=(h-.5)*2;pg.visible=u<1;pg.position.set(ease(u)*1.5,lerp(HC,.1,u*u),0);pg.rotation.z=PI/2+u*1.4}
   lg.visible=s.len>0;if(s.len>0){const k=ease(s.len);lg.position.set(lerp(1.9,.03,k),HC,0)}tp.forEach((q,i)=>{q.visible=s.len>=1||s.len>.82+i*.04});
   ph.visible=st.visible=s.ph>0;if(s.ph>0){const k=ease(s.ph);ph.position.set(-3.16,HC+(1-k)*1.7,0);pb.pic(s.pic||'boat');ph.rotation.set(s.flip?PI:0,0,0)}
   ld.visible=s.lid!=null;if(ld.visible){const k=ease(s.lid);ld.position.set(0,BH+.04+(1-k)*.95,0)}near.visible=!s.cut;fr.geometry=s.cut?halfG:holeG;if(s.cut)tp.forEach(q=>q.visible=false);near.material=s.see?cT:nm;near.castShadow=!s.see;near.renderOrder=s.see?80:0;
   bd.visible=s.D!=null;if(bd.visible){bd.position.x=s.D/5;bd.show(s.D,s.pic||'boat',{flip:s.flip,k:s.k,amb:s.amb})}};
  return Q}

 /* ── 준비물 ── */
 /* 눕혀 놓은 거울 앞면: 천장의 밝은 빛이 비스듬히 비침 */
 const mirFace=new T.MeshBasicMaterial({toneMapped:false,map:tex(canvas(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);[[0,'#9FB9C2'],[.28,'#C9DCE1'],[.36,'#F4FAFB'],[.47,'#F7FCFD'],[.5,'#BFD4DA'],[.62,'#B2CAD1'],[.66,'#E6F1F3'],[.7,'#B5CCD3'],[1,'#8FABB5']].forEach(q=>g.addColorStop(q[0],q[1]));x.fillStyle=g;x.fillRect(0,0,w,h)}))});
 function item(k){const g=G(),put=(o,x,y,z,ry,s)=>{o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
  if(k==='paper'||k==='white'){[[.05,-.04,.06],[0,.02,-.02]].forEach((q,i)=>{const m=sheet(g,2,1.42,q[0],q[1],q[2]);m.position.y=.02+i*.022});contact(g,.05,.05,2.8,2.1,.35)}
  else if(k==='color'){['#C9503C','#E9AE3C','#5E9A52','#3F7FB2','#8A5A3A'].forEach((c,i)=>{const p=G();M(p,cyl(.075,.075,1.5,6),phy(c,{roughness:.45,clearcoat:.3}),0,.09,0).rotation.z=PI/2;const w=M(p,cyl(.012,.072,.26,14),std('#EBD2A8'),.88,.09,0);w.rotation.z=-PI/2;const t=M(p,cyl(.004,.022,.08,10),std(c),1.0,.09,0);t.rotation.z=-PI/2;put(p,-.1+(i%2)*.1,0,-.46+i*.23,(rnd(i,2)-.5)*.16)});contact(g,0,.04,2.6,1.7,.35)}
  else if(k==='mirror'){[[-.34,-.16,.1],[.32,.16,-.12]].forEach((q,i)=>{const p=G();M(p,box(1.15,.05,1.35),edgeM,0,.03,0);const f=M(p,new T.PlaneGeometry(1.09,1.29),mirFace,0,.057,0,1);f.rotation.x=-PI/2;put(p,q[0],i*.055,q[1],q[2])});contact(g,.04,.05,2.6,2.2,.42)}
  else if(k==='tape')put(tapeR(),0,0,0,.5);
  else if(k==='form'){sheet(g,1.3,1.8,0,0,.08);const m=M(g,new T.PlaneGeometry(1.24,1.74),std('#FFFFFF',{map:formT(),roughness:.95}),0,.026,0,1);m.rotation.set(-PI/2,0,.08);contact(g,.05,.05,2,2.5,.32)}
  else if(k==='box'){const d=devB();d.set({len:0,ph:0});d.g.children.forEach(()=>0);put(d.g,.75,0,.1,-.62,.44)}
  else if(k==='lens'){const h=G();lens(h,.52,1.1);const p=G();p.add(h);h.rotation.x=.0;put(p,0,.2,0);contact(g,.05,.04,1.6,1.3,.35)}
  else if(k==='phone'){const p=phone(g);p.scale.setScalar(.66);p.rotation.y=.12;contact(g,.04,.05,2.7,1.6,.45)}
  else if(k==='sci')put(scissors(),0,.03,.1,-.5,.8);
  return g}
 function tapeR(){const g=G(),r=M(g,lat([[.36,-.2],[.62,-.2],[.62,.2],[.36,.2],[.36,-.2]],56),phy('#E7DDB8',{roughness:.22,clearcoat:.7,transparent:true,opacity:.93}),0,.2,0);M(g,lat([[.31,-.21],[.37,-.21],[.37,.21],[.31,.21],[.31,-.21]],48),std('#C9A97A',{roughness:.9}),0,.2,0);M(g,box(.62,.012,.38),tapeM,.62,.02,.42,1).rotation.y=-.5;contact(g,.05,.05,1.9,1.7,.42);return g}
 let fT=null;const formT=()=>fT||(fT=tex(canvas(496,696,x=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,496,696);x.fillStyle='#2B3442';x.fillRect(40,48,150,14);[[150,130],[346,130],[150,410],[346,410]].forEach((q,i)=>{x.save();x.translate(q[0],q[1]);x.scale(1.75,1.75);x.strokeStyle='#4A5058';x.lineWidth=2;x.stroke(new Path2D(GL.sec(100)));x.restore()})})));

 /* 빈 설계도 */
 const blank=()=>tex(canvas(1024,720,(x,w,h)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,w,h);x.strokeStyle='#DCE5E8';x.lineWidth=1.5;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*w/20,0);x.lineTo(i*w/20,h);x.stroke()}for(let i=1;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}}));
 let bT=null;const plan=(p,w)=>{bT=bT||blank();const m=new T.Mesh(box(w,.025,w*.703),[paperM,paperM,std('#FFFFFF',{map:bT,roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.1}),paperM,paperM,paperM]);m.position.y=.03;m.castShadow=m.receiveShadow=true;p.add(m);return m};
 const pcl=(p,x,z,a,s)=>{const q=pencil();q.rotation.set(-PI/2+.05,0,a);q.position.set(x,.12,z);q.scale.setScalar(s||1);p.add(q);return q};
 const PSI=.62;/* 상자가 도화지를 보는 방향 */

 const setB=(g,n)=>{g.rotation.y=n?.92:PSI;g.position.set(n?-1.5:-2.1,0,n?1.9:1.1)};
 const MK={
  pick(){const g=G(),a=devA(),b=devB(),bg=G(),c=G();a.set({th:60});b.set({len:1,ph:1,lid:1,D:30,k:1,amb:.75});b.g.rotation.y=PSI;bg.add(b.g);plan(c,2.7);pcl(c,.6,.8,.6);contact(c,.05,.05,3.3,2.5,.28);g.add(a.g,bg,c);
   const L=[lab(a.g,'거울로 피자 한 판',0,0,2.75,{sel:'A'}),lab(bg,'볼록 렌즈로 간이 프로젝터',.2,0,4.2,{sel:'B'}),lab(c,'우리 모둠 생각대로',0,0,1.35,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:.5,z:.75,w:3.15,h:3.7,pit:.72}:{x:0,y:1.05,z:.4,w:7.3,h:2.3,pit:.46},pose(s,p,t){a.g.position.set(s.nar?-1.5:-4.7,0,s.nar?-2.3:-.4);a.g.scale.setScalar(s.nar?.56:.82);bg.position.set(s.nar?-.2:.25,0,s.nar?3.1:.45);bg.scale.setScalar(s.nar?.4:.47);b.g.position.set(-1.6,0,1.2);a.g.rotation.y=s.nar?.12:.4;c.position.set(s.nar?1.65:5.2,0,s.nar?-1.9:.5);c.scale.setScalar(s.nar?.86:1);L[1].t=s.nar?'간이 프로젝터':'볼록 렌즈로 간이 프로젝터';L.forEach(l=>l.sel=s.id===l.o.sel);[[a.g,'A'],[bg,'B'],[c,'C']].forEach(q=>{const on=s.id===q[1];q[0].position.y=on&&!RM?ease((t-s.t1)/420)*.12:on?.12:0})},live:s=>!!s.id&&performance.now()-s.t1<600,hit:[{o:a.g,sel:'A'},{o:bg,sel:'B'},{o:c,sel:'C'}]}},
  one(){const g=G(),a=devA(),b=devB();b.g.rotation.y=PSI;b.g.position.set(-2.1,0,1.1);g.add(a.g,b.g);return{g,fit:s=>s.id==='A'?camA(s):camB(s),pose(s){a.g.visible=s.id==='A';b.g.visible=s.id==='B';if(s.id==='A')a.set({th:60,art:s.art});else{setB(b.g,s.nar);b.set({len:1,ph:1,lid:1,D:30,k:1,amb:.75,pic:s.pic})}}}},
  /* 그릴 그림 · 비출 그림 고르기 */
  art(){const g=G(),a=devA(),b=G(),ph=phone(b);ph.scale.setScalar(1.35);contact(b,.05,.08,5.2,2.8,.45);const w=cmat(g,7.4,4.4,0,.3,.01);const pc=G();g.add(a.g,b,pc);const cp=item('color');pc.add(cp);
   return{g,fit:s=>({x:0,y:.1,z:s.d==='A'?(s.nar?1.15:.8):.1,w:s.nar?(s.d==='A'?2:2.5):3,h:s.d==='A'?1.4:1.7,pit:.92}),pose(s){a.g.visible=pc.visible=s.d==='A';b.visible=s.d==='B';w.visible=s.d==='B';cp.position.set(s.nar?.1:2.05,.03,s.nar?2.42:1.1);cp.rotation.y=s.nar?.12:1.25;if(s.d==='A')a.set({mir:0,art:s.art});else ph.pic(s.pic)}}},
  draw(){const g=G();plan(g,4.7);pcl(g,2.65,1.2,.75,1.25);contact(g,2.2,.75,2.6,1.7,.22);contact(g,0,.1,6.2,4.4,.3);const m=item('mirror');m.position.set(-3.45,0,-.5);g.add(m);const l=item('lens');l.position.set(-3.3,0,1.25);g.add(l);
   return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?2.55:4.4,h:1.9,pit:.95}),pose(){}}},
  kit:()=>kitScene(id=>KIT[id],item),
  A(){const g=G(),d=devA();g.add(d.g);const pn=pencil(),fl=G();pn.scale.setScalar(.95);g.add(pn,fl);
   /* 이어 붙이기: 뒷면이 위로 */
   const mm=[1,-1].map(s=>{const o=G(),h=G();M(h,box(ML*.86,.06,MH),[edgeM,edgeM,backM,edgeM,edgeM,edgeM],0,0,0);const f=M(h,new T.PlaneGeometry(ML*.86-.06,MH-.06),mirFace,0,-.032,0,1);f.rotation.x=PI/2;o.add(h);fl.add(o);contact(o,.05,.05,ML*1.15,MH*1.35,.36);o.h=h;return o});const tp=M(fl,box(.62,.014,MH*.96),tapeM,0,.07,0,1),tr=tapeR();fl.add(tr);
   const ar=G();g.add(ar);const a1=curveArrow([[0,1.1,0],[0,.8,0],[0,.35,0]],.05);ar.add(a1);
   return{g,fit:s=>s.st===1?{x:0,y:.1,z:.72,w:s.nar?2:2.6,h:1.4,pit:.9}:s.st===2?{x:0,y:.55,z:.1,w:s.nar?3:3.8,h:2.25,pit:.7}:camA(s),
    pose(s,p,t){const st=s.st;d.g.visible=st!==2;fl.visible=st===2;pn.visible=st===1&&p<.97;ar.visible=st===3&&p>.03&&p<.85;
     if(st===1){d.set({mir:0,art:s.art,q:p});const k=p<.4?along(p/.4):(()=>{const u=(p-.4)*24,y=.1+(p-.4)*2.7;return[Math.sin(u*2.2)*Math.min(.62,y*.42),Math.min(1.45,y)]})();const up=sm(p,.9,1);pn.position.set(k[0]+up*1.6,.05+up*.5,k[1]);pn.rotation.set(-.3,0,-.5)}
     else if(st===2){mm.forEach((o,i)=>{const s0=i?-1:1,k=sm(p,i*.12,.3+i*.12);o.position.set(s0*(ML*.43+.045+(1-k)*.35),0,0);o.h.rotation.z=PI*(1-k);o.h.position.y=.04+Math.sin(PI*k)*1.05*(k<1?1:0)});const k=sm(p,.5,.8);tp.visible=p>.46;tp.position.y=.078+(1-k)*.9;tp.rotation.x=(1-k)*.35;tr.position.set(s.nar?1.9:2.9,0,s.nar?2.1:1.75)}
     else if(st===3){d.set({art:s.art,th:100,lift:.45*(1-ease(sm(p,.05,.9)))});ar.position.set(-1.25,1.9*(1-p*.3),2.4)}
     else d.set({art:s.art,th:p<.45?lerp(100,46,sm(p,.05,.45)):lerp(46,60,sm(p,.55,.9))})}}},
  ang(){const g=G(),d=devA();g.add(d.g);return{g,fit:camA,pose(s){d.set({art:s.art,th:s.ang})}}},
  B(){const g=G(),d=devB(),pn=pencil();g.add(d.g,pn);const dm=dim(g);
   return{g,fit:s=>s.st===5?camB(s):{x:.1,y:s.st===3?2.1:1.8,z:0,w:s.nar?2.9:3.7,h:s.st===3?2.85:2.5,pit:s.st===3?.5:.42},
    pose(s,p){const st=s.st,f=st===5;d.g.rotation.y=f?PSI:-.72;d.g.position.set(f?-2.1:1.3,0,f?1.1:-.7);d.g.scale.setScalar(f?1:.95);if(f)setB(d.g,s.nar);pn.visible=st===1&&p<.48;
     if(st===1){d.set({hole:sm(p,.0,1),len:0,ph:0});const a=p/.44*PI*2,r=LR*.93,v=new T.Vector3(.02,HC+Math.sin(a)*r,Math.cos(a)*r);d.g.updateMatrixWorld();d.g.localToWorld(v);pn.position.copy(v);pn.rotation.set(1.25,0,-.55)}
     else if(st===2)d.set({len:Math.max(.001,p),ph:0});else if(st===3)d.set({len:1,ph:Math.max(.001,p),pic:s.pic,see:1});else if(st===4)d.set({len:1,ph:1,lid:p,pic:s.pic});
     else{const D=p<.6?lerp(21,40,sm(p,.24,.6)):lerp(40,30,sm(p,.66,.94)),k=sm(p,.03,.2);d.set({len:1,ph:1,lid:1,D,pic:s.pic,k:.3+.7*k,amb:lerp(.75,.1,k)});dm(.62*k)}if(!f)dm(0)}}},
  dis(){const g=G(),d=devB(),dm=dim(g);g.add(d.g);d.g.rotation.y=PSI;d.g.position.set(-2.1,0,1.1);return{g,fit:camB,pose(s){setB(d.g,s.nar);d.set({len:1,ph:1,lid:1,D:s.dis,pic:s.pic,amb:.1});dm(.62)}}},
  /* 빛이 나아가는 길: 화면 위쪽·아래쪽 두 곳에서 렌즈의 세 곳을 지나 도화지에 모임 */
  ray(){const g=G(),d=devB(),dm=dim(g),rg=G();g.add(d.g);d.g.add(rg);d.g.rotation.y=.3;d.g.position.x=-1;const X0=-2.96,y0=PH*.42,m=2,C=['#FFC94A','#5CD6C0'];
   const L=[];[1,-1].forEach((s,i)=>[-1,0,1].forEach(k=>{const A=[X0,HC+s*y0,0],B=[.02,HC+k*LR*.8,0],E=[5.97,HC-s*y0*m,0],ma=new T.MeshBasicMaterial({color:C[i],transparent:true,opacity:.95,toneMapped:false}),a=cane(rg,A,B,.026,ma),b=cane(rg,B,E,.026,ma);[a,b].forEach(q=>{q.castShadow=false;q.renderOrder=75;ma.depthTest=true});L.push({A,B,E,a,b})}));
   const grow=(q,A,B,k)=>{q.visible=k>.001;q.scale.y=Math.max(.001,k);q.position.set(lerp(A[0],B[0],k/2),lerp(A[1],B[1],k/2),0)};
   const la=[lab(d.g,'스마트 기기',-3.1,3.35,0),lab(d.g,'볼록 렌즈',.05,1.0,.6),lab(d.g,'흰 도화지',5.6,.25,1.5)];
   return{g,fit:s=>s.nar?{x:.2,y:1.7,z:0,w:5.6,h:2.4,pit:.16}:{x:.2,y:1.65,z:0,w:6.6,h:2.55,pit:.16},pose(s,p){d.set({len:1,ph:1,D:30,pic:s.pic,cut:1,amb:.12,k:sm(p,.6,.9)});dm(.55);L.forEach((q,i)=>{const o=i>2?.12:0;grow(q.a,q.A,q.B,sm(p,.04+o,.32+o));grow(q.b,q.B,q.E,sm(p,.32+o,.68+o))})}}},
  /* 고치기 전과 고친 뒤 */
  cmp(){const g=G(),A=[devA(),devA()],B=[0,1].map(()=>{const o=G(),b=board(o),ph=phone(o);b.rotation.y=PI/2;ph.rotation.x=PI/2-.28;ph.position.set(0,.6,2.6);ph.scale.setScalar(.72);const c=contact(o,0,2.6,2.7,1,.45);return{g:o,b,ph,c}}),dm=dim(g);A.concat(B).forEach(q=>g.add(q.g));
   const la=lab(g,'고치기 전',0,0,0),lb2=lab(g,'고친 뒤',0,0,0);lb2.sel=true;
   return{g,fit:s=>s.d==='A'?(s.nar?{x:0,y:.6,z:.6,w:2.3,h:4.0,pit:.8}:{x:0,y:.75,z:.6,w:5.4,h:2.1,pit:.62}):(s.nar?{x:0,y:1.6,z:.6,w:6.7,h:3,pit:.24}:{x:0,y:1.55,z:.6,w:7,h:2.95,pit:.24}),
    pose(s){const a=s.d==='A',n=s.nar;[0,1].forEach(i=>{const q=i?1:-1;A[i].g.visible=a;B[i].g.visible=!a;if(a){A[i].g.position.set(n?0:q*2.65,0,n?q*2.55-.6:-.3);A[i].g.scale.setScalar(n?.76:.92);A[i].g.rotation.y=n?0:-q*.27;A[i].set(Object.assign({art:s.art,th:60},i?{}:s.v==='ang'?{th:78}:{off:.42}))}
      else{B[i].g.position.set(q*(n?3.4:3.75),0,0);B[i].g.scale.setScalar(n?.82:.88);const fl=s.v==='flip';B[i].ph.visible=B[i].c.visible=fl;B[i].ph.pic(s.pic);B[i].ph.rotation.y=fl&&i?PI:0;const br=s.v==='dark'&&!i;B[i].b.show(!i&&s.v==='dist'?21:30,s.pic,{flip:fl&&i,amb:br?1.5:.1,k:1})}});
     dm(a?0:.62,!a&&s.v==='dark'?0:null);
     if(a){[la,lb2].forEach((l,i)=>l.p.position.set(A[i].g.position.x,0,A[i].g.position.z+(n?2.1:2.75)))}else [la,lb2].forEach((l,i)=>l.p.position.set(B[i].g.position.x,0,s.v==='flip'?3.05:1.2))}}},
  /* 모둠 생각대로: 쓸 만한 재료를 늘어놓은 작업대 */
  idea(){const g=G();cmat(g,11,4.9,0,.2,.006);const P=[['mirror',-3.9,-.75,1.1],['lens',-1.85,-.85,1.15],['phone',.45,-.85,1.05],['box',2.8,-.55,.82],['color',-3.9,1.3,1],['tape',-1.75,1.35,1.05],['sci',.1,1.4,1],['paper',1.9,1.3,.85]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]});const pg=G();plan(pg,2.1);pcl(pg,.5,.6,.7);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.15,h:3.3,pit:.85}:{x:0,y:.35,z:.3,w:5.7,h:2.05,pit:.62},pose(s){P.forEach((q,i)=>{const[k,x,z,c]=q[1];q[0].scale.setScalar(c*(s.nar?.78:1));q[0].position.set(s.nar?((i%3)-1)*2.05:x,0,s.nar?(Math.floor(i/3)-1.2)*1.95:z)});pg.position.set(s.nar?2.05:4.2,0,s.nar?1.65:1.35);pg.scale.setScalar(s.nar?.8:1)}}}
 };
 function camA(s){return{x:0,y:.72,z:.55,w:s.nar?2.5:3.1,h:1.72,pit:.66}}
 function camB(s){return s.nar?{x:-.25,y:1.6,z:-.6,w:5.4,h:3.4,pit:.52}:{x:-.75,y:1.5,z:-.6,w:7.9,h:3.35,pit:.36}}
 for(const k in MK){const f=MK[k];MK[k]=()=>{const o=f(),p=o.prep;o.prep=s=>{document.documentElement.classList.remove('gl-night','gl-half');if(p)p(s)};return o}}
 return MK};
