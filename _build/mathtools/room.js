/* 수학 교구실 — 교구 화면 틀(2026-12-26). 교구 tools/<id>.js는 window.TOOL(S)로 { draw, click, set, n } 을 돌려줌
   S: svg(화면 점 그대로), W·H, ctl(조절 줄 HTML), say(알림), $(고르기), anim(ms, f(0~1), 끝) */
(function () {
  'use strict';
  var D = document, R = window.MTR, svg = D.getElementById('mtV'), box = D.getElementById('mtS'), ctl = D.getElementById('mtC'), msg = D.getElementById('mtM'), strip = D.getElementById('mtQ'), reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, run = 0;
  D.body.insertAdjacentHTML('afterbegin', AR.DEFS);
  var S = { svg: svg, box: box, W: 0, H: 0, ctlBox: ctl, reduce: reduce, ctl: function (h) { ctl.innerHTML = h }, say: function (t, ok) { msg.innerHTML = t || ''; msg.className = 'mg' + (ok ? ' ok' : ''); msg.hidden = !t }, $: function (q) { return ctl.querySelector(q) },
    press: function (q, on) { ctl.querySelectorAll(q).forEach(function (b) { b.setAttribute('aria-pressed', String(typeof on === 'function' ? !!on(b) : !!on)) }) },
    at: function (e) { var r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] },
    anim: function (ms, f, end) { var id = ++run, t0 = 0; if (reduce || !ms) { f(1); if (end) end(); return } requestAnimationFrame(function k(t) { if (id !== run) return; if (!t0) t0 = t; var q = Math.min(1, Math.max(0, (t - t0) / ms)); f(q); if (q < 1) requestAnimationFrame(k); else if (end) end() }) }, halt: function () { run++ } };
  var tool = window.TOOL(S), sc = -1, st = 0;
  function size() { var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; S.W = w; S.H = h; svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); tool.draw() }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; if (ctl.contains(b)) { S.say(''); tool.click(b.dataset, b); return }
    var d = b.dataset; if (d.sc) { sc = +d.sc; st = 0; step() } else if (d.st) { st += +d.st; if (st >= R.sc[sc].q.length) { sc = -1; list() } else step() } else if (d.x) { sc = -1; list(); history.replaceState(null, '', location.pathname) } else if (d.v) { var g = D.getElementById('mtMov'); if (g.showModal) g.showModal(); else g.setAttribute('open', ''); g.querySelector('video').play().catch(function () {}) } else if (b.id === 'mtClose') shut();
  });
  function shut() { var g = D.getElementById('mtMov'); if (!g) return; g.querySelector('video').pause(); if (g.close) g.close(); else g.removeAttribute('open') }
  var mv = D.getElementById('mtMov'); if (mv) { mv.addEventListener('click', function (e) { if (e.target === mv) shut() }); mv.addEventListener('close', function () { mv.querySelector('video').pause() }); var vd = mv.querySelector('video'); vd.addEventListener('error', function () { var m = vd.dataset.m; if (m) { vd.dataset.m = ''; vd.src = m } }) }
  function list() { strip.className = 'qs'; strip.innerHTML = '<span class="lb">이렇게 놓아 볼까요?</span>' + R.sc.map(function (s, i) { return '<button type="button" data-sc="' + i + '">' + s.t + '</button>' }).join('') }
  function step() {
    var s = R.sc[sc], q = s.q[st]; S.halt(); S.say(''); tool.set(q[1] || {}, !st); strip.className = 'qs on'; history.replaceState(null, '', '#s' + (sc + 1));
    strip.innerHTML = '<p role="status">' + q[0] + '</p><span class="nv">' + (st ? '<button type="button" data-st="-1">이전</button>' : '') + '<button type="button" class="go" data-st="1">' + (st < s.q.length - 1 ? '이어서' : '다 했어요') + '</button><button type="button" data-x="1" aria-label="장면 닫기">✕</button></span>';
  }
  function hash() { var m = /#(s|n)(\d+)/.exec(location.hash); if (m && m[1] === 's' && R.sc[m[2] - 1]) { sc = m[2] - 1; st = 0; step(); return true } if (m && m[1] === 'n' && tool.n) { tool.n(+m[2]) } }
  list(); size(); hash(); addEventListener('hashchange', hash); var t; new ResizeObserver(function () { clearTimeout(t); t = setTimeout(size, 40) }).observe(box); if (D.fonts) D.fonts.ready.then(size);
})();
