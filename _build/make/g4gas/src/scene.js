/* 기체의 성질을 이용한 장치 입체 장면. 단위 1 = 약 5 cm. 물줄기는 빠르기와 떨어지는 높이로 계산한 포물선 */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,sph,tor,cl,ease,sm,lerp,ext,rshape,rbox,contact,paperM,steel,dark,cane,cmat,curveArrow,canvas,tex,lab,scissors,smallBox,penSide,pen,pencil,clayLump,kitScene}=K,W=WET(K);
 const DYE='#2C7FA6',TAU=Math.PI*2,frac=x=>x-Math.floor(x),GV=196;   /* 중력 9.8 m/s² = 196 단위/s² */
 const V3=(x,y,z)=>new T.Vector3(x,y,z);

 /* 물(안쪽 벽을 따라 차고, 그릇을 기울여도 윗면은 수평) */
 function tiltWater(v,c,op){const g=G(),A=48,N=8,mk=(n)=>{const e=new T.PlaneGeometry(1,1,A,n);return e},ge=mk(N),gs=mk(3),m=M(g,ge,W.waterM(c,op),0,0,0,1),s=M(g,gs,W.waterM(c,op==null?.4:op),0,0,0,1);m.frustumCulled=s.frustumCulled=false;m.material.side=s.material.side=T.DoubleSide;
  g.set=(h,k)=>{g.visible=h>.01;if(!g.visible)return;const tn=Math.tan(k||0),y0=v.y0+.01,p=ge.attributes.position,q=gs.attributes.position,rim=[];for(let i=0;i<=A;i++){const a=i/A*TAU,X=Math.cos(a),Z=Math.sin(a);let y=y0+h;for(let j=0;j<4;j++)y=Math.max(y0,Math.min(v.H,y0+h-tn*X*v.rAt(y)));for(let j=0;j<=N;j++){const yy=lerp(y0,y,j/N),r=v.rAt(yy)-.015;p.setXYZ(j*(A+1)+i,X*r,yy,Z*r)}const r=v.rAt(y)-.015;rim.push([X*r,y,Z*r])}
   const o=rim.reduce((s,q)=>[s[0]+q[0]/(A+1),s[1]+q[1]/(A+1),s[2]+q[2]/(A+1)],[0,0,0]);for(let i=0;i<=A;i++)for(let j=0;j<=3;j++){const t=j/3;q.setXYZ(j*(A+1)+i,lerp(o[0],rim[i][0],t),lerp(o[1],rim[i][1],t),lerp(o[2],rim[i][2],t))}p.needsUpdate=q.needsUpdate=true;ge.computeVertexNormals();gs.computeVertexNormals()};g.set(0);return g}
 /* 손잡이 달린 비커. 주둥이는 +x */
 function beaker(c,op){const g=G(),b=W.vessel([[.62,.06],[.68,.14],[.7,.4],[.7,1.55],[.74,1.68]],.035),w=tiltWater(b,c,op);W.order(b,4);W.order(w,2);const hd=M(g,new T.TorusGeometry(.36,.065,14,30,Math.PI*1.12),W.glassM,-.68,.86,0);hd.rotation.z=Math.PI*.44;hd.castShadow=false;hd.renderOrder=4;
  const lp=M(g,new T.ConeGeometry(.17,.22,18,1,true,0,Math.PI),W.glassM,.76,1.6,0);lp.rotation.z=Math.PI;lp.castShadow=false;const tk=std('#FFFFFF',{emissive:'#FFFFFF',emissiveIntensity:.3});for(let i=0;i<5;i++){const q=M(g,new T.CylinderGeometry(.742,.742,.018,12,1,true,.12,i%2?.2:.34),tk,0,.42+i*.23,0,1);q.renderOrder=5}g.add(b,w);g.w=w;return g}

 /* ── ㉠ 페트병 ── */
 const petM=W.clear('#D5E4EA',{opacity:.09,roughness:.09,side:T.FrontSide},{edge:'#6E8F9C',k:.75,pow:2.1}),capM=phy('#E0E4E3',{roughness:.45,clearcoat:.3}),capB=phy('#3F6F86',{roughness:.45,clearcoat:.35});
 const HY=.82,HA=62*Math.PI/180,PB=[[.5,.07],[.6,.12],[.64,.3],[.64,2.5],[.6,2.82],[.42,3.3],[.215,3.66],[.2,3.72],[.2,4.02]];
 const DW=828,DH=1024,D0=HA-125*Math.PI/180,DL=140*Math.PI/180;const DEC={};
 function decal(k){if(!DEC[k]){const t=tex(canvas(DW,DH,x=>{x.clearRect(0,0,DW,DH);const p=new Path2D(PIC[k]);x.lineCap=x.lineJoin='round';x.strokeStyle='#22272E';x.lineWidth=17;x.stroke(p)}));DEC[k]=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,depthWrite:false,side:T.FrontSide})}return DEC[k]}
 function capA(ma){const g=G(),m=phy('#3F6F86',{roughness:.45,clearcoat:.35});M(g,cyl(.25,.26,.3,40),ma||m,0,.15,0);for(let i=0;i<30;i++){const a=i/30*TAU,q=M(g,box(.018,.24,.02),ma||m,Math.cos(a)*.258,.14,Math.sin(a)*.258);q.rotation.y=-a}return g}
 /* 물줄기: o에서 (dx,dz) 쪽으로 빠르기 v로 나가 바닥 y1에 닿음 */
 function jet(p,c){const N=26,ge=new T.CylinderGeometry(1,1,1,12,N,true),m=M(p,ge,W.waterM(c,.8),0,0,0,1),P0=ge.attributes.position.array.slice();m.material.side=T.DoubleSide;m.frustumCulled=false;m.renderOrder=6;const B=W.Beads(p,26);
  m.set=(o,d,v,vy,y1,r,t)=>{const on=v>.4;m.visible=on;for(let i=0;i<26;i++)if(!on)B.put(i,0,-9,0,.001);if(on){const H=o[1]-y1,T1=(vy+Math.sqrt(vy*vy+2*GV*H))/GV,at=s=>{const q=s*T1;return[o[0]+d[0]*v*q,o[1]+vy*q-GV*q*q/2,o[2]+d[2]*v*q]},A=ge.attributes.position,up=V3(0,1,0),n=V3(),s1=V3(-d[2],0,d[0]);
    for(let i=0;i<A.count;i++){const s=(.5-P0[i*3+1])*.99,c0=at(s),vq=vy-GV*s*T1,sp=Math.hypot(v,vq);n.set(-d[0]*vq/sp,v/sp,-d[2]*vq/sp);const w=r*Math.sqrt(Math.max(.35,Math.hypot(v,vy)/sp))*(1+(s>.45?.22*Math.sin(s*46-t*22)*(s-.45)*1.8:0));A.setXYZ(i,c0[0]+n.x*P0[i*3]*w+s1.x*P0[i*3+2]*w,c0[1]+n.y*P0[i*3]*w,c0[2]+n.z*P0[i*3]*w+s1.z*P0[i*3+2]*w)}A.needsUpdate=true;ge.computeVertexNormals();
    for(let i=0;i<26;i++){if(i<10){const s=.7+.3*frac(i/10+t*2.2),c0=at(s);B.put(i,c0[0]+(rnd(i,1)-.5)*.09,c0[1],c0[2]+(rnd(i,2)-.5)*.09,r*(.5+.5*rnd(i,3)),1.2)}else{const f=frac(rnd(i,4)+t*2.6),a=rnd(i,5)*TAU,c0=at(1),q=.05+.22*f;B.put(i,c0[0]+Math.cos(a)*q,y1+.02+.26*f*(1-f)*4*rnd(i,6),c0[2]+Math.sin(a)*q,r*.55*(1-f)+.004)}}}B.done()};return m}
 /* 수조 */
 function tank(w,d,h){const g=G(),ma=W.clear('#D6E3E8',{opacity:.07,roughness:.1,side:T.FrontSide},{edge:'#7A97A3',k:.6,pow:2.2}),s=rshape(w,d,.3),i=rshape(w-.1,d-.1,.26),e=G();s.holes.push(new T.Path(i.getPoints(12).reverse()));const m=M(g,ext(s,h,0),ma,0,0,0,1);M(g,ext(rshape(w-.06,d-.06,.28),.06,0),ma,0,0,0,1);const r=rshape(w+.12,d+.12,.34);r.holes.push(new T.Path(rshape(w-.06,d-.06,.28).getPoints(12).reverse()));M(g,ext(r,.07,.012),phy('#BFD3DA',{transparent:true,opacity:.62,roughness:.2,depthWrite:false}),0,h-.03,0,1);W.order(g,8);
  const wm=M(g,ext(rshape(w-.14,d-.14,.25),1,0),W.waterM(null,.3),0,.065,0,1);wm.renderOrder=1;g.set=y=>{wm.visible=y>.01;wm.scale.y=Math.max(.01,y)};g.set(0);contact(g,.12,.08,w*1.35,d*1.4,.34);return g}
 /* 공기를 나타내는 색(그릇 v의 y0부터 위) */
 const airM=new T.MeshBasicMaterial({color:'#F2A65A',transparent:true,opacity:.34,depthWrite:false,toneMapped:false,side:T.FrontSide});
 function air(v){const g=G(),A=48,N=24,ge=new T.PlaneGeometry(1,1,A,N),m=M(g,ge,airM,0,0,0,1);m.frustumCulled=false;m.material=airM.clone();m.renderOrder=3;g.ma=m.material;g.set=(y0,k)=>{g.visible=y0!=null;if(!g.visible)return;m.material.opacity=k==null?.34:k;const p=ge.attributes.position,y1=v.H-.02;for(let j=0;j<=N;j++)for(let i=0;i<=A;i++){const a=-i/A*TAU,y=lerp(y0,y1,Math.max(0,j-1)/(N-1)),r=j?v.rAt(y)-.025:0;p.setXYZ(j*(A+1)+i,Math.cos(a)*r,y,Math.sin(a)*r)}p.needsUpdate=true};return g}
 const HOLE=[Math.sin(HA)*.655,HY,Math.cos(HA)*.655],HD=[Math.sin(HA),0,Math.cos(HA)];
 const ringM=phy('#6E8794',{roughness:.4}),holeM=new T.MeshBasicMaterial({color:'#1D2A33'});
 function devA(o){o=Object.assign({tw:4.3,td:2.9,bx:-.72},o||{});const g=G(),bt=G(),b=W.vessel(PB,.018,petM),w=W.water(b,DYE,.62),ar=air(b);W.order(b,5);W.order(w,2);bt.add(b,w,ar);
  [[.655,2.42],[.655,2.28]].forEach(q=>{const r=M(bt,tor(q[0],.014),petM,0,q[1],0,1);r.rotation.x=Math.PI/2});const nr=M(bt,tor(.27,.03),petM,0,3.72,0,1);nr.rotation.x=Math.PI/2;
  const dg=new T.CylinderGeometry(.668,.668,2,64,1,true,D0,DL),dm=M(bt,dg,decal('ele'),0,HY-.6+1,0,1);dm.renderOrder=6;
  const hg=G(),h1=M(hg,tor(.05,.014),ringM,0,0,0,1),h2=M(hg,new T.CircleGeometry(.045,24),holeM,0,0,.002,1);h1.renderOrder=h2.renderOrder=6;bt.add(hg);const setH=(y,r)=>{hg.visible=y!=null;if(hg.visible){hg.position.set(Math.sin(HA)*(r+.02),y,Math.cos(HA)*(r+.02));hg.rotation.y=HA}};
  const cp=capA();bt.add(cp);const cs=contact(bt,.12,.08,2.1,1.8,.42);g.add(bt);
  const tk=tank(o.tw,o.td,1.45);g.add(tk);const jt=jet(g,DYE);
  /* 뜨거운 물이 병 겉을 타고 흐르는 막 */
  const fp=PB.slice(2).map(q=>[q[0]+.035,q[1]]).slice(0,-2),fl=M(bt,new T.LatheGeometry(fp.map(p=>new T.Vector2(p[0],p[1])),36,Math.PI*1.02,Math.PI*.96),W.clear('#CFE4EA',{opacity:.12,roughness:.03,side:T.FrontSide},{edge:'#8FB4C2',k:.5,pow:2,sp:1.8}),0,0,0,1);fl.renderOrder=7;const FB=W.Beads(bt,34);
  const Q={g,bt,b,cp,tk,jt,hg,dm};
  /* s: lv 물 높이 · cap 뚜껑(0~1, null 없음) · hole 구멍 높이(null 없음) · pic · dr 그림이 그려진 정도 · tank(0~1, null 없음) · in 수조에 들어간 정도 · tw 수조 물 · v 물줄기 빠르기 · wet 겉에 흐르는 물 · wy 흐르기 시작하는 높이 · air · t */
  Q.set=s=>{const inn=s.in==null?1:s.in,tn=s.tank!=null;tk.visible=tn;bt.position.set(tn?o.bx:0,tn?.07+(1-inn)*2.1:0,0);cs.visible=!tn||inn>.98;w.set(s.lv||0);const wy=w.top(s.lv||0);
   cp.visible=s.cap!=null;if(cp.visible){const k=s.cap,a=sm(k,0,.55);cp.position.set((1-a)*.5,lerp(5,3.94,a)-sm(k,.5,1)*.16+(s.gap||0),0);cp.rotation.set(0,sm(k,.5,1)*5,s.gap?.16:0)}
   setH(s.hole===undefined?HY:s.hole,s.hole>4?.27:s.hole>2.5?b.rAt(s.hole):.64);if(s.hole>4){hg.position.set(0,4.09,0);hg.rotation.set(-Math.PI/2,0,0)}else hg.rotation.x=0;
   dm.visible=!!PIC[s.pic];if(dm.visible){dm.material=decal(s.pic);dg.setDrawRange(0,s.dr==null?Infinity:Math.round(64*s.dr)*6)}
   ar.set(s.air?wy+.01:null,s.air===1?null:s.air);tk.set(s.tw||0);const X=bt.position.x+HOLE[0],bot=tn?.07+(s.tw||0):.02;jt.set([X,HOLE[1]+bt.position.y,HOLE[2]],HD,s.v||0,0,bot,.036,s.t||0);
   const wk=s.wet||0;fl.visible=wk>.02;if(fl.visible)fl.material.opacity=.14*wk;for(let i=0;i<34;i++){const ph=frac((s.t||0)*(.7+rnd(i,2)*.5)+rnd(i,1)),y=lerp(Math.min(s.wy||3.2,3.2),.35,ph*ph*.5+ph*.5),a=Math.PI*(1.12+.78*rnd(i,3)),r=b.rAt(y)+.05;if(rnd(i,5)>wk)FB.put(i,0,-9,0,.001);else FB.put(i,Math.sin(a)*r,y,Math.cos(a)*r,.024+.024*rnd(i,4),1.8)}FB.done()};
  return Q}

 /* ── ㉡ 물 펌프 ── */
 const JB=[[.62,.07],[.76,.13],[.82,.32],[.82,2.3],[.76,2.58],[.56,2.8],[.54,3.02]],strawC=W.clear('#E3A18C',{opacity:.34,roughness:.2,side:T.FrontSide},{edge:'#C26F55',k:.8,pow:1.4}),tubeM=phy('#C9A469',{roughness:.55,clearcoat:.2}),barM=W.clear('#E6EDEF',{opacity:.16,roughness:.12,side:T.FrontSide},{edge:'#7F949D',k:.75,pow:1.7}),whiteP=phy('#F1F2EF',{roughness:.4,clearcoat:.4}),rubM=phy('#35393E',{roughness:.7});
 const path=(P)=>{const c=new T.CatmullRomCurve3(P.map(q=>V3(...q)),false,'catmullrom',.35);return c};
 const SX=.26,strawP=tip=>[[SX,tip,.05],[SX,1.2,.05],[SX,2.4,.05],[SX,3.55,.05],[SX+.05,3.78,.05],[SX+.24,3.93,.07],[SX+.62,3.96,.12],[SX+1.08,3.9,.18]];
 function straw(tip){const g=G(),c=path(strawP(tip)),o=M(g,new T.TubeGeometry(c,110,.062,14),strawC,0,0,0,1);o.renderOrder=6;for(let i=0;i<9;i++){const u=c.getPointAt((c.getLength()-1.42+i*.05)/c.getLength()),q=c.getTangentAt((c.getLength()-1.42+i*.05)/c.getLength()),r=M(g,tor(.068,.012),strawC,u.x,u.y,u.z,1);r.quaternion.setFromUnitVectors(V3(0,0,1),q);r.renderOrder=6}const ig=new T.TubeGeometry(c,110,.047,10),w=M(g,ig,phy(DYE,{roughness:.2,transparent:true,opacity:.8}),0,0,0,1);w.renderOrder=5;g.c=c;g.L=c.getLength();g.fill=u=>{w.visible=u>.004;ig.setDrawRange(0,Math.round(110*cl(u))*60)};g.end=c.getPointAt(1);g.dir=c.getTangentAt(1);return g}
 /* 주사기: 앞 끝(고무관을 끼우는 곳)이 원점, 몸통은 +x. set(당긴 정도 0~1) */
 function syringe(){const g=G(),q=G(),v=W.vessel([[.27,.02],[.275,.1],[.275,2.3]],.028,barM);v.rotation.z=-Math.PI/2;v.position.set(.32,0,0);W.order(v,5);g.add(v);const nz=M(g,cyl(.075,.055,.34,20),whiteP,.17,0,0);nz.rotation.z=Math.PI/2;const fr=M(g,rbox(.72,.05,.4,.12),whiteP,2.66,0,0);fr.rotation.z=Math.PI/2;fr.rotation.x=0;
  for(let i=0;i<=10;i++){const r=M(g,new T.CylinderGeometry(.307,.307,.014,20,1,true,.25,i%2?.55:.95),std('#3A444C'),.45+i*.2,0,0,1);r.rotation.set(Math.PI/2*0,0,Math.PI/2);r.renderOrder=6}
  const pr=M(q,cyl(.262,.262,.22,30),rubM,.11,0,0);pr.rotation.z=Math.PI/2;[[.36,.05],[.05,.36]].forEach(s=>M(q,box(2.35,s[0],s[1]),whiteP,1.38,0,0));const e=M(q,cyl(.33,.33,.07,36),whiteP,2.58,0,0);e.rotation.z=Math.PI/2;g.add(q);g.set=k=>{q.position.x=.36+1.9*k};g.set(1);return g}
 function lidB(){const g=G();M(g,cyl(.62,.64,.32,48),capB,0,.16,0);for(let i=0;i<44;i++){const a=i/44*TAU,q=M(g,box(.02,.26,.022),capB,Math.cos(a)*.635,.15,Math.sin(a)*.635);q.rotation.y=-a}[[SX,.05,.066],[-.24,-.02,.1]].forEach(q=>{const h=M(g,new T.CircleGeometry(q[2]+.012,26),holeM,q[0],.323,q[1],1);h.rotation.x=-Math.PI/2;const r=M(g,tor(q[2]+.016,.012),ringM,q[0],.324,q[1],1);r.rotation.x=Math.PI/2});return g}
 const SY=[-1.75,.32,1.95];
 function devB(o){o=o||{};const g=G(),b=W.vessel(JB,.03),w=W.water(b,DYE,.6),ar=air(b),tp=G();W.order(b,7);W.order(w,2);g.add(b,w,ar);const ST={},getS=k=>{if(!ST[k]){ST[k]=straw(k);tp.add(ST[k])}return ST[k]};
  tp.add(lidB());tp.children[0].position.y=2.83;g.add(tp);
  const tg=G(),t1=M(tp,cyl(.1,.1,1.05,20),tubeM,-.24,2.93,-.02),tc=path([[-.24,3.3,-.02],[-.3,3.62,.02],[-.72,3.86,.3],[-1.5,3.3,.95],[-2.3,1.9,1.6],[-2.62,.8,1.95],[-2.3,.33,1.98],[-1.72,.32,1.95]]),t2=M(tg,new T.TubeGeometry(tc,70,.1,14),tubeM),tc0=path([[-.24,3.3,-.02],[-.3,3.62,.02],[-.72,3.86,.3],[-1.5,3.5,.7],[-2.0,2.6,.95],[-2.1,1.75,1.05]]),t3=M(tp,new T.TubeGeometry(tc0,50,.1,14),tubeM);tp.children.indexOf(t3);g.add(tg);
  const sy=syringe();sy.position.set(...SY);g.add(sy);const ss=contact(g,.2+SY[0]+2.2,SY[2]+.06,5.2,1.3,.34);
  const tr=G(),trM=phy('#D9DDD6',{roughness:.5,clearcoat:.2});M(tr,ext(rshape(4.7,2.9,.4),.07,.02),trM,0,0,0);const rs=rshape(4.8,3,.42);rs.holes.push(new T.Path(rshape(4.6,2.8,.36).getPoints(10).reverse()));M(tr,ext(rs,.24,.015),trM,0,0,0);tr.position.set(1.15,0,-.1);contact(tr,.1,.06,6.2,4,.36);const pd=M(tr,new T.CircleGeometry(1,40),W.waterM(null,.42),1.42,.085,.42,1);pd.rotation.x=-Math.PI/2;pd.renderOrder=1;g.add(tr);
  const by=.08,bs=contact(g,.1,.06,2.4,2,.36,by+.01);[b,w,ar].forEach(q=>q.position.y=by);const jt=jet(g,DYE),BB=W.Beads(g,16);const Q={g,b,tp,sy,tr};
  /* s: lv · top 뚜껑 묶음이 내려온 정도(0~1, null 없음) · put 빨대·고무관이 끼워진 정도 · tip 빨대 끝 높이 · syr 주사기(0~1, null 없음) · pull 피스톤 · fill 빨대 속 물(null이면 병의 물 높이) · v · air · pud 고인 물 · t */
  Q.set=s=>{const lv=s.lv||0;w.set(lv);const wy=w.top(lv);ar.set(s.air?wy+.01:null,s.air===1?null:s.air);tr.visible=true;bs.visible=true;tp.visible=s.top!=null;const tip=s.tip==null?.32:s.tip,q=getS(tip),pt=s.put==null?1:s.put;for(const k in ST)ST[k].visible=ST[k]===q;
   if(tp.visible){const k=ease(s.top);tp.position.set((1-sm(s.top,.3,.6))*1.15,by+(s.top<.35?lerp(1.2,2.95,sm(s.top,0,.32)):2.95*(1-sm(s.top,.58,1))),0);tp.rotation.set(0,(1-sm(s.top,.3,.6))*-.2,s.gap?.06:0);if(s.gap)tp.position.y+=.04;q.position.y=(1-sm(pt,0,.5))*1.5;const h=(1-sm(pt,.45,.95));t1.position.y=2.93+h*.9;t3.position.y=h*.9}
   const on=s.syr!=null;t3.visible=tp.visible&&!on;tg.visible=on;sy.visible=ss.visible=on||!!s.lie;const sk=on?s.syr:0;sy.position.set(SY[0]+(1-sk)*.9,SY[1],SY[2]);sy.set(s.pull==null?1:s.pull);
   const L=q.L,rest=cl((wy-tip+(s.up||0))/L);q.fill(s.fill!=null?lerp(rest,1,s.fill):s.top===1||s.top==null?rest*(tip<wy?1:0):0);
   const v=s.v||0;jt.set([q.end.x,q.end.y+by,q.end.z],(()=>{const n=Math.hypot(q.dir.x,q.dir.z);return[q.dir.x/n,0,q.dir.z/n]})(),v,v*q.dir.y,.1,.05,s.t||0);pd.visible=(s.pud||0)>.01;pd.scale.set(.75*Math.sqrt(s.pud||.01),.55*Math.sqrt(s.pud||.01),1);pd.position.x=(s.px||.6)+q.end.x-1.15;
   for(let i=0;i<16;i++){if(!s.hiss){BB.put(i,0,-9,0,.001);continue}const ph=frac((s.t||0)*1.3+rnd(i,1));BB.put(i,s.hiss[0]+(rnd(i,2)-.3)*.5*ph+.05,s.hiss[1]+ph*.6,s.hiss[2]+.1,.02*(1-ph)+.004)}BB.done()};
  return Q}

 /* 움직이는 동안의 양(0~1). 물뿌리개는 5~6초 동안 20 mL쯤, 물 펌프는 5초쯤 동안 40 mL쯤 */
 const mk=(f,n)=>{const a=[0];let s=0;for(let i=1;i<=n;i++){s+=f((i-.5)/n);a.push(s)}return p=>{const x=cl(p)*n,i=Math.min(n-1,Math.floor(x));return lerp(a[i],a[i+1],x-i)/s}};
 const rA=p=>sm(p,.2,.36)*(1-.94*sm(p,.55,.93)),cA=mk(rA,80),rB=p=>sm(p,.2,.28)*(1-sm(p,.7,.76)),cB=mk(rB,80);
 const LV=1.52,LB=1.72,HF=.52;   /* 그림은 물이 나오는 가운데에서 멈춤 */
 const FA=()=>({lv:LV,cap:1,tank:1}),FBB=()=>({lv:LB,top:1,syr:1,pull:1});
 const runA=(p,ms,k,x)=>{const t=2+p*ms/1000,q=rA(p)*k;return Object.assign(FA(),{lv:LV-.13*k*cA(p),v:15*q,wet:sm(p,.05,.12)*(1-sm(p,.72,.84)),tw:.05+.2*sm(p,.05,.8),air:.34,t},x)};
 const runB=(p,ms,k,x)=>Object.assign(FBB(),{lv:LB-.2*k*cB(p)-.02*sm(p,.08,.2),pull:1-sm(p,.08,.74)*.98,fill:sm(p,.08,.21)*(1-sm(p,.78,.88)),v:6.2*Math.sqrt(k)*rB(p),pud:k*cB(p),air:.3,t:2+p*ms/1000},x);
 /* 붓는 비커: (x,y)에 주둥이가 오도록 기울임 */
 function pourer(p,c,op){const g=G(),b=beaker(c,op),st=W.stream(p,c);g.add(b);p.add(g);return{g,b,set(on,k,h,X,Y,to,flow,r){g.visible=on;if(on){b.rotation.z=-k;b.w.set(h,-k);const lx=.8,ly=1.68,cx=lx*Math.cos(k)+ly*Math.sin(k),cy=-lx*Math.sin(k)+ly*Math.cos(k);g.position.set(X-cx,Y-cy,0)}st.set([X+.02,Y-.02,0],to,r||.05,on&&flow)}}}

 /* ── 준비물 ── */
 function coat(eye){const g=G(),w=std('#F6F6F3',{roughness:.92});[[1.5,.16,1.15,0],[1.42,.14,1.08,.17]].forEach(q=>M(g,rbox(q[0],q[1],q[2],.12),w,0,q[3],0));contact(g,.05,.05,2.3,1.9,.4);const b=smallBox('실험용 장갑','#7FB4C9',.9,.4,.45);b.position.set(.26,.31,-.3);b.rotation.y=-.12;g.add(b);
  if(eye){const q=G(),fm=phy('#4C5A66',{roughness:.4,clearcoat:.4}),ln=W.clear('#DCE9EE',{opacity:.24,roughness:.05},{edge:'#6F8E9B',k:.6});[-.3,.3].forEach(x=>{const r=M(q,tor(.23,.04),fm,x,.24,0);r.scale.set(1.12,.88,1);const l=M(q,new T.CircleGeometry(.22,30),ln,x,.24,0,1);l.scale.set(1.12,.88,1);const s=M(q,box(.04,.05,.6),fm,x*1.9,.28,-.3);s.rotation.y=x>0?-.08:.08});M(q,box(.12,.05,.05),fm,0,.28,0);q.position.set(-.1,.31,.4);q.rotation.x=-.22;q.rotation.y=.1;g.add(q)}return g}
 function flask(){const g=G();M(g,lat([[0,0],[.4,0],[.44,.05],[.44,1.12],[.36,1.3],[.3,1.34]],48),phy('#A9553D',{roughness:.38,clearcoat:.5,metalness:.15}));M(g,cyl(.31,.33,.3,40),steel,0,1.48,0);contact(g,.06,.05,1.6,1.3,.45);return g}
 const yog=(ma)=>W.vessel([[.34,.04],[.37,.1],[.37,.42],[.32,.56],[.37,.7],[.37,.92],[.24,1.08],[.24,1.2]],.02,ma||phy('#EFE3D3',{roughness:.45,side:T.DoubleSide}));
 function item(k){const g=G(),put=(o,x,y,z,ry,s)=>{o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
  if(k==='pet'){const q=G(),r=G(),b=W.vessel(PB,.018,petM);W.order(b,3);r.add(b);const n=M(r,tor(.27,.03),petM,0,3.72,0,1);n.rotation.x=Math.PI/2;const c=capA();c.position.y=3.78;r.add(c);const hg=G();const a=M(hg,tor(.06,.02),ringM,0,0,0,1),h=M(hg,new T.CircleGeometry(.055,20),holeM,0,0,.004,1);a.renderOrder=h.renderOrder=5;hg.position.set(Math.sin(.35)*.67,HY,Math.cos(.35)*.67);hg.rotation.y=.35;r.add(hg);r.rotation.z=-Math.PI/2;r.position.set(-2,.66,0);q.add(r);put(q,0,0,0,.1,.5);contact(g,.05,.05,2.8,1.1,.42)}
  else if(k==='pen')put(penSide('#2B3036',true),0,0,0,.35,.72);
  else if(k==='cold'){const b=beaker(DYE,.62);b.w.set(1.0,0);put(b,0,0,0,.4,.72);contact(g,.06,.05,1.7,1.4,.4)}
  else if(k==='hot')put(flask(),0,0,0,0,.88);
  else if(k==='tank'){const t=tank(4.2,2.9,1.5);put(t,0,0,0,.12,.46)}
  else if(k==='beaker'){put(beaker(null),0,0,0,.4,.72);contact(g,.06,.05,1.7,1.4,.36)}
  else if(k==='gear')put(coat(1),0,0,0,.08);else if(k==='coat')put(coat(),0,0,0,.12);
  else if(k==='jar'){const b=W.vessel(JB,.03);W.order(b,3);put(b,0,0,-.1,0,.52);contact(g,.06,.05,1.5,1.25,.4)}
  else if(k==='lid'){const l=lidB();l.rotation.x=.0;put(l,0,0,0,.2,1.05);contact(g,.05,.05,1.9,1.6,.45)}
  else if(k==='straw'){[[0,.2],[.28,-.12]].forEach((q,i)=>{const s=G(),t=straw(.32);t.fill(0);t.rotation.set(-Math.PI/2+.0,0,0);t.position.set(-.8,0,1.9);s.add(t);s.scale.setScalar(.5);s.position.set(q[0]-.1,.05,q[1]);s.rotation.y=-1.1+i*.12;g.add(s)});contact(g,0,.04,2.2,1.3,.26)}
  else if(k==='tube'){const P=[];for(let i=0;i<=40;i++){const a=i/40*TAU*1.8,r=.5+.012*i;P.push([Math.cos(a)*r*1.15,.09+.005*i,Math.sin(a)*r*.8])}M(g,new T.TubeGeometry(path(P),140,.085,12),tubeM);contact(g,.04,.05,2.7,2,.36)}
  else if(k==='syr'){const s=syringe();s.set(.5);s.position.set(-2,.32,0);const q=G();q.add(s);put(q,0,0,0,.25,.46);contact(g,.03,.05,2.5,1,.34)}
  else if(k==='tray'){const m=phy('#D9DDD6',{roughness:.5,clearcoat:.2}),t=G();M(t,ext(rshape(4.7,2.9,.4),.07,.02),m);const r=rshape(4.8,3,.42);r.holes.push(new T.Path(rshape(4.6,2.8,.36).getPoints(10).reverse()));M(t,ext(r,.24,.015),m);put(t,0,0,0,.1,.44);contact(g,.05,.05,2.8,1.9,.36)}
  else if(k==='yog'){const b=yog();put(b);contact(g,.05,.04,1.2,1,.42)}
  else if(k==='clay')put(clayLump('#8FA68A',.36,3));else if(k==='sci')put(scissors(),0,.03,.1,-.5,.8);
  return g}

 /* 설계도 종이: 연필 그림 */
 function plan(d,pic){return tex(canvas(1024,720,(x,w,h)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,w,h);x.strokeStyle='#DCE5E8';x.lineWidth=1.5;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*w/20,0);x.lineTo(i*w/20,h);x.stroke()}for(let i=1;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}
   const ln=(p,k,c)=>{x.strokeStyle=c||'#4A5058';x.lineCap=x.lineJoin='round';for(let r=0;r<2;r++){x.globalAlpha=r?.45:.9;x.lineWidth=k||5;x.beginPath();p.forEach((q,i)=>{const X=q[0]+(rnd(i+r*9,3)-.5)*4,Y=q[1]+(rnd(i+r*9,4)-.5)*4;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}x.globalAlpha=1},arw=(a,b,c)=>{ln([a,b],6,c);const t=Math.atan2(b[1]-a[1],b[0]-a[0]);ln([[b[0]-22*Math.cos(t-.5),b[1]-22*Math.sin(t-.5)],b,[b[0]-22*Math.cos(t+.5),b[1]-22*Math.sin(t+.5)]],6,c)},BL='#3F7F9C',GR='#1F8060',curve=(v,n)=>Array.from({length:13},(q,i)=>[v[0]+n*i/12,v[1]+v[2]*i*i/144]);
   if(d==='A'){ln([[466,72],[466,120],[400,190],[394,240],[394,640],[590,640],[590,240],[584,190],[518,120],[518,72]],6);ln([[456,46],[528,46],[528,76],[456,76],[456,46]],6);ln([[396,410],[588,410]],5,BL);ln([[250,480],[250,672],[840,672],[840,480]],5);ln(curve([592,540,100],120),6,BL);arw([330,90],[392,210],'#B4603F');arw([492,250],[492,380],GR);if(PIC[pic]){x.save();x.translate(590-739*.245,540-717*.245);x.scale(.245,.245);x.strokeStyle='#4A5058';x.lineWidth=17;x.stroke(new Path2D(PIC[pic]));x.restore()}}
   else if(d==='B'){ln([[424,230],[380,270],[374,320],[374,620],[640,620],[640,320],[634,270],[590,230]],6);ln([[406,180],[608,180],[608,230],[406,230],[406,180]],6);ln([[376,380],[638,380]],5,BL);ln([[552,590],[552,120],[580,96],[720,104]],7);ln([[460,300],[460,120],[400,80],[280,150],[236,380],[250,560]],8);ln([[222,560],[278,560],[278,660],[222,660],[222,560]],6);ln(curve([724,106,220],90),6,BL);arw([500,280],[500,360],GR)}
  }))}
 const paper=(p,d,w,z,pic)=>{const pm=std('#FFFFFF',{map:plan(d,pic),roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.1}),m=new T.Mesh(box(w,.025,w*.703),[paperM,paperM,pm,paperM,paperM,paperM]);m.position.set(0,.03,z||0);m.castShadow=m.receiveShadow=true;p.add(m);return m};

 const cam=(d,n)=>d==='A'?{x:.05,y:2.05,z:0,w:n?2.35:3,h:2.35,pit:.2}:{x:.45,y:1.95,z:.6,w:n?3.25:3.6,h:2.5,pit:.24};
 const TK=[-.72,.07],mix=(a,b,k)=>{const o={pit:a.pit};for(const q of ['x','y','z','w','h'])o[q]=lerp(a[q],b[q],k);return o};
 const MK={
  pick(){const g=G(),a=devA(),b=devB(),c=G();a.set(Object.assign(FA(),{pic:'ele'}));b.set(FBB());paper(c,'',2.6,0);const pc=pencil();pc.rotation.set(-Math.PI/2+.04,0,.6);pc.position.set(.55,.12,.75);c.add(pc);contact(c,.05,.05,3.3,2.5,.28);g.add(a.g,b.g,c);
   const L=[lab(a.g,'물뿌리개',0,0,1.9,{sel:'A'}),lab(b.g,'물 펌프',.5,0,2.55,{sel:'B'}),lab(c,'우리 모둠 생각대로',0,0,1.4,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:1.1,z:1.5,w:3.05,h:3.7,pit:.5}:{x:0,y:1.55,z:.6,w:6.8,h:2.5,pit:.28},pose(s,p,t){a.g.position.set(s.nar?-1.55:-4.3,0,s.nar?.2:.5);b.g.position.set(s.nar?1.25:-.35,0,s.nar?-.1:0);c.position.set(s.nar?0:4.6,0,s.nar?4.1:.6);a.g.scale.setScalar(s.nar?.62:.92);b.g.scale.setScalar(s.nar?.62:.86);L.forEach(l=>l.sel=s.id===l.o.sel);[[a.g,'A'],[b.g,'B'],[c,'C']].forEach(q=>{const on=s.id===q[1];q[0].position.y=on&&!RM?ease((t-s.t1)/420)*.12:on?.12:0});L[0].p.position.z=s.nar?2.9:1.9;L[1].p.position.z=s.nar?3.2:2.65},live:s=>!!s.id&&performance.now()-s.t1<600,hit:[{o:a.g,sel:'A'},{o:b.g,sel:'B'},{o:c,sel:'C'}]}},
  /* 구멍·빨대 끝의 자리 */
  where(){const g=G(),a=devA(),b=devB();g.add(a.g,b.g);const l=(d,t,x,y,z,k)=>lab(d.g,t,x,y,z,{sel:k});
   const LA=[l(a,'뚜껑',.1,4.0,.3,'cap'),l(a,'공기가 있는 곳',.95,2.62,.5,'mid'),l(a,'물에 잠기는 곳',.95,1.12,.5,'low')],LB_=[l(b,'물 위 공기 속',1.75,2.4,.6,'air'),l(b,'물속 아래쪽',1.95,1.22,.6,'deep'),l(b,'바닥에 꼭 붙게',1.85,.34,.8,'floor')];
   const up=lab(a.g,'공기',-1.95,2.6,.4),wt=lab(a.g,'차가운 물',-2.1,1.1,.4),ub=lab(b.g,'공기',-1.35,2.4,.6),wb=lab(b.g,'물',-1.3,1.1,.6);[up,wt,ub,wb].forEach(q=>q.free=1);
   return{g,fit:s=>cam(s.d,s.nar),pose(s){a.g.visible=s.d==='A';b.g.visible=s.d==='B';const H={cap:4.3,mid:2.1,low:HY}[s.pick];a.set(Object.assign(FA(),{pic:'',hole:s.lab?(H||null):null,air:.26}));b.set(Object.assign(FBB(),{air:.24,tip:{air:2.2,floor:.1,deep:.32}[s.pick]||.32,put:1}));up.on=ub.on=wt.on=wb.on=!s.lab;up.p.position.x=s.nar?-1.55:-1.95;wt.p.position.x=s.nar?-1.5:-2.1;LA.concat(LB_).forEach(q=>{q.on=!!s.lab;q.sel=s.pick===q.o.sel;q.ok=q.sel&&s.ok})}}},
  draw(){const g=G(),S={};const pc=pencil();pc.rotation.set(-Math.PI/2+.05,0,.75);pc.position.set(2.65,.13,1.2);pc.scale.setScalar(1.25);g.add(pc);contact(g,2.2,.75,2.6,1.7,.22);const j=yog();j.position.set(-3.3,0,-.8);g.add(j);contact(g,-3.25,-.75,1.2,1,.38);const s2=penSide('#2B3036',true);s2.position.set(-3.35,0,1);s2.rotation.y=1.1;s2.scale.setScalar(.62);g.add(s2);contact(g,0,.1,6.2,4.4,.3);
   return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?2.55:4.1,h:1.9,pit:.95}),pose(s){const k=s.d+'_'+(s.d==='A'?s.pic:'');if(!S[k])S[k]=paper(g,s.d,4.7,0,s.pic);for(const q in S)S[q].visible=q===k}}},
  kit:()=>kitScene(id=>KIT[id],item),
  A(){const g=G(),d=devA();g.add(d.g);const cold=pourer(g,DYE,.62),hot=pourer(g,null,.34),mp=pen('#2B3036',true),mg=G();mg.add(mp);mg.scale.setScalar(.8);g.add(mg);const ar=curveArrow([[1.75,.98,.95],[1.35,.92,.72],[.86,.85,.46]],.045),ar2=curveArrow([[.86,.85,.46],[1.3,1.0,.7],[1.75,1.25,.95]],.045);g.add(ar,ar2);
   const l1=lab(g,'구멍',1.15,1.02,.7),l2=lab(g,'손가락으로 막아요',2.1,1.42,.95),l3=lab(g,'손가락을 떼요',2.1,1.62,.95),l4=lab(g,'구멍',.62,1.2,.75);
   let near=0;return{g,fit:s=>{const n=s.nar,q=s.still?6:s.st,c={x:.3,y:2.0,z:0,w:n?2.55:3,h:2.35,pit:.15};return q===1?{x:.15,y:1.95,z:0,w:n?2.1:2.8,h:2.3,pit:.16}:q===2?mix({x:.3,y:2.75,z:0,w:n?2.6:3.2,h:3.05,pit:.15},c,near):q===3?mix({x:.3,y:2.4,z:0,w:n?2.55:3,h:2.75,pit:.15},c,near):q===4?mix({x:0,y:2.65,z:0,w:n?2.4:3,h:2.95,pit:.2},cam('A',n),near):q===5?{x:n?-.62:-.25,y:2.72,z:0,w:n?2.75:3.2,h:3.12,pit:.19}:cam('A',n)},
    pose(s,p,t){near=sm(p,s.st===2?.86:.62,1);const st=s.still?5:s.st,q={pic:s.pic,t:p*5};
     if(st===1){q.lv=0;q.dr=PIC[s.pic]?sm(p,.08,.9):1}
     else if(st===2)q.lv=LV*sm(p,.24,.84);
     else if(st===3){q.lv=LV;q.cap=cl(p/.68)}
     else if(st===4){Object.assign(q,FA(),{in:ease(sm(p,.06,.9))})}
     else Object.assign(q,FA(),s.still?{tw:0}:{wet:sm(p,.62,.95),tw:.04*sm(p,.8,1),wy:lerp(3.2,3.2,1)});
     d.set(q);
     const dw=st===1&&p>.03&&p<.97&&!!PIC[s.pic];mg.visible=dw;if(dw){const a=D0+DL*q.dr,y=1.15+.42*Math.sin(p*34);mg.position.set(Math.sin(a)*.68,y,Math.cos(a)*.68);mg.rotation.set(.85*Math.cos(a),0,-.95*Math.sin(a)-.15)}
     const c2=st===2&&p<.99,f=sm(p,.04,.22)*(1-sm(p,.86,.98));cold.set(c2,lerp(.15,1.02,f),lerp(1.12,.34,sm(p,.24,.84)),-.12-(1-f)*.7,4.42,[.02,.1+LV*sm(p,.24,.84),0],p>.2&&p<.87,.052);
     const h=st===5&&!s.still,k=sm(p,.05,.5);hot.set(h,lerp(.12,.86,k),lerp(1.2,1.02,sm(p,.5,1)),TK[0]-.62-(1-k)*.5,4.35,[TK[0]-.3,3.5,0],p>.46,.06);
     ar.visible=l2.on=st===2;ar2.visible=l3.on=st===3&&p>.72;l1.on=st===1;l4.on=(st===4&&p>.95)||(st===5&&!s.still);l2.p.position.x=l3.p.position.x=s.nar?1.45:2.1;l2.p.position.y=s.nar?1.5:1.42}}},
  B(){const g=G(),d=devB();g.add(d.g);const cold=pourer(g,DYE,.62),l=lab(g,'빨대 끝',1.55,.62,.7),l2=lab(g,'고무관 끝',-1.0,2.42,.75),ar=curveArrow([[3.1,.92,1.95],[2.4,.92,1.95],[1.5,.92,1.95]],.055);g.add(ar);
   let near=0;return{g,fit:s=>{const n=s.nar,q=s.still?6:s.st,c={x:.45,y:1.9,z:0,w:n?2.75:3.2,h:2.45,pit:.2};return q===1?mix({x:.5,y:2.3,z:0,w:n?2.7:3.2,h:2.85,pit:.2},{x:.8,y:1.5,z:0,w:n?2.7:3,h:2.05},near):q===2?mix({x:.45,y:3.25,z:0,w:n?2.75:3.2,h:3.65,pit:.2},{x:.4,y:2.75,z:0,w:n?2.75:3.2,h:3.15},near):q===3?mix({x:.4,y:3.3,z:0,w:n?2.75:3.2,h:3.7,pit:.2},c,near):cam('B',n)},
    pose(s,p){near=sm(p,s.st===1?.86:.6,1);const st=s.still?5:s.st;let q;
     if(st===1)q={lv:LB*sm(p,.24,.84)};else if(st===2)q={lv:LB,top:0,put:cl(p/.92)};else if(st===3)q={lv:LB,top:p};else if(st===4)q={lv:LB,top:1,syr:p<.45?null:ease(sm(p,.45,.95)),lie:1,pull:lerp(.05,1,sm(p,.04,.42))};else q=FBB();
     d.set(q);const f=sm(p,.04,.22)*(1-sm(p,.86,.98));cold.set(st===1&&p<.99,lerp(.15,1.0,f),lerp(1.3,.3,sm(p,.24,.84)),-.2-(1-f)*.7,3.7,[.05,.2+LB*sm(p,.24,.84),0],p>.2&&p<.87,.06);
     l.on=l2.on=st===3&&p>.96;ar.visible=st===5&&!s.still}}},
  run(){const g=G(),a=devA(),b=devB();g.add(a.g,b.g);const hot=pourer(g,null,.34),L1=lab(g,'늘어난 공기',-2.35,2.3,.3),L2=lab(g,'압력이 높아진 공기',-1.7,2.35,.7),ar=curveArrow([[TK[0],2.6,.72],[TK[0],2.25,.72],[TK[0],1.85,.72]],.045),ab=curveArrow([[-.35,2.55,.86],[-.35,2.3,.86],[-.35,1.98,.86]],.045);g.add(ar,ab);
   return{g,fit:s=>s.d==='A'?{x:s.nar?-.38:.05,y:2.55,z:0,w:s.nar?2.85:3,h:3.0,pit:.16}:Object.assign(cam('B',s.nar),{pit:.2}),pose(s,p){const A=s.d==='A',on0=(p*=HF);a.g.visible=A;b.g.visible=!A;const on=p>.2&&p<.97;L1.on=A&&p>.2;L2.on=!A&&p>.16&&p<.8;L1.p.position.x=s.nar?-1.75:-2.35;L2.p.position.x=s.nar?-1.45:-1.9;L2.p.position.y=2.35;ar.visible=A&&on;ab.visible=!A&&p>.16&&p<.78;
     if(A){a.set(runA(p,s.ms||11000,1,{pic:s.pic}));const k=1-sm(p,.78,.95);hot.set(p<.96,lerp(.12,.95,k),lerp(1.2,.55,sm(p,0,.78)),TK[0]-.55-(1-k)*.8,4.3,[TK[0]-.3,3.5,0],p<.8,.06)}else{hot.set(false,0,0,0,0,[0,0,0],false);b.set(runB(p,s.ms||11000,1))}}}},
  cmp(){const g=G(),S={};const la=lab(g,'고치기 전',0,0,0),lb2=lab(g,'고친 뒤',0,0,0);lb2.sel=true;
   return{g,fit:s=>s.d==='A'?{x:s.nar?-.35:0,y:2.05,z:.3,w:s.nar?4.5:5,h:3.15,pit:.2}:{x:.35,y:1.5,z:.8,w:s.nar?5.2:6.1,h:2.9,pit:.24},
    pose(s,p){p*=HF;const A=s.d==='A',k=s.d;for(const q in S)S[q].g.visible=q===k;if(!S[k]){const q=G(),f=()=>A?devA({tw:3.6,bx:-.62}):devB(),a=f(),b=f();q.add(a.g,b.g);const P=A?[a,b].map(d=>pourer(d.g,null,.34)):[];g.add(q);S[k]={g:q,D:[a,b],P}}
     const o=S[k],ms=s.ms||10000,x=A?(s.nar?1.95:2.45):(s.nar?2.6:3.05);const cd=A&&s.v==='cold';la.t='고치기 전'+(cd?'|그냥 쓴 병':'');lb2.t='고친 뒤'+(cd?'|차갑게 한 병':'');o.D.forEach((d,i)=>{d.g.position.set((i?1:-1)*x,0,0);d.g.scale.setScalar(A&&s.nar?.92:.88);const v=s.v;
      if(A){let f,Y=4.3,X=-1.17,to=[-.92,3.5,0],pr=1,end=.8,h=1.2;
       if(v==='cold')f=runA(p,ms,i?1.35:.7);
       else if(v==='lid')f=i?runA(p,ms,1):Object.assign(FA(),{lv:lerp(LV,HY-.05,Math.min(1,p*1.25)*(2-Math.min(1,p*1.25))),v:p<.8?13*(1-p/.8)+.01:0,gap:.12,air:.34,tw:.12*p,t:p*10});
       else if(v==='amt'){f=runA(p,ms,i?1:.38);if(!i)f.lv=2.95-.03*cA(p)}
       else{f=runA(p,ms,i?1:.3);if(!i){Y=2.25;X=-1.62;to=[-1.24,1.25,0];f.wy=1.2}}
       f.pic=s.pic;d.set(f);const no=v==='lid'&&!i,e=1-sm(p,.78,.95);o.P[i].set(!no&&p<.96,lerp(.12,.95,e),lerp(1.2,.55,sm(p,0,.78)),X-(1-e)*.6,Y,to,p<.8,.06)}
      else{let f;if(v==='leak')f=i?runB(p,ms,1):runB(p,ms,.25,{v:0,pud:0,gap:1,hiss:p>.1&&p<.74?[.5,3.1,.3]:null,fill:.55*sm(p,.08,.24)*(1-sm(p,.76,.84))});else if(v==='deep')f=i?runB(p,ms,1):Object.assign(FBB(),{tip:2.2,lv:LB,air:.3,pull:1-sm(p,.08,.74)*.98,t:p*10,fill:0});else f=runB(p,ms,i?1:.35,i?{}:{pull:.38*(1-sm(p,.08,.45)),v:6.2*sm(p,.2,.26)*(1-sm(p,.4,.46)),fill:sm(p,.08,.21)*(1-sm(p,.46,.56))});d.set(f)}});
     const z=A?1.95:2.75;la.p.position.set(-x+(A?0:.5),0,z);lb2.p.position.set(x+(A?0:.5),0,z)}}},
  idea(){const g=G();cmat(g,11.4,4.9,0,.2,.006);const P=[['yog',-4.6,-.7,1.05],['syr',-2.5,-.8,1.1],['tube',.05,-.8,.95],['straw',2.2,-.75,1.1],['cold',4.4,-.8,1],['clay',-4.5,1.35,1.2],['pet',-2.3,1.35,1.05],['sci',.35,1.35,1],['tray',2.1,1.3,.8]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]});const pg=G();paper(pg,'',1.95,0);const pc=pencil();pc.rotation.set(-Math.PI/2+.04,0,.7);pc.position.set(.5,.12,.6);pg.add(pc);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.15,h:3.3,pit:.85}:{x:0,y:.35,z:.3,w:5.8,h:2.1,pit:.62},pose(s){P.forEach((q,i)=>{const[k,x,z,c]=q[1];q[0].scale.setScalar(c*(s.nar?.78:1));q[0].position.set(s.nar?((i%3)-1)*2.05:x,0,s.nar?(Math.floor(i/3)-1.5)*1.85:z)});pg.position.set(s.nar?0:4.3,0,s.nar?2.85:1.35)}}},
  one(){const g=G(),a=devA(),b=devB();g.add(a.g,b.g);b.set(FBB());return{g,fit:s=>s.id==='A'?{x:0,y:2.05,z:0,w:2.6,h:2.3,pit:.2}:{x:.4,y:1.9,z:.6,w:3.4,h:2.4,pit:.24},pose(s){a.set(Object.assign(FA(),{pic:s.pic}));a.g.visible=s.id==='A';b.g.visible=s.id==='B'}}}
 };
 return MK};
