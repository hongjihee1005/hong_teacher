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
/* 스티커 사람(2026-12-24 선생님 그림에 맞춤): 두꺼운 흰 테두리 · 넓은 얼굴 · 머리 윤기 · 옷 디테일.
   [머리모양, 머리색, 옷, 아래옷, 어른, {fit 옷 모양, in 안쪽 색, leg skirt|shorts, gl 안경, sk 살빛, w·h 몸집, fr 주근깨, band 머리끈}] */
const WHO={
 boy:['short','#33302F','#EE7C5E','#46608C',0,{shoe:'#4F86B5',fit:'stripe',in:'#FBE3D2'}],girl:['bob','#5A3B2B','#F5BE4B','#7466B0',0,{shoe:'#D9695A',pin:'#D9574A',fit:'collar',in:'#FFFDF7',leg:'skirt'}],
 boy2:['curl','#4A352A','#5BA383','#6A5647',0,{shoe:'#E0A33C',fit:'hood',gl:1,w:1.06,sk:'#E9B78E'}],girl2:['tail','#33302F','#F6C64F','#4F8CB8',0,{fit:'overall',band:'#D9574A',h:1.03}],
 boy3:['crop','#6B4630','#8F80C6','#46515F',0,{shoe:'#5B6B8C',fit:'tee',in:'#F3EEFB',leg:'shorts',h:1.05,w:.95,fr:1}],girl3:['pig','#3A2C28','#EC8FA6','#4F7E74',0,{shoe:'#D9695A',fit:'dots',in:'#FFF1F0',leg:'skirt',band:'#D9574A',h:.96}],
 baby:['tuft','#7A5138','#FFD98A','#FFD98A',0,{fit:'plain'}],
 teacher:['bob','#5B3A2B','#3C7F83','#39424F',1,{fit:'cardigan',in:'#FFFDF7',leg:'skirt',tag:1}],teacherm:['short','#33302F','#4F739F','#3F4757',1,{tag:1,fit:'shirt',in:'#DCE8F2',gl:1}],
 mom:['wavy','#5E3A29','#CF6F55','#7E4F45',1,{fit:'dots',in:'#F9DCCB',leg:'skirt'}],dad:['short','#33302F','#4C7396','#46567E',1,{fit:'shirt',in:'#DCE8F2'}],
 grandma:['bun','#A9ACB6','#8E7BB0','#5E5080',1,{fit:'cardigan',in:'#FFFDF7',leg:'skirt',band:'#CB5460',old:1}],grandpa:['short','#B9BCC5','#7C8C62','#4B5C86',1,{fit:'vest',in:'#EFD9AE',gl:1,old:1}],
 adult:['crop','#4A382F','#8B94A3','#444B59',1,{fit:'shirt',in:'#E8ECF1'}],woman:['tail','#46302A','#C7718F','#3F4656',1,{fit:'collar',in:'#FFF1F4',band:'#8A4A66'}],
 stranger:['cap','#3A3D44','#6A7280','#3A3E49',1,{fit:'hood'}],
 doctor:['bob','#3E2E28','#FFFFFF','#6FA7C4',1,{fit:'coat',in:'#9CC8DC'}],nurse:['bun','#5A3B2B','#A9DCE0','#A9DCE0',1,{fit:'vneck',in:'#FFFDF7'}],
 cop:['police','#33302F','#3A67A3','#2A3A5A',1,{fit:'shirt',in:'#26406C'}],firefighter:['fireman','#33302F','#E5703A','#444856',1,{fit:'zip',in:'#F3E08A'}],
 medic:['medic','#33302F','#F0923A','#3B4A66',1,{fit:'zip',in:'#EEF2F4'}],
 worker:['hard','#33302F','#EFA644','#4C5C70',1,{fit:'shirt',in:'#F9DDAE'}],driver:['cap2','#33302F','#5681AE','#3A424F',1,{fit:'shirt',in:'#E6EEF6'}],
 cook:['chef','#33302F','#FFFFFF','#525766',1,{fit:'coat',in:'#D9574A'}],scientist:['short','#5B4030','#FFFFFF','#5F6B80',1,{fit:'coat',in:'#8FB59B',gl:1}],
 lifeguard:['cap3','#4A2F20','#F3D05A','#D5493D',1,{fit:'plain',leg:'shorts'}],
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
 const E=m[0],k1='#2A2F3A';let eye='',bw='';
 if(E==='o')eye=e(-7.8,-1,2.5,3.3,k1)+e(7.8,-1,2.5,3.3,k1)+e(-7.8,.9,1.5,.9,'#7A5A4C')+e(7.8,.9,1.5,.9,'#7A5A4C')+c(-6.9,-2.3,1,'#fff')+c(8.700,-2.3,1,'#fff')+c(-8.900,-.1,.45,'#fff')+c(6.700,-.1,.45,'#fff');
 if(E==='O')eye=c(-7.5,-1,4,'#fff')+c(7.5,-1,4,'#fff')+c(-7.5,-1,2,k1)+c(7.5,-1,2,k1);if(E==='O')bw=l('M-11.500 -9.500q3 -2.200 6 -1.500M11.500 -9.500q-3 -2.200 -6 -1.500','#5C4438',1.6);
 if(E==='^')eye=l('M-10.5 0q3 -4.5 6 0M4.5 0q3 -4.5 6 0',k1,2.1);
 if(E==='-')eye=l('M-10.5 -1q3 3 6 0M4.5 -1q3 3 6 0',k1,2.1);
 if(E==='b'||E==='T')eye=e(-7.6,0,2.5,3,k1)+e(7.6,0,2.5,3,k1)+c(-6.800,-1.200,.9,'#fff')+c(8.400,-1.200,.9,'#fff');if(E==='b'||E==='T')bw=l('M-11.500 -7.200q2.500 -2.400 6.500 -3M11.500 -7.200q-2.500 -2.400 -6.500 -3','#5C4438',1.7);
 if(E==='T')eye+=p('M-10 3q-4 8 0 9q4 -1 0 -9zM10 3q-4 8 0 9q4 -1 0 -9z','#6BB7E8');
 if(E==='v')eye=e(-7.5,0,2.4,2.7,k1)+e(7.5,0,2.4,2.7,k1);if(E==='v')bw=l('M-11.500 -9.500l7 3M11.500 -9.500l-7 3','#4A342B',2);
 if(E==='x')eye=l('M-10 -3l5 3 -5 3M10 -3l-5 3 5 3',k1,2);
 if(E==='@')eye=l('M-10 -1a3 3 0 1 1 3 3M5 -1a3 3 0 1 1 3 3',k1,1.6);
 let mo=m[1]==='O'?p('M-6 6h12q-1 8 -6 8t-6 -8z','#A8403A')+p('M-5.200 6h10.400l-.5 1.900h-9.400z','#fff')+p('M-4 11.5q4 -2.5 8 0q-2 2.5 -4 2.5t-4 -2.5z','#F08A86'):m[1]==='D'?e(0,9,4,4.6,'#A8403A'):l(m[1],'#9C4238',2);
 if('o^-'.includes(E))bw=l('M-11 -9.300q3.200 -2.300 6.200 -1.100M11 -9.300q-3.200 -2.300 -6.200 -1.100','#5C4438',1.5);
 return `<!--b--><g transform="scale(1.12 1.06)">${bw}</g><!--/b--><g transform="scale(1.12 1.06)">`+`<g class="eyes">${eye}</g>`+l('M-1.4 4.6q1.4 1.300 2.8 0','#D2906C',1.5)+`<g transform="translate(0 1.4)">${mo}</g>`+(['sick','angry','mean'].includes(k)?'':e(-13.5,6,3.8,2.7,'#F08E78','opacity=".5"')+e(13.5,6,3.8,2.7,'#F08E78','opacity=".5"')+l('M-14.800 5l-.9 1.800M-12.600 5l-.9 1.800M12.600 5l-.9 1.800M14.800 5l-.9 1.800','#E06F5C',.7,'opacity=".7"'))+(k==='sick'?e(-12,5,4,3,'#E8604E','opacity=".45"')+e(12,5,4,3,'#E8604E','opacity=".45"'):'')+'</g>'}
