/* 빛의 신전: 방 자료와 빛의 길 셈(거울에서 들어온 쪽과 나간 쪽의 기울기가 같게 실제로 계산).
   P 이름 붙은 자리 · s 빛이 들어오는 곳 → to · m 거울 {이름:[앞,뒤]} · x 빛을 나누는 돌 · b 빛 그릇[x,z,색] · c 반짝돌 · g 색유리 · w 벽 · o 기둥 · k 처음에 돌려 놓는 정도 */
var ROOMS = [
  { n: '첫 빛', s: [-6.4, 2], to: 'A', P: { A: [1, 2] }, m: { A: ['S', 'b0'] }, b: [[1, -3]], k: [28] },
  { n: '두 번 꺾기', s: [-6.4, 2.6], to: 'A', P: { A: [-1, 2.6], B: [-1, -2.6] }, m: { A: ['S', 'B'], B: ['A', 'b0'] }, b: [[5, -2.6]], w: [[2, -1.4, 2, 3.4]], k: [-22, 31] },
  { n: '비스듬한 길', s: [-6.4, -2.8], to: 'A', P: { A: [-2, 1], B: [2.4, -2.6] }, m: { A: ['S', 'B'], B: ['A', 'b0'] }, b: [[5, 2.6]], o: [[1.5, 1.7], [-4.4, 2.2], [0, -2.4]], k: [24, -35] },
  { n: '반짝돌 셋', s: [-6.4, 0], to: 'A', P: { A: [-2.6, 0], B: [0, 3], C: [3, -2.8] }, m: { A: ['S', 'B'], B: ['A', 'C'], C: ['B', 'b0'] }, b: [[5.4, 2.6]], c: [[-1.3, 1.5], [1.5, .1], [4.2, -.1]], k: [26, -30, 40] },
  { n: '나누는 돌', s: [-6.4, .4], to: 'X', P: { X: [-1.4, .4], A: [-1.4, -3] }, x: { X: ['S', 'A'] }, m: { A: ['X', 'b1'] }, b: [[5.4, .4], [4.8, -3]], w: [[1.6, 1.4, 1.6, 3.4]], k: [27, -33] },
  { n: '붉은 유리', s: [-6.4, 2.6], to: 'A', P: { A: [-2.8, 2.6], B: [1.6, -2.8] }, m: { A: ['S', 'B'], B: ['A', 'b0'] }, b: [[5.2, 1.4, 'r']], g: [[-.6, -.1, 'r'], [-2.8, -.6, 'b']], k: [-26, 30] },
  { n: '기둥 숲', s: [-6.4, 2.4], to: 'A', P: { A: [-3.4, -2], B: [-.4, 3], C: [2.6, -2.8] }, m: { A: ['S', 'B'], B: ['A', 'C'], C: ['B', 'b0'] }, b: [[5.4, 2.6]], o: [[-.6, -.6], [-5, -2.6], [3.2, 1.2], [.4, -2.8], [-3.2, 2.6], [5.6, -.6]], c: [[-1.9, .5], [4, .1]], k: [30, 28, -34] },
  { n: '엇갈리는 두 빛', s: [-6.4, 0], to: 'X', P: { X: [-2.4, 0], A: [-2.4, 3], B: [2.8, 3] }, x: { X: ['S', 'A'] }, m: { A: ['X', 'B'], B: ['A', 'b1'] }, b: [[5.6, 0, 'b'], [4.6, -3, 'r']], g: [[.6, 0, 'b'], [.2, 3, 'r']], k: [25, -28, 33] },
  { n: '한 바퀴 돌기', s: [-6.4, -3], to: 'A', P: { A: [4.8, -3], B: [4.8, 3], C: [-4, 3], D: [-4, 0] }, m: { A: ['S', 'B'], B: ['A', 'C'], C: ['B', 'D'], D: ['C', 'b0'] }, b: [[2, 0]], c: [[4.8, 0], [.4, 3], [-4, 1.6]], k: [-24, 28, -30, 26] },
  { n: '해의 방', s: [-6.4, 0], to: 'X', P: { X: [-3.2, 0], Y: [1.4, 0], A: [1.4, -3], B: [-3.2, 3] }, x: { X: ['S', 'B'], Y: ['S', 'A'] }, m: { A: ['Y', 'b1'], B: ['X', 'b2'] }, b: [[5.6, 0], [5.4, -3, 'r'], [5.2, 3, 'b']], g: [[3.4, -3, 'r'], [.6, 3, 'b']], k: [24, -27, 32, -36] }];
