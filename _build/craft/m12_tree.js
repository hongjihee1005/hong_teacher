/* 12월 ① 트리 팝업 카드 — 1~6학년 (살짝 입체)
   A4 세로 한 장을 가로 가운데(y=148.5)에서 반 접은 카드. 위 반 = 뒷벽, 아래 반 = 바닥.
   상자 팝업: 가운데 접는 선을 가로지르는 두 칼선(길이 2d) → 앞면(바닥 쪽 y 148.5~148.5+d)이 높이 d로 섬.
   앞면에 붙이는 조각은 앞면(폭 2w, 높이 d)을 넘지 않아야 카드를 닫을 때 삐져나오지 않음. */
(function () {
'use strict';
var C = window.CR, P = C.P, F = C.F, Y0 = 148.5;

/* ── 카드 한 장 ── */
function card(o) {
  var s = '';
  if (o.wall) s += o.wall;
  if (o.floor) s += o.floor;
  var xs = [];
  o.boxes.forEach(function (b) {
    var x1 = b.cx - b.w, x2 = b.cx + b.w;
    if (b.print) s += b.art(x1, Y0, 2 * b.w, b.d);
    else s += C.glue(P([[x1 + 3, Y0 + 3], [x2 - 3, Y0 + 3], [x2 - 3, Y0 + b.d - 3], [x1 + 3, Y0 + b.d - 3]]), b.cx, Y0 + b.d / 2 + 1.2, b.glabel || '풀칠');
    s += C.cutL([x1, Y0 - b.d], [x1, Y0 + b.d]) + C.cutL([x2, Y0 - b.d], [x2, Y0 + b.d]);
    s += C.sc(x1, Y0 - 6, 90) + C.sc(x2, Y0 - 6, 90);
    s += C.mf([x1, Y0], [x2, Y0]) + C.vf([x1, Y0 - b.d], [x2, Y0 - b.d]) + C.vf([x1, Y0 + b.d], [x2, Y0 + b.d]);
    xs.push([x1, x2]);
  });
  xs.sort(function (a, b) { return a[0] - b[0]; });
  var x = 0;
  xs.forEach(function (r) { if (r[0] > x) s += C.vf([x, Y0], [r[0], Y0]); x = r[1]; });
  if (x < 210) s += C.vf([x, Y0], [210, Y0]);
  if (o.extra) s += o.extra;
  return s;
}
/* 뒷벽 꾸밈: 큰 글자 + 받는 사람 줄 + 눈 결정 */
function wall(o) {
  o = o || {};
  var ts = (o.ts || 15) * .82, txt = o.text || '메리 크리스마스', bw = txt.length * ts * .98 + 16;
  var s = C.banner(105, (o.ty || 40) - ts * .35, bw, ts * 1.55, txt, ts);
  (o.flakes || [[22, 22, 6], [188, 24, 7], [30, 86, 5], [182, 80, 6]]).forEach(function (f) { s += C.flakeIcon(f[0], f[1], f[2]); });
  if (o.lights) {
    s += '<path class="k-art" fill="none" d="M6 24Q57 42 105 26T204 22"/>';
    for (var i = 0; i < 9; i++) { var x = 14 + i * 22.5, t = x < 105 ? (x - 6) / 99 : (x - 105) / 99,
        yy = x < 105 ? (1 - t) * (1 - t) * 24 + 2 * (1 - t) * t * 42 + t * t * 26 : (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * 10 + t * t * 22;
      s += C.bulb(x, yy - .5, ['red', 'gold', 'blue', 'pink', 'purple', 'orange'][i % 6]); }
  }
  (o.holly || []).forEach(function (h) { s += C.holly(h[0], h[1], h[2] || 1, h[3] || 0); });
  (o.hang || []).forEach(function (h) { s += C.hang(h[0], 12, h[1], h[2] || 4, h[3] || 'red'); });
  (o.stars || []).forEach(function (f) { s += C.star(f[0], f[1], f[2], { fill: 'gold', sparkle: f[3] }); });
  return s;
}
/* 바닥: 하고 싶은 말 줄 */
function floor(y0, n, from) {
  var s = '';
  for (var i = 0; i < n; i++) s += C.wline(20, y0 + 10 + i * 10, 170);

  return s;
}

/* ── 완성 모습: 비스듬히 본 카드 ── */
function prev(o) {
  return C.withColor(function () {
    var s = '<rect width="200" height="150" fill="#EAF2FB"/>';
    var M = function (x, h, z) { return [40 + x * .62 - z * .25, 104 - h * .62 + z * .28]; };
    var q = function (pts, fill) { return '<path d="' + P(pts) + '" fill="' + fill + '" stroke="#8C7B6A" stroke-width=".5" stroke-linejoin="round"/>'; };
    s += q([M(0, 148.5, 0), M(210, 148.5, 0), M(210, 0, 0), M(0, 0, 0)], C.PAL.wall);
    s += q([M(0, 0, 0), M(210, 0, 0), M(210, 0, 148.5), M(0, 0, 148.5)], C.PAL.floor);
    s += '<g transform="translate(40 ' + (104 - .62 * Y0) + ') scale(.62)">' + (o.wallArt || '') + '</g>';
    s += '<g transform="matrix(.62 0 -.25 .28 ' + (40 + .25 * Y0) + ' ' + (104 - .28 * Y0) + ')">' + (o.floorArt || '') + '</g>';
    o.boxes.slice().sort(function (a, b) { return a.d - b.d; }).forEach(function (b) {
      var x1 = b.cx - b.w, x2 = b.cx + b.w;
      s += q([M(x1, b.d, 0), M(x2, b.d, 0), M(x2, 0, 0), M(x1, 0, 0)], '#D9CCBD');
      s += q([M(x1, b.d, 0), M(x2, b.d, 0), M(x2, b.d, b.d), M(x1, b.d, b.d)], '#F7EFE4');
      s += q([M(x1, b.d, b.d), M(x2, b.d, b.d), M(x2, 0, b.d), M(x1, 0, b.d)], '#FFFDF9');
      s += '<g transform="translate(' + (40 - .25 * b.d) + ' ' + (104 - .62 * (Y0 + b.d) + .28 * b.d) + ') scale(.62)">' + b.art(x1, Y0, 2 * b.w, b.d) + '</g>';
    });
    return C.prev(s + (o.over || ''));
  });
}

/* ── 앞면에 들어가는 그림들 (x0,y0 = 앞면 왼쪽 위, W×H) ── */
function faceTree(n, deco, garland, star) {
  return function (x0, y0, W, H) {
    var cx = x0 + W / 2, s = C.tree(cx, y0 + H - 2, W - 10, H - (star ? 12 : 5), { n: n, deco: deco, garland: garland, trunkH: H * .12 });
    if (star) s += C.star(cx, y0 + 8, 6.5);
    return s;
  };
}
function faceGift(c1, c2) { return function (x0, y0, W, H) { return C.gift(x0 + W * .12, y0 + H * .3, W * .76, H * .68, c1, c2); }; }

/* ── 조각 ── */
function pTree(cx, by, w, h, n, deco, label, nn) {
  return C.tree(cx, by, w, h, { n: n, deco: deco, cut: true, trunkH: h * .13 }) + C.num(cx - w / 2 + 2, by - h + 6, nn) + C.T(cx, by + 6, label, 3.4, 'middle', 700, 'k-soft');
}
function pStar(cx, cy, R, nn, label, fold) {
  var s = C.star(cx, cy, R, { cut: true });
  if (fold) {
    var o = C.starPts(cx, cy, R, R * .45, 5);
    o.forEach(function (p, i) { s += i % 2 ? C.mf([cx, cy], p) : C.vf([cx, cy], p); });
  }
  return s + C.num(cx - R - 3, cy - R + 3, nn) + (label ? C.T(cx, cy + R + 6, label, 3.2, 'middle', 700, 'k-soft') : '');
}
function pOrn(x, y, n, r, nn) {
  var s = '', cols = ['red', 'gold', 'blue', 'pink', 'purple', 'orange'];
  for (var i = 0; i < n; i++) { var cx = x + i * (2 * r + 6); s += C.ball(cx, y, r, cols[i % 6]) + C.cut(C.circ(cx, y - r * .18, r * 1.2 + .8)); }
  return s + C.num(x - r - 5, y - r, nn);
}
function pGift(x, y, w, h, c1, c2, nn, lid) {
  var s = C.gift(x, y, w, h, c1, c2, !lid);
  if (lid) {
    /* 뚜껑 따로: 몸통 + 뚜껑(위 띠만 풀칠) */
    s = C.art(P([[x, y + h * .22], [x + w, y + h * .22], [x + w, y + h], [x, y + h]]), F(c1)) + C.art(P([[x + w * .42, y + h * .22], [x + w * .58, y + h * .22], [x + w * .58, y + h], [x + w * .42, y + h]]), F(c2));
    s += C.cut(P([[x, y + h * .22], [x + w, y + h * .22], [x + w, y + h], [x, y + h]]));
    var lx = x + w + 10, ly = y + h * .1;
    s += C.art(P([[lx, ly], [lx + w * 1.12, ly], [lx + w * 1.12, ly + h * .3], [lx, ly + h * .3]]), F(c1)) + C.art(P([[lx + w * .48, ly], [lx + w * .64, ly], [lx + w * .64, ly + h * .3], [lx + w * .48, ly + h * .3]]), F(c2));
    s += C.cut(P([[lx, ly], [lx + w * 1.12, ly], [lx + w * 1.12, ly + h * .3], [lx, ly + h * .3]])) + C.glue(P([[lx + 1, ly + 1], [lx + w * 1.12 - 1, ly + 1], [lx + w * 1.12 - 1, ly + 4], [lx + 1, ly + 4]]));
    s += C.T(lx + w * .56, ly + h * .3 + 5, '뚜껑(윗부분만 풀칠)', 2.8, 'middle', 400, 'k-soft');
  }
  return s + C.num(x - 5, y, nn);
}
/* 겹 트리 조각(층마다 따로) — 가위집 표시 fr */
function pTiers(x, y, W, H, n, fr, nn) {
  /* 완성 트리(W×H)를 층으로 나눈 조각 — 둥근 층을 한 줄에 늘어놓음, 여유 있게 오리는 선 */
  var D = C.treeDims(0, H, W, H, n, H * .13), s = '', px = x + 4, cols = ['tree', 'tree2', 'tree3'], T = [];
  for (var i = 0; i < n; i++) { var t = D.T[i]; T.push({ hw: t.hw, hh: t.yb - t.ya }); }
  var mh = Math.max.apply(null, T.map(function (t) { return t.hh; })), yb = y + mh + 2;
  for (i = n - 1; i >= 0; i--) {
    if (px + 2 * T[i].hw + 4 > 206) { px = x + 4; yb += mh + 20; }
    var cx = px + T[i].hw, tt = { ya: yb - T[i].hh, yb: yb, hw: T[i].hw }, pts = C.tierPts(cx, tt);
    s += '<path class="k-art k-bold" d="' + P(pts) + '" fill="' + F(cols[i % 3]) + '"/>' + C.cut(P(C.sticker(cx, [pts])));
    if (fr) { var nb = Math.max(3, Math.round(T[i].hw / 6.5)), bw = 2 * T[i].hw / nb;
      for (var k = 1; k < nb; k++) { var fx = cx + T[i].hw - bw * k; s += C.cutL([fx, yb + 2.2], [fx, yb - Math.min(6, T[i].hh * .28)]); } }
    s += C.T(cx, yb + 11, (i + 1) + '층', 3.2, 'middle', 700, 'k-soft');
    px += 2 * T[i].hw + 9;
  }
  if (px + D.pw + 4 > 206) { px = x + 4; yb += mh + 20; }
  /* 줄기 + 화분 한 조각 */
  var pcx = px + D.pw / 2, D2 = C.treeDims(pcx, yb, W, H, n, H * .13);
  var pot = '<path class="k-art" fill="' + F('trunk') + '" d="' + P([[pcx - D.tw / 2, yb - D.th], [pcx + D.tw / 2, yb - D.th], [pcx + D.tw / 2, yb - D.th * .5], [pcx - D.tw / 2, yb - D.th * .5]]) + '"/>' +
    '<rect class="k-art" x="' + (pcx - D.pw / 2) + '" y="' + (yb - D.th * .7) + '" width="' + D.pw + '" height="' + (D.th * .2) + '" rx="1" fill="' + F('red') + '"/>' +
    '<path class="k-art" fill="' + F('red') + '" d="' + P([[pcx - D.pw * .46, yb - D.th * .5], [pcx + D.pw * .46, yb - D.th * .5], [pcx + D.pw * .4, yb], [pcx - D.pw * .4, yb]]) + '"/>';
  s += pot + '<rect class="k-cut" x="' + (pcx - D.pw / 2 - 2.2) + '" y="' + (yb - D.th - 2.2) + '" width="' + (D.pw + 4.4) + '" height="' + (D.th + 4.4) + '" rx="2.5"/>';
  s += C.T(pcx, yb + 8, '화분', 3.2, 'middle', 700, 'k-soft');
  return s + C.num(x, y + 2, nn);
}
/* 카드 겉표지(바깥 아래 반에 붙임) */
function pCover(x, y, w, h, nn, rich) {
  var s = C.art(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), F('sky'));
  s += C.art('M' + x + ' ' + (y + h * .72) + 'Q' + (x + w * .3) + ' ' + (y + h * .6) + ' ' + (x + w * .55) + ' ' + (y + h * .7) + 'T' + (x + w) + ' ' + (y + h * .66) + 'V' + (y + h) + 'H' + x + 'Z', F('snow'));
  s += C.tree(x + w * .28, y + h * .82, w * .26, h * .6, { n: 3, deco: rich ? 9 : 0, garland: rich });
  s += C.star(x + w * .28, y + h * .22, 5);
  s += C.snowman(x + w * .74, y + h * .86, h * .45);
  s += C.OT(x + w * .62, y + h * .2, 'Merry Christmas', rich ? 9 : 10);
  for (var i = 0; i < 7; i++) s += C.flakeIcon(x + 10 + i * (w - 20) / 6, y + h * (i % 2 ? .34 : .44), 2.6);
  s += C.cut(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]));
  return s + C.num(x - 4, y - 1, nn) + C.T(x + w / 2, y + h + 6, '카드 겉표지 — 카드를 닫았을 때 앞쪽(아래 반 바깥)에 붙여요', 3.2, 'middle', 700, 'k-soft');
}
/* 창문(쌍여닫이 문: 위·아래·가운데를 칼로 자르고 양옆을 접어 염) */
function window2(x, y, w, h) {
  var s = C.art(P([[x - 3, y - 3], [x + w + 3, y - 3], [x + w + 3, y + h + 3], [x - 3, y + h + 3]]), F('brown'));
  s += C.art(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), F('cream'));
  s += C.art(C.circ(x + w * .3, y + h / 2, .9), '#222') + C.art(C.circ(x + w * .7, y + h / 2, .9), '#222');
  s += C.cutL([x, y], [x + w, y]) + C.cutL([x, y + h], [x + w, y + h]) + C.cutL([x + w / 2, y], [x + w / 2, y + h]);
  s += C.vf([x, y], [x, y + h]) + C.vf([x + w, y], [x + w, y + h]);
  return s;
}
function pBehind(x, y, w, h, nn) {
  var s = C.art(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), F('navy'));
  s += C.art(C.circ(x + w * .7, y + h * .3, h * .14), F('cream'));
  for (var i = 0; i < 5; i++) s += C.star(x + 6 + i * (w - 12) / 4, y + h * (i % 2 ? .62 : .5), 2.2, { fill: 'gold' });
  s += C.cut(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]));
  return s + C.num(x - 4, y, nn) + C.T(x + w / 2, y + h + 5, '창문 뒤 밤하늘(카드 바깥 뒤쪽에 붙여요)', 3, 'middle', 700, 'k-soft');
}

