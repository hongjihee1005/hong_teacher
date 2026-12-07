/* ───────── 그림: 실험대 장면 — 모두 직접 그린 SVG (생물과 환경) ───────── */
const BY=436;
let NAR=false,LEG=[];   /* 좁은 화면: 작은 그림 글자는 HTML(LEG)로 */
function an(cls,delay,extra){return ' class="lb-a '+cls+'" style="animation-delay:'+(delay||0)+'s'+(extra?';'+extra:'')+'"'}
function bg(o){o=o||{};let g='<rect x="-3000" y="-3000" width="7000" height="3416" fill="var(--w-wall)"/><rect x="-3000" y="330" width="7000" height="86" fill="var(--w-wall2)"/><rect x="-3000" y="326" width="7000" height="5" fill="var(--w-rail)"/>';
 g+='<rect x="-3000" y="416" width="7000" height="36" fill="var(--w-top)"/><rect x="-3000" y="452" width="7000" height="6" fill="var(--w-edge)"/><rect x="-3000" y="458" width="7000" height="3000" fill="var(--w-front)"/>';
 for(let i=0;i<5;i++)g+='<path d="M-3000 '+(478+i*20)+' H4000" stroke="var(--w-grain)" stroke-width="1.2" opacity=".35"/>';
 return g}
