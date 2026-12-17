/* 주사위·동전: 여러 번 던져 결과를 표와 막대그래프로 — 많이 던질수록 어떻게 될까? */
window.TOOL = function (host, api) {
  var MODES = {
    d1: { nm: '주사위 1개', out: [1, 2, 3, 4, 5, 6], roll: function () { return 1 + Math.floor(Math.random() * 6) }, show: function (v) { return face(v) } },
    d2: { nm: '주사위 2개(합)', out: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], roll: function () { var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6); last2 = [a, b]; return a + b }, show: function (v) { return face(last2[0]) + face(last2[1]) + '<b class="dc-sum">= ' + v + '</b>' } },
    c1: { nm: '동전 1개', out: ['앞', '뒤'], roll: function () { return Math.random() < .5 ? '앞' : '뒤' }, show: function (v) { return coin(v) } },
    c2: { nm: '동전 2개', out: ['앞 2개', '앞 1개·뒤 1개', '뒤 2개'], roll: function () { var a = Math.random() < .5, b = Math.random() < .5; last2 = [a ? '앞' : '뒤', b ? '앞' : '뒤']; return a && b ? '앞 2개' : !a && !b ? '뒤 2개' : '앞 1개·뒤 1개' }, show: function () { return coin(last2[0]) + coin(last2[1]) } }
  };
  var mode = 'd1', cnt = {}, total = 0, last2 = [1, 1], lastV = null, V3 = null;
  function face(v) { var P = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[v]; return '<svg class="dc-die" viewBox="0 0 80 80" aria-label="주사위 ' + v + '"><rect x="3" y="3" width="74" height="74" rx="14"/>' + P.map(function (p) { return '<circle cx="' + p[0] * 20 + '" cy="' + p[1] * 20 + '" r="7" class="' + (v === 1 ? 'dc-red' : '') + '"/>' }).join('') + '</svg>' }
  function coin(v) { return '<span class="dc-coin dc-' + (v === '앞' ? 'h' : 't') + '">' + v + '</span>' }
  host.innerHTML = '<div class="tl-row"><span class="tl-seg" role="group" aria-label="던질 것">' + Object.keys(MODES).map(function (k) { return '<button type="button" class="tl-btn" data-m="' + k + '">' + MODES[k].nm + '</button>' }).join('') + '</span></div><div class="dc-show" aria-live="polite"></div>'
    + '<div class="tl-row tl-ctl"><button type="button" class="tl-btn tl-go" data-n="1">1번 던지기</button><span class="tl-g"><span class="tl-lab">한꺼번에</span><span class="tl-grp"><button type="button" class="tl-btn" data-n="10">10번</button><button type="button" class="tl-btn" data-n="100">100번</button><button type="button" class="tl-btn" data-n="1000">1000번</button></span></span><button type="button" class="tl-btn" data-a="clr">처음부터</button></div><div class="dc-res"></div><p class="tl-msg"></p>';
  var msg = host.querySelector('.tl-msg');
  function draw() {
    var M = MODES[mode], mx = 1; M.out.forEach(function (o) { mx = Math.max(mx, cnt[o] || 0) });
    host.querySelector('.dc-show').innerHTML = lastV == null ? '<span class="dc-wait">던져 볼까요?</span>' : M.show(lastV);
    host.querySelector('.dc-res').innerHTML = '<table class="dc-tbl"><tr><th>나온 것</th>' + M.out.map(function (o) { return '<th>' + o + '</th>' }).join('') + '<th>합계</th></tr><tr><th>횟수</th>' + M.out.map(function (o) { return '<td>' + (cnt[o] || 0) + '</td>' }).join('') + '<td>' + total + '</td></tr></table>'
      + '<div class="dc-chart">' + M.out.map(function (o) { var c = cnt[o] || 0; return '<div class="dc-bar"><span class="dc-c">' + c + (total ? '<small>' + Math.round(c / total * 100) + '%</small>' : '') + '</span><i style="height:' + (c / mx * 100) + '%"></i><b>' + o + '</b></div>' }).join('') + '</div>';
    host.querySelectorAll('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode ? 'true' : 'false') });
    api.bar(M.nm + ' · ' + total + '번 던짐');
    msg.textContent = total >= 100 ? (mode === 'd2' ? '두 주사위의 합은 7이 가장 많이 나와요. 7이 되는 경우가 6가지로 가장 많거든요(1+6, 2+5, 3+4, 4+3, 5+2, 6+1).' : mode === 'c2' ? '‘앞 1개·뒤 1개’가 다른 것의 약 2배예요. (앞,뒤)와 (뒤,앞) 두 가지 경우가 있거든요.' : '많이 던질수록 나온 횟수가 서로 비슷해져요. 어느 것이 나올 가능성이 같기 때문이에요.') : total ? '더 많이 던지면 어떻게 될까요? 예상해 보고 100번 던져 보세요.' : '';
  }
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.m) { mode = b.dataset.m; cnt = {}; total = 0; lastV = null }
    if (b.dataset.a === 'clr') { cnt = {}; total = 0; lastV = null }
    if (b.dataset.n) { var M = MODES[mode]; for (var i = 0; i < +b.dataset.n; i++) { lastV = M.roll(); cnt[lastV] = (cnt[lastV] || 0) + 1; total++ } var sh = host.querySelector('.dc-show'); sh.classList.remove('dc-pop'); void sh.offsetWidth; sh.classList.add('dc-pop') }
    draw();
    if (V3) V3.show(+b.dataset.n || 0);
  });
  draw();


  /* ── 입체 주사위·동전(three.js r159, 2026-12-17 선생님: 수학 교구실도 세 도구로): 던지면 주사위가 굴러가고 동전이 뒤집히다가
     이미 정해진 결과(위 roll과 같은 값)의 면이 위로 오게 멈춤. 결과·표·그래프·안내 글은 원래와 똑같고, 굴러가는 동안만 표를 옅게 보임.
     10·100·1000번은 짧게 한 번 굴러 마지막 결과를 보여 줌. WebGL이 없거나 three.js를 못 불러오면 원래 납작한 그림 그대로. */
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
    var wrap = document.createElement('div'); wrap.className = 'dc-3d';
    wrap.innerHTML = '<canvas class="dc-cv" aria-hidden="true"></canvas><p class="dc-cap" aria-hidden="true"></p>';
    lib(function (T) {
      if (!T) return;
      var R; try { R = new T.WebGLRenderer({ canvas: wrap.querySelector('canvas'), antialias: true, alpha: true, powerPreference: 'low-power' }) } catch (e) { return }
      var sh = host.querySelector('.dc-show'); sh.parentNode.insertBefore(wrap, sh); host.classList.add('dc-on3d');
      try { V3 = build(T, R) } catch (e) { host.classList.remove('dc-on3d'); wrap.remove(); return }
      wrap.querySelector('canvas').addEventListener('webglcontextlost', function (e) { e.preventDefault(); host.classList.remove('dc-on3d', 'dc-rolling'); wrap.remove(); V3 = null });
      V3.show(-1);
    });

    function build(T, R) {
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var cv = wrap.querySelector('canvas'), cap = wrap.querySelector('.dc-cap');
      R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
      var sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 2, 0.5, 200);
      sc.add(new T.HemisphereLight(0xffffff, 0xd9d2c8, 1.6));
      var sun = new T.DirectionalLight(0xffffff, 2.1); sun.position.set(-4, 12, 6); sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); sun.shadow.bias = -0.0005; sun.shadow.radius = 3;
      sc.add(sun);
      var floor = new T.Mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ opacity: 0.16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; sc.add(floor);
      var FONT = getComputedStyle(host).getPropertyValue('--display') || 'sans-serif';

      /* 주사위: 모서리가 둥근 상아색 정육면체, 1은 빨간 점(원래 그림과 같음). 마주 보는 면의 합은 7 */
      var S = 1.5, RAD = 0.2;
      function rounded() {
        var g = new T.BoxGeometry(S, S, S, 8, 8, 8), p = g.attributes.position, v = new T.Vector3(), c = new T.Vector3(), h = S / 2 - RAD;
        for (var i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i); c.set(Math.max(-h, Math.min(h, v.x)), Math.max(-h, Math.min(h, v.y)), Math.max(-h, Math.min(h, v.z)));
          v.sub(c); if (v.lengthSq() > 1e-9) v.setLength(RAD); v.add(c); p.setXYZ(i, v.x, v.y, v.z);
        }
        g.computeVertexNormals(); return g;
      }
      var PIPS = { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] };
      function faceTex(n) {
        var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d');
        g.fillStyle = '#FBF7EF'; g.fillRect(0, 0, 256, 256);
        PIPS[n].forEach(function (q) {
          var x = 128 + (q[0] - 2) * 66, y = 128 + (q[1] - 2) * 66, r = n === 1 ? 34 : 22;
          var gr = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); gr.addColorStop(0, n === 1 ? '#D9574C' : '#4A4440'); gr.addColorStop(1, n === 1 ? '#A8322A' : '#26211D');
          g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
        });
        var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
      }
      /* BoxGeometry 면 순서 +x, -x, +y, -y, +z, -z 에 놓는 눈 */
      var DFACE = [3, 4, 1, 6, 2, 5], NORM = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
      var dieGeo = rounded(), dieMat = DFACE.map(function (n) { return new T.MeshStandardMaterial({ map: faceTex(n), roughness: 0.42, metalness: 0 }) });

      /* 동전: 앞은 금빛에 '앞', 뒤는 은빛에 '뒤'(원래 그림과 같은 글자·색) */
      var CR = 1.12, CT = 0.17, coinTex = {};
      function coinFace(k) {
        var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d'), gold = k === '앞';
        var gr = g.createRadialGradient(100, 90, 20, 128, 128, 140); gr.addColorStop(0, gold ? '#F7DC86' : '#ECEEF0'); gr.addColorStop(1, gold ? '#D9A93F' : '#A9AEB4');
        g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
        g.strokeStyle = gold ? 'rgba(120,80,10,.45)' : 'rgba(60,64,70,.4)'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 104, 0, Math.PI * 2); g.stroke();
        g.fillStyle = gold ? '#6B4A12' : '#3F4246'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '112px ' + FONT;
        /* 원기둥 뚜껑의 무늬 좌표는 화면에서 시계 방향으로 90° 돌아가 보여서, 글자를 미리 반대로 돌려 그림 */
        g.save(); g.translate(128, 128); g.rotate(-Math.PI / 2); g.fillText(k, 0, 8); g.restore();
        var t = coinTex[k] || (coinTex[k] = new T.CanvasTexture(c)); t.image = c; t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
      }
      var coinGeo = new T.CylinderGeometry(CR, CR, CT, 64, 1);
      var coinMat = [new T.MeshStandardMaterial({ color: 0xC9A75A, roughness: 0.35, metalness: 0.55 }), new T.MeshStandardMaterial({ map: coinFace('앞'), roughness: 0.38, metalness: 0.3 }), new T.MeshStandardMaterial({ map: coinFace('뒤'), roughness: 0.38, metalness: 0.3 })];
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { coinMat[1].map = coinFace('앞'); coinMat[2].map = coinFace('뒤'); kick() });

      function make(kind) { var m = new T.Mesh(kind === 'd' ? dieGeo : coinGeo, kind === 'd' ? dieMat : coinMat); m.castShadow = m.receiveShadow = true; sc.add(m); return m }
      /* 그 값이 위로 오는 자세(돌림): 주사위는 그 눈의 면을 위로, 동전은 앞이면 그대로·뒤면 뒤집기. 좌우로 조금 비틀어 자연스럽게 */
      var UP = new T.Vector3(0, 1, 0);
      function rest(kind, v, twist) {
        var q = new T.Quaternion();
        if (kind === 'd') { var f = DFACE.indexOf(v); q.setFromUnitVectors(new T.Vector3().fromArray(NORM[f]), UP) }
        else if (v === '뒤') q.setFromAxisAngle(new T.Vector3(0, 0, 1), Math.PI);   /* z축으로 뒤집어야 '뒤' 글자가 바로 보임 */
        return new T.Quaternion().setFromAxisAngle(UP, twist).multiply(q);
      }

      var objs = [], kind = '', tw = null, raf = 0;
      function setKind(k, n) {
        if (kind === k + n) return; kind = k + n;
        objs.forEach(function (o) { sc.remove(o.m) }); objs = [];
        for (var i = 0; i < n; i++) {
          var m = make(k), x = n > 1 ? (i ? 1.25 : -1.25) : 0, y = k === 'd' ? S / 2 : CT / 2;
          var o = { m: m, k: k, home: new T.Vector3(x, y, 0) }; m.position.copy(o.home);
          m.quaternion.copy(rest(k, k === 'd' ? (i ? 2 : 1) : '앞', k === 'd' ? 0.35 - i * 0.7 : 0)); objs.push(o);
        }
      }
      function ease(x) { return 1 - Math.pow(1 - x, 3) }
      /* 굴리기: 위에서 떨어져 두 번 튀고 멈춤. 도는 각도가 줄어들며 끝 자세(나온 값)에 닿음 */
      function roll(vals, quick) {
        var dur = reduce ? 0 : quick ? 520 : 1150;
        objs.forEach(function (o, i) {
          var end = rest(o.k, vals[i], (Math.random() - 0.5) * 0.9), to = o.home.clone().add(new T.Vector3((Math.random() - 0.5) * 0.35, 0, (Math.random() - 0.5) * 0.3));
          o.from = to.clone().add(new T.Vector3((i ? 1 : -1) * (0.6 + Math.random() * 0.8), quick ? 2.2 : 3.4, -1 - Math.random() * 0.6));
          o.to = to; o.end = end;
          o.axis = o.k === 'd' ? new T.Vector3(Math.random() - 0.5, (Math.random() - 0.5) * 0.4, Math.random() - 0.5).normalize() : new T.Vector3(1, 0, (Math.random() - 0.5) * 0.3).normalize();
          o.turn = (o.k === 'd' ? 3 + Math.round(Math.random()) : 6) * Math.PI * (quick ? 0.5 : 1);
        });
        tw = { t0: performance.now(), dur: dur };
        host.classList.add('dc-rolling'); kick();
      }
      function step(now) {
        if (!tw) return;
        var x = tw.dur ? Math.min(1, (now - tw.t0) / tw.dur) : 1, e = ease(x), q = new T.Quaternion();
        objs.forEach(function (o) {
          o.m.position.lerpVectors(o.from, o.to, Math.min(1, x * 1.25));
          o.m.position.y = o.to.y + (o.from.y - o.to.y) * Math.pow(1 - x, 2) * Math.abs(Math.cos(x * 2.5 * Math.PI));
          q.setFromAxisAngle(o.axis, (1 - e) * o.turn); o.m.quaternion.copy(q.multiply(o.end));
        });
        if (x >= 1) { tw = null; host.classList.remove('dc-rolling'); caption() }
      }

      var cur = { m: '', v: null };
      function caption() {
        cap.textContent = lastV == null ? '던져 볼까요?' : mode === 'd2' ? last2[0] + ' + ' + last2[1] + ' = ' + lastV : mode === 'c2' ? last2.join(' · ') : String(lastV);
        cap.classList.toggle('dc-cap-wait', lastV == null);
      }
      /* n: 던진 횟수(0이면 모드 바꾸기·처음부터, -1이면 처음 그리기) */
      function show(n) {
        var M = mode, two = M === 'd2' || M === 'c2', k = M[0] === 'd' ? 'd' : 'c';
        setKind(k, two ? 2 : 1);
        if (n > 0 && lastV != null) { cap.textContent = ''; roll(two ? last2 : [lastV], n > 1) }
        else { tw = null; host.classList.remove('dc-rolling'); if (lastV == null) objs.forEach(function (o, i) { o.m.position.copy(o.home); o.m.quaternion.copy(rest(o.k, o.k === 'd' ? (i ? 2 : 1) : '앞', o.k === 'd' ? 0.35 - i * 0.7 : 0)) }); caption() }
        kick();
      }

      function size() {
        var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
        var z = parseFloat(host.style.zoom) || 1, pr = Math.min(3, (window.devicePixelRatio || 1) * z);
        if (R.getPixelRatio() !== pr) R.setPixelRatio(pr);
        var s = R.getSize(new T.Vector2()); if (s.x !== w || s.y !== h) {
          R.setSize(w, h, false); cam.aspect = w / h;
          /* 두 개가 나란히 다 들어오게(좌우 약 8.4칸): 좁은 화면이면 조금 멀리서 봄 */
          var tn = Math.tan(cam.fov * Math.PI / 360), d = Math.max(7.6, Math.min(16, 4.2 / (cam.aspect * tn)));
          cam.position.set(0, d * 0.78, d * 0.62); cam.lookAt(0, 0.35, 0); cam.updateProjectionMatrix();
        }
        return true;
      }
      function loop(now) { raf = 0; if (!size()) return; step(now); R.render(sc, cam); if (tw) kick() }
      function kick() { if (!raf) raf = requestAnimationFrame(loop) }
      if (window.ResizeObserver) new ResizeObserver(function () { kick() }).observe(cv);
      window.addEventListener('resize', function () { setTimeout(kick, 80) });
      document.addEventListener('fullscreenchange', function () { setTimeout(kick, 150) });
      return { show: show };
    }
  })();
};
