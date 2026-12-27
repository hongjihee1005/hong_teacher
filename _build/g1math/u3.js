/* 1학년 1학기 3단원 덧셈과 뺄셈([2수01-04]·[2수01-05]). 합과 처음 수는 9까지 */
var UNIT = { id: 'u3', no: 3, name: '덧셈과 뺄셈', c: ['#E9F4DA', '#DAEBC4', '#C6DDAA'], L: [
  { t: '모으기', th: [['plate', 0, 6, 40], ['plate', 46, 6, 40], ['apple', 10, 14, 13], ['apple', 22, 14, 13], ['apple', 60, 14, 13], ['plate', 22, 52, 44]], end: '두 수를 모아 한 수를 만들었어요.', S: [{ a: 'join', s: [3, 5] }, { a: 'join', s: [5, 7] }, { a: 'join', s: [7, 9] }] },
  { t: '가르기', bar: [2, 3], end: '한 수를 두 수로 갈랐어요.', S: [{ a: 'split', n: [4, 5] }, { a: 'ways', n: 5 }, { a: 'split', n: [6, 9] }, { a: 'ways', n: 7 }] },
  { t: '더하기 이야기', th: [['pond', 0, 22, 92], ['duck', 16, 24, 22], ['duck', 40, 34, 22], ['duck', 74, 4, 22]], end: '더하는 이야기를 덧셈식으로 나타냈어요.', S: [{ a: 'story', o: '+', x: [3, 2] }, { a: 'story', o: '+' }, { a: 'story', o: '+' }] },
  { t: '덧셈하기', eq: [2, '+', 4], end: '덧셈을 했어요.', S: [{ a: 'calc', o: '+' }, { a: 'story', o: '+' }, { a: 'calc', o: '+', bare: 1 }] },
  { t: '빼기 이야기', th: [['pond', 0, 22, 92], ['duck', 20, 26, 22], ['duck', 44, 34, 22]], end: '빼는 이야기를 뺄셈식으로 나타냈어요.', S: [{ a: 'story', o: '-', x: [5, 2] }, { a: 'story', o: '-' }, { a: 'story', o: '-' }] },
  { t: '뺄셈하기', eq: [7, '-', 3], end: '뺄셈을 했어요.', S: [{ a: 'calc', o: '-' }, { a: 'story', o: '-' }, { a: 'calc', o: '-', bare: 1 }] },
  { t: '0이 있는 덧셈과 뺄셈', eq: [4, '+', 0], end: '0을 더하거나 빼면 처음 수와 같아요.', S: [{ a: 'story', o: '+', z: 1 }, { a: 'story', o: '-', z: 1 }, { a: 'story', o: '-', z: 2 }, { a: 'calc', z: 1 }] },
  { t: '덧셈일까 뺄셈일까', eq: [5, '?', 2], end: '덧셈과 뺄셈을 모두 할 수 있어요.', S: [{ a: 'sign' }, { a: 'calc' }, { a: 'calc', bare: 1 }] }] };
UNIT.V = function (s, r) {
  ['splitb', 'waysok', 'sumq', 'difq', 'calc', 'sign', 'yet', 'recount'].forEach(k => s(W[k]())); s(W.ways(5)); s(W.ways(7)); s(W.joina(1, 1)); s(W.joinq(1, 1)); s(W.splitq(4, 1)); s(W.duck(0));
  r(0, 9, n => { s(NA[n]); s(SI[n]); s(W.come(n)); s(W.leave(n)); if (n) { s(W.duck(n)); s(W.splita(9, n)) } }); r(1, 8, a => r(1, 9 - a, b => { s(W.joinok(a, b)) })); r(4, 9, n => r(1, n - 1, a => s(W.splitok(n, a)))); r(0, 9, a => { r(0, 9 - a, b => s(W.eq(a, '+', b))); r(0, a, b => s(W.eq(a, '-', b))) })
};
