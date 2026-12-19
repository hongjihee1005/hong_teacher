/* 계절·행사 만들기 — 12월 트리 팝업 카드 '새 판' 견본 (2026-12-18, 사이트에는 아직 넣지 않음)
   지금 사이트의 12월 도안(m12_tree.js)과 견본1~3(m12_sample.js)의 짜임을 따르지 않고 처음부터 새로 짬.
   - 1학년: 상자 팝업 1개(칼선 2개). 상자 앞면에 뾰족한 새 트리, 상자 윗면에 눈, 뒷벽에 깃발 줄·꾸밈 글자·눈사람·집, 바닥에 썰매와 편지 칸.
   - 3학년: 카드 안쪽 1장(가운데 큰 상자 + 왼쪽 작은 상자, 칼선 4개, 붙이는 자리·풀칠 자리 표시) + 조각 1장
     (평평하게 붙이는 트리·별·선물·장식, 바닥에 세우는 눈사람·작은 나무는 풀칠 날개가 달린 '세우는 조각', 겉표지).
   그리는 도구는 견본3과 같음(m12_sample.js의 CR.sample.kit): SVG · Paper.js · perfect-freehand · simplex-noise · Rough.js · Clipper2 · chroma.js · opentype.js.
   쓰는 법: m12_sample.js까지 불러온 뒤 CR.mode를 정하고 CR.sampleNew.page1() / page2() / page3(). */
