/* 어림 왕: 열 판, 줄자를 당겨 답하고 차이를 빨간 길이로 봄 (2026-12-27) */
(function () {
  var $ = BK.$, ID = window.EID, G = EGAMES[ID], LK = 'hj-est-lv', BB = 'hj-est-best', LV = ['쉬움', '보통', '도전'], lv = 1, k, sum, log, r, st, mine, real, T0, tm = [];
  function ld(x) { try { return JSON.parse(localStorage.getItem(x) || '{}') || {} } catch (e) { return {} } }
  function sv(x, k, v) { var o = ld(x); o[k] = v; try { localStorage.setItem(x, JSON.stringify(o)) } catch (e) {} }
  var o = ld(LK)[ID]; if (o >= 0 && o <= 2) lv = o;
  var au; function beep(f, d, w) { try { au = au || new (window.AudioContext || window.webkitAudioContext)(); var t = au.currentTime + (w || 0), o = au.createOscillator(), g = au.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(au.destination); o.start(t); o.stop(t + d) } catch (e) {} }
  function num(v) { return r.step < 1 ? String(Math.round(v * 10) / 10) : String(Math.round(v)) }
  function amt(v) { var u = r.unit(); return u === '°' ? num(v) + u : num(v) + '<u>' + u + '</u>' }
  function stars(n) { return '<span class="st" role="img" aria-label="별 ' + n + '개">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < n ? 'y' : '') + '">★</i>' }).join('') + '</span>' }
  function clear() { tm.forEach(clearTimeout); tm = [] }

  /* ---------- 줄자 ---------- */
  var W, H, X0, sc;
  function size() { var b = $('tp').getBoundingClientRect(); W = b.width; H = b.height; X0 = Math.min(150, W * .16) - 4; sc = (W - X0 - (W < 600 ? 22 : 46)) / r.max }
  function px(v) { return X0 + v * sc }
  function major() { var L = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000], w = W < 600 ? 40 : 66; for (var i = 0; i < L.length; i++) if (L[i] * sc >= w + String(r.max).length * (W < 600 ? 3 : 6)) return L[i]; return L[L.length - 1] }
  function draw() {
    size(); var end = real == null ? mine : Math.max(mine, real), M = major(), s = '', x1 = px(Math.min(r.max, end)), fs = Math.min(H * .36, 34), n = Math.round(M / (M * sc >= 90 ? 10 : 5) * 100) / 100, i, v;
    s += '<rect x="' + X0 + '" y="' + H * .36 + '" width="' + (px(r.max) - X0) + '" height="' + H * .28 + '" rx="5" fill="#26323A" opacity=".13"/>';
    if (end > 0) {
      s += '<g filter="url(#eS)"><rect x="' + X0 + '" width="' + (x1 - X0) + '" height="' + H + '" fill="#F2C230"/></g><rect x="' + X0 + '" width="' + (x1 - X0) + '" height="' + H * .16 + '" fill="#fff" opacity=".3"/><rect x="' + X0 + '" y="' + H * .87 + '" width="' + (x1 - X0) + '" height="' + H * .13 + '" fill="#8a5a00" opacity=".2"/>';
      if (real != null && mine !== real) s += '<rect class="df" x="' + px(Math.min(mine, real)) + '" width="' + Math.abs(px(real) - px(mine)) + '" height="' + H + '" fill="#C2452F"/>';
      for (i = 0; (v = i * n) <= end + 1e-6; i++) { var mj = Math.abs(v / M - Math.round(v / M)) < 1e-6, x = px(v), d = real != null && v > Math.min(mine, real) && v <= Math.max(mine, real), c = d ? '#fff' : '#2b2410'; if (v > 0) s += '<path d="M' + x.toFixed(1) + ' 0v' + (H * (mj ? .42 : .24)).toFixed(1) + '" stroke="' + c + '" stroke-width="' + (mj ? 3 : 1.7) + '"' + (d ? ' opacity=".7"' : '') + '/>'; if (mj && v > 0) s += '<text x="' + (x - 6).toFixed(1) + '" y="' + H * .8 + '" text-anchor="end" font-size="' + fs + '" fill="' + (d && x - 8 - String(Math.round(v)).length * fs * .6 > px(Math.min(mine, real)) ? '#fff' : '#2b2410') + '"' + '>' + Math.round(v) + '</text>' }
    }
    if (real == null && st === 'ask') s += '<g class="hk" filter="url(#eS)"><rect x="' + (x1 - 7) + '" y="-7" width="22" height="' + (H + 14) + '" rx="6" fill="#4A5660"/><path d="M' + (x1 + 1) + ' ' + H * .34 + 'V' + H * .66 + 'M' + (x1 + 7) + ' ' + H * .34 + 'V' + H * .66 + '" stroke="#fff" stroke-width="2.500" opacity=".7"/></g>';
    $('tS').setAttribute('viewBox', '0 0 ' + W + ' ' + H); $('tS').innerHTML = s;
    var a = $('fM'), b = $('fR'); a.hidden = !(st === 'ask' || (st === 'end' && mine !== real)); b.hidden = real == null; if (!b.hidden && a.hidden) { b.innerHTML = '<small>꼭 맞음</small>' + amt(real); var q = Math.max(0, Math.min(W - b.offsetWidth, px(real) - b.offsetWidth / 2)); b.style.left = q + 'px'; b.style.setProperty('--p', px(real) - q + 'px') } if (a.hidden) return;
    a.innerHTML = (real == null ? '' : '<small>내 어림</small>') + amt(mine); a.className = 'fl' + (real == null ? ' live' : '');
    var ma = Math.min(px(mine), px(r.max)), wa = a.offsetWidth, la = ma - wa / 2, clamp = function (x, w) { return Math.max(0, Math.min(W - w, x)) };
    if (real != null) { b.innerHTML = '<small>실제</small>' + amt(real); var mb = px(real), wb = b.offsetWidth, L = mine <= real, l1, l2, w1 = L ? wa : wb, w2 = L ? wb : wa; l1 = clamp((L ? ma : mb) - w1 + 24, w1); l2 = clamp((L ? mb : ma) - 24, w2); if (l1 + w1 + 6 > l2) { l2 = clamp(l1 + w1 + 6, w2); l1 = Math.max(0, Math.min(l1, l2 - w1 - 6)) } la = L ? l1 : l2; b.style.left = (L ? l2 : l1) + 'px'; b.style.setProperty('--p', mb - (L ? l2 : l1) + 'px') }
    else la = clamp(la, wa);
    a.style.left = la + 'px'; a.style.setProperty('--p', ma - la + 'px');
  }
  function set(v) { mine = Math.max(0, Math.min(r.max, Math.round(v / r.step) * r.step)); mine = Math.round(mine * 10) / 10; draw(); var t = $('tp'); t.setAttribute('aria-valuenow', mine); t.setAttribute('aria-valuetext', num(mine) + r.unit()); if ($('ok')) $('ok').disabled = !mine }
  function drag(e) { var b = $('tp').getBoundingClientRect(); set((e.clientX - b.left - X0) / sc) }
  $('tp').addEventListener('pointerdown', function (e) { if (st !== 'ask') return; $('tp').setPointerCapture(e.pointerId); drag(e); $('tp').focus({ preventScroll: true }) });
  $('tp').addEventListener('pointermove', function (e) { if (st === 'ask' && $('tp').hasPointerCapture(e.pointerId)) drag(e) });
  $('tp').addEventListener('keydown', function (e) { if (st !== 'ask') return; var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (d) { e.preventDefault(); set(mine + d * r.step) } else if (e.key === 'Enter' && mine) { e.preventDefault(); check() } });

  /* ---------- 한 판 ---------- */
  function bar() { $('kk').textContent = k < 10 ? k + 1 + ' / 10' : '끝'; $('ss').textContent = '별 ' + sum }
  function scene(h) { $('sv').innerHTML = h; $('sv').className.baseVal = ''; document.body.dataset.p = EA.P }
  function begin() { clear(); k = 0; sum = 0; log = []; $('en').hidden = true; next() }
  function next() { clear(); if (k >= 10) return finish(); r = G.make(lv); mine = 0; real = null; bar(); r.look ? look() : r.clock ? clock() : ask() }
  function head(p) { $('qq').innerHTML = r.q(p) }
  function ask() { st = 'ask'; head(); if (!r.look) scene(r.svg()); $('tp').tabIndex = 0; $('ct').className = 'ct'; $('ct').innerHTML = '<div class="pm"><button type="button" id="mi" aria-label="줄이기">−</button><span>줄자를 당겨요</span><button type="button" id="pl" aria-label="늘리기">+</button></div><button type="button" class="go" id="ok" disabled>이걸로 할게요</button>'; hold('mi', -1); hold('pl', 1); $('ok').onclick = check; set(0) }
  function hold(id, d) { var b = $(id), t; function go(w) { set(mine + d * r.step); t = setTimeout(function () { go(Math.max(40, w * .82)) }, w) } b.onpointerdown = function (e) { e.preventDefault(); go(420) }; b.onpointerup = b.onpointerleave = b.onpointercancel = function () { clearTimeout(t) }; b.onclick = function (e) { if (!e.detail) set(mine + d * r.step) } }
  function big(t, id) { $('ct').className = 'ct'; $('ct').innerHTML = '<button type="button" class="go" id="' + id + '">' + t + '</button>'; return $(id) }
  function look() {
    st = 'look'; head('look'); scene(r.svg()); draw(); $('tp').tabIndex = -1;
    big('보기', 'lk').onclick = function () { $('ct').innerHTML = '<div class="pk"><i style="animation-duration:' + r.look + 's"></i></div>'; $('sv').classList.add('see'); beep(660, .1); tm.push(setTimeout(function () { $('sv').classList.remove('see'); beep(440, .12); ask() }, r.look * 1000 + 250)) };
    $('lk').focus({ preventScroll: true });
  }
  function clock() {
    st = 'clock'; head(); scene(r.svg()); draw(); $('tp').tabIndex = -1;
    big('시작', 'go').onclick = function () {
      T0 = performance.now(); $('sv').classList.add('run'); beep(660, .1);
      big('멈춤', 'so').onclick = function () { clear(); st = 'end'; r.step = .1; mine = Math.round((performance.now() - T0) / 100) / 10; var m = mine; mine = Math.min(mine, r.max); $('hc').textContent = ''; check(m) }; $('so').classList.add('stop'); $('so').focus({ preventScroll: true });
      if (r.help) [1, 2, 3].forEach(function (i) { tm.push(setTimeout(function () { $('hc').textContent = i; beep(520, .07) }, i * 1000)) }), tm.push(setTimeout(function () { $('hc').textContent = '' }, 3700));
    };
    $('go').focus({ preventScroll: true });
  }
  function check(m) {
    if (typeof m !== 'number') { if (!mine) return; m = mine }
    st = 'end'; real = r.real; var u = r.unit(), s = G.score ? G.score(m, real, lv) : (function (e) { return e <= .05 ? 3 : e <= .15 ? 2 : e <= .3 ? 1 : 0 })(Math.abs(m - real) / Math.max(1, real));
    sum += s; log.push([m, real, s, u, r.max]); bar(); $('tp').tabIndex = -1; mine = m > r.max ? r.max : m;
    if (r.re) scene(r.re(m)); else if (r.ov) $('sv').insertAdjacentHTML('beforeend', '<g class="ov">' + r.ov() + '</g>'); $('sv').classList.add('see');
    var d = Math.round(Math.abs(m - real) * 10) / 10; draw(); if (m !== mine) $('fM').innerHTML = '<small>내 어림</small>' + amt(m);
    $('ct').className = 'ct re'; $('ct').innerHTML = stars(s) + '<p><b>' + (d ? '빨간 만큼, ' + num(d) + u + ' 달랐어요.' : '꼭 맞혔어요!') + '</b> ' + (r.note ? r.note(m) + ' ' : '') + r.why + '</p><button type="button" class="go" id="nx">' + (k < 9 ? '이어서' : '결과 보기') + '</button>';
    $('nx').onclick = function () { k++; next() }; setTimeout(function () { var b = $('nx'); if (b) b.focus({ preventScroll: true }) }, 400);
    if (s) for (var i = 0; i < s; i++) beep([523, 659, 784][i], .16, i * .13); else beep(300, .2);
  }
  function finish() {
    var avg = sum / 10, t = avg >= 2.5 ? '어림 왕!' : avg >= 1.8 ? '어림 박사' : avg >= 1 ? '어림 탐험가' : '어림 새싹', bk = ID + lv, b = ld(BB)[bk]; if (!(b >= sum)) sv(BB, bk, sum); bar();
    $('en').hidden = false; $('en').innerHTML = '<div class="hd"><strong>' + t + '</strong><p>' + G.name + ' ' + LV[lv] + ' 열 판에서 별 <b>' + sum + '</b>개' + (b > sum ? ' (가장 많이 모은 별 ' + b + '개)' : '') + '</p></div><ol>' + log.map(function (l, i) { var a = Math.min(1, l[0] / l[4]) * 100, c = l[1] / l[4] * 100; return '<li><i>' + (i + 1) + '</i><div class="b"><u style="width:' + Math.min(a, c) + '%"></u><em style="left:' + Math.min(a, c) + '%;width:' + Math.abs(a - c) + '%"></em></div><span>' + fmt(l[0]) + l[3] + ' <small>실제 ' + fmt(l[1]) + l[3] + '</small></span>' + stars(l[2]) + '</li>' }).join('') + '</ol><div class="bt"><a href="index.html">다른 어림하기</a><button type="button" class="go" id="ag">다시 하기</button></div>';
    $('ag').onclick = begin; $('ag').focus({ preventScroll: true }); if (avg >= 1.8) [523, 659, 784, 1047].forEach(function (f, i) { beep(f, .2, i * .14) });
  }
  function fmt(v) { return String(Math.round(v * 10) / 10) }

  /* ---------- 단계 · 장소 ---------- */
  function lvs() { $('lv').innerHTML = LV.map(function (n, i) { return '<button type="button" data-l="' + i + '" aria-pressed="' + (i === lv) + '" title="' + G.lv[i] + '">' + n + '</button>' }).join('') }
  $('lv').onclick = function (e) { var b = e.target.closest('[data-l]'); if (!b || +b.dataset.l === lv) return; var go = function () { lv = +b.dataset.l; sv(LK, ID, lv); lvs(); begin() }; k > 0 && k < 10 ? BK.ask('지금까지 모은 별을 두고 첫 판부터 다시 할까요?', LV[+b.dataset.l] + ' 시작', go) : go() };
  function place() { $('pc').innerHTML = EA.pick() }
  $('pc').onclick = function (e) { var b = e.target.closest('[data-w]'); if (!b) return; EA.set(b.dataset.w); place(); document.body.dataset.p = EA.P; if ($('sv').classList.contains('run')) return; if (!$('en').hidden) return; var see = $('sv').classList.contains('see'); head(st === 'look' ? 'look' : ''); if (st === 'end' && r.re) scene(r.re(mine)); else { scene(r.svg()); if (st === 'end' && r.ov) $('sv').insertAdjacentHTML('beforeend', '<g class="ov">' + r.ov() + '</g>') } if (see) $('sv').classList.add('see'); draw() };
  addEventListener('resize', function () { if (r) draw() });
  document.body.insertAdjacentHTML('afterbegin', EA.DEF); $('cs').innerHTML = EA.CASE; lvs(); place(); begin(); document.fonts.ready.then(draw);
  window.EST = { get r() { return r }, get st() { return st }, set: set, check: check };
})();
