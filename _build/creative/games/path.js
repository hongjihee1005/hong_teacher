/* 창의수학게임 › 수 잇기 길: n×n 판의 모든 칸을 한 번씩 지나는 길에 1 … n²을 차례로. 이웃한 수는 가로·세로로 맞닿음 */
(function () {
  'use strict';
  var P, ctx, host, n, N, vals, sel = 0, buf = false, solved, busy, timer = null, drag = null;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function adj(a, b) { return Math.abs(((a / n) | 0) - ((b / n) | 0)) + Math.abs(a % n - b % n) === 1 }
  function given(i) { return P.g[i] > 0 }
  function where(v) { var r = []; for (var i = 0; i < N; i++) if (vals[i] === v) r.push(i); return r }
  function has(v) { return vals.indexOf(v) >= 0 }

  function draw() {
    var h = '<p class="ph-goal"><b>1</b>부터 <b>' + N + '</b>까지 한 줄로! 이어진 수는 가로나 세로로 이웃한 칸에 있어요</p>' +
      '<div class="ph-wrap n' + n + '" style="--n:' + n + '"><svg class="ph-lines" viewBox="0 0 ' + n + ' ' + n + '" aria-hidden="true"></svg><div class="ph-grid">';
    for (var i = 0; i < N; i++)
      h += '<button type="button" class="ph-cell' + (given(i) ? ' ph-giv' : '') + '" data-i="' + i + '" aria-label="' + (((i / n) | 0) + 1) + '째 줄 ' + (i % n + 1) + '째 칸"><b class="ph-v"></b></button>';
    h += '</div></div><div class="ph-pad">';
    for (var d = 1; d <= 10; d++) h += '<button type="button" class="ph-num" data-d="' + (d % 10) + '">' + (d % 10) + '</button>';
    h += '<button type="button" class="ph-num ph-txt" data-d="back">한 글자 지우기</button><button type="button" class="ph-num ph-txt" data-d="clear">칸 비우기</button></div>' +
      '<p class="ph-tip">칸을 누르고 수를 넣어요(두 자리 수는 숫자를 차례로). <b>수가 있는 칸</b>을 누른 뒤 이웃한 빈칸을 누르거나 끌면 이어지는 수가 저절로 들어가요. 키보드: 숫자 · 방향키 · Backspace</p>';
    host.innerHTML = h; paint();
  }

  function paint() {
    var bad = new Array(N).fill(false), cnt = {}, lines = '';
    vals.forEach(function (v) { if (v) cnt[v] = (cnt[v] || 0) + 1 });
    for (var i = 0; i < N; i++) {
      var v = vals[i]; if (!v) continue;
      if (cnt[v] > 1) bad[i] = true;
      [v - 1, v + 1].forEach(function (w) {   // 앞뒤 수가 판에 있는데 이웃이 아니면 빨갛게
        if (w < 1 || w > N || !cnt[w]) return;
        var ws = where(w); if (!ws.some(function (j) { return adj(i, j) })) bad[i] = true;
      });
    }
    for (var a = 1; a < N; a++) {
      if (cnt[a] !== 1 || cnt[a + 1] !== 1) continue;
      var p = vals.indexOf(a), q = vals.indexOf(a + 1); if (!adj(p, q)) continue;
      lines += '<line x1="' + (p % n + .5) + '" y1="' + (((p / n) | 0) + .5) + '" x2="' + (q % n + .5) + '" y2="' + (((q / n) | 0) + .5) + '"/>';
    }
    host.querySelector('.ph-lines').innerHTML = lines;
    host.querySelectorAll('.ph-cell').forEach(function (el, i) {
      el.querySelector('.ph-v').textContent = vals[i] || '';
      el.classList.toggle('ph-has', !!vals[i]); el.classList.toggle('ph-bad', bad[i]);
      el.classList.toggle('ph-sel', i === sel && !solved && !busy);
    });
    var left = vals.filter(function (v) { return !v }).length;
    if (!solved && !left) {
      if (vals.every(function (v, i) { return v === P.s[i] })) { solved = true; paint(); ctx.done('길 완성! 1부터 ' + N + '까지 모든 칸을 한 번씩 지났어요.') }
      else ctx.msg('칸을 다 채웠지만 이어지지 않는 곳이 있어요. 빨간 수를 살펴보세요.', 'bad');
    } else if (!solved && !busy) ctx.msg(left + '칸이 남았어요.');
  }

  function choose(i) { sel = i; buf = false; paint() }
  function put(i, v, el) { vals[i] = v; paint(); if (el !== false) pop(i) }
  function pop(i) { var el = host.querySelector('.ph-cell[data-i="' + i + '"]'); if (el && !RM) { el.classList.remove('ph-pop'); void el.offsetWidth; el.classList.add('ph-pop') } }
  // 수 칸 a에서 이웃 빈칸 b로 이어 쓸 수(dir: +1, −1, 0이면 되는 쪽)
  function follow(a, b, dir) {
    var v = vals[a]; if (!v || given(b) || vals[b] || !adj(a, b)) return 0;
    var ds = dir ? [dir] : [1, -1];
    for (var k = 0; k < ds.length; k++) { var w = v + ds[k]; if (w >= 1 && w <= N && !has(w)) return w }
    return 0;
  }
  function typeDigit(d) {
    if (solved || busy) return;
    if (given(sel)) { ctx.msg('처음부터 있던 수는 바꿀 수 없어요. 빈칸을 골라요.', 'bad'); return }
    var v = buf ? vals[sel] * 10 + d : d;
    if (buf && v > N) v = d;
    if (!v) return;
    if (v > N) { ctx.msg(N + '보다 큰 수는 넣을 수 없어요.', 'bad'); return }
    vals[sel] = v; buf = v * 10 <= N; paint();
  }
  function back() { if (solved || busy || given(sel)) return; vals[sel] = (vals[sel] / 10) | 0; buf = vals[sel] > 0; paint() }
  function clear() { if (solved || busy || given(sel)) return; vals[sel] = 0; buf = false; paint() }

  function cellAt(x, y) { var e = document.elementFromPoint(x, y); e = e && e.closest && e.closest('.ph-cell'); return e && host.contains(e) ? +e.dataset.i : -1 }
  function down(e) {
    var el = e.target.closest('.ph-cell'); if (!el || solved || busy) return;
    var i = +el.dataset.i, w = follow(sel, i, 0);
    if (w) { var dir = w - vals[sel]; put(i, w); sel = i; buf = false; paint(); drag = { last: i, dir: dir } }
    else { choose(i); drag = vals[i] ? { last: i, dir: 0 } : null }
    if (drag && e.pointerId != null && el.setPointerCapture) try { el.setPointerCapture(e.pointerId) } catch (x) {}
  }
  function move(e) {
    if (!drag || solved || busy) return;
    var i = cellAt(e.clientX, e.clientY); if (i < 0 || i === drag.last || !adj(drag.last, i)) return;
    var v = vals[drag.last];
    if (vals[i] && Math.abs(vals[i] - v) === 1 && (!drag.dir || vals[i] === v + drag.dir)) { drag.dir = vals[i] - v; drag.last = i; sel = i; paint(); return }   // 있던 수를 따라 지나감
    var w = follow(drag.last, i, drag.dir);
    if (!w) return;
    if (!drag.dir) drag.dir = w - v;
    put(i, w); drag.last = i; sel = i; buf = false; paint();
  }
  function up() { drag = null }

  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.ph-grid') || solved || busy) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var k = e.key, r = (sel / n) | 0, c = sel % n, to = -1;
    if (k === 'ArrowLeft' && c > 0) to = sel - 1; else if (k === 'ArrowRight' && c < n - 1) to = sel + 1;
    else if (k === 'ArrowUp' && r > 0) to = sel - n; else if (k === 'ArrowDown' && r < n - 1) to = sel + n;
    if (/^Arrow/.test(k)) { e.preventDefault(); if (to >= 0) choose(to); return }
    if (/^[0-9]$/.test(k)) { e.preventDefault(); typeDigit(+k) }
    else if (k === 'Backspace') { e.preventDefault(); back() }
    else if (k === 'Delete') { e.preventDefault(); clear() }
  }
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);

  window.CRG = {
    render: function (h, p, c) {
      if (timer) { clearTimeout(timer); timer = null }
      host = h; P = p; ctx = c; n = p.n; N = n * n; vals = p.g.slice(); solved = false; busy = false; buf = false; drag = null;
      sel = p.g.indexOf(1);
      draw();
      host.onpointerdown = down; host.onpointermove = move;
      host.onclick = function (e) {
        var b = e.target.closest('.ph-num'); if (!b) return;
        var d = b.dataset.d; if (d === 'back') back(); else if (d === 'clear') clear(); else typeDigit(+d);
      };
    },
    hint: function () {   // 틀린 칸을 바로잡거나, 이미 맞게 놓인 수 옆에 이어질 빈칸 하나를 채움
      if (solved || busy) return false;
      var i = -1, ok = function (j) { return vals[j] && vals[j] === P.s[j] };
      for (var j = 0; j < N; j++) if (vals[j] && vals[j] !== P.s[j]) { i = j; break }
      if (i < 0) for (j = 0; j < N && i < 0; j++) {
        if (vals[j]) continue;
        for (var t = 0; t < N; t++) if (ok(t) && adj(t, j) && Math.abs(P.s[t] - P.s[j]) === 1) { i = j; break }
      }
      if (i < 0) i = vals.indexOf(0);
      if (i < 0) return false;
      sel = i; buf = false; vals[i] = P.s[i]; paint(); pop(i);
      if (!solved) ctx.msg('💡 ' + P.s[i] + (/[013678]$/.test(String(P.s[i])) ? '을' : '를') + ' 넣었어요.');   // 읽는 소리 끝 받침(일·삼·육·칠·팔·십)
      return true;
    },
    reveal: function () {   // 1부터 차례로 길을 따라 채워 보임
      if (solved) return;
      busy = true; vals = vals.map(function (v, i) { return v === P.s[i] ? v : 0 });
      var order = []; for (var v = 1; v <= N; v++) order.push(P.s.indexOf(v));
      var k = 0;
      (function step() {
        if (!host || !document.body.contains(host)) return;
        while (k < N && vals[order[k]]) k++;
        if (k >= N || RM) { busy = false; vals = P.s.slice(); timer = null; paint(); return }
        vals[order[k]] = P.s[order[k]]; paint(); pop(order[k]);
        timer = setTimeout(step, 90);
      })();
    }
  };
})();
