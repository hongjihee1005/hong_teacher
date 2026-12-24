/* 모형 본(mm). A 안이 보이는 사물함 · B 화분 물 공급 장치 · C 바탕 모양 셋. 치수는 이 자료에서 정한 값 */
const PX=PAP,Zu=[0,0,1],Xu=[1,0,0],Yu=[0,1,0],neg=v=>v.map(q=>-q);
const MODEL=(()=>{const memo={};
 function locker(v){
  const W=52,H=72,D=32,big=v==='win',wx=big?90:95,wy=big?28:36,ww=big?32:28,wh=big?38:26,LN=v==='handle'?26:14,hx=126;
  const flap=(id,y,s)=>{const X=s>0?y+D:y-D;return[{id,par:'k',h:[[0,y],[W,y]],a:90,w:s>0?[.5,.68]:[.3,.48],p:PX.rect(0,Math.min(y,X),W,D)}].concat([['l',0,-8],['r',W,W+8]].map(q=>({id:id+q[0],par:id,h:[[q[1],y+s],[q[1],X-s]],a:90,w:s>0?[.5,.68]:[.3,.48],glue:1,on:['B',q[0]],p:[[q[1],y+s],[q[1],X-s],[q[2],X-4*s],[q[2],y+4*s]]})))};
  const B=PX.piece({id:'B',name:'몸통',col:'#8FB3C9',at:[9,4],tx:[26,36],panels:[{id:'k',p:PX.rect(0,0,W,H)}].concat(flap('b',0,-1),flap('t',H,1),[{id:'l',par:'k',h:[[0,0],[0,H]],a:90,w:[0,.2],p:PX.rect(-D,0,D,H)},{id:'r',par:'k',h:[[W,0],[W,H]],a:90,w:[0,.2],p:PX.rect(W,0,D,H)},{id:'d',par:'r',h:[[W+D,0],[W+D,H]],a:90,w:[.72,1],p:PX.rect(W+D,0,W,H),holes:[PX.rect(wx,wy,ww,wh)]}])});
  const F=PX.piece({id:'W',name:'창',col:'#CFE3E6',tape:1,ride:{on:['B','d'],m:PX.tr(0,0,.35)},at:[0,0],panels:[{id:'w',p:PX.rect(wx-4,wy-4,ww+8,wh+8)}]});
  const y=[0,7,13,13+LN,19+LN,26+LN],h=['a','b','c','d','e'],A=[0,-90,90,90,-90];
  const HD=PX.piece({id:'H',name:'손잡이',col:'#5F686C',at:[14,152],tr:0,tx:[4,20],ride:{on:['B','d'],m:PX.tr(hx,6,.4)},panels:h.map((q,i)=>{const o={id:q,p:PX.rect(0,y[i],8,y[i+1]-y[i])};if(i){o.par=h[i-1];o.h=[[0,y[i]],[8,y[i]]];o.a=A[i]}if(i%4===0){o.glue=1;o.on=['B','d']}return o})});
  const hg=(id,Y,at)=>PX.piece({id,name:'고리',col:'#AEB6BC',at,tx:[10,3],ride:{on:['B','r'],m:PX.tr(W+D-10,Y,.4)},panels:[{id:'a',p:PX.rect(0,0,10,9)},{id:'b',par:'a',h:[[10,0],[10,9]],a:90,p:PX.rect(10,0,10,9)}]});
  const f=mv=>(90-108*mv)/90,all=['B','W','H','J','Q'],bk=[['#B9574B',-15,34,9],['#D9A441',-5,30,8],['#6E8F5C',4,38,7],['#5E7FA0',13,27,9]].map((q,i)=>({k:'box',m:'bk'+i,c:q[0],p:[q[1],q[2]/2+1.6,-3],s:[q[3],q[2],20]}));
  return{pcs:[B,F,HD,hg('J',12,[40,154]),hg('Q',50,[40,172]),PX.tagP([90,150])],fin:()=>PX.put([W/2,0],[0,1,-D/2],neg(Xu),Yu),mat:1,yaw:28,pit:.36,desk:bk,tag:[-30,0,54],loadMv:.8,load:()=>[],joint:{B:mv=>({d:f(mv)}),J:mv=>({b:f(mv)}),Q:mv=>({b:f(mv)})},
   st:{wn:{lay:[['B',0,0]],add:[['W',[0,34,10],.1,.75]]},fB:{fold:['B'],fa:{B:{d:-.1}},with:['W']},hd:{have:['B','W'],add:[['H',[0,8,44],.08,.75]]},hg:{have:['B','W','H'],add:[['J',[-40,0,14],.05,.45],['Q',[-40,0,14],.45,.85]],vy:46},mv:{have:all,osc:1},tg:{have:all,desk:1,tag:1}},done:all,
   lab:[['몸통',[-26,16,2],[-80,26],[-6,10,16]],['창',[8,52,16],[130,-50],[1,29,17]],['손잡이',[22,24,20],[90,24],[45,34,18]],['고리',[-25,56,14],[-90,-6],[-46,62,10]]]}}
 function lidP(id,name,s,h,o){const T=5.5,wall=(q,e,on)=>{const v=e==='n'?[[0,s],[s,s],[s,s+h],[0,s+h]]:e==='s'?[[0,0],[s,0],[s,-h],[0,-h]]:e==='e'?[[s,0],[s,s],[s+h,s],[s+h,0]]:[[0,0],[0,s],[-h,s],[-h,0]];return{id:e,par:'q',h:[v[0],v[1]],a:90,w:[0,.6],p:v}};
  const tab=(e,x,dx,on)=>{const y=e==='n'?s:0,k=e==='n'?1:-1;return{id:e+on,par:e,h:[[x,y+k*.6],[x,y+k*(h-.6)]],a:90,w:[.3,1],glue:1,on:[id,on],p:[[x,y+k*.6],[x,y+k*(h-.6)],[x+dx*T,y+k*(h-2)],[x+dx*T,y+k*2]]}};
  return PX.piece(Object.assign({id,name,tx:[s/2,s/2],panels:[{id:'q',p:PX.rect(0,0,s,s)}].concat(['n','s','e','w'].map(e=>wall(0,e)),['n','s'].map(e=>[tab(e,0,-1,'w'),tab(e,s,1,'e')]).flat())},o))}
 function water(v){
  const S=32,TH=v==='tank'?66:52,HS=v==='stick'?62:46,P=17,PH=11,b=8.2,A0=3,yP=A0+HS+PH-1,L=S+2;
  let x=0;const TK=PX.piece({id:'T',name:'물통',col:'#8FB3C9',at:[4,4],tx:[16,26],panels:[0,1,2,3].map(i=>{const o={id:'w'+i,p:PX.rect(x,0,S,TH)};if(i){o.par='w'+(i-1);o.h=[[x,0],[x,TH]];o.a=90;o.w=[(i-1)*.18,i*.18]}x+=S;return o}).concat([{id:'g',par:'w3',h:[[4*S,0],[4*S,TH]],a:90,w:[.5,.66],glue:1,on:['T','w0'],p:[[4*S,0],[4*S,TH],[4*S+8,TH-3],[4*S+8,3]]},{id:'b',par:'w0',h:[[0,0],[S,0]],a:90,w:[.68,1],p:PX.rect(0,-S,S,S)},{id:'b1',par:'b',h:[[S,-1],[S,-S+1]],a:90,w:[.68,1],glue:1,on:['T','w1'],p:[[S,-1],[S,-S+1],[S+7,-S+4],[S+7,-4]]},{id:'b3',par:'b',h:[[0,-1],[0,-S+1]],a:90,w:[.68,1],glue:1,on:['T','w3'],p:[[0,-1],[0,-S+1],[-7,-S+4],[-7,-4]]},{id:'b2',par:'b',h:[[1,-S],[S-1,-S]],a:90,w:[.68,1],glue:1,on:['T','w2'],p:[[1,-S],[S-1,-S],[S-4,-S-7],[4,-S-7]]}])});
  const C=lidP('C','뚜껑',L,12,{col:'#AEB6BC',at:[4,102]}),K=lidP('K','마개',P,PH,{col:'#5F686C',at:[70,102]});
  /* 지지대: 세모 네 개를 이은 뾰족한 막대 */
  const s=Math.hypot(HS,b),e=Math.hypot(s,b),th=2*Math.atan(b/s),fi=Math.atan(b/HS),ext=Math.acos(Math.sin(fi)*Math.sin(fi))/PX.R,q=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
  const pn=[];for(let i=0;i<4;i++){const a=i*th,c=a+th,m=a+th/2,A=q(e,a),B=q(e,c),u=q(1,m),o={id:'s'+i,p:[[0,0],A,B],mk:[.3,.5,.7].map(k=>({c:'#8A6338',w:.6,p:[q(s*.98,a+th*k),q(s*(.34+.1*(k*10%3)),a+th*k)]}))};if(i){o.par='s'+(i-1);o.h=[[0,0],A];o.a=ext;o.w=[(i-1)*.22,i*.22]}pn.push(o);const t=(P0,k,d)=>[P0[0]+(k[0]-P0[0])*d+u[0]*7,P0[1]+(k[1]-P0[1])*d+u[1]*7];pn.push({id:'t'+i,par:'s'+i,h:[A,B],a:fi/PX.R,w:[.6,1],glue:1,on:['K','swne'.charAt(i)],p:[A,B,t(B,A,.12),t(A,B,.12)]})}
  const a4=4*th,E4=q(e,a4);pn.push({id:'g',par:'s3',h:[[0,0],E4],a:ext,w:[.66,.88],glue:1,on:['I','s0'],p:[q(12,a4),E4,q(e-4,a4+.13),q(18,a4+.3)]});
  const I=PX.piece({id:'I',name:'지지대',col:'#C79B63',at:[118,102],tx:q(e*.72,2*th),panels:pn});
  const M=[0,HS/s,b/s],m=th/2,Vv=neg(Xu),lin=(c,d)=>M.map((k,i)=>k*c+Vv[i]*d),y0=yP+.5,DR=33,top=y0+TH+1;
  const fin=(id,mv)=>id==='T'?PX.put([S/2,0],[0,y0,S/2],Xu,Yu):id==='K'?PX.put([P/2,P/2],[0,yP,0],Xu,neg(Zu)):id==='C'?PX.mul(PX.tr(18*(mv||0),24*(mv||0),0),PX.mul(PX.rot([0,top,0],[0,0,1],-.5*(mv||0)),PX.put([L/2,L/2],[0,top,0],Xu,neg(Zu)))):PX.put([0,0],[0,A0,0],lin(Math.cos(m),-Math.sin(m)),lin(Math.sin(m),Math.cos(m)));
  const all=['T','C','K','I'],cup={k:'cup',m:'cup',c:'#EFE8D8',p:[0,0,0],s:[17,38,22],f:.86},pot={k:'cup',m:'cup',c:'#B9714E',p:[0,0,0],s:[17,38,22],f:.86};
  return{pcs:[TK,C,K,I,PX.tagP([64,158])],fin,yaw:-32,pit:.3,desk:[cup],deskR:[pot,{k:'box',m:'water',c:'#7FB3CC',op:.5,p:[0,y0+16+DR,0],s:[30.4,31,30.4]}],tag:[52,0,34],up:0,loadMv:1,load:()=>[],
   st:{fT:{fold:['T']},fC:{fold:['C']},fS:{fold:['K','I'],x:[-24,20]},jn:{have:['K'],add:[['I',[0,-22,0],.04,.36],['T',[0,20,0],.4,.72],['C',[0,32,0],.7,.96]]},mv:{have:all,osc:1},tg:{desk:1,add:all.map(k=>[k,[0,30,0],.02,.4]),tag:1}},done:all,
   dyR:DR,lab:[['물통',[16,y0+26,10],[110,10],[38,y0+22+DR,0]],['뚜껑',[16,top-6,10],[96,-14],[38,top-5+DR,0]],['마개',[8,yP-5,8],[112,16],[30,yP-4+DR,0]],['지지대',[3,A0+HS*.86,3],[-104,0],[-30,yP-26+DR,0]]]}}
 function basic(){
  const u=PX.piece({id:'U',name:'ㄷ자 모양',col:'#8FB3A6',at:[4,6],panels:[{id:'s',p:PX.rect(0,0,30,60)},{id:'r',par:'s',h:[[30,0],[30,60]],a:90,w:[0,.5],p:PX.rect(30,0,50,60)},{id:'l',par:'s',h:[[0,0],[0,60]],a:90,w:[.5,1],p:PX.rect(-50,0,50,60)}]});
  let x=0;const t=PX.piece({id:'T',name:'네모 기둥 모양',col:'#D9B27C',at:[4,76],panels:[0,1,2,3].map(i=>{const o={id:'f'+i,p:PX.rect(x,0,25,70)};if(i){o.par='f'+(i-1);o.h=[[x,0],[x,70]];o.a=90;o.w=[(i-1)*.25,i*.25]}x+=25;return o}).concat([{id:'g',par:'f3',h:[[100,0],[100,70]],a:90,w:[.75,1],glue:1,on:['T','f0'],p:[[100,0],[109,3],[109,67],[100,70]]}])});
  const z=PX.piece({id:'Z',name:'부채 모양',col:'#C98F7F',at:[142,6],panels:Array.from({length:12},(q,i)=>{const o={id:'z'+i,p:PX.rect(0,i*10,36,10)};if(i){o.par='z'+(i-1);o.h=[[0,i*10],[36,i*10]];o.a=i%2?80:-80}return o})});
  const fin=id=>id==='U'?PX.put([0,0],[-15,0,0],neg(Xu),Yu):id==='T'?PX.put([0,0],[-12.5,0,12.5],Xu,Yu):PX.put([0,0],[-45,0,-18],Zu,[Math.cos(40*PX.R),Math.sin(40*PX.R),0]);
  return{pcs:[u,t,z,PX.tagP([78,152])],fin,yaw:-28,pit:.45,desk:[],st:{U:{fold:['U']},T:{fold:['T']},Z:{fold:['Z']}},done:[],lab:[]}}
 return(id,v)=>{const k=id+(v||'');return memo[k]||(memo[k]=id==='A'?locker(v):id==='B'?water(v):basic())}})();
