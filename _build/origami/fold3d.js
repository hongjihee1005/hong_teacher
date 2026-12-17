/* 종이접기 접는 움직임(three.js, 2026-12-17): 다음 단계로 갈 때 이번 단계 그림의 접는 선(V 골짜기·M 산)과
   화살표(A·B·U)를 짝지어, 화살표가 시작하는 쪽 종이를 그 선을 축으로 입체로 접어 넘깁니다.
   U(접었다 펴기)는 접었다가 다시 펴고, FLIP(뒤집기)는 종이 전체를 돌려 뒤집습니다.
   짝을 못 찾는 단계(넣어 접기·밀기 등)는 움직임 없이 바로 넘어갑니다.
   three.min.js는 처음 움직일 때만 불러옵니다(../../common/lib, 안 되면 사이트 주소). */
var OG3 = (function () {
  var SRC = ['../../common/lib/three.min.js', 'https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
  var loading = null;
  function load() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      var i = 0;
      (function next() {
        if (i >= SRC.length) { loading = null; rej(new Error('three')); return; }
        var s = document.createElement('script'); s.src = SRC[i++]; s.async = true;
        s.onload = function () { window.THREE ? res(window.THREE) : next(); };
        s.onerror = function () { s.remove(); next(); };
        document.head.appendChild(s);
      })();
    });
    return loading;
  }

  /* ── 평면 계산 ── */
  function side(p, a, b) { return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); }
  function X(p, q, a, b) {
    var d = (p[0] - q[0]) * (a[1] - b[1]) - (p[1] - q[1]) * (a[0] - b[0]);
    var t = ((p[0] - a[0]) * (a[1] - b[1]) - (p[1] - a[1]) * (a[0] - b[0])) / d;
    return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
  }
  /* 다각형에서 직선 ab의 s쪽(s=1 왼쪽, -1 오른쪽)만 남기기 */
  function keep(poly, a, b, s) {
    var out = [], n = poly.length;
    for (var i = 0; i < n; i++) {
      var p = poly[i], q = poly[(i + 1) % n], sp = side(p, a, b) * s, sq = side(q, a, b) * s;
      if (sp >= 0) out.push(p);
      if (sp * sq < 0) out.push(X(p, q, a, b));
    }
    return out.length > 2 ? out : null;
  }
  function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  /* 화살표의 처음·끝이 선의 양쪽에 있고, 화살표가 선분 가까이를 지나는 선 고르기 */
  function pair(lines, ar) {
    var best = null, bs = 1e9, a = ar[1], b = ar[2];
    lines.forEach(function (L) {
      var sa = side(a, L[1], L[2]), sb = side(b, L[1], L[2]);
      if (sa * sb >= 0) return;
      var x = X(a, b, L[1], L[2]), dx = L[2][0] - L[1][0], dy = L[2][1] - L[1][1], len = Math.hypot(dx, dy);
      var t = ((x[0] - L[1][0]) * dx + (x[1] - L[1][1]) * dy) / (len * len), off = t < 0 ? -t * len : t > 1 ? (t - 1) * len : 0;
      if (off < bs && off < 40) { bs = off; best = { L: L, s: sa > 0 ? 1 : -1 }; }
    });
    return best;
  }
  /* 이 단계에서 접는 움직임을 만들 수 있는지: {folds:[{a,b,s,back,undo}], flip} 또는 null */
  function plan(d) {
    var lines = d.filter(function (e) { return e[0] === 'V' || e[0] === 'M'; });
    var arrows = d.filter(function (e) { return e[0] === 'A' || e[0] === 'B' || e[0] === 'U'; });
    var folds = [], used = [];
    arrows.forEach(function (ar) {
      var p = pair(lines, ar);
      if (!p || used.indexOf(p.L) >= 0) return;
      used.push(p.L);
      folds.push({ a: p.L[1], b: p.L[2], s: p.s, back: p.L[0] === 'M' || ar[0] === 'B', undo: ar[0] === 'U' });
    });
    var flip = d.some(function (e) { return e[0] === 'FLIP'; });
    if (!folds.length && !flip) return null;
    if (!d.some(function (e) { return e[0] === 'P' && e[2] !== 'none'; })) return null;
    return { folds: folds, flip: flip && !folds.length };
  }

  /* ── 입체 장면 ── */
  var R = null; /* {renderer, canvas} 한 번 만들어 다시 씀 */
  function hex(c) { var m = String(c).match(/\d+/g); if (c[0] === '#') return c; return '#' + m.slice(0, 3).map(function (v) { return (+v).toString(16).padStart(2, '0'); }).join(''); }
  function shade(c, k) { var n = parseInt(hex(c).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function f(v) { return Math.max(0, Math.min(255, Math.round(v * k))); } return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')'; }
  function faces(f, col) {
    /* 뒷면: 이 자료 그림은 넘어간 날개를 'c2'(조금 진한 색)로 그리므로 색 면의 뒤도 그 색으로 */
    if (f === 'c') return [col, shade(col, .84)];
    if (f === 'c2') return [shade(col, .84), col];
    if (f === 'w') return ['#FFFFFF', col];
    if (f === 'w2') return ['#EEE8E0', shade(col, .84)];
    if (typeof f === 'string' && f[0] === '#') return [f, f];
    return null;
  }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  /* step: 단계 데이터, col: 종이 색, fig: 그림 칸, done: 끝나면 부름. 돌려주는 값: 멈추는 함수 */
  function play(step, col, fig, done) {
    var pl = plan(step.d), svg = fig.querySelector('svg');
    if (!pl || !svg) { done(); return function () {}; }
    var stopped = false, raf = 0, finish;
    function end() { if (stopped) return; stopped = true; cancelAnimationFrame(raf); if (R) R.canvas.style.opacity = '0'; svg.style.visibility = ''; done(); }
    load().then(function (T) { if (!stopped) run(T); }, end);
    return function () { end(); };

    function run(T) {
      if (!R) {
        var cv = document.createElement('canvas'); cv.className = 'og-3d'; cv.setAttribute('aria-hidden', 'true');
        var rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
        rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap;
        if ('outputColorSpace' in rd) rd.outputColorSpace = T.SRGBColorSpace;
        R = { renderer: rd, canvas: cv };
      }
      var rd = R.renderer, cv = R.canvas;
      if (cv.parentNode !== fig) fig.appendChild(cv);
      var fr = fig.getBoundingClientRect(), sr = svg.getBoundingClientRect();
      cv.style.left = (sr.left - fr.left) + 'px'; cv.style.top = (sr.top - fr.top) + 'px';
      cv.style.width = sr.width + 'px'; cv.style.height = sr.height + 'px';
      rd.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); rd.setSize(sr.width, sr.height, false);

      var z = step.z || [1, 0, 0];
      function W(p) { return [z[0] * p[0] + z[1] - 120, 120 - (z[0] * p[1] + z[2])]; }
      var scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 50, 2000), D = 120 / Math.tan(15 * Math.PI / 180);
      scene.add(new T.HemisphereLight(0xffffff, 0xe8dfd4, 2.1));
      var sun = new T.DirectionalLight(0xffffff, 1.9); sun.position.set(-120, 150, 360); sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024); var sc = sun.shadow.camera; sc.left = -170; sc.right = 170; sc.top = 170; sc.bottom = -170; sc.near = 10; sc.far = 900;
      sun.shadow.radius = 4; sun.shadow.bias = -0.0015; scene.add(sun);
      var root = new T.Group(); scene.add(root);
      var mats = {};
      function mat(c, sd) { var k = c + sd; return mats[k] || (mats[k] = new T.MeshStandardMaterial({ color: new T.Color(hex(c)), roughness: .92, metalness: 0, side: sd })); }
      var edgeM = new T.LineBasicMaterial({ color: 0x3a3028, transparent: true, opacity: .75 });
      function sheet(pts, f, zz, origin) {
        var c = faces(f, col); if (!c) return null;
        var o = origin || [0, 0], sh = new T.Shape(pts.map(function (p) { var w = W(p); return new T.Vector2(w[0] - o[0], w[1] - o[1]); }));
        var g = new T.ShapeGeometry(sh), grp = new T.Group();
        var m1 = new T.Mesh(g, mat(c[0], T.FrontSide)), m2 = new T.Mesh(g, mat(c[1], T.BackSide));
        m1.castShadow = m2.castShadow = true; m1.receiveShadow = m2.receiveShadow = true;
        grp.add(m1); grp.add(m2); grp.add(new T.LineSegments(new T.EdgesGeometry(g), edgeM));
        grp.position.z = zz; return grp;
      }
      var polys = step.d.filter(function (e) { return e[0] === 'P' && e[2] !== 'none'; });
      var N = polys.length, flaps = [], creases = [];
      /* 움직이는 조각 = 화살표가 시작하는 쪽 반평면. 남는 조각 = 반대쪽 */
      function planes(f) { return [[f.a, f.b, f.s]]; }
      function inside(poly, hs) { var p = poly; for (var i = 0; i < hs.length && p; i++) p = keep(p, hs[i][0], hs[i][1], hs[i][2]); return p; }
      function outside(poly, hs) {
        var out = [];
        for (var i = 0; i < hs.length; i++) {
          var p = inside(poly, hs.slice(0, i)); if (p) p = keep(p, hs[i][0], hs[i][1], -hs[i][2]);
          if (p && area(p) > .5) out.push(p);
        }
        return out;
      }
      var pieces = polys.map(function (e) { return [e[1]]; });
      pl.folds.forEach(function (f, fi) {
        var wa = W(f.a), wb = W(f.b), ax = new T.Vector3(wb[0] - wa[0], wb[1] - wa[1], 0).normalize(), hs = planes(f);
        var piv = new T.Group(); piv.position.set(wa[0], wa[1], (f.back ? -1 : 1) * (N + 1 + fi * 2) * .35); root.add(piv);
        var any = false, probe = null;
        pieces = pieces.map(function (list, i) {
          var keepList = [];
          list.forEach(function (p) {
            var mv = inside(p, hs);
            if (!mv || area(mv) < 4) { keepList.push(p); return; }
            keepList = keepList.concat(outside(p, hs));
            var s = sheet(mv, polys[i][2], i * .1, wa);
            if (s) { piv.add(s); any = true; probe = probe || W(mv.reduce(function (m, q) { return Math.abs(side(q, f.a, f.b)) > Math.abs(side(m, f.a, f.b)) ? q : m; })); }
          });
          return keepList;
        });
        if (!any) { root.remove(piv); return; }
        /* 돌리는 방향: 골짜기는 화면 앞(+z)으로, 산은 뒤(-z)로 */
        var pv = new T.Vector3(probe[0] - wa[0], probe[1] - wa[1], 0).applyAxisAngle(ax, Math.PI / 2);
        var sgn = (pv.z > 0) === !f.back ? 1 : -1;
        flaps.push({ piv: piv, ax: ax, sgn: sgn, undo: f.undo });
      });
      pieces.forEach(function (list, i) { list.forEach(function (p) { var s = sheet(p, polys[i][2], i * .35); if (s) root.add(s); }); });
      /* 그림과 같은 접는 선(골짜기 파란 점선, 산 빨간 점·선)을 종이 위에 */
      step.d.forEach(function (e) {
        if (e[0] !== 'V' && e[0] !== 'M') return;
        var zl = (N + 2 + pl.folds.length * 2) * .35, a = W(e[1]), b = W(e[2]), g = new T.BufferGeometry().setFromPoints([new T.Vector3(a[0], a[1], zl), new T.Vector3(b[0], b[1], zl)]);
        var m = new T.LineDashedMaterial({ color: e[0] === 'V' ? 0x2f74e0 : 0xd0453b, dashSize: e[0] === 'V' ? 6 : 8, gapSize: e[0] === 'V' ? 4 : 5, transparent: true });
        var ln = new T.Line(g, m); ln.computeLineDistances(); root.add(ln); creases.push(m);
      });
      if (!flaps.length && !pl.flip) { end(); return; }

      svg.style.visibility = 'hidden'; cv.style.opacity = '1';
      var t0 = performance.now(), DUR = pl.flip ? 1300 : flaps.some(function (f) { return f.undo; }) ? 1900 : 1500;
      var q = new T.Quaternion();
      (function frame() {
        if (stopped) return;
        var t = Math.min(1, Math.max(0, performance.now() - t0) / DUR), k = ease(Math.min(1, Math.max(0, (t - .08) / .84)));
        var tilt = Math.sin(Math.PI * t) * (pl.flip ? 10 : 26) * Math.PI / 180;
        cam.position.set(0, -D * Math.sin(tilt), D * Math.cos(tilt)); cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0);
        flaps.forEach(function (f) {
          var ang = f.undo ? Math.sin(Math.PI * k) * Math.PI * .92 : k * Math.PI;
          q.setFromAxisAngle(f.ax, f.sgn * ang); f.piv.quaternion.copy(q);
        });
        if (pl.flip) root.rotation.y = k * Math.PI;
        creases.forEach(function (m) { m.opacity = Math.max(0, 1 - k * 4); });
        rd.render(scene, cam);
        if (t < 1) raf = requestAnimationFrame(frame);
        else setTimeout(function () {
          scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); });
          Object.keys(mats).forEach(function (k) { mats[k].dispose(); });
          end();
        }, 120);
      })();
    }
  }
  return { plan: plan, play: play, ok: function () { return !!window.WebGLRenderingContext && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } };
})();
