  /* ---- 2학기 활동(2026-12-27). 답이 두 자리면 고르지 않고 숫자를 눌러 씀(pad) ---- */
  function bl(n) { return '<i class="bk"></i>'.repeat(n || 1) }
  function eqx(L) { return L.map(x => typeof x === 'number' ? dg(x) : x === '_' ? bl() : x === '__' ? '<span class="dn">' + bl(2) + '</span>' : op(x)).join('') }
  function pad(e, ans, cx, cy, c, k, my, right, wrong) {
    var B = [].slice.call(e.querySelectorAll('.bk')), t = String(ans), s = '', lock = 0, P = spots(10, cx, cy, 132 * k, 172 * k, c, 0);
    function draw() { B.forEach((b, i) => { b.innerHTML = s[i] == null ? '' : dg(+s[i]); b.classList.toggle('in', s[i] != null); b.classList.toggle('on', i === s.length) }) } draw();
    B.forEach(b => b.onclick = () => { if (!lock) { s = s.slice(0, -1); draw() } });
    var N = P.map((q, n) => { var b = el('button', 'nc', q[0], q[1], dg(n)); b.style.setProperty('--s', k); b.setAttribute('aria-label', n); b.onclick = async () => { if (lock) return; s += n; draw(); if (s.length < t.length) return say(W.sino(n)); lock = 1; if (s === t) { B.forEach(x => x.classList.add('ok')); N.forEach(x => x.classList.add('dim')); await right() } else { no(e); await wrong(); if (!alive(my)) return; s = ''; draw(); lock = 0 } }; return b });
    SOL = wr => lock ? 0 : N[s.length < t.length - 1 || wr ? +t[s.length] : (+t[s.length] + 1) % 10]; N.kill = () => N.forEach(b => b.remove()); return N
  }
  function dots(n, y) { var d = el('div', 'dots', G.W / 2, y, '<i></i>'.repeat(n)); return i => d.children[i].className = 'on' }
  /* 10칸 상자의 자리 */
  function cell10(x, y, s) { return rng(0, 9).map(i => [x + (i % 5 - 2) * 1.68 * U * s, y + ((i < 5 ? -1 : 1) * .87 * .8 - .1) * U * s]) }
  /* 틀렸을 때 보여 주는 그림. 뺀 것은 흐리게 */
  function hint(o, y) {
    var X = [], p = G.p, k = 'straw', x = G.W / 2, s = p ? .6 : .78; function add(q, z, c) { var e = pic(k, q[0], q[1], z); if (c) e.classList.add(c); X.push(e); return e }
    if (o.h === 'row') { spots(o.n, x, y, p ? 86 : 150, 0, 9, 0).forEach((q, i) => add([q[0] + (o.cut || []).filter(c => i >= c).length * (p ? 8 : 34) - (o.cut || []).length * (p ? 4 : 17), q[1]], p ? .36 : .56, i >= o.n - (o.off || 0) ? 'half' : '')) }
    else if (o.h === 'box') { var bx = o.b ? x - (p ? 110 : 170) : x, C = cell10(bx, y, s); X.push(pic('tray', bx, y, s)); C.forEach((q, i) => { if (i < o.a) add(q, s * .6, i >= o.a - (o.off || 0) ? 'half' : ''); else if (o.ghost) { var g = el('i', 'gh', q[0], q[1]); g.style.width = g.style.height = 1.2 * U * s + 'px'; X.push(g) } }); if (o.b) spots(o.b, bx + (p ? 340 : 480), y, p ? 74 : 98, p ? 78 : 98, 3, 0).forEach(q => add(q, p ? .32 : .42)) }
    else { var z = p ? .34 : .37; if (o.b) { [o.a, o.b].forEach((n, i) => blocks(n, x + (i ? 1 : -1) * (p ? 200 : 330), y, z, 0, p ? 370 : 600).forEach(g => X = X.concat(g))) } else { var g = blocks(o.a, x, y, z, 0, p ? 760 : 900); X = g[0].concat(g[1]); g[0].slice(g[0].length - (o.off / 10 | 0)).concat(o.off % 10 ? g[1].slice(-(o.off % 10)) : []).forEach(e => e.classList.add('half')) } }
    return X
  }
  /* 식 만들기: 종류 → {L 식, t 답, v 읽는 말, h 그림} */
  var GEN = {
    m10() { var a = ri(1, 9); return { L: [a, '+', '_', '=', 10], t: 10 - a, v: W.eq(a, '+', 10 - a), h: { h: 'box', a: a, ghost: 1 } } },
    n10() { var a = ri(1, 9); return { L: ['_', '+', a, '=', 10], t: 10 - a, v: W.eq(10 - a, '+', a), h: { h: 'box', a: a, ghost: 1 } } },
    t10() { var b = ri(1, 9); return { L: [10, '-', b, '=', '_'], t: 10 - b, v: W.eq(10, '-', b), h: { h: 'box', a: 10, off: b } } },
    p3() { var a = ri(1, 5), b = ri(1, 7 - a), c = ri(1, 9 - a - b); return { L: [a, '+', b, '+', c, '=', '_'], t: a + b + c, v: W.is(a + b + c), h: { h: 'row', n: a + b + c, cut: [a, a + b] } } },
    m3() { var a = ri(5, 9), b = ri(1, a - 3), c = ri(1, a - b - 1); return { L: [a, '-', b, '-', c, '=', '_'], t: a - b - c, v: W.is(a - b - c), h: { h: 'row', n: a, cut: [a - b - c, a - c], off: b + c } } },
    s10() { var a = ri(1, 9), c = ri(1, 9), f = R() < .5, L = f ? [a, 10 - a, c] : [c, a, 10 - a]; return { L: [L[0], '+', L[1], '+', L[2], '=', '__'], t: 10 + c, v: W.makeok(10 + c), h: { h: 'box', a: 10, b: c } } },
    ad() { var a = ri(3, 9), b = ri(11 - a, 9); return { L: [a, '+', b, '=', '__'], t: a + b, v: W.eq(a, '+', b), h: { h: 'box', a: a, b: b } } },
    sb() { var b = ri(3, 9), t = ri(11, 9 + b); return { L: [t, '-', b, '=', '_'], t: t - b, v: W.eq(t, '-', b), h: { h: 'box', a: 10, b: t - 10, off: b } } },
    a1() { var t = ri(2, 9), d = ri(1, 7), e = ri(1, 9 - d); return ab(t * 10 + d, e, 1) },
    aa() { var a = ri(1, 7), b = ri(1, 9 - a); return ab(a * 10, b * 10, 1) },
    a2() { var a = ri(1, 7), b = ri(1, 9 - a), d = ri(1, 7), e = ri(1, 9 - d); return ab(a * 10 + d, b * 10 + e, 1) },
    b1() { var t = ri(2, 9), d = ri(2, 9), e = ri(1, d - 1); return ab(t * 10 + d, e) },
    bb() { var a = ri(3, 9), b = ri(1, a - 1); return ab(a * 10, b * 10) },
    b2() { var a = ri(3, 9), b = ri(1, a - 1), d = ri(2, 9), e = ri(1, d - 1); return ab(a * 10 + d, b * 10 + e) }
  };
  function ab(a, b, pl) { var t = pl ? a + b : a - b; return { a: a, b: b, pl: pl, L: [a, pl ? '+' : '-', b, '=', t > 9 ? '__' : '_'], t: t, v: W.makeok(t), h: pl ? { h: 'bl', a: a, b: b } : { h: 'bl', a: a, off: b } } }
  /* 고른 글 단추 */
  function texts(L, y, ans, my, right, wrong) { var lock = 0, p = G.p, B = L.map((t, i) => { var b = el('button', 'bt tx', p ? 400 : G.W / 2 + (i - (L.length - 1) / 2) * 430, p ? y + (i - (L.length - 1) / 2) * 104 : y, t); b.onclick = async () => { if (lock) return; lock = 1; if (i === ans) { B.forEach(x => x !== b && x.classList.add('dim2')); b.classList.add('ok2'); await right() } else { no(b); await wrong(); lock = 0 } }; return b }); SOL = wr => lock ? 0 : B[wr ? ans : (ans + 1) % B.length]; B.kill = () => B.forEach(b => b.remove()); return B }
  function clock(x, y, s, tag) { var e = el(tag || 'div', 'clo', x, y, clkh(0, 0)); e.style.width = 6.83 * U * s + 'px'; e.set = t => { e.t = t; e.querySelector('.hh').style.transform = 'rotate(' + t / 2 + 'deg)'; e.querySelector('.hm').style.transform = 'rotate(' + t * 6 + 'deg)' }; return e }
  var FP = { house: [['sqy', 0, 110, 1.75], ['trr', 0, -170, 2.05], ['cib', -78, 60, .5], ['cib', 78, 60, .5], ['sqb', 0, 190, .62]], train: [['sqb', -230, 0, 1.15], ['sqr', 0, 0, 1.15], ['sqy', 230, 0, 1.15], ['trg', -230, -190, 1], ['cir', -230, 150, .62], ['ciy', -40, 150, .62], ['ciy', 60, 150, .62], ['cir', 230, 150, .62]], rocket: [['sqg', 0, -40, 1.1], ['sqb', 0, 150, 1.1], ['trr', 0, -225, 1.15], ['try', -150, 190, .8], ['try', 150, 190, .8], ['ciy', 0, -40, .55]] };
  var K4 = ['straw', 'apple', 'mandarin', 'cookie'], UT = { ab: [0, 1], abb: [0, 1, 1], aab: [0, 0, 1], abc: [0, 1, 2] };
  Object.assign(T, {
    /* 1단원 */
    hund(o, my) {
      ask(W.h99()); var p = G.p, x = p ? 400 : 640, y = p ? 310 : 330, g = blocks(99, x, y, .72, 0, p ? 740 : 1000), n = badge(99, p ? 400 : 1370, p ? 760 : 250, .9), e = pic('cube', p ? 660 : 1370, p ? 760 : 560, 1.1, 'button'), lock = 0; n.classList.add('w2'); e.classList.add('wig'); e.setAttribute('aria-label', '낱개 1개');
      e.onclick = async () => { if (lock) return; lock = 1; e.classList.remove('wig'); var L = g[1], z = parseFloat(L[0].style.getPropertyValue('--s')), gx = 1.25 * U * z, last = g[0][8]; mv(e, parseFloat(L[8].style.left), parseFloat(L[8].style.top) - 1.32 * U * z, z); await say(sn(1)); if (!alive(my)) return; L.concat(e).forEach(q => q.classList.add('gone')); pic('rod', parseFloat(last.style.left) + gx, y, z); n.innerHTML = dg(100); n.classList.remove('w2'); n.classList.add('w3'); fin(W.h100(), my) }; SOL = () => lock ? 0 : e
    },
    gtlt(o, my) {
      var i = 0, p = G.p, X = [], on = dots(4, p ? 955 : 745); ask(W.gtq()); go();
      function go() {
        X.forEach(e => e.remove()); X = []; var a, b, lock = 0; do { a = ri(21, 99); b = i % 2 ? (a / 10 | 0) * 10 + ri(0, 9) : ri(21, 99) } while (a === b); var e = el('div', 'eq big', G.W / 2, p ? 110 : 100, dg(a) + '<i class="bk"></i>' + dg(b)), an = a > b ? '>' : '<'; X.push(e); [a, b].forEach((n, j) => blocks(n, G.W / 2 + (j ? 1 : -1) * (p ? 205 : 400), p ? 430 : 350, p ? .42 : .45, 0, p ? 380 : 720).forEach(g => X = X.concat(g)));
        var B = ['<', '>'].map((q, j) => { var c = el('button', 'nc op3', G.W / 2 + (j ? 110 : -110), p ? 780 : 610, op(q)); c.q = q; c.setAttribute('aria-label', q === '>' ? '왼쪽이 더 큼' : '오른쪽이 더 큼'); c.onclick = async () => { if (lock) return; lock = 1; if (q === an) { c.classList.add('ok'); e.children[1].outerHTML = op(q); on(i); $('q').textContent = scr(W.gtok(a, b)); await say(W.gtok(a, b)); await wait(250); if (!alive(my)) return; if (++i < 4) go(); else { SOL = 0; done() } } else { no(c); await say(W.hint10()); lock = 0 } }; return c }); X = X.concat(B); SOL = wr => lock ? 0 : B.find(c => (c.q === an) === !!wr)
      }
    },
    twin(o, my) {
      var n = ri(3, 7) * 2 + (o.odd ? 1 : 0), k = kd(), p = G.p, c = 0, s = p ? .42 : .54, gx = p ? 95 : 160, x0 = G.W / 2 - gx * (Math.ceil(n / 2) - 1) / 2; ask(W.twin()); var ln = rng(0, Math.ceil(n / 2) - 1).map(i => { var e = el('i', 'pr', x0 + gx * i, p ? 580 : 455); if (p) e.style.width = '84px'; return e });
      var E = spots(n, G.W / 2, p ? 190 : 140, p ? 120 : 170, p ? 120 : 135, p ? 5 : 8, 16).map(q => { var e = pic(k, q[0], q[1], s, 'button'); e.onclick = () => { if (e.m) return; e.m = 1; mv(e, x0 + gx * (c / 2 | 0), (p ? 580 : 455) + (c % 2 ? 1 : -1) * (p ? 52 : 62)); c++; say(nv(c)); if (c === n) setTimeout(q2, 700) }; return e }); SOL = () => E.find(e => !e.m);
      function q2() { if (!alive(my)) return; ask(W.twinq()); texts(['모두 짝이 있어요', '하나가 남아요'], p ? 830 : 670, o.odd ? 1 : 0, my, async () => { el('div', 'nb' + (n > 9 ? ' w2' : ''), G.W / 2, p ? 330 : 190, dg(n)).style.setProperty('--s', p ? .8 : 1); await fin(W.even(o.odd), my) }, async () => { ln[ln.length - 1].classList.add('on'); await say(W.twinno()) }) }
    },
    evod(o, my) {
      var lo = [1, 11, 21, 41, 61][ri(0, 4)], p = G.p, w = o.odd ? 1 : 0, c = 0, lock = 0; ask(W.evq(w)); var E = shuf(rng(lo, lo + 9)).map((n, i) => { var q = spots(10, G.W / 2, p ? 450 : 350, p ? 250 : 260, 220, p ? 3 : 5, 0)[i], b = el('button', 'nc w2', q[0], q[1], dg(n)); b.n = n; b.onclick = async () => { if (lock || b.m) return; if (n % 2 === w) { b.m = 1; b.classList.add('ok'); say(sn(n)).then(() => { if (alive(my) && c === 5 && $('nx').hidden) fin(W.evok(w), my) }); c++ } else { lock = 1; no(b); await say(W.evno()); lock = 0 } }; return b }); SOL = wr => lock ? 0 : E.find(b => !b.m && (b.n % 2 === w) === !!wr)
    },
    /* 2단원 */
    sum3(o, my) {
      var pl = o.o === '+', p = G.p, k = kd(), a, b, c; if (pl) { a = ri(1, 4); b = ri(1, 6 - a); c = ri(1, 9 - a - b) } else { a = ri(6, 9); b = ri(1, a - 4); c = ri(1, a - b - 1) } var m = pl ? a + b : a - b, t = pl ? m + c : m - c, E = [];
      if (pl) [a, b, c].forEach((n, j) => { var s = p ? .42 : .56, x = p ? 135 + j * 265 : 330 + j * 470, y = p ? 130 : 145; pic('plate', x, y, s); E.push(part(n, x, y - 5, s).map(q => pic(k, q[0], q[1], s * .54))) }); else { var L = spots(a, G.W / 2, p ? 150 : 140, p ? 145 : 165, 120, p ? 5 : 9, 0).map(q => pic(k, q[0], q[1], p ? .5 : .64)); E = [L.slice(0, a - b - c), L.slice(a - b, a), L.slice(a - b - c, a - b)] }
      var y1 = p ? 330 : 330, e1 = el('div', 'eq', G.W / 2, y1, eqx([a, o.o, b, o.o, c, '=', '_'])), e2 = el('div', 'eq work', G.W / 2, y1 + 130, eqx([a, o.o, b, '=', '_'])); ask(W.s31()); if (!pl) E[1].forEach(e => e.classList.add('half'));
      var B = pad(e2, m, G.W / 2, p ? 740 : 640, p ? 5 : 10, .9, my, async () => { await say(W.eq(a, o.o, b)); if (!alive(my)) return; B.kill(); if (!pl) E[2].forEach(e => e.classList.add('half')); e2.innerHTML = eqx([m, o.o, c, '=', '_']); ask(W.s32()); pad(e2, t, G.W / 2, p ? 740 : 640, p ? 5 : 10, .9, my, async () => { e1.innerHTML = eqx([a, o.o, b, o.o, c, '=', t]); return fin(W.eq(m, o.o, c), my) }, () => recount(pl ? [].concat(E[0], E[1], E[2]) : E[0], my)) }, () => recount(pl ? E[0].concat(E[1]) : E[0].concat(E[2]), my))
    },
    to10(o, my) {
      var n = nn(o.n), p = G.p, x = G.W / 2, y = p ? 220 : 190, s = p ? .98 : 1.12, C = cell10(x, y, s); pic('tray', x, y, s); C.slice(0, n).forEach(q => pic('straw', q[0], q[1], s * .62)); var H = C.slice(n).map(q => { var g = el('i', 'gh', q[0], q[1]); g.style.width = g.style.height = 1.2 * U * s + 'px'; return g }), e = el('div', 'eq', x, p ? 510 : 460, eqx([n, '+', '_', '=', 10])); ask(W.to10());
      pad(e, 10 - n, x, p ? 780 : 640, p ? 5 : 10, .92, my, async () => { H.forEach((h, i) => { h.remove(); var z = pic('straw', p ? 740 : 1500, p ? 430 : 360, s * .62); requestAnimationFrame(() => requestAnimationFrame(() => mv(z, C[n + i][0], C[n + i][1]))) }); await fin(W.eq(n, '+', 10 - n), my) }, () => recount(H, my))
    },
    from10(o, my) {
      var b = nn(o.n), p = G.p, x = G.W / 2, y = p ? 220 : 190, s = p ? .98 : 1.12, c = 0, C = cell10(x, y, s); pic('tray', x, y, s); ask(W.eat(b)); var E = C.map(q => { var e = pic('straw', q[0], q[1], s * .62, 'button'); e.onclick = () => { if (e.m || c >= b) return; e.m = 1; e.classList.add('gone'); say(W.num(++c)); if (c === b) setTimeout(q2, 700) }; return e }); SOL = () => c < b && E.find(e => !e.m);
      function q2() { if (!alive(my)) return; ask(W.left()); pad(el('div', 'eq', x, p ? 510 : 460, eqx([10, '-', b, '=', '_'])), 10 - b, x, p ? 780 : 640, p ? 5 : 10, .92, my, () => fin(W.eq(10, '-', b), my), () => recount(E.filter(e => !e.m), my)) }
    },
    mate(o, my) {
      var A = shuf([1, 2, 3, 4]).slice(0, 3), L = shuf(A.concat(A.map(x => 10 - x))), p = G.p, f = null, c = 0, lock = 0, P = spots(6, G.W / 2, p ? 450 : 350, p ? 230 : 280, 280, 3, 0); ask(W.mate()); var B = L.map((n, i) => { var b = el('button', 'nc', P[i][0], P[i][1], dg(n)); b.style.setProperty('--s', 1.4); b.n = n; b.onclick = async () => { if (lock || b.m) return; if (!f) { f = b; b.classList.add('pk1'); return say(W.sino(n)) } if (f === b) { f = null; b.classList.remove('pk1'); return } lock = 1; var g = f; f = null; if (g.n + n === 10) { [g, b].forEach(x => { x.m = 1; x.classList.remove('pk1'); x.classList.add('ok') }); await say(W.joinok(g.n, n)); if (!alive(my)) return; [g, b].forEach(x => x.classList.add('half')); if (++c === 3) return fin(W.mateok(), my) } else { no(b); await say(W.yet()); g.classList.remove('pk1') } lock = 0 }; return b });
      SOL = wr => { if (lock) return 0; var a = B.filter(b => !b.m); return f ? a.find(b => b !== f && (b.n + f.n === 10) === !!wr) || a.find(b => b !== f) : a[0] }
    },
    mk10(o, my) {
      var a = ri(1, 9), c, f = R() < .5, p = G.p; do c = ri(1, 9); while (c === a || c === 10 - a); var L = f ? [a, 10 - a, c] : [c, a, 10 - a], ans = f ? [0, 1] : [1, 2], h = new Set(), lock = 0, w = p ? 235 : 290, y = p ? 180 : 140; ask(W.mk10());
      var B = L.map((n, i) => { var b = el('button', 'nc', G.W / 2 + (i - 1) * w, y, dg(n)); b.style.setProperty('--s', 1.3); b.onclick = async () => { if (lock || h.has(i)) return; h.add(i); b.classList.add('pk1'); if (h.size < 2) return say(W.sino(n)); lock = 1; if (ans.every(x => h.has(x))) { ans.forEach(x => { B[x].classList.remove('pk1'); B[x].classList.add('ok') }); badge(10, G.W / 2 + (f ? -.5 : .5) * w, p ? 380 : 300, .56).classList.add('w2'); await say(W.joinok(a, 10 - a)); if (alive(my)) q2() } else { no(b); await say(W.yet()); h.clear(); B.forEach(x => x.classList.remove('pk1')); lock = 0 } }; return b }); [-.5, .5].forEach(x => { var e = el('div', 'eq', G.W / 2 + x * w, y, op('+')); e.style.height = '84px' });
      SOL = wr => lock ? 0 : B.find((b, i) => !h.has(i) && (ans.includes(i) === (!!wr || !h.size)));
      function q2() { ask(W.sum()); pad(el('div', 'eq', G.W / 2, p ? 530 : 440, eqx([10, '+', c, '=', '__'])), 10 + c, G.W / 2, p ? 790 : 640, p ? 5 : 10, .9, my, () => fin(W.makeok(10 + c), my), () => say(W.teen())) }
    },
    quiz(o, my) {
      var i = 0, tot = o.q || 4, p = G.p, X = [], on = dots(tot, p ? 958 : 745), old = ''; ask(W.calc()); go();
      function go() { X.forEach(e => e.remove()); var z, g = o.g[i % o.g.length]; do z = GEN[g](); while (z.L.join() === old); old = z.L.join(); var e = el('div', 'eq big' + (p && old.length > 9 ? ' sm' : ''), G.W / 2, p ? 130 : 120, eqx(z.L)), H = 0; X = [e]; X = X.concat(pad(e, z.t, G.W / 2, p ? 780 : 625, p ? 5 : 10, .92, my, async () => { on(i); await say(z.v); await wait(300); if (!alive(my)) return; if (++i < tot) go(); else { SOL = 0; done() } }, async () => { if (!H) { H = 1; X = X.concat(hint(z.h, p ? 430 : 368)) } await say(W.look()) })) }
    },
    /* 3단원 */
    corner(o, my) {
      var Q = shuf(['sqb', 'trr', 'ciy']), i = 0, p = G.p, X = [], s = p ? 3 : 2.75, go2 = el('button', 'bt', G.W / 2, p ? 880 : 690, '다 찾았어요'); ask(W.corner()); go();
      function go() { X.forEach(e => e.remove()); var k = Q[i], f = k.slice(0, 2), x = G.W / 2, y = p ? 420 : 320, w = PIC[k][0] * U * s, h = PIC[k][1] * U * s, C = { sq: [[.07, .07], [.93, .07], [.93, .93], [.07, .93]], tr: [[.5, .1], [.93, .92], [.07, .92]], ci: [] }[f], c = 0, lock = 0; X = [pic(k, x, y, s)]; var B = C.map(q => { var b = el('button', 'cn', x + (q[0] - .5) * w, y + (q[1] - .5) * h); b.setAttribute('aria-label', '뾰족한 곳'); b.onclick = () => { if (b.m) return; b.m = 1; b.classList.add('on'); b.innerHTML = '<b>' + dg(++c) + '</b>'; say(W.num(c)) }; X.push(b); return b });
        go2.onclick = async () => { if (lock) return; lock = 1; if (c === C.length) { $('q').textContent = W.cornok(f); await say(W.cornok(f)); await wait(300); if (!alive(my)) return; if (++i < 3) { ask(W.corner()); go() } else { SOL = 0; go2.remove(); done() } } else { no(go2); await say(W.cornno()); lock = 0 } }; SOL = wr => lock ? 0 : !wr && C.length ? go2 : B.find(b => !b.m) || go2 }
    },
    ask3(o, my) { var Q = shuf([0, 1, 2]), i = 0, p = G.p, lock = 0, on = dots(3, p ? 850 : 680), B = three(async (x, b) => { if (lock) return; lock = 1; if (x === ['ci', 'tr', 'sq'][Q[i]]) { b.classList.add('ok'); on(i); $('q').textContent = W.cornok(x); await say(W.cornok(x)); if (!alive(my)) return; b.classList.remove('ok'); if (++i < 3) { ask(W.ask3(Q[i])); lock = 0 } else { SOL = 0; done() } } else { no(b); await say(W.cornok(x)); lock = 0 } }, p ? 450 : 360, p ? 1.05 : 1.5); B.forEach(b => b.style.height = p ? '290px' : '360px'); ask(W.ask3(Q[0])); SOL = wr => lock ? 0 : B.find(b => (b.dataset.s === ['ci', 'tr', 'sq'][Q[i]]) === !!wr) },
    fparts(o, my) {
      var F = FP[o.k], p = G.p, z = p ? .92 : 1.02, i = 0; F.forEach(f => pic(f[0], (p ? 400 : 440) + f[1] * z, (p ? 340 : 400) + f[2] * z, f[3] * z)); go();
      function go() { var x = S3[i], n = F.filter(f => f[0].slice(0, 2) === x).length, q = pic(BK[x], p ? 400 : 1180, p ? 700 : 180, p ? .7 : 1.2), B; ask(W.parts(x)); B = cards(rng(1, 5), p ? 400 : 1180, p ? 870 : 480, 5, n, my, async () => { $('q').textContent = scr(W.partn(x, n)); await say(W.partn(x, n)); if (!alive(my)) return; if (++i < 3) { q.remove(); B.forEach(b => b.remove()); go() } else done() }, () => say(W.recount())) }
    },
    clr(o, my) {
      var i = 0, p = G.p, old = 0, X = [], c = clock(p ? 400 : 480, p ? 265 : 375, p ? .8 : 1.14), on = dots(4, p ? 962 : 745), M = o.m === 'mix' ? shuf([0, 30, 0, 30]) : [o.m, o.m, o.m, o.m]; go();
      function go() { X.forEach(e => e.remove()); var h; do h = ri(1, 12); while (h === old); old = h; var m = M[i]; c.set(h * 60 + m); ask(m ? W.half() : W.hour()); X = cards(rng(1, 12), p ? 400 : 1200, p ? 735 : 370, 4, h, my, async () => { $('q').textContent = scr(W.at(h, m)); on(i); await say(W.at(h, m)); await wait(300); if (!alive(my)) return; if (++i < 4) go(); else { SOL = 0; done() } }, () => say(W.tiph(m)), p ? .78 : .92) }
    },
    cset(o, my) {
      var i = 0, p = G.p, tot = 3, lock = 0, tg, c = clock(p ? 400 : 560, p ? 330 : 375, p ? 1.05 : 1.14), on = dots(tot, p ? 955 : 745), M = o.m === 'mix' ? [0, 30, 0] : [o.m, o.m, o.m], tb = el('button', 'bt lt', p ? 220 : 1210, p ? 760 : 290, '긴바늘 돌리기'), gb = el('button', 'bt', p ? 590 : 1210, p ? 760 : 450, '다 맞췄어요'); c.classList.add('drg'); go();
      function go() { tg = (ri(1, 12) * 60 + M[i]) % 720; c.set((tg + 720 - 30 * ri(2, 5)) % 720); ask(W.cset(tg / 60 | 0 || 12, tg % 60)); lock = 0 }
      tb.onclick = () => { if (!lock) c.set((Math.round(c.t / 30) * 30 + 30) % 720) };
      gb.onclick = async () => { if (lock) return; lock = 1; if (c.t === tg) { var a = W.at(tg / 60 | 0 || 12, tg % 60); $('q').textContent = scr(a); on(i); await say(a); await wait(300); if (!alive(my)) return; if (++i < tot) go(); else { SOL = 0; tb.remove(); gb.remove(); done() } } else { no(gb); await say(W.tipc(tg % 60)); lock = 0 } };
      var d = null, an = e => { var r = c.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI }; c.addEventListener('pointerdown', e => { if (lock) return; e.preventDefault(); d = an(e); c.setPointerCapture(e.pointerId) }); c.addEventListener('pointermove', e => { if (d == null || lock) return; var q = an(e), v = q - d; v = v > 180 ? v - 360 : v < -180 ? v + 360 : v; d = q; c.set((c.t + v / 6 + 720) % 720) });['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => { if (d != null) { d = null; c.set(Math.round(c.t / 30) * 30 % 720) } }));
      SOL = wr => lock ? 0 : !wr && c.t !== tg ? gb : c.t === tg ? gb : tb
    },
    cpick(o, my) {
      var i = 0, p = G.p, X = [], on = dots(3, p ? 850 : 700); go();
      function go() { X.forEach(e => e.remove()); var h = ri(1, 12), m = i % 2 ? 0 : 30, t = h * 60 + m, L = shuf([t, (h % 12 + 1) * 60 + m, h * 60 + 30 - m]), lock = 0; X = L.map((v, j) => { var b = clock(G.W / 2 + (j - 1) * (p ? 262 : 500), p ? 420 : 340, p ? .43 : .78, 'button'); b.set(v); b.setAttribute('aria-label', '시계 ' + (j + 1)); b.onclick = async () => { if (lock) return; lock = 1; if (v === t) { b.classList.add('ok3'); on(i); await say(W.at(h, m)); await wait(250); if (!alive(my)) return; if (++i < 3) go(); else { SOL = 0; done() } } else { no(b); await say(W.tiph(m)); lock = 0 } }; b.v = v; return b }); ask(W.cpick(h, m)); SOL = wr => lock ? 0 : X.find(b => (b.v === t) === !!wr) }
    },
    /* 4단원 */
    add10(o, my) {
      var a = nn(o.x || [6, 9]), b = ri(11 - a, 9), t = a + b, p = G.p, x = p ? 400 : 480, y = p ? 150 : 200, s = p ? .74 : .92, C = cell10(x, y, s), c = a, y2 = p ? 430 : 560, z = p ? .56 : .66; pic('tray', x, y, s); pic('plate', x, y2, z); C.slice(0, a).forEach(q => pic('straw', q[0], q[1], s * .62)); ask(W.fill10());
      var E = part(b, x, y2 - 6, z).map(q => { var e = pic('straw', q[0], q[1], z * .54, 'button'); e.onclick = () => { if (e.m || c > 9) return; e.m = 1; mv(e, C[c][0], C[c][1], s * .62); c++; say(nv(c)); if (c === 10) setTimeout(q2, 700) }; return e }); SOL = () => c < 10 && E.find(e => !e.m);
      function q2() { if (!alive(my)) return; badge(10, x + (p ? 338 : 400), y, .4).classList.add('w2'); badge(t - 10, x + (p ? 338 : 400), y2, p ? .42 : .5); ask(W.sum()); pad(el('div', 'eq', p ? 400 : 1230, p ? 610 : 150, eqx([a, '+', b, '=', '__'])), t, p ? 400 : 1250, p ? 795 : 460, 5, p ? .78 : .92, my, () => fin(W.eq(a, '+', b), my), () => say(W.teen())) }
    },
    sub10(o, my) {
      var b = nn(o.x || [5, 9]), t = ri(11, 9 + b), d = t - 10, p = G.p, x = p ? 400 : 480, y = p ? 150 : 200, s = p ? .74 : .92, C = cell10(x, y, s), y2 = p ? 430 : 560, z = p ? .56 : .66, c = 0; pic('tray', x, y, s); pic('plate', x, y2, z); var D0 = part(d, x, y2 - 6, z).map(q => pic('straw', q[0], q[1], z * .54)); ask(W.take(t, b));
      var E = C.map(q => { var e = pic('straw', q[0], q[1], s * .62, 'button'); e.onclick = () => { if (e.m || c >= b) return; e.m = 1; e.classList.add('gone'); say(W.num(++c)); if (c === b) setTimeout(q2, 700) }; return e }); SOL = () => c < b && E.find(e => !e.m);
      function q2() { if (!alive(my)) return; ask(W.left()); pad(el('div', 'eq', p ? 400 : 1230, p ? 610 : 150, eqx([t, '-', b, '=', '_'])), t - b, p ? 400 : 1250, p ? 795 : 460, 5, p ? .78 : .92, my, () => fin(W.eq(t, '-', b), my), () => recount(E.filter(e => !e.m).concat(D0), my)) }
    },
    chain(o, my) {
      var k = o.k, p = G.p, a, b, d, L, ans = [0, 1, 2][k === 0 ? 0 : k === 1 ? 1 : 2]; if (k === 0) { a = ri(5, 9); b = ri(11 - a, 7); L = [0, 1, 2].map(i => [a, '+', b + i]) } else if (k === 1) { a = ri(12, 14); b = ri(a - 9, 7); L = [0, 1, 2].map(i => [a, '-', b + i]) } else { a = ri(7, 9); b = ri(12 - a, 6); L = [0, 1, 2].map(i => [a - i, '+', b + i]) }
      var X = p ? 400 : 480, Y = i => (p ? 100 : 130) + i * (p ? 135 : 165), v = z => z[1] === '+' ? z[0] + z[2] : z[0] - z[2], E = L.map((z, i) => el('div', 'eq ch', X, Y(i), eqx(z.concat('=', i < 2 ? v(z) : v(z) > 9 ? '__' : '_')))); ask(W.chain());
      var z = L[2], B = pad(E[2], v(z), p ? 400 : 1230, p ? 700 : 370, 5, .92, my, async () => { await say(W.eq(z[0], z[1], z[2])); if (!alive(my)) return; B.kill(); ask(W.chq(k)); texts(['1씩 커져요', '1씩 작아져요', '모두 같아요'], p ? 720 : 660, ans, my, () => fin(W.chok(k), my), () => say(W.chno())) }, () => say(W.chno()))
    },
    /* 5단원 */
    pat(o, my) {
      var u = UT[o.u], K = shuf(K4).slice(0, Math.max(...u) + 1), N = 9, at = o.b ? ri(4, 7) : 8, p = G.p, g = p ? 86 : 170, s = p ? .39 : .74, y = p ? 330 : 260, X = i => G.W / 2 + (i - 4) * g, ans = K[u[at % u.length]], lock = 0; ask(W.pat());
      var E = rng(0, 8).map(i => i === at ? el('i', 'gh on', X(i), y) : pic(K[u[i % u.length]], X(i), y, s)); E[at].style.width = E[at].style.height = g * .86 + 'px'; var L = shuf(K.length < 3 ? K.concat(K4.find(k => !K.includes(k))) : K), B = L.map((k, i) => { var b = pic(k, G.W / 2 + (i - 1) * (p ? 230 : 290), p ? 700 : 570, p ? 1 : 1.05, 'button'); b.k = k; b.onclick = async () => { if (lock) return; lock = 1; if (k === ans) { E[at].remove(); var e = pic(k, parseFloat(b.style.left), parseFloat(b.style.top), s); requestAnimationFrame(() => requestAnimationFrame(() => mv(e, X(at), y))); B.forEach(x => x.classList.add('half')); await wait(450); for (var j = 0; j + u.length <= N; j += u.length) { var f = el('i', 'ub', X(j + (u.length - 1) / 2), y); f.style.width = g * u.length - (p ? 4 : 10) + 'px'; f.style.height = g * (p ? 1.25 : 1.12) + 'px' } fin(W.patok(u.map(x => K[x])), my) } else { no(b); for (j = 0; j < at; j++) { if (!alive(my)) return; E[j].classList.add('hop'); await say(OB[K[u[j % u.length]]]); E[j].classList.remove('hop') } lock = 0 } }; return b }); SOL = wr => lock ? 0 : B.find(b => (b.k === ans) === !!wr)
    },
    mypat(o, my) {
      var p = G.p, g = p ? 86 : 170, s = p ? .39 : .74, y = p ? 330 : 260, X = i => G.W / 2 + (i - 4) * g, H = rng(0, 8).map(i => { var h = el('i', 'gh', X(i), y); h.style.width = h.style.height = g * .86 + 'px'; return h }), S = [], E = [], lock = 0, f = el('i', 'ub', X(1), y); f.style.width = g * 3 - 6 + 'px'; f.style.height = g * (p ? 1.25 : 1.12) + 'px'; ask(W.my1()); H[0].classList.add('on');
      var B = K4.map((k, i) => { var b = pic(k, G.W / 2 + (i - 1.5) * (p ? 190 : 260), p ? 700 : 570, p ? .85 : 1.05, 'button'); b.k = k; b.onclick = async () => { if (lock) return; var i = S.length; if (i > 2 && k !== S[i % 3]) { lock = 1; no(b); await say(W.myno()); lock = 0; return } lock = 1; S.push(k); H[i].classList.remove('on'); H[i].classList.add('hid'); var e = pic(k, X(i), y, s); E.push(e); say(OB[k]); if (i === 2 && S.every(x => x === k)) { await wait(500); await say(W.mysame()); if (!alive(my)) return; E.forEach(x => x.remove()); E = []; S = []; H.forEach(x => x.classList.remove('hid')); H[0].classList.add('on'); lock = 0; return } if (i === 2) { await wait(700); if (!alive(my)) return; ask(W.my2()) } lock = 0; if (i < 8) H[i + 1].classList.add('on'); else { lock = 1; B.forEach(x => x.classList.add('half')); await wait(500); fin(W.myok(), my) } }; return b });
      SOL = wr => lock ? 0 : S.length < 3 ? B[S.length % 2] : B.find(b => (b.k === S[S.length % 3]) === !!wr)
    },
    deco(o, my) {
      var A = o.c || ['sqr', 'sqy'], f = [(r, c) => (r + c) % 2, (r, c) => c % 2, (r, c) => +(c % 3 === 2), (r, c) => +((r + c) % 3 === 0)][o.d], p = G.p, w = p ? 122 : 150, s = w / (2.2 * U), x0 = G.W / 2 - 2.5 * w - (p ? 0 : 170), y0 = p ? 170 : 110, lock = 0, V = []; ask(W.deco()); rng(0, 3).forEach(r => rng(0, 5).forEach(c => { var x = x0 + c * w, y = y0 + r * w; if (r < 2) return pic(A[f(r, c)], x, y, s); var b = el('button', 'tl', x, y); b.style.width = b.style.height = w - 8 + 'px'; b.v = -1; b.w = f(r, c); b.setAttribute('aria-label', (r + 1) + '째 줄 ' + (c + 1) + '째 칸'); b.set = v => { b.v = v; b.classList.toggle('f', v >= 0); b.innerHTML = v < 0 ? '' : '<img alt="" src="../img/' + A[v] + '.webp">' }; b.onclick = () => { if (!lock) b.set(b.v === 0 ? 1 : 0) }; V.push(b) }));
      var g = el('button', 'bt', p ? 400 : 1360, p ? 860 : 335, '다 꾸몄어요'); g.onclick = async () => { if (lock) return; lock = 1; var bad = V.filter(b => b.v !== b.w); if (!bad.length) { g.remove(); fin(W.decok(), my) } else { no(g); await say(W.decno()); bad.forEach(b => b.set(-1)); lock = 0 } }; SOL = wr => lock ? 0 : V.find(b => b.v < 0) || (wr ? V.find(b => b.v !== b.w) : V.every(b => b.v === b.w) ? V[0] : g) || g
    },
    seq(o, my) {
      var i = 0, p = G.p, X = [], on = dots(3, p ? 900 : 730); go();
      function go() { X.forEach(e => e.remove()); var d = o.d[i % o.d.length], a, L; if (d === 'r') { var q = shuf(rng(1, 9)).slice(0, 2); L = [q[0], q[1], q[0], q[1], q[0], q[1]] } else { a = d > 0 ? (d === 10 ? ri(1, 4) * 10 : d === 5 ? 5 * ri(1, 6) : ri(1, 30)) : (d === -10 ? 10 * ri(7, 9) : ri(-5 * d + 10, 60)); L = rng(0, 5).map(j => a + j * d) } var at = i === 1 ? ri(2, 4) : 5, t = L[at], P = spots(6, G.W / 2, p ? 260 : 240, p ? 235 : 235, 210, p ? 3 : 6, 0); ask(W.seq()); var C = L.map((n, j) => { var e = el('div', 'nb w2' + (j === at ? ' em on2' : ''), P[j][0], P[j][1], j === at ? '' : dg(n)); e.style.setProperty('--s', p ? .85 : .95); return e });
        var O = d === 'r' ? L.slice(0, 2).concat(L[0] + L[1] < 9 ? L[0] + L[1] : Math.abs(L[0] - L[1]) || 9) : [t, t - Math.sign(d), t + Math.sign(d)].concat(Math.abs(d) > 2 ? [] : []); if (Math.abs(d) === 1) O = [t, t + 2 * d, t - 10 * d > 0 ? t - 10 * d : t + 10]; X = C.concat(cards([...new Set(O)].sort((x, y) => x - y), G.W / 2, p ? 680 : 540, 4, t, my, async () => { C[at].innerHTML = dg(t); C[at].classList.remove('em', 'on2'); on(i); $('q').textContent = scr(W.stepk(d)); await say(W.stepk(d)); await wait(300); if (!alive(my)) return; if (++i < 3) go(); else { SOL = 0; done() } }, () => say(W.seqno()))) }
    },
    tbl(o, my) {
      var p = G.p, d = o.d, a = d === 1 ? 1 + 10 * ri(2, 7) : d === 2 ? 2 : d === 5 ? 5 : ri(1, 9), M = []; for (var n = a; n <= (d === 1 ? a + 9 : d === 2 ? 20 : d === 5 ? 50 : 100) && M.length < 10; n += d) M.push(n); var c = 4, last = Math.min(M.length, 8), w = p ? 79 : 112, h = p ? 72 : 72, x0 = p ? 400 - 4.5 * w : 80, y0 = p ? 50 : 42, lock = 0, C = {}; ask(W.tbl()); rng(1, 100).forEach(n => { var e = el('button', 'cell t', x0 + (n - 1) % 10 * w, y0 + ((n - 1) / 10 | 0) * h, dg(n)); e.setAttribute('aria-label', n); C[n] = e; if (M.indexOf(n) >= 0 && M.indexOf(n) < c) e.classList.add('hit'); e.onclick = async () => { if (lock || e.classList.contains('hit')) return; if (n === M[c]) { e.classList.add('hit'); c++; say(sn(n)); if (c === last) { lock = 1; setTimeout(q2, 700) } } else { lock = 1; no(e); await say(W.tblno()); lock = 0 } } });
      SOL = wr => lock ? 0 : wr ? C[M[c]] : C[M[c] + 1] && !M.includes(M[c] + 1) ? C[M[c] + 1] : C[M[c] - 1];
      function q2() { if (!alive(my)) return; ask(W.howm()); cards([1, 2, 5, 10], p ? 400 : 1390, p ? 880 : 370, p ? 4 : 2, d, my, () => fin(W.stepk(d), my), () => say(W.tblno()), p ? .8 : .95) }
    },
    trans(o, my) {
      var u = UT[o.u], K = shuf(K4).slice(0, 2), p = G.p, g = p ? 86 : 170, s = p ? .39 : .74, y = p ? 200 : 150, X = i => G.W / 2 + (i - 4) * g, Y = o.num ? [dg(1), dg(2)] : [op('o'), op('t')], c = u.length, lock = 0; rng(0, 8).forEach(i => pic(K[u[i % c]], X(i), y, s)); var H = rng(0, 8).map(i => { var e = el('div', 'sb' + (i < c ? '' : ' em'), X(i), p ? 330 : 330, i < c ? Y[u[i]] : ''); e.style.width = e.style.height = g * .84 + 'px'; return e }), at = c; H[at].classList.add('on'); ask(W.trans(o.num));
      var B = Y.map((h, i) => { var b = el('button', 'nc op3', G.W / 2 + (i ? 1 : -1) * 130, p ? 660 : 580, h); b.i = i; b.setAttribute('aria-label', o.num ? i + 1 : ['동그라미', '세모'][i]); b.onclick = async () => { if (lock || at > 8) return; if (i !== u[at % c]) { lock = 1; no(b); await say(W.trno()); lock = 0; return } H[at].innerHTML = h; H[at].classList.remove('em', 'on'); at++; if (at < 9) { H[at].classList.add('on'); if (o.num) say(W.sino(i + 1)) } else { lock = 1; await wait(350); fin(W.trok(), my) } }; return b }); SOL = wr => lock || at > 8 ? 0 : B.find(b => (b.i === u[at % c]) === !!wr)
    },
    /* 6단원 */
    addb(o, my) {
      var z = GEN[o.g](), p = G.p, s = p ? .4 : .47, y = p ? 200 : 250, X = p ? [195, 605] : [260, 720], L = blocks(z.a, X[0], y, s, 'button', p ? 360 : 420), M = blocks(z.b, X[1], y, s, 'button', p ? 360 : 420), Tg = blocks(z.t, p ? 400 : 490, y, s, 0, p ? 740 : 860).map(g => g.map(e => { var r = [parseFloat(e.style.left), parseFloat(e.style.top), parseFloat(e.style.getPropertyValue('--s')), e.style.zIndex]; e.remove(); return r })), dn = [0, 1].map(i => !(M[i].length)), lock = 0; ask(dn[0] ? W.g1() : dn[1] ? W.g10() : W.gather());
      function slide(i) { L[i].concat(M[i]).forEach((e, j) => { var q = Tg[i][j]; mv(e, q[0], q[1], q[2]); e.style.zIndex = q[3] || 1 }) } [0, 1].forEach(i => L[i].concat(M[i]).forEach(e => { e.setAttribute('aria-label', i ? '낱개' : '10개씩 묶음'); e.onclick = () => { if (dn[i]) return; dn[i] = 1; slide(i); say(i ? W.num(z.t % 10) : sn((z.t / 10 | 0) * 10)); if (dn[0] && dn[1]) setTimeout(q2, 1100) } }));
      SOL = () => !dn[0] ? M[0][0] : !dn[1] ? M[1][0] : 0;
      function q2() { if (!alive(my)) return; slide(0); slide(1); ask(W.sum()); pad(el('div', 'eq', p ? 400 : 490, p ? 480 : 630, eqx(z.L)), z.t, p ? 400 : 1270, p ? 750 : 370, 5, .92, my, () => fin(W.makeok(z.t), my), () => say(W.g2())) }
    },
    subb(o, my) {
      var z = GEN[o.g](), p = G.p, s = p ? .44 : .5, y = p ? 200 : 250, L = blocks(z.a, p ? 400 : 490, y, s, 'button', p ? 740 : 860), nd = [z.b / 10 | 0, z.b % 10], c = [0, 0]; ask(W.takeb(z.b)); L.forEach((g, i) => g.forEach(e => { e.setAttribute('aria-label', i ? '낱개' : '10개씩 묶음'); e.onclick = () => { if (e.m || c[i] >= nd[i]) { if (!e.m) { no(e); say(W.enough(i)) } return } e.m = 1; e.classList.add('gone'); c[i]++; say(i ? W.num(c[i]) : sn(c[i] * 10)); if (c[0] === nd[0] && c[1] === nd[1]) setTimeout(q2, 700) } }));
      SOL = () => c[0] < nd[0] ? L[0].slice().reverse().find(e => !e.m) : c[1] < nd[1] ? L[1].slice().reverse().find(e => !e.m) : 0;
      function q2() { if (!alive(my)) return; L[0].concat(L[1]).forEach(e => e.onclick = null); ask(W.left()); pad(el('div', 'eq', p ? 400 : 490, p ? 480 : 630, eqx(z.L)), z.t, p ? 400 : 1270, p ? 750 : 370, 5, .92, my, () => fin(W.makeok(z.t), my), () => say(W.g2())) }
    },
    wp(o, my) {
      var w = o.w, z = GEN[w === 0 ? 'a2' : 'b2'](), p = G.p, lock = 0; ask(W.wp(w, z.a, z.b)); var P = w === 1 ? [['apple', z.a]] : [['apple', z.a], ['mandarin', z.b]]; P.forEach((q, i) => { var x = G.W / 2 + (P.length > 1 ? (i ? 1 : -1) * (p ? 195 : 330) : 0); pic(q[0], x - (p ? 95 : 130), p ? 150 : 160, p ? .8 : 1.15); el('div', 'nb w2', x + (p ? 80 : 110), p ? 150 : 160, dg(q[1])).style.setProperty('--s', p ? .7 : .9) });
      var e = el('div', 'eq big' + (p ? ' sm' : ''), G.W / 2, p ? 400 : 390, eqx([z.a, '?', z.b, '=']) + '<span class="dn sl">' + bl(z.t > 9 ? 2 : 1) + '</span>'), an = w ? '-' : '+', B = ['+', '-'].map((q, j) => { var c = el('button', 'nc op3', G.W / 2 + (j ? 110 : -110), p ? 700 : 620, op(q)); c.q = q; c.setAttribute('aria-label', W.opread(q)); c.onclick = async () => { if (lock) return; lock = 1; if (q === an) { c.classList.add('ok'); await say(W.opread(q)); if (!alive(my)) return; B.forEach(x => x.remove()); e.innerHTML = eqx(z.L); $('q').textContent = scr(W.wp(w, z.a, z.b)); pad(e, z.t, G.W / 2, p ? 750 : 635, p ? 5 : 10, .92, my, () => fin(W.makeok(z.t), my), () => say(W.g2())) } else { no(c); await say(W.wpno(w)); lock = 0 } }; return c }); SOL = wr => lock ? 0 : B.find(c => (c.q === an) === !!wr)
    }
  });
