/* 한 조각 그림 · 비출 그림 · 조각 본 인쇄. 그림은 [길, 칠, 선, 선 굵기] 목록이라 입체(캔버스)와 평면(SVG)이 같은 그림을 씀 */
const GL=(function(){
 const ci=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+-2*r+' 0z',ln='#7A4A28';
 const sec=(r,a)=>{a=(a==null?30:a)*Math.PI/180;const x=(r*Math.sin(a)).toFixed(2),y=(r*Math.cos(a)).toFixed(2);return'M0 0L-'+x+' '+y+'A'+r+' '+r+' 0 0 0 '+x+' '+y+'z'};
 const leaf=(x,y,a,s)=>{const c=Math.cos(a),n=Math.sin(a),q=(u,v)=>(x+(u*c-v*n)*s).toFixed(1)+' '+(y+(u*n+v*c)*s).toFixed(1);return'M'+q(-9,0)+'Q'+q(0,-8)+' '+q(9,0)+'Q'+q(0,8)+' '+q(-9,0)+'z'};
 /* 한 조각: 뾰족한 끝 (0,0), 반지름 100, 아래쪽으로 60° */
 const ART={
  pizza:[[sec(100),'#D39A56'],[sec(91),'#D86B3E'],[sec(88),'#F6D27A'],[ci(-17,63,11.5),'#CF4F3C','#9E3424',1.6],[ci(21,72,11.5),'#CF4F3C','#9E3424',1.6],[ci(3,36,9.5),'#CF4F3C','#9E3424',1.6],[ci(-20,60,1.6)+ci(-14,67,1.6)+ci(18,69,1.6)+ci(24,76,1.6)+ci(1,34,1.6),'#9E3424'],[leaf(1,57,.7,.95),'#5E9A52','#3E6E38',1.4],[leaf(-31,79,-.5,.8),'#5E9A52','#3E6E38',1.4],[ci(4,81,4.6),'none','#3F3F46',4]],
  melon:[[sec(100),'#3F7F4C'],[sec(93),'#E9EFC4'],[sec(87),'#E66A5E'],[[[0,42,0],[-13,60,.2],[14,56,-.2],[1,74,0],[-28,76,.35],[27,74,-.35]].map(q=>'M'+q[0]+' '+(q[1]-6)+'q5 8 0 11q-5 -3 0 -11z').join(''),'#3A2B2B']],
  flower:[[sec(100),'#F3EEDC'],['M0 0L-50 86.6Q-30 78 -14 46zM0 0L50 86.6Q30 78 14 46z','#7FAE72','#4F7F4C',1.6],['M0 0C-34 36 -34 72 0 97C34 72 34 36 0 0z','#E78BA0','#B4546E',2],['M0 30V84M-6 34Q-14 54 -10 74M6 34Q14 54 10 74','none','#B4546E',1.6],[sec(24),'#F0BE4A','#B98420',1.6]]};
 /* 비출 그림 130×60 */
 const PIC={
  boat:[['M0 0H130V60H0z','#8FD0EA'],[ci(20,14,8),'#FFE27A'],['M0 42Q16 37 32 42T65 42T98 42T130 42V60H0z','#2F78B4'],['M44 38H92L83 50H53z','#C9603A'],['M67 6V38','none','#5B3A20',2.4],['M70 8L90 34H70z','#FFFFFF'],['M64 12L48 34H64z','#FFD9C4'],['M67 6H80L76 9.500L80 13H67z','#E04B3F']],
  moon:[['M0 0H130V60H0z','#24407C'],['M38 8a19 19 0 1 0 14 32a16 16 0 0 1 -14 -32z','#FFE68A'],[[[74,12,4],[98,20,5],[114,9,3],[88,33,3]].map(q=>{let d='';for(let i=0;i<10;i++){const r=i%2?q[2]*.45:q[2]*1.25,a=i*.6283-1.5708;d+=(i?'L':'M')+(q[0]+Math.cos(a)*r).toFixed(1)+' '+(q[1]+Math.sin(a)*r).toFixed(1)}return d+'z'}).join(''),'#FFF6CC'],['M0 60V50Q24 42 48 50T100 47T130 50V60z','#4E8A6A'],['M96 50V36L106 28L116 36V50z','#F0A45A'],['M103 42h6v8h-6z','#7A3E22']],
  fish:[['M0 0H130V60H0z','#5FC3D3'],['M34 30Q58 4 88 30Q58 56 34 30z','#FF9A4A','#C9602A',1.6],['M84 30L108 14Q100 30 108 46z','#FFC04D','#C9602A',1.6],['M56 14Q64 30 56 46','none','#FFFFFF',4],[ci(47,26,3),'#26313D'],[ci(22,20,3)+ci(17,11,2.2)+ci(24,5,1.6),'#E9FBFF'],['M112 60Q106 50 113 42Q119 34 113 26M122 60Q117 52 123 44','none','#2F8A63',3.4]]};
 const svg=L=>L.map(q=>'<path d="'+q[0]+'" fill="'+q[1]+'"'+(q[2]?' stroke="'+q[2]+'" stroke-width="'+q[3]+'" stroke-linecap="round" stroke-linejoin="round"':'')+'/>').join('');
 const put=(x,L)=>L.forEach(q=>{const d=new Path2D(q[0]);if(q[1]!=='none'){x.fillStyle=q[1];x.fill(d)}if(q[2]){x.strokeStyle=q[2];x.lineWidth=q[3];x.lineCap=x.lineJoin='round';x.stroke(d)}});
 let n=0;
 /* 거울 사이 th(도)일 때 보이는 모습(위에서 본 판): 진짜 칸과 거울 속 칸을 차례로 뒤집어 이어 붙임. 보는 쪽 맞은편에서 끊김 */
 function tiles(art,th,off){const id='gl'+(++n),h=th/2,R=130;let b='<defs><clipPath id="'+id+'s"><path d="'+sec(100)+'"/></clipPath><clipPath id="'+id+'w"><path d="'+wedge(-h,h,R)+'"/></clipPath><g id="'+id+'"><g clip-path="url(#'+id+'w)"><g transform="translate(0 '+(off||0)+')"><g clip-path="url(#'+id+'s)">'+svg(ART[art])+'</g><path d="'+sec(100)+'" fill="none" stroke="'+ln+'" stroke-width="1.800" stroke-linejoin="round"/></g></g></g></defs>';
  const out=[];for(let k=-9;k<=9;k++){if(!k)continue;const lo=Math.max(-180,k*th-h),hi=Math.min(180,k*th+h);if(hi-lo<.05)continue;const c=id+'c'+(k+9);b+='<clipPath id="'+c+'"><path d="'+wedge(lo,hi,R)+'"/></clipPath>';out.push('<g clip-path="url(#'+c+')"><use href="#'+id+'" transform="rotate('+-k*th+')'+(k%2?' scale(-1 1)':'')+'"/></g>')}
  return{defs:b,img:out.join(''),real:'<use href="#'+id+'"/>'}}
 /* 각은 아래쪽(+y)이 0, 오른쪽이 + */
 function wedge(a,b,R){const m=Math.max(2,Math.ceil((b-a)/20));let d='M0 0';for(let i=0;i<=m;i++){const t=(a+(b-a)*i/m)*Math.PI/180;d+='L'+(R*Math.sin(t)).toFixed(2)+' '+(R*Math.cos(t)).toFixed(2)}return d+'z'}
 function form(art){const S=(x,y,b)=>'<g transform="translate('+x+' '+y+') scale(.8)">'+b+'</g>',o='<path d="'+sec(100)+'" fill="none" stroke="#1B2230" stroke-width=".8" stroke-linejoin="round"/>',thin=ART[art].map(q=>[q[0],'none','#A79A86',.6]);
  PR.out('<header><div><small>실제 크기 본</small><h1>한 조각 본</h1></div><p>여섯 조각이 모이면 꼭 <b>한 판</b>이 되는 크기예요. 바로 칠하거나, 오려서 도화지에 대고 그려요.</p></header><svg viewBox="0 0 186 196" role="img" aria-label="한 조각 본">'+S(48,8,svg(thin)+o)+S(138,8,o)+S(48,106,o)+S(138,106,o)+'<text x="48" y="96">밑그림이 있는 본</text><text x="138" y="96">내 그림을 그리는 본</text><path d="M68 191H118M68 191v-3M118 191v-3" fill="none" stroke="#1B2230" stroke-width=".5"/><text x="93" y="187.500">5 cm</text></svg><div class="pr-rf"><p>자로 재어 5 cm가 맞는지 봐요. 인쇄 창의 배율은 <b>100 %(실제 크기)</b>로 해요.</p><p>뾰족한 끝에 두 거울이 만나는 곳을 맞춰요. 가위를 쓸 때 다치지 않게 조심해요.</p></div><p class="pr-src">조각의 크기와 본은 이 자료에서 정한 것이에요.</p><p class="pr-made">'+WORK.made+'</p>','pr-fm')}
 function tell(k,v){const e=$('#glTell'),t=k==='ang'?angTell(v):disTell(v),ok=/요!/.test(t);e.classList.toggle('ok',ok);const s=$('span',e);if(s.textContent!==t)s.textContent=t}
 /* 간이 프로젝터 셈(cm): 렌즈와 화면 사이 15, 도화지가 30일 때 또렷한 렌즈, 렌즈 지름 5 */
 const F=10,DO=15,DI=30,AP=5;const proj=D=>({m:D/DO,blur:AP*Math.abs(D-DI)/DI});
 return{ART,PIC,sec,svg,put,tiles,wedge,form,tell,proj,DO,DI,AP,F}})();
