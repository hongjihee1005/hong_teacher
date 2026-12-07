/* 창의수학게임 › 덧셈 십자말(카쿠로): 이어진 흰 칸의 합 = 실마리 수, 한 줄(묶음) 안에 같은 수 없음
   실마리 칸: 오른쪽 위 = 오른쪽으로 이어진 칸의 합, 왼쪽 아래 = 아래로 이어진 칸의 합 */
(function () {
  'use strict';
  var P, ctx, host, R, C, vals, sel, solved, runs, runsAt, clue;
  function build() {
    runs = []; runsAt = {}; clue = {};
    P.k.forEach(function (k) { clue[k[0]] = { d: k[1], a: k[2] } });
    function add(cs, dir) { var k = cs[0] - (dir === 'a' ? 1 : C), t = clue[k] ? clue[k][dir] : 0, id = runs.length; runs.push({ c: cs, dir: dir, k: k, t: t }); cs.forEach(function (i) { (runsAt[i] = runsAt[i] || []).push(id) }) }
    for (var r = 0; r < R; r++) for (var c = 0; c < C;) { if (P.s[r * C + c]) { var cs = []; while (c < C && P.s[r * C + c]) cs.push(r * C + c++); add(cs, 'a') } else c++ }
    for (c = 0; c < C; c++) for (r = 0; r < R;) { if (P.s[r * C + c]) { cs = []; while (r < R && P.s[r * C + c]) cs.push(r++ * C + c); add(cs, 'd') } else r++ }
  }
  function draw() {
    var h = '<p class="kr-goal">이어진 흰 칸을 더하면 <b>실마리 수</b>가 돼요 · 한 줄 안에 같은 수는 한 번만</p>'
      + '<div class="kr-grid" style="--cols:' + C + '">';
    for (var i = 0; i < R * C; i++) {
      var r = Math.floor(i / C), c = i % C;
      if (P.s[i]) h += '<button type="button" class="kr-cell" data-i="' + i + '" aria-label="' + r + '째 줄 ' + c + '째 칸"><b class="kr-v"></b></button>';
      else if (clue[i]) {
        var q = clue[i];
        h += '<div class="kr-blk kr-clue" aria-label="' + (q.a ? '오른쪽 합 ' + q.a : '') + (q.a && q.d ? ', ' : '') + (q.d ? '아래 합 ' + q.d : '') + '">'
          + '<svg viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="10" y2="10"/></svg>'
          + (q.a ? '<span class="kr-a" data-k="' + i + '">' + q.a + '</span>' : '') + (q.d ? '<span class="kr-d" data-k="' + i + '">' + q.d + '</span>' : '') + '</div>';
      } else h += '<div class="kr-blk"></div>';
    }
    h += '</div><p class="kr-info" id="krInfo"></p><div class="kr-pad">';
    for (var v = 1; v <= 9; v++) h += '<button type="button" class="kr-num" data-v="' + v + '">' + v + '</button>';
    h += '<button type="button" class="kr-num kr-del" data-v="0">지우기</button></div><p class="kr-tip">흰 칸을 누르고 수를 눌러요. 키보드: 숫자 · 방향키 · 지우기(Backspace)</p>';
    host.innerHTML = h; paint();
  }
  function paint() {
    var bad = {}, mine = {};
    (runsAt[sel] || []).forEach(function (id) { runs[id].c.forEach(function (i) { mine[i] = 1 }) });
    runs.forEach(function (rn) {
      var v = rn.c.map(function (i) { return vals[i] }), full = v.every(Boolean), s = v.reduce(function (a, b) { return a + b }, 0);
      rn.c.forEach(function (i, a) { if (vals[i]) rn.c.forEach(function (j, b) { if (a !== b && vals[j] === vals[i]) bad[i] = 1 }) });
      var lab = host.querySelector('.kr-' + rn.dir + '[data-k="' + rn.k + '"]');
      if (lab) { lab.classList.toggle('kr-ok', full && s === rn.t); lab.classList.toggle('kr-no', (full && s !== rn.t) || s > rn.t); lab.classList.toggle('kr-cur', !solved && !!(runsAt[sel] || []).filter(function (id) { return runs[id] === rn }).length) }
    });
    host.querySelectorAll('.kr-cell').forEach(function (el) {
      var i = +el.dataset.i;
      el.querySelector('.kr-v').textContent = vals[i] || '';
      el.classList.toggle('kr-bad', !!bad[i]); el.classList.toggle('kr-sel', i === sel && !solved); el.classList.toggle('kr-run', !!mine[i] && i !== sel && !solved);
    });
    var info = host.querySelector('#krInfo');
    if (info) info.innerHTML = solved ? '' : (runsAt[sel] || []).map(function (id) { var rn = runs[id]; return (rn.dir === 'a' ? '가로' : '세로') + ' <b>' + rn.c.length + '칸</b>의 합 <b>' + rn.t + '</b>' }).join(' · ');
    var ws = Object.keys(runsAt);
    if (!solved && ws.every(function (i) { return vals[i] })) {
      if (ws.every(function (i) { return vals[i] === P.s[i] })) { solved = true; paint(); ctx.done('덧셈 십자말 완성! 모든 합이 딱 맞아요.') }
      else ctx.msg('칸을 다 채웠지만 맞지 않는 곳이 있어요. 빨간 실마리 수나 빨간 칸(같은 줄에 같은 수)을 살펴보세요.', 'bad');
    } else if (!solved) ctx.msg('');
  }
  function put(v) { if (solved || !P.s[sel]) return; vals[sel] = v; paint() }
  function step(dr, dc) {   // 그 방향으로 가장 가까운 흰 칸으로(검은 칸은 건너뜀)
    var r = Math.floor(sel / C), c = sel % C;
    for (;;) { r += dr; c += dc; if (r < 0 || r >= R || c < 0 || c >= C) return; if (P.s[r * C + c]) { sel = r * C + c; paint(); return } }
  }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.kr-grid') || solved) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var k = e.key, m = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[k];
    if (m) { e.preventDefault(); step(m[0], m[1]) }
    else if (/^[1-9]$/.test(k)) put(+k);
    else if (k === 'Backspace' || k === 'Delete' || k === '0') put(0);
  }
  document.addEventListener('keydown', onKey);
  window.CRG = {
    render: function (h, p, c) {
      host = h; P = p; ctx = c; R = p.R; C = p.C; solved = false;
      vals = new Array(R * C).fill(0); sel = p.s.findIndex(Boolean);
      build(); draw();
      host.onclick = function (e) {
        var ce = e.target.closest('.kr-cell'), nu = e.target.closest('.kr-num');
        if (ce && !solved) { sel = +ce.dataset.i; paint() } else if (nu) put(+nu.dataset.v);
      };
    },
    hint: function () {   // 고른 칸(비었거나 틀리면) 아니면 비었거나 틀린 첫 칸에 맞는 수
      if (solved) return false;
      var i = (P.s[sel] && vals[sel] !== P.s[sel]) ? sel : P.s.findIndex(function (v, j) { return v && vals[j] !== v });
      if (i < 0) return false;
      sel = i; vals[i] = P.s[i]; paint();
      var el = host.querySelector('.kr-cell[data-i="' + i + '"]'); if (el) { el.classList.remove('kr-hint'); void el.offsetWidth; el.classList.add('kr-hint') }
      return true;
    },
    reveal: function () { if (solved) return; vals = P.s.slice(); paint() }
  };
})();
