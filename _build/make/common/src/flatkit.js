/* 평면 그림 도우미(직접 그린 SVG, 판 800×400) — flat.js가 씀 */
const FK=(function(){
 const f=(n,d)=>(+n).toFixed(d==null?1:d);
 const wob=(cx,cy,r,s,k,ry)=>{let d='';for(let i=0;i<=24;i++){const a=i/24*6.2832,q=1+(k||.1)*(Math.sin(a*2+s)*.6+Math.sin(a*3+s*2)*.4);d+=(i?'L':'M')+f(cx+Math.cos(a)*r*q)+' '+f(cy+Math.sin(a)*(ry||r)*q)}return d+'z'};
 const at=(x,y,b,s)=>'<g transform="translate('+f(x)+' '+f(y)+')'+(s?' scale('+s+')':'')+'">'+b+'</g>';
 let BIG=0;const lb=(x,y,t,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" class="fl-t" font-size="'+(BIG&&!s?32:s||22)+'" font-weight="800">'+t+'</text>';
 const arrow=d=>'<path d="'+d+'" fill="none" stroke="#1F8060" stroke-width="7" stroke-linecap="round" marker-end="url(#flA)"/>';
 const lump=(x,y,r,c,s)=>'<ellipse cx="'+x+'" cy="'+f(y+r*.78)+'" rx="'+f(r*1.15)+'" ry="'+f(r*.2)+'" fill="#3A2410" opacity=".16"/><path d="'+wob(x,y,r,s,.13,r*.84)+'" fill="'+c+'" stroke="#5B4632" stroke-opacity=".5" stroke-width="2"/><path d="'+wob(x-r*.25,y-r*.3,r*.3,s,.2,r*.16)+'" fill="#fff" opacity=".28"/>';
 const pen=(x,y,c,mk,a)=>'<g transform="translate('+f(x)+' '+f(y)+') rotate('+(a==null?40:a)+')"><path d="M-2 0L-7 -22H7L2 0z" fill="#D7DADD" stroke="#5B4632" stroke-opacity=".5"/><path d="M-2.500 0L-3.500 -8H3.500L2.500 0z" fill="'+c+'"/><path d="M-7 -22L-13 -44H13L7 -22z" fill="'+c+'" stroke="#5B4632" stroke-opacity=".5"/><rect x="-14" y="-168" width="28" height="124" rx="4" fill="'+(mk?'#FAFAF8':'#3A3E45')+'" stroke="#5B4632" stroke-opacity=".5"/><rect x="-14.500" y="-120" width="29" height="26" fill="'+c+'"/><rect x="-12" y="-186" width="24" height="19" rx="4" fill="'+c+'" stroke="#5B4632" stroke-opacity=".5"/></g>';
 const sci=(x,y,a,s)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+(s||1)+')" stroke="#5B4632" stroke-opacity=".6" stroke-width="1.500"><path d="M-3 8L10 -88 17 -80 9 10z" fill="#C9CFD4"/><path d="M3 8L-10 -88 -17 -80 -9 10z" fill="#DDE1E4"/><circle r="3.500" fill="#7D868E"/><g fill="none" stroke="#E2674A" stroke-width="8" stroke-opacity="1"><ellipse cx="-16" cy="38" rx="12" ry="18" transform="rotate(14 -16 38)"/><ellipse cx="16" cy="38" rx="12" ry="18" transform="rotate(-14 16 38)"/><path d="M-6 6L-12 20M6 6L12 20"/></g></g>';
 const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="'+c+'" stroke="#5B4632" stroke-opacity=".5" stroke-width="2"/>';
 let N=0;const COLS=i=>'<defs><marker id="'+i+'" markerWidth="4" markerHeight="4" refX="1.600" refY="2" orient="auto"><path d="M0 0L4 2L0 4z" fill="#1F8060"/></marker></defs>';
 /* 화살표 머리 이름은 그림마다 다르게: 같은 이름이면 숨은 화면 그림의 것을 찾아 인쇄에서 사라짐 */
 const svg=(b,o)=>{const i='flA'+(++N);return'<svg viewBox="0 0 800 '+(o.h||400)+'" role="img" aria-label="'+(o.t||'')+'">'+COLS(i)+b.split('url(#flA)').join('url(#'+i+')')+'</svg>'};
 return{f,wob,at,lb,arrow,lump,pen,sci,box,svg,big(v){BIG=!!v}}})();