(function () {
'use strict';
var C = window.CR, P = C.P, K = C.sample.kit, pp = window.paper;
var sh = K.sh, ln = K.ln, circ = K.circ, rrect = K.rrect, ell = K.ell, poly = K.poly, curve = K.curve, fromD = K.fromD, uni = K.uni, band = K.band;
var NI = K.NI, F = K.F, cutOf = K.cutOf, letters = K.letters;
var N = C.sampleNew = {};
var Y0 = 148.5;

/* ── 새로 그리는 것 ── */
/* 뾰족한 층 트리: 층마다 아래 가장자리가 톱니 모양, 옆선은 살짝 오목 */
function ztree(cx, by, w, h, o) {
  o = o || {};
  var n = o.n || 3, th = h * (o.th || .13), body = h - th, top = by - h, s = '', shapes = [], tiers = [];
  var tw = Math.max(3.4, w * .13), base = null;
  if (o.base) { base = rrect(cx - w * .3, by - 3.2, w * .6, 3.2, 1.4); }
  var trunk = rrect(cx - tw / 2, by - th - 2, tw, th + 2 - (o.base ? 2.4 : 0), .6);
  for (var i = 0; i < n; i++) {
    var yb = top + body * (i + 1) / n, ya = i ? top + body * i / n - body / n * .5 : top, hw = w / 2 * (.36 + .64 * (i + 1) / n);
    var k = 2 + i, dz = (yb - ya) * .16, pts = [[cx, ya], [cx + hw * .42, ya + (yb - ya) * .52], [cx + hw, yb]];
    for (var j = 1; j < k * 2; j++) pts.push([cx + hw - 2 * hw * j / (k * 2), j % 2 ? yb - dz : yb]);
    pts.push([cx - hw, yb], [cx - hw * .42, ya + (yb - ya) * .52]);
    tiers.push({ p: poly(pts), ya: ya, yb: yb, hw: hw });
  }
  s += sh(trunk, 'trunk', .45);
  if (base) s += sh(base, 'snow', .45);
  for (i = n - 1; i >= 0; i--) {
    var t = tiers[i]; s += sh(t.p, i % 2 ? 'tree3' : 'tree', .6);
    if (o.garland !== false && i > 0) {
      var gy = t.ya + (t.yb - t.ya) * .5, g = curve([[cx - t.hw, gy - 2], [cx, gy + 3], [cx + t.hw, gy - 2]]);
      var gb = band(g, Math.max(1.6, w * .035)).intersect(t.p, NI);
      if (gb && gb.area) s += sh(gb, i % 2 ? 'gold' : 'red', .38);
    }
  }
  (o.balls || []).forEach(function (b, q) { s += K.ball(b[0], b[1], b[2], ['red', 'gold', 'blue', 'purple', 'orange', 'pink'][q % 6]); });
  (o.dots || []).forEach(function (b) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="1.2" fill="none" stroke="#9AA3AD" stroke-width=".3" stroke-dasharray=".8 .6"/>'; });
  if (o.star) s += K.star(cx, top + .5, o.star);
  shapes = tiers.map(function (t) { return t.p; }).concat([trunk]); if (base) shapes.push(base);
  return { svg: s, shapes: shapes, top: top };
}
/* 깃발 줄 */
function bunting(pts, n, cols) {
  var c = curve(pts), L = c.length, s = '';
  for (var i = 0; i < n; i++) {
    var o1 = L * (i + .12) / n, o2 = L * (i + .88) / n, a = c.getPointAt(o1), b = c.getPointAt(o2), m = c.getPointAt((o1 + o2) / 2), nv = c.getNormalAt((o1 + o2) / 2);
    if (nv.y < 0) nv = nv.multiply(-1);
    var tip = m.add(nv.multiply(L / n * .9));
    s += sh(poly([[a.x, a.y], [b.x, b.y], [tip.x, tip.y]]), cols[i % cols.length], .45);
  }
  return s + ln(c, .5);
}
/* 초승달 */
function moon(cx, cy, r) { return sh(circ(cx, cy, r).subtract(circ(cx + r * .45, cy - r * .32, r * .86), NI), 'gold', .5); }
/* 썰매(위에 선물 둘) */
function sled(x, by, w) {
  var s = '', top = by - 9;
  s += sh(band(curve([[x + 1, by - 1.6], [x + w * .78, by - 1.6], [x + w * .97, by - 3.6], [x + w * .9, by - 7.4], [x + w * .82, by - 6]]), 1.6), 'red2', .4);
  s += ln('M' + (x + w * .2) + ' ' + (by - 2) + 'V' + (top + 2) + 'M' + (x + w * .62) + ' ' + (by - 2) + 'V' + (top + 2), .45);
  s += sh(rrect(x + w * .06, top - 1, w * .74, 5, 1.4), 'red', .5);
  s += K.gift(x + w * .12, top - 1 - 16, 15, 16, 'blue', 'gold').svg + K.gift(x + w * .46, top - 1 - 12, 13, 12, 'purple', 'snow').svg;
  return s;
}
/* 바닥에 세우는 눈사람(아래 눈 더미가 곧은 변 → 풀칠 날개가 붙는 곳) */
function snowPiece(cx, by, h) {
  var r1 = h * .25, r2 = h * .18, r3 = h * .14, y1 = by - 2 - r1, y2 = y1 - r1 - r2 * .7, y3 = y2 - r2 - r3 * .75;
  var bank = rrect(cx - r1 * 1.3, by - 4.2, r1 * 2.6, 4.2, 1.6), sb = by - 2;
  var s = sh(bank, 'snow', .45) + K.snowman(cx, sb, h), shapes = [bank, circ(cx, y1, r1), circ(cx, y2, r2), circ(cx, y3, r3), rrect(cx - r3 * 1.15, y3 - r3 * 1.85, r3 * 2.3, r3 * 1.3)];
  [-1, 1].forEach(function (a) {
    var x0 = cx + a * r2 * .85, y0 = y2 - r2 * .1, x1 = cx + a * (r2 + h * .22), yy = y2 - r2 * .75;
    shapes.push(poly([[x0, y0 - 1.1], [x1, yy - 1.1], [x1, yy + 1.1], [x0, y0 + 1.1]]), circ(x1, yy, 1.4));
  });
  return { svg: s, shapes: shapes };
}
/* 붙이는 자리(점선) */
function spot(d, tx, ty, t) {
  return '<path d="' + d + '" fill="none" stroke="#8E98A4" stroke-width=".4" stroke-dasharray="1.6 1.1"/>' + (t ? C.T(tx, ty, t, 3, 'middle', 700, 'k-gl') : '');
}
/* 바닥 풀칠 자리(세우는 조각의 날개 크기와 같음) */
function gspot(cx, y, w, d, t) {
  return C.glue(P([[cx - w / 2, y], [cx + w / 2, y], [cx + w / 2, y + d], [cx - w / 2, y + d]]), cx, y + d / 2 + 1.1, '풀') +
    '<path d="' + P([[cx - w / 2, y], [cx + w / 2, y], [cx + w / 2, y + d], [cx - w / 2, y + d]]) + '" fill="none" stroke="#9AA3AD" stroke-width=".3"/>' +
    (t ? C.T(cx, y + d + 3.8, t, 2.8, 'middle', 700, 'k-gl') : '');
}
/* 상자 팝업 선: 칼선 2개 + 접는 선 3개(상자 윗면 시작·가운데 산·앞면 끝) */
function box(cx, hw, d, scis) {
  var x1 = cx - hw, x2 = cx + hw, s = '';
  s += C.cutL([x1, Y0 - d], [x1, Y0 + d]) + C.cutL([x2, Y0 - d], [x2, Y0 + d]);
  if (scis !== false) s += C.sc(x1, Y0 - d + 5, 90) + C.sc(x2, Y0 - d + 5, 90);
  s += C.mf([x1, Y0], [x2, Y0]) + C.vf([x1, Y0 - d], [x2, Y0 - d]) + C.vf([x1, Y0 + d], [x2, Y0 + d]);
  return s;
}
/* 카드 가운데 접는 선(상자 밖) */
function midFold(xs) {
  var s = '', a = 0; xs.sort(function (p, q) { return p[0] - q[0]; });
  xs.forEach(function (r) { if (r[0] > a) s += C.vf([a, Y0], [r[0], Y0]); a = r[1]; });
  return s + C.vf([a, Y0], [210, Y0]);
}
/* 편지 칸 */
function letterBox(x, y, w, h) {
  var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="none" stroke="#C3C9D0" stroke-width=".4" stroke-dasharray="2 1.4"/>';
  s += C.T(x + 5, y + 9, 'To.', 4.2, null, 700, 'k-soft') + C.wline(x + 15, y + 10, w - 21);
  var n = Math.floor((h - 26) / 10);
  for (var i = 1; i <= n; i++) s += C.wline(x + 5, y + 10 + i * 10, w - 11);
  s += C.T(x + w - 42, y + h - 5, 'From.', 4.2, null, 700, 'k-soft') + C.wline(x + w - 29, y + h - 4, 23);
  return s;
}
var COLS = ['red', 'gold', 'tree', 'blue', 'pink', 'purple', 'orange'];

/* ── 1학년: 카드 한 장 ── */
N.page1 = function () {
  K.setup();
  var s = '', hw = 36, d = 58, x1 = 105 - hw, x2 = 105 + hw;
  /* 뒷벽 */
  s += bunting([[2, 16], [52, 28], [105, 32], [158, 28], [208, 16]], 13, COLS);
  s += letters('메리 크리스마스', 105, 63, 20, 164, { ls: .2, rim: ['red', 'tree', 'gold', 'blue'], fill: 'snow' });
  s += K.snowman(37, 145, 58) + K.flake(15, 80, 5.5) + K.spark(60, 86, 2.2) + K.spark(14, 118, 1.8);
  s += moon(188, 84, 8) + K.spark(166, 82, 2) + K.spark(196, 104, 1.6);
  s += K.house(150, 146, 38, 40);
  /* 상자 윗면(펼치면 위를 향함): 내린 눈 */
  s += K.flake(86, 112, 4.5) + K.flake(124, 126, 4) + K.spark(116, 102, 1.8) + K.spark(92, 136, 1.6);
  /* 상자 앞면: 새 트리 */
  var T = ztree(105, 204, 54, 50, { n: 3, star: 5.4, balls: [[98, 174, 2.4], [113, 176, 2.4], [92, 192, 2.6], [105, 194, 2.6], [119, 192, 2.6]] });
  s += T.svg + K.gift(74, 190, 14, 13, 'red', 'gold').svg + K.gift(122, 191, 13, 12, 'blue', 'snow').svg;
  /* 바닥 */
  s += sled(14, 200, 48) + K.holly(30, 160, .65, 0);
  s += K.cane(152, 158, 1) + K.bell(184, 182, .95).svg;
  s += letterBox(18, 216, 174, 64);
  /* 선 */
  s += box(105, hw, d) + midFold([[x1, x2]]);
  s += C.T(105, Y0 - d - 2, '칼선 2개를 자르고 가운데를 앞으로 밀어 상자를 세워요', 2.9, 'middle', 400, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드 (새 판)', grade: 1, legend: ['cut', 'vf', 'mf'], body: s });
};

/* ── 3학년: 카드 안쪽 ── */
N.page2 = function () {
  K.setup();
  var s = '', A = { cx: 105, hw: 30, d: 62 }, B = { cx: 40, hw: 19, d: 28 };
  s += bunting([[2, 16], [52, 28], [105, 32], [158, 28], [208, 16]], 13, COLS);
  s += letters('메리 크리스마스', 105, 63, 20, 164, { ls: .2, rim: ['red', 'tree', 'gold', 'blue'], fill: 'snow' });
  s += moon(26, 84, 8) + K.spark(48, 80, 2) + K.spark(14, 104, 1.6) + K.flake(60, 104, 4.5);
  s += K.house(156, 146, 38, 40) + K.spark(152, 84, 2) + K.flake(194, 84, 5);
  /* 붙이는 자리 */
  s += spot('M' + (A.cx - 26) + ' ' + (Y0 + 58) + 'L' + (A.cx + 26) + ' ' + (Y0 + 58) + 'L' + A.cx + ' ' + (Y0 + 4) + 'Z', A.cx, Y0 + 44, '① 트리');
  s += C.T(A.cx, Y0 + 51, '트리 꼭대기는 상자 위로 솟아요', 2.5, 'middle', 400, 'k-gl');
  s += spot(P([[B.cx - 16, Y0 + 3], [B.cx + 16, Y0 + 3], [B.cx + 16, Y0 + 25], [B.cx - 16, Y0 + 25]]), B.cx, Y0 + 16, '③ 선물');
  /* 세우는 조각 풀칠 자리 */
  s += gspot(172, 196, 16, 6, '⑤ 눈사람');
  s += gspot(146, 244, 12, 6, '⑥ 나무') + gspot(190, 244, 12, 6, '⑥ 나무');
  s += letterBox(14, 216, 112, 64);
  /* 선 */
  s += box(A.cx, A.hw, A.d) + box(B.cx, B.hw, B.d) + midFold([[A.cx - A.hw, A.cx + A.hw], [B.cx - B.hw, B.cx + B.hw]]);
  s += C.T(176, 212, '세우는 조각은 날개를 뒤로 접어', 2.7, 'middle', 400, 'k-soft') + C.T(176, 216, '풀칠 자리에 붙여요(카드를 닫을 땐 뒤로 눕혀요)', 2.7, 'middle', 400, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드 (새 판) · 카드 안쪽', grade: 3, legend: ['cut', 'vf', 'mf', 'glue'], body: s });
};

/* ── 3학년: 조각 ── */
N.page3 = function () {
  K.setup();
  var s = '';
  /* ① 트리(가운데 상자 앞면 60×62 안) */
  var T = ztree(46, 98, 52, 70, { n: 3, dots: [[41, 54], [52, 56], [36, 72], [47, 74], [58, 71], [42, 89], [53, 90]] });
  s += T.svg + cutOf(T.shapes, 2.2) + C.num(14, 30, '1') + C.T(46, 106.5, '① 트리(점선 자리에 ④ 장식)', 3.2, 'middle', 700, 'k-soft');
  /* ② 별 */
  var st = fromD(K.starD(100, 34, 8.5));
  s += K.star(100, 34, 8.5) + cutOf([st], 2.2) + C.num(88, 22, '2') + C.T(100, 53, '② 별(트리 꼭대기에)', 3.2, 'middle', 700, 'k-soft');
  /* ③ 선물 둘(왼쪽 작은 상자 앞면 38×28 안) */
  var G1 = K.gift(132, 30, 17, 17, 'red', 'gold'), G2 = K.gift(150.5, 34, 13, 13, 'blue', 'snow');
  s += G1.svg + G2.svg + cutOf(G1.shapes.concat(G2.shapes), 2) + C.num(128, 24, '3') + C.T(147, 56, '③ 선물(한 조각)', 3.2, 'middle', 700, 'k-soft');
  /* ④ 장식 8개 */
  var ox = 92, oy = 76, k;
  for (k = 0; k < 8; k++) {
    var bx = ox + k * 13, c = ['red', 'gold', 'blue', 'purple', 'pink', 'orange', 'tree3', 'red'][k];
    s += K.ball(bx, oy, 3.6, c) + cutOf([circ(bx, oy, 3.6), rrect(bx - 1.3, oy - 5.5, 2.6, 2.1)], 1.6);
  }
  s += C.num(ox - 6, oy - 10, '4') + C.T(ox + 45, 89, '④ 장식 8개', 3.2, 'middle', 700, 'k-soft');
  /* ⑤ 세우는 눈사람(날개 16×6) */
  var Sm = snowPiece(34, 165, 42);
  s += Sm.svg + cutOf(Sm.shapes, 2, { w: 16, d: 6 }) + C.num(12, 120, '5') + C.T(34, 179, '⑤ 세우는 눈사람', 3.2, 'middle', 700, 'k-soft');
  /* ⑥ 세우는 작은 나무 둘(날개 12×6) */
  [80, 112].forEach(function (x, q) {
    var t = ztree(x, 165, 26, 40, { n: 3, base: true, garland: false, balls: [[x - 3, 143 + q, 1.6], [x + 4, 153 - q, 1.7]] });
    s += t.svg + cutOf(t.shapes, 2, { w: 12, d: 6 });
  });
  s += C.num(66, 124, '6') + C.T(96, 179, '⑥ 세우는 작은 나무 2개', 3.2, 'middle', 700, 'k-soft');
  /* 날개 안내 */
  s += C.T(170, 130, '⑤⑥ 아래 날개는', 3, 'middle', 700, 'k-soft') + C.T(170, 135, '뒤로 접어(산 접기)', 3, 'middle', 400, 'k-soft') + C.T(170, 140, '카드 바닥 풀칠 자리에 붙여요', 3, 'middle', 400, 'k-soft');
  /* ⑦ 겉표지(카드를 닫았을 때 앞쪽) */
  var x = 15, y = 184, w = 180, h = 90;
  s += '<path d="' + P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) + '" fill="' + F('sky') + '"/>';
  s += moon(x + 16, y + 16, 7) + K.spark(x + 40, y + 12, 1.8) + K.spark(x + 170, y + 40, 1.8) + K.spark(x + 8, y + 40, 1.5);
  s += K.hills(x, y, w, h, y + h * .72, 3.5, 7, 'snow', .4);
  s += letters('Merry Christmas', x + 104, y + 24, 14, 110, { ls: .06, rim: ['red', 'tree'], fill: 'snow' });
  var T2 = ztree(x + 34, y + h - 6, 30, 50, { n: 3, star: 4, balls: [[x + 31, y + 60, 1.8], [x + 38, y + 70, 1.9]] });
  s += T2.svg + ztree(x + 58, y + h - 6, 20, 32, { n: 3, garland: false }).svg + sled(x + 120, y + h - 6, 44) + K.flake(x + 92, y + 52, 4.5);
  s += C.cut(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]])) + C.num(x - 4, y - 1, '7');
  s += C.T(105, y + h + 6, '⑦ 겉표지 — 카드를 닫았을 때 앞쪽(아래 반 바깥)에 붙여요', 3.1, 'middle', 700, 'k-soft');
  return C.sheet({ title: '트리 팝업 카드 (새 판) · 조각', grade: 3, part: '', legend: ['cut', 'mf', 'glue'], body: s });
};
})();
