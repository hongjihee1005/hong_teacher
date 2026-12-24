/* 행성 모형의 겉: 손으로 칠한 자국·점토 얼룩을 캔버스에 그림(입체와 평면 그림이 같이 씀) */
const LAND=[[-10,44,-9,37,-2,36,4,43,12,44,16,38,19,41,23,37,28,41,27,37,36,36,34,30,43,13,52,16,59,22,56,26,50,30,57,26,66,25,72,20,77,8,80,15,88,22,94,16,98,8,103,2,104,10,109,12,106,20,113,22,121,28,122,37,118,39,125,40,126,34,129,36,130,42,140,50,141,59,155,60,157,51,163,60,179,65,179,70,140,73,110,76,80,72,68,69,45,68,28,71,15,69,5,61,8,58,12,56,9,54,3,51,-4,48,-1,46],
 [-6,36,10,37,11,33,20,31,32,31,37,21,43,11,51,12,41,-2,40,-15,35,-24,28,-33,18,-34,12,-17,13,-6,9,4,-8,4,-17,14,-16,22,-10,30],
 [-168,66,-156,71,-125,70,-95,72,-82,68,-94,60,-82,53,-79,58,-65,60,-56,52,-66,45,-75,37,-81,30,-81,25,-84,30,-97,27,-97,20,-90,21,-88,16,-83,10,-78,8,-86,12,-105,20,-115,31,-124,40,-124,48,-135,58,-150,60,-162,56],
 [-55,60,-42,60,-22,70,-20,80,-40,83,-65,80,-55,70],[-78,8,-60,9,-50,0,-35,-6,-39,-17,-48,-27,-57,-37,-65,-42,-68,-54,-74,-50,-72,-30,-70,-18,-81,-5],
 [114,-22,122,-17,130,-12,136,-12,140,-17,142,-11,146,-19,153,-27,150,-37,141,-38,131,-32,116,-35],
 [95,5,102,-2,106,-6,114,-8,118,2,116,6,109,1,101,3],[131,-1,141,-3,150,-10,139,-8],[130,32,136,34,141,37,142,44,138,37,133,35],[44,-16,50,-16,47,-25,44,-23],[-6,50,1,52,-2,58,-6,58],[167,-46,174,-41,178,-37,173,-39]];