var LIGHT = (function () {
  var D = Math.PI / 180, HL = .72;
  function nrm(x, z) { var l = Math.hypot(x, z) || 1; return [x / l, z / l] }
  /* 방 → 놓인 것 묶음 */
  function room(L) {
    var o = { s: L.s, m: [], b: (L.b || []).map(function (q) { return { x: q[0], z: q[1], c: q[2] || 'y' } }), c: (L.c || []).map(function (q) { return { x: q[0], z: q[1] } }), g: (L.g || []).map(function (q) { return { x: q[0], z: q[1], c: q[2] } }), w: L.w || [], o: L.o || [] };
    function at(k) { return k === 'S' ? L.s : /^b/.test(k) ? L.b[+k[1]] : L.P[k] }
    var i = 0; ['x', 'm'].forEach(function (t) { for (var k in L[t] || {}) { var p = at(k), a = at(L[t][k][0]), b = at(L[t][k][1]), u = nrm(a[0] - p[0], a[1] - p[1]), v = nrm(b[0] - p[0], b[1] - p[1]), n = nrm(u[0] + v[0], u[1] + v[1]), s = Math.atan2(n[1], n[0]) / D; o.m.push({ x: p[0], z: p[1], sp: t === 'x', sol: s, a: s + (L.k ? L.k[i] : 25) }); i++ } });
    var t = at(L.to); o.d = nrm(t[0] - L.s[0], t[1] - L.s[1]); return o
  }
  /* 빛 한 줄기의 길: {seg:[[x,z,x2,z2,색,세기]], b:{번호:색}, c:{번호:1}, hit:[거울에 닿은 자리]} */
  function trace(o) {
    var r = { seg: [], b: {}, c: {}, hit: [] }, st = [[o.s[0], o.s[1], o.d[0], o.d[1], 'y', 0, null]], n = 0;
    while (st.length && n++ < 60) {
      var q = st.pop(), x = q[0], z = q[1], dx = q[2], dz = q[3], col = q[4], best = 99, ev = null, pass = [];
      if (q[5] > 12) continue;
      function circ(cx, cz, rad) { var a = cx - x, b = cz - z, t = a * dx + b * dz, h = a * a + b * b - t * t; if (t < .02 || h > rad * rad) return 99; return Math.max(.02, t - Math.sqrt(rad * rad - h)) }
      function segm(x1, z1, x2, z2) { var ex = x2 - x1, ez = z2 - z1, de = dx * ez - dz * ex; if (Math.abs(de) < 1e-6) return 99; var t = ((x1 - x) * ez - (z1 - z) * ex) / de, u = ((x1 - x) * dz - (z1 - z) * dx) / de; return t > .02 && u >= 0 && u <= 1 ? t : 99 }
      function up(t, e) { if (t < best) { best = t; ev = e } }
      [[dx > 0 ? 7.2 : -7.2, x, dx], [dz > 0 ? 4 : -4.2, z, dz]].forEach(function (k) { if (Math.abs(k[2]) > 1e-6) up((k[0] - k[1]) / k[2], { k: 'end' }) });
      o.o.forEach(function (p) { up(circ(p[0], p[1], .42), { k: 'end' }) }); o.w.forEach(function (w) { up(segm(w[0], w[1], w[2], w[3]), { k: 'end' }) });
      o.b.forEach(function (p, i) { up(circ(p.x, p.z, .46), { k: 'b', i: i }) });
      o.m.forEach(function (p, i) { if (q[6] === i) return; var a = (p.a + 90) * D, ux = Math.cos(a) * HL, uz = Math.sin(a) * HL; up(segm(p.x - ux, p.z - uz, p.x + ux, p.z + uz), { k: 'm', i: i }) });
      o.c.forEach(function (p, i) { var t = circ(p.x, p.z, .4); if (t < best) pass.push([t, 'c', i]) });
      var gt = 99, gc = null; o.g.forEach(function (p) { if (q[7] === p) return; var a = p.x - x, b = p.z - z, t = a * dx + b * dz, h = Math.sqrt(Math.max(0, a * a + b * b - t * t)); if (t > .02 && h < .5 && t < gt) { gt = t; gc = p } });
      if (gt < best) { pass.forEach(function (e) { if (e[0] < gt) r.c[e[2]] = 1 }); r.seg.push([x, z, x + dx * gt, z + dz * gt, col, q[5]]); if (col === 'y' || col === gc.c) st.push([x + dx * gt, z + dz * gt, dx, dz, gc.c, q[5], null, gc]); continue }
      pass.forEach(function (e) { if (e[0] < best) r.c[e[2]] = 1 }); var X = x + dx * best, Z = z + dz * best; r.seg.push([x, z, X, Z, col, q[5]]);
      if (ev && ev.k === 'b') { r.b[ev.i] = r.b[ev.i] === o.b[ev.i].c ? r.b[ev.i] : col }
      if (ev && ev.k === 'm') { var m = o.m[ev.i], na = m.a * D, nx = Math.cos(na), nz = Math.sin(na), dn = dx * nx + dz * nz, rx = dx - 2 * dn * nx, rz = dz - 2 * dn * nz; r.hit.push({ i: ev.i, x: X, z: Z, dx: dx, dz: dz, rx: rx, rz: rz, g: 90 - Math.acos(Math.min(1, Math.abs(dn))) / D }); st.push([X, Z, rx, rz, col, q[5] + 1, ev.i]); if (m.sp) st.push([X, Z, dx, dz, col, q[5] + 1, ev.i]) }
    }
    r.ok = o.b.every(function (b, i) { return r.b[i] === b.c }) && o.c.every(function (c, i) { return r.c[i] }); return r
  }
  return { room: room, trace: trace, nrm: nrm }
})();
