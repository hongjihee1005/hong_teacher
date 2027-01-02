/* ---- 차근차근 사회: 지도 그림판(_build/steps_soc/draw.js) ---- */
const SP=/*@SPRITES@*/{},XV={};
/* 건물 하나를 가로 w, 세로 h 칸의 바닥 가운데에 맞춤 */
function SPR(n,cx,by,w,h){const q=SP[n];if(!q)throw Error('그림 없음 '+n);const [x,y,bw,bh]=q.b,m=Math.min(w/bw,h/bh);return `<g transform="translate(${(cx-(x+bw/2)*m).toFixed(1)},${(by-(y+bh)*m).toFixed(1)}) scale(${m.toFixed(3)})">${q.s}</g>`}
/* 지도에 놓는 곳: 이름과 그림 */
/* 비스듬히 위에서 본 건물(img3d/scene2.js) */
const OQ={집:'house','우리 집':'house',나무:'tree',학교:'school',병원:'hospital',경찰서:'police',기차역:'station',박물관:'museum',방송국:'tv',아파트:'apt',시청:'cityhall',공원:'park',숲:'grove',우체국:'post',도서관:'library',시장:'market',온천:'spa',가온시:'apt',나온시:'apt'};
const QOBJ=(n,cx,by,w,h)=>`<image href="img/map/${OQ[n]}_q.webp" x="${(cx-w/2).toFixed(1)}" y="${(by-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="xMidYMax meet"/>`;
/* 산 그늘 무늬를 겹침 */
const HILL=(x,y,w,h,o,ex)=>`<image href="img/map/hill.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" opacity="${o||.8}"${ex||''}/>`;
const PL={집:'house',나무:'tree',학교:'school',병원:'hospitalb',경찰서:'police',기차역:'estation',박물관:'emuseum',방송국:'hstation',아파트:'apart','우리 집':'house',시청:'cityhall',공원:'park'};
function PLACE(n,cx,by,w,h){if(OQ[n])return QOBJ(n,cx,by,w,h);return PL[n]==='park'?SPR('tree',cx-w*.3,by,w*.42,h)+SPR('slide',cx+w*.16,by,w*.6,h*.74):SPR(PL[n],cx,by,w,h)}
/* 굵은 화살표 */
function AR(x1,y1,x2,y2,c,w){const a=Math.atan2(y2-y1,x2-x1),L=w*2.3,X=(d,r)=>(x2+Math.cos(a+d)*r).toFixed(1)+' '+(y2+Math.sin(a+d)*r).toFixed(1);return Ln(x1,y1,x2-Math.cos(a)*L*.8,y2-Math.sin(a)*L*.8,c,w)+P(`M${x2} ${y2}L${X(Math.PI-.52,L*1.15)}L${X(Math.PI+.52,L*1.15)}z`,c,w*.35,c)}
/* 방위표: ks={n,e,s,w} 글자가 나타나는 차례(0=처음부터), q:'s' 그 자리는 빈 네모로 두었다가 k에 답 */
const DN={n:'북',e:'동',s:'남',w:'서'},DC={n:'pink',e:'coral',s:'green',w:'blue'};
function COMP(S,o={}){const c=S/2,r=S*.27,z=o.z||S*.17,ks=o.ks||{};let s=Ln(c-r,c,c+r,c,C.brown,S*.022)+Ln(c,c+r,c,c-r*.7,C.brown,S*.022)+P(`M${c} ${c-r*1.1}L${c-r*.3} ${c-r*.42}H${c+r*.3}z`,C.pink,S*.012,C.pink);
 const O4='nesw',sh=O4.indexOf(o.up||'n'),p4=[[c,c-r*1.1-z*.66],[c+r+z*.72,c],[c,c+r+z*.7],[c-r-z*.72,c]],pos={};[0,1,2,3].forEach(i=>pos[O4[(i+sh)%4]]=p4[i]);if(sh)s=`<g transform="rotate(${-90*sh} ${c} ${c})">${s}</g>`;
 for(const d in pos){const [x,y]=pos[d],ask=o.q===d;if(ask)s+=R(x-z*.62,y-z*.62,z*1.24,z*1.24,z*.2,'#fff',C.pink,z*.07);s+=T(x,y,DN[d],ask?z*.92:z,{c:ask||!o.color?(ask?C.pink:C.brown):C[DC[d]],k:ask?o.k:ks[d]})}return s}
