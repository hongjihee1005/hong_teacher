/* node test.mjs : 학년·가게·손님마다 300번 만들어 답을 다시 셈해 봄 */
import { SHOPS, maker, split } from './logic.js';
let n = 0, bad = 0; const seen = {}, no = (m, c) => { if (bad++ < 40) console.log('문제', m, JSON.stringify(c).slice(0, 400)) };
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
/* 활동(나누어 담기·무게·돈·고르기·그림 자료): 답이 정말 맞는지 */
const act = (q, g) => { const S = v => v.reduce((a, b) => a + b, 0);
  if (q.t === 'pack') { if (q.want.length !== q.k || S(q.want) + (q.rest || 0) !== q.total || q.want.some(v => v < 1 || v > 14) || (q.even && (new Set(q.want).size > 1 || (q.rest || 0) >= q.k))) no('나누어 담기', q) }
  if (q.t === 'load') { const w = q.goods.map(o => o.g); let ok = 0; for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) for (let c = 0; c < 8; c++) if (a * w[0] + b * w[1] + c * w[2] === q.goal && (!q.n || a + b + c === q.n)) ok++; if (!ok || q.goal > 3000) no('무게 맞추기', q) }
  if (q.t === 'pay') { if (S(q.sol) !== q.goal || (q.n && q.sol.length !== q.n) || q.sol.length > 23 || (q.few && split(q.goal, g === 4 ? undefined : [10, 50, 100, 500]).length !== q.few) || (g < 4 && q.sol.some(v => v > 500))) no('돈 맞추기', q) }
  if (q.t === 'sel') { if (q.opts.length !== 2 || q.opts[0] === q.opts[1] || !(q.ans === 0 || q.ans === 1)) no('고르기', q); const m = q.opts.map(o => o.match(/^(\d+)개에 ([\d,]+)원$/)); if (m[0]) { const v = m.map(x => +x[2].replace(/,/g, '') / +x[1]); if (v[q.ans] >= v[1 - q.ans]) no('한 개 값', q) } const e = q.opts.map(o => o.match(/10개씩 (\d+)상자와 낱개 (\d+)개$/)), h = q.opts.map(o => o.match(/^(\d+)개 봉지와 (\d+)개 봉지$/)); if (e[0] || h[0]) { const v = (e[0] || h[0]) && q.opts.map((_, i) => e[0] ? e[i][1] * 10 + +e[i][2] : +h[i][1] + +h[i][2]); if (v[q.ans] <= v[1 - q.ans]) no('더 많은 쪽', q) } const f = q.opts.map(o => o.match(/ (\d+)\/(\d+)$|([\d.]+) kg$/)); if (f[0]) { const v = f.map(x => x[3] ? +x[3] : x[1] / x[2]); if (v[q.ans] <= v[1 - q.ans]) no('크기 견주기', q) } const w = q.opts.map(o => o.match(/^(\d+)원짜리 .* (\d+)개$/)); if (w[0]) { const v = w.map(x => x[1] * x[2]); if (!(v[q.ans] <= 1000 && v[1 - q.ans] > 1000)) no('살 수 있는 쪽', q) } }
  if (q.frac) { const [a, p, b, r, d, s] = q.frac; if (Math.abs(a + p / d + s * (b + r / d) - q.f[0].ans - q.f[1].ans / d) > 1e-9 || q.f[1].ans < 1 || q.f[1].ans >= d) no('분수', q) }
  if (q.fig) { const F = q.fig; if (F.k === 'clock' && !/뒤/.test(q.calc) && q.f[0].ans % 12 * 60 + q.f[1].ans !== F.m) no('시계', q); if (F.k === 'seq' && F.v.filter(x => x === null).length !== 1) no('규칙', q); if (F.k === 'bar' && F.v.some(v => v % F.st)) no('막대', q) } };
