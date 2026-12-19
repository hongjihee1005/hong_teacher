/* 계절·행사 만들기 — 12월 트리 팝업 카드 'A 귀여운 캐릭터' 그림체 견본 (2026-12-19, 사이트에는 아직 넣지 않음)
   선생님이 고르신 그림체 A: 굵고 둥근 선(짙은 갈색), 모서리를 둥글린 모양, 점 눈·웃는 입·볼터치 얼굴, 파스텔 색.
   손그림 흔들림(Rough.js·perfect-freehand·simplex-noise)은 쓰지 않고 SVG로 반듯하게 그림.
   Paper.js(모양 합치기·옮기기) · Clipper2(오리는 여유선·풀칠 날개) · opentype.js(꾸밈 글자)는 그대로 씀.
   카드 짜임은 새 판(m12_new.js)과 같음: 1학년 상자 1개, 3학년 카드 안쪽(상자 2개) + 조각.
   쓰는 법: m12_sample.js까지 불러온 뒤 CR.mode를 정하고 CR.sampleCute.page1() / page2() / page3(). */
(function () {
'use strict';
var C = window.CR, P = C.P, K = C.sample.kit, pp = window.paper, CL = window.Clipper2, KC = CL.Clipper, NZ = CL.FillRule.NonZero;
var N = C.sampleCute = {}, Y0 = 148.5, NI = { insert: false };
var INK = '#3B302C', LW = .85;
var PAL = { tree: '#7CC68A', tree2: '#5DB476', red: '#F2877B', gold: '#FFD36E', blue: '#8DCAF0', pink: '#F7B5C6', snow: '#FFFFFF', brown: '#C48A5C',
  cream: '#FFF4DE', orange: '#FFA562', purple: '#B9A2E6', sky: '#E4F2FB', mint: '#A8E0C8', navy: '#7E92C9' };
var bw = function () { return C.mode !== 'color'; };
var F = function (k) { return bw() ? '#fff' : (PAL[k] || k); };
var f = function (n) { return Math.round(n * 100) / 100; };

/* ── 그리는 틀: 그림마다 바닥 가운데(0,0)에서 '단위'로 그리고, 크기 u(mm/단위)로 옮김. 선 굵기는 늘 같은 mm ── */
function G(cx, by, u) {
  var k = LW / u, o = { s: '', sil: [] };
  o.P = function (d, c, w, sil) { o.s += '<path d="' + d + '" fill="' + (c == null ? 'none' : F(c)) + '" stroke="' + INK + '" stroke-width="' + f(k * (w || 1)) + '" stroke-linejoin="round" stroke-linecap="round"/>'; if (sil) o.sil.push(d); return o; };
  o.L = function (d, w) { o.s += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + f(k * (w || 1)) + '" stroke-linecap="round" stroke-linejoin="round"/>'; return o; };
  o.dot = function (x, y, r) { o.s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + INK + '"/>'; return o; };
  o.raw = function (t) { o.s += t; return o; };
  o.face = function (x, y, s, mouth) {
    o.dot(x - 7 * s, y, 2.4 * s).dot(x + 7 * s, y, 2.4 * s);
    if (!bw()) o.raw('<ellipse cx="' + f(x - 12 * s) + '" cy="' + f(y + 4.5 * s) + '" rx="' + f(3.6 * s) + '" ry="' + f(2.2 * s) + '" fill="#FF9F9F" opacity=".8"/><ellipse cx="' + f(x + 12 * s) + '" cy="' + f(y + 4.5 * s) + '" rx="' + f(3.6 * s) + '" ry="' + f(2.2 * s) + '" fill="#FF9F9F" opacity=".8"/>');
    if (mouth !== false) o.L('M' + f(x - 3.4 * s) + ' ' + f(y + 3 * s) + 'Q' + f(x) + ' ' + f(y + 7 * s) + ' ' + f(x + 3.4 * s) + ' ' + f(y + 3 * s), .7);
    return o;
  };
  o.done = function () {
    var M = new pp.Matrix(u, 0, 0, u, cx, by);
    return { svg: '<g transform="translate(' + f(cx) + ' ' + f(by) + ') scale(' + f(u) + ')">' + o.s + '</g>',
      shapes: o.sil.map(function (d) { var it = pp.PathItem.create(d); it.transform(M); return it; }) };
  };
  return o;
}
/* 모서리 둥근 다각형 */
function rp(pts, r) {
  var n = pts.length, d = '';
  for (var i = 0; i < n; i++) {
    var p = pts[i], a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r;
    var da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1]), k1 = Math.min(ri, da / 2) / da, k2 = Math.min(ri, db / 2) / db;
    d += (i ? 'L' : 'M') + f(p[0] + (a[0] - p[0]) * k1) + ' ' + f(p[1] + (a[1] - p[1]) * k1) + 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f(p[0] + (b[0] - p[0]) * k2) + ' ' + f(p[1] + (b[1] - p[1]) * k2);
  }
  return d + 'Z';
}
var starP = function (cx, cy, R, r) { var o = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; o.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]); } return o; };
var circ = function (x, y, r) { return 'M' + f(x - r) + ' ' + f(y) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0Z'; };
var rr = function (x, y, w, h, r) { return rp([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r || 0); };
var band = function (x1, y1, x2, y2, w) { var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * w / 2, ny = dx / L * w / 2; return rp([[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]], w / 2); };

/* ── 그림 ── (단위: 트리 높이 약 170) */
/* 트리. o: face, star, balls(true면 기본 공), base(세우는 조각 눈 더미), dots(장식 붙일 자리, 단위 좌표) */
function tree(cx, by, H, o) {
  o = o || {}; var u = H / 172, g = G(cx, by, u);
  if (o.base) g.P(rr(-46, -14, 92, 14, 6), 'snow', 1, true);
  g.P(rr(-11, -28 - (o.base ? 10 : 0), 22, 24, 5), 'brown', 1, true);
  var T = [[-150, -98, 36], [-118, -66, 56], [-86, -30, 76]];
  for (var i = T.length - 1; i >= 0; i--) { var t = T[i], yo = o.base ? -10 : 0; g.P(rp([[0, t[0] + yo], [t[2], t[1] + yo], [-t[2], t[1] + yo]], [12, 14, 14]), i % 2 ? 'tree2' : 'tree', 1, true); }
  var yo2 = o.base ? -10 : 0;
  if (o.face !== false) g.face(0, -58 + yo2, 1.15);
  if (o.balls !== false) [[-40, -42, 'red'], [38, -46, 'gold'], [-22, -88, 'blue'], [24, -84, 'pink'], [2, -114, 'red']].forEach(function (b) { g.P(circ(b[0], b[1] + yo2, 6), b[2], .75); });
  (o.dots || []).forEach(function (b) { g.raw('<circle cx="' + b[0] + '" cy="' + (b[1] + yo2) + '" r="7" fill="none" stroke="#9AA3AD" stroke-width="' + f(.32 / u) + '" stroke-dasharray="' + f(1 / u) + ' ' + f(.7 / u) + '"/>'); });
  if (o.star !== false) g.P(rp(starP(0, -156 + yo2, 17, 8.5), 3.5), 'gold', 1, true);
  return g.done();
}
function snowman(cx, by, H, o) {
  o = o || {}; var u = H / 162, g = G(cx, by, u), b = o.base ? -10 : 0;
  if (o.base) g.P(rr(-52, -14, 104, 14, 6), 'snow', 1, true);
  g.L('M-40 ' + (b - 70) + 'L-64 ' + (b - 88) + 'M-56 ' + (b - 82) + 'l-4 -10M40 ' + (b - 70) + 'L64 ' + (b - 88) + 'M56 ' + (b - 82) + 'l4 -10', 1);
  g.sil.push(band(-40, b - 70, -64, b - 88, 6), band(40, b - 70, 64, b - 88, 6), band(-56, b - 82, -60, b - 92, 5), band(56, b - 82, 60, b - 92, 5));
  g.P(circ(0, b - 42, 42), 'snow', 1, true).P(circ(0, b - 108, 31), 'snow', 1, true);
  g.P(rr(-30, b - 84, 60, 12, 6), 'red').P(rr(8, b - 82, 12, 26, 5), 'red');
  g.P('M-30 ' + (b - 118) + 'Q-30 ' + (b - 150) + ' 0 ' + (b - 150) + 'Q30 ' + (b - 150) + ' 30 ' + (b - 118) + 'Z', 'blue', 1, true).P(circ(0, b - 152, 8), 'snow', 1, true);
  g.P(rr(-33, b - 122, 66, 10, 5), 'cream', 1, true);
  g.face(0, b - 100, 1.05);
  g.P(rp([[-2, b - 97], [16, b - 93], [-2, b - 89]], 2), 'orange', .7);
  g.dot(0, b - 52, 3.4).dot(0, b - 34, 3.4);
  return g.done();
}
function gift(cx, by, W, o) {
  o = o || {}; var u = W / 136, g = G(cx, by, u), c1 = o.c1 || 'red', c2 = o.c2 || 'gold', c3 = o.c3 || 'pink';
  g.P('M0 -108C-10 -132 -44 -128 -34 -112C-28 -104 -10 -106 0 -108Z', c3, 1, true).P('M0 -108C10 -132 44 -128 34 -112C28 -104 10 -106 0 -108Z', c3, 1, true);
  g.P(rr(-56, -82, 112, 80, 10), c1, 1, true).P(rr(-12, -82, 24, 80, 2), c2);
  g.P(rr(-64, -106, 128, 28, 9), c1, 1, true).P(rr(-12, -106, 24, 28, 2), c2);
  g.P(circ(0, -108, 8), c2);
  if (o.face !== false) g.face(-32, -44, .85);
  return g.done();
}
function star(cx, by, H, o) {
  o = o || {}; var u = H / 128, g = G(cx, by, u);
  g.P(rp(starP(0, -66, 62, 31), 9), o.c || 'gold', 1, true);
  if (o.face !== false) g.face(0, -62, 1.1);
  return g.done();
}
function ball(cx, by, H, c, face) {
  var u = H / 60, g = G(cx, by, u);
  g.P(rr(-7, -60, 14, 10, 3), 'gold', .8, true).P(circ(0, -26, 26), c, 1, true);
  if (face) g.face(0, -26, .8, true); else g.L('M-22 -26Q-11 -34 0 -26Q11 -18 22 -26', .7);
  return g.done();
}
function cane(cx, by, H) {
  var u = H / 120, g = G(cx, by, u), d = 'M10 0V-82Q10 -112 -14 -112Q-36 -112 -36 -90';
  g.raw('<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + f(18 + 2 * LW / u) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + F('snow') + '" stroke-width="18" stroke-linecap="round"/>');
  if (!bw()) g.raw('<path d="' + d + '" fill="none" stroke="' + PAL.red + '" stroke-width="18" stroke-dasharray="9 11" stroke-linecap="butt"/>');
  else g.L('M1 -10l18 -8M1 -32l18 -8M1 -54l18 -8M1 -76l18 -8M-8 -101l-2 -18M-30 -104l-16 -8', .6);
  g.sil.push(band(10, 0, 10, -82, 18), circ(-12, -100, 22));
  return g.done();
}
function moon(cx, by, H) {
  var u = H / 100, g = G(cx, by, u);
  var m = pp.PathItem.create(circ(0, -50, 50)).subtract(pp.PathItem.create(circ(26, -66, 42)), NI);
  g.P(m.pathData, 'gold', 1, true).dot(-26, -52, 3.6).L('M-24 -36q4 4 8 0', .7);
  return g.done();
}
function sparkle(cx, cy, r) {
  var g = G(cx, cy, r / 10);
  g.P('M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10Z', 'gold', .75);
  return g.done().svg;
}
function flake(cx, cy, r) {
  var g = G(cx, cy, r / 10), d = '';
  for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3, x = 10 * Math.cos(a), y = 10 * Math.sin(a); d += 'M0 0L' + f(x) + ' ' + f(y) + 'M' + f(x * .55 + 3 * Math.cos(a + 1.2)) + ' ' + f(y * .55 + 3 * Math.sin(a + 1.2)) + 'L' + f(x * .55) + ' ' + f(y * .55) + 'L' + f(x * .55 + 3 * Math.cos(a - 1.2)) + ' ' + f(y * .55 + 3 * Math.sin(a - 1.2)); }
  g.L(d, .8).P(circ(0, 0, 2.2), 'blue', .7);
  return g.done().svg;
}
function house(cx, by, W) {
  var u = W / 120, g = G(cx, by, u);
  g.P(rr(20, -122, 18, 34, 3), 'brown');
  g.P(rr(-48, -70, 96, 70, 6), 'cream');
  g.P(rp([[0, -128], [64, -66], [-64, -66]], [10, 8, 8]), 'red');
  g.P('M-50 -82Q-36 -76 -28 -86Q-18 -74 -6 -88Q6 -76 16 -90Q26 -78 38 -88Q46 -80 52 -82L0 -126Z', 'snow', .8);
  g.P(rr(-12, -40, 24, 40, 10), 'brown').dot(6, -20, 2.2);
  g.P(rr(-38, -54, 18, 18, 4), 'gold', .8).P(rr(20, -54, 18, 18, 4), 'gold', .8).L('M-29 -54v18M-38 -45h18M29 -54v18M20 -45h18', .6);
  return g.done();
}
/* 깃발 줄: 둥근 삼각형 깃발 */
function bunting(x1, x2, y, sag, n, cols) {
  var s = '', pts = [];
  for (var i = 0; i <= 40; i++) { var t = i / 40; pts.push([x1 + (x2 - x1) * t, y + sag * 4 * t * (1 - t)]); }
  var yAt = function (x) { var t = (x - x1) / (x2 - x1); return y + sag * 4 * t * (1 - t); };
  for (i = 0; i < n; i++) {
    var a = x1 + (x2 - x1) * (i + .12) / n, b = x1 + (x2 - x1) * (i + .88) / n, m = (a + b) / 2;
    s += '<path d="' + rp([[a, yAt(a)], [b, yAt(b)], [m, yAt(m) + (b - a) * 1.05]], [1.2, 1.2, 2.2]) + '" fill="' + F(cols[i % cols.length]) + '" stroke="' + INK + '" stroke-width="' + LW + '" stroke-linejoin="round"/>';
    if (!bw() && i % 2 === 0) s += '<circle cx="' + f(m) + '" cy="' + f(yAt(m) + (b - a) * .38) + '" r="' + f((b - a) * .1) + '" fill="#fff" opacity=".85"/>';
  }
  return '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join('L') + '" fill="none" stroke="' + INK + '" stroke-width="' + LW + '" stroke-linecap="round"/>' + s;
}
/* 꾸밈 글자: 글자 모양을 둥글게 넓혀 두꺼운 글자로(테두리 하나, 안은 색칠 칸) */
var FONT = null;
function font() { if (FONT) return FONT; var bin = atob(window.HJ_XMAS_FONT), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return (FONT = window.opentype.parse(a.buffer)); }
function letters(text, cx, by, size, maxW, cols, ls) {
  var fo = font(), opt = { kerning: true, letterSpacing: ls == null ? .12 : ls }, w = fo.getAdvanceWidth(text, size, opt);
  if (w > maxW) { size *= maxW / w; w = maxW; }
  var s = '', gi = 0;
  fo.getPaths(text, cx - w / 2, by, size, opt).forEach(function (gp) {
    var d = gp.toPathData(2); if (!d) return;
    var it = pp.PathItem.create(d), Q = [];
    (it.children || [it]).forEach(function (c) { var q = c.clone(NI); q.flatten(.08); Q.push(q.segments.map(function (sg) { return { x: sg.point.x, y: sg.point.y }; })); });
    var R = KC.inflatePathsD(KC.unionD(Q, NZ), size * .07, CL.JoinType.Round, CL.EndType.Polygon, 2, 2);
    var dd = R.map(function (p) { return 'M' + p.map(function (q) { return f(q.x) + ' ' + f(q.y); }).join('L') + 'Z'; }).join('');
    s += '<path d="' + dd + '" fill="' + F(cols[gi++ % cols.length]) + '" stroke="' + INK + '" stroke-width="' + LW + '" stroke-linejoin="round"/>';
  });
  return s;
}
/* 붙이는 자리·풀칠 자리·편지 칸 */
function spot(d, tx, ty, t) { return '<path d="' + d + '" fill="none" stroke="#8E98A4" stroke-width=".4" stroke-dasharray="1.6 1.1"/>' + (t ? C.T(tx, ty, t, 3, 'middle', 700, 'k-gl') : ''); }
function gspot(cx, y, w, d, t) {
  var q = P([[cx - w / 2, y], [cx + w / 2, y], [cx + w / 2, y + d], [cx - w / 2, y + d]]);
  return C.glue(q, cx, y + d / 2 + 1.1, '풀') + '<path d="' + q + '" fill="none" stroke="#9AA3AD" stroke-width=".3"/>' + (t ? C.T(cx, y + d + 3.8, t, 2.8, 'middle', 700, 'k-gl') : '');
}
function letterBox(x, y, w, h) {
  var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (bw() ? '#fff' : '#FFFBF2') + '" stroke="' + INK + '" stroke-width=".6"/>';
  s += C.T(x + 6, y + 10, 'To.', 4.4, null, 700, 'k-soft') + C.wline(x + 17, y + 11, w - 24);
  var n = Math.floor((h - 26) / 10); for (var i = 1; i <= n; i++) s += C.wline(x + 6, y + 11 + i * 10, w - 12);
  return s + C.T(x + w - 44, y + h - 6, 'From.', 4.4, null, 700, 'k-soft') + C.wline(x + w - 30, y + h - 5, 24);
}
function box(cx, hw, d) {
  var x1 = cx - hw, x2 = cx + hw;
  return C.cutL([x1, Y0 - d], [x1, Y0 + d]) + C.cutL([x2, Y0 - d], [x2, Y0 + d]) + C.sc(x1, Y0 - d + 5, 90) + C.sc(x2, Y0 - d + 5, 90) +
    C.mf([x1, Y0], [x2, Y0]) + C.vf([x1, Y0 - d], [x2, Y0 - d]) + C.vf([x1, Y0 + d], [x2, Y0 + d]);
}
function midFold(xs) { var s = '', a = 0; xs.sort(function (p, q) { return p[0] - q[0]; }); xs.forEach(function (r) { if (r[0] > a) s += C.vf([a, Y0], [r[0], Y0]); a = r[1]; }); return s + C.vf([a, Y0], [210, Y0]); }
var COLS = ['red', 'gold', 'tree', 'blue', 'pink', 'purple', 'orange', 'mint'];
var add = function (o) { return o.svg; };


/* ── 꾸밈 글자 두 가지 (2026-12-19 선생님이 시안 1·2를 고름) ──
   N.style = 'arch'  : 시안 1 동글 아치 스티커 — 동글(Dongle Bold, OFL) 부분 글꼴, 무지개처럼 휨, 흰 테두리 + 그림자
   N.style = 'snow'  : 시안 2 눈 덮인 통통 글자 — 블랙한산스(Black Han Sans, OFL) 부분 글꼴, 두 줄, 글자 위에 눈 */
N.style = 'arch';
var FONTS = {};
function fontOf(v) { if (FONTS[v]) return FONTS[v]; var bin = atob(window[v]), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return (FONTS[v] = window.opentype.parse(a.buffer)); }
var RJ = CL.JoinType.Round, EP = CL.EndType.Polygon;
var grw = function (P, m) { return KC.inflatePathsD(KC.unionD(P, NZ), m, RJ, EP, 2, 2); };
var soft = function (P, r, g) { return KC.inflatePathsD(KC.inflatePathsD(KC.unionD(P, NZ), -r, RJ, EP, 2, 2), r + (g || 0), RJ, EP, 2, 2); };
var mv = function (P, dx, dy) { return P.map(function (p) { return p.map(function (q) { return { x: q.x + dx, y: q.y + dy }; }); }); };
var bbx = function (P) { var a = 1e9, b = 1e9, c = -1e9, d = -1e9; P.forEach(function (p) { p.forEach(function (q) { a = Math.min(a, q.x); b = Math.min(b, q.y); c = Math.max(c, q.x); d = Math.max(d, q.y); }); }); return { x1: a, y1: b, x2: c, y2: d }; };
var pd = function (P) { return P.map(function (p) { return 'M' + p.map(function (q) { return f(q.x) + ' ' + f(q.y); }).join('L') + 'Z'; }).join(''); };
var pth = function (P, fill, w) { return '<path d="' + pd(P) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || .8) + '" stroke-linejoin="round"/>'; };
function glyphP(fo, ch, size, cx, by, rot) {
  var g = fo.charToGlyph(ch), adv = g.advanceWidth * size / fo.unitsPerEm, d = g.getPath(-adv / 2, 0, size).toPathData(3);
  if (!d) return [];
  var it = pp.PathItem.create(d); it.rotate(rot || 0, new pp.Point(0, -size * .35)); it.translate(new pp.Point(cx, by));
  var P = []; (it.children || [it]).forEach(function (c) { var q = c.clone(NI); q.flatten(.06); P.push(q.segments.map(function (sg) { return { x: sg.point.x, y: sg.point.y }; })); });
  return KC.unionD(P, NZ);
}
function arc(fo, text, size, R, o) {
  o = o || {}; var ls = o.ls || 0, chars = Array.from(text);
  var adv = chars.map(function (ch) { return ch === ' ' ? size * (o.space || .3) : fo.charToGlyph(ch).advanceWidth * size / fo.unitsPerEm + ls; });
  var tot = adv.reduce(function (a, b) { return a + b; }, 0), s = -tot / 2, out = [];
  chars.forEach(function (ch, i) {
    var mid = s + adv[i] / 2; s += adv[i]; if (ch === ' ') return;
    var th = R ? mid / R : 0, x = R ? R * Math.sin(th) : mid, y = R ? R - R * Math.cos(th) : 0, j = o.jit ? o.jit[i % o.jit.length] : [0, 0, 1];
    out.push(glyphP(fo, ch, size * (j[2] || 1), x, y + (j[1] || 0), th * 180 / Math.PI + (j[0] || 0)));
  });
  return out;
}
function starT(x, y, R, c, rot) { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + (rot || 0) + i * Math.PI / 5, q = i % 2 ? R * .5 : R; p.push({ x: x + q * Math.cos(a), y: y + q * Math.sin(a) }); } return pth(grw([p], R * .12), F(c || 'gold'), .75); }
var TCOL = ['red', 'tree', 'gold', 'blue', 'pink', 'purple', 'orange', 'mint'];
/* 글자 묶음을 상자(x, y, w, h) 가운데에 맞춤. en: 영어(Merry Christmas) */
function title(box, en) {
  var s = '', b, jit = [[-4, 0, 1], [3, -.6, 1.04], [0, 0, 1], [-3, .4, .97], [4, -.5, 1.05], [-2, 0, 1], [3, .3, .98], [-4, -.4, 1.03]];
  if (N.style === 'snow') {
    var fo = fontOf('HJ_XMAS_CHUNKY'), w1 = en ? 'Merry' : '메리', w2 = en ? 'Christmas' : '크리스마스';
    var gl = arc(fo, w1, 26, 0, { ls: en ? 2.6 : 2.2, jit: [[-3, 0, 1], [3, 0, 1], [-2, 0, 1], [2, 0, 1], [-2, 0, 1]] }).map(function (P) { return mv(P, 0, -27); })
      .concat(arc(fo, w2, 26, 0, { ls: en ? 2.4 : 2, jit: [[-3, .5, 1], [2, -.5, 1], [-2, 0, 1], [3, .5, 1], [-2, -.4, 1]] }));
    var all = [].concat.apply([], gl.map(function (P) { return soft(P, .9, .2); })), out = grw(all, 2.4);
    s += pth(mv(out, 1.5, 2), bw() ? '#fff' : INK) + pth(out, '#fff', .9);
    gl.forEach(function (P, k) {
      var G = soft(P, .9, .2), q = bbx(G), w = q.x2 - q.x1, top = q.y1, cap = 4.6, wav = [{ x: q.x1 - 2, y: top - 3 }, { x: q.x2 + 2, y: top - 3 }], nb = Math.max(3, Math.round(w / 4.2));
      s += pth(G, F(k % 2 ? 'tree' : 'red'));
      for (var i = 0; i <= nb * 8; i++) { var t = i / (nb * 8), ph = (t * nb + (k % 2) * .5) % 1; wav.push({ x: q.x2 + 2 - (w + 4) * t, y: top + cap + 1.5 * Math.sin(ph * Math.PI) * (((i / 8) | 0) % 3 === 1 ? 1.5 : 1) }); }
      s += pth(soft(KC.intersectD(grw(G, .9), [wav], NZ, 2), 1), '#fff');
    });
    b = bbx(out);
    s += flake(b.x1 - 7, b.y1 + 10, 4.2) + flake(b.x2 + 7, b.y1 + 14, 3.6) + sparkle(b.x1 + 4, b.y2 - 2, 2.4) + sparkle(b.x2 - 4, b.y1 - 2, 2.6);
    b = { x1: b.x1 - 12, y1: b.y1 - 5, x2: b.x2 + 12, y2: b.y2 + 3 };
  } else {
    var fo2 = fontOf('HJ_XMAS_DONGLE'), gl2 = arc(fo2, en ? 'Merry Christmas' : '메리 크리스마스', 40, en ? 300 : 230, { ls: en ? 2.4 : 1.6, space: en ? .35 : .2, jit: jit });
    var all2 = [].concat.apply([], gl2.map(function (P) { return soft(P, .5, .35); })), out2 = grw(all2, 2.8);
    s += pth(mv(out2, 1.3, 1.8), bw() ? '#fff' : INK) + pth(out2, '#fff', .9);
    gl2.forEach(function (P, k) { s += pth(soft(P, .5, .35), F(TCOL[k % TCOL.length])); });
    if (!bw()) gl2.forEach(function (P) { var q = bbx(P), x = q.x1 + (q.x2 - q.x1) * .28, y = q.y1 + 2.4; s += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="1.6" ry="1" fill="#fff" opacity=".85" transform="rotate(-25 ' + f(x) + ' ' + f(y) + ')"/>'; });
    b = bbx(out2);
    s += starT(b.x1 + 2, b.y1 + 6, 5.5, 'gold', -.2) + starT(b.x2 - 2, b.y1 + 6, 5.5, 'gold', .2) + sparkle((b.x1 + b.x2) / 2, b.y1 - 4, 3) + sparkle(b.x1 + 18, b.y1 - 2, 2.2) + sparkle(b.x2 - 18, b.y1 - 2, 2.2);
    b = { x1: b.x1 - 6, y1: b.y1 - 9, x2: b.x2 + 6, y2: b.y2 + 3 };
  }
  var bw2 = b.x2 - b.x1, bh = b.y2 - b.y1, k2 = Math.min(box.w / bw2, box.h / bh);
  return '<g transform="translate(' + f(box.x + box.w / 2 - k2 * (b.x1 + bw2 / 2)) + ' ' + f(box.y + box.h / 2 - k2 * (b.y1 + bh / 2)) + ') scale(' + f(k2) + ')">' + s + '</g>';
}

N._art = function () {
  K.setup();
  var s = title({ x: 22, y: 12, w: 156, h: 44 });
  s += '<path d="M14 98H186" stroke="#3B302C" stroke-width=".6" stroke-dasharray="3 2" opacity=".5"/>';
  s += add(snowman(42, 134, 52)) + add(tree(100, 136, 70)) + add(gift(150, 134, 26, { c1: 'red', c2: 'gold', c3: 'mint' })) + add(gift(172, 134, 16, { c1: 'blue', c2: 'snow', c3: 'pink', face: false }));
  s += sparkle(70, 72, 2.4) + sparkle(132, 68, 2.4) + flake(24, 70, 3.6) + flake(178, 70, 3.4);
  return s;
};
/* ── 1학년: 카드 한 장 ── */
N.page1 = function () {
  K.setup();
  var s = '', hw = 36, d = 58, x1 = 105 - hw, x2 = 105 + hw;
  s += bunting(4, 206, 14, 8, 12, COLS);
  s += title({ x: 16, y: 39, w: 178, h: 42 });
  s += add(snowman(36, 146, 60)) + sparkle(60, 84, 3) + flake(14, 80, 4.5) + sparkle(14, 112, 2.2);
  s += add(moon(188, 92, 14)) + sparkle(166, 82, 2.6) + sparkle(198, 110, 2);
  s += add(house(170, 146, 42));
  s += flake(84, 112, 4) + flake(126, 124, 3.6) + sparkle(114, 100, 2.2) + sparkle(92, 136, 2);
  s += add(tree(105, 205, 54));
  s += add(gift(81, 205, 17, { c1: 'purple', c2: 'gold', c3: 'pink' })) + add(gift(129, 205, 15, { c1: 'blue', c2: 'snow', c3: 'red', face: false }));
  s += add(gift(30, 204, 30, { c1: 'red', c2: 'gold', c3: 'mint' })) + add(gift(54, 204, 18, { c1: 'mint', c2: 'pink', c3: 'gold', face: false })) + sparkle(16, 166, 2.4);
  s += add(cane(156, 204, 36)) + add(star(184, 196, 22)) + sparkle(170, 166, 2.2);
  s += letterBox(18, 216, 174, 64);
  s += box(105, hw, d) + midFold([[x1, x2]]);
  s += C.T(105, Y0 - d - 2, '칼선 2개를 자르고 가운데를 앞으로 밀어 상자를 세워요', 2.9, 'middle', 400, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드', grade: 1, legend: ['cut', 'vf', 'mf'], body: s });
};

/* ── 3학년: 카드 안쪽 ── */
N.page2 = function () {
  K.setup();
  var s = '', A = { cx: 105, hw: 30, d: 62 }, B = { cx: 40, hw: 19, d: 28 };
  s += bunting(4, 206, 14, 8, 12, COLS);
  s += title({ x: 16, y: 39, w: 178, h: 42 });
  s += add(moon(24, 96, 16)) + sparkle(48, 80, 2.6) + flake(62, 106, 4) + sparkle(12, 116, 2);
  s += add(house(170, 146, 42)) + sparkle(150, 84, 2.4) + flake(196, 84, 4);
  s += spot('M' + (A.cx - 26) + ' ' + (Y0 + 58) + 'L' + (A.cx + 26) + ' ' + (Y0 + 58) + 'L' + A.cx + ' ' + (Y0 + 4) + 'Z', A.cx, Y0 + 44, '① 트리');
  s += C.T(A.cx, Y0 + 51, '트리 꼭대기는 상자 위로 솟아요', 2.5, 'middle', 400, 'k-gl');
  s += spot(P([[B.cx - 16, Y0 + 3], [B.cx + 16, Y0 + 3], [B.cx + 16, Y0 + 25], [B.cx - 16, Y0 + 25]]), B.cx, Y0 + 16, '③ 선물');
  s += gspot(172, 196, 16, 6, '⑤ 눈사람') + gspot(146, 244, 12, 6, '⑥ 나무') + gspot(190, 244, 12, 6, '⑥ 나무');
  s += letterBox(14, 216, 112, 64);
  s += box(A.cx, A.hw, A.d) + box(B.cx, B.hw, B.d) + midFold([[A.cx - A.hw, A.cx + A.hw], [B.cx - B.hw, B.cx + B.hw]]);
  s += C.T(176, 212, '세우는 조각은 날개를 뒤로 접어', 2.7, 'middle', 400, 'k-soft') + C.T(176, 216, '풀칠 자리에 붙여요(카드를 닫을 땐 뒤로 눕혀요)', 2.7, 'middle', 400, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드 · 카드 안쪽', grade: 3, legend: ['cut', 'vf', 'mf', 'glue'], body: s });
};

/* ── 3학년: 조각 ── */
N.page3 = function () {
  K.setup();
  var s = '', cut = K.cutOf;
  /* ① 트리 */
  var T = tree(46, 98, 72, { star: false, balls: false, dots: [[-36, -44], [36, -46], [-20, -88], [22, -86], [0, -122]] });
  s += T.svg + cut(T.shapes, 2.2) + C.num(14, 30, '1') + C.T(46, 106.5, '① 트리(점선 자리에 ④ 장식)', 3.2, 'middle', 700, 'k-soft');
  /* ② 별 */
  var S2 = star(100, 46, 22);
  s += S2.svg + cut(S2.shapes, 2.2) + C.num(86, 22, '2') + C.T(100, 55, '② 별(트리 꼭대기에)', 3.2, 'middle', 700, 'k-soft');
  /* ③ 선물 한 조각 */
  var G1 = gift(141, 46, 18, { c1: 'red', c2: 'gold', c3: 'pink' }), G2 = gift(158, 46, 14, { c1: 'blue', c2: 'snow', c3: 'mint', face: false });
  s += G1.svg + G2.svg + cut(G1.shapes.concat(G2.shapes), 2) + C.num(128, 24, '3') + C.T(148, 55, '③ 선물(한 조각)', 3.2, 'middle', 700, 'k-soft');
  /* ④ 장식 8개 */
  var cs = ['red', 'gold', 'blue', 'purple', 'pink', 'orange', 'mint', 'red'];
  for (var k = 0; k < 8; k++) { var B = ball(91 + k * 14, 86, 11, cs[k], k % 2 === 0); s += B.svg + cut(B.shapes, 1.6); }
  s += C.num(84, 70, '4') + C.T(140, 96, '④ 장식 8개', 3.2, 'middle', 700, 'k-soft');
  /* ⑤ 세우는 눈사람 */
  var Sm = snowman(34, 166, 46, { base: true });
  s += Sm.svg + cut(Sm.shapes, 2, { w: 16, d: 6 }) + C.num(12, 120, '5') + C.T(34, 180, '⑤ 세우는 눈사람', 3.2, 'middle', 700, 'k-soft');
  /* ⑥ 세우는 작은 나무 둘 */
  [78, 122].forEach(function (x, q) { var t = tree(x, 166, 42, { base: true, face: q === 0 }); s += t.svg + cut(t.shapes, 2, { w: 12, d: 6 }); });
  s += C.num(66, 122, '6') + C.T(100, 180, '⑥ 세우는 작은 나무 2개', 3.2, 'middle', 700, 'k-soft');
  s += C.T(174, 134, '⑤⑥ 아래 날개는', 3, 'middle', 700, 'k-soft') + C.T(174, 139, '뒤로 접어(산 접기)', 3, 'middle', 400, 'k-soft') + C.T(174, 144, '카드 바닥 풀칠 자리에 붙여요', 3, 'middle', 400, 'k-soft');
  /* ⑦ 겉표지 */
  var x = 15, y = 186, w = 180, h = 88;
  s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + F('sky') + '"/>';
  s += '<path d="M' + x + ' ' + (y + h * .72) + 'Q' + (x + w * .25) + ' ' + (y + h * .62) + ' ' + (x + w * .5) + ' ' + (y + h * .7) + 'T' + (x + w) + ' ' + (y + h * .66) + 'V' + (y + h) + 'H' + x + 'Z" fill="' + F('snow') + '" stroke="' + INK + '" stroke-width="' + LW + '"/>';
  s += add(moon(x + 18, y + 26, 16)) + sparkle(x + 42, y + 12, 2.4) + sparkle(x + 168, y + 44, 2.4) + flake(x + 92, y + 50, 4) + flake(x + 112, y + 46, 3.6);
  s += title({ x: x + 58, y: y + 3, w: 112, h: N.style === 'snow' ? 33 : 38 }, true);
  s += add(tree(x + 40, y + h - 4, 52)) + add(snowman(x + 140, y + h - 4, 44)) + add(gift(x + 76, y + h - 4, 20, { c1: 'purple', c2: 'gold', c3: 'pink' }));
  s += C.cut(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])) + C.num(x - 4, y - 1, '7');
  s += C.T(105, y + h + 6, '⑦ 겉표지 — 카드를 닫았을 때 앞쪽(아래 반 바깥)에 붙여요', 3.1, 'middle', 700, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드 · 조각', grade: 3, legend: ['cut', 'mf', 'glue'], body: s });
};

/* ── 2·4·5·6학년 (2026-12-19 선생님 '다 그린 뒤 올리기') ── 지금 사이트 12월 도안의 학년 단계에 맞춤:
   2학년 색칠 + 큰 조각 오려 붙이기 / 4학년 상자 3개 + 층을 겹쳐 붙이는 트리 / 5학년 + 가위집 층·끼워 세우는 입체 별·열리는 선물 뚜껑·여러 재료
   / 6학년 + 4층 트리·칼집 창문(선생님)·창문 뒤 밤하늘·털실·단추 */
var M = function () { return G(0, 0, 1); };
function coverP(x, y, w, h, num) {
  var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + F('sky') + '"/>', k = h / 88;
  s += '<path d="M' + x + ' ' + f(y + h * .72) + 'Q' + f(x + w * .25) + ' ' + f(y + h * .62) + ' ' + f(x + w * .5) + ' ' + f(y + h * .7) + 'T' + (x + w) + ' ' + f(y + h * .66) + 'V' + (y + h) + 'H' + x + 'Z" fill="' + F('snow') + '" stroke="' + INK + '" stroke-width="' + LW + '"/>';
  s += add(moon(x + 18 * k, y + 26 * k, 16 * k)) + sparkle(x + 42, y + 12 * k, 2.4) + sparkle(x + 168, y + 44 * k, 2.4) + flake(x + 92, y + 50 * k, 4) + flake(x + 112, y + 46 * k, 3.6);
  s += title({ x: x + 58, y: y + 3, w: 112, h: (N.style === 'snow' ? 33 : 38) * k }, true);
  s += add(tree(x + 40, y + h - 4, 52 * k)) + add(snowman(x + 140, y + h - 4, 44 * k)) + add(gift(x + 76, y + h - 4, 20 * k, { c1: 'purple', c2: 'gold', c3: 'pink' }));
  s += C.cut(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])) + C.num(x - 4, y - 1, num);
  return s + C.T(105, y + h + 6, '⑨ 겉표지 — 카드를 닫았을 때 앞쪽(아래 반 바깥)에 붙여요'.replace('⑨', '①②③④⑤⑥⑦⑧⑨'[num - 1]), 3.1, 'middle', 700, 'k-soft');
}
/* 트리 한 층(둥근 세모). o: trunk(줄기 길이), face(크기), dots(장식 자리 [[x,y]…]), snips(가위집 수), balls */
function tierP(cx, by, w, h, col, o) {
  o = o || {}; var g = M(), s2 = '';
  if (o.trunk) g.P(rr(cx - w * .09, by - 2, w * .18, o.trunk, 1.8), 'brown', 1, true);
  g.P(rp([[cx, by - h], [cx + w / 2, by], [cx - w / 2, by]], [h * .1, h * .14, h * .14]), col, 1, true);
  if (o.face) g.face(cx, by - h * .34, o.face);
  (o.dots || []).forEach(function (p) { g.raw('<circle cx="' + f(cx + p[0]) + '" cy="' + f(by + p[1]) + '" r="2.6" fill="none" stroke="#9AA3AD" stroke-width=".32" stroke-dasharray="1 .7"/>'); });
  (o.balls || []).forEach(function (p) { g.P(circ(cx + p[0], by + p[1], 2.4), p[2], .75); });
  var r = g.done();
  if (o.snips) for (var i = 1; i < o.snips; i++) { var x = cx - w / 2 + w * i / o.snips, yb = by; s2 += C.cutL([x, yb + 2.2], [x, yb - 4.2]); }
  r.snip = s2; return r;
}
function starSlit(cx, by, H, dir) {
  var S = star(cx, by, H), u = H / 128, cy = by - 66 * u;
  S.slit = dir === 'top' ? C.cutL([cx, by - 128 * u - 2.4], [cx, cy]) : C.cutL([cx, by - 35 * u + 2.4], [cx, cy]);
  return S;
}
function giftBody(cx, by, W, c1, c2, face) {
  var u = W / 112, g = G(cx, by, u);
  g.P(rr(-56, -82, 112, 80, 10), c1, 1, true).P(rr(-12, -82, 24, 80, 2), c2);
  if (face !== false) g.face(-30, -46, .85);
  return g.done();
}
function giftLid(cx, by, W, c1, c2, c3) {
  var u = W / 128, g = G(cx, by, u);
  g.P('M0 -28C-10 -52 -44 -48 -34 -32C-28 -24 -10 -26 0 -28Z', c3, 1, true).P('M0 -28C10 -52 44 -48 34 -32C28 -24 10 -26 0 -28Z', c3, 1, true);
  g.P(rr(-64, -26, 128, 26, 9), c1, 1, true).P(rr(-12, -26, 24, 26, 2), c2).P(circ(0, -28, 8), c2);
  return g.done();
}
/* 칼집 창문(카드 뒤 벽): 문 두 짝, 위·아래·가운데는 칼집(선생님), 양옆은 앞으로 접기 */
function windowArt(x, y, w, h) {
  var g = M();
  g.P(rr(x - 3, y - 3, w + 6, h + 6, 3), 'brown');
  g.P(rr(x, y, w / 2, h, 1), 'gold').P(rr(x + w / 2, y, w / 2, h, 1), 'gold');
  g.P(circ(x + w / 2 - 2.4, y + h / 2, 1), 'brown', .6).P(circ(x + w / 2 + 2.4, y + h / 2, 1), 'brown', .6);
  g.L('M' + f(x + 3) + ' ' + f(y + h * .3) + 'h' + f(w / 2 - 6) + 'M' + f(x + w / 2 + 3) + ' ' + f(y + h * .3) + 'h' + f(w / 2 - 6), .5);
  var s = g.done().svg;
  s += C.cutL([x, y], [x + w, y]) + C.cutL([x, y + h], [x + w, y + h]) + C.cutL([x + w / 2, y], [x + w / 2, y + h]) + C.vf([x, y], [x, y + h]) + C.vf([x + w, y], [x + w, y + h]);
  return s + C.T(x + w / 2, y + h + 7, '창문 칼집(선생님)', 2.6, 'middle', 700, 'k-gl');
}
function skyP(x, y, w, h, num, lab) {
  var g = M(); g.P(rr(x, y, w, h, 2), '#8FA3D8', 1, true);
  var r = g.done(), s = r.svg;
  s += add(moon(x + w * .72, y + h * .58, h * .44)) + sparkle(x + w * .2, y + h * .3, 2.2) + sparkle(x + w * .4, y + h * .7, 1.8) + flake(x + w * .22, y + h * .72, 2.4);
  if (!bw()) s = s.replace('fill="#8FA3D8"', 'fill="#8FA3D8"');
  return s + K.cutOf(r.shapes, 1.6) + C.num(x - 3.5, y - 2, num) + C.T(x + w / 2, y + h + 6, lab, 2.9, 'middle', 700, 'k-soft');
}
/* 카드 안쪽 공통: 깃발 줄 + 글자 + 상자 + 붙이는 자리 + 편지 칸 */
function inside(o) {
  K.setup();
  var s = bunting(4, 206, 14, 8, 12, COLS) + title({ x: 16, y: 39, w: 178, h: 42 });
  s += o.deco || '';
  (o.spots || []).forEach(function (t) { s += t; });
  s += letterBox(o.lx || 18, o.ly || 218, o.lw || 174, o.lh || 62);
  o.boxes.forEach(function (b) { s += box(b.cx, b.hw, b.d); });
  s += midFold(o.boxes.map(function (b) { return [b.cx - b.hw, b.cx + b.hw]; }));
  return C.sheet({ title: '트리 팝업 카드' + (o.part ? ' · ' + o.part : ''), grade: o.grade, legend: o.legend || ['cut', 'vf', 'mf', 'glue'], body: s });
}
var triSpot = function (cx, w, top, bot, t1, t2) { return spot('M' + (cx - w / 2) + ' ' + bot + 'L' + (cx + w / 2) + ' ' + bot + 'L' + cx + ' ' + top + 'Z', cx, bot - 12, t1) + (t2 ? C.T(cx, bot - 6, t2, 2.5, 'middle', 400, 'k-gl') : ''); };
var rectSpot = function (cx, w, top, h, t) { return spot(P([[cx - w / 2, top], [cx + w / 2, top], [cx + w / 2, top + h], [cx - w / 2, top + h]]), cx, top + h / 2 + 1, t); };
var CUT = function (r, m, tab) { return r.svg + K.cutOf(r.shapes, m || 2, tab); };

/* 2학년: 1학년 카드 짜임 + 트리·별을 오려 붙임 */
N.g2a = function () {
  K.setup();
  var hw = 36, d = 58, deco = add(snowman(36, 146, 60)) + sparkle(60, 84, 3) + flake(14, 80, 4.5) + sparkle(14, 112, 2.2) + add(moon(188, 92, 14)) + sparkle(166, 82, 2.6) + sparkle(198, 110, 2) +
    add(house(170, 146, 42)) + flake(84, 112, 4) + flake(126, 124, 3.6) + sparkle(114, 100, 2.2) + sparkle(92, 136, 2) +
    add(gift(30, 204, 30, { c1: 'red', c2: 'gold', c3: 'mint' })) + add(gift(54, 204, 18, { c1: 'mint', c2: 'pink', c3: 'gold', face: false })) + sparkle(16, 166, 2.4) +
    add(cane(156, 204, 36)) + add(star(184, 196, 22)) + sparkle(170, 166, 2.2);
  return inside({ grade: 2, part: '카드', boxes: [{ cx: 105, hw: hw, d: d }], deco: deco,
    spots: [triSpot(105, 56, Y0 + 2, Y0 + 54, '① 트리', '트리 꼭대기는 상자 위로 솟아요')] });
};
N.g2b = function () {
  K.setup();
  var s = '', T = tree(66, 112, 78, { star: false });
  s += CUT(T, 2.4) + C.num(20, 22, '1') + C.T(66, 121, '① 트리(색칠하고 오려요)', 3.4, 'middle', 700, 'k-soft');
  var S2 = star(160, 70, 26);
  s += CUT(S2, 2.4) + C.num(140, 36, '2') + C.T(160, 79, '② 별(트리 꼭대기에)', 3.4, 'middle', 700, 'k-soft');
  s += C.T(160, 96, '선 밖으로 조금 남기고', 3.2, 'middle', 400, 'k-soft') + C.T(160, 101, '오려도 괜찮아요', 3.2, 'middle', 400, 'k-soft');
  s += coverP(15, 150, 180, 112, 3);
  return C.sheet({ title: '트리 팝업 카드 · 조각', grade: 2, legend: ['cut'], body: s });
};

/* 4·5·6학년 카드 안쪽: 상자 3개 */
function trio(grade, dC, wins) {
  K.setup();
  var B = [{ cx: 105, hw: 34, d: dC }, { cx: 40, hw: 17, d: 30 }, { cx: 170, hw: 17, d: 26 }];
  var deco = wins ? windowArt(22, 84, 36, 22) + windowArt(152, 87, 36, 22) + sparkle(64, 92, 2.4) + flake(146, 88, 3.4) + sparkle(12, 100, 2) + flake(198, 104, 3)
    : add(moon(40, 112, 18)) + sparkle(62, 88, 2.6) + flake(12, 98, 4) + add(house(170, 120, 30)) + sparkle(146, 92, 2.4) + flake(198, 92, 3.4) + sparkle(60, 128, 2) + flake(148, 132, 3);
  deco += flake(64, 186, 3.4) + sparkle(146, 184, 2.4) + sparkle(12, 168, 2) + sparkle(198, 164, 2) + flake(64, 162, 2.6);
  var spots = [triSpot(105, 60, Y0 + 2, Y0 + dC - 4, '① 트리 층', '1층부터 겹쳐 붙여요'), rectSpot(40, 28, Y0 + 4, 22, '④ 선물'), rectSpot(170, 28, Y0 + 3, 19, '⑤ 선물')];
  return inside({ grade: grade, part: '카드', boxes: B, deco: deco, spots: spots, ly: 220, lh: 60 });
}
N.g4a = function () { return trio(4, 64, false); };
N.g5a = function () { return trio(5, 66, false); };
N.g6a = function () { return trio(6, 66, true); };

/* 조각: 층 트리 */
function tiers(n, snips) {
  var W = n === 4 ? [56, 48, 40, 32] : [62, 52, 42], H = n === 4 ? [24, 22, 20, 18] : [28, 26, 24], X = n === 4 ? [34, 94, 143, 184] : [40, 105, 164], cols = ['tree', 'tree2', 'tree', 'tree2'], s = '';
  var by = 60, lab = ['1층', '2층', '3층', '4층'];
  for (var i = 0; i < n; i++) {
    var dots = i === 0 ? [[-W[i] * .26, -7], [W[i] * .26, -8]] : i === 1 ? [[-W[i] * .2, -6], [W[i] * .22, -7]] : i === n - 1 ? [] : [[0, -6]];
    var t = tierP(X[i], by, W[i], H[i], cols[i], { trunk: i === 0 ? 9 : 0, face: i === (n === 4 ? 1 : 1) ? .45 : 0, dots: dots, snips: snips ? (i === n - 1 ? 4 : 6) : 0 });
    s += CUT(t, 2) + t.snip + C.T(X[i], by + (i === 0 ? 14 : 7), '①-' + (i + 1) + ' ' + lab[i], 3, 'middle', 700, 'k-soft');
  }
  return s + C.num(8, 24, '1');
}
function balls(x0, y, n, H, step) { var s = '', cs = ['red', 'gold', 'blue', 'purple', 'pink', 'orange', 'mint', 'red', 'gold', 'blue']; for (var k = 0; k < n; k++) { var B = ball(x0 + (k % 5) * step, y + Math.floor(k / 5) * (H + 6), H, cs[k], k % 2 === 0); s += CUT(B, 1.5); } return s; }

N.g4b = function () {
  K.setup();
  var s = tiers(3, false) + C.T(105, 84, '① 트리 층: 줄기 붙은 1층부터 2층, 3층 순서로 겹쳐 붙여요(위층은 아래쪽만 살짝 들어 올려요)', 3, 'middle', 700, 'k-soft');
  var S2 = star(24, 128, 24); s += CUT(S2, 2) + C.num(10, 98, '2') + C.T(24, 136, '② 별', 3, 'middle', 700, 'k-soft');
  s += balls(52, 104, 10, 10, 13) + C.num(44, 96, '3') + C.T(78, 136, '③ 장식 10개', 3, 'middle', 700, 'k-soft');
  var G4 = gift(140, 128, 26, { c1: 'blue', c2: 'gold', c3: 'pink' }), G5 = gift(180, 128, 24, { c1: 'purple', c2: 'gold', c3: 'mint' });
  s += CUT(G4, 2) + CUT(G5, 2) + C.num(124, 98, '4') + C.num(166, 98, '5') + C.T(160, 136, '④⑤ 선물', 3, 'middle', 700, 'k-soft');
  s += coverP(15, 150, 180, 110, 6);
  return C.sheet({ title: '트리 팝업 카드 · 조각', grade: 4, legend: ['cut'], body: s });
};
function starPair(x1, x2, by, H) {
  var A = starSlit(x1, by, H, 'top'), B = starSlit(x2, by, H, 'bottom');
  return CUT(A, 2) + A.slit + CUT(B, 2) + B.slit;
}
function giftPair(cx, by, W, c1, c2, c3, num) {
  var Bd = giftBody(cx - W * .45, by, W * .82, c1, c2), Ld = giftLid(cx + W * .55, by - 4, W * .9, c1, c2, c3);
  return CUT(Bd, 1.8) + CUT(Ld, 1.8) + C.num(cx - W, by - W * .72, num) + C.T(cx - W * .45, by + 6, '몸통', 2.8, 'middle', 400, 'k-soft') + C.T(cx + W * .55, by + 2, '뚜껑', 2.8, 'middle', 400, 'k-soft');
}
N.g5b = function () {
  K.setup();
  var s = tiers(3, true) + C.T(105, 84, '① 트리 층: 아래쪽 짧은 선은 가위집(선 끝에서 멈춰요). 1층부터 겹쳐 붙이고 잎을 앞으로 살짝 구부려요', 2.9, 'middle', 700, 'k-soft');
  s += starPair(20, 50, 128, 24) + C.num(8, 98, '2') + C.T(35, 136, '② 입체 별 두 장(틈끼리 끼워요)', 2.9, 'middle', 700, 'k-soft');
  s += giftPair(96, 126, 26, 'red', 'gold', 'pink', '4') + giftPair(160, 126, 26, 'blue', 'gold', 'mint', '5');
  s += C.T(128, 136, '④⑤ 열리는 선물: 몸통은 상자 앞면에, 뚜껑은 몸통 위에 겹쳐 윗부분만 풀칠', 2.8, 'middle', 700, 'k-soft');
  s += balls(30, 154, 10, 9, 12) + C.num(20, 146, '3') + C.T(54, 176, '③ 장식 10개', 2.9, 'middle', 700, 'k-soft');
  s += C.T(150, 152, '함께 쓰면 좋은 재료', 3.2, 'middle', 700, 'k-soft') + C.T(150, 158, '솜(바닥 눈) · 반짝이 풀(별)', 3, 'middle', 400, 'k-soft') + C.T(150, 163, '얇은 리본(선물) · 스팽글(장식)', 3, 'middle', 400, 'k-soft');
  s += coverP(15, 186, 180, 80, 6);
  return C.sheet({ title: '트리 팝업 카드 · 조각', grade: 5, legend: ['cut'], body: s });
};
N.g6b = function () {
  K.setup();
  var s = tiers(4, true) + C.T(105, 84, '① 트리 4층: 가위집을 내고 1층부터 4층까지 겹쳐 붙여요', 3, 'middle', 700, 'k-soft');
  s += starPair(20, 50, 124, 22) + C.num(8, 96, '2') + C.T(35, 132, '② 입체 별(틈끼리 끼워요)', 2.9, 'middle', 700, 'k-soft');
  s += giftPair(96, 122, 24, 'red', 'gold', 'pink', '4') + giftPair(160, 122, 24, 'purple', 'gold', 'mint', '5');
  s += C.T(128, 132, '④⑤ 열리는 선물(뚜껑은 윗부분만 풀칠)', 2.8, 'middle', 700, 'k-soft');
  s += balls(28, 150, 10, 9, 12) + C.num(18, 142, '3') + C.T(52, 173, '③ 장식 10개(단추·스팽글로 바꿔도 돼요)', 2.8, 'middle', 700, 'k-soft');
  s += skyP(118, 140, 40, 28, '6', '⑥ 왼쪽 창문 뒤') + skyP(162, 140, 40, 28, '7', '⑦ 오른쪽 창문 뒤');
  s += C.T(160, 182, '⑥⑦은 카드 바깥 뒤쪽, 창문 자리에 붙여요', 2.8, 'middle', 400, 'k-soft');
  s += coverP(15, 190, 180, 76, 8);
  return C.sheet({ title: '트리 팝업 카드 · 조각', grade: 6, legend: ['cut'], body: s });
};
N.g1 = function () { return N.page1(); }; N.g3a = function () { return N.page2(); }; N.g3b = function () { return N.page3(); };
})();

/* 완성 모습(작품 카드 그림, 200×150) — 펼친 카드 느낌 */
(function () {
var C = window.CR, N = C.sampleCute;
N.done = function () {
  return C.withColor(function () {
    var s = '<rect width="200" height="150" fill="#EAF2FB"/><rect x="14" y="8" width="172" height="134" rx="6" fill="#FFFDF7" stroke="#3B302C" stroke-width=".8"/>';
    s += N._art();
    return C.prev(s);
  });
};
})();
