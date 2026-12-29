/* 틀린 그림 찾기 — 그림책 장면 엔진(2026-12-29). 캔바로 그린 큰 그림 한 장(base) 위에
   ① 색 덮개(옷·바구니 …) ② 같은 그림에서 가장자리와 그림자까지 뜬 조각(동물·꽃·연 …)을 그 자리에 얹어 한 문제를 만듦.
   상태(state) 한 벌 → 그림 한 장. 다른 곳은 상태의 값 하나만 바꾸므로 나머지는 반드시 똑같음.
   D = { name, dir, dye: [[열쇠, 이름, 크기, 묶음]], at: [조각…](뒤에서 앞 차례) }
   조각 = { id, im: { 그림: [이름, 크기 3·2·1, { f 뒤집기, sz 크기 배, mv 옮길 칸, c {열쇠: [이름, 크기]}, v {지운 판: [이름, 이 색을 바꾸지 않았을 때만]} }] } 여럿이면 하나 고름, p 처음에 있을 확률, g 묶음 } */
function SDSCENE(t, D, ART) {
  var f = t.f, A = ART.A, C = ART.C;
  function pick(r, a) { return a[Math.floor(r() * a.length)] }
  function img(n, b) { return '<image href="' + D.dir + n + '.webp" x="' + f(b[0]) + '" y="' + f(b[1]) + '" width="' + f(b[2]) + '" height="' + f(b[3]) + '" preserveAspectRatio="none"/>' }
  function lum(c) { return .3 * c[0] + .59 * c[1] + .11 * c[2] }
  function dist(a, b) { return Math.abs(lum(a) - lum(b)) * 1.6 + Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) }
  function other(r, c, old) {   /* 흑백으로 뽑아도 알아볼 만큼 다른 색 */
    function rgb(v) { return v ? C[v] : c.o }
    var L = [''].concat(c.n).filter(function (v) { return v !== old }), o = rgb(old), B = L.filter(function (v) { return Math.abs(lum(rgb(v)) - lum(o)) > 30 }); if (!B.length) B = L;
    return pick(r, B.sort(function (a, b) { return dist(rgb(b), o) - dist(rgb(a), o) }).slice(0, 4));
  }
  function init(r, v) {
    var st = { v: v };
    D.dye.forEach(function (d) { st['d_' + d[0]] = r() < .4 ? '' : pick(r, A.base.c[d[0]].n) });
    D.at.forEach(function (o) {
      var im = pick(r, Object.keys(o.im)), c = o.im[im][2].c || {}, s = { on: r() < (o.p || .8) ? 1 : 0, im: im, fl: 0, dx: 0, k: 1, v: '', c: {} };
      Object.keys(c).forEach(function (q) { s.c[q] = r() < .5 ? pick(r, A[im].c[q].n) : '' });
      st[o.id] = s;
    });
    return st;
  }
  function geo(s) { var b = A[s.im].o, w = b[2] * s.k, h = b[3] * s.k; return [b[0] + b[2] / 2 + s.dx - w / 2, b[1] + b[3] - h, w, h] }
  function part(s) {
    var e = A[s.im], b = e.o, h = img(s.im, e.b), cx = b[0] + b[2] / 2, by = b[1] + b[3];
    Object.keys(s.c).forEach(function (q) { if (s.c[q]) h += img(s.im + '_' + q + '_' + s.c[q], e.c[q].b) });
    if (s.v) h += img(s.im + '_' + s.v, e.v[s.v]);
    if (!s.fl && !s.dx && s.k === 1) return h;
    var kx = s.fl ? -s.k : s.k; return '<g transform="matrix(' + kx + ' 0 0 ' + s.k + ' ' + f(cx + s.dx - cx * kx) + ' ' + f(by - by * s.k) + ')">' + h + '</g>';
  }
  function draw(st) {
    var h = img('base', A.base.b);
    D.dye.forEach(function (d) { var v = st['d_' + d[0]]; if (v) h += img('base_' + d[0] + '_' + v, A.base.c[d[0]].b) });
    D.at.forEach(function (o) { if (st[o.id].on) h += part(st[o.id]) });
    return h;
  }
  function mid(b) { return [b[0] + b[2] / 2, b[1] + b[3] / 2, b[2] / 2, b[3] / 2] }
  function diffs(st, r) {
    var L = [];
    function add(n, k, z, g, at, set) { L.push({ n: n, k: k, z: z, g: g, at: [at], set: set }) }
    D.dye.forEach(function (d) { var c = A.base.c[d[0]], s = {}; s['d_' + d[0]] = other(r, c, st['d_' + d[0]]); add(d[1], 'color', d[2], 'd_' + (d[3] || d[0]), mid(c.b), s) });
    D.at.forEach(function (o) {
      var s = st[o.id], e = A[s.im], q = o.im[s.im], b = geo(s), at = mid(b), g = o.g || o.id, x = q[2];
      function set(ch) { var u = {}; u[o.id] = Object.assign({}, s, ch); return u }
      add(q[0], s.on ? 'gone' : 'add', q[1], g, at, set({ on: s.on ? 0 : 1 })); if (!s.on) return;
      if (x.f) add(q[0], 'flip', q[1], g, at, set({ fl: 1 }));
      if (x.mv) add(q[0], 'move', q[1], g, [at[0] + x.mv / 2, at[1], at[2] + Math.abs(x.mv) / 2, at[3]], set({ dx: x.mv }));
      if (x.sz) { var n = Object.assign({}, s, { k: x.sz }); add(q[0], 'size', q[1], g, x.sz > 1 ? mid(geo(n)) : at, set({ k: x.sz })) }
      Object.keys(x.c || {}).forEach(function (k) { var u = {}; u[k] = other(r, e.c[k], s.c[k]); add(x.c[k][0], 'color', x.c[k][1], g, mid(e.c[k].b), set({ c: Object.assign({}, s.c, u) })) });
      Object.keys(x.v || {}).forEach(function (k) { if (!s.c[x.v[k][1]]) add(x.v[k][0], 'part', 1, g, mid(e.v[k]), set({ v: k })) });
    });
    return L;
  }
  return { name: D.name, init: init, draw: draw, diffs: diffs, art: 1 };
}
if (typeof module !== 'undefined') module.exports = SDSCENE;
