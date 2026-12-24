/* node test.mjs : 학년·가게·손님마다 300번 만들어 답을 다시 셈해 봄 */
import { SHOPS, maker, split } from './logic.js';
let n = 0, bad = 0; const seen = {}, no = (m, c) => { if (bad++ < 12) console.log('문제', m, JSON.stringify(c).slice(0, 400)) };
const calc = s => { const [l, r] = s.split(' = '); if (!r || /kg|→|무거/.test(s)) return true; const v = Function('return ' + l.replace(/,/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))(); return Math.abs(v - +r.replace(/,/g, '')) < 1e-9 };
for (const g of [1, 2, 3, 4]) for (const s in SHOPS) for (let k = 0; k < 300; k++) { const M = maker(), P = M.prices(g, s); for (let i = 0; i < 5; i++) { const c = M.customer(g, s, i, P); n++;
  if (/undefined|NaN/.test(JSON.stringify(c)) || c.steps[0].t !== 'pick') no('빈 값', c); let bag = {};
  for (const q of c.steps) { if (q.t === 'pick') { bag = q.want; if (Object.values(q.want).some(v => !(v >= 1 && v <= 30))) no('개수', q) } if (q.calc && !calc(q.calc)) no('식', q);
    if (q.t === 'num') { if (q.f.some(f => !(f.ans >= 0) || (!q.dec && f.ans % 1))) no('답', q); if (q.f.length === 1 && !q.calc.endsWith(String(q.f[0].ans)) && !/→|\+ \d+ = 10$/.test(q.calc) && q.f[0].ans < 10000) no('식 끝', q); if (q.f[0].unit === '원' && !q.given) { const t = Object.entries(bag).reduce((a, [i, v]) => a + P[i] * v, 0); if (t !== q.f[0].ans) no('값', [q, bag, P]) } if (q.given && q.given.reduce((a, b) => a + b, 0) !== q.f[0].ans) no('낸 돈', q) }
    if (q.t === 'change') { const t = Object.entries(bag).reduce((a, [i, v]) => a + P[i] * v, 0); if (t !== q.total || q.paid - t !== q.ans || q.ans <= 0 || (g < 4 && q.ans > 1000)) no('거스름돈', q); split(q.ans) }
    if (q.f && q.f.length === 1 && g === 1 && q.f[0].ans > 18) no('1학년 범위', q) }
  if (k === 0 && s === (g < 3 ? 'fruit' : i % 2 ? 'paper' : 'fruit')) { console.log(g, i, c.say); c.steps.forEach(q => q.t !== 'pick' && console.log('    ', q.ask || '거스름돈', '|', q.calc, '|', q.hints.join(' / '))) } } }
console.log('손님', n, '명, 문제', bad); process.exit(bad ? 1 : 0);
