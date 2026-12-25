/* 입체: 특징 두 가지(대나무 줄기, 우엉 열매)만 여기서 만들고 나머지는 ../common3/scene3.js */
const SCENE=K=>SCENE3(K,(K,H)=>{const{T,G,std,phy,M,sph,cyl,contact,noise,lab,canvas,tex}=K,V=(x,y,z)=>new T.Vector3(x,y,z),X0=std('#FFFFFF');
 const grain=(a,b,c,n)=>tex(canvas(512,512,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const X=rnd(i,1)*w;x.strokeStyle=rnd(i,2)>.5?b:c;x.lineWidth=.6+rnd(i,3)*2;x.beginPath();x.moveTo(X,0);x.lineTo(X+rnd(i,4)*6-3,h);x.stroke()}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});
 return{feat:{
  A:{fit:{x:.5,y:1.95,z:0,w:3.7,h:2.3,pit:.42},nar:{x:.4,y:1.95,z:0,w:2.5,h:2.5,pit:.42},make(){const g=G(),sk=phy('#FFFFFF',{map:grain('#8AA65A','rgba(190,210,140,.22)','rgba(60,85,30,.2)',260),roughness:.38,clearcoat:.4}),ins=std('#FFFFFF',{map:grain('#E2D3A0','rgba(255,248,215,.4)','rgba(150,120,60,.25)',240),roughness:.85,side:T.DoubleSide}),cut=std('#F1E6BE',{roughness:.8}),nd=phy('#71894A',{roughness:.5,clearcoat:.2}),wax=std('#C9CFAE',{roughness:.9});
    const R=.6,r=.46,HH=3.7,N=[.75,1.95,3.1];
    /* 겉: 마디마다 볼록 */
    const prof=()=>{const L=[];for(let i=0;i<=150;i++){const y=i/150*HH;let q=R;N.forEach(n=>{const d=y-n;q+=.075*Math.exp(-d*d/.0016)+.05*Math.exp(-(d-.11)*(d-.11)/.0012)-.03*Math.exp(-(d-.055)*(d-.055)/.0004)});L.push(new T.Vector2(q,y))}return L};
    const whole=G(),half=G();g.add(whole,half);whole.position.set(-1.35,0,-.35);half.position.set(.95,0,0);
    M(whole,new T.LatheGeometry(prof(),72),sk);M(whole,new T.RingGeometry(r,R,60),cut,0,HH,0).rotation.x=-Math.PI/2;M(whole,new T.CylinderGeometry(r,r,.62,60,1,true),ins,0,HH-.31,0);M(whole,cyl(r,r,.05,50),cut,0,3.1,0);N.forEach(y=>M(whole,new T.CylinderGeometry(R+.012,R+.012,.05,60,1,true),wax,0,y-.06,0));
    /* 반으로 가른 줄기: 앞쪽(+z)이 열림 */
    const s0=Math.PI/2;M(half,new T.LatheGeometry(prof(),48,s0,Math.PI),sk);const iw=M(half,new T.CylinderGeometry(r,r,HH,48,1,true,s0,Math.PI),ins,0,HH/2,0);iw.receiveShadow=true;
    [-1,1].forEach(q=>{const b=M(half,new T.PlaneGeometry(R-r+.01,HH),cut,q*(R+r)/2,HH/2,.001);b.castShadow=false});N.forEach(y=>{M(half,new T.CylinderGeometry(r+.02,r+.02,.09,48,1,false,s0,Math.PI),cut,0,y,0);const f=M(half,new T.PlaneGeometry(R*2+.16,.09),cut,0,y,.004);f.castShadow=false});
    const tr=new T.RingGeometry(r,R,48,1,0,Math.PI);M(half,tr,cut,0,HH,0).rotation.x=-Math.PI/2;
    contact(g,-1.25,-.2,2.1,1.7,.55);contact(g,1.05,-.1,2.1,1.5,.5);
    const l=lab(half,'빈 속',1.12,2.55,.1),l2=lab(half,'마디',1.12,1.95,.1);return{g,pose(s,p,t){half.rotation.y=-.22+(RM||!t?0:Math.sin(t*.0009)*.14);l.sel=l2.sel=DB.P.A&&DB.P.A.ft==='y'}}}},
  B:{fit:{x:.75,y:1.95,z:0,w:3.9,h:2.05,pit:.16},nar:{x:.5,y:2.1,z:0,w:3.3,h:2.7,pit:.16},make(){const g=G(),q=G();g.add(q);q.position.set(-1.0,2.2,0);
    const hk=(L,w,sg)=>{const c=new T.CatmullRomCurve3([V(0,0,0),V(0,L*.5,.012),V(0,L*.82,.02),V(0,L*.97,.06),V(0,L*1.0,.12),V(0,L*.93,.165),V(0,L*.86,.16)]),e=new T.TubeGeometry(c,30,w,sg,false),a=e.attributes.position,n=sg+1;for(let i=0;i<=30;i++){const k=i/30,s=1.5-k*1.05,C=c.getPointAt(k);for(let j=0;j<n;j++){const m=i*n+j;a.setXYZ(m,C.x+(a.getX(m)-C.x)*s,C.y+(a.getY(m)-C.y)*s,C.z+(a.getZ(m)-C.z)*s)}}e.computeVertexNormals();return e};
    M(q,sph(.82,40),std('#5E4A2E',{roughness:1})).scale.set(1,.95,1);const n=720,im=new T.InstancedMesh(hk(.78,.017,7),std('#FFFFFF',{roughness:.7}),n),o=new T.Object3D(),cc=new T.Color(),up=V(0,1,0),q1=new T.Quaternion();
    for(let i=0;i<n;i++){const u=Math.acos(1-1.94*(i+.5)/n),f=i*2.39996,d=V(Math.sin(u)*Math.cos(f),Math.cos(u),Math.sin(u)*Math.sin(f)),k=.86+rnd(i,3)*.26;o.position.copy(d).multiplyScalar(.74);o.quaternion.setFromUnitVectors(up,d);o.quaternion.multiply(q1.setFromAxisAngle(up,rnd(i,5)*6.28));o.scale.set(1,k,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,cc.set(['#9C7A48','#B08E58','#84693C','#8E8A4E'][i%4]))}im.castShadow=im.receiveShadow=true;q.add(im);
    /* 꽃이 마른 자리와 꽃자루 */
    for(let i=0;i<70;i++){const a=i*2.4,r=Math.sqrt(i/70)*.24,m=M(q,cyl(.012,.018,.42,5),std('#7B5A5E',{roughness:1}),Math.cos(a)*r,.98,Math.sin(a)*r);m.rotation.set(Math.sin(a)*r*1.4,0,-Math.cos(a)*r*1.4)}
    M(g,new T.TubeGeometry(new T.CatmullRomCurve3([V(-1,1.55,0),V(-1.0,.9,0),V(-1.06,.1,0)]),20,.1,14),std('#7F8A52',{roughness:.85}));M(g,cyl(.7,.8,.16,40),std('#D9B27C',{roughness:.6}),-1.06,.08,0);contact(g,-1,.1,3.1,2.4,.5);
    /* 가시 하나를 크게 */
    const B=G();B.position.set(2.55,.12,0);B.scale.setScalar(4.2);g.add(B);M(B,hk(.78,.05,20),phy('#A9854F',{roughness:.5,clearcoat:.25})).rotation.y=Math.PI/2;M(g,cyl(.55,.62,.16,40),std('#D9B27C',{roughness:.6}),2.55,.08,0);contact(g,2.65,.1,2.2,1.8,.45);
    const l=lab(g,'갈고리처럼 굽은 끝',2.75,3.85,0),l2=lab(g,'우엉 열매',-1,.42,.9);return{g,pose(s,p,t){q.rotation.y=RM?.2:.2+(t||0)*.0002;l.sel=DB.P.B&&DB.P.B.ft==='y'}}}}}}});
