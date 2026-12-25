/* 동물 친구(리듬 숲·안전 구조대): K.animal('rabbit|bear|fox|owl|squirrel|pig|dog') → 앞(+z)을 보는 모둠, userData.b 몸·h 머리·a 팔 둘 */
(function () {
  var V = K.V; function M(c, o) { return K.mat(c, Object.assign({ roughness: .82 }, o)) }
  function eye(g, x, y, z, r) { g.add(K.sph(r, M('#1B1512', { roughness: .2 }), x, y, z, 10), K.sph(r, M('#1B1512', { roughness: .2 }), -x, y, z, 10), K.sph(r * .35, new THREE.MeshBasicMaterial({ color: '#fff' }), x + r * .3, y + r * .4, z + r * .8, 6), K.sph(r * .35, new THREE.MeshBasicMaterial({ color: '#fff' }), -x + r * .3, y + r * .4, z + r * .8, 6)) }
  K.animal = function (k) {
    var g = K.grp(), b = K.grp(), h = K.grp(), c = { rabbit: '#F4EDE4', bear: '#9C6B44', fox: '#E5803C', owl: '#8C7BAA', squirrel: '#B8713F', pig: '#F3A9AE', dog: '#E9C48D' }[k], m = M(c), w = M('#FFF6E6'), i, s = K.sph(.5, m); s.scale.set(1, 1.08, .92); s.position.y = .52; b.add(s); s = K.sph(.36, w, 0, .5, .2); s.scale.set(1, 1.1, .85); b.add(s); var hd = K.sph(.46, m); hd.scale.set(1.08, .96, .96); h.add(hd); eye(h, .17, .06, .4, .062);
    function pr(q, x, y, z) { var a = q(), e = q(); a.position.set(x, y, z || 0); e.position.set(-x, y, z || 0); e.scale.x *= -1; h.add(a, e) }
    if (k === 'rabbit') pr(function () { var e = K.grp(K.sph(.13, m), K.sph(.08, M('#F3A9AE'), 0, 0, .07)); e.children[0].scale.set(1, 3.1, .7); e.children[1].scale.set(1, 3.4, .7); return e }, .17, .72);
    if (k === 'bear') pr(function () { return K.grp(K.sph(.16, m), K.sph(.09, M('#D9A679'), 0, 0, .1)) }, .34, .36);
    if (k === 'fox') { pr(function () { return K.grp(K.cone(.17, .36, m, 0, 0, 0, 4), K.cone(.09, .22, M('#3A2A22'), 0, .08, .03, 4)) }, .27, .5); s = K.sph(.17, w, 0, -.1, .4); s.scale.set(1.3, .8, 1.1); h.add(s); var tl = K.sph(.24, m, .42, .35, -.4); tl.scale.set(.8, .8, 1.7); tl.rotation.set(-.6, .6, 0); b.add(tl) }
    if (k === 'owl') { [.17, -.17].forEach(function (x) { h.add(K.rot(K.cyl(.19, .19, .06, w, x, .06, .36), Math.PI / 2)) }); pr(function () { return K.cone(.1, .28, m, 0, 0, 0, 4) }, .3, .45); h.add(K.rot(K.cone(.07, .16, M('#FFC247'), 0, -.07, .46, 6), 1.9)) }
    if (k === 'squirrel') { pr(function () { return K.cone(.1, .24, m, 0, 0, 0, 8) }, .28, .44); tl = K.tube([V(0, .2, -.4), V(0, .55, -.85), V(0, 1.15, -.7), V(0, 1.3, -.4)], .2, m, 20); b.add(tl) }
    if (k === 'dog') { pr(function () { var e = K.sph(.17, M('#9C6B44')); e.scale.set(.75, 1.5, .5); e.rotation.z = -.35; return e }, .4, .1); s = K.sph(.2, w, 0, -.13, .36); s.scale.set(1.15, .8, 1); h.add(s); tl = K.sph(.12, m, 0, .5, -.55); tl.scale.set(.7, 1.5, .7); tl.rotation.x = -.6; b.add(tl) }
    if (k === 'pig') { pr(function () { return K.cone(.12, .22, M('#E58C95'), 0, 0, 0, 5) }, .28, .4); h.add(K.rot(K.cyl(.15, .15, .12, M('#E58C95'), 0, -.07, .44), Math.PI / 2)) } else if (k !== 'owl') h.add(K.sph(.06, M('#3A2A22'), 0, -.06, k === 'fox' || k === 'dog' ? .57 : .46, 8));
    var arms = [1, -1].map(function (s) { var a = K.grp(), e = K.sph(.13, m, s * .2, -.02, .05, 10); e.scale.set(1.9, .85, .85); a.add(e); a.position.set(s * .4, .66, .1); b.add(a); return a });[.2, -.2].forEach(function (x) { var f = K.sph(.15, m, x, .06, .22, 10); f.scale.set(1, .6, 1.5); g.add(f) }); h.position.y = 1.32; b.add(h); g.add(b); g.userData = { b: b, h: h, a: arms }; return g
  };
})();
