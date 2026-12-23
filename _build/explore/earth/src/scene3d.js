/* ───────── 입체 실험대: 지구와 바다 ─────────
   값·차례는 data.js 그대로, 물체의 모양과 움직임만 여기서 그림. 지구본의 대륙·칸·붙임딱지는 draw.js의 POLY·HOLE·CELLS를 그대로 씀.
   공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md) */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const gl=(o)=>{const G=gView(),st=R().st||{};return Object.assign({k:'globe',lam:G.lam,phi:G.phi,stk:'',ord:[],nums:0,cur:null,hl:null,fx:''},o)};
 /* 붙임딱지는 글 하나로(칸 번호+L/S) 넘김 */
 const sk=st=>(st.ord||[]).filter(i=>(st.stk||{})[i]).map(i=>i+st.stk[i]).join(',');
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),st=r.st||{};
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(no===1){
   if(id==='swing')return{k:'bag',st:has('swing')?'full':'flat',swing:f==='swing'?1:0,fx:f};
   if(s.k==='pred')return{k:'bag',st:'full',fan:1,fx:''};
   if(id==='fan')return{k:'bag',st:'full',fan:1,blow:f==='fan'?1:0,fx:f};
   if(id==='press'){const pr=f==='press'||!!r.seen.press;return{k:'bag',st:pr?'press':'full',palm:pr||f==='palm'||r.seen.palm?1:0,feel:pr?1:0,fx:f}}
   if(id==='swap'){const ph=UI.mq.ph;if(f==='swap'&&ph!=='press')return{k:'bag',st:'full',fan:1,blow:1,fx:f,half:1};const pr=f==='swap'||r.seen.swap;return{k:'bag',st:pr?'press':'full',fan:pr?0:1,palm:pr?1:0,feel:pr?1:0,fx:f,late:f==='swap'?1:0}}
   return{k:'bag',st:'full',fan:1,fx:''}}
  if(no===2){
   if(id==='turn')return gl({fx:f});if(s.k==='pred')return gl({});
   if(id==='rule'){const dn=has('rule');return gl({cur:RULEC,stk:dn?RULEC+'L':'',fx:f,near:1})}
   const nums=has('number')?1:0,o={stk:id==='pole'?'':sk(st),nums:nums};
   if(id==='stick'){o.cur=st.cur==null?null:st.cur;o.fx=f;o.near=st.cur==null?0:1}
   if(id==='number')o.fx=f;if(id==='count'&&UI.hlk)o.hl=maxCell(UI.hlk);
   if(id==='pole')o.pole=st.phi===90?'북극':st.phi===-90?'남극':'';
   return gl(o)}
  const lv=LV[st.lv==null?4:st.lv];
  if(id==='wear')return{k:'gear',on:has('wear')?1:0,fx:f};
  if(id==='beaker')return{k:'beakers',see:f==='see'?1:0,smell:f==='smell'?1:0,fx:f,f:f==='see'?{x:0,y:.95,z:0,w:2.5,h:1.15,pit:.2}:null};
  const base={k:'dishes',lvL:1,lvS:1,chL:2,chS:2,plate:1,heat:0,salt:0,fx:''};
  if(s.k==='plan'||s.k==='pred')return base;
  const o=Object.assign(base,{chL:st.chL||0,chS:st.chS||0,lvL:lv,lvS:lv,plate:0});
  if(id==='drop'){o.lvL=st.mlL||f==='dL'?1:0;o.lvS=st.mlS||f==='dS'?1:0;o.dr=f==='dL'?'L':f==='dS'?'S':!st.mlL&&!st.mlS?'0':'';o.fx=f;return o}
  if(id==='chip'){o.fall=f==='cL'?'L':f==='cS'?'S':'';if(o.fall)o['ch'+o.fall]++;o.fx=f;return o}
  o.plate=1;o.on=st.onP?1:0;o.salt=st.lv===0?1:0;
  if(id==='heat'){o.heat=st.heat?1:0;o.fx=f;if(f==='wait'){const n=LV[Math.max(0,st.lv-1)];o.to=n;o.salt=n===0?1:0;o.steam=1}return o}
  o.on=1;if(id==='dish'){o.fx=f;if(st.lens)o.f=dF(st.lens)}return o}
 const DXX={L:-1.12,S:1.12},dF=k=>({x:DXX[k],y:1.0,z:.06,w:1.15,h:.74,pit:.92});

 const GH={x:0,y:1.8,z:0,w:3,h:1.72,pit:.16};
 const g0=(lam,phi,o)=>Object.assign({k:'globe',lam,phi,stk:'',ord:[],nums:0,cur:null,hl:null,fx:''},o||{});
 const home=no=>[null,{k:'bag',st:'full',fan:1,ar:2.75},g0(127,20,{ar:2.75}),{k:'dishes',lvL:1,lvS:1,chL:2,chS:2,plate:1,on:1,ar:2.75}][no];
 const demo=CORDER.slice(0,9).map(i=>i+(cellTruth(CELLS[i])==='L'?'L':'S')).join(',');
 const allS=()=>CORDER.map(i=>i+(cellTruth(CELLS[i])==='L'?'L':'S')).join(',');
 const NX=(()=>{const i=CORDER[9],m=cellMid(CELLS[i]);return[i,m]})();
 const INTRO={'1swing':()=>({k:'bag',st:'flat',swing:1,p:.45,fx:'swing'}),'1fan':()=>({k:'bag',st:'full',fan:1,blow:1,p:.3,fx:'fan'}),'1press':()=>({k:'bag',st:'full',palm:1}),'1swap':()=>({k:'bag',st:'full',fan:1,palm:1}),
  '2turn':()=>g0(127,20,{spin:1}),'2stick':()=>g0(NX[1][0],Math.max(-62,Math.min(62,NX[1][1])),{stk:demo,cur:NX[0]}),'2number':()=>g0(127,20,{stk:demo,nums:1}),'2count':()=>g0(60,10,{stk:demo,nums:1,spin:1}),
  '3look':()=>({k:'beakers'}),'3drop':()=>({k:'dishes',lvL:0,lvS:0,chL:0,chS:0,plate:0,dr:'0'}),'3heat':()=>({k:'dishes',lvL:1,lvS:1,chL:2,chS:2,plate:1,on:1,heat:1}),'3dish':()=>({k:'dishes',lvL:1,lvS:1,chL:2,chS:2,plate:0,lens:1})};
 function sheet(no,cap){const r=R(),st=r.st||{},t=x=>cap.indexOf(x)===0;
  if(no===1)return t('부채')?{k:'bag',st:'full',fan:1,blow:1,p:.3,fx:'fan'}:t('입구')?{k:'bag',st:'press',palm:1,feel:1}:null;
  if(no===2){const s=sk(st);return t('아시아')?g0(127,15,{stk:s,nums:1,ar:1.3}):t('아메리카')?g0(-75,15,{stk:s,nums:1,ar:1.3}):t('남극')?g0(20,-90,{ar:1.3}):null}
  const c={k:'dishes',chL:st.chL||2,chS:st.chS||2,plate:1,on:1,ar:1.6};
  return t('가열하기')?{k:'beakers',ar:1.6}:t('가열하는')?Object.assign(c,{lvL:.42,lvS:.42,heat:1,steam:1}):t('가열한')?Object.assign(c,{lvL:0,lvS:0,salt:1}):null}

 function make(K){const{T,G,M,std,phy,tint,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,beaker,arrow,magnifier,wood,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,rim,edge,carton,FF}=K,MK={},HP=Math.PI/2;
  /* ═════ 실험 1: 투명한 비닐봉지·부채 ═════ */
  const NX1=46,NA=56,bagM=phy('#E4F1F8',{transparent:true,opacity:.26,roughness:.12,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:2.1,side:T.DoubleSide,depthWrite:false}),seamM=phy('#F4FAFD',{transparent:true,opacity:.75,roughness:.2,clearcoat:1,depthWrite:false});
  function bag(){const g=G(),ge=new T.BufferGeometry(),P=new Float32Array((NX1+1)*(NA+1)*3),I=[];for(let i=0;i<NX1;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;I.push(a,b,a+1,b,b+1,a+1)}ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setIndex(I);const m=M(g,ge,bagM,0,0,0);m.castShadow=false;m.receiveShadow=false;m.renderOrder=4;m.frustumCulled=false;const e=M(g,ge,edge,0,0,0,1);e.renderOrder=5;e.frustumCulled=false;
   const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(16*3*2*4),3));
   /* 접힌 자국: 겉면을 따라가는 옅은 선 */
   const LN=9,lp=new Float32Array(LN*30*2*3),lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(lp,3));const ls=new T.LineSegments(lg,new T.LineBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.55}));ls.renderOrder=6;ls.frustumCulled=false;g.add(ls);
   const sh=contact(g,-.1,0,4.2,2.9,.34),cr=M(g,cyl(.05,.05,1,10),seamM,0,0,0,1);cr.rotation.x=HP;cr.renderOrder=6;
   /* f 부푼 정도, q 눌린 정도, o 입구가 열린 정도 */
   const pt=(u,a,f,q,o)=>{const X0=-1.55,X1=1.72,xs=u<.72?X0+(1.12-X0)*(u/.72):1.12+(X1-1.12)*((u-.72)/.28),w=cl(u/.72),body=Math.pow(Math.sin(Math.min(1,w*2.6)*Math.PI*.5),.55)*Math.pow(1-Math.pow(w,5),.5);
     const nr=.1+.13*o,ed=Math.max(body,.86*(1-w*2.2)),ry0=.05+.98*f*ed*(1-.36*q),rz0=.05+(1.12+.1*q)*(f*body+(1-f)*ed*.95),nk=u>.6?sm(u,.6,.74):0,fl=u>.76?Math.pow((u-.76)/.24,1.2):0;
     let ry=ry0*(1-nk)+nr*nk+fl*(.12+.1*o)*(.5+.5*f),rz=rz0*(1-nk)+nr*1.15*nk+fl*(.34+.05*o);
     const pl=1+nk*.2*Math.cos(a*9+u*7*(1-o))+(.05*Math.sin(a*6+u*11)+.035*Math.sin(a*11-u*17))*body*(1.25-.85*f)+.018*Math.sin(a*5+u*9)+q*.05*Math.sin(a*4+u*6),y=Math.sin(a)*ry*pl,z=Math.cos(a)*rz*pl;
     const dn=y<0&&f>.3?-Math.pow(Math.abs(y),.95):y,dent=q*.34*Math.exp(-Math.pow((u-.36)/.16,2))*Math.max(0,Math.sin(a));return[xs-(1-f)*.0,dn-dent,z]};
   return{g,set(f,q,o){const cy=.12+.98*f*(1-.36*q);let k=0;for(let i=0;i<=NX1;i++)for(let j=0;j<=NA;j++){const p=pt(i/NX1,j/NA*6.28319,f,q,o);P[k++]=p[0];P[k++]=Math.max(.012-cy*0,p[1]+cy);P[k++]=p[2]}ge.attributes.position.needsUpdate=true;ge.computeVertexNormals();
     k=0;for(let l=0;l<LN;l++){const a0=.35+l*.33,u0=.08+rnd(l,3)*.25,u1=u0+.2+rnd(l,4)*.3;for(let s=0;s<30;s++)for(let e2=0;e2<2;e2++){const t=(s+e2)/30,p=pt(u0+(u1-u0)*t,a0+.18*Math.sin(t*5+l)+rnd(l,6)*.3*t,f,q,o);lp[k++]=p[0];lp[k++]=p[1]+cy+.006;lp[k++]=p[2]}}lg.attributes.position.needsUpdate=true;
     sh.material.opacity=.2+.16*f;sh.scale.set(1,1,1);cr.visible=false;return cy}}}
  /* 부채: 둥근 종이에 대나무 살 */
  const fanT=tex(canvas(512,512,(x,w)=>{x.fillStyle='#F6D58C';x.fillRect(0,0,w,w);const g=x.createRadialGradient(256,470,30,256,300,300);g.addColorStop(0,'#F0B95A');g.addColorStop(1,'#FBE6B4');x.fillStyle=g;x.fillRect(0,0,w,w);x.lineCap='round';for(let i=-9;i<=9;i++){x.strokeStyle='rgba(150,96,34,.55)';x.lineWidth=5;x.beginPath();x.moveTo(256+i*3,512);x.quadraticCurveTo(256+i*16,330,256+i*30,0);x.stroke()}}));
  function fan(){const g=G();const m=std('#FFFFFF',{map:fanT,roughness:.85}),e=std('#B4552E',{roughness:.6});[0,1].forEach(i=>{const f=M(g,new T.CircleGeometry(1,56),m,0,1.32,i?-.012:.012);f.scale.set(.98,.9,1);if(i)f.rotation.y=Math.PI});const r=M(g,tor(1,.035),e,0,1.32,0);r.scale.set(.98,.9,1);M(g,cyl(.055,.07,1.5,18),wood('#B98449'),0,-.2,0);M(g,cyl(.075,.075,.16,18),e,0,.44,0);return g}
  const windM=std('#E9F4FA',{transparent:true,opacity:.85,emissive:'#BFE0F0',emissiveIntensity:.55});
  function wavy(p,L,r){const pts=[];for(let i=0;i<=14;i++)pts.push([i/14*L,Math.sin(i/14*12.6)*.055,0]);const m=M(p,tube(pts,r||.022,40),windM,0,0,0,1);return m}
  MK.bag=()=>{const g=G(),b=bag(),B=G(),f=fan(),pv=G();B.add(b.g);g.add(B,pv);pv.add(f);pv.position.set(-3.15,.62,.3);const fs=contact(g,-3.1,.3,1.6,.9,.35),wd=[0,1,2,3].map(i=>wavy(g,.62)),fe=[-.3,-.1,.1,.3].map(()=>wavy(g,.75));
   const pr=M(g,tor(.52,.035),std('#FFC93C',{emissive:'#FFB400',emissiveIntensity:.45}),0,0,0,1);const pt=tag(g,'손바닥',3.02,.55,1.0,-.5),ar=[-.85,.1].map(x=>arrow(g,[x,3.0,.2],[x,1.95,.2],'#FFC93C',.075));
   const arc=G();g.add(arc);const ap=[];for(let i=0;i<=20;i++){const t=i/20;ap.push([-3+t*4.6,1.7+Math.sin(t*Math.PI)*1.15,0])}M(arc,tube(ap,.05,40),ar[0].children[0].material,0,0,0,1);const ah=M(arc,cyl(0,.17,.36,24),ar[0].children[0].material,1.72,1.52,0,1);ah.rotation.z=-2.35;
   return{g,items:[],live:s=>!!s.feel||(!!s.blow&&!s.still),fit:s=>s.palm?{x:.8,y:1.3,z:.1,w:3.7,h:1.72,pit:.26}:s.fan?{x:-1.05,y:1.5,z:.2,w:3.45,h:1.68,pit:.26}:{x:0,y:1.35,z:0,w:3.2,h:1.62,pit:.28},
    pose(s,p,t){let q=s.fx?p:1;t=t||0;let F=s.st==='flat'?.06:1,Q=s.st==='press'?1:0,O=Q;arc.visible=!!s.swing&&q<.98;B.position.set(0,0,0);B.rotation.set(0,0,0);
     if(s.swing){const e=sm(q,.04,.72);F=.06+.94*sm(q,.12,.78);const u=Math.sin(e*Math.PI);B.position.set(-2.2*Math.cos(e*HP)*(1-0)+0,1.0*u,0);B.rotation.z=.42*Math.cos(e*Math.PI)*u+.12*u;O=1-sm(q,.72,.92)}
     if(s.fx==='press'||s.late){const z=s.late?cl((q-.48)/.45):q;Q=sm(z,.12,.75);O=sm(z,0,.15)}
     if(s.fx==='palm'){Q=0;O=0}
     const w=s.blow?Math.sin(q*Math.PI*(s.half?9:8)):0;if(s.blow){B.rotation.z=.025*w;B.position.x=.09*Math.max(0,Math.sin(q*Math.PI*8-.8))}
     const cy=b.set(F,Q,O);pv.visible=fs.visible=!!s.fan;pv.rotation.set(0,.78,s.blow?-.1+.34*w:.12);
     wd.forEach((m,i)=>{m.visible=!!s.blow&&(s.still||q<.97);const c=((q*4+i*.27)%1);m.position.set(-2.35+c*.75,.95+i*.3,.35+(i%2)*.25);m.material.opacity=.85;m.scale.set(1,1,1)});
     const mx=1.9,palm=!!s.palm,u=s.fx==='palm'?ease(q):1;pr.visible=palm;pt.visible=palm;pr.position.set(mx+.95+(1-u)*1.4,cy,0);pr.rotation.y=HP*.62;fe.forEach((m,i)=>{const on=!!s.feel&&(!s.fx||(s.late?q>.6:q>.2));m.visible=on;const c=s.still?.5:((t/900+i*.23)%1);m.position.set(mx+.08+c*.3,cy+[-.26,-.09,.09,.26][i],0)});
     const pq=s.st==='press'&&(!s.fx||q>.0);ar.forEach((a,i)=>{a.visible=pq;const d=(1-Q)*.45;a.position.y=2.55+d})}}};

  /* ═════ 실험 2: 지구본 ═════ */
  const GR=1.6,CY=1.92,RAD=Math.PI/180,V3=(lon,lat,r)=>{const a=lat*RAD,b=lon*RAD;return[r*Math.cos(a)*Math.sin(b),r*Math.sin(a),r*Math.cos(a)*Math.cos(b)]};
  const mapT=(()=>{const W=3072,H=1536,X=l=>(l+180)/360*W,Y=a=>(90-a)/180*H,c=canvas(W,H,x=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5AA6DA');g.addColorStop(.5,'#2F83C4');g.addColorStop(1,'#5AA6DA');x.fillStyle=g;x.fillRect(0,0,W,H);
    const pa=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.closePath()};x.lineJoin='round';
    POLY.forEach(p=>{pa(p);x.strokeStyle='rgba(190,228,246,.55)';x.lineWidth=14;x.stroke()});POLY.forEach(p=>{pa(p);x.fillStyle='#5DAA4F';x.fill()});
    x.save();x.beginPath();POLY.forEach(p=>{p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.closePath()});x.clip('nonzero');for(let i=0;i<2600;i++){x.fillStyle=rnd(i,3)>.5?'rgba(150,205,110,.16)':'rgba(40,110,50,.13)';x.beginPath();x.ellipse(rnd(i,1)*W,rnd(i,2)*H,6+rnd(i,4)*34,4+rnd(i,5)*16,rnd(i,6)*3,0,7);x.fill()}x.restore();
    POLY.forEach(p=>{pa(p);x.strokeStyle='#3F8238';x.lineWidth=3.5;x.stroke()});pa(HOLE);x.fillStyle='#3B8CCB';x.fill();x.strokeStyle='#3F8238';x.lineWidth=3;x.stroke();
    /* 칸 선 */
    x.strokeStyle='rgba(255,255,255,.9)';NB.forEach((n,b)=>{const t=Y(90-30*b),u=Y(60-30*b);if(b){x.lineWidth=4.5;x.beginPath();x.moveTo(0,t);x.lineTo(W,t);x.stroke()}for(let j=0;j<=n;j++){for(let s=0;s<10;s++){const a=t+(u-t)*s/10,la=(90-30*b-30*(s+.5)/10)*RAD;x.lineWidth=Math.min(120,4.5/Math.max(.03,Math.cos(la)));const q=j*W/n;x.beginPath();x.moveTo(q,a);x.lineTo(q,a+(u-t)/10+1);x.stroke()}}})});
   const t=tex(c,{wrapS:T.RepeatWrapping});t.offset.x=.25;return t})();
  const mL=phy('#F2B544',{roughness:.5,clearcoat:.15}),mS=phy('#A6D4F8',{roughness:.5,clearcoat:.15}),eL=std('#8A5A0C',{roughness:.7}),eS=std('#24548F',{roughness:.7}),curM=std('#FFD23F',{emissive:'#FFB400',emissiveIntensity:.8}),hlM=std('#E0392C',{emissive:'#C0281C',emissiveIntensity:.5});
  function patch(c,k,r){const m=cellMid(c),n=14,q=9,P=[],I=[];for(let i=0;i<=q;i++)for(let j=0;j<=n;j++){const lo=m[0]+(c.l1-c.l0)*k*(j/n-.5),la=m[1]+30*k*(.5-i/q);P.push(...V3(lo,la,r))}for(let i=0;i<q;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;I.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const N=P.map(v=>v/r);g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g}
  function rimPts(c,k,r){const m=cellMid(c),A=[],w=(c.l1-c.l0)*k/2,h=15*k,n=8;for(let i=0;i<n;i++)A.push([m[0]-w+2*w*i/n,m[1]+h]);for(let i=0;i<n;i++)A.push([m[0]+w,m[1]+h-2*h*i/n]);for(let i=0;i<n;i++)A.push([m[0]+w-2*w*i/n,m[1]-h]);for(let i=0;i<n;i++)A.push([m[0]-w,m[1]-h+2*h*i/n]);return A.map(p=>new T.Vector3(...V3(p[0],p[1],r)))}
  const rimG=(c,k,r,t)=>new T.TubeGeometry(new T.CatmullRomCurve3(rimPts(c,k,r),true,'catmullrom',.05),96,t,8,true);
  const numC={},numM=k=>numC[k]||(numC[k]=new T.MeshBasicMaterial({map:tex(canvas(128,128,x=>{x.clearRect(0,0,128,128);x.fillStyle='#141A26';x.font='800 '+(k.length>1?86:98)+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(k,64,69)})),transparent:true,depthWrite:false,toneMapped:false}));
  const numG=new T.PlaneGeometry(.42,.42);
  /* 칸 한가운데에 놓이는 자리(위 = 북쪽) */
  function tangent(o,c,r){const m=cellMid(c),z=new T.Vector3(...V3(m[0],m[1],1)),y=new T.Vector3(...V3(m[0],m[1]+90>90?m[1]+90:m[1]+90,1));const n=new T.Vector3(-Math.sin(m[1]*RAD)*Math.sin(m[0]*RAD),Math.cos(m[1]*RAD),-Math.sin(m[1]*RAD)*Math.cos(m[0]*RAD)),x=new T.Vector3().crossVectors(n,z);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,n,z));o.position.copy(z.multiplyScalar(r))}
  function globe(){const g=G(),S=G(),C=G();C.position.y=CY;C.add(S);g.add(C);const m=M(S,new T.SphereGeometry(GR,96,64),phy('#FFFFFF',{map:mapT,roughness:.36,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.75}));
   const PZ={},curG={};let sig='',numL=[];
   const wd=wood('#B07A45'),r=M(g,tor(1.12,.085),wd,0,.72,0);r.rotation.x=HP;[0,1,2,3].forEach(i=>{const a=i*HP+Math.PI/4;cane(g,[Math.cos(a)*1.12,.72,Math.sin(a)*1.12],[Math.cos(a)*1.32,.05,Math.sin(a)*1.32],.07,wd)});const r2=M(g,tor(1.27,.045),wd,0,.22,0);r2.rotation.x=HP;contact(g,0,.1,4.4,4,.65);
   const hl=M(S,tor(.3,.035),hlM,0,0,0,1);
   return{g,S,set(stk,nums,q,cur,h,t){const L=stk?stk.split(','):[],k=stk+'|'+nums;if(k!==sig){sig=k;for(const i in PZ)PZ[i].g.visible=false;const cn={L:0,S:0};L.forEach((e,j)=>{const w=e.slice(-1),i=+e.slice(0,-1),key=i+w;cn[w]++;let z=PZ[key];if(!z){z=PZ[key]={g:G()};M(z.g,patch(CELLS[i],.8,GR*1.012),w==='L'?mL:mS).castShadow=false;M(z.g,rimG(CELLS[i],.8,GR*1.01,.012),w==='L'?eL:eS,0,0,0,1);z.n=new T.Mesh(numG,numM('1'));tangent(z.n,CELLS[i],GR*1.03);z.n.renderOrder=3;z.g.add(z.n);S.add(z.g)}z.g.visible=true;z.n.material=numM(String(cn[w]));z.o=j/L.length})}
     for(const i in PZ)if(PZ[i].g.visible)PZ[i].n.visible=!!nums&&q>=PZ[i].o*.9;
     for(const i in curG)curG[i].visible=false;if(cur!=null){const o=curG[cur]||(curG[cur]=M(S,rimG(CELLS[cur],.97,GR*1.012,.024),curM,0,0,0,1));o.visible=true;curM.emissiveIntensity=.65+.45*Math.sin((t||0)/230)}
     hl.visible=h!=null;if(hl.visible)tangent(hl,CELLS[h],GR*1.04)}}}
  MK.globe=()=>{const g=G(),o=globe();g.add(o.g);const X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),qA=new T.Quaternion(),q1=new T.Quaternion(),q2=new T.Quaternion();let q0=null,go=1,tl=0,ls=null;
   const tN=tag(g,'북극',0,2.4,.9,-.4),tS=tag(g,'남극',0,2.4,.9,-.4),ta=G();g.add(ta);const ap=[],RA=1.02,aa=i=>3.9-i/24*4.6;for(let i=0;i<=24;i++)ap.push([Math.cos(aa(i))*RA,0,Math.sin(aa(i))*RA]);M(ta,tube(ap,.045,60),curM,0,0,0,1);const ah=M(ta,cyl(0,.15,.32,24),curM,Math.cos(aa(25))*RA,0,Math.sin(aa(25))*RA,1);ah.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.sin(aa(25)),0,-Math.cos(aa(25))));ta.rotation.x=.42;ta.position.y=CY+1.5;
   return{g,items:[],live:s=>s.cur!=null||go<1,fit:s=>s.near?{x:0,y:CY+.05,z:0,w:2.2,h:1.62,pit:.16}:{x:0,y:1.9,z:0,w:2.6,h:2.05,pit:.16},
    pose(s,p,t){const q=s.fx?p:1,lam=s.lam-(s.fx==='turn'?(1-0)*360*sm(q,0,1):0);q1.setFromAxisAngle(Y,-lam*RAD);q2.setFromAxisAngle(X,s.phi*RAD-.16);qA.copy(q2).multiply(q1);
     if(s.still||!q0||s.fx==='turn'){o.S.quaternion.copy(qA);q0=1;go=1}else{const dt=Math.min(60,Math.max(0,(t||0)-tl)),a=o.S.quaternion.angleTo(qA);if(a>.002){o.S.quaternion.slerp(qA,1-Math.exp(-dt/140));go=0}else{o.S.quaternion.copy(qA);go=1}}tl=t||0;
     o.set(s.stk,s.nums,s.fx==='number'?q:1,s.cur,s.hl,s.still?0:t);tN.visible=s.pole==='북극';tS.visible=s.pole==='남극';ta.visible=s.fx==='turn'&&q<.98||!!s.spin}}};

  /* ═════ 실험 3 ═════ */
  const wM=tint('#D9EEF7',.42);wM.depthWrite=false;const drM=tint('#BFE3F4',.75);
  MK.beakers=()=>{const g=G(),B=[-1.35,1.35].map(x=>{const b=beaker({r:.86,h:2.05,liq:wM,fill:.62,marks:['','','']});b.g.position.x=x;g.add(b.g);return b});[['육지의 물',-1.35],['바닷물',1.35]].forEach(a=>tag(g,a[0],a[1],1.28,1.35));
   const wf=[-1.35,1.35].map(x=>[0,1,2].map(i=>{const m=wavy(g,.95,.026);m.position.set(x,2.3,.1+i*.25);return m})),ar=[-1.35,1.35].map(x=>arrow(g,[x-.6,2.72,.3],[x+.75,2.72,.3],'#FFC93C',.055));
   return{g,items:[],fit:()=>({x:0,y:1.25,z:.3,w:3.1,h:1.85,pit:.26}),pose(s,p){const q=s.fx?p:1,on=!!s.smell&&q<.98;wf.forEach((w,j)=>w.forEach((m,i)=>{m.visible=on;const c=(q*3+i*.3)%1;m.position.x=[-1.35,1.35][j]-.75+c*.7;m.position.y=2.12+i*.14}));ar.forEach((a,i)=>{a.visible=on;a.position.x=[-1.95,.75][i]+.16*Math.sin(q*18)})}}};
  /* 증발 접시: 흰 도자기, 물 따르는 부리 */
  const pcM=phy('#FBFAF6',{roughness:.22,clearcoat:.8,clearcoatRoughness:.12,side:T.DoubleSide}),RI=v=>.36+.5*Math.pow(v,.55);
  function edishG(){const O=[[0,0],[.34,0],[.36,.02],[.62,.14],[.84,.36],[.95,.56],[.965,.58],[.945,.59],[.91,.57],[.8,.38],[.59,.18],[.34,.075],[0,.06]],g=lat(O,72),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z),a=Math.atan2(z,x)-.9,k=Math.exp(-Math.pow(Math.atan2(Math.sin(a),Math.cos(a))/.16,2))*Math.pow(cl((y-.3)/.29),1.5);p.setXYZ(i,x*(1+.13*k),y-.035*k,z*(1+.13*k))}g.computeVertexNormals();return g}
  const eG=edishG(),chG=[0,1,2,3].map(i=>{const g=new T.IcosahedronGeometry(.1,0),p=g.attributes.position;const sc=[1+.35*rnd(i,1),.7+.3*rnd(i,2),.9+.4*rnd(i,3)];for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j),n=1+.35*Math.sin(x*41+y*23+z*31+i);p.setXYZ(j,x*sc[0]*n,y*sc[1]*n,z*sc[2]*n)}g.computeVertexNormals();return g}),chM=std('#8A8175',{roughness:.95,flatShading:true});
  const crG=new T.BoxGeometry(.034,.034,.034),crM=phy('#FFFFFF',{roughness:.25,clearcoat:.6,emissive:'#FFFFFF',emissiveIntensity:.25});
  /* 안쪽 벽 높이(반지름 r) */
  const inY=r=>r<.34?.062+.013*r/.34:r<.59?.075+.105*(r-.34)/.25:r<.8?.18+.2*(r-.59)/.21:.38+.19*(r-.8)/.11,CP=[[-.12,.06],[.13,-.05],[.02,.2],[-.1,-.17],[.22,.13],[-.26,-.03]];
  function edish(){const g=G();M(g,eG,pcM);const w=M(g,new T.CircleGeometry(1,56),phy('#8CC8E8',{transparent:true,opacity:.62,roughness:.03,clearcoat:1,envMapIntensity:1.5,depthWrite:false}),0,0,0,1);w.rotation.x=-HP;w.renderOrder=3;const ed=M(g,tor(1,.012),rim,0,0,0,1);ed.rotation.x=HP;ed.renderOrder=4;
   const ch=CP.map((c,i)=>{const m=M(g,chG[i%4],chM,c[0],.12,c[1]);m.rotation.y=i*1.7;return m}),N=420,sa=G();g.add(sa);const im=new T.InstancedMesh(crG,crM,N),o=new T.Object3D();for(let i=0;i<N;i++){const a=rnd(i,1)*6.283,r=.52*Math.pow(rnd(i,2),.62)*(1+.12*Math.sin(a*5)),s=.7+rnd(i,3)*1.15;o.position.set(Math.cos(a)*r,inY(r)+.02+.05*rnd(i,4)*(1-r*1.4),Math.sin(a)*r);o.rotation.set(rnd(i,5)*3,rnd(i,6)*3,rnd(i,7)*3);o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.frustumCulled=false;im.castShadow=true;sa.add(im);
   const film=M(sa,lat([[0,.068],[.33,.08],[.5,.148],[.545,.168]],48),new T.MeshStandardMaterial({color:'#C9D3DB',roughness:1,transparent:true,opacity:.8,side:T.DoubleSide}),0,.003,0,1);
   const sh=contact(g,.08,.1,2.7,2.4,.55);
   return{g,sh,set(v,n,salt,fall,q){w.visible=ed.visible=v>.01;const y=.075+.36*v,r=y<.18?.34+.25*(y-.075)/.105:y<.38?.59+.21*(y-.18)/.2:.8+.11*(y-.38)/.19;w.position.y=ed.position.y=y;w.scale.setScalar(r-.004);ed.scale.set(r-.012,r-.012,1);ch.forEach((m,i)=>{m.visible=i<n;const rr=Math.hypot(CP[i][0],CP[i][1]);let yy=inY(rr)+.075;if(fall&&i===Math.min(n,6)-1)yy+=1.5*Math.pow(1-sm(q,0,.8),1)*(q<.8?1:0);m.position.y=yy});sa.visible=salt>.01;if(sa.visible){im.count=Math.max(1,Math.floor(N*cl(salt)));film.material.opacity=.8*cl(salt)}}}}
  /* 핫플레이트 */
  function hot(){const g=G(),wh=phy('#E8ECEF',{roughness:.35,clearcoat:.5});M(g,rbox(4.9,.5,2.7,.2),wh,0,.05,.15);const top=std('#3E444C',{roughness:.45,metalness:.3,emissive:'#E2491E',emissiveIntensity:0});M(g,rbox(4.5,.12,2.2,.12),top,0,.55,0);[[-2.1,-.95],[2.1,-.95],[-2.1,1.2],[2.1,1.2]].forEach(a=>M(g,cyl(.13,.13,.07,20),dark,a[0],.035,a[1]));
   const k=G();k.position.set(1.85,.31,1.5);g.add(k);const kb=M(k,cyl(.17,.19,.14,36),phy('#F7F8F9',{roughness:.3,clearcoat:.5}),0,0,.05);kb.rotation.x=HP;const mk=M(k,box(.035,.14,.02),dark,0,.07,.13,1);const lm=phy('#8E979F',{roughness:.25,clearcoat:.8,emissive:'#FF2A1A',emissiveIntensity:0});const l=M(g,cyl(.075,.075,.05,24),lm,-1.95,.31,1.51);l.rotation.x=HP;M(g,tube([[2.35,.25,-.6],[2.9,.12,-.6],[3.3,.06,-.9],[4.4,.05,-1.4]],.045,30),dark);contact(g,0,.2,6.4,4,.6);
   return{g,on(v){top.emissiveIntensity=.16*v;lm.color.set(v>.5?'#FF4A3A':'#8E979F');lm.emissiveIntensity=1.2*v;k.rotation.z=-1.5*v}}}
  function dropper(){const g=G(),gl=lat([[0,0],[.028,0],[.03,.08],[.075,.42],[.085,.55],[.085,1.5],[.1,1.52],[.1,1.6]],24);g.liq=M(g,lat([[0,.02],[.02,.03],[.024,.09],[.066,.42],[.074,.55],[.074,.95],[0,.95]],24),drM,0,0,0,1);g.liq.renderOrder=3;M(g,gl,glass,0,0,0,1).renderOrder=6;M(g,gl,edge,0,0,0,1).renderOrder=5;[.6,.75,.9,1.05,1.2].forEach((y,i)=>M(g,box(i%2?.05:.08,.012,.012),dark,.02,y,.086,1));M(g,lat([[.1,1.55],[.125,1.6],[.125,1.68],[.105,1.72],[.15,1.85],[.165,2.05],[.13,2.28],[.06,2.38],[0,2.4]],28),phy('#E5734B',{roughness:.45,clearcoat:.25}));return g}
  const stT=tex(canvas(128,128,x=>{const g=x.createRadialGradient(64,64,2,64,64,62);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}));
  MK.dishes=()=>{const g=G(),D={L:edish(),S:edish()},h=hot(),dr={L:dropper(),S:dropper()},mg=magnifier(),dp=M(g,sph(.055,14),drM,0,0,0,1),PT=.67;g.add(h.g,D.L.g,D.S.g,dr.L,dr.S,mg);const tg={L:tag(g,'육지의 물',-1.12,0,1.3,-.5),S:tag(g,'바닷물',1.12,0,1.3,-.5)};mg.rotation.x=-.95;mg.position.set(1.12,1.75,.75);
   const S=[];['L','S'].forEach(k=>{for(let i=0;i<7;i++){const m=new T.Sprite(new T.SpriteMaterial({map:stT,transparent:true,depthWrite:false,opacity:.4}));m.renderOrder=9;g.add(m);S.push([m,k,i])}});
   return{g,items:[],live:s=>!!s.steam&&!s.still,fit:s=>s.dr?{x:0,y:1.45,z:.15,w:3.1,h:1.9,pit:.5}:s.plate?s.on===0||s.fx==='onP'?{x:0,y:.45,z:1.05,w:3.5,h:2.2,pit:.72}:{x:0,y:.75,z:.25,w:3.35,h:1.6,pit:.72}:{x:0,y:.4,z:.2,w:2.9,h:1.4,pit:.78},
    pose(s,p,t){const q=s.fx?p:1,up=s.plate&&(s.on!==0)?1:0,y=s.fx==='onP'?PT*sm(q,.3,.95)+Math.sin(cl(q/.95)*Math.PI)*.85:up*PT,z=s.plate&&s.on===0?2.15:s.fx==='onP'?2.15*(1-sm(q,.05,.6)):0;h.g.visible=!!s.plate;h.on(s.heat?(s.fx==='pwr'?sm(q,.2,.9):1):0);
     ['L','S'].forEach(k=>{const d=D[k];d.g.position.set(DXX[k],y,z);d.sh.visible=!(s.fx==='onP'&&q<.9);let v=s['lv'+k];if(s.fx==='d'+k)v=sm(q,.25,.8);if(s.fx==='wait')v=v+(s.to-v)*sm(q,.05,.95);const sa=k==='S'&&s.salt?(s.fx==='wait'?sm(q,.55,1):1):0;d.set(v,s['ch'+k],sa,s.fall===k&&s.fx,q);
      const r=dr[k];r.visible=!!s.dr&&(s.dr==='0'||s.dr===k);r.position.set(DXX[k]+.0,y+1.05+(s.dr===k?.25*(1-sm(q,0,.15)):0),z);r.rotation.set(.12,0,k==='L'?.22:-.22);
      const T0=tg[k];T0.position.y=s.plate&&!s.on&&s.on===0?.2:up?.62:.2;T0.position.z=z+(up?1.42:1.3)});
     dp.visible=s.dr==='L'||s.dr==='S'?q>.18&&q<.82:false;if(dp.visible){const c=(q*7)%1;dp.position.set(DXX[s.dr],y+1.0-c*c*.72,z);dp.scale.set(1,1.2,1)}
     mg.visible=!!s.lens;S.forEach(([m,k,i])=>{const on=!!s.steam&&(!s.fx||q<.96);m.visible=on;if(on){const c=(((t||0)/1500)+i/7+(k==='S'?.35:0))%1;m.position.set(DXX[k]+Math.sin(i*2.1+c*4)*.22,y+.5+c*1.25,z+Math.cos(i*3.3)*.2);m.scale.setScalar(.35+c*.65);m.material.opacity=.85*Math.sin(c*Math.PI)}})}}};
  /* 실험복·보안경·장갑(kit3d.js의 foldCoat·goggles·glove와 같은 모양 — 그쪽은 쓰는 재질·도우미 이름이 빠져 있어 여기 둠) */
  const weave=(()=>{const t=new T.CanvasTexture(canvas(128,128,x=>{x.fillStyle='#808080';x.fillRect(0,0,128,128);for(let i=0;i<64;i++){x.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.2)';x.fillRect(i*2,0,1,128);x.fillRect(0,i*2,128,1)}}));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(14,7);return t})();
  function lump(w,h,d,e,no,seed){const g=new T.SphereGeometry(1,36,26),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+no*(Math.sin(x*5+seed)*Math.sin(y*6+seed*2)*Math.sin(z*5+seed*3));p.setXYZ(i,f(x)*w*n,f(y)*h*n,f(z)*d*n)}g.computeVertexNormals();return g}
  const gloveM=phy('#6F9FD8',{roughness:.45,clearcoat:.25}),frM=phy('#2F68B0',{roughness:.3,clearcoat:.7}),lenM=phy('#D6EDF7',{transparent:true,opacity:.2,roughness:.04,envMapIntensity:1.4,depthWrite:false});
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
  const gearScene=names=>{const g=G(),c=foldCoat(),gg=goggles(),gs=[glove(1),glove(-1)];g.add(c,gg,...gs);const tg=names.map((t,i)=>tag(g,t,[-2.55,.1,2.75][i],1.72,1.5,-.8)),sg=contact(g,.1,.1,2.4,1,.5),bx=carton(g,'실험 안전 용품');
   return{g,items:[{x:-2.55,y:.2,z:0,w:1.35,h:1.45,pit:.85,n:names[0],bx:[2.1,.6,2.4,.3]},{x:.1,y:.35,z:.1,w:1.2,h:1,pit:.5,n:names[1],bx:[2,1,1.4,.4]},{x:2.75,y:.15,z:.1,w:1.4,h:1.25,pit:.85,n:names[2],bx:[2.1,.5,1.9,.25]}],
    noItems:s=>!s.on,fit:s=>s.on?{x:.1,y:.1,z:.3,w:4.05,h:2.05,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.4),sm(q,.28,.68),sm(q,.56,.98)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=U[i]>.05);sg.visible=U[1]>.9;
     const put=(o,u,x,y,z,k)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(k*(.6+.4*ease(u)))};put(c,U[0],-2.55,0,0,1.12);put(gg,U[1],.1,.3,.35,1.02);gg.rotation.x=-.16;
     gs.forEach((o,i)=>{const e=i?1:-1;put(o,U[2],2.75+e*.52,.12,.35,1.12);o.rotation.set(-Math.PI/2,0,-e*.08)})}}};
  MK.gear=()=>gearScene(['실험복','보안경','안전 장갑']);
  const ITEM={bag(g){const b=bag();b.set(.42,0,.3);b.g.scale.setScalar(.56);g.add(b.g)},
   fan(g){const f=fan();f.rotation.set(-HP+.12,0,-.45);f.position.set(-.35,.12,.75);f.scale.setScalar(.78);g.add(f);contact(g,0,0,2,2,.4)},
   globe(g){const o=globe();o.set('',0,1,null,null,0);o.S.quaternion.setFromEuler(new T.Euler(.15,-127*RAD,0,'XYZ'));o.g.scale.setScalar(.46);g.add(o.g)},
   lsticker(g){stSheet(g,mL,eL)},ssticker(g){stSheet(g,mS,eS)},
   pen(g){const b=phy('#23303B',{roughness:.35,clearcoat:.6}),a=G();[[.1,.1,1.05,0,b],[.105,.105,.55,.8,phy('#1B2530',{roughness:.3,clearcoat:.7})],[.05,.09,.16,-.6,std('#D9DEE2')],[.02,.045,.12,-.74,b]].forEach(q=>M(a,cyl(q[1],q[0],q[2],24),q[4],0,q[3],0));M(a,box(.04,.42,.03),steel,0,.85,.115);a.rotation.z=-HP;a.rotation.y=.4;a.position.y=.11;g.add(a);contact(g,0,0,2.2,.8,.4)},
   beaker(g){g.add(beaker({r:.6,h:1.42,liq:wM,fill:.6}).g)},
   dropper(g){const d=dropper();d.scale.setScalar(.88);d.rotation.z=-HP;d.rotation.y=.35;d.position.set(-.95,.16,.35);g.add(d);contact(g,0,0,2.1,.8,.35)},
   dish(g){const d=edish();d.set(0,0,0);d.g.scale.setScalar(.95);g.add(d.g)},
   chips(g){[[-.35,.1],[.1,-.2],[.4,.2],[0,.35],[-.15,-.02],[.3,-.45],[-.5,-.3],[.65,-.1]].forEach((c,i)=>{const m=M(g,chG[i%4],chM,c[0],.13,c[1]);m.scale.setScalar(1.9);m.rotation.y=i});contact(g,0,0,2,1.6,.35)},
   hot(g){const h=hot();h.on(0);h.g.scale.setScalar(.4);g.add(h.g)},
   tongs(g){[-1,1].forEach(s=>{M(g,tube([[-.95,.12,0],[-.5,.13,s*.16],[.3,.1,s*.22],[.75,.09,s*.12],[.95,.09,s*.2]],.04,30),steel)});const b=M(g,tor(.08,.035),steel,-.95,.12,0);b.rotation.x=HP;contact(g,0,0,2.3,.9,.35)},
   goggle(g){const o=goggles();o.position.set(0,.32,.35);o.rotation.x=-.16;g.add(o);contact(g,0,0,2.2,1.4,.4)}};
  function stSheet(g,m,e){const s=G();M(s,rbox(1.7,.03,1.25,.05),std('#F4F6F8',{roughness:.7}));for(let i=0;i<6;i++){const x=(i%3-1)*.5,z=(i<3?-.28:.28);M(s,rbox(.42,.02,.44,.05),e,x,.03,z);M(s,rbox(.37,.024,.39,.05),m,x,.035,z)}s.rotation.y=.12;g.add(s);contact(g,0,0,2.3,1.8,.4)}
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
