import { SCI, ask, right } from './quiz.js';
let bad = 0, n = 0; const all = new Set();
for (const g of [3, 4, 5, 6]) SCI[g].forEach((L, l) => { if (L.length !== 10) { bad++; console.log(g, l, L.length) } L.forEach(q => { n++; const o = [q[2], ...q[3]]; if (q.length !== 5 || new Set(o).size !== 4 || all.has(q[1]) || !/[요?]$/.test(q[1]) || !q[4]) { bad++; console.log('문제', g, l, q[1]) } all.add(q[1]) }) });
let m = 0; const kinds = {}; for (const g of [3, 4, 5, 6]) for (const l of [0, 1, 2]) { const s = new Set(); for (let i = 0; i < 1500; i++) { const q = ask('math', g, l); m++; if (!q || !right(q, q.ans.map(String))) { bad++; console.log('수학', g, l, q) } else s.add(q.tp + q.lv); const c = ask('sci', g, l); if (c.ch.length !== 4 || SCI[g][l].find(x => x[1] === c.ask)[2] !== c.ch[c.ok]) bad++ } kinds[g + '-' + l] = s.size }
console.log('과학', n, '수학', m, '갈래', JSON.stringify(kinds), '잘못', bad);
