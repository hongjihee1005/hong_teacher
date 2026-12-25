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
/* 심화: 풀이의 식을 하나씩 다시 셈하고, 수수께끼는 모든 경우를 넣어 답이 하나뿐인지, 갈래마다 한 번이라도 나왔는지 봄 */
const kinds = {}, ev = l => Function('return ' + l.replace(/,/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))(), show = process.argv.includes('deep');
const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm(a.filter((_, j) => j !== i)).map(r => [x, ...r]));
const eqs = c => c.split(' → ')[0].split(', ').every(e => { const m = e.match(/^([\d.,+−×÷ ]+) = ([\d.,]+)(?: … (\d+))?$/); if (!m) return !/ = /.test(e); const v = ev(m[1]), z = +m[2].replace(/,/g, ''); if (m[3]) { const [p, q] = m[1].split(' ÷ ').map(x => +x.replace(/,/g, '')); return z * q + +m[3] === p && +m[3] < q } return Math.abs(v - z) < 1e-9 });
let nd = 0; for (const g of [1, 2, 3, 4]) for (const s in SHOPS) for (let k = 0; k < 250; k++) { const M = maker(), P = M.prices(g, s), once = new Set(); for (let i = 0; i < 5; i++) { const c = M.hard(g, s, i, P); nd++; if (/undefined|NaN|null/.test(JSON.stringify(c))) no('심화 빈 값', c); const w = c.steps[0].want; if (Object.values(w).some(v => !(v >= 1 && v <= 21))) no('심화 개수', c);
  const T = c.steps[0].money; if (T) { let u = 0; for (let x = 0; x <= T.m; x++) if (P[T.a] * x + P[T.b] * (T.m - x) === T.T) u++; if (u !== 1) no('수수께끼 답이 여럿', [c, P]) }
  for (const q of c.steps) { if (!q.calc || !eqs(q.calc)) no('심화 식', q); if (!q.hints || q.hints.length !== 2) no('힌트', q);
    if (q.t === 'change' && (q.paid - q.total !== q.ans || q.ans <= 0)) no('심화 거스름돈', q); if (q.t !== 'num') continue;
    if (q.f.some(f => !(f.ans >= 0) || (!q.dec && f.ans % 1) || String(f.ans).replace('.', '').length > 6)) no('심화 답', q); const A = q.f[0].ans;
    if (q.f.length === 1 && !q.calc.replace(/,(?=\d{3})/g, '').match(new RegExp('(^|[^\\d.])' + String(A).replace('.', '\\.') + '($|[^\\d.])'))) no('풀이에 답이 없음', q);
    if (q.time) { const z = q.time[0] + q.time[1]; if (q.f[0].ans * 60 + q.f[1].ans !== z) no('시각', q) }
    if (q.cards) { const v = perm(q.cards).map(p => +p.join('')).filter(v => v >= 1000); if (A !== Math[q.big ? 'max' : 'min'](...v)) no('카드', q) }
    if (q.cards5) { const v = perm(q.cards5).map(p => +p.join('')).filter(v => v >= 10000); if (A !== Math.max(...v) - Math.min(...v)) no('카드', q) }
    if (q.mul && A !== Math.max(...perm(q.mul).map(([a, b, c]) => (a * 10 + b) * c))) no('카드 곱', q);
    if (q.bundle) { const [p, k, b, n] = q.bundle; let m = 1e9; for (let x = 0; x * k < n + k; x++) m = Math.min(m, b * x + p * Math.max(0, n - x * k)); if (m !== A) no('가장 싼 값', [q, m]) }
    if (q.deep === 1) { const key = g + ':' + q.k; if (once.has(key)) no('같은 갈래', q); once.add(key); const sh = kinds[key] = kinds[key] || { n: 0, q }; sh.n++ } } if (show && k === 0 && s === 'fruit') console.log(g, '주문', c.say, '|', c.steps[0].hints.join(' / ')) } }
if (show) Object.entries(kinds).forEach(([k, { q }]) => console.log(k[0], q.ask, '[' + q.f.map(f => f.ans + f.unit).join(' ') + ']', q.calc, '|', q.hints.join(' / ')));
/* 물건값이 모두 같게 나와도 멈추지 않아야 함(2학년에서 드물게 실제로 있던 일) */
for (const g of [2, 3, 4]) for (const s in SHOPS) for (let k = 0; k < 40; k++) { const M = maker(), P = M.prices(g, s); Object.keys(P).forEach(i => P[i] = 300); for (let i = 0; i < 5; i++) { const c = M.hard(g, s, i, P); if (c.steps[0].money) no('값이 같은데 값 맞추기', c) } }
console.log('심화 손님', nd, '명, 문장제 갈래', [1, 2, 3, 4].map(g => Object.keys(kinds).filter(k => k[0] == g).length).join('·'));
console.log('손님', n, '명, 문제', bad); process.exit(bad ? 1 : 0);
