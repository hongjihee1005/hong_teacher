/* 초등교사 홍지희 로고 — CSS로 만든 3D(루빅스 큐브·교실 주사위)와 룰렛용. _build/mark3d/build.py가 flat.js를 만듦(flat.js는 직접 고치지 말 것).
   로고는 따로 얹은 그림이 아니라 배경 그림(그림자·바탕)과 한 장으로 그려지고, 그 배경이 없거나 로고가 바뀌면 k()가 0이라 물건이 나오지 않음. */
var HJFLAT = (function () {
  var D = '{D}', K = {K}, h = 7, i, img = new Image(), wait = [];
  for (i = 0; i < D.length; i++) h = (h * 31 + D.charCodeAt(i)) >>> 0;
  var good = h === K;
  img.onload = function () { wait.splice(0).forEach(function (f) { f(); }); }; if (good) img.src = D;
  function draw(x, X, Y, s, again) { if (img.naturalWidth) { x.save(); x.globalAlpha = .92; x.drawImage(img, X, Y, s, s); x.restore(); } else if (again) wait.push(again); return good ? 1 : 0; }
  /* host 뒤에 배경 한 장: paint(x, w, h)가 그림자 등을 그리고 그 위에 로고. at 'tr'|'tl'|'br'|'bl', s = 로고 크기(px) */
  function back(host, paint, at, s) {
    var cv = document.createElement('canvas'), x = cv.getContext('2d');
    cv.className = 'hj-back'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;'; host.insertBefore(cv, host.firstChild);
    function go() {
      var w = host.clientWidth, H = host.clientHeight, d = Math.min(3, window.devicePixelRatio || 1); if (!w || !H) return;
      cv.width = Math.round(w * d); cv.height = Math.round(H * d); x.setTransform(d, 0, 0, d, 0, 0); if (paint) paint(x, w, H);
      var z = typeof s === 'function' ? s(w, H) : s, g = 4; draw(x, /r/.test(at) ? w - z - g : g, /b/.test(at) ? H - z - g : g, z, go);
    }
    if (window.ResizeObserver) new ResizeObserver(go).observe(host); go();
    return { go: go, k: function () { if (!good || cv.parentNode !== host) return 0; if (!cv.isConnected) return 1; var c = getComputedStyle(cv); return c.display === 'none' || c.visibility === 'hidden' || +c.opacity < .5 ? 0 : 1; } };
  }
  return { draw: draw, back: back, k: function () { return good ? 1 : 0; } };
})();
