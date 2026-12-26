/* 스도쿠: 문제 고르기 → 풀기(번호판·메모·되돌리기·힌트) · 진행 상황은 이 기기(localStorage)에만 저장 */
(function () {
  var D = SD, n = D.n, bh = D.bh, bw = D.bw, N = n * n, G = D.g, $ = function (i) { return document.getElementById(i) };
  var KEY = 'hj-sudoku-v1', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { st = {} }
  st[G] = st[G] || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { } }
  var peers = [];
  for (var i = 0; i < N; i++) {
    var r = Math.floor(i / n), c = i % n, s = {};
    for (var k = 0; k < n; k++) { s[r * n + k] = 1; s[k * n + c] = 1 }
    var r0 = r - r % bh, c0 = c - c % bw;
    for (var a = 0; a < bh; a++) for (var b = 0; b < bw; b++) s[(r0 + a) * n + c0 + b] = 1;
    delete s[i]; peers.push(Object.keys(s).map(Number));
  }
  var fmt = BK.fmt;

  /* 작은 문제지: 주어진 수(까만 글씨)와 내가 쓴 수(파란 글씨)를 그대로 보여 줌 */
  function mini(p, mine) {
    var c = 100 / n, h = '', i;
    for (i = 0; i < N; i++) {
      var x = (i % n + .5) * c, y = (Math.floor(i / n) + .5) * c, t = p[i] !== '0' ? p[i] : mine && mine[i] !== '0' ? mine[i] : '';
      if (t) h += '<text class="n' + (p[i] === '0' ? ' y' : '') + '" x="' + x.toFixed(1) + '" y="' + (y + c * .24).toFixed(1) + '" font-size="' + (c * .66).toFixed(1) + '">' + t + '</text>';
    }
    var a = '', b = '';
    for (i = 0; i <= n; i++) {
      var z = (i * c).toFixed(1);
      if (i % bw) a += 'M' + z + ' 0V100'; else b += 'M' + z + ' 0V100';
      if (i % bh) a += 'M0 ' + z + 'H100'; else b += 'M0 ' + z + 'H100';
    }
    return '<svg class="m" viewBox="-1.5 -1.5 103 103" aria-hidden="true"><path d="' + a + '" stroke="var(--thin)" stroke-width=".7" fill="none"/><path d="' + b + '" stroke="var(--rule)" stroke-width="2" fill="none"/>' + h + '</svg>';
  }
  /* 규칙 그림 셋: 가로 한 줄 · 세로 한 줄 · 굵은 칸 */
  (function () {
    var c = 100 / n, ln = '', bd = '';
    for (var i = 0; i <= n; i++) { var z = (i * c).toFixed(1), s = 'M' + z + ' 0V100', t = 'M0 ' + z + 'H100'; if (i % bw) ln += s; else bd += s; if (i % bh) ln += t; else bd += t }
    function pic(x, y, w, h) { return '<svg viewBox="-2 -2 104 104" aria-hidden="true"><rect width="100" height="100" fill="var(--cell)"/><rect x="' + x * c + '" y="' + y * c + '" width="' + w * c + '" height="' + h * c + '" fill="var(--acc)"/><path d="' + ln + '" stroke="var(--thin)" fill="none"/><path d="' + bd + '" stroke="var(--rule)" stroke-width="2.6" fill="none"/></svg>' }
    $('sdRule').innerHTML = '<div>' + pic(0, 1, n, 1) + '<span>가로 한 줄에 1부터 ' + n + '까지 하나씩</span></div><div>' + pic(1, 0, 1, n) + '<span>세로 한 줄에도 하나씩</span></div><div>' + pic(0, 0, bw, bh) + '<span>굵은 칸 안에도 하나씩</span></div>';
  })();
  /* 문제 목록 */
  function list() {
    var h = '';
    ['쉬움', '보통', '도전'].forEach(function (name, b) {
      var done = 0, r = '';
      for (var q = b * 10; q < b * 10 + 10; q++) {
        var rec = st[G][q] || {}; if (rec.done) done++;
        r += '<button type="button" class="sd-q' + (rec.done ? ' done' : rec.v ? ' go' : '') + '" data-q="' + q + '" aria-label="' + (q + 1) + '번 ' + name + (rec.done ? ', 다 풀었어요 ' + fmt(rec.t) : rec.v ? ', 이어서 풀기' : '') + '">' + mini(D.p[q], rec.v) + (rec.done ? '<span class="st">{i:check}' + fmt(rec.t) + '</span>' : '') + (q + 1) + '</button>';
      }
      h += '<section><h2>' + name + '<small>' + done + ' / 10</small></h2><div class="sd-row">' + r + '</div></section>';
    });
    $('sdList').innerHTML = h;
  }

  var q = -1, giv, sol, v, memo, hist, sel = -1, memoOn = false, t0 = 0, acc = 0, tick = null, fin = false;
  var board = $('sdBoard'); board.style.setProperty('--n', n); board.style.setProperty('--bx', n / bw); board.style.setProperty('--by', n / bh);
  var pad = $('sdPad'), ph = '';
  for (var d = 1; d <= n; d++) ph += '<button type="button" data-d="' + d + '" aria-label="' + d + ' 넣기">' + d + '<small></small></button>';
  pad.innerHTML = ph; pad.style.setProperty('--n9', n); pad.style.setProperty('--pc', n === 4 ? 2 : 3); pad.style.setProperty('--pm', n === 9 ? 5 : n === 6 ? 3 : 4);
  $('sdErase').onclick = function () { put(0) };

  function open(k, push) {
    if (q >= 0 && !fin) persist();
        q = k; var rec = st[G][k] || {};
    giv = D.p[k].split('').map(Number); sol = D.s[k].split('').map(Number);
    v = rec.v ? rec.v.split('').map(Number) : giv.slice();
    memo = rec.m || {}; hist = []; sel = -1; fin = !!rec.done; acc = rec.t || 0;
    $('bkNo').textContent = (k + 1) + '번'; $('bkLv').textContent = G + '학년 ' + ['쉬움', '보통', '도전'][Math.floor(k / 10)];
    $('sdPlay').dataset.t = G + '학년 스도쿠 ' + (k + 1) + '번';
    $('bkPrev').disabled = k === 0; $('bkNext').disabled = k === D.p.length - 1;
    BK.view('play'); $('sdPick').hidden = true; $('sdPlay').hidden = false; done(false); say('빈칸을 누르고 수를 골라요.');
    if (fin) { v = sol.slice(); showDone() }
    startClock(); draw();
    if (location.hash !== '#' + (k + 1)) history[push ? 'pushState' : 'replaceState'](null, '', '#' + (k + 1)); window.scrollTo(0, 0);
  }
  function startClock() {
    clearInterval(tick); t0 = Date.now();
    tick = setInterval(function () { if (!fin) $('bkTime').textContent = fmt(acc + Date.now() - t0) }, 500);
    $('bkTime').textContent = fmt(acc);
  }
  function elapsed() { return acc + (fin ? 0 : Date.now() - t0) }
  function persist() {
    var rec = st[G][q] || {};
    if (!fin) { rec.v = v.join(''); rec.m = memo; rec.t = elapsed() }
    st[G][q] = rec; save();
  }
  function close() {
    if (q >= 0 && !fin) persist();
    clearInterval(tick); q = -1;
    $('sdPlay').hidden = true; $('sdPick').hidden = false; BK.view('pick'); list();
    history.replaceState(null, '', location.pathname + location.search);
  }
  function bad(i) { if (!v[i]) return false; for (var j = 0; j < peers[i].length; j++) if (v[peers[i][j]] === v[i]) return true; return false }
  function draw() {
    var h = '', sv = sel >= 0 ? v[sel] : 0, pk = sel >= 0 ? peers[sel] : [];
    for (var i = 0; i < N; i++) {
      var r = Math.floor(i / n), c = i % n, cls = 'sd-c';
      if (giv[i]) cls += ' g';
      if (c % bw === bw - 1 && c < n - 1) cls += ' br';
      if (r % bh === bh - 1 && r < n - 1) cls += ' bb';
      if (i === sel) cls += ' sel'; else if (sv && v[i] === sv) cls += ' same'; else if (pk.indexOf(i) >= 0) cls += ' hl';
      if (!giv[i] && bad(i)) cls += ' bad';
      var inner = v[i] ? v[i] : '';
      if (!v[i] && memo[i] && memo[i].length) {
        var cols = n === 4 ? 2 : 3, m = '<span class="sd-memo" style="grid-template-columns:repeat(' + cols + ',1fr)">';
        for (var d = 1; d <= n; d++) m += '<span>' + (memo[i].indexOf(d) >= 0 ? d : '') + '</span>';
        inner = m + '</span>';
      }
      h += '<button type="button" class="' + cls + '" data-i="' + i + '" role="gridcell" aria-label="' + (r + 1) + '행 ' + (c + 1) + '열 ' + (v[i] ? v[i] + (giv[i] ? ' (처음부터 있는 수)' : '') : '빈칸') + '">' + inner + '</button>';
    }
    board.innerHTML = h;
    pad.querySelectorAll('[data-d]').forEach(function (b) {
      var d = +b.dataset.d; if (!d) return;
      var cnt = v.filter(function (x) { return x === d }).length; b.classList.toggle('full', cnt >= n); b.lastChild.textContent = cnt < n ? n - cnt : '';
    });
  }
  function put(d) {
    if (sel < 0 || giv[sel] || fin) { if (sel < 0) say('먼저 빈칸을 눌러 골라요.'); return }
    if (memoOn && d) {
      hist.push([sel, v[sel], (memo[sel] || []).slice()]);
      var m = memo[sel] = (memo[sel] || []).slice(), at = m.indexOf(d);
      if (at >= 0) m.splice(at, 1); else m.push(d);
      draw(); persist(); return;
    }
    hist.push([sel, v[sel], (memo[sel] || []).slice()]);
    v[sel] = d; if (d) delete memo[sel];
    if (d) peers[sel].forEach(function (p) { if (memo[p]) memo[p] = memo[p].filter(function (x) { return x !== d }) });
    say(d && bad(sel) ? '같은 줄이나 굵은 칸에 똑같은 수(' + d + ')가 벌써 있어요.' : '');
    draw(); persist(); check();
  }
  function check() {
    if (v.indexOf(0) >= 0) return;
    for (var i = 0; i < N; i++) if (v[i] !== sol[i]) { say('칸은 다 찼는데 맞지 않는 곳이 있어요. 빨간 줄이 그어진 수부터 살펴봐요.'); return }
    acc = elapsed(); fin = true;
    st[G][q] = { done: 1, t: acc }; save(); showDone(); sel = -1; draw();
    board.querySelectorAll('.sd-c').forEach(function (c, i) { c.style.setProperty('--d', (Math.floor(i / n) + i % n) * 45 + 'ms'); c.classList.add('wave') });
  }
  function showDone() {
    done(true); $('sdDoneT').textContent = '걸린 시간 ' + fmt(st[G][q] ? st[G][q].t || acc : acc);
    $('sdNext').hidden = q >= D.p.length - 1; $('bkTime').textContent = fmt(acc);
  }
  function say(t) { $('sdMsg').textContent = t }
  function done(on) { $('sdDone').hidden = !on; $('sdMsg').hidden = on }

  board.addEventListener('click', function (e) { var c = e.target.closest('.sd-c'); if (!c) return; sel = +c.dataset.i; draw(); });
  pad.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) put(+b.dataset.d) });
  $('sdList').addEventListener('click', function (e) { var b = e.target.closest('.sd-q'); if (b) open(+b.dataset.q, 1) });
  $('sdMemo').onclick = function () { memoOn = !memoOn; this.setAttribute('aria-pressed', memoOn); say(memoOn ? '메모 켜짐: 들어갈 수 있는 수를 작게 적어 둬요.' : '') };
  $('sdUndo').onclick = function () {
    var h = hist.pop(); if (!h || fin) return;
    v[h[0]] = h[1]; if (h[2].length) memo[h[0]] = h[2]; else delete memo[h[0]];
    sel = h[0]; draw(); persist();
  };
  $('sdHint').onclick = function () {
    if (fin) return;
    var i = sel >= 0 && !giv[sel] && v[sel] !== sol[sel] ? sel : -1;
    if (i < 0) for (var k = 0; k < N; k++) if (v[k] !== sol[k]) { i = k; break }
    if (i < 0) return;
    hist.push([i, v[i], (memo[i] || []).slice()]); v[i] = sol[i]; delete memo[i]; sel = i;
    draw(); var c = board.querySelector('[data-i="' + i + '"]'); if (c) c.classList.add('hint');
    say('이 칸은 ' + sol[i] + '이에요. 왜 그 수인지 가로줄, 세로줄, 굵은 칸을 살펴봐요.'.replace('이에요', /[13678]/.test(sol[i]) ? '이에요' : '예요'));
    persist(); check();
  };
  $('sdReset').onclick = function () {
    BK.ask('이 문제를 처음부터 다시 풀까요?', '처음부터', function () {
    v = giv.slice(); memo = {}; hist = []; fin = false; acc = 0; delete st[G][q]; save();
    done(false); say(''); startClock(); draw() });
  };
  $('sdAns').onclick = function () {
    BK.ask('정답을 모두 보여 줄까요?', '정답 보기', function () {
    v = sol.slice(); memo = {}; fin = true; acc = elapsed(); draw(); done(false); say('정답이에요. ‘처음부터’를 누르면 다시 풀 수 있어요.') });
  };
  $('sdPrint').onclick = function () { window.print() };
  $('sdNext').onclick = $('bkNext').onclick = function () { if (q < D.p.length - 1) open(q + 1) };
  $('bkPrev').onclick = function () { if (q > 0) open(q - 1) }; $('bkBack').onclick = close;
  document.addEventListener('keydown', function (e) {
    if (q < 0 || BK.asking() || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    var k = e.key;
    if (/^[1-9]$/.test(k) && +k <= n) { e.preventDefault(); put(+k) }
    else if (k === 'Backspace' || k === 'Delete' || k === '0') { e.preventDefault(); put(0) }
    else if (/^Arrow/.test(k)) {
      e.preventDefault(); if (sel < 0) sel = 0;
      var r = Math.floor(sel / n), c = sel % n;
      if (k === 'ArrowUp') r = (r + n - 1) % n; if (k === 'ArrowDown') r = (r + 1) % n;
      if (k === 'ArrowLeft') c = (c + n - 1) % n; if (k === 'ArrowRight') c = (c + 1) % n;
      sel = r * n + c; draw(); var b = board.querySelector('.sel'); if (b) b.focus();
    } else if (k === 'Escape') close();
  });
  window.addEventListener('pagehide', function () { if (q >= 0 && !fin) persist() });
  list();
  function fromHash() { var h = parseInt(location.hash.slice(1), 10); if (h >= 1 && h <= D.p.length) { if (h - 1 !== q) open(h - 1) } else if (q >= 0) close() }
  window.addEventListener('popstate', fromHash); window.addEventListener('hashchange', fromHash);
  fromHash();
})();
