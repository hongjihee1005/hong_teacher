/* ===== 분수의 계산 그림판(_build/steps_math/draw_frac.js) ===== */
const FSZ=/*@FSZ@*/{};
/* 물건 그림 n, 너비 w, lab 아래 이름 */
B.img=b=>{const [iw,ih]=FSZ[b.n],w=b.w||420,h=w*ih/iw,z=b.z||50;let s=`<image href="img/fcalc/${b.n}.webp" width="${w}" height="${h.toFixed(1)}"/>`;if(b.lab)s+=T(w/2,h+z*.8,b.lab,z,{c:C.brown});
 return {w:Math.max(w,b.lab?tw(b.lab,z):0),h:h+(b.lab?z*1.4:0),s:G(s,b.k),fz:z}};
/* 색깔 막대(1이 여러 개): rows:[{d 한 개를 나눈 수, u 막대 수, seg:[{n,c,k,x(지우는 차례)}], lab, k0, sp:{d,k}, br:[{f,t,k,lab,c}](1/d 단위 묶음)}]. join=1이면 붙여서 긴 띠로 */
B.ub=b=>{const mu=Math.max(...b.rows.map(r=>r.u||1)),gp=b.join?0:22,W=b.w||(mu>2?1180:1000),U=(W-gp*(mu-1))/mu,h=b.h||(mu>1?84:96),g=b.g||36,bz=b.z||60,lw=b.lw!=null?b.lw:b.rows.some(r=>r.lab)?170:8;let s='',y=8;
 b.rows.forEach(r=>{const c=U/r.d,X=i=>lw+Math.floor(i/r.d)*(U+gp)+(i%r.d)*c,XE=i=>i<=0?lw:X(i-1)+c,N=(r.u||1)*r.d,bt=(r.br||[]).some(q=>!q.up)?bz*1.35:0,tp=(r.br||[]).some(q=>q.up)?bz*1.35:0;y+=tp;let p=0;
  for(let i=0;i<N;i++)s+=R(X(i),y,c,h,0,C.soft,null,0,K(r.k0));
  (r.seg||[]).forEach(e=>{for(let j=0;j<e.n;j++){const i=p+j;s+=R(X(i),y,c,h,0,C[e.c||'coral'],null,0,K(e.k||r.k0,+(j*.06).toFixed(2)))}p+=e.n});
  for(let i=1;i<N;i++)if(i%r.d)s+=Ln(X(i),y,X(i),y+h,'#fff',4,K(r.k0));
  if(r.sp)for(let i=0;i<(r.u||1);i++)for(let j=1;j<r.sp.d;j++)if(j*r.d%r.sp.d){const x=lw+i*(U+gp)+j*U/r.sp.d;s+=Ln(x,y+4,x,y+h-4,C.ink,3.5,' stroke-dasharray="9 8"'+K(r.sp.k))}
  p=0;(r.seg||[]).forEach(e=>{if(e.x)for(let j=0;j<e.n;j++){const x=X(p+j);s+=G(R(x+3,y+3,c-6,h-6,0,'#fff',C[e.c||'coral'],4,' fill-opacity=".86" stroke-dasharray="10 8"')+Ln(x+c*.2,y+h*.78,x+c*.8,y+h*.22,C.pink,6),e.x,+(j*.06).toFixed(2))}p+=e.n});
  for(let i=0;i<(r.u||1);i++)s+=R(lw+i*(U+gp),y,U,h,b.join?0:8,'none',C.grey,4,K(r.k0));
  (r.br||[]).forEach(q=>{const a=q.f?X(q.f):lw,z=XE(q.t),yy=q.up?y-14:y+h+14,dy=q.up?-20:20,cc=C[q.c||'pink'];s+=G(P(`M${a+5} ${yy}v${dy}H${z-5}v${-dy}`,cc,6)+(q.lab!=null?(()=>{const e=eqRow(Array.isArray(q.lab)?[{f:q.lab,c:cc}]:[{a:String(q.lab),c:cc}],Array.isArray(q.lab)?bz*.95:bz*.9);return `<g transform="translate(${((a+z)/2-e.w/2).toFixed(1)},${(q.up?yy+dy-e.h-4:yy+dy+6).toFixed(1)})">${e.s}</g>`})():''),q.k)});
  if(r.lab){if(Array.isArray(r.lab)){const e=eqRow([{f:r.lab,c:C.brown}],bz);s+=G(`<g transform="translate(${(lw-26-e.w).toFixed(1)},${(y+h/2-e.h/2).toFixed(1)})">${e.s}</g>`,r.lk||r.k0)}else s+=T(lw-26,y+h/2,r.lab,bz,{a:'end',c:C.brown,k:r.lk||r.k0})}
  y+=h+bt+((r.br||[]).some(q=>!q.up&&Array.isArray(q.lab))?bz*.95:0)+g});
 return {w:lw+W+8,h:y-g+8,s,fz:bz*.82}};
