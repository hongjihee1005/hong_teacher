/* 메뉴: 고른 장소 위에 미션 18개 — 해낸 것은 남는 선, 남은 것은 점선 */
(function () {
  'use strict';
  var B = document.getElementById('cd'), cv = B.querySelector('canvas'), MS = window.CDM, rec = CD.load(), p = PL[rec.pl] ? rec.pl : 'sand', A = [].slice.call(B.querySelectorAll('.g a')), R = MS.map(function (m) { return CD.run(m.sol, m.start).segs });
  function next() { var s = rec.s || {}, i; for (i = 0; i < MS.length; i++)if (!s[i]) return i; return -1 }
  function draw() {
    var W = B.clientWidth, H = B.clientHeight, c = CD.size(cv, W, H), s = rec.s || {}, P = PL[p], r0 = B.getBoundingClientRect(), nx = next(); B.dataset.p = p; B.querySelector('.tl').textContent = P.t; B.style.setProperty('--ink', P.ink);
    B.querySelectorAll('[data-pl]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pl === p)) });
    A.forEach(function (a, i) { a.classList.toggle('nx', i === nx); a.querySelector('i').style.width = (s[i] || 0) + 'em'; a.setAttribute('aria-label', '미션 ' + (i + 1) + ' ' + MS[i].title + (s[i] ? ', 별 ' + s[i] + '개' : '')) });
    var me = p; CD.bg(p, function (im) { CD.car(me, function (car) {
      if (me !== p) return; CD.paint(c, im, p, W, H);
      A.forEach(function (a, i) { var q = a.querySelector('u').getBoundingClientRect(), m = q.height * .13, S = CD.map(R[i], CD.fit(CD.box([R[i]]), q.left - r0.left + m, q.top - r0.top + m, q.width - 2 * m, q.height - 2 * m)), w = Math.max(5, q.height * (i > 15 ? .052 : .085)); if (s[i]) P.trail(c, S, w); else CD.dots(c, S, P.dot, Math.max(2.6, q.height * .03), P.und); if (i === nx) CD.drive(c, car, p, S[0][0], S[0][1], MS[i].start[2], q.height * .5) });
    }) }, 1);
  }
  B.addEventListener('click', function (e) { var b = e.target.closest('[data-pl]'); if (!b) return; p = b.dataset.pl; rec = CD.load(); rec.pl = p; CD.save(rec); draw() });
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(draw, 80) }); addEventListener('pageshow', function (e) { if (e.persisted) { rec = CD.load(); draw() } }); draw(); if (document.fonts) document.fonts.ready.then(draw);
})();