function hair(h,col,band='#D9574A',pin){const hi=shade(col,34),T='M-24.500 3C-29 -36 29 -36 24.500 3',sheen=l('M-15 -17Q-8 -24.500 5 -24',hi,3.4,'opacity=".75"')+l('M10 -23.200Q12.500 -22.400 14.500 -20.800',hi,2.600,'opacity=".6"');
 const st=(d,q=.55)=>l(d,shade(col,-26),1.3,`opacity="${q}"`),dn=st('M3 -22Q14 -19 18 -11M-3 -21Q-13 -17 -17 -9M9 -17Q14 -14 15 -12M-1 -18Q-9 -14 -11 -9.500M20 -12Q22.500 -7 23.200 -3M-20.500 -11Q-22.500 -7 -23.200 -3');
 const cap=p(T+'C21 -6 17 -11 9 -15C2 -8 -12 -4 -24.500 3z',col)+dn+sheen+(pin?r(12,-13,9,3.6,1.8,pin,'transform="rotate(38 16 -11)"'):'');
 const tie=(x,y)=>r(x-2.6,y-4,5.2,8,2.4,band);
 const B={bob:p('M-26 2C-31 -36 31 -36 26 2Q30 14 23 21.500Q15 24 12 16.500H-12Q-15 24 -23 21.500Q-30 14 -26 2z',col)+st('M-26 7Q-26 14 -20 19M26 7Q26 14 20 19M-22.500 9Q-22 14 -16.500 18M22.500 9Q22 14 16.500 18'),wavy:p('M-26 0C-31 -36 31 -36 26 0Q32.500 9 28.500 17Q33 27 24 33Q13.500 34 15 25Q17 20 11.500 16.500H-11.500Q-17 20 -15 25Q-13.500 34 -24 33Q-33 27 -28.500 17Q-32.500 9 -26 0z',col)+st('M-27.500 6Q-28 13 -24 17Q-26 24 -22 29M27.500 6Q28 13 24 17Q26 24 22 29M-22 12Q-19 18 -19.500 26M22 12Q19 18 19.500 26'),
  tail:p('M15 -18Q41 -26 40 2Q39 20 28 22Q32 4 17 -4z',col)+st('M24 -15Q35 -12 34 4M29 -6Q31 6 30 14')+tie(20,-13),pig:p('M-23 -4Q-39 -4 -36 14Q-34 25 -27 21Q-25 10 -21 4zM23 -4Q39 -4 36 14Q34 25 27 21Q25 10 21 4z',col)+st('M-31 2Q-32 12 -30 19M31 2Q32 12 30 19')+tie(-25,0)+tie(25,0),
  bun:c(0,-33,9.500,col)+l('M-4 -38q4 -2 7 1',hi,2.4,'opacity=".7"')+r(-7,-28.500,14,5,2.5,band),curl:c(-20,-10,9,col)+c(-15,-20,10,col)+c(-3,-26,11,col)+c(10,-24,11,col)+c(19,-15,10,col)+c(23,-5,7,col)};
 const F={short:p(T+'C23 -5 21 -9 16 -12C6 -7 -8 -9 -15 -14C-20 -10 -23 -5 -24.500 3z',col)+dn+sheen,crop:p('M-24.500 3C-28 -18 -22 -28 -12 -28L-8 -32L-3 -28L3 -33L7 -28L14 -31L14 -26C24 -22 27 -14 24.500 3C23 -6 21 -10 17 -12L10 -9L4 -12L-3 -9L-9 -12L-16 -9C-21 -8 -23 -4 -24.500 3z',col)+l('M-13 -20Q-6 -24 4 -23',hi,3.2,'opacity=".7"'),
  tuft:p('M-8 -19q-1 -12 10 -10q-6 3 1 10z',col),bun:p(T+'C22 -9 14 -16 1 -16S-21 -9 -24.500 3z',col)+dn+sheen,pig:p(T+'C22 -5 18 -11 12 -12L1 -13L-10 -12C-18 -11 -22 -5 -24.500 3z',col)+sheen+l('M0 -22.500V-15',hi,1.5,'opacity=".8"'),tail:p(T+'C22 -7 15 -13 6 -15C-2 -8 -14 -6 -24.500 3z',col)+dn+sheen,
  curl:p('M-24 0Q-26 -8 -19 -14Q-14 -9 -8 -12Q-3 -7 3 -11Q9 -7 14 -12Q21 -11 24 0Q29 -26 0 -28Q-29 -26 -24 0z',col)+l('M-13 -20Q-7 -25 2 -24',hi,3.2,'opacity=".7"'),
  wavy:p(T+'C22 -6 14 -13 3 -17C-2 -9 -14 -4 -24.500 3z',col)+dn+sheen};
 const hat=(a,b,vis,x='')=>F.short+'<g transform="scale(1.15 1.08)">'+p('M-22 -7C-23 -32 23 -32 22 -7z',a)+(vis?p('M-24 -7q24 -9 '+(vis===2?'56 1q-28 1 -56 4':'48 0q-24 5 -48 0')+'z',b):'')+x+'</g>';
 const H={cap:hat('#22252C','#15171C',2),cap2:hat('#33507A','#1F3350',1),cap3:hat('#D8463C','#B5342B',2),police:hat('#234A80','#16305A',1,p('M0 -20l6 3v5q-2 5 -6 6q-4 -1 -6 -6v-5z','#F5C84B')),
  fireman:hat('#D8463C','#B5342B',1,p('M0 -24l7 4v6q-2 5 -7 7q-5 -2 -7 -7v-6z','#F5C84B')),medic:hat('#F28B2E','#D06F15',1,p('M-2.5 -23h5v5h5v5h-5v5h-5v-5h-5v-5h5z','#fff')),
  hard:hat('#F7C531','#DDA515',1,r(-3.5,-29,7,18,3,'#DDA515')),chef:F.short+p('M-19 -9v-12c-15 -4 -8 -22 5 -17c5 -10 24 -10 27 0c14 -4 20 13 6 17v12q-19 -5 -38 0z','#fff','stroke="#D5DAE0" stroke-width="1.5"')};
 return {back:B[h]||'',hat:!!H[h],front:H[h]||F[h]||cap}}
