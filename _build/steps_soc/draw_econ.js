/* ---- 차근차근 경제: 주고받기. draw_bio.js의 B.cyc·B.pic을 함께 씀 ---- */
/* swap: a·b {o 그림, n 이름, k}, r [{t 글, d 1 오른쪽으로|-1 왼쪽으로, k, q 물음표}], w 사이 너비 */
B.swap=b=>{const S=b.S||340,g=b.w||470,H=S+(b.r.length>2?60:0),z=b.z||50,W=2*S+g,n=b.r.length;let s='';[b.a,b.b].forEach((q,i)=>{const x=4+i*(S+g),y=4+(H-S)/2,c=q.o.endsWith('_s')?CYP(q.o,x,y,S,S):FIT(q.o,x+S/2,y+S-24-(S-48-FIT(q.o,0,0,S-44,S-48).h)*.4,S-44,S-48).s;s+=G(R(x,y,S,S,26,'#eef5e6','#d8cfb8',4)+c+T(x+S/2,y+S+46,q.n,Math.min(54,(S+60)/tw(q.n,1)),{c:C.brown}),q.k)});
 b.r.forEach((q,i)=>{const y=4+H*(i+.5)/n+22,x0=4+S+22,x1=x0+g-44,c=q.d>0?C.pink:C.blue;s+=G(q.d>0?AR(x0,y,x1,y,c,18):AR(x1,y,x0,y,c,18),q.q?0:q.k);if(q.q)s+=QB(4+S+g/2,y-50,72,q.k);s+=TG(q.t,4+S+g/2,y-50,Math.min(z,(g-70)/tw(q.t,1)),{k:q.k,c})});return {w:W+8,h:H+96,s,fz:z}};
