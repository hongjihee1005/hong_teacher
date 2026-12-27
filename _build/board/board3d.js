/* ── 입체 판(three.js r159, 2026-12-17 선생님: 판 놀이도 세 도구로) ──────────────────────────────
   판 그림(SVG)은 그대로 두고, 그 바로 아래에 같은 크기의 입체 판을 그립니다. 카메라는 판을 위에서 똑바로 내려다보는
   정사영(orthographic)이라 SVG의 한 점과 입체 판의 한 점이 정확히 겹칩니다 → 누르기·마우스 올림·마지막 수 표시·둘 수 있는 점·
   집 표시는 원래 SVG가 그대로 하고, 판 나무·줄·돌·말만 SVG에서 숨기고 입체로 보여 줍니다.
   SVG가 다시 그려질 때마다(MutationObserver) 판을 읽어 전과 견주어 움직임을 붙입니다:
   오목·바둑 돌이 위에서 내려앉음 · 바둑 따낸 돌이 들려 사라짐 · 사목 돌이 줄을 따라 떨어져 통통 · 오셀로 돌이 실제로 뒤집힘 ·
   장기 말이 들려서 미끄러져 감(잡힌 말은 들려 사라짐).
   WebGL이 없거나 three.js를 못 불러오면 원래 납작한 그림 그대로. three.min.js는 자료실 것을 쓰고, 수학 사이트(html만 복사)에서는 자료실 주소로 불러옴.
   엔진·화면 코드(board.js·play.js·<게임>_view.js)는 건드리지 않습니다. */
