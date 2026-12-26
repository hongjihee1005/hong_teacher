/* 구슬 운동(세로 판, 가로 12 × 세로 9칸). 같은 배치면 언제나 같은 결과. levels.json은 search.mjs가 풀리는 배치를 찾아 만듦 */
var SIM = (function () {
  var R = .22, G = 12, DT = 1 / 240, PART = {
    long: { n: '긴 길', seg: [[-1.5, 0, 1.5, 0]], st: 15 }, short: { n: '짧은 길', seg: [[-.9, 0, .9, 0]], st: 15 },
    curve: { n: '굽은 길', seg: arc(), st: 45 }, spring: { n: '용수철', seg: [[-.5, .12, .5, .12, 1], [-.5, -.12, .5, -.12]], st: 15 },
    fan: { n: '선풍기', seg: [[-.3, -.45, -.3, .45]], st: 45 }, domino: { n: '도미노', seg: [[-1.6, 0, 1.6, 0]], st: 0 }
  };
  function arc() { var a = [], i, p, q; for (i = 0; i < 8; i++) { p = i / 8 * Math.PI / 2; q = (i + 1) / 8 * Math.PI / 2; a.push([-1 + Math.sin(0) + 1.7 * Math.sin(p) - .2, .9 - 1.7 * Math.cos(p) + .1, -1 + 1.7 * Math.sin(q) - .2, .9 - 1.7 * Math.cos(q) + .1]) } return a }
  function segs(p) { var a = p.a * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), f = p.f ? -1 : 1; return PART[p.k].seg.map(function (g) { var x1 = g[0] * f, x2 = g[2] * f; return { x1: p.x + x1 * c - g[1] * s, y1: p.y + x1 * s + g[1] * c, x2: p.x + x2 * c - g[3] * s, y2: p.y + x2 * s + g[3] * c, sp: g[4] ? [-s, c] : 0 } }) }
  function make(L, parts) {
    var sg = [], fans = [], dom = [], w = { t: 0, balls: [{ x: L.s[0], y: L.s[1], vx: 0, vy: 0 }], ev: [], gems: L.gems ? L.gems.map(function () { return 0 }) : [], done: 0, still: 0, best: 99 };
    (L.w || []).forEach(function (q) { sg.push({ x1: q[0], y1: q[1], x2: q[2], y2: q[3] }) });
    parts.forEach(function (p, i) { segs(p).forEach(function (q) { q.i = i; sg.push(q) }); if (p.k === 'fan') { var a = p.a * Math.PI / 180; fans.push([p.x, p.y, Math.cos(a), Math.sin(a)]) } if (p.k === 'domino') dom.push({ i: i, x: p.x, y: p.y, f: p.f ? -1 : 1, t: -1, out: 0 }) }); w.dom = dom;
    w.step = function () {
      if (w.done) return; w.t += DT; var mv = 0;
      dom.forEach(function (d) { if (d.t >= 0 && !d.out && w.t - d.t > .72) { d.out = 1; w.balls.push({ x: d.x + 1.35 * d.f, y: d.y + R + .1, vx: 3.2 * d.f, vy: 0 }); w.ev.push(['push', d.i]) } if (d.t >= 0 && !d.out) mv = 9 });
      for (var n = 0; n < w.balls.length; n++) {
        var b = w.balls[n]; if (b.gone) continue; b.vy -= G * DT;
        for (var k = 0; k < fans.length; k++) { var f = fans[k], dx = b.x - f[0], dy = b.y - f[1], u = dx * f[2] + dy * f[3], v = -dx * f[3] + dy * f[2]; if (u > 0 && u < 3.6 && Math.abs(v) < .75) { var q = 26 * (1 - u / 3.6 * .55) * DT; b.vx += f[2] * q; b.vy += f[3] * q } }
        var sp = Math.hypot(b.vx, b.vy); if (sp > 13) { b.vx *= 13 / sp; b.vy *= 13 / sp } b.x += b.vx * DT; b.y += b.vy * DT;
        for (k = 0; k < sg.length; k++) { var s = sg[k], ex = s.x2 - s.x1, ey = s.y2 - s.y1, t = ((b.x - s.x1) * ex + (b.y - s.y1) * ey) / (ex * ex + ey * ey); t = t < 0 ? 0 : t > 1 ? 1 : t; var nx = b.x - s.x1 - ex * t, ny = b.y - s.y1 - ey * t, d = Math.sqrt(nx * nx + ny * ny), m = R + .08; if (d < m && d > 1e-6) { nx /= d; ny /= d; b.x += nx * (m - d); b.y += ny * (m - d); var vn = b.vx * nx + b.vy * ny; if (vn < 0) { if (s.sp && nx * s.sp[0] + ny * s.sp[1] > .7) { b.vx -= vn * nx; b.vy -= vn * ny; b.vx += s.sp[0] * 9; b.vy += s.sp[1] * 9; w.ev.push(['spring', s.i]) } else { var e = vn < -1.2 ? .3 : 0; b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny; b.vx *= .9994; b.vy *= .9994; if (vn < -1.6) w.ev.push(['hit', s.i, -vn]) } } } }
        for (k = 0; k < dom.length; k++) { var o = dom[k], rx = (b.x - o.x) * o.f, ry = b.y - o.y; if (o.t < 0 && rx > -1.45 && rx < .8 && ry > 0 && ry < 1.1) { o.t = w.t; b.vx = -b.vx * .15; w.ev.push(['dom', o.i]) } else if (o.t >= 0 && ry > 0 && ry < 1 && rx > -1.3 && rx < 1 && b.vx * o.f > 0 && n === 0) b.vx = 0 }
        if (L.gems) L.gems.forEach(function (g, i) { if (!w.gems[i] && Math.hypot(g[0] - b.x, g[1] - b.y) < .5) { w.gems[i] = 1; w.ev.push(['gem', i]) } });
        var dg = Math.hypot(L.g[0] - b.x, L.g[1] - b.y); if (dg < w.best) w.best = dg; if (dg < .55) { w.done = 1; w.ev.push(['goal']); return }
        if (b.y < -.8 || b.x < -.6 || b.x > 12.6) { b.gone = 1; w.ev.push(['drop']) } else mv = Math.max(mv, Math.hypot(b.vx, b.vy))
      }
      w.still = mv < .12 ? w.still + DT : 0; if (w.balls.every(function (b) { return b.gone }) && !dom.some(function (d) { return d.t >= 0 && !d.out })) w.done = 2; else if (w.still > 1.2 || w.t > 16) w.done = 3
    }; return w
  }
  return { PART: PART, make: make, segs: segs, R: R, DT: DT }
})();
