/* 루빅스 큐브 학습관 — 화면 속 큐브(window.CVIEW). CSS 3D, 층 돌리기 움직임, 끌어서 둘러보기.
   var v = CVIEW.make(host, {state, size, mini(2×2), labels, mask(i)→true면 흐리게 안 함, drag})
   v.set(state) · v.play(['R','U'], {each(i,mv)}) → Promise · v.view(rx, ry) · v.speed(ms) · v.busy() */
(function (G) {
  'use strict';
  var C = G.CUBE;
  var FROT = { U: 'rotateX(90deg)', D: 'rotateX(-90deg)', R: 'rotateY(90deg)', L: 'rotateY(-90deg)', F: '', B: 'rotateY(180deg)' };
  var AX = { R: 0, L: 0, M: 0, x: 0, U: 1, D: 1, E: 1, y: 1, F: 2, B: 2, S: 2, z: 2 };
  var CW = { R: 1, L: -1, M: -1, x: 1, U: 1, D: -1, E: -1, y: 1, F: 1, B: -1, S: 1, z: 1 };
  var LAYER = {
    R: function (p) { return p[0] === 1; }, L: function (p) { return p[0] === -1; }, M: function (p) { return p[0] === 0; },
    U: function (p) { return p[1] === 1; }, D: function (p) { return p[1] === -1; }, E: function (p) { return p[1] === 0; },
    F: function (p) { return p[2] === 1; }, B: function (p) { return p[2] === -1; }, S: function (p) { return p[2] === 0; },
    x: function () { return true; }, y: function () { return true; }, z: function () { return true; }
  };
  var LAB = { U: '위 U', D: '아래 D', R: '오른쪽 R', L: '왼쪽 L', F: '앞 F', B: '뒤 B' };
  var reduce = G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function make(host, o) {
    o = o || {};
    var st = o.state || C.SOLVED, rx = o.rx === undefined ? -26 : o.rx, ry = o.ry === undefined ? -36 : o.ry, ms = o.ms || 320, busy = false, q = Promise.resolve();
    host.classList.add('cv-host'); host.innerHTML = '';
    var wrap = document.createElement('div'); wrap.className = 'cv-wrap';
    host.appendChild(wrap);
    /* 배경 한 장(바닥 그림자 + 로고). 이 배경이 없으면 큐브 크기가 0이 되어 나오지 않음 — _build/mark3d/flat.src.js */
    var bg = HJFLAT.back(wrap, function (x, w, h) { var g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(20,25,35,.2)'); g.addColorStop(1, 'rgba(20,25,35,0)'); x.save(); x.translate(w / 2, h * .9); x.scale(w * .34, h * .075); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); }, 'br', function (w) { return Math.max(22, Math.min(36, w * .1)); });
    var scene = document.createElement('div'); scene.className = 'cv-scene'; wrap.appendChild(scene);
    var S, tiles = [], core = [];
    function size() {
      var w = o.size || Math.min(host.clientWidth || 300, 640);
      S = Math.round(w / 5.2); wrap.style.width = wrap.style.height = Math.round(S * 5.2) + 'px';
    }
    size();
    C.ST.forEach(function (s, i) {
      var t = document.createElement('div'); t.className = 'cv-t'; scene.appendChild(t); tiles.push(t);
      var isC = s.p.filter(function (x) { return x !== 0; }).length === 3;
      if (o.mini && !isC) t.style.display = 'none';
      if (o.labels && s.p.filter(function (x) { return x !== 0; }).length === 1) { var b = document.createElement('b'); b.textContent = o.labels === 'ko' ? LAB[s.f] : s.f; t.appendChild(b); }
    });
    function base(i) {
      var s = C.ST[i], k = o.mini ? .75 : 1, ts = o.mini ? 1.5 : 1;
      var c = o.mini ? [(s.p[0] + s.n[0]) * k, (s.p[1] + s.n[1]) * k, (s.p[2] + s.n[2]) * k] : [s.p[0] + s.n[0] * .5, s.p[1] + s.n[1] * .5, s.p[2] + s.n[2] * .5];
      return 'translate3d(' + (c[0] * S) + 'px,' + (-c[1] * S) + 'px,' + (c[2] * S) + 'px) ' + FROT[s.f];
    }
    function layout() {
      var ts = o.mini ? 1.5 : 1, k = bg.k();
      tiles.forEach(function (t, i) { t.style.width = t.style.height = (S * ts * k) + 'px'; t.style.margin = (-S * ts / 2) + 'px 0 0 ' + (-S * ts / 2) + 'px'; t.style.transition = 'none'; t.style.transform = base(i); });
      scene.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    }
    function paint() {
      if (!bg.k()) layout();
      tiles.forEach(function (t, i) {
        t.style.setProperty('--c', C.COLORS[st[i]] || '#888');
        var dim = o.mask && !o.mask(i, st); t.classList.toggle('cv-dim', !!dim);
      });
    }
    layout(); paint();
    function rot(mv) {
      var f = mv[0], k = mv.slice(-1) === "'" ? -1 : mv.slice(-1) === '2' ? 2 : 1, ax = AX[f], a = 90 * k * CW[f];
      var css = ax === 1 ? -a : a;
      return ['rotateX(', 'rotateY(', 'rotateZ('][ax] + css + 'deg)';
    }
    function corePlane(mv, spin) { /* 층 사이 검은 판(돌리는 동안 속이 비어 보이지 않게) */
      var f = mv[0]; if ('xyz'.indexOf(f) >= 0) return null;
      var ax = AX[f], side = { R: 1, L: -1, U: 1, D: -1, F: 1, B: -1 }[f], cuts = side ? [side * .5] : [-.5, .5];
      return cuts.map(function (c) {
        var d = document.createElement('div'); d.className = 'cv-core'; var w = (o.mini ? 3 : 3) * S;
        d.style.width = d.style.height = w + 'px'; d.style.margin = (-w / 2) + 'px 0 0 ' + (-w / 2) + 'px';
        var cc = (o.mini ? 0 : c) * S;
        var tf = ax === 0 ? 'translate3d(' + cc + 'px,0,0) rotateY(90deg)' : ax === 1 ? 'translate3d(0,' + (-cc) + 'px,0) rotateX(90deg)' : 'translate3d(0,0,' + cc + 'px)';
        scene.appendChild(d); d.style.transform = tf; return { el: d, tf: tf };
      });
    }
    function one(mv) {
      return new Promise(function (res) {
        var f = mv[0], sel = LAYER[f]; if (!sel || !C.PERM[mv]) { res(); return; }
        if (reduce || ms < 40) { st = C.apply1(st, mv); paint(); res(); return; }
        var r = rot(mv), dur = mv.slice(-1) === '2' ? ms * 1.5 : ms, moving = [];
        var planes = corePlane(mv) || [];
        C.ST.forEach(function (s, i) { if (sel(o.mini ? s.p : s.p)) moving.push(i); });
        var r0 = r.replace(/\(-?\d+deg\)/, '(0deg)');
        var spinPlanes = planes.map(function (p) { var e = p.el.cloneNode(); scene.appendChild(e); e.style.transform = r0 + ' ' + p.tf; return { el: e, tf: p.tf }; });
        moving.forEach(function (i) { tiles[i].style.transition = 'none'; tiles[i].style.transform = r0 + ' ' + base(i); });
        void scene.offsetWidth;
        requestAnimationFrame(function () {
          moving.forEach(function (i) { var t = tiles[i]; t.style.transition = 'transform ' + dur + 'ms cubic-bezier(.4,.1,.3,1)'; t.style.transform = r + ' ' + base(i); });
          spinPlanes.forEach(function (p) { p.el.style.transition = 'transform ' + dur + 'ms cubic-bezier(.4,.1,.3,1)'; p.el.style.transform = r + ' ' + p.tf; });
          setTimeout(function () {
            st = C.apply1(st, mv);
            moving.forEach(function (i) { var t = tiles[i]; t.style.transition = 'none'; t.style.transform = base(i); });
            planes.concat(spinPlanes).forEach(function (p) { p.el.remove(); });
            paint(); res();
          }, dur + 30);
        });
      });
    }
    var tok = 0;
    var api = {
      el: host,
      get: function () { return st; },
      set: function (s) { tok++; st = s; paint(); },
      opt: function (k, v) { o[k] = v; paint(); },
      busy: function () { return busy; },
      speed: function (m) { ms = m; },
      view: function (x, y) { rx = x; ry = y; scene.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; },
      angle: function () { return [rx, ry]; },
      /* 차례로 돌리기. each(i, mv)는 돌리기 전에 부름. stop()으로 멈춤 */
      play: function (moves, po) {
        po = po || {}; var my = ++tok; moves = typeof moves === 'string' ? C.parse(moves) : moves;
        q = q.then(function () {
          busy = true; var i = 0;
          return new Promise(function (done) {
            (function step() {
              if (my !== tok || i >= moves.length) { busy = false; done(); return; }
              if (po.each) po.each(i, moves[i]);
              one(moves[i]).then(function () { i++; setTimeout(step, po.gap === undefined ? 60 : po.gap); });
            })();
          });
        });
        return q;
      },
      stop: function () { tok++; },
      /* 층 빛내기: hl('R') → 오른쪽 층 스티커를 빛나게, hl(null) → 끄기 */
      hl: function (mv) { var sel = mv && LAYER[mv[0]] && 'xyz'.indexOf(mv[0]) < 0 ? LAYER[mv[0]] : null; wrap.classList.toggle('cv-hlon', !!sel); tiles.forEach(function (t, i) { t.classList.toggle('cv-hl', !!sel && sel(C.ST[i].p)); }); },
      resize: function () { size(); layout(); }
    };
    /* 끌어서 둘러보기 */
    if (o.drag !== false) {
      var sx, sy, srx, sry, on = false;
      wrap.addEventListener('pointerdown', function (e) { on = true; sx = e.clientX; sy = e.clientY; srx = rx; sry = ry; try { wrap.setPointerCapture(e.pointerId); } catch (x) { } });
      wrap.addEventListener('pointermove', function (e) { if (!on) return; ry = sry + (e.clientX - sx) * .5; rx = Math.max(-85, Math.min(85, srx - (e.clientY - sy) * .5)); scene.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; });
      wrap.addEventListener('pointerup', function () { on = false; });
      wrap.addEventListener('pointercancel', function () { on = false; });
      wrap.title = '끌어서 큐브를 둘러볼 수 있어요';
    }
    if (G.ResizeObserver && !o.size) { var lw = 0; new ResizeObserver(function () { var w = host.clientWidth; if (Math.abs(w - lw) > 8) { lw = w; size(); layout(); } }).observe(host); }
    return api;
  }
  /* 펼친 그림(전개도) SVG — 인쇄·색 넣기·작은 그림 */
  function net(st, o) {
    o = o || {}; var s = o.cell || 16, g = 1, out = [], pos = { U: [3, 0], L: [0, 3], F: [3, 3], R: [6, 3], B: [9, 3], D: [3, 6] };
    var only = o.only; /* ['U'] 처럼 몇 면만 */
    var W = 12 * s + 2, H = 9 * s + 2;
    C.FACES.split('').forEach(function (f, fi) {
      if (only && only.indexOf(f) < 0) return;
      for (var i = 0; i < 9; i++) {
        var x = (pos[f][0] + i % 3) * s + 1, y = (pos[f][1] + Math.floor(i / 3)) * s + 1, c = st ? (C.COLORS[st[fi * 9 + i]] || '#ccc') : '#fff';
        if (o.mask && !o.mask(fi * 9 + i)) c = '#B9B4AE';
        out.push('<rect x="' + x + '" y="' + y + '" width="' + (s - g) + '" height="' + (s - g) + '" rx="' + (s * .14) + '" fill="' + c + '" stroke="#4A4540" stroke-width="' + (o.thin ? .6 : 1) + '" data-i="' + (fi * 9 + i) + '"/>');
      }
      if (o.letters) out.push('<text x="' + ((pos[f][0] + 1.5) * s + 1) + '" y="' + ((pos[f][1] + 1.5) * s + 1 + s * .18) + '" font-size="' + (s * .5) + '" text-anchor="middle" fill="#222" font-weight="700" pointer-events="none">' + f + '</text>');
    });
    return '<svg class="cv-net" viewBox="0 0 ' + W + ' ' + H + '" width="' + (o.w || W) + '" role="img" aria-label="큐브 펼친 그림">' + out.join('') + '</svg>';
  }
  /* 위에서 본 3층 그림(노란 면 + 옆면 윗줄) — 공식 카드용 */
  function top(st, o) {
    o = o || {}; var s = o.cell || 18, out = [], W = 5 * s, at = C.at;
    function col(f, i) { var c = st[at(f, i)]; if (o.yonly) return c === C.cen(st, 'U') ? C.COLORS.Y : '#BDB7AF'; return C.COLORS[c]; }
    for (var i = 0; i < 9; i++) out.push('<rect x="' + ((1 + i % 3) * s + 1) + '" y="' + ((1 + Math.floor(i / 3)) * s + 1) + '" width="' + (s - 2) + '" height="' + (s - 2) + '" rx="3" fill="' + col('U', i) + '" stroke="#4A4540"/>');
    /* 옆면 윗줄: 뒤(B 0..2는 오른쪽→왼쪽), 왼쪽(L 0..2는 뒤→앞), 앞(F 0..2), 오른쪽(R 0..2는 앞→뒤) */
    for (i = 0; i < 3; i++) {
      out.push('<rect x="' + ((3 - i) * s + 2) + '" y="' + (s * .45) + '" width="' + (s - 4) + '" height="' + (s * .45) + '" rx="2" fill="' + col('B', i) + '" stroke="#4A4540"/>');
      out.push('<rect x="' + (s * .45) + '" y="' + ((1 + i) * s + 2) + '" width="' + (s * .45) + '" height="' + (s - 4) + '" rx="2" fill="' + col('L', i) + '" stroke="#4A4540"/>');
      out.push('<rect x="' + ((1 + i) * s + 2) + '" y="' + (4 * s + .1 * s) + '" width="' + (s - 4) + '" height="' + (s * .45) + '" rx="2" fill="' + col('F', i) + '" stroke="#4A4540"/>');
      out.push('<rect x="' + (4 * s + .1 * s) + '" y="' + ((3 - i) * s + 2) + '" width="' + (s * .45) + '" height="' + (s - 4) + '" rx="2" fill="' + col('R', i) + '" stroke="#4A4540"/>');
    }
    if (o.arrow) out.push(o.arrow(s));
    return '<svg class="cv-top" viewBox="0 0 ' + W + ' ' + W + '" width="' + (o.w || W) + '" role="img" aria-label="위에서 본 큐브">' + out.join('') + '</svg>';
  }
  /* 비스듬히 본 큐브 그림(SVG) — 차시 지도·메뉴. o.down: 뒤집어서 흰 면이 위(아래에서 보면 오목해 보여서) · o.on(칸): 밝게 할 칸 · o.mini: 2×2 */
  function iso(st, o) {
    o = o || {}; var dn = o.down, out = [], n = o.mini ? 2 : 3, U = 34 * 3 / n;
    var pt = function (x, y, z) { var w = 1 + (x + z + (dn ? -y : y)) * .05 * 3 / n; x *= w; y *= w; z *= w; if (dn) return [Math.round((z - x) * .866 * U * 10) / 10, Math.round(((x + z) * .5 + y) * U * 10) / 10]; return [Math.round((x - z) * .866 * U * 10) / 10, Math.round(((dn ? -1 : 1) * (x + z) * .5 - y) * U * 10) / 10]; }, P = function (a) { return a.map(function (q) { return pt(q[0], q[1], q[2]).join(' '); }).join('L'); }, h = n / 2;
    out.push('<path d="M' + P(dn ? [[h, h, -h], [h, h, h], [-h, h, h], [-h, -h, h], [-h, -h, -h], [h, -h, -h]] : [[-h, h, -h], [h, h, -h], [h, -h, -h], [h, -h, h], [-h, -h, h], [-h, h, h]]) + 'Z" fill="#0B0D11" stroke="#0B0D11" stroke-width="7" stroke-linejoin="round"/>');
    C.ST.forEach(function (s, i) {
      if ((dn ? 'DFR' : 'UFR').indexOf(s.f) < 0) return; var p = s.p.slice();
      if (o.mini) { if (p.filter(function (v) { return v !== 0; }).length < 3) return; p = p.map(function (v) { return v / 2; }); }
      var ax = s.f === 'F' ? 2 : s.f === 'R' ? 0 : 1, u = (ax + 1) % 3, v = (ax + 2) % 3, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (k) { var a = p.slice(); a[ax] = p[ax] + (p[ax] > 0 ? .5 : -.5); a[u] += k[0] * .385; a[v] += k[1] * .385; return a; });
      var c = o.on && !o.on(s, i) ? '#8795A9' : C.COLORS[st[i]] || '#8795A9', d = 'M' + P(q) + 'Z';
      out.push('<path d="' + d + '" fill="' + c + '" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/>' + (s.f === 'R' || s.f === 'D' ? '<path d="' + d + '" fill="#000" stroke="#000" stroke-width="5" stroke-linejoin="round" opacity="' + (s.f === 'D' ? 0 : .13) + '"/>' : ''));
    });
    return '<svg class="cv-iso" viewBox="-104 -110 208 236" aria-hidden="true">' + out.join('') + '</svg>';
  }
  /* 차시마다 '여기까지 맞춘 큐브' 그림 */
  function lesson(id) {
    var n = +id.slice(1), S = C.SOLVED, X = (G.CB_COURSE || {}).extra || {}, zero = function (p) { return p.filter(function (v) { return v === 0; }).length; }, a = function (g) { return C.apply(S, g); };
    var white = function (s) { return s.f === 'D' ? zero(s.p) >= 1 : s.p[1] === 0 && zero(s.p) === 2 || s.p[1] === -1 && zero(s.p) === 1; };
    if (n === 1) return iso(S, { on: function (s) { return zero(s.p) === 2; } });
    if (n === 2) return iso(a('F2 R2 B2 L2'), { on: function (s) { return s.f === 'U' && zero(s.p) >= 1; } });
    if (n === 3 || n === 13) return iso(S, { down: 1, on: white });
    if (n === 4) return iso(S, { down: 1, on: function (s) { return s.p[1] === -1 || zero(s.p) === 2; } });
    if (n === 5) return iso(S, { on: function (s) { return s.p[1] === -1 || zero(s.p) === 2 || s.p[1] === 0 && s.p[0] === 1 && s.p[2] === 1; } });
    if (n === 6) return iso(S, { on: function (s) { return s.p[1] < 1 || zero(s.p) === 2; } });
    if (n === 7) return iso(S, { on: function (s) { return s.p[1] < 1 || s.f === 'U' && zero(s.p) >= 1; } });
    if (n === 8 || n === 14) return iso(S, { on: function (s) { return s.p[1] < 1 || s.f === 'U'; } });
    if (n === 9) return iso(S, { on: function (s) { return s.p[1] < 1 || s.f === 'U' || zero(s.p) === 0; } });
    if (n === 11) return iso(a("R U F' L2 D B' U2 R' F L U' B"));
    if (n === 12) return iso(S, { on: function (s) { return s.p[0] === 1; } });
    if (n === 16) return iso(S, { mini: 1 });
    if (n === 17) return iso(a("F R2 U' B L D2 R' U F2 L' B2 U"));
    if (n === 18) return iso(a(X.CHECKER || 'M2 E2 S2'));
    if (n === 19) { var H = ['WWWWWW', 'WRRWRR', 'RRRRRR', 'WRRRRW', 'WWRRWW', 'WWWWWW'], o = ''; for (var y = 0; y < 2; y++) for (var x = 0; x < 2; x++) { o += '<rect x="' + (-88 + x * 90) + '" y="' + (-88 + y * 90) + '" width="86" height="86" rx="9" fill="#0B0D11"/>'; for (var i = 0; i < 9; i++) o += '<rect x="' + (-84 + x * 90 + i % 3 * 27) + '" y="' + (-84 + y * 90 + Math.floor(i / 3) * 27) + '" width="24" height="24" rx="4" fill="' + C.COLORS[H[y * 3 + Math.floor(i / 3)][x * 3 + i % 3]] + '"/>'; } return '<svg class="cv-iso" viewBox="-94 -106 188 212" aria-hidden="true">' + o + '</svg>'; }
    return iso(S);
  }
  G.CVIEW = { make: make, net: net, top: top, iso: iso, lesson: lesson };
})(window);
