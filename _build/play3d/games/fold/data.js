/* 상자 접기 공장 — 전개도: 바닥(x, z)에 펼친 면들과 접는 자리. 면 {k 종류, p 꼭짓점, par 붙은 면, e 접는 변 [점, 점], ang 접는 각} */
var U = 1.5, SH = { q: { n: '정사각형', w: U, h: U }, a: { n: '큰 직사각형', w: 2.4, h: 1.6 }, b: { n: '긴 직사각형', w: 2.4, h: 1 }, c: { n: '작은 직사각형', w: 1.6, h: 1 }, s: { n: '옆면', w: 1.6, h: 2.6 }, t: { n: '정삼각형', g: 3, w: 1.6 }, u: { n: '정사각형', w: 1.6, h: 1.6 }, r: { n: '옆면', w: 1, h: 2.2 }, x: { n: '정육각형', g: 6, w: 1 }, y: { n: '정오각형', g: 5, w: 1 } };
/* f: [종류, 붙은 면, 그 면의 몇째 변, 내 몇째 변], m: 모자란 면 수, tr: 고를 면 */
var LV = [
  { t: '정육면체 상자', s: '정육면체', f: [['q'], ['q', 0, 2, 0], ['q', 1, 2, 0], ['q', 2, 2, 0], ['q', 1, 1, 0]], m: 1, tr: ['q'] },
  { t: '두 면이 없는 정육면체', s: '정육면체', f: [['q'], ['q', 0, 2, 0], ['q', 1, 1, 0], ['q', 2, 3, 0]], m: 2, tr: ['q'] },
  { t: '필통 상자', s: '직육면체', f: [['a'], ['b', 0, 2, 0], ['a', 1, 2, 0], ['b', 2, 2, 0], ['c', 0, 1, 0]], m: 1, tr: ['a', 'b', 'c'] },
  { t: '두 면이 없는 필통 상자', s: '직육면체', f: [['b'], ['a', 0, 2, 0], ['b', 1, 2, 0], ['c', 1, 3, 0]], m: 2, tr: ['a', 'b', 'c'] },
  { t: '삼각기둥 상자', s: '삼각기둥', g: 3, f: [['s'], ['s', 0, 1, 3], ['t', 1, 2, 0]], m: 2, tr: ['s', 't', 'u'] },
  { t: '육각기둥 상자', s: '육각기둥', g: 6, f: [['r'], ['r', 0, 1, 3], ['r', 1, 1, 3], ['r', 2, 1, 3], ['r', 3, 1, 3], ['x', 1, 0, 0]], m: 2, tr: ['r', 'x', 'y'] }
];
function polyOf(k) { var o = SH[k]; if (!o.g) return [[0, 0], [o.w, 0], [o.w, o.h], [0, o.h]]; var a = [], x = 0, y = 0, i, d = 0; for (i = 0; i < o.g; i++) { a.push([x, y]); x += Math.cos(d) * o.w; y += Math.sin(d) * o.w; d += 2 * Math.PI / o.g } return a }
function elen(p, i) { var a = p[i], b = p[(i + 1) % p.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]) }
/* 면 k의 ce째 변을 변 [a, b]에 맞대어 바깥쪽으로 놓은 꼭짓점 */
function placeOn(k, ce, a, b) { var p = polyOf(k), n = p.length, u = p[ce], v = p[(ce + 1) % n], r = Math.atan2(a[1] - b[1], a[0] - b[0]) - Math.atan2(v[1] - u[1], v[0] - u[0]), c = Math.cos(r), s = Math.sin(r); return p.map(function (q) { var x = q[0] - u[0], y = q[1] - u[1]; return [b[0] + x * c - y * s, b[1] + x * s + y * c] }) }
function join(F, k, par, pe, ce, g) { var q = F[par], a = q.p[pe], b = q.p[(pe + 1) % q.p.length], P = q.k, base = SH[P].g || SH[k].g, side = !base && g && Math.abs(elen(q.p, pe) - SH[P].h) < 1e-6; return { k: k, p: placeOn(k, ce, a, b), par: par, e: [a, b], ang: side ? 2 * Math.PI / g : Math.PI / 2 } }
function netOf(o) { var F = []; o.f.forEach(function (q) { if (q[1] === undefined) F.push({ k: q[0], p: polyOf(q[0]), par: -1 }); else F.push(join(F, q[0], q[1], q[2], q[3], o.g)) }); return F }
function ctr(p) { var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1] }); return [x / p.length, y / p.length] }
/* 평평하게 놓았을 때 겹치는지(볼록한 면끼리, 분리축) */
function over(A, B) { var S = [A, B], i, j; for (i = 0; i < 2; i++) for (j = 0; j < S[i].length; j++) { var a = S[i][j], b = S[i][(j + 1) % S[i].length], nx = b[1] - a[1], ny = a[0] - b[0], d = Math.hypot(nx, ny), f = function (q) { return (q[0] * nx + q[1] * ny) / d }, u = A.map(f), v = B.map(f); if (Math.max.apply(0, u) < Math.min.apply(0, v) + .02 || Math.max.apply(0, v) < Math.min.apply(0, u) + .02) return false } return true }
function same(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) < .01 }
/* 아직 비어 있는 변들 [면, 변] */
function freeE(F) { var o = []; F.forEach(function (f, i) { f.p.forEach(function (a, j) { var b = f.p[(j + 1) % f.p.length], u = F.some(function (g, k) { return k !== i && g.p.some(function (c, l) { var d = g.p[(l + 1) % g.p.length]; return same(a, d) && same(b, c) }) }); if (!u) o.push([i, j]) }) }); return o }
/* 면 k를 [면, 변]에 붙여 보기 → 새 면 또는 까닭 글 */
function tryOn(F, k, i, j, g) { var p = polyOf(k), L = elen(F[i].p, j), ce = -1, n; for (n = 0; n < p.length; n++) if (Math.abs(elen(p, n) - L) < 1e-6) { ce = n; break } if (ce < 0) return '맞닿는 두 변의 길이가 달라요'; var f = join(F, k, i, j, ce, g); return F.some(function (q) { return over(q.p, f.p) }) ? '다른 면과 겹쳐서 붙일 수 없어요' : f }
/* 접은 뒤의 자리: t[i]는 접은 정도 0~1 */
function mats(F, t) { var T = THREE, M = []; F.forEach(function (f, i) { if (f.par < 0) { M.push(new T.Matrix4()); return } var a = new T.Vector3(f.e[0][0], 0, f.e[0][1]), b = new T.Vector3(f.e[1][0], 0, f.e[1][1]), x = b.clone().sub(a).normalize(), c = ctr(f.p), s = new T.Vector3(c[0], 0, c[1]).sub(a).applyAxisAngle(x, .1).y > 0 ? 1 : -1, r = new T.Matrix4().makeRotationAxis(x, s * f.ang * (t ? t[i] : 1)); M.push(new T.Matrix4().multiplyMatrices(M[f.par], new T.Matrix4().makeTranslation(a.x, 0, a.z).multiply(r).multiply(new T.Matrix4().makeTranslation(-a.x, 0, -a.z)))) }); return M }
/* 모두 접었을 때: hole 뚫린 변의 수, dup 겹친 면들 */
function judge(F) { var M = mats(F), E = {}, C = {}, dup = [], hole = 0; F.forEach(function (f, i) { var q = f.p.map(function (p) { var v = new THREE.Vector3(p[0], 0, p[1]).applyMatrix4(M[i]); return [v.x, v.y, v.z].map(function (n) { return Math.round(n * 50) }) }), id = q.map(String).sort().join('|'); if (C[id] !== undefined) dup.push(C[id], i); else C[id] = i; q.forEach(function (a, j) { var k = [String(a), String(q[(j + 1) % q.length])].sort().join('|'); E[k] = (E[k] || 0) + 1 }) }); for (var k in E) if (E[k] !== 2) hole++; return { ok: !hole && !dup.length, hole: hole, dup: dup } }
/* 모자란 면을 채우는 모든 방법(점검과 도움에 씀) */
function solve(F, o, m) { if (!m) return judge(F).ok ? [[]] : []; var out = []; o.tr.forEach(function (k) { freeE(F).forEach(function (e) { var f = tryOn(F, k, e[0], e[1], o.g); if (typeof f === 'string') return; F.push(f); solve(F, o, m - 1).forEach(function (r) { out.push([[k, e[0], e[1]]].concat(r)) }); F.pop() }) }); return out }
/* 모눈에 그린 정사각형 여섯 개 → 전개도 */
var CUBE = ['.#../####/.#..', '#.../####/#...', '#.../####/.#..', '#.../####/..#.', '#.../####/...#', '.#../####/..#.', '##.../.###/.#..', '##.../.###/..#.', '##.../.###/...#', '##../.##./..##', '###../..###'], NOT = ['######', '#..../#####', '##../####', '.#.../#####', '#..#/####', '#.#./###./#...', '.##./.#../###.', '#.##/###.'];
function gridNet(s) { var C = [], F = [], i, j; s.split('/').forEach(function (r, y) { r.split('').forEach(function (c, x) { if (c === '#') C.push([x, y]) }) }); var at = function (x, y) { for (var n = 0; n < C.length; n++) if (C[n][0] === x && C[n][1] === y) return n; return -1 }, best = 0, bn = 0; C.forEach(function (c, n) { var d = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(function (q) { return at(c[0] + q[0], c[1] + q[1]) >= 0 }).length; if (d > bn) { bn = d; best = n } }); var Q = [best], id = {}; id[best] = 0; F.push({ k: 'q', p: sq(C[best]), par: -1 }); function sq(c) { var x = c[0] * U, y = c[1] * U; return [[x, y], [x + U, y], [x + U, y + U], [x, y + U]] } while (Q.length) { var n = Q.shift(), c = C[n];[[0, -1, 0], [1, 0, 1], [0, 1, 2], [-1, 0, 3]].forEach(function (d) { var m = at(c[0] + d[0], c[1] + d[1]); if (m < 0 || id[m] !== undefined) return; var p = F[id[n]].p; id[m] = F.length; F.push({ k: 'q', p: sq(C[m]), par: id[n], e: [p[d[2]], p[(d[2] + 1) % 4]], ang: Math.PI / 2 }); Q.push(m) }) } return F }
/* 접었을 때 i와 마주 보는 면 */
function oppo(F, i) { var M = mats(F), n = M.map(function (m) { return new THREE.Vector3(0, 1, 0).transformDirection(m) }); for (var j = 0; j < F.length; j++) if (n[i].dot(n[j]) < -.99) return j; return -1 }
/* 정육면체·직육면체 전개도에서 i와 j가 왜 마주 보는지: 한 줄에서 한 칸 건너 / 한 줄의 양옆 뚜껑 / 이웃을 빼고 남는 면 */
function whyOppo(F, i, j) {
  var nb = function (k) { return F.map(function (_, n) { return n }).filter(function (n) { return n !== k && F[n].p.some(function (a, x) { var b = F[n].p[(x + 1) % 4]; return F[k].p.some(function (c, y) { var d = F[k].p[(y + 1) % 4]; return same(a, d) && same(b, c) }) }) }) }, C = F.map(function (f) { return ctr(f.p) }), A = nb(i), B = nb(j), mid = A.filter(function (n) { return B.indexOf(n) >= 0 && Math.hypot(C[i][0] + C[j][0] - 2 * C[n][0], C[i][1] + C[j][1] - 2 * C[n][1]) < .3 })[0], r = null;
  if (mid !== undefined) return { k: 'l', m: [mid] };
  [0, 1].forEach(function (ax) { A.forEach(function (a) { B.forEach(function (b) { if (r || a === b || Math.abs(C[a][ax] - C[b][ax]) > .01 || Math.abs(C[i][1 - ax] - C[a][1 - ax]) > .01 || Math.abs(C[j][1 - ax] - C[b][1 - ax]) > .01 || (C[i][ax] - C[a][ax]) * (C[j][ax] - C[b][ax]) >= 0) return; var L = F.map(function (_, n) { return n }).filter(function (n) { return Math.abs(C[n][ax] - C[a][ax]) < .01 && C[n][1 - ax] >= Math.min(C[a][1 - ax], C[b][1 - ax]) - .01 && C[n][1 - ax] <= Math.max(C[a][1 - ax], C[b][1 - ax]) + .01 }); r = { k: 's', m: L } }) }) });
  return r || { k: 'z', m: [] }
}
