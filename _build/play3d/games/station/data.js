/* 전기 회로: 부품·전선을 저항으로 보고 전류를 계산(마디 전압법). 저항·전압은 놀이에 맞게 정한 값 */
var CIR = (function () {
  /* 물체: 이름, 전기가 통하는지, 색 */
  var OBJ = [['고무', 0, '#3B3F46'], ['나무 막대', 0, '#C79A62'], ['철 클립', 1, '#B9C3CC'], ['플라스틱 빨대', 0, '#F08E9B'], ['알루미늄 포일', 1, '#E3E8EC']];
  var RES = { L: 10, M: 8, Z: 14, E: 5 };
  var LV = [
    { n: '조종실', s: '전구에 불을 켜요', c: [['B', 'B1', -1.7, -1.5], ['L', 'L1', 1.5, 1.2]], g: [{ on: { L1: .1 } }], w: [['B1b', 'L1b'], ['L1a', 'B1a']], tip: '전지의 두 극에서 나온 전선이 전구의 두 곳에 모두 닿아야 해요.' },
    { n: '침실', s: '스위치로 불을 켜고 꺼요', c: [['B', 'B1', -2, -1.6], ['S', 'S1', 2, -.6], ['L', 'L1', -.6, 1.5]], g: [{ sw: [1], on: { L1: .1 } }, { sw: [0], off: ['L1'] }], w: [['B1b', 'S1a'], ['S1b', 'L1b'], ['L1a', 'B1a']], tip: '스위치도 전기가 지나는 길 가운데에 있어야 해요.' },
    { n: '식당', s: '전지 두 개로 더 밝게 켜요', c: [['B', 'B1', -2.2, -1.6], ['B', 'B2', 1.9, -1.6, 1], ['L', 'L1', 0, 1.4]], g: [{ on: { L1: .25 } }], w: [['B1b', 'B2a'], ['B2b', 'L1b'], ['L1a', 'B1a']], f: { B2: 0 }, tip: '한 전지의 (+)극을 다른 전지의 (−)극에 이어요. 전지를 누르면 방향이 바뀌어요.' },
    { n: '공기 정화실', s: '날개를 화살표 쪽으로 돌려요', c: [['B', 'B1', -1.8, -1.6, 1], ['S', 'S1', 2.1, -1.2], ['M', 'M1', 0, 1.2]], g: [{ sw: [1], dir: { M1: 1 } }, { sw: [0], off: ['M1'] }], w: [['B1b', 'S1a'], ['S1b', 'M1b'], ['M1a', 'B1a']], f: { B1: 1 }, tip: '전지의 방향을 바꾸면 날개가 도는 방향도 바뀌어요.' },
    { n: '창고', s: '끊어진 곳에 알맞은 물체를 끼워요', c: [['B', 'B1', -2, -1.6], ['O', 'O1', 1.9, -1.4], ['L', 'L1', 0, 1.4]], p: [['B1b', 'O1a'], ['L1a', 'B1a']], g: [{ on: { L1: .1 } }], w: [['B1b', 'O1a'], ['O1b', 'L1b'], ['L1a', 'B1a']], f: { O1: 2 }, tip: '물체를 누르면 다른 물체로 바뀌어요. 전기가 통하는 물체를 찾아요.' },
    { n: '경보실', s: '스위치로 버저를 울려요', c: [['B', 'B1', -2.3, 1.2], ['Z', 'Z1', 2, 1.1], ['S', 'S1', 0, -1.5]], g: [{ sw: [1], on: { Z1: .08 } }, { sw: [0], off: ['Z1'] }], w: [['B1b', 'Z1b'], ['Z1a', 'S1b'], ['S1a', 'B1a']], tip: '버저는 전선을 바꾸어 이으면 울리지 않아요. 긴 다리 (+)를 전지의 (+)극 쪽에 이어요.' },
    { n: '화물칸', s: '전자석으로 철 상자를 들고 내려요', c: [['B', 'B1', -2.3, -1.7], ['S', 'S1', 2.1, -1.7], ['E', 'E1', 0, 1.6]], g: [{ sw: [1], on: { E1: .2 } }, { sw: [0], off: ['E1'] }], w: [['B1b', 'S1a'], ['S1b', 'E1b'], ['E1a', 'B1a']], tip: '전자석은 전기가 흐를 때에만 철을 끌어당겨요.' },
    { n: '도킹 문', s: '더 센 전자석으로 무거운 문을 들어요', c: [['B', 'B1', -2.6, -.2], ['B', 'B2', -2.6, -1.9, 1], ['S', 'S1', 2.1, -1.7], ['E', 'E1', .9, 1.7]], g: [{ sw: [1], on: { E1: .45 } }, { sw: [0], off: ['E1'] }], w: [['B1b', 'E1a'], ['E1b', 'S1b'], ['S1a', 'B2a'], ['B2b', 'B1a']], f: { B2: 0 }, tip: '전지 두 개를 서로 다른 극끼리 이으면 전자석이 더 세져요.' },
    { n: '실험실', s: '전구 두 개를 모두 켜요', c: [['B', 'B1', -2.4, -1.7], ['B', 'B2', 2, -1.7], ['L', 'L1', -1.6, 1.3], ['L', 'L2', 1.7, 1.3]], g: [{ on: { L1: .1, L2: .1 } }], w: [['B1b', 'B2a'], ['B2b', 'L2b'], ['L2a', 'L1b'], ['L1a', 'B1a']], tip: '한 줄로 이어도 되고, 전구마다 길을 따로 만들어도 돼요.' },
    { n: '휴게실', s: '전구 두 개를 따로따로 켜고 꺼요', c: [['B', 'B1', -2.9, -1], ['S', 'S1', -.3, .5], ['S', 'S2', -.3, -2], ['L', 'L1', 2.6, 1.3], ['L', 'L2', 2.6, -1.4]], g: [{ sw: [1, 0], on: { L1: .1 }, off: ['L2'] }, { sw: [0, 1], on: { L2: .1 }, off: ['L1'] }, { sw: [1, 1], on: { L1: .1, L2: .1 } }], w: [['B1b', 'S1a'], ['B1b', 'S2a'], ['S1b', 'L1a'], ['S2b', 'L2a'], ['L1b', 'B1a'], ['L2b', 'B1a']], tip: '전구마다 스위치를 하나씩 두고, 전기가 지나는 길을 두 갈래로 만들어요. 한 곳에 전선을 두 개 이어도 돼요.' }];
  /* c: 부품, st: {id: 상태}(전지 뒤집기·스위치·물체), w: 전선 [[단자,단자]] → {I:{id:전류(a→b)}, W:[전선 전류], short} */
  function solve(c, st, w) {
    var id = {}, n = 0, G = [], J = [], i, j, k; function nd(t) { if (id[t] === undefined) id[t] = n++; return id[t] } c.forEach(function (q) { nd(q[1] + 'a'); nd(q[1] + 'b') });
    for (i = 0; i < n; i++) { G.push(new Array(n).fill(0)); G[i][i] = 1e-7; J.push(0) } function g(a, b, y) { G[a][a] += y; G[b][b] += y; G[a][b] -= y; G[b][a] -= y }
    function sys(skip) {
      var A, x; c.forEach(function (q) { var a = id[q[1] + 'a'], b = id[q[1] + 'b'], s = st[q[1]]; if (q[0] === 'B') { var y = 1 / .3, e = (s ? -1 : 1) * 1.5 * y; g(a, b, y); J[b] += e; J[a] -= e } else if (q[0] === 'S') { if (s) g(a, b, 1 / .01) } else if (q[0] === 'O') { if (OBJ[s][1]) g(a, b, 1 / .01) } else if (!skip[q[1]]) g(a, b, 1 / RES[q[0]]) }); w.forEach(function (q) { g(id[q[0]], id[q[1]], 50) });
      A = G.map(function (r, i) { return r.concat(J[i]) }); for (i = 0; i < n; i++) { var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; x = A[i]; A[i] = A[p]; A[p] = x; for (j = 0; j < n; j++) if (j !== i) { var f = A[j][i] / A[i][i]; if (f) for (k = i; k <= n; k++) A[j][k] -= f * A[i][k] } } return A.map(function (r, i) { return r[n] / r[i] })
    }
    function run(skip) { for (i = 0; i < n; i++) { G[i].fill(0); G[i][i] = 1e-7; J[i] = 0 } var v = sys(skip), I = {}, sh = false; c.forEach(function (q) { var d = v[id[q[1] + 'a']] - v[id[q[1] + 'b']], s = st[q[1]]; if (q[0] === 'B') { var y = (d + (s ? -1 : 1) * 1.5) / .3; I[q[1]] = y; if (Math.abs(y) > 2) sh = true } else if (q[0] === 'S') I[q[1]] = s ? d / .01 : 0; else if (q[0] === 'O') I[q[1]] = OBJ[s][1] ? d / .01 : 0; else I[q[1]] = skip[q[1]] ? 0 : d / RES[q[0]] }); return { I: I, W: w.map(function (q) { return (v[id[q[0]]] - v[id[q[1]]]) * 50 }), short: sh } }
    var sk = {}, r = run(sk), again = false; c.forEach(function (q) { if (q[0] === 'Z' && r.I[q[1]] > -.01) { sk[q[1]] = 1; again = true } }); /* 버저는 b가 (+): b→a로 흐를 때만 */ return again ? run(sk) : r
  }
  function test(L, st, w) { for (var i = 0; i < L.g.length; i++) { var q = L.g[i], s = Object.assign({}, st), k = 0; if (q.sw) L.c.forEach(function (c) { if (c[0] === 'S') s[c[1]] = q.sw[k++] }); var r = solve(L.c, s, w), ok = !r.short; for (var a in q.on || {}) if (Math.abs(r.I[a]) < q.on[a]) ok = false; (q.off || []).forEach(function (a) { if (Math.abs(r.I[a]) > .02) ok = false }); for (a in q.dir || {}) if (r.I[a] * q.dir[a] < .05) ok = false; if (!ok) return { i: i, st: s, r: r } } return null }
  function init(L) { var s = {}; L.c.forEach(function (c) { s[c[1]] = c[0] === 'B' ? c[4] || 0 : 0 }); return s }
  return { OBJ: OBJ, LV: LV, solve: solve, test: test, init: init }
})();
