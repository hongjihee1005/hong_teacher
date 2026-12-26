/* 메뉴가 곧 그림판: 가운데 동그라미에 그으면 네 규칙으로 동시에 나타남. 한 쪽을 누르면 그 규칙으로 크게(그은 것을 가지고 감) */
(function () {
  'use strict';
  var B = document.getElementById('ma'), cv = B.querySelector('canvas'), pad = B.querySelector('.pad'), pc = pad.querySelector('canvas'), all = MA.load(MA.KEY, {}), mat = all.mat || 'pen', S = all.home || MA.sample(), own = !!all.home, cur = null, W, H, c, p, R, un = [], NX = [1, 5, 3, 6, 4, 7, 8, 2], SET = { mirror: { k: 1 }, mandala: { n: 8 }, tile: { t: 'slide' } };
  function keep() { all = MA.load(MA.KEY, {}); all.mat = mat; if (own) all.home = S; else delete all.home; MA.save(MA.KEY, all) }
  function quad(k, x, y, w, h, fast) {
    var id = ['mirror', 'mandala', 'tile', 'string'][k], L = S.concat(cur ? [cur] : []), sx = k & 1 ? 1 : -1, sy = k > 1 ? 1 : -1, cx = x + w / 2 + sx * R * .3, cy = y + h / 2 + sy * R * (k > 1 ? .1 : .02), z, o, sm = W < 760, a = h; if (sm) { var y0 = k > 1 ? y + R + 10 : y + 112, y1 = k > 1 ? y + h - 96 : y + h - R - 10; cx = x + w / 2; cy = (y0 + y1) / 2; a = Math.max(60, y1 - y0) } c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = ['#FBEEE5', '#EDF2F9', '#E8F3ED', '#F2EDF7'][k]; c.fillRect(x, y, w, h);
    if (k === 0) { z = sm ? Math.min(w * .47 / 200, a * .5 / 88) : Math.min(w * .335 / 200, h * .45 / 88); c.translate(cx, cy); c.scale(z, z); c.strokeStyle = 'rgba(180,95,60,.5)'; c.lineWidth = 1.6 / z; c.lineCap = 'round'; c.setLineDash([2 / z, 8 / z]); c.beginPath(); c.moveTo(0, -h / 2 / z * .9); c.lineTo(0, h / 2 / z * .9); c.stroke(); c.setLineDash([]); o = [1, 0, 0, 1, 104, 0] }
    if (k === 1) { z = (sm ? Math.min(w * .47, a * .5) : Math.min(w * .42, h * .49)) / 200; c.translate(cx, cy); c.scale(z, z); o = [1, 0, 0, 1, 0, -112] }
    if (k === 2) { var g = Math.max(78, Math.min(w, h) * .3); z = g / MA.TS; c.translate(cx, cy); c.scale(z, z); o = [.68, 0, 0, .68, 0, 0] }
    if (k === 3) { z = (sm ? Math.min(w * .45, a * .5) : Math.min(w * .4, h * .47)) / 92; c.translate(cx, cy); c.scale(z, z); L.forEach(function (s) { MA.web(c, s, sm ? 34 : 46, 2, (sm ? .8 : 1.1) / z, (sm ? 1.4 : 2.1) / z) }); c.restore(); return }
    var T = MA.rule(id, SET[id], w / z, h / z).map(function (t) { return MA.mul(t, o) }); L.forEach(function (s) { MA.draw(c, s, T, z, fast || s === cur, mat) }); c.restore();
  }
  function draw(fast) {
    var w = W / 2, h = H / 2; c.clearRect(0, 0, W, H); quad(0, 0, 0, w, h, fast); quad(1, w, 0, W - w, h, fast); quad(2, 0, h, w, H - h, fast); quad(3, w, h, W - w, H - h, fast);
    p.clearRect(0, 0, 2 * R, 2 * R); p.save(); p.translate(R, R); p.scale(R / 118, R / 118); S.concat(cur ? [cur] : []).forEach(function (s) { MA.draw(p, s, [[1, 0, 0, 1, 0, 0]], R / 118, false, mat) }); p.restore();
    B.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === mat)) }); B.querySelector('.say').textContent = S.length || cur ? own ? '' : R < 175 ? '여기에 그어요' : '본보기예요. 여기에 그어 보세요' : '여기에 그어 보세요'; B.querySelector('.un').disabled = !un.length; B.querySelector('.cl').hidden = !own || !S.length;
  }
  function size() { W = B.clientWidth; H = B.clientHeight; R = pad.clientWidth / 2; if (!W || !R) return; c = MA.fit(cv, W, H); p = MA.fit(pc, 2 * R, 2 * R); draw() }
  function at(e) { var r = pc.getBoundingClientRect(), x = (e.clientX - r.left - R) * 118 / R, y = (e.clientY - r.top - R) * 118 / R, d = Math.hypot(x, y); if (d > 112) { x *= 112 / d; y *= 112 / d } return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] }
  var wait = 0;
  MA.pen(pc, function (k, e) {
    var q = at(e); if (k === 'start') { un.push([S, own]); if (!own) { S = []; own = true } cur = { m: mat, c: NX[S.length % NX.length], w: 1, p: q }; draw(true); return } if (!cur) return;
    if (k === 'move') { var n = cur.p.length; if (Math.hypot(q[0] - cur.p[n - 2], q[1] - cur.p[n - 1]) > 1.6) { cur.p.push(q[0], q[1]); delete cur._o; delete cur._c; delete cur._t; if (!wait) wait = requestAnimationFrame(function () { wait = 0; draw(true) }) } return }
    S = S.concat([{ m: mat, c: cur.c, w: 1, p: cur.p }]); cur = null; keep(); draw();
  });
  B.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) return; if (b.dataset.m) { mat = b.dataset.m; keep(); draw() } if (b.classList.contains('un') && un.length) { var u = un.pop(); S = u[0]; own = u[1]; keep(); draw() } if (b.classList.contains('cl')) { un.push([S, own]); S = []; keep(); draw() }
    if (b.dataset.go) { e.preventDefault(); keep(); if (own && S.length) { all.seed = S.map(function (s) { return { m: mat, c: s.c, w: s.w, p: s.p } }); MA.save(MA.KEY, all) } location.href = b.dataset.go + '.html' + (own && S.length ? '#seed' : '') }
  });
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(size, 80) }); addEventListener('pageshow', function (e) { if (e.persisted) { all = MA.load(MA.KEY, {}); mat = all.mat || mat; draw() } }); size();
})();
