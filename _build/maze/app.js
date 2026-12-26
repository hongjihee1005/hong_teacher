/* 미로찾기: 고르기 → 출발 칸에서 길 그리기(끌기·누르기·방향키) → 도착 · 기록은 이 기기(localStorage)에만 */
(function () {
  var G = MZG, S = MZ.specs(G), $ = function (i) { return document.getElementById(i) };
  var KEY = 'hj-maze-v3', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { st = {} }
  st[G] = st[G] || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { } }
  var fmt = BK.fmt;
  function ask(s) {
    if (s.k === 'rule') return MZ.RULES[s.rule].name + '. 초록 칸에서 출발해 분홍 칸까지 가요.';
    if (s.geo === 'circ') return '가운데 ' + s.th[0] + '에서 출발해 미로 밖 ' + s.th[1] + '까지 나가요.';
    return s.th[0] + ' 에서 출발해 ' + s.th[1] + ' 까지 가는 길을 찾아요.';
  }
  /* 화면에 크게 쓰는 할 일(아이가 바로 읽을 한 문장) */
  function big(s) { return s.k === 'rule' ? '<em>' + MZ.RULES[s.rule].name + '</em>' : s.geo === 'circ' ? s.th[0] + ' 가운데에서 미로 밖 ' + s.th[1] + '까지 나가요' : s.th[0] + ' 에서 ' + s.th[1] + ' 까지 길을 찾아요' }
  function s0(s) { return '출발 칸의 ' + s.th[0] + ' 에서 손가락이나 마우스로 길을 그려요.' }
  var LV = ['쉬움', '보통', '도전'], lv = 0, kind = '';
  function list() {
    BK.levels($('mzLv'), LV.map(function (n, b) { var d = 0; for (var i = b * 100; i < b * 100 + 100; i++) if (st[G][i]) d++; return [n, b * 100 + 1, b * 100 + 100, d] }), lv, function (i) { lv = i; list() });
    [].forEach.call($('mzKind').children, function (b) { b.setAttribute('aria-pressed', b.dataset.k === kind) });
    var h = '';
    for (var i = lv * 100; i < lv * 100 + 100; i++) {
      if (kind && (S[i].k === 'rule') !== (kind === 'rule')) continue;
      var d = st[G][i];
      h += '<button type="button" class="mz-q' + (d ? ' done' : '') + '" data-q="' + i + '"><span class="mz-th" data-t="' + i + '"></span><span><b>' + (i + 1) + (d ? '{i:check}' : '') + '</b><span>' + (d ? '걸린 시간 ' + fmt(d.t) : MZ.title(S[i])) + '</span></span></button>';
    }
    $('mzList').innerHTML = h;
    BK.lazy(document.querySelectorAll('.mz-th'), function (t) { t.innerHTML = MZ.svg(MZ.make(S[+t.dataset.t])).replace('<svg ', '<svg aria-hidden="true" ') });
  }
  var q = -1, m, trail, err, t0, tick, fin, cs, ans = false;
  function open(k, push) {
    lv = Math.floor(k / 100);
    q = k; m = MZ.make(S[k]); trail = [m.s]; err = 0; fin = false; ans = false;
    cs = Math.sqrt(368 * 368 / m.G.cells.length);
    $('bkNo').textContent = (k + 1) + '번'; $('bkLv').textContent = G + '학년 ' + S[k].lv; $('mzAsk').innerHTML = big(S[k]); $('mzSub').textContent = m.kind === 'wall' ? s0(S[k]) : '초록 칸에서 출발해 분홍 칸까지 가요.';
    $('mzBoard').innerHTML = MZ.svg(m); $('mzAns').setAttribute('aria-pressed', 'false');
    $('mzPick').hidden = true; $('mzPlay').hidden = false; BK.view('play'); done(false); say('');
    $('bkPrev').disabled = k === 0; $('bkNext').disabled = k === S.length - 1;
    clearInterval(tick); t0 = Date.now(); tick = setInterval(function () { if (!fin) $('bkTime').textContent = fmt(Date.now() - t0) }, 500); $('bkTime').textContent = '0:00';
    draw(); if (location.hash !== '#' + (k + 1)) history[push ? 'pushState' : 'replaceState'](null, '', '#' + (k + 1)); window.scrollTo(0, 0);
  }
  function close() { clearInterval(tick); q = -1; $('mzPlay').hidden = true; $('mzPick').hidden = false; BK.view('pick'); list(); history.replaceState(null, '', location.pathname + location.search) }
  function draw() {
    var C = m.G.cells, g = $('mzBoard').querySelector('.mz-trail'), w = Math.max(5, cs * .34);
    var pts = trail.map(function (i) { return C[i].c[0].toFixed(1) + ',' + C[i].c[1].toFixed(1) }).join(' '), e = C[trail[trail.length - 1]].c;
    g.innerHTML = '<polyline points="' + pts + '" fill="none" stroke="#F07818" stroke-width="' + w.toFixed(1) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (m.kind === 'wall' ? .9 : .42) + '"/>' +
      '<circle cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="' + (w * (m.kind === 'wall' ? .85 : 1.25)).toFixed(1) + '" fill="' + (m.kind === 'wall' ? '#fff' : 'none') + '" stroke="' + (m.kind === 'wall' ? '#2A221C' : '#D9600A') + '" stroke-width="' + (m.kind === 'wall' ? 2.5 : 4) + '"/>';
  }
  function bad(t) { err++; say(t, 1); var b = $('mzBoard'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake') }
  function step(x) {
    if (fin) return false;
    var end = trail[trail.length - 1];
    if (x === end) return false;
    if (trail.length > 1 && x === trail[trail.length - 2]) { trail.pop(); draw(); say(''); return true }
    var at = trail.indexOf(x); if (at >= 0) { trail = trail.slice(0, at + 1); draw(); return true }
    if (!MZ.link(m, end, x)) return false;
    if (m.kind === 'set' && !m.ok[x]) { bad('그 칸은 조건에 맞지 않아요. 다른 칸을 살펴봐요.'); return false }
    if (m.kind === 'seq' && m.lab[x] !== m.seq[trail.length]) { bad('그 칸은 다음 차례가 아니에요. 규칙을 다시 살펴봐요!'); return false }
    trail.push(x); say(''); draw();
    if (x === m.g) win();
    return true;
  }
  function win() {
    fin = true; var t = Date.now() - t0; st[G][q] = { t: t, e: err }; save();
    done(true); $('mzDoneT').textContent = '걸린 시간 ' + fmt(t) + (m.kind !== 'wall' ? ' · 실수 ' + err + '번' : '');
    $('mzNext').hidden = q >= S.length - 1;
  }
  function done(on) { $('mzDone').hidden = !on; $('mzMsg').hidden = on }
  function say(t, b) { $('mzMsg').textContent = t; $('mzMsg').classList.toggle('bad', !!b) }
  function cellAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest && el.closest('.mz-c') ? +el.closest('.mz-c').dataset.c : -1 }
  var drag = false, board = $('mzBoard');
  board.addEventListener('pointerdown', function (e) {
    if (q < 0) return; var x = cellAt(e.clientX, e.clientY); if (x < 0) return;
    var end = trail[trail.length - 1];
    if (x === end || trail.indexOf(x) >= 0) { if (x !== end) step(x); drag = true }
    else if (step(x)) drag = true;
    else if (!fin && m.kind === 'wall') say('지금 있는 칸(흰 동그라미)에서 이어서 그려요.');
    if (drag) { try { board.setPointerCapture(e.pointerId) } catch (er) { } }
    e.preventDefault();
  });
  board.addEventListener('pointermove', function (e) { if (!drag) return; var x = cellAt(e.clientX, e.clientY); if (x >= 0) step(x) });
  ['pointerup', 'pointercancel'].forEach(function (t) { board.addEventListener(t, function () { drag = false }) });
  document.addEventListener('keydown', function (e) {
    if (q < 0 || BK.asking()) return;
    var dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (e.key === 'Escape') { close(); return }
    if (!dir) return; e.preventDefault();
    var end = trail[trail.length - 1], c = m.G.cells[end].c, best = -1, bv = .45;
    MZ.neighbors(m, end).forEach(function (y) { var d = m.G.cells[y].c, vx = d[0] - c[0], vy = d[1] - c[1], l = Math.hypot(vx, vy), v = (vx * dir[0] + vy * dir[1]) / l; if (v > bv && (MZ.link(m, end, y) || y === trail[trail.length - 2])) { bv = v; best = y } });
    if (best >= 0) step(best);
  });
  $('mzUndo').onclick = function () { if (fin || trail.length < 2) return; trail.pop(); draw(); say('') };
  $('mzReset').onclick = function () { trail = [m.s]; fin = false; done(false); t0 = Date.now(); err = 0; draw(); say('') };
  $('mzAns').onclick = function () {
    if (!ans) BK.ask('정답 길을 보여 줄까요?', '정답 보기', flip); else flip();
  };
  function flip() { ans = !ans; $('mzAns').setAttribute('aria-pressed', ans); board.querySelector('.mz-sol').style.display = ans ? '' : 'none' }
  $('mzPrint').onclick = function () {
    $('mzSheet').innerHTML = '<p><b>' + G + '학년 미로찾기 ' + (q + 1) + '번</b> &nbsp; 이름: ____________</p><p>' + ask(S[q]) + '</p>' + MZ.svg(m);
    setTimeout(function () { window.print() }, 50);
  };
  $('mzNext').onclick = $('bkNext').onclick = function () { if (q < S.length - 1) open(q + 1) };
  $('bkPrev').onclick = function () { if (q > 0) open(q - 1) };
  $('bkBack').onclick = close;
  $('mzKind').onclick = function (e) { var b = e.target.closest('button'); if (b) { kind = b.dataset.k; list() } };
  $('mzList').addEventListener('click', function (e) { var b = e.target.closest('.mz-q'); if (b) open(+b.dataset.q, 1) });
  list();
  function fromHash() { var h = parseInt(location.hash.slice(1), 10); if (h >= 1 && h <= S.length) { if (h - 1 !== q) open(h - 1) } else if (q >= 0) close() }
  window.addEventListener('popstate', fromHash); window.addEventListener('hashchange', fromHash); fromHash();
})();
