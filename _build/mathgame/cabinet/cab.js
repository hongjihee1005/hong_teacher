/* 교과수학게임 게임기(2026-12-26): 정면(카메라를 기울이지 않음)이라 앞면의 네모가 그림에서도 똑바른 네모 → 화면·이름판·조작판 자리를 rects로 돌려줌 */
const cab=(col)=>{const g=new T.Group(),body=pl(col,{roughness:.38}),dk=std('#23262F',{roughness:.55}),W2=3;
 const prof=poly([[-1.5,0],[1.25,0],[1.25,2.9],[2.15,3.35],[2.15,3.75],[.75,4.6],[.42,8.4],[1.35,8.8],[1.35,10.15],[-1.5,10.15]]);
 for(const s of[-1,1]){const m=M(ext(prof,.3,.07),body);m.rotation.y=-Math.PI/2;m.position.set(s*W2,0,0);g.add(m);}
 const edge=std('#FFFFFF',{roughness:.4});
 X(g,rb(5.75,3.3,.3,.06),pl(col,{roughness:.5}),0,1.85,1.02);                      // 아래 몸통
 X(g,rb(5.75,.45,.4,.05),dk,0,.22,1.02);
 X(g,rb(5.35,2.22,.12,.12),std('#FFF6E2',{roughness:.7}),0,1.68,1.2).receiveShadow=false;              // 고르기 판
 const deck=new T.Group();deck.add(M(rb(5.7,1.72,.28,.08),std('#2C303B',{roughness:.5})));deck.add(M(rb(5.72,.16,.34,.06),gold(),0,-.8,0));put(g,deck,0,3.98,1.32,-.62);
 const on=(o,x,y,z=.15)=>{o.position.set(x,y,z);o.rotation.x+=Math.PI/2;deck.add(o)};
 const st=new T.Group();st.add(M(cyl(.44,.5,.14),std('#111318'),0,.05,0));st.add(M(cyl(.085,.085,.95),mt(),0,.5,0));st.add(M(sph(.33),pl(Y),0,1.05,0));on(st,-2.05,-.08);
 const b=(x,y,r,c,h=.2)=>{const q=new T.Group();q.add(M(cyl(r*1.16,r*1.22,.1),std('#EDEFF3',{metalness:.3,roughness:.3}),0,.03,0));q.add(M(cyl(r*.94,r,h),pl(c),0,.05+h/2,0));on(q,x,y)};
 b(-1.05,.25,.2,B);b(-.6,-.12,.2,N);
 {const q=new T.Group();const rr=(w,h,d,c)=>M((()=>{const r=.34,a=w/2,b=h/2,s=new T.Shape();s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-Math.PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,Math.PI*1.5-.02);return ext(s,d,.05)})(),c);q.add(rr(2.5,1.14,.08,std('#F2F4F7',{metalness:.25,roughness:.3})));const rd=rr(2.2,.86,.34,pl('#E8352D'));rd.position.z=.16;q.add(rd);q.position.set(1.28,.02,.14);deck.add(q)}
 X(g,rb(5.75,4.4,.2,.06),dk,0,6.25,.36);X(g,rb(5.45,4.1,.12,.12),std('#0C0E13',{roughness:.25}),0,6.4,.46);   // 화면 테
 X(g,rb(5.75,.42,.5,.05),pl(col,{roughness:.5}),0,8.6,.62);for(let i=0;i<9;i++)for(const s of[-1,1])X(g,rb(.09,.2,.05,.03),dk,s*(1.35+i*.13),8.6,.88);
 X(g,rb(5.75,1.36,.5,.08),dk,0,9.5,.98);const lit=X(g,rb(5.42,1.06,.1,.1),new T.MeshBasicMaterial({color:'#FFF3CF',toneMapped:false}),0,9.5,1.24);lit.castShadow=false;
 for(let i=0;i<14;i++)for(const y of[8.89,10.11])X(g,sph(.055),new T.MeshBasicMaterial({color:i%2?'#FFC93C':'#fff',toneMapped:false}),-2.6+i*.4,y,1.26);
 X(g,rb(6.35,.22,3,.06),body,0,10.25,0);
 return g};
shot=async(k)=>{const S=new T.Scene();S.environment=E;const g=cab(COL[k]);S.add(g);const cam=new T.PerspectiveCamera(16,W/Hh,.1,200);cam.position.set(0,5.8,41);cam.lookAt(0,5.8,0);cam.setViewOffset(W,Hh,0,Math.round(Hh*.075),W,Hh);
 const key=new T.DirectionalLight(0xfff0d8,2.3);key.position.set(-5,13,14);key.castShadow=true;key.shadow.mapSize.set(3072,3072);Object.assign(key.shadow.camera,{left:-8,right:8,top:12,bottom:-3,near:1,far:50});key.shadow.radius=6;key.shadow.bias=-.0004;key.shadow.normalBias=.03;S.add(key);S.add(new T.HemisphereLight(0xffffff,0xd9d2c6,.9));
 const fl=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:0}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);R.render(S,cam);cam.updateMatrixWorld();
 const pr=(x,y,z)=>{const v=V(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*Hh]},bx=(x0,y0,x1,y1,z)=>{const a=pr(x0,y1,z),b=pr(x1,y0,z);return[a[0],a[1],b[0]-a[0],b[1]-a[1]]};
 const d=g.children.find(c=>c.type==='Group'&&c.rotation.x===-.62);g.updateMatrixWorld(true);const q=[[.16,.46],[2.4,.46],[2.4,-.42],[.16,-.42]].map(([x,y])=>{const v=V(x,y,.47).applyMatrix4(d.matrixWorld);return pr(v.x,v.y,v.z)});const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);
 return{u:R.domElement.toDataURL('image/png'),r:{mar:bx(-2.68,8.98,2.68,10.02,1.3),scr:bx(-2.6,5.0,2.6,8.25,.53),plate:bx(-2.62,.62,2.62,2.74,1.27),go:[Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]}}};
