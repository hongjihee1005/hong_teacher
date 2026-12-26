/* 막대 구조 계산(2D, XPBD): B.N 점 {x,y,vx,vy,m,fx,fy(고정)} · B.M 막대 {a,b,l,f(힘: + 당김, − 누름),lim,x(부러짐),d(길바닥)} */
function BR() {
  var B = { N: [], M: [], sn: 0 };
  B.node = function (x, y, fx, fy) { var n = { x: x, y: y, x0: x, y0: y, vx: 0, vy: 0, m: .12, fx: fx, fy: fy, Fx: 0, Fy: 0 }; B.N.push(n); return n };
  B.bar = function (a, b, lim, d) { var m = { a: a, b: b, l: Math.hypot(a.x - b.x, a.y - b.y), f: 0, lim: lim || 100, d: d }; B.M.push(m); a.m += m.l * .05; b.m += m.l * .05; return m };
  B.step = function (dt, g) {
    var H = Math.max(1, Math.ceil(dt / .0011)), h = dt / H, C = 2.2e-5, i, k, n, m;
    for (k = 0; k < H; k++) {
      for (i = 0; i < B.N.length; i++) { n = B.N[i]; n.px = n.x; n.py = n.y; if (!n.fx) { n.vx += n.Fx / n.m * h; n.vx *= 1 - 2.2 * h; n.x += n.vx * h } if (!n.fy) { n.vy += (n.Fy / n.m - (g === undefined ? 9.8 : g)) * h; n.vy *= 1 - 2.2 * h; n.y += n.vy * h } }
      for (i = 0; i < B.M.length; i++) {
        m = B.M[i]; if (m.x) continue; var a = m.a, b = m.b, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1e-6; dx /= L; dy /= L; var wa = (a.fx ? 0 : dx * dx) / a.m + (a.fy ? 0 : dy * dy) / a.m, wb = (b.fx ? 0 : dx * dx) / b.m + (b.fy ? 0 : dy * dy) / b.m, al = C / h / h, vr = ((b.x - b.px - a.x + a.px) * dx + (b.y - b.py - a.y + a.py) * dy), ga = .06, q = -(L - m.l + ga * vr) / ((1 + ga) * (wa + wb) + al);
        if (!a.fx) a.x -= dx * q / a.m; if (!a.fy) a.y -= dy * q / a.m; if (!b.fx) b.x += dx * q / b.m; if (!b.fy) b.y += dy * q / b.m; m.f += (-q / h / h - m.f) * .012;
        if (B.brk && Math.abs(m.f) > m.lim) { m.x = 1; B.sn++; B.brk(m) }
      }
      for (i = 0; i < B.N.length; i++) { n = B.N[i]; n.vx = (n.x - n.px) / h; n.vy = (n.y - n.py) / h }
    }
  };
  return B
}
/* 골짜기: n 칸 수, w 차 무게, up/dn 위·아래 구멍 줄이 있는지, no 못 쓰는 점, pier 기둥이 받치는 자리, bud 막대 수(없으면 풀이 + 6), q 조건.
   자리마다 조건이 달라 같은 틀로는 풀리지 않음(2026-12-26). 풀이 solOf(G)는 막대를 하나만 빼도 무너지는지 확인한 가장 적은 틀 */
var GORGE = [{ n: 4, w: 1.5, c: '자전거', t: '시냇물', up: 1, dn: 1 }, { n: 4, w: 5, c: '자동차', t: '작은 골짜기', up: 0, dn: 1, q: '위로 전깃줄이 지나가서 아래쪽 점만 쓸 수 있어요' }, { n: 5, w: 5, c: '우편차', t: '너른 냇가', up: 1, dn: 1, bud: 14, q: '막대가 열네 개뿐이에요. 꼭 필요한 곳에만 놓아요' }, { n: 6, w: 6, c: '트럭', t: '깊은 골짜기', up: 0, dn: 1, no: [[.5, -1]], q: '위에는 전깃줄이, 왼쪽 아래에는 바위가 있어요. 벽의 점도 써 봐요' }, { n: 7, w: 9, c: '버스', t: '긴 강', up: 1, dn: 1, pier: 3, q: '버스가 아주 무거워요. 가운데 기둥이 다리를 받쳐 줘요' }, { n: 8, w: 4, c: '소방차', t: '뱃길', up: 1, dn: 0, q: '배가 다녀서 위쪽 점만 쓸 수 있어요' }];
var MAXL = 1.9, LIM = 125;
/* 설계 → 구조. sticks: [[x,y,x,y]…] */
function mkBridge(G, sticks, B) {
  B = B || BR(); var P = {}, D = [], i; function at(x, y) { var k = x + ',' + y; return P[k] || (P[k] = B.node(x, y, 0, 0)) }
  for (i = 0; i <= G.n; i++) { D[i] = at(i, 0) } D[0].fx = D[0].fy = 1; D[G.n].fy = 1; if (G.pier) D[G.pier].fy = 1; for (i = 0; i < G.n; i++) B.bar(D[i], D[i + 1], LIM * 1.8, 1);
  sticks.forEach(function (s) { var m = B.bar(at(s[0], s[1]), at(s[2], s[3]), LIM, 0); m.s = s; [m.a, m.b].forEach(function (n) { if (n.y0 === -1 && (n.x0 === 0 || n.x0 === G.n)) n.fx = n.fy = 1 }) }); B.D = D; return B
}
function warren(n) { var L = [], i; for (i = 0; i < n; i++) { L.push([i, 0, i + .5, 1], [i + .5, 1, i + 1, 0]); if (i) L.push([i - .5, 1, i + .5, 1]) } return L }
function solOf(G) { if (G.pier) return warren(G.pier).concat(warren(G.n - G.pier).map(function (s) { return [s[0] + G.pier, s[1], s[2] + G.pier, s[3]] })); var L = warren(G.n); if (!G.up) L = L.map(function (s) { return [s[0], -s[1], s[2], -s[3]] }); if (G.no) { L = L.filter(function (s) { return !G.no.some(function (p) { return s[0] === p[0] && s[1] === p[1] || s[2] === p[0] && s[3] === p[1] }) }); L.push([0, -1, 1, 0]) } return L }
/* 차: u 앞바퀴 자리. 바퀴마다 가까운 두 점에 무게를 나눔 */
function carLoad(B, u, w, gap) { var D = B.D, n = D.length - 1; B.N.forEach(function (d) { d.Fy = 0 }); [u, u - gap].forEach(function (x) { var i = Math.floor(x), t = x - i; if (i < 0 || i >= n) return; D[i].Fy -= w * 4.9 * (1 - t); D[i + 1].Fy -= w * 4.9 * t }) }
