/* 울타리 미로 탐험 — 방향 0 북 · 1 동 · 2 남 · 3 서, 칸 (0,0)은 북서쪽 끝. o[y][x]는 트인 쪽(비트) */
var DN = ['북', '동', '남', '서'], DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
var LMK = { fountain: '분수', mill: '풍차', clock: '시계탑', well: '우물', arch: '꽃 아치', house: '새집', bench: '긴 의자' };
/* w·h 크기, s 씨앗, f 깃발 수, l 볼거리, lp 더 트는 벽 수, th 모습 */
var LV = [
  { t: '새싹 정원', w: 4, h: 4, s: 1, f: 2, l: ['fountain'], lp: 0, th: 0 },
  { t: '장미 정원', w: 5, h: 5, s: 11, f: 3, l: ['arch', 'well'], lp: 1, th: 1 },
  { t: '풍차 정원', w: 6, h: 5, s: 22, f: 3, l: ['mill', 'bench'], lp: 2, th: 2 },
  { t: '단풍 정원', w: 6, h: 6, s: 5, f: 3, l: ['house', 'fountain', 'bench'], lp: 2, th: 3 },
  { t: '눈꽃 정원', w: 7, h: 6, s: 6, f: 4, l: ['clock', 'well', 'arch'], lp: 3, th: 4 },
  { t: '달빛 정원', w: 8, h: 7, s: 40, f: 4, l: ['clock', 'mill', 'fountain', 'house'], lp: 4, th: 5 }
];
/* 모습: 울타리 [어두운·가운데·밝은 잎], 바닥, 하늘 [위, 아래], 안개, 빛 */
var TH = [
  { lf: ['#3F7A34', '#5E9E45', '#8CC465'], gr: ['#E6D3A6', '#C0A46C'], sky: ['#8FC9EC', '#DDF1F5'], sun: ['#FFF3D8', 2.5], hm: 1.3, gs: ['#9CCB66', '#5F9A3F'] },
  { lf: ['#2F6B3E', '#478A4C', '#72B062'], gr: ['#E9D8BC', '#BFA27A'], sky: ['#9FD0F0', '#FBE9EC'], sun: ['#FFF0DC', 2.5], hm: 1.3, gs: ['#8CC060', '#55903E'], fl: '#D9365A' },
  { lf: ['#4B7F2B', '#74A33B', '#A9CC5C'], gr: ['#DDC28A', '#AF8C50'], sky: ['#7CBCE8', '#F1F6DC'], sun: ['#FFF6D0', 2.6], hm: 1.25, gs: ['#B4CF62', '#7DA23E'], fl: '#FFD84A' },
  { lf: ['#A5451F', '#D3702A', '#EFA341'], gr: ['#D9BE92', '#A5814F'], sky: ['#88B9DC', '#FBE3C2'], sun: ['#FFE2B0', 2.5], hm: 1.2, gs: ['#C9AE58', '#97803A'], fl: '#F6C945' },
  { lf: ['#356257', '#4F8073', '#E9F3F6'], gr: ['#EEF4F8', '#C3D3DE'], sky: ['#A9C7DE', '#F0F6FA'], sun: ['#FFFFFF', 2.3], hm: 1.35, gs: ['#F2F7FA', '#C9D9E3'], sn: 1 },
  { lf: ['#1E4A45', '#2F6A5C', '#4E8F74'], gr: ['#8E8FA8', '#5F6080'], sky: ['#141C46', '#4A4F8C'], sun: ['#BFCBFF', 1.7], hm: 1, gs: ['#3F6A5C', '#274A44'], nt: 1 }
];
function blank(w, h) { var a = [], y, x; for (y = 0; y < h; y++) { a.push([]); for (x = 0; x < w; x++) a[y].push(0) } return { w: w, h: h, o: a, lm: [], fl: [], st: [0, h - 1, 0], ex: [w - 1, 0, 0] } }
function isIn(m, x, y) { return x >= 0 && y >= 0 && x < m.w && y < m.h }
function openW(m, x, y, d, off) { var u = x + DX[d], v = y + DY[d]; if (!isIn(m, u, v)) return; if (off) { m.o[y][x] &= ~(1 << d); m.o[v][u] &= ~(1 << (d + 2) % 4) } else { m.o[y][x] |= 1 << d; m.o[v][u] |= 1 << (d + 2) % 4 } }
function lmAt(m, x, y) { return m.lm.filter(function (l) { return l[1] === x && l[2] === y })[0] }
function canGo(m, x, y, d) { return !!(m.o[y][x] >> d & 1) && !lmAt(m, x + DX[d], y + DY[d]) }
function carve(m, r) { var seen = {}, st = [[m.st[0], m.st[1]]]; seen[st[0]] = 1; while (st.length) { var c = st[st.length - 1], n = [0, 1, 2, 3].filter(function (d) { var x = c[0] + DX[d], y = c[1] + DY[d]; return isIn(m, x, y) && !seen[[x, y]] }); if (!n.length) { st.pop(); continue } var d = n[r() * n.length | 0]; openW(m, c[0], c[1], d); c = [c[0] + DX[d], c[1] + DY[d]]; seen[c] = 1; st.push(c) } return m }
function distTo(m, a) { var D = {}, Q = [[a[0], a[1]]]; D[Q[0]] = 0; while (Q.length) { var c = Q.shift(); for (var d = 0; d < 4; d++) if (canGo(m, c[0], c[1], d)) { var n = [c[0] + DX[d], c[1] + DY[d]]; if (D[n] === undefined) { D[n] = D[c] + 1; Q.push(n) } } } return D }
function mazeOf(o) {
  var r = K.rnd(o.s * 977), m = carve(blank(o.w, o.h), r), x, y, i, E = []; m.t = o.t; m.th = o.th;
  for (i = 0; i < 200 && E.length < o.lp; i++) { x = r() * o.w | 0; y = r() * o.h | 0; var d = r() * 4 | 0; if (isIn(m, x + DX[d], y + DY[d]) && !(m.o[y][x] >> d & 1)) { openW(m, x, y, d); E.push(1) } }
  var L = []; for (y = 0; y < o.h; y++) for (x = 0; x < o.w; x++) { var n = 0; for (d = 0; d < 4; d++) n += m.o[y][x] >> d & 1; if (n === 1 && !(x === m.st[0] && y === m.st[1]) && !(x === m.ex[0] && y === m.ex[1])) L.push([x, y]) }
  L = K.shuf(L, r); o.l.forEach(function (k) { var c = L.pop(); if (c) m.lm.push([k, c[0], c[1]]) }); var D = distTo(m, m.st), A = []; for (y = 0; y < o.h; y++) for (x = 0; x < o.w; x++) if (D[[x, y]] > 1 && !(x === m.ex[0] && y === m.ex[1])) A.push([x, y]); A = K.shuf(A, r); /* 깃발은 막다른 곳 먼저, 서로 세 칸 넘게 떨어지게 */ L.concat(A).forEach(function (c) { if (m.fl.length < o.f && m.fl.every(function (q) { return Math.abs(q[0] - c[0]) + Math.abs(q[1] - c[1]) > 2 })) m.fl.push(c) }); m.fl.sort(function (a, b) { return D[a] - D[b] }); m.st[2] = [0, 1, 2, 3].filter(function (d) { return canGo(m, m.st[0], m.st[1], d) })[0]; return m
}
/* 깃발을 차례로 돌아 문까지 가는 가장 짧은 칸 수 */
function bestOf(m) { var P = [m.st].concat(m.fl, [m.ex]), s = 0; for (var i = 1; i < P.length; i++) { var d = distTo(m, P[i - 1])[[P[i][0], P[i][1]]]; if (d === undefined) return -1; s += d } return s }
/* 그 칸에서 네 방향으로 보이는 것: 몇 칸 트였나 + 끝에 있는 볼거리 */
function sight(m, x, y) { return [0, 1, 2, 3].map(function (d) { var n = 0, a = x, b = y; while (m.o[b][a] >> d & 1) { a += DX[d]; b += DY[d]; n++; var l = lmAt(m, a, b); if (l) return n + l[0] } return n }).join() }
