/* 식 계산: 토큰 [4,'×',3] → {v 값, steps 계산 차례}. 나누어떨어지지 않거나 0보다 작아지면 err */
export const OPS = ['+', '−', '×', '÷'];
export function calc(tk) {
  let i = 0; const steps = [], op = (a, o, b) => { const v = o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b; if (o === '÷' && (b === 0 || a % b)) throw 'div'; if (v < 0) throw 'neg'; steps.push(`${a} ${o} ${b} = ${v}`); return v };
  const fac = () => { const t = tk[i++]; if (typeof t === 'number') return t; if (t !== '(') throw 'form'; const v = ex(); if (tk[i++] !== ')') throw 'form'; return v }, term = () => { let v = fac(); while (tk[i] === '×' || tk[i] === '÷') { const o = tk[i++]; v = op(v, o, fac()) } return v }, ex = () => { let v = term(); while (tk[i] === '+' || tk[i] === '−') { const o = tk[i++]; v = op(v, o, term()) } return v };
  try { const v = ex(); if (i !== tk.length) throw 'form'; return { v, steps } } catch (e) { return { err: typeof e === 'string' ? e : 'form' } }
}
export const txt = tk => tk.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
/* 주사위 둘로 만드는 식 카드 */
export function cards(d, g) { const [a, b] = d[0] >= d[1] ? d : [d[1], d[0]], L = [[a, '+', b], [a, '−', b]]; if (g > 1) { L.push([a, '×', b]); if (a % b === 0) L.push([a, '÷', b]) } return L.map(t => ({ t, ...calc(t) })) }
/* 주사위 셋으로 만들 수 있는 모든 식(컴퓨터 친구와 검사용) */
export function every(d) { const M = new Map(), P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; for (const p of P) { const [a, b, c] = p.map(i => d[i]); for (const o of OPS) for (const q of OPS) for (const t of [[a, o, b, q, c], ['(', a, o, b, ')', q, c], [a, o, '(', b, q, c, ')']]) { const r = calc(t); if (!r.err && !M.has(r.v)) M.set(r.v, t) } } return M }

/* 1~4학년: 주사위 셋 가운데 둘을 골라 만드는 모든 식(2026-12-26 수준 정비 — 어느 눈을 쓸지부터 생각하게) */
export function pairs(d, g) { const M = new Map(); [[0, 1], [0, 2], [1, 2]].forEach(([i, j]) => cards([d[i], d[j]], g).forEach(c => M.set(txt(c.t), c))); return [...M.values()] }
export const ways = (d, g) => g < 3 ? pairs(d, g).map(c => [c.v, c.t]) : [...every(d)];
/* 식 궁리: [주사위 셋, 물음 갈래] — make 목표 수를 만드는 식, two 서로 다른 식 둘, no 만들 수 없는 수 고르기 */
export function puzzle(g, kind, P, rnd = Math.random) {
  const R = n => Math.floor(rnd() * n), top = g === 1 ? 10 : 24;
  for (let z = 0; z < 4000; z++) { const d = [0, 0, 0].map(() => 1 + R(6)), W = ways(d, g), by = {}; if (new Set(d).size < 3) continue; W.forEach(([v, t]) => (by[v] = by[v] || []).push(t)); const vs = Object.keys(by).map(Number).filter(v => v > 0 && v <= top);
    if (kind === 'two') { const c = vs.filter(v => by[v].length > 1); if (c.length) { const v = c[R(c.length)]; return { kind, d, v, n: 2, all: by[v] } } continue }
    if (kind === 'make') { const c = vs.filter(v => by[v].length === 1 && !d.includes(v)); if (c.length) { const v = c[R(c.length)]; return { kind, d, v, n: 1, all: by[v] } } continue }
    const no = P.filter(v => !by[v]), yes = vs.filter(v => P.includes(v)); if (!no.length || yes.length < 3) continue; const o = []; while (o.length < 3) { const v = yes[R(yes.length)]; if (!o.includes(v)) o.push(v) } const v = no[R(no.length)]; return { kind, d, v, o: [...o, v].sort((a, b) => a - b), by } }
}
