(function () {
  'use strict';
  var M = document.getElementById('cm'), K = 'hj-creative-v1', NM = /*NAMES*/, LV = { easy: '쉬움', normal: '보통', hard: '도전' };
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } }
  function all(s, r) { return [].slice.call((r || M).querySelectorAll(s)) }
  var S = document.getElementById('cmS'), base = S.textContent, go = document.getElementById('cmGo'), tabs = all('.cm-t button'), rows = all('.cm-r');
  rows.forEach(function (r) { r.name = r.querySelector('.cm-n'); r.home = r.name.getAttribute('href') });
  /* 푼 만큼 막대 + 이어서 풀기 */
  function marks() {
    var rec = load(K) || {}, last = load(K + '-recent');
    all('.cm-l[data-lv]').forEach(function (a) {
      var mine = rec[a.closest('.cm-r').dataset.g] || {}, n = +a.dataset.n, d = 0;
      for (var i = 1; i <= n; i++) if (mine[a.dataset.lv + '-' + i]) d++;
      a.querySelector('i>i').style.width = d ? Math.max(8, d / n * 100) + '%' : '0'; a.title = n + '문제 가운데 ' + d + '문제 풀었어요';
    });
    if (last && NM[last.g] && LV[last.lv]) { go.href = last.g + '.html#' + last.lv + '-' + last.no; go.textContent = '이어서 풀기: ' + NM[last.g] + ' ' + LV[last.lv] + ' ' + last.no + '번'; go.hidden = false }
  }
  /* 학년을 고르면 그 학년에 맞는 단계가 있는 게임만. 이름을 누르면 맞는 단계 가운데 첫 단계로 */
  function pick(g, keep) {
    var cnt = 0; M.classList.toggle('cm-f', g > 0);
    tabs.forEach(function (t) { var on = +t.dataset.gr === g; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1 });
    rows.forEach(function (r) {
      var hit = null;
      all('.cm-l', r).forEach(function (a) { var on = g > 0 && +a.dataset.a <= g && g <= +a.dataset.b; a.classList.toggle('on', on); if (on && !hit) hit = a });
      if (r.dataset.g === 'sudoku') { var h = g ? r.home.replace('index.html', 'g' + g + '.html') : r.home; r.name.setAttribute('href', h); r.querySelector('.cm-l').setAttribute('href', h); r.querySelector('.cm-l span').textContent = g ? g + '학년 · 30문제' : '1~6학년 · 학년마다 30문제' }
      else r.name.setAttribute('href', hit ? hit.getAttribute('href') : r.home);
      r.hidden = g > 0 && !hit; if (!r.hidden) cnt++;
    });
    all('.cm-c').forEach(function (c) { c.hidden = !c.querySelector('.cm-r:not([hidden])') });
    S.textContent = g ? g + '학년에 맞는 게임 ' + cnt + '개예요. 색칠한 칸이 ' + g + '학년 추천 단계예요.' : base;
    if (keep) try { localStorage.setItem('hj-creative-menu', g) } catch (e) {}
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(+t.dataset.gr, 1) });
    t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click() });
  });
  marks(); window.addEventListener('pageshow', function (e) { if (e.persisted) marks() });
  var g0 = +load('hj-creative-menu') || 0; pick(g0 >= 1 && g0 <= 6 ? g0 : 0);
})();
