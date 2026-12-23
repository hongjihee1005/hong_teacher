/* ───────── 입체 실험대: 우리 몸의 구조와 기능 ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 화살표와 물체의 움직임으로 나타냄. 내 몸이 나오는 단계(내 팔·내 가슴·준비 운동·제자리 뛰기)는 원래 그림(null) */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'',eio=ease;
 const RS=MODEL.armRest,PL=MODEL.armPull,S6=TIMES.e2s.map(x=>x[0]);
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),nr=narrow()?1:0,st=r.st,se=r.seen;
  if(s.k==='concl')return conclS(no,nr);
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:'gear',on:r.done.gear||f==='gear'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0;
  if(no===1){
   if(/^mk\d$/.test(id)){const k=+id[2];return{k:'arm',pt:on?k:k-1,mv:f?1:0,a:RS,b:RS,big:1,lb:on&&k===4?1:0,fx:f}}
   if(id==='pull'){const go=f==='pl',d=!!se.pl;return{k:'arm',pt:4,a:go||!d?RS:PL,b:go||d?PL:RS,gh:go||d?RS:null,ar:0,dir:go||d?'up':'',lb:1,fx:f}}
   if(id==='push'){const go=f==='ps',d=!!se.ps;return{k:'arm',pt:4,a:go||!d?PL:RS,b:go||d?RS:PL,gh:go||d?PL:null,dir:go||d?'dn':'',lb:1,fx:f}}
   if(id==='arm')return null;
   return{k:'arm',pt:4,a:RS,b:RS,lb:1,fx:''}}
  if(no===2){
   if(id==='tear')return{k:'doan',sheet:on?0:1,mv:f?'tear':'',side:1,fx:f};
   if(id==='organs'){const w=tView('e2o');return{k:'doan',hi:w||'',f:w?{x:DK(ORGC[w][0],0)[0]+(nr?0:.5),y:0,z:DK(0,ORGC[w][1])[1],w:nr?1.1:2.2,h:1.0,pit:1.05}:null,fx:f,keep:1}}
   if(id==='insert')return{k:'doan',holes:1,st:on?1:0,side:on?0:1,off:0,mv:f?'insert':'',fx:f};
   if(id==='pred')return{k:'doan',holes:1,st:1,off:0,fx:''};
   if(id==='slide'){const w=tView('e2s'),i=w?S6.indexOf(w):-1;let m=0;S6.forEach((q,j)=>{if(se[q]&&q!==w)m|=1<<j});return{k:'doan',holes:1,st:1,off:i+1,o0:f?(se[w]?i+1:i):i+1,seen:m,cur:i,lens:1,mv:f?'slide':'',fx:f,keep:1}}
   return{k:'doan',holes:1,fx:''}}
  if(no===3){
   if(id==='dye')return{k:'pump',dye:on,side:on&&!f?0:1,mv:f?'dye':'',fx:f};
   if(id==='hose')return{k:'pump',dye:1,hose:on,side:on?0:2,mv:f?'hose':'',lb:on,fx:f};
   if(id==='pred')return{k:'pump',dye:1,hose:1,h0:0,hd:0,lb:1,fx:''};
   const H=st.h||0,hd=f==='q1'||f==='q2'?1:f==='q3'?8:f==='fast'||f==='slow'?2*MODEL[f].n:0;
   return{k:'pump',dye:1,hose:1,h0:H,hd,go:f?1:0,lb:1,head:f==='fast'||f==='slow'?(f==='fast'?'빠르게':'느리게')+' 쥐었다 펴는 중':'',fx:f}}
  if(no===4){
   if(id==='chest')return null;
   if(id==='st1')return{k:'lung',jn:on,tp:1,mv:f?'st1':'',fx:f};
   if(id==='st2')return{k:'lung',jn:1,bg:on?2:1,tp:1,mv:f?'st2':'',fx:f};
   if(id==='st3')return{k:'lung',jn:1,bg:2,sk:on,sh:on&&!f?0:1,mv:f?'st3':'',fx:f};
   if(id==='blow'){const go=f==='bl',d=!!se.bl;return{k:'lung',jn:1,bg:2,sk:1,q0:go||!d?0:1,q1:go||d?1:0,gh:go||d?1:0,air:go?1:0,fx:f}}
   return{k:'lung',jn:1,bg:2,sk:1,fx:''}}
  if(id==='warm'||id==='run')return null;
  if(/^m\d$/.test(id)){const i=+id[1],c=st['mm'+i]||0,T0=f==='th'+i,P0=f==='pu'+i;return{k:'meas',T:c>=1&&!T0?MEAS.T[i]:'',P:c>=2&&!P0?MEAS.P[i]:'',bz:T0?'T':P0?'P':'',hl:UI.mq.hl?1:0,head:['운동하기 전','운동 직후','5분 쉰 뒤'][i],fx:f,keep:1}}
  if(id==='rest')return{k:'rest',on,fx:f};
  return{k:'meas',T:'',P:'',fx:''}}

 /* 도안 좌표 → 실험대 자리 */
 const DKK=.0116,DK=(x,y)=>[(x-160)*DKK,(y-225)*DKK];
 const GR=()=>{const g=k=>['0','1','2'].map(i=>{const x=R().rec[k+i];return x&&x.ok?+x.v:null});return{P:g('p'),T:g('t')}};
 const CONC=[null,()=>({k:'arm',pt:4,a:PL,b:PL,gh:RS}),()=>({k:'doan',holes:1,st:1,off:6,o0:6,seen:63,cur:-1}),()=>({k:'pump',dye:1,hose:1,h0:0,hd:0,way:1}),()=>({k:'lung',jn:1,bg:2,sk:1,q0:1,q1:1,gh:1}),()=>Object.assign({k:'graph'},GR())];
 /* 결론: 넓은 화면은 오른쪽에 기록 표가 있어 물체를 왼쪽에 [x,y,z,h,물체 폭,pit] */
 const CF=[null,[-.6,0,0,2.25,2.4,1.05],[0,0,-.15,2.6,2,1.05],[0,1.5,0,2.1,3.75,.22],[0,0,.1,2.4,2.7,1],[0,1.6,0,1.75,2.6,.1]];
 function conclS(no,nr){const c=CF[no],w=Math.max(c[3]*4.4,c[4]*2.45);return Object.assign(CONC[no](),{fx:'',f:nr?{x:c[0],y:c[1],z:c[2]-(no===1?.5:0),w:c[4],h:c[3]+(no===1?.5:0),pit:c[5]}:{x:c[0]+w*.56,y:c[1],z:c[2],w,h:c[3],pit:c[5]}})}
 const home=no=>[null,{k:'arm',pt:4,a:RS,b:RS,f:{x:-.4,y:0,z:0,w:5.4,h:2.75,pit:1.05}},{k:'doan',holes:1,side:1,f:{x:1.2,y:0,z:-.1,w:5,h:3,pit:1.05}},{k:'pump',dye:1,hose:1,h0:0,hd:0,f:{x:0,y:1.6,z:0,w:4.4,h:2.05,pit:.2}},{k:'lung',jn:1,bg:2,sk:0,f:{x:0,y:0,z:.1,w:4.5,h:2.55,pit:.95}},{k:'meas',T:'',P:'',f:{x:-.4,y:1.6,z:0,w:4.6,h:2.05,pit:.14}}][no];
 const INTRO={'1mk1':()=>({k:'arm',pt:1,a:RS,b:RS,ns:1,f:{x:-.1,y:0,z:0,w:2.3,h:2.3,pit:1.05}}),'1mk4':()=>({k:'arm',pt:4,a:RS,b:RS,f:{x:-.3,y:0,z:0,w:2.3,h:2.3,pit:1.05}}),'1pull':()=>({k:'arm',pt:4,a:RS,b:RS,f:{x:-.9,y:0,z:.4,w:1.75,h:1.45,pit:1.05}}),
  '2tear':()=>({k:'doan',side:1,f:{x:1.1,y:0,z:-.1,w:2.8,h:2.35,pit:1.05}}),'2organs':()=>({k:'doan',f:{x:0,y:0,z:.1,w:1.7,h:1.5,pit:1.05}}),'2insert':()=>({k:'doan',holes:1,st:1,off:0,o0:0,mv:'insert',fx:'insert',p:.6,f:{x:0,y:0,z:-1.4,w:2.2,h:2.1,pit:1}}),'2slide':()=>({k:'doan',holes:1,st:1,off:0,o0:0,dn:1,f:{x:0,y:0,z:-1.5,w:2.1,h:1.85,pit:1.05}}),
  '3gear':()=>({k:'gear',on:1,ar:1.25}),'3dye':()=>({k:'pump',dye:1,mv:'dye',fx:'dye',p:.42,side:1,f:{x:0,y:1.35,z:0,w:2.7,h:1.7,pit:.25}}),'3hose':()=>({k:'pump',dye:1,hose:1,h0:0,hd:0,f:{x:.2,y:1.55,z:0,w:3.1,h:1.95,pit:.22}}),'3squeeze':()=>({k:'pump',dye:1,hose:1,h0:0,hd:0,sq:.8,f:{x:0,y:2.35,z:-.9,w:1.9,h:1.3,pit:.25}}),
  '4st1':()=>({k:'lung',jn:1,f:{x:0,y:0,z:-1,w:2,h:1.5,pit:.95}}),'4st2':()=>({k:'lung',jn:1,bg:2,f:{x:0,y:0,z:.1,w:2.5,h:2.35,pit:.95}}),'4blow':()=>({k:'lung',jn:1,bg:2,ai:1,f:{x:0,y:0,z:-.45,w:2.5,h:2.6,pit:.95}}),
  '5m0':()=>({k:'meas',T:'',P:'',ar:1.25,f:{x:-.3,y:1.5,z:0,w:4.3,h:1.9,pit:.12}}),'5m1':()=>({k:'meas',T:'',P:'',yaw:.4,ar:1.25,f:{x:-.2,y:1.5,z:0,w:4.1,h:1.9,pit:.18}}),'5m2':()=>({k:'rest',on:0,ar:1.25,f:{x:.2,y:1.7,z:0,w:3.3,h:2,pit:.16}})};
 function sheet(no,cap){
  if(no===1){const u=/당/.test(cap);return{k:'arm',pt:4,a:u?PL:RS,b:u?PL:RS,gh:u?RS:PL,ar:1.7,f:{x:-.75,y:0,z:0,w:2.9,h:2.1,pit:1.15}}}
  if(no===2)return{k:'foods',ar:4,f:{x:0,y:.95,z:0,w:6.4,h:1.35,pit:.04}};
  if(no===3)return{k:'pump',dye:1,hose:1,h0:0,hd:0,way:1,ar:1.9,f:{x:0,y:1.6,z:0,w:3.4,h:1.85,pit:.2}};
  if(no===4&&!/숨/.test(cap))return{k:'lung',jn:1,bg:2,sk:1,q0:1,q1:1,gh:1,ar:1.35,f:{x:0,y:0,z:.1,w:2.6,h:2.35,pit:.95}};
  return null}

 function make(K){const{T,G,M,std,phy,tint,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,canvas,tex,decal,arrow,at,cl,sm,rnd,steel,dark,glass,glassIn,edge,rim,wood,mixc,FF}=K;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,YA='#FFC93C',AIR='#8FD0F2';
  const ftag=(p,t,x,y,z,w,rx)=>{const q=G();q.position.set(x,y,z);p.add(q);q.t=tag(q,t,0,0,w,rx==null?0:rx);return q};
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  const clear=(p,ge)=>{M(p,ge,glassIn,0,0,0,1).renderOrder=2;M(p,ge,edge,0,0,0,1).renderOrder=5;const m=M(p,ge,glass,0,0,0,1);m.renderOrder=6;return m};
  /* 원래 그림(draw.js의 SVG 조각)을 종이에 인쇄: 캔버스에 그대로 옮겨 그림 */
  const css=c=>{const m=/^var\((--[\w-]+)\)/.exec(c||'');return m?(m[1]==='--w-paper'?'#FFFDF8':getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim()||'#888'):c};
  function svgOn(x,inner){const d=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>','image/svg+xml').documentElement;
   const num=(e,a,b)=>+(e.getAttribute(a)||b||0);
   (function go(e,I){[...e.children].forEach(c=>{const P=Object.assign({},I);['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','font-size','font-weight','text-anchor'].forEach(a=>{const w=c.getAttribute(a);if(w!=null)P[a]=w});x.save();
     (c.getAttribute('transform')||'').replace(/(\w+)\(([^)]*)\)/g,(_,n,a)=>{const v=a.trim().split(/[\s,]+/).map(Number);if(n==='translate')x.translate(v[0],v[1]||0);if(n==='scale')x.scale(v[0],v[1]==null?v[0]:v[1]);if(n==='rotate'){if(v.length>2)x.translate(v[1],v[2]);x.rotate(v[0]*DEG);if(v.length>2)x.translate(-v[1],-v[2])}});
     if(c.getAttribute('opacity'))x.globalAlpha*=num(c,'opacity');const t=c.tagName;let p=null;
     if(t==='path')p=new Path2D(c.getAttribute('d'));
     if(t==='circle'||t==='ellipse'){p=new Path2D();p.ellipse(num(c,'cx'),num(c,'cy'),t==='circle'?num(c,'r'):num(c,'rx'),t==='circle'?num(c,'r'):num(c,'ry'),0,0,7)}
     if(t==='rect'){p=new Path2D();p.roundRect(num(c,'x'),num(c,'y'),num(c,'width'),num(c,'height'),num(c,'rx'))}
     if(t==='line'){p=new Path2D();p.moveTo(num(c,'x1'),num(c,'y1'));p.lineTo(num(c,'x2'),num(c,'y2'))}
     if(t==='text'){x.font=(P['font-weight']||700)+' '+(P['font-size']||20)+'px '+FF;x.textAlign={middle:'center',end:'right'}[P['text-anchor']]||'left';x.fillStyle=css(P.fill)||'#000';x.fillText(c.textContent,num(c,'x'),num(c,'y'))}
     if(p){if(P.fill!=='none'){x.fillStyle=css(P.fill)||'#000';x.fill(p)}if(P.stroke&&P.stroke!=='none'){x.strokeStyle=css(P.stroke);x.lineWidth=+(P['stroke-width']||1);x.lineCap=P['stroke-linecap']||'butt';x.lineJoin=P['stroke-linejoin']||'miter';x.setLineDash((P['stroke-dasharray']||'').split(/[\s,]+/).filter(Boolean).map(Number));x.stroke(p);x.setLineDash([])}}
     if(t==='g')go(c,P);x.restore()})})(d,{})}
  const rr=(x,a,b,w,h,r)=>{x.beginPath();x.roundRect(a,b,w,h,r)};

  /* 두꺼운 종이로 만든 도안: pts(그림 좌표, 아래쪽이 +y) · k(배율) · th(두께) · draw(x: 그림 좌표로 그리는 붓) */
  function card(p,pts,k,th,draw,o){o=o||{};const s=new T.Shape();pts.forEach((q,i)=>s[i?'lineTo':'moveTo'](q[0]*k,-q[1]*k));s.closePath();(o.holes||[]).forEach(h=>{const c=new T.Path();c.absarc(h[0]*k,-h[1]*k,h[2]*k,0,7);s.holes.push(c)});
   const X=pts.map(q=>q[0]),Y=pts.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),w=x1-x0,h=y1-y0,q=(o.px||512)/Math.max(w,h);
   const ge=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false,curveSegments:24}),uv=ge.attributes.uv,ps=ge.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)/k-x0)/w,1-(-ps.getY(i)/k-y0)/h);ge.rotateX(-HP);
   const t=tex(canvas(Math.ceil(w*q),Math.ceil(h*q),x=>{x.scale(q,q);x.translate(-x0,-y0);x.fillStyle=o.c||'#FFFDF8';x.fillRect(x0,y0,w,h);x.save();draw(x);x.restore();if(o.ln){x.strokeStyle=o.ln;x.lineWidth=o.lw||5;x.lineJoin='round';x.beginPath();pts.forEach((a,i)=>x[i?'lineTo':'moveTo'](a[0],a[1]));x.closePath();x.stroke()}}));
   return M(p,ge,[std(o.tn||'#E9E4DB',{map:t,roughness:.85,envMapIntensity:.55}),std(o.side||'#EDE3CC',{roughness:.9})],0,0,0)}

  const MK={};MK.gear=()=>K.gearScene(['실험복','보안경','실험용 장갑']);

  /* ── 실험 1: 뼈 도안·근육 도안·손잡이·똑딱단추로 만든 모형(실험대 위 깔개에 눕혀 놓음) ── */
  const AK=.0148,AW=(x,y)=>[(x-285)*AK,(y-185)*AK];
  /* 뼈 모양 테두리: 길이 L, 양 끝이 볼록 */
  function bonePts(L,a,b,m){const P=[],hw=t=>{const e=Math.min(1,t*L/34),f=Math.min(1,(1-t)*L/34);return m+(a-m)*Math.pow(1-e,1.4)+(b-m)*Math.pow(1-f,1.4)},N=26;
   for(let i=0;i<=N;i++)P.push([hw(i/N),i/N*L]);for(let i=1;i<14;i++){const u=i/14*Math.PI;P.push([b*Math.cos(u),L+6*Math.abs(Math.sin(u*2))+5*Math.sin(u)])}
   for(let i=N;i>=0;i--)P.push([-hw(i/N),i/N*L]);for(let i=1;i<14;i++){const u=i/14*Math.PI;P.push([-a*Math.cos(u),-(6*Math.abs(Math.sin(u*2))+5*Math.sin(u))])}return P}
  const boneD=(L)=>x=>{const g=x.createLinearGradient(-18,0,18,0);g.addColorStop(0,'#FFFBEE');g.addColorStop(.55,'#F6EBCF');g.addColorStop(1,'#DECDA6');x.fillStyle=g;x.fillRect(-40,-30,80,L+60);x.strokeStyle='rgba(150,120,70,.35)';x.lineWidth=1.6;x.lineCap='round';[-3,3.5].forEach((q,i)=>{x.beginPath();x.moveTo(q,24+i*9);x.lineTo(q,L-30-i*7);x.stroke()})};
  const upBone=p=>card(p,bonePts(160,17,17,9.5),AK,.05,boneD(160),{ln:'#9A8355',lw:2.6});
  function loBone(p){const q=G(),a=Math.atan2(24,22);p.add(q);const s=card(q,bonePts(32,11,9,9),AK,.045,boneD(32),{ln:'#9A8355',lw:2.6});s.rotation.y=-(Math.PI-a)*1;card(q,bonePts(150,17,14,9),AK,.05,boneD(150),{ln:'#9A8355',lw:2.6});return q}
  /* 근육 도안: 길이 100·너비 60짜리를 늘이고 줄임 */
  function musPts(){const P=[],N=40,w=t=>30*Math.pow(Math.max(0,1-t*t),.8)+5.5*Math.pow(Math.max(0,1-Math.pow(Math.abs(t),14)),.5);for(let i=0;i<=N;i++){const t=-1+2*i/N;P.push([t*50,-w(t)])}for(let i=N;i>=0;i--){const t=-1+2*i/N;P.push([t*50,w(t)])}return P}
  const musD=(c,d)=>x=>{const g=x.createLinearGradient(0,-34,0,34);g.addColorStop(0,mixc(c,'#FFFFFF',.32));g.addColorStop(.5,c);g.addColorStop(1,mixc(c,d,.45));x.fillStyle=g;x.fillRect(-60,-40,120,80);x.strokeStyle=d;x.globalAlpha=.42;x.lineWidth=.9;for(let i=-5;i<=5;i++){x.beginPath();x.moveTo(-48,i*.6);x.bezierCurveTo(-22,i*6.2,22,i*6.2,48,i*.6);x.stroke()}x.globalAlpha=.9;x.fillStyle='#F6EBCF';[-1,1].forEach(s=>{x.beginPath();x.moveTo(s*50,-8);x.quadraticCurveTo(s*38,0,s*50,8);x.lineTo(s*56,8);x.lineTo(s*56,-8);x.fill()})};
  const muscle=(p,k)=>{const g=G();p.add(g);card(g,musPts(),AK,.05,musD(MCOL[k][0],MCOL[k][1]),{ln:MCOL[k][1],lw:1.6,side:MCOL[k][1]});return g};
  const setMus=(g,P1,Q,y)=>{const dx=Q.x-P1.x,dy=Q.y-P1.y,L=Math.hypot(dx,dy),w=AW((P1.x+Q.x)/2,(P1.y+Q.y)/2);g.position.set(w[0],y,w[1]);g.rotation.y=-Math.atan2(dy,dx);g.scale.set((L/2+12)/50,1,Math.min(30,3000/L)/33)};
  const snapM=phy('#C9D1D8',{metalness:1,roughness:.22}),snapG=lat([[0,.03],[.045,.03],[.06,.05],[.075,.055],[.1,.045],[.125,.03],[.13,0],[0,0]],36),snap=p=>M(p,snapG,snapM);
  const handG=(p)=>{const s=[];const r=(cx,cy,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*HP;s.push([cx+7*Math.cos(a),cy+7*Math.sin(a)])}};r(1,5,0);r(-77,5,HP);r(-77,-5,Math.PI);r(1,-5,HP*3);return card(p,s,AK,.05,x=>{x.strokeStyle='#C99A2E';x.lineWidth=1.4;x.lineCap='round';for(let i=0;i<5;i++){x.beginPath();x.moveTo(-70+i*5,-6);x.lineTo(-70+i*5,6);x.stroke()}},{c:'#FFD25E',ln:'#A8842E',lw:2.4,side:'#D9A93A'})};
  function mat(w,d,x,z){const g=G(),m=M(g,rbox(w,.05,d,.18),std('#33695F',{roughness:.82}),x,0,z);decal(g,w-.3,d-.3,(c,W,H)=>{c.strokeStyle='rgba(220,240,232,.17)';c.lineWidth=1.4;const n=Math.round((w-.3)/.5),q=W/n;for(let i=0;i<=n;i++){c.beginPath();c.moveTo(i*q,0);c.lineTo(i*q,H);c.stroke()}for(let y=0;y<=H;y+=q){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}},x,.055,z,{rx:-HP});contact(g,x,z,w*1.12,d*1.14,.5);return g}
  MK.arm=()=>{const g=G(),m1=mat(9.6,5.2,1.4,0),m2=mat(6.6,5.2,-.45,0);g.add(m1,m2);
   const gc=[520,380],ghost=decal(g,gc[0]*AK,gc[1]*AK,()=>{},...(()=>{const w=AW(260,190);return[w[0],.062,w[1]]})(),{rx:-HP});let gv=null;const setGh=a=>{if(a===gv)return;gv=a;ghost.redraw((x,W)=>{x.setTransform(1,0,0,1,0,0);x.scale(W/520,W/520);svgOn(x,armArt(a,{ghost:1}).replace(/#6B7686/g,'#FFFFFF').replace(/opacity="\.7"/g,'opacity=".95"'));x.setTransform(1,0,0,1,0,0)})};
   const U=upBone(g),L=loBone(g),I=muscle(g,'in'),O=muscle(g,'out'),H=G(),sn=[0,1,2,3,4,5].map(()=>snap(g));g.add(H);handG(H);
   const need=[1,2,2,3,4,4],SS=i=>[430+i*36,318],ups=arrow(g,[0,0,.62],[0,0,-.62],YA,.075),dns=arrow(g,[0,0,-.62],[0,0,.62],YA,.075),hh=arrow(g,[.0,0,0],[-1.0,0,0],YA,.08),tp=[0,1,2,3].map(()=>arrow(g,[0,.75,0],[0,.12,0],YA,.055));
   const tg=['위팔뼈','아래팔뼈','안쪽 근육','바깥쪽 근육'].map((t,i)=>ftag(g,t,0,0,0,i<2?1.15:1.35,-1.05));
   const D0=(a,b,u)=>a+(b-a)*sm(u,0,1);
   return{g,items:[],fit:s=>s.big&&(s.pt<4||s.mv)?{x:1.75,y:0,z:0,w:4.7,h:2.2,pit:1.05}:{x:s.big?1.1:-.5,y:0,z:!s.big&&narrow()?-.45:0,w:s.big?4.3:3.2,h:!s.big&&narrow()?2.75:2.25,pit:1.05},
    pose(s,p){m1.visible=!!s.big;m2.visible=!s.big;const phi=LP(s.a,s.b,s.fx&&!s.mv?eio(p):1),Q=armPts(phi),u=[0,1,2,3,4].map(k=>s.pt>k?1:s.pt===k?(s.mv?p:1):0),mv=k=>sm(u[k],.04,.62),dn=k=>u[k]>.62?sm(u[k],.62,.9):0;
     /* 옆에 놓인 자리 → 이어진 자리 (그림 좌표) */
     const put=(o,x0,y0,r0,x1,y1,r1,t,y)=>{const w=AW(LP(x0,x1,t),LP(y0,y1,t));o.position.set(w[0],y+Math.sin(t*Math.PI)*.75,w[1]);o.rotation.y=-LP(r0,r1,t)*DEG};
     const hideS=s.ns;U.visible=L.visible=true;put(U,430,60,0,300,40,0,mv(1),.055);put(L,488,60,0,AE.x,AE.y,phi,mv(1),.105);
     /* 안쪽 근육: 아래쪽 끝 먼저(위쪽 끝은 느슨하게) */
     const t2=mv(2),t3=sm(u[3],.04,.6),A2={x:LP(Q.A.x-30,Q.A.x,t3),y:LP(Q.A.y+30,Q.A.y,t3)},pa={x:LP(552,A2.x,t2),y:LP(60,A2.y,t2)},pb={x:LP(552,Q.B.x,t2),y:LP(236,Q.B.y,t2)};setMus(I,pa,pb,.16+Math.sin(t2*Math.PI)*.8+(u[2]>0&&u[3]<1&&t2>=1?.02:0));
     const t4=mv(4),pd={x:LP(618,Q.D.x,t4),y:LP(236,Q.D.y,t4)},pc={x:LP(618,Q.C.x,t4),y:LP(80,Q.C.y,t4)};setMus(O,pd,pc,.158+Math.sin(t4*Math.PI)*.8);
     {const w=AW(LP(590,Q.H.x,t2),LP(272,Q.H.y,t2));H.position.set(w[0],.215+Math.sin(t2*Math.PI)*.8,w[1])}
     I.visible=H.visible=u[2]>0||!s.ns;O.visible=u[4]>0||!s.ns;
     const tgt=[AE,Q.B,Q.H,Q.A,Q.C,Q.D],yy=[.158,.212,.268,.212,.21,.21];sn.forEach((o,i)=>{const k=need[i],t=dn(k),a=SS(i),b=tgt[i],w=AW(LP(a[0],b.x,sm(t,0,.75)),LP(a[1],b.y,sm(t,0,.75)));o.visible=!(hideS&&u[k]<=0);o.position.set(w[0],t<=0?.06:LP(.06,yy[i],sm(t,.5,1))+Math.sin(sm(t,0,.9)*Math.PI)*.7,w[1])});
     tp.forEach((o,i)=>{const L0=s.mv?need.map((k,j)=>k===s.pt?j:-1).filter(j=>j>=0):[],j=L0[i],on=j!=null&&p>.86&&p<.995;o.visible=on;if(on){const w=AW(tgt[j].x,tgt[j].y);o.position.set(w[0],.3+.3*(1-sm(p,.86,.96)),w[1])}});
     ghost.visible=s.gh!=null;if(s.gh!=null)setGh(s.gh);
     const hw=AW(Q.H.x-112,Q.H.y);ups.visible=s.dir==='up';dns.visible=s.dir==='dn';[ups,dns].forEach(o=>o.position.set(hw[0],.3,hw[1]+(s.fx?0:s.dir==='up'?.62:s.dir==='dn'?-.62:0)));hh.visible=!!s.hh;hh.position.set(hw[0]+.05,.3,hw[1]);
     const mi={x:(Q.A.x+Q.B.x)/2,y:(Q.A.y+Q.B.y)/2},mo={x:(Q.D.x+Q.C.x)/2,y:(Q.D.y+Q.C.y)/2},ri=Math.min(30,3000/Math.hypot(Q.A.x-Q.B.x,Q.A.y-Q.B.y)),ro=Math.min(30,3000/Math.hypot(Q.D.x-Q.C.x,Q.D.y-Q.C.y)),pos=[[352,30],phi>75?[Q.tip.x+22,Q.tip.y+58]:[Q.tip.x+62,Q.tip.y-6],[mi.x-ri-52,mi.y-(phi>75?8:18)],[mo.x+ro+56,mo.y+5]];
     tg.forEach((o,i)=>{o.visible=!!s.lb;const w=AW(...pos[i]);o.position.set(w[0],.3,w[1])})}}};

  /* ── 실험 2: 소화기관 도안(구멍 6개)과 소화 과정 막대 ── */
  const DH=S6.map(k=>[HOLE[k][0],HOLE[k][1],11]);
  const rrPts=(x,y,w,h,r)=>{const P=[],c=(cx,cy,a)=>{for(let i=0;i<=6;i++){const q=a+i/6*HP;P.push([cx+r*Math.cos(q),cy+r*Math.sin(q)])}};c(x+w-r,y+h-r,0);c(x+r,y+h-r,HP);c(x+r,y+r,Math.PI);c(x+w-r,y+r,HP*3);return P};
  const doanD=x=>{svgOn(x,bodyBase({mouth:1})+ORG.liver+ORG.gall+ORG.stomach+ORG.pancreas+ORG.large+ORG.small+ORG.anus+ORG.eso+ORG.mouth)};
  const doanC=(p,k,holes)=>{const m=card(p,rrPts(26,4,268,466,14).map(q=>[q[0]-160,q[1]-225]),k,.035,x=>{x.translate(-160,-225);doanD(x);if(holes)DH.forEach(h=>{x.strokeStyle='#8A7A60';x.lineWidth=2;x.beginPath();x.arc(h[0],h[1],12,0,7);x.stroke()})},{px:1400,ln:'#BDB4A2',lw:4,side:'#E4D9C2',holes:holes?DH.map(h=>[h[0]-160,h[1]-225,h[2]]):[]});return m};
  /* 막대: 폭 100(구멍 여섯이 모두 막대 위에 오게) */
  const stickC=(p,k)=>card(p,rrPts(-50,-300,100,520,8),k,.03,x=>{x.fillStyle='#E9D6B0';x.fillRect(-60,-310,120,540);x.fillStyle='#B99E6E';rr(x,-34,-288,68,34,8);x.fill();x.fillStyle='#E9D6B0';x.beginPath();x.arc(0,-271,9,0,7);x.fill();x.strokeStyle='rgba(140,110,60,.35)';x.lineWidth=2;x.setLineDash([10,8]);x.beginPath();x.moveTo(-36,-240);x.lineTo(-36,205);x.moveTo(36,-240);x.lineTo(36,205);x.stroke()},{ln:'#A98D5C',lw:4,px:900,side:'#D9C393'});
  const foodT={},foodTex=k=>foodT[k]||(foodT[k]=tex(canvas(512,512,x=>svgOn(x,foodPic(k,256,256,256))))),foodM=(k)=>new T.MeshStandardMaterial({color:'#D8CFC6',map:foodTex(k),roughness:.85,envMapIntensity:.5});
  const lensR=1.42;
  function bigLens(p){const g=G();p.add(g);const r=M(g,tor(lensR+.04,.1),dark,0,.12,0);r.rotation.x=HP;const s=M(g,tor(lensR-.05,.035),steel,0,.16,0);s.rotation.x=HP;const d=M(g,new T.CircleGeometry(lensR-.02,72),foodM('s1'),0,.05,0,1);d.rotation.x=-HP;const gl=M(g,new T.CircleGeometry(lensR-.02,72),new T.MeshPhysicalMaterial({color:'#EAF6FB',transparent:true,opacity:.08,roughness:0,clearcoat:1,depthWrite:false}),0,.15,0,1);gl.rotation.x=-HP;cane(g,[lensR*.74,.12,lensR*.74],[lensR*1.34,.12,lensR*1.34],.13,phy('#B5522F',{roughness:.4,clearcoat:.4}));contact(g,0,.05,3.6,3.5,.5);
   return{g,set(k,u){d.material.map=foodTex(k);d.position.z=0;d.scale.setScalar(Math.max(.01,u))}}}
  MK.doan=()=>{const g=G(),A=doanC(g,DKK,0),B=doanC(g,DKK,1),bk=card(g,rrPts(-133,-220,266,464,14),DKK,.03,()=>{},{c:'#D9C9A8',side:'#CDBB95'}),st=G(),st2=G(),STP=15;stickC(st,DKK);g.add(st);
   const sh=contact(g,.05,.05,3.9,6.4,.5),ssh=contact(g,0,0,1.7,6.8,.4),rg=M(g,tor(.36,.03),std('#FF9F2E',{emissive:'#E07A00',emissiveIntensity:.5}),0,.12,0,1);rg.rotation.x=HP;
   const fd=S6.map((k,i)=>{const m=M(g,new T.CircleGeometry(12.5*DKK,32),foodM(k),0,0,0,1);m.rotation.x=-HP;return m}),cr=M(g,tor(15.5*DKK,.022),std('#FF9F2E',{emissive:'#E07A00',emissiveIntensity:.5}),0,.14,0,1);cr.rotation.x=HP;
   const Z=bigLens(g),LX=3.55,LZ=-.15;Z.g.position.set(LX,0,LZ);const dots=Array.from({length:16},()=>M(g,sph(.035,10),std('#FF9F2E',{emissive:'#E07A00',emissiveIntensity:.6}),0,0,0,1)),lt=S6.map((k,i)=>{const q=ftag(g,TIMES.e2s[i][1]+' 쪽 구멍',LX-.1,.2,LZ+1.95,1.9,-1.05);return q}),ot=TIMES.e2o.map(a=>ftag(g,a[1],0,.2,0,1.05,-1.05));
   const da=arrow(g,[0,0,-.62],[0,0,.5],YA,.085);
   /* 뜯기 전 한 장: 도안과 막대가 뜯는 선으로 이어진 종이 */
   const SW=560,SH=590,fr=card(g,[[-SW/2,-SH/2],[SW/2,-SH/2],[SW/2,SH/2],[-SW/2,SH/2]],DKK,.025,x=>{x.fillStyle='#F2ECDD';x.fillRect(-SW/2,-SH/2,SW,SH);x.fillStyle='#D8CEB8';rr(x,-242,-221,268,466,14);x.fill();rr(x,116,-280,100,520,8);x.fill()},{c:'#F2ECDD',side:'#E0D6C0'}),fsh=contact(g,0,.05,7.6,7.8,.5),pf=decal(g,SW*DKK,SH*DKK,(x,W,H)=>{x.scale(W/SW,H/SH);x.translate(SW/2,SH/2);x.strokeStyle='#8A7A60';x.lineWidth=3;x.setLineDash([9,8]);rr(x,-242,-221,268,466,14);x.stroke();rr(x,116,-280,100,520,8);x.stroke()},0,.075,0,{rx:-HP});
   const SX=2.75,shX=-108*DKK,stX=166*DKK;
   return{g,items:[],fit:s=>s.sheet||s.mv==='tear'?{x:.3,y:0,z:0,w:4.9,h:3,pit:1.05}:s.lens?{x:1.55,y:0,z:-.3,w:3.6,h:2.75,pit:1.05}:s.st||s.side?{x:s.side||s.mv==='insert'?1.1:0,y:0,z:-.3,w:s.side?3.4:2.4,h:2.85,pit:1.05}:{x:0,y:0,z:.05,w:2.4,h:2.45,pit:1.05},
    pose(s,p){const tr=s.mv==='tear'?p:s.sheet?0:1,sheetOn=s.sheet||s.mv==='tear',e=sm(tr,.12,.8);fr.visible=fsh.visible=!!sheetOn;pf.visible=!!sheetOn&&tr<.1;
     fr.position.set(-e*7.5,0,0);fr.rotation.y=e*.3;fsh.visible=!!(fr.visible&&e<.05);
     const dx=sheetOn?LP(shX,0,e):0,ly=sheetOn?LP(.03,.0,e)+Math.sin(e*Math.PI)*.5:0,hol=!!s.holes;A.visible=!hol;B.visible=bk.visible=hol;[A,B].forEach(o=>o.position.set(dx,hol?.075:ly,0));sh.visible=!sheetOn||e>.98;
     /* 막대: 옆 → 도안 속 → 조금씩 아래로 */
     const o=s.st?LP(s.o0==null?s.off:s.o0,s.off,s.mv==='slide'?sm(p,.05,.7):1):0,iu=s.mv==='insert'?p:1,ON=s.st?1:0;st.visible=!!(sheetOn||s.side||s.st);
     let x=0,z=0,y=.035;if(sheetOn){x=LP(stX,SX,e);y=ly;z=20*DKK*(1-e)}else if(!ON){x=SX;y=0;z=.45}
     else{const a=sm(iu,0,.38),b=sm(iu,.4,.95);x=LP(SX,0,a);z=LP(LP(.45,-5.4,a),o*STP*DKK-90*DKK+.45,b);y=LP(0,.035,a)+Math.sin(a*Math.PI)*.7;if(!s.mv||s.mv==='slide'){x=0;z=o*STP*DKK-90*DKK+.45;y=.035}}
     st.position.set(x,y,z);ssh.visible=!!(st.visible&&!s.st&&(!sheetOn||e>.98));ssh.position.set(x+.05,.005,z-.4);
     /* 구멍 속 그림 */
     S6.forEach((k,i)=>{const c=s.cur===i,on=c||((s.seen||0)>>i&1),w=DK(HOLE[k][0],HOLE[k][1]);fd[i].visible=!!on&&hol;const q=c&&s.mv==='slide'?sm(p,.05,.7):1;fd[i].position.set(w[0],.069,w[1]-(1-q)*27*DKK)});
     const L=s.lens&&s.cur>=0;cr.visible=!!L;Z.g.visible=!!L;lt.forEach((q,i)=>q.visible=!!L&&i===s.cur);if(L){const w=DK(HOLE[S6[s.cur]][0],HOLE[S6[s.cur]][1]),q=s.mv==='slide'?sm(p,.35,.8):1;cr.position.set(w[0],.13,w[1]);Z.set(S6[s.cur],q);const ax=w[0]+.2,ex=LX-lensR-.16,ez=LZ;dots.forEach((d,i)=>{const u=(i+.5)/16;d.visible=u<q;d.position.set(LP(ax,ex,u),.16,LP(w[1],ez,u))})}else dots.forEach(d=>d.visible=false);
     rg.visible=!!s.hi;ot.forEach((q,i)=>q.visible=TIMES.e2o[i][0]===s.hi&&!s.fx);if(s.hi){const c=ORGC[s.hi],w=DK(c[0],c[1]);rg.position.set(w[0],.12,w[1]);rg.scale.setScalar(s.hi==='oSmall'?1.25:s.hi==='oEso'?1.35:1.1);ot.forEach(q=>q.position.set(w[0]+1.02,.25,w[1]))}
     da.visible=!!(s.dn||(s.lens&&s.cur<0));da.position.set(.0,.25,-3.15+.0);if(s.lens&&s.cur<0)da.position.set(.95,.25,-2.55)}}};
  MK.foods=()=>{const g=G();S6.forEach((k,i)=>{const x=(i-2.5)*2.08,q=G();q.position.set(x,1.05,0);g.add(q);M(q,new T.CircleGeometry(.86,64),foodM(k),0,0,.02,1);M(q,tor(.89,.075),dark,0,0,0);M(q,cyl(.9,.9,.05,64),dark,0,0,-.04).rotation.x=HP;tag(g,TIMES.e2s[i][1],x,.35,1.25,0);if(i<5)arrow(g,[x+.98,1.05,.05],[x+1.12,1.05,.05],'#4B5465',.03)});return{g,items:[],fit:()=>({x:0,y:.9,z:0,w:6.4,h:1.4,pit:.05})}};

  /* ── 실험 3: 물이 든 수조와 호스가 달린 펌프 ── */
  const TW=5.4,TH=1.45,TD=1.9,TZ=.55,WL=.92,WC=['#8CC9EA','#D2362B'];
  function trough(){const g=G(),t=.05,pl=phy('#DCEBF3',{transparent:true,opacity:.2,roughness:.05,clearcoat:1,depthWrite:false,envMapIntensity:1.3});
   M(g,box(TW,t,TD),pl,0,t/2,0,1).renderOrder=2;[[0,TH/2,-TD/2,TW,TH,t],[0,TH/2,TD/2,TW,TH,t],[-TW/2,TH/2,0,t,TH,TD],[TW/2,TH/2,0,t,TH,TD]].forEach((a,i)=>M(g,box(a[3],a[4],a[5]),pl,a[0],a[1],a[2],1).renderOrder=i===1?8:2);
   const rm=phy('#C9DCE7',{roughness:.12,transparent:true,opacity:.75,clearcoat:1});[[0,TD/2,TW+.12,.12],[0,-TD/2,TW+.12,.12],[TW/2,0,.12,TD],[-TW/2,0,.12,TD]].forEach(a=>M(g,box(a[2],.07,a[3]),rm,a[0],TH,a[1],1).renderOrder=9);[-1,1].forEach(a=>[-1,1].forEach(b=>M(g,box(.06,TH,.06),rm,a*TW/2,TH/2,b*TD/2,1).renderOrder=9));
   const wm=phy(WC[0],{transparent:true,opacity:.45,roughness:.06,clearcoat:.8,depthWrite:false,emissive:'#7A0F08',emissiveIntensity:0}),sm0=phy('#C4E4F6',{transparent:true,opacity:.4,roughness:.05,clearcoat:1,depthWrite:false}),lm=phy('#4E9CCB',{transparent:true,opacity:.8});
   M(g,box(TW-.1,WL,TD-.1),wm,0,.05+WL/2,0,1).renderOrder=4;const sf=M(g,new T.PlaneGeometry(TW-.1,TD-.1),sm0,0,.055+WL,0,1);sf.rotation.x=-HP;sf.renderOrder=5;M(g,box(TW-.08,.02,.02),lm,0,.05+WL,TD/2-.02,1).renderOrder=9;contact(g,.05,.05,TW*1.3,TD*1.7,.6);
   return{g,red(u){wm.color.set(mixc(WC[0],WC[1],u));wm.opacity=LP(.45,.66,u);wm.emissiveIntensity=.5*u;sm0.color.set(mixc('#C4E4F6','#F0897C',u));lm.color.set(mixc('#4E9CCB','#9E1E15',u))}}}
  /* 붉은 물이 흐르는 투명 호스: s(지나간 거리)만큼 무늬가 앞으로 */
  const hoseG=phy('#EAF6FC',{transparent:true,opacity:.24,roughness:.05,clearcoat:1,depthWrite:false,envMapIntensity:1.4});
  function hose(p,pts,len){const g=G();p.add(g);const o=M(g,tube(pts,.105,70),hoseG,0,0,0,1);o.renderOrder=7;M(g,tube(pts,.105,70),edge,0,0,0,1).renderOrder=6;
   const t=tex(canvas(256,32,(x,w,h)=>{x.fillStyle='#C3291E';x.fillRect(0,0,w,h);const q=x.createLinearGradient(0,0,w,0);q.addColorStop(0,'rgba(255,214,196,0)');q.addColorStop(.42,'rgba(255,214,196,0)');q.addColorStop(.72,'rgba(255,222,205,.98)');q.addColorStop(.76,'rgba(255,214,196,0)');q.addColorStop(1,'rgba(255,214,196,0)');x.fillStyle=q;x.fillRect(0,0,w,h)}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping}),R1=len/GAP/1.6;t.repeat.set(R1,1);
   M(g,tube(pts,.068,70),new T.MeshStandardMaterial({map:t,roughness:.35,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.3}),0,0,0,1);return{g,flow(s){t.offset.x=-(s/GAP/1.6)%1}}}
  const PY=2.62,PZ=-1.0;
  function bulb(p){const g=G();p.add(g);const b=G();g.add(b);const P=[[.13,-.98],[.15,-.9]];for(let i=0;i<=20;i++){const t=-1+i/10;P.push([.16+.27*Math.pow(Math.max(0,1-t*t),.6),t*.84])}P.push([.15,.9],[.13,.98]);const ge=lat(P,48);ge.rotateZ(HP);const rb=phy('#3E4750',{roughness:.42,clearcoat:.35});M(b,ge,rb);[-.42,-.14,.14,.42].forEach(x=>{const r=M(b,tor(.165+.27*Math.pow(1-Math.pow(x/.84,2),.6),.022),rb,x,0,0);r.rotation.y=HP});
   [-1,1].forEach(s=>{const c=M(g,cyl(.15,.15,.2,28),phy('#2F6FC0',{roughness:.32,clearcoat:.6}),s*1.02,0,0);c.rotation.z=HP;const r=M(g,cyl(.18,.18,.06,28),phy('#1D4A80',{roughness:.35}),s*.95,0,0);r.rotation.z=HP});return{g,sq(u){b.scale.set(1+.05*u,1-.46*u,1+.18*u);b.position.y=-.12*u}}}
  function dyeB(p,c){const g=G();p.add(g);M(g,cyl(.24,.24,.62,36),phy('#D8433A',{roughness:.25,clearcoat:.8}),0,.31,0);M(g,lat([[.24,.62],[.22,.7],[.11,.76],[.1,.8]],36),phy('#D8433A',{roughness:.25,clearcoat:.8}));M(g,cyl(.245,.245,.3,36,1),std('#FFF4EE',{roughness:.8}),0,.32,0);decal(g,.34,.2,(x,w,h)=>{x.fillStyle='#B3261C';x.beginPath();x.moveTo(w/2,h*.08);x.bezierCurveTo(w*.75,h*.5,w*.68,h*.95,w/2,h*.95);x.bezierCurveTo(w*.32,h*.95,w*.25,h*.5,w/2,h*.08);x.fill()},0,.32,.25);const cap=M(g,cyl(.1,.12,.2,28),phy('#F4F6F8',{roughness:.35,clearcoat:.5}),0,.88,0);M(g,cyl(.028,.06,.16,20),phy('#F4F6F8',{roughness:.35}),0,1.04,0);return g}
  /* 말아 놓은 펌프(호스를 놓기 전) */
  function coilP(){const g=G(),b=bulb(g);b.g.position.y=.44;const hm=phy('#DCECF4',{transparent:true,opacity:.75,roughness:.12,clearcoat:.8});[-1,1].forEach(s=>{const P=[[s*1.1,.44,0],[s*1.45,.4,.02],[s*1.72,.16,.2],[s*1.62,.1,.62],[s*1.05,.1,.86],[s*.5,.1,.98-.14*s]];M(g,tube(P,.1,50),hm)});return g}
  MK.pump=()=>{const g=G(),Q=trough(),P=G(),C=coilP(),D=dyeB(g),bench=G();Q.g.position.z=TZ;g.add(Q.g,P,C,bench);
   /* 펌프를 올려 두는 받침대 */
   const bm=phy('#E3E8EC',{roughness:.5,clearcoat:.2});M(bench,rbox(2.5,.12,1.05,.08),bm,0,PY-.58,PZ-.12);[-1.05,1.05].forEach(x=>[-.35,.35].forEach(z=>M(bench,cyl(.05,.05,PY-.58,16),steel,x,(PY-.58)/2,PZ-.12+z)));const cr=M(bench,rbox(1.5,.2,.8,.09),std('#7F93A6',{roughness:.95}),0,PY-.5,PZ);contact(bench,0,PZ,3,1.6,.5);
   const B=bulb(P);B.g.position.set(0,PY,PZ);
   const h1=hose(P,[[-1.95,.22,.75],[-2.0,.7,.7],[-2.05,1.5,.5],[-2.0,2.25,-.1],[-1.65,2.6,-.75],[-1.1,PY,PZ]],LUP),h2=hose(P,[[1.1,PY,PZ],[1.6,2.64,-.8],[2.0,2.55,-.2],[2.2,2.25,.35],[2.22,1.9,.55],[2.22,1.62,.6]],LDN);
   /* 물 밖 호스를 잡아 주는 집게 스탠드 */
   const sd=G();P.add(sd);M(sd,rbox(.9,.1,1.1,.06),dark,3.35,0,.35);M(sd,cyl(.045,.045,3.1,16),steel,3.45,1.55,.2);cane(sd,[3.45,2.12,.2],[2.36,2.05,.46],.04,steel);const ck=M(sd,tor(.145,.04),phy('#2F6FC0',{roughness:.35,clearcoat:.5}),2.215,2.05,.47);ck.rotation.x=HP-.25;M(sd,box(.2,.2,.2),dark,3.45,2.12,.2);contact(sd,3.35,.35,1.6,1.9,.5);
   const rd=phy('#C62F24',{roughness:.15,clearcoat:1}),dr=[0,1,2].map(()=>M(g,sph(.062,14),rd,0,0,0,1)),rp=[0,1].map(()=>{const m=M(g,tor(.2,.012),phy('#FFC2B6',{transparent:true,opacity:.8}),2.22,.06+WL+.01,.6,1);m.rotation.x=HP;m.renderOrder=10;return m});
   const plm=phy('#C62F24',{transparent:true,opacity:.55,depthWrite:false,roughness:.8}),pls=Array.from({length:9},(_,i)=>{const m=M(g,sph(.3,18),plm,0,0,0,1);m.renderOrder=5;return m});
   const sqA=[arrow(P,[0,.95,0],[0,.12,0],YA,.09),arrow(P,[0,0,.98],[0,0,.14],YA,.075)],reA=arrow(P,[0,.1,0],[0,.85,0],AIR,.075);sqA[0].position.set(0,0,0);
   const dA=[arrow(P,[1.25,PY+.42,PZ],[2.05,PY+.36,-.35],YA,.07),arrow(P,[2.62,2.0,.75],[2.62,1.25,.8],YA,.07)],uA=[arrow(P,[-2.5,1.15,.75],[-2.5,2.0,.4],YA,.07),arrow(P,[-2.05,PY+.36,-.35],[-1.25,PY+.42,PZ],YA,.07)];
   const tg=[ftag(g,'물에 잠긴 호스',-3.5,1.75,.3,1.75),ftag(g,'물에 잠기지 않은 호스',3.75,2.75,.2,1.9),ftag(g,'펌프',0,1.72,PZ+.5,.8)];
   const bsq={v:0};
   return{g,items:[],fit:s=>s.hose||s.side===2||s.mv==='hose'?{x:s.side===2||s.mv==='hose'?.9:.1,y:1.72,z:0,w:s.side===2||s.mv==='hose'?5.1:4.7,h:2.12,pit:.22}:{x:.2,y:1.22,z:0,w:4.3,h:1.85,pit:.27},
    pose(s,p){const hi=s.mv==='hose'?sm(p,.15,.9):s.hose?1:0;Q.red(s.mv==='dye'?sm(p,.3,.95):s.dye?1:0);P.visible=hi>.12;bench.visible=P.visible;P.position.y=(1-hi)*1.6;bench.position.y=0;C.visible=s.side===2||(s.mv==='hose'&&hi<=.12);C.position.set(4.35,sm(p,0,.15)*(s.mv==='hose'?.9:0),.5);C.scale.setScalar(.92);
     /* 색소 병 */
     D.visible=s.side===1;if(s.mv==='dye'){const a=sm(p,0,.22),b=1-sm(p,.66,.9);const q=Math.min(a,b);D.position.set(LP(3.7,.95,q),LP(0,2.0,q),LP(.6,.55,q));D.rotation.z=2.2*sm(q,.55,1)}else{D.position.set(3.7,0,.6);D.rotation.z=0}
     const dy=s.mv==='dye';pls.forEach((m,i)=>{const u=dy?cl((p-.28-i*.045)/.42):0;m.visible=u>0&&u<1;const a=i*2.4;m.position.set(.05+Math.cos(a)*u*(.5+i*.22),.75-.35*Math.sin(i),TZ+Math.sin(a)*u*.55);const k=.5+u*2;m.scale.set(k*1.35,Math.min(1.5,k*.8),k*.8)});plm.opacity=dy?.5*(1-sm(p,.55,.98)):0;
     /* 물의 움직임: 원래 셈(flowAt) 그대로 */
     const F=flowAt((s.h0||0)+(s.hd||0)*(s.fx&&!s.mv?p:s.go?1:0)),go=!!s.go&&p<1;h1.flow(F.up);h2.flow(F.dn);const q=s.sq!=null?s.sq:F.sq;B.sq(q);
     sqA.forEach((a,i)=>{a.visible=(go&&F.ph==='dn')||s.sq!=null;a.position.set(0,i?PY-.1:PY+.45-.22*q,i?PZ+.42:PZ)});reA.visible=go&&F.ph==='up';reA.position.set(0,PY+.42-.2*q,PZ);
     dA.forEach(a=>a.visible=(go&&F.ph==='dn')||!!s.way);uA.forEach(a=>a.visible=(go&&F.ph==='up')||!!s.way);if(s.sq!=null)sqA[1].visible=true;
     const drp=go&&F.ph==='dn',hh=(s.h0||0)+(s.hd||0)*p;dr.forEach((m,i)=>{m.visible=dy?p>.2&&p<.66:drp;if(dy){const u=(p*9+i/3)%1;m.position.set(.32,LP(1.95,1.0,u*u),.55)}else{const u=(hh*1.1+i/3)%1;m.position.set(2.22,LP(1.55,.06+WL,u*u),.6)}m.scale.set(1,1.35,1)});rp.forEach((m,i)=>{m.visible=drp;const u=(hh*1.1+i/2)%1;m.scale.setScalar(.5+u*1.7)});
     tg.forEach((o,i)=>o.visible=!!s.lb&&hi>.98)}}};

  /* ── 실험 4: 주름 빨대와 종이봉투로 만든 호흡기관 모형(실험대에 눕혀 놓음) ── */
  const VK=.0122,VW=(x,y)=>[(x-480)*VK,(y-300)*VK],J=BG4.j,TP=BG4.top;
  const kraft=(()=>{const t=tex(canvas(512,512,(x,w)=>{x.fillStyle='#D9B988';x.fillRect(0,0,w,w);for(let i=0;i<1500;i++){x.strokeStyle=rnd(i,1)>.5?'rgba(255,240,210,.13)':'rgba(120,80,30,.1)';x.lineWidth=1+rnd(i,2)*1.5;const a=rnd(i,3)*w,b=rnd(i,4)*w,L=8+rnd(i,5)*26;x.beginPath();x.moveTo(a,b);x.lineTo(a+(rnd(i,6)-.5)*6,b+L);x.stroke()}}));return std('#FFFFFF',{map:t,roughness:.88,side:T.DoubleSide})})();
  /* 종이봉투: p = 부푼 정도(원래 그림의 bag과 같은 0~1). 위아래 두 장을 옆선에서 이음 */
  function bagM(){const g=G(),NU=34,NV=30,mk=()=>{const q=new T.PlaneGeometry(1,1,NV,NU);const m=M(g,q,kraft);return q},A=mk(),B=mk();let v=null;
   const tape=M(g,cyl(.3,.33,.2,36,1),tapeM(),0,.12,.02);tape.rotation.x=HP;tape.scale.z=.55;const o={g,top:.06,set(p){if(p===v)return;v=p;const L=(150+6*p)*VK,e=[A,B];
     const W=u=>{const f=u<.16?LP(20,58,Math.pow(sm(u,0,.16),.8)):58,r=LP(20,90,Math.pow(sm(u,-.06,.4),.75))-22*Math.pow(sm(u,.55,1),1.6);return LP(f,r,p)*VK},TT=u=>LP(.035,.1+.72*Math.pow(sm(u,-.04,.45),.8)*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(u-.45)/.55),2.6)),.6)*Math.pow(1-Math.pow(u,14),.5),p);let cy=LP(.06,.62,p);o.top=cy+LP(.04,.86,p);
     e.forEach((q,s)=>{const P=q.attributes.position;for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++){const u=i/NU,w=j/NV*2-1,h=W(u),t=TT(u),lens=Math.pow(Math.max(0,1-Math.pow(Math.abs(w),LP(5,2.7,p))),LP(.5,.62,p)),cr=(Math.sin(w*9+u*7)*Math.sin(u*17-w*4)*.5+Math.sin(w*23+u*13)*.22+(Math.abs((u*6+w*1.7)%1-.5)-.25)*.9)*LP(.035,.06,p)*Math.pow(Math.max(0,1-w*w),.5)*(u<.08?u/.08:1);const y=LP(.06,cy,Math.pow(u<.25?u/.25:1,.8))+(s?-1:1)*(t*lens)+cr*(s?0:1);P.setXYZ(i*(NV+1)+j,w*h,Math.max(.012,y),u*L)}P.needsUpdate=true;q.computeVertexNormals()});
     if(true){const q=B.attributes.normal;for(let i=0;i<q.count;i++)q.setXYZ(i,-q.getX(i),-q.getY(i),-q.getZ(i))}}};return o}
  function tapeM(){return phy('#FFF6CC',{transparent:true,opacity:.55,roughness:.12,clearcoat:1,side:T.DoubleSide})}
  const strawT=c=>{const t=tex(canvas(16,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<4;i++)x.fillRect(0,i*64+14,w,13)}));return phy('#FFFFFF',{map:t,roughness:.25,clearcoat:.9})};
  function straw(p,s,k){const g=G();p.add(g);const pt=[[7,TP],[7,(TP+J)/2],[7,J-6],[12,J+18],[40,J+44],[75,J+65],[112,J+92]].map(q=>{const w=VW(480+s*q[0],q[1]);return[w[0],.1,w[1]]}),ma=strawT(s<0?'#4C9BDD':'#4DB48E');M(g,tube(pt,.083,60),ma);const c=new T.CatmullRomCurve3(pt.map(q=>new T.Vector3(...q))),N=11;for(let i=0;i<N;i++){const u=.6+i/N*.2,q=c.getPoint(u),d=c.getTangent(u),r=M(g,tor(.088,.017),ma);r.position.copy(q);r.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d)}return g}
  function roll(){const g=G(),r=M(g,tor(.46,.13),tapeM(),0,.17,0);r.rotation.x=HP;r.scale.z=1.5;const c=M(g,new T.CylinderGeometry(.33,.33,.34,40,1,true),std('#C99A62',{roughness:.9,side:T.DoubleSide}),0,.17,0);const o=M(g,new T.CylinderGeometry(.56,.56,.34,48,1,true),phy('#F3E8B4',{transparent:true,opacity:.75,roughness:.15,clearcoat:1,side:T.DoubleSide}),0,.17,0);const t=M(g,new T.RingGeometry(.33,.56,48),phy('#F7EEC2',{transparent:true,opacity:.8,roughness:.2,side:T.DoubleSide}),0,.34,0);t.rotation.x=-HP;contact(g,0,.03,1.6,1.5,.5);return g}
  const SK=[['코','#F3C36B'],['숨관','#9CD2EC'],['숨관가지','#86BDE8'],['숨관가지','#86BDE8'],['폐','#F3A9B2'],['폐','#F3A9B2']];
  function stk(p,i){const t=SK[i][0],w=t.length>2?1.2:t.length>1?.86:.64,m=M(p,rbox(w,.045,.5,.1),std('#FFFFFF',{roughness:.6}));decal(m,w-.06,.44,(x,W,H)=>{x.fillStyle=SK[i][1];rr(x,2,2,W-4,H-4,H*.24);x.fill();x.fillStyle='#17202E';x.font='800 '+H*.62+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,W/2,H*.54)},0,.05,0,{rx:-HP});return m}
  MK.lung=()=>{const g=G(),L=[-1,1].map(s=>straw(g,s)),bs=[-1,1].map(s=>{const b=bagM();g.add(b.g);return b}),bsh=[0,1].map(()=>contact(g,0,0,2,2.6,.5)),rl=roll();g.add(rl);
   const tp=[0,1,2,3].map(i=>{const w=VW(480,TP+24+i*36+6),m=M(g,cyl(.2,.2,.17,28,1),tapeM(),w[0],.1,w[1]);m.rotation.x=HP;m.scale.x=.98;m.scale.z=.56;m.renderOrder=6;return m});
   const gh=decal(g,320*VK,170*VK,(x,W,H)=>{x.scale(W/320,H/170);x.strokeStyle='#FFFFFF';x.lineWidth=3.4;x.setLineDash([9,7]);[40,280].forEach(c=>{x.strokeRect(c-(c<100?38:38)+0,8,76,152)})},0,.02,0,{rx:-HP,mat:{depthTest:false}});gh.visible=false;
   const gl=[-1,1].map(s=>{const m=decal(g,124*VK,158*VK,(x,W,H)=>{x.scale(W/124,H/158);[['rgba(20,32,48,.55)',6],['#FFFFFF',3.4]].forEach(q=>{x.strokeStyle=q[0];x.lineWidth=q[1];x.setLineDash([9,7]);x.strokeRect(4,4,116,150)})},0,0,0,{rx:-HP,mat:{depthTest:false,emissive:'#FFFFFF',emissiveIntensity:.4}});m.renderOrder=20;return m});
   const S=SK.map((_,i)=>stk(g,i)),sheetC=G();g.add(sheetC);M(sheetC,rbox(2.6,.03,1.9,.08),std('#FFFFFF',{roughness:.8}));contact(sheetC,0,0,2.7,2.3,.4);sheetC.position.set(3.6,0,-1.1);
   const air=[0,1,2].map(()=>arrow(g,[0,0,-.42],[0,0,.2],AIR,.06)),aw=[-1,1].map(s=>[0,1].map(()=>arrow(g,[0,0,-.2],[s*.32,0,.12],AIR,.045))),ia=arrow(g,[0,.1,-3.15],[0,.1,-2.6],AIR,.08);
   return{g,items:[],fit:s=>s.gh||s.air||(s.bg===2&&!s.mv&&!s.sh)?{x:0,y:0,z:-.05,w:2.9,h:2.35,pit:1}:{x:s.bg?.35:.55,y:0,z:s.bg?.05:-.75,w:s.bg?4.7:3.5,h:s.bg?2.4:1.75,pit:1},
    pose(s,p){const j=s.mv==='st1'?sm(p,.05,.45):s.jn?1:0;L.forEach((o,i)=>{const d=i?1:-1;o.position.x=d*(1-j)*83*VK;o.rotation.y=0});tp.forEach((m,i)=>{const u=s.mv==='st1'?sm(p,.5+i*.11,.62+i*.11):s.jn?1:0;m.visible=u>.02;m.scale.x=.98*(1+(1-u)*.8)});
     /* 봉투 */
     const bu=s.mv==='st2'?sm(p,.05,.62):s.bg===2?1:0,q=LP(s.q0||0,s.q1||0,s.fx&&!s.mv?eio(p):1);bs.forEach((b,i)=>{const d=i?1:-1;b.g.visible=!!s.bg;b.set(q);const a=VW(480+d*262,300),e=VW(480+d*120,J+86);b.g.position.set(LP(a[0],e[0],bu),Math.sin(bu*Math.PI)*.3,LP(a[1],e[1],bu));b.g.children[2].visible=s.mv==='st2'?p>.72:s.bg===2;bsh[i].visible=!!s.bg&&(bu===0||bu===1);bsh[i].position.set(b.g.position.x+.05,.006,b.g.position.z+.95);bsh[i].scale.setScalar(1+q*.55);
      gl[i].visible=!!s.gh;gl[i].position.set(e[0],.03,e[1]+75*VK)});gh.visible=false;
     rl.visible=!!s.tp;const rw=s.mv==='st1'&&p>.45?1:0;rl.position.set(3.35,0,-1.15);
     /* 붙임딱지 */
     const at0=i=>[3.6+(i%2?.62:-.62),.04,-1.1+(Math.floor(i/2)-1)*.58],wt=[VW(540,TP+10),VW(552,186),VW(480-122,J+36),VW(480+122,J+36),VW(360,J+186),VW(600,J+186)];S.forEach((m,i)=>{const u=s.mv==='st3'?sm(p,.06+i*.13,.28+i*.13):s.sk?1:0,a=at0(i),y1=i>3?bs[0].top+.03:.2;m.visible=!!(s.sk||s.sh);m.position.set(LP(a[0],wt[i][0],u),LP(a[1],y1,u)+Math.sin(u*Math.PI)*.7,LP(a[2],wt[i][1],u))});sheetC.visible=!!s.sh;
     /* 불어 넣는 공기 */
     air.forEach((a,i)=>{a.visible=!!s.air;const u=(p*3+i/3)%1;a.position.set(0,.34,LP(-2.75,-.75,u));a.scale.setScalar(.55+.45*Math.sin(u*Math.PI))});aw.forEach((A,k)=>A.forEach((a,i)=>{const d=k?1:-1,u=(p*3+i/2+.2)%1;a.visible=!!s.air;a.position.set(d*LP(.25,1.1,u),.36,LP(-.35,.35,u));a.scale.setScalar(.55+.45*Math.sin(u*Math.PI))}));ia.visible=!!s.ai}}};

  /* ── 실험 5: 전자 체온계와 스마트 기기 ── */
  function thermoD(p){const g=G();p.add(g);const wh=phy('#F4F7F9',{roughness:.3,clearcoat:.6}),bl=phy('#3C8FD0',{roughness:.35,clearcoat:.5});
   const s=new T.Shape();s.moveTo(-1.75,.62);s.lineTo(1.5,.62);s.quadraticCurveTo(2.0,.62,2.0,.1);s.lineTo(2.0,-.1);s.quadraticCurveTo(2.0,-.62,1.5,-.62);s.lineTo(-1.75,-.62);s.quadraticCurveTo(-2.15,-.5,-2.45,-.2);s.lineTo(-2.45,.2);s.quadraticCurveTo(-2.15,.5,-1.75,.62);M(g,new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:16}),wh,0,0,-.35);
   const n=M(g,cyl(.14,.2,.75,28),wh,-2.78,0,-.2);n.rotation.z=HP;const t=M(g,new T.CapsuleGeometry(.1,.36,8,20),steel,-3.3,0,-.2);t.rotation.z=HP;const b=M(g,cyl(.24,.24,.1,36),bl,1.52,0,.03);b.rotation.x=HP;
   const c=canvas(768,320,()=>{}),tx=tex(c);M(g,rbox(2.74,.06,1.02,.08),phy('#8FA79A',{roughness:.4}),-.28,0,.0).rotation.x=HP;const f=M(g,new T.PlaneGeometry(2.6,.88),new T.MeshStandardMaterial({map:tx,roughness:.35,emissive:'#FFFFFF',emissiveMap:tx,emissiveIntensity:.35}),-.28,0,.075,1);let v0='';
   return{g,set(v,bz,hl){const k=v+'|'+(bz==null?'':bz.toFixed(2))+hl;if(k===v0)return;v0=k;const x=c.getContext('2d'),W=768,H=320;x.fillStyle=hl?'#FFF3B0':'#D6EBDD';x.fillRect(0,0,W,H);x.fillStyle='#14301C';x.textBaseline='middle';x.textAlign='right';x.font='800 '+(H*.72)+'px '+FF;x.fillText(bz!=null?'--.-':v||'--.-',W*.76,H*(bz!=null?.46:.53));x.font='800 '+(H*.34)+'px '+FF;x.textAlign='left';x.fillText('°C',W*.79,H*.6);if(bz!=null){x.fillStyle='rgba(20,48,28,.18)';rr(x,W*.14,H*.86,W*.72,H*.07,8);x.fill();x.fillStyle='#2E7D4F';rr(x,W*.14,H*.86,Math.max(8,W*.72*bz),H*.07,8);x.fill()}tx.needsUpdate=true}}}
  function phoneD(p){const g=G();p.add(g);const s=rshape(2.0,3.1,.26);M(g,new T.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3}),phy('#232B38',{roughness:.3,clearcoat:.8}),0,0,-.17);
   const c=canvas(600,960,()=>{}),tx=tex(c),f=M(g,new T.PlaneGeometry(1.84,2.944),new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.25,emissive:'#FFFFFF',emissiveMap:tx,emissiveIntensity:.42}),0,0,.008,1);let v0='';
   return{g,set(v,bz,hl){const k=v+'|'+(bz==null?'':bz.toFixed(3))+hl;if(k===v0)return;v0=k;const x=c.getContext('2d'),W=600,H=960;x.clearRect(0,0,W,H);x.fillStyle=hl?'#FFF7D0':'#FFFFFF';rr(x,0,0,W,H,56);x.fill();x.fillStyle='#EEF1F5';x.beginPath();x.arc(W/2,290,190,0,7);x.fill();
     x.lineWidth=26;x.strokeStyle='#E1E5EB';x.beginPath();x.arc(W/2,290,190,0,7);x.stroke();if(bz!=null){x.strokeStyle='#2E7D4F';x.lineCap='round';x.beginPath();x.arc(W/2,290,190,-HP,-HP+Math.PI*2*bz);x.stroke()}
     x.save();x.translate(W/2,300);const z=2.6*(bz!=null?1+.12*Math.abs(Math.sin(bz*Math.PI*9)):1);x.scale(z,z);x.fillStyle='#D9443A';x.fill(new Path2D('M0 34 C-12 16 -44 14 -44 -12 C-44 -36 -12 -40 0 -18 C12 -40 44 -36 44 -12 C44 14 12 16 0 34Z'));x.restore();
     x.fillStyle='#141A26';x.textAlign='center';x.textBaseline='middle';x.font='800 270px '+FF;x.fillText(bz!=null?'--':v||'--',W/2,690);x.fillStyle='#4B5465';x.font='800 78px '+FF;x.fillText('회 / 1분',W/2,868);tx.needsUpdate=true}}}
  const stand=(p,x,z,w)=>{const g=G();g.position.set(x,0,z);p.add(g);const m=phy('#5A6675',{roughness:.45,clearcoat:.3});M(g,rbox(w,.1,1.2,.1),m,0,0,-.15);M(g,rbox(w,.2,.16,.05),m,0,0,.22);const b=M(g,box(w*.5,1.1,.08),m,0,.55,-.5);b.rotation.x=-.3;contact(g,.05,0,w*1.4,1.9,.55);return g};
  MK.meas=()=>{const g=G(),A=thermoD(g),B=phoneD(g);stand(g,-1.75,0,2.6);stand(g,2.55,0,1.6);A.g.position.set(-1.6,1.32,.02);A.g.rotation.x=-.22;B.g.position.set(2.55,1.72,-.2);B.g.rotation.x=-.22;
   M(g,box(.12,.62,.12),phy('#5A6675',{roughness:.45}),-2.45,.4,-.12);M(g,box(.12,.62,.12),phy('#5A6675',{roughness:.45}),-.95,.4,-.12);
   tag(g,'체온계',-1.75,1.05,1.1,-.42);tag(g,'맥박 수 측정 앱',2.55,1.05,1.75,-.42);
   return{g,items:[{x:-1.9,y:1.3,z:0,w:1.9,h:.85,pit:.14,n:'체온계',bx:[4.6,1.7,1,1.3]},{x:2.55,y:1.65,z:0,w:1.4,h:1.75,pit:.14,n:'맥박 수 측정 앱',bx:[2.2,3.4,1,1.7]}],fit:()=>({x:-.45,y:1.62,z:0,w:4.6,h:1.95,pit:.14}),
    pose(s,p){A.set(s.T||'',s.bz==='T'&&s.fx?p:null,s.hl&&s.T?1:0);B.set(s.P||'',s.bz==='P'&&s.fx?p:null,s.hl&&s.P?1:0)}}};
  /* 쉬는 의자와 시계: 긴바늘이 5분(한 칸)만큼 */
  function chair(p){const g=G();p.add(g);const w=wood('#C99A5E'),st=phy('#4F6D8C',{roughness:.5,clearcoat:.2});M(g,rbox(1.7,.12,1.5,.12),w,0,1.45,0);[[-.7,.6],[.7,.6],[-.7,-.6],[.7,-.6]].forEach(a=>cane(g,[a[0]*1.08,0,a[1]*1.1],[a[0],1.46,a[1]],.055,st));[-.7,.7].forEach(x=>cane(g,[x,1.5,-.62],[x*.98,3.1,-.86],.055,st));const b=M(g,rbox(1.62,.1,.72,.12),w,0,2.72,-.86);b.rotation.x=HP-.14;[-.62,.62].forEach(z=>cane(g,[-.72,.7,z],[.72,.7,z],.035,st));contact(g,0,0,2.7,2.5,.6);return g}
  function clockD(p){const g=G();p.add(g);const c=M(g,cyl(1.3,1.3,.24,72),phy('#3B4A5C',{roughness:.35,clearcoat:.6}),0,0,0);c.rotation.x=HP;const f=decal(g,2.36,2.36,(x,W)=>{x.translate(W/2,W/2);x.fillStyle='#FFFFFF';x.beginPath();x.arc(0,0,W*.5,0,7);x.fill();for(let i=0;i<60;i++){x.save();x.rotate(i*6*DEG);x.fillStyle='#4B5465';const b=i%5===0;x.fillRect(b?-4:-1.5,-W*.485,b?8:3,b?W*.05:W*.025);x.restore()}x.fillStyle='#141A26';x.font='800 '+W*.105+'px '+FF;x.textAlign='center';x.textBaseline='middle';for(let i=1;i<=12;i++)x.fillText(i,Math.sin(i*30*DEG)*W*.375,-Math.cos(i*30*DEG)*W*.375+3)},0,0,.13);
   const sec=M(g,new T.CircleGeometry(.98,24,HP-30*DEG,30*DEG),new T.MeshBasicMaterial({color:'#F0A030',transparent:true,opacity:.4,depthWrite:false}),0,0,.14,1),hd=(l,w,co,z)=>{const q=G();g.add(q);M(q,box(w,l,.03),std(co,{roughness:.5}),0,l/2-.12,z,1);return q},a=hd(.72,.09,'#141A26',.16),b=hd(1.02,.06,'#141A26',.19),s=hd(1.1,.025,'#D9443A',.22);M(g,cyl(.07,.07,.06,24),phy('#D9443A'),0,0,.23).rotation.x=HP;
   return{g,set(u){b.rotation.z=-30*u*DEG;a.rotation.z=-(300+2.5*u)*DEG;s.rotation.z=-u*5*Math.PI*2;sec.visible=u>.02;sec.geometry.dispose();sec.geometry=new T.CircleGeometry(.98,24,HP-30*DEG*u,30*DEG*u)}}}
  MK.rest=()=>{const g=G(),c=chair(g),k=clockD(g);c.position.set(-1.7,0,0);c.rotation.y=.42;k.g.position.set(1.95,1.85,-.1);const f=stand(g,1.95,0,1.5);cane(g,[1.95,.1,-.35],[1.95,1.2,-.25],.08,steel);const t=ftag(g,'5분이 지났어요',1.95,.42,.75,1.9);let pv=-1;
   return{g,items:[],fit:()=>({x:.15,y:1.62,z:0,w:3.6,h:1.95,pit:.15}),pose(s,p){const u=s.on?(s.fx?p:1):0;if(u!==pv){pv=u;k.set(u)}t.visible=!!s.on&&!s.fx}}};
  /* 결론: 내가 적은 숫자로 그린 그래프(원래 그래프 그림 그대로 종이에) */
  MK.graph=()=>{const g=G(),W=4.6,H=W*520/800,b=G();b.position.set(0,1.75,0);b.rotation.x=-.1;g.add(b);M(b,box(W+.24,H+.24,.08),wood('#C99A5E'),0,0,-.05);const d=decal(b,W,H,()=>{},0,0,.012,{solid:1,mat:{emissive:'#FFFFFF',emissiveIntensity:.12}}),c=canvas(1200,780,()=>{}),t=tex(c);d.material.map=t;stand(g,0,-.1,3);let v='';
   return{g,items:[],fit:()=>({x:0,y:1.7,z:0,w:2.8,h:1.9,pit:.1}),pose(s){const k=JSON.stringify([s.P,s.T]);if(k===v)return;v=k;const x=c.getContext('2d');x.setTransform(1.5,0,0,1.5,0,0);svgOn(x,graphArt(s.P,s.T));x.setTransform(1,0,0,1,0,0);t.needsUpdate=true}}};

  /* ── 준비물 ── */
  const flat3=(o,f)=>{const q=G();f(q);q.rotation.x=.0;o.add(q);return q};
  const ITEM={
   bones(o){const a=G(),b=G();o.add(a,b);upBone(a);loBone(b);at(a,-.42,.02,-.8,.72);at(b,.35,.02,-.72,.72);a.rotation.y=.12;b.rotation.y=-.1;contact(o,0,0,2,2.2,.45)},
   muscles(o){['in','out'].forEach((k,i)=>{const m=muscle(o,k);at(m,i?.4:-.42,.03,0);m.scale.set(1.35,1.3,.95);m.rotation.y=HP+(i?-.1:.1)});contact(o,0,0,2,2.2,.45)},
   handle(o){const q=G();o.add(q);handG(q);at(q,.75,.03,0,1.35);contact(o,0,0,2.4,.9,.45)},
   snaps(o){for(let i=0;i<6;i++){const m=snap(o);at(m,(i%3-1)*.62,.01,(i<3?-.3:.36),1.75)}contact(o,0,0,2.3,1.6,.35)},
   doan(o){const m=G();o.add(m);doanC(m,.0042,0);m.position.y=.02;contact(o,0,0,1.6,2.4,.45)},
   stick(o){const q=G();o.add(q);stickC(q,.0040);at(q,0,.02,.16);contact(o,0,0,.8,2.6,.4)},
   tank(o){const q=trough();o.add(q.g);q.red(0);at(q.g,0,0,0,.42)},
   dye(o){at(dyeB(o),0,0,0,1.35);contact(o,0,0,1.2,1.1,.55)},
   pump(o){at(coilP(),0,0,-.25,.62);const c=coilP();o.add(c);at(c,0,0,-.2,.6);contact(o,0,.1,2.4,1.8,.45)},
   coat(o){const c=K.foldCoat();o.add(c);at(c,0,0,0,.92)},
   gog(o){const c=K.goggles();o.add(c);at(c,0,.32,.4,1.02);contact(o,0,.1,2.2,1.1,.45)},
   glove(o){[1,-1].forEach(s=>{const c=K.glove(s);o.add(c);at(c,s*.5,.1,.45,1.05);c.rotation.x=-HP});contact(o,0,.1,2.1,1.8,.4)},
   bags(o){[-1,1].forEach(s=>{const b=bagM();b.set(0);b.g.children[2].visible=false;o.add(b.g);at(b.g,s*.52,0,-.85,.7);b.g.scale.set(.66,1,.9);b.g.rotation.y=s*.06});contact(o,0,.05,2.5,2.3,.45)},
   straws(o){[-1,1].forEach(s=>{const q=straw(o,s);q.scale.setScalar(.56);q.position.set(s*.32,0,.45)});contact(o,0,0,2,2.4,.3)},
   tape(o){const r=roll();o.add(r);at(r,0,0,0,1.35);r.rotation.y=.4},
   stick4(o){M(o,rbox(2.6,.03,1.9,.08),std('#FFFFFF',{roughness:.8}));SK.forEach((_,i)=>{const m=stk(o,i);m.position.set((i%2?.62:-.62),.03,(Math.floor(i/2)-1)*.58)});contact(o,0,0,3.2,2.5,.4);o.scale.setScalar(.84)},
   thermo(o){const t=thermoD(o);t.set('',null,0);t.g.rotation.x=-1.05;at(t.g,.25,.42,0,.42);const s=M(o,box(1.2,.24,.3),phy('#5A6675'),.2,.12,-.1);contact(o,0,.05,2.5,1.1,.5)},
   phone(o){const t=phoneD(o);t.set('',null,0);t.g.rotation.x=-1.05;at(t.g,0,.52,0,.62);M(o,box(.8,.44,.3),phy('#5A6675'),0,.22,-.35);contact(o,0,.1,1.8,2,.5)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]?INTRO[no+k]():null,sheet,make}})();
