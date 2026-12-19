/* 계절·행사 만들기 — 12월 도안 견본 (2026-12-18, 견본: 사이트에는 아직 넣지 않음)
   SVG(바탕, lib.js 도구) + Paper.js(부드러운 곡선, 모양 합치기·잘라 내기, 선 위 같은 간격 배치, 오리는 여유선)
   + perfect-freehand(펜으로 그은 듯 굵기가 변하는 테두리) + simplex-noise(모양을 살짝 흔들어 자로 잰 느낌 없애기)
   + Rough.js(무늬·주름 같은 가는 손그림 선)
   + Clipper2(clipper2-ts: 조각 둘레 오리는 여유선을 어디서나 같은 폭으로, 풀칠 날개를 붙여 한 선으로)
   + chroma.js(컬러판 색을 OKLCH에서 밝기·채도를 맞추고 종이색을 살짝 섞어 서로 어울리게)
   + opentype.js(글꼴 글자를 선으로 바꿔 색칠하는 꾸밈 글자로 — 글꼴이 없는 컴퓨터에서도 똑같이 인쇄됨).
   선 약속: 색칠 선 = 손그림 선(Rough.js, 진한 회색), 자르는 선 = 반듯한 굵은 검은 실선(lib.js k-cut)
   → 흑백 인쇄에서도 '색칠할 선'과 '오릴 선'이 섞이지 않음.
   쓰는 법: lib.js · paper-core.min.js · rough.js · perfect-freehand.min.js · simplex-noise.min.js · clipper2.min.js · chroma.min.js · opentype.min.js · hjxmas_font.js를 먼저 불러온 뒤, CR.mode('bw'|'color')를 정하고 CR.sample.page1() / page2(). */
