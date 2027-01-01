/* ---- 차근차근 사회: 지도 그림판(_build/steps_soc/draw.js) ---- */
const SP=/*@SPRITES@*/{};
/* 건물 하나를 가로 w, 세로 h 칸의 바닥 가운데에 맞춤 */
function SPR(n,cx,by,w,h){const q=SP[n];if(!q)throw Error('그림 없음 '+n);const [x,y,bw,bh]=q.b,m=Math.min(w/bw,h/bh);return `<g transform="translate(${(cx-(x+bw/2)*m).toFixed(1)},${(by-(y+bh)*m).toFixed(1)}) scale(${m.toFixed(3)})">${q.s}</g>`}
/* 지도에 놓는 곳: 이름과 그림 */
const PL={학교:'school',병원:'hospitalb',경찰서:'police',기차역:'estation',박물관:'emuseum',방송국:'hstation',아파트:'apart','우리 집':'house',시청:'cityhall',공원:'park'};
function PLACE(n,cx,by,w,h){return PL[n]==='park'?SPR('tree',cx-w*.3,by,w*.42,h)+SPR('slide',cx+w*.16,by,w*.6,h*.74):SPR(PL[n],cx,by,w,h)}
/* 굵은 화살표 */
function AR(x1,y1,x2,y2,c,w){const a=Math.atan2(y2-y1,x2-x1),L=w*2.3,X=(d,r)=>(x2+Math.cos(a+d)*r).toFixed(1)+' '+(y2+Math.sin(a+d)*r).toFixed(1);return Ln(x1,y1,x2-Math.cos(a)*L*.8,y2-Math.sin(a)*L*.8,c,w)+P(`M${x2} ${y2}L${X(Math.PI-.52,L*1.15)}L${X(Math.PI+.52,L*1.15)}z`,c,w*.35,c)}
/* 방위표: ks={n,e,s,w} 글자가 나타나는 차례(0=처음부터), q:'s' 그 자리는 빈 네모로 두었다가 k에 답 */
const DN={n:'북',e:'동',s:'남',w:'서'},DC={n:'pink',e:'coral',s:'green',w:'blue'};
function COMP(S,o={}){const c=S/2,r=S*.27,z=o.z||S*.17,ks=o.ks||{};let s=Ln(c-r,c,c+r,c,C.brown,S*.022)+Ln(c,c+r,c,c-r*.7,C.brown,S*.022)+P(`M${c} ${c-r*1.1}L${c-r*.3} ${c-r*.42}H${c+r*.3}z`,C.pink,S*.012,C.pink);
 const pos={n:[c,c-r*1.1-z*.66],e:[c+r+z*.72,c],s:[c,c+r+z*.7],w:[c-r-z*.72,c]};
 for(const d in pos){const [x,y]=pos[d],ask=o.q===d;if(ask)s+=R(x-z*.62,y-z*.62,z*1.24,z*1.24,z*.2,'#fff',C.pink,z*.07);s+=T(x,y,DN[d],ask?z*.92:z,{c:ask||!o.color?(ask?C.pink:C.brown):C[DC[d]],k:ask?o.k:ks[d]})}return s}