/* 정사각형(넓이 1): c칸 × r줄, a=세로로 칠한 칸, b=가로로 칠한 줄. ka 먼저 칠함, kb 겹쳐 칠함, kg 가로줄 나누기. 겹친 곳이 곱. uc·ur=정사각형 수(대분수) */
B.am=b=>{const uc=b.uc||1,ur=b.ur||1,S=(b.S||480)/Math.max(ur,uc*.72),cw=S/b.c,ch=S/b.r,x0=b.lb?150:10,y0=b.la?b.la.length>0?128:70:10,Wd=S*uc,Hd=S*ur;let s='';
 s+=R(x0,y0,Wd,Hd,0,'#fff');if(!b.nb)s+=R(x0,y0,cw*b.a,Hd,0,C.blue2,null,0,K(b.ka));
 if(b.b)s+=R(x0,y0,cw*b.a,ch*b.b,0,C.coral,null,0,K(b.kb));
 for(let i=1;i<b.c*uc;i++)s+=Ln(x0+i*cw,y0,x0+i*cw,y0+Hd,C.blue,i%b.c?3:0,K(b.kc));for(let j=1;j<b.r*ur;j++)s+=Ln(x0,y0+j*ch,x0+Wd,y0+j*ch,C.blue,j%b.r?3:0,K(b.kg||b.kb));
 for(let i=0;i<uc;i++)for(let j=0;j<ur;j++)s+=R(x0+i*S,y0+j*S,S,S,0,'none',C.ink,6);
 const br=(f,k,g)=>{const e=eqRow([{f:f,c:C.brown}],56);return G(g(e),k)};
 if(b.la)s+=br(b.la,b.ka,e=>P(`M${x0+4} ${y0-14}v-14H${x0+cw*b.a-4}v14`,C.blue,5)+`<g transform="translate(${(x0+cw*b.a/2-e.w/2).toFixed(1)},${(y0-28-e.h*.78).toFixed(1)}) scale(.76)">${e.s}</g>`);
 if(b.lb)s+=br(b.lb,b.kb,e=>P(`M${x0-14} ${y0+4}h-14V${y0+ch*b.b-4}h14`,C.coral,5)+`<g transform="translate(${(x0-44-e.w).toFixed(1)},${(y0+ch*b.b/2-e.h/2).toFixed(1)})">${e.s}</g>`);
 return {w:x0+Wd+10,h:y0+Hd+10,s,fz:48}};
/* 수직선에서 뛰기: max까지, 1을 d로 나눔, hops:[{f,t,k,lab,c}] 1/d 단위, lb=1이면 작은 눈금에도 분수, tk 눈금 간격 */
B.jp=b=>{const W=b.w||1300,x0=50,N=Math.round(b.max*b.d),u=W/N,z=b.z||52,y=b.hops?150:30;let s=Ln(x0-20,y,x0+W+34,y,C.ink,6);
 for(let i=0;i<=N;i++){const big=i%b.d===0;s+=Ln(x0+i*u,y-(big?26:15),x0+i*u,y+(big?26:15),C.ink,big?6:4);
  if(big)s+=T(x0+i*u,y+62,i/b.d+(b.un||''),z);else if(b.lb&&(b.lb===1||b.lb.includes(i))){const e=eqRow([{f:[i%b.d,b.d,...(i>b.d?[Math.floor(i/b.d)]:[])],c:C.brown}],z*.8);s+=`<g transform="translate(${(x0+i*u-e.w/2).toFixed(1)},${y+26})">${e.s}</g>`}}
 (b.hops||[]).forEach(q=>{const a=x0+q.f*u,t=x0+q.t*u,c=C[q.c||'coral'],m=(a+t)/2,H=Math.min(118,Math.abs(t-a)*.55+34);s+=G(P(`M${a} ${y-10}Q${m} ${y-10-H*1.25} ${t} ${y-12}`,c,8)+P(`M${t-20*Math.sign(t-a)} ${y-36}L${t} ${y-12}L${t-32*Math.sign(t-a)} ${y-12}`,c,7)+(q.lab!=null?T(m,y-H*.66-38,q.lab,z*.86,{c}):''),q.k)});
 return {w:x0+W+44,h:y+(b.lb?120:96),s,fz:z*.8}};
