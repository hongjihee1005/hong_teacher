/* 1학년 2학기 3단원 모양과 시각([2수03-03]·[2수03-04]·[2수03-05]·[2수03-07]) — 몇 시와 몇 시 30분까지 */
var UNIT = { id: 'v3', no: 3, flat: 1, name: '모양과 시각', c: ['#EDE9F8', '#DFD9F0', '#CDC4E5'], L: [
  { t: '네모, 세모, 동그라미', th: [['frame', 2, 10, 42], ['toast', 52, 4, 38], ['btn', 32, 52, 32]], end: '같은 모양끼리 모았어요.', S: [{ a: 'sort' }, { a: 'find', s: 'tr' }, { a: 'find', s: 'ci' }, { a: 'find', s: 'sq' }] },
  { t: '모양 알아보기', hole: 'note', end: '뾰족한 곳을 살펴 모양을 알아보았어요.', S: [{ a: 'corner' }, { a: 'ask3' }, { a: 'peek', s: 'ci' }, { a: 'peek' }, { a: 'peek' }] },
  { t: '모양으로 꾸미기', th: [['sqy', 30, 45, 38], ['trr', 24, -4, 50], ['cib', 43, 62, 13]], end: '여러 가지 모양으로 꾸몄어요.', S: [{ a: 'fparts', k: 'house' }, { a: 'fparts', k: ['train', 'rocket'][Math.random() * 2 | 0] }, { a: 'build' }] },
  { t: '몇 시', clk: [3, 0], end: '긴바늘이 12를 가리키면 몇 시예요.', S: [{ a: 'clr', m: 0 }, { a: 'cset', m: 0 }] },
  { t: '몇 시 30분', clk: [7, 30], end: '긴바늘이 6을 가리키면 몇 시 30분이에요.', S: [{ a: 'clr', m: 30 }, { a: 'cset', m: 30 }] },
  { t: '시각을 읽고 나타내기', clk: [10, 30], end: '시각을 읽고 시계에 나타냈어요.', S: [{ a: 'cpick' }, { a: 'clr', m: 'mix' }, { a: 'cset', m: 'mix' }] }] };
UNIT.V = function (s, r) {
  ['sortq', 'corner', 'cornno', 'recount', 'peek', 'build', 'built', 'hour', 'half'].forEach(k => s(W[k]())); ['sq', 'tr', 'ci'].forEach(k => { ['shape', 'findq', 'findok', 'isnot', 'peekok', 'peekno', 'parts', 'cornok'].forEach(w => s(W[w](k))); r(1, 5, n => s(W.partn(k, n))) }); [0, 1, 2].forEach(i => s(W.ask3(i))); r(1, 5, n => s(NA[n]));
  [0, 30].forEach(m => { s(W.tiph(m)); s(W.tipc(m)); r(1, 12, h => { s(W.at(h, m)); s(W.cset(h, m)); s(W.cpick(h, m)) }) })
};
