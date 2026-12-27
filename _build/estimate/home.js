(function () {
  var R = document.getElementById('es'), $ = function (i) { return document.getElementById(i) }, A = EA, C = A.C;
  R.insertAdjacentHTML('afterbegin', A.DEF); $('esC').innerHTML = A.CASE;
  function draw() {
    var m = A.P === 'mk', S = {}, s = '', i; R.dataset.p = A.P; $('esP').innerHTML = A.pick();
    S.length = m ? A.ribbon(150, 262, 150, 42, C[2]) + A.spool(108, 222, 1.36, C[2]) : A.snake(4, 262, 306, 40);
    S.angle = m ? A.fan(155, 296, 176, 34, 112, 8) : A.G(0, 0, 1, 0, A.croc(146, 240, .43, 34));
    if (m) for (i = 0; i < 46; i++) s += A.ball(82 + (i % 6) * 29 + (Math.floor(i / 6) % 2) * 6, 284 - Math.floor(i / 6) * 25.5, 14, C[(i * 7 + (i / 6 | 0)) % 6]); else for (i = 0; i < 24; i++) s += A.bird(155 + 17 * Math.sqrt(i * 5) * Math.cos(i * 2.4), 104 + 11 * Math.sqrt(i * 5) * Math.sin(i * 2.4), .5, ['#3E5C76', '#55768F', '#2F4A62'][i % 3]);
    S.count = m ? A.glass(62, 40, 190, 262, s) : s;
    S.time = m ? A.steamer(155, 212, .88) : A.snail(146, 240, 1.35);
    S.calc = m ? A.basket(112, 212, 1.06, ['#C75B4C', '#DD8A3C']) + '<g filter="url(#eM)" transform="rotate(5 250 200)">' + A.R(196, 108, 112, 192, '#fff', 3) + A.T(252, 158, '312', 38) + A.T(248, 200, '+ 489', 38) + '<path d="M210 218H294" stroke="#26323A" stroke-width="3"/>' + A.T(252, 270, '약 ?', 40, C[0]) + '</g>' : A.frog(155, 168, 1.1) + '<g filter="url(#eM)">' + A.R(24, 196, 262, 88, '#FFFBF0', 10) + '</g>' + A.T(155, 257, '312 + 489', 50);
    [].forEach.call(R.querySelectorAll('[data-g]'), function (a) { var g = a.dataset.g, b = 0; a.querySelector('i').innerHTML = '<svg viewBox="0 0 310 312" aria-hidden="true">' + S[g] + '</svg>'; try { var o = JSON.parse(localStorage.getItem('hj-est-best') || '{}'); [0, 1, 2].forEach(function (l) { b = Math.max(b, o[g + l] || 0) }) } catch (e) {} a.querySelector('small').textContent = b ? '별 ' + b : '' });
  }
  $('esP').addEventListener('click', function (e) { var b = e.target.closest('[data-w]'); if (b) { A.set(b.dataset.w); draw() } });
  draw();
})();
