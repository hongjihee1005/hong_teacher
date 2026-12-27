/* 2학년 1학기 1단원 세 자리 수([2수01-02]·[2수01-03]) — 차시 나눔은 이 자료에서 정함 */
var UNIT = { id: 'p1', no: 1, hun: 1, name: '세 자리 수', c: ['#E4F1F6', '#D2E6EE', '#BAD7E3'], L: [
  { t: '백', num: 100, end: '십이 열 개이면 백이에요.', S: [{ a: 'hund10' }, { a: 'write', n: 100 }, { a: 'mate100' }] },
  { t: '몇백', th: [['flat', 4, 2, 36], ['flat', 44, 2, 36], ['flat', 24, 50, 36]], end: '백이 몇 개인지 세어 몇백을 썼어요.', S: [{ a: 'huns', n: [2, 4] }, { a: 'huns', n: [5, 7] }, { a: 'huns', n: [8, 9] }] },
  { t: '세 자리 수', num: 243, end: '백, 십, 일의 개수로 세 자리 수를 나타냈어요.', S: [{ a: 'read3', k: 0 }, { a: 'read3', k: 1 }, { a: 'read3', k: 2 }, { a: 'make3', k: 0 }, { a: 'make3', k: 1 }] },
  { t: '각 자리의 숫자', eq: [300, '+', 45], end: '같은 숫자도 자리에 따라 나타내는 값이 달라요.', S: [{ a: 'place' }, { a: 'expand' }, { a: 'expand' }] },
  { t: '뛰어 세기', nums: [210, 220, 230], end: '백씩, 십씩, 일씩 뛰어 세었어요.', S: [{ a: 'skip3', d: 100 }, { a: 'skip3', d: 10 }, { a: 'skip3', d: 1 }, { a: 'k1000' }] },
  { t: '수의 크기 비교', eq: [512, '>', 498], end: '백의 자리부터 차례로 견주었어요.', S: [{ a: 'gt3' }, { a: 'ord3' }, { a: 'ord3', s: 1 }, { a: 'cmax' }, { a: 'cmax', s: 1 }] }] };
UNIT.V = function (s, r) {
  ['h10', 'h10ok', 'mate1', 'mate1ok', 'huns', 'hunq', 'cnt3', 'hint3', 'plno', 'expd', 'k999', 'k1000', 'gt3no', 'ordok3', 'gtq', 'ok', 'yet', 'again', 'wrote', 'skip', 'recount'].forEach(k => { if (k !== 'skip') s(W[k]()) }); s(W.write(100)); s(W.mk3(1)); s(W.plc(1, 1)); [0, 1].forEach(i => { s(W.ord3(i)); s(W.cmax(i)); s(W.cxno(i)); s(W.cmok(i)) }); [1, 10, 100].forEach(d => { s(W.skip(d)); s(W.skno(d)); s(W.stepk(d)) }); s(W.gtok(2, 1));
  r(0, 100, n => s(sn(n))); r(1, 10, n => s(sn(n * 100)))
};
