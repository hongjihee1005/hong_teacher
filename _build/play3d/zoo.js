/* 동물 친구(리듬 숲·안전 구조대·수 블록 탑): 그림의 윤곽을 부풀려 만든 3D(2026-12-25 선생님과 여러 번 고쳐 정함 — ZOO.md를 먼저 볼 것).
   K.animal('rabbit|bear|fox|owl|squirrel|pig|dog|hero') → 앞(+z)을 보는 모둠. userData.b 몸 전체 · h 머리 · a 팔 둘(rotation.z 0 = 비스듬히 내린 팔, a[0]은 +가 위·a[1]은 −가 위)
   좌표는 그림 400×520(발바닥 y 500, 가운데 x 200) → U를 곱해 3D로. 비율: 머리와 몸 1:1, 눈은 낮고 멀리, 주둥이는 짧게, 팔다리는 짧고 굵게 */
(function () {
  var V = K.V, U = 1.86 / 440, DK = '#3D3532', EY = '#2A2523', cache = {}, NS = 'http://www.w3.org/2000/svg';
  var HEAD = 'M200 62C282 62 336 112 340 184C344 254 292 296 200 296C108 296 56 254 60 184C64 112 118 62 200 62Z',
    FOX = 'M200 66C266 66 318 100 334 160C340 188 352 208 370 226C376 240 352 262 322 276C288 292 246 300 200 300C154 300 112 292 78 276C48 262 24 240 30 226C48 208 60 188 66 160C82 100 134 66 200 66Z',
    BODY = 'M200 246C248 246 268 296 280 344C292 392 298 428 294 458C291 484 272 494 244 495L200 494L156 495C128 494 109 484 106 458C102 428 108 392 120 344C132 296 152 246 200 246Z', EGG = 'M200 244C264 244 298 326 298 398C298 458 258 492 200 492C142 492 102 458 102 398C102 326 136 244 200 244Z',
    ARM = 'M240 296C268 286 298 308 316 344C330 372 322 396 300 396C282 396 272 380 262 362C246 340 230 312 240 296Z', WING = 'M246 292C304 300 340 356 326 414C318 424 292 424 274 406C254 380 240 330 246 292Z';
  /* 바탕, 한 단계 짙은 색, 밝은 곳 — 차분한 색으로 */
  var C = { rabbit: ['#F6EFE6', '#EADFD3', '#FFFBF5'], bear: ['#B4835F', '#9C6E4D', '#EDD8BD'], fox: ['#E2864E', '#CB6E38', '#FBF2E6'], owl: ['#7487A6', '#5D7090', '#F3E9D9'], squirrel: ['#C67747', '#A95C32', '#F5E4CE'], pig: ['#F0C1B5', '#E0A79A', '#F7D6CC'], dog: ['#F0DAB5', '#DCC094', '#FCF5EA'], hero: ['#F0DAB5', '#DCC094', '#FCF5EA'] };
  function M(c, o) { return K.mat(c, Object.assign({ roughness: .86, envMapIntensity: .4 }, o)) }
  function el(m, x, y, z, a, b, c, n) { var s = K.sph(1, m, x, y, z, n || 20); s.scale.set(a, b, c); return s }
  function X(x) { return (x - 200) * U } function Y(y) { return (500 - y) * U }
  /* 윤곽을 부풀림: 가운데 cx,cy에서 테두리까지 둥글게, 두께 T. m 앞·뒤 재질 → 물건(점 z를 알려 주는 at) */
  var geos = {}; function puff(d, cx, cy, T, m, back) {
    var id = d + T, g = geos[id]; if (!g) {
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); var L = p.getTotalLength(), n = 72, R = 13, i, j, pts = [], pos = [], uv = [], ix = []; for (i = 0; i < n; i++) { var q = p.getPointAtLength(L * i / n); pts.push([q.x, q.y]) } var ar = 0; pts.forEach(function (a, i) { var b = pts[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1] }); if (ar > 0) pts.reverse();
      function v(x, y, z) { pos.push(X(x), Y(y), z); uv.push(x / 400, 1 - (y + 100) / 620); return pos.length / 3 - 1 }
      var rows = [], k; [1, -1].forEach(function (s) { var c0 = v(cx, cy, s * T), pr = null; for (j = 1; j <= R; j++) { var t = j / R * Math.PI / 2, row = []; if (j === R && s < 0) row = rows[0]; else for (i = 0; i < n; i++) row.push(v(cx + (pts[i][0] - cx) * Math.sin(t), cy + (pts[i][1] - cy) * Math.sin(t), s * T * Math.cos(t))); if (j === R && s > 0) rows[0] = row; for (i = 0; i < n; i++) { k = (i + 1) % n; if (!pr) s > 0 ? ix.push(c0, row[i], row[k]) : ix.push(c0, row[k], row[i]); else if (s > 0) ix.push(pr[i], row[i], row[k], pr[i], row[k], pr[k]); else ix.push(pr[i], row[k], row[i], pr[i], pr[k], row[k]) } pr = row } if (s > 0) rows[1] = ix.length });
      g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(ix); g.computeVertexNormals(); var f = g.clone(), b = g.clone(); f.setIndex(ix.slice(0, rows[1])); b.setIndex(ix.slice(rows[1]));
      g = geos[id] = { f: f, b: b, at: function (x, y) { var a = Math.atan2(y - cy, x - cx), bs = 9, bp; pts.forEach(function (q) { var e = Math.abs(Math.atan2(Math.sin(Math.atan2(q[1] - cy, q[0] - cx) - a), Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - a))); if (e < bs) { bs = e; bp = q } }); var s = Math.hypot(x - cx, y - cy) / Math.hypot(bp[0] - cx, bp[1] - cy); return T * Math.sqrt(Math.max(0, 1 - s * s)) } }
    }
    var o = K.grp(K.mesh(g.f, m), K.mesh(g.b, back || m)); o.at = g.at; return o
  }
  function tail(p, r, m) { p = p.map(function (q) { return V(q[0], q[1], q[2]) }); var c = new THREE.CatmullRomCurve3(p), n = 26, q = 18, g = new THREE.TubeGeometry(c, n, 1, q), a = g.attributes.position, v = V(0, 0, 0); for (var i = 0; i <= n; i++) { var o = c.getPointAt(i / n), u = i / n * (r.length - 1), k = Math.min(r.length - 2, u | 0), f = u - k, R = r[k] + (r[k + 1] - r[k]) * (f * f * (3 - 2 * f)); for (var j = 0; j <= q; j++) { v.fromBufferAttribute(a, i * (q + 1) + j).sub(o).multiplyScalar(R).add(o); a.setXYZ(i * (q + 1) + j, v.x, v.y, v.z) } } g.computeVertexNormals(); var e = p[p.length - 1]; return K.grp(K.mesh(g, m), K.sph(r[r.length - 1], m, e.x, e.y, e.z, 16)) }
  /* 얼굴·배·옷 무늬(앞에서 비춘 그림) */
  function paint(k, part) {
    var c = C[k], n = k === 'hero' ? 'dog' : k, e = document.createElement('canvas'), x = e.getContext('2d'), Q = 1.5; e.width = 400 * Q; e.height = 620 * Q; x.setTransform(Q, 0, 0, Q, 0, 100 * Q); x.lineCap = 'round';
    function P(d, f, s, w) { var p = new Path2D(d); if (f) { x.fillStyle = f; x.fill(p) } if (s) { x.strokeStyle = s; x.lineWidth = w; x.stroke(p) } } function E(a, b, r, q, f) { x.beginPath(); x.ellipse(a, b, r, q, 0, 0, 7); x.fillStyle = f; x.fill() } function both(f) { f(); x.save(); x.translate(400, 0); x.scale(-1, 1); f(); x.restore() }
    x.fillStyle = part === 'e' && (n === 'bear' || n === 'owl' || n === 'squirrel' || n === 'pig') || part === 'a' && n === 'owl' ? c[1] : c[0]; x.fillRect(0, -100, 400, 620);
    if (part === 'h') {
      if (n === 'fox') P('M-20 206C80 172 144 194 180 240C191 254 209 254 220 240C256 194 320 172 420 206V340H-20Z', c[2]); if (n === 'squirrel') { both(function () { E(134, 206, 33, 36, c[2]) }); P('M172 60Q176 96 184 122M200 56V126M228 60Q224 96 216 122', 0, '#95502A', 10) } if (n === 'squirrel') P('M20 250C86 212 150 222 176 244C190 254 210 254 224 244C250 222 314 212 380 250V340H20Z', c[2]);
      if (n === 'dog') { P('M182 20C178 110 180 150 172 196C166 236 176 256 200 256C224 256 234 236 228 196C220 150 222 110 218 20Z', c[2]); E(200, 272, 76, 50, c[2]) } if (n === 'owl') { both(function () { E(138, 198, 70, 72, c[2]) }); E(200, 242, 54, 44, c[2]) }
      both(function () { var g = x.createRadialGradient(0, 0, 0, 0, 0, 1), q = n === 'pig' ? '224,120,110' : '228,130,108'; g.addColorStop(0, 'rgba(' + q + ',.55)'); g.addColorStop(.6, 'rgba(' + q + ',.34)'); g.addColorStop(1, 'rgba(' + q + ',0)'); x.save(); x.translate(n === 'owl' ? 94 : 100, 246); x.scale(27, 18); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore() })
    }
    if (part === 'b') {
      if (k === 'hero') { x.fillStyle = '#D2553D'; x.fillRect(0, 200, 400, 262); P('M60 384Q200 402 340 384M60 436Q200 454 340 436', 0, '#F0C15C', 17); P('M60 384Q200 402 340 384M60 436Q200 454 340 436', 0, '#FFF3D2', 5); P('M200 260V458', 0, '#A83B27', 5) } else E(200, 406, 58, 92, c[2]);
      if (n === 'owl') { x.strokeStyle = '#CDBFA8'; x.lineWidth = 5; for (var i = 0; i < 8; i++) { x.beginPath(); x.arc(i < 3 ? 166 + i * 34 : i < 5 ? 183 + (i - 3) * 34 : 166 + (i - 5) * 34, i < 3 ? 352 : i < 5 ? 384 : 416, 9, .3, 2.84); x.stroke() } } if (n === 'fox') { x.fillStyle = DK; x.fillRect(0, 462, 400, 60) } if (n === 'pig') { x.fillStyle = '#C48A7F'; x.fillRect(0, 474, 400, 50) }
    }
    if (part === 'a') { if (n === 'fox') P('M250 372L340 332V420H250Z', DK); if (n === 'pig') P('M260 384L340 346V420H260Z', '#C48A7F'); if (k === 'hero') { P('M200 250H350V340L268 380L200 340Z', '#D2553D'); P('M256 374L332 330', 0, '#F0C15C', 11) } }
    if (part === 'e') { if (n === 'rabbit') P('M146 62C128 32 118 -14 124 -34C132 -46 144 -36 150 -8C158 18 162 42 160 62Z', '#E8B9AB'); if (n === 'bear') E(102, 96, 18, 17, '#D3A888'); if (n === 'fox') { P('M40 -40H170L120 42L50 62Z', DK); P('M98 112C92 92 96 76 108 66C122 74 134 86 142 98Z', c[2]) } if (n === 'squirrel') P('M98 116C90 94 92 78 102 70C120 78 132 92 138 106Z', '#E9B48E'); if (n === 'pig') P('M88 116C80 92 82 76 90 66C110 70 126 82 136 94C116 98 100 106 88 116Z', '#EFC0B5') }
    var t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshStandardMaterial({ map: t, roughness: .86, envMapIntensity: .4 })
  }
  function make(k) {
    var n = k === 'hero' ? 'dog' : k, c = C[k], m = M(c[0]), d = M(c[1]), w = M(c[2]), dk = M(EY, { roughness: .18, envMapIntensity: .9 }), wh = new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false }), b = K.grp(), h = K.grp(), i; function two(f) { f(1); f(-1) }
    /* 몸과 발 */
    var bm = paint(k, 'b'), bd = puff(n === 'owl' ? EGG : BODY, 200, 392, .37, bm, k === 'hero' || n === 'fox' || n === 'pig' ? bm : m); b.add(bd);
    two(function (s) {
      if (n === 'owl') [-.09, 0, .09].forEach(function (q) { b.add(el(M('#E0A652'), s * .2 + q, .045, .23 + (q ? 0 : .04), .05, .045, .12, 12)) });
      else if (n === 'rabbit') b.add(el(m, s * .215, .085, .2, .135, .085, .27)); else if (n === 'pig') two(function (z) { b.add(el(M('#C48A7F'), s * .2 + z * .055, .07, .16, .075, .07, .17, 14)) }); else { b.add(el(n === 'fox' ? M(DK) : k === 'hero' ? m : m, s * .205, .08, .17, .145, .08, .2)); if (n !== 'fox') [-.06, 0, .06].forEach(function (q) { b.add(el(d, s * .205 + q, .085, .352 - Math.abs(q) * .35, .008, .035, .014, 8)) }) }
    });
    /* 꼬리는 뒤로 */
    if (n === 'rabbit') b.add(el(w, 0, .3, -.4, .13, .13, .12)); if (n === 'bear') b.add(el(d, 0, .3, -.36, .085, .085, .08));
    if (n === 'fox') { b.add(tail([[0, .24, -.24], [.14, .24, -.52], [.4, .4, -.64], [.55, .68, -.58]], [.07, .16, .2, .165], d), tail([[.53, .64, -.59], [.59, .8, -.54], [.6, .98, -.48]], [.172, .13, .018], w)) }
    if (n === 'squirrel') b.add(tail([[0, .2, -.26], [.2, .22, -.5], [.44, .5, -.6], [.5, .9, -.56], [.62, 1.2, -.58], [.82, 1.24, -.6], [.86, 1.1, -.6]], [.07, .18, .24, .26, .22, .15, .07], d)); if (n === 'dog') b.add(tail([[0, .26, -.28], [.04, .4, -.5], [.08, .62, -.56]], [.07, .075, .05], d));
    if (n === 'pig') { var cu = []; for (i = 0; i <= 24; i++) cu.push(V(Math.cos(i * .5) * .06, .36 + Math.sin(i * .5) * .06, -.36 - i * .008)); b.add(K.tube(cu, .022, d, 48)) }
    /* 머리와 귀 */
    var hd = puff(n === 'fox' ? FOX : HEAD, 200, 186, .52, paint(k, 'h'), m), at = hd.at, em = paint(k, 'e'); h.add(hd);
    function ear(p, cx, cy, T, z, back) { two(function (s) { var e = puff(p, cx, cy, T, em, back || (n === 'fox' ? em : C[k] && (n === 'rabbit' ? m : d))); e.scale.x = s; e.position.z = z; h.add(e) }) }
    if (n === 'rabbit') ear('M140 120C108 60 92 -10 108 -50C120 -78 150 -70 164 -36C178 4 190 60 186 120Z', 142, 26, .1, -.06); if (n === 'bear') ear('M100 58C122 58 136 74 136 94C136 116 122 128 100 128C78 128 64 114 64 93C64 72 78 58 100 58Z', 100, 93, .12, -.04);
    if (n === 'fox') ear('M66 176C58 92 64 42 88 14C124 28 164 62 190 116C150 140 100 160 66 176Z', 112, 104, .11, -.04); if (n === 'squirrel') { ear('M80 150C66 104 72 66 92 50C122 60 152 88 164 116C140 128 104 140 80 150Z', 114, 100, .1, -.04); two(function (s) { h.add(K.rot(K.cone(.055, .24, d, s * .505, Y(38), -.04, 10), 0, 0, s * -.12)) }) }; if (n === 'pig') ear('M74 160C50 104 54 66 76 44C114 48 158 76 180 112C140 120 100 138 74 160Z', 106, 98, .08, .06); if (n === 'owl') ear('M70 180C54 116 58 66 74 40C106 52 156 80 182 120C140 136 100 158 70 180Z', 108, 108, .1, .02, d);
    if (n === 'dog') two(function (s) { var e = puff('M112 84C60 76 24 124 30 200C34 244 68 258 86 230C104 200 104 148 128 104Z', 72, 168, .1, M('#97694B')); e.scale.x = s; e.position.z = .04; h.add(e) });
    /* 눈, 코, 입 */
    function on(o, x, y, dz) { o.position.set(X(x), Y(y), at(x, y) + (dz || 0)); h.add(o); return o }
    function eye(x, y, r) { two(function (s) { var a = 200 + s * (200 - x), z = at(a, y), q = K.grp(el(dk, 0, 0, 0, r, r * 1.16, r * .62, 22), el(wh, -r * .3, r * .46, r * .5, r * .27, r * .27, r * .16, 10)); q.position.set(X(a), Y(y), z - r * .12); q.rotation.y = s * .24; h.add(q) }) }
    function mouth(y, z, r, col) { two(function (s) { var o = K.tor(r, .0105, M(col || EY), s * r, Y(y), z, Math.PI); o.rotation.z = Math.PI; h.add(o) }) }
    if (n === 'owl') { eye(140, 198, .1); on(el(M('#E0A652'), 0, 0, 0, .055, .1, .075), 200, 240, .02) }
    else {
      eye(134, 206, .063);
      if (n === 'pig') { var sn = K.rot(K.cyl(.142, .152, .1, d, 0, Y(240), at(200, 240) + .025, 30), Math.PI / 2); sn.scale.x = 1.12; h.add(sn, el(d, 0, Y(240), at(200, 240) + .072, .155, .137, .025)); two(function (s) { h.add(el(M('#A06A60'), s * .05, Y(240), at(200, 240) + .092, .02, .034, .012, 10)) }); mouth(281, at(200, 281) + .012, .03, '#8E564D') }
      else {
        var mz = { rabbit: [.13, .1, .1], bear: [.21, .15, .16], fox: [.15, .115, .19], squirrel: [.13, .1, .1], dog: [.2, .15, .17] }[n], z0 = at(200, 248) - .04, zf = z0 + mz[2]; h.add(el(w, 0, Y(250), z0, mz[0], mz[1], mz[2], 26)); var nr = { rabbit: [.042, .03], bear: [.062, .043], fox: [.048, .036], squirrel: [.044, .032], dog: [.07, .05] }[n]; h.add(el(n === 'rabbit' ? M('#D68E80') : dk, 0, Y(234), z0 + mz[2] * .86, nr[0], nr[1], .04, 18)); mouth(255, zf - .012, .034, n === 'rabbit' ? '#9A7063' : EY); if (n === 'squirrel' || n === 'rabbit') h.add(K.box(.034, .036, .012, M('#FFFFFF'), 0, Y(263), zf - .016))
      }
    }
    if (k === 'hero') {
      var rd = M('#D2553D', { roughness: .42, envMapIntensity: .7, side: 2 }), rk = M('#B23C29', { roughness: .45, side: 2 }), hm = K.lathe([[0, .53], [.2, .51], [.4, .42], [.55, .26], [.61, .06], [.615, 0]], rd, 0, Y(152), -.02, 40), br = K.lathe([[.58, .035], [.7, -.01], [.735, -.045], [.72, -.065], [.6, -.03]], rk, 0, Y(152), -.02, 40), rg = K.tor(.545, .03, rk, 0, Y(152) - .02, -.02, Math.PI); rg.rotation.y = Math.PI / 2; rg.scale.set(1.12, 1, 1.4); hm.scale.z = br.scale.z = .96; h.add(hm, br, rg); var bg = K.grp(K.rot(K.cyl(.105, .105, .04, M('#F0C15C', { roughness: .4 }), 0, 0, 0, 28), Math.PI / 2), K.rot(K.cyl(.06, .06, .05, M('#FFE9B0'), 0, 0, 0, 24), Math.PI / 2)); bg.position.set(0, Y(152) + .25, .5); bg.rotation.x = -.42; h.add(bg)
    }
    /* 팔(어깨가 가운데) */
    var am = paint(k, 'a'), arms = [1, -1].map(function (s) { var q = puff(n === 'owl' ? WING : ARM, 282, 348, n === 'owl' ? .1 : .115, am), o = K.grp(q); q.position.set(-X(252), -Y(312), 0); o.scale.x = s; return K.bake(o) });
    h.position.y = 0; var hh = K.grp(); h.children.slice().forEach(function (o) { o.position.y -= Y(288); hh.add(o) }); return { b: K.bake(b), h: K.bake(hh), a: arms }
  }
  K.animal = function (k) {
    var t = cache[k] || (cache[k] = make(k)), g = K.grp(), b = K.grp(t.b.clone()), h = t.h.clone(), a = t.a.map(function (q, i) { var o = K.grp(q.clone()); o.position.set((i ? -1 : 1) * 54 * U, 190 * U, .02); b.add(o); return o }); h.position.y = Y(288); b.add(h); g.add(b); g.userData = { b: b, h: h, a: a }; return g
  };
})();
