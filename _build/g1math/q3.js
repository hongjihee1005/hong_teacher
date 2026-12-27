/* 2학년 2학기 3단원 길이 재기([2수03-10]~[2수03-13]) */
var UNIT = { id: 'q3', no: 3, name: '길이 재기', c: ['#E6F3E4', '#D5E9D2', '#BFDABB'], L: [
  { t: '1 미터', txt: '1m', end: '백 센티미터는 일 미터예요.', S: [{ a: 'm1' }, { a: 'conv', k: 'm' }] },
  { t: '줄자로 길이 재기', th: [['dsk', 6, 18, 82]], end: '줄자로 몇 미터 몇 센티미터인지 재었어요.', S: [{ a: 'tape' }, { a: 'conv', k: 'm' }] },
  { t: '길이의 합', txt: 'm + m', end: '미터끼리, 센티미터끼리 더했어요.', S: [{ a: 'ladd', p: 1 }, { a: 'ladd', p: 1 }] },
  { t: '길이의 차', txt: 'm − m', end: '미터끼리, 센티미터끼리 뺐어요.', S: [{ a: 'ladd' }, { a: 'ladd' }] },
  { t: '길이 어림하기', th: [['bus', 4, 8, 84]], end: '알고 있는 길이로 긴 길이를 어림했어요.', S: [{ a: 'stk' }, { a: 'estm' }] }] };
UNIT.V = function (s, r) {
  ['m1', 'm1ok', 'cv', 'cvno', 'tp', 'tpno', 'lano', 'emno', 'st1', 'stq', 'recount', 'ok'].forEach(k => s(W[k]())); [0, 1].forEach(i => s(W.la(i))); ['door', 'bus', 'lp', 'dsk', 'note'].forEach(k => s(W.em(k))); r(0, 100, n => s(sn(n))); r(3, 6, n => s(W.stw(n))); r(1, 9, n => { s(NA[n]); s(sn(n * 100)) })
};
