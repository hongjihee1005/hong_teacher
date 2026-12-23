/* ───────── 입체 실험대: 물체와 물질 ─────────
   값·차례는 data.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   물·주스는 용기마다 같은 양(LV)을 셈해서 높이를 정하고, 기울이면 물 표면은 늘 수평 */
let lump,weave,lenM,frM,gloveM;   /* 공용 틀의 보안경·장갑이 찾는 재질(make에서 채움) */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'',O4={wood:1,iron:1,glass:1,plastic:1};
 const seenOf=(pre,keys,f)=>{const o={};keys.forEach(k=>{if(R().seen[pre+k]||f===pre+k)o[k]=1});return o};
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),st=r.st||{},cur=UI.mq.cur||'';
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(no===1){
   if(s.k==='concl')return{k:'again',a:[1,1,1]};
   if(id==='gear')return{k:'safe',on:r.done.gear||f==='gear'?1:0,fx:f};
   if(id==='paper')return{k:'paper',on:seenOf('t',RODK,f),fx:f};
   if(id==='sand')return{k:'sand',scr:seenOf('s',RODK,f),cur:f===''&&cur?cur:'',fx:f,head:/^s/.test(f)?'긁은 횟수 '+(UI.mq.cnt||0)+' / 5':''};
   if(id==='water')return{k:'tank',on:seenOf('w',RODK,f),fx:f};
   if(id==='again')return{k:'again',a:['a1','a2','a3'].map(q=>r.seen[q]||f===q?1:0),fx:f};
   return{k:'rods',fx:id==='free'?f:'',cur:id==='free'?cur:''}}
  if(no===2){
   if(id==='tray')return{k:'mats',on:r.done.tray||f==='tray'?1:0,fx:f};
   const o={k:'mats',on:1,fx:f,seen:{},m:id==='hold'?'h':id==='stack'?'k':''};
   if(o.m)o.seen=seenOf(o.m,MATK,f);
   if(id==='see'&&cur){const x=MX[MATK.indexOf(cur)];o.near=cur;o.f={x:x*.86,y:cur==='air'?1.15:.8,z:.1,w:2.4,h:1.35,pit:.34}}
   return o}
  if(no===3){
   if(id==='free')return{k:'free3',st:r.seen.q1||f==='q1'?1:0,fx:f};
   if(id==='solid'){const c=st.rod||'';return{k:'jars',rod:c?[0,1,2].map(j=>+c[1]===j?(c[0]==='w'?'wood':'plastic'):''):['','',''],q:0,at:-1,fx:/^r/.test(f)?'rod':''}}
   if(id==='water'||id==='juice'){const p=id==='water'?'lw':'lj',c=st[p]||0,i=f.indexOf(p)===0?+f.slice(2):-1,n=i>=0?i+1:c;
    const o={k:'jars',rod:['','',''],q:1,ju:id==='juice'?1:0,at:[-1,0,0,1,2,0][n],from:i>=0?[-1,0,0,1,2][i]:null,mark:n>=2?1:0,cup:n===0||i===0?1:0,fx:f};
    if(i===1)o.f={x:-3,y:1.3,z:0,w:2.6,h:1.5,pit:.05};if(i<0&&c===5)o.f={x:-2.6,y:1.25,z:0,w:3,h:1.45,pit:.05};return o}
   if(s.k==='concl')return{k:'jars',rod:['wood','',''],q:1,at:1,at2:2,mark:0};
   return{k:'jars',rod:['','',''],q:0,at:-1}}
  if(id==='mark')return{k:'dip',mk:r.done.mark||f==='mark'?1:0,pen:1,cup:0,fx:f,f:{x:.2,y:1.55,z:0,w:5.4,h:2.05,pit:.12}};
  if(id==='wipe')return{k:'cup',on:r.done.wipe||f==='wipe'?1:0,fx:f};
  if(id==='in1'||id==='in2'){const kd=id==='in1'?'cl':'op';return{k:'dip',mk:1,cup:1,kd,in:r.seen[id]||f===id?1:0,fx:f}}
  if(id==='peel')return{k:'dip',mk:1,cup:1,kd:'cl',in:r.done.peel||f?0:1,off:r.done.peel||f?1:0,fx:f};
  if(id==='side')return{k:'two',on:r.seen.side||f?1:0,fx:f};
  if(s.k==='concl')return{k:'two',on:1};
  return{k:'dip',mk:s.k==='pred'?1:0,cup:1,kd:'cl',in:0}}

 const MX=[-4.6,-2.05,.25,2.05,4.3];
 const home=no=>Object.assign({ar:2.05},[null,{k:'rods',f:{x:0,y:.15,z:0,w:4.9,h:1.35,pit:.5}},{k:'mats',on:1,seen:{},m:'',f:{x:0,y:.85,z:0,w:5.4,h:1.35,pit:.3}},{k:'jars',rod:['wood','',''],q:1,at:1,at2:2,mark:0,f:{x:0,y:1.15,z:0,w:4.6,h:1.4,pit:.14}},{k:'dip',mk:0,cup:1,kd:'cl',in:0,f:{x:.9,y:1.55,z:0,w:5.6,h:1.75,pit:.2}}][no]);
 const INTRO={
  '1look':()=>({k:'rods',f:{x:0,y:.1,z:0,w:4.7,h:1.5,pit:.6}}),
  '1paper':()=>({k:'paper',on:{wood:1},fx:'twood',p:.45,f:{x:-2.1,y:.5,z:-.2,w:2.6,h:1.55,pit:.7}}),
  '1sand':()=>({k:'sand',scr:{},fx:'swood',p:.45,f:{x:2.4,y:.3,z:0,w:2.3,h:1.4,pit:.6}}),
  '1water':()=>({k:'tank',on:{iron:1},fx:'wiron',p:.12,f:{x:-1.6,y:1.7,z:0,w:3.3,h:2,pit:.2}}),
  '2tray':()=>({k:'mats',on:1,seen:{},m:''}),
  '2see':()=>({k:'mats',on:1,seen:{},m:'',f:{x:MX[4]-.4,y:1,z:0,w:2,h:1.35,pit:.3}}),
  '2hold':()=>({k:'mats',on:1,seen:{sc:1},m:'h',fx:'hsc',p:.5,f:{x:MX[0]+.3,y:1.1,z:0,w:2.1,h:1.4,pit:.4}}),
  '2stack':()=>({k:'mats',on:1,seen:{bk:1},m:'k',fx:'kbk',p:.3,f:{x:MX[1],y:1.05,z:0,w:2,h:1.35,pit:.35}}),
  '3free':()=>({k:'free3',st:0}),
  '3solid':()=>({k:'jars',rod:['wood','',''],q:0,at:-1,fx:'rod',p:.25,f:{x:-1.6,y:1.6,z:0,w:3.1,h:2,pit:.14}}),
  '3mark':()=>({k:'jars',rod:['','',''],q:1,at:0,mark:1,from:0,fx:'lw1',p:.6,f:{x:-3,y:1.25,z:0,w:2,h:1.35,pit:.05}}),
  '3back':()=>({k:'jars',rod:['','',''],q:0,at:-1,way:1,f:{x:0,y:1.7,z:0,w:4.4,h:1.95,pit:.14}}),
  '4mark':()=>({k:'dip',mk:1,pen:1,cup:0,fx:'mark',p:.6,f:{x:1.1,y:1.8,z:0,w:2.9,h:1.7,pit:.1}}),
  '4wipe':()=>({k:'cup',on:1,f:{x:0,y:1.05,z:0,w:2.2,h:1.45,pit:.3}}),
  '4in':()=>({k:'dip',mk:0,cup:1,kd:'cl',in:1,fx:'in1',p:.3,f:{x:-1.2,y:2.6,z:0,w:4.2,h:2.75,pit:.14}}),
  '4again':()=>({k:'dip',mk:0,cup:1,kd:'op',in:1,fx:'in2',p:.3,f:{x:-1.2,y:2.6,z:0,w:4.2,h:2.75,pit:.14}})};
 function sheet(no,cap){const ok=k=>rowDone(k);
  if(no===1)return/^종이/.test(cap)?{k:'paper',on:ok('tr')?O4:{},f:{x:0,y:.1,z:0,w:4.9,h:1.55,pit:.95}}:/^사포/.test(cap)?{k:'sand',scr:ok('sc')?O4:{},f:{x:0,y:.1,z:0,w:4.9,h:1.6,pit:.85}}:{k:'tank',on:ok('fl')?O4:{},f:{x:0,y:1.15,z:0,w:6.1,h:1.75,pit:.16}};
  if(no===2){const A={sc:1,bk:1,wa:1,ju:1,air:1};return/^눈/.test(cap)?{k:'mats',on:1,seen:{},m:'',f:{x:0,y:.9,z:0,w:5.5,h:1.7,pit:.34}}:/^손/.test(cap)?{k:'mats',on:1,seen:ok('hold')?A:{},m:'h',up:1,f:{x:0,y:1.05,z:0,w:5.5,h:1.9,pit:.34}}:{k:'mats',on:1,seen:ok('stack')?A:{},m:'k',f:{x:0,y:.9,z:0,w:5.5,h:1.7,pit:.34}}}
  const n=['','',''];
  if(no===3){const w={x:0,y:1.05,z:0,w:4.8,h:1.8,pit:.12};if(/^나무/.test(cap))return{k:'jars',rod:ok('solW')?['wood','wood','wood']:n,q:0,at:-1,f:w};if(/^물/.test(cap))return{k:'jars',rod:n,q:ok('liqW')?1:0,at:1,at2:2,mark:0,f:w};return{k:'jars',rod:n,q:ok('liqW')?1:0,at:0,mark:ok('liqW')?1:0,f:{x:-3,y:1.2,z:0,w:1.9,h:1.55,pit:.05},ar:1.25}}
  const w={x:-.45,y:1.45,z:0,w:2.75,h:1.45,pit:.1},cl=/막은/.test(cap);return{k:'dip',mk:1,cup:ok(cl?'cl':'op')?1:0,kd:cl?'cl':'op',in:1,f:w,ar:1.9}}

 function make(K){const{T,R,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,canvas,tex,decal,arrow,wood,at,cl,ease,sm,rnd,steel,dark,paperM,glass,glassIn,rim,edge,tint,V2,FF}=K;
  R.localClippingEnabled=true;
  lump=function(w,h,d,e,no,seed){const g=new T.SphereGeometry(1,36,26),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+no*(Math.sin(x*5+seed)*Math.sin(y*6+seed*2)*Math.sin(z*5+seed*3));p.setXYZ(i,f(x)*w*n,f(y)*h*n,f(z)*d*n)}g.computeVertexNormals();return g};
  gloveM=phy('#F1F4F7',{roughness:.6,clearcoat:.1});frM=phy('#2F68B0',{roughness:.3,clearcoat:.7});lenM=phy('#D6EDF7',{transparent:true,opacity:.24,roughness:.04,envMapIntensity:1.4,depthWrite:false});
  const lineM=new T.LineBasicMaterial({color:'#5B8FA3',transparent:true,opacity:.85});
  const redM=std('#E5533D',{emissive:'#B3301E',emissiveIntensity:.35});

  /* ── 네 막대: 크기와 모양이 똑같은 네모 막대(길이 2.6) ── */
  const L=2.6,W=.44,H=.3,bar=rbox(L,H,W,.05),barE=new T.EdgesGeometry(box(L-.02,H,W-.02));
  const wd=(()=>{const t=tex(canvas(512,256,(x,w,h)=>{x.fillStyle='#C08548';x.fillRect(0,0,w,h);for(let i=0;i<70;i++){const y=rnd(i,1)*h;x.strokeStyle='rgba(84,44,12,'+(.08+rnd(i,2)*.2)+')';x.lineWidth=.8+rnd(i,3)*2;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(w*.3,y+rnd(i,4)*18-9,w*.6,y+rnd(i,5)*18-9,w,y);x.stroke()}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});t.repeat.set(.5,1.6);return std('#FFFFFF',{map:t,roughness:.72})})();
  const RM4={wood:wd,iron:std('#8E979F',{metalness:.72,roughness:.34}),glass:phy('#CFEAF2',{transparent:true,opacity:.3,roughness:.02,clearcoat:1,envMapIntensity:1.5,depthWrite:false}),plastic:phy('#F4BE22',{roughness:.28,clearcoat:.6})};
  const scrT={};const scrOf=k=>scrT[k]||(scrT[k]=new T.MeshStandardMaterial({transparent:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2,map:tex(canvas(512,170,(x,w,h)=>{const c={wood:'255,232,196',glass:'255,255,255',plastic:'255,250,226'}[k];x.fillStyle='rgba('+c+',.16)';x.fillRect(w*.12,h*.1,w*.76,h*.8);for(let i=0;i<120;i++){const X=w*(.1+rnd(i,2)*.55),Y=h*(.1+rnd(i,3)*.8),n=w*(.08+rnd(i,4)*.2);x.strokeStyle='rgba('+c+','+(.45+rnd(i,5)*.5)+')';x.lineWidth=1+rnd(i,6)*2.2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+n,Y+(rnd(i,7)-.5)*14);x.stroke()}}))}));
  const scrG=new T.PlaneGeometry(L*.8,W*.86);
  /* 원점 = 바닥 가운데, 길이 방향 x */
  function rod(k){const g=G(),m=M(g,bar,RM4[k]);if(k==='glass'){m.castShadow=false;m.renderOrder=3;const e=new T.LineSegments(barE,lineM);e.position.y=H/2;g.add(e);[-1,1].forEach(s=>M(g,box(.02,H*.86,W*.86),phy('#7FC4B8',{transparent:true,opacity:.5}),s*(L/2-.015),H/2,0,1))}
   let q=null;if(k!=='iron'){q=M(g,scrG,scrOf(k),0,H+.004,0,1);q.rotation.x=-Math.PI/2;q.renderOrder=4;q.visible=false}g.scr=v=>{if(q)q.visible=!!v};return g}
  const rods=(p,s)=>{const o={};RODK.forEach(k=>{o[k]=rod(k);if(s)o[k].scale.setScalar(s);p.add(o[k])});return o};
  const roll=(g,a)=>{const c=Math.cos(a),q=Math.sin(a);g.rotation.x=a;return H/2*(1-c)};   /* 막대 가운데를 축으로 돌릴 때 높이 보정 */

  const MK={};
  MK.rods=()=>{const g=G(),X=[-3.75,-1.25,1.25,3.75],Q=RODK.map((k,i)=>{const h=G(),o=rod(k);h.add(o);h.position.x=X[i];h.rotation.y=.95;g.add(h);const c=contact(h,0,0,L*1.25,W*2.3,.55);tag(g,ROD[k].n,X[i]+.1,1.42,1.45,-.7);return{h,o,c}});
   return{g,items:RODK.map((k,i)=>({x:X[i],y:.2,z:0,w:1.25,h:1,pit:.62,n:ROD[k].n+' 막대',bx:[2,.6,2.3,.2]})),fit:()=>({x:0,y:.2,z:.25,w:5.1,h:1.5,pit:.6}),
    pose(s,p){const q=/^f/.test(s.fx)?RODK.indexOf(s.fx.slice(1)):-1;Q.forEach((o,i)=>{const on=i===q,u=on?sm(p,.02,.25)*(1-sm(p,.8,1)):0;o.o.position.y=u*1.05+roll(o.o,on?ease2(p)*Math.PI*2:0);o.h.position.z=u*.5;o.c.material.opacity=.55*(1-u*.7)})}}};
  const ease2=p=>sm(p,.15,.85);

  /* 글씨 쓴 종이 위: 두 줄 두 칸에 같은 글, 막대를 글씨 위에 놓음 */
  const PT='과학 시간이 정말 좋아요',PX=[[-2.15,-.78],[2.15,-.78],[-2.15,.78],[2.15,.78]];
  function sheetOf(w,d,spots,fs){const t=tex(canvas(1024,Math.round(1024*d/w),(x,cw,ch)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,cw,ch);x.fillStyle='#1F2836';x.textAlign='center';x.textBaseline='middle';x.font='800 '+Math.round(fs/w*cw)+'px '+FF;spots.forEach(q=>x.fillText(PT,cw*(.5+q[0]/w),ch*(.5+q[1]/d)))})),o=paperM(),g=G();M(g,box(w,.03,d),[o,o,paperM({map:t,emissiveMap:t}),o,o,o],0,.015,0);return g}
  MK.paper=()=>{const g=G(),S=1.42,h=G(),sh=sheetOf(9,3.5,PX,.3),Q=rods(g,S);g.add(sh);contact(g,0,.05,9.8,4.3,.5);RODK.forEach((k,i)=>tag(g,ROD[k].n,PX[i][0]+(PX[i][0]<0?-2.95:2.95),PX[i][1],1,-.95));
   return{g,items:RODK.map((k,i)=>({x:PX[i][0],y:.2,z:PX[i][1],w:2.1,h:.75,pit:.95,n:ROD[k].n+' 막대 아래',bx:[3.7,.6,1,.2]})),noItems:s=>!!s.fx,fit:()=>({x:0,y:.1,z:0,w:5.7,h:1.75,pit:.92}),
    pose(s,p){RODK.forEach((k,i)=>{const o=Q[k],on=s.fx==='t'+k,u=on?ease(p*1.15):1;o.visible=!!s.on[k];o.position.set(PX[i][0],.032+(1-u)*2.1,PX[i][1])})}}};

  /* 사포로 긁기: 왼쪽 네 막대, 오른쪽 사포 */
  const sandM=(()=>{const t=tex(canvas(512,512,(x,w)=>{x.fillStyle='#A9713B';x.fillRect(0,0,w,w);for(let i=0;i<9000;i++){const a=rnd(i,3);x.fillStyle=a>.66?'rgba(238,200,142,.75)':a>.33?'rgba(92,52,20,.7)':'rgba(190,130,74,.8)';x.fillRect(rnd(i,5)*w,rnd(i,7)*w,1+rnd(i,9)*2.4,1+rnd(i,11)*2.4)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});return std('#FFFFFF',{map:t,bumpMap:t,bumpScale:1.4,roughness:1})})();
  function sandP(w,d){const g=G(),s=std('#D9C6A6',{roughness:.9});M(g,box(w,.035,d),[s,s,sandM,s,s,s],0,.02,0);contact(g,0,.03,w*1.12,d*1.18,.5);return g}
  MK.sand=()=>{const g=G(),Q=rods(g),Z=[-1.44,-.48,.48,1.44],HX=-2.15,SX=2.55;g.add(at(sandP(4.1,2.7),SX,0,0));tag(g,'사포',SX,1.72,1.1,-.85);RODK.forEach((k,i)=>tag(g,ROD[k].n,HX-2.05,Z[i],1.15,-.85));const sh=RODK.map((k,i)=>contact(g,HX,Z[i],L*1.2,W*2.1,.5));const ar=arrow(g,[SX,2.1,0],[SX,.75,0],'#E5533D',.12),mv=[arrow(g,[SX+.2,.95,-.75],[SX+1.5,.95,-.75],'#FFC93C',.06),arrow(g,[SX-.2,.95,-.75],[SX-1.5,.95,-.75],'#FFC93C',.06)];
   return{g,items:RODK.map((k,i)=>({x:HX,y:.2,z:Z[i],w:1.75,h:.62,pit:.9,n:ROD[k].n+' 막대',bx:[2.8,.5,.8,.2]})),noItems:s=>!!s.fx,fit:s=>s.cur?{x:HX-.3,y:.2,z:0,w:2.6,h:1.55,pit:.85}:{x:.05,y:.1,z:.1,w:5,h:1.85,pit:.85},
    pose(s,p){const c=s.fx==='hard'?'wood':/^s/.test(s.fx)?s.fx.slice(1):'';RODK.forEach((k,i)=>{const o=Q[k],go=k===c;let x=HX,y=0,z=Z[i],a=0,scr=s.scr[k]&&ROD[k].sc;
      if(go){const hard=s.fx==='hard',u=sm(p,0,.13)*(1-sm(p,.88,1)),rb=hard?0:Math.sin(cl((p-.15)/.7)*Math.PI*10)*.62*(p>.15&&p<.86?1:0);x=HX+(SX-HX)*u+rb;z=Z[i]*(1-u);y=.04*u+Math.sin(Math.PI*u)*.9-(hard?Math.abs(Math.sin(p*16))*.0:0);
       if(!hard){a=p<.5?0:Math.PI*0;scr=scr&&p>.5}else scr=0;if(u>.97)y=.04}
      o.position.set(x,y,z);o.rotation.z=0;o.rotation.x=0;o.scr(scr);sh[i].visible=!go||p>.95});
     ar.visible=s.fx==='hard'&&p>.15&&p<.88;const w=/^s/.test(s.fx)&&p>.16&&p<.86;mv.forEach(m=>m.visible=w)}}};

  /* 수조: 유리 벽 + 물 */
  const waterM=()=>phy('#5DB2E2',{transparent:true,opacity:.34,roughness:.05,clearcoat:1,envMapIntensity:.8,depthWrite:false}),surfM=phy('#A9DBF4',{transparent:true,opacity:.42,roughness:.05,clearcoat:1,depthWrite:false,side:T.DoubleSide}),wline=new T.LineBasicMaterial({color:'#EAF8FF'}),gwall=phy('#E3F1F7',{transparent:true,opacity:.13,roughness:.03,clearcoat:1,envMapIntensity:1.5,depthWrite:false}),gline=new T.LineBasicMaterial({color:'#8FB4C4',transparent:true,opacity:.95});
  function aquarium(w,h,d){const g=G(),t=.07,wm=M(g,box(w-t*2,1,d-t*2),waterM(),0,.5,0,1),sf=M(g,new T.PlaneGeometry(w-t*2,d-t*2),surfM,0,1,0,1);wm.renderOrder=4;sf.rotation.x=-Math.PI/2;sf.renderOrder=5;
   const ln=new T.LineLoop(new T.BufferGeometry().setFromPoints([[-1,-1],[1,-1],[1,1],[-1,1]].map(q=>new T.Vector3(q[0]*(w/2-t),0,q[1]*(d/2-t)))),wline);g.add(ln);
   M(g,box(w,.09,d),phy('#CFE1EA',{transparent:true,opacity:.6,roughness:.1}),0,.045,0,1);[[0,d/2-t/2,w,t],[0,-d/2+t/2,w,t],[w/2-t/2,0,t,d],[-w/2+t/2,0,t,d]].forEach((a,i)=>{M(g,box(a[2],h,a[3]),gwall,a[0],h/2,a[1],1).renderOrder=i===1?1:7});
   const e=new T.LineSegments(new T.EdgesGeometry(box(w,h,d)),gline);e.position.y=h/2;g.add(e);const rm=phy('#D6E7EF',{roughness:.15,transparent:true,opacity:.8});[[0,d/2-t/2,w,t],[0,-d/2+t/2,w,t],[w/2-t/2,0,t,d],[-w/2+t/2,0,t,d]].forEach(a=>M(g,box(a[2]+.02,.05,a[3]+.02),rm,a[0],h,a[1],1).renderOrder=8);contact(g,0,.1,w*1.14,d*1.35,.6);
   return{g,set(y){wm.scale.y=y-.09;wm.position.y=.09+(y-.09)/2;sf.position.y=ln.position.y=y}}}
  /* 물 위·바닥에서 막대가 있을 자리 */
  const TX=[-4.35,-1.45,1.45,4.35],TWL=1.72,yIn=k=>ROD[k].fl?TWL-H*.62:.1;
  const splash=(p,n)=>{const m=phy('#A9DBF4',{roughness:.1,transparent:true,opacity:.85}),ge=sph(.07,10),D=[];for(let i=0;i<n;i++)D.push(M(p,ge,m,0,0,0,1));return(x,y,z,q)=>D.forEach((d,i)=>{d.visible=q>0&&q<1;if(!d.visible)return;const a=i/n*6.283,r=(.5+rnd(i,2)*1.1)*q,up=(1.5+rnd(i,3)*1.4)*q-3.2*q*q;d.position.set(x+Math.cos(a)*r,Math.max(.1,y+up),z+Math.sin(a)*r*.6)})};
  MK.tank=()=>{const g=G(),A=aquarium(12.2,2.4,2.5),Q=rods(g);g.add(A.g);A.set(TWL);RODK.forEach((k,i)=>tag(g,ROD[k].n,TX[i],1.85,1.45,-.5));const sp=splash(g,14),v=rod('wood');g.add(v);const ar=arrow(g,[.75,4,0],[.75,2.8,0],'#E5533D',.09);
   return{g,items:RODK.map((k,i)=>({x:TX[i],y:1,z:0,w:1.7,h:1.05,pit:.14,n:ROD[k].n+' 막대',bx:[2.8,2.3,2.4,1.2]})),noItems:s=>!!s.fx,fit:()=>({x:0,y:1.45,z:0,w:7.5,h:2.05,pit:.2}),live:s=>Object.keys(s.on).some(k=>ROD[k].fl),
    pose(s,p,t){RODK.forEach((k,i)=>{const o=Q[k],on=s.fx==='w'+k;o.visible=!!s.on[k];let y=yIn(k),rz=0;if(on){const a=TWL+1.35;if(ROD[k].fl){const u=sm(p,0,.45);y=p<.45?a+(yIn(k)-a)*u:yIn(k)-Math.sin((p-.45)*16)*.16*Math.exp(-(p-.45)*5)}else{const u=p<.4?sm(p,0,.4)*.42:.42+.58*ease((p-.4)/.55);y=a+(yIn(k)-a)*u}}else if(ROD[k].fl&&t&&!s.still){y+=Math.sin(t*.0022+i)*.015;rz=Math.sin(t*.0017+i*2)*.008}o.position.set(TX[i],y,0);o.rotation.z=rz});
     const st=s.fx==='stand';v.visible=ar.visible=st;if(st){const y=3.6-3.6*Math.pow(cl(p/.4),2);v.rotation.z=Math.PI/2;v.position.set(.15,p<.4?y+1.2:1.35+Math.sin((p-.4)*14)*.18*Math.exp(-(p-.4)*4),0);sp(0,TWL,0,cl((p-.3)/.65))}else sp(0,0,0,0)}}};

  /* 한 번 더: 세 자리 */
  MK.again=()=>{const g=G(),X=[-4.7,0,4.7],Z=[-.93,-.31,.31,.93],A=aquarium(3.9,1.55,2.4),S=[rods(g,.86),rods(g,.86),rods(g,.8)],sp=Z.map(z=>[0,z]);g.add(at(sheetOf(3.3,2.75,sp,.2),X[0]),at(sandP(3.3,2.75),X[1]),at(A.g,X[2]));contact(g,X[0],.03,3.9,3.3,.5);A.set(1.12);['종이 위에 올리기','사포로 긁기','수조에 넣기'].forEach((t,i)=>tag(g,t,X[i],2.02,2.6,-.7));
   return{g,items:X.map((x,i)=>({x,y:i===2?.6:.1,z:0,w:2.1,h:i===2?1.15:1.35,pit:i===2?.35:.85,n:['종이 위','사포로 긁은 뒤','수조 속'][i],bx:[3.6,1.4,2.8,.6]})),fit:()=>({x:0,y:.35,z:.35,w:7.7,h:1.9,pit:.62}),
    pose(s,p){for(let j=0;j<3;j++)RODK.forEach((k,i)=>{const o=S[j][k],on=s.fx==='a'+(j+1),u=on?ease(p*1.3-i*.09):1;o.visible=!!s.a[j]&&u>.01;let x=X[j],y=.04,z=Z[i];if(j===1){o.scr(ROD[k].sc);y=.05}if(j===2){x+=0;z=[-.62,-.55,.3,.62][i];y=ROD[k].fl?1.12-H*.8*.62:.1}o.position.set(x,y+(1-u)*2,z)})}}};

  /* 장갑과 보안경 */
  const gloves=()=>[K.glove(1),K.glove(-1)];
  MK.safe=()=>{const g=G(),gg=K.goggles(),gs=gloves(),bx=K.carton(g,'준비물');g.add(gg,...gs);const tg=[tag(g,'장갑',-1.75,1.55,1.4,-.8),tag(g,'보안경',1.85,1.55,1.4,-.8)],c=[contact(g,-1.75,.1,3,2.4,.5),contact(g,1.85,.15,2.6,1.4,.5)];
   return{g,items:[{x:-1.75,y:.2,z:.1,w:1.7,h:1.35,pit:.85,n:'장갑',bx:[2.7,.6,2.3,.3]},{x:1.85,y:.4,z:.1,w:1.4,h:1,pit:.45,n:'보안경',bx:[2.4,1.2,1.5,.5]}],noItems:s=>!s.on,fit:s=>s.on?{x:.05,y:.2,z:.3,w:3.8,h:1.55,pit:.7}:{x:0,y:1.2,z:0,w:3.4,h:1.7,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.55),sm(q,.35,.95)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=c[i].visible=U[i]>.5);gs.forEach((o,i)=>{const e=i?1:-1;o.visible=U[0]>.02;o.position.set(-1.75+e*.74,.13+(1-ease(U[0]))*2.4,.35);o.scale.setScalar(1.45*(.6+.4*ease(U[0])));o.rotation.set(-Math.PI/2,0,-e*.1)});gg.visible=U[1]>.02;gg.position.set(1.85,.42+(1-ease(U[1]))*2.4,.45);gg.scale.setScalar(1.25*(.6+.4*ease(U[1])));gg.rotation.x=-.16}}};

  /* ── 물이 담기는 용기: prof = 안쪽 [반지름, 높이] ──
     물의 양은 작은 점을 세어 셈하고, 기울였을 때 물 표면은 수평. 입구보다 높은 물은 흘러나감 */
  const liqM=ju=>phy(ju?'#F08E1E':'#4FAEE4',{transparent:true,opacity:ju?.9:.68,roughness:.12,clearcoat:.6,side:T.DoubleSide,depthWrite:false});
  const smooth=(prof,n)=>{const out=[];for(let i=0;i<prof.length-1;i++){const a=prof[i],b=prof[i+1],m=n||6;for(let j=0;j<m;j++)out.push([a[0]+(b[0]-a[0])*j/m,a[1]+(b[1]-a[1])*j/m])}out.push(prof[prof.length-1]);return out};
  function vessel(prof,o){o=o||{};const Hh=prof[prof.length-1][1],rAt=h=>{for(let i=1;i<prof.length;i++)if(h<=prof[i][1]){const a=prof[i-1],b=prof[i];return a[0]+(b[0]-a[0])*(h-a[1])/((b[1]-a[1])||1)}return prof[prof.length-1][0]};
   const g=G(),t=.05,b0=o.foot||0,out=(o.outer||[[0,0]]).concat(prof.map(q=>[q[0]+t,q[1]+(q[1]===0?-t*.6:0)])),wall=lat(out,56);
   const body=G();g.add(body);body.position.y=b0+t;M(body,wall,glassIn,0,0,0,1).renderOrder=2;M(body,wall,glass,0,0,0,1).renderOrder=6;M(body,wall,edge,0,0,0,1).renderOrder=6;const r=M(body,tor(rAt(Hh)+t/2,.028),rim,0,Hh,0,1);r.rotation.x=Math.PI/2;r.renderOrder=7;
   if(o.foot){M(body,cyl(.09,.13,o.foot-.05,24),glass,0,-(o.foot)/2-.02,0,1).renderOrder=6;M(body,cyl(.09,.13,o.foot-.05,24),edge,0,-(o.foot)/2-.02,0,1).renderOrder=6;const f=lat([[0,0],[.6,0],[.6,.04],[.12,.1]],48);[glass,edge].forEach(m=>M(body,f,m,0,-o.foot-t,0,1).renderOrder=6);const f2=M(body,tor(.6,.022),rim,0,-o.foot-t+.02,0,1);f2.rotation.x=Math.PI/2}
   const m=liqM(o.ju),pl=new T.Plane(new T.Vector3(0,-1,0),0);m.clippingPlanes=[pl];const full=M(body,lat([[0,0]].concat(prof),48),m,0,.01,0,1);full.renderOrder=3;const dm=liqM(o.ju);dm.color.set(o.ju?'#FFB04A':'#8FD3F5');const disc=M(body,new T.CircleGeometry(1,48),dm,0,0,0,1);disc.rotation.x=-Math.PI/2;disc.renderOrder=4;
   const st=.105,P=[];for(let y=st/2;y<Hh;y+=st){const R1=rAt(y);for(let x=-R1;x<=R1;x+=st)for(let z=-R1;z<=R1;z+=st)if(x*x+z*z<=R1*R1)P.push(x,y)}
   const vol=h=>{let a=0;const n=60;for(let i=0;i<n;i++){const q=rAt((i+.5)*h/n);a+=Math.PI*q*q*h/n}return a};const lev=v=>{let a=0,b=Hh;for(let i=0;i<24;i++){const c=(a+b)/2;if(vol(c)<v)a=c;else b=c}return a};
   const buf=new Float32Array(P.length/2),wp=new T.Vector3();
   return{g,body,rAt,H:Hh,lev,b0:b0+t,col(ju){m.color.set(ju?'#F08E1E':'#4FAEE4');dm.color.set(ju?'#FFB04A':'#8FD3F5');m.opacity=ju?.9:.68;dm.opacity=ju?.9:.68},
    /* 똑바로 선 용기에 v만큼 */
    fill(v){const on=v>.004;full.visible=disc.visible=on;if(!on)return;const h=lev(v);g.updateWorldMatrix(true,true);body.getWorldPosition(wp);pl.normal.set(0,-1,0);pl.constant=wp.y+h+.01;disc.position.y=h+.008;disc.scale.setScalar(rAt(h))},
    /* 기울인 용기(회전 z = a)에 처음 v만큼 담겼을 때 → 남은 양을 돌려줌 */
    tilt(v,a){const c=Math.cos(a),q=Math.sin(a),n=buf.length;for(let i=0;i<n;i++)buf[i]=P[i*2]*q+P[i*2+1]*c;const S=buf.slice().sort(),i0=Math.min(n-1,Math.floor(v/(st*st*st))),R1=rAt(Hh),lip=Hh*c-R1*Math.abs(q);const y=Math.min(S[i0],lip);let k=0;while(k<n&&S[k]<y)k++;const left=Math.min(v,k*st*st*st);disc.visible=false;full.visible=left>.02;g.updateWorldMatrix(true,true);body.getWorldPosition(wp);pl.constant=wp.y+y;return left},
    /* 흔들 때: 용기는 기울고 표면은 수평 */
    slosh(v,a){this.tilt(v,a)}}}
  /* 물·주스 줄기 */
  function streamer(p){const g=G();p.add(g);const m=liqM(0);m.opacity=.85;const c=M(g,cyl(.055,.04,1,14),m,0,0,0,1);c.renderOrder=5;return(x,y0,y1,z,on,ju)=>{g.visible=!!on;if(!on)return;m.color.set(ju?'#F08E1E':'#4FAEE4');c.scale.y=Math.max(.05,y0-y1);c.position.set(x,(y0+y1)/2,z||0)}}

  /* 실험 2: 쟁반 위 다섯 가지 */
  const cupP=[[.42,0],[.47,.1],[.6,1.45]],CV=.95;
  function tray(w,d){const g=G(),m=phy('#8FB3CC',{roughness:.4,clearcoat:.3}),s=rshape(w,d,.35),i=rshape(w-.3,d-.3,.25);M(g,ext(s,.08,.02),m);s.holes=[i];M(g,ext(s,.24,.03),m,0,.04,0);contact(g,0,.08,w*1.1,d*1.2,.6);return g}
  function scissors(){const g=G(),st=std('#C9D0D6',{metalness:1,roughness:.24}),hd=phy('#2F68B0',{roughness:.35,clearcoat:.5});[1,-1].forEach(q=>{const h=G();const b=new T.Shape();b.moveTo(-.12,-.05*q);b.lineTo(1.32,.0);b.quadraticCurveTo(.8,.17*q,.1,.13*q);b.lineTo(-.12,.09*q);b.closePath();const bl=M(h,ext(b,.045,.008),st,0,q>0?.05:.0,0);bl.rotation.y=0;
     cane(h,[-.05,.06,-.02*q],[-.5,.07,.2*q],.065,hd);const r=M(h,new T.TorusGeometry(.24,.07,12,36),hd,-.72,.075,.27*q);r.rotation.x=Math.PI/2;r.scale.set(1.25,.85,1);h.rotation.y=.13*q;g.add(h)});M(g,cyl(.055,.055,.13,20),dark,0,.07,0);return g}
  function book(c){const g=G(),cv=phy(c||'#C2453A',{roughness:.55,clearcoat:.2}),pg=tex(canvas(64,128,(x,w,h)=>{x.fillStyle='#FBF7EC';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle='rgba(120,105,80,'+(.1+rnd(i,2)*.22)+')';x.fillRect(0,i*3.2,w,1)}})),pm=std('#FFFFFF',{map:pg,roughness:.9});M(g,box(1.34,.3,1.74),pm,.03,.2,0);M(g,box(1.46,.05,1.86),cv,.02,.025,0);M(g,box(1.46,.05,1.86),cv,.02,.375,0);const sp=M(g,cyl(.2,.2,1.86,20),cv,-.7,.2,0);sp.rotation.x=Math.PI/2;sp.scale.x=.45;
   decal(g,.95,1.2,(x,w,h)=>{x.strokeStyle='rgba(255,245,220,.95)';x.lineWidth=w*.02;x.strokeRect(w*.05,h*.05,w*.9,h*.9);x.fillStyle='#FFF3D6';x.font='800 '+h*.3+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('책',w/2,h*.36);x.fillRect(w*.25,h*.6,w*.5,h*.03);x.fillRect(w*.32,h*.68,w*.36,h*.03)},.08,.402,0,{rx:-Math.PI/2});return g}
  const balM=phy('#EE6E92',{transparent:true,opacity:.62,roughness:.12,clearcoat:1,envMapIntensity:1.2,side:T.DoubleSide,depthWrite:false}),balN=phy('#D9507A',{roughness:.4});
  /* 풍선: 목이 앞쪽 오른쪽을 보고 옆으로 누움. s 1 = 가득 */
  function balloon(){const g=G(),h=G(),a=[];for(let i=0;i<=40;i++){const t=i/40*Math.PI,r=Math.sin(t)*(1-.12*Math.cos(t)*0)*.86;a.push([Math.max(.001,r*(t>2.4?1-(t-2.4)*.35:1)),-Math.cos(t)*-1.02])}const b=M(h,lat(a.reverse(),48),balM,0,0,0,1);b.castShadow=true;b.renderOrder=3;const nk=G();M(nk,lat([[.2,.18],[.1,.05],[.075,-.08],[.12,-.2],[.15,-.21]],24),balN,0,0,0,1);g.add(h);h.add(nk);nk.position.y=-1.0;h.rotation.z=1.15;h.rotation.y=-.35;return{g,h,b,set(s){b.scale.setScalar(s);nk.position.y=-1.02*s;h.position.y=.86*s+.02}}}
  function puddle(p,ju){const s=new T.Shape(),n=28;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=1+.13*Math.sin(a*3+1)+.08*Math.sin(a*5);s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}const m=liqM(ju);m.opacity=.8;const o=M(p,ext(s,.05,.02),m,0,0,0,1);o.renderOrder=3;return o}
  MK.mats=()=>{const g=G(),tr=tray(11.6,3.3),TY=.1;g.add(tr);const N=G();g.add(N);
   const sc=[scissors(),scissors()],bk=[book(),book('#3E7C5A')],cu=[0,1].map(j=>{const v=vessel(cupP,{ju:j});v.col(j);g.add(v.g);return v}),pd=[puddle(g,0),puddle(g,1)],ba=balloon();sc.forEach(o=>{o.scale.setScalar(1.02);N.add(o)});bk.forEach(o=>{o.scale.setScalar(.95);N.add(o)});g.add(ba.g);
   const cs=MX.map((x,i)=>contact(g,x,.05,[2.6,1.9,1.7,1.7,2.4][i],[1.4,2.3,1.6,1.6,1.9][i],.5)),stm=streamer(g),stm2=streamer(g);cs.forEach(c=>c.position.y=TY+.008);
   MATK.forEach((k,i)=>tag(g,MAT[k].n,MX[i],2.02,k==='air'?1.95:1.25,-.6));
   const up=[arrow(g,[MX[0]+1.35,.5,.2],[MX[0]+1.35,1.75,.2],'#FFC93C',.075),arrow(g,[MX[1]+1.05,.5,.2],[MX[1]+1.05,1.75,.2],'#FFC93C',.075)];
   const pf=[0,1,2].map(i=>arrow(g,[0,0,0],[.75,0,0],'#CFE6F5',.045));
   return{g,items:MATK.map((k,i)=>({x:MX[i],y:k==='air'?1:.6,z:0,w:1.5,h:1.15,pit:.42,n:k==='air'?'부푼 풍선':MAT[k].n,bx:[2,1.8,2,.9]})),noItems:s=>!s.on||!!s.fx,fit:s=>s.m&&s.fx||s.up?{x:.15,y:1.15,z:.15,w:6.4,h:1.95,pit:.36}:{x:0,y:.8,z:.25,w:6,h:1.65,pit:.42},
    pose(s,p){const drop=i=>s.on?(s.fx==='tray'?(1-ease(p*1.5-i*.12))*2.6:0):9,vis=i=>!!s.on&&(s.fx!=='tray'||p*1.5-i*.12>0),m=s.m||'',is=k=>s.fx===m+k&&!!m;
     const lift=k=>m!=='h'?0:is(k)?sm(p,.05,.35)*(1-sm(p,.75,1)):s.up&&s.seen[k]?.75:0;
     const l0=lift('sc'),l1=lift('bk');up[0].visible=l0>.1;up[1].visible=l1>.1;
     sc.forEach((o,j)=>{const st=m==='k'&&s.seen.sc;o.visible=vis(0)&&(j===0||!!st);o.position.set(MX[0]+.12+j*.02,TY+drop(0)+l0*1.05+(j?.17+(is('sc')?(1-ease(p*1.6))*1.7:0):0),.05-j*.04);o.rotation.set(0,.5+j*.5,l0*.12)});
     bk.forEach((o,j)=>{const st=m==='k'&&s.seen.bk;o.visible=vis(1)&&(j===0||!!st);o.position.set(MX[1]+j*.03,TY+drop(1)+l1*1.05+(j?.385+(is('bk')?(1-ease(p*1.6))*1.7:0):0),0);o.rotation.set(0,.22-j*.14,0)});
     stm(0,0,0,0,0);stm2(0,0,0,0,0);
     cu.forEach((v,j)=>{const k=j?'ju':'wa',i=2+j,sn=m&&s.seen[k],go=is(k),x=MX[i],v1=CV*(m==='k'?.42:.6);v.g.visible=vis(i);pd[j].visible=!!sn&&(!go||p>.3);const big=(m==='k'?.8:.62)*(go?sm(p,.3,.95):1);pd[j].position.set(x-.05,TY+.01,.72);pd[j].scale.set(Math.max(.01,big),1,Math.max(.01,big*.72));
      if(!go){v.body.rotation.z=0;v.g.position.set(x,TY+drop(i),sn?-.55:0);v.fill(sn?v1:CV)}
      else{const u=sm(p,0,.2)*(1-sm(p,.8,1)),a=1.25*sm(p,.14,.6)*(1-sm(p,.74,.9)),c=Math.cos(a),q=Math.sin(a),px=x-.05;
       /* 컵 입구의 왼쪽 끝이 물웅덩이 위에 오게 기울임 */
       v.g.position.set(x+(px+.6*c+1.45*q-x)*u,TY+1.2*u,.62*u-.55*sm(p,.8,1)*(1-u));v.body.rotation.z=a;const V=CV+(v1-CV)*sm(p,.32,.7);if(a>.02)v.tilt(V,a);else v.fill(V);
       const on=p>.32&&p<.72;(j?stm2:stm)(px,v.g.position.y+v.b0+1.45*c-.6*q,TY+.05,.62,on,j)}});
     const sn=m&&s.seen.air,go=is('air'),z=sn?(go?1-.5*sm(p,.12,.9):.5):1;ba.g.visible=vis(4);ba.g.position.set(MX[4]-.1,TY+drop(4),-.05);ba.set(z);cs[4].scale.setScalar(z);
     pf.forEach((a,i)=>{a.visible=(go&&p>.1&&p<.92)||(!!s.up&&!!sn);if(a.visible){const q=s.up?.5:(p*3+i*.33)%1;a.position.set(MX[4]+.72*z+.35+q*.45,TY+.55*z+(i-1)*.24,.35+(i-1)*.05);a.scale.setScalar(.8)}});
     cs.forEach((c,i)=>{c.visible=!!s.on;if(i===2||i===3)c.position.z=cu[i-2].g.position.z+.05})}}};

  /* ── 실험 3: 모양이 다른 투명한 용기 ㉮ ㉯ ㉰ ── */
  const JX=[-3.1,0,3.1],JPR=[[[.54,0],[.56,.06],[.56,2.45]],smooth([[.2,0],[1.2,1.42]],8),(()=>{const a=[];for(let i=0;i<=22;i++){const h=i/22*2.3;a.push([.48+.52*Math.sin(Math.PI*h/2.3),h])}return a})()];
  const jar=(j,ju)=>vessel(JPR[j],{foot:j===1?.42:0,ju}),LV=Math.PI*.56*.56*1.38;
  const srod=.66,RY=[.07,.5,.07];
  function pen(){const g=G(),b=phy('#262C36',{roughness:.35,clearcoat:.5});M(g,cyl(.1,.1,1.1,24),b,0,.95,0);M(g,cyl(.115,.115,.5,24),phy('#4C5668',{roughness:.35}),0,1.55,0);M(g,cyl(.1,.045,.22,20),phy('#E9EDF0',{roughness:.4}),0,.3,0);M(g,cyl(.04,.018,.2,12),std('#15181D'),0,.1,0);return g}
  const inkM=std('#15181D',{roughness:.6});
  MK.jars=()=>{const g=G(),J=JX.map((x,j)=>{const v=jar(j);g.add(v.g);contact(g,x,.05,[2,2,2.1][j],1.9,.55);tag(g,JARS[j].nm,x,1.32,.62,-.5);return v}),cup=vessel([[.5,0],[.54,.08],[.72,1.5]]);g.add(cup.g);const cc=contact(g,-4.95,.05,2.1,1.9,.5),HX0=JX.map((x,j)=>J[j].lev(LV));
   const ro={};['wood','plastic'].forEach(k=>{ro[k]=JX.map(()=>{const h=G(),o=rod(k);o.scale.setScalar(srod);o.rotation.z=Math.PI/2;o.position.set(H*srod/2,L*srod/2,0);h.add(o);g.add(h);return h})});
   const arc=n=>new T.TorusGeometry(.622,.017,8,60,n),mk=M(J[0].body,arc(2.3),inkM,0,HX0[0],0,1);mk.rotation.set(Math.PI/2,0,0);mk.rotation.z=.42;const pn=pen();g.add(pn);const stm=streamer(g);
   const way=[arrow(g,[-2.2,2.95,0],[-.9,2.95,0],'#FFC93C',.075),arrow(g,[.9,2.95,0],[2.2,2.95,0],'#FFC93C',.075)],bk=(()=>{const q=G();M(q,tube([[2.9,3.35,0],[1.5,3.72,0],[-1.5,3.72,0],[-2.75,3.45,0]],.06,30),std('#7FD0A8',{emissive:'#2E9E6B',emissiveIntensity:.3}),0,0,0,1);const c=M(q,cyl(0,.2,.36,20),std('#7FD0A8',{emissive:'#2E9E6B',emissiveIntensity:.3}),-2.95,3.38,0,1);c.rotation.z=1.95;g.add(q);return q})();
   return{g,items:JX.map((x,j)=>({x,y:1.2,z:0,w:1.7,h:1.4,pit:.12,n:'용기 '+JARS[j].nm,bx:[2.3,2.7,2,1.3]})),noItems:s=>!!s.fx,fit:s=>s.fx?{x:-.4,y:1.95,z:0,w:5.4,h:2.3,pit:.1}:{x:s.cup?-.8:0,y:1.18,z:0,w:s.cup?5.3:4.6,h:1.74,pit:.14},
    pose(s,p){const ju=s.ju||0,i=/^l[wj][0-4]$/.test(s.fx)?+s.fx[2]:-1,pour=i===0||i>1;J.concat(cup).forEach(v=>v.col(ju));
     const Vs=[cup].concat(J),amt=[s.cup?1:0,0,0,0];if(s.q&&s.at>=0)amt[s.at+1]=1;if(s.q&&s.at2!=null)amt[s.at2+1]=1;if(pour&&i!==0)amt[s.from+1]=1;
     J.forEach((v,j)=>{v.g.position.set(JX[j],0,0);v.body.rotation.z=0});cup.g.visible=cc.visible=!!s.cup;cup.g.position.set(-4.95,0,0);cup.body.rotation.z=0;stm(0,0,0,0,0);
     if(pour){const a=i===0?0:s.from+1,b=s.at+1,A=Vs[a],B=Vs[b],d=a===0||a<b?-1:1,hx=a?JX[a-1]:-4.95,tx=JX[b-1],r=A.rAt(A.H),ang=(i===2||i===4?1.95:1.8)*sm(p,.16,.72)*(1-sm(p,.8,.95)),u=sm(p,.0,.2)*(1-sm(p,.84,1)),ty=B.b0+B.H+.32,c=Math.cos(ang),q=Math.sin(ang);
      /* 입구 가장자리가 받는 용기의 가운데 위에 오도록 */
      const lx=-d*(r*c+A.H*q),ly=A.H*c-r*q,gx=tx+d*.12-lx,gy=ty-ly-A.b0;A.g.position.set(hx+(gx-hx)*u,Math.max(0,gy)*u,.02);A.body.rotation.z=d*ang;let left=LV;if(ang>.02&&p<.8)left=A.tilt(LV,d*ang);else if(p>=.8)left=0;else A.fill(LV);if(p>=.76){left=0;A.fill(0)}
      const got=LV-left;B.fill(got);const on=got>.01&&p<.77&&p>.2;stm(tx+d*.05,A.g.position.y+A.b0+ly,B.b0+B.lev(got),0,on,ju);Vs.forEach((v,n)=>{if(n!==a&&n!==b)v.fill(0)})}
     else Vs.forEach((v,n)=>v.fill(amt[n]*LV));
     const dr=s.fx&&i===1;mk.visible=!!s.mark;pn.visible=dr||(!!s.q&&i<0&&s.at===0&&!s.mark);const mp=dr?sm(p,.1,.85):1;if(mk.visible){const n=Math.max(.02,mp)*2.3;if(mk._n!==n){mk._n=n;mk.geometry.dispose();mk.geometry=arc(n)}}
     if(pn.visible){if(dr){const an=.42+mp*2.3;pn.position.set(JX[0]+Math.cos(an)*.64,.05+HX0[0],Math.sin(an)*.64);pn.rotation.set(.55,0,-1)}else{pn.position.set(JX[0]-1.75,.12,.1);pn.rotation.set(0,.3,-Math.PI/2)}}
     ['wood','plastic'].forEach(k=>ro[k].forEach((h,j)=>{h.visible=s.rod[j]===k;if(h.visible){const u=s.fx==='rod'?ease(p*1.25):1,le=[.42,.54,.72][j]*sm(u,.72,1);h.position.set(JX[j]-[.32,.05,.3][j]*sm(u,.6,1),RY[j]+(1-u)*2.4,0);h.rotation.z=-le}}));
     way.forEach(a=>a.visible=!!s.way);bk.visible=!!s.way}}};
  MK.free3=()=>{const g=G(),w=rod('wood'),q=rod('plastic'),C=[0,1].map(j=>{const v=vessel([[.5,0],[.54,.08],[.72,1.5]],{ju:j});v.col(j);g.add(v.g);contact(g,[1.7,3.8][j],.05,2.1,1.9,.55);return v});[w,q].forEach(o=>{o.scale.setScalar(1.15);g.add(o)});const sw=[contact(g,-2.9,.55,3.6,1.1,.5),contact(g,-2.9,-.75,3.6,1.1,.5)];tag(g,'나무 막대',-4.35,1.4,1.55,-.6);tag(g,'플라스틱 막대',-2.1,1.4,1.75,-.6);tag(g,'물',1.7,1.4,.8,-.6);tag(g,'주스',3.8,1.4,1.05,-.6);
   const rg=[0,1,2].map(()=>{const r=M(g,tor(.3,.022),std('#FFC93C',{emissive:'#FFC93C',emissiveIntensity:.4,transparent:true}),0,0,0,1);r.rotation.x=Math.PI/2.3;return r});
   return{g,items:[{x:-2.9,y:.3,z:0,w:2,h:1.05,pit:.55,n:'막대',bx:[3.4,.9,1.9,.35]},{x:1.7,y:.85,z:0,w:1.2,h:1.05,pit:.25,n:'물',bx:[1.6,1.7,1.6,.85]},{x:3.8,y:.85,z:0,w:1.2,h:1.05,pit:.25,n:'주스',bx:[1.6,1.7,1.6,.85]}],noItems:s=>!!s.fx,fit:()=>({x:-.15,y:.75,z:.25,w:5.7,h:1.65,pit:.4}),
    pose(s,p){const u=s.fx==='q1'?ease(p*1.3):s.st?1:0,k=s.fx==='q2'?Math.abs(Math.sin(cl((p-.08)/.84)*Math.PI*3)):0,hit=s.fx==='q2'?(cl((p-.08)/.84)*3)%1:0;w.position.set(-2.9,0,.55-.55*u);w.rotation.y=.06;q.position.set(-2.9+.1*u,(s.st?H*1.15*u+Math.sin(Math.PI*u)*.9:0)+k*.6,-.75+.75*u);q.rotation.y=-.04+.5*u;q.rotation.z=k*.22;if(s.fx==='q2'&&!s.st){q.position.z=-.75+.95*sm(p,0,.12)*(1-sm(p,.9,1));q.position.y+=H*1.15*sm(p,0,.12)*(1-sm(p,.9,1))}sw[1].visible=!s.st||u<.3;sw[0].position.z=w.position.z;
     rg.forEach((r,i)=>{r.visible=s.fx==='q2'&&p>.1&&p<.95;const t=(hit+i/3)%1;r.scale.setScalar(.4+t*1.6);r.material.opacity=1-t;r.position.set(-1.7,.75+t*.35,.25)});
     C.forEach((v,j)=>{const on=s.fx===(j?'q4':'q3'),a=on?Math.sin(p*Math.PI*8)*.2*(1-sm(p,.8,1)):0;v.g.position.set([1.7,3.8][j]+(on?a*.9:0),Math.abs(a)*.5,0);v.body.rotation.z=-a;if(Math.abs(a)>.004)v.tilt(1.45,-a);else v.fill(1.45)})}}};

  /* ── 실험 4: 수조 · 바닥에 구멍 뚫린 컵 · 압축 물휴지 ── */
  const CH=1.95,CR0=.62,CR1=.9,cupG=lat([[.1,CH],[CR0-.05,CH],[CR0,CH-.05],[CR1,.03],[CR1+.04,.0],[CR1+.04,.05]],56),airG=lat([[0,CH-.03],[CR0-.05,CH-.03],[CR0-.03,CH-.08],[CR1-.03,.02],[0,.02]],48);
  const tapeM=phy('#F0C24A',{transparent:true,opacity:.92,roughness:.35,clearcoat:.4}),wipeM=std('#FDFDFB',{roughness:.95,emissive:'#FFFFFF',emissiveIntensity:.18}),wetM=std('#E4EDF2',{roughness:.55,bumpMap:(()=>{const t=tex(canvas(128,128,x=>{x.fillStyle='#777';x.fillRect(0,0,128,128);for(let i=0;i<900;i++){x.fillStyle=i%2?'#aaa':'#444';x.fillRect(rnd(i,1)*128,rnd(i,2)*128,2,2)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});t.repeat.set(3,3);return t})(),bumpScale:1.5});
  function wipeOf(){const g=G(),d=G(),w=G();g.add(d,w);M(d,cyl(.2,.2,.17,32),wipeM,0,-.09,0);[-.008,-.172].forEach(y=>{const q=M(d,tor(.2,.009),std('#9DB0BC'),0,y,0,1);q.rotation.x=Math.PI/2});w.position.x=-.2;[[.38,.3,.34,.62,.11,3,0,-.3,0],[.27,.2,.27,.7,.12,5,-.1,-.56,.05],[.2,.17,.2,.7,.1,8,.16,-.62,-.04]].forEach(a=>M(w,lump(a[0],a[1],a[2],a[3],a[4],a[5]),wetM,a[6],a[7],a[8]));return{g,set(q){d.visible=q<.12;w.visible=q>=.12;w.scale.set(.5+.5*q,.3+.7*q,.5+.5*q)}}}
  /* 뒤집은 컵: 원점 = 입구(아래) 가운데 */
  function holeCup(){const g=G();M(g,cupG,glassIn,0,0,0,1).renderOrder=5;M(g,cupG,glass,0,0,0,1).renderOrder=6;M(g,cupG,edge,0,0,0,1).renderOrder=6;const rg=[[CR0-.02,CH,.022],[CR1+.02,.03,.03],[.1,CH,.02]].map((a,i)=>{const m=M(g,tor(a[0],a[2]),i===2?std('#3E5A6B'):rim,0,a[1],0,1);m.rotation.x=Math.PI/2;m.renderOrder=7;return m});
   const wp=wipeOf();wp.g.position.set(.3,CH-.05,.12);g.add(wp.g);const tp=G();M(tp,box(.62,.022,.34),tapeM,0,0,0,1);tp.position.y=CH+.022;g.add(tp);
   const am=phy('#F7FCFF',{transparent:true,opacity:.6,roughness:.15,envMapIntensity:.6,depthWrite:false}),lo=new T.Plane(new T.Vector3(0,1,0),0),hi=new T.Plane(new T.Vector3(0,-1,0),0);am.clippingPlanes=[lo,hi];const air=M(g,airG,am,0,0,0,1);air.renderOrder=3;
   return{g,wp,tp,/* 물속에서 컵 안 공기: 안쪽 물 높이 yi ~ 바깥 물 높이 yo */air(yi,yo){air.visible=yo-yi>.02;lo.constant=-yi;hi.constant=yo}}}
  const DW=6.6,DH=3.15,DD=3,WL=2.3,RISE={cl:14/320*DH,op:2/320*DH},DX=-1.2;
  MK.dip=()=>dipOf(1);
  function dipOf(){const g=G(),A=aquarium(DW,DH,DD),C=holeCup(),pn=pen(),TX0=G();at(A.g,DX,0,0);g.add(A.g,C.g,pn);const mk=M(g,box(1.15,.055,.03),inkM,DX+DW/2-.75,WL,DD/2+.015,1);mk.renderOrder=9;const cs=contact(g,4.2,.05,2.8,2.6,.55),pt=G();M(pt,box(.62,.022,.34),tapeM);g.add(pt);
   const dn=arrow(g,[DX+1.65,5,0],[DX+1.65,3.75,0],'#FFC93C',.09),rd=arrow(g,[0,1.3,0],[0,.12,0],'#E5533D',.1),bm=phy('#FFFFFF',{transparent:true,opacity:.85,roughness:.05,clearcoat:1}),bg=sph(.09,12),B=[...Array(9)].map(()=>{const b=M(g,bg,bm,0,0,0,1);b.renderOrder=3;return b});
   return{g,items:[{x:DX+DW/2-.75,y:WL,z:DD/2,w:1.3,h:.7,pit:.06,n:'물 높이 표시',bx:[1.6,.7,.3,WL]},{x:DX,y:1.35,z:0,w:1.7,h:1.25,pit:.12,n:'컵 안',bx:[2,2,2,1.1]}],noItems:s=>!!s.fx||!s.mk||!(s.in||!s.cup),fit:s=>/^(in|peel|tilt|finger)/.test(s.fx)?{x:.2,y:2.72,z:0,w:5.6,h:3.05,pit:.14}:s.in?{x:-.6,y:1.5,z:0,w:4.8,h:2.05,pit:.14}:{x:.35,y:1.6,z:0,w:6.7,h:2.3,pit:.2},
    pose(s,p){const fx=s.fx||'',go=fx==='in1'||fx==='in2',out=fx==='peel',rest=[4.2,0,0],top=DH+.32;let x=rest[0],y=0,dp=0;   /* dp 0 물 밖 ~ 1 다 들어감 */
     const path=q=>{const a=sm(q,0,.16),b=sm(q,.1,.34),c=sm(q,.36,.92);x=rest[0]+(DX-rest[0])*b;y=top*a*(1-c)+.12*c;dp=c};
     if(s.cup){if(go)path(p);else if(out)path(1-sm(p,0,.72));else if(s.in){x=DX;y=.12;dp=1}else if(fx==='tilt'||fx==='finger'){const a=sm(p,0,.3)*(1-sm(p,.88,1));x=rest[0]+(DX-rest[0])*a;y=top*a}}
     C.g.visible=!!s.cup;C.g.position.set(x,y,0);const tl=fx==='tilt'?sm(p,.3,.55)*(1-sm(p,.8,.9))*.5:0;C.g.rotation.z=tl;
     /* 컵이 물에 잠긴 만큼 수조 물이 높아짐(막은 컵) */
     const sub=s.cup&&dp>0?cl((WL-y)/(WL-.12)):0,lv=WL+(s.cup?RISE[s.kd]*sub:0);A.set(lv);const inn=s.kd==='cl'?y+.06+.12*sub:lv-Math.max(0,(1-sm(p,.4,.98)))*(go?Math.max(0,lv-y)*.45:0);
     C.air(Math.min(inn,lv),dp>0&&y<lv?Math.min(lv,y+CH):-9);if(!(dp>0&&y<lv))C.air(0,0);
     const wet=s.kd==='op'&&(s.in||0)?(go?sm(p,.68,1):1):0;C.wp.set(wet);C.tp.visible=s.kd==='cl'&&!(s.off&&(!out||p>.72));pt.visible=!!s.off;if(s.off){const q=out?sm(p,.72,.98):1;pt.visible=q>0;pt.position.set(rest[0]-.75*q,CH+.03+Math.sin(q*Math.PI)*.5-CH*q,1.35*q);pt.rotation.set(0,q*.7,0)}
     cs.visible=!!s.cup&&y<.3&&x>3;dn.visible=go&&p>.2&&p<.75;rd.visible=fx==='tilt'||fx==='finger'?p>.25&&p<.88:false;if(rd.visible){if(fx==='finger')rd.position.set(x,y+CH+1.4,0);else{rd.position.set(x-1.5,y+2,0)}}
     const bb=go&&s.kd==='op'&&p>.52&&p<.99;B.forEach((b,i)=>{b.visible=bb;if(bb){const q=(p*5+i/9)%1,t=y+CH;b.position.set(x+Math.sin(i*2.4+q*5)*.12,t+q*Math.max(.05,lv-t+.02),Math.cos(i*3)*.08);b.scale.setScalar(.55+rnd(i,2)*.7);b.visible=t<lv+.05}});
     const dr=fx==='mark',mp=dr?sm(p,.15,.85):1;mk.visible=!!s.mk;mk.scale.x=Math.max(.01,mp);mk.position.x=DX+DW/2-1.325+.575*mp;pn.visible=!!s.pen;if(s.pen){if(dr){pn.position.set(DX+DW/2-1.325+1.15*mp,WL,DD/2+.03);pn.rotation.set(1.0,0,-.55)}else{pn.position.set(2.7,.12,.4);pn.rotation.set(0,.3,-Math.PI/2)}}}}}
  /* 컵 준비하기 */
  MK.cup=()=>{const g=G(),C=holeCup(),W1=wipeOf(),tl=tapeRoll();g.add(C.g,W1.g);g.add(at(tl,2.9,.0,-.2));W1.set(0);contact(g,0,.05,2.8,2.6,.55);const wc=contact(g,-2.6,.1,.9,.9,.6),pt=G();M(pt,box(.62,.022,.34),tapeM);g.add(pt);tag(g,'압축 물휴지',-2.6,1.35,1.8,-.55);tag(g,'셀로판테이프',2.9,1.35,1.9,-.55);
   return{g,items:[{x:.05,y:1.75,z:0,w:1.1,h:.7,pit:.55,n:'컵 바닥의 구멍',bx:[1.6,.7,1.6,1.75]}],noItems:s=>!!s.fx,fit:s=>s.fx?{x:0,y:1.3,z:0,w:4.4,h:2.2,pit:.36}:{x:0,y:.95,z:0,w:4.2,h:1.85,pit:.38},
    pose(s,p){const q=s.on?(s.fx?p:1):0,a=sm(q,.05,.22),b=sm(q,.2,.42),up=s.fx?sm(q,0,.12)*(1-sm(q,.46,.6)):0;C.g.position.y=up*1.0;const inC=q>.42;C.wp.g.visible=inC;C.wp.set(0);W1.g.visible=wc.visible=!inC;wc.visible=q<.05;W1.g.position.set(-2.6+2.9*a,.18+.12*a*(1-b)+b*(up+CH-.23),.1+.02*a);
     const t=sm(q,.6,.92);C.tp.visible=q>=.92||(!s.fx&&!!s.on);pt.visible=q>.55&&!C.tp.visible;pt.position.set(2.3*(1-t),CH+.03+Math.sin((1-t)*1.6)*.9,0);C.air(0,0)}}};
  function tapeRoll(){const g=G(),r=M(g,new T.TorusGeometry(.42,.13,4,48),tapeM,0,.18,0);r.rotation.x=Math.PI/2;r.scale.z=1.35;const c=M(g,cyl(.32,.32,.34,40,1),std('#EFE6D2',{roughness:.9,side:T.DoubleSide}),0,.18,0);c.geometry=new T.CylinderGeometry(.32,.32,.34,40,1,true);contact(g,0,.03,1.5,1.4,.6);return g}
  /* 두 번 견주기: 같은 수조 둘을 나란히 */
  MK.two=()=>{const g=G(),D=['cl','op'].map((kd,i)=>{const A=aquarium(4.6,DH,2.8),C=holeCup(),x=[-3,3][i];g.add(at(A.g,x),at(C.g,x,.12,0));const mk=M(g,box(.9,.055,.03),inkM,x+1.75,WL,1.42,1);mk.renderOrder=9;tag(g,i?'구멍을 막지 않은 컵':'구멍을 막은 컵',x,2.3,2.6,-.4);C.tp.visible=!i;C.wp.set(i);return{A,C,kd}});
   return{g,items:[-3,3].map((x,i)=>({x,y:1.6,z:0,w:2.1,h:1.35,pit:.1,n:i?'구멍을 막지 않은 컵':'구멍을 막은 컵',bx:[4.4,3.1,2.8,1.6]})),noItems:s=>!s.on,fit:()=>({x:0,y:1.45,z:0,w:7,h:2.15,pit:.15}),
    pose(s,p){D.forEach((d,i)=>{const u=s.on?(s.fx?ease(p*1.4):1):0;d.C.g.visible=u>.01;const y=.12;d.C.g.position.y=y;d.A.set(WL+(u>.01?RISE[d.kd]:0));if(d.kd==='cl')d.C.air(y+.18,y+CH);else d.C.air(0,0);const o=d.C.g;o.scale.setScalar(1);})}}};

  /* 준비물 */
  /* 작은 준비물에 담긴 물·주스(기울이지 않음) */
  function cupItem(ju,s){const g=G(),r=[[0,.04],[.42,.04],[.47,.1],[.6,1.45]],wl=lat([[0,0],[.46,0],[.52,.08],[.65,1.5]],48),lm=liqM(ju);lm.side=T.FrontSide;M(g,lat([[0,.05],[.42,.05],[.47,.12],[.55,1.05],[0,1.05]],48),lm,0,0,0,1).renderOrder=3;[[glassIn,2],[glass,6],[edge,6]].forEach(a=>M(g,wl,a[0],0,0,0,1).renderOrder=a[1]);const q=M(g,tor(.65,.025),rim,0,1.5,0,1);q.rotation.x=Math.PI/2;contact(g,.05,0,1.8,1.7,.6);g.scale.setScalar(s||1);return g}
  const jarItem=(j,s)=>{const v=jar(j);v.fill(0);v.g.scale.setScalar(s);return v.g};
  const ITEM={rods(g){RODK.forEach((k,i)=>{const o=rod(k);o.scale.setScalar(.72);o.position.set(0,0,(i-1.5)*.46);o.rotation.y=.12;g.add(o)});contact(g,0,0,2.4,2.2,.4)},
   rodwp(g){['wood','plastic'].forEach((k,i)=>{const o=rod(k);o.scale.setScalar(.78);o.position.set(0,0,i*.6-.3);o.rotation.y=.15;g.add(o)});contact(g,0,0,2.5,1.6,.45)},
   paper(g){const p=sheetOf(2,1.5,[[0,-.36],[0,.02],[0,.4]],.15);p.rotation.y=-.1;g.add(p);contact(g,0,.03,2.3,1.8,.4)},sand(g){const p=sandP(1.9,1.35);p.rotation.y=.1;g.add(p)},
   tank(g){const a=aquarium(2.1,1.15,1.35);a.set(.72);g.add(a.g)},glove(g){gloves().forEach((o,i)=>{const e=i?1:-1;o.scale.setScalar(.95);o.rotation.set(-Math.PI/2,0,-e*.1);o.position.set(e*.44,.1,.2);g.add(o)});contact(g,0,0,2.1,1.9,.45)},
   goggle(g){const o=K.goggles();o.position.set(0,.36,.5);o.rotation.x=-.16;g.add(o);contact(g,0,.1,2.2,1.4,.5)},
   scissors(g){const o=scissors();o.rotation.y=.5;o.position.set(-.05,.02,.1);o.scale.setScalar(.92);g.add(o);contact(g,0,0,2.2,1.3,.5)},book(g){const o=book();o.rotation.y=.3;o.scale.setScalar(.9);g.add(o);contact(g,0,.05,2,2.2,.6)},
   cupw(g){g.add(cupItem(0,.95))},cupj(g){g.add(cupItem(1,.95))},balloon(g){const b=balloon();b.set(.82);g.add(b.g);contact(g,0,.05,1.9,1.6,.5)},
   tray(g){const t=tray(2.1,1.3);t.scale.y=.7;g.add(t);const c=std('#F0DDB4',{roughness:.95});for(let i=0;i<3;i++)M(g,rbox(1.05-.02*i,.11,.72,.1),c,-.1,.13+i*.1,0);M(g,box(.1,.012,.7),std('#D9734A',{roughness:.95}),.2,.44,0)},
   jars(g){[-.75,.02,.74].forEach((x,j)=>g.add(at(jarItem(j,.46),x,0,j===1?.25:-.15)));contact(g,0,0,2.5,1.5,.45)},pen(g){const o=pen();o.rotation.set(0,.35,-Math.PI/2);o.position.set(-.85,.12,.25);g.add(o);contact(g,0,.05,2.1,.8,.5)},
   cup(g){const C=holeCup();C.wp.g.visible=C.tp.visible=false;C.air(0,0);C.g.scale.setScalar(.72);g.add(C.g);contact(g,0,.05,1.9,1.8,.5)},wipe(g){[[-.35,.1],[.35,-.05]].forEach(a=>{const o=wipeOf();o.set(0);o.g.scale.setScalar(1.5);o.g.position.set(a[0],.27,a[1]);g.add(o.g);contact(g,a[0],a[1],.95,.95,.6)})},
   tape(g){const a=tapeRoll();a.position.set(-.5,0,.1);g.add(a);const b=tapeRoll();b.traverse(o=>{if(o.material===tapeM)o.material=phy('#EADFC4',{roughness:.7})});b.scale.setScalar(.78);b.position.set(.62,0,-.05);g.add(b)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&Object.assign({ar:1.25},INTRO[no+k]()),sheet,make}})();
