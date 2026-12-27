/* 교실 수학 놀이 공통 진행: 고르기·종이 미리 보기와 인쇄·차례와 점수·끝 (2026-12-27) */
(function () {
  var $ = BK.$, ID = window.PID, M = MP[ID], KEY = 'hj-play-set', LK = 'hj-play-lv', S = { v: 1 }, run = 0, began = 0, A, pg = [];
  function ld(k) { try { return JSON.parse(localStorage.getItem(k) || '{}') || {} } catch (e) { return {} } }
  function sv() { var o = ld(KEY), l = ld(LK); o[ID] = {}; M.opt.forEach(function (x) { o[ID][x.k] = S[x.k] }); if (M.lv) l[ID] = S.v; try { localStorage.setItem(KEY, JSON.stringify(o)); localStorage.setItem(LK, JSON.stringify(l)) } catch (e) {} }
  (function () { var o = ld(KEY)[ID] || {}, v = ld(LK)[ID]; M.opt.forEach(function (x) { S[x.k] = x.l.some(function (y) { return y[0] === o[x.k] }) ? o[x.k] : x.d }); if (M.lv && v >= 0 && v <= 2) S.v = v; if (ID === 'fracwar' && o.b === undefined && S.v === 2) S.b = 0; S.c = M.cnt ? M.cnt.d : 1 })();
  var au; function beep(f, d, w) { try { au = au || new (window.AudioContext || window.webkitAudioContext)(); var t = au.currentTime + (w || 0), o = au.createOscillator(), g = au.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(au.destination); o.start(t); o.stop(t + d) } catch (e) {} }
  function btns(p) { return M.opt.filter(function (x) { return !!x.p === p }).map(function (x) { return '<div class="og">' + x.l.map(function (y) { return '<button type="button" data-o="' + x.k + '" data-v="' + y[0] + '" aria-pressed="' + (S[x.k] === y[0]) + '">' + y[1] + '</button>' }).join('') + '</div>' }).join('') }
  function head() { var L = M.lv && M.lv(S); $('lv').innerHTML = L ? CP.LVN.map(function (n, i) { return '<button type="button" data-l="' + i + '" aria-pressed="' + (i === S.v) + '" title="' + L[i] + '">' + n + '</button>' }).join('') : ''; $('de').textContent = L ? L[S.v] : ''; $('op').innerHTML = btns(false) }
  /* 종이: 첫 쪽을 줄여서 깔판 위에 */
  function paper() { pg = M.pages(S); var p = $('pp'); if (p) p.innerHTML = '<div class="a4">' + pg[0] + '</div>'; fit() }
  function fit() { [].forEach.call(document.querySelectorAll('.a4'), function (a) { var w = a.parentNode.clientWidth; a.style.transform = 'scale(' + w / 794 + ')' }) }
  addEventListener('resize', fit);
  function big() {
    var two = pg.length > 1 && innerWidth > innerHeight; $('bg').hidden = false;
    $('bg').innerHTML = '<div class="bp">' + pg.slice(0, two ? 2 : 1).map(function (x) { return '<div class="pf"><div class="a4">' + x + '</div></div>' }).join('') + '</div><div class="bt2">' + (btns(true) ? '<div class="po">' + btns(true) + '</div>' : '') + (M.cnt && S.w !== 'q' ? '<div class="ct"><span>' + M.cnt.n + '</span><button type="button" data-c="-1" aria-label="하나 줄이기">−</button><b>' + S.c + '</b><button type="button" data-c="1" aria-label="하나 늘리기">+</button></div>' : '') + '<p>모두 ' + pg.length + '쪽</p><button type="button" class="go" id="gp">인쇄하기</button><button type="button" class="cl" id="xb">놀이로 돌아가기</button></div>'; fit();
  }
  $('bg').onclick = function (e) {
    var b = e.target.closest('button'); if (e.target === $('bg') || b && b.id === 'xb') { $('bg').hidden = true; $('bg').innerHTML = ''; return } if (!b) return;
    if (b.dataset.c) { S.c = Math.max(1, Math.min(M.cnt.max, S.c + (+b.dataset.c))); paper(); big() } else if (b.dataset.o) { setO(b); paper(); big(); sv() }
    else if (b.id === 'gp') { var s = $('cpSheet'), h = document.documentElement; s.innerHTML = pg.join(''); h.classList.add('cp-printing'); var off = function () { h.classList.remove('cp-printing'); removeEventListener('afterprint', off) }; addEventListener('afterprint', off); (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(function () { print() }, 100) }) }
  };
  [].forEach.call(document.querySelectorAll('[data-pr]'), function (b) { b.onclick = big });
  function setO(b) { var o = M.opt.filter(function (x) { return x.k === b.dataset.o })[0]; o.l.forEach(function (y) { if (String(y[0]) === b.dataset.v) S[o.k] = y[0] }) }
  function change(f) { function go() { f(); sv(); head(); paper(); start() } began ? BK.ask('지금 놀이를 그만두고 새로 시작할까요?', '새로 시작', go) : go() }
  $('op').onclick = function (e) { var b = e.target.closest('[data-o]'); if (b && b.getAttribute('aria-pressed') !== 'true') change(function () { setO(b) }) };
  $('lv').onclick = function (e) { var b = e.target.closest('[data-l]'); if (b && +b.dataset.l !== S.v) change(function () { S.v = +b.dataset.l; if (ID === 'fracwar') S.b = S.v === 2 ? 0 : 1 }) };
  function start() {
    var me = ++run; began = 0; $('en').hidden = true; $('gm').onclick = null; var g = $('gm').cloneNode(false); $('gm').replaceWith(g); g.className = 'gm g-' + ID;
    A = { S: S, el: g, still: matchMedia('(prefers-reduced-motion:reduce)').matches, live: function () { return me === run }, beep: beep, good: function () { beep(523, .12); beep(659, .12, .12); beep(784, .25, .24) }, moved: function () { began = 1 }, rest: function () { began = 0 }, key: null,
      turn: function (n, t, sc) { $('tn').innerHTML = Array.from({ length: n || 0 }, function (_, i) { return '<span class="' + (i === t ? 'on' : '') + '" style="--c:' + PA.C[i] + '"><i></i>' + PA.CN[i] + (sc ? ' <b>' + sc[i] + '</b>' : '') + '</span>' }).join('') },
      dl: function (t) { $('dl').textContent = t }, card: function (v) { $('dc').innerHTML = v === '' ? '' : '<span>' + v + '</span>' },
      end: function (w, t, sub, more) { beep(523, .2); beep(659, .2, .13); beep(784, .2, .26); beep(1047, .3, .39); began = 0; $('en').hidden = false; $('en').innerHTML = '<div class="ep" style="--c:' + (w >= 0 ? PA.C[w] : '#6A665B') + '"><svg viewBox="-30 -58 60 74" aria-hidden="true">' + PA.pawn(w >= 0 ? PA.C[w] : '#A39C8C') + '</svg><h2>' + t + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '<div>' + (more ? '<button type="button" id="mr">이어서 하기</button>' : '<a href="index.html">다른 놀이</a>') + '<button type="button" class="go" id="ag">한 판 더</button></div></div>'; $('ag').onclick = start; if (more) $('mr').onclick = function () { $('en').hidden = true; began = 1 }; $('ag').focus({ preventScroll: true }) } };
    GP[ID](A); window.PT = A;
  }
  if ($('dr')) $('dr').onclick = function () { if (!A.drum) return; var d = $('dr'); d.classList.remove('spin'); void d.offsetWidth; d.classList.add('spin'); [0, .15, .3, .45, .6].forEach(function (w, i) { beep(240 + i * 40, .06, w) }); A.drum() };
  document.addEventListener('keydown', function (e) { if (BK.asking() || e.ctrlKey || e.metaKey || e.altKey) return; if (!$('bg').hidden) { if (e.key === 'Escape') $('xb').click(); return } if ($('en').hidden && A.key && !(e.key === 'Enter' && e.target.closest('button,a,summary'))) A.key(e) });
  document.body.insertAdjacentHTML('afterbegin', PA.DEF); if ($('fg')) { $('fg').innerHTML = PA.flags(30); $('dr').querySelector('svg').innerHTML = PA.drum() } if ($('sc')) $('sc').innerHTML = PA.sci();
  head(); paper(); start(); document.fonts.ready.then(fit);
})();
