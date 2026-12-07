/* 창의수학게임 › 불 끄기: 칸을 누르면 그 칸과 위·아래·왼쪽·오른쪽 칸의 불이 바뀜 — 모든 불을 끄면 성공
   전구 칸을 누름(키보드: 방향키로 칸 옮기기, Space·Enter로 누르기). 누른 횟수와 가장 적은 횟수를 보여 줌.
   가장 적은 풀이는 '첫 줄을 정하고 윗줄에 켜진 불 바로 아래를 누르는' 따라 누르기로 모든 풀이를 구해 고름(지금 상태 기준) */
(function () {
  'use strict';
  var P, ctx, host, n, on, hist, solved, cur, auto = null, hintCell = -1, flashT = null;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function nb(i) { var r = Math.floor(i / n), c = i % n, a = [i]; if (r > 0) a.push(i - n); if (r < n - 1) a.push(i + n); if (c > 0) a.push(i - 1); if (c < n - 1) a.push(i + 1); return a }
  function lit() { var k = 0; for (var i = 0; i < on.length; i++) if (on[i]) k++; return k }
  function best() {   // 지금 상태에서 가장 적게 누르는 풀이(칸 번호들)
    var b = null;
    for (var f = 0; f < (1 << n); f++) {
      var s = on.slice(), pr = [];
      var tg = function (i) { pr.push(i); nb(i).forEach(function (j) { s[j] = !s[j] }) };
      for (var c = 0; c < n; c++) if (f >> c & 1) tg(c);
      for (var r = 1; r < n; r++) for (c = 0; c < n; c++) if (s[(r - 1) * n + c]) tg(r * n + c);
      var ok = true; for (c = 0; c < n; c++) if (s[(n - 1) * n + c]) ok = false;
      if (ok && (!b || pr.length < b.length)) b = pr;
    }
    return b;
  }
  function draw() {
    var h = '<p class="lt-goal">불을 모두 꺼요 · 가장 적게 누르면 <b>' + P.m + '번</b></p>'
      + '<div class="lt-board" style="--n:' + n + '" role="grid" aria-label="전구 판">';
    for (var i = 0; i < n * n; i++) h += '<button type="button" class="lt-cell" data-i="' + i + '" tabindex="' + (i === cur ? 0 : -1) + '"><span class="lt-bulb"></span></button>';
    h += '</div><div class="lt-bar"><span class="lt-cnt">누른 횟수 <b id="ltMv">0</b>번</span><span class="lt-cnt">켜진 불 <b id="ltOn">0</b>개</span>'
      + '<button type="button" class="lt-btn" id="ltUndo" disabled>한 번 되돌리기</button></div>'
      + '<p class="lt-tip">칸을 누르면 그 칸과 위·아래·왼쪽·오른쪽 칸이 함께 바뀌어요. 키보드: 방향키로 옮기고 Space·Enter로 눌러요.</p>';
    host.innerHTML = h; paint();
  }
  function paint() {
    host.querySelectorAll('.lt-cell').forEach(function (el, i) {
      el.classList.toggle('lt-on', on[i]); el.classList.toggle('lt-hint', i === hintCell);
      el.setAttribute('aria-label', (Math.floor(i / n) + 1) + '줄 ' + (i % n + 1) + '번째 칸, ' + (on[i] ? '켜짐' : '꺼짐'));
      el.tabIndex = i === cur ? 0 : -1;
    });
    var e = host.querySelector('#ltMv'); if (e) e.textContent = hist.length;
    e = host.querySelector('#ltOn'); if (e) e.textContent = lit();
    e = host.querySelector('#ltUndo'); if (e) e.disabled = !hist.length || solved || !!auto;
  }
  function flash(cells) {
    if (still) return;
    cells.forEach(function (j) { var el = host.querySelector('.lt-cell[data-i="' + j + '"]'); if (el) { el.classList.remove('lt-fl'); void el.offsetWidth; el.classList.add('lt-fl') } });
  }
  function toggle(i) { var c = nb(i); c.forEach(function (j) { on[j] = !on[j] }); flash(c) }
  function press(i, byAuto) {
    if (solved || (auto && !byAuto)) return;
    toggle(i); hist.push(i); hintCell = -1; cur = i; if (!byAuto) ctx.msg(''); paint();
    if (!lit()) {
      solved = true; if (auto) { clearInterval(auto); auto = null } paint();
      var k = hist.length, t = byAuto ? '이렇게 누르면 모두 꺼져요. (가장 적은 횟수 ' + P.m + '번)'
        : k + '번 눌러서 불을 모두 껐어요!' + (k === P.m ? ' 가장 적은 횟수로 해냈어요!' : ' (가장 적은 횟수 ' + P.m + '번)');
      ctx.done(t + '<br><small class="lt-think">생각해 봐요: 같은 칸을 두 번 누르면 어떻게 될까요? 누르는 차례를 바꾸면 결과가 달라질까요?</small>', k);
    }
  }
  function focusCell(i) { cur = i; paint(); var el = host.querySelector('.lt-cell[data-i="' + i + '"]'); if (el) el.focus() }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.lt-board')) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var d = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d === undefined) return;
    var inGrid = e.target && e.target.closest && e.target.closest('.lt-board');
    e.preventDefault();
    if (!inGrid) return focusCell(cur);
    var r = Math.floor(cur / n), c = cur % n;
    if (d === -1 && c === 0 || d === 1 && c === n - 1 || d === -n && r === 0 || d === n && r === n - 1) return;
    focusCell(cur + d);
  }
  document.addEventListener('keydown', onKey);
  window.CRG = {
    render: function (h, p, c) {
      if (auto) { clearInterval(auto); auto = null }
      host = h; P = p; ctx = c; n = p.n; on = []; for (var i = 0; i < n * n; i++) on.push(false);
      p.b.forEach(function (k) { on[k] = true });
      hist = []; solved = false; cur = Math.floor(n * n / 2); hintCell = -1;
      draw();
      host.onclick = function (e) {
        var el = e.target.closest('.lt-cell'); if (el) return press(+el.dataset.i);
        if (e.target.closest('#ltUndo') && hist.length && !solved && !auto) {
          var l = hist.pop(); toggle(l); hintCell = -1; cur = l; ctx.msg('마지막으로 누른 칸을 다시 눌러 되돌렸어요.'); paint();
        }
      };
    },
    hint: function () {   // 가장 적은 풀이 가운데 아직 눌러야 할 칸 하나를 빛냄
      if (solved || auto) return false;
      var b = best(); if (!b || !b.length) return false;
      hintCell = b[0]; paint();
      ctx.msg('💡 빛나는 칸을 눌러 보세요. (여기서부터 가장 적게: ' + b.length + '번)');
      return true;
    },
    reveal: function () {   // 눌러야 할 칸을 차례로 저절로 누름
      if (solved || auto) return;
      var b = best(); if (!b) return; hintCell = -1;
      ctx.msg('가장 적게 누르는 방법을 보여 줄게요…');
      var k = 0;
      auto = setInterval(function () {
        if (!document.body.contains(host) || k >= b.length) { clearInterval(auto); auto = null; return }
        press(b[k++], true);
      }, still ? 500 : 650);
    }
  };
})();
