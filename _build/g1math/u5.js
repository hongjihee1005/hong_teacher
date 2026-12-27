/* 1학년 1학기 5단원 50까지의 수([2수01-01]~[2수01-04]) */
var UNIT = { id: 'u5', no: 5, name: '50까지의 수', c: ['#FBE9EE', '#F5D8E0', '#EBC3CE'], L: [
  { t: '9 다음 수, 10', th: [['tray10', 0, 26, 92]], end: '9보다 1만큼 더 큰 수는 10이에요.', S: [{ a: 'ten' }, { a: 'write', n: 10 }, { a: 'ways', n: 10 }] },
  { t: '십몇', num: 13, end: '10개씩 1묶음과 낱개로 십몇을 세었어요.', S: [{ a: 'teen', n: [11, 13] }, { a: 'teen', n: [14, 16] }, { a: 'teen', n: [17, 19] }] },
  { t: '십몇 모으기와 가르기', bar: [8, 5], end: '십몇을 모으고 갈랐어요.', S: [{ a: 'join2' }, { a: 'join2' }, { a: 'split', n: [11, 14] }, { a: 'split', n: [11, 14] }] },
  { t: '10개씩 묶어 세기', th: [['rod', 14, 2, 9], ['rod', 32, 2, 9], ['rod', 50, 2, 9]], end: '10개씩 묶어 20, 30, 40, 50까지 세었어요.', S: [{ a: 'tens', n: 2 }, { a: 'tens', n: [3, 4] }, { a: 'tens', n: 5 }] },
  { t: '50까지 세기', th: [['rod', 10, 2, 9], ['rod', 26, 2, 9], ['cube', 46, 50, 13], ['cube', 62, 50, 13], ['cube', 54, 22, 13]], end: '10개씩 묶음과 낱개로 50까지 세었어요.', S: [{ a: 'cubes', n: [21, 29] }, { a: 'cubes', n: [31, 49] }, { a: 'make', n: [12, 29] }, { a: 'make', n: [31, 49] }] },
  { t: '50까지 수의 순서', num: 24, end: '1부터 50까지 차례로 놓았어요.', S: [{ a: 'board' }, { a: 'near', d: 1 }, { a: 'near', d: -1 }, { a: 'board', hi: 1 }] },
  { t: '어느 수가 더 클까요', nums: [32, 27], end: '10개씩 묶음의 수가 큰 쪽이 더 커요. 같으면 낱개를 보아요.', S: [{ a: 'big2', easy: 1 }, { a: 'big2' }, { a: 'big2', small: 1 }] }] };
UNIT.V = function (s, r) {
  ['ten', 'tenok', 'teen', 'tens', 'which', 'cubes', 'hint10', 'waysok', 'splitb', 'yet', 'j2', 'wrote', 'recount', 'gapok', 'gapno'].forEach(k => s(W[k]())); s(W.ways(10)); s(W.joinq(1, 1)); s(W.splitq(9, 1)); s(W.tenone(1, 1)); s(W.gap(0)); s(W.big(0)); s(W.big(1)); s(W.near(9, 1)); s(W.near(9, -1)); s(W.write(10)); s(W.again());
  r(0, 50, n => { s(sn(n)); s(nv(n)); if (n > 9) { s(W.rd(n)); if (n % 10 && n > 11) { s(W.make(n)); s(W.makeok(n)) } } }); r(2, 9, a => r(11 - a, 9, b => s(W.joinok(a, b)))); r(11, 14, n => r(n - 9, 9, a => { s(W.splita(n, a)); s(W.splitok(n, a)) })); r(10, 49, n => { s(W.moreok(n, 1)); s(W.moreok(n + 1, -1)) })
};
