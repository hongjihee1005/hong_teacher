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
