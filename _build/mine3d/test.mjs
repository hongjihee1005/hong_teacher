/* node --experimental-default-type=module _build/mine3d/test.mjs : 학년·깊이·문제마다 400번 만들어 검산식(c)으로 답을 다시 셈함 */
import { BANK, make, rocks, ORE, pay, right } from './logic.js';
let n = 0, bad = 0; const no = (m, q) => { if (bad++ < 15) console.log('문제', m, JSON.stringify(q)) };
const show = process.argv[2] === 'show';
for (const g of [3, 4, 5, 6]) for (let l = 1; l <= 4; l++) { const B = BANK[g][l - 1];
  for (const s of [1, 2]) { if (new Set(B.filter(q => q[1] === s).map(q => q[0])).size < 2 || B.filter(q => q[1] === s).length < 3) no(`${g}학년 ${l}층 ${s}학기 종류가 적음`, ''); for (let k = 0; k < 50; k++) if (rocks(g, l, s).length !== 3 || rocks(g, l, 0).length !== 3) no('바위 수', [g, l, s]) }
  B.forEach((_, i) => { for (let k = 0; k < 400; k++) { const q = make(g, l, i); n++;
    if (/undefined|NaN|Infinity|@/.test(JSON.stringify(q)) || q.ans.some(a => a == null) || !q.hint || !q.sol) no('빈 값', q);
    if (/\d\.\d{5,}|e-\d/.test(q.ask + q.sol)) no('긴 소수', q);
    if (q.chk && !q.c && !q.chk()) no('생각하기 답', q); if (q.tp === '생각하기' && q.ch) { if (q.ch.length !== 4 || new Set(q.ch).size !== 4 || !q.sol.replace(/[은는을를]/g, '').includes(q.ch[q.ans[0]].replace(/[은는을를]/g, ''))) no('생각하기 고르기', q); const val = e => { e = e.replace(/,/g, ''); try { return /^[\d ()+−×÷]+$/.test(e) ? Function('return ' + e.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))() : null } catch (x) { return null } }, r = val(q.ch[q.ans[0]]); if (/값이 같은 식/.test(q.ask)) { const t = val(q.ask.match(/^[\d ×]+/)[0]); if (q.ch.some((e, j) => (val(e) === t) !== (j === q.ans[0]))) no('값이 같은 식이 하나가 아님', q) } if (/알맞은 식|구하는 식/.test(q.ask) && q.ch.some((e, j) => j !== q.ans[0] && Math.abs(val(e) - r) < 1e-9)) no('다른 식도 맞음', q); if (show && k < 1) console.log(g, l, q.ask, '|', q.ch.join(' / '), '|', q.sol); continue }
    if (q.ch) { if (q.ch.length !== 4 || new Set(q.ch).size !== 4 || !q.sol.includes(q.ch[q.ans[0]])) no('고르기', q); const v = q.ch.map(t => { const m = t.match(/\{(\d+)\/(\d+)\}/); return m[1] / m[2] }); if (Math.max(...v) !== v[q.ans[0]]) no('고르기 답', q); continue }
    if ((q.out.match(/#/g) || []).length !== q.ans.length) no('칸 수', q); if (q.ans.some(a => a < 0 || String(a).length > 10 || Math.abs(a - +a.toFixed(3)) > 1e-9)) no('답 모양', q);
    const ev = e => Function('return ' + e)();
    if (Array.isArray(q.c)) q.c.forEach((e, j) => Math.abs(ev(e) - q.ans[j]) > 1e-9 && no('검산', q));
    else { const a = q.ans, v = q.out.includes('#{#/#}') ? a[0] + a[1] / a[2] : q.out.includes('{#/#}') ? a[0] / a[1] : a[0]; if (Math.abs(ev(q.c) - v) > 1e-9) no('검산', q); if (/\{#\/#\}/.test(q.out)) { const [x, y] = a.slice(-2); if (x >= y || x < 1) no('진분수', q); if (!/분모는/.test(q.ask) && (() => { let p = x, r = y; while (r) [p, r] = [r, p % r]; return p })() !== 1) no('기약', q) } }
    if (!right(q, q.ans.map(String))) no('맞춤', q); if (show && k < 2) console.log(g, l, q.tp, '|', q.ask, '|', q.out, q.ans.join(), '|', q.sol, '|', q.hint) } }) }
for (const o in ORE) for (const t of [0, 1]) for (const s of [0, 3, 6, 10]) for (const x of [5, 500]) { const p = pay(o, x, s, t); if (p.sum % 10 || p.sum < 50 || p.sum !== p.base + p.fast + p.pick) no('값', p) }
console.log('문제', n, '개, 잘못', bad); process.exit(bad ? 1 : 0);
