/* 화면에서 만들어질 수 있는 영어를 모두 늘어놓음 → build.py가 넣지 않는 말(ban.py)을 찾음 */
var AR=function(p,n){return n?p.flatMap((x,i)=>AR(p.filter((_,j)=>j!=i),n-1).map(y=>x+y)):['']},put=(b,p,ks)=>ks.map(g=>b.map((x,i)=>i===p?g:x).join(''));
console.log(JSON.stringify(window.LANES.flatMap(l=>[
 ...l.houses.flatMap(h=>h.pt?h.on.flatMap(w=>AR(h.pt[w].concat(h.dx.filter(g=>!h.pt[w].includes(g))),h.pt[w].length)):h.on.flatMap(o=>h.mx?[h.mx[0]+o+h.mx[1]]:h.alt.map(a=>o+a))),
 ...l.story.map(s=>s.t),...window.CH[l.id],...window.NW[l.id],
 ...window.STEPS(l.id).flatMap(s=>put(s.b,s.p,s.bank)),
 ...l.houses.flatMap(h=>h.on.flatMap(o=>{var b=window.TOK(h.pt?o:h.mx?h.mx[0]+o+h.mx[1]:o+h.id);return b.flatMap((_,p)=>put(b,p,window.BANK(b,p,[])))}))]).concat(window.PL.map(p=>p[1]))));
