/* 새 그림 층(2026-12-26~) — core·bg·props·props2(와 다른 소품) 뒤에 읽음. ① 차분한 색(살빛·표지·불은 그대로) ② 면마다 명암 ③ 사람·물건 바깥선 한 굵기 ④ C.flat=1이면 색·명암을 넣지 않음(색칠용).
   그러데이션 id는 그림마다 다르게 붙임(먼저 그린 그림을 숨겨도 색이 남도록). 규칙·점검할 것은 README.md 아래 '새 그림' */
(function(G){'use strict';const C=G.CCART,{ring}=C.h,OUT=1.9,OL='#5B4039';
/* 색에 뜻이 있어 손대지 않는 것: 표시·표지·글 */
const KEEP=/^(ok|no|ban|warn|num|q|ex|text|title|label|say|thinkb|arrow|zzz|star|heart|spark|bang|sweat|pain|music|noise|timer|rules|call|promise|sign|wetsign|wsign|bansign|mustsign|exit|kc|poster|paper|check|letter|board|banner|card|chat|phonebig|light|speed30|schoolzone|stopline|dustmeter|chart|korea|taegeuk|flagk|dokdo|map|labelfood|calendar)$/;
/* 바깥선을 두르지 않는 것: 연기·물·빛·날씨 */
const AIR=/^(floodcar|smoke|wind|dustc|rain|raincloud|cloud|sun|snowflake|lightning|puddle|bubbles|wave|wavebig|gas|fire|crack|quakel|typhoon|ice|cough|sneeze|air|steam|water2|blindspot|seawave|river)$/;
const hx=(h,i)=>parseInt(h.substr(i,2),16),V=h=>[1,3,5].map(i=>hx(h,i)),full=h=>h.length===4?'#'+[...h.slice(1)].map(x=>x+x).join(''):h;
const skin=v=>v[0]>215&&v[0]>v[1]&&v[1]>v[2]&&v[1]>165&&v[2]>125&&v[0]-v[2]<100;
const soft=h=>{h=full(h).toUpperCase();let v=V(h);const mx=Math.max(...v),mn=Math.min(...v),m=(mx+mn)/2,s=mx-mn;if(s<14||skin(v)||/^#(5B4037|38261F|5B4038|5B4039)$/.test(h))return h;const w=[232,212,180],k=s>110?.8:s>60?.86:.92;return '#'+v.map((x,i)=>Math.max(0,Math.min(255,Math.round((m+(x-m)*k)*.95+w[i]*.05))).toString(16).padStart(2,'0')).join('').toUpperCase()};
const mix=(h,k)=>'#'+V(h).map(v=>Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')).join(''),lum=h=>V(h).reduce((a,x)=>a+x/3,0);
let used;
const HX=/(fill|stroke)="(#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3})"/g,recol=(s,f)=>s.replace(HX,(m,a,h)=>`${a}="${f(h)}"`);
/* 면: 위가 밝고 아래가 어두움 */
const shadeF=s=>s.replace(/<(path|ellipse|circle|rect)([^>]*?)fill="(#[0-9A-F]{6})"([^>]*)>/g,(m,T,a,h,b)=>{const r=/ r="([\d.]+)"/.exec(a);if(/^#(FFFFFF|2A2F3A|000000|38261F)$/.test(h)||/opacity|data-n|class="[kw]"/.test(a+b)||r&&+r[1]<4)return m;const q=skin(V(h))?'s':'g';used.add(q+h.slice(1));return `<${T}${a}fill="url(#§${q}${h.slice(1)})"${b}>`});
/* 사람 옷: 조각마다가 아니라 한 벌로 이어지는 세로 명암 */
const shadeP=s=>s.replace(/(fill|stroke)="(#[0-9A-F]{6})"/g,(m,a,h)=>{const v=V(h);if(skin(v)||Math.max(...v)>247||Math.min(...v)>225||/^#(5B4037|38261F|5B4038|5B4039)$/.test(h))return m;used.add('p'+h.slice(1));return `${a}="url(#§p${h.slice(1)})"`});
const seg=(s,f,g)=>s.split(/(<!--pp-->[\s\S]*?<!--\/pp-->)/).map((x,i)=>i%2?g(x):f(x)).join('');
const defs=()=>'<defs>'+[...used].map(u=>{const h='#'+u.slice(1),K=u[0]==='s'?.35:1,L=lum(h)<110;return u[0]==='p'?`<linearGradient id="§${u}" gradientUnits="userSpaceOnUse" x1="0" y1="${L?40:215}" x2="0" y2="${L?240:400}"><stop stop-color="${mix(h,.1)}"/><stop offset="1" stop-color="${mix(h,-.13)}"/></linearGradient>`:`<linearGradient id="§${u}" x1=".25" y1="0" x2=".6" y2="1"><stop stop-color="${mix(h,.18*K)}"/><stop offset=".45" stop-color="${h}"/><stop offset="1" stop-color="${mix(h,-.14*K)}"/></linearGradient>`}).join('')+(C.defs2||'')+'</defs>';
/* 바깥선에서 뺄 것: 그림자·비치는 것·가는 선·사람 */
const thin=C.thin=s=>s.replace(/<!--pp-->[\s\S]*?<!--\/pp-->/g,'').replace(/<text[\s\S]*?<\/text>/g,'').replace(/<(path|circle|ellipse|rect)([^>]*?)\/>/g,(m,t,a)=>{const o=/ opacity="([\d.]+)"/.exec(a),w=/stroke-width="([\d.]+)"/.exec(a);return o&&+o[1]<.8||/fill="none"/.test(a)&&(!w||+w[1]<3)||/fill="#(fff|FFF|FFFFFF|ffffff)"/.test(a)&&/fill="none"/.test(a)?'':m});
/* 그림이 이미 짙은 바깥선을 가진 소품(사회·교과 책)은 선 색만 맞추고 덧두르지 않음 */
const OWN=/stroke="#(24303F|2B3442|2A2F3A|2B3038|333|3A3F4A)" stroke-width="(1\.[3-9]|2|2\.\d|3)"/gi;
C.prop=(n,s,k)=>!KEEP.test(n)&&(s.replace(/<!--pp-->[\s\S]*?<!--\/pp-->/g,'').match(OWN)||[]).length?s.replace(OWN,(m,h,w)=>`stroke="${OL}" stroke-width="${w}"`):KEEP.test(n)?'<!--k-->'+s+'<!--/k-->':AIR.test(n)?s:ring(thin(s),OL,Math.round(2*1.45/(k||1)*100)/100)+s;
/* 사람 선: 크게 늘린 만큼 되돌려 모두 같은 굵기 */
const even=x=>{const st=[1];let it=0;return x.replace(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g,(m,end,tag,at,self)=>{if(end){if(tag==='g')st.pop();return m}const k=(at.match(/scale\([^)]*\)/g)||[]).reduce((a,q)=>{const v=q.slice(6,-1).trim().split(/[ ,]+/).map(Number);return a*Math.sqrt(Math.abs(v[0]*(v[1]??v[0])))},1);if(tag==='g'&&!self){st.push(st[st.length-1]*k);if(/class="it"/.test(at))it=1;return m}
 const S=st[st.length-1]*k,w=/stroke-width="([\d.]+)"/.exec(at);if(!it||!w||!/stroke="#5b40(37|38)"/i.test(at))return m;const f=Math.min(OUT/5/S,1.7),w0=+w[1];return m.replace(w[0],`stroke-width="${(w0>10?w0-9.5+9.5*f:w0*f).toFixed(2)}"`)})};
/* 배경 가구의 가는 선 */
C.ol=(b,w=1,k=-.38)=>b.replace(/<(path|rect|circle|ellipse)([^>]*?)fill="(#[0-9A-Fa-f]{6})"([^>]*?)\/>/g,(m,t,a,h,z)=>/stroke|opacity|data-n/.test(a+z)?m:`<${t}${a}fill="${h}"${z} stroke="${mix(full(h).toUpperCase(),k)}" stroke-width="${w}" stroke-linejoin="round"/>`);
const make=spec=>{used=new Set();const FL=C.flat;const b=C.body(spec),i=b.indexOf('</g><g class="it"'),j=i<0?b.length:i+4,bg=b.slice(0,j),n=C.parse(spec)[0].split(':')[0],nb=C.BG2&&C.BG2[n];
 if(FL)return seg(even(b).replace(/<!--\/?k-->/g,''),x=>x,C.ink);
 const B=shadeF(recol(nb?C.ol(bg):bg,h=>nb?full(h).toUpperCase():soft(h))),I=even(b.slice(j)).split(/(<!--k-->[\s\S]*?<!--\/k-->)/).map((x,q)=>q%2?x:seg(recol(x,soft),shadeF,shadeP)).join('');return defs()+B+I};
/* 색칠용 사람: 흰 면·까만 선만(class k 까만 점, f 면으로 칠한 선, ck 뺌) */
C.ink=s=>{let ck=0;return s.replace(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g,(m,E,T,a,S)=>{if(ck){if(T==='g'&&!S)ck+=E?-1:1;return ''}if(T==='g'&&/class="ck"/.test(a)){if(!S)ck=1;return ''}if(E||!/^(path|circle|ellipse|rect|g)$/.test(T))return m;const c=(/class="(\w+)"/.exec(a)||[])[1]||'',o=/ opacity="/.test(a);if(o&&T!=='g')return '';return `<${T}${a.replace(/fill="(?!none)[^"]*"/,`fill="${c==='k'?'#000':c==='n'?'none':'#fff'}"`).replace(/stroke="(?!none)[^"]*"/,`stroke="${c==='f'?'#fff':'#111'}"`)}${S}>`})};
/* 사람 하나만 따로 쓸 때(인형) */
C.tint=(s,id='t')=>{used=new Set();s=shadeP(recol(s,soft));return (defs()+s).replace(/§/g,id)};
const MEM=new Map();let uid=0;const esc=C.h.esc;
C.svg=function(spec,o={}){const k=(C.flat?'f':'')+(C.look|0)+'|'+(C.calm|0)+'|'+spec;let t=MEM.get(k);if(!t){try{t=make(spec)}catch(er){if(o.strict)throw er;t=make('plain')}if(MEM.size>400)MEM.clear();MEM.set(k,t)}
 let q=5381;for(let i=0;i<k.length;i++)q=(q*33^k.charCodeAt(i))>>>0;const id='c'+q.toString(36)+(typeof document>'u'?'':'_'+(++uid))+'_';return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" class="cca ${o.cls||''}" role="img" ${o.alt?`aria-label="${esc(o.alt)}"`:'aria-hidden="true"'}>${t.replace(/§/g,id)}</svg>`};
})(typeof window!=='undefined'?window:globalThis);