const HELD={};/* 손에 드는 것: 이름 → 배율(소품을 줄여 손 위치에) */
/* 흰 테두리: 같은 그림을 한 색으로 두껍게 한 번 더 그려 뒤에 깖(얼굴은 뺌) */
const brow=b=>{const m=/<!--b-->(.*?)<!--\/b-->/.exec(b);return m?b.replace(m[0],'').replace('<!--H-->','<!--f-->'+m[1]+'<!--/f-->'):b};
const ring=(b,col,w)=>b.replace(/<!--f-->.*?<!--\/f-->/g,'').replace(/<text.*?<\/text>/g,'').replace(/ class="[^"]*"/g,'').replace(/ opacity="[^"]*"/g,'').replace(/<(path|circle|ellipse|rect)([^>]*?)\/>/g,(m,t,a)=>{const n=/fill="none"/.test(a),k=/stroke-width="([\d.]+)"/.exec(a),z=(n?(k?+k[1]:2):k&&!/stroke="none"/.test(a)?+k[1]:0)+w;
 return `<${t}${a.replace(/ ?(fill|stroke|stroke-width|stroke-linejoin|stroke-linecap|stroke-dasharray)="[^"]*"/g,'')} fill="${n?'none':col}" stroke="${col}" stroke-width="${z}" stroke-linejoin="round" stroke-linecap="round"/>`});
