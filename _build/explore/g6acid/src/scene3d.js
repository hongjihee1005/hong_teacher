/* ───────── 입체 실험대(three.js r159) — 산과 염기 처음부터 끝까지 ─────────
   실험 차례·기록·판정은 그대로 두고, 그림이 나오는 모든 곳(실험 고르기·오늘의 실험·준비물·실험복·모든 실험·더 알아보기·결과 한 장의 관찰 그림)을 입체로 보여 줍니다.
   실험 화면은 원래 그림(SVG) 위에 입체 화면을 덮고(SVG는 투명하게만 해서 화면 읽기 이름은 그대로), 작은 그림은 같은 장면을 한 번 찍어 SVG 안에 넣습니다(deco).
   three.js를 못 받거나 WebGL이 없으면, 또는 '평면 그림'을 고르면 원래 그림이 보입니다.
   짜임: spec() 지금 단계 → 장면 이름 k와 모습 / MK[k]() 장면을 처음 쓸 때 한 번 만듦(g 물체·pose 모습·fit 보는 자리·items 하나씩 볼 것) / 그리기 하나로 모두 보여 줌.
   색깔·결과·방울 수는 data.js 값 그대로. 기구와 물질의 모양, 움직임은 이 실험관에서 그린 것. */
const S3=(function(){
 const LIBS=['../../../common/lib/three.min.js','https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
 let T=null,state='idle',W=null,wrap=null,cv=null,cap=null,tl=null;
 const flat=()=>!!DB.ui.flat;
 const wants=()=>!!(DB.cur&&V()&&['concl','sheet','intro'].indexOf(curStep().k)<0);
 function need(){if(state!=='idle')return state==='ok';state='load';if(window.WebGLRenderingContext)lib(0);else state='no';return false}
 function lib(i){if(window.THREE){T=window.THREE;boot();return}
  if(i>=LIBS.length){state='no';sync();return}
  const s=document.createElement('script');s.src=LIBS[i];s.onload=()=>{T=window.THREE;if(T)boot();else lib(i+1)};s.onerror=()=>{s.remove();lib(i+1)};document.head.appendChild(s)}
 function boot(){try{W=make();state='ok'}catch(e){if(window.console)console.warn(e);state='no'}sync();deco()}
 function btn(cls,html,fn){const b=document.createElement('button');b.type='button';b.className='lb-v3b '+cls;b.innerHTML=html;b.addEventListener('click',fn);return b}
 function shell(){wrap=document.createElement('div');wrap.className='lb-v3';cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');wrap.appendChild(cv);
  tl=document.createElement('div');tl.className='lb-v3tags';tl.setAttribute('aria-hidden','true');wrap.appendChild(tl);
  cap=document.createElement('div');cap.className='lb-v3cap';cap.setAttribute('role','status');wrap.appendChild(cap);
  const bar=document.createElement('div');bar.className='lb-v3bar';
  bar.appendChild(btn('lb-v3near',ic('eye')+'<span>하나씩 가까이</span>',()=>W.near()));
  bar.appendChild(btn('lb-v3all',ic('replay')+'<span>처음 모습</span>',()=>W.home()));
  bar.appendChild(btn('lb-v3tone',ic('sun')+'<span></span>',()=>{DB.ui.lit=!DB.ui.lit;save();sync()}));
  bar.appendChild(btn('lb-v3sw',ic('image')+'<span></span>',()=>{DB.ui.flat=!flat();save();sync()}));wrap.appendChild(bar)}
 /* renderScene이 그린 뒤마다 부름 */
 function sync(){const el=$('#lbScene');const on=el&&wants(),H=document.documentElement,d3=on&&state==='ok'&&!flat();H.classList.toggle('lb-dim',!!d3&&!DB.ui.lit);H.classList.toggle('lb-lit',!!d3&&!!DB.ui.lit);
  if(!on){if(el)el.classList.remove('lb-3on');if(wrap&&wrap.parentNode)wrap.remove();if(W)W.stop();if(PQ.length)deco();return}
  if(!need())return;
  if(wrap.parentNode!==el){el.appendChild(wrap)}
  const f=flat();el.classList.toggle('lb-3on',!f);wrap.classList.toggle('lb-v3off',f);
  wrap.querySelector('.lb-v3sw span').textContent=f?'입체로 보기':'평면 그림';
  wrap.querySelector('.lb-v3tone span').textContent=DB.ui.lit?'실험대 어둡게':'실험대 밝게';wrap.querySelector('.lb-v3tone').hidden=f;
  if(f)W.stop();else{W.tone(DB.ui.lit);W.update()}}

 /* ── 작은 그림(실험 고르기·오늘의 실험·결과 한 장): 같은 장면을 한 장씩 찍어 둠. 다 찍기 전에는 원래 그림 ── */
 const PC={},PQ=[];let pt=0;
 function pic(key,spec,ar,label,hide,meet){if(flat())return '';
  if(PC[key])return '<svg viewBox="0 0 '+Math.round(400*ar)+' 400" preserveAspectRatio="xMidYMid '+(meet?'meet':'slice')+'" '+(hide?'aria-hidden="true"':'role="img" aria-label="'+esc(label||'')+'"')+'><image href="'+PC[key]+'" width="'+Math.round(400*ar)+'" height="400" preserveAspectRatio="none"/></svg>';
  if(state!=='no'&&!PQ.some(q=>q.key===key))PQ.push({key,spec,ar});need();if(state==='ok')deco();return ''}
 /* 그림이 보이는 화면이면 한 장씩 찍고, 모두 찍으면 화면을 다시 그림 */
 function deco(){if(state!=='ok'){PQ.length=0;return}if(wants()&&!flat()&&$('#lbScene'))return;if(pt||!PQ.length)return;
  const go=()=>{pt=setTimeout(()=>{pt=0;if(wants()&&!flat()&&$('#lbScene')){if(W)W.free();return}const q=PQ.shift();if(q)try{PC[q.key]=W.shot(q.spec,q.ar)}catch(e){PC[q.key]='';if(window.console)console.warn(e)}
    if(PQ.length)go();else{if(W)W.free();if(!UI.fx&&!window.matchMedia('print').matches)render()}},16)};
  pt=1;W.ready.then(go)}

 /* ── 지금 단계 → 장면 모습 ── */
 const CLR='#D3E8F0';   /* 색깔이 없는 용액을 흰 홈판에서 알아볼 수 있게 그린 색 */
 const cell=(c,op,amt)=>({c,op,amt:amt==null?1:amt});
 const solc=s=>s.tr&&!s.color?CLR:s.c;
 const solW=on=>SOL.map(s=>cell(solc(s),s.tr?.6:.97,on?1:0));
 const colW=(L,op)=>L.map(c=>cell(c,op||.92));
 const six=[0,1,2,3,4,5];
 const DL=DROPS.map(d=>d+'방울');
 function sLit(b,r){return{k:'pl1',b:solW(1),lit:{b,r}}}
 function sPhen(go){const b=solW(1);SOL.forEach((s,i)=>{if(!s.acid)b[i]=cell(PINK,.9)});return{k:'pl1',a:go?solW(1):null,b,pour:go?{ix:six,n:2,c:()=>CLR}:null,head:'다른 홈판'}}
 function sCab(A,B,go){const a=solW(1),b=solW(1);SOL.forEach((s,i)=>{const on=i<3?A:B;if(on){b[i]=cell(CABC[s.cab],.92);if(on!=='go')a[i]=b[i]}});return{k:'pl1',a,b,pour:go?{ix:go,n:5,c:()=>PURP}:null}}
 function live(){const no=V().no,s=curStep(),id=s.id,f=fid()||'',r=R();
  if(id==='tools'){const on=r.done.tools||fxOn('tools');return{k:'tools'+no,on:on?1:0,fx:f}}
  if(id==='gear')return{k:'gear',on:has('gear')?1:0,fx:f};
  if(no===1){const o={k:'bot',paper:'',foam:0,watch:0,fx:f};
   if(id==='white'&&seqK('white',['wh']))o.paper='white';if(id==='text'&&seqK('text',['tx']))o.paper='text';
   if(id==='foam'){o.foam=seqK('foam',['sk','w5']);o.watch=o.foam>=2;if(!f)o.head=o.foam>=2?'5초 뒤':o.foam?'흔든 직후':''}return o}
  let o={k:'pl1',b:solW(1)};
  if((no===2||no===3)&&/^fill/.test(id)){o.b=solW(has(id));if(f)o.a=solW(0),o.pour={ix:six,n:3,c:i=>solc(SOL[i]),rise:1};if(id==='fill2')o.head='다른 홈판'}
  if(no===2){
   if(id==='cut')o.cut=has('cut')?1:.001;
   if(id==='blue')o=sLit(seqK('blue',['bB'])?(f?'go':1):0,0);
   if(id==='red')o=sLit(1,seqK('red',['bR'])?(f?'go':1):0);
   if(id==='phen')o=seqK('phen',['pD'])?sPhen(f):{k:'pl1',b:solW(1),head:'다른 홈판'}}
  if(no===3){
   if(id==='hot'||id==='strain')o={k:id,on:has(id)?1:0};
   if(id==='dropA'){const k=seqK('dropA',['dA'])||has('dropB');o=sCab(k?(f?'go':1):0,0,f?[0,1,2]:null)}
   if(id==='dropB'){const k=seqK('dropB',['dB']);o=sCab(1,k?(f?'go':1):0,f?[3,4,5]:null)}}
  if(no===4){o={k:'pl2',fill:1,A:0,B:0,day:0,day0:0,lid:0,tw:0};
   if(id==='fill')o.fill=has('fill')?1:0;
   const kA=seqK('putA',['tA','pA']),kB=seqK('putB',['tB','pB']);
   if(id==='putA'){o.A=kA>=2?1:0;o.tw=f==='pA'||kA===1?1:0}
   if(id==='putB'){o.A=1;o.B=kB>=2?1:0;o.tw=f==='pB'||kB===1?2:0}
   if(id==='wait'){const k=seqK('wait',['d1','d3','d7']);o.A=o.B=1;o.day=DAYS[k];o.day0=f?DAYS[k-1]:o.day;o.lid=k?1:0;o.head=['넣은 직후','하루 뒤','사흘 뒤','일주일 뒤'][k]}
   if(id==='more'){o.k='pl3';o.A=o.B=f==='mm'||r.seen.mm?1:0;if(o.A&&!f)o.head='며칠 뒤'}}
  if(no===5){const K=/B$/.test(id)?'B':'A',add=/^add/.test(id),L=MIX[K];
   o.head=K==='A'?'첫째 줄':'넷째 줄';o.lab=DL;const c0=DROPS.map(()=>cell(CLR,.6));
   if(/^base/.test(id)){o.b=c0.map(c=>cell(c.c,c.op,has(id)?1:0));if(f)o.a=c0.map(c=>cell(c.c,c.op,0)),o.pour={ix:six,n:3,c:()=>CLR,rise:1}}
   else if(/^cab/.test(id)){o.b=has(id)?colW(six.map(()=>L[0])):c0;if(f)o.a=c0,o.pour={ix:six,n:3,c:()=>PURP}}
   else if(add){const j=s.cells.indexOf(f)+1;o.b=colW(DROPS.map((d,i)=>L[i&&(r.seen[s.cells[i-1]]||i===j)?i:0]));if(j)o.a=o.b.map((c,i)=>i===j?cell(L[0],.92):c),o.pour={ix:[j],n:Math.min(5,DROPS[j]/5),c:()=>CLR}}
   else o.b=colW(six.map(()=>MIX.A[0]))}
  o.fx=f;return o}

 function make(){
  shell();
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  let PR=Math.min(window.devicePixelRatio||1,1.75);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1.6,.5,80);
  const FF=getComputedStyle(document.body).fontFamily||'sans-serif';
  const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c};
  const tex=(c,o)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return Object.assign(t,o||{})};

  /* 환경 조명: 창문 하나·천장 등 둘·밝은 벽이 있는 작은 방 */
  (function(){const room=new T.Scene();const put=(w,h,d,x,y,z,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);room.add(m)};
   put(20,12,20,0,3,0,'#C9D0D6',.75);put(20,.2,20,0,-2.6,0,'#B98F62',.55);
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)put(.1,2.6,2.3,-9.6,2.6+i*3-1,3.4+j*2.7,'#F4FAFF',9);   /* 왼쪽 창 */
   put(5,.1,1.1,0,8.6,3,'#FFFFFF',9);put(5,.1,1.1,2,8.6,-3,'#FFFFFF',6);put(.1,4,.5,9.6,3,2,'#FFFFFF',3);
   const P=new T.PMREMGenerator(R);sc.environment=P.fromScene(room,.02).texture;P.dispose()})();
  const sun=new T.DirectionalLight('#FFF6E8',1.7);sun.position.set(-5,9,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-7,near:1,far:28});sc.add(sun);

  /* 배경: 밝은 벽 하나(눈길이 실험 물체로 가게) */
  /* 두 가지 밝기: 차분한 청회색(처음) · 밝은 실험대(교실이 밝을 때, 작은 그림과 인쇄도 이쪽) */
  const TN={dim:{d:'#3F5A70',w:['#2C4357','#38536A','#48657C']},lit:{d:'#9DB0BC',w:['#F3F6F8','#E3EAEE','#D3DDE3']}};
  const back=k=>canvas(8,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);TN[k].w.forEach((c,i)=>g.addColorStop(i/2,c));x.fillStyle=g;x.fillRect(0,0,w,h)});
  const wall=new T.Mesh(new T.PlaneGeometry(170,24),new T.MeshBasicMaterial({map:null,toneMapped:false}));wall.position.set(0,6.2,-13);sc.add(wall);

  /* 실험대: 무늬 없는 차분한 상판 — 흰 홈판·투명한 유리·용액 색깔이 잘 보이게 */
  const top=k=>canvas(512,512,(x,w)=>{x.fillStyle=TN[k].d;x.fillRect(0,0,w,w);for(let i=0;i<5200;i++){x.fillStyle=rnd(i,3)>.5?'rgba(255,255,255,.05)':'rgba(30,45,60,.07)';x.fillRect(rnd(i,5)*w,rnd(i,7)*w,1+rnd(i,9)*1.6,1+rnd(i,11)*1.6)}});
  for(const k in TN){const wt=tex(top(k),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});wt.repeat.set(24.7,9.2);TN[k].dt=wt;TN[k].wt=tex(back(k),{magFilter:T.LinearFilter})}
  /* 어두운 쪽: 유리를 조금 더 진하게, 색깔이 있는 용액은 뒤의 상판 색이 덜 비치게(식초가 탁한 색으로 보이지 않게) */
  let tn0='';function tone(k){if(k===tn0)return;tn0=k;desk.material.map=TN[k].dt;wall.material.map=TN[k].wt;sc.background.set(TN[k].w[0]);desk.material.needsUpdate=wall.material.needsUpdate=true;glass.opacity=k==='dim'?.2:.13;if(lvl<2)SOL.forEach((s,i)=>{if(s.tr&&s.color){mats[i].transmission=k==='dim'?.5:1;mats[i].color.set(k==='dim'?'#F8D568':'#FFF1B8')}});sun.intensity=k==='dim'?2:1.7}
  const desk=new T.Mesh(new T.BoxGeometry(120,.5,46),new T.MeshStandardMaterial({map:TN.dim.dt,roughness:.5,envMapIntensity:.7}));desk.position.set(0,-.25,17.9);desk.receiveShadow=true;sc.add(desk);

  /* 점적병 모양 */
  const V2=a=>a.map(p=>new T.Vector2(p[0],p[1]));
  const bodyG=new T.LatheGeometry(V2([[0,.03],[.40,.03],[.47,.05],[.5,.12],[.5,1.5],[.485,1.6],[.42,1.7],[.3,1.77],[.235,1.81],[.235,1.98],[.26,2],[.26,2.04]]),64);
  const LV=1.36;   /* 용액 높이 */
  const liqG=new T.LatheGeometry(V2([[0,.09],[.36,.09],[.43,.115],[.46,.18],[.46,LV+.035],[.445,LV+.012],[.41,LV],[0,LV]]),64);
  const surfG=new T.TorusGeometry(.452,.011,8,64);
  const glass=new T.MeshPhysicalMaterial({color:'#EAF5FA',metalness:0,roughness:.03,transparent:true,opacity:.13,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.02,depthWrite:false,side:T.FrontSide});
  const glassIn=glass.clone();glassIn.side=T.BackSide;glassIn.opacity=.07;
  const rim=new T.MeshPhysicalMaterial({color:'#DCEBF2',roughness:.05,transparent:true,opacity:.45,envMapIntensity:1.6,depthWrite:false});
  /* 유리는 비스듬히 볼수록 진하게 보임 → 가장자리 윤곽 */
  const edge=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.33,.44,.51,pow(f,3.2)*.62);}'}); 
  const red=new T.MeshPhysicalMaterial({color:'#C8402C',roughness:.38,clearcoat:.35,clearcoatRoughness:.3});
  const capG=new T.LatheGeometry(V2([[0,1.94],[.31,1.94],[.325,1.96],[.325,2.2],[.3,2.24],[.2,2.27],[.155,2.33],[.125,2.52],[.075,2.72],[.055,2.78],[0,2.79]]),48);
  const ribG=new T.BoxGeometry(.022,.2,.03);
  /* 빛이 지나는 용액: 꺾임 정도는 물(1.33). 불투명한 용액은 속에서 빛이 퍼진 것처럼 부드러운 재질 */
  const mats=SOL.map(s=>s.tr?new T.MeshPhysicalMaterial({color:s.color?'#FFF1B8':'#F6FCFF',roughness:0,metalness:0,transmission:1,ior:1.33,thickness:.12,attenuationColor:new T.Color(s.color?'#F6CC46':'#C4E4F2'),attenuationDistance:s.color?.13:.9,envMapIntensity:.7,specularIntensity:.6})
   :new T.MeshPhysicalMaterial({color:s.c,roughness:.42,sheen:.4,sheenColor:new T.Color('#FFFFFF'),envMapIntensity:.95}));
  /* 거품: 용액 윗면에 겹겹이 */
  const NB=260,bubG=new T.SphereGeometry(1,10,8),bubM=new T.MeshPhysicalMaterial({color:'#FFFFFF',roughness:.12,transparent:true,opacity:.8,envMapIntensity:1.1,clearcoat:1,depthWrite:true});
  const BB=[];for(let i=0;i<NB;i++){const lay=i<130?0:i<215?1:2,a=i*2.39996,q=Math.sqrt((i<130?i+.5:i<215?i-129.5:i-214.5)/(i<130?130:i<215?85:45));BB.push([Math.cos(a)*q*(.40-lay*.05),LV+.02+lay*.05+rnd(i,5)*.025,Math.sin(a)*q*(.40-lay*.05),.024+rnd(i,9)*rnd(i,12)*.04])}
  const spot=canvas(128,128,x=>{const g=x.createRadialGradient(64,64,18,64,64,64);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.6,'rgba(0,0,0,.24)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const spotT=tex(spot),X=i=>-3.75+i*1.5;
  sc.background=new T.Color('#DCE4E9');
  /* ── 물체 만들기 도우미 ── */
  const G=()=>new T.Group(),std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{})),phy=(c,o)=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.3},o||{}));
  const M=(p,ge,ma,x,y,z,ns)=>{const m=new T.Mesh(ge,ma);m.position.set(x||0,y||0,z||0);m.castShadow=!ns;m.receiveShadow=!ns;p.add(m);return m};
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n)=>new T.CylinderGeometry(a,b,h,n||40),lat=(a,n)=>new T.LatheGeometry(V2(a),n||56),tor=(r,t)=>new T.TorusGeometry(r,t,10,56),sph=(r,n)=>new T.SphereGeometry(r,n||28,Math.round((n||28)*.7));
  const cl=x=>Math.max(0,Math.min(1,x)),ease=p=>1-Math.pow(1-cl(p),3),sm=(p,a,b)=>{const q=cl((p-a)/(b-a));return q*q*(3-2*q)};
  const rshape=(w,d,r)=>{const s=new T.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s};
  const ext=(s,h,bv)=>{const g=new T.ExtrudeGeometry(s,{depth:h-2*bv,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:3,curveSegments:28});g.rotateX(-Math.PI/2);g.translate(0,bv,0);return g};
  const rbox=(w,h,d,r)=>ext(rshape(w-.04,d-.04,r),h,.02);
  const contact=(p,x,z,w,d,o)=>{const m=M(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:spotT,transparent:true,depthWrite:false,toneMapped:false,color:'#1C2A36',opacity:o||.6}),x,.006,z,1);m.rotation.x=-Math.PI/2;return m};
  const steelM=()=>std('#C3CBD1',{metalness:1,roughness:.26}),paperM=o=>std('#FFFFFF',Object.assign({roughness:.92,emissive:'#FFFFFF',emissiveIntensity:.34},o||{}));
  const steel=steelM(),dark=phy('#2C3640',{roughness:.35,clearcoat:.6});
  const cane=(p,a,b,r,ma)=>{const A=new T.Vector3(...a),Bv=new T.Vector3(...b),d=Bv.clone().sub(A),m=M(p,cyl(r,r,d.length(),14),ma);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};

  /* 이름표. 좁은 화면(tall)은 두 줄로 크게 */
  const tags=[];let tall=false;
  const tagC=(t,tl)=>canvas(512,tl?256:144,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.strokeStyle='#C9CFD4';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1F2836';
   const S=t.split(' ');let L=[t];if(S.length>1&&(tl||t.length>7)){const h2=S.reduce((a,_,i)=>i&&Math.abs(S.slice(0,i).join(' ').length-t.length/2)<Math.abs(S.slice(0,a).join(' ').length-t.length/2)?i:a,1);L=[S.slice(0,h2).join(' '),S.slice(h2).join(' ')]}
   let z=tl?(L.length>1?106:128):L.length>1?66:92;do{x.font='800 '+z+'px '+FF;z-=2}while(L.some(q=>x.measureText(q).width>w-26)&&z>30);L.forEach((q,k)=>x.fillText(q,w/2,h/2+4+(k-(L.length-1)/2)*Math.min(z*1.08,h*.47)))});
  function tag(p,t,x,z,w,rx){const m=std('#FFFFFF',{map:tex(tagC(t,tall)),roughness:.8,envMapIntensity:.95}),o=new T.Mesh(box(1,.281,.02),six.map(k=>k===4?m:std('#EDEFF1')));
   w=w||1.34;o.rotation.x=rx==null?-.42:rx;o.castShadow=true;o.receiveShadow=true;p.add(o);o.layers.set(1);const e={t,m,o,w,x,z};tags.push(e);fitTag(e);return o}
  function fitTag(e){const h=tall?1.72:1;e.o.scale.set(e.w*(tall?1.08:1),e.w*h,1);e.o.position.set(e.x,.02+e.w*.281*h/2*Math.cos(e.o.rotation.x),e.z+(tall&&e.w>1.9?.22:0))}
  function drawTags(){tags.forEach(e=>{e.m.map.dispose();e.m.map=tex(tagC(e.t,tall));fitTag(e)})}
  /* 살아 있는 화면에서는 종이 이름표 대신 또렷한 글자(HTML)를 그 자리에. 작은 그림을 찍을 때만 종이 이름표(layer 1) */
  const pv=new T.Vector3(),pq=new T.Vector3();
  function labels(){const w=cw,h=ch,fs=Math.max(11.5,Math.min(w<520?11.5:24,w*.0132));tags.forEach(e=>{let o=e.o,vis=true;for(let q=o;q;q=q.parent)if(!q.visible){vis=false;break}if(!vis){if(e.d)e.d.hidden=true;return}
    if(!e.d){e.d=document.createElement('span');tl.appendChild(e.d)}e.d.hidden=false;if(e.d.textContent!==e.t)e.d.textContent=e.t;o.getWorldPosition(pv);pq.copy(pv);pq.x+=e.w*.56;pv.project(cam);pq.project(cam);const mw=Math.max(44,Math.abs(pq.x-pv.x)*w*(w<520?.98:1.08)),f=Math.min(fs*(C.foc>=0?1.25:1),30);e.d.style.fontSize=f+'px';e.d.style.maxWidth=mw+'px';e.d.style.width='max-content';e.d.style.transform='translate('+((pv.x+1)/2*w).toFixed(1)+'px,'+((1-pv.y)/2*h).toFixed(1)+'px) translate(-50%,-50%)'})}
  function setTag(e0,t){const e=tags.find(q=>q.o===e0);if(e.t===t)return;e.t=t;e.m.map.dispose();e.m.map=tex(tagC(t,tall))}

  /* 점적병. mat 용액 재질(없으면 빈 병) · full 거꾸로 들 때 */
  const fullG=lat([[0,.06],[.43,.1],[.46,.18],[.46,1.5],[.4,1.66],[.2,1.8],[.2,1.95],[0,1.95]]);
  function bottle(mat,full){const g=G(),o={g};if(mat){o.liq=M(g,full?fullG:liqG,mat,0,0,0,1);if(!full){const s=M(g,surfG,rim,0,LV+.03,0,1);s.rotation.x=Math.PI/2;s.renderOrder=3;o.sf=s}}
   M(g,bodyG,glassIn,0,0,0,1).renderOrder=2;M(g,bodyG,glass,0,0,0,1).renderOrder=6;M(g,bodyG,edge,0,0,0,1).renderOrder=5;M(g,capG,red);
   const rb=new T.InstancedMesh(ribG,red,26),q=new T.Object3D();for(let k=0;k<26;k++){const a=k/26*Math.PI*2;q.position.set(Math.sin(a)*.325,2.08,Math.cos(a)*.325);q.rotation.y=a;q.updateMatrix();rb.setMatrixAt(k,q.matrix)}g.add(rb);return o}
  const tint=(c,op)=>phy(c,{transparent:true,opacity:op==null?.9:op,roughness:.08,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9});

  /* 초시계(받침대에 걸어 둠) */
  const wc=canvas(256,256,()=>{}),wtx=tex(wc);let wSec=-1;
  function face(n){if(n===wSec)return;wSec=n;const x=wc.getContext('2d');x.fillStyle='#F4F6F8';x.fillRect(0,0,256,256);x.fillStyle='#17251C';x.beginPath();x.rect(30,82,196,92);x.fill();x.fillStyle='#8CF0A8';x.font='800 68px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('00:0'+n,128,131);wtx.needsUpdate=true}
  const watch=new T.Group();
  (function(){const m=(g,ma,x,y,z,rx)=>{const o=new T.Mesh(g,ma);o.position.set(x,y,z);if(rx)o.rotation.x=rx;o.castShadow=true;watch.add(o);return o};
   m(new T.BoxGeometry(1.1,.07,.8),steel,0,.035,0);m(new T.CylinderGeometry(.035,.035,3.2,16),steel,0,1.6,-.12);m(new T.CylinderGeometry(.56,.56,.2,48),dark,0,3.25,.02,Math.PI/2);m(new T.CylinderGeometry(.08,.08,.16,20),steel,0,3.87,.02);
   const f=m(new T.CircleGeometry(.48,48),new T.MeshStandardMaterial({map:wtx,roughness:.3,emissive:'#FFFFFF',emissiveMap:wtx,emissiveIntensity:.35}),0,3.25,.125);f.castShadow=false;watch.visible=false})();


  /* 핀셋(끝이 원점, 위로 뻗음) · 가위(끝이 앞) · 리트머스 시험지 */
  function tweezers(){const g=G(),b=G();g.add(b);[-1,1].forEach(s=>{const a=M(b,box(.13,1.9,.045),steel,0,1.62,s*.13);a.rotation.x=-s*.09;const t=M(b,cyl(.055,.016,.75,10),steel,0,.36,s*.022);t.rotation.x=s*.03});M(b,box(.14,.34,.12),steel,0,2.66,0);b.rotation.z=-.5;b.rotation.x=-.25;return g}
  function scissors(){const g=G(),h=phy('#E4572E',{roughness:.35,clearcoat:.5}),A=[];[-1,1].forEach(s=>{const a=G();const sh=new T.Shape();sh.moveTo(0,-.1);sh.lineTo(1.5,-.015);sh.lineTo(1.5,.015);sh.lineTo(0,.1);const b=M(a,ext(sh,.05,0),steel,0,s*.03,0);
    M(a,box(.75,.08,.13),h,-.35,.04+s*.03,s*.12).rotation.y=-s*.32;const r=M(a,tor(.3,.075),h,-.95,.06+s*.03,s*.36);r.rotation.x=Math.PI/2;g.add(a);A.push(a)});M(g,cyl(.07,.07,.14,18),steel,0,.06,0);
   return{g,open(v){A[0].rotation.y=v;A[1].rotation.y=-v}}}
  const litM=c=>std(c,{roughness:.95,envMapIntensity:.5});
  /* 홈판: 흰 플라스틱 판에 홈. R 홈 반지름, sp·sz 홈 사이 */
  const PH=.56,plM=phy('#EEF2F4',{roughness:.32,clearcoat:.5,clearcoatRoughness:.2,envMapIntensity:.85}),cupM=phy('#E3E9ED',{roughness:.3,side:T.DoubleSide});
  function plate(nc,nr,sp,sz,Rw){const g=G(),w=nc*sp+.25,d=nr*sz+.25,s=rshape(w,d,.28),L=[];
   const cup=lat([[0,.08],[Rw-.1,.08],[Rw-.02,.14],[Rw,.24],[Rw,PH]],44),rg=tor(Rw+.035,.035),lq=lat([[0,0],[Rw-.09,0],[Rw-.04,.012],[Rw-.012,.045]],44);
   for(let r=0;r<nr;r++)for(let c=0;c<nc;c++){const x=(c-(nc-1)/2)*sp,z=(r-(nr-1)/2)*sz,h=new T.Path();h.absarc(x,-z,Rw,0,Math.PI*2,true);s.holes.push(h);
    const u=M(g,cup,cupM,x,0,z);u.castShadow=false;const t=M(g,rg,plM,x,PH,z);t.rotation.x=Math.PI/2;
    const m=tint(CLR,.6);m.side=T.DoubleSide;const q=M(g,lq,m,x,.1,z,1);q.receiveShadow=true;L.push({x,z,q,m})}
   M(g,ext(s,PH,0),plM);contact(g,0,.1,w*1.12,d*1.35,.8);return{g,L,w,d}}
  function fillW(w,a,b,t){const amt=a.amt+(b.amt-a.amt)*t;w.q.visible=amt>.02;w.q.position.y=.1+.24*amt;w.m.color.set(a.c===b.c?a.c:mixc(a.c,b.c,t));w.m.opacity=a.op+(b.op-a.op)*t}

  /* 점적병을 기울여 떨어뜨리기 */
  function pourer(p){const g=G(),m=tint(PURP,.92),b=bottle(m,1);b.g.position.y=-2.79;const t=G();t.add(b.g);t.rotation.z=2.5;t.scale.setScalar(.78);g.add(t);p.add(g);g.visible=false;
   const dm=tint(PURP,.9),D=six.map(()=>M(p,sph(.062,14),dm,0,0,0));
   /* q 0~1: 홈마다 차례로. 돌려주는 값 = 홈마다 변한 정도 */
   return(P,q,L)=>{const out={};D.forEach(d=>d.visible=false);g.visible=!!P&&q<1;if(!P)return out;const n=P.ix.length,s=Math.min(n-1,Math.floor(q*n)),u=q*n-s;
    P.ix.forEach((i,j)=>{out[i]=j<s?1:j>s?0:sm(u,P.n===1?.42:.4,.97)});
    const at=L[P.ix[s]],pr=L[P.ix[Math.max(0,s-1)]],k=s?sm(u,0,.24):1;g.position.set(pr.x+(at.x-pr.x)*k,1.35+(1-sm(q,0,.08))*1.5+sm(q,.95,1)*1.2,at.z);
    const c=P.c(P.ix[s]);m.color.set(c);m.opacity=c===CLR?.45:.92;dm.color.set(c===CLR?'#BFDDEA':c);
    for(let j=0;j<P.n;j++){const a=.26+j*.5/P.n,f=(u-a)/.17;if(f>0&&f<1){D[j].visible=true;D[j].position.set(at.x,1.3-f*f*.95,at.z);D[j].scale.set(1,1.25,1)}}
    return out}}

  /* 비커 · 양배추 · 주전자 · 체 */
  const beakG=lat([[0,.03],[.92,.03],[.985,.06],[1,.14],[1,2.24],[1.05,2.33],[1.04,2.36]],64);
  const markT=tex(canvas(256,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#FFFFFF';x.font='700 44px '+FF;x.textBaseline='middle';for(let i=0;i<9;i++){const y=h-40-i*52,b=i%2;x.fillRect(40,y-3,b?90:54,6);if(b)x.fillText(String((i+1)*20),140,y)}}));
  function beaker(ma){const g=G(),o={g};if(ma){const b=lat([[0,0],[.9,0],[.955,.06],[.965,.12],[.965,1],[0,1]],56);o.liq=M(g,b,ma,0,.07,0,1);o.liq.renderOrder=3;const u=M(o.liq,new T.CircleGeometry(.963,48),ma,0,1.004,0,1);u.rotation.x=-Math.PI/2;u.renderOrder=4}
   M(g,beakG,glassIn,0,0,0,1).renderOrder=2;M(g,beakG,glass,0,0,0,1).renderOrder=6;M(g,beakG,edge,0,0,0,1).renderOrder=5;const r=M(g,tor(1.045,.02),rim,0,2.35,0,1);r.rotation.x=Math.PI/2;
   const k=M(g,new T.CylinderGeometry(1.012,1.012,1.7,24,1,true,-.35,.75),new T.MeshBasicMaterial({map:markT,transparent:true,depthWrite:false,opacity:.9}),0,1.15,0,1);k.renderOrder=7;contact(g,.1,0,3,2.8,.6);return o}
  const bitG=new T.CylinderGeometry(.2,.2,.11,10,1,true,0,1.7),bitM=std('#FFFFFF',{side:T.DoubleSide,roughness:.45});
  function bits(n,rad,h,seed,dome){const m=new T.InstancedMesh(bitG,bitM,n),q=new T.Object3D(),C=['#6A2467','#7B2E72','#8E3F86','#5A1D58','#B77BB0'];m.castShadow=m.receiveShadow=true;m.frustumCulled=false;
   for(let i=0;i<n;i++){const a=i*2.39996,r=Math.sqrt((i%23+.5)/23)*rad,y=(i/n)*h*(dome?1-.6*(r/rad)*(r/rad):1);q.position.set(Math.cos(a)*r,y,Math.sin(a)*r);q.rotation.set(rnd(i,seed)*6.28,rnd(i,seed+1)*6.28,rnd(i,seed+2)*6.28);q.scale.setScalar(.75+rnd(i,seed+3)*.6);q.updateMatrix();m.setMatrixAt(i,q.matrix);m.setColorAt(i,new T.Color(C[Math.floor(rnd(i,seed+4)*5)%5]))}return m}
  function cabbage(){const g=G();const t=tex(canvas(512,256,(x,w,h)=>{x.fillStyle='#6E2A68';x.fillRect(0,0,w,h);x.strokeStyle='rgba(225,180,220,.75)';for(let i=0;i<9;i++){const u=i/9*w+20;x.lineWidth=6;x.beginPath();x.moveTo(u,h);x.quadraticCurveTo(u+8,h*.5,u,10);x.stroke();for(let k=0;k<7;k++)for(const s of [-1,1]){x.lineWidth=2;x.beginPath();x.moveTo(u,h-k*30);x.quadraticCurveTo(u+s*16,h-k*30-20,u+s*30,h-k*30-34);x.stroke()}}}));
   const ma=phy('#FFFFFF',{map:t,roughness:.45,sheen:.5,sheenColor:new T.Color('#C9A0D0')});for(let i=0;i<6;i++){const e=new T.SphereGeometry(1-i*.012,36,24,0,2.5,.1,2.3),m=M(g,e,ma,0,.95,0);m.rotation.y=i*1.13;m.rotation.z=(i%2?1:-1)*.12;m.material.side=T.DoubleSide}M(g,sph(.95),ma,0,.95,0);contact(g,0,0,2.6,2.6);return g}
  function kettle(){const g=G();M(g,lat([[0,0],[.95,0],[1.02,.1],[1,.7],[.86,1.25],[.6,1.55],[.56,1.62],[.5,1.66],[0,1.74]]),steel);M(g,sph(.12),dark,0,1.84,0);
   const c=new T.CatmullRomCurve3([[-.85,.75],[-1.2,.95],[-1.38,1.35],[-1.62,1.62]].map(p=>new T.Vector3(p[0],p[1],0)));M(g,new T.TubeGeometry(c,24,.13,16),steel);
   const h=new T.CatmullRomCurve3([[.9,.5],[1.5,.6],[1.6,1.2],[1.3,1.6],[.72,1.42]].map(p=>new T.Vector3(p[0],p[1],0)));M(g,new T.TubeGeometry(h,30,.1,14),dark);contact(g,0,0,3,3);return g}
  const netT=tex(canvas(256,256,(x,w)=>{x.clearRect(0,0,w,w);x.strokeStyle='#8D98A1';x.lineWidth=5;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*32,0);x.lineTo(i*32,w);x.moveTo(0,i*32);x.lineTo(w,i*32);x.stroke()}}),{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});netT.repeat.set(7,3);
  function sieve(){const g=G();M(g,new T.SphereGeometry(.98,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),std('#FFFFFF',{map:netT,transparent:true,side:T.DoubleSide,metalness:.5,roughness:.4,alphaTest:.25}),0,0,0).scale.y=.72;const r=M(g,tor(1.02,.05),steel,0,0,0);r.rotation.x=Math.PI/2;
   cane(g,[.92,0,-.42],[2.5,.16,-.95],.06,dark);return g}
  const smoke=tex(canvas(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}));
  function steam(p,x,y){const L=six.map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:smoke,transparent:true,depthWrite:false,opacity:0}));s.renderOrder=9;p.add(s);return s});return(a,t)=>L.forEach((s,i)=>{const q=(i/6+t*.00028)%1;s.visible=a>0;s.material.opacity=.3*a*Math.sin(q*Math.PI);s.position.set(x+Math.sin(i*2+q*3)*.35,y+q*1.7,Math.cos(i*3)*.25);s.scale.setScalar(.5+q*.9)})}

  /* 여러 가지 물질: 0 달걀 껍데기 1 조개껍데기 2 달걀흰자 3 닭 가슴살 4 대리암 조각 5 두부 */
  function lump(w,h,d,e,no,seed){const g=new T.SphereGeometry(1,36,26),p=g.attributes.position,f=v=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+no*(Math.sin(x*5+seed)*Math.sin(y*6+seed*2)*Math.sin(z*5+seed*3));p.setXYZ(i,f(x)*w*n,f(y)*h*n,f(z)*d*n)}g.computeVertexNormals();return g}
  function matter(k){const g=G(),ms=[],mk=(c,o)=>{const m=phy(c,Object.assign({roughness:.55,side:T.DoubleSide},o||{}));ms.push(m);return m};
   if(k===0){const out=mk('#D9A57C',{roughness:.7}),inn=mk('#FBF3E6',{roughness:.7});[[0,0,.3,0],[-.2,.02,.24,2],[.22,.01,.26,4],[.02,.09,.22,5]].forEach((a,i)=>{const h=G();const s=new T.SphereGeometry(a[2]*1.8,10,7,i,1.5,.3,.85);const p=s.attributes.position;for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)-a[2]*1.35);s.computeVertexNormals();M(h,s,i%2?inn:out);h.position.set(a[0],a[1]+.07,(i-1.5)*.14);h.rotation.set(i%2?.5:-.2,a[3],i%2?.4:0);g.add(h)})}
   if(k===1){const m=mk('#FFFFFF',{roughness:.5,map:tex(canvas(256,64,(x,w,h)=>{x.fillStyle='#EBD3BD';x.fillRect(0,0,w,h);for(let i=0;i<5;i++){x.fillStyle=i%2?'rgba(150,96,66,.34)':'rgba(255,248,238,.55)';x.fillRect(0,i*13+3,w,5)}}))});
    const s=new T.SphereGeometry(.42,60,20,0,Math.PI*2,0,Math.PI/2),p=s.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(x,z+.42),r=1+.045*Math.cos(a*22);p.setXYZ(i,x*r*1.08,y*.55*r,z*r*(z<0?.86:1))}s.computeVertexNormals();M(g,s,m,0,.05,0);M(g,sph(.07,14),m,0,.12,-.33)}
   if(k===2){const m=mk('#FFFFFF',{roughness:.3,clearcoat:.5});M(g,lump(.3,.17,.24,.62,.05,1),m,-.06,.18,.02);M(g,lump(.17,.13,.16,.6,.06,4),m,.27,.14,.14)}
   if(k===3){const m=mk('#FFFFFF',{roughness:.6,map:tex(canvas(256,256,(x,w)=>{x.fillStyle='#EBCDB6';x.fillRect(0,0,w,w);for(let i=0;i<90;i++){x.strokeStyle=rnd(i,3)>.5?'rgba(206,160,132,.14)':'rgba(255,240,226,.22)';x.lineWidth=1+rnd(i,5)*4;const y=rnd(i,7)*w;x.beginPath();x.moveTo(0,y);x.quadraticCurveTo(128,y+18*rnd(i,8)-9,w,y);x.stroke()}}))});M(g,lump(.36,.16,.19,.55,.06,2),m,0,.18,-.08).rotation.y=.2;M(g,lump(.27,.12,.14,.55,.06,5),m,.08,.14,.25).rotation.y=-.25}
   if(k===4){const s=new T.IcosahedronGeometry(.33,1),p=s.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=1+.16*Math.sin(x*17+1)*Math.cos(z*13+y*9);p.setXYZ(i,x*n*1.15,y*n*.72,z*n)}s.computeVertexNormals();const m=mk('#E6E3DC',{roughness:.5,flatShading:true});M(g,s,m,-.05,.24,0);const b=M(g,s,m,.3,.12,.18);b.scale.setScalar(.42);b.rotation.y=2}
   if(k===5)M(g,lump(.31,.24,.29,.28,.012,3),mk('#FAF2DC',{roughness:.7}),0,.25,0);
   const b0=ms.map(m=>m.color.clone());
   return{g,set(melt,soft){const s=1-.62*melt;g.scale.set(s*(1+.3*soft),s*(1-.3*soft),s*(1+.3*soft));ms.forEach((m,i)=>{const t=soft>.01;if(m.transparent!==t){m.transparent=t;m.needsUpdate=true}m.opacity=1-.22*soft;m.color.copy(b0[i]).lerp(new T.Color('#E8E2CC'),.4*soft)})}}}

  /* 실험복 · 보안경 · 장갑 */
  const coatM=std('#F7F9FB',{roughness:.88,side:T.DoubleSide}),gloveM=phy('#6F9FD8',{roughness:.45,clearcoat:.25}),frM=phy('#2F68B0',{roughness:.3,clearcoat:.7}),lenM=phy('#D6EDF7',{transparent:true,opacity:.2,roughness:.04,envMapIntensity:1.4,depthWrite:false});
  /* 실험용 보안경: 얼굴을 감싸는 한 장짜리 투명판 + 부드러운 테 + 다리 */
  function goggles(){const g=G(),RR=.72,W2=.88,H2=.29,pt=(a,k)=>{const c=Math.cos(a),n=Math.sin(a),e=.55,x=Math.sign(c)*Math.pow(Math.abs(c),e)*W2*k;let y=Math.sign(n)*Math.pow(Math.abs(n),e)*H2*k;const nose=Math.exp(-Math.pow(x/.17,2));if(y<0)y+=.15*nose*Math.min(1,-y/H2);const t=x/RR;return new T.Vector3(Math.sin(t)*RR,y,Math.cos(t)*RR-RR)};
   const P=[],I=[],N=72,K=8;for(let r=0;r<=K;r++)for(let i=0;i<=N;i++){const q=pt(i/N*Math.PI*2,Math.max(.001,r/K));P.push(q.x,q.y,q.z)}for(let r=0;r<K;r++)for(let i=0;i<N;i++){const a=r*(N+1)+i,b=a+N+1;I.push(a,b,a+1,a+1,b,b+1)}
   const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(P,3));ge.setIndex(I);ge.computeVertexNormals();M(g,ge,lenM,0,0,0,1).renderOrder=8;
   const L=[];for(let i=0;i<N;i++)L.push(pt(i/N*Math.PI*2,1));M(g,new T.TubeGeometry(new T.CatmullRomCurve3(L,true),160,.032,10,true),frM);
   [-1,1].forEach(s=>{const e=pt(s>0?0:Math.PI,1);M(g,new T.TubeGeometry(new T.CatmullRomCurve3([[e.x,.05,e.z],[e.x+s*.05,.06,e.z-.3],[e.x+s*.03,.04,e.z-.75],[e.x-s*.0,-.1,e.z-.98]].map(q=>new T.Vector3(...q))),24,.03,8),frM)});return g}
  function glove(s){const g=G(),ma=gloveM,K=[];const cap2=(x0,y0,x1,y1,r)=>{const m=cane(g,[x0*s,y0,0],[x1*s,y1,0],r,ma);[[x0,y0],[x1,y1]].forEach(q=>M(g,sph(r,18),ma,q[0]*s,q[1],0))};
   const p=lump(.29,.36,.12,.62,.02,2);M(g,p,ma,0,.3,0);[[-.2,.52,-.27,.86,.068],[-.07,.58,-.09,1.0,.074],[.06,.58,.075,.98,.074],[.19,.53,.245,.86,.07]].forEach(a=>cap2(...a));cap2(.2,.16,.46,.46,.082);
   const w=M(g,new T.CylinderGeometry(.225,.25,.5,32,1,true),ma,0,-.13,0);w.scale.z=.5;w.material.side=T.DoubleSide;const r=M(g,tor(.25,.022),ma,0,-.38,0);r.rotation.x=Math.PI/2;r.scale.y=.5;g.children.forEach(o=>{if(o!==w&&o!==r)o.position.z*=.6});return g}
  const weave=(()=>{const t=new T.CanvasTexture(canvas(128,128,x=>{x.fillStyle='#808080';x.fillRect(0,0,128,128);for(let i=0;i<64;i++){x.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.2)';x.fillRect(i*2,0,1,128);x.fillRect(0,i*2,128,1)}}));t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(14,7);return t})();
  /* 반듯하게 갠 실험복: 겹겹이 접힌 천 + 깃 + 앞섶 + 단추 + 주머니 */
  function foldCoat(){const g=G(),m=std('#F6F8FA',{roughness:.93,side:T.DoubleSide,bumpMap:weave,bumpScale:.5,envMapIntensity:.85});
   [[.80,.055,.98,.055],[.785,.05,.965,.145],[.795,.055,.975,.235]].forEach((a,i)=>M(g,lump(a[0],a[1],a[2],.2,.004,i+1),m,i%2?.012:0,a[3],i%2?-.01:0));const Y=.292;
   M(g,box(.022,.012,1.5),std('#D3DAE0',{roughness:.95}),.0,Y,.2);for(let i=0;i<4;i++)M(g,cyl(.036,.036,.022,20),phy('#E9EDF0',{roughness:.3,clearcoat:.6}),-.07,Y+.01,-.12+i*.29);
   [-1,1].forEach(s=>{const h=new T.Shape();h.moveTo(.015*s,-.62);h.lineTo(.2*s,-.02);h.lineTo(.43*s,.2);h.lineTo(.47*s,.05);h.lineTo(.37*s,-.06);h.lineTo(.42*s,-.13);h.closePath();const l=M(g,ext(h,.03,.008),m,0,Y+.004,-.68);l.rotation.z=s*.02});
   const nk=M(g,new T.TorusGeometry(.23,.055,12,30,Math.PI),m,0,Y+.03,-.8);nk.rotation.x=-Math.PI/2;nk.scale.set(1,.45,1);
   const pk=M(g,rbox(.36,.03,.36,.04),m,.42,Y-.012,.3);pk.castShadow=false;M(g,box(.34,.008,.012),std('#C9D1D8'),.42,Y+.022,.17);contact(g,0,.03,2.2,2.6,.65);return g}
  /* 색깔 연필·유리 막대·접시 */
  const pencil=c=>{const g=G(),m=phy(c,{roughness:.4,clearcoat:.4});M(g,cyl(.055,.055,1.5,6),m);M(g,cyl(.055,.012,.17,14),std('#E8C79A'),0,-.835,0);M(g,cyl(.022,.004,.07,10),std(c),0,-.9,0);g.rotation.z=Math.PI/2;return g};
  function dish(k){const g=G();const d=lat([[0,.03],[.78,.03],[.82,.07],[.82,.3]]);M(g,d,glassIn,0,0,0,1);M(g,d,glass,0,0,0,1).renderOrder=6;M(g,d,edge,0,0,0,1).renderOrder=5;const r=M(g,tor(.82,.018),rim,0,.3,0,1);r.rotation.x=Math.PI/2;[[-.22,-.2,0],[.27,-.05,2],[-.05,.3,4]].forEach(p=>{const m=matter(k).g;m.position.set(p[0],.03,p[1]);m.rotation.y=p[2];m.scale.setScalar(.82);g.add(m)});contact(g,0,0,2.1,2.1);return g}
  const at=(o,s,x,y,z)=>{o.scale.setScalar(s);o.position.set(x||0,y||0,z||0);return o};
  const small=(mat,s,x,z)=>{const g=G(),b=bottle(mat);g.add(b.g);contact(g,.05,0,1.7,1.7,.7);return at(g,s,x,0,z)};
  /* 준비물 하나(가로 2.1 안쪽, 바닥 y=0) */
  const ITEM={
   drop6(g){SOL.forEach((s,i)=>g.add(small(mats[i],.36,(i%3-1)*.62+(i<3?.12:-.12),i<3?-.38:.3)))},
   wpaper(g){for(let i=0;i<3;i++){const m=M(g,box(1.9,.015,1.35),paperM(),i*.03,.012+i*.02,0);m.rotation.y=-.12+i*.05}},
   tpaper(g){const t=tex(canvas(512,360,(x,w,h)=>{x.fillStyle='#FFF';x.fillRect(0,0,w,h);x.fillStyle='#1E2733';x.textAlign='center';x.textBaseline='middle';x.font='800 96px '+FF;for(let j=0;j<2;j++)for(let i=0;i<3;i++)x.fillText('가',w*(i+.5)/3,h*(j+.5)/2)}));const o=paperM(),m=M(g,box(1.9,.02,1.35),[o,o,paperM({map:t,emissiveMap:t}),o,o,o],0,.015,0);m.rotation.y=.08},
   watch(g){face(0);const w=watch.clone();w.visible=true;g.add(at(w,.33))},
   gear(g){g.add(at(foldCoat(),.62,-.55,0,0));const e=goggles();g.add(at(e,.5,.5,.16,-.3));e.rotation.x=-.16;[-1,1].forEach((s,i)=>{const h=glove(s);h.rotation.set(-Math.PI/2,0,s*-.08);g.add(at(h,.55,.32+i*.44,.06,.5))})},
   plate(g){g.add(at(plate(6,1,1.5,1.6,.6).g,.225))},
   plate2(g){[-.32,.32].forEach(z=>{const p=plate(6,1,1.5,1.6,.6).g;g.add(at(p,.225,0,0,z))})},
   plateL(g){g.add(at(plate(4,2,1.6,1.55,.64).g,.27,-.05,0,.12));const l=lid();g.add(at(l,.27,.1,.55,-.25));l.rotation.x=.5},
   guide(g){const t=tex(canvas(512,360,(x,w,h)=>{x.fillStyle='#FFF';x.fillRect(0,0,w,h);x.strokeStyle='#6E86A0';x.lineWidth=5;for(let j=0;j<3;j++)for(let i=0;i<6;i++){x.beginPath();x.arc(46+i*84,70+j*108,30,0,7);x.stroke()}x.lineWidth=3;x.strokeRect(6,6,w-12,h-12)}));const o=paperM();M(g,box(1.95,.03,1.38),[o,o,paperM({map:t,emissiveMap:t}),o,o,o],0,.02,0)},
   litB(g,c){for(let i=0;i<6;i++){const m=M(g,box(1.6,.014,.17),litM(c||LIT.b),i*.03-.05,.012+i*.014,(i-2.5)*.17);m.rotation.y=(i-2.5)*.07}},litR(g){ITEM.litB(g,LIT.r)},
   scis(g){const s=scissors();s.open(.16);g.add(at(s.g,.78,-.12,.03,0));s.g.rotation.y=.5},
   tweez(g,n){for(let i=0;i<(n||1);i++){const t=tweezers();t.children[0].rotation.set(0,0,0);t.rotation.set(Math.PI/2,0,-Math.PI/2-.25);g.add(at(t,.68,-.95,.1,.3-(n>1?.25:0)+i*.55))}},tweez2(g){ITEM.tweez(g,2)},
   phen(g){g.add(small(mats[4],.5,0,.1))},hcl(g){g.add(small(mats[4],.5,0,.1))},naoh(g){g.add(small(mats[5],.5,0,.1))},cabdrop(g){g.add(small(tint(PURP,.92),.5,0,.1))},bottle(g){g.add(small(null,.5,0,.1))},
   cab(g){M(g,lat([[0,.02],[.45,.02],[.5,.08],[.95,.55],[1,.6],[.94,.58],[.5,.14],[0,.1]]),phy('#F4F6F7',{roughness:.25,clearcoat:.7,side:T.DoubleSide}));const b=bits(150,.78,.42,3,1);b.position.y=.38;g.add(b);contact(g,0,0,2.2,2.2)},
   beaker2(g){[-.52,.52].forEach((x,i)=>g.add(at(beaker().g,.47,x,0,i?.12:-.12)))},
   kettle(g){g.add(at(kettle(),.68))},sieve(g){g.add(at(sieve(),.74,-.28,.54,.1))},
   shell(g){g.add(dish(0))},clam(g){g.add(dish(1))},white(g){g.add(dish(2))},chick(g){g.add(dish(3))},
   rod(g){const m=M(g,cyl(.05,.05,1.9,18),phy('#D9ECF4',{transparent:true,opacity:.55,roughness:.03,envMapIntensity:1.6}),0,.06,0);m.rotation.z=Math.PI/2;m.rotation.y=.3;contact(g,0,.05,2.1,.5,.5)},
   crayon(g){PAL.forEach((p,i)=>{const h=G();h.add(pencil(p[0]));h.position.set(0,.06,(i-2.5)*.2);h.rotation.y=(i-2.5)*.05;g.add(h)})}};
  const lidE=new T.LineBasicMaterial({color:'#7FA3B8',transparent:true,opacity:.8});
  function lid(){const g=G(),m=phy('#E6F2F8',{transparent:true,opacity:.2,roughness:.04,envMapIntensity:1.5,clearcoat:1,depthWrite:false}),b=box(6.8,.62,3.5);const q=M(g,b,m,0,.31,0,1);q.renderOrder=8;const e=new T.LineSegments(new T.EdgesGeometry(b),lidE);e.position.y=.31;g.add(e);return g}

  /* ───────── 장면. fit = 보는 자리(가운데 x·y·z, 반폭 w, 반높이 h, 내려다보는 각 pit) ───────── */
  const MK={};
  /* 실험 1: 점적병 여섯 개 */
  MK.bot=()=>{const g=G(),L=SOL.map((s,i)=>{const o=bottle(mats[i]);o.liq.castShadow=!s.tr;o.g.position.x=X(i);g.add(o.g);const fo=new T.InstancedMesh(bubG,bubM,NB);fo.renderOrder=4;fo.visible=false;fo.frustumCulled=false;o.g.add(fo);const sh=contact(g,X(i)+.07,-.03,1.7,1.7,.75);tag(g,SN[i],X(i),.98);return{g:o.g,fo,sh,amt:0}});
   const PW=9.3,PT=2.62,PZ=-.72,letC=canvas(2048,576,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#1E2733';x.textAlign='center';x.textBaseline='middle';x.font='800 124px '+FF;for(let i=0;i<6;i++)x.fillText('가',w/2+X(i)*1.02/PW*w,h*(1-.72/PT))});
   const sheet=m=>{const o=new T.Mesh(box(PW,PT,.025),m);o.position.set(0,PT/2,PZ);o.castShadow=true;g.add(o);return o},pm=o=>paperM(Object.assign({emissiveIntensity:.42},o||{}));
   const lt=tex(letC),pap={white:sheet(pm()),text:sheet(six.map(k=>k===4?pm({map:lt,emissiveMap:lt}):pm()))};watch.position.set(0,0,-1.25);g.add(watch);const mx=new T.Matrix4();
   function foam(b,amt){if(Math.abs(b.amt-amt)<.004)return;b.amt=amt;b.fo.visible=amt>.01;if(!b.fo.visible)return;BB.forEach((p,k)=>{const q=cl(amt*1.5-rnd(k,17)*.5),r=(p[3]*q)||1e-5;mx.makeScale(r,r*.9,r);mx.setPosition(p[0],p[1],p[2]);b.fo.setMatrixAt(k,mx)});b.fo.instanceMatrix.needsUpdate=true}
   return{g,items:SOL.map((s,i)=>({x:X(i),y:1.62,z:0,w:1,h:1.95,n:s.n,bx:[1.2,2.9,1.2,1.4]})),
    fit:s=>s.watch?{x:0,y:1.875,z:0,w:4.62,h:2.42,pit:.17,m:.7}:{x:0,y:1.375,z:0,w:4.62,h:1.92,pit:.17,m:.7},
    pose(s,p){const go=s.fx;['white','text'].forEach(k=>{pap[k].visible=s.paper===k;pap[k].position.y=PT/2+(go&&s.paper===k?(1-ease(p*1.25))*3.6:0)});
     L.forEach((b,i)=>{let am=0,rz=0,y=0,rx=0;if(go==='sk'){const q=cl(p*1.12-i*.02),env=Math.sin(Math.min(1,q)*Math.PI);rz=Math.sin(q*Math.PI*14)*.2*env;y=.35*env;rx=Math.sin(q*Math.PI*11)*.06*env;am=cl(q*1.6-.25)}
      else if(s.foam===1)am=1;else if(s.foam>=2)am=SOL[i].foam?1:go==='w5'?1-cl(p*2.1-.12-i*.03):0;if(s.tilt===i)rz=.25;
      b.g.rotation.set(rx,0,rz);b.g.position.y=y;b.sh.material.opacity=.75-y*.9;foam(b,am)});
     watch.visible=!!s.watch;if(s.watch)face(go==='w5'?Math.min(5,Math.floor(p*5.6)):5)}}};
  /* 실험 2·3·5: 홈 여섯 개 */
  MK.pl1=()=>{const g=G(),P=plate(6,1,1.5,1.6,.6),L=P.L;g.add(P.g);const tg=six.map(i=>tag(g,SN[i],L[i].x,1.42,1.36,-.95)),pour=pourer(g),tw=tweezers();g.add(tw);
   const lo=box(.2,.012,.62),hi=box(.2,.012,.95),st=['b','r'].map((c,j)=>L.map(w=>{const o=G(),m=litM(LIT[c]);M(o,lo,m,0,.375,.17);const h=M(o,hi,litM(LIT[c]),0,.617,-.55);h.rotation.x=.52;o.position.set(w.x+(j?.19:-.19),0,w.z);g.add(o);return{o,m,c0:LIT[c]}}));
   /* 자르기: 종이 위에 긴 시험지 두 장 */
   const ct=G();g.add(ct);M(ct,box(4.9,.02,1.5),paperM(),0,.012,-2.05);const half=[];[LIT.b,LIT.r].forEach((c,j)=>[-1,1].forEach(s=>half.push([M(ct,box(2,.016,.24),litM(c),0,.035,-2.35+j*.55),s])));const sc1=scissors();ct.add(sc1.g);
   return{g,L,items:L.map((w,i)=>({x:w.x,y:.45,z:.15,w:.95,h:1.05,pit:.85,i,bx:[1.4,1,2.8,.5],bz:.5})),name:(s,i)=>s.lab?s.lab[i]+' 넣은 홈':SOL[i].n,
    fit:s=>s.cut?{x:0,y:.3,z:-.45,w:5.05,h:2.5,pit:.82}:{x:0,y:.55,z:.3,w:5.05,h:2.05,pit:.78},
    pose(s,p){const a=s.a||s.b,q=s.fx||s.pp?p:1,v=pour(s.pour,q,L);L.forEach((w,i)=>{fillW(w,a[i],s.b[i],v[i]==null?(s.a?0:1):v[i]);if(!s.pour)fillW(w,s.b[i],s.b[i],1)});
     tg.forEach((t,i)=>setTag(t,s.lab?s.lab[i]:SN[i]));const lit=s.lit||{};tw.visible=false;
     st.forEach((S,j)=>{const m=j?lit.r:lit.b;S.forEach((e,i)=>{e.o.visible=!!m;if(!m)return;const to=j?(SOL[i].acid?LIT.r:LIT.b):(SOL[i].acid?LIT.r:LIT.b);if(m!=='go'){e.o.position.y=0;e.m.color.set(m==='dry'?e.c0:to);return}
       const t=q-.02-i*.125,d=sm(t,0,.13);e.o.visible=t>0;e.o.position.y=(1-d)*2.1;e.m.color.set(mixc(e.c0,to,sm(t,.13,.33)));if(t>0&&t<.18){tw.visible=true;tw.position.set(e.o.position.x,(1-d)*2.1+.8+sm(t,.14,.18)*1,-.95)}})});
     ct.visible=!!s.cut;if(s.cut){const on=s.cut===1,c=on?q:0,d=on?sm(c,.6,1)*.16:0;half.forEach(([m,k])=>{m.position.x=k*(1+d)});const go=on&&q<1;sc1.g.position.set(go?0:3.5,go?.12:.03,go?-.35-sm(c,.05,.65)*2:-1.7);sc1.g.rotation.y=go?Math.PI/2:.5;sc1.open(go?.1+.22*Math.abs(Math.cos(c*9)):.12)}
     if(s.tw!=null){tw.visible=true;tw.position.set(L[s.tw].x-.19,1.25,-.5)}}}};
  /* 실험 4: 두 줄 네 홈 (n=2이면 더 알아보기) */
  function two(n){const g=G(),P=plate(4,2,1.6,1.55,.64),L=P.L;g.add(P.g);const ks=n===2?[4,5]:[0,1,2,3],nm=n===2?['대리암 조각','두부']:MATS;
   ks.forEach((k,c)=>tag(g,nm[c],L[c].x,2.18,1.5,-.95));['묽은 염산','수산화 나트륨'].forEach((t,r)=>tag(g,t,-4.35,L[r*4].z+.2,1.75,-.95));
   const PC2=[0,1].map(r=>ks.map((k,c)=>{const m=matter(k),h=G();h.add(m.g);g.add(h);return{h,m,k,c,w:L[r*4+c]}}));
   const NB2=16,bb=ks.map((k,c)=>{if(k!==0&&k!==1&&k!==4)return null;const m=new T.InstancedMesh(sph(1,10),bubM,NB2);m.frustumCulled=false;m.renderOrder=4;g.add(m);return m}),mx=new T.Matrix4();
   const tw=tweezers();g.add(tw);const tt=['핀셋 ①','핀셋 ②'].map(t=>tag(g,t,4.2,1.5,1.2,-.95)),ld=lid();g.add(ld);const pour=pourer(g);
   return{g,L,items:L.filter((w,i)=>i%4<n).map((w,i)=>({x:w.x,y:.45,z:w.z+.05,w:.95,h:.95,pit:.95,bx:[1.5,1,1.5,.4]})),name:(s,i)=>['묽은 염산','묽은 수산화 나트륨 용액'][i<n?0:1]+' · '+nm[i%n],
    fit:()=>({x:-.12,y:.45,z:.35,w:4.95,h:2.2,pit:.9}),live:s=>s.A&&!s.lid&&!s.still,
    pose(s,p,t){const go=s.fx,q=go?p:1;const pr=pour(go==='fill'?{ix:[0,1,2,3,4,5,6,7],n:2,c:()=>CLR}:null,q,L),day=s.day0==null?s.day||0:s.day0+((s.day||0)-s.day0)*q;
     const pk=go==='pA'?0:go==='pB'?1:go==='mm'?2:-1;tw.visible=false;tt.forEach((x,i)=>x.visible=s.tw===i+1);
     if(s.tw&&pk<0){tw.visible=true;tw.position.set(3.95,.15+(go?(1-ease(q))*2.5:0),.75)}
     PC2.forEach((row,r)=>row.forEach(e=>{const on=r?s.B:s.A,w=e.w;e.h.visible=!!on;let y=.13,late=1;
       if(pk===r||pk===2){const N=pk===2?n*2:n,j=pk===2?r*n+e.c:e.c,u=q*N*1.04-j;late=cl(u-.8);const d=sm(u,.12,.75);e.h.visible=u>0;y=.13+(1-d)*2.2;if(u>0&&u<=1){tw.visible=true;tw.position.set(w.x,y+.3+sm(u,.8,1)*.9,w.z-.05)}}
       const melt=n===2?(on&&r===0&&e.k===4?.45*late:0):r===0&&e.k<2?meltOf(day):0,soft=n===2?(on&&r===1&&e.k===5?.8*late:0):r===1&&e.k>1?softOf(day):0;
       e.m.set(melt,soft);e.h.position.set(w.x,y,w.z);const c=mixc(CLR,'#D8D6C4',soft),a=go==='fill'?(pr[r*4+e.c]||0):s.fill;fillW(w,cell(c,.5+.05*soft,a),cell(c,.5+.05*soft,a),1);
       if(r===0&&bb[e.c]){const b=bb[e.c],nb=on&&(day<7)?Math.round(NB2*(1-.45*melt))*(late>=1?1:0):0;b.visible=nb>0;for(let i=0;i<NB2;i++){const ph=(rnd(i,e.k+21)+(t||0)*.00042*(1+rnd(i,4)))%1,a2=rnd(i,e.k+3)*6.28,rr=.1+rnd(i,e.k+8)*.42,sz=i<nb?(.022+rnd(i,6)*.035)*Math.min(1,ph*2.5)*(ph>.94?.3:1):1e-5;mx.makeScale(sz,sz,sz);mx.setPosition(w.x+Math.cos(a2)*rr,.36+ph*.1,w.z+Math.sin(a2)*rr);b.setMatrixAt(i,mx)}b.instanceMatrix.needsUpdate=true}}));
     if(n===2)for(const i of [2,3,6,7])L[i].q.visible=false;else if(go==='fill')L.forEach((w,i)=>fillW(w,cell(CLR,.5,pr[i]||0),cell(CLR,.5,pr[i]||0),1));
     ld.visible=!!s.lid;ld.position.y=.1+(go==='d1'?(1-ease(q*3))*3:0)}}}
  MK.pl2=()=>two(4);MK.pl3=()=>two(2);
  /* 실험 3: 뜨거운 물 붓기 · 거르기 */
  const wB=()=>tint(WC,.4);
  MK.hot=()=>{const g=G(),m=wB(),b=beaker(m),bt=bits(110,.72,.62,4),kt=kettle(),wm=tint('#CFE8F4',.6);b.g.position.x=-1.1;bt.position.y=.2;b.g.add(bt);g.add(b.g,kt);const s1=M(g,cyl(.07,.05,1,14),wm),st=steam(g,-1.1,1.9),tip=new T.Vector3(-1.62,1.62,0),ax=new T.Vector3(0,0,1);
   return{g,items:[{x:-1.1,y:1.2,z:0,w:1.4,h:1.6,n:'붉은 양배추와 뜨거운 물',bx:[2.1,2.4,2.1,1.2]},{x:2.3,y:1,z:0,w:1.9,h:1.4,n:'뜨거운 물이 든 주전자',bx:[2.8,1.9,2,1]}],
    fit:()=>({x:.7,y:2.2,z:0,w:3.85,h:2.75,pit:.24}),live:s=>s.on,
    pose(s,p,t){const go=!!s.fx,q=s.on?(go?p:1):0,lv=go?sm(q,.2,.62):q,mv=go?sm(q,0,.18)*(1-sm(q,.66,.86)):s.kt||0,cc=go?sm(q,.42,.98):q;b.liq.visible=lv>.01;b.liq.scale.y=Math.max(.01,lv*1.35);m.color.set(mixc(WC,PURP,cc));m.opacity=.35+.5*cc;bt.scale.y=1+.55*lv;
     const a=mv*.62,v=tip.clone().applyAxisAngle(ax,a);kt.rotation.z=a;kt.position.set(2.4+(-1-v.x-2.4)*mv,(3.05-v.y)*mv,0);const f=go&&q>.18&&q<.66;s1.visible=f;if(f){const y1=3,y0=.1+lv*1.35;s1.scale.y=y1-y0;s1.position.set(-1,(y1+y0)/2,0)}
     st(s.on?sm(q,.3,.8):0,t||900)}}};
  MK.strain=()=>{const g=G(),ma=tint(PURP,.86),mb=tint(PURP,.86),A=beaker(ma),Bk=beaker(mb),ba=bits(110,.72,.62,4),sv=sieve(),bs=bits(110,.66,.4,8,1),bm=tint(PURP,.92),bo=bottle(bm);ba.position.y=.2;ba.scale.y=1.55;A.g.add(ba);g.add(A.g,Bk.g,sv,bs,bo.g);sv.position.y=2.42;bs.position.y=1.9;bo.g.position.x=3;contact(g,3.07,0,1.7,1.7,.7);
   const wm=tint(PURP,.8),s1=M(g,cyl(.08,.06,1,14),wm),s2=M(g,cyl(.05,.035,1,14),wm),rimP=new T.Vector3(1.04,2.34,0),ax=new T.Vector3(0,0,1);
   return{g,items:[{x:-3,y:1.2,z:0,w:1.4,h:1.6,n:'우려낸 비커',bx:[2.1,2.4,2.1,1.2]},{x:0,y:1.6,z:0,w:1.6,h:1.8,n:'체와 비커',bx:[2.2,3,2.1,1.5]},{x:3,y:1.5,z:0,w:1,h:1.8,n:'점적병',bx:[1.1,2.9,1.1,1.4]}],
    fit:()=>({x:0,y:2.35,z:0,w:4.45,h:2.8,pit:.26}),
    pose(s,p){const go=!!s.fx,q=s.on?(go?p:1):0,mv=go?sm(q,.02,.2)*(1-sm(q,.62,.8)):0,k=go?sm(q,.24,.6):q,f=go?sm(q,.76,.99):q;
     const a=-1.35*mv,v=rimP.clone().applyAxisAngle(ax,a);A.g.rotation.z=a;A.g.position.set(-3+(-.15-v.x+3)*mv,(3.05-v.y)*mv,0);A.liq.visible=k<.98;A.liq.scale.y=Math.max(.01,1.35*(1-k));ba.visible=k<.9;ba.scale.set(1,1.55*(1-.7*k),1);
     Bk.liq.visible=k>.02;Bk.liq.scale.y=Math.max(.01,1.2*k);bs.visible=k>.05;bs.scale.setScalar(.35+.65*k);s1.visible=s2.visible=go&&q>.22&&q<.62;if(s1.visible){s1.scale.y=.75;s1.position.set(-.1,2.62,0);const y0=.1+1.2*k;s2.scale.y=1.7-y0;s2.position.set(0,(1.7+y0)/2,0)}
     bo.liq.visible=bo.sf.visible=f>.02;bo.liq.scale.y=Math.max(.02,f);bo.sf.position.y=(LV+.03)*f}}};
  function carton(g,label){
   const cart=std('#C99A62',{roughness:.9,side:T.DoubleSide}),bx=G();g.add(bx);[[0,1.2,1.1,3.6,2.4,.06],[0,1.2,-1.1,3.6,2.4,.06],[1.8,1.2,0,.06,2.4,2.2],[-1.8,1.2,0,.06,2.4,2.2]].forEach(a=>M(bx,box(a[3],a[4],a[5]),cart,a[0],a[1],a[2]));[[1,1],[1,-1]].forEach(([_,s])=>{const f=M(bx,box(3.6,.05,1.1),cart,0,2.42,s*.56);f.rotation.x=s*.04});M(bx,box(.5,.02,2.26),std('#E3C79A',{roughness:.5}),0,2.47,0,1);const l=tag(bx,label,0,1.17,1.7,0);tags[tags.length-1].z=1.17;contact(bx,0,.1,5.2,3.6,.7);return bx}
  /* 준비물: 상자 → 꺼내어 늘어놓기 */
  function toolsOf(no){const v=EXPS['e'+no],g=G(),n=v.tools.length,cols=n<=6?3:Math.ceil(n/2),rows=Math.ceil(n/cols),cw=2.55,cd=3.25;
   const bx=carton(g,'준비물');
   const O=v.tools.map((t,i)=>{const r=Math.floor(i/cols),inR=r===rows-1?n-r*cols:cols,x=(i%cols-(inR-1)/2)*cw,z=(r-(rows-1)/2)*cd-.2,h=G(),o=G();ITEM[t[0]](o);h.add(o);h.position.set(x,0,z);g.add(h);const tg=tag(g,t[1],x,z+1.2,1.95,-.85);return{h,tg,x,z}});
   return{g,items:O.map((o,i)=>({x:o.x,y:.5,z:o.z+.1,w:1.3,h:1.35,pit:.55,n:v.tools[i][1],bx:[2.3,1.4,2.3,.6]})),noItems:s=>!s.on,
    fit:s=>s.on?{x:0,y:.15,z:.45,w:cols*cw/2+(n%cols?-.3:.15),h:rows*cd*.31+.35,pit:.86}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.fx?p:1;bx.visible=!s.on;O.forEach((o,i)=>{const u=s.on?cl(q*1.5-i/n*.5):0;o.h.visible=o.tg.visible=u>.01;o.h.position.y=(1-ease(u))*2.4;o.h.scale.setScalar(.6+.4*ease(u))})}}}
  [1,2,3,4,5].forEach(n=>{MK['tools'+n]=()=>toolsOf(n)});
  /* 실험복·보안경·장갑: 상자 → 하나씩 꺼내 가지런히(사람·옷걸이는 그리지 않음) */
  MK.gear=()=>{const g=G(),c=foldCoat(),gg=goggles(),gs=[glove(1),glove(-1)];g.add(c,gg,...gs);const tg=['실험복','보안경','실험용 장갑'].map((t,i)=>tag(g,t,[-2.55,.1,2.75][i],1.72,1.5,-.8)),sg=contact(g,.1,.1,2.4,1,.5),bx=carton(g,'실험 안전 용품');
   return{g,items:[{x:-2.55,y:.2,z:0,w:1.35,h:1.45,pit:.85,n:'실험복',bx:[2.1,.6,2.4,.3]},{x:.1,y:.35,z:.1,w:1.2,h:1,pit:.5,n:'보안경',bx:[2,1,1.4,.4]},{x:2.75,y:.15,z:.1,w:1.4,h:1.25,pit:.85,n:'실험용 장갑',bx:[2.1,.5,1.9,.25]}],
    noItems:s=>!s.on,fit:s=>s.on?{x:.1,y:.1,z:.3,w:4.05,h:2.05,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0,U=[sm(q,0,.4),sm(q,.28,.68),sm(q,.56,.98)];bx.visible=!s.on;tg.forEach((t,i)=>t.visible=U[i]>.05);sg.visible=U[1]>.9;
     const put=(o,u,x,y,z,k)=>{o.visible=u>.02;o.position.set(x,y+(1-ease(u))*2.2,z);o.scale.setScalar(k*(.6+.4*ease(u)))};put(c,U[0],-2.55,0,0,1.12);put(gg,U[1],.1,.3,.35,1.02);gg.rotation.x=-.16;
     gs.forEach((o,i)=>{const e=i?1:-1;put(o,U[2],2.75+e*.52,.12,.35,1.12);o.rotation.set(-Math.PI/2,0,-e*.08)})}}};
  /* 실험 3 첫 화면 그림 */
  MK.cabs=()=>{const g=G(),b=beaker(tint(PURP,.86)),o=small(tint(PURP,.92),.85,2.4,.4);b.liq.scale.y=1.2;b.g.position.x=.5;const c=cabbage();at(c,1.15,-2,0,0);g.add(b.g,o,c);return{g,items:[],fit:()=>({x:0,y:1.25,z:0,w:3.3,h:1.6,pit:.24}),pose(){}}};

  const S={};let now=null;
  function show(k){if(!S[k]){S[k]=MK[k]();sc.add(S[k].g);S[k].items.forEach((it,i)=>{const b=it.bx,h=new T.Mesh(box(b[0],b[1],b[2]),new T.MeshBasicMaterial());h.position.set(it.x,b[3],it.z);h.visible=false;h.userData.i=i;S[k].g.add(h);it.hit=h})}
   for(const q in S)S[q].g.visible=q===k;now=S[k];return now}
  /* 위에서 내려다보는 장면은 상판이 화면을 꽉 채우게(벽 띠가 얇게 남지 않게) */
  const deskZ=()=>{const up=(ST.f||now.fit(ST)).pit>.5;desk.position.z=up?-7:17.9;wall.visible=!up};
  let ST={k:'bot',paper:'',foam:0,fx:'',t0:0,dur:1,n:-1};
  const items=()=>now.noItems&&now.noItems(ST)?[]:now.items;

  /* ── 카메라: 끌어서 둘러보기 · 물체를 누르면 가까이 ── */
  const C={yaw:0,pit:.17,x:0,y:1.12,z:0,d:14,yaw1:0,pit1:.17,foc:-1,p0:.17};
  function want(){const a=cam.aspect,t=Math.tan(cam.fov*Math.PI/360),f=C.foc>=0?now.items[C.foc]:ST.f||now.fit(ST);return{x:f.x,y:f.y,z:f.z,d:Math.max(f.h/t,f.w/(t*a))+(f.m||0)+(f.pit>.4&&C.foc<0?f.h*.35:0)}}
  const base=()=>{const f=C.foc>=0?now.items[C.foc]:ST.f||now.fit(ST);return f.pit==null?.17:f.pit};
  function place(k){const w=want();for(const q of ['x','y','z','d'])C[q]+=(w[q]-C[q])*k;C.yaw+=(C.yaw1-C.yaw)*k;C.pit+=(C.pit1-C.pit)*k;
   cam.position.set(C.x+Math.sin(C.yaw)*Math.cos(C.pit)*C.d,C.y+Math.sin(C.pit)*C.d,C.z+Math.cos(C.yaw)*Math.cos(C.pit)*C.d);cam.lookAt(C.x,C.y,C.z);
   return Math.abs(w.x-C.x)+Math.abs(w.y-C.y)+Math.abs(w.z-C.z)+Math.abs(w.d-C.d)+Math.abs(C.yaw1-C.yaw)*4+Math.abs(C.pit1-C.pit)*4>.004}
  function say(){const i=C.foc,n=i<0?'':now.name?now.name(ST,i):now.items[i].n,t=[ST.head,n].filter(Boolean).join(' · ');if(cap.textContent!==t)cap.textContent=t;cap.hidden=!t;wrap.querySelector('.lb-v3all').hidden=i<0&&Math.abs(C.yaw1)<.02&&Math.abs(C.pit1-base())<.02;wrap.querySelector('.lb-v3near').hidden=!items().length}
  function focus(i){C.foc=i;C.yaw1=0;C.pit1=base();say();kick()}
  let dn=null;
  cv.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,y:e.clientY,yw:C.yaw1,p:C.pit1,mv:0,id:e.pointerId};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.mv=Math.max(dn.mv,Math.hypot(dx,dy));if(dn.mv<6)return;const L=C.foc>=0?1.0:.55;
   C.yaw1=Math.max(-L,Math.min(L,dn.yw-dx*.006));C.pit1=Math.max(.04,Math.min(base()+.55,dn.p+dy*.005));say();kick()});
  const up=e=>{if(!dn||e.pointerId!==dn.id)return;const d=dn;dn=null;if(e.type!=='pointerup'||d.mv>=6)return;
   const b=cv.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
   const h=items().map(o=>ray.intersectObject(o.hit)[0]).filter(Boolean).sort((p,q)=>p.distance-q.distance)[0];const i=h?h.object.userData.i:-1;focus(i===C.foc?-1:i)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

  /* ── 그리기: 바뀔 때만(기포·김은 8초쯤 움직이다 멈춤). 느린 기기면 스스로 가볍게 ── */
  function pose(t){deskZ();const p=ST.fx?cl((t-ST.t0)/ST.dur):1;now.pose(ST,p,t);return(ST.fx&&p<1)||(!RM&&!!now.live&&now.live(ST)&&t-ST.t1<8000)}
  let raf=0,last=0,slow=0,lvl=0,vis=true,busy=false;
  function lighten(){lvl++;if(lvl===1){PR=Math.min(PR,1);size(1)}else if(lvl===2){SOL.forEach((s,i)=>{if(s.tr){const m=mats[i];m.transmission=0;m.transparent=true;m.opacity=s.color?.6:.28;m.color.set(s.c);m.needsUpdate=true}});R.shadowMap.type=T.PCFShadowMap;sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}slow=0}
  function frame(t){raf=0;if(!wrap.isConnected||flat()||!vis||busy)return;const dt=t-last;last=t;
   if(dt>70&&dt<900){if(++slow>=9&&lvl<2)lighten()}else if(dt<40)slow=Math.max(0,slow-1);
   const a=pose(t),b=place(RM?1:Math.min(1,.16*Math.max(1,Math.min(4,dt/16.7))));R.render(sc,cam);labels();if(a||b)raf=requestAnimationFrame(frame)}
  function kick(){if(!raf&&wrap.isConnected&&!flat()){last=performance.now();raf=requestAnimationFrame(frame)}}
  let cw=0,ch=0;
  /* 제목·받침을 뺀 남은 자리: 장면을 여기에 꽉 맞춤(넓은 화면만) */
  function free(w,h){const st=wrap.closest('.lb-stage'),hd=st&&st.querySelector('.lb-head'),cd=st&&st.querySelector('.lb-card');if(!cd||!matchMedia('(min-width:821px)').matches)return[0,0,w,h];
    const t=wrap.getBoundingClientRect(),nt=st.querySelector('.lb-notes'),b=wrap.querySelector('.lb-v3bar'),z=t.height/h||1,y0=Math.max(hd.getBoundingClientRect().bottom,nt?nt.getBoundingClientRect().bottom:0),y1=cd.getBoundingClientRect().top;
    const a=(y0-t.top)/z+8,e=(y1-t.top)/z-20;wrap.style.setProperty('--ct',a+'px');return[0,a,w,Math.max(120,e-a)]}
  /* 받침 높이가 나중에 바뀌어도(글이 늘거나 창이 열릴 때) 남은 자리를 다시 잼 */
  let fk='',co=null,cel=null;const watchCard=()=>{const c=document.getElementById('lbCard');if(!window.ResizeObserver||c===cel)return;if(!co)co=new ResizeObserver(()=>{if(wrap.isConnected&&!busy)size()});if(cel)co.unobserve(cel);cel=c;if(c)co.observe(c)};
  function size(f){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;const F=free(w,h),k=[w,h].concat(F.map(Math.round)).join();if(!f&&k===fk&&cw)return;fk=k;const first=!cw;cw=w;ch=h;R.setPixelRatio(PR);R.setSize(w,h,false);cam.aspect=F[2]/F[3];cam.setViewOffset(F[2],F[3],-F[0],-F[1],w,h);if((w<520)!==tall){tall=w<520;drawTags()}cam.updateProjectionMatrix();if(first||C.foc<0)place(1);kick()}
  if(window.ResizeObserver)new ResizeObserver(()=>size()).observe(wrap);else addEventListener('resize',()=>size());
  document.addEventListener('visibilitychange',()=>{vis=!document.hidden;if(vis)kick()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='no';const el=$('#lbScene');if(el)el.classList.remove('lb-3on');wrap.remove()});
  const fr=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(q=>setTimeout(q,2500))]):Promise.resolve();fr.then(()=>{drawTags();kick()});
  let step='';show('bot');
  return{ready:fr,tone:l=>tone(l?'lit':'dim'),update(){const o=live(),key=DB.cur+curStep().id,n=UI.fx?UI.fx.n:-1,k0=ST.k;show(o.k);busy=false;
    if(key!==step||o.k!==k0){step=key;C.foc=-1;C.yaw1=0;o.new=1}
    const tn=performance.now();o.t1=tn;if(o.fx&&n!==ST.n){o.t0=tn;o.dur=RM?1:(UI.fx.ms||1500)*.94;if(C.foc>=0&&o.fx!=='w5'&&o.k!=='pl1')C.foc=-1;if(C.foc>=0&&o.pour&&o.pour.ix.indexOf(C.foc)<0)C.foc=-1}else{o.t0=ST.t0;o.dur=ST.dur}
    const b0=o.new?null:C.pit1-base();o.n=n;ST=o;if(C.foc>=items().length)C.foc=-1;C.pit1=base()+(b0||0);if(C.foc<0&&!C.yaw1&&b0==null)C.pit1=base();pose(tn);say();size();watchCard();requestAnimationFrame(()=>{if(wrap.isConnected&&!busy)size()});if(o.new){C.yaw=0;C.pit=C.pit1;place(1)}kick()},
   /* 작은 그림 한 장 찍기 */
   shot(spec,ar){busy=true;const keep=[ST,Object.assign({},C),cam.aspect],h=400,w=Math.round(h*ar);show(spec.k);ST=Object.assign({fx:'',t0:0,t1:0,dur:1,n:-1,still:1},spec);C.foc=-1;C.yaw=C.yaw1=spec.yaw||0;C.pit=C.pit1=base();const t0=tn0;tone('lit');cam.clearViewOffset();deskZ();now.pose(ST,spec.p==null?1:spec.p,900);
    R.setPixelRatio(1);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();place(1);cam.layers.enable(1);tags.forEach(e=>e.o.visible=e.o.visible&&!spec.nt);R.render(sc,cam);tags.forEach(e=>e.o.visible=true);cam.layers.disable(1);const u=cv.toDataURL('image/jpeg',.88);if(t0)tone(t0);ST=keep[0];Object.assign(C,keep[1]);cam.aspect=keep[2];cw=0;show(ST.k);step='';return u},
   free(){busy=false;if(wrap.isConnected)size(1)},
   stop(){if(raf)cancelAnimationFrame(raf);raf=0},
   near(){focus(C.foc>=items().length-1?-1:C.foc+1)},home(){focus(-1)},
   test:{C,S,cam,R,lighten,lvl:()=>lvl,get ST(){return ST},sc}}
 }

 /* ── 작은 그림 목록 ── */
 const W6=solW(1),z1={x:-3,y:.75,z:0,w:1.9,h:1.35,pit:.68},one=(i,n,c,b)=>({k:'pl1',a:b||W6,b:b||W6,pour:{ix:[i],n,c:()=>c},pp:1,p:.36,f:z1});
 const b2={x:-1.5,y:1.45,z:0,w:2.7,h:1.75,pit:.15},f4=(r,k)=>({x:-.8+k*1.6-.8,y:.9,z:r?.4:-.4,w:2.6,h:1.75,pit:.7}),clr6=()=>DROPS.map(()=>cell(CLR,.6)),emp=()=>solW(0);
 const INTRO={
  '1white':()=>({k:'bot',paper:'white',f:b2}),'1text':()=>({k:'bot',paper:'text',f:{x:0,y:1.45,z:0,w:2.7,h:1.75,pit:.15}}),'1shake':()=>({k:'bot',foam:0,watch:1,tilt:3,f:{x:.4,y:2,z:0,w:2.7,h:2.2,pit:.15}}),
  '2fill':()=>one(0,3,solc(SOL[0]),emp()),'2cut':()=>({k:'pl1',b:emp(),cut:1,fx:'x',p:.3,f:{x:0,y:.2,z:-1.9,w:2.7,h:1.7,pit:.8}}),'2lit':()=>({k:'pl1',b:W6,lit:{b:'go',r:0},fx:'x',p:.1,f:z1}),'2phen':()=>one(1,1,CLR),
  '3hot':()=>({k:'hot',on:0,kt:1,f:{x:.1,y:2.1,z:0,w:3,h:2.5,pit:.2}}),'3strain':()=>({k:'strain',on:0,f:{x:1.3,y:1.6,z:0,w:2.8,h:2,pit:.24}}),'3fill':()=>one(0,3,solc(SOL[0]),emp()),'3drop':()=>one(1,3,PURP),
  '4fill':()=>({k:'pl2',fill:1}),'4putA':()=>({k:'pl2',fill:1,A:1,fx:'pA',day:0,p:.14,f:f4(0,0)}),'4putB':()=>({k:'pl2',fill:1,A:0,B:1,fx:'pB',day:0,p:.14,f:f4(1,0)}),'4wait':()=>({k:'pl2',fill:1,lid:1}),
  '5base':()=>one(0,3,CLR,emp()),'5cab':()=>one(1,3,PURP,clr6()),'5add':()=>one(2,1,CLR,clr6()),'5swap':()=>({k:'pl1',b:clr6(),lab:DL})};
 const HOME={1:()=>({k:'bot',yaw:-.2,f:{x:0,y:1.4,z:0,w:4.6,h:1.75,pit:.2}}),2:()=>Object.assign(sLit('dry',0),{b:W6,yaw:-.25,f:{x:0,y:.5,z:0,w:4.4,h:1.9,pit:.62}}),3:()=>({k:'cabs'}),4:()=>({k:'pl2',fill:1,yaw:.2,f:{x:0,y:.4,z:.1,w:3.9,h:2.1,pit:.72}}),5:()=>Object.assign(one(2,1,CLR,clr6()),{lab:DL,yaw:-.2,f:{x:-.3,y:1,z:0,w:3.6,h:2,pit:.55}})};
 const wide=k=>k==='bot'?{x:0,y:1.3,z:0,w:4.55,h:1.6,pit:.17}:{x:0,y:.3,z:.2,w:4.95,h:1.4,pit:.95};
 const SHEET={'1a':()=>({k:'bot',paper:'white',f:wide('bot')}),'1b':()=>({k:'bot',paper:'text',f:wide('bot')}),'1c':()=>({k:'bot',foam:2,watch:1}),
  '2a':()=>Object.assign(sLit(1,1),{f:wide()}),'2b':()=>Object.assign(sPhen(0),{f:wide()}),'3ab':()=>Object.assign(sCab(1,1),{f:wide()}),'3a':()=>Object.assign(sCab(1,0),{f:wide()}),'3b':()=>Object.assign(sCab(0,1),{f:wide()}),
  '4a':()=>({k:'pl2',fill:1,A:1,B:1,day:0,day0:0}),'4b':()=>({k:'pl2',fill:1,A:1,B:1,day:7,day0:7}),'5a':()=>({k:'pl1',b:colW(MIX.A),lab:DL,f:wide()}),'5b':()=>({k:'pl1',b:colW(MIX.B),lab:DL,f:wide()})};
 return{sync,home:(no,l)=>pic('h'+no,Object.assign({nt:1},HOME[no]()),no<3?2.9:2.3,l),intro:(no,k)=>INTRO[no+k]?pic('i'+no+k,Object.assign({nt:k!=='swap'},INTRO[no+k]()),1.55,'',1):'',sheet:(k,l)=>pic('s'+k,SHEET[k](),/^[14]|c$/.test(k)?2.4:3,l,0,1),get w(){return W}}})();
