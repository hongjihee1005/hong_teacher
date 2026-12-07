/* 바둑판 그리기 — window.GB.make(host, {onPt})
   view.set({n, pos, marks, lines, coords}) : pos = 판 글('…/…') 또는 n×n 배열
   marks = {c3: 'hi' | ['dot','ring'] | {t:'label', s:'글'}}  (열쇠는 점 이름 또는 점 번호)
   종류: hi(노랑) ok(초록) bad(빨강) zone(옅은 네모 칠) dot(작은 초록 점) lib(활로 표시: 파란 점) ring(둥근 테) sel(파랑 테) star x tri(마지막 수) hint(깜빡임) dim(돌을 흐리게)
   lines = [['r', 3], ['c', 2], …] : 가로줄(아래에서 3째)·세로줄(왼쪽에서 2째)을 굵게 칠함 */
(function (G) {
  'use strict';
  var S = 100, NS = 'http://www.w3.org/2000/svg', GO = G.GO;
  function make(host, opts) {
    opts = opts || {};
    var wrap = document.createElement('div'); wrap.className = 'bd-board'; host.appendChild(wrap);
    var st = { n: 9, pos: GO.empty(9), marks: {}, lines: [], coords: false }, svg, M = 60;
    function xy(i) { var x = i % st.n, y = (i - x) / st.n; return [M + x * S, M + y * S]; }
    function key(k) { return typeof k === 'number' || /^\d+$/.test(k) ? +k : GO.idx(k, st.n); }
    function draw() {
      var n = st.n, W = (n - 1) * S + 2 * M, h = [], i;
      h.push('<svg class="bd-svg" viewBox="0 0 ' + W + ' ' + W + '" xmlns="' + NS + '" role="img" aria-label="' + n + '줄 바둑판">');
      h.push('<defs><radialGradient id="bdB" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#6A6A6A"/><stop offset=".45" stop-color="#202020"/><stop offset="1" stop-color="#050505"/></radialGradient>' +
        '<radialGradient id="bdW" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#ECEAE4"/><stop offset="1" stop-color="#C9C5BB"/></radialGradient></defs>');
      h.push('<rect x="0" y="0" width="' + W + '" height="' + W + '" fill="#E4BD78"/>');
      var mk = {}; Object.keys(st.marks).forEach(function (k) { var v = st.marks[k]; mk[key(k)] = Array.isArray(v) ? v : [v]; });
      Object.keys(mk).forEach(function (i) { if (mk[i].indexOf('zone') >= 0) { var p = xy(+i); h.push('<rect x="' + (p[0] - S / 2) + '" y="' + (p[1] - S / 2) + '" width="' + S + '" height="' + S + '" fill="rgba(80,140,255,.28)"/>'); } });
      for (i = 0; i < n; i++) {
        var a = M + i * S, e = M + (n - 1) * S, sw = i === 0 || i === n - 1 ? 5 : 3;
        h.push('<line x1="' + M + '" y1="' + a + '" x2="' + e + '" y2="' + a + '" stroke="#3B2A16" stroke-width="' + sw + '"/>');
        h.push('<line x1="' + a + '" y1="' + M + '" x2="' + a + '" y2="' + e + '" stroke="#3B2A16" stroke-width="' + sw + '"/>');
      }
      st.lines.forEach(function (l) {
        var k = l[1] - 1, e = M + (n - 1) * S, c = l[2] || 'rgba(31,111,224,.75)';
        if (l[0] === 'r') { var y = M + (n - 1 - k) * S; h.push('<line x1="' + M + '" y1="' + y + '" x2="' + e + '" y2="' + y + '" stroke="' + c + '" stroke-width="16" stroke-linecap="round"/>'); }
        else { var x = M + k * S; h.push('<line x1="' + x + '" y1="' + M + '" x2="' + x + '" y2="' + e + '" stroke="' + c + '" stroke-width="16" stroke-linecap="round"/>'); }
      });
      GO.stars(n).forEach(function (i) { var p = xy(i); h.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#3B2A16"/>'); });
      if (st.coords) for (i = 0; i < n; i++) {
        h.push('<text class="bd-co" x="' + (M + i * S) + '" y="' + (M - 28) + '" text-anchor="middle">' + GO.COL[i] + '</text>');
        h.push('<text class="bd-co" x="' + (M - 30) + '" y="' + (M + i * S + 9) + '" text-anchor="middle">' + (n - i) + '</text>');
      }
      var FILL = { hi: 'rgba(255,205,0,.6)', ok: 'rgba(46,170,90,.6)', bad: 'rgba(225,60,50,.6)' };
      Object.keys(mk).forEach(function (i) { var p = xy(+i); mk[i].forEach(function (t) {
        if (typeof t === 'string' && FILL[t]) h.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (st.pos[+i] === '.' ? 34 : 54) + '" fill="' + FILL[t] + '"/>');
        if (t === 'hint') h.push('<circle class="bd-blink" cx="' + p[0] + '" cy="' + p[1] + '" r="40" fill="rgba(255,140,0,.75)"/>');
      }); });
      for (i = 0; i < n * n; i++) if (st.pos[i] !== '.') {
        var q = xy(i), dim = (mk[i] || []).indexOf('dim') >= 0;
        h.push('<g class="bd-st" data-pt="' + i + '"' + (dim ? ' opacity=".35"' : '') + '><circle cx="' + (q[0] + 3) + '" cy="' + (q[1] + 5) + '" r="46" fill="rgba(0,0,0,.25)"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="46" fill="url(#bd' + (st.pos[i] === 'b' ? 'B' : 'W') + ')"' + (st.pos[i] === 'w' ? ' stroke="#9C978C" stroke-width="2"' : '') + '/></g>');
      }
      Object.keys(mk).forEach(function (i) {
        var p = xy(+i), cx = p[0], cy = p[1], c = st.pos[+i], fg = c === 'b' ? '#fff' : '#1E1A17';
        mk[i].forEach(function (t) {
          if (t === 'dot') h.push('<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="rgba(30,130,70,.85)"/>');
          else if (t === 'lib') h.push('<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#1F6FE0" stroke="#fff" stroke-width="4"/>');
          else if (t === 'ring') h.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (c === '.' ? 32 : 52) + '" fill="none" stroke="rgba(30,130,70,.9)" stroke-width="8"/>');
          else if (t === 'sel') h.push('<circle cx="' + cx + '" cy="' + cy + '" r="52" fill="none" stroke="#1F6FE0" stroke-width="8"/>');
          else if (t === 'star') h.push('<path transform="translate(' + cx + ' ' + cy + ')' + (c !== '.' ? ' scale(.7)' : '') + '" d="M0-34 10-11 34-10 15 5 21 30 0 16-21 30-15 5-34-10-10-11Z" fill="#FFC21A" stroke="#B07800" stroke-width="3" stroke-linejoin="round"/>');
          else if (t === 'x') h.push('<path d="M' + (cx - 24) + ' ' + (cy - 24) + 'l48 48M' + (cx + 24) + ' ' + (cy - 24) + 'l-48 48" stroke="#D0453B" stroke-width="10" stroke-linecap="round"/>');
          else if (t === 'tri') h.push('<path d="M' + cx + ' ' + (cy - 22) + 'l20 34h-40Z" fill="none" stroke="' + (c === 'b' ? '#fff' : '#D0453B') + '" stroke-width="6" stroke-linejoin="round"/>');
          else if (t && t.t === 'label') h.push('<text class="bd-lb' + (c === 'b' ? ' bd-lbw' : c === '.' ? ' bd-lbe' : '') + '" x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="' + (String(t.s).length > 2 ? 30 : 42) + '">' + t.s + '</text>');
        });
      });
      h.push('</svg>');
      wrap.innerHTML = h.join(''); svg = wrap.firstChild;
    }
    function set(o) {
      if (o.pos !== undefined) { st.pos = typeof o.pos === 'string' ? GO.parse(o.pos) : o.pos.slice(); st.n = GO.sizeOf(st.pos); }
      else if (o.n) { st.n = o.n; st.pos = GO.empty(o.n); }
      st.marks = o.marks || {}; st.lines = o.lines || []; st.coords = !!o.coords; M = st.coords ? 90 : 60;
      draw();
    }
    wrap.addEventListener('pointerdown', function (e) {
      if (!opts.onPt || !svg) return;
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var q = pt.matrixTransform(svg.getScreenCTM().inverse()), x = Math.round((q.x - M) / S), y = Math.round((q.y - M) / S);
      if (x < 0 || y < 0 || x >= st.n || y >= st.n) return;
      if (Math.hypot(q.x - (M + x * S), q.y - (M + y * S)) > S * .62) return;
      e.preventDefault(); opts.onPt(y * st.n + x, e);
    });
    /* 돌 놓기 그림: 놓고(ms) → 따낸 돌을 흐리게 지움 */
    function put(i, c, cap, ms, cb) {
      var p = st.pos.slice(); p[i] = c; st.pos = p; draw();
      var g = wrap.querySelector('.bd-st[data-pt="' + i + '"]'); if (g) g.classList.add('bd-new');
      setTimeout(function () {
        if (!cap || !cap.length) { if (cb) cb(); return; }
        cap.forEach(function (k) { var e = wrap.querySelector('.bd-st[data-pt="' + k + '"]'); if (e) e.classList.add('bd-gone'); });
        setTimeout(function () { var q = st.pos.slice(); cap.forEach(function (k) { q[k] = '.'; }); st.pos = q; if (cb) cb(); }, ms);
      }, ms);
    }
    draw();
    return { set: set, put: put, el: wrap, state: st };
  }
  G.GB = { make: make };
})(typeof window !== 'undefined' ? window : globalThis);
