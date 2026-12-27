/* 가로로 긴 화면에서 활동 화면을 가운데 무대(1760px)로 모음 — 만든 사람: 초등교사 홍지희. 원본 _build/wide/ */
(function () {
  var W = 1760, MIN = 1960, D = document, on = 0;
  function rules(L) { for (var i = 0; i < L.length; i++) { var r = L[i], s = r.style; if (r.cssRules) try { rules(r.cssRules) } catch (e) {}
    if (!s || !/[\d.]vw/.test(s.cssText)) continue;
    for (var n = [], j = 0; j < s.length; j++) n.push(s[j]);
    n.forEach(function (k) { var v = s.getPropertyValue(k); if (/[\d.]vw/.test(v) && v.indexOf('url(') < 0) s.setProperty(k, v.replace(/(\d*\.?\d+)vw\b/g, 'calc($1*var(--hjvw))'), s.getPropertyPriority(k)) }) } }
  function go() { if (on || innerWidth < MIN) return; on = 1;
    [].forEach.call(D.styleSheets, function (s) { try { rules(s.cssRules) } catch (e) {} });
    var c = D.createElement('style'); c.id = 'hj-wide'; c.textContent = ':root{--hjvw:1vw}#hj-side{display:none}#hj-side i{left:0;z-index:-1;pointer-events:none}@media screen and (min-width:' + MIN + 'px){:root{--hjvw:' + W / 100 + 'px}html body{width:' + W + 'px!important;max-width:none!important;margin-left:auto!important;margin-right:auto!important}#hj-side{display:block!important}}'; D.head.appendChild(c); }
  /* 폭을 꽉 채우는 줄(위 막대·바닥 줄)의 바탕색은 화면 끝까지: 맨 뒤에 양옆 띠를 깖 */
  var box, was = '', t = 0;
  function side() { t = 0; if (!on || innerWidth < MIN) return; var b = D.body, h = '', X = getComputedStyle(b).position === 'static' ? 0 : -b.getBoundingClientRect().left, Y = X ? -b.getBoundingClientRect().top : pageYOffset;
    D.querySelectorAll('body>*,main>*,main>*>*,main>*>*>*').forEach(function (e) { var r = e.getBoundingClientRect(); if (r.width < W - 4 || r.width > W + 4 || !r.height) return; var c = getComputedStyle(e), g = c.backgroundImage, k = c.backgroundColor, p = c.position, f = p === 'sticky' || p === 'fixed';
      if (c.visibility === 'hidden' || c.opacity < .5) return;
      if (g !== 'none' && (!/^linear-gradient\([^]*\)$/.test(g) || /\), *(linear|radial|repeating|url)/.test(g) || c.backgroundSize !== 'auto')) g = 'none';
      if (g === 'none' && /, 0\)$|transparent/.test(k)) return;
      h += '<i style="position:' + (f ? 'fixed' : 'absolute') + ';top:' + Math.round(f ? r.top : r.top + Y) + 'px;left:' + (f ? 0 : X) + 'px;width:' + D.documentElement.clientWidth + 'px;height:' + Math.ceil(r.height) + 'px;background:' + (g === 'none' ? '' : g.replace(/"/g, "'") + ',') + k + '"></i>' });
    if (h === was) return; was = h; if (!box) { box = D.createElement('div'); box.id = 'hj-side'; box.setAttribute('aria-hidden', 'true'); b.appendChild(box) } box.innerHTML = h }
  function later() { if (on && !t) t = setTimeout(side, 80) }
  function all() { go(); later() }
  go(); D.addEventListener('DOMContentLoaded', function () { all(); if (on) new MutationObserver(function (L) { for (var i = 0; i < L.length; i++) if (!box || !box.contains(L[i].target)) return later() }).observe(D.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'data-v', 'data-k', 'data-p', 'data-s'] }) });
  addEventListener('load', all); addEventListener('resize', all);
})();
