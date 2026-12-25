/* 3D 놀이 공용 틀(window.K): 장면·카메라·누르기·움직임·소리·저장·창. 게임은 games/<이름>/game.js */
var K = (function () {
  'use strict';
  var T = THREE, $ = function (i) { return document.getElementById(i) }, K = {}, R, scene, cam, sun, hemi, cv, geo = {}, mats = {}, W = 1, H = 1;
  K.rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  K.$ = $; K.V = function (x, y, z) { return new T.Vector3(x, y, z) };
  K.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v };
  K.rnd = function (s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } };
  K.shuf = function (a, r) { a = a.slice(); r = r || Math.random; for (var i = a.length; i > 1;) { var j = r() * i-- | 0, x = a[i]; a[i] = a[j]; a[j] = x } return a };
  /* 받침에 맞는 조사: K.jo('물','이','가') */
  K.jo = function (w, a, b) { var c = String(w).charCodeAt(String(w).length - 1), n; if (c >= 0xAC00 && c <= 0xD7A3) n = (c - 0xAC00) % 28; else n = '013678'.indexOf(String(w).slice(-1)) >= 0 ? (/[1 78]$/.test(w) ? 8 : 1) : 0; return w + (n && !(n === 8 && a === '으로') ? a : b) };
  /* ---- 저장 ---- */
  K.db = function (key, d) { var o = {}; try { o = JSON.parse(localStorage.getItem(key)) || {} } catch (e) { } for (var k in d) if (o[k] === undefined) o[k] = d[k]; Object.defineProperty(o, 'save', { value: function () { try { localStorage.setItem(key, JSON.stringify(o)) } catch (e) { } } }); return o };
  /* ---- 재질·모양 ---- */
  K.mat = function (c, o) { var k = c + JSON.stringify(o || 0); return mats[k] || (mats[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .78, metalness: 0 }, o))) };
  K.mesh = function (g, m, x, y, z) { var a = new T.Mesh(g, typeof m === 'string' ? K.mat(m) : m); a.position.set(x || 0, y || 0, z || 0); a.castShadow = a.receiveShadow = true; return a };
  function G(k, f) { return geo[k] || (geo[k] = f()) }
  K.box = function (w, h, d, m, x, y, z) { return K.mesh(G('b' + [w, h, d], function () { return new T.BoxGeometry(w, h, d) }), m, x, y, z) };
  K.rbox = function (w, h, d, r, m, x, y, z) {
    return K.mesh(G('r' + [w, h, d, r], function () {
      r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); var s = new T.Shape(), a = w / 2 - r, b = h / 2 - r, q = r * .999; s.absarc(a, b, q * .55, 0, Math.PI / 2); s.absarc(-a, b, q * .55, Math.PI / 2, Math.PI); s.absarc(-a, -b, q * .55, Math.PI, Math.PI * 1.5); s.absarc(a, -b, q * .55, Math.PI * 1.5, Math.PI * 2);
      var g = new T.ExtrudeGeometry(s, { depth: d - 2 * r * .45, bevelEnabled: true, bevelSize: r * .45, bevelThickness: r * .45, bevelSegments: 3, curveSegments: 4 }); g.translate(0, 0, -(d / 2 - r * .45)); g.computeVertexNormals(); return g
    }), m, x, y, z)
  };
  K.cyl = function (a, b, h, m, x, y, z, n) { return K.mesh(G('c' + [a, b, h, n], function () { return new T.CylinderGeometry(a, b, h, n || 28) }), m, x, y, z) };
  K.sph = function (r, m, x, y, z, n) { return K.mesh(G('s' + [r, n], function () { return new T.SphereGeometry(r, n || 24, (n || 24) * .7 | 0) }), m, x, y, z) };
  K.cone = function (r, h, m, x, y, z, n) { return K.mesh(G('k' + [r, h, n], function () { return new T.ConeGeometry(r, h, n || 20) }), m, x, y, z) };
  K.tor = function (r, t, m, x, y, z, a) { return K.mesh(G('t' + [r, t, a], function () { return new T.TorusGeometry(r, t, 12, 40, a || Math.PI * 2) }), m, x, y, z) };
  K.lathe = function (p, m, x, y, z, n) { if (p[0][1] > p[p.length - 1][1]) p = p.slice().reverse(); return K.mesh(new T.LatheGeometry(p.map(function (q) { return new T.Vector2(q[0], q[1]) }), n || 32), m, x, y, z) };
  K.ext = function (pts, d, m, b) { var s = new T.Shape(pts.map(function (p) { return new T.Vector2(p[0], p[1]) })), g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b !== 0, bevelSize: b || .02, bevelThickness: b || .02, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return K.mesh(g, m) };
  K.tube = function (pts, r, m, n) { return K.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n || pts.length * 8, r, 10), m) };
  K.grp = function () { var g = new T.Group(), a = [].concat.apply([], arguments); a.forEach(function (o) { if (o) g.add(o) }); return g };
  K.rot = function (o, x, y, z) { o.rotation.set(x || 0, y || 0, z || 0); return o };
  /* 글자판: 늘 카메라를 봄(sp) 또는 판(plane) */
  K.text = function (t, o) {
    o = o || {}; var c = document.createElement('canvas'), x = c.getContext('2d'), z = 72, f = (o.w || 700) + ' ' + z + 'px ' + (o.font || 'P3T,P3B,sans-serif'); x.font = f; var p = o.bg ? 30 : 12, w = Math.ceil(x.measureText(t).width) + p * 2, h = z * 1.36 + (o.bg ? 10 : 0); if (o.sq) w = Math.max(w, h); c.width = w; c.height = h; x.font = f;
    if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect ? x.roundRect(0, 0, w, h, o.round || 20) : x.rect(0, 0, w, h); x.fill() }
    x.textAlign = 'center'; x.textBaseline = 'middle'; if (o.line) { x.lineWidth = 12; x.lineJoin = 'round'; x.strokeStyle = o.line; x.strokeText(t, w / 2, h / 2 + 4) } x.fillStyle = o.c || '#fff'; x.fillText(t, w / 2, h / 2 + 4);
    var tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; var s = o.s || .5, m;
    if (o.plane) { m = new T.Mesh(new T.PlaneGeometry(s * w / h, s), new T.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, depthWrite: false })) }
    else { m = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, toneMapped: false, depthTest: o.top ? false : true, depthWrite: false })); m.scale.set(s * w / h, s, 1); if (o.top) m.renderOrder = 9 }
    m.userData.own = true; return m
  };
  K.free = function (o) { if (o.parent) o.parent.remove(o); o.traverse(function (q) { if (q.userData.own) { q.material.map && q.material.map.dispose(); q.material.dispose() } }) };
  K.clear = function (g) { while (g.children.length) K.free(g.children[0]) };
  /* ---- 하늘·빛 ---- */
  K.sky = function (o) {
    var c = document.createElement('canvas'); c.width = 4; c.height = 256; var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); o.sky.forEach(function (s, i) { g.addColorStop(i / (o.sky.length - 1), s) }); x.fillStyle = g; x.fillRect(0, 0, 4, 256); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (scene.background && scene.background.dispose) scene.background.dispose(); scene.background = t;
    K.fog = o.fog; scene.fog = o.fog ? new T.Fog(o.fog[0], o.fog[1], o.fog[2]) : null; hemi.color.set(o.hemi[0]); hemi.groundColor.set(o.hemi[1]); hemi.intensity = o.hemi[2]; sun.color.set(o.sun[0]); sun.intensity = o.sun[1]; sun.userData.d = K.V.apply(0, o.sun[2] || [6, 12, 8]); R.toneMappingExposure = o.exp || 1.08; K.shade(o.area || 14)
  };
  K.shade = function (a, at) { var c = sun.shadow.camera; c.left = c.bottom = -a; c.right = c.top = a; c.near = .5; c.far = a * 8; c.updateProjectionMatrix(); var p = at || K.V(0, 0, 0); sun.target.position.copy(p); sun.position.copy(sun.userData.d).normalize().multiplyScalar(a * 3.4).add(p) };
  /* ---- 카메라: 화면을 가린 판(data-in="l|r|t|b")을 뺀 자리에 맞춤 ---- */
  var C = { at: K0(0, 0, 0), w: 10, h: 8, az: .5, pol: 1.05, zoom: 1, l: 0, r: 0, t: 0, b: 0, d: 20 }, now = null;
  function K0(x, y, z) { return new T.Vector3(x, y, z) }
  K.cam = function (o, snap) { for (var k in o) if (k === 'at') C.at.set(o.at[0], o.at[1], o.at[2]); else C[k] = o[k]; if (o.w && o.zoom === undefined) C.zoom = 1; C.az0 = C.az; if (snap) now = null };
  K.view = C;
  K.layout = function () {
    W = innerWidth; H = innerHeight; var s = { l: 0, r: 0, t: 0, b: 0 };
    document.querySelectorAll('[data-in]').forEach(function (e) { if (!e.offsetParent && getComputedStyle(e).position !== 'fixed') return; var q = e.getBoundingClientRect(); if (!q.width || !q.height) return; var k = getComputedStyle(e).getPropertyValue('--in').trim() || e.dataset.in; if (k === 'l') s.l = Math.max(s.l, q.right); if (k === 'r') s.r = Math.max(s.r, W - q.left); if (k === 't') s.t = Math.max(s.t, q.bottom); if (k === 'b') s.b = Math.max(s.b, H - q.top) });
    if (W - s.l - s.r < W * .25) s.l = s.r = 0; if (H - s.t - s.b < H * .2) s.b = Math.min(s.b, H * .5), s.t = 0; Object.assign(C, s);
    var c = $('cv'); if (R && (c.width / R.getPixelRatio() | 0) !== W | 0 || R && (c.height / R.getPixelRatio() | 0) !== H | 0) R.setSize(W, H, false)
  };
  function camera(dt) {
    var fx = Math.max(.25, (W - C.l - C.r) / W), fy = Math.max(.2, (H - C.t - C.b) / H), tn = Math.tan(cam.fov * Math.PI / 360), d = Math.max(C.h / (2 * tn * fy), C.w / (2 * tn * (W / H) * fx)) / C.zoom, g = { x: C.at.x, y: C.at.y, z: C.at.z, az: C.az, pol: C.pol, d: d, ox: W / 2 - (C.l + W - C.r) / 2, oy: H / 2 - (C.t + H - C.b) / 2 };
    if (!now || K.rm) now = g; else { var k = 1 - Math.exp(-dt * (C.k || 7)); for (var i in g) now[i] += (g[i] - now[i]) * k }
    var s = Math.sin(now.pol); cam.position.set(now.x + now.d * s * Math.sin(now.az), now.y + now.d * Math.cos(now.pol), now.z + now.d * s * Math.cos(now.az)); cam.lookAt(now.x, now.y, now.z); cam.aspect = W / H; cam.setViewOffset(W, H, now.ox, now.oy, W, H); cam.near = Math.max(.05, now.d * .03); cam.far = now.d * 12 + 120; if (scene.fog) { scene.fog.near = now.d + K.fog[1]; scene.fog.far = now.d + K.fog[2] } cam.updateProjectionMatrix()
  }
  /* ---- 누르기 ---- */
  var ray = new T.Raycaster(), pt = new T.Vector2(), dn = null, ptr = {}, pin = 0; K.on = {}; K.orbit = { on: true, az: 1.2, pol: [.25, 1.45], zoom: [.7, 2.2] };
  function aim(e) { pt.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); ray.setFromCamera(pt, cam) }
  K.hit = function (list) { cam.updateMatrixWorld(); var h = ray.intersectObjects(list, true); for (var i = 0; i < h.length; i++) { var o = h[i].object; while (o && !o.userData.k && list.indexOf(o) < 0) o = o.parent; if (o) { h[i].top = o; return h[i] } } return null };
  K.plane = function (n, d) { var p = K0(0, 0, 0); return ray.ray.intersectPlane(new T.Plane(n, d), p) ? p : null };
  K.floor = function (y) { return K.plane(K0(0, 1, 0), -(y || 0)) };
  K.aimAt = function (x, y) { aim({ clientX: x, clientY: y }) };
  K.scr = function (v) { var p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H] };
  function input() {
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', function (e) { S.on(); ptr[e.pointerId] = e; try { cv.setPointerCapture(e.pointerId) } catch (x) { } var n = Object.keys(ptr); if (n.length === 2) { pin = Math.hypot(ptr[n[0]].clientX - ptr[n[1]].clientX, ptr[n[0]].clientY - ptr[n[1]].clientY); dn && dn.g && K.on.cancel && K.on.cancel(); dn = null; return } aim(e); dn = { x: e.clientX, y: e.clientY, t: performance.now(), g: K.on.down ? K.on.down(e) : 0, az: C.az, pol: C.pol, mv: 0 } });
    cv.addEventListener('pointermove', function (e) {
      if (ptr[e.pointerId]) ptr[e.pointerId] = e; var n = Object.keys(ptr); if (n.length === 2) { var q = Math.hypot(ptr[n[0]].clientX - ptr[n[1]].clientX, ptr[n[0]].clientY - ptr[n[1]].clientY); if (pin && K.orbit.on) C.zoom = K.clamp(C.zoom * q / pin, K.orbit.zoom[0], K.orbit.zoom[1]); pin = q; return }
      aim(e); if (!dn) { K.on.hover && K.on.hover(e); return } dn.mv = Math.max(dn.mv, Math.hypot(e.clientX - dn.x, e.clientY - dn.y)); if (dn.g) { K.on.drag && K.on.drag(e); return }
      if (K.orbit.on && dn.mv > 6) { C.az = K.clamp(dn.az - (e.clientX - dn.x) * .006, C.az0 - K.orbit.az, C.az0 + K.orbit.az); C.pol = K.clamp(dn.pol - (e.clientY - dn.y) * .005, K.orbit.pol[0], K.orbit.pol[1]) }
    });
    function up(e) { delete ptr[e.pointerId]; if (!dn) return; var d = dn; dn = null; if (e.type === 'pointercancel') { d.g && K.on.cancel && K.on.cancel(); return } aim(e); if (d.g) K.on.up && K.on.up(e, d.mv < 8); else if (d.mv < 8) K.on.tap && K.on.tap(e) }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', function (e) { if (!K.orbit.on) return; e.preventDefault(); C.zoom = K.clamp(C.zoom * (e.deltaY > 0 ? .92 : 1.08), K.orbit.zoom[0], K.orbit.zoom[1]) }, { passive: false });
    addEventListener('keydown', function (e) { S.on(); if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && e.target.type !== 'range') return; if (!$('ov').hidden) { if (e.key === 'Escape' && K.esc) K.esc(); return } K.on.key && K.on.key(e) })
  }
  /* ---- 시간·움직임 ---- */
  var tw = [], fr = []; K.t = 0; K.fast = 1;
  K.ease = { io: function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2 }, o: function (t) { return 1 - Math.pow(1 - t, 3) }, back: function (t) { var c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }, l: function (t) { return t }, i: function (t) { return t * t } };
  K.tw = function (d, f, e) { return new Promise(function (ok) { if (K.rm && d > .3) d = Math.min(d, .3); var o = { d: d, f: f, e: K.ease[e || 'io'], t: 0, ok: ok }; tw.push(o); f(0) }) };
  K.wait = function (d) { return new Promise(function (ok) { tw.push({ d: d, f: function () { }, e: K.ease.l, t: 0, ok: ok }) }) };
  K.move = function (o, to, d, e) { var a = o.position.clone(); return K.tw(d, function (t) { o.position.lerpVectors(a, to, t) }, e) };
  K.pop = function (o, d, s) { s = s || 1; return K.tw(d || .35, function (t) { o.scale.setScalar(Math.max(.001, t * s)) }, 'back') };
  K.frame = function (f) { fr.push(f) };
  function step(dt) { K.t += dt; for (var i = 0, a = tw, n = a.length; i < n; i++) { var o = a[i]; o.t += dt; var p = Math.min(1, o.t / o.d); o.f(o.e(p)); if (p >= 1) { o.end = 1; o.ok() } } tw = tw.filter(function (o) { return !o.end }); fr.forEach(function (f) { f(dt) }); sparks(dt) }
  /* ---- 반짝 조각 ---- */
  var sp = [], spm, spn = 0, spd = new T.Object3D(), spc = new T.Color();
  function sparks(dt) { if (!spm) return; for (var i = 0; i < 160; i++) { var p = sp[i]; if (!p || p.l <= 0) { spd.scale.setScalar(0) } else { p.l -= dt; p.v.y -= p.g * dt; p.p.addScaledVector(p.v, dt); spd.position.copy(p.p); spd.rotation.set(p.l * 5, p.l * 7, 0); spd.scale.setScalar(p.s * Math.min(1, p.l * 3)) } spd.updateMatrix(); spm.setMatrixAt(i, spd.matrix) } spm.instanceMatrix.needsUpdate = true }
  K.burst = function (at, cols, n, o) { o = o || {}; if (K.rm) n = 6; for (var i = 0; i < (n || 24); i++) { var a = Math.random() * 6.28, u = Math.random() * 2 - 1, q = Math.sqrt(1 - u * u), v = (o.v || 4) * (.4 + Math.random() * .6), j = spn++ % 160; sp[j] = { p: at.clone(), v: K0(Math.cos(a) * q * v, Math.abs(u) * v + (o.up || 1.5), Math.sin(a) * q * v), l: (o.l || 1) * (.6 + Math.random() * .6), s: (o.s || .12) * (.6 + Math.random()), g: o.g === undefined ? 7 : o.g }; spm.setColorAt(j, spc.set(cols[i % cols.length])) } if (spm.instanceColor) spm.instanceColor.needsUpdate = true };
  /* ---- 소리 ---- */
  var A, out, ms, mt, S = K.snd = {
    vol: .4, mus: true,
    on: function () { if (A) { if (A.state === 'suspended') A.resume(); return } var X = window.AudioContext || window.webkitAudioContext; if (!X) return; A = K.ac = new X(); out = K.out = A.createGain(); out.gain.value = S.vol; var c = A.createDynamicsCompressor(); out.connect(c); c.connect(A.destination); if (ms) S.music(ms) },
    note: function (f, t, d, v, ty, to) { if (!A) return; t = (t || 0) + A.currentTime; var o = A.createOscillator(), g = A.createGain(); o.type = ty || 'triangle'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v || .2, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05) },
    noise: function (d, v, a, b, t) { if (!A) return; t = (t || 0) + A.currentTime; var n = A.sampleRate * d | 0, u = A.createBuffer(1, n, A.sampleRate), q = u.getChannelData(0); for (var i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / n); var s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = u; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(b || a, t + d); g.gain.value = v; s.connect(f); f.connect(g); g.connect(out); s.start(t) },
    tap: function () { S.note(520, 0, .09, .12, 'triangle', 700) }, put: function () { S.note(300, 0, .12, .22, 'triangle', 170); S.noise(.06, .12, 900, 400) }, ok: function () { [659, 784, 1047].forEach(function (f, i) { S.note(f, i * .08, .32, .17) }) }, no: function () { S.note(250, 0, .26, .18, 'triangle', 170) },
    win: function () { [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, i) { S.note(f, i * .12, .42, .17) }) },
    /* m: {sp: 한 걸음 초, b:[낮은음], m:[가락(0은 쉼)], ty} */
    music: function (m) { ms = m; clearInterval(mt); if (!A || !m) return; var nx = A.currentTime + .1, st = 0; mt = setInterval(function () { if (document.hidden || !S.mus) { nx = A.currentTime + .1; return } while (nx < A.currentTime + .35) { var d = nx - A.currentTime, hz = function (n) { return 440 * Math.pow(2, (n - 69) / 12) }; if (d >= 0) { if (st % 4 === 0) S.note(hz(m.b[(st >> 2) % m.b.length]), d, m.sp * 3.4, .06, 'sine'); var q = m.m[st % m.m.length]; if (q) S.note(hz(q), d, m.sp * 1.8, .03, m.ty || 'triangle') } st++; nx += m.sp } }, 110) }
  };
  try { var vv = parseFloat(localStorage.getItem('hj-p3-vol')); if (vv >= 0 && vv <= 1) S.vol = vv; S.mus = localStorage.getItem('hj-p3-mus') !== '0' } catch (e) { }
  K.say = function (t) { try { var v = speechSynthesis.getVoices().filter(function (v) { return /^ko/i.test(v.lang) }); if (!v.length) return false; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.voice = v.filter(function (x) { return /google/i.test(x.name) })[0] || v[0]; u.rate = .92; u.volume = Math.min(1, S.vol * 2); speechSynthesis.speak(u); return true } catch (e) { return false } };
  K.canSay = function () { try { return speechSynthesis.getVoices().some(function (v) { return /^ko/i.test(v.lang) }) } catch (e) { return false } };
  /* ---- 화면 ---- */
  var tt; K.tell = function (t, k, ms) { var e = $('toast'); clearTimeout(tt); e.innerHTML = t; e.className = 'on ' + (k || ''); if (ms !== 0) tt = setTimeout(function () { e.className = '' }, ms || 2600) };
  K.hush = function () { $('toast').className = '' };
  K.dlg = function (o) { var b = $('ovb'), f = document.activeElement; b.className = 'bx ' + (o.cls || ''); b.innerHTML = (o.pre || '') + (o.t ? '<h2>' + o.t + '</h2>' : '') + (o.h || '') + '<div class="bt"></div>'; var d = b.querySelector('.bt'); (o.b || [['닫기']]).forEach(function (x, i) { var q = document.createElement('button'); q.type = 'button'; q.className = i === 0 ? 'go' : 'lk2'; q.textContent = x[0]; q.onclick = function () { S.tap(); K.shut(); x[1] && x[1]() }; d.appendChild(q) }); $('ov').hidden = false; K.esc = function () { if (o.keep) return; K.shut(); o.x && o.x() }; K.back = f; setTimeout(function () { var q = d.querySelector('button'); q && q.focus({ preventScroll: true }) }, 60) };
  K.shut = function () { $('ov').hidden = true; K.esc = null };
  K.star = function (n, m) { var s = ''; for (var i = 0; i < (m || 3); i++) s += '<svg class="str' + (i < n ? ' y' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.6L12 17.6l-5.8 3.1 1.1-6.6L2.6 9.5l6.5-.9Z"/></svg>'; return '<span class="strs" role="img" aria-label="별 ' + n + '개">' + s + '</span>' };
  K.page = function (p) { var a = $('app'); a.classList.remove(a.dataset.p); a.dataset.p = p; a.classList.add(p); document.querySelectorAll('[data-on]').forEach(function (e) { e.hidden = e.dataset.on.split(' ').indexOf(p) < 0 }); $('bQuit').hidden = p === 'home'; $('lkHome').hidden = p !== 'home'; K.hush(); requestAnimationFrame(K.layout) };
  var pr = 1, lv = 0, ft = 0, fn = 0; K.info = function () { return { lv: lv, tri: R.info.render.triangles, calls: R.info.render.calls } };
  function lighten(d) { ft += d; if (++fn < 60) return; var a = ft / fn; ft = fn = 0; if (a > .036 && lv < 3) { lv++; if (lv === 1) pr = Math.min(pr, 1); if (lv === 2) { R.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(function (o) { if (o.material) [].concat(o.material).forEach(function (m) { m.needsUpdate = true }) }) } if (lv === 3) pr = .75; R.setPixelRatio(pr); R.setSize(W, H, false) } }
  K.tick = function (dt) { var n = Math.ceil(dt / .034); for (var i = 0; i < n; i++) step(dt / n); camera(dt); if (!K.dry) R.render(scene, cam) };
  K.start = function (o) {
    cv = $('cv'); $('bQuit').onclick = function () { S.tap(); o.quit() };
    var set = $('pop'), vol = $('vol'), mus = $('mus'); vol.value = S.vol * 100; mus.checked = S.mus; vol.oninput = function () { S.on(); S.vol = vol.value / 100; if (out) out.gain.value = S.vol; try { localStorage.setItem('hj-p3-vol', S.vol) } catch (e) { } }; mus.onchange = function () { S.on(); S.mus = mus.checked; try { localStorage.setItem('hj-p3-mus', S.mus ? '1' : '0') } catch (e) { } };
    $('bSet').onclick = function () { S.on(); set.hidden = !set.hidden; $('bSet').setAttribute('aria-expanded', !set.hidden) }; addEventListener('pointerdown', function (e) { if (!set.hidden && !e.target.closest('.set')) { set.hidden = true; $('bSet').setAttribute('aria-expanded', false) } });
    var fs = document.documentElement.requestFullscreen; if (!fs) $('bFull').hidden = true; else $('bFull').onclick = function () { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(function () { }) }; document.addEventListener('fullscreenchange', function () { $('bFull').textContent = document.fullscreenElement ? '작게 보기' : '크게 보기' });
    $('bHow').onclick = function () { S.tap(); K.dlg({ t: '안내', cls: 'how', h: $('how').innerHTML }) };
    function boot() {
      try {
        R = new T.HJRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; pr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(pr); K.R = R;
        scene = K.scene = new T.Scene(); cam = K.camera = new T.PerspectiveCamera(o.fov || 32, 1, .1, 400); hemi = new T.HemisphereLight('#fff', '#999', 1); sun = K.sun = new T.DirectionalLight('#fff', 2); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; scene.add(hemi, sun, sun.target);
        spm = new T.InstancedMesh(new T.BoxGeometry(1, 1, .35), new T.MeshBasicMaterial({ toneMapped: false }), 160); spm.frustumCulled = false; spd.scale.setScalar(0); spd.updateMatrix(); for (var i = 0; i < 160; i++) { spm.setMatrixAt(i, spd.matrix); spm.setColorAt(i, spc.set('#fff')) } scene.add(spm);
        K.layout(); input(); addEventListener('resize', K.layout); o.init(); K.layout()
      } catch (e) { console.error(e); $('app').classList.add('no3d'); K.tell('이 기기에서는 3D 화면을 열 수 없어요', 'bad', 0); return }
      var last = 0; requestAnimationFrame(function lp(t) { requestAnimationFrame(lp); if (document.hidden) { last = t; return } var raw = Math.max(0, (t - last) / 1000); last = t; if (K.hold) return; if (raw < .5) lighten(raw); K.tick(Math.min(.1, raw) * K.fast) })
    }
    var f = document.fonts; (f && f.load ? Promise.race([Promise.all([f.load('700 40px P3T', '가1'), f.load('700 40px P3B', '가1')]), new Promise(function (r) { setTimeout(r, 2500) })]) : Promise.resolve()).then(boot, boot)
  };
  return K
})();
