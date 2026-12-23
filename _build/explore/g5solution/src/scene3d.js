/* ───────── 입체 실험대: 용해와 용액 ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 도구와 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 /* 차례대로 하는 단계: i = 지금 하는 행동 번호(없으면 -1), n = 지금 하는 것까지 센 수 */
 const seq=(key,ids)=>{const i=ids.indexOf(fxi()),c=R().st[key]||0;return{i,n:Math.max(c,i+1),fx:i>=0?ids[i]:''}};
 const WT=['따뜻한 물 40~50 ℃','차가운 물 10 ℃ 이하'];
 const E4=o=>Object.assign({k:'b4',ml:50,st:1,tg:[WT[1],WT[0]],b:[{},{}],fx:''},o);
 const E5=o=>Object.assign({k:'b5',lab:1,ml:150,b:[{},{}],fx:''},o);
 const E6=o=>Object.assign({k:'b6',lab:1,ml:150,b:[{},{}],fx:''},o);
 const spt=(nm,x)=>nm+' '+x+'숟가락';
 /* 실험 6 비커 모습: sp 숟가락 수, tom 방울토마토가 있나 */
 const six=(a,tom)=>MODEL.ws.map((w,i)=>{const n=i?w:w+(a||0);return tom?{t0:tomLevel(n),t1:tomLevel(n)}:{}});
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),nr=narrow()?1:0;
  if(s.k==='concl')return conclS(no,nr);
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:'gear',on:r.done.gear||f==='gear'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0;
  if(no===1){const J=o=>Object.assign({k:'jars',lab:1,lv:1,ph:[0,0,0],fx:''},o);
   if(id==='label')return J({lab:on,lv:0,pen:on?0:1,act:f,fx:f});
   if(id==='water')return J({lv:on,act:f?'pour':'',jug:on&&!f?0:1,fx:f});
   if(id==='spoon'){const q=seq('sp',['s1','s2','s3']);return J({ph:[0,1,2].map(i=>i<q.n?1:0),act:q.fx?'spoon':'',wi:q.i,wk:1,fx:q.fx,keep:1})}
   if(id==='shake'){const q=seq('sh',['lid','shk']),b=q.n>=2?2:1;return J({ph:[b,b,b],from:q.i===1?1:b,lid:q.n>=1?1:0,act:q.i===0?'lid':q.i===1?'shake':'',lds:1,head:q.n>=2&&q.i<0?'흔든 직후':'',fx:q.fx})}
   if(id==='wait'){const q=seq('wt',['w5']),b=q.n?3:2;return J({ph:[b,b,b],from:q.i===0?2:b,lid:1,act:q.i===0?'wait':'',sec:q.n?300:0,wat:1,head:q.n&&q.i<0?'5분 뒤':'',fx:q.fx,keep:1})}
   return J({})}
  if(no===2){
   if(id==='fill')return{k:'cube',st:on?0:-1,lid:on,act:f,nd:1,lv:on,fx:f};
   if(id==='w0'||id==='w1'){const a=id==='w0',q=a?seq('sc',['sp','sz','sb']):seq('sc1',['z1','b1']),z=a?2:1,b=a?3:2;
    return{k:'sc',cu:a?1:0,val:q.n>=b?(a?'91.6':'91.6'):q.n>=z||!a?'0.0':q.n>=1?'----':null,was:q.n>=b||!a?'0.0':q.n===2?'----':null,at:q.n>=b?1:0,act:q.i<0?'':q.i===b-1?'put':q.i===z-1?'zero':'power',fx:q.fx,keep:1}}
   if(id==='drop'||id==='jig'){const q=id==='jig'?seq('dq',['d3']):seq('dp',['d1','d2']),n=(id==='jig'?2:0)+q.n;
    return{k:'cube',st:n,lid:n?1:0,lv:1,act:q.fx,big:1,head:n>=3&&!q.fx?'다 녹은 뒤':'',f:n===2&&id==='drop'?{x:-1.1,y:.62,z:0,w:1.6,h:.82,pit:.2}:null,fx:q.fx,keep:1}}
   return{k:'cube',st:0,lid:1,lv:1,fx:''}}
  if(no===3){const B=o=>Object.assign({k:'b3',lab:1,ml:50,b:[{},{},{}],fx:''},o);
   if(id==='label')return B({lab:on,ml:0,pen:on?0:1,act:f,fx:f});
   if(id==='water')return B({ml:on?50:0,cyl:on&&!f?0:1,pour:f?1:0,head:on&&!f?'물 50 mL · 약 20 ℃':'',fx:f});
   if(id==='add'){const c=r.st.n||[0,0,0],i=['aG','aS','aA'].indexOf(f);
    return B({b:c.map((x,j)=>({a0:left3(j,i===j?x-1:x),a1:left3(j,x),act:i===j?'both':'',tm:1})),tg:c.map(x=>x?x+'숟가락':'물 50 mL'),wk:1,fx:i>=0?f:'',keep:1})}
   return B({})}
  if(no===4){const M0=MODEL.cold,M1=MODEL.warm;
   if(id==='plan')return E4({ml:0,st:0,tg:null,cyl:2,bowl:1});
   if(id==='water')return E4({ml:on?50:0,st:on,tg:on?[WT[1],WT[0]]:null,cyl:on&&!f?0:1,pour:f?1:0,fx:f});
   if(id==='add')return E4({b:[0,1].map(()=>({a0:0,a1:on?M0[0]:0,act:f?'add':'',tm:2})),wk:1,fx:f});
   if(id==='stir'){const q=seq('st',['r1','r2']),n=Math.min(2,q.n),x3=f==='r3';
    return E4({b:[M0,M1].map((m,i)=>({a0:m[q.i>=0?q.i:n],a1:m[n],act:q.i>=0||x3&&i===0?'stir':''})),head:n&&q.i<0&&!x3?(r.seen.r3?'더 오래 저은 뒤':n>=2?'두 번 저은 뒤':'한 번 저은 뒤'):'',wk:1,fx:q.fx||(x3?f:''),keep:1})}
   if(id==='more'){const go=f==='cool',dn=go||!!UI.mq.both||r.more.a!=null?1:0;return{k:'cool',on:dn,t:go?'식히는 중':dn?'약 20 ℃':'약 50 ℃',fx:go?f:'',keep:1}}
   return E4({bowl:1})}
  if(no===5){const Y=MODEL.ys;
   if(id==='water')return E5({ml:on?150:0,cyl:on&&!f?0:1,pour:f?1:0,fx:f});
   if(id==='add'){const q=seq('ad',['y1','y2']);return E5({b:Y.map((y,i)=>({c0:q.i===i?0:q.n>i?y:0,c1:q.n>i?y:0,act:q.i===i?'both':'',tm:i?4:2,pk:i?5:1.6})),tg:Y.map((y,i)=>q.n>i&&q.i!==i?spt('황설탕',y):''),wk:1,fx:q.fx,keep:1})}
   const C=Y.map(y=>({c0:y,c1:y}));
   if(id==='paper'){const q=seq('pp',['wp']);return E5({b:C,tg:Y.map(y=>spt('황설탕',y)),pap:q.n?1:0,act:q.fx?'pap':'',fx:q.fx,keep:1})}
   if(id==='tilt'){const q=seq('tl',['tt']);return{k:'tilt',ok:q.n?1:0,head:q.n&&q.i<0?'기울였다가 세운 뒤':'',fx:q.fx,keep:1}}
   return E5({bowl:1})}
  const W=MODEL.ws,TG=W.map(w=>spt('백설탕',w));
  if(id==='water')return E6({ml:on?150:0,cyl:on&&!f?0:1,pour:f?1:0,fx:f});
  if(id==='add'){const q=seq('wa',['b1','b2']);return E6({b:W.map((w,i)=>({act:q.i===i?'both':'',tm:i?4:3,pk:i?6:3})),tg:W.map((w,i)=>q.n>i&&q.i!==i?TG[i]:''),wk:1,fx:q.fx,keep:1})}
  if(id==='drop'){const q=seq('tm',['t1','t2']);return E6({b:W.map((w,i)=>q.n>i?{t0:tomLevel(w),t1:tomLevel(w),act:q.i===i?'tom':''}:{}),tg:TG,toms:2-q.n,wk:1,fx:q.fx,keep:1})}
  if(id==='more'){const go=f==='m6',dn=go||!!UI.mq.both||r.more.a!=null,a=W[0]+(dn?MODEL.more6:0);
   return E6({b:[{t0:tomLevel(go?W[0]:a),t1:tomLevel(a),act:go?'both':'',tm:2,pk:2},{t0:tomLevel(W[1]),t1:tomLevel(W[1])}],tg:[spt('백설탕',a),TG[1]],wk:1,fx:go?f:'',keep:1})}
  return E6({tg:TG,toms:2})}

 /* 결론: 넓은 화면은 오른쪽에 기록 표가 있어 물체를 왼쪽에. [가운데 x, y, 반 높이, 반 너비] */
 const CF=[null,[0,1.1,1.45,3.7],[0,1.25,1.6,2.3],[0,.95,1.4,3.8],[0,.95,1.4,2.9],[0,1.35,1.75,3.3],[0,1.15,1.6,2.9]];
 function conclS(no,nr){const c=CF[no],w=Math.max(c[2]*4.4,c[3]*2.9),S=[0,sheet(1,'뒤'),Object.assign(sheet(2,'후'),{solo:2}),sheet(3,''),sheet(4,''),sheet(5,''),sheet(6,'')][no];
  return Object.assign({},S,{fx:'',ar:null,nt:0,f:nr?{x:c[0],y:c[1],z:0,w:c[3],h:c[2],pit:.22}:{x:c[0]+w*.51,y:c[1],z:0,w,h:c[2],pit:.22}})}
 const home=no=>[null,{k:'jars',lab:1,lv:1,ph:[0,0,0],f:{x:0,y:1.05,z:0,w:3.8,h:1.32,pit:.18}},{k:'sc',cu:1,val:null,at:1,solo:2,f:{x:0,y:1.45,z:0,w:3,h:1.75,pit:.24}},{k:'b3',lab:1,ml:50,b:[{},{},{}],f:{x:0,y:1,z:0,w:3.8,h:1.28,pit:.2}},E4({tg:null,f:{x:0,y:1.05,z:0,w:3.4,h:1.35,pit:.2}}),E5({bowl:1,f:{x:.6,y:1.2,z:0,w:4,h:1.55,pit:.2}}),E6({toms:2,f:{x:.6,y:1.2,z:0,w:4,h:1.55,pit:.2}})][no];
 const j1=(o,f)=>Object.assign({k:'jars',lab:1,lv:1,ph:[0,0,0],f},o),b3=(o,f)=>Object.assign({k:'b3',lab:1,ml:50,b:[{},{},{}],f},o);
 const INTRO={
  '1label':()=>j1({lab:1,lv:0,pen:1},{x:3.2,y:.95,z:.2,w:2,h:1.5,pit:.26}),'1water':()=>j1({act:'pour',fx:'water',p:.5,one:1,jug:1},{x:.45,y:1.85,z:0,w:2.1,h:2.0,pit:.16}),'1spoon':()=>j1({act:'spoon',wi:1,fx:'s2',p:.24,ph:[0,1,0],one:1},{x:.25,y:1.6,z:0,w:1.7,h:1.85,pit:.2}),'1shake':()=>j1({lid:1,wat:1,sec:300,one:2},{x:3.0,y:1.6,z:0,w:1.9,h:2,pit:.16}),
  '2fill':()=>({k:'cube',st:0,lid:1,lv:1,nd:1,one:1,f:{x:-1.1,y:1.1,z:0,w:1.4,h:1.5,pit:.18}}),'2weigh':()=>({k:'sc',cu:1,val:null,at:1,solo:2,f:{x:0,y:1.3,z:0,w:2.2,h:1.75,pit:.26}}),'2drop':()=>({k:'cube',st:1,lid:1,lv:1,act:'d1',fx:'d1',p:.36,one:1,f:{x:-1.0,y:1.85,z:0,w:1.7,h:2.1,pit:.14}}),'2weigh2':()=>({k:'sc',cu:0,val:null,at:1,solo:2,f:{x:0,y:1.3,z:0,w:2.2,h:1.75,pit:.26}}),
  '3label':()=>b3({ml:0,pen:1},{x:3.3,y:.95,z:.2,w:2.1,h:1.5,pit:.26}),'3cyl':()=>b3({pour:1,fx:'water',cyl:1,p:.88,one:2},{x:2.6,y:1.95,z:0,w:2,h:2.2,pit:.16}),'3add':()=>b3({one:1,b:[{},{a0:0,a1:0,act:'both',tm:1},{}],fx:'x',p:.13},{x:.3,y:1.6,z:0,w:1.7,h:1.85,pit:.2}),'3stop':()=>b3({one:1,lab:0,b:[{},{a0:1,a1:1},{}]},{x:0,y:.75,z:0,w:1.2,h:1.1,pit:.28}),
  '4water':()=>E4({tg:null,f:{x:0,y:1.1,z:0,w:3.3,h:1.9,pit:.2}}),'4add':()=>E4({tg:null,b:[{a0:0,a1:3,act:'add',tm:1},{a0:0,a1:3,act:'add',tm:1}],fx:'x',p:.2,f:{x:.3,y:1.5,z:0,w:3.3,h:2.1,pit:.2}}),'4stir':()=>E4({tg:null,b:[{a0:0,a1:0,act:'stir'},{a0:0,a1:0,act:'stir'}],fx:'x',p:.3,f:{x:.1,y:1.45,z:0,w:3.3,h:2.1,pit:.2}}),
  '5water':()=>E5({f:{x:0,y:1.3,z:0,w:3.6,h:2,pit:.2}}),'5add':()=>E5({b:[{act:'add',a0:0,a1:0,tm:1},{}],fx:'x',p:.13,f:{x:0,y:1.8,z:0,w:3.6,h:2.2,pit:.2}}),'5paper':()=>E5({pap:1,f:{x:0,y:1.5,z:0,w:3.6,h:2.1,pit:.16}}),'5tilt':()=>({k:'tilt',ok:1,plain:1,fx:'tt',p:.45,f:{x:-.4,y:1.4,z:0,w:3.8,h:2.1,pit:.14}}),
  '6water':()=>E6({f:{x:0,y:1.3,z:0,w:3.6,h:2,pit:.2}}),'6add':()=>E6({b:[{act:'add',a0:0,a1:0,tm:1},{}],fx:'x',p:.13,f:{x:0,y:1.8,z:0,w:3.6,h:2.2,pit:.2}}),'6drop':()=>E6({b:[{t0:.5,t1:.5,act:'tom'},{}],fx:'x',p:.12,f:{x:0,y:1.95,z:0,w:3.6,h:2.3,pit:.16}}),'6eye':()=>E6({eye:1,f:{x:0,y:1.35,z:0,w:3.6,h:1.9,pit:.04}})};
 function sheet(no,cap){const g3=.62;
  if(no===1){const b=/뒤/.test(cap)?3:2;return{k:'jars',lab:1,lv:1,ph:[b,b,b],lid:1,ar:2.7,f:{x:0,y:1.12,z:0,w:3.6,h:1.32,pit:.18}}}
  if(no===2)return{k:'sc',cu:/전/.test(cap)?1:0,val:'91.6',at:1,solo:1,ar:2.1,f:{x:1.25,y:1.45,z:0,w:3.6,h:1.72,pit:.26}};
  if(no===3){const c=R()&&R().st&&R().st.n||[0,0,0];return{k:'b3',lab:1,ml:50,b:c.map((x,j)=>({a0:left3(j,x),a1:left3(j,x)})),tg:c.map(x=>x+'숟가락'),ar:2.6,f:{x:0,y:.9,z:0,w:3.6,h:1.38,pit:.24}}}
  if(no===4)return E4({b:[MODEL.cold[2],MODEL.warm[2]].map(a=>({a0:a,a1:a})),ar:2.2,f:{x:0,y:.9,z:0,w:3,h:1.4,pit:.24}});
  if(no===5)return E5({pap:1,b:MODEL.ys.map(y=>({c0:y,c1:y})),tg:MODEL.ys.map(y=>spt('황설탕',y)),ar:2.1,f:{x:0,y:1.3,z:0,w:3.3,h:1.72,pit:.18}});
  return E6({b:six(0,1),tg:MODEL.ws.map(w=>spt('백설탕',w)),ar:2.1,f:{x:0,y:1.1,z:0,w:3.2,h:1.6,pit:.16}})}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,at,cl,sm,rnd,steel,dark,glass,glassIn,edge,rim,paperM,wood,mixc,arrow,FF}=K;
  K.R.localClippingEnabled=true;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,UP=new T.Vector3(0,1,0),YA='#FFC93C';
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  const ink=(x,c,z,t,X,Y,al)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign=al||'center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const clear=(p,ge)=>{M(p,ge,glassIn,0,0,0,1).renderOrder=2;M(p,ge,edge,0,0,0,1).renderOrder=5;const m=M(p,ge,glass,0,0,0,1);m.renderOrder=6;return m};
  const vis=(o,b)=>{o.visible=!!b};
  /* 두 점을 잇는 방향으로 놓기(물체는 아래 끝이 원점, 위로 뻗음) */
  const v1=new T.Vector3(),aim=(o,a,b)=>{o.position.set(...a);v1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();o.quaternion.setFromUnitVectors(UP,v1)};
  /* 병·비커에 붙인 둥근 붙임딱지와 눈금 띠: a0 = 앞쪽에서 오른쪽으로 잰 각 */
  const patch=(p,r,y,h,a,w,t,o)=>{const m=M(p,new T.CylinderGeometry(r,r,h,24,1,true,a-w/2,w),new T.MeshStandardMaterial(Object.assign({map:t,transparent:true,roughness:.7},o||{})),0,y,0,1);m.renderOrder=8;return m};
  const stk=t=>tex(canvas(512,160,(x,w,h)=>{x.fillStyle='#FFF1B8';x.fillRect(0,0,w,h);x.strokeStyle='#C9A93F';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);if(!t)return;let z=104;do{x.font='800 '+z+'px '+FF;z-=2}while(x.measureText(t).width>w-130);ink(x,'#1D1808',z,t,w/2,h/2+4)}));
  function sticker(p,r,y,t,a,w){const m=patch(p,r+.012,y,.36,a||0,(w||1.06)/r,stk(t));return{m,set(u){m.visible=u>.02;m.position.z=(1-u)*1.3;m.position.y=y+(1-u)*.5}}}
  /* 눈금: 부피 mL → 실제 높이에 맞춤 */
  function marks(p,r,yOf,vals,H,a,small){const y0=yOf(0),y1=yOf(vals[vals.length-1])+.16,h=y1-y0,W=216,Hh=Math.round(216*h/(.52*r/.82));
   const t=tex(canvas(W,Hh,(x)=>{x.lineJoin='round';vals.forEach((v,i)=>{const Y=Hh-(yOf(v)-y0)/h*Hh;x.fillStyle='rgba(24,44,60,.55)';x.fillRect(4,Y-6,66,12);x.fillStyle='#FFFFFF';x.fillRect(7,Y-3.5,60,7);x.font='800 62px '+FF;x.textAlign='left';x.textBaseline='middle';x.strokeStyle='rgba(24,44,60,.6)';x.lineWidth=9;x.strokeText(v,80,Y+2);x.fillStyle='#FFFFFF';x.fillText(v,80,Y+2)});if(small)small(x,Hh,y0,h)}));
   return patch(p,r+.008,y0+h/2,h,a,.52*r/.82/r,t,{roughness:.4,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.25,depthWrite:false})}

  /* 황설탕 용액 색: 화면 빛을 거치면 옅어지므로 그림 식(ycol)과 같은 비율로 조금 진하게 */
  const yc=n=>mixc('#EBCB95','#5A2B07',Math.min(1,n/14));
  /* ── 물과 용액 ── set(윗면 높이, 색, 비침) */
  const WA='#7FC6EC',WO=.46;
  const waterM=()=>phy(WA,{transparent:true,opacity:WO,roughness:.06,clearcoat:.7,depthWrite:false,envMapIntensity:.8});
  function liquid(p,r,rb,W0){const g=G(),m=waterM(),q=G();p.add(g);g.add(q);const b=M(q,lat([[0,0],[r-.07,0],[r-.012,.03],[r,.07],[r,1],[0,1]],56),m,0,0,0,1);b.renderOrder=3;const rg=M(g,tor(r-.004,.012),std('#5FA6CC',{transparent:true,opacity:.75,roughness:.3}),0,0,0,1);rg.rotation.x=HP;rg.renderOrder=4;q.position.y=rb;let kc='';
   return{g,m,set(y,c,o){g.visible=y>rb+.02;q.scale.y=Math.max(.01,y-rb);rg.position.y=y;c=c||WA;const k=c+o;if(k===kc)return;kc=k;m.color.set(c);m.opacity=(o==null?WO:o)*(W0||1);m.roughness=o>.8?.25:.06;m.envMapIntensity=o>.55?.45:.8;rg.material.color.set(c===WA?'#5FA6CC':mixc(c,'#6B4A18',.28))}}}

  /* ── 가루 ── */
  const KD={sugar:{c:'#FFFFFF',g:'b',z:.03},salt:{c:'#F1F3F5',g:'b',z:.024},alum:{c:'#EAF4FB',g:'o',z:.046},vit:{c:'#F2C02C',g:'s',z:.02},calc:{c:'#F7F6EF',g:'s',z:.018},ysugar:{c:'#B9762E',g:'b',z:.03}};
  const GG={b:box(1,1,1),o:new T.OctahedronGeometry(.75,0),s:new T.IcosahedronGeometry(.6,0)};
  const KM={};const kmat=k=>KM[k]||(KM[k]=[std(KD[k].c,{roughness:.95,bumpMap:grit(),bumpScale:.8}),KD[k].g==='s'?std(KD[k].c,{roughness:.95}):phy(KD[k].c,{roughness:.25,clearcoat:.6,envMapIntensity:1.2})]);
  let gt=null;function grit(){return gt||(gt=tex(canvas(256,256,(x,w)=>{x.fillStyle='#808080';x.fillRect(0,0,w,w);for(let i=0;i<9000;i++){const v=Math.floor(60+rnd(i,3)*160);x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(rnd(i,1)*w,rnd(i,2)*w,2,2)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,colorSpace:T.NoColorSpace}))}
  const heapG=(()=>{const P=[];for(let i=0;i<=16;i++){const u=1-i/16;P.push([Math.max(1e-4,u),Math.pow(1-u*u,1.25)*.93+(i>13?.0:0)])}const g=lat(P,40),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),n=1+.07*Math.sin(a*3+1)+.05*Math.sin(a*7+y*5),k=1+.08*Math.sin(x*7+z*5);p.setXYZ(i,x*n,y*k,z*n)}g.computeVertexNormals();return g})();
  const o3=new T.Object3D();
  function heap(p,kind,N){const g=G(),Q=KD[kind],ma=kmat(kind);p.add(g);const h=M(g,heapG,ma[0]);N=N||90;const c=new T.InstancedMesh(GG[Q.g],ma[1],N);c.castShadow=c.receiveShadow=true;c.frustumCulled=false;g.add(c);let k0='';
   return{g,set(w,hh){g.visible=w>.01&&hh>.004;if(!g.visible)return;const k=w.toFixed(3)+hh.toFixed(3);if(k===k0)return;k0=k;h.scale.set(w,hh,w);for(let i=0;i<N;i++){const u=Math.sqrt(rnd(i,1))*1.16,a=rnd(i,2)*6.283,y=u<1?Math.pow(1-u*u,1.25)*.93*hh:0,s=Q.z*(.7+rnd(i,4)*.7);o3.position.set(Math.cos(a)*u*w,y+s*.3,Math.sin(a)*u*w);o3.rotation.set(rnd(i,5)*3,rnd(i,6)*3,rnd(i,7)*3);o3.scale.setScalar(s);o3.updateMatrix();c.setMatrixAt(i,o3.matrix)}c.instanceMatrix.needsUpdate=true}}}
  /* 떨어지고 젓는 동안 도는 알갱이 */
  function grains(p,kind,N){const c=new T.InstancedMesh(GG[KD[kind].g],kmat(kind)[1],N);c.frustumCulled=false;c.castShadow=true;p.add(c);return{c,set(fn){c.visible=!!fn;if(!fn)return;for(let i=0;i<N;i++){const q=fn(i),s=q?KD[kind].z*1.35*(.7+rnd(i,4)*.7)*q[3]:0;o3.position.set(q?q[0]:0,q?q[1]:-9,q?q[2]:0);o3.rotation.set(rnd(i,5)*6,rnd(i,6)*6,0);o3.scale.setScalar(s);o3.updateMatrix();c.setMatrixAt(i,o3.matrix)}c.instanceMatrix.needsUpdate=true}}}

  /* ── 도구 ── */
  /* 약숟가락: 담는 곳 가운데가 원점, 손잡이는 오른쪽 위로 */
  const spB=(()=>{const P=[];for(let i=0;i<=12;i++){const a=i/12*HP;P.push([Math.sin(a)*.27+1e-4,-Math.cos(a)*.13])}for(let i=12;i>=0;i--){const a=i/12*HP;P.push([Math.sin(a)*.25+1e-4,-Math.cos(a)*.11+.006])}const g=lat(P,40);g.scale(1.3,1,1);return g})(),spS=std('#BCC6CE',{metalness:.3,roughness:.32,emissive:'#DCE6EE',emissiveIntensity:.14,envMapIntensity:.7,side:T.DoubleSide});
  function spoon(kind){const g=G(),q=G();g.add(q);M(q,spB,spS);const s=new T.Shape();s.moveTo(0,-.05);s.lineTo(.5,-.045);s.lineTo(1.7,-.085);s.quadraticCurveTo(1.8,0,1.7,.085);s.lineTo(.5,.045);s.lineTo(0,.05);const h=M(q,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),spS,.31,.0,0);h.rotation.set(-HP,-.14,0);let hp=null;if(kind){const w=G();w.position.y=-.03;w.scale.set(1.25,1,1);q.add(w);hp=heap(w,kind,40)}g.fill=v=>{if(hp)hp.set(.21*Math.min(1,v*1.4),.13*v)};g.fill(1);g.roll=a=>{q.rotation.x=a};return g}
  const rodM=phy('#E3F3FB',{transparent:true,opacity:.62,roughness:.04,clearcoat:1,envMapIntensity:1.6,depthWrite:false});
  function rod(L){const g=G();const a=M(g,new T.CapsuleGeometry(.05,L-.1,8,16),rodM,0,L/2,0);a.renderOrder=7;M(g,new T.CapsuleGeometry(.051,L-.1,8,16),edge,0,L/2,0,1).renderOrder=8;return g}
  /* 핀셋: 두 끝이 원점, 위로 뻗음. open(0~1) */
  function tweez(){const g=G(),A=[-1,1].map(d=>{const h=G();h.position.y=2.1;const s=new T.Shape();s.moveTo(-.02,-2.1);s.lineTo(.02,-2.1);s.lineTo(.075,-1.3);s.lineTo(.075,-.1);s.lineTo(-.075,-.1);s.lineTo(-.075,-1.3);s.closePath();const m=M(h,new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.006,bevelThickness:.005,bevelSegments:1}),steel);m.rotation.y=HP;m.position.x=d*.03;for(let i=0;i<7;i++)M(h,box(.03,.018,.13),dark,d*.055,-.75-i*.08,0,1);g.add(h);return h});M(g,box(.12,.24,.15),steel,0,2.08,0);g.open=v=>{A[0].rotation.z=-v;A[1].rotation.z=v};g.open(.1);return g}
  function pen(){const g=G();const b=phy('#20262C',{roughness:.35,clearcoat:.6}),w=phy('#F0F3F5',{roughness:.4});M(g,cyl(.12,.12,1.15,28),w,0,.0,0);M(g,cyl(.13,.13,.62,28),b,0,.86,0);M(g,cyl(.12,.1,.1,28),b,0,-.62,0);M(g,box(.05,.5,.05),b,.14,.9,0);M(g,cyl(.122,.122,.34,28),b,0,-.1,0);g.rotation.z=HP;g.position.y=.13;const q=G();q.add(g);return q}
  const smokeT=tex(canvas(128,128,x=>{const q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(.5,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}));
  function steam(p,y){const S=[];for(let i=0;i<7;i++){const m=new T.Sprite(new T.SpriteMaterial({map:smokeT,transparent:true,opacity:.3,depthWrite:false}));m.renderOrder=12;p.add(m);S.push(m)}return(t,k)=>S.forEach((m,i)=>{m.visible=k>.02;const u=((t||0)/3400+i*.29)%1;m.position.set((i%3-1)*.3+Math.sin(u*5+i)*.1,y+u*1.5,(i%2-.5)*.4);const z=.4+u*.7;m.scale.set(z,z*1.3,1);m.material.opacity=Math.sin(u*Math.PI)*.42*k})}
  /* 떨어지는 물줄기 */
  const strG=cyl(.05,.035,1,16);
  function stream(p){const m=M(p,strG,phy('#A9DAF2',{transparent:true,opacity:.75,roughness:.05,clearcoat:1}),0,0,0,1);m.renderOrder=9;return(x,y0,y1,z,on)=>{m.visible=on&&y0>y1;m.scale.y=Math.max(.01,y0-y1);m.position.set(x,(y0+y1)/2,z||0)}}

  /* ── 비커 ── 반지름 r, 높이 h, 따르는 입은 왼쪽 */
  function bkG(r,h){const P=[[0,.03],[.9,.03],[.965,.05],[1,.13],[1,.6],[1,1.1],[1,1.6],[1,1.9],[1,2.05],[1.005,2.17],[1.03,2.27],[1.06,2.33],[1.05,2.36]].map(q=>[q[0]*r,q[1]*h/2.36]),g=lat(P,72),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,-x),d=Math.exp(-a*a/.07)*sm(y/h,.84,1);p.setXYZ(i,x-d*r*.17,y-d*h*.012,z*(1-d*.25))}g.computeVertexNormals();return g}
  const lipT=(r,h)=>{const L=[];for(let i=0;i<72;i++){const a=i/72*6.283,b=Math.atan2(Math.sin(a),-Math.cos(a)),d=Math.exp(-b*b/.07);L.push(new T.Vector3(Math.cos(a)*r*1.055-d*r*.17,h-.01-d*h*.012,Math.sin(a)*r*1.055*(1-d*.25)))}return new T.TubeGeometry(new T.CatmullRomCurve3(L,true),110,.022,8,true)};
  const BK={s:{r:.82,h:2,px:62,ph:150,k:1.2,v:[25,50,75,100]},b:{r:.98,h:2.5,px:78,ph:206,k:.8,v:[50,100,150,200,250]}};
  for(const q in BK){const o=BK[q];o.g=bkG(o.r,o.h);o.lip=lipT(o.r,o.h);o.y=ml=>.06+ml*o.k/o.ph*(o.h-.06)}
  function bkr(z,ns,a){const o=BK[z],g=G();clear(g,o.g);M(g,o.lip,rim,0,0,0,1).renderOrder=7;const b=M(g,tor(o.r*.93,.016),rim,0,.05,0,1);b.rotation.x=HP;marks(g,o.r,o.y,o.v,o.h,a==null?.86:a);if(!ns){g.sh=contact(g,.06,.03,o.r*3,o.r*2.8,.6)}return g}
  /* 바닥에 남은 양 a → 더미의 반지름·높이(그림 식 그대로) */
  const pw=(o,a)=>a<=0?0:Math.min(.86,(20+a*9)/62)*o.r,ph=(o,a)=>a<=0?0:(4+a*3)*1.6/150*2*Math.min(1,a);

  /* ── 눈금실린더(100 mL) ── 원점 = 따르는 입. set(물 높이 mL) */
  const CR=.25,CHt=3.1,cy=ml=>.2+ml*.026;
  function cylr(ns){const P=G(),g=G();P.add(g);g.position.set(CR+.05,-CHt,0);clear(g,lat([[0,.14],[CR-.02,.14],[CR,.18],[CR,CHt-.1],[CR+.03,CHt-.02],[CR+.04,CHt]],44));M(g,lat([[0,0],[.52,0],[.54,.03],[.52,.08],[.3,.13],[CR,.2],[0,.2]],44),phy('#DDEBF3',{transparent:true,opacity:.55,roughness:.08,clearcoat:1}),0,0,0,1).renderOrder=2;const t=M(g,tor(CR+.035,.02),rim,0,CHt,0,1);t.rotation.x=HP;const s=M(g,new T.SphereGeometry(.12,16,10,0,6.283,HP,HP),rim,-CR-.02,CHt+.01,0,1);s.scale.set(1,.6,.7);
   const vals=[];for(let i=1;i<=10;i++)vals.push(i*10);const y0=cy(0),h=cy(100)+.12-y0,tH=1400,mt=tex(canvas(256,tH,x=>{for(let v=2;v<=100;v+=2){const Y=tH-(cy(v)-y0)/h*tH,b=v%10===0;x.fillStyle='rgba(24,44,60,.55)';x.fillRect(0,Y-6,b?116:62,12);x.fillStyle='#FFFFFF';x.fillRect(3,Y-3,b?110:56,6);if(b){x.font='800 84px '+FF;x.textAlign='left';x.textBaseline='middle';x.strokeStyle='rgba(24,44,60,.65)';x.lineWidth=12;x.strokeText(v,124,Y+2);x.fillStyle='#FFFFFF';x.fillText(v,124,Y+2)}}}));patch(g,CR+.008,y0+h/2,h,.35,1.9,mt,{roughness:.4,emissive:'#FFFFFF',emissiveMap:mt,emissiveIntensity:.3,depthWrite:false});
   const pl=new T.Plane(new T.Vector3(0,-1,0),9),wm=phy('#6FB9E2',{transparent:true,opacity:.62,roughness:.08,depthWrite:false,side:T.DoubleSide,clippingPlanes:[pl]}),wa=M(g,cyl(CR-.02,CR-.02,CHt-.2,36),wm,0,.18+(CHt-.2)/2,0,1);wa.renderOrder=3;const tp=M(g,new T.CircleGeometry(CR-.02,36),phy('#9AD2F0',{transparent:true,opacity:.7,roughness:.1,depthWrite:false}),0,1,0,1);tp.rotation.x=-HP;tp.renderOrder=4;const v=new T.Vector3();let sh=null;if(!ns){sh=contact(g,.05,.03,1.7,1.6,.55)}
   return{P,g,sh,set(ml){const y=cy(ml);wa.visible=ml>0;tp.visible=ml>0&&Math.abs(P.rotation.z)<.05;tp.position.y=y;P.updateMatrixWorld(true);v.set(0,y,0).applyMatrix4(g.matrixWorld);const lip=new T.Vector3().setFromMatrixPosition(P.matrixWorld);pl.constant=Math.min(v.y,P.rotation.z>.05?lip.y+.0:99)}}}
  /* 물 주전자(손잡이 있는 유리 그릇): 원점 = 따르는 입 */
  function jug(ns){const P=G(),g=G(),r=.6,h=1.55;P.add(g);g.position.set(r+.16,-h,0);const P0=[[0,.05],[.5,.05],[.58,.08],[.6,.16],[.6,.8],[.55,1.15],[.52,1.35],[.56,h]],ge=lat(P0,64),p=ge.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,-x),d=Math.exp(-a*a/.1)*sm(y/h,.72,1);p.setXYZ(i,x-d*.2,y+d*.03,z*(1-d*.3))}ge.computeVertexNormals();clear(g,ge);const b=M(g,tor(.54,.02),rim,0,.05,0,1);b.rotation.x=HP;M(g,tube([[.52,1.36,0],[.86,1.38,0],[1.02,1.05,0],[.92,.62,0],[.6,.42,0]],.055,40),rim,0,0,0).renderOrder=7;
   const pl=new T.Plane(new T.Vector3(0,-1,0),9),wm=phy('#7CC2E8',{transparent:true,opacity:.55,roughness:.08,depthWrite:false,side:T.DoubleSide,clippingPlanes:[pl]});M(g,lat([[0,.08],[.52,.08],[.57,.16],[.57,.8],[.53,1.12],[.5,1.35],[0,1.35]],48),wm,0,0,0,1).renderOrder=3;const tp=M(g,new T.CircleGeometry(.565,44),phy('#A5D8F3',{transparent:true,opacity:.6,roughness:.1,depthWrite:false}),0,.85,0,1);tp.rotation.x=-HP;tp.renderOrder=4;const v=new T.Vector3(),lp=new T.Vector3(),sh=ns?null:contact(g,.1,.03,2,1.7,.55);
   return{P,g,sh,h,set(y){tp.visible=Math.abs(P.rotation.z)<.05;tp.position.y=y;P.updateMatrixWorld(true);v.set(0,y,0).applyMatrix4(g.matrixWorld);lp.setFromMatrixPosition(P.matrixWorld);pl.constant=Math.min(v.y,P.rotation.z>.05?lp.y:99)}}}
  /* 그릇에 담은 가루 */
  const bowlM=phy('#F4F6F8',{roughness:.4,clearcoat:.4,envMapIntensity:.45,emissive:'#DCE6EE',emissiveIntensity:.14,side:T.DoubleSide});
  const bowlG=lat([[0,.0],[.34,0],[.36,.05],[.62,.2],[.8,.42],[.83,.44],[.8,.46],[.6,.25],[.34,.09],[0,.08]],56);
  function bowl(kind){const g=G();M(g,bowlG,bowlM);const w=G();w.position.y=.24;g.add(w);heap(w,kind,130).set(.54,.42);contact(g,.05,.03,2.3,2.1,.6);return g}
  /* 방울토마토 */
  const tmM=phy('#D9331F',{roughness:.16,clearcoat:1,clearcoatRoughness:.06}),lfM=std('#3E8C3E',{roughness:.7,side:T.DoubleSide}),TR=.27;
  function tomato(ns){const g=G(),b=M(g,sph(TR,36),tmM);b.scale.set(1,1.04,1);for(let i=0;i<5;i++){const s=new T.Shape();s.moveTo(-.035,0);s.quadraticCurveTo(-.05,.1,0,.2);s.quadraticCurveTo(.05,.1,.035,0);s.closePath();const q=G(),m=M(q,new T.ShapeGeometry(s,6),lfM,0,.0,0);m.rotation.x=HP*.86;q.position.y=TR*1.05;q.rotation.y=i/5*6.283;g.add(q)}const st=M(g,cyl(.016,.022,.13,10),lfM,0,TR*1.04+.06,0);st.rotation.z=.25;if(!ns)g.sh=contact(g,.03,.02,.95,.9,.55);if(g.sh)g.sh.position.y=-TR+.008;return g}

  /* ── 비커 여러 개가 있는 장면(실험 3·4·5·6) ── */
  function bench(c){const o=BK[c.z],g=G(),X=c.x,n=X.length,sideX=X[n-1]+(c.z==='b'?2.4:2.2);
   const U=X.map((x,i)=>{const u=G(),kd=c.kind[i%c.kind.length];u.position.x=x;g.add(u);u.add(bkr(c.z,0,.86-x*.09));const L=liquid(u,o.r*.965,.06,c.tom?.74:1),hp=heap(u,kd,110),gr=grains(u,kd,64),st=c.lab?sticker(u,o.r,o.h*.8,c.lab[i],-.12-x*.05,.92):null,sp=spoon(kd),rd=rod(o.h+1.05),tg=tag(g,'·',x,o.r+.62,1.75,-.62);hp.g.position.y=.06;u.add(sp,rd);const tm=c.tom?tomato(1):null;if(tm)u.add(tm);const sv=c.steam&&i===1?steam(u,o.y(50)+.1):null;return{u,L,hp,gr,st,sp,rd,tg,tm,sv}});
   const cl0=cylr(),str=stream(g),bw=c.bowl?bowl(c.bowl):null;g.add(cl0.P);if(bw){bw.position.set(sideX+.15,0,.3);g.add(bw)}
   const tl=c.tom?[tomato(),tomato()]:[],tz=c.tom?tweez():null;tl.forEach((t,i)=>{t.position.set(sideX+i*.75-.1,TR,.3-i*.25);t.rotation.set(.15,0,i?-.35:.3);g.add(t)});if(tz)g.add(tz);
   let pp=null;if(c.pap){pp=G();const w=X[n-1]-X[0]+3.4,h=3.15;M(pp,box(w,h,.03),paperM({emissiveIntensity:.42}),0,h/2,0);[-1,1].forEach(d=>{M(pp,box(.34,.16,.62),dark,d*w*.36,.08,-.02);M(pp,box(.34,.3,.09),dark,d*w*.36,.2,.05)});pp.position.z=-1.5;contact(pp,0,.15,w*1.15,1.5,.5);g.add(pp)}
   let ps=null;if(c.pen){ps=G();const a=pen();a.rotation.y=.5;a.position.set(sideX+.1,0,.55);ps.add(a);const sh=M(ps,rbox(1.25,.02,1.1,.03),std('#FFFFFF'),sideX+.05,0,-.65);[0,1].forEach(k=>decal(ps,1.0,.36,(x,w,h)=>{x.fillStyle='#FFF1B8';x.fillRect(0,0,w,h);x.strokeStyle='#C9A93F';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)},sideX+.05,.026,-.88+k*.46,{rx:-HP}));contact(ps,sideX+.1,0,2.2,2.6,.35);g.add(ps)}
   let ey=null;if(c.tom){ey=[-1,1].map(d=>arrow(g,[d*4.1,1.2,0],[d*3.1,1.2,0],YA,.07));}
   const items=X.map((x,i)=>({x,y:.62,z:0,w:1.25,h:.78,pit:.2,n:c.nm[i],bx:[o.r*2,o.h,o.r*2,o.h/2]}));
   return{g,items,noItems:s=>!!s.fx,live:s=>!!s.st,
    fit:s=>{const w=X[n-1]+1.6;return s.pour?{x:.6,y:c.z==='b'?2.05:1.85,z:0,w:w+.9,h:c.z==='b'?2.4:2.15,pit:.14}:s.wk?{x:c.tom?.5:.15,y:o.h*.7+.18,z:.2,w:w+.3,h:o.h*.58+.72,pit:.2}:s.pap?{x:0,y:1.42,z:.2,w:w+.4,h:1.92,pit:.16}:{x:s.cyl||s.bowl||s.toms||s.pen?.7:0,y:s.cyl?1.5:o.h*.48,z:.2,w:w+(s.cyl||s.bowl||s.toms||s.pen?.7:0),h:s.cyl?1.85:o.h*.5+.5,pit:.22}},
    pose(s,p,t){const y1=o.y(s.ml||0);
     /* 눈금실린더로 따르기: 비커마다 차례로 */
     const REST=[sideX-.05,CHt,.1];let pi=-1,pu=0;if(s.pour){const q=Math.min(n-1e-4,p*n);pi=Math.floor(q);pu=q-pi}
     vis(cl0.P,s.cyl);if(s.cyl){if(s.pour){const tx=X[pi]+.32,ty=o.h+.38,prev=pi?[X[pi-1]+.32,ty+.1,0]:REST,a=sm(pu,0,.32),b=sm(pu,.32,.5)*(1-sm(pu,.9,1)),last=pi===n-1;hop(cl0.P,prev,[tx,ty,0],pu/.34,.25);cl0.P.rotation.z=b*1.62;if(last&&pu>.95)cl0.P.rotation.z=b*1.62;cl0.set(LP(50,3,sm(pu,.46,.92)));cl0.sh.visible=false;str(tx-.02,ty-.02,LP(.1,y1,sm(pu,.46,.94)),0,pu>.47&&pu<.92)}
      else{cl0.P.position.set(...REST);cl0.P.rotation.z=0;cl0.set(s.cyl===2?0:50);cl0.sh.visible=true;str(0,0,0,0,false)}}else str(0,0,0,0,false);
     U.forEach((q,i)=>{vis(q.u,s.one==null||s.one===i);const b=s.b[i]||{},ac=b.act||'',N=b.tm||1;let yl=y1;if(s.pour)yl=i<pi?y1:i===pi?LP(.06,y1,sm(pu,.46,.94)):.06;
      if(q.st)q.st.set(s.lab?(s.act==='label'?sm(p,.08+i*.24,.42+i*.26):1):0);
      /* 넣기(A)와 젓기(S)의 때 */
      const E=ac==='both'?.46:ac==='add'?.96:0,A=E?cl(p/E):0,S=ac==='stir'?p:ac==='both'?cl((p-.44)/.56):0,a0=b.a0||0,a1=b.a1||0,pk=b.pk||a0+1.6;
      let amt=a1;if(ac==='add')amt=LP(a0,Math.max(a1,a0),sm(A,.35,1));else if(ac==='both')amt=S>0?LP(pk,a1,sm(S,.05,.86)):LP(a0,pk,sm(A,.35,1));else if(ac==='stir')amt=LP(a0,a1,sm(S,.1,.86));
      q.hp.set(pw(o,amt),ph(o,amt));
      const hasC=b.c1!=null;if(hasC){const cn=ac==='both'?LP(b.c0||0,b.c1,sm(S,.05,.9)):b.c1,m=Math.min(1,cn/2);q.L.set(yl,cn>.05?mixc(WA,yc(cn),m):WA,LP(WO,Math.min(.94,.6+cn*.034),m))}else q.L.set(yl,WA,WO);
      /* 약숟가락 */
      const sp=q.sp;vis(sp,A>0&&A<1);if(sp.visible){const c0=sm(A,0,.2),c1=sm(A,.86,1),ph2=cl((A-.18)/.68)*N,k=ph2%1,ro=ph2>=N?1:sm(k,.12,.5)*(1-(N>1&&ph2<N-1?sm(k,.8,1):0));sp.position.set(.02+(1-c0)*1.5+c1*1.7,o.h+.42+(1-c0)*.5+c1*.6,.05);sp.roll(ro*2.1);sp.fill(1-sm(k,.2,.6)*(ph2<N?1:1))}
      /* 알갱이 */
      if(A>0&&A<1)q.gr.set(j=>{const u=(cl((A-.24)/.72)*N*1.02-j/64*.55)%1*1.5;if(A<.24||u<0||u>1)return null;const y=u<.4?LP(o.h+.3,yl,u*u/.16):LP(yl,.12,(u-.4)/.6),r=(u<.4?.12+u*.3:.24+(u-.4)*.6)*o.r*Math.sqrt(rnd(j,8)),an=rnd(j,9)*6.283;return[Math.cos(an)*r,y,Math.sin(an)*r+.05,1]});
      else if(S>0&&S<1)q.gr.set(j=>{const keep=a1>0&&j/64<.25+a1*.16,k=keep?1:1-sm(S,.1,.86);if(k<.05)return null;const an=rnd(j,9)*6.283+S*16*(.7+rnd(j,3)*.5),r=o.r*(.2+.66*rnd(j,8)),lift=Math.sin(cl(S*1.02)*Math.PI);return[Math.cos(an)*r,.1+rnd(j,2)*(yl-.25)*Math.sqrt(Math.max(0,lift)),Math.sin(an)*r,k]});else q.gr.set(null);
      /* 유리 막대 */
      vis(q.rd,S>0&&S<1);if(q.rd.visible){const an=S*Math.PI*2*3.5-.6,r=o.r*.56,dn=(1-sm(S,0,.1))+sm(S,.92,1);aim(q.rd,[Math.cos(an)*r,.09+dn*2,Math.sin(an)*r],[.3+Math.cos(an)*r*.35,o.h+1.1+dn*2,Math.sin(an)*r*.35])}
      if(q.sv)q.sv(t,s.st?(s.pour?sm(p,.7,1):1):0);
      /* 방울토마토: 0 바닥 … 1 위(그림 식 그대로) */
      if(q.tm){const T0=b.t0;vis(q.tm,T0!=null);if(T0!=null){const lo=.07+TR,hi=yl-TR*.3,to=k=>LP(lo,hi,k);let y=to(b.t1),x=0;if(ac==='tom'){const a=sm(p,0,.36),y0=yl+.42;if(p<.42)y=LP(o.h+1.0,y0,a);else{const d=cl((p-.42)/.56),e=to(b.t1),low=LP(e,lo+.25,.55);y=b.t1>.5?(d<.35?LP(y0,low,sm(d,0,.35)):e+(low-e)*Math.cos((d-.35)/.65*Math.PI*2.5)*Math.pow(1-(d-.35)/.65,1.6)):LP(y0,e,sm(d,0,.9))}q.tm.rotation.set(.1,0,.12)}else if(ac==='both'){y=LP(to(T0),to(b.t1),sm(S,.1,.95));q.tm.rotation.set(.1,S*3,.12)}else q.tm.rotation.set(.12,.4,b.t1<.05?.5:.12);q.tm.position.set(x,y,0)}}
      const tt=s.tg&&s.tg[i];vis(q.tg,tt&&!(s.pour&&p<.99));if(tt)setTag(q.tg,tt)});
     if(tz){const i=s.b.findIndex(b=>b.act==='tom'),oy=o.y(s.ml)+.42;vis(tz,i>=0||s.toms>0);if(i>=0){const a=sm(p,0,.36),e=sm(p,.52,.85),y=LP(o.h+1.0,oy,a)+e*2.2;tz.open(p>.42?.16:.135);aim(tz,[X[i],y-.02,0],[X[i]+.35+e*.5,y+2,.0]);vis(tz,p<.86)}else{tz.open(.1);tz.position.set(sideX+.1,.09,1.35);tz.rotation.set(0,.25,-HP)}}
     tl.forEach((t0,i)=>vis(t0,(s.toms||0)>i));if(bw)vis(bw,s.bowl);if(ps)vis(ps,s.pen);if(ey)ey.forEach(a=>vis(a,s.eye));
     if(pp){vis(pp,s.pap);const u=s.act==='pap'?sm(p,.05,.85):1;pp.position.y=(1-u)*3.2;pp.rotation.x=-.04}}}}
  const MK={};MK.gear=()=>K.gearScene(['실험복','보안경','실험용 장갑']);
  MK.b3=()=>bench({z:'s',x:[-2.15,0,2.15],kind:['sugar','salt','alum'],lab:BN3,nm:BN3.map(t=>t+' 비커'),pen:1});
  MK.b4=()=>bench({z:'s',x:[-1.65,1.65],kind:['alum'],nm:['차가운 물','따뜻한 물'],steam:1,bowl:'alum'});
  MK.b5=()=>bench({z:'b',x:[-1.75,1.75],kind:['ysugar'],lab:['비커 1','비커 2'],nm:['비커 1','비커 2'],pap:1,bowl:'ysugar'});
  MK.b6=()=>bench({z:'b',x:[-1.75,1.75],kind:['sugar'],lab:BN6,nm:BN6,tom:1});

  /* ── 비커를 기울였다 세우기 ── */
  MK.tilt=()=>{const g=G(),o=BK.b,X=[-1.75,1.75],A=.42,yl=o.y(150);
   const pp=M(g,box(8.6,3.3,.03),paperM({emissiveIntensity:.42}),0,1.65,-1.75);pp.rotation.x=-.04;
   const film=(p,thick)=>{const W=512,H=512,t=tex(canvas(W,H,x=>{const c=yc(thick?10:2);const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(0,0,0,0)');x.fillStyle=c;if(thick){const g2=x.createLinearGradient(0,0,0,H);g2.addColorStop(0,c+'59');g2.addColorStop(.45,c+'99');g2.addColorStop(1,c+'E6');x.fillStyle=g2;x.beginPath();x.moveTo(10,H);x.bezierCurveTo(30,H*.42,110,H*.1,250,H*.08);x.bezierCurveTo(390,H*.06,480,H*.4,502,H);x.closePath();x.fill();x.strokeStyle=c;x.lineWidth=9;x.globalAlpha=.85;x.stroke();x.fillStyle=c;[[110,.34,10],[178,.2,15],[256,.14,17],[332,.18,14],[408,.36,10]].forEach(q=>{const w=q[2],y0=H*q[1],y1=H*(q[1]*.4+.62);x.beginPath();x.moveTo(q[0]-w*.35,y0);x.lineTo(q[0]+w*.35,y0);x.quadraticCurveTo(q[0]+w*.6,(y0+y1)/2,q[0]+w,y1);x.arc(q[0],y1,w,0,Math.PI);x.quadraticCurveTo(q[0]-w*.6,(y0+y1)/2,q[0]-w*.35,y0);x.fill()})}
     else{x.globalAlpha=.75;[[170,.62,9],[330,.7,8]].forEach(q=>{x.beginPath();x.ellipse(q[0],H*q[1]+60,q[2]*.5,H*.14,0,0,7);x.fill()})}}));t.wrapT=T.ClampToEdgeWrapping;
    const m=patch(p,o.r*.985,yl+.36,.72,-.95,1.5,t,{side:T.DoubleSide,roughness:.15,depthWrite:false});m.renderOrder=5;return m};
   const U=X.map((x,i)=>{const P=G(),u=G();P.position.set(x-o.r*.93,0,0);u.position.x=o.r*.93;P.add(u);g.add(P);const b=bkr('b',1,.86-x*.09);u.add(b);sticker(u,o.r,o.h*.8,'비커 '+(i+1),-.12-x*.05,.92);const sh=contact(g,x+.05,.03,o.r*3,o.r*2.8,.6),pl=new T.Plane(new T.Vector3(0,-1,0),9),c=yc(MODEL.ys[i]),m=phy(c,{transparent:true,opacity:i?.93:.72,roughness:.12,clearcoat:.6,depthWrite:false,side:T.DoubleSide,clippingPlanes:[pl]}),R0=o.r*.965,L=M(u,cyl(R0,R0,o.h*.93,64),m,0,.06+o.h*.465,0,1);L.renderOrder=3;const tp=M(g,new T.CircleGeometry(1,64),phy(mixc(c,'#FFFFFF',.14),{transparent:true,opacity:i?.95:.8,roughness:.1,clearcoat:.6,depthWrite:false,side:T.DoubleSide}),0,1,0,1);tp.rotation.x=-HP;tp.renderOrder=4;const ar=arrow(g,[x+.6,o.h+.55,0],[x-.45,o.h+.5,0],YA,.065);return{P,u,L,m,pl,tp,R0,x,sh,ar,fm:film(u,i===1),c}});
   return{g,items:X.map((x,i)=>({x:x-.35,y:1.55,z:0,w:1.2,h:.78,pit:.1,n:'비커 '+(i+1),bx:[2,2.5,2,1.25]})),noItems:s=>!!s.fx,fit:()=>({x:-.25,y:1.42,z:0,w:3.7,h:1.72,pit:.12}),
    pose(s,p){const q=s.fx?p:0,a=A*sm(q,.06,.32)*(1-sm(q,.6,.84)),v=new T.Vector3();U.forEach((o2,i)=>{o2.P.rotation.z=a;g.updateMatrixWorld(true);v.set(0,yl,0).applyMatrix4(o2.u.matrixWorld);o2.pl.constant=v.y;o2.tp.position.copy(v);o2.tp.scale.set(o2.R0/Math.cos(a),o2.R0,1);const pc=s.plain;o2.m.color.set(pc?WA:o2.c);o2.m.opacity=pc?WO:i?.93:.72;o2.tp.material.color.set(pc?'#B8DFF4':mixc(o2.c,'#FFFFFF',.14));o2.tp.material.opacity=pc?.5:i?.95:.8;o2.sh.visible=a<.02;vis(o2.ar,s.fx&&q>.02&&q<.4);
     const k=pc?0:s.fx?sm(q,.62,.8):s.ok?1:0;vis(o2.fm,k>.02);o2.fm.material.opacity=k*(i?1:.8)})}}};

  /* ── 따뜻한 백반 용액 식히기 ── */
  MK.cool=()=>{const g=G(),o=BK.s,yl=o.y(80);g.add(bkr('s'));liquid(g,o.r*.965,.06).set(yl);const st=steam(g,yl+.1),wd=M(g,cyl(.055,.055,2.5,14),wood('#C99A5E'),0,o.h+.05,0);wd.rotation.z=HP;const cyy=.72,mm=std('#C24F98',{roughness:1}),D=[[0,.44],[.36,0],[0,-.44],[-.36,0]];cane(g,[0,o.h+.05,0],[0,cyy+.44,0],.012,std('#E8E8E8'));
   D.forEach((a,i)=>{const b=D[(i+1)%4];cane(g,[a[0],cyy+a[1],0],[b[0],cyy+b[1],0],.03,mm)});const fz=new T.InstancedMesh(new T.ConeGeometry(.007,.085,4),mm,420);for(let i=0;i<420;i++){const k=i%4,a=D[k],b=D[(k+1)%4],u=rnd(i,1),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),an=rnd(i,2)*6.283,nx=-dy/L*Math.cos(an),ny=dx/L*Math.cos(an),nz=Math.sin(an);v1.set(nx,ny,nz);o3.position.set(a[0]+dx*u+nx*.055,cyy+a[1]+dy*u+ny*.055,nz*.055);o3.quaternion.setFromUnitVectors(UP,v1);o3.scale.setScalar(1);o3.updateMatrix();fz.setMatrixAt(i,o3.matrix)}g.add(fz);
   const cm=phy('#F6FCFF',{roughness:.06,clearcoat:1,envMapIntensity:1.8,flatShading:true,transparent:true,opacity:.93}),og=new T.OctahedronGeometry(1,0),C=[];for(let i=0;i<46;i++){const m=M(g,og,cm);const bt=i>=26;if(bt){const a=rnd(i,1)*6.283,r=Math.sqrt(rnd(i,2))*.66;m.position.set(Math.cos(a)*r,.1,Math.sin(a)*r)}else{const k=i%4,a=D[k],b=D[(k+1)%4],u=rnd(i,3),an=rnd(i,4)*6.283;m.position.set(LP(a[0],b[0],u)+Math.cos(an)*.03,cyy+LP(a[1],b[1],u)+Math.sin(an)*.03,Math.sin(an)*.07)}m.rotation.set(rnd(i,5)*.8,rnd(i,6)*3,rnd(i,7)*.8);C.push([m,(bt?.035:.05)+rnd(i,8)*.05,.3+rnd(i,9)*.4])}
   const tg=tag(g,'약 50 ℃',1.75,.9,1.3,-.6);
   return{g,items:[{x:0,y:.72,z:0,w:.95,h:.72,pit:.14,n:'철끈과 비커 바닥',bx:[1.6,2,1.6,1]}],noItems:s=>!!s.fx,live:s=>!s.on,fit:s=>s.on&&!s.fx?{x:.35,y:1.02,z:0,w:2.3,h:1.25,pit:.16}:{x:.35,y:1.35,z:0,w:2.6,h:1.65,pit:.16},
    pose(s,p,t){const u=s.on?(s.fx?p:1):0;st(t,s.on?(s.fx?1-sm(p,0,.6):0):1);C.forEach(c=>{const k=sm(u,c[2],Math.min(1,c[2]+.32));c[0].visible=k>.02;c[0].scale.setScalar(Math.max(.001,c[1]*k))});setTag(tg,s.t||'약 50 ℃')}}};

  /* ── 유리병과 뚜껑 ── */
  const JR=.78,JT=2.06,yJ=lv=>.07+lv*(128/158)*JT;
  const jarG=lat([[0,.08],[.55,.07],[.68,.03],[.755,.06],[JR,.15],[JR,1.6],[.76,1.7],[.69,1.79],[.6,1.84],[.585,1.88],[.585,JT-.02],[.6,JT],[.57,JT]],72);
  const lidM=phy('#3F78B4',{roughness:.3,metalness:.35,clearcoat:.6}),lidG=lat([[0,.3],[.58,.3],[.645,.28],[.665,.23],[.665,.02],[.68,.0],[.62,.0],[.62,.22],[0,.24]],64),knG=box(.02,.17,.03);
  function lid(){const g=G();M(g,lidG,lidM);const k=new T.InstancedMesh(knG,lidM,44);for(let i=0;i<44;i++){const a=i/44*6.283;o3.position.set(Math.cos(a)*.668,.13,Math.sin(a)*.668);o3.rotation.set(0,-a,0);o3.scale.setScalar(1);o3.updateMatrix();k.setMatrixAt(i,o3.matrix)}g.add(k);const r=M(g,tor(.42,.014),lidM,0,.302,0,1);r.rotation.x=HP;return g}
  const LY=JT-.24;
  function gjar(ns){const g=G();clear(g,jarG);const t=M(g,tor(.585,.022),rim,0,JT-.01,0,1);t.rotation.x=HP;[1.9,1.97].forEach(y=>{const q=M(g,tor(.592,.012),rim,0,y,0,1);q.rotation.x=HP+.03});const b=M(g,tor(.71,.02),rim,0,.05,0,1);b.rotation.x=HP;const hl=M(g,new T.CylinderGeometry(JR+.004,JR+.004,1.1,8,1,true,-.95,.1),new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.3,depthWrite:false}),0,.85,0,1);hl.renderOrder=7;if(!ns)g.sh=contact(g,.06,.03,2.4,2.2,.6);return g}
  /* 물이 담긴 모습: ph 0 물만 · 1 가루가 가라앉음 · 2 흔든 직후 · 3 5분 뒤 */
  const VY='#F0C81E',JS=(i,ph)=>i===1&&ph>=2?{c:VY,o:.58,a:0}:i===2&&ph===2?{c:'#F4F6F5',o:.95,a:0}:i===2&&ph>=3?{c:'#B9DCEC',o:.46,a:4}:{c:WA,o:WO,a:ph===1?1.6:0};
  MK.jars=()=>{const g=G(),X=[-2.05,0,2.05],KN=['sugar','vit','calc'],U=X.map((x,i)=>{const u=G(),q=G();u.position.x=x;g.add(u);u.add(q);const j=gjar(1);q.add(j);const sh=contact(u,.06,.03,2.4,2.2,.6),L=liquid(q,JR-.03,.07),hp=heap(q,KN[i],110),gr=grains(q,KN[i],70),st=sticker(q,JR,1.4,JN[i],-x*.05),ld=lid(),sp=spoon(KN[i]);hp.g.position.y=.08;q.add(ld);u.add(sp);return{u,q,sh,L,hp,gr,st,ld,sp}});
   const jg=jug(),str=stream(g),SX=4.2,W=K.stopwatch(),ps=G();g.add(jg.P,W.g,ps);W.g.position.set(3.95,0,-.2);W.g.scale.setScalar(.8);const wsh=contact(g,3.95,-.2,1.5,1.2,.5);
   const pn=pen();pn.rotation.y=.5;pn.position.set(SX,0,.55);ps.add(pn);M(ps,rbox(1.25,.02,1.1,.03),std('#FFFFFF'),SX-.05,0,-.65);[0,1].forEach(k=>decal(ps,1.0,.36,(x,w,h)=>{x.fillStyle='#FFF1B8';x.fillRect(0,0,w,h);x.strokeStyle='#C9A93F';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)},SX-.05,.026,-.88+k*.46,{rx:-HP}));contact(ps,SX,0,2.2,2.6,.35);
   return{g,items:X.map((x,i)=>({x,y:.72,z:0,w:1.25,h:.86,pit:.16,n:JN[i]+' 유리병',bx:[1.6,2.2,1.6,1.1]})),noItems:s=>!!s.fx||!s.lv,
    fit:s=>s.act==='pour'||s.jug?{x:.75,y:1.75,z:0,w:4.4,h:2.0,pit:.16}:s.wk?{x:.2,y:1.55,z:0,w:3.9,h:1.8,pit:.2}:s.lds&&!s.lid||s.act==='lid'?{x:0,y:.86,z:.6,w:4.2,h:1.95,pit:.3}:s.act==='shake'||s.lds?{x:0,y:1.3,z:0,w:3.8,h:1.6,pit:.18}:s.pen?{x:.9,y:1.0,z:.2,w:4.3,h:1.35,pit:.28}:s.wat?{x:.6,y:1.6,z:0,w:4.2,h:1.85,pit:.16}:{x:0,y:1.05,z:0,w:3.8,h:1.32,pit:.2},
    pose(s,p,t){const y1=yJ(2/3),po=s.act==='pour',n=3;let pi=-1,pu=0;if(po){const q=Math.min(n-1e-4,p*n);pi=Math.floor(q);pu=q-pi}
     vis(jg.P,s.jug);const RS=[SX-.85,jg.h,.1];if(po){const tx=X[pi]+.28,ty=JT+.5,b=sm(pu,.3,.5)*(1-sm(pu,.9,1));hop(jg.P,pi?[X[pi-1]+.28,ty,0]:RS,[tx,ty,0],pu/.32,.25);jg.P.rotation.z=b*1.15;jg.set(1.05-(pi+pu)*.18);jg.sh.visible=false;str(tx-.02,ty-.03,LP(.1,y1,sm(pu,.42,.94)),0,pu>.44&&pu<.92)}else{str(0,0,0,0,false);jg.P.position.set(...RS);jg.P.rotation.z=0;jg.set(1.05);jg.sh.visible=true}
     U.forEach((o,i)=>{vis(o.u,s.one==null||s.one===i);const b=s.ph[i],a=s.from==null?b:s.from,q=s.act==='shake',w=s.act==='wait',S=JS(i,b),S0=JS(i,a);let yl=s.lv?y1:0;if(po)yl=i<pi?y1:i===pi?LP(.07,y1,sm(pu,.42,.94)):0;
      o.st.set(s.lab?(s.act==='label'?sm(p,.08+i*.24,.42+i*.26):1):0);
      const u=q?sm(p,.12,.8):w?sm(p,.05,.95):1,sp=s.act==='spoon'&&s.wi===i,A=sp?p:0;
      o.L.set(yl,u<1?mixc(S0.c,S.c,u):S.c,LP(S0.o,S.o,u));let am=LP(S0.a,S.a,q?sm(p,.02,.3):u);if(sp)am=1.6*sm(A,.4,.95);if(q&&i===2)am=1.6*(1-sm(p,.02,.35));
      const wide=i===2&&b>=3;o.hp.set(am>.01?(wide?LP(.4,.86,Math.min(1,am/4))*JR:Math.min(.86,(20+am*9)/62)*JR):0,am>.01?(wide?.05+am*.052:(4+am*3)*.021*Math.min(1,am)):0);
      vis(o.sp,sp&&A<.98);if(o.sp.visible){const c0=sm(A,0,.2),c1=sm(A,.72,.96);o.sp.position.set(.02+(1-c0)*1.5+c1*1.7,JT+.42+(1-c0)*.5+c1*.6,.05);o.sp.roll(sm(A,.22,.45)*2.1);o.sp.fill(1-sm(A,.25,.5))}
      if(sp&&A>.24)o.gr.set(j=>{const v=(A-.24)/.74*1.6-j/70*.6;if(v<0||v>1)return null;const y=v<.35?LP(JT+.3,yl,v*v/.1225):LP(yl,.12,(v-.35)/.65),r=(v<.35?.1+v*.4:.24+(v-.35)*.6)*JR*Math.sqrt(rnd(j,8)),an=rnd(j,9)*6.283;return[Math.cos(an)*r,y,Math.sin(an)*r+.03,1]});
      else if(q&&p<.97)o.gr.set(j=>{const k=i===2?1:1-sm(p,.1,.75),an=rnd(j,9)*6.283+p*9,r=JR*.85*Math.sqrt(rnd(j,8)),h=sm(p,.02,.2);return k<.05?null:[Math.cos(an)*r,.1+(yl-.2)*h*Math.abs(Math.sin(rnd(j,2)*6+p*11)),Math.sin(an)*r,k]});
      else if(w&&i===2)o.gr.set(j=>{const v=cl(p*1.3-rnd(j,3)*.3);if(v>=1)return null;const an=rnd(j,9)*6.283,r=JR*.9*Math.sqrt(rnd(j,8));return[Math.cos(an)*r,LP(.1+rnd(j,2)*(yl-.2),.12,v),Math.sin(an)*r,1]});else o.gr.set(null);
      /* 뚜껑과 흔들기 */
      vis(o.ld,s.lid||s.lds);const lu=s.lid?(s.act==='lid'?sm(p,i*.14,.6+i*.14):1):0;if(o.ld.visible){if(lu>=1)o.ld.position.set(0,LY,0);else hop(o.ld,[.1,0,1.62],[0,LY,0],lu,.9);o.ld.rotation.y=lu*5}
      const e=q?Math.sin(cl(p*1.05)*Math.PI):0,k=q?Math.min(1,e*3):0;o.q.position.y=k*.42+k*Math.abs(Math.sin(p*20+i))*.1;o.q.rotation.z=k*.3*Math.sin(p*Math.PI*7+i*.4);o.sh.material.opacity=.6-.3*k});
     vis(W.g,s.wat);vis(wsh,s.wat);if(s.wat)W.face(s.act==='wait'?Math.min(300,Math.round(p*300)):s.sec||0);vis(ps,s.pen)}}};

  /* ── 각설탕 ── u 0 네모난 각설탕 · 1 모서리가 녹아 작아진 모습 */
  const cuM=std('#FFFFFF',{roughness:.88,bumpMap:grit(),bumpScale:1.6,emissive:'#FFFFFF',emissiveIntensity:.06});
  function sugarCube(){const A=K.lump(.19,.19,.19,.14,.01,1),B=K.lump(.15,.12,.14,.55,.12,3),pa=A.attributes.position.array.slice(),pb=B.attributes.position.array,m=M(G(),A,cuM);let k0=0;m.melt=u=>{if(u===k0)return;k0=u;const p=A.attributes.position;for(let i=0;i<pa.length;i++)p.array[i]=pa[i]+(pb[i]-pa[i])*u;p.needsUpdate=true;A.computeVertexNormals()};return m}
  const DR=.68;const pdish=ns=>K.dish({r:DR,h:.2,ns}).g;
  MK.cube=()=>{const g=G(),J=G(),j=gjar(1),sh=contact(g,-1.1,.03,2.4,2.2,.6),L=liquid(J,JR-.03,.07),ld=lid(),cu=sugarCube(),cg=G(),D=pdish(),tz=tweez(),jg=jug(),str=stream(g),cr=grains(J,'sugar',46);J.position.x=-1.1;J.add(j,ld);cg.add(cu);g.add(J,cg,D,tz,jg.P);D.position.set(1.5,0,.15);const y1=yJ(.5);
   /* 각설탕 둘레의 일렁임: 위로 느리게 올라가는 옅은 물결 */
   const hzT=tex(canvas(128,256,(x,w,h)=>{for(let i=0;i<5;i++){const X=18+i*23;const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.35,'rgba(255,255,255,.85)');gr.addColorStop(.75,'rgba(255,255,255,.7)');gr.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=gr;x.lineWidth=3.4;x.beginPath();for(let y=0;y<=h;y+=6)x.lineTo(X+Math.sin(y/21+i*1.7)*6,y);x.stroke()}})),HZ=[0,1,2].map(i=>{const m=new T.Sprite(new T.SpriteMaterial({map:hzT,transparent:true,opacity:.5,depthWrite:false}));m.renderOrder=4;J.add(m);return m});
   const CD=[1.5,.26,.15],CB=[-1.1,.28,.06];
   return{g,items:[{x:-1.1,y:.5,z:0,w:1.2,h:.72,pit:.2,n:'유리병 속',bx:[1.6,2.2,1.6,1.1]}],noItems:s=>!!s.fx||s.st<0,live:s=>s.st===2,
    fit:s=>s.act==='d1'?{x:.1,y:1.75,z:0,w:3.4,h:2.0,pit:.16}:s.nd?s.st<0||s.act?{x:-.2,y:1.6,z:0,w:3.8,h:1.95,pit:.17}:{x:-1.1,y:1.05,z:0,w:3.2,h:1.35,pit:.2}:{x:s.lid?.05:.1,y:1.05,z:.15,w:s.lid?3.1:3.9,h:s.lid?1.42:1.5,pit:.22},
    pose(s,p,t){const a=s.act||'',q=s.st;vis(D,!s.nd&&!s.one||(s.one&&a==='d1'));
     /* 물 붓기 */
     const f=a==='fill';vis(jg.P,s.nd&&!s.one&&(q<0||f));if(jg.P.visible){const RS=[1.5,jg.h,.1],b=sm(p,.22,.36)*(1-sm(p,.6,.68));if(f){const T1=[-.82,JT+.5,0];if(p<.68)hop(jg.P,RS,T1,p/.24,.3);else hop(jg.P,T1,RS,(p-.68)/.28,.3);jg.P.rotation.z=b*1.15;jg.set(1.05-.3*sm(p,.32,.62));jg.sh.visible=false}else{jg.P.position.set(...RS);jg.P.rotation.z=0;jg.set(1.05);jg.sh.visible=true}str(-.84,JT+.47,LP(.1,y1,sm(p,.3,.62)),0,f&&p>.32&&p<.61)}else str(0,0,0,0,false);
     const go=a==='d3',v=a==='d2'?sm(p,.12,.95):1;L.set(s.lv?(f?LP(.07,y1,sm(p,.3,.62)):y1):0);
     /* 뚜껑 */
     let l=s.lid?1:0;if(f)l=sm(p,.68,.98);if(a==='d1')l=sm(p,.68,.98);vis(ld,!(s.one&&a==='d1'));if(l>=1)ld.position.set(0,LY,0);else hop(ld,[-2.75,0,.35],[0,LY,0],l,.7);ld.rotation.y=l*5;
     /* 각설탕 */
     const cz=q>=3?(go?1-sm(p,.1,.7):0):1;vis(cg,q>=0&&!s.nd&&cz>.03&&(!s.one||a==='d1'));let C=q<=0?CD:CB;cg.position.set(...C);cu.melt(a==='d2'?v:q>=2?1:0);const z=(q>=2?LP(1,.86,v):1)*cz;cg.scale.setScalar(Math.max(.01,z));cg.position.y-=(q>=1?.0:0)+(1-z)*.17+(q>=2?.05*v:0);
     if(a==='d1'){const up=2.9;if(p<.18)cg.position.set(...CD);else if(p<.42){const e=sm(p,.18,.4);cg.position.set(LP(CD[0],CB[0],e),LP(CD[1],up,Math.min(1,e*1.6)),LP(CD[2],CB[2],e))}else{const d=cl((p-.42)/.2);cg.position.set(CB[0],d<.4?LP(up,y1,d*d/.16):LP(y1,CB[1],(d-.4)/.6),CB[2])}}
     cr.set(q>=2&&cz>.05?i=>{const w=a==='d2'?sm(p,.3+rnd(i,1)*.5,.5+rnd(i,1)*.5):1,an=rnd(i,2)*6.283,r=.16+rnd(i,3)*.36,m=go?Math.sin(p*Math.PI):0;return w*cz<.05?null:[Math.cos(an+m*5)*r,.11+m*rnd(i,5)*.7,.06+Math.sin(an+m*5)*r,w*cz*1.5]}:null);
     const hk=a==='d2'?sm(p,.05,.25):q===2&&!a?1:0;HZ.forEach((m,i)=>{m.visible=hk>.02;const u=((t||0)/2600+i/3)%1;m.position.set((i-1)*.1+Math.sin(u*6+i)*.03,.42+u*.32,.25);m.scale.set(.42+u*.12,.42,1);m.material.opacity=hk*Math.sin(u*Math.PI)*.75});
     /* 핀셋 */
     vis(tz,!s.nd&&!s.one&&q===0&&!s.lid||a==='d1'&&p<.6);if(a==='d1'){const c=cg.position,g0=p<.18,e=sm(p,.46,.6),y=p<.42?c.y:2.9;tz.open(p>.43?.13:g0?.16-.06*sm(p,.05,.16):.1);aim(tz,[p<.42?c.x:CB[0],y+.0+e*.7+(g0?(1-sm(p,0,.12))*1.2:0),p<.42?c.z:CB[2]],[(p<.42?c.x:CB[0])+.45+e*.6,y+2+e*.7+(g0?(1-sm(p,0,.12))*1.2:0),.1])}else{tz.open(.1);tz.position.set(2.35,.09,.55);tz.rotation.set(0,.35,-HP)}
     const k=go?Math.min(1,Math.sin(cl(p*1.04)*Math.PI)*3):0;J.position.y=k*.28;J.rotation.z=k*.2*Math.sin(p*Math.PI*5);sh.material.opacity=.6-.3*k}}};

  /* ── 전자저울: 넓은 접시 ── */
  function bal(){const g=G(),wh=phy('#E9EDF0',{roughness:.4,clearcoat:.4});M(g,rbox(3.7,.42,2.9,.22),wh,0,.04,.1);M(g,cyl(.5,.6,.16,36),dark,0,.5,-.25);M(g,rbox(3.4,.08,1.85,.18),steel,0,.57,-.3);M(g,box(3.1,.02,.62),dark,0,.47,1.18);const l=lcd(g,1.6,.46,-.55,.485,1.18,{rx:-HP}),bt=[.72,1.22].map(x=>M(g,cyl(.14,.14,.05,24),phy('#F6F7F8'),x,.5,1.1));[['전원',.72],['영점',1.22]].forEach(a=>decal(g,.4,.17,(x,w,h)=>ink(x,'#E6EDF1',h*.9,a[0],w/2,h*.55),a[1],.485,1.36,{rx:-HP}));contact(g,.1,.2,5,4.1,.6);return{g,lcd:l,bt,top:.655}}
  MK.sc=()=>{const g=G(),e=bal(),I=G(),J=G(),ld=lid(),d=pdish(1),cu=sugarCube(),TS=.86;J.add(gjar(1),ld);ld.position.y=LY;liquid(J,JR-.03,.07).set(yJ(.5));J.scale.setScalar(TS);J.position.x=-.72;d.position.x=.82;cu.position.set(.82,.24,0);I.add(J,d,cu);const s1=contact(I,-.7,.03,2.1,2,.55),s2=contact(I,.84,.03,1.6,1.5,.45);g.add(e.g,I);
   const D=G(),m=M(D,rbox(2.7,.2,1.5,.14),phy('#DDE4E9',{roughness:.4,clearcoat:.4}),0,.75,-.1);m.rotation.x=HP;const bl=lcd(D,2.42,1.0,0,.78,.13);D.position.set(3.75,1.05,-.2);M(D,cyl(.07,.07,1,18),steel,0,-.45,0);M(D,cyl(.55,.6,.08,40),dark,0,-1.0,0);const ds=contact(g,3.75,-.2,1.9,1.8,.5);g.add(D);
   const ar=e.bt.map(b=>arrow(g,[b.position.x,1.45,1.1],[b.position.x,.62,1.1],YA,.06));
   return{g,items:[{x:0,y:1.25,z:-.3,w:1.9,h:1.15,pit:.25,n:'저울 위',bx:[3.4,1.9,1.8,1.5]}],noItems:s=>!s.at||!!s.fx||!!s.solo,fit:()=>({x:.05,y:1.4,z:0,w:5.6,h:1.85,pit:.27}),
    pose(s,p){const q=s.fx?p:1,a=s.act||'',v=a&&q<(a==='put'?.72:.5)?s.was:s.val;[e.lcd,bl].forEach(l=>l.set(v,'g'));vis(D,s.solo!==2);vis(ds,s.solo!==2);const k0=a==='power'?0:a==='zero'?1:-1;e.bt.forEach((b,i)=>b.position.y=.5-(k0===i&&q>.25&&q<.6?.04:0));ar.forEach((o,i)=>{vis(o,k0===i&&q<.75);o.position.y=1.45-.12*sm(q,0,.3)});
     const S=[-3.75,0,.1],E=[0,e.top,-.3];if(a==='put')hop(I,S,E,cl(q/.7),.6);else I.position.set(...(s.at?E:S));vis(cu,s.cu);[s1,s2].forEach(c=>vis(c,!s.at||a==='put'&&q<.02))}}};

  /* ── 준비물 ── */
  const lay=(g,o,s,x,y,z)=>{o.scale.setScalar(s);o.position.set(x||0,y||0,z||0);g.add(o);return o};
  const bz=()=>DB.cur==='e5'||DB.cur==='e6'?'b':'s';
  const wet=(z,ml)=>{const g=bkr(z);liquid(g,BK[z].r*.965,.06).set(BK[z].y(ml));return g};
  const many=(g,f,n,s,d,z)=>{for(let i=0;i<n;i++)lay(g,f(),s,(i-(n-1)/2)*d,0,(i%2?-1:1)*(z||0))};
  const spN=(g,n)=>{for(let i=0;i<n;i++){const s=spoon();s.fill(0);lay(g,s,.85,-.65,.12,(i-(n-1)/2)*.62);s.rotation.y=.12;s.rotation.z=-.1}contact(g,.05,.0,2.3,n*.6+.6,.35)};
  const rdN=(g,n)=>{for(let i=0;i<n;i++){const r=rod(2);r.position.set(-1,.06,(i-(n-1)/2)*.42);r.rotation.z=-HP;r.rotation.y=.12;const q=G();q.add(r);g.add(q)}contact(g,0,0,2.4,n*.4+.6,.4)};
  const ITEM={water(g){const j=jug();j.P.position.set(-.72,1.55*.9,0);j.P.scale.setScalar(.9);j.set(1.05);const t=j.g.children.find(o=>o.material&&o.material.clippingPlanes);t.material.clippingPlanes=null;t.scale.y=.75;g.add(j.P)},
   sugar(g){lay(g,bowl('sugar'),1)},wsugar(g){lay(g,bowl('sugar'),1)},salt(g){lay(g,bowl('salt'),1)},vit(g){lay(g,bowl('vit'),1)},calc(g){lay(g,bowl('calc'),1)},alum(g){lay(g,bowl('alum'),1)},ysugar(g){lay(g,bowl('ysugar'),1)},
   jar3(g){many(g,()=>gjar(),3,.44,.72,.12)},jar(g){const a=lay(g,gjar(),.7,-.15);const l=lid();lay(g,l,.7,.68,0,.62)},spoon3(g){spN(g,3)},spoon(g){spN(g,1)},watch(g){const w=K.stopwatch();w.face('00:00');lay(g,w.g,.46);contact(g,0,0,1,.9,.5)},
   sticker(g){M(g,rbox(1.7,.03,1.45,.04),std('#FFFFFF'),0,0,0);[0,1,2].forEach(k=>decal(g,1.35,.36,(x,w,h)=>{x.fillStyle='#FFF1B8';x.fillRect(0,0,w,h);x.strokeStyle='#C9A93F';x.lineWidth=7;x.strokeRect(4,4,w-8,h-8)},0,.036,-.46+k*.46,{rx:-HP}));contact(g,0,0,2.2,1.9,.45)},pen(g){const p=pen();p.rotation.y=.5;lay(g,p,1.05);contact(g,0,0,2.3,1,.45)},
   gear(g){const c=K.foldCoat();at(c,-.35,0,-.1,.62);const o=K.goggles();at(o,.55,.22,-.35,.55);o.rotation.x=-.16;const h=K.glove(1);at(h,.62,.08,.6,.62);h.rotation.set(-HP,0,-.2);g.add(c,o,h);contact(g,.55,-.4,1.2,.6,.4);contact(g,.62,.55,.8,1,.4)},
   cube(g){[[-.3,0,.1,.3],[.32,0,.2,-.4],[0,0,-.42,.1]].forEach(a=>{const c=sugarCube();lay(g,c,1.5,a[0],.29,a[2]);c.rotation.y=a[3];contact(g,a[0],a[2],.95,.9,.5)})},dish(g){lay(g,pdish(),1.25)},scale(g){lay(g,bal().g,.55)},tweez(g){const t=tweez();t.rotation.set(0,.4,HP);lay(g,t,.95,1,.09,0);contact(g,0,0,2.4,.8,.4)},
   beaker3(g){many(g,()=>bkr('s'),3,.46,.78,.14)},beaker2(g){const z=bz();many(g,()=>bkr(z),2,z==='b'?.5:.55,1.05,0)},cyl(g){const c=cylr();c.set(0);c.P.position.set(-.15,CHt*.52,0);c.P.scale.setScalar(.52);g.add(c.P)},rod3(g){rdN(g,3)},rod2(g){rdN(g,2)},
   cold(g){const b=wet('s',60),im=phy('#F3FAFE',{roughness:.12,transparent:true,opacity:.8,clearcoat:1});[[-.25,.2,.3],[.28,-.1,1]].forEach(a=>{const m=M(b,rbox(.36,.32,.34,.06),im,a[0],BK.s.y(60)-.18,a[1],1);m.rotation.y=a[2]});lay(g,b,.72)},warm(g){const b=wet('s',60),f=steam(b,BK.s.y(60)+.05);f(900,1.3);lay(g,b,.72)},
   wpaper(g){M(g,box(1.3,.025,1.6),paperM(),0,.015,0).rotation.y=.12;contact(g,0,0,2.4,2.5,.45)},tomato(g){[[-.4,.1],[.35,.25],[.05,-.45]].forEach((a,i)=>{const t=tomato();lay(g,t,1.25,a[0],TR*1.25,a[1]);t.rotation.set(.3,0,i?-.4:.35);if(t.sh)t.sh.visible=false;contact(g,a[0],a[1],1.1,1,.5)})},
   towel(g){const c=canvas(256,256,(x,w,h)=>{x.fillStyle='#F6CB72';x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,255,255,.22)':'rgba(150,100,20,.14)';x.fillRect(rnd(i,2)*w,rnd(i,3)*h,3,3)}x.fillStyle='#E0506B';x.fillRect(0,h*.78,w,h*.05);x.fillRect(0,h*.87,w,h*.03)}),m=std('#FFFFFF',{map:tex(c),roughness:.95});for(let i=0;i<3;i++)M(g,K.lump(.8-i*.01,.06,.62,.22,.006,i+1),m,0,.06+i*.115,i*.01);contact(g,0,0,2.3,1.9,.5)}};
  return{MK,ITEM}}
 const intro=(no,k)=>{const f=INTRO[no+k];return f?Object.assign({ar:1.3},f()):null};
 return{concl:1,live,home,intro,sheet,make}})();
