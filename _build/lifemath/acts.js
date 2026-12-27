/* 다섯 활동의 문제: make(단계) → {paper 종이(노란 칸 [[0]]), q 물음, ans 답들, ok(값들), hint(값들) → [글, 그림], sol → [글, 그림]} (2026-12-27) */
var LACT = (function () {
  var A = LA, won = A.won, rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)) }, pick = function (a) { return a[rnd(0, a.length - 1)] };
  function jo(w, a, b) { var c = w.charCodeAt(w.length - 1); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b) }
  function gcd(a, b) { return b ? gcd(b, a % b) : a }
  var ITEMS = [['사과', 800], ['바나나', 1500], ['우유', 1200], ['식빵', 2500], ['달걀 한 판', 6900], ['삼각김밥', 1100], ['주스', 900], ['과자', 1300], ['연필', 500], ['공책', 1500], ['아이스크림', 700], ['당근', 600]];
  var UN = [10000, 5000, 1000, 500, 100, 50, 10];
  function hm(m) { var h = Math.floor(m / 60), n = m % 60; return (h < 12 ? '오전 ' : h === 12 ? '낮 ' : '오후 ') + (h > 12 ? h - 12 : h) + '시' + (n ? ' ' + n + '분' : '') }
  function dur(m) { return ((m >= 60 ? Math.floor(m / 60) + '시간 ' : '') + (m % 60 ? m % 60 + '분' : '')).trim() }
  function stops(s, e) { var L = [s], x = Math.ceil(s / 60) * 60; if (x > s && x < e) L.push(x); else x = s; var y = x + Math.floor((e - x) / 60) * 60; if (y > x && y < e) L.push(y); L.push(e); return L }
  return {
    shop: { name: '장보기', place: '가게', at: '오전 10시', lv: ['물건 두 가지를 한 개씩', '물건 두 가지에서 네 가지를 여러 개씩', '물건 네다섯 가지에 할인 쿠폰까지'], make: function (lv) {
      var n = lv === 0 ? 2 : lv === 1 ? rnd(2, 4) : rnd(4, 5), pool = ITEMS.filter(function (x) { return lv > 0 || x[1] <= 1500 }), it = [], i;
      for (i = 0; i < n; i++) { var x = pool.splice(rnd(0, pool.length - 1), 1)[0], q = lv === 0 ? 1 : rnd(1, lv === 2 ? 4 : 3); it.push({ n: x[0], p: x[1], q: q, v: x[1] * q, a: won(x[1]) + (q > 1 ? ' × ' + q : '') }) }
      var sum = it.reduce(function (s, x) { return s + x.v }, 0), cp = lv === 2 && sum > 3000 ? pick([500, 1000, 1500]) : 0, tot = sum - cp, pay = [5000, 10000, 20000, 50000].filter(function (p) { return p >= tot })[0] || Math.ceil(tot / 10000) * 10000, ch = pay - tot;
      return { cls: 'rc', q: '모두 얼마이고, 거스름돈은 얼마일까요?', ans: [tot, ch], lab: ['모두', '거스름돈'],
        paper: '<h3>행복 가게</h3><table>' + it.map(function (x) { return '<tr><td>' + A.item(x.n) + x.n + '</td><td>' + won(x.p) + ' × ' + x.q + '</td></tr>' }).join('') + (cp ? '<tr class="cp"><td>할인 쿠폰</td><td>−' + won(cp) + '</td></tr>' : '') + '</table><dl><dt>모두</dt><dd>[[0]]원</dd><dt class="s">낸 돈</dt><dd class="s">' + won(pay) + '원</dd><dt>거스름돈</dt><dd>[[1]]원</dd></dl>',
        ok: function (v) { return [v[0] === tot, v[1] === ch] },
        hint: function (v) { return v[0] === tot ? ['낸 돈에서 모두의 값을 빼요.', A.bars(it, cp, pay, 0, 1)] : ['물건마다 값 × 개수를 구해 모두 더해요.' + (cp ? ' 쿠폰 값은 빼요.' : ''), A.bars(it, cp, pay, 0)] },
        sol: function () { return [it.map(function (x) { return won(x.p) + (x.q > 1 ? ' × ' + x.q : '') }).join(' + ') + ' = ' + won(sum) + (cp ? ', ' + won(sum) + ' − ' + won(cp) + ' = ' + won(tot) : '') + '<br>' + won(pay) + ' − ' + won(tot) + ' = ' + won(ch), A.bars(it, cp, pay, 1, 1)] } };
    } },
    change: { name: '거스름돈', place: '계산대', at: '오전 10시 30분', lv: ['천 원을 내고 몇백 원짜리 사기', '몇천 원짜리, 50원과 10원도 나와요', '가장 적은 개수로 주어야 맞아요'], make: function (lv) {
      var p = lv === 0 ? rnd(1, 9) * 100 : lv === 1 ? rnd(3, 98) * 100 + pick([0, 0, 50, 70, 30]) : rnd(11, 98) * 100 + rnd(1, 9) * 10, pay = [1000, 5000, 10000].filter(function (x) { return x > p })[0], ch = pay - p, best = [], r = ch, it = pick(['공책', '필통', '색연필', '스티커', '과자', '음료수']);
      UN.forEach(function (u) { while (r >= u) { best.push(u); r -= u } });
      var L = [p]; [100, 1000, 10000].forEach(function (u) { var x = Math.ceil(L[L.length - 1] / u) * u; if (x > L[L.length - 1] && x < pay) L.push(x) }); L.push(pay);
      return { cls: 'cs', q: '거스름돈을 만들어 건네주세요', money: UN.filter(function (u) { return u < pay }), min: lv === 2, ans: best,
        paper: '<div class="gd">' + A.item(it, 'gi') + '<div class="tg"><span>' + it + '</span><b>' + won(p) + '원</b></div></div><div class="pd"><span>받은 돈</span>' + A.money(pay) + '</div><div class="ty" id="ty" aria-live="polite"></div>',
        ok: function (v) { var s = v.reduce(function (a, b) { return a + b }, 0); return [s === ch && (lv < 2 || v.length === best.length)] },
        hint: function (v) { var s = v.reduce(function (a, b) { return a + b }, 0); return s === ch ? ['금액은 맞아요. 더 적은 개수로 줄 수 있어요. 큰 돈부터 써 보세요.', ''] : [(s > ch ? '너무 많이 줬어요. ' : '조금 모자라요. ') + '물건값에서 받은 돈까지 뛰어 보세요.', A.jumps(p, pay, null, L)] },
        sol: function () { return [won(pay) + ' − ' + won(p) + ' = ' + won(ch) + '원<br>가장 적게 주면 ' + best.length + '개예요.', A.jumps(p, pay, won, L) + '<div class="bs">' + best.map(A.money).join('') + '</div>'] } };
    } },
    recipe: { name: '요리', place: '부엌', at: '낮 12시', lv: ['1·2인분을 두 배, 세 배로', '2·4인분을 늘리거나 줄이기', '4·6·8인분을 3·5·9인분처럼 바꾸기'], make: function (lv) {
      var RC = [['핫케이크', 'cake', [['밀가루', 200, 'g'], ['우유', 150, 'mL'], ['달걀', 2, '개'], ['설탕', 30, 'g']]], ['쿠키', 'cookie', [['버터', 100, 'g'], ['설탕', 80, 'g'], ['밀가루', 180, 'g'], ['초콜릿 칩', 60, 'g']]], ['레모네이드', 'lemon', [['레몬즙', 60, 'mL'], ['물', 600, 'mL'], ['꿀', 40, 'g']]], ['과일 샐러드', 'fruit', [['사과', 2, '개'], ['바나나', 2, '개'], ['요구르트', 200, 'mL']]]], r, it, b, to, an, t = 0;
      do { r = pick(RC); it = pick(r[2]); if (lv === 0) { b = pick([1, 2]); to = b * pick([2, 3]) } else if (lv === 1) { b = pick([2, 4]); to = pick(b === 2 ? [4, 6, 8, 1] : [2, 6, 8, 12]) } else { b = pick([4, 6, 8]); to = pick([3, 5, 6, 9, 10, 12, 15].filter(function (x) { return x % b && b % x })) } an = it[1] * to / b } while (an % 1 && ++t < 400);
      if (an % 1) { to = b * 2; an = it[1] * 2 }
      var g = gcd(b, to), one = it[1] * g / b;
      return { cls: 'rp', q: to + '인분에는 ' + jo(it[0], '이', '가') + ' 얼마나 필요할까요?', ans: [an], lab: [it[0]],
        paper: '<h3>' + r[0] + '</h3>' + A.foodPic(r[1]) + '<table><tr><th>재료</th><th>' + b + '인분</th><th>' + to + '인분</th></tr>' + r[2].map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + x[1] + ' ' + x[2] + '</td><td>' + (x === it ? '[[0]] ' + x[2] : '') + '</td></tr>' }).join('') + '</table>',
        ok: function (v) { return [v[0] === an] },
        hint: function () { return [b === g ? to + '인분은 ' + b + '인분이 ' + to / b + '번 있는 거예요.' : '먼저 ' + g + '인분에 얼마인지 구해 보세요.', A.groups(r[1], b, to, it[1], it[2], g, 0)] },
        sol: function () { return [(b === g ? '' : g + '인분은 ' + it[1] + ' ÷ ' + b / g + ' = ' + one + ' ' + it[2] + '<br>') + to + '인분은 ' + (to === g ? '그대로 ' + an : one + ' × ' + to / g + ' = ' + an) + ' ' + it[2] + '<br><small>비례식 ' + b + ' : ' + it[1] + ' = ' + to + ' : ' + an + '</small>', A.groups(r[1], b, to, it[1], it[2], g, 1)] } };
    } },
    time: { name: '시간', place: '영화관', at: '오후 2시', lv: ['몇십 분 걸리는 일', '5분 단위로, 한두 시간 걸리는 일', '1분 단위로, 시작한 시각을 거꾸로 구하기도'], make: function (lv) {
      var E = [['영화', 'movie', 80, 130], ['축구 경기', 'ball', 90, 110], ['버스 여행', 'bus', 35, 150], ['도서관 공부', 'book', 40, 100], ['수영 강습', 'swim', 50, 70], ['피아노 연습', 'piano', 25, 55]], e, s, d, t;
      if (lv === 0) { e = pick(E.filter(function (x) { return x[2] <= 50 })); s = rnd(9, 15) * 60 + pick([0, 30]); d = rnd(2, 5) * 10; t = rnd(0, 1) }
      else if (lv === 1) { e = pick(E); s = rnd(9, 16) * 60 + rnd(0, 11) * 5; d = rnd(e[2] / 5, e[3] / 5) * 5; t = rnd(0, 1) }
      else { e = pick(E); s = rnd(9, 16) * 60 + rnd(1, 59); d = rnd(e[2], e[3] + 40); t = rnd(0, 2) }
      var en = s + d, X = t === 0 ? en : s, h = Math.floor(X / 60), h12 = h > 12 ? h - 12 : h, an = t === 1 ? [Math.floor(d / 60), d % 60] : [h12, X % 60], ap = h < 12 ? '오전 ' : h === 12 ? '낮 ' : '오후 ', P = stops(s, en), short = function (m) { var q = Math.floor(m / 60); return (q > 12 ? q - 12 : q) + '시' + (m % 60 ? ' ' + m % 60 + '분' : '') };
      function cell(n, i, v, b) { return '<div' + (i === t ? ' class="b"' : '') + '><span>' + n + '</span><p>' + (i === t ? b : v) + '</p></div>' }
      var two = ap + '[[0]]시 [[1]]분';
      return { cls: 'tk ' + e[1], q: ['몇 시 몇 분에 끝날까요?', '얼마 동안 했을까요?', '몇 시 몇 분에 시작했을까요?'][t], ans: an, zero: 1, lab: t === 1 ? ['시간', '분'] : ['시', '분'],
        paper: '<h3>' + A.ev(e[1]) + e[0] + '</h3><div class="rw">' + cell('시작', 2, hm(s), two) + cell('걸린 시간', 1, dur(d), '[[0]]시간 [[1]]분') + cell('끝', 0, hm(en), two) + '</div>',
        ok: function (v) { return t === 1 ? [v[0] * 60 + v[1] === d && v[1] < 60, v[0] * 60 + v[1] === d && v[1] < 60] : [v[0] === h12 || v[0] === h, v[1] === X % 60] },
        hint: function () { return [t === 0 ? '몇 시가 될 때까지 먼저 가고, 남은 시간만큼 더 가요.' : t === 1 ? '시작한 때부터 끝난 때까지 뛰어 보세요.' : '끝난 때부터 걸린 시간만큼 거꾸로 가요. 60분은 1시간이에요.', A.jumps(0, 0, t === 1 ? null : function (m, i, n) { return n === 1 || i === (t === 0 ? 0 : n - 1) ? dur(m) : '?' }, P, function (m) { return t === 0 && m === en || t === 2 && m === s ? '?' : t === 2 && m !== en ? '' : t === 0 && m !== s && m % 60 && m !== en ? '' : short(m) })] },
        sol: function () { return [t === 0 ? hm(s) + ' + ' + dur(d) + ' = ' + hm(en) : t === 1 ? hm(en) + ' − ' + hm(s) + ' = ' + dur(d) : hm(en) + ' − ' + dur(d) + ' = ' + hm(s), A.jumps(0, 0, dur, P, short)] } };
    } },
    allow: { name: '용돈 기입장', place: '내 방', at: '저녁 8시', lv: ['3일 동안, 500원 단위', '4일 동안, 100원 단위', '6일 동안, 마지막 날에 남은 돈만'], make: function (lv) {
      var IN = ['용돈', '심부름 값', '할머니께 받은 돈'], OUT = ['공책', '간식', '친구 선물', '저금', '연필', '스티커'], U = [500, 100, 10][lv], b = lv === 0 ? rnd(2, 6) * 500 : rnd(5, 30) * 100 + (lv === 2 ? rnd(1, 9) * 10 : 0), st = b, n = [3, 4, 6][lv], bl = lv === 2 ? n : rnd(1, n), rows = [], i;
      for (i = 0; i < n; i++) { var isIn = i === 0 || b < 3 * U || rnd(0, 2) === 0, m = isIn ? (lv === 0 ? rnd(1, 4) * 500 : rnd(5, 30) * 100 + (lv === 2 ? rnd(0, 9) * 10 : 0)) : Math.min(b, lv === 0 ? rnd(1, Math.max(1, Math.floor(b / 500))) * 500 : rnd(3, Math.max(3, Math.min(25, Math.floor(b / 100)))) * 100 + (lv === 2 ? rnd(0, 9) * 10 : 0)); b += isIn ? m : -m; rows.push({ d: i + 1, w: pick(isIn ? IN : OUT), i: isIn ? m : 0, o: isIn ? 0 : m, b: b }) }
      var an = rows[bl - 1].b;
      return { cls: 'nt', q: bl + '일에 남은 돈은 얼마일까요?', ans: [an], lab: ['남은 돈'],
        paper: '<h3>용돈 기입장</h3><table><tr><th>날짜</th><th>내용</th><th>들어온 돈</th><th>쓴 돈</th><th>남은 돈</th></tr><tr><td></td><td>처음 가진 돈</td><td></td><td></td><td>' + won(st) + '</td></tr>' + rows.map(function (r, i) { return '<tr' + (i >= bl ? ' class="la"' : '') + '><td>' + r.d + '일</td><td>' + r.w + '</td><td class="p">' + (r.i ? won(r.i) : '') + '</td><td class="m">' + (r.o ? won(r.o) : '') + '</td><td>' + (i === bl - 1 ? '[[0]]' : i < bl - 1 && lv < 2 ? won(r.b) : '') + '</td></tr>' }).join('') + '</table>',
        ok: function (v) { return [v[0] === an] }, hint: function () { return ['들어온 돈은 더하고, 쓴 돈은 빼요.', A.line(st, rows, bl, 0)] },
        sol: function () { return [won(st) + rows.slice(0, bl).map(function (r) { return r.i ? ' + ' + won(r.i) : ' − ' + won(r.o) }).join('') + ' = ' + won(an), A.line(st, rows, bl, 1)] } };
    } }
  };
})();
