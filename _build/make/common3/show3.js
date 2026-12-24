/* 차례마다의 모습: 모형(models.js)의 st[차례]를 읽어 조각의 자리를 셈. 입체(scene3.js)와 평면(flat3.js)이 함께 씀 */
const SH=(function(){const P=PAP,sm=P.sm,V={};
 const osc=p=>p<.35?sm(p,.03,.33):p<.65?1-.75*sm(p,.36,.62):.25+.75*sm(p,.66,.96);
 const face=(M,t)=>{const y=M.yaw*P.R,c=Math.cos(y),s=Math.sin(y),q=22*P.R;return P.put([27,0],t,[c,0,s],[s*Math.sin(q),Math.cos(q),-c*Math.sin(q)])};
 /* key: 차례 이름 · 'done' 다 만든 것 · 'load' 써 보기 / o {v 고친 모습, tag, col, mv, t 살랑임} */
 function get(id,key,p,o){o=o||{};const M=MODEL(id,o.v),near=key==='near',S={pc:{},box:[],col:o.col,op:o.op},d=M.st[key]||{have:o.only||near&&M.nearHave||M.done,desk:!near,dy:near?-(M.up||0):o.real&&M.dyR||0,vy:near?(M.vyOf&&M.vyOf[o.vf]!=null?M.vyOf[o.vf]:M.nearYaw):null,mv:near?0:key==='load'&&M.loadMv!=null?M.loadMv:M.show||0,tag:o.tag?2:0},by=k=>M.pcs.find(q=>q.id===k),dy=d.dy||0;
  const mv=o.mv!=null?o.mv:d.osc?osc(p):typeof d.mv==='function'?d.mv(p):d.mv||0,ride=k=>{const q=by(k),[a,b]=q.ride.on,t=S.pc[a];return P.mul(P.pose(by(a),t.k==null?1:t.k,t.m,t.a)[b],q.ride.m)},place=(k,of)=>{const q=by(k);let m;if(q.ride){m=ride(k);if(of)m=P.mul(P.tr(...of),m);S.pc[k]={m,k:1,a:M.joint&&M.joint[k]?M.joint[k](mv):null};return}m=M.fin(k,mv);m=P.mul(P.tr((of?of[0]:0),dy+(of?of[1]:0),of?of[2]:0),m);const s={m,k:1};if(q.tape&&M.tapeA)s.a=M.tapeA(mv);if(M.joint&&M.joint[k])s.a=M.joint[k](mv);S.pc[k]=s};
  if(d.fold){const n=d.fold.length;d.fold.forEach((k,i)=>{const q=by(k),x=d.x?d.x[i]:0,z=d.z?d.z[i]:0,a=i/n*(n>1?.8:0),b=n>1?a+1/n*1.1:1;S.pc[k]=P.fold(q,P.cl((p-a)/(b-a)),M.fin(k,0),x,z,d.yaw||0);if(d.fa&&d.fa[k])S.pc[k].a=d.fa[k]});(d.with||[]).forEach(k=>place(k));return{M,S,yaw:d.vy==null?M.yaw:d.vy,pit:d.pit||M.pit+.14}}
  if(d.lay){d.lay.forEach(q=>{S.pc[q[0]]={m:P.lay(by(q[0]),q[1],q[2],q[3]),k:0}});(d.add||[]).forEach(q=>{const t=1-sm(p,q[2],q[3]);place(q[0],q[1].map(v=>v*t))});return{M,S,yaw:0,pit:1.02}}
  (d.have||[]).forEach(k=>place(k));(d.add||[]).forEach(q=>{const t=1-sm(p,q[2],q[3]),u=q[4]?1-sm(p,q[5],q[6]):0;place(q[0],q[1].map((v,i)=>v*t+(q[4]?q[4][i]*u:0)))});
  if(d.tape){const q=1-sm(p,d.tape[1],d.tape[2]);if(p>d.tape[1])place(d.tape[0],[0,q*26,0])}
  if(d.tag){const t=d.tag===2?1:sm(p,.08,.8),q=by('N'),to=face(M,M.tag),fr=P.mul(P.tr(0,(1-t)*34,(1-t)*10),to);S.pc.N={m:fr,k:d.tag===2?1:sm(p,.05,.5)}}
  if(d.desk)S.box=S.box.concat(o.real&&M.deskR||M.desk);if(key==='load'&&M.load)S.box=S.box.concat(M.load(o.t||0));if(d.box)S.box=S.box.concat(d.box(p));
  return{M,S,yaw:d.vy==null?M.yaw:d.vy,pit:d.pit||M.pit}}
 /* 보여야 할 크기(mm): 여러 때의 모습을 내려다보는 각으로 비춰 잼. x y z 볼 곳, w h 반폭·반높이 */
 function fit(id,key,o){const n=id+key+((o&&o.v)||'')+((o&&o.tag)||'')+((o&&o.only)||'')+((o&&o.vf)||'')+(o&&o.real?'R':'');if(V[n])return V[n];const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9],e=[1e9,-1e9];let q,A=[];[0,.3,.6,1].forEach(p=>{q=get(id,key,p,o);const c=Math.cos(q.yaw*P.R),s=Math.sin(q.yaw*P.R),L=[];for(const k in q.S.pc)L.push(...P.pts(q.M.pcs.find(z=>z.id===k),q.S.pc[k]));q.S.box.forEach(z=>z.k==='ball'?0:z.k==='cup'?P.cupP(z).forEach(f=>L.push(...f)):P.boxP(z).forEach(f=>L.push(...f)));L.forEach(v=>A.push([v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]))});
  const C=Math.cos(q.pit),S=Math.sin(q.pit);A.forEach(t=>{t.forEach((v,i)=>{b[i]=Math.min(b[i],v);b[i+3]=Math.max(b[i+3],v)});const y=t[1]*C-t[2]*S;e[0]=Math.min(e[0],y);e[1]=Math.max(e[1],y)});const z=(b[2]+b[5])/2;
  return V[n]={x:(b[0]+b[3])/2,y:((e[0]+e[1])/2+z*S)/C,z,w:(b[3]-b[0])/2,h:(e[1]-e[0])/2,d:(b[5]-b[2])/2,top:b[4],pit:q.pit}}
 return{get,fit,osc}})();
