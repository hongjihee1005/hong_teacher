/* 2학년 1학기 2단원 여러 가지 도형([2수03-02]·[2수03-04]·[2수03-05]) */
var UNIT = { id: 'p2', no: 2, flat: 1, name: '여러 가지 도형', c: ['#F0EBF9', '#E3DAF2', '#D0C4E6'], L: [
  { t: '삼각형', shp: 'tr', end: '삼각형은 곧은 선 세 개로 둘러싸여 있어요.', S: [{ a: 'poly', n: 3 }, { a: 'pickp', s: 'tr' }, { a: 'geo', n: 3 }, { a: 'geo', n: 3 }] },
  { t: '사각형', shp: 'sq', end: '사각형은 곧은 선 네 개로 둘러싸여 있어요.', S: [{ a: 'poly', n: 4 }, { a: 'pickp', s: 'sq' }, { a: 'geo', n: 4 }, { a: 'geo', n: 4 }] },
  { t: '원', shp: 'ci', end: '원은 어느 쪽에서 보아도 똑같이 동그래요.', S: [{ a: 'pickp', s: 'ci' }, { a: 'trace' }, { a: 'cirq' }] },
  { t: '칠교판', shp: 'tg', end: '칠교 조각으로 여러 가지 모양을 만들었어요.', S: [{ a: 'tang', k: 'sq' }, { a: 'tangn' }, { a: 'tang', k: 'house' }, { a: 'tang', k: 'boat' }] },
  { t: '똑같이 쌓기', wd: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [1, 1, 0]], end: '쌓기나무를 똑같이 쌓았어요.', S: [{ a: 'copyw', n: 3 }, { a: 'copyw', n: 4 }, { a: 'copyw', n: 5 }] },
  { t: '쌓은 모양 말하기', wd: [[0, 0, 0], [1, 0, 0, 1], [2, 0, 0]], end: '쌓기나무의 자리를 말로 나타냈어요.', S: [{ a: 'dirw' }, { a: 'dirw' }, { a: 'cntw' }] }] };
UNIT.V = function (s, r) {
  ['side', 'vert', 'sideno', 'vertno', 'geono', 'trc', 'wrote', 'cirq', 'cirok', 'cirno', 'tang', 'tangno', 'tangok', 'tangn', 'tangnok', 'cpy', 'cpyp', 'cpyno', 'cpyok', 'cntw', 'cntno', 'yet', 'ok', 'recount'].forEach(k => s(W[k]())); [3, 4].forEach(n => { s(W.polyok(n)); s(W.geo(n)); s(W.geook(n)) }); ['tr', 'sq', 'ci'].forEach(k => { s(W.pkp(k)); s(W.pkok(k)); s(W.pkno(k)) }); ['위', '앞', '뒤', '왼쪽', '오른쪽'].forEach(d => s(W.dirq(d))); r(1, 9, n => s(NA[n]))
};
