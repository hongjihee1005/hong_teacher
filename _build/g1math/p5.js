/* 2학년 1학기 5단원 분류하기([2수04-01]) */
var UNIT = { id: 'p5', no: 5, flat: 1, name: '분류하기', c: ['#FBE8E1', '#F5D8CD', '#EBC4B5'], L: [
  { t: '분류 기준', th: [['cir', 0, 8, 28], ['cib', 36, 8, 28], ['ciy', 72, 8, 28], ['sqr', 0, 56, 28], ['sqb', 36, 56, 28], ['sqy', 72, 56, 28]], end: '누가 나누어도 같은 결과가 나오는 기준을 골랐어요.', S: [{ a: 'crit' }, { a: 'srt', b: 'col' }] },
  { t: '기준에 따라 분류하기', th: [['apple', 0, 10, 32], ['melon', 34, 4, 38], ['ball', 4, 54, 34], ['duck', 44, 58, 36]], end: '정한 기준에 따라 분류했어요.', S: [{ a: 'srt', b: 'sha' }, { a: 'srt', b: 'knd' }, { a: 'mis' }] },
  { t: '내가 정한 기준', th: [['trb', 4, 20, 42], ['trr', 52, 20, 42]], end: '내가 정한 기준으로 분류했어요.', S: [{ a: 'own' }, { a: 'own' }] },
  { t: '분류하여 세기', nums: [4, 3, 5], end: '분류하고 그 수를 세어 표로 나타냈어요.', S: [{ a: 'tally', b: 'sha' }, { a: 'tally', b: 'knd' }] },
  { t: '분류한 결과 말하기', th: [['straw', 2, 8, 27], ['straw', 34, 8, 27], ['straw', 66, 8, 27], ['mandarin', 2, 54, 30]], end: '표를 보고 알게 된 것을 말했어요.', S: [{ a: 'tally', b: 'col', q: 1 }, { a: 'tally', b: 'frt', q: 1 }] }] };
UNIT.V = function (s, r) {
  ['crit', 'critok', 'critno', 'srtno', 'srtok', 'mis', 'misno', 'misok', 'own', 'tlyall', 'tlyno', 'tlyok', 'mstno', 'ok'].forEach(k => s(W[k]())); ['col', 'sha', 'knd'].forEach(b => s(W.srt(b))); ['빨간색', '파란색', '노란색', '삼각형', '사각형', '원', '과일', '장난감', '학용품', '딸기', '사과', '귤'].forEach(k => { s(W.tly(k)); s(k) }); s(W.mst(0)); s(W.mst(1)); r(1, 9, n => s(NA[n])); r(1, 20, n => s(sn(n)))
};
