/* 그림 수학 사전 팝업북: 장소 펼치기 · 낱말 고르기 · 낱말 맞히기 · 인쇄. 자료 MD = {t: 낱말, p: 장소, m: 이름표 자리, quiz} */
(function () {
  var D = document, $ = function (s) { return D.querySelector(s) }, P = MD.p, TM = {}, WHERE = {}, cur = -1, sel = '', quick = matchMedia('(prefers-reduced-motion:reduce)').matches, seq = 0;
  MD.t.forEach(function (t) { TM[t.w] = t }); P.forEach(function (p, i) { p.w.forEach(function (w) { WHERE[w] = i }) });
  var bk = $('#bk'), img = $('#im'), rise = $('#rs'), sv = $('#ln'), lb = $('#lb'), LP = $('#lp'), RP = $('#rp'), chips = $('#ch');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };
  var nb = function (s) { return s.replace(/(\d) (cm|m|kg|g|L|mL|분|°)(?![a-zA-Z가-힣])/g, '$1\u00a0$2') };
  var frac = function (s) { return nb(esc(s)).replace(/(\d+)\/(\d+)/g, '<span class="fd-fr"><i>$1</i><i>$2</i></span>') };
  var fig = function (t) { return FIGW[t.w] ? FIGW[t.w]() : t.fig && FIG[t.fig] ? FIG[t.fig]() : '' };
  var src = function (n) { return 'img/' + n + '.webp' }, cache = {};
  function pre(n) { if (!cache[n]) { cache[n] = new Image(); cache[n].src = src(n) } return cache[n] }
  function ready(n, f) { var i = pre(n); if (i.complete) f(); else i.onload = i.onerror = f }
  function find(w) { return TM[w] || MD.t.filter(function (t) { return t.w.split('·').indexOf(w) >= 0 || t.w.split(/과 |와 /).indexOf(w) >= 0 })[0] }
  /* 장소 펼치기: 빈 책 → 솟는 그림 셋 → 다 솟은 그림 */
  function place(i, then) {
    i = (i + P.length) % P.length; var p = P[i], me = ++seq; cur = i; bk.classList.add('mv'); sv.innerHTML = '';
    lb.innerHTML = p.w.map(function (w) { var q = MD.m[p.id][w].p; return '<button type="button" data-w="' + esc(w) + '" style="left:' + q[0] + '%;top:' + q[1] + '%">' + esc(w) + '</button>' }).join('');
    chips.innerHTML = p.w.map(function (w) { return '<button type="button" data-w="' + esc(w) + '">' + esc(w) + '</button>' }).join('');
    $('#nm').textContent = p.n; D.title = p.n + ' · 그림 수학 사전 · 수학게임 · 교육 프로그램 · 초등교사 홍지희';
    [['#pv', -1], ['#nx', 1]].forEach(function (x) { var b = $(x[0]); if (b) { var n = P[(i + x[1] + P.length) % P.length].n; b.querySelector('span').textContent = n; b.setAttribute('aria-label', (x[1] < 0 ? '앞 장소 ' : '뒤 장소 ') + n) } });
    var show = function () { if (me !== seq) return; img.src = src(p.id); img.alt = p.n; img.style.visibility = 'visible'; rise.innerHTML = ''; bk.classList.remove('mv'); pre(P[(i + 1) % P.length].id) };
    if (then) then();
    ready(p.id, function () {
      if (me !== seq) return; if (quick) return show();
      var n = 0, go = function () { if (++n < 3) return; if (me !== seq) return; img.style.visibility = 'hidden'; var k = 0, st = function () { if (me !== seq) return; if (k === 3) return show(); rise.innerHTML = ''; rise.appendChild(pre(p.id + '-' + k)); k++; setTimeout(st, 85) }; st() };
      setTimeout(function () { if (n < 3 && me === seq) { n = 9; show() } }, 900); [0, 1, 2].forEach(function (k) { ready(p.id + '-' + k, go) });
    });
  }
  function lines(w) {
    var L = MD.m[P[cur].id][w].l; sv.innerHTML = L.map(function (l) { var d = 'M' + l.map(function (q) { return q[0] * 16 + ' ' + q[1] * 9 }).join('L'); return '<path d="' + d + '" class="a" pathLength="1"/><path d="' + d + '" class="b" pathLength="1"/>' }).join('');
  }
  function mark(w) { [].forEach.call(D.querySelectorAll('#lb button,#ch button'), function (b) { b.setAttribute('aria-pressed', b.dataset.w === w ? 'true' : 'false') }) }
  function page(t, more) {
    LP.innerHTML = '<h2>' + esc(t.w) + '</h2><p class="d">' + frac(t.d) + '</p>' + (t.conf ? '<p class="c"><b>헷갈리지 않기</b> ' + frac(t.conf) + '</p>' : '');
    RP.innerHTML = '<div class="fg">' + fig(t) + '</div>' + (t.ex ? '<p class="e">' + frac(t.ex) + '</p>' : '') + (more || '');
    LP.scrollTop = RP.scrollTop = 0; fit();
  }
  /* 글이 쪽보다 길면 글자를 조금씩 줄임 */
  function fit() { [LP, RP].forEach(function (e) { e.style.setProperty('--k', 1); if (innerWidth <= 900 || innerHeight > innerWidth) return; for (var k = 1; k > .62 && e.scrollHeight > e.clientHeight + 3; k -= .04) e.style.setProperty('--k', k.toFixed(2)) }) }
  function rel(t) {
    var a = (t.rel ? t.rel.split(/,\s*/) : []).map(find).filter(function (x, i, A) { return x && x !== t && A.indexOf(x) === i });
    return a.length ? '<p class="r"><span>이어지는 낱말</span>' + a.map(function (x) { return '<button type="button" data-w="' + esc(x.w) + '">' + esc(x.w) + '</button>' }).join('') + '</p>' : '';
  }
  function word(w, push) {
    var t = find(w); if (!t) return; sel = t.w; var i = WHERE[t.w], f = function () { mark(t.w); lines(t.w); page(t, rel(t)) };
    if (i !== cur) place(i, f); else f();
    if (push !== 0) history[push === 1 ? 'pushState' : 'replaceState'](null, '', '#' + encodeURIComponent(t.w));
  }
  function fromHash() { var h = ''; try { h = decodeURIComponent(location.hash.slice(1)) } catch (e) { } var i = P.map(function (p) { return p.id }).indexOf(h); word(i >= 0 ? P[i].w[0] : find(h) ? h : P[0].w[0], 0) }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) { return }
    if (b.dataset.w && !MD.quiz) { word(b.dataset.w, 1); var q = $('#q'); if (b.closest('#ls')) { q.value = ''; look(); q.blur() } }
    if (b.id === 'pv' || b.id === 'nx') word(P[(cur + (b.id === 'nx' ? 1 : -1) + P.length) % P.length].w[0], 1);
    if (b.dataset.pr) print_(b.dataset.pr);
  });
  D.addEventListener('keydown', function (e) { if (MD.quiz || e.target.closest('input,select,dialog') || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'ArrowRight') $('#nx').click(); if (e.key === 'ArrowLeft') $('#pv').click() });
  var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 120) });
  /* 찾기 */
  function look() {
    var v = $('#q').value.trim(), l = $('#ls'); if (!v) { l.hidden = true; return }
    var A = MD.t.filter(function (t) { return t.w.indexOf(v) >= 0 }), B = MD.t.filter(function (t) { return A.indexOf(t) < 0 && (t.d + t.ex).indexOf(v) >= 0 }), L = A.concat(B).slice(0, 8);
    l.innerHTML = L.map(function (t) { return '<button type="button" data-w="' + esc(t.w) + '"><b>' + esc(t.w) + '</b><small>' + P[WHERE[t.w]].n + '</small></button>' }).join('') || '<p>찾는 낱말이 없어요.</p>'; l.hidden = false;
  }
  if ($('#q')) { $('#q').addEventListener('input', look); $('#q').addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = $('#ls button'); if (b && !e.isComposing) b.click() } if (e.key === 'Escape') { this.value = ''; look() } }); D.addEventListener('click', function (e) { if (!e.target.closest('.fi')) $('#ls').hidden = true }) }
  /* 인쇄: 카드(한 쪽 6장) · 목록 */
  function print_(kind) {
    var v = $('#ps').value, L = v === 'here' ? P[cur].w.map(function (w) { return TM[w] }) : MD.t.filter(function (t) { return v === 'all' || t.g === +v }), h = '';
    if (kind === 'cards') for (var p = 0; p < L.length; p += 6) h += '<div class="mdp-pg"><div class="mdp-cards">' + L.slice(p, p + 6).map(function (t) { return '<div class="mdp-card"><div class="mdp-top"><b>' + esc(t.w) + '</b><span>' + t.g + '학년</span></div><div class="mdp-fig">' + fig(t) + '</div><p>' + frac(t.d) + '</p>' + (t.ex ? '<p class="mdp-e">예) ' + frac(t.ex) + '</p>' : '') + '</div>' }).join('') + '</div></div>';
    else h = '<div class="mdp-list"><h2>그림 수학 사전 낱말 목록 (' + (v === 'here' ? P[cur].n : v === 'all' ? '모든 낱말' : v + '학년') + ' ' + L.length + '개)</h2><table><tr><th>낱말</th><th>학년</th><th>뜻</th></tr>' + L.map(function (t) { return '<tr><td><b>' + esc(t.w) + '</b></td><td>' + t.g + '</td><td>' + frac(t.d) + '</td></tr>' }).join('') + '</table></div>';
    $('#mdSheet').innerHTML = h; setTimeout(function () { window.print() }, 60);
  }
  if (!MD.quiz) { addEventListener('popstate', fromHash); addEventListener('hashchange', fromHash); fromHash(); return }

  /* 낱말 맞히기: 뜻을 읽고 그림 속 이름표에서 고르기 · 그림을 보고 넷 가운데 고르기 */
  var G = 6, mode = 'd', Q = [], k = 0, right = 0, miss = [], tried = 0, done = false; try { G = +localStorage.getItem('hj-mathdict-g') || 6 } catch (e) { }
  function mix(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  function hide(t) {
    var s = t.d, W = t.w.split(/·|과 |와 /).concat(t.w); W.sort(function (a, b) { return b.length - a.length });
    W.forEach(function (w) { s = w.length > 1 ? s.split(w).join('○○') : s.replace(new RegExp('(^|[\\s(‘“])' + w + '(?=(이라고|라고|예요|이에요|은|는)(\\s|\\.|,))', 'g'), '$1○') }); return s;
  }
  function figHide(t) { var ps = t.w.split(/[·\s]|과 |와 /).filter(function (x) { return x.length >= 2 }); return fig(t).replace(/<text[^>]*>([^<]*)<\/text>/g, function (m, x) { return ps.some(function (p) { return x.indexOf(p) >= 0 || x.indexOf(p.slice(0, 2)) >= 0 }) ? '' : m }) }
  var near = function (a, b) { return (a.rel + ',').indexOf(b.w.split('·')[0]) >= 0 || (b.rel + ',').indexOf(a.w.split('·')[0]) >= 0 || (a.fig && a.fig === b.fig) || WHERE[a.w] === WHERE[b.w] };
  var SAME = ['막대그래프|그래프', '수직|수선', '평행|평행선', '직육면체|면·모서리', '원|원주와 원주율', '오각형·육각형|다각형', '정다각형|정삼각형', '사각형|직사각형'];
  function start() {
    var pool = MD.t.filter(function (t) { return t.g <= G && (mode === 'd' ? P[WHERE[t.w]].w.length > 1 : t.fig && !SAME.some(function (s) { return s.split('|').indexOf(t.w) >= 0 })) });
    Q = mix(pool.slice()).slice(0, 10); k = right = 0; miss = []; one();
    [].forEach.call(D.querySelectorAll('[data-m]'), function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode ? 'true' : 'false') }); [].forEach.call(D.querySelectorAll('[data-g]'), function (b) { b.setAttribute('aria-pressed', +b.dataset.g === G ? 'true' : 'false') });
  }
  function one() {
    if (k >= Q.length) return end(); var t = Q[k]; tried = 0; done = false; bk.dataset.q = mode;
    var f = function () {
      mark(''); $('#no').textContent = k + 1 + ' / ' + Q.length; RP.innerHTML = '';
      if (mode === 'd') { LP.innerHTML = '<p class="k">어떤 낱말일까요? 그림에서 골라요.</p><p class="d q">' + frac(hide(t)) + '</p><p class="m" aria-live="polite"></p>' }
      else { var o = mix(MD.t.filter(function (x) { return x !== t && x.g <= G && !near(x, t) })); var same = o.filter(function (x) { return x.a === t.a }); o = mix((same.length >= 3 ? same : o).slice(0, 3).concat(t)); LP.innerHTML = '<p class="k">이 그림에 알맞은 낱말은?</p><div class="op">' + o.map(function (x) { return '<button type="button" data-w="' + esc(x.w) + '">' + esc(x.w) + '</button>' }).join('') + '</div><p class="m" aria-live="polite"></p>'; RP.innerHTML = '<div class="fg">' + figHide(t) + '</div>' }
      fit();
    };
    if (mode === 'd' && WHERE[t.w] !== cur) place(WHERE[t.w], f); else { if (mode === 'd') sv.innerHTML = ''; else blank(); f() }
  }
  function blank() { seq++; cur = -1; img.style.visibility = 'hidden'; rise.innerHTML = ''; lb.innerHTML = chips.innerHTML = sv.innerHTML = ''; $('#nm').textContent = ''; bk.classList.remove('mv') }
  function pick(w, b) {
    if (done) return; var t = Q[k], m = LP.querySelector('.m'), ok = w === t.w;
    if (!ok && tried === 0) { tried = 1; b.classList.add('no'); m.innerHTML = '‘' + esc(w) + '’의 뜻은 이래요. ' + frac(find(w).d) + ' 한 번 더 골라 보세요.'; fit(); return }
    done = true; if (ok && !tried) right++; else miss.push(t); if (cur < 0) place(WHERE[t.w]); mark(t.w); lines(t.w); var go = '<p class="r"><button type="button" class="go" data-a="next">' + (k + 1 < Q.length ? '이어서' : '결과 보기') + '</button></p>';
    page(t, go); LP.insertAdjacentHTML('afterbegin', '<p class="k">' + (ok ? '맞아요!' : '정답은 이 낱말이에요.') + '</p>'); fit(); var g = RP.querySelector('.go'); setTimeout(function () { g.focus({ preventScroll: true }) }, 350);
  }
  function end() {
    blank(); mark(''); $('#no').textContent = ''; LP.innerHTML = '<h2>' + Q.length + '문제 가운데 ' + right + '개</h2><p class="d">' + (miss.length ? '처음에 바로 맞힌 수예요. 오른쪽 낱말은 사전에서 한 번 더 찾아보세요.' : '모두 한 번에 맞혔어요!') + '</p><p class="r"><button type="button" class="go" data-a="again">한 번 더</button></p>';
    RP.innerHTML = '<div class="ms">' + miss.map(function (t) { return '<a href="book.html#' + encodeURIComponent(t.w) + '">' + esc(t.w) + '</a>' }).join('') + '</div>'; fit();
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.w && (b.closest('#lb') || b.closest('#ch') || b.closest('.op'))) pick(b.dataset.w, b);
    if (b.dataset.a === 'next') { k++; one() } if (b.dataset.a === 'again') start();
    if (b.dataset.m) { mode = b.dataset.m; start() } if (b.dataset.g) { G = +b.dataset.g; try { localStorage.setItem('hj-mathdict-g', G) } catch (x) { } start() }
  });
  start();
})();
