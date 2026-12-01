/* 계절·행사 만들기 — 도안 그리기 도구 (2026-12-01)
   단위는 mm. 도안 한 쪽 = A4 세로(210×297) SVG.
   선 약속: 자르는 선 = 굵은 검은 실선(✂), 골짜기 접기 = 파란 점선(앞으로), 산 접기 = 빨간 점·선(뒤로), 풀칠 = 빗금, 펀치 = 점선 동그라미.
   그림 선(색칠 선)은 가늘게 — 자르는 선과 굵기로 구별. */
(function () {
'use strict';
var CR = window.CR = window.CR || { designs: [], mode: 'bw' };
CR.add = function (d) { CR.designs.push(d); };

var PAL = { tree: '#3C8D5F', tree2: '#2E744F', tree3: '#5AAE79', trunk: '#8B5E3C', star: '#F4BF4A', red: '#D94A3F', red2: '#A9342D', blue: '#4A86C8',
  gold: '#F3BE4B', snow: '#FFFFFF', sky: '#DCEBF8', pink: '#EE95AE', purple: '#8E6CC4', orange: '#F29A4A', skin: '#F6D7B8',
  gray: '#C9CFD6', brown: '#A0703F', mint: '#9ED8C0', cream: '#FFF3D6', navy: '#2B4774', ice: '#C7E3F7', wall: '#FFF8EF', floor: '#F1E2CC' };
CR.PAL = PAL;
var f1 = function (n) { return Math.round(n * 100) / 100; };
CR.r = f1;
/* 색: 색깔판이면 팔레트 색, 흑백판이면 흰색(색칠용) */
var F = CR.F = function (k) { return CR.mode === 'color' ? (PAL[k] || k) : '#fff'; };
var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
CR.esc = esc;

/* ── 점·경로 ── */
var P = CR.P = function (pts, close) {
  return pts.map(function (p, i) { return (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1]); }).join('') + (close === false ? '' : 'Z');
};
CR.rot = function (p, a, c) { c = c || [0, 0]; var s = Math.sin(a), k = Math.cos(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k]; };
CR.circ = function (cx, cy, r) { return 'M' + f1(cx - r) + ' ' + f1(cy) + 'a' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(2 * r) + ' 0a' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(-2 * r) + ' 0Z'; };
/* 별 꼭짓점 */
CR.starPts = function (cx, cy, R, r, n, a0) {
  n = n || 5; a0 = a0 == null ? -Math.PI / 2 : a0; var o = [];
  for (var i = 0; i < 2 * n; i++) { var a = a0 + i * Math.PI / n, rr = i % 2 ? r : R; o.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
  return o;
};
/* 부채꼴(원뿔 전개도): 꼭짓점 c, 반지름 R, 각도 a0~a1 */
CR.arcPts = function (cx, cy, R, a0, a1, n) { var o = []; n = n || 48; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; o.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } return o; };

/* ── 선 종류 ── */
CR.cut = function (d) { return '<path class="k-cut" d="' + d + '"/>'; };
CR.cutL = function (a, b) { return CR.cut(P([a, b], false)); };
CR.art = function (d, fill, cls) { return '<path class="k-art' + (cls ? ' ' + cls : '') + '" d="' + d + '" fill="' + (fill || 'none') + '"/>'; };
CR.thin = function (d) { return '<path class="k-thin" d="' + d + '"/>'; };
CR.vf = function (a, b) { return '<path class="k-vf" d="' + P([a, b], false) + '"/>'; };
CR.mf = function (a, b) { return '<path class="k-mf" d="' + P([a, b], false) + '"/>'; };
CR.glue = function (d, lx, ly, txt) {
  return '<path class="k-glue" d="' + d + '"/>' + (lx != null ? CR.T(lx, ly, txt || '풀', 3.2, 'middle', 700, 'k-gl') : '');
};
CR.punch = function (cx, cy) { return '<circle class="k-punch" cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="3"/><path class="k-thin" d="' + P([[cx - 1.2, cy], [cx + 1.2, cy]], false) + P([[cx, cy - 1.2], [cx, cy + 1.2]], false) + '"/>'; };
CR.T = function (x, y, s, size, anchor, weight, cls, fill) {
  return '<text class="k-t' + (cls ? ' ' + cls : '') + '" x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (size || 4) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') +
    (weight ? ' font-weight="' + weight + '"' : '') + (fill ? ' fill="' + fill + '"' : '') + '>' + esc(s) + '</text>';
};
/* 색칠하는 굵은 글자(속이 흰 글자) */
CR.OT = function (x, y, s, size, fill) {
  return '<text class="k-ot" x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + size + '" text-anchor="middle" fill="' + (fill || '#fff') + '">' + esc(s) + '</text>';
};
/* 가위 표시 — 자르는 선 시작에 */
CR.sc = function (x, y, ang) {
  return '<g class="k-sc" transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(ang || 0) + ') scale(.9)">' +
    '<circle cx="-3.4" cy="-1.6" r="1.25"/><circle cx="-3.4" cy="1.6" r="1.25"/><path d="M-2.3 -1 L2.6 1.5M-2.3 1 L2.6 -1.5"/></g>';
};
/* 조각 번호 */
CR.num = function (x, y, n) { return '<g class="k-num"><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="3.1"/>' + CR.T(x, y + 1.2, n, 3.4, 'middle', 700) + '</g>'; };
/* 쓰는 줄 */
CR.wline = function (x, y, w) { return '<path class="k-wl" d="' + P([[x, y], [x + w, y]], false) + '"/>'; };

