/* 창의수학게임 › 숫자 밀기 (2026-12-05): 빈칸과 이웃한 조각을 한 칸씩 밀어 1부터 차례대로, 빈칸은 오른쪽 아래
   조각을 누르거나 방향키(누른 방향으로 조각이 빈칸에 들어감). 되돌리기도 한 번으로 셈.
   힌트·정답 보기: 지금 배치에서 IDA*(맨해튼 거리)로 가장 적은 길을 찾음 — 4×4에서 너무 멀어 시간 안에 못 찾으면
   힌트는 '처음부터'를 권하고, 정답 보기는 처음 배치로 돌려 저장한 가장 적은 길(sol)로 보여 줌 */
(function () {
  'use strict';
  var P, ctx, host, W, H, st, moves, hist, solved, auto = null, hintT = 0;
  function calm() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } }
  function alive() { return host && document.body.contains(host) && host.querySelector('.sl-board') }
  function isGoal(s) { for (var i = 0; i < s.length - 1; i++) if (s[i] !== i + 1) return false; return true }
  function adj(a, b) { var ax = a % W, ay = (a - ax) / W, bx = b % W, by = (b - bx) / W; return Math.abs(ax - bx) + Math.abs(ay - by) === 1 }

  /* 가장 적은 길 찾기(IDA*, 맨해튼 거리를 한 번 밀 때마다 고쳐 셈). 못 찾으면 null */
  function solve(s0, ms) {
    var n = s0.length, s = s0.slice(), NB = [], i, t0 = Date.now(), nodes = 0, out = null, path = [];
    for (i = 0; i < n; i++) { var x = i % W, y = (i - x) / W, L = []; if (y > 0) L.push(i - W); if (y < H - 1) L.push(i + W); if (x > 0) L.push(i - 1); if (x < W - 1) L.push(i + 1); NB.push(L) }
    function md(t, p) { var g = t - 1; return Math.abs(p % W - g % W) + Math.abs(Math.floor(p / W) - Math.floor(g / W)) }
    var h = 0, b = s.indexOf(0); for (i = 0; i < n; i++) if (s[i]) h += md(s[i], i);
    if (!h) return [];
    var bound = h, FOUND = -1, STOP = -2;
    function dfs(g, h, b, prev) {
      var f = g + h; if (f > bound) return f;
      if (h === 0) return FOUND;
      if ((++nodes & 32767) === 0 && Date.now() - t0 > ms) return STOP;
      var mn = 1e9, L = NB[b];
      for (var k = 0; k < L.length; k++) {
        var j = L[k]; if (j === prev) continue;
        var t = s[j], nh = h - md(t, j) + md(t, b);
        s[b] = t; s[j] = 0; path.push(t);
        var r = dfs(g + 1, nh, j, b);
        if (r === FOUND) return FOUND;
        path.pop(); s[j] = t; s[b] = 0;
        if (r === STOP) return STOP;
        if (r < mn) mn = r;
      }
      return mn;
    }
    for (;;) { var r = dfs(0, h, b, -1); if (r === FOUND) return path.slice(); if (r === STOP || r >= 1e9 || bound > 80) return null; bound = r }
  }

  function draw() {
    var n = W * H, h = '<p class="sl-goal">조각을 밀어 <b>1부터 ' + (n - 1) + '까지</b> 차례대로 맞춰요 · 가장 적은 횟수 <b>' + P.m + '번</b></p>'
      + '<div class="sl-wrap"><div class="sl-board" style="--w:' + W + ';--h:' + H + '" role="grid" aria-label="숫자 밀기 판">';
    for (var t = 1; t < n; t++) h += '<button type="button" class="sl-tile" data-t="' + t + '"><span>' + t + '</span></button>';
    h += '</div><div class="sl-side"><div class="sl-cnt">옮긴 횟수 <b id="slMv">0</b>번</div>'
      + '<div class="sl-mini" style="--w:' + W + '" aria-label="맞춘 모습"><i>맞춘 모습</i>';
    for (t = 0; t < n; t++) h += '<span' + (t === n - 1 ? ' class="sl-hole"' : '') + '>' + (t < n - 1 ? t + 1 : '') + '</span>';
    h += '</div><button type="button" class="sl-btn" id="slUndo" disabled>한 번 되돌리기</button></div></div>'
      + '<p class="sl-tip">빈칸 바로 옆의 조각을 누르면 빈칸으로 밀려요. 키보드 방향키를 누르면 그 방향으로 조각이 빈칸에 들어가요.</p>';
    host.innerHTML = h; paint();
  }
  function paint() {
    var n = W * H;
    host.querySelectorAll('.sl-tile').forEach(function (el) {
      var t = +el.dataset.t, i = st.indexOf(t), b = st.indexOf(0);
      el.style.setProperty('--x', i % W); el.style.setProperty('--y', Math.floor(i / W));
      el.classList.toggle('sl-home', i === t - 1);
      el.classList.toggle('sl-can', !solved && !auto && adj(i, b));
      el.classList.toggle('sl-hint', t === hintT);
      el.setAttribute('aria-label', t + '번 조각' + (i === t - 1 ? ', 제자리' : ''));
    });
    host.querySelector('.sl-board').classList.toggle('sl-win', solved);
    var mv = host.querySelector('#slMv'); if (mv) mv.textContent = moves;
    var u = host.querySelector('#slUndo'); if (u) u.disabled = !hist.length || solved || !!auto;
    void n;
  }
  function shake(t) { var el = host.querySelector('.sl-tile[data-t="' + t + '"] span'); if (!el || calm()) return; el.classList.remove('sl-shk'); void el.offsetWidth; el.classList.add('sl-shk') }
  function slide(t, undo) {   // 조각 t를 빈칸으로 (이웃인지 먼저 확인)
    var i = st.indexOf(t), b = st.indexOf(0);
    if (!adj(i, b)) return false;
    st[b] = t; st[i] = 0; moves++; if (!undo) hist.push(t); hintT = 0; paint();
    return true;
  }
  function after() {
    if (isGoal(st)) {
      solved = true; paint();
      ctx.done(moves + '번 만에 맞췄어요! (가장 적은 횟수 ' + P.m + '번)' + (moves === P.m ? ' 가장 적은 횟수로 해냈어요!' : ''), moves);
    }
  }
  function tap(t) {
    if (solved || auto) return;
    if (!slide(t)) { ctx.msg('빈칸 바로 옆(위·아래·왼쪽·오른쪽)의 조각만 밀 수 있어요.', 'bad'); shake(t); return }
    ctx.msg(''); after();
  }
  function onKey(e) {
    if (!alive() || solved || auto) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var b = st.indexOf(0), x = b % W, y = Math.floor(b / W), j = -1;
    if (e.key === 'ArrowLeft' && x < W - 1) j = b + 1;        // 빈칸 오른쪽 조각이 왼쪽으로
    else if (e.key === 'ArrowRight' && x > 0) j = b - 1;
    else if (e.key === 'ArrowUp' && y < H - 1) j = b + W;
    else if (e.key === 'ArrowDown' && y > 0) j = b - W;
    else if (!/^Arrow/.test(e.key)) return;
    e.preventDefault();
    if (j < 0) { ctx.msg('그쪽으로 밀 수 있는 조각이 없어요.', 'bad'); return }
    tap(st[j]);
  }
  document.addEventListener('keydown', onKey);
  function play(path, gap) {
    var k = 0;
    auto = setInterval(function () {
      if (!alive()) { clearInterval(auto); auto = null; return }
      if (k >= path.length) { clearInterval(auto); auto = null; if (isGoal(st)) { solved = true; paint(); ctx.done('이렇게 밀면 돼요. (가장 적은 횟수 ' + P.m + '번)', moves) } return }
      var t = path[k++]; slide(t); hist.length = 0; paint();
    }, gap);
  }
  window.CRG = {
    render: function (h, p, c) {
      if (auto) { clearInterval(auto); auto = null }
      host = h; P = p; ctx = c; W = p.w; H = p.h; st = p.s.slice(); moves = 0; hist = []; solved = false; hintT = 0;
      draw();
      host.onclick = function (e) {
        var tl = e.target.closest('.sl-tile'); if (tl) return tap(+tl.dataset.t);
        if (e.target.closest('#slUndo') && hist.length && !solved && !auto) {
          var t = hist.pop(); slide(t, true); ctx.msg('되돌리기도 한 번 옮긴 것으로 세요.');
        }
      };
    },
    hint: function () {   // 가장 적은 길에서 지금 밀 조각 하나를 빛냄
      if (solved || auto) return false;
      var path = solve(st, 1500);
      if (!path || !path.length) { ctx.msg('지금 배치는 많이 섞여서 길을 찾기 어려워요. 🔄 처음부터를 눌러 다시 해 보세요.', 'bad'); return false }
      hintT = path[0]; paint();
      ctx.msg('💡 빛나는 ' + path[0] + '번 조각을 밀어 보세요. (여기서부터 가장 적게: ' + path.length + '번)');
      return true;
    },
    reveal: function () {   // 지금 배치에서 가장 적은 길로 저절로 밀어 보여 줌
      if (solved || auto) return;
      hintT = 0;
      var path = solve(st, 1500);
      if (!path) {   // 너무 멀면 처음 배치로 돌려서
        st = P.s.slice(); moves = 0; hist = []; paint(); path = P.sol.slice();
        ctx.msg('처음 배치로 돌려서 가장 적은 횟수로 미는 방법을 보여 줄게요…');
      } else ctx.msg('가장 적은 횟수로 미는 방법을 보여 줄게요…');
      play(path, calm() ? 260 : Math.max(220, Math.min(520, 9000 / Math.max(1, path.length))));
    }
  };
})();
