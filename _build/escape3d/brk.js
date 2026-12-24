/* 자연스러운 줄바꿈(2026-12-24 선생님 '중간에 끊어지는 단어나 문장 없도록'). 화면 너비와 글꼴을 재서 읽기 좋은 빈칸에서만 줄을 나눔.
   쉼표·이어 주는 말 뒤 = 좋은 자리, wrapko.py가 붙는 빈칸(U+00A0)으로 묶은 자리 = 되도록 안 나눔. 조금 모자라면 글자를 최대 14% 줄여 한 줄에 담음 */
(function () {
  var SEL = '.es-sline,.es-outro,.es-wline,.es-when,.es-look,.es-lq,.es-after p,.es-need p,.es-used,.es-lh p,.es-msg,.es-bub,.es-mgoal,.es-say,.es-toast,.es-nbi p,.es-solo p,.es-peek,.es-dhelp,.es-tips li,.es-steps li,.es-empty,.es-hraw,.es-mflash b,.st-g', NB = '\u00a0';
  var org = new WeakMap(), key = new WeakMap(), fonts = 0;
  var GOOD = /(고|며|면서|면|서|니|니까|지만|더니|자마자|려면|때|뒤|뒤에|동안|려고|도록|듯|다가)["'”’)]*$/, JOSA = /(을|를|에|에서|에게|에는|으로|로|은|는|이|가|와|과|도|의|까지|부터|마다|처럼|보다)["'”’)]*$/;
  function each(e, f) { for (var n = e.firstChild; n; n = n.nextSibling) { if (n.nodeType === 3) f(n); else if (n.nodeType === 1) { if (n.tagName.toLowerCase() === 'svg' || n.tagName === 'IMG') f(n); else if (n.tagName === 'BR') f(n); else each(n, f) } } }
  function back(e) { each(e, function (n) { if (n.nodeType === 3 && org.has(n) && n.data !== org.get(n)) n.data = org.get(n) }); ['font-size', 'white-space', 'text-wrap', 'line-height'].forEach(function (p) { e.style.removeProperty(p) }) }
  function words(e) {
    var W = [], w = null, br = 0, R = document.createRange();
    function add(b) { if (!b.width) return; if (!w) { w = { l: b.left, r: b.right, t: '', nl: br, s: null }; br = 0; W.push(w) } w.l = Math.min(w.l, b.left); w.r = Math.max(w.r, b.right) }
    each(e, function (n) {
      if (n.nodeType !== 3) { if (n.tagName === 'BR') { w = null; br = 1 } else add(n.getBoundingClientRect()); return }
      if (!org.has(n)) org.set(n, n.data);
      var re = /[ \u00a0\n]|[^ \u00a0\n]+/g, m;
      while (m = re.exec(n.data)) {
        if (m[0] === '\n') { w = null; br = 1; continue }
        if (m[0] === ' ' || m[0] === NB) { if (W.length && !br) W[W.length - 1].s = W[W.length - 1].s || { n: n, i: m.index, nb: m[0] === NB || !!n.parentNode.closest('.es-nw'), b: n.parentNode.tagName === 'B' }; w = null; continue }
        R.setStart(n, m.index); R.setEnd(n, m.index + m[0].length); add(R.getBoundingClientRect()); if (w) w.t += m[0]
      }
    });
    return W
  }
  function pen(a, b) { // a 뒤에서 나눌 때의 벌점
    if (!a.s) return 60; if (/^[·,)]/.test(b.t) || a.t === '·' && 0) return 60; if (/^[(“"']?$/.test(a.t)) return 60;
    if (/[,.!?:·…]["'”’)]*$/.test(a.t)) return 0; if (a.s.nb) return 3.2; return (a.s.b ? 1.5 : 0) + (GOOD.test(a.t) ? .1 : JOSA.test(a.t) ? .45 : 1)
  }
  function plan(L, w) { // L: 한 문장의 낱말들, w: 쓸 수 있는 너비 → [벌점, 나눌 자리들]
    var n = L.length, B = [[0, []]], full = L[n - 1].r - L[0].l;
    if (full <= w) return [0, []];
    var tgt = full / Math.ceil(full / w);
    for (var j = 1; j <= n; j++) {
      var best = [1e9, []];
      for (var i = j - 1; i >= 0; i--) {
        var x = L[j - 1].r - L[i].l; if (x > w && i < j - 1) break;
        var c = B[i][0] + 1.3 + 3 * Math.pow((tgt - x) / w, 2) + (x > w ? 40 : 0) + (i ? pen(L[i - 1], L[i]) : 0) + (j - i === 1 && x < w * .4 ? 1.6 : 0);
        if (c < best[0]) best = [c, i ? B[i][1].concat(i - 1) : []]
      }
      B.push(best)
    }
    return B[n]
  }
  function run() {
    var K = [innerWidth, innerHeight, fonts].join(), J = [];
    document.querySelectorAll(SEL).forEach(function (e) {
      if (!e.offsetWidth || !e.firstChild) return; var k = K + '|' + e.childNodes.length + e.textContent.replace(/\s/g, ''); if (key.get(e) === k) return; key.set(e, k);
      back(e); J.push({ e: e })
    });
    if (!J.length) return;
    J = J.filter(function (o) { var c = getComputedStyle(o.e); if (/flex|grid|inline$/.test(c.display)) return false; o.f = parseFloat(c.fontSize); o.lh = parseFloat(c.lineHeight) / o.f || 1.5; o.k = (o.e.getBoundingClientRect().width / o.e.offsetWidth) || 1; o.nw = c.whiteSpace === 'nowrap'; o.w = o.e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); return !o.nw });
    // 너비를 모두 잰 뒤에 한 줄로 펴서 낱말 자리를 잼
    J.forEach(function (o) { o.e.classList.add('brk'); o.e.style.setProperty('white-space', 'pre', 'important') });
    J.forEach(function (o) {
      var W = words(o.e), S = [], c = null; W.forEach(function (w) { if (!c || w.nl) S.push(c = []); c.push(w) }); if (!S.length) return;
      var best = null;
      [1, .97, .94, .91, .88, .86].forEach(function (s) { if (s < 1 && o.f * s < 13.5) return; var P = S.map(function (L) { return plan(L, (o.w * .995 - 1) * o.k / s) }), c = (1 - s) * 9; P.forEach(function (p) { c += p[0] }); if (!best || c < best.c - .01) best = { c: c, s: s, P: P } });
      o.S = S; o.b = best
    });
    J.forEach(function (o) {
      if (!o.b) { o.e.style.removeProperty('white-space'); return }
      if (o.b.s < 1) { o.e.style.setProperty('font-size', (o.f * o.b.s).toFixed(2) + 'px', 'important'); o.e.style.setProperty('line-height', o.lh.toFixed(3), 'important') }
      o.S.forEach(function (L, q) { o.b.P[q][1].forEach(function (i) { var s = L[i].s; if (s) s.n.data = s.n.data.slice(0, s.i) + '\n' + s.n.data.slice(s.i + 1) }) });
      o.e.style.setProperty('white-space', 'pre-line', 'important'); o.e.style.setProperty('text-wrap', 'wrap', 'important')
    })
  }
  window.BRK = { redo: function () { fonts++; run() }, run: run, sel: SEL, org: org };
  var q = 0; function later() { if (!q) q = requestAnimationFrame(function () { q = 0; run() }) }
  function go() { new MutationObserver(run).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] }); addEventListener('resize', later); document.addEventListener('fullscreenchange', later); if (document.fonts) { document.fonts.ready.then(function () { fonts++; later() }); document.fonts.addEventListener('loadingdone', function () { fonts++; later() }) } run() }
  document.body ? go() : addEventListener('DOMContentLoaded', go)
})();
