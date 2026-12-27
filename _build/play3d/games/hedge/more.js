  /* ===== 내 자리 찾기: 제자리에서 둘러보고 지도의 가·나·다·라 가운데 고르기 ===== */
  function where() {
    clear(); var L = [0, 1, 2, 3, 4, 5], X = K.xs = { r: 0, s: 0, say: say }; next();
    function next() {
      clear(); var m = mazeOf(LV[L[X.r]]), A = [], x, y; for (y = 0; y < m.h; y++) for (x = 0; x < m.w; x++) if (!lmAt(m, x, y) && distTo(m, m.st)[[x, y]] !== undefined) A.push([x, y, sight(m, x, y)]); m.fl = []; A = K.shuf(A); var P4 = [];
      A.sort(function (a, b) { return /[a-z]/.test(b[2]) - /[a-z]/.test(a[2]) }); A.forEach(function (c) { if (P4.length < 4 && P4.every(function (q) { return q[2] !== c[2] && Math.abs(q[0] - c[0]) + Math.abs(q[1] - c[1]) > 1 })) P4.push(c) }); var me = P4[0]; P4 = K.shuf(P4); X.ok = P4.indexOf(me); X.p = P4; X.d = 0; X.w = 0; X.m = m; S = { m: m, x: me[0], y: me[1], a: K.shuf([0, 1, 2, 3].filter(function (d) { return m.o[me[1]][me[0]] >> d & 1 }))[0] * P / 2, still: 1 }; garden(m); K.page('play'); walkMode(); ui(); stand(); K.cam({}, true)
    }
    function ui() { hud({ n: '내 자리 찾기 ' + (X.r + 1) + '/6', t: '여기는 어디일까요?', m: map(X.m, { ab: X.p }), s: '한 바퀴 돌며 트인 쪽과 칸 수, 볼거리를 지도와 견주어요', b: X.p.map(function (_, i) { return ['가나다라'[i], function () { say(i) }, 'q'] }), c: 'tn' }) }
    /* 한 자리에서 네 방향으로 보이는 것: [트인 칸 수, 볼거리] */
    function see(c) { return [0, 1, 2, 3].map(function (d) { var n = 0, a = c[0], b = c[1], l; while (X.m.o[b][a] >> d & 1) { a += DX[d]; b += DY[d]; n++; l = lmAt(X.m, a, b); if (l) return [n, LMK[l[0]]] } return [n, ''] }) }
    function tale(v) { return v[1] ? v[0] + '칸 앞에 ' + K.jo(v[1], '이', '가') + ' 보여요' : v[0] ? v[0] + '칸 트여 있어요' : '막혀 있어요' }
    /* 고른 자리와 진짜 자리가 가장 뚜렷하게 다른 쪽: 볼거리 → 트임 → 칸 수 */
    function differ(i) { var a = see(X.p[X.ok]), b = see(X.p[i]), best = -1, s = -1; [0, 1, 2, 3].forEach(function (d) { var v = a[d][1] !== b[d][1] ? 3 : !a[d][0] !== !b[d][0] ? 2 : a[d][0] !== b[d][0] ? 1 : 0; if (v > s) { s = v; best = d } }); return [best, a[best], b[best]] }
    function say(i) {
      if (X.d) return; if (i !== X.ok) { X.w = 1; K.snd.no(); var q = differ(i), b = $('hb').children[i]; if (b) { b.disabled = true; b.style.opacity = .4 } K.tell(K.jo('가나다라'[i], '이라면', '라면') + ' ' + DN[q[0]] + '쪽은 ' + tale(q[2]) + '. 지금 그런가요?', 'bad', 5600); return }
      X.d = 1; if (!X.w) X.s++; K.hush(); K.snd.ok(); var o = X.ok === 0 ? 1 : 0, S1 = {}, t; X.p.forEach(function (_, j) { if (j !== X.ok) { var q = differ(j); S1[q[0]] = q[1] } }); t = Object.keys(S1).slice(0, 2).map(function (d) { return DN[d] + '쪽은 ' + tale(S1[d]) });
      hud({ n: '내 자리 찾기 ' + (X.r + 1) + '/6', t: '맞아요! ' + '가나다라'[X.ok] + ' 자리예요', m: map(X.m, { ab: X.p, yes: X.ok }), s: t.join('. ') + '. 다른 자리에서는 그렇지 않아요', b: [[X.r < 5 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 6) next(); else K.fin(db, 'wh', X.s > 4 ? 3 : X.s > 2 ? 2 : 1, '내 자리를 잘 찾았어요', '<p>여섯 번 가운데 ' + X.s + '번을 한 번에 맞혔어요.</p>', where) }, 'go']], c: 'tn' })
    }
  }
  /* ===== 방위대로 걷기: 넓은 마당에서 말대로 걸어 보물 찾기 ===== */
  /* 여섯 길: [출발 x, y, 보는 쪽], [[방위, 칸]…], 볼거리에서 세기]. 처음 보는 쪽은 첫 방위와 다르게 */
  function mkDig(LL) {
    var N = [1, 2, 2, 3, 2, 3], r = function (n) { return Math.random() * n | 0 };
    return N.map(function (n, i) {
      for (; ;) {
        var o = i > 3 ? LL[r(3)] : 0, st = [r(7), r(7)], a = o ? [o[1], o[2]] : st.slice(), s = [], d = r(4), ok = !LL.some(function (l) { return i > 3 && l[1] === st[0] && l[2] === st[1] }), k;
        for (k = 0; k < n; k++) { var c = 1 + r(k ? 3 : 4); s.push([d, c]); a[0] += DX[d] * c; a[1] += DY[d] * c; if (a[0] < 0 || a[1] < 0 || a[0] > 6 || a[1] > 6) ok = 0; d = (d + (r(2) ? 1 : 3)) % 4 }
        if (!ok || i > 3 && LL.some(function (l) { return l[1] === a[0] && l[2] === a[1] }) || Math.abs(a[0] - st[0]) + Math.abs(a[1] - st[1]) < 2) continue; return [[st[0], st[1], (s[0][0] + 1 + r(3)) % 4], s, o ? o[0] : 0]
      }
    })
  }
  function byDir() {
    var LL = [['clock', 3, 2], ['mill', 1, 1], ['fountain', 5, 4]], Q = mkDig(LL), X = K.xs = { r: 0, s: 0, dig: dig }; clear(); next();
    function next() { clear(); var q = Q[X.r], m = blank(7, 7), x, y, o = q[0].slice(); m.nog = 1; m.th = [0, 2, 1][X.r % 3]; for (y = 0; y < 7; y++) for (x = 0; x < 7; x++)[1, 2].forEach(function (d) { openW(m, x, y, d) }); if (q[2]) m.lm = LL; X.q = q; X.w = 0; X.d = 0; if (q[2]) o = LL.filter(function (l) { return l[0] === q[2] })[0].slice(1); q[1].forEach(function (s) { o[0] += DX[s[0]] * s[1]; o[1] += DY[s[0]] * s[1] }); X.t = o; S = { m: m, x: q[0][0], y: q[0][1], a: q[0][2] * P / 2, at: function () { } }; garden(m, 1); K.page('play'); walkMode(); ui(); stand(); K.cam({}, true) }
    function word() { var q = X.q; return (q[2] ? LMK[q[2]] + '에서 ' : '') + q[1].map(function (s) { return DN[s[0]] + '쪽으로 ' + s[1] + '칸' }).join(', ') }
    function ui() { hud({ n: '방위대로 걷기 ' + (X.r + 1) + '/6', t: word(), s: X.q[2] ? '먼저 ' + K.jo(LMK[X.q[2]], '을', '를') + ' 찾아요. 그 자리에서 센 곳에 보물이 있어요' : '바닥의 큰 네모 하나가 한 칸이에요', b: [['여기를 파 볼래요', function () { dig() }, 'go'], ['처음 자리로', function () { K.snd.tap(); if (S.mv || X.d) return; S.x = X.q[0][0]; S.y = X.q[0][1]; S.a = X.q[0][2] * P / 2; stand() }]], c: 'on' }) }
    function spot() { var q = X.q, o = q[2] ? LL.filter(function (l) { return l[0] === q[2] })[0].slice(1) : q[0], x = S.x - o[0], y = S.y - o[1], t = []; if (y) t.push(DN[y < 0 ? 0 : 2] + '쪽으로 ' + Math.abs(y) + '칸'); if (x) t.push(DN[x > 0 ? 1 : 3] + '쪽으로 ' + Math.abs(x) + '칸'); return (q[2] ? LMK[q[2]] : '처음 자리') + (t.length ? '에서 ' + t.join(', ') + ' 간 곳이에요' : '예요') }
    function dig() { if (X.d || S.mv) return; if (S.x !== X.t[0] || S.y !== X.t[1]) { X.w++; K.snd.no(); K.tell('여기에는 없어요. 지금 있는 곳은 ' + spot() + '. 말한 길과 견주어 봐요', 'bad', 5600); return } X.d = 1; if (!X.w) X.s++; K.snd.ok(); var c = K.grp(K.rbox(.8, .42, .5, .05, M('#A86B35'), 0, .21, 0), K.box(.1, .44, .52, M('#F0C24B'), 0, .22, 0), K.rot(K.rbox(.8, .2, .5, .08, M('#8A5227'), 0, .56, -.2), -.9)), d = dirOf(), i; for (i = 0; i < 9; i++) c.add(K.sph(.09, M('#FFD23A', { metalness: .6, roughness: .3 }), (i % 3 - 1) * .2, .45, ((i / 3 | 0) - 1) * .13, 12)); c.position.set(wx(S.x) + DX[d] * 1.5, 0, wx(S.y) + DY[d] * 1.5); c.rotation.y = -S.a; W.fg.add(c); K.tw(.6, function (t) { c.position.y = -.8 + t * .8 }, 'back'); K.burst(c.position.clone().setY(1), ['#FFD23A', '#fff', '#D23B2E'], 26, { v: 3 }); hud({ n: '방위대로 걷기 ' + (X.r + 1) + '/6', t: '보물을 찾았어요!', s: word() + '. 내가 돌아서도 방위는 그대로예요', b: [[X.r < 5 ? '이어서' : '결과 보기', function () { K.snd.tap(); if (++X.r < 6) next(); else K.fin(db, 'dr', X.s > 4 ? 3 : X.s > 2 ? 2 : 1, '방위를 따라 잘 걸었어요', '<p>여섯 번 가운데 ' + X.s + '번을 한 번에 찾았어요.</p>', byDir) }, 'go']] }) }
  }
  /* ===== 내 미로 만들기 ===== */
  function mine() {
    clear(); var m = blank(5, 5), X = K.xs = { m: m, flip: flip, go: go, auto: auto }, i; if (db.my) m.o = JSON.parse(db.my); else for (i = 0; i < 25; i++)[1, 2].forEach(function (d) { openW(m, i % 5, i / 5 | 0, d) }); m.t = '내 미로'; m.fl = [[4, 4], [0, 0]]; S = { top: 1, demo: 1, m: m }; K.page('play'); $('cp').hidden = true; show(); K.camera.fov = 40; K.cam({ at: [6.25, 0, 6.6], w: 16, h: 15, az: .35, pol: .7, k: 6 }, true); K.orbit.on = true; K.orbit.az = 1.2; K.orbit.pol = [.3, 1.3]; K.orbit.zoom = [.8, 1.6];
    function show() { garden(m); var q = 40, s = '', x, y, k = function (a, b, c, d, r, t) { return '<rect x="' + a + '" y="' + b + '" width="' + c + '" height="' + d + '" fill="#0000" data-e="' + r + '" tabindex="0" role="button" aria-label="' + t + '"/>' }; for (y = 0; y < 5; y++) for (x = 0; x < 5; x++) { if (x < 4) s += k(x * q + 28, y * q + 5, 24, 30, [x, y, 1], y + 1 + '째 줄 ' + (x + 1) + '째 칸 오른쪽 울타리'); if (y < 4) s += k(x * q + 5, y * q + 28, 30, 24, [x, y, 2], y + 1 + '째 줄 ' + (x + 1) + '째 칸 아래 울타리') } hud({ n: '내 미로 만들기', t: '칸 사이를 눌러 울타리를 심어요', m: map(m, { ed: 1, start: 1, x: s }), s: '', b: [['저절로 만들기', auto], ['모두 비우기', function () { K.snd.tap(); for (var i = 0; i < 25; i++)[1, 2].forEach(function (d) { openW(m, i % 5, i / 5 | 0, d) }); show() }], ['들어가 보기', go, 'go']] }); m.st[2] = [0, 1].filter(function (d) { return canGo(m, 0, 4, d) })[0] || 0;[].forEach.call($('mp').querySelectorAll('[data-e]'), function (e) { var f = function () { K.snd.on(); flip.apply(0, e.dataset.e.split(',').map(Number)) }; e.onclick = f; e.onkeydown = function (v) { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); f() } } }) }
    function flip(x, y, d) { var on = m.o[y][x] >> d & 1; openW(m, x, y, d, on); on ? K.snd.put() : K.snd.tap(); keep(); show() } function keep() { db.my = JSON.stringify(m.o); db.save() }
    function auto() { K.snd.tap(); m.o = blank(5, 5).o; carve(m, K.rnd(Math.random() * 1e6 | 0)); keep(); show() }
    function go() { var b = bestOf(m); if (b < 0) { K.snd.no(); K.tell('갇힌 곳이 있어요. 깃발과 문까지 길이 이어지게 울타리를 뽑아요', 'bad', 3400); return } K.snd.tap(); keep(); open(0, m) }
  }
