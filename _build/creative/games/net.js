/* 창의수학게임 › 전개도 접기 (2026-12-06): 정육면체·직육면체 전개도를 머릿속으로 접어 마주 보는 면·만나는 점·맞닿는 모서리 찾기
   문제 종류: pick(전개도 고르기) opp(마주 보는 면) dice(주사위 눈) vert(만나는 점 모두) edge(맞닿는 모서리) len(모서리 길이) miss(빠진 면 자리)
   접기 계산은 gen_net.py와 같은 '굴리기'(면마다 바깥 방향 N·오른쪽 R·아래쪽 D). 접어 보기는 경첩마다 실제로 돌려 SVG로 비춰 그림.
   기록 = 틀린 횟수(작을수록 좋음). */
(function () {
  'use strict';
  var P, ctx, host, A, st, raf = null;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SIDE = [[0, -1], [1, 0], [0, 1], [-1, 0]];          // 변 번호 → 이웃 방향(위·오른쪽·아래·왼쪽)
  var SP = [[0, 1], [1, 2], [2, 3], [3, 0]];              // 변 → 모서리 점 번호(왼위·오위·오아래·왼아래)
  var GA = ['가', '나', '다', '라'];
  function neg(v) { return [-v[0], -v[1], -v[2]] }
  function eq(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] }
  function lenOf(v, L) { return Math.abs(v[0]) * L[0] + Math.abs(v[1]) * L[1] + Math.abs(v[2]) * L[2] }
  function key(p) { return Math.round(p[0] * 1000) + ',' + Math.round(p[1] * 1000) }

  /* ---------- 굴리기 ---------- */
  function analyze(cells, L) {
    L = L || [1, 1, 1];
    var idx = {}; cells.forEach(function (c, i) { idx[c[0] + ',' + c[1]] = i });
    var fr = {}, par = {}, order = [0], q = [0];
    fr[0] = [[0, 0, -1], [1, 0, 0], [0, 1, 0]]; par[0] = null;
    while (q.length) {
      var i = q.shift(), N = fr[i][0], R = fr[i][1], D = fr[i][2];
      for (var s = 0; s < 4; s++) {
        var j = idx[(cells[i][0] + SIDE[s][0]) + ',' + (cells[i][1] + SIDE[s][1])];
        if (j === undefined || fr[j]) continue;
        fr[j] = s === 1 ? [R, neg(N), D] : s === 3 ? [neg(R), N, D] : s === 2 ? [D, R, neg(N)] : [neg(D), R, N];
        par[j] = [i, s]; q.push(j); order.push(j);
      }
    }
    var rect = {};
    order.forEach(function (i) {
      var w = lenOf(fr[i][1], L), h = lenOf(fr[i][2], L);
      if (!par[i]) { rect[i] = [0, 0, w, h]; return }
      var p = rect[par[i][0]], s = par[i][1];
      rect[i] = s === 1 ? [p[0] + p[2], p[1], w, h] : s === 3 ? [p[0] - w, p[1], w, h] : s === 2 ? [p[0], p[1] + p[3], w, h] : [p[0], p[1] - h, w, h];
    });
    var mx = Infinity, my = Infinity, Mx = -Infinity, My = -Infinity;
    cells.forEach(function (c, i) { var r = rect[i]; mx = Math.min(mx, r[0]); my = Math.min(my, r[1]); Mx = Math.max(Mx, r[0] + r[2]); My = Math.max(My, r[1] + r[3]) });
    var rects = cells.map(function (c, i) { var r = rect[i]; return [r[0] - mx, r[1] - my, r[2], r[3]] });
    var v3 = {};   // '면,점' → 3차원 꼭짓점 글
    cells.forEach(function (c, i) {
      var f = fr[i]; [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (uv, k) {
        var p = [0, 1, 2].map(function (a) { return L[a] / 2 + f[0][a] * L[a] / 2 + (uv[0] - .5) * f[1][a] * L[a] + (uv[1] - .5) * f[2][a] * L[a] });
        v3[i + ',' + k] = p.map(function (x) { return Math.round(x * 1000) }).join(',');
      });
    });
    var inner = {};
    for (var j in par) if (par[j]) { inner[par[j][0] + ',' + par[j][1]] = 1; inner[j + ',' + ((par[j][1] + 2) % 4)] = 1 }
    var outer = [];
    cells.forEach(function (c, i) { for (var k = 0; k < 4; k++) if (!inner[i + ',' + k]) outer.push([i, k]) });
    function e3(e) { var a = v3[e[0] + ',' + SP[e[1]][0]], b = v3[e[0] + ',' + SP[e[1]][1]]; return a < b ? a + '|' + b : b + '|' + a }
    var mate = {};
    outer.forEach(function (e) { outer.forEach(function (f) { if ((f[0] !== e[0] || f[1] !== e[1]) && e3(f) === e3(e)) mate[e[0] + ',' + e[1]] = f }) });
    var opp = {};
    cells.forEach(function (c, i) { cells.forEach(function (d, j) { if (eq(fr[j][0], neg(fr[i][0]))) opp[i] = j }) });
    var pts = {};   // 2D 점 → 3D 꼭짓점
    cells.forEach(function (c, i) { corners(rects[i]).forEach(function (p, k) { pts[key(p)] = { p: p, v: v3[i + ',' + k] } }) });
    var normals = {}; cells.forEach(function (c, i) { normals[i] = fr[i][0] });
    return { fr: fr, par: par, order: order, rects: rects, W: Mx - mx, H: My - my, outer: outer, mate: mate, opp: opp, pts: pts, v3: v3, e3: e3, L: L, cells: cells };
  }
  function corners(r) { return [[r[0], r[1]], [r[0] + r[2], r[1]], [r[0] + r[2], r[1] + r[3]], [r[0], r[1] + r[3]]] }
  function sidePts(r, k) { var c = corners(r); return [c[SP[k][0]], c[SP[k][1]]] }
  function isNet(cells) { var a = analyze(cells); var s = {}; for (var i in a.fr) s[a.fr[i][0].join()] = 1; return Object.keys(a.fr).length === 6 && Object.keys(s).length === 6 }
  function clashPair(cells) {   // 접으면 겹치는 두 면(전개도가 아닐 때)
    var a = analyze(cells), seen = {};
    for (var k = 0; k < a.order.length; k++) { var i = a.order[k], n = a.fr[i][0].join(); if (seen[n] !== undefined) return [seen[n], i]; seen[n] = i }
    return null;
  }

  /* ---------- 전개도 그림 ---------- */
  function netSVG(a, o) {
    o = o || {};
    var cube = a.L[0] === 1 && a.L[1] === 1 && a.L[2] === 1;
    var K = o.K || (cube ? 72 : 24), pad = o.pad != null ? o.pad : (cube ? .3 : 2.2);
    var ex = o.extra || [];
    var x0 = -pad, y0 = -pad, x1 = a.W + pad, y1 = a.H + pad;
    ex.forEach(function (r) { x0 = Math.min(x0, r[0] - pad); y0 = Math.min(y0, r[1] - pad); x1 = Math.max(x1, r[0] + r[2] + pad); y1 = Math.max(y1, r[1] + r[3] + pad) });
    var Wp = (x1 - x0) * K, Hp = (y1 - y0) * K;
    var h = '<svg class="nt-svg' + (o.cls ? ' ' + o.cls : '') + '" viewBox="' + (x0 * K) + ' ' + (y0 * K) + ' ' + Wp + ' ' + Hp + '" width="' + Wp + '" height="' + Hp + '" style="--w:' + Wp + 'px"' + (o.label ? ' role="img" aria-label="' + o.label + '"' : '') + '>';
    var X = function (v) { return +(v * K).toFixed(2) };
    // 빠진 면 자리(점선)
    ex.forEach(function (r, i) {
      var c = (o.exCls && o.exCls[i]) || '';
      h += '<g class="nt-cand ' + c + '" data-c="' + i + '"><rect x="' + X(r[0]) + '" y="' + X(r[1]) + '" width="' + X(r[2]) + '" height="' + X(r[3]) + '" rx="3"/>'
        + '<text x="' + X(r[0] + r[2] / 2) + '" y="' + X(r[1] + r[3] / 2) + '">' + GA[i] + '</text></g>';
    });
    a.rects.forEach(function (r, i) {
      var c = (o.faceCls && o.faceCls[i]) || '';
      h += '<rect class="nt-face ' + c + '" data-f="' + i + '" x="' + X(r[0]) + '" y="' + X(r[1]) + '" width="' + X(r[2]) + '" height="' + X(r[3]) + '"' + (o.faceTab ? ' tabindex="0" role="button" aria-label="' + (i + 1) + '번 면"' : '') + '/>';
      if (o.faceIn && o.faceIn[i]) h += o.faceIn[i](r, X);
    });
    // 접는 선(점선)
    for (var j in a.par) if (a.par[j]) {
      var s = sidePts(a.rects[j], (a.par[j][1] + 2) % 4);
      h += '<line class="nt-fold" x1="' + X(s[0][0]) + '" y1="' + X(s[0][1]) + '" x2="' + X(s[1][0]) + '" y2="' + X(s[1][1]) + '"/>';
    }
    // 바깥 변(자르는 선)
    a.outer.forEach(function (e) {
      var s = sidePts(a.rects[e[0]], e[1]), c = (o.edgeCls && o.edgeCls[e[0] + ',' + e[1]]) || '';
      h += '<g class="nt-edge ' + c + '" data-e="' + e[0] + ',' + e[1] + '"><line class="nt-cut" x1="' + X(s[0][0]) + '" y1="' + X(s[0][1]) + '" x2="' + X(s[1][0]) + '" y2="' + X(s[1][1]) + '"/>'
        + (o.edgeHit ? '<line class="nt-hit" x1="' + X(s[0][0]) + '" y1="' + X(s[0][1]) + '" x2="' + X(s[1][0]) + '" y2="' + X(s[1][1]) + '"/>' : '') + '</g>';
    });
    // 길이
    (o.labels || []).forEach(function (lb) {
      var s = sidePts(a.rects[lb[0]], lb[1]), mx = (s[0][0] + s[1][0]) / 2, my = (s[0][1] + s[1][1]) / 2, d = SIDE[lb[1]], off = d[0] ? .3 : .7;
      h += '<text class="nt-len' + (lb[3] ? ' ' + lb[3] : '') + '" x="' + X(mx + d[0] * off) + '" y="' + X(my + d[1] * off) + '" text-anchor="' + (d[0] > 0 ? 'start' : d[0] < 0 ? 'end' : 'middle') + '">' + lb[2] + '</text>';
    });
    // 점
    if (o.points) for (var k in a.pts) {
      var p = a.pts[k].p, c = o.points[k] || '';
      h += '<g class="nt-pt ' + c + '" data-p="' + k + '"><circle class="nt-pth" cx="' + X(p[0]) + '" cy="' + X(p[1]) + '" r="20"/><circle class="nt-ptd" cx="' + X(p[0]) + '" cy="' + X(p[1]) + '" r="' + (c ? 10 : 7) + '"/></g>';
    }
    return h + '</svg>';
  }
  function pipsSVG(n, r, X, cls) {   // 주사위 눈
    var P9 = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[n] || [];
    return P9.map(function (k) { var u = .25 + (k % 3) * .25, v = .25 + Math.floor(k / 3) * .25; return '<circle class="nt-pip ' + (cls || '') + '" cx="' + X(r[0] + u * r[2]) + '" cy="' + X(r[1] + v * r[3]) + '" r="' + X(.085 * r[2]) + '"/>' }).join('');
  }

  /* ---------- 접어 보기(3D) ---------- */
  function folder(a) {
    // 면마다 부모까지의 경첩: 점 A, 방향 u, 자식 쪽 s (모두 평면 z=0)
    var hinge = {};
    for (var j in a.par) if (a.par[j]) {
      var p = a.par[j][0], s = a.par[j][1], r = a.rects[p], d = SIDE[s];
      var pt = s === 1 ? [r[0] + r[2], r[1]] : s === 2 ? [r[0], r[1] + r[3]] : [r[0], r[1]];
      hinge[j] = { A: [pt[0], pt[1], 0], u: s % 2 ? [0, 1, 0] : [1, 0, 0], s: [d[0], d[1], 0], p: p };
    }
    function rot(j, v, th, isVec) {   // 경첩 하나만큼 돌림(아래로 접힘: s → −z)
      var H = hinge[j], d = isVec ? v : [v[0] - H.A[0], v[1] - H.A[1], v[2]];
      var al = d[0] * H.u[0] + d[1] * H.u[1], be = d[0] * H.s[0] + d[1] * H.s[1], ze = d[2], c = Math.cos(th), sn = Math.sin(th);
      var nb = be * c + ze * sn, nz = -be * sn + ze * c;
      var o = [al * H.u[0] + nb * H.s[0], al * H.u[1] + nb * H.s[1], nz];
      return isVec ? o : [o[0] + H.A[0], o[1] + H.A[1], o[2]];
    }
    function tf(i, v, th, isVec) { var j = i; while (hinge[j]) { v = rot(j, v, th, isVec); j = hinge[j].p } return v }
    return { tf: tf };
  }
  function view3D(box, a, deco) {
    var F = folder(a), th = still ? 1 : 0, az = -0.5, el = 0.72, playing = false;
    var big = Math.max(a.L[0], a.L[1], a.L[2]);
    // 가운데: 다 접은 상자의 가운데
    var cen = [0, 0, 0], n = 0;
    a.rects.forEach(function (r, i) { corners(r).forEach(function (p) { var q = F.tf(i, [p[0], p[1], 0], Math.PI / 2); cen[0] += q[0]; cen[1] += q[1]; cen[2] += q[2]; n++ }) });
    var cb = cen.map(function (x) { return x / n }), cf = [a.W / 2, a.H / 2, 0];
    var Sflat = 340 / Math.max(a.W, a.H), Sbox = 165 / big, S = Sflat;
    box.innerHTML = '<div class="nt-3dbox"><svg class="nt-3d" viewBox="-200 -150 400 300" role="img" aria-label="전개도를 접는 모습"></svg>'
      + '<div class="nt-3dbar"><button type="button" class="nt-btn" data-a="play">▶ 다시 접기</button>'
      + '<label class="nt-rng">펼침<input type="range" min="0" max="100" value="' + (th * 100) + '" aria-label="접는 정도">접힘</label></div>'
      + '<p class="nt-tip">상자를 끌면 돌려 볼 수 있어요. 겨냥도처럼 보이지 않는 모서리는 점선으로 나타내요.</p></div>';
    var svg = box.querySelector('svg'), rng = box.querySelector('input');
    function proj(p) {
      var dx = p[0] - cen[0], dy = p[1] - cen[1], dz = p[2] - cen[2];
      var x = Math.cos(az) * dx - Math.sin(az) * dy, y = Math.sin(az) * dx + Math.cos(az) * dy;
      return [x * S, (y * Math.sin(el) - dz * Math.cos(el)) * S, y * Math.cos(el) + dz * Math.sin(el)];
    }
    function facing(nv) { var x = Math.cos(az) * nv[0] - Math.sin(az) * nv[1], y = Math.sin(az) * nv[0] + Math.cos(az) * nv[1]; return y * Math.cos(el) + nv[2] * Math.sin(el) }
    function draw() {
      var ez = th < .5 ? 2 * th * th : 1 - Math.pow(-2 * th + 2, 2) / 2, t = Math.PI / 2 * ez, polys = []; S = Sflat + (Sbox - Sflat) * ez; cen = [0, 1, 2].map(function (k) { return cf[k] + (cb[k] - cf[k]) * ez });
      a.rects.forEach(function (r, i) {
        var P3 = corners(r).map(function (p) { return F.tf(i, [p[0], p[1], 0], t) }), Q = P3.map(proj);
        var nv = F.tf(i, [0, 0, 1], t, true), f = facing(nv), dep = (Q[0][2] + Q[1][2] + Q[2][2] + Q[3][2]) / 4;
        var map = function (u, v) { var p = [0, 1, 2].map(function (k) { return P3[0][k] + (P3[1][k] - P3[0][k]) * u + (P3[3][k] - P3[0][k]) * v }); return proj(p) };
        polys.push({ i: i, Q: Q, f: f, dep: dep, map: map, P3: P3 });
      });
      polys.sort(function (x, y) { return x.dep - y.dep });
      var h = '', fold = th > .999;
      polys.forEach(function (o) {
        var d = deco[o.i] || {}, pts = o.Q.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1) }).join(' ');
        var light = o.f > 0 ? .72 + .28 * Math.min(1, o.f) : .45;
        h += '<polygon class="nt-p3 ' + (o.f > 0 ? (d.cls || '') : 'nt-back') + '" points="' + pts + '" style="--lt:' + light.toFixed(2) + '"/>';
        if (o.f > 0) {
          (d.edges || []).forEach(function (e) { var a1 = o.Q[SP[e[0]][0]], b1 = o.Q[SP[e[0]][1]]; h += '<line class="nt-e3 ' + e[1] + '" x1="' + a1[0].toFixed(1) + '" y1="' + a1[1].toFixed(1) + '" x2="' + b1[0].toFixed(1) + '" y2="' + b1[1].toFixed(1) + '"/>' });
          (d.pts || []).forEach(function (e) { var q = o.Q[e[0]]; h += '<circle class="nt-d3 ' + e[1] + '" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="7"/>' });
          if (d.pips) (({ 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] })[d.pips] || []).forEach(function (k) {
            var q = o.map(.25 + (k % 3) * .25, .25 + Math.floor(k / 3) * .25); h += '<circle class="nt-pip3" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + (S * .05).toFixed(1) + '"/>';
          });
        }
      });
      if (fold) {   // 보이지 않는 모서리 점선(두 면 모두 뒤쪽)
        var em = {};
        polys.forEach(function (o) { for (var k = 0; k < 4; k++) { var a1 = o.P3[SP[k][0]], b1 = o.P3[SP[k][1]], ka = a1.map(function (x) { return Math.round(x * 100) }).join(), kb = b1.map(function (x) { return Math.round(x * 100) }).join(), kk = ka < kb ? ka + '|' + kb : kb + '|' + ka; (em[kk] = em[kk] || { q: [o.Q[SP[k][0]], o.Q[SP[k][1]]], f: [] }).f.push(o.f) } });
        for (var kk in em) { var E = em[kk]; if (E.f.every(function (x) { return x < 0 })) h += '<line class="nt-hid" x1="' + E.q[0][0].toFixed(1) + '" y1="' + E.q[0][1].toFixed(1) + '" x2="' + E.q[1][0].toFixed(1) + '" y2="' + E.q[1][1].toFixed(1) + '"/>' }
      }
      svg.innerHTML = h;
    }
    function play() {
      if (raf) cancelAnimationFrame(raf);
      if (still) { th = 1; rng.value = 100; draw(); return }
      var t0 = null; th = 0;
      var step = function (ts) {
        if (!document.body.contains(svg)) { raf = null; return }
        if (t0 === null) t0 = ts;
        th = Math.min(1, (ts - t0) / 2200); rng.value = Math.round(th * 100); draw();
        raf = th < 1 ? requestAnimationFrame(step) : null;
      };
      raf = requestAnimationFrame(step);
    }
    box.querySelector('[data-a="play"]').onclick = play;
    rng.oninput = function () { if (raf) { cancelAnimationFrame(raf); raf = null } th = rng.value / 100; draw() };
    var drag = null;
    svg.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, az, el]; svg.setPointerCapture(e.pointerId) });
    svg.addEventListener('pointermove', function (e) { if (!drag) return; az = drag[2] - (e.clientX - drag[0]) / 90; el = Math.max(.2, Math.min(1.45, drag[3] + (e.clientY - drag[1]) / 120)); draw() });
    svg.addEventListener('pointerup', function () { drag = null }); svg.addEventListener('pointercancel', function () { drag = null });
    draw(); play();
  }

  /* ---------- 문제 화면 ---------- */
  var TXT = {
    pick: '<b>정육면체</b>를 만들 수 있는 전개도를 골라요.',
    opp: '색칠한 면과 <b>마주 보는 면</b>을 눌러요.',
    dice: '주사위는 <b>마주 보는 두 면의 눈을 더하면 7</b>이에요. 빈 면을 누르고 알맞은 눈의 수를 골라요.',
    vert: '빨간 점과 접었을 때 <b>만나는 점</b>을 모두 누르고 ‘다 골랐어요’를 눌러요.',
    edge: '빨간 모서리와 접었을 때 <b>맞닿는 모서리</b>를 눌러요.',
    len: '직육면체의 전개도예요. <b>?</b> 표시한 모서리의 길이는 몇 cm일까요?',
    miss: '면 하나가 빠졌어요. 점선 자리 가운데 어디에 면을 붙여야 <b>직육면체의 전개도</b>가 될까요?'
  };
  function draw() {
    if (raf) { cancelAnimationFrame(raf); raf = null }
    var t = P.t, h = '<p class="nt-goal">' + TXT[t] + '</p>';
    if (t === 'pick') {
      h += '<div class="nt-opts">' + P.o.map(function (o, i) {
        var a = analyze(o), cls = st.x[i] ? 'nt-x' : st.ok === i ? 'nt-good' : '', fc = {};
        if (st.x[i] && st.cl[i]) { fc[st.cl[i][0]] = 'nt-clash'; fc[st.cl[i][1]] = 'nt-clash' }
        return '<button type="button" class="nt-opt ' + cls + '" data-o="' + i + '"' + (st.x[i] ? ' aria-disabled="true"' : '') + '><span class="nt-ol">' + GA[i] + '</span>' + netSVG(a, { K: 30, faceCls: fc }) + (st.x[i] ? '<span class="nt-xm" aria-hidden="true">✕</span>' : '') + '</button>';
      }).join('') + '</div>';
    } else {
      var o = { label: '전개도' }, fc = {}, i;
      if (P.L) o.labels = (P.lb || []).map(function (x) { return [x[0], x[1], x[2] + ' cm', st.hl2 && st.hl2 === x[0] + ',' + x[1] ? 'nt-lhint' : ''] });
      if (t === 'opp') {
        fc[P.f] = 'nt-mark'; for (i in st.x) fc[i] = 'nt-xf';
        if (st.ok) fc[P.a] = 'nt-goodf';
        o.faceTab = true;
        o.faceIn = {}; for (i in st.x) o.faceIn[i] = function (r, X) { return '<text class="nt-xt" x="' + X(r[0] + r[2] / 2) + '" y="' + X(r[1] + r[3] / 2) + '">✕</text>' };
      } else if (t === 'dice') {
        o.faceTab = true; o.faceIn = {};
        for (i = 0; i < 6; i++) (function (i) {
          var v = P.v[i] || st.in[i]; fc[i] = P.v[i] ? 'nt-die' : 'nt-die nt-blank' + (st.sel === i ? ' nt-selF' : '') + (st.bad[i] ? ' nt-badF' : '') + (st.hk[i] ? ' nt-hintF' : '');
          o.faceIn[i] = function (r, X) { return v ? pipsSVG(v, r, X, P.v[i] ? '' : 'nt-pipin') : '<text class="nt-q" x="' + X(r[0] + r[2] / 2) + '" y="' + X(r[1] + r[3] / 2) + '">?</text>' };
        })(i);
      } else if (t === 'vert') {
        o.points = {}; for (var k in A.pts) o.points[k] = '';
        o.points[key(P.p)] = 'nt-pmark';
        for (k in st.pick) o.points[k] = st.ok ? 'nt-pgood' : 'nt-psel';
        for (k in st.badp) o.points[k] = 'nt-pbad';
        if (st.hf) st.hf.forEach(function (f) { fc[f] = 'nt-hintF' });
      } else if (t === 'edge' || t === 'len') {
        o.edgeHit = t === 'edge'; o.edgeCls = {};
        var e = t === 'edge' ? P.e : P.q;
        o.edgeCls[e.join()] = 'nt-emark';
        if (t === 'edge') { for (i in st.x) o.edgeCls[i] = 'nt-ex'; if (st.ok) o.edgeCls[P.a.join()] = 'nt-egood'; else if (st.he) o.edgeCls[P.a.join()] = 'nt-ehint' }
        else if (st.he) { var m = A.mate[P.q.join()]; o.edgeCls[m.join()] = 'nt-ehint' }
        if (st.hf != null) fc[st.hf] = 'nt-hintF';
        if (t === 'len') o.labels.push([P.q[0], P.q[1], st.ok ? P.a + ' cm' : '? cm', 'nt-lq']);
      } else if (t === 'miss') {
        o.extra = P.c; o.exCls = P.c.map(function (c, i) { return st.x[i] ? 'nt-cx' : st.ok && i === P.a ? 'nt-cgood' : '' });
      }
      o.faceCls = fc;
      h += '<div class="nt-stage">' + netSVG(A, o) + '</div>';
      if (t === 'dice') h += '<div class="nt-pad" role="group" aria-label="눈의 수">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<button type="button" class="nt-num" data-n="' + n + '"' + (st.sel == null || st.ok ? ' disabled' : '') + '>' + n + '</button>' }).join('') + '<button type="button" class="nt-num nt-txt" data-n="0"' + (st.sel == null || st.ok ? ' disabled' : '') + '>지우기</button></div>';
      if (t === 'vert') h += '<div class="nt-bar"><span class="nt-cnt">고른 점 <b>' + Object.keys(st.pick).length + '</b>개</span><button type="button" class="nt-btn nt-go" data-a="vchk"' + (st.ok ? ' disabled' : '') + '>다 골랐어요</button></div>';
      if (t === 'len') h += '<form class="nt-bar nt-lenf" autocomplete="off"><label>? = <input class="nt-in" type="text" inputmode="numeric" maxlength="2" aria-label="모서리의 길이(cm)"' + (st.ok ? ' disabled value="' + P.a + '"' : '') + '> cm</label><button type="submit" class="nt-btn nt-go"' + (st.ok ? ' disabled' : '') + '>확인하기</button></form>';
    }
    if (P.L && t !== 'miss') h += '<p class="nt-tip">가로·세로·높이가 서로 다른 직육면체예요. 접었을 때 맞닿는 모서리는 길이가 같아요.</p>';
    else if (P.L) h += '<p class="nt-tip">면을 붙였을 때 접어서 두 면이 겹치면 전개도가 될 수 없어요.</p>';
    h += '<div class="nt-fold3" id="ntFold"></div>';
    host.innerHTML = h;
    if (st.ok) showFold();
  }
  function showFold() {
    var box = host.querySelector('#ntFold'); if (!box) return;
    var a = A, deco = {}, cells, L = P.L || [1, 1, 1], i;
    if (P.t === 'pick') a = analyze(P.o[P.a]);
    if (P.t === 'miss') a = analyze(P.cells.concat([P.cc[P.a]]), L);
    for (i = 0; i < a.cells.length; i++) deco[i] = { cls: 'nt-c' + (i % 3) };
    if (P.t === 'opp') { deco[P.f].cls = 'nt-cmark'; deco[P.a].cls = 'nt-cgood' }
    if (P.t === 'miss') deco[5].cls = 'nt-cgood';
    if (P.t === 'dice') for (i = 0; i < 6; i++) { deco[i].pips = P.a[i]; deco[i].cls = 'nt-cdie' }
    if (P.t === 'edge' || P.t === 'len') { var e = P.t === 'edge' ? P.e : P.q, m = A.mate[e.join()]; deco[e[0]].edges = [[e[1], 'nt-e3m']]; (deco[m[0]].edges = deco[m[0]].edges || []).push([m[1], 'nt-e3g']) }
    if (P.t === 'vert') {
      var mark = function (pt, c) { A.rects.forEach(function (r, f) { corners(r).forEach(function (q, k) { if (key(q) === key(pt)) (deco[f].pts = deco[f].pts || []).push([k, c]) }) }) };
      mark(P.p, 'nt-d3m'); P.a.forEach(function (q) { mark(q, 'nt-d3g') });
    }
    box.innerHTML = '';
    view3D(box, a, deco);
  }
  function finish(byAns) {
    st.ok = true; draw();
    var w = st.wrong, T = {
      pick: '이 전개도를 접으면 정육면체가 돼요.', opp: '마주 보는 면을 찾았어요!', dice: '주사위 눈을 모두 채웠어요!',
      vert: '접었을 때 만나는 점을 모두 찾았어요!', edge: '맞닿는 모서리를 찾았어요!', len: '모서리의 길이는 ' + P.a + ' cm예요!', miss: '알맞은 자리를 찾았어요!'
    }[P.t];
    var think = {
      pick: '정육면체의 전개도는 모두 11가지예요. 몇 가지나 떠올릴 수 있나요?',
      opp: '전개도에서 마주 보는 면은 한 줄로 이어진 세 면의 양 끝인 경우가 많아요. 왜 그럴까요?',
      dice: '마주 보는 면끼리 더하면 7이 되니 1과 6, 2와 5, 3과 4가 마주 봐요.',
      vert: '정육면체의 한 꼭짓점에는 면이 몇 개 모일까요?',
      edge: '맞닿는 두 모서리로 이루어진 각은 접을 때 닫혀요. 오목하게 들어간 곳을 살펴봐요.',
      len: '직육면체에서 길이가 같은 모서리는 몇 개씩 있을까요?',
      miss: '다른 자리에 붙이면 어느 면과 겹칠지 접어 보며 확인해 봐요.'
    }[P.t];
    ctx.done((byAns ? '정답을 초록색으로 보여 줬어요.' : (w ? '틀린 횟수 ' + w + '번 · ' : '한 번에 맞혔어요! ') + T) + ' 아래에서 접어 보세요.<br><small class="nt-think">생각해 봐요: ' + think + '</small>', w);
  }
  function wrong(t) { st.wrong++; ctx.msg(t, 'bad') }
  function adjOf(f) { var o = A.opp[f]; return [0, 1, 2, 3, 4, 5].filter(function (i) { return i !== f && i !== o }) }

  function clickFace(f) {
    if (st.ok) return;
    if (P.t === 'opp') {
      if (f === P.f || st.x[f]) return;
      if (f === P.a) return finish();
      st.x[f] = 1; draw();
      wrong('그 면은 색칠한 면과 모서리 하나를 함께 쓰는 <b>이웃한 면</b>이에요. 마주 보는 면은 서로 만나지 않아요.');
    } else if (P.t === 'dice') {
      if (P.v[f]) { ctx.msg('이 면은 눈이 이미 있어요. 물음표가 있는 빈 면을 눌러요.'); return }
      st.sel = f; ctx.msg(''); draw(); var b = host.querySelector('.nt-num'); if (b) b.focus();
    }
  }
  function diceNum(n) {
    if (st.sel == null || st.ok) return;
    st.in[st.sel] = n || 0; delete st.bad[st.sel];
    var blanks = [0, 1, 2, 3, 4, 5].filter(function (i) { return !P.v[i] }), nxt = blanks.filter(function (i) { return !st.in[i] })[0];
    st.sel = nxt === undefined ? null : nxt;
    if (blanks.every(function (i) { return st.in[i] })) {
      var bad = blanks.filter(function (i) { return st.in[i] !== P.a[i] });
      if (!bad.length) return finish();
      bad.forEach(function (i) { st.bad[i] = 1 }); st.sel = bad[0]; draw();
      return wrong('빨간 테두리 면을 다시 생각해 봐요. 그 면과 마주 보는 면의 눈과 더해서 7이 되어야 해요.');
    }
    draw();
  }
  function onClick(e) {
    var t;
    if ((t = e.target.closest('.nt-opt'))) {
      var i = +t.dataset.o; if (st.ok || st.x[i]) return;
      if (i === P.a) { st.okPick = 1; return finish() }
      st.x[i] = 1; st.cl[i] = clashPair(P.o[i]); draw();
      return wrong(GA[i] + ' 전개도는 접으면 진하게 칠한 <b>두 면이 겹쳐요</b>. 정육면체의 면은 6개가 모두 달라야 해요.');
    }
    if ((t = e.target.closest('.nt-face'))) return clickFace(+t.dataset.f);
    if ((t = e.target.closest('.nt-num'))) return diceNum(+t.dataset.n);
    if ((t = e.target.closest('.nt-cand'))) {
      var c = +t.dataset.c; if (st.ok || st.x[c]) return;
      if (c === P.a) return finish();
      st.x[c] = 1; draw();
      return wrong(GA[c] + ' 자리에 붙이면 접었을 때 <b>다른 면과 겹쳐요</b>. 다른 자리를 생각해 봐요.');
    }
    if ((t = e.target.closest('.nt-pt'))) {
      if (st.ok) return; var k = t.dataset.p; if (k === key(P.p)) return;
      if (st.pick[k]) delete st.pick[k]; else st.pick[k] = 1; st.badp = {}; ctx.msg(''); return draw();
    }
    if ((t = e.target.closest('.nt-edge')) && P.t === 'edge') {
      if (st.ok) return; var ek = t.dataset.e;
      if (ek === P.e.join() || st.x[ek]) return;
      if (ek === P.a.join()) return finish();
      st.x[ek] = 1; draw();
      return wrong('그 모서리는 빨간 모서리와 맞닿지 않아요. 빨간 모서리의 끝점과 만나는 점을 먼저 찾아봐요.');
    }
    if ((t = e.target.closest('[data-a="vchk"]'))) {
      if (st.ok) return;
      var want = {}; P.a.forEach(function (q) { want[key(q)] = 1 });
      var picked = Object.keys(st.pick), bad = picked.filter(function (k) { return !want[k] }), miss = Object.keys(want).filter(function (k) { return !st.pick[k] });
      if (!picked.length) { ctx.msg('먼저 만나는 점을 눌러 골라요.'); return }
      if (!bad.length && !miss.length) return finish();
      st.badp = {}; bad.forEach(function (k) { st.badp[k] = 1; delete st.pick[k] }); draw();
      return wrong((bad.length ? '빨갛게 바뀐 점은 만나지 않아요. ' : '') + (miss.length ? '아직 찾지 못한 점이 ' + miss.length + '개 있어요.' : '나머지는 맞아요!'));
    }
  }
  function onSubmit(e) {
    if (!e.target.closest('.nt-lenf')) return; e.preventDefault();
    if (st.ok) return;
    var inp = host.querySelector('.nt-in'), v = (inp.value || '').trim();
    if (!/^\d+$/.test(v)) { ctx.msg('길이를 숫자로 써요.'); inp.focus(); return }
    if (+v === P.a) return finish();
    wrong(v + ' cm가 아니에요. ? 모서리와 접었을 때 맞닿는 모서리나, 같은 면에서 마주 보는 변을 찾아봐요.'); inp.select();
  }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !P) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList && e.target.classList.contains('nt-face')) { e.preventDefault(); clickFace(+e.target.dataset.f); return }
    if (P.t === 'dice' && /^[1-6]$/.test(e.key) && st.sel != null) { e.preventDefault(); diceNum(+e.key) }
  }
  document.addEventListener('keydown', onKey);

  window.CRG = {
    render: function (h, p, c) {
      if (raf) { cancelAnimationFrame(raf); raf = null }
      host = h; P = p; ctx = c;
      A = p.t === 'pick' ? null : analyze(p.cells, p.L);
      st = { x: {}, cl: {}, wrong: 0, ok: false, sel: null, in: {}, bad: {}, hk: {}, pick: {}, badp: {}, hn: 0 };
      if (p.t === 'dice') st.sel = [0, 1, 2, 3, 4, 5].filter(function (i) { return !p.v[i] })[0];
      draw();
      host.onclick = onClick; host.onsubmit = onSubmit;
    },
    hint: function () {
      if (st.ok) return false;
      var t = P.t, i;
      if (t === 'pick') {
        var w = [0, 1, 2, 3].filter(function (i) { return i !== P.a && !st.x[i] });
        if (w.length <= 1) return false;
        i = w[0]; st.x[i] = 1; st.cl[i] = clashPair(P.o[i]); draw();
        ctx.msg('💡 ' + GA[i] + ' 전개도는 접으면 진하게 칠한 두 면이 겹쳐서 지웠어요.'); return true;
      }
      if (t === 'opp') {
        var adj = adjOf(P.f).filter(function (i) { return !st.x[i] });
        if (adj.length <= 1) return false;
        st.x[adj[0]] = 1; draw();
        ctx.msg('💡 ✕ 표시한 면은 색칠한 면과 이웃해 있어서 마주 보지 않아요.'); return true;
      }
      if (t === 'dice') {
        var bl = [0, 1, 2, 3, 4, 5].filter(function (i) { return !P.v[i] && st.in[i] !== P.a[i] });
        if (bl.length <= 1) return false;
        i = bl[0]; st.in[i] = P.a[i]; st.hk[i] = 1; delete st.bad[i];
        if (st.sel === i) st.sel = bl[1];
        draw(); ctx.msg('💡 초록 면을 채웠어요. 이 면의 눈과 마주 보는 면의 눈을 더하면 7이에요.'); return true;
      }
      if (t === 'vert') {
        if (!st.hf) {
          var fs = {}; P.a.forEach(function (q) { A.rects.forEach(function (r, f) { corners(r).forEach(function (c) { if (key(c) === key(q)) fs[f] = 1 }) }) });
          A.rects.forEach(function (r, f) { corners(r).forEach(function (c) { if (key(c) === key(P.p)) fs[f] = 1 }) });
          st.hf = Object.keys(fs).map(Number); draw();
          ctx.msg('💡 빨간 점은 초록으로 칠한 면들의 꼭짓점이 모이는 곳이에요. 이 면들이 접혀서 만나는 모습을 떠올려 봐요.'); return true;
        }
        var left = P.a.filter(function (q) { return !st.pick[key(q)] });
        if (left.length <= 1) return false;
        st.pick[key(left[0])] = 1; st.badp = {}; draw();
        ctx.msg('💡 만나는 점 하나를 골라 두었어요.' + (left.length > 1 ? ' 나머지도 찾아봐요.' : ' 이제 ‘다 골랐어요’를 눌러요.')); return true;
      }
      if (t === 'edge') {
        if (st.hf == null) { st.hf = P.a[0]; draw(); ctx.msg('💡 맞닿는 모서리는 초록으로 칠한 면에 있어요.'); return true }
        if (!st.he) { st.he = 1; draw(); ctx.msg('💡 점선으로 빛나는 모서리를 눌러 보세요.'); return true }
        return false;
      }
      if (t === 'len') {
        if (!st.he) { st.he = 1; draw(); ctx.msg('💡 ? 모서리는 접었을 때 초록 점선 모서리와 맞닿아요. 두 모서리의 길이는 같아요.'); return true }
        if (!st.hl2) {
          var lb = P.lb.filter(function (x) { return x[2] === P.a })[0]; if (!lb) return false;
          st.hl2 = lb[0] + ',' + lb[1]; draw(); ctx.msg('💡 빛나는 길이를 적은 모서리와 ? 모서리는 상자에서 같은 방향(가로·세로·높이 가운데 하나)이에요.'); return true;
        }
        return false;
      }
      if (t === 'miss') {
        var wc = [0, 1, 2, 3].filter(function (i) { return i !== P.a && !st.x[i] });
        if (wc.length <= 1) return false;
        st.x[wc[0]] = 1; draw(); ctx.msg('💡 ' + GA[wc[0]] + ' 자리에 붙이면 다른 면과 겹쳐서 지웠어요.'); return true;
      }
      return false;
    },
    reveal: function () {
      if (st.ok) return;
      if (P.t === 'vert') { st.pick = {}; P.a.forEach(function (q) { st.pick[key(q)] = 1 }) }
      if (P.t === 'dice') { for (var i = 0; i < 6; i++) if (!P.v[i]) st.in[i] = P.a[i]; st.bad = {} }
      finish(true);
    }
  };
})();