/* 옷 모양: 줄무늬·깃·후드·멜빵·조끼·카디건 … */
function cloth(k,tp,a,bot,y,h){const d=shade(tp,-22),nk=c=>l(`M-7 ${y-5}Q0 ${y+1} 7 ${y-5}`,c,3.2),col=c=>p(`M-9 ${y-6.5}L0 ${y-1}L-6 ${y+5}L-12 ${y-3}zM9 ${y-6.5}L0 ${y-1}L6 ${y+5}L12 ${y-3}z`,c),bt=(x,n,c,q=1.3)=>Array.from({length:n},(_,i)=>`<circle cx="${x}" cy="${y+8+i*7.5}" r="${q}" fill="${c}"/>`).join('');
 return {stripe:()=>l(`M-16 ${y+7}H16M-15.500 ${y+15}H15.500M-15 ${y+23}H15`,a,3.6)+nk(d),collar:()=>p(`M0 ${y-3}Q-12 ${y-9} -12 ${y-1}Q-8 ${y+6} 0 ${y-1}Q8 ${y+6} 12 ${y-1}Q12 ${y-9} 0 ${y-3}z`,a)+bt(0,3,d)+l(`M-11 ${y+1}Q-7 ${y+4} 0 ${y+.4}Q7 ${y+4} 11 ${y+1}`,d,.8,'opacity=".5"'),
  hood:()=>p(`M-9 ${h-10}H9L12 ${h-1}H-12z`,d)+l(`M-4 ${y}V${y+8}M4 ${y}V${y+8}`,'#FFFDF7',1.7)+c(-4,y+8.600,1.200,'#E9DFCB')+c(4,y+8.600,1.200,'#E9DFCB')+l(`M-7.600 ${h-8.600}H7.600`,'#fff',.8,'stroke-dasharray="1.6 1.8" opacity=".7"'),overall:()=>r(-10,y+8,20,h-y-3,3,bot)+p(`M-16.4 ${h-7}H16.4L16 ${h+3}Q0 ${h+7} -16 ${h+3}z`,bot)+l(`M-9 ${y+10}L-10 ${y-5}M9 ${y+10}L10 ${y-5}`,bot,4)+c(-8,y+11,1.7,'#F6D66B')+c(8,y+11,1.7,'#F6D66B')+l(`M-8.200 ${y+14}V${h-5}M8.200 ${y+14}V${h-5}`,'#fff',.8,'stroke-dasharray="1.6 1.8" opacity=".7"')+l(`M-5 ${y+17}H5V${y+22}Q0 ${y+25} -5 ${y+22}z`,shade(bot,-24),1.4),
  tee:()=>r(-16.6,y+8,33.2,9,0,a)+nk(d),dots:()=>[[-9,6],[6,4],[-1,12],[-11,18],[10,15],[2,22],[-6,26]].map(([x,q])=>q<h-y+2?c(x,y+q,1.7,a):'').join('')+nk(a),
  cardigan:()=>p(`M-5 ${y-4.500}Q0 ${y-2} 5 ${y-4.500}L6 ${h+4.500}H-6z`,a)+l(`M-6 ${y-4}L-6.500 ${h+4}M6 ${y-4}L6.500 ${h+4}`,d,1.6)+bt(9.6,3,'#FFFDF7'),vest:()=>p(`M-7 ${y-5.500}L0 ${y+11}L7 ${y-5.500}Q0 ${y-3} -7 ${y-5.500}z`,a)+l(`M-7 ${y-5}L0 ${y+11}L7 ${y-5}`,d,2)+l(`M0 ${y+11}V${h+4}M-15 ${h}H15`,d,1.5),
  shirt:()=>col(a)+l(`M0 ${y+1}V${h+4}`,d,1.6)+l(`M2 ${y+4}V${h+3}`,'#fff',.7,'stroke-dasharray="1.4 1.8" opacity=".6"')+bt(0,3,'#FFFDF7',1)+r(4.500,y+9,7.500,8,1.6,shade(tp,22),`stroke="${d}" stroke-width="1"`),coat:()=>p(`M-7 ${y-5}L0 ${y+13}L7 ${y-5}Q0 ${y-2} -7 ${y-5}z`,a)+l(`M-7 ${y-5}L0 ${y+13}L7 ${y-5}M0 ${y+13}V${h+4}`,'#C3CCD6',1.7)+r(5,y+15,7,7,1.5,'none','stroke="#C3CCD6" stroke-width="1.3"'),
  vneck:()=>p(`M-7 ${y-5}L0 ${y+4}L7 ${y-5}Q0 ${y-3} -7 ${y-5}z`,a)+l(`M-7 ${y-5}L0 ${y+4}L7 ${y-5}`,d,1.8),zip:()=>l(`M0 ${y-3}V${h+4}`,d,2)+l(`M-15 ${y+17}H15`,a,4.500)+nk(d),plain:()=>nk(d)}[k]?.()||''}
