/* 물체: 가운데가 (0,0,0). 돌리기는 [좌우 도, 앞뒤 도], z는 막에서 손전등 쪽으로 온 자리 */
var OBJ = (function () {
  var M = K.mat, V = K.V, T = THREE, P = Math.PI, A = '#D9793B', B = '#4F8E8A', C = '#E3B04B', D = '#B5505F';
  function wd(a, b) { return K.tmat('wood', a, b || '#6B3F22') }
  function plug() { var N = 72, R = 14, p = [], ix = [], i, j, g = new T.BufferGeometry(); for (j = 0; j <= R; j++) { var y = j / R, h = Math.max(.012, 1 - y); for (i = 0; i <= N; i++) { var a = i / N * 2 * P, x = Math.cos(a), z = K.clamp(Math.sin(a), -h, h); p.push(x * .85, (y * 2 - 1) * .85, z * .85) } } for (j = 0; j < R; j++) for (i = 0; i < N; i++) { var q = j * (N + 1) + i; ix.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2) } var c = p.length / 3; p.push(0, -.85, 0); for (i = 0; i < N; i++) ix.push(c, i, i + 1); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.filter(function (v, k) { return k % 3 !== 2 }), 2)); g.setIndex(ix); g = g.toNonIndexed(); g.computeVertexNormals(); var m = wd('#D8A865').clone(); m.side = 2; return K.grp(K.mesh(g, m)) }
  return {
    원기둥: function () { return K.grp(K.cyl(.68, .68, 1.7, wd('#E0A35C'), 0, 0, 0, 44)) },
    원뿔: function () { return K.grp(K.cone(.85, 1.75, wd('#D98257'), 0, 0, 0, 44)) },
    정육면체: function () { return K.grp(K.box(1.3, 1.3, 1.3, wd('#8FB07A', '#3F5A35'))) },
    공: function () { return K.grp(K.sph(.8, M(D, { roughness: .4 }), 0, 0, 0, 36)) },
    도넛: function () { return K.grp(K.tor(.62, .25, M('#D9A06A', { roughness: .5 })), K.tor(.62, .235, M('#F2B8C6', { roughness: .35 }), 0, 0, .035)) },
    동전: function () { return K.grp(K.rot(K.cyl(.85, .85, .13, M('#D8B04A', { metalness: .7, roughness: .3 }), 0, 0, 0, 44), P / 2), K.rot(K.cyl(.6, .6, .16, M('#E8C768', { metalness: .7, roughness: .3 }), 0, 0, 0, 40), P / 2)) },
    컵: function () { var c = M(B, { roughness: .3, side: 2 }); return K.grp(K.lathe([[0, -.8], [.5, -.8], [.58, -.7], [.64, .78], [.55, .78], [.48, -.64], [0, -.64]], c, -.25, 0, 0, 40), K.tube([V(.36, .48, 0), V(.78, .52, 0), V(1.02, .1, 0), V(.8, -.38, 0), V(.3, -.42, 0)], .1, c, 30)) },
    의자: function () { var w = wd('#C98A4F'), g = K.grp(K.box(1.05, .16, 1.05, w, 0, -.1, 0), K.box(1.05, .3, .13, w, 0, .78, -.46), K.box(1.05, .16, .11, w, 0, .4, -.46)); [[-.45, -.46], [.45, -.46]].forEach(function (p) { g.add(K.box(.14, 1.95, .14, w, p[0], 0, p[1])) }); [[-.45, .45], [.45, .45]].forEach(function (p) { g.add(K.box(.14, .82, .14, w, p[0], -.56, p[1])) }); return g },
    마개: plug,
    집: function () { return K.grp(K.box(1.3, .95, 1.1, M('#F1DDB6'), 0, -.35, 0), K.ext([[-.85, .1], [.85, .1], [0, .85]], 1.2, M(D), 0), K.box(.2, .55, .2, M(C), .45, .55, 0)) },
    나무: function () { return K.grp(K.cyl(.12, .17, .9, wd('#8A6242'), 0, -.55, 0, 10), K.sph(.55, M('#6FA65A'), 0, .3, 0, 18), K.sph(.4, M('#7FB566'), -.4, .05, .1, 14), K.sph(.4, M('#5F964E'), .4, .08, 0, 14)) },
    달: function () { var s = [], i; for (i = 0; i <= 20; i++) { var a = -P / 2 + i / 20 * P; s.push([Math.cos(a) * .8, Math.sin(a) * .8]) } for (i = 1; i < 20; i++) { a = P / 2 - i / 20 * P; s.push([Math.cos(a) * .38, Math.sin(a) * .8]) } return K.grp(K.ext(s, .12, M(C), 0)) }
  }
})();
var ACT = [
  { n: '나무토막', o: '원기둥', t: [['직사각형', 0, 0, 1.4], ['원', 0, 90, 2.2]], e: '원기둥은 옆에서 비추면 직사각형, 위에서 비추면 원 그림자가 생겨요.' },
  { n: '뾰족한 고깔', o: '원뿔', t: [['삼각형', 0, 0, 1.9], ['원', 0, 90, 1.2]], e: '원뿔은 옆에서 비추면 삼각형, 바닥 쪽에서 비추면 원 그림자가 생겨요.' },
  { n: '네모난 상자', o: '정육면체', t: [['정사각형', 0, 0, 2.6], ['옆으로 긴 직사각형', 45, 0, 1.6], ['육각형', 45, 35, 2.2]], e: '정육면체는 꼭짓점 쪽에서 비추면 육각형 그림자가 생겨요.' },
  { n: '손잡이 컵', o: '컵', t: [['손잡이가 보이는 컵', 0, 0, 1.6], ['손잡이가 숨은 컵', 90, 0, 1.6], ['위에서 본 컵', 0, 90, 2.4]], e: '손잡이가 손전등을 향하면 컵 몸에 가려 그림자에 나타나지 않아요.' },
  { n: '나무 의자', o: '의자', t: [['앞에서 본 의자', 0, 0, 1.4], ['옆에서 본 의자', 90, 0, 1.9], ['위에서 본 의자', 0, 90, 2.6]], e: '한 물체라도 보는 방향마다 그림자 모양이 달라요.' },
  { n: '신기한 마개', o: '마개', t: [['정사각형', 0, 0, 1.5], ['삼각형', 90, 0, 2], ['원', 0, 90, 1.8]], e: '이 마개 하나로 원, 정사각형, 삼각형 그림자를 모두 만들 수 있어요.' }];
