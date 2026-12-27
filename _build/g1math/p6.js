/* 2학년 1학기 6단원 곱셈([2수01-10]) */
var UNIT = { id: 'p6', no: 6, name: '곱셈', c: ['#F6EFD6', '#EDE3BE', '#DFD2A0'], L: [
  { t: '여러 가지 방법으로 세기', nums: [3, 6, 9], end: '뛰어 세고 묶어 세어 빠르게 셌어요.', S: [{ a: 'skc', n: 2 }, { a: 'skc', n: 5 }, { a: 'skc', n: [3, 4] }] },
  { t: '묶어 세기', th: [['plate', 0, 0, 47], ['plate', 52, 0, 47], ['plate', 26, 48, 47], ['straw', 8, 11, 15], ['straw', 24, 11, 15], ['straw', 60, 11, 15], ['straw', 76, 11, 15], ['straw', 34, 59, 15], ['straw', 50, 59, 15]], end: '몇씩 몇 묶음인지 말했어요.', S: [{ a: 'grp', n: 3 }, { a: 'grp', n: 4 }, { a: 'arr' }] },
  { t: '몇의 몇 배', th: [['btile', 2, 14, 16], ['btile', 18, 14, 16], ['btile', 2, 54, 16], ['btile', 18, 54, 16], ['btile', 34, 54, 16], ['btile', 50, 54, 16], ['btile', 66, 54, 16], ['btile', 82, 54, 16]], end: '몇씩 몇 묶음을 몇의 몇 배라고 했어요.', S: [{ a: 'bae' }, { a: 'bae' }, { a: 'bae2' }] },
  { t: '곱셈식', eq: [4, '×', 3], end: '같은 수를 여러 번 더하는 것을 곱셈식으로 나타냈어요.', S: [{ a: 'mulq' }, { a: 'mulq' }, { a: 'mulq' }] },
  { t: '곱셈식으로 나타내기', eq: [5, '×', 6], end: '그림을 보고 곱셈식을 썼어요.', S: [{ a: 'arr' }, { a: 'mlx' }, { a: 'mlx' }] },
  { t: '이야기를 곱셈식으로', th: [['cookie', 2, 24, 30], ['cookie', 35, 24, 30], ['cookie', 68, 24, 30]], end: '이야기를 곱셈식으로 나타내어 풀었어요.', S: [{ a: 'wpm' }, { a: 'wpm' }, { a: 'wpm' }] }] };
UNIT.V = function (s, r) {
  ['grpq', 'arr', 'arrok', 'bae', 'baeno', 'mulq', 'mul1', 'mulno', 'mlx', 'tot', 'sk2', 'ok', 'recount'].forEach(k => s(W[k]())); r(1, 45, n => s(sn(n))); r(1, 9, n => { s(NA[n]); s(nv(n)) }); r(2, 5, a => { s(W.skc('', a)); r(4, 6, b => s(W.grpw(a, b))) }); [3, 4].forEach(a => { s(W.grp(a)); s(W.grpw(a, 3)) }); s(W.grpw(6, 2)); r(2, 4, a => r(2, 5, b => s(W.baeok(a, b)))); r(2, 9, a => r(2, a < 7 ? 6 : 5, b => s(W.mulr(a, b)))); r(2, 5, m => s(W.bae2(m))); ['straw', 'mandarin', 'cookie', 'apple'].forEach(k => s(W.wpm(k, 1, 1)))
};
