/* 숨은 그림 찾기: 고르기 → 그림 속 물건 누르기 · 기록은 이 기기(localStorage)에만 */
(function () {
  var G = HDG, H = HDD, $ = function (i) { return document.getElementById(i) }, W = 1456, Y = 1088;
  var KEY = 'hj-hidden-v2', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { st = {} }
  st[G] = st[G] || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { } }
  var fmt = BK.fmt, N = H.scenes.length, S = [], LV = [['쉬움', 'lo'], ['도전', 'hi']], lv = G > 3 ? 1 : 0;
  LV.forEach(function (l) { H.scenes.forEach(function (s) { S.push({ k: s.k, n: s.n, lv: l[0], f: l[1], L: s[l[1]] }) }) });
  /* 받침이 있으면 앞엣것, 없으면 뒤엣것 */
  function josa(w, a, b) { var c = w.charCodeAt(w.length - 1) - 44032; return w + (c >= 0 && c % 28 ? a : b) }
  function thing(n) { var i = H.things.indexOf(n), t = H.tile; return '<svg viewBox="' + i % H.cols * t + ' ' + Math.floor(i / H.cols) * t + ' ' + t + ' ' + t + '" aria-hidden="true"><image href="art/things.webp" width="' + H.w + '" height="' + H.h + '"/></svg>' }
  function list() {
    BK.levels($('hdLv'), LV.map(function (l, b) { var d = 0; for (var i = b * N; i < b * N + N; i++) if (st[G][i]) d++; return [l[0], b * N + 1, b * N + N, d] }), lv, function (i) { lv = i; list() });
    var h = '';
    for (var i = lv * N; i < lv * N + N; i++) {
      var d = st[G][i], s = S[i];
      h += '<button type="button" class="hd-q' + (d ? ' done' : '') + '" data-q="' + i + '"><span class="hd-th"><img src="art/' + s.k + '_s.webp" width="480" height="359" alt="" loading="lazy"></span><span class="hd-cap"><b>' + s.n + '</b><small>' + (d ? '{i:check}' + fmt(d.t) : s.L.length + '가지') + '</small></span></button>';
    }
    $('hdList').innerHTML = h;
  }
  var q = -1, m, found, miss, t0, tick, fin, ans = false, zoom = false;
  function open(k, push) {
    lv = Math.floor(k / N); q = k; m = S[k].L; found = []; miss = 0; fin = false; ans = false;
    $('bkNo').textContent = (k % N + 1) + '번'; $('bkLv').textContent = G + '학년 ' + S[k].lv;
    $('hdAsk').textContent = S[k].n;
    var im = $('hdImg'), src = 'art/' + S[k].k + '_' + S[k].f + '.webp'; if (im.getAttribute('src') !== src) { im.src = src } im.alt = S[k].n + ' 그림. 물건 ' + m.length + '가지가 숨어 있어요.';
    $('hdMarks').innerHTML = ''; $('hdAns').setAttribute('aria-pressed', 'false'); $('hdPick').hidden = true; $('hdPlay').hidden = false; BK.view('play'); $('hdDone').hidden = true;
    $('hdBox').className = 'hd-box n' + m.length; $('hdBox').innerHTML = m.map(function (o) { return '<li>' + thing(o[0]) + '<span>' + o[0] + '</span><i>{i:check}</i></li>' }).join('');
    say(''); big(false);
    $('bkPrev').disabled = k === 0; $('bkNext').disabled = k === S.length - 1;
    clearInterval(tick); t0 = Date.now(); tick = setInterval(function () { if (!fin) $('bkTime').textContent = fmt(Date.now() - t0) }, 500); $('bkTime').textContent = '0:00';
    count(); if (location.hash !== '#' + (k + 1)) history[push ? 'pushState' : 'replaceState'](null, '', '#' + (k + 1)); window.scrollTo(0, 0);
  }
  function count() { $('hdCnt').textContent = found.length + ' / ' + m.length; [].forEach.call($('hdBox').children, function (e, i) { e.classList.toggle('on', found.indexOf(i) >= 0) }) }
  /* 물건 둘레의 동그란 테두리(물건 기울기대로) */
  function ring(i, cls, col, no) {
    var o = m[i], w = Math.max(o[3] + 26, 56), h = Math.max(o[4] + 26, 56), r = Math.min(w, h) * .46;
    var t = '<rect class="' + cls + '" x="' + (o[1] - w / 2).toFixed(1) + '" y="' + (o[2] - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + r.toFixed(1) + '" transform="rotate(' + o[5] + ' ' + o[1] + ' ' + o[2] + ')" fill="none"';
    return t + ' stroke="#fff" stroke-width="12" opacity=".9"/>' + t + ' stroke="' + col + '" stroke-width="6"' + (cls === 'hd-a' ? ' stroke-dasharray="13 8"' : '') + '/>' + (no ? tag(o, no, col) : '');
  }
  function tag(o, no, col) { var R = Math.hypot(o[3], o[4]) / 2 + 30, y = o[2] - R < 26 ? o[2] + R : o[2] - R, x = Math.min(W - 26, Math.max(26, o[1])); return '<circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="21" fill="' + col + '" stroke="#fff" stroke-width="4"/><text x="' + x + '" y="' + (y + 9).toFixed(1) + '" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">' + no + '</text>' }
  function add(h) { $('hdMarks').insertAdjacentHTML('beforeend', h) }
  function close() { clearInterval(tick); q = -1; $('hdPlay').hidden = true; $('hdPick').hidden = false; BK.view('pick'); list(); history.replaceState(null, '', location.pathname + location.search) }
  function say(t, b) { $('hdMsg').textContent = t; $('hdMsg').classList.toggle('bad', !!b) }
  /* 누른 곳이 물건 안(기울어진 네모 + 여유)인지. 작은 화면에서도 손가락으로 누를 수 있게 화면에서 적어도 44px */
  function hit(x, y, px) {
    var best = -1, bd = 1e9;
    m.forEach(function (o, i) {
      var a = -o[5] * Math.PI / 180, dx = x - o[1], dy = y - o[2], u = Math.abs(dx * Math.cos(a) - dy * Math.sin(a)), v = Math.abs(dx * Math.sin(a) + dy * Math.cos(a));
      if (u <= Math.max(o[3] / 2 + 8, 22 * px) && v <= Math.max(o[4] / 2 + 8, 22 * px)) { var d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = i } }
    });
    return best;
  }
  /* 크게 보기: 두 배로 넓힌 그림을 밀어서 봄 */
  var win = $('hdWin'), last = [.5, .5], drag = null, moved = false;
  function big(on) { zoom = on; win.classList.toggle('big', on); $('hdZoom').setAttribute('aria-pressed', on); if (on) { win.scrollLeft = win.scrollWidth * last[0] - win.clientWidth / 2; win.scrollTop = win.scrollHeight * last[1] - win.clientHeight / 2 } }
  win.addEventListener('pointerdown', function (e) { moved = false; if (zoom && e.pointerType === 'mouse' && e.button === 0) drag = [e.clientX, e.clientY, win.scrollLeft, win.scrollTop] });
  window.addEventListener('pointermove', function (e) { if (!drag) return; var x = e.clientX - drag[0], y = e.clientY - drag[1]; if (moved || Math.abs(x) + Math.abs(y) > 6) { moved = true; win.classList.add('drag'); win.scrollLeft = drag[2] - x; win.scrollTop = drag[3] - y } });
  window.addEventListener('pointerup', function () { drag = null; win.classList.remove('drag') });
  $('hdPic').addEventListener('click', function (e) {
    if (q < 0 || fin || moved) return;
    var b = $('hdPic').getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * Y, i = hit(x, y, W / b.width);
    last = [x / W, y / Y];
    if (i >= 0 && found.indexOf(i) < 0) {
      found.push(i); $('hdMarks').querySelectorAll('.hd-h').forEach(function (c) { c.remove() }); add(ring(i, 'hd-f', '#D93A1E')); count(); say(josa(m[i][0], '을', '를') + ' 찾았어요!');
      if (found.length === m.length) end();
    } else if (i < 0) {
      miss++; say('거기에는 없어요. 다시 찾아봐요!', 1);
      add('<path class="hd-x" d="M' + (x - 15) + ' ' + (y - 15) + 'l30 30m0 -30l-30 30" stroke="#D93A1E" stroke-width="7" stroke-linecap="round"/>');
      var c = $('hdMarks').lastChild; setTimeout(function () { c.remove() }, 700);
    }
  });
  function end() { fin = true; var t = Date.now() - t0; st[G][q] = { t: t, e: miss }; save(); say(''); $('hdDone').hidden = false; $('hdDoneT').textContent = '걸린 시간 ' + fmt(t) + ', 헛짚은 곳 ' + miss + '번'; $('hdNext').hidden = q >= S.length - 1 }
  $('hdZoom').onclick = function () { big(!zoom) };
  $('hdHint').onclick = function () {
    if (fin) return; var left = m.map(function (o, i) { return i }).filter(function (i) { return found.indexOf(i) < 0 }); if (!left.length) return;
    var i = left[Math.floor(Math.random() * left.length)], o = m[i], R = 170, x = o[1] + (Math.random() - .5) * 180, y = o[2] + (Math.random() - .5) * 150;
    add('<circle class="hd-h" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + R + '" fill="rgba(255,214,60,.28)" stroke="#E09A00" stroke-width="8" stroke-dasharray="20 14"/>');
    var c = $('hdMarks').lastChild; setTimeout(function () { c.remove() }, 3500);
    if (zoom) win.scrollTo(win.scrollWidth * o[1] / W - win.clientWidth / 2, win.scrollHeight * o[2] / Y - win.clientHeight / 2);
    say('노란 동그라미 안에 ' + josa(o[0], '이', '가') + ' 있어요.');
  };
  $('hdReset').onclick = function () { open(q) };
  $('hdAns').onclick = function () { if (!ans && !fin) BK.ask('숨은 물건을 모두 보여 줄까요?', '정답 보기', flip); else flip() };
  function flip() {
    ans = !ans; $('hdAns').setAttribute('aria-pressed', ans);
    if (ans) { m.forEach(function (o, i) { if (found.indexOf(i) < 0) add(ring(i, 'hd-a', '#B45F00')) }); say('점선이 아직 못 찾은 물건이에요. 지금 인쇄하면 정답지가 나와요.') }
    else { $('hdMarks').querySelectorAll('.hd-a').forEach(function (c) { c.remove() }); say('') }
  }
  /* 인쇄: 활동지. 정답을 보이는 동안에는 번호를 단 정답지 */
  $('hdPrint').onclick = function () {
    var s = S[q], a = ans;
    $('hdSheet').innerHTML = '<div class="h"><h2>' + (a ? '숨은 그림 찾기 정답' : '숨은 그림 찾기') + '</h2>' + (a ? '' : '<p>____학년 ____반 &nbsp; 이름 ______________</p>') + '</div><p>' + s.n + ' 그림 속에 물건 ' + m.length + '가지가 숨어 있어요.</p><div class="p"><img src="' + $('hdImg').getAttribute('src') + '" alt=""><svg viewBox="0 0 ' + W + ' ' + Y + '">' + (a ? m.map(function (o, i) { return ring(i, 'hd-p', '#D93A1E', i + 1) }).join('') : '') + '</svg></div><h3>' + (a ? '숨은 물건' : '찾을 물건 ' + m.length + '가지') + '</h3>' + (a ? '' : '<p>찾으면 네모 칸에 표시해요.</p>') + '<ul class="n' + m.length + '">' + m.map(function (o, i) { return '<li>' + thing(o[0]) + '<span>' + (a ? '<b>' + (i + 1) + '</b> ' : '<i></i>') + o[0] + '</span></li>' }).join('') + '</ul>';
    var L = [$('hdImg').getAttribute('src'), 'art/things.webp'].map(function (u) { return new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = ok; i.src = u }) });
    Promise.all(L).then(function () { setTimeout(function () { window.print() }, 80) });   /* 그림이 다 온 뒤에 인쇄 */
  };
  $('hdNext').onclick = $('bkNext').onclick = function () { if (q < S.length - 1) open(q + 1) };
  $('bkPrev').onclick = function () { if (q > 0) open(q - 1) };
  $('bkBack').onclick = close;
  $('hdList').addEventListener('click', function (e) { var b = e.target.closest('.hd-q'); if (b) open(+b.dataset.q, 1) });
  document.addEventListener('keydown', function (e) { if (q >= 0 && !BK.asking() && e.key === 'Escape') close() });
  list();
  function fromHash() { var h = parseInt(location.hash.slice(1), 10); if (h >= 1 && h <= S.length) { if (h - 1 !== q) open(h - 1) } else if (q >= 0) close() }
  window.addEventListener('popstate', fromHash); window.addEventListener('hashchange', fromHash); fromHash();
})();
