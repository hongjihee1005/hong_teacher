(function () {
  var $ = K.$, V = K.V, T = THREE, M = K.mat, db = K.db('hj-robot3d', { st: {} }), S = 1.6, W, box, now = null, lv = -1, ch = 0, fl = 0, P = [], cur, run = 0, busy = false, R = null, RN = null, DX = BOT.DX, DZ = BOT.DZ;
  var CO = { a: '#E2483D', b: '#2F7BE0', c: '#F2B01E' }, MK = { a: '가', b: '나', c: '다' }, NM = { F: '앞으로', L: '왼쪽으로', R: '오른쪽으로', U: '싣기', D: '내리기', I: '막히면 돌기', W: '되풀이' };
  var IC = { F: 'M16 27V6M7 14l9-9 9 9', L: 'M25 27V17a5 5 0 0 0-5-5H6M13 5l-8 7 8 7', R: 'M7 27V17a5 5 0 0 1 5-5h14M19 5l8 7-8 7', U: 'M5 20v7h22v-7M16 20V4M9 11l7-7 7 7', D: 'M5 20v7h22v-7M16 4v16M9 13l7 7 7-7', I: 'M4 5h24M16 27V13M16 17h11M22 12l6 5-6 5', W: 'M26 12A11 11 0 1 0 27 18M27 4v9h-9' };
  function ic(k) { return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="' + IC[k] + '"/></svg>' }
  /* ---- 마을 ---- */
  function parcel(k) { var g = K.grp(K.rbox(.62, .5, .62, .05, K.tmat('cork', CO[k], '#00000055', 1, 1), 0, .25, 0), K.box(.14, .505, .635, M('#FFF6E2'), 0, .252, 0), K.box(.635, .505, .14, M('#FFF6E2'), 0, .252, 0)), t = K.text(MK[k], { plane: 1, s: .4, c: '#17264A', bg: '#fff', sq: 1, round: 60 }); t.rotation.x = -Math.PI / 2; t.position.y = .515; g.add(t); return g }
  function house(k, s) {
    var c = CO[k] || k, w = K.tmat('wall', ['#FFF4DF', '#F3E3CF', '#E9F0EE'][s % 3], '#C9B08C', 1, 1), g = K.grp(K.box(1.34, .12, 1.3, M('#B9AFA2'), 0, .06, 0), K.box(1.2, 1.05, 1.08, w, 0, .6, 0)), rf = K.tmat('tile', c, '#00000044', 2, 1), i;
    [-1, 1].forEach(function (q) { var r = K.box(.92, .09, 1.36, rf, q * .37, 1.42, 0); r.rotation.z = -q * .72; g.add(r) }); var gb = K.ext([[-.6, 0], [.6, 0], [0, .56]], 1.06, w, 0); gb.position.y = 1.12; g.add(gb, K.box(.16, .5, .16, K.tmat('brick', '#B8694A', '#7E3F2A', 1, 1), .34, 1.62, -.25));
    g.add(K.rbox(.34, .64, .07, .03, M(c), 0, .44, .55), K.sph(.025, M('#FFE08A', { metalness: .6, roughness: .3 }), .1, .43, .6, 8), K.box(.5, .08, .28, M('#A79C8E'), 0, .12, .66));[-1, 1].forEach(function (q) { g.add(K.box(.27, .3, .05, M('#fff'), q * .41, .72, .54), K.box(.21, .24, .06, M('#8CC8EE', { roughness: .15, emissive: '#3C7FA8', emissiveIntensity: .25 }), q * .41, .72, .545), K.box(.3, .07, .1, M('#7A5230'), q * .41, .54, .57)); for (i = 0; i < 3; i++) g.add(K.sph(.045, M(i % 2 ? '#fff' : '#F28BA8'), q * .41 + (i - 1) * .08, .6, .58, 6)) });
    if (CO[k]) { var t = K.text(MK[k], { plane: 1, s: .42, c: '#17264A', bg: '#fff', sq: 1, round: 60 }); t.position.set(0, 1.35, .56); t.userData.live = 1; g.add(t) } return g
  }
  function robot() {
    var w = M('#F7F8FB', { roughness: .32 }), o = M('#FF6B35', { roughness: .4 }), d = M('#1C2740', { roughness: .25 }), k = M('#2B3142', { roughness: .8 }), g = K.grp(), b = K.grp(); g.add(b);
    b.add(K.rbox(.98, .26, .78, .12, d, 0, .3, 0), K.rbox(1.02, .34, .82, .15, w, 0, .5, 0), K.box(1.03, .06, .83, o, 0, .5, 0)); var hd = K.grp(K.rbox(.44, .5, .7, .16, w, .27, .9, 0), K.rbox(.07, .3, .54, .05, M('#0E1730', { roughness: .12, envMapIntensity: 1.1 }), .475, .92, 0)); b.add(hd); g.eye = [];
    [-1, 1].forEach(function (s) { var e = K.mesh(new T.CapsuleGeometry(.047, .05, 6, 12), new T.MeshBasicMaterial({ color: '#5BF2DE', toneMapped: false }), .515, .94, s * .125); e.castShadow = false; hd.add(e); g.eye.push(e); hd.add(K.rot(K.cyl(.09, .09, .06, o, .27, .9, s * .37, 20), Math.PI / 2)) }); var sm = K.mesh(new T.TorusGeometry(.05, .013, 6, 16, Math.PI), new T.MeshBasicMaterial({ color: '#5BF2DE', toneMapped: false }), .513, .855, 0); sm.rotation.set(Math.PI, Math.PI / 2, 0); sm.castShadow = false; hd.add(sm);
    var an = K.grp(K.cyl(.015, .015, .26, k, .2, 1.26, 0, 8)); g.bulb = K.sph(.06, new T.MeshStandardMaterial({ color: '#FF6B35', emissive: '#FF6B35', emissiveIntensity: .9 }), .2, 1.42, 0, 14); an.add(g.bulb); hd.add(an);
    /* 짐칸 */ b.add(K.box(.46, .04, .62, d, -.24, .69, 0), K.box(.03, .14, .62, o, -.47, .75, 0));[-1, 1].forEach(function (s) { b.add(K.box(.46, .14, .03, o, -.24, .75, s * .31)) });
    g.wh = [];[[.3, .4], [-.3, .4], [.3, -.4], [-.3, -.4]].forEach(function (p) { var u = K.grp(K.rot(K.cyl(.19, .19, .15, k, 0, 0, 0, 22), Math.PI / 2), K.rot(K.cyl(.09, .09, .17, o, 0, 0, 0, 14), Math.PI / 2), K.box(.05, .13, .18, w)); u.position.set(p[0], .19, p[1]); g.add(u); g.wh.push(u) });
    var ar = K.ext([[-.16, -.2], [.16, 0], [-.16, .2], [-.08, 0]], .01, new T.MeshBasicMaterial({ color: '#FF6B35', toneMapped: false }), 0); ar.rotation.x = -Math.PI / 2; ar.position.set(.72, .1, 0); ar.castShadow = false; g.add(ar); g.arr = ar; g.b = b; g.add(K.blob(1.4, 1.1, 0, .03, 0, .3)); return g
  }
  function XY(x, z) { var L = now.L; return V((x - (L.m[0].length - 1) / 2) * S, .1, (z - (L.m.length - 1) / 2) * S) }
  function put(L) {
    K.clear(box); now = { L: L, b: {}, H: {} }; var g = K.grp(), w = L.m[0].length, l = L.m.length, st = K.tmat('wall', '#DDD2C0', '#A8967C', 1, 1), r = K.rnd(w * 7 + l * 13 + L.n.length), used = {}, s0 = BOT.start(L), x, z, i;
    g.add(K.rbox(w * S + 5.2, .5, l * S + 5.2, .24, K.tmat('grass', '#9CD16A', '#5E9E46', w * .5 + 1, l * .5 + 1), 0, -.25, 0), K.rbox(w * S + 5.4, .5, l * S + 5.4, .24, K.tmat('rock', '#C79C6B', '#8A6540', 3, 1), 0, -.62, 0));
    function free(x, z) { return !BOT.road(s0, x, z) && !used[x + ',' + z] && !((L.m[z] || '')[x] === 'T') }
    for (z = 0; z < l; z++) for (x = 0; x < w; x++) {
      var c = L.m[z][x], p = XY(x, z); if (c === '#') continue; if (c === 'T') { used[x + ',' + z] = 1; var t = x % 2 ? K.prop.tree(1.5 + r() * .3, '#8CCB5A', '#3C8A45', x + z * 5 + 1) : K.prop.pine(1.5 + r() * .3); t.position.set(p.x, 0, p.z); g.add(t); continue }
      g.add(K.rbox(S - .05, .14, S - .05, .05, st, p.x, .02, p.z));
      if (/[A-C]/.test(c)) { var k = c.toLowerCase(), dr = [[0, -1, 0], [-1, 0, Math.PI / 2], [1, 0, -Math.PI / 2], [0, 1, Math.PI]].filter(function (d) { return free(x + d[0], z + d[1]) })[0]; used[(x + dr[0]) + ',' + (z + dr[1])] = 1; var h = house(k, k.charCodeAt(0)), q = XY(x + dr[0], z + dr[1]); h.position.set(q.x, 0, q.z); h.rotation.y = dr[2]; g.add(h); g.add(K.rbox(S - .34, .05, S - .34, .02, M(CO[k]), p.x, .085, p.z), K.rbox(S - .56, .06, S - .56, .02, st, p.x, .085, p.z)); now.H[k] = p }
      if (/[a-c]/.test(c)) { var b = parcel(c); b.position.set(p.x, .1, p.z); now.b[c] = b; b.home = b.position.clone() }
      if (c === 'S') g.add(K.cyl(.62, .62, .03, M('#17264A'), p.x, .1, p.z, 40), K.cyl(.54, .54, .035, M('#FFC857'), p.x, .1, p.z, 40))
    }
    for (z = -1; z <= l; z++) for (x = -1; x <= w; x++) { if (used[x + ',' + z] || BOT.road(s0, x, z)) continue; p = XY(x, z); var u = r(), o; if (z >= 0 && z < l && x >= 0 && x < w ? u < .25 : z === l ? u < .7 : u < .3) { if (r() < .5) { o = K.prop.bush(.3, 0, 0, x + z * 3 + 9); o.position.set(p.x + r() * .6 - .3, 0, p.z + .2); g.add(o) } else for (i = 0; i < 4; i++) { o = K.prop.flower(['#F2587A', '#FFD23F', '#fff', '#8E6BE0'][(x + z + i + 8) % 4], .36); o.position.set(p.x + r() * 1.1 - .55, 0, p.z + r() * .9 - .45); g.add(o) } } else if (z === -1 && u > .5 && u < .72) { o = house(['#8E9FB8', '#B98B6E'][x & 1], x + 2); o.position.set(p.x, 0, p.z - .3); g.add(o) } else if (z < 1 && u > .72) { o = K.prop.tree(1.7 + r() * .6, '#9AD45F', '#4A9648', x + 12); o.position.set(p.x, 0, p.z - .2); g.add(o) } else if ((x === -1 || x === w) && u > .5) { o = r() < .5 ? K.prop.lamp(1.9, '#FFE9B0', .3) : K.prop.pine(1.9); o.position.set(p.x + (x < 0 ? -.2 : .2), 0, p.z); g.add(o) } }
    box.add(K.bake(g)); Object.keys(now.b).forEach(function (k) { box.add(now.b[k]) }); R = robot(); box.add(R); reset()
  }
  function reset() { if (!now) return; var s = now.s = BOT.start(now.L), p = XY(s.x, s.z); R.position.copy(p); R.rotation.set(0, -s.d * Math.PI / 2, 0); R.b.position.set(0, 0, 0); R.b.rotation.set(0, 0, 0); Object.keys(now.b).forEach(function (k) { var b = now.b[k]; if (b.parent !== box) box.add(b); b.position.copy(b.home); b.rotation.set(0, 0, 0); b.scale.setScalar(1) }) }
  function Q() { }
  /* 명령 하나를 움직임으로 */
  function anim(k, res, d, q0) {
    var snd = q0 ? { note: Q, put: Q, ok: Q, no: Q } : K.snd;
    var s = now.s, p = XY(s.x, s.z), r0 = R.rotation.y, me = run; d = d || .42;
    if (k === 'F' && res === 'ok') { var a = R.position.clone(); snd.note(330, 0, .1, .06, 'triangle', 392); return K.tw(d, function (t) { if (me !== run) return; R.position.lerpVectors(a, p, t); R.wh.forEach(function (w) { w.rotation.z = -t * S / .19 }); R.b.rotation.z = Math.sin(t * Math.PI) * -.04 }) }
    if (k === 'L' || k === 'R' || res === 'turn') { var q = k === 'L' ? 1 : -1; snd.note(494, 0, .1, .06, 'triangle', q > 0 ? 587 : 440); return K.tw(d, function (t) { if (me === run) R.rotation.y = r0 + q * t * Math.PI / 2 }) }
    if (res === 'pass') { snd.note(620, 0, .06, .05); return K.wait(d * .4) }
    if (k === 'U' && res === 'ok') { var b = now.b[s.h], f = b.position.clone(), to = V(-.24, .7, 0); snd.put(); R.updateMatrixWorld(true); var W0 = R.localToWorld(to.clone()); return K.tw(d, function (t) { if (me !== run) return; b.position.lerpVectors(f, W0, t); b.position.y += Math.sin(t * Math.PI) * .7; b.scale.setScalar(1 - .22 * t) }).then(function () { if (me !== run) return; R.b.add(b); b.position.copy(to); b.rotation.set(0, 0, 0) }) }
    if (k === 'D' && res === 'ok') { var h = Object.keys(s.ok).filter(function (q) { return now.b[q].parent !== box })[0], c = now.b[h]; R.updateMatrixWorld(true); var e = c.getWorldPosition(V(0, 0, 0)); box.add(c); snd.ok(); var H = now.H[h], side = V(H.x + Math.cos(-R.rotation.y) * 0, .1, H.z); var hv = houseDir(h); side.x += hv[0] * .55; side.z += hv[1] * .55; return K.tw(d, function (t) { if (me !== run) return; c.position.lerpVectors(e, side, t); c.position.y += Math.sin(t * Math.PI) * .6; c.scale.setScalar(.78) }).then(function () { if (me === run) K.burst(side.clone().setY(1), [CO[h], '#fff', '#FFC857'], 18, { v: 2.6 }) }) }
    snd.no(); var x0 = R.position.clone(), v = V(DX[s.d], 0, DZ[s.d]); return K.tw(.36, function (t) { if (me !== run) return; if (res === 'wall') R.position.copy(x0).addScaledVector(v, Math.sin(t * Math.PI) * .3); else R.rotation.y = r0 + Math.sin(t * 12) * .14 * (1 - t) })
  }
  function houseDir(h) { var L = now.L, r = [0, -1]; L.m.forEach(function (row, z) { var x = row.indexOf(h.toUpperCase()); if (x < 0) return; r = [[0, -1], [-1, 0], [1, 0], [0, 1]].filter(function (d) { var c = (L.m[z + d[1]] || '')[x + d[0]]; return c === undefined || c === '#' })[0] || r }); return r }
  var WHY = { wall: '앞에 길이 없어서 부딪혔어요', full: '짐칸이 이미 차 있어요', none: '여기에는 실을 상자가 없어요', empty: '짐칸이 비어 있어요', other: '지붕 색이 다른 집이에요', nohouse: '집 앞이 아니에요' };
  var FIX = { wall: '앞으로 간 칸 수와 도는 곳을 다시 세어 봐요', full: '실은 상자를 집 앞에 먼저 내려요', none: '상자가 있는 칸까지 몇 칸인지 세어 봐요', empty: '상자를 먼저 실어야 내릴 수 있어요', other: '상자와 지붕의 색이 같은 집을 찾아요', nohouse: '색 테두리가 있는 칸에서 내려요' };
  /* 힌트와 멈춘 까닭은 한자리에. 까닭은 다시 출발할 때까지 남음 */
  function note(t, h, bad) { $('hd').className = bad ? 'no' : ''; $('ask').textContent = t; $('sub').innerHTML = h || ''; K.layout() }
  function hint() { var L = TOWN[lv]; note(L.h, fl > 1 ? '<b>힌트 하나 더</b> ' + L.h2 : '') }
  function left(r) {
    var s = now.s; if (r !== 'end') return [WHY[r], FIX[r]]; var n = Object.keys(s.H).length, k = Object.keys(s.ok).length;
    if (s.h) return ['상자를 실었는데 아직 내리지 않았어요', s.H[s.x + ',' + s.z] === s.h ? '집 앞이에요. 내리기만 하면 돼요' : '집 앞까지 몇 칸 남았는지 세어 봐요']; if (k) return ['집 ' + n + '곳 가운데 ' + k + '곳에 배달했어요', '다음 상자까지 가는 명령을 이어 봐요'];
    return s.b[s.x + ',' + s.z] ? ['상자 앞까지 왔어요', '이제 상자를 실어요'] : ['명령이 모두 끝났는데 상자를 싣지 못했어요', '상자까지 몇 칸 남았는지 세어 봐요']
  }
  /* 명령이 목표보다 많을 때: 아이가 놓은 명령을 보고 줄일 곳을 알려 줌 */
  function shorter() {
    var t = ''; (function f(b) {
      var c = b.map(function (q) { return q.k === 'W' ? '(' + BOT.str(q.b) + ')' : q.k }); b.forEach(function (q, i) { if (q.k === 'W') { f(q.b); if (!q.b.length) t = t || '빈 되풀이가 있어요. 지워도 돼요.' } if (t) return; if (q.k === 'W' && c[i] === c[i + 1]) t = '똑같은 되풀이가 이어져 있어요. 하나만 두고 횟수를 늘려요.'; else if (q.k === 'W' && q.n === 1) t = '한 번만 하는 되풀이가 있어요. 묶지 않아도 돼요.' });
      for (var n = 1; n <= b.length / 2 && !t; n++) for (var i = 0; i + 2 * n <= b.length && !t; i++) { var k = 2; if (c.slice(i, i + n).join() !== c.slice(i + n, i + 2 * n).join()) continue; while (c.slice(i, i + n).join() === c.slice(i + k * n, i + k * n + n).join()) k++; if (n * k > n + 1) t = '똑같은 명령이 이어지는 곳이 있어요. 되풀이로 묶어 봐요.' }
    })(P); return /W/.test(TOWN[lv].p) && t || '빼도 되는 명령이 있는지 처음부터 따라가 봐요.'
  }
  /* ---- 명령 이어 놓기 ---- */
  function view() { var L = now.L, tall = innerWidth < innerHeight, w = L.m[0].length * S, l = L.m.length * S; K.cam({ at: [0, .4, -.2], w: Math.max(tall ? w + 1.6 : w + 3, 6.5), h: Math.max(l * .8 + 3, 5.4), az: .22, pol: .82 }); K.orbit.az = .9; K.orbit.pol = [.15, 1.3] }
  function open(i) { run++; lv = i; ch = TOWN[i].c; fl = 0; busy = false; RN = null; P = []; cur = { b: P, i: 0, up: null }; put(TOWN[i]); $('rn').textContent = (i + 1) + '. ' + TOWN[i].n; K.page('play'); hint(); var h = $('pl'); h.innerHTML = ''; TOWN[i].p.split('').forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.className = 'c ' + k; b.innerHTML = ic(k) + NM[k]; b.onclick = function () { K.snd.on(); add(k) }; h.appendChild(b) }); if (/W/.test(TOWN[i].p)) { var o = document.createElement('button'); o.type = 'button'; o.className = 'c o'; o.id = 'bOut'; o.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M14 5H5v22h9M12 16h15M21 9l7 7-7 7"/></svg>밖으로'; o.onclick = function () { if (busy || !cur.up) return; K.snd.tap(); cur = cur.up; cur.i++; draw() }; h.appendChild(o) } draw(); view(); $('ls').scrollTop = 0 }
  function goal() { return BOT.count(BOT.parse(TOWN[lv].s)) }
  function edit() { if (RN) { RN = null; mark(); reset() } K.hush() }
  function add(k) { if (busy) return; if (BOT.count(P) >= 32) { K.tell('명령을 32개까지 놓을 수 있어요. 되풀이로 줄여 봐요'); return } edit(); K.snd.tap(); var q = k === 'W' ? { k: 'W', n: 2, b: [] } : { k: k }; cur.b.splice(cur.i, 0, q); if (k === 'W') cur = { b: q.b, i: 0, up: cur, q: q }; else cur.i++; draw() }
  function del() { if (busy) return; edit(); if (cur.i > 0) { cur.i--; cur.b.splice(cur.i, 1) } else if (cur.up) { var u = cur.up; if (!cur.b.length) u.b.splice(u.i, 1); cur = u } else return; K.snd.tap(); draw() }
  function el(q, live) { var e = document.createElement(live ? 'button' : 'span'); if (live) e.type = 'button'; e.className = 'c ' + q.k; e.innerHTML = ic(q.k) + NM[q.k]; return e }
  function body(host, b, up, q) {
    var on = cur.b === b; function bar() { var c = document.createElement('i'); c.className = 'cur'; if (!b.length) c.textContent = up ? '되풀이할 명령을 넣어요' : '아래에서 명령을 골라요'; host.appendChild(c); setTimeout(function () { c.isConnected && c.scrollIntoView({ block: 'nearest' }) }, 0) }
    b.forEach(function (x, i) {
      if (on && cur.i === i) bar(); var C = { b: b, i: i, up: up, q: q };
      if (x.k === 'W') { var w = document.createElement('div'), bd = document.createElement('div'); bd.className = 'wb'; w.className = 'w' + (cur.b === x.b ? ' on' : ''); var h = document.createElement('div'); h.className = 'h'; h.innerHTML = '<button type="button" class="t">' + ic('W') + '되풀이</button><button type="button" aria-label="횟수 줄이기">−</button><u>' + x.n + '<small>번</small></u><button type="button" aria-label="횟수 늘리기">+</button>'; var t = h.querySelectorAll('button'); t[0].onclick = function () { if (busy) return; K.snd.tap(); cur = { b: x.b, i: x.b.length, up: C, q: x }; draw() }; t[1].onclick = function () { if (busy || x.n < 2) return; edit(); K.snd.tap(); x.n--; draw() }; t[2].onclick = function () { if (busy || x.n > 19) return; edit(); K.snd.tap(); x.n++; draw() }; w.appendChild(h); w.appendChild(bd); x.el = w; host.appendChild(w); body(bd, x.b, C, x); if (on && cur.i === i + 1) w.className += ' sl' }
      else { var e = el(x, 1); if (on && cur.i === i + 1) e.className += ' sl'; e.onclick = function () { if (busy) return; K.snd.tap(); cur = { b: b, i: i + 1, up: up, q: q }; draw() }; x.el = e; host.appendChild(e) }
    }); if (on && cur.i >= b.length) bar()
  }
  function draw() { var h = $('ls'); h.innerHTML = ''; body(h, P, null, null); var n = BOT.count(P); $('pn').textContent = '명령 ' + n + '개, 목표 ' + goal() + '개'; $('pn').className = n > goal() ? 'mo' : ''; $('bGo').disabled = $('bStep').disabled = !n; $('bDel').disabled = !n; if ($('bOut')) { $('bOut').disabled = !cur.up; $('bOut').style.visibility = cur.up ? '' : 'hidden' } }
  function mark(q, c) { document.querySelectorAll('.run,.bad').forEach(function (e) { e.classList.remove('run', 'bad') }); if (q && q.el) { q.el.classList.add(c || 'run'); q.el.scrollIntoView({ block: 'nearest' }) } }
  /* 다음 명령 하나. 돌려주는 것: 'go' 계속 · 'win' · 'end' · 까닭 */
  function one(d) { while (RN.i < RN.f.length && RN.f[RN.i].h) RN.i++; if (RN.i >= RN.f.length) return Promise.resolve(BOT.win(now.s) ? 'win' : 'end'); var q = RN.f[RN.i++].q, r = BOT.act(now.s, q.k), bad = !/ok|turn|pass/.test(r); mark(q, bad ? 'bad' : 'run'); return anim(q.k, r, d).then(function () { return bad ? r : BOT.win(now.s) ? 'win' : 'go' }) }
  function begin(p) { reset(); if ($('app').dataset.p === 'play') hint(); RN = { f: BOT.flat(p), i: 0 } }
  function locks(b) { busy = b; $('bGo').textContent = b ? '달려요' : '출발';['bGo', 'bStep', 'bDel', 'bClr'].forEach(function (i) { $(i).disabled = b }); if (!b) draw() }
  function go() { if (busy || !P.length) return; K.hush(); begin(P); locks(true); var me = run, d = RN.f.length > 24 ? .24 : .4; (function lp() { one(d).then(function (r) { if (me !== run) return; r === 'go' ? lp() : end(r) }) })() }
  function step() { if (busy || !P.length) return; K.hush(); if (!RN) begin(P); busy = true; var me = run; one(.4).then(function (r) { if (me !== run) return; busy = false; if (r !== 'go') { locks(true); end(r) } }) }
  function end(r) {
    var me = run; if (r === 'win') {
      var n = BOT.count(P), g = goal(), s = n <= g ? 3 : n <= g + 2 ? 2 : 1, id = TOWN[lv].id, last = lv === TOWN.length - 1, nx = TOWN[lv + 1], h = Object.keys(now.s.H).length; db.st[id] = Math.max(db.st[id] || 0, s); db.save(); mark(); cheer(); note(h > 1 ? '집 ' + h + '곳에 모두 배달했어요' : '상자가 집에 잘 도착했어요'); return K.wait(.9).then(function () {
        if (me !== run) return; locks(false); RN = null; fl = 0; K.snd.win();
        K.dlg({ cls: 'win', nl: !(last || nx.c !== ch), pre: '<span class="big">' + K.star(s) + '</span>', t: s > 2 ? '배달 성공!' : '배달했어요', h: s > 2 ? '<p>목표 ' + g + '개 안에 ' + (n < g ? n + '개로 ' : '') + '해냈어요.</p>' : '<p>명령 ' + n + '개를 썼어요. <b>' + g + '개</b>로 줄이면 별이 셋이에요.</p><p class="tip">' + shorter() + '</p>',
          b: [last ? ['마을 고르기', home] : [nx.c !== ch ? "다음 묶음 '" + CHAP[nx.c] + "'" : '이어서 ' + (lv + 2) + '번 마을', function () { open(lv + 1) }]].concat(s < 3 ? [['명령 줄여 보기', function () { reset(); hint() }]] : []).concat(last ? [] : [['마을 고르기', home]]), x: home })
      })
    }
    var w = left(r); fl++; note(w[0], w[1], 1); return K.wait(r === 'end' ? .9 : 1.3).then(function () { if (me !== run) return; var q = RN.f[RN.i - 1].q; reset(); RN = null; locks(false); if (fl > 1) $('sub').innerHTML = w[1] + '<br><b>힌트 하나 더</b> ' + TOWN[lv].h2; K.layout(); if (r !== 'end') mark(q, 'bad') })
  }
  function cheer() { var me = run; K.tw(.9, function (t) { if (me !== run) return; R.b.position.y = Math.abs(Math.sin(t * Math.PI * 2)) * .3; R.b.rotation.y = K.ease.io(t) * Math.PI * 2 }) }
  $('bGo').onclick = function () { K.snd.on(); go() }; $('bStep').onclick = function () { K.snd.on(); step() }; $('bDel').onclick = del; $('bClr').onclick = function () { if (busy || !P.length) return; edit(); K.snd.tap(); P = []; cur = { b: P, i: 0, up: null }; hint(); draw() };
  K.on.key = function (e) { if ($('app').dataset.p !== 'play' || busy) return; var k = { ArrowUp: 'F', ArrowLeft: 'L', ArrowRight: 'R' }[e.key]; if (k) add(k); else if (e.key === 'Backspace' || e.key === 'Delete') del(); else return; e.preventDefault() };
  /* ===== 어디에 멈출까 ===== */
  function show(b) { var h = document.createElement('span'); h.className = 'gs'; (function f(g, b) { b.forEach(function (x) { if (x.k === 'W') { var w = document.createElement('span'); w.className = 'w'; w.innerHTML = '<span class="h">' + ic('W') + x.n + '번</span>'; g.appendChild(w); f(w, x.b); x.el = w } else { x.el = el(x); g.appendChild(x.el) } }) })(h, b); $('ps').innerHTML = ''; $('ps').appendChild(h) }
  var FIELD = { n: '넓은 마당', m: ['......', '......', '..S...', '......', '......'], d: 0 };
  var GW = ['고른 곳은 왼쪽과 오른쪽을 바꾸어 돈 자리예요. 로봇이 보는 쪽에서 생각해요', '고른 곳은 앞으로를 한 번 덜 센 자리예요', '고른 곳은 앞으로를 한 번 더 센 자리예요', '고른 곳은 도는 명령 하나를 빠뜨린 자리예요', '고른 곳은 되풀이를 한 번 더 센 자리예요', '고른 곳은 첫 번째로 도는 쪽을 반대로 본 자리예요'];
  function guess() {
    clear(); var X, tg = K.grp(), G = K.enter({ cam: { at: [0, .3, 0], w: innerWidth < innerHeight ? 11.4 : 12.4, h: 9.4, az: .12, pol: .7 }, tap: function () { var p = K.floor(.1); if (!p || !X.c) return; X.c.forEach(function (c, i) { var q = XY(c[0], c[1]); if (Math.hypot(q.x - p.x, q.z - p.z) < S * .6) say(i) }) } }); X = K.xs = { r: 0, s: 0 }; X.say = say; G.add(tg); next();
    function rnd(r) { var a = Math.random, A = ['F', 'L', 'R'], s = ''; if (r < 3) { var n = 4 + r; s = 'F'; while (s.length < n) { var c = A[a() * 5 < 3 ? 0 : a() < .5 ? 1 : 2]; if (/[LR]$/.test(s) && c !== 'F') c = 'F'; s += c } return s } var t = a() < .5 ? 'L' : 'R', u = t === 'L' ? 'R' : 'L'; return [2 + (a() * 2 | 0) + '(F)' + t + '2(F)', '2(FF' + t + ')F', '2(F' + t + 'F' + u + ')', '3(F' + t + ')F', 'F' + t + '2(F)' + u + 'F'][a() * 5 | 0] }
    function endOf(L, s) { var r = BOT.sim(L, BOT.parse(s)); return r.e === 'end' ? [r.s.x, r.s.z] : null }
    function next() {
      run++; RN = null; X.d = 0; K.clear(tg); var L = Object.assign({}, FIELD, { d: X.r < 2 ? 0 : Math.random() * 4 | 0 }), s, a, c, i = 0;
      do { s = rnd(X.r); a = endOf(L, s); c = []; if (a) { [s.replace(/[LR]/g, function (q) { return q === 'L' ? 'R' : 'L' }), s.replace('F', ''), s + 'F', s.replace(/[LR]/, ''), s.replace(/\d/, function (d) { return +d + 1 }), s.replace(/L|R/, function (q) { return q === 'L' ? 'R' : 'L' })].forEach(function (m, mi) { var e = endOf(L, m); if (e && e + '' !== a + '' && !c.some(function (z) { return z + '' === e + '' }) && e + '' !== '2,2') { e.why = mi; c.push(e) } }) } } while (++i < 300 && (!a || a + '' === '2,2' || c.length < 2 || !/[LR]/.test(s)));
      c = K.shuf(c).slice(0, 2).concat([a]); c.sort(function (p, q) { return p[0] - q[0] || p[1] - q[1] }); X.c = c; X.ok = c.indexOf(a); X.p = BOT.parse(s); put(L); G.add(tg); view1();
      c.forEach(function (e, i) { var p = XY(e[0], e[1]), g = K.cyl(.6, .6, .05, M('#FFC857'), p.x, .1, p.z, 36), t = K.text('ㄱㄴㄷ'[i], { s: .95, bg: '#17264A', c: '#fff', top: 1, sq: 1 }); t.position.set(p.x, .95, p.z); tg.add(g, t) }); ask('명령을 다 하면 어디에 멈출까요?', ['ㄱ', 'ㄴ', 'ㄷ'].map(function (t, i) { return [t, function () { say(i) }] }))
    }
    function view1() { K.view.az = K.view.az0 } function ask(t, l) { K.px(t + ' <em>' + (X.r + 1) + '/6</em>', '', l); show(X.p); K.layout() }
    function say(i) { if (X.d) return; X.d = 1; var ok = i === X.ok, me; if (ok) X.s++; K.snd.tap(); ask('로봇이 가 볼게요', []); RN = { f: BOT.flat(X.p), i: 0 }; me = run; (function lp() { one(.4).then(function (r) { if (me !== run) return; if (r === 'go') return lp(); mark(); ok ? K.snd.ok() : K.snd.no(); if (ok) cheer(); if (!ok) K.tell(GW[X.c[i].why], 'bad', 6000); ask(ok ? '맞아요, <b>' + 'ㄱㄴㄷ'[i] + '</b>에 멈췄어요!' : '로봇은 <b>' + 'ㄱㄴㄷ'[X.ok] + '</b>에 멈췄어요', [[X.r < 5 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 6) next(); else K.fin(db, 'gu', X.s >= 5 ? 3 : X.s >= 3 ? 2 : 1, '명령을 잘 따라갔어요', '<p>여섯 번 가운데 ' + X.s + '번 맞혔어요. 돌 때는 로봇이 보는 쪽을 먼저 생각해요.</p>', guess) }, 'go'], ['다시 보기', function () { K.snd.tap(); run++; X.d = 0; reset(); X.s -= ok ? 1 : 0; say(i) }]]) }) })() }
  }
  /* ===== 고장 난 명령 ===== */
  var FX = [0, 1].map(function (c) { return TOWN.map(function (t, i) { return i }).filter(function (i) { var t = TOWN[i], n = BOT.count(BOT.parse(t.s)); return t.c === c && n > 5 && n < 11 && (!c || /\(.*[LR].*\)/.test(t.s)) }) });
  function fix() {
    clear(); var X, G = K.enter({ cam: { at: [0, .4, -.2], w: 10, h: 7, az: .22, pol: .8 } }), LV = K.shuf(FX[0]).slice(0, 2).concat(K.shuf(FX[1]).slice(0, 3)); X = K.xs = { r: 0, m: 0 }; next();
    function next() {
      run++; RN = null; var L = TOWN[LV[X.r]], i = 0, p, l, q, k; do { p = BOT.parse(L.s); l = []; (function f(b) { b.forEach(function (x) { x.b ? f(x.b) : l.push(x) }) })(p); q = l[Math.random() * l.length | 0]; k = q.k; if (!/[FLR]/.test(k)) continue; X.was = q; X.ans = k; q.k = 'FLR'.replace(k, '')[Math.random() * 2 | 0]; if (BOT.sim(L, p).e !== 'win' && uniq(L, l, p) === 1) break } while (++i < 200); X.L = L; X.p = p; X.l = l; X.old = l.map(function (x) { return x.k }); X.s = null; X.at = null; X.d = 0; put(L); var w = L.m[0].length * S, tall = innerWidth < innerHeight; K.cam({ at: [0, .4, -.2], w: w + (tall ? 1.6 : 4), h: Math.max(L.m.length * S * .8 + 2.6, 4.6), az: .22, pol: .8 }); ui('명령 하나가 잘못되었어요. 찾아서 바꿔요')
    }
    function uniq(L, l, p) { var n = 0; l.forEach(function (x) { var o = x.k; 'FLRUD'.split('').forEach(function (k) { if (k === o) return; x.k = k; if (BOT.sim(L, p).e === 'win') n++ }); x.k = o }); return n }
    /* 고치기 전에 돌려 보는 것은 헛걸음이 아님. 멈춘 명령은 빨갛게 남겨 둠 */
    function fresh() { X.at = null; if (RN) { RN = null; reset() } }
    function ui(t) {
      K.px(t + ' <em>' + (X.r + 1) + '/5</em>', '', X.d ? [[X.r < 4 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 5) next(); else K.fin(db, 'fx', X.m <= 1 ? 3 : X.m <= 4 ? 2 : 1, '로봇을 모두 고쳤어요', '<p>' + (X.m ? '잘못 고친 것은 ' + X.m + '번이었어요.' : '한 번도 잘못 고치지 않았어요.') + ' 한 걸음씩 따라가면 어디까지 맞고 어디부터 어긋났는지 보여요.</p>', fix) }, 'go']] : 'FLR'.split('').map(function (k) { return [ic(k) + NM[k], function () { if (busy) return; if (!X.s) { K.tell('먼저 바꿀 명령을 눌러요'); return } K.snd.tap(); fresh(); var j = X.l.indexOf(X.s); X.l.forEach(function (x, i) { x.k = X.old[i] }); X.l[j].k = k; ui('바꿨으면 출발해 봐요') }, 'gp ' + k] }).concat([['한 걸음씩', step2], ['출발', test, 'go']])); show(X.p); X.l.forEach(function (x, i) { x.el.classList.toggle('sl', x === X.s); x.el.classList.toggle('bad', x === X.at); x.el.tabIndex = 0; x.el.setAttribute('role', 'button'); if (x.k !== X.old[i]) x.el.classList.add('ch'); x.el.onclick = function () { if (busy || X.d) return; K.snd.tap(); fresh(); X.s = x; ui('어떤 명령으로 바꿀까요?') }; x.el.onkeydown = function (e) { if (e.key === 'Enter') x.el.onclick() } }); K.layout()
    }
    function end2(r) {
      if (r === 'win') { mark(); X.d = 1; X.s = null; var i = X.l.findIndex(function (x, i) { return x.k !== X.old[i] }); cheer(); K.snd.ok(); K.hush(); RN = null; ui('고쳤어요! ' + K.jo(NM[X.old[i]], '을', '를') + ' ' + K.jo(NM[X.l[i].k], '으로', '로') + ' 바꾸었어요'); return }
      var tried = X.l.some(function (x, i) { return x.k !== X.old[i] }), q = r === 'end' ? null : RN.f[RN.i - 1].q, me = run; if (tried) X.m++; busy = true; K.tell(r === 'end' ? '명령은 끝났는데 배달하지 못한 상자가 있어요' : WHY[r], 'bad', 4200); K.wait(1.3).then(function () { if (me !== run) return; busy = false; reset(); RN = null; X.at = q; ui(q ? '빨간 명령에서 멈췄어요. 거기나 그 앞을 살펴요' : '어느 명령부터 길을 벗어났을까요?') })
    }
    function begin2() { reset(); X.at = null; X.l.forEach(function (x) { x.el.classList.remove('bad') }); RN = { f: BOT.flat(X.p), i: 0 } }
    function step2() { if (busy || X.d) return; K.snd.on(); K.hush(); if (!RN) begin2(); busy = true; var me = run; one(.34).then(function (r) { if (me !== run) return; busy = false; if (r !== 'go') end2(r) }) }
    function test() { if (busy || X.d) return; K.snd.on(); K.hush(); busy = true; begin2(); var me = run; (function lp() { one(.34).then(function (r) { if (me !== run) return; if (r === 'go') return lp(); busy = false; end2(r) }) })() }
    X.test = test
  }
  function clear() { run++; busy = false; RN = null; K.hush() }
  function pick(c) {
    ch = c; $('ch').innerHTML = ''; CHAP.forEach(function (t, i) { var b = document.createElement('button'), l = TOWN.filter(function (q) { return q.c === i }), n = l.filter(function (q) { return db.st[q.id] }).length; b.type = 'button'; b.setAttribute('aria-pressed', i === c); b.innerHTML = '<b>' + t + '</b><small>' + (n === l.length ? '모두 배달' : n ? l.length + '곳 가운데 ' + n + '곳' : (i * 10 + 1) + '~' + (i * 10 + 10) + '번') + '</small>'; b.onclick = function () { K.snd.on(); K.snd.tap(); pick(i) }; $('ch').appendChild(b) });
    $('rm').innerHTML = ''; TOWN.forEach(function (t, i) { if (t.c !== c) return; var b = document.createElement('button'); b.type = 'button'; b.className = db.st[t.id] ? 'y' : ''; b.innerHTML = '<i>' + (i + 1) + '</i><b>' + t.n + '</b>' + K.star(db.st[t.id] || 0); b.onclick = function () { K.snd.on(); K.snd.tap(); open(i) }; $('rm').appendChild(b) }); K.layout()
  }
  function home() {
    clear(); K.page('home'); K.acts($('tb'), [['배달하기', home], ['어디에 멈출까', guess], ['고장 난 명령', fix]], 0); pick(ch);
    var SHOW = TOWN.filter(function (t) { return t.id === 10 })[0]; put(SHOW); var tall = innerWidth < innerHeight; K.cam({ at: tall ? [0, 1.2, 0] : [-2.6, 1.5, 0], w: tall ? 11 : 18, h: tall ? 6.4 : 8.6, az: -.3, pol: 1.02 }); K.orbit.az = .7; K.orbit.pol = [.6, 1.35]; var me = run, f = BOT.flat(BOT.parse(SHOW.s)).filter(function (x) { return !x.h }), i = 0; (function lp() { K.wait(i ? .12 : 1).then(function () { if (me !== run) return; if (i >= f.length) { i = 0; return K.wait(1.6).then(function () { if (me === run) { reset(); lp() } }) } var k = f[i++].q.k; return anim(k, BOT.act(now.s, k), .5, 1).then(function () { if (me === run) lp() }) }) })()
  }
  K.frame(function () { if (!R) return; R.bulb.material.emissiveIntensity = .6 + Math.sin(K.t * 5) * .5; var b = (K.t % 3.4) < .12 ? .15 : 1; R.eye.forEach(function (e) { e.scale.y = b }); R.arr.position.x = .74 + Math.sin(K.t * 4) * .05; if (now) Object.keys(now.b).forEach(function (k) { var o = now.b[k]; if (o.parent === box && !now.s.ok[k] && now.s.h !== k) o.position.y = .1 + Math.abs(Math.sin(K.t * 2)) * .06 }) });
  K.start({ fov: 30, quit: home, init: function () { W = K.grp(); box = K.grp(); K.scene.add(W, box); K.sky({ sky: ['#5FB9EA', '#A9DDF0', '#E8F7F2'], fog: ['#D6F0F2', 20, 110], hemi: ['#DDF1FF', '#8FB07A', 1.25], sun: ['#FFF1D2', 2.5, [-6, 11, 7]], area: 11 }); for (var i = 0; i < 6; i++) { var c = K.prop.cloud(1.6 + i % 3 * .5, i + 2); c.position.set([-19, -9, 3, 14, 22, -26][i], [4, 7, 8.5, 6, 3, 8][i] - 3, -22 - i % 2 * 5); W.add(c) } K.snd.music({ sp: .19, b: [48, 53, 55, 48], m: [72, 0, 76, 79, 0, 76, 72, 0, 74, 0, 77, 81, 0, 79, 77, 0, 76, 0, 72, 0], ty: 'square' }); home() } });
  window.GAME = { pick: pick, open: open, home: home, guess: guess, fix: fix, st: db, n: TOWN.length, load: function (s) { P = BOT.parse(s); cur = { b: P, i: P.length, up: null }; draw() }, go: go, step: step, add: add, del: del, get P() { return P }, get busy() { return busy }, get now() { return now } }
})();
