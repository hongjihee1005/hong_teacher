/* 수학 미술 그림 도구(2026-12-26): 규칙 넷(비추기 mirror · 돌리기 mandala · 밀기 tile · 잇기 string) × 재료 셋(펜 pen · 색종이 cut · 수실 sew)
   메뉴(가운데에 한 번 그으면 네 가지)와 네 화면이 함께 씀.
   획 {m:재료, c:색 번호, w:굵기 0~2, p:[x,y,…]} — 좌표는 화면 가운데가 (0,0), 짧은 쪽 절반이 300인 자(밀기는 한 칸 가운데가 (0,0)) */
var MA = (function () {
  'use strict';
  var COL = ['#3D3A45', '#CF6B53', '#E39A4F', '#E0B34C', '#5E9A6B', '#3F8E86', '#5D86BE', '#8468AE', '#CE7F9A', '#94765A'], TS = 150, PW = [3, 7, 15], SW = [3, 4.6, 7.5], CW = [16, 28, 46];
  function path(s, close) {   // 부드러운 길(한 번만 만들어 둠)
    var k = close ? '_c' : '_o'; if (s[k]) return s[k]; var p = s.p, n = p.length, q = new Path2D(), i; q.moveTo(p[0], p[1]); if (n < 4) q.lineTo(p[0] + .1, p[1]);
    for (i = 2; i < n - 2; i += 2) q.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); if (n > 3) q.lineTo(p[n - 2], p[n - 1]); if (close) q.closePath();
    Object.defineProperty(s, k, { value: q, enumerable: false, configurable: true }); return q;
  }
  function strip(s) {   // 색종이인데 거의 곧은 획이면 길쭉한 종이띠로
    if (s._t == null) { var p = s.p, a = 0, l = 0, n = p.length, i, j; for (i = 0; i < n; i += 2) { j = (i + 2) % n; a += p[i] * p[j + 1] - p[j] * p[i + 1]; if (i + 2 < n) l += Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]) } Object.defineProperty(s, '_t', { value: Math.abs(a / 2) < l * 7 || n < 8, enumerable: false, configurable: true }) } return s._t;
  }
  function light(h, t) { return '#' + [1, 3, 5].map(function (i) { var v = parseInt(h.substr(i, 2), 16); return ('0' + Math.round(v + (255 - v) * t).toString(16)).slice(-2) }).join('') }
  /* 획 하나를 T(변환 목록)만큼 그림. z는 화면 배율(그림자 크기), fast면 그림자 없이 */
  function draw(c, s, T, z, fast, mat) {
    var m = mat || s.m, col = COL[s.c], k = s.k || 1; c.lineCap = c.lineJoin = 'round';
    T.forEach(function (t) {
      c.save(); c.transform(t[0], t[1], t[2], t[3], t[4], t[5]);
      if (m === 'cut') { if (!fast) { c.shadowColor = 'rgba(70,55,40,.42)'; c.shadowBlur = 5 * z; c.shadowOffsetY = 2.6 * z } if (strip(s)) { c.lineCap = 'butt'; c.lineWidth = CW[s.w] * k; c.strokeStyle = col; c.stroke(path(s)) } else { c.fillStyle = col; c.fill(path(s, 1)) } }
      else if (m === 'sew') { var w = SW[s.w] * k; c.setLineDash([w * 2.5, w * 1.75]); c.lineWidth = w; c.strokeStyle = col; if (!fast) { c.shadowColor = 'rgba(70,55,40,.5)'; c.shadowBlur = 1.4 * z; c.shadowOffsetY = 1.3 * z } c.stroke(path(s)); c.shadowColor = 'transparent'; c.lineWidth = w * .3; c.strokeStyle = light(col, .45); c.stroke(path(s)) }
      else { c.lineWidth = PW[s.w] * k; c.strokeStyle = col; c.stroke(path(s)) }
      c.restore();
    });
  }
  function rot(a) { var x = Math.cos(a), y = Math.sin(a); return [x, y, -y, x, 0, 0] }
  function mul(a, b) { return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]] }
  var I = [1, 0, 0, 1, 0, 0], X = [-1, 0, 0, 1, 0, 0], Y = [1, 0, 0, -1, 0, 0], D = [0, 1, 1, 0, 0, 0];
  function cell(i, j, mode) { var o = [1, 0, 0, 1, i * TS, j * TS]; if (mode === 'flip' && (i + j) & 1) return mul(o, X); if (mode === 'turn') return mul(o, rot([0, 1, 3, 2][(i & 1) + (j & 1) * 2] * Math.PI / 2)); return o }
  /* 규칙 → 변환 목록. o: {k 대칭축, n 조각, m 거울도, t 밀기·뒤집기·돌리기}, hw·hh: 밀기에서 덮을 절반 너비·높이 */
  function rule(id, o, hw, hh) {
    if (id === 'mirror') { var t = [I, X]; if (o.k >= 2) t.push(Y, mul(X, Y)); if (o.k >= 4) t = t.concat(t.map(function (q) { return mul(D, q) })); return t }
    if (id === 'mandala') { var r = []; for (var i = 0; i < o.n; i++) { var a = rot(2 * Math.PI * i / o.n); r.push(a); if (o.m) r.push(mul(a, X)) } return r }
    if (id === 'tile') { var c = [], A = Math.ceil(hw / TS) + 1, B = Math.ceil(hh / TS) + 1; for (var j = -B; j <= B; j++) for (i = -A; i <= A; i++) c.push(cell(i, j, o.t)); return c }
    return [I];
  }
  function inv(t, x, y) { var d = t[0] * t[3] - t[1] * t[2]; x -= t[4]; y -= t[5]; return [(t[3] * x - t[2] * y) / d, (t[0] * y - t[1] * x) / d] }
  /* 잇기: 내가 그은 선 위에 핀 n개를 고르게 꽂고 i번 → i×m번(n으로 나눈 나머지)을 곧은 실로 */
  function pins(p, n) { var L = [0], i; for (i = 2; i < p.length; i += 2) L.push(L[L.length - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1])); var T = L[L.length - 1], r = [], k = 0; for (i = 0; i < n; i++) { var d = T * i / (n - 1 || 1); while (k < L.length - 2 && L[k + 1] < d) k++; var f = L[k + 1] > L[k] ? (d - L[k]) / (L[k + 1] - L[k]) : 0; r.push([p[2 * k] + ((p[2 * k + 2] || p[2 * k]) - p[2 * k]) * f, p[2 * k + 1] + ((p[2 * k + 3] || p[2 * k + 1]) - p[2 * k + 1]) * f]) } return r }
  function net(c, P, Q, col, w, dot) { c.save(); c.strokeStyle = col; c.lineWidth = w; c.beginPath(); P.forEach(function (a, i) { var b = Q[i]; if (b) { c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]) } }); c.stroke(); c.fillStyle = col; P.forEach(function (a) { c.beginPath(); c.arc(a[0], a[1], dot, 0, 7); c.fill() }); c.restore() }
  function web(c, s, n, m, w, dot) { if (s.p.length < 6) return; var P = pins(s.p, n); net(c, P, P.map(function (_, i) { return P[i * m % n] }), COL[s.c], w, dot) }
  /* 획들을 반지름 100 안으로 모으기(다른 규칙으로 넘길 때) / 넓히기 */
  function pack(S) { var a = 1e9, b = 1e9, c = -1e9, d = -1e9; S.forEach(function (s) { for (var i = 0; i < s.p.length; i += 2) { a = Math.min(a, s.p[i]); c = Math.max(c, s.p[i]); b = Math.min(b, s.p[i + 1]); d = Math.max(d, s.p[i + 1]) } }); var z = 85 / Math.max(20, (c - a) / 2, (d - b) / 2); return move(S, z, -(a + c) / 2 * z, -(b + d) / 2 * z) }
  function move(S, z, x, y) { return S.map(function (s) { return { m: s.m, c: s.c, w: s.w, k: +((s.k || 1) * z).toFixed(3), p: s.p.map(function (v, i) { return Math.round((v * z + (i & 1 ? y : x)) * 10) / 10 }) } }) }
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  /* 처음에 놓아 두는 본보기 획 셋(반지름 100 안) */
  function sample() {
    function arc(f, n) { var p = []; for (var i = 0; i <= n; i++) { var q = f(i / n); p.push(Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10) } return p }
    return [{ m: 'pen', c: 1, w: 1, p: arc(function (t) { var a = t * 2 * Math.PI; return [-22 + 34 * Math.sin(a), 18 - 62 * Math.cos(a) * (1 - .32 * Math.abs(Math.sin(a)))] }, 40) },
      { m: 'pen', c: 5, w: 1, p: arc(function (t) { var a = -2.6 + t * 5.7, r = 14 + t * 34; return [40 + r * Math.cos(a), 0 + r * Math.sin(a)] }, 40) }, { m: 'pen', c: 3, w: 1, p: arc(function (t) { var a = t * 2 * Math.PI; return [52 + 15 * Math.cos(a), 66 + 15 * Math.sin(a)] }, 20) }];
  }
  /* 끌어서 긋기: at(e) → 좌표, 시작·움직임·끝 */
  function pen(cv, on) {
    var id = null, stylus = false;
    cv.addEventListener('pointerdown', function (e) { if (e.pointerType === 'pen') stylus = true; if (id !== null || e.button > 0 || stylus && e.pointerType === 'touch') return; e.preventDefault(); id = e.pointerId; try { cv.setPointerCapture(id) } catch (x) {} on('start', e) });
    cv.addEventListener('pointermove', function (e) { if (e.pointerId === id) on('move', e) });
    function up(e) { if (e.pointerId === id) { id = null; on('end', e) } } cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  function fit(cv, w, h) { var d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(w * d); cv.height = Math.round(h * d); var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return c }
  return { COL: COL, TS: TS, draw: draw, rule: rule, cell: cell, inv: inv, mul: mul, pins: pins, net: net, web: web, pack: pack, move: move, load: load, save: save, sample: sample, pen: pen, fit: fit, KEY: 'hj-mathart-v1' };
})();