const rnd=(i,k)=>{const x=Math.sin(i*127.1+(k||0)*311.7)*43758.5453;return x-Math.floor(x)};
const SKIN=(function(){
 const W=1024,H=512,C={};
 const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w||W;c.height=h||H;return c};
 /* 가로로 그은 손자국: y0~y1을 굵기 w인 펜으로 메움. 이음매가 없게 좌우로 이어 그림 */
 function hatch(x,y0,y1,cols,w,s,o){o=o||{};const a0=o.a0||.6,a1=o.a1||.95,wob=o.wob==null?3:o.wob,gap=o.gap||.7;x.lineCap='round';let n=s*97;
  for(let y=y0+w*.45;y<=y1-w*.3;y+=w*gap){let X=-rnd(n++,1)*200;while(X<W){const len=(o.len||150)*(.6+rnd(n,2)),c=cols[Math.floor(rnd(n,3)*cols.length)],dy=(rnd(n,4)-.5)*w*.5,ph=rnd(n,8)*2;x.strokeStyle=c;x.globalAlpha=a0+(a1-a0)*rnd(n,5);x.lineWidth=w*(.8+rnd(n,6)*.45);
    for(const off of [0,-W,W]){if(X+off>W+40||X+len+off<-40)continue;x.beginPath();for(let q=0;q<=8;q++){const xx=X+len*q/8,yy=y+dy+Math.sin(xx/W*Math.PI*2*3+s)*wob+Math.sin(q*.9+ph)*w*.09;q?x.lineTo(xx+off,yy):x.moveTo(xx+off,yy)}x.stroke()}
    X+=len*.84;n++}}x.globalAlpha=1}
 const ll=(lo,la)=>[((lo-122+90+720)%360)/360*W,(90-la)/180*H];     /* 우리나라가 처음 앞쪽(u=.25)에 오게 */
 function landPath(x){LAND.forEach(p=>{for(const off of [-W,0,W]){x.beginPath();let px=null;for(let i=0;i<p.length;i+=2){let [a,b]=ll(p[i],p[i+1]);if(px!=null){while(a-px>W/2)a-=W;while(a-px<-W/2)a+=W}px=a;i?x.lineTo(a+off,b):x.moveTo(a+off,b)}x.closePath();x._do()}})}
 function clipLand(x,fn){x.save();const P=new Path2D();LAND.forEach(p=>{for(const off of [-W,0,W]){let px=null;for(let i=0;i<p.length;i+=2){let [a,b]=ll(p[i],p[i+1]);if(px!=null){while(a-px>W/2)a-=W;while(a-px<-W/2)a+=W}px=a;i?P.lineTo(a+off,b):P.moveTo(a+off,b)}P.closePath()}});x.clip(P);fn();x.restore()}
 /* 둥근 얼룩(구면에서 둥글게 보이도록 위도에 따라 옆으로 늘임) */
 function blob(x,u,v,r,s,fill,al){const st=1/Math.max(.35,Math.sin(v*Math.PI));x.fillStyle=fill;x.globalAlpha=al==null?1:al;for(const off of [-W,0,W]){x.beginPath();for(let i=0;i<=26;i++){const a=i/26*Math.PI*2,k=r*(1+.2*Math.sin(a*2+s)+.13*Math.sin(a*3+s*2.3)+.06*Math.sin(a*5+s));const X=u*W+off+Math.cos(a)*k*st,Y=v*H+Math.sin(a)*k;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();x.fill()}x.globalAlpha=1}
 /* 손으로 그린 동그라미(구덩이): 속을 살짝 칠하고 둘레를 두 번 */
 function crater(x,u,v,r,s,c){const st=1/Math.max(.4,Math.sin(v*Math.PI));blob(x,u,v,r*.9,s,c,.5);x.strokeStyle=c;x.lineCap='round';for(let k=0;k<2;k++){x.globalAlpha=.86;x.lineWidth=Math.max(2.6,r*.17);for(const off of [-W,0,W]){x.beginPath();for(let i=0;i<=28;i++){const a=i/26*Math.PI*2+s,q=r*(1+(k?.05:-.03)+.05*Math.sin(a*2+s*3+k)+.03*Math.sin(a*3+k));const X=u*W+off+Math.cos(a)*q*st,Y=v*H+Math.sin(a)*q;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}}
  blob(x,u-.004,v+.012,r*.55,s+2,c,.45);x.globalAlpha=1}
 /* 점토 섞인 줄: 이리저리 흐르는 얇은 띠 */
 function marble(x,cols,n,s,al,w){x.lineCap='round';for(let i=0;i<n;i++){const y=rnd(i,s+1)*H,X=rnd(i,s+2)*W,len=140+rnd(i,s+3)*340;x.strokeStyle=cols[i%cols.length];x.globalAlpha=al*(.45+rnd(i,s+4)*.55);const lw=(w||13)*(.35+rnd(i,s+5));
   for(const off of [-W,0]){let px,py;for(let q=0;q<=14;q++){const t=q/14,xx=X+len*t,yy=y+Math.sin(xx/W*Math.PI*4+s)*34+Math.sin(xx/W*Math.PI*10+i)*8;if(q){x.lineWidth=Math.max(.8,lw*Math.sin(Math.PI*(t*.92+.04)));x.beginPath();x.moveTo(px+off,py);x.lineTo(xx+off,yy);x.stroke()}px=xx;py=yy}}}x.globalAlpha=1}
 const D={
  me:[x=>{[[.25,.44,40],[.17,.62,26],[.33,.66,34],[.13,.36,20],[.36,.33,24],[.26,.24,18],[.22,.79,18],[.43,.52,30],[.05,.5,30],[.5,.72,22],[.53,.36,34],[.62,.55,40],[.72,.38,26],[.7,.7,28],[.82,.52,36],[.9,.33,22],[.91,.68,24],[.6,.2,16],[.8,.2,18],[.3,.52,12],[.19,.5,11],[.4,.42,10],[.11,.73,12]].forEach((a,i)=>crater(x,a[0],a[1],a[2]*.92,i,'#1E1E22'))}],
  ve:[x=>{[[.24,.4,46],[.14,.6,38],[.34,.62,50],[.4,.3,30],[.06,.36,34],[.5,.5,44],[.62,.36,40],[.66,.66,46],[.78,.48,52],[.9,.62,34],[.88,.3,30],[.25,.78,30],[.5,.76,28]].forEach((a,i)=>{blob(x,a[0],a[1],a[2]*.8,i,i%3?'#DD8730':'#F6DC83',.82)})}],
  ma:[x=>{[[.22,.52,50],[.33,.4,36],[.13,.44,30],[.36,.64,34],[.48,.5,44],[.6,.36,30],[.65,.62,48],[.78,.46,42],[.9,.58,38],[.25,.76,26],[.04,.66,28],[.8,.74,26]].forEach((a,i)=>blob(x,a[0],a[1],a[2]*.8,i+3,i%4===1?'#E09468':'#823526',i%4===1?.7:.74))}],
  ea:[x=>{x.strokeStyle='#1F8447';x.lineWidth=5;x.lineJoin='round';x.globalAlpha=.95;x._do=()=>x.stroke();landPath(x);x.globalAlpha=1},
   x=>clipLand(x,()=>{hatch(x,40,480,['#37A45C','#2F9A55','#48AE66'],13,3,{len:70,a0:.75,a1:1,wob:2,gap:.62});
     [[.02,.35,46],[.92,.33,40],[.18,.3,60],[.12,.25,40],[.23,.62,34],[.86,.52,24],[.47,.6,34],[.49,.72,18],[.41,.3,40]].forEach((a,i)=>{x.save();x.globalAlpha=.9;for(let k=-3;k<=3;k++){x.strokeStyle='#9A6A3C';x.lineWidth=11;x.lineCap='round';x.beginPath();const w=a[2]*Math.sqrt(1-k*k/12);x.moveTo(a[0]*W-w,a[1]*H+k*9);x.lineTo(a[0]*W+w,a[1]*H+k*9+3);x.stroke()}x.restore()})}),
   x=>{hatch(x,8,452,['#2C6FD0','#2566C4','#3F80DB'],15,5,{len:130,a0:.72,a1:.95,wob:3,gap:.6});x.globalCompositeOperation='destination-out';x.fillStyle='#000';x._do=()=>x.fill();landPath(x);x.lineWidth=4;x.strokeStyle='#000';x._do=()=>x.stroke();landPath(x);x.globalCompositeOperation='source-over'}],
  ju:[x=>{for(let i=0;i<6;i++){const c=(i+.5)/6*H,h=[30,42,34,46,36,32][i];hatch(x,c-h/2,c+h/2,['#FFFFFF','#FBF7EE'],15,i+1,{len:210,a0:.85,a1:1,wob:4,gap:.55})}},
   x=>{for(let i=0;i<=6;i++){const c=i/6*H,h=[60,46,54,40,54,48,60][i];hatch(x,Math.max(0,c-h/2),Math.min(H,c+h/2),i%2?['#D99A62','#CF8C54']:['#E0B07E','#D9A06A','#E6BD90'],14,i+11,{len:190,a0:.7,a1:.95,wob:4,gap:.58})}}],
  sa:[x=>{hatch(x,0,H,['#DDB67C','#D8AE72','#E4C28E'],17,4,{len:210,a0:.72,a1:.95,wob:3,gap:.52});[.3,.46,.6,.72].forEach((c,i)=>hatch(x,c*H-9,c*H+11,['#C99A5C'],11,i+20,{len:200,a0:.35,a1:.6,wob:3}))}],
  ur:[x=>hatch(x,0,H,['#5FC3BE','#6CCAC5','#55BAB6'],17,6,{len:210,a0:.75,a1:.97,wob:3,gap:.5}),
   x=>[.26,.42,.57,.72].forEach((c,i)=>hatch(x,c*H-6,c*H+8,['#F2FBFA'],7,i+31,{len:240,a0:.35,a1:.62,wob:3,gap:.9}))],
  ne:[x=>hatch(x,0,H,['#2A5BD0','#2453C2','#3A6BDC'],16,7,{len:200,a0:.72,a1:.96,wob:3,gap:.5}),
   x=>{const o=(u,v,rx,ry,s)=>{for(let k=-6;k<=6;k++){const w=rx*Math.sqrt(1-k*k/43);x.strokeStyle='#14245F';x.globalAlpha=.9;x.lineWidth=ry/5.2;x.lineCap='round';x.beginPath();x.moveTo(u*W-w,v*H+k*ry/6.5);x.lineTo(u*W+w,v*H+k*ry/6.5+2);x.stroke()}x.globalAlpha=1};o(.235,.58,62,28);o(.33,.74,26,13);o(.62,.4,34,17);o(.8,.62,40,20)}]
 };
 /* 겹 하나의 캔버스 */
 function layer(id,i){const k=id+i;if(C[k])return C[k];const c=cv(),x=c.getContext('2d');D[id][i](x);return C[k]=c}
 function marbleC(id){const k=id+'m';if(C[k])return C[k];const c=cv(),x=c.getContext('2d'),q=COL[id];marble(x,q.b.concat(q.a),110,7,.95,20);return C[k]=c}
 function specks(id){const k=id+'s';if(C[k])return C[k];const c=cv(),x=c.getContext('2d'),q=COL[id];marble(x,id==='me'?['#6F6E6D','#A6A4A0','#5C5B5B']:q.b.concat(q.a),id==='ve'?46:40,3,id==='ve'?.5:id==='ma'?.2:.34,id==='ve'?14:12);return C[k]=c}
 /* 점토 겉의 손자국 높낮이 */
 function bump(){if(C.bp)return C.bp;const c=cv(512,256),x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,512,256);for(let i=0;i<240;i++){const g=x.createRadialGradient(0,0,0,0,0,1),r=10+rnd(i,1)*34,d=rnd(i,2)>.5;g.addColorStop(0,d?'rgba(255,255,255,.16)':'rgba(0,0,0,.17)');g.addColorStop(1,'rgba(128,128,128,0)');x.save();x.translate(rnd(i,3)*512,rnd(i,4)*256);x.scale(r*1.5,r);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}
  for(let i=0;i<26;i++){const X=rnd(i,6)*512,Y=30+rnd(i,7)*196,a=rnd(i,8)*3;for(let k=0;k<7;k++){x.strokeStyle='rgba(0,0,0,.13)';x.lineWidth=1.3;x.beginPath();x.ellipse(X,Y,4+k*3.1,3+k*2.2,a,.3,3.6);x.stroke()}}return C.bp=c}
 return{layer,marbleC,specks,bump,W,H,n:id=>D[id].length}})();
