/* ───────── 입체 실험대: 힘과 우리 생활 ─────────
   값·차례는 data.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md) */
const LAB3=(function(){
 const NM={cp:'색연필',sp:'사인펜',bm:'보드 마커',ru:'자'},HN={cpen:'색연필 묶음',spen:'사인펜 묶음',bag:'지퍼 백',clay:'지퍼 백 + 고무찰흙'};
 const fxi=()=>UI.fx?UI.fx.id:'';
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),st=r.st||{};
  if(s.k==='concl')return no===1?{k:'box',full:1,edge:1,mv:[1,1],g:[4,1]}:no===2?B({2:2},{4:1}):no===3?{k:'esc',on:1,val:'14.6',item:'bm'}:no===4?{k:'spr',on:1,read:160,item:'cpen',eye:''}:{k:'lev',milk:1,press:1,up:1,val:'45'};
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(no===1){
   if(id==='more')return{k:'btl',mv:[UI.mq.bfull?1:0,UI.mq.bempty?1:0],g:[UI.mq.bfull||f==='bfull'?ARM.bfull:0,UI.mq.bempty||f==='bempty'?ARM.bempty:0],fx:f};
   const o={k:'box',full:has('fill')||id==='plan'?1:0,edge:has('place')?1:0,mv:[0,0],g:null,fx:f};
   if(id==='push'||id==='pull')o.mv=['A','B'].map(q=>r.seen[id+q]?1:0);
   if(s.k==='meas')o.g=['A','B'].map(q=>r.seen[id+q]||f===id+q?ARM[id+q]:0);
   return o}
  if(no===2){
   if(id==='center')return{k:'bal',b:{l:{},r:{}},on:r.done.center||f==='center'?1:0,a0:0,a1:0,fx:f==='center'?f:''};
   if(s.k==='pred')return{k:'bal',b:{l:{2:2},r:{}},on:1,a0:-1,a1:-1,fx:''};
   const b=JSON.parse(JSON.stringify(boardOf(id))),an=b.anim;delete b.anim;const a1=boardTilt(b),go=f==='bd';
   return{k:'bal',b,on:1,a0:go&&UI.a0!=null?Math.sign(UI.a0):a1,a1,drop:go&&an?an:'',fx:go?f:''}}
  if(no===3){const on=has('power'),zero=has('zero'),item=id==='weigh'&&st.item?st.item:'';
   if(id==='rank')return{k:'rank',v:['cp','sp','bm','ru'].map(q=>rowDone(q)?r.rec[q].v+' g':'?')};
   if(s.k==='pred')return{k:'rank',v:null};
   return{k:'esc',on:id!=='flat'||r.done.flat||f==='flat'?1:0,val:!on?null:item?ROWS[item].show:zero?'0.0':'1.2',item,hot:UI.mq.hl&&item?1:0,near:id==='level'&&(r.done.level||f)?1:0,fx:f,keep:1}}
  if(no===4){
   if(id==='hang')return{k:'spr',on:r.done.hang||f==='hang'?1:0,read:st.off==null?10:st.off,item:'',from:null,fx:f};
   if(s.k==='pred')return{k:'three'};
   const eye=(id==='hook'||id==='clay')&&st.item&&st.item!=='bag'?st.eye:'',fr=UI.mq.from;
   return{k:'spr',on:1,read:readNow(),item:st.item||'',from:f==='hang2'&&fr!=null?fr:null,eye,screw:f==='screw'?1:0,fx:f==='hang2'||f==='screw'?f:'',keep:1}}
  const D=UI.mq.row?UI.mq.val:null,on=has('meter'),hot=UI.mq.hl?1:0;
  if(id==='meter')return{k:'met',on:on?1:0,val:on?(f==='meter'?'':'0'):null,fx:f};
  if(id==='direct'){const up=r.pend.dir!=null||rowDone('dir'),go=f==='dir';return{k:'dir',up:go||up?1:0,val:String(go||up?D!=null?D:rowDone('dir')?180:r.pend.dir:0),hot,fx:go?f:''}}
  if(id==='lset')return{k:'lev',milk:r.done.lset||f==='lset'?1:0,press:0,up:0,val:null,fx:f};
  if(id==='lever'){const go=f==='lev',up=r.pend.lev!=null||rowDone('lev');return{k:'lev',milk:1,press:1,up:go||up?1:0,val:String(go||up?D!=null?D:45:0),hot,fx:go?f:''}}
  if(id==='sset')return{k:'slo',on:r.done.sset||f==='sset'?1:0,t:0,val:null,fx:f};
  if(id==='slope'){const go=f==='inc'||f==='fast',up=r.pend.inc!=null||rowDone('inc');return{k:'slo',on:1,t:go||up?1:0,val:String(go||up?D!=null?D:40:0),hot,fx:go?f:''}}
  return{k:'lev',milk:1,press:0,up:0,val:null,fx:''}}

 const B=(l,r)=>({k:'bal',b:{l,r},on:1,a0:boardTilt({l,r}),a1:boardTilt({l,r}),fx:''});
 const home=no=>[null,{k:'box',full:1,edge:0,mv:[0,0],yaw:-.2,f:{x:-.1,y:.85,z:0,w:3.6,h:1.15,pit:.45}},Object.assign(B({2:2},{4:1}),{yaw:-.12,f:{x:0,y:1.25,z:0,w:4.6,h:1.45,pit:.25}}),{k:'esc',on:1,val:'14.6',item:'bm',yaw:-.25,f:{x:0,y:.55,z:.1,w:2.7,h:1.3,pit:.5}},{k:'spr',on:1,read:75,item:'clay',f:{x:1.3,y:4.6,z:0,w:3,h:1.35,pit:.04}},{k:'lev',milk:1,press:1,up:1,val:'45',yaw:-.08,f:{x:.4,y:1.7,z:0,w:4.6,h:1.95,pit:.16}}][no];
 const near=(k,o)=>Object.assign({k,f:{x:-.9,y:1,z:0,w:3.3,h:2.1,pit:.4}},o);
 const INTRO={
  '1fill':()=>near('box',{f:{x:-.2,y:1.1,z:0,w:3,h:2.1,pit:.5},full:1,edge:0,mv:[0,0],fx:'fill',p:.62}),'1lift':()=>near('box',{f:{x:-.2,y:1.1,z:0,w:3,h:1.9,pit:.45},full:1,edge:0,mv:[0,0],fx:'liftA',p:.5}),'1push':()=>({k:'box',full:1,edge:1,mv:[0,0],fx:'pushA',p:.4,f:{x:-1.8,y:.7,z:.2,w:3.9,h:2.2,pit:.6}}),'1pull':()=>({k:'box',full:1,edge:1,mv:[0,0],fx:'pullA',p:.4,f:{x:-1.8,y:.7,z:.2,w:3.9,h:2.2,pit:.6}}),
  '2center':()=>B({},{}),'2one':()=>B({2:1},{}),'2two':()=>B({2:1},{2:1}),'2three':()=>B({2:2},{4:1}),
  '3flat':()=>({k:'esc',on:1,val:null,item:''}),'3power':()=>({k:'esc',on:1,val:'0.0',item:'',f:{x:.2,y:.4,z:.8,w:1.9,h:1.1,pit:.8}}),'3weigh':()=>({k:'esc',on:1,val:'8.3',item:'cp'}),'3num':()=>({k:'esc',on:1,val:'8.3',item:'cp',f:{x:-.2,y:.4,z:.7,w:1.7,h:1,pit:.85}}),
  '4hang':()=>({k:'spr',on:1,read:10,item:'',f:{x:0,y:4,z:0,w:3.6,h:4.1,pit:.06}}),'4zero':()=>({k:'spr',on:1,read:0,item:'',f:{x:.9,y:6.5,z:0,w:1.3,h:.9,pit:.02}}),'4hook':()=>({k:'spr',on:1,read:160,item:'cpen',f:{x:.8,y:3.3,z:0,w:3,h:3.3,pit:.05}}),'4eye':()=>({k:'spr',on:1,read:160,item:'cpen',eye:'lv',f:{x:1.9,y:4.38,z:0,w:1.6,h:1.05,pit:.02}}),
  '5meter':()=>({k:'met',on:1,val:'0'}),'5direct':()=>({k:'dir',up:1,val:'180'}),'5lever':()=>({k:'lev',milk:1,press:1,up:1,val:'45'}),'5slope':()=>({k:'slo',on:1,t:1,val:'40'})};
 function sheet(no,cap){
  if(no===1){const w={x:.2,y:1,z:-.1,w:5.4,h:1.95,pit:.6};if(/^들어/.test(cap))return{k:'box',full:1,edge:0,mv:[0,0],g:[4,1],f:w};return{k:'box',full:1,edge:1,mv:[1,1],g:[4,1],f:w}}
  if(no===2){const k=['tilt1','bal1','tilt2','bal2'].find(q=>cap.indexOf(ROWS[q].n)===0);return Object.assign({tilt1:B({2:1},{}),bal1:B({2:1},{2:1}),tilt2:B({2:2},{2:1}),bal2:B({2:2},{4:1})}[k],{f:{x:0,y:1.1,z:0,w:5.3,h:1.6,pit:.16}})}
  if(no===3){const k=Object.keys(NM).find(q=>cap.indexOf(NM[q]+' ·')===0);return{k:'esc',on:1,val:ROWS[k].show,item:k,f:{x:0,y:.5,z:.2,w:2.6,h:1.15,pit:.62}}}
  if(no===4){const k=/^색/.test(cap)?'cpen':/^사/.test(cap)?'spen':'clay';return{k:'spr',on:1,read:HANGW[k]-(k==='clay'?10:0),item:k,f:{x:1,y:6.38-(HANGW[k]-(k==='clay'?10:0))*.0125,z:0,w:1.5,h:.6,pit:0}}}
  return/^직접/.test(cap)?{k:'dir',up:1,val:'180',ar:1.6}:/^지레/.test(cap)?{k:'lev',milk:1,press:1,up:1,val:'45',ar:1.9}:{k:'slo',on:1,t:1,val:'40',ar:1.9}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,escale,arrow,wood,at,cl,ease,sm,steel,dark,glass,glassIn,edge,tint,FF}=K;
  const kraft=std('#D2A971',{roughness:.88,side:T.DoubleSide}),kraft2=std('#B98C52',{roughness:.9,side:T.DoubleSide}),paper=std('#FBFBF8',{roughness:.8}),band=std('#3D7CC9',{roughness:.6}),ink=(x,c,z,t,X,Y)=>{x.fillStyle=c;x.font='800 '+z+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
  /* 복사용지 묶음 */
  function ream(p,x,y,z,s){const g=G();M(g,box(1.3,.2,.92),paper,0,.1,0);M(g,box(.16,.206,.926),band,0,.1,0);at(g,x,y,z,s);p.add(g);return g}
  /* 뚜껑 없는 상자. 앞쪽이 낮아 속이 보임 */
  function crate(l){const g=G(),w=1.75,h=1.1,d=1.25,t=.05;M(g,box(w,t,d),kraft2,0,t/2,0);M(g,box(w,h,t),kraft,0,h/2,-d/2);M(g,box(w,h*.5,t),kraft,0,h*.25,d/2);[-1,1].forEach(s=>{const q=new T.Shape();q.moveTo(-d/2,0);q.lineTo(d/2,0);q.lineTo(d/2,h);q.lineTo(-d/2,h*.5);q.closePath();const m=M(g,new T.ExtrudeGeometry(q,{depth:t,bevelEnabled:false}),kraft,s*w/2-(s>0?t:0),0,0);m.rotation.y=Math.PI/2});
   decal(g,.55,.5,(x,a,b)=>ink(x,'#4A3114',a*.86,l,a/2,b*.54),0,h*.26,d/2+.03);contact(g,0,.05,2.7,2.2,.7);return g}
  const table=g=>{M(g,box(11.4,.24,5),wood('#D8B37E'),0,.12,-.2);M(g,box(.1,.26,5.02),std('#8A5A2B'),-5.68,.125,-.2);return .24};
  /* '팔에 드는 힘' 5칸 기둥 둘 */
  function gauge(g,x,z,nm){const q=G(),on=std('#35B587',{emissive:'#1E8D65',emissiveIntensity:.5,roughness:.4}),off=std('#E9EEF1',{transparent:true,opacity:.5,roughness:.6}),L=[0,1].map(i=>[0,1,2,3,4].map(k=>M(q,box(.7,.3,.5),off,i*1.05-.52,.2+k*.36,0)));
   nm.forEach((t,i)=>tag(q,t,i*1.05-.52,.62,.9,-.5));const c=tag(q,'팔에 드는 힘',0,-.05,2,0);at(q,x,.24,z);g.add(q);const e=[c];c.position.y=2.35;c.position.z=0;
   return(lv,go,p)=>{q.visible=!!lv;c.visible=!narrow();if(lv)L.forEach((a,i)=>a.forEach((m,k)=>{const n=go===i?Math.min(lv[i],Math.floor(cl(p*1.5)*5.01)):lv[i];m.material=k<n?on:off}))}}
  const MK={};
  MK.box=()=>{const g=G(),y0=table(g),Q=['㉮','㉯'].map((l,i)=>{const c=crate(l),R=[];for(let k=0;k<(i?1:4);k++)R.push(ream(c,0,.06+k*.22,0));c.scale.setScalar(1.12);g.add(c);return{c,R}}),ga=gauge(g,4.35,-1.1,['㉮','㉯']),ar=arrow(g,[0,0,0],[1.5,0,0],'#FFC93C',.09),Z=[1.15,-1.2];tag(g,'책상 끝',-5.05,2.02,1.3,-.5);
   return{g,items:[{x:-1,y:1,z:1.05,w:1.6,h:1.2,n:'㉮ 상자',bx:[0,0,0,0]}].slice(1),fit:s=>s.g?{x:0,y:1.05,z:0,w:5.6,h:2.05,pit:.62}:s.edge||s.fx==='place'?{x:-.6,y:.8,z:0,w:5.4,h:2,pit:.6}:{x:-.2,y:.8,z:0,w:4.4,h:1.7,pit:.55},
    pose(s,p){const fx=s.fx||'',m=/^(lift|push|pull)([AB])$/.exec(fx),w=m&&m[1],who=m?(m[2]==='A'?0:1):-1;
     Q.forEach((q,i)=>{const X0=[-1.6,1.3][i],e=fx==='place'?sm(p,.1,.9):s.edge?1:0;let x=X0+(-4.35-X0)*e,y=y0,z=Z[i]*e;if(s.mv[i])x+=5.4;if(who===i){if(w==='lift')y+=.75*sm(p,.05,.35)*(1-sm(p,.72,.98));else x=-4.35+5.4*sm(p,.12,.92)}q.c.position.set(x,y,z);
      q.R.forEach((r,k)=>{const n=i?4:k,u=fx==='fill'?sm(p,n*.18,n*.18+.2):s.full?1:0;r.visible=u>.01;r.position.y=.06+k*.22+(1-u)*2.6})});
     ar.visible=who>=0&&w!=='lift'&&p>.04&&p<.96;if(ar.visible){const c=Q[who].c.position;ar.position.set(w==='push'?c.x-2.7:c.x+1.15,y0+.62,c.z)}
     ga(s.g,who,p)}}};
  /* 물통 */
  const bodyB=lat([[0,.02],[.4,.02],[.46,.08],[.46,1.5],[.4,1.72],[.2,1.9],[.2,2.05]],48),water=tint('#6FC0E8',.75);
  function flask(full){const g=G();if(full)M(g,lat([[0,.05],[.38,.05],[.43,.1],[.43,1.48],[.38,1.66],[0,1.68]],48),water,0,0,0,1).renderOrder=3;M(g,bodyB,glassIn,0,0,0,1).renderOrder=2;M(g,bodyB,glass,0,0,0,1).renderOrder=6;M(g,bodyB,edge,0,0,0,1).renderOrder=5;M(g,cyl(.25,.25,.24,28),phy('#2F6FB8',{roughness:.4}),0,2.12,0);contact(g,0,0,1.5,1.4,.7);return g}
  MK.btl=()=>{const g=G(),y0=table(g),Q=[flask(1),flask(0)],ga=gauge(g,4.35,-1.1,['가득','빈']),ar=arrow(g,[0,0,0],[1.5,0,0],'#FFC93C',.09);Q.forEach(q=>g.add(q));
   return{g,fit:()=>({x:0,y:1.1,z:0,w:5.5,h:2,pit:.42}),pose(s,p){const who=s.fx==='bfull'?0:s.fx==='bempty'?1:-1;Q.forEach((q,i)=>q.position.set(-4+(who===i?5.6*sm(p,.1,.92):s.mv[i]?5.6:0),y0,[1,-1.1][i]));ar.visible=who>=0&&p>.04&&p<.96;if(ar.visible)ar.position.set(Q[who].position.x-2.2,y0+.9,Q[who].position.z);ga(s.g,who,p)}}};

  /* 실험 2 수평 잡기 */
  const cubeM=phy('#E9A62F',{roughness:.38,clearcoat:.5}),fulM=phy('#6F8AA3',{roughness:.4,clearcoat:.4});
  const fulcrum=()=>{const s=new T.Shape();s.moveTo(-.62,0);s.lineTo(.62,0);s.lineTo(.07,1.02);s.lineTo(-.07,1.02);s.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:1.1,bevelEnabled:true,bevelSize:.02,bevelThickness:.02}),fulM);m.position.z=-.55;m.castShadow=m.receiveShadow=true;const g=G();g.add(m);contact(g,0,0,2,1.8,.7);return g};
  function plank(){const g=G(),CW=.86;M(g,box(CW*11.2,.16,1),wood('#E4C08A'),0,.08,0);decal(g,CW*11,.92,(x,w,h)=>{const c=w/11;for(let i=0;i<11;i++){const k=Math.abs(i-5);x.fillStyle=i%2?'rgba(120,75,25,.10)':'rgba(255,255,255,.14)';x.fillRect(i*c,0,c,h);x.fillStyle='rgba(90,55,20,.65)';if(i)x.fillRect(i*c-1,0,2,h)}},0,.166,0,{rx:-Math.PI/2});
   for(let k=1;k<=5;k++)[-1,1].forEach(d=>decal(g,.5,.5,(x,a,b)=>ink(x,'#4A3114',a*.82,String(k),a/2,b*.54),d*CW*k,.172,.24,{rx:-Math.PI/2}));
   decal(g,CW*11,.15,(x,w,h)=>{},0,.08,.51);return{g,CW}}
  MK.bal=()=>{const g=G(),f=fulcrum(),P=plank(),Q=[];g.add(f,P.g);P.g.position.y=1.03;for(let i=0;i<4;i++){const c=M(P.g,rbox(.56,.56,.56,.06),cubeM);Q.push(c)}
   return{g,items:[],fit:()=>({x:0,y:1.15,z:0,w:5.35,h:1.75,pit:.36}),pose(s,p){const q=s.fx?p:1,t=s.a0+(s.a1-s.a0)*(s.fx==='bd'?(sm(q,.35,.8)+Math.sin(cl((q-.8)/.2)*Math.PI)*.06*(s.a1===s.a0?0:1)):1);
     P.g.position.y=1.03+(s.on?(s.fx==='center'?(1-ease(q*1.2))*1.5:0):1.3);P.g.rotation.z=-t*.115;let n=0;
     ['l','r'].forEach(d=>{const o=s.b[d]||{};for(const k in o)for(let i=0;i<o[k];i++){const c=Q[n++];if(!c)return;c.visible=true;const dr=s.drop&&s.drop[0]===d&&s.drop[1]===k&&i===o[k]-1;c.position.set((d==='l'?-1:1)*P.CW*k,.165+i*.57+(dr?(1-ease(q*2.6))*1.6:0),-.16)}});for(;n<4;n++)Q[n].visible=false}}};

  /* 실험 3 전자저울 */
  const ST={cp(g){const b=phy('#D9473A',{roughness:.35,clearcoat:.5}),w=std('#F2D7B5');const a=G();M(a,cyl(.1,.1,1.75,6),b,0,0,0);M(a,cyl(.02,.1,.3,18),w,0,1.02,0);M(a,cyl(0,.028,.09,12),b,0,1.2,0);a.rotation.z=-Math.PI/2;a.position.y=.1;g.add(a)},
   sp(g){const a=G(),k=phy('#2B313D',{roughness:.3,clearcoat:.6});M(a,cyl(.11,.1,1.2,28),phy('#F0F2F5',{roughness:.4}),0,-.3,0);M(a,cyl(.125,.125,.75,28),k,0,.65,0);M(a,cyl(.11,.11,.12,28),k,0,-.95,0);a.rotation.z=-Math.PI/2;a.position.y=.125;g.add(a)},
   bm(g){const a=G(),b=phy('#2F68B0',{roughness:.32,clearcoat:.6});M(a,cyl(.19,.19,1.25,32),phy('#F4F6F8',{roughness:.4}),0,-.35,0);M(a,cyl(.21,.21,.72,32),b,0,.62,0);M(a,cyl(.17,.19,.1,32),b,0,-1.02,0);M(a,cyl(.193,.193,.5,32),b,0,-.35,0);a.rotation.z=-Math.PI/2;a.position.y=.21;g.add(a)},
   ru(g){M(g,box(2.3,.05,.36),phy('#F6D67E',{roughness:.25,clearcoat:.6}),0,.03,0);decal(g,2.26,.34,(x,w,h)=>{x.fillStyle='#5A4512';for(let i=0;i<=75;i++){const X=8+i*(w-16)/75,b=i%5===0;x.fillRect(X,0,1.6,b?h*.42:h*.24)}},0,.058,0,{rx:-Math.PI/2})}};
  const pen=k=>{const g=G();ST[k](g);return g};
  MK.esc=()=>{const g=G(),e=escale(),I={},bub=M(e.g,sph(.035,14),std('#FFFFFF'),0,.52,0,1),lv=M(e.g,cyl(.15,.15,.05,32),phy('#A9E0C2',{roughness:.2,clearcoat:1}),1.12,.47,.42),ri=M(e.g,tor(.07,.008),std('#1F6B4A'),1.12,.503,.42,1),r2=M(e.g,tor(.155,.022),steel,1.12,.49,.42,1);ri.rotation.x=r2.rotation.x=Math.PI/2;g.add(e.g);['cp','sp','bm','ru'].forEach(k=>{I[k]=pen(k);g.add(I[k])});
   [['전원',.62],['영점',1.02]].forEach(a=>decal(e.g,.36,.16,(x,w,h)=>ink(x,'#26323C',h*.86,a[0],w/2,h*.55),a[1],.485,1.27,{rx:-Math.PI/2}));
   return{g,items:[{x:-.42,y:.5,z:1,w:1.05,h:.6,pit:.9,n:'화면',bx:[1.5,.2,.7,.5]},{x:1.12,y:.5,z:.42,w:.42,h:.3,pit:1.05,n:'수준기',bx:[.5,.3,.5,.5]}],noItems:s=>!s.on,fit:s=>s.near?{x:.95,y:.5,z:.45,w:.95,h:.55,pit:.95}:{x:0,y:.65,z:.15,w:3.4,h:1.65,pit:.56},
    pose(s,p){const q=s.fx?p:1;e.g.position.y=s.on?(s.fx==='flat'?(1-ease(q))*.6:0):.6;e.lcd.set(s.fx==='power'&&q<.45?null:s.fx==='zero'&&q<.45?'1.2':s.fx===s.item&&s.item&&q<.5?'0.0':s.val,'g',s.hot);e.bt[0].position.y=.5-(s.fx==='power'&&q<.4?.04:0);e.bt[1].position.y=.5-(s.fx==='zero'&&q<.4?.04:0);
     const w=s.near||s.fx==='level'?Math.exp(-q*5)*(1-q):0;bub.position.set(1.12+Math.sin(q*16)*.05*w,.512,.42);
     for(const k in I){I[k].visible=k===s.item;if(k===s.item)I[k].position.set(0,e.top+.01+(s.fx===k?(1-ease(q*2))*1.6:0),-.25)}}}};
  MK.rank=()=>{const g=G(),X=[[-1.9,-.75],[1.9,-.75],[-1.9,1.15],[1.9,1.15]],ks=['cp','sp','bm','ru'],tg=ks.map((k,i)=>{const o=pen(k);o.scale.setScalar(1.25);o.position.set(X[i][0],0,X[i][1]);g.add(o);contact(g,X[i][0],X[i][1]+.05,3.1,.7,.5);return tag(g,NM[k]+' 14 g',X[i][0],X[i][1]+.68,2.1,-.85)});
   return{g,items:ks.map((k,i)=>({x:X[i][0],y:.1,z:X[i][1],w:1.6,h:.8,pit:.7,n:NM[k],bx:[3,.6,.9,.2]})),fit:()=>({x:0,y:.1,z:.35,w:4,h:1.75,pit:.8}),pose(s){ks.forEach((k,i)=>setTag(tg[i],NM[k]+(s.v?' '+s.v[i]:'')))}}};

  /* 실험 4 용수철저울 */
  const HX=1.05,TOP=6.4,U=.0125,RL=2.98,Y=v=>TOP-.02-U*Math.max(-20,Math.min(210,v));
  function hung(k){const g=G();if(k==='cpen'||k==='spen'){const C=k==='cpen'?['#D9473A','#E9C23B','#2F9E9E','#6C5BC4','#59A83C']:['#2E3440','#B3261E','#2F68B0','#3F7D4E'];C.forEach((c,i)=>{const n=C.length,a=i/n*6.283,m=phy(c,{roughness:.35,clearcoat:.5}),x=Math.cos(a)*.13,z=Math.sin(a)*.13;M(g,cyl(k==='cpen'?.09:.1,k==='cpen'?.09:.1,1.3,k==='cpen'?6:20),m,x,-.95,z);if(k==='cpen'){const t=M(g,cyl(.09,.012,.24,14),std('#F2D7B5'),x,-1.72,z)}else M(g,cyl(.11,.11,.35,20),m,x,-1.5,z)});M(g,cyl(.245,.245,.12,28),std('#B8502F'),0,-.75,0);cane(g,[0,0,0],[0,-.32,0],.018,dark)}
   else{const bg=phy('#D9ECF5',{transparent:true,opacity:.34,roughness:.15,clearcoat:.6,side:T.DoubleSide,depthWrite:false});const s=rshape(1.15,1.35,.12),m=M(g,new T.ExtrudeGeometry(s,{depth:k==='clay'?.36:.08,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:4}),bg,0,-.95,k==='clay'?-.18:-.04,1);m.renderOrder=6;M(g,box(1.18,.07,.1),phy('#C0563A',{roughness:.4}),0,-.36,0);M(g,tor(.07,.02),steel,0,-.17,0);cane(g,[0,0,0],[0,-.12,0],.018,dark);if(k==='clay'){const c=std('#9A5F3C',{roughness:.85}),a=M(g,sph(.34),c,-.1,-1.3,0);a.scale.set(1.15,.8,.8);const b=M(g,sph(.24),c,.2,-1.18,.02);b.scale.set(1,.9,.8)}}return g}
  function spring(){const g=G(),cs=phy('#EAF2F7',{transparent:true,opacity:.28,roughness:.08,clearcoat:1,depthWrite:false});M(g,box(.92,2.98,.42),cs,0,TOP-1.32,0,1).renderOrder=6;M(g,box(.8,2.86,.03),std('#FFFFFF',{roughness:.7}),0,TOP-1.32,-.16);
   /* 눈금: 큰 눈금 25 g, 작은 눈금 5 g */
   const H=2.86,t=tex(canvas(512,1830,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#1F2836';x.font='800 60px '+FF;x.textAlign='right';x.textBaseline='middle';const y=v=>(TOP-1.32+H/2-Y(v))/H*h;for(let v=0;v<=200;v+=5){const b=v%25===0;x.fillRect(w-(b?104:60),y(v)-(b?3:2),b?104:60,b?6:4);if(b)x.fillText(String(v),w-118,y(v)+2)}}));
   M(g,new T.PlaneGeometry(.8,H),new T.MeshStandardMaterial({map:t,roughness:.7}),0,TOP-1.32,-.14,1);
   M(g,box(.98,.2,.48),phy('#5D7486',{roughness:.4}),0,TOP+.36,0);M(g,box(.98,.16,.48),phy('#5D7486',{roughness:.4}),0,TOP-2.86,0);const sc=M(g,cyl(.2,.2,.24,8),phy('#D2A33C',{roughness:.35,metalness:.4}),0,TOP+.58,0);M(g,tor(.13,.03),steel,0,TOP+.82,0);
   const mv=G();g.add(mv);const rd=phy('#E0392C',{roughness:.35,emissive:'#A51A10',emissiveIntensity:.25});M(mv,box(.78,.045,.05),rd,0,0,.02);M(mv,box(.14,.16,.08),rd,-.32,0,.03);M(mv,cyl(.025,.025,RL-.38,12),steel,0,-(RL-.38)/2,.05,1);M(mv,tube([[0,-RL+.38,.05],[0,-RL+.24,.05],[.12,-RL+.12,.05],[0,-RL,.05],[-.12,-RL+.1,.05]],.03,24),steel);
   const pts=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*2*11;pts.push([Math.cos(a)*.1,-i/160,Math.sin(a)*.1])}const coil=M(g,tube(pts,.014,240),steel,.0,TOP+.24,.05,1);return{g,mv,sc,coil,set(v){const y=Y(v);mv.position.y=y;coil.scale.y=Math.max(.05,TOP+.24-y)}}}
  function standArm(g){M(g,rbox(2.6,.16,1.8,.12),dark,-1,0,0);cane(g,[-1.9,.1,0],[-1.9,7.95,0],.075,steel);cane(g,[-2.05,7.6,0],[HX+.15,7.6,0],.06,steel);M(g,box(.34,.34,.34),dark,-1.9,7.6,0);contact(g,-1,.1,4,2.8,.6);cane(g,[HX,7.6,0],[HX,TOP+.92,0],.02,steel)}
  MK.spr=()=>{const g=G(),A=G(),S=spring(),I={};standArm(g);A.position.x=HX;A.add(S.g);g.add(A);['cpen','spen','bag','clay'].forEach(k=>{I[k]=hung(k);S.mv.add(I[k]);I[k].position.set(0,-RL+.02,.05);I[k].scale.setScalar(.8)});
   const eye=G(),rayG=M(g,cyl(.022,.022,1,8),std('#35D39A',{emissive:'#1FAE78',emissiveIntensity:.9}),0,0,0,1);M(eye,sph(.24),phy('#FFFFFF',{roughness:.2,clearcoat:1})).scale.set(1.15,.8,1);M(eye,sph(.12),phy('#2A3A4C',{roughness:.2,clearcoat:1}),-.2,0,0);g.add(eye);const tn=tag(g,'색연필 묶음',HX+2,.4,2.1,0);
   const lb=tag(g,'영점 조절 나사',HX+1.75,0,2,0);lb.position.y=TOP+.58;
   return{g,items:[{x:HX,y:TOP-1.3,z:0,w:1.1,h:1.6,pit:.03,n:'눈금',bx:[1.2,3,.8,TOP-1.3]},{x:HX,y:TOP+.4,z:0,w:.8,h:.5,pit:.05,n:'영점 조절 나사',bx:[1.1,.6,.8,TOP+.6]}],noItems:s=>!s.on,
    fit:s=>s.eye?{x:HX+.75,y:Y(s.read),z:0,w:1.8,h:.95,pit:.02}:{x:.4,y:3.95,z:0,w:3.6,h:4.15,pit:.06},
    pose(s,p,t){const q=s.fx?p:1;let v=s.read;if(s.from!=null&&s.fx==='hang2'){const e=1-Math.exp(-q*6)*Math.cos(q*22);v=s.from+(s.read-s.from)*(q>.985?1:e)}
     A.position.set(HX+(s.on?(s.fx==='hang'?(1-ease(q))*1.6:0):1.9),s.on?0:-2.55,s.on?0:.8);A.rotation.z=s.on?0:-.35;S.set(v);S.sc.rotation.y=s.screw?q*3:0;
     for(const k in I){I[k].visible=k===s.item}tn.visible=!!s.item;if(s.item){setTag(tn,HN[s.item]);tn.position.set(HX+1.75,Math.max(.6,Y(s.read)-RL-.7),0)}lb.visible=s.on&&!s.eye;
     eye.visible=rayG.visible=!!s.eye;if(s.eye){const y=Y(s.read),ey=y+(s.eye==='up'?.6:s.eye==='dn'?-.6:0);eye.position.set(HX+2.2,ey,.3);const a=new T.Vector3(HX+1.95,ey,.3),b=new T.Vector3(HX+.05,y+(s.eye==='up'?-.0:0),.1),d=b.clone().sub(a);rayG.scale.y=d.length();rayG.position.copy(a).addScaledVector(d,.5);rayG.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());const c=s.eye==='lv'?'#35D39A':'#FF6B57';rayG.material.color.set(c);rayG.material.emissive.set(c)}}}};
  MK.three=()=>{const g=G(),X=[-2.6,0,2.6],o=[hung('cpen'),hung('spen')].map((h,i)=>{h.rotation.z=Math.PI/2;h.position.set(X[i]-1,.25,0);g.add(h);contact(g,X[i],0,2.4,1,.6);return h}),c=std('#9A5F3C',{roughness:.85}),a=M(g,sph(.5),c,X[2],.36,0);a.scale.set(1.2,.75,.95);const b=M(g,sph(.34),c,X[2]+.35,.5,.05);b.scale.set(1,.8,.9);contact(g,X[2],0,2,1.5,.7);['색연필 묶음','사인펜 묶음','고무찰흙'].forEach((t,i)=>tag(g,t,X[i],1.15,1.9,-.8));
   return{g,items:X.map((x,i)=>({x,y:.3,z:0,w:1.3,h:.8,pit:.5,n:['색연필 묶음','사인펜 묶음','고무찰흙'][i],bx:[2.2,1,1.2,.4]})),fit:()=>({x:0,y:.25,z:.3,w:4.1,h:1.5,pit:.6})}};

  /* 실험 5 힘 측정기 · 우유 · 지레 · 빗면 */
  const orM=phy('#F08A32',{roughness:.38,clearcoat:.5});
  /* 원점 = 아래 끝(고리 또는 누름판) */
  function fmeter(push){const g=G(),b=G();b.position.y=.62;g.add(b);M(b,(()=>{const s=rshape(1.05,1.7,.2);return new T.ExtrudeGeometry(s,{depth:.36,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4})})(),orM,0,.9,-.18);const l=lcd(b,.84,.46,0,1.35,.25);M(b,cyl(.09,.09,.06,24),phy('#FFFFFF'),-.22,.72,.24).rotation.x=Math.PI/2;M(b,cyl(.09,.09,.06,24),phy('#FFFFFF'),.22,.72,.24).rotation.x=Math.PI/2;['전원','영점'].forEach((t,i)=>decal(b,.34,.16,(x,w,h)=>ink(x,'#5A2F0B',h*.86,t,w/2,h*.55),i*.44-.22,.5,.245));
   M(b,cyl(.07,.07,.42,18),steel,0,-.1,0);if(push)M(g,cyl(.26,.26,.1,32),dark,0,.26,0);else M(g,tube([[0,.36,0],[0,.22,0],[.13,.1,0],[0,-.02,0],[-.13,.08,0]],.035,24),steel);return{g,lcd:l}}
  function milk(s){const g=G(),w=phy('#FBFCFD',{roughness:.45,clearcoat:.3}),b=phy('#3D7CC9',{roughness:.45,clearcoat:.3});M(g,box(.92,1.3,.92),w,0,.65,0);M(g,box(.93,.44,.93),b,0,.62,0);const r=new T.Shape();r.moveTo(-.46,0);r.lineTo(.46,0);r.lineTo(.05,.42);r.lineTo(-.05,.42);r.closePath();const q=M(g,new T.ExtrudeGeometry(r,{depth:.92,bevelEnabled:false}),w,0,1.3,-.46);M(g,box(.07,.2,.92),w,0,1.76,0);M(g,tor(.08,.02),steel,0,1.9,0);decal(g,.7,.34,(x,W,h)=>ink(x,'#FFFFFF',h*.86,'우유',W/2,h*.54),0,.62,.47);contact(g,0,0,1.7,1.6,.6);g.scale.setScalar(s||1);return g}
  const drop1=(g)=>g.children.filter(c=>c.geometry&&c.geometry.type==='PlaneGeometry'&&c.material.depthWrite===false&&c.position.y<.02);
  MK.met=()=>{const g=G(),f=fmeter(0);f.g.rotation.x=-1.05;f.g.position.set(0,.32,1.2);f.g.scale.setScalar(1.25);g.add(f.g);contact(g,0,0,2.4,3.4,.6);return{g,items:[],fit:()=>({x:0,y:.95,z:-.1,w:2.6,h:2,pit:.75}),pose(s,p){f.lcd.set(s.fx&&p<.35?null:s.fx&&p<.7?'3':s.val==null?null:'0','',0)}}};
  MK.dir=()=>{const g=G(),A=G(),f=fmeter(0),m=milk(1);drop1(m).forEach(c=>c.visible=false);contact(g,0,0,2,1.9,.6);A.add(m);f.g.position.y=1.92;A.add(f.g);g.add(A);const ar=arrow(g,[1.25,1.1,0],[1.25,2.5,0],'#FFC93C',.08);
   return{g,items:[{x:0,y:4.1,z:0,w:.9,h:.75,pit:.08,n:'힘 측정기 화면',bx:[1.3,2.4,.8,3.6]}],noItems:s=>!!s.fx,fit:()=>({x:.2,y:2.75,z:0,w:2.4,h:2.95,pit:.12}),pose(s,p){A.position.y=s.up?.75*(s.fx?sm(p,.1,.6):1):0;ar.visible=!!s.fx;f.lcd.set(s.val,'',s.hot)}}};
  MK.lev=()=>{const g=G(),fu=fulcrum(),B=G(),m=milk(.72),f=fmeter(1);fu.position.x=-2.1;g.add(fu,B);B.position.set(-2.1,1.03,0);M(B,box(7.9,.16,1.05),wood('#D9B27C'),2.05,.08,0);drop1(m).forEach(c=>c.visible=false);B.add(m);f.g.scale.setScalar(.95);B.add(f.g);f.g.position.set(5.2,-.02,0);const ar=arrow(g,[4.45,3.2,0],[4.45,2.1,0],'#FFC93C',.08);tag(g,'받침대',-2.1,.95,1.2,-.4);
   return{g,items:[{x:3,y:2.3,z:0,w:1.2,h:.9,pit:.1,n:'힘 측정기 화면',bx:[1.3,2.6,.9,2]}].filter(()=>1),noItems:s=>!s.press||!!s.fx,fit:s=>s.press?{x:.4,y:2,z:0,w:4.5,h:2.25,pit:.18}:{x:.2,y:1.35,z:0,w:4.4,h:1.6,pit:.22},
    pose(s,p){const q=s.fx?p:1,L=.19,a=s.up?(s.fx?L-(L*1.75)*sm(q,.12,.75):-L*.75):L;B.rotation.z=a;m.visible=true;m.position.set(s.milk?-1.25:2.6,s.milk?.16+(s.fx==='lset'?(1-ease(q))*1.7:0):.55,0);f.g.visible=!!s.press;ar.visible=!!s.press&&!!s.fx;f.lcd.set(s.val,'',s.hot)}}};
  MK.slo=()=>{const g=G(),W=G(),big=G();M(big,rbox(2,.1,1.15,.12),orM,0,0,0).rotation.x=Math.PI/2;const bl2=lcd(big,1.7,.8,0,0,.13);big.position.set(-2.7,2.75,-.6);g.add(big);const bt=tag(g,'힘 측정기 화면',-2.7,0,2,0);bt.position.set(-2.7,1.95,-.5);const bl=wood('#C08A4A'),A=[-3.6,.1],Bp=[2.9,1.72],an=Math.atan2(Bp[1]-A[1],Bp[0]-A[0]),L=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]),bk=[0,1,2].map(i=>M(g,box(1.35,.52,1.3),bl,2.55,.26+i*.53,0));contact(g,2.55,.05,2.4,2.2,.7);W.position.set(A[0],A[1],0);W.rotation.z=an;g.add(W);const pl=M(W,box(L+.7,.14,1.2),wood('#DDB986'),L/2+.1,.0,0);const m=milk(.72),f=fmeter(0);drop1(m).forEach(c=>c.visible=false);W.add(m,f.g);f.g.rotation.z=-Math.PI/2;f.g.scale.setScalar(.82);const cd=cane(W,[0,0,0],[1,0,0],.022,dark);
   return{g,items:[],fit:s=>s.val!=null?{x:.2,y:1.75,z:0,w:4.5,h:1.95,pit:.16}:{x:-.2,y:1.15,z:0,w:4.2,h:1.6,pit:.2},
    pose(s,p){const q=s.fx?p:1;const b=s.on?(s.fx==='sset'?q:1):0;bk.forEach((o,i)=>{const u=s.on?ease(cl(b*2.6-i*.35)):i?0:0;o.visible=s.on?u>.01:true;o.position.y=.26+i*.53+(s.on?(1-u)*2:0);if(!s.on)o.position.set(2.55,.26+i*.53,0)});const u=s.on?ease(cl(b*2-1)):0;W.position.y=A[1]+(s.on?(1-u)*1.6:0);W.rotation.z=s.on?an:0;W.position.x=s.on?A[0]:-4.4;pl.visible=true;
     const go=s.fx==='inc'||s.fx==='fast',t=go?(s.fx==='fast'?sm(q,.05,.35):sm(q,.1,.92)):s.t,x=1+t*2.35;m.visible=s.on&&(s.fx!=='sset'||b>.9);m.position.set(x,.07,0);f.g.visible=cd.visible=big.visible=bt.visible=s.val!=null;bl2.set(s.val,'',s.hot);f.g.position.set(x+.95,.78,0);cd.scale.set(1,1,1);cd.position.set(x+.6,.78,0);cd.scale.y=.65;f.lcd.set(s.val,'',s.hot)}}};

  const pk=(k)=>g=>{const o=pen(k);o.scale.setScalar(.85);o.rotation.y=.5;g.add(o);contact(g,0,0,2.2,1,.5)};
  const ITEM={paper(g){for(let i=0;i<5;i++)ream(g,0,i*.2,0,.95);contact(g,0,0,2.1,1.7,.6)},cbox(g){[0,1].forEach(i=>{const c=crate(i?'㉯':'㉮');at(c,i?.5:-.45,0,i?-.4:.35,.55);g.add(c)})},plank(g){const p=plank().g;p.scale.setScalar(.21);p.rotation.y=.35;p.scale.y=.5;p.scale.z=.7;g.add(p);contact(g,0,0,2.4,1.2,.5)},stand(g){g.add(at(fulcrum(),0,0,0,.95))},cube(g){[[-.55,.2],[.1,-.35],[.5,.35]].forEach(a=>{M(g,rbox(.5,.5,.5,.06),cubeM,a[0],0,a[1]);contact(g,a[0],a[1],.9,.9,.6)})},
   escale(g){const e=escale();e.g.scale.setScalar(.62);g.add(e.g)},cpi:pk('cp'),spi:pk('sp'),bmi:pk('bm'),ruler:pk('ru'),
   sscale(g){const s=spring();s.set(10);s.g.scale.setScalar(.3);s.g.rotation.set(-Math.PI/2,0,-.5);s.g.position.set(-.35,.2,1.15);const w=G();w.add(s.g);g.add(w);contact(g,0,0,1.6,2,.5)},stand2(g){const s=G();M(s,rbox(1.5,.1,1,.1),dark,0,0,0);cane(s,[-.5,.08,0],[-.5,1.75,0],.05,steel);cane(s,[-.6,1.6,0],[.65,1.6,0],.04,steel);g.add(s);contact(g,0,0,2.1,1.5,.6)},
   bundle(g){const h=hung('cpen');h.rotation.set(0,0,Math.PI/2);h.position.set(-.8,.22,0);h.scale.setScalar(.85);g.add(h);contact(g,0,0,2,1,.5)},sbundle(g){const h=hung('spen');h.rotation.set(0,0,Math.PI/2);h.position.set(-.8,.22,0);h.scale.setScalar(.85);g.add(h);contact(g,0,0,2,1,.5)},clay(g){const c=std('#9A5F3C',{roughness:.85}),a=M(g,sph(.5),c,-.1,.36,0);a.scale.set(1.2,.75,.95);const b=M(g,sph(.34),c,.35,.5,.05);b.scale.set(1,.8,.9);contact(g,0,0,1.9,1.5,.7)},zip(g){const h=hung('bag');h.rotation.x=-1.25;h.position.set(0,.45,-.8);g.add(h);contact(g,0,0,1.6,1.7,.4)},
   fmeter(g){const f=fmeter(0);f.g.rotation.x=-1.3;f.g.scale.setScalar(.68);f.g.position.set(0,.2,.75);g.add(f.g);contact(g,0,0,1.4,2,.5)},milk(g){g.add(milk(.8))},plank2(g){[0,1].forEach(i=>{const m=M(g,box(2,.1,.5),wood('#D9B27C'),i*.1,.06+i*.11,i*.25-.1);m.rotation.y=.2+i*.12});contact(g,0,0,2.4,1.3,.5)},fulcrum(g){g.add(at(fulcrum(),0,0,0,.95))},blocks(g){[0,1,2].forEach(i=>M(g,box(1.2,.42,.9),wood('#C08A4A'),i%2*.04,.21+i*.43,0));contact(g,0,0,1.9,1.6,.7)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
