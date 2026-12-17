/* 시계: 긴바늘·짧은바늘을 끌어 시각 맞추기(긴바늘을 돌리면 짧은바늘도 따라 움직임), 디지털 시계, 몇 분 뒤 */
window.TOOL = function (host, api) {
  var M = 9 * 60 + 30, dig = true, goal = null, R = 170, C = 200, nums = true;
  /* 오른쪽 판(2026-12-17 선생님: 메뉴들이 너무 붙어 있다): 시각 → 시간 옮기기 → 보기 → 문제 → 안내를 덩어리로 나누고 사이를 넉넉히 띄움.
     시간 옮기기 8개는 붙인 한 묶음 대신 낱낱의 단추(사이 8px), 덩어리 사이에는 가는 선. */
  host.innerHTML = '<div class="ck-wrap"><svg class="tl-svg ck-svg" viewBox="0 0 400 400" role="img" aria-label="바늘 시계"></svg><div class="ck-side">'
    + '<div class="ck-read"><p class="ck-dig tl-big"></p><p class="ck-say"></p></div>'
    + '<div class="ck-sec ck-move"><span class="tl-lab">시간 옮기기</span><div class="ck-grp">' + [['-60', '−1시간'], ['-10', '−10분'], ['-1', '−1분'], ['1', '+1분'], ['5', '+5분'], ['10', '+10분'], ['30', '+30분'], ['60', '+1시간']].map(function (x) { return '<button type="button" class="tl-btn" data-m="' + x[0] + '">' + x[1] + '</button>' }).join('') + '</div></div>'
    + '<div class="ck-sec"><span class="tl-lab">보기</span><div class="ck-opt"><button type="button" class="tl-btn" data-a="dig" aria-pressed="true">디지털 시계 보이기</button><button type="button" class="tl-btn" data-a="min" aria-pressed="true">분 숫자 보이기</button></div></div>'
    + '<div class="ck-sec ck-q"><button type="button" class="tl-btn tl-go" data-a="q">🎯 시각 맞추기 문제</button><p class="tl-msg ck-msg">바늘을 끌어서 돌려 보세요. 긴바늘을 한 바퀴 돌리면 짧은바늘은 숫자 한 칸을 가요.</p></div></div></div>';
  var svg = host.querySelector('svg'), msg = host.querySelector('.tl-msg');
  function P(deg, r) { var t = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(t), C + r * Math.sin(t)] }
  function hm(m) { m = ((m % 720) + 720) % 720; var h = Math.floor(m / 60), mi = m % 60; return [h === 0 ? 12 : h, mi] }
  /* 바늘 움직임(2026-12-17 선생님: 세 도구로 — 시계는 움직임이 가장 도움 됨): 시간 옮기기 단추를 누르면 바늘이 순간이동하지 않고 시간이 흐르듯 돌아감.
     긴바늘이 도는 동안 짧은바늘도 조금씩 따라가는 모습이 보이고, 긴바늘이 지나간 자리는 옅은 부채꼴로 남아 '몇 분 지났는지'를 보여 줌(단추를 이어 누르면 쌓임).
     끌기·문제를 내면 지나간 자리는 지워짐. 움직임 줄이기 설정이면 바로 바뀜. */
  var S = M, tw = null, sw = null, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(d) {
    var to = (tw ? tw.to : S) + d;
    if (!sw) sw = { from: tw ? tw.from0 : S };
    M = ((to % 720) + 720) % 720;
    if (reduce) { tw = null; S = to; draw(); return }
    tw = { a: S, to: to, from0: sw.from, t0: performance.now(), dur: Math.min(2400, 380 + Math.abs(to - S) * 22) };
    requestAnimationFrame(step);
  }
  function step(now) {
    if (!tw) return; var x = Math.max(0, Math.min(1, (now - tw.t0) / tw.dur)), e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    S = tw.a + (tw.to - tw.a) * e;
    if (x >= 1) { S = tw.to; tw = null } draw(); if (tw) requestAnimationFrame(step);
  }
  function stop() { tw = null; sw = null; S = M }
  function arc(a0, a1, r) { var p0 = P(a0, r), p1 = P(a1, r), big = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 1 : 0; return 'M' + C + ' ' + C + ' L' + p0[0] + ' ' + p0[1] + ' A' + r + ' ' + r + ' 0 ' + big + ' ' + sweep + ' ' + p1[0] + ' ' + p1[1] + ' Z' }
  function draw() {
    var h = '<circle cx="' + C + '" cy="' + C + '" r="' + R + '" class="ck-face"/>';
    if (sw && Math.abs(S - sw.from) > 0.01) {
      var dm = S - sw.from, full = Math.floor(Math.abs(dm) / 60), a0 = (((sw.from % 60) + 60) % 60) * 6, rem = (Math.abs(dm) % 60) * 6 * (dm > 0 ? 1 : -1);
      if (full) h += '<circle cx="' + C + '" cy="' + C + '" r="' + (R * .8) + '" class="ck-sw"/>';
      if (Math.abs(rem) > 0.05) h += '<path d="' + arc(a0, a0 + rem, R * .8) + '" class="ck-sw' + (full ? ' ck-sw2' : '') + '"/>';
    }
    for (var i = 0; i < 60; i++) { var a = P(i * 6, R - 4), b = P(i * 6, R - (i % 5 ? 12 : 22)); h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="' + (i % 5 ? 'ck-t' : 'ck-t5') + '"/>' }
    for (i = 1; i <= 12; i++) { var p = P(i * 30, R - 46); h += '<text x="' + p[0] + '" y="' + (p[1] + 11) + '" class="ck-n" text-anchor="middle">' + i + '</text>'; if (nums) { var q = P(i * 30, R + 16); h += '<text x="' + q[0] + '" y="' + (q[1] + 5) + '" class="ck-mn" text-anchor="middle">' + (i * 5 % 60) + '</text>' } }
    var Sm = ((S % 720) + 720) % 720, t = hm(tw ? Math.floor(Sm + 1e-6) : M), hd = P(Sm / 2, R * .5), md = P((Sm % 60) * 6, R * .8);
    h += '<line x1="' + C + '" y1="' + C + '" x2="' + hd[0] + '" y2="' + hd[1] + '" class="ck-hh"/><line x1="' + C + '" y1="' + C + '" x2="' + md[0] + '" y2="' + md[1] + '" class="ck-mh"/><circle cx="' + hd[0] + '" cy="' + hd[1] + '" r="14" class="ck-grab ck-gh" data-h="h"/><circle cx="' + md[0] + '" cy="' + md[1] + '" r="14" class="ck-grab ck-gm" data-h="m"/><circle cx="' + C + '" cy="' + C + '" r="8" class="ck-pin"/>';
    svg.innerHTML = h;
    var hide = goal != null;
    host.querySelector('.ck-dig').textContent = dig && !hide ? t[0] + ':' + String(t[1]).padStart(2, '0') : hide ? goal[0] + ':' + String(goal[1]).padStart(2, '0') : '';
    var gone = sw && !hide ? Math.round((tw ? tw.to : S) - sw.from) : 0, gt = Math.abs(gone) >= 60 ? Math.floor(Math.abs(gone) / 60) + '시간' + (Math.abs(gone) % 60 ? ' ' + Math.abs(gone) % 60 + '분' : '') : Math.abs(gone) + '분';
    host.querySelector('.ck-say').innerHTML = hide ? '바늘을 이 시각으로 맞춰요!' : t[0] + '시 ' + (t[1] ? t[1] + '분' : '정각') + (gone && !tw ? '<small class="ck-gone">처음보다 <b>' + gt + '</b> ' + (gone > 0 ? '뒤' : '전') + '</small>' : '');
    api.bar('시계');
    if (goal && !tw && t[0] === goal[0] && t[1] === goal[1]) { msg.innerHTML = '🎉 맞아요! <b>' + goal[0] + '시 ' + goal[1] + '분</b>이에요.'; msg.style.color = 'var(--ok)'; goal = null; setTimeout(draw, 0) }
  }
  var hand = null, last = null;
  function ang(e) { var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * 400 / r.width - C, y = (e.clientY - r.top) * 400 / r.height - C; return (Math.atan2(y, x) * 180 / Math.PI + 90 + 360) % 360 }
  svg.addEventListener('pointerdown', function (e) { var g = e.target.closest('.ck-grab'); stop(); hand = g ? g.dataset.h : 'm'; last = ang(e); svg.setPointerCapture(e.pointerId); draw() });
  svg.addEventListener('pointermove', function (e) {
    if (!hand) return; var a = ang(e), d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a;
    if (hand === 'h') M = Math.round(M + d * 2);
    if (hand === 'm') { var base = Math.floor(M / 60) * 60, mm = Math.round(a / 6) % 60; var cand = [base - 60 + mm, base + mm, base + 60 + mm]; M = cand.reduce(function (x, y) { return Math.abs(y - M) < Math.abs(x - M) ? y : x }) }
    M = ((M % 720) + 720) % 720; S = M; draw();
  });
  svg.addEventListener('pointerup', function () { hand = null });
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m) { go(+b.dataset.m); return }
    if (b.dataset.a === 'dig') { dig = !dig; b.setAttribute('aria-pressed', dig ? 'true' : 'false') }
    if (b.dataset.a === 'min') { nums = !nums; b.setAttribute('aria-pressed', nums ? 'true' : 'false') }
    if (b.dataset.a === 'q') { stop(); goal = [1 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 12) * 5]; msg.style.color = ''; msg.textContent = '디지털 시계에 나온 시각으로 바늘을 맞춰 보세요.' }
    draw();
  });
  draw();
};