const jq = c => { const t = JSON.stringify(c, (k, v) => k === 'fig' ? undefined : v), m = t.match(/.{0,14}(?:[013678](?:를|는 |가 |예요|와 )|[2459](?:을|은 |이에요|과 )).{0,6}/g); return m };
/* 기본 */
const mk = {}; let nm = 0; for (const g of [1, 2, 3, 4]) for (const s in SHOPS) for (let k = 0; k < 250; k++) { const M = maker(), P = M.prices(g, s), once = new Set(); for (let i = 0; i < 5; i++) { const c = M.middle(g, s, i, P); nm++; if (/undefined|NaN/.test(JSON.stringify(c))) no('기본 빈 값', c); if (jq(c)) no('조사 ' + jq(c), 0); if (c.steps[0].t !== 'pick' || Object.values(c.want).some(v => !(v >= 1 && v <= 30))) no('기본 개수', c); if (c.steps.length < 3 || c.steps.length > 5) no('단계 수', c); const T = Object.entries(c.want).reduce((a, [i, v]) => a + P[i] * v, 0);
  for (const q of c.steps) { act(q, g); if (q.t !== 'pick' || q.riddle) { if (!q.hints || q.hints.length !== 2) no('기본 힌트', q); if (!q.calc || (q.t !== 'heavy' && !eqs(q.calc))) no('기본 식', q) }
    if (q.t === 'change' && (q.total !== T || q.paid - T !== q.ans || q.ans <= 0)) no('기본 거스름돈', q); if (q.t !== 'num') continue; if (!q.deep && q.f[0].ans !== T) no('기본 값', q); if (q.f.some(f => !(f.ans >= 0) || (!q.dec && f.ans % 1) || String(f.ans).replace('.', '').length > 6)) no('기본 답', q);
    if (g === 1 && q.f[0].ans > 100) no('1학년 범위', q); if (q.f.length === 1 && !q.calc.replace(/,(?=\d{3})/g, '').match(new RegExp('(^|[^\\d.])' + String(q.f[0].ans).replace('.', '\\.') + '($|[^\\d.])'))) no('풀이에 답이 없음', q); if (q.time) { const z = q.time[0] + q.time[1]; if (q.f[0].ans * 60 + q.f[1].ans !== z) no('시각', q) }
    if (q.deep) { const key = g + ':' + q.k; if (once.has(key)) no('기본 같은 갈래', q); once.add(key); mk[key] = mk[key] || q } }
  c.steps.forEach(q => { if (!/num|pick|change/.test(q.t)) mk[g + ':' + q.t + (q.even ? 'e' : '') + (q.few ? 'f' : '')] = q }); if (process.argv.includes('mid') && k === 0 && s === 'fruit') console.log(g, '주문', c.say) } }
if (process.argv.includes('mid')) Object.entries(mk).forEach(([k, q]) => console.log(k[0], q.ask, '[' + (q.f ? q.f.map(f => f.ans + f.unit).join(' ') : JSON.stringify(q.want || q.opts || q.goal || q.ans)) + ']', q.calc, '|', q.hints.join(' / ')));
console.log('기본 손님', nm, '명, 갈래', [1, 2, 3, 4].map(g => Object.keys(mk).filter(k => k[0] == g).length).join('·'));
let nd = 0; for (const g of [1, 2, 3, 4]) for (const s in SHOPS) for (let k = 0; k < 250; k++) { const M = maker(), P = M.prices(g, s), once = new Set(); for (let i = 0; i < 5; i++) { const c = M.hard(g, s, i, P); nd++; if (/undefined|NaN|null/.test(JSON.stringify(c))) no('심화 빈 값', c); const w = c.steps[0].want; if (Object.values(w).some(v => !(v >= 1 && v <= 21))) no('심화 개수', c);
  const T = c.steps[0].money; if (T) { let u = 0; for (let x = 0; x <= T.m; x++) if (P[T.a] * x + P[T.b] * (T.m - x) === T.T) u++; if (u !== 1) no('수수께끼 답이 여럿', [c, P]) }
  if (jq(c)) no('조사 ' + jq(c), 0); for (const q of c.steps) { act(q, g); if (!q.calc || !eqs(q.calc)) no('심화 식', q); if (!q.hints || q.hints.length !== 2) no('힌트', q);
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
