/* 창의수학게임 › 분수 피자 가게: 진열대 피자 조각을 눌러 상자에 담아 손님 주문과 꼭 같은 양을 만듦
   문제 {o: 주문 [[자연수, 분자, 분모], …], p: 진열대 [[d, 남은 조각], …], k?: 조각 수 조건, m: 가장 적은 조각 수, s: 그 방법}
   조각을 누르면 상자로, 상자의 조각(또는 진열대의 빈 자리)을 누르면 돌아옴. 키보드: Tab으로 조각 고르고 Enter·Space, Backspace는 마지막에 담은 조각 되돌리기 */
(function () {
  'use strict';
  var NM = ['가', '나', '다', '라', '마'];
  var P, ctx, host, W, box, solved, auto = null, hintKey = '', glow = null, lvId = '';
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t } return a }
  function lcm(a, b) { return a / gcd(a, b) * b }
  function fr(n, d) { return '<span class="pz-fr"><span>' + n + '</span><span>' + d + '</span></span>' }
  function mix(w, n, d) { return n ? (w ? '<span class="pz-mx">' + w + fr(n, d) + '</span>' : fr(n, d)) : '<span class="pz-whole">' + w + '</span>' }
  function asMixed(n, d) { var g = gcd(n, d); n /= g; d /= g; return mix(Math.floor(n / d), n % d, d) }
  // 분모를 모두 L로 맞춘 정수(주문·담은 양 비교용)
  var L;
  function orderN() { return P.o.reduce(function (s, t) { return s + t[0] * L + t[1] * L / t[2] }, 0) }
  function takes() { return P.p.map(function (_, i) { return box.filter(function (b) { return b[0] === i }).length }) }
  function boxN() { var t = takes(); return P.p.reduce(function (s, q, i) { return s + t[i] * L / q[0] }, 0) }
  function single() { return P.p.every(function (q) { return q[0] === P.p[0][0] }) }

  function slice(d, j, r) {   // j번째 조각 부채꼴(위에서 시작, 시계 방향). 반원도 바르게 눌리도록 호를 두 번에 나누고, 꼭짓점을 가운데에서 아주 조금 비킴(크롬이 가운데를 지나는 가로줄에서 누름을 못 알아보던 것)
    var a0 = -Math.PI / 2 + 2 * Math.PI * j / d, a1 = a0 + 2 * Math.PI / d, am = (a0 + a1) / 2;
    var pt = function (a) { return (Math.round(r * Math.cos(a) * 100) / 100) + ' ' + (Math.round(r * Math.sin(a) * 100) / 100) };
    return 'M0.013 0.007L' + pt(a0) + 'A' + r + ' ' + r + ' 0 0 1 ' + pt(am) + 'A' + r + ' ' + r + ' 0 0 1 ' + pt(a1) + 'Z';
  }
  function tops(d, j) {   // 토핑 점(조각 가운데쯤)
    var a = -Math.PI / 2 + 2 * Math.PI * (j + .5) / d, h = '', rr = d > 8 ? [.66] : d > 4 ? [.58, .8] : [.45, .75];
    rr.forEach(function (k, n) {
      var b = a + (rr.length > 1 ? (n ? .22 : -.22) * Math.min(1, 4 / d) * (d <= 2 ? 1.6 : 1) : 0);
      h += '<circle class="pz-pep" cx="' + (40 * k * Math.cos(b)).toFixed(1) + '" cy="' + (40 * k * Math.sin(b)).toFixed(1) + '" r="' + (d > 8 ? 3.4 : 4.6) + '"/>';
    });
    return h;
  }
  function pie(i, inBox) {
    var d = P.p[i][0], h = '<svg class="pz-svg" viewBox="-50 -50 100 100" data-pi="' + i + '" data-pb="' + (inBox ? 1 : 0) + '">';
    h += '<circle class="pz-plate" r="48"/>';
    for (var j = 0; j < d; j++) {
      var st = W[i][j], here = inBox ? st === 'box' : st === 'on', g = glow && glow[0] === i && glow[1] === j && (glow[2] === 'box') === !!inBox;
      if (here) {
        h += '<g class="pz-pc' + (g ? ' pz-glow' : '') + '" data-i="' + i + '" data-j="' + j + '" data-box="' + (inBox ? 1 : 0) + '" tabindex="0" role="button" aria-label="' + NM[i] + ' 피자 조각 1/' + d + '판 ' + (inBox ? '돌려 놓기' : '담기') + '">'
          + '<path class="pz-crust" d="' + slice(d, j, 45) + '"/><path class="pz-cheese" d="' + slice(d, j, 38) + '"/>' + tops(d, j) + '</g>';
      } else {
        var ret = !inBox && st === 'box';
        h += '<path class="pz-slot' + (ret ? ' pz-taken' : '') + '" d="' + slice(d, j, 45) + '"' + (ret ? ' data-i="' + i + '" data-j="' + j + '" data-box="1" role="button" tabindex="-1" aria-label="상자에 담은 조각 돌려 놓기"' : '') + '/>';
      }
    }
    return h + '</svg>';
  }
  function orderHTML() { return P.o.map(function (t) { return '<span class="pz-term">' + mix(t[0], t[1], t[2]) + '<i>판</i></span>' }).join('<span class="pz-plus">+</span>') }
  function amountHTML() {
    var t = takes(), cnt = box.length;
    if (!cnt) return '<span class="pz-empty">아직 비어 있어요</span>';
    if (single()) {
      var d = P.p[0][0], h = fr(cnt, d) + '<i>판</i>';
      if (cnt >= d) h += '<span class="pz-eq">=</span>' + mix(Math.floor(cnt / d), cnt % d, d) + '<i>판</i>';
      return h;
    }
    var by = {}, ds = [];   // 분모별로 모음
    P.p.forEach(function (q, i) { if (t[i]) { if (!by[q[0]]) { by[q[0]] = 0; ds.push(q[0]) } by[q[0]] += t[i] } });
    ds.sort(function (a, b) { return a - b });
    var h = ds.map(function (d) { return fr(by[d], d) }).join('<span class="pz-plus">+</span>');
    var M = ds.reduce(lcm, 1), sum = ds.reduce(function (s, d) { return s + by[d] * M / d }, 0);
    if (ds.length > 1) {
      h += '<span class="pz-eq">=</span>' + ds.map(function (d) { return fr(by[d] * M / d, M) }).join('<span class="pz-plus">+</span>');
      h += '<span class="pz-eq">=</span>' + fr(sum, M);
    }
    if (gcd(sum, M) > 1 || sum > M) h += '<span class="pz-eq">=</span>' + asMixed(sum, M);
    return h + '<i>판</i>';
  }
  function draw() {
    var two = P.o.length > 1;
    var h = '<div class="pz-top"><div class="pz-order"><div class="pz-oh"><span class="pz-tag">주문서</span>' + (two ? '두 손님의 주문을 한 상자에' : '손님의 주문') + '</div>'
      + '<div class="pz-ov">' + orderHTML() + '</div>'
      + (P.k ? '<div class="pz-lim">조각을 꼭 <b>' + P.k + '개</b>로만 담아 주세요</div>' : '')
      + '</div><div class="pz-boxw"><div class="pz-box" id="pzBox"></div>'
      + '<div class="pz-amt"><span class="pz-al">지금 담은 양</span><span class="pz-av" id="pzAmt"></span></div>'
      + '<div class="pz-cnt">담은 조각 <b id="pzCnt">0</b>개</div></div></div>'
      + '<div class="pz-shelfh">진열대 <small>조각을 눌러 상자에 담아요</small></div><div class="pz-shelf" id="pzShelf"></div>';
    host.innerHTML = h; paint();
  }
  function paint() {
    var t = takes();
    host.querySelector('#pzShelf').innerHTML = P.p.map(function (q, i) {
      return '<div class="pz-pizza"><div class="pz-pw">' + pie(i, false) + '</div><div class="pz-cap"><b>' + NM[i] + '</b> ' + q[0] + '조각으로 나눈 피자</div>'
        + '<div class="pz-cap2"><span>한 조각 ' + fr(1, q[0]) + '판</span><span>남은 조각 ' + (q[1] - t[i]) + '개</span></div></div>';
    }).join('');
    var bh = '';
    P.p.forEach(function (q, i) { if (t[i]) bh += '<div class="pz-bp"><div class="pz-bw">' + pie(i, true) + '</div><div class="pz-bc">' + NM[i] + ' · ' + fr(t[i], q[0]) + '</div></div>' });
    host.querySelector('#pzBox').innerHTML = bh || '<p class="pz-bempty">상자가 비어 있어요</p>';
    host.querySelector('#pzAmt').innerHTML = amountHTML();
    host.querySelector('#pzCnt').textContent = box.length;
  }
  function add(i, j) {
    if (W[i][j] !== 'on') return;
    W[i][j] = 'box'; box.push([i, j]); glow = null; after();
  }
  function back(i, j) {
    if (W[i][j] !== 'box') return;
    W[i][j] = 'on'; box = box.filter(function (b) { return !(b[0] === i && b[1] === j) }); glow = null; after();
  }
  function after() {
    paint();
    if (auto) return;
    var a = boxN(), o = orderN();
    if (a > o) ctx.msg('주문보다 많아요! 상자의 조각을 눌러 덜어 내요.', 'bad');
    else if (a === o && P.k && box.length !== P.k) ctx.msg('양은 꼭 맞아요! 그런데 조각을 ' + P.k + '개로만 담아야 해요. 지금은 ' + box.length + '개예요.', 'bad');
    else if (a === o) finish();
    else ctx.msg('');
  }
  function finish(rev) {
    solved = true; paint();
    var n = box.length;
    if (rev) { ctx.done('이렇게 담으면 돼요. (가장 적은 조각 수 ' + P.m + '개)', n); return }
    ctx.msg('');
    ctx.done('조각 ' + n + '개로 주문만큼 꼭 맞게 담았어요! (가장 적은 조각 수 ' + P.m + '개)' + (n === P.m && lvId === 'hard' ? ' 가장 적은 조각 수로 해냈어요!' : ''), n);
  }
  // 힌트: 지금 상자와 가장 많이 겹치는 방법(조각 수 조건을 지킴)을 골라 한 걸음씩
  function plans() {
    var out = [], c = P.p.map(function () { return 0 }), o = orderN();
    (function rec(i, v, n) {
      if (v > o) return;
      if (i === P.p.length) { if (v === o && (!P.k || n === P.k)) out.push(c.slice()); return }
      for (var x = 0; x <= P.p[i][1]; x++) { c[i] = x; rec(i + 1, v + x * L / P.p[i][0], n + x) }
      c[i] = 0;
    })(0, 0, 0);
    return out;
  }
  function slotOf(i, st) { for (var j = 0; j < P.p[i][0]; j++) if (W[i][j] === st) return j; return -1 }
  window.CRG = {
    render: function (h, p, c) {
      if (auto) { clearInterval(auto); auto = null }
      host = h; P = p; ctx = c; lvId = (c.level || {}).id || ''; box = []; solved = false; hintKey = ''; glow = null;
      L = 1; P.p.forEach(function (q) { L = lcm(L, q[0]) }); P.o.forEach(function (t) { L = lcm(L, t[2]) });
      W = P.p.map(function (q) { var a = []; for (var j = 0; j < q[0]; j++) a.push(j < q[1] ? 'on' : 'gone'); return a });
      draw();
      host.onclick = function (e) {   // 누른 자리의 각도로 조각을 찾음(가운데 가로줄에서 크롬이 조각을 못 알아보는 일이 있어 그림 요소에 기대지 않음)
        if (solved || auto) return;
        var sv = e.target.closest('.pz-svg'); if (!sv) return;
        var rc = sv.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width * 100 - 50, y = (e.clientY - rc.top) / rc.height * 100 - 50;
        if (x * x + y * y > 48 * 48) return;
        var i = +sv.dataset.pi, d = P.p[i][0], a = Math.atan2(y, x) + Math.PI / 2; if (a < 0) a += 2 * Math.PI;
        var j = Math.min(d - 1, Math.floor(a / (2 * Math.PI / d)));
        if (sv.dataset.pb === '1' || W[i][j] === 'box') back(i, j); else add(i, j);
      };
      host.onkeydown = function (e) {
        if (solved || auto) return;
        var g = e.target.closest && e.target.closest('.pz-pc');
        if (g && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          var i = +g.dataset.i, j = +g.dataset.j, inb = g.dataset.box === '1';
          if (inb) back(i, j); else add(i, j);
          var nx = host.querySelector('.pz-pc[data-box="' + (inb ? 1 : 0) + '"][data-i="' + i + '"]') || host.querySelector('.pz-pc'); if (nx) nx.focus();
        } else if (e.key === 'Backspace' && box.length) { e.preventDefault(); var l = box[box.length - 1]; back(l[0], l[1]) }
      };
    },
    hint: function () {
      if (solved || auto) return false;
      var t = takes(), ps = plans(); if (!ps.length) return false;
      var best = null, bs = -Infinity;
      ps.forEach(function (s) { var sc = 0, n = 0; s.forEach(function (x, i) { sc += Math.min(x, t[i]); n += x }); sc = sc * 100 - n; if (sc > bs) { bs = sc; best = s } });
      var key = t.join(',') + '|' + box.length;
      for (var i = 0; i < t.length; i++) if (t[i] > best[i]) {
        var j = slotOf(i, 'box'); glow = [i, j, 'box']; paint(); hintKey = key;
        ctx.msg('💡 상자에서 ' + NM[i] + ' 피자 조각을 하나 덜어 내 보세요. 빛나는 조각을 누르면 돌아가요.');
        return true;
      }
      for (i = 0; i < t.length; i++) if (best[i] > t[i]) {
        var d = P.p[i][0];
        if (hintKey === key) {   // 두 번째 힌트: 조각 하나를 빛냄
          glow = [i, slotOf(i, 'on'), 'on']; paint();
          ctx.msg('💡 빛나는 조각을 눌러 상자에 담아 보세요.');
        } else {
          glow = null; paint(); hintKey = key;
          ctx.msg('💡 ' + NM[i] + ' 피자(' + d + '조각으로 나눈 피자)에서 담아 보세요. 한 조각은 1/' + d + '판이에요.' + (box.length ? '' : ' 힌트를 한 번 더 누르면 조각 하나가 빛나요.'));
        }
        return true;
      }
      return false;
    },
    reveal: function () {   // 상자를 비우고 가장 적은 조각 수 방법으로 차례로 담아 보여 줌
      if (solved || auto) return;
      box.slice().forEach(function (b) { W[b[0]][b[1]] = 'on' }); box = []; glow = null; paint();
      var q = []; P.s.forEach(function (x, i) { for (var n = 0; n < x; n++) q.push(i) });
      ctx.msg('가장 적은 조각 수로 담는 방법을 보여 줄게요…');
      var slow = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      auto = setInterval(function () {
        if (!document.body.contains(host)) { clearInterval(auto); auto = null; return }
        var i = q.shift();
        if (i === undefined) { clearInterval(auto); auto = null; finish(true); return }
        var j = slotOf(i, 'on'); W[i][j] = 'box'; box.push([i, j]); paint();
      }, slow ? 380 : 120);
    }
  };
})();
