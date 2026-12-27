/* 1학년 1학기 1단원 9까지의 수 — 차시와 활동(2026-12-27). 활동 종류는 app.js의 T. 글은 새로 쓴 것(교과서·지도서 글 아님).
   n이 [처음, 끝]이면 할 때마다 그 안에서 새로 고름. V가 읽을 말을 모으므로 글을 바꾸면 say.py를 다시 돌릴 것. 말은 words.js. */
var UNIT = { id: 'u1', no: 1, c: ['#DDF1EA', '#CBE6DD', '#B7D9CE'], name: '9까지의 수', L: [
  { t: '하나부터 다섯까지', k: ['straw', 5], end: '1, 2, 3, 4, 5를 세고 읽었어요.', S: [
    { a: 'count', n: 3, k: 'apple', m: 5 }, { a: 'read', from: 1, to: 5 }, { a: 'count', n: [4, 5], m: 5 }, { a: 'put', n: [2, 5] }, { a: 'pick', m: 5 }] },
  { t: '1부터 5까지 쓰기', w: 3, end: '1부터 5까지 바르게 썼어요.', S: [
    { a: 'write', n: 1 }, { a: 'write', n: 2 }, { a: 'write', n: 3 }, { a: 'write', n: 4 }, { a: 'write', n: 5 }, { a: 'cw', n: [2, 5] }] },
  { t: '여섯부터 아홉까지', k: ['acorn', 9], end: '6, 7, 8, 9를 세고 읽었어요.', S: [
    { a: 'count', n: 6, k: 'mandarin', m: 9 }, { a: 'read', from: 6, to: 9 }, { a: 'count', n: [7, 9], m: 9 }, { a: 'put', n: [6, 9] }, { a: 'pick', m: 9, lo: 5 }] },
  { t: '6부터 9까지 쓰기', w: 8, end: '6부터 9까지 바르게 썼어요.', S: [
    { a: 'write', n: 6 }, { a: 'write', n: 7 }, { a: 'write', n: 8 }, { a: 'write', n: 9 }, { a: 'cw', n: [6, 9] }] },
  { t: '몇째일까요', train: 1, end: '순서를 첫째, 둘째, 셋째로 말했어요.', S: [
    { a: 'ords' }, { a: 'ord', q: 3 }, { a: 'ord', q: [2, 5] }, { a: 'ord', q: [2, 4], back: 1 }, { a: 'both', n: [3, 4] }] },
  { t: '수의 순서', seq: [3, 4, 5], end: '1부터 9까지 차례대로 놓았어요.', S: [
    { a: 'order' }, { a: 'gap', g: 3 }, { a: 'gap', g: 4 }, { a: 'gap', g: 3, rev: 1 }] },
  { t: '1만큼 더 큰 수와 0', k: ['cookie', 1], plus: 1, end: '하나 늘면 1만큼 더 큰 수, 하나 줄면 1만큼 더 작은 수예요.', S: [
    { a: 'more', n: [3, 5], d: 1 }, { a: 'more', n: [5, 8], d: 1 }, { a: 'more', n: [4, 7], d: -1 }, { a: 'zero' }, { a: 'write', n: 0 }] },
  { t: '어느 쪽이 더 클까요', cmp: 1, end: '짝을 지어 보면 어느 쪽이 더 큰지 알 수 있어요.', S: [
    { a: 'pair', b: [6, 4] }, { a: 'pair', b: 0 }, { a: 'big' }, { a: 'big', small: 1 }] }] };
UNIT.V = function (s, r) {
  var o = KS;
  r(0, 9, n => { s(NA[n]); s(SI[n]); s(W.write(n)) }); r(1, 9, n => { s(OR[n]); s(W.all(n)); s(W.is(n)); s(W.readn(n)); s(W.putok(n)); s(W.pickq(n)); s(W.ordq(n)); s(W.ordok(n)); s(W.ordq(n, 1)); s(W.ordok(n, 1)) });
  r(2, 5, n => { s(W.both1(n)); s(W.both2(n)); s(W.both3(n)) }); o.forEach(k => { s(W.count(k)); s(W.cw(k)); r(1, 9, n => s(W.put(k, n))) });
  r(1, 8, n => { s(W.moreq(n, 1)); s(W.moreok(n, 1)) }); r(1, 9, n => { s(W.moreq(n, -1)); s(W.moreok(n, -1)) }); r(1, 9, a => r(1, a - 1, b => { s(W.pairok(a, b)) }));
  ['recount', 'read', 'again', 'wrote', 'ords', 'order', 'gapok', 'gapno', 'zero', 'zerook', 'pair', 'pairq', 'bigok', 'yet'].forEach(k => s(W[k]())); [0, 1].forEach(b => { s(W.gap(b)); s(W.big(b)); s(W.ordno(b)) });
};
