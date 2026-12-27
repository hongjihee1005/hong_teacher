/* 2학년 2학기 2단원 곱셈구구([2수01-11]) */
var UNIT = { id: 'q2', no: 2, name: '곱셈구구', c: ['#F6EFD6', '#EDE3BE', '#DFD2A0'], L: [
  { t: '2단', eq: [2, '×', 7], end: '이단 곱셈구구를 익혔어요.', S: [{ a: 'dan', n: 2 }, { a: 'seqd', n: 2 }, { a: 'danq', n: [2] }] },
  { t: '5단', eq: [5, '×', 3], end: '오단 곱셈구구를 익혔어요.', S: [{ a: 'dan', n: 5 }, { a: 'seqd', n: 5 }, { a: 'danq', n: [5] }] },
  { t: '3단과 6단', eq: [6, '×', 4], end: '삼단과 육단 곱셈구구를 익혔어요.', S: [{ a: 'dan', n: 3 }, { a: 'dan', n: 6 }, { a: 'danq', n: [3] }, { a: 'danq', n: [6, 3] }] },
  { t: '4단과 8단', eq: [8, '×', 5], end: '사단과 팔단 곱셈구구를 익혔어요.', S: [{ a: 'dan', n: 4 }, { a: 'dan', n: 8 }, { a: 'danq', n: [4] }, { a: 'danq', n: [8, 4] }] },
  { t: '7단', eq: [7, '×', 6], end: '칠단 곱셈구구를 익혔어요.', S: [{ a: 'dan', n: 7 }, { a: 'seqd', n: 7 }, { a: 'danq', n: [7] }] },
  { t: '9단', eq: [9, '×', 8], end: '구단 곱셈구구를 익혔어요.', S: [{ a: 'dan', n: 9 }, { a: 'seqd', n: 9 }, { a: 'danq', n: [9] }] },
  { t: '1단과 0의 곱', eq: [0, '×', 5], end: '일단과 영의 곱을 알아보았어요.', S: [{ a: 'zero2', k: 1 }, { a: 'zero2', k: 0 }] },
  { t: '곱셈표', nums: [12, 15, 18], end: '곱셈표를 만들고 곱이 같은 칸을 찾았어요.', S: [{ a: 'mtable', o: '×' }, { a: 'mtfind' }] },
  { t: '곱셈구구로 문제 풀기', th: [['octo', 14, 4, 62]], end: '생활 속 문제를 곱셈구구로 풀었어요.', S: [{ a: 'wm2' }, { a: 'wm2' }, { a: 'danq', n: [2, 3, 4, 5, 6, 7, 8, 9] }] }] };
UNIT.V = function (s, r) {
  ['dq', 'dqno', 'z1', 'z0', 'zno', 'mtno', 'mtok', 'mtfno', 'mtfok', 'mulno', 'ok'].forEach(k => s(W[k]())); s(W.mt('×')); s(W.mtf(1, 2)); [2, 3, 4, 5, 6, 7, 8, 9].forEach(n => { s(W.dan(n)); s(W.danok(n)) }); [2, 5, 7, 9].forEach(n => s(W.sqd(n))); ['octo', 'flw', 'clov'].forEach(k => s(W.wm(k, 2))); r(0, 81, n => s(sn(n))); r(1, 9, a => r(1, 9, b => s(W.gu(a, b)))); r(1, 9, b => { s(W.gu(0, b)); s(W.gu(b, 0)) })
};
