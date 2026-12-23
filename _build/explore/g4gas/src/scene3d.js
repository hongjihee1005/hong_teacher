/* ───────── 입체 실험대: 여러 가지 기체 ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 화살표와 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 /* 주사기: 1 mL의 길이와 0 눈금의 자리 */
 const SU=.08,SX0=-4.55,rdF=v=>({x:SX0+v*SU+(narrow()?0:.7),y:.45,z:0,w:narrow()?1.7:2.9,h:.95,pit:.62});
 const MM=MODEL.mem,BL=MODEL.ball;
 /* 차례대로 하는 단계: c = 끝낸 행동 수, i = 지금 하는 행동 번호(없으면 -1) */
 const seq=(key,ids)=>{const i=ids.indexOf(fxi()),c=R().st[key]||0;return{i,n:Math.max(c,i+1),fx:i>=0?ids[i]:''}};
 function weigh(it,key,ids,val){const q=seq(key,ids),pw=ids.length===3,z=pw?2:1,b=ids.length,hot=UI.mq.hl&&q.n>=b&&!q.fx?1:0;
  return{k:'sc',it,val:q.n>=b?val:q.n>=z||!pw?'0.0':q.n>=1?'----':null,was:q.n>=b||!pw?'0.0':q.n===2?'----':null,at:q.n>=b?1:0,act:q.i<0?'':q.i===b-1?'put':q.i===z-1?'zero':'power',hot,fx:q.fx,keep:1}}
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),nr=narrow()?1:0;
  if(s.k==='concl')return conclS(no,nr);
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:'gear',on:r.done.gear||f==='gear'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0;
  if(no===1){
   if(id==='place')return{k:'lvl',on,fx:f};
   if(id==='w0')return weigh('pet','sc',['sp','sz','sb'],'54.0');
   if(id==='w1')return weigh('pet','sc1',['z1','b1'],'54.2');
   if(id==='pump'||id==='pump2'){const two=id==='pump2',q=seq(two?'pm2':'pm',two?['p20','t2']:['p10','t1']),n=(two?10:0)+(q.n>=1?10:0);
    return{k:'pet',d:q.n>=2?MODEL.dent[n]:0,act:q.i===0?'press':q.i===1?'touch':q.n>=2?'held':'',head:'마개를 누른 횟수: '+n+'번',f:q.n>=2?{x:-.15,y:1.75,z:0,w:2.2,h:1.62,pit:.12}:null,fx:q.fx,keep:1}}
   return{k:'pet',d:0,act:'',fx:''}}
  if(no===2){
   if(id==='close')return{k:'vac',lid:on,mv:f?'close':'',fx:f};
   if(id==='w0')return weigh('vac','sc',['sp','sz','sb'],'254.8');
   if(id==='w1')return weigh('vac','sc1',['z1','b1'],'254.3');
   if(id==='pump'){const q=seq('vp',['lo','v4','v8']);if(!q.n)return{k:'sc',it:'vac',val:'254.8',was:null,at:1,act:'',fx:''};
    const n=[0,0,4,8][q.n];return{k:'vac',lid:1,pump:1,eff:[MODEL.effort[4]*(n>=4),MODEL.effort[8]*(n>=8)],mv:q.i===0?'down':q.i>0?'pump':'',go:q.i-1,st:4,head:'펌프질 '+n+'번',fx:q.fx}}
   if(id==='open')return{k:'vac',lid:on?0:1,mv:f?'open':'',fx:f};
   return{k:'vac',lid:1,pump:1,fx:''}}
  if(no===3){
   if(id==='plan')return{k:'tank',pos:'mid',cap:0,m0:0,m1:0,fx:''};
   if(id==='cap')return{k:'capj',on,fx:f};
   if(id==='hot'||id==='ice'){const h=id==='hot',q=seq(h?'hb':'ib',h?['h1','h2']:['i1','i2']),a=h?MM.start:MM.out,b=h?MM.hot:MM.ice;
    return{k:'tank',pos:q.n?id:'mid',from:q.i===0?'mid':'',cap:1,m0:a,m1:q.n>=2?b:a,head:q.n>=2&&q.i!==1?(h?'1분쯤 뒤':'1~2분 뒤'):'',f:q.n&&q.i!==0?{x:h?-2.5:2.5,y:1.45,z:0,w:2.6,h:1.6,pit:.3}:null,nl:q.n&&q.i!==0?1:0,fx:q.fx,keep:1}}
   if(id==='wipe')return on?{k:'tank',pos:'mid',from:f?'hot':'',cap:1,m0:f?MM.hot:MM.out,m1:MM.out,tw:1,fx:f}:{k:'tank',pos:'hot',cap:1,m0:MM.hot,m1:MM.hot,fx:''};
   if(id==='more'){const dn=f==='cw'||UI.mq.both||r.more.a!=null?1:0;return{k:'coin',on:dn,fx:f}}
   return{k:'tank',pos:'mid',cap:1,m0:MM.start,m1:MM.start,fx:''}}
  if(no===4){const P=MODEL.push;
   if(id==='fill')return{k:'syr',a:f?0:on?40:0,b:on?40:0,cap:0,aw:f?'pull':'',fx:f};
   if(id==='cap')return{k:'syr',a:40,b:40,cap:on,loose:on?0:1,fx:f};
   if(id==='push'){if(f==='hard')return{k:'syr',a:P,b:P,cap:1,aw:'hard',fx:f};const q=seq('pp',['ps']);return{k:'syr',a:q.i===0||!q.n?40:P,b:q.n?P:40,cap:1,aw:q.n?'push':'',f:q.n&&!q.fx?rdF(P):null,fx:q.fx,keep:1}}
   if(id==='release'){const q=seq('rr',['rl']);return{k:'syr',a:q.i===0||!q.n?P:40,b:q.n?40:P,cap:1,aw:q.i===0?'off':q.n?'':'push',f:q.n&&!q.fx?rdF(40):null,fx:q.fx,keep:1}}
   return{k:'syr',a:40,b:40,cap:1,fx:''}}
  if(id==='plan')return{k:'vac',lid:0,flat:1,fx:''};
  if(id==='ball')return{k:'tie',on,fx:f};
  if(id==='put')return on?{k:'vac',lid:1,pump:1,inn:'ball',s0:1,s1:1,mv:f?'put':'',fx:f}:{k:'vac',lid:0,inn:'ball',out:1,s0:1,s1:1,fx:''};
  if(id==='pump'){const q=seq('bp',['v1','v2']),N=[0,3,6],n=N[q.n],a=q.i>=0?N[q.i]:n;return{k:'vac',lid:1,pump:1,inn:'ball',s0:BL[a],s1:BL[n],gh:n?1:0,f:n&&q.i<0?{x:0,y:1.05,z:0,w:2.6,h:1.3,pit:.18}:null,mv:q.i>=0?'pump':'',go:q.i,st:3,head:'펌프질 '+n+'번',fx:q.fx,keep:1}}
  if(id==='btn'){const q=seq('bo',['bt','op']);if(!q.n)return{k:'vac',lid:1,pump:1,inn:'ball',s0:BL[6],s1:BL[6],fx:''};
   return{k:'vac',lid:q.n>=2?0:1,inn:'ball',pl:1,s0:q.i===0?BL[6]:1,s1:1,gh:1,mv:q.i===0?'btn':q.i===1?'lift':'',fx:q.fx,keep:1}}
  if(id==='more'){const go=f==='mm',dn=go||UI.mq.both||r.more.a!=null;return{k:'vac',lid:1,pump:1,inn:'marsh',s0:go?1:dn?MODEL.marsh:1,s1:dn?MODEL.marsh:1,mv:go?'pump':'',go:0,st:5,fx:f}}
  return{k:'vac',lid:1,pump:1,inn:'ball',s0:1,s1:1,fx:''}}

 const CONC=[null,{k:'sc',it:'pet',val:'54.2',at:1,solo:1},{k:'sc',it:'vac',val:'254.3',at:1,solo:1},{k:'tank',pos:'both',cap:1,m0:0,m1:0},{k:'syr',a:MODEL.push,b:MODEL.push,cap:1,aw:'push'},{k:'vac',lid:1,pump:1,inn:'ball',s0:BL[6],s1:BL[6],gh:1,nl:1}];
 /* 결론: 넓은 화면은 오른쪽에 기록 표가 있어 물체를 왼쪽에 */
 const CF=[null,[1.5,1.95,2.3,3.9],[1.5,1.5,1.8,3.9],[0,1.3,1.6,5.3],[-1.7,.4,1.0,3.9],[0,1.75,1.95,1.7]];
 function conclS(no,nr){const c=CF[no],w=Math.max(c[2]*4.4,c[3]*2.45),pit=[0,.24,.3,.28,.5,.18][no];return Object.assign({},CONC[no],{fx:'',f:nr?{x:no===4?.1:c[0],y:c[1],z:0,w:no===4?6.3:c[3],h:c[2],pit}:{x:c[0]+w*.56,y:c[1],z:0,w,h:c[2],pit}})}
 const home=no=>[null,{k:'sc',it:'pet',val:null,at:0,solo:0,f:{x:0,y:1.75,z:0,w:4.9,h:2.65,pit:.2}},{k:'vac',lid:1,pump:1,f:{x:0,y:1.72,z:0,w:2,h:2.85,pit:.16}},{k:'tank',pos:'mid',cap:1,m0:MM.start,m1:MM.start,nl:1,f:{x:0,y:1,z:0,w:4.6,h:1.5,pit:.3}},{k:'syr',a:40,b:40,cap:1,f:{x:.0,y:.5,z:0,w:7.6,h:1.1,pit:.5}},{k:'vac',lid:1,pump:1,inn:'ball',s0:1,s1:1,f:{x:0,y:1.72,z:0,w:2,h:2.85,pit:.16}}][no];
 const T1=k=>({k:'tank',pos:k,cap:1,m0:0,m1:0,nl:1,f:{x:k==='hot'?-2.5:2.5,y:1.05,z:0,w:2.1,h:1.45,pit:.32}});
 const INTRO={'1place':()=>({k:'lvl',on:1,f:{x:0,y:.4,z:.1,w:2.4,h:1.5,pit:.6}}),'1weigh':()=>({k:'sc',it:'pet',val:null,at:1,solo:2,f:{x:0,y:1.95,z:0,w:2,h:2.3,pit:.22}}),'1pump':()=>({k:'pet',d:0,act:'press',fx:'p10',p:.52,f:{x:0,y:2,z:0,w:1.8,h:2.25,pit:.15}}),'1weigh2':()=>({k:'sc',it:'pet',val:null,at:1,solo:2,yaw:.45,f:{x:0,y:1.95,z:0,w:2,h:2.3,pit:.22}}),
  '2close':()=>({k:'vac',lid:1,mv:'close',fx:'close',p:.62,f:{x:.1,y:1.3,z:0,w:2,h:1.65,pit:.25}}),'2weigh':()=>({k:'sc',it:'vac',val:null,at:1,solo:2,f:{x:0,y:1.3,z:0,w:2,h:1.7,pit:.3}}),'2pump':()=>({k:'vac',lid:1,pump:1,mv:'pump',st:4,go:0,eff:null,fx:'v4',p:.13,f:{x:0,y:1.75,z:0,w:2,h:2.05,pit:.15}}),'2weigh2':()=>({k:'sc',it:'vac',val:null,at:1,solo:2,yaw:.45,f:{x:0,y:1.3,z:0,w:2,h:1.7,pit:.3}}),
  '3cap':()=>({k:'capj',on:1,f:{x:-.6,y:1,z:0,w:2,h:1.4,pit:.28}}),'3hot':()=>T1('hot'),'3wipe':()=>({k:'tank',pos:'mid',cap:1,m0:0,m1:0,tw:1,alone:1,fx:'wipe',p:.74,nl:1,f:{x:.1,y:1,z:0,w:1.8,h:1.4,pit:.25}}),'3ice':()=>T1('ice'),
  '4fill':()=>({k:'syr',a:40,b:40,cap:0,aw:'pull',fx:'fill',p:.6,f:{x:-.1,y:.4,z:0,w:6.4,h:1.6,pit:.62}}),'4cap':()=>({k:'syr',a:40,b:40,cap:1,f:{x:-3.3,y:.4,z:0,w:2.3,h:1.2,pit:.55}}),'4push':()=>({k:'syr',a:40,b:40,cap:1,aw:'push',f:{x:2.6,y:.4,z:0,w:4.2,h:1.6,pit:.55}}),'4release':()=>({k:'syr',a:40,b:40,cap:1,f:{x:0,y:.4,z:0,w:5.8,h:1.6,pit:.62}}),
  '5ball':()=>({k:'tie',on:1,f:{x:.1,y:.65,z:.1,w:1.7,h:1.05,pit:.35}}),'5put':()=>({k:'vac',lid:1,pump:1,inn:'ball',s0:1,s1:1,mv:'put',fx:'put',p:.52,f:{x:.1,y:1.55,z:0,w:2,h:1.9,pit:.22}}),'5pump':()=>({k:'vac',lid:1,pump:1,inn:'ball',s0:1,s1:1,f:{x:0,y:1.75,z:0,w:2,h:2.05,pit:.15}}),'5btn':()=>({k:'vac',lid:1,inn:'ball',s0:1,s1:1,mv:'btn',nf:1,fx:'bt',p:.42,f:{x:0,y:1.4,z:0,w:1.9,h:1.7,pit:.3}})};
 function sheet(no,cap){
  if(no===1||no===2){const b=/전$/.test(cap);return{k:'sc',it:no===1?'pet':'vac',val:no===1?(b?'54.0':'54.2'):b?'254.8':'254.3',at:1,solo:1,ar:2.3,f:no===1?{x:1.3,y:1.95,z:0,w:3.6,h:2.2,pit:.24}:{x:1.4,y:1.4,z:0,w:3.6,h:1.6,pit:.3}}}
  if(no===3){const h=/뜨/.test(cap);return{k:'tank',pos:h?'hot':'ice',cap:1,m0:h?MM.hot:MM.ice,m1:h?MM.hot:MM.ice,nl:1,ar:1.7,f:{x:h?-2.5:2.5,y:1.3,z:0,w:2,h:1.4,pit:.28}}}
  if(no===4){const b=/전$/.test(cap);return{k:'syr',a:b?40:MODEL.push,b:b?40:MODEL.push,cap:1,aw:b?'':'push',ar:3.4,f:{x:.15,y:.45,z:0,w:5.9,h:1.1,pit:.55}}}
  const b=/전$/.test(cap);return{k:'vac',lid:1,inn:'ball',s0:b?1:BL[6],s1:b?1:BL[6],ar:1.7,f:{x:0,y:1.1,z:0,w:1.7,h:1.3,pit:.18}}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,escale,arrow,wood,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,edge,rim,tint,mixc,FF}=K;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,ink=(x,c,z,t,X,Y,al)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  /* 투명한 물체: 안쪽 면·바깥 면·윤곽 */
  const clear=(p,ge)=>{M(p,ge,glassIn,0,0,0,1).renderOrder=2;M(p,ge,edge,0,0,0,1).renderOrder=5;const m=M(p,ge,glass,0,0,0,1);m.renderOrder=6;return m};
  /* 떠 있는 이름표(자리는 묶음이 정함) */
  const ftag=(p,t,x,y,z,w)=>{const q=G();q.position.set(x,y,z);p.add(q);q.t=tag(q,t,0,0,w,0);return q};
  const blue=phy('#2F6FC0',{roughness:.32,clearcoat:.6}),gray=phy('#4A5563',{roughness:.42,clearcoat:.3}),redB=phy('#E0452F',{roughness:.3,clearcoat:.7}),whP=phy('#EEF2F5',{roughness:.35,clearcoat:.4}),yel=phy('#F2B33D',{roughness:.35,clearcoat:.5}),AIR='#8FD0F2',YA='#FFC93C';
  /* 돌려 만든 물체의 이음매가 보이지 않게(단면 점 n개, 둘레 S칸) */
  const seam=(ge,n,S)=>{ge.computeVertexNormals();const q=ge.attributes.normal,a=new T.Vector3(),b=new T.Vector3();for(let j=0;j<n;j++){a.fromBufferAttribute(q,j);b.fromBufferAttribute(q,S*n+j);a.add(b).normalize();q.setXYZ(j,a.x,a.y,a.z);q.setXYZ(S*n+j,a.x,a.y,a.z)}q.needsUpdate=true};
  const MK={};MK.gear=()=>K.gearScene(['실험복','보안경','실험용 장갑']);

  /* ── 500 mL 페트병과 공기 주입 마개 ── 손가락으로 누르면 왼쪽 앞이 들어감 */
  const PH=2.72,DY=1.12,DD=new T.Vector3(-.93,0,.37);
  function pet(noCap){const g=G(),P=[[0,.1],[.16,.09],[.27,.03],[.33,.0],[.385,.03],[.415,.1],[.42,.2]];
   for(let y=.26;y<1.9;y+=.045){const rb=[.42,.58,1.46,1.62,1.78].some(q=>Math.abs(q-y)<.024);P.push([rb?.4:.42,y])}
   P.push([.415,1.92],[.4,2.02],[.36,2.14],[.3,2.25],[.235,2.34],[.18,2.42],[.165,2.48],[.165,2.54],[.21,2.55],[.21,2.59],[.165,2.6],[.165,PH]);
   const ge=lat(P,60);clear(g,ge);const B=ge.attributes.position.array.slice(),ps=ge.attributes.position;let d0=0;
   const foot=M(g,tor(.3,.012),rim,0,.05,0,1);foot.rotation.x=HP;[.5,1.54].forEach(y=>{const t=M(g,tor(.402,.007),rim,0,y,0,1);t.rotation.x=HP});
   const kn=G();
   if(!noCap){g.add(kn);const c=G();c.position.y=2.6;g.add(c);injCap(c,kn,2.6)}
   for(let i=0;i<5;i++){const a=i/5*6.283+.3,f=M(g,sph(.12,16),glass,Math.cos(a)*.27,.075,Math.sin(a)*.27,1);f.scale.set(1,.55,1);f.renderOrder=6}
   const hl=[[2.62,.2,.42],[3.55,.09,.2],[.55,.07,.16]].map(q=>{const m=M(g,new T.CylinderGeometry(.424,.424,1.2,8,1,true,q[0]-Math.PI+.55,q[1]),new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:q[2],depthWrite:false}),0,1.04,0,1);m.renderOrder=7;return m});
   contact(g,.05,.02,1.5,1.4,.6);const sh=g.children[g.children.length-1];
   return{g,kn,sh,dent(d){if(d===d0)return;d0=d;hl.forEach(m=>m.visible=d<.02);for(let i=0;i<ps.count;i++){const x=B[i*3],y=B[i*3+1],z=B[i*3+2],r=Math.hypot(x,z)||1,c=Math.max(0,(x*DD.x+z*DD.z)/r),e=d*.3*Math.exp(-Math.pow((y-DY)/.27,2))*c*c*c*(r/.42);ps.setXYZ(i,x-DD.x*e,y,z-DD.z*e)}ps.needsUpdate=true;seam(ge,P.length,60)}}}
  function injCap(c,kn,y0){M(c,cyl(.215,.225,.24,40),blue,0,.12,0);for(let i=0;i<20;i++){const a=i/20*6.283;M(c,cyl(.012,.012,.2,6),blue,Math.cos(a)*.222,.12,Math.sin(a)*.222,1)}M(c,cyl(.15,.17,.1,32),blue,0,.28,0);M(c,cyl(.12,.12,.2,32),whP,0,.4,0);
   kn.position.y=y0;M(kn,cyl(.055,.055,.32,20),steel,0,.62,0);M(kn,cyl(.2,.2,.07,36),yel,0,.8,0);const t=M(kn,sph(.2,28),yel,0,.82,0);t.scale.y=.28}
  MK.pet=()=>{const g=G(),b=pet(),S=1.22,pa=arrow(g,[0,.8,0],[0,.06,0],YA,.08),ta=arrow(g,[-1.25,0,.5],[0,0,0],YA,.075),ai=[0,1,2].map(()=>arrow(g,[0,.24,0],[0,0,0],AIR,.03));b.g.scale.setScalar(S);g.add(b.g);
   return{g,items:[{x:0,y:1.4,z:0,w:1.2,h:.95,pit:.12,n:'500 mL 페트병',bx:[1.1,2.6,1.1,1.4]},{x:0,y:3.4,z:0,w:.9,h:.6,pit:.15,n:'공기 주입 마개',bx:[.9,1.1,.9,3.7]}],noItems:s=>!!s.fx,fit:()=>({x:-.1,y:2.45,z:0,w:3,h:2.8,pit:.14}),
    pose(s,p){const press=s.act==='press',c=press?Math.pow(Math.sin(cl(p)*Math.PI*10),2):0;b.kn.position.y=2.6-c*.17;pa.visible=press&&p<.99;pa.position.y=(2.6+.9-c*.17)*S+.8;
     ai.forEach((a,i)=>{a.visible=press&&p<.99;const u=(p*10+i/3)%1;a.position.set((i-1)*.12,(2.35-u*.9)*S,0);a.scale.setScalar(.6+.4*Math.sin(u*Math.PI))});
     const h=s.act==='touch'?sm(p,.15,.75):s.act==='held'?1:0,d=(s.d||0)*h;b.dent(d);ta.visible=s.act==='touch'||s.act==='held';const e=.42-d*.3+(1-h)*.35+.03;ta.position.set(DD.x*e*S-1.25,DY*S,DD.z*e*S+.5)}}};

  /* ── 전자저울 수평 맞추기 ── */
  function vial(p){M(p,cyl(.2,.2,.07,36),phy('#A9E0C2',{roughness:.2,clearcoat:1}),1.1,.48,.35);const a=M(p,tor(.205,.026),steel,1.1,.515,.35,1),b=M(p,tor(.085,.009),std('#1F6B4A'),1.1,.52,.35,1);a.rotation.x=b.rotation.x=HP;const u=M(p,sph(.05,18),std('#FFFFFF'),1.1,.525,.35,1);u.scale.y=.5;return u}
  const btnT=e=>[['전원',.62],['영점',1.02]].forEach(a=>decal(e.g,.36,.16,(x,w,h)=>ink(x,'#E6EDF1',h*.86,a[0],w/2,h*.55),a[1],.485,1.27,{rx:-HP}));
  MK.lvl=()=>{const g=G(),A=G(),e=escale(),bub=vial(e.g);btnT(e);A.add(e.g);g.add(A);const s=new T.Shape();s.moveTo(-1.9,0);s.lineTo(1.9,0);s.lineTo(1.9,.5);s.closePath();const wd=M(g,new T.ExtrudeGeometry(s,{depth:3.1,bevelEnabled:false}),wood('#C99A5E'),0,0,-1.45),an=Math.atan2(.5,3.8);
   return{g,items:[{x:1.1,y:.5,z:.35,w:.6,h:.42,pit:.95,n:'수평 표시',bx:[.6,.4,.6,.5]}],noItems:s=>!s.on||!!s.fx,fit:s=>({x:.1,y:.55,z:.15,w:2.7,h:1.35,pit:.62}),
    pose(s,p){const q=s.on?(s.fx?p:1):0,up=sm(q,0,.3)*(1-sm(q,.55,.8));A.position.set(0,.24*(1-sm(q,.3,.5))+up*.75,0);A.rotation.z=an*(1-sm(q,.2,.5));wd.position.x=-5.2*sm(q,.2,.6);wd.visible=q<.6;
     const o=1-sm(q,.6,.95);bub.position.x=1.1-0+.12*(o)*1;bub.position.z=.35-.04*o}}};

  /* ── 공기를 빼는 장치: 투명한 용기 · 단추가 있는 뚜껑 · 손 펌프 ── */
  const VH=1.72;
  function vjar(){const g=G(),r=.98;clear(g,lat([[0,.05],[.8,.05],[.86,.0],[.93,.03],[.96,.14],[.97,.3],[r,1.5],[1.0,1.55],[1.04,1.57],[1.04,VH]],72));const t=M(g,tor(1.04,.022),rim,0,VH-.01,0,1);t.rotation.x=HP;const b=M(g,tor(.88,.018),rim,0,.03,0,1);b.rotation.x=HP;
   for(let i=1;i<4;i++){const l=M(g,new T.TorusGeometry(.978,.006,6,24,.5),rim,0,.35+i*.27,0,1);l.rotation.set(HP,0,1.32)}contact(g,.06,.03,3.1,2.9,.6);g.sh=g.children[g.children.length-1];return g}
  function vlid(){const g=G();M(g,lat([[0,.0],[1.0,.0],[1.0,-.1],[1.1,-.1],[1.13,-.04],[1.13,.1],[1.08,.16],[.5,.2],[.46,.17],[.3,.17],[.27,.27],[0,.27]],72),gray);const o=M(g,tor(1.13,.014),std('#7C8896'),0,.03,0,1);o.rotation.x=HP;
   M(g,cyl(.19,.21,.1,36),phy('#2F3843',{roughness:.4}),0,.3,0);const b=M(g,cyl(.115,.115,.1,32),redB,0,.39,0);return{g,b}}
  /* 원점 = 뚜껑 단추 위에 닿는 곳 */
  function vpump(){const g=G(),h=G();M(g,cyl(.2,.25,.16,32),dark,0,.04,0);M(g,cyl(.2,.2,1.05,36),blue,0,.62,0);M(g,cyl(.215,.215,.07,36),phy('#1D4A80',{roughness:.35}),0,.3,0);M(g,cyl(.22,.2,.12,36),phy('#1D4A80',{roughness:.35}),0,1.18,0);g.add(h);M(h,cyl(.045,.045,.95,18),steel,0,1.0,0);const bar=M(h,new T.CapsuleGeometry(.1,.78,8,20),dark,0,1.48,0);bar.rotation.z=HP;M(h,cyl(.09,.07,.16,20),dark,0,1.38,0);return{g,h}}
  /* 묶은 고무풍선: 바닥에 닿은 곳이 원점, s로 크기 */
  const RX=.35,RY=.42;
  const balG=(()=>{const P=[[0,RY]];for(let i=1;i<=22;i++){const a=i/22*2.78;P.push([Math.sin(a)*RX*(1-.05*Math.max(0,-Math.cos(a))),Math.cos(a)*RY-(a>2.2?(a-2.2)*.09:0)])}P.push([.07,-RY-.1],[.05,-RY-.15]);return lat(P.reverse(),48)})();
  const balM=phy('#E2472F',{roughness:.22,clearcoat:1,clearcoatRoughness:.12,transparent:true,opacity:.93}),clipM=phy('#2F8F5B',{roughness:.4,clearcoat:.4});
  function bclip(){const g=G();M(g,box(.42,.07,.08),clipM,0,0,.045);M(g,box(.42,.07,.05),clipM,0,0,-.045);M(g,cyl(.05,.05,.075,16),clipM,-.21,0,0);M(g,box(.06,.1,.17),clipM,.2,0,0);return g}
  function bal(clip){const g=G(),q=G();q.rotation.z=1.02;q.position.y=.375;g.add(q);M(q,balG,balM);M(q,lat([[.05,-RY-.14],[.055,-RY-.24],[.1,-RY-.3],[.085,-RY-.31]],24),balM);const c=bclip();c.position.y=-RY-.19;c.visible=clip!==0;q.add(c);return{g,q,c}}
  /* 처음 크기(점선): 언제나 카메라 쪽을 보는 판 */
  const ghost=()=>{const w=.98,h=.98,m=decal(new T.Group(),w,h,(x,W,H)=>{x.strokeStyle='#FFFFFF';x.lineWidth=11;x.setLineDash([30,20]);x.lineCap='round';x.translate(W/2,H/2);x.rotate(-1.02);x.beginPath();x.ellipse(0,0,RX/w*W+4,RY/h*H+4,0,0,7);x.stroke()},0,.38,0,{mat:{depthTest:false,emissive:'#FFFFFF',emissiveIntensity:.6}});m.renderOrder=20;return m};
  function marshes(){const g=G(),m=std('#FFF7F4',{roughness:.95}),t=std('#FFE3E8',{roughness:.95}),r=rshape(.42,.42,.2);[[-.27,0,0],[.27,0,.05],[0,.37,.02]].forEach((a,i)=>{const s=[];for(let k=0;k<=5;k++){const q=k/5*HP;s.push([.19+.055*Math.sin(q),.055-.055*Math.cos(q)])}for(let k=0;k<=5;k++){const q=k/5*HP;s.push([.19+.055*Math.cos(q),.315+.055*Math.sin(q)])}const o=M(g,lat([[0,0]].concat(s,[[0,.37]]),36),i%2?t:m,a[0],a[1],a[2]);o.rotation.y=i})
   return g}
  function gauge(p,x){const q=G(),on=std('#F08A32',{emissive:'#C05A10',emissiveIntensity:.5,roughness:.4}),off=std('#E9EEF1',{transparent:true,opacity:.5,roughness:.6}),L=[0,1].map(i=>[0,1,2,3,4].map(k=>M(q,box(.78,.34,.5),off,i*1.15-.57,.24+k*.41,0)));['4번','8번'].forEach((t,i)=>tag(q,t,i*1.15-.57,.72,.9,-.5));const c=ftag(q,'펌프질 힘든 정도',0,2.62,0,2.3);q.position.x=x;p.add(q);
   return(e,go,p)=>{q.visible=!!e;if(e)L.forEach((a,i)=>a.forEach((m,k)=>{m.material=k<(go===i?Math.min(e[i],Math.floor(cl(p*1.3)*5.01)):e[i])?on:off}))}}
  MK.vac=()=>{const g=G(),J=vjar(),L=vlid(),P=vpump(),B=bal(),W=marshes(),gh=ghost(),ga=gauge(g,3.3),E=escale(),fl=flatB(),gl=ftag(g,'점선: 처음 크기',-2.1,1.2,.3,2),da=arrow(g,[0,.95,0],[0,.05,0],YA,.07),inA=[[-1,.5],[1,.5],[-.55,1.25],[.55,1.25]].map(d=>arrow(g,[d[0]*.75,.62,d[1]*.3],[d[0]*.2,.08,0],AIR,.045)),oA=[-1,1].map(d=>arrow(g,[d*.3,0,.15],[d*.95,.3,.25],AIR,.045));
   const lsh=contact(g,0,0,3.2,3,.6),psh=contact(g,0,0,1.8,2.6,.5),bsh=contact(g,0,0,1.5,1.4,.6);g.add(J,L.g,P.g,B.g,W,gh,E.g,fl);fl.position.set(-2.0,0,.55);fl.scale.setScalar(1.15);E.lcd.set('0.0','g');
   const LS=[2.75,.1,.1],LT=[0,VH,0],PT=[0,VH+.44,0],PS=[-2.0,.24,.35],TB=[-.0,.05,0],BS=[-2.15,0,.35];
   return{g,items:[],fit:s=>s.mv==='down'||s.eff?{x:0,y:1.95,z:0,w:4.6,h:2.15,pit:.2}:!s.lid&&!s.pump?s.out||s.flat?{x:.65,y:1.05,z:.1,w:3.9,h:1.5,pit:.32}:{x:.9,y:1.05,z:.1,w:3.4,h:1.5,pit:.32}:s.pl||(s.lid&&!s.pump)||s.mv==='open'?{x:s.pl?0:.4,y:1.35,z:.1,w:s.pl?4.4:3.7,h:1.75,pit:.28}:{x:0,y:2,z:0,w:3.6,h:2.25,pit:.17},
    pose(s,p){const m=s.mv||'',X=s.eff||m==='down'?-.4:0;let u=m==='down'?p:1;E.g.visible=!!s.eff;E.g.position.set(-3.3,0,-.5);
     const jx=m==='down'?LP(-3.3,X,sm(u,.05,.6)):X,jy=m==='down'?.66*(1-sm(u,.35,.62))+Math.sin(sm(u,.05,.6)*Math.PI)*.45:0,jz=m==='down'?-.75*(1-sm(u,.05,.6)):0;J.position.set(jx,jy,jz);J.sh.visible=jy<.02;
     /* 뚜껑 */
     let l=s.lid?1:0;if(m==='close')l=sm(p,.1,.92);else if(m==='open')l=1-sm(p,.6,1);else if(m==='lift')l=1-sm(p,.1,.92);else if(m==='put')l=sm(p,.36,.66);
     const h=Math.sin(l*Math.PI)*.75;L.g.position.set(LP(LS[0],LT[0],sm(l,.15,.85))+jx,LP(LS[1],LT[1],sm(l,0,.7))+h+jy,LP(LS[2],0,l)+jz);lsh.visible=l<.02;lsh.position.set(LS[0]+jx,.006,LS[2]);
     /* 단추 누르기 */
     const bp=m==='open'?sm(p,.06,.2)*(1-sm(p,.5,.6)):m==='btn'?sm(p,.3,.42)*(1-sm(p,.85,.95)):0;L.b.position.y=.39-.05*bp;da.visible=(m==='open'&&p<.56)||(m==='btn'&&p>.2&&p<.9);da.position.set(jx,L.g.position.y+1.42-.05*bp+.12*(1-bp),0);
     const fl0=m==='open'?p>.2&&p<.55:m==='btn'?p>.4&&p<.9:false;inA.forEach((a,i)=>{a.visible=fl0;const w=(p*7+i*.25)%1;const d=[[-1,.5],[1,.5],[-.55,1.25],[.55,1.25]][i];a.position.set(jx+d[0]*.75,L.g.position.y+.98-w*.16,d[1]*.3+.1);a.scale.setScalar(.85+.15*Math.sin(w*6.28))});
     /* 펌프 */
     let q=s.pump?1:0,side=0;if(m==='down')q=sm(p,.62,.95);else if(m==='put')q=sm(p,.66,.96);else if(m==='btn'&&!s.nf){q=0;side=sm(p,0,.24)}else if(s.pl)side=1;
     P.g.visible=q>.01||(!!s.pl&&!s.nf);if(s.pl&&!s.nf){hop(P.g,PT,PS,side,.55);P.g.rotation.z=side*HP;P.g.rotation.y=side*.5;psh.visible=side>.98;psh.position.set(PS[0]-.75,.006,PS[2]+.3);psh.rotation.z=.5}else{P.g.rotation.set(0,0,0);psh.visible=false;P.g.position.set(jx,VH+.44+(1-q)*1.6+jy,jz)}
     const k=s.st||4,c=m==='pump'?Math.sin(p*Math.PI*2*k-HP)*.5+.5:0;P.h.position.y=m==='pump'?-.0+c*.42-.0:.0;oA.forEach((a,i)=>{const d=i?1:-1,on=m==='pump'&&Math.cos(p*Math.PI*2*k-HP)>0&&p<.99;a.visible=on;a.position.set(jx+d*.34,VH+.5,.2)});
     /* 속에 든 것 */
     const v=LP(s.s0||1,s.s1||1,m==='btn'?sm(p,.42,.86):m==='pump'?sm(p,.04,.96):1);B.g.visible=s.inn==='ball';W.visible=s.inn==='marsh';B.g.scale.setScalar(v);W.scale.setScalar(v);W.position.set(jx,.06,0);
     bsh.visible=!!s.out;bsh.position.set(BS[0],.006,BS[2]);if(s.out)B.g.position.set(...BS);else if(m==='put')hop(B.g,BS,TB,cl(p/.34),2.3-0);else B.g.position.set(jx,.05,0);
     gh.visible=!!s.gh&&s.inn==='ball';gh.position.set(jx,.425,0);gl.visible=gh.visible&&!s.nl;gl.position.set(s.pl?-1.95:-2.05,s.pl?1.5:1.2,.3);
     if(!gh.parent||gh.parent!==g)g.add(gh);fl.visible=!!s.flat;ga(s.eff||(m==='down'?[0,0]:null),m==='pump'?s.go:-1,p);E.g.visible=!!s.eff||m==='down'}}};

  /* 바람이 들지 않은 고무풍선(납작하게 누움) */
  function flatB(cut){const g=G(),s=new T.Shape();if(cut){s.moveTo(-.09,.0);s.lineTo(.09,.0);s.lineTo(.07,-.34);s.lineTo(.12,-.4);s.lineTo(-.12,-.4);s.lineTo(-.07,-.34);s.closePath()}else{s.moveTo(-.07,.3);s.bezierCurveTo(-.12,.05,-.33,-.1,-.32,-.45);s.bezierCurveTo(-.3,-.82,.3,-.82,.32,-.45);s.bezierCurveTo(.33,-.1,.12,.05,.07,.3);s.lineTo(.07,.55);s.lineTo(.12,.63);s.lineTo(-.12,.63);s.lineTo(-.07,.55);s.closePath()}
   const m=M(g,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.03,bevelThickness:.045,bevelSegments:5,curveSegments:20}),phy('#D8402B',{roughness:.5,clearcoat:.25}),0,.05,0);m.rotation.x=-HP;if(!cut){const k=M(g,new T.TorusGeometry(.1,.02,10,24),phy('#B8321F',{roughness:.5}),0,.07,-.62);k.scale.set(1.1,.45,1)}return g}
  /* ── 집기병과 입구에 씌운 고무풍선 ── */
  const JH=1.9,JM=.47;
  function gjar(){const g=G();clear(g,lat([[0,.09],[.4,.07],[.52,.0],[.585,.05],[.6,.14],[.6,1.42],[.585,1.52],[.53,1.62],[.485,1.68],[JM,1.74],[JM,JH-.05],[.55,JH-.05],[.57,JH-.03],[.57,JH],[JM-.01,JH]],64));const t=M(g,tor(.56,.022),rim,0,JH-.02,0,1);t.rotation.x=HP;contact(g,.05,.02,1.9,1.8,.6);g.sh=g.children[g.children.length-1];return g}
  const rubM=phy('#E2472F',{roughness:.3,clearcoat:.8,side:T.DoubleSide}),bandM=std('#8A5A2B',{roughness:.7});
  /* set(k): 막이 올라온 정도(+ 부풂, − 병 안으로) */
  function memb(){const g=G(),N=18,P=[];for(let i=0;i<=N;i++)P.push([JM*i/N*1.04+1e-4,0]);P.push([.575,.0],[.6,-.03],[.6,-.12],[.545,-.15],[.52,-.24],[.535,-.3]);const S=48,ge=lat(P,S),ps=ge.attributes.position;M(g,ge,rubM);let v=null;const b=M(g,tor(.545,.03),bandM,0,-.17,0);b.rotation.x=HP;
   return{g,b,set(k){if(k===v)return;v=k;const a=k*(k>=0?.66:.98),n=P.length;for(let i=0;i<=S;i++)for(let j=0;j<=N;j++){const u=j/N,q=k>=0?Math.pow(Math.max(0,1-u*u),.62):Math.pow(Math.max(0,1-u*u),.72),fat=k>0?1+.16*k*Math.sin(u*Math.PI)*u:1,r=JM*1.04*u*fat,w=i/S*6.28318;ps.setXYZ(i*n+j,Math.sin(w)*r+0,a*q+.012,Math.cos(w)*r)}ps.needsUpdate=true;seam(ge,n,S)}}}
  const capJar=()=>{const g=gjar(),m=memb();m.g.position.y=JH;g.add(m.g);return{g,m}};
  /* ── 수조 ── */
  const TW=3.4,TH=1.5,TD=1.75,WL=1.12;
  const smokeT=tex(canvas(128,128,x=>{const q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.5,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}));
  const iceM=phy('#F3FAFE',{roughness:.12,transparent:true,opacity:.72,clearcoat:1,envMapIntensity:1.2}),iceG=rbox(.36,.32,.34,.06);
  function trough(kind){const g=G(),hot=kind==='hot',pl=phy('#DCEBF3',{transparent:true,opacity:.2,roughness:.05,clearcoat:1,depthWrite:false,envMapIntensity:1.3}),t=.05;
   M(g,box(TW,t,TD),pl,0,t/2,0,1).renderOrder=2;[[0,TH/2,-TD/2,TW,TH,t],[0,TH/2,TD/2,TW,TH,t],[-TW/2,TH/2,0,t,TH,TD],[TW/2,TH/2,0,t,TH,TD]].forEach((a,i)=>{M(g,box(a[3],a[4],a[5]),pl,a[0],a[1],a[2],1).renderOrder=i===1?8:2});
   const rm=phy('#C9DCE7',{roughness:.12,transparent:true,opacity:.75,clearcoat:1});[[0,TD/2,TW+.12,.12],[0,-TD/2,TW+.12,.12],[TW/2,0,.12,TD],[-TW/2,0,.12,TD]].forEach(a=>M(g,box(a[2],.07,a[3]),rm,a[0],TH,a[1],1).renderOrder=9);[-1,1].forEach(a=>[-1,1].forEach(b=>M(g,box(.06,TH,.06),rm,a*TW/2,TH/2,b*TD/2,1).renderOrder=9));
   const wm=phy(hot?'#F7B183':'#7FC0E8',{transparent:true,opacity:hot?.5:.48,emissive:hot?'#C4622A':'#000000',emissiveIntensity:hot?.28:0,roughness:.06,clearcoat:.8,depthWrite:false});M(g,box(TW-.1,WL,TD-.1),wm,0,.05+WL/2,0,1).renderOrder=4;const sf=M(g,new T.PlaneGeometry(TW-.1,TD-.1),phy(hot?'#FBD6BE':'#C4E4F6',{transparent:true,opacity:.35,roughness:.05,clearcoat:1,depthWrite:false}),0,.055+WL,0,1);sf.rotation.x=-HP;sf.renderOrder=5;
   M(g,box(TW-.08,.02,.02),phy(hot?'#E08A56':'#4E9CCB',{transparent:true,opacity:.8}),0,.05+WL,TD/2-.02,1).renderOrder=9;
   const st=[];if(hot)for(let i=0;i<12;i++){const m=new T.Sprite(new T.SpriteMaterial({map:smokeT,transparent:true,opacity:.4,depthWrite:false}));m.renderOrder=12;g.add(m);st.push(m)}
   else[[-1.35,.5,.3],[-1.05,-.5,.9],[-.95,.15,.2],[1.0,.45,1.1],[1.35,-.05,.5],[1.0,-.55,.7],[-1.4,-.35,1.3],[.85,-.05,.1],[-.35,.68,.8],[.3,-.68,.4],[.45,.68,1.4]].forEach((a,i)=>{const m=M(g,iceG,iceM,a[0],WL-.12+rnd(i,3)*.06,a[1],1);m.rotation.set(rnd(i,5)*.5-.25,a[2]*2,rnd(i,7)*.5-.25);m.renderOrder=3;m.castShadow=true});
   contact(g,.05,.05,TW*1.35,TD*1.7,.6);return{g,steam(t){st.forEach((m,i)=>{const u=((t||0)/3600+i*.29)%1,x=(i%6-2.5)*.56;m.position.set(x+Math.sin(u*5+i)*.1,WL+.1+u*1.15,(i%3-1)*.45);const k=.35+u*.55;m.scale.set(k,k*1.25,1);m.material.opacity=Math.sin(u*Math.PI)*.32})}}}
  function towelT(){return tex(canvas(256,256,(x,w,h)=>{x.fillStyle='#F6CB72';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,255,255,.22)':'rgba(150,100,20,.14)';x.fillRect(rnd(i,2)*w,rnd(i,3)*h,3,3)}x.fillStyle='#E0506B';x.fillRect(0,h*.78,w,h*.05);x.fillRect(0,h*.87,w,h*.03)}))}
  const twM=std('#FFFFFF',{map:towelT(),roughness:.95,side:T.DoubleSide});
  const twF=()=>{const g=G();for(let i=0;i<3;i++)M(g,rbox(1.15-i*.02,.1,.8,.08),twM,0,i*.095,i*.01);contact(g,0,0,1.9,1.5,.5);return g};
  MK.tank=()=>{const g=G(),H=trough('hot'),I=trough('ice'),A=capJar(),A2=capJar(),tf=twF(),sg=[];H.g.position.x=-2.5;I.g.position.x=2.5;g.add(H.g,I.g,A.g,A2.g,tf);tf.position.set(.05,0,1.2);tf.rotation.y=.2;
   const tc=new T.CylinderGeometry(.66,.68,.8,40,1,true,-1.9,3.8),cl1=M(g,tc,twM),tl=[tag(g,'뜨거운 물',-2.5,1.25,1.5,-.5),tag(g,'얼음물',2.5,1.25,1.3,-.5)];const X={hot:-2.5,ice:2.5,mid:0},Y={hot:.06,ice:.06,mid:0};
   return{g,items:[],live:s=>!s.alone,fit:()=>({x:0,y:1.35,z:.1,w:5.3,h:1.65,pit:.3}),
    pose(s,p,t){H.g.visible=I.g.visible=!s.alone;if(!s.alone)H.steam(t);tl.forEach(q=>q.visible=!s.nl&&!s.alone);const bo=s.pos==='both';A2.g.visible=bo;const wp=s.tw&&s.fx,mvT=wp?.42:1;
     const ps=bo?'hot':s.pos;if(s.from&&s.fx)hop(A.g,[X[s.from],Y[s.from],0],[X[ps],Y[ps],0],cl(p/mvT),1.75);else A.g.position.set(X[ps],Y[ps],0);A.g.sh.visible=ps==='mid'&&(!s.from||!s.fx||p/mvT>.96);
     A.m.g.visible=!!s.cap;A.m.set(bo?MM.hot:LP(s.m0,s.m1,!s.fx||s.m0===s.m1?1:s.tw?sm(p,.1,.9):sm(p,.05,.95)));if(bo){A2.g.position.set(X.ice,Y.ice,0);A2.g.sh.visible=false;A2.m.set(MM.ice)}
     const rb=!!wp&&p>.46&&p<.97;cl1.visible=rb;if(rb){const u=(p-.46)/.51;cl1.position.set(0,.85+Math.sin(u*Math.PI*5)*.42,0);cl1.rotation.y=Math.sin(u*Math.PI*3)*.5}tf.visible=!!s.tw&&!rb}}};
  /* 고무풍선 잘라 씌우기 */
  function sciss(){const g=G(),r=phy('#D8402B',{roughness:.35,clearcoat:.6}),L=[-1,1].map(d=>{const h=G(),s=new T.Shape();s.moveTo(-.05*d,.05);s.lineTo(.045*d,.02);s.lineTo(.02*d,-1.0);s.lineTo(-.06*d,-.86);s.closePath();const b=M(h,new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),steel,0,0,0);b.rotation.x=HP;b.position.y=.09+d*.02;b.scale.y=1;
    const o=M(h,new T.TorusGeometry(.2,.05,12,32),r,d*.2,.09,.62);o.rotation.x=HP;o.scale.set(.85,1.25,1);cane(h,[0,.09,0],[d*.1,.09,.42],.045,r);h.position.y=0;g.add(h);return h});M(g,cyl(.05,.05,.12,20),steel,0,.1,0);
   g.open=a=>{L[0].rotation.y=a;L[1].rotation.y=-a};g.open(.16);return g}
  const bandO=()=>{const g=G(),m=M(g,tube([[.36,.04,0],[.27,.04,.24],[0,.04,.3],[-.28,.04,.22],[-.38,.04,-.02],[-.25,.04,-.25],[.03,.04,-.28],[.29,.04,-.22],[.36,.04,0]],.028,60),bandM);return g};
  MK.capj=()=>{const g=G(),A=capJar(),f=flatB(),nk=flatB(1),s=sciss(),b=bandO(),bs=contact(g,1.9,.55,1.6,1.7,.35);A.g.position.x=-1.5;g.add(A.g,f,nk,s,b);
   return{g,items:[],fit:()=>({x:.4,y:1.05,z:.3,w:3.5,h:1.5,pit:.42}),pose(q,p){const u=q.on?(q.fx?p:1):0,c=sm(u,0,.3),dn=sm(u,.34,.7);f.visible=u<.34;f.position.set(.45,0,.55);f.rotation.y=.25;f.scale.setScalar(1.25);nk.visible=u>=.34;nk.position.set(.42,0,1.05);nk.rotation.y=.25+Math.PI;nk.scale.setScalar(1.25);
     s.position.set(LP(2.05,.95,c)+LP(0,1.1,sm(u,.34,.6)),.02,LP(.7,.05,c)+LP(0,.65,sm(u,.34,.6)));s.rotation.y=LP(.35,1.3,c)*(1-sm(u,.34,.6))+.35*sm(u,.34,.6);s.scale.setScalar(1.05);s.open(u>.02&&u<.34?.12+.12*Math.cos(u*60):.16);bs.visible=true;
     A.m.g.visible=u>=.34;A.m.set(0);A.m.g.position.y=JH+(1-dn)*1.15;A.m.g.rotation.z=(1-dn)*.25;const bd=sm(u,.72,.98);A.m.b.visible=u>.9;b.visible=u<=.9;hop(b,[2.95,0,.75],[-1.5,JH-.2,0],bd,.9);b.scale.setScalar(LP(1,1.45,bd))}}};
  /* ── 더 알아보기: 차가운 빈 병과 동전 ── */
  MK.coin=()=>{const g=G(),B=G(),gr=phy('#8CCDB4',{transparent:true,opacity:.34,roughness:.05,clearcoat:1,depthWrite:false,envMapIntensity:1.4}),gi=gr.clone();gi.side=T.BackSide;gi.opacity=.22;const ge=lat([[0,.1],[.35,.08],[.48,.0],[.54,.06],[.55,.16],[.55,1.35],[.52,1.55],[.42,1.76],[.28,1.95],[.2,2.1],[.185,2.25],[.185,2.52],[.23,2.53],[.24,2.6],[.23,2.66],[.17,2.67]],64);g.add(B);M(B,ge,gi,0,0,0,1).renderOrder=2;M(B,ge,edge,0,0,0,1).renderOrder=5;M(B,ge,gr,0,0,0,1).renderOrder=6;contact(g,.05,.03,1.9,1.8,.65);
   const dm=new T.InstancedMesh(sph(.022,8),phy('#FFFFFF',{transparent:true,opacity:.8,roughness:.05,clearcoat:1}),110),o=new T.Object3D();for(let i=0;i<110;i++){const a=rnd(i,1)*6.283,y=.12+rnd(i,2)*1.25,k=.6+rnd(i,3)*.9;o.position.set(Math.cos(a)*.553,y,Math.sin(a)*.553);o.scale.set(k,k*1.15,k);o.updateMatrix();dm.setMatrixAt(i,o.matrix)}dm.renderOrder=7;B.add(dm);
   const cg=G(),cm=phy('#D9A93A',{metalness:.85,roughness:.32});g.add(cg);M(cg,cyl(.29,.29,.05,48),cm,0,.025,0);[-1,1].forEach(d=>{const r=M(cg,tor(.27,.018),cm,0,.025+d*.025,0,1);r.rotation.x=HP});decal(cg,.42,.42,(x,w,h)=>{x.strokeStyle='#8A6414';x.lineWidth=10;x.beginPath();x.arc(w/2,h/2,w*.4,0,7);x.stroke();ink(x,'#8A6414',w*.42,'10',w/2,h*.53)},0,.058,0,{rx:-HP});const wt=M(g,tor(.2,.022),phy('#DDF1FA',{transparent:true,opacity:.7,roughness:.05}),0,2.68,0,1);wt.rotation.x=HP;
   const hw=new T.MeshStandardMaterial({color:'#FF9A4D',emissive:'#FF7A1F',emissiveIntensity:.7,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false}),W=[-1,1].map(d=>{const m=M(g,new T.CylinderGeometry(.6,.6,1.05,36,1,true,d>0?.35:Math.PI+.35,Math.PI-.7),hw,0,.8,0,1);m.renderOrder=9;return m}),ar=[-1,1].map(d=>arrow(g,[d*1.75,.8,.2],[d*.72,.8,.1],'#FFA24D',.085)),tg=ftag(g,'두 손으로 감싼 곳',1.55,.95,.2,1.9);
   return{g,items:[{x:0,y:2.65,z:0,w:.9,h:.55,pit:.35,n:'동전',bx:[.8,.7,.8,2.75]}],noItems:s=>!!s.fx,fit:()=>({x:.2,y:1.5,z:0,w:3.3,h:1.72,pit:.2}),
    pose(s,p){const u=s.on?(s.fx?sm(p,0,.25):1):0;W.forEach(m=>{m.visible=u>.02;m.scale.set(1+(1-u)*.8,1,1+(1-u)*.8)});hw.opacity=.42*u;ar.forEach((a,i)=>{a.visible=u>.02;a.position.x=0+(i?1:-1)*(1-u)*.6+(i?1.75:-1.75)*1});tg.visible=u>.6;
     const j=s.fx&&p>.35&&p<.98?Math.pow(Math.max(0,Math.sin((p-.35)*Math.PI*2*4.5)),1.5):0;cg.position.set(0,2.68+j*.05,0);cg.rotation.z=j*.3;cg.position.x=j*.03}}};

  /* ── 주사기(눕힘): 눈금 0~60 mL, 큰 눈금 10·작은 눈금 2 ── */
  const SR=.42,SY0=.52,Xv=v=>SX0+v*SU;
  function syrg(){const g=G(),A=G();g.add(A);const L=60*SU+.62,ge=lat([[.1,-.62],[.1,-.12],[.13,-.1],[.36,-.03],[SR,.04],[SR,L]],56);ge.rotateZ(-HP);const B=G();B.position.set(SX0,SY0,0);A.add(B);clear(B,ge);
   const fl=M(B,(()=>{const s=rshape(1.36,.62,.28);return new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:3})})(),phy('#DCE8EF',{roughness:.25,transparent:true,opacity:.85,clearcoat:.8}),L,0,0);fl.rotation.y=HP;fl.rotation.z=HP*0;
   /* 눈금 띠: 통 위쪽에 둥글게 */
   const w=2620,h=260,t=tex(canvas(w,h,(x)=>{x.fillStyle='rgba(250,252,253,.93)';x.fillRect(0,0,w,h);const X=v=>40+v*38;for(let v=0;v<=60;v+=2){const b=v%10===0;x.fillStyle='#141C26';x.fillRect(X(v)-(b?4:2.5),h-(b?120:66),b?8:5,b?120:66);if(b)ink(x,'#141C26',92,String(v),X(v)+(v===0?14:0),h-178)}ink(x,'#141C26',72,'mL',w-160,h-172)}));t.generateMipmaps=true;
   const wL=(w)/(38)*SU,off=-40/(38)*SU,a0=.12,a1=1.05,N=14,P=[],U=[],I=[];for(let i=0;i<=N;i++){const a=a0+(a1-a0)*i/N;[0,1].forEach(k=>{P.push(off+k*wL,Math.sin(a)*(SR+.008),Math.cos(a)*(SR+.008));U.push(k,i/N)})}for(let i=0;i<N;i++){const q=i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(P,3));sg.setAttribute('uv',new T.Float32BufferAttribute(U,2));sg.setIndex(I);sg.computeVertexNormals();const sm0=M(B,sg,new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.25,side:T.DoubleSide}),0,0,0,1);sm0.renderOrder=8;
   /* 피스톤 */
   const Q=G();Q.position.y=SY0;A.add(Q);const rb=std('#20262D',{roughness:.55}),rg=lat([[0,0],[.3,.0],[.395,.05],[.4,.09],[.37,.1],[.37,.16],[.4,.17],[.4,.23],[.3,.25],[0,.25]],48);rg.rotateZ(-HP);M(Q,rg,rb);const rd=phy('#F1F4F6',{roughness:.35,clearcoat:.4});M(Q,box(5.55,.46,.07),rd,3.02,0,0);M(Q,box(5.55,.07,.46),rd,3.02,0,0);const pl=M(Q,cyl(.5,.5,.1,44),rd,5.82,0,0);pl.rotation.z=HP;[.6,2.1,3.6,4.9].forEach(x=>{const d=M(Q,cyl(.27,.27,.04,28),rd,x,0,0);d.rotation.z=HP});
   const cp=G();const c0=M(cp,cyl(.2,.24,.42,32),blue,0,0,0);c0.rotation.z=HP;for(let i=0;i<14;i++){const a=i/14*6.283,q=M(cp,cyl(.014,.014,.34,6),blue,.0,Math.cos(a)*.225,Math.sin(a)*.225,1);q.rotation.z=HP}A.add(cp);
   /* 받침 둘(구르지 않게) */
   const sup=[.7,4.5].map(x=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(.5,.42);s.absarc(0,SY0,SR+.01,-.12*Math.PI,-.88*Math.PI,true);s.lineTo(-.5,.42);s.closePath();const m=M(g,new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false}),wood('#C99A5E'),SX0+x-.09,0,0);m.rotation.y=HP;m.position.x=SX0+x-.09;return m});
   const sh=contact(g,-1.6,.1,8,1.7,.5);return{g,A,Q,cp,sup,sh}}
  const capAt=[SX0-.45,SY0,0];
  MK.syr=()=>{const I0={x:0,y:.55,z:.1,w:1.6,h:.62,pit:.62,n:'피스톤 끝과 눈금',bx:[6,1,1.1,.5]},S=syrg(),g=S.g,pa=arrow(g,[0,0,0],[-1.05,0,0],YA,.09),ra=arrow(g,[0,0,0],[1.1,0,0],YA,.09),ha=arrow(g,[0,0,0],[-1.25,0,0],'#FF6B57',.12);
   return{g,items:[I0],noItems:s=>!!s.fx,fit:s=>({x:.25,y:.5,z:0,w:s.aw?6.15:5.5,h:1.4,pit:.6}),
    pose(s,p){const u=s.fx?sm(p,.12,.9):1,v=LP(s.a,s.b,u);S.Q.position.x=Xv(v);const e=Xv(v)+5.9;pa.visible=s.aw==='push'||s.aw==='off'&&p<.3;pa.position.set(e+1.12+(s.aw==='off'?sm(p,0,.3)*.8:0),SY0,.0);ra.visible=s.aw==='pull';ra.position.set(e+.12,SY0,0);ha.visible=s.aw==='hard';ha.position.set(e+1.3+Math.sin(p*40)*.04,SY0,0);
     S.cp.visible=!!s.cap||!!s.loose;if(s.cap){const q=s.fx==='cap'?p:1;hop(S.cp,[SX0+.5,.24,1.35],capAt,cl(q*1.25),.5);if(q>=1)S.cp.position.set(...capAt)}else S.cp.position.set(SX0+.5,.24,1.35);
     I0.x=Xv(s.b)+.3}}};
  /* ── 고무풍선 묶기 ── */
  function injr(){const g=G(),h=G(),gr=phy('#4FAE72',{roughness:.35,clearcoat:.5}),gd=phy('#2E7A4C',{roughness:.4});M(g,cyl(.2,.2,1.0,36),gr,0,.85,0);M(g,cyl(.215,.215,.08,36),gd,0,1.36,0);M(g,cyl(.215,.215,.08,36),gd,0,.36,0);M(g,cyl(.18,.05,.24,32),gd,0,.22,0);M(g,cyl(.045,.035,.26,20),whP,0,.0,0);g.add(h);M(h,cyl(.04,.04,.7,16),steel,0,1.62,0);const b=M(h,new T.CapsuleGeometry(.08,.6,8,18),dark,0,1.98,0);b.rotation.z=HP;return{g,h}}
  MK.tie=()=>{const g=G(),B=bal(0),f=flatB(),J=injr(),c=bclip(),bs=contact(g,-.3,0,1.6,1.5,.55),js=contact(g,1.6,.1,2.4,1,.45),cs=contact(g,.35,1.35,.9,.5,.4);const W=G();W.add(J.g);g.add(B.g,f,W,c);
   return{g,items:[],fit:()=>({x:.25,y:.7,z:.3,w:3,h:1.2,pit:.42}),pose(s,p){const u=s.on?(s.fx?p:1):0,in0=u<=0;f.visible=in0;f.position.set(-1.2,0,.35);f.rotation.y=-.5;f.scale.setScalar(1.25);B.g.visible=!in0;const z=LP(.35,1.35,sm(u,.12,.62));B.g.scale.setScalar(z);B.g.position.set(-.5,0,0);bs.visible=!in0;bs.position.x=-.5;
     /* 주입기: 풍선 목에 꽂혀 있다가 옆으로 */
     const q=1.02,nx=Math.sin(q)*(RY+.34),ny=.375-Math.cos(q)*(RY+.34),o=sm(u,.66,.86),n=[-.5+nx*z,ny*z,0];J.h.position.y=u>.1&&u<.64?-.22+.22*Math.cos((u-.1)*60):0;
     const side=in0?1:o;W.position.set(LP(n[0],.75,side),LP(Math.max(.05,n[1]),.22,side)+Math.sin(side*Math.PI)*.4*(in0?0:1),LP(0,.5,side));J.g.rotation.z=LP(-1.25,-HP,side);js.visible=side>.98;js.position.set(1.75,.006,.5);
     const d=sm(u,.78,.98);B.c.visible=u>=.98;c.visible=u<.98;hop(c,[-.1,.06,1.45],[-.5+Math.sin(q)*(RY+.19)*z,(.375-Math.cos(q)*(RY+.19))*z,0],d,.5);c.rotation.z=d*q;c.scale.setScalar(1.35);cs.visible=d<.02;cs.position.set(-.1,.006,1.45)}}};

  /* ── 저울에 올려 무게 재기 ── s.solo 1: 옆에 둔 물체 없이, 2: 큰 화면도 없이 */
  MK.sc=()=>{const g=G(),e=escale(),I={pet:pet(),vac:G()};btnT(e);g.add(e.g);const J=vjar(),L=vlid();L.g.position.y=VH;I.vac.add(J,L.g);g.add(I.pet.g,I.vac);const bub=vial(e.g);bub.position.set(1.1,.525,.35);
   /* 저울 화면을 크게 보여 주는 판 */
   const D=G();M(D,rbox(2.7,.2,1.5,.14),phy('#DDE4E9',{roughness:.4,clearcoat:.4}),0,0,0).rotation.x=HP;D.children[0].position.set(0,.75,-.1);const bl=lcd(D,2.42,1.0,0,.78,.13);D.position.set(3.35,1.05,-.2);M(D,cyl(.07,.07,1,18),steel,0,-.45,0);M(D,cyl(.55,.6,.08,40),dark,0,-1.0,0);contact(g,3.35,-.2,1.9,1.8,.5);const dsh=g.children[g.children.length-1];const dt=ftag(g,'저울 화면',3.35,2.85,-.1,1.6);g.add(D);
   const pw=arrow(g,[.62,1.35,1.03],[.62,.62,1.03],YA,.06),zr=arrow(g,[1.02,1.35,1.03],[1.02,.62,1.03],YA,.06);
   return{g,items:[],fit:s=>s.it==='pet'?{x:.05,y:1.88,z:0,w:4.9,h:2.36,pit:.24}:{x:.05,y:1.45,z:0,w:4.9,h:1.9,pit:.3},
    pose(s,p){const q=s.fx?p:1,a=s.act,v=a&&q<(a==='put'?.72:.5)?s.was:s.val;[e.lcd,bl].forEach(l=>l.set(v,'g',s.hot));D.visible=dt.visible=dsh.visible=s.solo!==2;const k0=a==='power'?0:a==='zero'?1:-1;e.bt.forEach((b,i)=>b.position.y=.5-(k0===i&&q>.25&&q<.6?.04:0));[pw,zr].forEach((o,i)=>{o.visible=k0===i&&q<.75;o.position.y=1.35-.12*sm(q,0,.3)});
     const S=[-3.2,0,.1],Tt=[0,e.top,-.25];for(const k in I){const o=k==='pet'?I.pet.g:I[k];o.visible=k===s.it&&(!!s.at||!s.solo);if(k!==s.it)continue;if(a==='put')hop(o,S,Tt,cl(q/.7),k==='pet'?.45:.7);else o.position.set(...(s.at?Tt:S));(k==='pet'?I.pet.sh:J.sh).visible=!s.at||(a==='put'&&q<.02)}}}};

  const lay=(g,o,s,y,rx,rz)=>{o.scale.setScalar(s);o.position.y=y||0;if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;g.add(o)};
  const ITEM={pet(g){lay(g,pet(1).g,.62)},injcap(g){const c=G(),k=G();injCap(c,k,0);c.add(k);lay(g,c,1.5);contact(g,0,0,1.3,1.2,.6)},scale(g){lay(g,escale().g,.6)},
   gear(g){const c=K.foldCoat();at(c,-.35,0,-.1,.62);const o=K.goggles();at(o,.55,.22,-.35,.55);o.rotation.x=-.16;const h=K.glove(1);at(h,.62,.08,.6,.62);h.rotation.set(-HP,0,-.2);g.add(c,o,h);contact(g,.55,-.4,1.2,.6,.4);contact(g,.62,.55,.8,1,.4)},
   vac(g){const J=vjar(),L=vlid(),P=vpump();at(J,-.35,0,0,.62);at(L.g,-.35,VH*.62,0,.62);at(P.g,.62,0,.25,.62);g.add(J,L.g,P.g);contact(g,.62,.25,.7,.7,.5)},
   flat(g){const f=flatB();f.rotation.y=.4;lay(g,f,1.15);contact(g,0,0,1.4,1.8,.35)},scis(g){const s=sciss();s.rotation.y=.5;lay(g,s,.95);contact(g,0,0,1.5,1.9,.35)},jar(g){lay(g,gjar(),.8)},band(g){lay(g,bandO(),1.5);contact(g,0,0,1.6,1.4,.3)},
   hotTank(g){const t=trough('hot');t.steam(900);lay(g,t.g,.56)},iceTank(g){const t=trough('ice');lay(g,t.g,.56)},towel(g){lay(g,twF(),1.15)},
   syr(g){const S=syrg();S.Q.position.x=Xv(4);S.cp.visible=false;S.sup.forEach(q=>q.visible=false);S.sh.visible=false;S.A.position.y=-.08;S.g.rotation.y=.3;lay(g,S.g,.23);S.g.position.set(.3,0,-.1);contact(g,0,0,2.4,.8,.45)},scap(g){const c=G(),b=M(c,cyl(.2,.24,.42,32),blue,0,.21,0);for(let i=0;i<14;i++){const a=i/14*6.283;M(c,cyl(.014,.014,.34,6),blue,Math.cos(a)*.225,.2,Math.sin(a)*.225,1)}M(c,cyl(.12,.12,.02,28),dark,0,.42,0);lay(g,c,1.7);contact(g,0,0,1.4,1.3,.6)},
   inj(g){const J=injr();J.g.rotation.z=-HP;J.g.position.set(-.8,.2,0);const q=G();q.add(J.g);q.rotation.y=.45;lay(g,q,.9);contact(g,0,0,2.1,1,.45)},clip(g){const c=bclip();lay(g,c,2.4,.1);c.rotation.y=.4;contact(g,0,0,1.4,.7,.5)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
