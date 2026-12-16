/* 수 모형: 백·십·일 모형을 놓고 모으기(일 10 → 십 1)·풀기(십 1 → 일 10) */
window.TOOL = function (host, api) {
  var S = { h: 1, t: 2, o: 4 }, show = true, NM = { h: '백 모형', t: '십 모형', o: '일 모형' }, V = { h: 100, t: 10, o: 1 };
  var op = '', V3 = null;   /* op: 방금 한 일(입체 그림이 어떻게 움직일지 고름), V3: 입체 그림(못 그리면 null) */
  host.innerHTML = '<div class="bt-board"></div><p class="tl-row bt-val"></p>'
    + '<div class="tl-row bt-steps">' + ['h', 't', 'o'].map(function (k) { return '<span class="bt-ctl"><b>' + NM[k] + '</b><button type="button" class="tl-btn" data-k="' + k + '" data-d="-1">−</button><button type="button" class="tl-btn" data-k="' + k + '" data-d="1">+</button></span>' }).join('') + '</div>'
    + '<div class="tl-row bt-regs"><span class="tl-lab">바꾸기</span><span class="bt-reg"><button type="button" class="tl-btn" data-r="ot">일 10개 → 십 1개 (모으기)</button><button type="button" class="tl-btn" data-r="to">십 1개 → 일 10개 (풀기)</button><button type="button" class="tl-btn" data-r="th">십 10개 → 백 1개 (모으기)</button><button type="button" class="tl-btn" data-r="ht">백 1개 → 십 10개 (풀기)</button></span></div>'
    + '<div class="tl-row tl-ctl"><span class="tl-g"><label class="tl-lab" for="btIn">수 넣기</label><span class="bt-put"><input class="bt-in" id="btIn" inputmode="numeric" maxlength="3" aria-label="수 넣기"><button type="button" class="tl-btn" data-a="set">놓기</button></span></span><button type="button" class="tl-btn" data-a="show" aria-pressed="true">수 보이기</button><button type="button" class="tl-btn" data-a="clr">모두 치우기</button></div><p class="tl-msg"></p>';
  var msg = host.querySelector('.tl-msg');
  function piece(k) { return '<button type="button" class="bt-p bt-' + k + '" data-k="' + k + '" aria-label="' + NM[k] + ' 빼기"></button>' }
  function draw() {
    host.querySelector('.bt-board').innerHTML = ['h', 't', 'o'].map(function (k) {
      var h = ''; for (var i = 0; i < S[k]; i++) h += piece(k);
      return '<div class="bt-col bt-c' + k + '"><div class="bt-lab">' + NM[k].replace(' 모형', '') + '<small>' + S[k] + '개</small></div><div class="bt-pile">' + h + '</div></div>';
    }).join('');
    var n = S.h * 100 + S.t * 10 + S.o;
    host.querySelector('.bt-val').innerHTML = show ? '<span class="tl-big">' + n + '</span><span class="bt-eq">= 100 × ' + S.h + ' + 10 × ' + S.t + ' + 1 × ' + S.o + '</span>' : '<span class="tl-big">?</span>';
    api.bar(show ? '수 모형 · ' + n : '수 모형');
    host.querySelector('[data-r="ot"]').disabled = S.o < 10; host.querySelector('[data-r="to"]').disabled = S.t < 1;
    host.querySelector('[data-r="th"]').disabled = S.t < 10; host.querySelector('[data-r="ht"]').disabled = S.h < 1;
    if (V3) V3.sync(op); op = '';
  }
  host.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; msg.textContent = '';
    if (b.classList.contains('bt-p')) { S[b.dataset.k]--; }
    else if (b.dataset.d) { var k = b.dataset.k, v = S[k] + +b.dataset.d; if (v < 0) return; if (v > 20) { msg.textContent = '한 자리에 20개까지 놓을 수 있어요. 모으기를 해 보세요!'; return } S[k] = v }
    else if (b.dataset.r) {
      var r = b.dataset.r; op = r;
      if (r === 'ot') { S.o -= 10; S.t++; msg.textContent = '일 모형 10개를 모으면 십 모형 1개가 돼요 (받아올림).' }
      if (r === 'to') { S.t--; S.o += 10; msg.textContent = '십 모형 1개를 풀면 일 모형 10개가 돼요 (받아내림).' }
      if (r === 'th') { S.t -= 10; S.h++; msg.textContent = '십 모형 10개를 모으면 백 모형 1개가 돼요.' }
      if (r === 'ht') { S.h--; S.t += 10; msg.textContent = '백 모형 1개를 풀면 십 모형 10개가 돼요.' }
    }
    else if (b.dataset.a === 'set') { var n = parseInt(host.querySelector('.bt-in').value, 10); if (!(n >= 0 && n <= 999)) { msg.textContent = '0부터 999까지의 수를 써 주세요.'; return } S = { h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, o: n % 10 } }
    else if (b.dataset.a === 'show') { show = !show; b.setAttribute('aria-pressed', show ? 'true' : 'false') }
    else if (b.dataset.a === 'clr') S = { h: 0, t: 0, o: 0 };
    draw();
  };
  host.querySelector('.bt-in').addEventListener('keydown', function (e) { if (e.key === 'Enter') host.querySelector('[data-a="set"]').click() });
  draw();

  /* ── 입체 수 모형(three.js r159, 2026-12-17 선생님: 수학 교구실도 세 도구로): 책상 위 백·십·일 자리 판에 모형을 입체로 놓음.
     모으기·풀기를 누르면 일 모형 10개가 날아가 붙어 십 모형 1개가 되는 식으로 움직임(색도 바뀜).
     모형을 누르면 하나 빠지고(원래와 같음), 끌면 돌려 보고, 두 번 누르면 처음 각도. 수·단추·규칙은 그대로이고 그림만 바뀜.
     WebGL이 없거나 three.js를 못 불러오면 원래 납작한 그림 그대로. three.min.js는 자료실 것을 쓰고, 수학 사이트(html만 복사)에서는 자료실 주소로 불러옴. */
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
    var wrap = document.createElement('div'); wrap.className = 'bt-3d';
    wrap.innerHTML = '<canvas class="bt-cv" role="img" aria-label="입체 수 모형"></canvas><div class="bt-tags" aria-hidden="true"></div><p class="bt-tip" aria-hidden="true">모형을 누르면 하나씩 빠져요 · 끌면 돌려 볼 수 있어요</p>';
    lib(function (T) {
      if (!T) return;
      var R; try { R = new T.WebGLRenderer({ canvas: wrap.querySelector('canvas'), antialias: true, alpha: true, powerPreference: 'low-power' }) } catch (e) { return }
      host.insertBefore(wrap, host.firstChild); host.classList.add('bt-on3d');
      try { V3 = build(T, R) } catch (e) { host.classList.remove('bt-on3d'); wrap.remove(); return }
      wrap.querySelector('canvas').addEventListener('webglcontextlost', function (e) { e.preventDefault(); host.classList.remove('bt-on3d'); wrap.remove(); V3 = null });
      V3.sync('init');
    });

    function build(T, R) {
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var cv = wrap.querySelector('canvas'), tags = wrap.querySelector('.bt-tags'), K3 = ['h', 't', 'o'];
      R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
      var sc = new T.Scene(), cam = new T.PerspectiveCamera(20, 2, 0.5, 800);
      sc.add(new T.HemisphereLight(0xffffff, 0xd9d2c8, 1.5));
      var sun = new T.DirectionalLight(0xffffff, 2.2); sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 140 }); sun.shadow.bias = -0.0006;
      sc.add(sun); sc.add(sun.target);
      var floor = new T.Mesh(new T.PlaneGeometry(500, 500), new T.ShadowMaterial({ opacity: 0.15 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);

      /* 색: 원래 납작한 그림과 같은 노랑(백)·하늘(십)·초록(일)을 조금 차분하게 */
      var COL = { h: new T.Color(0xEDB948), t: new T.Color(0x67AEDB), o: new T.Color(0x78C48B) };
      var DIM = { h: [9.94, 0.94, 9.94], t: [0.94, 0.94, 9.94], o: [0.94, 0.94, 0.94] }, CELLS = { h: [10, 1, 10], t: [1, 1, 10], o: [1, 1, 1] };
      /* 한 칸 무늬(흰 바탕 + 얇은 홈). 재질 색을 곱해 자리마다 색이 됨 */
      var cell = (function () { var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.strokeStyle = 'rgba(40,30,10,.34)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 61, 61); return c })();
      var texCache = {}, geo = {}, mats = {}, hot = {};
      function tex(rx, ry) { var key = rx + 'x' + ry; if (texCache[key]) return texCache[key]; var t = new T.CanvasTexture(cell); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; t.colorSpace = T.SRGBColorSpace; return (texCache[key] = t) }
      function matSet(k, color, glow) {
        var c = CELLS[k];
        return [[c[2], c[1]], [c[2], c[1]], [c[0], c[2]], [c[0], c[2]], [c[0], c[1]], [c[0], c[1]]].map(function (r) {
          var m = new T.MeshStandardMaterial({ map: tex(r[0], r[1]), color: color.clone(), roughness: 0.62, metalness: 0 });
          if (glow) { m.emissive = new T.Color(0xC0392B); m.emissiveIntensity = 0.32 } return m;
        });
      }
      K3.forEach(function (k) { geo[k] = new T.BoxGeometry(DIM[k][0], DIM[k][1], DIM[k][2]); mats[k] = matSet(k, COL[k]); hot[k] = matSet(k, COL[k], true) });
      function mesh(k, own) { var m = new T.Mesh(geo[k], own ? matSet(k, own) : mats[k]); m.castShadow = m.receiveShadow = true; m.userData.k = k; sc.add(m); return m }

      /* 자리 판: 원래 그림의 점선 칸 대신 옅은 색 판과 얇은 테두리 */
      var BOARD = {};
      K3.forEach(function (k) {
        var g = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshStandardMaterial({ color: COL[k].clone().lerp(new T.Color(0xffffff), 0.8), roughness: 0.95 }));
        m.rotation.x = -Math.PI / 2; m.position.y = 0.01; m.receiveShadow = true; g.add(m);
        var e = new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(1, 1)), new T.LineBasicMaterial({ color: COL[k].clone().lerp(new T.Color(0x000000), 0.3), transparent: true, opacity: 0.5 }));
        e.rotation.x = -Math.PI / 2; e.position.y = 0.02; g.add(e); sc.add(g); BOARD[k] = g;
        var d = document.createElement('div'); d.className = 'bt-tag bt-tag-' + k; tags.appendChild(d); g.tag = d;
      });

      /* 놓는 자리: 넓은 화면은 왼쪽부터 백·십·일, 좁은(휴대폰) 화면은 위에 백, 아래에 십·일을 나란히 */
      var narrow = false;
      function zones() {
        var wH = S.h > 10 ? 23 : 11.6, wT = 14.4, wO = 8, D = 11.6, g = 3;
        if (!narrow) { var x0 = -(wH + wT + wO + 2 * g) / 2; return { h: { x: x0 + wH / 2, z: 0, w: wH, d: D }, t: { x: x0 + wH + g + wT / 2, z: 0, w: wT, d: D }, o: { x: x0 + wH + wT + 2 * g + wO / 2, z: 0, w: wO, d: D } } }
        var gz = 3.6, z0 = -(2 * D + gz) / 2, w2 = wT + g + wO;
        return { h: { x: 0, z: z0 + D / 2, w: wH, d: D }, t: { x: -w2 / 2 + wT / 2, z: z0 + D + gz + D / 2, w: wT, d: D }, o: { x: w2 / 2 - wO / 2, z: z0 + D + gz + D / 2, w: wO, d: D } };
      }
      /* 백 모형은 10장까지 한 더미로 쌓고(넘으면 옆에 한 더미 더), 십 모형은 10개씩 나란히(넘으면 위에 한 층), 일 모형은 다섯 줄로 */
      function slot(k, i, n, Z) {
        var z = Z[k];
        if (k === 'h') { var piles = Math.ceil(Math.max(n, 1) / 10); return new T.Vector3(z.x + (Math.floor(i / 10) - (piles - 1) / 2) * 11.2, 0.47 + (i % 10) * 1.16, z.z) }
        if (k === 't') return new T.Vector3(z.x + (i % 10 - (Math.min(n, 10) - 1) / 2) * 1.32, 0.47 + Math.floor(i / 10) * 0.98, z.z);
        var col = i % 5, row = Math.floor(i / 5), rows = n > 10 ? 4 : 2;
        return new T.Vector3(z.x + (col - 2) * 1.3, 0.47, z.z + (row - (rows - 1) / 2) * 1.3 + (rows > 2 ? (row < 2 ? -0.35 : 0.35) : 0));
      }

      var P = { h: [], t: [], o: [] }, tw = [], raf = 0, Z = zones();
      function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 }
      function anim(dur, fn, done) { if (reduce) dur = 0; tw.push({ t0: performance.now(), dur: dur, fn: fn, done: done }); kick() }
      function flush() { var g = 0; while (tw.length && g++ < 5000) { var a = tw.shift(); if (a.fn) a.fn(1); if (a.done) a.done() } }
      function part(x, dur, delay) { if (x >= 1) return 1; return Math.max(0, Math.min(1, (x * (dur + delay) - delay) / (dur || 1))) }
      function moveTo(m, to, dur, lift, delay) {
        var from = m.position.clone(); delay = delay || 0;
        anim(dur + delay, function (x) { var e = ease(part(x, dur, delay)); m.position.lerpVectors(from, to, e); if (lift) m.position.y += Math.sin(Math.PI * e) * lift });
      }
      function vanish(m) { var y0 = m.position.y; anim(260, function (x) { var s = Math.max(0.001, 1 - x); m.scale.set(s, s, s); m.position.y = y0 + x * 0.8 }, function () { sc.remove(m) }) }
      function appear(m, to, delay) { m.position.copy(to).add(new T.Vector3(0, 7, 0)); moveTo(m, to, 420, 0, delay) }
      function recolor(ms, from, to, dur, delay) { anim(dur + delay, function (x) { var e = ease(part(x, dur, delay)); ms.forEach(function (m) { m.material.forEach(function (mm) { mm.color.copy(from).lerp(to, e) }) }) }) }

      /* 열 개 → 큰 모형 하나: 작은 모형들이 큰 모형의 칸 자리로 날아가 붙고 색이 바뀐 뒤 큰 모형 하나가 됨(풀기는 거꾸로) */
      function bundle(small, big) {
        var ms = P[small].splice(P[small].length - 10, 10), at = slot(big, S[big] - 1, S[big], Z), temps = [];
        ms.forEach(function (m, j) {
          var t = mesh(small, COL[small]); t.position.copy(m.position); sc.remove(m); temps.push(t);
          var to = at.clone(); if (big === 't') to.z += (j - 4.5); else to.x += (j - 4.5);
          moveTo(t, to, 640, 2.4, j * 45);
        });
        recolor(temps, COL[small], COL[big], 420, 560);
        anim(1120, null, function () { temps.forEach(function (t) { sc.remove(t) }); var b = mesh(big); b.position.copy(at); P[big].push(b) });
      }
      function unbundle(big, small) {
        var b = P[big].pop(), from = b.position.clone(), temps = [], n = S[small]; sc.remove(b);
        for (var j = 0; j < 10; j++) {
          var t = mesh(small, COL[big]); t.position.copy(from); if (big === 't') t.position.z += (j - 4.5); else t.position.x += (j - 4.5); temps.push(t);
          moveTo(t, slot(small, n - 10 + j, n, Z), 640, 2.4, 300 + j * 45);
        }
        recolor(temps, COL[big], COL[small], 380, 0);
        anim(1400, null, function () { temps.forEach(function (t) { sc.remove(t); var m = mesh(small); m.position.copy(t.position); P[small].push(m) }) });
      }
      function place(dur) { K3.forEach(function (k) { P[k].forEach(function (m, i) { var to = slot(k, i, S[k], Z); if (m.position.distanceTo(to) > 0.01) moveTo(m, to, dur, 0) }) }) }
      function boards() { K3.forEach(function (k) { var z = Z[k], B = BOARD[k]; B.position.set(z.x, 0, z.z); B.children.forEach(function (c) { c.scale.set(z.w, z.d, 1) }) }) }
      var picked = null;
      function sync(what) {
        flush();   /* 앞의 움직임이 남았으면 끝 모습으로 바로 보내고 시작(빨리 여러 번 눌러도 개수가 어긋나지 않게) */
        Z = zones(); var pend = { h: 0, t: 0, o: 0 };
        if (what === 'ot' && P.o.length >= 10) { bundle('o', 't'); pend.t = 1 }
        else if (what === 'th' && P.t.length >= 10) { bundle('t', 'h'); pend.h = 1 }
        else if (what === 'to' && P.t.length) { unbundle('t', 'o'); pend.o = 10 }
        else if (what === 'ht' && P.h.length) { unbundle('h', 't'); pend.t = 10 }
        var add = 0;
        K3.forEach(function (k) {
          var want = S[k] - pend[k];
          if (picked && picked.userData.k === k && P[k].indexOf(picked) >= 0 && P[k].length > want) { P[k].splice(P[k].indexOf(picked), 1); vanish(picked) }
          while (P[k].length > want) vanish(P[k].pop());
          while (P[k].length < want) { var m = mesh(k); P[k].push(m); var to = slot(k, P[k].length - 1, S[k], Z); if (what === 'init' || reduce) m.position.copy(to); else appear(m, to, Math.min(add++, 12) * 40) }
        });
        picked = null; boards();
        K3.forEach(function (k) { BOARD[k].tag.innerHTML = '<b>' + NM[k].replace(' 모형', '') + '</b> ' + S[k] + '개' });
        place(what === 'init' ? 0 : 380); frame(what === 'init' ? 0 : 500);
        cv.setAttribute('aria-label', '입체 수 모형: 백 모형 ' + S.h + '개, 십 모형 ' + S.t + '개, 일 모형 ' + S.o + '개');
        kick();
      }

      /* 카메라: 세 자리 판과 쌓인 모형이 모두 들어오게 거리를 맞춤. 끌면 좌우(±35°)·위아래로 돌려 봄 */
      var yaw = 0, pitch = 0.74, tgt = new T.Vector3(), dist = 60;
      function pit() { return narrow ? Math.max(pitch, 0.8) : pitch }
      function put(c, d) { var p = pit(); cam.position.set(c.x + d * Math.cos(p) * Math.sin(yaw), c.y + d * Math.sin(p), c.z + d * Math.cos(p) * Math.cos(yaw)); cam.lookAt(c) }
      function want() {
        var b = new T.Box3();
        K3.forEach(function (k) { var z = Z[k], top = k === 'h' ? 0.94 + (Math.min(Math.max(S.h, 1), 10) - 1) * 1.16 : k === 't' && S.t > 10 ? 1.9 : 0.94; b.expandByPoint(new T.Vector3(z.x - z.w / 2, 0, z.z - z.d / 2)); b.expandByPoint(new T.Vector3(z.x + z.w / 2, top, z.z + z.d / 2)) });
        var c = b.getCenter(new T.Vector3()), pts = [], d = 90;
        for (var i = 0; i < 8; i++) pts.push(new T.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));
        for (var it = 0; it < 5; it++) {
          put(c, d); cam.updateMatrixWorld(); var mx = 0.05;
          pts.forEach(function (p) { var q = p.clone().project(cam); mx = Math.max(mx, Math.abs(q.x) / 0.92, Math.abs(q.y - 0.02) / 0.84) });
          d *= mx;
        }
        return { c: c, d: d };
      }
      function frame(dur) {
        var w = want(), c0 = tgt.clone(), d0 = dist;
        if (!dur || reduce) { tgt.copy(w.c); dist = w.d; return }
        anim(dur, function (x) { var e = ease(x); tgt.lerpVectors(c0, w.c, e); dist = d0 + (w.d - d0) * e });
      }
      function size() {
        var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
        var z = parseFloat(host.style.zoom) || 1, pr = Math.min(3, (window.devicePixelRatio || 1) * z), nn = w / h < 1.25, re = false;
        if (nn !== narrow) { narrow = nn; Z = zones(); place(0); boards(); re = true }
        if (R.getPixelRatio() !== pr) R.setPixelRatio(pr);
        var s = R.getSize(new T.Vector2()); if (s.x !== w || s.y !== h) { R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); re = true }
        if (re) frame(0);
        return true;
      }
      function render() {
        put(tgt, dist); sun.target.position.copy(tgt); sun.position.copy(tgt).add(new T.Vector3(-16, 34, 20));
        R.render(sc, cam);
        var r = cv.getBoundingClientRect(), zz = parseFloat(host.style.zoom) || 1;
        K3.forEach(function (k) {
          var z = Z[k], q = new T.Vector3(z.x, 0, z.z + z.d / 2).project(cam), tg = BOARD[k].tag;
          tg.style.left = ((q.x + 1) / 2 * r.width / zz) + 'px'; tg.style.top = ((1 - q.y) / 2 * r.height / zz + 4) + 'px';
        });
      }
      function loop(now) {
        raf = 0; if (!size()) return;
        tw = tw.filter(function (a) { var x = a.dur ? Math.min(1, (now - a.t0) / a.dur) : 1; if (a.fn) a.fn(x); if (x >= 1) { if (a.done) a.done(); return false } return true });
        render(); if (tw.length) kick();
      }
      function kick() { if (!raf) raf = requestAnimationFrame(loop) }

      /* 누르기·끌기: 거의 안 움직이고 떼면 그 모형 하나 빼기(원래 그림처럼), 끌면 돌려 보기 */
      var ray = new T.Raycaster(), drag = null, hov = null;
      function hit(e) {
        var r = cv.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), cam);
        var h = ray.intersectObjects(P.h.concat(P.t, P.o), false)[0]; return h ? h.object : null;
      }
      function glow(m) { if (hov === m) return; if (hov) hov.material = mats[hov.userData.k]; hov = m; if (m) m.material = hot[m.userData.k]; cv.style.cursor = m ? 'pointer' : 'grab'; kick() }
      cv.addEventListener('pointerdown', function (e) { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch, moved: false } });
      cv.addEventListener('pointermove', function (e) {
        if (!drag) { if (e.pointerType === 'mouse') glow(hit(e)); return }
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 8) return;
        if (!drag.moved) { drag.moved = true; try { cv.setPointerCapture(e.pointerId) } catch (er) {} glow(null) }
        cv.style.cursor = 'grabbing';
        yaw = Math.max(-0.62, Math.min(0.62, drag.yaw - dx * 0.006)); if (e.pointerType === 'mouse') pitch = Math.max(0.34, Math.min(1.2, drag.pitch + dy * 0.005)); kick();
      });
      function up(e) {
        if (!drag) return; var d = drag; drag = null; cv.style.cursor = 'grab';
        if (!d.moved && e.type === 'pointerup') { var m = hit(e); if (m) { picked = m; glow(null); S[m.userData.k]--; msg.textContent = ''; draw() } }
        else frame(300);
      }
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      cv.addEventListener('pointerleave', function () { if (!drag) glow(null) });
      cv.addEventListener('dblclick', function () { yaw = 0; pitch = 0.74; frame(400) });
      if (window.ResizeObserver) new ResizeObserver(function () { kick() }).observe(cv);
      window.addEventListener('resize', function () { setTimeout(kick, 80) });
      document.addEventListener('fullscreenchange', function () { setTimeout(kick, 150) });
      cv.style.cursor = 'grab';
      return { sync: sync };
    }
  })();
};
