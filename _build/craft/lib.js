/* 계절·행사 만들기 — 도안 그리기 도구 (2026-12-01)
   단위는 mm. 도안 한 쪽 = A4 세로(210×297) SVG.
   선 약속: 자르는 선 = 굵은 검은 실선(✂), 골짜기 접기 = 파란 점선(앞으로), 산 접기 = 빨간 점·선(뒤로), 풀칠 = 빗금, 펀치 = 점선 동그라미.
   그림 선(색칠 선)은 가늘게 — 자르는 선과 굵기로 구별. */
(function () {
'use strict';
var CR = window.CR = window.CR || { designs: [], mode: 'bw' };
CR.add = function (d) { CR.designs.push(d); };

var PAL = { tree: '#3E9A58', tree2: '#2D7A45', tree3: '#5DB574', trunk: '#8A5A2E', star: '#F2C230', red: '#E0533D', blue: '#4C8FD6',
  gold: '#E8B33A', snow: '#FFFFFF', sky: '#DDEBFA', pink: '#F29BB2', purple: '#9A6CD0', orange: '#F2994A', skin: '#F6D7B8',
  gray: '#C9CFD6', brown: '#A0703F', mint: '#9ED8C0', cream: '#FFF3D6', navy: '#2E4A7D', ice: '#BFE0F7', wall: '#FFF7EE', floor: '#F3E4CF' };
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
  s += CR.T(202, 7.5, o.grade + '학년', 3.3, 'end', 700, 'k-hd');
  if (o.name !== false) s += CR.T(o.nameX || 150, 7.5, '이름', 3.3, 'end', 400, 'k-hd') + CR.wline(o.nameX ? o.nameX + 1.5 : 151.5, 8.2, 34);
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
/* 겹 트리: 가운데 cx, 밑 by, 폭 w, 높이 h, 층 n, 줄기 높이 th. 바깥 윤곽 점 목록 */
CR.treeDims = function (cx, by, w, h, n, th) {
  n = n || 3; th = th == null ? h * 0.12 : th;
  var top = by - h, body = h - th, T = [];
  for (var i = 0; i < n; i++) T.push({ hw: w / 2 * (0.42 + 0.58 * (i + 1) / n), yb: top + body * (i + 1) / n });
  return { top: top, body: body, th: th, tw: th ? Math.max(5, w * 0.12) : 0, T: T, n: n };
};
CR.treePts = function (cx, by, w, h, n, th, noTrunk) {
  var D = CR.treeDims(cx, by, w, h, n, th), R = [];
  D.T.forEach(function (t, i) { R.push([cx + t.hw, t.yb]); if (i < D.n - 1) R.push([cx + D.T[i + 1].hw * 0.55 / 1.55, t.yb]); });
  if (D.th && !noTrunk) { R.push([cx + D.tw / 2, D.T[D.n - 1].yb]); R.push([cx + D.tw / 2, by]); }
  var L = R.map(function (p) { return [2 * cx - p[0], p[1]]; }).reverse();
  return [[cx, D.top]].concat(R, L);
};
/* 트리 그림(색칠 선 포함). opt: {n, trunkH, deco:장식 수, garland, cut:바깥선을 자르는 선으로} */
CR.tree = function (cx, by, w, h, opt) {
  opt = opt || {};
  var D = CR.treeDims(cx, by, w, h, opt.n, opt.trunkH), s = '';
  if (D.th) s += CR.art(P([[cx - D.tw / 2, D.T[D.n - 1].yb - 1], [cx + D.tw / 2, D.T[D.n - 1].yb - 1], [cx + D.tw / 2, by], [cx - D.tw / 2, by]]), F('trunk'));
  /* 층마다 따로 그려 겹친 모양이 보이게(아래층부터) */
  for (var i = D.n - 1; i >= 0; i--) {
    var t = D.T[i], apex = i === 0 ? D.top : D.T[i - 1].yb - D.body / D.n * 0.55;
    s += CR.art(P([[cx, apex], [cx + t.hw, t.yb], [cx - t.hw, t.yb]]), F(i % 2 ? 'tree2' : 'tree'));
  }
  var k = 0, cols = ['red', 'gold', 'blue', 'pink', 'purple', 'orange'];
  if (opt.garland) D.T.forEach(function (t, i) {
    var y0 = t.yb - D.body / D.n * 0.42, w1 = t.hw * 0.62;
    s += '<path class="k-art" fill="none" d="M' + f1(cx - w1) + ' ' + f1(y0) + 'Q' + f1(cx) + ' ' + f1(y0 + D.body / D.n * .35) + ' ' + f1(cx + w1) + ' ' + f1(y0) + '"/>';
  });
  if (opt.deco) {
    var per = Math.max(1, Math.round(opt.deco / D.n)), rr = Math.max(1.8, w * .04);
    D.T.forEach(function (t, i) {
      var m = Math.max(1, Math.min(per + i - 1, Math.floor(t.hw * 1.4 / (rr * 3)))), y = t.yb - rr * 1.6;
      for (var j = 0; j < m; j++) {
        var x = m === 1 ? cx : cx - t.hw * .62 + t.hw * 1.24 * j / (m - 1);
        s += CR.art(CR.circ(x, y - (j % 2) * rr * .8, rr), F(cols[k++ % cols.length]));
      }
    });
  }
  if (opt.cut) s += CR.cut(P(CR.treePts(cx, by, w, h, opt.n, opt.trunkH)));
  return s;
};
CR.star = function (cx, cy, R, opt) {
  opt = opt || {};
  var pts = CR.starPts(cx, cy, R, R * (opt.ri || 0.45), opt.n || 5);
  return CR.art(P(pts), F(opt.fill || 'star')) + (opt.cut ? CR.cut(P(pts)) : '');
};
/* 선물 상자(앞에서 본 모습) */
CR.gift = function (x, y, w, h, c1, c2, cut) {
  var s = CR.art(P([[x, y + h * .22], [x + w, y + h * .22], [x + w, y + h], [x, y + h]]), F(c1 || 'red'));
  s += CR.art(P([[x - w * .06, y], [x + w * 1.06, y], [x + w * 1.06, y + h * .22], [x - w * .06, y + h * .22]]), F(c1 || 'red'));
  s += CR.art(P([[x + w * .42, y], [x + w * .58, y], [x + w * .58, y + h], [x + w * .42, y + h]]), F(c2 || 'gold'));
  s += '<path class="k-art" fill="' + F(c2 || 'gold') + '" d="M' + f1(x + w / 2) + ' ' + f1(y) + 'C' + f1(x + w * .2) + ' ' + f1(y - h * .3) + ' ' + f1(x + w * .1) + ' ' + f1(y + h * .02) + ' ' + f1(x + w / 2) + ' ' + f1(y) +
    'C' + f1(x + w * .9) + ' ' + f1(y + h * .02) + ' ' + f1(x + w * .8) + ' ' + f1(y - h * .3) + ' ' + f1(x + w / 2) + ' ' + f1(y) + 'Z"/>';
  if (cut) s += CR.cut(P([[x - w * .06, y - h * .26], [x + w * 1.06, y - h * .26], [x + w * 1.06, y + h], [x - w * .06, y + h]]));
  return s;
};
/* 눈사람 */
CR.snowman = function (cx, by, h, cut) {
  var r1 = h * .3, r2 = h * .21, s = '';
  var c1 = [cx, by - r1], c2 = [cx, by - 2 * r1 - r2 * .8];
  s += CR.art(CR.circ(c1[0], c1[1], r1), F('snow')) + CR.art(CR.circ(c2[0], c2[1], r2), F('snow'));
  s += CR.art(P([[cx - r2 * .9, c2[1] - r2 * .75], [cx + r2 * .9, c2[1] - r2 * .75], [cx + r2 * .6, c2[1] - r2 * 1.9], [cx - r2 * .6, c2[1] - r2 * 1.9]]), F('navy'));
  s += CR.art(CR.circ(cx - r2 * .35, c2[1] - r2 * .15, r2 * .09), '#222') + CR.art(CR.circ(cx + r2 * .35, c2[1] - r2 * .15, r2 * .09), '#222');
  s += CR.art(P([[cx, c2[1] + r2 * .05], [cx + r2 * .55, c2[1] + r2 * .2], [cx, c2[1] + r2 * .3]]), F('orange'));
  s += CR.art(P([[cx - r2 * .95, c2[1] + r2 * .7], [cx + r2 * .95, c2[1] + r2 * .7], [cx + r2 * .95, c2[1] + r2 * 1.05], [cx - r2 * .95, c2[1] + r2 * 1.05]]), F('red'));
  for (var i = 0; i < 3; i++) s += CR.art(CR.circ(cx, c1[1] - r1 * .45 + i * r1 * .42, r1 * .07), '#222');
  if (cut) s += CR.cut(CR.circ(c1[0], c1[1], r1 + 1.5)) ;
  return s;
};
/* 작은 장식: 눈 결정 기호 */
CR.flakeIcon = function (cx, cy, r) {
  var d = '';
  for (var i = 0; i < 6; i++) {
    var a = i * Math.PI / 3, e = [cx + r * Math.cos(a), cy + r * Math.sin(a)], m = [cx + r * .55 * Math.cos(a), cy + r * .55 * Math.sin(a)];
    d += P([[cx, cy], e], false);
    d += P([[m[0] + r * .25 * Math.cos(a + .9), m[1] + r * .25 * Math.sin(a + .9)], m, [m[0] + r * .25 * Math.cos(a - .9), m[1] + r * .25 * Math.sin(a - .9)]], false);
  }
  return '<path class="k-art" fill="none" d="' + d + '"/>';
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
