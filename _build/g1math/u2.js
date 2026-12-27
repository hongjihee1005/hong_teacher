/* 1학년 1학기 2단원 여러 가지 모양([2수03-01]). 모양 이름은 상자·둥근기둥·공 모양 */
var UNIT = { id: 'u2', no: 2, name: '여러 가지 모양', c: ['#E3EEFB', '#D0E1F5', '#B9D0EA'], L: [
  { t: '같은 모양끼리 모아요', th: [['gift', 4, 8, 40], ['can', 50, 6, 28], ['ball', 27, 52, 26]], end: '상자 모양, 둥근기둥 모양, 공 모양으로 모았어요.', S: [{ a: 'sort' }, { a: 'find', s: 'box' }, { a: 'find', s: 'cyl' }, { a: 'find', s: 'ball' }] },
  { t: '구멍으로 본 모양', hole: 'drum', end: '한 부분만 보고도 어떤 모양인지 알 수 있어요.', S: [{ a: 'peek', s: 'box' }, { a: 'peek', s: 'ball' }, { a: 'peek', s: 'cyl' }, { a: 'peek' }, { a: 'peek' }] },
  { t: '굴리고 쌓아요', th: [['ramp', 2, 28, 72], ['lbball', 20, 16, 22]], end: '평평한 곳이 있으면 쌓을 수 있고, 둥근 곳이 있으면 굴릴 수 있어요.', S: [{ a: 'roll' }, { a: 'stack' }, { a: 'who' }, { a: 'who', st: 1 }] },
  { t: '몇 개로 만들었을까요', th: [['robot', 22, 0, 48]], end: '만든 것을 보고 모양의 수를 세었어요.', S: [{ a: 'parts', k: 'robot' }, { a: 'parts', k: 'car' }, { a: 'parts', k: 'castle' }] },
  { t: '내가 만들어요', th: [['lbbox', 4, 40, 34], ['lbcyl', 40, 42, 28], ['lbball', 44, 8, 26]], end: '여러 가지 모양으로 내 작품을 만들었어요.', S: [{ a: 'build' }] }] };
UNIT.V = function (s, r) { ['sortq', 'peek', 'roll', 'stack', 'build', 'built', 'yet', 'recount'].forEach(k => s(W[k]())); ['box', 'cyl', 'ball'].forEach(x => { ['shape', 'findq', 'findok', 'isnot', 'peekok', 'peekno', 'rolls', 'stacks', 'parts'].forEach(k => s(W[k](x))); r(1, 3, n => s(W.partn(x, n))) }); s(W.who()); s(W.who(1)); r(1, 5, n => s(NA[n])) };
