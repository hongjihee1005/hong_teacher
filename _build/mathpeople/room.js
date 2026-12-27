/* 수학자 한 사람의 화면(2026-12-27): 이야기 → 해 보기 → 발견 → 확인. 자료 window.MP(build.py가 넣음). 간 곳은 이 기기 hj-mathpeople-v1 */
(function () {
  var P = window.MP, D = document, $ = BK.$, B = D.body, KEY = 'hj-mathpeople-v1', step = 0, pg = 0, acted = false, tall0 = null;
  var SN = ['이야기', '해 보기', '발견', '확인'], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') }
  function mark() { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); o[P.id] = 1; localStorage.setItem(KEY, JSON.stringify(o)) } catch (e) { } }
  function tall() { return innerWidth <= 900 || innerWidth / innerHeight < 1 }
  function nav() {
    B.dataset.s = step; [].forEach.call($('st').children, function (b, i) { b.setAttribute('aria-current', i === step ? 'step' : 'false') });
    var last = step === 3 && pg === 3; $('go').hidden = last || step === 3 && pg < 3; $('go').className = step === 1 && !acted ? 'lo' : ''; $('go').firstChild.textContent = step === 1 && !acted ? '건너뛰기' : '이어서'; $('bk').disabled = step === 0 && pg === 0;
    var n = step === 0 ? P.story.length + 1 : step === 3 ? 3 : 0, h = ''; for (var i = 0; i < n; i++) h += '<i' + (i === Math.min(pg, n - 1) ? ' class="on"' : '') + '></i>'; $('dt').innerHTML = h;
  }
  function story() {
    var s = $('say'); s.className = pg ? 'tx' : 'ti'; s.innerHTML = pg ? '<p>' + P.story[pg - 1] + '</p>' : '<h2>' + P.name + '</h2><b>' + P.nick + '</b><p>' + P.life + '<br>' + P.place + '</p>';
    B.style.setProperty('--z', [1, 1.13, 1.06, 1.2, 1.1][pg]); B.style.setProperty('--ox', ['50%', '78%', '40%', '66%', '88%'][pg]);
  }
  /* 해 보기 */
  var fs = [], ff = 0, fcb = null, fh = null, fo = null;
  var K = {
    still: still, h: function (t) { $('qh').innerHTML = t.replace('<br>', ' <br>') }, say: function (t, k) { var m = $('ms'); m.innerHTML = t; m.className = k || ''; m.style.animation = 'none'; m.offsetWidth; m.style.animation = '' },
    btn: function (L) { var b = $('bt'); b.innerHTML = ''; $('pd').innerHTML = ''; fs = []; L.forEach(function (x) { var e = D.createElement('button'); e.type = 'button'; e.textContent = x.t; if (x.go) e.className = 'go'; e.onclick = x.f; b.appendChild(e) }) },
    done: function () { acted = true; nav(); $('go').classList.add('hi') },
    /* V가 있으면 안내 아래에 식(글 {}마다 칸), 없으면 놀이 안의 .nf 칸을 씀 */
    num: function (V, form, cb, hint, one) {
      K.btn([]); fcb = cb; fh = hint; fo = one; ff = 0; var pd = $('pd'), k = 0;
      pd.innerHTML = (V ? '<p class="eq">' + form.replace(/\{\}/g, function () { return '<b class="nf" data-v="' + V[k++] + '"></b>' }) + '</p>' : '') + '<div class="np">' + '1234567890'.split('').map(function (n) { return '<button type="button" data-k="' + n + '">' + n + '</button>' }).join('') + '<button type="button" data-k="x" aria-label="지우기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11v12H9l-6-6zM12 10l5 4M17 10l-5 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
      fs = [].slice.call((V ? pd : $('pl')).querySelectorAll('.nf')); fs.forEach(function (f, i) { f.setAttribute('role', 'button'); f.tabIndex = 0; f.onclick = function () { if (!f.classList.contains('ok')) sel(i) } }); sel(0)
    }
  };
  function sel(i) { ff = i; fs.forEach(function (f, k) { f.classList.toggle('on', k === i) }) }
  function put(c) {
    var f = fs[ff]; if (!f || f.classList.contains('ok')) return; var t = f.textContent, v = f.dataset.v; if (f.classList.contains('no')) { t = ''; f.classList.remove('no') }
    t = c === 'x' ? t.slice(0, -1) : (t + c).slice(0, v.length); f.textContent = t; if (t.length < v.length) return;
    if (t !== v) { f.classList.add('no'); return K.say(typeof fh === 'function' ? fh(ff) : fh, 'bad') }
    f.classList.add('ok'); f.classList.remove('on'); var me = ff, left = -1; for (var i = 1; i <= fs.length; i++) { var j = (ff + i) % fs.length; if (!fs[j].classList.contains('ok')) { left = j; break } }
    if (left < 0) { var cb = fcb; $('pd').innerHTML = fs[0].closest('#pd') ? $('pd').querySelector('.eq').outerHTML : ''; fs = []; return cb() } sel(left); if (fo) fo(me)
  }
  function act() { K.tall = tall0 = tall(); acted = false; B.dataset.w = P.act.w; $('pl').innerHTML = ''; $('pl').onclick = null; K.btn([]); W[P.act.w]($('pl'), K, P.act); nav() }
  function find() { $('find').innerHTML = '<div class="sh">' + P.finds.map(function (f, i) { return '<section>' + P.figs[i] + '<h2>' + esc(f[0]) + '</h2><p>' + esc(f[1]) + '</p></section>' }).join('') + '</div>' }
  function quiz() {
    var q = P.quiz[pg], s = $('quiz');
    if (!q) { mark(); s.innerHTML = '<div class="sh kp"><div><h2>기억해요</h2><ul>' + P.keep.map(function (t) { return '<li>' + esc(t) + '</li>' }).join('') + '</ul><p class="src">더 알아보기 ' + P.src.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>' }).join(', ') + '</p></div>' + (P.next ? '<a class="nx" href="' + P.next[0] + '.html"><svg viewBox="-112 -140 224 172" aria-hidden="true">' + P.next[2] + '</svg><b>다음은 ' + P.next[1] + '</b></a>' : '<a class="nx" href="index.html"><svg viewBox="-112 -140 224 172" aria-hidden="true">' + P.next0 + '</svg><b>오늘까지 다 왔어요</b></a>') + '</div>'; return }
    s.innerHTML = '<div class="sh qz"><h2>' + esc(q[0]) + '</h2><div>' + q[1].map(function (o, k) { return '<button type="button" data-k="' + k + '">' + esc(o) + '</button>' }).join('') + '</div><p aria-live="polite"></p></div>'; var ok = false;
    s.querySelector('div>div').onclick = function (e) {
      var b = e.target.closest('button'); if (!b || ok) return; var p = s.querySelector('p');
      if (+b.dataset.k !== q[2]) { b.className = 'no'; p.className = 'bad'; p.textContent = '다시 생각해 보세요.'; return }
      ok = true; b.className = 'ok'; p.className = 'ok'; p.innerHTML = '<span>맞아요! ' + esc(q[3]) + '</span><button type="button">' + (pg < 2 ? '이어서' : '다 풀었어요') + '</button>'; p.querySelector('button').onclick = next; p.querySelector('button').focus({ preventScroll: true })
    }
  }
  function show(s, p) {
    var old = step; step = s; pg = p || 0; if (s === 0) story(); if (s === 1 && old !== 1 || s === 1 && !$('pl').firstChild) act(); if (s === 2) find(); if (s === 3) quiz(); nav();
    if (history.replaceState) history.replaceState(null, '', s ? '#' + s : location.pathname); if (tall()) scrollTo(0, 0)
  }
  function next() { if (step === 0 && pg < P.story.length || step === 3 && pg < 3) show(step, pg + 1); else if (step < 3) show(step + 1) }
  function back() { if (pg) show(step, pg - 1); else if (step) show(step - 1, step === 1 ? P.story.length : 0) }
  $('go').onclick = next; $('bk').onclick = back; $('st').onclick = function (e) { var b = e.target.closest('button'); if (b) show([].indexOf.call($('st').children, b)) };
  $('pd').onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) put(b.dataset.k) };
  D.addEventListener('keydown', function (e) {
    if (BK.asking() || e.ctrlKey || e.metaKey || e.altKey) return; if (step === 1 && fs.length) { if (/^[0-9]$/.test(e.key)) { put(e.key); return e.preventDefault() } if (e.key === 'Backspace') { put('x'); return e.preventDefault() } }
    if (e.target.closest && e.target.closest('[role=slider],#pl')) return; if (e.key === 'ArrowRight' && !$('go').hidden && step !== 1) next(); else if (e.key === 'ArrowLeft' && step !== 1) back()
  });
  addEventListener('resize', function () { if (step === 1 && tall() !== tall0 && (P.act.w === 'shadow') && !acted) act() });
  $('pr').onclick = function () { D.documentElement.classList.add('mp-printing'); var f = function () { print(); setTimeout(function () { D.documentElement.classList.remove('mp-printing') }, 500) }; (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(function () { setTimeout(f, 60) }) };
  show(+(/^#([1-3])$/.exec(location.hash) || [0, 0])[1]); mark0(); function mark0() { try { sessionStorage.setItem('hj-mathpeople-last', P.id) } catch (e) { } }
})();
