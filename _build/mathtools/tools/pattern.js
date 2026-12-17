/* 패턴 블록: 여섯 가지 조각을 꺼내 끌어 옮기고 30°씩 돌리기 — 꼭짓점끼리 가까우면 저절로 붙음 */
window.TOOL = function (host, api) {
  var s = 56, h = s * Math.sqrt(3) / 2, c30 = s * Math.cos(Math.PI / 6), s30 = s * Math.sin(Math.PI / 6);
  var T = {
    hex: { nm: '육각형', c: '#F2C230', f: '1', p: [0, 1, 2, 3, 4, 5].map(function (k) { var a = Math.PI / 3 * k; return [s * Math.cos(a), s * Math.sin(a)] }) },
    trap: { nm: '사다리꼴', c: '#E5534B', f: '1/2', p: [[-s, 0], [s, 0], [s / 2, -h], [-s / 2, -h]] },
    rho: { nm: '파란 마름모', c: '#3B6FD6', f: '1/3', p: [[0, 0], [s, 0], [s * 1.5, -h], [s / 2, -h]] },
    tri: { nm: '삼각형', c: '#2EAA6A', f: '1/6', p: [[0, 0], [s, 0], [s / 2, -h]] },
    sq: { nm: '정사각형', c: '#E0861A', f: '', p: [[0, 0], [s, 0], [s, -s], [0, -s]] },
    thin: { nm: '얇은 마름모', c: '#D8C4A0', f: '', p: [[0, 0], [s, 0], [s + c30, -s30], [c30, -s30]] }
  };
  Object.keys(T).forEach(function (k) { var p = T[k].p, cx = 0, cy = 0; p.forEach(function (q) { cx += q[0]; cy += q[1] }); cx /= p.length; cy /= p.length; T[k].p = p.map(function (q) { return [q[0] - cx, q[1] - cy] }) });
  var P = [], sel = -1, nid = 0, frac = false, W = 1000, H = 560;
  host.innerHTML = '<div class="tl-row pb-pal">' + Object.keys(T).map(function (k) { var t = T[k], pts = t.p.map(function (q) { return (q[0] * .45 + 36) + ',' + (q[1] * .45 + 30) }).join(' '); return '<button type="button" class="pb-pick" data-t="' + k + '" aria-label="' + t.nm + ' 꺼내기"><svg viewBox="0 0 72 60" width="62" height="52" aria-hidden="true"><polygon points="' + pts + '" fill="' + t.c + '" stroke="#333" stroke-width="1.5"/></svg><small>' + t.nm + '<b class="pb-f">' + (t.f ? ' = ' + t.f : '') + '</b></small></button>' }).join('') + '</div>'
    + '<div class="pb-stack"><svg class="tl-svg pb-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="패턴 블록 판"></svg></div>'
    + '<div class="tl-row tl-ctl"><span class="tl-g"><span class="tl-lab">고른 조각</span><span class="tl-grp pb-grp"><button type="button" class="tl-btn" data-a="l">⟲ 왼쪽 30°</button><button type="button" class="tl-btn" data-a="r">⟳ 오른쪽 30°</button><button type="button" class="tl-btn" data-a="dup">복사</button><button type="button" class="tl-btn" data-a="del">지우기</button></span></span><button type="button" class="tl-btn" data-a="frac" aria-pressed="false">육각형 = 1로 보기</button><button type="button" class="tl-btn" data-a="clr">모두 치우기</button></div><p class="tl-msg">위의 조각을 누르면 판에 나와요. 끌어서 옮기고, 조각을 누른 뒤 돌리기 단추를 써요. 꼭짓점이 가까우면 저절로 붙어요.</p>';
  var svg = host.querySelector('.pb-svg'), stack = host.querySelector('.pb-stack'), V3 = null;
  function world(pc) { var t = T[pc.t], a = pc.r * Math.PI / 180, c = Math.cos(a), si = Math.sin(a); return t.p.map(function (q) { return [pc.x + q[0] * c - q[1] * si, pc.y + q[0] * si + q[1] * c] }) }
  function draw() {
    svg.innerHTML = '<rect width="' + W + '" height="' + H + '" class="pb-bg"/>' + P.map(function (pc, i) { return '<polygon points="' + world(pc).map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1) }).join(' ') + '" fill="' + T[pc.t].c + '" class="pb-pc' + (i === sel ? ' pb-sel' : '') + '" data-i="' + i + '"/>' }).join('');
    api.bar('패턴 블록 · 조각 ' + P.length + '개');
    if (V3) V3.sync();
  }
  function pt(e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height] }
  function snap(i) {
    var me = world(P[i]), best = null;
    P.forEach(function (o, j) { if (j === i) return; world(o).forEach(function (q) { me.forEach(function (m) { var d = Math.hypot(q[0] - m[0], q[1] - m[1]); if (d < 16 && (!best || d < best.d)) best = { d: d, dx: q[0] - m[0], dy: q[1] - m[1] } }) }) });
    if (best) { P[i].x += best.dx; P[i].y += best.dy }
  }
  var drag = null;
  svg.addEventListener('pointerdown', function (e) {
    var g = e.target.closest('.pb-pc'); if (!g) { sel = -1; draw(); return }
    var i = +g.dataset.i, p = pt(e); P.push(P.splice(i, 1)[0]); sel = P.length - 1;
    drag = { ox: p[0] - P[sel].x, oy: p[1] - P[sel].y, moved: false }; svg.setPointerCapture(e.pointerId); draw();
  });
  svg.addEventListener('pointermove', function (e) { if (!drag) return; var p = pt(e); P[sel].x = Math.max(0, Math.min(W, p[0] - drag.ox)); P[sel].y = Math.max(0, Math.min(H, p[1] - drag.oy)); drag.moved = true; draw() });
  svg.addEventListener('pointerup', function () { var d = drag; drag = null; if (d && d.moved) snap(sel); draw() });
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) { P.push({ t: b.dataset.t, x: 200 + (nid % 6) * 110, y: 140 + Math.floor(nid / 6) % 3 * 120, r: 0 }); nid++; sel = P.length - 1 }
    var a = b.dataset.a;
    if ((a === 'l' || a === 'r') && sel >= 0) { P[sel].r += a === 'r' ? 30 : -30; snap(sel) }
    if (a === 'dup' && sel >= 0) { var c = Object.assign({}, P[sel]); c.x += 30; c.y += 30; P.push(c); sel = P.length - 1 }
    if (a === 'del' && sel >= 0) { P.splice(sel, 1); sel = -1 }
    if (a === 'frac') { frac = !frac; b.setAttribute('aria-pressed', frac ? 'true' : 'false'); host.classList.toggle('pb-showf', frac) }
    if (a === 'clr') { P = []; sel = -1 }
    if (b.dataset.t || a) draw();
  });
  document.addEventListener('keydown', function (e) { if (sel < 0 || /INPUT|SELECT/.test(e.target.tagName)) return; if (e.key === 'r' || e.key === 'R') { P[sel].r += 30; draw() } if (e.key === 'Delete' || e.key === 'Backspace') { P.splice(sel, 1); sel = -1; draw() } });
  draw();

  /* ── 입체 패턴 블록(three.js r159, 2026-12-17 선생님: 수학 교구실 여섯 교구도 세 도구로): 두께 있는 조각을 책상 위에 놓은 모습.
     위에서 내려다보는 카메라라 조각 자리가 원래 그림과 꼭 맞고, 끌기·돌리기·붙기는 그 위에 투명하게 남은 원래 그림이 그대로 받음.
     움직임: 꺼낸 조각은 위에서 내려앉고, 고른 조각은 살짝 들리고(그림자가 커짐), 끄는 동안 더 들림, 돌리기·붙기는 부드럽게 돌아가고 미끄러짐.
     인쇄·WebGL 없음·불러오기 실패면 원래 그림 그대로. */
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
    var cv = document.createElement('canvas'); cv.className = 'pb-cv'; cv.setAttribute('aria-hidden', 'true');
    lib(function (TT) {
      if (!TT) return;
      var R; try { R = new TT.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' }) } catch (e) { return }
      stack.insertBefore(cv, svg); host.classList.add('pb-on3d');
      try { V3 = make(TT, R) } catch (e) { host.classList.remove('pb-on3d'); cv.remove(); V3 = null; return }
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); host.classList.remove('pb-on3d'); cv.remove(); V3 = null });
      V3.sync();
    });
    function make(X, R) {
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      R.shadowMap.enabled = true; R.shadowMap.type = X.PCFSoftShadowMap; R.outputColorSpace = X.SRGBColorSpace;
      var sc = new X.Scene(), cam = new X.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 1, 1500);
      cam.up.set(0, 0, -1); cam.position.set(W / 2, 700, H / 2); cam.lookAt(W / 2, 0, H / 2); cam.updateProjectionMatrix();
      sc.add(new X.HemisphereLight(0xffffff, 0xbfb6a8, 1.7));
      var sun = new X.DirectionalLight(0xffffff, 2.0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0008; sun.shadow.radius = 4;
      sun.position.set(W / 2 - 260, 600, H / 2 - 360); sun.target.position.set(W / 2, 0, H / 2);
      Object.assign(sun.shadow.camera, { left: -700, right: 700, top: 600, bottom: -600, near: 10, far: 1600 }); sc.add(sun); sc.add(sun.target);
      var floor = new X.Mesh(new X.PlaneGeometry(W * 2, H * 2), new X.ShadowMaterial({ opacity: 0.22 })); floor.rotation.x = -Math.PI / 2; floor.position.set(W / 2, 0, H / 2); floor.receiveShadow = true; sc.add(floor);
      var D = 13, geo = {}, mat = {}, edge = new X.LineBasicMaterial({ color: 0x2a2a2a, transparent: true, opacity: 0.55 });
      Object.keys(T).forEach(function (k) {
        var sh = new X.Shape(); T[k].p.forEach(function (q, i) { if (i) sh.lineTo(q[0], q[1]); else sh.moveTo(q[0], q[1]) }); sh.closePath();
        var g = new X.ExtrudeGeometry(sh, { depth: D, bevelEnabled: true, bevelThickness: 1.6, bevelSize: 1.4, bevelSegments: 2 }); g.rotateX(Math.PI / 2); g.translate(0, D + 1.6, 0);
        geo[k] = g; mat[k] = new X.MeshStandardMaterial({ color: new X.Color(T[k].c), roughness: 0.5, metalness: 0 });
        var top = new X.BufferGeometry().setFromPoints(T[k].p.concat([T[k].p[0]]).map(function (q) { return new X.Vector3(q[0], 0, q[1]) }));
        geo[k + 'e'] = top;
      });
      var M = {}, nid = 1, raf = 0, last = 0;
      function mk(pc) {
        var g = new X.Group(), m = new X.Mesh(geo[pc.t], mat[pc.t].clone()); m.castShadow = true; m.receiveShadow = true; g.add(m);
        var e = new X.Line(geo[pc.t + 'e'], edge); e.position.y = D + 3.3; g.add(e);
        g.userData = { m: m, x: pc.x, z: pc.y, ry: -pc.r * Math.PI / 180, y: reduce ? 0 : 90, s: 1 }; g.position.set(pc.x, g.userData.y, pc.y); g.rotation.y = g.userData.ry; sc.add(g); return g;
      }
      function sync() {
        var seen = {};
        P.forEach(function (pc) { if (!pc._id || seen[pc._id]) pc._id = nid++; seen[pc._id] = 1; if (!M[pc._id]) M[pc._id] = mk(pc) });
        Object.keys(M).forEach(function (id) { if (!seen[id]) { sc.remove(M[id]); delete M[id] } });
        P.forEach(function (pc, i) {
          var g = M[pc._id], u = g.userData, on = i === sel;
          u.tx = pc.x; u.tz = pc.y; u.tr = -pc.r * Math.PI / 180; u.ty = (on ? (drag && drag.moved ? 24 : 7) : 0) + i * 0.4; u.on = on; u.dragging = on && drag && drag.moved;
          u.m.material.emissive.set(on ? 0x332a10 : 0x000000);
          g.renderOrder = i;
        });
        kick();
      }
      function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }
      function frame(now) {
        raf = 0; var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)), busy = false; last = now;
        Object.keys(M).forEach(function (id) {
          var g = M[id], u = g.userData, k = reduce ? 1 : 1 - Math.exp(-dt * (u.dragging ? 40 : 16)), ky = reduce ? 1 : 1 - Math.exp(-dt * 11);
          u.x += (u.tx - u.x) * k; u.z += (u.tz - u.z) * k; u.ry += (u.tr - u.ry) * k; u.y += (u.ty - u.y) * ky;
          var s = 1 + u.y / 400; g.position.set(u.x, u.y, u.z); g.rotation.y = u.ry; g.scale.set(s, 1, s);
          if (Math.abs(u.tx - u.x) + Math.abs(u.tz - u.z) + Math.abs(u.tr - u.ry) * 50 + Math.abs(u.ty - u.y) > 0.05) busy = true;
          else { u.x = u.tx; u.z = u.tz; u.ry = u.tr; u.y = u.ty }
        });
        R.render(sc, cam);
        if (busy) { raf = requestAnimationFrame(frame) }
      }
      function size() { var w = stack.clientWidth, h = stack.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.setSize(w, h, false); kick() }
      if (window.ResizeObserver) new ResizeObserver(size).observe(stack); else window.addEventListener('resize', size);
      size();
      return { sync: sync };
    }
  })();
};