(function () {
'use strict';
var C = window.CR, P = C.P, pp = window.paper, rough = window.rough;
var CL = window.Clipper2, chroma = window.chroma, opentype = window.opentype;
var getStroke = window.perfectFreehand.getStroke, SN = window.SimplexNoise, noise;
var S = C.sample = {};
var INK = '#262B33', gen, seed;
var RO = { roughness: .85, bowing: .6, maxRandomnessOffset: .5, disableMultiStroke: true, preserveVertices: true, curveFitting: .95 };
var rnd = function (d) { return String(d).replace(/-?\d*\.\d+(e-?\d+)?/g, function (m) { return String(Math.round(+m * 100) / 100); }); };

/* ── chroma.js: 컬러판 팔레트 맞추기 ──
   OKLCH(사람 눈에 고른 색 공간)에서 ① 진한 색은 밝기 차이를 조금 좁히고(.5~.8) 채도를 .15 아래로 맞추고 ② 옅은 바탕색은 밝기 .93 위, 채도 .05 아래로
   ③ 모든 색에 따뜻한 종이색을 조금(진한 색 6%, 옅은 색 25%) 섞음 → 형광처럼 튀는 색 없이 한 벌처럼 보임. 흰 눈은 흰색 그대로. */
var HAR = null;
function harmony() {
  var paperC = chroma('#FFF5E6'), out = {};
  Object.keys(C.PAL).forEach(function (k) {
    if (k === 'snow') { out[k] = '#FFFFFF'; return; }
    var o = chroma(C.PAL[k]).oklch(), L = o[0], Ch = o[1] || 0, H = isNaN(o[2]) ? 0 : o[2], light = L > .86;
    if (light) { L = Math.max(L, .93); Ch = Math.min(Ch, .05); }
    else { L = Math.min(.8, Math.max(.5, .63 + (L - .63) * .85)); Ch = Math.min(Ch, .15); }
    out[k] = chroma.mix(chroma.oklch(L, Ch, H), paperC, light ? .25 : .06, 'oklab').hex();
  });
  return out;
}
var F = function (k) { if (C.mode !== 'color') return '#fff'; HAR = HAR || harmony(); return HAR[k] || C.PAL[k] || k; };
S.palette = function () { HAR = HAR || harmony(); return { before: C.PAL, after: HAR }; };
function setup() {
  if (!pp.project) pp.setup(typeof document !== 'undefined' ? document.createElement('canvas') : new pp.Size(210, 297));
  pp.project.clear(); gen = rough.generator(); seed = 11;
  noise = SN.createNoise2D(prng(20261218)); nseed = 0;
}
/* ── 손그림 선 ── */
function rs(d, w) {
  var o = {}; for (var k in RO) o[k] = RO[k];
  o.strokeWidth = w || .5; o.stroke = INK; o.seed = seed++;
  return gen.toPaths(gen.path(d, o)).map(function (p) {
    return '<path d="' + rnd(p.d) + '" fill="none" stroke="' + INK + '" stroke-width="' + p.strokeWidth + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }).join('');
}
var pd = function (it) { return typeof it === 'string' ? it : rnd(it.pathData); };
/* 칠하는 칸: 바탕(흑백판이면 흰색 — 뒤에 있는 선을 가림) + 손그림 테두리 */
/* 같은 결과가 나오도록 씨앗 있는 난수(mulberry32) */
function prng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var PX = 20, nseed = 0, f2 = function (v) { return Math.round(v * 100) / 100; };
/* simplex-noise: 테두리를 0.5mm 간격 점으로 바꾸고, 각 점을 바깥쪽(법선 방향)으로 살짝 밀고 당김.
   크기에 맞춰 흔들림 폭을 정함(작은 별 ≈0.1mm, 큰 트리 ≈0.35mm) → 모양은 그대로, 자로 잰 느낌만 사라짐 */
function wob(it) {
  var item = typeof it === 'string' ? pp.PathItem.create(it) : it, kids = item.children || [item], b = item.bounds;
  var dim = Math.max(b.width, b.height), amp = Math.max(.08, Math.min(.34, dim * .014)), fq = Math.max(.06, Math.min(.22, 2.6 / dim)), k = nseed += 37.1, out = [];
  kids.forEach(function (c) {
    if (!c.curves || !c.curves.length) return;
    var pts = [];
    c.curves.forEach(function (cv) {
      var n = Math.max(1, Math.ceil(cv.length / .6));
      for (var i = 0; i < n; i++) {
        var t = cv.getTimeAt(cv.length * i / n) || 0, q = cv.getPointAtTime(t), nm = cv.getNormalAtTime(t);
        var dd = amp * noise(q.x * fq + k, q.y * fq - k);
        pts.push([q.x + nm.x * dd, q.y + nm.y * dd]);
      }
    });
    if (!c.closed) { var e = c.lastSegment.point; pts.push([e.x, e.y]); }
    out.push({ pts: pts, closed: c.closed });
  });
  return out;
}
/* perfect-freehand: 점마다 펜 누르는 힘(0.25~0.85)을 노이즈로 바꿔 굵기가 자연스럽게 변하는 테두리를 만듦 */
function pen(sub, w) {
  var pts = sub.pts, k = nseed += 11.3, len = 0, P2 = [];
  for (var i = 0; i < pts.length; i++) {
    if (i) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    P2.push([pts[i][0] * PX, pts[i][1] * PX, .55 + .3 * noise(len * .09 + k, k)]);
  }
  if (sub.closed) P2 = P2.concat(P2.slice(0, 3));
  /* perfect-freehand는 화면 픽셀 크기를 생각하고 만들어져서, mm 좌표를 PX배로 키워 계산한 뒤 다시 줄임 */
  var o = getStroke(P2, { size: w * 1.05 * PX, thinning: .6, smoothing: .5, streamline: .1, simulatePressure: false, last: true,
    start: { cap: true, taper: sub.closed ? 0 : w * 4 * PX }, end: { cap: true, taper: sub.closed ? 0 : w * 4 * PX } })
    .map(function (q) { return [q[0] / PX, q[1] / PX]; });
  if (o.length < 3) return '';
  var d = 'M' + f2(o[0][0]) + ' ' + f2(o[0][1]) + 'Q';
  for (var j = 0; j < o.length; j++) { var a = o[j], c = o[(j + 1) % o.length]; d += f2(a[0]) + ' ' + f2(a[1]) + ' ' + f2((a[0] + c[0]) / 2) + ' ' + f2((a[1] + c[1]) / 2) + ' '; }
  return '<path d="' + d + 'Z" fill="' + INK + '"/>';
}
var f1 = function (v) { return Math.round(v * 10) / 10; };
var polyD = function (W) { return W.map(function (sb) { return 'M' + sb.pts.map(function (q) { return f1(q[0]) + ' ' + f1(q[1]); }).join('L') + (sb.closed ? 'Z' : ''); }).join(''); };
/* 칠하는 칸: 흔든 모양으로 바탕(흑백판이면 흰색 — 뒤 선을 가림) + 펜 테두리 */
function sh(it, col, w) {
  var W = wob(it);
  return (col ? '<path d="' + polyD(W) + '" fill="' + F(col) + '"/>' : '') + W.map(function (sb) { return pen(sb, w || .5); }).join('');
}
var ln = function (it, w) { return rs(pd(it), w || .32); };

/* ── Paper.js 도형 ── */
var NI = { insert: false };
var circ = function (x, y, r) { return new pp.Path.Circle({ center: [x, y], radius: r, insert: false }); };
var rrect = function (x, y, w, h, r) { return new pp.Path.Rectangle({ rectangle: new pp.Rectangle(x, y, w, h), radius: r || 0, insert: false }); };
var ell = function (x, y, rx, ry) { return new pp.Path.Ellipse({ center: [x, y], radius: [rx, ry], insert: false }); };
var poly = function (pts, smooth) { var p = new pp.Path({ segments: pts, closed: true, insert: false }); if (smooth) p.smooth({ type: 'catmull-rom', factor: .5 }); return p; };
var curve = function (pts) { var p = new pp.Path({ segments: pts, insert: false }); p.smooth({ type: 'catmull-rom', factor: .5 }); return p; };
var fromD = function (d) { return new pp.Path({ pathData: d, insert: false }); };
var uni = function (a) { var u = a[0]; for (var i = 1; i < a.length; i++) u = u.unite(a[i], NI); return u; };
/* 겉 테두리만 남기기 */
function outer(it) {
  if (!it.children) return it;
  var best = null; it.children.forEach(function (c) { if (!best || Math.abs(c.area) > Math.abs(best.area)) best = c; });
  return best.clone(NI);
}
/* 선을 따라 폭 w인 띠 만들기(가랜드·사탕 지팡이) */
function band(path, w, n) {
  var L = path.length, A = [], B = []; n = n || Math.max(12, Math.round(L / 1.2));
  for (var i = 0; i <= n; i++) {
    var o = Math.min(L - 1e-4, Math.max(1e-4, L * i / n)), p = path.getPointAt(o), q = path.getNormalAt(o).multiply(w / 2);
    A.push(p.add(q)); B.push(p.subtract(q));
  }
  var b = new pp.Path({ segments: A.concat(B.reverse()), closed: true, insert: false });
  b.smooth({ type: 'catmull-rom', factor: .5 });
  return uni([b, circ(path.firstSegment.point.x, path.firstSegment.point.y, w / 2), circ(path.lastSegment.point.x, path.lastSegment.point.y, w / 2)]);
}
/* ── Clipper2: 모양 넓히기·합치기(mm 소수 좌표 그대로, 0.01mm까지) ── */
var K = CL.Clipper, NZ = CL.FillRule.NonZero;
function toPD(items) {
  var out = [];
  items.forEach(function (it) {
    (it.children || [it]).forEach(function (c) {
      var q = c.clone(NI); q.flatten(.1);
      var a = q.segments.map(function (sg) { return { x: sg.point.x, y: sg.point.y }; });
      if (a.length >= 3) out.push(a);
    });
  });
  return out;
}
var fromPts = function (pts) { return [pts.map(function (q) { return { x: q[0], y: q[1] }; })]; };
var pDD = function (Q) { return Q.map(function (p) { return 'M' + p.map(function (q) { return f2(q.x) + ' ' + f2(q.y); }).join('L') + 'Z'; }).join(''); };
var pDItem = function (Q) { return new pp.CompoundPath({ children: Q.map(function (p) { return new pp.Path({ segments: p.map(function (q) { return [q.x, q.y]; }), closed: true, insert: false }); }), insert: false }); };
/* 모양들을 합친 뒤 m만큼 고르게 넓힘(모서리는 둥글게) */
function grow(items, m) { return K.inflatePathsD(K.unionD(toPD(items), NZ), m, CL.JoinType.Round, CL.EndType.Polygon, 2, 2); }
/* 가장 큰 바깥 고리만(오리는 선에는 구멍이 없음) */
function biggest(Q) { var b = null, ba = 0; Q.forEach(function (p) { var a = Math.abs(K.areaD(p)); if (a > ba) { ba = a; b = p; } }); return b; }
function outerP(Q) { return [K.simplifyPathD(biggest(Q), .02, true)]; }
/* 바깥 고리 모두(구멍 빼고) — 'ㅋ'과 'ㅡ'처럼 떨어진 조각도 각자 테두리 */
function outerRings(Q) { var pos = K.isPositiveD(biggest(Q)); return Q.filter(function (p) { return K.isPositiveD(p) === pos; }); }
/* 오리는 여유선(+ 풀칠 날개): 날개는 조각 아래 곧은 변에 붙은 사다리꼴. 붙는 곳은 산 접기(뒤로), 날개는 풀칠 빗금.
   여유선과 날개를 Clipper2로 합쳐 한 번에 오리는 한 선이 되게 함. tab: {w 날개 폭, d 날개 길이, cx 가운데} */
function cutOf(items, m, tab) {
  var G = grow(items, m), s = '';
  if (tab) {
    var b = uni(items.map(function (i) { return i.clone(NI); })).bounds, y0 = b.bottom + m, cx = tab.cx == null ? b.center.x : tab.cx,
      hw = tab.w / 2, d = tab.d || 6, k = Math.min(1.8, d * .3);
    G = K.unionD(G, fromPts([[cx - hw, y0 - .8], [cx + hw, y0 - .8], [cx + hw - k, y0 + d], [cx - hw + k, y0 + d]]), NZ, 2);
    s += C.glue(P([[cx - hw + .8, y0 + .8], [cx + hw - .8, y0 + .8], [cx + hw - k - .4, y0 + d - .8], [cx - hw + k + .4, y0 + d - .8]]), cx, y0 + d / 2 + 1.1, '풀');
    s += C.mf([cx - hw, y0], [cx + hw, y0]);
  }
  return s + C.cut(pDD(outerP(G)));
}

/* ── opentype.js: 색칠하는 꾸밈 글자 ──
   글꼴(배민 주아체에서 필요한 글자만 남긴 HJ Xmas Letters, SIL OFL)의 글자 모양을 선으로 바꾸고,
   Clipper2로 글자마다 둥글게 넓힌 테두리를 만들어 '바깥 테두리 + 안쪽 글자' 두 칸을 칠하게 함. */
var FONT = null;
function font() {
  if (FONT) return FONT;
  var bin = atob(window.HJ_XMAS_FONT), u = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return (FONT = opentype.parse(u.buffer));
}
/* cx 가운데, by 글자 바닥선, size 글자 크기(mm), maxW 넘으면 줄임, o: {pad 테두리 폭, rim 테두리 색들, fill 안쪽 색} */
function letters(text, cx, by, size, maxW, o) {
  o = o || {};
  var f = font(), opt = { kerning: true, letterSpacing: o.ls || .04 }, w = f.getAdvanceWidth(text, size, opt);
  if (maxW && w > maxW) { size *= maxW / w; w = maxW; }
  var pad = o.pad || size * .085, s = '', rim = o.rim || ['red'], gi = 0;
  f.getPaths(text, cx - w / 2, by, size, opt).forEach(function (gp) {
    var d = gp.toPathData(2); if (!d) return;
    var U = K.unionD(toPD([pp.PathItem.create(d)]), NZ), R = K.inflatePathsD(U, pad, CL.JoinType.Round, CL.EndType.Polygon, 2, 2);
    s += sh(pDItem(outerRings(R)), rim[gi++ % rim.length], .55) + sh(pDItem(U), o.fill || 'snow', .38);
  });
  return s;
}

/* ── 그림 조각 ── */
/* 트리 한 층: 둥근 꼭대기 + 살짝 벌어지는 옆선 + 아래 물결 */
function tier(cx, ya, yb, hw) {
  var h = yb - ya, nb = Math.max(3, Math.round(hw / 6.5)), bw = 2 * hw / nb, d = Math.min(bw * .34, h * .2), t = Math.min(1.8, hw * .12);
  var p = new pp.Path(NI);
  p.moveTo([cx - t, ya + t * .8]); p.arcTo([cx, ya], [cx + t, ya + t * .8]);
  p.cubicCurveTo([cx + hw * .42, ya + h * .3], [cx + hw * 1.02, yb - h * .38], [cx + hw, yb]);
  for (var i = 0; i < nb; i++) { var x1 = cx + hw - bw * i; p.arcTo([x1 - bw / 2, yb + d], [x1 - bw, yb]); }
  p.cubicCurveTo([cx - hw * 1.02, yb - h * .38], [cx - hw * .42, ya + h * .3], [cx - t, ya + t * .8]);
  p.closePath(); return p;
}
function treeParts(cx, by, w, h, n, th) {
  var D = C.treeDims(cx, by, w, h, n || 3, h * (th || .2));
  return { D: D, tiers: D.T.map(function (t) { return tier(cx, t.ya, t.yb, t.hw); }) };
}
/* 장식 공: 공 + 고리 + 물결 띠 + 반짝 */
function ball(x, y, r, c) {
  var s = sh(circ(x, y, r), c, .5);
  if (r >= 3) {
    var wv = []; for (var i = 0; i <= 8; i++) wv.push([x - r * .93 + r * 1.86 * i / 8, y + r * .12 + (i % 2 ? -r * .18 : r * .06)]);
    s += ln(curve(wv), .3);
  }
  s += ln(new pp.Path.Arc({ from: [x - r * .62, y - r * .15], through: [x - r * .48, y - r * .52], to: [x - r * .12, y - r * .66], insert: false }), .3);
  s += ln(new pp.Path.Arc({ from: [x - r * .2, y - r * 1.2], through: [x, y - r * 1.6], to: [x + r * .2, y - r * 1.2], insert: false }), .32);
  s += sh(rrect(x - r * .36, y - r * 1.22, r * .72, r * .42, r * .1), 'gold', .4);
  return s;
}
function starD(cx, cy, R, ri) { return C.softStar(C.starPts(cx, cy, R, R * (ri || .5), 5), .22); }
function star(cx, cy, R) { return sh(starD(cx, cy, R), 'star', .5) + (R >= 4.5 ? ln(starD(cx, cy + R * .05, R * .46, .5), .3) : ''); }
/* 반짝이 */
function spark(x, y, l) {
  return sh('M' + x + ' ' + (y - l) + 'Q' + x + ' ' + y + ' ' + (x + l) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + l) + 'Q' + x + ' ' + y + ' ' + (x - l) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - l) + 'Z', 'gold', .35);
}
/* 트리 그림: 화분·줄기 → 층(아래부터) → 가랜드 띠 → 공 → 별 */
function tree(cx, by, w, h, o) {
  o = o || {};
  var T = treeParts(cx, by, w, h, o.n, o.th), D = T.D, s = '', yb = D.T[D.n - 1].yb, th = D.th;
  s += sh(rrect(cx - D.tw / 2, yb - 3, D.tw, th * .45 + 3, .6), 'trunk', .45);
  var pw = Math.max(D.pw, w * .3), y1 = yb + th * .38;
  s += sh(poly([[cx - pw * .4, y1 + 2], [cx + pw * .4, y1 + 2], [cx + pw * .33, by], [cx - pw * .33, by]]), 'red', .5);
  s += sh(rrect(cx - pw / 2, y1, pw, th * .26, .9), 'red2', .5);
  for (var i = D.n - 1; i >= 0; i--) s += sh(T.tiers[i], i % 2 ? 'tree2' : 'tree', .6);
  if (o.garland) D.T.forEach(function (t, i) {
    if (i === 0) return;
    var hh = t.yb - t.ya, y0 = t.ya + hh * .58, gx = t.hw * .95, tilt = (i % 2 ? 1 : -1) * hh * .08, br = o.gw || 1.3, up = T.tiers[i - 1];
    var g = curve([[cx - gx, y0 - tilt], [cx, y0 + hh * .18], [cx + gx, y0 + tilt]]), L = g.length, n = Math.floor(L / (br * 2.3));
    for (var j = 0; j <= n; j++) { var q = g.getPointAt(Math.min(L - 1e-4, L * j / n));
      if (T.tiers[i].contains(q) && T.tiers[i].contains(q.add([br * 1.1, 0])) && T.tiers[i].contains(q.subtract([br * 1.1, 0])) && !up.contains(q.subtract([0, br * 1.2])) && !(o.balls || []).concat((o.dots || []).map(function (d) { return [d[0], d[1], 4]; })).some(function (b) { return Math.hypot(b[0] - q.x, b[1] - q.y) < b[2] + br; })) s += sh(circ(q.x, q.y, br), j % 2 ? 'gold' : 'snow', .32); }
  });
  (o.balls || []).forEach(function (b, k) { s += ball(b[0], b[1], b[2], ['red', 'blue', 'gold', 'purple', 'orange', 'pink'][k % 6]); });
  (o.dots || []).forEach(function (b) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="1" fill="none" stroke="#9AA3AD" stroke-width=".3" stroke-dasharray=".8 .6"/>'; });
  if (o.star) s += star(cx, D.top - .5, o.star);
  return { svg: s, shapes: T.tiers.concat([rrect(cx - pw / 2, y1, pw, by - y1)]), D: D };
}
/* 선물 상자: 몸통 + 뚜껑 + 리본 띠 + 나비 매듭 + 물방울 */
function gift(x, y, w, h, c1, c2) {
  var lt = y + h * .3, s = '', sh2 = [];
  var body = rrect(x, lt, w, y + h - lt, .8), lid = rrect(x - w * .06, lt - h * .16, w * 1.12, h * .18, .7);
  var loopL = ell(x + w / 2 - w * .16, lt - h * .24, w * .17, h * .1).rotate(-22), loopR = ell(x + w / 2 + w * .16, lt - h * .24, w * .17, h * .1).rotate(22);
  s += sh(loopL, c2, .45) + sh(loopR, c2, .45);
  s += sh(body, c1, .55);
  if (w > 14) [[.2, .4], [.8, .4], [.26, .78], [.74, .78]].forEach(function (q) { s += sh(circ(x + w * q[0], lt + (y + h - lt) * q[1], Math.max(.9, w * .045)), 'snow', .3); });
  s += sh(rrect(x + w * .42, lt, w * .16, y + h - lt), c2, .4);
  s += sh(lid, c1, .55) + sh(rrect(x + w * .42, lt - h * .16, w * .16, h * .18), c2, .4);
  s += sh(circ(x + w / 2, lt - h * .2, Math.max(1.2, w * .07)), c2, .45);
  return { svg: s, shapes: [body, lid, loopL, loopR] };
}
/* 눈 결정: 가지 하나를 만들어 6번 돌려 합친 한 덩어리(칠하기 좋은 굵기) */
function flake(cx, cy, R, aw) {
  aw = aw || Math.max(1.4, R * .2);
  var arm = uni([rrect(-aw / 2, -R, aw, R, aw / 2),
    rrect(-aw / 2, -R * .4, aw, R * .4, aw / 2).rotate(48, [0, 0]).translate([0, -R * .52]),
    rrect(-aw / 2, -R * .4, aw, R * .4, aw / 2).rotate(-48, [0, 0]).translate([0, -R * .52])]);
  var all = [circ(0, 0, aw * 1.25)];
  for (var k = 0; k < 6; k++) all.push(arm.clone(NI).rotate(60 * k, [0, 0]));
  var f = uni(all).translate([cx, cy]);
  return sh(f, 'ice', .4);
}
/* 호랑가시나무: 뾰족한 잎 둘 + 열매 셋 */
function leaf(L, W) {
  var d = 'M0 0', n = 3, i;
  for (i = 1; i <= n; i++) { var x0 = L * (i - 1) / n, x1 = L * i / n, wy = W * (i === n ? .25 : .55 + .1 * Math.sin(Math.PI * i / n));
    d += 'Q' + ((x0 + x1) / 2) + ' ' + (-W * .2) + ' ' + x1 + ' ' + (-wy); }
  d += 'L' + (L + W * .45) + ' 0';
  for (i = n; i >= 1; i--) { var a0 = L * i / n, a1 = L * (i - 1) / n, wy2 = W * (i === n ? .25 : .55 + .1 * Math.sin(Math.PI * i / n));
    d += 'L' + a0 + ' ' + wy2 + 'Q' + ((a0 + a1) / 2) + ' ' + (W * .2) + ' ' + a1 + ' ' + (i === 1 ? 0 : W * (.55 + .1 * Math.sin(Math.PI * (i - 1) / n))); }
  return fromD(d + 'Z');
}
function holly(cx, cy, k, rot) {
  var s = '', L = 11 * k, W = 7 * k;
  [-155, -25].forEach(function (a) {
    var lf = leaf(L, W).rotate(a + (rot || 0), [0, 0]).translate([cx, cy]);
    s += sh(lf, 'tree', .45);
    var tip = new pp.Point(L * .9, 0).rotate(a + (rot || 0)).add([cx, cy]);
    s += ln('M' + cx + ' ' + cy + 'L' + tip.x + ' ' + tip.y, .28);
  });
  [[-1.6, 1.4], [1.6, 1.4], [0, -.4]].forEach(function (q) { s += sh(circ(cx + q[0] * k, cy + q[1] * k, 2 * k), 'red', .4); });
  return s;
}
/* 눈사람: 몸 둘 + 얼굴 + 모자 + 목도리 + 나뭇가지 팔 */
function snowman(cx, by, h) {
  var r1 = h * .25, r2 = h * .18, r3 = h * .14, y1 = by - r1, y2 = y1 - r1 - r2 * .7, y3 = y2 - r2 - r3 * .75, s = '';
  [[-1, -15], [1, 15]].forEach(function (q) {
    var a = q[0], x0 = cx + a * r2 * .85, y0 = y2 - r2 * .1, x1 = cx + a * (r2 + h * .22), yy = y2 - r2 * .75;
    s += ln('M' + x0 + ' ' + y0 + 'L' + x1 + ' ' + yy + 'M' + (x0 + (x1 - x0) * .65) + ' ' + (y0 + (yy - y0) * .65) + 'l' + (a * h * .05) + ' ' + (-h * .07), .5);
  });
  s += sh(circ(cx, y1, r1), 'snow', .55) + sh(circ(cx, y2, r2), 'snow', .55);
  s += sh(poly([[cx + r3 * .35, y3 + r3 * .55], [cx + r3 * 1.1, y3 + r3 * .95], [cx + r3 * .95, y3 + r3 * 1.15], [cx + r3 * .25, y3 + r3 * 1.05]], false), 'red', .4);
  s += sh(circ(cx, y3, r3), 'snow', .55);
  s += sh(rrect(cx - r3 * 1.05, y3 + r3 * .62, r3 * 2.1, r3 * .5, r3 * .2), 'red', .45);
  s += sh(rrect(cx - r3 * 1.15, y3 - r3 * .95, r3 * 2.3, r3 * .32, r3 * .1), 'navy', .45) + sh(rrect(cx - r3 * .75, y3 - r3 * 1.85, r3 * 1.5, r3 * .95, r3 * .12), 'navy', .45);
  s += sh(rrect(cx - r3 * .75, y3 - r3 * 1.2, r3 * 1.5, r3 * .25), 'red', .35);
  s += sh(poly([[cx, y3 - r3 * .05], [cx + r3 * .95, y3 + r3 * .12], [cx, y3 + r3 * .28]]), 'orange', .35);
  [[-.38, -.32], [.38, -.32]].forEach(function (q) { s += '<circle cx="' + (cx + q[0] * r3) + '" cy="' + (y3 + q[1] * r3) + '" r="' + (r3 * .11) + '" fill="' + INK + '"/>'; });
  for (var i = 0; i < 5; i++) { var a = Math.PI * (.25 + .5 * i / 4); s += '<circle cx="' + (cx + Math.cos(a) * r3 * .55) + '" cy="' + (y3 + r3 * .1 + Math.sin(a) * r3 * .45) + '" r="' + (r3 * .06) + '" fill="' + INK + '"/>'; }
  [-.3, .15, .6].forEach(function (q) { s += '<circle cx="' + cx + '" cy="' + (y2 + q * r2) + '" r="' + (r2 * .1) + '" fill="' + INK + '"/>'; });
  return s;
}
/* 사탕 지팡이: 갈고리 띠 + 띠 안으로 잘라 넣은 줄무늬 */
function cane(x, y, s) {
  var c = new pp.Path(NI), w = 4.2 * s;
  c.moveTo([x, y + 34 * s]); c.lineTo([x, y + 8 * s]); c.arcTo([x + 5.5 * s, y + 2.5 * s], [x + 11 * s, y + 8 * s]); c.lineTo([x + 11 * s, y + 11 * s]);
  var b = band(c, w, 60), out = sh(b, 'snow', .55);
  for (var i = -2; i < 12; i++) {
    var st = rrect(x - 8 * s, y + i * 3.6 * s, 30 * s, 1.5 * s).rotate(-32).intersect(b, NI);
    if (Math.abs(st.area) > .5) out += sh(st, 'red', .35);
  }
  return out;
}
/* 종: 종 몸 + 아래 테 + 추 + 리본 */
function bell(cx, cy, s) {
  var top = cy - 12 * s, bot = cy + 9 * s, o = '';
  var b = fromD('M' + (cx - 2 * s) + ' ' + top + 'C' + (cx - 9 * s) + ' ' + top + ' ' + (cx - 8 * s) + ' ' + (cy + 2 * s) + ' ' + (cx - 11 * s) + ' ' + bot +
    'L' + (cx + 11 * s) + ' ' + bot + 'C' + (cx + 8 * s) + ' ' + (cy + 2 * s) + ' ' + (cx + 9 * s) + ' ' + top + ' ' + (cx + 2 * s) + ' ' + top + 'Z');
  o += sh(circ(cx, bot + 1.8 * s, 2.4 * s), 'brown', .4);
  o += sh(b, 'gold', .55) + sh(rrect(cx - 12 * s, bot - 1.4 * s, 24 * s, 3 * s, 1.4 * s), 'gold', .5);
  o += ln('M' + (cx - 6.6 * s) + ' ' + (cy - 1 * s) + 'Q' + cx + ' ' + (cy + 1.4 * s) + ' ' + (cx + 6.6 * s) + ' ' + (cy - 1 * s), .3);
  o += sh(ell(cx - 4 * s, top - 1.2 * s, 4 * s, 2.2 * s).rotate(-18), 'red', .4) + sh(ell(cx + 4 * s, top - 1.2 * s, 4 * s, 2.2 * s).rotate(18), 'red', .4) + sh(circ(cx, top - 1 * s, 1.6 * s), 'red', .4);
  return { svg: o, shapes: [b, circ(cx, bot + 1.8 * s, 2.4 * s), rrect(cx - 12 * s, bot - 1.4 * s, 24 * s, 3 * s), ell(cx - 4 * s, top - 1.2 * s, 4 * s, 2.2 * s), ell(cx + 4 * s, top - 1.2 * s, 4 * s, 2.2 * s)] };
}
/* 꼬마 전구 줄: 부드러운 전선 위에 같은 간격으로 전구 */
function lights(pts, n) {
  var wire = curve(pts), s = ln(wire, .5), L = wire.length;
  for (var i = 0; i < n; i++) {
    var o = L * (i + .5) / n, p = wire.getPointAt(o), ang = wire.getNormalAt(o).angle - 90;
    if (wire.getNormalAt(o).y < 0) ang += 180;
    var bulb = uni([circ(0, 4.6, 2.7), poly([[-1.5, 1.4], [1.5, 1.4], [2.5, 4], [-2.5, 4]])]).rotate(ang, [0, 0]).translate(p);
    var cap = rrect(-1.6, -.2, 3.2, 1.9, .4).rotate(ang, [0, 0]).translate(p);
    s += sh(bulb, ['red', 'gold', 'blue', 'pink', 'purple', 'orange', 'tree3'][i % 7], .45) + sh(cap, 'gray', .38);
  }
  return s;
}
/* 리본 띠 제목 */
function ribbon(cx, cy, w, h, text, size) {
  var x1 = cx - w / 2, x2 = cx + w / 2, sag = h * .2, s = '';
  [[-1, x1], [1, x2]].forEach(function (q) {
    var a = q[0], e = q[1], y = cy + h * .35, tl = h * 1.05;
    s += sh(poly([[e - a * 3, y - h / 2], [e + a * tl, y - h / 2], [e + a * (tl - h * .38), y], [e + a * tl, y + h / 2], [e - a * 3, y + h / 2]]), 'red2', .5);
    s += sh(poly([[e, cy + h / 2 + sag * .4], [e - a * 3, y + h / 2], [e - a * 3, cy + h / 2]]), 'red2', .4);
  });
  var m = fromD('M' + x1 + ' ' + (cy - h / 2) + 'Q' + cx + ' ' + (cy - h / 2 + sag * 2) + ' ' + x2 + ' ' + (cy - h / 2) + 'L' + x2 + ' ' + (cy + h / 2) + 'Q' + cx + ' ' + (cy + h / 2 + sag * 2) + ' ' + x1 + ' ' + (cy + h / 2) + 'Z');
  s += sh(m, 'red', .6);
  s += '<path class="k-stitch" d="M' + (x1 + 2.5) + ' ' + (cy - h / 2 + 1.8) + 'Q' + cx + ' ' + (cy - h / 2 + 1.8 + sag * 2) + ' ' + (x2 - 2.5) + ' ' + (cy - h / 2 + 1.8) +
    'M' + (x1 + 2.5) + ' ' + (cy + h / 2 - 1.8) + 'Q' + cx + ' ' + (cy + h / 2 - 1.8 + sag * 2) + ' ' + (x2 - 2.5) + ' ' + (cy + h / 2 - 1.8) + '"/>';
  s += '<text class="k-bt" x="' + cx + '" y="' + (cy + sag + size * .36) + '" font-size="' + size + '" text-anchor="middle" fill="#fff">' + C.esc(text) + '</text>';
  return s;
}
/* 눈 덮인 언덕(넓은 판 안으로 잘라 넣음) */
function hills(x, y, w, h, base, amp, n, col, ph) {
  var pts = [];
  for (var i = 0; i <= n; i++) pts.push([x - 4 + (w + 8) * i / n, base + amp * Math.sin(i * 1.7 + (ph || 0))]);
  var top = curve(pts); top.add([x + w + 4, y + h + 4]); top.add([x - 4, y + h + 4]); top.closed = true;
  /* 겉표지 가장자리는 자르는 선이라, 언덕은 조금 크게 그리고 겉표지 안쪽만 보이게 잘라 냄(흔들린 선이 자르는 선에 겹치지 않게) */
  var id = 'hc' + (++hid);
  return '<clipPath id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' +
    sh(top.intersect(rrect(x - 3, y, w + 6, h + 3), NI), col, .45) + '</g>';
}
var hid = 0;
/* 작은 집 */
function house(x, by, w, h) {
  var s = '', wy = by - h * .62;
  s += sh(rrect(x + w * .66, by - h * 1.12, w * .13, h * .3), 'brown', .4);
  s += sh(rrect(x + w * .08, wy, w * .84, by - wy), 'cream', .5);
  s += sh(poly([[x - w * .06, wy + 1], [x + w / 2, by - h], [x + w * 1.06, wy + 1]]), 'red', .55);
  s += sh(fromD('M' + (x - w * .08) + ' ' + (wy + 1) + 'Q' + (x + w * .1) + ' ' + (wy + 4) + ' ' + (x + w * .25) + ' ' + (wy + 1.5) + 'Q' + (x + w * .5) + ' ' + (wy + 4.5) + ' ' + (x + w * .75) + ' ' + (wy + 1.5) + 'Q' + (x + w * .92) + ' ' + (wy + 4) + ' ' + (x + w * 1.08) + ' ' + (wy + 1) + 'L' + (x + w / 2) + ' ' + (by - h - .8) + 'Z'), 'snow', .4);
  s += sh(rrect(x + w * .42, by - h * .34, w * .2, h * .34, .6), 'brown', .45);
  s += sh(rrect(x + w * .16, wy + h * .14, w * .2, h * .18, .5), 'gold', .4) + ln('M' + (x + w * .26) + ' ' + (wy + h * .14) + 'v' + (h * .18) + 'M' + (x + w * .16) + ' ' + (wy + h * .23) + 'h' + (w * .2), .3);
  s += sh(rrect(x + w * .68, wy + h * .14, w * .16, h * .16, .5), 'gold', .4);
  return s;
}

/* ── 견본 1: 1학년 트리 팝업 카드(한 장, 색칠 + 선 2개 자르기) — 지금 도안과 같은 상자 자리 ── */
S.page1 = function () {
  setup();
  var Y0 = 148.5, b = { cx: 105, w: 44, d: 64 }, x1 = b.cx - b.w, x2 = b.cx + b.w, s = '';
  /* 뒷벽(위 반) */
  s += lights([[3, 20], [30, 30], [62, 23], [105, 31], [148, 23], [180, 30], [207, 20]], 11);
  s += letters('메리 크리스마스', 105, 64, 22, 172, { ls: .2, rim: ['red', 'tree', 'gold', 'blue'], fill: 'snow' });
  s += snowman(31, 144, 54) + flake(14, 88, 7) + spark(52, 92, 2.4) + spark(10, 116, 1.8);
  s += gift(160, 110, 26, 34, 'red', 'gold').svg + gift(186, 122, 17, 22, 'blue', 'snow').svg + flake(194, 88, 6.5) + spark(166, 92, 2.4);
  /* 상자 앞면(인쇄되어 튀어나오는 트리) */
  var T = tree(105, 210, 58, 54, { n: 3, star: 6.2, garland: true, gw: 1.4,
    balls: [[105, 168.5, 2.8], [95, 183, 3], [115, 184, 3], [90, 198, 3.1], [105, 200, 3.2], [120, 198, 3.1]] });
  s += T.svg + gift(65, 194, 17, 16, 'purple', 'gold').svg + gift(127, 196, 16, 14, 'orange', 'red').svg;
  /* 바닥(아래 반): 사탕 지팡이 · 종 · 편지 줄 */
  s += cane(24, 160, 1.15) + holly(40, 166, .8, 0);
  s += bell(181, 182, 1.05).svg + holly(164, 170, .7, 0);
  s += C.T(20, 233, 'To.', 4.2, null, 700, 'k-soft') + C.wline(30, 234, 160);
  for (var i = 1; i < 4; i++) s += C.wline(20, 234 + i * 10, 170);
  s += C.T(150, 278, 'From.', 4.2, null, 700, 'k-soft') + C.wline(163, 279, 27);
  /* 선: 칼선 2개, 접는 선 */
  s += C.cutL([x1, Y0 - b.d], [x1, Y0 + b.d]) + C.cutL([x2, Y0 - b.d], [x2, Y0 + b.d]) + C.sc(x1, Y0 - 6, 90) + C.sc(x2, Y0 - 6, 90);
  s += C.mf([x1, Y0], [x2, Y0]) + C.vf([x1, Y0 - b.d], [x2, Y0 - b.d]) + C.vf([x1, Y0 + b.d], [x2, Y0 + b.d]) + C.vf([0, Y0], [x1, Y0]) + C.vf([x2, Y0], [210, Y0]);
  return C.sheet({ title: '트리 팝업 카드', grade: 1, legend: ['cut', 'vf', 'mf'], body: s });
};

/* ── 견본 2: 3학년 조각 쪽(오려 붙이기) — 지금 3학년 카드의 상자 크기에 맞춤 ── */
S.page2 = function () {
  setup();
  var s = '';
  /* ① 트리(앞면 74×64 안): 장식 붙일 자리는 점선 동그라미 */
  var T = tree(48, 104, 60, 54, { n: 3, garland: true, dots: [[42, 70], [55, 72], [37, 88], [48, 91], [60, 87]], gw: 1.2 });
  s += T.svg + cutOf(T.shapes, 2.2, { w: 13, d: 6 }) + C.num(18, 52, '1') + C.T(48, 117.5, '① 트리(점선 자리에 ④ 장식)', 3.3, 'middle', 700, 'k-soft');
  /* ② 별 */
  var stR = 8, st = fromD(starD(112, 44, stR));
  s += star(112, 44, stR) + spark(124, 36, 2) + cutOf([st, circ(124, 36, 2)], 2.2) + C.num(100, 33, '2') + C.T(114, 62, '② 별', 3.3, 'middle', 700, 'k-soft');
  /* ③ 선물(작은 상자 앞면 40×32 안) */
  var G = gift(150, 32, 34, 27, 'red', 'gold');
  s += G.svg + cutOf(G.shapes, 2.2, { w: 22, d: 6 }) + C.num(146, 28, '3') + C.T(186, 64, '③ 선물', 3.3, 'start', 700, 'k-soft');
  /* ④ 장식 6개: 공 둘 · 종 둘 · 막대사탕 둘 */
  var ox = 104, oy = 98, k;
  for (k = 0; k < 2; k++) { var bx = ox + k * 16, c = ['red', 'blue'][k];
    s += ball(bx, oy, 4.2, c) + cutOf([circ(bx, oy, 4.2), rrect(bx - 1.5, oy - 6.4, 3, 2.4)], 1.8); }
  for (k = 0; k < 2; k++) { var B = bell(ox + 34 + k * 16, oy - .5, .42); s += B.svg + cutOf(B.shapes, 1.8); }
  for (k = 0; k < 2; k++) {
    var lx = ox + 68 + k * 16, lp = circ(lx, oy - 1.5, 4.3), stick = rrect(lx - .9, oy + 2, 1.8, 6, .6);
    var sw = new pp.Path(NI); for (var a = 0; a <= 60; a++) { var t = a / 60, ang = t * Math.PI * 5.2, rr = .4 + t * 3.4; sw.add([lx + rr * Math.cos(ang), oy - 1.5 + rr * Math.sin(ang)]); }
    s += sh(stick, 'cream', .4) + sh(lp, k ? 'pink' : 'mint', .5) + ln(sw, .35) + cutOf([lp, stick], 1.8);
  }
  s += C.num(96, 88, '4') + C.T(144, 116, '④ 장식 6개(공·종·막대사탕)', 3.3, 'middle', 700, 'k-soft');
  /* ⑤ 겉표지 */
  var x = 15, y = 128, w = 180, h = 140;
  s += '<path d="' + P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) + '" fill="' + F('sky') + '"/>';
  s += sh(circ(x + w * .1, y + 20, 8).subtract(circ(x + w * .1 + 4, y + 17, 7), NI), 'cream', .45);
  [[.22, .1, 2.2], [.04, .32, 1.8], [.3, .3, 1.6], [.52, .36, 1.6], [.96, .26, 2], [.8, .36, 1.8]].forEach(function (q) { s += spark(x + w * q[0], y + h * q[1], q[2]); });
  s += hills(x, y, w, h, y + h * .62, 4, 7, 'snow', .6) + hills(x, y, w, h, y + h * .8, 3.5, 6, 'snow', 2.2);
  var T2 = tree(x + 36, y + h - 14, 46, 74, { n: 3, star: 5.5, garland: true, gw: 1.2, balls: [[x + 30, y + 72, 2.8], [x + 44, y + 74, 2.8], [x + 27, y + 96, 3], [x + 44, y + 100, 3], [x + 36, y + 86, 2.8]] });
  s += T2.svg + house(x + 76, y + h - 24, 34, 36) + snowman(x + 142, y + h - 12, 62);
  s += gift(x + 56, y + h - 26, 15, 16, 'purple', 'gold').svg;
  s += letters('Merry Christmas', x + 114, y + 30, 14, 92, { rim: ['red', 'tree'], fill: 'snow' }) + flake(x + 72, y + 40, 6) + flake(x + 168, y + 54, 5);
  s += C.cut(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])) + C.num(x - 4, y - 1, '5');
  s += C.T(105, y + h + 6, '⑤ 겉표지 — 카드를 닫았을 때 앞쪽(아래 반 바깥)에 붙여요', 3.2, 'middle', 700, 'k-soft');
  s += C.T(105, 123.6, '①③ 아래 날개는 뒤로 접어(산 접기) 풀칠해 붙여요 — 조각이 카드에서 살짝 떠서 입체로 보여요', 2.9, 'middle', 400, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드', grade: 3, part: '조각', legend: ['cut', 'mf', 'glue'], body: s });
};
/* 다른 견본(m12_new.js)이 같은 도구를 쓰도록 내보냄 */
S.kit = { setup: setup, sh: sh, ln: ln, circ: circ, rrect: rrect, ell: ell, poly: poly, curve: curve, fromD: fromD, uni: uni, band: band,
  tree: tree, gift: gift, ball: ball, star: star, starD: starD, spark: spark, flake: flake, holly: holly, snowman: snowman, cane: cane, bell: bell,
  lights: lights, hills: hills, house: house, letters: letters, cutOf: cutOf, F: F, NI: NI, INK: INK };
})();
