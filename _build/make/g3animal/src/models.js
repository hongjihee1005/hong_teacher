/* 모형 본(mm). A 게 집게발 가방 걸이 · B 두더지 앞발 삽 · C 바탕 모양 셋. 치수는 이 자료에서 정한 값 */
const PX=PAP,Zu=[0,0,1],Xu=[1,0,0],Yu=[0,1,0],neg=v=>v.map(q=>-q);
const RED='#C9694F',IV='#F2E3C2',SK='#D9A893',DK='#8B6F62',WD='#CDA472';
/* 돌기: x0에서 x1까지 n개. s=1이면 위로, -1이면 아래로 */
const bumps=(x0,x1,y,n,r,s)=>{const P=[],w=(x1-x0)/n;for(let i=0;i<n;i++){const c=x0+w*(i+.5),q=Math.min(r,Math.abs(w)/2-.25);for(let j=0;j<=8;j++){const a=Math.PI*j/8;P.push([c-Math.sign(w)*Math.cos(a)*q,y+s*Math.sin(a)*r])}}return P};
const MODEL=(()=>{const memo={};
 function claw(v){
  const r=v==='bump'?5:3.2,n=v==='bump'?3:4,rd=v==='edge',Q=PX.qd;
  /* 아래 집게 옆모습(앞으로 u, 위로 y) */
  const lo=[[0,0],[28,0]].concat(Q([28,0],[62,0],rd?[73,28]:[74,37],10),rd?Q([73,28],[72,35],[66,30],6):[],Q(rd?[66,30]:[74,37],rd?[65,24]:[69,25],[64,22],6),bumps(64,36,22,n,r,1),Q([36,22],[27,22],[26,36],6),[[24,62],[0,62]]);
  /* 위 집게 옆모습(앞으로 u, 아래로 d) */
  const up=[[0,0],[56,0]].concat(Q([56,0],[74,1],rd?[72,18]:[73,27],10),rd?Q([72,18],[71,25],[66,20],6):[],Q(rd?[66,20]:[73,27],rd?[65,16]:[69,17],[64,15],6),bumps(64,36,15,n,r,-1).map(q=>[q[0],30-q[1]]),Q([36,15],[27,15],[25,25],6),[[0,25]]);
  const tipL=[[62,9]].concat(Q([62,9],[70,16],rd?[73,28]:[74,37],6),rd?Q([73,28],[72,35],[66,30],6):[],Q(rd?[66,30]:[74,37],rd?[65,24]:[69,25],[64,22],6)),tipU=[[60,.3]].concat(Q([60,.3],[73.500,2],rd?[72,18]:[73,27],6),rd?Q([72,18],[71,25],[66,20],6):[],Q(rd?[66,20]:[73,27],rd?[65,16]:[69,17],[64,15],6));
  const dots=(L,f)=>L.map(q=>({c:'#9E4636',f:1,p:Array.from({length:10},(z,i)=>f([q[0]+Math.cos(i*.628)*q[2],q[1]+Math.sin(i*.628)*q[2]]))}));
  const D=[[9,14,1.6],[16,24,1.3],[8,36,1.5],[17,46,1.2],[24,9,1.4],[33,13,1.1],[9,53,1.2]],E=[[14,7,1.3],[27,5,1.1],[41,7,1.2]];
  const a=PX.piece({id:'L',name:'아래 집게',col:RED,at:[4,4],panels:[{id:'s',p:PX.rect(0,0,30,62)},
    {id:'r',par:'s',h:[[30,0],[30,62]],a:90,w:[0,.5],p:lo.map(q=>[30+q[0],q[1]]),mk:[{c:IV,f:1,p:tipL.map(q=>[30+q[0],q[1]])}].concat(dots(D,q=>[30+q[0],q[1]]))},
    {id:'l',par:'s',h:[[0,0],[0,62]],a:90,w:[.5,1],p:lo.map(q=>[-q[0],q[1]]),mk:[{c:IV,f:1,p:tipL.map(q=>[-q[0],q[1]])}].concat(dots(D,q=>[-q[0],q[1]]))}]});
  const b=PX.piece({id:'U',name:'위 집게',col:RED,at:[4,74],panels:[{id:'s',p:PX.rect(0,0,26,56)},
    {id:'r',par:'s',h:[[26,0],[26,56]],a:90,w:[0,.5],p:up.map(q=>[26+q[1],q[0]]),mk:[{c:IV,f:1,p:tipU.map(q=>[26+q[1],q[0]])}].concat(dots(E,q=>[26+q[1],q[0]]))},
    {id:'l',par:'s',h:[[0,0],[0,56]],a:90,w:[.5,1],p:up.map(q=>[-q[1],q[0]]),mk:[{c:IV,f:1,p:tipU.map(q=>[-q[1],q[0]])}].concat(dots(E,q=>[-q[1],q[0]]))}]});
  const t=PX.piece({id:'T',tape:1,col:'#FFFFFF',panels:[{id:'a',p:PX.rect(0,0,24,14)},{id:'b',par:'a',h:[[0,14],[24,14]],a:90,p:PX.rect(0,14,24,14)}]});
  const H=56;            /* 책상 옆면에 붙이는 높이 */
  const fin=(id,mv)=>{const op=(mv||0)*40*PX.R;if(id==='L')return PX.put([0,0],[0,H,-15],Zu,Yu);
   const piv=PX.rot([0,H+62,0],Zu,op);if(id==='U')return PX.mul(piv,PX.put([0,0],[.4,H+62.4,-13],Zu,Xu));
   return PX.put([0,14],[-.5,H+62.8,-12],Zu,Yu)};
  const desk={k:'box',m:'wood',c:WD,p:[-22,62,0],s:[42,124,84]},strap=t=>[{k:'box',m:'strap',c:'#5E7F8E',p:[50,H+26.6+t,0],s:[17,1,42]},{k:'box',m:'strap',c:'#5E7F8E',p:[50,H+4+t,20.5],s:[17,45,1]},{k:'box',m:'strap',c:'#5E7F8E',p:[50,H+4+t,-20.5],s:[17,45,1]},{k:'box',m:'bag',c:'#7C9BA8',p:[50,H-35+t,0],s:[42,34,40]}];
  return{pcs:[a,b,t,PX.tagP([100,86])],fin,yaw:-34,pit:.24,tapeA:mv=>({b:1-(mv||0)*40/90}),desk:[desk],load:strap,up:H,tag:[78,0,38],
   st:{fL:{fold:['L']},fU:{fold:['U']},jn:{have:['L'],add:[['U',[12,26,0],.05,.5]],tape:['T',.55,.85],dy:-H},mv:{have:['L','U','T'],dy:-H,osc:1},at:{desk:1,add:[['L',[52,0,0],.1,.7],['U',[52,0,0],.1,.7],['T',[52,0,0],.1,.7]],mv:.5},tg:{desk:1,have:['L','U','T'],mv:.35,tag:1}},done:['L','U','T'],
   lab:[['돌기',[45,H+25,15],[-34,96],[80,H+6,15]],['위 집게',[36,H+62,0],[60,-44],[34,H+76,0]],['책상에 붙이는 곳',[0,H+34,-4],[-124,-10],[-14,H+34,15]]]}}
 function shovel(v){
  const L=v==='claw'?36:26,rd=v==='edge',W=v==='wall'?26:18,Q=PX.qd;
  const cw=i=>{const x=i*14,c=x+7,k=[.8,.95,1,.95,.8][i]*L;return[[x+.6,0]].concat(Q([x+.6,0],[x+1.2,-k*.62],rd?[c-3.2,-k+3]:[c,-k],6),rd?Q([c-3.2,-k+3],[c,-k-2],[c+3.2,-k+3],6):[],Q(rd?[c+3.2,-k+3]:[c,-k],[x+12.8,-k*.62],[x+13.4,0],6))};
  const wall=(s)=>{const X=q=>s>0?70+q:-q,f=s>0?'r':'l';return[{id:f,par:'b',h:[[X(0),0],[X(0),66]],a:-90,w:[.3,.55],p:[[X(0),0],[X(5),0],[X(W),22],[X(W),66],[X(0),66]]},
    {id:f+'f',par:f,h:[[X(2),66],[X(W),66]],a:-90,w:[.55,.78],p:[[X(1),66],[X(W),66],[X(W),93.3],[X(1),93.3]]},
    {id:f+'g',par:f+'f',h:[[X(1),93.3],[X(16),93.3]],a:90,w:[.78,1],glue:1,on:['H',s>0?'n':'q'],p:[[X(1),93.3],[X(16),93.3],[X(14.5),102],[X(2.5),102]]}]};
  const line=i=>({c:'#B98A78',w:1.1,p:[[i*14,1],[35+(i-2.5)*9,30],[35+(i-2.5)*7,44]]});
  const a=PX.piece({id:'B',name:'삽날',col:SK,at:[4,4],panels:[{id:'b',p:PX.rect(0,0,70,66),mk:[1,2,3,4].map(line)}].concat([0,1,2,3,4].map(i=>({id:'c'+i,par:'b',h:[[i*14+.6,0],[i*14+13.4,0]],a:-22,w:[0,.3],c:IV,p:cw(i),mk:[{c:'#C9A67A',w:.9,p:[[i*14+7,-3],[i*14+7,-L*.62]]}]})),wall(1),wall(-1))});
  const N=140,hp=[['u',15],['n',15],['d',15],['q',15]];let x=0;
  const b=PX.piece({id:'H',name:'손잡이',col:DK,at:[112+(W-18)*2,4],panels:hp.map((q,i)=>{const o={id:q[0],p:PX.rect(x,0,15,N)};if(i){o.par=hp[i-1][0];o.h=[[x,0],[x,N]];o.a=90;o.w=[(i-1)*.25,i*.25]}x+=15;return o}).concat([{id:'g',par:'q',h:[[60,0],[60,N]],a:90,w:[.75,1],glue:1,on:['H','u'],p:[[60,0],[69,3],[69,N-3],[60,N]]}])});
  const fin=(id)=>id==='B'?PX.put([35,0],[0,1.2,0],neg(Zu),neg(Xu)):PX.put([7.5,0],[-31,16.8,0],neg(Zu),neg(Xu));
  return{pcs:[a,b,PX.tagP([4,148])],fin,mat:1,yaw:-38,pit:.5,desk:[],load:t=>[[-14,-16,5.5],[-22,8,6.5],[-34,-20,6],[-12,20,5],[-40,20,6],[-30,-3,5.5]].map(q=>({k:'ball',m:'crum',c:'#A07B58',p:[q[0]*.62,1.5+q[2],q[1]*.95],s:[q[2]*1.5,q[2]*1.5,q[2]*1.5]})),tag:[-66,0,74],
   st:{fB:{fold:['B']},fH:{fold:['H']},jn:{have:['B'],add:[['H',[-46,20,0],.1,.75]]},tg:{have:['B','H'],tag:1}},done:['B','H'],
   lab:[['발톱처럼 뾰족한 끝',[18,6,-14],[70,-30],[4,26,-34]],['넓은 삽날',[-20,2,20],[-6,66]],['손잡이',[-140,14,0],[-10,-46]]]}}
 function basic(){
  const u=PX.piece({id:'U',name:'ㄷ자 모양',col:'#8FB3A6',at:[4,6],panels:[{id:'s',p:PX.rect(0,0,30,60)},{id:'r',par:'s',h:[[30,0],[30,60]],a:90,w:[0,.5],p:PX.rect(30,0,50,60)},{id:'l',par:'s',h:[[0,0],[0,60]],a:90,w:[.5,1],p:PX.rect(-50,0,50,60)}]});
  let x=0;const t=PX.piece({id:'T',name:'네모 기둥 모양',col:'#D9B27C',at:[4,76],panels:[0,1,2,3].map(i=>{const o={id:'f'+i,p:PX.rect(x,0,25,70)};if(i){o.par='f'+(i-1);o.h=[[x,0],[x,70]];o.a=90;o.w=[(i-1)*.25,i*.25]}x+=25;return o}).concat([{id:'g',par:'f3',h:[[100,0],[100,70]],a:90,w:[.75,1],glue:1,on:['T','f0'],p:[[100,0],[109,3],[109,67],[100,70]]}])});
  const z=PX.piece({id:'Z',name:'부채 모양',col:'#C98F7F',at:[142,6],panels:Array.from({length:12},(q,i)=>{const o={id:'z'+i,p:PX.rect(0,i*10,36,10)};if(i){o.par='z'+(i-1);o.h=[[0,i*10],[36,i*10]];o.a=i%2?80:-80}return o})});
  const fin=id=>id==='U'?PX.put([0,0],[-15,0,0],neg(Xu),Yu):id==='T'?PX.put([0,0],[-12.5,0,12.5],Xu,Yu):PX.put([0,0],[-45,0,-18],Zu,[Math.cos(40*PX.R),Math.sin(40*PX.R),0]);
  return{pcs:[u,t,z,PX.tagP([78,152])],fin,yaw:-28,pit:.45,desk:[],st:{U:{fold:['U']},T:{fold:['T']},Z:{fold:['Z']}},done:[],lab:[]}}
 return(id,v)=>{const k=id+(v||'');return memo[k]||(memo[k]=id==='A'?claw(v):id==='B'?shovel(v):basic())}})();
