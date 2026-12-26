/* 우리 마을 설계소: 마을 여섯 곳과 이웃의 바람. 지도 글자 — . 빈터, = 길, ~ 강, b 다리, ^ 숲(못 지나감), s 학교, 1~5 이웃집
   바람: ['near',집,시설,칸] 걸어서 몇 칸 안 / ['all',시설,칸] 모든 집에서 / ['far',시설,칸] 모든 집에서 떨어져서 / ['apart',시설,시설,칸] 서로 떨어져서 / ['side',시설,시설] 바로 옆 / ['sch',시설,칸] 학교에서 몇 칸 안 */
var FAC = { lib: '도서관', park: '공원', fire: '소방서', clinic: '보건소', market: '시장', bus: '정류장', trash: '재활용 센터', play: '놀이터' };
var WHO = ['rabbit', 'bear', 'fox', 'squirrel', 'pig'], WN = ['토끼네', '곰네', '여우네', '다람쥐네', '돼지네'];
var TOWN = [
  { n: '작은 마을', m: ['1.=..', '..=.2', '=====', '..=..', '3.=..'], f: ['clinic', 'park'], bn: 4, w: [['near', 1, 'clinic', 3], ['near', 3, 'park', 3], ['near', 2, 'park', 5], ['apart', 'clinic', 'park', 2]] },
  { n: '학교 앞 마을', m: ['1.=..2', '..=...', '======', '..=.s.', '3.=...'], f: ['lib', 'market', 'fire'], bn: 4, w: [['sch', 'lib', 2], ['apart', 'lib', 'market', 4], ['near', 1, 'market', 3], ['all', 'fire', 5]] },
  { n: '강가 마을', m: ['1..~..2', '...~...', '===b===', '...~...', '3..~..4'], f: ['clinic', 'fire', 'play'], bn: 5, w: [['near', 4, 'clinic', 2], ['all', 'fire', 7], ['near', 1, 'play', 4], ['near', 3, 'play', 4], ['apart', 'clinic', 'play', 7]] },
  { n: '숲 마을', m: ['1.=.^.2', '..=.^..', '=======', '.^=...4', '3^=..s.'], f: ['bus', 'trash', 'lib', 'park'], bn: 6, w: [['far', 'trash', 3], ['near', 3, 'bus', 5], ['near', 2, 'bus', 8], ['sch', 'lib', 2], ['side', 'lib', 'park'], ['near', 4, 'park', 3]] },
  { n: '두 다리 마을', m: ['1..~...', '..=b==2', '..=~=..', '..=b=.5', '3..~..4'], f: ['clinic', 'market', 'park', 'trash'], bn: 5, w: [['near', 3, 'clinic', 3], ['near', 2, 'clinic', 5], ['near', 1, 'market', 3], ['apart', 'market', 'park', 5], ['near', 5, 'park', 2], ['far', 'trash', 3]], hard: 1 },
  { n: '새로 생긴 마을', m: ['1.=.^.2', '..=.^..', 'b==b===', '~~~~~..', '3.b.~.4', '..=....'], f: ['fire', 'lib', 'market', 'bus', 'play'], bn: 6, w: [['all', 'fire', 9], ['near', 1, 'lib', 3], ['near', 4, 'lib', 5], ['near', 2, 'market', 4], ['apart', 'lib', 'market', 4], ['near', 3, 'bus', 3], ['near', 4, 'play', 2]], hard: 1 }
];
var VIL = (function () {
  function cells(t, f) { var o = []; t.m.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (f(r[x])) o.push([x, y, r[x]]) }); return o }
  function home(t, n) { return cells(t, function (c) { return c === '' + n })[0] }
  function walk(t, a) { var W = t.m[0].length, H = t.m.length, D = {}, q = [[a[0], a[1], 0]]; D[a[0] + ',' + a[1]] = 0; while (q.length) { var p = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = p[0] + d[0], y = p[1] + d[1], k = x + ',' + y; if (x < 0 || y < 0 || x >= W || y >= H || D[k] !== undefined || '~^'.indexOf(t.m[y][x]) >= 0) return; D[k] = p[2] + 1; q.push([x, y, p[2] + 1]) }) } return D }
  function maps(t) { if (t.D) return t.D; t.D = {}; cells(t, function (c) { return /[1-5s]/.test(c) }).forEach(function (c) { t.D[c[2]] = walk(t, c) }); return t.D }
  /* 두 시설 사이는 걸어서 몇 칸 */
  function between(t, a, b) { var k = a[0] + ',' + a[1], z = t.Z = t.Z || {}, v; z[k] = z[k] || walk(t, a); v = z[k][b[0] + ',' + b[1]]; return v === undefined ? 99 : v }
  function homes(t) { return Object.keys(maps(t)).filter(function (k) { return k !== 's' }) }
  function d(t, n, p) { var v = maps(t)[n][p[0] + ',' + p[1]]; return v === undefined ? 99 : v }
  function ok(t, w, P) { if (w[0] === 'near') return !!P[w[2]] && d(t, w[1], P[w[2]]) <= w[3]; if (w[0] === 'sch') return !!P[w[1]] && d(t, 's', P[w[1]]) <= w[2]; if (w[0] === 'all') return !!P[w[1]] && homes(t).every(function (h) { return d(t, h, P[w[1]]) <= w[2] }); if (w[0] === 'far') return !!P[w[1]] && homes(t).every(function (h) { return d(t, h, P[w[1]]) >= w[2] }); if (!P[w[1]] || !P[w[2]]) return false; var v = between(t, P[w[1]], P[w[2]]); return w[0] === 'side' ? v === 1 : v >= w[3] }
  function lots(t) { return cells(t, function (c) { return c === '.' }) }
  /* 모든 놓는 방법을 따져 가장 많이 들어줄 수 있는 바람 수와 방법 수 */
  function best(t) { if (t.B) return t.B; var L = lots(t), P = {}, b = { n: -1, c: 0, P: null, all: 0 }; (function go(i, used) { if (i === t.f.length) { var n = 0; t.w.forEach(function (w) { if (ok(t, w, P)) n++ }); b.all++; if (n > b.n) { b.n = n; b.c = 0 } if (n === b.n) { b.c++; if (b.c === 1) b.P = Object.assign({}, P) } return } L.forEach(function (l, k) { if (used[k]) return; used[k] = 1; P[t.f[i]] = l; go(i + 1, used); used[k] = 0 }); delete P[t.f[i]] })(0, {}); return t.B = b }
  function say(w) { var F = FAC, J = function (a, x, y) { return K.jo(a, x, y) }; return w[0] === 'near' ? [w[1], J(F[w[2]], '이', '가') + ' 걸어서 ' + w[3] + '칸 안에 있으면 좋겠어요'] : w[0] === 'sch' ? ['s', J(F[w[1]], '이', '가') + ' 학교에서 ' + w[2] + '칸 안에 있으면 좋겠어요'] : w[0] === 'all' ? ['*', F[w[1]] + '에서 어느 집이든 ' + w[2] + '칸 안에 갈 수 있어야 해요'] : w[0] === 'far' ? ['*', J(F[w[1]], '은', '는') + ' 모든 집에서 ' + w[2] + '칸 넘게 떨어지면 좋겠어요'.replace('칸 넘게', '칸 이상')] : w[0] === 'side' ? ['*', J(F[w[1]], '과', '와') + ' ' + J(F[w[2]], '이', '가') + ' 바로 옆에 있으면 좋겠어요'] : ['*', J(F[w[1]], '과', '와') + ' ' + J(F[w[2]], '은', '는') + ' ' + w[3] + '칸 이상 떨어지면 좋겠어요'] }
  return { cells: cells, home: home, walk: walk, d: d, ok: ok, lots: lots, best: best, say: say, homes: homes, between: between }
})();