var NAME = '트리 팝업 카드';
var L = {};

/* 1학년: 색칠 + 반 접기 + 짧은 선 2개 자르기. 트리는 앞면에 인쇄 */
L[1] = function () {
  var boxes = [{ cx: 105, w: 44, d: 64, print: true, art: faceTree(3, 6, false, true) }];
  var Wf = function () { return wall({ ts: 17, ty: 60, toY: 78, lights: true, flakes: [[24, 98, 6], [186, 98, 7]], stars: [[40, 118, 5, 1], [170, 118, 5, 1]], holly: [[26, 136, 1.2, -10], [184, 136, 1.2, 10]] }); }, W = Wf();
  return {
    time: '40분', does: ['색칠', '반 접기', '선 2개 자르기'],
    mats: ['색연필이나 사인펜', '가위'],
    steps: ['트리와 글자, 별에 색칠해요.', '가운데 파란 점선을 따라 그림이 안쪽으로 오게 반으로 접어요.', '접은 채로 굵은 선 2개를 접힌 쪽부터 선 끝까지 잘라요(선생님과 함께).',
      '자른 두 선 사이를 반대쪽으로 접어 안으로 밀어 넣고 꾹 눌러요.', '카드를 펴면 트리가 튀어나와요! 하고 싶은 말을 써요.'],
    tip: '자르는 선은 6cm 정도로 짧아요. 선 끝에서 멈춰요.',
    pages: [C.sheet({ title: NAME, grade: 1, legend: ['cut', 'vf', 'mf'], body: card({ boxes: boxes, wall: W, floor: floor(226, 4) }) })],
    done: prev({ boxes: boxes, wallArt: C.withColor(Wf) })
  };
};
/* 2학년: 색칠 + 트리·별 오려 붙이기(큰 조각 2개) */
L[2] = function () {
  var art = function (x0, y0, W, H) { return C.tree(x0 + W / 2, y0 + H - 2, W - 8, H - 12, { n: 3, deco: 7 }) + C.star(x0 + W / 2, y0 + 8, 7); };
  var boxes = [{ cx: 105, w: 42, d: 62, art: art, glabel: '① 트리 붙이는 곳' }];
  var Wf = function () { return wall({ ts: 16, ty: 58, toY: 78, lights: true, flakes: [[24, 98, 6], [186, 98, 7]], stars: [[34, 118, 5, 1], [176, 118, 5, 1]], holly: [[26, 138, 1.2, -10], [184, 138, 1.2, 10]] }); }, W = Wf();
  var pieces = pTree(70, 120, 76, 50, 3, 7, '① 트리', '1') + pStar(150, 80, 7, '2', '② 별') +
    C.T(105, 140, '선 밖으로 조금 남기고 오려도 괜찮아요', 3.6, 'middle', 700, 'k-soft') + pCover(15, 156, 180, 110, '3', false);
  return {
    time: '40분', does: ['색칠', '반 접기', '자르기', '붙이기'],
    mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드와 조각에 색칠해요.', '①트리와 ②별을 굵은 선을 따라 오려요.', '카드를 그림이 안쪽으로 오게 반으로 접고, 굵은 선 2개를 접힌 쪽부터 잘라요.',
      '자른 사이를 반대쪽으로 접어 넣어 상자를 만들어요.', '상자 앞면 빗금에 트리를, 트리 꼭대기에 별을 붙여요.', '③겉표지를 색칠해 카드를 닫았을 때 앞쪽(아래 반 바깥)에 붙여요.', '하고 싶은 말을 써요.'],
    tip: '트리는 상자 앞면보다 작아서, 카드를 닫아도 밖으로 나오지 않아요.',
    pages: [C.sheet({ title: NAME, grade: 2, part: '카드', legend: ['cut', 'vf', 'mf', 'glue'], body: card({ boxes: boxes, wall: W, floor: floor(222, 4) }) }),
      C.sheet({ title: NAME, grade: 2, part: '조각', legend: ['cut'], body: pieces })],
    done: prev({ boxes: boxes, wallArt: C.withColor(Wf) })
  };
};
/* 3학년: 상자 2개 + 조각 4종(트리·별·장식 6개·선물) + 겉표지 */
L[3] = function () {
  var tArt = function (x0, y0, W, H) { return C.tree(x0 + W / 2, y0 + H - 2, W - 6, H - 12, { n: 3, deco: 6 }) + C.star(x0 + W / 2, y0 + 8, 6.5); };
  var boxes = [{ cx: 78, w: 37, d: 64, art: tArt, glabel: '① 트리' }, { cx: 158, w: 20, d: 32, art: faceGift('red', 'gold'), glabel: '③ 선물' }];
  var Wf = function () { return wall({ ts: 15, ty: 38, toY: 62, flakes: [[190, 74, 5], [140, 86, 6]], hang: [[16, 20, 4, 'red'], [196, 26, 4, 'blue']], holly: [[150, 108, 1.1, 0]] }); }, W = Wf();
  var pieces = pTree(55, 95, 66, 52, 3, 0, '① 트리(장식은 ④를 붙여요)', '1') + pStar(130, 60, 6.5, '2', '② 별') +
    pGift(150, 70, 32, 24, 'red', 'gold', '3') + pOrn(110, 128, 6, 3.4, '4') + C.T(140, 138, '④ 둥근 장식 6개', 3.2, 'middle', 700, 'k-soft');
  return {
    time: '80분(2차시)', does: ['색칠', '반 접기', '자르기 4번', '조각 오려 붙이기', '겉표지'],
    mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드·조각·겉표지에 색칠해요.', '조각 ①~④와 겉표지 ⑤를 오려요.', '카드를 그림이 안쪽으로 오게 반으로 접고, 굵은 선 4개를 접힌 쪽부터 잘라요.',
      '자른 사이를 반대쪽으로 접어 넣어 상자 2개를 만들어요.', '큰 상자 앞면에 ①트리, 작은 상자 앞면에 ③선물을 붙여요.', '트리에 ④장식과 ②별을 붙여요.',
      '카드를 닫고 바깥 아래쪽에 ⑤겉표지를 붙인 뒤 편지를 써요.'],
    tip: '상자 2개는 높이가 달라요. 키 큰 상자가 트리 자리예요.',
    pages: [C.sheet({ title: NAME, grade: 3, part: '카드', legend: ['cut', 'vf', 'mf', 'glue'], body: card({ boxes: boxes, wall: W, floor: floor(222, 4) }) }),
      C.sheet({ title: NAME, grade: 3, part: '조각', legend: ['cut'], body: pieces + pCover(15, 160, 180, 112, '5', false) })],
    done: prev({ boxes: boxes, wallArt: C.withColor(Wf) })
  };
};
/* 4학년: 상자 3개 + 층마다 따로 오린 트리(겹쳐 붙여 살짝 입체) + 선물 2 + 장식 + 겉표지 */
L[4] = function () {
  var tArt = function (x0, y0, W, H) { return C.tree(x0 + W / 2, y0 + H - 2, W - 4, H - 10, { n: 3, deco: 8, garland: true }) + C.star(x0 + W / 2, y0 + 7, 6); };
  var boxes = [{ cx: 105, w: 35, d: 66, art: tArt, glabel: '① 트리' }, { cx: 45, w: 17, d: 30, art: faceGift('blue', 'red'), glabel: '④' }, { cx: 165, w: 17, d: 26, art: faceGift('purple', 'gold'), glabel: '⑤' }];
  var Wf = function () { return wall({ ts: 15, ty: 36, toY: 58, flakes: [[20, 94, 5], [190, 98, 5]], hang: [[16, 20, 4, 'red'], [196, 26, 4, 'gold']] }); }, W = Wf();
  var pieces = pTiers(16, 16, 66, 60, 3, 0, '1') + C.T(105, 88, '① 트리: 1층부터 차례로 겹쳐 붙여요(위층은 아래 끝만 풀칠)', 3.2, 'middle', 700, 'k-soft') +
    pStar(30, 112, 6, '2', '② 별') + pOrn(52, 112, 8, 3, '3') + C.T(100, 122, '③ 장식 8개', 3.2, 'middle', 700, 'k-soft') +
    pGift(126, 128, 26, 22, 'blue', 'red', '4') + pGift(170, 130, 24, 20, 'purple', 'gold', '5');
  return {
    time: '80분(2차시)', does: ['색칠', '자르기 6번', '층 겹쳐 붙이기', '조각 5종', '겉표지'],
    mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드·조각·겉표지에 색칠해요.', '조각 ①~⑤와 겉표지 ⑥을 오려요.', '카드를 반으로 접고 굵은 선 6개를 잘라, 상자 3개를 만들어요.',
      '가운데 상자 앞면에 트리 줄기와 3층, 2층, 1층 순서로 겹쳐 붙여요. 위층은 아래 끝만 풀칠하고 살짝 들어 올려요.',
      '양쪽 상자에 ④⑤선물, 트리에 ③장식과 ②별을 붙여요.', '카드 바깥 아래쪽에 ⑥겉표지를 붙이고 편지를 써요.'],
    tip: '층의 아래 끝을 손가락으로 살짝 앞으로 구부리면 더 입체로 보여요.',
    pages: [C.sheet({ title: NAME, grade: 4, part: '카드', legend: ['cut', 'vf', 'mf', 'glue'], body: card({ boxes: boxes, wall: W, floor: floor(226, 3) }) }),
      C.sheet({ title: NAME, grade: 4, part: '조각', legend: ['cut'], body: pieces + pCover(15, 170, 180, 104, '6', true) })],
    done: prev({ boxes: boxes, wallArt: C.withColor(Wf) })
  };
};
/* 5학년: + 가위집 낸 층, 접어서 세우는 입체 별, 열리는 선물 뚜껑, 여러 재료 */
L[5] = function () {
  var tArt = function (x0, y0, W, H) { return C.tree(x0 + W / 2, y0 + H - 2, W - 2, H - 10, { n: 3, deco: 10, garland: true }) + C.star(x0 + W / 2, y0 + 7, 6.5); };
  var boxes = [{ cx: 105, w: 36, d: 68, art: tArt, glabel: '① 트리' }, { cx: 44, w: 17, d: 32, art: faceGift('red', 'gold'), glabel: '④' }, { cx: 166, w: 17, d: 26, art: faceGift('blue', 'gold'), glabel: '⑤' }];
  var Wf = function () { return wall({ ts: 14, ty: 34, toY: 56, flakes: [[24, 96, 5], [186, 98, 5]], hang: [[14, 18, 4, 'red'], [32, 10, 3, 'gold'], [178, 10, 3, 'blue'], [196, 18, 4, 'pink']] }); }, W = Wf();
  var pieces = pTiers(16, 16, 68, 58, 3, 9, '1') + C.T(105, 90, '① 트리: 아래쪽 짧은 선은 가위집(바늘잎), 1층부터 겹쳐 붙여요', 3.2, 'middle', 700, 'k-soft') +
    pStar(30, 112, 8, '2', '② 입체 별', true) +
    pGift(54, 104, 26, 22, 'red', 'gold', '4', true) + pGift(54, 140, 26, 18, 'blue', 'gold', '5', true);
  return {
    time: '80~120분', does: ['색칠', '가위집 내기', '접어 입체 별', '열리는 뚜껑', '여러 재료'],
    mats: ['색연필', '가위', '풀', '솜(눈)', '반짝이 풀', '얇은 리본 끈', '스팽글이나 폼 스티커'],
    steps: ['카드·조각·겉표지에 색칠해요.', '조각을 오리고, 트리 층 아래의 짧은 선에 가위집을 내요(선 끝에서 멈춰요).',
      '②별은 파란 점선은 앞으로, 빨간 점·선은 뒤로 접어 가운데가 솟은 입체 별을 만들어요.', '카드를 반으로 접고 굵은 선 6개를 잘라 상자 3개를 만들어요.',
      '트리 줄기와 층을 겹쳐 붙이고 가위집 낸 잎을 살짝 앞으로 구부려요. 꼭대기에 입체 별을 붙여요.', '선물 몸통을 붙이고 뚜껑은 윗부분만 풀칠해 열리게 해요. 뚜껑 안에 작은 비밀 글을 써요.',
      '스팽글은 장식, 리본은 선물, 반짝이 풀은 별, 솜은 바닥 눈으로 붙여요.', '카드 바깥 아래쪽에 ⑥겉표지를 붙이고 편지를 써요.'],
    tip: '솜과 스팽글은 조금만! 너무 두꺼우면 카드가 잘 닫히지 않아요.',
    pages: [C.sheet({ title: NAME, grade: 5, part: '카드', legend: ['cut', 'vf', 'mf', 'glue'], body: card({ boxes: boxes, wall: W, floor: floor(228, 3) }) }),
      C.sheet({ title: NAME, grade: 5, part: '조각', legend: ['cut', 'vf', 'mf', 'glue'], body: pieces + C.T(150, 112, '열리는 선물: 몸통은 상자 앞면에,', 3, 'middle', 400, 'k-soft') + C.T(150, 117, '뚜껑은 몸통 위에 겹쳐 윗부분만 풀칠', 3, 'middle', 400, 'k-soft') + pCover(15, 172, 180, 102, '6', true) })],
    done: prev({ boxes: boxes, wallArt: C.withColor(Wf), over: '<g fill="#fff" opacity=".9"><circle cx="48" cy="140" r="3"/><circle cx="56" cy="142" r="2.4"/><circle cx="120" cy="140" r="2.8"/><circle cx="130" cy="138" r="2.2"/></g>' })
  };
};
/* 6학년: + 창문 쌍여닫이(칼집, 선생님) + 창문 뒤 밤하늘 + 털실 줄 장식·단추 */
L[6] = function () {
  var tArt = function (x0, y0, W, H) { return C.tree(x0 + W / 2, y0 + H - 2, W - 2, H - 10, { n: 4, deco: 12, garland: true }) + C.star(x0 + W / 2, y0 + 7, 6.5); };
  var boxes = [{ cx: 105, w: 36, d: 70, art: tArt, glabel: '① 트리' }, { cx: 44, w: 17, d: 32, art: faceGift('red', 'gold'), glabel: '④' }, { cx: 166, w: 17, d: 26, art: faceGift('purple', 'gold'), glabel: '⑤' }];
  var Wf = function () { return wall({ ts: 13, ty: 26, toY: 40, flakes: [[100, 46, 4]], stars: [], holly: [[37, 50.5, .8, 0], [173, 56.5, .8, 0]] }) +
    window2(20, 52, 34, 22) + window2(156, 58, 34, 22) + C.T(37, 82, '창문(칼집·선생님)', 2.8, 'middle', 400, 'k-soft') + C.T(173, 88, '창문(칼집·선생님)', 2.8, 'middle', 400, 'k-soft'); }, W = Wf();
  var pieces = pTiers(14, 14, 70, 60, 4, 8, '1') + C.T(105, 90, '① 트리: 가위집을 내고 1층부터 겹쳐 붙여요', 3.2, 'middle', 700, 'k-soft') +
    pStar(28, 110, 8, '2', '② 입체 별', true) +
    pGift(50, 102, 26, 22, 'red', 'gold', '4', true) + pGift(50, 136, 26, 18, 'purple', 'gold', '5', true) +
    pBehind(130, 100, 50, 30, '6') + pBehind(130, 142, 50, 30, '7');
  return {
    time: '120분(3차시)', does: ['색칠', '가위집', '입체 별', '칼집 창문', '털실·단추·스팽글'],
    mats: ['색연필', '가위', '풀', '커터 칼과 고무판(선생님)', '털실', '작은 단추', '스팽글', '솜', '반짝이 풀'],
    steps: ['카드와 조각에 색칠해요.', '창문은 선생님이 칼로 위·아래·가운데 선을 잘라 주어요. 양옆 점선을 앞으로 접어 문을 열어요.',
      '⑥⑦밤하늘 조각을 카드 바깥 뒤쪽, 창문 자리에 붙여요.', '조각을 오리고 층에 가위집을 내요. ②별은 점선대로 접어 입체 별을 만들어요.',
      '카드를 반으로 접고 굵은 선 6개를 잘라 상자 3개를 만들어요.', '트리 줄기와 4개 층을 겹쳐 붙이고, 열리는 선물과 별을 붙여요.',
      '털실로 트리에 줄 장식을 두르고(양 끝만 풀칠), 단추·스팽글로 장식을 달아요.', '바닥에 솜 눈을 조금 붙이고, 카드 바깥 아래쪽에 ⑧겉표지를 붙인 뒤 편지를 써요.'],
    tip: '털실은 트리 앞면 안쪽에만! 상자 밖으로 나가면 카드를 닫을 때 걸려요.',
    pages: [C.sheet({ title: NAME, grade: 6, part: '카드', legend: ['cut', 'vf', 'mf', 'glue'], body: card({ boxes: boxes, wall: W, floor: floor(228, 3) }) }),
      C.sheet({ title: NAME, grade: 6, part: '조각', legend: ['cut', 'vf', 'mf', 'glue'], body: pieces + pCover(15, 192, 180, 82, '8', true) })],
    done: prev({ boxes: boxes, wallArt: C.withColor(Wf) })
  };
};

C.add({ month: 12, id: 'treepop', name: NAME, kind: '살짝 입체', ico: '🎄', sum: '펼치면 트리가 튀어나오는 카드', L: L });
})();
