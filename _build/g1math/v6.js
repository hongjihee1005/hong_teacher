/* 1학년 2학기 6단원 덧셈과 뺄셈(3)([2수01-06]) — 받아올림·받아내림이 없는 두 자리 수의 셈 */
var UNIT = { id: 'v6', no: 6, name: '덧셈과 뺄셈(3)', c: ['#F6EFD6', '#EDE3BE', '#DFD2A0'], L: [
  { t: '몇십몇과 몇의 덧셈', eq: [24, '+', 3], end: '낱개끼리 모아 덧셈을 했어요.', S: [{ a: 'addb', g: 'a1' }, { a: 'addb', g: 'a1' }, { a: 'quiz', g: ['a1'] }] },
  { t: '두 자리 수끼리의 덧셈', eq: [32, '+', 15], end: '묶음끼리, 낱개끼리 더했어요.', S: [{ a: 'addb', g: 'aa' }, { a: 'addb', g: 'a2' }, { a: 'quiz', g: ['aa', 'a2'] }] },
  { t: '몇십몇에서 몇 빼기', eq: [27, '-', 4], end: '낱개에서 낱개를 뺐어요.', S: [{ a: 'subb', g: 'b1' }, { a: 'subb', g: 'b1' }, { a: 'quiz', g: ['b1'] }] },
  { t: '두 자리 수끼리의 뺄셈', eq: [46, '-', 23], end: '묶음끼리, 낱개끼리 뺐어요.', S: [{ a: 'subb', g: 'bb' }, { a: 'subb', g: 'b2' }, { a: 'quiz', g: ['bb', 'b2'] }] },
  { t: '이야기를 식으로', th: [['apple', 4, 22, 40], ['mandarin', 52, 24, 42]], end: '이야기를 식으로 나타내어 풀었어요.', S: [{ a: 'wp', w: 0 }, { a: 'wp', w: 1 }, { a: 'wp', w: 2 }] },
  { t: '덧셈과 뺄셈 모두 하기', eq: [35, '?', 12], end: '두 자리 수의 덧셈과 뺄셈을 모두 할 수 있어요.', S: [{ a: 'quiz', g: ['a2', 'b2'] }, { a: 'wp', w: 0 }, { a: 'quiz', g: ['a1', 'b1', 'aa', 'bb', 'a2'], q: 5 }] }] };
UNIT.V = function (s, r) {
  ['look', 'sum', 'left', 'calc', 'gather', 'g10', 'g1', 'g2'].forEach(k => s(W[k]())); [0, 1].forEach(i => s(W.enough(i))); [0, 1, 2].forEach(w => { s(W.wp(w, 1, 1)); s(W.wpno(w)) }); s(W.opread('+')); s(W.opread('-')); r(0, 9, n => { s(NA[n]); s(SI[n]); if (n) s(sn(n * 10)) });
  r(1, 99, n => { if (n > 9 || n) s(W.makeok(n)) }); r(0, 8, t => r(0, 8, d => { if (t || d) s(W.takeb(t * 10 + d)) }))
};