(function () {
  if (!window.WebGLRenderingContext || !window.requestAnimationFrame || !window.MutationObserver) return;
  var GAME = (window.TL || {}).game, host = document.getElementById('tlHost');
  if (!GAME || !host) return;
  var LIBS = ['../../common/lib/three.min.js', 'https://hongjihee1005.github.io/hong_teacher/common/lib/three.min.js'];
  function lib(cb) {
    if (window.THREE) return cb(window.THREE);
    var i = 0; (function next() {
      if (i >= LIBS.length) return cb(null);
      var s = document.createElement('script'); s.src = LIBS[i++]; s.async = true;
      s.onload = function () { cb(window.THREE || null) }; s.onerror = function () { s.remove(); next() };
      document.head.appendChild(s);
    })();
  }
  var svg, wrap, cv;
  /* 판 화면(board.js·play.js)은 이 글 뒤의 공통 틀이 만들므로, 판 SVG가 생기면 시작 */
  function start() {
    svg = host.querySelector('.bd-svg'); if (!svg) return false;
    wrap = svg.parentNode; cv = document.createElement('canvas'); cv.className = 'b3-cv'; cv.dataset.hjm = GAME === 'connect4' ? 'tr:5.5%:4' : GAME === 'janggi' ? 'tr:3%:1' : 'tr:4%:2'; /* 로고는 판 바깥 귀퉁이에 작게(놓는 자리를 가리지 않게) */ cv.setAttribute('aria-hidden', 'true');
    go(); return true;
  }
  setTimeout(function () { if (start()) return; var mo = new MutationObserver(function () { if (start()) mo.disconnect() }); mo.observe(host, { childList: true, subtree: true }) }, 0);
  function go() { lib(function (T) {
    if (!T) return;
    var R; try { R = new T.HJRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' }) } catch (e) { return }
    wrap.insertBefore(cv, svg);
    var V; try { V = build(T, R) } catch (e) { if (window.console) console.warn(e); cv.remove(); return }
    wrap.classList.add('b3-on');
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); wrap.classList.remove('b3-on'); cv.remove() });
    V.sync();
  }) }

  function build(T, R) {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.SRGBColorSpace;
    var sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 6000);
    sc.add(new T.HemisphereLight(0xffffff, 0xcfc4b4, 1.25));
    var sun = new T.DirectionalLight(0xffffff, 2.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6;
    sc.add(sun); sc.add(sun.target);
    var W = 0, H = 0, sig = '', boardG = null, P = {}, tw = [], raf = 0, seen = false;

    /* ── 판 읽기: SVG 요소 → 놓인 것 목록 {key, x, y, r, id, ...} ── */
    function num(el, a) { return parseFloat(el.getAttribute(a)) || 0 }
    function css(el, p) { return getComputedStyle(el)[p] }
    function read() {
      var vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number), out = { w: vb[2] || 0, h: vb[3] || 0, items: [] };
      function add(o) { o.key = Math.round(o.x) + ',' + Math.round(o.y); out.items.push(o) }
      if (GAME === 'omok' || GAME === 'baduk') {
        svg.querySelectorAll('circle.bd-st').forEach(function (c) { add({ x: num(c, 'cx'), y: num(c, 'cy'), r: num(c, 'r'), id: c.classList.contains('bd-s1') ? 1 : 2, dead: c.classList.contains('bd-dead') }) });
      } else if (GAME === 'connect4') {
        svg.querySelectorAll('circle.c4-d:not(.c4-ghost)').forEach(function (c) { add({ x: num(c, 'cx'), y: num(c, 'cy'), r: num(c, 'r'), id: c.classList.contains('c4-p1') ? 1 : 2 }) });
      } else if (GAME === 'othello') {
        svg.querySelectorAll('circle.ot-d').forEach(function (c) { add({ x: num(c, 'cx'), y: num(c, 'cy'), r: num(c, 'r'), id: c.classList.contains('ot-p1') ? 1 : 2 }) });
      } else if (GAME === 'janggi') {
        svg.querySelectorAll('g.jg-pc').forEach(function (g) {
          var pts = g.querySelector('polygon').getAttribute('points').split(' ').map(function (p) { return p.split(',').map(Number) }), x = 0, y = 0;
          pts.forEach(function (p) { x += p[0]; y += p[1] }); x /= pts.length; y /= pts.length;
          var r = Math.hypot(pts[0][0] - x, pts[0][1] - y), t = g.querySelector('text'), side = g.classList.contains('jg-s1') ? 1 : 2;
          add({ x: x, y: y, r: r, side: side, lab: t ? t.textContent : '', id: side + (t ? t.textContent : ''), sel: g.classList.contains('jg-sel') });
        });
      }
      return out;
    }

    /* ── 재질·모양 (같은 것은 한 번만 만듦) ── */
    var M = {
      black: new T.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.32, metalness: 0.05 }),
      white: new T.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.42 }),
      red: new T.MeshStandardMaterial({ color: 0xE0443A, roughness: 0.38 }),
      yellow: new T.MeshStandardMaterial({ color: 0xF5C518, roughness: 0.38 })
    };
    var GEO = {}, TEX = {};
    function geo(k, f) { return GEO[k] || (GEO[k] = f()) }
    function deadMat(m) { var d = m.clone(); d.transparent = true; d.opacity = 0.35; return d }
    var DEAD = { 1: deadMat(M.black), 2: deadMat(M.white) };

    /* 오목·바둑 돌: 납작한 렌즈 모양(구를 눌러 만듦) */
    function goStone(o) {
      var g = geo('go' + o.r.toFixed(1), function () { var s = new T.SphereGeometry(o.r, 40, 20); s.scale(1, 0.4, 1); return s });
      var m = new T.Mesh(g, o.dead ? DEAD[o.id] : o.id === 1 ? M.black : M.white); m.castShadow = true; m.receiveShadow = true;
      m.userData.h = o.r * 0.4; return m;
    }
    /* 사목 돌: 동글납작한 원판(가장자리에 홈 한 줄) */
    function c4Disc(o) {
      var g = geo('c4' + o.r.toFixed(1), function () {
        var pts = [], r = o.r, h = r * 0.22;
        [[0, -h], [r * .9, -h], [r, -h * .6], [r, -h * .15], [r * .96, 0], [r, h * .15], [r, h * .6], [r * .9, h], [r * .62, h], [r * .58, h * .7], [0, h * .7]].forEach(function (p) { pts.push(new T.Vector2(p[0], p[1])) });
        return new T.LatheGeometry(pts, 48);
      });
      var m = new T.Mesh(g, o.id === 1 ? M.red : M.yellow); m.castShadow = true; m.receiveShadow = true; m.userData.h = o.r * 0.22; return m;
    }
    /* 오셀로 돌: 위는 검정, 아래는 흰색인 두 겹 원판 — 뒤집으면 진짜로 다른 색이 위로 */
    function otDisc(o) {
      var r = o.r, h = r * 0.16, g = new T.Group();
      var cyl = geo('ot' + r.toFixed(1), function () { return new T.CylinderGeometry(r, r * 0.97, h, 48) });
      var a = new T.Mesh(cyl, M.black), b = new T.Mesh(cyl, M.white); a.position.y = h / 2; b.position.y = -h / 2; b.rotation.x = Math.PI;
      [a, b].forEach(function (m) { m.castShadow = true; m.receiveShadow = true; g.add(m) });
      g.userData.h = h; g.userData.face = o.id; if (o.id === 2) g.rotation.x = Math.PI; return g;
    }
    /* 장기 말: 팔각기둥(아래가 조금 넓음), 윗면에 글자 */
    function jgTex(lab, side, sel) {
      var k = lab + side + (sel ? 's' : ''); if (TEX[k]) return TEX[k];
      var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d'), col = side === 1 ? '#1B5FAF' : '#C0392B';
      x.fillStyle = sel ? '#FFE38A' : '#FFF7E4'; x.fillRect(0, 0, 256, 256);
      x.beginPath(); for (var i = 0; i < 8; i++) { var a = Math.PI / 8 + i * Math.PI / 4; x.lineTo(128 + 108 * Math.cos(a), 128 + 108 * Math.sin(a)) } x.closePath();
      x.strokeStyle = col; x.lineWidth = 7; x.globalAlpha = .55; x.stroke(); x.globalAlpha = 1;
      var fam = getComputedStyle(svg).fontFamily || 'sans-serif';
      x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 ' + (lab.length > 1 ? 96 : 132) + 'px ' + fam; x.fillText(lab, 128, 138);
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return (TEX[k] = t);
    }
    var JSIDE = { 1: new T.MeshStandardMaterial({ color: 0xF2E6C9, roughness: 0.55 }), 2: new T.MeshStandardMaterial({ color: 0xF2E6C9, roughness: 0.55 }) };
    var JRIM = { 1: new T.MeshStandardMaterial({ color: 0x1B5FAF, roughness: 0.5 }), 2: new T.MeshStandardMaterial({ color: 0xC0392B, roughness: 0.5 }) };
    function jgPiece(o) {
      var r = o.r, h = r * 0.62, g = new T.Group();
      var body = new T.Mesh(geo('jb' + r.toFixed(1), function () { return new T.CylinderGeometry(r * 0.94, r * 1.04, h, 8, 1, false, Math.PI / 8) }), JSIDE[o.side]);
      body.position.y = h / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
      var rim = new T.Mesh(geo('jr' + r.toFixed(1), function () { return new T.CylinderGeometry(r * 1.045, r * 1.06, h * 0.16, 8, 1, false, Math.PI / 8) }), JRIM[o.side]);
      rim.position.y = h * 0.08; g.add(rim);
      var top = new T.Mesh(geo('jt' + r.toFixed(1), function () { var c = new T.CircleGeometry(r * 0.94, 8, Math.PI / 8); c.rotateX(-Math.PI / 2); return c }), new T.MeshStandardMaterial({ map: jgTex(o.lab, o.side, o.sel), roughness: 0.6 }));
      top.position.y = h + 0.05; top.receiveShadow = true; g.add(top); g.userData.top = top;
      g.userData.h = h; return g;
    }
    function make(o) { var m = GAME === 'connect4' ? c4Disc(o) : GAME === 'othello' ? otDisc(o) : GAME === 'janggi' ? jgPiece(o) : goStone(o); m.userData.o = o; sc.add(m); return m }
    function restY(m) { var o = m.userData.o, h = m.userData.h; return GAME === 'connect4' ? 7 : GAME === 'othello' ? h + 0.3 : GAME === 'janggi' ? (o.sel ? 9 : 0.3) : h + 0.3 }
    function at(m, o) { m.position.set(o.x, restY(m), o.y) }

    /* ── 판(나무·줄)을 그림으로 만들어 윗면에 붙임 ── */
    function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath() }
    function grain(x, w, h, s, base) {
      /* 나뭇결: 아주 옅은 물결 줄 몇십 개 — 그림이 같도록 고정된 씨앗 */
      var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
      x.save(); x.globalAlpha = 0.07; x.strokeStyle = '#5a3a12';
      for (var i = 0; i < 46; i++) { var y0 = rnd() * h; x.lineWidth = (0.6 + rnd() * 1.8) * s; x.beginPath(); for (var X = 0; X <= w; X += 20 * s) x.lineTo(X, y0 + Math.sin(X / (90 + rnd() * 40) / s + i) * 5 * s); x.stroke() }
      x.restore();
    }
    function boardTexture(w, h) {
      var s = Math.min(4, 2048 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
      var x = c.getContext('2d'); x.scale(s, s);
      /* SVG의 판 요소를 그 색·굵기 그대로 옮겨 그림(다크 모드 색도 SVG가 정한 대로) */
      svg.querySelectorAll('rect.bd-wood, rect.jg-wood, rect.ot-frame, rect.ot-board').forEach(function (e) {
        var X = num(e, 'x'), Y = num(e, 'y'), ww = num(e, 'width'), hh = num(e, 'height'), rx = num(e, 'rx');
        x.fillStyle = css(e, 'fill'); rr(x, X, Y, ww, hh, rx); x.fill();
        if (!e.classList.contains('ot-board')) { x.save(); rr(x, X, Y, ww, hh, rx); x.clip(); grain(x, w, h, 1); x.restore() }
      });
      svg.querySelectorAll('line.bd-ln, line.jg-ln, line.ot-ln').forEach(function (e) {
        x.strokeStyle = css(e, 'stroke'); x.lineWidth = parseFloat(css(e, 'strokeWidth')) || 1.3; x.lineCap = 'square';
        x.beginPath(); x.moveTo(num(e, 'x1'), num(e, 'y1')); x.lineTo(num(e, 'x2'), num(e, 'y2')); x.stroke();
      });
      svg.querySelectorAll('circle.bd-star, circle.ot-star').forEach(function (e) { x.fillStyle = css(e, 'fill'); x.beginPath(); x.arc(num(e, 'cx'), num(e, 'cy'), num(e, 'r'), 0, 7); x.fill() });
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
    }
    function roundShape(X, Y, w, h, r) {
      var s = new T.Shape(); s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.quadraticCurveTo(X + w, Y, X + w, Y + r); s.lineTo(X + w, Y + h - r); s.quadraticCurveTo(X + w, Y + h, X + w - r, Y + h);
      s.lineTo(X + r, Y + h); s.quadraticCurveTo(X, Y + h, X, Y + h - r); s.lineTo(X, Y + r); s.quadraticCurveTo(X, Y, X + r, Y); return s;
    }
    function boardSig() {
      var a = [GAME, W, H]; svg.querySelectorAll('.bd-wood,.jg-wood,.ot-frame,.c4-board,.c4-hole').forEach(function (e) { a.push(css(e, 'fill')) });
      a.push(svg.querySelectorAll('line').length, svg.querySelectorAll('.c4-hole,.c4-d:not(.c4-ghost)').length ? 'c4' : ''); return a.join('|');
    }
    function buildBoard() {
      if (boardG) { sc.remove(boardG); boardG.traverse(function (o) { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose() }) }
      boardG = new T.Group(); sc.add(boardG);
      if (GAME === 'connect4') {
        /* 사목: 구멍 뚫린 파란 판 + 그 아래 받침(구멍 너머로 보이는 바탕) — 돌은 판과 받침 사이에 끼움 */
        var b = svg.querySelector('rect.c4-board'); if (!b) return;
        var X = num(b, 'x'), Y = num(b, 'y'), w = num(b, 'width'), h = num(b, 'height'), r = num(b, 'rx'), sh = roundShape(X, Y, w, h, r);
        var holes = svg.querySelectorAll('circle.c4-hole, circle.c4-d:not(.c4-ghost)');
        holes.forEach(function (c) { var p = new T.Path(); p.absarc(num(c, 'cx'), num(c, 'cy'), num(c, 'r') + 1.5, 0, Math.PI * 2, true); sh.holes.push(p) });
        var pg = new T.ExtrudeGeometry(sh, { depth: 8, bevelEnabled: true, bevelThickness: 1.6, bevelSize: 1.6, bevelSegments: 2, curveSegments: 28 });
        pg.rotateX(Math.PI / 2); pg.translate(0, 18, 0);
        var plate = new T.Mesh(pg, new T.MeshStandardMaterial({ color: new T.Color(css(b, 'fill')), roughness: 0.45 })); plate.castShadow = true; plate.receiveShadow = true; boardG.add(plate);
        var hc = svg.querySelector('circle.c4-hole'), back = new T.Mesh(new T.ShapeGeometry(roundShape(X, Y, w, h, r)), new T.MeshBasicMaterial({ color: new T.Color(hc ? css(hc, 'fill') : '#FBF7EE'), side: T.DoubleSide }));
        back.geometry.rotateX(Math.PI / 2); boardG.add(back);
        return;
      }
      var tex = boardTexture(W, H), top = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.5, roughness: 0.78 }));
      top.rotation.x = -Math.PI / 2; top.position.set(W / 2, 0, H / 2); top.receiveShadow = true; boardG.add(top);
    }

    /* ── 움직임 ── */
    function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 }
    function easeIn(x) { return x * x }
    function anim(dur, fn, done, delay) { tw.push({ t0: performance.now() + (delay || 0), dur: reduce ? 0 : dur, fn: fn, done: done }); kick() }
    function flush() { var g = 0; while (tw.length && g++ < 9999) { var a = tw.shift(); if (a.fn) a.fn(1); if (a.done) a.done() } }
    function setOpacity(m, a) { m.traverse(function (q) { if (q.isMesh) { if (!q.userData.own) { q.material = q.material.clone(); q.userData.own = 1 } q.material.transparent = true; q.material.opacity = a } }) }
    function drop(m, delay) {   /* 위에서 내려와 살짝 튕기며 앉음 */
      var y1 = m.position.y, y0 = y1 + (GAME === 'janggi' ? 50 : 70);
      m.position.y = y0; m.visible = !delay;
      anim(300, function (x) { m.visible = true; var e = x < .8 ? easeIn(x / .8) : 1, b = x >= .8 ? Math.sin((x - .8) / .2 * Math.PI) * 3 : 0; m.position.y = y0 + (y1 - y0) * e + b }, null, delay);
    }
    function lift(m) { /* 들려서 흐려지며 사라짐(따낸 돌·잡힌 말) */
      var y0 = m.position.y; setOpacity(m, 1);
      anim(380, function (x) { m.position.y = y0 + 34 * ease(x); setOpacity(m, 1 - x) }, function () { sc.remove(m) });
    }
    function c4fall(m, o) { /* 사목: 판 위쪽에서 줄을 따라 떨어져 통통 */
      var z1 = o.y, z0 = Math.min(o.y - 40, (svg.querySelector('rect.c4-board') ? num(svg.querySelector('rect.c4-board'), 'y') : 40) / 2), d = Math.max(260, (z1 - z0) * 1.15);
      m.position.z = z0;
      anim(d, function (x) {
        var e, b = 0;
        if (x < .72) e = easeIn(x / .72); else { e = 1; b = -Math.abs(Math.sin((x - .72) / .28 * Math.PI * 2)) * 8 * (1 - (x - .72) / .28) }
        m.position.z = z0 + (z1 - z0) * e + b;
      });
    }
    function flip(m, to, delay) { /* 오셀로: 들어 올려 반 바퀴 */
      var r0 = m.rotation.x, r1 = to === 2 ? Math.PI : 0, y0 = m.position.y, s = r1 > r0 ? 1 : -1;
      anim(460, function (x) { var e = ease(x); m.rotation.x = r0 + (r1 - r0) * e; m.position.y = y0 + Math.sin(Math.PI * e) * m.userData.o.r * 1.1 }, function () { m.rotation.x = r1; m.position.y = y0 }, delay);
    }
    function slide(m, o, dur) { /* 장기: 들어서 옮김 */
      var a = m.position.clone(), b = new T.Vector3(o.x, restY(m), o.y), len = a.distanceTo(b);
      anim(dur || Math.min(560, 260 + len * 0.9), function (x) { var e = ease(x); m.position.lerpVectors(a, b, e); m.position.y += Math.sin(Math.PI * e) * Math.min(40, 12 + len * 0.12) });
    }

    /* ── 맞추기: 새 판을 읽어 전과 견줌 ── */
    function sync() {
      var S = read(); if (!S.w || !S.h) return;
      flush();
      var resized = S.w !== W || S.h !== H; W = S.w; H = S.h;
      var g = boardSig(); if (resized || g !== sig) { sig = g; buildBoard(); fit(); }
      var now = {}; S.items.forEach(function (o) { now[o.key] = o });
      var gone = [], fresh = [], flips = [];
      Object.keys(P).forEach(function (k) { var m = P[k], o = now[k]; if (!o || o.id !== m.userData.o.id || o.r.toFixed(1) !== m.userData.o.r.toFixed(1)) { if (o && GAME === 'othello' && o.id !== m.userData.o.id) flips.push([m, o]); else { gone.push(m); delete P[k] } } });
      S.items.forEach(function (o) { if (!P[o.key]) fresh.push(o) });
      flips.forEach(function (f) { P[f[1].key] = f[0] });
      var quiet = !seen || fresh.length + gone.length > 8;   /* 처음 그릴 때·새 판을 시작할 때는 움직임 없이 */
      seen = true;
      /* 장기: 사라진 말과 같은 말이 새 자리에 나타나면 그 말을 옮김 */
      var moves = [];
      if (GAME === 'janggi' && !quiet) fresh = fresh.filter(function (o) {
        var best = -1, bd = 1e9; gone.forEach(function (m, i) { if (m.userData.o.id === o.id) { var d = Math.hypot(m.userData.o.x - o.x, m.userData.o.y - o.y); if (d < bd) { bd = d; best = i } } });
        if (best < 0) return true; var m = gone.splice(best, 1)[0]; moves.push([m, o]); return false;
      });
      gone.forEach(function (m) { if (quiet) sc.remove(m); else lift(m) });
      moves.forEach(function (mv) { var m = mv[0], o = mv[1]; if (o.sel !== m.userData.o.sel) m.userData.top.material.map = jgTex(o.lab, o.side, o.sel); m.userData.o = o; P[o.key] = m; slide(m, o) });
      var last = null;
      fresh.forEach(function (o) { var m = make(o); P[o.key] = m; at(m, o); last = o; if (!quiet) { if (GAME === 'connect4') c4fall(m, o); else drop(m) } });
      flips.forEach(function (f) {
        var m = f[0], o = f[1], d = last ? Math.hypot(o.x - last.x, o.y - last.y) : 0; m.userData.o = o;
        if (quiet) { m.rotation.x = o.id === 2 ? Math.PI : 0 } else flip(m, o.id, 180 + d * 1.1);
      });
      /* 그대로 있는 것: 장기 고른 말(들림·색), 바둑 죽은 돌 표시 */
      S.items.forEach(function (o) {
        var m = P[o.key]; if (!m || fresh.indexOf(o) >= 0) return; var p = m.userData.o;
        if (GAME === 'janggi' && o.sel !== p.sel) { m.userData.top.material.map = jgTex(o.lab, o.side, o.sel); m.userData.o = o; var y0 = m.position.y, y1 = restY(m); anim(160, function (x) { m.position.y = y0 + (y1 - y0) * ease(x) }) }
        else if ((GAME === 'baduk' || GAME === 'omok') && o.dead !== p.dead) { m.material = o.dead ? DEAD[o.id] : o.id === 1 ? M.black : M.white; m.userData.o = o }
      });
      kick();
    }

    /* ── 카메라·크기 ── */
    function fit() {
      var pad = 0;
      cam.left = -W / 2 - pad; cam.right = W / 2 + pad; cam.top = H / 2 + pad; cam.bottom = -H / 2 - pad; cam.updateProjectionMatrix();
      cam.position.set(W / 2, 2000, H / 2); cam.up.set(0, 0, -1); cam.lookAt(W / 2, 0, H / 2);
      var m = Math.max(W, H);
      sun.position.set(W / 2 - m * 0.42, m * 1.1, H / 2 - m * 0.55); sun.target.position.set(W / 2, 0, H / 2);
      Object.assign(sun.shadow.camera, { left: -m * 0.85, right: m * 0.85, top: m * 0.85, bottom: -m * 0.85, near: 1, far: m * 3 }); sun.shadow.camera.updateProjectionMatrix();
    }
    function size() {
      var w = svg.clientWidth || svg.getBoundingClientRect().width, h = svg.clientHeight || svg.getBoundingClientRect().height; if (!w || !h) return false;
      var z = parseFloat(host.style.zoom) || 1, pr = Math.min(3, (window.devicePixelRatio || 1) * z);
      if (R.getPixelRatio() !== pr) R.setPixelRatio(pr);
      var s = R.getSize(new T.Vector2()); if (Math.abs(s.x - w) > .5 || Math.abs(s.y - h) > .5) R.setSize(w, h, false);
      return true;
    }
    function loop(now) {
      raf = 0; if (!size()) return;
      tw = tw.filter(function (a) { if (now < a.t0) return true; var x = a.dur ? Math.min(1, (now - a.t0) / a.dur) : 1; if (a.fn) a.fn(x); if (x >= 1) { if (a.done) a.done(); return false } return true });
      R.render(sc, cam); if (tw.length) kick();
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop) }

    var pend = 0;
    new MutationObserver(function () { if (!pend) pend = requestAnimationFrame(function () { pend = 0; try { sync() } catch (e) { if (window.console) console.warn(e) } }) }).observe(svg, { childList: true, attributes: true, attributeFilter: ['viewBox'] });
    /* 다크 모드를 바꾸면 판 색을 다시 읽음 */
    function retheme() { sig = ''; setTimeout(sync, 60) }
    if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', retheme) }
    new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (window.ResizeObserver) new ResizeObserver(function () { kick() }).observe(svg);
    window.addEventListener('resize', function () { setTimeout(kick, 80) });
    document.addEventListener('fullscreenchange', function () { setTimeout(kick, 150) });
    return { sync: sync };
  }
})();
