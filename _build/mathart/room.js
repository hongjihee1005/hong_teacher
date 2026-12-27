/* 규칙 하나를 크게: 왼쪽 도구, 오른쪽 그림판. 그림은 그 기기 localStorage 'hj-mathart-v1' { 화면: {s:획, o:설정} }, 다른 규칙으로 넘길 때 seed */
(function () {
  'use strict';
  var D = document, $ = function (i) { return D.getElementById(i) }, R = window.ROOM, id = R.id, all = MA.load(MA.KEY, {}), me = all[id] || {}, S = me.s || [], O = Object.assign({}, R.set, me.o || {}), un = [], mat = all.mat || 'pen', col = R.col, wd = 1, cur = null, guide = true;
  var box = $('maC'), base = $('maB'), top = $('maT'), cb, ct, W, H, z, T = [];
  if (location.hash === '#seed' && all.seed && all.seed.length) { un.push(S); var q = R.seed; S = MA.move(all.seed, q[0], q[1], q[2]); if (id === 'string') O.t = 'own'; history.replaceState(null, '', location.pathname); keep() }
  function keep() { all = MA.load(MA.KEY, {}); all[id] = { s: S, o: O }; all.mat = mat; MA.save(MA.KEY, all) }
  function mid(c) { c.save(); c.translate(W / 2, H / 2); c.scale(z, z) }
  function angle(c) {   // 각 안에 실 걸기
    var L = 520, a = O.deg * Math.PI / 180, ox = -L / 2 * (O.deg > 90 ? 1 + Math.cos(a) * .95 : 1) + (O.deg > 90 ? 30 : 0), oy = L * Math.sin(a) / 2, n = O.a, A = [], B = []; for (var i = 1; i <= n; i++) { A.push([ox + L * i / n, oy]); B.push([ox + L * i / n * Math.cos(a), oy - L * i / n * Math.sin(a)]) }
    c.strokeStyle = '#4A4640'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(A[n - 1][0], A[n - 1][1]); c.lineTo(ox, oy); c.lineTo(B[n - 1][0], B[n - 1][1]); c.stroke(); MA.net(c, A, A.map(function (_, i) { return B[n - 1 - i] }), MA.COL[O.c], 1.6, 3.4); MA.net(c, B, [], MA.COL[O.c], 1, 3.4);
  }
  function circle(c) { var n = O.n, P = []; for (var i = 0; i < n; i++) { var a = 2 * Math.PI * i / n; P.push([278 * Math.sin(a), -278 * Math.cos(a)]) } c.strokeStyle = '#CFC8BA'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 278, 0, 7); c.stroke(); MA.net(c, P, P.map(function (_, i) { return P[i * O.m % n] }), MA.COL[O.c], n > 150 ? .9 : 1.4, n > 100 ? 1.6 : 3) }
  function one(c, s, fast) { if (id === 'string') MA.web(c, s, O.p, O.m, 1.5, 3); else MA.draw(c, s, T, z, fast) }
  function back(c) { c.fillStyle = { pen: '#FFFEFB', cut: '#F5EFE3', sew: '#F1EADC' }[id === 'string' ? 'pen' : mat]; c.fillRect(0, 0, W, H); if (mat === 'sew' && id !== 'string') { c.strokeStyle = 'rgba(190,175,145,.28)'; c.lineWidth = 1; c.beginPath(); for (var i = .5; i < W; i += 4) { c.moveTo(i, 0); c.lineTo(i, H) } for (i = .5; i < H; i += 4) { c.moveTo(0, i); c.lineTo(W, i) } c.stroke() } }
  function lines(c) {   // 대칭축·나눔 선·칸(저장·인쇄에는 안 들어감)
    if (!guide || id === 'string') return; mid(c); c.strokeStyle = 'rgba(110,95,80,.42)'; c.lineWidth = 1.6 / z; c.setLineDash([2 / z, 8 / z]); c.lineCap = 'round'; c.beginPath(); var hw = W / 2 / z, hh = H / 2 / z, i, a;
    if (id === 'mirror') { c.moveTo(0, -hh); c.lineTo(0, hh); if (O.k > 1) { c.moveTo(-hw, 0); c.lineTo(hw, 0) } if (O.k > 2) { c.moveTo(-hh, -hh); c.lineTo(hh, hh); c.moveTo(-hh, hh); c.lineTo(hh, -hh) } }
    if (id === 'mandala') for (i = 0; i < O.n; i++) { a = 2 * Math.PI * (i + .5) / O.n; c.moveTo(0, 0); c.lineTo(290 * Math.sin(a), -290 * Math.cos(a)) }
    if (id === 'tile') { for (i = -20; i <= 20; i++) { a = (i + .5) * MA.TS; if (Math.abs(a) < hw) { c.moveTo(a, -hh); c.lineTo(a, hh) } if (Math.abs(a) < hh) { c.moveTo(-hw, a); c.lineTo(hw, a) } } }
    c.stroke(); c.restore();
  }
  function over() { ct.clearRect(0, 0, W, H); lines(ct); if (cur) { mid(ct); if (id === 'string') { ct.strokeStyle = MA.COL[cur.c]; ct.lineWidth = 2; ct.beginPath(); for (var i = 0; i < cur.p.length; i += 2) ct.lineTo(cur.p[i], cur.p[i + 1]); ct.stroke() } one(ct, cur, true); ct.restore() } }
  function redraw() {
    T = MA.rule(id, O, W / 2 / z, H / 2 / z); back(cb); mid(cb);
    if (id === 'string' && O.t === 'angle') angle(cb); else if (id === 'string' && O.t === 'circle') circle(cb); else S.forEach(function (s) { one(cb, s) }); cb.restore(); over(); ui();
  }
  function size() { W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; z = Math.min(W, H) / 600; cb = MA.fit(base, W, H); ct = MA.fit(top, W, H); redraw() }
  var home = null;
  function at(e) { var r = top.getBoundingClientRect(), x = (e.clientX - r.left - W / 2) / z, y = (e.clientY - r.top - H / 2) / z; if (id === 'tile') { if (!home) home = MA.cell(Math.round(x / MA.TS), Math.round(y / MA.TS), O.t); return MA.inv(home, x, y) } return [x, y] }
  MA.pen(top, function (k, e) {
    if (id === 'string' && O.t !== 'own') return;
    if (k === 'start') { home = null; var p = at(e); cur = { m: mat, c: id === 'string' ? O.c : col, w: wd, p: [p[0], p[1]] }; over(); return }
    if (!cur) return; var L = k === 'move' && e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e];
    if (k === 'move') { L.forEach(function (v) { var p = at(v), n = cur.p.length; if (Math.hypot(p[0] - cur.p[n - 2], p[1] - cur.p[n - 1]) > (id === 'tile' ? 1.4 : 2)) cur.p.push(p[0], p[1]) }); delete cur._o; delete cur._c; delete cur._t; over(); return }
    var s = cur; cur = null; s.p = s.p.map(function (v) { return Math.round(v * 10) / 10 }); if (id === 'string' && s.p.length < 6) { over(); return } un.push(S); S = S.concat([{ m: s.m, c: s.c, w: s.w, p: s.p }]); keep(); mid(cb); one(cb, S[S.length - 1]); cb.restore(); over(); ui();
  });
  function ui() {
    D.querySelectorAll('[data-o]').forEach(function (b) { b.setAttribute('aria-pressed', String(String(O[b.dataset.o]) === b.dataset.v)) });
    D.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === mat)) }); D.querySelectorAll('[data-c]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.c === (id === 'string' ? O.c : col))) }); D.querySelectorAll('[data-w]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.w === wd)) });
    D.querySelectorAll('[data-if]').forEach(function (e) { e.hidden = e.dataset.if.split(' ').indexOf(O.t) < 0 }); D.querySelectorAll('input[data-r]').forEach(function (i) { i.value = O[i.dataset.r]; i.nextElementSibling.textContent = O[i.dataset.r] + (i.dataset.r === 'deg' ? '°' : '') });
    $('maN').innerHTML = R.note(O); $('maU').disabled = !un.length; $('maX').disabled = !S.length || id === 'string' && O.t !== 'own'; $('maH').hidden = !!S.length || !!cur || id === 'string' && O.t !== 'own';
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-o],[data-s],[data-m],[data-c],[data-w],[data-go]'); if (!b) return; var d = b.dataset;
    if (d.go) { e.preventDefault(); keep(); if (S.length) { all.seed = MA.pack(S.slice(-40)); MA.save(MA.KEY, all) } location.href = d.go + '.html' + (S.length ? '#seed' : ''); return }
    if (d.o) { O[d.o] = isNaN(d.v) ? d.v : +d.v } else if (d.s) O[d.s] = Math.max(+d.min, Math.min(+d.max, O[d.s] + +d.by)); else if (d.m) mat = d.m; else if (d.c) { if (id === 'string') O.c = +d.c; else col = +d.c } else if (d.w) wd = +d.w;
    keep(); if (d.c && id !== 'string' || d.w) ui(); else redraw();
  });
  D.addEventListener('input', function (e) { var k = e.target.dataset.r; if (k) { O[k] = +e.target.value; redraw(); keep() } });
  $('maU').onclick = function () { if (un.length) { S = un.pop(); keep(); redraw() } }; $('maX').onclick = function () { un.push(S); S = []; keep(); redraw() };
  var g = $('maG'); if (g) g.onclick = function () { guide = !guide; g.setAttribute('aria-pressed', String(guide)); over() };
  $('maS').onclick = function () { var a = D.createElement('a'); a.download = 'math-art-' + id + '.png'; a.href = base.toDataURL('image/png'); D.body.appendChild(a); a.click(); a.remove() };
  $('maP').onclick = function () { $('arSheet').querySelector('img').src = base.toDataURL('image/png'); D.documentElement.classList.add('ar-printing'); var f = function () { D.documentElement.classList.remove('ar-printing'); window.removeEventListener('afterprint', f) }; window.addEventListener('afterprint', f); setTimeout(function () { window.print() }, 150) };
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(size, 80) }); size();
})();
