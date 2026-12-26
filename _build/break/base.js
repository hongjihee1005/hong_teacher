/* 쉬는 시간 공통 도구(2026-12-26): 물어보는 창·펼침·단계 탭·작은 그림 늦게 그리기·전체 화면 */
var BK = (function () {
  var D = document;
  function $(i) { return D.getElementById(i) }
  function fmt(t) { t = Math.floor(t / 1000); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2) }
  function ask(text, yes, cb) {
    var d = D.createElement('dialog'); d.className = 'bk-dlg';
    d.innerHTML = '<p></p><div><button type="button" class="bk-btn no">그만두기</button><button type="button" class="bk-btn go"></button></div>';
    d.querySelector('p').textContent = text; d.querySelector('.go').textContent = yes;
    d.querySelector('.no').onclick = function () { d.close() }; d.querySelector('.go').onclick = function () { d.close(); cb() };
    d.addEventListener('close', function () { d.remove() });
    d.addEventListener('click', function (e) { if (e.target === d) d.close() });
    if (!d.showModal) { d.remove(); if (confirm(text)) cb(); return }
    D.body.appendChild(d); d.showModal();
  }
  function asking() { return !!D.querySelector('dialog[open]') }
  /* 고르기 ↔ 놀이: 돌아오면 보던 자리 그대로(목록을 다 그린 뒤, 화면이 칠해지기 전에) */
  var sy = 0;
  function view(v) {
    var o = D.body.dataset.v; if (v === o) return; if (v === 'play') sy = window.scrollY; D.body.dataset.v = v;
    if (v === 'pick' && sy) Promise.resolve().then(function () { window.scrollTo(0, sy) });
  }
  /* 단계 탭: L = [[이름, 처음, 끝, 푼 수]…] */
  function levels(el, L, cur, cb) {
    el.innerHTML = L.map(function (x, i) { return '<button type="button" role="tab" aria-selected="' + (i === cur) + '" data-i="' + i + '" style="--p:' + (x[3] / (x[2] - x[1] + 1) * 100).toFixed(1) + '%">' + x[0] + '<small>' + x[3] + ' / ' + (x[2] - x[1] + 1) + '</small></button>' }).join('');
    el.onclick = function (e) { var b = e.target.closest('button'); if (b) cb(+b.dataset.i) };
    el.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; var n = cur + d; if (n >= 0 && n < L.length) { cb(n); el.children[n].focus() } };
  }
  /* 작은 그림: 한 번 그린 것은 간직했다가 그대로 다시 놓음(뒤로 갈 때 빈칸이 깜빡이지 않게). 바뀐 그림은 forget(번호) */
  var io = null, box = {};
  function forget(k) { delete box[k] }
  function lazy(els, draw) {
    var fn = function (t) { draw(t); box[t.dataset.t] = t };
    els = [].filter.call(els, function (e) { var b = box[e.dataset.t]; if (b) e.replaceWith(b); return !b });
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) { [].forEach.call(els, fn); return }
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target) } }) }, { rootMargin: '400px' });
    [].forEach.call(els, function (e) { io.observe(e) });
  }
  D.addEventListener('click', function (e) { D.querySelectorAll('details.bk-pop[open]').forEach(function (d) { if (!d.contains(e.target)) d.open = false }) });
  D.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var o = D.querySelector('details.bk-pop[open]'); if (o) { o.open = false; e.stopImmediatePropagation() } }, true);
  D.addEventListener('DOMContentLoaded', function () {
    var f = $('bkFull'), R = D.documentElement; if (!f) return;
    if (!R.requestFullscreen) { f.hidden = true; return }
    f.onclick = function () { if (D.fullscreenElement) D.exitFullscreen(); else R.requestFullscreen().catch(function () { }) };
  });
  return { $: $, fmt: fmt, ask: ask, asking: asking, view: view, levels: levels, lazy: lazy, forget: forget };
})();
