/* 2학년 2학기 1단원 네 자리 수([2수01-02]·[2수01-03]) */
var UNIT = { id: 'q1', no: 1, name: '네 자리 수', c: ['#E4F1F6', '#D2E6EE', '#BAD7E3'], L: [
  { t: '천', th: [['kilo', 10, 4, 62]], end: '백이 열 개이면 천이에요.', S: [{ a: 'th10' }, { a: 'mateT' }] },
  { t: '몇천', num: 3000, end: '천이 몇 개인지 세어 몇천을 썼어요.', S: [{ a: 'thous', n: [2, 4] }, { a: 'thous', n: [5, 7] }, { a: 'thous', n: [8, 9] }] },
  { t: '네 자리 수', num: 2435, end: '천, 백, 십, 일의 개수로 네 자리 수를 나타냈어요.', S: [{ a: 'read4', k: 0 }, { a: 'read4', k: 1 }, { a: 'read4', k: 2 }, { a: 'make4', k: 0 }, { a: 'make4', k: 1 }] },
  { t: '각 자리의 숫자', th: [['k1000', 6, 6, 40], ['k100', 50, 6, 40], ['k10', 6, 52, 40], ['k1', 50, 52, 40]], end: '같은 숫자도 자리에 따라 나타내는 값이 달라요.', S: [{ a: 'place4' }, { a: 'expand4' }] },
  { t: '뛰어 세기', num: 5200, end: '천씩, 백씩, 십씩, 일씩 뛰어 세었어요.', S: [{ a: 'skip4', d: 1000 }, { a: 'skip4', d: 100 }, { a: 'skip4', d: 10 }, { a: 'skip4', d: 1 }] },
  { t: '수의 크기 비교', eq: [9, '>', 8], end: '천의 자리부터 차례로 견주었어요.', S: [{ a: 'gt4' }, { a: 'ord4' }, { a: 'ord4', s: 1 }, { a: 'cmax4' }, { a: 'cmax4', s: 1 }] }] };
UNIT.V = function (s, r) {
  ['t10', 't10ok', 'mateT', 'mateTok', 'thq', 'r4', 'hint4', 'plno', 'expd', 'gtq', 'g4no', 'ordok3', 'ok', 'yet'].forEach(k => s(W[k]())); s(W.mk3(1)); s(W.plc(1, 1)); s(W.gtok(2, 1)); [0, 1].forEach(i => { s(W.ord3(i)); s(W.cx4(i)); s(W.cx4no(i)); s(W.cmok(i)) }); [1, 10, 100, 1000].forEach(d => { s(W.skip(d)); s(W.sk4(d)); s(W.stepk(d)) }); r(0, 100, n => s(sn(n))); r(1, 9, n => { s(sn(n * 100)); s(sn(n * 1000)) })
};
