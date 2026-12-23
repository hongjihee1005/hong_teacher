/* ───────── 입체 실험대: 계절의 변화 ─────────
   값·차례·판정은 data.js·draw.js·app_body.js 그대로(재는 각·그림자 길이·기온·빛의 세기·지구본 그림자 길이), 물체의 모양과 움직임만 여기서 그림.
   꺾은선그래프에 점을 찍는 화면은 원래 화면을 그대로 씀(live가 null). 사람은 그리지 않음. 대륙 모양은 3학년 '지구와 바다' 실험관과 같은 단순한 그림.
   공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md) */
const LAB3=(function(){
 const POLY=[ [[-168,66],[-162,70],[-150,71],[-140,70],[-128,70],[-115,68],[-95,72],[-80,73],[-65,62],[-60,55],[-56,52],[-66,45],[-70,42],[-76,38],[-76,35],[-81,31],[-80,26],[-82,25],[-83,29],[-89,30],[-95,29],[-97,26],[-97,21],[-94,18],[-90,21],[-87,21],[-88,16],[-83,15],[-83,10],[-79,9],[-80,7],[-85,10],[-92,14],[-96,16],[-105,20],[-106,23],[-112,29],[-114,31],[-110,23],[-115,30],[-117,33],[-121,35],[-124,40],[-124,46],[-124,49],[-130,54],[-135,58],[-142,60],[-150,61],[-155,58],[-162,56],[-165,60],[-165,63]], [[-73,78],[-60,82],[-30,83],[-20,80],[-20,70],[-30,68],[-40,65],[-43,60],[-50,64],[-55,70],[-60,76]], [[-120,72],[-100,74],[-90,80],[-70,82],[-80,75],[-95,70],[-115,70]], [[-80,9],[-75,11],[-72,12],[-63,10],[-60,8],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-62,-41],[-65,-45],[-68,-50],[-69,-52],[-72,-54],[-75,-50],[-74,-44],[-73,-37],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-2],[-78,2],[-77,7]], [[-9,43],[-9,37],[-6,36],[-2,37],[0,39],[3,42],[6,43],[9,44],[12,42],[16,38],[18,40],[13,45],[19,42],[24,38],[26,40],[29,41],[36,36],[35,33],[39,22],[43,13],[45,13],[52,16],[57,18],[59,22],[56,26],[51,24],[48,29],[50,30],[57,26],[62,25],[67,24],[72,21],[73,16],[77,8],[80,10],[80,15],[87,21],[92,22],[94,17],[98,16],[98,8],[100,4],[104,1],[103,5],[100,13],[105,9],[109,12],[108,16],[106,20],[110,21],[117,23],[121,29],[122,31],[120,35],[119,37],[122,40],[126,38],[127,35],[129,35],[129,38],[128,40],[130,42],[135,43],[140,48],[141,53],[138,55],[143,59],[152,59],[156,58],[156,51],[160,54],[163,60],[170,60],[180,65],[180,69],[170,70],[160,71],[150,72],[140,73],[130,71],[113,74],[105,78],[95,76],[80,73],[70,73],[68,69],[60,69],[55,68],[45,68],[40,66],[35,69],[28,71],[20,70],[14,67],[10,63],[5,62],[6,58],[8,58],[11,59],[12,56],[10,54],[8,54],[5,53],[3,51],[-2,48],[-5,48],[-1,46],[-2,43]], [[-180,65],[-170,66],[-172,64],[-180,64]], [[-17,21],[-16,28],[-10,30],[-6,36],[3,37],[10,37],[11,33],[20,31],[25,32],[32,31],[34,28],[39,22],[43,13],[51,12],[48,5],[41,-2],[39,-7],[40,-15],[35,-24],[33,-28],[27,-34],[20,-35],[18,-32],[14,-23],[12,-17],[13,-11],[9,-1],[9,4],[4,6],[-4,5],[-8,4],[-13,8],[-17,14]], [[44,-12],[50,-15],[49,-25],[44,-25],[43,-17]], [[114,-22],[122,-18],[130,-12],[136,-12],[137,-16],[141,-11],[145,-15],[153,-25],[150,-37],[141,-38],[131,-31],[117,-35],[115,-33]], [[131,-1],[141,-3],[150,-10],[141,-9],[137,-5]], [[109,2],[117,7],[119,1],[116,-4],[110,-3]], [[95,5],[104,-3],[106,-6],[101,-2]], [[130,31],[134,34],[140,36],[142,40],[141,45],[145,44],[141,41],[140,35],[135,33]], [[-5,50],[1,51],[0,54],[-3,58],[-6,56],[-3,54]], [[-24,64],[-14,64],[-14,66],[-22,66]], [[172,-34],[178,-38],[174,-41],[171,-45],[167,-46],[172,-41]], [[-180,-90],[180,-90],[180,-78],[165,-72],[150,-68],[120,-66],[90,-66],[60,-67],[30,-69],[0,-70],[-30,-76],[-60,-73],[-60,-64],[-65,-66],[-75,-71],[-100,-73],[-130,-75],[-160,-78],[-180,-78]]];
 const HOLE=[[-95,58],[-92,57],[-82,55],[-78,58],[-78,63],[-85,65],[-94,62]];
 const fxi=()=>UI.fx?UI.fx.id:'';
 const cam=(x,y,w,pit,z)=>narrow()?{x,y,z:z||0,w:w*1.04,h:w*.3,pit}:{x:x+w*1.32,y,z:z||0,w:w*2.36,h:w*.3,pit};
 const nums=k=>{const x=R().rec[k];return x&&x.ok?x.v:null};
 function live(){const r=R(),s=curStep(),id=s.id,no=V().no,f=fxi(),st=r.st||{};
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(s.k==='concl')return no===2&&narrow()?null:[null,{k:'pair',f:cam(.1,1.3,5.5,.14)},{k:'charts',v:GR.map(G=>plotVals(G.j)),nt3:1,f:narrow()?{x:0,y:1.45,z:0,w:4.5,h:3.2,pit:.02}:{x:9.3,y:1.6,z:0,w:16,h:1.65,pit:.02}},{k:'two',v:[nums('lS'),nums('lL')],f:Object.assign(cam(.15,1.4,5.5,.16),{h:1.95})},{k:'duo',f:Object.assign(cam(0,1.6,5.0,.12),{h:2.15})}][no];
  return[null,L1,L2,L3,L4][no](s,id,r,f,st,narrow()?1:0)}
 function L1(s,id,r,f,st,nr){const B=o=>Object.assign({k:'build',ruler:1,stick:1,str:1,prot:1,fx:f},o);
  if(id==='ruler')return B({ruler:has('ruler')?1:0,stick:0,str:0,prot:0});
  if(id==='stick')return B({stick:has('stick')?1:0,str:0,prot:0});
  if(id==='string')return B({str:has('string')?1:0,prot:0});
  if(id==='prot')return B({prot:has('prot')?1:0});
  if(id==='m1'||id==='m2'){const i=id==='m1'?0:1,c=st['k'+(i+1)]||0;return{k:'meter',A:M1[i].A,c,vt:nr,head:M1[i].when,fx:f}}
  if(id==='more')return{k:'len',len:UI.mq.len||10,A:M1MORE,vt:nr,fx:f};
  return B({q:1,fx:''})}
 function L2(s,id,r,f,st,nr){
  if(id==='place')return{k:'shade',m:has('place')?1:0,sun:has('place')?1:0,th:0,only:1,fx:f};
  if(id==='therm')return{k:'shade',m:1,sun:1,th:has('therm')?1:0,fx:f};
  if(id==='day'){const c=st.dc||0,fi=/^t\d$/.test(f)?+f[1]:-1,n=fi>=0?fi:c-1;return{k:'day',i:n,prev:fi>0?fi-1:-1,vt:nr,hl:UI.mq.hl?1:0,head:n>=0?DAYT[n]+(fi>=0?' · 재는 중':''):'재기 전',fx:f}}
  if(id==='graph')return plotting()||nr?null:{k:'charts',v:GR.map(G=>plotVals(G.j)),vt:nr,fx:f};
  return{k:'day',i:-1,prev:-1,vt:nr,q:1,fx:''}}
 function L3(s,id,r,f,st,nr){const o={k:'light',num:'0',stick:1,vt:nr,fx:f};
  if(id==='app')return Object.assign(o,{num:has('app')?'0':null,stick:0,app:1});
  if(id==='stick')return Object.assign(o,{stick:has('stick')?1:0});
  if(id==='mS'||id==='mL'){const k=id==='mS'?'S':'L';return Object.assign(o,!!r.seen['on'+k]||f==='on'+k?{a:LANG[k],num:String(LUX[k])}:{},{hl:UI.mq.hl?1:0})}
  if(id==='cmp')return r.seen.cmp3||f==='cmp3'?{k:'two',v:[nums('lS'),nums('lL')],vt:nr,fx:f}:o;
  if(id==='more')return{k:'rays',a:UI.mq.ang||30,vt:nr,fx:f};
  return Object.assign(o,{q:1,fx:''})}
 function E(o){return Object.assign({k:'earth',meter:1,o:-1,tilt:0,fx:''},o)}
 function meas(r,f,st,t){const c=st[t?'tc':'vc']||0,fi=/^p\d$/.test(f)?+f[1]:-1,n=fi>=0?fi:c-1,sh=fi<0&&c>0;
  return{ruler:1,light:1,o:n,prev:fi>0?fi-1:-1,tilt:t?1:0,sh:sh?(t?SHT:SHV)[n]:null,zoom:1,inset:1,note:t&&sh&&(n===0||n===2)?1:0,head:n>=0?POS[n]+' 위치'+(fi>=0?'로 공전시키는 중':''):'',fx:f}}
 function L4(s,id,r,f,st,nr){const o={vt:nr,fx:f};
  if(id==='attach')return E(Object.assign(o,{meter:has('attach')?1:0}));
  if(id==='height')return E(Object.assign(o,{low:has('height')?0:1,level:1}));
  if(id==='place')return E(Object.assign(o,{ruler:has('place')?1:0,level:1}));
  if(id==='vert'||id==='tiltm')return E(Object.assign(o,meas(r,f,st,id==='tiltm')));
  if(id==='tilt')return E(Object.assign(o,{ruler:1,o:3,tilt:has('tilt')?1:0,lean:1,inset:1}));
  if(id==='cmp')return r.seen.tbl4||f==='tbl4'?{k:'table',v:[0,1,2,3].map(k=>nums('v'+k)),u:[0,1,2,3].map(k=>nums('t'+k)),fx:f}:E(Object.assign(o,meas(r,'',st,true)));
  if(s.k==='pred')return E(Object.assign(o,{ruler:1,q:1,fx:''}));
  return E(Object.assign(o,{meter:0,inset:1,fx:''}))}

 const home=no=>[null,{k:'build',ruler:1,stick:1,str:1,prot:1,ar:2.03,f:{x:.55,y:1.0,z:0,w:4.15,h:1.6,pit:.2}},{k:'shade',m:1,sun:0,th:1,ar:2.03,f:{x:4.05,y:1.75,z:0,w:5.6,h:2.2,pit:.1}},{k:'light',num:null,stick:1,ar:2.03,f:{x:1.25,y:1.1,z:0,w:4.6,h:1.8,pit:.2}},{k:'earth',meter:1,o:-1,tilt:0,ruler:1,ar:2.03,f:{x:-1.2,y:1.75,z:0,w:3.9,h:1.9,pit:.12}}][no];
 const INTRO={'1ruler':()=>({k:'build',ruler:1,stick:0,str:0,prot:0}),'1stick':()=>({k:'build',ruler:1,stick:1,str:0,prot:0,f:{x:-.4,y:1.05,z:0,w:2.2,h:1.6,pit:.2}}),'1prot':()=>({k:'build',ruler:1,stick:1,str:1,prot:1,f:{x:.3,y:1.0,z:0,w:3.1,h:1.9,pit:.2}}),'1read':()=>({k:'meter',A:45,c:3,nl:1,f:{x:1.4,y:1.35,z:0,w:2.6,h:1.6,pit:.12}}),
  '2place':()=>({k:'shade',m:1,sun:0,th:0,only:1,f:{x:1.7,y:1.1,z:0,w:3.2,h:1.6,pit:.2}}),'2read':()=>({k:'meter',A:45,c:3,nl:1,f:{x:1.4,y:1.35,z:0,w:2.6,h:1.6,pit:.12}}),'2therm':()=>({k:'shade',m:0,sun:0,th:1,f:{x:7.3,y:1.5,z:0,w:2.5,h:1.9,pit:.1}}),'2hour':()=>({k:'hours'}),
  '3app':()=>({k:'light',num:'0',stick:0,app:1,f:{x:4.1,y:1.35,z:0,w:1.7,h:1.35,pit:.06}}),'3stick':()=>({k:'light',num:'0',stick:1,f:{x:.75,y:.5,z:0,w:1.9,h:1.2,pit:.4}}),'3shine':()=>({k:'light',num:'?',stick:1,a:55,f:{x:-.5,y:1.7,z:0,w:2.7,h:1.95,pit:.1}}),'3two':()=>({k:'two',v:[null,null],nl:1,f:{x:.15,y:1.4,z:0,w:4.9,h:1.9,pit:.14}}),
  '4attach':()=>({k:'earth',meter:1,o:-1,tilt:0,f:{x:.6,y:1.95,z:0,w:1.9,h:1.5,pit:.1}}),'4place':()=>({k:'earth',meter:1,o:-1,tilt:0,ruler:1,level:1,f:{x:-1.2,y:1.65,z:0,w:3.6,h:2,pit:.14}}),'4orbit':()=>({k:'orb',tilt:0}),'4tilt':()=>({k:'orb',tilt:1})};
 function sheet(no,cap){
  if(no===1){const i=cap===M1[0].when?0:1;return{k:'meter',A:M1[i].A,c:3,nl:1,ar:1.55,f:{x:1.55,y:1.45,z:0,w:2.6,h:1.65,pit:.1}}}
  if(no===3){const r=R();return{k:'two',v:[nums('lS'),nums('lL')],ar:2.4,f:{x:.15,y:1.35,z:0,w:5.1,h:1.75,pit:.14}}}
  if(no===4){const k=/나 위치/.test(cap)?1:3;return{k:'earth',meter:1,light:1,o:k,tilt:1,sh:SHT[k],ar:1.4,f:{x:-1.1,y:1.75,z:0,w:3.3,h:1.95,pit:.1}}}
  return null}

 function make(K){const{T,G,M,std,phy,tint,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,canvas,tex,arrow,wood,cl,ease,sm,rnd,steel,dark,glass,FF}=K;
  const MK={},ITEM={},HP=Math.PI/2,RD=Math.PI/180,LP=(a,b,p)=>a+(b-a)*p,V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0);
  const navy='#0F2E4A',line=std('#FFFFFF');
  /* 이름표: 묶음 안에 넣어 자리를 정함 */
  const tag=(p,t,x,y,z,w,rx)=>{const h=G();h.position.set(x,y,z);p.add(h);h.t=K.tag(h,t,0,0,w,rx==null?-.1:rx);return h};
  const txt=(x,t,X,Y,z,c,al)=>{x.font='800 '+z+'px '+FF;x.textAlign=al||'center';x.textBaseline='middle';x.fillStyle=c||navy;x.fillText(t,X,Y)};
  const flatM=t=>new T.MeshBasicMaterial({map:t,toneMapped:false});
  const glowT=tex(canvas(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(255,244,196,1)');g.addColorStop(.25,'rgba(255,226,120,.62)');g.addColorStop(1,'rgba(255,214,90,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}));
  const glow=(p,s,ord)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}));m.scale.setScalar(s);m.renderOrder=ord||20;p.add(m);return m};
  const bulbG=lat([[.0,.3],[.12,.285],[.22,.22],[.275,.11],[.28,0],[.25,-.11],[.17,-.22],[.125,-.31],[.12,-.36]],40);
  function lamp(h,s,ord){const g=G(),b=G();s=s||1;const bm=phy('#F3F1E8',{roughness:.12,clearcoat:1,transparent:true,opacity:.93,emissive:'#FFD75A',emissiveIntensity:0});const bl=M(b,bulbG,bm);if(ord)bl.renderOrder=ord;const sc=M(b,cyl(.125,.125,.17,28),steel,0,-.43,0);[-.38,-.43,-.48].forEach(y=>{const t=M(b,tor(.128,.014),steel,0,y,0,1);t.rotation.x=HP});M(b,cyl(.17,.14,.2,28),dark,0,-.6,0);
   const fm=std('#C79A3A',{emissive:'#FFB400',emissiveIntensity:.2});M(b,tube([[-.07,-.18,0],[-.09,.03,0],[-.03,.09,0],[.03,.05,0],[.09,.03,0],[.07,-.18,0]],.012,24),fm,0,0,0,1);b.scale.setScalar(s);const pole=M(g,cyl(.055,.055,1,18),steel,0,.5,0);M(g,lat([[0,0],[.52,0],[.54,.03],[.52,.08],[.2,.13],[.08,.2],[0,.2]],44),dark);g.add(b);contact(g,.04,.05,1.7,1.5,.55);
   const gl1=glow(b,2.4,ord?ord+1:20),R0={g,b,h(v){b.position.y=v;const y=v-.68*s;pole.scale.y=Math.max(.05,y-.12);pole.position.y=.12+(y-.12)/2},on(v){bm.emissiveIntensity=1.25*v;bm.color.set(v>.4?'#FFE79A':'#F3F1E8');gl1.visible=v>.02;gl1.material.opacity=.85*v;gl1.scale.setScalar(1.6+.9*v)}};R0.h(h||1.6);R0.on(0);return R0}
  const mapT=(()=>{const W=2048,H=1024,X=l=>(l+180)/360*W,Y=a=>(90-a)/180*H,c=canvas(W,H,x=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#64ACDD');g.addColorStop(.5,'#2F86C8');g.addColorStop(1,'#64ACDD');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.26)';x.lineWidth=2;for(let i=0;i<=12;i++){x.beginPath();x.moveTo(i*W/12,0);x.lineTo(i*W/12,H);x.stroke()}for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,i*H/6);x.lineTo(W,i*H/6);x.stroke()}
    const pa=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.closePath()};x.lineJoin='round';POLY.forEach(p=>{pa(p);x.strokeStyle='rgba(196,230,246,.5)';x.lineWidth=10;x.stroke()});POLY.forEach((p,i)=>{pa(p);x.fillStyle=i===POLY.length-1?'#E9F1F4':i===1?'#DDE9E4':'#63AE55';x.fill()});
    x.save();x.beginPath();POLY.slice(0,-1).forEach(p=>{p.forEach((q,i)=>i?x.lineTo(X(q[0]),Y(q[1])):x.moveTo(X(q[0]),Y(q[1])));x.closePath()});x.clip('nonzero');for(let i=0;i<900;i++){x.fillStyle=rnd(i,3)>.5?'rgba(214,196,120,.2)':'rgba(40,110,50,.16)';x.beginPath();x.ellipse(rnd(i,1)*W,rnd(i,2)*H,6+rnd(i,4)*30,4+rnd(i,5)*14,rnd(i,6)*3,0,7);x.fill()}x.restore();POLY.forEach(p=>{pa(p);x.strokeStyle='#3F8238';x.lineWidth=2.4;x.stroke()});pa(HOLE);x.fillStyle='#3B8CCB';x.fill();
    /* 우리나라 */x.fillStyle='#E0392C';x.beginPath();x.ellipse(X(127.6),Y(37),9,13,.3,0,7);x.fill()});const t=tex(c,{wrapS:T.RepeatWrapping});t.offset.x=.25;return t})();
  const leaf=[std('#4E8F45',{roughness:.95}),std('#5E9F4E',{roughness:.95})],bark=std('#7A5636',{roughness:.95});
  function tree(p,x,z,h,i){const g=G();M(g,cyl(.05*h,.075*h,.55*h,10),bark,0,.27*h,0);[[0,.72,0,.3],[.17,.6,.08,.22],[-.17,.62,-.04,.23],[.03,.92,.02,.21]].forEach((a,j)=>{const m=M(g,new T.IcosahedronGeometry(a[3]*h,1),leaf[(i+j)%2],a[0]*h,a[1]*h,a[2]*h);m.rotation.y=j+i});g.position.set(x,0,z);p.add(g);return g}
  const grassT=tex(canvas(512,512,(x,w)=>{x.fillStyle='#7FB25F';x.fillRect(0,0,w,w);for(let i=0;i<4200;i++){x.fillStyle=rnd(i,3)>.5?'rgba(170,214,120,.35)':'rgba(50,110,45,.28)';x.fillRect(rnd(i,5)*w,rnd(i,7)*w,2,5)}}));
  const grassM=std('#FFFFFF',{map:grassT,roughness:.95}),brass=std('#C9A45A',{metalness:.85,roughness:.3});
  const sunC=std('#FFD23F',{emissive:'#FFB400',emissiveIntensity:.9}),strM=phy('#D2312A',{roughness:.6}),stalkM=std('#9CCC65',{roughness:.85}),shM=new T.MeshBasicMaterial({color:'#20262C',transparent:true,opacity:.8,depthWrite:false,toneMapped:false}),dotM=new T.MeshBasicMaterial({color:'#D2312A',toneMapped:false}),foamM=std('#FBFAF6',{roughness:.95});
  /* 그림을 그린 판: 흰 테를 두른 판을 낮은 다리로 세움. draw(x,w,h) — 1단위 = 260px */
  function panel(w,h,o){o=o||{};const g=G(),q=o.q||260,c=canvas(Math.round(w*q),Math.round(h*q),()=>{}),t=tex(c);M(g,rbox(w+.14,.09,h+.14,.1),o.dk?dark:std('#E9EDF0',{roughness:.6}),0,0,0).rotation.x=HP;const m=M(g,new T.PlaneGeometry(w,h),flatM(t),0,0,.105,1);let key='';
   g.draw=(k,d)=>{if(k===key)return;key=k;const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.fillStyle='#FFFFFF';x.fillRect(0,0,c.width,c.height);d(x,c.width,c.height);t.needsUpdate=true};
   g.leg=G();g.add(g.leg);g.stand=y=>{while(g.leg.children.length)g.leg.remove(g.leg.children[0]);if(y==null)return;[-1,1].forEach(s=>{const H=y-h/2;if(H<.05)return;M(g.leg,cyl(.035,.035,H,10),steel,s*w*.36,-h/2-H/2,-.02)})};return g}
  const DM=[];K.onTone(l=>DM.forEach(m=>m.color.set(!l?(m.c0==='#FF6A5C'?'#C2332C':m.c0==='#FFFFFF'?'#34506B':'#B86E00'):m.c0)));
  const dash=(P,c,o)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints(P),new T.LineDashedMaterial(Object.assign({color:c,dashSize:.13,gapSize:.09},o||{})));l.computeLineDistances();l.material.c0=c;DM.push(l.material);return l};

  /* ── 각도기: 1°마다 눈금. 안쪽 숫자는 왼쪽(그림자 쪽)이 0, 더 안쪽 작은 숫자는 오른쪽이 0 ── */
  function protDraw(x,R,a0,a1){x.lineCap='butt';for(let a=Math.max(0,Math.ceil(a0));a<=Math.min(180,a1);a++){const c=Math.cos(a*RD),s=Math.sin(a*RD),l=(a%10?a%5?.036:.064:.1)*R;x.strokeStyle='#15608F';x.lineWidth=R*(a%10?.0034:.0062);x.beginPath();x.moveTo((R-l)*c,-(R-l)*s);x.lineTo(R*c,-R*s);x.stroke();
    if(a%10===0){txt(x,String(180-a),(R*.845)*c,-(R*.845)*s-(a%180?0:R*.045),R*.078,'#0D4A7A');if(a%30===0&&a%180)txt(x,String(a),(R*.735)*c,-(R*.735)*s,R*.048,'#6E93B0')}}
   x.strokeStyle='#15608F';x.lineWidth=R*.008;x.beginPath();x.arc(0,0,R*.997,Math.PI,0);x.stroke()}
  const PRr=1.4,protT=tex(canvas(2048,1064,(x,w,h)=>{x.translate(1024,1024);protDraw(x,1018,0,180);x.beginPath();x.moveTo(-1018,0);x.lineTo(1018,0);x.stroke()}));protT.anisotropy=8;
  const clearM=phy('#DDF0FA',{transparent:true,opacity:.42,roughness:.08,clearcoat:1,side:T.DoubleSide,depthWrite:false});
  function protractor(){const g=G(),s=new T.Shape();s.absarc(0,0,PRr,0,Math.PI,false);s.closePath();const h=new T.Path();h.absarc(0,.045,.03,0,6.2832,true);s.holes.push(h);const b=M(g,new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false,curveSegments:60}),clearM,0,0,-.03,1);b.renderOrder=5;const t=M(g,new T.PlaneGeometry(PRr*2048/1018,PRr*1064/1018),new T.MeshBasicMaterial({map:protT,transparent:true,toneMapped:false,depthWrite:false}),0,PRr*(1024-532)/1018,.004,1);t.renderOrder=6;const k=M(g,tor(.045,.012),steel,0,.045,.01,1);k.renderOrder=7;return g}
  /* ── 자: 1 cm = U ── */
  const U=.2,rulT=tex(canvas(2080,160,(x,w,h)=>{x.fillStyle='#FFDF73';x.fillRect(0,0,w,h);for(let m=0;m<=260;m++){const X=m*8,l=m%10?m%5?26:38:58;x.fillStyle='#5A4510';x.fillRect(X-(m%10?.8:1.6),h-l,m%10?1.6:3.2,l);if(m%50===0)txt(x,String(m/10),Math.max(22,Math.min(w-30,X)),46,56,'#3B2A10')}}));rulT.anisotropy=8;
  function ruler(n){const g=G(),W=n*U,t=rulT.clone();t.needsUpdate=true;t.repeat.x=n/26;const m=std('#FFFFFF',{map:t,roughness:.5}),e=std('#E3BC4C');const b=new T.Mesh(box(W,.03,.4),[e,e,m,e,e,e]);b.castShadow=b.receiveShadow=true;b.position.set(W/2,.015,0);g.add(b);return g}
  /* 실: 두 점 사이를 처지게(k = 처진 정도) */
  function string(p){const m=M(p,tube([[0,0,0],[1,0,0],[2,0,0]],.018,8),strM,0,0,0,1);m.to=(a,b,k)=>{m.geometry.dispose();const P=[];for(let i=0;i<=8;i++){const t=i/8;P.push([LP(a[0],b[0],t),LP(a[1],b[1],t)-k*Math.sin(t*Math.PI),LP(a[2],b[2],t)])}m.geometry=tube(P,.017,k?20:4)};return m}

  /* ── 태양 고도 측정기 ── 막대기 밑이 원점, 그림자는 +x 쪽 */
  function meter(o){o=o||{};const g=G(),B=G();g.add(B);M(B,box(6.6,.16,1.5),foamM,2.3,-.08,-.1);const rl=ruler(26);rl.position.set(0,0,-.42);B.add(rl);contact(B,2.4,.05,8.2,2.6,.5).position.y=-.155;
   const st=G();g.add(st);M(st,cyl(.075,.075,1,18),stalkM,0,.5,0,1);[.25,.5,.75].forEach(y=>M(st,cyl(.079,.079,.012,18),std('#7FAF4B'),0,y,0,1));const kn=M(g,sph(.05,14),strM,0,2,0,1);
   const sh=M(g,box(1,.004,.13),shM,0,.006,0,1);sh.renderOrder=2;const pr=protractor();g.add(pr);const sg=string(g),dot=M(g,sph(.042,14),dotM,0,0,.04,1);
   const S=G();g.add(S);M(S,sph(.2,28),sunC,0,0,0,1);const gl=glow(S,1.35,9);const ry=[];for(let i=0;i<6;i++){const q=G();q.add(dash([V(-3.6,0,0),V(-.16,0,0)],'#FFC94A',{transparent:true,opacity:.9}));g.add(q);ry.push(q)}
   /* s: A 각, L 그림자(단위), h 막대(cm), al 나란한 정도 0~1, pr 각도기 0~1, st 실 0~1, sun */
   g.pose=s=>{const H=(s.h||10)*U,L=s.L==null?H/Math.tan(s.A*RD):s.L,a=s.A*RD,tx=L;B.rotation.y=(1-s.al)*.49;st.scale.y=H;kn.position.y=H;sh.visible=!!s.sun&&s.vis!==0;sh.scale.x=L;sh.position.x=L/2;
    pr.visible=s.pr>=0;pr.position.set(tx+(1-s.pr)*1.35,.0,LP(.42,-.02,s.pr));
    const e=[LP(.12,tx,s.st),LP(H*.42,.045,s.st),LP(.2,.03,s.st)];sg.to([0,H,.03],e,(1-s.st)*.12);dot.visible=!!s.dot;dot.position.set(tx-(PRr+.02)*Math.cos(a),(PRr+.02)*Math.sin(a),.03);
    S.visible=!!s.sun;S.position.set(-(s.sd||.95)*Math.cos(a),H+(s.sd||.95)*Math.sin(a),0);ry.forEach((q,i)=>{q.visible=!!s.sun;q.rotation.z=-a;q.position.set(tx+(i-2)*.62,.05,-.12)});return tx};return g}
  /* 확대 렌즈(각도기): 받침 있는 돋보기 안에 실이 지나는 곳을 크게 */
  function lens(r){const g=G(),c=canvas(900,900,()=>{}),t=tex(c),m=M(g,new T.CircleGeometry(r,64),flatM(t),0,0,.02,1);const rg=M(g,tor(r+.03,.065),dark,0,0,0);cane(g,[0,-r-.05,0],[0,-r-.62,0],.07,phy('#B5522F',{roughness:.4,clearcoat:.4}));let k='';
   g.set=(A,on)=>{const q=A+'|'+on;if(q===k)return;k=q;const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#E8F5FC';x.fillRect(0,0,900,900);const R=1750,a=(180-A)*RD;x.save();x.translate(450-R*.93*Math.cos(a),450+R*.93*Math.sin(a));x.fillStyle='#FFFFFF';x.beginPath();x.arc(0,0,R*1.3,0,7);x.arc(0,0,R,0,7,true);x.fill();protDraw(x,R,180-A-22,180-A+22);
     if(on){x.strokeStyle='#D2312A';x.lineWidth=8;x.beginPath();x.moveTo(R*.5*Math.cos(a),-R*.5*Math.sin(a));x.lineTo(R*1.2*Math.cos(a),-R*1.2*Math.sin(a));x.stroke();x.fillStyle='#D2312A';x.beginPath();x.arc(R*1.045*Math.cos(a),-R*1.045*Math.sin(a),20,0,7);x.fill()}x.restore();t.needsUpdate=true};return g}
  /* 운동장 바닥 */
  function field(w,x){const g=G(),m=grassM.clone();m.map=grassT.clone();Object.assign(m.map,{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,needsUpdate:true});m.map.repeat.set(.4,.4);M(g,rbox(w,.14,3.9,.3),m,x,-.16,0);contact(g,x,.1,w+1.6,5.2,.5).position.y=-.15;g.position.y=.16;return g}

  MK.meter=()=>{const g=G(),F=field(12.4,3.4);g.add(F);const mt=meter();mt.position.y=.16;F.add(mt);const L=lens(1.25);F.add(L);tree(F,-2.1,-1.3,1.25,0);tree(F,9.0,-1.35,1.1,1);
   return{g,items:[],fit:s=>{if(s.c<1)return{x:2,y:1.1,z:0,w:3.7,h:1.95,pit:.5};if(s.c<3||s.fx)return{x:2.1,y:1.7,z:0,w:3.6,h:1.75,pit:.14};return s.vt?{x:2.0,y:3.05,z:0,w:3.35,h:3.15,pit:.1}:{x:3.3,y:1.7,z:0,w:5.1,h:1.75,pit:.12}},
    pose(s,p){const q=s.fx?p:1,c=s.c||0,f=s.fx?s.fx[0]:'';mt.pose({A:s.A,al:c>=1?1:f==='a'?sm(q,.05,.9):0,pr:c>=2?1:f==='c'?sm(q,.05,.9):0,st:c>=3?1:f==='p'?sm(q,.05,.62):0,sun:1,sd:s.A>45?.6:.9,dot:c>=3||(f==='p'&&q>.7)});L.visible=c>=3&&!s.fx&&!s.nl;L.position.set(...(s.vt?[3.7,3.35,.1]:[6.65,1.72,.1]));if(L.visible)L.set(s.A,1)}}};
  /* 두 시각의 측정기를 나란히(결론) */
  MK.pair=()=>{const g=G(),F=field(11,0);g.add(F);const A=M1.map((m,i)=>{const o=meter();o.scale.setScalar(.72);o.position.set(i?1.05:-4.3,.14,0);F.add(o);tag(F,m.when,i?2.75:-2.6,.02,1.25,2.6,-.4);return o});return{g,items:[],fit:()=>({x:0,y:1.3,z:0,w:5.2,h:1.6,pit:.14}),pose(){A.forEach((o,i)=>o.pose({A:M1[i].A,al:1,pr:1,st:1,sun:1,dot:1}))}}};
  /* 막대기 길이를 바꿔 보기 */
  MK.len=()=>{const g=G(),F=field(13,2.4);g.add(F);const mt=meter();mt.scale.setScalar(.72);mt.position.set(-1.6,.12,0);F.add(mt);const P=panel(3.5,1.75);F.add(P);const arc=M(F,new T.TorusGeometry(.5,.03,10,30,M1MORE*RD),dotM,0,.16,.1,1);
   return{g,items:[],fit:s=>s.vt?{x:.9,y:2.75,z:0,w:3.3,h:2.85,pit:.12}:{x:2.6,y:1.75,z:0,w:5.0,h:1.95,pit:.12},pose(s,p){const q=s.fx?p:1,n=s.len*LP(.5,1,ease(q)),tx=mt.pose({A:s.A,h:n,al:1,pr:-1,st:1,sun:1,sd:.8});arc.position.x=-1.6+tx*.72;arc.rotation.z=Math.PI-s.A*RD;P.position.set(...(s.vt?[2.35,3.2,-.4]:[5.55,1.75,-.2]));P.stand(s.vt?null:1.75);P.draw('n'+s.len,(x,w,h)=>{[['막대기 길이',s.len+' cm'],['그림자 길이','약 '+(s.len/Math.tan(s.A*RD)).toFixed(1)+' cm'],['실과 그림자가 이루는 각',s.A+'°']].forEach((a,i)=>{const Y=h*(.2+i*.3);txt(x,a[0],36,Y,50,'#3B4A5A','left');txt(x,a[1],w-36,Y,66,i===2?'#B3261E':navy,'right');if(i<2){x.fillStyle='#DDE3E8';x.fillRect(30,Y+h*.145,w-60,3)}})})}}};

  /* ── 측정기 만들기(책상 위) ── */
  function scissors(){const g=G(),r=phy('#D2312A',{roughness:.35,clearcoat:.6});[-1,1].forEach(s=>{const h=new T.Shape();h.moveTo(-.05,0);h.lineTo(.02,.95);h.lineTo(.09,.86);h.lineTo(.08,0);h.closePath();const b=M(g,ext(h,.03,.004),steel,0,.03+(s>0?.03:0),0);b.scale.x=s;b.rotation.set(0,0,0);b.rotation.y=-s*.16;const t=M(g,tor(.16,.045),r,s*.2,.06,.42);t.rotation.x=HP;t.scale.y=1.25;cane(g,[0,.05,.05],[s*.12,.06,.28],.04,r)});M(g,cyl(.045,.045,.09,16),steel,0,.06,.05);return g}
  function tapeR(){const g=G(),b=M(g,cyl(.42,.42,.22,44),std('#F2EDDC'),0,.11,0),h=M(g,cyl(.24,.24,.23,36),std('#C9A878'),0,.112,0),k=M(g,cyl(.2,.2,.236,36),std('#4A4238'),0,.113,0);const f=M(g,box(.5,.012,.2),std('#EDE6CF'),.6,.015,.36);f.rotation.y=.0;return g}
  function coil(n){const P=[];for(let i=0;i<=70;i++){const a=i*.45,r=.28+.05*Math.sin(i*.9);P.push([Math.cos(a)*r*1.3,.03+.0008*i,Math.sin(a)*r])}P.push([.7,.03,.1],[1.1,.03,-.05]);const g=G();M(g,tube(P,.02,260),strM);return g}
  MK.build=()=>{const g=G(),B=G();g.add(B);B.position.set(-1.7,.18,0);M(B,box(6.6,.16,1.5),foamM,2.3,-.08,-.1);contact(g,.7,0,8.4,2.7,.6);const rl=ruler(26);B.add(rl);const st=G();B.add(st);M(st,cyl(.075,.075,1,18),stalkM,0,.5,0);const sp=M(g,cyl(.075,.075,2.4,18),stalkM,-1.0,.08,1.4);sp.rotation.z=HP;
   const tp=tapeR();tp.position.set(-2.8,0,1.4);g.add(tp);const sc=scissors();sc.position.set(1.1,0,1.4);sc.rotation.y=1.2;g.add(sc);const co=coil();co.position.set(2.6,0,1.35);g.add(co);const pr=protractor();B.add(pr);const kn=M(B,sph(.05,14),strM,0,2,.0),sg=string(B);
   const tg=tag(B,'10 cm',-1.05,.85,0,1,-.2),dm=G();B.add(dm);[[-.35,0],[-.35,2]].forEach(a=>M(dm,box(.2,.02,.02),dotM,a[0],a[1],0,1));M(dm,box(.02,2,.02),dotM,-.35,1,0,1);const sq=M(B,box(.18,.02,.02),dotM,.17,.2,.02,1),sq2=M(B,box(.02,.2,.02),dotM,.25,.1,.02,1),qt=tag(g,'?',.9,1.9,-.3,.5);
   return{g,items:[{x:.6,y:.6,z:0,w:3.6,h:1.3,pit:.42,n:'우드록',bx:[6.6,.4,1.4,.15]},{x:-2.9,y:.1,z:1.7,w:1,h:.7,pit:.6,n:'양면테이프',bx:[1.3,.5,1.1,.15]},{x:1.1,y:.1,z:1.7,w:1.1,h:.8,pit:.7,n:'가위',bx:[1.6,.4,1.2,.1]}],
    fit:s=>s.still?{x:.55,y:.92,z:.35,w:4.3,h:1.5,pit:.36}:s.stick&&s.str?{x:1.3,y:.8,z:.3,w:5.6,h:1.66,pit:.4}:{x:.55,y:.8,z:.3,w:4.4,h:1.66,pit:.4},pose(s,p){const f=s.fx,q=f?p:1,m=(k,a,b)=>f===k?sm(q,a==null?.05:a,b||.8):1;
     const a=s.ruler?m('ruler'):0;rl.visible=true;rl.position.set(LP(.1,0,a),LP(.0,0,a)+Math.sin(a*Math.PI)*.9*(a<1?1:0),LP(1.35,-.42,a));if(a<.02)rl.position.y=-.17;
     const b=s.stick?m('stick',.35,.85):0;st.visible=!!s.stick&&b>.01;st.scale.y=2;st.position.y=(1-b)*1.5;sp.scale.y=s.stick&&(f!=='stick'||q>.3)?.45:1;sp.position.x=s.stick&&(f!=='stick'||q>.3)?-.55:-1.0;const cut=f==='stick'?Math.sin(cl(q/.35)*Math.PI):0;sc.position.set(1.1-1.55*cut,.05*cut,1.4);
     const mk=!!s.stick&&b>.97&&!s.str;tg.visible=dm.visible=mk;sq.visible=sq2.visible=!!s.stick&&b>.97;
     const c=s.str?m('string'):0,d=s.prot?m('prot'):0;co.visible=!s.str||c<.4;kn.visible=c>.05;sg.visible=c>.05;const PX=4.3,px=LP(3.2,PX,d),py=0;pr.visible=!!s.str;pr.position.set(LP(7.1,PX,d),LP(-.13,0,d)+Math.sin(d*Math.PI)*.4,LP(1.0,.0,d));pr.rotation.x=LP(-HP,0,d);
     const e=d>0?[LP(.18,PX,d),LP(.7,.045,d),LP(.22,.02,d)]:[.18,LP(1.9,.7,c),.22];sg.to([0,2,.03],e,d>0?LP(.1,.12,d):.06);qt.visible=!!s.q}}};

  /* ── 운동장: 측정기와 그늘의 온도계 ── */
  function thermo(){const g=G();M(g,cyl(.045,.045,1,14),steel,0,.5,0);const pole=g.children[0];const b=G();g.add(b);M(b,rbox(1.5,.2,.85,.1),phy('#E9EDF0',{roughness:.4,clearcoat:.4}),0,0,-.1).rotation.x=HP;const l=K.lcd(b,1.24,.56,0,0,.125);M(b,cyl(.035,.035,.55,14),steel,.52,-.62,.0);M(g,lat([[0,0],[.42,0],[.42,.04],[.1,.09],[0,.09]],36),dark);g.h=y=>{pole.scale.y=y;pole.position.y=y/2;b.position.y=y};g.lcd=l;return g}
  function dim(p,h){const g=G(),m=std('#FFE08A',{emissive:'#FFC93C',emissiveIntensity:.5});M(g,cyl(.02,.02,h,8),m,0,h/2,0,1);[0,h].forEach(y=>M(g,box(.24,.025,.025),m,0,y,0,1));p.add(g);return g}
  MK.shade=()=>{const g=G(),F=field(12.4,3.6);g.add(F);const mt=meter();mt.scale.setScalar(.8);F.add(mt);const TR=tree(F,7.3,-.55,3.3,1);const sd=M(F,new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:'#1E3A1A',transparent:true,opacity:.38,depthWrite:false}),7.6,.012,.1,1);sd.rotation.x=-HP;sd.scale.set(1.85,1.05,1);const th=thermo();F.add(th);const dm=dim(F,1.55);dm.position.set(8.75,.02,.5);const t1=tag(F,'1.5 m',9.45,.7,.5,.95),t2=tag(F,'그늘진 곳',6.2,.02,1.15,1.3,-.5);
   return{g,items:[{x:1.2,y:1,z:0,w:2.4,h:1.4,pit:.2,n:'태양 고도 측정기',bx:[5,2,1.4,1]},{x:7.5,y:1.3,z:0,w:1.6,h:1.3,pit:.14,n:'온도계',bx:[3,2.6,2,1.3]}],fit:s=>s.only?{x:1.7,y:1.35,z:0,w:3.3,h:1.6,pit:.2}:{x:4.1,y:1.6,z:0,w:6.1,h:2.05,pit:.13},
    pose(s,p){const q=s.fx?p:1,u=s.m?(s.fx==='place'?sm(q,.03,.5):1):0,d=s.fx==='place'?sm(q,.6,1):1;mt.visible=!!s.m||!!s.only;mt.position.set(LP(.4,0,u),.13+(1-u)*.55,0);mt.rotation.z=(1-u)*.1;mt.pose({A:ALT[0],L:SHD[0]*U,al:1,pr:s.sun&&d>.5&&!s.only?1:0,st:0,sun:s.sun&&d>.3});
     const v=s.th?(s.fx==='therm'?sm(q,.05,.75):1):0;th.visible=v>.01;th.position.set(7.75,(1-v)*1.6,.5);th.h(1.55);th.lcd.set(null);dm.visible=t1.visible=!!s.th&&v>.97;t2.visible=!s.only;TR.visible=sd.visible=!s.only}}};
  /* 하루 동안 재기: 측정기 + 각도기 렌즈 + 자를 크게 본 판 + 온도계 */
  function rulerZoom(x,w,h,cm,o){o=o||{};const n=o.n||30,c0=o.c0==null?(cm==null?0:Math.floor(cm)-1):o.c0,x0=w*.075,px=(w*.86)/n,y0=h*.42,yh=h*.44;x.fillStyle='#FFDF73';x.fillRect(w*.03,y0,w*.94,yh);x.strokeStyle='#B8860B';x.lineWidth=3;x.strokeRect(w*.03,y0,w*.94,yh);
   for(let m=0;m<=n;m++){const X=x0+m*px,l=(m%10?m%5?.24:.36:.52)*yh;x.fillStyle='#4A3808';x.fillRect(X-(m%10?1.3:2.4),y0,m%10?2.6:4.8,l);if(m%10===0)txt(x,String(c0+m/10),X,y0+yh*.77,h*.15,'#3B2A10')}
   txt(x,o.t||'자를 크게 본 모습',w*.03,h*.1,h*.105,navy,'left');txt(x,'단위: cm',w*.97,h*.1,h*.09,'#4F6072','right');
   if(cm!=null){const X=x0+(cm-c0)*10*px,x1=o.c0==null?w*.03:x0;x.fillStyle='rgba(28,34,40,.86)';x.fillRect(x1,y0-h*.095,X-x1,h*.085);if(o.c0!=null){x.fillStyle='#C2332C';x.beginPath();x.arc(x0,y0-h*.052,h*.045,0,7);x.fill()}x.strokeStyle='#D2312A';x.lineWidth=3;x.beginPath();x.moveTo(X,y0-h*.13);x.lineTo(X,y0+yh*.6);x.stroke();txt(x,'그림자 끝',Math.min(w*.88,Math.max(w*.14,X)),h*.235,h*.095,'#B3261E')}}
  function skyDraw(x,w,h,k){const gy=h*.72,L=w*.1,Rr=w*.9;const g=x.createLinearGradient(0,0,0,gy);g.addColorStop(0,'#8CC4E8');g.addColorStop(1,'#E3F3FB');x.fillStyle=g;x.fillRect(0,0,w,gy);x.fillStyle='#8DBB6A';x.fillRect(0,gy,w,h-gy);[['동',L],['남',(L+Rr)/2],['서',Rr]].forEach(a=>txt(x,a[0],a[1],h*.87,h*.19,navy));
   if(k>=0){const hh=9.5+k,X=L+(hh-6.5)/12*(Rr-L),Y=gy-ALT[k]*h*.0118,r=h*.075;x.strokeStyle='#F0A020';x.lineWidth=r*.26;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(X+Math.cos(a)*r*1.3,Y+Math.sin(a)*r*1.3);x.lineTo(X+Math.cos(a)*r*1.75,Y+Math.sin(a)*r*1.75);x.stroke()}x.fillStyle='#FFD23F';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.strokeStyle='#E08A00';x.stroke()}}
  MK.day=()=>{const g=G(),F=field(17.2,5.4);g.add(F);const mt=meter();mt.position.y=.16;F.add(mt);const L=lens(1.2);F.add(L);const RP=panel(3.9,1.5,{q:300}),SP=panel(2.0,1.05,{q:300});F.add(RP,SP);const th=thermo();th.scale.setScalar(1.12);F.add(th);th.h(.62);const qt=tag(F,'?',2.2,1.7,.2,.5),t2=tag(F,'그늘진 곳의 온도계',0,0,0,2.3,-.1);
   return{g,items:[],fit:s=>s.vt?{x:2.45,y:3.6,z:0,w:3.8,h:3.8,pit:.06}:{x:4.95,y:1.68,z:0,w:7.15,h:1.75,pit:.1},pose(s,p){const on=s.i>=0,q=s.fx?p:1,u=s.prev>=0?sm(q,.05,.8):1,mix=A=>on?(s.prev>=0?LP(A[s.prev],A[s.i],u):A[s.i]):0,d=!on?0:s.fx?(q>.86?1:0):1,al=on&&s.fx?LP(.82,1,sm(q,.3,.85)):1;
     mt.pose({A:on?mix(ALT):45,L:on?mix(SHD)*U:0,al,pr:on?1:0,st:on?1:0,sun:on,dot:d,sd:.6});L.set(on?ALT[s.i]:45,d);RP.draw('r'+s.i+d,(x,w,h)=>rulerZoom(x,w,h,d?SHD[s.i]:null));SP.draw('s'+(d?s.i:-1),(x,w,h)=>skyDraw(x,w,h,d?s.i:-1));th.lcd.set(d?f1(TMP[s.i]):null,'℃',s.hl);qt.visible=!!s.q;
     if(s.vt){L.position.set(.7,4.35,0);RP.position.set(4.15,3.4,0);RP.scale.setScalar(.95);SP.position.set(3.1,5.0,0);th.position.set(5.05,4.3,0);t2.visible=false;RP.stand(null);SP.stand(null)}else{L.position.set(6.2,1.8,0);RP.position.set(9.55,2.35,0);RP.stand(2.35);SP.position.set(8.7,.8,.2);SP.stand(.8);th.position.set(10.75,.05,.2);t2.position.set(10.75,1.2,.45);t2.visible=false}}}};
  /* 꺾은선그래프 셋: 내가 찍은 점 */
  function chart(x,w,h,G0,v,q){const f=w/420,px0=62*f,px1=w-18*f,py0=48*f,py1=h-40*f,cx=k=>px0+(px1-px0)/7*(k+.5),cy=a=>py1-(a-G0.min)/(G0.max-G0.min)*(py1-py0);
   for(let a=G0.min;a<=G0.max+1e-9;a+=G0.minor){const mj=Math.abs((a-G0.min)/G0.step-Math.round((a-G0.min)/G0.step))<1e-6;x.strokeStyle=mj?'#B9C5CF':'#E8EDF1';x.lineWidth=(mj?1.6:1)*f;x.beginPath();x.moveTo(px0,cy(a));x.lineTo(px1,cy(a));x.stroke();if(mj)txt(x,String(a),px0-9*f,cy(a),17*f,'#3B4A5A','right')}
   DAYS.forEach((t,k)=>txt(x,t,cx(k),py1+20*f,14.5*f,'#3B4A5A'));x.strokeStyle='#3B4A5A';x.lineWidth=2.4*f;x.beginPath();x.moveTo(px0,py0);x.lineTo(px0,py1);x.lineTo(px1,py1);x.stroke();txt(x,G0.n,14*f,24*f,22*f,G0.col,'left');
   if(gFull(v)){x.strokeStyle=G0.col;x.lineWidth=4.5*f;x.lineJoin='round';x.beginPath();const e=q*6;v.forEach((a,k)=>{if(!k)x.moveTo(cx(0),cy(a));else if(k<=e)x.lineTo(cx(k),cy(a));else if(k-1<e){const t=e-k+1;x.lineTo(LP(cx(k-1),cx(k),t),LP(cy(v[k-1]),cy(a),t))}});x.stroke()}
   v.forEach((a,k)=>{if(a==null)return;x.fillStyle=G0.col;x.beginPath();x.arc(cx(k),cy(a),7*f,0,7);x.fill();x.strokeStyle='#FFFFFF';x.lineWidth=2*f;x.stroke()})}
  MK.charts=()=>{const g=G(),P=GR.map((q,i)=>{const o=panel(4.0,2.75,{q:260});g.add(o);return o});contact(g,0,0,13.4,1.6,.5);
   return{g,items:GR.map((q,i)=>({x:(i-1)*4.35,y:1.62,z:0,w:2.1,h:1.45,pit:.02,n:q.s+' 그래프',bx:[4,2.7,.4,1.6]})),noItems:s=>s.vt||s.nt3,fit:s=>s.vt?{x:0,y:4.4,z:0,w:2.2,h:4.5,pit:.02}:{x:0,y:1.6,z:0,w:7,h:1.6,pit:.03},pose(s,p){const q=s.fx?Math.round(p*14)/14:1;P.forEach((o,i)=>{if(s.vt)o.position.set(0,7.4-i*3,0);else if(s.nt3)o.position.set((i-1)*4.35,1.62,0);else o.position.set((i-1)*4.35,1.62,0);o.stand(null);o.draw(JSON.stringify(s.v[i])+q,(x,w,h)=>chart(x,w,h,GR[i],s.v[i],q))})}}};
  MK.hours=()=>{const g=G();DAYS.forEach((t,i)=>{const o=panel(1.15,.62);o.position.set([-1.9,-.63,.63,1.9,-1.27,0,1.27][i],i<4?2.0:1.05,0);g.add(o);o.stand(i<4?null:1.05);o.draw(t,(x,w,h)=>txt(x,t,w/2,h/2+4,100,navy))});contact(g,0,0,5,1.2,.5);return{g,items:[],fit:()=>({x:0,y:1.45,z:0,w:2.75,h:1.7,pit:.06}),pose(){}}};

  /* ═════ 실험 3 ═════ 스마트 기기의 카메라 센서가 원점, 1 cm = .16 */
  const C1=.16,D20=20*C1,SH5=84/15*C1;
  const capM=std('#DDE3E8',{roughness:.6});
  function phoneFlat(){const g=G();M(g,rbox(3.1,.13,1.45,.18),dark,1.05,0,0);M(g,rbox(3.0,.02,1.35,.14),capM,1.05,.14,0,1).receiveShadow=true;M(g,cyl(.1,.1,.02,28),dark,0,.17,0,1);M(g,cyl(.065,.065,.026,24),phy('#5E93B8',{roughness:.05,clearcoat:1}),0,.172,0,1);contact(g,1.05,.05,4.1,2.4,.6);return g}
  function suck(){const g=G();M(g,lat([[0,.0],[.2,0],[.19,.03],[.09,.1],[.06,.17],[0,.17]],32),phy('#E36F8E',{roughness:.35,clearcoat:.5}),0,0,0,1);M(g,cyl(.04,.04,SH5-.1,16),std('#C2C9D1',{metalness:.5,roughness:.35}),0,(SH5+.1)/2,0,1);return g}
  /* 손전등: 빛이 나오는 곳이 원점, 몸통은 +y */
  function torch(){const g=G(),b=phy('#4B5665',{roughness:.35,metalness:.4,clearcoat:.4}),h=phy('#7C8794',{roughness:.3,metalness:.5});M(g,cyl(.27,.27,.05,36),h,0,.025,0);M(g,cyl(.17,.26,.24,36),h,0,.17,0);M(g,cyl(.165,.165,.85,32),b,0,.7,0);[.45,.6,.75,.9].forEach(y=>{const r=M(g,tor(.166,.012),dark,0,y,0);r.rotation.x=HP});M(g,cyl(.05,.05,.03,16),phy('#D2312A'),0,.55,.165).rotation.x=HP;const lm=std('#EDEFF1',{emissive:'#FFF1B8',emissiveIntensity:0});const f=M(g,new T.CircleGeometry(.23,36),lm,0,-.002,0,1);f.rotation.x=HP;g.on=v=>{lm.emissiveIntensity=2*v};return g}
  const beamM=new T.MeshBasicMaterial({color:'#FFE680',transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide,toneMapped:false}),poolM=new T.MeshBasicMaterial({color:'#FFF0A8',transparent:true,opacity:.75,depthWrite:false,toneMapped:false});
  function rig(){const g=G(),TB=.17;g.add(phoneFlat());const st=suck();st.position.set(.36,TB-.005,0);g.add(st);const sh=M(g,box(1,.004,.08),shM,0,TB+.008,0,1);sh.renderOrder=4;const tr=torch();g.add(tr);const bm=M(g,new T.CylinderGeometry(.24,.5,1,40,1,true),beamM.clone(),0,0,0,1);bm.renderOrder=3;const pl=M(g,new T.CircleGeometry(.5,44),poolM.clone(),.1,TB+.004,0,1);pl.rotation.x=-HP;pl.renderOrder=2;const gl=glow(g,1.1,9);
   const ac=G();g.add(ac);let ak=0;const dl=G();g.add(dl);
   /* a: 이루는 각, v: 빛 0~1, st: 막대 0~1 */
   g.pose=o=>{const a=(o.a||0)*RD,on=o.v||0;st.visible=o.st>.01;st.position.y=TB-.005+(1-o.st)*1.3;const L=SH5/Math.tan(a||1);sh.visible=on>.3&&o.st>.9;sh.scale.x=L;sh.position.x=.4+L/2;
    const O=V(0,TB,0),D=V(-Math.cos(a),Math.sin(a),0),Pn=O.clone().addScaledVector(D,D20),q1=new T.Quaternion().setFromUnitVectors(UP,D),q0=new T.Quaternion().setFromUnitVectors(UP,V(-1,.0,.25).normalize()),u=o.mv==null?1:o.mv;
    if(o.a){tr.position.lerpVectors(V(-1.0,.27,.75),Pn,u);tr.quaternion.copy(q0).slerp(q1,u)}else{tr.position.set(-1.0,.27,.75);tr.quaternion.copy(q0)}tr.on(on);bm.visible=pl.visible=gl.visible=on>.01;gl.position.copy(Pn);gl.material.opacity=.9*on;
    bm.position.copy(O).addScaledVector(D,D20/2);bm.scale.set(1,D20,1);bm.quaternion.copy(q1);bm.material.opacity=.26*on;pl.scale.set(.86/Math.sin(a||1),.86,1);pl.material.opacity=.7*on;
    ac.visible=dl.visible=on>.6&&!o.bare;if(o.a&&ak!==o.a){ak=o.a;[ac,dl].forEach(z=>{while(z.children.length)z.remove(z.children[0])});const t=M(ac,new T.TorusGeometry(.95,.028,10,40,a),dotM,0,TB,.0,1);t.rotation.z=Math.PI-a;const n=V(-Math.sin(a),-Math.cos(a),0).multiplyScalar(-.62);dl.add(dash([Pn.clone().add(n),O.clone().add(n)],'#FFFFFF'))}
    return{Pn,D}};return g}
  /* 화면: 빛의 세기 측정 앱 */
  function screen(){const o=panel(2.3,1.6,{dk:1,q:280});o.set=(n,hot)=>o.draw('n'+n+hot,(x,w,h)=>{x.fillStyle=n==null?'#1B2127':'#F4F8FB';x.fillRect(0,0,w,h);if(n==null)return;txt(x,'빛의 세기',w/2,h*.2,64,'#2A3342');txt(x,n,w/2,h*.6,n.length>1?200:210,hot?'#B3261E':'#141A26')});return o}
  MK.light=()=>{const g=G(),r=rig();g.add(r);const S=screen();g.add(S);const ta=['S','L'].map(k=>tag(g,LANG[k]+'°',0,0,0,.72)),td=tag(g,'약 20 cm',0,0,0,1.25),qt=tag(g,'?',-1.0,2.0,0,.5),ts=tag(g,'스마트 기기',1.6,.0,1.15,1.5,-.5);
   return{g,items:[{x:1,y:.2,z:0,w:1.8,h:1,pit:.5,n:'스마트 기기',bx:[3.2,.6,1.5,.25]},{x:4.1,y:1.4,z:0,w:1.6,h:1.1,pit:.05,n:'빛의 세기 측정 화면',bx:[2.4,1.9,.4,1.4]}],fit:s=>s.vt?{x:.25,y:2.6,z:0,w:3.1,h:2.75,pit:.14}:s.a?{x:1,y:2.1,z:0,w:4.7,h:2.35,pit:.13}:{x:1.3,y:1.2,z:.2,w:4.4,h:1.62,pit:.26},
    pose(s,p){const q=s.fx?p:1,on=/^on/.test(s.fx||''),v=s.a?(on?sm(q,.55,.8):1):0;r.pose({a:s.a,st:s.stick?(s.fx==='stick'?sm(q,.05,.85):1):0,v,mv:on?sm(q,.02,.5):1,bare:s.f});S.position.set(...(s.vt?[1.9,3.2,-.2]:[4.1,1.4,-.1]));S.stand(s.vt?null:1.4);S.set(s.fx==='app'&&q<.6?null:on&&q<.8?'0':s.num,!!s.hl);
     const a=(s.a||70)*RD;ta.forEach((t,i)=>{const k=i?'L':'S';t.visible=v>.6&&s.a===LANG[k]&&!s.f;const h=a/2;t.position.set(-Math.cos(h)*1.35-.1,.05+Math.sin(h)*1.3,.25)});td.visible=v>.6&&!s.f;const n=1.05;td.position.set(-Math.cos(a)*D20*.62+Math.sin(a)*n,.17+Math.sin(a)*D20*.62+Math.cos(a)*n-.15,0);qt.visible=!!s.q;ts.visible=!!s.app}}};
  /* 두 번 잰 모습 */
  MK.two=()=>{const g=G(),A=['S','L'].map((k,i)=>{const o=G();o.scale.setScalar(.66);o.position.set(i?2.1:-3.3,0,0);g.add(o);const r=rig();o.add(r);const s=screen();s.position.set(3.05,2.05,-.4);s.stand(2.05);o.add(s);const t=tag(o,LANG[k]+'°',0,0,0,.9),h=LANG[k]*RD/2;t.position.set(-Math.cos(h)*1.45-.1,.05+Math.sin(h)*1.4,.25);const c=tag(g,k==='S'?'그림자가 짧을 때':'그림자가 길 때',(i?2.1:-3.3)+.75,.0,1.7,1.95,-.5);return{r,s,t,c}});
   return{g,items:[],fit:s=>s.vt?{x:.15,y:1.6,z:0,w:5.1,h:1.9,pit:.14}:{x:.2,y:1.35,z:.1,w:5.4,h:1.7,pit:.18},pose(s){A.forEach((o,i)=>{o.r.pose({a:LANG[i?'L':'S'],st:1,v:1,bare:0});o.s.set(s.v[i]||'?');o.t.visible=!s.nl})}}};
  /* 같은 빛, 다른 넓이: 노란 칸은 일정한 면적 */
  MK.rays=()=>{const g=G(),N=10,W=2,BW=2;M(g,rbox(9.6,.3,2.4,.1),std('#C9B08A',{roughness:.95}),0,0,0);contact(g,0,0,11,3.6,.55);M(g,box(BW,.03,2.3),std('#FFD23F',{emissive:'#FFC000',emissiveIntensity:.25}),0,.325,0);[-1,1].forEach(s=>M(g,box(.03,.05,2.3),std('#B8860B'),s*BW/2,.33,0));const inM=new T.MeshBasicMaterial({color:'#F08A00',toneMapped:false}),outM=new T.MeshBasicMaterial({color:'#FFE3A6',toneMapped:false});
   const RY=[];for(let k=0;k<N;k++){const o=G();const b=M(o,cyl(.028,.028,2.6,8),inM,0,1.3+.2,0,1),c=M(o,cyl(.085,0,.24,14),inM,0,.12,0,1);o.b=b;o.c=c;g.add(o);RY.push(o)}const S=G();g.add(S);M(S,sph(.26,28),sunC,0,0,0,1);glow(S,1.7,9);const P=panel(3.6,1.35);g.add(P);tag(g,'일정한 면적',0,-.02,1.5,1.6,-.5);
   return{g,items:[],fit:s=>s.vt?{x:0,y:3.0,z:0,w:3.7,h:3.4,pit:.2}:{x:.6,y:1.65,z:0,w:5.6,h:2.15,pit:.22},pose(s,p){const q=s.fx?ease(cl(p*1.2)):1,a=s.a*RD,ft=150/Math.sin(a)/75;let n=0;RY.forEach((o,k)=>{const hx=-ft/2+ft*(k+.5)/N,h0=480-ft*75/2+ft*75*(k+.5)/N,ins=Math.abs(h0-480)<=75;if(ins)n++;const D=V(-Math.cos(a),Math.sin(a),0);o.quaternion.setFromUnitVectors(UP,D);o.position.set(hx,.34,0).addScaledVector(D,(1-q)*1.6);o.b.material=o.c.material=ins?inM:outM;o.b.scale.set(ins?1.35:1,q,ins?1.35:1);o.b.position.y=.2+1.3*q});
     S.position.set(-Math.cos(a)*3.15,.34+Math.sin(a)*3.15,-.2);const c=n;P.position.set(...(s.vt?[1.0,4.35,-.8]:[4.0,2.45,-.8]));P.stand(null);P.draw('r'+s.a,(x,w,h)=>{txt(x,'태양 고도 '+s.a+'°',w/2,h*.3,86,navy);txt(x,'노란 칸에 닿는 빛줄기 '+c+'개',w/2,h*.7,64,'#B35A00')})}}};

  /* ═════ 실험 4 ═════ 30 cm = 3.6, 그림 속 그림자 1 cm = .24 */
  const EU=.012,GR0=E4G.R*EU,CY=1.85,GX=.6,LX=GX-300*EU,KC=E4G.K*EU,TA=TILT*RD,PSI=[HP,0,-HP,-Math.PI];
  const LV=(lon,l,r)=>{const a=l*RD,b=lon*RD;return V(r*Math.cos(a)*Math.sin(b),r*Math.sin(a),r*Math.cos(a)*Math.cos(b))},K0=127;
  function rmeter(){const g=G();M(g,cyl(.19,.19,.02,36),phy('#FFFFFF',{roughness:.5}),0,.01,0,1);const r=M(g,tor(.19,.012),std('#B9AE98'),0,.02,0,1);r.rotation.x=HP;M(g,cyl(.022,.022,36*EU,14),dotM,0,18*EU,0,1);M(g,sph(.035,14),dotM,0,36*EU,0,1);return g}
  /* 지구본: 받침(ψ로 돌림) · 기울이는 고리 · 도는 공 */
  function globe(){const g=G(),B=G(),tl=G(),S=G(),r=GR0;g.add(B);tl.position.y=CY;B.add(tl);tl.add(S);M(S,new T.SphereGeometry(r,56,40),phy('#FFFFFF',{map:mapT,roughness:.45,clearcoat:.4,envMapIntensity:.7,emissive:'#FFFFFF',emissiveMap:mapT,emissiveIntensity:.06}));
   M(tl,cyl(.03,.03,2*r+.62,14),brass);[1,-1].forEach(s=>M(tl,sph(.055,14),brass,0,s*(r+.31),0));const rg=M(tl,new T.TorusGeometry(r+.13,.035,10,60,Math.PI+.75),brass);rg.rotation.z=-HP-.75;
   M(B,lat([[0,0],[.62,0],[.65,.05],[.6,.12],[.22,.18],[.1,.26],[0,.26]],44),wood('#8E5D33'));M(B,cyl(.055,.07,CY-r-.13-.2,18),brass,0,(CY-r-.13+.2)/2,0);M(B,box(.2,.14,.2),dark,0,CY-r-.13,0);contact(g,.05,.05,2.9,2.6,.55);
   const m=rmeter();S.add(m);const n=LV(K0,LAT,1);m.quaternion.setFromUnitVectors(UP,n);const sh=M(S,tube([[0,0,0],[0,1,0]],.03,4),new T.MeshBasicMaterial({color:'#14181C',toneMapped:false}),0,0,0,1);let sk=-1;
   /* psi 받침 방향 · tau 기울기 · L 전등 쪽(+1 오른쪽, -1 왼쪽) · m 측정기 0~1 · cm 그림자 길이 */
   g.pose=o=>{B.rotation.y=o.psi;tl.rotation.z=o.tau;S.rotation.y=(o.L>0?HP:-HP)-o.psi-K0*RD;m.visible=o.m>.01;m.position.copy(n).multiplyScalar(r+(1-o.m)*1.3);m.scale.setScalar(.6+.4*o.m);sh.visible=o.cm!=null;if(o.cm!=null&&sk!==o.cm){sk=o.cm;sh.geometry.dispose();const P=[],e=o.cm*KC/r/RD;for(let i=0;i<=16;i++){const v=LV(K0,LAT+e*i/16,r+.03);P.push([v.x,v.y,v.z])}sh.geometry=tube(P,.032,24)}};return g}
  const orbT=tex(canvas(700,700,(x,w)=>{x.fillStyle='#14223F';x.fillRect(0,0,w,w);const c=w/2,cy=w/2+38,R=184;txt(x,'위에서 본 모습',c,46,46,'#E9EEF6');x.setLineDash([18,16]);x.strokeStyle='#8FA3C0';x.lineWidth=6;x.beginPath();x.arc(c,cy,R,0,7);x.stroke();x.setLineDash([]);POSA.forEach((d,i)=>{const r=d%180?R+66:R+132;txt(x,POS[i],c+r*Math.cos(d*RD),cy-r*Math.sin(d*RD),52,'#C8D3E6')});
    const a1=120*RD,a2=150*RD,X=c+R*Math.cos(a2),Y=cy-R*Math.sin(a2),tx=-Math.sin(a2),ty=-Math.cos(a2),nx=Math.cos(a2),ny=-Math.sin(a2);x.strokeStyle=x.fillStyle='#FFE680';x.lineWidth=10;x.beginPath();x.arc(c,cy,R,-a1,-a2,true);x.stroke();x.beginPath();x.moveTo(X+tx*32,Y+ty*32);x.lineTo(X+nx*22,Y+ny*22);x.lineTo(X-nx*22,Y-ny*22);x.fill()}));
  /* 위에서 본 모습 판: 전등 둘레를 도는 작은 지구본과 자전축 방향(늘 오른쪽) */
  function orbit(w){const g=G(),q=w/700;M(g,rbox(w+.14,.09,w+.14,.1),dark,0,0,0).rotation.x=HP;M(g,new T.PlaneGeometry(w,w),flatM(orbT),0,0,.105,1);const C=G();C.position.set(0,-38*q,.12);g.add(C);const l=M(C,sph(.17,24),new T.MeshBasicMaterial({color:'#FFE27A',toneMapped:false}),0,0,.05,1);const E1=G();C.add(E1);M(E1,sph(.15,24),phy('#3F86C8',{emissive:'#3F86C8',emissiveIntensity:.4}),0,0,.05,1);const ax=arrow(E1,[0,0,.2],[.38,0,.2],'#FFD23F',.028),pt=M(E1,sph(.035,12),new T.MeshBasicMaterial({color:'#FFD23F',toneMapped:false}),0,0,.2,1);
   g.set=(d,tl)=>{E1.visible=d!=null;if(d==null)return;E1.position.set(Math.cos(d*RD)*184*q,Math.sin(d*RD)*184*q,0);ax.visible=!!tl;pt.visible=!tl};g.leg=G();g.add(g.leg);M(g.leg,cyl(.04,.04,1,12),steel,0,-.5,-.02);g.stand=y=>{g.leg.visible=y!=null;if(y!=null){g.leg.position.y=-w/2;g.leg.scale.y=Math.max(.05,y-w/2)}};return g}
  const rayL=(p,x0,x1)=>{const g=G();[-2,-1,0,1,2].forEach(j=>g.add(dash([V(x0,CY+j*.36,0),V(x1,CY+j*.36,0)],'#FFD15C',{transparent:true,opacity:.95})));p.add(g);return g};
  MK.earth=()=>{const g=G(),L=lamp(CY,.95);L.g.position.x=LX;g.add(L.g);const gb=globe();gb.position.x=GX;g.add(gb);const rl=ruler(26);g.add(rl);
   const rk=G();g.add(rk);/* 30 cm 자 */const rt=tex(canvas(2048,128,(x,w,h)=>{x.fillStyle='#FFDF73';x.fillRect(0,0,w,h);for(let m=0;m<=300;m++){const X=24+m*(2000/300),l=m%10?m%5?24:36:54;x.fillStyle='#5A4510';x.fillRect(X-1,0,m%10?1.6:3,l);if(m%50===0)txt(x,String(m/10),Math.max(30,Math.min(w-30,X)),94,52,'#3B2A10')}}));rt.anisotropy=8;const rb=new T.Mesh(box(300*EU*2048/2000,.05,.34),[0,1,2,3,4,5].map(i=>i===2?std('#FFFFFF',{map:rt}):std('#E3BC4C')));rb.castShadow=true;rk.add(rb);rl.visible=false;
   const ry=rayL(g,LX+.5,GX-GR0-.35),lv=dash([V(LX+.4,CY,.02),V(GX-GR0-.05,CY,.02)],'#FF6A5C',{linewidth:2});g.add(lv);const O=orbit(2.7);g.add(O);const Z=panel(3.75,1.65,{q:300});g.add(Z);
   const tr=tag(g,'30 cm',(LX+GX)/2,.0,1.45,1.05,-.5),tn=tag(g,'자전축이 앞뒤로 기울어 있어요',GX,.0,1.6,3.3,-.5),qt=tag(g,'?',-1.2,2.55,0,.5),tk=tag(g,'우리나라',0,0,0,1.2);
   return{g,items:[{x:GX,y:CY,z:0,w:1.8,h:1.45,pit:.12,n:'지구본',bx:[2.6,3.4,2.4,1.7]},{x:LX,y:1.3,z:0,w:1.4,h:1.4,pit:.14,n:'갓 없는 전등',bx:[1.2,2.6,1.2,1.3]}],
    fit:s=>s.vt&&(s.inset||s.zoom)?{x:-1.2,y:3.35,z:0,w:3.7,h:3.6,pit:.1}:s.zoom?{x:-.62,y:1.72,z:0,w:7.0,h:1.85,pit:.12}:s.inset?{x:-2.4,y:1.62,z:0,w:5.2,h:1.95,pit:.14}:{x:-1.2,y:1.55,z:0,w:4.2,h:2.0,pit:.16},
    pose(s,p){const q=s.fx?p:1,k=Math.max(0,s.o),kk=s.o<0?1:k,mv=s.prev>=0&&s.fx,u=mv?sm(q,.05,.95):1,psi=s.tilt||s.lean?LP(mv?PSI[s.prev]:PSI[kk],PSI[kk],u):0,tl=s.tilt?(s.fx==='tilt'?sm(q,.1,.85):1):0;
     gb.pose({psi,tau:TA*tl,L:-1,m:s.meter?(s.fx==='attach'?sm(q,.05,.85):1):0,cm:s.sh==null?null:s.sh});
     L.h(s.low?CY-.72:s.fx==='height'?LP(CY-.72,CY,sm(q,.05,.8)):CY);L.on(s.light?1:0);ry.visible=!!s.light;lv.visible=!!s.level&&!s.low&&!(s.fx==='height'&&q<.85);const a=s.ruler?(s.fx==='place'?sm(q,.05,.75):1):0;rk.visible=a>.01;rk.position.set((LX+GX)/2,.03+(1-a)*.6,1.0+(1-a)*.6);tr.visible=a>.97&&!s.zoom;
     O.visible=!!s.inset;Z.visible=!!s.zoom;if(s.vt){O.position.set(-3.55,4.15,-.3);O.stand(null);O.scale.setScalar(.82);Z.position.set(.6,4.5,-.3);Z.stand(null);Z.scale.setScalar(.98)}else{O.position.set(-5.9,1.68,-.2);O.stand(1.68);Z.position.set(4.25,1.95,-.2);Z.stand(1.95)}
     if(s.inset)O.set(s.o<0?null:mv?LP(POSA[s.prev],POSA[s.o]<POSA[s.prev]?POSA[s.o]+360:POSA[s.o],u):POSA[s.o],tl>.5);if(s.zoom)Z.draw('z'+s.sh,(x,w,h)=>rulerZoom(x,w,h,s.sh,{c0:0,n:37,t:'측정기와 자를 크게 본 모습'}));
     tn.visible=!!s.note&&!s.nt;qt.visible=!!s.q;tk.visible=s.fx==='attach'?q>.95:false;tk.position.set(GX-GR0-1.05,CY+.62,.3)}}};
  /* 오늘의 실험: 위에서 본 공전 모습 */
  MK.orb=()=>{const g=G(),O=orbit(3);O.position.set(0,1.75,0);O.stand(1.75);g.add(O);contact(g,0,0,3,1,.4);return{g,items:[],fit:()=>({x:0,y:1.7,z:0,w:1.9,h:1.8,pit:.03}),pose(s){O.set(s.tilt?0:90,s.tilt)}}};
  /* 결론: 전등을 사이에 둔 나 위치와 라 위치 */
  MK.duo=()=>{const g=G(),L=lamp(CY,.95);g.add(L.g);const A=[1,3].map((k,i)=>{const o=globe(),x=i?2.85:-2.85;o.position.x=x;g.add(o);tag(g,POS[k]+' 위치',x,.0,1.5,1.3,-.5);o.pose({psi:Math.PI,tau:TA,L:i?-1:1,m:1,cm:SHT[k]});return o});
   [-1,1].forEach(s=>[-1,0,1].forEach(j=>g.add(dash([V(s*.5,CY+j*.4,0),V(s*(2.85-GR0-.35),CY+j*.4,0)],'#FFD15C'))));return{g,items:[],fit:()=>({x:0,y:1.75,z:0,w:4.7,h:1.9,pit:.12}),pose(){L.on(1)}}};
  /* 내 기록표 */
  MK.table=()=>{const g=G(),P=panel(8.4,2.5,{q:200});P.position.y=1.65;P.stand(1.65);g.add(P);contact(g,0,0,8.6,1.5,.5);return{g,items:[],fit:()=>({x:0,y:1.55,z:0,w:4.5,h:1.5,pit:.05}),pose(s,p){const q=s.fx?ease(p):1;P.position.y=1.65+(1-q)*.8;P.scale.setScalar(.85+.15*q);P.draw(JSON.stringify([s.v,s.u]),(x,w,h)=>{txt(x,'내 기록표 · 그림자 길이(cm)',w/2,h*.13,54,navy);const y0=h*.25,rh=h*.225,lw=w*.36,cw=(w*.94-lw)/4,x0=w*.03;for(let j=0;j<3;j++)for(let k=-1;k<4;k++){const X=k<0?x0:x0+lw+k*cw,W=k<0?lw:cw,Y=y0+j*rh;x.fillStyle=!j||k<0?'#EAF0F4':'#FFFFFF';x.fillRect(X,Y,W,rh);x.strokeStyle='#9AA3AE';x.lineWidth=3;x.strokeRect(X,Y,W,rh);const t=!j?(k<0?'위치':POS[k]):k<0?(j===1?'자전축이 수직일 때':'자전축을 기울였을 때'):(j===1?s.v:s.u)[k]||'';txt(x,t,X+W/2,Y+rh/2+3,k<0&&j?46:62,navy)}})}}};

  /* ═════ 준비물 ═════ */
  const flatP=(g,o,s,y)=>{o.scale.setScalar(s);o.position.y=y||0;g.add(o)};
  ITEM.wood=g=>{const b=M(g,box(2,.16,1),foamM,0,.1,0);b.rotation.y=.25;const c=M(g,box(2,.16,1),foamM,0,.26,-.05);c.rotation.y=.12;contact(g,0,0,2.6,1.7,.5)};
  ITEM.ruler=g=>{const r=ruler(10);r.position.x=-1;const o=G();o.add(r);o.rotation.y=.3;g.add(o);contact(g,0,0,2.5,1.1,.45)};
  ITEM.stick=g=>{[-.18,0,.17].forEach((z,i)=>{const m=M(g,cyl(.075,.075,1.9,18),stalkM,i*.05,.08+(i===1?.12:0),z);m.rotation.set(0,.3+i*.03,HP)});contact(g,0,0,2.4,1.3,.45)};
  ITEM.string=g=>{const c=coil();c.scale.setScalar(1.15);c.position.x=-.25;g.add(c);contact(g,-.1,0,2,1.4,.4)};
  ITEM.prot=g=>{const p=protractor();const o=G();o.add(p);p.scale.setScalar(.72);o.rotation.x=-HP+.35;o.position.set(0,.08,.42);g.add(o);contact(g,0,0,2.4,1.4,.4)};
  ITEM.tape=g=>flatP(g,tapeR(),1.35);ITEM.scis=g=>{const s=scissors();s.rotation.y=.5;s.position.z=.25;flatP(g,s,1.05);s.position.z=.25;contact(g,0,0,1.5,2,.4)};
  ITEM.pin=g=>{['#E25B45','#3F86C8','#E9B53A'].forEach((c,i)=>{const o=G();cane(o,[-.6,.02,0],[.45,.1,0],.016,steel);M(o,sph(.09,18),phy(c,{roughness:.25,clearcoat:.8}),.5,.1,0);o.position.set(0,0,(i-1)*.42);o.rotation.y=.35-i*.18;g.add(o)});contact(g,0,0,1.6,1.5,.35)};
  ITEM.meter=g=>{const m=meter();m.pose({A:45,al:1,pr:1,st:1,sun:0});m.scale.setScalar(.34);m.position.set(-.8,.07,0);g.add(m)};
  ITEM.thermo=g=>{const t=thermo();t.h(.75);t.lcd.set('','℃');t.scale.setScalar(1.05);g.add(t);contact(g,0,0,1.4,1.1,.45)};
  ITEM.phone=g=>{const o=G();M(o,rbox(1.0,.1,1.9,.14),dark);M(o,rbox(.9,.012,1.7,.09),phy('#F4F8FB',{roughness:.2,clearcoat:1,emissive:'#F4F8FB',emissiveIntensity:.25}),0,.105,.02,1);M(o,cyl(.05,.05,.02,18),phy('#5E93B8',{clearcoat:1}),.3,.115,-.89,1);o.rotation.y=.2;g.add(o);contact(g,0,0,1.6,2.4,.5)};
  ITEM.sucker=g=>{const s=suck();s.scale.setScalar(1.5);g.add(s);contact(g,0,0,.9,.8,.5)};
  ITEM.torch=g=>{const t=torch();t.rotation.z=HP;t.position.set(.8,.29,0);t.scale.setScalar(1.3);const o=G();o.add(t);o.rotation.y=.3;g.add(o);contact(g,0,0,2.2,1.1,.5)};
  ITEM.globe=g=>{const o=globe();o.pose({psi:0,tau:0,L:-1,m:0});o.scale.setScalar(.46);g.add(o)};
  ITEM.rmeter=g=>{const r=rmeter();r.scale.setScalar(3.6);r.rotation.x=.12;r.position.y=.05;g.add(r);contact(g,0,0,1.8,1.6,.5)};
  ITEM.lamp=g=>{const l=lamp(1.55,.75);l.g.scale.setScalar(.72);g.add(l.g)};
  ITEM.glove=g=>{const wm=std('#F6F4EE',{roughness:.95});[1,-1].forEach((s,i)=>{const o=K.glove(s);o.traverse(m=>{if(m.isMesh){m.material=wm}});o.scale.setScalar(.95);o.rotation.set(-HP,0,-s*.12);o.position.set(s*.42,.12,.35);g.add(o)});contact(g,0,0,2,1.7,.45)};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>{const f=INTRO[no+k];return f?Object.assign({ar:1.25},f()):null},sheet,make}})();
