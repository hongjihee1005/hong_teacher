/* 창체 자료실 그림 틀 — 글 한 줄(장면 글)로 그림을 짜 맞춤. 480×270, 외부 파일 없음.
   CCART.svg('bathroom; boy:fall/oops@230; puddle@250; say:앗!@300,60')  — 문법은 README.md */
(function(G){'use strict';
const f1=n=>Math.round(n*10)/10;
const r=(x,y,w,h,rx,f,x2='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${x2}/>`;
const c=(x,y,q,f,x2='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(q)}" fill="${f}" ${x2}/>`;
const e=(x,y,a,b,f,x2='')=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${f}" ${x2}/>`;
const p=(d,f,x2='')=>`<path d="${d}" fill="${f}" ${x2}/>`;
const l=(d,s,w=3,x2='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const t=(x,y,s,sz,f='#24303F',x2='')=>`<text x="${f1(x)}" y="${f1(y)}" font-size="${sz}" fill="${f}" font-weight="700" text-anchor="middle" font-family="'Gowun Dodum',Pretendard,'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif" ${x2}>${esc(s)}</text>`;
const tw=(s,sz)=>[...String(s)].reduce((a,ch)=>a+(/[ㄱ-힣]/.test(ch)?1:/\s/.test(ch)?.3:.6),0)*sz;
const g=(x,y,s,b,x2='')=>`<g transform="translate(${f1(x)} ${f1(y)})${s!==1?` scale(${s})`:''}" ${x2}>${b}</g>`;
const INK='#24303F';
/* ---------- 사람 ---------- */
const SK=['#F7D2AE','#F3C69B','#EDBB8E'];
const WHO={/* 머리모양, 머리색, 옷, 아래옷, 어른 */
 boy:['short','#3A2A22','#F0795B','#3D5A8A'],girl:['bob','#4A3127','#F4B63F','#6C5BB0'],
 boy2:['curl','#2B2421','#4FA37B','#5B4A3E'],girl2:['tail','#6A4028','#5AA9D6','#C95C7C'],
 boy3:['short','#5A3A24','#8E7CC9','#3E4B5C'],girl3:['pig','#2E2622','#EE8FA8','#4C7A5E'],
 baby:['tuft','#6A4028','#FFD98A','#FFD98A'],
 teacher:['bob','#5B3A2B','#2F6F73','#33394A',1],teacherm:['short','#2B2421','#476B9C','#3B3F4C',1],
 mom:['bun','#4A3127','#E58A6B','#59506B',1],dad:['short','#2B2421','#5C8F6B','#4B4237',1],
 grandma:['bun','#C9CBD2','#B27AA6','#6A5A6F',1],grandpa:['bald','#C9CBD2','#8AA06A','#5E5548',1],
 adult:['short','#3D3029','#8B94A3','#444B59',1],woman:['tail','#3D2A22','#C46F8E','#3F4656',1],
 stranger:['cap','#33363D','#5C6470','#33363D',1],
 doctor:['bob','#3A2A22','#FFFFFF','#6FA7C4',1],nurse:['bun','#4A3127','#A9DCE0','#A9DCE0',1],
 cop:['police','#2B2421','#2E5C9A','#22304B',1],firefighter:['fireman','#2B2421','#E8672F','#3B3F4C',1],
 medic:['medic','#2B2421','#F28B2E','#33425E',1],
 worker:['hard','#2B2421','#F2A33A','#465468',1],driver:['cap2','#2B2421','#4C78A8','#33394A',1],
 cook:['chef','#2B2421','#FFFFFF','#4B4F5C',1],scientist:['short','#2B2421','#FFFFFF','#59657A',1],
 lifeguard:['cap3','#4A2F20','#F5D04E','#D8463C',1],
};
/* 손(왼·오른), 발(왼·오른), 기울기, 머리 dx,dy,  내려앉음 */
const POSE={
 stand:[[-21,-32],[21,-32],[-8,0],[8,0]],
 wave:[[-21,-32],[29,-94],[-8,0],[8,0]],
 point:[[-21,-32],[41,-62],[-8,0],[8,0]],
 pointup:[[-21,-32],[17,-116],[-8,0],[8,0]],
 up:[[-30,-94],[30,-94],[-9,0],[9,0]],
 cheer:[[-30,-94],[30,-94],[-15,-9],[15,-9]],
 no:[[13,-62],[-13,-62],[-8,0],[8,0]],
 stop:[[-21,-32],[37,-72],[-8,0],[8,0]],
 run:[[-27,-46],[27,-70],[-24,-14],[17,-2],9],
 walk:[[-19,-40],[20,-42],[-12,0],[12,-1],3],
 sit:[[-15,-40],[15,-40],[-11,0],[13,0],0,0,0,15],
 fall:[[-36,-78],[34,-84],[-8,-10],[22,-14],-52],
 trip:[[-26,-82],[36,-74],[-18,-14],[8,-4],38],
 duck:[[-17,-92],[17,-92],[-14,0],[14,0],0,0,0,24],
 low:[[2,-76],[24,-26],[-17,0],[15,0],26,5,2,14],
 kneel:[[-14,-38],[26,-38],[-14,0],[12,0],8,2,0,20],
 elbow:[[-21,-32],[-13,-77],[-8,0],[8,0]],/* 옷소매(팔꿈치 안쪽)로 입 가리기 */
 cover:[[-3,-76],[3,-76],[-8,0],[8,0]],
 think:[[-13,-42],[9,-73],[-8,0],[8,0],0,-1,0],
 call:[[-21,-32],[21,-84],[-8,0],[8,0]],
 hold:[[-9,-46],[9,-46],[-8,0],[8,0]],
 give:[[34,-58],[38,-50],[-8,0],[8,0],4],
 selfhug:[[11,-58],[-11,-58],[-8,0],[8,0]],/* 두 팔을 엇갈려 어깨에(나비 포옹) — 떨지 않음 */
 cold:[[11,-56],[-11,-56],[-6,0],[6,0]],
 hurt:[[-4,-24],[14,-20],[-9,0],[12,-4],12,2,2,10],
 belly:[[-5,-44],[5,-44],[-8,0],[8,0],6],
 head:[[-20,-86],[20,-86],[-8,0],[8,0]],
 throat:[[-5,-66],[5,-66],[-8,0],[8,0]],
 ear:[[-21,-88],[21,-88],[-8,0],[8,0]],/* 귀 막기 */
 listen:[[-19,-34],[23,-90],[-8,0],[8,0],0,-1,5],/* 한 손을 귀에 대고 듣기 */
 hug:[[-35,-62],[35,-62],[-8,0],[8,0]],
 push:[[34,-66],[36,-56],[-16,0],[8,0],10],
 throw:[[-24,-50],[32,-104],[-14,0],[12,0],-6],
 bow:[[-8,-40],[10,-38],[-7,0],[7,0],22],
 stretch:[[-12,-116],[12,-118],[-12,0],[12,0],-6],
 reach:[[-20,-36],[34,-100],[-7,0],[8,-3],5],
 lie:[[-21,-34],[21,-34],[-6,0],[6,0],-90],
};
const HANDPT={};
function face(k){const m={
 smile:['o','M-6 7q6 6 12 0'],happy:['^','O'],oops:['O','M-4 10q4 -5 8 0'],worry:['b','M-5 10q5 -4 10 0'],
 sad:['b','M-5 11q5 -5 10 0'],cry:['T','M-6 11q6 -6 12 0'],angry:['v','M-5 10q5 -3 10 0'],hurt:['x','M-6 10l3 -3 3 3 3 -3 3 3'],
 calm:['o','M-4 9h8'],sleep:['-','M-3 9q3 2 6 0'],dizzy:['@','M-6 9q3 -3 6 0t6 0'],talk:['o','D'],wow:['O','D'],mean:['v','M-5 8q6 4 11 -2'],sick:['-','M-5 10q5 -4 10 0']}[k]||['o','M-6 7q6 6 12 0'];
 const E=m[0],k1='#2A2F3A';let eye='';
 if(E==='o')eye=e(-7.5,-1,2.5,3.1,k1)+e(7.5,-1,2.5,3.1,k1)+c(-6.7,-2.2,.8,'#fff')+c(8.3,-2.2,.8,'#fff');
 if(E==='O')eye=c(-7.5,-1,4,'#fff')+c(7.5,-1,4,'#fff')+c(-7.5,-1,2,k1)+c(7.5,-1,2,k1)+l('M-11 -9l6 -1.5M11 -9l-6 -1.5',k1,1.6);
 if(E==='^')eye=l('M-10.5 0q3 -4.5 6 0M4.5 0q3 -4.5 6 0',k1,2.1);
 if(E==='-')eye=l('M-10.5 -1q3 3 6 0M4.5 -1q3 3 6 0',k1,2.1);
 if(E==='b'||E==='T')eye=e(-7.5,0,2.4,2.9,k1)+e(7.5,0,2.4,2.9,k1)+l('M-11 -6l6 -3M11 -6l-6 -3',k1,1.7);
 if(E==='T')eye+=p('M-10 3q-4 8 0 9q4 -1 0 -9zM10 3q-4 8 0 9q4 -1 0 -9z','#6BB7E8');
 if(E==='v')eye=e(-7.5,0,2.4,2.7,k1)+e(7.5,0,2.4,2.7,k1)+l('M-11.5 -8l7 3M11.5 -8l-7 3',k1,2);
 if(E==='x')eye=l('M-10 -3l5 3 -5 3M10 -3l-5 3 5 3',k1,2);
 if(E==='@')eye=l('M-10 -1a3 3 0 1 1 3 3M5 -1a3 3 0 1 1 3 3',k1,1.6);
 let mo=m[1]==='O'?p('M-6 6h12q-1 8 -6 8t-6 -8z','#A8403A')+p('M-4 11.5q4 -2.5 8 0q-2 2.5 -4 2.5t-4 -2.5z','#F08A86'):m[1]==='D'?e(0,9,4,4.6,'#A8403A'):l(m[1],'#9C4238',2);
 return `<g class="eyes">${eye}</g>`+mo+(['sick','angry','mean'].includes(k)?'':e(-13,6,3.6,2.4,'#F2977F','opacity=".5"')+e(13,6,3.6,2.4,'#F2977F','opacity=".5"'))+(k==='sick'?e(-12,5,4,3,'#E8604E','opacity=".45"')+e(12,5,4,3,'#E8604E','opacity=".45"'):'')}
function hair(h,col){const cap=p('M-21.5 1C-24 -28 24 -28 21.5 1C19 -9 12 -13 4 -13C-6 -12 -16 -10 -21.5 1z',col);
 const B={bob:p('M-23 11C-27 -30 27 -30 23 11q-1 5 -7 4V-6H-16V15q-6 1 -7 -4z',col),tail:p('M12 -16q22 -6 20 18q-1 9 -7 11q1 -16 -10 -20z',col),pig:c(-24,6,8,col)+c(24,6,8,col),bun:c(0,-27,9,col),curl:c(-15,-13,9,col)+c(-5,-20,10,col)+c(8,-19,10,col)+c(17,-10,8,col)};
 const F={short:p('M-21.5 2C-25 -29 25 -29 21.5 2C20 -6 17 -10 12 -12C2 -9 -8 -8 -14 -13C-18 -10 -20 -5 -21.5 2z',col),tuft:p('M-6 -20q-2 -10 8 -9q-5 3 1 9z',col),
  bald:p('M-21.5 4q-3 -14 3 -18q-1 10 1 14zM21.5 4q3 -14 -3 -18q1 10 -1 14z',col)};
 const hat=(a,b,vis,x='')=>p('M-22 -7C-23 -32 23 -32 22 -7z',a)+(vis?p('M-24 -7q24 -9 '+(vis===2?'56 1q-28 1 -56 4':'48 0q-24 5 -48 0')+'z',b):'')+x;
 const H={cap:F.short+hat('#22252C','#15171C',2),cap2:F.short+hat('#33507A','#1F3350',1),cap3:F.short+hat('#D8463C','#B5342B',2),police:F.short+hat('#234A80','#16305A',1,p('M0 -20l6 3v5q-2 5 -6 6q-4 -1 -6 -6v-5z','#F5C84B')),
  fireman:hat('#D8463C','#B5342B',1,p('M0 -24l7 4v6q-2 5 -7 7q-5 -2 -7 -7v-6z','#F5C84B')),medic:F.short+hat('#F28B2E','#D06F15',1,p('M-2.5 -23h5v5h5v5h-5v5h-5v-5h-5v-5h5z','#fff')),
  hard:hat('#F7C531','#DDA515',1,r(-3.5,-29,7,18,3,'#DDA515')),chef:p('M-19 -9v-12c-15 -4 -8 -22 5 -17c5 -10 24 -10 27 0c14 -4 20 13 6 17v12q-19 -5 -38 0z','#fff','stroke="#D5DAE0" stroke-width="1.5"')};
 return {back:B[h]||'',front:h==='curl'?p('M-21 0C-24 -27 24 -27 21 0C17 -10 10 -12 0 -11S-17 -10 -21 0z',col):H[h]||F[h]||cap}}
const HELD={};/* 손에 드는 것: 이름 → 배율(소품을 줄여 손 위치에) */
function person(who,arg,opt){const W=WHO[who];const [pf,...acc]=String(arg||'stand').split('+');let [pose,fc]=pf.split('/');pose=pose||'stand';const P=POSE[pose];if(!P)throw new Error('자세 없음: '+pose);
 const sk={sk1:'#FBE3CC',sk2:'#DDA574',sk3:'#B57A4A',sk4:'#85532F'}[acc.find(a=>/^sk\d$/.test(a))]||SK[(who.length+who.charCodeAt(0))%3],[hs,hc,top,bot,ad]=W,baby=who==='baby',S=(ad?1.24:baby?.72:1);
 const has=a=>acc.includes(a),wc=has('wheelchair'),dn=wc?15:P[7]||0,lean=pose==='lie'?0:(P[4]||0);
 const sh=-61+dn,hip=-32+dn,hd=-88+dn+(P[6]||0),hx=(P[5]||0)+(lean>0&&lean<20?2:0);
 const coat=has('coat'),tp=coat?'#C7543F':has('rain')?'#F5C93B':has('labcoat')?'#fff':top,edge=(tp==='#FFFFFF'||tp==='#fff')?'stroke="#CBD2DA" stroke-width="1.5"':'';
 const limb=(x0,y0,x1,y1,bx,w,col)=>l(`M${x0} ${y0}Q${f1((x0+x1)/2+bx)} ${f1((y0+y1)/2+3)} ${x1} ${y1}`,col,w);
 const hands=[[P[0][0],P[0][1]],[P[1][0],P[1][1]]];if(dn&&!['duck','sit','kneel','hurt','low'].includes(pose)){hands.forEach(h=>h[1]+=dn)}
 const legs=(wc?[[4,-9],[15,-9]]:[P[2],P[3]]).map(([x,y],i)=>limb(i?6:-6,hip-2,x,y-5,(i?1:-1)*(dn?dn*.75:1),10,bot)+e(x+(lean>0?3:i?2.5:-2.5),y-3,7.5,4.6,has('boots')?'#8A5A2B':has('barefoot')?sk:'#33394A')+(has('pads')?c((x+(i?6:-6))/2+(i?1:-1),(y+hip)/2,5,'#4B5563'):'')).join('');
 const body=p(`M-13 ${sh-4}Q0 ${sh-9} 13 ${sh-4}Q17 ${hip-12} 14 ${hip+3}Q0 ${hip+7} -14 ${hip+3}Q-17 ${hip-12} -13 ${sh-4}z`,tp,edge);
 const over=(has('vest')?p(`M-13 ${sh-4}L-5 ${sh-6}L-4 ${hip+4}L-14 ${hip+3}zM13 ${sh-4}L5 ${sh-6}L4 ${hip+4}L14 ${hip+3}z`,'#C7E84B')+l(`M-14 ${sh+13}h9M5 ${sh+13}h9`,'#EEF2F4',3):'')
  +(has('lifevest')?p(`M-15 ${sh-6}L-3 ${sh-6}V${hip}H-16zM15 ${sh-6}L3 ${sh-6}V${hip}H16z`,'#F2602B')+l(`M-15 ${sh+9}h30M-15 ${sh+19}h30`,'#24303F',2.4):'')
  +(has('belt')?l(`M-12 ${sh-2}L13 ${hip-2}`,'#24303F',4.5)+l(`M-14 ${hip}H14`,'#24303F',4):'')+(has('apron')?r(-9,sh+6,18,hip-sh+4,4,'#fff','opacity=".9"'):'')
  +(has('bag')?l(`M-10 ${sh-4}v18M10 ${sh-4}v18`,'#3D7EA6',4):'')+(has('hanbok')?p(`M-14 ${sh+12}Q0 ${sh+7} 14 ${sh+12}L${wc?18:23} ${wc?hip+8:-7}Q0 ${wc?hip+13:-2} -${wc?18:23} ${wc?hip+8:-7}z`,['girl','girl2','girl3','mom','grandma','woman','teacher'].includes(who)?'#D9486E':'#3F6FB0')+l(`M0 ${sh-6}l-5 12M0 ${sh-6}l5 12`,'#fff',3)+l(`M2 ${sh+5}q8 4 6 20`,'#C23A56',3):'')+(has('swim')?p(`M-13 ${sh-4}Q0 ${sh+6} 13 ${sh-4}L14 ${hip+3}Q0 ${hip+7} -14 ${hip+3}z`,'#3D9BC9'):'');
 const arms=[0,1].map(i=>{const s=i?1:-1,[x,y]=hands[i];if(i&&pose==='elbow'){const k=shade(tp==='#fff'||tp==='#FFFFFF'?'#E3E8EE':tp,-14);return c(x,y,4.9,sk)+l(`M12 ${sh}L25 ${sh-6}L-7 ${y}`,k,11)}const cx=(s*13+x)/2+s*(Math.abs(x)<18?9:3);return l(`M${s*12} ${sh}Q${f1(cx)} ${f1((sh+y)/2+(y<sh?0:4))} ${x} ${y}`,has('swim')?sk:tp==='#fff'||tp==='#FFFFFF'?'#E3E8EE':shade(tp,-14),8)+c(x,y,has('gloves')?6.4:pose==='stop'&&i?6.6:4.9,has('gloves')?(tp==='#fff'||tp==='#FFFFFF'?'#2F6FB0':'#1F4E8C'):sk)+(has('pads')?c(cx,(sh+y)/2+3,4.6,'#4B5563'):'')});
 const H=hair(hs,hc);const fk=fc||({fall:'oops',trip:'oops',duck:'worry',low:'worry',hurt:'hurt',belly:'hurt',head:'hurt',cold:'worry',cheer:'happy',throat:'hurt',no:'angry',cover:'worry',elbow:'calm',think:'calm',selfhug:'calm',listen:'smile',lie:'sleep'}[pose]||'smile');
 const headG=`<g transform="translate(${hx} ${hd})${baby?' scale(1.18)':''}">`+H.back+c(-21,1,4,sk)+c(21,1,4,sk)+c(0,0,21,sk)+face(fk)+H.front
  +(has('helmet')?p('M-24 -4C-26 -34 26 -34 24 -4Q0 -12 -24 -4z','#3D7EA6')+l('M-8 -25L-10 -10M8 -25L10 -10','#fff',2.4)+l('M-20 -4Q-16 18 0 21Q16 18 20 -4','#33394A',1.8):'')
  +(has('hardhat')?p('M-23 -6C-24 -34 24 -34 23 -6z','#F7C531')+p('M-27 -6q27 -8 54 0q-27 6 -54 0z','#DDA515'):'')
  +(has('hood')?p('M-25 6C-30 -36 30 -36 25 6C21 -14 -21 -14 -25 6z','#E9B52B'):'')
  +(has('winterhat')?p('M-22 -6C-23 -32 23 -32 22 -6z','#3D7EA6')+r(-24,-11,48,9,4,'#F0F3F6')+c(0,-29,6,'#F0F3F6'):'')+(has('sunhat')?p('M-17 -12C-18 -33 18 -33 17 -12z','#F1D58A')+e(0,-11,31,6,'#E5C36A'):'')
  +(has('goggles')?r(-16,-7,32,13,6,'#BFE3F2','stroke="#33394A" stroke-width="2.4" opacity=".9"')+c(-7.5,-1,2.2,INK)+c(7.5,-1,2.2,INK):'')
  +(has('glasses')?`<g fill="none" stroke="#33394A" stroke-width="1.8"><circle cx="-7.5" cy="-1" r="6"/><circle cx="7.5" cy="-1" r="6"/><path d="M-1.5 -1h3"/></g>`:'')
  +(has('mask')?p('M-14 3Q0 -1 14 3Q14 17 0 18Q-14 17 -14 3z','#fff','stroke="#B9C6D2" stroke-width="1.5"')+l('M-14 5L-20 0M14 5L20 0','#B9C6D2',1.5):'')
  +(has('earmuff')?l('M-21 0C-23 -31 23 -31 21 0','#D8463C',3.5)+r(-27,-7,9,17,4,'#D8463C')+r(18,-7,9,17,4,'#D8463C'):'')
  +(has('scarf')?r(-15,15,30,9,4.5,'#D8463C')+r(5,18,8,18,3,'#C23A31'):'')
  +(has('headphone')?l('M-21 0C-23 -29 23 -29 21 0','#33394A',3)+r(-26,-6,8,14,4,'#33394A')+r(18,-6,8,14,4,'#33394A'):'')
  +(has('sweat')?p('M19 -20q-5 8 0 9q5 -1 0 -9zM-20 -16q-4 6 0 7q4 -1 0 -7z','#6BB7E8'):'')
  +(has('bandage')?r(-20,-16,40,7,2,'#fff','stroke="#D5DAE0"'):'')
  +(has('hearing')?l('M17 -7q6 -4 8 3q1 7 -4 9','#3D7EA6',4):'')+'</g>';
 const sling=has('sling')?p(`M-11 ${sh-6}L13 ${sh+14}L-8 ${sh+22}z`,'#fff','stroke="#C9D1D9" stroke-width="1.6"'):'';
 const cast=has('cast')?l(`M${P[3][0]*.7+2} ${hip+12}L${P[3][0]} -7`,'#fff',13)+l(`M${P[3][0]*.7-3} ${hip+16}l9 3M${P[3][0]-4} -12l9 2`,'#C9D1D9',1.6):'';
 const blood=has('knee')?c(P[3][0]*.7+3,(P[3][1]+hip)/2+2,4.4,'#D8463C'):'';const red=has('burn')?c(hands[1][0],hands[1][1],8.4,'#E8604E','opacity=".6"'):'';const hb=has('handcut')?c(hands[1][0]+2,hands[1][1],2.8,'#D8463C'):'';
 const itN=acc.find(a=>a.startsWith('=')),it=itN?itN.slice(1):null;let held='';
 if(it){const [n,v]=it.split('_');const d=PROP[n];if(!d)throw new Error('손에 들 것 없음: '+n);const two=['hold','belly','cold'].includes(pose),X=two?0:hands[1][0]+(pose==='call'?1:3),Y=two?hands[1][1]:hands[1][1],b=d.b||[40,40],k=Math.min(d.h||1,30/Math.max(b[0],b[1]*.86));held=g(X,Y+b[1]*k/2,f1(k*10)/10||.3,d.f(v||''))}
 const wcB=wc?l(`M-20 ${sh+2}V${hip+8}H12L22 -5H32`,'#5C6B7E',4.5)+r(-24,sh,7,30,3,'#3D7EA6'):'',wcF=wc?c(-7,-19,19,'none','stroke="#33394A" stroke-width="4"')+c(-7,-19,3,INK)+l('M-7 -36v34M-24 -19h34','#8E9BA8',1.4)+c(24,-5,5.5,'none','stroke="#33394A" stroke-width="3"'):'',cn=has('cane')?l(`M${hands[1][0]} ${hands[1][1]-8}L${hands[1][0]+20} -1`,'#8E9BA8',5.6)+l(`M${hands[1][0]} ${hands[1][1]-8}L${hands[1][0]+20} -1`,'#fff',4)+l(`M${hands[1][0]+15} -9L${hands[1][0]+20} -1`,'#E2574C',4.4):'';
 const back=['up','cheer','head','ear','duck','call','pointup','stretch','cover','elbow','throat','think','low'].includes(pose);
 const core=wcB+legs+cast+blood+(back?body+over+sling+headG+arms.join(''):arms[0]+(['hold','belly','cold','selfhug','no','bow'].includes(pose)?'':arms[1])+body+over+sling+headG+(['hold','belly','cold','selfhug','no','bow'].includes(pose)?arms[0]+arms[1]:''))+(back?'':'')+red+hb+held+wcF+cn;
 let tr='';if(pose==='lie')tr=`transform="translate(-52 -12) rotate(90) translate(0 0)"`;else if(lean)tr=`transform="rotate(${lean} 0 ${pose==='fall'?-30:-4})"`;
 const an={wave:'an-wave',run:'an-run',walk:'an-walk',cheer:'an-hop',cold:'an-shake',up:'an-hop'}[pose]||(pose==='lie'?'':'an-breath');
 return `<g transform="scale(${S})">${pose==='lie'?e(0,2,60,5,'#000','opacity=".10"'):e(0,1,22+(P[4]?6:0),4.5,'#000','opacity=".13"')}<g class="${an}"><g ${tr}>${core}</g></g></g>`}
function shade(h,a){const n=parseInt(h.slice(1).length===3?h.slice(1).replace(/./g,'$&$&'):h.slice(1),16);const k=v=>Math.max(0,Math.min(255,v+a));return '#'+[k(n>>16),k(n>>8&255),k(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const PROP={},BG={};
G.CCART={PROP,BG,WHO,POSE,h:{r,c,e,p,l,t,tw,g,esc,shade,f1,INK,person},
 parse(s){return String(s).split(';').map(x=>x.trim()).filter(Boolean)},
 item(s){const m=/^([a-z0-9]+)(?::([^@]*?))?(?:@(-?\d+)(?:,(-?\d+))?)?(?:\*([\d.]+))?(<)?$/.exec(s);if(!m)throw new Error('읽을 수 없음: '+s);return {n:m[1],v:(m[2]||'').trim(),x:m[3]===undefined?240:+m[3],y:m[4]===undefined?null:+m[4],s:m[5]?+m[5]:1,fl:!!m[6]}},
 body(spec){const L=this.parse(spec);const b=this.item(L[0]);if(!BG[b.n])throw new Error('배경 없음: '+b.n);let out=`<g class="bg">${BG[b.n](b.v)}</g>`;
  L.slice(1).forEach((s,i)=>{const o=this.item(s);let inner,y,cls='',one=1;
   if(WHO[o.n]){inner=person(o.n,o.v);y=o.y??238;cls='who';one=1.22}
   else{const d=PROP[o.n];if(!d)throw new Error('그림 없음: '+o.n);inner=d.f(o.v);y=o.y??(d.y??236);cls=d.a||'';const mx=Math.max(d.b[0],d.b[1]*1.1);one=d.s||(d.fix?1:mx<=48?1.6:mx<=66?1.45:mx<=100?1.25:1.08)}
   out+=`<g class="it" data-i="${i+1}" transform="translate(${o.x} ${y})"><g class="pop"><g class="${WHO[o.n]?'':cls}" ${o.s*one!==1||o.fl?`transform="scale(${o.fl?-1:1} 1) scale(${f1(o.s*one*100)/100})"`:''}>${inner}</g></g></g>`});
  return out},
 svg(spec,o={}){let b;try{b=this.body(spec)}catch(er){if(o.strict)throw er;b=BG.plain('')}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" class="cca ${o.cls||''}" role="img" ${o.alt?`aria-label="${esc(o.alt)}"`:'aria-hidden="true"'}>${b}</svg>`},
 check(spec){try{this.body(spec);return ''}catch(er){return er.message}}
};
})(typeof window!=='undefined'?window:globalThis);
