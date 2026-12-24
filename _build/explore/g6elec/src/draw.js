/* ───────── 그림: 실험대 장면 — 모두 직접 그린 SVG (전기의 이용) ───────── */
const BY=436;
let NAR=false,LEG=[];   /* 좁은 화면: 작은 그림 글자는 HTML(LEG)로 */
function an(cls,delay,extra){return ' class="lb-a '+cls+'" style="animation-delay:'+(delay||0)+'s'+(extra?';'+extra:'')+'"'}
function bg(o){o=o||{};let g='<rect x="-3000" y="-3000" width="7000" height="3416" fill="var(--w-wall)"/><rect x="-3000" y="330" width="7000" height="86" fill="var(--w-wall2)"/><rect x="-3000" y="326" width="7000" height="5" fill="var(--w-rail)"/>';
 g+='<rect x="-3000" y="416" width="7000" height="36" fill="var(--w-top)"/><rect x="-3000" y="452" width="7000" height="6" fill="var(--w-edge)"/><rect x="-3000" y="458" width="7000" height="3000" fill="var(--w-front)"/>';
 for(let i=0;i<5;i++)g+='<path d="M-3000 '+(478+i*20)+' H4000" stroke="var(--w-grain)" stroke-width="1.2" opacity=".35"/>';
 return g}
function defs(){return ''}
function svg(inner,label,vb){return '<svg viewBox="'+(vb||'0 0 960 540')+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+label+'">'+defs()+inner+'</svg>'}
/* 이름표(그림 아래). 좁은 화면에서는 HTML 칩으로 */
function plate(cx,txt,y,col){if(NAR){LEG.push([null,txt]);return ''}y=y||470;const w=Math.max(120,txt.length*22+44);
 return '<g><rect x="'+(cx-w/2)+'" y="'+y+'" width="'+w+'" height="46" rx="12" fill="var(--w-label)" stroke="'+(col||'var(--lb-sci)')+'" stroke-width="2.5"/><text x="'+cx+'" y="'+(y+30)+'" text-anchor="middle" font-size="23" font-weight="700" fill="var(--w-labeltx)">'+txt+'</text></g>'}
