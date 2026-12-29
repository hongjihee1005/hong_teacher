/* 틀린 그림 찾기: 고르기 → 두 그림에서 다른 곳 누르기 · 기록은 이 기기(localStorage)에만 */
(function () {
  var G = SDG, S = SD.specs(G), $ = function (i) { return document.getElementById(i) };
  var KEY = 'hj-spot-v2', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { st = {} }
  st[G] = st[G] || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { } }
  var fmt = BK.fmt, LV = ['쉬움', '보통', '도전'], lv = 0;
  function list() {
    BK.levels($('spLv'), LV.map(function (n, b) { var d = 0; for (var i = b * 30; i < b * 30 + 30; i++) if (st[G][i]) d++; return [n, b * 30 + 1, b * 30 + 30, d] }), lv, function (i) { lv = i; list() });
    var h = '';
    for (var i = lv * 30; i < lv * 30 + 30; i++) {
      var d = st[G][i];
      h += '<button type="button" class="sp-q' + (d ? ' done' : '') + '" data-q="' + i + '"><span class="sp-th" data-t="' + i + '"></span><span class="sp-cap"><b>' + (i + 1) + '</b><span>' + SD.title(S[i]) + '</span><small>' + (d ? '{i:check}' + fmt(d.t) : S[i].n + '곳') + '</small></span></button>';
    }
    $('sdList').innerHTML = h;
    BK.lazy(document.querySelectorAll('.sp-th'), function (t) { t.innerHTML = SD.thumb(SD.make(S[+t.dataset.t])) });
  }
  var q = -1, m, found, miss, t0, tick, fin, ans = false;
  function name(d) { return d.n || SD.OBJ[d.k][0] }
  function open(k, push) {
    lv = Math.floor(k / 30);
    q = k; m = SD.make(S[k]); found = []; miss = 0; fin = false; ans = false;
    $('bkNo').textContent = (k + 1) + '번'; $('bkLv').textContent = G + '학년 ' + S[k].lv;
    $('sdAsk').textContent = SD.title(S[k]) + ' 그림에서 다른 곳 ' + m.D.length + '군데를 찾아 눌러요';
    $('sdL').innerHTML = SD.pic(m, 0); $('sdR').innerHTML = SD.pic(m, 1);
    $('sdAns').setAttribute('aria-pressed', 'false'); $('sdPick').hidden = true; $('sdPlay').hidden = false; BK.view('play'); $('sdDone').hidden = true; $('sdWhat').hidden = false; say('');
    $('bkPrev').disabled = k === 0; $('bkNext').disabled = k === S.length - 1;
    clearInterval(tick); t0 = Date.now(); tick = setInterval(function () { if (!fin) $('bkTime').textContent = fmt(Date.now() - t0) }, 500); $('bkTime').textContent = '0:00';
    count(); if (location.hash !== '#' + (k + 1)) history[push ? 'pushState' : 'replaceState'](null, '', '#' + (k + 1)); window.scrollTo(0, 0);
  }
  function count() {
    $('sdCnt').textContent = found.length + ' / ' + m.D.length;
    $('sdDots').innerHTML = m.D.map(function (d, i) { return '<i' + (i < found.length ? ' class="on"' : '') + '>{i:check}</i>' }).join('');
    $('sdWhat').innerHTML = found.map(function (i) { var d = m.D[i]; return '<li>' + '<b>' + name(d) + '</b> ' + SD.KIND[d.kind] + '</li>' }).join('');
  }
  function marks() { return document.querySelectorAll('#sdPlay .sd-marks') }
  function ring(d, cls, col) { marks().forEach(function (g) { d.at.forEach(function (p) { g.insertAdjacentHTML('beforeend', '<ellipse class="' + cls + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="' + Math.max(p[2] + 6, 13).toFixed(1) + '" ry="' + Math.max(p[3] + 6, 13).toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="4"' + (cls === 'sd-a' ? ' stroke-dasharray="7 5"' : '') + '/>') }) }) }
  function close() { clearInterval(tick); q = -1; $('sdPlay').hidden = true; $('sdPick').hidden = false; BK.view('pick'); list(); history.replaceState(null, '', location.pathname + location.search) }
  function say(t, b) { $('sdMsg').textContent = t; $('sdMsg').hidden = !t; $('sdMsg').classList.toggle('bad', !!b) }
  document.querySelector('.sp-pics').addEventListener('click', function (e) {
    var svg = e.target.closest('svg'); if (!svg || q < 0 || fin) return;
    var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    var p = pt.matrixTransform(svg.getScreenCTM().inverse()), i = SD.hit(m, p.x, p.y);
    if (i >= 0 && found.indexOf(i) < 0) {
      found.push(i); ring(m.D[i], 'sd-f', '#E0322B'); count();
      var d = m.D[i]; say('');
      if (found.length === m.D.length) win();
    } else if (i < 0) {
      miss++; say('거기는 똑같아요. 다시 찾아봐요!', 1);
      var g = svg.querySelector('.sd-marks'); g.insertAdjacentHTML('beforeend', '<path d="M' + (p.x - 8) + ' ' + (p.y - 8) + 'l16 16m0 -16l-16 16" stroke="#C6392F" stroke-width="3.5" stroke-linecap="round"/>');
      var x = g.lastChild; setTimeout(function () { if (x.parentNode) x.parentNode.removeChild(x) }, 700);
    }
  });
  function win() { fin = true; var t = Date.now() - t0; st[G][q] = { t: t, e: miss }; save(); say(''); $('sdWhat').hidden = true; $('sdDone').hidden = false; $('sdDoneT').textContent = '걸린 시간 ' + fmt(t) + ', 헛짚은 곳 ' + miss + '번'; $('sdNext').hidden = q >= S.length - 1 }
  $('sdHint').onclick = function () {
    if (fin) return; var left = m.D.map(function (d, i) { return i }).filter(function (i) { return found.indexOf(i) < 0 }); if (!left.length) return;
    var d = m.D[left[Math.floor(Math.random() * left.length)]], p = d.at[0], R = 60, cx = Math.min(400 - R, Math.max(R, p[0] + (Math.random() - .5) * 50)), cy = Math.min(300 - R, Math.max(R, p[1] + (Math.random() - .5) * 40));
    marks().forEach(function (g) { g.insertAdjacentHTML('beforeend', '<circle class="sd-h" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + R + '" fill="rgba(255,214,102,.3)" stroke="#E8A100" stroke-width="3" stroke-dasharray="8 6"/>') });
    setTimeout(function () { document.querySelectorAll('#sdPlay .sd-h').forEach(function (c) { c.remove() }) }, 2200);
    say('노란 동그라미 안에 다른 곳이 있어요.');
  };
  $('sdReset').onclick = function () { open(q) };
  $('sdAns').onclick = function () {
    if (!ans) BK.ask('다른 곳을 모두 보여 줄까요?', '정답 보기', flip); else flip();
  };
  function flip() {
    ans = !ans; $('sdAns').setAttribute('aria-pressed', ans);
    if (ans) m.D.forEach(function (d, i) { if (found.indexOf(i) < 0) ring(d, 'sd-a', '#E58A00') });
    else document.querySelectorAll('#sdPlay .sd-a').forEach(function (c) { c.remove() });
  }
  $('sdPrint').onclick = function () {
    $('sdSheet').innerHTML = '<p><b>' + G + '학년 틀린 그림 찾기 ' + (q + 1) + '번</b> &nbsp; 이름: ____________</p><p>' + $('sdAsk').textContent + '</p>' + SD.svg(m, 0) + SD.svg(m, 1);
    var im = [].slice.call(document.querySelectorAll('#sdSheet image')).map(function (e) { return new Promise(function (ok) { var i = new Image(); i.onload = i.onerror = ok; i.src = e.getAttribute('href') }) });
    Promise.all(im).then(function () { setTimeout(function () { window.print() }, 80) });   /* 그림이 다 온 뒤에 인쇄 */
  };
  $('sdNext').onclick = $('bkNext').onclick = function () { if (q < S.length - 1) open(q + 1) };
  $('bkPrev').onclick = function () { if (q > 0) open(q - 1) };
  $('bkBack').onclick = close;
  $('sdList').addEventListener('click', function (e) { var b = e.target.closest('.sp-q'); if (b) open(+b.dataset.q, 1) });
  document.addEventListener('keydown', function (e) { if (q >= 0 && !BK.asking() && e.key === 'Escape') close() });
  list();
  function fromHash() { var h = parseInt(location.hash.slice(1), 10); if (h >= 1 && h <= S.length) { if (h - 1 !== q) open(h - 1) } else if (q >= 0) close() }
  window.addEventListener('popstate', fromHash); window.addEventListener('hashchange', fromHash); fromHash();
})();
