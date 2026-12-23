/* ───────── 입체 실험대: 기후변화와 우리 생활(해수면 상승 모형실험) ─────────
   값·차례는 data.js·draw.js·lab.js 그대로(물 높이 LVL, 상자 TK, 자갈 비탈 GX·GS, 모형 자리 ISL·HSE·TRE를 100분의 1로 옮김), 물체의 모양과 움직임만 여기서 그림.
   공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md). 손으로 하는 일은 컵·유성펜의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const X=x=>(x-(TK.x0+TK.x1)/2)/100,Y=y=>(TK.bot-y)/100,LV3=LVL.map(Y);
 const rg=o=>Object.assign({k:'rig',g:1,i:1,h:1,lv:0,mk:1,fx:''},o);
 const NEAR={x:-.55,y:.9,z:.2,w:3.1,h:1.2,pit:.24};
 function live(){const r=R(),s=curStep(),id=s.id,f=fxi(),nr=narrow()?1:0;
  if(s.k==='concl')return rg({lv:3,mk:4,nl:1,f:nr?{x:0,y:1.1,z:0,w:4.7,h:1.6,pit:.3}:{x:6.1,y:1.05,z:0,w:10.7,h:1.75,pit:.3}});
  if(id==='tools')return{k:'tools1',on:r.done.tools||f==='tools'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0;
  if(id==='gear')return{k:'gear2',on,fx:f};
  if(id==='gravel')return rg({g:on,i:0,h:0,lv:-1,mk:0,fx:f});
  if(id==='island')return rg({i:on,h:0,lv:on?0:-1,from:f?-1:null,mk:0,cup:on&&!f?'empty':'full',fx:f});
  if(id==='mark0')return rg({h:0,mk:on?1:0,pen:on&&!f?0:1,fx:f});
  if(id==='house')return rg({h:on,fx:f});
  if(id==='pour'){const P=pourState(),nr1=stv('pc')>0&&stv('pc')===stv('pk')&&!f&&!rowDone('cup'+stv('pc')),c=/^c\d$/.test(f),k=/^k\d$/.test(f),pc=stv('pc'),pk=stv('pk');
   return rg({lv:P.level,from:c?P.from:null,mk:P.marks,cup:nr1?'':c||(pc===pk&&pc<3)?'full':'empty',nl:nr1?1:0,pen:k||pc>pk?1:0,head:!c&&!k&&pc>0?'부은 물: '+CUPN[pc]:'',f:nr1?NEAR:null,fx:c||k?f:'',keep:1})}
  if(id==='land'){const c=UI.mq.cur,a=c==='v0',b=c==='v3';return rg({lv:a?0:3,mk:4,dry:a||b?1:0,head:a?'처음 모습':b?'세 컵 부은 뒤 모습':'세 컵 부은 뒤',f:{x:.35,y:.85,z:.1,w:5.4,h:1.8,pit:.6},fx:a||b?f:''})}
  if(id==='real'){const c=UI.mq.cur,q=RNAME[c]?c:'';return rg({lv:3,mk:4,ring:q,head:q?RNAME[q]:'',fx:f&&f===q?f:'',keep:1})}
  return rg({cup:'full'})}
 const home=()=>rg({cup:'full',nl:1,ar:2,f:{x:-.35,y:1.05,z:0,w:4.85,h:1.75,pit:.3}});
 const INTRO={gravel:()=>rg({i:0,h:0,lv:-1,mk:0,f:{x:.6,y:.95,z:0,w:3.6,h:2.1,pit:.38}}),island:()=>rg({h:0,f:{x:-1.2,y:.95,z:0,w:3,h:1.9,pit:.32}}),house:()=>rg({f:{x:.7,y:.75,z:.2,w:2,h:1.3,pit:.28}}),pour:()=>rg({lv:0,from:0,cup:'full',fx:'c1',p:.45,f:{x:-.9,y:1.6,z:0,w:3.1,h:2.15,pit:.2}})};
 function sheet(no,cap){return rg({lv:/세 컵/.test(cap)?3:0,mk:/세 컵/.test(cap)?4:1,dry:rowDone('land')?1:0,ar:2.7,f:{x:.45,y:1,z:0,w:4.75,h:1.7,pit:.36}})}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,canvas,tex,decal,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,edge,rim,tint,FF,lump}=K;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,W=(TK.x1-TK.x0)/100,H=(TK.bot-TK.top)/100,D=2.3,x1=W/2-.05,gx=X(GX),gh=x=>Math.max(0,(x-gx)*GS);
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  const ftag=(p,t,x,y,z,w)=>{const q=G();q.position.set(x,y,z);p.add(q);tag(q,t,0,0,w,0);return q};
  /* ── 투명한 아크릴 상자 ── */
  function tank(w,h,d){const g=G(),pl=phy('#E4F1F8',{transparent:true,opacity:.13,roughness:.04,clearcoat:1,depthWrite:false,envMapIntensity:1.3}),ed=phy('#D3E6F1',{roughness:.1,transparent:true,opacity:.72,clearcoat:1}),t=.05;
   M(g,box(w,t,d),ed,0,-.0,0,1).renderOrder=1;[[0,h/2,-d/2,w,h,t],[0,h/2,d/2,w,h,t],[-w/2,h/2,0,t,h,d],[w/2,h/2,0,t,h,d]].forEach((a,i)=>M(g,box(a[3],a[4],a[5]),pl,a[0],a[1],a[2],1).renderOrder=i===1?8:1);
   [[0,d/2,w+t,t*1.1],[0,-d/2,w+t,t*1.1],[w/2,0,t*1.1,d],[-w/2,0,t*1.1,d]].forEach(a=>{M(g,box(a[2],t,a[3]),ed,a[0],h,a[1],1).renderOrder=9;M(g,box(a[2],t*.8,a[3]),ed,a[0],.0,a[1],1).renderOrder=9});[-1,1].forEach(a=>[-1,1].forEach(b=>M(g,box(t*1.1,h,t*1.1),ed,a*w/2,h/2,b*d/2,1).renderOrder=9));return g}
  /* ── 자갈: 모양이 조금씩 다른 돌 ── */
  const COL=['#9C8A70','#CBB99B','#A89276','#B7A386','#8E8577','#D8CCB6'];
  const pebG=[1,2].map(q=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+.13*Math.sin(x*3.1+q*2)*Math.cos(z*2.7+q)+.08*Math.sin(y*4+q);p.setXYZ(i,x*n,y*n*.72,z*n*.86)}g.computeVertexNormals();return g}),pebM=std('#FFFFFF',{roughness:.85});
  const Pb=[];(function(){let k=0;for(let i=0;i<30;i++)for(let j=0;j<16;j++){const x=gx+.02+(i+.5)/30*(x1-gx-.04)+(rnd(k,1)-.5)*.11,z=-D/2+.13+(j+.5)/16*(D-.26)+(rnd(k,2)-.5)*.1,r=.068+rnd(k,3)*.045;Pb.push([x,Math.max(r*.5,gh(x)-r*.35),z,r]);k++}
   for(let i=0;i<34;i++){const x=gx+.12+(i+.5)/34*(x1-gx-.18),n=Math.floor(gh(x)/.125);for(let j=0;j<n;j++){const r=.062+rnd(k,3)*.03;Pb.push([x+(rnd(k,1)-.5)*.07,r*.6+j*.125+(rnd(k,2)-.5)*.03,D/2-.1-rnd(k,4)*.03,r]);k++}}})();
  function gravel(){const g=G(),L=[0,1].map(q=>Pb.filter((_,i)=>i%2===q)),o=new T.Object3D(),c=new T.Color(),I=L.map((a,q)=>{const m=new T.InstancedMesh(pebG[q],pebM,a.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;a.forEach((_,i)=>{c.set(COL[Math.floor(rnd(i,7+q)*COL.length)]);m.setColorAt(i,c)});g.add(m);return m});
   const s=new T.Shape();s.moveTo(gx+.1,0);s.lineTo(x1,0);s.lineTo(x1,gh(x1)-.08);s.closePath();const w=M(g,new T.ExtrudeGeometry(s,{depth:D-.22,bevelEnabled:false}),std('#8F7E66',{roughness:.95}),0,.01,-D/2+.08);let u0=-1;
   return{g,set(u){if(u===u0)return;u0=u;g.visible=u>.001;w.scale.y=Math.max(.01,sm(u,.35,1));I.forEach((m,q)=>{L[q].forEach((a,i)=>{const t0=(1-(a[0]-gx)/(x1-gx))*.25+a[1]*.28+rnd(i,9)*.12,e=cl((u-t0)/.32),y=u>=1?0:(1-e*e)*2.6;o.position.set(a[0],a[1]+y,a[2]);o.rotation.set(rnd(i,11)*6+(1-e)*3,rnd(i,12)*6,rnd(i,13)*.5);const k=u>=1||e>0?a[3]:.0001;o.scale.set(k,k,k);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true})}}}
  /* ── 섬 모형: 모래 언덕 · 풀 · 야자나무 ── */
  function island(){const g=G(),h=Y(ISL.top),r0=(ISL.r-ISL.l)/200,P=[];for(let i=0;i<=22;i++){const u=i/22,y=h*(1-Math.pow(u,2.1)*(.62+.38*u));P.push([r0*(.02+u*.98)+0,Math.max(0,y)])}P[0][0]=0;P[P.length-1][1]=0;
   const ge=new T.LatheGeometry(P.reverse().map(p=>new T.Vector2(p[0],p[1])),52),q=ge.attributes.position,C=[],c=new T.Color(),a=new T.Color('#E3C68C'),b=new T.Color('#C79F5F'),gr=new T.Color('#6FA653');for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),n=1+.05*Math.sin(x*7+1)*Math.cos(z*6)+.03*Math.sin(z*11+x*5);q.setXYZ(i,x*n,y*(1+.03*Math.sin(x*9+z*7)),z*n*.98);c.copy(b).lerp(a,cl(y/h*1.2));if(y>h*.86)c.lerp(gr,cl((y/h-.86)*9));C.push(c.r,c.g,c.b)}ge.setAttribute('color',new T.Float32BufferAttribute(C,3));ge.computeVertexNormals();M(g,ge,std('#FFFFFF',{vertexColors:true,roughness:.95}));
   [[-.5,.5,.09],[.55,.42,.07],[.1,.72,.06],[-.25,.62,.05]].forEach((s,i)=>{const m=M(g,pebG[i%2],std('#A08B6C',{roughness:.9}),s[0],h*(1-Math.pow(Math.hypot(s[0],s[1])/r0,2.1)*.9)-.0,s[1]);m.scale.setScalar(s[2])});
   const tk=std('#8A6238',{roughness:.85}),lf=std('#3F9A4A',{roughness:.7,side:T.DoubleSide}),tp=[.05,h+.47,0];M(g,tube([[0,h-.06,0],[.0,h+.15,.0],[.02,h+.32,0],tp],.035,20),tk);for(let i=0;i<6;i++){const t=M(g,tor(.036,.006),tk,.0+.012*i*.3,h+.02+i*.07,0);t.rotation.x=HP}
   for(let i=0;i<8;i++){const an=i/8*6.283+.2,L=G(),s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(.17,.085,.4,0);s.quadraticCurveTo(.17,-.085,0,0);const m=new T.ShapeGeometry(s,10),v=m.attributes.position;for(let k=0;k<v.count;k++){const x=v.getX(k),y=v.getY(k);v.setXYZ(k,x,.1*Math.sin(x*6)-x*x*1.25-Math.abs(y)*.5,y)}m.computeVertexNormals();M(L,m,lf);L.position.set(...tp);L.rotation.y=an;g.add(L)}[[.05,.03],[-.03,.04],[.0,-.05]].forEach(s=>M(g,sph(.032,12),std('#7A4B22'),tp[0]+s[0],tp[1]-.05,s[1]));return g}
  /* ── 집 모형과 나무 모형 ── */
  function house(){const g=G(),w=(HSE.r-HSE.l)/100,h=(HSE.base-HSE.wall)/100,d=.62,wl=std('#F4E6CC',{roughness:.8}),bs=std('#8A6A3E',{roughness:.8}),rf=phy('#C24A33',{roughness:.55}),fr=std('#FFFFFF',{roughness:.6}),gl=phy('#8FC4E8',{roughness:.1,clearcoat:1,emissive:'#3A7DAA',emissiveIntensity:.2});
   M(g,box(w+.14,.28,d+.14),bs,0,-.14,0);M(g,box(w,h,d),wl,0,h/2,0);[-1,1].forEach(s=>{const x=s*.145;M(g,box(.18,.21,.02),fr,x,h*.5,d/2+.005);M(g,box(.145,.175,.02),gl,x,h*.5,d/2+.012,1);M(g,box(.012,.175,.012),fr,x,h*.5,d/2+.025,1);M(g,box(.145,.012,.012),fr,x,h*.5,d/2+.025,1)});
   [-1,1].forEach(s=>{M(g,box(.02,.21,.2),fr,s*(w/2+.005),h*.5,0);M(g,box(.02,.175,.165),gl,s*(w/2+.012),h*.5,0,1)});
   const s=new T.Shape(),o=.1;s.moveTo(-w/2-o,0);s.lineTo(w/2+o,0);s.lineTo(0,.4);s.closePath();const r=M(g,new T.ExtrudeGeometry(s,{depth:d+.16,bevelEnabled:false}),rf,0,h,-d/2-.08);M(g,box(.09,.2,.09),std('#A5684A'),.17,h+.3,-.12);M(g,box(.06,.03,d+.18),std('#9E3825'),0,h+.4,0);return g}
  function tree(){const g=G(),lf=[std('#3F9A4A',{roughness:.85}),std('#4DAA57',{roughness:.85}),std('#5CB866',{roughness:.85})];const b=M(g,cyl(.16,.19,.1,24),std('#6E8F50',{roughness:.9}),0,-.02,0);M(g,cyl(.036,.05,.3,14),std('#7A5230',{roughness:.9}),0,.13,0);[[.2,.3,.32],[.165,.27,.46],[.115,.22,.595]].forEach((a,i)=>{const ge=new T.ConeGeometry(a[0],a[1],18,3),q=ge.attributes.position;for(let k=0;k<q.count;k++){const n=1+.12*Math.sin(Math.atan2(q.getZ(k),q.getX(k))*7+i);q.setX(k,q.getX(k)*n);q.setZ(k,q.getZ(k)*n)}ge.computeVertexNormals();M(g,ge,lf[i],0,a[2],0)});return g}
  /* ── 플라스틱 컵 · 유성펜 ── */
  const wCol='#4FA8DF';
  function cup(s){const g=G(),h=.95,a=.24,b=.34,pr=lat([[0,.02],[a,.02],[a+.005,.05],[b,h],[b+.03,h+.01],[b+.03,h+.04],[b-.01,h+.03]],48),q=G();const wt=M(q,lat([[0,0],[a-.02,0],[LP(a,b,.78)-.025,1],[0,1]],40),phy(wCol,{transparent:true,opacity:.62,roughness:.08,clearcoat:.8,depthWrite:false}),0,0,0,1);wt.renderOrder=3;q.position.y=.05;g.add(q);M(g,pr,glassIn,0,0,0,1).renderOrder=2;M(g,pr,edge,0,0,0,1).renderOrder=5;M(g,pr,glass,0,0,0,1).renderOrder=6;const r=M(g,tor(b+.02,.018),rim,0,h+.02,0,1);r.rotation.x=HP;r.renderOrder=7;[.3,.5].forEach(y=>{const t=M(g,tor(LP(a,b,y/h)+.002,.006),rim,0,y,0,1);t.rotation.x=HP});
   return{g,h,b,/* k: 기울인 정도(물이 아래쪽 벽을 따라 입구까지 흘러옴) */level(v,k){k=k||0;q.visible=v>.02;const f=LP(1,.12+.5*v,k);q.scale.set(f,Math.max(.01,LP(v*h*.78,h*.98,k)),LP(1,.55+.4*v,k));q.position.x=-(1-f)*.27}}}
  const redM=phy('#D0342A',{roughness:.4,clearcoat:.5});
  /* 원점 = 펜 끝, 몸통은 +y */
  function pen(){const g=G();M(g,cyl(.012,.03,.1,14),std('#B3261E'),0,.05,0);M(g,cyl(.045,.075,.14,24),dark,0,.17,0);M(g,cyl(.095,.095,.95,30),phy('#232B36',{roughness:.35,clearcoat:.6}),0,.71,0);M(g,cyl(.098,.098,.16,30),redM,0,.42,0);M(g,cyl(.098,.09,.1,30),redM,0,1.22,0);decal(g,.16,.5,(x,w,h)=>{x.save();x.translate(w/2,h/2);x.rotate(-HP);x.fillStyle='#FFFFFF';x.font='800 '+w*.62+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('유성펜',0,0);x.restore()},0,.82,.098);return g}
  const dash=(w,h,draw,c)=>canvas(Math.round(w*170),Math.round(h*170),(x,a,b)=>{x.lineCap='round';x.lineJoin='round';[['rgba(20,28,40,.55)',15],[c||'#FFB13D',9]].forEach(q=>{x.strokeStyle=q[0];x.lineWidth=q[1];x.setLineDash([24,18]);x.beginPath();draw(x,a,b);x.stroke()})});
  /* 물에 닿지 않는 자갈(점선): 비탈 위에 얹은 판 */
  function dryPatch(L){const xs=X(shoreX(TK.bot-L*100)),len=Math.hypot(x1-xs,gh(x1)-L),z=D-.16,c=canvas(Math.round(len*170),Math.round(z*170),(x,a,b)=>{x.fillStyle='rgba(255,213,74,.36)';x.fillRect(0,0,a,b);[['rgba(90,45,0,.6)',20],['#FFE27A',12]].forEach(q=>{x.strokeStyle=q[0];x.lineWidth=q[1];x.lineCap='round';x.setLineDash([34,24]);x.strokeRect(12,12,a-24,b-24)})}),g=G(),m=M(g,new T.PlaneGeometry(len,z),new T.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,toneMapped:false}),0,0,0,1);m.rotation.x=-HP;m.renderOrder=10;g.position.set((xs+x1)/2,(L+gh(x1))/2+.09,0);g.rotation.z=Math.atan2(gh(x1)-L,x1-xs);return g}
  const MK={};
  MK.rig=()=>{const g=G(),B=G();g.add(B);B.add(tank(W,H,D));contact(g,0,.1,W*1.25,D*1.75,.6);const gv=gravel(),isl=island(),hs=house(),tr=tree();B.add(gv.g,isl,hs,tr);const ix=X(ISL.cx),hx=X((HSE.l+HSE.r)/2),tx=X(TRE.x),mz=.38,hy=Y(HSE.base)+.02,ty=Y(TRE.base)+.01;
   /* 물 */
   const wb=G(),wm=phy('#3F9BD6',{transparent:true,opacity:.46,roughness:.06,clearcoat:.6,depthWrite:false}),wt=M(wb,box(W-.1,1,D-.1),wm,0,.5,0,1);wt.renderOrder=4;const sf=M(B,new T.PlaneGeometry(W-.1,D-.1),phy('#8CCBEF',{transparent:true,opacity:.4,roughness:.05,clearcoat:1,depthWrite:false,envMapIntensity:1.2}),0,0,0,1);sf.rotation.x=-HP;sf.renderOrder=5;const ln=G(),lm=phy('#D7F0FF',{transparent:true,opacity:.95,emissive:'#7CC4EC',emissiveIntensity:.5});M(ln,box(W-.06,.022,.02),lm,0,0,D/2-.02,1).renderOrder=9;B.add(wb,ln);
   K.onTone(dm=>{wm.opacity=dm?.5:.42});
   /* 물의 높이 표시 */
   const mr=LV3.map((y,i)=>{const q=G(),a=M(q,box(.62,.04,.02),redM,.31,0,0,1);a.renderOrder=11;q.position.set(W/2-.6,y,D/2+.04);B.add(q);const lx=W/2+(i%2?1.18:.5),dy=[-.04,-.06,.05,.2][i],l=M(g,box(lx-W/2-.2,.014,.014),redM,(W/2+lx-.2)/2+.02,y+(dy+.09)/2,D/2+.04,1),t=ftag(g,MKN[i],lx+(i%2?.12:.05),y+dy,D/2+.05,.78);l.rotation.z=Math.atan2(dy+.09,lx-W/2-.2);return{q,l,t}});
   const cp=cup(),pn=pen(),st=M(g,cyl(.05,.035,1,14),phy('#6FBBEA',{transparent:true,opacity:.8,roughness:.05,clearcoat:1}),0,0,0,1),rp=[0,1].map(()=>{const m=M(B,tor(.2,.012),phy('#EAF7FF',{transparent:true,opacity:.8}),0,0,0,1);m.rotation.x=HP;m.renderOrder=9;return m});st.renderOrder=9;g.add(cp.g,pn);const csh=contact(g,0,0,1.1,1,.55),psh=contact(g,0,0,.6,1.5,.4);psh.rotation.z=-HP;
   const dry={0:dryPatch(LV3[0]),3:dryPatch(LV3[3])};B.add(dry[0],dry[3]);
   /* 둘러싼 점선 */
   const ring=(w,h,x,y,z,draw)=>{const m=M(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(dash(w,h,draw)),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}),x,y,z,1);m.renderOrder=25;return m},el=(x,a,b)=>x.ellipse(a/2,b/2,a/2-12,b/2-12,0,0,7);
   const xs=X(shoreX(LVL[3])),RG={rw:ring(xs+W/2-.5,LV3[3]-.16,(xs-W/2-.18)/2-.06,LV3[3]/2-.0,D/2+.06,(x,a,b)=>x.roundRect(12,12,a-24,b-24,24)),rg:ring(x1-gx+.1,gh(x1)+.3,(gx+x1)/2,gh(x1)/2+.1,D/2+.06,(x,a,b)=>{x.moveTo(16,b-14);x.lineTo(a-14,18);x.lineTo(a-14,b-14);x.closePath()}),ri:ring(2.25,2.0,ix,.9,.2,el),rh:ring(1.02,1.42,hx,hy+.48,mz+.35,el),rt:ring(.72,1.12,tx,ty+.33,mz+.35,el)};
   const C0=[-4.62,.0,.55],C1=[X(392)+.35,Y(118)-.35,.1],P0=[3.55,.1,1.5];
   return{g,items:[{x:ix,y:.95,z:0,w:1.35,h:.95,pit:.2,n:'섬 모형',bx:[1.9,1.6,1.8,.8]},{x:hx,y:hy+.4,z:mz,w:.85,h:.68,pit:.2,n:'집 모형',bx:[.62,1.1,.7,hy+.45]},{x:tx,y:ty+.3,z:mz,w:.75,h:.55,pit:.2,n:'나무 모형',bx:[.42,.8,.5,ty+.3]}],noItems:s=>!s.h||!!s.fx,
    fit:s=>s.ring||(s.mk===4&&!s.dry&&!s.cup&&!s.nl&&!s.fx)?{x:.55,y:1.2,z:0,w:5.9,h:1.65,pit:.26}:s.fx==='house'||s.fx==='gravel'||s.fx==='island'||/^c/.test(s.fx)?{x:-.05,y:1.8,z:.1,w:5.35,h:2.25,pit:.3}:s.pen?{x:0,y:1.12,z:.1,w:5.4,h:1.9,pit:.32}:{x:0,y:1.24,z:.1,w:5.4,h:1.76,pit:.32},
    pose(s,p){const fx=s.fx||'',F=fx==='island'||/^c\d$/.test(fx),K1=fx==='mark0'||/^k\d$/.test(fx);
     gv.set(s.g?(fx==='gravel'?p:1):0);
     const iu=fx==='island'?sm(p,0,.3):1;isl.visible=!!s.i;isl.position.set(ix,(1-iu)*2.1,0);
     const hu=fx==='house'?sm(p,.05,.5):1,tu=fx==='house'?sm(p,.4,.9):1;hs.visible=tr.visible=!!s.h;hs.position.set(hx,hy+(1-hu)*2.1,mz);tr.position.set(tx,ty+(1-tu)*2.1,mz);if(fx==='house')tr.visible=p>.38;
     /* 물 높이와 붓기: 컵이 책상에서 올라와 기울고, 다 부으면 돌아감 */
     const q0=fx==='island'?.34:.02,u=F?cl((p-q0)/(1-q0)):1,to=s.lv<0?0:LV3[s.lv],a=s.from==null?to:s.from<0?0:LV3[s.from],w=F?cl((u-.3)/.44):1,L=LP(a,to,w);wb.visible=sf.visible=ln.visible=L>.012;wb.scale.y=Math.max(.001,L-.03);wb.position.y=.025;sf.position.y=L;ln.position.y=L;
     cp.g.visible=!!s.cup;csh.visible=!!s.cup&&(!F||u<.03||u>.97);csh.position.set(C0[0]+.03,.006,C0[2]);
     if(F){const up=sm(u,0,.2),bk=sm(u,.8,1),t=(sm(u,.18,.3)-sm(u,.75,.85))*1.75;hop(cp.g,C0,C1,up-bk,.2);cp.g.rotation.z=t;cp.level(1-w,cl(t/1.6));const on=u>.28&&u<.76,lx=C1[0]-Math.sin(1.75)*(cp.h+.02)+Math.cos(1.75)*-(cp.b)*1,ly=C1[1]+Math.cos(1.75)*(cp.h+.02)+Math.sin(1.75)*-(cp.b);st.visible=on;const top=ly+.02,bot=u<.33?LP(top-.05,L,sm(u,.28,.33)):L;st.scale.set(1,Math.max(.02,top-bot),1);st.position.set(lx,(top+bot)/2,C1[2]);rp.forEach((m,i)=>{const k=(u*9+i*.5)%1;m.visible=on&&u>.34;m.position.set(lx,L+.012,C1[2]);m.scale.setScalar(.5+k*1.8)})}
     else{cp.g.position.set(...C0);cp.g.rotation.z=0;cp.level(s.cup==='full'?1:0);st.visible=false;rp.forEach(m=>m.visible=false)}
     /* 표시 */
     mr.forEach((m,i)=>{const now=K1&&i===s.mk-1,v=i<s.mk?(now?sm(p,.35,.72):1):0;m.q.visible=v>.01;m.q.scale.x=Math.max(.01,v);m.l.visible=m.t.visible=!s.nl&&i<s.mk&&(!now||p>.74)});
     pn.visible=!!s.pen;psh.visible=!!s.pen&&!K1;psh.position.set(P0[0]+.65,.006,P0[2]+.03);if(K1){const y=LV3[s.mk-1],e=sm(p,.35,.72),A=[W/2-.6+.62*e,y,D/2+.06],i=sm(p,0,.3)-sm(p,.78,1);hop(pn,P0,A,i,.25);pn.rotation.set(LP(HP-.02,.55,i),0,LP(-HP,-.7,i))}else{pn.position.set(...P0);pn.rotation.set(HP-.02,0,-HP)}
     [0,3].forEach(k=>dry[k].visible=!!s.dry&&s.lv===k);for(const k in RG)RG[k].visible=s.ring===k&&(!s.fx||p>.12)}}};
  /* 실험복과 실험용 장갑 */
  MK.gear2=()=>{const g=G(),c=K.foldCoat(),gs=[K.glove(1),K.glove(-1)],bx=K.carton(g,'실험 안전 용품');g.add(c,...gs);const tg=[['실험복',-1.35],['실험용 장갑',1.45]].map(a=>tag(g,a[0],a[1],1.72,1.5,-.8));
   return{g,items:[{x:-1.35,y:.2,z:0,w:1.35,h:1.45,pit:.85,n:'실험복',bx:[2.1,.6,2.4,.3]},{x:1.45,y:.15,z:.1,w:1.4,h:1.25,pit:.85,n:'실험용 장갑',bx:[2.1,.5,1.9,.25]}],noItems:s=>!s.on,fit:s=>s.on?{x:.05,y:.1,z:.3,w:3,h:2.05,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.5),sm(q,.45,.98)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=U[i]>.05);const put=(o,u,x,y,z)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(1.12*(.6+.4*ease(u)))};put(c,U[0],-1.35,0,0);gs.forEach((o,i)=>{const e=i?1:-1;put(o,U[1],1.45+e*.52,.12,.35);o.rotation.set(-HP,0,-e*.08)})}}};
  const ITEM={box(g){const t=tank(1.9,.8,.85);g.add(t);contact(g,0,0,2.4,1.5,.5)},gravel(g){for(let i=0;i<120;i++){const a=i*2.4,d=Math.sqrt(i/120)*.88,r=.1+rnd(i,3)*.05,m=M(g,pebG[i%2],gvM[Math.floor(rnd(i,5)*6)],Math.cos(a)*d,r*.5+(1-d/.88)*.34,Math.sin(a)*d*.8);m.scale.setScalar(r);m.rotation.y=i}contact(g,0,0,2.3,2,.6)},
   models(g){const a=island(),b=house(),c=tree();at(a,-.5,0,-.15,.62);at(b,.35,.2,.35,.78);at(c,.85,.06,.1,.95);g.add(a,b,c);contact(g,-.5,-.1,1.6,1.5,.5);contact(g,.4,.35,.9,.9,.5);contact(g,.85,.1,.6,.6,.5)},
   water(g){const pr=lat([[0,.03],[.38,.03],[.44,.08],[.45,.2],[.45,1.0],[.4,1.18],[.24,1.34],[.16,1.42],[.16,1.55]],48);M(g,lat([[0,.05],[.36,.05],[.42,.1],[.43,.2],[.43,.92],[0,.92]],40),phy(wCol,{transparent:true,opacity:.6,roughness:.06,depthWrite:false}),0,0,0,1).renderOrder=3;M(g,pr,glassIn,0,0,0,1).renderOrder=2;M(g,pr,edge,0,0,0,1).renderOrder=5;M(g,pr,glass,0,0,0,1).renderOrder=6;M(g,cyl(.19,.19,.15,28),phy('#2F6FB8',{roughness:.4}),0,1.56,0);contact(g,0,0,1.4,1.3,.6)},
   cup(g){const c=cup();c.level(0);c.g.scale.setScalar(1.35);g.add(c.g);contact(g,0,0,1.3,1.2,.5)},pen(g){const q=pen();q.rotation.set(HP-.02,0,-.9);q.position.set(-.65,.13,-.5);q.scale.setScalar(1.35);const w=G();w.add(q);g.add(w);contact(g,0,0,2,1.3,.35)},
   coat(g){const c=K.foldCoat();at(c,0,0,.05,.8);g.add(c)},glove(g){[1,-1].forEach((s,i)=>{const h=K.glove(s);at(h,i?.45:-.45,.1,.25,.95);h.rotation.set(-HP,0,i?-.08:.08);g.add(h)});contact(g,0,0,2,1.6,.4)}};
  const gvM=COL.map(c=>std(c,{roughness:.85}));
  return{MK,ITEM}}
 const MKN=['처음','1컵','2컵','3컵'];
 return{concl:1,live,home,intro:(no,k)=>INTRO[k]&&INTRO[k](),sheet,make}})();
