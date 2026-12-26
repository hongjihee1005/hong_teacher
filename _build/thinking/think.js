/* 사고력 수학(2026-12-26 연습장): 한 문제씩 — 답 쓰기(수·고르기·여러 칸) · 생각 쓰는 자리(손가락·펜·마우스로 쓰고 그리기) · 생각 열쇠 셋 · 풀이 · 학습지/정답 인쇄
   기록 localStorage 'hj-creative-v1' { 'think-영역': { '단계-번호': {d:1} } }(예전 그대로), 마지막 연 것 'hj-creative-v1-last', 쓴 것 'hj-think-pad-영역' { '단계-번호': {b:너비 기준, s:[[색, x, y, x, y …]…]} }
   주소 #easy-3 으로 바로 열기 */
(function () {
  'use strict';
  var D = window.TH, KEY = 'hj-creative-v1', PK = 'hj-think-pad-' + D.id, G = 'think-' + D.id, $ = function (i) { return document.getElementById(i) };
  function load(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v) } catch (e) { return d } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch (e) { return false } }
  function lvOf(id) { return D.levels.filter(function (l) { return l.id === id })[0] || D.levels[0] }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  var rec = load(KEY, {}), mine = rec[G] || (rec[G] = {}), last = load(KEY + '-last', {}), cur = last[G] || { lv: 'easy', no: 1 }, P, opened, solved, used;
  var root = $('nbG'), Q = $('nbQ'), A = $('nbA'), S = $('nbS'), K = $('nbK'), wide = function () { return window.innerWidth >= 1000 };

  function ansHtml(a) {
    if (a.t === 'pick') return '<div class="th-picks">' + a.o.map(function (o) { return '<button type="button" class="th-pick" data-v="' + esc(o) + '">' + esc(o) + (a.o.every(function (x) { return x.length === 1 }) && /[월화수목금토일]/.test(o) ? '요일' : '') + '</button>' }).join('') + '</div>';
    var f = a.t === 'num' ? [{ l: '', v: a.v, u: a.u }] : a.f;
    return '<div class="th-fields">' + f.map(function (x, i) {
      return '<label class="th-field">' + (x.l ? '<span class="th-fl">' + esc(x.l) + '</span>' : '') + '<input class="th-in" data-i="' + i + '" inputmode="decimal" autocomplete="off" aria-label="' + esc(x.l || '답') + '">' + (x.u ? '<span class="th-u">' + esc(x.u) + '</span>' : '') + '</label>';
    }).join('') + '<button type="button" class="th-ok">확인</button></div>';
  }
  function answerText(a) {
    if (a.t === 'pick') return a.v + (/^[월화수목금토일]$/.test(a.v) ? '요일' : '');
    if (a.t === 'num') return a.v + (a.u || '');
    return a.f.map(function (x) { return x.l + ' ' + x.v }).join(', ');
  }
  function solHtml(p) {
    return '<div class="th-sol"><b class="th-sh">풀이' + (p.tag ? ' <span class="th-tag">' + esc(p.tag) + '</span>' : '') + '</b>' + p.s.map(function (t) { return '<p>' + t + '</p>' }).join('') + '<p class="th-ans">정답: <b>' + esc(answerText(p.a)) + '</b></p></div>';
  }
  function num(v) { var s = String(v).replace(/[^0-9.\-]/g, ''); return s === '' ? NaN : parseFloat(s) }
  function msg(t) { $('nbM').textContent = t || '' }
  function check(val, b) {
    if (solved) return;
    var a = P.a, ok;
    if (a.t === 'pick') { ok = val === a.v; if (!ok) b.classList.add('no') }
    else {
      var ins = [].slice.call(A.querySelectorAll('.th-in')), vs = ins.map(function (e) { return num(e.value) });
      if (vs.some(isNaN)) { msg('답을 모두 써 주세요.'); ins[vs.findIndex(isNaN)].focus(); return }
      var want = a.t === 'num' ? [a.v] : a.f.map(function (x) { return x.v });
      ok = vs.every(function (v, i) { return Math.abs(v - want[i]) < 1e-9 });
      ins.forEach(function (e, i) { e.classList.toggle('no', Math.abs(vs[i] - want[i]) > 1e-9) });
    }
    if (ok) { win(false); return }
    A.classList.remove('shk'); void A.offsetWidth; A.classList.add('shk');
    msg('다시 생각해 보세요.' + (opened < P.k.length ? ' 막히면 생각 열쇠를 열어 봐요.' : ''));
  }
  function win(shown) {
    solved = true; root.classList.add('solved'); msg('');
    A.querySelectorAll('.th-in').forEach(function (e) { e.disabled = true });
    if (P.a.t === 'pick') A.querySelectorAll('.th-pick').forEach(function (b) { b.classList.remove('no'); b.classList.toggle('on', b.dataset.v === P.a.v) });
    var L = D.levels.map(function (l) { return l.id }).indexOf(cur.lv), end = cur.no >= D.data[cur.lv].length;
    S.innerHTML = '<b>' + (shown ? '정답: ' + esc(answerText(P.a)) : '맞았어요!') + (P.tag ? '<small>' + esc(P.tag) + '</small>' : '') + '</b>' + P.s.map(function (t) { return '<p>' + t + '</p>' }).join('')
      + (end && L >= D.levels.length - 1 ? '' : '<button type="button" class="nb-nx" id="nbNx">' + (end ? D.levels[L + 1].nm + ' 문제로' : '이어서 풀기') + '</button>');
    S.hidden = false;
    if (!shown) { mine[cur.lv + '-' + cur.no] = { d: 1 }; save(KEY, rec); chime() }
    head(); fit();
    if (!wide()) S.scrollIntoView({ block: 'nearest' });
  }
  function keys() {
    K.innerHTML = P.k.map(function (t, i) { return i < opened ? '<button type="button" class="on" tabindex="-1"><b>생각 열쇠 ' + (i + 1) + '</b><span>' + t + '</span></button>' : '<button type="button" data-k="1"' + (i > opened || solved ? ' disabled' : '') + '>생각 열쇠 ' + (i + 1) + '</button>' }).join('');
  }
  function head() {
    $('nbL').innerHTML = D.levels.map(function (l) { return '<button type="button" role="tab" data-lv="' + l.id + '" aria-selected="' + (l.id === cur.lv) + '">' + l.nm + '<small>' + l.rec + '</small></button>' }).join('');
    $('nbN').innerHTML = D.data[cur.lv].map(function (_, i) { var n = i + 1, ok = mine[cur.lv + '-' + n]; return '<button type="button" data-no="' + n + '"' + (n === cur.no ? ' aria-current="true"' : '') + (ok ? ' class="ok"' : '') + ' aria-label="' + n + '번' + (ok ? ', 풀었음' : '') + '">' + n + '</button>' }).join('');
  }
  function open(lv, no) {
    var n = (D.data[lv] || []).length; if (!n) { lv = 'easy'; n = D.data.easy.length }
    cur = { lv: lv, no: Math.max(1, Math.min(no || 1, n)) }; last[G] = cur; save(KEY + '-last', last); save('hj-think-lv', lv);
    P = D.data[lv][cur.no - 1]; opened = 0; solved = false; root.classList.remove('solved'); S.hidden = true; S.innerHTML = '';
    Q.innerHTML = P.q; A.firstElementChild.innerHTML = ansHtml(P.a); A.classList.toggle('many', P.a.t === 'nums' && P.a.f.length > 2); msg('');
    $('nbF').innerHTML = P.fig || ''; keys(); head(); pad.open(cur.lv + '-' + cur.no); fit(); window.scrollTo(0, 0);
    if (history.replaceState) history.replaceState(null, '', '#' + lv + '-' + cur.no);
  }
  /* 왼쪽 글이 종이 밖으로 나가면 조금씩 줄이고, 그래도 넘치면 안에서 밀어 보게 */
  function fit() {
    root.style.setProperty('--k', 1); root.classList.remove('ovf');
    if (wide()) {
      var bottom = function () { return S.hidden ? $('nbAn').getBoundingClientRect().top - $('nbM').getBoundingClientRect().bottom : root.getBoundingClientRect().bottom - S.getBoundingClientRect().bottom };
      for (var k = 1; k > .68 && bottom() < 0; k -= .04) root.style.setProperty('--k', k.toFixed(2));
      if (bottom() < 0) root.classList.add('ovf');
    }
    pad.size();
  }

  /* 생각 쓰는 자리: 좌표는 너비 700(좁은 화면 420)을 기준으로 — 화면 크기가 바뀌어도 그림과 쓴 것이 함께 커지고 작아짐 */
  var pad = (function () {
    var box = $('nbP'), cv = box.querySelector('canvas'), c = cv.getContext('2d'), all = load(PK, {}), st = { b: 700, s: [] }, key, col = 0, er = false, now = null, id = null, pen = false, un = [], C = ['#2F58A6', '#C9503F', '#4A4640'];
    var B = 700, sc = 1, W = 0, H = 0;
    function size() {
      var r = box.getBoundingClientRect(), dp = Math.min(window.devicePixelRatio || 1, 2.5); W = box.clientWidth; H = box.clientHeight; if (!W || !H) return;
      B = W < 600 ? 420 : 700; sc = W / B; cv.width = Math.round(W * dp); cv.height = Math.round(H * dp); c.setTransform(dp, 0, 0, dp, 0, 0);
      var f = $('nbF'), s = f.querySelector('svg');
      if (s) { var v = s.viewBox.baseVal, top = 58, m = Math.min(H - top - 30, wide() ? Math.max(210 * sc, H * .62) : H * .66), z = Math.min(m / v.height, W * .8 / v.width, 3.4 * Math.max(1, sc)); s.setAttribute('width', v.width * z); s.setAttribute('height', v.height * z); s.style.width = v.width * z + 'px'; s.style.height = v.height * z + 'px'; f.style.top = top + 6 + 'px' }
      draw();
    }
    function off() { return (B - st.b) / 2 }
    function line(s) {
      var o = off(), n = s.length; c.strokeStyle = C[s[0]]; c.lineWidth = 3 * Math.max(sc, .85); c.lineCap = c.lineJoin = 'round'; c.beginPath();
      var x = function (i) { return (s[i] + o) * sc }, y = function (i) { return s[i + 1] * sc };
      c.moveTo(x(1), y(1)); if (n < 4) c.lineTo(x(1) + .1, y(1));
      for (var i = 3; i < n - 2; i += 2) c.quadraticCurveTo(x(i), y(i), (x(i) + x(i + 2)) / 2, (y(i) + y(i + 2)) / 2);
      if (n > 3) c.lineTo(x(n - 2), y(n - 2)); c.stroke();
    }
    function draw() { c.clearRect(0, 0, W, H); st.s.forEach(line); if (now) line(now); tools() }
    function tools() {
      $('nbW').hidden = !!(st.s.length || now || P && P.fig);
      box.querySelectorAll('[data-c]').forEach(function (b) { b.setAttribute('aria-pressed', String(!er && +b.dataset.c === col)) });
      box.querySelector('[data-e]').setAttribute('aria-pressed', String(er)); box.querySelector('[data-u]').disabled = !un.length; box.querySelector('[data-x]').disabled = !st.s.length;
    }
    function keep() { if (st.s.length) all[key] = st; else delete all[key]; save(PK, all) }
    function at(e) { var r = cv.getBoundingClientRect(); return [Math.round(((e.clientX - r.left) / sc - off()) * 10) / 10, Math.round((e.clientY - r.top) / sc * 10) / 10] }
    function rub(p) {
      var a = st.s.length; st.s = st.s.filter(function (s) {
        for (var i = 1; i < s.length; i += 2) { var j = i + 2 < s.length ? i + 2 : i, dx = s[j] - s[i], dy = s[j + 1] - s[i + 1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((p[0] - s[i]) * dx + (p[1] - s[i + 1]) * dy) / L)) : 0; if (Math.hypot(p[0] - s[i] - t * dx, p[1] - s[i + 1] - t * dy) < 13) return false }
        return true;
      }); if (st.s.length !== a) draw();
    }
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'pen') pen = true; if (id !== null || e.button > 0 || pen && e.pointerType === 'touch') return;   // 펜을 쓰면 손바닥은 받지 않음
      e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); id = e.pointerId; try { cv.setPointerCapture(id) } catch (x) {}
      if (!st.s.length) st.b = B; un.push(st.s.slice()); if (un.length > 40) un.shift(); var p = at(e); if (er) rub(p); else { now = [col, p[0], p[1]]; draw() }
    });
    cv.addEventListener('pointermove', function (e) {
      if (e.pointerId !== id) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(function (v) { var p = at(v); if (er) rub(p); else { var n = now.length; if (Math.hypot(p[0] - now[n - 2], p[1] - now[n - 1]) > 1.8) now.push(p[0], p[1]) } }); if (!er) draw();
    });
    function up(e) { if (e.pointerId !== id) return; id = null; if (now) { st.s.push(now); now = null } else if (un.length && un[un.length - 1].length === st.s.length) un.pop(); keep(); draw() }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.c) { col = +b.dataset.c; er = false } else if ('e' in b.dataset) er = !er;
      else if ('u' in b.dataset) { if (un.length) st.s = un.pop(); keep() } else if ('x' in b.dataset) { un.push(st.s); st.s = []; keep() }
      draw();
    });
    return { size: size, open: function (k) { key = k; st = all[k] || { b: 700, s: [] }; un = []; now = null; id = null; er = false } };
  })();

  function printSheet(withAns) {   // A4 · 여백 15mm(@page) · 학습지는 한 쪽에 2문제쯤(생각 칸이 넉넉하도록 쪽이 늘어남)
    var lv = lvOf(cur.lv), list = D.data[lv.id] || [], old = document.getElementById('thPrint'); if (old) old.remove();
    var area = esc(D.title);
    var h = '<div id="thPrint"><header class="th-phead"><h1>사고력 수학 · ' + area + ' — ' + esc(lv.nm) + (withAns ? ' 정답과 풀이' : ' 학습지') + '</h1>'
      + (withAns ? '' : '<p class="th-pname"><span>학년</span><span>반</span><span>번</span><span class="th-pnm">이름</span></p>') + '</header>';
    var secs = list.map(function (p, i) {
      return '<section class="th-pq' + (withAns ? ' th-pqa' : '') + '"><div class="th-pqh"><b>' + (i + 1) + '번</b></div><div class="th-q">' + p.q + '</div>' + (p.fig ? '<div class="th-pfig">' + p.fig + '</div>' : '')
        + (p.a.t === 'pick' ? '<p class="th-popts">' + p.a.o.map(function (o, j) { return '①②③④⑤⑥⑦'[j] + ' ' + esc(o) }).join('　') + '</p>' : '')
        + (withAns ? solHtml(p) : '<div class="th-pspace"><span>생각한 과정 (그림·식·표로 써도 좋아요)</span></div><div class="th-pa"><span>답</span><i></i></div>') + '</section>';
    });
    if (withAns) h += secs.join('');
    else {   // 한 쪽(쓸 수 있는 높이 약 262mm)에 들어갈 만큼 묶고, 남는 높이는 '생각한 과정' 칸이 나눠 가짐 — 칸마다 적어도 55mm
      // 실제 높이를 잼: 인쇄 폭(178mm)으로 화면 밖에 그려 보고, 쓰는 칸은 가장 작은 55mm로 둔 높이
      var mm = 96 / 25.4, box = document.createElement('div'); box.id = 'thPrint'; box.className = 'th-measure';
      box.innerHTML = secs.join(''); document.body.appendChild(box);
      var est = [].map.call(box.querySelectorAll('.th-pq'), function (el) { return el.getBoundingClientRect().height / mm + 5 });
      box.remove();
      var head = h.slice(h.indexOf('<header')); h = h.slice(0, h.indexOf('<header'));
      var pages = [], grp = [], used = 24;   // 첫 쪽은 머리말 자리
      est.forEach(function (e, i) { if (grp.length && used + e > 266) { pages.push(grp); grp = []; used = 0 } grp.push(i); used += e });
      pages.push(grp);
      h += pages.map(function (pg, k) { return '<div class="th-ppage">' + (k ? '' : head) + pg.map(function (i) { return secs[i] }).join('') + '</div>' }).join('');
    }
    document.body.insertAdjacentHTML('beforeend', h + '</div>');
    document.documentElement.classList.add('th-printing');
    setTimeout(function () { window.print(); setTimeout(function () { document.documentElement.classList.remove('th-printing') }, 500) }, 60);
  }

  A.addEventListener('click', function (e) { var p = e.target.closest('.th-pick'); if (p) check(p.dataset.v, p); else if (e.target.closest('.th-ok')) check() });
  A.addEventListener('keydown', function (e) { if (e.key !== 'Enter' || !e.target.classList.contains('th-in')) return; e.preventDefault(); var all = A.querySelectorAll('.th-in'), n = all[+e.target.dataset.i + 1]; if (n && !n.value) n.focus(); else check() });
  A.addEventListener('input', function (e) { e.target.classList.remove('no') });
  K.addEventListener('click', function (e) { if (e.target.closest('[data-k]') && !solved) { opened++; keys(); msg(''); fit() } });
  S.addEventListener('click', function (e) { if (!e.target.closest('#nbNx')) return; if (cur.no < D.data[cur.lv].length) open(cur.lv, cur.no + 1); else open(D.levels[D.levels.map(function (l) { return l.id }).indexOf(cur.lv) + 1].id, 1) });
  $('nbL').addEventListener('click', function (e) { var b = e.target.closest('[data-lv]'); if (b) { var n = D.data[b.dataset.lv].findIndex(function (_, i) { return !mine[b.dataset.lv + '-' + (i + 1)] }); open(b.dataset.lv, n < 0 ? 1 : n + 1) } });
  $('nbN').addEventListener('click', function (e) { var b = e.target.closest('[data-no]'); if (b) open(cur.lv, +b.dataset.no) });
  $('nbAn').addEventListener('click', function () { BK.ask('정답과 풀이를 볼까요? 보면 이 문제는 푼 것으로 남지 않아요.', '정답 보기', function () {
    if (solved) return; if (P.a.t !== 'pick') { var want = P.a.t === 'num' ? [P.a.v] : P.a.f.map(function (x) { return x.v }); A.querySelectorAll('.th-in').forEach(function (e, i) { e.value = want[i]; e.classList.remove('no') }) } win(true) }) });
  document.querySelectorAll('[data-pr]').forEach(function (b) { b.addEventListener('click', function () { b.closest('details').open = false; printSheet(b.dataset.pr === '1') }) });
  var T; window.addEventListener('resize', function () { clearTimeout(T); T = setTimeout(fit, 100) }); window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  function hash() { var m = /^#(\w+)-(\d+)$/.exec(location.hash); if (m && D.data[m[1]]) { open(m[1], +m[2]); return true } return false }
  window.addEventListener('hashchange', hash); if (!hash()) open(cur.lv, cur.no);
  var AC = null;
  function chime() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime + .02; [523, 659, 784].forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .1); g.gain.exponentialRampToValueAtTime(.12, t + i * .1 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .1 + .3); o.connect(g); g.connect(AC.destination); o.start(t + i * .1); o.stop(t + i * .1 + .35) }) } catch (e) {} }
})();
