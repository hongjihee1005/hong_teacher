/* 2학년 2학기 6단원 규칙 찾기([2수02-01]·[2수02-02]) */
var UNIT = { id: 'q6', no: 6, name: '규칙 찾기', c: ['#FDF0DC', '#F9E3C3', '#F0D2A6'], L: [
  { t: '무늬에서 규칙 찾기', th: [['trr', 2, 30, 28], ['trb', 36, 30, 28], ['trr', 70, 30, 28]], end: '되풀이되고 돌아가는 규칙을 찾았어요.', S: [{ a: 'pat', u: 'abac' }, { a: 'pat', u: 'aabb', b: 1 }, { a: 'rota' }] },
  { t: '쌓은 모양에서 규칙 찾기', wd: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1], [2, 0, 1], [2, 0, 2]], end: '쌓기나무가 늘어나는 규칙을 찾았어요.', S: [{ a: 'stp' }] },
  { t: '덧셈표에서 규칙 찾기', eq: [4, '+', 5], end: '덧셈표에서 여러 가지 규칙을 찾았어요.', S: [{ a: 'mtable', o: '+' }, { a: 'tabq', o: '+' }] },
  { t: '곱셈표에서 규칙 찾기', eq: [4, '×', 5], end: '곱셈표에서 여러 가지 규칙을 찾았어요.', S: [{ a: 'mtable', o: '×' }, { a: 'tabq', o: '×' }] },
  { t: '달력과 수에서 규칙 찾기', nums: [7, 14, 21], end: '생활에서 규칙을 찾았어요.', S: [{ a: 'calp' }, { a: 'tbl', d: 10 }, { a: 'tbl', d: 5 }] },
  { t: '나만의 규칙 만들기', th: [['cookie', 0, 28, 17], ['apple', 20, 26, 18], ['straw', 41, 28, 17], ['cookie', 62, 28, 17], ['apple', 82, 26, 18]], end: '나만의 규칙을 만들고 다르게 나타냈어요.', S: [{ a: 'mypat' }, { a: 'deco', d: 3, c: ['cib', 'cig'] }, { a: 'trans', u: 'abb', num: 1 }] }] };
UNIT.V = function (s, r) {
  ['pat', 'my1', 'my2', 'myno', 'mysame', 'myok', 'deco', 'decno', 'decok', 'trno', 'trok', 'tbl', 'tblno', 'howm', 'ro', 'rono', 'sp', 'spno', 'tq', 'tqno', 'cp', 'cpok', 'mtno', 'mtok', 'ok', 'yet'].forEach(k => s(W[k]())); s(W.mt('+')); s(W.mt('×')); [1, -1].forEach(d => s(W.rook(d))); s(W.trans(1)); r(1, 10, d => s(W.stepk(d))); s(SI[1]); s(SI[2]); r(0, 100, n => s(sn(n))); r(1, 9, a => { s(NA[a]); r(1, 9, b => s(W.gu(a, b))) }); r(2, 10, n => s(nv(n)));
  var K = ['straw', 'apple', 'mandarin', 'cookie']; K.forEach(a => { s(OB[a]); K.forEach(b => { if (a === b) return; s(W.patok([a, a, b, b])); K.forEach(c => { if (c !== a && c !== b) s(W.patok([a, b, a, c])) }) }) })
};
