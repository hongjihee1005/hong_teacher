/* 물을 얻는 장치 입체 장면. 단위 1 = 약 5 cm */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,sph,tor,cl,ease,sm,lerp,ext,rbox,contact,paperM,steel,cane,sheet,cmat,curveArrow,canvas,tex,FF,lab,scissors,smallBox,glue,pencil,kitScene}=K,W=WET(K);
 const DYE='#56631A',TAU=Math.PI*2,frac=x=>x-Math.floor(x);
 const woodM=std('#D9B27C',{roughness:.62});

 /* ── ㉠ 큰 그릇 · 작은 컵 · 비닐 랩 · 구슬 ── */
 function devA(o){o=Object.assign({R:1.9,H:1.42,n:96},o||{});const g=G(),{R,H}=o,b=W.bowl(R,H),wt=W.water(b,DYE,.86),c=W.cup(.5,.72),cw=W.water(c),f=W.film(R,H,y=>b.rAt(y)+.045),mb=W.marble(null,.16);W.order(b,4);W.order(wt,1);W.order(c,3);W.order(cw,2);
  const cg=G();cg.add(c,cw);g.add(b,wt,cg,f,mb);const sh=contact(g,.18,.1,R*2.9,R*2.45,.42),B=W.Beads(g,o.n+14),D=W.Dots(g,60);
  const Q={g,b,f,mb,cg,sh};let C=null;
  /* s: lv 물 높이 · cup 컵이 내려온 정도(0~1, null 없음) · fm 랩(0~1, null 없음) · mb 구슬(0~1, null 없음) · mx 구슬 자리 · gap 빈틈 · bd 맺힌 물방울(0~1) · vp 수증기 점(0~1) · t 흐른 시간(초) · run 흘러 떨어지는 물방울 · cw 컵의 물 */
  Q.set=s=>{const lv=s.lv||0;wt.set(lv);const wy=wt.top(lv);cg.visible=s.cup!=null;if(cg.visible){cg.position.set(0,.03+(1-s.cup)*1.5,0);cw.set(s.cw||0)}
   f.visible=s.fm!=null;const mx=s.mx||0,press=s.mb==null?0:sm(s.mb,.62,1),d=press*.4;if(f.visible)f.set({mx:mx*press,d:Math.max(.0001,d),up:(1-s.fm)*.62,gap:s.gap||0});
   mb.visible=s.mb!=null;if(mb.visible)mb.position.set(mx,lerp(H+1.05,H+.05+.16,Math.min(1,s.mb/.62))-d-(s.mb<.62?0:0),0);
   const n=Math.round((s.bd||0)*o.n);for(let i=0;i<o.n;i++){if(i>=n||!f.visible){B.put(i,0,-9,0,.001);continue}const q=.1+.84*Math.sqrt(rnd(i,1)),a=rnd(i,2)*TAU,p=f.at(q,a),gr=.55+.45*Math.sin((s.t||0)*.5+i)*0+.45*rnd(i,4),k=cl((s.bd*o.n-i)/12);B.put(i,p[0],p[1]-.02,p[2],(.03+.042*rnd(i,3))*gr*k*1.35,.78)}
   for(let i=0;i<14;i++){const j=o.n+i;if(!s.run||!f.visible){B.put(j,0,-9,0,.001);continue}const T0=3.4+rnd(i,6)*1.6,ph=frac((s.t||0)/T0+rnd(i,7)),a=rnd(i,8)*TAU,q0=.35+.5*rnd(i,9);let p,z=.055;if(ph<.3){p=f.at(q0,a);z=.02+.04*ph/.3}else if(ph<.8){p=f.at(lerp(q0,.02,Math.pow((ph-.3)/.5,1.5)),a);z=.06}else{const e=(ph-.8)/.2,tp=f.at(.02,a),bt=Math.abs(tp[0])<.45&&s.cup!=null?cg.position.y+cw.top(s.cw||0):wy;p=[tp[0],lerp(tp[1]-.05,bt,e*e),tp[2]];z=.06}B.put(j,p[0],p[1]-.03,p[2],i<Math.ceil(9*s.run)?z:.001,ph>.8?1.25:.85)}B.done();
   for(let i=0;i<60;i++){if(!s.vp||i>=60*s.vp){D.put(i,0,-9,0,.001);continue}const ph=frac((s.t||0)/(3.2+rnd(i,11)*1.4)+rnd(i,12)),a=rnd(i,13)*TAU,rr=(.62+(b.rAt(wy)-.7)*Math.sqrt(rnd(i,14)));let x=Math.cos(a)*rr,z=Math.sin(a)*rr,top=f.visible?f.at(Math.min(.98,rr/R),a)[1]-.05:H+.6,y=lerp(wy+.02,top,ph),e=Math.sin(Math.PI*ph);
     if(s.gap&&i%3===0){const A=.55,u=cl((ph-.35)/.4),v=cl((ph-.7)/.3);x=lerp(x,Math.cos(A)*R*1.0,u);z=lerp(z,Math.sin(A)*R,u);y=lerp(y,H+.12,u)+v*.9;x+=v*.7;z+=v*.35;e=1-Math.pow(v,3)}
     D.put(i,x+Math.sin(ph*6+i)*.05,y,z,.024*Math.min(1,e*2)+.001)}D.done()};
  return Q}

 /* ── ㉡ 나무젓가락 틀 · 그물망 · 아이스 큐브 · 물통 ── */
 const netT=(()=>{const t=new T.CanvasTexture(canvas(128,128,x=>{x.clearRect(0,0,128,128);x.strokeStyle='#4F7F78';x.lineWidth=8;x.lineCap='round';x.beginPath();x.moveTo(0,0);x.lineTo(128,128);x.moveTo(128,0);x.lineTo(0,128);x.stroke();x.fillStyle='#3F6C66';[[0,0],[128,0],[0,128],[128,128],[64,64]].forEach(q=>{x.beginPath();x.arc(q[0],q[1],10,0,7);x.fill()})}));t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.repeat.set(26,11);return t})();
 const netM=new T.MeshStandardMaterial({map:netT,transparent:true,side:T.DoubleSide,depthWrite:false,roughness:.7,emissive:'#4F7F78',emissiveIntensity:.12});
 const cubeM=std('#AEBAC3',{metalness:.55,roughness:.28,envMapIntensity:1.05}),cubeG=rbox(.44,.44,.44,.07);
 const stick=(p,a,b)=>cane(p,a,b,.062,woodM,.042);
 const CP=[[-.24,2.0,.14,.3],[.25,1.98,.1,-.35],[0,2.02,-.33,.9],[-.42,2.45,-.14,.7],[.06,2.46,.33,.12],[.47,2.44,-.08,1.1],[-.05,2.47,-.46,.4],[.2,2.88,.02,.5]];
 function devB(o){o=Object.assign({w:1.05,cubes:8,tie:.13},o||{});const g=G(),top=G(),{w}=o,TY=3.05;g.add(top);
  /* 틀: 젓가락 넷 + 모서리 고무줄 */
  const S=[[[-w-.42,0,w],[w+.42,0,w]],[[-w-.42,0,-w],[w+.42,0,-w]],[[-w,.1,-w-.42],[-w,.1,w+.42]],[[w,.1,-w-.42],[w,.1,w+.42]]].map(q=>{const s=G();stick(s,q[0],q[1]);top.add(s);return s});
  const bands=[[-1,-1],[1,-1],[1,1],[-1,1]].map(q=>{const e=G();[1,-1].forEach(k=>{const r=M(e,tor(.115,.024),W.bandR,0,.05,0);r.rotation.set(.5,k*.785,0);const r2=M(e,tor(.105,.02),W.bandR,0,.04,0);r2.rotation.set(-.35,k*.785,0)});e.position.set(q[0]*w,0,q[1]*w);top.add(e);return e});
  /* 그물망: 네모 틀에서 둥글게 모여 아래가 묶임 */
  const A=64,N=30,ge=new T.PlaneGeometry(1,1,A,N),net=M(top,ge,netM);net.castShadow=true;net.renderOrder=5;net.frustumCulled=false;
  const netAt=(v,a,ti)=>{const c=Math.cos(a),s=Math.sin(a),sq=w*.97/Math.max(Math.abs(c),Math.abs(s)),u=v/.84,r=v<.84?(()=>{const body=lerp(sq,.86*w/1.05,sm(u,0,.42)),tp=lerp(body,.13+(1-ti)*.62,Math.pow(cl((u-.46)/.54),1.9));return tp})():lerp(.13+(1-ti)*.62,.3+(1-ti)*.42,(v-.84)/.16)*(1+.12*Math.sin(a*6)*(v-.84)/.16);return[c*r,-v*1.92,s*r]};
  let tk=-1;const setNet=ti=>{if(ti===tk)return;tk=ti;const p=ge.attributes.position;for(let j=0;j<=N;j++)for(let i=0;i<=A;i++){const q=netAt(j/N,i/A*TAU,ti);p.setXYZ(j*(A+1)+i,q[0],q[1],q[2])}p.needsUpdate=true;ge.computeVertexNormals()};setNet(1);
  const eb=W.elastic(top,.135,.026,0,-1.92*.84,0,3);
  /* 다리 */
  const legs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(q=>{const s=G();stick(s,[q[0]*(w-.04),TY+.36,q[1]*(w-.04)],[q[0]*(w+.52),0,q[1]*(w+.52)]);g.add(s);return s});
  /* 물통 */
  const tg=G(),tk2=W.cup(.72,.82,W.plasM),tw=W.water(tk2);W.order(tk2,3);W.order(tw,2);tg.add(tk2,tw);const ts=contact(tg,.1,.06,2.3,1.95,.4);g.add(tg);
  const cu=CP.slice(0,o.cubes).map((q,i)=>{const m=M(g,cubeG,cubeM,q[0],0,q[2]);m.rotation.y=q[3];return m});
  const sh=contact(g,.15,.08,5,4.2,.22),B=W.Beads(g,150),D=W.Dots(g,46),Q={g,top,tg,legs,net,sh,TY};
  /* s: fr 틀(0~1) · nt 그물망(0~1) · leg 세우기(0~1) · tank 물통(0~1) · tx 물통 자리 · cu 큐브(0~1) · bd 맺힘 · vp 점 · run · t · tw 통의 물 · ti 묶인 정도 */
  Q.set=s=>{const lg=s.leg==null?0:s.leg,up=lerp(s.low?.35:TY,TY,sm(lg,0,.5)),ti=s.ti==null?1:s.ti,y0=s.low&&!lg?(s.nt!=null?2.15:.35):up;const Y=s.low?lerp(s.nt!=null||s.leg!=null?2.15:.12,TY,s.leg!=null?sm(lg,0,.45):0):TY;top.position.y=Y;
   S.forEach((q,i)=>{const k=s.fr==null?1:sm(s.fr,i*.13,i*.13+.3);q.position.set(i<2?(1-k)*(i?-1:1)*1.5:(1-k)*(i>2?-1:1)*-1.15,(1-k)*.06,0);q.rotation.y=(1-k)*(i%2?.35:-.25)});bands.forEach((q,i)=>{const k=s.fr==null?1:sm(s.fr,.62+i*.07,.78+i*.07);q.visible=k>.02;q.scale.setScalar(lerp(2.1,1,k))});
   const nk=s.nt;net.visible=nk!=null;eb.visible=nk!=null&&nk>.62&&ti>.5;if(net.visible){const h=sm(nk,.05,.5);net.position.y=(1-h)*.7;net.scale.set(1,lerp(.55,1,h),1);setNet(Math.round(ti*sm(nk,.62,.95)*60)/60);const ek=sm(nk,.62,.95);eb.scale.set(lerp(4,1,ek),1,lerp(4,1,ek))}
   legs.forEach((q,i)=>{const k=s.leg==null?0:sm(s.leg,.42+i*.08,.68+i*.1);q.visible=k>0;q.position.y=0;q.position.x=(1-k)*(i%3?1:-1)*1.5});sh.visible=lg>.4;
   tg.visible=s.tank!=null;if(tg.visible){tg.position.set((s.tx||0)+(1-s.tank)*3.4,0,(1-s.tank)*.6);tw.set(s.tw||0)}
   cu.forEach((m,i)=>{const k=s.cu==null?0:cl((s.cu*(cu.length+1.6)-i)/2.4);m.visible=k>0;const y=CP[i][1]-.22+(Y-TY);m.position.y=y+(1-ease(k))*1.5;m.rotation.x=(1-k)*.9});
   const nb=110,cN=cu.length;for(let i=0;i<150;i++){if(i>=nb){const j=i-nb;if(!s.run||j>=12){B.put(i,0,-9,0,.001);continue}const ph=frac((s.t||0)/(3.6+rnd(j,6)*1.8)+rnd(j,7)),a=rnd(j,8)*TAU;let p,z=.05;const tip=netAt(1,a,ti);if(ph<.3){p=netAt(.45,a,ti);z=.018+.034*ph/.3}else if(ph<.8)p=netAt(lerp(.45,1,Math.pow((ph-.3)/.5,1.4)),a,ti);else{const e=(ph-.8)/.2,ty=Y+tip[1]-.03,hx=tip[0]*.9,on=tg.visible&&Math.abs(hx-(s.tx||0))<.66&&Math.abs(tip[2])<.66;B.put(i,hx,lerp(ty,on?tw.top(s.tw||0):.03,e*e),tip[2]*.9,j<12*s.run?.052:.001,1.25);continue}B.put(i,p[0]*1.02,Y+p[1],p[2]*1.02,j<12*s.run?z:.001);continue}
     const k=cl(((s.bd||0)*nb-i)/14);if(k<=0){B.put(i,0,-9,0,.001);continue}const z=(.026+.036*rnd(i,3))*k*1.3;
     if(i%2&&cN){const c=CP[(i>>1)%cN],f=Math.floor(rnd(i,20)*5),u=(rnd(i,21)-.5)*.36,v=(rnd(i,22)-.5)*.36,L=f===0?[u,.44,v]:[[.225,.22+u,v],[-.225,.22+u,v],[u,.22+v,.225],[u,.22+v,-.225]][f-1],ca=Math.cos(c[3]),sa=Math.sin(c[3]);B.put(i,c[0]+L[0]*ca+L[2]*sa,c[1]-.22+L[1],c[2]-L[0]*sa+L[2]*ca,z,.9)}
     else{const p=netAt(.3+.66*rnd(i,23),rnd(i,24)*TAU,ti);B.put(i,p[0]*1.01,Y+p[1],p[2]*1.01,z)}}B.done();
   for(let i=0;i<46;i++){if(!s.vp||i>=46*s.vp){D.put(i,0,-9,0,.001);continue}const ph=frac((s.t||0)/(3.4+rnd(i,31)*1.6)+rnd(i,32)),a=rnd(i,33)*TAU,p=netAt(.2+.6*rnd(i,34),a,1),R1=1+1.25*(1-ph);D.put(i,p[0]*R1+Math.sin(ph*5+i)*.06,Y+p[1]+(1-ph)*(rnd(i,35)-.3)*.7,p[2]*R1,.026*Math.min(1,Math.sin(Math.PI*ph)*2)+.001)}D.done()};
  return Q}
 const FA={lv:.42,cup:1,fm:1,mb:1},FB={leg:1,nt:1,tank:1,cu:1};

 /* ── 준비물 ── */
 function coat(){const g=G(),w=std('#F6F6F3',{roughness:.92});[[1.5,.16,1.15,0],[1.42,.14,1.08,.17]].forEach(q=>M(g,rbox(q[0],q[1],q[2],.12),w,0,q[3],0));const c=M(g,rbox(.62,.06,.34,.08),w,0,.31,.28);c.rotation.y=.02;[[-.1,.42],[.1,.42]].forEach(q=>M(g,cyl(.03,.03,.02,12),std('#C9CDD0'),q[0]*0,.38,q[1]-(q[0]>0?.28:0)));contact(g,.05,.05,2.3,1.9,.4);const b=smallBox('실험용 장갑','#7FB4C9',.95,.42,.55);b.position.set(.28,.31,-.22);b.rotation.y=-.12;g.add(b);return g}
 function item(k){const g=G(),put=(o,x,y,z,ry,s)=>{o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
  if(k==='bowl'){const b=W.bowl(1.05,.8);W.order(b,2);put(b);contact(g,.1,.06,2.9,2.5,.4)}
  else if(k==='dirty'){put(W.jug(DYE,1.05),0,0,0,-.4);contact(g,.06,.05,1.9,1.6,.45)}
  else if(k==='cup'){const c=W.cup(.46,.66);W.order(c,2);put(c);contact(g,.06,.05,1.5,1.25,.4)}
  else if(k==='roll')put(W.roll(),0,0,-.1,.14,.82);
  else if(k==='marble'){W.marble(g,.2).position.y=.2;contact(g,.05,.04,.75,.6,.5)}
  else if(k==='coat')put(coat(),0,0,0,.12);
  else if(k==='sticks'){for(let i=0;i<6;i++){const s=G();stick(s,[-.95,.06,0],[.95,.05,0]);put(s,.03*(i%2),i>4?.1:0,(i>4?.02:(i-2)*.2),.05*(i%3-1))}contact(g,0,.04,2.5,1.3,.35)}
  else if(k==='net'){for(let i=0;i<3;i++){const s=new T.Shape(),n=20;for(let j=0;j<=n;j++){const a=j/n*TAU,r=.8*(1+.07*Math.sin(a*5+i));s[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r*.72)}const q=new T.ShapeGeometry(s),uv=q.attributes.uv;for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*.42,uv.getY(j)*.95);const m=M(g,q,netM,0,.03+i*.05,0);m.rotation.x=-Math.PI/2+.02*i;m.rotation.z=i*.5}contact(g,.03,.04,2.1,1.7,.35)}
  else if(k==='band'){[[-.3,-.1,.26],[.28,.12,.3],[0,.38,.22],[.12,-.36,.24]].forEach((q,i)=>{const m=M(g,tor(q[2],.034),i%2?std('#D0A24E',{roughness:.6}):W.bandR,q[0],.036+.012*i,q[1]);m.rotation.x=-Math.PI/2;m.scale.y=.86});contact(g,.02,.04,1.7,1.5,.22)}
  else if(k==='sci')put(scissors(),0,.03,.1,-.5,.8);
  else if(k==='tank'){const c=W.cup(.62,.72,W.plasM);W.order(c,2);put(c);contact(g,.08,.05,2,1.7,.4)}
  else if(k==='ice'){[[-.3,0,.12,.2],[.26,0,.2,-.3],[.02,0,-.32,.6],[0,.44,0,.4]].forEach(q=>{const m=M(g,cubeG,cubeM,q[0],q[1],q[2]);m.rotation.y=q[3]});contact(g,.05,.05,1.9,1.7,.45)}
  return g}

 /* 설계도 종이: 연필 그림 */
 function plan(d){return tex(canvas(1024,720,(x,w,h)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,w,h);x.strokeStyle='#DCE5E8';x.lineWidth=1.5;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*w/20,0);x.lineTo(i*w/20,h);x.stroke()}for(let i=1;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}
   const ln=(p,k,c)=>{x.strokeStyle=c||'#4A5058';x.lineCap='round';x.lineJoin='round';for(let r=0;r<2;r++){x.globalAlpha=r?.45:.9;x.lineWidth=k||5;x.beginPath();p.forEach((q,i)=>{const X=q[0]+(rnd(i+r*9,3)-.5)*4,Y=q[1]+(rnd(i+r*9,4)-.5)*4;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}x.globalAlpha=1};const el=(X,Y,a,b,k)=>ln(Array.from({length:33},(q,i)=>[X+Math.cos(i/32*TAU)*a,Y+Math.sin(i/32*TAU)*b]),k);
   if(d==='A'){ln([[230,230],[262,430],[330,540],[690,540],[762,430],[794,230]],6);ln([[250,400],[430,400]],4);ln([[590,400],[776,400]],4);ln([[440,330],[452,530],[572,530],[584,330],[440,330]],5);const f=[];for(let i=0;i<=30;i++){const t=i/30,q=Math.abs(t*2-1);f.push([230+564*t,226+62*Math.pow(1-q,1.3)])}ln(f,5);el(512,266,20,20,5)}
   else if(d==='B'){ln([[320,150],[704,150]],8);ln([[340,120],[270,600]],7);ln([[684,120],[754,600]],7);ln([[352,154],[380,300],[492,440],[480,480]],5);ln([[672,154],[644,300],[532,440],[544,480]],5);ln([[486,440],[538,440]],8);for(let i=0;i<5;i++){ln([[360+i*18,190+i*48],[664-i*18,190+i*48]],2,'#8A929A')}[[440,250],[520,262],[470,320],[550,318]].forEach(q=>ln([[q[0],q[1]],[q[0]+52,q[1]],[q[0]+52,q[1]+52],[q[0],q[1]+52],[q[0],q[1]]],4));ln([[430,510],[442,600],[582,600],[594,510]],6)}
  }))}
 const paper=(p,d,w,z)=>{const pm=std('#FFFFFF',{map:plan(d),roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.1}),m=new T.Mesh(box(w,.025,w*.703),[paperM,paperM,pm,paperM,paperM,paperM]);m.position.set(0,.03,z||0);m.castShadow=m.receiveShadow=true;p.add(m);return m};

 const cam=(d,n)=>d==='A'?{x:0,y:.82,z:.1,w:n?2.35:3.1,h:1.42,pit:.36}:{x:0,y:1.62,z:.1,w:n?2.3:3,h:2.05,pit:.2};
 /* 만드는 차례 st와 그 안의 움직임 p */
 const stA=(st,p)=>st===1?{lv:.42*sm(p,.22,.86)}:st===2?{lv:.42,cup:ease(sm(p,.1,.85))}:st===3?{lv:.42,cup:1,fm:sm(p,.12,.85)}:st===4?{lv:.42,cup:1,fm:1,mb:p}:FA;
 const stB=(st,p)=>st===1?{low:1,fr:p}:st===2?{low:1,nt:p}:st===3?{low:1,nt:1,leg:p}:st===4?{nt:1,leg:1,tank:ease(sm(p,.08,.85))}:{nt:1,leg:1,tank:1,cu:sm(p,.05,.95)};
 /* 물이 모이는 과정: 흐름은 되풀이, 끝에는 멈춘 모습 */
 const flow=(p,ms,b)=>Object.assign({},b,{t:3+p*ms/1000,vp:sm(p,0,.06),bd:sm(p,.12,.6),run:p>.3?1:0});

 const MK={
  /* 고르기: 두 장치와 빈 설계도 */
  pick(){const g=G(),a=devA(),b=devB(),c=G();a.set(FA);b.set(FB);paper(c,'',2.6,0);const pc=pencil();pc.rotation.set(-Math.PI/2+.04,0,.6);pc.position.set(.55,.12,.75);c.add(pc);contact(c,.05,.05,3.3,2.5,.28);g.add(a.g,b.g,c);
   const L=[lab(a.g,'오염된 물에서',0,0,2.35,{sel:'A'}),lab(b.g,'공기 중에서',0,0,2.2,{sel:'B'}),lab(c,'우리 모둠 생각대로',0,0,1.35,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:1,z:1.5,w:3.05,h:3.5,pit:.5}:{x:.05,y:1.2,z:.5,w:7,h:2.15,pit:.3},pose(s,p,t){a.g.position.set(s.nar?-1.55:-4.35,0,s.nar?.3:.3);b.g.position.set(s.nar?1.45:.1,0,s.nar?0:-.3);c.position.set(s.nar?0:4.35,0,s.nar?4:.5);a.g.scale.setScalar(s.nar?.64:1);b.g.scale.setScalar(s.nar?.78:1);L.forEach(l=>l.sel=s.id===l.o.sel);[[a.g,'A'],[b.g,'B'],[c,'C']].forEach(q=>{const on=s.id===q[1];q[0].position.y=on&&!RM?ease((t-s.t1)/420)*.12:on?.12:0});L[0].p.position.z=s.nar?2.1:2.35},live:s=>!!s.id&&performance.now()-s.t1<600,hit:[{o:a.g,sel:'A'},{o:b.g,sel:'B'},{o:c,sel:'C'}]}},
  /* 어디에서 일어날까 */
  where(){const g=G(),a=devA(),b=devB();a.set(FA);b.set(FB);g.add(a.g,b.g);const l=(d,t,x,y,z,k)=>lab(d.g,t,x,y,z,{sel:k});
   const LA=[l(a,'비닐 랩 안쪽',-1.0,1.42,.95,'film'),l(a,'작은 컵 속',.1,.56,.62,'cup'),l(a,'오염된 물의 표면',-.98,.56,.95,'water')],LB=[l(b,'나무젓가락',-1.75,1.6,1.3,'leg'),l(b,'아이스 큐브와 그물망',1.55,2.35,.9,'ice'),l(b,'물통 속',1.1,.55,1.1,'tank')];
   return{g,fit:s=>cam(s.d,s.nar),pose(s){a.g.visible=s.d==='A';b.g.visible=s.d==='B';LB[0].p.position.x=s.nar?-1.25:-1.75;LB[1].p.position.set(s.nar?.55:1.55,s.nar?2.3:2.35,s.nar?1.1:.9);LA.concat(LB).forEach(q=>{q.on=!!s.lab;q.sel=s.pick===q.o.sel;q.ok=q.sel&&s.ok})}}},
  /* 설계도 */
  draw(){const g=G(),S={};const pc=pencil();pc.rotation.set(-Math.PI/2+.05,0,.75);pc.position.set(2.65,.13,1.2);pc.scale.setScalar(1.25);g.add(pc);contact(g,2.2,.75,2.6,1.7,.22);const j=W.cup(.42,.6);W.order(j,2);j.position.set(-3.25,0,-.75);g.add(j);contact(g,-3.2,-.7,1.4,1.2,.35);const sc=scissors();sc.position.set(-3.2,.03,1);sc.rotation.y=-.3;sc.scale.setScalar(.7);g.add(sc);contact(g,0,.1,6.2,4.4,.3);
   return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?2.55:4.1,h:1.9,pit:.95}),pose(s){for(const k in S)S[k].visible=k===s.d+'_';const k=s.d+'_';if(!S[k])S[k]=paper(g,s.d,4.7,0)}}},
  kit:()=>kitScene(id=>KIT[id],item),
  A(){const g=G(),d=devA();g.add(d.g);const jg=W.jug(DYE,1.35),jp=G();jp.add(jg);g.add(jp);const st=W.stream(g,DYE),ar=curveArrow([[1.05,2.75,0],[1.05,2.3,0],[1.05,1.8,0]],.05),sp=W.sunPatch(g,6.4,5.4,.3,.3);g.add(ar);
   return{g,fit:s=>{const c=cam('A',s.nar);if(s.st<5&&!s.still){c.y=1.05;c.h=1.6}return c},pose(s,p,t){d.set(stA(s.st,p));const on=s.st===1&&p<1;jp.visible=on;if(on){const q=sm(p,.02,.2)-sm(p,.88,1),k=1.15*q;jg.rotation.z=k;jp.position.set(lerp(2.8,2.0,sm(p,0,.16))+sm(p,.9,1)*.8,1.6,0)}st.set([1.12,1.86,0],[.62,.12+.42*sm(p,.22,.86),0],.075*(1-.3*p),s.st===1&&p>.17&&p<.9);
     ar.visible=(s.st===2||s.st===4)&&p>.03&&p<.9;ar.position.y=s.st===2?.1:.25;sp.visible=s.st===5;sp.material.opacity=.3*sm(p,0,.8)}}},
  B(){const g=G(),d=devB();g.add(d.g);const ar=curveArrow([[1.8,3.7,0],[1.8,3.3,0],[1.8,2.8,0]],.05);g.add(ar);
   return{g,fit:s=>{const n=s.nar;return s.st===1?{x:0,y:.35,z:.1,w:n?2.6:3.6,h:1.5,pit:.62}:s.st===2?{x:0,y:1.45,z:0,w:n?2.3:3.2,h:1.85,pit:.3}:s.st===5&&!s.still?{x:0,y:1.88,z:.1,w:n?2.4:3.2,h:2.2,pit:.24}:Object.assign(cam('B',n),{y:1.72,h:2.15})},pose(s,p){d.set(stB(s.st,p));ar.visible=s.st===5&&p<.95&&p>.02}}},
  /* 물이 모이는 과정 */
  run(){const g=G(),a=devA(),b=devB(),sp=W.sunPatch(g,6.4,5.4,.3,.3);g.add(a.g,b.g);
   return{g,fit:s=>s.d==='A'?{x:0,y:.7,z:.1,w:s.nar?2.2:2.7,h:1.2,pit:.27}:{x:0,y:1.5,z:.1,w:s.nar?2.3:2.8,h:2.08,pit:.17},pose(s,p){a.g.visible=sp.visible=s.d==='A';b.g.visible=s.d==='B';if(s.d==='A')a.set(flow(p,s.ms||14000,Object.assign({cw:.2*sm(p,.42,1)},FA)));else b.set(flow(p,s.ms||14000,Object.assign({tw:.16*sm(p,.42,1)},FB)))}}},
  /* 고치기 전과 고친 뒤 */
  cmp(){const g=G(),S={};const la=lab(g,'고치기 전',0,0,0),lb2=lab(g,'고친 뒤',0,0,0);lb2.sel=true;
   const V={A:{marble:[{mx:.95},{}],wide:[{},{}],sun:[{vk:.25,bk:.3,rk:.35},{}],gap:[{gap:.42,bk:.5,rk:.45},{}]},B:{wide:[{bk:.4,rk:.4},{}],cold:[{bk:0,rk:0,vk:.5},{}],tie:[{ti:.12},{}],tank:[{tx:1.35},{}]}};
   return{g,fit:s=>s.d==='A'?(s.nar?{x:0,y:.2,z:.95,w:2.6,h:4.7,pit:.88}:{x:0,y:.4,z:.35,w:4.8,h:1.62,pit:.36}):(s.nar?{x:0,y:1.4,z:.2,w:3.7,h:2.6,pit:.24}:{x:0,y:1.3,z:.2,w:5,h:2.35,pit:.2}),
    pose(s,p){const k=s.d+s.v,A=s.d==='A';for(const q in S)S[q].g.visible=q===k;if(!S[k]){const q=G(),mk=(i)=>A?devA(s.v==='wide'&&!i?{R:1.12,n:34}:{}):devB(s.v==='wide'&&!i?{cubes:3,w:.8}:{});const a=mk(0),b=mk(1);q.add(a.g,b.g);let sp=null;if(A){sp=[W.sunPatch(q,5,4.6,0,.2),W.sunPatch(q,5,4.6,0,.2)]}g.add(q);S[k]={g:q,a,b,sp}}
     const o=S[k],x=A?2.45:2.3,n=s.nar&&A;[[o.a,-1,0],[o.b,1,1]].forEach(q=>{const v=V[s.d][s.v][q[2]],f=flow(p,s.ms||12000,A?FA:FB),d=q[0];d.g.position.set(n?0:q[1]*(s.nar?1.75:x),0,n?q[1]*2.75:0);d.g.scale.setScalar(s.nar&&!A?.72:1);f.vp*=v.vk==null?1:v.vk;if(v.bk!=null)f.bd*=v.bk;f.run*=v.rk==null?1:v.rk;const tot=.2*sm(p,.42,1)*(v.rk==null?1:v.rk);
      if(A){f.mx=v.mx||0;f.gap=v.gap||0;f.cw=v.mx?0:s.v==='wide'&&!q[2]?tot*.45:tot;if(s.v==='wide'&&!q[2]){f.vp*=.35;f.run*=.4}}else{f.ti=v.ti==null?1:v.ti;f.tx=v.tx||0;f.tw=v.tx?0:v.ti!=null?tot*.35:tot*.8}d.set(f);if(o.sp){o.sp[q[2]].visible=s.v!=='sun'||q[2]===1;o.sp[q[2]].position.set(d.g.position.x+.2,.03,d.g.position.z+.25)}});
     const lz=A?2.25:2.05;la.p.position.set(o.a.g.position.x,0,o.a.g.position.z+(s.nar&&!A?1.6:lz));lb2.p.position.set(o.b.g.position.x,0,o.b.g.position.z+(s.nar&&!A?1.6:lz))}}},
  /* 모둠 생각대로: 쓸 만한 재료를 늘어놓은 작업대 */
  idea(){const g=G();cmat(g,11,4.9,0,.2,.006);const P=[['bowl',-3.9,-.75,1.05],['cup',-2.05,-.95,1.15],['tank',-.6,-.9,1.15],['ice',1.05,-.9,1.1],['net',2.75,-.8,1.05],['roll',4.35,-.75,.8],['marble',-4.2,1.25,1.2],['sticks',-2.6,1.4,1],['band',-.65,1.4,1.05],['sci',1.1,1.35,1]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]});const pg=G();paper(pg,'',2.15,0);const pc=pencil();pc.rotation.set(-Math.PI/2+.04,0,.7);pc.position.set(.5,.12,.6);pg.add(pc);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.15,h:3.3,pit:.85}:{x:0,y:.35,z:.3,w:5.7,h:2.05,pit:.62},pose(s){P.forEach((q,i)=>{const[k,x,z,c]=q[1];q[0].scale.setScalar(c*(s.nar?.8:1));q[0].position.set(s.nar?((i%3)-1)*2.05:x,0,s.nar?(Math.floor(i/3)-1.5)*1.85+(i>8?0:0):z);if(s.nar&&i===9)q[0].position.x=-2.05});pg.position.set(s.nar?.85:3.6,0,s.nar?2.85:1.3)}}},
  one(){const g=G(),a=devA(),b=devB();a.set(FA);b.set(FB);g.add(a.g,b.g);return{g,fit:s=>s.id==='A'?{x:0,y:.8,z:.1,w:2.5,h:1.5,pit:.36}:{x:0,y:1.6,z:.1,w:2.6,h:2.05,pit:.2},pose(s){a.g.visible=s.id==='A';b.g.visible=s.id==='B'}}}
 };
 return MK};