B.comp=b=>{const S=b.S||520;return {w:S,h:S,s:G(COMP(S,{...b,color:b.color!==false}),b.k0),fz:b.z||S*.17}};
/* 마을 지도 3×3: g=줄마다 세 곳(''=빈 풀밭), comp:방위표(1 처음부터, {k:n} 나중에), hl:[{at:[줄,칸],k,c,x}], ar:[{f,t,k,c}], ask:[{at,k}] 이름을 가렸다가 보임 */
B.town=b=>{const cw=244,ch=170,rd=48,m=20,W=3*cw+2*rd+m*2,H=3*ch+2*rd+m*2,cp=b.comp?214:0,X=j=>m+j*(cw+rd),Y=i=>m+i*(ch+rd);
 let s=R(3,3,W+cp,H,26,b.air?'#a7acb3':'#ddd8cc',b.air?'#8b9098':'#cdb98d',5)+(cp?R(W-6,m,cp-m+9,H-m*2,18,'#fffaf0'):'');
 for(let i=0;i<2;i++)s+=Ln(m,Y(i)+ch+rd/2,W-m-4,Y(i)+ch+rd/2,'#fff',4,' stroke-dasharray="18 16"')+Ln(X(i)+cw+rd/2,m,X(i)+cw+rd/2,H-m,'#fff',4,' stroke-dasharray="18 16"');
 if(b.air)s+=[[.3,0,1],[.72,0,-1],[.16,1,-1],[.58,1,1]].map(([t,i,d])=>`<g transform="translate(${W*t},${Y(i)+ch+rd/2+d*11}) rotate(${d*90})">${OBJ('자동차','t',0,0,46,52)}</g>`).join('');
 b.g.forEach((r,i)=>r.forEach((n,j)=>{const x=X(j),y=Y(i);s+=R(x,y,cw,ch,b.air?12:20,b.air?'#b3d48c':'#cfe6b4',b.air?'#dcd8cc':'#f3efe4',b.air?6:7);(b.hl||[]).forEach(h=>{if(h.at[0]===i&&h.at[1]===j)s+=R(x,y,cw,ch,20,C[h.f||({coral:'coral2',blue:'blue2',pink:'pink2'}[h.c||'coral'])],C[h.c||'coral'],8,K(h.k,0,h.x))});
  if(!n){if(!b.air)s+=`<g opacity=".8">${QOBJ('숲',x+cw/2+(i*j%2?-44:40),y+ch-26,150,118)+QOBJ('숲',x+(i*j%2?cw-50:48),y+ch-14,84,62)}</g>`;return}const a=(b.ask||[]).find(q=>q.at[0]===i&&q.at[1]===j);
  const no=(b.no||[]).findIndex(q=>q[0]===i&&q[1]===j);if(b.air){s+=TOPV(n,x+cw/2,y+ch/2,150);if(no>=0)s+=NUM(x+34,y+34,no+1);return}
  s+=PLACE(n,x+cw/2,y+ch-42,cw*.96,ch-42);const w=tw(n,38)+34;s+=R(x+cw/2-w/2,y+ch-51,w,45,22,'#fff',a?C.pink:null,4)+(a?T(x+cw/2,y+ch-28.5,'?',38,{c:C.pink,x:a.k}):'')+T(x+cw/2,y+ch-28.5,n,38,{c:a?C.pink:C.brown,k:a&&a.k})}));
 (b.ar||[]).forEach(a=>{const [i,j]=a.f,[p,q]=a.t,x1=X(j)+cw/2,y1=Y(i)+ch/2,x2=X(q)+cw/2,y2=Y(p)+ch/2,dx=Math.sign(x2-x1),dy=Math.sign(y2-y1),e=26,o=dy?cw*.38:0;s+=G(AR(dx?x1+dx*(cw/2-e):x1+o,dy?y1+dy*(ch/2-e-12):y1,dx?x2-dx*(cw/2-e):x2+o,dy?y2-dy*(ch/2-e-12):y2,C[a.c||'pink'],15),a.k)});
 if(cp)s+=G(`<g transform="translate(${W-6+(cp-m+9-172)/2},${H/2-86})">${COMP(172,{z:37,up:b.up})}</g>`,b.comp.k);
 return {w:W+cp+6,h:H+6,s,fz:38}};
/* 마주 본 두 친구: 위 친구는 아래를, 아래 친구는 위를 봄 */
B.face=b=>{const S=170,cx=560,Yc=300;const hd=(y,u,k)=>`<image href="${u}" x="${cx-S/2}" y="${y}" width="${S}" height="${S}" preserveAspectRatio="xMidYMid slice" clip-path="circle(50%)"/>`;
 const bub=(x,y,t,c,f,k)=>{const z=48,w=tw(t,z)+70;return G(P(`M${x+4} ${y-16}L${x-34} ${y+4}L${x+4} ${y+20}z`,null,0,f)+R(x,y-50,w,100,30,f)+T(x+w/2,y,t,z,{c}),k)};
 let s=R(cx-190,Yc-92,920,184,24,'#d5e8c0')+PLACE('학교',cx,Yc+38,190,118)+PLACE('병원',cx+500,Yc+38,190,112);
 [['학교',cx],['병원',cx+500]].forEach(([n,x])=>{const w=tw(n,40)+36;s+=R(x-w/2,Yc+42,w,46,23,'#fff')+T(x,Yc+65,n,40,{c:C.brown})});
 s+=hd(2,'img/boy.png')+hd(428,'img/girl.png')+G(AR(cx-120,70,cx-120,190,C.blue,11),b.k2)+G(AR(cx-120,530,cx-120,410,C.coral,11),b.k1);
 s+=bub(cx+135,86,'병원은 학교의 왼쪽에 있어.','#264a86',C.blue2,b.k2)+bub(cx+135,514,'병원은 학교의 오른쪽에 있어.','#a63c1e',C.coral2,b.k1);
 return {w:1300,h:604,s:`<g transform="translate(-370,0)">${s}</g>`,w:1130,fz:40}};

