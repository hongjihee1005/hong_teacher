/* 루빅스 큐브 학습관 점검: node _build/cube/check.js
   ① 도우미가 섞은 큐브를 끝까지 맞추는지 ② 차시 화면(보기·따라 하기 기호, 연습 문제가 힌트만 따라가도 목표에 닿는지)
   ③ 확인 문제(정답이 보기에 있고 보기가 겹치지 않음) ④ 가르치는 규칙(오른손 공식 횟수 등)이 맞는지 */
var path = require('path'), H = __dirname;
global.window = global; global.addEventListener = function () { };
['cube.js', 'solver.js', 'lessons.js', 'util.js'].forEach(function (f) { require(path.join(H, f)); });
var C = CUBE, S = CSOLVE, K = CB_COURSE, U = CBU, bad = 0, n = 0;
function fail(m) { bad++; console.log('[문제] ' + m); }
function rs(k) { return K.rs(k); }
/* ① */
for (var t = 0; t < 150; t++) { var st = C.apply(C.SOLVED, rs(22)), r = S.solveAll(st, 80); n++; if (!r.ok || !C.isSolved(C.apply(st, r.moves))) fail('도우미가 못 맞춤: ' + (r.stage || '')); }
/* ② */
function goalFn(g) { return g === 'solved' ? C.isSolved : g === 'mini' ? U.miniDone : g; }
K.L.forEach(function (L) {
  ['learn', 'try', 'check', 'more'].forEach(function (ph) {
    (L[ph] || []).forEach(function (s) {
      if ((s.t === 'show' || s.t === 'follow') && !C.parse(s.alg).length) fail(L.id + ' 기호 없음 ' + s.h);
      if ((s.t === 'show' || s.t === 'follow') && C.parse(s.alg).some(function (m) { return !C.PERM[m]; })) fail(L.id + ' 모르는 기호 ' + s.alg);
      if (s.t === 'quiz') s.ids.forEach(function (id) { if (!K.Q[id]) fail(L.id + ' 없는 문제 ' + id); });
      if (s.t !== 'task') return;
      for (var i = 0; i < 25; i++) {
        var p, tr = 0; do { p = s.gen(); if (!p.goal) p.goal = s.goal; } while (p.goal !== 'free' && goalFn(p.goal)(p.set) && ++tr < 30); n++;
        if (p.goal === 'free') continue;
        var g = goalFn(p.goal), st = p.set, hist = [], k = 0;
        if (g(st)) { fail(L.id + ' ' + s.h + ': 처음부터 목표 상태'); break; }
        while (!g(st) && k++ < 40) {
          var h = U.hint(st, p, hist);
          if (!h || !h.moves || !h.moves.length) { fail(L.id + ' ' + s.h + ': 힌트 없음(' + (h && h.html || '') .replace(/<[^>]+>/g, '').slice(0, 60) + ')'); break; }
          st = C.apply(st, h.moves); hist = hist.concat(h.moves);
        }
        if (!g(st)) { fail(L.id + ' ' + s.h + ': 힌트로 목표에 못 닿음'); break; }
      }
    });
  });
});
/* ③ */
Object.keys(K.Q).forEach(function (id) {
  for (var i = 0; i < 40; i++) { var q = K.Q[id](); n++; if (q.opts.indexOf(q.a) < 0) fail('문제 ' + id + ' 정답이 보기에 없음'); if (new Set(q.opts).size !== q.opts.length) fail('문제 ' + id + ' 보기 겹침'); if (q.opts.length < 2) fail('문제 ' + id + ' 보기 모자람'); }
});
K.MAD.forEach(function (m) { if (m.exam.length < 10) fail(m.id + ' 시험 문제 모자람'); m.exam.forEach(function (id) { if (!K.Q[id]) fail(m.id + ' 없는 시험 문제 ' + id); }); });
/* ④ */
function order(a) { var st = C.apply(C.SOLVED, a), k = 1; while (!C.isSolved(st) && k < 500) { st = C.apply(st, a); k++; } return k; }
[['R', 4], ['R2', 2], ["R U R' U'", 6], ['R U', 105], ['R2 L2 U2 D2 F2 B2', 2]].forEach(function (x) { if (order(x[0]) !== x[1]) fail('되풀이 횟수 ' + x[0] + ' = ' + order(x[0])); });
[[1, 'R'], [3, 'U'], [5, 'F']].forEach(function (x) { /* 흰 꼭짓점 방향별 오른손 공식 횟수 */
  var st = C.apply(C.SOLVED, C.invert("(R U R' U')" + x[0])), w = { R: C.at('R', 0), U: C.at('U', 8), F: C.at('F', 2) }[x[1]];
  if (st[w] !== 'W') fail('오른손 공식 ' + x[0] + '번 = 흰색 ' + x[1] + ' 아님');
});
console.log('루빅스 큐브 학습관 점검 ' + n + '가지 · 문제 ' + bad + '개');
process.exit(bad ? 1 : 0);
