/* 1학년 2학기 5단원 규칙 찾기([2수02-01]·[2수02-02]) */
var UNIT = { id: 'v5', no: 5, name: '규칙 찾기', c: ['#FBE8E1', '#F5D8CD', '#EBC4B5'], L: [
  { t: '규칙을 찾아요', th: [['straw', 0, 28, 17], ['mandarin', 20, 28, 19], ['straw', 41, 28, 17], ['mandarin', 61, 28, 19], ['straw', 82, 28, 17]], end: '되풀이되는 규칙을 찾았어요.', S: [{ a: 'pat', u: 'ab' }, { a: 'pat', u: 'abb' }, { a: 'pat', u: 'aab', b: 1 }, { a: 'pat', u: 'abc' }] },
  { t: '규칙을 만들어요', th: [['cookie', 0, 28, 17], ['cookie', 20, 28, 17], ['apple', 40, 26, 18], ['cookie', 62, 28, 17], ['cookie', 82, 28, 17]], end: '나만의 규칙을 만들었어요.', S: [{ a: 'pat', u: 'abc', b: 1 }, { a: 'mypat' }, { a: 'mypat' }] },
  { t: '무늬를 꾸며요', th: rngT(), end: '규칙에 따라 무늬를 꾸몄어요.', S: [{ a: 'deco', d: 1 }, { a: 'deco', d: 0, c: ['sqb', 'sqg'] }, { a: 'deco', d: 2, c: ['cir', 'ciy'] }] },
  { t: '수의 규칙', nums: [2, 4, 6], end: '수가 놓인 규칙을 찾았어요.', S: [{ a: 'seq', d: ['r', 1, 2] }, { a: 'seq', d: [10, 5, 2] }, { a: 'seq', d: [-1, -2, -10] }] },
  { t: '수 배열표의 규칙', num: 100, end: '수 배열표에서 규칙을 찾았어요.', S: [{ a: 'tbl', d: 10 }, { a: 'tbl', d: 1 }, { a: 'tbl', d: 2 }, { a: 'tbl', d: 5 }] },
  { t: '규칙을 다르게 나타내기', th: [['straw', 2, 8, 20], ['apple', 27, 7, 21], ['straw', 53, 8, 20], ['apple', 78, 7, 21], ['cir', 3, 56, 18], ['trb', 28, 56, 19], ['cir', 54, 56, 18], ['trb', 79, 56, 19]], end: '규칙을 모양과 수로 나타냈어요.', S: [{ a: 'trans', u: 'ab' }, { a: 'trans', u: 'abb' }, { a: 'trans', u: 'aab', num: 1 }] }] };
function rngT() { var L = []; for (var r = 0; r < 3; r++)for (var c = 0; c < 4; c++)L.push([(r + c) % 2 ? 'sqb' : 'sqg', 8 + c * 20, r * 31, 19]); return L }
UNIT.V = function (s, r) {
  ['pat', 'my1', 'my2', 'myno', 'mysame', 'myok', 'deco', 'decno', 'decok', 'seq', 'seqno', 'tbl', 'tblno', 'howm', 'trno', 'trok'].forEach(k => s(W[k]())); [0, 1].forEach(i => s(W.trans(i))); ['r', 1, 2, 5, 10, -1, -2, -10].forEach(d => s(W.stepk(d))); s(SI[1]); s(SI[2]); r(1, 100, n => s(sn(n)));
  var K = ['straw', 'apple', 'mandarin', 'cookie']; K.forEach(a => { s(OB[a]); K.forEach(b => { if (a === b) return; [[a, b], [a, b, b], [a, a, b]].forEach(L => s(W.patok(L))); K.forEach(c => { if (c !== a && c !== b) s(W.patok([a, b, c])) }) }) })
};