const NUM=(x,y,n,c)=>`<circle cx="${x}" cy="${y}" r="27" fill="${c||C.blue}"/>`+T(x,y,n,36,{c:'#fff'});
/* 위에서 본 모습: 가운데 (x,y), 크기 S */
const O3={컵:['cup',1,1],집:['house',1,1],나무:['tree',1,1],학교:['school',1,1],아파트:['apt',1,1],공원:['park',1,1],자동차:['car',1,1]};
/* 입체로 만들어 찍은 물건(img3d/): v 'f' 앞 | 't' 위, 상자 w×h의 가운데(앞은 바닥 by) */
const OBJ=(n,v,cx,cy,w,h)=>`<image href="img/map/${O3[n][0]}_${v}.webp" x="${(cx-w/2).toFixed(1)}" y="${(cy-h/2).toFixed(1)}" width="${w}" height="${h}" preserveAspectRatio="xMidY${v==='f'?'Max':'Mid'} meet"/>`;
function TOPV(n,x,y,S){if(O3[n])return OBJ(n,'t',x,y,S*1.5,S*1.12);const k=S/150,g=s=>`<g transform="translate(${x},${y}) scale(${k.toFixed(3)})">${s}</g>`,B0=C.brown,tr=(a,b,r)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#86b86a" stroke="#5c8a48" stroke-width="4"/>`+P(`M${a-r*.45} ${b-r*.2}q${r*.25} ${-r*.35} ${r*.55} ${-r*.2}M${a-r*.05} ${b+r*.4}q${r*.4} ${r*.05} ${r*.5} ${-r*.35}`,'#5c8a48',4);
 return g({
 집:()=>R(-58,-42,116,84,5,'#d9786a',B0,4)+R(-58,0,116,42,5,'#c4614f')+Ln(-58,0,58,0,B0,4)+R(-58,-42,116,84,5,'none',B0,4)+R(20,-32,18,18,2,'#8a5b4a',B0,3),
 나무:()=>tr(0,0,54),
 학교:()=>P('M-70 -60H70V4H42V-30H-42V4H-70z',B0,4,'#e8cf9c')+Ln(-56,-45,56,-45,'#c9a869',4)+R(-40,-14,80,74,34,'#e7b48c','#fff',4)+R(-22,4,44,38,18,'#f3d3b4','#fff',3),
 아파트:()=>[-52,0,52].map(a=>R(a-20,-60,40,120,3,'#c9d2da',B0,4)+R(a-9,-44,18,20,2,'#9fadb9')+R(a-9,22,18,20,2,'#9fadb9')).join(''),
 공원:()=>P('M-66 20Q-30 -60 66 -30','#f6e7c4',16)+`<ellipse cx="26" cy="24" rx="36" ry="24" fill="#9fd0f0" stroke="#5f9cc4" stroke-width="4"/>`+tr(-40,-34,24)+tr(-46,40,20)+tr(44,-46,18),
 자동차:()=>R(-34,-62,68,124,20,'#5b8fd0',B0,4)+R(-24,-30,48,24,6,'#d6ecf7',B0,3)+R(-24,30,48,18,6,'#d6ecf7',B0,3)+R(-24,0,48,26,4,'#4a7ab8'),
 컵:()=>`<circle r="46" fill="#fff" stroke="${B0}" stroke-width="5"/><circle r="35" fill="#b9793f"/>`+P('M44 -14Q78 -16 78 0T44 14',B0,8),
 병원:()=>R(-56,-50,112,100,4,'#dfe9ee',B0,4)+R(-12,-32,24,64,0,'#d9574f')+R(-32,-12,64,24,0,'#d9574f'),
 경찰서:()=>R(-56,-44,112,88,4,'#7f9bc4',B0,4)+R(-40,-28,80,56,3,'#9db4d6'),기차역:()=>R(-66,-34,132,44,4,'#8c97a5',B0,4)+Ln(-70,34,70,34,B0,5)+Ln(-70,52,70,52,B0,5)+[-56,-28,0,28,56].map(a=>Ln(a,26,a,60,B0,4)).join('')}[n]())}
/* 지도 기호: 가운데 (x,y), 크기 S */
function SYM(n,x,y,S){const k=S/100,w=7,b=C.brown,g=s=>`<g transform="translate(${x},${y}) scale(${k.toFixed(3)})">${s}</g>`;return g({
 학교:()=>P('M-38 -4H38V38H-38zM-4 -4V-44H28V-22H-4',b,w,'none'),
 병원:()=>R(-38,-38,76,76,8,'#fff','#d9574f',w)+Ln(-20,0,20,0,'#d9574f',12)+Ln(0,-20,0,20,'#d9574f',12),
 우체국:()=>`<circle r="38" fill="#fff" stroke="#d9574f" stroke-width="${w}"/>`+P('M-19 -19L0 0L19 -19M0 0V22','#d9574f',w),
 산:()=>P('M0 -36L40 34H-40z','#3f9a6b',w,'#fff'),
 논:()=>P('M-38 30H38M-22 30V-4M0 30V-20M22 30V-4',b,w),
 다리:()=>P('M-42 -26L-30 -12H30L42 -26M-42 26L-30 12H30L42 26',b,w),
 온천:()=>P('M-26 2Q-44 30 0 32T26 2','#d9574f',w)+P('M-14 12q-9 -14 0 -26t0 -24M0 12q-9 -14 0 -28t0 -26M14 12q-9 -14 0 -26t0 -24','#d9574f',5.5),
 기찻길:()=>RAIL([[-46,0],[46,0]]),강:()=>P('M-46 8Q-22 -14 0 4T46 -6','#7db9e6',16),큰길:()=>P('M-46 0H46','#e0b04e',18)+P('M-46 0H46','#ffe39a',11)}[n]())}
function RAIL(p){const d='M'+p.map(q=>q.join(' ')).join('L');return P(d,C.ink,13)+`<path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="16 16"/>`}
/* 카드에 가득 차는 장면 그림 */
const SIMG=n=>(x,y,w,h)=>`<image href="img/map/${n}_s.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`;
const SCN={mudflat:SIMG('mudflat'),saltpan:SIMG('saltpan'),cship:SIMG('harbor'),fishboat:SIMG('fishboat'),dokdo:SIMG('dokdo'),...Object.fromEntries('school hospital post mountain paddy bridge rail hotspring beach ski rice coal gull fish oldbook'.split(' ').map(n=>[n,SIMG(n)])),
 satellite:(x,y,w,h)=>{const k='st'+(RGN++);return `<radialGradient id="${k}" cx=".5" cy="1.1" r="1.1"><stop stop-color="#274a86"/><stop offset="1" stop-color="#0b1230"/></radialGradient>`+R(x,y,w,h,0,`url(#${k})`)+[[.1,.2],[.28,.1],[.8,.14],[.92,.4],[.06,.55],[.55,.08],[.7,.5],[.2,.4]].map(q=>`<circle cx="${x+w*q[0]}" cy="${y+h*q[1]}" r="2.6" fill="#fff" opacity=".85"/>`).join('')+`<image href="img/map/globe_125_18.webp" x="${x+w/2-w*.72}" y="${y+h*.58}" width="${w*1.44}" height="${w*1.44}"/>`+P(`M${x+w*.5} ${y+h*.5}L${x+w*.3} ${y+h*.78}H${x+w*.7}z`,null,0,'#ffe27a',' opacity=".28"')+`<image href="img/map/satellite_q.webp" x="${x+w*.1}" y="${y+h*.06}" width="${w*.8}" height="${h*.56}" preserveAspectRatio="xMidYMid meet"/>`},
 globe:(x,y,w,h)=>{const g=B.globe({}),m=Math.min((w-20)/g.w,(h-20)/g.h);return R(x,y,w,h,0,'#eef5e6')+`<g transform="translate(${x+(w-g.w*m)/2},${y+(h-g.h*m)/2}) scale(${m})">${g.s}</g>`}};
