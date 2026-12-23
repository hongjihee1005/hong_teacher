/* ───────── 입체 실험대: 물체의 운동 ─────────
   값·차례·판정은 data.js·app_body.js 그대로(MODEL·TAB·초시계), 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   교실·공원 사진은 draw.js의 room()·park() 그림을 그대로 사진에 그려 넣음(사람 모형은 만들지 않음).
   달리는 자동차와 초시계는 그리는 순간의 시각으로 자리·숫자를 구함 → 화면의 자동차와 누른 때의 시간이 어긋나지 않음 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 /* 결론: 그림은 왼쪽, 오른쪽은 내 기록 */
 const cam=(x,y,w,pit,z)=>narrow()?{x,y,z:z||0,w:w*1.04,h:w*.3,pit}:{x:x+w*1.32,y,z:z||0,w:w*2.36,h:w*.3,pit};
 const tb=()=>TAB().map(t=>[t[0],t[1],t[2],t[3]]);
 const T2=o=>Object.assign({k:'t2',line:1,tape:150,cars:1,pos:[0,0],key:0},o),T3=o=>Object.assign({k:'t3',line:1,fin:1,fx:''},o);
 function live(){const r=R(),s=curStep(),id=s.id,no=V().no,f=fxi();
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(s.k==='concl')return[null,{k:'pair',w:'room',c:2,f:cam(0,1.35,5.7,.06)},T2({pos:[MODEL.dist.R,MODEL.dist.B],f:cam(-.1,0,7.7,.85)}),{k:'two3',f:cam(0,0,7.3,.8)},{k:'tab',tb:tb(),v:1,sp:spOf(),f:cam(-1.7,1.5,3.8,.05)}][no];
  return[null,L1,L2,L3,L4][no](s,id,r,f)}
 function L1(s,id,r,f){
  if(id==='tri')return{k:'cam',on:has('tri')?1:0,t:0,fx:f};
  if(id==='shot'){const k=seqK('ph',['p1','p2']);
   if(f==='p1')return{k:'cam',on:1,t:0,sn:'p1',fx:f};
   if(f==='p2')return{k:'cam',on:1,t:0,sn:'p2',ph:1,fx:f};
   if(k<2)return{k:'cam',on:1,t:0,ph:k,fx:''};
   return{k:'pair',w:'room',c:2,fx:''}}
  if(id==='park'){const k=seqK('pk',['k1v','k2v']);return{k:'pair',w:'park',c:k,fx:f}}
  return{k:'cam',on:1,t:0,fx:''}}
 function L2(s,id,r,f){
  if(id==='line')return{k:'t2',line:has('line')?1:0,tape:0,fx:f};
  if(id==='tape')return{k:'t2',line:1,tape:has('tape')?150:0,fx:f};
  if(id==='tri')return{k:'t2',line:1,tape:150,tp:has('tri')?2:1,br:has('tri')?1:0,fx:f};
  if(id==='wind')return T2({cars:has('wind')?1:2,br:1,fx:f});
  if(id==='run'){if(f==='run'){const p=fxP()*6.2;return T2({br:1,cl:1,go:1,head:p<.8?'출발!':'',fx:f})}
   return T2(has('run')?{br:1,cl:1,sec:5,pos:[MODEL.dist.R,MODEL.dist.B],head:'5초 뒤 사진'}:{br:1,cl:1,sec:0})}
  if(id==='read'){const k=seqK('zm',['zR','zB']),dR=rowDone('dR'),dB=rowDone('dB');return{k:'zoom',c:k,see:k===0?'':k===2&&!f&&narrow()?(dR?'B':'R'):k===1?(dR&&!f?'':'R'):f==='zB'||dR&&!dB?'B':'',fx:f}}
  return T2({br:1})}
 function L3(s,id,r,f){
  if(id==='line')return{k:'t3',line:has('line')?1:0,fin:0,roll:1,fx:f};
  if(id==='finish')return{k:'t3',line:1,fin:has('finish')?1:0,roll:1,fx:f};
  if(id==='runG'||id==='runY'){const c=id==='runG'?'G':'Y',rs=runState(c),v=100/MODEL.T[c],run=UI.run&&UI.run.k===c,st=r.st;
   if(run)return T3({c,sw:'',run:{t0:UI.run.t0,sa:UI.run.stopAt,v},head:UI.run.stopAt==null?'':'초시계를 멈춘 순간의 자동차(흐린 그림)'});
   if(rs.ok)return T3({c,pos:118,gh:Math.min(118,v*st.sw[c]/100),sw:swTxt(st.sw[c]),head:'초시계를 멈춘 순간의 자동차(흐린 그림)'});
   const w=f==='w'+c;return T3({c,pos:0,out:rs.wound||w?0:1,fx:w?f:'',sw:rs.miss!=null?swTxt(rs.miss):'00.00',gh:rs.miss!=null?Math.min(118,v*rs.miss/100):null,head:rs.miss!=null?'지난번에 초시계를 멈춘 순간(흐린 그림)':''})}
  return T3({c:'G',pos:0,c2:'Y'})}
 function L4(s,id,r,f){const o={k:'tab',tb:tb(),v:1,sp:['','','',''],fx:''};
  if(id==='table'){o.v=has('table')?1:0;o.fx=f}
  if(id==='calc1'||id==='calc2'){const a=id==='calc1'?[['qR','qB'],['sR','sB']]:[['qG','qY'],['sG','sY']];o.sp=spOf();const e=exprAt(...a);if(e!=null)o.ex=e;o.fx=f}
  if(id==='order'&&seqK('od',['ordr'])>=1){o.sp=spOf();o.fx=f}
  if(id==='more')return{k:'trans',v:f==='m4'||UI.mq.both||r.more.a!=null?1:0,tr:MODEL.trans,fx:f};
  return o}
 const home=no=>[null,{k:'cam',on:1,t:0,ar:2,f:{x:0,y:2,z:0,w:3.4,h:2.15,pit:.08}},T2({ar:2,yaw:-.3,f:{x:-3.5,y:.1,z:0,w:3.1,h:1.7,pit:.6}}),T3({c:'G',pos:0,sw:'00.00',ar:2,f:{x:-1.9,y:.45,z:-.5,w:4.1,h:1.95,pit:.55}}),{k:'tab',tb:tb(),v:1,sp:['','','',''],ar:2,f:{x:-1.7,y:1.5,z:0,w:3.8,h:1.75,pit:.04}}][no];
 const card=(a)=>({k:'card',a,ar:1.25});
 const INTRO={
  '1tri':()=>({k:'cam',on:1,t:0,ar:1.25}),'1shot':()=>({k:'cam',on:1,t:0,sw:'05.00',ar:1.25,f:{x:.9,y:2,z:0,w:3.9,h:2.6,pit:.08}}),
  '1cmp':()=>({k:'pair',w:'room',c:1,q:1,ar:1.25,f:{x:0,y:1.3,z:0,w:5.5,h:3,pit:.12}}),'1park':()=>({k:'pair',w:'park',c:1,ar:1.25,f:{x:-2.35,y:1.65,z:0,w:2.5,h:1.9,pit:.08}}),
  '2line':()=>({k:'t2',line:1,tape:150,ar:1.25,f:{x:-3,y:0,z:0,w:2.6,h:2,pit:.7}}),'2tri':()=>({k:'t2',line:1,tape:150,tp:2,ar:1.25}),
  '2run':()=>T2({ar:1.25,yaw:-.3,f:{x:-3.9,y:.1,z:0,w:2.4,h:1.9,pit:.55}}),'2read':()=>({k:'zoom',c:0,bare:1,mg:1,ar:1.25,f:{x:0,y:1.45,z:0,w:3.5,h:2.1,pit:.08}}),
  '3line':()=>({k:'t3',line:1,fin:0,ar:1.25,f:{x:-3,y:0,z:0,w:2.6,h:2,pit:.7}}),'3finish':()=>T3({ar:1.25,f:{x:-.4,y:0,z:0,w:4.7,h:2,pit:.75}}),
  '3go':()=>T3({c:'G',pos:0,sw:'00.00',ar:1.25,f:{x:-2.4,y:.5,z:-.6,w:3.2,h:2,pit:.5}}),'3stop':()=>T3({c:'G',pos:100,ar:1.25,f:{x:2.6,y:.1,z:0,w:2.3,h:1.6,pit:.6}}),
  '4table':()=>({k:'tab',tb:tb(),v:1,sp:['','','',''],ar:1.25,f:{x:-1.7,y:1.5,z:0,w:3.7,h:1.7,pit:.03}}),'4calc':()=>card(['속력 =','이동 거리 ÷ 걸린 시간']),'4round':()=>card(['소수 둘째 자리에서','반올림해요']),
  '4order':()=>({k:'tab',tb:tb(),v:1,sp:['?','?','?','?'],ar:1.25,f:{x:-1.7,y:1.5,z:0,w:3.7,h:1.7,pit:.03}})};
 function sheet(no,cap){
  if(no===1)return/공원/.test(cap)?{k:'pair',w:'park',c:2,ar:2.6,f:{x:0,y:1.5,z:0,w:4.7,h:1.75,pit:.05}}:{k:'pair',w:'room',c:2,ar:3.2,f:{x:0,y:1.3,z:0,w:5.6,h:1.55,pit:.05}};
  if(no===2)return T2({pos:[MODEL.dist.R,MODEL.dist.B],f:{x:-.3,y:0,z:0,w:6.3,h:1.9,pit:.9}});
  if(no===3){const m=/초시계 (\S+)초/.exec(cap);return T3({c:/^초록/.test(cap)?'G':'Y',pos:100,sw:m?m[1]:'',f:{x:0,y:.35,z:-.4,w:5.3,h:2.1,pit:.7}})}
  return{k:'tab',tb:tb(),v:1,sp:spOf(),f:{x:-1.7,y:1.5,z:0,w:3.8,h:1.62,pit:.02}}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,arrow,magnifier,wood,at,cl,ease,sm,steel,dark,glass,FF}=K;
  const HP=Math.PI/2,LP=(a,b,p)=>a+(b-a)*p,MK={};
  const hop=(o,a,b,p,h)=>{const q=sm(p,0,1);o.position.set(LP(a[0],b[0],q),LP(a[1],b[1],q)+Math.sin(q*Math.PI)*(h==null?.9:h),LP(a[2],b[2],q))};

  /* ── draw.js 그림 글을 그대로 칠하기(교실·공원 사진) ── */
  const DP=new DOMParser(),PC={};
  function rast(x,src,W){const doc=PC[src]||DP.parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+src+'</svg>','image/svg+xml').documentElement;x.save();x.scale(W[0],W[0]);
   const tf=t=>{(t.match(/\w+\([^)]*\)/g)||[]).forEach(q=>{const n=q.slice(0,q.indexOf('(')),a=q.slice(q.indexOf('(')+1,-1).split(/[ ,]+/).map(Number);if(n==='translate')x.translate(a[0],a[1]||0);else if(n==='scale')x.scale(a[0],a.length>1?a[1]:a[0]);else if(n==='rotate'){if(a.length>2)x.translate(a[1],a[2]);x.rotate(a[0]*Math.PI/180);if(a.length>2)x.translate(-a[1],-a[2])}})};
   const path=(e,A)=>{const n=e.tagName,v=k=>+(A(k)||0),p=new Path2D();if(n==='rect'){const r=v('rx');r&&p.roundRect?p.roundRect(v('x'),v('y'),v('width'),v('height'),r):p.rect(v('x'),v('y'),v('width'),v('height'))}else if(n==='circle')p.arc(v('cx'),v('cy'),v('r'),0,7);else if(n==='ellipse')p.ellipse(v('cx'),v('cy'),v('rx'),v('ry'),0,0,7);else if(n==='line'){p.moveTo(v('x1'),v('y1'));p.lineTo(v('x2'),v('y2'))}else if(n==='path')return new Path2D(A('d'));return p};
   const go=(e,st)=>{if(e.nodeType!==1||e.tagName==='clipPath')return;const A=k=>e.getAttribute(k),s=Object.assign({},st);['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'].forEach(k=>{if(A(k)!=null)s[k]=A(k)});x.save();if(A('opacity'))x.globalAlpha*=+A('opacity');if(A('transform'))tf(A('transform'));
    if(A('clip-path')){const c=doc.querySelector('[id="'+A('clip-path').slice(5,-1)+'"]').firstElementChild;x.clip(path(c,k=>c.getAttribute(k)))}
    if(e.tagName==='g'||e.tagName==='svg')for(const c of e.childNodes)go(c,s);
    else if(e.tagName==='text'){x.font=(A('font-weight')||400)+' '+A('font-size')+'px '+FF;x.textAlign=A('text-anchor')==='middle'?'center':'left';x.fillStyle=s.fill;x.fillText(e.textContent,+A('x'),+A('y'))}
    else{const p=path(e,A);if(s.fill!=='none'&&e.tagName!=='line'){x.fillStyle=s.fill;x.fill(p)}if(s.stroke&&s.stroke!=='none'){x.strokeStyle=s.stroke;x.lineWidth=+(s['stroke-width']||1);x.lineCap=s['stroke-linecap']||'butt';x.lineJoin=s['stroke-linejoin']||'miter';x.stroke(p)}}
    x.restore()};go(doc,{fill:'#000'});x.restore()}
  /* 그림을 그려 넣는 판(화면·사진·표). draw(열쇠, 함수): 열쇠가 같으면 다시 그리지 않음 */
  function screen(p,w,h,px,x,y,z,o){const c=canvas(px,Math.round(px*h/w),()=>{}),t=tex(c),m=M(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(Object.assign({map:t,toneMapped:false},o||{})),x,y,z,1);let k0=null;m.draw=(k,f)=>{if(k===k0)return;k0=k;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);t.needsUpdate=true};return m}

  /* ── 스마트 기기 · 삼각대 ── */
  const body=phy('#1B2129',{roughness:.28,clearcoat:.9}),side=phy('#59636E',{roughness:.3,metalness:.7}),alu=std('#AEB7BF',{metalness:.9,roughness:.32}),rub=std('#23282E',{roughness:.85});
  /* 가로로 든 스마트 기기: 화면 너비 w, 원점은 아래 가운데, 화면은 앞(+z) */
  function phone(w,h,px){const g=G(),b=w*.035,W=w+b*4.4,H=h+b*2,d=w*.03;const e=M(g,ext(rshape(W,H,H*.13),d,d*.28),side,0,H/2,-d/2);e.rotation.x=HP;const f=M(g,ext(rshape(W*.988,H*.976,H*.12),d*.2,0),body,0,H/2,d*.46);f.rotation.x=HP;
   const s=screen(g,w,h,px||1040,0,H/2,d*.7+.004);const c=M(g,cyl(b*.32,b*.32,.01,20),phy('#0A0D11',{roughness:.1,clearcoat:1}),W/2-b*1.05,H/2,d*.7,1);c.rotation.x=HP;[.28,.4].forEach(u=>M(g,box(W*.07,d*.3,d*.34),side,-W*u,H+d*.08,0));return{g,s,H,W}}
  /* 삼각대: 원점은 바닥, 머리(집게 아래)의 높이 h */
  function tripod(h,s){const g=G(),y=h-.34*s;M(g,cyl(.075*s,.075*s,h*.62,20),alu,0,h*.62,0);M(g,cyl(.17*s,.13*s,.2*s,28),dark,0,y,0);M(g,cyl(.1*s,.12*s,.12*s,24),dark,0,h-.12*s,0);M(g,cyl(.13*s,.13*s,.05*s,28),alu,0,h-.2*s,0);
   const hd=cane(g,[0,h-.2*s,0],[.62*s,h-.42*s,.32*s],.028*s,alu);M(g,sph(.075*s,18),rub,.62*s,h-.42*s,.32*s).scale.set(1.5,1,1);
   [-.3,.3,1].forEach(q=>{const a=q*Math.PI,R0=Math.max(.75*s,h*.5),fx=Math.sin(a)*R0,fz=Math.cos(a)*R0,A=[Math.sin(a)*.13*s,y,Math.cos(a)*.13*s],B=[fx,.05*s,fz],m=[LP(A[0],B[0],.58),LP(A[1],B[1],.58),LP(A[2],B[2],.58)];cane(g,A,m,.062*s,dark);cane(g,m,B,.042*s,alu);const cl0=M(g,cyl(.08*s,.08*s,.12*s,18),rub,...m);cl0.quaternion.copy(g.children[g.children.length-2].quaternion);M(g,sph(.062*s,14),rub,B[0],.05*s,B[2]);
    cane(g,[0,h*.36,0],[LP(A[0],B[0],.5),LP(A[1],B[1],.5),LP(A[2],B[2],.5)],.022*s,alu)});contact(g,0,0,h*1.5,h*1.2,.45);
   /* 기기를 무는 집게 */
   M(g,box(.5*s,.07*s,.2*s),dark,0,h-.03*s,0);M(g,box(.42*s,.26*s,.05*s),dark,0,h+.12*s,-.12*s);return g}

  /* ── 사진 한 장(흰 테두리 인화지, 나무 받침) ── */
  function print(w,h,px,o){const g=G(),q=G();q.position.y=.13;q.rotation.x=-.1;g.add(q);const b=.13;M(q,box(w+b*2,h+b*2,.035),std('#FDFDFB',{roughness:.55}),0,h/2+b,-.02);const s=screen(q,w,h,px||1280,0,h/2+b,.004);const bk=M(q,new T.PlaneGeometry(w,h),std('#D9E0E5',{roughness:.8}),0,h/2+b,.003,1);
   M(g,rbox(w*.34,.2,.5,.05),wood('#B98A56'),0,0,.02);contact(g,0,.05,w*1.15,1.5,.5);return{g,s,bk,q}}
  const qtex=(x,w,h)=>{x.fillStyle='#EEF2F5';x.fillRect(0,0,w,h);x.fillStyle='#6A7885';x.font='800 '+h*.5+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('?',w/2,h*.54)};

  /* ── 태엽 자동차: 앞부분 끝이 x=0, 길이 1, 앞(+x)으로 달림 ── */
  const CC={R:['#E2452F','#A52F1D'],B:['#2F6DB5','#1C4579'],G:['#23A65A','#14703A'],Y:['#F4C211','#B98C00']},tire=std('#1E2125',{roughness:.8}),chrome=phy('#E2E7EB',{metalness:1,roughness:.16}),brass=phy('#D6AE3A',{metalness:.85,roughness:.28}),win=phy('#22384A',{roughness:.08,clearcoat:1,envMapIntensity:1.6}),lamp=phy('#FFF3C4',{roughness:.15,clearcoat:1,emissive:'#FFE9A0',emissiveIntensity:.25}),white=phy('#F7F8F9',{roughness:.35,clearcoat:.7});
  const side2=(a,w,bv,mat,g)=>{const s=new T.Shape();s.moveTo(...a[0]);a.slice(1).forEach(p=>p.length>2?s.quadraticCurveTo(...p):s.lineTo(...p));s.closePath();const m=M(g,new T.ExtrudeGeometry(s,{depth:w-bv*2,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:4,curveSegments:14}),mat,0,0,-w/2+bv);return m};
  const cg={};
  function car(c,ghost){const g=G(),ma=ghost?phy(CC[c][0],{transparent:true,opacity:.34,depthWrite:false,roughness:.4}):null,P=m=>ma||m,col=P(phy(CC[c][0],{roughness:.24,clearcoat:1,clearcoatRoughness:.08})),dk=P(phy(CC[c][1],{roughness:.35,clearcoat:.6}));
   side2([[-.93,.12],[-.07,.12],[-.03,.12,-.035,.17],[-.045,.235,-.13,.25],[-.36,.285],[-.9,.3],[-.955,.3,-.95,.22]],.47,.035,col,g);
   side2([[-.37,.29],[-.47,.41,-.52,.415],[-.72,.415],[-.79,.41,-.86,.3]],.36,.03,P(win),g);
   M(g,rbox(.3,.05,.33,.05),col,-.62,.425,0);[[-.43,-1],[-.43,1],[-.63,1],[-.63,-1]].slice(2).forEach(a=>M(g,box(.035,.13,.02),col,a[0],.36,a[1]*.185));
   /* 바퀴 덮개와 바퀴 */
   [-.22,-.76].forEach(x=>{const f=M(g,new T.CylinderGeometry(.155,.155,.545,28,1,false,-HP,Math.PI),dk,x,.125,0);f.rotation.x=HP;f.rotation.order='YXZ';f.rotation.set(HP,0,0);[-1,1].forEach(z=>{const w=M(g,cyl(.115,.115,.11,30),P(tire),x,.115,z*.235);w.rotation.x=HP;const h=M(g,cyl(.062,.062,.115,22),P(chrome),x,.115,z*.237);h.rotation.x=HP})});
   /* 앞: 범퍼(앞부분 끝 x=0) · 등 · 그릴 */
   M(g,box(.05,.06,.5),P(chrome),-.025,.115,0);[-1,1].forEach(z=>{const l=M(g,sph(.05,18),P(lamp),-.052,.2,z*.155);l.scale.x=.6});M(g,box(.012,.07,.17),P(dark),-.032,.19,0);M(g,box(.04,.05,.44),P(chrome),-.965,.13,0);
   if(!ghost){const st=M(g,box(.24,.004,.09),white,-.24,.274,0);st.rotation.z=-.15;M(g,box(.26,.004,.09),white,-.62,.478,0);contact(g,-.5,0,1.5,.95,.7)}
   /* 태엽 열쇠: 뒤쪽 축을 돎 */
   const k=G();k.position.set(-.985,.24,0);g.add(k);const ax=M(k,cyl(.016,.016,.1,12),P(brass),-.045,0,0);ax.rotation.z=HP;[-1,1].forEach(s=>{const r=M(k,tor(.062,.02),P(brass),-.11,s*.082,0);r.rotation.y=HP});M(k,box(.035,.06,.035),P(brass),-.105,0,0);g.key=k;return g}

  /* ── 색 테이프 · 줄자 ── */
  function roll(c){const g=G(),m=phy(c,{roughness:.32,clearcoat:.5});M(g,lat([[.25,.0],[.42,.0],[.43,.02],[.43,.24],[.42,.26],[.25,.26]],48),m);M(g,new T.CylinderGeometry(.252,.252,.262,40,1,true),std('#C7A677',{roughness:.9,side:T.DoubleSide}),0,.13,0);contact(g,0,0,1.2,1.1,.55);return g}
  const BLW=.3,yel='#FFD433';
  const blade=(x,w,h,n)=>{x.fillStyle=yel;x.fillRect(0,0,w,h);x.fillStyle='#1E2126';x.textAlign='center';x.textBaseline='middle';const c=w/n;for(let i=0;i<=n;i++){const b=i%10===0,m=i%5===0,X=Math.min(w-3,Math.max(2,i*c));x.fillRect(X-(b?2.5:1.2),0,b?5:2.4,h*(b?.4:m?.3:.18));if(b&&i&&i<n){x.font='800 '+h*.5+'px '+FF;x.fillText(String(i),X,h*.7)}}};
  function tcase(){const g=G(),c=phy('#D8472F',{roughness:.35,clearcoat:.6});const b=M(g,ext(rshape(.72,.72,.16),.34,.05),c,0,.36,.17);b.rotation.x=HP;const r=M(g,cyl(.21,.21,.36,36),phy('#F6E3DE',{roughness:.4}),0,.38,0);r.rotation.x=HP;const r2=M(g,tor(.235,.02),chrome,0,.38,.18);M(g,box(.74,.05,.36),rub,0,.03,0);M(g,box(.1,.1,.2),dark,-.36,.62,0);M(g,box(.12,.07,.3),dark,-.36,.05,0);contact(g,0,0,1.2,.9,.55);return g}
  /* 펼친 줄자: 0 눈금이 x=0, 1 cm = U, 모두 n cm. set(보이는 길이 cm) */
  function tape(U,n){const g=G(),t=tex(canvas(4096,128,(x,w,h)=>blade(x,w,h,n)),{wrapS:T.ClampToEdgeWrapping}),s=G();g.add(s);const m=M(s,new T.PlaneGeometry(1,BLW),new T.MeshStandardMaterial({map:t,roughness:.45}),.5,.03,0,1);m.rotation.x=-HP;m.receiveShadow=true;const e=M(s,box(1,.022,BLW+.012),std('#D9AE17'),.5,.012,0);M(g,box(.035,.09,BLW),chrome,-.017,.045,0);const c=tcase();g.add(c);
   return{g,c,set(v){s.visible=v>.5;s.scale.x=Math.max(.01,v*U);t.repeat.x=v/n;c.position.x=v*U+.4}}}
  /* 바닥에 붙인 색 테이프 줄 */
  const tline=(p,x,c,z)=>{const g=G(),m=M(g,box(.11,.012,1),std(c,{roughness:.55}),0,.008,.5);g.position.set(x,0,-z);g.set=v=>{g.visible=v>.01;m.scale.z=v*z*2;m.position.z=v*z};p.add(g);return g};
  const matM=std('#D3C7B1',{roughness:.85}),lane=std('#F6F2E8',{roughness:.8});
  /* 경주 바닥 */
  const road=(g,w,d,x)=>{const m=M(g,rbox(w,.05,d,.12),matM,x,-.045,0);m.castShadow=false;return m};

  /* ── 초시계(세워 둔 것): 숫자는 1/100초까지 ── */
  function watch(){const g=G(),b=G();b.position.set(0,.95,0);b.rotation.x=-.16;g.add(b);const s=phy('#2B3440',{roughness:.35,clearcoat:.7}),y=phy('#F2B632',{roughness:.35,clearcoat:.6});const a=M(b,cyl(1,1,.3,56),s,0,0,0);a.rotation.x=HP;a.scale.set(1.12,1,.86);const r=M(b,tor(1,.055),y,0,0,.13);r.scale.set(1.12,.86,1);
   [[-.62,.76,.55],[0,.93,0],[.62,.76,-.55]].forEach((q,i)=>{const o=M(b,cyl(i===1?.15:.11,i===1?.15:.11,.24,24),i===1?y:alu,q[0],q[1],0);o.rotation.z=q[2]});const l=lcd(b,1.62,.68,0,.02,.165);M(b,box(1.74,.8,.02),phy('#0E1318',{roughness:.3}),0,.02,.148);M(g,rbox(1.3,.12,.8,.12),dark,0,0,-.05);contact(g,0,.05,2.6,1.6,.55);return{g,lcd:l}}

  /* ── 위에서 찍은 사진: 같은 물체를 따로 놓고 바로 위에서 한 번 찍음 ── */
  function snap(fill,w,h,px){const R=K.R,s=new T.Scene();s.environment=K.sc.environment;s.background=new T.Color('#8FA3B1');const l=new T.DirectionalLight('#FFF6E8',1.7);l.position.set(-w*.5,w*1.1,w*.35);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.normalBias=w*.002;l.shadow.bias=-.0004;const q=w*.62;Object.assign(l.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.1,far:w*3});s.add(l);fill(s);
   const c=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,.1,w*3);c.position.set(0,w,0);c.up.set(0,0,-1);c.lookAt(0,0,0);const t=new T.WebGLRenderTarget(px,Math.round(px*h/w),{type:T.HalfFloatType,samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});t.texture.anisotropy=8;const r0=R.getRenderTarget();R.setRenderTarget(t);R.render(s,c);R.setRenderTarget(r0);l.shadow.map&&l.shadow.map.dispose();return t.texture}

  /* ───── 실험 1 ───── */
  const PW=4.7,PHH=PW*244/520;
  MK.cam=()=>{const g=G(),H=1.35,tr=tripod(H,1.15),P=phone(PW,PHH,1040);g.add(tr,P.g);const p1=print(3,3*300/640,960);p1.s.draw('r0',(x,w)=>rast(x,room(0),[w/640]));p1.bk.visible=false;at(p1.g,4.75,0,.2);g.add(p1.g);const tg=tag(g,'처음 사진',4.75,1.05,1.7,-.5);const W=watch();at(W.g,3.65,0,.7,.95);g.add(W.g);const sh=contact(g,-3.7,.1,5.4,3,.5),ar=arrow(g,[-2.6,2.3,.5],[-.9,2.3,.1],'#FFC93C',.08);
   return{g,items:[],fit:s=>s.ph||s.sn==='p2'?{x:1.75,y:2.02,z:0,w:4.75,h:2.05,pit:.07}:!s.on||s.fx==='tri'?{x:-1.6,y:1.75,z:0,w:5.6,h:2.35,pit:.24}:{x:0,y:2.02,z:0,w:3.1,h:2.05,pit:.07},
    pose(s,p,t){const go=s.fx==='tri',u=s.on?(go?p:1):0,sec=s.fx?(t-s.t0)/1000:0;
     hop(P.g,[-3.7,.12,1.1],[0,H+.02,.02],cl(u*1.15),.6);P.g.rotation.x=LP(-1.42,-.03,sm(u,.05,.75));P.g.rotation.z=LP(.09,0,sm(u,0,.7));sh.visible=u<.03;ar.visible=!s.on;
     let k='a',T0=0,fl=0,n=-1;if(s.sn==='p1'){fl=.85*(1-cl(sec/.7));k='p1'+fl.toFixed(2)}if(s.sn==='p2'){T0=Math.min(5,(s.dur>1?sec/5.6:1)*5.6);n=Math.ceil(5-T0-1e-6);if(T0>=5)fl=.75;k='p2'+T0.toFixed(2)}
     P.s.draw(k,(x,w,h)=>{rast(x,room(T0),[w/640]);if(n>=0){const r=h*.1;x.fillStyle='rgba(29,35,43,.85)';x.beginPath();x.arc(w-r*1.45,r*1.45,r,0,7);x.fill();x.fillStyle='#FFFFFF';x.font='800 '+r*1.15+'px '+FF;x.textAlign='center';x.textBaseline='middle';if(n>0)x.fillText(String(n),w-r*1.45,r*1.5)}if(fl){x.fillStyle='rgba(255,255,255,'+fl+')';x.fillRect(0,0,w,h)}});
     p1.g.visible=tg.visible=!!s.ph;W.g.visible=!!s.sw;if(s.sw)W.lcd.set(s.sw,'')}}};
  MK.pair=()=>{const g=G(),L={};[['room',5,5*300/640,2.8,['처음 사진','5초 뒤 사진'],t=>room(t*5),640],['park',4.1,4.1*280/420,2.35,['처음 모습','얼마 뒤 모습'],park,420]].forEach(a=>{const q=L[a[0]]={g:G()};g.add(q.g);q.P=[0,1].map(i=>{const p=print(a[1],a[2],1440);p.s.draw('x',(x,w)=>rast(x,a[5](i),[w/a[6]]));at(p.g,(i?1:-1)*a[3],0,0);q.g.add(p.g);p.q0=screen(p.q,a[1],a[2],512,0,a[2]/2+.13,.006);p.q0.draw('q',qtex);p.t=tag(q.g,a[4][i],(i?1:-1)*a[3],1.0,1.9,-.5);return p})});
   return{g,items:[0,1].map(i=>({x:(i?1:-1)*2.6,y:1.45,z:0,w:2.7,h:1.5,pit:.06,n:'',bx:[4.6,2.8,.4,1.5]})),name:(s,i)=>(s.w==='room'?['처음 사진','5초 뒤 사진']:['처음 모습','얼마 뒤 모습'])[i],noItems:s=>s.c<2,fit:s=>s.w==='room'?{x:0,y:1.27,z:0,w:5.6,h:1.55,pit:.06}:{x:0,y:1.5,z:0,w:4.8,h:1.75,pit:.06},
    pose(s,p){for(const w in L){L[w].g.visible=w===s.w;if(w===s.w)L[w].P.forEach((q,i)=>{const go=s.fx==='k'+(i+1)+'v',on=i<s.c;q.s.visible=on;q.bk.visible=!on;q.q0.visible=!on&&!!s.q;q.t.visible=on||!!s.q&&0;const u=go?ease(p*1.3):1;q.g.position.y=(1-u)*.9;q.g.rotation.y=(1-u)*-.8})}}}};

  /* ───── 실험 2: 1 cm = U2, 출발선 x = -4.95 ───── */
  const U2=.066,X2=-4.95,ZR=-1.12,ZB=1.12;
  function track2G(cars){const g=G();road(g,12.2,4,-.25);const l=tline(g,X2,'#2E86C1',1.85),t=tape(U2,150);at(t.g,X2,0,0);g.add(t.g);const C=cars?['R','B'].map(k=>{const c=car(k);g.add(c);return c}):[];return{g,l,t,C}}
  MK.t2=()=>{const A=track2G(1),g=A.g,rl=roll('#2E86C1'),tp=tripod(1.25,.8),P=phone(2.5,1.13,900);g.add(rl);const ts=G();ts.add(tp,P.g);g.add(ts);P.g.position.y=1.27;P.g.rotation.x=-.5;ts.position.set(0,0,4.15);const ph=G();P.s.material.map=snap(s=>{const q=track2G(0);q.l.set(1);q.t.set(150);s.add(q.g)},12.6,5.7,1400);P.s.material.toneMapped=true;
   const br=G();g.add(br);const wm=std('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.5});[[-6.25,-1.9],[5.85,-1.9],[-6.25,1.9],[5.85,1.9]].forEach(q=>{const a=Math.sign(q[0]),b=Math.sign(q[1]);M(br,box(.7,.015,.07),wm,q[0]-a*.35,.012,q[1],1);M(br,box(.07,.015,.5),wm,q[0],.012,q[1]-b*.25,1)});
   const ck=G();g.add(ck);M(ck,rbox(1.5,.12,.5,.08),dark,0,0,0);const cb=M(ck,box(1.5,.62,.12),dark,0,.42,0);const cl2=lcd(ck,1.36,.5,0,.42,.065);at(ck,5.0,0,-1.45);ck.rotation.x=-.25;
   const s0=tag(g,'출발선',X2,2.12,1.7,-.8);
   const fl=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{o:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float o;void main(){gl_FragColor=vec4(1.,1.,1.,o);}'}));fl.frustumCulled=false;fl.renderOrder=99;g.add(fl);
   return{g,items:[0,1].map(i=>({x:0,y:.2,z:0,w:1.3,h:.75,pit:.5,n:['빨간색 자동차','파란색 자동차'][i],bx:[.01,.01,.01,-3]})).slice(0,0),fit:s=>s.tp?{x:0,y:.45,z:1.35,w:6.4,h:2.55,pit:.62}:{x:-.2,y:0,z:s.cars===2||s.fx==='wind'?.25:0,w:6.9,h:1.8,pit:.85},
    pose(s,p,t){const F=s.fx,sec=F?(t-s.t0)/1000:0;
     const lv=F==='line'?sm(p,.05,.95):s.line?1:0;A.l.set(lv);rl.visible=!s.tape&&!s.cars;rl.position.set(X2+(s.line&&F!=='line'?.9:0),0,s.line?(F==='line'?-1.85+lv*3.7+.25:1.5):1.2);s0.visible=lv>.9;
     const tv=F==='tape'?p*150:s.tape||0;A.t.set(tv);A.t.g.visible=F!=='line'&&(!!s.tape||!!s.line);if(!s.tape)A.t.c.position.set(9.4,0,0);else A.t.c.position.z=0;
     ts.visible=!!s.tp;if(s.tp){const u=F==='tri'?p:1;const m=s.tp===2?1:0;ts.position.x=m?LP(4.6,0,sm(u,0,.5)):4.6;ts.position.z=m?LP(3.4,4.15,sm(u,0,.5)):3.4;const w=m?sm(u,.45,.95):0;P.g.position.set(m?LP(-2.6,0,w):-7.6,LP(.1,1.27,w)+Math.sin(w*Math.PI)*.3,m?LP(.1,0,w):.4);P.g.rotation.x=LP(-1.4,-.5,w)}
     br.visible=!!s.br&&!(F==='tri'&&p<.8);
     /* 자동차: 앞부분 끝 = 출발선 + 이동 거리 */
     let sc=s.sec||0,pos=s.pos||[0,0],key=s.key||0,fo=0;if(s.go&&F){const q=s.dur>1?sec:6.2;sc=Math.max(0,Math.min(5,q-.3));pos=[MODEL.dist.R*sc/5,MODEL.dist.B*sc/5];key=720-sc*144;if(q>=5.3)fo=Math.max(0,.8-(q-5.3)*.9)}
     fl.visible=fo>.01;fl.material.uniforms.o.value=fo;if(F==='wind')key=p*720;
     A.C.forEach((c,i)=>{c.visible=!!s.cars;const z=i?ZB:ZR,off=[2.4+i*1.7,0,2.15];if(s.cars===2)c.position.set(...off);else if(F==='wind')hop(c,off,[X2,0,z],cl((p-i*.08)*1.5),.5);else c.position.set(X2+pos[i]*U2,0,z);c.key.rotation.x=key*Math.PI/180});
     ck.visible=!!s.cl;if(s.cl)cl2.set(sc.toFixed(1),'초')}}};
  /* 5초 뒤 사진 전체와 앞부분을 확대한 사진 두 장 */
  MK.zoom=()=>{const g=G(),D=MODEL.dist,whole=c=>snap(s=>{const q=track2G(c);q.l.set(1);q.t.set(150);q.C.forEach((o,i)=>o.position.set(X2+[D.R,D.B][i]*U2,0,i?ZB:ZR));s.add(q.g)},12.6,5.4,1800);
   const W=print(5.6,2.4,64);W.bk.visible=false;W.s.material.toneMapped=true;g.add(W.g);const T5={};
   /* 가까이 찍은 부분(단위 cm): 너비 15.4 cm, 줄자는 1 mm 눈금 */
   const cw=430/28,ch=170/28,Z=['R','B'].map((k,i)=>{const d=D[k],L=Math.floor(d)-8,P=print(5.1,5.1*ch/cw,64);P.s.material.toneMapped=true;P.s.material.map=snap(s=>{const u=G();u.position.x=-cw/2;s.add(u);const f=M(u,box(60,.4,30),matM,8,-.2,0);f.castShadow=false;
     const rt=tex(canvas(2560,Math.round(2560*2.2/20),(x,w,h)=>{const c=w/20;x.fillStyle=yel;x.fillRect(0,0,w,h);x.fillStyle='#1B1E22';x.textAlign='center';x.textBaseline='alphabetic';for(let m=0;m<=200;m++){const b=m%10===0,q=m%5===0;x.fillRect(m*c/10-(b?4:2),0,b?8:4,h*(b?.56:q?.38:.21));if(b){x.font='800 '+h*.235+'px '+FF;x.fillText(String(L+m/10),m*c/10,h*.86)}}}));const r=M(u,new T.PlaneGeometry(20,2.2),new T.MeshStandardMaterial({map:rt,roughness:.6}),10,.12,ch/2-.25-1.1,1);r.rotation.x=-HP;r.receiveShadow=true;M(u,box(20,.1,2.3),std('#C99E10'),10,.05,ch/2-.25-1.1);
     const c=car(k);c.scale.setScalar(14.8);c.position.set(d-L,0,ch/2-.25-2.2-4.3);u.add(c);const rd=new T.MeshBasicMaterial({color:'#E01B12'});for(let z=-ch/2;z<ch/2-.75;z+=.36)M(u,box(.075,.02,.24),rd,d-L,12,z+.12,1)},cw,ch,1720);
    at(P.g,(i?1:-1)*2.75,0,0);g.add(P.g);P.t=tag(g,['빨간색 자동차 앞부분','파란색 자동차 앞부분'][i],(i?1:-1)*2.75+1.25,.1,2.9,0);P.t.position.y=2.02;return P});const wt=tag(g,'5초 뒤 사진',0,.95,2,-.5),mg=magnifier();mg.scale.setScalar(.8);mg.position.set(-1.35,1.6,.8);mg.rotation.z=.6;g.add(mg);
   return{g,items:[0,1].map(i=>({x:(i?1:-1)*2.75,y:1.13,z:0,w:2.75,h:1.16,pit:.06,n:['빨간색 자동차 앞부분','파란색 자동차 앞부분'][i],bx:[5.2,2.2,.4,1.1]})),noItems:s=>s.c<2,fit:s=>s.c===0?{x:0,y:1.45,z:0,w:3.2,h:1.6,pit:.06}:s.see?{x:s.see==='B'?2.75:-2.75,y:1.17,z:0,w:2.8,h:1.36,pit:.06}:{x:0,y:1.1,z:0,w:5.6,h:1.4,pit:.06},
    pose(s,p){const wh=s.c===0;W.g.visible=wh;wt.visible=wh&&!s.bare;mg.visible=!!s.mg;if(wh){const c=s.bare?0:1;W.s.material.map=T5[c]=T5[c]||whole(c)}Z.forEach((P,i)=>{const on=i<s.c;P.g.visible=P.t.visible=!wh;P.s.visible=on;P.bk.visible=!on;const u=s.fx==='z'+'RB'[i]?ease(p*1.3):1;P.q.scale.setScalar(.35+.65*u)})}}};

  /* ───── 실험 3: 1 cm = U3, 출발선 x = -4.3 ───── */
  const U3=.078,X3=-4.3,F3=X3+100*U3;
  MK.t3=()=>{const g=G();road(g,12.2,3.6,0);const l=tline(g,X3,'#2E86C1',1.3),fi=tline(g,F3,'#C0392B',1.3),tp=tape(U3,110);at(tp.g,X3,0,1.75);g.add(tp.g);const rl=roll('#2E86C1'),rr=roll('#C0392B');g.add(rl,rr);const C={},Gh={};['G','Y'].forEach(k=>{C[k]=car(k);Gh[k]=car(k,1);g.add(C[k],Gh[k])});
   const W=watch();at(W.g,0,0,-1.75,1);g.add(W.g);const dl=G();g.add(dl);const dm=std('#2A3342');M(dl,box(100*U3,.015,.035),dm,(X3+F3)/2,.01,1.55,1);[X3,F3].forEach(x=>M(dl,box(.035,.015,.26),dm,x,.01,1.55,1));const dt=tag(g,'100 cm',(X3+F3)/2,1.55,2.3,-.9),t1=tag(g,'출발선',X3,-1.52,1.05,-.8),t2=tag(g,'결승선',F3,-1.52,1.05,-.8),cs=tcase();at(cs,5.35,0,1.35);cs.rotation.y=-.5;g.add(cs);
   return{g,items:[],fit:s=>s.sw!=null?{x:.1,y:.42,z:-.2,w:6.4,h:1.95,pit:.66}:{x:.1,y:0,z:.15,w:6.6,h:1.75,pit:.82},
    pose(s,p,t){const F=s.fx,lv=F==='line'?sm(p,.05,.95):s.line?1:0;l.set(lv);t1.visible=lv>.95;rl.visible=!!s.roll&&!s.fin&&!(s.line&&F!=='line');rl.position.set(X3,0,F==='line'?-1.3+lv*2.6+.25:1.3);
     const fg=F==='finish',fv=fg?sm(p,.62,.95):s.fin?1:0;fi.set(fv);t2.visible=fv>.95;rr.visible=!!s.roll&&(!s.fin||fg&&p<.98);rr.position.set(fg?F3:4.9,0,fg?LP(-1.3,1.3,fv)+.25:-.3);
     const tv=fg?Math.min(110,p*170):0;tp.g.visible=fg;if(fg)tp.set(tv);cs.visible=!fg;dl.visible=dt.visible=!!s.fin&&!fg;
     let pos=s.pos||0,gh=s.gh,sw=s.sw,key=0;if(s.run){const e=(performance.now()-s.run.t0)/1000,sa=s.run.sa;pos=Math.min(118,s.run.v*e);gh=sa!=null?Math.min(118,s.run.v*sa):null;sw=swTxt((sa!=null?sa:e)*100);key=Math.max(0,720-e*150)}
     if(F&&F[0]==='w')key=p*720;
     for(const k in C){const o=C[k],two=k===s.c2;o.visible=k===s.c||two;Gh[k].visible=k===s.c&&gh!=null;if(Gh[k].visible)Gh[k].position.set(X3+gh*U3,0,0);if(!o.visible)continue;if(two)o.position.set(X3,0,.55);else if(s.c2)o.position.set(X3,0,-.55);else if(s.out)o.position.set(-2.6,0,1.0);else if(F&&F[0]==='w')hop(o,[-2.6,0,1.0],[X3,0,0],cl(p*1.6),.4);else o.position.set(X3+pos*U3,0,0);o.key.rotation.x=key*Math.PI/180}
     W.g.visible=sw!=null;if(sw!=null)W.lcd.set(sw,'')}}};
  /* 결론: 초록색 자동차가 결승선에 닿은 순간의 두 자동차 */
  MK.two3=()=>{const g=G();road(g,12.2,3.6,0);tline(g,X3,'#2E86C1',1.3).set(1);tline(g,F3,'#C0392B',1.3).set(1);['G','Y'].forEach((k,i)=>{const c=car(k);at(c,i?X3+100*U3*MODEL.T.G/MODEL.T.Y:F3,0,i?.6:-.6);g.add(c)});tag(g,'출발선',X3,-1.52,1.8,-.8);tag(g,'결승선',F3,-1.52,1.8,-.8);const dm=std('#2A3342');M(g,box(100*U3,.015,.035),dm,(X3+F3)/2,.01,1.5,1);tag(g,'100 cm',(X3+F3)/2,1.5,2.4,-.9);return{g,items:[],fit:()=>({x:0,y:0,z:0,w:6,h:1.8,pit:.8}),pose(){}}};

  /* ───── 실험 4: 표를 적은 판 ───── */
  const fitT=(x,t,X,Y,w,z,c)=>{x.fillStyle=c||'#141A26';do{x.font='800 '+z+'px '+FF;z-=2}while(x.measureText(t).width>w&&z>12);x.fillText(t,X,Y)};
  function board(w,h,px){const g=G(),b=G();b.position.y=.12;b.rotation.x=-.06;g.add(b);M(b,box(w+.22,h+.22,.1),wood('#C79A62'),0,h/2+.11,-.06);const s=screen(b,w,h,px,0,h/2+.11,.002);[-1,1].forEach(q=>M(g,rbox(.5,.16,.9,.08),wood('#A87B47'),q*w*.36,0,0));contact(g,0,0,w*1.1,1.6,.55);return{g,s}}
  const grid=(x,w,h,W,H,rows)=>{const n=rows.length,S=W.reduce((a,b)=>a+b,0),m=w*.018,cw=W.map(q=>q/S*(w-m*2)),rh=(h-m*2)/n;x.fillStyle='#FBFAF5';x.fillRect(0,0,w,h);x.textBaseline='middle';rows.forEach((r,j)=>{let X=m;r.c.forEach((t,i)=>{const Y=m+j*rh;x.fillStyle=j===0?'#E3ECF8':r.hl?'#FFF0B3':'#FFFFFF';x.fillRect(X,Y,cw[i],rh);x.strokeStyle='#93A0AD';x.lineWidth=3;x.strokeRect(X,Y,cw[i],rh);x.textAlign='center';if(j&&i===0&&r.k){x.fillStyle=CC[r.k][0];const q=rh*.36;x.fillRect(X+rh*.26,Y+rh*.32,q,q);x.textAlign='left';fitT(x,t,X+rh*.78,Y+rh*.53,cw[i]-rh*.85,rh*.42)}else fitT(x,t,X+cw[i]/2,Y+rh*.53,cw[i]-14,rh*(j?.52:.42),j?0:'#1B2A45');X+=cw[i]})})};
  MK.tab=()=>{const g=G(),B=board(6.7,2.84,1680);at(B.g,-1.75,0,0);g.add(B.g);const E=board(3.5,1.15,900);at(E.g,3.95,1.15,-.35);E.g.children.slice(1).forEach(o=>o.visible=false);g.add(E.g);const po=[-1.2,1.2].map(q=>cane(g,[3.95+q,0,-.4],[3.95+q,1.3,-.4],.05,alu));const C=['R','B','G','Y'].map(k=>{const c=car(k);g.add(c);return c}),sh=G();M(sh,box(3.9,.09,1.0),wood('#C79A62'),3.85,1.31,-.6);[-1.85,1.85].forEach(q=>M(sh,box(.09,1.27,.95),wood('#B98A56'),3.85+q,.635,-.6));g.add(sh);
   return{g,items:[],fit:()=>({x:.38,y:1.5,z:0,w:6.2,h:1.68,pit:.05}),
    pose(s,p){const go=s.fx==='table',n=s.v?(go?Math.floor(cl(p*1.15)*4.01):4):0,H=['자동차','이동 거리(cm)','걸린 시간(초)','속력(cm/s)'],ex=s.ex;
     B.s.draw(JSON.stringify([s.tb,n,s.sp,ex]),(x,w,h)=>grid(x,w,h,[150,170,170,170],0,[{c:H}].concat(s.tb.map((t,j)=>({k:t[0],hl:ex===j,c:[t[1],j<n?String(t[2]):'',j<n?String(t[3]):'',s.sp[j]||'']})))));
     const e=ex!=null;E.g.visible=e;po.forEach(o=>o.visible=e);if(e){const t=s.tb[ex];E.s.draw('e'+t[2]+'/'+t[3],(x,w,h)=>{x.fillStyle='#FFFDF3';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';fitT(x,t[2]+' ÷ '+t[3]+' = ?',w/2,h*.53,w*.9,h*.5)});E.g.scale.setScalar(s.fx?.5+.5*ease(p*1.4):1)}
     sh.visible=!e;C.forEach((c,i)=>{c.visible=!e||i===ex;c.scale.setScalar(e?2.1:1.36);if(e)c.position.set(5.0,0,.95);else c.position.set(3.65+(i%2)*1.85,i<2?1.36:0,i<2?-.6:.6)})}}};
  MK.card=()=>{const g=G(),B=board(5,2.4,1200);g.add(B.g);return{g,items:[],fit:()=>({x:0,y:1.38,z:0,w:2.9,h:1.8,pit:.05}),pose(s){B.s.draw(s.a.join('|'),(x,w,h)=>{x.fillStyle='#FFFDF3';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';s.a.forEach((t,i)=>fitT(x,t,w/2,h*(.33+i*.36),w*.9,h*.21))})}}};
  /* 더 알아보기: 배와 자전거 모형 */
  function ship(){const g=G(),hull=phy('#C23B2E',{roughness:.4,clearcoat:.5}),wh=phy('#F7F9FA',{roughness:.4,clearcoat:.4}),bl=phy('#2B5E9E',{roughness:.4,clearcoat:.4}),hs=(s,h,m,y)=>{const q=new T.Shape();q.moveTo(-1.2*s,-.32*s);q.lineTo(.5*s,-.32*s);q.quadraticCurveTo(1.0*s,-.24*s,1.4*s,0);q.quadraticCurveTo(1.0*s,.24*s,.5*s,.32*s);q.lineTo(-1.2*s,.32*s);q.quadraticCurveTo(-1.32*s,0,-1.2*s,-.32*s);return M(g,ext(q,h,.02),m,0,y,0)};
   hs(.94,.2,hull,.0);hs(1,.26,bl,.18);hs(1.02,.05,wh,.43);M(g,rbox(1.7,.24,.5,.1),wh,-.3,.47,0);M(g,rbox(1.35,.22,.44,.09),wh,-.35,.7,0);M(g,rbox(.42,.2,.5,.07),wh,.22,.9,0);
   const wn=std('#24435E',{roughness:.2});[-1,1].forEach(z=>{for(let i=0;i<9;i++)M(g,box(.1,.09,.01),wn,-1.0+i*.17,.6,z*.253,1);for(let i=0;i<7;i++)M(g,box(.1,.08,.01),wn,-.9+i*.17,.82,z*.223,1)});M(g,box(.012,.09,.38),wn,.434,1.01,0,1);
   const f=M(g,cyl(.13,.15,.36,28),hull,-.62,1.08,0);f.rotation.z=.12;const f2=M(g,cyl(.136,.136,.08,28),dark,-.64,1.25,0);f2.rotation.z=.12;cane(g,[.1,1.08,0],[.1,1.5,0],.014,wh);contact(g,0,0,3.6,1.5,.6);return g}
  function bike(){const g=G(),r=.46,X=.66,fr=phy('#D23B2E',{roughness:.28,clearcoat:.9}),sp=std('#C9D0D6',{metalness:1,roughness:.3});[-X,X].forEach(x=>{const w=G();w.position.set(x,r,0);g.add(w);M(w,tor(r-.035,.036),tire);M(w,tor(r-.075,.014),sp);const H=M(w,cyl(.035,.035,.12,16),sp);H.rotation.x=HP;for(let i=0;i<14;i++){const a=i/14*6.283;cane(w,[0,0,i%2?.03:-.03],[Math.cos(a)*(r-.08),Math.sin(a)*(r-.08),0],.0045,sp).castShadow=false}});
   const S=[-.2,1.02,0],B=[-.1,.42,0],Hd=[.44,1.02,0],R0=[-X,r,0],F0=[X,r,0],Hl=[.48,.88,0];[[S,B],[S,[.45,.98,0]],[B,Hl]].forEach(a=>cane(g,a[0],a[1],.03,fr));[-1,1].forEach(z=>{cane(g,[B[0],B[1],z*.03],[R0[0],R0[1],z*.06],.016,fr);cane(g,[S[0],S[1]-.06,z*.02],[R0[0],R0[1],z*.06],.014,fr);cane(g,[.5,.8,z*.045],[F0[0],F0[1],z*.055],.018,sp)});cane(g,[.5,.8,-.05],[.5,.8,.05],.02,sp);cane(g,[.5,.8,0],[.42,1.16,0],.026,fr);
   cane(g,S,[-.23,1.14,0],.018,sp);const sd=M(g,lump2(),rub,-.25,1.17,0);cane(g,[.42,1.16,0],[.4,1.24,0],.02,sp);M(g,tube([[.28,1.25,-.3],[.42,1.26,-.18],[.44,1.25,0],[.42,1.26,.18],[.28,1.25,.3]],.017,24),sp);[-1,1].forEach(z=>cane(g,[.3,1.25,z*.285],[.18,1.24,z*.31],.026,rub));
   const cr=M(g,cyl(.12,.12,.018,30),sp,B[0],B[1],.06);cr.rotation.x=HP;cane(g,[B[0],B[1],.085],[B[0]+.1,B[1]-.16,.085],.014,sp);cane(g,[B[0],B[1],-.085],[B[0]-.1,B[1]+.16,-.085],.014,sp);M(g,box(.13,.03,.1),rub,B[0]+.1,B[1]-.17,.14);M(g,box(.13,.03,.1),rub,B[0]-.1,B[1]+.17,-.14);
   [[B[0],B[1]+.115],[B[0],B[1]-.115]].forEach((q,i)=>cane(g,[q[0],q[1],.06],[-X,r+(i?-.05:.05),.06],.008,dark));cane(g,[-.1,.42,-.05],[-.25,.03,-.25],.014,sp);contact(g,0,0,2.4,.9,.55);return g}
  const lump2=()=>{const q=new T.Shape();q.moveTo(-.17,-.1);q.quadraticCurveTo(-.2,0,-.17,.1);q.quadraticCurveTo(0,.06,.19,.025);q.quadraticCurveTo(.21,0,.19,-.025);q.quadraticCurveTo(0,-.06,-.17,-.1);return ext(q,.06,.02)};
  MK.trans=()=>{const g=G(),B=board(5.2,2.5,1300);at(B.g,-2.5,0,0);g.add(B.g);const s=ship(),b=bike();at(s,3.9,0,-.55,1.45);at(b,1.9,0,1.05,.95);s.rotation.y=.18;b.rotation.y=.15;at(b,4.6,0,1.25,.9);const st=M(g,rbox(4.4,.55,1.3,.1),wood('#C79A62'),3.6,0,-.75);s.position.set(3.55,.55,-.75);s.scale.setScalar(1.35);b.position.set(3.5,0,.75);b.scale.setScalar(.92);g.add(s,b);const t1=tag(g,'배',5.75,-.2,.8,-.4),t2=tag(g,'자전거',4.95,.95,1.1,-.4);t1.position.y=1.2;t2.position.y=.5;
   return{g,items:[],fit:()=>({x:.4,y:1.4,z:0,w:5.8,h:1.65,pit:.1}),pose(s,p){const n=s.v?Math.floor(cl((s.fx?p:1)*1.3)*2.01):0;B.s.draw('t'+n,(x,w,h)=>grid(x,w,h,[140,150,150],0,[{c:['교통수단','이동 거리','걸린 시간']}].concat(s.tr.map((t,j)=>({c:[t[0],j<n?t[1]+' km':'',j<n?t[2]+'시간':'']})))))}}};

  /* 준비물 */
  const lay=(g,o,s,x,y,z,ry)=>{o.scale.setScalar(s);o.position.set(x||0,y||0,z||0);if(ry)o.rotation.y=ry;g.add(o)};
  const two=(a,b)=>g=>{lay(g,car(a),1.5,.75,0,-.45);lay(g,car(b),1.5,.75,0,.55)};
  const ITEM={tripod(g){lay(g,tripod(1.75,1),.95)},phone(g){const P=phone(1.9,.9,640),q=G();P.s.draw('r',(x,w)=>rast(x,room(0),[w/640]));P.g.rotation.x=-1.05;P.g.position.set(0,.12,.35);q.add(P.g);const s=M(q,box(.7,.55,.06),dark,0,.26,-.42);s.rotation.x=.35;g.add(q);contact(g,0,-.05,2.6,1.7,.5)},carRB:two('R','B'),carGY:two('G','Y'),
   ctape(g){const r=roll('#2E86C1');lay(g,r,1.7);const e=M(g,box(.9,.012,.42),phy('#2E86C1',{roughness:.35,clearcoat:.4}),.95,.16,.55);e.rotation.set(0,-.35,-.12)},
   measure(g){const t=tape(.066,150);t.set(12);t.c.position.x=0;t.g.children[0].position.x=0;const q=G();t.g.children[0].position.x=0;q.add(t.g);t.g.children[0].scale.x=.95;t.c.position.x=1.32;q.position.x=-1.0;q.rotation.y=.18;q.scale.setScalar(1.15);g.add(q)},
   watch(g){const W=watch();W.lcd.set('00.00','');lay(g,W.g,.82)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