/* 피자: items:[{d 조각 수, n 남은 조각, k, lab, hl:[{n,k,c}]}] */
B.pz=b=>{const r=b.r||150,z=b.z||54,gp=b.gp!=null?b.gp:60;let s='',x=8;b.items.forEach(it=>{const cx=x+r,cy=r+8,pt=(a,q)=>[cx+q*Math.sin(a),cy-q*Math.cos(a)].map(v=>v.toFixed(1)).join(' '),A=i=>i/it.d*Math.PI*2,sl=(i,q,f,ex)=>it.d===1?`<circle cx="${cx}" cy="${cy}" r="${q}" fill="${f}"${ex||''}/>`:P(`M${cx} ${cy}L${pt(A(i),q)}A${q} ${q} 0 0 1 ${pt(A(i+1),q)}Z`,null,0,f,ex);let g=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f6fa" stroke="${C.line}" stroke-width="5" stroke-dasharray="12 10"/>`;
  for(let i=0;i<it.n;i++){const kk=it.ks?it.ks[i]:0,m=(A(i)+A(i+1))/2;let e=sl(i,r,'#c98a45')+sl(i,r*.88,'#f9cf63');const pp=it.d===1?[[.5,.5],[1.8,.55],[3,.5],[4.2,.58],[5.4,.5]]:it.d<4?[[m-.3,.6],[m+.35,.42]]:[[m,.56]];pp.forEach(([a,q])=>{const [px,py]=pt(a,r*q).split(' ');e+=`<circle cx="${px}" cy="${py}" r="${r*.1}" fill="#dc5a4a"/>`});g+=G(e,kk,i*.08)}
  (it.hl||[]).forEach(h=>{let e='';for(let i=h.f||0;i<(h.f||0)+h.n;i++)e+=sl(i,r,C[h.c||'pink'],' fill-opacity=".42"');g+=G(e,h.k)});
  if(it.d>1)for(let i=0;i<it.d;i++)g+=Ln(cx,cy,...pt(A(i),r).split(' ').map(Number),i<it.n||(i===it.n&&it.n)||(!i&&it.n)?'#fff':C.line,i<=it.n?6:3);
  if(it.lab!=null){if(Array.isArray(it.lab)){const e=eqRow([{f:it.lab,c:C.brown}],z);g+=`<g transform="translate(${(cx-e.w/2).toFixed(1)},${2*r+18})">${e.s}</g>`}else g+=T(cx,2*r+56,it.lab,z,{c:C.brown})}
  s+=G(g,it.k);x+=2*r+gp});return {w:x-gp+8,h:2*r+16+(b.items.some(i=>Array.isArray(i.lab))?z*2.2:b.items.some(i=>i.lab!=null)?84:0),s,fz:z*.82}};
/* 눈금 컵: items:[{d 눈금 수(1 L), n, c, k, lab, x}] */
B.cup=b=>{const h=b.h||330,w=b.cw||190,z=b.z||54,gp=b.gp!=null?b.gp:80;let s='',x=10;b.items.forEach((it,q)=>{const y0=14,v=h*it.n/it.d,c=it.c||'#9ad0f5';let g=P(`M${x} ${y0}V${y0+h-16}q0 16 16 16H${x+w-16}q16 0 16 -16V${y0}`,null,0,'#f7fbff');
  g+=G(P(`M${x+5} ${y0+h-v}V${y0+h-16}q0 12 12 12H${x+w-17}q12 0 12 -12V${y0+h-v}Z`,null,0,c)+`<ellipse cx="${x+w/2}" cy="${y0+h-v}" rx="${w/2-5}" ry="9" fill="#fff" fill-opacity=".45"/>`,it.fk);
  for(let i=1;i<=it.d;i++)g+=Ln(x+6,y0+h-h*i/it.d,x+w*(i===it.d?.42:.28),y0+h-h*i/it.d,C.grey,i===it.d?5:4);
  g+=P(`M${x} ${y0-8}V${y0+h-16}q0 16 16 16H${x+w-16}q16 0 16 -16V${y0-8}`,'#7f93ad',7)+T(x+w-10,y0+24,'1 L',34,{a:'end',c:C.grey});
  if(it.lab!=null){const e=Array.isArray(it.lab)?eqRow([{f:it.lab,c:C.brown},{a:' L',c:C.brown}],z):eqRow([{a:it.lab,c:C.brown}],z);g+=`<g transform="translate(${(x+w/2-e.w/2).toFixed(1)},${y0+h+14})">${e.s}</g>`}
  s+=G(g,it.k);x+=w+gp});return {w:x-gp+10,h:h+30+(b.items.some(i=>i.lab!=null)?z*2.2:0),s,fz:z*.82}};
/* 글 카드 고르기 */
B.cards=b=>{const n=b.items.length,cw=b.cw||300,ch=b.ch||130,gp=36,z=b.z||56;let s='';b.items.forEach((it,i)=>{const x=i*(cw+gp)+10,t=it.v.replace(/^txt:/,'');s+=R(x,10,cw,ch,18,'#fff',C.line,4)+T(x+52,10+ch/2,i+1,z*.9,{c:C.blue})+T(x+cw/2+28,10+ch/2,t,z);if(it.hl)s+=R(x,10,cw,ch,18,'none',C.pink,9,K(it.hl))});return {w:n*(cw+gp)-gp+20,h:ch+20,s,fz:z*.9}};