/* 기호와 실제 모습: 위는 모습, 아래는 기호 */
const RLS={학교:'school',병원:'hospital',우체국:'post',산:'mountain',논:'paddy',다리:'bridge',기찻길:'rail',온천:'hotspring'};
XV.real=(a,x,y,w,h)=>{const k='rl'+(RGN++),p=Math.min(w/1.4,h*.58);return `<clipPath id="${k}">${R(x,y,w,h,24)}</clipPath><g clip-path="url(#${k})">`+SIMG(RLS[a])(x,y,w,p)+R(x,y+p,w,h-p,0,'#fffdf6')+Ln(x,y+p,x+w,y+p,'#d8cfb8',4)+'</g>'+R(x,y,w,h,24,'none','#d8cfb8',4)+SYM(a,x+w/2,y+p+(h-p)/2,(h-p)*.84)};
/* 카드 여러 장: items:[{v:'front:집'|'top:집'|'sym:학교'|'map:지하철'|'txt:글', n 이름, k 카드가 나타나는 차례, nk 이름이 나타나는 차례, hl 고른 답 테두리 차례}], no:'1'|'가' 번호 */
B.cards=b=>{const n=b.items.length,per=b.per||n,cw=b.cw||300,ch=b.ch||250,gp=b.gp||36,nz=b.nz||44,nh=b.items.some(i=>i.n)?nz*1.5:0;let s='';
 b.items.forEach((it,i)=>{const x=6+(i%per)*(cw+gp),y=6+Math.floor(i/per)*(ch+nh+gp),cx=x+cw/2,cy=y+ch/2,[v,a]=[it.v.slice(0,it.v.indexOf(':')),it.v.slice(it.v.indexOf(':')+1)];
  let g=R(x,y,cw,ch,24,v==='txt'?'#fff8e6':v==='map'?'#fff':'#eef5e6','#d8cfb8',4);
  if(v==='front')g+=O3[a]?OBJ(a,'f',cx,cy,cw-34,ch-40):PLACE(a,cx,y+ch-26,cw*.74,ch-52);
  else if(XV[v])g+=XV[v](a,x,y,cw,ch);else if(v==='top')g+=O3[a]?OBJ(a,'t',cx,cy,cw-34,ch-40):TOPV(a,cx,cy,Math.min(cw,ch)*.78);else if(v==='sym')g+=SYM(a,cx,cy,Math.min(cw,ch)*.6);else if(v==='map')g+=MINI(a,x,y,cw,ch);else if(v==='spr'&&SCN[a]){const k='sn'+(RGN++);g=`<clipPath id="${k}">${R(x,y,cw,ch,24)}</clipPath><g clip-path="url(#${k})">`+SCN[a](x,y,cw,ch)+'</g>'+R(x,y,cw,ch,24,'none','#d8cfb8',4)}else if(v==='spr'){const h=Math.min(ch-56,SP[a].b[3]*cw*.84/SP[a].b[2]);g+=SPR(a,cx,cy+h/2,cw*.84,ch-56)}else if(v==='world'){const q=B.world({}),m=(cw-36)/q.w;g+=`<g transform="translate(${x+18},${cy-q.h*m/2}) scale(${m.toFixed(3)})">${q.s}</g>`}else if(v==='ctry'){const q=B.ctry({c:a,S:Math.min(cw,ch)-44});g+=`<g transform="translate(${cx-q.w/2},${cy-q.h/2})">${q.s}</g>`}
  else{const L=a.split('\n'),z=Math.min(b.z||48,...L.map(l=>(cw-36)/tw(l,1)));L.forEach((l,q)=>g+=T(cx,cy+(q-(L.length-1)/2)*z*1.4,l,z,{c:C.brown}))}
  if(b.no)g+=NUM(x+36,y+36,b.no==='가'?'가나다라'[i]:i+1);
  if(it.n)g+=T(cx,y+ch+nz*.85,it.n,Math.min(nz,(cw+gp-8)/tw(it.n,1)),{c:C.brown,k:it.nk});
  s+=G(g,it.k);if(it.hl)s+=R(x-4,y-4,cw+8,ch+8,28,'none',C.pink,11,K(it.hl))});
 const rows=Math.ceil(n/per);return {w:per*(cw+gp)-gp+12,h:rows*(ch+nh+gp)-gp+12,s,fz:nz}};
