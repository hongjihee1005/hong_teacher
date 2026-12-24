/* 모형 본(mm). A 대나무 줄기 의자 · B 우엉 열매 필통 · C 바탕 모양 셋. 치수는 이 자료에서 정한 값 */
const PX=PAP,Zu=[0,0,1],Xu=[1,0,0],Yu=[0,1,0],neg=v=>v.map(q=>-q);
const MODEL=(()=>{const memo={};
 function chair(v){
  const GR='#9FB56C',ND='#6E8644',ST='#D3BC84',BK=v==='back'?62:46,n=v==='wall'?4:3,W=62,D=48,H=40,A=14;
  const ln=(P,c,w)=>({c:c||ND,w:w||1.1,p:P});
  const S=PX.piece({id:'S',name:'앉는 곳',col:ST,at:[4,4],tx:[31,24],panels:[{id:'s',p:PX.rect(0,0,W,D),mk:[12,24,36].map(y=>ln([[0,y],[W,y]],'#B59A5E',.8))},{id:'b',par:'s',h:[[0,D],[W,D]],a:-90,w:[0,.45],p:PX.rect(0,D,W,BK),mk:[12,24,36].map(x=>ln([[x*1.25,D+3],[x*1.25,D+BK-3]],'#B59A5E',.8))},{id:'r',par:'b',h:[[0,D+BK],[W,D+BK]],a:178.2,w:[.45,1],p:PX.rect(0,D+BK,W,BK+H)}]});
  const leg=(id,at)=>{const w=[D,A,D,A];let y=0;return PX.piece({id,name:'다리',col:GR,at,tx:[20,24],panels:w.map((h,i)=>{const o={id:'p'+i,p:PX.rect(0,y,H,h),mk:[13.3,26.6].map(x=>ln([[x,y],[x,y+h]]))};if(i){o.par='p'+(i-1);o.h=[[0,y],[H,y]];o.a=90;o.w=[(i-1)*.22,i*.22]}y+=h;return o}).concat([{id:'g',par:'p3',h:[[0,124],[H,124]],a:90,w:[.66,.85],glue:1,on:[id,'p0'],p:[[0,124],[H,124],[H-2.5,131.5],[2.5,131.5]]},{id:'t',par:'p0',h:[[H,2],[H,D-2]],a:-90,w:[.85,1],glue:1,on:['S','s'],p:[[H,2],[H+9,4.5],[H+9,D-4.5],[H,D-2]]}])})};
  const st=D/n,ac=A-1.2,L=Math.hypot(st,ac),f=Math.atan2(ac,st);
  const zig=(id,at)=>PX.piece({id,name:'칸막이',col:'#C7D29A',at,tx:[20,L*.5],panels:Array.from({length:n},(q,i)=>{const o={id:'z'+i,p:PX.rect(0,i*L,H-.6,L)};if(i){o.par='z'+(i-1);o.h=[[0,i*L],[H-.6,i*L]];o.a=(i%2?-2:2)*f/PX.R}return o})});
  const fin=id=>id==='S'?PX.put([31,0],[0,H+.4,24],Xu,neg(Zu)):id==='R'?PX.put([0,0],[17,0,24],Yu,neg(Zu)):id==='L'?PX.put([0,0],[-17,0,-24],Yu,Zu):id==='Y'?PX.put([0,0],[17.6,0,23.9],Yu,[Math.sin(f),0,-Math.cos(f)]):PX.put([0,0],[-17.6,0,-23.9],Yu,[-Math.sin(f),0,Math.cos(f)]);
  const all=['R','L','Y','Z','S'];
  return{pcs:[S,leg('R',[70,4]),leg('L',[124,4]),zig('Y',[70,141]),zig('Z',[124,141]),PX.tagP()],fin,mat:1,yaw:-30,pit:.42,desk:[],tag:[52,0,40],load:()=>[{k:'box',m:'era',c:'#5F88A0',p:[0,H+7.4,2],s:[40,13,20],r3:1},{k:'box',m:'era2',c:'#F4F1EA',p:[0,H+7.4,2],s:[24,13.3,20.4]}],
   st:{fL:{fold:['R','L'],x:[-42,34],pit:.62},zz:{have:['R','L'],add:[['Y',[0,46,0],.05,.42],['Z',[0,46,0],.48,.85]],pit:.72},fS:{fold:['S']},jn:{have:['R','L','Y','Z'],add:[['S',[0,30,-22],.05,.42,[0,0,0],0,1]],pit:.45},tg:{have:all,tag:1}},done:all,only:{wall:['R','L','Y','Z']},
   lab:[['속이 빈 다리',[31,20,8],[62,30]],['등이 닿는 곳',[8,H+BK-8,-24],[66,-24]],['앉는 곳',[-12,H,10],[-90,-24]]]}}
 function pcase(v){
  const BR='#B98F5E',DK='#8A6338',W=110,H=32,D=20,F=v==='lid'?26:16,T=v==='hook'?17:12;
  const end=s=>{const X=q=>s>0?W+q:-q,f=s>0?'r':'l';return[{id:f,par:'k',h:[[X(0),0],[X(0),H]],a:90,w:[0,.2],p:PX.rect(Math.min(X(0),X(D)),0,D,H)},{id:f+'g',par:f,h:[[X(D),1],[X(D),H-1]],a:90,w:[.2,.36],glue:1,on:['C','f'],p:[[X(D),1],[X(D+8),4],[X(D+8),H-4],[X(D),H-1]]}]};
  const dot=(x,y)=>({c:'#94703F',w:.9,p:[[x,y],[x,y+3.4],[x+1.7,y+3.4]]}),ds=[];for(let i=0;i<9;i++)for(let j=0;j<2;j++)ds.push(dot(9+i*11.5+(j?4:0),-D-H+7+j*10));
  const C=PX.piece({id:'C',name:'필통',col:BR,at:[4,4],tx:[55,16],panels:[{id:'k',p:PX.rect(0,0,W,H)}].concat(end(1),end(-1),[{id:'b',par:'k',h:[[0,0],[W,0]],a:90,w:[.36,.5],p:PX.rect(0,-D,W,D)},{id:'f',par:'b',h:[[0,-D],[W,-D]],a:90,w:[.5,.68],p:PX.rect(0,-D-H,W,H),mk:ds},{id:'t',par:'k',h:[[0,H],[W,H]],a:90,w:[.68,.84],p:PX.rect(0,H,W,D+1)},{id:'v',par:'t',h:[[0,H+D+1],[W,H+D+1]],a:90,w:[.84,1],c:DK,p:PX.rect(0,H+D+1,W,F)}])});
  const xs=[6,30,54,78],K=PX.piece({id:'K',name:'갈고리',col:DK,at:[4,130],tx:[48,6],panels:[{id:'k',p:PX.rect(0,0,96,12)}].concat(...xs.map((x,i)=>[{id:'a'+i,par:'k',h:[[x,12],[x+12,12]],a:-90,w:[0,.5],p:PX.rect(x,12,12,9)},{id:'h'+i,par:'a'+i,h:[[x,21],[x+12,21]],a:-90,w:[.5,1],p:[[x,21],[x+12,21],[x+12,21+T*.6],[x+8.5,21+T],[x+3.5,21+T],[x,21+T*.6]]}]))});
  const V=PX.piece({id:'V',name:'가방에 붙이는 판',col:'#8FA9A0',at:[4,168],tx:[65,31],panels:[{id:'p',p:PX.rect(0,0,130,36),holes:[29,53,77,101].map(x=>PX.rect(x-7,15.5,14,5)),mk:[{c:'#6C877E',w:.5,p:[[0,18],[130,18]]}]}].concat([1,-1].map(s=>{const X=q=>s>0?130+q:-q,f=s>0?'r':'l';return[{id:f,par:'p',h:[[X(0),0],[X(0),36]],a:90,w:[0,.55],p:PX.rect(Math.min(X(0),X(10)),0,10,36)},{id:f+'g',par:f,h:[[X(10),0],[X(10),36]],a:-90,w:[.55,1],glue:1,on:['V','x'],p:[[X(10),0],[X(18),3],[X(18),33],[X(10),36]]}]}).flat())});
  V.panels.forEach(q=>{if(q.glue)q.on=null});
  const B=30,Zb=-10,fin=id=>id==='C'?PX.put([55,0],[0,B,Zb],neg(Xu),Yu):id==='K'?PX.put([48,0],[0,B+16,Zb-.4],neg(Xu),Yu):PX.put([65,0],[0,B+12.4,Zb-1.3],Xu,Yu);
  const bag=[{k:'box',m:'cloth',c:'#7C93A8',p:[0,47,Zb-15.5],s:[186,94,8],r3:1}];
  return{pcs:[C,K,V,PX.tagP([110,130],17)],fin,up:B,yaw:-46,pit:.34,nearYaw:148,nearHave:['C','K'],vyOf:{lid:-40},only:{lid:['C']},loadMv:1,joint:{C:mv=>({t:1-1.24*mv,v:1-.7*mv})},desk:bag,tag:[66,0,48],load:()=>[['#C9694F',-20,6],['#D9A441',4,2],['#5E93A8',24,-2]].map((q,i)=>({k:'box',m:'cp'+i,c:q[0],p:[q[1],B+26+i,q[2]],s:[40,44,.6]})),
   st:{fC:{fold:['C'],pit:.6},fK:{fold:['K'],vy:150,pit:.5},gk:{have:['C'],add:[['K',[0,0,-34],.1,.75]],dy:-B,vy:150,pit:.42},fV:{fold:['V'],pit:.55},hk:{desk:1,have:['V'],add:[['C',[0,0,42],.05,.4,[0,13,0],.42,.62],['K',[0,0,42],.05,.4,[0,13,0],.42,.62]],tag:1}},done:['C','K','V'],
   lab:[['갈고리',[-36,B+26,-19],[70,-52]],['필통 뒤쪽',[30,B+6,Zb],[-70,48]],['뚜껑',[20,B+H,4],[-60,-44]]]}}
 function basic(){
  const u=PX.piece({id:'U',name:'ㄷ자 모양',col:'#8FB3A6',at:[4,6],panels:[{id:'s',p:PX.rect(0,0,30,60)},{id:'r',par:'s',h:[[30,0],[30,60]],a:90,w:[0,.5],p:PX.rect(30,0,50,60)},{id:'l',par:'s',h:[[0,0],[0,60]],a:90,w:[.5,1],p:PX.rect(-50,0,50,60)}]});
  let x=0;const t=PX.piece({id:'T',name:'네모 기둥 모양',col:'#D9B27C',at:[4,76],panels:[0,1,2,3].map(i=>{const o={id:'f'+i,p:PX.rect(x,0,25,70)};if(i){o.par='f'+(i-1);o.h=[[x,0],[x,70]];o.a=90;o.w=[(i-1)*.25,i*.25]}x+=25;return o}).concat([{id:'g',par:'f3',h:[[100,0],[100,70]],a:90,w:[.75,1],glue:1,on:['T','f0'],p:[[100,0],[109,3],[109,67],[100,70]]}])});
  const z=PX.piece({id:'Z',name:'부채 모양',col:'#C98F7F',at:[142,6],panels:Array.from({length:12},(q,i)=>{const o={id:'z'+i,p:PX.rect(0,i*10,36,10)};if(i){o.par='z'+(i-1);o.h=[[0,i*10],[36,i*10]];o.a=i%2?80:-80}return o})});
  const fin=id=>id==='U'?PX.put([0,0],[-15,0,0],neg(Xu),Yu):id==='T'?PX.put([0,0],[-12.5,0,12.5],Xu,Yu):PX.put([0,0],[-45,0,-18],Zu,[Math.cos(40*PX.R),Math.sin(40*PX.R),0]);
  return{pcs:[u,t,z,PX.tagP([78,152])],fin,yaw:-28,pit:.45,desk:[],st:{U:{fold:['U']},T:{fold:['T']},Z:{fold:['Z']}},done:[],lab:[]}}
 return(id,v)=>{const k=id+(v||'');return memo[k]||(memo[k]=id==='A'?chair(v):id==='B'?pcase(v):basic())}})();
