/* 1학년 2학기 4단원 덧셈과 뺄셈(2)([2수01-06]·[2수01-07]) — 10을 넘는 한 자리 수의 셈 */
var UNIT = { id: 'v4', no: 4, name: '덧셈과 뺄셈(2)', c: ['#E6F3E4', '#D5E9D2', '#BFDABB'], L: [
  { t: '10을 만들어 덧셈하기', eq: [8, '+', 5], end: '10을 먼저 만들어 덧셈을 했어요.', S: [{ a: 'add10', x: 9 }, { a: 'add10', x: 8 }, { a: 'add10', x: [5, 7] }] },
  { t: '덧셈하기', eq: [6, '+', 7], end: '10을 넘는 덧셈을 했어요.', S: [{ a: 'add10' }, { a: 'quiz', g: ['ad'] }, { a: 'quiz', g: ['ad'] }] },
  { t: '덧셈의 규칙', nums: [11, 12, 13], end: '덧셈식을 차례로 놓고 규칙을 찾았어요.', S: [{ a: 'chain', k: 0 }, { a: 'chain', k: 2 }, { a: 'quiz', g: ['ad'] }] },
  { t: '10에서 빼어 뺄셈하기', eq: [13, '-', 9], end: '10에서 먼저 빼고 남은 것을 더했어요.', S: [{ a: 'sub10', x: 9 }, { a: 'sub10', x: 8 }, { a: 'sub10', x: [5, 7] }] },
  { t: '뺄셈하기', eq: [15, '-', 7], end: '십몇에서 몇을 빼는 뺄셈을 했어요.', S: [{ a: 'sub10' }, { a: 'quiz', g: ['sb'] }, { a: 'quiz', g: ['sb'] }] },
  { t: '뺄셈의 규칙', nums: [9, 8, 7], end: '뺄셈식을 차례로 놓고 규칙을 찾았어요.', S: [{ a: 'chain', k: 1 }, { a: 'quiz', g: ['ad', 'sb'] }, { a: 'quiz', g: ['sb', 'ad'], q: 5 }] }] };
UNIT.V = function (s, r) {
  ['look', 'sum', 'left', 'calc', 'fill10', 'teen', 'chain', 'chno', 'recount'].forEach(k => s(W[k]())); [0, 1, 2].forEach(k => { s(W.chq(k)); s(W.chok(k)) }); r(0, 9, n => { s(NA[n]); s(SI[n]); if (n > 4) s(W.take(12, n)) }); s(NA[10]);
  r(2, 9, a => r(11 - a, 9, b => { s(W.eq(a, '+', b)); s(W.eq(a + b, '-', b)) }))
};