B.comp=b=>{const S=b.S||520;return {w:S,h:S,s:G(COMP(S,{...b,color:b.color!==false}),b.k0),fz:b.z||S*.17}};
/* 마을 지도 3×3: g=줄마다 세 곳(''=빈 풀밭), comp:방위표(1 처음부터, {k:n} 나중에), hl:[{at:[줄,칸],k,c,x}], ar:[{f,t,k,c}], ask:[{at,k}] 이름을 가렸다가 보임 */
B.town=b=>{const cw=244,ch=170,rd=48,m=20,W=3*cw+2*rd+m*2,H=3*ch+2*rd+m*2,cp=b.comp?214:0,X=j=>m+j*(cw+rd),Y=i=>m+i*(ch+rd);
 let s=R(3,3,W+cp,H,26,'#f4ecd8','#cdb98d',5)+(cp?R(W-6,m,cp-m+9,H-m*2,18,'#fffaf0'):'');
 for(let i=0;i<2;i++)s+=Ln(m,Y(i)+ch+rd/2,W-m-4,Y(i)+ch+rd/2,'#fff',4,' stroke-dasharray="18 16"')+Ln(X(i)+cw+rd/2,m,X(i)+cw+rd/2,H-m,'#fff',4,' stroke-dasharray="18 16"');
 b.g.forEach((r,i)=>r.forEach((n,j)=>{const x=X(j),y=Y(i);s+=R(x,y,cw,ch,20,'#d5e8c0');(b.hl||[]).forEach(h=>{if(h.at[0]===i&&h.at[1]===j)s+=R(x,y,cw,ch,20,C[h.f||({coral:'coral2',blue:'blue2',pink:'pink2'}[h.c||'coral'])],C[h.c||'coral'],8,K(h.k,0,h.x))});
  if(!n)return;const a=(b.ask||[]).find(q=>q.at[0]===i&&q.at[1]===j);
  s+=PLACE(n,x+cw/2,y+ch-56,cw*.66,ch-72);const w=tw(n,38)+34;s+=R(x+cw/2-w/2,y+ch-51,w,45,22,'#fff',a?C.pink:null,4)+(a?T(x+cw/2,y+ch-28.5,'?',38,{c:C.pink,x:a.k}):'')+T(x+cw/2,y+ch-28.5,n,38,{c:a?C.pink:C.brown,k:a&&a.k})}));
 (b.ar||[]).forEach(a=>{const [i,j]=a.f,[p,q]=a.t,x1=X(j)+cw/2,y1=Y(i)+ch/2,x2=X(q)+cw/2,y2=Y(p)+ch/2,dx=Math.sign(x2-x1),dy=Math.sign(y2-y1),e=26,o=dy?cw*.38:0;s+=G(AR(dx?x1+dx*(cw/2-e):x1+o,dy?y1+dy*(ch/2-e-12):y1,dx?x2-dx*(cw/2-e):x2+o,dy?y2-dy*(ch/2-e-12):y2,C[a.c||'pink'],15),a.k)});
 if(cp)s+=G(`<g transform="translate(${W-6+(cp-m+9-172)/2},${H/2-86})">${COMP(172,{z:37})}</g>`,b.comp.k);
 return {w:W+cp+6,h:H+6,s,fz:38}};
/* 마주 본 두 친구: 위 친구는 아래를, 아래 친구는 위를 봄 */
B.face=b=>{const S=170,cx=560,Yc=300;const hd=(y,u,k)=>`<image href="${u}" x="${cx-S/2}" y="${y}" width="${S}" height="${S}" preserveAspectRatio="xMidYMid slice" clip-path="circle(50%)"/>`;
 const bub=(x,y,t,c,f,k)=>{const z=48,w=tw(t,z)+70;return G(P(`M${x+4} ${y-16}L${x-34} ${y+4}L${x+4} ${y+20}z`,null,0,f)+R(x,y-50,w,100,30,f)+T(x+w/2,y,t,z,{c}),k)};
 let s=R(cx-190,Yc-92,920,184,24,'#d5e8c0')+PLACE('학교',cx,Yc+38,190,118)+PLACE('병원',cx+500,Yc+38,190,112);
 [['학교',cx],['병원',cx+500]].forEach(([n,x])=>{const w=tw(n,40)+36;s+=R(x-w/2,Yc+42,w,46,23,'#fff')+T(x,Yc+65,n,40,{c:C.brown})});
 s+=hd(2,'img/boy.png')+hd(428,'img/girl.png')+G(AR(cx-120,70,cx-120,190,C.blue,11),b.k2)+G(AR(cx-120,530,cx-120,410,C.coral,11),b.k1);
 s+=bub(cx+135,86,'병원은 학교의 왼쪽에 있어.','#264a86',C.blue2,b.k2)+bub(cx+135,514,'병원은 학교의 오른쪽에 있어.','#a63c1e',C.coral2,b.k1);
 return {w:1300,h:604,s:`<g transform="translate(-370,0)">${s}</g>`,w:1130,fz:40}};