/* 소매 끝단: 팔 곡선의 끝부분만 다른 색 */
const cuff=(a,b,m,n,x,y,k)=>{if(!k)return '';const q=t=>[(1-t)*(1-t)*a+2*t*(1-t)*m+t*t*x,(1-t)*(1-t)*b+2*t*(1-t)*n+t*t*y].map(f1).join(' ');return `<path d="M${q(.74)}L${q(.87)}" fill="none" stroke="${k}" stroke-width="10"/>`};
/* 차시마다 다른 차림: CCART.look = 차시 번호. 한 차시 안에서는 같은 친구가 같은 차림. 0이면 기본 */
const KID=['boy','girl','boy2','girl2','boy3','girl3'],FIT=[['#EE7C5E','#46608C','stripe','#FBE3D2'],['#5BA383','#6A5647','hood','#FFFDF7'],['#F5BE4B','#7466B0','collar','#FFFDF7'],['#8F80C6','#46515F','tee','#F3EEFB'],['#5C9CCB','#5A4F4A','stripe','#EAF4FB'],['#EC8FA6','#4F7E74','dots','#FFF1F0'],['#F6C64F','#4F8CB8','overall','#FFFDF7'],['#C8685A','#4B5870','shirt','#F9E3DC'],['#6BB0A8','#8A5B49','hood','#FFFDF7'],['#F0A15E','#50688E','dots','#FFF3E2'],['#A9C46C','#5B6B8C','tee','#FBF8E6'],['#7D8FCB','#C06C6C','cardigan','#FFFDF7'],['#EAE3D4','#5E7F6C','collar','#EE7C5E']],
 BH=['short','crop','curl','short','crop'],GH=['bob','tail','pig','wavy','bun'],HC=['#33302F','#5A3B2B','#4A352A','#6B4630','#3A2C28'],BC=['#D9574A','#3F7FAE','#E9A93A','#5BA383'];
const MOD={teacher:[['#3C7F83','#39424F','cardigan','bob'],['#C0705E','#4B4450','cardigan','wavy'],['#6F7FB8','#3F4656','collar','tail'],['#D39A3F','#4F5A4C','cardigan','bun']],teacherm:[['#4F739F','#3F4757','shirt','short'],['#7C9170','#46505C','vest','crop'],['#8E6E63','#3F4757','shirt','short']],mom:[['#CF6F55','#7E4F45','dots','wavy'],['#6E9C8C','#4F5A6B','cardigan','bob'],['#9A78B5','#4B4A66','collar','bun']],dad:[['#4C7396','#46567E','shirt','short'],['#7F8F5E','#5A4E46','shirt','crop'],['#B8674F','#46505F','hood','short']],grandma:[['#8E7BB0','#5E5080','cardigan','bun'],['#C07A8A','#5C5563','cardigan','bob'],['#5E9A94','#4F5668','dots','curl']],grandpa:[['#7C8C62','#4B5C86','vest','short'],['#A0785C','#55524F','vest','short'],['#5F7F9C','#4F4A46','shirt','short']]};
function dress(w){const W=WHO[w],n=G.CCART.look|0;if(!n)return W;const k=KID.indexOf(w),O=W[5]||{};if(k<0){const m=MOD[w]&&MOD[w][n%MOD[w].length];return m?[m[3],W[1],m[0],m[1],W[4],{...O,fit:m[2]}]:W}
 const f=FIT[(k*2+n*5)%13],g=k%2,h=g?GH[((k>>1)+n)%5]:BH[((k>>1)+n)%5];return [h,HC[(k+n*2)%5],f[0],f[1],0,{...O,fit:f[2],in:f[3],leg:f[2]==='overall'?'':g?((k+n)%3?'skirt':''):(k+n)%4===1?'shorts':'',gl:(k*2+n*3)%7===1?1:0,fr:(k+n)%5===2?1:0,band:BC[(k+n)%4],shoe:['#D9695A','#4A3B3E','#4F86B5','#5B6B8C','#E0A33C'][(k*2+n)%5],pin:BC[(k+n+1)%4],sk:['','#F3C79E','','#E9B78E',''][(k+n)%5]||undefined}]}
