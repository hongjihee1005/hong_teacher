/* ───────── 입체 실험대: 물질의 연소 ─────────
   값·차례·판정은 data.js·app_body.js 그대로(SWM·flameS·e4Run·e5Run의 때), 물체의 모양과 움직임만 여기서 그림. 공용 틀은 common/kit3d.js(쓰는 법 common/KIT3D.md)
   초시계로 재는 동안은 그리는 순간의 시각(performance.now)으로 불꽃·철판·초시계 숫자를 구함 → 화면에서 불꽃이 꺼지는(붙는) 때와 판정하는 때가 같음 */
const LAB3=(function(){
 let LT=null;
 const cam=(x,y,w,pit,z)=>narrow()?{x,y,z:z||0,w:w*1.04,h:w*.3,pit}:{x:x+w*1.32,y,z:z||0,w:w*2.36,h:w*.3,pit};
 const B1=o=>Object.assign({k:'bal',m:'up',fill:[1,1],go:-1,a:0,b:0,fo:0,se:0,fx:''},o);
 const FI=(no,o)=>Object.assign({k:no===2?'candle':'lamp',lit:0,t:0,cap:no===3?'side':'',fx:''},o);
 const C4S=o=>Object.assign({k:'two',lit:0,bk:0,ml:0,ki:0,bx:0,out:[0,0],sw:null,fx:''},o);
 const H5=o=>Object.assign({k:'plate',put:0,lit:0,heat:0,hs:0,ws:0,sw:null,fx:''},o);
 const X6=o=>Object.assign({k:'gas',lit:0,out:0,box:0,pp:0,jar:0,lid:1,cl:0,dr:0,fx:''},o);
 const NR=()=>narrow()?1:0;
 function live(){const r=R(),s=curStep(),id=s.id,no=V().no,f=fid()||'';if(LT)LT.forEach(l=>{l.intensity=0});
  if(id==='tools')return{k:'tools'+no,on:r.done.tools||f==='tools'?1:0,fx:f};
  if(id==='gear')return{k:no===1?'gear1':no<4?'gear2':'gear4',on:has('gear')?1:0,fx:f};
  if(s.k==='concl')return[null,B1({a:1,b:1,fo:1,se:1,f:cam(0,2.1,3.7,.14)}),FI(2,{lit:1,t:1,f:cam(0,1.35,2.6,.12)}),FI(3,{lit:1,t:1,f:cam(-.4,1.35,2.7,.14)}),C4S({bk:1,ml:.5,ki:1,bx:1,out:[2,1],f:cam(-.55,1.4,4.3,.14)}),H5({put:1,lit:1,heat:1,hs:2,ws:2,f:cam(0,1.75,3.75,.24)}),X6({box:1,pp:2,dr:1,out:2,jar:1,jx:2.9,cl:.85,f:cam(.75,1.35,3.75,.12)})][no];
  return[null,L1,L2,L2,L4,L5,L6][no](s,id,r,f,no)}
 function L1(s,id,r,f){const T1=o=>B1(Object.assign({m:'table',fx:f},o));
  if(id==='balA')return T1({fill:[has('balA')?1:0,0],go:f==='balA'?0:-1,ds:0});
  if(id==='balB')return T1({fill:[1,has('balB')?1:0],go:f==='balB'?1:-1,ds:1});
  if(id==='cover')return has('cover')?B1({m:'droop',fx:f}):T1({});
  if(id==='pred')return B1({m:'droop',q:1});
  if(id==='stand'){const k=seqK('stand',['up','wt']);
   if(f==='up')return B1({a:0,b:.3,fo:1,se:1,fx:f});if(f==='wt')return B1({a:.3,b:1,fo:1,se:1,fx:f,head:'잠시 뒤'});
   return k>=2?B1({a:1,b:1,fo:1,se:1,head:'잠시 뒤'}):k>=1?B1({a:.3,b:.3,fo:1,se:1}):B1({m:'droop'})}
  if(id==='more')return{k:'petri',v:f==='mm'||r.seen.mm?1:0,fx:f};
  return T1({fill:[0,0]})}
 /* 불꽃을 옆에서 자세히 */
 const NEAR={2:{x:0,y:2.72,z:0,w:1.1,h:.62,pit:.04},3:{x:0,y:2.2,z:0,w:1.2,h:.74,pit:.04}};
 function L2(s,id,r,f,no){const F=o=>FI(no,Object.assign({fx:f},o));
  if(id==='exit')return{k:'exit',v:has('exit')?1:0,fx:f};
  if(id==='clear')return F({cap:no===3?'on':'',bn:has('clear')?0:1,out:f==='clear'?1:0});
  if(id==='place')return F({cap:has('place')?'side':'on',pl:has('place')?1:0});
  if(id==='pred')return F({q:1});
  if(id==='light')return F({lit:has('light')?1:0,lt:1});
  if(id==='look')return F(f==='zm'||r.seen.zm?{lit:1,go:1,f:NEAR[no]}:{lit:1});
  if(id==='feel'){const k=seqK('feel',['hp','dk']);return F({lit:1,go:1,th:k>=1?1:0,dk:k>=2?1:0})}
  if(id==='time')return F({lit:1,t:sn('tm')?1:0,head:sn('tm')?'시간이 지난 뒤':''});
  if(id==='off')return F(has('off')?{cap:'on',t:1,lit:f==='off'?1:0}:{lit:1,t:1});
  return F({cap:no===3&&!has('place')?'on':no===3?'side':''})}
 function L4(s,id,r,f){const F=o=>C4S(Object.assign({fx:f,nr:NR()},o));
  if(id==='light')return F({lit:has('light')?1:0,lt:1});
  if(id==='mix'){const k=seqK('mix',['hp','ki']);return F({lit:1,bk:1,ml:k>=1?.5:0,ki:k>=2?1:0,rg:1})}
  if(id==='pred')return F({lit:1,bk:1,ml:.5,ki:1,q:1});
  if(id==='cover'){const O={bk:1,ml:.5,ki:1};
   if(UI.run)return F(Object.assign(O,{lit:1,bx:1,run:{t0:UI.run.t0,stop:[0,1].map(i=>UI.run.stop[i]==null?null:UI.run.stop[i])}}));
   if(runDone())return F(Object.assign(O,{bx:1,out:[2,1],sw:swVals()}));
   return F(Object.assign(O,{lit:1,sw:missVals()}))}
  return F({})}
 function L5(s,id,r,f){const F=o=>H5(Object.assign({fx:f,nr:NR()},o));
  if(id==='put')return F({put:has('put')?1:0,tw:1,same:has('put')?1:0});
  if(id==='pred')return F({put:1,q:1});
  if(id==='heat'){const k=seqK('heat',['lt']);
   if(UI.run)return F({put:1,lit:1,run:{t0:UI.run.t0,stop:[0,1].map(i=>UI.run.stop[i]==null?null:UI.run.stop[i])}});
   if(runDone())return F({put:1,lit:1,heat:1,hs:2,ws:2,sw:swVals()});
   return F({put:1,lit:k>=1?1:0,lt:f==='lt'?1:0,sw:k>=1&&!f?missVals():[0,0]})}
  return F({})}
 function L6(s,id,r,f){const F=o=>X6(Object.assign({fx:f},o));
  if(id==='preCo')return{k:'drop',v:sn('wd')?1:0,fx:f};
  if(id==='preLi')return{k:'lime',v:sn('co')?1:0,fx:f};
  if(id==='pred')return F({box:1,jar:1,jx:2.9,q:1,nc:1,f:{x:.75,y:1.5,z:0,w:3.6,h:1.85,pit:.12}});
  if(id==='paper')return F({box:1,nc:1,pp:has('paper')?1:0,tw:1});
  if(id==='burnA'){const k=seqK('burnA',['la','ca','wa']);return F({pp:k>=3?2:1,lit:k>=1&&(k<3||f)?1:0,box:k>=2?1:0,pk:1,lt:k<1||f==='la'?1:0,out:k>=3?1:0,dr:k>=3?1:0,f:k>=3&&!f?{x:-.2,y:1.72,z:0,w:2.2,h:1.62,pit:.08}:undefined})}
  if(id==='lime')return F({jar:1,cx:1,lit:has('lime')?1:0,lid:has('lime')?0:1,lt:1});
  if(id==='burnB'){const k=seqK('burnB',['cb','cl','sh']);return F({jar:1,cx:1,lit:k<1||f==='cb'?1:0,box:k===1||f==='cb'?1:0,pk:k<2,lid:k>=2?1:0,out:k<1?0:k===1?1:2,cl:k>=3?.85:0,f:k>=3?{x:.5,y:.9,z:0,w:1.9,h:1.15,pit:.12}:undefined})}
  return F({box:1,pp:1})}
 const I=o=>Object.assign({ar:1.25},o);
 const home=no=>[null,B1({m:'droop',ar:2,f:{x:0,y:1.5,z:0,w:3.9,h:2.35,pit:.14}}),FI(2,{lt:1,ar:2,f:{x:1.4,y:1.25,z:0,w:4.2,h:2.35,pit:.16}}),FI(3,{lt:1,ar:2,f:{x:1.0,y:.95,z:0,w:3.6,h:1.8,pit:.2}}),C4S({bk:1,bx:1,ar:2,f:{x:-.55,y:1.35,z:0,w:4,h:2.75,pit:.14}}),H5({ar:2,f:{x:0,y:1.3,z:0,w:3.6,h:2.3,pit:.22}}),{k:'still6',ar:2}][no];
 const INTRO={
  '1balA':()=>I(B1({m:'table',go:0,ds:0,fill:[1,0],p:.34,fx:'balA',one:0,f:{x:-3.6,y:1.6,z:0,w:1.5,h:1.75,pit:.1}})),'1balB':()=>I(B1({m:'table',go:1,ds:1,fill:[1,1],p:.34,fx:'balB',one:1,f:{x:3.6,y:1.6,z:0,w:1.5,h:1.75,pit:.1}})),
  '1cover':()=>I(B1({m:'droop',f:{x:2.45,y:1.45,z:0,w:1.6,h:1.65,pit:.14}})),'1stand':()=>I(B1({f:{x:0,y:1.75,z:0,w:3.5,h:2.1,pit:.14}})),
  '2light':()=>I(FI(2,{lit:1,lt:1,hold:1,f:{x:.75,y:1.75,z:0,w:2,h:1.85,pit:.1}})),'2look':()=>I(FI(2,{lit:1,f:{x:0,y:2.5,z:0,w:1.2,h:.95,pit:.05}})),'2feel':()=>I(FI(2,{lit:1,th:2,f:{x:1.45,y:1.7,z:0,w:2.7,h:1.85,pit:.1}})),'2time':()=>I(FI(2,{lit:1,ck:1,f:{x:.9,y:1.65,z:0,w:2.2,h:1.85,pit:.1}})),
  '3place':()=>I(FI(3,{f:{x:-.55,y:1.0,z:0,w:2.0,h:1.35,pit:.2}})),'3light':()=>I(FI(3,{lit:1,lt:1,hold:1,f:{x:.7,y:1.5,z:0,w:2,h:1.7,pit:.12}})),'3feel':()=>I(FI(3,{lit:1,th:2,f:{x:1.4,y:1.5,z:0,w:2.7,h:1.75,pit:.12}})),'3time':()=>I(FI(3,{lit:1,ck:1,f:{x:.8,y:1.5,z:0,w:2.2,h:1.75,pit:.12}})),
  '4light':()=>I(C4S({lit:1,f:{x:-1,y:.95,z:0,w:1.95,h:1.3,pit:.14}})),'4mix':()=>I({k:'mix4'}),'4cover':()=>I(C4S({lit:1,bk:1,ml:.5,bx:1,f:{x:-.55,y:1.45,z:0,w:3.4,h:1.8,pit:.16}})),'4watch':()=>I(C4S({lit:1,bk:1,ml:.5,bx:1,sw:[0,0],nr:1,f:{x:-.55,y:.9,z:.8,w:3.5,h:2.5,pit:.34}})),
  '5put':()=>I(H5({put:1,tw:1,one:1,f:{x:-.7,y:2.35,z:0,w:2.2,h:1.7,pit:.3}})),'5same':()=>I(H5({put:1,same:1,f:{x:0,y:2.1,z:0,w:2.9,h:1.5,pit:.62}})),'5heat':()=>I(H5({put:1,lit:1,f:{x:0,y:1.45,z:0,w:2.9,h:1.8,pit:.22}})),'5watch':()=>I(H5({put:1,lit:1,sw:[0,0],nr:1,f:{x:0,y:1.0,z:.9,w:3.3,h:2.4,pit:.34}})),
  '6paper':()=>I(X6({box:1,nc:1,pp:1,tw:1,hold:1,f:{x:0,y:1.6,z:0,w:2.4,h:1.85,pit:.12}})),'6coverA':()=>I(X6({box:1,pp:1,lit:1,f:{x:0,y:1.5,z:0,w:2.3,h:1.75,pit:.12}})),'6lime':()=>I(X6({box:1,jar:1,cx:1,lid:0,lit:1,f:{x:.2,y:1.5,z:0,w:2.5,h:1.75,pit:.12}})),'6shake':()=>I({k:'lime',v:0,sk:1})};
 function sheet(no,cap){const S=(o,ar)=>Object.assign({ar:ar||2.4},o);
  if(no===1)return S(B1({a:1,b:1,fo:1,se:1,f:{x:0,y:2.05,z:0,w:4.2,h:2.25,pit:.1}}));
  if(no<4){if(/^불꽃/.test(cap))return S(FI(no,{lit:1,cap:'none',f:Object.assign({},NEAR[no],{h:.78,y:NEAR[no].y-.06})}),1.6);
   if(/종이/.test(cap))return S(FI(no,{lit:1,th:1,cap:'none',f:{x:1.7,y:no===2?1.6:1.4,z:0,w:2.6,h:1.75,pit:.1}}),1.6);return S(FI(no,{lit:1,t:1,cap:'none',f:{x:0,y:1.3,z:0,w:2,h:1.5,pit:.12}}),1.6)}
  if(no===4)return S(C4S(/두 촛불/.test(cap)?{bk:1,ml:.5,ki:1,bx:1,out:[2,1]}:{lit:1,bk:1,ml:.5,ki:1,bx:1,out:[1,0]}),2);
  if(no===5)return S(H5(/오래/.test(cap)?{put:1,lit:1,heat:1,hs:2,ws:2}:{put:1,lit:1,heat:1,hs:1,ws:1}),2);
  return /석회수/.test(cap)?S({k:'lime',v:1,bare:1,f:{x:0,y:.78,z:0,w:1.8,h:.98,pit:.1}},2):S(X6({box:1,pp:2,dr:1,out:1,f:{x:0,y:1.55,z:0,w:2.2,h:1.7,pit:.1}}),2)}

 function make(K){const{T,G,M,std,phy,tint,box,cyl,lat,tor,sph,rbox,ext,rshape,cane,tube,contact,tag,canvas,tex,decal,lcd,beaker,dish,arrow,wood,at,mixc,cl,ease,sm,rnd,lump,steel,dark,glass,glassIn,edge,rim,FF}=K;
  const HP=Math.PI/2,LP=(a,b,p)=>a+(b-a)*p,MK={},O3=new T.Object3D();
  const hop=(o,a,b,p,h)=>{const q=sm(p,0,1);o.position.set(LP(a[0],b[0],q),LP(a[1],b[1],q)+Math.sin(q*Math.PI)*(h==null?.9:h),LP(a[2],b[2],q))};
  const lay=(g,o,s,x,y,z,ry)=>{o.scale.setScalar(s);o.position.set(x||0,y||0,z||0);if(ry)o.rotation.y=ry;g.add(o);return o};
  /* 높이가 있는 곳의 이름표 */
  const ftag=(p,t,x,y,z,w,rx)=>{const q=G();q.position.set(x,y,z);p.add(q);tag(q,t,0,0,w,rx==null?-.1:rx);return q};
  const soft=tex(canvas(128,128,x=>{const q=x.createRadialGradient(64,64,2,64,64,63);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(.7,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)}));
  /* 물음표(예상) */
  const qT=tex(canvas(128,128,x=>{x.fillStyle='#FFFFFF';x.beginPath();x.arc(64,64,58,0,7);x.fill();x.strokeStyle='#1F8060';x.lineWidth=6;x.setLineDash([13,9]);x.beginPath();x.arc(64,64,54,0,7);x.stroke();x.fillStyle='#176048';x.font='800 84px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('?',64,70)}));
  const qMark=(p,x,y,z)=>{const m=new T.Sprite(new T.SpriteMaterial({map:qT,transparent:true,depthTest:false,toneMapped:false}));m.position.set(x,y,z||0);m.scale.setScalar(.74);m.renderOrder=30;p.add(m);return m};
  /* 확인 표시 */
  const okT=tex(canvas(128,128,x=>{x.fillStyle='#1F8060';x.beginPath();x.arc(64,64,58,0,7);x.fill();x.strokeStyle='#FFFFFF';x.lineWidth=13;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(36,66);x.lineTo(56,86);x.lineTo(94,44);x.stroke()}));
  const okMark=(p,x,y,z)=>{const m=new T.Sprite(new T.SpriteMaterial({map:okT,transparent:true,depthTest:false,toneMapped:false}));m.position.set(x,y,z);m.renderOrder=30;p.add(m);return m};

  /* ── 불꽃 ── 늘 카메라를 보는 판에 그리는 빛나는 반투명 물방울 모양. kind 0 양초(노란색·붉은색) · 1 알코올(푸른색, 끝이 붉은색) */
  const FVS='varying vec2 u;void main(){u=uv;vec3 o=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;float s=length(modelMatrix[1].xyz);vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);gl_Position=projectionMatrix*viewMatrix*vec4(o+(r*position.x+vec3(0.,position.y,0.))*s,1.);}';
  const FFS=['uniform float t;uniform float z;uniform float k;varying vec2 u;',
   'void main(){float y=u.y;if(y<=.002||y>=.998)discard;float x=(u.x-.5)*2.;',
   'x-=(sin(t*5.3+z+y*3.6)*.085+sin(t*9.7+z*2.3+y*6.5)*.04)*y*y*1.5;float br=1.+sin(t*7.9+z*3.)*.045;',
   'float w=(k<.5?1.52*pow(y,.5)*pow(1.-y,.95):1.62*pow(y,.42)*pow(1.-y,1.05))*br;float d=abs(x)/max(w,.001);if(d>1.)discard;vec3 c;float a;',
   'if(k<.5){float e=smoothstep(.42,1.,d);c=mix(vec3(1.,.86,.34),vec3(1.,.50,.10),e);',
   'c=mix(c,vec3(1.,.985,.86),(1.-smoothstep(.0,.72,d))*smoothstep(.2,.42,y)*(1.-smoothstep(.55,.86,y)));',
   'c=mix(c,vec3(.98,.36,.08),smoothstep(.68,1.,y)*.8);',
   'c=mix(c,vec3(.50,.25,.17),(1.-smoothstep(.0,.6,d))*(1.-smoothstep(.12,.33,y))*.62);',
   'float b=1.-smoothstep(.03,.2,y);c=mix(c,vec3(.24,.46,.95),b*.9);a=(1.-smoothstep(.7,1.,d))*mix(.97,.72,b);}',
   'else{float e=smoothstep(.45,.95,d);c=mix(vec3(.50,.72,1.),vec3(.25,.48,.98),e);',
   'float wi=1.62*pow(min(y/.62,1.),.42)*pow(max(1.-y/.62,0.),1.)*.56;float di=y<.62?abs(x)/max(wi,.001):9.;float n=1.-smoothstep(.7,1.02,di);c=mix(c,vec3(.13,.32,.86),n*.85);',
   'c=mix(c,vec3(.80,.92,1.),(1.-n)*(1.-e)*(1.-smoothstep(.3,.75,y))*.45);',
   'float h=smoothstep(.55,.92,y);c=mix(c,vec3(1.,.50,.24),h*.92);a=(1.-smoothstep(.72,1.,d))*(.66+.24*max(e,n))*mix(1.,.8,h);}',
   'gl_FragColor=vec4(c,a);}'].join('\n');
  const flG=new T.PlaneGeometry(.75,1);flG.translate(0,.5,0);let fz=0;
  function flame(p,kind){const g=G(),m=new T.Mesh(flG,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},z:{value:(fz+=1.7)},k:{value:kind}},vertexShader:FVS,fragmentShader:FFS}));m.frustumCulled=false;m.renderOrder=22;g.add(m);
   const h=new T.Sprite(new T.SpriteMaterial({map:soft,color:kind?'#5C8FE8':'#FF9E3D',transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));h.position.y=.42;h.scale.setScalar(2.1);h.renderOrder=21;g.add(h);p.add(g);const W=new T.Vector3();
   /* v 크기(0이면 꺼짐) · t 시각(ms) · li 불빛 번호 · gl 둘레 빛 세기 */
   return{g,set(v,t,li,gl){g.visible=v>.01;if(!g.visible)return;g.scale.setScalar(v);const q=RM?.9:(t||900)/1000,b=1+Math.sin(q*7.9)*.06+Math.sin(q*17)*.04;m.material.uniforms.t.value=q;h.material.opacity=(kind?.3:.42)*(gl||1)*b;h.scale.setScalar(2.1*(gl?1.5:1));
     if(li!=null&&LT[li]){g.updateWorldMatrix(true,false);W.setFromMatrixPosition(g.matrixWorld);LT[li].position.set(W.x,W.y+v*.55,W.z+.12);LT[li].color.set(kind?'#8FB4FF':'#FFAA55');LT[li].intensity=(kind?1.1:2.0)*b*Math.min(1,v*1.3)*(gl?1.5:1)}}}}
  LT=[0,1].map(()=>{const l=new T.PointLight('#FFAA55',0,7,2);K.sc.add(l);return l});
  /* 전등을 끈 교실: 불꽃 둘레만 남기고 어둡게 */
  function gloom(p){const m=new T.Mesh(new T.PlaneGeometry(90,60),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{a:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xy;vec4 c=viewMatrix*vec4((modelMatrix*vec4(0.,0.,0.,1.)).xyz,1.);gl_Position=projectionMatrix*(c+vec4(position.xy,0.,0.));}',
    fragmentShader:'uniform float a;varying vec2 q;void main(){float d=length(q*vec2(.82,1.));gl_FragColor=vec4(.02,.035,.075,a*mix(.12,.9,smoothstep(.35,3.6,d)));}'}));m.frustumCulled=false;m.renderOrder=20;p.add(m);return{m,set(v){m.visible=v>.01;m.material.uniforms.a.value=v}}}
  /* 꺼진 뒤 피어오르는 연기 */
  function smoke(p){const L=[];for(let i=0;i<9;i++){const s=new T.Sprite(new T.SpriteMaterial({map:soft,color:'#C3C9CE',transparent:true,depthWrite:false}));s.renderOrder=14;p.add(s);L.push(s)}
   return{at(x,y,z,k,t){L.forEach((s,i)=>{const u=((RM?900:t||900)*.00032+i/9)%1;s.visible=k>.02;s.position.set(x+Math.sin(u*6+1)*.09*(.3+u),y+u*.95,z);s.scale.set(.12+u*.3,.2+u*.36,1);s.material.opacity=k*.62*Math.pow(1-u,1.2)})}}}

  /* 액체 윗면: 비스듬히 보아도 액체 색으로 보이게 */
  const surf=(p,r,y,c,o)=>{const m=M(p,new T.CircleGeometry(r,48),std(c,{transparent:true,opacity:o||.85,roughness:.55,depthWrite:false}),0,y+.008,0,1);m.rotation.x=-HP;m.renderOrder=4;return m};

  /* ── 양초 ── r 굵기 · dishy 큰 촛대(아니면 작은 받침) */
  const waxT=tex(canvas(8,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#FFFFFF');g.addColorStop(.12,'#9A9A9A');g.addColorStop(.4,'#1C1C1C');g.addColorStop(1,'#000000');x.fillStyle=g;x.fillRect(0,0,w,h)})),brass=std('#D9AE5F',{metalness:1,roughness:.3}),dripM=phy('#F7E9C6',{roughness:.32,clearcoat:.6}),poolM=phy('#FFE9AE',{roughness:.05,clearcoat:1,transparent:true,opacity:.92}),wickM=std('#2A2320',{roughness:.95});
  function candle(r,dishy){const g=G(),wax=phy('#FBF2DC',{roughness:.42,clearcoat:.25,emissive:'#FFA64A',emissiveMap:waxT,emissiveIntensity:0}),B=dishy?.26:.12;
   if(dishy){M(g,lat([[0,.04],[.62,.04],[.8,.12],[.86,.2],[.9,.2],[.84,.08],[.66,0],[0,0]],56),brass);M(g,lat([[0,.05],[r+.02,.05],[r+.05,.09],[r+.03,.2],[r+.07,.4],[r+.04,.44],[r+.005,.4],[r+.005,B],[0,B]],40),brass);const h=M(g,tor(.17,.035),brass,-1.0,.2,0);h.rotation.y=0;contact(g,.05,.03,2.7,2.4,.6)}
   else{M(g,lat([[0,0],[.4,0],[.42,.03],[.42,.09],[.36,.12],[r+.05,.12],[r+.04,.2],[r+.01,.2],[r+.01,.12],[0,.12]],40),steel);contact(g,.03,.02,1.35,1.25,.55)}
   const b=M(g,cyl(r,r,1,40),wax,0,0,0),tp=G();g.add(tp);M(tp,lat([[0,-.035],[r*.62,-.03],[r*.86,.012],[r*.97,.018],[r,-.012],[r,-.05]],40),wax,0,0,0,1);
   const pl=M(tp,new T.CircleGeometry(r*.76,32),poolM,0,-.012,0,1);pl.rotation.x=-HP;
   M(tp,tube([[0,-.03,0],[.004,.06,0],[.02,.13,0],[.045,.165,0]],.016,10),wickM);const em=M(tp,sph(.02,10),new T.MeshBasicMaterial({color:'#FF5A1E',toneMapped:false}),.047,.166,0,1);
   /* 촛농: [둘레 각, 길이(원래 그림의 10+70d · 6+34d), 굵기] */
   const D=[[Math.PI*1.02,.12,.86,.062],[-.05,.07,.42,.055],[HP*.82,.1,.62,.058],[HP*1.32,.06,.3,.05],[Math.PI*1.6,.05,.5,.05]].map(a=>{const q=G();q.position.set(Math.cos(a[0])*(r-.012),0,Math.sin(a[0])*(r-.012));tp.add(q);const st=M(q,cyl(a[3]*.72,a[3]*.82,1,14),dripM),bb=M(q,sph(a[3],16),dripM);return{q,st,bb,a}});
   const pd=M(g,new T.CylinderGeometry(r+.12,r+.17,.035,36),dripM,0,(dishy?.44:.21),0),pd2=M(g,sph(.13,18),dripM,-r-.1,dishy?.17:.13,.1);pd2.scale.set(1.3,.35,1);const f=flame(g,0),sm0=smoke(g);
   return{g,B,top:h=>B+h,set(h,o,t){b.scale.y=h;b.position.y=B+h/2;tp.position.y=B+h;const d=o.drip||0,v=o.v||0;pl.visible=v>.01||d>0;em.visible=v>.01;wax.emissiveIntensity=v>.01?.55:0;
     D.forEach(({q,st,bb,a})=>{q.visible=d>.005;const L=a[1]+(a[2]-a[1])*d;st.scale.y=L;st.position.y=.01-L/2;bb.position.y=.01-L;bb.scale.set(1,1.35,1)});pd.visible=pd2.visible=d>.5;if(d>.5){const k=cl((d-.5)*2);pd.scale.set(.75+.25*k,1,.75+.25*k);pd2.scale.set(1.3*k,.35*k,k)}
     f.g.position.set(.02,B+h+.06,0);f.set(v*(o.fs||.8),t,o.li,o.gl);sm0.at(.045,B+h+.18,0,o.sm||0,t)}}}

  /* ── 알코올램프 ── */
  const LPR=[[.82,.02],[.9,.07],[.93,.26],[.9,.62],[.78,.95],[.55,1.2],[.34,1.34],[.29,1.42]],lampG=lat([[0,0],[.84,0],[.93,.05],[.965,.26],[.935,.63],[.81,.98],[.58,1.24],[.36,1.38],[.31,1.44],[.31,1.52]],64),alcM=tint('#A9D6EC',.62),porc=phy('#ECEFF1',{roughness:.35,clearcoat:.5}),cotton=std('#F3EBD6',{roughness:1});
  const capG=lat([[.4,0],[.42,.02],[.42,.12],[.385,.16],[.375,.5],[.34,.68],[.22,.79],[.09,.82],[.07,.85],[.11,.92],[.08,.98],[0,.99]],48);
  const cM=phy('#E6F2F8',{transparent:true,opacity:.34,roughness:.12,clearcoat:1,depthWrite:false,envMapIntensity:1.5});
  function lampCap(){const g=G();M(g,capG,glassIn,0,0,0,1).renderOrder=7;M(g,capG,cM,0,0,0,1).renderOrder=9;M(g,capG,edge,0,0,0,1).renderOrder=8;return g}
  function lamp(){const g=G(),q=G();let lv=-1;const L=M(g,new T.BufferGeometry(),alcM,0,0,0,1);L.renderOrder=3;const sf=M(g,tor(1,.013),phy('#5FA9CF',{transparent:true,opacity:.85}),0,0,0,1);sf.rotation.x=HP;sf.renderOrder=4;
   M(g,lampG,glassIn,0,0,0,1).renderOrder=2;M(g,lampG,glass,0,0,0,1).renderOrder=6;M(g,lampG,edge,0,0,0,1).renderOrder=5;
   M(g,lat([[.1,1.5],[.34,1.5],[.355,1.53],[.355,1.62],[.31,1.66],[.13,1.68],[.12,1.8],[.085,1.8]],40),porc);M(g,tube([[0,1.86,0],[.0,1.4,0],[.03,.9,.02],[-.04,.45,.05],[.22,.08,.1],[.45,.06,-.05]],.062,40),cotton,0,0,0,1);const wk=M(g,cyl(.07,.066,.13,18),wickM,0,1.86,0),wk2=M(g,cyl(.071,.067,.13,18),cotton,0,1.86,0);
   const f=flame(g,1);f.g.position.y=1.84;contact(g,.05,.03,3,2.7,.6);
   return{g,f,set(l,v,t,li,gl,burnt){if(Math.abs(l-lv)>.004){lv=l;const y=.03+l*.9;const P=[[0,.03]];LPR.forEach(a=>{if(a[1]<y-.01)P.push([a[0]*.985,Math.max(.03,a[1])])});let i=LPR.findIndex(a=>a[1]>=y);if(i<1)i=1;const a=LPR[i-1],b=LPR[i],r=LP(a[0],b[0],cl((y-a[1])/(b[1]-a[1])))*.985;P.push([r,y],[0,y]);L.geometry.dispose();L.geometry=lat(P,48);sf.position.y=y;sf.scale.set(r-.005,r-.005,1)}
     wk.visible=v>.01||burnt;wk2.visible=!wk.visible;f.set(v*.96,t,li,gl)}}}

  /* 점화기: 원점은 불이 나오는 끝, 손잡이는 +x */
  function lighter(){const g=G(),b=phy('#3E6FB0',{roughness:.35,clearcoat:.5});const n=M(g,cyl(.042,.05,1.25,18),steel,.66,0,0);n.rotation.z=HP;const e=M(g,cyl(.058,.058,.12,18),dark,.06,0,0);e.rotation.z=HP;const s=ext(rshape(1.55,.32,.15),.24,.04);s.rotateX(HP);M(g,s,b,2.0,-.03,-.12);const tr=M(g,rbox(.2,.12,.1,.03),dark,1.52,-.25,0);tr.rotation.z=.2;const lk=M(g,rbox(.24,.05,.12,.03),phy('#E8B23C',{roughness:.4}),1.75,.12,0);const f=flame(g,0);f.g.position.set(-.02,.02,0);return{g,f,sh:contact(g,1.4,.05,3,.7,.45)}}
  /* 점화기 놓기: e 0(실험대) → 1(심지). 심지 (x,y) */
  function useLighter(L,p,X,Y,on,t){const e=sm(p,0,.42)-sm(p,.68,1);L.g.position.set(LP(on[0],X+.1,e),LP(.2,Y,e)+Math.sin(e*Math.PI)*.15,LP(on[1],.06,e));L.g.rotation.z=.22*e;L.g.rotation.y=LP(-.12,0,e);L.sh.visible=e<.05;L.f.set(p>.14&&p<.74&&p<1?.3:0,t)}
  /* 핀셋: 원점은 집는 끝 */
  function tweez(w){const g=G();[-1,1].forEach(s=>{const c=tube([[s*(w||.05),0,0],[s*((w||.05)+.03),.22,0],[s*.2,1.1,0],[s*.13,1.75,0],[s*.03,2.05,0]],.035,30),m=M(g,c,steel);m.scale.z=1.9});M(g,rbox(.13,.3,.14,.04),steel,0,1.9,0);return g}
  /* 약숟가락: 원점은 우묵한 곳. fill(0~1) */
  const spS=phy('#C9D0D6',{metalness:1,roughness:.24,side:T.DoubleSide});
  function spoon(col){const g=G(),q=G();g.add(q);const b=M(q,new T.SphereGeometry(.27,30,14,0,6.2832,HP,HP),spS);b.scale.set(1.3,.42,.9);const s=new T.Shape();s.moveTo(.0,-.05);s.lineTo(1.5,-.085);s.quadraticCurveTo(1.62,0,1.5,.085);s.lineTo(0,.05);s.closePath();const h=M(q,ext(s,.04,.012),spS,.32,-.03,0);h.rotation.z=.12;const pw=M(q,lump(.3,.13,.2,.9,.05,3),std(col||'#FFFFFF',{roughness:1}),0,.02,0);return{g,q,fill(v){pw.visible=v>.03;pw.scale.setScalar(Math.max(.01,Math.cbrt(v)))}}}
  /* 떨어지는 알갱이. set(진행 0~1, x, 위, 아래, 폭) */
  function falls(p,n,r,mat){const I=new T.InstancedMesh(sph(r,8),mat,n);I.frustumCulled=false;p.add(I);return{I,set(k,x,y0,y1,w,z){I.visible=k>.01&&k<.99;if(!I.visible)return;for(let i=0;i<n;i++){const u=cl(k*1.7-rnd(i,3)*.7),v=u>0&&u<1;O3.position.set(x+(rnd(i,5)-.5)*w,y0+(y1-y0)*u*u,(z||0)+(rnd(i,7)-.5)*w);O3.scale.setScalar(v?.7+rnd(i,9)*.6:.0001);O3.updateMatrix();I.setMatrixAt(i,O3.matrix)}I.instanceMatrix.needsUpdate=true}}}
  /* 올라가는 기포(원기둥 반지름 R, 바닥 y0 ~ 물 높이 y1) + 물 위 거품 */
  const bubM=phy('#FFFFFF',{transparent:true,opacity:.78,roughness:.1,clearcoat:1,envMapIntensity:1.2});
  function bubbles(p,n,R,Rt,y0,y1,s,nf,fh){const I=new T.InstancedMesh(sph(1,10),bubM,n+nf);I.frustumCulled=false;I.renderOrder=5;p.add(I);return{set(k,t){I.visible=k>.02;if(!I.visible)return;const q=(RM?900:t||900)*.00055;for(let i=0;i<n+nf;i++){const a=i*2.39996,f=i>=n;let r,y,z;if(f){r=Math.sqrt((i-n+.5)/nf)*(Rt-.03);y=y1+rnd(i,4)*fh*k*(1.1-r/Rt*.6);z=s*(1.0+rnd(i,2)*1.1)*Math.min(1,k*1.6)*(1+.1*Math.sin(q*7+i))}else{const u=(q*(.7+rnd(i,6)*.7)+rnd(i,8))%1;r=Math.sqrt(rnd(i,1))*LP(R,Rt-.06,u);y=y0+(y1-y0)*u;z=s*(.45+u*.7)*(rnd(i,3)<k?1:.0001)}O3.position.set(Math.cos(a)*r,y,Math.sin(a)*r);O3.scale.setScalar(z);O3.updateMatrix();I.setMatrixAt(i,O3.matrix)}I.instanceMatrix.needsUpdate=true}}}

  /* ── 실험 1: 고무풍선(심줄을 따라 굵기를 준 자루) ── u 0 옆으로 늘어뜨림 ~ 1 세움 · inf 부푼 정도 */
  const herm=(P,s)=>{let i=0;while(i<P.length-2&&s>P[i+1][0])i++;const a=P[i],b=P[i+1],h=b[0]-a[0],u=(s-a[0])/h,m=(j)=>j<=0||j>=P.length-1?(j<=0?(P[1][1]-P[0][1])/(P[1][0]-P[0][0]):(P[j][1]-P[j-1][1])/(P[j][0]-P[j-1][0])):(P[j+1][1]-P[j-1][1])/(P[j+1][0]-P[j-1][0]),m0=m(i)*h,m1=m(i+1)*h;return(2*u*u*u-3*u*u+1)*a[1]+(u*u*u-2*u*u+u)*m0+(-2*u*u*u+3*u*u)*b[1]+(u*u*u-u*u)*m1};
  const NR0=30,NS=24,SS=[...Array(NR0+1)].map((_,i)=>Math.sin(i/NR0*HP)),RL=SS.map((s,i)=>i===NR0?0:herm([[0,.31],[.08,.275],[.22,.2],[.5,.25],[.74,.32],[.9,.27],[.97,.17],[1,.02]],s)),RI=SS.map((s,i)=>i===NR0?0:herm([[0,.31],[.06,.28],[.16,.42],[.4,.82],[.62,.93],[.82,.75],[.94,.42],[1,.03]],s));
  const BL0=1.3,BL1=2.05;
  function balloon(k,side){const g=G(),ge=new T.BufferGeometry(),P=new Float32Array((NR0+1)*(NS+1)*3),I=[];for(let i=0;i<NR0;i++)for(let j=0;j<NS;j++){const a=i*(NS+1)+j,b=a+NS+1;I.push(a,a+1,b,b,a+1,b+1)}ge.setAttribute('position',new T.BufferAttribute(P,3));ge.setIndex(I);
   const ma=phy(BCOL[k],{roughness:.34,clearcoat:.55,clearcoatRoughness:.25,transparent:true,opacity:.9,side:T.DoubleSide}),m=M(g,ge,ma);m.renderOrder=10;m.frustumCulled=false;const rg=M(g,tor(.315,.045),ma,0,.02,0);rg.rotation.x=HP;const pw=M(g,lump(.26,.17,.2,.85,.05,k+2),std('#FFFFFF',{roughness:1,emissive:'#FFFFFF',emissiveIntensity:.15}),0,0,0,1);let last='';
   return{g,set(u,inf,fill){const key=u.toFixed(3)+inf.toFixed(3)+fill;if(key===last)return;last=key;const L=LP(BL0,BL1,inf),fl=LP(.74,1,inf);let x=0,y=0,s0=0,px=0,py=0;for(let i=0;i<=NR0;i++){const s=SS[i],th=side*(1-u)*2.3*sm(s,.02,.62),ds=(s-s0)*L;x+=Math.sin(th)*ds;y+=Math.cos(th)*ds;s0=s;const r=LP(RL[i],RI[i],Math.pow(inf,.75)),nx=Math.cos(th),ny=-Math.sin(th);if(s<=.8){px=x;py=y}
      for(let j=0;j<=NS;j++){const a=j/NS*Math.PI*2-HP,c=Math.cos(a)*r,z=Math.sin(a)*r*LP(1,fl,sm(s,0,.2)),o=(i*(NS+1)+j)*3;P[o]=x+nx*c;P[o+1]=y+ny*c;P[o+2]=z}}
     ge.attributes.position.needsUpdate=true;ge.computeVertexNormals();const N=ge.attributes.normal;for(let i=0;i<=NR0;i++){const a=i*(NS+1),b=a+NS,nx=N.getX(a)+N.getX(b),ny=N.getY(a)+N.getY(b),nz=N.getZ(a)+N.getZ(b),q=Math.hypot(nx,ny,nz)||1;N.setXYZ(a,nx/q,ny/q,nz/q);N.setXYZ(b,nx/q,ny/q,nz/q)}
     pw.visible=fill>.03;pw.position.set(px,py,0);pw.rotation.z=-side*(1-u)*2.3;pw.scale.setScalar(Math.cbrt(Math.max(.001,fill)))}}}
  const FP=[[0,.02],[.86,.02],[.95,.07],[.965,.17],[.91,.33],[.33,1.45],[.275,1.6],[.27,2.0],[.32,2.07],[.325,2.14],[.29,2.15]],FH=2.15,VY=.72,vinM=tint('#F6DE93',.8);
  function flask(){const g=G(),b=lat(FP,64);const L=M(g,lat([[0,.05],[.85,.05],[.92,.09],[.93,.17],[.885,.32],[.68,VY],[0,VY]],56),vinM,0,0,0,1);L.renderOrder=3;surf(g,.675,VY,'#F3E4B2');const s=M(g,tor(.675,.014),phy('#D9B95E',{transparent:true,opacity:.8}),0,VY,0,1);s.rotation.x=HP;s.renderOrder=4;M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=8;M(g,b,edge,0,0,0,1).renderOrder=7;contact(g,.05,.03,3,2.7,.6);return g}
  function funnel(){const g=G(),m=phy('#E9EEF2',{roughness:.3,clearcoat:.5,transparent:true,opacity:.72,side:T.DoubleSide,depthWrite:false});M(g,lat([[.17,-.5],[.18,0],[.62,.52],[.66,.55],[.68,.55]],44),m,0,0,0,1).renderOrder=11;const r=M(g,tor(.67,.025),phy('#C6D0D8',{roughness:.3}),0,.55,0);r.rotation.x=HP;const e=M(g,tor(.175,.014),phy('#C6D0D8'),0,-.5,0,1);e.rotation.x=HP;return g}
  const heapM=[std('#FBF5E4',{roughness:1}),std('#FFFFFF',{roughness:1,emissive:'#FFFFFF',emissiveIntensity:.12})];
  function heapDish(k){const g=G(),w=phy('#DDE5EB',{roughness:.3,clearcoat:.7,side:T.DoubleSide});M(g,lat([[0,0],[.4,0],[.42,.04],[.78,.26],[.86,.34],[.83,.35],[.74,.27],[.4,.07],[0,.06]],48),w);const h=M(g,lump(.62,k?.24:.3,.62,.95,k?.015:.05,k+1),heapM[k],0,.2,0);contact(g,.03,.03,2.3,2.1,.5);return g}
  const X1=2.15,BXL=3.35;
  MK.bal=()=>{const g=G(),S=[0,1].map(k=>{const e=k?1:-1,F=flask(),B=balloon(k,e),fn=funnel(),sp=spoon(k?'#FFFFFF':'#FBF5E4'),ds=heapDish(k),fa=falls(g,34,.026,heapM[k]);F.position.x=e*X1;g.add(F,B.g,fn,sp.g,ds);ds.position.set(0,0,.35);const dt=tag(g,k?'탄산수소 나트륨':'밀가루',0,1.55,k?1.7:1.2),ft=tag(g,k?'㉯':'㉮',e*X1,1.35,.7),sh=contact(g,e*(BXL+.62),0,2.1,1,.45);
     const se=k?null:M(F,lump(.66,.1,.66,.95,.05,4),heapM[0],0,.09,0,1),bb=k?bubbles(F,46,.8,.66,.12,VY,.055,90,.2):null;return{e,F,B,fn,sp,ds,dt,ft,fa,se,bb,sh}}),Q=qMark(g,0,2.7);
   return{g,items:S.map((o,k)=>({x:o.e*X1,y:1.1,z:0,w:1.7,h:1.3,pit:.12,n:k?'㉯ 탄산수소 나트륨':'㉮ 밀가루',bx:[2,2.2,2,1.1]})),live:s=>!!s.fo,
    fit:s=>s.m==='table'?{x:0,y:1.3,z:0,w:4.95,h:1.8,pit:.17}:s.m==='droop'?{x:0,y:1.42,z:0,w:4,h:1.85,pit:.14}:{x:0,y:2.0,z:0,w:4,h:2.36,pit:.12},
    pose(s,p,t){Q.visible=!!s.q;S.forEach((o,k)=>{const e=o.e,go=s.go===k,q=o.B.g;o.ds.visible=o.dt.visible=s.ds===k&&!s.one&&s.one!==0;o.fn.visible=o.sp.g.visible=false;o.fa.I.visible=false;o.sh.visible=s.m==='table'&&!go;if(o.se)o.se.visible=false;if(o.bb)o.bb.set(0);
      if(s.m==='table'){let fl=s.fill[k];q.rotation.z=-e*HP;q.position.set(e*BXL,.27,0);
       if(go){/* 세워 들기 → 분말 깔때기 끼우기 → 두 숟가락 → 다시 눕히기 */const a=sm(p,0,.14)-sm(p,.86,1),c=[cl((p-.16)/.34),cl((p-.5)/.34)],w=p<.5?0:1,u=c[w];q.rotation.z=-e*LP(HP,Math.PI,a);q.position.set(e*(BXL+.25*a),LP(.27,1.98,a),0);o.fn.visible=a>.55;o.fn.position.set(q.position.x,2.12+(1-a)*1.6,0);
        const mv=sm(u,0,.34)-sm(u,.78,1),ti=sm(u,.36,.52)-sm(u,.66,.78);o.sp.g.visible=p>.12&&p<.88;const X=q.position.x-.02;o.sp.g.position.set(LP(e*.15,X-.12,mv),LP(.55,3.02,mv)+Math.sin(mv*Math.PI)*.2,LP(.35,0,mv));o.sp.g.rotation.y=e>0?0:0;o.sp.g.rotation.z=0;o.sp.q.rotation.z=ti*.8;o.sp.fill(u<.05?0:1-sm(u,.4,.62));
        o.fa.set(cl((u-.38)/.4),X-.2,2.95,2.05,.18);fl=(sm(c[0],.5,.75)+sm(c[1],.5,.75))/2;o.sh.visible=false}
       o.B.set(1,0,fl);return}
      q.rotation.z=0;let y=FH-.1,u=s.m==='droop'?0:1,inf=k?s.b:0,fl=1;
      if(s.fx==='cover'){const c=sm(p,k*.08,.8);q.position.set(LP(e*BXL,e*X1,c),LP(.27,y,sm(p,.02,.55))+Math.sin(c*Math.PI)*.75,0);q.rotation.z=-e*LP(HP,0,sm(p,.2,.75));o.B.set(1-sm(p,.1,.7),0,1);return}
      q.position.set(e*X1,y,0);
      if(s.m==='up'){fl=s.b>0||s.se?0:.0;let fo=s.fo,se=s.se;if(s.fx==='up'){u=ease(cl(p/.3));fl=1-sm(p,.26,.5);o.fa.set(cl((p-.24)/.46),e*X1,3.2,k?VY:.15,.3);fo=sm(p,.46,.75);se=sm(p,.5,.85);inf=k?LP(s.a,s.b,sm(p,.5,1)):0}else if(k)inf=LP(s.a,s.b,s.fx?sm(p,.06,.9):1);
       if(!s.se&&!s.fx)fl=1;if(o.se){o.se.visible=se>.02;o.se.scale.set(se,se,se)}if(o.bb)o.bb.set(fo,t)}
      o.B.set(u,inf,fl)})}}};
  /* 더 알아보기: 두 페트리 접시 */
  function dropper(col){const g=G();M(g,lat([[.0,.0],[.035,.0],[.05,.35],[.11,.5],[.11,1.5],[0,1.5]],24),tint(col,.92),0,0,0,1).renderOrder=3;const b=lat([[.045,0],[.065,.36],[.135,.52],[.135,1.75]],28);M(g,b,glass,0,0,0,1).renderOrder=6;M(g,b,edge,0,0,0,1).renderOrder=5;M(g,lat([[.12,1.68],[.18,1.7],[.18,1.8],[.16,1.86],[.21,2.05],[.2,2.35],[.1,2.5],[0,2.52]],28),phy('#D9543A',{roughness:.45,clearcoat:.3}));return g}
  const dropG=lat([[0,0],[.07,.03],[.095,.1],[.06,.2],[.015,.3],[0,.32]],18);
  MK.petri=()=>{const g=G(),A=['#C98B3A','#2B2F7A'],S=[0,1].map(k=>{const x=k?1.75:-1.75,D=dish({r:1.3,h:.3});D.g.position.x=x;g.add(D.g);const c=canvas(256,256,()=>{}),tx=tex(c),ge=lump(.85,.16,.85,.95,k?.05:.02,k+2),u=ge.attributes.uv,p=ge.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.8+.5,.5-p.getZ(i)/1.8);const ma=std('#FFFFFF',{map:tx,roughness:1});M(g,ge,ma,x,.12,0);let v=-1;
     const d=dropper('#C98B3A');g.add(d);const dp=M(g,dropG,phy('#C98B3A',{roughness:.05,clearcoat:1}),x,0,0);tag(g,k?'밀가루':'탄산수소 나트륨',x,1.85,1.8,-.7);
     return{x,d,dp,st(q){if(Math.abs(q-v)<.01)return;v=q;const z=c.getContext('2d');z.fillStyle=k?'#FBF6E8':'#FFFFFF';z.fillRect(0,0,256,256);if(q>.01){for(let i=0;i<9;i++){const a=i*2.4,r=i?26*q:0;z.globalAlpha=.55;z.fillStyle=k?mixc('#C98B3A',A[1],cl(q*1.8)):A[0];z.beginPath();z.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,(34+rnd(i,2)*16)*q,0,7);z.fill()}z.globalAlpha=1}tx.needsUpdate=true}}});
   return{g,items:S.map((o,k)=>({x:o.x,y:.15,z:0,w:1.5,h:1.2,pit:.72,n:k?'밀가루':'탄산수소 나트륨',bx:[2.6,.5,2.6,.2]})),fit:s=>s.fx?{x:0,y:.95,z:0,w:3.7,h:1.8,pit:.42}:{x:0,y:.12,z:.35,w:3.4,h:1.5,pit:.72},
    pose(s,p){S.forEach((o,k)=>{const a=.02+k*.36,q=s.fx?cl((p-a)/.5):1;const on=!!s.fx&&p<1;o.d.visible=on;const dn=sm(q,0,.22)-sm(q,.72,1);o.d.position.set(o.x+(1-dn)*.8,.95+(1-dn)*.75,0);o.d.rotation.z=-.1*(1-dn);const f=cl((q-.28)/.16);o.dp.visible=on&&f>0&&f<1;o.dp.position.y=LP(.9,.28,f*f);o.st(s.v?(s.fx?sm(q,.42,.95):1):0)})}}};

  /* ── 실험 2·3 ── */
  const TPP=[['c1',0,.2],['c2',.2,.42],['c3',.42,.62]];
  function heatPaper(){const g=G(),W=3.6,H=.46,c=canvas(512,64,()=>{}),tx=tex(c);let v=-1;const ma=std('#FFFFFF',{map:tx,roughness:.7,emissive:'#FFFFFF',emissiveMap:tx,emissiveIntensity:.28});const ed=std('#EDEFF1');M(g,box(W,H,.025),[ed,ed,ed,ed,ma,ma],W/2,0,0);
   /* 종이 끝을 세워 잡아 주는 받침 */
   const st=G();g.add(st);st.position.x=W-.12;return{g,st,W,base(y){while(st.children.length)st.remove(st.children[0]);M(st,rbox(.9,.14,.75,.08),wood('#C79A62'),0,-y,0);M(st,box(.14,y-.1,.12),wood('#B98A56'),0,-y/2+.02,-.09);M(st,rbox(.24,.56,.09,.03),dark,0,-.28,.07);M(st,rbox(.24,.56,.09,.03),dark,0,-.28,-.09);const q=contact(st,.03,.03,1.7,1.4,.5);q.position.y=-y+.006},
    set(h){if(Math.abs(h-v)<.01)return;v=h;const x=c.getContext('2d');x.fillStyle=TPC.cold;x.fillRect(0,0,512,64);if(h>.01){x.globalAlpha=h;const G0=x.createLinearGradient(0,0,512,0),e=.018;TPP.forEach(([k,a,b],i)=>{G0.addColorStop(a+(i?e:0),TPC[k]);G0.addColorStop(b-e,TPC[k])});G0.addColorStop(.62+e,TPC.cold);G0.addColorStop(1,TPC.cold);x.fillStyle=G0;x.fillRect(0,0,512,64);x.globalAlpha=1}tx.needsUpdate=true}}}
  function burnables(){const g=G();const pm=[std('#FFFFFF',{roughness:.95}),std('#F3EEE2',{roughness:.95})];for(let i=0;i<9;i++){const m=M(g,box(1.9,.022,1.35),pm[i%2],(rnd(i,1)-.5)*.12,.014+i*.024,(rnd(i,2)-.5)*.1);m.rotation.y=(rnd(i,4)-.5)*.16}
   const nb=G();M(nb,rbox(1.25,.05,1.6,.06),phy('#3F76C4',{roughness:.45,clearcoat:.3}),0,.2,0);M(nb,box(1.16,.17,1.5),std('#FBF8F0',{roughness:.95}),.02,.115,0);M(nb,rbox(1.25,.05,1.6,.06),phy('#3F76C4',{roughness:.45}),0,0,0);M(nb,box(.07,.24,1.55),phy('#2F5E9E',{roughness:.5}),-.6,.12,0);decal(nb,.7,.34,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.strokeStyle='#9DB4D4';x.lineWidth=8;[.36,.68].forEach(k=>{x.beginPath();x.moveTo(w*.12,h*k);x.lineTo(w*.88,h*k);x.stroke()})},.06,.256,-.3,{rx:-HP});nb.position.set(1.65,0,.1);nb.rotation.y=-.22;g.add(nb);
   const ti=M(g,lump(.42,.24,.36,.8,.16,5),pm[0],.2,.44,.1);contact(g,.7,.05,4.4,2.4,.55);return g}
  function clock(){const g=G();const b=M(g,cyl(.62,.62,.2,48),phy('#2F68B0',{roughness:.35,clearcoat:.6}),0,.72,0);b.rotation.x=HP;const c=canvas(256,256,x=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,256,256);x.strokeStyle='#2A3342';x.lineCap='round';for(let i=0;i<12;i++){const a=i*Math.PI/6;x.lineWidth=i%3?5:10;x.beginPath();x.moveTo(128+Math.cos(a)*108,128+Math.sin(a)*108);x.lineTo(128+Math.cos(a)*(i%3?98:88),128+Math.sin(a)*(i%3?98:88));x.stroke()}x.lineWidth=11;x.beginPath();x.moveTo(128,128);x.lineTo(128,48);x.stroke();x.lineWidth=14;x.beginPath();x.moveTo(128,128);x.lineTo(180,156);x.stroke();x.fillStyle='#2A3342';x.beginPath();x.arc(128,128,12,0,7);x.fill()});
   M(g,new T.CircleGeometry(.54,48),std('#FFFFFF',{map:tex(c),emissive:'#FFFFFF',emissiveMap:tex(c),emissiveIntensity:.25}),0,.72,.105,1);[-1,1].forEach(s=>cane(g,[s*.35,.24,0],[s*.45,0,0],.045,steel));contact(g,0,0,1.6,.8,.5);return g}
  const HC=[2.04,1.44];   /* 양초 길이: 처음 170 · 시간이 지난 뒤 120(원래 그림의 비율) */
  function fire(no){const g=G(),C=no===2?candle(.215,1):null,L=no===3?lamp():null,cp=L?lampCap():null,lt=lighter(),bn=burnables(),hp=heatPaper(),gl=gloom(g),ck=clock(),Q=qMark(g,1.75,2.4);const top0=no===2?.26+HC[0]+.06:1.84,FY=top0+.36;
   const lg=G();g.add(lg);if(C)lg.add(C.g);if(L)lg.add(L.g);if(cp)g.add(cp);g.add(lt.g,bn,hp.g,ck);hp.base(FY);ck.position.set(1.75,0,.1);ck.scale.setScalar(1.15);const bt=tag(g,'탈 수 있는 물체',3.1,1.15,1.8);
   const bk=G();M(bk,rbox(1.7,.16,1.25,.06),phy('#B5522F',{roughness:.5,clearcoat:.3}),0,0,0);M(bk,box(1.62,.11,1.2),std('#FBF8F0',{roughness:.95}),.05,.08,0);contact(bk,.05,.03,2.6,2,.5);bk.position.set(4.35,0,0);g.add(bk);const pt=tag(g,'옮기기 전',3.7,1.7,1.4);
   const csh=cp?contact(g,-1.85,.35,1.4,1.3,.45):null,rest=[-1.85,0,.35];
   return{g,items:[],live:s=>{if(s.go)s.t1=performance.now();/* 불꽃이 계속 흔들리는 것을 살펴보는 단계 */return !!s.lit},
    fit:s=>s.th?{x:1.35,y:no===2?1.75:1.5,z:0,w:3.3,h:no===2?1.9:1.7,pit:.1}:s.bn||s.out?{x:1.6,y:no===2?1.3:1.1,z:0,w:3.9,h:no===2?1.8:1.7,pit:.2}:no===3&&(s.pl===0||s.fx==='place')?{x:1.5,y:1.3,z:0,w:4,h:1.55,pit:.18}:s.lt?{x:1.35,y:no===2?1.7:1.5,z:0,w:3.6,h:no===2?1.85:1.7,pit:.13}:{x:s.q?.6:no===3?-.5:0,y:no===2?1.7:1.5,z:0,w:2.8,h:no===2?1.85:1.7,pit:.13},
    pose(s,p,t){let v=s.lit?1:0,T0=s.t?(s.fx==='tm'?sm(p,.06,.94):1):0;Q.visible=!!s.q;ck.visible=!!s.ck;
     lt.g.visible=!!s.lt;if(s.lt){const go=s.fx==='light';if(go)v=p>=.5?Math.min(1,.35+(p-.5)*3):0;if(s.hold){useLighter(lt,.5,0,top0+.1,[2.4,.7],t)}else useLighter(lt,go?p:1,0,top0+.1,[no===2?2.2:1.75,.7],t)}
     bn.visible=bt.visible=!!s.bn||!!s.out;if(s.out){const q=sm(p,.1,.85);bn.position.set(2.45+q*5.5,Math.sin(Math.min(1,q*2)*HP)*.12*(1-q),0);bt.visible=q<.05;if(p>=1)bn.visible=false}else bn.position.set(2.45,0,0);
     const dk=s.dk?(s.fx==='dk'?sm(p,0,.65):1):0;gl.set(dk);gl.m.position.set(0,FY,0);const gk=dk>.02?1+dk*.8:0;
     const thq=s.th?(s.fx==='hp'?p:1):0;hp.g.visible=thq>0;hp.g.position.set(LP(3.6,.38,sm(thq,0,.42)),FY,0);hp.set(s.th===2?0:sm(thq,.42,.96));
     if(C)C.set(LP(HC[0],HC[1],T0),{v,drip:s.lit?LP(.12,1,T0):s.t?1:0,li:0,gl:gk},t);
     bk.visible=pt.visible=false;
     if(L){let lv=LP(.8,.42,T0),x=0,y=0,rz=0,cm=s.cap==='on'?1:0,cs=1;
      if(s.pl===0||s.fx==='place'){const q=s.pl===0?0:sm(p,.02,.48);x=LP(3.55,0,q);y=LP(.1,0,q)+Math.sin(q*Math.PI)*.45;rz=LP(-.085,0,q);bk.visible=true;pt.visible=q<.02;cm=s.pl===0?1:1-sm(p,.55,.98)}
      if(s.fx==='off'){cm=sm(p,.0,.66);v=1-sm(p,.5,.64)}
      lg.position.set(x,y,0);lg.rotation.z=rz;L.set(lv,v,t,0,gk,s.t||s.lit);
      /* 뚜껑: 옆에 두기(0) ↔ 덮기(1). 옆에서 살며시 */
      cp.visible=s.cap!=='none';const on=[x,y+1.5,0];if(cm>=1){cp.position.set(on[0]+(rz?-.0:0),on[1],0);cp.rotation.z=rz;if(rz)cp.position.x=x+Math.sin(-rz)*1.5}else{const u=s.fx==='off'?cm:cm;const a=sm(u,0,.55),b=sm(u,.45,1);cp.position.set(LP(rest[0],on[0]-.42,a)+.42*b,LP(rest[1],on[1]+(s.fx==='off'?.45:.95),a)-(s.fx==='off'?.45:.95)*b,LP(rest[2],0,a));cp.rotation.z=(s.fx==='off'?.42:0)*(a-b)}
      csh.visible=cp.visible&&cm<.05}}}}
  MK.candle=()=>fire(2);MK.lamp=()=>fire(3);
  /* 비상구 · 소화기 · 모래 보관함 */
  MK.exit=()=>{const g=G(),wl=phy('#E7ECEF',{roughness:.8}),dr=phy('#7E9BB5',{roughness:.45,clearcoat:.2});const D=G();g.add(D);D.position.x=-3.3;M(D,box(1.95,2.65,.12),wl,0,1.325,-.1);M(D,box(1.5,2.4,.08),dr,0,1.2,0);[[0,1.62,1.1,.9],[0,.58,1.1,.72]].forEach(a=>M(D,box(a[2],a[3],.03),phy('#8FABC4',{roughness:.45}),a[0],a[1],.045));const h=M(D,cyl(.035,.035,.32,14),steel,.56,1.15,.13);h.rotation.z=HP;contact(D,0,.05,3,1.1,.5);
   const sg=M(D,box(1.7,.62,.14),phy('#178A4A',{roughness:.35,clearcoat:.4,emissive:'#178A4A',emissiveIntensity:.35}),0,3.02,0);decal(D,1.6,.54,(x,w,h2)=>{x.fillStyle='#FFFFFF';x.fillRect(w*.08,h2*.14,w*.2,h2*.72);x.fillStyle='#178A4A';x.fillRect(w*.115,h2*.24,w*.13,h2*.62);x.fillStyle='#FFFFFF';x.beginPath();x.arc(w*.222,h2*.56,w*.012,0,7);x.fill();x.strokeStyle='#FFFFFF';x.lineWidth=h2*.12;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(w*.88,h2*.5);x.lineTo(w*.42,h2*.5);x.moveTo(w*.54,h2*.24);x.lineTo(w*.42,h2*.5);x.lineTo(w*.54,h2*.76);x.stroke()},0,3.02,.075,{mat:{emissive:'#FFFFFF',emissiveIntensity:.15}});
   const E=G();g.add(E);const rd=phy('#CF2A22',{roughness:.28,clearcoat:.8});M(E,lat([[0,0],[.42,0],[.46,.05],[.46,1.62],[.4,1.84],[.2,1.98],[.15,2.02],[.15,2.12],[0,2.12]],48),rd);M(E,cyl(.12,.12,.2,20),steel,0,2.2,0);const l1=M(E,rbox(.62,.07,.16,.05),dark,.16,2.42,0);l1.rotation.z=.14;const l2=M(E,rbox(.56,.06,.16,.05),dark,.16,2.24,0);l2.rotation.z=-.05;const gg=M(E,cyl(.09,.09,.05,20),phy('#F7F9FA'),0,2.2,.13);gg.rotation.x=HP;M(E,tube([[-.1,2.2,0],[-.42,2.2,.05],[-.66,1.9,.1],[-.66,1.2,.12],[-.58,.7,.12]],.05,40),dark);const nz=M(E,cyl(.055,.11,.4,20),dark,-.565,.52,.12);nz.rotation.z=.1;M(E,new T.CylinderGeometry(.466,.466,.62,32,1,true,-.62,1.24),std('#FFFFFF',{map:tex(canvas(256,128,(x,w,h2)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h2);x.fillStyle='#CF2A22';x.fillRect(0,0,w,26);x.font='800 34px '+FF;x.textAlign='center';x.fillStyle='#CF2A22';x.fillText('소화기',w/2,66);x.fillStyle='#C9CFD4';x.fillRect(40,82,176,8);x.fillRect(40,100,176,8)})),roughness:.6}),0,1.05,0,1);contact(E,0,.03,1.7,1.6,.6);E.position.x=0;
   const S=G();g.add(S);S.position.x=3.2;const wd=wood('#D8B26C');M(S,box(2.2,1.15,1.35),wd,0,.6,0);[-.85,.85].forEach(x=>M(S,box(.12,1.12,.05),wood('#B98A4A'),x,.6,.69));const ld=M(S,rbox(2.4,.16,1.55,.06),wood('#C79A55'),0,1.18,0);M(S,rbox(.5,.08,.12,.04),steel,0,1.2,.8);decal(S,1.05,.52,(x,w,h2)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h2);x.fillStyle='#7A5A1C';x.font='800 '+h2*.62+'px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('모래',w/2,h2*.54)},0,.62,.69,{solid:1});contact(S,0,.05,3.6,2.4,.6);
   tag(g,'비상구',-3.3,1.4,1.2);tag(g,'소화기',0,1.4,1.2);tag(g,'모래 보관함',3.2,1.6,1.6);const K0=[okMark(g,-2.1,2.55,.4),okMark(g,.85,2.3,.4),okMark(g,4.35,1.75,.8)];
   return{g,items:[{x:-3.3,y:1.65,z:0,w:1.8,h:1.8,pit:.08,n:'비상구',bx:[2,3.3,.5,1.65]},{x:0,y:1.2,z:0,w:1.5,h:1.45,pit:.1,n:'소화기',bx:[1.4,2.5,1,1.25]},{x:3.2,y:.65,z:0,w:1.8,h:1.1,pit:.18,n:'모래 보관함',bx:[2.4,1.4,1.6,.7]}],fit:()=>({x:0,y:1.6,z:0,w:4.9,h:1.92,pit:.12}),pose(s,p){K0.forEach((m,i)=>{const u=s.v?(s.fx?sm(p,.12+i*.28,.3+i*.28):1):0;m.visible=u>.02;m.scale.setScalar(.62*(u+Math.sin(u*Math.PI)*.35))})}}};

  /* ── 아크릴 통(아래가 트인 상자) ── */
  /* 넓은 판은 가벼운 재질로(느린 기기에서도 초시계를 재는 동안 매끄럽게) */
  const acM=new T.MeshBasicMaterial({color:'#E3F1F8',transparent:true,opacity:.1,depthWrite:false,toneMapped:false}),acE=std('#D3E8F3',{transparent:true,opacity:.72,roughness:.12,envMapIntensity:1.3});
  function acryl(w,h,d){const g=G();M(g,box(w,h,.035),acM,0,h/2,-d/2,1).renderOrder=2;[-1,1].forEach(s=>M(g,box(.035,h,d),acM,s*w/2,h/2,0,1).renderOrder=3);M(g,box(w,.035,d),acM,0,h,0,1).renderOrder=4;M(g,box(w,h,.035),acM,0,h/2,d/2,1).renderOrder=15;
   const e=.05;[-1,1].forEach(a=>{[-1,1].forEach(b=>M(g,box(e,h,e),acE,a*w/2,h/2,b*d/2,1).renderOrder=16);[0,1].forEach(y=>{M(g,box(w,e,e),acE,0,y*h+(y?0:e/2),a*d/2,1).renderOrder=16;M(g,box(e,e,d),acE,a*w/2,y*h+(y?0:e/2),0,1).renderOrder=16})});
   const gl=M(g,new T.PlaneGeometry(.12,h*.55),new T.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:.2,depthWrite:false}),-w/2+.24,h*.62,d/2+.02,1);gl.renderOrder=17;const sh=contact(g,.05,.05,w*1.3,d*1.35,.3);return{g,sh}}
  /* ── 초시계 ── */
  function watch(t){const g=G(),q=G();g.add(q);q.position.set(0,.8,0);q.rotation.x=-.16;const bd=phy('#2D3843',{roughness:.35,clearcoat:.7}),s=ext(rshape(1.72,1.2,.4),.24,.06);s.rotateX(HP);M(q,s,bd,0,0,-.12);const s2=ext(rshape(1.56,1.04,.32),.05,.015);s2.rotateX(HP);M(q,s2,phy('#F3F5F7',{roughness:.4,clearcoat:.3}),0,0,.1);const l=lcd(q,1.34,.56,0,.1,.162);[[-.4,'#D9543A'],[.4,'#7F8C99']].forEach(a=>{const b=M(q,cyl(.1,.11,.08,24),phy(a[1],{roughness:.4,clearcoat:.5}),a[0],-.34,.17);b.rotation.x=HP});M(q,cyl(.11,.11,.16,24),steel,0,.67,0);[-1,1].forEach(k=>{const b=M(q,cyl(.07,.07,.14,18),steel,k*.52,.62,0);b.rotation.z=-k*.45});M(g,rbox(1.1,.16,.7,.1),dark,0,0,.0);contact(g,0,.05,2.3,1.5,.5);l.set('00.00','');const nt=t?ftag(g,t,0,-.02,.62,t.length>6?1.75:1.3,-.3):null;return{g,l,nt}}
  /* 시약병 · 아이오딘화 칼륨 병 */
  function reagent(){const g=G(),b=lat([[0,.02],[.42,.02],[.48,.07],[.48,1.1],[.42,1.27],[.2,1.4],[.2,1.56],[.23,1.6]],48);const L=M(g,lat([[0,.05],[.43,.05],[.445,.1],[.445,.9],[0,.9]],40),tint('#CBE6F3',.7),0,0,0,1);L.renderOrder=3;surf(L,.44,.9,'#D9EDF6');M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=6;M(g,b,edge,0,0,0,1).renderOrder=5;const c=M(g,cyl(.24,.24,.26,30),phy('#34495E',{roughness:.4,clearcoat:.4}),0,1.68,0);M(g,new T.CylinderGeometry(.487,.487,.5,30,1,true,-.7,1.4),std('#FFFFFF',{map:tex(canvas(256,128,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#2F68B0';x.fillRect(0,0,w,18);x.fillStyle='#1F2836';x.font='800 34px '+FF;x.textAlign='center';x.fillText('묽은',w/2,58);x.font='800 32px '+FF;x.fillText('과산화 수소수',w/2,100)})),roughness:.6}),0,.62,0,1).renderOrder=7;const sh=contact(g,.03,.02,1.6,1.5,.5);return{g,c,sh,L}}
  const kiM=std('#FFFFFF',{roughness:.7,emissive:'#FFFFFF',emissiveIntensity:.12});
  function kiJar(){const g=G(),b=lat([[0,.02],[.4,.02],[.45,.07],[.45,.72],[.38,.84],[.38,.92]],44);const h=M(g,lump(.4,.2,.4,.75,.05,3),kiM,0,.24,0,1);M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=6;M(g,b,edge,0,0,0,1).renderOrder=5;const c=M(g,cyl(.43,.43,.2,34),phy('#7F8C99',{roughness:.4,clearcoat:.4}),0,1.0,0);M(g,new T.CylinderGeometry(.457,.457,.34,30,1,true,-.75,1.5),std('#FFFFFF',{map:tex(canvas(256,80,(x,w,h)=>{x.fillStyle='#FFFFFF';x.fillRect(0,0,w,h);x.fillStyle='#1F2836';x.font='800 34px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('아이오딘화 칼륨',w/2,h*.54)})),roughness:.6}),0,.5,0,1).renderOrder=7;contact(g,.03,.02,1.5,1.4,.5);return{g,c}}
  const BR=.72,BH=1.8,hM=()=>tint('#CFE8F4',.66);
  function mixBeaker(p){const b=beaker({r:BR,h:BH,liq:hM(),fill:0,marks:['25','50','75','100']});p.add(b.g);const bb=bubbles(b.g,50,.6,.66,.12,.07+.5*BH*.88,.05,80,.16);return{g:b.g,level:b.level,bub:bb.set}}
  /* 약품 넣기(두 숟가락): u 0~1 */
  function twoSpoons(sp,fa,u,from,X,Y,y1){const w=u<.5?0:1,q=cl(u*2-w),mv=sm(q,0,.36)-sm(q,.78,1),ti=sm(q,.4,.56)-sm(q,.68,.8);sp.g.visible=u<.99;sp.g.position.set(LP(from[0],X+.1,mv),LP(from[1],Y,mv)+Math.sin(mv*Math.PI)*.5,LP(from[2],0,mv));sp.q.rotation.z=ti*.8;sp.fill(q<.05?0:1-sm(q,.42,.64));fa.set(cl((q-.42)/.36),X,Y-.05,y1,.22);return w}
  const DB4=[-2.18,1.06],BW=2.88,BH4=2.88,BD=2.3,CX4=[-2.18,.12],BK4X=1.5,CS=.875;
  MK.two=()=>{const g=G(),C=CX4.map(x=>{const c=candle(.2,0);c.g.position.x=x;g.add(c.g);return c}),B=mixBeaker(g),A=DB4.map(x=>{const a=acryl(BW,BH4,BD);a.g.position.x=x;g.add(a.g);return a}),lt=lighter(),rg=reagent(),kj=kiJar(),sp=spoon('#FFFFFF'),fa=falls(g,26,.03,kiM),W=['㉠ 초시계','㉡ 초시계'].map(t=>{const w=watch(t);g.add(w.g);return w}),Q=qMark(g,-1.05,2.75);B.g.position.x=BK4X;g.add(lt.g,rg.g,kj.g,sp.g);const stm=M(g,cyl(.045,.06,1,14),tint('#BFE1F1',.85),0,0,0,1);
   const n1=tag(g,'㉠ 양초만',DB4[0],1.75,1.4),n2=tag(g,'㉡ 양초와 비커',DB4[1],1.75,1.8),rt=tag(g,'묽은 과산화 수소수',3.35,1.15,1.6),kt=tag(g,'아이오딘화 칼륨',4.95,1.15,1.5),st=G();g.add(st);M(st,rbox(2.0,1.5,.9,.08),wood('#C79A62'),0,0,-.85);contact(st,0,-.7,3,1.8,.5);
   return{g,items:[],live:s=>!!s.lit||!!s.ki||s.out[1]===1||s.out[0]===1,
    fit:s=>s.sw||s.run?(s.nr?{x:-.55,y:.7,z:.8,w:3.45,h:2.75,pit:.4}:{x:.85,y:1.33,z:0,w:4.8,h:1.95,pit:.14}):s.rg?{x:1.1,y:1.5,z:0,w:4.75,h:1.68,pit:.16}:s.bx||s.bk?{x:-.55,y:1.25,z:0,w:3.6,h:1.95,pit:.14}:s.lt?{x:-.2,y:1.05,z:0,w:3.9,h:1.45,pit:.16}:{x:-.55,y:.75,z:0,w:3.6,h:1.6,pit:.16},
    pose(s,p,t){const rn=s.run,q=rn?(performance.now()-rn.t0)/1000:0,TT=SWM[4].T,TM=rn&&RM?undefined:t;Q.visible=!!s.q;
     /* 재는 동안: e4Run과 같은 때·같은 크기 */
     C.forEach((c,k)=>{let v=s.lit&&!s.out[k]?1:0,sk=s.out[k]===1?1:0;if(s.fx==='light'){const a=k?.66:.38;v=p>=a?Math.min(1,.35+(p-a)*4):0}if(rn){v=q<TT[k]?flameS(q,TT[k]):0;sk=v?0:k===0&&q>=TT[1]?0:Math.min(1,.4+(q-TT[k])*1.5)}c.set(CS,{v,drip:v||s.out[k]?.12:0,li:k,sm:sk},TM)});
     lt.g.visible=!!s.lt;if(s.lt){const go=s.fx==='light';if(!go)useLighter(lt,1,0,1,[1.1,.8],t);else{const e=sm(p,0,.3)-sm(p,.82,1),m=sm(p,.46,.64);lt.g.position.set(LP(1.1,LP(CX4[0],CX4[1],m)+.1,e),LP(.2,.12+CS+.18,e)+Math.sin(m*Math.PI)*.25,LP(.8,.06,e));lt.g.rotation.z=.22*e;lt.sh.visible=e<.05;lt.f.set(p>.1&&p<.86?.3:0,t)}}
     B.g.visible=!!s.bk;let ml=s.ml,bu=s.ki;const pr=s.fx==='hp',kk=s.fx==='ki';if(pr)ml*=sm(p,.32,.74);if(kk)bu=sm(p,.36,.72);B.level(ml);B.bub(bu,t);
     rg.g.visible=kj.g.visible=rt.visible=kt.visible=!!s.rg;stm.visible=false;sp.g.visible=false;fa.I.visible=false;
     if(s.rg){const a=pr?sm(p,.03,.27)-sm(p,.78,1):0;rg.g.position.set(LP(3.35,BK4X+1.55,a),2.2*a,0);rg.g.rotation.z=1.28*a;rg.c.visible=!pr;rg.sh.visible=a<.02;rg.L.visible=true;if(pr&&p>.27&&p<.76){const y1=.1+ml*BH*.88,y0=2.62;stm.visible=true;stm.scale.y=y0-y1;stm.position.set(BK4X-.02,(y0+y1)/2,0)}kj.g.position.x=4.95;kj.c.visible=!kk;if(kk)twoSpoons(sp,fa,cl(p/.94),[4.85,1.0,.05],BK4X,2.15,.95)}
     const dy=rn&&!RM&&q<.6?1.9*Math.pow(1-q/.6,2):0;A.forEach(a=>{a.g.visible=!!s.bx;a.g.position.y=dy;a.sh.visible=dy<.05});n1.visible=n2.visible=!s.lt&&!s.rg;
     const sw=!!(s.sw||rn);W.forEach((w,i)=>{w.g.visible=sw;if(!sw)return;if(s.nr){w.g.position.set(i?.8:-1.95,0,3.5);w.g.scale.setScalar(.98)}else{w.g.position.set(4.35,i?0:1.5,i?.3:-.85);w.g.scale.setScalar(1.0)}w.l.set(swTxt(rn?(rn.stop[i]!=null?rn.stop[i]:q):s.sw[i]),'')});st.visible=sw&&!s.nr;st.position.x=4.35;if(sw&&s.nr)n1.visible=n2.visible=false;rt.position.x=s.nr?3.0:3.35;kt.position.x=s.nr?4.35:4.95;kt.position.z=s.nr?3.1:1.15}}};
  MK.mix4=()=>{const g=G(),B=mixBeaker(g),r=reagent(),k=kiJar();r.g.position.x=1.55;k.g.position.x=-1.5;g.add(r.g,k.g);return{g,items:[],fit:()=>({x:.05,y:.95,z:0,w:2.35,h:1.3,pit:.2}),pose(){B.level(.5);B.bub(0)}}};

  /* ── 실험 5: 삼발이 · 철판 · 성냥 조각 ── */
  const PY=2.42,PX=[-1.65,1.65],ironM=std('#8C949B',{metalness:.85,roughness:.42}),legM=std('#4A525A',{metalness:.7,roughness:.45}),stk=wood('#E6C48C');
  function tripodG(){const g=G(),r=M(g,tor(1.25,.06),legM,0,PY-.08,0);r.rotation.x=HP;[HP,HP+2.094,HP+4.189].forEach(a=>cane(g,[Math.cos(a)*1.22,PY-.08,-Math.sin(a)*1.0],[Math.cos(a)*1.75,.03,-Math.sin(a)*1.45],.055,legM));return g}
  function plateG(){const g=G();M(g,rbox(5.1,.09,2.5,.06),ironM,0,PY,0);const c=canvas(256,128,x=>{const q=x.createRadialGradient(128,64,2,128,64,62);q.addColorStop(0,'rgba(255,196,96,1)');q.addColorStop(.28,'rgba(255,120,46,.9)');q.addColorStop(.62,'rgba(196,48,24,.5)');q.addColorStop(1,'rgba(120,24,16,0)');x.save();x.translate(128,64);x.scale(2,1);x.translate(-128,-64);x.fillStyle=q;x.fillRect(64,0,128,128);x.restore()}),H=M(g,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,toneMapped:false}),0,PY+.094,0,1),U=M(g,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,toneMapped:false,side:T.BackSide}),0,PY-.003,0,1);H.rotation.x=U.rotation.x=-HP;return{g,heat(h){H.visible=U.visible=h>.005;const w=.9+h*3.3;H.scale.set(w,w*.56,1);U.scale.set(w*.8,w*.5,1);H.material.opacity=.25+h*.55;U.material.opacity=.3+h*.5}}}
  const SK=.15;
  function mHead(){const g=G(),wd=std('#E6C48C',{map:stk.map,roughness:.7}),hd=std('#C5352A',{roughness:.75}),s=M(g,box(.52,SK,SK),wd,.2,SK/2,0),h=M(g,sph(.13,26),hd,-.13,.12,0);h.scale.set(1.5,.92,.95);const f=flame(g,0),k=smoke(g);contact(g,.05,0,1.05,.5,.4);return{g,set(st,t,v,li,b){hd.color.set(st>=2?'#241D1B':'#C5352A');wd.color.set(st>=2?'#4A3728':st===1?'#D9B47C':'#FFFFFF');f.g.position.set(-.13,.1,0);f.set(st===1?(v==null?1:v)*.8:0,t,li);k.at(-.13,.25,0,st===2?(b==null?1:b):0,t)}}}
  function mWood(){const g=G(),m=std('#FFFFFF',{map:stk.map,roughness:.75});M(g,box(.92,SK,SK),m,0,SK/2,0);const f=flame(g,0);contact(g,0,0,1.4,.5,.4);const A=new T.Color('#FFFFFF'),B=new T.Color('#7A5A3A'),D=new T.Color('#231B18');return{g,set(c,v,t,li){m.color.copy(A).lerp(B,cl(c*2)).lerp(D,cl(c*2-1));f.g.position.set(0,.1,0);f.set(v*.66,t,li)}}}
  MK.plate=()=>{const g=G(),TP=tripodG(),P=plateG(),L=lamp(),cp=lampCap(),lt=lighter(),H=mHead(),Wd=mWood(),tw=tweez(.09),W=['머리 부분 초시계','나무 부분 초시계'].map(t=>{const w=watch(t);g.add(w.g);return w}),Q=qMark(g,0,3.25);const LS=.74;g.add(TP,P.g,cp,H.g,Wd.g,tw,lt.g);const lq=G();lq.scale.setScalar(LS);lq.add(L.g);g.add(lq);contact(g,0,0,5.5,3.2,.3);
   const mk=decal(g,3.3,.4,(x,w,h)=>{x.strokeStyle='#FFFFFF';x.lineWidth=7;x.setLineDash([20,13]);x.beginPath();x.moveTo(w*.05,h/2);x.lineTo(w*.95,h/2);x.stroke();x.setLineDash([]);x.fillStyle='#FFFFFF';x.beginPath();x.arc(w/2,h/2,17,0,7);x.fill();x.fillStyle='#1F8060';x.beginPath();x.arc(w/2,h/2,11,0,7);x.fill();[[.05,1],[.95,-1]].forEach(a=>{x.fillStyle='#FFFFFF';x.beginPath();x.moveTo(w*a[0]-a[1]*8,h/2);x.lineTo(w*a[0]+a[1]*24,h/2-14);x.lineTo(w*a[0]+a[1]*24,h/2+14);x.fill()})},0,PY+.1,.62,{rx:-HP,mat:{emissive:'#FFFFFF',emissiveIntensity:.35}});mk.renderOrder=3;
   const n1=ftag(g,'머리 부분',PX[0],PY-.05,1.45,1.25),n2=ftag(g,'나무 부분',PX[1],PY-.05,1.45,1.25),n3=ftag(g,'같은 거리',0,PY-.05,1.45,1.25);
   return{g,items:[],live:s=>!!s.lit,
    fit:s=>s.sw||s.run?(s.nr?{x:0,y:1.0,z:.9,w:3.2,h:2.9,pit:.38}:{x:0,y:1.72,z:0,w:5.35,h:1.98,pit:.22}):s.tw&&!s.one&&(!s.put||s.fx)?{x:.7,y:1.5,z:0,w:5.7,h:2.15,pit:.3}:{x:0,y:s.put?1.72:1.5,z:0,w:s.put?3.6:4.4,h:s.put?1.85:2.05,pit:.24},
    pose(s,p,t){const rn=s.run,q=rn?(performance.now()-rn.t0)/1000:0,TT=SWM[5].T,TM=t;Q.visible=!!s.q;let heat=s.heat,hs=s.hs,ch=s.ws===2?1:s.ws===1?.5:0,wv=s.ws===2?1:0,hv=null,sb=null;
     /* 재는 동안: e5Run과 같은 때(불이 붙는 때 = SWM) */
     if(rn){heat=Math.min(1,.1+.9*q/8);hs=q<TT[0]?0:q<TT[0]+5?1:2;hv=hs===1?Math.min(1,.6+(q-TT[0])*2.5)*(q>TT[0]+4?1-.5*(q-TT[0]-4):1):1;sb=hs===2?Math.min(1,(q-TT[0]-5)*1.5+.3)*(q>TT[0]+10?.5:1):null;ch=q<TT[0]+2?0:.12+.88*cl((q-TT[0]-2)/(TT[1]-TT[0]-2));wv=q>=TT[1]?Math.min(1,.6+(q-TT[1])*2.5):0}
     P.heat(heat);H.set(hs,TM,hv,1,sb);Wd.set(ch,wv,TM,hs===1?null:1);
     /* 핀셋으로 하나씩 */
     const ds=[[-3.75,.0,.9],[3.4,.0,.9]],go=s.fx==='put',tg=[[PX[0],PY+.09,0],[PX[1],PY+.09,0]];[H.g,Wd.g].forEach((o,i)=>{o.visible=true;if(s.put&&!go)o.position.set(...tg[i]);else if(!go)o.position.set(...ds[i]);else hop(o,ds[i],tg[i],cl((p-.05-i*.47)/.36),.75)});if(s.one)Wd.g.visible=false;
     tw.visible=!!s.tw&&(!s.put||go||!!s.one);if(tw.visible){tw.rotation.set(0,0,0);if(s.one){tw.position.set(PX[0]+.2,PY+.17,0);tw.rotation.set(.12,HP*.0,-.38)}else if(!go||p>=1){tw.position.set(4.2,.1,1.0);tw.rotation.set(HP,HP*0,-1.35)}else{const i=p<.49?0:1,o=i?Wd.g:H.g,u=cl((p-.05-i*.47)/.36),up=cl((p-.41-i*.47)/.08),dn=cl((p-i*.47)/.05);tw.position.set(o.position.x+(i?0:.2),o.position.y+.1+(1-dn)*.8+up*.9,o.position.z);tw.rotation.set(.1,0,-.35)}}
     mk.visible=n3.visible=!!s.same&&!go;n1.visible=n2.visible=!!s.put&&!go&&!s.one;
     const li=s.fx==='lt';let v=s.lit?1:0;if(li)v=p>=.5?Math.min(1,.35+(p-.5)*3):0;L.set(.8,v,TM,0,0,s.lit);lt.g.visible=!!s.lt;if(s.lt)useLighter(lt,p,0,1.84*LS+.06,[2.7,1.6],t);
     const co=s.lit?(li?sm(p,0,.24):1):0;cp.scale.setScalar(LS);const a=sm(co,0,.5),b=sm(co,.4,1);cp.position.set(-1.05*b,LP(1.5*LS,2.0-.35,a)*(1-b)+0*b,.95*b);
     const sw=!!(s.sw||rn);W.forEach((w,i)=>{w.g.visible=sw;if(!sw)return;if(s.nr){w.g.position.set(i?1.45:-1.45,0,3.6);w.g.scale.setScalar(1.02)}else{w.g.position.set(i?4.35:-4.35,.35,.4);w.g.scale.setScalar(1.12)}w.l.set(swTxt(rn?(rn.stop[i]!=null?rn.stop[i]:q):s.sw[i]),'')})}}};

  /* ── 실험 6 ── */
  const coM=c=>std(c,{roughness:.95});
  function coStrip(w,h,tape){const g=G(),m=coM(COB);M(g,box(w,h,.012),m);if(tape){const q=M(g,box(w+.26,h*.17,.01),phy('#FFFFFF',{transparent:true,opacity:.42,roughness:.12,clearcoat:1}),0,h*.04,.014,1);q.renderOrder=6}const A=new T.Color(COB),B=new T.Color(COR);return{g,red(v){m.color.copy(A).lerp(B,v)}}}
  function jar(){const g=G(),b=lat([[0,.02],[.42,.02],[.47,.07],[.47,.98],[.42,1.1],[.33,1.16],[.33,1.3]],50),L=lat([[0,.05],[.42,.05],[.44,.1],[.44,.78],[0,.78]],44);const w=M(g,L,tint('#BFE0F0',.36),0,0,0,1);w.renderOrder=3;const c=M(g,L,phy('#EEECE2',{transparent:true,opacity:0,roughness:.6}),0,0,0,1);c.renderOrder=4;surf(g,.435,.78,'#A9CFE2',.38);const pt=new T.InstancedMesh(sph(.022,8),std('#FFFFFF',{roughness:1,emissive:'#FFFFFF',emissiveIntensity:.2}),46);for(let i=0;i<46;i++){const a=i*2.4,r=.4*Math.sqrt(rnd(i,2));O3.position.set(Math.cos(a)*r,.1+rnd(i,4)*.64,Math.sin(a)*r);O3.scale.setScalar(.6+rnd(i,5)*.9);O3.updateMatrix();pt.setMatrixAt(i,O3.matrix)}g.add(pt);
   const sf=M(g,tor(.44,.011),phy('#7DB4D2',{transparent:true,opacity:.8}),0,.78,0,1);sf.rotation.x=HP;sf.renderOrder=5;M(g,b,glassIn,0,0,0,1).renderOrder=2;M(g,b,glass,0,0,0,1).renderOrder=8;M(g,b,edge,0,0,0,1).renderOrder=7;const sh=contact(g,.03,.02,1.5,1.4,.5);
   return{g,sh,cloud(v){c.visible=v>.01;c.material.opacity=v;pt.visible=v>.12}}}
  function jarLid(){const g=G();M(g,lat([[.34,0],[.36,0],[.39,.02],[.39,.27],[.36,.3],[0,.3]],40),phy('#6E7B87',{roughness:.4,clearcoat:.5}));for(let i=0;i<20;i++){const a=i/20*6.283,m=M(g,box(.02,.22,.03),phy('#5C6873',{roughness:.5}),Math.sin(a)*.392,.14,Math.cos(a)*.392);m.rotation.y=a}return g}
  const dewM=phy('#F2FAFF',{roughness:.02,clearcoat:1,transparent:true,opacity:.88,envMapIntensity:1.7});
  const W6=3.75,H6=3,D6=2.3;
  MK.gas=()=>{const g=G(),C=candle(.2,0),A=acryl(W6,H6,D6),pp=coStrip(.42,1.0,1),J=jar(),ld=jarLid(),lt=lighter(),tw=tweez(.05),Q=qMark(g,-.05,2.2),lsh=contact(g,2.45,.75,1.2,1.1,.4);g.add(C.g,A.g,J.g,ld,lt.g,tw);A.g.add(pp.g);const PPX=-1.2,PPY=2.0,PZ=-D6/2+.04;
   const N=64,dw=new T.InstancedMesh(sph(1,12),dewM,N);dw.renderOrder=5;A.g.add(dw);const dew=v=>{dw.visible=v>.02;if(!dw.visible)return;for(let i=0;i<N;i++){let x=-.75+rnd(i,11)*2.45,y=H6-.18-rnd(i,13)*1.35,z=-D6/2+.03,sx=1,sz=.55;if(i%4===3){x=W6/2-.03;z=-D6/2+.2+rnd(i,3)*(D6-.4);sx=.55;sz=1}const r=(.028+rnd(i,4)*.036)*cl(v*2-rnd(i,6));O3.position.set(x,y,z);O3.scale.set(Math.max(.0001,r*sx),Math.max(.0001,r*1.25),Math.max(.0001,r*sz));O3.updateMatrix();dw.setMatrixAt(i,O3.matrix)}dw.instanceMatrix.needsUpdate=true};
   const n1=tag(g,'푸른색 염화 코발트 종이',4.15,1.3,1.9);n1.visible=false;
   return{g,items:[],live:s=>!!s.lit||s.out===1,
    fit:s=>s.pk||s.lt||s.tw?{x:s.tw?.9:s.cx?2:1.8,y:1.55,z:0,w:s.tw?3.4:s.cx?5.1:4.8,h:1.85,pit:.13}:{x:0,y:1.6,z:0,w:2.7,h:1.8,pit:.13},
    pose(s,p,t){const f=s.fx,X=s.cx?-1.1:0;Q.visible=!!s.q;C.g.visible=!s.nc;C.g.position.x=X;let v=s.lit?1:0,sk=s.out===1?1:0,dr=s.dr,pr=s.pp===2?1:0,cl0=s.cl,bx=s.box?1:0,by=0,op=1,lid=s.lid;
     if(f==='la'||f==='lime')v=p>=.44?Math.min(1,.35+(p-.44)*3):0;if(f==='wa'){v=1-sm(p,.39,.61);v=v<.03?0:Math.max(.3,v);sk=sm(p,.55,.75);dr=sm(p,.1,.62);pr=sm(p,.33,.83)}if(f==='cb'){v=1-sm(p,.61,.83);v=v<.03?0:Math.max(.3,v);sk=sm(p,.76,.92)}if(f==='cl')sk=1-sm(p,.1,.5);
     C.set(CS,{v,drip:v||s.out?.12:0,li:0,sm:sk},t);
     /* 아크릴 통: 옆(pk)에서 들어 올려 덮기 */
     const pk=[s.cx?5.05:4.35,0,0];let ax=0,ay=0,av=!!s.box;if(f==='ca'||f==='cb'){const q=f==='ca'?p:cl(p/.42);ax=LP(pk[0],0,sm(q,.12,.82));ay=Math.sin(sm(q,0,1)*Math.PI)*1.75;ay=sm(q,.0,.3)*2.0*(1-sm(q,.7,1))}else if(f==='cl'){av=true;const q=sm(p,0,.42);ay=q*2.0*(1-sm(p,.6,.85));ax=pk[0]*sm(p,.28,.7)}else if(!s.box&&(s.pk)){av=true;ax=pk[0]}
     A.g.visible=av;A.g.position.set(ax,ay,0);A.sh.visible=ay<.05;pp.g.visible=s.pp>0;pp.red(pr);pp.g.position.set(PPX,PPY,PZ);dew(dr);
     n1.visible=false;tw.visible=!!s.tw&&(!s.pp||f==='paper'||!!s.hold);if(s.tw&&(!s.pp||f==='paper')){pp.g.visible=true;n1.visible=!f;const q=f==='paper'?p:0,a=sm(q,.05,.62);pp.g.position.set(LP(4.0,PPX,a),LP(.62,PPY,sm(q,0,.45))-Math.sin(a*Math.PI)*.0,LP(.35,PZ,sm(q,.45,.68)));tw.position.set(pp.g.position.x+.1,pp.g.position.y+.36+sm(q,.78,.98)*.4,pp.g.position.z+.03+sm(q,.78,.98)*1.4);tw.rotation.set(.3,HP,0);tw.rotation.order='YXZ';tw.rotation.set(.0,.9,-.35)}else if(s.hold){tw.position.set(PPX+.1,PPY+.36,PZ+.05);tw.rotation.order='YXZ';tw.rotation.set(0,.9,-.35)}
     lt.g.visible=!!s.lt;if(s.lt)useLighter(lt,f==='la'||f==='lime'?p*.97:1,X,.12+CS+.16,[s.cx?3.1:.9,s.cx?.9:1.35],t);
     J.g.visible=ld.visible=!!s.jar;lsh.visible=false;if(s.jar){const JX=s.jx||.55;J.cloud(f==='sh'?s.cl*sm(p,.34,.95):cl0);let lo=lid?0:1;if(f==='lime')lo=sm(p,.5,.95);if(f==='cl')lo=1-sm(p,.55,.98);let jy=0,rz=0;if(f==='sh'&&p<.72){const u=p/.72;jy=.3*Math.sin(Math.min(1,u*6)*HP)*(1-sm(u,.88,1));rz=Math.sin(u*Math.PI*6)*.16*(1-sm(u,.9,1))}J.g.position.set(JX,jy,0);J.g.rotation.z=rz;J.sh.visible=jy<.03;
       const a=sm(lo,0,.45),b=sm(lo,.3,1),L0=[2.45,.0,.75];ld.position.set(LP(JX-Math.sin(rz)*1.13,L0[0],b),LP(1.13+jy,0,b)+Math.sin(b*Math.PI)*.55+a*.35*(1-b),LP(0,L0[2],b));ld.rotation.z=rz;lsh.visible=lo>.97}}}};
  /* 먼저 알아보기 1: 물 한 방울 */
  MK.drop=()=>{const g=G(),D=dish({r:1.75,h:.26});g.add(D.g);const c=canvas(256,240,()=>{}),tx=tex(c);let v=-1;const st=q=>{if(Math.abs(q-v)<.01)return;v=q;const x=c.getContext('2d');x.fillStyle=COB;x.fillRect(0,0,256,240);for(let i=0;i<900;i++){x.fillStyle='rgba(255,255,255,.05)';x.fillRect(rnd(i,1)*256,rnd(i,2)*240,2,2)}if(q>.01){const r=50*Math.min(1,.55+q*.45),a=x.createRadialGradient(128,120,r*.7,128,120,r*1.08);a.addColorStop(0,mixc(COB,COR,q));a.addColorStop(.8,mixc(COB,COR,q));a.addColorStop(1,COB);x.fillStyle=a;x.beginPath();x.arc(128,120,r*1.08,0,7);x.fill()}tx.needsUpdate=true};
   const pm=std('#FFFFFF',{map:tx,roughness:.9}),wh=std('#3D6FD1',{roughness:.9});M(g,box(2.0,.025,1.88),[wh,wh,pm,wh,wh,wh],0,.075,0);const d=dropper('#BFE3F5');d.scale.setScalar(.9);g.add(d);const dp=M(g,dropG,phy('#D8F0FB',{roughness:.02,clearcoat:1,transparent:true,opacity:.9}),0,0,0);const wt=M(g,sph(1,24),phy('#FFFFFF',{transparent:true,opacity:.25,roughness:.02,clearcoat:1,depthWrite:false}),0,.09,0,1);wt.renderOrder=6;tag(g,'푸른색 염화 코발트 종이',0,2.2,2.3,-.7);
   return{g,items:[],fit:s=>({x:.3,y:.75,z:.3,w:2.9,h:1.75,pit:.52}),pose(s,p){const go=s.fx==='wd',u=go?p:s.v?1:0,a=go?sm(p,0,.16)-sm(p,.72,1):0;d.position.set(LP(2.35,0,a),LP(.16,.95,a),LP(.3,0,a));d.rotation.set(0,0,LP(-1.42,0,a));const f=cl((u-.2)/.2);dp.visible=go&&f>0&&f<1;dp.position.y=LP(.9,.14,f*f);const w=go?sm(p,.4,.5):s.v?1:0;wt.visible=w>.02;wt.scale.set(.36*w,.07*w,.36*w);st(go?sm(p,.42,.98):s.v?1:0)}}};
  /* 먼저 알아보기 2: 석회수에 이산화 탄소 */
  function can(){const g=G(),m=phy('#E4E9ED',{metalness:.5,roughness:.3,clearcoat:.4});M(g,lat([[0,0],[.42,0],[.46,.05],[.46,1.75],[.4,1.92],[.2,2.02],[.16,2.06],[.16,2.14],[0,2.14]],48),m);M(g,cyl(.13,.15,.24,24),phy('#D9543A',{roughness:.4,clearcoat:.4}),0,2.24,0);M(g,new T.CylinderGeometry(.467,.467,.9,32,1,true,-.95,1.9),std('#FFFFFF',{map:tex(canvas(256,128,(x,w,h)=>{x.fillStyle='#2F68B0';x.fillRect(0,0,w,h);x.fillStyle='#FFFFFF';x.font='800 33px '+FF;x.textAlign='center';x.textBaseline='middle';x.fillText('이산화 탄소',w/2,h*.52)})),roughness:.5}),0,.98,0,1);contact(g,.03,.02,1.6,1.5,.55);return g}
  MK.lime=()=>{const g=G(),J=jar(),ld=jarLid(),cn=can();g.add(J.g,ld,cn);cn.position.x=2.15;const tb=M(g,tube([[2.05,2.26,0],[1.7,2.42,0],[.9,2.5,0],[.3,2.3,0],[.1,1.7,0],[.08,1.0,0],[.08,.2,0]],.045,60),phy('#C6D3DB',{transparent:true,opacity:.85,roughness:.15,clearcoat:1}));tb.renderOrder=3;const bb=bubbles(J.g,26,.1,.34,.16,.76,.04,16,.05),lsh=contact(g,-1.35,.35,1.2,1.1,.4),n=tag(g,'석회수',0,1.05,1.2);
   const mv=[[-.95,.35],[.95,.35]].map(a=>arrow(g,[a[0]*.75,.72,.1],[a[0]*1.5,.72,.1],'#FFD15C',.05));
   return{g,items:[],live:s=>0,fit:s=>s.bare||s.sk?{x:0,y:.78,z:0,w:1.55,h:1.0,pit:.1}:{x:.55,y:1.25,z:0,w:2.9,h:1.45,pit:.12},
    pose(s,p,t){const go=s.fx==='co';J.cloud(s.v?(go?.85*sm(p,.45,.98):.85):0);bb.set(go?sm(p,.05,.15)*(1-sm(p,.93,1)):0,t);const cl1=s.bare||s.sk;cn.visible=tb.visible=!cl1;n.visible=!cl1;ld.position.set(cl1?0:-1.35,cl1?1.13:0,cl1?0:.35);lsh.visible=!cl1;J.g.rotation.z=0;mv.forEach(a=>a.visible=!!s.sk)}}};
  MK.still6=()=>{const g=G(),c=coStrip(.62,1.7),J=jar(),ld=jarLid();const d=dish({r:1.15,h:.2});d.g.position.x=-1.35;g.add(d.g);[-.32,.32].forEach((x,i)=>{const q=coStrip(.44,1.35);q.g.rotation.set(-HP,0,i?-.12:.1);q.g.position.set(-1.35+x,.09+i*.015,0);g.add(q.g)});J.cloud(0);at(J.g,1.35,0,0,1.25);at(ld,1.35,1.13*1.25,0,1.25);g.add(J.g,ld);return{g,items:[],fit:()=>({x:0,y:.75,z:0,w:3.2,h:1.75,pit:.36}),pose(){}}};

  /* ── 실험복 · 보안경 · 장갑 ── */
  const cotM=std('#F3EFE4',{roughness:.98,bumpMap:K.weave,bumpScale:.9,side:T.DoubleSide}),cufM=std('#E7B64A',{roughness:.95,side:T.DoubleSide});
  function cotG(s){const o=K.glove(s);o.traverse(m=>{if(m.isMesh)m.material=cotM});const L=o.children;L[L.length-1].material=cufM;return o}
  const gl2=(g,f)=>{[1,-1].forEach(s=>{const o=f(s);o.rotation.set(-HP,0,-s*.08);o.position.set(s*.52,.12,.35);g.add(o)});contact(g,0,.2,2.3,2.1,.45)};
  const gearN=names=>{const g=G(),n=names.length,D=n>3?2.45:2.7,X=names.map((_,i)=>(i-(n-1)/2)*D),bx=K.carton(g,'실험 안전 용품'),O=names.map(t=>{const o=G(),q=G();q.scale.setScalar(n>3?.94:1);o.add(q);if(t==='실험복'){const c=K.foldCoat();c.scale.setScalar(1.12);q.add(c)}else if(t==='보안경'){const c=K.goggles();c.position.set(0,.3,.35);c.rotation.x=-.16;q.add(c);contact(q,0,0,2.3,1,.5)}else gl2(q,t==='면장갑'?cotG:K.glove);g.add(o);return o}),tg=names.map((t,i)=>tag(g,t,X[i],1.72,1.5,-.8));
   return{g,items:names.map((t,i)=>({x:X[i],y:.2,z:0,w:1.35,h:1.35,pit:.8,n:t,bx:[2.2,.7,2.2,.3]})),noItems:s=>!s.on,fit:s=>s.on?{x:0,y:.1,z:.3,w:n*D/2+.1,h:1.95,pit:.78}:{x:0,y:1.2,z:0,w:3.4,h:2.2,pit:.34},pose(s,p){const q=s.on?(s.fx?p:1):0;bx.visible=!s.on;O.forEach((o,i)=>{const u=sm(q,i/n*.62,i/n*.62+.38);o.visible=u>.02;tg[i].visible=u>.05;o.position.set(X[i],(1-ease(u))*2.2,0);o.scale.setScalar(.6+.4*ease(u))})}}};
  MK.gear1=()=>gearN(['실험복','보안경','실험용 장갑']);MK.gear2=()=>gearN(['면장갑','보안경','실험복']);MK.gear4=()=>gearN(['실험복','보안경','실험용 장갑','면장갑']);

  /* ── 준비물 ── */
  const kit=(g,L)=>{const c=K.foldCoat();lay(g,c,.68,-.38,0,-.15);const v=K.goggles();lay(g,v,.58,-.38,.4,.3);v.rotation.x=-.2;L.forEach((f,j)=>[1,-1].forEach(s=>{const o=f(s);o.rotation.set(-HP,0,-s*.1);o.scale.setScalar(L.length>1?.5:.62);o.position.set(.76+s*.2,.1+(s>0?0:.02),L.length>1?(j?.72:-.42):.35);g.add(o)}));contact(g,.78,.2,1.2,1.8,.4)};
  const cdI=(h,x)=>g=>{const c=candle(.2,0);c.set(h,{},900);lay(g,c.g,1.15,x||0,0,0)};
  const ITEM={
   balloon2(g){[0,1].forEach(k=>{const b=balloon(k,1);b.set(1,0,0);b.g.rotation.z=-HP;lay(g,b.g,1.25,-.85+k*.12,.36,k?.5:-.45);b.g.rotation.y=k?-.1:.12});contact(g,0,0,2.3,1.8,.45)},
   funnel(g){const f=funnel(),q=G();q.add(f);f.rotation.x=Math.PI;f.position.y=.56;lay(g,q,1.2);contact(g,0,0,2.2,2,.5)},
   spoon2(g){[0,1].forEach(k=>{const s=spoon();s.fill(0);lay(g,s.g,.95,-.72,.12,k?.42:-.36,k?-.12:.12)});contact(g,.1,0,2.4,1.3,.4)},
   spoon(g){const s=spoon();s.fill(0);lay(g,s.g,1.05,-.72,.13,.05,.2);contact(g,.1,0,2.4,.8,.4)},
   flour(g){lay(g,heapDish(0),1.12)},soda(g){lay(g,heapDish(1),1.12)},flask2(g){[-1,1].forEach(e=>lay(g,flask(),.56,e*.56,0,e*.12))},gear(g){kit(g,[K.glove])},gear2(g){kit(g,[cotG])},gear4(g){kit(g,[K.glove,cotG])},
   candle(g){const c=candle(.215,1);c.set(HC[0],{},900);lay(g,c.g,.68)},candle1:cdI(CS),candle2(g){[-1,1].forEach(e=>{const c=candle(.2,0);c.set(CS,{},900);lay(g,c.g,1.05,e*.5,0,e*.1)})},
   lighter(g){const l=lighter();l.f.set(0);l.sh.visible=false;lay(g,l.g,.78,-1.02,.16,.1,.12);contact(g,.05,.1,2.6,.8,.45)},
   tpaper(g){[0,1,2].forEach(i=>{const m=M(g,rbox(1.95,.018,.46,.03),std(TPC.cold,{roughness:.6}),i*.04-.04,.01+i*.012,-.6+i*.6);m.rotation.y=(i-1)*.05});contact(g,0,0,2.5,2,.35)},
   lamp(g){const l=lamp(),c=lampCap();l.set(.8,0,900);lay(g,l.g,.7);lay(g,c,.7,0,1.05,0)},
   acryl(g){const a=acryl(1.7,1.4,1.4);lay(g,a.g,1)},acryl2(g){[-1,1].forEach(e=>lay(g,acryl(1.02,1.05,.95).g,1,e*.6,0,e*.12))},
   beaker(g){const b=beaker({r:.72,h:1.55,marks:['25','50','75','100']});g.add(b.g)},h2o2(g){lay(g,reagent().g,.92)},ki(g){lay(g,kiJar().g,1.2)},
   watch2(g){[-1,1].forEach(e=>{const w=watch();lay(g,w.g,.64,e*.6,0,e*.15)})},
   iron(g){M(g,rbox(2.2,.07,1.5,.05),ironM,0,0,0);contact(g,0,.03,2.9,2.1,.5)},tripod(g){lay(g,tripodG(),.56);contact(g,0,0,2.3,2,.35)},
   match(g){const h=mHead(),w=mWood();h.set(0,900);w.set(0,0,900);lay(g,h.g,1.35,-.55,0,-.1,.2);lay(g,w.g,1.2,.6,0,.2,-.15)},
   tweez(g){const t=tweez(.09);t.rotation.set(HP,0,-HP+.12);lay(g,t,1.05,-1.05,.1,.1);contact(g,0,0,2.4,.8,.4)},
   cobalt(g){[0,1,2].forEach(i=>{const c=coStrip(.5,1.4);c.g.rotation.set(-HP,0,(i-1)*-.06);c.g.position.set(-.66+i*.66,.012,0);g.add(c.g)});contact(g,0,0,2.4,1.8,.35)},
   tape(g){const m=phy('#E9F1F5',{transparent:true,opacity:.72,roughness:.12,clearcoat:1}),q=G();M(q,lat([[.42,0],[.78,0],[.78,.36],[.42,.36],[.42,0]],56),m);M(q,lat([[.36,.0],[.42,0],[.42,.36],[.36,.36],[.36,0]],48),phy('#E8B23C',{roughness:.5}));M(q,box(.7,.012,.34),m,.95,.18,.0,1).rotation.set(HP,0,0);lay(g,q,1.05,-.1,0,0,.3);contact(g,0,0,2,1.9,.45)},
   lime(g){const j=jar(),l=jarLid();j.cloud(0);lay(g,j.g,1.05);lay(g,l,1.05,0,1.13*1.05,0)}};
  /* 불빛은 장면마다 새로 켬 */
  Object.keys(MK).forEach(k=>{const f=MK[k];MK[k]=()=>{const o=f(),q=o.pose;o.pose=(s,p,t)=>{LT.forEach(l=>{l.intensity=0});q(s,p,t)};return o}});
  return{MK,ITEM}}
 return{concl:1,live,home,intro:(no,k)=>INTRO[no+k]&&INTRO[no+k](),sheet,make}})();
