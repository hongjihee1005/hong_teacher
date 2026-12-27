/* 1학년 2학기 1단원 100까지의 수([2수01-01]~[2수01-03]) — 차시 나눔은 이 자료에서 정함 */
var UNIT = { id: 'v1', no: 1, hun: 1, name: '100까지의 수', c: ['#E2F0F8', '#D0E5F1', '#B9D6E6'], L: [
  { t: '60, 70, 80, 90', num: 70, end: '10개씩 묶어 60, 70, 80, 90을 세었어요.', S: [{ a: 'tens', n: 6 }, { a: 'tens', n: [7, 8] }, { a: 'tens', n: 9 }] },
  { t: '99까지 세기', th: [0, 1, 2, 3, 4, 5].map(i => ['rod', 4 + i * 12, 2, 8.6]).concat([['cube', 78, 50, 12], ['cube', 78, 74, 12]]), end: '10개씩 묶음과 낱개로 99까지 세었어요.', S: [{ a: 'cubes', n: [51, 69] }, { a: 'cubes', n: [71, 98] }, { a: 'make', n: [52, 69] }, { a: 'make', n: [71, 98] }] },
  { t: '99까지 수의 순서', num: 86, end: '51부터 100까지 차례로 놓았어요.', S: [{ a: 'board', lo: 51 }, { a: 'near', d: 1, r: [52, 97] }, { a: 'near', d: -1, r: [52, 97] }, { a: 'board', lo: 51, hi: 1 }] },
  { t: '99 다음 수, 100', num: 100, end: '99보다 1만큼 더 큰 수는 100이에요.', S: [{ a: 'hund' }, { a: 'write', n: 100 }, { a: 'board', lo: 51, hi: 1 }] },
  { t: '어느 수가 더 클까요', eq: [82, '>', 79], end: '수의 크기를 견주어 기호로 나타냈어요.', S: [{ a: 'big2', easy: 1, mx: 99 }, { a: 'big2', mx: 99 }, { a: 'gtlt' }, { a: 'gtlt' }] },
  { t: '짝수와 홀수', th: [0, 1, 2].map(i => ['acorn', 8 + i * 25, 6, 21]).concat([0, 1].map(i => ['acorn', 8 + i * 25, 54, 21])), end: '둘씩 짝을 지어 짝수와 홀수를 알아보았어요.', S: [{ a: 'twin' }, { a: 'twin', odd: 1 }, { a: 'evod' }, { a: 'evod', odd: 1 }] }] };
UNIT.V = function (s, r) {
  ['tens', 'which', 'cubes', 'hint10', 'yet', 'wrote', 'recount', 'gapok', 'gapno', 'h99', 'h100', 'gtq', 'twin', 'twinq', 'twinno', 'evno'].forEach(k => s(W[k]())); s(W.gtok(2, 1)); s(W.gap(0)); [0, 1].forEach(i => { s(W.big(i)); s(W.even(i)); s(W.evq(i)); s(W.evok(i)) }); s(W.near(60, 1)); s(W.near(60, -1)); s(W.write(100)); s(W.again()); s(W.tenone(6, 1));
  r(1, 100, n => { s(sn(n)); if (n < 16) s(nv(n)); if (n > 50) { s(nv(n)); s(W.rd(n)); if (n < 100 && n % 10) { s(W.make(n)); s(W.makeok(n)) } } }); r(51, 98, n => { s(W.moreok(n, 1)); s(W.moreok(n + 1, -1)) }); r(1, 9, n => s(NA[n]))
};
