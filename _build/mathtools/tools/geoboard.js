/* 지오보드: 못을 차례로 눌러 고무줄 도형 만들기 — 처음 못을 다시 누르면 닫힘, 넓이(칸) 보기 */
window.TOOL = function (host, api) {
  var COL = ['#E5534B', '#3B82D6', '#2EAA6A', '#E0A21A', '#7B4FB0', '#C2479A'], N = 6, bands = [], cur = null, area = false;
  host.innerHTML = '<div class="gb-stack"><svg class="tl-svg gb-svg" role="img" aria-label="지오보드"></svg></div><div class="tl-row tl-ctl"><span class="tl-g"><label class="tl-lab" for="gbN">못</label><select class="gb-n" id="gbN">' + [5, 6, 7, 9, 11].map(function (n) { return '<option value="' + n + '"' + (n === N ? ' selected' : '') + '>' + n + '×' + n + '</option>' }).join('') + '</select></span><button type="button" class="tl-btn" data-a="undo">한 번 되돌리기</button><button type="button" class="tl-btn" data-a="area" aria-pressed="false">넓이·둘레 보기</button><button type="button" class="tl-btn" data-a="clr">모두 지우기</button></div><p class="tl-msg"></p>';
  var svg = host.querySelector('.gb-svg'), stack = host.querySelector('.gb-stack'), msg = host.querySelector('.tl-msg'), G = 60, P = 30, V3 = null;
  function polyArea(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1] } return Math.abs(s) / 2 }
  function straight(p) { var c = 0, d = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; if (a[0] === b[0] || a[1] === b[1]) c += Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); else d++ } return [c, d] }
  function draw() {
    var W = (N - 1) * G + 2 * P; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + W); stack.style.maxWidth = Math.min(620, W * 1.2) + 'px';
    var h = '<rect x="4" y="4" width="' + (W - 8) + '" height="' + (W - 8) + '" rx="18" class="gb-bd"/>';
    var lab = '';
    bands.concat(cur ? [cur] : []).forEach(function (b, i) {
      var pts = b.p.map(function (q) { return (P + q[0] * G) + ',' + (P + q[1] * G) }).join(' ');
      h += b.closed ? '<polygon points="' + pts + '" class="gb-band" style="--c:' + b.c + '"/>' : '<polyline points="' + pts + '" class="gb-band gb-open" style="--c:' + b.c + '"/>';
      if (b.closed && area) { var cx = 0, cy = 0; b.p.forEach(function (q) { cx += q[0]; cy += q[1] }); cx = P + cx / b.p.length * G; cy = P + cy / b.p.length * G; var a = polyArea(b.p), sd = straight(b.p); lab += '<text x="' + cx + '" y="' + cy + '" class="gb-a" text-anchor="middle">넓이 ' + a + '칸</text>' + (sd[1] ? '' : '<text x="' + cx + '" y="' + (cy + 22) + '" class="gb-a gb-a2" text-anchor="middle">둘레 ' + sd[0] + '칸</text>') }
    });
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) h += '<circle cx="' + (P + x * G) + '" cy="' + (P + y * G) + '" r="9" class="gb-peg' + (cur && cur.p[0][0] === x && cur.p[0][1] === y ? ' gb-first' : '') + '" data-x="' + x + '" data-y="' + y + '"/>';
    svg.innerHTML = h + lab; api.bar('지오보드 · 고무줄 ' + bands.length + '개');
    if (V3) V3.sync();
  }
  svg.addEventListener('pointerdown', function (e) {
    var c = e.target.closest('.gb-peg'); if (!c) return; var x = +c.dataset.x, y = +c.dataset.y;
    if (!cur) { cur = { p: [[x, y]], c: COL[bands.length % COL.length] }; msg.textContent = '다음 못을 눌러요. 처음 못(크게 보이는 못)을 다시 누르면 도형이 닫혀요.' }
    else if (cur.p[0][0] === x && cur.p[0][1] === y) {
      if (cur.p.length < 3) { msg.textContent = '도형이 되려면 못이 3개 넘게 필요해요.'; return }
      if (polyArea(cur.p) === 0) { msg.textContent = '한 줄 위에만 있어서 도형이 안 돼요.'; return }
      cur.closed = true; bands.push(cur); cur = null; msg.textContent = '도형 완성! 새 못을 누르면 다른 색 고무줄로 또 만들 수 있어요.';
    } else { var l = cur.p[cur.p.length - 1]; if (l[0] === x && l[1] === y) return; cur.p.push([x, y]) }
    draw();
  });
  host.querySelector('.gb-n').onchange = function () { N = +this.value; bands = []; cur = null; draw() };
  host.querySelector('.tl-row').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'undo') { if (cur) { cur.p.pop(); if (!cur.p.length) cur = null } else if (bands.length) { cur = bands.pop(); cur.closed = false } }
    if (b.dataset.a === 'area') { area = !area; b.setAttribute('aria-pressed', area ? 'true' : 'false') }
    if (b.dataset.a === 'clr') { bands = []; cur = null }
    draw();
  });
  draw(); msg.textContent = '못을 눌러 고무줄을 걸어 보세요.';

  /* ── 입체 지오보드(three.js r159, 2026-12-17 선생님: 수학 교구실 여섯 교구도 세 도구로): 나무판·못·고무줄을 입체로 그림.
     위에서 내려다보는 카메라라서 못 자리가 원래 그림과 꼭 맞고, 누르기는 그 위에 투명하게 남은 원래 그림이 받음(규칙·넓이 계산 그대로).
     못을 하나 더 걸면 고무줄이 늘어나며 걸리고, 못 위에 손을 올리면 그 못이 밝아짐. 인쇄·WebGL 없음·불러오기 실패면 원래 그림 그대로. */
  (function () {
    if (!window.WebGLRenderingContext || !window.requestAnimationFrame) return;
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
    var cv = document.createElement('canvas'); cv.className = 'gb-cv'; cv.dataset.hjm = 'tr:4.8%:3'; cv.setAttribute('aria-hidden', 'true');
    lib(function (T) {
      if (!T) return;
      var R; try { R = new T.HJRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' }) } catch (e) { return }
      stack.insertBefore(cv, svg); host.classList.add('gb-on3d');
      try { V3 = make(T, R) } catch (e) { host.classList.remove('gb-on3d'); cv.remove(); V3 = null; return }
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); host.classList.remove('gb-on3d'); cv.remove(); V3 = null });
      V3.sync();
    });
    function make(T, R) {
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.outputColorSpace = T.SRGBColorSpace;
      var sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1200);
      cam.up.set(0, 0, -1);
      sc.add(new T.HemisphereLight(0xffffff, 0xcab89a, 1.6));
      var sun = new T.DirectionalLight(0xffffff, 2.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0008; sun.shadow.radius = 3;
      sc.add(sun); sc.add(sun.target);
      /* 나무 무늬(밝은 결 + 짙은 결) */
      var wood = (function () {
        var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d');
        g.fillStyle = '#F1D2A2'; g.fillRect(0, 0, 256, 256);
        for (var i = 0; i < 46; i++) { var y = Math.random() * 256, a = 0.05 + Math.random() * 0.1; g.strokeStyle = 'rgba(150,95,40,' + a + ')'; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); g.moveTo(0, y); for (var x = 0; x <= 256; x += 16) g.lineTo(x, y + Math.sin(x / 40 + i) * 3); g.stroke() }
        var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / 220, 1 / 220); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
      })();
      var boardMat = new T.MeshStandardMaterial({ map: wood, roughness: 0.82 }), board = null, pegs = [], N0 = 0, Wd = 0;
      var pegGeo = new T.CylinderGeometry(5.6, 6.4, 20, 20), capGeo = new T.CylinderGeometry(8.6, 8.6, 3.4, 24);
      var pegMat = new T.MeshStandardMaterial({ color: 0x5C4E43, roughness: 0.4, metalness: 0.25 });
      var firstMat = new T.MeshStandardMaterial({ color: 0x2EAA6A, roughness: 0.4, metalness: 0.1, emissive: 0x2EAA6A, emissiveIntensity: 0.25 });
      var hoverMat = new T.MeshStandardMaterial({ color: 0x2EAA6A, roughness: 0.4, metalness: 0.1 });
      var bandG = new T.Group(); sc.add(bandG);
      var segGeo = new T.CylinderGeometry(3.1, 3.1, 1, 12, 1, true), jointGeo = new T.SphereGeometry(3.1, 12, 10), bm = {};
      function bandMat(c) { return bm[c] || (bm[c] = new T.MeshStandardMaterial({ color: new T.Color(c), roughness: 0.45 })) }
      function fillMat(c) { var k = c + 'f'; return bm[k] || (bm[k] = new T.MeshBasicMaterial({ color: new T.Color(c), transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide })) }
      function dark() { var t = document.documentElement.getAttribute('data-theme'); return t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches) }
      function tone() { boardMat.color.set(dark() ? 0x9C8468 : 0xffffff); kick() }
      new MutationObserver(tone).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', tone);
      function wp(q) { return new T.Vector3(P + q[0] * G, 13, P + q[1] * G) }

      function setBoard() {
        if (board) { sc.remove(board); board.geometry.dispose() } pegs.forEach(function (p) { sc.remove(p) }); pegs = [];
        N0 = N; Wd = (N - 1) * G + 2 * P;
        var r = 18, a = 6, b = Wd - 6, s = new T.Shape();
        s.moveTo(a + r, a); s.lineTo(b - r, a); s.quadraticCurveTo(b, a, b, a + r); s.lineTo(b, b - r); s.quadraticCurveTo(b, b, b - r, b); s.lineTo(a + r, b); s.quadraticCurveTo(a, b, a, b - r); s.lineTo(a, a + r); s.quadraticCurveTo(a, a, a + r, a);
        var g = new T.ExtrudeGeometry(s, { depth: 14, bevelEnabled: true, bevelThickness: 2.5, bevelSize: 2.5, bevelSegments: 3, curveSegments: 6 }); g.rotateX(Math.PI / 2);
        board = new T.Mesh(g, boardMat); board.receiveShadow = true; board.castShadow = false; sc.add(board);
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var pg = new T.Group(), sh = new T.Mesh(pegGeo, pegMat), cap = new T.Mesh(capGeo, pegMat);
          sh.position.y = 12; cap.position.y = 23.5; sh.castShadow = cap.castShadow = true; pg.add(sh); pg.add(cap);
          pg.position.set(P + x * G, 0, P + y * G); pg.userData = { x: x, y: y, cap: cap, sh: sh }; sc.add(pg); pegs.push(pg);
        }
        cam.left = -Wd / 2; cam.right = Wd / 2; cam.top = Wd / 2; cam.bottom = -Wd / 2; cam.position.set(Wd / 2, 600, Wd / 2); cam.lookAt(Wd / 2, 0, Wd / 2); cam.updateProjectionMatrix();
        sun.position.set(Wd / 2 - Wd * 0.28, 420, Wd / 2 - Wd * 0.4); sun.target.position.set(Wd / 2, 0, Wd / 2);
        Object.assign(sun.shadow.camera, { left: -Wd * 0.8, right: Wd * 0.8, top: Wd * 0.8, bottom: -Wd * 0.8, near: 10, far: 1200 }); sun.shadow.camera.updateProjectionMatrix();
        size();
      }
      function size() {
        var w = stack.clientWidth, h = stack.clientHeight; if (!w || !h) return;
        R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.setSize(w, h, false); kick();
      }
      if (window.ResizeObserver) new ResizeObserver(size).observe(stack); else window.addEventListener('resize', size);

      /* 고무줄 한 토막(못과 못 사이 원기둥) */
      function seg(a, b, mat) {
        var m = new T.Mesh(segGeo, mat); m.castShadow = true; place(m, a, b, 1); bandG.add(m); return m;
      }
      function place(m, a, b, t) {
        var e = a.clone().lerp(b, t), d = e.clone().sub(a), L = Math.max(d.length(), 0.001);
        m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      }
      var grow = null, lastCur = 0, lastBands = 0, hov = -1;
      function sync() {
        if (N !== N0) setBoard();
        while (bandG.children.length) bandG.remove(bandG.children[0]);
        var all = bands.concat(cur ? [cur] : []), nGrow = null;
        all.forEach(function (b, bi) {
          var pts = b.p.map(wp), mat = bandMat(b.c), n = pts.length, segs = b.closed ? n : n - 1;
          pts.forEach(function (p) { var j = new T.Mesh(jointGeo, mat); j.position.copy(p); j.castShadow = true; bandG.add(j) });
          for (var i = 0; i < segs; i++) {
            var s = seg(pts[i], pts[(i + 1) % n], mat);
            var isNewCur = b === cur && i === segs - 1 && cur.p.length === lastCur + 1;
            var isClose = b.closed && bi === bands.length - 1 && bands.length === lastBands + 1 && !cur && i === segs - 1;
            if ((isNewCur || isClose) && !reduce) nGrow = { m: s, a: pts[i], b: pts[(i + 1) % n], t0: performance.now() };
          }
          if (b.closed && n >= 3) {
            var sh = new T.Shape(); b.p.forEach(function (q, i) { var x = P + q[0] * G, y = P + q[1] * G; if (i) sh.lineTo(x, y); else sh.moveTo(x, y) });
            var fg = new T.ShapeGeometry(sh); fg.rotateX(Math.PI / 2); var f = new T.Mesh(fg, fillMat(b.c)); f.position.y = 2.8; f.renderOrder = 1; bandG.add(f);
          }
        });
        grow = nGrow; if (grow) place(grow.m, grow.a, grow.b, 0.02);
        lastCur = cur ? cur.p.length : 0; lastBands = bands.length;
        pegs.forEach(function (pg) { var u = pg.userData, first = cur && cur.p[0][0] === u.x && cur.p[0][1] === u.y; u.cap.material = first ? firstMat : (pegs.indexOf(pg) === hov ? hoverMat : pegMat); u.cap.scale.setScalar(first ? 1.35 : 1) });
        kick();
      }
      svg.addEventListener('pointermove', function (e) { var c = e.target.closest && e.target.closest('.gb-peg'), i = c ? (+c.dataset.y) * N + (+c.dataset.x) : -1; if (i !== hov) { hov = i; sync() } });
      svg.addEventListener('pointerleave', function () { if (hov >= 0) { hov = -1; sync() } });
      var raf = 0;
      function kick() { if (!raf) raf = requestAnimationFrame(frame) }
      function frame(now) {
        raf = 0;
        if (grow) { var t = Math.max(0, Math.min(1, (now - grow.t0) / 200)), e = 1 - Math.pow(1 - t, 3); place(grow.m, grow.a, grow.b, Math.max(0.02, e)); if (t < 1) kick(); else grow = null }
        R.render(sc, cam);
      }
      tone(); setBoard();
      return { sync: sync };
    }
  })();
};
