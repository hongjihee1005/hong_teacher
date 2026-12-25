/* 자석을 이용한 장치 입체 장면. 단위 1 = 약 5 cm. 자석 색: N극 빨강 · S극 파랑 */
const SCENE=K=>{const{T,G,std,phy,M,box,cyl,lat,tor,cl,ease,sm,lerp,rshape,ext,rbox,contact,paperM,steel,cane,cmat,curveArrow,canvas,tex,FF,lab,scissors,pencil,kitScene}=K;
 const PI=Math.PI,cN='#C4473B',cS='#3B68A8',redM=phy(cN,{roughness:.5,clearcoat:.25}),bluM=phy(cS,{roughness:.5,clearcoat:.25}),ferM=std('#3A3B3E',{roughness:.62,metalness:.25});
 const D2=T.DoubleSide,now=()=>performance.now();
 /* 골판지: 옅은 골 자국 */
 const krT=(d)=>tex(canvas(512,512,(x,w,h)=>{x.fillStyle=d||'#C9A06C';x.fillRect(0,0,w,h);for(let i=0;i<64;i++){x.fillStyle='rgba(110,70,28,'+(.05+rnd(i,1)*.06)+')';x.fillRect(0,i*8,w,3)}for(let i=0;i<900;i++){x.fillStyle=rnd(i,2)>.5?'rgba(255,238,205,.16)':'rgba(90,55,20,.13)';x.fillRect(rnd(i,3)*w,rnd(i,4)*h,6+rnd(i,5)*16,1.2)}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});
 const krM=std('#FFFFFF',{map:krT(),roughness:.93}),krIn=std('#FFFFFF',{map:krT('#B98F5C'),roughness:.95});
 const edT=tex(canvas(256,32,(x,w,h)=>{x.fillStyle='#D8B584';x.fillRect(0,0,w,h);x.strokeStyle='#8E6538';x.lineWidth=4;x.beginPath();for(let i=0;i<=64;i++){const X=i*4,Y=16+Math.sin(i*PI/4)*10;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.fillStyle='#A87C48';x.fillRect(0,0,w,3);x.fillRect(0,29,w,3)}),{wrapS:T.RepeatWrapping});edT.repeat.set(5,1);const edM=std('#FFFFFF',{map:edT,roughness:.95});
 const board=(p,w,h,d,x,y,z)=>{const m=new T.Mesh(box(w,h,d),h<w&&h<d?[edM,edM,krM,krM,edM,edM]:krM);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;p.add(m);return m};
 /* 글자 붙은 면 */
 const letT={};const letter=(t,c)=>letT[t]||(letT[t]=std('#FFFFFF',{map:tex(canvas(128,128,x=>{x.fillStyle=c;x.fillRect(0,0,128,128);x.fillStyle='#FFFFFF';x.font='800 84px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,64,70)})),roughness:.5}));
 /* 둥근 자석: 바닥이 y=0, 두께 h. mark면 위쪽이 top극 */
 function disc(r,h,top){const g=G(),b=M(g,cyl(r,r,h,44),ferM,0,h/2,0),k=G(),up=top==='N',a=M(k,cyl(r*1.03,r*1.03,h/2,44),up?redM:bluM,0,h*.755,0),c=M(k,cyl(r*1.03,r*1.03,h/2,44),up?bluM:redM,0,h*.245,0);
  const f=M(k,new T.CircleGeometry(r*.94,40),letter(top,up?cN:cS),0,h*1.012,0,1);f.rotation.x=-PI/2;const q=M(k,new T.CircleGeometry(r*.94,40),letter(up?'S':'N',up?cS:cN),0,-h*.012,0,1);q.rotation.x=PI/2;g.add(k);g.mark=v=>{k.visible=v;b.visible=!v};g.mark(false);return g}
 /* 막대자석: 가운데가 원점, 오른쪽이 right극 */
 function bar(right,L){const g=G(),w=L||2.3,h=.34,d=.56,l=right==='N'?'S':'N',mt=t=>t==='N'?redM:bluM;const a=M(g,rbox(w/2+.03,h,d,.05),mt(l),-w/4,0,0),b=M(g,rbox(w/2+.03,h,d,.05),mt(right),w/4,0,0);[[l,-1],[right,1]].forEach(q=>{const f=M(g,new T.PlaneGeometry(.4,.4),letter(q[0],q[0]==='N'?cN:cS),q[1]*w*.36,h+.004,0,1);f.rotation.x=-PI/2});contact(g,.04,.05,w*1.25,d*2.1,.42);return g}
 const arr=(p,a,b,r)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],q=curveArrow([a,m,b],r||.045);p.add(q);return q};

 /* ── 메모판 ── */
 const LW=4.4,LH=3,LEAN=.22;
 const tinT=(a,b)=>tex(canvas(1024,700,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);[a,b,a,b].forEach((c,i)=>g.addColorStop(i/3,c));x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<360;i++){x.fillStyle=rnd(i,1)>.5?'rgba(255,255,255,.07)':'rgba(40,50,60,.05)';x.fillRect(rnd(i,2)*w-200,rnd(i,3)*h,300+rnd(i,4)*500,1.4)}}));
 const tinM=std('#FFFFFF',{map:tinT('#BFC6CA','#A9B2B8'),metalness:.55,roughness:.42,envMapIntensity:.9}),aluM=std('#FFFFFF',{map:tinT('#EEF0F1','#DDE1E3'),metalness:.5,roughness:.3,envMapIntensity:1});
 const flatUV=(ge,w,d)=>{const p=ge.attributes.position,u=ge.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getZ(i)/d+.5);return ge};
 const RP=(()=>{const c=new T.CurvePath(),a=LW/2-.06,b=LH/2-.06,r=.3,v=(x,z)=>new T.Vector3(x,.2,z),L=(p,q)=>c.add(new T.LineCurve3(p,q)),Q=(p,q,s)=>c.add(new T.QuadraticBezierCurve3(p,q,s));L(v(0,b),v(a-r,b));Q(v(a-r,b),v(a,b),v(a,b-r));L(v(a,b-r),v(a,-b+r));Q(v(a,-b+r),v(a,-b),v(a-r,-b));L(v(a-r,-b),v(-a+r,-b));Q(v(-a+r,-b),v(-a,-b),v(-a,-b+r));L(v(-a,-b+r),v(-a,b-r));Q(v(-a,b-r),v(-a,b),v(-a+r,b));L(v(-a+r,b),v(0,b));return c})();
 const tpM=phy('#4F8C84',{roughness:.55,clearcoat:.25,side:D2});
 /* 뚜껑: 누운 채로 안쪽이 위(+y). 바닥 y=0 */
 function lidG(alu){const g=G(),ma=alu?aluM:tinM,o=rshape(LW,LH,.36),i=rshape(LW-.12,LH-.12,.32);const pl=M(g,flatUV(ext(rshape(LW-.04,LH-.04,.34),.05,.01),LW,LH),ma);o.holes.push(new T.Path(i.getPoints(12)));M(g,ext(o,.24,.012),ma);
  const tg=new T.TubeGeometry(RP,220,.085,10),t=M(g,tg,tpM);t.scale.y=1;const n=tg.index.count;const roll=tapeRoll('#4F8C84',.34,.3);g.add(roll);g.tape=(v,r)=>{t.visible=v>0;tg.setDrawRange(0,Math.floor(n*v/60)*60);roll.visible=!!r&&v<1;if(roll.visible){const q=RP.getPointAt(cl(v)),d=RP.getTangentAt(cl(v));roll.position.set(q.x+d.x*.3,.62,q.z+d.z*.3);roll.rotation.y=-Math.atan2(d.z,d.x)}};g.tape(1);return g}
 /* 테이프: 세워진 두루마리(굴러가는 방향이 x) */
 function tapeRoll(c,r,w){const g=G(),a=M(g,lat([[r*.62,-w/2],[r,-w/2],[r,w/2],[r*.62,w/2],[r*.62,-w/2]],44),phy(c,{roughness:.45,clearcoat:.4,side:D2}));a.rotation.x=PI/2;const b=M(g,cyl(r*.63,r*.63,w*1.02,40,1),std('#D9BE95',{roughness:.9,side:D2}));b.rotation.x=PI/2;return g}
 /* 받침대: 세 면을 접음. f 0 펼침 → 1 접음 */
 const PF=2.75,PB=1.75,TY=PF*Math.cos(LEAN),TZ=-PF*Math.sin(LEAN),PK=Math.hypot(TY,TZ+PB),AK=PI-Math.atan2(TY,TZ+PB);
 function prism(){const g=G(),w=3.5,t=.07;board(g,w,t,PB,0,t/2,-PB/2);const a=G(),b=G();board(a,w,t,PF,0,t/2,PF/2);b.position.z=-PB;board(b,w,t,PK,0,t/2,-PK/2);g.add(a,b);g.sh=contact(g,.15,-.7,5.2,3.6,.35);g.fold=f=>{a.rotation.x=-(PI/2+LEAN)*sm(f,.45,.9);b.rotation.x=AK*sm(f,.05,.55)};g.fold(1);return g}
 /* 그림 조각: 앞면이 위. 뒤에 자석 */
 const SHP={star(){const s=new T.Shape();for(let i=0;i<=10;i++){const a=i*PI/5+PI/2,r=i%2?.25:.5;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return s},leaf(){const s=new T.Shape();s.moveTo(-.5,-.3);s.quadraticCurveTo(-.45,.42,.5,.42);s.quadraticCurveTo(.45,-.42,-.5,-.3);return s},sun(){const s=new T.Shape();s.absarc(0,0,.42,0,PI*2);return s},house(){const s=new T.Shape();s.moveTo(-.38,-.38);s.lineTo(.38,-.38);s.lineTo(.38,.08);s.lineTo(.5,.08);s.lineTo(0,.52);s.lineTo(-.5,.08);s.lineTo(-.38,.08);s.closePath();return s}};
 const PCOL={star:'#D9A441',leaf:'#6E9A5B',sun:'#CC7A56',house:'#5F88A6'},MR=.24,MH=.13;
 function piece(k){const g=G(),c=std(PCOL[k],{roughness:.9}),e=std('#EADFC8',{roughness:.95});const a=M(g,ext(SHP[k](),.05,.008),c,0,MH+.018,0),b=M(g,ext(SHP[k](),.02,0),e,0,MH,0);const m=disc(MR,MH,'N');g.add(m);g.mg=m;
  if(k==='leaf')cane(g,[-.36,MH+.072,.2],[.32,MH+.072,-.28],.012,std('#EAF0DD'));if(k==='house')M(g,box(.18,.012,.24),std('#F0E6D2'),0,MH+.072,.24);if(k==='sun')M(g,cyl(.2,.2,.012,36),std('#EFC9A6'),0,MH+.07,0);if(k==='star')M(g,cyl(.1,.1,.012,30),std('#F3DFAE'),0,MH+.072,0);return g}
 const MEMO=[['실내화','가져오기','#F3E6A8'],['세 시에','모둠 모임','#CFE0D6'],['화분에','물 주기','#EBCFC0']];
 const memoM=MEMO.map(q=>std('#FFFFFF',{map:tex(canvas(360,360,(x,w,h)=>{x.fillStyle=q[2];x.fillRect(0,0,w,h);x.fillStyle='#3B4149';x.font='700 58px '+FF;x.textAlign='center';x.fillText(q[0],w/2,262);x.fillText(q[1],w/2,330)})),roughness:.95,side:D2}));
 function memo(i,n,w){const g=G(),e=std(MEMO[i][2],{roughness:.95});for(let k=0;k<(n||1);k++){const m=new T.Mesh(box(w||1.2,.012,w||1.2),[e,e,memoM[i],e,e,e]);m.position.set(k*.012,.007+k*.022,k*.008);m.rotation.y=(n>1?(rnd(k,3)-.5)*.05:0);m.castShadow=m.receiveShadow=true;g.add(m)}return g}
 const stand=(g)=>{g.rotation.x=PI/2-LEAN;const c=LH/2;g.position.set(0,c*Math.cos(LEAN)+.02,-c*Math.sin(LEAN)+.09)};
 const SET=[[-1.4,-.05,0],[0,.12,1],[1.4,-.05,2]],PK3=['star','leaf','sun'];
 function devA(o){o=o||{};const g=G(),pr=prism(),l=lidG(o.alu);g.add(pr,l);stand(l);const it=(o.set||SET).map((q,i)=>{const m=memo(q[2],o.n),p=piece(PK3[i%3]);l.add(m,p);m.position.set(q[0],.06,q[1]+.22);p.position.set(q[0]+(o.two?-.38:0),.07+.02*(o.n||1),q[1]-.32);let p2=null;if(o.two){p2=piece('house');p2.position.set(q[0]+.4,.07+.02*(o.n||1),q[1]-.32);l.add(p2)}return{m,p,p2}});return{g,l,pr,it}}

 /* ── 컵 거치대 ── */
 const BW=3,BH=3.3,BD=2.1,CY=BH-.08,DR=.34,DH=.2;
 const cupT=tex(canvas(1024,512,(x,w,h)=>{x.fillStyle='#8DB7AE';x.fillRect(0,0,w,h);x.fillStyle='#F2EEDF';x.fillRect(0,h*.36,w,h*.05);x.fillRect(0,h*.62,w,h*.05);for(let i=0;i<16;i++){x.beginPath();x.arc((i+.5)*w/16,h*.515,15,0,7);x.fill()}}));
 /* 뒤집힌 컵: 막힌 바닥이 y=0, 입구가 아래(-1.9) */
 function cup(){const g=G(),m=phy('#FFFFFF',{map:cupT,roughness:.34,clearcoat:.5,side:D2}),s=[[0,0],[.56,0],[.62,-.04],[.655,-.1],[.8,-1.84],[.84,-1.88],[.84,-1.93],[.78,-1.93]];M(g,lat(s,64),m);return g}
 function tray(){const g=G(),m=phy('#E9E4D6',{roughness:.45,clearcoat:.3,side:D2});M(g,lat([[0,.02],[1,.02],[1.05,.06],[1.08,.2],[1.12,.2],[1.09,.03],[1.02,0]],64),m);return g}
 function boxG(){const g=G(),t=.08;board(g,BW,t,BD,0,t/2,0);board(g,BW,t,BD,0,BH-t/2,0);const s=(x)=>{const m=new T.Mesh(box(t,BH-t*2,BD),[krM,krM,krM,krM,edM,edM]);m.position.set(x,BH/2,0);m.castShadow=m.receiveShadow=true;g.add(m)};s(-BW/2+t/2);s(BW/2-t/2);const b=M(g,box(BW,BH,t),krIn,0,BH/2,-BD/2+t/2);
  M(g,box(BW+.02,.012,.34),phy('#C7A878',{transparent:true,opacity:.75,roughness:.3}),0,BH+.006,0);contact(g,.2,.12,BW*1.5,BD*1.75,.42);return g}
 function devB(o){o=o||{};const g=G(),bx=boxG(),tr=tray(),c=cup(),cm=disc(DR,DH,'S'),mm=disc(DR,DH,'S');g.add(bx,tr,c,cm);tr.position.set(0,.08,.1);c.add(mm);const two=[];if(o.two){cm.position.x=-.36;const a=disc(DR*.94,DH,'S'),b=disc(DR*.94,DH,'S');[a,b,cm,mm].forEach(q=>{q.mark(true);q.scale.set(.92,1,.92)});a.position.set(.36,CY-DH,.1);b.position.x=.36;mm.position.x=-.36;g.add(a);c.add(b);c.scale.set(1.12,1,1.12)}
  const A=[arr(g,[-1.15,CY-.12,.4],[-1.15,CY-.62,.4]),arr(g,[-1.15,CY-1.25,.4],[-1.15,CY-.75,.4]),arr(g,[-1.15,CY-.62,.4],[-1.15,CY-.14,.4]),arr(g,[-1.15,CY-.76,.4],[-1.15,CY-1.24,.4])];A.forEach(q=>q.visible=false);const Q={g,bx,tr,c,cm,mm,A};
  /* s: tray 0~1 · cm 천장 자석 0~1 · mx 자석 자리 · cy 천장 자석과 컵 자석의 틈(null이면 컵 없음) · face 컵 자석 윗면 · mark · tilt · cp 컵 자리 직접 */
  Q.set=s=>{tr.visible=s.tray>0;tr.scale.setScalar(.84);tr.position.set(0,.08,lerp(2.6,.08,s.tray||0));const k=s.cm==null?null:s.cm;cm.visible=k!=null;const mx=s.mx||0;if(k!=null)cm.position.set((o.two?-.36:0)+mx,lerp(CY-DH-1.1,CY-DH,k),lerp(1.5,.1,k));cm.mark(true);
   c.visible=s.gap!=null||!!s.cp;if(s.cp)c.position.set(...s.cp);else if(c.visible)c.position.set(mx*(1-Math.cos(s.tilt||0)),CY-DH*2-s.gap,.1);c.rotation.z=s.tilt||0;mm.visible=s.mag!==0;mm.position.x=(o.two?-.36:0)+mx;const up=s.face!=='N';mm.rotation.z=up?0:PI;mm.position.y=up?0:DH;mm.mark(s.face!=='');if(s.tilt)c.position.y-=Math.abs(Math.sin(s.tilt))*.2;
   A[0].visible=A[1].visible=s.ar===1;A[2].visible=A[3].visible=s.ar===2};return Q}

 /* ── 준비물 ── */
 function item(k){const g=G(),put=(o,x,y,z,ry,s)=>{o.position.set(x||0,y||0,z||0);o.rotation.y=ry||0;if(s)o.scale.setScalar(s);g.add(o);return o};
  if(k==='lid'){const l=lidG();l.tape(0);put(l,0,.01,0,-.12,.45);contact(g,.06,.06,2.8,2.1,.4)}
  else if(k==='mags'||k==='mag2'){(k==='mags'?[[-.34,-.24],[.3,-.3],[-.26,.36],[.38,.28]]:[[-.36,0],[.36,.1]]).forEach(q=>{put(disc(.27,.16,'N'),q[0],0,q[1]);contact(g,q[0]+.03,q[1]+.03,.85,.75,.45)})}
  else if(k==='board'){for(let i=0;i<3;i++)board(g,1.75,.07,1.2,.04*i,.035+i*.075,-.03*i).rotation.y=.06-i*.05;contact(g,.05,.05,2.5,1.9,.42)}
  else if(k==='card'){['#CC7A56','#5F88A6','#D9A441','#6E9A5B'].forEach((c,i)=>{const m=M(g,box(1.25,.018,1.25),std(c,{roughness:.93}),i*.1-.15,.01+i*.02,i*-.07+.1);m.rotation.y=.3-i*.16});contact(g,.03,.03,2.2,2,.35)}
  else if(k==='tapes'){[['#4F8C84',-.36,.38],['#E8E2D2',.42,.36]].forEach(q=>{const t=tapeRoll(q[0],q[2],.24);t.rotation.x=-PI/2;put(t,q[1],.13,.02);t.rotation.set(-PI/2,0,0);contact(g,q[1]+.03,.05,1.15,1.05,.42)})}
  else if(k==='tapeNS'){[[cN,-.38],[cS,.38]].forEach(q=>{const t=tapeRoll(q[0],.34,.24);put(t,q[1],.13,.02);t.rotation.set(-PI/2,0,0);contact(g,q[1]+.03,.05,1.1,1,.42)})}
  else if(k==='dtape'){const t=tapeRoll('#E8E2D2',.44,.24);put(t,0,.13,0);t.rotation.set(-PI/2,0,0);contact(g,.04,.05,1.3,1.2,.42)}
  else if(k==='sci')put(scissors(),0,.03,.1,-.5,.8);
  else if(k==='memo'){[[2,-.34,.12,.1],[1,.36,-.1,-.12]].forEach(q=>put(memo(q[0],3,.92),q[1],0,q[2],q[3]));contact(g,.03,.05,2.3,1.6,.35)}
  else if(k==='bar')put(bar('N',1.8),0,0,0,.18);
  else if(k==='box')put(boxG(),0,0,-.1,.42,.42);
  else if(k==='cup'){const c=cup();c.rotation.x=PI;put(c,0,0,0);c.rotation.set(PI,0,0);c.position.y=0;c.scale.setScalar(.72);contact(g,.08,.05,1.7,1.5,.42)}
  else if(k==='tray'){put(tray(),0,0,0,0,.85);contact(g,.05,.05,2.4,2.1,.4)}
  else if(k==='clip'){for(let i=0;i<5;i++)put(clip(),(rnd(i,1)-.5)*1.2,.03,(rnd(i,2)-.5)*.9,rnd(i,3)*3);contact(g,0,.03,1.6,1.2,.2)}
  return g}
 const clipC=new T.CatmullRomCurve3([[.42,.13],[-.3,.13],[-.42,.02],[-.3,-.1],[.36,-.1],[.44,0],[.34,.08],[-.2,.08],[-.28,0],[-.2,-.05],[.2,-.05]].map(q=>new T.Vector3(q[0],0,q[1])));
 function clip(){const g=G();M(g,new T.TubeGeometry(clipC,70,.02,8),steel);return g}

 /* 설계도 종이: 연필 그림 */
 function plan(d){return tex(canvas(1024,720,(x,w,h)=>{x.fillStyle='#FFFEFA';x.fillRect(0,0,w,h);x.strokeStyle='#DCE5E8';x.lineWidth=1.5;for(let i=1;i<20;i++){x.beginPath();x.moveTo(i*w/20,0);x.lineTo(i*w/20,h);x.stroke()}for(let i=1;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}
   const ln=(p,k,c)=>{x.strokeStyle=c||'#4A5058';x.lineCap='round';x.lineJoin='round';for(let r=0;r<2;r++){x.globalAlpha=r?.45:.9;x.lineWidth=k||5;x.beginPath();p.forEach((q,i)=>{const X=q[0]+(rnd(i+r*9,3)-.5)*4,Y=q[1]+(rnd(i+r*9,4)-.5)*4;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}x.globalAlpha=1},el=(X,Y,a,b,k,c)=>ln(Array.from({length:33},(q,i)=>[X+Math.cos(i/16*PI)*a,Y+Math.sin(i/16*PI)*b]),k,c),rc=(X,Y,a,b,k,c)=>ln([[X,Y],[X+a,Y],[X+a,Y+b],[X,Y+b],[X,Y]],k,c);
   if(d==='A'){rc(220,130,584,400,7);rc(244,154,536,352,3,'#8A929A');[[290,230],[448,215],[606,230]].forEach(q=>{rc(q[0],q[1],130,150,4);el(q[0]+65,q[1]+22,24,24,5,cN);ln([[q[0]+24,q[1]+84],[q[0]+104,q[1]+84]],3,'#8A929A');ln([[q[0]+24,q[1]+112],[q[0]+86,q[1]+112]],3,'#8A929A')});ln([[260,532],[200,600],[824,600],[764,532]],5)}
   else if(d==='B'){rc(300,90,424,530,7);ln([[300,90],[360,60],[784,60],[784,570],[724,620]],5);rc(462,98,100,34,5,cN);rc(462,136,100,34,5,cS);ln([[440,172],[584,172],[624,480],[400,480],[440,172]],6);ln([[372,590],[388,610],[636,610],[652,590],[372,590]],5)}
  }))}
 const paper=(p,d,w,z)=>{const pm=std('#FFFFFF',{map:plan(d),roughness:.95,emissive:'#FFFDF8',emissiveIntensity:.1}),m=new T.Mesh(box(w,.025,w*.703),[paperM,paperM,pm,paperM,paperM,paperM]);m.position.set(0,.03,z||0);m.castShadow=m.receiveShadow=true;p.add(m);return m};
 const penc=(p,x,z,s,r)=>{const pc=pencil();pc.rotation.set(-PI/2+.04,0,r||.6);pc.position.set(x,.12,z);pc.scale.setScalar(s||1);p.add(pc);return pc};
 const FB={tray:1,cm:1,gap:0,face:'S'};
 const camA=n=>({x:0,y:1.25,z:0,w:n?2.35:3.4,h:1.85,pit:.27}),camB=n=>({x:0,y:1.62,z:0,w:n?2:3.1,h:2.05,pit:.1});
 const since=(s,ms)=>RM?1:cl((now()-s.t1)/ms),snap=q=>q*q*q,/* 천천히 가까이 하다가 hold만큼 남으면 끌려 붙음 */pull=(q,from,hold)=>q<.62?lerp(from,hold,ease(q/.62)*.999):lerp(hold,0,snap(cl((q-.62)/.3)));

 const MK={
  pick(){const g=G(),a=devA(),b=devB(),c=G();b.set(FB);paper(c,'',2.6,0);penc(c,.55,.75);contact(c,.05,.05,3.3,2.5,.28);g.add(a.g,b.g,c);
   const L=[lab(a.g,'책상 메모판',0,0,1.35,{sel:'A'}),lab(b.g,'양치 컵 거치대',0,0,1.95,{sel:'B'}),lab(c,'우리 모둠 생각대로',0,0,1.35,{sel:'C'})];
   return{g,fit:s=>s.nar?{x:0,y:.9,z:1.6,w:3.05,h:3.5,pit:.5}:{x:0,y:1.25,z:.4,w:7,h:2.15,pit:.26},pose(s,p,t){a.g.position.set(s.nar?-1.45:-4.1,0,.3);b.g.position.set(s.nar?1.6:.45,0,s.nar?0:-.2);b.g.rotation.y=s.nar?-.1:0;c.position.set(s.nar?0:4.45,0,s.nar?4:.5);a.g.scale.setScalar(s.nar?.6:1);b.g.scale.setScalar(s.nar?.8:.98);L.forEach(l=>l.sel=s.id===l.o.sel);[[a.g,'A'],[b.g,'B'],[c,'C']].forEach(q=>{const on=s.id===q[1];q[0].position.y=on&&!RM?ease((t-s.t1)/420)*.12:on?.12:0})},live:s=>!!s.id&&now()-s.t1<600,hit:[{o:a.g,sel:'A'},{o:b.g,sel:'B'},{o:c,sel:'C'}]}},
  /* 세 가지 성질: 막대자석과 철 클립 */
  force(){const g=G();cmat(g,8.6,3.5,0,.1,.006);const a=bar('N'),b=bar('N'),b2=bar('S'),cs=[-.16,.04,.2].map((z,i)=>{const c=clip();c.rotation.y=(i-1)*.35;g.add(c);return c});g.add(a,b,b2);
   const I=[arr(g,[-1.15,.75,0],[-.25,.75,0]),arr(g,[1.15,.75,0],[.25,.75,0])],O=[arr(g,[-.25,.75,0],[-1.15,.75,0]),arr(g,[.25,.75,0],[1.15,.75,0])];
   return{g,fit:s=>({x:0,y:.35,z:.1,w:s.nar?2.95:4.2,h:1.45,pit:.62}),pose(s,p){const q=s.ms?sm(p,.15,.75):since(s,900),v=s.pick;b.visible=v==='opp';b2.visible=v==='same';cs.forEach(c=>c.visible=v==='iron'||!v);
     /* 마주 보는 끝: a의 오른쪽 N극. b는 왼쪽 S극, b2는 왼쪽 N극 */
     if(v==='opp'){const d=pull(q,.8,.16);a.position.x=-1.15-d;b.position.x=1.15+d}else if(v==='same'){const d=lerp(.06,.45,1-Math.pow(1-q,2));a.position.x=-1.15-d;b2.position.x=1.15+d}else{a.position.x=v?-1.15-.9*(1-ease(cl(q/.62))):-1.15;b.position.x=2}
     cs.forEach((c,i)=>{const go=v==='iron'?snap(cl((q-.6)/.22-i*.35)):0;c.position.set(v==='iron'?lerp(.72+i*.1,.44+i*.05,go):1.45+i*.42,.03+go*(.05+i*.09),[-.16,.04,.2][i]*(v==='iron'?1.15:1.8));c.rotation.y=lerp((i-1)*.8,(i-1)*.12,go)});
     I.forEach(m=>m.visible=v==='opp'||v==='iron');O.forEach(m=>m.visible=v==='same');I[0].visible=v==='opp'||v==='iron'},live:s=>!!s.pick&&now()-s.t1<1000}},
  /* 자석을 붙일 곳 */
  where(){const g=G(),a=devA(),b=devB();b.set(FB);g.add(a.g,b.g);const l=(d,t,x,y,z,k)=>lab(d.g,t,x,y,z,{sel:k});
   const LA=[l(a,'그림 조각 뒤',0,2.62,.2,'back'),l(a,'메모지 뒤',1.4,.86,.5,'memo'),l(a,'받침대',-2.2,.2,-1,'stand')],LB=[l(b,'컵 바닥',.85,2.72,.9,'bot'),l(b,'컵 옆면',-.05,1.9,.95,'side'),l(b,'컵 안쪽',0,.85,.95,'in')];
   return{g,fit:s=>s.d==='A'?camA(s.nar):camB(s.nar),pose(s){a.g.visible=s.d==='A';b.g.visible=s.d==='B';a.g.rotation.y=.68;LA[2].p.position.set(-1.85,.62,-.7);LA.concat(LB).forEach(q=>{q.on=!!s.lab;q.sel=s.pick===q.o.sel;q.ok=q.sel&&s.ok})}}},
  /* 천장 자석과 컵 자석을 가까이 */
  pole(){const g=G(),b=devB();g.add(b.g);const l1=lab(b.g,'천장 자석|아래쪽 N극',1.02,CY-.02,1.05),l2=lab(b.g,'컵 자석',1.08,CY-.6,1.05);
   return{g,fit:s=>({x:0,y:s.nar?2.2:2.38,z:0,w:s.nar?1.75:2.6,h:s.nar?1.7:1.22,pit:.03}),pose(s,p){const v=s.pick,q=s.ms?sm(p,.12,.7):since(s,900),d=v==='S'?pull(q,.62,.14):v==='N'?lerp(.16,.62,1-Math.pow(1-q,2)):.62;b.set({tray:1,cm:1,gap:d,face:v||'',ar:v==='S'?1:v==='N'?2:0});l1.on=true;l2.t=v?'컵 자석|위쪽 '+v+'극':'컵 자석|어느 극일까요';l2.p.position.y=CY-.78},live:s=>!!s.pick&&!s.ms&&now()-s.t1<1000}},
  draw(){const g=G(),S={};const pc=penc(g,2.65,1.2,1.25,.75);contact(g,2.2,.75,2.6,1.7,.22);[[-3.3,-.8,'N'],[-3.05,.0,'S']].forEach(q=>{const d=disc(.3,.18,q[2]);d.mark(true);d.position.set(q[0],0,q[1]);g.add(d);contact(g,q[0]+.03,q[1]+.03,.95,.85,.4)});const sc=scissors();sc.position.set(-3.25,.03,1.25);sc.rotation.y=-.3;sc.scale.setScalar(.7);g.add(sc);contact(g,0,.1,6.2,4.4,.3);
   return{g,fit:s=>({x:0,y:.1,z:.1,w:s.nar?2.55:4.1,h:1.9,pit:.95}),pose(s){for(const k in S)S[k].visible=k===s.d+'_';const k=s.d+'_';if(!S[k])S[k]=paper(g,s.d,4.7,0)}}},
  kit:()=>kitScene(id=>KIT[id],item),
  A(){const g=G(),mat=cmat(g,7.6,4.7,0,.2,.006),L=lidG(),ls=contact(g,.12,.12,6,4.2,.35),pr=prism(),D=devA(),md=disc(.36,.2,'N'),sc=scissors();sc.position.set(3.1,.03,1.5);sc.rotation.y=.35;sc.scale.setScalar(.8);const AA=G();AA.add(L,pr);g.add(AA,D.g,md,sc);const ar=arr(g,[.95,1.9,0],[.95,.85,0],.05);
   const PP=['star','leaf','sun','house'].map((k,i)=>{const o=G(),q=piece(k);o.add(q);o.scale.setScalar(1.45);g.add(o);o.position.set(-2.5+i*1.68,0,.1);const s=contact(g,-2.45+i*1.68,.15,2,1.8,.32);return{o,q,s}});
   return{g,fit:s=>{const n=s.nar,k=s.st;return k<3?{x:0,y:.2,z:.1,w:n?2.75:3.9,h:1.95,pit:.78}:k===3?{x:0,y:.95,z:.1,w:n?2.55:4,h:2.35,pit:.5}:k===4?{x:0,y:1.15,z:.8,w:n?2.7:3.9,h:2.35,pit:.42}:k===5?{x:0,y:.2,z:.1,w:n?3.35:3.9,h:1.5,pit:.75}:camA(n)},
    pose(s,p){const k=s.st;mat.visible=k!==6&&k!==4;L.visible=k<3||k===4;ls.visible=k<3;pr.visible=k===3||k===4;D.g.visible=k===6;md.visible=k===1;ar.visible=k===1&&p>.1&&p<.62;sc.visible=k===3||k===5;sc.position.set(k===5?-2.9:3.1,.03,k===5?-1.45:1.5);sc.rotation.y=k===5?1.5:.35;
     pr.rotation.y=k===3?.55:0;AA.rotation.y=k===4?.72*sm(p,.0,.9):0;L.rotation.set(0,0,0);L.position.set(0,.03,0);L.tape(k===1?0:k===2?sm(p,.06,.94):1,k===2);
     if(k===1){const q=sm(p,.05,.5),e=snap(sm(p,.5,.78));md.position.set(0,lerp(lerp(1.5,.26,q),.075,e),0)}
     if(k===3)pr.fold(p);else pr.fold(1);pr.position.z=k===3?-.1:0;
     if(k===4){const q=sm(p,.12,.88),r=PI/2-LEAN,c=LH/2;L.rotation.x=r*sm(q,0,.8);L.position.set(0,lerp(.03,c*Math.cos(LEAN)+.02,sm(q,0,.8))+Math.sin(PI*q)*.35,lerp(2.75,-c*Math.sin(LEAN)+.09,q))}
     PP.forEach((o,i)=>{const on=k===5;o.o.visible=o.s.visible=on;if(!on)return;const d=snap(sm(p,.05+i*.1,.32+i*.1)),f=i%2?0:sm(p,.72,.98);/* 뒤집힌 조각 위로 자석이 내려옴 */o.o.rotation.z=PI*(1-f);o.o.position.y=lerp(.31,0,f)+Math.sin(PI*f)*.7;o.q.mg.position.y=-(1-d)*.62;o.q.mg.visible=true});
     if(k===6)D.it.forEach((q,i)=>{const a=ease(sm(p,.02+i*.24,.24+i*.24)),e=snap(sm(p,.2+i*.24,.4+i*.24));q.m.position.y=.06+(1-a)*1.3;q.m.position.z=SET[i][1]+.22+(1-a)*.8;q.p.position.y=.09+(1-e)*1.5;q.p.visible=p>.1+i*.24;q.m.visible=p>i*.24-.01})}}},
  B(){const g=G(),b=devB(),mat=cmat(g,7,4.2,0,.2,.006);g.add(b.g);const br=bar('N',2.6),d1=disc(.42,.26,'S'),d2=disc(.42,.26,'S'),o1=G(),ln=lab(g,'N극에 붙는 면|S극',0.5,1.22,0);d1.rotation.z=PI/2;o1.add(d1);d2.position.set(2.1,0,1.1);d2.mark(false);g.add(br,o1,d2);const cs=contact(g,2.15,1.15,1.3,1.1,.4),os=contact(g,.9,.08,1.2,1,.3);br.position.set(-1.3,0,0);
   const c4=cup(),m4=disc(DR,DH,'S'),c4s=contact(g,.1,.06,2.6,2.3,.42);m4.mark(true);g.add(c4);c4.add(m4);
   return{g,fit:s=>{const n=s.nar,k=s.st;return k===2?{x:n?-.1:.1,y:.35,z:.25,w:n?2.95:3.4,h:1.35,pit:.5}:k===4?{x:0,y:1.25,z:0,w:n?1.9:3,h:1.65,pit:.42}:k===1?{x:0,y:1.55,z:.3,w:n?2.2:3.2,h:2.1,pit:.24}:camB(n)},
    pose(s,p){const k=s.st;b.g.visible=k===1||k===3||k===5;mat.visible=k===2||k===4;br.visible=o1.visible=d2.visible=cs.visible=os.visible=k===2;c4.visible=c4s.visible=k===4;ln.on=k===2&&p>.75;
     if(k===1){b.g.rotation.y=(1-ease(sm(p,0,.45)))*-1.3;b.set({tray:ease(sm(p,.45,.95))})}else b.g.rotation.y=0;
     if(k===2){/* 파란 면(S)이 막대자석의 N극 쪽(-x)을 봄 */const a=ease(sm(p,.02,.32)),e=snap(sm(p,.32,.52)),x=lerp(lerp(2.3,1.0,a),.27,e);o1.position.set(x,.43,0);os.position.x=x;d1.mark(p>.66)}
     if(k===3)b.set({tray:1,cm:ease(sm(p,.1,.9))});
     if(k===4){c4.position.set(0,1.93,0);m4.position.set(0,(1-ease(sm(p,.1,.9)))*.55,0)}
     if(k===5){const a=ease(sm(p,.05,.6)),e=snap(sm(p,.6,.84));b.set({tray:1,cm:1,gap:0,face:'S',cp:[0,CY-DH*2-lerp(lerp(.8,.14,a),0,e),lerp(1.6,.1,a)]})}}}},
  /* 메모판을 옆에서 가까이 본 모습 */
  near(){const g=G(),o=G();g.add(o);const pl=G();M(pl,box(.09,2.1,1.9),tinM);const kb=new T.Mesh(box(.12,2.1,1.9),krM);kb.position.x=.11;kb.castShadow=true;pl.add(kb);pl.position.set(.9,1.05,0);const pp=G(),pm=new T.Mesh(box(.025,1.3,1.3),[memoM[1],memoM[1],...Array(4).fill(std(MEMO[1][2]))]);pm.castShadow=true;pp.add(pm);const pc=G(),q=piece('sun');q.rotation.z=PI/2;pc.add(q);pc.scale.setScalar(1.7);o.add(pl,pp,pc);o.rotation.y=.2;contact(o,.95,0,1.5,2.6,.45);
   const I=[arr(o,[-.75,2.4,0],[.3,2.4,0]),arr(o,[2.0,2.4,0],[.95,2.4,0])],L=[lab(o,'자석 조각',-1.05,.72,.6),lab(o,'메모지',.35,.2,1.1),lab(o,'철로 만든 판',1.5,.2,.6)];
   return{g,fit:s=>({x:s.nar?.1:.25,y:1.2,z:0,w:s.nar?2.4:3.2,h:1.5,pit:.16}),pose(s,p){const a=ease(sm(p,.05,.3)),e=snap(sm(p,.6,.72));pp.position.set(lerp(.1,.84,a),1.12,0);pc.position.set(lerp(lerp(-1.1,.55,sm(p,.3,.6)),.82,e),1.5,0);I.forEach(m=>m.visible=p>.18);L[0].p.position.x=lerp(-1.25,-.2,sm(p,.3,.68));L[0].p.position.y=lerp(1.0,1.02,e);L[1].p.position.set(lerp(.1,.72,a),.36,.95);L[2].p.position.set(s.nar?1.62:1.85,s.nar?.9:.62,.4)}}},
  /* 고치기 전과 고친 뒤 */
  cmp(){const g=G(),S={},la=lab(g,'',0,0,0),lb2=lab(g,'',0,0,0);lb2.sel=true;
   const mk=(k)=>{if(k==='Anum')return[devA({set:[[0,.05,1]],n:6}),devA({set:[[0,.05,1]],n:6,two:1})];if(k==='Athick')return[devA({set:[[0,.05,0]],n:7}),devA({set:[[0,.05,0]]})];if(k==='Aboard')return[devA({set:[[0,.05,2]],alu:1}),devA({set:[[0,.05,2]]})];return[devB(),devB(k==='Bnum'?{two:1}:{})]};
   return{g,fit:s=>s.d==='A'?(s.nar?{x:0,y:1,z:.6,w:2.95,h:2.4,pit:.4}:{x:0,y:.95,z:.5,w:5.6,h:2.3,pit:.32}):(s.nar?{x:0,y:1.3,z:.5,w:2.75,h:2.3,pit:.14}:{x:0,y:1.4,z:.3,w:4.6,h:2.3,pit:.1}),
    pose(s,p){const k=s.d+s.v,A=s.d==='A',C=CHG[s.d][s.v];for(const q in S)S[q].g.visible=q===k;if(!S[k]){const q=G(),D=mk(k);q.add(D[0].g,D[1].g);g.add(q);S[k]={g:q,D}}const D=S[k].D,z=s.nar?(A?.6:.78):1,X=A?(s.nar?1.5:2.75):(s.nar?1.38:2.15);
     D.forEach((d,i)=>{d.g.position.x=(i*2-1)*X;d.g.scale.setScalar(z);if(A){const f=i?0:sm(p,.25,.7),q=d.it[0],n=k==='Athick'?7:k==='Anum'?6:1;/* 떨어질 때: 판을 따라 미끄러져 책상 위로 */const ze=lerp(.25,1.0,Math.min(1,f*1.6));q.m.position.set(0,.06+f*.1,ze+0);q.p.position.set(q.p2?-.38:0,.07+.022*n+f*.12,ze-.42);if(f>=.62){const u=sm(f,.62,1);d.l.updateMatrixWorld();if(!d.fall){d.fall=G();d.g.add(d.fall)}d.fall.add(q.m,q.p);d.fall.position.set(0,lerp(.32,.012,u),lerp(.75,1.35,u));d.fall.rotation.x=lerp(.9,0,u);q.m.position.set(0,0,0);q.p.position.set(.35,.022*n+.01,-.3)}else if(d.fall&&q.m.parent!==d.l){d.l.add(q.m,q.p)}}
      else{const f=i?0:sm(p,.25,.7),down=[0,.3+1.9,.1];if(k==='Bmid')d.set(i?FB:{tray:1,cm:1,gap:0,face:'S',mx:.42,tilt:.2*sm(p,.2,.6)});else if(k==='Bpole')d.set(i?FB:{tray:1,cm:1,face:'N',cp:[0,lerp(CY-DH*2-.2,down[1],f*f),.1],ar:f>.9?2:0});else d.set(i?FB:{tray:1,cm:1,face:'S',cp:[0,lerp(CY-DH*2,down[1],f*f),.1]})}});
     la.t='고치기 전|'+C[2];lb2.t='고친 뒤|'+C[3];const lz=A?(s.nar?1.75:2.15):(s.nar?1.2:1.35);la.p.position.set(-X,0,lz);lb2.p.position.set(X,0,lz)}}},
  /* 모둠 생각대로: 쓸 만한 재료를 늘어놓은 작업대 */
  idea(){const g=G();cmat(g,11,4.9,0,.2,.006);const P=[['bar',-4.0,-.85,1],['mags',-2.0,-.85,1.1],['clip',-.35,-.85,1.1],['lid',1.75,-.75,.95],['cup',4.1,-.75,.95],['tapes',-4.1,1.3,1.1],['card',-2.05,1.35,.95],['board',.15,1.4,.95],['sci',1.85,1.35,.95]].map(q=>{const o=item(q[0]);g.add(o);return[o,q]});const pg=G();paper(pg,'',2.15,0);penc(pg,.5,.6,1,.7);g.add(pg);
   return{g,fit:s=>s.nar?{x:0,y:.2,z:.2,w:3.15,h:3.3,pit:.85}:{x:0,y:.35,z:.3,w:5.7,h:2.05,pit:.62},pose(s){P.forEach((q,i)=>{const[k,x,z,c]=q[1];q[0].scale.setScalar(c*(s.nar?.8:1));q[0].position.set(s.nar?((i%3)-1)*2.05:x,0,s.nar?(Math.floor(i/3)-1.5)*1.85:z)});pg.position.set(s.nar?0:3.9,0,s.nar?2.85:1.35)}}},
  one(){const g=G(),a=devA(),b=devB();b.set(FB);g.add(a.g,b.g);return{g,fit:s=>s.id==='A'?{x:0,y:1.25,z:0,w:2.7,h:1.75,pit:.27}:{x:0,y:1.6,z:0,w:2.3,h:1.95,pit:.1},pose(s){a.g.visible=s.id==='A';b.g.visible=s.id==='B'}}}
 };
 return MK};