/* ── 도안 한 쪽 ── */
var uid = 0;
CR.sheet = function (o) {
  /* o: {title, grade, part, body, legend:[…], noFrame, name:true} */
  uid++;
  var s = '<svg class="cr-sheet" viewBox="0 0 210 297" xmlns="http://www.w3.org/2000/svg" font-family="Pretendard Variable,Pretendard,Apple SD Gothic Neo,Malgun Gothic,sans-serif">' +
    '<defs><pattern id="hatch' + uid + '" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.4" height="2.4" fill="#fff"/><path d="M0 0V2.4" stroke="#9AA3AD" stroke-width=".6"/></pattern></defs>' +
    '<style>.k-glue{fill:url(#hatch' + uid + ')}</style><rect width="210" height="297" fill="#fff"/>';
  s += CR.T(10, 7.5, o.title + (o.part ? ' · ' + o.part : ''), 3.3, null, 700, 'k-hd');
  if (o.name !== false) s += CR.T(o.nameX || 162, 7.5, '이름', 3.3, 'end', 400, 'k-hd') + CR.wline(o.nameX ? o.nameX + 1.5 : 163.5, 8.2, 38);
  s += o.body;
  s += CR.legend(o.legend || ['cut'], o.legendY || 291);
  /* 위·아래 안내 띠(12mm)는 잘라 냄 — 위아래가 같아 팝업 카드의 가운데 접는 선(148.5)이 그대로 한가운데 */
  s += CR.cutL([0, 12], [210, 12]) + CR.cutL([0, 285], [210, 285]) + CR.sc(4, 12, 0) + CR.sc(4, 285, 0);
  s += CR.T(206, 11, '위 띠는 잘라 내요', 2.4, 'end', 400, 'k-lt') + CR.T(206, 288.4, '아래 띠는 잘라 내요', 2.4, 'end', 400, 'k-lt');
  return s + '</svg>';
};
CR.legend = function (keys, y) {
  var L = { cut: ['k-cut', '자르는 선'], vf: ['k-vf', '골짜기 접기(앞으로)'], mf: ['k-mf', '산 접기(뒤로)'], glue: ['k-glue', '풀칠'], punch: ['k-punch', '펀치로 뚫기'], slit: ['k-cut', '칼집(선생님)'] };
  var x = 8, s = '<g class="k-leg">';
  keys.forEach(function (k) {
    var l = L[k]; if (!l) return;
    if (k === 'glue') s += '<rect class="k-glue" x="' + x + '" y="' + (y - 3) + '" width="7" height="3.6" stroke="#9AA3AD" stroke-width=".3"/>';
    else if (k === 'punch') s += '<circle class="k-punch" cx="' + (x + 3) + '" cy="' + (y - 1.2) + '" r="2"/>';
    else s += '<path class="' + l[0] + '" d="M' + x + ' ' + (y - 1.2) + 'h8"/>';
    s += CR.T(x + 9.5, y, l[1], 2.8, null, 400, 'k-lt');
    x += 12 + l[1].length * 2.6;
  });
  return s + '</g>';
};

