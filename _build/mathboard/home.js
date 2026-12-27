(function () {
  var Q = document.getElementById('fam'), A = FA, R = A.R, wide = innerWidth > innerHeight && innerWidth > 900, d = {}, S = {}, i;
  Q.insertAdjacentHTML('afterbegin', A.DEF + A.land(5, wide ? [[20, 640, 1], [1585, 660, 1.1], [1570, 60, .9], [545, 640, .7], [1060, 690, .75], [540, 40, .6]] : [[1300, 860, .8], [330, 40, .6]], wide ? [['M-40 800C340 700 470 850 820 790S1310 700 1660 800', 104]] : []));
  try { d = JSON.parse(localStorage.getItem('hj-board-v1') || '{}') } catch (e) { }
  var F = { 2: 1, 7: 1, 9: 2, 11: 2, 14: 1, 15: 2, 16: 1, 20: 2, 21: 1, 27: 2, 28: 2, 30: 2, 33: 1 }, P = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 49, 54, 56, 63, 64, 72, 81];
  S.product = '<svg viewBox="-10 -10 560 566">' + R(-9, -9, 558, 562, '#6F8F47', 18, 'opacity=".75"') + P.map(function (v, k) { return A.bed(k % 6 * 90, Math.floor(k / 6) * 90, 90, v, F[k] || 0) }).join('') + '</svg>';
  S.fifteen = '<svg viewBox="-186 -186 372 376">' + R(-184, -178, 368, 366, '#C9AC74', 24) + R(-184, -184, 368, 366, '#E2CD9C', 24) + [4, 9, 2, 3, 5, 7, 8, 1, 6].map(function (v, k) { return A.G((k % 3 - 1) * 118, (Math.floor(k / 3) - 1) * 118, 1.04, [-3, 2, 0, 3, -2, 1, 2, -1, 3][k], A.crate(v, { 9: 2, 7: 2, 2: 1, 8: 1 }[v] || 0)) }).join('') + '</svg>';
  var s = 160, E = [[0, 0, 1, 0, 1], [0, 0, 0, 1, 1], [1, 0, 1, 1, 2], [0, 1, 1, 1, 2], [2, 0, 3, 0, 2], [1, 1, 2, 1, 1], [2, 1, 3, 1, 1], [2, 1, 2, 2, 1], [3, 1, 3, 2, 1], [2, 2, 3, 2, 2], [1, 2, 2, 2, 1], [0, 2, 0, 3, 1], [1, 2, 1, 3, 2], [2, 2, 2, 3, 1], [0, 3, 1, 3, 2], [1, 3, 2, 3, 1]], b = R(-37, -30, 554, 554, '#5f7d3c', 26, 'opacity=".5"') + R(-40, -40, 560, 556, '#B2CC86', 26);
  for (i = 0; i < 9; i++) b += R(i % 3 * s + 6, Math.floor(i / 3) * s + 6, s - 12, s - 12, i % 2 ? '#A9C57B' : '#BBD491', 7);
  b += A.sheep(74, 82, 1.5, -14, 2) + A.sheep(396, 240, 1.5, 14, 1) + A.sheep(234, 402, 1.5, 4, 1);
  E.forEach(function (e) { b += A.fence(e[0] * s, e[1] * s, e[2] * s, e[3] * s, e[4], 15) }); for (i = 0; i < 16; i++) b += A.post(i % 4 * s, Math.floor(i / 4) * s, 14);
  S.dots = '<svg viewBox="-42 -42 564 570">' + b + '</svg>';
  [].forEach.call(Q.querySelectorAll('[data-g]'), function (a) { var k = a.dataset.g, r = d[k]; a.querySelector('i').innerHTML = S[k].replace('<svg ', '<svg aria-hidden="true" '); if (r && r.clear) a.querySelector('em').textContent = r.clear > 9 ? '열 단계를 모두 이겼어요' : (r.clear + 1) + '단계 할 차례' });
})();
