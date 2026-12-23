/* ───────── 입체 실험대: 자석의 이용 ─────────
   행동 차례·결과·정한 값은 data.js·lab.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   실험 1~3의 자석은 회색(극은 실험 3 결론에서 처음 나옴), 자석이 무엇을 당기고 밀어 내는지는 그 행동을 눌렀을 때만 보임 */
const LAB3=(function(){
 /* 차례 행동: 지금 하는 중이면 그 번호(1부터), 아니면 끝낸 수 */
 /* 모습의 차례 번호는 q (n은 공용 틀이 씀) */
 const seq=(key,ids)=>{const i=fxSeq(ids);return{n:i>=0?i+1:stv(key),fx:i>=0?UI.fx.id:''}};
 function live(){const v=V(),s=curStep(),id=s.id,no=v.no,f=UI.fx?UI.fx.id:'',c=UI.mq.cur||'',nar=narrow()?1:0;
  if(id==='tools')return{k:'tools'+no,on:R().done.tools||f==='tools'?1:0,fx:f==='tools'?f:''};
  if(id==='pred')return no===1?{k:'four',nar}:no===2?{k:'board',q:0}:no===3?{k:'two3'}:no===4?{k:'pair',c:''}:{k:'mag5',c:''};
  if(id==='near1'||id==='near2')return{k:'near',set:id==='near1'?0:1,c,nar,fx:/^n/.test(f)&&f!=='name'?f:''};
  if(id==='tie'){const q=seq('ti',['tP','tM']);return{k:'tie',q:q.n,fx:q.fx}}
  if(id==='mat')return{k:'mat',nar,c,on:OBJK.map(k=>sn('m'+k)?1:0),fx:/^m/.test(f)?f:''};
  if(id==='place')return{k:'board',q:has('place')?0:-1,fx:f==='place'?f:''};
  if(id==='slow'){const q=seq('sl',['s1','s2','s3']);return{k:'board',q:q.n,fx:q.fx}}
  if(id==='lift'){const q=seq('li',['l1','l2']);return{k:'lift',pl:0,q:q.n,fx:q.fx}}
  if(id==='plas'||id==='papr'){const a=id==='plas',q=seq(a?'pl':'pa',a?['p1','p2','p3']:['q1','q2','q3']);return{k:'lift',pl:a?1:2,q:q.n,fx:q.fx}}
  if(id==='bar'||id==='cyl'){const a=id==='bar',q=seq(a?'br':'cy',a?['b1','b2']:['c1','c2','c3']);return{k:'bowl',cyl:a?0:1,q:q.n,fx:q.fx}}
  if(id==='tidy')return{k:'tidy',on:has('tidy')?1:0,fx:f==='tidy'?f:''};
  if(id==='find')return{k:'foil',c,fx:/^f[LR]$/.test(f)?f:''};
  if(id==='peel')return{k:'peel',L:sn('pL')?1:0,R:sn('pR')?1:0,c,fx:/^p[LR]$/.test(f)?f:''};
  if(id==='same'||id==='diff'){const m={same:['mNN','mSS'],diff:['mNS']}[id].indexOf(c)>=0?c:'';return{k:'pair',c:m,fx:f===m?f:''}}
  if(id==='flat')return{k:'flat',on:has('flat')?1:0,fx:f==='flat'?f:''};
  if(id==='mag')return{k:'mag5',c:/^a[NS]$/.test(c)?c:'',fx:/^a[NS]$/.test(f)?f:''};
  if(id==='cmp')return{k:'cmp5',c:/^c[NS]$/.test(c)?c:'',fx:/^c[NS]$/.test(f)?f:''};
  return null}
 const home=no=>[null,{k:'pile',f:{x:0,y:.35,z:.1,w:4.9,h:1.65,pit:.5}},{k:'board',q:0,nt:1,yaw:-.12,f:{x:.1,y:.15,z:0,w:4.2,h:1.45,pit:.6}},{k:'two3',f:{x:0,y:.6,z:0,w:4.9,h:1.55,pit:.4}},{k:'mags',f:{x:0,y:.2,z:.1,w:4.1,h:1.4,pit:.6}},{k:'mag5',c:'',f:{x:.6,y:.2,z:0,w:4.1,h:1.55,pit:.7}}][no];
 const INTRO={
  '1near':()=>({k:'one',o:'cpaper',arr:1,f:{x:.45,y:.45,z:.1,w:2.95,h:1.6,pit:.55}}),'1again':()=>({k:'one',o:'wood',arr:2,f:{x:.45,y:.45,z:.1,w:2.95,h:1.6,pit:.55}}),'1tie':()=>({k:'tie',q:0,f:{x:0,y:.2,z:0,w:2.6,h:1.5,pit:.6}}),'1mat':()=>({k:'one',o:'balloon',ask:1,f:{x:.15,y:.5,z:.1,w:2.25,h:1.3,pit:.4}}),
  '2place':()=>({k:'board',q:0,nt:1,f:{x:0,y:.1,z:0,w:3.5,h:1.5,pit:.7}}),'2slow':()=>({k:'board',q:0,nt:1,arr:1,f:{x:0,y:.2,z:0,w:3.5,h:1.5,pit:.7}}),'2lift':()=>({k:'lift',pl:0,q:0,arr:1,f:{x:0,y:1.5,z:0,w:2.1,h:1.75,pit:.14}}),'2plate':()=>({k:'lift',pl:1,q:1,f:{x:0,y:1.5,z:0,w:2.1,h:1.75,pit:.14}}),
  '3in':()=>({k:'bowl',cyl:0,q:0,arr:1}),'3up':()=>({k:'bowl',cyl:0,q:1,arr:2}),'3cyl':()=>({k:'bowl',cyl:1,q:0}),'3tidy':()=>({k:'tidy',on:0,mg:1,f:{x:1.1,y:.6,z:0,w:3.4,h:1.6,pit:.45}}),
  '4wrap':()=>({k:'foil',c:'',mg:1,f:{x:-1.3,y:.2,z:0,w:3.3,h:1.6,pit:.65}}),'4peel':()=>({k:'peel',L:0,R:0,f:{x:0,y:.2,z:0,w:2.2,h:1.3,pit:.65}}),'4same':()=>({k:'pair',c:'',sw:1,arr:1,f:{x:0,y:.3,z:0,w:3.7,h:1.5,pit:.6}}),'4diff':()=>({k:'pair',c:'',arr:1,f:{x:0,y:.3,z:0,w:3.7,h:1.5,pit:.6}}),
  '5flat':()=>({k:'flat',on:1,f:{x:0,y:.2,z:0,w:2.1,h:1.8,pit:.8}}),'5magN':()=>({k:'mag5',c:'',arr:1,f:{x:1,y:.3,z:0,w:3.7,h:1.6,pit:.7}}),'5cmp':()=>({k:'cmp5',c:'',arr:1,f:{x:.9,y:.2,z:.6,w:3.3,h:1.9,pit:.75}}),'5stk':()=>({k:'stk'})};
 const SH={'물체 아홉 가지':{k:'row9',ar:7,f:{x:0,y:.35,z:0,w:7.3,h:.95,pit:.55}},'빵 끈 속에 자석을 댈 때':{k:'tie',q:2,f:{x:0,y:1,z:0,w:2.5,h:1.4,pit:.3}},'천천히 밀었을 때':{k:'board',q:3,nt:1},'플라스틱판을 대고 들 때':{k:'lift',pl:1,q:3,f:{x:0,y:1.75,z:0,w:2.2,h:1.75,pit:.14}},
  '막대자석':{k:'bowl',cyl:0,q:2,f:{x:0,y:1.75,z:0,w:2.7,h:1.35,pit:.25}},'둥근기둥 모양 자석':{k:'bowl',cyl:1,q:2,f:{x:0,y:1.75,z:0,w:2.7,h:1.35,pit:.25}},'N극과 N극':{k:'pair',c:'mNN',f:{x:0,y:.25,z:0,w:4.3,h:1.2,pit:.6}},'N극과 S극':{k:'pair',c:'mNS',f:{x:0,y:.25,z:0,w:3.6,h:1.2,pit:.6}},
  'N극을 가까이 할 때':{k:'mag5',c:'aN',f:{x:.6,y:.2,z:0,w:3.3,h:1.6,pit:.75}},'S극을 가까이 할 때':{k:'mag5',c:'aS',f:{x:.6,y:.2,z:0,w:3.3,h:1.6,pit:.75}}};

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,arrow,magnifier,wood,at,cl,ease,sm,rnd,steel,dark,paperM,tint,FF}=K;
  const V3=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,p)=>a+(b-a)*p,txt=(x,c,z,t,X,Y)=>{x.fillStyle=c;x.font='900 '+z+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
  const NR=phy('#D2352C',{roughness:.34,clearcoat:.55}),SB=phy('#2E62B8',{roughness:.34,clearcoat:.55}),GR=phy('#8C97A4',{roughness:.38,metalness:.25,clearcoat:.4}),wireM=std('#C7CED5',{metalness:.95,roughness:.25}),tieG=phy('#2F8A4C',{roughness:.45,clearcoat:.3,side:T.DoubleSide}),tieW=phy('#EFE7D2',{roughness:.6,side:T.DoubleSide});
  const foilM=(()=>{const t=tex(canvas(512,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<240;i++){const X=rnd(i,1)*w,Y=rnd(i,2)*h,a=rnd(i,3)*6.28,L=20+rnd(i,4)*70;x.strokeStyle=i%2?'rgba(255,255,255,.4)':'rgba(0,0,0,.4)';x.lineWidth=2+rnd(i,5)*7;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke()}}));t.colorSpace=T.NoColorSpace;return std('#EDF1F5',{metalness:.55,roughness:.38,bumpMap:t,bumpScale:2})})();
  const put=(o,x,y,z)=>{if(!o.at3)o.at3=[x,y,z];o.position.set(x,y,z)};
  const lab=(p,t,x,y,z,w)=>{const o=tag(p,t,x,z,w,-.4);o.at3=[x,y,z];return o},fix=o=>o.position.set(...o.at3);

  /* ── 자석 ── */
  const ML=2.2,MH=.38,MD=.54;
  /* l: 왼쪽 극('N'·'S'), 없으면 회색 */
  function bar(l,L,e){const g=G(),w=L||ML;if(!l){M(g,rbox(w,MH,MD,.05),GR,0,0,0);M(g,box(w-.2,.012,.05),std('#C2CBD4',{roughness:.4}),0,MH,-.14,1)}
   else{[-1,1].forEach(s=>{const p=s<0?l:l==='N'?'S':'N',m=p==='N'?NR:SB;M(g,rbox(w/2,MH,MD,.045),m,s*w/4,0,0);M(g,box(.06,MH-.01,MD-.012),m,s*.03,MH/2,0);const f=(x,W,H)=>txt(x,'#FFFFFF',H*.86,p,W/2,H*.54);decal(g,.46,.46,f,s*(e?w/2-.33:w/4),MH+.006,0,{rx:-Math.PI/2});decal(g,.34,.34,f,s*(e?w/2-.33:w/4),MH/2,MD/2+.006)})}
   const c=contact(g,0,0,w*1.22,MD*2.1,.6);g.sh=c;return g}
  /* 둥근기둥 모양 자석: 눕힌 기둥 */
  function cylmag(L){const g=G(),m=M(g,cyl(.27,.27,L||2,48),GR,0,.27,0);m.rotation.z=Math.PI/2;[-1,1].forEach(s=>{const q=M(g,cyl(.24,.27,.03,48),GR,s*((L||2)/2+.012),.27,0);q.rotation.z=-s*Math.PI/2});M(g,box((L||2)-.3,.01,.05),std('#C2CBD4'),0,.535,-.05,1);g.sh=contact(g,0,0,(L||2)*1.2,1,.6);return g}

  /* ── 물체 아홉 가지: 원점은 바닥 가운데, HW는 오른쪽 끝까지 ── */
  function clipWire(L,r){const w=L*.17,a=[];const P=(x,z)=>a.push([x,0,z]);P(-L*.42,-w);P(0,-w);P(L*.36,-w);for(let i=1;i<8;i++){const t=-Math.PI/2+i/8*Math.PI;P(L*.36+Math.cos(t)*w,Math.sin(t)*w)}P(L*.36,w);P(0,w);P(-L*.36,w);for(let i=1;i<7;i++){const t=Math.PI/2+i/7*Math.PI;P(-L*.36+Math.cos(t)*w*.78,w*.22+Math.sin(t)*w*.78)}P(-L*.36,-w*.56);P(0,-w*.56);P(L*.27,-w*.56);for(let i=1;i<6;i++){const t=-Math.PI/2+i/6*Math.PI;P(L*.27+Math.cos(t)*w*.5,-w*.06+Math.sin(t)*w*.5)}P(L*.27,w*.44);P(-L*.18,w*.44);return tube(a,r,140)}
  const HW={clip:.62,pruler:.8,clamp:.5,wood:.6,iruler:.8,cpaper:.55,tie:.78,balloon:.5,can:.36};
  function ruler(c,cc,m){const g=G();M(g,rbox(1.6,.05,.4,.02),m,0,0,0);decal(g,1.56,.38,(x,w,h)=>{for(let i=0;i<=30;i++){const X=w*(.03+i*.94/30);x.fillStyle=c;x.fillRect(X-1.5,0,3,i%5?h*.22:h*.4)}for(let i=0;i<=3;i++)txt(x,cc,h*.34,String(i*5),w*(.03+i*.94/3)+(i?i===3?-14:0:12),h*.68)},0,.054,0,{rx:-Math.PI/2});contact(g,0,0,1.9,.7,.5);return g}
  function twist(L,peel){const g=G(),q=peel?L*.17:0,s=(x0,x1,ma,w,h)=>{const n=26,p=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;p.push([x,0,Math.sin(x/L*5)*L*.045])}const m=M(g,tube(p,1,70),ma,0,0,0);return m};
   const strip=(x0,x1,ma,w)=>{const n=40,v=[],ix=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=Math.sin(x/L*5)*L*.045;v.push(x,.0,z-w,x,.0,z+w);if(i<n)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setIndex(ix);o.computeVertexNormals();return M(g,o,ma,0,.045*L/1.5,0)};
   const r=.019*L/1.5;const wire=(x0,x1)=>{const p=[];for(let i=0;i<=20;i++){const x=x0+(x1-x0)*i/20;p.push([x,r*1.6,Math.sin(x/L*5)*L*.045])}return tube(p,r,50)};
   strip(-L/2+q,L/2-q,tieG,.07*L/1.5);const rb=[];for(let i=0;i<=30;i++){const x=-L/2+q+(L-2*q)*i/30;rb.push([x,r*1.9,Math.sin(x/L*5)*L*.045])}M(g,tube(rb,r*1.6,70),tieG,0,0,0);
   if(peel)[-1,1].forEach(k=>M(g,wire(k<0?-L/2:L/2-q-.05,k<0?-L/2+q+.05:L/2),wireM,0,0,0));contact(g,0,0,L*1.12,L*.35,.45);return g}
  const OB={
   clip(){const g=G();M(g,clipWire(1.2,.045),wireM,0,.05,0);contact(g,0,0,1.4,.6,.45);return g},
   pruler:()=>ruler('#1F5E85','#1F5E85',phy('#A9DBF2',{transparent:true,opacity:.72,roughness:.15,clearcoat:1})),
   iruler:()=>ruler('#2B333B','#2B333B',std('#D3DAE0',{metalness:.85,roughness:.32})),
   clamp(){const g=G(),q=G();g.add(q);const s=new T.Shape();s.moveTo(-.3,0);s.lineTo(.26,.2);s.quadraticCurveTo(.34,.24,.34,.3);s.quadraticCurveTo(.34,.36,.26,.36);s.lineTo(-.3,.06);const b=M(q,new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2}),phy('#2B3036',{roughness:.3,metalness:.5,clearcoat:.7}),0,0,-.45);[.05,-.0].forEach((y,k)=>{const z=.24,x0=.28,Y=k?.05:.4;M(q,tube([[x0,Y*.8,-z*.6],[x0+.1,Y,-z],[x0+.45,Y+(k?0:.12),-z*.75],[x0+.56,Y+(k?0:.14),0],[x0+.45,Y+(k?0:.12),z*.75],[x0+.1,Y,z],[x0,Y*.8,z*.6]],.028,60),wireM,0,0,0)});q.position.x=-.36;contact(g,0,0,1.5,1.3,.5);return g},
   wood(){const g=G();M(g,rbox(1.15,.5,.75,.04),wood('#C99A62'),0,0,0);contact(g,0,0,1.6,1.2,.65);return g},
   cpaper(){const g=G();[['#6FB7E8',-.16,.05,.02],['#F6D04E',.12,-.06,.01],['#F28DB2',-.03,0,0]].forEach((a,i)=>{const m=M(g,box(.95,.014,.95),std(a[0],{roughness:.85}),a[2],.012+i*.018,a[3]*3);m.rotation.y=a[1]});contact(g,0,0,1.35,1.3,.4);return g},
   tie:p=>twist(1.5,p),
   balloon(){const g=G(),m=phy('#E0492F',{roughness:.18,clearcoat:1,clearcoatRoughness:.1}),b=M(g,lat([[0,0],[.05,.02],[.16,.14],[.33,.42],[.4,.68],[.33,.93],[.17,1.07],[0,1.11]],48),m,-.52,.36,0);b.rotation.z=-Math.PI/2+.12;M(g,new T.ConeGeometry(.09,.12,20),m,-.57,.37,0).rotation.z=-Math.PI/2;contact(g,.05,0,1.3,.95,.6);g.children.forEach(c=>c.position.x+=0);return g},
   can(){const g=G(),al=std('#DDE2E7',{metalness:.95,roughness:.22});M(g,lat([[0,.03],[.24,.03],[.27,0],[.34,.1],[.34,1],[.27,1.12],[.27,1.15],[.24,1.1],[0,1.1]],56),al,0,0,0);M(g,new T.CylinderGeometry(.343,.343,.62,56,1,true),phy('#3E86D0',{metalness:.45,roughness:.3,clearcoat:.6}),0,.55,0);M(g,new T.CylinderGeometry(.345,.345,.12,56,1,true),phy('#F3F6F8',{metalness:.3,roughness:.35}),0,.55,0);const r=M(g,tor(.06,.015),al,.06,1.125,0,1);r.rotation.x=Math.PI/2;contact(g,0,0,1.1,1.05,.7);return g}};
  const RING=new T.MeshBasicMaterial({color:'#35D39A',transparent:true,opacity:.95,depthWrite:false}),ring=(g,r)=>{const m=M(g,new T.RingGeometry(r,r+.055,56),RING,0,.012,0,1);m.rotation.x=-Math.PI/2;return m},dash=phy('#EDF1F4',{roughness:.7});

  const MK={},IT=(k,x,z,s)=>({x,y:.35*s,z,w:1.35*s,h:1.05*s,pit:.55,n:OBJ[k].n,bx:[1.5*s,1.1*s,1.2*s,.5*s]});
  /* ── 실험 1 ── */
  function grid(ks,nar,o){const p=[];ks.forEach((k,i)=>{const c=nar?o.nc:o.c,n=ks.length,r=Math.floor(i/c),rows=Math.ceil(n/c),m=r===rows-1?n-r*c:c;p.push([(i%c-(m-1)/2)*(nar?o.nx:o.x),(r-(rows-1)/2)*(nar?o.nz:o.z)])});return p}
  MK.near=()=>{const g=G(),SET=[OBJ1,OBJ2],A=SET.map(ks=>{const q=G();g.add(q);return{q,o:ks.map(k=>{const h=G(),o=OB[k]();if(k==='can')o.scale.setScalar(.74);h.add(o);h.scale.setScalar(1.18);q.add(h);return{k,h,t:lab(q,OBJ[k].n,0,0,0,1.5)}})}});
   const st=G(),B={};g.add(st);M(st,cyl(1.95,1.98,.06,72),phy('#E9EEF2',{roughness:.8}),0,.03,0);M(st,tor(1.94,.03),std('#A9B5C0'),0,.06,0,1).rotation.x=Math.PI/2;OBJK.forEach(k=>{const o=OB[k]();o.scale.setScalar(1.35);st.add(o);B[k]=o});const mg=bar();mg.scale.setScalar(1.15);st.add(mg);const rg=ring(g,.92);
   return{g,items:[],fit:s=>s.nar?{x:0,y:.3,z:-.2,w:3.1,h:3.4,pit:.95}:{x:.1,y:.2,z:.1,w:6.35,h:2.2,pit:.72},
    pose(s,p){const nar=s.nar,n=A[s.set].o.length;A.forEach((a,j)=>a.q.visible=j===s.set);const P=grid(SET[s.set],nar,{c:s.set?2:3,nc:3,x:s.set?2.15:1.95,z:2.6,nx:2,nz:1.85});A[s.set].o.forEach((o,i)=>{const x=P[i][0]+(nar?0:-3.35),z=P[i][1]+(nar?-1.75:-.25),on=o.k===s.c;o.h.position.set(x,0,z);o.h.visible=!on;o.t.position.set(x,.02,z+.98);if(on)rg.position.set(x,.014,z)});rg.visible=SET[s.set].indexOf(s.c)>=0;
     st.position.set(nar?0:3.35,0,nar?1.85:0);const has=rg.visible,k=s.c;OBJK.forEach(q=>B[q].visible=has&&q===k);mg.visible=true;const W=ML*1.15/2,hw=has?HW[k]*1.35:0,E=.02;
     /* 자석이 다가와 닿을 만큼 → 잠깐 → 물러남. 붙는 물체는 닿기 조금 전에 끌려와 함께 옴 */
     if(!has){mg.position.set(2.0,.06,0);return}
     const near=E+.05,far=1.35,back=.55,edge=p<.45?lerp(far,near,ease(p/.45)):p<.62?near:lerp(near,back,ease((p-.62)/.38));const yo=OBJ[k].at?1:0;mg.position.set(edge+W,.06,0);B[k].position.set(E-hw,.06,0);
     if(yo){const q=sm(p,.36,.45);B[k].position.x=p<.62?lerp(E-hw,near-hw,q):edge-hw}}}};
  /* 빵 끈 속: 크게 */
  MK.tie=()=>{const g=G(),a=twist(3.6,0),b=twist(3.6,1),H=G(),mg=bar('',1.7);g.add(H);H.add(a,b);const m2=G();m2.add(mg);mg.rotation.z=Math.PI/2;mg.position.set(MH/2,.85,0);mg.sh.visible=false;g.add(m2);const mz=at(magnifier(),0,0,0,.62),sl=[-1,1].map(s=>{const m=M(H,box(.62,.03,.34),tieG,s*1.5,.12,0);return m}),t=lab(g,'선생님이 겉을 벗겨 둔 곳',1.5,.02,1.05,2.6);g.add(mz);
   return{g,fit:s=>s.f||(s.q>=2?{x:0,y:1.1,z:0,w:2.7,h:1.55,pit:.3}:{x:0,y:.3,z:.15,w:3,h:1.5,pit:.6}),
    pose(s,p){const op=s.q>=1?s.fx==='tP'?sm(p,.15,.6):1:0;a.visible=op===0;b.visible=op>0;/* 벗긴 곳이 보이기 전에는 겉 종이로 덮여 있음 */sl.forEach((m,i)=>{m.visible=op>0&&op<1;m.position.x=(i?1:-1)*(1.5+op*1.1);m.position.y=.02+op*.5;m.scale.setScalar(1-op*.6)});mz.visible=s.q===0;mz.position.set(1.05,.75,.3);mz.rotation.x=-.6;fix(t);t.visible=s.q===1&&op>.6;
     const d=s.q>=2?s.fx==='tM'?p:1:0;m2.visible=s.q>=2;const X=1.62,y0=.62,y=d<.5?lerp(2.6,y0,ease(d/.5)):y0;m2.position.set(X-0,y,Math.sin(X/3.6*5)*.16);
     /* 가는 철사 끝이 자석으로 딸려 올라가 붙음 */const u=s.q>=2?sm(d,.46,.6):0;H.rotation.z=u*.163;H.position.set(-1.8*(1-Math.cos(u*.163)),1.8*Math.sin(u*.163)*1,0)}}};
  MK.mat=()=>{const g=G(),A=OBJK.map(k=>{const h=G(),o=OB[k](k==='tie');if(k==='can')o.scale.setScalar(.74);h.add(o);h.scale.setScalar(1.15);g.add(h);return{k,h,t:lab(g,OBJ[k].n,0,0,0,2.1)}}),rg=ring(g,.95);
   return{g,items:OBJK.map((k,i)=>IT(k,[-4.4,-2.2,0,2.2,4.4,-3.3,-1.1,1.1,3.3][i],i<5?-1.38:1.38,1)),noItems:s=>!!s.nar||!!s.fx,fit:s=>s.nar?{x:0,y:.2,z:.25,w:3.35,h:3.1,pit:.9}:{x:0,y:.2,z:.25,w:5.4,h:2.35,pit:.72},
    pose(s,p){const P=grid(OBJK,s.nar,{c:5,nc:3,x:2.2,z:2.75,nx:2.15,nz:2.1});rg.visible=false;A.forEach((o,i)=>{const[x,z]=P[i];o.h.position.set(x,s.fx==='m'+o.k?.28*Math.sin(p*Math.PI):0,z);o.t.position.set(x,.02,z+1.05);const on=s.on&&s.on[i];setTag(o.t,on?OBJ[o.k].n+' · 재료: '+OBJ[o.k].mat:OBJ[o.k].n);if(o.k===s.c){rg.visible=true;rg.position.set(x,.014,z)}})}}};
  /* 예상: 철자 · 플라스틱 자 · 알루미늄 캔 · 빵 끈 */
  MK.four=()=>{const g=G(),L=[['iruler',-2.6],['pruler',-.85],['can',.85],['tie',2.6]].map(a=>{const o=OB[a[0]]();o.position.set(a[1],0,-.6);g.add(o);lab(g,OBJ[a[0]].n,a[1],.02,.2,1.5);return a}),m=bar();at(m,0,0,1.2);g.add(m);return{g,items:L.map(a=>IT(a[0],a[1],-.6,1)),noItems:s=>!!s.nar,fit:()=>({x:0,y:.25,z:.25,w:3.7,h:1.5,pit:.6})}};
  MK.pile=()=>{const g=G();[['clip',-3.3,-.7],['can',-1.6,-.75],['wood',.1,-.8],['pruler',2,-.75],['balloon',3.7,-.6],['cpaper',-3.4,.85],['iruler',3.4,.9]].forEach((a,i)=>{const o=OB[a[0]]();at(o,a[1],0,a[2]);o.rotation.y=[.3,0,.2,-.15,.2,.2,.2][i];g.add(o)});const m=bar();at(m,0,0,.85,1.25);g.add(m);return{g,fit:()=>({x:0,y:.35,z:.1,w:4.7,h:1.7,pit:.5})}};
  MK.row9=()=>{const g=G();OBJK.forEach((k,i)=>{const o=OB[k](k==='tie');at(o,(i-4)*1.62,0,0,.92);g.add(o)});return{g,fit:()=>({x:0,y:.35,z:0,w:7.3,h:.95,pit:.55})}};
  MK.one=()=>{const g=G(),B={};['cpaper','wood','balloon'].forEach(k=>{const o=OB[k]();at(o,-1.2,0,0,1.5);g.add(o);B[k]=o});const m=bar();at(m,1.75,0,0,1.2);g.add(m);const a=arrow(g,[1.6,1.25,0],[.45,1.25,0],'#FFC93C',.09),b=arrow(g,[.45,.75,.95],[1.6,.75,.95],'#FFC93C',.09),q=G();g.add(q);M(q,rbox(1.7,.9,.06,.05),phy('#FFFFFF',{roughness:.6}),0,.05,0);decal(q,1.6,.8,(x,w,h)=>txt(x,'#22303F',h*.42,'재료: ?',w/2,h/2),0,.5,.04);q.position.set(1.35,.1,.2);q.rotation.x=-.25;
   return{g,fit:s=>s.f||{x:.4,y:.45,z:.1,w:3.05,h:1.6,pit:.55},pose(s){Object.keys(B).forEach(k=>B[k].visible=k===s.o);m.visible=!s.ask;q.visible=!!s.ask;a.visible=!!s.arr;b.visible=s.arr===2}}};

  /* ── 실험 2 ── */
  function board(){const g=G();M(g,rbox(7,.05,2.5,.06),std('#FFFDF6',{roughness:.85}),.1,0,0);const dsh=(x,w,h)=>{const d=decal(g,w,h,(c,W,H)=>{c.strokeStyle='#8F9BA6';c.lineWidth=5;c.setLineDash([18,12]);c.beginPath();c.roundRect(5,5,W-10,H-10,24);c.stroke()},x,.056,0,{rx:-Math.PI/2});return d};dsh(-1.7,1.75,1.15);dsh(1.95,2.6,1.05);contact(g,.1,0,7.7,3.2,.45);return g}
  const clipS=1.15,CW=.62*clipS;
  MK.board=()=>{const g=G(),b=board(),c=OB.clip(),m=bar();g.add(b,c,m);c.scale.setScalar(clipS);const t1=lab(g,'철 클립 놓는 곳',-1.7,.06,.88,2),t2=lab(g,'막대자석 놓는 곳',1.95,.06,.88,2.1),ar=arrow(g,[2.3,.9,0],[1.15,.9,0],'#FFC93C',.08);
   const TP=[.85,.3,-.25,-.62],C0=-1.7;
   return{g,fit:s=>s.f||(s.q>0?{x:-.1,y:.1,z:0,w:3.5,h:1.45,pit:.6}:{x:.1,y:.1,z:.05,w:3.9,h:1.6,pit:.7}),
    pose(s,p){fix(t1);fix(t2);t1.visible=!s.nt&&s.q<=0;t2.visible=!s.nt&&s.q<=0;ar.visible=!!s.arr;const pl=s.fx==='place'?ease(p):s.q<0?0:1;if(s.q<=0){c.position.set(C0-(1-pl)*.4,.05+(1-pl)*0,(1-pl)*-2.05);m.position.set(TP[0]+ML/2+(1-pl)*0,.05,(1-pl)*-2.05);if(pl>0&&pl<1){c.position.y=m.position.y=.05+Math.sin(pl*Math.PI)*.5}return}
     const e=s.fx?ease(s.q===3?p/.45:p):1,tip=lerp(TP[s.q-1],TP[s.q],e);m.position.set(tip+ML/2,.05,0);
     /* 세 번째로 밀 때, 닿기 전에 클립이 자석 쪽으로 미끄러져 옴 */const q=s.q>=3?s.fx?sm(p,.44,.6):1:0;c.position.set(lerp(C0,TP[3]-CW,q),.05,0)}}};
  const plateM=[null,phy('#BFE4F6',{transparent:true,opacity:.62,roughness:.1,clearcoat:1,side:T.DoubleSide}),std('#F0DFB6',{roughness:.9})];
  const plate=i=>{const g=G();M(g,rbox(1.7,.05,1.15,.03),plateM[i],0,0,0);return g};
  MK.lift=()=>{const g=G(),LL=1.7,m=G(),b=bar('',LL),cf=OB.clip(),ch=OB.clip(),P=[1,2].map(plate),pad=G();b.rotation.z=Math.PI/2;b.position.set(MH/2,LL/2,0);b.sh.visible=false;m.add(b);g.add(m,cf,ch,pad);M(pad,rbox(3.4,.05,1.9,.08),std('#E7EEF3',{roughness:.85}),0,0,0);contact(pad,0,0,4.3,2.6,.5);[cf,ch].forEach(c=>c.scale.setScalar(clipS));P.forEach(q=>g.add(q));const ar=[arrow(g,[1.2,2.1,0],[1.2,1.2,0],'#FFC93C',.08)],sh=contact(g,0,.1,1.5,1.2,.35);sh.position.y=.056;
   const UP=1.85;
   return{g,fit:s=>s.f||{x:0,y:1.72,z:0,w:2.7,h:1.92,pit:.18},
    pose(s,p){const o=s.pl?1:0,k=s.q-o,e=s.fx?ease(p*1.05):1,pT=s.pl?.06:0,lo=.05+.12+pT;P.forEach((q,i)=>q.visible=s.pl===i+1&&s.q>=1);let y=UP,held=0;if(k===1){y=s.fx?lerp(UP,lo,e):lo;held=!s.fx||p>.86?1:0}if(k>=2){y=s.fx?lerp(lo,UP,e):UP;held=1}
     m.position.y=y;const q=P[s.pl-1];if(q)q.position.set(s.fx&&s.q===1?lerp(2.2,0,e):0,y-.055,0);
     /* 가까이 하면 클립 한쪽 끝이 서서 붙음 */const up=k>=2;cf.visible=!held||!up;ch.visible=up;cf.position.set(0,.05,0);ch.rotation.z=Math.PI/2;ch.position.set(.05,y-pT-CW,0);if(k>=2&&s.fx){const w=sm(p,0,.3);ch.rotation.z=w*Math.PI/2;ch.position.set(CW*(w-1)*-0,Math.max(.05,y-pT-.05-Math.sin(w*Math.PI/2)*CW),0)}ar[0].visible=!!s.arr;sh.visible=k>=1}}};

  /* ── 실험 3: 빵 끈 조각 ── */
  const pcG=tube([[-.13,0,0],[-.04,.015,.012],[.05,-.01,-.01],[.13,.005,.006]],.024,10);
  function pieces(p,n,f,sd){const A=[],O=new T.Object3D(),mk=(ma,k)=>{const im=new T.InstancedMesh(pcG,ma,n);im.castShadow=true;im.frustumCulled=false;p.add(im);return im},a=mk(tieG),b=mk(tieW);const q={set(fn){let i1=0,i2=0;for(let i=0;i<n;i++){const v=fn(i);if(!v)continue;O.position.set(v[0],v[1],v[2]);if(v.length>6){O.quaternion.setFromUnitVectors(V3(1,0,0),V3(v[3],v[4],v[5]).normalize())}else O.rotation.set(v[3]||0,v[4]||0,v[5]||0);O.updateMatrix();i%3===2?b.setMatrixAt(i2++,O.matrix):a.setMatrixAt(i1++,O.matrix)}a.count=i1;b.count=i2;a.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=true}};return q}
  /* 자석 끝에서 바깥쪽으로 뻗어 붙은 조각(자석 가운데가 원점, half = 길이의 반, r = 두께의 반) */
  const stuck=(half,r,rz)=>i=>{if(i>=62)return null;const s=i%2?1:-1,j=i>>1,a=rnd(j,s+4)*6.283,f=rnd(j,s+8),cap=j%3===0;if(cap){const q=Math.sqrt(rnd(j,s+12))*.9,d=[s,Math.cos(a)*q*.9,Math.sin(a)*q*.9];return[s*half+s*.11,Math.cos(a)*q*r,Math.sin(a)*q*rz,...d,1]}const x=s*(half-.02-f*f*.42),d=[s*(.75-f*.5),Math.cos(a),Math.sin(a)],L=Math.hypot(...d);return[x+d[0]/L*.11,Math.cos(a)*r*1.02+d[1]/L*.1,Math.sin(a)*rz*1.02+d[2]/L*.1,...d,1]};
  function bowlObj(n){const g=G(),m=std('#FBF9F4',{roughness:.9,side:T.DoubleSide});M(g,lat([[0,.02],[1.15,.02],[1.62,.78],[1.72,.8],[1.7,.84],[1.56,.8],[1.1,.08],[0,.08]],72),m,0,0,0);const P=pieces(g,150);contact(g,0,.05,4,3.8,.65);const F=n0=>P.set(i=>{if(i>=n0)return null;const a=rnd(i,21)*6.283,q=Math.sqrt(rnd(i,23)),y=.13+rnd(i,24)*.3*(1-q*.35);return[Math.cos(a)*q*(1.08+(y-.13)*.55),y,Math.sin(a)*q*(1.08+(y-.13)*.55),rnd(i,26)*.7-.35,rnd(i,25)*6.28,rnd(i,27)*.7-.35]});F(150);return{g,fill:F}}
  MK.bowl=()=>{const g=G(),B=bowlObj(),A=[bar(),cylmag()].map((m,i)=>{const h=G();m.position.y=i?-.27:-MH/2;h.add(m);m.sh.visible=false;const p=pieces(h,62);p.set(stuck(i?1:ML/2,i?.27:MH/2,i?.27:MD/2));g.add(h);return{h,p}});g.add(B.g);const bp=A.map(a=>a.h.children.filter(c=>c.isInstancedMesh)),ar=[arrow(g,[2,2.2,0],[2,1.35,0],'#FFC93C',.08),arrow(g,[2,1.35,0],[2,2.2,0],'#FFC93C',.08)];let fl=-1;
   const UP=1.95,LO=.52;
   return{g,fit:s=>s.f||(s.q>=3?{x:0,y:1.4,z:0,w:3,h:1.95,pit:.34}:{x:0,y:1.2,z:0,w:3,h:1.7,pit:.36}),
    pose(s,p){const c=s.cyl?1:0,e=s.fx?ease(p*1.05):1;A.forEach((a,i)=>{a.h.visible=i===c||s.q>=3;a.h.position.set(0,UP,0)});const on=s.q>=2;bp[c].forEach(m=>m.visible=on);bp[1-c].forEach(m=>m.visible=true);let y=UP;if(s.q===1)y=s.fx?lerp(UP,LO,e):LO;if(s.q===2&&s.fx)y=lerp(LO,UP,e);A[c].h.position.y=y;if(s.q>=3){A[1].h.position.set(0,lerp(UP,1.55,e),.0);A[0].h.position.set(0,2.45,-.1);A[0].h.scale.setScalar(s.fx?Math.max(.01,ease(p*1.4)):1)}else A[0].h.scale.setScalar(1);
     const n=on?88:150;if(n!==fl){fl=n;B.fill(n)}ar.forEach((a,i)=>a.visible=s.arr===i+1)}}};
  MK.two3=()=>{const g=G(),B=bowlObj(),a=bar(),b=cylmag();g.add(B.g,a,b);at(a,-2.9,0,.5,.95);a.rotation.y=.5;at(b,2.9,0,.5,.95);b.rotation.y=-.5;return{g,items:[{x:0,y:.5,z:0,w:2.1,h:1.2,pit:.7,n:'빵 끈 조각이 든 종이 그릇',bx:[3.4,1,3.2,.45]}],fit:()=>({x:0,y:.55,z:.1,w:4,h:1.65,pit:.45})}};
  MK.tidy=()=>{const g=G(),B=bowlObj(),m=bar();B.fill(88);g.add(B.g,m);m.scale.setScalar(.8);const P=pieces(g,18),X=i=>[2.35+rnd(i,3)*1.7,.04,-.7+rnd(i,5)*1.6,0,rnd(i,7)*6.28,0];
   return{g,fit:s=>s.f||{x:.9,y:.85,z:0,w:3.7,h:1.65,pit:.42},
    pose(s,p){const go=s.fx==='tidy',done=s.on&&!go;m.visible=go||!!s.mg;let x=4.6,y=.35;if(go){if(p<.55){x=lerp(4.9,2.6,ease(p/.55));y=.3}else{const q=ease((p-.55)/.3);x=lerp(2.6,.1,q);y=.3+Math.sin(Math.min(1,q)*Math.PI*.62)*1.5}}else if(s.mg){x=3.2;y=.75}m.position.set(x,y,0);
     P.set(i=>{const a=X(i);if(done)return null;if(!go)return a;const side=i%2?1:-1,hx=x+side*(.92+rnd(i,9)*.12),hz=(rnd(i,11)-.5)*.5,hy=y+rnd(i,13)*.35;if(p>.86){const q=cl((p-.86-rnd(i,15)*.05)/.09);if(q>=1)return[(rnd(i,16)-.5)*1.3,.42,(rnd(i,17)-.5)*1.2,0,a[4],0];return[lerp(hx,(rnd(i,16)-.5)*1.3,q),lerp(hy,.42,q*q),lerp(hz,(rnd(i,17)-.5)*1.2,q),0,a[4],0]}const pick=.1+cl((4.3-a[0])/2.2)*.38,q=sm(p,pick,pick+.07);return q<=0?a:[lerp(a[0],hx,q),lerp(a[1],hy,q),lerp(a[2],hz,q),0,a[4]*(1-q*.6),q*.5]})}}};

  /* ── 실험 4: 포일로 감싼 자석(왼쪽 끝 S극) ── */
  const FL=3,FS=1.18;
  function foilMag(){const g=G(),m=bar('S',FL/FS,1);m.scale.setScalar(FS);g.add(m);const w=FL*.26,h=MH*FS+.06,d=MD*FS+.07,wrap=(W,x)=>{const o=rbox(W,h,d,.05),P=o.attributes.position;return M(g,o,foilM,x,-.0,0)};const mid=wrap(FL-w*2+.02,0);mid.scale.set(1,.985,.985);const cap=[-1,1].map(s=>wrap(w+.2,s*(FL/2-w/2-.09)))/* 이음매로 자석 색이 비치지 않게 넉넉히 겹침 */;contact(g,0,0,FL*1.2,1.4,.6);const ball=[-1,1].map(()=>{const o=new T.IcosahedronGeometry(.24,3),P=o.attributes.position;for(let i=0;i<P.count;i++){const k=.82+.3*rnd(Math.round(P.getX(i)*40+P.getY(i)*77),Math.round(P.getZ(i)*60)&63);P.setXYZ(i,P.getX(i)*k,P.getY(i)*k,P.getZ(i)*k)}o.computeVertexNormals();return M(g,o,foilM,0,.2,0)});return{g,cap,ball}}
  const qm=(g,x,y,z)=>lab(g,'어떻게 될까요?',x,y,z,1.9);
  MK.foil=()=>{const g=G(),F=foilMag(),a=bar('S'),b=bar('N');g.add(F.g,a,b);const pu=[arrow(g,[.35,.95,0],[-.45,.95,0],'#FFC93C',.075)],tg=lab(g,'포일로 감싼 막대자석',0,.02,.85,2.4);
   return{g,fit:s=>s.f||{x:0,y:.25,z:.1,w:4.3,h:1.5,pit:.58},
    pose(s,p){fix(tg);const L=s.c==='fL',Rr=s.c==='fR';tg.visible=!L&&!Rr;a.visible=L||!!s.mg;b.visible=Rr;pu[0].visible=false;F.g.position.x=0;if(s.mg)a.position.set(-3.1,0,0);
     if(L){/* N극이 다가오면 왼쪽 끝이 끌려와 붙음 */const e=ease(p/.5),q=sm(p,.46,.6),x=lerp(-3.9,-3.05,e);a.position.set(x,0,0);F.g.position.x=lerp(.1,x+ML/2+FL/2,q)}
     if(Rr){/* 오른쪽 끝은 닿기 전에 밀려남 */const e=ease(p/.8),x=lerp(3.9,2.55,e),q=sm(p,.35,.85);b.position.set(x,0,0);F.g.position.x=lerp(0,-.75,q);pu[0].visible=p>.5;pu[0].position.x=lerp(0,-.75,q)+.4}}}};
  MK.peel=()=>{const g=G(),F=foilMag(),mz=at(magnifier(),0,0,0,.6);g.add(mz);g.add(F.g);
   return{g,items:[],fit:s=>s.f||{x:0,y:.2,z:.25,w:2.9,h:1.4,pit:.72},pose(s,p){[['L',-1],['R',1]].forEach((a,i)=>{const on=s[a[0]],q=on?s.fx==='p'+a[0]?ease(p):1:0,c=F.cap[i],b=F.ball[i],x=a[1]*(FL/2-.48);c.visible=q<.35;c.scale.set(1-q*.6,1,1);c.position.x=x+a[1]*q*.6;b.visible=q>=.35;b.position.set(x+a[1]*.15*q,.2+Math.sin(cl((q-.35)/.65)*Math.PI)*.4,.5+q*.75);b.scale.setScalar(.6+.4*q)});mz.visible=!s.L&&!s.R;mz.position.set(-1.1,.9,.35);mz.rotation.x=-.75}}};
  MK.pair=()=>{const g=G(),L={S:bar('S'),N:bar('N')},Rr={N:bar('N'),S:bar('S')};Object.values(L).concat(Object.values(Rr)).forEach(o=>g.add(o));const im=[arrow(g,[-2.6,.95,0],[-1.5,.95,0],'#FFC93C',.085),arrow(g,[2.6,.95,0],[1.5,.95,0],'#FFC93C',.085)],ou=[arrow(g,[-1.5,.95,0],[-2.6,.95,0],'#FFC93C',.085),arrow(g,[1.5,.95,0],[2.6,.95,0],'#FFC93C',.085)];
   return{g,fit:s=>s.f||{x:0,y:.3,z:0,w:4,h:1.45,pit:.6},
    pose(s,p){const c=s.c,l=c==='mSS'?'N':'S',r=c==='mNN'?'N':c==='mSS'?'S':s.sw?'N':'S';['S','N'].forEach(k=>{L[k].visible=k===l;Rr[k].visible=k===r});let d=1.0;im.forEach(o=>o.visible=!!s.arr);ou.forEach(o=>o.visible=false);
     if(c==='mNS'){d=p<.5?lerp(1.05,.42,ease(p/.5)):lerp(.42,.0,sm(p,.5,.6))}else if(c){/* 가까워지다가 스르르 밀려남 */d=p<.5?lerp(1.05,.2,ease(p/.5)):lerp(.2,.72,ease((p-.5)/.4));ou.forEach((o,i)=>{o.visible=p>.58;o.position.x=(i?1:-1)*1.45})}
     L[l].position.set(-d-ML/2,0,0);Rr[r].position.set(d+ML/2,0,0)}}};
  MK.mags=()=>{const g=G(),F=foilMag(),a=bar('S'),b=bar('S');at(F.g,0,0,-.75);F.ball.forEach(o=>o.visible=false);at(a,-1.6,0,.75);at(b,1.6,0,.75);g.add(F.g,a,b);return{g,fit:()=>({x:0,y:.2,z:0,w:3.7,h:1.5,pit:.6})}};

  /* ── 실험 5: 나침반. ang(도): 빨간색 부분이 가리키는 쪽 — 0 오른쪽, 90 위(북) ── */
  function compassObj(r){const g=G();M(g,lat([[0,0],[r*.98,0],[r,.05],[r,.26],[r*.95,.3],[r*.9,.28],[r*.9,.1],[0,.1]],72),std('#C9A24D',{metalness:.8,roughness:.3}),0,0,0);decal(g,r*1.8,r*1.8,(x,w)=>{const c=w/2;x.fillStyle='#FCFAF4';x.beginPath();x.arc(c,c,c*.99,0,6.3);x.fill();for(let i=0;i<72;i++){const a=i*5*Math.PI/180,q=i%18===0?.8:i%2?.92:.87;x.strokeStyle='#4B5663';x.lineWidth=i%18===0?w*.012:w*.005;x.beginPath();x.moveTo(c+Math.sin(a)*c*.97,c-Math.cos(a)*c*.97);x.lineTo(c+Math.sin(a)*c*q,c-Math.cos(a)*c*q);x.stroke()}['북','동','남','서'].forEach((t,i)=>{const a=i*Math.PI/2;txt(x,i?'#3E4650':'#C2281F',w*.1,t,c+Math.sin(a)*c*.67,c-Math.cos(a)*c*.67)})},0,.105,0,{rx:-Math.PI/2,solid:0});
   M(g,cyl(.05,.07,.12,20),std('#C9A24D',{metalness:.8,roughness:.3}),0,.16,0);const n=G();n.position.y=.235;g.add(n);const half=(s,m)=>{const q=new T.Shape();q.moveTo(0,-r*.1);q.lineTo(s*r*.6,0);q.lineTo(0,r*.1);const o=new T.ExtrudeGeometry(q,{depth:.02,bevelEnabled:true,bevelSize:.008,bevelThickness:.012,bevelSegments:2});const h=M(n,o,m,0,0,0);h.rotation.x=-Math.PI/2};half(1,phy('#D8281E',{roughness:.35,clearcoat:.6}));half(-1,phy('#F4F6F8',{roughness:.35,metalness:.2}));M(n,sph(.06,18),steel,0,.03,0);const gl=M(g,cyl(r*.9,r*.9,.012,60),phy('#FFFFFF',{transparent:true,opacity:.12,roughness:.05,clearcoat:1,depthWrite:false}),0,.29,0,1);gl.renderOrder=4;contact(g,0,.05,r*2.6,r*2.5,.7);return{g,set:d=>n.rotation.y=d*Math.PI/180}}
  /* 처음 각 a에서 b로 돌아 흔들리다 멈춤 */
  const swing=(a,b,q)=>q<=0?a:q>=1?b:b+(a-b)*Math.exp(-5*q)*Math.cos(q*15);
  MK.flat=()=>{const g=G(),c=compassObj(1.35);g.add(c.g);return{g,fit:s=>s.f||{x:0,y:.3,z:0,w:2.6,h:1.75,pit:.78},pose(s,p){const e=s.on?s.fx?ease(p*3):1:0;c.g.position.y=(1-e)*.55;c.g.rotation.set((1-e)*.22,0,(1-e)*-.3);c.set(s.on?swing(38,90,s.fx?cl((p-.15)/.85):1):58)}}};
  MK.mag5=()=>{const g=G(),c=compassObj(1.25),A={N:bar('N'),S:bar('S')};at(c.g,-1.1,0,0);g.add(c.g,A.N,A.S);const ar=arrow(g,[3.2,1.05,0],[2,1.05,0],'#FFC93C',.085);
   return{g,fit:s=>s.f||{x:.75,y:.2,z:0,w:3.5,h:1.6,pit:.78},items:[{x:-1.1,y:.2,z:0,w:1.8,h:1.5,pit:.9,n:'나침반',bx:[2.6,.6,2.6,.2]}],noItems:s=>!!s.fx,
    pose(s,p){const k=s.c==='aS'?'S':'N',on=!!s.c;A.N.visible=k==='N';A.S.visible=k==='S';const x=on?lerp(3.6,1.7,s.fx?ease(p/.5):1):3.3;A[k].position.set(x,0,0);ar.visible=!!s.arr;c.set(on?swing(90,k==='N'?180:0,s.fx?cl((p-.3)/.7):1):90)}}};
  MK.cmp5=()=>{const g=G(),m=bar('S'),c=compassObj(1.0);m.scale.setScalar(1.15);g.add(m,c.g);const ar=arrow(g,[2.35,.8,1.3],[2.6,.8,.35],'#FFC93C',.085);
   return{g,fit:s=>s.f||(s.c?{x:0,y:.2,z:.1,w:4,h:1.45,pit:.78}:{x:0,y:.2,z:.85,w:4,h:2.05,pit:.78}),
    pose(s,p){const X=s.c==='cS'?-2.6:2.6;const on=!!s.c,e=s.fx?ease(p/.5):1;m.position.z=0;if(on)c.g.position.set(X*(1.3-.3*e),0,(1-e)*1.4);else c.g.position.set(s.arr?2.6:0,0,1.75);ar.visible=!!s.arr;c.set(on?swing(90,0,s.fx?cl((p-.3)/.7):1):90)}}};
  /* 붙임딱지 종이 */
  function sheetOf(f){const g=G();M(g,box(1.75,.02,1.25),std('#FFFFFF',{roughness:.8}),0,.01,0);decal(g,1.7,1.2,f,0,.024,0,{rx:-Math.PI/2});contact(g,0,0,2,1.55,.4);return g}
  const stkN=()=>sheetOf((x,w,h)=>{for(let i=0;i<6;i++){x.save();x.translate(w*(.19+(i%3)*.31),h*(.28+Math.floor(i/3)*.45));x.strokeStyle='#C3CCD5';x.lineWidth=3;x.beginPath();x.arc(0,0,h*.19,0,6.3);x.stroke();x.rotate(i*Math.PI/3);const L=h*.15,W=h*.04;x.fillStyle='#D8281E';x.beginPath();x.moveTo(L,0);x.lineTo(0,-W);x.lineTo(0,W);x.fill();x.fillStyle='#B9C2CB';x.beginPath();x.moveTo(-L,0);x.lineTo(0,-W);x.lineTo(0,W);x.fill();x.restore()}});
  const stkO=()=>{const g=sheetOf((x,w,h)=>{for(let i=0;i<6;i++){x.fillStyle='#FFF6DC';x.strokeStyle='#DCC98C';x.lineWidth=4;x.beginPath();x.arc(w*(.19+(i%3)*.31),h*(.28+Math.floor(i/3)*.45),h*.19,0,6.3);x.fill();x.stroke()}});['clip','iruler','wood','cpaper','pruler','tie'].forEach((k,i)=>{const o=OB[k]();o.children.filter(c=>!c.castShadow&&c.renderOrder<0);at(o,(-.5+(i%3)*.5)*1.06,.03,(-.264+Math.floor(i/3)*.54),.24);o.scale.y=.06;g.add(o)});return g};
  MK.stk=()=>{const g=G(),s=stkN();s.scale.setScalar(1.6);g.add(s);return{g,fit:()=>({x:0,y:0,z:0,w:1.7,h:1.2,pit:.9})}};

  /* ── 준비물 ── */
  const add=(g,o,s,x,y,z,r)=>{at(o,x||0,y||0,z||0,s);if(r)o.rotation.y=r;g.add(o);return o};
  const ITEM={objs(g){[['can',-.62,-.45],['wood',.02,-.5],['balloon',.7,-.42],['clip',-.62,.2],['clamp',.02,.15],['cpaper',.7,.2],['iruler',-.55,.68],['tie',.02,.95],['pruler',.6,.68]].forEach((a,i)=>add(g,OB[a[0]](),.5,a[1],0,a[2],i===6?.12:i===8?-.12:0))},
   gmag(g){add(g,bar(),.85,0,0,0,.35)},osticker(g){add(g,stkO(),1.05,0,0,0,.12)},board(g){add(g,board(),.29,0,0,0,.12)},clip(g){add(g,OB.clip(),1.25,0,0,0,.35)},plate(g){add(g,plate(1),1,0,.03,0,.25);contact(g,0,0,2,1.6,.4)},pplate(g){add(g,plate(2),1,0,.03,0,.25);contact(g,0,0,2,1.6,.4)},
   bowl(g){add(g,bowlObj().g,.56)},cylm(g){add(g,cylmag(),.9,0,0,0,.35)},foil(g){const f=foilMag();f.ball.forEach(b=>b.visible=false);add(g,f.g,.64,0,0,0,.35)},mag2(g){add(g,bar('N'),.78,-.05,0,-.4,.2);add(g,bar('S'),.78,.05,0,.4,.2)},compass(g){const c=compassObj(1.2);c.set(90);add(g,c.g,.78)},mag(g){add(g,bar('N'),.85,0,0,0,.35)},nsticker(g){add(g,stkN(),1.05,0,0,0,.12)}};
  return{MK,ITEM}}
 return{concl:0,live,home,intro:(no,k)=>{const o=INTRO[no+k]&&INTRO[no+k]();if(o&&o.f)o.f=Object.assign({},o.f,{w:o.f.w*1.25});/* 카드가 좁은 화면에서는 그림 양옆이 잘림 */return o},sheet:(no,cap)=>SH[cap]||null,make}})();
