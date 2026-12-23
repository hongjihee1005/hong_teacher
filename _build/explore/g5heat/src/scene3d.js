/* ───────── 입체 실험대: 열과 우리 생활 ─────────
   값·차례는 data.js·app_body.js 그대로, 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   손으로 하는 일은 화살표와 물체의 움직임으로 나타냄 */
const LAB3=(function(){
 const fxi=()=>UI.fx?UI.fx.id:'';
 const H=MODEL.hot,C=MODEL.cold,f1=x=>x.toFixed(1);
 /* 차례대로 하는 단계: n = 지금까지 한 행동 수(하는 중인 것까지), i = 지금 하는 행동 번호(없으면 -1) */
 const seq=(key,ids)=>{const i=ids.indexOf(fxi()),c=R().st[key]||0;return{i,n:Math.max(c,i+1),fx:i>=0?ids[i]:''}};
 function live(){const v=V(),r=R(),s=curStep(),id=s.id,no=v.no,f=fxi(),nr=narrow()?1:0,st=r.st||{};
  if(s.k==='concl')return conclS(no,nr);
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:no===2?'gear2':no===6?'gears':'gear',on:r.done.gear||f==='gear'?1:0,fx:f};
  const on=r.done[id]||f===id?1:0,hl=UI.mq.hl?1:0;
  if(no===1){
   if(id==='touch'){const a=r.seen.tw||f==='tw'?1:0,b=r.seen.tj||f==='tj'?1:0;return{k:'cups',feel:[a,b],pt:f==='tw'?0:f==='tj'?1:st.tl!=null?st.tl:-1,go:f==='tw'?0:f==='tj'?1:-1,fx:f}}
   if(id==='pon')return{k:'cups',pr:'up',pow:on,mv:f?'cap':'',nl:1,fx:f};
   if(id==='place')return{k:'cups',pr:on?'in':'over',at:0,val:'--.-',mv:f?'dip':'',fx:f};
   if(id==='probe'){const q=seq('pb',['pw1','pj1']);return{k:'cups',pr:'in',at:q.n>=2?1:0,val:q.i>=0||!q.n?'--.-':q.n>=2?MODEL.t1.juice:MODEL.t1.water,hot:hl&&q.i<0?1:0,mv:q.i===1?'move':q.i===0?'wait':'',fx:q.fx,keep:1}}
   if(id==='alc'){const q=seq('al',['aw']),e=q.n&&q.i<0?st.eye:null;return{k:'alc',a:q.i===0||!q.n?ALC0:21.5,b:q.n?21.5:ALC0,fx:q.fx,head:e==null?(q.n?'과학실 벽':'과학실 벽에 방금 건 온도계'):['눈 위에서 본 눈금','눈높이에서 본 눈금','눈 아래에서 본 눈금'][e],
     f:e==null?null:{x:.02,y:AY(21.5)+[.02,0,0][e],z:0,w:nr?.62:1.25,h:e===1?.5:.56,pit:[.5,.001,-.5][e]}}}
   if(id==='ir'){const q=seq('ir',['i1','i2']);return{k:'stairs',pow:q.n?1:0,aim:q.n>=2?1:0,val:q.i===1||q.n<2?'--.-':MODEL.t1.stair,hot:hl&&q.n>=2?1:0,fx:q.fx}}
   if(id==='soil'){const d=r.seen.k0||f==='k0';return{k:'soil',on:d?1:0,val:f==='k0'?'--.-':MODEL.t1.soil,hot:hl&&!f?1:0,fx:f}}
   return{k:'cups',fx:''}}
  if(no===2){
   if(id==='fill')return{k:'tube',ph:on?1:0,mv:f?'fill':'',m:0,fx:f};
   if(id==='t0'){const q=seq('tz',['t0a']);return{k:'tube',ph:1,m:0,pr:q.n?1:2,mv:q.i===0?'dip':'',val:q.i===0?['--.-','--.-']:q.n?[f1(H[0]),f1(C[0])]:null,hot:hl&&q.i<0?1:0,fx:q.fx}}
   if(id==='pred')return{k:'tube',ph:1,m:0,pr:1,val:[f1(H[0]),f1(C[0])],fx:''};
   if(id==='put')return on?{k:'tube',ph:2,m:0,pr:1,mv:f?'put':'',val:f?['--.-','--.-']:[f1(H[0]),f1(C[0])],sw:'00:00',fx:f}:{k:'tube',ph:1,m:0,sw:'00:00',fx:''};
   if(id==='more'){if(f==='ot'||UI.mq.both||r.more.a!=null)return{k:'tbl',fx:f};return{k:'tube',ph:2,m:5,pr:1,val:[f1(H[5]),f1(C[5])],sw:'05:00',fx:''}}
   const q=seq('tm',['m1','m2','m3','m4','m5']),b=q.i>=0,m=b?q.i:Math.min(5,q.n);return{k:'tube',ph:2,m,m2:b?m+1:m,pr:1,val:b?['--.-','--.-']:[f1(H[m]),f1(C[m])],hot:hl&&!b?1:0,sw:b?'0'+m+':30':'0'+m+':00',head:m&&!b?m+'분 뒤':'',f:nr?{x:.25,y:2.75,z:0,w:3.6,h:3.1,pit:.15}:null,fx:q.fx,keep:1}}
  if(no===3){
   if(id==='stick')return{k:'bar',st:on,fx:f};
   if(id==='clamp')return{k:'heat',on,a:-1,b:-1,mv:f?'clamp':'',fx:f};
   if(id==='heat'){const q=seq('ht',['h0','h1','h2','h3']),w=Math.max(0,q.n-1);return{k:'heat',on:1,lit:q.n?1:0,a:q.i>0?LF[q.i-1]:LF[w],b:LF[w],mv:q.i===0?'light':'',head:w?TLAB[w]:'',fx:q.fx,keep:1}}
   if(id==='uheat'){const q=seq('uh',['u0','u1','u2','u3']),w=Math.max(0,q.n-1);return{k:'uheat',lit:q.n?1:0,a:q.i>0?UF[q.i-1]:UF[w],b:UF[w],mv:q.i===0?'light':'',head:w?TLAB[w]:'',fx:q.fx,keep:1}}
   return{k:'heat',on:1,a:-1,b:-1,fx:''}}
  if(no===4){
   if(id==='stand')return{k:'tank',ph:on?1:0,mv:f?'stand':'',fx:f};
   if(id==='water')return{k:'tank',ph:on?2:1,tk:1,mv:f?'water':'',fx:f};
   if(id==='ink')return{k:'tank',ph:2,ik:on?0:-1,mv:f?'ink':'',dr:on&&!f?0:1,fx:f};
   if(id==='push'){const q=seq('pu',['p1','p2','p3','p4']);const F=q.n<2?0:q.n-1;return{k:'tank',ph:2,ik:0,a:q.i>=1?q.i-1:F,b:F,hc:q.n?2:1,mv:q.i===0?'push':'',fx:q.fx,keep:1}}
   if(id==='more'){const go=f==='tw',dn=go||UI.mq.both||r.more.a!=null;return{k:'tank',ph:2,two:1,a:go?0:dn?1:0,b:dn?1:0,fx:f}}
   return{k:'tank',ph:2,ik:0,a:0,b:0,hc:1,fx:''}}
  if(no===5){
   if(id==='stick')return{k:'acr',st:on,cd:0,mv:f?'stick':'',fx:f};
   if(id==='place')return{k:'acr',st:1,cd:1,off:on?0:1,mv:f?'place':'',lg:1,fx:f};
   if(id==='light'){const q=seq('lt',['l1','l2','l3']),w=Math.max(0,q.n-1);return{k:'acr',st:1,cd:1,lit:q.n?1:0,a:q.i>0?q.i-1:w,b:w,mv:q.i===0?'light':'',lg:1,head:w&&q.i<0?['','잠시 뒤','더 오래 뒤'][w]:'',fx:q.fx,keep:1}}
   return{k:'acr',st:1,cd:1,lg:1,fx:''}}
  if(id==='m0'){const q=seq('m0',['ga','gb']),t=q.i>=0?q.i:q.n>=2?1:q.n?0:-1;return{k:'yard',b:0,t,val:q.i>=0?'--.-':t>=0?MODEL.shade:null,hot:hl&&q.i<0?1:0,rec:[recV('a0'),recV('b0')],fx:q.fx,f:nr?null:{x:-1.35,y:1.22,z:0,w:3.4,h:1.62,pit:.22}}}
  if(id==='move')return{k:'yard',b:on,mv:f?'move':'',t:-2,fx:f};
  if(id==='m1'){const q=seq('m1',['w1','sb','sa']),t=q.i===1||(q.i<0&&q.n===2)?1:q.i===2||(q.i<0&&q.n>=3)?0:-2;return{k:'yard',b:1,t,sw:q.i===0?'00:30':q.n?'01:00':'00:00',val:q.i>0?'--.-':t===1?MODEL.sun1:t===0?MODEL.shade1:null,hot:hl&&q.i<0?1:0,rec:[recV('a1'),recV('b1')],fx:q.fx}}
  if(id==='places')return{k:'spots',on:[0,1,2].map(i=>[0,1].map(k=>r.seen['q'+i+k]&&f!=='q'+i+k?1:0)),go:/^q/.test(f)?[+f[1],+f[2]]:null,nr,fx:f};
  if(id==='more'){const go=f==='lp',dn=go||UI.mq.both||r.more.a!=null;return{k:'lamp',on:dn?1:0,val:[dn&&!go?MODEL.lamp[1]:MODEL.lamp[0],MODEL.lamp[0]],head:dn?(go?'켜는 중':'켜고 1분 뒤'):'처음',fx:f}}
  return{k:'yard',b:1,t:-2,fx:''}}

 /* 알코올 온도계: 눈금 0~40 °C의 높이 */
 const AY0=1.55,AU=.082,AY=t=>AY0+t*AU;
 const LAST=no=>[null,{k:'cups',pr:'both',val:MODEL.t1.water,val2:MODEL.t1.juice},{k:'tube',ph:2,m:5,pr:1,val:[f1(H[5]),f1(C[5])]},{k:'uheat',lit:1,a:UF[3],b:UF[3]},{k:'tank',ph:2,ik:0,a:3,b:3,hc:2},{k:'acr',st:1,cd:1,lit:1,a:2,b:2},{k:'yard',b:1,t:-2,rec:[MODEL.shade1,MODEL.sun1]}][no];
 /* 결론: 넓은 화면은 오른쪽에 기록 표가 있어 물체를 왼쪽에. [x, y, 반 높이, 물체의 반 너비, 기울기] */
 const CF=[null,[0,1.85,1.9,2.5,.14],[0,2.25,2.3,1.8,.18],[.2,1.2,1.7,4.5,.75],[0,1.6,1.7,3.1,.14],[0,1.95,2.05,1.7,.16],[-.15,1.2,1.5,4.95,.24]];
 function conclS(no,nr){const c=CF[no],w=Math.max(c[2]*4.4,c[3]*2.45);return Object.assign({},LAST(no),{fx:'',f:nr&&no===2?{x:.1,y:2.75,z:0,w:3,h:3.1,pit:.15}:nr?{x:c[0],y:c[1],z:0,w:c[3]*1.25,h:c[2]*1.08,pit:c[4]}:{x:c[0]+w*.56,y:c[1],z:0,w,h:c[2],pit:c[4]}})}
 const Y0={k:'yard',b:1,t:-2};
 const home=no=>[null,{k:'cups',pr:'in',at:0,val:'--.-',nl:1,f:{x:0,y:1.75,z:0,w:3,h:1.85,pit:.14}},{k:'tube',ph:2,m:0,pr:1,val:['--.-','--.-'],f:{x:0,y:2.25,z:0,w:3,h:2.35,pit:.16}},{k:'heat',on:1,a:-1,b:-1,f:{x:-.2,y:1.2,z:0,w:4.9,h:1.45,pit:.34}},{k:'tank',ph:2,ik:0,a:0,b:0,f:{x:0,y:1.55,z:0,w:3.4,h:1.6,pit:.16}},{k:'acr',st:1,cd:1,f:{x:0,y:1.85,z:0,w:2.4,h:2,pit:.18}},Object.assign({},Y0,{nl:1,f:{x:-.1,y:1.1,z:0,w:5,h:1.5,pit:.2}})][no];
 const INTRO={'1touch':()=>({k:'cups',pt:0,nl:1,f:{x:0,y:1.25,z:0,w:2.3,h:1.6,pit:.24}}),'1probe':()=>({k:'cups',pr:'in',at:0,val:'--.-',nl:1,f:{x:-.2,y:1.9,z:0,w:2.2,h:1.95,pit:.14}}),'1alc':()=>({k:'alc',a:ALC0,b:ALC0,f:{x:0,y:3.05,z:0,w:1.7,h:2.05,pit:.02}}),'1ir':()=>({k:'stairs',pow:0,aim:0,f:{x:.1,y:1.15,z:0,w:2.9,h:1.9,pit:.26}}),
  '2fill':()=>({k:'tube',ph:1,m:0,f:{x:.1,y:1.35,z:0,w:2.6,h:1.9,pit:.26}}),'2t0':()=>({k:'tube',ph:1,m:0,pr:1,val:['--.-','--.-'],f:{x:.1,y:2.1,z:0,w:2.6,h:2.3,pit:.16}}),'2put':()=>({k:'tube',ph:2,m:0,pr:1,val:['--.-','--.-'],f:{x:0,y:2.25,z:0,w:2,h:2.35,pit:.16}}),'2time':()=>({k:'swt',f:{x:0,y:2.6,z:0,w:1.2,h:1.2,pit:.08}}),
  '3stick':()=>({k:'bar',st:1,f:{x:0,y:.1,z:0,w:3.4,h:1.8,pit:.6}}),'3clamp':()=>({k:'heat',on:1,a:-1,b:-1,f:{x:0,y:1.4,z:0,w:3.9,h:2,pit:.32}}),'3heat':()=>({k:'heat',on:1,lit:1,a:-1,b:-1,f:{x:1.7,y:1.25,z:0,w:1.9,h:1.35,pit:.26}}),'3uheat':()=>({k:'uheat',a:-1,b:-1,nl:1,f:{x:0,y:1.1,z:0,w:3.2,h:1.9,pit:.8}}),
  '4stand':()=>({k:'tank',ph:1,f:{x:0,y:.45,z:0,w:3.2,h:1.6,pit:.42}}),'4water':()=>({k:'tank',ph:2,f:{x:0,y:1.55,z:0,w:3.1,h:2,pit:.22}}),'4ink':()=>({k:'tank',ph:2,ik:0,a:0,b:0,dr:1,mv:'ink',fx:'ink',p:.5,f:{x:0,y:2.2,z:0,w:3,h:2.4,pit:.18}}),'4push':()=>({k:'tank',ph:2,ik:0,a:0,b:0,hc:1,nl:1,f:{x:.75,y:1.45,z:0,w:3.5,h:2,pit:.2}}),
  '5stick':()=>({k:'acr',st:1,cd:0,f:{x:0,y:1.75,z:0,w:2,h:2,pit:.2}}),'5place':()=>({k:'acr',st:1,cd:1,mv:'place',fx:'place',p:.62,f:{x:0,y:2.05,z:0,w:2.2,h:2.3,pit:.2}}),'5light':()=>({k:'acr',st:1,cd:1,lit:1,a:0,b:0,mv:'light',fx:'l1',p:.6,f:{x:.75,y:.85,z:0,w:1.6,h:1.15,pit:.18}}),'5watch':()=>({k:'acr',st:1,cd:1,lit:1,a:0,b:0,f:{x:0,y:1.85,z:0,w:2,h:2.05,pit:.16}}),
  '6m0':()=>({k:'yard',b:0,t:0,val:'--.-',nl:1,f:{x:-2.1,y:1.15,z:0,w:2.1,h:1.6,pit:.22}}),'6move':()=>Object.assign({},Y0,{f:{x:.1,y:1.1,z:0,w:4.3,h:2.1,pit:.3}}),'6wait':()=>({k:'swt',f:{x:0,y:2.6,z:0,w:1.2,h:1.2,pit:.08}}),'6m1':()=>({k:'yard',b:1,t:1,val:'--.-',nl:1,f:{x:2.6,y:1.15,z:0,w:2.1,h:1.6,pit:.22}})};
 const intro=(no,k)=>INTRO[no+k]?INTRO[no+k]():null;
 function sheet(no,cap){const F=o=>Object.assign(LAST(no),o);
  if(no===1)return F({ar:2,f:{x:0,y:1.85,z:0,w:3,h:1.9,pit:.14}});
  if(no===2)return /처음/.test(cap)?{k:'tube',ph:1,m:0,ar:1.6,f:{x:.1,y:1.45,z:0,w:2.6,h:1.65,pit:.24}}:F({ar:1.3,f:{x:0,y:2.25,z:0,w:2,h:2.35,pit:.16}});
  if(no===3)return /긴/.test(cap)?{k:'heat',on:1,lit:1,a:LF[3],b:LF[3],ar:2,f:{x:0,y:1.4,z:0,w:3.9,h:1.5,pit:.36}}:F({ar:1.8,f:{x:.1,y:1.1,z:0,w:3.2,h:1.65,pit:.8}});
  if(no===4)return F({ar:1.9,nl:1,f:{x:0,y:1.55,z:0,w:3,h:1.6,pit:.12}});
  if(no===5)return F({ar:1.5,f:{x:0,y:1.9,z:0,w:2.2,h:2.05,pit:.14}});
  return F({ar:2.2,f:{x:.1,y:1.15,z:0,w:4.3,h:1.6,pit:.22}})}

 function make(K){const{T,G,M,std,phy,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,setTag,canvas,tex,decal,lcd,stopwatch,arrow,wood,at,cl,ease,sm,rnd,steel,dark,glass,glassIn,edge,rim,tint,FF}=K;
  const HP=Math.PI/2,LP=(a,b,u)=>a+(b-a)*u,YA='#FFC93C',mix=(a,b,u)=>K.mixc(a,b,u);
  const hop=(o,a,b,u,h)=>{const e=sm(u,0,1);o.position.set(LP(a[0],b[0],e),LP(a[1],b[1],e)+Math.sin(cl(u)*Math.PI)*h,LP(a[2],b[2],e))};
  const clear=(p,ge)=>{M(p,ge,glassIn,0,0,0,1).renderOrder=2;M(p,ge,edge,0,0,0,1).renderOrder=9;const m=M(p,ge,glass,0,0,0,1);m.renderOrder=10;return m};
  const ftag=(p,t,x,y,z,w)=>{const q=G();q.position.set(x,y,z);p.add(q);q.t=tag(q,t,0,0,w,0);return q};
  const slab=(w,h,d,r,b)=>{const g=ext(rshape(w,h,r),d,b==null?.03:b);g.rotateX(HP);g.translate(0,0,-d/2);return g};
  const whP=phy('#F3F6F8',{roughness:.34,clearcoat:.5}),redP=phy('#D9473B',{roughness:.32,clearcoat:.6}),grayP=phy('#8C99A5',{roughness:.4,clearcoat:.3}),blueP=phy('#2F6FB4',{roughness:.34,clearcoat:.5}),cream=std('#F6EAD3',{roughness:.55}),clearP=phy('#DDEBF3',{transparent:true,opacity:.24,roughness:.06,clearcoat:1,depthWrite:false,envMapIntensity:1.3,side:T.DoubleSide}),clearE=phy('#CFE0EA',{transparent:true,opacity:.75,roughness:.12,clearcoat:1});
  const cuM=std('#D98A55',{metalness:.9,roughness:.3}),alM=std('#D3DAE0',{metalness:.55,roughness:.36,envMapIntensity:1.1}),brown=wood('#A0673A');
  const soft=tex(canvas(128,128,x=>{const q=x.createRadialGradient(64,64,3,64,64,63);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.45,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}));
  const glow=(p,c,x,y,z,s,o)=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));m.position.set(x,y,z);m.scale.setScalar(s);m.renderOrder=12;p.add(m);return m};
  /* 물의 색(원래 그림의 색 식)·비치는 정도 */
  const water=(op,c)=>{const m=phy(c||'#9FD3EE',{transparent:true,opacity:op,roughness:.06,clearcoat:.8,depthWrite:false,envMapIntensity:.9});K.onTone(d=>{m.opacity=Math.min(1,op*(d?1.18:1))});return m};
  const tc=t=>mix(tcol(t),t>=28?'#E8573A':'#3C94D2',t>=28?.42*cl((t-20)/25)+.08:.4);

  /* ── 탐침 온도계: 원점은 탐침 끝, len은 탐침 길이 ── */
  function probe(len,o){o=o||{};const g=G(),W=1.12,Hh=1.12;const nd=M(g,lat([[0,0],[.012,.03],[.034,.13],[.034,.3],[.034,len+.05]],16),steel,0,0,0);nd.castShadow=true;
   M(g,cyl(.1,.07,.16,24),grayP,0,len-.05,0);const b=G();b.position.y=len+.02+Hh/2;g.add(b);M(b,slab(W,Hh,.3,.2),whP);M(b,slab(W-.1,.54,.02,.08,.004),phy('#2B3742',{roughness:.3,clearcoat:.7}),0,.2,.155,1);
   const l=lcd(b,W-.18,.44,0,.2,.172);[[-.2,redP,.105],[.2,grayP,.085]].forEach(a=>{const m=M(b,cyl(a[2],a[2],.05,28),a[1],a[0],-.27,.17);m.rotation.x=HP});
   const cap=M(g,lat([[0,0],[.06,0],[.1,.05],[.11,.2],[.11,Math.min(1.15,len)],[.09,Math.min(1.15,len)+.02]],24),redP,0,len-.1-Math.min(1.15,len),0);cap.visible=!!o.cap;
   return{g,b,cap,len,set(v,hot){l.set(v,v==null?'':'°C',hot)}}}

  /* ── 유리컵 ── */
  const CH=1.55;
  function cup(col,op,lv){const g=G();lv=lv==null?1.2:lv;const k=y=>.468+(y-.1)*.077;if(col){const m=water(op,col),q=M(g,lat([[0,.1],[k(.1),.1],[k(lv)-.004,lv],[0,lv]],48),m,0,0,0,1);q.renderOrder=4;g.liq=m}
   clear(g,lat([[0,.0],[.45,.0],[.485,.03],[.5,.1],[.61,CH-.02],[.6,CH],[.585,CH],[.575,CH-.03],[.47,.12],[0,.1]],56));const t=M(g,tor(.597,.014),rim,0,CH,0,1);t.rotation.x=HP;t.renderOrder=11;contact(g,.05,.02,1.8,1.7,.55);return g}
  /* 느낌을 나타낸 표시: 따뜻함(물결) · 차가움(눈 결정) */
  const feelD=warm=>(x,w,h)=>{x.lineCap='round';x.lineJoin='round';if(warm){x.strokeStyle='#FF9A4D';x.lineWidth=h*.11;[.2,.5,.8].forEach(u=>{x.beginPath();x.moveTo(w*u,h*.92);x.bezierCurveTo(w*(u-.13),h*.66,w*(u+.13),h*.4,w*u,h*.1);x.stroke()})}
   else{x.strokeStyle='#8FD3FF';x.lineWidth=h*.065;[[.2,.56,.2],[.52,.32,.24],[.83,.62,.2]].forEach(a=>{for(let i=0;i<3;i++){const q=i*Math.PI/3+HP,c=Math.cos(q),s=Math.sin(q),R=a[2]*h*1.05;x.beginPath();x.moveTo(a[0]*w-c*R,a[1]*h-s*R);x.lineTo(a[0]*w+c*R,a[1]*h+s*R);x.stroke();[-1,1].forEach(e=>{const px=a[0]*w+c*R*.62*e,py=a[1]*h+s*R*.62*e;[-1,1].forEach(d=>{const z=q+(e<0?Math.PI:0)+d*.75;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(z)*R*.34,py+Math.sin(z)*R*.34);x.stroke()})})}})}};
  const MK={},CX=[-1.45,1.45];
  MK.cups=()=>{const g=G(),cs=[cup('#A9DAF2',.5),cup('#F5A047',.93)],P=[probe(1.75,{cap:1}),probe(1.75)],T0=['물','주스'].map((t,i)=>tag(g,t,CX[i],1.15,.8,-.6)),fe=[1,0].map((w,i)=>decal(g,1.15,.72,feelD(w),CX[i],2.12,.1,{mat:{emissive:w?'#FF9A4D':'#8FD3FF',emissiveIntensity:.35}})),fl=ftag(g,'느낌을 나타낸 그림',0,2.12,.1,1.35),ar=arrow(g,[-.75,0,0],[0,0,0],YA,.085);
   cs.forEach((c,i)=>{c.position.x=CX[i];g.add(c)});P.forEach(p=>g.add(p.g));const sh=contact(g,0,.02,1.5,.9,.4);
   return{g,items:CX.map((x,i)=>({x,y:.8,z:0,w:1.1,h:.95,pit:.28,n:i?'주스가 든 컵':'물이 든 컵',bx:[1.3,1.6,1.3,.8]})),noItems:s=>!!s.fx,
    fit:s=>s.pr==='up'?{x:0,y:1.85,z:0,w:3,h:1.95,pit:.16}:s.pr==='over'||s.mv==='dip'?{x:0,y:2.15,z:0,w:3,h:2.45,pit:.13}:s.pr?{x:0,y:1.78,z:0,w:3,h:2.08,pit:.13}:{x:0,y:1.45,z:0,w:3,h:1.75,pit:.24},
    pose(s,p){const A=P[0],B=P[1],mv=s.mv||'';T0.forEach(t=>t.visible=!s.nl);fe.forEach((m,i)=>{m.visible=!!(s.feel&&s.feel[i]);const u=s.go===i?sm(p,.35,.8):1;m.scale.setScalar(.4+.6*u);if(m.visible&&u<.05)m.visible=false});fl.visible=!!(s.feel&&(s.feel[0]||s.feel[1]));
     const pt=s.pt==null?-1:s.pt;ar.visible=pt>=0;if(pt>=0)ar.position.set(CX[pt]-1.42-(s.go===pt?(1-sm(p,0,.35))*.7:0),.75,.25);
     A.g.visible=!!s.pr;B.g.visible=s.pr==='both';sh.visible=s.pr==='up';A.cap.visible=s.pr==='up';A.g.rotation.set(0,0,0);A.cap.rotation.set(0,0,0);A.cap.position.set(0,.5,0);
     if(s.pr==='up'){const u=s.pow?(mv==='cap'?p:1):0,d=sm(u,0,.35),e=sm(u,.35,.75);A.g.position.set(0,1.12-.5+.0,0);A.cap.position.set(LP(0,.95,e),LP(.5,-.62,d)*(1-e)+e*(-.5),LP(0,.75,e));A.cap.rotation.z=e*HP;A.set(u>.8?'--.-':null)}
     else if(s.pr){const x=CX[s.at||0],Y=.42;let y=Y,X=x;if(s.pr==='over')y=2.0-.35;if(mv==='dip')y=LP(1.65,Y,sm(p,.05,.7));if(mv==='move'){hop(A.g,[CX[0],Y,0],[CX[1],Y,0],sm(p,.05,.6),1.5);A.g.position.y=Y+Math.pow(Math.sin(cl((p-.05)/.55)*Math.PI),.6)*1.45}else A.g.position.set(X,y,0);if(s.pr==='both')A.g.position.set(CX[0],Y,0);A.set(s.val||'--.-',s.hot);B.g.position.set(CX[1],Y,0);B.set(s.val2||'--.-')}}}};

  /* ── 과학실 벽에 걸린 알코올 온도계 ── 눈금은 0~40 °C, 작은 눈금 1 °C */
  function alcBoard(){const g=G(),top=AY(40)+.5,bot=AY0-.62,h=top-bot,W=1.24;M(g,slab(W,h,.12,.12,.02),wood('#E0B87C'),0,(top+bot)/2,0);
   const pw=W-.2,ph=h-.16,c=canvas(560,Math.round(560*ph/pw),(x,w,hh)=>{const u=hh/ph,Y=t=>hh/2-(AY(t)-(top+bot)/2)*u,ux=w/pw;x.fillStyle='#FBF8F0';x.fillRect(0,0,w,hh);x.fillStyle='#1E242B';x.strokeStyle='#1E242B';x.textBaseline='middle';
    for(let t=0;t<=40;t++){const L=t%10===0?.3:t%5===0?.235:.15;x.lineWidth=t%5===0?5:3;[-1,1].forEach(s=>{if(s<0&&t%5)return;x.beginPath();x.moveTo(w/2+s*.085*ux,Y(t));x.lineTo(w/2+s*(.085+L*(s<0?.55:1))*ux,Y(t));x.stroke()});if(t%10===0){x.font='800 74px '+FF;x.textAlign='right';x.fillText(String(t),w/2-.29*ux,Y(t)+3)}}
    x.font='800 60px '+FF;x.textAlign='center';x.fillText('°C',w/2+.3*ux,Y(43.2))});
   const t=tex(c),m=M(g,new T.PlaneGeometry(pw,ph),std('#FFFFFF',{map:t,roughness:.7}),0,(top+bot)/2,.064,1);m.receiveShadow=true;
   const z=.14,tb=AY(41.6);M(g,cyl(.055,.055,tb-AY0+.2,20),glass,0,(tb+AY0-.2)/2,z,1).renderOrder=10;M(g,cyl(.055,.055,tb-AY0+.2,20),edge,0,(tb+AY0-.2)/2,z,1).renderOrder=9;M(g,sph(.055,16),glass,0,tb,z,1).renderOrder=10;
   const rd=phy('#E0281F',{roughness:.25,clearcoat:.6,emissive:'#A00F0A',emissiveIntensity:.35});M(g,sph(.115,24),rd,0,AY0-.32,z);M(g,sph(.13,24),glass,0,AY0-.32,z,1).renderOrder=10;const col=M(g,cyl(.026,.026,1,14),rd,0,1,z,1);
   [AY(38.5),AY0-.12].forEach(y=>{M(g,box(.2,.05,.1),steel,0,y===AY0-.12?y:AY(42.2),z)});M(g,cyl(.05,.05,.06,20),steel,0,top-.13,.09).rotation.x=HP;
   return{g,set(v){const a=AY0-.32,b=AY(v);col.scale.y=b-a;col.position.y=(a+b)/2}}}
  MK.alc=()=>{const g=G(),B=alcBoard(),W=std('#AEBFC8',{roughness:.95});K.onTone(d=>W.color.set(d?'#8FA6B3':'#C9D6DC'));g.add(B.g);M(g,new T.PlaneGeometry(60,16),W,0,8,-.16,1).receiveShadow=true;M(g,box(60,.3,.08),std('#E6EBEE',{roughness:.7}),0,.15,-.12);
   return{g,items:[],fit:()=>({x:0,y:3.1,z:0,w:2.6,h:2.35,pit:.02}),pose(s,p){B.set(LP(s.a,s.b,s.fx?ease(sm(p,0,1)):1))}}};

  /* ── 적외선 온도계(총 모양): 원점은 앞 끝, 앞쪽은 -z ── */
  function gun(){const g=G(),q=G(),Yl=phy('#F2B62E',{roughness:.36,clearcoat:.5});q.position.z=.95;g.add(q);
   const sd=new T.Shape();sd.moveTo(-.95,-.17);sd.lineTo(-.95,.2);sd.quadraticCurveTo(-.9,.28,-.78,.29);sd.lineTo(.3,.33);sd.lineTo(.62,.62);sd.lineTo(.86,.55);sd.lineTo(.7,-.12);sd.lineTo(.62,-.25);sd.lineTo(-.3,-.25);sd.closePath();
   const bd=M(q,new T.ExtrudeGeometry(sd,{depth:.42,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),Yl,.21,0,0);bd.rotation.y=-HP;bd.position.set(.21,0,0);
   const gr=new T.Shape();gr.moveTo(.1,-.2);gr.lineTo(.6,-.2);gr.lineTo(.92,-1.15);gr.lineTo(.46,-1.22);gr.closePath();const gm=M(q,new T.ExtrudeGeometry(gr,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4}),dark);gm.rotation.y=-HP;gm.position.set(.15,0,0);
   const tr=M(q,box(.12,.34,.09),redP,0,-.42,.06);tr.rotation.x=.35;const nz=M(q,cyl(.2,.23,.14,32),dark,0,.03,-1.0);nz.rotation.x=HP;const ln=M(q,cyl(.11,.11,.02,28),phy('#5A2430',{roughness:.1,clearcoat:1}),0,.03,-1.075);ln.rotation.x=HP;
   /* 뒤쪽 온도 표시 창 */
   const D=G();D.position.set(0,.42,1.03);D.rotation.x=-.3;q.add(D);M(D,slab(1.14,.68,.16,.12),dark);const l=lcd(D,.98,.48,0,.02,.088);
   g.rotation.order='YXZ';
   return{g,set(v,hot){l.set(v,v==null?'':'°C',hot)},aim(a,b){g.position.set(...a);const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];g.rotation.set(Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(-dx,-dz),0)}}}
  /* 레이저 빛: a → b 와 맞힌 점 */
  function laser(p){const m=new T.MeshBasicMaterial({color:'#FF3B2E',toneMapped:false,transparent:true,opacity:.85}),q=G(),c=M(q,cyl(.016,.016,1,8),m,0,.5,0,1),d=M(p,sph(.055,16),new T.MeshBasicMaterial({color:'#FF2A1E',toneMapped:false}),0,0,0,1),h=glow(p,'#FF5040',0,0,0,.5,.7);p.add(q);
   return{show(v,a,b,u){q.visible=d.visible=h.visible=!!v;if(!v)return;const A=new T.Vector3(...a),D=new T.Vector3(...b).sub(A),n=D.length()*(u==null?1:u);q.position.copy(A);q.scale.set(1,n,1);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),D.clone().normalize());d.position.copy(A).addScaledVector(D.normalize(),n);h.position.copy(d.position);d.visible=h.visible=u==null||u>.98}}}

  /* ── 복도 계단 ── */
  MK.stairs=()=>{const g=G(),q=G(),A=std('#D9CDB8',{roughness:.8}),Bm=std('#C6B79E',{roughness:.85}),ns=std('#5E6A73',{roughness:.6});g.add(q);q.position.set(1.25,0,-.6);for(let i=0;i<5;i++){M(q,box(3.6,.42,.62*(5-i)),i%2?A:Bm,0,.21+i*.42,-.31*(5-i)-.62*i+1.2);M(q,box(3.6,.05,.09),ns,0,.42*(i+1)+.005,1.2-.62*i-.06)}
   M(q,box(.24,3.4,3.6),std('#B7C3CA',{roughness:.9}),1.92,1.7,-.5);cane(q,[1.6,1.1,1.3],[1.6,3.1,-1.5],.05,wood('#B98752'));[[.9],[-.6]].forEach(z=>cane(q,[1.6,0,z[0]],[1.6,1.38+(.9-z[0])*.715,z[0]],.03,steel));
   const u=gun(),L=laser(g),tg=tag(g,'복도 계단',1.5,1.35,1.5,-.5),TG=[-.2,.98,-.05];u.g.scale.setScalar(.82);g.add(u.g);const P0=[-.92,1.2,.95];u.aim(P0,TG);
   return{g,items:[],fit:()=>({x:.35,y:1.35,z:0,w:3.3,h:1.72,pit:.26}),
    pose(s,p){const up=s.fx==='i2'?1-sm(p,0,.3):s.aim?0:1;u.aim([P0[0],P0[1]-.0,P0[2]],[TG[0]-up*.5,TG[1]+up*.7,TG[2]]);u.set(s.pow&&!(s.fx==='i1'&&p<.55)?s.val:null,s.hot);u.g.updateMatrixWorld();const a=new T.Vector3(0,.03,-.12).applyMatrix4(u.g.matrixWorld);g.worldToLocal(a);L.show(s.aim&&!(s.fx&&p<.35),[a.x,a.y,a.z],TG,s.fx==='i2'?sm(p,.35,.5):null)}}};

  /* ── 화단 ── */
  MK.soil=()=>{const g=G(),bed=G();g.add(bed);bed.position.z=-.55;const br=[std('#B8674A',{roughness:.9}),std('#A95B40',{roughness:.9}),std('#C47455',{roughness:.9})],bg=box(.52,.3,.26);
   for(let r=0;r<2;r++)for(let i=0;i<13;i++){M(bed,bg,br[(i*2+r)%3],-3.36+i*.55+(r?.1:-.1),.16+r*.32,1.2)}[-1,1].forEach(s=>{for(let r=0;r<2;r++)for(let i=0;i<5;i++){const b=M(bed,bg,br[(i+r)%3],s*3.62,.16+r*.32,1.0-i*.55);b.rotation.y=HP}});
   const sg=new T.PlaneGeometry(7.0,2.5,60,24),ps=sg.attributes.position;for(let i=0;i<ps.count;i++)ps.setZ(i,(Math.sin(ps.getX(i)*2.3+ps.getY(i)*3)*.03+rnd(i,3)*.05)+.05);sg.computeVertexNormals();const so=M(bed,sg,std('#6E4A30',{roughness:1}),0,.6,-.05);so.rotation.x=-HP;so.castShadow=false;
   const cb=std('#5A3A25',{roughness:1}),cg=sph(.06,8);for(let i=0;i<46;i++){const m=M(bed,cg,i%3?cb:std('#80583A',{roughness:1}),-3.3+rnd(i,1)*6.6,.68,-1.1+rnd(i,2)*2.1,1);m.scale.setScalar(.5+rnd(i,4)*.9);m.receiveShadow=true}
   const lf=std('#4E9A4C',{roughness:.7,side:T.DoubleSide}),lf2=std('#3F8442',{roughness:.7,side:T.DoubleSide}),ls=new T.Shape();ls.moveTo(0,0);ls.quadraticCurveTo(.13,.25,0,.62);ls.quadraticCurveTo(-.13,.25,0,0);const lg=new T.ShapeGeometry(ls,10),q=lg.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.pow(q.getY(i),2)*.7);lg.computeVertexNormals();
   [[-2.9,-.3],[-2.05,-.75],[-1.35,-.2],[1.6,-.7],[2.3,-.1],[3.0,-.6]].forEach((a,k)=>{const P=G();P.position.set(a[0],.62,a[1]);bed.add(P);for(let i=0;i<9;i++){const l=M(P,lg,i%2?lf:lf2,0,0,0);l.rotation.order='YXZ';l.rotation.set(i<5?.55:.2,i/9*6.283*2.2+k,0);l.scale.setScalar(1.05+rnd(i,k+3)*.45)}if(k%2===0||k===3){const c=['#F2A7BE','#FFE07A','#F2A7BE','#FFFFFF'][k%4],m=std(c,{roughness:.6});cane(P,[0,0,0],[.02,.8,.05],.018,lf2);for(let i=0;i<6;i++){const o=M(P,sph(.09,12),m,.02+Math.cos(i/6*6.283)*.11,.84,.05+Math.sin(i/6*6.283)*.11);o.scale.y=.45}M(P,sph(.07,12),std('#E8A62A'),.02,.87,.05)}});
   const pr=probe(1.7),pl=probe(1.7,{cap:1}),al=alcBoard(),gu=gun(),L=[G(),G(),G()];L[0].add(pl.g);L[1].add(al.g);L[2].add(gu.g);pl.set(null);al.set(20);al.g.scale.setScalar(.45);al.g.position.set(0,-1.5,0);gu.set(null);pl.g.position.y=-1.4;pl.g.scale.setScalar(.82);gu.g.scale.setScalar(.85);gu.g.rotation.set(0,.55,-HP);gu.g.position.set(.1,-.35,-.75);
   L.forEach((o,i)=>{o.position.set([-2,0,1.95][i],i===2?.75:.12,i===2?2.1:1.95);if(i<2)o.rotation.x=-1.0;g.add(o)});g.add(pr.g);const tg=['탐침 온도계','알코올 온도계','적외선 온도계'].map((t,i)=>tag(g,t,[-2,0,1.95][i],3.25,1.6,-.8)),tn=ftag(g,'화단 흙',-1.35,.5,.95,1.1);L.forEach((o,i)=>contact(g,[-2,0,1.95][i],2.1,1.7,2.2,.0));
   return{g,items:[],fit:s=>s.on?{x:0,y:1.65,z:-.3,w:3.2,h:1.75,pit:.26}:{x:0,y:.75,z:.9,w:3.7,h:2,pit:.48},
    pose(s,p){L.forEach(o=>o.visible=!s.on);tg.forEach(o=>o.visible=!s.on);pr.g.visible=!!s.on;tn.visible=!!s.on;const u=s.fx?sm(p,.05,.7):1;pr.g.position.set(.1,LP(2.0,.05,u),-.35);pr.set(s.val,s.hot)}}};

  /* ── 실험 2: 뚜껑이 있는 투명한 원통과 알루미늄 캔 ── */
  const TR=1.38,TH=2.35,TX=-1.2,OT=-.78,OC=.5,CR=.47,CNH=1.95,XC=1.95;
  function tubeG(){const g=G();clear(g,lat([[TR-.08,.06],[TR-.06,.08],[TR-.055,TH],[TR,TH],[TR,.06],[TR-.04,0],[TR-.3,0]],72));[[.03,.03],[TH,.022]].forEach(a=>{const t=M(g,tor(TR-.02,a[1]),rim,0,a[0],0,1);t.rotation.x=HP});return g}
  function lidG(){const g=G(),m=phy('#B0713F',{roughness:.45,clearcoat:.3});M(g,lat([[0,0],[TR-.09,0],[TR-.09,.1],[TR+.09,.1],[TR+.12,.13],[TR+.12,.3],[TR+.07,.34],[0,.34]],72),m,0,-.1,0);[OT,OC].forEach(x=>{const t=M(g,tor(.1,.03),phy('#7A4A26',{roughness:.5}),x,.245,.1,1);t.rotation.x=HP;const c=M(g,new T.CircleGeometry(.1,24),std('#23170D'),x,.246,.1,1);c.rotation.x=-HP});return g}
  function canG(){const g=G();M(g,lat([[0,.05],[.3,.05],[.36,0],[.4,.02],[CR-.01,.12],[CR,.2],[CR,CNH-.16],[CR-.04,CNH-.05],[CR-.04,CNH],[CR-.075,CNH],[CR-.075,CNH-.05],[CR-.035,CNH-.18],[CR-.035,.2],[0,.12]],56),alM);[.5,1.35].forEach(y=>{const t=M(g,tor(CR,.012),alM,0,y,0,1);t.rotation.x=HP});const w=water(.92,'#A9D4F2'),s=M(g,new T.CircleGeometry(CR-.04,40),w,0,1,0,1);s.rotation.x=-HP;s.renderOrder=3;return{g,s,w}}
  MK.tube=()=>{const g=G(),tb=tubeG(),ld=lidG(),cn=canG(),hw=water(.3,'#F7B2A5'),HG=G(),hb=M(HG,cyl(TR-.075,TR-.08,1,64),hw,0,.5,0,1),hs=M(HG,new T.CircleGeometry(TR-.075,64),hw,0,1.001,0,1),P=[probe(2.15),probe(2.0)],sw=stopwatch(),swp=G();hb.renderOrder=4;hs.rotation.x=-HP;hs.renderOrder=5;HG.position.y=.07;tb.add(HG);tb.position.x=TX;g.add(tb,ld,cn.g);P.forEach(q=>g.add(q.g));swp.add(sw.g);swp.scale.setScalar(.78);swp.position.set(1.75,0,.1);g.add(swp);
   const csh=contact(g,XC,.02,1.5,1.4,.6),lsh=contact(g,0,0,3.9,3.4,.5);contact(g,TX+.05,.03,4,3.7,.65);
   const T1=tag(g,'원통에 든 물',TX,1.7,1.75,-.5),T2=tag(g,'캔에 든 물',XC,1.2,1.5,-.5),F=[ftag(g,'원통',0,0,0,.9),ftag(g,'캔',0,0,0,.8)];
   /* 물 붓기: 기울인 비커와 물줄기 */
   const jug=[0,1].map(i=>{const q=G(),m=water(.7,i?'#8CC8EE':'#F39A85');const b=G();q.add(b);clear(b,lat([[0,.03],[.5,.03],[.54,.1],[.54,1.25],[.6,1.32]],40));const w=M(b,cyl(.5,.5,.55,36),m,0,.35,0,1);w.renderOrder=4;b.position.set(.62,0,0);b.rotation.z=1.15;const st=M(q,cyl(.05,.06,1,16),m,-.62,-.5,0,1);st.renderOrder=8;q.st=st;g.add(q);return q});
   return{g,items:[{x:TX,y:1.2,z:0,w:1.6,h:1.35,pit:.32,n:'투명한 원통',bx:[2.5,2.3,2,1.15]}],noItems:s=>!!s.fx||s.ph===2,
    fit:s=>s.ph===2?{x:s.sw?.05:-1.2,y:2.2,z:0,w:s.sw?3.1:2.2,h:2.3,pit:.17}:s.pr?{x:.25,y:2.12,z:0,w:3.6,h:2.42,pit:.15}:s.sw?{x:.2,y:1.75,z:0,w:3.6,h:2,pit:.24}:{x:.2,y:1.7,z:0,w:3.3,h:2.12,pit:.3},
    pose(s,p){const mv=s.mv||'',two=s.ph===2,q=mv==='put'?p:1,cu=two?sm(q,0,.42):0,lu=two?sm(q,.4,.66):0,pu=mv==='dip'?sm(p,.05,.65):mv==='put'?sm(q,.64,.95):1;
     const m=s.m||0,m2=s.m2==null?m:s.m2,k=s.fx?p:1,th=LP(H[m],H[m2],k),tcd=LP(C[m],C[m2],k);hw.color.set(tc(th));cn.w.color.set(tc(tcd));
     /* 물 높이: 캔이 들어가면 원통의 물이 올라감(원래 그림처럼) */
     const f=mv==='fill'?sm(p,.12,.9):s.ph?1:0;HG.visible=f>.01;const L=LP(1.38,1.78,sm(cu,.7,1))*f;HG.scale.y=Math.max(.01,L);cn.s.visible=f>.01;cn.s.position.y=LP(.2,1.62,f);
     const ix=LP(XC,TX+OC,sm(cu,.25,.75)),iy=cu<=0?0:LP(0,.07,cu)+Math.pow(Math.sin(cu*Math.PI),.55)*2.55*(cu<1?1:0);cn.g.position.set(ix,iy,0);csh.visible=cu<.02;
     ld.visible=two&&lu>.01;ld.position.set(TX,TH+(1-lu)*1.4,0);lsh.visible=false;swp.visible=!!s.sw;swp.position.x=two?1.35:3.1;swp.position.z=two?.1:-.6;if(s.sw)sw.face(s.sw);
     const x0=two?TX+OT:TX-.35,x1=two?TX+OC:XC,y0=two?.95:.6,y1=two?1.1:.72;P.forEach((a,i)=>{a.g.visible=!!s.pr&&(s.pr===2||pu>.01||mv==='dip');const up=(1-pu)*(two?.85:1.5);a.g.position.set(i?x1:x0,(i?y1:y0)+up,two?.1:.05);if(s.pr===2)a.g.position.set(i?.62:-3.55,.95,.4);a.set(s.pr===2?'--.-':s.val?s.val[i]:null,s.hot);F[i].visible=!!(two&&s.pr&&pu>.98);F[i].position.set((i?x1:x0),2.86,.42)});
     T1.visible=T2.visible=s.ph===1&&!!s.pr;
     jug.forEach((j,i)=>{const on=mv==='fill'&&p<.94;j.visible=on;if(!on)return;const x=i?XC:TX+.1,yt=i?CNH:TH,u=sm(p,0,.12)-sm(p,.86,.94);j.position.set(x+.62,yt+.62+(1-u)*.8,0);const yb=i?LP(.2,1.62,f):.07+L,y=yt+.62;j.st.visible=u>.9;j.st.scale.y=Math.max(.05,y-yb-.02);j.st.position.y=-(y-yb)/2})}}};
  MK.swt=()=>{const g=G(),s=stopwatch();g.add(s.g);s.face('01:00');contact(g,0,0,2,1.6,.5);return{g,items:[],fit:()=>({x:0,y:2.2,z:0,w:2,h:2,pit:.1}),pose(){}}};
  /* 다른 모둠의 결과 표(지도서 추가 예시) */
  MK.tbl=()=>{const g=G(),W=6.4,Hh=2.6,q=G();q.position.set(0,1.75,0);g.add(q);q.rotation.x=-.1;M(q,slab(W+.24,Hh+.24,.12,.12),wood('#B98752'),0,0,-.07);const L=['구분','처음','1분 뒤','2분 뒤','3분 뒤','4분 뒤','5분 뒤'];
   const c=canvas(1792,728,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1B2430';x.font='800 60px '+FF;x.fillText('다른 모둠의 결과(°C)',w/2,72);const y0=140,rh=(h-y0-28)/3,c0=360,cw=(w-56-c0)/6,X=i=>i?28+c0+(i-1)*cw:28;
    [L,['원통에 든 물',...MODEL.oHot.map(f1)],['캔에 든 물',...MODEL.oCold.map(f1)]].forEach((R,r)=>R.forEach((t,i)=>{const y=y0+r*rh,cwi=i?cw:c0;x.fillStyle=r?'#FFFFFF':'#E3EBF1';x.fillRect(X(i),y,cwi,rh);x.strokeStyle='#8E9BA7';x.lineWidth=3;x.strokeRect(X(i),y,cwi,rh);x.fillStyle=!r||!i?'#1B2430':r===1?'#B0362A':'#1C5F96';x.font='800 '+(r&&i?70:56)+'px '+FF;x.fillText(t,X(i)+cwi/2,y+rh/2+3)}))});
   const tx=tex(c);tx.generateMipmaps=false;tx.minFilter=T.LinearFilter;M(q,new T.PlaneGeometry(W,Hh),std('#FFFFFF',{map:tx,roughness:.8,emissive:'#FFFFFF',emissiveMap:tx,emissiveIntensity:.28}),0,0,.0,1);[-2.4,2.4].forEach(x=>cane(g,[x,1.0,-.25],[x,0,-1.0],.06,wood('#B98752')));contact(g,0,-.2,8,2.2,.5);
   return{g,items:[],fit:()=>({x:0,y:1.75,z:0,w:3.6,h:1.55,pit:.06}),pose(s,p){const u=s.fx?ease(sm(p,0,.5)):1;q.scale.setScalar(.7+.3*u);q.position.y=1.75-(1-u)*.5}}};

  /* ── 안전 용품: 실험복과 안전 장갑 · 햇빛 보안경 ── */
  function wear(list,label,fitOn){const g=G(),bx=K.carton(g,label);const O=list.map(a=>{const q=G();q.add(a.o);g.add(q);const t=tag(g,a.n,a.x,a.tz||1.75,a.tw||1.5,-.8);return{q,t,a}});
   return{g,items:list.map(a=>({x:a.x,y:.2,z:.1,w:1.5,h:1.4,pit:a.pit||.85,n:a.n,bx:[2.3,.7,2.4,.3]})),noItems:s=>!s.on,fit:s=>s.on?fitOn:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},
    pose(s,p){const q=s.on?(s.fx?p:1):0;bx.visible=!s.on;O.forEach((o,i)=>{const u=sm(q,i*.36,i*.36+.55);o.q.visible=u>.02;o.t.visible=u>.3;o.q.position.set(o.a.x,(1-ease(u))*2.2,0);o.q.scale.setScalar(.6+.4*ease(u))})}}}
  const pair=(z)=>{const q=G();[1,-1].forEach(e=>{const h=K.glove(e);h.scale.setScalar(1.15);h.position.set(e*.52,.12,z);h.rotation.set(-HP,0,-e*.08);q.add(h)});return q};
  function shades(){const g=G(),fr=phy('#1B2026',{roughness:.28,clearcoat:.9}),ln=phy('#20262E',{roughness:.06,clearcoat:1,transparent:true,opacity:.9,envMapIntensity:1.6});
   [-1,1].forEach(s=>{const q=G();q.position.set(s*.56,0,0);q.rotation.y=s*.14;g.add(q);const a=rshape(.98,.68,.28),b=rshape(.84,.54,.22);a.holes.push(b);M(q,new T.ExtrudeGeometry(a,{depth:.07,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:20}),fr,0,0,-.03);M(q,new T.ShapeGeometry(rshape(.86,.56,.22),20),ln,0,0,.0,1);
    M(g,tube([[s*1.03,.14,-.06],[s*1.12,.15,-.35],[s*1.1,.13,-1.1],[s*1.05,-.02,-1.45],[s*1.03,-.22,-1.6]],.036),fr)});M(g,tube([[-.12,.08,.02],[0,.14,.06],[.12,.08,.02]],.045),fr);return g}
  MK.gear2=()=>{const c=K.foldCoat();c.scale.setScalar(1.15);return wear([{o:c,n:'실험복',x:-1.55},{o:pair(.35),n:'안전 장갑',x:1.65}],'실험 안전 용품',{x:0,y:.1,z:.3,w:3.4,h:1.95,pit:.78})};
  MK.gears=()=>{const s=shades(),q=G();q.add(s);s.scale.setScalar(1.35);s.position.set(0,.36,.35);s.rotation.x=.02;contact(q,0,-.5,3.6,2.8,.5);return wear([{o:q,n:'햇빛 보안경',x:0,tz:1.6,tw:1.7,pit:.4}],'햇빛 보안경',{x:0,y:.3,z:.1,w:2.8,h:1.5,pit:.42})};
  MK.gear=()=>K.gearScene(['실험복','보안경','안전 장갑']);

  /* ── 실험 3: 구리판과 열 변색 붙임딱지 ── 색은 판을 따라 잰 거리(LD·UD)와 원래 색 식으로 */
  const cof=(d,ff)=>d<=ff?mix(SCOLD,SHOT,Math.min(1,(ff-d+1)/2.2)):SCOLD;
  function heatTex(rows,D){const R=rows.length,Cn=rows[0].length,c=canvas(Cn,R,()=>{}),t=tex(c,{generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});let v=null;
   const near=(r,q)=>{if(rows[r][q]==='#')return D.d[r][q];let b=-1;for(const [a,e] of [[1,0],[-1,0],[0,-1],[1,-1],[-1,-1]]){const y=r+a,x=q+e;if(y>=0&&y<R&&x>=0&&rows[y][x]==='#')b=Math.max(b,D.d[y][x])}return b<0?999:b};
   const N=rows.map((w,r)=>[...w].map((_,q)=>near(r,q)));
   return{t,set(f){if(f===v)return;v=f;const x=c.getContext('2d');N.forEach((w,r)=>w.forEach((d,q)=>{x.fillStyle=cof(d,f);x.fillRect(q,r,1,1)}));t.needsUpdate=true}}}
  const stickM=t=>std('#FFFFFF',{map:t,roughness:.45,emissive:'#FFFFFF',emissiveMap:t,emissiveIntensity:.3,polygonOffset:true,polygonOffsetFactor:-2});
  const PW=.2,PL=30*PW,PD=.62;
  function longBar(){const g=G(),h=heatTex(LROWS,LD);M(g,rbox(PL+.08,.07,PD+.1,.03),cuM,0,0,0);const s=M(g,new T.PlaneGeometry(PL,PD),stickM(h.t),0,.076,0,1);s.rotation.x=-HP;s.receiveShadow=true;return{g,s,h}}
  function strips(n){const g=G(),m=std(SCOLD,{roughness:.45,emissive:SCOLD,emissiveIntensity:.3}),b=std('#F4F1E8',{roughness:.8});for(let i=0;i<n;i++){const q=G();q.position.set(i*.12,.01+i*.02,(i-(n-1)/2)*.85);q.rotation.y=(i%2?-.04:.05);M(q,box(3.2,.012,.66),b);M(q,box(3.1,.012,.56),m,0,.01,0);g.add(q)}return g}
  function flame(p,s){const g=G(),o=M(g,lat([[0,0],[.07,.03],[.115,.12],[.12,.2],[.09,.34],[.04,.47],[0,.56]],24),new T.MeshBasicMaterial({color:'#FF8A1F',transparent:true,opacity:.8,depthWrite:false,toneMapped:false}),0,0,0,1),i=M(g,lat([[0,.03],[.045,.07],[.06,.15],[.04,.27],[0,.38]],18),new T.MeshBasicMaterial({color:'#FFE978',transparent:true,opacity:.95,depthWrite:false,toneMapped:false}),0,0,0,1);o.renderOrder=6;i.renderOrder=7;const h=glow(g,'#FFA63C',0,.22,0,1.5,.55);g.scale.setScalar(s||1);p.add(g);return{g,flick(t){const k=1+Math.sin((t||0)/95)*.05+Math.sin((t||0)/41)*.03;o.scale.set(2-k,k,2-k);i.scale.set(1,k,1);o.rotation.z=Math.sin((t||0)/160)*.05;h.material.opacity=.5+.1*(k-1)*10}}}
  function candle(h){const g=G();M(g,lat([[0,.0],[.42,0],[.46,.04],[.46,.09],[.42,.07],[.2,.06],[0,.06]],40),steel);M(g,lat([[0,.06],[.16,.06],[.165,.1],[.165,h-.02],[.15,h],[.1,h-.03],[0,h-.04]],32),cream);const w=M(g,cyl(.014,.014,.13,8),std('#2A2320'),0,h+.03,0,1);w.rotation.z=.06;const f=flame(g);f.g.position.y=h+.06;contact(g,.02,.02,1.4,1.3,.5);g.sh=g.children[g.children.length-1];return{g,f}}
  /* 점화기: 원점은 불이 나오는 끝, 손잡이는 +x */
  function lighter(){const g=G(),b=phy('#3E6FB0',{roughness:.35,clearcoat:.5});const n=M(g,cyl(.045,.045,1.15,18),steel,.6,0,0);n.rotation.z=HP;const e=M(g,cyl(.06,.06,.1,18),dark,.05,0,0);e.rotation.z=HP;const s=ext(rshape(1.5,.3,.14),.2,.04);s.rotateX(HP);M(g,s,b,1.85,-.03,-.1);const q=M(g,box(.22,.14,.1),dark,1.5,-.2,0);q.rotation.z=.2;const f=flame(g,.45);f.g.position.set(-.03,.02,0);return{g,f}}
  /* 스탠드(기둥은 원점에서 -x 쪽), 집게가 (0, y, 0)을 잡음 */
  function standG(y){const g=G();M(g,rbox(1.5,.12,1.15,.1),phy('#4A545E',{roughness:.45,clearcoat:.3}),-.75,0,0);M(g,cyl(.055,.055,y+1.0,20),steel,-1.0,(y+1.0)/2+.05,0);const q=M(g,box(.26,.3,.3),phy('#3E6FB0',{roughness:.38,clearcoat:.4}),-1.0,y,0);const k=M(g,cyl(.06,.06,.3,16),dark,-1.0,y,.28);k.rotation.x=HP;const a=M(g,cyl(.05,.05,.8,16),steel,-.55,y,0);a.rotation.z=HP;
   [1,-1].forEach(s=>{const j=M(g,box(.5,.075,.5),phy('#3E6FB0',{roughness:.38,clearcoat:.4}),.0,y+.035+s*.085,0);M(g,box(.36,.03,.44),dark,.05,y+.035+s*.045,0,1)});contact(g,-.7,.02,2.5,2,.55);return g}
  MK.bar=()=>{const g=G(),B=longBar(),S=strips(2),L=G();g.add(B.g);B.h.set(-1);contact(g,0,.05,8,1.4,.5);g.add(S);S.position.set(-.1,0,1.75);const n1=tag(g,'긴 구리판',0,.72,1.4,-.8),n2=tag(g,'고온용 열 변색 붙임딱지',0,2.95,2.5,-.8);
   return{g,items:[],fit:s=>({x:0,y:.1,z:s.st?.4:1.0,w:3.8,h:s.st?1.55:1.95,pit:.7}),pose(s,p){const u=s.st?(s.fx?p:1):0;S.visible=n2.visible=u<.02;B.s.visible=u>.02;const q=sm(u,0,.95);B.s.scale.x=Math.max(.01,q);B.s.position.x=-PL/2*(1-q)}}};
  const BY3=1.72;
  MK.heat=()=>{const g=G(),B=longBar(),St=standG(BY3),cd=candle(1.05),lt=lighter();g.add(B.g,St,cd.g,lt.g);const X=PL/2-PW/2,bsh=contact(g,0,0,8,1.6,.3);
   return{g,items:[],live:s=>!!s.lit,fit:s=>({x:-.05,y:1.22,z:0,w:4.35,h:1.62,pit:.44}),
    pose(s,p,t){const u=s.on?(s.mv==='clamp'?p:1):0,a=sm(u,0,.55),c=sm(u,.5,.95);B.g.position.set(LP(.55,0,a),LP(.02,BY3,a),LP(.55,0,a));St.position.set(-PL/2+.08,0,0);hop(cd.g,[2.0,0,-1.1],[X,0,0],c,0);
     B.h.set(LP(s.a==null?-1:s.a,s.b==null?-1:s.b,s.fx&&s.b>s.a?p:1));const lg=s.mv==='light',on=s.lit&&(!lg||p>.5);cd.f.g.visible=!!on;cd.f.flick(t);const e=lg?sm(p,0,.35)-sm(p,.68,1):0;lt.g.position.set(LP(-.4,X+.08,e),LP(.17,1.17,e),LP(1.5,.18,e));lt.g.rotation.z=-.42*e;lt.g.rotation.y=LP(.12,-.15,e);lt.f.g.visible=lg&&p>.2&&p<.7;lt.f.flick(t)}}};
  /* ㄷ자 구리판: 칸 .25, 위에서 보면 오른쪽이 트임 */
  const UC=.25,UX=c=>(c-10)*UC,UZ=r=>(r-6)*UC;
  function uShape(e){const s=new T.Shape(),P=[[0,0],[20,0],[20,3],[3,3],[3,9],[20,9],[20,12],[0,12]].map(a=>[UX(a[0]),-UZ(a[1])]),O=[[-1,1],[1,1],[1,-1],[1,-1],[1,1],[1,1],[1,-1],[-1,-1]];P.forEach((a,i)=>s[i?'lineTo':'moveTo'](a[0]+O[i][0]*e,a[1]+O[i][1]*e));s.closePath();return s}
  function uBar(){const g=G(),h=heatTex(UROWS,UD);M(g,ext(uShape(.04),.07,.012),cuM);const q=new T.ShapeGeometry(uShape(0)),P=q.attributes.position,uv=q.attributes.uv;for(let i=0;i<P.count;i++)uv.setXY(i,P.getX(i)/(20*UC)+.5,P.getY(i)/(12*UC)+.5);const s=M(g,q,stickM(h.t),0,.076,0,1);s.rotation.x=-HP;s.receiveShadow=true;return{g,s,h}}
  MK.uheat=()=>{const g=G(),B=uBar(),Y=1.5,St=standG(Y),cd=candle(.83),lt=lighter(),hx=UX(19.5),hz=UZ(1.5);B.g.position.y=Y;St.position.set(UX(0)+.12,0,0);cd.g.position.set(hx+.1,0,hz+.1);g.add(B.g,St,cd.g,lt.g);contact(g,0,.2,7,4.4,.35);
   const T1=ftag(g,'가열할 끝',UX(20)+.85,Y+.2,hz-.1,1.3),T2=ftag(g,'끊어진 곳',UX(12.5),Y-.2,UZ(6),1.35),T3=ftag(g,'㉤',UX(20)+.42,Y+.1,UZ(10.5),.5);
   return{g,items:[],live:s=>!!s.lit,fit:()=>({x:.05,y:1.2,z:.05,w:3.9,h:1.62,pit:.86}),
    pose(s,p,t){B.s.visible=true;B.h.set(LP(s.a,s.b,s.fx&&s.b>s.a?p:1));const lg=s.mv==='light',on=s.lit&&(!lg||p>.5);cd.f.g.visible=!!on;cd.f.flick(t);const e=lg?sm(p,0,.35)-sm(p,.68,1):0;lt.g.visible=lg;lt.g.position.set(hx+.18+(1-e)*1.6,.98,hz+.25+(1-e)*.6);lt.g.rotation.set(0,-.35,-.25);lt.f.g.visible=lg&&p>.2&&p<.7;lt.f.flick(t);
     [T1,T2,T3].forEach(q=>q.visible=!s.nl);if(!s.nl)setTag(T1.t,on?'촛불로 가열':'가열할 끝')}}};

  /* ── 실험 4: 사각 통과 잉크 ── */
  const KW=5.2,KH=2.1,KD=1.7,KY=.86,WY=KY+.05+(KH-.05)*.75;
  function plCup(){const g=G(),h=.8;M(g,lat([[0,0],[.38,0],[.4,.03],[.52,h-.02],[.55,h]],40),clearP,0,0,0,1).renderOrder=3;[[.535,h,.018],[.385,.02,.018],[.43,.24,.008],[.46,.42,.008]].forEach(a=>{const t=M(g,tor(a[0],a[2]),clearE,0,a[1],0,1);t.rotation.x=HP});return g}
  function fillCup(cold){const g=plCup(),m=water(.8,cold?'#6DBBEB':'#F0705A'),k=M(g,lat([[0,.03],[.37,.03],[.49,.64],[0,.64]],36),m,0,0,0,1);k.renderOrder=2;contact(g,.03,.02,1.6,1.5,.5);return g}
  function tankG(){const g=G(),pl=phy('#DCEBF3',{transparent:true,opacity:.2,roughness:.05,clearcoat:1,depthWrite:false,envMapIntensity:1.3}),t=.05,rm=phy('#C9DCE7',{roughness:.12,transparent:true,opacity:.75,clearcoat:1});
   M(g,box(KW,t,KD),pl,0,t/2,0,1).renderOrder=2;[[0,-KD/2,KW,t],[0,KD/2,KW,t],[-KW/2,0,t,KD],[KW/2,0,t,KD]].forEach((a,i)=>{M(g,box(a[2],KH,a[3]),pl,a[0],KH/2,a[1],1).renderOrder=i===1?8:2});
   [[0,KD/2,KW+.1,.1],[0,-KD/2,KW+.1,.1],[KW/2,0,.1,KD],[-KW/2,0,.1,KD]].forEach(a=>{M(g,box(a[2],.06,a[3]),rm,a[0],KH,a[1],1).renderOrder=9;M(g,box(a[2],.05,a[3]*.9),rm,a[0],.02,a[1],1).renderOrder=9});[-1,1].forEach(a=>[-1,1].forEach(b=>M(g,box(.055,KH,.055),rm,a*KW/2,KH/2,b*KD/2,1).renderOrder=9));
   const w=G();g.add(w);w.position.y=t;const wm=water(.34,'#8CCBEA'),wb=M(w,box(KW-.08,1,KD-.08),wm,0,.5,0,1);wb.renderOrder=3;const s=M(w,new T.PlaneGeometry(KW-.08,KD-.08),phy('#CDEBF8',{transparent:true,opacity:.4,roughness:.05,clearcoat:1,depthWrite:false}),0,1.001,0,1);s.rotation.x=-HP;s.renderOrder=4;const ln=M(g,box(KW-.06,.022,.02),phy('#4E9CCB',{transparent:true,opacity:.85}),0,0,KD/2-.01,1);ln.renderOrder=9;
   return{g,lv(u){w.visible=ln.visible=u>.01;const h=(KH-t)*.75*u;w.scale.y=Math.max(.01,h);ln.position.y=t+h}}}
  /* 물속으로 퍼지는 잉크: 길(paths)을 따라 놓인 부드러운 점들. set(f): 길의 어디까지 왔는지(0~1) */
  function ink(p,col,paths,n,o){o=o||{};const c=new T.Color(col),pos=[],uv=[],ix=[],S=[],ca=[];const PT=paths.map(P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{c:new T.CatmullRomCurve3(P.map(a=>new T.Vector3(a[0],a[1],0)),false,'catmullrom',.35),L:L[L.length-1]}});
   for(let i=0;i<n;i++){const k=i%PT.length,s=(i+rnd(i,2))/n,q=PT[k].c.getPointAt(Math.min(1,s)),w=LP(o.w0||.05,o.w1||.13,s),r=LP(.15,.27,s)*(.8+rnd(i,9)*.5),x=q.x+(rnd(i,3)-.5)*2*w,y=Math.max(o.lo||-9,Math.min(o.hi||99,q.y+(rnd(i,5)-.5)*2*w)),z=(rnd(i,7)-.5)*.9;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(a=>{pos.push(x+a[0]*r,y+a[1]*r,z);uv.push((a[0]+1)/2,(a[1]+1)/2);ca.push(c.r,c.g,c.b,0)});const b=i*4;ix.push(b,b+1,b+2,b,b+2,b+3);S.push(s)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));const A=new T.Float32BufferAttribute(ca,4);g.setAttribute('color',A);g.setIndex(ix);const m=M(p,g,new T.MeshBasicMaterial({map:soft,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false}),0,0,0,1);m.renderOrder=5;
   return{m,set(f){m.visible=f>.002;if(!m.visible)return;S.forEach((s,i)=>{const a=cl((f-s)/.035)*LP(.62,.36,s)*(o.k||1);for(let j=0;j<4;j++)A.setW(i*4+j,a)});A.needsUpdate=true}}}
  const yb=.16,yt=(KH-.05)*.75-.12,xw=KW/2-.24;
  const side=s=>[[0,yb],[s*.02,yb+.55],[s*.03,yt-.3],[s*.28,yt-.02],[s*1.2,yt],[s*(xw-.35),yt-.03],[s*xw,yt-.32],[s*(xw+.02),yb+.4],[s*(xw-.25),yb+.06],[s*1.3,yb],[s*.25,yb+.02]];
  /* 길에서 원래 그림의 k=1(거의 위까지)·2(양쪽 벽)·3(벽 아래)·4(다시 가운데)에 해당하는 곳 */
  const IK=[0,.15,.52,1];
  MK.tank=()=>{const g=G(),fm=phy('#F2F8FB',{transparent:true,opacity:.42,roughness:.1,clearcoat:1,side:T.DoubleSide,depthWrite:false}),fl=[0,1].map(i=>{const q=G();const m=M(q,box(6.1,.014,2.2),fm,0,.01+i*.014,0,1);m.receiveShadow=true;[[0,1.1,6.1,.02],[0,-1.1,6.1,.02],[3.05,0,.02,2.2],[-3.05,0,.02,2.2]].forEach(a=>M(q,box(a[2],.016,a[3]),clearE,a[0],.012+i*.014,a[1],1));q.rotation.y=i?.012:-.008;g.add(q);return q}),CU=[0,1].map(()=>{const q=plCup();g.add(q);return q}),T0=tankG(),hot=fillCup(0),cold=fillCup(1),I=G();g.add(T0.g,hot,cold);T0.g.add(I);I.position.y=.05;
   const c1=ink(I,INK,[side(-1),side(1)],230,{lo:.1,hi:yt+.05}),blob=M(I,sph(.17,24),phy('#5E35A0',{transparent:true,opacity:.92,roughness:.4}),0,.07,0,1);blob.renderOrder=5;
   const r2=ink(I,'#E0342A',[[[-1.6,yb],[-1.62,yb+.6],[-1.58,yt-.25],[-1.2,yt],[-.2,yt],[.9,yt-.03]]],150,{lo:.1,hi:yt+.05,k:1.1}),p2=ink(I,INK,[[[1.6,yb-.02],[1.0,yb-.04],[0,yb-.05],[-1.05,yb-.04]]],110,{lo:.1,w1:.07,k:1.15}),bl=['#E0342A',INK].map((c,i)=>{const m=M(I,sph(.16,24),phy(c,{transparent:true,opacity:.92,roughness:.4}),i?1.6:-1.6,.07,0,1);m.renderOrder=5;return m});
   /* 스포이트: 원점은 끝 */
   const D=G();clear(D,lat([[.02,0],[.03,.02],[.045,.35],[.1,.55],[.1,1.85],[0,1.85]],24));const di=M(D,lat([[0,.02],[.03,.35],[.08,.56],[.08,1.0],[0,1.0]],20),phy('#5E35A0',{roughness:.3}),0,0,0,1);di.renderOrder=3;M(D,lat([[.115,1.78],[.13,1.82],[.13,1.95],[.17,2.05],[.2,2.3],[.17,2.6],[.08,2.72],[0,2.74]],28),redP);g.add(D);
   const st=[];for(let i=0;i<5;i++){const m=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,opacity:.22,depthWrite:false}));m.renderOrder=12;hot.add(m);st.push(m)}
   const ha=tag(g,'뜨거운 물',0,2.0,1.4,-.35),ca=tag(g,'차가운 물',1.6,2.0,1.4,-.35);contact(g,0,.05,8.4,3.4,.4);
   return{g,items:[],live:s=>s.hc===1,fit:s=>s.ph<2&&!s.tk?{x:.35,y:.5,z:.2,w:4.5,h:1.75,pit:.42}:s.tk||s.mv==='ink'||s.dr?{x:0,y:1.95,z:0,w:3.7,h:2.15,pit:.2}:{x:s.hc===1?.4:0,y:1.36,z:0,w:s.hc===1?4.2:3.6,h:1.78,pit:s.two?.13:.15},
    pose(s,p,t){const mv=s.mv||'',u=mv==='stand'?p:s.ph?1:0;CU.forEach((c,i)=>{const e=i?1:-1,q=sm(u,.15+i*.3,.55+i*.35);c.visible=!s.two;hop(c,[2.35+i*1.35,0,1.5],[e*1.95,.83,0],q,1.0);c.rotation.x=q>.5?Math.PI:q*2*Math.PI;if(q<1&&q>0)c.position.y+=.0;if(q<=0)c.position.y=0});
     /* 세 번째 컵(뜨거운 물을 담을 컵)은 받침대를 만들 때만 */
     hot.visible=!!(s.hc||s.two);cold.visible=ca.visible=!!s.two;ha.visible=hot.visible&&!s.nl;ca.visible=!!s.two;const h1=mv==='push'?sm(p,0,.8):s.hc===2?1:0;if(s.two){hot.position.set(-1.6,.03,0);cold.position.set(1.6,.03,0)}else if(h1<.5)hot.position.set(LP(3.6,0,h1*2),.03,LP(.2,1.9,h1*2));else hot.position.set(0,.03,LP(1.9,0,h1*2-1));ha.position.x=s.two?-1.6:hot.position.x;ha.position.z=Math.max(.95,hot.position.z+.75);if(s.two)ca.position.z=.95;
     st.forEach((m,i)=>{const v=((t||0)/2600+i*.2)%1;m.visible=s.hc===1;m.position.set((i%3-1)*.16,.75+v*.75,0);m.scale.set(.3+v*.4,.45+v*.4,1);m.material.opacity=.3*Math.sin(v*Math.PI)});
     const tk=s.ph===2||s.tk;T0.g.visible=!!tk;T0.g.position.y=mv==='water'?KY+(1-sm(p,0,.35))*.75:s.ph===2?KY:KY+.75;T0.lv(mv==='water'?sm(p,.38,1):s.ph===2?1:0);
     const drop=mv==='ink',ik=s.ik===0&&!s.two;blob.visible=ik&&(!drop||p>.5);const a=s.a||0,b=s.b||0,F=LP(IK[a],IK[b],s.fx&&b>a?p:1),bs=drop?sm(p,.5,.72):1;blob.scale.set(1.3*bs,.42*bs,1.1*bs);if(b>0&&!s.two){const w=1-.35*Math.min(1,F/.15);blob.scale.multiplyScalar(w);blob.material.opacity=.92-.3*Math.min(1,F/.15)}else blob.material.opacity=.92;
     c1.set(ik?F:0);bl.forEach(m=>{m.visible=!!s.two;m.scale.set(1.2,.42,1.05)});const G2=s.two?LP(s.a,s.b,s.fx?p:1):0;r2.set(G2);p2.set(G2);
     D.visible=!!s.dr||drop;const dn=drop?sm(p,.05,.42)-sm(p,.72,1):0;if(D.visible){D.position.set(LP(3.35,0,sm(dn,0,.4)),LP(.62,KY+.2,sm(dn,.4,1))+Math.sin(sm(dn,0,.4)*Math.PI/2)*2.0*(1-sm(dn,.4,1)),LP(.9,0,sm(dn,0,.4)));D.rotation.z=0;di.scale.y=drop&&p>.5?.55:1}}}};

  /* ── 실험 5: 구멍 뚫린 아크릴 통 ── */
  const AW=2.5,AH=3.4,AD=1.9,SX=.86,ST0=AH-.36,SB=.98;
  function acrylG(){const g=G(),t=.05,ma=phy('#D6EAF4',{transparent:true,opacity:.17,roughness:.04,clearcoat:1,depthWrite:false,envMapIntensity:1.4,side:T.DoubleSide}),wl=(w)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,AH);s.lineTo(-w/2,AH);s.closePath();const n=w>2?4:3;for(let i=0;i<n;i++){const h=new T.Path();h.absellipse((i-(n-1)/2)*w/(n+.2),.24,.1,.1,0,6.2832,true);s.holes.push(h)}return new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:20})};
   const gf=wl(AW),gs=wl(AD);[[0,-AD/2,0,gf,2],[0,AD/2-t,0,gf,8],[-AW/2,0,HP,gs,2],[AW/2-t,0,HP,gs,2]].forEach(a=>{const m=M(g,a[3],ma,a[0],0,a[1],1);m.rotation.y=a[2];m.renderOrder=a[4]});M(g,box(AW,t,AD),ma,0,AH-t/2,0,1).renderOrder=8;
   [-1,1].forEach(a=>[-1,1].forEach(b=>M(g,box(.05,AH,.05),clearE,a*(AW/2-.02),AH/2,b*(AD/2-.02),1).renderOrder=9));[[0,1],[AH,1]].forEach(a=>{[-1,1].forEach(b=>{M(g,box(AW,.045,.045),clearE,0,a[0],b*(AD/2-.02),1).renderOrder=9;M(g,box(.045,.045,AD),clearE,b*(AW/2-.02),a[0],0,1).renderOrder=9})});
   const rg=tor(.1,.012);[-1,1].forEach(b=>{for(let i=0;i<4;i++)M(g,rg,clearE,(i-1.5)*AW/4.2,.24,b*AD/2,1).renderOrder=9;for(let i=0;i<3;i++){const r=M(g,rg,clearE,b*AW/2,.24,(i-1)*AD/3.2,1);r.rotation.y=HP;r.renderOrder=9}});return g}
  /* 접은 붙임딱지: 윗면 하나와 양옆 다리, 벽에 붙인 끝. top 0~1, leg 0~1(다리에서 색이 변한 정도) */
  function foldS(){const g=G(),D=.8,c=canvas(4,128,()=>{}),t=tex(c,{generateMipmaps:false,minFilter:T.LinearFilter}),lm=stickM(t),tm=std(SCOLD,{roughness:.45,emissive:SCOLD,emissiveIntensity:.3}),cm=std(SCOLD,{roughness:.45,emissive:SCOLD,emissiveIntensity:.3});lm.side=T.DoubleSide;let v=-1;const top=M(g,box(SX*2+.06,.05,D),tm,0,ST0,0);
   [-1,1].forEach(s=>{M(g,box(.05,ST0-SB,D),[lm,lm,cm,cm,lm,lm],s*SX,(ST0+SB)/2,0);M(g,box(AW/2-SX-.05,.05,D),cm,s*(SX+(AW/2-SX)/2-.02),SB+.03,0)});
   return{g,set(a,l){const k=a+'|'+l;if(k===v)return;v=k;const q=mix(SCOLD,SHOT,a);tm.color.set(q);tm.emissive.set(q);const x=c.getContext('2d');for(let i=0;i<128;i++){x.fillStyle=mix(SCOLD,SHOT,l<=0?0:cl((l-(i+.5)/128)/.05+.0));x.fillRect(0,i,4,1)}t.needsUpdate=true}}}
  MK.acr=()=>{const g=G(),B=G(),A=acrylG(),F=foldS(),cd=candle(.78),lt=lighter(),S=strips(2),sh=contact(g,0,.02,3.9,3.1,.5);B.add(A);g.add(B,F.g,cd.g,lt.g,S);S.position.set(3.0,0,-.15);S.scale.setScalar(.62);const tn=tag(g,'고온용 열 변색 붙임딱지',3.05,1.3,2.2,-.6);
   return{g,items:[],live:s=>!!s.lit,fit:s=>!s.st||s.mv==='stick'?{x:.7,y:1.85,z:0,w:3.9,h:2.35,pit:.2}:s.off||s.mv==='place'?{x:.1,y:2.15,z:0,w:3.9,h:2.35,pit:.2}:{x:.4,y:1.72,z:0,w:3.3,h:2.05,pit:.16},
    pose(s,p,t){const mv=s.mv||'';let bx=0,by=0;const u=mv==='place'?p:s.off?0:1;if(u<1){bx=LP(-2.1,0,sm(u,.3,.7));by=LP(0,1.55,sm(u,0,.3))*(1-sm(u,.68,1));if(u<.68&&u>.3)by=1.55}
     if(mv==='stick'){by=1.75*(sm(p,.0,.25)-sm(p,.72,1))}B.position.set(bx,by,0);sh.position.x=bx;sh.material.opacity=.5*(1-cl(by/1.6)*.7);
     const q=mv==='stick'?p:1;F.g.visible=!!s.st&&q>.12;S.visible=tn.visible=!s.st||(mv==='stick'&&q<.12);if(mv==='stick'){F.g.position.set(LP(2.6,0,sm(q,.15,.5)),LP(-.9,0,sm(q,.4,.55)),0);F.g.position.y=q<.75?LP(-.9,0,sm(q,.3,.62)):0;F.g.scale.setScalar(LP(.6,1,sm(q,.1,.4)))}else{F.g.position.set(bx,by,0);F.g.scale.setScalar(1)}
     const a=s.a||0,b=s.b||0,T0=k=>k>=1?1:0,L0=k=>k>=2?.6:0,e=s.fx&&b>a?p:1;F.set(LP(T0(a),T0(b),e),LP(L0(a),L0(b),e));
     cd.g.visible=!!s.cd;cd.g.position.set(u<1&&s.off?0:0,0,0);const lg=mv==='light',on=s.lit&&(!lg||p>.5);cd.f.g.visible=!!on;cd.f.flick(t);lt.g.visible=!!s.lg||lg;const k=lg?sm(p,0,.35)-sm(p,.66,1):0;
     /* 점화기는 옆면의 구멍으로 넣음 */
     lt.g.position.set(LP(1.75,.06,k),LP(.17,.86,k),LP(.55,0,k));lt.g.rotation.z=-.485*k;lt.g.rotation.y=LP(.25,0,k);lt.f.g.visible=lg&&p>.25&&p<.68;lt.f.flick(t)}}};

  /* ── 실험 6: 운동장 ── */
  function outdoor(g,sand){const gr=std(sand||'#DCC290',{roughness:1}),sk=new T.MeshBasicMaterial({color:'#8FBCD8',toneMapped:false}),hd=std('#6F9C6B',{roughness:1});const f=M(g,new T.PlaneGeometry(60,30),gr,0,.012,-1,1);f.rotation.x=-HP;f.receiveShadow=true;M(g,new T.PlaneGeometry(90,26),sk,0,10,-9,1);for(let i=0;i<26;i++){const b=M(g,sph(.8,12),hd,-14+i*1.15,.35,-7.6+rnd(i,2)*.4,1);b.scale.set(1,.8+rnd(i,4)*.35,.7)}K.onTone(d=>{sk.color.set(d?'#456F8E':'#A9D3EC');gr.color.set(d?'#C9AF7E':'#E2CB9B')});return gr}
  function sheet0(p,P,c,o,y){const s=new T.Shape();P.forEach((a,i)=>s[i?'lineTo':'moveTo'](a[0],-a[1]));s.closePath();const m=M(p,new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,toneMapped:false}),0,y||.02,0,1);m.rotation.x=-HP;m.renderOrder=1;return m}
  function bplate(){const g=G(),bk=phy('#15181B',{roughness:.62,clearcoat:.12});const q=G();q.position.y=1.5;q.rotation.x=-.18;g.add(q);const m=M(q,slab(1.55,1.05,.06,.05,.012),bk);M(q,slab(.3,.2,.08,.04,.012),brown,0,-.5,-.05);cane(g,[0,.05,-.04],[0,1.1,-.04],.05,brown);M(g,rbox(1.0,.1,.72,.08),brown,0,0,-.04);const sh=contact(g,.05,.05,1.9,1.5,.45);return{g,m,sh}}
  const PA=[-3.25,-1.15],PBS=2.75;
  MK.yard=()=>{const g=G();outdoor(g);
   /* 그늘: 왼쪽 건물의 그림자 */
   sheet0(g,[[-30,-6.5],[-.5,-6.5],[1.1,8],[-30,8]],'#1D2A3C',.42);sheet0(g,[[-.5,-6.5],[30,-6.5],[30,8],[1.1,8]],'#FFE27A',.16,.021);
   const wl=std('#C9B7A2',{roughness:.95});M(g,box(4.6,7,2),wl,-6.7,3.5,-4.8,1);M(g,box(4.8,.2,2.2),std('#8E7D6A'),-6.7,.55,-4.8,1);for(let r=0;r<2;r++)for(let i=0;i<3;i++){M(g,box(.95,1.15,.1),std('#F3F0EA'),-8.2+i*1.45,1.75+r*1.9,-3.82,1);M(g,box(.8,1.0,.1),phy('#6E93AC',{roughness:.12,clearcoat:1}),-8.2+i*1.45,1.75+r*1.9,-3.79,1)}
   const A=bplate(),Bp=bplate(),u=gun(),L=laser(g),sw=stopwatch(),SW=G(),n=['판 ㄱ','판 ㄴ'].map(t=>ftag(g,t,0,2.4,0,1.5)),tz=[tag(g,'그늘',-4.35,1.25,1,-.5),tag(g,'햇빛이 비치는 곳',2.75,1.3,1.9,-.5)],AR=[0,1,2].map(i=>arrow(g,[PBS-1.75+i*.62,3.1-i*.1,-.5],[PBS-1.0+i*.62,2.3-i*.1,-.35],'#FFD23F',.055));
   SW.add(sw.g);SW.scale.setScalar(.6);SW.position.set(.75,0,-.5);u.g.scale.setScalar(.72);g.add(A.g,Bp.g,u.g,SW);[A,Bp].forEach(q=>q.m.castShadow=false);
   return{g,items:[],fit:s=>s.b||s.mv?{x:0,y:1.2,z:0,w:4.75,h:1.68,pit:.24}:{x:-1.2,y:1.3,z:0,w:4.3,h:1.6,pit:.24},
    pose(s,p){const w=s.mv==='move'?p:1,bx=s.b?LP(PA[1],PBS,sm(w,.1,.9)):PA[1];A.g.position.set(PA[0],0,0);Bp.g.position.set(bx,s.mv?Math.sin(sm(w,.05,.95)*Math.PI)*.5:0,0);Bp.sh.visible=!s.mv||w>.97;const X=[PA[0],bx];n.forEach((q,i)=>{q.visible=!s.nl;q.position.x=X[i]});tz.forEach((q,i)=>q.visible=!s.nl&&(i===0||!!s.b));AR.forEach(a=>a.visible=!!s.b&&(!s.mv||p>.85));
     n.forEach((q,i)=>{const r=s.rec&&s.rec[i];setTag(q.t,['판 ㄱ','판 ㄴ'][i]+(r?' '+r+' °C':''))});SW.visible=!!s.sw;if(s.sw)sw.face(s.sw);
     const t=s.t==null?-2:s.t;u.g.visible=t>-2;if(t>-2){const tx=t<0?-.6:X[t],a=t<0?[.75,.95,.9]:[tx+(t===1&&s.b?-.75:.75),.98,1.0],b=t<0?[-.6,1.1,-2]:[tx,1.5,.05];u.aim(a,b);u.set(s.val==null?null:s.fx&&p<.2?null:s.val,s.hot);const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();L.show(t>=0&&(!s.fx||p>.3),[a[0]-d.x*.1,a[1]+.03,a[2]-d.z*.1],b,s.fx?sm(p,.3,.42):null)}else L.show(0)}}};
  /* 여러 장소: 왼쪽 반은 그늘 */
  MK.spots=()=>{const g=G();outdoor(g);const X=[-4.15,0,4.15],W=3.7,T1=[[0,.93],[1,-.93]],TP=[[0,.2,.55],[0,.67,.72],[0,1.35,-.32]],ds=(p,w,h,x,y,z,rx)=>{const m=M(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:'#16202E',transparent:true,opacity:.46,depthWrite:false,toneMapped:false}),x,y,z,1);if(rx)m.rotation.x=rx;m.renderOrder=1;return m};
   /* 운동장 바닥 */
   const a=G();a.position.x=X[0];g.add(a);M(a,box(W,.14,2.7),std('#D8B67A',{roughness:1}),0,.07,0);const wh=std('#FFFFFF',{roughness:.8});M(a,box(W,.01,.09),wh,0,.146,-.75,1);for(let i=0;i<60;i++)M(a,sph(.03,6),std(i%2?'#B8935A':'#EAD3A4',{roughness:1}),(rnd(i,1)-.5)*W*.95,.15,(rnd(i,2)-.5)*2.5,1);ds(a,W/2,2.7,-W/4,.152,0,-HP);
   /* 계단 */
   const b=G();g.add(b);for(let i=0;i<4;i++){M(b,box(W,.32,.66*(4-i)),std(i%2?'#CDC3B2':'#DDD4C4',{roughness:.85}),0,.16+i*.32,1.35-.66*i-.33*(4-i));ds(b,W/2,.32,-W/4,.16+i*.32,1.352-.66*i);ds(b,W/2,.66,-W/4,.323+i*.32,1.35-.33-.66*i,-HP)}
   /* 건물 벽 */
   const c=G();c.position.x=X[2];g.add(c);const bt=tex(canvas(740,500,(x,w,h)=>{x.fillStyle='#D8CBB8';x.fillRect(0,0,w,h);const rh=h/10,bw=w/7;for(let r=0;r<10;r++)for(let i=-1;i<8;i++){x.fillStyle=['#B9694C','#C27556','#AF6045'][(r*3+i*5+15)%3];x.fillRect(i*bw+(r%2?bw/2:0)+4,r*rh+4,bw-8,rh-8)}}));M(c,box(W,2.5,.4),std('#C9BBA6',{roughness:.95}),0,1.25,-.6);M(c,new T.PlaneGeometry(W,2.5),std('#FFFFFF',{map:bt,roughness:.95}),0,1.25,-.395,1).receiveShadow=true;ds(c,W/2,2.5,-W/4,1.25,-.39);
   const Q=[],rm=new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.95,toneMapped:false}),rg=new T.RingGeometry(.25,.3,40);X.forEach((x,i)=>{Q.push([0,1].map(k=>{const px=x+(k?-.93:.93),q=TP[i],m=M(g,rg,rm,px,q[1]+(i===1?0:0),q[2],1);if(i===2)m.position.set(px,1.35,-.38);else{m.rotation.x=-HP;m.position.y=i?.66:.158;m.position.z=i?.36:.35}m.renderOrder=3;const P=[px,m.position.y,m.position.z];return{P,n:ftag(g,k?'그늘':'햇빛',px,P[1]+(i===2?-.52:.0),P[2]+(i===2?.02:.75),.8),v:ftag(g,MODEL.places[i][k+1]+' °C',px,P[1]+(i===2?.62:.62),P[2]-(i===2?0:.1),1.25)}}))});
   const u=gun(),L=laser(g);g.add(u.g);const PN=MODEL.places.map((p,i)=>ftag(g,p[0],X[i],0,i===2?.85:2.15,1.6));
   return{g,items:[],fit:s=>s.nr?{x:0,y:.9,z:.4,w:6.3,h:3,pit:.85}:{x:0,y:1.0,z:0,w:6.6,h:1.95,pit:.34},
    pose(s,p){PN.forEach((q,i)=>q.position.z=(i===2?.85:2.15)+(s.nr?.9:0));Q.forEach((R,i)=>R.forEach((q,k)=>{q.v.visible=!!s.on[i][k]}));u.g.visible=!!s.go;if(s.go){const b=Q[s.go[0]][s.go[1]].P,a=[b[0]*.86,1.15,3.2];u.aim(a,b);u.set(p<.55?'--.-':MODEL.places[s.go[0]][s.go[1]+1]);const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();L.show(p>.15,[a[0]-d.x*.1,a[1]+.0,a[2]-d.z*.1],b,sm(p,.15,.35))}else L.show(0)}}};
  /* 열 전구 */
  MK.lamp=()=>{const g=G(),P=[bplate(),bplate()],X=[-1.6,2.1];P.forEach((q,i)=>{q.g.position.x=X[i];g.add(q.g)});M(g,rbox(1.1,.12,.9,.1),dark,-3.6,0,-.2);cane(g,[-3.6,.1,-.2],[-3.6,3.0,-.2],.05,steel);M(g,tube([[-3.6,3.0,-.2],[-3.55,3.25,-.1],[-3.3,3.35,.1],[-3.0,3.2,.3]],.05),steel);
   const h=G();h.position.set(-2.95,3.1,.4);g.add(h);const d=new T.Vector3(-1.6+2.95,1.55-3.1,-.35).normalize();h.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d);const rm=phy('#D9DEE2',{metalness:.7,roughness:.3,side:T.DoubleSide});M(h,lat([[.14,.42],[.2,.3],[.34,.12],[.5,-.2],[.52,-.22]],40),rm);M(h,cyl(.15,.13,.24,28),dark,0,.5,0);const bm=phy('#C2452F',{roughness:.25,clearcoat:1,emissive:'#FF6A2A',emissiveIntensity:0});M(h,sph(.34,28),bm,0,-.06,0).scale.set(1,.85,1);const gl=glow(h,'#FF8A3C',0,-.25,0,1.9,.8);
   const cm=new T.MeshBasicMaterial({color:'#FFA85A',transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,toneMapped:false}),cn=M(h,new T.CylinderGeometry(.5,1.0,1.75,40,1,true),cm,0,-1.08,0,1);cn.renderOrder=8;
   const n=['빛이 비치는 판','빛이 비치지 않는 판'].map((t,i)=>tag(g,t,X[i],1.25,1.9,-.4)),v=[0,1].map(i=>ftag(g,'23.4 °C',X[i],.68,.42,1.15));contact(g,-3.5,-.1,2.2,2,.5);const wr=phy('#FF7A3C',{transparent:true,opacity:0});
   return{g,items:[],fit:()=>({x:-.55,y:1.75,z:0,w:4.2,h:2.0,pit:.2}),pose(s,p){const u=s.on?(s.fx?sm(p,.05,.3):1):0;bm.emissiveIntensity=u*1.6;gl.material.opacity=.8*u;cn.visible=u>.02;cm.opacity=.17*u;v.forEach((q,i)=>setTag(q.t,s.val[i]+' °C'))}}};

  /* ── 준비물 ── */
  const sc=(o,k,x,y,z)=>{o.scale.setScalar(k);o.position.set(x||0,y||0,z||0);return o};
  const pack=(p,q,f)=>{p.add(q);f&&f(q)};
  const layP=(p,x,k,rz)=>{const a=probe(1.5,{cap:1});a.set(null);const q=G();q.add(a.g);a.g.position.y=-1.35;q.scale.setScalar(k);q.rotation.x=-HP*.82;q.rotation.z=0;q.position.set(x,.2,.05);p.add(q);contact(p,x,.05,.95*k*1.6,2.2*k,.4)};
  const cupI=(c,o)=>p=>{const q=cup(c,o);p.add(sc(q,1.0))};
  const wcup=(c,steam)=>p=>{const q=cup(c,.75);p.add(sc(q,1.0));if(steam)[0,1,2].forEach(i=>{const m=new T.Sprite(new T.SpriteMaterial({map:soft,transparent:true,opacity:.34,depthWrite:false}));m.position.set((i-1)*.2,1.62+(i%2)*.14,0);m.scale.set(.32,.55,1);m.renderOrder=12;p.add(m)})};
  const ITEM={cupw:cupI('#A9DAF2',.55),cupj:cupI('#F5A047',.93),probe:p=>layP(p,0,.86),probe2:p=>{layP(p,-.55,.78);layP(p,.55,.78)},
   alc:p=>{const a=alcBoard();a.set(20);const q=G();q.add(a.g);a.g.position.y=-3.0;q.scale.setScalar(.46);q.rotation.x=-HP*.8;q.position.set(0,.42,.05);p.add(q);contact(p,0,.05,1.2,2.6,.45)},
   ir:p=>{const u=gun();u.set(null);u.g.rotation.set(0,.6,-HP);u.g.scale.setScalar(.85);u.g.position.set(.1,.3,-.8);p.add(u.g);contact(p,.15,.05,1.9,1.5,.5)},
   tube:p=>{const q=G(),t=tubeG(),l=lidG();l.position.y=TH;q.add(t,l);p.add(sc(q,.6));contact(p,.02,.02,2.3,2.2,.55)},can:p=>{const c=canG();c.s.visible=false;p.add(sc(c.g,.78));contact(p,.02,.02,1.2,1.1,.55)},
   warm:wcup('#F39A85',1),hot:wcup('#F07A62',1),coldw:wcup('#7FC2EC'),water:cupI('#A9DAF2',.55),watch:p=>{const s=stopwatch();s.face(0);p.add(sc(s.g,.42));contact(p,0,0,1,.8,.4)},
   gear:p=>{const c=K.foldCoat();p.add(sc(c,.72,-.35,0,-.15));const e=K.goggles();p.add(sc(e,.62,.62,.3,-.5));e.rotation.x=-.2;const h=K.glove(1);p.add(sc(h,.7,.68,.09,.55));h.rotation.set(-HP,0,-.2)},
   gear2:p=>{const c=K.foldCoat();p.add(sc(c,.74,-.35,0,-.05));[0,1].forEach(i=>{const h=K.glove(i?-1:1);p.add(sc(h,.7,.55+i*.32,.09+i*.05,.3-i*.45));h.rotation.set(-HP,0,-.15)})},sung:p=>{const s=shades();p.add(sc(s,.86,0,.27,.4));contact(p,0,-.2,2.3,1.9,.4)},
   plate:p=>{const b=longBar();b.s.visible=false;p.add(sc(b.g,.36));b.g.scale.set(.36,.9,.75);contact(p,0,.03,2.8,.9,.45)},uplate:p=>{const b=uBar();b.s.visible=false;p.add(sc(b.g,.4));contact(p,0,.03,2.6,1.7,.4)},tsticker:p=>{const s=strips(2);p.add(sc(s,.62));contact(p,0,.03,2.7,1.5,.3)},
   stand:p=>{const s=standG(1.7);p.add(sc(s,.58,.35,0,0))},candle:p=>{const c=candle(1.15);c.f.g.visible=false;p.add(sc(c.g,1.05))},lighter:p=>{const l=lighter();l.f.g.visible=false;p.add(sc(l.g,.78,-1.0,.13,.35));l.g.rotation.y=.3;contact(p,.1,.1,2.4,.8,.4)},
   tank:p=>{const t=tankG();t.lv(0);p.add(sc(t.g,.4));contact(p,0,.02,2.9,1.2,.45)},cups3:p=>[[-.6,.1],[.62,.1],[0,-.5]].forEach(a=>{const c=plCup();p.add(sc(c,1,a[0],0,a[1]));contact(p,a[0]+.03,a[1],1.4,1.3,.35)}),film:p=>[0,1].forEach(i=>{const q=G(),m=phy('#F2F8FB',{transparent:true,opacity:.6,roughness:.1,clearcoat:1});M(q,box(1.9,.014,1.05),m);[[0,.52,1.9,.02],[0,-.52,1.9,.02],[.95,0,.02,1.05],[-.95,0,.02,1.05]].forEach(a=>M(q,box(a[2],.02,a[3]),clearE,a[0],.003,a[1],1));q.position.set(i*.12-.06,.02+i*.03,i*.3-.15);q.rotation.y=i?-.12:.1;p.add(q)}),
   dropper:p=>{const q=G();clear(q,lat([[.02,0],[.03,.02],[.045,.35],[.1,.55],[.1,1.85],[0,1.85]],24));M(q,lat([[.115,1.78],[.13,1.82],[.13,1.95],[.17,2.05],[.2,2.3],[.17,2.6],[.08,2.72],[0,2.74]],28),redP);q.scale.setScalar(.8);q.position.set(-1.05,.13,.25);q.rotation.z=-HP;q.rotation.y=.18;p.add(q);contact(p,0,.05,2.5,.8,.35)},
   ink:p=>{const b=phy('#4A2E86',{roughness:.12,clearcoat:1,transparent:true,opacity:.94});M(p,lat([[0,0],[.52,0],[.58,.06],[.58,.7],[.5,.86],[.27,.92],[.27,1.06],[0,1.06]],44),b);M(p,cyl(.33,.33,.3,36),dark,0,1.18,0);const l=M(p,new T.CylinderGeometry(.588,.588,.42,40,1,true,-.8,1.6),std('#FFFFFF',{roughness:.8,map:tex(canvas(256,128,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#4A2E86';x.font='800 66px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('잉크',w/2,h/2+4)}))}),0,.38,0,1);contact(p,.02,.02,1.8,1.7,.55)},
   acryl:p=>{const a=acrylG();p.add(sc(a,.46));contact(p,0,.02,1.7,1.4,.45)},black2:p=>[0,1].forEach(i=>{const m=M(p,rbox(1.35,.06,.95,.05),phy('#15181B',{roughness:.6,clearcoat:.15}),i*.4-.2,.01+i*.065,i*.5-.25);m.rotation.y=i?-.12:.1;contact(p,i*.4-.2,i*.5-.25,1.9,1.4,.3)})};
  return{MK,ITEM}}
 return{concl:1,live,home,intro,sheet,make}})();
