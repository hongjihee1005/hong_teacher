/* 어림 놀이 다섯. make(단계) → 한 판: {q 물음, max·step 줄자, unit, real, svg() 장면, ov() 확인한 뒤 덧그림, why} (2026-12-27) */
var EGAMES = (function () {
  var A = EA, rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)) }, mk = function () { return A.P === 'mk' }, T = A.T, R = A.R, f1 = A.f1;
  function label(x, y, t, s) { return T(x, y, t, s || 24, '#26323A', 'middle', 'stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round"') }
  /* 두 변이 만드는 그림이 늘 화면 안에 들어오게 크기와 자리를 정함 */
  function fit(b, a, tail) {
    var P = [[0, 0], A.pt(0, 0, b, 1), A.pt(0, 0, b + a, 1)], d, i, u = Math.PI / 180;
    P = [[0, 0]]; for (i = 0; i <= 20; i++) { d = (b + a * i / 20) * u; P.push([Math.cos(d), -Math.sin(d)]); d = (b + 9 * i) * u; P.push([.72 * Math.cos(d), -.72 * Math.sin(d)]) } if (tail) { d = (b + a / 2 + 180) * u; P.push([tail * Math.cos(d), -tail * Math.sin(d)]) }
    var x = P.map(function (p) { return p[0] }), y = P.map(function (p) { return p[1] }), x0 = Math.min.apply(0, x), x1 = Math.max.apply(0, x), y0 = Math.min.apply(0, y), y1 = Math.max.apply(0, y), r = Math.min(330, 900 / (x1 - x0), 372 / (y1 - y0));
    return { x: f1(600 - r * (x0 + x1) / 2), y: f1(210 - r * (y0 + y1) / 2), r: f1(r) };
  }
  return {
    length: { name: '길이', lv: ['2~6개만큼 딱 떨어지는 길이', '3~14개만큼, 반 개도 나와요', '8~20개만큼, 시작하는 곳도 달라요'], make: function (lv) {
      var u = lv === 0 ? rnd(56, 72) : lv === 1 ? rnd(36, 60) : rnd(24, 34), n = lv === 0 ? rnd(2, 6) : lv === 1 ? rnd(3, 14) + rnd(0, 1) / 2 : rnd(8, 19) + rnd(0, 1) / 2, x0 = lv === 2 ? rnd(60, 160) : 20, k = Math.min(2.2, 1150 / (x0 + u * n)), U = u * k, L = U * n, X = 20 + x0 * k * .6;
      return { real: n, max: [10, 20, 25][lv], step: .5, unit: function () { return mk() ? '개' : '마리' }, q: function () { return mk() ? '초록 리본은 빨간 리본 몇 개만큼 길까요?' : '뱀은 애벌레 몇 마리만큼 길까요?' },
        svg: function () { return mk() ? A.ground(205) + '<path d="M' + f1(X) + ' 60v26M' + f1(X + U) + ' 60v26" stroke="#8A6540" stroke-width="3"/>' + A.ribbon(X, 84, U, 40, A.C[0]) + label(X + U / 2, 158, '빨간 리본 1개') + A.ribbon(X, 262, L, 46, A.C[2]) : A.ground(130) + A.worm(X, 82, U) + label(X + U / 2, 146, '애벌레 1마리') + A.snake(X, 276, L, 50) },
        ov: function () { var s = '', i, id = 'cl' + rnd(1, 1e6), y = mk() ? 322 : 344; for (i = 0; i < Math.ceil(n); i++) s += mk() ? A.ribbon(X + i * U + 1.5, y, U - 3, 30, A.C[0]) : A.worm(X + i * U, y, U); return '<clipPath id="' + id + '"><rect x="' + (X - 4) + '" y="' + (y - 60) + '" width="' + f1(L + 4) + '" height="160"/></clipPath><g clip-path="url(#' + id + ')">' + s + '</g>' },
        why: '하나를 머릿속으로 옮겨 가며 세거나, 반까지 몇 개인지 세고 두 배 해 보세요.' };
    } },
    angle: { name: '각도', lv: ['10°씩 차이 나는 각, 한 변이 늘 가로', '아무 각이나, 돌아간 각도 나와요', '늘 돌아가 있고 별을 더 엄격하게 줘요'], score: function (m, r, lv) { var e = Math.abs(m - r), t = [[7, 15, 30], [5, 12, 25], [3, 8, 15]][lv]; return e <= t[0] ? 3 : e <= t[1] ? 2 : e <= t[2] ? 1 : 0 }, make: function (lv) {
      var a = lv === 0 ? rnd(2, 16) * 10 : rnd(10, 170), rot = lv === 0 ? 0 : lv === 2 ? rnd(-70, 70) : rnd(0, 1) ? 0 : rnd(-40, 40), n = Math.max(3, Math.round(a / rnd(13, 19))), F = fit(rot, a), B = fit(rot, a, .42), cr = f1(rot * .28);
      return { real: a, max: 180, step: 1, unit: function () { return '°' }, q: function () { return mk() ? '부채를 몇 도 펼쳤을까요?' : a <= 70 ? '악어가 입을 몇 도 벌렸을까요?' : '두 가지가 몇 도 벌어졌을까요?' },
        svg: function () { return mk() ? A.ground(330) + A.fan(F.x, F.y, F.r, rot, a, n) : a <= 70 ? A.ground(220) + A.croc(480, 318, 1, a, cr) : A.ground(300) + A.branch(B.x, B.y, B.r, rot, a) },
        ov: function () { return mk() ? A.proto(F.x, F.y, f1(F.r * .72), rot, a, 1) : a <= 70 ? A.proto(480, 318, 230, 180 - cr, a, -1) : A.proto(B.x, B.y, f1(B.r * .72), rot, a, 1) },
        why: a < 90 ? '90°보다 작은 예각이에요. 90°의 반인 45°와도 견주어 보세요.' : a > 90 ? '90°보다 큰 둔각이에요. 90°에서 얼마나 더 벌어졌는지 보세요.' : '꼭 90°, 직각이에요.' };
    } },
    count: { name: '개수', lv: ['8~40개를 4초 동안', '15~160개를 3초 동안', '80~300개를 2초 동안'], make: function (lv) {
      var n = lv === 0 ? rnd(8, 40) : lv === 1 ? rnd(15, 160) : rnd(80, 300), J = [], B = [], S = [], i, r = 27, room = 1.06 + Math.random() * .55, col = function () { return A.C[rnd(0, 5)] };
      while (Math.floor(316 / (2 * r)) * Math.floor(312 / (1.8 * r)) < n * room) r -= .5;
      var per = Math.floor(316 / (2 * r)), w0 = 316 - per * 2 * r;
      for (i = 0; i < n; i++) { var y = Math.floor(i / per); J.push([442 + r + i % per * 2 * r + (y % 2) * w0 + (Math.random() - .5) * 1.6, 388 - r - y * 1.8 * r, col()]) }
      var gap = Math.min(120, .62 * Math.sqrt(850 * 270 / n)), z = f1(Math.min(.8, gap / 78) * 100) / 100, k = 0, p;
      while (B.length < n && k++ < 60000) { p = [rnd(320, 1160), rnd(30, 296)]; if (B.every(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) > gap })) B.push(p); else if (k % 6000 === 0) gap *= .92 }
      B.sort(function (a, b) { return a[0] - b[0] }); var sg = Math.min(gap, 54), bc = ['#3E5C76', '#55768F', '#2F4A62'];
      for (i = 0; i < 10; i++) { var t = i * 2.4, d = sg * .62 * Math.sqrt(i + .3); S.push([140 + d * Math.cos(t), 170 + d * Math.sin(t)]) }
      function birds(re) { return B.map(function (q, i) { var g = Math.floor(i / 10); return A.bird(q[0], q[1], z, re ? (g % 2 ? '#C75B4C' : '#2C6497') : bc[i % 3]) + (re && (i % 10 === 9 || (i === n - 1 && n % 10 > 2)) ? label(q[0], q[1] - 12, i + 1, 21) : '') }).join('') }
      function candy(re) { return J.map(function (q, i) { return A.ball(q[0], q[1], r, re ? (Math.floor(i / 10) % 2 ? A.C[3] : A.C[1]) : q[2]) }).join('') + (re ? J.map(function (q, i) { return i % 10 === 9 || (i === n - 1 && n % 10 > 2) ? label(q[0], q[1] + 7, i + 1, Math.max(15, Math.min(24, r * 1.1))) : '' }).join('') : '') }
      function scene(re) {
        if (mk()) { var pl = '<ellipse cx="170" cy="352" rx="118" ry="30" fill="#FBF6EA" filter="url(#eS)"/><ellipse cx="170" cy="348" rx="96" ry="21" fill="#EADFC6"/>', rr = Math.min(r, 21); [[-2, 0], [-1, 0], [0, 0], [1, 0], [-1.500, 1], [-.5, 1], [.5, 1], [-1, 2], [0, 2], [-.5, 3]].forEach(function (q) { pl += A.ball(170 + rr + q[0] * 2 * rr, 352 - rr - q[1] * 1.74 * rr, rr, A.C[Math.abs(q[0] * 2 + q[1]) % 6 | 0]) });
          return A.ground(330) + pl + label(170, 412, '이만큼이 10개') + A.glass(430, 6, 340, 392, '<g class="it">' + candy(re) + '</g>') + (re ? '' : '<g class="cv" filter="url(#eM)"><path d="M412 30Q600 -6 788 30L806 398Q776 420 744 402Q708 424 672 402Q636 424 600 402Q564 424 528 402Q492 424 456 402Q424 420 394 398Z" fill="#D9695A"/><path d="M470 20L462 404M540 12L534 404M600 10V404M660 12L666 404M730 20L738 404" stroke="#fff" stroke-opacity=".32" stroke-width="16"/><path d="M406 110H794M402 200H798M398 290H802" stroke="#fff" stroke-opacity=".32" stroke-width="16"/></g>') }
        return A.ground(340) + '<circle cx="140" cy="170" r="112" fill="#fff" opacity=".45"/>' + S.map(function (q, i) { return A.bird(q[0], q[1], z, bc[i % 3]) }).join('') + label(140, 312, '이만큼이 10마리') + '<g class="it">' + birds(re) + '</g>' + (re ? '' : '<g class="cv" fill="#fff" filter="url(#eS)"><ellipse cx="740" cy="250" rx="440" ry="72"/><circle cx="450" cy="200" r="112"/><circle cx="640" cy="140" r="142"/><circle cx="850" cy="150" r="138"/><circle cx="1030" cy="196" r="116"/></g>') }
      return { real: n, max: [60, 200, 400][lv], step: 1, look: [4, 3, 2][lv], unit: function () { return mk() ? '개' : '마리' }, q: function (st) { return st === 'look' ? (mk() ? '사탕이 ' : '새가 ') + [4, 3, 2][lv] + '초 동안만 보여요' : mk() ? '사탕이 몇 개쯤 있었을까요?' : '새가 몇 마리쯤 있었을까요?' },
        svg: function () { return scene(0) }, re: function () { return scene(1) }, why: '열씩 색을 바꾸어 보여 줬어요. 열쯤 되는 묶음을 눈에 익히고 그런 묶음이 몇 개인지 세어 보세요.' };
    } },
    time: { name: '시간', lv: ['5·10·15초, 처음 3초는 함께 세어 줘요', '5초에서 1분까지', '30초에서 1분 30초까지'], make: function (lv) {
      var L = [[5, 10, 15], [5, 10, 15, 20, 30, 45, 60], [30, 45, 60, 75, 90]][lv], s = L[rnd(0, L.length - 1)];
      return { real: s, max: [30, 90, 120][lv], step: .1, clock: true, help: lv === 0, unit: function () { return '초' }, q: function () { return mk() ? '만두를 ' + s + '초 동안 쪄요. 다 되었다 싶을 때 멈춰요' : '달팽이가 풀숲을 ' + s + '초 동안 지나가요. 나올 때 멈춰요' },
        svg: function () { return mk() ? A.ground(300) + A.steam(600, 130) + A.steamer(600, 252, 1.45) : A.ground(250) + '<g class="sn">' + A.snail(210, 318, 1) + '</g>' + A.bush(330, 372, 560) },
        re: function (m) { var p = m / s; return mk() ? A.ground(300) + A.steamer(560, 252, 1.45, 1) : A.ground(250) + '<g opacity=".55">' + A.bush(330, 372, 560) + '</g>' + A.snail(f1(Math.min(1080, 330 + 640 * p)), 318, 1) },
        note: function (m) { var p = m / s; return mk() ? (p < .85 ? '만두가 아직 덜 익었어요.' : p <= 1.15 ? '만두가 알맞게 익었어요.' : '만두를 너무 오래 쪘어요.') : (p < .85 ? '달팽이가 아직 풀숲 속에 있어요.' : p <= 1.15 ? '달팽이가 막 나왔어요.' : '달팽이가 벌써 지나갔어요.') }, why: '“하나 천, 둘 천”처럼 늘 같은 빠르기로 세면 1초에 가까워져요.' };
    } },
    calc: { name: '어림셈', lv: ['두 자리 수 더하기와 빼기', '세 자리 수 더하기와 빼기, 두 자리 수 곱하기, 나누기', '네 자리 수 더하기와 빼기, 큰 수 곱하기, 두 자리 수로 나누기'], score: function (m, r) { var e = Math.abs(m - r) / r; return e <= .08 ? 3 : e <= .2 ? 2 : e <= .4 ? 1 : 0 }, make: function (lv) {
      var t = lv === 0 ? rnd(0, 1) : rnd(0, 3), a, b, n;
      if (t === 0) { a = lv === 0 ? rnd(21, 89) : lv === 1 ? rnd(101, 899) : rnd(1001, 8999); b = lv === 0 ? rnd(21, 89) : lv === 1 ? rnd(101, 899) : rnd(1001, 8999); n = a + b }
      else if (t === 1) { a = lv === 0 ? rnd(51, 99) : lv === 1 ? rnd(501, 999) : rnd(5001, 9999); b = lv === 0 ? rnd(11, a - 20) : lv === 1 ? rnd(101, a - 50) : rnd(1001, a - 500); n = a - b }
      else if (t === 2) { do { a = lv === 1 ? rnd(12, 98) : rnd(102, 899); b = rnd(12, 98); n = a * b } while (Math.abs(Math.round(a / (lv === 1 ? 10 : 100)) * (lv === 1 ? 10 : 100) * Math.round(b / 10) * 10 - n) / n > .15) }   // 어림한 풀이가 답과 가까운 수만
      else { b = lv === 1 ? rnd(3, 9) : rnd(12, 49); n = rnd(21, 98); a = n * b + rnd(0, b - 1) }
      var op = ['+', '−', '×', '÷'][t], N = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000], i = 0; while (N[i] < n * 1.15) i++; if (n * 1.15 > N[i] * .3 && Math.random() < .4) i++; var mx = N[i], why;
      function pl(x) { return Math.pow(10, String(x).length - 1) } function ro(x, p) { return Math.round(x / p) * p }
      if (t < 2) { var p = pl(a), x, y, e; do { x = ro(a, p); y = ro(b, p); e = t ? x - y : x + y; p /= 10 } while ((e <= 0 || Math.abs(e - n) / n > .2) && p >= 1); why = a + '은 ' + x + '쯤, ' + b + '은 ' + y + '쯤 → ' + x + ' ' + op + ' ' + y + ' = ' + e }
      else if (t === 2) { x = ro(a, pl(a)); y = ro(b, 10); why = a + '은 ' + x + '쯤, ' + b + '은 ' + y + '쯤 → ' + x + ' × ' + y + ' = ' + x * y }
      else { x = Math.max(10, ro(n, 10)); why = b + ' × ' + x + ' = ' + b * x + '이니까 몫은 ' + x + '쯤' }
      why = why.replace(/(\d+)은 /g, function (_, d) { return d + (/[013678]$/.test(d) ? '은 ' : '는 ') }).replace(/(\d+)이니까/, function (_, d) { return d + (/[013678]$/.test(d) ? '이니까' : '니까') });
      return { real: n, max: mx, step: mx / (mx >= 1000 ? 200 : 100), unit: function () { return '' }, q: function () { return '계산하지 말고, 얼마쯤일까요?' + (t === 3 ? ' (몫)' : '') },
        svg: function () { var ex = a + ' ' + op + ' ' + b; return mk() ? A.ground(330) + A.basket(170, 306, 1.18, ['#C75B4C', '#DD8A3C']) + A.basket(1030, 306, 1.18, ['#DDA83F', '#7DB36A']) + '<g filter="url(#eM)">' + R(318, 40, 564, 312, '#8E5F35', 10) + R(334, 56, 532, 280, '#2F4A42', 4) + '</g>' + T(600, 232, ex, ex.length > 9 ? 92 : 112, '#FFFBEF') + '<path d="M700 356h70" stroke="#fff" stroke-width="12" stroke-linecap="round"/>' : A.ground(250) + A.frog(600, 146, 1.3) + '<g filter="url(#eM)">' + R(296, 190, 608, 176, '#FFFBF0', 14) + '</g>' + T(600, 316, ex, ex.length > 9 ? 98 : 112, A.N) + '<g fill="#86BE72" stroke="#6BA35A" stroke-width="3"><ellipse cx="410" cy="190" rx="30" ry="17"/><ellipse cx="790" cy="190" rx="30" ry="17"/></g>' },
        ov: function () { return '' }, why: why };
    } }
  };
})();
