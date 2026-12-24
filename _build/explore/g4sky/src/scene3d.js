/* ───────── 입체 실험대: 밤하늘 관찰 ─────────
   달은 직접 만든 무늬(캔버스: 밝기 하나, 높낮이 하나)를 입힌 공. 값(SEAS·PITS·RINGS·HOLES·phaseOf·starAt·PL)은 data.js 그대로.
   스마트 기기 화면·투영판·보고서는 draw.js의 그림을 그대로 옮겨 그린 판. 밤하늘 장면은 책상보다 훨씬 위(y=50)에 따로 둠.
   사람·손은 그리지 않음. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md) */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'',YB=50;
 /* 결론: 장면은 왼쪽 44%에, 오른쪽은 '내 기록' */
 const conc=(s,f)=>{if(!s.cc||narrow())return f;const a=S3.w?S3.w.test.cam.aspect:3.4,W=Math.max(f.w/.41,f.h*a);return Object.assign({},f,{x:f.x+W*.58,w:W})};
 function live(){const r=R(),s=curStep(),id=s.id,no=V().no,f=fxi(),st=r.st||{},q=st['q_'+id]||0,nr=narrow()?1:0,tap=tapOn(s)?1:0,ring=UI.ring||'';
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='spot')return{k:no===2?'spot2':'spot3',on:r.done.spot||f?1:0,nr,fx:f};
  if(no===1){
   if(s.k==='concl')return{k:'moon',big:1,cc:1};
   if(id==='pred'||id==='shape'&&!q&&!f)return{k:'night',d:15,sz:.32,nr};
   if(id==='shape')return{k:'moon',big:1,fx:f};
   if(id==='tone')return{k:'moon',big:1,rings:q||f?1:0,on:tapL('tone').slice(),ring,tap,fx:f};
   return{k:'moon',big:1,patch:q||f?1:0,on:tapL('hole').slice(),ring,tap,nr,fx:f}}
  if(no===2){
   if(s.k==='concl')return{k:'paper2',list:dayDone(),names:1,cc:1};
   if(id==='rule')return{k:nr?'paper2':'paper1',list:dayDone(),names:q||f?1:0,on:q||f?1:0,fx:f};
   if(id==='pred')return{k:'night',d:4,sg:[dayT(4),WHEN[4]],nr};
   if(id==='mon')return{k:'night',d:f||q?34:4,mon:f?1:0,sg:f||q?[dayT(34),'']:[dayT(4),''],nr,fx:f};
   const A=s.acts.map(a=>+a[0].slice(1)),i=f?A.indexOf(+f.slice(1)):q-1,d=i<0?null:A[i];
   return{k:'night',d,late:id==='late'?1:0,sg:d?[dayT(d),WHEN[d]]:null,nr,fx:f}}
  if(no===3){const o={k:'sky',nr,a:skyA(s),txt:skyTxt(s),dip:linkN('dip'),cas:linkN('cas'),ring:tapRing(s),tap,fx:f};
   if(id==='north')return{k:'north',on:r.done.north||f?1:0,fx:f};
   if(id==='stick')return{k:'plate',stick:1,on:r.done.stick||f?1:0,dl:1,cl:1,mk:1,fx:f};
   if(s.k==='concl')return Object.assign(o,{umi:1,tags:1,found:'np',cc:1});
   if(id==='dip')Object.assign(o,ZD);if(id==='cas')Object.assign(o,ZC,{dip:0});
   if(id==='turn')o.go=f||(q===1?'t1':q===2?'t2':'');
   if(id==='pole'){const ok=tapOk('pole');o.go=f||(q?'tr':'');Object.assign(o,{found:ok?'np':'',umi:ok?1:0,tags:ok?1:0})}
   return o}
  const i=idxOf(id),after=k=>r.step>idxOf(k),qq=k=>st['q_'+k]||0,on=(k,a,n)=>after(k)||id===k&&(qq(k)>=n||f===a),d=after('draw')||id==='draw'&&(r.done.draw||f);
  const o={k:'plate',on:1,dl:d?1:0,cl:d?1:0,bd:on('bd','b2',2)?6:on('bd','b1',1)?1:0,x2:on('cd','g1',1)?1:0,cd:on('cd','g3',3)?6:on('cd','g2',2)?1:0,mk:tapOk('mark')?1:0,tags:d&&!f?1:0,ring:id==='mark'?ring:'',tap:id==='mark'?tap:0,fx:f};
  if(s.k==='concl')o.cc=1;return o}
 const home=no=>[null,{k:'night',d:15,sz:.42,ar:2.03,f:{x:0,y:YB+.32,z:0,w:2.1,h:1.03,pit:.02}},{k:'paper1',list:[],ar:2.03,f:{x:0,y:0,z:0,w:4.9,h:2.3,pit:1.15}},{k:'sky',a:0,ar:2.03,f:{x:0,y:2.05,z:0,w:3.3,h:1.75,pit:.05}},{k:'plate',on:1,ar:2.03,f:{x:0,y:0,z:0,w:3.1,h:1.6,pit:1.1}}][no];
 const I=o=>Object.assign({ar:1.25},o),PF={x:0,y:0,z:0,w:2.65,h:1.7,pit:1.15},NF={x:0,y:YB+.05,z:0,w:1.45,h:1.1,pit:.02},SF={x:0,y:2.05,z:0,w:3.0,h:1.9,pit:.05};
 const INTRO={'1far':()=>I({k:'one',it:'pad'}),'1ring':()=>I({k:'moon',big:1,plain:1,rings:1,q:1,on:[]}),'1hole':()=>I({k:'moon',big:1,plain:1,mag:1}),'1draw':()=>I({k:'one',it:'art'}),
  '2spot':()=>I({k:'spot2',on:0,f:{x:0,y:.2,z:0,w:3.6,h:2.4,pit:.7}}),'2first':()=>I({k:'night',d:null,sg:['음력 4일','저녁 7시'],mid:1,nr:1,f:NF}),'2days':()=>I({k:'one',it:'report'}),'2paper':()=>I({k:'paper2',list:[],f:PF}),
  '3spot':()=>I({k:'spot3',on:0,f:{x:0,y:.2,z:0,w:3.6,h:2.4,pit:.7}}),'3link':()=>I({k:'sky',a:0,z:1.9,c:[-30,-12.5],f:SF}),'3turn':()=>I({k:'sky',a:0,txt:'시각 바꾸기',f:SF}),'3find':()=>I({k:'sky',a:0,f:SF}),
  '4draw':()=>I({k:'plate',on:1,f:PF}),'4two':()=>I({k:'plate',on:1,dl:1,cl:1,bd:1,f:PF}),'4mid':()=>I({k:'plate',on:1,dl:1,cl:1,x2:1,f:PF}),'4mark':()=>I({k:'plate',on:1,dl:1,cl:1,f:PF})};
 function sheet(no,cap){
  if(no===1)return/그린/.test(cap)?null:/표면/.test(cap)?{k:'moon',big:1,patch:1,ar:1.7,f:{x:0,y:YB,z:0,w:1.8,h:1.06,pit:.02}}:{k:'moon',big:1,ar:1.7,f:{x:0,y:YB,z:0,w:1.9,h:1.1,pit:.02}};
  if(no===3)return{k:'sky',a:/뒤/.test(cap)?45:0,go:/뒤/.test(cap)?'t1':'',dip:7,cas:5,tags:/뒤/.test(cap)?0:1,umi:/뒤/.test(cap)?0:1,found:/뒤/.test(cap)?'':'np',ar:1.8,f:{x:0,y:2.05,z:0,w:3.05,h:1.68,pit:.03}};
  if(no===4)return{k:'plate',on:1,dl:1,cl:1,bd:6,x2:1,cd:6,mk:1,tags:1,ar:1.8,f:{x:0,y:0,z:0,w:2.75,h:1.52,pit:1.2}};
  return null}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,canvas,tex,arrow,wood,at,cl,ease,sm,rnd,steel,dark,FF,mixc}=K;
  const MK={},ITEM={},HP=Math.PI/2,RD=Math.PI/180,raw=(c,o)=>{const t=new T.CanvasTexture(c);t.anisotropy=8;return Object.assign(t,o||{})};
  const tag=(p,t,x,z,w,rx)=>{const h=G();h.position.set(x,0,z);p.add(h);K.tag(h,t,0,0,w,rx);return h};
  /* ── draw.js의 그림 글을 캔버스에 그대로 ── */
  const VR={'--w-label':'#FFFFFF','--w-felt-s':'#9AA6B2','--w-labeltx':'#1F2836'},col=c=>c&&c.indexOf('var(')===0?VR[c.slice(4,-1)]||'#888888':c;
  function svgDraw(x,str){const root=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+str+'</svg>','image/svg+xml').documentElement,KS=['fill','stroke','stroke-width','stroke-linecap','stroke-dasharray','font-size','text-anchor'],nn=(e,k)=>+(e.getAttribute(k)||0),cp={};
   const shape=c=>{const t=c.tagName,p=t==='path'?new Path2D(c.getAttribute('d')):new Path2D();if(t==='rect'){const r=nn(c,'rx');p.roundRect?p.roundRect(nn(c,'x'),nn(c,'y'),nn(c,'width'),nn(c,'height'),r):p.rect(nn(c,'x'),nn(c,'y'),nn(c,'width'),nn(c,'height'))}else if(t!=='path'){const a=t==='circle';p.ellipse(nn(c,'cx'),nn(c,'cy'),nn(c,a?'r':'rx'),nn(c,a?'r':'ry'),0,0,7)}return p};
   root.querySelectorAll('clipPath').forEach(c=>cp[c.id]=shape(c.firstElementChild));
   (function go(el,st){for(const c of el.children){if(c.tagName==='clipPath'||c.tagName==='defs')continue;const s=Object.assign({},st);KS.forEach(k=>{const v=c.getAttribute(k);if(v!=null)s[k]=v});x.save();const op=c.getAttribute('opacity'),tf=c.getAttribute('transform'),cu=c.getAttribute('clip-path');if(op)x.globalAlpha*=+op;
     if(tf)tf.replace(/(\w+)\(([^)]*)\)/g,(_,n,a)=>{a=a.split(/[ ,]+/).map(Number);if(n==='translate')x.translate(a[0],a[1]||0);if(n==='scale')x.scale(a[0],a[1]||a[0]);if(n==='rotate')x.rotate(a[0]*RD)});if(cu)x.clip(cp[cu.slice(5,-1)]);
     if(c.tagName==='g')go(c,s);else if(c.tagName==='text'){x.font='800 '+(s['font-size']||20)+'px '+FF;x.textAlign=s['text-anchor']==='middle'?'center':'left';x.fillStyle=col(s.fill)||'#000';x.fillText(c.textContent,nn(c,'x'),nn(c,'y'))}
     else{const p=shape(c);if(s.fill!=='none'&&s.fill!=='transparent'&&!(c.tagName==='path'&&!s.fill)){x.fillStyle=col(s.fill)||'#000000';x.fill(p)}if(s.stroke&&s.stroke!=='none'){x.lineCap=s['stroke-linecap']||'butt';x.lineJoin='round';x.lineWidth=+(s['stroke-width']||1);if(s['stroke-dasharray'])x.setLineDash(s['stroke-dasharray'].split(' ').map(Number));x.strokeStyle=col(s.stroke);x.stroke(p)}}
     x.restore()}})(root,{})}
  /* 그림 글을 그리는 판: vb [x,y,w,h], 화소 배율 k. set(글)은 바뀔 때만 그림 */
  function screen(vb,k,lit){const c=canvas(Math.round(vb[2]*k),Math.round(vb[3]*k),()=>{}),t=tex(c),m=new T.MeshBasicMaterial({map:t,color:lit?'#F3F1EB':'#FFFFFF',toneMapped:false});let last=null;
   return{m,set(str){if(str===last)return;last=str;const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle=lit?'#FFFDF8':'#0C1530';x.fillRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,-vb[0]*k,-vb[1]*k);svgDraw(x,str.replace(/lb(Sk|Mn)\d+/g,q=>q));t.needsUpdate=true}}}

  /* 종이 위에 지는 그림자만 받는 판 */
  const shade=(p,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShadowMaterial({opacity:.26}));m.rotation.x=-HP;m.position.y=.06;m.receiveShadow=true;p.add(m)};

  /* ── 달 무늬: 밝기(al)와 높낮이(ht) ── */
  const MW=2048,MH=1024,PX=l=>(((l+180)%360+360)%360)/360*MW,PY=b=>(90-b)/180*MH;
  function blob(x,l,b,rx,ry,stops,seed){const X=PX(l),Y=PY(b),q=1/Math.max(.25,Math.cos(b*RD)),W=rx/360*MW*q,H=ry/180*MH;for(const dx of [-MW,0,MW]){if(X+dx+W<0||X+dx-W>MW)continue;x.save();x.translate(X+dx,Y);x.scale(W,H);const g=x.createRadialGradient(0,0,0,0,0,1);stops.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.beginPath();if(seed==null)x.arc(0,0,1,0,7);else for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=1-.12*(1+Math.sin(a*3+seed)*Math.sin(a*2+seed*2.3)+.5*Math.sin(a*7+seed*4))/2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.restore()}}
  const wave=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),h=(i,j)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)},u=x-a,v=y-b,U=u*u*(3-2*u),V=v*v*(3-2*v);return (h(a,b)*(1-U)+h(a+1,b)*U)*(1-V)+(h(a,b+1)*(1-U)+h(a+1,b+1)*U)*V};
  let MT=null;function moonTex(){if(MT)return MT;
   const small=[];for(let i=0;i<1500;i++){const l=rnd(i,1)*360-180,b=Math.asin(rnd(i,2)*1.96-.98)/RD,far=Math.abs(l)>88,r=.35+Math.pow(rnd(i,3),5)*(far?6.5:2.6);let sea=0;SEAS.forEach(s=>{const u=(l-s[0])/s[2],v=(b-s[1])/s[3];if(u*u+v*v<1.05)sea=1});if(sea&&rnd(i,4)>.12)continue;let nearR=0;if(r>1.4&&!far)RINGS.forEach(q=>{if(Math.hypot((l-q[0])*Math.cos(b*RD),b-q[1])<11)nearR=1});if(nearR)continue;small.push([l,b,r])}
   const all=PITS.concat(small);
   const al=canvas(MW,MH,x=>{x.fillStyle='#BDBCB7';x.fillRect(0,0,MW,MH);for(let i=0;i<500;i++)blob(x,rnd(i,21)*360-180,rnd(i,22)*170-85,3+rnd(i,23)*9,3+rnd(i,24)*7,[[0,rnd(i,25)>.5?'rgba(222,221,214,.28)':'rgba(150,149,146,.2)'],[1,'rgba(180,180,176,0)']]);
    /* 어두운 곳: 타원들을 하나로 잇고 가장자리를 잔물결로 들쭉날쭉하게 */
    const W=1024,H=512,cs=canvas(W,H,q=>{const I=q.createImageData(W,H),d=I.data;for(let py=0;py<H;py++){const b=90-(py+.5)/H*180;if(Math.abs(b)>66)continue;const cb=Math.cos(b*RD);for(let px=W*.24|0;px<W*.76;px++){const l=(px+.5)/W*360-180,X=l*cb;let f=-9;const n1=wave(X*.16,b*.16),n2=wave(X*.45+30,b*.45),n3=wave(X*1.3,b*1.3+70);for(const s of SEAS){const u=(l-s[0])*cb/(s[2]*Math.cos(s[1]*RD)),v=(b-s[1])/s[3],g=(1-Math.sqrt(u*u+v*v))*Math.min(1.4,s[3]/9);if(g>f)f=g}
      f+=(n1-.5)*.34+(n2-.5)*.24+(n3-.5)*.1;const t=sm(f,-.06,.16);if(t<=0)continue;const k=(py*W+px)*4,c=86+n1*26+n2*16+(n3-.5)*10;d[k]=c;d[k+1]=c+1;d[k+2]=c+5;d[k+3]=t*(205+n2*40)}}q.putImageData(I,0,0)});
    x.drawImage(cs,0,0,MW,MH);
    PITS.forEach((p,j)=>{if(!p[3])return;for(let i=0;i<26;i++){const a=rnd(i,41+j)*Math.PI*2,L=p[2]*(4+rnd(i,42+j)*(p[3]>.9?16:5));x.save();const X=PX(p[0]),Y=PY(p[1]),q=1/Math.cos(p[1]*RD);x.translate(X,Y);x.scale(q,1);x.rotate(a);const n=L/360*MW,g=x.createLinearGradient(0,0,n,0);g.addColorStop(0,'rgba(236,235,228,'+.5*p[3]+')');g.addColorStop(1,'rgba(236,235,228,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,-3);x.lineTo(n,-1);x.lineTo(n,1);x.lineTo(0,3);x.fill();x.restore()}blob(x,p[0],p[1],p[2]*2.6,p[2]*2.6,[[0,'rgba(240,239,232,'+.75*p[3]+')'],[1,'rgba(236,235,228,0)']])});
    small.forEach((p,i)=>{if(rnd(i,51)>.86)blob(x,p[0],p[1],p[2]*2,p[2]*2,[[0,'rgba(238,237,230,.55)'],[1,'rgba(238,237,230,0)']])})});
   const ht=canvas(MW,MH,x=>{x.fillStyle='#808080';x.fillRect(0,0,MW,MH);for(let i=0;i<900;i++)blob(x,rnd(i,61)*360-180,rnd(i,62)*160-80,1.5+rnd(i,63)*5,1.5+rnd(i,64)*4,[[0,rnd(i,65)>.5?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)'],[1,'rgba(128,128,128,0)']]);SEAS.forEach((s,i)=>blob(x,s[0],s[1],s[2]*1.05,s[3]*1.05,[[0,'rgba(112,112,112,1)'],[.85,'rgba(112,112,112,.9)'],[1,'rgba(118,118,118,0)']],i*1.7));
    all.slice().sort((a,b)=>b[2]-a[2]).forEach(p=>{const k=Math.min(1,.45+p[2]*.2);blob(x,p[0],p[1],p[2]*1.45,p[2]*1.45,[[0,'rgba(62,62,62,'+k+')'],[.45,'rgba(70,70,70,'+k+')'],[.62,'rgba(140,140,140,'+k+')'],[.7,'rgba(178,178,178,'+k+')'],[1,'rgba(150,150,150,0)']])})});
   return MT={al:raw(al,{wrapS:T.RepeatWrapping}),ht:raw(ht,{wrapS:T.RepeatWrapping})}}
  const MVS='varying vec3 n;varying vec2 u;void main(){n=normalize(mat3(modelMatrix)*normal);u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const MFS='uniform sampler2D a;uniform sampler2D h;uniform vec3 L;uniform float bk,pl,rot,am,am0;uniform vec3 nc;varying vec3 n;varying vec2 u;'+
   'void main(){vec3 N=normalize(n);vec3 o=vec3(sin(rot),0.,cos(rot));vec3 E=normalize(cross(vec3(0.,1.,0.),N)+vec3(1e-5,0.,0.));vec3 P=cross(N,E);float du=1./2048.,dv=1./1024.;float hx=(texture2D(h,u+vec2(du,0.)).r-texture2D(h,u-vec2(du,0.)).r)*max(.3,length(vec2(N.x,N.z)));hx=hx/max(.09,N.x*N.x+N.z*N.z);float hy=texture2D(h,u+vec2(0.,dv)).r-texture2D(h,u-vec2(0.,dv)).r;'+
   'vec3 Q=normalize(N-(E*hx+P*hy)*bk*(1.-pl));vec3 c=mix(texture2D(a,u).rgb,vec3(.62),pl);float g=dot(N,L),d=dot(Q,L);float t=smoothstep(-.015,.075,g);float v=t*clamp(am0+.86*d,0.,1.02);gl_FragColor=vec4(mix(nc,c*v*1.12,clamp(t+am,0.,1.)),1.);}';
  function globe(o){const X=moonTex(),m=new T.ShaderMaterial({uniforms:{a:{value:X.al},h:{value:X.ht},L:{value:new T.Vector3(-.42,.3,.86).normalize()},bk:{value:o&&o.bk||1.9},pl:{value:0},rot:{value:0},am:{value:0},am0:{value:o&&o.am0||.3},nc:{value:new T.Color(.055,.075,.13)}},vertexShader:MVS,fragmentShader:MFS}),g=new T.Mesh(new T.SphereGeometry(1,96,64),m);return{g,m,turn(a){g.rotation.y=-HP+a},phase(e){m.uniforms.L.value.set(Math.sin(e*RD),0,-Math.cos(e*RD))}}}
  /* 공의 무늬 가운데(경도 0)가 앞(+z)을 보게: three의 공은 u=.5가 +x 쪽 */
  /* ── 밤하늘 둥근 천장 ── */
  const domeT={};function domeTex(k){if(domeT[k])return domeT[k];const C={deep:['#03050B','#070C18','#0C1424'],dusk:['#0A1330','#22315C','#5C6796'],late:['#040711','#0B1328','#1B2747']}[k];return domeT[k]=tex(canvas(2048,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,C[0]);g.addColorStop(.42,C[1]);g.addColorStop(.54,C[2]);g.addColorStop(1,C[2]);x.fillStyle=g;x.fillRect(0,0,w,h);}))}
  let DT=null;const dotT=()=>DT||(DT=tex(canvas(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,31);g.addColorStop(0,'#FFFFFF');g.addColorStop(.45,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})));
  const domeG=new T.SphereGeometry(30,48,32);
  function dome(p,k){const m=new T.Mesh(domeG,new T.MeshBasicMaterial({map:domeTex(k),side:T.BackSide,toneMapped:false,depthWrite:false}));m.position.set(0,YB,0);m.renderOrder=-10;p.add(m);
   /* 별: 어느 크기에서도 또렷한 둥근 점 */[[k==='dusk'?620:1500,.2,.8],[k==='dusk'?70:240,.34,1]].forEach((q,j)=>{const P=[],C=[];for(let i=0;i<q[0];i++){const v=1-2*rnd(i,91+j)*(k==='deep'?1:.56),a=rnd(i,93+j)*Math.PI*2,c=Math.sqrt(1-v*v),o=.35+rnd(i,95+j)*.65;P.push(29*c*Math.cos(a),29*v,29*c*Math.sin(a));C.push(o,o,o*1.02)}const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(P,3));gg.setAttribute('color',new T.Float32BufferAttribute(C,3));m.add(new T.Points(gg,new T.PointsMaterial({size:q[1],map:dotT(),vertexColors:true,transparent:true,opacity:q[2],blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})))});return m}

  /* ── 크게 본 달 · 동그라미 · 더 크게 본 땅 ── */
  const flatM=c=>new T.MeshBasicMaterial({color:c,toneMapped:false}),upM=(c,o)=>new T.MeshBasicMaterial({color:c,toneMapped:false,depthTest:false,transparent:true,opacity:o||1}),wM=upM('#FFFFFF'),yM=upM('#FFC93C'),gM=upM('#22D39A'),bM=upM('#0B1120',.45);
  function dashRing(r,t,n){const g=G();const q=new T.TorusGeometry(r,t,8,8,Math.PI*2/n*.6);for(let i=0;i<n;i++){const m=new T.Mesh(q,wM);m.rotation.z=i*Math.PI*2/n;g.add(m)}return g}
  MK.moon=()=>{const g=G();dome(g,'deep');const B=globe();B.g.position.y=YB;const bw=G();bw.add(B.g);g.add(bw);
   const RG=RINGS.map((q,i)=>{const o=G(),x=Math.cos(q[1]*RD)*Math.sin(q[0]*RD),y=Math.sin(q[1]*RD),z=Math.cos(q[1]*RD)*Math.cos(q[0]*RD);o.position.set(x*1.01,YB+y*1.01,z*1.01);const a=dashRing(.108,.0085,10),sh=M(o,tor(.108,.017),bM,0,0,-.01,1),b=M(o,tor(.112,.02),yM,0,0,0,1),c=M(o,tor(.155,.015),gM,0,0,0,1);o.add(a);o.traverse(q=>{if(q.isMesh){q.renderOrder=30}});g.add(o);return{o,a,b,c,x,y,z,sh}});
   /* 확대한 땅: 앞을 보는 판을 높낮이대로 */
   const SC=.42,U=1.72,pg=G();pg.position.y=YB;g.add(pg);let pm=null,PW=0;
   function patch(nr){const xs=nr?1:U;if(pm&&PW===xs)return;if(pm){pg.clear();pm.geometry.dispose()}PW=xs;const W=nr?9:24,H=13.5,nx=nr?210:460,ny=nr?300:270,gg=new T.PlaneGeometry(W,H,nx,ny),p=gg.attributes.position,C=[],LS=HOLES.map(h=>[h[0]*xs,h[1],h[2]]);for(let i=0;i<460;i++){const x=(rnd(i,71)-.5)*W,y=(rnd(i,72)-.5)*H,r=.05+Math.pow(rnd(i,73),3)*.17;if(LS.slice(0,10).some(h=>Math.hypot(x-h[0],y-h[1])<h[2]*1.12+r))continue;LS.push([x,y,r])}
    const cell={};LS.forEach(h=>{const R0=h[2]*1.7;for(let a=Math.floor(h[0]-R0);a<=h[0]+R0;a++)for(let b=Math.floor(h[1]-R0);b<=h[1]+R0;b++)(cell[a+','+b]=cell[a+','+b]||[]).push(h)});
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);let z=.05*Math.sin(x*.9+1)*Math.sin(y*1.1)+.03*Math.sin(x*2.3+y*1.7)+.01*Math.sin(x*3.7+Math.sin(y*2.9)*2)*Math.sin(y*4.3+Math.sin(x*3.1)*2);(cell[Math.floor(x)+','+Math.floor(y)]||[]).forEach(h=>{const q=Math.hypot(x-h[0],y-h[1])/h[2];if(q>1.65)return;const dp=h[2]*.42;z+=q<1?dp*(Math.max(-1,-1.02+Math.pow(q,3.2)*1.36)):dp*.34*Math.pow(1-(q-1)/.65,2)});p.setZ(i,z);const n=rnd(i,75)*.06;C.push(.70+n,.695+n,.675+n)}
    gg.setAttribute('color',new T.Float32BufferAttribute(C,3));gg.computeVertexNormals();
    pm=new T.Mesh(gg,new T.ShaderMaterial({uniforms:{L:{value:new T.Vector3(-.74,.42,.53).normalize()}},vertexShader:'attribute vec3 color;varying vec3 n;varying vec3 c;void main(){n=normalize(mat3(modelMatrix)*normal);c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 L;varying vec3 n;varying vec3 c;void main(){float d=max(0.,dot(normalize(n),L));gl_FragColor=vec4(c*(.10+1.42*d*d+.28*d),1.);}'}));pm.scale.setScalar(SC);pg.add(pm)}
   const HR=HOLES.map(h=>{const o=G(),a=M(o,tor(h[2]*SC*1.16,.02),yM,0,0,0,1),b=M(o,tor(h[2]*SC*1.16+.045,.016),gM,0,0,0,1);o.position.z=.2;pg.add(o);return{o,a,b,h}});
   const mg=K.magnifier();g.add(mg);
   const items=RINGS.map((q,i)=>({x:RG[i].x*1.02,y:YB+RG[i].y,z:RG[i].z,w:1,h:1,n:'동그라미 '+(i+1),bx:[.29,.29,.05,YB+RG[i].y*1.01],sel:'[data-tap="r'+i+'"]'})).concat(HOLES.map((h,i)=>({x:0,y:YB,z:.25,w:1,h:1,n:'움푹 파인 곳',bx:[1,1,.1,YB],sel:'[data-tap="h'+i+'"]'})));
   return{g,items,noItems:s=>!s.tap,fit:s=>conc(s,{x:0,y:YB,z:0,w:s.patch?3.65*(s.nr?1:U)*SC+.2:1.2,h:1.08,pit:.02}),pose(s,p){const e=s.fx?p:1,big=s.fx==='s1'?.3+.7*ease(e):1,pt=!!s.patch,z=s.fx==='w1'?sm(e,0,.55):1,sw=pt&&(s.fx!=='w1'||e>.5);
    B.g.visible=!sw;B.m.uniforms.pl.value=s.plain?1:0;B.m.uniforms.L.value.set(-.42,.3,.86).normalize();B.turn(s.fx==='s2'?sm(e,.03,.97)*Math.PI*2:0);const sc=pt&&!sw?big*(1+z*2.6):big;B.g.scale.setScalar(sc);/* 결론에서는 화면 왼쪽 끝에 놓이므로, 기울어 길쭉해 보이는 만큼 되돌림 */const th=s.cc&&!narrow()?Math.atan(.58*.2309*(S3.w?S3.w.test.cam.aspect:3.4)):0;bw.rotation.y=th;bw.scale.set(Math.cos(th),1,1);if(th)B.m.uniforms.L.value.set(-.3,.22,.93).normalize().applyAxisAngle(new T.Vector3(0,1,0),th);B.g.position.set(0,YB+(pt&&!sw?z*1.9:0),pt&&!sw?-z*2.6:0);
    RG.forEach((r,i)=>{const on=(s.on||[]).indexOf('r'+i)>=0;r.o.visible=!!s.rings&&!pt&&(!s.q||i<8)&&(s.fx!=='z1'||e>i/9);r.a.visible=!on;r.sh.visible=!on;r.b.visible=on;r.c.visible=s.ring==='r'+i});
    pg.visible=sw;if(sw){patch(s.nr);pm.scale.setScalar(SC);pg.scale.setScalar(s.fx==='w1'?1+.5*(1-sm(e,.5,1)):1)}HR.forEach((r,i)=>{r.o.position.x=r.h[0]*(PW||U)*SC;r.o.position.y=r.h[1]*SC;r.a.visible=(s.on||[]).indexOf('h'+i)>=0;r.b.visible=s.ring==='h'+i;r.o.visible=r.a.visible||r.b.visible});
    items.forEach((it,i)=>{if(!it.hit)return;if(i<8){it.hit.scale.setScalar(pt?.001:1);return}const h=HOLES[i-8],w=Math.max(.34,h[2]*2.3*SC);it.hit.scale.set(pt?w:.001,pt?w:.001,1);it.hit.position.set(h[0]*(PW||U)*SC,YB+h[1]*SC,.25)});
    mg.visible=!!s.mag;mg.position.set(.35,YB+.05,1.4);mg.scale.setScalar(.55);mg.rotation.z=.7}}};

  /* ── 밤하늘에 뜬 달(동네 언덕 위) ── */
  function hill(y,a,c,z){const s=new T.Shape();s.moveTo(-16,-9);for(let x=-16;x<=16;x+=.2)s.lineTo(x,y+Math.sin(x*.8+a)*.13+Math.sin(x*2.1+a*2)*.05);s.lineTo(16,-9);s.closePath();const m=new T.Mesh(new T.ShapeGeometry(s),flatM(c));m.position.set(0,YB,z);return m}
  MK.night=()=>{const g=G(),D={dusk:dome(g,'dusk'),late:dome(g,'late')},B=globe({bk:1.5,am0:.62});g.add(B.g);const hs=[hill(-.98,.4,'#101B30',.9),hill(-1.12,2.1,'#080E1A',1.1)];hs.forEach(h=>g.add(h));
   const tr=G();g.add(tr);const tm=flatM('#060B15');[-3.3,-3.05,-2.75,2.7,3.0,3.45,3.8].forEach((x,i)=>{const h=.36+rnd(i,81)*.2;M(tr,new T.ConeGeometry(.12,h,12),tm,x,YB-1.02+h/2,1.0,1);M(tr,new T.ConeGeometry(.09,h*.7,12),tm,x,YB-.9+h*.72,1.0,1)});
   const sg=G();g.add(sg);const sc=screen([0,0,300,150],2.4),bd=M(sg,box(1.0,.5,.03),flatM('#C9A66B'),0,0,-.02,1);M(sg,new T.PlaneGeometry(.95,.45),sc.m,0,0,.0,1);[-.38,.38].forEach(x=>M(sg,box(.045,1.2,.03),flatM('#8A6A3C'),x,-.6,-.03,1));
   return{g,fit:()=>({x:0,y:YB,z:0,w:1.42,h:1.08,pit:.02}),live:()=>false,pose(s,p){const e=s.fx?p:1,rise=s.fx&&!s.mon;D.late.visible=!!s.late;D.dusk.visible=!s.late;let d=s.d,t=s.sg;if(s.mon){d=Math.min(34,4+Math.floor(e*30.99));t=[dayT(d),'']}
    B.g.visible=d!=null;const R=s.sz||.72,mx=s.nr&&s.sg?.38:0,Rn=s.nr&&s.sg?.62:R;if(d!=null){B.phase(d===15?180:phaseOf(d));B.turn(0);B.m.uniforms.nc.value.set(...(s.late?[.055,.075,.145]:[.185,.235,.40]));B.g.scale.setScalar(Rn);B.g.position.set(mx,YB+(s.sz?.35:.2)-(rise?(1-sm(e,0,.85))*1.9:0),-.6)}
    sg.visible=!!t;if(t){sg.position.set(s.mid?0:s.nr?-.6:-1.5,YB-(s.mid?.1:s.nr?.62:.45),1.3);sg.scale.setScalar(s.mid?1.5:s.nr?.7:1);sc.set('<rect x="0" y="0" width="300" height="150" fill="#FFFDF8"/><text x="150" y="'+(t[1]?66:92)+'" text-anchor="middle" font-size="'+(t[0].length>9?31:46)+'" fill="#1F2836">'+t[0]+'</text>'+(t[1]?'<text x="150" y="122" text-anchor="middle" font-size="40" fill="#24548F">'+t[1]+'</text>':''))}}}};

  /* ── 관찰 보고서 ── */
  function paper(row){const vb=row?[-165,141,1290,258]:[86,46,788,448],w=row?9.4:5.0,h=w*vb[3]/vb[2],g=G(),sc=screen(vb,row?1.6:1.9,1);M(g,box(w+.02,.03,h+.02),std('#FFFDF8'),0,.015,0);const m=M(g,new T.PlaneGeometry(w,h),sc.m,0,.034,0,1);shade(g,w,h);m.rotation.x=-HP;contact(g,.05,.1,w*1.12,h*1.25,.5);const pc=pencil();g.add(pc);pc.position.set(w/2-.9,.09,h/2+.42);pc.rotation.set(0,.12,0);
   return{g,fit:s=>conc(s,{x:0,y:0,z:.1,w:w/2+.2,h:h/2+.12,pit:1.15}),pose(s,p){const e=s.fx?p:1,L=s.on===1||s.names||!('on' in s)?s.list.slice(0,s.fx?Math.floor(e*(s.list.length+.99)):99):[];pc.visible=!s.still;sc.set(reportArt({list:L,names:s.names&&e>.9,row}))}}}
  MK.paper1=()=>paper(1);MK.paper2=()=>paper(0);

  /* ── 큰 스마트 기기 화면(받침대에 세움) ── */
  MK.sky=()=>{const g=G(),W=476,H=238,sw=5.5,sh=sw*H/W,cy=2.05,sc=screen([480-W,262-H,2*W,2*H],1.55),bd=phy('#1B222C',{roughness:.35,clearcoat:.6});const b=M(g,ext(rshape(sw+.34,sh+.34,.2),.14,.03),bd);b.rotation.x=HP;b.position.set(0,cy,-.16);M(g,new T.PlaneGeometry(sw,sh),sc.m,0,cy,.0,1);M(g,rbox(2.2,.12,1.3,.12),steel,0,0,-.3);cane(g,[0,.1,-.6],[0,.9,-.25],.09,dark);contact(g,0,-.2,5.4,2.2,.6);
   const KS=Object.keys(ST).filter(k=>ST[k][3]),items=KS.map(k=>({x:0,y:cy,z:.06,w:1,h:1,n:'별',bx:[1,1,.05,cy],sel:'[data-tap="'+k+'"]'}));
   return{g,items,noItems:s=>!s.tap,fit:s=>conc(s,{x:0,y:cy,z:0,w:s.nr&&!s.cc?2.35:sw/2+.2,h:sh/2+.17,pit:.03}),pose(s,p){const e=s.fx?p:1,o={W,tf:1.3,bare:1,z:s.z,c:s.c,dip:s.dip,cas:s.cas,a:s.a||0,txt:s.txt,ring:s.ring,found:s.found,umi:s.umi,tags:s.tags},q=e*.9999+.0001;
     if(s.nr){o.W=W;o.tf=1.15}
     if(s.go==='t1'){const h=3*sm(e,.04,.96);o.a=15*h;o.trail=o.a>1?o.a:0;o.txt=SKYT.t1(Math.floor(h+.02))}if(s.go==='t2'){const m=6*sm(e,.04,.96);o.a=30*m;o.trail=o.a>1?Math.min(180,o.a):0;o.txt=SKYT.t2(Math.floor(m+.02))}if(s.go==='t3'){const m=12*sm(e,.04,.96);o.a=30*m;o.txt=SKYT.t3(Math.floor(m+.02))}
     if(s.go==='tr'){const h=3*sm(e,.04,.6);o.trail=h>.05?15*h:0;o.a=e<1&&s.fx?15*h*(1-sm(e,.75,1)):0;if(s.fx&&e<1){o.a=15*h;o.txt=SKYT.t1(Math.floor(h+.02))}}
     sc.set(skyArt(o));
     if(s.tap){const z=s.z||1,c=s.c||[0,-4],u=5.8*z*sw/(2*W);items.forEach((it,i)=>{if(!it.hit)return;const v=starAt(KS[i],s.a||0),x=(v[0]-c[0])*u,y=(v[1]-c[1])*u,inn=Math.abs(x)<sw/2&&Math.abs(y)<sh/2,k=inn?z>1?.34:.27:.001;it.hit.position.set(x,cy+y,.06);it.hit.scale.set(k,k,1)})}}}};

  /* ── 투영판(흰 종이)과 연필 ── */
  function pencil(){const g=G(),q=G();g.add(q);const y=phy('#E3A008',{roughness:.4,clearcoat:.4});const m=(ge,ma,x)=>{const o=M(q,ge,ma,x,0,0);o.rotation.z=HP;return o};m(cyl(.055,.055,1.5,6),y,-1.0);m(cyl(.055,.004,.22,16),std('#E9C79A'),-.14).rotation.z=HP;m(cyl(.018,.002,.07,10),std('#2A3342'),-.034);m(cyl(.057,.057,.12,16),steel,-1.8);m(cyl(.055,.055,.12,16),std('#D98A8A'),-1.9);return g}
  MK.plate=()=>{const vb=[58,20,832,488],w=5.2,h=w*488/832,g=G(),sc=screen(vb,2,1),u=w/832;M(g,box(w,.05,h),phy('#F4F7F8',{roughness:.3,clearcoat:.5}),0,.025,0);const m=M(g,new T.PlaneGeometry(w-.02,h-.02),sc.m,0,.053,0,1);m.rotation.x=-HP;shade(g,w,h);contact(g,.05,.1,w*1.15,h*1.25,.5);const pc=pencil();g.add(pc);
   const P=(x,y)=>[(492+x*9.4-474)*u,(262-y*9.4-264)*u],pos=k=>{const q=starAt(k,0);return P(q[0],q[1])},KS=Object.keys(ST).filter(k=>ST[k][3]),items=KS.map(k=>{const q=pos(k),inn=Math.abs(q[0])<w/2&&Math.abs(q[1])<h/2;return{x:q[0],y:0,z:q[1],w:1,h:1,n:'별',bx:inn?[.36,.1,.36,.08]:[.001,.001,.001,-1],sel:'[data-tap="'+k+'"]'}});
   const L2=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],along=(A,t)=>{const n=A.length-1,i=Math.min(n-1,Math.floor(t*n));return L2(A[i],A[i+1],t*n-i)},pp=a=>a.map(q=>P(q[0],q[1])),rest=[2.95,-.95];
   return{g,items,noItems:s=>!s.tap,fit:s=>conc(s,{x:0,y:0,z:0,w:w/2+.3,h:h/2+.1,pit:1.15}),pose(s,p){const e=s.fx?p:1,o={dl:s.dl,cl:s.cl,bd:s.bd,x2:s.x2,cd:s.cd,mk:s.mk,ring:s.ring,tags:s.tags,tf:1.15,stick:s.stick};let tip=null;
     if(s.stick){if(!s.on)Object.assign(o,{blank:1,dl:0,cl:0,mk:0});else if(s.fx){o.dl=e>.2?1:0;o.cl=e>.5?1:0;o.mk=e>.8?1:0;o.tags=0}else o.tags=1}
     if(s.fx==='draw'){const a=cl(e/.52),b=cl((e-.55)/.4);o.dl=a<=0?0:Math.floor(a*6)+1;if(o.dl===1)o.dl=0;o.cl=b<=0?0:Math.floor(b*4)+1;if(o.cl===1)o.cl=0;tip=b>0?along(CAS.map(pos),b):along(DIP.map(pos),a);if(a>=1)o.dl=7;if(b>=1)o.cl=5}
     if(s.fx==='b1'){o.bd=e>.8?1:0;tip=along([pos('d2'),pos('d1')],cl(e/.8))}if(s.fx==='g2'){o.cd=e>.8?1:0;tip=along(pp([PL.X,PL.cas[0]]),cl(e/.8))}
     if(s.fx==='g1'){o.x2=e>.85?1:0;tip=e<.45?along([pos('c1'),P(...PL.X)],e/.45):along([pos('c5'),P(...PL.X)],cl((e-.45)/.4))}
     const hop=(k,A)=>{const n=1+Math.floor(cl(e/.96)*5);o[k]=n;tip=along(pp(A),cl(e/.96))};if(s.fx==='b2')hop('bd',PL.dip);if(s.fx==='g3')hop('cd',PL.cas);
     sc.set(plateArt(o));pc.visible=!s.stick&&!(s.still);const q=tip||rest;pc.position.set(q[0],tip?.07:.11,q[1]);pc.rotation.set(0,tip?2.5:1.75,tip?-.45:0)}}};

  /* ── 관찰할 곳: 작은 동네 모형 ── */
  function town(forest){const g=G(),gr=std('#4E7F55',{roughness:.95});M(g,ext(rshape(8.4,3.3,.3),.16,.04),gr);const lw=M(g,cyl(1.25,1.25,.02,48),std('#7DB26F',{roughness:.95}),0,.165,.1);lw.scale.z=.85;
   const rd=M(g,box(1.25,.02,3.2),std('#4A515C',{roughness:.9}),-2.9,.165,0);for(let i=0;i<5;i++)M(g,box(.06,.01,.34),std('#F2E6B8'),-2.9,.18,-1.25+i*.62,1);
   const car=(z,c)=>{const o=G();M(o,rbox(.42,.17,.8,.08),phy(c,{clearcoat:.8}),0,.06,0);M(o,rbox(.36,.15,.42,.07),phy('#CFE0EA',{roughness:.1,clearcoat:1}),0,.22,-.02);[[-.2,.25],[.2,.25],[-.2,-.25],[.2,-.25]].forEach(q=>{const w=M(o,cyl(.08,.08,.06,18),dark,q[0],.08,q[1]);w.rotation.z=HP});o.position.set(-2.9+(z>0?.32:-.32),.17,z);g.add(o)};car(.65,'#C8402C');car(-.75,'#2F68B0');
   cane(g,[-2.05,.16,-.7],[-2.05,1.5,-.7],.035,steel);cane(g,[-2.05,1.5,-.7],[-2.3,1.54,-.7],.028,steel);M(g,sph(.1,18),forest?flatM('#FFE59A'):std('#DDE3E8'),-2.34,1.48,-.7);
   const tree=(x,z,s)=>{const o=G();M(o,cyl(.05,.07,.4,10),std('#6B4A2C'),0,.2,0);M(o,sph(.34,18),std('#35703D',{roughness:.95}),0,.68,0);M(o,sph(.25,16),std('#427F49',{roughness:.95}),.13,.95,.05);at(o,x,.15,z,s);g.add(o)};
   if(forest)[[2.0,-.95,1],[2.55,-.55,1.25],[3.15,-.95,1.35],[3.7,-.45,1.2],[2.35,.15,1.1],[3.0,.25,1.35],[3.65,.45,1.2],[2.6,.9,1.05],[3.3,1.05,1.15]].forEach(t=>tree(...t));
   else{const wn=std('#FFE59A',{emissive:'#FFD75A',emissiveIntensity:.5});[[2.15,-.6,.7,1.5,'#7C8AA0'],[3.05,-.75,.8,1.9,'#8F7F78'],[3.8,-.4,.6,1.3,'#6F8391'],[2.35,.75,.75,1.1,'#A08A6A'],[3.45,.75,.85,1.35,'#76839A']].forEach(b=>{M(g,box(b[2],b[3],.7),std(b[4],{roughness:.85}),b[0],.16+b[3]/2,b[1]);for(let r=0;r<Math.floor(b[3]/.36);r++)for(let c=0;c<2;c++)M(g,box(.14,.15,.02),wn,b[0]+(c-.5)*b[2]*.5,.42+r*.34,b[1]+.36,1)});tree(1.55,-1.2,.7)}
   tree(-1.3,-1.2,.75);const T3=[tag(g,'차가 다니는 길가',-2.9,1.78,1.75,-.6),tag(g,'탁 트인 공원',0,1.78,1.6,-.6),tag(g,forest?'숲속':'건물이 많은 골목',2.9,1.78,1.75,-.6)];
   const pn=G();M(pn,cyl(0,.17,.42,28),K.red,0,.21,0).rotation.x=Math.PI;M(pn,sph(.21,24),K.red,0,.5,0);M(pn,sph(.09,16),std('#FFFFFF'),0,.5,.16);g.add(pn);contact(g,0,.1,9.6,4.4,.55);
   return{g,items:[{x:-2.7,y:.5,z:0,w:1.5,h:1.2,pit:.5,n:'길가',bx:[1.9,1.4,3,.6]},{x:0,y:.4,z:0,w:1.5,h:1.2,pit:.5,n:'탁 트인 공원',bx:[2.4,.8,3,.4]},{x:2.9,y:.7,z:0,w:1.5,h:1.3,pit:.5,n:forest?'숲속':'골목',bx:[2.4,1.8,3,.8]}],fit:()=>({x:0,y:.45,z:.15,w:4.45,h:1.95,pit:.52}),pose(s,p){const e=s.fx?p:1;pn.visible=!!s.on;const y=e<.6?(1-ease(e/.6))*1.5:Math.abs(Math.sin((e-.6)/.4*Math.PI*2))*.16*(1-(e-.6)/.4);pn.position.set(0,.18+y,.1);T3.forEach(t=>t.visible=true)}}}
  MK.spot2=()=>town(0);MK.spot3=()=>town(1);

  /* ── 나침반 화면 ── */
  MK.north=()=>{const g=G(),ph=G();g.add(ph);M(ph,rbox(1.62,.12,2.85,.22),phy('#1B222C',{roughness:.35,clearcoat:.6}),0,0,0);const f=M(ph,ext(rshape(1.44,2.62,.13),.012,0),std('#F6F8FA',{emissive:'#FFFFFF',emissiveIntensity:.25}),0,.118,0,1);M(ph,cyl(.0,.09,.02,3),flatM('#1F2836'),0,.135,-1.08,1).rotation.y=Math.PI;
   const sc=screen([-100,-100,200,200],2.6),dl=M(g,new T.CircleGeometry(.66,56),sc.m,0,.137,.02,1);dl.rotation.x=-HP;sc.set('<circle cx="0" cy="0" r="100" fill="#FFFFFF"/><circle cx="0" cy="0" r="95" fill="none" stroke="#9AA6B2" stroke-width="6"/>'+Array.from({length:24},(_,i)=>'<g transform="rotate('+i*15+')"><rect x="-1.5" y="-92" width="3" height="'+(i%6?8:14)+'" fill="#6B7686"/></g>').join('')+[['북',0,-50,'#D8322A'],['동',58,12,'#1F2836'],['남',0,74,'#1F2836'],['서',-58,12,'#1F2836']].map(q=>'<text x="'+q[1]+'" y="'+q[2]+'" text-anchor="middle" font-size="34" fill="'+q[3]+'">'+q[0]+'</text>').join('')+'<path d="M0 -44 L10 0 L-10 0Z" fill="#D8322A"/><path d="M0 40 L10 0 L-10 0Z" fill="#8A96A3"/>');
   const s2=new T.Shape();[[0,-.62],[.3,-.2],[.12,-.2],[.12,.5],[-.12,.5],[-.12,-.2],[-.3,-.2]].forEach((q,i)=>i?s2.lineTo(q[0],-q[1]):s2.moveTo(q[0],-q[1]));const ar=M(g,ext(s2,.05,.01),K.red,2.1,0,0),tg=tag(g,'북쪽',2.1,.95,1.0,-.9);contact(g,.05,.05,2.6,3.6,.55);
   const tw=[[-3.3,.4],[3.6,-.3]];return{g,fit:()=>({x:.55,y:0,z:0,w:2.7,h:1.6,pit:1.1}),pose(s,p){const e=s.fx?p:1,a=s.on?(1-sm(e,.05,.85))*58:58;ph.rotation.y=-a*RD;ar.visible=tg.visible=!!s.on&&e>.85}}};

  /* ── 준비물 ── */
  const skyMini=x=>{x.fillStyle='#14224A';x.fillRect(0,0,512,360);for(let i=0;i<70;i++){x.fillStyle='rgba(255,255,255,'+(.4+rnd(i,3)*.6)+')';x.beginPath();x.arc(rnd(i,1)*512,rnd(i,2)*360,1.5+rnd(i,4)*3.5,0,7);x.fill()}};
  const lean=(p,w,h,c,draw)=>{const o=G();p.add(o);const b=M(o,ext(rshape(w,h,.1),.09,.02),phy(c,{roughness:.35,clearcoat:.6}));b.rotation.x=HP;const m=M(o,new T.PlaneGeometry(w-.16,h-.16),new T.MeshBasicMaterial({map:tex(canvas(512,360,draw)),toneMapped:false}),0,0,.097,1);b.position.z=0;m.position.z=.097;o.position.set(0,h/2*.94,.12);o.rotation.x=-.32;return o};
  ITEM.pad=g=>{lean(g,1.8,1.25,'#1B222C',skyMini);M(g,box(.8,.05,.5),steel,0,.03,-.3);contact(g,0,-.05,2.2,1.1,.6)};
  ITEM.book=g=>{const pg=s=>{const o=G();M(o,rbox(.86,.1,1.2,.03),std('#F7F4EC'),0,0,0);const m=M(o,new T.PlaneGeometry(.76,1.06),new T.MeshStandardMaterial({roughness:.9,map:tex(canvas(256,360,x=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,256,360);x.fillStyle='#14224A';x.fillRect(28,28,200,120);x.fillStyle='#FFFFFF';for(let i=0;i<14;i++){x.beginPath();x.arc(36+rnd(i,s+2)*184,36+rnd(i,s+3)*104,2+rnd(i,4)*2,0,7);x.fill()}x.fillStyle='#A9B2BB';for(let i=0;i<6;i++)x.fillRect(28,180+i*26,i===5?110:200,8)}))}),0,.105,0,1);m.rotation.x=-HP;o.position.set(s*.44,.03,0);o.rotation.z=-s*.07;g.add(o)};pg(-1);pg(1);M(g,rbox(1.86,.03,1.28,.04),phy('#2F68B0'),0,0,0);contact(g,0,.05,2.4,1.8,.6)};
  const stickP=(c)=>{const g=G(),y=phy(c,{roughness:.4,clearcoat:.4});const m=(ge,ma,x)=>{const o=M(g,ge,ma,x,0,0);o.rotation.z=HP};m(cyl(.055,.055,1.0,6),y,-.6);m(cyl(.055,.012,.17,14),std('#E9C79A'),-.02);m(cyl(.02,.004,.06,10),y,.08);return g};
  ITEM.art=g=>{const s=M(g,rbox(1.25,.05,1.45,.03),std('#FFFFFF',{roughness:.9,emissive:'#FFFFFF',emissiveIntensity:.2}),-.28,0,0);['#D8322A','#E3A008','#2F68B0','#2F8F5B'].forEach((c,i)=>{const p=stickP(c);p.position.set(.72,.07,.42-i*.24);p.rotation.y=.18-i*.05;p.scale.setScalar(1.05);g.add(p)});contact(g,0,.05,2.4,1.9,.55)};
  ITEM.report=g=>{const sc=screen([86,46,788,448],.8,1);sc.set(reportArt({list:[]}).replace(/>\?</g,'><'));M(g,rbox(1.95,.05,1.14,.03),std('#FFFDF8'),0,0,0);const m=M(g,new T.PlaneGeometry(1.9,1.08),sc.m,0,.055,0,1);m.rotation.x=-HP;contact(g,0,.05,2.4,1.6,.55)};
  ITEM.torch=g=>{const o=G();g.add(o);const m=(ge,ma,x)=>{const q=M(o,ge,ma,x,0,0);q.rotation.z=-HP;return q};m(cyl(.17,.17,1.05,32),phy('#39434F',{clearcoat:.5}),-.3);m(cyl(.3,.17,.3,36),phy('#59646F',{clearcoat:.5}),.37);m(cyl(.31,.31,.1,36),dark,.56);m(cyl(.27,.27,.01,36),flatM('#FFF1BE'),.615);for(let i=0;i<4;i++)m(tor(.172,.012),steel,-.65+i*.12).rotation.set(0,HP,0);M(o,rbox(.22,.05,.1,.03),phy('#C8402C'),-.05,.15,0);o.position.y=.31;o.rotation.y=.45;contact(g,0,.05,2,1.1,.6)};
  ITEM.stick=g=>{const m=(x,z,r,f)=>{const o=G();M(o,rbox(1.25,.02,.95,.05),std('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.2}),0,0,0);const q=M(o,new T.PlaneGeometry(1.15,.86),new T.MeshStandardMaterial({roughness:.6,map:tex(canvas(400,300,c=>{c.fillStyle='#FFFFFF';c.fillRect(0,0,400,300);for(let i=0;i<12;i++){const X=60+(i%4)*93,Y=60+Math.floor(i/4)*90;c.fillStyle=['#FFC93C','#7FB2EE','#9FE3C4'][Math.floor(i/4)];c.beginPath();c.arc(X,Y,24,0,7);c.fill()}}))}),0,.026,0,1);q.rotation.x=-HP;o.position.set(x,f,z);o.rotation.y=r;g.add(o)};m(-.12,-.1,.15,0);m(.12,.12,-.1,.03);contact(g,0,.05,2.1,1.7,.5)};
  ITEM.plate=g=>{const sc=screen([58,20,832,488],.8,1);sc.set(plateArt({}));M(g,box(1.95,.05,1.15),phy('#F4F7F8'),0,.025,0);const m=M(g,new T.PlaneGeometry(1.92,1.12),sc.m,0,.053,0,1);m.rotation.x=-HP;contact(g,0,.05,2.4,1.6,.55)};
  ITEM.pencil=g=>{const p=pencil();p.scale.setScalar(.95);p.position.set(.8,.07,.3);p.rotation.y=-.35;g.add(p);contact(g,0,.05,2.1,.8,.4)};
  ITEM.ruler=g=>{const m=M(g,rbox(1.95,.05,.42,.03),K.wood('#E3C27E'),0,0,0);const q=M(g,new T.PlaneGeometry(1.88,.38),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:tex(canvas(1024,208,x=>{x.fillStyle='#4A3A1E';for(let i=0;i<=75;i++){const h=i%5?30:i%10?46:62;x.fillRect(20+i*13,0,3,h)}}))}),0,.056,0,1);q.rotation.x=-HP;[m,q].forEach(o=>o.rotation.y=.0);g.rotation.y=.2;contact(g,0,.03,2.2,.9,.45)};
  MK.one=()=>{const g=G(),O={};['pad','art','report'].forEach(k=>{const o=G();ITEM[k](o);o.visible=false;g.add(o);O[k]=o});return{g,fit:()=>({x:0,y:.5,z:.05,w:1.25,h:.95,pit:.55}),pose(s){for(const k in O)O[k].visible=k===s.it}}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>{const f=INTRO[no+k];return f?f():null},sheet,make}})();