function defs(){return ''}
function svg(inner,label,vb){return '<svg viewBox="'+(vb||'0 0 960 540')+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+label+'">'+defs()+inner+'</svg>'}
function tag(x,y,t,sz){sz=sz||20;if(NAR){LEG.push([null,t]);return ''}const w=t.length*sz*.95+24;return '<g><rect x="'+(x-w/2)+'" y="'+(y-sz*.95)+'" width="'+w+'" height="'+(sz*1.5)+'" rx="'+(sz*.5)+'" fill="var(--w-label)" stroke="var(--w-felt-s)" stroke-width="1.5"/><text x="'+x+'" y="'+(y+sz*.3)+'" text-anchor="middle" font-size="'+sz+'" font-weight="800" fill="var(--w-labeltx)">'+t+'</text></g>'}
/* 그림 속 짧은 이름(좁은 화면에서도 그림 안에 둠 — 시간·선 이름처럼 꼭 필요한 것만) */
function mini(x,y,t,sz){sz=sz||20;const w=t.length*sz*.95+16;return '<g><rect x="'+(x-w/2)+'" y="'+(y-sz*.95)+'" width="'+w+'" height="'+(sz*1.4)+'" rx="'+(sz*.45)+'" fill="var(--w-label)" stroke="var(--w-felt-s)" stroke-width="1.5"/><text x="'+x+'" y="'+(y+sz*.28)+'" text-anchor="middle" font-size="'+sz+'" font-weight="800" fill="var(--w-labeltx)">'+t+'</text></g>'}
function qmark(x,y,col){return '<g'+an('lb-a-pop',.2)+'><circle cx="'+x+'" cy="'+y+'" r="28" fill="var(--w-label)" stroke="'+(col||'var(--lb-sci)')+'" stroke-width="3" stroke-dasharray="6 5"/><text x="'+x+'" y="'+(y+12)+'" text-anchor="middle" font-size="34" font-weight="800" fill="'+(col||'var(--lb-sci-ink)')+'">?</text></g>'}
function hand(x,y,rot,s,glove){const sk=glove?'#FFFFFF':'#F2C6A0',ss=glove?'#9AA6B2':'#B9875F';return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+(s||1)+')"><path d="M-30 -14 Q-8 -24 18 -18 L40 -16 Q48 -15 47 -9 Q46 -4 38 -4 L22 -4 Q30 2 26 9 Q22 15 10 13 L-30 14Z" fill="'+sk+'" stroke="'+ss+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M-30 -14 L-62 -14 L-62 14 L-30 14Z" fill="#5C8FCB" stroke="#3D6A9C" stroke-width="2"/></g>'}
function arrow(x1,y1,x2,y2,col,w){col=col||'var(--lb-sci)';w=w||7;const a=Math.atan2(y2-y1,x2-x1),L=18;
 return '<g><path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M'+(x2-L*Math.cos(a-.5)).toFixed(1)+' '+(y2-L*Math.sin(a-.5)).toFixed(1)+' L'+x2+' '+y2+' L'+(x2-L*Math.cos(a+.5)).toFixed(1)+' '+(y2-L*Math.sin(a+.5)).toFixed(1)+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'}
function shadow(cx,y,rx){return '<ellipse cx="'+cx+'" cy="'+y+'" rx="'+rx+'" ry="7" fill="var(--w-shadow)"/>'}
function bgTop(){let g='<rect x="-3000" y="-3000" width="7000" height="7000" fill="var(--w-top)"/>';
 for(let i=0;i<14;i++)g+='<path d="M-3000 '+(-40+i*46)+' Q480 '+(-30+i*46+(i%2?10:-10))+' 4000 '+(-40+i*46)+'" stroke="var(--w-grain)" stroke-width="1.4" fill="none" opacity=".28"/>';
 return g}
function rnd(i,s){const h=Math.sin(i*12.9898+(s||0)*78.233)*43758.5453;return h-Math.floor(h)}
function itemArtAt(k,x,y){return '<g transform="translate('+x+' '+y+') scale(1.4)">'+itemArt(k)+'</g>'}
function toolsScene(list,anim){let b='';if(NAR)list.forEach(it=>LEG.push([null,it[1]]));const n=list.length,cols=n<=4?n:n<=6?3:4,rows=Math.ceil(n/cols),cw=200,ch=176,gx=18,gy=18;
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
/* ───────── 생물 그림(교과서 버전 앱 u2-3의 생물 카드 그림을 그대로 옮김 — 직접 그린 SVG, 가운데 (0,0) 약 90×70) ───────── */
const ART=(function(){
const bird=(b,h,w,o)=>{o=o||{};return '<path d="M-30 6 q6 -24 32 -20 q20 2 26 14 l14 -2 l-12 10 q-10 16 -36 14 q-22 -2 -24 -16z" fill="'+b+'" stroke="#333" stroke-width="1.5"/>'+
  '<circle cx="22" cy="-12" r="11" fill="'+h+'" stroke="#333" stroke-width="1.5"/>'+(o.cheek?'<ellipse cx="24" cy="-9" rx="6" ry="4" fill="'+o.cheek+'"/>':'')+'<circle cx="26" cy="-14" r="2" fill="#111"/>'+
  '<path d="M32 -12 l'+(o.beak||10)+' 3 l-'+(o.beak||10)+' 3z" fill="'+(o.bk||'#e8a23a')+'"/><path d="M-6 -4 q-18 2 -24 14 q16 -2 26 -6z" fill="'+w+'" stroke="#333" stroke-width="1"/>'+
  '<path d="M-30 6 l-14 '+(o.tail||4)+' l4 6z" fill="'+w+'"/><path d="M0 22 v10 M8 22 v10" stroke="#a66" stroke-width="2"/>'+(o.belly?'<path d="M-14 10 q14 10 34 0" fill="none" stroke="'+o.belly+'" stroke-width="7" stroke-linecap="round"/>':'')};
const tree=(c,t)=>'<rect x="-6" y="0" width="12" height="34" fill="#8a5a2b"/><circle cx="-16" cy="-8" r="18" fill="'+c+'"/><circle cx="16" cy="-8" r="18" fill="'+c+'"/><circle cx="0" cy="-24" r="22" fill="'+c+'"/>'+(t||'');
return {
 '토끼':'<ellipse cx="0" cy="8" rx="26" ry="18" fill="#f2efe8" stroke="#555" stroke-width="1.5"/><circle cx="20" cy="-8" r="12" fill="#f2efe8" stroke="#555" stroke-width="1.5"/><path d="M14 -18 q-4 -22 2 -24 q6 2 2 24z M22 -18 q2 -22 9 -22 q4 4 -3 24z" fill="#f2efe8" stroke="#555" stroke-width="1.5"/><circle cx="24" cy="-9" r="2" fill="#c33"/><circle cx="-26" cy="4" r="5" fill="#fff" stroke="#555"/>',
 '족제비':'<path d="M-40 4 q-8 -12 4 -10 q20 -6 44 -4 q16 0 20 -8 q12 -4 14 6 q-2 10 -14 10 q-30 10 -60 10z" fill="#c9862f" stroke="#6b3d16" stroke-width="1.5"/><circle cx="36" cy="-12" r="2" fill="#111"/><path d="M-40 4 q-14 -2 -12 -12" stroke="#6b3d16" stroke-width="6" stroke-linecap="round"/><path d="M-20 12 v8 M14 12 v8" stroke="#6b3d16" stroke-width="3"/>',
 '매':bird('#8a7563','#8a7563','#5e4b3c',{beak:7,bk:'#e0b23a',belly:'#e8dccb',cheek:'#3d3027'}),
 '직박구리':bird('#8f969e','#9aa1a8','#6d747c',{cheek:'#9a5b3e',belly:'#c9ced2'}),
 '오리':'<ellipse cx="-4" cy="8" rx="30" ry="16" fill="#a77b52" stroke="#4b3524" stroke-width="1.5"/><circle cx="22" cy="-12" r="11" fill="#2f7a4a" stroke="#1f3d2a" stroke-width="1.5"/><path d="M31 -12 q12 0 14 4 q-8 4 -14 2z" fill="#e3b23a"/><circle cx="24" cy="-15" r="2" fill="#111"/><path d="M-10 0 q12 -6 24 4" stroke="#3b5ea8" stroke-width="5" fill="none"/><path d="M18 -2 h10" stroke="#fff" stroke-width="3"/>',
 '개구리':'<ellipse cx="0" cy="8" rx="24" ry="16" fill="#6cbf4a" stroke="#2f6a2a" stroke-width="1.5"/><circle cx="-10" cy="-8" r="7" fill="#6cbf4a" stroke="#2f6a2a" stroke-width="1.5"/><circle cx="10" cy="-8" r="7" fill="#6cbf4a" stroke="#2f6a2a" stroke-width="1.5"/><circle cx="-10" cy="-9" r="3" fill="#111"/><circle cx="10" cy="-9" r="3" fill="#111"/><path d="M-10 6 q10 6 20 0" stroke="#2f6a2a" stroke-width="1.5" fill="none"/><path d="M-22 16 q-10 4 -14 12 M22 16 q10 4 14 12" stroke="#2f6a2a" stroke-width="4" stroke-linecap="round"/>',
 '애벌레':'<g fill="#8cc63f" stroke="#4a7a1a" stroke-width="1.2">'+[-30,-18,-6,6,18].map((x,i)=>'<circle cx="'+x+'" cy="'+(i%2?2:0)+'" r="8"/>').join('')+'<circle cx="30" cy="-4" r="9" fill="#9bd14a"/></g><circle cx="33" cy="-6" r="1.8" fill="#111"/>',
 '산수유':tree('#7aa64a','<g fill="#ffd23f"><circle cx="-16" cy="-12" r="4"/><circle cx="6" cy="-30" r="4"/><circle cx="18" cy="-6" r="4"/><circle cx="-2" cy="-10" r="4"/></g><g fill="#d62f2f"><ellipse cx="-20" cy="2" rx="3" ry="4"/><ellipse cx="14" cy="8" rx="3" ry="4"/></g>'),
 '토끼풀':'<path d="M0 30 v-28" stroke="#4f8f3a" stroke-width="3"/><g fill="#5cae4a" stroke="#2f6a2a" stroke-width="1.2"><path d="M0 0 q-22 -8 -14 -22 q10 -4 14 22z"/><path d="M0 0 q22 -8 14 -22 q-10 -4 -14 22z"/><path d="M0 0 q-14 -20 0 -28 q14 8 0 28z"/></g><circle cx="-24" cy="-26" r="9" fill="#fff" stroke="#ccc"/><path d="M-24 -18 v40" stroke="#4f8f3a" stroke-width="2"/>'}})();
/* 생물 카드: 흰 카드(실제 종이 카드라 어두운 화면에서도 흰색) */
const CW=58,CH=44;
function cardArt(nm,x,y,o){o=o||{};const st=o.pick?'#D99A00':o.hl?'#D99A00':'#2F7D4A',sw=o.pick?5:3;
 let g='<g'+(o.anim?' '+o.anim.trim():'')+' opacity="'+(o.dim?.38:1)+'"><rect x="'+(x-CW)+'" y="'+(y-CH+4)+'" width="'+2*CW+'" height="'+2*CH+'" rx="14" fill="rgba(40,30,20,.16)"/><rect x="'+(x-CW)+'" y="'+(y-CH)+'" width="'+2*CW+'" height="'+2*CH+'" rx="14" fill="'+(o.pick?'#FFF3C4':'#FFFFFF')+'" stroke="'+st+'" stroke-width="'+sw+'"/>'+
  '<g transform="translate('+x+' '+(y-11)+') scale(.64)">'+ART[nm]+'</g><text x="'+x+'" y="'+(y+35)+'" text-anchor="middle" font-size="19" font-weight="800" fill="#15313D">'+nm+'</text></g>';
 if(o.ring)g+='<rect class="lb-a-pulse" x="'+(x-CW-9)+'" y="'+(y-CH-9)+'" width="'+(2*CW+18)+'" height="'+(2*CH+18)+'" rx="20" fill="none" stroke="var(--lb-sci)" stroke-width="5"/>';
 if(o.hit)g='<g class="lb-hit" role="button" tabindex="0" data-node="'+nm+'" data-f="nd'+CARDS.indexOf(nm)+'" aria-pressed="'+!!o.pick+'" aria-label="'+nm+' 카드'+(o.pick?', 골랐어요':'')+'"><rect class="lb-hitc" x="'+(x-CW-4)+'" y="'+(y-CH-4)+'" width="'+(2*CW+8)+'" height="'+(2*CH+8)+'" rx="16" fill="transparent"/>'+g+'</g>';
 return g}
/* 먹이 → 먹는 생물 화살표(카드 가장자리에서 끊음) */
function relArrow(A,B,o){o=o||{};const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
 const cut=(u,v)=>Math.min(Math.abs(u)>1e-6?(CW+5)/Math.abs(u):1e9,Math.abs(v)>1e-6?(CH+5)/Math.abs(v):1e9);const c=cut(ux,uy);
 const x1=A[0]+ux*c,y1=A[1]+uy*c,x2=B[0]-ux*c,y2=B[1]-uy*c,a=Math.atan2(uy,ux),H=15,col=o.col||'#C0392B',w=o.w||4;
 const hx=x2-H*Math.cos(a-.45),hy=y2-H*Math.sin(a-.45),kx=x2-H*Math.cos(a+.45),ky=y2-H*Math.sin(a+.45);
 return '<g'+(o.anim||'')+'><path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="'+col+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="9 7"':'')+' stroke-linecap="round"/><path d="M'+hx.toFixed(1)+' '+hy.toFixed(1)+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+' L'+kx.toFixed(1)+' '+ky.toFixed(1)+'Z" fill="'+col+'" stroke="'+col+'" stroke-width="2" stroke-linejoin="round"/></g>'}
/* 모형 판: 종이 판 위에 카드와 화살표. P 자리, edges [[먹이, 먹는 생물]…], o: gone(뺀 카드) · fade(치우는 중) · pick · hit · hl · newE · lift */
function boardPaper(x,y,w,h){return '<rect x="'+(x+4)+'" y="'+(y+6)+'" width="'+w+'" height="'+h+'" rx="20" fill="rgba(40,30,20,.18)"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="20" fill="var(--w-paper)" stroke="var(--w-kraft-s)" stroke-width="2"/>'}
function modelG(P,edges,o){o=o||{};let g='';const gone=o.gone,fade=o.fade;
 edges.forEach(e=>{if(!P[e[0]]||!P[e[1]])return;const touch=gone&&(e[0]===gone||e[1]===gone);if(touch&&!fade)return;
  const nw=o.newE&&o.newE===e[0]+'>'+e[1];
  const hk=o.hawk&&e[1]==='매';g+=relArrow(P[e[0]],P[e[1]],{anim:touch?an('lb-a-out',.2):nw||(o.back&&(e[0]===o.back||e[1]===o.back))?an('lb-a-fade',.4):'',col:nw?'#1E8A4C':hk?'#1E7A9C':null,w:nw||hk?6:4})});
 for(const nm in P){if(gone===nm&&!fade){if(o.ghost)g+='<rect x="'+(P[nm][0]-CW)+'" y="'+(P[nm][1]-CH)+'" width="'+2*CW+'" height="'+2*CH+'" rx="14" fill="none" stroke="var(--w-kraft-s)" stroke-width="2.5" stroke-dasharray="8 7"/>';continue}
  const [x,y]=P[nm];g+=cardArt(nm,x,y,{pick:o.pick===nm,hit:o.hit,ring:o.ring===nm||(o.hawk&&nm==='매'),anim:gone===nm&&fade?an('lb-a-out',.3):o.back===nm?an('lb-a-pop',0):o.pop?an('lb-a-pop',.1+CARDS.indexOf(nm)*.12):'',dim:o.dim&&o.dim!==nm})}
 return g}
/* 판 하나: 복잡한 모형(800×460) · 단순한 모형(가운데 한 줄) */
function boardWeb(edges,o){return boardPaper(0,0,800,460)+modelG(POS,edges,o)}
function boardSimple(edges,o){return boardPaper(290,0,220,460)+modelG(SPOS,edges,o)}
/* 두 판 나란히(단순 왼쪽 · 복잡 오른쪽) — 이름표는 판 위 */
function boardsBoth(o){o=o||{};return bgTop()+'<g transform="translate(-230 50)">'+boardSimple(SREL,o)+mini(400,-22,'단순한 모형',24)+'</g><g transform="translate(330 50)">'+boardWeb(REL,o)+mini(400,-22,'복잡한 모형',24)+'</g>'}

/* ───────── 무씨 실험: 위에서 본 페트리 접시 ───────── */
const A_COL='var(--lb-a)',B_COL='var(--lb-b)';
const DX=[255,705],DY=262,DR=172;
/* 무씨(위에서): 0 그대로 · 1 부풂 · 2 뿌리만 · 3~5 떡잎이 보임(3학년 life 실험관 그림을 고침) */
function seedTop(x,y,st,i){let g='';
 if(st>=2)g+='<path d="M'+(x+8)+' '+(y+5)+' q14 8 10 24" stroke="var(--w-root)" stroke-width="4" fill="none" stroke-linecap="round"/>';
 if(st>=3){const s=st===3?1.15:st===4?1.35:1.5;
  g+='<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="8" cy="6" rx="5" ry="3.2" fill="var(--w-seed2)" transform="rotate(30 8 6)" opacity=".85"/><path d="M0 0 c-14 -2 -18 -14 -7 -17 c6 0 8 8 7 17z" fill="var(--w-leaf)" stroke="var(--w-leafs)" stroke-width="1.1"/><path d="M0 0 c14 -2 18 -14 7 -17 c-6 0 -8 8 -7 17z" fill="var(--w-leaf2)" stroke="var(--w-leafs)" stroke-width="1.1"/></g>'}
 else{const r=st>=1?10:8.5;g+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+(r*.72)+'" fill="'+(st>=1?'var(--w-seed2)':'var(--w-seed)')+'" stroke="#4A3220" stroke-width="1" transform="rotate('+((i*37)%180)+' '+x+' '+y+')"/><ellipse cx="'+(x-3)+'" cy="'+(y-2)+'" rx="3" ry="1.6" fill="var(--w-hl)" opacity=".8"/>';
  if(st===2)g+='<path d="M'+(x-6)+' '+(y-3)+' l5 7" stroke="#E8DCC0" stroke-width="2"/>'}
 return g}
/* 접시 하나. o: cotton · wet · seeds(관찰 날, -1이면 무씨 없음) · lid · tag · count · marks · grow(바로 전 날) · drop(액체 넣는 중) · seedAnim */
function dish(k,o){o=o||{};const cx=DX[k],cy=DY,R=DR;let g='<ellipse cx="'+(cx+6)+'" cy="'+(cy+10)+'" rx="'+(R+8)+'" ry="'+(R+6)+'" fill="var(--w-shadow)"/>'+
 '<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="var(--w-glass)" stroke="var(--w-glass-s)" stroke-width="5"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(R-9)+'" fill="none" stroke="var(--w-rim)" stroke-width="2"/>';
 if(o.cotton){const wet=o.wet;g+='<g'+(o.cottonAnim?an('lb-a-fade',0):'')+'><circle cx="'+cx+'" cy="'+cy+'" r="'+(R-14)+'" fill="var(--w-felt)" stroke="var(--w-felt-s)" stroke-width="1.5"/>'+
  (wet?'<circle cx="'+cx+'" cy="'+cy+'" r="'+(R-14)+'" fill="var(--w-feltw)"'+(o.wetAnim?an('lb-a-wet',.5):'')+' opacity="'+(o.wetAnim?1:1)+'"/>':'');
  for(let i=0;i<7;i++)g+='<path d="M'+(cx-120+i*12)+' '+(cy-100+i*32)+' q60 -10 '+(220-i*20)+' 8" stroke="rgba(110,100,80,.13)" stroke-width="2.5" fill="none"/>';
  if(wet&&k===1)for(let i=0;i<9;i++){const a=i*2.4,rr=40+((i*53)%95);g+='<circle cx="'+(cx+Math.cos(a)*rr).toFixed(1)+'" cy="'+(cy+Math.sin(a)*rr).toFixed(1)+'" r="'+(3+i%3)+'" fill="none" stroke="var(--w-water-s)" stroke-width="1.4" opacity=".55"/>'}
  g+='</g>'}
 if(o.seeds!=null&&o.seeds>=0){const d=o.seeds,marks=o.marks||[];
  SP.forEach((p,i)=>{const x=cx+p[0],y=cy+p[1],st=seedStage(k,i,d),m=marks.indexOf(i);
   const grow=o.grow!=null&&st>=3&&seedStage(k,i,o.grow)<3;
   let s='<g'+(o.seedAnim?an('lb-a-drop',.2+i*.05):grow?an('lb-a-grow',.2+(i%5)*.08):'')+'>'+seedTop(x,y,st,i)+'</g>';
   if(m>=0)s+='<g'+(o.pop===i?an('lb-a-pop',0):'')+'><circle cx="'+(x+15)+'" cy="'+(y-22)+'" r="13" fill="'+(k?B_COL:A_COL)+'" stroke="var(--w-label)" stroke-width="2.5"/><text x="'+(x+15)+'" y="'+(y-16.5)+'" text-anchor="middle" font-size="15" font-weight="800" fill="var(--lb-onab)">'+(m+1)+'</text></g>';
   if(o.count)s='<g class="lb-hit" role="button" tabindex="0" data-seed="'+k+':'+i+'" data-f="sd'+k+'-'+i+'" aria-pressed="'+(m>=0)+'" aria-label="'+(k?'합성 세제 용액을 준':'물을 준')+' 접시 무씨 '+(i+1)+(m>=0?', '+(m+1)+'번으로 표시했어요':'')+'"><circle class="lb-hitc" cx="'+x+'" cy="'+(y-4)+'" r="24" fill="transparent"/>'+s+'</g>';
   g+=s})}
 if(o.drop)g+='<g'+an('lb-a-drip',.1)+'><path d="M'+cx+' '+(cy-60)+' c-9 12 -11 19 0 23 c11 -4 9 -11 0 -23z" fill="var(--w-water)" stroke="var(--w-water-s)" stroke-width="2"/></g>'+'<g'+an('lb-a-fade',0)+'>'+dropper(cx+20,cy-150)+'</g>';
 if(o.lid)g+='<g'+(o.lidAnim?an('lb-a-down',0,'--from:-120px'):'')+'><circle cx="'+cx+'" cy="'+(cy-4)+'" r="'+(R+5)+'" fill="rgba(214,232,242,.22)" stroke="var(--w-glass-s)" stroke-width="4"/><path d="M'+(cx-R*.55)+' '+(cy-R*.62)+' q40 -26 96 -18" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" fill="none" opacity=".6"/></g>';
 if(o.ntag)g+='<g'+(o.tagAnim?an('lb-a-pop',.6):'')+'><rect x="'+(cx-62)+'" y="'+(cy+R-34)+'" width="124" height="40" rx="6" fill="#FFFFFF" stroke="#8A7A5A" stroke-width="2"/><text x="'+cx+'" y="'+(cy+R-7)+'" text-anchor="middle" font-size="'+(k?15:20)+'" font-weight="800" fill="#2A3342">'+(k?'합성 세제 용액':'물')+'</text></g>';
 if(o.tag)g+=mini(cx,cy+R+44,k?'합성 세제 용액을 준 접시':'물을 준 접시',21);
 return g}
function dishes(o,o2){return bgTop()+dish(0,o)+dish(1,Object.assign({},o,o2||{}))}
function dropper(x,y){return '<g transform="translate('+x+' '+y+') rotate(18)"><rect x="-10" y="-74" width="20" height="34" rx="9" fill="#E2573F" stroke="#9C3424" stroke-width="2"/><path d="M-7 -42 H7 L4 30 L0 40 L-4 30Z" fill="rgba(214,232,242,.75)" stroke="#7F9BAB" stroke-width="2"/></g>'}
function tweezers(x,y,rot){return '<g transform="translate('+x+' '+y+') rotate('+(rot||-25)+')"><path d="M-4 -90 L-9 0 L-3 0 L0 -84 L3 0 L9 0 L4 -90Z" fill="#B9C2CA" stroke="#5D6B78" stroke-width="2"/></g>'}
function bottle(x,y,kind){const soap=kind==='soap',c=soap?'#D9E9F5':'#E3F2FA',cap=soap?'#7C5CB8':'#3A78C8';
 return '<g transform="translate('+x+' '+y+')"><rect x="-26" y="-60" width="52" height="96" rx="12" fill="'+c+'" stroke="#7F9BAB" stroke-width="2.5"/><rect x="-26" y="-6" width="52" height="42" rx="10" fill="var(--w-water)" opacity=".55"/>'+(soap?'<circle cx="-8" cy="-18" r="5" fill="none" stroke="#7F9BAB" stroke-width="1.6"/><circle cx="7" cy="-28" r="4" fill="none" stroke="#7F9BAB" stroke-width="1.6"/>':'')+'<rect x="-12" y="-76" width="24" height="18" rx="4" fill="'+cap+'"/><rect x="-20" y="-40" width="40" height="22" rx="4" fill="#FFFFFF" stroke="#9AA6B2" stroke-width="1.5"/></g>'}
function potArt(x,y,n){let g='<g transform="translate('+x+' '+y+')"><path d="M-70 -10 H70 L56 80 H-56Z" fill="var(--w-pot)" stroke="var(--w-pot2)" stroke-width="3"/><rect x="-78" y="-26" width="156" height="22" rx="6" fill="var(--w-pot2)"/><ellipse cx="0" cy="-14" rx="68" ry="9" fill="var(--w-soil)"/>';
 for(let i=0;i<n;i++){const sx=-48+i*(96/Math.max(1,n-1));g+='<path d="M'+sx+' -14 v-26" stroke="var(--w-leafs)" stroke-width="3"/><g transform="translate('+sx+' -40) scale(1.2)"><path d="M0 0 c-14 -2 -18 -14 -7 -17 c6 0 8 8 7 17z" fill="var(--w-leaf)" stroke="var(--w-leafs)" stroke-width="1.1"/><path d="M0 0 c14 -2 18 -14 7 -17 c-6 0 -8 8 -7 17z" fill="var(--w-leaf2)" stroke="var(--w-leafs)" stroke-width="1.1"/></g>'}
 return g+'</g>'}

/* ───────── 준비물 그림 ───────── */
function itemArt(k){const mc=(nm,x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-52" y="-38" width="104" height="76" rx="14" fill="#FFFFFF" stroke="#2F7D4A" stroke-width="3"/><g transform="translate(0 -10) scale(.5)">'+ART[nm]+'</g><text y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#15313D">'+nm+'</text></g>';
 const A={
  cards:mc('토끼풀',-30,-10,.72)+mc('개구리',0,4,.72)+mc('매',30,18,.72),
  arrows:'<g transform="translate(0 4)">'+[-26,0,26].map((y,i)=>'<g transform="translate(0 '+y+')"><rect x="-58" y="-11" width="116" height="22" rx="6" fill="#FFFFFF" stroke="#9AA6B2" stroke-width="2"/><path d="M-40 0 H34" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/><path d="M28 -8 L42 0 L28 8Z" fill="#C0392B"/></g>').join('')+'</g>',
  seeds:'<g transform="translate(0 8)"><path d="M-46 -40 H46 L40 40 H-40Z" fill="#F4E7C9" stroke="#B99E6E" stroke-width="2.5"/><rect x="-30" y="-20" width="60" height="26" rx="4" fill="#FFFFFF" stroke="#B99E6E" stroke-width="1.5"/><text y="-1" text-anchor="middle" font-size="16" font-weight="800" fill="#2A3342">무씨</text>'+[[-22,22],[-6,26],[10,20],[24,28]].map((p,i)=>seedTop(p[0],p[1],0,i)).join('')+'</g>',
  dish:'<g transform="translate(-26 4) scale(.24)">'+'<circle r="160" fill="var(--w-glass)" stroke="var(--w-glass-s)" stroke-width="12"/></g><g transform="translate(26 14) scale(.24)"><circle r="160" fill="var(--w-glass)" stroke="var(--w-glass-s)" stroke-width="12"/></g>',
  soap:bottle(0,22,'soap'),water:bottle(0,22,'water'),
  tweez:tweezers(6,44,-30),
  cotton:'<g transform="translate(0 6)"><path d="M-48 10 q-6 -30 20 -32 q10 -18 30 -8 q22 -14 36 6 q20 6 10 34 q-10 14 -40 10 q-30 8 -56 -10z" fill="#FFFFFF" stroke="#BDB4A2" stroke-width="2.5"/></g>',
  dropper:dropper(0,30),
  ntag:'<g><rect x="-50" y="-26" width="100" height="52" rx="7" fill="#FFFFFF" stroke="#8A7A5A" stroke-width="2.5"/><path d="M-34 -6 H34 M-34 8 H18" stroke="#9AA6B2" stroke-width="4" stroke-linecap="round"/></g>'};
 return A[k]||''}
