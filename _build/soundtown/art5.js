/* 그림 구체화 3(2026-12-26): 이야기 속 인물·물건을 낱말 그림의 자세한 판으로 바꾸고(RAW → 완성), 2~5단계 장면 소품, 빛·그림자, 눈빛, 첫 화면 거리.
   art4.js보다 먼저 읽혀 무늬 없는 원래 그림(RAW)을 기억하고, art3.js가 명암을 넣기 바로 앞에 FIN()을 부름 */
(function(){
var RAW={};for(var k in ART)RAW[k]=ART[k];
var ln=function(d,w,c,o){return'<path fill="none" stroke="'+c+'" stroke-width="'+(w||1.5)+'" stroke-linecap="round" stroke-linejoin="round"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>'},f=function(c,d,o){return'<path fill="'+c+'"'+(o?' opacity="'+o+'"':'')+' d="'+d+'"/>'},el=function(c,x,y,a,b,o){return'<ellipse fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+(b||a)+'"'+(o?' opacity="'+o+'"':'')+'/>'},dots=function(c,r,a,o){return a.map(function(p){return el(c,p[0],p[1],r,r,o)}).join('')},g=function(a,x,y,s){return'<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'+a+'</g>'},W='#fff',K='#3A3038';
/* 소품 */
var window2=g(f('#8A654A','M0 0h56v52H0z')+f('#CFE6EC','M4 4h48v44H4z')+f('#A3BB8B','M4 38q12-10 24-3 12-7 24 1v12H4z')+ln('M28 4v44M4 26h48',2.600,'#8A654A')+f('#5C8A76','M-5-3h14q0 24-8 40h-6zM61-3H47q0 24 8 40h6z',.9)+ln('M-8-3h72',2.400,'#8A654A')+f('#FFF6D8','M4 52h50l58 96H26z',.34),18,20),
tag=function(x,y){return g(f('#F1EFE8','M0 0h18v11H0z')+ln('M4 4h10M4 7.500h6',1.400,'#CB6450')+ln('M9 0v-6',1.200,'#8A654A'),x,y)},
crate=function(x,y,c){return g(f('#BC8A5A','M0 0h48v24H0z')+ln('M0 8h48M0 16h48M6 0v24M42 0v24',1.500,'#8A654A')+[8,20,32,42].map(function(a,i){return el(c[i%c.length],a,-3,6.500,6.500)}).join('')+ln('M8-9l2-3M20-9l2-3M32-9l2-3',1.500,'#6E8F5B'),x,y)},
bunt=function(y){return ln('M-100 '+y+'q62 26 125 2 62 26 125 0 62 26 125 0 62 26 125-2',1.800,'#8A654A')+[-70,-30,10,52,92,134,176,216,258,300,340].map(function(x,i){return f(['#CB6450','#E0AC4C','#5C8A76','#4B7390'][i%4],'M'+(x-7)+' '+(y+10)+'h15l-7 14z')}).join('')},
cup=function(x,y,c){return g(f(c,'M0 0h20v13q0 6-6 6H6q-6 0-6-6z')+ln('M20 4h3q4 0 4 4t-7 5',2.600,c)+ln('M7-4q-3-4 0-8M13-4q-3-4 0-8',1.900,'#C5D3D8'),x,y)},
stone=function(x,y,s){return g(f('#A5B5C1','M0 10q2-12 14-12t16 12z')+f('#8799A8','M12 10q4-8 12-7 6 3 6 7z')+ln('M6 5q3-4 7-4',1.500,W,.6),x,y,s||1)},
reed=function(x,y){return g(ln('M0 0q-2-20 1-38M6 0q2-16 8-30M-6 0q-4-12-8-22',2.200,'#6E8F5B')+f('#8A5F3C','M-1-38h4v-13h-4z')+f('#8A5F3C','M12-30l4-1-1-12-4 1z'),x,y)},
bird=function(x,y,c){return g(f(c||'#4B7390','M0 0c0-7 6-10 11-9 5 0 8 3 8 7l5 4-9 3C8 8 0 7 0 0z')+f('#E0AC4C','M1-3l-6 2 6 2z')+el(K,5,-4,1)+ln('M9 6v5M13 5v5',1.400,'#E0AC4C')+ln('M9-1q4 4 8 1',1.300,W,.6),x,y)},
bfly=function(x,y,c){return g(f(c,'M0 0c5-8 12-6 10 0 4 4-2 8-9 4zM-1 0c-6-7-12-4-9 1-4 4 2 8 9 3z')+ln('M0-3v9M0-3l3-4M0-3l-3-4',1.300,K),x,y)},
fence=function(x,n){for(var s='',i=0;i<n;i++)s+=f('#F1EFE8','M'+(x+i*15)+' 104l4-6 4 6v28h-8z');return s+f('#E3DCCB','M'+(x-4)+' 110h'+(n*15+2)+'v4h-'+(n*15+2)+'zM'+(x-4)+' 121h'+(n*15+2)+'v4h-'+(n*15+2)+'z')},
spark=function(a,c){return a.map(function(p){return f(c||'#F6E3A1','M'+p[0]+' '+(p[1]-6)+'l1.700 4.300 4.300 1.700-4.300 1.700-1.700 4.300-1.700-4.300-4.300-1.700 4.300-1.700z')}).join('')};
var pre={/* 배경 바로 앞, 인물 뒤: [찾을 그림(정규식), 넣을 것] */
b1:[/<g transform="translate\(130 4\)/,fence(-60,5)+fence(18,2)],b2:[/<path fill="#BC8A5A" d="M-100 128/,window2+f('#A97A50','M206 30h70v5h-70z')+f('#F1EFE8','M214 12h12v18h-12z')+f('#4B7390','M230 6h10v24h-10z')+f('#E3A2AE','M244 16h26v14h-26z')],
b4:[/<g transform="translate\(48 48\)/,window2.replace('translate(18 20)','translate(-8 44) scale(.8)')],b5:[/<path fill="#BC8A5A" d="M-100 128/,window2],b6:[/<path fill="#BC8A5A" d="M-100 128/,window2],
c4:[/<path fill="none" stroke="#E0AC4C" stroke-width="4"/,fence(40,15)],d6:[/<g transform="translate\(30 34\)/,bunt(4)+window2.replace('translate(18 20)','translate(-16 46) scale(.8)')],
f2:[/<g transform="translate\(48 30\)/,''],d5:[/<path fill="#E3C489"/,fence(-94,7)],y4:[/<g transform="translate\(36 24\)/,f('#8A654A','M-10 60h46v5h-46z')+f('#CB6450','M-4 44h9v16h-9z')+f('#5C8A76','M8 40h9v20H8z')+f('#E0AC4C','M20 46h12v14H20z')+ln('M250 0v26M270 0v18',2,'#8A654A')+f('#66737F','M240 26h20v14q0 6-10 6t-10-6z')+el('#66737F',270,26,9,9)],
y1:[/<g transform="translate\(62 -14\)/,fence(-60,6)+fence(232,6)]};
var post={
b1:crate(236,138,['#CB6450','#E0AC4C'])+bird(118,130),b2:tag(76,96).replace('scale(1)','scale(.9)')+g(ln('M0 0h14M14 0v5M10 0v4',2.400,'#E0AC4C')+'<circle cx="-5" cy="0" r="5" fill="none" stroke="#E0AC4C" stroke-width="2.600"/>',150,146),
b3:g(f('#F1EFE8','M0 0h40v18H0z')+f('#CB6450','M4 4h32v10H4z')+dots('#F1EFE8',1.500,[[10,9],[16,9],[22,9],[28,9]])+f('#8799A8','M4-8h32v8H4z'),196,128)+cup(254,127,'#5C8A76')+'<g fill="none" stroke="#EAF4F8" stroke-width="1.800"><circle cx="60" cy="92" r="4"/><circle cx="54" cy="78" r="2.600"/><circle cx="62" cy="66" r="2"/></g>',
b4:ln('M178 160q4-14 0-24M250 158q-4-12 2-22',3,'#6E9C86')+'<g fill="none" stroke="#EAF4F8" stroke-width="1.800"><circle cx="176" cy="98" r="3.500"/><circle cx="170" cy="86" r="2.300"/></g>'+cup(130,150,'#CB6450'),
b5:cup(28,140,'#5C8A76')+f('#F1EFE8','M214 146l26-6 6 18-26 6z')+ln('M218 150l24-6M220 156l24-6',1.500,'#CB6450')+dots('#E0AC4C',1.700,[[58,164],[66,168],[210,172]]),
b6:cup(28,140,'#5C8A76')+ln('M106 34q-8-6-14 0M190 26q8-6 14 0M96 52q-8-4-13 2M200 46q8-4 13 2',2,'#8A7260',.7)+dots('#E0AC4C',1.700,[[58,158],[66,164],[224,166]]),
c1:ln('M44 70h24M34 90h30M46 110h16',3.600,W)+g(el(W,0,0,15,13)+el(W,0,-20,10,9.500)+dots(K,1.300,[[-3,-22],[3,-22]])+f('#DE9540','M0-19l9 2-9 1.500z')+f('#CB6450','M-9-13q9 5 18 0l1 4q-10 5-20 0z')+f('#4A3F4C','M-10-28h20v-3h-4v-9H-6v9h-4z')+ln('M-14-4l-10-7M14-4l10-7',2,'#8A654A'),252,140),
c2:g(ln('M0 0v-16',2.300,'#4B7390')+el('#4B7390',-3.500,0,4,3)+ln('M0-16q6 2 6 8',2.300,'#4B7390'),150,40)+g(ln('M0 0v-16M12-3v-16M0-16l12-3',2.300,'#CB6450')+el('#CB6450',-3.500,0,4,3)+el('#CB6450',8.500,-3,4,3),270,34),
c3:'<g fill="none" stroke="#EAF4F8" stroke-width="1.800"><circle cx="110" cy="152" r="4"/><circle cx="122" cy="164" r="2.500"/><circle cx="196" cy="158" r="3"/></g>'+g(f('#E29A5C','M0 0q8-7 17 0-9 7-17 0z')+f('#CC7A45','M16 0l7-5v10z')+el(K,4,-1,1),40,158)+g(f('#E0AC4C','M0 0q8-7 17 0-9 7-17 0z')+f('#C48E2F','M16 0l7-5v10z')+el(K,4,-1,1),246,160),
c4:bird(140,20,'#CB6450')+bfly(150,60,'#E0AC4C')+ln('M92 160q8 4 16 0M190 160q8 4 16 0',2,'#7E9C68'),
c5:'',c6:bird(150,18,'#5C8A76')+ln('M42 66l-6-8M52 62v-9M62 66l6-8',2.400,'#CB6450'),
d1:bird(40,132,'#CB6450')+bfly(262,92,'#E0AC4C')+ln('M106 128q-14 16-20 36M194 128q14 16 20 36',1.800,'#A94E3D',.6),
d2:dots('#D9C59C',4,[[58,148],[48,152],[40,147]],.9)+bird(256,120,'#5C8A76')+g(f('#CB6450','M-14 4q0-18 14-18t14 18z')+ln('M-8-8l4 11M0-14v17M8-8l-4 11',1.300,'#F1EFE8')+ln('M-13 4q13 7 26 0',2,'#8A3E31'),134,20),
d3:stone(36,150)+stone(246,148,.9)+g(f('#4B7390','M0 0h26v16H0z')+ln('M0 0l13 9L26 0',1.600,'#F1EFE8')+f('#8A654A','M11 16h4v22h-4z'),20,112),
d4:g(f('#F1EFE8','M0 0h28v18H0z')+ln('M0 0l14 10L28 0',1.700,'#C9BFA6')+el('#CB6450',14,10,3,3),120,152)+bfly(150,40,'#E3A2AE'),
d5:bird(152,58,'#CB6450')+stone(256,152,.8)+ln('M28 76h-14M30 96H10M28 116H16',3,W)+g(ln('M0 0v28',3,'#8A654A')+f('#BC8A5A','M-2-8h30l7 7-7 7H-2z')+'<text x="4" y="2.500" font-family="stE,sans-serif" font-size="9" font-weight="700" fill="#3A3038">home</text>',134,116),
d6:g(f('#E0AC4C','M0 0h24v18H0z')+f('#CB6450','M10 0h4v18h-4z')+ln('M12 0q-8-9-9-3 1 4 9 3 8-9 9-3-1 4-9 3',2,'#CB6450'),18,150)+spark([[196,46],[262,60],[24,30]]),
f1:g(f('#E29A5C','M0 0q8-7 17 0-9 7-17 0z')+f('#CC7A45','M16 0l7-5v10z')+el(K,4,-1,1),212,166)+g(f('#A97A50','M0 0h26v16H0z')+ln('M0 5h26M0 11h26',1.300,'#8A654A')+dots('#CB6450',4,[[6,-2],[14,-3],[21,-2]]),206,83)+ln('M120 100h60',2,'#A97A50'),
f2:cup(196,146,'#CB6450'),
f3:ln('M94 150l-6-5M206 150l6-5M92 158h-8M208 158h8',2,'#9CCBE0')+g(f('#6FA069','M0 0c0-8 5-10 10-10s10 2 10 10z')+el('#6FA069',5,-10,3.500)+el('#6FA069',15,-10,3.500)+dots(K,1.200,[[5,-10.500],[15,-10.500]])+ln('M6-4q4 3 8 0',1.300,K),226,154),
f4:bird(222,84,'#4B7390')+g(f('#6E9C6A','M0 0c-10-4-10-14-2-18 8 6 8 12 2 18z')+ln('M0 0q-1-8-2-16',1.200,'#48705F'),186,58)+f('#8A654A','M138 146h26v42h-26z')+el('#E0AC4C',158,168,1.800),
f5:g(ln('M0 0v36',3,'#8799A8')+el('#CB6450',0,-4,8,8)+f('#F1EFE8','M-5-6h10v4H-5z'),286,120)+dots('#DDE2E6',6,[[184,4],[166,-4]]),
f6:spark([[66,30],[214,46],[250,16]]),
s4:g(ln('M0 0v-34',3,'#8799A8')+f('#5C8A76','M-14-48h30v15h-30z')+ln('M-8-40h17M4-44l5 4-5 4',1.900,W),276,142),
y1:crate(18,146,['#CB6450','#E0AC4C'])+bird(212,118,'#CB6450'),y2:bfly(150,44,'#E0AC4C')+stone(120,156,.7),y3:bfly(70,80,'#E3A2AE')+stone(30,154,.8)+spark([[222,40]]),y5:g(el('#C9BFA6',0,0,32,5)+el('#CB6450',0,-1,29,4),40,166)+ln('M108 160q8 4 16 0M206 160q8 4 16 0',2,'#8A5F3C'),
y6:g(el('#F1EFE8',0,0,20,4)+f('#F1EFE8','M-13-14h26v13h-26z')+f('#E3A2AE','M-13-14q0-6 13-6t13 6v5q-4 5-7 0-3 5-6 0-3 5-6 0-4 5-7 0z')+ln('M0-20v-8',2,'#4B7390')+f('#EBA23E','M0-34q4 5 0 7-4-2 0-7z'),150,172),
t1:bird(236,82,'#4B7390')+bfly(58,64,'#E0AC4C'),t3:stone(244,164,.7)+stone(20,158,.6)+bird(262,60,'#CB6450'),u1:bird(270,108,'#CB6450'),u2:bfly(150,120,'#E3A2AE')+stone(262,154,.8),
v1:stone(18,152,.6),v2:g(bird(0,0,'#4B7390'),30,120)+ln('M26 92h18M14 110h22',3,W),v3:bfly(40,60,'#E3A2AE')+g(f('#B9623F','M0 0q8-8 16-3-3 8-16 3z')+ln('M0 0q8-1 14-3',1,'#8F4631'),236,146),
x2:bfly(34,70,'#E3A2AE')+bird(270,96,'#5C8A76'),x3:stone(256,154,.7),x6:dots('#E3A2AE',2.200,[[20,120],[280,120],[46,20],[254,18]])
};
/* 이야기에 그대로 넣기 어려운 바닥 무늬는 뺌 */
var strip={crab:[/<path fill="#E9D3A2" d="M4 94[^>]*>/,/<path fill="#F1E3C8" d="M84 92[^>]*>/,/<path fill="none" stroke="#C9A98A"[^>]*>/],frog:[/<path fill="none" stroke="#3F6A45"[^>]*>/],bug:[/<path fill="none" stroke="#7E9C68"[^>]*>/],kite:[/(<ellipse fill="#fff"[^>]*>\s*){3}$/],pan:[/<path fill="none" stroke="#C5D3D8"[^>]*>/],mug:[/<path fill="none" stroke="#C5D3D8"[^>]*>/,/<ellipse fill="#C9BFA6"[^>]*>/],bun:[/<path fill="none" stroke="#C5D3D8"[^>]*>/],home:[/<g fill="#DDE2E6">.*?<\/g>$/]};
/* 앞쪽에 크게 걸친 풀잎(깊이) */
var blade=function(x,y,d){return'<g transform="translate('+x+' '+y+') scale('+d+' 1)">'+el('#7C9E69',-9,0,30,5.500)+f('#6F9560','M-30 0q6-34-6-50 18 14 20 50zM-14 0q8-26 2-44 16 18 12 44zM0 0q8-20 6-34 12 14 6 34zM10 0q6-12 14-18 0 12-6 18z')+ln('M-20 0q4-26-8-42M-6 0q6-20 2-34',1.100,'#8FB17C')+'</g>'};
/* 먼 풍경 */
var FAR={barn:function(x){return g(f('#C98A7C','M0 0h40v24H0z')+f('#A8695C','M-4 0L8-14h24L44 0z')+f('#E9D9C6','M14 8h12v16H14z')+ln('M14 8l12 16M26 8L14 24',1.200,'#C98A7C')+f('#E9D9C6','M16-9h8v6h-8z')+f('#C3B7A6','M50-14h11v38H50z')+f('#A9A093','M50-14q5.500-10 11 0z'),x,102)},
mill:function(x){return g(f('#E4D8C3','M-9 0L-6-32H6L9 0z')+f('#B98578','M-8-31L0-42l8 11z')+f('#A08A72','M-3-8h6v8h-6z')+'<g transform="rotate(20 0 -30)">'+[0,90,180,270].map(function(a){return'<g transform="rotate('+a+' 0 -30)">'+ln('M0-30v-26',1.500,'#A08A72')+f('#F4EDDF','M1-54h7v20H1z')+ln('M1-47h7M1-41h7',.800,'#C9BBA3')+'</g>'}).join('')+el('#A08A72',0,-30,2.200)+'</g>',x,122)},
town:function(x){return g([[0,14,'#D9B3A6','#B98578'],[16,20,'#E4D3B4','#A98A6C'],[32,13,'#C4CFD0','#8496A0'],[47,17,'#E0C6B8','#B47F72']].map(function(h){return f(h[2],'M'+h[0]+' 0v-'+h[1]+'h14v'+h[1]+'z')+f(h[3],'M'+(h[0]-2)+'-'+h[1]+'l9-9 9 9z')+f('#F6EFDF','M'+(h[0]+3)+'-'+(h[1]-4)+'h3v4h-3zM'+(h[0]+8)+'-'+(h[1]-4)+'h3v4h-3z')}).join('')+f('#D8CDBB','M66 0v-26h9V0z')+f('#8496A0','M64-26l6.500-14 6.500 14z'),x,122)},
peak:function(x){return g(f('#A9BCC4','M0 0L34-58 58-20 74-42 104 0z')+f('#F2F6F7','M34-58l-11 19q6 5 11 0 5 5 13 1zM74-42l-7 9q4 4 7 0 4 3 9 0z')+f('#93A9B3','M34-58l24 38-6 20H40z',.5),x,118)},
castle:function(x){return g(f('#C9C2CE','M0 0v-30h8v5h6v-5h8v5h6v-5h8V0z')+f('#B7AFBE','M-10 0v-42h12V0zM34 0v-42h12V0z')+f('#B9808C','M-12-42l8-17 8 17zM32-42l8-17 8 17z')+f('#8F8798','M13 0v-11q5-7 10 0V0z')+ln('M-4-59v-6M40-59v-6',1.200,'#8F8798')+f('#CB6450','M-4-65l7 2.500-7 2.500zM40-65l7 2.500-7 2.500z'),x,120)}},
FARS={t1:'barn 206',v1:'barn 220',t3:'barn 180',d3:'barn 6',v3:'mill 44',u2:'mill 196',d4:'mill 8',y2:'peak 108',y3:'peak 196',y1:'peak -6',u1:'peak 180',c4:'peak 100',c6:'peak 56',d5:'peak 24',f5:'peak 60',x2:'town 196',x3:'town 190',b1:'town 24',d2:'town 188',f4:'town 212',s4:'town 206',d1:'castle 236'};
/* 물건을 쥔 팔(소매 없는 동물 팔 = 몸 색, 끝은 손발 색) */
var arm=function(d,c,e,x,y,w){return ln(d,w||11,c)+el(e,x,y,(w||11)*.6)+ln(d,1.200,'#FFFFFE',.25)},ARMS={
f2:arm('M134 114q26 24 50 10','#EDE4D3','#C9BBA3',187,121,13),
f1:arm('M140 72q-26 6-46 24','#EDE4D3','#C9BBA3',92,98,10),
f3:ln('M188 60v64q0 8-7 8t-7-7',3.600,'#8A654A')+arm('M168 118q8 4 18-6','#EDE4D3','#C9BBA3',188,108,10),
d4:arm('M126 112q22 14 46 0','#98775F','#7A5B4B',175,110,13),
d2:arm('M146 80q12 10 24 2','#98775F','#7A5B4B',172,81,9),
d1:arm('M134 118q-16 14-10 28','#98775F','#7A5B4B',125,148,12)+arm('M166 118q16 14 10 28','#98775F','#7A5B4B',175,148,12),
u3:arm('M146 142q14-20 34-22','#EADAC0','#F7EEDD',183,120,14),
b1:arm('M98 122q14-4 18-20','#F1E9D8','#E6DCC6',117,100,10),
c2:'',b4:arm('M124 124q16-2 22-16','#F1E9D8','#E6DCC6',147,106,10),
f5:arm('M54 102q-12 6-14 14','#5B4B52','#4A3C43',40,117,8)+arm('M86 102q12 6 14 14','#5B4B52','#4A3C43',100,117,8)};
window.FIN=function(){var k,s,D={};
 for(k in RAW){var d=ART[k];if(d===RAW[k]||RAW[k].length<120)continue;(strip[k]||[]).forEach(function(r){d=d.replace(r,'')});D[k]=d}
 /* 노새·염소는 낱말 그림이 줄어든 판이라 거꾸로 풀어 무늬만 얹음 */
 var inner=function(k){var m=RAW[k].match(/^<g transform="translate\((\S+) (\S+)\) scale\((\S+)\)">([\s\S]*)<\/g>$/),x=ART[k].slice(RAW[k].length);return m&&[m[4],m[4]+'<g transform="scale('+(1/m[3]).toFixed(4)+') translate('+(-m[1])+' '+(-m[2])+')">'+x+'</g>']};
 var ks=Object.keys(D).sort(function(a,b){return RAW[b].length-RAW[a].length}),extra=['mule','goat'].map(inner).filter(Boolean);
 for(var c in SCENE){s=SCENE[c];
  if(post[c])s+=post[c];
  if(ARMS[c])s+=ARMS[c];if(FARS[c]){var q=FARS[c].split(' ');s=s.replace('<!--far-->',FAR[q[0]](+q[1]))}
  if(/^<path fill="#D3E2E1" d="M-100-90h500v236/.test(s)&&!/^(s4|t3|f5)$/.test(c))s+=blade(-2,184,1)+blade(302,186,-1);
  if(pre[c]&&pre[c][0].test(s))s=s.replace(pre[c][0],function(m){return pre[c][1]+m});
  extra.forEach(function(e){s=s.split(e[0]).join('<g class="ch">'+e[1]+'</g>')});
  /* 겹쳐 바뀌지 않게 표를 남겼다가 한꺼번에 */
  ks.forEach(function(k,i){if(k!=='mule'&&k!=='goat')s=s.split(RAW[k]).join('\u0001'+i+'\u0002')});s=s.replace(/\u0001(\d+)\u0002/g,function(m,i){return'<g class="ch">'+D[ks[+i]]+'</g>'});
  SCENE[c]=s}
 /* 눈빛 */
 var shine=function(t){return t.replace(/<ellipse(?=[^>]*rx="(2\.300|2\.3|1\.700|1\.600)" ry="(2\.900|2\.9|2\.200|2\.100)")[^>]*>/g,function(m){var x=+m.match(/cx="([^"]+)"/)[1],y=+m.match(/cy="([^"]+)"/)[1],b=/rx="2/.test(m);return m+'<circle cx="'+(x-(b?.7:.5)).toFixed(2)+'" cy="'+(y-(b?1.1:.8)).toFixed(2)+'" r="'+(b?.9:.62)+'" fill="#FFFFFE"/>'})};
 for(k in ART)ART[k]=shine(ART[k]);for(k in SCENE)SCENE[k]=shine(SCENE[k])};
/* 넓은 바탕의 빛: 하늘은 아래가 밝고, 들·바닥은 아래가 짙음 */
window.WIDE={'#D3E2E1':['#B9D3DC','#E9F0E9'],'#A3BB8B':['#B4C99A','#86A06E'],'#EADCC4':['#F0E5D0','#E2D0B2'],'#C9A98A':['#D3B596','#B08D6C'],'#74A9C4':['#86BAD2','#4F86A6'],'#C9D8E4':['#B4CADB','#E4ECF2'],'#F4F7F8':['#FCFDFD','#D5E0E8'],'#2F3D5E':['#1F2A47','#4A5A80'],'#48705F':['#527C69','#2F4F43'],'#D9B98C':['#E2C69C','#CBA678'],'#A97A50':['#B5865B','#8A5F3C'],'#BC8A5A':['#C79768','#9C6F44'],'#A9BAC4':['#8FA3B0','#C6D2D8'],'#87A274':['#93AE80','#6B875A'],'#E9D3A2':['#EFDDB2','#D6BA82'],'#8799A8':['#93A5B3','#70828F'],'#8A5F3C':['#966945','#6B472B'],'#E3C489':['#EACF9A','#CFAD6E'],'#F6EEDD':['#FBF6EA','#E6DAC2']};
/* 첫 화면 거리: 달·별·먼 지붕·가로등·나무 */
window.STREET=function(){for(var s='',i=0;i<90;i++){var x=(i*137.500)%1200,y=(i*61.300)%250;if((x>215&&x<930&&y<262)||(y<48&&(x<330||x>860)))continue;s+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(i%5?1.300:2.200)+'" fill="#FFF3CF" opacity="'+(i%3?.55:.9)+'"/>'}
 s+='<g class="moon"><circle cx="990" cy="96" r="58" fill="#FFF3CF" opacity=".08"/><circle cx="990" cy="96" r="34" fill="#F6E3A1"/><circle cx="978" cy="88" r="6" fill="#E3CB82"/><circle cx="998" cy="106" r="8" fill="#E3CB82"/><circle cx="1002" cy="82" r="4" fill="#E3CB82"/></g>';
 s+='<g fill="#fff" opacity=".09"><ellipse cx="150" cy="96" rx="92" ry="15"/><ellipse cx="190" cy="82" rx="46" ry="17"/><ellipse cx="960" cy="150" rx="104" ry="14"/><ellipse cx="920" cy="138" rx="44" ry="15"/></g><path fill="#000" opacity=".16" d="M0 372q150-70 300-22t300-14 300 10 300-16v170H0z"/>';
 var far='',w='';for(i=0;i<20;i++){var X=i*62-10,h=70+(i*47)%62,Y=500-h;far+='M'+X+' 500V'+Y+(i%3===0?'l26-24 26 24':i%3===1?'h10v-14h10v14h32':'q26-30 52 0')+'V500z';for(var j=0;j<3;j++)if((i*3+j)%4!==1)w+='<path d="M'+(X+10+j%2*20)+' '+(Y+14+(j>>1)*24)+'h11v13h-11z"/>'}
 s+='<path fill="#000" opacity=".27" d="'+far+'"/><g fill="#FFD27A" opacity=".42">'+w+'</g>';
 var lamp=function(x){return'<g class="lampp" transform="translate('+x+' 500)"><circle cx="0" cy="-150" r="44" fill="#FFD27A" opacity=".13"/><circle cx="0" cy="-150" r="22" fill="#FFD27A" opacity=".2"/><path fill="#0E1226" d="M-3-134h6V0h-6zM-9-6H9v6H-9zM-6-138H6v5H-6z"/><path fill="#FFE3A3" d="M-9-162H9l-3 24H-6z"/><path fill="#0E1226" d="M-12-162h24l-9-10H-3zM-2-178h4v7h-4z"/></g>'},
 tree=function(x,k){return'<g transform="translate('+x+' 500) scale('+k+')"><path fill="#1B1420" d="M-5-40h10V0H-5z"/><g fill="#1D3B36"><circle cx="0" cy="-86" r="38"/><circle cx="-26" cy="-60" r="28"/><circle cx="27" cy="-62" r="27"/></g><g fill="#2E564B"><circle cx="-8" cy="-94" r="24"/><circle cx="-30" cy="-66" r="15"/><circle cx="20" cy="-72" r="15"/></g></g>'},
 bush=function(x){return'<g transform="translate('+x+' 500)"><g fill="#1D3B36"><ellipse cx="0" cy="-10" rx="26" ry="16"/><ellipse cx="24" cy="-7" rx="19" ry="12"/></g><g fill="#F0B9B0"><circle cx="-10" cy="-15" r="3"/><circle cx="6" cy="-19" r="3"/><circle cx="24" cy="-13" r="3"/></g></g>'};
 return'<svg class="street" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+s+tree(48,1.150)+tree(1150,1.200)+bush(116)+bush(1064)+lamp(168)+lamp(1032)+'</svg>'};
})();
