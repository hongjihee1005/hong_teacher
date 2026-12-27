/* 2학년 2학기 4단원 시각과 시간([2수03-07]~[2수03-09]) */
var UNIT = { id: 'q4', no: 4, name: '시각과 시간', c: ['#EDE9F8', '#DFD9F0', '#CDC4E5'], L: [
  { t: '5분씩 세기', clk: [8, 20], end: '긴바늘이 가리키는 수로 몇 분인지 읽었어요.', S: [{ a: 'five' }, { a: 'clm', m: 5 }, { a: 'csm' }] },
  { t: '1분까지 읽기', clk: [10, 13], end: '작은 눈금까지 세어 몇 분인지 읽었어요.', S: [{ a: 'clm', m: 1 }, { a: 'clm', m: 1 }] },
  { t: '몇 시 몇 분 전', clk: [2, 55], end: '다음 시각까지 남은 시간으로 말했어요.', S: [{ a: 'clb' }, { a: 'csm' }] },
  { t: '1시간', clk: [4, 0], end: '육십 분은 한 시간이에요.', S: [{ a: 'hr60' }, { a: 'conv', k: 'h' }] },
  { t: '걸린 시간', txt: '50분', end: '시작한 시각과 끝난 시각으로 걸린 시간을 구했어요.', S: [{ a: 'dura' }, { a: 'dura' }] },
  { t: '하루의 시간', clk: [12, 0], end: '하루는 오전 열두 시간과 오후 열두 시간이에요.', S: [{ a: 'day1' }, { a: 'ampm' }, { a: 'conv', k: 'd' }] },
  { t: '달력', num: 31, end: '달력에서 날짜와 요일의 규칙을 찾았어요.', S: [{ a: 'cal' }, { a: 'conv', k: 'w' }, { a: 'mon' }, { a: 'conv', k: 'y' }] }] };
UNIT.V = function (s, r) {
  ['fv', 'fvok', 'cq', 'cb', 'cbno', 'h1', 'h1ok', 'ch', 'chn', 'du', 'duno', 'd1', 'd1ok', 'apno', 'calno', 'wk', 'mo', 'mook', 'ok', 'recount'].forEach(k => s(W[k]())); [0, 1].forEach(i => { s(W.cqno(i)); s(W.am(i)) }); r(0, 5, i => s(W.ap(i))); s(W.cst(1, 1)); ['d', 'w', 'y'].forEach(k => s(W.dy(k))); s(W.cal('')); s(W.mono(2)); s(W.mono(4)); r(1, 12, h => s(W.hh(h))); r(1, 60, m => s(W.mn(m))); r(0, 99, n => s(sn(n))); [100, 110, 120, 130, 140, 150, 160, 170].forEach(n => nc(n).forEach(s)); r(1, 9, n => s(NA[n])); s('오전'); s('오후')
};
