// 표준 입력의 {"키":"장면 글"}을 창체 자료실 그림 틀(_build/changche/art)로 그려 SVG로 돌려줍니다. 장면 문법은 그 폴더 README.md
const R=__dirname+'/../../../_build/changche/art/';for(const f of ['core','bg','props','props2'])require(R+f+'.js');
require(__dirname+'/../../../_build/subjbook/props5.js'); // 사회 소품(고인돌·성문·청자 등)
{const {PROP,h}=CCART,{p,l,r,c,e}=h,I='stroke="#2B3442" stroke-width="2" stroke-linejoin="round"',D=(n,f,b,y,s)=>PROP[n]={f,b,y,s:s||1};
D('tugrope',()=>l('M-240 -4Q0 8 240 -4','#8A6A3A',17)+l('M-240 -4Q0 8 240 -4','#D9B36C',13)+Array.from({length:30},(_,i)=>l(`M${-232+i*16} -9l7 13`,'#A98243',2)).join(''),[480,24],196);  // 굵은 줄
D('gim',()=>[-18,0,18].map((x,i)=>r(x-34,-58+i*7,68,52,3,['#1F3B34','#27493F','#305A4C'][i],I)).join('')+l('M-10 -34h46M-10 -22h46M-10 -10h46','#47776A',2),[110,70],232);  // 김
D('garlic',()=>[-34,0,34].map(x=>p(`M${x} -44Q${x+4} -34 ${x+18} -20Q${x+22} 0 ${x} 0Q${x-22} 0 ${x-18} -20Q${x-4} -34 ${x} -44z`,'#FBF6EC',I)+l(`M${x-7} -3Q${x-10} -18 ${x} -32M${x+7} -3Q${x+10} -18 ${x} -32`,'#CDBFA8',2)).join(''),[110,50],232);  // 마늘
D('bamboo',()=>[-26,0,26].map((x,i)=>r(x-7,-150+i*8,14,150-i*8,3,'#7DB561',I)+[40,80,115].map(y=>l(`M${x-7} ${-y}h14`,'#4C7F38',3)).join('')+p(`M${x+7} ${-112+i*8}q20 -16 34 -6q-14 14 -34 6z`,'#5E9A45',I)).join(''),[110,150],236);  // 대나무
D('mudtub',()=>e(0,0,70,16,'#8C9AA3',I)+e(0,-4,58,11,'#7A7F80')+c(-22,-10,6,'#A7AEB0')+c(14,-9,8,'#A7AEB0'),[140,32],230);}  // 머드
const q=JSON.parse(require('fs').readFileSync(0,'utf8')),o={};CCART.look=q.look||0;
for(const k in q.p)o[k]=CCART.svg(q.p[k],{strict:true});process.stdout.write(JSON.stringify(o));
