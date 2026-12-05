/* 창의수학게임 › 수 피라미드: 나란히 있는 두 벽돌의 합 = 바로 위 벽돌. 빈 벽돌에 알맞은 수를 써 넣기
   칸 번호: 위층부터 r, 층 안 왼쪽부터 i → r(r+1)/2 + i. 문제 {n, v: 모든 칸의 수, g: 주어진 칸}
   힌트는 gen_pyramid.py의 풀이 규칙과 같음: 덧셈 → 뺄셈 → (막히면) 3층 작은 피라미드의 □+□ */
(function () {
  'use strict';
  var P, ctx, host, val, giv, sel, solved, hintK = -1, hintSet = [], MAXD;
  function id(r, i) { return r * (r + 1) / 2 + i }
  function cells() { var a = []; for (var r = 0; r < P.n; r++) for (var i = 0; i <= r; i++) a.push([r, i]); return a }
  function blanks() { return cells().map(function (c) { return id(c[0], c[1]) }).filter(function (k) { return !giv[k] }) }
  function bat(n) { var d = String(n).slice(-1); return '2459'.indexOf(d) < 0 }   // 수를 읽을 때 받침이 있는지(0·1·3·6·7·8)
  function ye(n) { return n + (bat(n) ? '이에요' : '예요') }
  function num(k) { return val[k] === '' ? null : +val[k] }

  function draw() {
    var h = '<p class="py-goal">나란히 있는 <b>두 벽돌의 합</b>이 <b>바로 위 벽돌</b>이 돼요. 빈 벽돌을 모두 채워 보세요.</p>'
      + '<div class="py-pyr" style="--n:' + P.n + '" role="group" aria-label="수 피라미드 ' + P.n + '층">';
    for (var r = 0; r < P.n; r++) {
      h += '<div class="py-row">';
      for (var i = 0; i <= r; i++) {
        var k = id(r, i);
        h += giv[k] ? '<span class="py-b py-giv" data-k="' + k + '">' + P.v[k] + '</span>'
          : '<button type="button" class="py-b py-in" data-k="' + k + '" aria-label="' + (r + 1) + '층 ' + (i + 1) + '번째 빈 벽돌"></button>';
      }
      h += '</div>';
    }
    h += '</div><div class="py-pad">';
    for (var d = 1; d <= 9; d++) h += '<button type="button" class="py-num" data-d="' + d + '">' + d + '</button>';
    h += '<button type="button" class="py-num" data-d="0">0</button><button type="button" class="py-num py-del" data-d="x">지우기</button></div>'
      + '<p class="py-tip">빈 벽돌을 누르고 수를 써요. 키보드 숫자·Backspace, 방향키로 다른 빈 벽돌로 옮겨요.</p>';
    host.innerHTML = h; paint();
  }
  function bad() {   // 세 칸이 모두 찼는데 위 ≠ 아래 두 칸의 합인 곳의 칸들
    var s = {};
    for (var r = 0; r < P.n - 1; r++) for (var i = 0; i <= r; i++) {
      var t = id(r, i), a = id(r + 1, i), b = id(r + 1, i + 1);
      if (num(t) !== null && num(a) !== null && num(b) !== null && num(t) !== num(a) + num(b)) { s[t] = s[a] = s[b] = 1 }
    }
    return s;
  }
  function paint() {
    var B = bad();
    host.querySelectorAll('.py-b').forEach(function (el) {
      var k = +el.dataset.k;
      if (!giv[k]) el.textContent = val[k];
      el.classList.toggle('py-sel', k === sel && !solved);
      el.classList.toggle('py-no', !!B[k] && !solved);
      el.classList.toggle('py-ok', solved);
      el.classList.toggle('py-hk', k === hintK && !solved);
      el.classList.toggle('py-hs', hintSet.indexOf(k) >= 0 && !solved);
      el.classList.toggle('py-long', String(giv[k] ? P.v[k] : val[k]).length >= 4);
    });
  }
  function judge() {
    var B = bad(), anyBad = Object.keys(B).length > 0;
    if (anyBad) { ctx.msg('빨간 벽돌을 보세요. 아래 두 벽돌의 합이 위 벽돌과 달라요.', 'bad'); return }
    if (val.some(function (x) { return x === '' })) { ctx.msg(''); return }
    if (val.every(function (x, k) { return +x === P.v[k] })) {
      solved = true; hintK = -1; hintSet = []; paint();
      ctx.done(P.n + '층 수 피라미드를 모두 채웠어요! 꼭대기 수는 ' + ye(P.v[0]) + '.');
    }
  }
  function type(d) {
    if (solved || sel < 0) return;
    if (d === 'x') val[sel] = val[sel].slice(0, -1);
    else if (val[sel].length < MAXD) val[sel] = (val[sel] === '0' ? '' : val[sel]) + d;
    if (sel === hintK && +val[sel] === P.v[sel]) { hintK = -1; hintSet = [] }
    paint(); judge();
  }
  function move(dir) {
    var bl = blanks(), j = bl.indexOf(sel);
    sel = bl[(j + dir + bl.length) % bl.length]; paint();
  }
  // 힌트: 맞게 채운 칸과 주어진 칸만 '아는 칸'으로 보고 바로 구할 수 있는 칸을 찾음
  function nextStep() {
    var kn = function (k) { return giv[k] || (val[k] !== '' && +val[k] === P.v[k]) }, all = cells(), c, r, i, k;
    for (c = 0; c < all.length; c++) { r = all[c][0]; i = all[c][1]; k = id(r, i);
      if (!kn(k) && r < P.n - 1 && kn(id(r + 1, i)) && kn(id(r + 1, i + 1))) return { k: k, t: 'add', a: id(r + 1, i), b: id(r + 1, i + 1) } }
    for (c = 0; c < all.length; c++) { r = all[c][0]; i = all[c][1]; k = id(r, i); if (!r || kn(k)) continue;
      if (i > 0 && kn(id(r - 1, i - 1)) && kn(id(r, i - 1))) return { k: k, t: 'sub', a: id(r - 1, i - 1), b: id(r, i - 1) };
      if (i < r && kn(id(r - 1, i)) && kn(id(r, i + 1))) return { k: k, t: 'sub', a: id(r - 1, i), b: id(r, i + 1) } }
    for (c = 0; c < all.length; c++) { r = all[c][0]; i = all[c][1];
      if (r > P.n - 3 || !kn(id(r, i))) continue;
      var bt = [id(r + 2, i), id(r + 2, i + 1), id(r + 2, i + 2)], miss = bt.filter(function (x) { return !kn(x) });
      if (miss.length === 1) return { k: miss[0], t: 'mid', top: id(r, i), bt: bt, set: [id(r, i), id(r + 1, i), id(r + 1, i + 1)].concat(bt) } }
    return null;
  }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.py-pyr') || solved) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (/^[0-9]$/.test(e.key)) type(e.key);
    else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); type('x') }
    else if (/^Arrow/.test(e.key)) { e.preventDefault(); move(e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) }
  }
  document.addEventListener('keydown', onKey);
  window.CRG = {
    render: function (h, p, c) {
      host = h; P = p; ctx = c; solved = false; hintK = -1; hintSet = [];
      MAXD = p.n >= 5 ? 4 : 3;
      giv = {}; p.g.forEach(function (k) { giv[k] = 1 });
      val = p.v.map(function (x, k) { return giv[k] ? String(x) : '' });
      sel = blanks()[0]; draw();
      host.onclick = function (e) {
        var b = e.target.closest('.py-in'), n = e.target.closest('.py-num');
        if (b && !solved) { sel = +b.dataset.k; paint() } else if (n) type(n.dataset.d);
      };
    },
    hint: function () {   // 첫 번째: 구할 칸을 빛내고 구하는 방법(식) / 같은 칸에서 한 번 더: 그 수를 넣어 줌
      if (solved) return false;
      if (hintK >= 0 && !(val[hintK] !== '' && +val[hintK] === P.v[hintK])) {
        var k0 = hintK; val[k0] = String(P.v[k0]); sel = k0; hintK = -1; hintSet = []; paint();
        ctx.msg('💡 빛나던 벽돌의 수는 ' + ye(P.v[k0]) + '. 이 수로 이어서 다른 벽돌도 구해 보세요.'); judge();
        return true;
      }
      var s = nextStep(); if (!s) return false;
      hintK = s.k; sel = s.k; hintSet = s.set || [s.a, s.b];
      var t, V = P.v, w = val[s.k] !== '' ? ' (지금 쓴 수는 맞지 않아요)' : '';
      if (s.t === 'add') t = '빛나는 벽돌은 <b>아래 두 벽돌의 합</b>이에요: <b>' + V[s.a] + ' + ' + V[s.b] + '</b>';
      else if (s.t === 'sub') t = '위 벽돌은 빛나는 벽돌과 옆 벽돌의 합이에요. 그러니 빛나는 벽돌 = <b>위 벽돌 − 옆 벽돌</b>: <b>' + V[s.a] + ' − ' + V[s.b] + '</b>';
      else {
        var bt = s.bt, j = bt.indexOf(s.k), o = bt.filter(function (x) { return x !== s.k });
        if (j === 1) t = '바로 구할 수 있는 벽돌이 없어요. 빛나는 작은 피라미드를 보세요. 가운데 아래 벽돌을 □라고 하면 그 위 두 벽돌은 <b>' + V[bt[0]] + '+□</b>, <b>□+' + V[bt[2]] + '</b>이고, 꼭대기는 <b>' + V[bt[0]] + '+□+□+' + V[bt[2]] + ' = ' + ye(V[s.top]).replace(/(이에요|예요)$/, '</b>$1.') + ' 그러니 <b>□+□ = ' + V[s.top] + ' − ' + V[bt[0]] + ' − ' + V[bt[2]] + '</b>, □는 그 수의 절반이에요.';
        else t = '빛나는 작은 피라미드를 보세요. 끝 벽돌을 □라고 하면 꼭대기 벽돌의 수는 □와 가운데 벽돌 두 번, 다른 끝 벽돌을 더한 수예요. 그러니 <b>□ = ' + V[s.top] + ' − ' + V[bt[1]] + ' − ' + V[bt[1]] + ' − ' + V[o[o[0] === bt[1] ? 1 : 0]] + '</b>';
      }
      paint(); ctx.msg('💡 ' + t + w + ' 한 번 더 누르면 수를 넣어 줘요.');
      return true;
    },
    reveal: function () { val = P.v.map(String); hintK = -1; hintSet = []; paint(); judge() }
  };
})();
