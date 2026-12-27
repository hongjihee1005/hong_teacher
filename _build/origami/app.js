/* 종이접기 학년 쪽: 난이도마다 작품 고르기 → 한 단계씩 접기(아래에 단계마다 종이 모습) → 다 접었어요. 인쇄는 모든 단계 한 장 */
(function () {
  var M = window.OG_MODELS, $ = BK.$, LV = ['쉬움', '보통', '도전'], KEY = 'hj-origami-v1', done = {};
  try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  function lv(m) { return (m.diff || 1) - 1 }
  function svg(m, i) { var s = m.steps[i]; return OG.render(s.d, m.color, s.z) }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  /* 완성 그림을 종이에 꽉 차게(여백을 잘라 크게) */
  function crop(box) { box.querySelectorAll('.th svg').forEach(function (s) { try { var b = s.getBBox(); if (b.width) s.setAttribute('viewBox', [b.x - 6, b.y - 6, b.width + 12, b.height + 12].join(' ')); } catch (e) {} }) }
  function card(i) { var m = M[i]; return '<button type="button" class="og-k" data-i="' + i + '"><span class="th">' + svg(m, m.steps.length - 1) + '</span><b>' + esc(m.name) + '</b><small' + (done[m.id] ? ' class="dn">접어 봤어요' : '>' + m.steps.length + '단계, ' + esc(m.time)) + '</small></button>' }

  $('ogSym').innerHTML = OG_LEGEND.map(function (x) { return '<figure>' + OG.render(x.d, '#F6C453') + '<figcaption><b>' + esc(x.n) + '</b>' + esc(x.t) + '</figcaption></figure>' }).join('');
  function pick() {
    $('ogLvs').innerHTML = LV.map(function (n, l) { var c = M.map(function (m, i) { return lv(m) === l ? card(i) : '' }).join(''); return c ? '<section class="og-r"><h2>' + n + '</h2><div class="og-g">' + c + '</div></section>' : '' }).join('');
    crop($('ogLvs'));
  }

  var cur = null, k = 0, stop = null, MV = 'og-move', mvBox = $('ogMove'), canMove = OG3.ok();
  try { if (localStorage.getItem(MV) === '0') mvBox.checked = false; } catch (e) {}
  if (!canMove) mvBox.closest('.og-anim').hidden = true;
  mvBox.onchange = function () { try { localStorage.setItem(MV, mvBox.checked ? '1' : '0'); } catch (e) {} replayBtn(); };
  function moving() { return canMove && mvBox.checked }
  function halt() { if (stop) { var s = stop; stop = null; s(); } }
  function replayBtn() { $('ogReplay').hidden = !(cur !== null && moving() && k > 0 && OG3.plan(M[cur].steps[k - 1].d)) }
  function fold(from, to) {
    halt(); k = from; show(); var m = M[cur], busy = true;
    stop = OG3.play(m.steps[from], m.color, $('ogFig'), function () { if (!busy) return; busy = false; stop = null; k = to; show(true); });
  }
  function show(fade) {
    var m = M[cur], n = m.steps.length, last = k === n - 1;
    $('ogFig').querySelectorAll('svg').forEach(function (s) { s.remove() });
    $('ogFig').insertAdjacentHTML('afterbegin', svg(m, k)); var sv = $('ogFig').querySelector('svg');
    if (fade) sv.classList.add('og-in'); sv.setAttribute('aria-label', (k + 1) + '단계 그림: ' + m.steps[k].t);
    $('ogNum').innerHTML = '<b>' + (k + 1) + '</b> / ' + n + ' 단계'; $('ogTxt').textContent = m.steps[k].t;
    $('ogPrev').disabled = k === 0; $('ogNext').textContent = last ? '다 접었어요' : '이어서 접기';
    [].forEach.call($('ogLine').children, function (b, i) { b.className = i === k ? 'on' : i < k ? 'past' : ''; if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current') });
    $('ogDone').hidden = true; $('ogDo').hidden = false; replayBtn();
  }
  function open(i, how) {
    halt(); cur = i; k = 0; var m = M[i];
    $('bkNo').textContent = m.name; $('bkLv').textContent = LV[lv(m)]; $('bkPrev').disabled = !i; $('bkNext').disabled = i === M.length - 1;
    document.body.style.setProperty('--tb', 'color-mix(in srgb,' + m.color + ' 20%,#F7F8F9)');
    $('ogLine').innerHTML = m.steps.map(function (s, j) { return '<button type="button" data-k="' + j + '" aria-label="' + (j + 1) + '단계로"><i>' + (j + 1) + '</i>' + svg(m, j) + '</button>' }).join('');
    $('ogSheet').innerHTML = '<h2>' + esc(m.name) + '</h2><p>' + esc(m.paper) + '</p><div class="og-all">' + m.steps.map(function (s, j) { return '<figure>' + svg(m, j) + '<figcaption><b>' + (j + 1) + '.</b> ' + esc(s.t) + '</figcaption></figure>' }).join('') + '</div>';
    BK.view('play'); $('ogPick').hidden = true; $('ogView').hidden = false; show();
    if (how) history[how + 'State']({ og: how === 'push' || (history.state && history.state.og) }, '', '#' + m.id);
    window.scrollTo(0, 0);
  }
  function close() { halt(); cur = null; pick(); $('ogView').hidden = true; $('ogPick').hidden = false; BK.view('pick') }
  function finish() {
    var m = M[cur]; done[m.id] = 1; try { localStorage.setItem(KEY, JSON.stringify(done)) } catch (e) {}
    var o = M.map(function (x, i) { return i }).filter(function (i) { return i !== cur }).sort(function (a, b) { var f = function (i) { return (done[M[i].id] ? 10 : 0) + Math.abs(lv(M[i]) - lv(m)) + ((i - cur + M.length) % M.length) / 100 }; return f(a) - f(b) }).slice(0, 3);
    $('ogDo').hidden = true; $('ogDone').hidden = false; $('ogTip').textContent = m.tip; $('ogOther').innerHTML = o.map(card).join(''); crop($('ogOther')); $('ogDoneH').focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.og-k'); if (c) { open(+c.dataset.i, cur === null ? 'push' : 'replace'); return }
    var d = e.target.closest('#ogLine button'); if (d) { halt(); k = +d.dataset.k; show() }
  });
  $('ogPrev').onclick = function () { halt(); if (k > 0) { k--; show() } };
  $('ogNext').onclick = function () {
    if (stop) { halt(); return }                       /* 움직이는 중에 또 누르면 바로 다음 그림 */
    if (k < M[cur].steps.length - 1) { if (moving() && OG3.plan(M[cur].steps[k].d)) fold(k, k + 1); else { k++; show() } } else finish();
  };
  $('bkBack').onclick = $('ogList').onclick = function () { if (history.state && history.state.og) history.back(); else { history.replaceState(null, '', location.pathname + location.search); close() } };
  $('bkPrev').onclick = function () { if (cur > 0) open(cur - 1, 'replace') }; $('bkNext').onclick = function () { if (cur < M.length - 1) open(cur + 1, 'replace') };
  $('ogPrint').onclick = function () { window.print() };
  $('ogAgain').onclick = function () { halt(); k = 0; show() };
  $('ogReplay').onclick = function () { if (k > 0) fold(k - 1, k) };
  document.addEventListener('keydown', function (e) {
    if (cur === null || BK.asking() || document.querySelector('details.bk-pop[open]')) return;
    if (e.key === 'ArrowRight' && !$('ogDo').hidden) { e.preventDefault(); $('ogNext').click() } else if (e.key === 'ArrowLeft') { e.preventDefault(); if (!$('ogDone').hidden) show(); else $('ogPrev').click() } else if (e.key === 'Escape') $('bkBack').click();
  });
  function route() { var h = location.hash.slice(1), i = -1; M.forEach(function (m, j) { if (m.id === h) i = j }); if (i >= 0) { if (cur !== i) open(i) } else if (cur !== null) close(); }
  window.addEventListener('popstate', route); pick(); route();
})();
