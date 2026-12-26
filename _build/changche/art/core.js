/* 새 사람(2026-12-26 선생님 승인): 팔 arms() · 머리 skull() · 표정 face() · 옷 F1 · 자세 PO. 창체·교과 책·3~6학년 사회가 함께 씀. 고치기 전에 README.md '새 그림' */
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
function person0(who,arg,opt){const W=dress(who),O=W[5]||{};const [pf,...acc]=String(arg||'stand').split('+');let [pose,fc]=pf.split('/');pose=pose||'stand';const P=POSE[pose];if(!P)throw new Error('자세 없음: '+pose);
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
function head0(who,fk,sk0){const W=dress(who),O=W[5]||{},sk=sk0||O.sk||'#F9D5B1',H=hair(W[0],W[1],O.band,O.pin);return brow(H.back+e(-23.5,3,4.6,5.2,sk)+e(23.5,3,4.6,5.2,sk)+e(0,0,23.6,21.4,sk)+'<!--f-->'+face(fk)+'<!--/f-->'+H.front+'<!--H-->')}
/* 교과 책의 사람 — 선생님과 견본(newchar/)을 하나씩 정한 새 캐릭터(2026-12-25). 규칙은 newchar/README.md. build.py의 cute()가 창체 그림 틀 core.js에 끼움(창체 자료실 그림은 바뀌지 않음).
   자세 PO → 팔 arms() · 머리 skull() · 표정 face() · 옷 F1. 모두 앞모습.
   색칠용은 book.js가 class로 바꿈: pp 사람 묶음(흰 면·까만 선) · f 면으로 칠한 선 · k 까만 점 · ck 색칠용에서 뺌 · ln 색칠용에서만 */
const S0='#5B4038',W0=1.25;
const {person,head}=(()=>{
const n1=x=>Math.round(x*10)/10,mix=(h,q,to=255)=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');return '#'+[0,2,4].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-q)+to*q).toString(16).padStart(2,'0')).join('')};
const P=(d,f='none',w=W0,x='')=>`<path d="${d}" fill="${f}" stroke="${S0}" stroke-width="${n1(w)}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`,L=(d,w=1)=>P(d,'none',w),FL=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const E=(x,y,a,b,f,w=W0)=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(b)}" fill="${f}" stroke="${S0}" stroke-width="${w}"/>`;
const dot=(x,y,q)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${q}" fill="${S0}" class="k"/>`,ck=s=>`<g class="ck">${s}</g>`,ln=s=>`<g class="ln" display="none">${s}</g>`,pp=s=>`<!--pp--><g class="pp">${s}</g><!--/pp-->`,run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const st=(d,c,w,cap='round',cls='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${n1(w)}" stroke-linecap="${cap}" stroke-linejoin="round" ${cls}/>`,tube=(A,cap)=>A.map(([d,,w])=>st(d,S0,w+W0*2,cap)).join('')+A.map(([d,c,w])=>st(d,c,w,cap,'class="f"')).join('');
const dir=a=>[Math.sin(a/57.2958),Math.cos(a/57.2958)],pt=q=>n1(q[0])+' '+n1(q[1]),poly=A=>'M'+A.map(pt).join('L');
/* 모자·꾸밈: 얼굴 가운데가 0,0 · 반지름 17(새 얼굴에 맞춰 키워 씀) */
const HX=17,HY=17,N=d=>{let i=0;return d.replace(/-?\d*\.?\d+/g,n=>n1(+n*(i++%2?HY:HX))+' ')};
const HATS={cap:['#3A3F4A','#2A2E37'],cap2:['#5F7FAE','#46618A'],cap3:['#E77A6E','#CB5C50'],police:['#4C70A8','#34527F'],fireman:['#E77A6E','#CB5C50'],medic:['#F2A25A','#D9843A'],hard:['#F8D35E','#E3B23C']},DOME='M-1.1 -.3C-1.2 -1.56 1.2 -1.56 1.1 -.3Q0 -.62 -1.1 -.3Z';
const headgear=a=>{const has=x=>a.includes(x),d=(k,s)=>has(k)?s:'';return d('helmet',P(N(DOME),'#6FA8CB')+L(N('M-.4 -1.2Q-.5 -.8 -.48 -.5M.4 -1.2Q.5 -.8 .48 -.5'),1.1)+L(N('M-1 -.3Q-.9 .7 0 1.08Q.9 .7 1 -.3'),1.2))+d('hardhat',P(N(DOME),'#F8D35E')+P(N('M-1.36 -.3Q0 -.78 1.36 -.3Q0 -.1 -1.36 -.3Z'),'#E3B23C'))
 +d('hood',P(N('M-1.12 .85C-1.6 -1.75 1.6 -1.75 1.12 .85Q1.14 -.75 0 -.78Q-1.14 -.75 -1.12 .85Z'),'#F8D35E'))+d('winterhat',P(N('M-1.08 -.4C-1.14 -1.62 1.14 -1.62 1.08 -.4Z'),'#7FA9D3')+L(N('M-.42 -1.2L-.46 -.7M.42 -1.2L.46 -.7M0 -1.26V-.72'),.9)+E(0,-HY*1.42,4.4,4.2,'#FFFDF8')+P(N('M-1.14 -.74Q0 -.98 1.14 -.74Q1.2 -.5 1.12 -.34Q0 -.6 -1.12 -.34Q-1.2 -.5 -1.14 -.74Z'),'#FFFDF8'))
 +d('sunhat',P(N('M-.82 -.62C-.9 -1.62 .9 -1.62 .82 -.62Z'),'#F6DE9C')+P(N('M-.84 -.86Q0 -1.04 .84 -.86L.86 -.6H-.86Z'),'#EE9A8C',1)+P(N('M-1.62 -.5Q0 -1 1.62 -.5Q1.3 -.24 0 -.36Q-1.3 -.24 -1.62 -.5Z'),'#F6DE9C'))
 +d('goggles',`<rect x="-13.500" y="-1.600" width="27" height="10.400" rx="4.600" fill="#CFEAF5" fill-opacity=".5" stroke="${S0}" stroke-width="1.300" class="n"/>`+L(`M-13.500 3L-18.400 1.600M13.500 3L18.400 1.600`,1.6))+d('mask',P(N('M-.62 .4Q0 .24 .62 .4Q.66 .9 .3 1Q0 1.06 -.3 1Q-.66 .9 -.62 .4Z'),'#fff')+L(N('M-.62 .46L-.96 .24M.62 .46L.96 .24M-.3 .62Q0 .54 .3 .62'),.9))
 +d('earmuff',L(N('M-1.08 .1C-1.2 -1.62 1.2 -1.62 1.08 .1'),2.4)+E(-HX*1.08,HY*.18,4,5.4,'#EE9A8C')+E(HX*1.08,HY*.18,4,5.4,'#EE9A8C'))+d('headphone',L(N('M-1.08 .1C-1.2 -1.62 1.2 -1.62 1.08 .1'),2.4)+E(-HX*1.08,HY*.18,3.4,5,'#7C8798')+E(HX*1.08,HY*.18,3.4,5,'#7C8798'))
 +d('sweat',P(`M${n1(HX*1.2)} ${n1(-HY*.95)}q-3.600 6 0 6.800q3.600 -.8 0 -6.800zM${n1(HX*1.55)} ${n1(-HY*.5)}q-2.800 4.600 0 5.300q2.800 -.7 0 -5.300z`,'#A9D8F2',1))+d('bandage',P(N('M-.98 -.62Q0 -.86 .98 -.62L1 -.3Q0 -.54 -1 -.3Z'),'#fff',1))+d('hearing',E(HX*1.06,HY*.1,2,3.2,'#6FA8CB',1.1))};
/* ---------- 새 캐릭터 ---------- newchar/cast.js(견본)와 같은 좌표: 가운데 x=200 · 아이 바닥 401 · 어른 바닥 431 · 얼굴 가운데 142.
   색칠용: 선 색은 조각마다 적고(묶음에 적지 않음), 면만 있는 조각에는 stroke를 적지 않는다 */
const LN='#5b4037',DK='#38261f';
const p=(d,f='none',w=5,cls='')=>`<path d="${d}" fill="${f}" stroke="${LN}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${cls&&` class="${cls}"`}/>`,l=(d,w=5)=>p(d,'none',w),fl=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const cs=(d,c,w,cap='round')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="${cap}" class="f"/>`,hi=(d,c,w=7)=>ck(cs(d,c,w)),two=(d,c,w=13,i=5)=>l(d,w)+cs(d,c,i);
const el=(x,y,a,b,f,cls='')=>`<ellipse cx="${x}" cy="${y}" rx="${n1(a)}" ry="${n1(b)}" fill="${f}"${cls&&` class="${cls}"`}/>`,eo=(x,y,a,b,f,w=5)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${LN}" stroke-width="${w}"/>`,dt=(x,y,q=3.4)=>el(x,y,q,q,LN,'k');
const m=x=>`<g transform="translate(400 0) scale(-1 1)">${x}</g>`,mm=x=>x+m(x),tf=(t,s)=>t?`<g transform="${t}">${s}</g>`:s,at=(x,y,a,s,kx=1,ky=kx)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(${kx} ${ky})">${s}</g>`;
/* 길 글의 y만 바꿈(어른 다리 길이) */
const ty=(d,f)=>{let c='',i=0;return d.replace(/[A-Z]|-?\d*\.?\d+/g,t=>{if(/[A-Z]/.test(t)){c=t;i=0;return t}const y=c==='V'||(c!=='H'&&i%2);i++;return (y?n1(f(+t)):t)+' '})};
/* ---------- 얼굴과 머리 ---------- */
const FACE='M200 58C150 58 119 92 119 142C119 192 154 221 200 221C246 221 281 192 281 142C281 92 250 58 200 58Z';
const ears=sk=>mm(p('M278 145C291 140 299 149 297 161C295 173 285 179 275 174Z',sk));
function face(k,o){const ad=o.ad,a=ad?8.5:10,b=ad?11.5:13.5,X=ad?[166,234]:[165,235],W=ad?5.5:5;
 const eye=(q=1,h=1)=>X.map(x=>el(x,157,a*q,b*h,DK,'k')+el(x+(ad?3:3.5),157-b*h*.4,(ad?3.4:4)*q,(ad?3.4:4)*q,'#fff','w')+(ad?'':el(x-3.5,163,2,2,'#fff','w'))).join(''),br=(d,w=4.5)=>mm(l(d,w));
 const E1={o:()=>eye(),O:()=>eye(1.18,1.16),s:()=>eye(.92,.92),'^':()=>mm(l('M153 162Q165 146 177 162',6)),'-':()=>mm(l('M153 156Q165 165 177 156',5.5)),x:()=>mm(l('M153 148L174 157L153 166',5.5)),'@':()=>X.map(x=>l(`M${x-11} 158a11 11 0 1 1 11 11a6 6 0 0 1 -3 -11`,4)).join('')};
 const n='M155 137Q165 131 175 135',h='M153 133Q163 125 174 130',s='M152 141Q163 138 174 130',g='M152 129Q164 131 176 139';
 const smile=p('M188 178H212C212 190 207 196 200 196C193 196 188 190 188 178Z','#c9524f',4),line=l('M186 183Q200 196 214 183'),open=p('M184 176H216C216 193 209 202 200 202C191 202 184 193 184 176Z','#c9524f',4),oh=p('M200 177C208 177 211 183 211 190C211 198 207 203 200 203C193 203 189 198 189 190C189 183 192 177 200 177Z','#c9524f',4),sad=l('M189 193Q200 182 211 193',4.5),flat=l('M191 188Q200 184 210 187',4.5),wv=l('M184 190q8 -7 16 0t16 0',4.5);
 const tear=p('M247 170C253 178 256 183 256 187C256 192 252 195 247 195C242 195 238 192 238 187C238 183 241 178 247 170Z','#a9d8ef',3);
 const F={smile:['o','',ad&&!o.lady?line:smile],happy:['^','',open],talk:['o','',ad?smile:open],wow:['O',h,oh],oops:['O',s,oh],worry:['s',s,sad],sad:['s',s,sad+tear],cry:['-',s,sad+tear+m(tear)],angry:['o',g,sad],mean:['o',g,flat],hurt:['x',s,wv],calm:['o',n,flat],sleep:['-','',flat],dizzy:['@',s,wv],sick:['-',s,wv]}[k]||['o','',smile];
 return ck(el(145,180,13,8,k==='sick'?'#ec8f9d':'#f8bcae')+el(255,180,13,8,k==='sick'?'#ec8f9d':'#f8bcae'))+(o.old&&'oO'.includes(F[0])&&k!=='wow'?mm(l('M154 160Q165 147 176 160',5.5)):E1[F[0]]())+(F[1]?br(F[1],ad?W-.5:4.5):ad&&!o.old?br(o.lady?'M155 137Q165 131 175 135':'M153 131Q165 125 177 130',o.lady?4:5.5):'')+F[2]
  +(o.old?mm(l('M139 151L133 148M139 159L132 160',3)):'')+(o.gl?mm(`<circle cx="165" cy="157" r="${o.old?21:20}" fill="none" stroke="${LN}" stroke-width="4"/>`)+l('M185 155Q200 149 215 155',4):'')}
const BACK0='M200 40C142 40 106 82 106 140C106 168 104 190 97 208C95 217 102 224 114 226C140 231 168 230 200 230C232 230 260 231 286 226C298 224 305 217 303 208C296 190 294 168 294 140C294 82 258 40 200 40Z';
const GF='M119 160C109 140 104 122 110 104C122 62 156 42 200 42C244 42 278 62 290 104C296 122 291 140 281 160C279 140 272 122 254 104C240 92 228 84 220 76C200 106 164 124 134 126C126 136 122 148 119 160Z';
const HAIR={
 short:h=>p('M117 152C108 88 140 46 189 42C192 32 206 27 219 31C215 35 214 38 215 43C262 48 292 88 283 152C277 142 273 130 271 115C256 118 243 113 233 103C214 117 190 121 166 116C171 111 174 106 175 100C160 112 145 118 129 119C127 131 123 143 117 152Z',h),
 crop:h=>p('M117 152C106 88 142 42 200 42C258 42 294 88 283 152C278 140 275 126 272 112C250 98 226 106 202 97C176 106 150 98 128 112C125 126 122 140 117 152Z',h),
 curl:h=>p('M117 152C99 146 97 124 109 115C96 98 108 74 130 75C133 54 160 44 176 55C188 38 214 38 226 55C243 44 269 54 271 76C293 75 304 98 291 115C303 124 301 146 283 152C281 140 277 130 269 120C255 130 241 125 233 114C222 126 207 126 199 114C188 126 173 126 165 114C154 126 141 129 131 120C123 130 119 140 117 152Z',h),
 tuft:h=>p('M172 62C166 44 180 34 194 38C194 28 214 24 222 36C216 40 216 44 218 50C226 50 230 56 228 62C210 70 190 70 172 62Z',h),
 man:h=>p('M117 152C106 88 142 44 200 42C262 42 294 88 283 152C277 142 274 128 273 112C250 112 180 110 150 92C146 104 136 114 128 118C127 131 123 143 117 152Z',h)};
/* [뒤, 앞] */
function skull(hs,hc,sk,fk,o){const ad=o.ad,hat=HATS[hs]||hs==='chef',lady=o.lady,f=p(FACE,sk),fc=face(fk,o),sh=mix(hc,.28),ST=(...a)=>ck(a.map(d=>cs(d,mix(hc,.17),3)).join('')),HL=hi('M146 80C154 69 165 62 178 59',sh)+(ad?ST('M190 66C160 78 138 100 129 128','M182 58C150 74 128 96 122 122','M216 66C246 80 266 102 274 130','M226 58C256 74 276 100 280 124'):ST('M196 92C176 107 156 114 136 118','M184 82C164 96 146 102 126 106','M238 74C258 84 274 98 281 116'));let b='',s='';
 if(ad&&o.old&&lady){const c=hc;b=p('M200 36C172 28 150 40 144 52C120 54 108 74 112 90C94 102 94 126 104 138C96 154 104 174 120 176H280C296 174 304 154 296 138C306 126 306 102 288 90C292 74 280 54 256 52C250 40 228 28 200 36Z',c);
  s=f+fl('M112 128C112 74 150 48 200 48C250 48 288 74 288 128L262 118L234 109L202 104L168 107L138 117Z',c)+fl('M118 150C112 128 116 108 130 100C134 84 152 78 166 86C176 74 194 74 204 84C216 74 234 76 242 88C258 84 272 92 274 106C284 114 288 130 282 150C276 136 270 126 262 120C250 124 240 120 234 112C224 118 210 116 202 108C190 116 176 116 168 110C160 120 146 124 138 120C130 128 122 138 118 150Z',c)+l('M282 150C276 136 270 126 262 120C250 124 240 120 234 112C224 118 210 116 202 108C190 116 176 116 168 110C160 120 146 124 138 120C130 128 122 138 118 150')+l('M148 60Q160 50 174 56M208 54Q222 48 236 58M124 92Q128 80 140 76M262 76Q274 82 276 94',3.5)+fc}
 else if(ad&&o.old)s=ears(sk)+f+mm(p('M118 156C102 148 100 126 110 112C114 96 126 84 140 80C142 94 138 106 132 114C130 130 126 146 118 156Z',hc))+l('M178 66Q200 58 222 66',3)+fc+mm(two('M151 136Q164 126 178 134',hc,11));
 else if(ad&&lady){b=hs==='bun'?eo(200,38,30,26,hc)+hi('M184 30Q194 20 208 22',sh,6):p('M200 40C140 40 106 82 106 140C106 178 100 210 92 238C90 250 100 258 116 256C140 262 170 260 200 260C230 260 260 262 284 256C300 258 310 250 308 238C300 210 294 178 294 140C294 82 260 40 200 40Z',hc);
  s=(hs==='bun'?ears(sk):'')+f+p('M119 164C107 142 103 122 110 102C122 62 156 42 200 42C244 42 278 62 290 102C297 122 293 142 281 164C280 134 258 110 204 84C146 108 120 134 119 164Z',hc)+HL+fc}
 else if(ad)s=ears(sk)+f+(o.bald?'':HAIR[hs==='crop'?'crop':hs==='curl'?'curl':'man'](hc))+hi('M150 76C160 66 172 60 188 58',sh)+fc;
 else if(HAIR[hs]&&!lady||hs==='tuft')s=ears(sk)+f+HAIR[hs](hc)+(hs==='tuft'?'':(hs==='short'?ST('M210 56C184 54 158 66 142 92','M196 70C178 74 162 86 152 104','M232 62C254 70 270 88 276 108'):hs==='crop'?ST('M196 62C170 64 148 78 136 98','M222 60C248 68 266 84 272 100'):ST('M186 74q12 -10 24 -2M222 72q12 -4 20 6M138 100q4 -12 16 -14M246 98q10 0 16 10'))+hi(hs==='short'?'M145 82C153 70 164 62 178 59':'M148 80C156 70 166 63 180 60',sh))+fc;
 else{b=hs==='tail'?p('M262 58C300 40 340 66 344 112C346 144 336 172 316 186C318 156 308 124 270 104Z',hc)+hi('M304 74Q326 90 328 124',sh,6):hs==='pig'?mm(p('M276 150C306 138 334 164 332 198C330 218 320 232 304 238C308 214 300 196 278 184Z',hc)+hi('M304 164Q318 176 318 196',sh,6)):hs==='bun'?eo(200,36,32,27,hc)+hi('M184 28Q194 18 208 20',sh,6):hs==='wavy'?p('M200 40C142 40 106 82 106 140C106 152 92 160 96 176C82 188 88 206 98 212C100 230 122 240 136 230H264C278 240 300 230 302 212C312 206 318 188 304 176C308 160 294 152 294 140C294 82 258 40 200 40Z',hc):p(BACK0,hc);
  s=f+p(GF,hc)+HL+(o.pin?l('M250 82L268 97',15)+cs('M250 82L268 97',o.pin,7):'')+fc}
 return [b,s]}
/* 직업 모자(얼굴 자리에 맞춘 것) — 없는 것은 옛 모자 모양 */
const Y='#f7d774',JH={police:()=>p('M102 86C92 54 140 28 200 28C260 28 308 54 298 86C268 76 132 76 102 86Z','#46536e')+p('M114 84C158 74 242 74 286 84V106C242 95 158 95 114 106Z','#38435a')+p('M126 104C162 94 238 94 274 104C268 122 236 117 200 117C164 117 132 122 126 104Z','#5a5d68')+eo(200,74,10,10,Y,4),
 fireman:()=>p('M112 112C108 62 148 28 200 28C252 28 292 62 288 112Z','#d9534f')+l('M172 34C166 56 165 80 166 104M228 34C234 56 235 80 234 104',4)+p('M98 108C132 94 268 94 302 108C308 121 296 126 284 122C240 108 160 108 116 122C104 126 92 121 98 108Z','#c24642')+p('M184 58H216V80C216 92 206 97 200 100C194 97 184 92 184 80Z',Y,4),
 chef:()=>p('M130 84C102 78 98 38 134 34C146 10 182 8 200 20C218 8 254 10 266 34C302 38 298 78 270 84Z','#fffdf7')+p('M128 76C170 66 230 66 272 76V104C230 93 170 93 128 104Z','#fffdf7')+l('M172 44C170 52 170 58 172 64M228 44C230 52 230 58 228 64',3.5),
 helmet:c=>l('M125 118C127 160 146 206 186 220M275 118C273 160 254 206 214 220')+p('M110 124C100 64 142 22 200 22C258 22 300 64 290 124C264 108 232 102 200 102C168 102 136 108 110 124Z',c||'#7fb2d6')+l('M200 36V84M164 46C158 58 156 74 157 90M236 46C242 58 244 74 243 90',9),
 cap:(a,b)=>p('M112 104C104 58 146 28 200 28C254 28 296 58 288 104C250 90 150 90 112 104Z',a)+p('M118 102C160 86 240 86 282 102C276 124 240 118 200 118C160 118 124 124 118 102Z',b)+l('M200 28V44',4)};
JH.hard=()=>p('M114 104C110 58 148 28 200 28C252 28 290 58 286 104Z','#f8d35e')+l('M178 32C174 52 174 70 175 90M222 32C226 52 226 70 225 90',4)+p('M98 106C140 88 260 88 302 106C300 122 270 116 200 116C130 116 100 122 98 106Z','#eabf49');
JH.medic=()=>JH.cap('#f2a25a','#dd8d45')+p('M193 52h14v10h10v14h-10v10h-14v-10h-10v-14h10z','#fff',3);
/* ---------- 팔 ---------- 보는 쪽 오른쪽 기준, m()으로 뒤집음. 팔마다 {b 몸 뒤, t 몸 앞(소매 밑), s 소매, f 물건 앞, o 머리 앞} */
const HD={open:sk=>p('M-11.6 6C-11.6 4 -11.6 2 -12 -1C-21 -4 -25 -13 -21 -17C-17 -21 -13 -16 -10 -13V-23C-10 -31 -2 -31 -2 -26C-1 -33 7 -33 7 -27C8 -31 15 -30 15 -22C15 -10 11.6 -4 11.6 6',sk)+l('M-2 -26V-17M7 -27V-17',3.5),
 point:sk=>p('M-12 -11.6H-4C-3 -20 5 -27 11 -24C16 -21 12 -15 9 -11.6H27C34 -11.6 35 -4 31 -4C38 -4 38 4 32 4C35 5 32 11.6 25 11.6H-12',sk)+l('M31 -4H21M32 4H21',3.5),
 grip:sk=>p('M-13 3C-15 -8 -6 -14 3 -12C11 -12 14 -6 12 -4C17 -3 17 2 13 3C15 8 9 11 2 11C-6 11 -12 9 -13 3Z',sk)+l('M12 -4H3M13 3H4',3.5)};
const SU='M214 215C234 214 254 218 271 224L264 254C254 254 245 253 237 256',SD='M216 215C242 218 254 234 259 262C252 266 245 267 238 266';
/* c: {sk 손, ar 아래팔 색, sl 소매 색, lg 긴소매, wd 한복, cf 소매 끝 색} */
function arms(c,ad){const {sk,sl,lg,wd,cf}=c,one=lg&&!wd&&!c.bare,slv=(a,b)=>fl(a+'L'+b.slice(1)+'L224 236Z',sl)+l(a)+l(b),W=wd?38:28,I=W-9.5,ac=lg?sl:c.skin,k=wd?1:0;
 const tube=d=>`<path d="${d}" fill="none" stroke="${LN}" stroke-width="${W}" stroke-linecap="butt" stroke-linejoin="round"/>`+cs(d,ac,I,'butt');
 const cuff=(x,y,a,o=0)=>!lg||c.bare?'':at(x,y,a,cf?p(`M${-W/2+2} ${3+o}H${W/2-2}V${-6+o}H${-W/2+2}Z`,cf,3.5):l(`M${-W/2+2} ${1+o}H${W/2-2}`,4));
 const sU=(lg?fl(SU+'L222 240Z',sl)+(wd?fl('M240 221H270V256H240Z',sl)+l('M214 215C234 214 254 217 271 222.500M264 255.800C254 256 245 257 237 260'):l('M214 215C234 214 254 219 271 227.500M264 251C254 251 245 252 237 256')):fl(SU+'L222 240Z',sl)+l(SU)),sD=lg?(q=>fl(q+'L250 239L228 249L222 232Z',sl)+l(q))(wd?'M216 215C231 215 243 217 250 225.500':'M216 215C229 216 239 218 245.500 227'):fl(SD+'L228 263L226 235Z',sl)+l(SD);
 const sX=lg?sD:fl(SD+'L228 263L226 235Z',sl)+l(SD);const H=(n,x,y,a,kx=1,ky=kx)=>at(x,y,a,HD[n](sk),kx,ky),fist=(x,y,q=-1,z=1.12)=>H('grip',x,y,0,q*z,z);
 const sE=lg?fl('M216 215C242 218 254 234 262 259L236 262L226 235Z',sl)+l('M216 215C242 218 254 234 262 259'):sD;const down=()=>{if(!lg)return {b:p('M256 254C263 270 269 283 270 298C271 311 266 319 259 318C253 317 250 312 249.5 306C249 312 239.5 312 239.5 304C239.5 297 243 293 242.5 287L234 254Z',c.skin)+l('M249.5 306L251.5 296',3.5),s:sD};
  const e=ad?0:-14,h=p(`M271 ${296+e}C277 ${316+e} 273 ${333+e} 263 ${333+e}C256 ${333+e} 252.5 ${327+e} 252 ${319+e}C250 ${325+e} 240 ${324+e} 240.5 ${315+e}C241 ${309+e} 248 ${306+e} 249 ${296+e}Z`,sk)+l(`M252 ${319+e}L254 ${311+e}`,3),v=wd?`M216 215C246 218 262 238 270 258C278 274 281 286 281 ${300+e}L244 ${304+e}C240 290 239 276 238 262`:`M216 215C242 218 254 234 262 ${258+e/2}C268 ${274+e} 273 ${288+e} 274 ${300+e}L250 ${304+e}C249 ${290+e} 246 ${276+e} 240 262`;
  if(c.bare)return {b:p('M256 254C263 270 269 283 270 298C271 311 266 319 259 318C253 317 250 312 249.5 306C249 312 239.5 312 239.5 304C239.5 297 243 293 242.5 287L234 254Z',sk)+l('M249.5 306L251.5 296',3.5),s:sD};
  const a=fl(v+'L229 258L226 235Z',sl)+l(v)+(cf?p(wd?`M281 ${290+e}L282 ${302+e}L244 ${306+e}L242 ${294+e}Z`:`M273 ${290+e}L275 ${301+e}L250 ${305+e}L248 ${294+e}Z`,cf,3.5):'');return {b:h+a,s:a}};
 const smp=d=>{const q=d.match(/-?\d*\.?\d+/g).map(Number),C=/C/.test(d),Q=/Q/.test(d),A=[];for(let i=0;i<=16;i++){const t=i/16,u=1-t,f=k=>C?u*u*u*q[k]+3*u*u*t*q[k+2]+3*u*t*t*q[k+4]+t*t*t*q[k+6]:Q?u*u*q[k]+2*u*t*q[k+2]+t*t*q[k+4]:u*q[k]+t*q[k+2];A.push([f(0),f(1)])}return A};
 const sleeve=(d,up,end=1)=>{const A=smp(d),R=11.9,off=s=>A.map((q,i)=>{const a=A[Math.max(0,i-1)],b=A[Math.min(16,i+1)],x=b[0]-a[0],y=b[1]-a[1],L=Math.hypot(x,y)||1;return [q[0]+s*R*y/L,q[1]-s*R*x/L]}).filter(q=>A.every(k=>Math.hypot(k[0]-q[0],k[1]-q[1])>R-.6)),o=off(1),n=off(-1).reverse(),F=a=>a.map(q=>n1(q[0])+' '+n1(q[1])).join('L'),k=o.findIndex(q=>q[0]>(up?250:254)),O=o.slice(Math.max(0,k)),N0=n.filter(q=>q[0]>238||q[1]>268),N=N0.length>2?N0:n;
  const top=up?`M214 215C232 214 242 219 ${F([O[0]])}`:`M216 215C238 217 251 229 ${F([O[0]])}`;return slv(top+'L'+F(O),'M'+F(N)+(up?'L238 258':N0.length>2?'L236.5 246':''))+(end?l(`M${F([O[O.length-1]])}L${F([N[0]])}`,4):'')};
 const out=(d,n,x,y,a,kx,o)=>one?{s:H(n,x,y,a,kx)+sleeve(d,1)}:({t:tube(d)+cuff(x,y,n==='point'?a+90:a)+(o?'':H(n,x,y,a,kx)),s:sU,o:o?H(n,x,y,a,kx):''}),T=d=>tube(lg&&!c.bare?d.replace('M','M234 230L').replace('C',' C'):d),fwd=(d,f,o)=>one?{s:sleeve(d,0),f,o}:({t:T(d),s:sD,f,o});
 return {down,sU,sD,tube,H,fist,cuff,out,fwd,
  raise:()=>one?{s:slv('M214 215C232 214 242 226 258 227Q292 232 304 193','M326 199Q310 257 258 250.500C250 251 244 254 238 258')+'',o:H('open',314.5,197.5,16.7)+at(314.5,197.5,16.7,fl('M-11.6 2Q0 -1 11.6 2V9H-11.6Z',sl)+l('M-11.6 9V2M11.6 9V2')+l('M-11.6 2Q0 -1 11.6 2',4.5))}:out('M256 239Q300 246 315 196','open',314.5,197.5,16.7),cheer:()=>one?{s:slv('M214 215C232 214 242 226 258 226.500Q292 226.500 309 181','M331 189Q309 250 258 250.500C250 251 244 254 238 258')+'',o:H('open',320.5,182,16)+at(320.5,182,16,fl('M-11.6 2Q0 -1 11.6 2V9H-11.6Z',sl)+l('M-11.6 9V2M11.6 9V2')+l('M-11.6 2Q0 -1 11.6 2',4.5))}:out('M256 238Q300 240 320 184','open',320.5,182,16),
  point:()=>one?{s:H('point',306,235.85,-3.6)+slv('M214 215C236 214 254 221 272 222.500L303 221.500','M302 249C292 254 280 257.500 268 258.500C256 259 246 260 238 263')+l('M303 223L302 248',4)}:out('M256 239L304 236','point',306,235.85,-3.6),pointup:()=>out('M256 239Q300 246 315 196','point',314.5,196,-74),wide:()=>out('M256 239Q286 240 306 226','open',308,224.5,55),push:()=>out('M256 239Q308 250 322 204','open',321.5,205,16),
  hold:x=>one?{s:slv(`M216 215C242 218 254 234 260 258C264 272 ${x+18} 284 ${x+17} 299`,`M${x-10} 299C${x-10} 282 239 266 236.500 245`)+l(`M${x-10} 299H${x+17}`,4),f:H('grip',x,300,0,-1.15,1.15)}:fwd(`M246 255C247 274 ${x+7} 288 ${x-3} 301`,H('grip',x,300,0,-1.15,1.15)),lift:()=>one?{s:sleeve('M256 239C296 254 322 248 323 222',1),o:fist(323,218,-1,1.12)}:({t:tube('M256 239C296 254 322 248 323 222'),s:sU,o:fist(323,218,-1,1.12)}),give:()=>one?{s:sleeve('M256 239Q290 250 318 240',1),o:fist(322,237,-1,1.12)}:({t:tube('M256 239Q290 250 318 240'),s:sU,o:fist(322,237,-1,1.12)}),
  none:()=>({}),
  chin:()=>({s:sD+fl('M260 262C267 280 261 297 245 294C233 291 227 268 227 238L246 234C246 246 247 254 249 261Z',ac)+l('M260 262C267 280 261 297 245 294C233 291 227 268 227 238M246 234C246 246 247 254 249 261'),o:H('grip',236,225,-8,-1.2,1.2)}),
  grips:()=>fwd('M246 255C254 284 286 288 271 264',fist(268,255)),lug:()=>fwd('M246 255C252 288 282 300 268 278',fist(266,271)),strap:()=>fwd('M246 255C248 278 254 288 230 274',H('grip',226,268,0,-1.2,1.2)),bar:()=>fwd('M244 258C248 270 264 280 256 290',fist(256,288)),runU:()=>fwd('M243 246C250 292 274 292 290 262',fist(290,257,-1.08,1.08)),runD:()=>fwd('M246 253C246 270 262 282 282 292',fist(286,295,-1.08,1.08)),
  walkF:()=>fwd('M243.5 261C252 279 252 290 236 293',fist(232,290,-1.08,1.08)),ear:()=>out('M256 239C306 256 330 222 314 190','open',312,190,-24,1,1),call:()=>one?{s:sleeve('M256 239C306 256 330 222 312 196',1),o:fist(308,190,-1,1.12)}:({t:tube('M256 239C306 256 330 222 312 196'),s:sU,o:fist(308,190,-1,1.12)}),
  top:()=>out('M256 239C326 258 340 194 314 152','open',313,152,-32,1,1),cross:q=>one?{s:(q?'':H('point',186,261,212,1,-1))+sleeve('M244 252C256 288 226 286 188 262',0)}:({s:T('M244 252C256 288 226 286 188 262')+sX+(q?'':H('point',186,261,212,1,-1))}),x:()=>one?{s:H('point',174,225,212,1,-1)+sleeve('M246 250C268 268 236 266 176 226',0)}:({s:(lg&&!c.bare?T('M246 250C268 268 236 266 176 226')+sX:sX+tube('M246 250C268 268 236 266 176 226'))+H('point',174,225,212,1,-1)}),
  clasp:()=>fwd('M245 255C256 286 240 296 212 287',''),knee:()=>{const d='M258 254C262 270 260 280 258 288C261 296 260 304 258 309C256 314 250 314 248.5 311C247 316 240 316 238.5 311C236 314 231 311 230.5 305V300C229 308 218 308 217.5 300C217 293 227 290 233 283C238 276 239 268 238 258Z';return {t:(lg&&!c.bare?p(d,sk,4.5)+fl('M260 254C264 270 262 280 260 287L231 285C238 276 239 268 238 256Z',sl)+l('M259 254C263 270 261 280 259 288M233 284C238 276 239 268 238 258')+l('M259 288C250 291 240 289 233 283',4):p(d,c.skin,4.5))+l('M248.5 311V303M238.5 311L239 303',2.6),s:sE}},
  lap:q=>{const d='M262 258C264 278 259 292 247 302C236 311 222 318 206 322C195 325 184 321 184 312C184 304 192 299 202 298C216 296 230 290 235 278L236 258Z';if(one)return {s:fl('M224 315C218 318 212 320 206 322C195 325 184 321 184 312C184 304 192 299 202 298L216 296Z',sk)+l('M224 315C218 318 212 320 206 322C195 325 184 321 184 312C184 304 192 299 202 298L216 296')+slv('M216 215C242 218 254 234 262 258C266 277 260 291 247 302C240 308 232 312 224 315','M216 296C227 292 237 287 239.500 277C240 266 238.500 255 236.500 245')+l('M224 316L216 295',4)+(q?l('M205 308C209 309 212 310 216 312M203 316C207 317 210 318 213 319',3.5):'')};return {t:(lg&&!c.bare?p(d,sk)+fl('M262 256C264 278 259 292 247 302C240 308 232 312 224 315L216 296C226 292 233 286 235 278L236 256Z',sl)+l('M262 258C264 278 259 292 247 302C240 308 232 312 224 315M216 296C226 292 233 286 235 278L236 258')+l('M224 316L216 295',4):p(d,c.skin))+(q?l('M205 308C209 309 212 310 216 312M203 316C207 317 210 318 213 319',3.5):''),s:sE}},
  mouth:()=>({s:sU,o:tube('M267 240C326 246 312 206 256 198L156 200')+cuff(158,200,-90)+at(150,200,180,HD.grip(sk),1.15,-1.15)})}}
/* ---------- 자세 ---------- [왼팔, 오른팔] · g 다리(run walk) · sit 앉기 · lift 뜀 · tilt 기울기 · w 통째로 돌림 */
const PO={stand:{},wave:{r:'raise'},point:{r:'point'},pointup:{r:'pointup'},up:{b:'cheer'},cheer:{b:'cheer',lift:16},stretch:{b:'cheer'},hug:{b:'wide'},no:{b:'x'},stop:{r:'push'},run:{l:'runU',r:'runD',g:'run',tilt:-7,lift:11},walk:{l:'walkF',g:'walk',tilt:2},ride:{b:'grips',g:'ride'},grip:{b:'grips'},noarm:{b:'none'},rope:{b:'rope',sit:1},rein:{b:'strap',sit:1},reinup:{l:'strap',r:'pointup',sit:1},carry:{b:'lug'},
 sit:{sit:1},kneel:{sit:1},think:{r:'chin'},call:{r:'call'},listen:{r:'ear'},ear:{b:'ear'},head:{b:'top'},duck:{b:'top',sit:1,fl:1},throat:{b:'chin'},cover:{b:'chin'},hold:{b:'clasp'},belly:{b:'clasp'},bow:{b:'clasp',hd:12},cold:{b:'cross'},selfhug:{b:'cross'},give:{b:'wide'},push:{b:'push'},throw:{r:'cheer'},reach:{r:'cheer'},elbow:{r:'mouth'},fall:{b:'cheer',w:-48,g:'run'},trip:{b:'wide',w:20},low:{r:'chin',sit:1,fl:1},hurt:{b:'clasp',sit:1,fl:1},lie:{}};
const LADY=['girl','girl2','girl3','mom','grandma','woman','teacher','nurse','doctor','firefighter'];
/* flo = 장면에서 바로 부를 때 1(바닥에 앉음)·2(의자에 앉음), 소품(그네·자동차) 안에서는 다리만 내려 앉은 모습 */
function person(who,arg,flo){const W=dress(who),O=W[5]||{},[pf,...acc]=String(arg||'stand').split('+');let [pose,fc]=pf.split('/');pose=pose||'stand';const Q=PO[pose];if(!Q)throw new Error('자세 없음: '+pose);
 const has=a=>acc.includes(a),ad=!!W[4],baby=who==='baby',lady=LADY.includes(who),F=ad?431:401,K=n1((ad?.373:.315)*(baby?.68:1)*(O.h||1)*1000)/1000;
 const skin={sk1:'#fdebd8',sk2:'#e8ba90',sk3:'#c48b5e',sk4:'#94643f'}[acc.find(a=>/^sk\d$/.test(a))]||({'#F3C79E':'#f8d5b4','#E9B78E':'#efc6a2'})[O.sk]||'#fde0c8';
 const hb=has('hanbok'),swim=has('swim'),lab=has('labcoat')||who==='doctor'||who==='scientist',coat=has('coat')||has('rain')||has('robe'),fit=hb||swim||coat||lab?'':O.fit==='overall'?'stripe':O.fit,wc=has('wheelchair'),gv=has('gloves')||has('winterhat');
 const lg=!swim&&(ad||coat||lab||hb||['hood','cardigan','shirt','vest','zip'].includes(fit)),leg=swim?'bare':hb||coat&&!lady?'':O.leg;
 const top=lab||W[2]==='#FFFFFF'?'#fbfaf5':has('coat')?'#e2897b':has('robe')?'#5b6176':has('rain')?'#f8d35e':swim?'#7dbcd8':hb?(lady?'#fbe08f':'#a9cbe0'):mix(W[2],.3),bot=hb?(lady?'#e0808c':'#f4ecdc'):mix(W[3],.24),bd=mix(bot,.12,0),inn=lab?mix(W[2]==='#FFFFFF'?(O.in||'#9CC8DC'):W[2],.3):mix(O.in||'#FFFDF7',.2),acd=O.in&&O.in!=='#FFFDF7'?mix(top,.6):'#fffdf7',dk=mix(top,.16,0),C3=lady?'#c9566a':'#5f7ea8';
 const c={skin,sk:gv?'#7fa9d3':skin,sl:swim&&!lady?skin:swim?skin:fit==='vest'?inn:top,lg:lg||swim,bare:swim,wd:hb,cf:hb?'#fffdf7':who==='firefighter'?Y:''},A=arms(c,ad);
 const sit=!!Q.sit||wc,seat=flo===2&&pose==='sit'&&!wc,floor=sit&&!seat&&!wc&&(Q.fl||flo||!['sit','rope','rein'].includes(pose)),chair=sit&&!floor;
 /* 몸 자리: bt 몸 묶음, hm 머리 묶음, bm 손에 든 것의 자리 */
 const drop=chair?(ad?45:30):0,dz=F-361,lift=Q.lift||0,tilt=Q.tilt||0,bt=floor?`translate(200 ${356+dz}) scale(.84 .82) translate(-200 -384)`:drop?`translate(0 ${drop})`:'',ht=`translate(0 ${(floor?dz-(ad?2:0):drop)+(Q.hd||0)})`,bm=(x,y)=>floor?[200+(x-200)*.84,356+dz+(y-384)*.82]:[x,y+drop];
 /* 손에 든 것 */
 const itN=acc.find(a=>a.startsWith('='));let it=null,L=Q.l||Q.b||'down',R=Q.r||Q.b||'down',grp='';
 if(pose==='sit'||pose==='kneel')L=R=floor?'lap':'knee';if(pose==='hold'&&!itN)L=R=has('bag')?'strap':'clasp';if(pose==='stand'&&has('bag')||pose==='walk'&&has('bag'))L=R='strap';
 if(itN){const [n,v]=itN.slice(1).split('_'),d=PROP[n];if(!d)throw new Error('손에 들 것 없음: '+n);const b=d.b||[40,40],ph=pose==='call',one=pose==='call'||pose==='give'||/^(pencil|syringe|brush|spoon|flower|magnifier|flashlight|umbrella|coin|vaccine|manse)$/.test(n)&&!['belly','cold'].includes(pose),um=n==='umbrella',M=um?66:n==='manse'?46:ph?21:pose==='give'?24:one?30:32,z=Math.min((d.h||1)*1.15,M/Math.max(b[0],b[1]*.86)/(baby?1.4:1),one?9:88*K/b[1])*(um&&baby?.6:1);
  const w=b[0]*z/K/2,h=b[1]*z/K;if(one){L='down';R=pose==='call'?'call':pose==='give'?'give':'lift';const [x,y]=pose==='call'?[318,212]:pose==='give'?[326+Math.max(0,w-34),232]:[326,n==='flashlight'||n==='coin'?214:226],o={magnifier:[-8,-6],umbrella:[0,82-h/2]}[n]||[0,0];it=[...bm(x+o[0],y+o[1]),z,d.f(v||'')]}
  else{const x=Math.max(34,Math.min(60,w+2));L=R='hold';grp=200+x-1;it=[...bm(200,Math.max(318,270+h/2)),z,d.f(v||'')]}}
 if(has('cane'))R='cane';A.rope=()=>({t:A.tube('M256 239C274 246 264 214 250 206'),s:A.sU,o:''});A.cane=()=>({t:A.fwd('M250 255C258 276 270 284 284 288').t,s:A.sD,f:two('M286 280L300 '+(F-4),'#fff',12,6)+cs('M297 '+(F-30)+'L300 '+(F-4),'#e77a6e',6)+A.fist(286,286)});
 const gl=(n,i)=>n==='hold'?A.hold(grp):n==='lap'?A.lap(i):A[n](i);const a0=gl(L,1),a1=gl(R,0),J=k=>m(a0[k]||'')+(a1[k]||'');
 /* 다리 */
 const Lm=d=>ad?ty(d,y=>y<=288?y+7:295+(y-288)*1.24):d,lp=(d,f,w)=>p(Lm(d),f,w),shoeC=has('boots')?'#a87650':has('rain')?'#6d9dc4':swim||has('barefoot')?skin:hb?(lady?'#f6f1ea':'#77706f'):mix(O.shoe||(ad?'#8A6350':'#E0796B'),.2);
 const sho0=p('M162 382C154 384 149 390 149 397C149 400 151 401 154 401H189C193 401 195 399 194.500 396C194 391 193 386 191 382Z',shoeC)+(shoeC===skin?l('M156 400V395M163 400V394M170 400V394.500M177 400V395.500',2.6):l('M152 394H192',3)),sh=(dx,dy,q=1)=>`<g transform="translate(${dx} ${dy+F-401}) translate(172 401) scale(${q}) translate(-172 -401)">${sho0}</g>`;
 const skd=leg==='skirt'&&!ad,skL=leg==='skirt'&&ad,bl=leg==='bare',sho=leg==='shorts',nk=skd||bl||sho,sock=d=>bl||shoeC===skin?'':lp(d,'#fffdf7');let legs='',skirt='',chr='';const BF=has('barefoot'),bare1=(x0,x1,top)=>{const d=F-401;return p(`M${x0} ${top}V${370+d}C${x0} ${379+d} 161 ${381+d} 155 ${386+d}C150 ${390+d} 147.5 ${394+d} 148 ${397+d}C148 ${400+d} 150 ${401+d} 153 ${401+d}H188C193 ${401+d} 195 ${398+d} 194 ${393+d}C193 ${387+d} ${x1} ${382+d} ${x1} ${370+d}V${top}Z`,skin)+tf(d?`translate(0 ${d})`:'',l('M156 400V395M163 400V394M170 400V394.500M177 400V395.500',2.6))};
 const hk=hb&&lady;
 if(hk)legs=mm(p('M150 384C146 396 150 401 158 401H190C194 401 195 396 194 384Z',shoeC).replace(/^/,`<g transform="translate(0 ${F-401})">`)+'</g>');
 if(floor){const lc=nk?skin:bot,z=x=>`<g transform="translate(0 28)">${x}</g>`;
  if(hk||skd||skL)legs=z(mm(p('M194 338C182 334 166 336 158 345C153 351 153 358 158 361H194Z',shoeC)+(shoeC===skin?'':l('M160 355H190',3)))+p('M164 256C146 262 122 278 108 304C102 316 96 328 92 338C104 346 118 347 130 343C142 350 160 351 172 346C186 352 214 352 228 346C240 351 258 350 270 343C282 347 296 346 308 338C304 328 298 316 292 304C278 278 254 262 236 256Z',bot)+l('M144 294C137 310 132 326 130 343M256 294C263 310 268 326 270 343M182 306C177 320 174 333 172 346M218 306C223 320 226 333 228 346',3.5));
  else legs=z(p('M188 330C176 326 158 328 148 338C142 345 142 354 148 356H190Z',shoeC)+fl('M229.6 264C253.3 260 274 264 285.1 275C298.4 289 295.5 309 280.7 317C250.3 330 216.3 344 186.7 353L177.8 328L197 306V264Z',lc)+l('M222.2 264C253.3 260 274 264 285.1 275C298.4 289 295.5 309 280.7 317C250.3 330 216.3 344 186.7 353L177.8 328')+l('M203.7 306C223.7 304 244.4 299 259.2 293')
   +p('M212 330C224 326 242 328 252 338C258 345 258 354 252 356H210Z',shoeC)+fl('M170.4 264C146.7 260 126 264 114.9 275C101.6 289 104.5 309 119.3 317C149.7 330 183.7 344 213.3 353L222.2 328L200 306V264Z',lc)+l('M177.8 264C146.7 260 126 264 114.9 275C101.6 289 104.5 309 119.3 317C149.7 330 183.7 344 213.3 353L222.2 328')+l('M198.5 308C176.3 305 155.6 299 140.8 293')+l('M222.2 328C213.3 320 205.9 313 198.5 308')+l('M150 349H176M220 349H252',3))}
 else if(chair){const cy=y=>ad?(y<=339?y+15:354+(y-339)*1.33):y,q=d=>ty(d,cy),W1='#d9a86c',W2='#c08f55';
  if(seat)chr=p(q('M138 262C138 254 143 250 150 250H250C257 250 262 254 262 262V350H138Z'),W1)+l(q('M138 286H262M138 316H262'),4)+p(q('M134 346H148V400H134ZM252 346H266V400H252Z'),W2)+p(q('M128 338H272V354H128Z'),W1);
  const one=nk?p(q('M163 330V384H187V330Z'),skin)+(bl?'':p(q('M162 366H188V385H162Z'),'#fffdf7')):'';
  legs=mm(sh(1,0)+one)+(skd||skL||hk?p(q(ad||hk?'M160 304C146 320 140 350 138 372C160 382 184 381 200 376C216 381 240 382 262 372C260 350 254 320 240 304Z':'M160 306C149 320 144 338 143 354C163 363 184 362 200 357C216 362 237 363 257 354C256 338 251 320 240 306Z'),bot)+l(q('M176 338L173 357M200 334V356M224 338L227 357'),3.5)
   :nk?mm(p(q('M166 306C154 314 147 326 148 339L150 352C166 359 184 359 198 350L200 306Z'),bl?skin:bot)):mm(fl(q('M166 300C154 312 147 326 148 339C149 352 155 366 157 385H193C194 366 197 350 200 334V300Z'),bot)+ck(fl(q('M149.5 345C160 357 186 358 198 344C196 358 194 370 193 385H157C155.5 368 152 356 149.5 345Z'),bd))+l(q('M166 306C154 314 147 326 148 339C149 352 155 366 157 385H193C194 366 197 350 200 334V306'))+ln(l(q('M152 347C162 357 184 357 196 346'),3))))}
 else if(!hk){const g=Q.g,LG=(d,f)=>lp(d,f);
  if(skL){legs=mm(BF?bare1(170,190,356):LG('M170 356V388H190V356Z',skin)+sh(0,0));skirt=p(ty('M160 292C154 326 146 360 142 388C180 398 220 398 258 388C254 360 246 326 240 292Z',y=>y),bot)+l('M174 340L169 388M226 340L231 388',3.5)}
  else if(g==='run')legs=nk?sh(12,0)+LG('M170 325L175 384H197L194 325Z',skin)+sock('M173 366H198V385H174Z')+`<g transform="translate(3 0) rotate(-11 230 330)">${lp('M214 366C211 384 218 395 231 395C244 395 250 384 247 366Z',shoeC)+(shoeC===skin?lp('M222 394V389M228 395V390M234 395V390M240 393V388','none',2.6):lp('M217 383C225 388 237 388 245 383','none',3))+lp('M218 322V362H243V322Z',skin)+sock('M216 359H245V374H216Z')}</g>`
   :sh(12,0)+`<g transform="translate(8 -17) rotate(-10 230 360)">${lp('M214 366C211 384 218 395 231 395C244 395 250 384 247 366Z',shoeC)+(shoeC===skin?lp('M222 394V389M228 395V390M234 395V390M240 393V388','none',2.6):lp('M217 383C225 388 237 388 245 383','none',3))+lp('M212 336L215 372H247L248 336Z',bd)}</g>`+LG('M161 288C160 322 166 352 169 385H203C205 356 206 332 208 312L222 288Z',bot)+LG('M203 300C204 314 208 326 214 335C224 348 250 343 254 328C254 312 247 298 239 288H212',bot);
  else if(g==='walk')legs=nk?sh(8,-13,.9)+LG('M170 325V370H191V325Z',skin)+sock('M169 354H192V372H169Z')+m(sh(6,3,1.08)+LG('M173 325V386H196V325Z',skin)+sock('M172 367H197V387H172Z')):sh(8,-13,.9)+LG('M161 288C160 318 163 344 165 372H198L204 300Z',bd)+m(sh(6,3,1.08)+LG('M161 288C159 320 161 354 162 387H200C202 356 203 330 203 300L190 288Z',bot));
  else if(g==='ride')legs=l('M150 389H190M212 371H250',7)+sh(-1,-13,.95)+m(sh(-1,-31,.95))+(nk?p('M165 330V372H187V330ZM213 330V354H235V330Z',skin)+p('M163 356H189V374H163ZM211 340H237V356H211Z','#fffdf7'):p('M161 288C154 318 154 348 157 373H189C191 346 194 322 202 304V288Z',bot)+p('M239 288C250 304 254 320 250 332C247 340 245 348 244 355H212C210 338 206 320 198 304V288Z',bot));
  else if(nk)legs=mm(BF?bare1(168,190,310):LG('M168 310V384H190V310Z',skin)+sock('M167 366H191V384H167Z')+sh(0,0));
  else legs=mm(sh(0,0))+LG('M161 288C158 320 158 352 160 384H194L200 326L206 384H240C242 352 242 320 239 288Z',bot)+(hb?mm(lp('M155 372C168 377 182 377 195 372','none',11)+lp('M155 372C168 377 182 377 195 372','none',5).replace(LN,C3).replace('/>',' class="f"/>')):'');
  if(sho)legs+=LG('M161 286C157 304 155 320 154 338C168 343 184 343 197 338L200 322L203 338C216 343 232 343 246 338C245 320 243 304 239 286Z',bot);
  if(bl&&!lady)legs+=LG('M161 280C158 300 157 314 156 328C170 333 184 333 197 328L200 314L203 328C216 333 230 333 244 328C243 314 242 300 239 280Z','#7dbcd8');
  if(skd)skirt=p('M162 284C156 302 149 322 144 342C180 351 220 351 256 342C251 322 244 302 238 284Z',bot)+l('M176 316L172 344M200 318V347M224 316L228 344',3.5)}
 if(hk&&!floor&&!chair){const e=F-401;skirt=p(`M170 244C152 296 126 ${346+e} 116 ${382+e}C168 ${397+e} 232 ${397+e} 284 ${382+e}C274 ${346+e} 248 296 230 244Z`,bot)+l(`M176 300C168 330 160 ${358+e} 154 ${387+e}M200 300V${392+e}M224 300C232 330 240 ${358+e} 246 ${387+e}`,3.5)}
 /* 윗옷 */
 const yb=floor?(ad?304:302):(ad?302:293),tor=(f,y=yb)=>p(`M184 215L166 223C162 246 160 ${y-23} 159 ${y}C186 ${y+7} 214 ${y+7} 241 ${y}C240 ${y-23} 238 246 234 223L216 215Z`,f),band=(y,h,f)=>ck(fl(`M163 ${y}C188 ${y+4} 212 ${y+4} 237 ${y}L238 ${y+h}C212 ${y+h+5} 188 ${y+h+5} 162 ${y+h}Z`,f))+ln(l(`M163 ${y}C188 ${y+4} 212 ${y+4} 237 ${y}M162 ${y+h}C188 ${y+h+5} 212 ${y+h+5} 238 ${y+h}`,3.5)),bts=(a,q=3.4)=>a.filter(y=>y<yb-4).map(y=>dt(200,y,q)).join('');
 const crew=f=>p('M184 215C189 229 211 229 216 215Z',f,4),rc=f=>mm(p('M200 224C190 222 184 216 182 211C172 214 168 222 172 230C182 238 196 234 200 224Z',f,4)),sc=f=>mm(p('M200 225L186 212L177 216C176 224 180 232 188 237Z',f,4)),tie=f=>p('M200 224L193 233L197 238L193 270L200 280L207 270L203 238L207 233Z',f,3.5),low=f=>floor||chair&&0?'':p(`M162 ${yb-14}C157 ${yb+10} 154 ${yb+24} 152 ${yb+(ad?48:36)}C184 ${yb+(ad?57:45)} 216 ${yb+(ad?57:45)} 248 ${yb+(ad?48:36)}C246 ${yb+24} 243 ${yb+10} 238 ${yb-14}Z`,f);
 const opn=(f,extra='')=>p(`M184 214C186 236 189 ${yb-32} 190 ${yb+4}H210C211 ${yb-32} 214 236 216 214Z`,f)+extra;let body='',col='';
 if(hb){const y2=lady?256:floor?300:ad?304:296;body=lady?p('M184 215L166 223C163 236 162 246 162 256C186 263 214 263 238 256C238 246 237 236 234 223L216 215Z',top):p(`M184 215L166 223C162 246 160 270 157 ${y2}C186 ${y2+8} 214 ${y2+8} 243 ${y2}C240 270 238 246 234 223L216 215Z`,top);
  const y=(lady?336:312)-(floor?26:0),KC=lady?C3:'#6f9cbd',dn=x=>`<g transform="translate(2 9)">${x}</g>`;
  col=dn(p(`M187 246C187 270 187 ${y-20} 183 ${y}L193 ${y+2}C197 ${y-20} 197 270 195 248Z`,C3,3.5)+p(`M194 247C199 268 200 ${y-28} 201 ${y-10}L211 ${y-12}C209 ${y-30} 208 266 200 246Z`,C3,3.5))+fl('M182 208H218L198 242Z',skin)+p('M174 208L187 208L202 238L194 250Z',KC,4)+p('M182 211L187 210L202 238L198 243Z','#fff',2.5)+p('M213 208L227 208C224 232 213 252 196 263L185 250C201 239 210 226 213 208Z',KC,4)+p('M213 210L219 211.5C216 228 208 240 197 248L192 244.5C204 235 211 223 213 210Z','#fff',2.5)+dn(p('M190 243C202 230 221 234 224 242C221 250 204 254 190 248Z',C3,3.5))}
 else if(swim)body=lady?tor(skin)+p(`M178 219C176 236 170 244 163 248C161 262 160 ${yb-15} 159 ${yb}C174 ${yb+18} 190 ${yb+24} 200 ${yb+24}C210 ${yb+24} 226 ${yb+18} 241 ${yb}C240 ${yb-15} 239 262 237 248C230 244 224 236 222 219C216 238 184 238 178 219Z`,top):tor(skin,yb-6)+l('M160 288C186 294 214 294 240 288');
 else if(lab)body=(floor||chair?'':mm(fl(`M162 ${yb-18}L157 ${yb}C154 ${yb+18} 152 ${yb+34} 151 ${yb+(ad?48:34)}C166 ${yb+(ad?53:39)} 180 ${yb+(ad?54:40)} 193 ${yb+(ad?54:40)}L189.5 ${yb-18}Z`,top)+l(`M157 ${yb-2}C154 ${yb+18} 152 ${yb+34} 151 ${yb+(ad?48:34)}C166 ${yb+(ad?53:39)} 180 ${yb+(ad?54:40)} 193 ${yb+(ad?54:40)}L189.5 ${yb-18}`)))+tor(top)+opn(inn)+(floor||chair?'':'')+(who==='doctor'?l('M180 236C176 262 188 276 200 276C212 276 224 262 220 236M200 276V288')+eo(200,293,7,7,'#d9d9dc',4):''),col=sc(top==='#fbfaf5'?'#fffdf7':inn);
 else if(coat){body=low(top)+tor(top)+(floor||chair?'':fl(`M163 ${yb-12}H237V${yb+7.5}C214 ${yb+9} 186 ${yb+9} 163 ${yb+7.5}Z`,top)+mm(l(`M161 ${yb-26}L157.500 ${yb+10}`)))+l(`M200 232V${floor||chair?yb+5:yb+(ad?54:42)}`,3.5)+[250,272,294].filter(y=>y<yb+20).map(y=>dt(209,y,3.8)).join('');col=has('robe')?sc('#fffdf7'):sc(mix(top,.35))}
 else if(who==='firefighter'){body=tor(top)+l(`M200 222V${yb+3}`)+p(`M159 272C186 278 214 278 241 272V285C214 291 186 291 159 285Z`,Y,3.5);col=p('M178 214C186 228 214 228 222 214L228 224C214 240 186 240 172 224Z',dk,4)}
 else if(who==='cook'){body=tor(top)+[247,263].map(y=>dt(187,y)+dt(213,y)).join('')+p('M158 276C186 283 214 283 242 276L246 362C216 370 184 370 154 362Z','#e9e3d6')+p('M176 304H224V322C224 330 218 334 212 334H188C182 334 176 330 176 322Z','#fbfaf5',3.5);col=p('M180 213C188 228 212 228 220 213L226 224C212 240 188 240 174 224Z','#e2725f',4)}
 else if(who==='cop'){body=tor(top)+l(`M200 232V${yb+3}`,3.5)+tie('#46536e')+p('M211 250H225V259C225 265 221 268 218 269C215 268 211 265 211 259Z',Y,3)+p(`M158 ${yb-6}C186 ${yb+1} 214 ${yb+1} 242 ${yb-6}V${yb+6}C214 ${yb+13} 186 ${yb+13} 158 ${yb+6}Z`,'#5b5a60',4);col=sc(top)}
 else{const F1={stripe:()=>[band(floor?278:270,13,acd),crew(dk)],tee:()=>[band(268,16,acd),crew(dk)],plain:()=>['',crew(dk)],collar:()=>[bts([240,260,280]),rc('#fffdf7')],dots:()=>[ck([[178,246],[214,240],[196,262],[224,266],[174,276],[210,284]].map(([x,y])=>el(x,y,4.2,4.2,acd)).join('')),rc('#fffdf7')],
   hood:()=>[l('M190 236V256M210 236V256',4)+l(`M178 ${yb+2}L184 ${yb-22}H216L222 ${yb+2}`,4),p('M180 212C166 216 166 230 178 235C192 241 208 241 222 235C234 230 234 216 220 212C214 226 186 226 180 212Z',mix(top,.3),4)],
   cardigan:()=>[opn(ad?inn:'#fffdf7',bts([244,264,284])),sc('#fffdf7')],vest:()=>[p(`M182 214C184 232 190 246 200 258C210 246 216 232 218 214Z`,inn,4)+l(`M200 258V${yb+4}`,4)+dt(207,272)+dt(207,288),sc(inn)],shirt:()=>[ad?opn(inn,tie(who==='dad'?'#7b8fb8':'#d9836f')):l(`M200 230V${yb+3}`,3.5)+dt(200,250)+dt(200,270),sc('#fffdf7')],
   vneck:()=>[p('M184 214L200 246L216 214Z',inn,4)+p('M212 262H228V278H212Z',top,3.5),''],zip:()=>[l(`M200 232V${yb+3}`)+band(270,10,'#f7eba9'),p('M178 214C186 228 214 228 222 214L228 224C214 240 186 240 172 224Z',dk,4)],coat:()=>[opn(inn),sc('#fffdf7')]}[fit]||(()=>['',crew(dk)]),z=F1();body=tor(top)+(['dots','collar','tee','stripe'].includes(fit)?ck(`<path d="M165 ${yb-7}C188 ${yb-1} 212 ${yb-1} 235 ${yb-7}" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="6 5" opacity=".6"/>`):'')+z[0]+(['stripe','tee','zip'].includes(fit)?tor('none'):'');col=z[1]}
 /* 덧입는 것 */
 let ov='',neck='';
 if(has('vest'))ov+=mm(p(`M168 224L186 216L191 ${yb+3}L160 ${yb-1}C160 270 163 246 168 224Z`,'#ddf08a',4)+l('M163 264H190',5));if(has('lifevest'))ov+=mm(p(`M165 222L186 214C190 232 195 240 196 250V${yb-2}L156 ${yb-6}C157 268 160 246 165 222Z`,'#f59a6e'))+l('M160 258H240M158 276H242',5);
 if(has('apron')&&who!=='cook')ov+=l('M182 246L180 222M218 246L220 222',4)+p(`M178 246H222V268C234 272 242 280 243 292L247 ${yb+40}C216 ${yb+48} 184 ${yb+48} 153 ${yb+40}L157 292C158 280 166 272 178 268Z`,'#fffdf7')+l(`M180 ${yb-2}H220V${yb+16}H180Z`,3.5);if(has('belt'))ov+=l(`M170 222L238 ${yb-6}M160 ${yb-4}H240`,9);
 if(has('scarf'))neck+=p('M210 230L232 226L240 282L217 286Z','#ee9a8c',4.5)+l('M218 272L238 268',3.5)+p('M168 212C186 226 214 226 232 212C240 222 238 234 230 240C212 250 188 250 170 240C162 234 160 222 168 212Z','#f0a79a',4.5);if(has('sling'))ov+=p('M176 220L246 270L180 288Z','#fff',4);
 const bag=has('bag'),stp=bag?mm(p('M211 216C217 230 219 248 218 272L231 274C233 248 231 230 224 216Z','#5f8fc4',4)):'',pack=bag?p('M128 246C128 230 138 222 152 222H248C262 222 272 230 272 246V304C272 314 266 320 256 320H144C134 320 128 314 128 304Z','#7fa9d3')+l('M128 288H272',4):'';
 /* 머리 */
 const fk=fc||({fall:'oops',trip:'oops',duck:'worry',low:'worry',hurt:'hurt',belly:'hurt',head:'hurt',cold:'worry',cheer:'happy',throat:'hurt',no:'angry',cover:'worry',elbow:'calm',think:'calm',selfhug:'calm',lie:'sleep',bow:'sleep'}[pose]||'smile'),cover=['helmet','hardhat','hood','winterhat','sunhat'].some(has),hs=cover&&['bun','tail'].includes(W[0])?'bob':cover&&W[0]==='curl'?'short':W[0],kc=mix(W[1],W[1]==='#33302F'?.12:.14);
 const [bk,fr]=skull(hs,kc,skin,fk,{ad,lady,old:O.old,gl:(O.gl||has('glasses'))&&!has('goggles'),pin:O.pin&&!cover&&mix(O.pin,.25)}),hh=/^cap/.test(W[0])?JH.cap(...HATS[W[0]].map(x=>mix(x,.15))):JH[W[0]]?JH[W[0]]():HATS[W[0]]?JH.cap(...HATS[W[0]].map(x=>mix(x,.15))):'',old=acc.filter(a=>a!=='helmet'),hg=`<g transform="translate(200 142) scale(4.76 4.6)">${headgear(old)}</g>`,hx=(cover?'':hh)+(has('helmet')?JH.helmet(lady?'#f2a3ae':''):'')+hg;
 const HM=s=>tf(ht,ad?`<g transform="translate(200 221) scale(.88) translate(-200 -221)">${s}</g>`:s),BM=s=>tf(bt,s);
 const cl=L==='clasp'?(()=>{const a=p('M210 272C200 268 188 272 186 279C185 287 196 293 214 291Z',c.sk),b=m(a),q=l('M187 280L195 281',3);return lady?a+b+m(q):b+a+q})():'';
 /* 휠체어: 앞에서 본 모습 */
 const wy=F-54,wcB=wc?p(`M150 ${244+drop}H250V${300+drop}H150Z`,'#7fa9d3')+two(`M146 ${238+drop}V${F-24}M254 ${238+drop}V${F-24}`,'#c9ccd2')+two(`M168 ${F-6}H232`,'#c9ccd2'):'',wcF=wc?mm(eo(272,wy,12,54,'#8c97a6')+eo(272,wy,4,42,'#fff',3)+two(`M238 ${294+drop}H264`,'#7fa9d3',14,6)):'';
 const U=s=>s?pp(`<g transform="scale(${K}) translate(-200 ${-F})">${tf(tilt||lift?`translate(0 ${-lift}) rotate(${tilt} 200 ${F-1})`:'',s)}</g>`):'';
 /* 차례: 뒷머리 → 가방 → 다리 → 팔(몸 뒤) → 몸 → 팔(몸 앞)·소매 → 깃 → 머리 → 든 것 → 손 */
 const cf=cl?BM(cl):'',main=HM(bk)+BM(pack)+chr+wcB+(floor?BM(legs):legs)+BM(skirt+p('M187 205V222H213V205Z',skin)+J('b')+body+ov+J('t')+(L==='cross'||L==='x'||L==='chin'&&R==='chin'?m(a0.s||'')+(a1.s||''):m(a0.s||'')+(a1.s||''))+stp+col+neck+ck('<path d="M172 208C176 236 224 236 228 208Z" fill="#3A2418" opacity=".13"/>'))+(it?'':BM(J('f')))+cf+HM(fr+hx)+(it?'':BM(J('o')));
 let held='';if(it){const [x,y,z,s]=it,g1=g(n1((x-200)*K),n1((y-F)*K),Math.round(z*100)/100||.3,s);held=ring(G.CCART.thin?G.CCART.thin(g1):g1,'#5B4039',n1(2.7/z))+g1}
 const xh=has('burn')||has('handcut')?ck(`<circle cx="${n1(60*K)}" cy="${n1((308-F)*K)}" r="4" fill="#E8604E" opacity=".6"/>`):'';
 const core=U(main)+held+(it?U(BM(J('f')+J('o'))):'')+U(wcF)+xh;
 const trn=pose==='lie'?'transform="translate(-52 -12) rotate(90)"':Q.w?`transform="rotate(${Q.w} 0 ${pose==='fall'?-26:-4})"`:'',an={wave:'an-wave',run:'an-run',walk:'an-walk',cheer:'an-hop',cold:'an-shake',up:'an-hop'}[pose]||(pose==='lie'?'':'an-breath');
 return `<g>${ck(pose==='lie'?e(0,2,60,5,'#000','opacity=".10"'):e(0,-.5,n1((floor?108:hk?92:chair?92:74)*K),n1(10*K),'#000','opacity=".11"'))}<g class="${an}"><g ${trn}>${core}</g></g></g>`}
function head(who,fk,sk0){const W=dress(who),O=W[5]||{},[b,f]=skull(W[0],mix(W[1],.12),sk0?mix(sk0,.12):'#fde0c8',fk,{ad:!!W[4],lady:LADY.includes(who),old:O.old,gl:O.gl,pin:O.pin&&mix(O.pin,.25)});return pp(`<g transform="scale(.28) translate(-200 -142)">${b+f}</g>`)}
return {person,head}})();
/* 사람이 아닌 조각만 외곽선을 두르고, 사람은 그대로 */
const stick=b=>ring(b.replace(/<!--pp-->[\s\S]*?<!--\/pp-->/g,''),S0,2.4)+b;
/* 실내에서 벽과 바닥 사이에 떠 보이던 작은 물건을 바닥에 놓음(자리를 따로 적지 않은 것만). 숫자 = 물건 그림의 아래 끝. 컴퓨터·텔레비전은 책상 위에 */
const CHAIR=['classroom','classroomb','hospital','office','kitchen','shop','bedroom'];
const SITS={gift:0,apple:2,book:-4,can:0,candy:-2,snack:0,egg:1,bread:0,milk:0,rice:2,medicine:0,water:0,scissors:1,robot:0,cam:-6,plug:8,coin:0,hat:-1,icecream:4,veggie:0,scale:0,photo:3,flower:0,bag:0,umbrella:1,pencil:21,banana:8,tapem:2},ROOMS=['home','classroom','bedroom','hall','hallway','office','hospital','shop','town','crowd','rain'];
const setY=(bg,o,d,one)=>o.y===null&&ROOMS.includes(bg)&&o.n in SITS?Math.max(d.y??236,232-SITS[o.n]*one*o.s):null;
const onDesk=(bg,o,s)=>o.y===null&&['computer','tv','lampd'].includes(o.n)&&['home','classroom','bedroom','office'].includes(bg);
const DESK=()=>e(0,1,66,4,'#000','opacity=".10"')+r(-56,-46,7,46,1,'#7C8798')+r(49,-46,7,46,1,'#7C8798')+r(-52,-46,104,12,2,'#C99E66')+r(-66,-57,132,11,3,'#DDB57E');
function shade(h,a){const n=parseInt(h.slice(1).length===3?h.slice(1).replace(/./g,'$&$&'):h.slice(1),16);const k=v=>Math.max(0,Math.min(255,v+a));return '#'+[k(n>>16),k(n>>8&255),k(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const PROP={},BG={};
G.CCART={look:0,PROP,BG,WHO,POSE,h:{r,c,e,p,l,t,tw,g,esc,shade,f1,INK,person,dress,head,stick,ring},
 /* 묶음 이름 + 차시 번호 → 차림 번호 */
 lookOf(id,i){return [...String(id).replace(/-hjb1$/,'')].reduce((a,c)=>a*7+c.charCodeAt(0),0)%1009+(+i||0)*3},
 parse(s){return String(s).split(';').map(x=>x.trim()).filter(Boolean)},
 item(s){const m=/^([a-z0-9]+)(?::([^@]*?))?(?:@(-?\d+)(?:,(-?\d+))?)?(?:\*([\d.]+))?(<)?$/.exec(s);if(!m)throw new Error('읽을 수 없음: '+s);return {n:m[1],v:(m[2]||'').trim(),x:m[3]===undefined?240:+m[3],y:m[4]===undefined?null:+m[4],s:m[5]?+m[5]:1,fl:!!m[6]}},
 body(spec){const L=this.parse(spec);const b=this.item(L[0]);if(!BG[b.n])throw new Error('배경 없음: '+b.n);const HOMEY=(b.n==='home'||b.n==='bedroom'||/^bath/.test(b.n)&&L.some(s=>/^(tub|bathtub|bath|shower)\b/.test(s)))&&!L.some(s=>/^(shoes|shoe|quakel|fire|smoke|house|fallitem)\b/.test(s));G.CCART.ctx=L.slice(1).map(s=>{const o=this.item(s),d=PROP[o.n];return {n:o.n,x:o.x,w:d&&d.b?d.b[0]*.62*o.s:0}});const WALKWAY=(b.n==='street'||b.n==='busstop')&&!(b.n==='street'&&G.CCART.plaza&&G.CCART.plaza());let out=`<g class="bg">${BG[b.n](b.v)}</g>`;
  L.slice(1).forEach((s,i)=>{const o=this.item(s);let inner,y,cls='',one=1;
   if(WHO[o.n]){inner=person(o.n,o.v+(HOMEY&&!/\+(barefoot|boots|coat|bag|raincoat|safeshoes|hanbok)/.test(o.v)&&!/^(firefighter|cop|doctor|nurse|worker|scientist|soldier|teacher|thief|farmer|deliver|courier)$/.test(o.n)?'+barefoot':''),CHAIR.includes(b.n)?2:1);y=o.y??(WALKWAY&&!/^(run|trip|fall|lie|cheer)\b/.test(o.v||'')?257:238);cls='who';one=1.22}
   else{const d=PROP[o.n];if(!d)throw new Error('그림 없음: '+o.n);inner=d.f(o.v);y=o.y??(d.y??236);cls=d.a||'';const mx=Math.max(d.b[0],d.b[1]*1.1);one=d.s||(d.fix?1:mx<=48?1.6:mx<=66?1.45:mx<=100?1.25:1.08)}
   {const d=PROP[o.n],q=d&&!WHO[o.n]?setY(b.n,o,d,one):null;if(q!==null){y=q;out+=e(o.x,232,(d.b[0]*one*o.s)*.46,4,'#000','opacity=".10"')}if(d&&onDesk(b.n,o)){out+=`<g transform="translate(${o.x} 236)">${DESK()}</g>`;y=180}}
   if(!WHO[o.n]&&G.CCART.prop)inner=G.CCART.prop(o.n,inner,o.s*one);
   out+=`<g class="it" data-i="${i+1}" transform="translate(${o.x} ${y})"><g class="pop"><g class="${WHO[o.n]?'':cls}" ${o.s*one!==1||o.fl?`transform="scale(${o.fl?-1:1} 1) scale(${f1(o.s*one*100)/100})"`:''}>${inner}</g></g></g>`});
  return out},
 svg(spec,o={}){let b;try{b=this.body(spec)}catch(er){if(o.strict)throw er;b=BG.plain('')}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" class="cca ${o.cls||''}" role="img" ${o.alt?`aria-label="${esc(o.alt)}"`:'aria-hidden="true"'}>${b}</svg>`},
 check(spec){try{this.body(spec);return ''}catch(er){return er.message}}
};
})(typeof window!=='undefined'?window:globalThis);