function tag(x,y,t,sz){sz=sz||20;if(NAR){LEG.push([null,t]);return ''}const w=t.length*sz*.95+24;return '<g><rect x="'+(x-w/2)+'" y="'+(y-sz*.95)+'" width="'+w+'" height="'+(sz*1.5)+'" rx="'+(sz*.5)+'" fill="var(--w-label)" stroke="var(--w-felt-s)" stroke-width="1.5"/><text x="'+x+'" y="'+(y+sz*.3)+'" text-anchor="middle" font-size="'+sz+'" font-weight="800" fill="var(--w-labeltx)">'+t+'</text></g>'}
/* 그림 속 짧은 이름(좁은 화면에서도 그림 안에 둠 — 칸 이름 ㉮㉯㉰처럼 꼭 필요한 것만) */
function mini(x,y,t,sz){sz=sz||20;const w=t.length*sz*.95+16;return '<g><rect x="'+(x-w/2)+'" y="'+(y-sz*.95)+'" width="'+w+'" height="'+(sz*1.4)+'" rx="'+(sz*.45)+'" fill="var(--w-label)" stroke="var(--w-felt-s)" stroke-width="1.5"/><text x="'+x+'" y="'+(y+sz*.28)+'" text-anchor="middle" font-size="'+sz+'" font-weight="800" fill="var(--w-labeltx)">'+t+'</text></g>'}
function qmark(x,y,col){return '<g'+an('lb-a-pop',.2)+'><circle cx="'+x+'" cy="'+y+'" r="28" fill="var(--w-label)" stroke="'+(col||'var(--lb-sci)')+'" stroke-width="3" stroke-dasharray="6 5"/><text x="'+x+'" y="'+(y+12)+'" text-anchor="middle" font-size="34" font-weight="800" fill="'+(col||'var(--lb-sci-ink)')+'">?</text></g>'}
function hand(x,y,rot,s,glove){const sk=glove?'#FFFFFF':'#F2C6A0',ss=glove?'#9AA6B2':'#B9875F';return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+(s||1)+')"><path d="M-30 -14 Q-8 -24 18 -18 L40 -16 Q48 -15 47 -9 Q46 -4 38 -4 L22 -4 Q30 2 26 9 Q22 15 10 13 L-30 14Z" fill="'+sk+'" stroke="'+ss+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M-30 -14 L-62 -14 L-62 14 L-30 14Z" fill="#5C8FCB" stroke="#3D6A9C" stroke-width="2"/></g>'}
/* 펼친 손바닥(위를 향함) */
function palm(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-46 0 Q-48 -10 -38 -12 L-30 -12 L-30 -26 Q-30 -32 -24 -32 Q-18 -32 -18 -26 L-18 -14 L-8 -14 L-8 -30 Q-8 -36 -2 -36 Q4 -36 4 -30 L4 -14 L14 -14 L14 -28 Q14 -34 20 -34 Q26 -34 26 -28 L26 -12 L34 -10 Q46 -8 44 4 Q40 18 18 20 L-30 20 Q-44 18 -46 0Z" fill="#F2C6A0" stroke="#B9875F" stroke-width="2.2" stroke-linejoin="round"/><path d="M-30 20 L-30 40 L18 40 L18 20" fill="#5C8FCB" stroke="#3D6A9C" stroke-width="2"/></g>'}
function arrow(x1,y1,x2,y2,col,w){col=col||'var(--lb-sci)';w=w||7;const a=Math.atan2(y2-y1,x2-x1),L=18;
 return '<g><path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+(x2-L*Math.cos(a-.5)).toFixed(1)+' '+(y2-L*Math.sin(a-.5)).toFixed(1)+' L'+x2+' '+y2+' L'+(x2-L*Math.cos(a+.5)).toFixed(1)+' '+(y2-L*Math.sin(a+.5)).toFixed(1)+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'}
function shadow(cx,y,rx){return '<ellipse cx="'+cx+'" cy="'+y+'" rx="'+rx+'" ry="7" fill="var(--w-shadow)"/>'}
/* 작은 떨림·소리 선(두드리기·흔들기) */
function wiggle(x,y){return '<g stroke="var(--lb-sci)" stroke-width="4" fill="none" stroke-linecap="round"><path d="M'+(x-22)+' '+(y-8)+' q-10 -14 0 -26"/><path d="M'+(x+22)+' '+(y-8)+' q10 -14 0 -26"/></g>'}


/* 위에서 내려다본 책상 */
function bgTop(){let g='<rect x="-3000" y="-3000" width="7000" height="7000" fill="var(--w-top)"/>';
 for(let i=0;i<14;i++)g+='<path d="M-3000 '+(-40+i*46)+' Q480 '+(-30+i*46+(i%2?10:-10))+' 4000 '+(-40+i*46)+'" stroke="var(--w-grain)" stroke-width="1.4" fill="none" opacity=".28"/>';
 return g}
const P2=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+' Z';
function rnd(i,s){const h=Math.sin(i*12.9898+(s||0)*78.233)*43758.5453;return h-Math.floor(h)}
function magnifier(x,y,s,rot){return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+(s||1)+')"><circle r="34" fill="#E8F4FA" fill-opacity=".35" stroke="#2B3445" stroke-width="7"/><path d="M24 24 L62 62" stroke="#6B4A2B" stroke-width="13" stroke-linecap="round"/><path d="M-16 -18 a24 24 0 0 1 20 -8" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".8"/></g>'}
function chip(x,y,n,r){r=r||20;return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#FFD54A" stroke="#9A7300" stroke-width="2"/><text x="'+x+'" y="'+(y+r*.36)+'" text-anchor="middle" font-size="'+(r*1.05)+'" font-weight="800" fill="#3B2A00">'+n+'</text></g>'}
function kid(x,y,col){return '<g><circle cx="'+x+'" cy="'+(y-26)+'" r="16" fill="#F2C6A0" stroke="#B9875F" stroke-width="2"/><path d="M'+(x-22)+' '+(y+18)+' Q'+(x-22)+' '+(y-8)+' '+x+' '+(y-8)+' Q'+(x+22)+' '+(y-8)+' '+(x+22)+' '+(y+18)+'Z" fill="'+col+'"/></g>'}
function toolsScene(list,anim){let b='';if(NAR)list.forEach(it=>LEG.push([null,it[1]]));const n=list.length,cols=n<=4?n:n<=6?3:n<=8?4:5,rows=Math.ceil(n/cols),cw=200,ch=176,gx=18,gy=18;
 const W=cols*cw+(cols-1)*gx,H=rows*ch+(rows-1)*gy,x0=480-W/2,y0=Math.max(30,250-H/2);
 list.forEach((it,i)=>{const c=i%cols,r=Math.floor(i/cols),x=x0+c*(cw+gx),y=y0+r*(ch+gy),cx=x+cw/2;
  b+='<g'+(anim?an('lb-a-pop',.3+i*.15):'')+'><rect x="'+x+'" y="'+y+'" width="'+cw+'" height="'+ch+'" rx="16" fill="var(--w-label)" stroke="var(--w-felt-s)" stroke-width="1.5"/><g transform="translate('+cx+' '+(y+72)+')">'+itemArt(it[0])+'</g>'+(NAR?'':toolLabel(cx,y+ch-18,it[1]))+'</g>'});
 return b}
/* 준비물 이름: 길면 두 줄로(글자를 줄이지 않음) */
function toolLabel(cx,yb,t){const T='<text x="'+cx+'" text-anchor="middle" font-size="19" font-weight="800" fill="var(--w-labeltx)"';
 if(t.length<=9)return T+' y="'+yb+'">'+t+'</text>';
 const sp=[...t].map((c,i)=>c===' '?i:-1).filter(i=>i>0);if(!sp.length)return T+' y="'+yb+'" font-size="16">'+t+'</text>';
 const m=sp.reduce((a,i)=>Math.abs(i-t.length/2)<Math.abs(a-t.length/2)?i:a,sp[0]);
 return T+' y="'+(yb-21)+'">'+t.slice(0,m)+'</text>'+T+' y="'+yb+'">'+t.slice(m+1)+'</text>'}
function boxArt(x){return '<g transform="translate('+x+' 300)"><path d="M-130 -60 L-100 -96 H150 L120 -60Z" fill="var(--w-kraft-s)"/><rect x="-130" y="-60" width="250" height="196" rx="8" fill="var(--w-kraft)" stroke="var(--w-kraft-s)" stroke-width="2"/><path d="M120 -60 L150 -96 V100 L120 136Z" fill="var(--w-kraft-s)"/>'+(NAR?'':'<rect x="-60" y="-10" width="110" height="44" rx="8" fill="var(--w-label)"/><text x="-5" y="20" text-anchor="middle" font-size="22" font-weight="800" fill="var(--w-labeltx)">준비물</text>')+'</g>'}

function compass(cx,cy,r,ang,anim,wob){let g='<circle cx="'+(cx+4)+'" cy="'+(cy+7)+'" r="'+r+'" fill="var(--w-shadow)"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#3E4650"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r-9)+'" fill="#FBFAF6" stroke="#9AA3AD" stroke-width="2"/>';
 for(let i=0;i<36;i++){const a=i*10*Math.PI/180,r1=r-11,r2=r-(i%9===0?24:17);g+='<path d="M'+(cx+Math.cos(a)*r1).toFixed(1)+' '+(cy+Math.sin(a)*r1).toFixed(1)+' L'+(cx+Math.cos(a)*r2).toFixed(1)+' '+(cy+Math.sin(a)*r2).toFixed(1)+'" stroke="#5F6A75" stroke-width="'+(i%9===0?3:1.5)+'"/>'}
 g+='<text x="'+cx+'" y="'+(cy-r*.6+r*.07).toFixed(1)+'" text-anchor="middle" font-size="'+Math.round(r*.2)+'" font-weight="800" fill="#3E4650">북</text>';
 const L=r*.52,W=r*.13;const nd='<path d="M'+L+' 0 L0 '+(-W)+' L0 '+W+'Z" fill="#D2453D" stroke="#8E241E" stroke-width="1.5"/><path d="M'+(-L)+' 0 L0 '+(-W)+' L0 '+W+'Z" fill="#E9ECEF" stroke="#7E8893" stroke-width="1.5"/>';
 const inner=anim?'<g class="lb-a '+(wob?'lb-a-wob2':'lb-a-turn')+'" style="--r0:'+anim[0]+'deg;--r1:'+ang+'deg;animation-delay:'+(anim[1]||0)+'s">'+nd+'</g>':'<g transform="rotate('+ang+')">'+nd+'</g>';
 return g+'<g transform="translate('+cx+' '+cy+')">'+inner+'<circle r="'+(W*.7).toFixed(1)+'" fill="#3E4650"/></g>'}

/* ───────── 전기의 이용: 전기 부품 · 전자석 · 나침반 그림(위에서 본 모습) ───────── */
const RED='#D2453D',BLK='#2B3036',CU='#C9743A';
/* 전지와 끼우개. flip이면 (+)극이 오른쪽 */
function cellArt(cx,cy,flip,anim){let g='<g transform="translate('+cx+' '+cy+')"><rect x="-90" y="-26" width="186" height="62" rx="8" fill="var(--w-shadow)"/><rect x="-104" y="-7" width="208" height="14" rx="4" fill="#C3CBD1" stroke="#7D8793" stroke-width="1.5"/><rect x="-93" y="-32" width="186" height="64" rx="9" fill="#2F6FBF" stroke="#1D4A85" stroke-width="2.5"/>';
 const b='<rect x="-80" y="-7" width="8" height="14" rx="2" fill="#E3E8EC" stroke="#7D8793"/><rect x="-73" y="-20" width="146" height="40" rx="6" fill="#D5DBE0" stroke="#7D8793" stroke-width="2"/><path d="M-67 -20 H-14 V20 H-67 Q-73 20 -73 14 V-14 Q-73 -20 -67 -20Z" fill="#2B3036"/><path d="M-52 0 h18 M-43 -9 v18" stroke="#FFFFFF" stroke-width="5"/><path d="M34 0 h18" stroke="#2B3036" stroke-width="5"/>';
 g+=anim?'<g'+an('lb-a-turn',.7,'--r0:0deg;--r1:180deg')+'>'+b+'</g>':'<g'+(flip?' transform="rotate(180)"':'')+'>'+b+'</g>';return g+'</g>'}
function glow(x,y,l,a){return l?'<g'+(a?an('lb-a-fade',a):'')+'><circle cx="'+x+'" cy="'+y+'" r="'+(l>1?92:56)+'" fill="#FFD54A" opacity=".28"/><circle cx="'+x+'" cy="'+y+'" r="'+(l>1?64:42)+'" fill="#FFE27A" opacity=".5"/></g>':''}
function bulbArt(cx,cy,l,a){return '<g transform="translate('+cx+' '+cy+')"><rect x="-82" y="-28" width="176" height="68" rx="10" fill="var(--w-shadow)"/><rect x="-88" y="-34" width="176" height="68" rx="10" fill="#F4F6F7" stroke="#9AA6B2" stroke-width="2.5"/><rect x="-80" y="-6" width="22" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75" stroke-width="1.5"/><rect x="58" y="-6" width="22" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75" stroke-width="1.5"/><path d="M-58 0 H-20 M20 0 H58" stroke="#B5BEC7" stroke-width="3" stroke-dasharray="4 4"/><circle r="25" fill="#A3ACB5" stroke="#5F6A75" stroke-width="2"/>'+glow(0,0,l,a)+'<circle r="21" fill="#EEF5F8" stroke="#7D8793" stroke-width="2"/>'+(l?'<circle r="20"'+(a?an('lb-a-fade',a):'')+' fill="'+(l>1?'#FFF7D0':'#FFE27A')+'"/>':'')+'<path d="M-9 5 l5 -9 l4 9 l4 -9 l5 9" stroke="'+(l?'#C77A00':'#6B7682')+'" stroke-width="2.4" fill="none"/></g>'}
/* 스위치: 왼쪽이 집는 곳, 오른쪽이 도는 곳 */
function swArt(cx,cy,closed,a){const bl='<path d="M0 0 H-88" stroke="#8C97A4" stroke-width="11" stroke-linecap="round"/><path d="M-78 0 H-112" stroke="#B9B3DC" stroke-width="15" stroke-linecap="round"/>';
 return '<g transform="translate('+cx+' '+cy+')"><rect x="-82" y="-24" width="176" height="60" rx="10" fill="var(--w-shadow)"/><rect x="-88" y="-30" width="176" height="60" rx="10" fill="#F4F6F7" stroke="#9AA6B2" stroke-width="2.5"/><rect x="-80" y="-6" width="30" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75" stroke-width="1.5"/><path d="M-46 -13 H-28 M-46 13 H-28" stroke="#5F6A75" stroke-width="7"/><rect x="38" y="-10" width="42" height="20" rx="3" fill="#A3ACB5" stroke="#5F6A75" stroke-width="1.5"/><g transform="translate(50 0)">'+(a?'<g'+an('lb-a-turn',0,'--r0:'+(closed?55:0)+'deg;--r1:'+(closed?0:55)+'deg;animation-duration:.6s')+'>'+bl+'</g>':'<g transform="rotate('+(closed?0:55)+')">'+bl+'</g>')+'<circle r="6" fill="#5F6A75"/></g></g>'}
/* 집게 달린 전선: 두 끝점과 그 끝에서 나가는 쪽(각도) */
function wireArt(x1,y1,a1,x2,y2,a2,col,k){k=k||90;const D=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)],p=D(a1),q=D(a2),c=col===RED?RED:BLK,f=n=>n.toFixed(1);
 const cl=(x,y,a)=>'<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M-7 -5 L12 -7 V7 L-7 5Z" fill="#C3CBD1" stroke="#5F6A75" stroke-width="1.5"/><path d="M8 -9 H34 L44 -4 V4 L34 9 H8Z" fill="'+c+'" stroke="'+(col===RED?'#8E241E':'#11151A')+'" stroke-width="1.5" stroke-linejoin="round"/></g>';
 return '<path d="M'+f(x1+p[0]*40)+' '+f(y1+p[1]*40)+' C'+f(x1+p[0]*(40+k))+' '+f(y1+p[1]*(40+k))+' '+f(x2+q[0]*(40+k))+' '+f(y2+q[1]*(40+k))+' '+f(x2+q[0]*40)+' '+f(y2+q[1]*40)+'" stroke="'+(col===RED?RED:'var(--w-wire,#2B3036)')+'" stroke-width="5" fill="none" stroke-linecap="round"/>'+cl(x1,y1,a1)+cl(x2,y2,a2)}
const STK={bp:['#F3CE4B','#A8861B'],bg:['#33383E','#0E1114'],bm:['#C3CBD1','#6B7682']};
function stickArt(cx,cy,k){const c=STK[k];return '<rect x="'+(cx-86)+'" y="'+(cy-11)+'" width="180" height="32" rx="4" fill="var(--w-shadow)"/><rect x="'+(cx-90)+'" y="'+(cy-16)+'" width="180" height="32" rx="4" fill="'+c[0]+'" stroke="'+c[1]+'" stroke-width="2.5"/><path d="M'+(cx-78)+' '+(cy-8)+' H'+(cx+78)+'" stroke="#FFFFFF" stroke-width="4" opacity=".45"/>'}
/* 전기 회로 한 개(카드). j: 전선 수 있음/움직임, c: 닫힘, l: 불, bar: 스위치 대신 막대('' = 비어 있음) */
function cirArt(C,o){let w=[];const k=C.flip?BLK:RED;
 w.push(wireArt(172,120,180,398,400,180,k,95));w.push(wireArt(562,400,0,778,140,0,BLK,95));
 if(!C.miss)w.push(C.same?wireArt(172,120,225,622,140,190,RED,150):wireArt(368,120,0,622,140,180,BLK,40));
 let g=cellArt(270,120,C.flip)+bulbArt(480,400,o.l||0,o.la)+(o.bar==null?swArt(700,140,o.c,o.ca):o.bar?'<g'+(o.ba?an('lb-a-pop',.1):'')+'>'+stickArt(700,140,o.bar)+'</g>':'');
 if(o.j)g+=w.map((t,i)=>'<g'+(o.ja?an('lb-a-pop',.1+i*.45):'')+'>'+t+'</g>').join('');return g}
function motorArt(cx,cy,n,on){const s=on?(n>1?.35:1.5):0,bl='<path d="M0 0 C18 -30 52 -34 60 -14 C50 6 22 8 0 0Z M0 0 C-18 30 -52 34 -60 14 C-50 -6 -22 -8 0 0Z" fill="#E4932F" stroke="#9A5B10" stroke-width="2"/>';
 let g='<g transform="translate('+cx+' '+cy+')"><rect x="-88" y="-34" width="176" height="68" rx="10" fill="#F4F6F7" stroke="#9AA6B2" stroke-width="2.5"/><rect x="-80" y="-6" width="22" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75"/><rect x="58" y="-6" width="22" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75"/><circle r="30" fill="#A3ACB5" stroke="#5F6A75" stroke-width="2.5"/>';
 for(let i=0;i<(on?(n>1?3:1):0);i++)g+='<path d="M'+(70+i*13)+' 26 A'+(74+i*13)+' '+(74+i*13)+' 0 0 1 -10 '+(74+i*13)+'" stroke="var(--lb-sci)" stroke-width="5" fill="none" stroke-linecap="round"/>';
 return g+'<g'+(on?' class="lb-spin" style="animation-duration:'+s+'s"':'')+'>'+bl+'</g><circle r="7" fill="#3E4650"/></g>'}
function buzzArt(cx,cy,n,on){let g='<g transform="translate('+cx+' '+cy+')"><rect x="-88" y="-34" width="176" height="68" rx="10" fill="#F4F6F7" stroke="#9AA6B2" stroke-width="2.5"/><rect x="-80" y="-6" width="22" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75"/><rect x="58" y="-6" width="22" height="12" rx="3" fill="#A3ACB5" stroke="#5F6A75"/><path d="M-58 0 H-30" stroke="'+RED+'" stroke-width="5"/><path d="M30 0 H58" stroke="'+BLK+'" stroke-width="5"/><circle r="31" fill="#2B3036" stroke="#11151A" stroke-width="2.5"/><circle r="7" fill="#7D8793"/>';
 for(let i=0;i<(on?(n>1?3:1):0);i++){const r=48+i*17,x=r*.7;g+='<path d="M-'+x.toFixed(1)+' -'+x.toFixed(1)+' A'+r+' '+r+' 0 0 1 '+x.toFixed(1)+' -'+x.toFixed(1)+'" stroke="var(--lb-sci)" stroke-width="6" fill="none" stroke-linecap="round"/>'}return g+'</g>'}
/* 전지 n개짜리 회로: 부품은 왼쪽 아래, 스위치는 오른쪽 아래. 가운데가 0,0 */
function loopArt(n,part,o){const L=-100*n-2,Rr=100*n+2;let g='';for(let i=0;i<n;i++)g+=cellArt((i-(n-1)/2)*200,-120);
 const l=o.c?n:0;g+=part==='bulb'?bulbArt(-130,130,l,o.la):part==='motor'?motorArt(-130,130,n,o.c):buzzArt(-130,130,n,o.c);g+=swArt(150,130,o.c,o.ca);
 const w=[wireArt(L,-120,180,-210,130,180,RED,70),wireArt(-50,130,0,70,130,180,BLK,10),wireArt(228,130,0,Rr,-120,0,BLK,70)];
 if(o.j)g+=w.map((t,i)=>'<g'+(o.ja?an('lb-a-pop',.1+i*.4):'')+'>'+t+'</g>').join('');return g}
/* 전자석(가로): 볼트 머리는 왼쪽. pa 종이, co 에나멜선(0~1), sd 끝을 문질렀는지 */
function emH(cx,cy,o){let g='<g transform="translate('+cx+' '+cy+')"><path d="M-132 -26 Q-164 -22 -164 0 Q-164 22 -132 26Z" fill="#A3ACB5" stroke="#5F6A75" stroke-width="2.5"/><rect x="-133" y="-11" width="273" height="22" rx="4" fill="#B5BEC7" stroke="#5F6A75" stroke-width="2.5"/>';for(let i=0;i<4;i++)g+='<path d="M'+(112+i*7)+' -10 l-4 20" stroke="#5F6A75" stroke-width="2"/>';
 if(o.pa)g+='<g'+(o.paA?an('lb-a-pop',.1):'')+'><rect x="-104" y="-18" width="206" height="36" rx="4" fill="#FFFDF6" stroke="#B9B09C" stroke-width="2"/></g>';
 if(o.co){const t='<g>'+Array.from({length:23},(_,i)=>'<path d="M'+(-93+i*8)+' 25 L'+(-85+i*8)+' -25" stroke="'+(i%2?'#A95A26':CU)+'" stroke-width="8" stroke-linecap="round"/>').join('')+'</g>';
  g+=(o.coA?'<g'+an('lb-a-fade',.6)+'>'+t+'</g>':t)+['M-90 -22 C-100 -50 -96 -62 -96 -84','M90 -22 C100 -50 96 -62 96 -84'].map((d,i)=>'<path d="'+d+'" stroke="'+CU+'" stroke-width="5" fill="none" stroke-linecap="round"/>'+(o.sd?'<path d="M'+(i?96:-96)+' -66 V-86" stroke="#7A3C12" stroke-width="10" stroke-linecap="round"/>':'')+'<path d="M'+(i?96:-96)+' -66 V-86" stroke="'+(o.sd?'#F6B98E':'#A95A26')+'" stroke-width="6" stroke-linecap="round"/>').join('')}
 return g+'</g>'}
/* 전자석(세로): tip = 아래 끝의 y */
function emV(x,tip){let g='<g><path d="M'+(x-27)+' '+(tip-226)+' Q'+(x-25)+' '+(tip-254)+' '+x+' '+(tip-254)+' Q'+(x+25)+' '+(tip-254)+' '+(x+27)+' '+(tip-226)+'Z" fill="#A3ACB5" stroke="#5F6A75" stroke-width="2.5"/><rect x="'+(x-12)+'" y="'+(tip-227)+'" width="24" height="227" rx="4" fill="#B5BEC7" stroke="#5F6A75" stroke-width="2.5"/><rect x="'+(x-19)+'" y="'+(tip-204)+'" width="38" height="178" rx="4" fill="#FFFDF6" stroke="#B9B09C" stroke-width="2"/>';
 for(let i=0;i<20;i++)g+='<path d="M'+(x-26)+' '+(tip-38-i*8)+' L'+(x+26)+' '+(tip-30-i*8)+'" stroke="'+(i%2?'#A95A26':CU)+'" stroke-width="8" stroke-linecap="round"/>';
 return g+'<path d="M'+(x-24)+' '+(tip-192)+' H'+(x-70)+'" stroke="'+CU+'" stroke-width="5" stroke-linecap="round"/><path d="M'+(x+24)+' '+(tip-34)+' H'+(x+70)+'" stroke="'+CU+'" stroke-width="5" stroke-linecap="round"/>'+[[x-70,tip-192,RED,'#8E241E',-1],[x+70,tip-34,BLK,'#11151A',1]].map(c=>'<path d="M'+(c[0]-c[4]*7)+' '+(c[1]-5)+' h'+c[4]*14+' v10 h'+-c[4]*14+'Z" fill="#C3CBD1" stroke="#5F6A75" stroke-width="1.5"/><path d="M'+(c[0]+c[4]*4)+' '+(c[1]-7)+' h'+c[4]*18+' l'+c[4]*8+' 4 v6 l'+-c[4]*8+' 4 h'+-c[4]*18+'Z" fill="'+c[2]+'" stroke="'+c[3]+'" stroke-width="1.5" stroke-linejoin="round"/>').join('')+'</g>'}
const ring1=(x,y,r,f)=>f?'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*.32+'" fill="none" stroke="#6B7682" stroke-width="6"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#5F6A75" stroke-width="8"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#C3CBD1" stroke-width="3.5"/>';
const RS=92;   /* 붙은 철 고리 자리(RP)의 화면 크기 */
function ringsAt(x,tip,n,o){o=o||{};return RP[n>RN[1]?2:1].map((p,i)=>{const X=x+p[0]*RS,Y=tip-p[1]*RS+(p[1]>-.15?6:0),k=o.mk?o.mk.indexOf(i):-1,a=ring1(X.toFixed(1),Y.toFixed(1),18)+(k>=0?'<circle cx="'+X.toFixed(1)+'" cy="'+Y.toFixed(1)+'" r="13" fill="#FFD54A" stroke="#9A7300" stroke-width="1.5"/><text x="'+X.toFixed(1)+'" y="'+(Y+6).toFixed(1)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#3B2A00">'+(k+1)+'</text>':'');
 return o.tap?'<g class="lb-rg" data-rg="'+i+'" role="button" tabindex="0" aria-pressed="'+(k>=0)+'" aria-label="붙은 철 고리'+(k>=0?', '+(k+1)+'번':'')+'"><circle cx="'+X.toFixed(1)+'" cy="'+Y.toFixed(1)+'" r="26" fill="transparent"/>'+a+'</g>':a}).join('')}
function pile(x,y,n){return Array.from({length:n},(_,i)=>ring1((x-70+(i%7)*23).toFixed(1),y-(i%3)*7-Math.floor(i/7)*6,17,1)).join('')}

/* 준비물 */
function itemArt(k){const S=(s,g)=>'<g transform="scale('+s+')">'+g+'</g>',two=(f,s,d)=>'<g transform="translate(0 -'+d+')">'+S(s,f)+'</g><g transform="translate(0 '+d+')">'+S(s,f)+'</g>',R1=(x,y,w,h,c,st)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+c+'" stroke="'+(st||'#5F6A75')+'" stroke-width="2"/>';
 switch(k){
  case 'card':return [0,1,2,3].map(i=>'<g transform="translate('+(-32+(i%2)*64)+' '+(-26+Math.floor(i/2)*50)+')">'+R1(-28,-21,56,42,'#FFFFFF','#7CC5D0')+'<text x="0" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="#22303F">'+['가','나','다','라'][i]+'</text></g>').join('');
  case 'cell':return S(.72,cellArt(0,0));case 'cells2':return two(cellArt(0,0),.6,24);case 'cells3':return [-46,-14,18].map(y=>'<g transform="translate(0 '+y+')">'+S(.42,cellArt(0,0))+'</g>').join('');
  case 'bulb':return S(.85,bulbArt(0,0));case 'bulbs':return two(bulbArt(0,0),.62,27);case 'motors':return two(motorArt(0,0,1,0),.6,28);case 'buzzs':return two(buzzArt(0,0,1,0),.62,27);
  case 'sw':return S(.8,swArt(0,14,0));case 'sws':return two(swArt(0,10,0),.52,28);
  case 'wires':return S(.7,wireArt(-90,-24,0,90,-24,180,RED,20)+wireArt(-90,24,0,90,24,180,BLK,20));
  case 'sticks':return ['bp','bg','bm'].map((b,i)=>'<g transform="translate(0 '+(-32+i*32)+')">'+S(.75,stickArt(0,0,b))+'</g>').join('');
  case 'glove':return S(1.05,'<path d="M-30 46 V-8 Q-30 -16 -24 -16 Q-18 -16 -18 -8 V-34 Q-18 -42 -11 -42 Q-4 -42 -4 -34 V-40 Q-4 -48 3 -48 Q10 -48 10 -40 V-34 Q10 -40 16 -40 Q23 -40 23 -32 V-4 L30 -14 Q36 -20 40 -14 Q42 -10 36 0 L24 24 V46Z" fill="#FFFFFF" stroke="#9AA6B2" stroke-width="2.5" stroke-linejoin="round"/><path d="M-30 32 H24 M-30 40 H24" stroke="#D2453D" stroke-width="3"/>');
  case 'bolt':return S(.52,emH(0,0,{}));case 'emag':return S(.52,emH(0,20,{pa:1,co:1,sd:1}));
  case 'paper':return R1(-62,-30,70,60,'#FFFDF6','#B9B09C')+'<circle cx="42" cy="0" r="28" fill="#DDEBF2" stroke="#8FA6B4" stroke-width="2.5"/><circle cx="42" cy="0" r="14" fill="var(--w-label)" stroke="#8FA6B4" stroke-width="2.5"/>';
  case 'wireE':return '<rect x="-40" y="-36" width="80" height="12" rx="4" fill="#D9B27C" stroke="#8A6535" stroke-width="2"/><rect x="-40" y="24" width="80" height="12" rx="4" fill="#D9B27C" stroke="#8A6535" stroke-width="2"/>'+Array.from({length:8},(_,i)=>'<path d="M-28 '+(-20+i*6)+' H28" stroke="'+(i%2?'#A95A26':CU)+'" stroke-width="6" stroke-linecap="round"/>').join('')+'<path d="M28 20 Q60 26 66 0" stroke="'+CU+'" stroke-width="3.5" fill="none"/>';
  case 'sand':return R1(-52,-32,104,64,'#A9713F','#6B4522')+Array.from({length:40},(_,i)=>'<circle cx="'+(-46+rnd(i,3)*92).toFixed(1)+'" cy="'+(-26+rnd(i,5)*52).toFixed(1)+'" r="1.6" fill="#5E3C1C"/>').join('');
  case 'rings':return Array.from({length:9},(_,i)=>ring1((-48+(i%5)*24).toFixed(1),(-16+Math.floor(i/5)*32),12)).join('');
  case 'comps':return compass(-36,0,32,-90)+compass(36,0,32,-90);
  case 'stk':return R1(-62,-40,124,80,'#FFFFFF','#B9C2CB')+[0,1,2,3,4,5].map(i=>'<g transform="translate('+(-40+(i%3)*40)+' '+(-19+Math.floor(i/3)*38)+') rotate('+i*60+')"><circle r="15" fill="none" stroke="#C3CCD5" stroke-width="2"/><path d="M12 0 L0 -4 V4Z" fill="#D2453D"/><path d="M-12 0 L0 -4 V4Z" fill="#B9C2CB"/></g>').join('')}
 return ''}
function itemArtAt(k,x,y,s){return '<g transform="translate('+x+' '+y+') scale('+(s||1.4)+')">'+itemArt(k)+'</g>'}
