/* ───────── 입체 실험대: 다양한 생물과 우리 생활 ─────────
   값·차례는 data.js·draw.js 그대로(현미경 시야·화면 속 모습은 draw.js의 scopeField·algaView·paraView를 그대로 옮겨 그림), 물체의 모양과 움직임만 여기서.
   공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md). 손으로 하는 일은 화살표와 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const E3={x:.1,y:1.8,z:0,w:4.6,h:2.15,pit:.2};
 function live(){const r=R(),s=curStep(),id=s.id,no=V().no,f=fxi(),st=r.st||{},cur=UI.mq.cur||'',nr=narrow()?1:0;
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:no===3?'gear2':'gear4',on:r.done.gear||f?1:0,fx:f};
  if(s.k==='concl')return no===1?{k:'mush',up:1,lens:'g'}:no===2?{k:'two',a:'m',b:'c'}:{k:'two',a:'alga',b:'para'};
  if(no===1){
   if(id==='mush')return{k:'mush',nr,near:1,fx:f};
   if(id==='mlens'){const c=/^ml/.test(f)?f:cur;return{k:'mush',nr,flat:1,up:c==='ml2'?1:0,lens:c==='ml2'?'g':c==='ml1'?'t':'',q:c?0:1,fx:f}}
   if(id==='mold')return{k:'mold',nr,lens:cur==='bl'||f==='bl'?1:0,fx:f};
   return{k:'mush',nr,mag:1,q:1}}
  if(no===2){
   if(id==='parts')return{k:'scope',nr,mark:cur&&PARTS.some(p=>p[0]===cur)?cur:'',q:cur?0:1,head:cur?(p=>p?p[1]+' · '+p[2]:'')(PARTS.find(p=>p[0]===cur)):''};
   if(id==='slide'){const n=st.sl||0,g=/^sl/.test(f)?+f[2]:0;return{k:'slide',nr,n:0,sn:g||n,fx:g?f:''}}
   if(id==='scope1'||id==='scope2'){const q=id==='scope1'?'m':'c',S=st[q]||{},op=f.slice(0,2)===q+'_'?f.slice(2):'';return{k:'scope',nr,smp:q,put:S.put?1:0,low:S.low?1:0,light:S.light?1:0,down:S.down?1:0,h:S.f||0,op,view:S.down&&((S.f||0)>0||op==='up')?1:0,lab:S.low?1:0,fx:op?f:''}}
   return{k:'scope',nr,q:1}}
  if(id==='alga'||id==='alens')return{k:'alga',nr,lens:cur==='al'||f==='al'?1:0,fx:f};
  if(id==='setup'){const n=st.su||0,g=/^su/.test(f)?+f[2]:0,m=Math.max(n,g);return{k:'dig',nr,on:m>=1?1:0,cb:m>=2?1:0,app:m>=3?1:0,fx:g?f:''}}
  if(id==='dalga'||id==='dpara'){const al=id==='dalga',P=al?['z0','z1','z2','z3']:['p0','p1','p2','p3'],n=st[al?'da':'dp']||0,g=P.indexOf(f)+1,lv=Math.max(n,g)-1;
   return{k:'dig',nr,on:1,cb:1,app:1,smp:lv>=0?(al?'alga':'para'):'',lv:Math.max(0,lv),wh:g>1?1:0,fx:f}}
  return{k:'dig',nr,on:1,cb:1,app:0,q:1}}
 const home=no=>[null,{k:'mush',mag:1,f:{x:.55,y:1.2,z:0,w:4.4,h:1.42,pit:.2}},{k:'scope',side:1,f:{x:0,y:2.45,z:0,w:7,h:2.65,pit:.16}},{k:'dig',on:1,cb:1,app:0,f:{x:0,y:1.85,z:0,w:5.4,h:2.05,pit:.16}}][no];
 const SF={x:-.1,y:2.45,z:0,w:2.7,h:2.65,pit:.18};
 const INTRO={'1gear':{k:'gear4',on:1,sq:1,nt:1,f:{x:0,y:.1,z:.1,w:2.75,h:1.95,pit:.85}},'1mush':{k:'mush',fx:'mt',p:.4,f:{x:0,y:1.3,z:0,w:2.5,h:1.65,pit:.2}},'1mlens':{k:'mush',flat:1,mag:2,f:{x:.1,y:1.2,z:.1,w:2.7,h:1.75,pit:.72}},'1mold':{k:'mold',mag:1,f:{x:0,y:.3,z:.2,w:2.9,h:1.95,pit:.85}},
  '2slide':{k:'slide',sn:0,f:{x:0,y:.9,z:.1,w:3.7,h:2.2,pit:.6}},'2low':{k:'scope',smp:'m',put:1,low:1,light:1,fx:'m_low',op:'low',p:.5,f:SF},'2down':{k:'scope',smp:'m',put:1,low:1,light:1,down:1,h:0,op:'down',fx:'m_down',p:.55,nl:1,f:SF},'2up':{k:'scope',smp:'m',put:1,low:1,light:1,down:1,h:1,op:'up',fx:'m_up',p:.5,nl:1,f:SF},
  '3alga':{k:'alga',mag:1,f:{x:.1,y:.3,z:.2,w:2.9,h:1.95,pit:.85}},'3setup':{k:'dig',on:1,cb:1,app:0,f:{x:.1,y:1.85,z:0,w:4.5,h:2.2,pit:.18}},'3wheel':{k:'dig',on:1,cb:1,app:1,smp:'alga',lv:0,wh:1,fx:'z1',p:.4,f:{x:-1.9,y:1.75,z:0,w:2.9,h:1.9,pit:.25}},'3para':{k:'pslide',f:{x:0,y:.1,z:0,w:2.5,h:1.2,pit:.8}}};
 function sheet(no,cap){const Q={x:0,y:0,z:0,w:1.62,h:1.62,pit:0};
  if(no===1)return cap==='버섯'?{k:'mush',ar:1.35,f:{x:0,y:1.15,z:0,w:1.95,h:1.4,pit:.16}}:cap==='버섯의 갓 안쪽'?{k:'mush',flat:1,up:1,ar:1.35,f:{x:0,y:.75,z:0,w:2.1,h:1.5,pit:.9}}:{k:'mold',ar:1.35,f:{x:0,y:.1,z:0,w:2.7,h:2.0,pit:1}};
  if(no===2)return{k:'one',a:/^버섯/.test(cap)?'m':'c',ar:1,f:Q};
  return cap==='해캄'?{k:'alga',ar:1.35,f:{x:0,y:.1,z:0,w:2.7,h:2.0,pit:1}}:{k:'one',a:/^해캄/.test(cap)?'alga':'para',ar:1.6,f:{x:0,y:0,z:0,w:1.6,h:.98,pit:0}}}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,arrow,at,mixc,cl,ease,sm,steel,dark,glass,glassIn,edge,rim,tint,FF,lump}=K,PI=Math.PI;
  /* ── draw.js의 그림 글을 캔버스에 그대로 그림. puff면 조각마다 빛·그늘을 더해 도톰하게 ── */
  function svgDraw(x,str,puff){const root=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+str+'</svg>','image/svg+xml').documentElement,KS=['fill','stroke','stroke-width','stroke-linecap','fill-opacity','stroke-dasharray'],nn=(e,k)=>+(e.getAttribute(k)||0);
   const k0=()=>{const m=x.getTransform();return Math.hypot(m.a,m.b)};
   (function go(el,st){for(const c of el.children){const s=Object.assign({},st);KS.forEach(k=>{const v=c.getAttribute(k);if(v!=null)s[k]=v});x.save();const op=c.getAttribute('opacity');if(op!=null)x.globalAlpha*=+op;
     (c.getAttribute('transform')||'').replace(/(\w+)\(([^)]*)\)/g,(m,f,a)=>{a=a.trim().split(/[ ,]+/).map(Number);if(f==='translate')x.translate(a[0],a[1]||0);else if(f==='scale')x.scale(a[0],a[1]==null?a[0]:a[1]);else if(f==='rotate'){x.translate(a[1]||0,a[2]||0);x.rotate(a[0]*PI/180);x.translate(-(a[1]||0),-(a[2]||0))}});
     if(c.tagName==='g'){go(c,s);x.restore();continue}
     let p=null;if(c.tagName==='path')p=new Path2D(c.getAttribute('d'));else if(c.tagName==='rect'){p=new Path2D();p.rect(nn(c,'x'),nn(c,'y'),nn(c,'width'),nn(c,'height'))}else if(c.tagName==='circle'||c.tagName==='ellipse'){p=new Path2D();const a=c.tagName==='circle';p.ellipse(nn(c,'cx'),nn(c,'cy'),nn(c,a?'r':'rx'),nn(c,a?'r':'ry'),0,0,7)}
     if(p){const k=k0(),big=c.tagName==='path'||(nn(c,'r')||nn(c,'rx'))*k>5,w=+(s['stroke-width']||1),so=s.stroke&&s.stroke!=='none';
      if(s.fill!=='none'){x.fillStyle=s.fill||'#000000';const ga=x.globalAlpha;x.globalAlpha=ga*+(s['fill-opacity']||1);x.fill(p);
       if(puff&&big&&(c.tagName!=='rect'||nn(c,'height')*k<520)){const b=Math.min(34,Math.max(5,(c.tagName==='path'?34:c.tagName==='rect'?nn(c,'height')*k*.22:(nn(c,'r')||nn(c,'ry'))*k*.6)));x.save();x.clip(p);x.lineWidth=2/k+b*.3/k;[['rgba(40,20,30,.55)',-1],['rgba(255,255,255,.75)',1]].forEach(q=>{x.strokeStyle=q[0].replace(/[\d.]+\)$/,'.0'+'5)');x.shadowColor=q[0];x.shadowBlur=b;x.shadowOffsetX=q[1]*b*.42;x.shadowOffsetY=q[1]*b*.55;x.strokeStyle='#808080';x.globalAlpha=ga*.55;x.stroke(p)});x.restore()}x.globalAlpha=ga}
      if(so){x.lineCap=s['stroke-linecap']||'butt';x.lineJoin='round';x.lineWidth=w;x.strokeStyle=s.stroke;if(puff&&w*k>3.4&&s.fill==='none'){const g0=x.globalAlpha;x.save();x.shadowColor='rgba(30,25,15,.4)';x.shadowBlur=w*k*.9;x.shadowOffsetX=w*k*.35;x.shadowOffsetY=w*k*.6;x.strokeStyle=mixc(s.stroke,'#000000',.32);x.stroke(p);x.restore();x.strokeStyle=s.stroke;x.lineWidth=w*.74;x.translate(-.08*w,-.1*w);x.stroke(p);x.strokeStyle=mixc(s.stroke,'#FFFFFF',.6);x.lineWidth=w*.24;x.globalAlpha=g0*.8;x.translate(-.12*w,-.15*w);x.stroke(p)}else x.stroke(p)}}
     x.restore()}})(root,{})}
  /* 흐린 정도 0~3: 작게 줄였다 다시 키움(어느 브라우저에서나 됨) */
  function blurC(src,b){if(!b)return src;const n=[0,5,10,18][b],w=src.width,h=src.height;let c=src;for(let q=2;q<=n;q*=2){const d=c;c=canvas(Math.max(8,Math.round(w/q)),Math.max(8,Math.round(h/q)),(x,a,e)=>{x.imageSmoothingQuality='high';x.drawImage(d,0,0,a,e)})}
   while(c.width<w){const d=c;c=canvas(Math.min(w,d.width*2),Math.min(h,d.height*2),(x,a,e)=>{x.imageSmoothingQuality='high';x.drawImage(d,0,0,a,e)})}return c}
  /* 볼 것들: m·c 현미경 시야(둥글게), alga·para 디지털 현미경 화면 */
  const VC={};function viewC(k,lv,b){const id=k+lv+'_'+(b||0);if(VC[id])return VC[id];if(b)return VC[id]=blurC(viewC(k,lv,0),b);
   if(k==='m'||k==='c')return VC[id]=canvas(720,720,(x,w)=>{x.save();x.translate(w/2,w/2);x.scale(w/208,w/208);svgDraw(x,scopeField(k),1);x.restore();const g=x.createRadialGradient(w*.46,w*.42,w*.18,w/2,w/2,w*.53);g.addColorStop(0,'rgba(255,255,250,.2)');g.addColorStop(.55,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(30,24,16,.42)');x.fillStyle=g;x.fillRect(0,0,w,w)});
   return VC[id]=canvas(1024,624,(x,w,h)=>{x.save();x.translate(w/2,h/2);x.scale(w/256,w/256);svgDraw(x,k==='alga'?algaView(lv):paraView(lv),1);x.restore();const g=x.createRadialGradient(w*.5,h*.45,w*.15,w/2,h/2,w*.62);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(30,30,40,.22)');x.fillStyle=g;x.fillRect(0,0,w,h)})}
  const VT={};const viewT=(k,lv,b)=>{const id=k+lv+'_'+(b||0);return VT[id]||(VT[id]=tex(viewC(k,lv,b)))};

  /* ── 모양 도우미 ── */
  const geo=(P,I,C,U)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(C)g.setAttribute('color',new T.Float32BufferAttribute(C,3));if(U)g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
  /* 가는 가닥 여러 개를 한 덩어리로. L=[[점들],[r,g,b]] */
  function strands(L,r,seg,n){const P=[],I=[],C=[];L.forEach(q=>{const cv=new T.CatmullRomCurve3(q[0].map(a=>new T.Vector3(...a))),F=cv.computeFrenetFrames(seg,false),b=P.length/3;for(let j=0;j<=seg;j++){const c=cv.getPointAt(j/seg);for(let i=0;i<n;i++){const a=i/n*2*PI,v=F.normals[j].clone().multiplyScalar(Math.cos(a)*r).addScaledVector(F.binormals[j],Math.sin(a)*r).add(c);P.push(v.x,v.y,v.z);C.push(...q[1])}}
    for(let j=0;j<seg;j++)for(let i=0;i<n;i++){const a=b+j*n+i,e=b+j*n+(i+1)%n;I.push(a,e,a+n,e,e+n,a+n)}});return geo(P,I,C)}
  /* 미끄럼 방지 골이 있는 둥근 손잡이 */
  const knurl=(r,h,n)=>{const s=new T.Shape();for(let i=0;i<n*2;i++){const a=i/n*PI,q=r*(i%2?1:.94);i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(q,0)}s.closePath();return ext(s,h,.015)};
  function qSign(p,x,y,z,s){const m=decal(p,s,s,(c,w,h)=>{c.beginPath();c.arc(w/2,h/2,w*.46,0,7);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=w*.05;c.strokeStyle='#2F68B0';c.stroke();c.fillStyle='#1F3F70';c.font='800 '+w*.68+'px '+FF;c.textAlign='center';c.textBaseline='middle';c.fillText('?',w/2,h*.54)},x,y,z,{rx:-.2});m.renderOrder=20;m.material.depthTest=false;return m}
  const yel='#FFC93C',yM=new T.MeshBasicMaterial({color:yel,toneMapped:false}),redM=new T.MeshBasicMaterial({color:'#F0445F',toneMapped:false,depthTest:false,transparent:true});

  /* ── 표고버섯: 갓(반지름 1.5)·안쪽 주름·자루. 원점 = 자루 바닥 ── */
  const CR=1.5,CH2=1.02,SH=1.28,wob=a=>1+.028*Math.sin(3*a+1)+.018*Math.sin(5*a+2.4),capY=r=>CH2*Math.pow(Math.max(0,1-Math.pow(r/CR,2.3)),.62),und=r=>-.07+.44*(1-Math.pow(r/(CR*.94),2));
  const capT=tex(canvas(1024,1024,(x,w)=>{const c=w/2,g=x.createRadialGradient(c*.92,c*.9,w*.02,c,c,c);g.addColorStop(0,'#3E2010');g.addColorStop(.45,'#542E17');g.addColorStop(.78,'#6B4022');g.addColorStop(.93,'#865A34');g.addColorStop(1,'#A67C50');x.fillStyle=g;x.fillRect(0,0,w,w);
   for(let i=0;i<5200;i++){const a=rnd(i,1)*6.283,d=Math.sqrt(rnd(i,2))*c,X=c+Math.cos(a)*d,Y=c+Math.sin(a)*d,l=4+rnd(i,3)*14;x.strokeStyle=rnd(i,4)>.5?'rgba(60,30,12,.16)':'rgba(214,170,120,.15)';x.lineWidth=1+rnd(i,5)*1.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()}
   /* 갓 위의 갈라진 밝은 무늬: 가운데는 가는 금, 가장자리로 갈수록 굵고 많음 */
   const crack=(X,Y,a,l,wd,d,sd)=>{if(d>3||l<5)return;const P=[[X,Y]];let q=a;for(let i=1;i<=5;i++){q+=(rnd(i+sd,31)-.5)*.75;X+=Math.cos(q)*l/5;Y+=Math.sin(q)*l/5;P.push([X,Y])}const L=[],Rr=[];P.forEach((p,i)=>{const w=wd*Math.sin((i+.35)/5.7*PI)*(.7+.6*rnd(i+sd,33));L.push([p[0]-Math.sin(q)*w,p[1]+Math.cos(q)*w]);Rr.unshift([p[0]+Math.sin(q)*w,p[1]-Math.cos(q)*w])});const poly=(o)=>{x.beginPath();L.concat(Rr).forEach((p,i)=>i?x.lineTo(p[0]+o,p[1]+o*1.4):x.moveTo(p[0]+o,p[1]+o*1.4));x.closePath();x.fill()};x.fillStyle='rgba(28,12,4,.5)';poly(2.2);x.fillStyle=mixc('#E2CDA6','#B88F60',rnd(sd,34));poly(0);const m=P[2+Math.floor(rnd(sd,35)*2)];crack(m[0],m[1],q+(rnd(sd,36)>.5?1:-1)*(.8+rnd(sd,37)*.6),l*.55,wd*.75,d+1,sd*1.7+11)};
   for(let i=0;i<120;i++){const a=rnd(i,8)*6.283,d=c*(.3+.68*Math.pow(rnd(i,9),.55)),e=d/c;crack(c+Math.cos(a)*d,c+Math.sin(a)*d,a+(rnd(i,11)>.6?PI/2:0)+(rnd(i,12)-.5)*1.1,(16+rnd(i,10)*44)*(.5+.6*e),(1.4+rnd(i,13)*4.4)*e,0,i*7+1)}
   for(let i=0;i<260;i++){const a=rnd(i,14)*6.283,d=c*(.84+.14*rnd(i,15)),l=5+rnd(i,16)*12;x.strokeStyle='rgba(236,220,188,.55)';x.lineWidth=1.5+rnd(i,17)*2;x.beginPath();x.moveTo(c+Math.cos(a)*d,c+Math.sin(a)*d);x.lineTo(c+Math.cos(a)*(d+l),c+Math.sin(a)*(d+l));x.stroke()}
   }));
  const stemT=tex(canvas(512,512,(x,w,h)=>{x.fillStyle='#EFE4CD';x.fillRect(0,0,w,h);for(let i=0;i<620;i++){const X=rnd(i,1)*w,Y=rnd(i,2)*h;x.strokeStyle=rnd(i,3)>.45?'rgba(160,126,80,.24)':'rgba(255,252,240,.5)';x.lineWidth=1+rnd(i,4)*2.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+(rnd(i,5)-.5)*10,Y+30+rnd(i,6)*80);x.stroke()}}));
  const capM=std('#FFFFFF',{map:capT,roughness:.72,bumpMap:capT,bumpScale:1.6}),uM=std('#A98A5C',{roughness:.95,side:T.DoubleSide}),gM=std('#FFFFFF',{vertexColors:true,roughness:.85,side:T.DoubleSide}),stM=std('#FFFFFF',{map:stemT,roughness:.9,bumpMap:stemT,bumpScale:1.2});
  const mG=(()=>{const N=72,top=[],pr=[];for(let i=0;i<=22;i++){const r=CR*Math.sin(i/22*PI/2);pr.push([r,capY(r)])}pr.push([CR*1.004,-.06],[CR*.985,-.13],[CR*.955,-.13],[CR*.935,-.08]);
   const ring=(pf,uv)=>{const P=[],U=[],I=[];pf.forEach(q=>{for(let i=0;i<=N;i++){const a=i/N*2*PI,k=wob(a),X=Math.cos(a)*q[0]*k,Z=Math.sin(a)*q[0]*k;P.push(X,q[1]+.03*Math.sin(2*a+1)*Math.pow(q[0]/CR,2)*(1+0*k),Z);U.push(X/(CR*2.14)+.5,Z/(CR*2.14)+.5)}});for(let j=0;j<pf.length-1;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;I.push(a,a+1,b,a+1,b+1,b)}return geo(P,I,null,U)};
   const up=[];for(let i=0;i<=8;i++){const r=CR*(.94-.8*i/8);up.push([r,und(r)])}
   const P=[],C=[],I=[],n=150;for(let q=0;q<n;q++){const a=q/n*2*PI,k=wob(a),r0=q%3===0?.27:q%3===1?.62:.92,sh=.9+.1*rnd(q,3),b=P.length/3;for(let j=0;j<=9;j++){const r=r0+(CR*.935-r0)*j/9,w=.012*Math.sin(j*1.7+q),A=a+w/r,X=Math.cos(A)*r*k,Z=Math.sin(A)*r*k,wv=.03*Math.sin(2*a+1)*Math.pow(r/CR,2),lo=-.1+.13*(1-Math.pow(r/(CR*.94),2))-(q%3?0:.012);P.push(X,und(r)+wv,Z,X,lo+wv+(q%3===2?.02:0),Z);C.push(.62*sh,.5*sh,.32*sh,.97*sh,.9*sh,.74*sh)}for(let j=0;j<9;j++){const e=b+j*2;I.push(e,e+1,e+2,e+1,e+3,e+2)}}
   return{top:ring(pr),und:ring(up),gill:geo(P,I,C)}})();
  function mush(ns){const g=G(),h=G();h.position.y=SH;g.add(h);M(h,mG.top,capM);M(h,mG.und,uM).receiveShadow=true;const gl=M(h,mG.gill,gM,0,0,0,1);gl.receiveShadow=true;
   const st=new T.LatheGeometry([[0,0],[.25,.0],[.31,.05],[.29,.25],[.245,.7],[.25,1.1],[.3,SH+.12],[.34,SH+.32]].map(p=>new T.Vector2(p[0],p[1])),36),p=st.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),k=1+.05*Math.sin(a*3+y*2)+.03*Math.sin(a*7);p.setXYZ(i,x*k+.07*Math.sin(y*1.9),y,z*k)}st.computeVertexNormals();M(g,st,stM);if(!ns){g.ct=contact(g,.05,.05,3.4,3,.6)}return g}

  /* ── 돋보기: 큰 유리 안에 가까이 본 모습 ── */
  const wdM=phy('#8A4B2A',{roughness:.4,clearcoat:.5});
  function lensG(r,len){const g=G();M(g,tor(r,r*.07),dark);M(g,tor(r*.97,r*.03),steel,0,0,.03);const pl=M(g,new T.CircleGeometry(r*.97,56),new T.MeshBasicMaterial({color:'#FFFFFF',toneMapped:false}),0,0,-.01,1);const gl=M(g,new T.CircleGeometry(r*.95,48),new T.MeshPhysicalMaterial({color:'#EAF6FB',transparent:true,opacity:.14,roughness:0,clearcoat:1,side:T.DoubleSide,depthWrite:false}),0,0,.05,1);gl.renderOrder=9;
   const h=G();g.add(h);h.rotation.z=.72;cane(h,[0,-r*1.04,0],[0,-r*1.04-.22,0],r*.07,steel);const w=M(h,lat([[0,0],[.09,0],[.13,.1],[.12,len*.5],[.14,len*.85],[.1,len],[0,len]],28),wdM,0,-r*1.04-.2-len,0);
   return{g,pl,gl,pic(t){pl.visible=!!t;if(t&&pl.material.map!==t){pl.material.map=t;pl.material.needsUpdate=true}gl.material.opacity=t?.05:.16}}}
  const closeT={};const closeUp=k=>closeT[k]||(closeT[k]=tex(canvas(640,640,(x,w)=>{
   if(k==='t'){x.save();x.translate(w/2,w/2);x.scale(3.1,3.1);x.drawImage(capT.image,-512+250,-512+300);x.restore();const g=x.createRadialGradient(w*.4,w*.36,20,w/2,w/2,w*.55);g.addColorStop(0,'rgba(255,240,215,.22)');g.addColorStop(1,'rgba(30,14,4,.35)');x.fillStyle=g;x.fillRect(0,0,w,w);return}
   if(k==='g'){x.fillStyle='#7E6237';x.fillRect(0,0,w,w);const O=[-260,w*1.02];for(let i=0;i<34;i++){const a=-1.02+i*.047,s=i%2,L0=s?430+rnd(i,3)*120:0,X=t=>O[0]+Math.cos(a+.012*Math.sin(t*.012+i))*t,Y=t=>O[1]+Math.sin(a+.012*Math.sin(t*.012+i))*t,path=d=>{x.beginPath();for(let t=L0;t<1500;t+=22){const q=d*t*.0205;t===L0?x.moveTo(X(t)-Math.sin(a)*q,Y(t)+Math.cos(a)*q):x.lineTo(X(t)-Math.sin(a)*q,Y(t)+Math.cos(a)*q)}};
     x.lineCap='round';[[.62,'#5E4724',17],[.34,'#B89A66',13],[.12,'#DCC596',12],[-.12,'#F3E7CA',11],[-.3,'#FFF9E8',4]].forEach(q=>{path(q[0]);x.strokeStyle=q[1];x.lineWidth=q[2];x.stroke()})}
    for(let i=0;i<900;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,250,235,.25)':'rgba(110,80,40,.16)';x.fillRect(rnd(i,2)*w,rnd(i,3)*w,2,2)}}
   if(k==='c'){const g=x.createRadialGradient(w*.45,w*.4,40,w/2,w/2,w*.6);g.addColorStop(0,'#DDE3D6');g.addColorStop(1,'#A9B2A4');x.fillStyle=g;x.fillRect(0,0,w,w);for(let i=0;i<60;i++){x.fillStyle='rgba(230,205,150,.32)';x.beginPath();x.arc(rnd(i,1)*w,rnd(i,2)*w,10+rnd(i,3)*30,0,7);x.fill()}
     const T0=[];for(let i=0;i<150;i++){const X=rnd(i,4)*w*1.1-w*.05,Y=rnd(i,5)*w*1.1-w*.02,a=-PI/2+(rnd(i,6)-.5)*2.1,l=60+rnd(i,7)*130;T0.push([X,Y,X+Math.cos(a)*l,Y+Math.sin(a)*l,(rnd(i,8)-.5)*60,i])}T0.sort((a,b)=>a[3]-b[3]);
     T0.forEach(q=>{const p=new Path2D();p.moveTo(q[0],q[1]);p.quadraticCurveTo((q[0]+q[2])/2+q[4],(q[1]+q[3])/2,q[2],q[3]);x.lineCap='round';x.strokeStyle='rgba(70,82,72,.4)';x.lineWidth=5;x.save();x.translate(2.5,3.5);x.stroke(p);x.restore();x.strokeStyle='#F4F6F0';x.lineWidth=3.4;x.stroke(p);
      if(q[5]%3!==1){const r=6.5+rnd(q[5],9)*5,b=x.createRadialGradient(q[2]-r*.35,q[3]-r*.4,1,q[2],q[3],r);b.addColorStop(0,'#8E9C90');b.addColorStop(.4,'#4A564D');b.addColorStop(1,'#242C27');x.fillStyle=b;x.beginPath();x.arc(q[2],q[3],r,0,7);x.fill()}})}
   if(k==='a'){const g=x.createRadialGradient(w*.4,w*.36,30,w/2,w/2,w*.6);g.addColorStop(0,'#E6F5F3');g.addColorStop(1,'#A9CBC6');x.fillStyle=g;x.fillRect(0,0,w,w);let s='';for(let i=0;i<44;i++){const a=rnd(i,31)*3.1416,o=(rnd(i,32)-.5)*620,ca=Math.cos(a),sa=Math.sin(a),mx=320-o*sa+(rnd(i,33)-.5)*190,my=320+o*ca+(rnd(i,34)-.5)*190;s+='<path d="M'+(320-o*sa-ca*470)+' '+(320+o*ca-sa*470)+' Q'+mx+' '+my+' '+(320-o*sa+ca*470)+' '+(320+o*ca+sa*470)+'" stroke="'+(i%3?'#4E9A3A':'#6DB04A')+'" stroke-width="'+(i%4?9:12)+'" fill="none" stroke-linecap="round"/>'}svgDraw(x,s,1)}
  })));
  /* 살펴보는 곳(노란 고리) → 큰 돋보기 */
  function pointer(p,L,pit){const r=G(),t=M(r,tor(.34,.035),yM,0,0,0,1),l=M(p,cyl(.022,.022,1,8),yM,0,0,0,1);p.add(r,L.g);
   return(s,o,to,u)=>{r.visible=l.visible=L.g.visible=u>.02;const e=ease(u);L.g.position.set(to[0]+(1-e)*3.4,to[1],to[2]);L.g.rotation.set(-pit,0,0);r.position.set(...o);r.rotation.x=-PI/2+(s.up||s.bend?.0:.0);l.visible=u>.9;const A=new T.Vector3(...o),B=new T.Vector3(...to),d=B.clone().sub(A),n=d.length(),rr=L.r;d.normalize();A.addScaledVector(d,.34);const len=n-.34-rr;l.position.copy(A).addScaledVector(d,len/2);l.scale.y=Math.max(.01,len);l.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d)}}

  const MK={};
  MK.mush=()=>{const g=G(),m=mush(),piv=G(),L=lensG(1.42,1.1),L2=lensG(.85,1.15),q=qSign(g,2.6,1.7,0,.95),ar=[arrow(g,[-2.45,1.75,.7],[-1.7,1.9,.55],yel,.075),arrow(g,[2.45,1.75,.7],[1.7,1.9,.55],yel,.075)];L.r=1.42;const pt=pointer(g,L,.72);g.add(piv,L2.g);piv.add(m);const TOP=SH+CH2;
   return{g,items:[{x:0,y:1.7,z:0,w:1.7,h:.95,pit:.3,n:'',bx:[3,1.3,3,1.7]}],noItems:s=>!!(s.flat||s.up||s.mag||s.fx),fit:s=>s.flat||s.up?s.lens?{x:1.45,y:1.0,z:0,w:s.nr?3.4:4.3,h:1.72,pit:.72}:{x:.7,y:1.1,z:0,w:s.nr?2.9:4.3,h:1.72,pit:.72}:s.mag?{x:s.nr?1.25:.9,y:1.25,z:0,w:s.nr?3.7:4.4,h:1.5,pit:.2}:{x:0,y:1.2,z:0,w:2.5,h:1.42,pit:.2},
    pose(s,p){const f=s.fx,u=s.up?(f==='ml2'?sm(p,0,.5):1):0,ro=f==='mu'?ease(p)*2*PI:0,sq=f==='mt'?Math.sin(p*PI*4)*Math.sin(p*PI):0;piv.position.set(0,u*TOP*.985+Math.sin(u*PI)*.9,0);piv.rotation.set(u*.0,0,u*PI);m.rotation.y=ro;m.scale.set(1+Math.abs(sq)*.03,1-Math.abs(sq)*.05,1);piv.position.y+=0;m.ct.visible=u<.02;
     const lu=s.lens?(/^ml/.test(f||'')?sm(p,f==='ml2'?.45:.05,f==='ml2'?.98:.75):1):0;L.pic(closeUp(s.lens==='g'?'g':'t'));pt(s,s.lens==='g'?[.72,1.24,.42]:[.45,capY(.55)+SH+.12,.45],[3.15,1.25,.15],lu);
     L2.pic(null);L2.g.visible=!!s.mag;if(s.mag===2){L2.g.position.set(.72,2.75,.75);L2.g.rotation.set(-.72,0,0)}else{L2.g.position.set(2.75,1.62,.3);L2.g.rotation.set(-.1,-.12,0)}
     q.visible=!!s.q;if(s.mag)q.position.set(3.95,2.2,0);else q.position.set(2.75,1.5,0);q.rotation.x=s.flat?-.72:-.2;
     ar.forEach((a,i)=>{a.visible=f==='mt';a.position.x=(i?2.45:-2.45)+(i?-1:1)*(.18+.18*Math.sin(p*PI*4))})}}};

  /* ── 페트리 접시(뚜껑) ── */
  const pLid=(r,h)=>{const g=G(),b=lat([[0,h],[r-.06,h],[r,h-.05],[r,0],[r-.04,0],[r-.04,h-.07],[0,h-.04]],64);M(g,b,glassIn,0,0,0,1).renderOrder=7;M(g,b,glass,0,0,0,1).renderOrder=9;M(g,b,edge,0,0,0,1).renderOrder=8;const t=M(g,tor(r-.02,.018),rim,0,h-.02,0,1);t.rotation.x=PI/2;t.renderOrder=10;const t2=M(g,tor(r,.014),rim,0,.01,0,1);t2.rotation.x=PI/2;return g};
  const pDish=(r,h,liq,fill)=>{const d=K.dish({r,h,liq,fill});const t=M(d.g,tor(r-.015,.018),rim,0,h,0,1);t.rotation.x=PI/2;return d};
  /* 곰팡이가 자란 식빵: 자리·크기는 draw.js MP */
  const crumbT=tex(canvas(768,768,(x,w)=>{x.fillStyle='#F2DFB6';x.fillRect(0,0,w,w);for(let i=0;i<1500;i++){const X=rnd(i,11)*w,Y=rnd(i,12)*w,r=1.5+Math.pow(rnd(i,13),3)*11;x.fillStyle=rnd(i,14)>.4?'rgba(196,152,86,.38)':'rgba(255,250,232,.6)';x.beginPath();x.ellipse(X,Y,r,r*(.5+rnd(i,15)*.5),rnd(i,16)*3,0,7);x.fill()}}));
  const crumbM=std('#FFFFFF',{map:crumbT,roughness:.95,bumpMap:crumbT,bumpScale:1.5}),crustM=std('#B57A38',{roughness:.8});crumbT.wrapS=crumbT.wrapT=T.RepeatWrapping;crumbT.repeat.set(.42,.42);crumbT.offset.set(.5,.5);
  const breadS=()=>{const s=new T.Shape();s.moveTo(-1.0,1.06);s.lineTo(1.0,1.06);s.quadraticCurveTo(1.13,1.06,1.13,.92);s.lineTo(1.1,-.3);s.quadraticCurveTo(1.36,-.5,1.3,-.78);s.quadraticCurveTo(1.2,-1.12,.6,-1.12);s.lineTo(-.6,-1.12);s.quadraticCurveTo(-1.2,-1.12,-1.3,-.78);s.quadraticCurveTo(-1.36,-.5,-1.1,-.3);s.lineTo(-1.13,.92);s.quadraticCurveTo(-1.13,1.06,-1.0,1.06);return s};
  const flipS=s=>new T.Shape(s.getPoints(14).map(p=>new T.Vector2(p.x,-p.y)));
  const hc=new T.Color(),hw=new T.Color('#FBFCF8');
  function bread(){const g=G(),b=flipS(breadS());M(g,ext(b,.3,.05),crustM);const c=new T.Shape(b.getPoints().map(p=>new T.Vector2(p.x*.935,p.y*.93)));M(g,ext(c,.05,.01),crumbM,0,.265,0);const Y=.315;
   MP.forEach((p,i)=>{const X=p[0]/100*1.18,Z=p[1]/100*1.18,r=p[2]/100*1.35;const d=decal(g,r*3,r*3,(x,w)=>{const c0=w/2,gr=x.createRadialGradient(c0,c0,w*.04,c0,c0,w*.5);gr.addColorStop(0,mixc(p[3],'#20302A',.35));gr.addColorStop(.42,p[3]);gr.addColorStop(.62,mixc(p[3],'#FFFFFF',.45));gr.addColorStop(.72,'rgba(246,248,242,.95)');gr.addColorStop(.86,'rgba(246,248,242,.4)');gr.addColorStop(1,'rgba(246,248,242,0)');x.fillStyle=gr;x.fillRect(0,0,w,w);for(let q=0;q<500;q++){const a=rnd(q,i+3)*6.283,e=Math.sqrt(rnd(q,i+4))*w*.42,X1=c0+Math.cos(a)*e,Y1=c0+Math.sin(a)*e;x.strokeStyle=rnd(q,i+5)>.35?'rgba(255,255,255,.5)':'rgba(52,66,56,.28)';x.lineWidth=1.4;x.beginPath();x.moveTo(X1,Y1);x.lineTo(X1+(rnd(q,i+6)-.5)*22,Y1+(rnd(q,i+7)-.5)*22);x.stroke()}},X,Y+.004,Z,{rx:-PI/2});d.renderOrder=1+i;
    const n=Math.round(40+r*r*1300),hm=new T.InstancedMesh(hairG,hairM,n),tm=new T.InstancedMesh(tipG,tipM,n),o=new T.Object3D(),v=new T.Vector3();for(let q=0;q<n;q++){const a=rnd(q,i+20)*6.283,e=Math.sqrt(rnd(q,i+21))*r*1.12,l=(.07+rnd(q,i+22)*.12)*(1.25-.55*e/r);o.position.set(X+Math.cos(a)*e,Y,Z+Math.sin(a)*e);o.rotation.set((rnd(q,i+23)-.5)*1.1,0,(rnd(q,i+24)-.5)*1.1);o.scale.set(1,l,1);o.updateMatrix();hm.setMatrixAt(q,o.matrix);hm.setColorAt(q,hc.set(p[3]).lerp(hw,cl((e/r-.35)*1.5)));v.set(0,1,0).applyMatrix4(o.matrix);o.position.copy(v);o.scale.setScalar(rnd(q,i+25)>.45&&e<r*.85?1:.001);o.updateMatrix();tm.setMatrixAt(q,o.matrix)}g.add(hm,tm)});
   return g}
  const hairG=(()=>{const c=new T.CylinderGeometry(.0035,.006,1,4,1,true);c.translate(0,.5,0);return c})(),hairM=std('#FFFFFF',{roughness:1}),tipG=new T.IcosahedronGeometry(.013,1),tipM=std('#3C4840',{roughness:.7});
  function moldDishG(){const g=G(),d=pDish(1.85,.52),b=bread();b.position.y=.07;b.scale.setScalar(.98);const l=pLid(1.93,.5);l.position.y=.13;g.add(d.g,b,l);return{g,l,b}}
  MK.mold=()=>{const g=G(),d=moldDishG(),L=lensG(1.36,.95),L2=lensG(.85,1.15);L.r=1.36;const pt=pointer(g,L,.85);g.add(d.g,L2.g);
   return{g,items:[{x:0,y:.3,z:0,w:1.5,h:1.15,pit:.9,n:'',bx:[3.4,.6,3.4,.3]}],noItems:s=>!!(s.fx||s.lens||s.mag),fit:s=>s.lens?{x:1.45,y:.35,z:.05,w:s.nr?3.85:4.4,h:1.88,pit:.85}:{x:0,y:.2,z:.05,w:2.4,h:1.62,pit:.85},
    pose(s,p){const f=s.fx;d.g.rotation.y=f==='be'?Math.sin(p*2*PI)*.28:0;const u=s.lens?(f==='bl'?sm(p,.05,.8):1):0,q=MP[1];L.pic(closeUp('c'));pt(s,[q[0]/100*1.18,.72,q[1]/100*1.18],[3.4,1.2,.72],u);L2.g.visible=!!s.mag;L2.pic(null);L2.g.position.set(1.1,1.25,.75);L2.g.rotation.x=-.85}}};

  /* ── 해캄 접시: 가닥 자리는 draw.js algaThreads와 같은 셈 ── */
  function algaG(){const L=[],add=(cx,cy,r,n,k)=>{for(let i=0;i<n;i++){const a=rnd(i,k)*3.1416,o=(rnd(i,k+1)-.5)*r*1.1,ca=Math.cos(a),sa=Math.sin(a),l=r*(.6+rnd(i,k+2)*.35),mx=cx-o*sa+(rnd(i,k+3)-.5)*44,my=cy+o*ca+(rnd(i,k+4)-.5)*44,y=.1+rnd(i,k+5)*.16,c=new T.Color(i%3?'#3F8F2C':'#66B03C');const wv=(q,t)=>{const w=(rnd(i,k+6+q)-.5)*26*Math.sin(Math.min(1,(1-Math.abs(t))*3)*PI/2+.3),X=cx-o*sa+ca*l*t-sa*w+(mx-cx+o*sa)*(1-t*t),Z=cy+o*ca+sa*l*t+ca*w+(my-cy-o*ca)*(1-t*t);return[X/100*1.12,y+.05*Math.sin(t*3+i),Z/100*1.12]};L.push([[-1,-.68,-.35,0,.35,.68,1].map((t,q)=>wv(q,t)),[c.r,c.g,c.b]])}};add(-20,-10,90,60,30);add(30,24,70,44,50);return strands(L,.012,26,4)}
  const alG=algaG(),alM=std('#FFFFFF',{vertexColors:true,roughness:.35,emissive:'#2C6A1C',emissiveIntensity:.18}),watM=tint('#BFE3EE',.5);
  function algaDishG(r){r=r||1.75;const g=G(),d=pDish(r,.42,watM,.62),a=M(g,alG,alM,0,.02,0);a.scale.setScalar(r/1.6);const u=M(g,cyl(r-.05,r-.05,.012,48),std('#F3F8F8',{roughness:.6}),0,.07,0,1);u.receiveShadow=true;g.add(d.g);return{g,a}}
  MK.alga=()=>{const g=G(),d=algaDishG(1.85),L=lensG(1.36,.95),L2=lensG(.85,1.15),ar=[arrow(g,[.9,.9,1.35],[-.1,.9,1.35],yel,.07),arrow(g,[-.1,.9,1.35],[.9,.9,1.35],yel,.07)];L.r=1.36;const pt=pointer(g,L,.85);g.add(d.g,L2.g);const sc0=1.85/1.6;
   return{g,items:[{x:0,y:.2,z:0,w:1.4,h:1.05,pit:.9,n:'',bx:[3.4,.6,3.4,.3]}],noItems:s=>!!(s.fx||s.lens||s.mag),fit:s=>s.lens?{x:1.45,y:.35,z:.05,w:s.nr?3.85:4.4,h:1.88,pit:.85}:{x:0,y:.15,z:.05,w:2.4,h:1.62,pit:.85},
    pose(s,p){const f=s.fx,w=f==='at'?Math.sin(p*PI*4)*Math.sin(p*PI):0;d.g.rotation.y=f==='ae'?Math.sin(p*2*PI)*.3:0;d.a.position.x=w*.16;d.a.scale.set(sc0*(1+w*.06),sc0,sc0*(1-w*.04));ar[0].visible=f==='at'&&w<0;ar[1].visible=f==='at'&&w>=0;
     const u=s.lens?(f==='al'?sm(p,.05,.8):1):0;L.pic(closeUp('a'));pt(s,[-.1,.5,-.06],[3.4,1.2,.72],u);L2.g.visible=!!s.mag;L2.pic(null);L2.g.position.set(1.0,1.2,.75);L2.g.rotation.x=-.85}}};

  /* ── 실체 현미경: 앞(+z)이 보는 쪽 ── */
  const wh=phy('#EDF0F2',{roughness:.3,clearcoat:.7}),gry=phy('#59687A',{roughness:.35,clearcoat:.5}),blk=phy('#1E252D',{roughness:.45,clearcoat:.4}),lensM=phy('#5C86B8',{roughness:.05,clearcoat:1,envMapIntensity:1.6,metalness:.3}),wobj=.43;
  function scopeG(){const g=G(),H=G(),tur=G(),kn=G(),lk=G(),A=.25;
   M(g,ext(rshape(2.1,2.95,.4),.34,.06),wh,0,.03,0);[[-.8,1.2],[.8,1.2],[-.8,-1.2],[.8,-1.2]].forEach(a=>M(g,cyl(.13,.13,.04,16),blk,a[0],.02,a[1]));
   M(g,cyl(.88,.9,.05,48),steel,0,.385,A);const sg=M(g,cyl(.8,.8,.03,48),phy('#FFFFFF',{roughness:.45,emissive:'#FFE9A0',emissiveIntensity:0}),0,.415,A);
   [-1,1].forEach(s=>{M(g,cyl(.05,.05,.1,14),steel,s*.62,.45,-.36);const c=M(g,box(.09,.018,.62),steel,s*.6,.5,-.08);c.rotation.set(.07,-s*.18,0)});
   lk.position.set(1.05,.22,.8);lk.rotation.z=-PI/2;g.add(lk);M(lk,knurl(.17,.16,16),blk);M(lk,cyl(.1,.1,.02,20),phy('#E8B93A',{roughness:.4}),0,.17,0);
   M(g,cyl(.24,.27,.16,30),gry,0,.45,-1.12);M(g,cyl(.13,.13,4.1,28),steel,0,2.4,-1.12);M(g,sph(.14,18),blk,0,4.46,-1.12);
   const bl=M(g,ext(rshape(.66,.72,.1),1.0,.04),gry,0,2.3,-1.08);kn.position.set(0,2.8,-1.08);g.add(kn);[-1,1].forEach(s=>{const c=M(kn,cyl(.09,.09,.24,16),steel,s*.42,0,0);c.rotation.z=PI/2;const k=M(kn,knurl(.33,.22,22),blk,s*.48,0,0);k.rotation.z=-s*PI/2;const e=M(kn,cyl(.2,.2,.02,24),gry,s*.71,0,0);e.rotation.z=PI/2;const m=M(kn,box(.02,.12,.05),std('#FFFFFF'),s*.722,.12,0)});
   g.add(H);M(H,box(.36,2.7,.12),steel,0,3.05,-.68);M(H,ext(rshape(.6,.78,.08),.46,.04),wh,0,2.95,-.3);
   M(H,lat([[0,2.74],[.6,2.74],[.64,2.78],[.66,3.3],[.72,3.42],[.72,3.5],[0,3.5]],48),wh,0,0,A);M(H,cyl(.668,.668,.05,48),gry,0,2.92,A);
   M(H,ext(rshape(1.42,1.12,.36),.52,.1),wh,0,3.42,A+.02);
   [-1,1].forEach(s=>{const q=G();q.position.set(s*.36,3.72,A+.3);q.rotation.set(.8,0,s*.05);H.add(q);M(q,lat([[0,0],[.25,0],[.25,.42],[.21,.47],[.21,.95],[0,.95]],32),wh);const z=M(q,knurl(.25,.13,24),gry,0,.78,0);M(q,lat([[0,.94],[.23,.94],[.235,1.2],[.27,1.3],[.27,1.4],[.2,1.42],[.18,1.36],[0,1.36]],32),blk);const ln=M(q,new T.CircleGeometry(.185,28),lensM,0,1.372,0,1);ln.rotation.x=-PI/2});
   tur.position.set(0,2.5,A);H.add(tur);M(tur,knurl(.6,.23,40),gry);M(tur,cyl(.5,.5,.03,36),steel,0,-.01,0);for(let i=0;i<3;i++){const a=i/3*2*PI+1;const m=M(tur,box(.05,.14,.03),std('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.3}),Math.sin(a)*.6,.115,Math.cos(a)*.6);m.rotation.y=a}
   M(H,lat([[0,2.02],[.24,2.02],[.27,2.05],[.27,2.2],[.33,2.3],[.33,2.5],[0,2.5]],36),blk,0,0,A);M(H,cyl(.274,.274,.03,32),phy('#D8483C',{roughness:.4}),0,2.16,A);const ol=M(H,new T.CircleGeometry(.2,28),lensM,0,2.015,A,1);ol.rotation.x=PI/2;
   const cone=M(g,new T.CylinderGeometry(.34,.72,1,36,1,true),new T.MeshBasicMaterial({color:'#FFE9A0',transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,toneMapped:false}),0,.93,A,1);cone.renderOrder=8;
   contact(g,.05,0,3.6,4.4,.7);
   return{g,H,tur,kn,lk,light(v){sg.material.emissiveIntensity=v*1.3;cone.visible=v>.05;cone.material.opacity=.2*v}}}
  /* 받침 유리(테이프 표본) · 영구 표본 */
  const slM=phy('#CBE7F3',{transparent:true,opacity:.55,roughness:.05,clearcoat:1,envMapIntensity:1.4});
  const fleckT=tex(canvas(420,140,(x,w,h)=>{for(let i=0;i<150;i++){x.strokeStyle=['rgba(150,104,60,.85)','rgba(190,146,98,.8)','rgba(120,80,44,.7)'][i%3];x.lineWidth=2+rnd(i,64)*2;x.lineCap='round';const X=w*.05+rnd(i,60)*w*.9,Y=h*.08+rnd(i,61)*h*.84,a=rnd(i,63)*6.28,l=6+rnd(i,62)*20;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*l*.6+5,Y+Math.sin(a)*l*.6-4,X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()}}));
  const tpM=phy('#F7EFC9',{transparent:true,opacity:.5,roughness:.12,clearcoat:1,side:T.DoubleSide,depthWrite:false});
  function glassSlide(w,d){const g=G();const m=M(g,box(w,.045,d),slM,0,.03,0);const e=std('#8FC3D8',{roughness:.2});[[0,d/2,w,.012],[0,-d/2,w,.012],[-w/2,0,.012,d],[w/2,0,.012,d]].forEach(a=>M(g,box(a[2],.047,a[3]),e,a[0],.03,a[1],1));return g}
  function smpM(){const g=glassSlide(1.5,.52);const t=M(g,box(.62,.012,.36),tpM,0,.062,0,1);t.renderOrder=3;const f=M(g,new T.PlaneGeometry(.58,.32),new T.MeshStandardMaterial({map:fleckT,transparent:true,depthWrite:false}),0,.07,0,1);f.rotation.x=-PI/2;f.renderOrder=4;return g}
  const stainT=tex(canvas(256,256,(x,w)=>{x.beginPath();x.arc(128,128,122,0,7);x.fillStyle='rgba(243,214,228,.75)';x.fill();for(let i=0;i<46;i++){x.save();x.translate(128+(rnd(i,1)-.5)*180,128+(rnd(i,2)-.5)*180);x.rotate(rnd(i,3)*3);x.fillStyle='rgba(190,90,140,.9)';x.beginPath();x.ellipse(0,0,5,2.2,0,0,7);x.fill();x.restore()}}));
  function paraSl(){const g=glassSlide(2.4,.8);M(g,box(.62,.012,.74),std('#F5E6A8',{roughness:.8}),-.84,.06,0);decal(g,.5,.56,(x,w,h)=>{x.strokeStyle='#A98E3E';x.lineWidth=w*.05;x.lineCap='round';[.22,.45,.68].forEach((y,i)=>{x.beginPath();x.moveTo(w*.12,h*y);x.lineTo(w*(i===1?.7:.86),h*y);x.stroke()})},-.84,.069,0,{rx:-PI/2});M(g,box(.7,.02,.7),phy('#E4F3F9',{transparent:true,opacity:.6,roughness:.04,clearcoat:1}),.34,.063,0,1);const s=M(g,new T.PlaneGeometry(.46,.46),new T.MeshStandardMaterial({map:stainT,transparent:true}),.34,.076,0,1);s.rotation.x=-PI/2;s.renderOrder=3;return g}
  MK.pslide=()=>{const g=G(),s=paraSl();s.scale.setScalar(1.35);g.add(s);contact(g,0,.03,4,1.7,.4);return{g,fit:()=>({x:0,y:0,z:0,w:2,h:1.2,pit:.8})}};
  /* 접안렌즈 시야(둥근 창) */
  function eyeView(r){const g=G(),m=M(g,new T.CircleGeometry(r,72),new T.MeshBasicMaterial({color:'#FFFFFF',toneMapped:false}),0,0,0,1);const b=M(g,lat([[r-.02,0],[r-.02,.07],[r+.05,.16],[r+.17,.16],[r+.2,.1],[r+.2,-.1],[r-.02,-.1]],72),blk);b.rotation.x=PI/2;const t=M(g,tor(r+.185,.018),steel,0,0,.13,1);return{g,set(k,b2){const t=viewT(k,0,b2);if(m.material.map!==t){m.material.map=t;m.material.needsUpdate=true}}}}
  const RY=-.68,rot=(x,y,z)=>{const c=Math.cos(RY),s=Math.sin(RY);return[x*c+z*s,y,-x*s+z*c]};
  const PT={eye:[0,4.45,1.2,.72,.5,'접안렌즈'],turn:[0,2.62,.25,.74,.34,'회전판'],obj:[0,2.24,.25,.46,.36,'대물렌즈'],focus:[.6,2.8,-1.08,.48,.48,'초점 조절 나사'],light:[1.1,.24,.8,.34,.32,'조명 조절 나사'],stage:[0,.42,.25,1.02,.42,'재물대']};
  MK.scope=()=>{const g=G(),S=scopeG(),sm1=smpM(),dm=moldDishG(),V=eyeView(1.42),q=qSign(g,2.5,2.9,0,1.1),mk=G(),mt=tag(g,'접안렌즈',0,0,1.7,0),t10=tag(g,'접안렌즈 10배',0,0,1.75,0),t4=tag(g,'대물렌즈 4배',0,0,1.7,0),tv=tag(g,'접안렌즈로 본 모습',0,0,2.3,0),tl=tag(g,'옆에서 보며',0,0,1.5,0),side=G(),X0=-1.0;
   S.g.rotation.y=RY;S.g.position.x=X0;g.add(S.g,V.g,mk,side);S.g.add(sm1,dm.g);dm.g.scale.setScalar(.42);
   for(let i=0;i<14;i++){const a=M(mk,new T.TorusGeometry(1,.045,8,8,.29),redM,0,0,0,1);a.rotation.z=i/14*2*PI;a.renderOrder=30}
   const aD=arrow(g,[-3.0,3.6,.2],[-3.0,2.5,.2],yel,.075),aL=arrow(g,[-3.6,.62,1.2],[-2.35,.62,.75],yel,.055),aU=arrow(g,[-3.0,2.5,.2],[-3.0,3.6,.2],yel,.075),aB=arrow(g,[-3.0,3.6,.2],[-3.0,2.5,.2],'#F0445F',.075),e=rot(0,5.15,2.05),aE=arrow(g,[X0+e[0]-.45,e[1]+.45,e[2]+.3],[X0+e[0]+.05,e[1]-.05,e[2]-.15],yel,.055);
   const bw=mush();bw.scale.setScalar(.85);bw.position.set(3.7,0,.1);const dd=moldDishG();dd.g.scale.setScalar(.8);dd.g.position.set(-4.3,0,.3);side.add(bw,dd.g);
   const xf=(k,dy)=>{const a=PT[k],r=rot(a[0],a[1]+(dy||0),a[2]);r[0]+=X0;return r};
   return{g,items:Object.keys(PT).map(k=>{const a=PT[k],r=xf(k);return{x:r[0],y:r[1],z:r[2],w:1.2,h:.95,pit:k==='stage'?.4:.2,n:a[5],bx:[a[3]*1.5,a[4]*1.6,1.0,a[1]]}}),noItems:s=>!!(s.fx||s.smp||s.q&&s.nq),
    fit:s=>s.mark?/light|stage/.test(s.mark)?{x:s.nr?-.4:-1.1,y:.62,z:0,w:s.nr?3.75:2.7,h:1.5,pit:.34}:{x:s.nr?-.4:-1.1,y:s.mark==='eye'?3.75:3.0,z:0,w:s.nr?3.6:2.7,h:s.mark==='eye'?1.75:2.2,pit:.2}:s.smp?s.nr?{x:s.view?.12:s.lab?-.35:.35,y:2.65,z:0,w:s.view?5.15:s.lab?4.65:3.75,h:2.95,pit:.16}:s.op==='bad'||s.op==='up'&&!s.down?{x:.35,y:2.75,z:0,w:4.6,h:3.35,pit:.16}:{x:.35,y:2.42,z:0,w:4.6,h:2.95,pit:.16}:{x:0,y:2.42,z:0,w:3.4,h:2.95,pit:.18},
    pose(s,p){const o=s.op||'',f=s.fx?p:1,DN=s.smp==='c'?-1.2:-1.38,hy=(d,h)=>d?DN+.115*h:0;let y=hy(s.down,s.h||0);if(o==='down')y=DN*ease(f)*(f<1?1:1);if(o==='up')y=hy(1,s.h-1)+(hy(1,s.h)-hy(1,s.h-1))*ease(f);if(o==='bad')y-=Math.sin(f*PI)*.14*(s.down?.35:1);
     S.H.position.y=y;S.tur.rotation.y=o==='low'?ease(f)*2*PI/3*2:0;S.kn.rotation.x=/down|up|bad/.test(o)?(o==='up'?-1:1)*f*(o==='down'?7:2.5):0;S.lk.rotation.x=o==='light'?f*2.4:0;S.light(s.light?(o==='light'?sm(f,.3,.9):1):0);
     const pu=s.put?(o==='put'?ease(f):1):0;sm1.visible=!!s.put&&s.smp==='m';dm.g.visible=!!s.put&&s.smp==='c';[sm1,dm.g].forEach(m=>m.position.set((1-pu)*2.6,wobj+Math.sin(pu*PI)*.5+(1-pu)*.4,.25+(1-pu)*1.2));sm1.rotation.y=.0;
     mk.visible=!!s.mark;if(s.mark){const a=PT[s.mark],r=xf(s.mark);mk.position.set(r[0],r[1],r[2]);mk.scale.set(a[3],a[4]*1.25,1);setTag(mt,a[5]);mt.position.set(r[0]+a[3]+1.15+(s.mark==='stage'?.2:0),r[1]+(s.mark==='light'?.1:s.mark==='turn'?.12:0),r[2]+.6)}mt.visible=!!s.mark;
     t10.visible=t4.visible=!!s.lab;t10.position.set(X0-2.85,4.35+y*.6,.6);t4.position.set(X0-2.35,2.28+y*.85+(s.down?.38:0),.6);
     const vw=!!s.view;V.g.visible=tv.visible=vw&&!(o==='up'&&s.h===1&&f<.25);if(vw){const h=o==='up'&&f<.5?s.h-1:s.h;V.set(s.smp,Math.min(3,Math.abs(h-FOCUS)))}V.g.position.set(3.15,2.95,.3);V.g.rotation.x=-.12;tv.position.set(3.15,.95,.7);
     q.visible=!!s.q;q.position.set(s.q&&s.nr?1.7:2.4,3.0,0);side.visible=!!s.side;
     aD.visible=o==='down';aL.visible=tl.visible=o==='down';tl.position.set(-3.75,.98,1.2);if(s.nl)tl.visible=false;aU.visible=o==='up';aB.visible=o==='bad';aE.visible=o==='up'||o==='bad';aE.position.y=e[1]+.45+y}}};

  /* ── 표본 만들기: 버섯 겉면에 테이프 → 떼기 → 받침 유리 ── */
  function roll(){const g=G();M(g,lat([[.34,0],[.34,.42],[.4,.42],[.4,0],[.34,0]],44),phy('#4C8FD0',{roughness:.35,clearcoat:.5,side:T.DoubleSide}),0,.01,0);M(g,lat([[.4,.02],[.7,.02],[.72,.04],[.72,.38],[.7,.4],[.4,.4]],56),phy('#EBDDA6',{roughness:.18,clearcoat:1,transparent:true,opacity:.92}),0,.01,0);for(let i=0;i<5;i++){const t=M(g,tor(.45+i*.06,.006),std('#CDBB7C'),0,.415,0,1);t.rotation.x=PI/2}contact(g,.03,.03,2,1.8,.55);return g}
  MK.slide=()=>{const g=G(),m=mush(),r=roll(),sl=glassSlide(2.7,.9),sc0=.82,PL=new T.PlaneGeometry(1.5,.48,24,1);PL.rotateX(-PI/2);PL.attributes.position.usage=T.DynamicDrawUsage;const st=G(),t=M(st,PL,tpM,0,0,0,1),f=M(st,PL,new T.MeshStandardMaterial({map:fleckT,transparent:true,depthWrite:false,side:T.DoubleSide}),0,-.006,0,1);t.renderOrder=6;f.renderOrder=7;
   m.scale.setScalar(sc0);m.position.set(-2.35,0,0);r.position.set(.25,0,-.95);sl.position.set(2.45,0,.45);const sh=contact(g,2.45,.48,3.3,1.4,.32);g.add(m,r,sl,st);const tl=M(g,tube([[.93,.25,-.8],[1.15,.24,-.75],[1.4,.16,-.68],[1.6,.06,-.6]],.01,14),tpM,0,0,0,1);tl.visible=false;const TY=(SH+CH2)*sc0+.02,x0=PL.attributes.position.array.slice();
   const ar=arrow(g,[-3.55,2.0,.4],[-3.55,2.75,.4],yel,.07);
   const bend=k=>{const a=PL.attributes.position;for(let i=0;i<a.count;i++){const X=x0[i*3],Z=x0[i*3+2];a.setY(i,k*(capY(Math.hypot(X,Z)/sc0)-CH2)*sc0)}a.needsUpdate=true;PL.computeVertexNormals()};
   return{g,items:[{x:-2.35,y:1.5,z:0,w:1.5,h:1.0,pit:.5,n:'표고버섯',bx:[2.5,2,2.5,1]},{x:.25,y:.2,z:-.95,w:1,h:.7,pit:.6,n:'셀로판테이프',bx:[1.5,.5,1.5,.25]},{x:2.45,y:.05,z:.45,w:1.6,h:.7,pit:.8,n:'받침 유리',bx:[2.8,.3,1.1,.1]}],noItems:s=>!!s.fx,fit:s=>({x:.0,y:1.1,z:0,w:s.nr?4.1:4.6,h:1.95,pit:.5}),
    pose(s,p){const q=s.fx?p:1,n=s.sn;st.visible=n>0;const A=[-2.35,TY,0],U=[-1.95,TY+.42,.75],B=[2.45,.075,.45],R0=[.5,1.1,-.9];let a=A,b=1,rz=0;ar.visible=n===2&&!!s.fx&&q<.95;
     if(n===1){const u=ease(q);a=[R0[0]+(A[0]-R0[0])*u,R0[1]+(A[1]-R0[1])*u+Math.sin(u*PI)*.8,R0[2]+(A[2]-R0[2])*u];b=sm(q,.65,1)}else if(n===2){const u=ease(q);a=A.map((v,i)=>v+(U[i]-v)*u);b=1-sm(q,.05,.5);rz=Math.sin(u*PI)*.25}else if(n>=3){const u=sm(q,0,.95);a=U.map((v,i)=>v+(B[i]-v)*u);a[1]+=Math.sin(u*PI)*.5;b=0}
     st.position.set(...a);st.rotation.set(n===2?ease(q)*.75:n===3?(1-sm(q,0,.8))*.75:0,0,rz);f.visible=n>=2;bend(b);st.scale.setScalar(1)}}};

  /* ── 디지털 현미경 · 거치대 · 스마트 기기 ── */
  function digi(){const g=G(),w=G();M(g,lat([[0,.98],[.14,.97],[.24,.9],[.29,.78],[.29,-.1],[.27,-.16],[.27,-.5],[.24,-.62],[.2,-.72],[.2,-.9],[.16,-.9],[.16,-.8],[0,-.8]],40),wh);M(g,cyl(.295,.295,.03,40),gry,0,.5,0);g.add(w);w.position.y=-.36;M(w,knurl(.33,.24,30),gry);const mk=M(w,box(.05,.2,.02),std('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.3}),0,.12,.33);
   M(g,cyl(.045,.045,.02,18),phy('#3E88D8',{roughness:.3,emissive:'#3E88D8',emissiveIntensity:.5}),0,.3,.285).rotation.x=PI/2;const ln=M(g,new T.CircleGeometry(.1,24),lensM,0,-.805,0,1);ln.rotation.x=PI/2;for(let i=0;i<8;i++){const a=i/8*2*PI;M(g,sph(.022,8),std('#FFFDF0',{emissive:'#FFF6D0',emissiveIntensity:1}),Math.cos(a)*.18,-.9,Math.sin(a)*.18,1)}M(g,cyl(.07,.09,.16,18),blk,0,1.03,0);return{g,w}}
  function stand(){const g=G();M(g,ext(rshape(2.3,1.9,.22),.13,.03),phy('#D3DAE0',{roughness:.35,clearcoat:.4}),0,0,.1);M(g,cyl(.72,.72,.02,40),phy('#F5F7F8',{roughness:.5}),0,.135,.2);M(g,cyl(.15,.17,.14,24),gry,0,.2,-.68);M(g,cyl(.07,.07,3.1,22),steel,0,1.65,-.68);M(g,ext(rshape(.34,.34,.06),.34,.02),gry,0,2.05,-.68);const k=M(g,knurl(.12,.12,14),blk,.17,2.22,-.68);k.rotation.z=-PI/2;const c=M(g,cyl(.06,.06,.62,16),steel,0,2.22,-.3);c.rotation.x=PI/2;const r=M(g,lat([[.3,-.09],[.37,-.09],[.37,.09],[.3,.09],[.3,-.09]],40),gry,0,2.22,.2);contact(g,0,.1,3.4,2.9,.6);return g}
  const SCW=1088,SCH=768;
  function tablet(){const g=G(),b=G(),W2=3.9,H2=2.86;g.add(b);b.position.set(0,1.78,0);b.rotation.x=PI/2-.16;M(b,ext(rshape(W2,H2,.2),.13,.04),blk);const cs=canvas(SCW,SCH,()=>{}),ct=tex(cs),pn=M(b,new T.PlaneGeometry(W2*.915,W2*.915*SCH/SCW),new T.MeshBasicMaterial({map:ct,toneMapped:false}),0,.134,0,1);pn.rotation.x=-PI/2;let key='';
   const ft=phy('#9AA6B2',{roughness:.4});M(g,ext(rshape(2.2,1.5,.15),.09,.02),ft,0,0,-.35);const lg=M(g,box(.9,2.2,.09),ft,0,1.0,-.62);lg.rotation.x=-.32;M(g,box(2.0,.2,.14),ft,0,.22,.32);contact(g,0,-.1,5,2.6,.6);
   return{g,set(app,k,lv,bl){const id=[app,k,lv,bl].join();if(id===key)return;key=id;const x=cs.getContext('2d'),w=SCW,h=SCH;if(!app){const q=x.createLinearGradient(0,0,w,h);q.addColorStop(0,'#1C2733');q.addColorStop(.5,'#0F1720');q.addColorStop(1,'#0B1118');x.fillStyle=q;x.fillRect(0,0,w,h);ct.needsUpdate=true;return}
     x.fillStyle='#F4F6F8';x.fillRect(0,0,w,h);x.fillStyle='#2F68B0';x.fillRect(0,0,w,88);x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(w-64,44,24,0,7);x.fill();if(lv){x.drawImage(viewC(k,lv,bl),32,112,1024,624);x.fillStyle='rgba(255,255,255,.94)';const t=DZOOM[lv-1]+'배';x.font='800 66px '+FF;const tw=x.measureText(t).width+44;x.fillRect(48,128,tw,92);x.strokeStyle='#8FA0AE';x.lineWidth=4;x.strokeRect(48,128,tw,92);x.fillStyle='#141A26';x.textBaseline='middle';x.textAlign='left';x.fillText(t,70,177)}
     else{x.fillStyle='#C9CFD5';x.fillRect(32,112,1024,624);x.strokeStyle='#9AA6B2';x.lineWidth=7;x.beginPath();x.moveTo(544,190);x.lineTo(544,658);x.moveTo(190,424);x.lineTo(898,424);x.stroke()}ct.needsUpdate=true}}}
  MK.dig=()=>{const g=G(),S=stand(),D=digi(),TBL=tablet(),al=algaDishG(1.75),ps=paraSl(),X=-2.15,q=qSign(g,2.25,1.9,.6,1.3);S.position.x=X;TBL.g.position.set(2.2,0,.1);al.g.scale.setScalar(.36);ps.scale.setScalar(.62);g.add(S,D.g,TBL.g,al.g,ps);
   const cg=tube([[X,2.98,.2],[X+.05,3.35,.2],[X+.55,3.55,.1],[X+1.25,3.1,.1],[X+1.75,2.1,.1],[X+2.05,1.35,.25],[X+2.32,1.12,.38],[X+2.5,1.1,.36]],.04,90),cb=M(g,cg,blk),n0=cg.index.count,pl=M(g,box(.2,.13,.1),gry,X+2.4,1.1,.38);
   const mv=G();g.add(mv);mv.position.set(X,1.62,.2);const at2=M(mv,new T.TorusGeometry(.62,.04,10,40,PI*1.1),yM,0,0,0,1);at2.rotation.set(PI/2,0,-.3);const hd=M(mv,cyl(0,.12,.24,20),yM,0,0,0,1);{const a=PI*1.1-.0;hd.position.set(Math.cos(a-.3)*.62,0,Math.sin(a-.3)*.62);hd.rotation.set(0,-(a-.3),0);hd.rotation.order='YXZ';hd.rotation.x=PI/2}
   return{g,items:[{x:X,y:1.7,z:.1,w:1.3,h:1.45,pit:.2,n:'디지털 현미경',bx:[1.2,3,1.4,1.6]},{x:2.2,y:1.75,z:.1,w:2.1,h:1.4,pit:.1,n:'스마트 기기',bx:[3.9,2.9,.6,1.75]}],noItems:s=>!!s.fx,fit:s=>s.on||s.fx?{x:.1,y:1.8,z:0,w:s.nr?4.3:4.8,h:2.05,pit:.17}:{x:-.8,y:1.75,z:0,w:s.nr?5.7:5.4,h:2.05,pit:.17},
    pose(s,p){const f=s.fx,on=s.on?(f==='su1'?ease(p):1):0,tch=/touch$/.test(f||'')?Math.sin(p*PI)*.24:0;D.g.position.set(X-2.25*(1-on)+Math.sin(on*PI)*.0,2.08*on+.31*(1-on)+Math.sin(on*PI)*1.4-tch,.2+.45*(1-on));D.g.rotation.set(0,0,(1-on)*PI/2);
     const c=s.cb?(f==='su2'?ease(p):1):0;cb.visible=c>.01;cg.setDrawRange(0,Math.floor(n0*c/6)*6);cb.position.y=-tch*.4;pl.visible=c>.98;
     const wh2=s.wh&&s.fx;D.w.rotation.y=wh2?ease(p)*4:0;mv.visible=!!wh2;mv.rotation.y=wh2?ease(p)*1.2:0;
     const f0=/^[zp]0$/.test(f||'')?ease(p):1;al.g.visible=s.smp==='alga';ps.visible=s.smp==='para';[al.g,ps].forEach(o=>o.position.set(X+(1-f0)*1.9,.145+Math.sin(f0*PI)*.35*(f0<1?1:0),.2+(1-f0)*1.5));
     const chg=wh2&&p<.5;TBL.set(s.app&&!(f==='su3'&&p<.45)?1:0,s.smp||'',s.lv?(chg?s.lv-1:s.lv):0,wh2&&p<1&&!(chg&&s.lv===1)?1:0);q.visible=!!s.q}}};
  /* 결론·결과 한 장: 크게 본 모습 */
  function board(k){const g=G();if(k==='m'||k==='c'){const v=eyeView(1.4);v.set(k,0);g.add(v.g);return g}const w=3.0,h=1.83;const b=M(g,box(w+.16,h+.16,.1),blk,0,0,-.06);M(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:viewT(k,3,0),toneMapped:false}),0,0,.001,1);return g}
  const BN={m:'버섯 표본',c:'곰팡이',alga:'해캄',para:'짚신벌레'};
  MK.two=()=>{const g=G(),O={},TG={};return{g,fit:s=>s.a==='m'?{x:0,y:1.72,z:0,w:3.6,h:1.95,pit:.05}:{x:0,y:1.45,z:0,w:3.7,h:1.55,pit:.05},pose(s){['m','c','alga','para'].forEach(k=>{const on=s.a===k||s.b===k;if(on&&!O[k]){O[k]=board(k);g.add(O[k]);TG[k]=tag(g,BN[k],0,0,1.6,0)}if(O[k]){O[k].visible=TG[k].visible=on;const x=s.a===k?-1.8:1.8,rd=s.a==='m';O[k].position.set(x,rd?1.95:1.62,0);TG[k].position.set(x,rd?.16:.4,.3)}})}}};
  MK.one=()=>{const g=G(),O={};return{g,fit:()=>({x:0,y:0,z:0,w:1.6,h:1.6,pit:0}),pose(s){if(!O[s.a]){O[s.a]=board(s.a);g.add(O[s.a])}for(const k in O)O[k].visible=k===s.a}}};

  /* ── 실험복 · 보안경 · 마스크 · 실험용 장갑 ── */
  const mkM=phy('#CFE3F2',{roughness:.8,side:T.DoubleSide});
  function mask(){const g=G(),a=new T.PlaneGeometry(1.5,.95,40,30),p=a.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),c=1-Math.pow(Math.abs(x)/.82,2.4),f=((y+.475)/.95*4)%1,pl=Math.abs(y)<.4?(f<.85?f*.05:(1-f)*.28):0;p.setXYZ(i,x*(1-.05*Math.abs(y)),y*(.9+.1*c),.34*c*(1-.5*Math.pow(Math.abs(y)/.55,2))+pl*c)}a.computeVertexNormals();const m=M(g,a,mkM);m.rotation.x=-PI/2;
   const e=std('#F4F8FB',{roughness:.7});[-1,1].forEach(s=>M(g,tube([[s*.74,.04,-.42],[s*1.02,.05,-.42],[s*1.18,.05,0],[s*1.02,.05,.42],[s*.74,.04,.42]],.026,30),e));contact(g,0,.02,2.5,1.6,.5);return g}
  const gearN=names=>{const g=G(),n=names.length,X=names.map((_,i)=>(i-(n-1)/2)*2.65),bx=K.carton(g,'실험 안전 용품'),O=names.map(t=>{const o=G();if(t==='실험복'){const c=K.foldCoat();c.scale.setScalar(1.1);o.add(c)}else if(t==='보안경'){const c=K.goggles();c.position.set(0,.3,.35);c.rotation.x=-.16;o.add(c);contact(o,0,.0,2.3,1,.5)}else if(t==='마스크'){const c=mask();c.scale.setScalar(1.05);o.add(c)}else{[1,-1].forEach(s=>{const c=K.glove(s);c.rotation.set(-PI/2,0,-s*.08);c.position.set(s*.5,.1,.35);o.add(c)});contact(o,0,.2,2.2,2,.45)}g.add(o);return o}),tg=names.map((t,i)=>tag(g,t,X[i],1.72,t.length>4?1.75:1.45,-.8));
   return{g,items:names.map((t,i)=>({x:X[i],y:.2,z:0,w:1.35,h:1.35,pit:.8,n:t,bx:[2.2,.7,2.2,.3]})),noItems:s=>!s.on,fit:s=>s.on?{x:0,y:.1,z:.3,w:n*1.36,h:1.8,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},pose(s,p){const q=s.on?(s.fx?p:1):0;bx.visible=!s.on;O.forEach((o,i)=>{const u=sm(q,i/n*.62,i/n*.62+.38);o.visible=u>.02;tg[i].visible=u>.05;o.position.set(s.sq?(i%2-.5)*2.6:X[i],(1-ease(u))*2.2,s.sq?(i<2?-1.35:1.0):0);o.scale.setScalar(.6+.4*ease(u))})}}};
  MK.gear4=()=>gearN(['마스크','보안경','실험용 장갑','실험복']);MK.gear2=()=>gearN(['실험복','실험용 장갑']);

  const ITEM={mush(g){const m=mush();m.scale.setScalar(.62);g.add(m)},dish(g){const d=moldDishG();d.g.scale.setScalar(.55);g.add(d.g)},lens(g){const l=lensG(.62,.95);l.pic(null);l.g.rotation.set(-PI/2+.12,0,0);l.g.position.set(-.2,.16,-.3);g.add(l.g);contact(g,-.1,-.1,1.9,1.9,.45)},
   mask(g){const m=mask();m.scale.setScalar(.72);m.position.set(-.1,0,.5);g.add(m);const c=K.goggles();c.scale.setScalar(.85);c.position.set(.05,.3,-.35);c.rotation.x=-.16;g.add(c);contact(g,0,-.6,2,.8,.45)},
   coat(g){const c=K.foldCoat();c.scale.setScalar(.88);g.add(c)},glove(g){[1,-1].forEach(s=>{const o=K.glove(s);o.rotation.set(-PI/2,0,-s*.08);o.position.set(s*.5,.1,.3);g.add(o)});contact(g,0,.15,2.1,1.9,.45)},
   scope(g){const s=scopeG();s.light(0);s.g.rotation.y=RY;s.g.scale.setScalar(.42);g.add(s.g)},tape(g){const r=roll();r.scale.setScalar(1.15);g.add(r)},slide(g){const s=glassSlide(2,.7);s.rotation.y=.25;g.add(s);contact(g,0,.03,2.6,1.2,.35)},
   alga(g){const d=algaDishG(1.75);d.g.scale.setScalar(.56);g.add(d.g)},para(g){const s=paraSl();s.scale.setScalar(.85);s.rotation.y=.2;g.add(s);contact(g,0,.03,2.6,1.2,.35)},
   dscope(g){const d=digi();d.g.rotation.set(0,.0,PI/2);d.g.position.set(0,.36,.1);d.g.scale.setScalar(1.05);const h=G();h.rotation.y=.35;h.add(d.g);g.add(h);contact(g,0,.1,2.4,1.1,.5)},stand(g){const s=stand();s.scale.setScalar(.56);s.rotation.y=-.35;g.add(s)},tablet(g){const t=tablet();t.set(0);t.g.scale.setScalar(.5);g.add(t.g)}};
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]||null,sheet,make}})();
