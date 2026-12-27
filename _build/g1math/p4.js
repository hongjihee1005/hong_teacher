/* 2학년 1학기 4단원 길이 재기([2수03-10]·[2수03-12]) — 화면 속 자는 크게 그린 것 */
var UNIT = { id: 'p4', no: 4, name: '길이 재기', c: ['#E6F3E4', '#D5E9D2', '#BFDABB'], L: [
  { t: '여러 가지로 길이 재기', th: [['lp', 2, 18, 96], ['clip', 2, 44, 32], ['clip', 34, 44, 32], ['clip', 66, 44, 32]], end: '무엇으로 재느냐에 따라 횟수가 달라요.', S: [{ a: 'units', u: 'btile' }, { a: 'units', u: 'clip' }, { a: 'unitc' }] },
  { t: '1 센티미터', rul: [0, 1], end: '일 센티미터가 몇 번 들어가는지 세면 길이를 알 수 있어요.', S: [{ a: 'cm1' }, { a: 'rul', k: 0 }] },
  { t: '자로 길이 재기', rul: [0, 5], end: '한쪽 끝을 눈금 영에 맞추고 길이를 재었어요.', S: [{ a: 'slide' }, { a: 'slide' }, { a: 'slide' }] },
  { t: '0이 아닌 눈금에서 재기', rul: [2, 6], end: '눈금 사이가 몇 칸인지 세어 길이를 재었어요.', S: [{ a: 'rul', k: 1 }, { a: 'rul', k: 1 }] },
  { t: '약 몇 센티미터', rul: [0, 4.2], end: '가까운 눈금을 읽어 약 몇 센티미터라고 했어요.', S: [{ a: 'rul', k: 2 }, { a: 'rul', k: 2 }] },
  { t: '어림하고 선 긋기', th: [['ls', 4, 36, 92]], end: '길이를 어림하고, 자로 확인했어요.', S: [{ a: 'est' }, { a: 'est' }, { a: 'drawl' }] }] };
UNIT.V = function (s, r) {
  ['unitc', 'unitok', 'cm1', 'cmq', 'cmno', 'sld', 'sldno', 'abq', 'abno', 'est', 'estno', 'recount', 'ok'].forEach(k => s(W[k]())); ['btile', 'clip'].forEach(k => { s(W.unit(k)); s(W.unitq(k)) }); r(0, 12, n => { s(sn(n)); if (n) s(W.cmw(n)); if (n > 2) { s(W.ab(n)); s(W.drw(n)) } }); r(10, 12, n => s(nv(n))); r(1, 9, n => s(NA[n]))
};
