/* 강조 — 슬라이드·영상 자막·학생용 풀이가 함께 씀. 색마다 뜻이 하나:
   hl 핵심 낱말·숫자(노란 형광펜) · go 할 일과 기억할 문장(파랑) · no 위험하거나 하지 말 일(빨강). 아주 어두운 바탕(자막·필름 장)은 노랑·하늘·산호, 주황 같은 색 판 위의 흰 글은 노랑만 */
(function(G){'use strict';
const DEP=/^(수|것|거|게|때|등|뿐|만큼|대로|적|줄|데|중|채|동안|뒤|전|후|번|개|명|가지|살|초|분|시간|미터|이상|이하|정도|때문|경우|곳|일|점|쪽|사람)(은|는|이|가|을|를|에|에는|에도|도|만|의|로|까지|부터|마다|이에요|예요|이다|이나|과|와|보다|에서|에요)?[.,?!]?$/,
 MOD=/^(안|못|더|꼭|잘|한|두|세|네|다섯|여섯|이|그|저|내|제|각|매|첫|몇|왜|또|새|큰|작은|옛|온|모든|여러|어떤|다른|우리|너무|아주|바로|먼저|서로|같은|이런|그런|가장|참)$/,
 ADN=/(하는|있는|없는|되는|나는|주는|가는|오는|쓰는|받는|보는|타는|먹는|않는|같은|좋은|많은|높은|낮은|깊은|좁은|넓은|젖은|한|된|던|할|될|갈|볼|쓸|올|줄|날|난|낸|온|간|본|쓴|탄|친|큰|긴|린|진|킨|른|운)$/,AUX=/^(있|없|돼|되|해|하[고면지는여]|봐|보[고면아]|줘|주[고면세]|않|말[고아]|싶|버려|둬|놓|내요|가요|와요)/;
const NO=/(않아요|않기|않습니다|안 돼|안 되|말아요|마세요|위험|금지|다쳐|다칠|다치|아파|해로|해쳐|미끄러|넘어져|넘어질|떨어질|부딪|데어|델 수|감전|끼일|걸릴 수|나빠|폭력|범죄|못 해|못해요|큰일|무너질|휩쓸)/;
/* 파랑은 정말 할 일·기억할 말에만: 보통 설명 문장은 그대로 둠 */
const ACT=/(야 해요|야 합니다|야 돼요|알려요|알립니다|말해요|전해요|신고해요|확인해요|지켜요|약속해요|살펴요|살펴봐요|조심해요|중요해요|소중해요|멈춰요|멈추고|피해요|대피해요|기다려요|씻어요|가려요|청해요|도와요|잡아요|눌러요|열어요|닫아요|꺼요|뽑아요|걸어요|건너요|매요|써요|신어요|입어요|착용해요|사용해요|나가요|쉬어요|나눠요|나누어요|물어요|물어봐요|들어요|들어 줘요|먹어요|마셔요|놓아요|둬요|두어요|치워요|정리해요|앉아요|타요|내려요|돌려줘요|사과해요|존중해요|배려해요|실천해요|연습해요|준비해요|챙겨요|읽어요|골라요|정해요|불러요|외쳐요|거절해요|부탁해요|신청해요|기억해요|생각해요|함께해요|곁에 있어요|해 줘요|해 주세요|괜찮아요|잘못이 아니에요|낮춰요|식혀요|감싸요|묶어요|옮겨요|이용해요|참여해요|인사해요)[.!]?$/;
const KW=new WeakMap();
function keysOf(L){if(KW.has(L))return KW.get(L);const k=new Set();(L.kw||[]).forEach(x=>k.add(x));(L.ws||[]).forEach(w=>{if(w.k==='blank')(String(w.text).match(/\[(.+?)\]/g)||[]).forEach(x=>k.add(x.slice(1,-1).trim()))});const o=[...k].filter(x=>x.length>1&&!/^\d+$/.test(x)).sort((a,b)=>b.length-a.length);KW.set(L,o);return o}
function marksOf(t,L){const m=[],put=(a,b,k)=>{if(a<b&&m.length<2&&!m.some(x=>x[0]<b&&x[1]>a))m.push([a,b,k])};
 for(const k of keysOf(L)){const i=t.indexOf(k);if(i>=0)put(i,i+k.length,'hl')}
 let g=/(\S*?[가-힣A-Za-z]+?(?: [가-힣]{1,6})?)(?:이라고|라고)(?:도)? (?:해요|불러요|부르|하지요|합니다)/.exec(t);if(g){const w=t.slice(g.index+g[1].length).startsWith('라고')&&/이$/.test(g[1])&&g[1].length>2&&(g[1].charCodeAt(g[1].length-2)-44032)%28>0?1:0;put(g.index,g.index+g[1].length-w,'hl')}
 for(const x of t.matchAll(/(?:119|112|117|110|1388|1366|1331|1398)(?!\d)|\d+(?:\.\d+)?(?:초|분|번|도|미터|센티미터|cm|mm|살|킬로미터|퍼센트|%|배)/g))put(x.index,x.index+x[0].length,'hl');
 for(const x of t.matchAll(/[『「][^』」]+[』」]/g))put(x.index,x.index+x[0].length,'hl');
 if(m.length<2){let at=0,best=null;for(const q of t.match(/[^.?!]+[.?!]*["”]?\s*/g)||[]){const a=at;at+=q.length;const x=q.trimEnd();if(/\?/.test(x)||!/요[.!]?["”]?$/.test(x)||/(보세요|봐요|볼까요|[았었했였왔갔됐졌겼렸쳤]어요|[라다자]고 (해요|말해요)|라고 해요)[.!]?["”]?$/.test(x))continue;const bad=NO.test(x.split(' ').slice(-3).join(' '));if(!bad&&!ACT.test(x.replace(/["”]+$/,'')))continue;const sc=(/안 돼|않아요|말아요|위험|꼭|절대|반드시|먼저|바로|멈|알려요|도움|지켜/.test(x)?2:0)+(best?.5:0);if(!best||sc>=best[0])best=[sc,a,x]}
  if(best&&t.length>14&&(!m.length||best[0]>=2)){const ws=best[2].split(' ');let n=Math.min(ws.length,2);if(ws.length>3&&(AUX.test(ws[ws.length-1])||MOD.test(ws[ws.length-2])))n=3;while(n<ws.length-1&&n<5&&(DEP.test(ws[ws.length-n])||AUX.test(ws[ws.length-n])||/^나서$/.test(ws[ws.length-n])||MOD.test(ws[ws.length-n-1])||(ws[ws.length-n]==='닦고')))n++;const p=ws.slice(-n).join(' ').replace(/[.!"”]+$/,''),i=best[1]+best[2].lastIndexOf(p);if(n<ws.length||best[1]>0)put(i,i+p.length,NO.test(p)?'no':'go')}}
 return m.sort((a,b)=>a[0]-b[0])}
/* 줄마다 [글, 강조] 조각으로 */
function runs(lines,marks){let at=0;return lines.map(l=>{const o=[];let p=at;const e=at+l.length;for(const[a,b,k]of marks){const x=Math.max(a,p),y=Math.min(b,e);if(x>=y)continue;if(x>p)o.push([l.slice(p-at,x-at),'']);o.push([l.slice(x-at,y-at),k]);p=y}if(p<e)o.push([l.slice(p-at),'']);at=e+1;return o})}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 글 하나를 강조한 HTML로. sen이면 문장마다 묶어 줄이 문장 사이에서 바뀌게 */
function html(t,L,sen){t=String(t??'');const m=marksOf(t,L||{}),ps=sen?t.split(/(?<=[.?!]["”’']?) +/):[t];let at=0;return ps.map(p=>{at=t.indexOf(p,at);const l=runs([p],m.map(q=>[q[0]-at,q[1]-at,q[2]]))[0]||[];at+=p.length;const h=l.map(([x,k])=>k?`<b class="em ${k}">${esc(x)}</b>`:esc(x)).join('');return sen?`<span class="se">${h}</span>`:h}).join(' ')}
G.CCEM={DEP,MOD,ADN,AUX,keysOf,marksOf,runs,html,NO};
})(typeof window!=='undefined'?window:globalThis);
