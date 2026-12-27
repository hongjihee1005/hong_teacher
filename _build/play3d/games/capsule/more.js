  /* ===== 기계 채우기 ===== */
  function stock() {
    clear(); var t = tall(), X = K.xs = { r: 0, s: 0, put: put, off: off, test: test }, G = K.enter({ cam: { at: [0, 2.3, 0], w: t ? 4.6 : 7, h: 5.6, az: 0, pol: 1.3 }, orbit: false }); next();
    function next() { K.clear(G); live = []; X.a = []; X.d = 0; X.w = 0; X.m = machine(LV[X.r].b); G.add(X.m); fill(X.m, []); bar() }
    function cnt() { return CO.map(function (_, i) { return X.a.filter(function (k) { return k === i }).length }) }
    function bar() { K.px(ORD[X.r].t + ' <em>' + (X.r + 1) + '/6</em>', note(), CO.map(function (c, i) { return ['<i class="cp" style="background:' + c + '"></i>' + CN[i], function () { put(i) }, 'cb'] }).concat([['하나 빼기', off, 'ln'], ['시험해 보기', test, 'go']])) }
    function note() { return X.a.length ? '여덟 개 가운데 ' + X.a.length + '개를 넣었어요' : '캡슐 여덟 개를 넣어요' }
    function put(i) { if (X.d || X.a.length > 7) { if (!X.d) K.tell('여덟 개를 모두 넣었어요'); return } X.a.push(i); K.snd.put(); drop(X.m, i, X.a.length); $('ps').textContent = note() } function off() { if (X.d || !X.a.length) return; X.a.pop(); var b = X.m.b.pop(); K.free(b.o); X.m.aw = 2; K.snd.tap(); $('ps').textContent = note() }
    function test() {
      if (X.d) return; if (X.a.length < 8) { K.snd.no(); K.tell('캡슐이 여덟 개가 되게 넣어요', 'bad'); return } var o = ORD[X.r], n = cnt(); if (!o.ok(n)) { X.w = 1; K.snd.no(); K.tell(o.h, 'bad', 3400); return } X.d = 1; if (!X.w) X.s++; K.hush(); var id = run, j = 0, c = [0, 0, 0, 0];[].forEach.call($('po').children, function (b) { b.disabled = true });
      (function one() { if (id !== run) return; if (j++ >= 24) { K.snd.ok(); K.px('주문대로 되었어요!', o.e + '. 스물네 번 뽑은 결과: ' + c.map(function (v, i) { return CN[i] + ' ' + v }).join(', '), [[X.r < 5 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 6) next(); else K.fin(db, 'sk', X.s > 4 ? 3 : X.s > 2 ? 2 : 1, '가능성을 잘 만들었어요', '<p>여섯 가지 주문 가운데 ' + X.s + '가지를 한 번에 맞췄어요.</p>', stock) }, 'go']]); return } var k = X.a[Math.random() * 8 | 0]; c[k]++; out(X.m, k, .3); K.snd.note(380 + k * 90, 0, .1, .14); spin(X.m, .1).then(one) })()
    }
  }
  /* ===== 말로 나타내기 ===== */
  function words() {
    clear(); var Q = K.shuf([[0, 8], [1, 7], [4, 4], [7, 1], [8, 0], [2, 6], [4, 2, 2], [6, 1, 1]]), t = tall(), X = K.xs = { r: 0, s: 0, say: say }, G = K.enter({ cam: { at: [0, 2.5, 0], w: t ? 4.6 : 7, h: 5.2, az: 0, pol: 1.32 }, orbit: false }); next();
    function next() { K.clear(G); live = []; var q = Q[X.r], c = X.r % 3, f = [0, 1, 2, 3].filter(function (i) { return i !== c }), a = [], i; q.forEach(function (n, j) { for (i = 0; i < n; i++) a.push(j ? f[j - 1] : c) }); X.q = q; X.c = c; X.d = 0; X.ok = q[0] === 0 ? 0 : q[0] < 4 ? 1 : q[0] === 4 ? 2 : q[0] < 8 ? 3 : 4; X.m = machine(LV[X.r % 6].b); G.add(X.m); fill(X.m, a); K.px(CN[c] + ' 캡슐이 나올 가능성은? <em>' + (X.r + 1) + '/8</em>', '한 번 뽑을 때 ' + CN[c] + '이 나올지 말로 나타내요', WORD.map(function (w, j) { return [w, function () { say(j) }] })) }
    function say(j) { if (X.d) return; X.d = 1; var ok = j === X.ok, v = [0, null, '1/2', null, 1][X.ok], q = X.q[0]; if (ok) X.s++; ok ? K.snd.ok() : K.snd.no(); shake(X.m, 1); K.px((ok ? '맞아요! ' : '아쉬워요. ') + WORD[X.ok], '여덟 개 가운데 ' + CN[X.c] + '이 ' + (q ? q + '개예요' : '없어요') + ['. 하나도 없으니 절대 나올 수 없어요', '. 반인 4개보다 적어서 나오지 않을 때가 더 많아요', '. 꼭 반이에요', '. 반인 4개보다 많아서 나올 때가 더 많아요. 하지만 다른 색도 있어요', '. 다른 색이 없으니 언제나 나와요'][X.ok] + (v !== null ? '. 수로 나타내면 ' + v + (v === '1/2' ? '이에요' : v ? '이에요' : '이에요') : ''), [[X.r < 7 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 8) next(); else K.fin(db, 'wd', X.s > 6 ? 3 : X.s > 4 ? 2 : 1, '가능성을 말로 잘 나타냈어요', '<p>여덟 번 가운데 ' + X.s + '번 맞혔어요.</p>', words) }, 'go']]) }
  }
  /* ===== 어느 기계일까: 빨강의 수가 아니라 전체 가운데 얼마인지 ===== */
  /* 문제는 할 때마다 새로: x 빨강은 적은데 가능성은 큰 것 · r 빨강 수가 같은 것 · e 가능성이 같은 것 · n 빨강도 가능성도 큰 것 */
  function mkP2() {
    var N = [4, 5, 8, 10], A = []; N.forEach(function (n) { N.forEach(function (m) { if (n >= m || m % n && n * m > 20) return; for (var a = 1; a < n; a++) for (var b = 1; b < m; b++) { var u = a / n, v = b / m, d = u - v; A.push([Math.abs(d) < 1e-9 ? 'e' : Math.abs(d) < .09 ? '' : a === b ? 'r' : (a < b) === (d > 0) ? 'x' : 'n', [a, n], [b, m]]) } }) });
    var used = {}; return K.shuf(['x', 'r', 'e', 'n', 'x', 'e']).map(function (t) { var L = K.shuf(A.filter(function (q) { return q[0] === t && !used[q.join()] })), q = L[0]; used[q.join()] = 1; return K.shuf([q[1], q[2]]) })
  }
  function pick2() {
    clear(); var Q = mkP2(), t = tall(), dx = t ? 1.45 : 2, X = K.xs = { r: 0, s: 0, say: say }, G = K.enter({ cam: { at: [0, 2.85, 0], w: t ? 6 : 9.4, h: 6.5, az: 0, pol: 1.32 }, orbit: false }); next();
    function next() { K.clear(G); live = []; X.d = 0; var q = Q[X.r], a = q[0][0] * q[1][1], b = q[1][0] * q[0][1]; X.ok = a === b ? 2 : a > b ? 0 : 1; X.M = q.map(function (c, i) { var m = machine(i ? '#16A3A0' : '#F2872B'), l = K.text('가나'[i], { s: .85, bg: '#33303F', c: '#fff', sq: 1, round: 16 }); l.position.set(0, 5.1, 0); m.add(l); m.position.x = i ? dx : -dx; G.add(m); fill(m, bag([c[0], c[1] - c[0]])); return m }); K.px('빨강이 나올 가능성이 더 큰 기계는? <em>' + (X.r + 1) + '/6</em>', '가: ' + q[0][1] + '개 가운데 빨강 ' + q[0][0] + '개, 나: ' + q[1][1] + '개 가운데 빨강 ' + q[1][0] + '개', [['가 기계', function () { say(0) }], ['나 기계', function () { say(1) }], ['같아요', function () { say(2) }]]) }
    function say(j) {
      if (X.d) return; X.d = 1; var ok = j === X.ok, q = Q[X.r], id = run, n = 0, c = [0, 0]; if (ok) X.s++; K.snd.tap();[].forEach.call($('po').children, function (b) { b.disabled = true });
      (function one() { if (id !== run) return; if (n++ < 20) { q.forEach(function (f, i) { var k = Math.random() * f[1] < f[0] ? 0 : 1; c[i] += !k; out(X.M[i], k, .3) }); K.snd.note(420, 0, .08, .1); spin(X.M[1], .1); spin(X.M[0], .1).then(one); return } ok ? K.snd.ok() : K.snd.no(); K.px((ok ? '맞아요! ' : '아쉬워요. ') + (X.ok === 2 ? '가능성이 같아요' : '가나'[X.ok] + ' 기계예요'), why(q) + '. 스무 번씩 뽑아 보니 가는 ' + c[0] + '번, 나는 ' + c[1] + '번 빨강', [[X.r < 5 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 6) next(); else K.fin(db, 'p2', X.s > 5 ? 3 : X.s > 3 ? 2 : 1, '가능성을 잘 견주었어요', '<p>여섯 번 가운데 ' + X.s + '번 맞혔어요.</p>', pick2) }, 'go']]) })()
    }
    function why(q) { var n = q[0][1], m = q[1][1], g = function (a, b) { return b ? g(b, a % b) : a }, L = n * m / g(n, m), a = q[0][0] * L / n, b = q[1][0] * L / m; return X.ok === 2 ? (a * 2 === L ? '둘 다 빨강이 전체의 반이에요' : '빨강이 전체의 ' + q[0][0] + '/' + n + ', ' + q[1][0] + '/' + m + '인데 두 분수의 크기가 같아요') : '전체를 ' + L + '개로 맞추어 생각하면 가의 빨강은 ' + a + '개, 나의 빨강은 ' + b + '개인 셈이에요' }
  }