const wcx=a=>a.includes('wheelchair');
const SHORT=['tee','stripe','overall','vneck','plain'];
function person(who,arg,opt){const W=dress(who),O=W[5]||{};const [pf,...acc]=String(arg||'stand').split('+');let [pose,fc]=pf.split('/');pose=pose||'stand';const P=POSE[pose];if(!P)throw new Error('자세 없음: '+pose);
 const sk={sk1:'#FBE3CC',sk2:'#DDA574',sk3:'#B57A4A',sk4:'#85532F'}[acc.find(a=>/^sk\d$/.test(a))]||O.sk||'#F9D5B1',[hs0,hc,top,bot,ad]=W,baby=who==='baby',S=f1((ad?1.24:baby?.72:1)*(O.h||1)*100)/100;
 const has=a=>acc.includes(a),hs=['helmet','hardhat','hood','winterhat','sunhat'].some(has)&&['bun','curl','crop','tuft'].includes(hs0)?'short':hs0,own=!['coat','rain','swim','labcoat','lifevest','hanbok'].some(has),fit=has('labcoat')?'coat':own?O.fit:'',inn=has('labcoat')?top:O.in||'#FFFDF7',lg=own&&!wcx(acc)&&!has('hanbok')?O.leg:'',wc=has('wheelchair'),dn=wc?15:P[7]||0,lean=pose==='lie'?0:(P[4]||0);
 const sh=-61+dn,hip=-32+dn,hd=-88+dn+(P[6]||0),hx=(P[5]||0)+(lean>0&&lean<20?2:0);
 const coat=has('coat'),tp=coat?'#C7543F':has('rain')?'#F5C93B':has('labcoat')?'#fff':top,edge=(tp==='#FFFFFF'||tp==='#fff')?'stroke="#CBD2DA" stroke-width="1.5"':'';
 const limb=(x0,y0,x1,y1,bx,w,col)=>l(`M${x0} ${y0}Q${f1((x0+x1)/2+bx)} ${f1((y0+y1)/2+3)} ${x1} ${y1}`,col,w);
 const hands=[[P[0][0],P[0][1]],[P[1][0],P[1][1]]];if(dn&&!['duck','sit','kneel','hurt','low'].includes(pose)){hands.forEach(h=>h[1]+=dn)}
 const legs=(wc?[[4,-9],[15,-9]]:[P[2],P[3]]).map(([x,y],i)=>(lg?limb(i?7:-7,hip-2,x,y-5,(i?1:-1)*(dn?dn*.75:1),8.6,sk)+(lg==='shorts'?l(`M${i?7:-7} ${hip-1}L${f1((i?7:-7)*.55+x*.45+(i?1:-1)*dn*.4)} ${f1(hip*.55+y*.45)}`,bot,13):l(`M${x} ${y-9.500}V${y-6}`,'#FFFDF7',8.6)+l(`M${x-3.800} ${y-11.400}h7.600`,O.band||'#D9574A',1.300)):limb(i?7:-7,hip-2,x,y-8,(i?1:-1)*(dn?dn*.75:1),12.5,bot)+l(`M${x-4.800} ${y-10}h9.600`,shade(bot,-26),2.200)+l(`M${f1((x+(i?7:-7))/2-1.500)} ${f1((y+hip)/2)}q1.500 1.200 3 .2`,shade(bot,-28),1.100,'opacity=".6"'))+r(x-7.5+(lean>0?2.5:i?1.5:-1.5),y-8,15,8.2,3.8,has('boots')?'#8A5A2B':has('barefoot')?sk:O.shoe||'#4A3B3E')+(O.shoe?r(x-7.5+(lean>0?2.5:i?1.5:-1.5)+(i?10:0),y-5.500,5,5,2.400,shade(O.shoe,34)):'')+(has('barefoot')||has('boots')?'':l(`M${x-6+(i?1:-1)} ${y-.4}h12`,'#fff',1.500,'opacity=".85"')+l(`M${x-2+(i?1:-1)} ${y-6.500}h4`,'#fff',1.200,'opacity=".8"'))+(has('pads')?c((x+(i?6:-6))/2+(i?1:-1),(y+hip)/2,5,'#4B5563'):'')).join('');
 const body=r(-5.5,sh-13,11,14,4,shade(sk,-14))+(fit==='hood'?e(0,sh-4,13,6,shade(tp,-26)):'')+(lg==='skirt'?p(`M-15 ${hip-4}H15L20 ${hip+14}Q0 ${hip+19} -20 ${hip+14}z`,bot)+l(`M-8 ${hip+5}L-10 ${hip+16}M0 ${hip+5}V${hip+17}M8 ${hip+5}L10 ${hip+16}`,shade(bot,-24),1.400,'opacity=".7"'):'')+p(`M-9 ${sh-6}Q0 ${sh-3} 9 ${sh-6}Q17 ${sh-4} 17.5 ${sh+7}L16 ${hip+3}Q0 ${hip+7} -16 ${hip+3}L-17.5 ${sh+7}Q-17 ${sh-4} -9 ${sh-6}z`,tp,edge)+cloth(fit,tp,inn,bot,sh,hip)+p(`M10.500 ${sh-5.500}Q17 ${sh-4} 17.5 ${sh+7}L16 ${hip+3}Q12 ${hip+5} 8 ${hip+5}Q13.500 ${hip-12} 10.500 ${sh-5.500}z`,'#1B2440','opacity=".10"')+(fit==='overall'?'':l(`M-15.400 ${hip+.5}Q0 ${hip+4.300} 15.400 ${hip+.5}`,shade(tp==='#fff'?'#FFFFFF':tp,-26),1.200,'opacity=".7"')+(['hood','stripe','tee','vest','dots'].includes(fit)?l([-12,-8,-4,0,4,8,12].map(x=>`M${x} ${f1(hip-.2+(144-x*x)/110)}v2.400`).join(''),shade(tp,-26),1.100,'opacity=".6"'):''))+l(`M-13.500 ${hip-7}q3 1.600 5.500 .2M13 ${hip-9}q-2.500 1.800 -5 .6`,shade(tp==='#fff'?'#FFFFFF':tp,-30),1.200,'opacity=".45"')+(O.tag&&own?l(`M-6 ${sh-5}L0 ${sh+10}L6 ${sh-5}`,'#D9574A',1.500)+r(-4.500,sh+10,9,7,1.300,'#fff','stroke="#B9C3CE" stroke-width=".8"')+l(`M-2 ${sh+13}h4`,'#7C8CA0',1.200):'');
 const over=(has('vest')?p(`M-13 ${sh-4}L-5 ${sh-6}L-4 ${hip+4}L-14 ${hip+3}zM13 ${sh-4}L5 ${sh-6}L4 ${hip+4}L14 ${hip+3}z`,'#C7E84B')+l(`M-14 ${sh+13}h9M5 ${sh+13}h9`,'#EEF2F4',3):'')
  +(has('lifevest')?p(`M-15 ${sh-6}L-3 ${sh-6}V${hip}H-16zM15 ${sh-6}L3 ${sh-6}V${hip}H16z`,'#F2602B')+l(`M-15 ${sh+9}h30M-15 ${sh+19}h30`,'#24303F',2.4):'')
  +(has('belt')?l(`M-12 ${sh-2}L13 ${hip-2}`,'#24303F',4.5)+l(`M-14 ${hip}H14`,'#24303F',4):'')+(has('apron')?r(-9,sh+6,18,hip-sh+4,4,'#fff','opacity=".9"'):'')
  +(has('bag')?l(`M-10 ${sh-4}v18M10 ${sh-4}v18`,'#3D7EA6',4):'')+(has('hanbok')?p(`M-14 ${sh+12}Q0 ${sh+7} 14 ${sh+12}L${wc?18:23} ${wc?hip+8:-7}Q0 ${wc?hip+13:-2} -${wc?18:23} ${wc?hip+8:-7}z`,['girl','girl2','girl3','mom','grandma','woman','teacher'].includes(who)?'#D9486E':'#3F6FB0')+l(`M0 ${sh-6}l-5 12M0 ${sh-6}l5 12`,'#fff',3)+l(`M2 ${sh+5}q8 4 6 20`,'#C23A56',3):'')+(has('swim')?p(`M-13 ${sh-4}Q0 ${sh+6} 13 ${sh-4}L14 ${hip+3}Q0 ${hip+7} -14 ${hip+3}z`,'#3D9BC9'):'');
 const arms=[0,1].map(i=>{const s=i?1:-1,[x,y]=hands[i];if(i&&pose==='elbow'){const k=shade(tp==='#fff'||tp==='#FFFFFF'?'#E3E8EE':tp,-14);return c(x,y,4.9,sk)+l(`M12 ${sh}L25 ${sh-6}L-7 ${y}`,k,11)}const cx=(s*13+x)/2+s*(Math.abs(x)<18?9:3);const cy=(sh+y)/2+(y<sh?0:4),x0=s*13,y0=sh+1,ac=fit==='vest'?inn:tp==='#fff'||tp==='#FFFFFF'?'#E3E8EE':shade(tp,-10),sv=SHORT.includes(fit)&&!has('gloves');return l(`M${x0} ${y0}Q${f1(cx)} ${f1(cy)} ${x} ${y}`,has('swim')||sv?sk:ac,sv?7.6:9.4)+(sv?l(`M${x0} ${y0}Q${f1((x0+cx)/2)} ${f1((y0+cy)/2)} ${f1((x0+2*cx+x)/4)} ${f1((y0+2*cy+y)/4)}`,ac,10.4):cuff(x0,y0,cx,cy,x,y,fit==='shirt'?shade(ac,28):fit==='cardigan'||fit==='hood'||fit==='zip'?shade(ac,-22):''))+c(x,y,has('gloves')?6.4:pose==='stop'&&i?6.6:5.3,has('gloves')?(tp==='#fff'||tp==='#FFFFFF'?'#2F6FB0':'#1F4E8C'):sk)+(has('gloves')?'':l(`M${f1(x-1.600)} ${f1(y+3.600)}v-2.200M${f1(x+1.300)} ${f1(y+3.800)}v-2.200`,'#DDA078',1,'opacity=".75"'))+(has('pads')?c(cx,(sh+y)/2+3,4.6,'#4B5563'):'')});
 const H=hair(hs,hc,O.band,O.pin);const fk=fc||({fall:'oops',trip:'oops',duck:'worry',low:'worry',hurt:'hurt',belly:'hurt',head:'hurt',cold:'worry',cheer:'happy',throat:'hurt',no:'angry',cover:'worry',elbow:'calm',think:'calm',selfhug:'calm',listen:'smile',lie:'sleep'}[pose]||'smile');
 const headG=brow(`<g transform="translate(${hx} ${hd})${baby?' scale(1.18)':''}">`+H.back+e(-23.5,3,4.6,5.2,sk)+e(23.5,3,4.6,5.2,sk)+l('M-24.5 1.5q-1.500 2 .3 3.6M24.5 1.500q1.500 2 -.3 3.6','#E3A883',1.3)+e(0,0,23.6,21.4,sk)+'<!--f-->'+p('M-20 11.300Q0 27 20 11.300Q12 23.200 0 21.400Q-12 23.200 -20 11.300z',shade(sk,-16),'opacity=".55"')+(['bald','tuft'].includes(hs)?'':p('M-22.500 -4Q-14 -7 -6 -9Q8 -9 22 -4Q20 -13 8 -16H-10Q-21 -12 -22.500 -4z',shade(sk,-26),'opacity=".4"'))+face(fk)+(O.fr?[-11,-8.500,8.500,11].map((x,i)=>c(x,4.500+(i%3?1.6:0),.8,'#CF8A62')).join(''):'')+(O.old?l('M-19 -1l3 1M19 -1l-3 1','#D9A27C',1.2):'')+'<!--/f-->'+H.front+'<!--H-->'
  +(has('helmet')?'<g transform="scale(1.1 1.06)">'+p('M-24 -4C-26 -34 26 -34 24 -4Q0 -12 -24 -4z','#3D7EA6')+l('M-8 -25L-10 -10M8 -25L10 -10','#fff',2.4)+l('M-20 -4Q-16 18 0 21Q16 18 20 -4','#33394A',1.8)+'</g>':'')
  +(has('hardhat')?'<g transform="scale(1.12 1.07)">'+p('M-23 -6C-24 -34 24 -34 23 -6z','#F7C531')+p('M-27 -6q27 -8 54 0q-27 6 -54 0z','#DDA515')+'</g>':'')
  +(has('hood')?p('M-27 8C-34 -41 34 -41 27 8C23 -15 -23 -15 -27 8z','#E9B52B'):'')
  +(has('winterhat')?'<g transform="translate(0 -4) scale(1.13 1.02)">'+p('M-22 -6C-23 -32 23 -32 22 -6z','#3D7EA6')+r(-24,-11,48,9,4,'#F0F3F6')+c(0,-29,6,'#F0F3F6')+'</g>':'')+(has('sunhat')?p('M-17 -12C-18 -33 18 -33 17 -12z','#F1D58A')+e(0,-11,31,6,'#E5C36A'):'')
  +(has('goggles')?r(-16,-7,32,13,6,'#BFE3F2','stroke="#33394A" stroke-width="2.4" opacity=".9"')+c(-8.5,-1,2.2,INK)+c(8.5,-1,2.2,INK):'')
  +(has('glasses')||O.gl&&!has('goggles')&&!has('helmet')?`<g fill="none" stroke="#5A3D38" stroke-width="2"><circle cx="-8.7" cy="-.5" r="7" fill="#fff" fill-opacity=".22"/><circle cx="8.7" cy="-.5" r="7" fill="#fff" fill-opacity=".22"/><path d="M-1.700 -1h3.400M-15.700 -1.500L-22 -2.500M15.700 -1.500L22 -2.500" fill="none"/></g>`:'')
  +(has('mask')?p('M-14 3Q0 -1 14 3Q14 17 0 18Q-14 17 -14 3z','#fff','stroke="#B9C6D2" stroke-width="1.5"')+l('M-14 5L-20 0M14 5L20 0','#B9C6D2',1.5):'')
  +(has('earmuff')?l('M-21 0C-23 -31 23 -31 21 0','#D8463C',3.5)+r(-27,-7,9,17,4,'#D8463C')+r(18,-7,9,17,4,'#D8463C'):'')
  +(has('scarf')?r(-15,15,30,9,4.5,'#D8463C')+r(5,18,8,18,3,'#C23A31'):'')
  +(has('headphone')?l('M-21 0C-23 -29 23 -29 21 0','#33394A',3)+r(-26,-6,8,14,4,'#33394A')+r(18,-6,8,14,4,'#33394A'):'')
  +(has('sweat')?p('M19 -20q-5 8 0 9q5 -1 0 -9zM-20 -16q-4 6 0 7q4 -1 0 -7z','#6BB7E8'):'')
  +(has('bandage')?r(-20,-16,40,7,2,'#fff','stroke="#D5DAE0"'):'')
  +(has('hearing')?l('M17 -7q6 -4 8 3q1 7 -4 9','#3D7EA6',4):'')+'</g>');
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
 return `<g transform="scale(${S})">${pose==='lie'?e(0,2,60,5,'#000','opacity=".10"'):e(0,1,22+(P[4]?6:0),4.5,'#000','opacity=".13"')}<g class="${an}"><g ${tr}>${stick(core)}</g></g></g>`}
