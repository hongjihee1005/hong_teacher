/* 2학년 2학기 5단원 표와 그래프([2수04-02]·[2수04-03]) */
var UNIT = { id: 'q5', no: 5, name: '표와 그래프', c: ['#FBE8E1', '#F5D8CD', '#EBC4B5'], L: [
  { t: '자료를 표로 나타내기', nums: [3, 5, 4], end: '자료를 세어 표로 나타냈어요.', S: [{ a: 'tally', b: 'frt' }, { a: 'tally', b: 'knd' }] },
  { t: '그래프로 나타내기', gr: 'o', end: '표를 보고 그래프로 나타냈어요.', S: [{ a: 'ogr' }, { a: 'ogr' }] },
  { t: '옆으로 그리는 그래프', gr: '×', end: '그래프를 옆으로도 그렸어요.', S: [{ a: 'ogr', h: 1 }, { a: 'ogr', h: 1, s: 't' }] },
  { t: '그래프 읽기', gr: 't', end: '그래프를 보고 알 수 있는 것을 말했어요.', S: [{ a: 'grq' }, { a: 'grq' }, { a: 'grw' }] }] };
UNIT.V = function (s, r) {
  ['tlyall', 'tlyno', 'tlyok', 'ogn2', 'ogok', 'gmno', 'gdno', 'gw', 'gw2', 'gwno', 'ok'].forEach(k => s(W[k]())); [0, 1].forEach(i => { s(W.og(i)); s(W.ogno(i)); s(W.gm(i)) }); s(W.gd('straw', 'apple')); ['과일', '장난감', '학용품', '딸기', '사과', '귤'].forEach(k => { s(W.tly(k)); s(k) }); ['straw', 'apple', 'mandarin', 'cookie'].forEach(k => s(OB[k])); r(1, 9, n => s(NA[n])); r(0, 20, n => s(sn(n)))
};
