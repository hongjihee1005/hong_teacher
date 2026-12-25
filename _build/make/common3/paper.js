/* 종이 모형 공용(3학년 발명 설계 세 쪽): 본(펼친 그림, mm) 하나로 입체·평면 그림·실제 크기 인쇄를 모두 그림.
   조각 {id,at:[쪽 x,y],panels:[면]} · 면 {id,p:[[x,y]…](y는 위쪽이 +, 그림 있는 쪽이 앞),par,h:[a,b] 접는 선,a 접는 각(+ 뒤로, - 앞으로),w:[a,b] 접는 때,glue 풀칠 자리,on:[조각,면] 붙는 곳,c 색,holes,mk 무늬}
   모형 {pcs:[조각],fin(id,v) 다 만든 자리,show(차례,p) → {pc:{id:{m,k,a}},box:[…]}} */
const PAP=(function(){
 const R=Math.PI/180,cl=x=>Math.max(0,Math.min(1,x)),sm=(p,a,b)=>{const q=cl((p-a)/(b-a));return q*q*(3-2*q)},lerp=(a,b,t)=>a+(b-a)*t;
 /* 행렬 [r00 r01 r02 tx, r10 …] */
 const mul=(a,b)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)o.push(a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j]+(j===3?a[i*4+3]:0));return o};
 const ap=(m,p)=>[0,4,8].map(i=>m[i]*p[0]+m[i+1]*p[1]+m[i+2]*(p[2]||0)+m[i+3]);
 const tr=(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z];
 const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const rot=(o,u,t)=>{const L=Math.hypot(...u)||1,[x,y,z]=u.map(v=>v/L),c=Math.cos(t),s=Math.sin(t),k=1-c,m=[c+x*x*k,x*y*k-z*s,x*z*k+y*s,0,y*x*k+z*s,c+y*y*k,y*z*k-x*s,0,z*x*k-y*s,z*y*k+x*s,c+z*z*k,0],q=ap(m,o);m[3]=o[0]-q[0];m[7]=o[1]-q[1];m[11]=o[2]-q[2];return m};
 /* 본의 점 o가 to에, 본의 x·y 방향이 X·Y에 오도록 */
 const put=(o,to,X,Y)=>{const Z=cr(X,Y);return[X[0],Y[0],Z[0],to[0]-X[0]*o[0]-Y[0]*o[1],X[1],Y[1],Z[1],to[1]-X[1]*o[0]-Y[1]*o[1],X[2],Y[2],Z[2],to[2]-X[2]*o[0]-Y[2]*o[1]]};
 const quat=m=>{const t=m[0]+m[5]+m[10];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(m[9]-m[6])/s,(m[2]-m[8])/s,(m[4]-m[1])/s,s/4]}else if(m[0]>m[5]&&m[0]>m[10]){const s=Math.sqrt(1+m[0]-m[5]-m[10])*2;q=[s/4,(m[1]+m[4])/s,(m[2]+m[8])/s,(m[9]-m[6])/s]}else if(m[5]>m[10]){const s=Math.sqrt(1+m[5]-m[0]-m[10])*2;q=[(m[1]+m[4])/s,s/4,(m[6]+m[9])/s,(m[2]-m[8])/s]}else{const s=Math.sqrt(1+m[10]-m[0]-m[5])*2;q=[(m[2]+m[8])/s,(m[6]+m[9])/s,s/4,(m[4]-m[1])/s]}return q};
 /* 두 자리 사이(본의 점 c가 곧게 옮겨 감) */
 const mix=(a,b,t,c)=>{if(t<=0)return a;if(t>=1)return b;const p=quat(a);let q=quat(b),d=p.reduce((s,v,i)=>s+v*q[i],0);if(d<0){q=q.map(v=>-v);d=-d}const w=Math.acos(Math.min(1,d)),s=Math.sin(w),e=s<1e-4?p.map((v,i)=>lerp(v,q[i],t)):p.map((v,i)=>(v*Math.sin((1-t)*w)+q[i]*Math.sin(t*w))/s),[x,y,z,k]=e,m=[1-2*(y*y+z*z),2*(x*y-z*k),2*(x*z+y*k),0,2*(x*y+z*k),1-2*(x*x+z*z),2*(y*z-x*k),0,2*(x*z-y*k),2*(y*z+x*k),1-2*(x*x+y*y),0],A=ap(a,c),B=ap(b,c),Q=ap(m,c);[3,7,11].forEach((j,i)=>m[j]=lerp(A[i],B[i],t)-Q[i]);return m};
 const area=P=>P.reduce((s,q,i)=>{const r=P[(i+1)%P.length];return s+q[0]*r[1]-r[0]*q[1]},0)/2;
 const mid=P=>{const x=P.map(q=>q[0]),y=P.map(q=>q[1]);return[(Math.min(...x)+Math.max(...x))/2,(Math.min(...y)+Math.max(...y))/2]};
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 /* 굽은 선 */
 const qd=(a,c,b,n)=>Array.from({length:n||8},(q,i)=>{const t=(i+1)/(n||8),u=1-t;return[u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]});
 /* 조각 다듬기: 면은 반시계, 접는 선에서 어느 쪽으로 도는지 */
 function piece(o){o.by={};o.panels.forEach((q,i)=>{q.id=q.id||'p'+i;if(area(q.p)<0)q.p.reverse();o.by[q.id]=q;q.h=q.h||null;if(q.h){const[a,b]=q.h,c=q.p.reduce((s,v)=>[s[0]+v[0]/q.p.length,s[1]+v[1]/q.p.length],[0,0]);q.sg=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0?-1:1}});
  const all=o.panels.reduce((s,q)=>s.concat(q.p),[]);o.c=mid(all);o.b=[Math.min(...all.map(q=>q[0])),Math.min(...all.map(q=>q[1])),Math.max(...all.map(q=>q[0])),Math.max(...all.map(q=>q[1]))];return o}
 /* 접힌 정도 k(0~1)일 때 면마다의 자리. a: 면마다 접는 각의 배율, tuck: 풀칠 자리를 살짝 안으로 */
 function pose(o,k,root,a,tuck){const M={};o.panels.forEach(q=>{if(!q.h){M[q.id]=root;return}const w=q.w||[0,1],f=a&&a[q.id]!=null?a[q.id]:1,g=q.a*sm(k,w[0],w[1])*f+(tuck&&q.glue?Math.sign(q.a)*2.5*sm(k,w[0],w[1]):0),[s,e]=q.h;M[q.id]=mul(M[q.par],rot([s[0],s[1],0],[e[0]-s[0],e[1]-s[1],0],q.sg*g*R))});return M}
 /* 그림 있는 쪽을 위로 하여 책상에 눕힘 */
 const lay=(o,x,z,yaw)=>{const c=Math.cos((yaw||0)*R),s=Math.sin((yaw||0)*R);return put(o.c,[x,.6,z],[c,0,-s],[-s,0,-c])};
 const pts=(o,st)=>{const M=pose(o,st.k==null?1:st.k,st.m,st.a),A=[];o.panels.forEach(q=>q.p.forEach(p=>A.push(ap(M[q.id],p))));return A};
 /* 가장 낮은 점이 책상에 닿게 */
 const rest=(o,st)=>{const y=Math.min(...pts(o,st).map(p=>p[1]));st.m=mul(tr(0,.6-y,0),st.m);return st};
 /* 눕힌 본 → 돌려 세우며 접기 */
 function fold(o,p,fin,x,z,yaw){const t=sm(p,.04,.34),a=lay(o,x,z,yaw),b=mul(tr(x,0,z),fin.slice()),c=ap(b,o.c);b[3]+=x-c[0];b[11]+=z-c[2];return rest(o,{m:mix(a,b,t,o.c),k:cl((p-.24)/.7)})}
 /* ── 선: 접는 선과 자르는 선 나누기 ── */
 function lines(o){const H=o.panels.filter(q=>q.h),cut=[],f=[];H.forEach(q=>f.push({s:q.h,a:q.a}));
  o.panels.forEach(q=>q.p.forEach((a,i)=>{const b=q.p[(i+1)%q.p.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1e-6)return;const u=[(b[0]-a[0])/L,(b[1]-a[1])/L];let S=[[0,L]];H.forEach(h=>{if(h!==q&&h.par!==q.id)return;const t=h.h.map(p=>[(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1],Math.abs((p[0]-a[0])*u[1]-(p[1]-a[1])*u[0])]);if(t[0][1]>.05||t[1][1]>.05)return;const x=Math.min(t[0][0],t[1][0]),y=Math.max(t[0][0],t[1][0]);S=S.reduce((r,s)=>{if(y<=s[0]+.05||x>=s[1]-.05)return r.concat([s]);if(x>s[0]+.05)r.push([s[0],x]);if(y<s[1]-.05)r.push([y,s[1]]);return r},[])});S.forEach(s=>cut.push([[a[0]+u[0]*s[0],a[1]+u[1]*s[0]],[a[0]+u[0]*s[1],a[1]+u[1]*s[1]]]))}));return{cut,fold:f}}
 /* 자르는 선을 이어 테두리 하나로 */
 function outline(o){const C=lines(o).cut.slice(),O=[];while(C.length){const s=C.shift(),P=[s[0]];let e=s[1],d=[s[1][0]-s[0][0],s[1][1]-s[0][1]],g=0;while(g++<2000&&Math.hypot(e[0]-P[0][0],e[1]-P[0][1])>.08){P.push(e);let b=-1,bt=9;C.forEach((q,i)=>{if(Math.hypot(q[0][0]-e[0],q[0][1]-e[1])<.08){const v=[q[1][0]-q[0][0],q[1][1]-q[0][1]],t=Math.atan2(d[0]*v[1]-d[1]*v[0],d[0]*v[0]+d[1]*v[1]);if(t<bt){bt=t;b=i}}});if(b<0)break;const q=C.splice(b,1)[0];d=[q[1][0]-q[0][0],q[1][1]-q[0][1]];e=q[1]}O.push(P)}return O.sort((a,b)=>Math.abs(area(b))-Math.abs(area(a)))[0]}
 /* ── 상자·판 같은 곁 물건: 여섯 면 ── */
 function boxP(b){const[x,y,z]=b.p,[w,h,d]=b.s.map(v=>v/2),m=b.r?mul(tr(x,y,z),rot([0,0,0],[0,1,0],b.r*R)):tr(x,y,z),q=(...a)=>a.map(s=>ap(m,[s[0]*w,s[1]*h,s[2]*d]));return[q([-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]),q([1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]),q([1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]),q([-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]),q([-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]),q([-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1])]}
 /* 둥근 그릇(평면 그림용 옆면 조각) r0 바닥 r1 입구 */
 function cupP(b){const[x,y,z]=b.p,[r0,h,r1]=b.s,A=[],n=16;for(let i=0;i<n;i++){const s=i/n*2*Math.PI,t=(i+1)/n*2*Math.PI,q=(r,a,H)=>[x+Math.cos(a)*r,y+H,z+Math.sin(a)*r];A.push([q(r1,s,h),q(r1,t,h),q(r0,t,0),q(r0,s,0)])}if(b.f)A.push(Array.from({length:n},(q,i)=>{const s=-i/n*2*Math.PI,r=r0+(r1-r0)*b.f;return[x+Math.cos(s)*r,y+h*b.f,z+Math.sin(s)*r]}));return A}
 const shade=(c,k)=>{const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'#'+((1<<24)|(f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).slice(1)};
 /* 모형의 한 모습 → 보이는 면 목록(뒤에서 앞으로). view {yaw,pit} */
 function polys(md,S,view){const cy=Math.cos(view.yaw*R),sy=Math.sin(view.yaw*R),cp=Math.cos(view.pit),sp=Math.sin(view.pit),pj=v=>{const x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy;return[x,-(v[1]*cp-z*sp),v[1]*sp+z*cp]},F=[];
  const add=(P,c,bk,o)=>{const Q=P.map(pj);let n=[0,0,0];Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])});const L=Math.hypot(...n)||1;n=n.map(v=>v/L);const fr=n[2]<0;if(o&&o.solid&&!fr)return;const N=fr?n:n.map(v=>-v),li=.86+.17*Math.max(0,N[1])+.07*N[0];F.push(Object.assign({Q,n:N,d:-(N[0]*Q[0][0]+N[1]*Q[0][1]+N[2]*Q[0][2]),c:shade(fr?c:bk,li),fr,bb:[Math.min(...Q.map(q=>q[0])),Math.min(...Q.map(q=>q[1])),Math.max(...Q.map(q=>q[0])),Math.max(...Q.map(q=>q[1]))],z:Q.reduce((s,q)=>s+q[2],0)/Q.length},o||{}))};
  (S.box||[]).filter(b=>b.k!=='ball').forEach(b=>(b.k==='cup'?cupP(b):boxP(b)).forEach(P=>add(P,b.c,shade(b.c,.8),{solid:b.k!=='cup',op:b.op})));
  md.pcs.forEach(o=>{const s=S.pc[o.id];if(!s)return;const M=pose(o,s.k==null?1:s.k,s.m,s.a,1);o.panels.forEach(q=>{if(q.glue&&q.on&&S.pc[q.on[0]]&&(s.k==null||s.k===1))return;const c=(S.col&&S.col[o.id+'.'+q.id])||(S.col&&S.col[o.id])||q.c||o.col;add(q.p.map(p=>ap(M[q.id],p)),c,shade(c,1.08),{tape:o.tape,op:S.op&&S.op[o.id]!=null?S.op[o.id]:o.tape?.42:null,ho:(q.holes||[]).map(h=>h.map(p=>pj(ap(M[q.id],p)))),mk:(q.mk||[]).map(m=>({c:m.c,w:m.w,f:m.f,Q:m.p.map(p=>pj(ap(M[q.id],p)))})),pid:o.id,qid:q.id})})});
  /* 앞뒤 차례: 두 면씩 견줘 정함 */
  const n=F.length,out=[],E=F.map(()=>[]),I=F.map(()=>0),side=(a,b)=>{let mn=1e9,mx=-1e9;a.Q.forEach(p=>{const t=b.n[0]*p[0]+b.n[1]*p[1]+b.n[2]*p[2]+b.d;mn=Math.min(mn,t);mx=Math.max(mx,t)});return[mn,mx]},T=.75,ed=(i,j)=>{E[i].push(j);I[j]++};
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=F[i],b=F[j];if(Math.min(a.bb[2],b.bb[2])-Math.max(a.bb[0],b.bb[0])<.3||Math.min(a.bb[3],b.bb[3])-Math.max(a.bb[1],b.bb[1])<.3)continue;
   const[x,y]=side(a,b),[u,v]=side(b,a),lo=-y,hi=-x,lo2=-v,hi2=-u;let r=0;if(hi-lo<.2&&Math.abs(hi)<T)r=Math.abs(hi+lo)>.3?(hi+lo<0?1:-1):a.z<b.z?1:-1;else if(hi<T&&lo<-T)r=1;else if(lo>-T&&hi>T)r=-1;else if(lo2>-T&&hi2>T)r=1;else if(hi2<T&&lo2<-T)r=-1;else r=a.z<b.z?1:-1;r>0?ed(i,j):ed(j,i)}
  const left=new Set(F.map((q,i)=>i));while(left.size){let b=-1;left.forEach(i=>{if(I[i]<=0&&(b<0||F[i].z<F[b].z))b=i});if(b<0)left.forEach(i=>{if(b<0||F[i].z<F[b].z)b=i});left.delete(b);out.push(F[b]);E[b].forEach(j=>I[j]--)}
  return{F:out,pj}}
 /* 세우는 이름표: 가운데를 접어 책상에 세움 */
 const tagP=(at,h)=>{h=h||22;return piece({id:'N',name:'이름표',col:'#FFFDF6',nop:!at,th:h,at:at||[0,0],panels:[{id:'f',p:rect(0,0,54,h),mk:[{c:'#B7A88C',w:.7,p:[[5,h*.22],[49,h*.22]]},{c:'#B7A88C',w:.7,p:[[5,h*.57],[49,h*.57]]}]},{id:'b',par:'f',h:[[0,h],[54,h]],a:132,p:rect(0,h,54,h)}]})};
 return{tagP,R,cl,sm,lerp,mul,ap,tr,rot,put,mix,area,mid,rect,qd,piece,pose,lay,pts,rest,fold,lines,outline,boxP,cupP,shade,polys}})();
