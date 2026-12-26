/* 4~6학년 사회의 예전 사람(창체 core.js)에게 맞춘 '사람이 든' 소품.
   교과 책 props5.js의 말·가마·자전거·그네·수영은 새 사람(cute.js)의 자세(reinup·ride·carry·rope)를 써서 여기서는 그릴 수 없음.
   props5.js 뒤에 부르고, base에는 props5.js를 읽기 전에 담아 둔 창체 소품을 넘길 것. */
module.exports=base=>{const {PROP,h}=CCART,{r,c,e,p,l,g,shade,INK,person}=h,rd='#E2574C',yl='#F6C445',br='#9A6B45';
const D=(n,f,b,y,s)=>{PROP[n]={f,b,y,s}},st=(k=INK,w=2)=>`stroke="${k}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const roof=(w,y,k='#4A5568',H=26)=>p(`M${-w} ${y}Q${-w*.8} ${y-6} ${-w*.62} ${y-H}H${w*.62}Q${w*.8} ${y-6} ${w} ${y}Q0 ${y-10} ${-w} ${y}z`,k,st())+l(`M${-w*.62} ${y-H}H${w*.62}`,shade(k,30),5);
const HS=(k='#A8703F')=>[-34,-20,22,36].map((x,i)=>l(`M${x} -36L${x+(i%2?10:-8)} -2`,shade(k,-20),9)).join('')+e(0,-46,46,20,k,st())+p('M30 -54L52 -96Q62 -106 74 -96L94 -80Q92 -70 80 -72L70 -76L52 -40z',k,st())+l('M34 -58L56 -100','#4A3A30',9)+c(74,-88,2.6,INK)+l('M-46 -52q-16 6 -14 30','#4A3A30',8);
D('horser',v=>HS()+g(-2,-26,.78,person('dad',(v==='war'?'pointup/talk':'hold/smile')+'+hanbok'))+r(-24,-62,44,16,6,rd,st())+(v==='war'?g(-3,-126,.86,p('M-22 0Q-22 -26 0 -28T22 0z','#6A7787',st())+l('M0 -28v-12',rd,4)):g(-2,-128,.86,e(0,0,34,6,INK)+r(-13,-20,26,20,3,INK))),[170,160],236,1.25);
D('palanq',()=>[-104,104].map(x=>g(x,0,1,person('dad','hold/smile+hanbok'))).join('')+l('M-134 -46H134',br,7)+r(-42,-92,84,66,2,rd,st())+roof(56,-90,'#6F4630',20)+r(-24,-80,48,40,1,'#F7EFDC',st())+l('M0 -80v40M-24 -60h48',br,2)+l('M-42 -34H42',yl,4),[290,150],236,1.08);
for(const k in base)PROP[k]=base[k]};