/* ── 그림 조각 ── */
var cols6 = ['red', 'gold', 'blue', 'pink', 'purple', 'orange'];
/* 겹 트리: 가운데 cx, 밑 by, 폭 w, 높이 h, 층 n, 줄기+화분 높이 th */
CR.treeDims = function (cx, by, w, h, n, th) {
  n = n || 3; th = th == null ? h * 0.14 : th; w = Math.min(w, h * 1.08);
  var top = by - h, body = h - th, T = [];
  for (var i = 0; i < n; i++) {
    var yb = top + body * (i + 1) / n;
    T.push({ hw: w / 2 * (0.42 + 0.58 * (i + 1) / n), yb: yb, ya: i === 0 ? top : top + body * i / n - body / n * 0.55 });
  }
  var tw = th ? Math.max(4, w * 0.1) : 0;
  return { top: top, body: body, th: th, tw: tw, pw: Math.min(w * .42, tw * 2.6), T: T, n: n };
};
/* 층 하나: 바깥으로 살짝 볼록한 옆선 + 아래 물결(구름 모양) */
CR.tierPts = function (cx, t) {
  var h = t.yb - t.ya, hw = t.hw, R = [], k, u;
  for (k = 1; k <= 14; k++) { u = k / 14; R.push([cx + 2 * (1 - u) * u * hw * .6 + u * u * hw, t.ya + 2 * (1 - u) * u * h * .52 + u * u * h]); }
  var nb = Math.max(3, Math.round(hw / 5)), d = Math.min(3.2, h * .14), B = [];
  for (var i = 0; i < nb; i++) {
    var x1 = cx + hw - 2 * hw * i / nb, x2 = cx + hw - 2 * hw * (i + 1) / nb;
    for (k = 1; k <= 6; k++) { u = k / 6; B.push([x1 + (x2 - x1) * u, t.yb + 4 * d * u * (1 - u) * .5 * 2]); }
  }
  var L = R.slice(0, -1).map(function (p) { return [2 * cx - p[0], p[1]]; }).reverse();
  return [[cx, t.ya]].concat(R, B, L);
};
function potPts(cx, by, D) {
  var yb = D.T[D.n - 1].yb, y1 = yb + D.th * .3, y2 = yb + D.th * .5;
  var R = [[cx + D.tw / 2, yb - 1], [cx + D.tw / 2, y1], [cx + D.pw / 2, y1], [cx + D.pw / 2, y2], [cx + D.pw * .4, by]];
  return R.concat(R.map(function (p) { return [2 * cx - p[0], p[1]]; }).reverse());
}
/* 스티커처럼 여유를 두고 오리는 선: 좌우 대칭인 점 무리들의 윤곽을 m만큼 둥글게 넓힘 */
CR.sticker = function (cx, polys, m) {
  m = m || 2.2;
  var st = .4, Y = {}, y0 = 1e9, y1 = -1e9;
  polys.forEach(function (pp) {
    for (var i = 0; i < pp.length; i++) {
      var a = pp[i], b = pp[(i + 1) % pp.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .25));
      for (var k = 0; k <= n; k++) {
        var x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n, key = Math.round(y / st), r = Math.abs(x - cx);
        if (!(key in Y) || Y[key] < r) Y[key] = r; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  });
  var keys = Object.keys(Y).map(Number), R = [], lo = Math.round((y0 - m) / st), hi = Math.round((y1 + m) / st), mk = Math.ceil(m / st);
  for (var q = lo; q <= hi; q++) {
    var best = -1;
    for (var j = q - mk; j <= q + mk; j++) if (j in Y) { var dy = (q - j) * st; if (Math.abs(dy) <= m) best = Math.max(best, Y[j] + Math.sqrt(m * m - dy * dy)); }
    if (best >= 0) R.push([cx + best, q * st]);
  }
  /* 너무 촘촘한 점 줄이기 */
  var S = R.filter(function (p, i) { return i % 2 === 0 || i === R.length - 1; });
  var Lf = S.map(function (p) { return [2 * cx - p[0], p[1]]; }).reverse();
  return S.concat(Lf);
};
CR.treePts = function (cx, by, w, h, n, th, noTrunk) {
  var D = CR.treeDims(cx, by, w, h, n, th), polys = D.T.map(function (t) { return CR.tierPts(cx, t); });
  if (D.th && !noTrunk) polys.push(potPts(cx, by, D));
  return CR.sticker(cx, polys);
};
/* 물결(아래로 볼록) 선: x1→x2, y, 혹 수 n, 깊이 d */
var scallop = CR.scallop = function (x1, x2, y, n, d) {
  var w = (x2 - x1) / n, o = 'M' + f1(x1) + ' ' + f1(y);
  for (var i = 0; i < n; i++) o += 'Q' + f1(x1 + w * (i + .5)) + ' ' + f1(y + d) + ' ' + f1(x1 + w * (i + 1)) + ' ' + f1(y);
  return o;
};
/* 둥근 장식 구슬: 고리 + 뚜껑 + 가운데 지그재그 띠 + 반짝 */
CR.ball = function (x, y, r, c) {
  var s = CR.art(CR.circ(x, y, r), F(c));
  if (r >= 2.4) { var z = 'M' + f1(x - r * .96) + ' ' + f1(y); for (var i = 1; i <= 6; i++) z += 'L' + f1(x - r * .96 + r * 1.92 * i / 6) + ' ' + f1(y + (i % 2 ? -r * .22 : 0)); s += '<path class="k-thin" d="' + z + '"/>'; }
  s += CR.art(P([[x - r * .32, y - r - r * .32], [x + r * .32, y - r - r * .32], [x + r * .32, y - r * .9], [x - r * .32, y - r * .9]]), F('gold'));
  s += '<path class="k-thin" d="M' + f1(x - r * .58) + ' ' + f1(y - r * .2) + 'A' + f1(r * .6) + ' ' + f1(r * .6) + ' 0 0 1 ' + f1(x - r * .12) + ' ' + f1(y - r * .64) + '"/>';
  return s;
};
/* 트리 그림(색칠 선 포함). opt: {n, trunkH, deco:장식 수, garland, cut:여유 있게 오리는 선} */
CR.tree = function (cx, by, w, h, opt) {
  opt = opt || {};
  var D = CR.treeDims(cx, by, w, h, opt.n, opt.trunkH), s = '';
  if (D.th) {
    var yb = D.T[D.n - 1].yb, y1 = yb + D.th * .3, y2 = yb + D.th * .5;
    s += CR.art(P([[cx - D.tw / 2, yb - 1], [cx + D.tw / 2, yb - 1], [cx + D.tw / 2, y1], [cx - D.tw / 2, y1]]), F('trunk'));
    s += '<path class="k-art" fill="' + F('red') + '" d="M' + f1(cx - D.pw * .46) + ' ' + f1(y2) + 'H' + f1(cx + D.pw * .46) + 'L' + f1(cx + D.pw * .4) + ' ' + f1(by - .8) + 'Q' + f1(cx + D.pw * .39) + ' ' + f1(by) + ' ' + f1(cx + D.pw * .32) + ' ' + f1(by) + 'H' + f1(cx - D.pw * .32) + 'Q' + f1(cx - D.pw * .39) + ' ' + f1(by) + ' ' + f1(cx - D.pw * .4) + ' ' + f1(by - .8) + 'Z"/>';
    s += '<rect class="k-art" x="' + f1(cx - D.pw / 2) + '" y="' + f1(y1) + '" width="' + f1(D.pw) + '" height="' + f1(y2 - y1) + '" rx="' + f1((y2 - y1) * .4) + '" fill="' + F('red') + '"/>';
    if (D.pw > 9) s += '<path class="k-thin" d="' + scallop(cx - D.pw * .36, cx + D.pw * .36, (y2 + by) / 2 - 1, 3, 1.6) + '"/>';
  }
  /* 층(아래층부터): 둥근 겹 + 안쪽 잎결 */
  for (var i = D.n - 1; i >= 0; i--) {
    var t = D.T[i], hh = t.yb - t.ya;
    s += '<path class="k-art k-round" d="' + P(CR.tierPts(cx, t)) + '" fill="' + F(i % 2 ? 'tree2' : 'tree') + '"/>';
    /* 왼쪽 잎결(빛 받는 쪽) + 오른쪽 짧은 잎결 */
    var a = [cx - t.hw * .12, t.ya + hh * .3], b = [cx - t.hw * .6, t.yb - hh * .12];
    s += '<path class="k-thin k-hl" d="M' + f1(a[0]) + ' ' + f1(a[1]) + 'Q' + f1(cx - t.hw * .44) + ' ' + f1(t.ya + hh * .55) + ' ' + f1(b[0]) + ' ' + f1(b[1]) + '"/>';
    s += '<path class="k-thin" d="M' + f1(cx + t.hw * .3) + ' ' + f1(t.ya + hh * .58) + 'q' + f1(t.hw * .12) + ' ' + f1(hh * .12) + ' ' + f1(t.hw * .3) + ' ' + f1(hh * .24) + '"/>';
  }
  var k = 0;
  if (opt.garland) D.T.forEach(function (t, i) {
    var y0 = t.yb - (t.yb - t.ya) * 0.5, w1 = t.hw * 0.58, sag = (t.yb - t.ya) * .2, m = Math.max(5, Math.round(w1 / 2.2));
    for (var j = 0; j <= m; j++) { var u = j / m, x = cx - w1 + 2 * w1 * u, y = y0 + 4 * sag * u * (1 - u) - (u - .5) * (i % 2 ? 2.4 : -2.4);
      s += CR.art(CR.circ(x, y, Math.max(.7, w * .009)), F(j % 2 ? 'gold' : 'snow')); }
  });
  if (opt.deco) {
    var per = Math.max(1, Math.round(opt.deco / D.n)), rr = Math.max(1.8, w * .042);
    D.T.forEach(function (t, i) {
      var m = Math.max(1, Math.min(per + i - 1, Math.floor(t.hw * 1.4 / (rr * 3)))), y = t.yb - rr * 1.3;
      for (var j = 0; j < m; j++) {
        var x = m === 1 ? cx : cx - t.hw * .58 + t.hw * 1.16 * j / (m - 1);
        s += CR.ball(x, y - (j % 2) * rr * .9, rr, cols6[k++ % 6]);
      }
    });
  }
  if (opt.cut) s += CR.cut(P(CR.treePts(cx, by, w, h, opt.n, opt.trunkH)));
  return s;
};
/* 끝이 둥근 별 경로 */
CR.softStar = function (pts, k) {
  k = k || .2; var n = pts.length, o = '';
  var lerp = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  for (var i = 0; i < n; i++) {
    var p = pts[i], a = lerp(p, pts[(i - 1 + n) % n], i % 2 ? k * .6 : k), b = lerp(p, pts[(i + 1) % n], i % 2 ? k * .6 : k);
    o += (i ? 'L' : 'M') + f1(a[0]) + ' ' + f1(a[1]) + 'Q' + f1(p[0]) + ' ' + f1(p[1]) + ' ' + f1(b[0]) + ' ' + f1(b[1]);
  }
  return o + 'Z';
};
/* 별: 둥근 끝 + 안쪽 별 무늬 + (sparkle) 반짝 */
CR.star = function (cx, cy, R, opt) {
  opt = opt || {}; var ri = opt.ri || 0.5, n = opt.n || 5;
  var s = '<path class="k-art k-round" d="' + CR.softStar(CR.starPts(cx, cy, R, R * ri, n)) + '" fill="' + F(opt.fill || 'star') + '"/>';
  if (R >= 4) s += '<path class="k-thin" d="' + CR.softStar(CR.starPts(cx, cy + R * .04, R * .48, R * .24, n), .25) + '"/>';
  if (opt.sparkle) [[-1.35, -.6], [1.35, -.6], [-1.1, .95], [1.1, .95]].forEach(function (q, j) {
    var x = cx + q[0] * R, y = cy + q[1] * R, l = R * (j < 2 ? .22 : .15);
    s += '<path class="k-art" fill="' + F('gold') + '" d="M' + f1(x) + ' ' + f1(y - l) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x + l) + ' ' + f1(y) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x) + ' ' + f1(y + l) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x - l) + ' ' + f1(y) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x) + ' ' + f1(y - l) + 'Z"/>';
  });
  return s + (opt.cut ? CR.cut(CR.softStar(CR.starPts(cx, cy, R + 2.6, R * ri + 1.6, n), .3)) : '');
};
/* 리본 띠 제목: 가운데 띠 + 접힌 양 끝 꼬리 */
CR.banner = function (cx, cy, w, h, text, size) {
  var x1 = cx - w / 2, x2 = cx + w / 2, sag = h * .18, tl = h * .9, s = '';
  [[-1, x1], [1, x2]].forEach(function (q) {
    var sx = q[0], ex = q[1], ox = ex + sx * tl, y = cy + h * .32;
    s += CR.art(P([[ex - sx * 2, y - h / 2], [ox, y - h / 2], [ox - sx * h * .32, y], [ox, y + h / 2], [ex - sx * 2, y + h / 2]]), F('red2'));
    s += CR.art(P([[ex, cy + h / 2], [ex - sx * 2, y + h / 2], [ex - sx * 2, cy + h / 2 - .1]]), F('red2'));
  });
  s += '<path class="k-art k-round" fill="' + F('red') + '" d="M' + f1(x1) + ' ' + f1(cy - h / 2) + 'Q' + f1(cx) + ' ' + f1(cy - h / 2 + sag * 2) + ' ' + f1(x2) + ' ' + f1(cy - h / 2) + 'V' + f1(cy + h / 2) + 'Q' + f1(cx) + ' ' + f1(cy + h / 2 + sag * 2) + ' ' + f1(x1) + ' ' + f1(cy + h / 2) + 'Z"/>';
  s += '<path class="k-stitch" d="M' + f1(x1 + 2) + ' ' + f1(cy - h / 2 + 1.6) + 'Q' + f1(cx) + ' ' + f1(cy - h / 2 + 1.6 + sag * 2) + ' ' + f1(x2 - 2) + ' ' + f1(cy - h / 2 + 1.6) +
    'M' + f1(x1 + 2) + ' ' + f1(cy + h / 2 - 1.6) + 'Q' + f1(cx) + ' ' + f1(cy + h / 2 - 1.6 + sag * 2) + ' ' + f1(x2 - 2) + ' ' + f1(cy + h / 2 - 1.6) + '"/>';
  s += '<text class="k-bt" x="' + f1(cx) + '" y="' + f1(cy + sag + size * .36) + '" font-size="' + size + '" text-anchor="middle" fill="' + (CR.mode === 'color' ? '#fff' : '#fff') + '">' + esc(text) + '</text>';
  return s;
};
/* 바느질 테두리 */
CR.frame = function (x1, y1, x2, y2, r) {
  return '<rect class="k-stitch" x="' + f1(x1) + '" y="' + f1(y1) + '" width="' + f1(x2 - x1) + '" height="' + f1(y2 - y1) + '" rx="' + (r || 5) + '" fill="none"/>';
};
/* 선물 상자(앞에서 본 모습): 몸통·뚜껑·리본 십자·나비 매듭·물방울 무늬 */
CR.gift = function (x, y, w, h, c1, c2, cut) {
  c1 = c1 || 'red'; c2 = c2 || 'gold';
  var lt = y + h * .24, s = CR.art(P([[x, lt], [x + w, lt], [x + w, y + h], [x, y + h]]), F(c1));
  [[.2, .34], [.8, .34], [.27, .74], [.73, .74]].forEach(function (q) { s += CR.art(CR.circ(x + w * q[0], lt + (y + h - lt) * q[1], Math.max(.8, w * .04)), F('snow')); });
  s += CR.art(P([[x - w * .06, y + h * .04], [x + w * 1.06, y + h * .04], [x + w * 1.06, lt], [x - w * .06, lt]]), F(c1));
  s += CR.art(P([[x + w * .43, y + h * .04], [x + w * .57, y + h * .04], [x + w * .57, y + h], [x + w * .43, y + h]]), F(c2));
  /* 나비 매듭: 고리 둘 + 꼬리 둘 + 매듭 */
  var bx = x + w / 2, by = y + h * .04, L = w * .3, H = h * .26;
  s += '<path class="k-art" fill="' + F(c2) + '" d="M' + f1(bx) + ' ' + f1(by) + 'C' + f1(bx - L * .3) + ' ' + f1(by - H) + ' ' + f1(bx - L * 1.1) + ' ' + f1(by - H * .9) + ' ' + f1(bx - L * .9) + ' ' + f1(by - H * .2) + 'C' + f1(bx - L * .8) + ' ' + f1(by + H * .1) + ' ' + f1(bx - L * .3) + ' ' + f1(by) + ' ' + f1(bx) + ' ' + f1(by) + 'Z"/>';
  s += '<path class="k-art" fill="' + F(c2) + '" d="M' + f1(bx) + ' ' + f1(by) + 'C' + f1(bx + L * .3) + ' ' + f1(by - H) + ' ' + f1(bx + L * 1.1) + ' ' + f1(by - H * .9) + ' ' + f1(bx + L * .9) + ' ' + f1(by - H * .2) + 'C' + f1(bx + L * .8) + ' ' + f1(by + H * .1) + ' ' + f1(bx + L * .3) + ' ' + f1(by) + ' ' + f1(bx) + ' ' + f1(by) + 'Z"/>';
  s += CR.art(CR.circ(bx, by, Math.max(.9, w * .055)), F(c2));
  if (cut) s += '<rect class="k-cut" x="' + f1(x - w * .06 - 2.2) + '" y="' + f1(y - h * .3 - 2.2) + '" width="' + f1(w * 1.12 + 4.4) + '" height="' + f1(h * 1.3 + 4.4) + '" rx="3"/>';
  return s;
};
/* 눈사람: 모자·목도리·나뭇가지 팔·볼·웃는 입 */
CR.snowman = function (cx, by, h, cut) {
  var r1 = h * .3, r2 = h * .21, s = '';
  var c1 = [cx, by - r1], c2 = [cx, by - 2 * r1 - r2 * .75];
  s += '<path class="k-art" fill="none" d="M' + f1(cx - r1 * .8) + ' ' + f1(c1[1] - r1 * .5) + 'L' + f1(cx - r1 * 1.7) + ' ' + f1(c1[1] - r1 * 1.2) + 'M' + f1(cx - r1 * 1.4) + ' ' + f1(c1[1] - r1 * .97) + 'l' + f1(-r1 * .25) + ' ' + f1(r1 * .1) +
    'M' + f1(cx + r1 * .8) + ' ' + f1(c1[1] - r1 * .5) + 'L' + f1(cx + r1 * 1.7) + ' ' + f1(c1[1] - r1 * 1.2) + 'M' + f1(cx + r1 * 1.4) + ' ' + f1(c1[1] - r1 * .97) + 'l' + f1(r1 * .1) + ' ' + f1(-r1 * .25) + '"/>';
  s += CR.art(CR.circ(c1[0], c1[1], r1), F('snow')) + CR.art(CR.circ(c2[0], c2[1], r2), F('snow'));
  /* 모자 */
  s += CR.art(P([[cx - r2 * 1.05, c2[1] - r2 * .72], [cx + r2 * 1.05, c2[1] - r2 * .72], [cx + r2 * 1.05, c2[1] - r2 * .92], [cx - r2 * 1.05, c2[1] - r2 * .92]]), F('navy'));
  s += CR.art(P([[cx - r2 * .66, c2[1] - r2 * .92], [cx + r2 * .66, c2[1] - r2 * .92], [cx + r2 * .6, c2[1] - r2 * 1.85], [cx - r2 * .6, c2[1] - r2 * 1.85]]), F('navy'));
  s += CR.art(P([[cx - r2 * .64, c2[1] - r2 * 1.05], [cx + r2 * .64, c2[1] - r2 * 1.05], [cx + r2 * .63, c2[1] - r2 * 1.25], [cx - r2 * .63, c2[1] - r2 * 1.25]]), F('red'));
  /* 얼굴 */
  s += CR.art(CR.circ(cx - r2 * .36, c2[1] - r2 * .2, r2 * .09), '#222') + CR.art(CR.circ(cx + r2 * .36, c2[1] - r2 * .2, r2 * .09), '#222');
  s += CR.art(CR.circ(cx - r2 * .62, c2[1] + r2 * .18, r2 * .14), F('pink')) + CR.art(CR.circ(cx + r2 * .62, c2[1] + r2 * .18, r2 * .14), F('pink'));
  s += CR.art(P([[cx, c2[1] - r2 * .02], [cx + r2 * .6, c2[1] + r2 * .1], [cx, c2[1] + r2 * .2]]), F('orange'));
  s += '<path class="k-art" fill="none" d="M' + f1(cx - r2 * .3) + ' ' + f1(c2[1] + r2 * .38) + 'Q' + f1(cx) + ' ' + f1(c2[1] + r2 * .58) + ' ' + f1(cx + r2 * .3) + ' ' + f1(c2[1] + r2 * .38) + '"/>';
  /* 목도리 */
  s += CR.art(P([[cx - r2 * .98, c2[1] + r2 * .72], [cx + r2 * .98, c2[1] + r2 * .72], [cx + r2 * .9, c2[1] + r2 * 1.05], [cx - r2 * .9, c2[1] + r2 * 1.05]]), F('red'));
  s += CR.art(P([[cx + r2 * .25, c2[1] + r2 * .95], [cx + r2 * .62, c2[1] + r2 * .95], [cx + r2 * .72, c2[1] + r2 * 1.9], [cx + r2 * .36, c2[1] + r2 * 1.9]]), F('red'));
  s += '<path class="k-thin" d="M' + f1(cx + r2 * .38) + ' ' + f1(c2[1] + r2 * 1.3) + 'h' + f1(r2 * .3) + 'M' + f1(cx + r2 * .42) + ' ' + f1(c2[1] + r2 * 1.6) + 'h' + f1(r2 * .3) + '"/>';
  for (var i = 0; i < 3; i++) s += CR.art(CR.circ(cx, c1[1] - r1 * .4 + i * r1 * .4, r1 * .075), '#222');
  if (cut) s += CR.cut(CR.circ(c1[0], c1[1], r1 + 1.5));
  return s;
};
/* 작은 장식: 눈 결정 기호(가운데 동그라미·가지 V·끝 점) */
CR.flakeIcon = function (cx, cy, r) {
  var d = '', s = '';
  for (var i = 0; i < 6; i++) {
    var a = i * Math.PI / 3 - Math.PI / 2, e = [cx + r * Math.cos(a), cy + r * Math.sin(a)], m = [cx + r * .55 * Math.cos(a), cy + r * .55 * Math.sin(a)];
    d += P([[cx + r * .22 * Math.cos(a), cy + r * .22 * Math.sin(a)], e], false);
    d += P([[m[0] + r * .3 * Math.cos(a + .8), m[1] + r * .3 * Math.sin(a + .8)], m, [m[0] + r * .3 * Math.cos(a - .8), m[1] + r * .3 * Math.sin(a - .8)]], false);
    s += CR.art(CR.circ(e[0], e[1], r * .09), F('ice'));
  }
  return '<path class="k-art" fill="none" d="' + d + '"/>' + CR.art(CR.circ(cx, cy, r * .22), F('ice')) + s;
};
/* 위에서 매달린 장식 구슬(줄 길이 len) */
CR.hang = function (x, y0, len, r, c) {
  return '<path class="k-thin" d="M' + f1(x) + ' ' + f1(y0) + 'V' + f1(y0 + len - r * 1.3) + '"/>' + CR.ball(x, y0 + len, r, c);
};
/* 호랑가시나무 잎 두 장 + 열매 셋 */
CR.holly = function (cx, cy, k, rot) {
  var leaf = function (ang) {
    var pts = [], n = 6;
    for (var i = 0; i <= n; i++) { var u = i / n; pts.push([u * 12, -(Math.sin(u * Math.PI) * 4.2 + (i % 2 ? 1.1 : 0))]); }
    for (i = n; i >= 0; i--) { var v = i / n; pts.push([v * 12, Math.sin(v * Math.PI) * 4.2 + (i % 2 ? 1.1 : 0)]); }
    return '<g transform="rotate(' + ang + ')">' + CR.art(P(pts), F('tree')) + '<path class="k-thin" d="M0 0H11"/></g>';
  };
  return '<g transform="translate(' + f1(cx) + ' ' + f1(cy) + ') rotate(' + (rot || 0) + ') scale(' + k + ')">' + leaf(-160) + leaf(-20) +
    CR.art(CR.circ(-2.2, 1.2, 2), F('red')) + CR.art(CR.circ(2.2, 1.2, 2), F('red')) + CR.art(CR.circ(0, -1.6, 2), F('red')) + '</g>';
};
/* 꼬마전구 하나(소켓 + 둥근 전구) */
CR.bulb = function (x, y, c) {
  return CR.art(P([[x - 1.3, y - 1], [x + 1.3, y - 1], [x + 1.3, y + 1.2], [x - 1.3, y + 1.2]]), F('gray')) +
    '<path class="k-art" fill="' + F(c) + '" d="M' + f1(x - 2.6) + ' ' + f1(y + 3.6) + 'C' + f1(x - 2.6) + ' ' + f1(y + 1) + ' ' + f1(x + 2.6) + ' ' + f1(y + 1) + ' ' + f1(x + 2.6) + ' ' + f1(y + 3.6) + 'C' + f1(x + 2.6) + ' ' + f1(y + 6.4) + ' ' + f1(x + .6) + ' ' + f1(y + 8) + ' ' + f1(x) + ' ' + f1(y + 8) + 'C' + f1(x - .6) + ' ' + f1(y + 8) + ' ' + f1(x - 2.6) + ' ' + f1(y + 6.4) + ' ' + f1(x - 2.6) + ' ' + f1(y + 3.6) + 'Z"/>';
};

/* ── 육각형 눈송이 ──
   쐐기(0°~30°) 윤곽을 점 목록 w로 주면 12번 뒤집어 붙여 닫힌 모양을 만듦. 점은 극좌표 [반지름, 각도(도)] */
CR.flake = function (cx, cy, w, rot) {
  rot = (rot == null ? -90 : rot) * Math.PI / 180;
  var all = [];
  for (var k = 0; k < 6; k++) {
    var a0 = k * 60;
    w.forEach(function (p) { all.push([p[0], a0 + p[1]]); });
    for (var i = w.length - 1; i >= 0; i--) all.push([w[i][0], a0 + 60 - w[i][1]]);
  }
  return all.map(function (p) { var a = p[1] * Math.PI / 180 + rot; return [cx + p[0] * Math.cos(a), cy + p[0] * Math.sin(a)]; });
};

/* ── 완성 모습(화면용 작은 그림, 언제나 색) ── */
CR.prev = function (body, vb) {
  return '<svg class="cr-done" viewBox="' + (vb || '0 0 200 150') + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
};
CR.withColor = function (fn) { var m = CR.mode; CR.mode = 'color'; try { return fn(); } finally { CR.mode = m; } };
})();
