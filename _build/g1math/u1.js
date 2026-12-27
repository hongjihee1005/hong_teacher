/* 1학년 1학기 1단원 9까지의 수 — 차시와 활동(2026-12-27). 활동 종류는 app.js의 T. 글은 새로 쓴 것(교과서·지도서 글 아님).
   n이 [처음, 끝]이면 할 때마다 그 안에서 새로 고름. voice()가 읽을 말을 모두 모으므로 글을 바꾸면 voice.py를 다시 돌릴 것. */
var UNIT = { id: 'u1', no: 1, name: '9까지의 수', L: [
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
var OB = { straw: '딸기', apple: '사과', acorn: '도토리', mandarin: '귤', cookie: '과자', shell: '조개' };
var NA = ['영', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'], SI = '영일이삼사오육칠팔구'.split(''), CT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'],
  OR = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
function bat(w) { return (w.charCodeAt(w.length - 1) - 44032) % 28 > 0 }
function jo(w, a, b) { return w + (bat(w) ? a : b) }
/* 말: 이름 → 글(글자 수가 정해진 틀). 화면의 물음과 읽는 말이 다르면 [화면, 읽는 말] */
var W = {
  num: n => NA[n], sino: n => SI[n], ord: n => OR[n],
  count: k => jo(OB[k], '이', '가') + ' 몇 개일까요? 하나씩 눌러 세어 보아요.',
  all: n => '모두 ' + CT[n] + ' 개예요. 알맞은 수를 골라요.',
  recount: () => '함께 다시 세어 보아요.',
  read: () => '접시를 하나씩 눌러 소리를 들어 보아요.', readn: n => NA[n] + '. ' + SI[n] + '.',
  put: (k, n) => [jo(OB[k], '을', '를') + ' ' + n + '개 담아요.', jo(OB[k], '을', '를') + ' ' + CT[n] + ' 개 담아요.'], putok: n => '맞아요. ' + CT[n] + ' 개를 담았어요.',
  pickq: n => [n + '만큼 있는 접시를 눌러요.', NA[n] + '만큼 있는 접시를 눌러요.'],
  write: n => [n + '을 따라 써요. 점에서 시작해요.', SI[n] + '. 점에서 시작해서 따라 써요.'], again: () => '한 번 더 써 보아요.', wrote: () => '바르게 썼어요.',
  cw: k => jo(OB[k], '이', '가') + ' 몇 개인지 세고, 그 수를 써 보아요.',
  ords: () => '기차 칸을 앞에서부터 차례로 눌러 보아요.',
  ordq: (n, b) => (b ? '뒤' : '앞') + '에서 ' + OR[n] + ' 칸에 딸기를 태워요.', ordok: (n, b) => '맞아요. ' + (b ? '뒤' : '앞') + '에서 ' + OR[n] + ' 칸이에요.', ordno: b => (b ? '뒤' : '앞') + '에서부터 차례로 세어 보아요.',
  both1: n => [ '딸기 ' + n + '개를 앞 칸부터 태워요.', '딸기 ' + CT[n] + ' 개를 앞 칸부터 태워요.'], both2: n => '이번에는 ' + OR[n] + ' 칸에만 사과를 태워요.', both3: n => '셀 때는 ' + NA[n] + ', 순서는 ' + OR[n] + '예요.',
  order: () => '1부터 차례대로 눌러 보아요.', gap: r => (r ? '9부터 거꾸로 놓은 수예요. ' : '') + '빈 곳에 알맞은 수를 놓아요.', gapok: () => '차례에 맞게 놓았어요.', gapno: () => '앞의 수부터 차례로 읽어 보아요.',
  moreq: (n, d) => [n + '개예요. 하나 ' + (d > 0 ? '더 놓으면' : '빼면') + ' 몇 개일까요?', CT[n] + ' 개예요. 하나 ' + (d > 0 ? '더 놓으면' : '빼면') + ' 몇 개일까요?'],
  moreok: (n, d) => [n + '보다 1만큼 더 ' + (d > 0 ? '큰' : '작은') + ' 수는 ' + (n + d) + '예요.', SI[n] + '보다 일만큼 더 ' + (d > 0 ? '큰' : '작은') + ' 수는 ' + SI[n + d] + '.'],
  zero: () => '딸기를 하나씩 눌러 먹어 보아요.', zerook: () => ['아무것도 없는 것을 0이라 쓰고 영이라고 읽어요.', '아무것도 없는 것을 이렇게 쓰고, 영이라고 읽어요.'],
  pair: () => '위의 것을 하나씩 눌러 짝을 지어요.', pairq: () => '어느 쪽이 더 많을까요?', pairok: (a, b) => [a + '은 ' + b + '보다 커요. ' + b + '는 ' + a + '보다 작아요.', SI[a] + '은 ' + SI[b] + '보다 커요.'],
  big: s => '더 ' + (s ? '작은' : '큰') + ' 수를 눌러요.', bigok: () => '맞아요.', yet: () => '다시 한번 생각해 보아요.', bye: i => UNIT.L[i].end
};
function eun(n) { return n + ('136780'.indexOf(n) >= 0 ? '은' : '는') } function eul(n) { return n + ('136780'.indexOf(n) >= 0 ? '을' : '를') } function yeyo(n) { return n + ('136780'.indexOf(n) >= 0 ? '이에요' : '예요') }
W.write = n => [eul(n) + ' 따라 써요. 점에서 시작해요.', jo(SI[n], '을', '를') + ' 따라 써요. 점에서 시작해요.'];
W.is = n => ['맞아요. ' + NA[n] + ', ' + SI[n], '맞아요. ' + NA[n] + '. ' + SI[n] + '.'];
W.pairok = (a, b) => [eun(a) + ' ' + b + '보다 커요. ' + eun(b) + ' ' + a + '보다 작아요.', jo(SI[a], '은', '는') + ' ' + SI[b] + '보다 커요. ' + jo(SI[b], '은', '는') + ' ' + SI[a] + '보다 작아요.'];
W.moreok = (n, d) => [n + '보다 1만큼 더 ' + (d > 0 ? '큰' : '작은') + ' 수는 ' + yeyo(n + d) + '.', SI[n] + '보다 일만큼 더 ' + (d > 0 ? '큰' : '작은') + ' 수는 ' + SI[n + d] + (bat(SI[n + d]) ? '이에요.' : '예요.')];
/* 읽을 말 모두(녹음할 것) */
function voice() {
  var R = new Set(), o = Object.keys(OB), s = x => R.add(Array.isArray(x) ? x[1] : x), r = (a, b, f) => { for (var i = a; i <= b; i++) f(i) };
  r(0, 9, n => { s(NA[n]); s(SI[n]); s(W.write(n)) }); r(1, 9, n => { s(OR[n]); s(W.all(n)); s(W.is(n)); s(W.readn(n)); s(W.putok(n)); s(W.pickq(n)); s(W.ordq(n)); s(W.ordok(n)); s(W.ordq(n, 1)); s(W.ordok(n, 1)) });
  r(2, 5, n => { s(W.both1(n)); s(W.both2(n)); s(W.both3(n)) }); o.forEach(k => { s(W.count(k)); s(W.cw(k)); r(1, 9, n => s(W.put(k, n))) });
  r(1, 8, n => { s(W.moreq(n, 1)); s(W.moreok(n, 1)) }); r(1, 9, n => { s(W.moreq(n, -1)); s(W.moreok(n, -1)) }); r(1, 9, a => r(1, a - 1, b => { s(W.pairok(a, b)) }));
  ['recount', 'read', 'again', 'wrote', 'ords', 'order', 'gapok', 'gapno', 'zero', 'zerook', 'pair', 'pairq', 'bigok', 'yet'].forEach(k => s(W[k]())); [0, 1].forEach(b => { s(W.gap(b)); s(W.big(b)); s(W.ordno(b)) }); UNIT.L.forEach((x, i) => s(W.bye(i)));
  return [...R]
}
if (typeof module !== 'undefined') module.exports = { UNIT, W, voice };
