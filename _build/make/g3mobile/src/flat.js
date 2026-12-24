/* 모빌 평면 그림(판 800×400) — 자리와 기울기는 own.js(MOB)와 같음 */
const FL=(function(){const{f,at,lb,arrow,sci,box}=FK;const YA='#A9473D',BR='#7FA598',WD='#D9B27C',LN='#5B4632';let ID='A',pid='';
 const icon=(i,k)=>'<g transform="scale('+f(k,3)+')">'+MOB.ART[i].map(q=>'<path d="'+q[0]+'" fill="'+(q[1]||'none')+'"'+(q[2]?' stroke="'+q[2]+'" stroke-width="'+q[3]+'" stroke-linecap="round" stroke-linejoin="round"':'')+'/>').join('')+'</g>';
 const face=(q,w)=>{const W=MOB.words(ID)[q];if(!W.t)return icon(W.i,w*.0066);const L=MOB.wrap(W.t),m=Math.max(3,...L.map(t=>t.length)),z=Math.min(w*.27,w*.74/m);return L.map((t,i)=>'<text y="'+f((i-(L.length-1)/2)*z*1.12+z*.36)+'" text-anchor="middle" font-size="'+f(z)+'" font-weight="800" fill="#2F3A46" font-family="inherit">'+esc(t)+'</text>').join('')};
 const card=(c,k,x)=>{const P=MOB.pts(c.k,c.s*k,60).map(q=>f(q[0])+' '+f(-q[1]));return '<path d="M'+P.join('L')+'z" fill="'+MOB.HUE[c.q]+'" stroke="'+LN+'" stroke-opacity=".55" stroke-width="2"/>'+face(c.q,c.s*k)+(x||'')};
 const tapeP=(y,k)=>'<rect x="'+f(-.8*k)+'" y="'+f(y-.6*k)+'" width="'+f(1.6*k)+'" height="'+f(1.5*k)+'" fill="#fff" fill-opacity=".65" stroke="#A8946F" stroke-width="1"/>';
 const clip=(x,y,k)=>'<path d="M'+f(x-.45*k)+' '+f(y)+'v'+f(1.8*k)+'a'+f(.45*k)+' '+f(.45*k)+' 0 0 0 '+f(.9*k)+' 0v'+f(-2.3*k)+'a'+f(.3*k)+' '+f(.3*k)+' 0 0 0 '+f(-.6*k)+' 0v'+f(1.9*k)+'" fill="none" stroke="#6E7A84" stroke-width="2.6" stroke-linecap="round"/>';
 /* 모빌: (0,0)=받침점, k = 1 cm의 크기 */
 function mob(s,k,o){o=o||{};const c=Math.cos(s.th),n=Math.sin(s.th),pt=(x,y)=>[(x*c+y*n)*k,(x*n-y*c)*k];   /* y는 위쪽이 + */
  const up=o.up||4,a=pt(-15,-.8),b=pt(15,-.8),B=o.base==null?25:o.base;
  let h=o.nost?'':'<path d="M0 '+f(-up*k)+'V'+f(B*k)+'" stroke="'+WD+'" stroke-width="'+f(1.3*k)+'" stroke-linecap="round"/><ellipse cx="0" cy="'+f(B*k)+'" rx="'+f(6*k)+'" ry="'+f(1.1*k)+'" fill="'+WD+'" stroke="'+LN+'" stroke-opacity=".4" stroke-width="1.5"/>';
  h+='<path d="M0 '+f(-up*k)+'V0" stroke="'+YA+'" stroke-width="'+f(.45*k+1)+'"/>';
  h+='<path d="M'+a.map(v=>f(v)).join(' ')+'L'+b.map(v=>f(v)).join(' ')+'" stroke="'+LN+'" stroke-opacity=".55" stroke-width="'+f(1.15*k+3)+'"/><path d="M'+a.map(v=>f(v)).join(' ')+'L'+b.map(v=>f(v)).join(' ')+'" stroke="'+BR+'" stroke-width="'+f(1.15*k)+'"/>';
  h+='<circle r="'+f(.75*k)+'" cy="'+f(.35*k)+'" fill="'+YA+'"/>';
  s.L.forEach(q=>{const t=pt(q.x,-1.6),u=pt(q.x,-.2),T=MOB.top(q.k,q.s)*k,y=t[1]+q.y*k+T;h+='<path d="M'+f(u[0])+' '+f(u[1])+'L'+f(t[0])+' '+f(t[1])+'V'+f(y-T+.6*k)+'" fill="none" stroke="'+YA+'" stroke-width="'+f(.45*k+1)+'" stroke-linejoin="round"/>'+at(t[0],y,card(q,k,tapeP(-T+.6*k,k)))});
  if(s.clip!=null&&s.L[1]){const q=s.L[1],t=pt(q.x,-1.6),T=MOB.top(q.k,q.s)*k;h+=clip(t[0]+2.2*k,t[1]+q.y*k+T*1.72,k)}
  return h}
 const straw=(w,h)=>'<rect x="'+-w/2+'" y="'+-h/2+'" width="'+w+'" height="'+h+'" rx="3" fill="'+BR+'" stroke="'+LN+'" stroke-opacity=".5" stroke-width="1.500"/><path d="M'+(-w/2+4)+' '+f(-h*.18)+'H'+(w/2-4)+'" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>';
 const it={paper:()=>'<g stroke="#A8946F" stroke-width="2"><rect x="-38" y="-30" width="78" height="56" fill="#F3EEE2"/><rect x="-42" y="-26" width="78" height="56" fill="#FFFEFA"/></g>',
  draw:()=>['#B9574B','#5E93A8','#D9A441'].map((c,i)=>at(-22+i*22,0,'<path d="M-6 30V-18L0 -34L6 -18V30z" fill="'+c+'" stroke="'+LN+'" stroke-opacity=".5" stroke-width="1.500"/><path d="M-6 -18L0 -34L6 -18z" fill="#EBD3AC"/><path d="M-2.200 -28L0 -34L2.200 -28z" fill="'+c+'"/>')).join(''),
  sci:()=>at(0,4,sci(0,0,-14,.54)),bar:()=>[-14,2,18].map((y,i)=>at(i*3-3,y,straw(92,10))).join(''),
  yarn:()=>'<circle r="29" fill="'+YA+'"/><g fill="none" stroke="#D08377" stroke-width="2.500"><path d="M-26 -10Q0 -34 26 -12M-28 0Q0 -24 28 -2M-27 10Q0 -12 28 8M-14 -25Q-26 4 -8 27M2 -29Q-12 2 6 28M16 -24Q4 4 18 22"/></g><path d="M20 22Q40 34 52 20" fill="none" stroke="'+YA+'" stroke-width="4"/>',
  tape:()=>'<path d="M-30 24Q-44 22 -40 4Q-34 -26 -2 -26Q28 -26 32 4L46 10V24z" fill="#5E7F86" stroke="'+LN+'" stroke-opacity=".5" stroke-width="2"/><circle cx="-4" cy="0" r="19" fill="#EADFC6" stroke="#A8946F" stroke-width="2"/><circle cx="-4" cy="0" r="9" fill="#5E7F86"/>',
  clip:()=>clip(0,-16,14)};
 function scene(s,o){o=o||{};FK.big(o.bare);ID=s.id||(typeof DB!=='undefined'&&DB.cur)||'A';let b='';const bare=o.bare,z=(x,y,c)=>at(x,y,c),desk='<path d="M20 372h760" stroke="#A8845A" stroke-width="3" stroke-linecap="round" opacity=".5"/>';
  const sheetP=(x,y,w,h,c)=>'<rect x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#FFFEFA" stroke="#A8946F" stroke-width="2"/>'+(c||'');
  const plan=(d,x,y,k)=>{if(d==='own')return'';if(d!=='two')return z(x,y,mob(MOB.done(d==='B'?'B':'A'),k,{nost:1,up:3}));const S=MOB.done('A');return z(x,y,mob({th:0,L:[]},k*.86,{nost:1,up:2.5}))+z(x+70,y+2+k*4,'<path d="M0 0V'+f(-k*3)+'" stroke="'+YA+'" stroke-width="4"/>'+mob(MOB.done('A'),k*.62,{nost:1,up:1}))+z(x-k*11,y+k,'<path d="M0 0V'+f(k*7)+'" stroke="'+YA+'" stroke-width="4"/>'+at(0,f(k*11),card({k:'sq',s:8.8,q:2},k)))};
  const big=m=>{b+=desk+z(400,114,mob(m,10,{base:25.8}))};
  const two=(m0,m1,n0,n1)=>{b+=desk+z(205,80,mob(m0,8.2,{base:35.6}))+z(595,80,mob(m1,8.2,{base:35.6}))+(bare?'':lb(80,364,n0,21)+lb(470,364,n1,21))};
  const K={pick(){const h=(id,x,n,c)=>'<g data-a="pl" data-v="'+id+'" role="button" tabindex="0" aria-label="'+n+' 고르기" style="cursor:pointer"><rect x="'+(x-128)+'" y="14" width="256" height="376" rx="14" fill="'+(s.id===id?'#E6F2EC':'transparent')+'"/>'+c+lb(x,382,n,21)+'</g>';ID='A';const a=z(140,64,mob(MOB.done('A'),7.4,{base:36}));ID='B';const c=z(405,64,mob(MOB.done('B'),7.4,{base:36}));b+=h('A',140,'양쪽에 한 개씩',a)+h('B',405,'양쪽에 두 개씩',c)+h('C',665,'우리 생각대로',sheetP(665,130,200,150)+'<g transform="translate(690 240) rotate(-36)"><path d="M0 -6H110V6H0L-18 0z" fill="#E9B53B" stroke="#8A6636" stroke-width="2"/><path d="M-18 0L-6 -4V4z" fill="#2B2B2B"/></g>')},
   cards(){const L=ID==='B'?MOB.SET.B:MOB.SET.A,four=ID!=='A';(four?[0,1,2,3]:[0,1]).forEach((q,i,a)=>{const c=(four?MOB.SET.B:MOB.SET.A)[q],n=a.length;b+=z(400+(i-(n-1)/2)*(four?186:270),195,card(c,four?23:26))})},
   draw(){b+=sheetP(400,16,560,368,plan(s.d,s.d==='two'?390:400,s.d==='two'?64:70,s.d==='two'?12:12))},
   kit(){KITL.forEach((q,i)=>{const x=400+(i%4-(i<4?1.5:.5))*190,y=88+(i>>2)*186;b+=z(x,y,'<g transform="scale(1.35)">'+it[q[0]]()+'</g>')+lb(f(x),y+78,q[1],20)})},
   cut(){const B=ID==='B',L=B?MOB.SET.B:MOB.SET.A;b+=sheetP(380,20,B?560:520,360);L.forEach((c,i)=>{const n=L.length,x=B?380+(i%2?1:-1)*132:380+(i?122:-122),y=B?(i<2?108:290):200;b+='<g>'+z(x,y,card(c,B?22:23))+'</g>'});b+=sci(B?690:690,B?250:240,-50,1.15)},
   tie(){const B=ID==='B',L=B?MOB.SET.B:MOB.SET.A,n=L.length;L.forEach((c,i)=>{const k=B?18:24,x=400+(i-(n-1)/2)*(B?186:300),y=B?270:260,T=MOB.top(c.k,c.s)*k,l=c.y>6?150:90;b+=z(x,y,card(c,k)+'<path d="M0 '+f(-T+12)+'Q14 '+f(-T-l*.4)+' 0 '+f(-T-l*.7)+'T4 '+f(-T-l)+'" fill="none" stroke="'+YA+'" stroke-width="6" stroke-linecap="round"/>'+tapeP(-T+14,k*1.3))})},
   mob(){const st=s.st,B=ID==='B',lv=st===(B?6:5),m=st===4&&B&&!lv?MOB.make('B',4,1):MOB.make(ID,st,1);if(st===3){b+=z(400,150,mob(m,20,{base:40,up:7}))+(bare?'':lb(470,128,'받침점',24));return}
    if(lv){const m0=MOB.make(ID,st,0);two(m0,m,'옮기기 전','옮긴 뒤');b+=arrow(B?'M266 68L230 58':'M96 108L140 78');return}big(m)},
   bal(){big(MOB.ask('',1));b+=lb(334,104,'받침점',22)},balin(){big(MOB.ask('in',1));},balout(){big(MOB.ask('out',1))},
   mine(){big(MOB.mine(ID,s.lev))},fix0(){big(MOB.fix('',0))},
   fnear(){two(MOB.fix('near',0),MOB.fix('near',1),'고치기 전','고친 뒤')},ffar(){two(MOB.fix('far',0),MOB.fix('far',1),'고치기 전','고친 뒤')},fclip(){const a=MOB.fix('clip',0);a.clip=null;two(a,MOB.fix('clip',1),'고치기 전','고친 뒤')},fsmall(){two(MOB.fix('small',0),MOB.fix('small',1),'고치기 전','고친 뒤')},
   idea(){if(bare)return;['paper','draw','sci','clip','bar','yarn','tape'].forEach((k,i)=>b+=z(i<4?115+i*190:210+(i-4)*190,i<4?120:280,'<g transform="scale(1.4)">'+it[k]()+'</g>'))},
   one(){big(MOB.done(ID))}};
  K[s.k]();return FK.svg(b,o)}
 return{scene,one:id=>{ID=id;return'<svg viewBox="-230 -60 460 340" aria-hidden="true">'+mob(MOB.done(id),11,{base:24})+'</svg>'}}})();
