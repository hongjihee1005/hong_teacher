/* 이야기 무대 감독: 나무 인형극 무대에 장면을 차려 막을 올림 */
(function () {
  'use strict';
  var T = THREE, V = K.V, M = K.mat, $ = K.$, P = Math.PI, W = K.grp(), wk = K.grp(), db = K.db('hj-tale3d', { st: {} }), S = null, run = 0, pics = {}, cur = [], drops = [], live = [];
  function tall() { return innerWidth / innerHeight < .8 }
  /* ---- 동물: 키 1.15 ---- */
  function an(k, fl) { var a = K.animal(k), b = new T.Box3().setFromObject(a), g; a.scale.multiplyScalar(1.12 / (b.max.y - b.min.y)); g = K.grp(a); g.a = a; var r = a.userData.a; if (/[uc]/.test(fl) && r) r[0].rotation.z = .9; if (/h/.test(fl) && r) { r[0].rotation.z = 1.7; r[1].rotation.z = -1.7 } if (/s/.test(fl)) a.userData.h && (a.userData.h.rotation.x = .3);
    if (/r/.test(fl)) g.rotation.y = 1.15; if (/l/.test(fl)) g.rotation.y = -1.15; if (/u/.test(fl)) { var u = umb(); u.position.set(.3, .5, .12); g.add(u) } if (/c/.test(fl)) { var c = K.grp(K.cyl(.1, .075, .15, M('#F4EFE4'), 0, 0, 0, 20), K.cyl(.085, .085, .01, M('#9A5A2C'), 0, .07, 0, 20)), t = K.tor(.05, .014, M('#F4EFE4'), .11, 0, 0); c.add(t); c.position.set(.02, .42, .42); g.add(c) } if (/w/.test(fl)) for (var i = 0; i < 9; i++) { var d = K.sph(.035, M('#7CC3EA', { roughness: .1 }), Math.cos(i * 2.4) * .3, .35 + (i % 5) * .16, .16 + Math.sin(i * 2.4) * .14, 10); d.scale.y = 1.5; d.castShadow = false; g.add(d) }
    if (/b/.test(fl)) { a.rotation.x = -P / 2; a.position.set(0, .56, .52) } if (/d/.test(fl)) { g.position.y = -.52; g.rotation.y = g.position.x > 0 ? -.4 : .4 } return g }
  function umb() { var g = K.grp(K.cyl(.014, .014, 1.05, M('#6B4A2B'), 0, .42, 0, 8)), i, c = ['#D8404A', '#F4E3C0']; for (i = 0; i < 8; i++) { var s = new T.Mesh(new T.SphereGeometry(.62, 8, 10, i * P / 4, P / 4, 0, P * .36), M(c[i % 2], { side: 2, roughness: .7 })); s.castShadow = true; s.scale.y = .8; s.position.y = .5; g.add(s) } g.add(K.sph(.03, M('#6B4A2B'), 0, 1.01, 0)); return g }
  function box(s, c, x, y, z, r) { var g = K.grp(K.rbox(s, s * .8, s, .02, K.tmat('plank', c, '#7a4a2a', 1, 1)), K.box(s * 1.01, s * .1, s * 1.01, M('#F4E3C0'))); g.position.set(x, y, z || 0); if (r) g.rotation.set(r * .4, r, r); return g }
  var BC = ['#D98B4A', '#C9626A', '#6C9CC0', '#8DAF6A'];
  var IT = {
    bed: function () { var w = M('#A56B3C'); return K.grp(K.box(1.15, .3, 1.9, w, 0, .2, -.1), K.rbox(1.05, .16, 1.75, .06, M('#FFF8EC'), 0, .42, -.08), K.rbox(1.1, .2, 1.05, .08, M('#7FA7C9'), 0, .5, .34), K.box(1.2, .85, .1, w, 0, .5, -1.06), K.rbox(.8, .14, .4, .06, M('#fff'), 0, .54, -.72)) },
    acorn: function () { var g = K.grp(K.cyl(.34, .4, .05, M('#7A5130'), 0, .03, 0, 24)), i; for (i = 0; i < 4; i++) { var a = K.grp(K.sph(.085, M('#B97A3A', { roughness: .4 }), 0, 0, 0), K.sph(.088, M('#6B4524'), 0, .03, 0)); a.children[0].scale.y = 1.25; a.children[1].scale.y = .7; a.position.set(-.14 + i * .1, .12 + (i === 2 ? .1 : 0), i % 2 * .09); g.add(a) } return g },
    potato: function () { var g = K.grp(); [[-.1, 0, .3], [.12, .05, -.4], [.02, -.1, 0]].forEach(function (q) { var a = K.sph(.12, M('#A5485A'), q[0], .1, q[1] + .3); a.scale.set(1.5, .8, .8); a.rotation.y = q[2]; g.add(a) }); return g },
    sprout: function (f) { var g = K.grp(K.cyl(.28, .34, .07, M('#7A5130'), 0, .04, 0, 24)), h = /g/.test(f) ? .55 : .3, i; g.add(K.cyl(.018, .024, h, M('#5C9A3C'), 0, .06 + h / 2, 0, 8)); for (i = 0; i < (/g/.test(f) ? 4 : 2); i++) { var l = K.sph(.12, M('#7CC24F'), 0, 0, 0); l.scale.set(1.2, .22, .6); l.position.set((i % 2 ? .1 : -.1), h + .06 - (i > 1 ? .2 : 0), 0); l.rotation.z = i % 2 ? .5 : -.5; g.add(l) } return g },
    boxes: function () { return K.grp(box(.5, BC[0], -.3, .2, 0), box(.36, BC[1], .22, .15, .1), box(.25, BC[2], -.05, .1, .42), box(.3, BC[3], -.28, .52, 0)) },
    tower: function () { var g = K.grp(), y = 0; [.62, .5, .4, .3, .22].forEach(function (s, i) { g.add(box(s, BC[i % 4], 0, y + s * .4, 0)); y += s * .8 }); return g },
    towerx: function () { var g = K.grp(), y = 0; [.24, .34, .5, .62].forEach(function (s, i) { g.add(box(s, BC[(i + 2) % 4], [0, .02, -.03, .06][i], y + s * .4, 0)); y += s * .8 }); g.rotation.z = -.05; return g },
    fallen: function () { return K.grp(box(.62, BC[1], .35, .28, -.1, .5), box(.5, BC[0], -.35, .2, .15, -.3), box(.34, BC[3], .12, .16, .5, .8), box(.24, BC[2], -.05, .1, -.4)) },
    bridge: function () { var g = K.grp(), l = K.rot(K.cyl(.16, .18, 4.6, K.tmat('wood', '#A06B3E', '#5E3A1E', 1, 4), 0, -.09, 0, 16), 0, 0, P / 2); g.add(l); return g },
    pile: function () { return K.grp(box(.4, BC[1], 0, .16, 0), box(.3, BC[2], 0, .44, 0), box(.2, BC[0], 0, .64, 0)) },
    sign: function (f) { var g = K.grp(K.box(.09, .9, .07, M('#8A5E3A'), 0, .4, -.05), K.rbox(1.35, .5, .07, .03, M('#E7C48C'), 0, .95, 0)), t = K.text(/m/.test(f) ? '샘 가는 길' : '한 명씩 차례로', { s: .24, plane: 1, c: '#4A2A16', font: 'P3B' }); t.position.set(0, .95, .045); g.add(t); return g }
  };
  /* ---- 배경 ---- */
  function hill(c, y, z, h) { var a = [], i; for (i = 0; i <= 40; i++) a.push([-3.1 + i * .155, y + Math.sin(i * .28 + z) * h + Math.sin(i * .11) * h]); a.push([3.1, -1.2], [-3.1, -1.2]); var m = K.ext(a, .05, M(c, { roughness: 1 }), 0); m.position.z = z; return m }
  var BG = {
    rain: ['#8FA6B5', '#6E8794', '#86A07C', '#A9B7A2'], fall: ['#F6D9A6', '#C77B3A', '#D79A4A', '#C99A5B'], snow: ['#BCD3E6', '#E7F0F6', '#D3E2EC', '#FBFDFF'], spring: ['#BFE6F5', '#8CC46A', '#A8D67E', '#9BD070'], room: ['#EFD9B4', '#EFD9B4', '', '#C48F5A'], fair: ['#BFE3F0', '#8CC46A', '', '#DDBB84'], river: ['#BFE6F5', '#7DB25E', '#95C573', '#4E9FCB'], bank: ['#BFE6F5', '#7DB25E', '#95C573', '#9BD070']
  };
  function set(k) {
    var q = BG[k], g = K.grp(K.box(6.2, 4, .06, M(q[0], { roughness: 1 }), 0, 1.6, -1.75), K.box(6.2, .1, 3.1, k === 'river' ? M(q[3], { roughness: .1 }) : M(q[3], { roughness: .95 }), 0, k === 'river' ? -.45 : -.05, 0)), i, r = K.rnd(k.length * 7), o;
    if (k === 'room') { g.add(K.box(1.3, 1.15, .06, M('#8A5E3A'), 1.5, 1.75, -1.7), K.box(1.14, 1, .07, M('#CFE9F5', { roughness: .2 }), 1.5, 1.75, -1.69), K.box(.05, 1, .09, M('#8A5E3A'), 1.5, 1.75, -1.68), K.cyl(1.35, 1.35, .02, M('#C9626A'), .2, .01, .45, 40)); return g }
    g.add(hill(q[1], .75, -1.6, .16)); if (q[2]) g.add(hill(q[2], .4, -1.35, .12));
    if (k === 'rain' || k === 'fall' || k === 'spring' || k === 'snow' || k === 'bank') for (i = 0; i < 4; i++) { o = k === 'snow' ? K.prop.pine(1.7) : k === 'fall' ? K.prop.tree(1.9, '#E08A33', '', i) : K.prop.tree(1.8, 0, 0, i); o.position.set([-2.5, -1.7, 1.75, 2.55][i], 0, -.85 - r() * .3); g.add(o) }
    if (k === 'spring' || k === 'bank') for (i = 0; i < 9; i++) { o = K.prop.flower(['#F2B8C6', '#FFE08A', '#fff'][i % 3], .22); o.position.set(-2.6 + r() * 5.2, 0, .5 + r() * .75); g.add(o) }
    if (k === 'fall') for (i = 0; i < 22; i++) { o = K.cyl(.07, .07, .012, M(['#E08A33', '#C9502E', '#E9B23C'][i % 3]), -2.7 + r() * 5.4, .02, -.6 + r() * 1.9, 5); o.castShadow = false; g.add(o) }
    if (k === 'fair') for (i = 0; i < 13; i++) { o = K.ext([[-.13, 0], [.13, 0], [0, -.27]], .02, M(BC[i % 4]), 0); o.position.set(-2.7 + i * .45, 2.5 - Math.sin(i / 12 * P) * .35, -1.5); g.add(o) }
    if (k === 'bank') { g.add(K.box(6.2, .06, .7, M('#4E9FCB', { roughness: .1 }), 0, -.01, -1.0)) }
    if (k === 'river') [-1, 1].forEach(function (s) { g.add(K.box(1.05, .55, 3.05, M('#8CC46A'), s * 2.58, -.24, 0)) }); return g
  }
  function scene(str) { var a = str.split('|'), g = K.grp(set(a[0])), L = []; a[1].split(';').filter(Boolean).forEach(function (q) { var m = q.match(/^([a-z]+)@(-?[\d.]+)([a-z]*)$/), k = m[1], x = +m[2] * 1.25, o; if (AN[k]) { o = an(k, m[3]); o.k = k; o.fl = m[3]; o.position.x = x; if (!/[db]/.test(m[3])) { o.position.z = .25; L.push(o) } if (a[0] === 'river' && !/d/.test(m[3])) { o.position.y = .05; o.position.z = 0 } if (/b/.test(m[3])) o.position.z = -.1 } else { o = IT[k](m[3]); o.position.x = x; if (k === 'bridge') o.position.y = .05; else o.position.z = k === 'bed' ? 0 : .3 } g.add(o) }); g.L = L; g.bg = a[0]; return g }
  function spic(str) { if (pics[str]) return pics[str]; var g = scene(str); return pics[str] = K.pic(g, { w: 300, h: 176, az: 0, pol: 1.4 }) }
  /* ---- 무대 ---- */
  function build() {
    var g = K.grp(), wd = K.tmat('wood', '#8A3A2E', '#5A1D18', 2, 2), gd = M('#D9A441', { metalness: .6, roughness: .35 }), i; g.add(K.box(7.6, .7, 4.2, wd, 0, -.95, .1), K.box(7.7, .1, 4.3, gd, 0, -.6, .1), K.box(.62, 4.6, .5, wd, -3.4, 1.6, 1.55), K.box(.62, 4.6, .5, wd, 3.4, 1.6, 1.55), K.box(7.7, .95, .55, wd, 0, 3.7, 1.55), K.box(7.9, .1, .65, gd, 0, 4.2, 1.55), K.box(7.9, .08, .62, gd, 0, 3.24, 1.55), K.box(6.6, 4.4, .1, M('#3A1418'), 0, 1.6, -1.9), K.box(.1, 4.4, 3.4, M('#3A1418'), -3.15, 1.6, -.2), K.box(.1, 4.4, 3.4, M('#3A1418'), 3.15, 1.6, -.2)); [-3.4, 3.4].forEach(function (x) { g.add(K.sph(.24, gd, x, 4.5, 1.55), K.box(.7, .14, .58, gd, x, -.5, 1.55)) }); for (i = 0; i < 9; i++) g.add(K.sph(.09, M('#FFE9A8', { emissive: '#FFD56A', emissiveIntensity: .8 }), -2.8 + i * .7, -.46, 2.05)); for (i = 0; i < 11; i++) { var s = K.cyl(.34, .34, .5, M('#A3242F', { roughness: .85 }), -3.05 + i * .61, 3.12, 1.42, 20); s.scale.z = .45; g.add(s) }
    W.add(K.bake(g)); [-1, 1].forEach(function (s) { var c = K.grp(), j; for (j = 0; j < 9; j++) { var f = K.cyl(.2, .22, 3.7, M(j % 2 ? '#B32A36' : '#8E1D28', { roughness: .85 }), s * (.17 + j * .355), 1.35, 1.2 + (j % 2) * .06, 14); c.add(f) } c.s = s; cur.push(c); W.add(c) }); curtain(0); W.traverse(function (o) { o.castShadow = false }); K.scene.add(W, wk)
  }
  function curtain(o) { W.o = o; cur.forEach(function (c) { c.children.forEach(function (f, j) { f.position.x = c.s * ((.17 + j * .355) * (1 - o) + (2.62 + j * .062) * o); f.scale.x = f.scale.z = 1 - .55 * o }) }) }
  function draw(o, d) { var a = W.o; return K.tw(d || .7, function (t) { curtain(a + (o - a) * t) }) }
  function put(str) { K.clear(wk); live = []; var g = scene(str), i; wk.add(g); live = g.L.slice(); drops = []; if (g.bg === 'rain' || g.bg === 'snow') for (i = 0; i < 46; i++) { var d = g.bg === 'rain' ? K.box(.018, .22, .018, M('#DDF0FA', { transparent: true, opacity: .75 })) : K.sph(.035, M('#fff'), 0, 0, 0, 8); d.castShadow = false; d.position.set(-2.9 + Math.random() * 5.8, Math.random() * 3.2, -1 + Math.random() * 2.1); d.v = g.bg === 'rain' ? 5 : .7; wk.add(d); drops.push(d) } return g }
  var tm = 0; K.frame(function (dt) { tm += dt; live.forEach(function (o, i) { o.a.position.y = Math.abs(Math.sin(tm * 2.1 + i * 1.7)) * .045; o.a.rotation.z = Math.sin(tm * 1.3 + i) * .03 }); if (!K.rm) drops.forEach(function (d) { d.position.y -= d.v * dt; if (d.position.y < 0) d.position.y = 3.2 }) });
  function clear() { K.leave(); run++; K.clear(wk); live = []; drops = []; K.hush(); S = null; $('sl').classList.remove('show') }
  function camS(m) { var a = tall(); K.cam(Object.assign({ at: [0, 1.62, 1], w: a ? 7 : 8.6, h: 5.3, az: 0, pol: 1.45 }, m || {}), true); K.orbit.on = true; K.orbit.az = .5; K.orbit.pol = [1.2, 1.55] }
  /* ---- 장면 잇기 ---- */
  function open(i) { clear(); var t = TALE[i], o; $('sl').classList.toggle('lg', !!t.L); do o = K.shuf([0, 1, 2, 3, 4]); while (o.every(function (v, j) { return v === j }) || o[0] === 0); S = { i: i, t: t, o: o, p: [], n: 0 }; K.page('play'); curtain(0); camS(); cards(); $('cap').textContent = '먼저 일어난 일부터 차례로 골라요' }
  function cards(bad) { var h = $('cs'); h.innerHTML = ''; S.o.forEach(function (v) { var b = document.createElement('button'), n = S.p.indexOf(v); b.type = 'button'; b.className = (n >= 0 ? 'on' : '') + (bad === v ? ' bad' : ''); b.innerHTML = '<b>' + (n >= 0 ? n + 1 : '') + '</b><span>' + S.t.s[v][0] + '</span>'; b.onclick = function () { pick(v) }; h.appendChild(b) }); $('bU').disabled = S.p.length < 5; requestAnimationFrame(K.layout) }
  async function pick(v) { if (S.busy) return; var n = S.p.indexOf(v); K.snd.tap(); if (n >= 0) S.p.splice(n); else S.p.push(v); cards(); if (n < 0) { put(S.t.s[v][1]); if (W.o < 1) draw(1, .5) } }
  async function up() {
    if (S.busy || S.p.length < 5) return; S.busy = 1; S.n++; var m = run, i, s = S.t.s, sl = $('sl'); sl.classList.add('show'); $('cap').textContent = S.t.n; K.layout(); await draw(0, .5); if (m !== run) return;
    for (i = 0; i < 5; i++) { var v = S.p[i]; if (v !== i) { sl.classList.remove('show'); S.busy = 0; K.snd.no(); put(s[v][1]); draw(1, .5); $('cap').textContent = v ? '잠깐! ' + s[v][2] : '이 장면보다 먼저 볼 장면이 있어요'; S.p.splice(i); cards(v); return } put(s[v][1]); $('cap').textContent = s[v][0]; K.layout(); K.snd.note(392 + i * 49, 0, .3, .12, 'triangle'); await draw(1, .55); if (m !== run) return; await K.wait(Math.max(2.4, s[v][0].length * .085)); if (m !== run) return; await draw(0, .45); if (m !== run) return }
    await draw(1, .5); if (m !== run) return; K.burst(V(0, 2.4, .6), ['#D9A441', '#fff', '#C9626A'], 50, { v: 3.4 }); var n = S.n === 1 ? 3 : S.n === 2 ? 2 : 1, i2 = S.i; db.st[i2] = Math.max(db.st[i2] || 0, n); db.save(); K.snd.win(); S.busy = 0; K.dlg({ pre: '<span class="big">' + K.star(n) + '</span>', t: '이야기를 잘 이었어요', h: '<p><b>까닭으로 이으면</b><br>' + S.t.k + '</p><p>이제 화면을 보지 않고 다섯 문장으로 간추려 말해 보세요.</p>', b: [[i2 < TALE.length - 1 ? '다음 이야기' : '이야기 고르기', function () { i2 < TALE.length - 1 ? open(i2 + 1) : home() }], ['이야기 고르기', home]], x: home })
  }
  /* ---- 이야기 읽기: 물음 앞에 다섯 장면을 모두 읽고, 물음 도중에도 다시 볼 수 있음 ---- */
  function read(i) { var t = TALE[i]; K.dlg({ cls: 'rdg', t: t.n, h: '<ol>' + t.s.map(function (q) { return '<li><img alt="" src="' + spic(q[1]) + '"><p>' + q[0] + '</p></li>' }).join('') + '</ol>', b: [['다 읽었어요']], x: function () { } }); $('ov').scrollTop = 0; $('ovb').scrollTop = 0 }
  /* 짧은 이야기 셋에서 두 물음씩, 긴 이야기 둘에서 세 물음씩 */
  function pickQ(Q, lg) { var o = []; K.shuf(TALE.map(function (t, i) { return i }).filter(function (i) { return !!TALE[i].L === !!lg })).slice(0, lg ? 2 : 3).forEach(function (i) { o = o.concat(K.shuf(Q.filter(function (q) { return q[0] === i })).slice(0, lg ? 3 : 2).sort(function (a, b) { return Q.indexOf(a) - Q.indexOf(b) })) }); return o }
  /* ---- 물음 활동 공통: Q 목록, ask(q) ---- */
  function quiz(key, Q0, ask, title, tail, again) {
    clear(); var X = K.xs = { r: 0, s: 0 }, Q; K.enter({ cam: { at: [0, 1.62, 1], w: tall() ? 7 : 8.6, h: 5.3, az: 0, pol: 1.45 }, orbit: false }); W.visible = wk.visible = true; curtain(0);
    X.lv = function (lg) { Q = pickQ(Q0, lg); X.q = Q; X.next() };
    X.next = function () { X.d = 0; X.miss = 0; ask(Q[X.r], X); if (!X.r || Q[X.r][0] !== Q[X.r - 1][0]) read(Q[X.r][0]) };
    X.end = function (t, s) { X.d = 2; if (!X.miss) X.s++; K.px(t, s, [[X.r < Q.length - 1 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < Q.length) X.next(); else K.fin(db, key, X.s >= Q.length ? 3 : X.s >= Q.length - 2 ? 2 : 1, title, '<p>' + Q.length + '번 가운데 ' + X.s + '번을 한 번에 맞혔어요.</p><p>' + tail + '</p>', again) }, 'go']]) };
    X.num = function () { return ' <em>' + (X.r + 1) + '/' + Q.length + '</em>' };
    X.ask = function (t, s, l) { K.px(t + X.num(), s, l.concat([['이야기 다시 보기', function () { K.snd.tap(); read(Q[X.r][0]) }, 'rd']])) };
    K.px('어떤 이야기를 읽을까요?', '이야기를 먼저 읽고 물음에 답해요', [['짧은 이야기 셋<small>3~4학년</small>', function () { K.snd.tap(); X.lv(0) }], ['긴 이야기 둘<small>5~6학년</small>', function () { K.snd.tap(); X.lv(1) }]])
  }
  function ch(X, ok, l, cls, done) { return K.shuf([ok].concat(l)).map(function (x) { return [x.h || x, function (b) { if (X.d) return; if (x === ok) { X.d = 1; K.snd.ok(); K.hush(); done() } else { X.miss++; K.snd.no(); b.disabled = true; K.tell(X.tip(x), 'bad', 5200) } }, cls] }) }
  function sc(t, v) { return { v: v, h: '<img alt="" src="' + spic(TALE[t].s[v][1]) + '"><span>' + short(TALE[t].s[v][0]) + '</span>' } }
  /* 긴 글은 단추에 첫 문장만 */
  function short(t) { if (t.length < 60) return t; var m = t.match(/^.*?요\.(?=\s|$)/); return m ? m[0] : t }
  function why() {
    quiz('wy', WHY, function (q, X) {
      put(TALE[q[0]].s[q[1]][1]); draw(1, .5); X.ok = q[3]; X.tip = function (x) { return q[4].find(function (w) { return w[0] === x })[1] };
      X.ask(q[2], short(TALE[q[0]].s[q[1]][0]), ch(X, q[3], q[4].map(function (w) { return w[0] }), 'wy', function () {
        var it = [q[6]].concat(q[7]).map(function (v) { return sc(q[0], v) }), ok = it[0]; X.d = 0; X.ok = ok.h; X.tip = function (x) { return x.v < q[6] ? '이 장면만으로는 알 수 없어요. 그다음에 일어난 일을 떠올려 봐요' : '이 장면은 그보다 뒤의 일이에요. 까닭은 앞에서 찾아요' };
        X.ask('어느 장면을 보고 알 수 있나요?', q[3], ch(X, ok, it.slice(1), 'sc', function () { put(TALE[q[0]].s[q[6]][1]); X.end(q[3], q[5]) }))
      }))
    }, '까닭을 근거로 찾았어요', '까닭은 짐작하지 않고 글에 나온 일에서 찾아요.', why)
  }
  function iff() {
    quiz('if', IFQ, function (q, X) {
      var it = K.shuf(q[3]).map(function (v) { return sc(q[0], v) }), ok = it.find(function (x) { return x.v === q[2] }); put(TALE[q[0]].s[Math.max(0, q[2] - 1)][1]); draw(1, .5); X.ok = ok.h; X.tip = function (x) { return x.v < q[2] ? '이 장면은 바뀐 일보다 앞에 있어서 그대로예요' : '이 장면도 달라질 수 있지만, 더 먼저 달라지는 장면이 있어요' };
      X.ask('만약 ' + q[1] + '?', '가장 먼저 달라질 장면을 골라요', ch(X, ok, it.filter(function (x) { return x !== ok }), 'sc', function () { X.end('이 장면부터 달라져요', q[4]) }))
    }, '이야기의 앞뒤를 잘 따졌어요', '한 가지 일이 바뀌면 뒤의 일은 달라지고, 앞의 일은 그대로예요.', iff)
  }
  function heart() {
    quiz('ht', HEART, function (q, X) {
      var n = AN[q[2]]; put(TALE[q[0]].s[q[1]][1]); draw(1, .5); X.ok = q[3]; X.tip = function (x) { return '‘' + x + '’라면 ' + K.jo(FEELW[x], '이', '가') + ' 글에 있어야 해요. 다시 읽어 봐요' };
      X.ask('이 장면에서 ' + n + '의 마음은?', TALE[q[0]].s[q[1]][0], ch(X, q[3], q[4], '', function () {
        X.d = 0; X.ok = q[5]; X.tip = function () { return '이 글은 그때의 형편이나 다른 일이에요. ' + n + '의 말이나 행동에서 찾아봐요' };
        X.ask('글의 어느 부분에서 알 수 있나요?', n + ': ' + q[3], ch(X, q[5], q[6], 'wy', function () { X.end(q[3], '‘' + q[5] + '’에서 알 수 있어요') }))
      }))
    }, '마음을 근거로 읽었어요', '마음이 직접 쓰여 있지 않아도 말과 행동을 보면 짐작할 수 있어요.', heart)
  }
  /* ---- 내 이야기 ---- */
  function own() {
    clear(); var X = K.xs = { st: 0, a: [] }, G = K.enter({ cam: { at: [0, 1.62, 1], w: tall() ? 7 : 8.6, h: 5.3, az: 0, pol: 1.45 }, orbit: false }); W.visible = wk.visible = true; curtain(1); put('spring|');
    var ST = [['누가 나오나요?', OWN.who.map(function (k) { return [AN[k], k] })], ['함께 나올 친구는?', 0], ['어디에서 일어난 일인가요?', OWN.bg.map(function (b) { return [b[1], b] })], ['무슨 일이 생겼나요?', OWN.ev.map(function (e) { return [e[1], e] })], ['그래서 둘은 어떻게 했나요?', OWN.so.map(function (e) { return [e[1], e] })], ['그래서 이야기는 어떻게 끝나나요?', 1]];
    function str(n) { var a = X.a, b = a[2] ? a[2][0] : 'spring', l = []; if (a[0]) l.push(a[0] + '@-.8' + (n > 3 ? a[4][0] : '')); if (a[1]) l.push(a[1] + '@.8' + (n > 3 ? a[4][0] === 'r' ? 'l' : a[4][0] : '')); if (n > 2 && a[3]) l.push(a[3][0] + '@0'); return b + '|' + l.join(';') }
    X.go = go; function go() { var q = ST[X.st], l = X.st === 5 ? OWN.en[X.a[4][0]].map(function (e) { return [e, e] }) : q[1] || OWN.who.filter(function (k) { return k !== X.a[0] }).map(function (k) { return [AN[k], k] }); K.px(q[0], '이야기 ' + (X.st + 1) + '/6', l.map(function (o) { return [o[0], function () { K.snd.tap(); X.a[X.st++] = o[1]; put(str(X.st - 1)); X.st < 6 ? go() : play() }, X.st > 2 ? 'wy' : ''] })) }
    async function play() { var m = run, a = X.a, A = AN[a[0]], B = AN[a[1]], L = [[2, a[2][1] + '에서 ' + K.jo(A, '과', '와') + ' ' + K.jo(B, '이', '가') + ' 만났어요.'], [3, '둘은 ' + a[3][1] + '. 그런데 ' + a[3][2] + '.'], [4, '둘은 ' + a[4][1] + '.'], [4, a[5]]], i; X.txt = L.map(function (x) { return x[1] }).join(' '); for (i = 0; i < 4; i++) { await draw(0, .4); if (m !== run) return; put(str(L[i][0])); K.px(L[i][1], '', []); K.snd.note(392 + i * 49, 0, .3, .12, 'triangle'); await draw(1, .5); if (m !== run) return; await K.wait(3); if (m !== run) return } K.snd.win(); K.px('막이 내렸어요', "까닭이 잘 이어지나요? '왜냐하면'을 넣어 친구에게 들려주세요", [['까닭 한 문장 쓰기', write, 'go'], ['다시 보기', play], ['새로 만들기', own]]) } go()
    /* 아이가 쓴 까닭을 이야기 끝에 붙여 봄(저장하지 않음) */
    function write() { K.snd.tap(); K.dlg({ cls: 'rdg wr', t: '까닭을 써요', h: '<p>' + X.txt + '</p><p><label for="mw">왜 이렇게 끝났을까요? 앞의 일에서 까닭을 찾아 써 보세요.</label></p><textarea id="mw" rows="3" maxlength="120" placeholder="왜냐하면 둘은 … 때문이에요."></textarea><p class="mt" role="status"></p>', b: [['이야기에 넣기', function () { K.px('내 이야기를 완성했어요', X.txt + (V0 ? ' <b class="mv"></b>' : ''), [['까닭 고쳐 쓰기', write], ['새로 만들기', own, 'go']]); var e = $('ps').querySelector('.mv'); if (e) e.textContent = V0 }]] }); var V0 = '', m = $('mw'), n = $('ovb').querySelector('.mt'); m.oninput = function () { V0 = m.value.trim(); n.textContent = V0.length < 8 ? '' : /왜냐하면/.test(V0) && !/때문/.test(V0) ? '‘왜냐하면’으로 시작하면 ‘때문이에요’로 끝내요' : '잘 썼어요. 앞의 일과 이어지는지 소리 내어 읽어 봐요' }; setTimeout(function () { m.focus({ preventScroll: true }) }, 80) }
  }
  /*@MORE*/
  function home() { clear(); K.page('home'); K.acts($('tb'), [['장면 잇기', home], ['까닭 찾기', why], ['만약에', iff], ['마음 읽기', heart], ['내 이야기', own]], 0); $('rm').innerHTML = ''; TALE.forEach(function (t, i) { var b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<img alt="" src="' + spic(t.s[1][1]) + '">' + t.n + (t.L ? '<small>긴 글, 5~6학년</small>' : '') + '<span>' + K.star(db.st[i] || 0) + '</span>'; b.onclick = function () { K.snd.on(); K.snd.tap(); open(i) }; $('rm').appendChild(b) }); put(TALE[2].s[4][1]); curtain(1); camS(tall() ? { at: [0, 1.9, 1] } : { at: [0, 2.95, 1], h: 7.6 }) }
  K.start({ fov: 32, quit: home, init: function () { K.sky({ sky: ['#2A1014', '#4A1B1E'], hemi: ['#fff4e2', '#7a4a3a', 1.35], sun: ['#fff0d6', 2.1, [-3, 6, 8]], area: 7 }); build(); $('bU').onclick = function () { K.snd.on(); up() }; K.snd.music({ sp: .36, b: [43, 50, 48, 43], m: [67, 71, 74, 0, 72, 69, 71, 0, 64, 67, 72, 0, 71, 69, 67, 0], ty: 'triangle' }); home() } });
  window.GAME = { open: open, home: home, why: why, iff: iff, heart: heart, own: own, st: db, pick: pick, up: up, get S() { return S } }
})();
