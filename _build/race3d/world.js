/* 연산 자동차 경주 — 바닷가 경주로와 자동차(three.js). window.RW */
var RW = (function () {
  'use strict';
  var T = THREE, V = function (x, y, z) { return new T.Vector3(x, y, z) }, scene, cam, R, sun, cv, amb;
  var LANE = 4.7, HALF = 7.6, ST = 4;
  function rnd(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  /* 여러 모양을 색과 함께 하나로 */
  function bake(list) {
    var P = [], N = [], C = [], c = new T.Color();
    list.forEach(function (q) { var g = q[0].index ? q[0].toNonIndexed() : q[0].clone(); if (q[2]) g.applyMatrix4(q[2]); if (!g.attributes.normal) g.computeVertexNormals(); c.set(q[1]); var p = g.attributes.position.array, n = g.attributes.normal.array; for (var i = 0; i < p.length; i++) { P.push(p[i]); N.push(n[i]) } for (i = 0; i < p.length / 3; i++) C.push(c.r, c.g, c.b) });
    var o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); return o;
  }
  function M(x, y, z, rx, ry, rz, sx, sy, sz) { return new T.Matrix4().compose(V(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0)), V(sx || 1, sy || sx || 1, sz || sx || 1)) }
  var VC, VCD;

  /* ── 길 ── */
  var pt = [], LEN = 0, track;
  function build(len, tn) {   // len: 출발선 0부터 결승선까지. 앞뒤로 더 깖
    if (track) { scene.remove(track); track.traverse(function (o) { if (o.geometry && !o.userData.keep) o.geometry.dispose() }) }
    theme(tn || TN); track = new T.Group(); scene.add(track); pt = []; LEN = len; labels = [];
    var n = Math.ceil((len + 700) / ST), x = 0, z = 0, i, r = rnd(7), a = r() * 6, b = r() * 6;
    for (i = -40; i < n; i++) { var s = i * ST, k = Math.max(0, Math.min(1, (s - 30) / 160)); var th = k * (.62 * Math.sin(s / 170 + a) + .2 * Math.sin(s / 71 + b)), y = k * TH.hy * (2.6 * Math.sin(s / 150 + b) + 1.2 * Math.sin(s / 64 + a)) + 4.4; x += Math.sin(th) * ST; z -= Math.cos(th) * ST; pt.push([x, y, z, th]) }
    pt.off = 40;
    ribbons(); scenery(); props(); 
  }
  function at(s, lat) {
    var f = s / ST + pt.off, i = Math.max(0, Math.min(pt.length - 2, Math.floor(f))), t = f - i, p = pt[i], q = pt[i + 1], th = p[3] + (q[3] - p[3]) * t; lat = lat || 0;
    return { x: p[0] + (q[0] - p[0]) * t + Math.cos(th) * lat, y: p[1] + (q[1] - p[1]) * t, z: p[2] + (q[2] - p[2]) * t + Math.sin(th) * lat, th: th, pitch: Math.atan2(q[1] - p[1], ST) };
  }
  var TH = RTH.beach, TN = 'beach', SEC = TH.SEC;
  function ribbons() {
    var CH = 30, i, j, m = SEC.length, cc = SEC.map(function (q) { return new T.Color(q[2]) }), r = rnd(3);
    for (var c = 0; c < pt.length - 1; c += CH) {
      var e = Math.min(pt.length - 1, c + CH), P = [], C = [], I = [], RP = [], RU = [], RI = [], FP = [], FU = [], FI = [];
      for (i = c; i <= e; i++) {
        var p = pt[i], co = Math.cos(p[3]), si = Math.sin(p[3]), g = rnd(i * 77 + 5);
        for (j = 0; j < m; j++) { var q = SEC[j], h = q[3] === 2 ? p[1] + q[1] + Math.abs(q[0]) * .035 * (Math.sin(i * .23 + j * 1.7) + .6 * Math.sin(i * .61 + j)) : q[3] ? q[1] + (Math.abs(q[0]) > 30 && q[0] < 0 ? 2.4 * Math.sin(i * .21 + j) + 1.2 * Math.sin(i * .5 + j * 2) : .12 * Math.sin(i * .7 + j)) : p[1] + q[1], w = q[0] + (TN === 'beach' && j > 9 ? 2.6 * Math.sin(i * .16) : 0); P.push(p[0] + co * w, h, p[2] + si * w); var k = .93 + g() * .14; C.push(cc[j].r * k, cc[j].g * k, cc[j].b * k) }
        var v = i * ST / 16;
        RP.push(p[0] - co * HALF, p[1], p[2] - si * HALF, p[0] + co * HALF, p[1], p[2] + si * HALF); RU.push(0, v, 1, v);
        var f0 = 38.5 + 2.6 * Math.sin(i * .16); FP.push(p[0] + co * f0, .34, p[2] + si * f0, p[0] + co * (f0 + 9), .1, p[2] + si * (f0 + 9)); FU.push(0, i / 5, 1, i / 5);
      }
      var rows = e - c;
      for (i = 0; i < rows; i++) { for (j = 0; j < m - 1; j++) { var a = i * m + j, b = a + m; I.push(a, a + 1, b, a + 1, b + 1, b) } a = i * 2; RI.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
      var G = function (P, I, C, U) { var o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); if (C) o.setAttribute('color', new T.Float32BufferAttribute(C, 3)); if (U) o.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); o.setIndex(I); o.computeVertexNormals(); return o };
      var land = new T.Mesh(G(P, I, C), VCD); land.receiveShadow = true; track.add(land);
      var road = new T.Mesh(G(RP, RI, null, RU), MAT.road); road.receiveShadow = true; track.add(road);
      if (TN !== 'beach') continue; var fo = new T.Mesh(G(FP, RI, null, FU), MAT.foam); fo.renderOrder = 2; track.add(fo);
    }
  }
  var MAT = {};
  function canvas(w, h, f) { var c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t }
  function ROAD(sn) { return function (g, w, h) {
      var r = rnd(9); g.fillStyle = '#5B5F66'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 9000; i++) { var k = 70 + r() * 60 | 0; g.fillStyle = 'rgba(' + k + ',' + k + ',' + (k + 6) + ',.35)'; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2) }
      [w / 2 - LANE / 15.2 * w, w / 2, w / 2 + LANE / 15.2 * w].forEach(function (x) { [-20, 20].forEach(function (d) { var q = g.createLinearGradient(x + d - 12, 0, x + d + 12, 0); q.addColorStop(0, 'rgba(38,40,46,0)'); q.addColorStop(.5, 'rgba(38,40,46,.28)'); q.addColorStop(1, 'rgba(38,40,46,0)'); g.fillStyle = q; g.fillRect(x + d - 12, 0, 24, h) }) });
      g.fillStyle = '#F4F2EA'; [w / 2 - LANE / 15.2 * w / 2, w / 2 + LANE / 15.2 * w / 2].forEach(function (x) { g.fillRect(x - 3, 40, 6, 190); g.fillRect(x - 3, 296, 6, 190) });
      g.fillRect(20, 0, 6, h); g.fillRect(w - 26, 0, 6, h);
      for (i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#F6F4EE' : '#D8402F'; g.fillRect(0, i * 64, 16, 64); g.fillRect(w - 16, i * 64, 16, 64) }
      if (sn) for (i = 0; i < 260; i++) { var e = Math.pow(r(), 2.2) * w * .13, x = r() < .5 ? 20 + e : w - 20 - e, y = r() * h; g.fillStyle = 'rgba(246,250,255,' + (.12 + r() * .4) + ')'; [y - h, y, y + h].forEach(function (y) { g.beginPath(); g.ellipse(x, y, 4 + r() * 13, 8 + r() * 34, 0, 0, 7); g.fill() }) }
    } }
  function roadTex(sn) {
    return canvas(512, 512, ROAD(sn));
  }
  function mats() {
    VC = new T.MeshLambertMaterial({ vertexColors: true }); VCD = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
    [0, 1].forEach(function (k) { var t = roadTex(k); t.wrapT = T.RepeatWrapping; MAT['rt' + k] = t }); MAT.road = new T.MeshStandardMaterial({ map: MAT.rt0, roughness: .86, side: T.DoubleSide });
    var ft = canvas(128, 256, function (g, w, h) { var r = rnd(4); for (var i = 0; i < 90; i++) { var x = Math.pow(r(), 1.7) * w * .8, y = r() * h; g.fillStyle = 'rgba(255,255,255,' + (.15 + r() * .5) * (1 - x / w) + ')'; [y - h, y, y + h].forEach(function (y) { g.beginPath(); g.ellipse(x, y, 3 + r() * 11, 8 + r() * 26, 0, 0, 7); g.fill() }) } }); ft.wrapT = T.RepeatWrapping;
    MAT.foam = new T.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, side: T.DoubleSide });
    MAT.bulb = new T.MeshBasicMaterial({ color: '#FFF0C8', toneMapped: false }); MAT.dots = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    var gl = canvas(128, 128, function (g, w) { var q = g.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2); q.addColorStop(0, 'rgba(255,190,104,.55)'); q.addColorStop(.45, 'rgba(255,170,84,.2)'); q.addColorStop(1, 'rgba(255,160,70,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w) }); MAT.pool = new T.MeshBasicMaterial({ map: gl, transparent: true, depthWrite: false, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, fog: false });
    var win = function (em) { return canvas(512, 512, function (g, w, h) { var r = rnd(8), x, y; g.fillStyle = em ? '#000' : '#5A6290'; g.fillRect(0, 0, w, h); for (y = 0; y < 16; y++) for (x = 0; x < 16; x++) { var on = r() < .36, c = ['#FFD98A', '#FFE9B8', '#FFC46A', '#BFE3FF'][r() * 4 | 0]; g.fillStyle = on ? c : em ? '#05060C' : '#2A3058'; g.globalAlpha = on && em ? .45 + r() * .5 : 1; g.fillRect(x * 32 + 8, y * 32 + 7, 16, 19); g.globalAlpha = 1 } }) }; var wa = win(0), wb = win(1); [wa, wb].forEach(function (t) { t.wrapS = t.wrapT = T.RepeatWrapping }); MAT.bld = new T.MeshLambertMaterial({ map: wa, emissive: '#ffffff', emissiveMap: wb, emissiveIntensity: .95 });
    MAT.snow = new T.MeshLambertMaterial({ color: '#D3E0EE' });
    MAT.sea = new T.MeshStandardMaterial({ color: '#1E93B4', roughness: .22, metalness: .1 });
    var wn = canvas(256, 256, function (g, w, h) { var d = g.createImageData(w, h), x, y, f = function (x, y) { var t = Math.PI * 2 / w; return Math.sin(x * 3 * t + Math.sin(y * 2 * t) * 2) + Math.sin(y * 5 * t + Math.sin(x * 4 * t) * 1.6) + .6 * Math.sin((x * 7 + y * 6) * t) }; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { var a = f(x + 1, y) - f(x - 1, y), b = f(x, y + 1) - f(x, y - 1), i = (y * w + x) * 4; d.data[i] = 128 + a * 150; d.data[i + 1] = 128 + b * 150; d.data[i + 2] = 235; d.data[i + 3] = 255 } g.putImageData(d, 0, 0) }); wn.colorSpace = ''; wn.wrapS = wn.wrapT = T.RepeatWrapping; wn.repeat.set(130, 130); MAT.sea.normalMap = wn; MAT.sea.normalScale = new T.Vector2(.5, .5);
  }
  /* ── 꾸밈 ── */
  var GEO = {};
  function geos() {
    var cyl = function (a, b, h, n) { return new T.CylinderGeometry(a, b, h, n || 7) }, L = [], i, r = rnd(12);
    // 야자수
    var px = 0, py = 0; for (i = 0; i < 6; i++) { var t = .05 + i * .035; L.push([cyl(.2 - i * .013, .24 - i * .013, 1.25, 7), i % 2 ? '#A07C52' : '#8E6C46', M(px, py + .55, 0, 0, 0, -t)]); px += Math.sin(t) * 1.12; py += Math.cos(t) * 1.12 }
    for (i = 0; i < 9; i++) { var g = new T.PlaneGeometry(1.05, 3.5, 2, 6); g.translate(0, 1.75, 0); var p = g.attributes.position; for (var j = 0; j < p.count; j++) { var y = p.getY(j) / 3.5, x = p.getX(j); p.setX(j, x * Math.sin(Math.PI * Math.min(1, y * .93 + .1)) * (1 - y * .35)); p.setZ(j, -Math.abs(x) * .55 - y * y * 2.5 * (i % 2 ? 1 : .62)); p.setY(j, y * 3.1) } g.computeVertexNormals(); L.push([g, ['#3F8F45', '#54A54C', '#2F7D40'][i % 3], new T.Matrix4().multiplyMatrices(M(px, py + .1, 0, 0, i / 9 * 6.283, 0), M(0, 0, 0, 1.15 + (i % 2) * .22, 0, 0))]) }
    for (i = 0; i < 3; i++) L.push([new T.SphereGeometry(.2, 7, 6), '#7A5030', M(px + Math.cos(i * 2.1) * .25, py - .15, Math.sin(i * 2.1) * .25)]);
    GEO.palm = bake(L);
    // 파라솔과 돗자리
    var U = [], cs = ['#E2483D', '#FFF6E6']; for (i = 0; i < 8; i++) { var cg = new T.ConeGeometry(1.9, .8, 2, 1, true, i * Math.PI / 4, Math.PI / 4); U.push([cg, cs[i % 2], M(0, 2.55, 0)]) } U.push([cyl(.05, .05, 2.7), '#F4EFE4', M(0, 1.35, 0)], [new T.BoxGeometry(1.3, .06, 2.5), '#3E86C8', M(1.5, .06, 0)], [new T.SphereGeometry(.34, 12, 9), '#F6B53A', M(-1.3, .34, .9)]);
    GEO.para = bake(U); GEO.para2 = bake(U.map(function (q) { return [q[0], q[1] === '#E2483D' ? '#1F8FA8' : q[1] === '#3E86C8' ? '#E88A3C' : q[1], q[2]] }));
    GEO.bush = bake([[new T.IcosahedronGeometry(1, 1), '#5E9A48', M(0, .55, 0, 0, 0, 0, 1.2, .85, 1.1)], [new T.IcosahedronGeometry(.7, 1), '#75B157', M(.95, .4, .3)], [new T.IcosahedronGeometry(.62, 1), '#4F8A41', M(-.9, .36, -.2)]]);
    GEO.rock = bake([[new T.DodecahedronGeometry(1, 0), '#A79C8B', M(0, .4, 0, .4, .3, 0, 1.3, .8, 1)], [new T.DodecahedronGeometry(.6, 0), '#8F8577', M(1.2, .25, .4, .2, 1, 0)]]);
    var H = function (w, c, rf) { var tri = new T.Shape(); tri.moveTo(-w / 2 - .5, 0); tri.lineTo(w / 2 + .5, 0); tri.lineTo(0, 2.6); var o = [[new T.BoxGeometry(w, 4.4, 6), c, M(0, 2.2, 0)], [new T.ExtrudeGeometry(tri, { depth: 7, bevelEnabled: false }), rf, M(0, 4.4, -3.5)], [new T.BoxGeometry(1.2, 2.3, .15), '#6B4A33', M(-w / 4, 1.15, 3.03)]]; [[w / 4, 1.8], [-w / 4, 3.45], [w / 4, 3.45]].forEach(function (q) { o.push([new T.BoxGeometry(1.35, 1.15, .1), '#FFFFFF', M(q[0], q[1], 3.02)], [new T.BoxGeometry(1.08, .88, .14), '#5E8FA8', M(q[0], q[1], 3.03)]) }); return bake(o) };
    GEO.h1 = H(6, '#FBE9D2', '#C8563C'); GEO.h2 = H(7, '#DCEBF0', '#3D6C8E'); GEO.h3 = H(5.4, '#F7D9A0', '#7C5240');
    GEO.boat = bake([[(function () { var s = new T.Shape(); s.moveTo(-3, 1); s.lineTo(3.6, 1.15); s.quadraticCurveTo(2.6, -.1, 1.6, -.2); s.lineTo(-2.4, -.2); s.closePath(); return new T.ExtrudeGeometry(s, { depth: 1.7, bevelEnabled: true, bevelSize: .15, bevelThickness: .2, bevelSegments: 1 }) })(), '#FFFFFF', M(0, 0, -.85)], [cyl(.07, .09, 7.4), '#8A6A48', M(.2, 4.4, 0)], [(function () { var s = new T.Shape(); s.moveTo(0, 0); s.lineTo(-3, .1); s.quadraticCurveTo(-1.3, 3, 0, 6); return new T.ShapeGeometry(s, 6) })(), '#F25C44', M(.1, 1.7, 0)], [(function () { var s = new T.Shape(); s.moveTo(0, 0); s.lineTo(2.7, .1); s.quadraticCurveTo(1, 2.4, 0, 5); return new T.ShapeGeometry(s, 6) })(), '#FFF4DC', M(.35, 1.8, 0)]]);
    GEO.rail = bake([[new T.BoxGeometry(.16, .75, .16), '#D9D4C6', M(0, .37, 0)], [new T.BoxGeometry(.1, .28, ST + .05), '#F4F1E8', M(0, .62, 0)]]);
    // 눈 산: 눈 쌓인 전나무·바위·산장·눈사람
    var PN2 = [[cyl(.2, .27, 1.3), '#6B4C36', M(0, .6, 0)]]; [[2.1, 2.5, 2.1], [1.65, 2.2, 3.6], [1.15, 1.9, 5]].forEach(function (q, i) { PN2.push([new T.ConeGeometry(q[0], q[1], 9), ['#2C6152', '#33705C', '#3B7D66'][i], M(0, q[2], 0)], [new T.ConeGeometry(q[0] * .74, q[1] * .66, 9), '#F6FAFF', M(0, q[2] + q[1] * .2, 0)]) }); GEO.pine = bake(PN2);
    GEO.srock = bake([[new T.DodecahedronGeometry(1, 0), '#7F8896', M(0, .4, 0, .4, .3, 0, 1.3, .8, 1)], [new T.SphereGeometry(1, 9, 6), '#F6FAFF', M(0, .85, 0, 0, 0, 0, 1.15, .42, .9)]]);
    GEO.snowman = bake([[new T.SphereGeometry(.85, 16, 12), '#FBFDFF', M(0, .75, 0)], [new T.SphereGeometry(.58, 16, 12), '#FBFDFF', M(0, 1.85, 0)], [cyl(.36, .36, .5, 14), '#2B3140', M(0, 2.62, 0)], [cyl(.56, .56, .07, 14), '#2B3140', M(0, 2.38, 0)], [new T.TorusGeometry(.47, .11, 7, 16), '#D8402F', M(0, 1.42, 0, 1.57, 0, 0)], [new T.ConeGeometry(.08, .5, 7), '#F08A2C', M(0, 1.85, .75, 1.57, 0, 0)], [new T.SphereGeometry(.07, 6, 5), '#222', M(-.2, 2, .53)], [new T.SphereGeometry(.07, 6, 5), '#222', M(.2, 2, .53)]]);
    var CB = function (c) { var tri = new T.Shape(); tri.moveTo(-3.9, 0); tri.lineTo(3.9, 0); tri.lineTo(0, 3.5); var tr2 = new T.Shape(); tr2.moveTo(-4.3, 0); tr2.lineTo(-3.7, 0); tr2.lineTo(0, 3.3); tr2.lineTo(3.7, 0); tr2.lineTo(4.3, 0); tr2.lineTo(0, 4.05); var o = [[new T.BoxGeometry(6.6, 3.2, 6), c, M(0, 1.6, 0)], [new T.ExtrudeGeometry(tri, { depth: 6, bevelEnabled: false }), c, M(0, 3.1, -3)], [new T.ExtrudeGeometry(tr2, { depth: 7.4, bevelEnabled: false }), '#F8FBFF', M(0, 3.1, -3.7)], [new T.BoxGeometry(1.2, 2.2, .15), '#4A3022', M(0, 1.1, 3.03)], [new T.BoxGeometry(.9, 2.2, .9), '#8B6A5A', M(2, 5.6, -1)], [new T.BoxGeometry(1.05, .3, 1.05), '#F8FBFF', M(2, 6.8, -1)]]; [-2.1, 2.1].forEach(function (x) { o.push([new T.BoxGeometry(1.35, 1.2, .1), '#F3E9DA', M(x, 1.8, 3.03)], [new T.BoxGeometry(1.05, .9, .14), '#FFC95E', M(x, 1.8, 3.04)]) }); for (var y = .5; y < 3; y += .5) o.push([new T.BoxGeometry(6.66, .06, 6.06), '#5B3B28', M(0, y, 0)]); return bake(o) }; GEO.cabin = CB('#8A5A3B'); GEO.cabin2 = CB('#A56E46');
    // 밤 도시: 가로등·전구 나무·건물
    GEO.lamp = bake([[cyl(.09, .13, 7, 8), '#7A81A4', M(0, 3.5, 0)], [new T.BoxGeometry(2.3, .12, .16), '#7A81A4', M(1.1, 6.95, 0)], [cyl(.3, .36, .5, 8), '#5E6488', M(0, .25, 0)]]); GEO.bulb = new T.BoxGeometry(1.1, .12, .34); GEO.bulb.translate(1.8, 6.86, 0);
    GEO.pool = new T.PlaneGeometry(1, 1); GEO.pool.rotateX(-Math.PI / 2); GEO.ctree = bake([[cyl(.13, .17, 1.9), '#5B4A58', M(0, .95, 0)], [new T.IcosahedronGeometry(1.35, 1), '#2F5A5E', M(0, 2.7, 0)], [new T.IcosahedronGeometry(.95, 1), '#386A68', M(.5, 3.5, .2)]]);
    var dots = []; for (i = 0; i < 16; i++) { var an = i * 2.4, hh = -.8 + i / 15 * 1.9, rr = Math.sqrt(Math.max(.1, 1.5 - hh * hh * .7)); dots.push([new T.SphereGeometry(.085, 5, 4), ['#FFD97A', '#FF9E7A', '#9BE0FF'][i % 3], M(Math.cos(an) * rr * 1.12, 2.8 + hh, Math.sin(an) * rr * 1.12)]) } GEO.lights = bake(dots);
    [[9, 17, 9], [11, 26, 10], [8, 34, 8], [13, 13, 10], [10, 44, 10]].forEach(function (q, i) { var g = new T.BoxGeometry(q[0], q[1], q[2]), u = g.attributes.uv, n = g.attributes.normal; for (var j = 0; j < u.count; j++) { if (Math.abs(n.getY(j)) > .5) u.setXY(j, .002, .002); else u.setXY(j, (u.getX(j) * Math.round((Math.abs(n.getX(j)) > .5 ? q[2] : q[0]) / 1.7) + i * 3) / 16, (u.getY(j) * Math.round(q[1] / 2.1) + i * 5) / 16) } g.translate(0, q[1] / 2, 0); GEO['b' + i] = g });
    GEO.flag = bake([[cyl(.05, .06, 5), '#EDE9DF', M(0, 2.5, 0)]]);
  }
  function inst(geo, mat, ms, cast) { if (!ms.length) return; var o = new T.InstancedMesh(geo, mat, ms.length); ms.forEach(function (m, i) { o.setMatrixAt(i, m) }); o.castShadow = !!cast; o.userData.keep = 1; o.frustumCulled = false; track.add(o); return o }
  /* 멀리 있는 것은 그리지 않도록 구간마다 나눔 */
  function scatter(geo, mat, ms, cast) { var CH = {}; ms.forEach(function (q) { var k = Math.floor(q[0] / 240); (CH[k] = CH[k] || []).push(q[1]) }); Object.keys(CH).forEach(function (k) { var o = inst(geo, mat, CH[k], cast); o.frustumCulled = true; o.computeBoundingSphere() }) }
  function scenery() { if (TN === 'snow') return sceSnow(); if (TN === 'city') return sceCity(); sceBeach() }
  function putter(A) { return function (k, s, lat, y, ry, sc) { var p = at(s, lat); (A[k] = A[k] || []).push([s, M(p.x, p.y + y, p.z, 0, ry - p.th, 0, sc)]) } }
  function hAt(lat) { for (var i = 0; i < SEC.length - 1; i++) if (lat <= SEC[i + 1][0]) { var a = SEC[i], b = SEC[i + 1]; return a[1] + (b[1] - a[1]) * (lat - a[0]) / (b[0] - a[0]) } return 0 }
  function sceSnow() {
    var r = rnd(33), A = {}, put = putter(A), s, end = LEN + 560;
    for (s = -130; s < end; s += 6.5) { if (r() < .85) { var l = -11.5 - r() * 9; put('pine', s + r() * 5, l, hAt(l) - .3, r() * 6, .75 + r() * .6) } if (r() < .7) { l = -24 - r() * 60; put('pine', s, l, hAt(l) - 1.2, r() * 6, 1 + r() * .9) } if (r() < .6) { l = 11.5 + r() * 8; put('pine', s + r() * 5, l, hAt(l) - .3, r() * 6, .7 + r() * .5) } if (r() < .75) { l = 26 + r() * 70; put('pine', s, l, hAt(l) - 1.6, r() * 6, 1 + r() * .8) } }
    for (s = -120; s < end; s += 19) { if (r() < .6) { l = (r() < .5 ? -1 : 1) * (11 + r() * 5); put('srock', s, l, .1, r() * 6, .6 + r() * .8) } if (r() < .2) put('snowman', s + 6, r() < .5 ? -11.2 : 11.2, .15, r() < .5 ? 0 : .5, 1) }
    for (s = -45; s < end; s += 47) if (r() < .8) { l = -20 - r() * 5; put(r() < .5 ? 'cabin' : 'cabin2', s + r() * 14, l, hAt(l) - .9, Math.PI / 2 + (r() - .5) * .5, 1.05 + r() * .2) }
    for (s = -132; s < end; s += ST) { put('rail', s, -HALF - .9, 0, 0, 1); put('rail', s, HALF + .9, 0, 0, 1) }
    Object.keys(A).forEach(function (k) { scatter(GEO[k], VC, A[k], k !== 'rail') });
  }
  function sceCity() {
    var r = rnd(44), A = {}, put = putter(A), s, end = LEN + 560, l, pool = [], k;
    for (s = -130; s < end; s += 12.5) { k = r() * 5 | 0; put('b' + k, s, -23 - r() * 3, 0, 0, 1); if (r() < .8) put('b' + [1, 2, 4][r() * 3 | 0], s + 5, -40 - r() * 8, 0, 0, 1.15 + r() * .35) }
    for (s = -120; s < end; s += 34) { [-1, 1].forEach(function (d) { put('lamp', s + (d > 0 ? 17 : 0), d * (HALF + 1.7), .1, d > 0 ? Math.PI : 0, 1); put('bulb', s + (d > 0 ? 17 : 0), d * (HALF + 1.7), .1, d > 0 ? Math.PI : 0, 1); var p = at(s + (d > 0 ? 17 : 0), d * (HALF - 1.4)); pool.push([s, M(p.x, p.y + .05, p.z, p.pitch, -p.th, 0, 17, 1, 20)]) }) }
    for (s = -114; s < end; s += 17) { put('ctree', s, -11.6, .15, r() * 6, .9 + r() * .3); put('lights', s, -11.6, .15, 0, 1); if (r() < .8) { l = s + 9; put('ctree', l, 13.6, .15, r() * 6, .8 + r() * .3); put('lights', l, 13.6, .15, 0, .95) } }
    for (s = -132; s < end; s += ST) { put('rail', s, -HALF - .9, .05, 0, 1); put('rail', s, HALF + .9, .05, 0, 1); put('rail', s, 18.9, .2, 0, 1) }
    Object.keys(A).forEach(function (k) { scatter(GEO[k], /^b\d/.test(k) ? MAT.bld : /bulb/.test(k) ? MAT.bulb : /lights/.test(k) ? MAT.dots : VC, A[k], /lamp|ctree/.test(k)) }); scatter(GEO.pool, MAT.pool, pool);
  }
  function sceBeach() {
    var r = rnd(21), A = { palm: [], para: [], para2: [], bush: [], rock: [], h1: [], h2: [], h3: [], rail: [] }, s, end = LEN + 560;
    var put = function (k, s, lat, y, ry, sc) { var p = at(s, lat); A[k].push([s, M(p.x, y === null ? p.y : y, p.z, 0, ry - p.th, 0, sc)]) };
    for (s = -130; s < end; s += 13) { if (r() < .78) put('palm', s + r() * 5, 10.6 + r() * 1.6, null, r() * 6, .95 + r() * .4); if (r() < .45) put('palm', s + r() * 9, -11 - r() * 3, null, r() * 6, .9 + r() * .4) }
    for (s = -120; s < end; s += 17) { if (r() < .7) put(r() < .5 ? 'para' : 'para2', s + r() * 6, 22 + r() * 9, 1.15, r() * 6, 1 + r() * .15); if (r() < .4) put('rock', s, 33 + r() * 5, .3, r() * 6, .7 + r()) }
    for (s = -120; s < end; s += 9) { put('bush', s + r() * 4, -13 - r() * 8, null, r() * 6, .7 + r() * .7); if (r() < .3) put('bush', s, 11.6 + r() * 2, null, r() * 6, .5 + r() * .3) }
    for (s = -60; s < end; s += 21) if (r() < .62) put(['h1', 'h2', 'h3'][r() * 3 | 0], s + r() * 6, -25.5 - r() * 4, null, Math.PI / 2 + (r() - .5) * .5, 1 + r() * .25);
    for (s = -132; s < end; s += ST) { put('rail', s, -HALF - .9, null, 0, 1); put('rail', s, HALF + .9, null, 0, 1) }
    Object.keys(A).forEach(function (k) { scatter(GEO[k], k === 'palm' ? VCD : /para/.test(k) ? VCD : VC, A[k], !/rail/.test(k)) });
  }
  var sky, sea, hills, peaks, skyline, flakes, cmat, boats = [], clouds = [], ENV = {};
  function theme(n) {
    TN = RTH[n] ? n : 'beach'; TH = RTH[TN]; SEC = TH.SEC; var u = sky.material.uniforms; u.ca.value.set(TH.sky[0]); u.cb.value.set(TH.sky[1]); u.cc.value.set(TH.sky[2]); ['ca', 'cb', 'cc', 'glow'].forEach(function (k, i) { if (i === 3) u.glow.value.set(TH.glow); u[k].value.convertLinearToSRGB() }); u.gk.value = TH.gk; u.night.value = TH.night ? 1 : 0; u.sd.value.set(TH.night ? .3 : TH.sd[0], TH.night ? .36 : TH.sd[1], TH.night ? -.86 : TH.sd[2]);
    scene.fog.color.set(TH.fog[0]); scene.fog.near = TH.fog[1]; scene.fog.far = lv > 2 ? Math.min(420, TH.fog[2]) : TH.fog[2]; amb.color.set(TH.amb[0]); amb.groundColor.set(TH.amb[1]); amb.intensity = TH.amb[2]; sun.color.set(TH.sun[0]); sun.intensity = TH.sun[1]; R.toneMappingExposure = TH.exp;
    MAT.road.map = MAT['rt' + TH.road[1]]; MAT.road.color.set(TH.road[0]); MAT.sea.color.set(TH.night ? '#1B2A66' : '#1E93B4'); sea.material = TN === 'snow' ? MAT.snow : MAT.sea; sea.userData.y = TN === 'snow' ? -30 : 0;
    hills.visible = TN === 'beach'; peaks.visible = TN === 'snow'; skyline.visible = TN === 'city'; flakes.visible = !!TH.flake; clouds.forEach(function (c) { c.visible = !TH.night }); if (TH.cloud) cmat.emissive.set(TH.cloud); boats.forEach(function (b) { b.visible = TN === 'beach' });
    if (!ENV[TN]) { var es = new T.Scene(); es.add(sky.clone()); var gr = new T.Mesh(new T.PlaneGeometry(3000, 3000), new T.MeshBasicMaterial({ color: TH.night ? '#20264a' : TN === 'snow' ? '#c9d3df' : '#8d8a80' })); gr.rotation.x = -Math.PI / 2; gr.position.y = -4; es.add(gr); var pg = new T.PMREMGenerator(R); ENV[TN] = pg.fromScene(es, .02, 1, 1600).texture; pg.dispose() }
    envT = MAT.sea.envMap = ENV[TN]; scene.traverse(function (o) { if (o.userData.mats) { o.userData.mats.forEach(function (m) { if (m.envMap) m.envMap = envT }); o.userData.beam.visible = !!TH.night } });
  }
  function far() {
    sky = new T.Mesh(new T.SphereGeometry(1500, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', uniforms: { ca: { value: new T.Color() }, cb: { value: new T.Color() }, cc: { value: new T.Color() }, glow: { value: new T.Color() }, sd: { value: V(1, 1, 1) }, gk: { value: 1 }, night: { value: 0 } }, fragmentShader: 'uniform vec3 ca,cb,cc,glow,sd;uniform float gk,night;varying vec3 p;void main(){vec3 d=normalize(p);float h=clamp(d.y,0.,1.);vec3 c=mix(ca,cb,smoothstep(0.,.32,h));c=mix(c,cc,smoothstep(.25,.9,h));float s=max(dot(d,normalize(sd)),0.);c+=glow*gk*(pow(s,900.)*1.4+pow(s,18.)*.18);if(night>.5){c+=vec3(1.,.97,.86)*smoothstep(.99885,.9991,s);vec3 g=floor(d*170.);float n=fract(sin(dot(g,vec3(12.98,78.2,37.7)))*43758.5);c+=vec3(.85,.9,1.)*step(.9965,n)*smoothstep(.06,.3,h)*(.4+.6*fract(n*913.));}gl_FragColor=vec4(c,1.);}' })); sky.frustumCulled = false; scene.add(sky);
    sea = new T.Mesh(new T.PlaneGeometry(3000, 3000), MAT.sea); sea.rotation.x = -Math.PI / 2; scene.add(sea);
    var L = [], r = rnd(5), i; for (i = 0; i < 26; i++) { var a = 2.2 + i / 25 * 2.75, d = 560 + r() * 260, h = 60 + r() * 95; L.push([new T.ConeGeometry(h * (1.3 + r() * .6), h, 7, 1), ['#7FA88A', '#8DB39A', '#6E9A86'][i % 3], M(Math.sin(a + Math.PI) * -d, h / 2 - 12, Math.cos(a + Math.PI) * -d, 0, r() * 6, 0)]) }
    hills = new T.Mesh(bake(L), new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })); hills.frustumCulled = false; scene.add(hills);
    // 눈 산(눈 덮인 봉우리)과 밤 도시(먼 건물)
    L = []; for (i = 0; i < 30; i++) { a = i / 30 * 6.283; d = 520 + r() * 230; h = 120 + r() * 170; var bw = h * (.85 + r() * .4), rx = r() * 6, X = Math.sin(a) * d, Z = Math.cos(a) * d; L.push([new T.ConeGeometry(bw, h, 7, 1), i % 2 ? '#8FA6C0' : '#9DB2CA', M(X, h / 2 - 42, Z, 0, rx, 0)], [new T.ConeGeometry(bw * .56, h * .54, 7, 1), '#F7FAFF', M(X, h - h * .26 - 41, Z, 0, rx, 0)]) } peaks = new T.Mesh(bake(L), hills.material); peaks.frustumCulled = false; scene.add(peaks);
    L = []; for (i = 0; i < 90; i++) { a = i / 90 * 6.283; d = 400 + r() * 110; h = 34 + r() * r() * 150; bw = 16 + r() * 20; L.push([new T.BoxGeometry(bw, h, bw), ['#2B3468', '#323B74', '#262E5E'][i % 3], M(Math.sin(a) * d, h / 2 - 4, Math.cos(a) * d, 0, a, 0)]); for (var q = 0; q < 11; q++) { L.push([new T.BoxGeometry(bw * .13, 1.7, .5), q % 4 ? '#E8B968' : '#8FB6E8', M(Math.sin(a) * d - Math.sin(a) * (bw / 2 + .2) + Math.cos(a) * (r() - .5) * bw * .8, r() * h * .9, Math.cos(a) * d - Math.cos(a) * (bw / 2 + .2) - Math.sin(a) * (r() - .5) * bw * .8, 0, a, 0)]) } } skyline = new T.Mesh(bake(L), new T.MeshBasicMaterial({ vertexColors: true, fog: false })); skyline.frustumCulled = false; scene.add(skyline);
    var fg = new T.BufferGeometry(), fa = new Float32Array(1500); for (i = 0; i < 1500; i++) fa[i] = r() * 60; fg.setAttribute('position', new T.BufferAttribute(fa, 3)); flakes = new T.Points(fg, new T.PointsMaterial({ color: '#fff', size: .17, transparent: true, opacity: .9, map: canvas(32, 32, function (g) { var q = g.createRadialGradient(16, 16, 1, 16, 16, 15); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 32, 32) }), depthWrite: false })); flakes.frustumCulled = false; scene.add(flakes);
    var cg = bake([[new T.SphereGeometry(1, 12, 9), '#fff', M(0, 0, 0, 0, 0, 0, 1.5, 1, 1)], [new T.SphereGeometry(.8, 12, 9), '#fff', M(1.4, -.15, .1)], [new T.SphereGeometry(.7, 12, 9), '#fff', M(-1.4, -.2, 0)], [new T.SphereGeometry(.6, 10, 8), '#fff', M(.5, .5, .2)]]), cm = cmat = new T.MeshLambertMaterial({ color: '#fff', emissive: '#C9DCE8', emissiveIntensity: .55, fog: false });
    for (i = 0; i < 9; i++) { var c = new T.Mesh(cg, cm), w = 26 + r() * 22; c.scale.set(w, w * .42, w * .6); c.userData.o = V(Math.sin(i / 9 * 6.28 + r()) * 700, 150 + r() * 120, Math.cos(i / 9 * 6.28 + r()) * 700); clouds.push(c); scene.add(c) }
    for (i = 0; i < 6; i++) { var b = new T.Mesh(GEO.boat, VCD); b.userData.o = [70 + r() * 140, 60 + i * 55, r()]; boats.push(b); scene.add(b) }
  }
  /* ── 문·출발·결승 ── */
  var labels = [], gates = [], gmat;
  function partsDraw(g, w, h, parts, col, big) {
    g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; var x = parts[0];
    if (typeof x === 'string') { if (/^[<=>]$/.test(x)) { g.font = '600 220px RaceText, sans-serif'; g.fillText(x, w / 2, h / 2 + 4); return } var fs = big || 150; g.font = '400 ' + fs + 'px RaceNum'; var tw = g.measureText(x).width; if (tw > w * .86) { fs *= w * .86 / tw; g.font = '400 ' + fs + 'px RaceNum' } g.fillText(x, w / 2, h / 2 + fs * .04); return }
    var f = 92, ww = 0; g.font = '400 ' + f + 'px RaceNum'; var fw = Math.max(g.measureText(x.n).width, g.measureText(x.d).width) + 18; if (x.w) { g.font = '400 140px RaceNum'; ww = g.measureText(x.w).width + 16 } var x0 = (w - ww - fw) / 2;
    if (x.w) { g.textAlign = 'left'; g.fillText(x.w, x0, h / 2 + 5); g.textAlign = 'center'; g.font = '400 ' + f + 'px RaceNum' } var cx = x0 + ww + fw / 2; g.fillText(x.n, cx, h / 2 - 50); g.fillText(x.d, cx, h / 2 + 54); g.fillRect(cx - fw / 2, h / 2 - 4, fw, 8);
  }
  var BLU = '#173B66', CO = [BLU, BLU, BLU];
  function signTex(parts, bg, fg) { return canvas(400, 256, function (g, w, h) { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 8; g.strokeRect(12, 12, w - 24, h - 24); partsDraw(g, w, h, parts, fg) }) }
  function gate(s, opts) {
    var o = new T.Group(), p = at(s, 0); o.position.set(p.x, p.y, p.z); o.rotation.y = -p.th; var fr = [], j;
    for (j = -1; j <= 2; j++) { var x = (j - .5) * LANE; fr.push([new T.CylinderGeometry(.17, .2, 7.6, 10), '#F4F1E8', M(x, 3.8, 0)], [new T.CylinderGeometry(.24, .24, 1.1, 10), '#E2483D', M(x, .55, 0)], [new T.SphereGeometry(.3, 10, 8), '#F6B53A', M(x, 7.75, 0)]) }
    fr.push([new T.BoxGeometry(LANE * 3 + .4, .3, .34), '#F4F1E8', M(0, 7.5, 0)], [new T.BoxGeometry(LANE * 3 + .4, .22, .3), '#F4F1E8', M(0, 4.45, 0)]); var m = new T.Mesh(bake(fr), VC); m.castShadow = true; o.add(m); o.userData.sg = [];
    opts.forEach(function (q, k) { var t = signTex(q, BLU, '#fff'), b = new T.Mesh(new T.BoxGeometry(LANE - .5, 2.72, .16), [gmat, gmat, gmat, gmat, new T.MeshBasicMaterial({ map: t, toneMapped: false }), gmat]); b.position.set((k - 1) * LANE, 5.98, 0); o.add(b); o.userData.sg.push({ m: b, q: q }) });
    track.add(o); return o;
  }
  function gateShow(o, ok, my) { o.userData.sg.forEach(function (g, k) { var mt = g.m.material[4]; mt.map.dispose(); mt.map = signTex(g.q, k === ok ? '#1E8A4C' : k === my ? '#8A8F98' : '#AEB4BD', '#fff'); mt.needsUpdate = true }) }
  function arch(s, tx, c1) {
    var o = new T.Group(), p = at(s, 0); o.position.set(p.x, p.y, p.z); o.rotation.y = -p.th; var x = HALF + .9, m = new T.Mesh(bake([[new T.BoxGeometry(.9, 8.6, .9), c1, M(-x, 4.3, 0)], [new T.BoxGeometry(.9, 8.6, .9), c1, M(x, 4.3, 0)], [new T.BoxGeometry(1.5, .5, 1.5), '#F4F1E8', M(-x, .25, 0)], [new T.BoxGeometry(1.5, .5, 1.5), '#F4F1E8', M(x, .25, 0)]]), VC); m.castShadow = true; o.add(m);
    var t = canvas(1024, 160, function (g, w, h) { g.fillStyle = c1; g.fillRect(0, 0, w, h); for (var i = 0; i < 6; i++) for (var j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#fff' : '#20242C'; g.fillRect(i * 40, j * 40, 40, 40); g.fillRect(w - 240 + i * 40, j * 40, 40, 40) } g.fillStyle = '#fff'; g.font = '400 108px RaceNum'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tx, w / 2, h / 2 + 6) });
    var b = new T.Mesh(new T.BoxGeometry(x * 2 + .9, 2.7, .7), [gmat, gmat, gmat, gmat, new T.MeshBasicMaterial({ map: t, toneMapped: false }), gmat]); b.position.y = 7.9; b.castShadow = true; o.add(b);
    var l = new T.Mesh(new T.PlaneGeometry(HALF * 2 - 1, 2), new T.MeshBasicMaterial({ map: canvas(448, 64, function (g) { for (var i = 0; i < 28; i++) for (var j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#F6F4EE' : '#24272E'; g.fillRect(i * 16, j * 16, 16, 16) } }), polygonOffset: true, polygonOffsetFactor: -2 })); l.rotation.x = -Math.PI / 2; l.position.y = .03; o.add(l); track.add(o); return o;
  }
  function props() { arch(3.4, '출발', '#C8362B'); arch(LEN, '결승', '#173B66') }

  /* ── 자동차 ── */
  var envT;
  function ext(pts, w, bev) { var s = new T.Shape(); pts.forEach(function (p, i) { if (!i) s.moveTo(p[0], p[1]); else if (p.length === 4) s.quadraticCurveTo(p[0], p[1], p[2], p[3]); else s.lineTo(p[0], p[1]) }); var g = new T.ExtrudeGeometry(s, { depth: w - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelSegments: 4, curveSegments: 10 }); g.translate(0, 0, -(w - bev * 2) / 2); g.rotateY(Math.PI / 2); return g }   // 옆모습 x+ = 뒤쪽이 아니라 앞(−z)이 되도록 돌림
  var RIM;
  function car(kind, col) {
    var g = new T.Group(), body = new T.Group(); g.add(body);
    var paint = new T.MeshStandardMaterial({ color: col, metalness: .25, roughness: .28, envMap: envT, envMapIntensity: .42 }), glass = new T.MeshStandardMaterial({ color: '#16222E', metalness: .5, roughness: .1, envMap: envT, envMapIntensity: 1.2 }), dark = new T.MeshStandardMaterial({ color: '#23262C', roughness: .7 }), chrome = new T.MeshStandardMaterial({ color: '#D7DBE0', metalness: .85, roughness: .25, envMap: envT }), white = new T.MeshStandardMaterial({ color: '#F6F4EE', roughness: .4, envMap: envT, envMapIntensity: .5 }), tail = new T.MeshStandardMaterial({ color: '#B4161B', emissive: '#FF2A22', emissiveIntensity: .7 }), head = new T.MeshStandardMaterial({ color: '#fff', emissive: '#FFF3CF', emissiveIntensity: .8 });
    var add = function (ge, m, x, y, z, rx, ry, rz) { var o = new T.Mesh(ge, m); o.position.set(x || 0, y || 0, z || 0); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true; body.add(o); return o }, box = function (a, b, c) { return new T.BoxGeometry(a, b, c) };
    var wz = [-1.28, 1.3], wr = .42, wx = .92;
    // 옆모습: x가 앞쪽(+)
    if (kind === 'mini') {
      add(ext([[-1.6, .42], [1.62, .42], [1.9, .5, 1.86, .8], [1.8, 1.02, 1.2, 1.08], [-1.35, 1.12], [-1.8, 1.05, -1.78, .7], [-1.78, .45, -1.6, .42]], 1.82, .12), paint);
      add(ext([[-1.5, 1.06], [1.05, 1.06], [.72, 1.72, .3, 1.76], [-1.05, 1.76], [-1.5, 1.72, -1.5, 1.06]], 1.58, .1), glass); add(ext([[-1.28, 1.7], [.42, 1.7], [.3, 1.86, .1, 1.87], [-1, 1.87], [-1.26, 1.86, -1.28, 1.7]], 1.5, .06), white); wz = [-1.12, 1.1];
      add(box(1.4, .07, .1), chrome, 0, 1.98, .3); add(box(1.4, .07, .1), chrome, 0, 1.98, -.1);
    } else if (kind === 'truck') {
      add(ext([[-1.95, .55], [1.75, .55], [2.02, .6, 1.98, .92], [1.94, 1.16, 1.4, 1.18], [-1.95, 1.18]], 1.9, .1), paint); add(ext([[-.35, 1.14], [1.05, 1.14], [.74, 1.84, .4, 1.86], [-.2, 1.86], [-.36, 1.84, -.35, 1.14]], 1.62, .1), glass); add(ext([[-.22, 1.8], [.5, 1.8], [.4, 1.96, .25, 1.96], [-.1, 1.96], [-.24, 1.94, -.22, 1.8]], 1.56, .05), paint);
      add(box(.1, .34, 1.45), paint, .88, 1.32, 1.16); add(box(.1, .34, 1.45), paint, -.88, 1.32, 1.16); add(box(1.84, .34, .1), paint, 0, 1.32, 1.9); add(box(1.62, .05, 1.4), dark, 0, 1.2, 1.15); wr = .5; wx = .96;
    } else {
      add(ext([[-1.95, .34], [1.7, .3], [2.12, .32, 2.1, .52], [1.9, .72, 1.1, .82], [.2, .92, -.8, .98], [-1.85, 1.06], [-2.08, .9, -1.95, .34]], 1.86, .12), paint);
      add(ext([[-1.35, .94], [.95, .84], [.42, 1.3, 0, 1.36], [-.55, 1.38], [-1.1, 1.3, -1.35, .94]], 1.42, .14), glass); add(ext([[-.72, 1.34], [.06, 1.33], [-.02, 1.42, -.2, 1.43], [-.55, 1.43], [-.7, 1.42, -.72, 1.34]], 1.24, .05), paint);
      add(box(1.9, .07, .42), paint, 0, 1.42, 1.86, .12); add(box(.08, .4, .3), dark, .62, 1.22, 1.84); add(box(.08, .4, .3), dark, -.62, 1.22, 1.84); add(box(2, .06, .34), dark, 0, .28, -2.02);
      add(box(.3, .03, 1.15), white, .2 - .5, .855, -1.18, .13); add(box(.3, .03, 1.15), white, .3, .855, -1.18, .13);
    }
    var hy = kind === 'sport' ? .66 : kind === 'mini' ? .82 : .92, hz = kind === 'sport' ? -2.02 : kind === 'mini' ? -1.93 : -2.05, tz = kind === 'sport' ? 2.13 : kind === 'mini' ? 1.86 : 2.02;
    [-1, 1].forEach(function (k) { var h = add(new T.SphereGeometry(.17, 12, 9), head, k * .62, hy, hz); h.scale.set(1.25, .8, .5); add(box(.4, .15, .1), tail, k * .6, hy + .1, tz + .05); add(new T.CylinderGeometry(.08, .08, .2, 10), chrome, k * .5, .4, tz + .07, Math.PI / 2) });
    add(box(.62, .2, .05), white, 0, hy - .1, tz + .06); add(box(1.5, .2, .1), dark, 0, .38, tz + .02); add(box(1.5, .06, .06), dark, 0, hy + .24, tz + .02);
    var tire = new T.CylinderGeometry(wr, wr, .34, 20), wheels = []; tire.rotateZ(Math.PI / 2);
    if (!RIM) { var L = [[new T.CylinderGeometry(.27, .27, .36, 16).rotateZ(Math.PI / 2), '#8E949C']]; for (var i = 0; i < 5; i++) L.push([box(.38, .11, .46), '#E8EAED', M(0, 0, 0, i * Math.PI / 5, 0, 0)]); RIM = bake(L) }
    wz.forEach(function (z, a) { [-1, 1].forEach(function (k) { var w = new T.Group(), t = new T.Mesh(tire, dark), r = new T.Mesh(RIM, VC); t.castShadow = true; r.scale.setScalar(wr / .42); w.add(t, r); var h = new T.Group(); h.position.set(k * wx, wr, z); h.add(w); g.add(h); wheels.push({ h: h, w: w, f: !a, r: wr }) }) });
    // 부스터 불꽃
    var fl = []; [-.5, .5].forEach(function (x) { var f = new T.Mesh(new T.ConeGeometry(.17, 1.5, 10, 1, true), new T.MeshBasicMaterial({ color: '#FFB02E', transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false })); f.rotation.x = Math.PI / 2; f.position.set(x, .42, tz + .85); f.visible = false; g.add(f); fl.push(f) });
    var sh = new T.Mesh(new T.PlaneGeometry(2.9, 5.2), new T.MeshBasicMaterial({ map: SHT(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); sh.rotation.x = -Math.PI / 2; sh.position.y = .04; g.add(sh);
    var bm = new T.Mesh(new T.PlaneGeometry(5.4, 15), new T.MeshBasicMaterial({ map: BEAM(), transparent: true, depthWrite: false, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, fog: false })); bm.rotation.x = -Math.PI / 2; bm.position.set(0, .07, -8.4); bm.visible = !!TH.night; g.add(bm);
    g.userData = { beam: bm, body: body, wheels: wheels, fl: fl, paint: paint, mats: [paint, glass, dark, chrome, white] }; scene.add(g); return g;
  }
  var _bm; function BEAM() { return _bm || (_bm = canvas(128, 256, function (g, w, h) { [.32, .68].forEach(function (x) { g.save(); g.translate(w * x, h * .74); g.scale(.36, 1.44); var q = g.createRadialGradient(0, 0, 6, 0, 0, 128); q.addColorStop(0, 'rgba(255,236,196,.42)'); q.addColorStop(1, 'rgba(255,240,205,0)'); g.fillStyle = q; g.beginPath(); g.rect(-400, -128, 800, 128); g.fill(); g.scale(1, .3 ); g.beginPath(); g.rect(-400, 0, 800, 130); g.fill(); g.restore() }) })) }
  var _sht; function SHT() { return _sht || (_sht = canvas(64, 128, function (g, w, h) { var q = g.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2); q.addColorStop(0, 'rgba(10,14,22,.62)'); q.addColorStop(.6, 'rgba(10,14,22,.4)'); q.addColorStop(1, 'rgba(10,14,22,0)'); g.scale(1, 2); g.fillStyle = q; g.fillRect(0, 0, w, h) })) }
  function pose(c, s, lat, st) {   // st: steer, roll, yaw, spd(m/s), dt, boost, hop
    var p = at(s, lat), u = c.userData; c.position.set(p.x, p.y + (st.hop || 0), p.z); c.rotation.set(0, 0, 0); c.rotateY(-p.th - (st.yaw || 0)); c.rotateX(p.pitch); u.body.rotation.z = -(st.roll || 0); u.body.rotation.x = st.nose || 0;
    u.wheels.forEach(function (w) { w.w.rotation.x -= (st.spd || 0) * (st.dt || 0) / w.r; if (w.f) w.h.rotation.y = -(st.steer || 0) }); u.fl.forEach(function (f) { f.visible = !!st.boost; if (st.boost) f.scale.set(1, .5 + Math.random() * .4, 1) });
  }
  /* ── 꽃가루·먼지 ── */
  var PN = 160, pm, pd = [], pi = 0, mt4 = new T.Matrix4();
  function parts() { pm = new T.InstancedMesh(new T.PlaneGeometry(.34, .24), new T.MeshBasicMaterial({ side: T.DoubleSide }), PN); pm.frustumCulled = false; for (var i = 0; i < PN; i++) { pd.push({ l: 0 }); pm.setColorAt(i, new T.Color('#fff')); pm.setMatrixAt(i, mt4.makeScale(0, 0, 0)) } scene.add(pm) }
  var CF = ['#F6B53A', '#E2483D', '#2C9BC4', '#3DA35D', '#fff', '#8C62C9'];
  function burst(pos, n, dust, v) { for (var i = 0; i < n; i++) { var d = pd[pi], a = Math.random() * 6.28, b = Math.random(); d.p = pos.clone().add(V((Math.random() - .5) * 3, Math.random(), (Math.random() - .5) * 2)); d.v = dust ? V(Math.cos(a) * 3, 1 + b * 3, Math.sin(a) * 3) : V(Math.cos(a) * 5 * b, 5 + b * 6, Math.sin(a) * 5 * b); if (v) d.v.add(v); d.l = d.m = dust ? .7 : 1.8; d.g = dust ? 2 : 9; d.r = Math.random() * 6; d.k = dust ? 2.2 : 1; pm.setColorAt(pi, new T.Color(dust ? TH.dust : CF[i % CF.length])); pi = (pi + 1) % PN } pm.instanceColor.needsUpdate = true }
  var _e = new T.Euler(), _q = new T.Quaternion(), _s = V(1, 1, 1);
  function stepParts(dt) { for (var i = 0; i < PN; i++) { var d = pd[i]; if (d.l <= 0) continue; d.l -= dt; d.v.y -= d.g * dt; d.v.multiplyScalar(1 - dt * .9); d.p.addScaledVector(d.v, dt); d.r += dt * 7; var k = Math.max(0, d.l / d.m) * d.k; _q.setFromEuler(_e.set(d.r, d.r * .7, d.r * .4)); pm.setMatrixAt(i, mt4.compose(d.p, _q, _s.setScalar(d.l > 0 ? Math.min(1.4, k * 1.4 + .2) : 0))) } pm.instanceMatrix.needsUpdate = true }

  function init(canvas) {
    cv = canvas; R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    scene = new T.Scene(); scene.fog = new T.Fog('#CFE8F3', 170, 760); cam = new T.PerspectiveCamera(58, 1, .3, 1700);
    amb = new T.HemisphereLight('#DDF1FF', '#C9B78C', 1.2); scene.add(amb); sun = new T.DirectionalLight('#FFF0D2', 2.9); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); var k = sun.shadow.camera; k.left = k.bottom = -46; k.right = k.top = 46; k.near = 1; k.far = 220; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; scene.add(sun, sun.target);
    gmat = new T.MeshLambertMaterial({ color: '#E9E5DA' }); mats(); geos(); far(); parts();
    MAT.sea.envMapIntensity = .75;
  }
  var pr = 0, W = 0, H = 0;
  function size() { var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; if (!pr) pr = Math.min(window.devicePixelRatio || 1, 1.75); if (w !== W || h !== H) { W = w; H = h; R.setPixelRatio(pr); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() } }
  /* 느리면 화소 → 그림자 차례로 줄임 */
  var ft = 0, fn = 0, lv = 0;
  function lighten(dt) { ft += dt; if (++fn < 70) return; var a = ft / fn; ft = fn = 0; if (a > .034 && lv < 4) { lv++; if (lv === 1) pr = Math.min(pr, 1); if (lv === 2) { R.shadowMap.enabled = false; sun.castShadow = false; scene.traverse(function (o) { if (o.material) [].concat(o.material).forEach(function (m) { m.needsUpdate = true }) }) } if (lv === 3) { pr = .75; scene.fog.far = Math.min(420, scene.fog.far) } if (lv === 4) pr = .55; W = 0 } }
  var clock = 0;
  function render(focus, dt, s) {
    size(); clock += dt; sun.target.position.copy(focus); sun.position.copy(focus).add(V(TH.sd[0], TH.sd[1], TH.sd[2])); sky.position.copy(cam.position); [hills, peaks, skyline].forEach(function (o) { o.position.set(cam.position.x, 0, cam.position.z) }); sea.position.set(Math.round(cam.position.x / 23.08) * 23.08, sea.userData.y, Math.round(cam.position.z / 23.08) * 23.08); clouds.forEach(function (c) { c.position.copy(c.userData.o).add(cam.position); c.position.y = c.userData.o.y });
    MAT.sea.normalMap.offset.set(clock * .03, clock * .05); MAT.foam.map.offset.set(Math.sin(clock * .8) * .12, 0);
    if (flakes.visible) { var fp = flakes.geometry.attributes.position, fa = fp.array, c0 = cam.position, wr = function (v, c, n) { return v - Math.floor((v - c + n / 2) / n) * n }; for (var i = 0; i < fa.length; i += 3) { fa[i] = wr(fa[i] + Math.sin(clock + i) * dt * .8, c0.x, 60); fa[i + 1] = wr(fa[i + 1] - dt * (1.8 + i % 5 * .3), c0.y + 4, 26); fa[i + 2] = wr(fa[i + 2], c0.z, 60) } fp.needsUpdate = true }
    if (TN === 'beach') boats.forEach(function (b, i) { var o = b.userData.o, d = 330, q = Math.floor((s + d - o[1]) / d) * d + o[1], p = at(q, o[0]); b.position.set(p.x, .1 + Math.sin(clock * 1.2 + i) * .18, p.z); b.rotation.set(Math.sin(clock + i) * .05, i * 1.3, Math.sin(clock * .9 + i) * .06) });
    stepParts(dt); R.render(scene, cam);
  }
  return { init: init, build: build, at: at, car: car, pose: pose, gate: gate, gateShow: gateShow, render: render, burst: burst, lighten: lighten, cam: function () { return cam }, LANE: LANE, scene: function () { return scene }, info: function () { return { lv: lv, tri: R.info.render.triangles, calls: R.info.render.calls } }, V: V, remove: function (o) { scene.remove(o) } };
})();