/* 여러 가지 지도(작은 그림) */
const ST0=(x,y,t,z)=>T(x,y,t,z,{c:'#fff'}).replace('<text ','<text paint-order="stroke" stroke="#2b6a94" stroke-width="6" stroke-linejoin="round" '),TAG0=(x,y,t)=>{const w=tw(t,26)+20;return R(x-w/2,y-18,w,37,9,'#fff',C.brown,2.5)+T(x,y+1,t,26,{c:C.brown})};
function MINI(n,x,y,w,h){const k=Math.min(w/300,h/220),g=s=>`<g transform="translate(${x+(w-300*k)/2},${y+(h-220*k)/2}) scale(${k.toFixed(3)})">${s}</g>`,land=c=>R(14,14,272,192,16,c);return g({
 관광:()=>land('#cfe6b4')+HILL(14,14,272,192,.35)+P('M26 190Q90 128 150 140T280 48','#f7f0dc',13)+QOBJ('박물관',84,112,112,80)+QOBJ('공원',214,202,118,76)+QOBJ('숲',222,84,70,54)+[[84,34],[214,126]].map(q=>P(`M${q[0]} ${q[1]+20}q-20 -24 0 -36q20 12 0 36z`,'#fff',3,C.pink)+`<circle cx="${q[0]}" cy="${q[1]-2}" r="5" fill="#fff"/>`).join(''),
 지하철:()=>{const L=[['#4a7fd6',[[30,60],[130,60],[190,120],[270,120]]],['#3f9a6b',[[40,180],[130,180],[130,40],[250,40]]],['#f0a91e',[[30,120],[190,120],[240,180],[275,180]]]];return L.map(l=>P('M'+l[1].map(q=>q.join(' ')).join('L'),l[0],12)).join('')+L.map(l=>l[1].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="10" fill="#fff" stroke="${C.ink}" stroke-width="4"/>`).join('')).join('')},
 날씨:()=>`<g transform="translate(14,14)">${KMINI(272,192)}</g>`+SPR('sun',126,92,54,54)+SPR('raincloud',186,176,78,66)+T(66,72,'맑음',24,{c:'#8a5a00'})+T(244,150,'비',24,{c:'#1f5c86'}),
 도로:()=>land('#dfe9d0')+P('M14 70H286M14 150H286M90 14V206M200 14V206','#fff',24)+P('M14 70H286M14 150H286M90 14V206M200 14V206','#b9bec6',17)+QOBJ('아파트',146,134,66,58)+QOBJ('집',50,136,48,46)+QOBJ('숲',146,54,60,40)+QOBJ('학교',246,138,74,54)+QOBJ('숲',48,204,54,38)+P('M44 150H200V70H262',C.pink,10)+`<circle cx="44" cy="150" r="14" fill="${C.blue}" stroke="#fff" stroke-width="4"/>`+P('M262 74q-22 -28 0 -44q22 16 0 44z','#fff',3,C.pink),
 안내도:()=>land('#cfe6b4')+P('M30 190Q110 150 120 112T262 48','#f7ebcd',20)+`<ellipse cx="212" cy="152" rx="58" ry="36" fill="#7fc0ea" stroke="#e9dfc8" stroke-width="7"/><ellipse cx="200" cy="143" rx="26" ry="9" fill="#fff" opacity=".35"/>`+ST0(212,154,'연못',28)+QOBJ('숲',56,142,76,58)+QOBJ('숲',168,206,58,42)+QOBJ('집',206,90,64,58)+TAG0(206,98,'매점')+TAG0(78,54,'화장실'),
 높낮이:()=>land('#a9d18e')+[['#dbe6a0',106,72],['#f0d58a',76,50],['#d9a566',42,28]].map(q=>`<ellipse cx="150" cy="110" rx="${q[1]}" ry="${q[2]}" fill="${q[0]}" stroke="#a9784a" stroke-width="3"/>`).join('')+HILL(14,14,272,192,.7)}[n]())}
/* 지역 지도: items:[[기호,x,y,(이름)]], river·road·rail=점 목록, leg:{it:[기호…],k,hide:[가린 기호],hk}, comp, up, bar:{u,t}, meas:[{a,b,u,k,c,t,tk}], hl:[{x,y,r,k}], path:[{p,k}] */
let RGN=0;
B.reg=b=>{const W=b.w||920,H=b.h||580,lw=b.leg?250:0,cv=p=>p.length<3?'M'+p.map(q=>q.join(' ')).join('L'):'M'+p[0].join(' ')+p.slice(1,-1).map((q,i)=>{const n=p[i+2],e=i===p.length-3?n:[(q[0]+n[0])/2,(q[1]+n[1])/2];return `Q${q.join(' ')} ${e.join(' ')}`}).join('');
 const id='rg'+(RGN++);let s=`<clipPath id="${id}">${R(4,4,W,H,22)}</clipPath>`+R(4,4,W,H,22,'#e6f0d4')+`<g clip-path="url(#${id})">`+(b.high?'':`<ellipse cx="${W*.16}" cy="${H*.2}" rx="${W*.3}" ry="${H*.26}" fill="#dbe9c6"/><ellipse cx="${W*.86}" cy="${H*.88}" rx="${W*.34}" ry="${H*.3}" fill="#dbe9c6"/><ellipse cx="${W*.7}" cy="${H*.16}" rx="${W*.2}" ry="${H*.16}" fill="#e2edd0"/>`);
 if(b.high)s+=b.high.map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${q[2]}" ry="${q[3]}" fill="${q[4]}"/>`).join('');
 s+=HILL(4,4,W,H,b.high?.6:.5);if(b.river)s+=P(cv(b.river),'#f2e8c9',48)+P(cv(b.river),'#8ec8ee',34)+P(cv(b.river),'#c3e3f7',8);(b.road||[]).forEach(r=>{const d='M'+r.map(q=>q.join(' ')).join('L');s+=P(d,'#e0b04e',20)+P(d,'#ffe39a',13)});if(b.rail)s+=RAIL(b.rail);(b.trees||[]).forEach(q=>s+=QOBJ('나무',q[0],q[1],56,62));s+='</g>'+R(4,4,W,H,22,'none','#cdb98d',5);
 (b.hl||[]).forEach(h=>s+=`<circle cx="${h.x}" cy="${h.y}" r="${h.r||58}" fill="${C[h.f||'pink2']}" stroke="${C[h.c||'pink']}" stroke-width="7"${K(h.k)}/>`);
 (b.meas||[]).forEach(m=>{const [x1,y1]=m.a,[x2,y2]=m.b,L=Math.hypot(x2-x1,y2-y1),n=Math.round(L/m.u),a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a),c=C[m.c||'pink'];let g=Ln(x1,y1,x2,y2,c,9);for(let i=0;i<=n;i++){const px=x1+(x2-x1)*i/n,py=y1+(y2-y1)*i/n;g+=Ln(px-nx*16,py-ny*16,px+nx*16,py+ny*16,c,6)}
  s+=G(g,m.k)+(m.t?G(R((x1+x2)/2+nx*-58-tw(m.t,42)/2-14,(y1+y2)/2+ny*-58-30,tw(m.t,42)+28,60,16,'#fff',c,4)+T((x1+x2)/2+nx*-58,(y1+y2)/2+ny*-58,m.t,42,{c}),m.tk||m.k):'')});
 (b.path||[]).forEach(p=>s+=G(P('M'+p.p.map(q=>q.join(' ')).join('L'),C.pink,13,'none',' stroke-dasharray="4 24"'),p.k));
 b.items.forEach(([n,x,y,t,l])=>{if(n[0]==='@'&&OQ[t])s+=l?QOBJ(t,x-26-tw(t,36)-24-62,y+46,118,100):QOBJ(t,x,y-12,132,112);s+=(n[0]==='@'?`<circle cx="${x}" cy="${y}" r="13" fill="${C.ink}"/>`:`<circle cx="${x}" cy="${y}" r="50" fill="#eaf2dc" opacity=".85"/>`+SYM(n,x,y,84));if(t&&l){const w=tw(t,36)+24;s+=R(x-26-w,y-22,w,44,20,'#fff')+T(x-26-w/2,y,t,36,{c:C.brown})}else if(t){const w=tw(t,36)+24;s+=R(x-w/2,y+(n[0]==='@'?22:42),w,44,20,'#fff')+T(x,y+(n[0]==='@'?44:64),t,36,{c:C.brown})}});
 if(b.comp)s+=`<g transform="translate(${W-184},12)">${R(0,0,174,174,16,'#fffaf0')}<g transform="translate(11,11)">${COMP(152,{z:34,up:b.up})}</g></g>`;
 if(b.bar){const u=b.bar.u,x=b.bar.x||40,y=H-46;s+=G(R(x-22,y-58,u+44+tw(b.bar.t,38)-4,84,14,'#fffaf0')+Ln(x,y,x+u,y,C.ink,8)+Ln(x,y-14,x,y+14,C.ink,6)+Ln(x+u,y-14,x+u,y+14,C.ink,6)+T(x,y-36,'0',34)+T(x+u-8,y-36,b.bar.t,36,{a:'start'}),b.bar.k)}
 if(b.leg){const it=b.leg.it,rh=Math.min(82,(H-84)/it.length);s+=G(R(W+18,4,lw,80+it.length*rh+10,20,'#fffaf0','#cdb98d',5)+T(W+18+lw/2,44,'범례',42,{c:C.brown})+it.map((n,i)=>{const y=88+rh*(i+.5)-8,hd=(b.leg.hide||[]).includes(n);return SYM(n,W+72,y,58)+T(W+124,y,n,38,{a:'start',c:hd?C.pink:C.ink,k:hd?b.leg.hk:0})+(hd?T(W+124,y,'?',38,{a:'start',c:C.pink,x:b.leg.hk}):'')}).join(''),b.leg.k)}
 return {w:W+8+(lw?lw+20:0),h:H+8,s,fz:36}};
/* 등고선: lv 높이 글, l·r 높이마다 왼쪽·오른쪽 x(0~900), col 색칠, side 옆모습(차례 k), pts:[{n,x,k}] 가운데 줄 위의 점, st:[{x1,x2,t,k}] 기울기 표시 */
const HC=['#a9d18e','#dbe6a0','#f0d58a','#d9a566','#b0713f'];
B.cont=b=>{const pic=b.col||b.plain?0:{130:'A',90:'B',180:'C'}[b.l[1]],n=b.lv.length,Hm=b.Hm||330,ym=Hm/2+8,rx0=(b.r[0]-b.l[0])/2,sd=b.side!=null,hs=b.hs||62,yb=Hm+40+hs*(n-.2)+20;let s='';const lab=b.lab!==false;
 if(pic){const k='cp'+(RGN++);s+=`<clipPath id="${k}"><ellipse cx="${(b.r[0]+b.l[0])/2}" cy="${ym}" rx="${rx0}" ry="${Hm/2}"/></clipPath>`+G(`<image href="img/map/cont${pic}_t.webp" x="${b.l[0]}" y="8" width="${b.r[0]-b.l[0]}" height="${Hm}" preserveAspectRatio="none" clip-path="url(#${k})"/>`,b.ks?b.ks[0]:0)}
 for(let i=0;i<n;i++){const rx=(b.r[i]-b.l[i])/2,cx=(b.r[i]+b.l[i])/2,ry=Hm/2*Math.pow(rx/rx0,.8);if(pic)s+=`<ellipse cx="${cx}" cy="${ym}" rx="${rx}" ry="${ry.toFixed(1)}" fill="none" stroke="#fff8e6" stroke-width="12" opacity=".85"${K(b.ks?b.ks[i]:0)}/>`;s+=`<ellipse cx="${cx}" cy="${ym}" rx="${rx}" ry="${ry.toFixed(1)}" fill="${b.col?HC[i]:i||pic?'none':'#f4f8ec'}" stroke="${pic?'#9a3f12':'#a9673a'}" stroke-width="${pic?6:5}"${K(b.ks?b.ks[i]:0)}/>`;if(lab)s+=G(R(cx-tw(b.lv[i],32)/2-8,ym+ry-19,tw(b.lv[i],32)+16,38,8,'#fff')+T(cx,ym+ry,b.lv[i],32,{c:'#8a4a1e'}),b.nk||(b.ks?b.ks[i]:0))}
 if(!pic){const k='ct'+(RGN++);s+=`<clipPath id="${k}"><ellipse cx="${(b.r[0]+b.l[0])/2}" cy="${ym}" rx="${rx0}" ry="${Hm/2}"/></clipPath>`+G(HILL(b.l[0],8,b.r[0]-b.l[0],Hm,b.col?.9:.5,` clip-path="url(#${k})"`),b.ks?b.ks[0]:0)}
 if(sd){let d=`M${b.l[0]} ${yb}`;const Y=i=>yb-hs*i;for(let i=1;i<n;i++)d+=`L${b.l[i]} ${Y(i)}`;const px=(b.l[n-1]+b.r[n-1])/2;d+=`Q${px} ${Y(n-1)-hs*.95} ${b.r[n-1]} ${Y(n-1)}`;for(let i=n-2;i>=0;i--)d+=`L${b.r[i]} ${Y(i)}`;const mi='mt'+(RGN++);let g=pic?`<image href="img/map/cont${pic}_f.webp" x="${b.l[0]}" y="${yb-hs*n}" width="${b.r[0]-b.l[0]}" height="${hs*n}" preserveAspectRatio="none"/>`:`<linearGradient id="${mi}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8fbf68"/><stop offset=".55" stop-color="#b9c77c"/><stop offset="1" stop-color="#c39a63"/></linearGradient><clipPath id="${mi}c"><path d="${d}z"/></clipPath>`+P(d+'z',null,0,`url(#${mi})`)+`<g clip-path="url(#${mi}c)">`+HILL(b.l[0],yb-hs*n,b.r[0]-b.l[0],hs*n,1)+P(`M${px} ${Y(n)}L${px+26} ${Y(n-1)}L${px-8} ${Y(n-2)}L${px+44} ${Y(1)}L${px+10} ${yb}H${b.r[0]+20}V${Y(n)}z`,null,0,'#5d6b3a',' opacity=".2"')+'</g>'+[.06,.13,.2,.28,.36,.64,.72,.8,.87,.94].map((t,q)=>{const X0=b.l[0]+(b.r[0]-b.l[0])*t,ps=[];for(let i=0;i<n;i++)ps.push([b.l[i],Y(i)]);ps.push([px,Y(n-1)-hs*.45]);for(let i=n-1;i>=0;i--)ps.push([b.r[i],Y(i)]);let y0=yb;for(let i=0;i<ps.length-1;i++)if(X0>=ps[i][0]&&X0<=ps[i+1][0]&&ps[i+1][0]>ps[i][0])y0=ps[i][1]+(ps[i+1][1]-ps[i][1])*(X0-ps[i][0])/(ps[i+1][0]-ps[i][0]);return SPR('tree',X0,y0+10,30,44)}).join('')+P(d+'z',C.brown,5);for(let i=0;i<n;i++)g+=(pic?Ln(b.l[i],Y(i),b.r[i],Y(i),'#fff8e6',9,' opacity=".7"'):'')+Ln(b.l[i],Y(i),b.r[i],Y(i),pic?'#9a3f12':'#a9673a',pic?5:3,' stroke-dasharray="10 9"')+(lab?T(b.r[0]+18,Y(i),b.lv[i],36,{a:'start',c:'#8a4a1e'}):'');s+=G(g,b.side);if(b.link)for(let i=0;i<n;i++)s+=Ln(b.l[i],ym,b.l[i],Y(i),C.blue,3,' stroke-dasharray="5 9"'+K(b.link))}
 (b.pts||[]).forEach(p=>{const y=p.y!=null?ym+p.y:ym;s+=G(`<circle cx="${p.x}" cy="${y}" r="12" fill="${C.pink}"/>`+R(p.x-26,y-74,52,52,14,'#fff',C.pink,5)+T(p.x,y-48,p.n,38,{c:C.pink}),p.k)});
 (b.st||[]).forEach(q=>s+=G(R(Math.min(q.x1,q.x2),ym-16,Math.abs(q.x2-q.x1),32,12,C[q.c||'pink'],null,0,' opacity=".55"')+(q.t?T((q.x1+q.x2)/2+(q.dx||0),ym-46,q.t,40,{c:C[q.c||'pink']}):''),q.k));
 return {w:b.r[0]+(sd&&lab?130:10),h:sd?yb+20:Hm+34,s,fz:32}};
/* 색깔로 나타낸 땅: v 'a'(산이 동쪽)·'b'(산이 가운데), pts:[{n,x,y,k}], leg:높이 글 목록(높은 곳부터), ring:[{x,y,k}] */
B.relief=b=>{const W=860,H=560,M=b.v==='b'?[['M150 60Q420 10 700 70T760 300Q780 500 560 510T190 480Q60 400 90 250T150 60z',1],['M250 130Q430 70 620 140T670 300Q650 430 480 430T250 390Q160 300 250 130z',2],['M330 190Q440 130 560 190T580 320Q500 390 390 350T330 190z',3],['M400 230Q460 190 520 240T500 310Q440 340 400 300T400 230z',4]]:[['M230 4Q160 120 220 220T180 400Q200 500 260 564H864V4z',1],['M440 4Q380 140 430 260T400 564H864V4z',2],['M590 4Q530 160 580 300T560 564H864V4z',3],['M720 60Q660 180 700 300T700 490Q800 540 864 480V60Q780 30 720 60z',4]];
 const col=['#9ccbe9','#a9d18e','#f2e39a','#dba866','#a8683a'];let s=`<clipPath id="rl${b.v||'a'}"><rect x="4" y="4" width="${W}" height="${H}" rx="22"/></clipPath><g clip-path="url(#rl${b.v||'a'})">`+R(4,4,W,H,0,col[0])+(k=>`<clipPath id="${k}"><path d="${M[0][0]}"/></clipPath>`+[[26,.18],[12,.3]].map(q=>P(M[0][0],'#ffffff',q[0]*2,'none',` opacity="${q[1]}"`)).join('')+M.map(m=>P(m[0],null,0,col[m[1]])).join('')+`<g clip-path="url(#${k})">${HILL(4,4,W,H,.95)}</g>`+P(M[0][0],'#c9b27c',4))('rm'+(RGN++))+'</g>'+R(4,4,W,H,22,'none','#cdb98d',5);
 if(b.sea!==false)s+=T(b.v==='b'?70:96,b.v==='b'?510:300,'바다',40,{c:'#2c6a94'});
 (b.pts||[]).forEach(p=>s+=G(`<circle cx="${p.x}" cy="${p.y}" r="34" fill="${p.hl?C.pink:'#fff'}" stroke="${C.ink}" stroke-width="4"/>`+T(p.x,p.y,p.n,40,{c:p.hl?'#fff':C.ink}),p.k));(b.ring||[]).forEach(p=>s+=`<circle cx="${p.x}" cy="${p.y}" r="48" fill="none" stroke="${C.pink}" stroke-width="10"${K(p.k)}/>`);
 if(b.comp)s+=`<g transform="translate(18,18)">${R(0,0,150,150,16,'#fffaf0')}<g transform="translate(11,11)">${COMP(128,{z:29})}</g></g>`;
 if(b.leg!==false){const L=[['높은 산',4],['산',3],['언덕',2],['평평한 땅',1],['바다',0]];s+=G(R(W+28,60,270,440,20,'#fffaf0','#cdb98d',5)+T(W+163,100,'땅의 높이',40,{c:C.brown})+L.map((q,i)=>R(W+50,140+i*68,66,52,8,col[q[1]],C.brown,3)+T(W+134,166+i*68,q[0],38,{a:'start'})).join(''),b.lk)}
 return {w:W+(b.leg!==false?306:8),h:H+8,s,fz:38}};
/* 넓은 지역 지도: z 1=여러 도시, 2=한 도시. box 네모 차례 */
B.wide=b=>{const W=700,H=560;let s;if(b.z===2){s=(k=>`<clipPath id="${k}">${R(4,4,W,H,22)}</clipPath>`+R(4,4,W,H,22,'#dcebc4','#cdb98d',5)+`<g clip-path="url(#${k})">${HILL(4,4,W,H,.4)}</g>`)('wz'+(RGN++))+[[60,200],[300,190],[640,240],[60,345],[420,345],[440,540],[120,530],[290,60]].map(q=>QOBJ('숲',q[0],q[1],62,46)).join('')+[[140,190],[420,180],[150,330],[590,540]].map(q=>QOBJ('아파트',q[0],q[1],62,58)).join('')+P('M20 420Q200 340 340 400T690 300','#f2e8c9',58)+P('M20 420Q200 340 340 400T690 300','#8ec8ee',44)+[[[20,150],[690,190]],[[180,20],[230,545]],[[480,20],[520,545]]].map(r=>{const d=`M${r[0].join(' ')}L${r[1].join(' ')}`;return P(d,'#e0b04e',22)+P(d,'#ffe39a',14)}).join('')+[['가람동',100,80],['나래동',350,90],['다온동',600,100],['라온동',100,270],['마루동',350,270],['바른동',610,420],['새들동',350,500]].map(q=>T(q[1],q[2],q[0],40,{c:C.brown})).join('')}
 else{s=R(4,4,W,H,22,'#a9d6ef','#cdb98d',5)+(D=>[[30,.2],[14,.32]].map(q=>P(D,'#fff',q[0]*2,'none',` opacity="${q[1]}"`)).join('')+P(D,'#c9b27c',6,'#d3e6b4')+(k=>`<clipPath id="${k}"><path d="${D}"/></clipPath><g clip-path="url(#${k})">${HILL(4,4,W,H,.75)}${[[470,210],[250,360],[420,440],[150,180]].map(q=>QOBJ('숲',q[0],q[1],58,42)).join('')}</g>`)('wm'+(RGN++)))('M130 40Q360 10 560 50T650 250Q660 470 520 520T200 510Q70 440 110 290T130 40z')+P('M560 130Q420 200 400 290T150 400','#7db9e6',12)+[['햇살시',230,130],['푸른시',500,120],['구름시',210,270],['별빛시',500,330],['바람시',330,450]].map(q=>QOBJ('아파트',q[1],q[2]+14,62,58)+(w=>R(q[1]-w/2,q[2]+18,w,48,14,'#ffffffd9'))(tw(q[0],40)+18)+T(q[1],q[2]+42,q[0],40,{c:C.brown})).join('')}
 if(b.box){const q=b.z===2?[280,215,140,110]:[130,235,160,110];s+=R(...q,12,'none',C.pink,9,K(b.box))}
 if(b.hl)s+=R(-3,-3,W+14,H+14,28,'none',C.pink,11,K(b.hl));if(b.no)s+=NUM(46,46,b.no);return {w:W+8,h:H+8+(b.cap?64:0),s:s+(b.cap?T(W/2,H+44,b.cap,46,{c:C.brown,k:b.ck}):''),fz:40}};
/* 좁은 지역(동네) 지도를 wide와 나란히 놓는 크기로 */
B.near=b=>{const g=B.town({g:b.g,comp:0}),m=560/g.h;let s=`<g transform="translate(4,4) scale(${m.toFixed(3)})">${g.s}</g>`;const W=g.w*m;if(b.hl)s+=R(-3,-3,W+12,574,28,'none',C.pink,11,K(b.hl));if(b.no)s+=NUM(46,46,b.no);return {w:W+8,h:568+(b.cap?64:0),s:s+(b.cap?T(W/2,604,b.cap,46,{c:C.brown,k:b.ck}):''),fz:36}};