function head(who,fk,sk0){const W=dress(who),O=W[5]||{},sk=sk0||O.sk||'#F9D5B1',H=hair(W[0],W[1],O.band,O.pin);return brow(H.back+e(-23.5,3,4.6,5.2,sk)+e(23.5,3,4.6,5.2,sk)+e(0,0,23.6,21.4,sk)+'<!--f-->'+face(fk)+'<!--/f-->'+H.front+'<!--H-->')}
const stick=b=>G.CCART.raw?b:`<g transform="translate(1.3 2)">${ring(b,'#CFC6B8',6.6)}</g>${ring(b,'#fff',6.4)}${b.replace(/<!--\/?f-->/g,'')}`;
function shade(h,a){const n=parseInt(h.slice(1).length===3?h.slice(1).replace(/./g,'$&$&'):h.slice(1),16);const k=v=>Math.max(0,Math.min(255,v+a));return '#'+[k(n>>16),k(n>>8&255),k(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const PROP={},BG={};
G.CCART={look:0,PROP,BG,WHO,POSE,h:{r,c,e,p,l,t,tw,g,esc,shade,f1,INK,person,dress,head,stick,ring},
 /* 묶음 이름 + 차시 번호 → 차림 번호 */
 lookOf(id,i){return [...String(id).replace(/-hjb1$/,'')].reduce((a,c)=>a*7+c.charCodeAt(0),0)%1009+(+i||0)*3},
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
