/* 모빌 셈과 카드: 카드의 넓이로 무게를 어림하고, 무게와 매단 자리로 막대가 멈추는 기울기를 구함(길이 cm, 무게 g).
   받침점(가운데 실의 매듭)은 막대 축보다 .8 cm 위, 카드를 매단 매듭은 .8 cm 아래. 화면에는 셈을 쓰지 않음 */
const MOB=(function(){
 const R={sq:a=>.5/Math.pow(Math.pow(Math.abs(Math.cos(a)),6)+Math.pow(Math.abs(Math.sin(a)),6),1/6),ci:()=>.5,fl:a=>.5*(.92+.08*Math.cos(6*(a-Math.PI/2))),st:a=>.5*(.84+.16*Math.cos(5*(a-Math.PI/2)))};
 const pts=(k,s,n)=>{n=n||120;return Array.from({length:n},(q,i)=>{const a=i/n*Math.PI*2;return[Math.cos(a)*R[k](a)*s,Math.sin(a)*R[k](a)*s]})};
 const area=(k,s)=>{const P=pts(k,s);return Math.abs(P.reduce((v,q,i)=>{const r=P[(i+1)%P.length];return v+q[0]*r[1]-r[0]*q[1]},0))/2};
 const wt=c=>.03*area(c.k,c.s)+.2+(c.add||0),top=(k,s)=>R[k](Math.PI/2)*s;
 const tilt=L=>Math.atan2(L.reduce((v,c)=>v+wt(c)*c.x,0),L.reduce((v,c)=>v+wt(c)*1.6,0)+1.2);          /* 양수 = 오른쪽이 내려감 */
 const level=(L,i)=>-L.reduce((v,c,j)=>j===i?v:v+wt(c)*c.x,0)/wt(L[i]);
 const HUE=['#F1D79E','#B9D6CC','#EAC0B2','#C5CFE4'];
 /* y 실 길이 · q 카드 번호 */
 const SET={A:[{k:'sq',s:8.8,x:-12,y:4.5,q:0},{k:'ci',s:8.6,x:12,y:4.5,q:1}],B:[{k:'sq',s:6.8,x:-13,y:4,q:0},{k:'ci',s:7,x:13,y:4,q:1},{k:'st',s:7,x:-4.2,y:11,q:2},{k:'fl',s:7,x:5.6,y:11,q:3}]};
 const cp=(L,o)=>L.map((c,i)=>Object.assign({in:1},c,(o||{})[i])),mv=(L,i,x,o)=>{const M=cp(L);Object.assign(M[i],{x},o);return M};
 const BO=mv(SET.B.slice(0,2),0,level(SET.B.slice(0,2),0)),BI=BO.concat(cp(SET.B.slice(2))),BE=mv(BI,3,level(BI,3)),AE=mv(SET.A,0,level(SET.A,0));
 const s01=(p,a,b)=>{const q=Math.max(0,Math.min(1,(p-a)/(b-a)));return q*q*(3-2*q)},mix=(a,b,t)=>a+(b-a)*t;
 const rel=(p,a,b)=>{const u=Math.max(0,Math.min(1,(p-a)/(b-a)));return 1-Math.exp(-6*u)*Math.cos(8*u)*(1-u)};      /* 놓으면 흔들리다 멈춤 */
 const st=(L,th)=>({L,th:th==null?tilt(L):th});
 const slide=(L,i,to,t,o)=>st(mv(L,i,mix(L[i].x,to,t),o));
 /* 만들기 차례마다의 모습 */
 function make(id,n,p){
  if(n===3)return st([],0);
  if(id==='A'){if(n===4){const L=cp(SET.A,[{in:s01(p,.04,.3)},{in:s01(p,.3,.56)}]);return st(L,tilt(L)*(p<.64?0:rel(p,.64,1)))}const r=slide(SET.A,0,AE[0].x,s01(p,.2,.85));r.from=[-12,0,-1];return r}
  const O=cp(SET.B.slice(0,2));
  if(n===4){if(p<.45){O[0].in=s01(p,.02,.17);O[1].in=s01(p,.17,.32);return st(O,tilt(O)*(p<.34?0:0))}if(p<.68)return st(O,tilt(O)*rel(p,.4,.68));const r=slide(O,0,BO[0].x,s01(p,.7,.97));r.from=[-13,0,-1];return r}
  if(n===5){const L=cp(BI,[0,0,{in:s01(p,.04,.3)},{in:s01(p,.3,.56)}]);return st(L,tilt(L)*(p<.64?0:rel(p,.64,1)))}
  const r=slide(BI,3,BE[3].x,s01(p,.2,.85));r.from=[BI[3].x,3,1];return r}
 const BF=mv(mv(SET.A,0,-11),1,11);
 /* 고치기: near 무거운 쪽을 가까이 · far 가벼운 쪽을 멀리 · clip 가벼운 쪽에 클립 · small 무거운 쪽을 작게 */
 const WS=(()=>{const g=wt(BF[1]);let s=8.8;while(wt({k:'sq',s})>g)s-=.002;return s})();
 function fix(v,p){const t=s01(p,.25,.8);
  if(v==='near'){const r=slide(BF,0,level(BF,0),t);r.from=[-11,0,-1];return r}
  if(v==='far'){const r=slide(BF,1,level(BF,1),t);r.from=[11,1,1];r.out=1;return r}
  if(v==='clip'){const e=wt(BF[0])-wt(BF[1]),on=p>=.5?1:0,a=tilt(BF);const r=st(cp(BF),p<.5?a:a*(1-rel(p,.5,1)));r.clip=s01(p,.1,.5);if(on&&p===1)r.th=0;r.e=e;return r}
  if(v==='small'){const L=mv(BF,0,-11,{s:mix(8.8,WS,t)}),r=st(L);r.cut=p;return r}
  return st(cp(BF))}
 /* 기운 모빌을 어떻게 고칠까(계획하기) */
 const ask=(v,p)=>v==='in'?slide(SET.A,0,AE[0].x,s01(p,.1,.85)):v==='out'?slide(SET.A,0,-13,s01(p,.1,.85)):st(cp(SET.A));
 const mine=(id,lev)=>id==='B'?st(lev==='l'?mv(BE,0,-13):lev==='r'?cp(BI):cp(BE)):st(lev==='l'?cp(SET.A):lev==='r'?mv(SET.A,0,-7):cp(AE));
 const done=id=>st(cp(id==='B'?BE:AE));
 /* 카드 그림(100×100, 가운데 0,0) */
 const ART=[
  [['M-30 6H30L22 40H-22z','#C98B62'],['M-14 8L-10 38M0 8V38M14 8L10 38','','#8F5B3B',3],['M-34 6Q-40 -10 -24 -14Q-22 -32 0 -34Q22 -32 24 -14Q40 -10 34 6z','#F4E3DC','#B98672',2.5],['M-20 -4Q0 6 20 -4','','#DFA99A',4],['M8 -38A8 8 0 1 1 -8 -38A8 8 0 1 1 8 -38','#B9483F']],
  [['M36 0A36 36 0 1 1 -36 0A36 36 0 1 1 36 0','#CF8750','#6E4528',3],['M-36 0H36M0 -36V36M-25 -26Q-6 0 -25 26M25 -26Q6 0 25 26','','#6E4528',3]],
  [['M-24 -22Q-42 -24 -40 2Q-38 18 -26 12zM24 -22Q42 -24 40 2Q38 18 26 12z','#8A6546'],['M28 4Q28 34 0 34Q-28 34 -28 4Q-28 -30 0 -30Q28 -30 28 4','#E6C9A2','#8A6546',2.5],['M-8 -2A4 5 0 1 1 -16 -2A4 5 0 1 1 -8 -2M16 -2A4 5 0 1 1 8 -2A4 5 0 1 1 16 -2','#3B2C22'],['M-7 9H7Q5 17 0 17Q-5 17 -7 9z','#3B2C22'],['M0 17V22M-9 21Q-4 27 0 22Q4 27 9 21','','#3B2C22',2.5]],
  [['M-14 14L-28 32L-13 28zM14 14L28 32L13 28z','#B9574B'],['M0 -44Q20 -22 14 28H-14Q-20 -22 0 -44','#EDF1F2','#6D7F8A',2.5],['M0 -44Q11 -32 14 -18H-14Q-11 -32 0 -44','#B9574B'],['M8 -4A8 8 0 1 1 -8 -4A8 8 0 1 1 8 -4','#7FB0C2','#4F6F7D',2.5],['M-9 30Q0 52 9 30z','#E2AC4C']]];
 /* 카드에 쓸 글: 먼저 쓴 것부터. 한 줄 여섯 글자 안팎 */
 const QS=['q0','q1','q2','q3'],LB=['좋아하는 것','잘하는 것','소중한 것','나의 꿈'];
 const words=id=>{const p=PO(id),L=QS.map((k,i)=>({i,t:(p[k]||'').trim()})),f=L.filter(q=>q.t),e=L.filter(q=>!q.t);return f.concat(e)};
 const wrap=t=>{t=t.slice(0,14);const W=t.split(/\s+/),o=[];W.forEach(w=>{const l=o[o.length-1];if(l&&(l+' '+w).length<=6)o[o.length-1]=l+' '+w;else{while(w.length>7){o.push(w.slice(0,6));w=w.slice(6)}o.push(w)}});return o.slice(0,3)};
 return{R,pts,top,area,wt,tilt,level,HUE,SET,make,fix,ask,mine,done,ART,QS,LB,words,wrap,s01,mix,AE,BE}})();
