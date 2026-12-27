/* 1학년 수학 화면(2026-12-27). 천 위에 진짜 물건을 놓고 눌러 가며 배움. 물음은 한 줄 + 목소리, 틀리면 답 대신 함께 다시 해 봄. 단원 내용은 u<단원>.js */
(function () {
  var D = document, $ = i => D.getElementById(i), st = $('st'), KEY = 'hj-g1math-v1', db = {}, SOL = 0, cur = -1, sno = 0, run = 0, U = 86, HO = '';
  try { db = JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch (e) { } }
  var R = Math.random, ri = (a, b) => a + Math.floor(R() * (b - a + 1)), nn = x => Array.isArray(x) ? ri(x[0], x[1]) : x, last = '';
  function kd(k) { if (k) return last = k; var L = KS.filter(x => x !== last); return last = L[ri(0, L.length - 1)] }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = ri(0, i), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  var wait = ms => new Promise(r => setTimeout(r, ms));
  /* 목소리 */
  var au = new Audio(), vq = 0;
  function say() {
    var L = [].slice.call(arguments).map(x => Array.isArray(x) ? x[1] : x), my = ++vq; L.forEach(t => { if (t && !VO[t]) console.warn('녹음 없음: ' + t) }); au.pause(); if (db.mute) return wait(500);
    return L.reduce((p, t) => p.then(() => new Promise(r => {
      if (my !== vq || !VO[t]) return r(); au.src = '../voice/' + VO[t] + '.mp3'; var d = 0, e = () => { if (!d) { d = 1; r() } }; au.onended = au.onerror = e; setTimeout(e, 9000); au.play().catch(() => setTimeout(e, 600))
    })), Promise.resolve())
  }
  var scr = x => Array.isArray(x) ? x[0] : x;
  /* 숫자: 쓰는 차례 그대로 그린 획(활동 '따라 쓰기'와 같은 모양) */
  var NUM = [['M50 14C28 14 20 40 20 70C20 100 28 126 50 126C72 126 80 100 80 70C80 40 72 14 50 14'], ['M50 14L50 126'], ['M23 42C23 24 36 14 50 14C67 14 78 25 78 41C78 66 40 94 22 126L80 126'], ['M24 33C29 20 38 14 50 14C65 14 75 24 75 38C75 54 63 65 45 65C66 65 80 77 80 95C80 114 66 126 49 126C34 126 25 119 20 106'], ['M55 14L18 90L84 90', 'M63 54L63 126'], ['M32 16L27 65C34 58 43 55 52 55C69 55 80 69 80 89C80 111 67 126 48 126C34 126 25 119 20 107', 'M32 16L76 16'], ['M66 14C40 30 22 60 22 91C22 112 34 126 50 126C67 126 79 113 79 97C79 80 67 69 51 69C36 69 25 79 22 92'], ['M23 16L23 42', 'M23 16L79 16C65 46 53 82 49 126'], ['M75 34C70 20 61 14 50 14C35 14 25 24 25 38C25 68 80 64 80 97C80 114 67 126 50 126C33 126 20 114 20 97C20 66 81 62 75 34'], ['M77 43C74 24 64 14 50 14C33 14 22 27 22 44C22 61 33 72 49 72C65 72 75 60 77 43L72 126']];
  var NM = (n, L) => NUM[n] = String(n).split('').reduce((a, c, i) => a.concat(NUM[+c].map(d => [d, i])), []).map(([d, i]) => d.replace(/([-\d.]+) ([-\d.]+)/g, (m, x, y) => (x * L[0] + L[1] + i * L[2]).toFixed(1) + ' ' + (n > 99 ? y * .8 + 14 : +y).toFixed(1))); if (UNIT.hun) NM(100, [.46, -18, 44]);
  NUM[10] = NUM[1].concat(NUM[0]).map((d, i) => d.replace(/([-\d.]+) ([-\d.]+)/g, (m, x, y) => (x * .62 + (i ? 45 : -14)).toFixed(1) + ' ' + y));
  function dg(n, c) { if (n > 9) return '<span class="dn">' + String(n).split('').map(d => dg(+d)).join('') + '</span>'; return '<svg class="dg ' + (c || '') + '" viewBox="4 0 92 140" role="img" aria-label="' + n + '">' + NUM[n].map(d => '<path d="' + d + '"/>').join('') + '</svg>' }
  /* 무대: 가로 1600×760, 세로로 긴 화면 800×980 좌표 */
  var G = { W: 1600, H: 760, p: 0 };
  function fit() { var b = $('box').getBoundingClientRect(), k = Math.min(b.width / G.W, b.height / G.H); st.style.width = G.W + 'px'; st.style.height = G.H + 'px'; st.style.transform = 'translate(' + (b.width - G.W * k) / 2 + 'px,' + (b.height - G.H * k) / 2 + 'px) scale(' + k + ')' }
  function shape() { var p = innerWidth < innerHeight * .95 ? 1 : 0; G.p = p; G.W = p ? 800 : 1600; G.H = p ? 980 : 760; D.body.dataset.p = p }
  addEventListener('resize', () => { var o = G.p; shape(); if (o !== G.p && cur >= 0) step(sno); else fit() });
  function el(tag, cls, x, y, html) { var e = D.createElement(tag); e.className = cls; e.style.left = x + 'px'; e.style.top = y + 'px'; if (html != null) e.innerHTML = html; if (tag === 'button') e.type = 'button'; st.append(e); return e }
  function mv(e, x, y, s) { e.style.left = x + 'px'; e.style.top = y + 'px'; if (s) e.style.setProperty('--s', s) }
  function pic(k, x, y, s, tag, cls) { var w = PIC[k][0] * U, h = PIC[k][1] * U, e = el(tag || 'div', 'ob ' + (cls || ''), x, y, '<img alt="" draggable="false" src="../img/' + k + '.webp">'); e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.setProperty('--s', s || 1); if (OB[k]) e.setAttribute('aria-label', OB[k]); return e }
  /* 물건 n개의 자리. 세기 쉽게 줄을 맞추되 조금씩 흐트러뜨림 */
  function spots(n, cx, cy, gx, gy, max, j) {
    var rows = [], m = max || 5; if (n <= m && !(n > 5)) rows = [n]; else for (var r = Math.ceil(n / m), q = n; r > 0; r--) { var c = Math.ceil(q / r); rows.push(c); q -= c }
    var P = []; rows.forEach((c, i) => { for (var t = 0; t < c; t++) P.push([cx + (t - (c - 1) / 2) * gx + (R() - .5) * (j || 0), cy + (i - (rows.length - 1) / 2) * gy + (R() - .5) * (j || 0)]) }); return P
  }
  function ask(t) { $('q').textContent = scr(t); Q = [t]; return say(t) } var Q = [];
  function mark(e, n) { var b = D.createElement('b'); b.className = 'mk' + (n > 9 ? ' w2' : ''); b.innerHTML = dg(n); e.append(b); e.classList.add('up') }
  function done() { $('nx').hidden = 0; $('nx').focus({ preventScroll: true }) }
  var alive = my => my === run;
  /* 수 고르기 */
  function nums(L, y, cb) {
    var w = G.p ? (L.length > 5 ? 146 : 140) : 132, c = G.p && L.length > 5 ? 5 : L.length, B = [], P = spots(L.length, G.W / 2, y, w, 176, c);
    L.forEach((n, i) => { var b = el('button', 'nc', P[i][0], P[i][1], dg(n)); b.dataset.n = n; b.onclick = () => cb(n, b, B); B.push(b) }); return B
  }
  function yes(b, B) { b.classList.add('ok'); (B || []).forEach(x => { x.disabled = true; if (x !== b) x.classList.add('dim') }) }
  function no(b) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no') }
  async function recount(E, my) { await say(W.recount()); for (var i = 0; i < E.length; i++) { if (!alive(my)) return; E[i].classList.add('hop'); await say(W.num(i + 1)); await wait(60); E[i].classList.remove('hop') } }
  var rng = (a, b) => { var L = []; for (; a <= b; a++) L.push(a); return L };
  var T = {
    /* 눌러 세기 → 수 고르기 */
    count(o, my, wr) {
      var k = kd(o.k), n = nn(o.n), P = spots(n, G.W / 2, G.p ? 330 : 270, G.p ? 235 : 262, 215, G.p ? 3 : 5, 34), E = [], c = 0, lock = 0; ask((wr ? W.cw : W.count)(k));
      P.forEach(p => { var e = pic(k, p[0], p[1], 1.06, 'button'); e.onclick = () => { if (e.classList.contains('up')) return; mark(e, ++c); if (c < n) say(W.num(c)); else say(W.num(c)).then(async () => { if (!alive(my)) return; await wait(250); if (!alive(my)) return; wr ? (st.innerHTML = '', T.write({ n: n, one: 1, top: k }, my)) : pick() }) }; E.push(e) });
      function pick() {
        ask(W.all(n)); E.forEach(e => e.disabled = true); nums(rng(o.m > 5 ? 5 : 1, o.m), G.p ? 830 : 640, async (x, b, B) => {
          if (lock) return; if (x === n) { lock = 1; yes(b, B); $('q').textContent = scr(W.is(n)); await say(W.is(n)); if (alive(my)) done() } else { lock = 1; no(b); await recount(E, my); lock = 0 }
        })
      }
    },
    cw(o, my) { T.count(o, my, 1) },
    /* 접시마다 수와 두 가지 읽는 말 */
    read(o, my) {
      var L = rng(o.from, o.to), h = new Set(), c = G.p ? 2 : L.length, w = G.p ? 370 : 1560 / L.length, big = L.length < 5; ask(W.read());
      var P = spots(L.length, G.W / 2, G.p ? 480 : 335, w, G.p ? (big ? 440 : 312) : 0, c), s = G.p ? (big ? .56 : .5) : big ? .62 : .5, k = kd();
      L.forEach((n, i) => {
        var b = el('button', 'pl', P[i][0], P[i][1]); b.style.width = w - 16 + 'px'; b.style.height = (G.p ? (big ? 420 : 300) : 560) + 'px'; var q = pic('plate', 0, 0, s); b.append(q); q.style.cssText += ';left:50%;top:' + (G.p ? 36 : 34) + '%';
        spots(n, 0, 0, 1.36 * U * s, 1.08 * U * s, n > 4 ? 3 : n > 3 ? 2 : n, 0).forEach(p => { var e = pic(k, 0, 0, s * .54); e.style.left = 'calc(50% + ' + p[0] + 'px)'; e.style.top = 'calc(' + (G.p ? 36 : 34) + '% + ' + (p[1] - 6) + 'px)'; b.append(e) });
        b.insertAdjacentHTML('beforeend', '<span class="rd">' + dg(n) + '<span>' + NA[n] + '<i>' + SI[n] + '</i></span></span>'); b.setAttribute('aria-label', n + ' ' + NA[n] + ' ' + SI[n]);
        b.onclick = () => { h.add(n); b.classList.add('on'); say(W.readn(n)).then(() => { if (alive(my) && h.size === L.length) done() }) }
      })
    },
    /* 바구니에 담기 */
    put(o, my) {
      var k = kd(), n = nn(o.n), tot = Math.min(9, n + ri(2, 3)), IN = [], lock = 0, bx = G.p ? 400 : 1130, by = G.p ? 660 : 370, bs = G.p ? .88 : 1.06; ask(W.put(k, n)); var bk = pic('basket', bx, by, bs);
      var P = spots(tot, G.p ? 400 : 420, G.p ? 220 : 370, G.p ? 176 : 228, G.p ? 165 : 205, G.p ? 4 : 3, 22), E = P.map(p => { var e = pic(k, p[0], p[1], G.p ? .74 : .92, 'button'); e.p0 = p; e.s0 = G.p ? .74 : .92; e.onclick = () => { if (lock) return; var i = IN.indexOf(e); if (i < 0) IN.push(e); else { IN.splice(i, 1); mv(e, e.p0[0], e.p0[1], e.s0); e.style.zIndex = 1 } seat(); go.disabled = !IN.length }; return e });
      function seat() { spots(IN.length, bx, by - 6, 1.56 * U * bs, 1.16 * U * bs, IN.length === 4 ? 2 : 3, 0).forEach((p, i) => { mv(IN[i], p[0], p[1], .62 * bs); IN[i].style.zIndex = 5 + i }) }
      var go = el('button', 'bt', bx, G.p ? 946 : 706, '다 담았어요'); go.disabled = true;
      go.onclick = async () => { if (lock) return; lock = 1; if (IN.length === n) { E.forEach(e => e.disabled = true); go.remove(); $('q').textContent = W.putok(n); await say(W.putok(n)); if (alive(my)) done() } else { await recount(IN, my); if (alive(my)) { ask(W.put(k, n)); lock = 0 } } }
    },
    /* 수만큼 있는 접시 찾기 */
    pick(o, my) {
      var L = shuf(rng(o.lo || 1, o.m)).slice(0, 3), left = shuf(L).slice(0, 2), k = kd(), lock = 0, w = G.p ? 400 : 520, s = G.p ? .62 : .78, P = G.p ? [[210, 270], [590, 270], [400, 700]] : spots(3, 800, 400, w, 0), B = [];
      L.forEach((n, i) => { var b = el('button', 'pl', P[i][0], P[i][1]); b.style.width = 6.4 * U * s + 'px'; b.style.height = 5.4 * U * s + 'px'; var q = pic('plate', 0, 0, s); q.style.left = q.style.top = '50%'; b.append(q); b.I = spots(n, 0, -8, 1.4 * U * s, 1.12 * U * s, n > 4 ? 3 : n > 3 ? 2 : n, 8).map(p => { var e = pic(k, 0, 0, s * .54); e.style.left = 'calc(50% + ' + p[0] + 'px)'; e.style.top = 'calc(50% + ' + p[1] + 'px)'; b.append(e); return e }); b.dataset.n = n; b.setAttribute('aria-label', OB[k] + '가 담긴 접시'); b.onclick = () => tap(n, b); B.push(b) });
      function q() { ask(W.pickq(left[0])) } q();
      async function tap(n, b) { if (lock) return; lock = 1; if (n === left[0]) { b.classList.add('on'); b.insertAdjacentHTML('beforeend', '<span class="tg">' + dg(n) + '</span>'); await say(W.is(n)); left.shift(); if (!alive(my)) return; left.length ? (await wait(200), q()) : done() } else { no(b); await recount(b.I, my) } lock = 0 }
    },
    /* 따라 쓰기: 획의 차례대로 길을 따라가면 색이 참. 두 번째는 점만 */
    write(o, my) {
      var n = o.n, ro = 0, x = G.W / 2, y = G.p ? 470 : 385, z = G.p ? 5.2 : 4.7; if (!o.one) ask(W.write(n)); else { $('q').textContent = scr(W.write(n)); Q = [W.write(n)]; say(W.write(n)) }
      var s = D.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'wr'); s.setAttribute('viewBox', '-25 -8 150 156'); s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + 150 * z + 'px;height:' + 156 * z + 'px'; st.append(s);
      s.innerHTML = '<rect x="-20" y="-3" width="140" height="146" rx="9"/><path class="ax" d="M50 -3V143M-20 70H120"/>' + NUM[n].map(d => '<path class="gd" d="' + d + '"/>').join('') + '<g class="ink"></g>' + NUM[n].map(d => '<path class="fl" d="' + d + '"/>').join('') + '<circle class="dt" r="6.5"/><path class="ar" d="M-3 -4L3 0L-3 4"/>';
      if (!o.one && !G.p) { var k = kd(); if (n > 10) spots(10, 225, 385, 40, 0, 10, 0).forEach(p => pic('rod', p[0], p[1], .36)); else spots(n, 275, 385, 178, n > 9 ? 142 : 165, n > 9 ? 2 : n > 4 ? 3 : 2, 0).forEach(p => pic(k, p[0], p[1], n > 9 ? .64 : .74)); el('div', 'rd2', 1330, 385, n > 10 ? '<span>' + sn(n) + '</span>' : '<span>' + NA[n] + '</span><i>' + SI[n] + '</i>'); if (!n) st.lastChild.innerHTML = '<span>영</span>' }
      var F = [].slice.call(s.querySelectorAll('.fl')), Ln = F.map(p => p.getTotalLength()), i = 0, at = 0, down = 0, dt = s.querySelector('.dt'), ar = s.querySelector('.ar');
      function paint() { F.forEach((p, j) => { p.style.strokeDasharray = Ln[j] + ' ' + (Ln[j] + 9); p.style.strokeDashoffset = j < i ? 0 : j > i ? Ln[j] : Ln[j] - at; p.style.opacity = j < i || (j === i && at > 1) ? 1 : 0 }); if (i < F.length) { var a = F[i].getPointAtLength(at), b = F[i].getPointAtLength(Math.min(Ln[i], at + 4)), t = Math.atan2(b.y - a.y, b.x - a.x) * 57.3; dt.setAttribute('cx', a.x); dt.setAttribute('cy', a.y); ar.setAttribute('transform', 'translate(' + a.x + ' ' + a.y + ') rotate(' + t + ')') } dt.style.display = ar.style.display = i < F.length ? '' : 'none' }
      paint(); s.dataset.ro = 0;
      function pt(e) { var m = s.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return p }
      function follow(e) { if (!down || i >= F.length) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(v => { if (i >= F.length) return; var p = pt(v), best = -1, bd = 15; for (var q = at; q <= Math.min(Ln[i], at + 30); q += 1.5) { var c = F[i].getPointAtLength(q), d = Math.hypot(c.x - p.x, c.y - p.y); if (d < bd - .01) { bd = d; best = q } } if (best > at) at = best; if (at > Ln[i] - 4) { i++; at = 0; down = 0; if (i === F.length) fin() } }); paint() }
      s.addEventListener('pointerdown', e => { e.preventDefault(); if (i >= F.length) return; var p = pt(e), a = F[i].getPointAtLength(at); if (Math.hypot(a.x - p.x, a.y - p.y) < 20) { down = 1; try { s.setPointerCapture(e.pointerId) } catch (x) { } follow(e) } else { s.classList.remove('nd'); void s.getBoundingClientRect(); s.classList.add('nd') } }); s.addEventListener('pointermove', follow); ['pointerup', 'pointercancel'].forEach(t => s.addEventListener(t, () => down = 0));
      async function fin() { if (!ro && !o.one) { await say(W.sino(n)); if (!alive(my)) return; await wait(350); ro = 1; s.dataset.ro = 1; i = 0; at = 0; paint(); $('q').textContent = W.again(); say(W.again()) } else { $('q').textContent = W.wrote(); await say(W.wrote()); if (alive(my)) done() } }
    },
    /* 기차 */
    train(n) {
      var two = G.p && n > 6, m = two ? 5 : n, y = G.p ? (two ? 330 : 480) : 430, w = Math.min(G.p ? 780 / (m + (two ? .3 : 1.3)) : 1540 / (n + 1.3), 200), s = w / (2.62 * U), x0 = G.W / 2 - w * (m + (two ? .3 : 1.3)) / 2, C = 'wa wb wc wd we'.split(' '), E = []; pic('engine', x0 + w * .66, y - .26 * U * s, s);
      for (var i = 0; i < n; i++) { var v = two && i > 3, q = v ? i - 4.9 : i, z = y + (v ? 290 : 0), c = pic(C[i % 5], x0 + w * (1.8 + q), z, s, 'button'); c.x = x0 + w * (1.77 + q); c.y = z - .5 * U * s; c.s = s * .62; c.setAttribute('aria-label', (i + 1) + '번째 칸'); E.push(c) } return E
    },
    ride(k, c) { var e = pic(k, c.x, c.y - 160, c.s); e.style.zIndex = 6; e.style.pointerEvents = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => mv(e, c.x, c.y))); return e },
    ords(o, my) { var E = T.train(9), c = 0; ask(W.ords()); E.forEach((e, i) => e.onclick = () => { if (i !== c) return no(e); c++; e.classList.add('hop'); setTimeout(() => e.classList.remove('hop'), 500); el('div', 'ol', e.x, e.y + (G.p ? 110 : 150), OR[c]); say(W.ord(c)).then(() => { if (alive(my) && c === 9) done() }) }) },
    ord(o, my) { var n = G.p ? 5 : 7, E = T.train(n), q = nn(o.q), b = o.back ? 1 : 0, t = b ? n - q : q - 1, lock = 0; ask(W.ordq(q, b)); dir(b); E.forEach((e, i) => e.onclick = async () => { if (lock) return; lock = 1; if (i === t) { T.ride('straw', e); $('q').textContent = W.ordok(q, b); await say(W.ordok(q, b)); if (alive(my)) done() } else { no(e); await say(W.ordno(b)); for (var j = 0; j < q; j++) { if (!alive(my)) return; var x = E[b ? n - 1 - j : j]; x.classList.add('hop'); await say(W.ord(j + 1)); x.classList.remove('hop') } lock = 0 } }) },
    both(o, my) {
      var n = nn(o.n), E = T.train(5), c = 0, ph = 0, S = []; ask(W.both1(n)); dir(0);
      E.forEach((e, i) => e.onclick = async () => { if (ph === 2) return; if (!ph) { if (i !== c) return no(e); S.push(T.ride('straw', e)); c++; if (c < n) return say(W.num(c)); ph = 2; await say(W.num(c)); await wait(500); if (!alive(my)) return; S.forEach(x => x.classList.add('gone')); await wait(400); ph = 1; ask(W.both2(n)) } else if (i === n - 1) { ph = 2; T.ride('apple', e); $('q').textContent = W.both3(n); await say(W.both3(n)); if (alive(my)) done() } else { no(e); say(W.ordno(0)) } })
    },
    /* 1부터 9까지 차례로 누르기 */
    order(o, my) {
      ask(W.order()); var c = 0, P = shuf(spots(9, G.W / 2, G.p ? 640 : 520, G.p ? 210 : 230, G.p ? 210 : 200, G.p ? 3 : 5, 40)), Z = spots(9, G.W / 2, G.p ? 150 : 170, G.p ? 84 : 166, 0, 9); Z.forEach(p => el('i', 'ho', p[0], p[1])); rng(1, 9).forEach(n => { var b = el('button', 'nc', P[n - 1][0], P[n - 1][1], dg(n)); b.onclick = () => { if (n !== c + 1) { no(b); return } c = n; b.disabled = true; b.classList.add('st'); mv(b, Z[n - 1][0], Z[n - 1][1], G.p ? .64 : 1); say(W.sino(n)).then(() => { if (alive(my) && c === 9) done() }) } })
    },
    gap(o, my) {
      ask(W.gap(o.rev ? 1 : 0)); var A = o.rev ? rng(1, 9).reverse() : rng(1, 9), H = shuf(rng(1, 7)).filter((x, i, a) => a.slice(0, i).every(y => Math.abs(x - y) > 1 || o.g > 3)).slice(0, o.g).sort((a, b) => a - b), at = 0, B = {}, y = G.p ? 330 : 250, Z = spots(9, G.W / 2, y, G.p ? 84 : 166, 0, 9);
      A.forEach((n, i) => { var b = el('div', 'nc st' + (H.includes(i) ? ' em' : ''), Z[i][0], y, H.includes(i) ? '' : dg(n)); b.style.setProperty('--s', G.p ? .64 : 1); B[i] = b }); function on() { H.forEach((h, j) => B[h].classList.toggle('on', j === at)) } on();
      nums(shuf(H.map(i => A[i])), G.p ? 690 : 560, async (n, b) => { if (b.disabled) return; if (n === A[H[at]]) { b.disabled = true; b.classList.add('gone'); B[H[at]].innerHTML = dg(n); B[H[at]].classList.remove('em', 'on'); at++; on(); await say(W.sino(n)); if (alive(my) && at === H.length) { $('q').textContent = W.gapok(); await say(W.gapok()); if (alive(my)) done() } } else { no(b); say(W.gapno()) } })
    },
    /* 하나 더·하나 빼기 */
    more(o, my) {
      var n = nn(o.n), d = o.d, k = kd(), s = G.p ? 1.02 : .98, px = G.p ? 400 : 520, py = G.p ? 330 : 380, lock = 0; pic('plate', px, py, s * 1.12); var P = spots(d > 0 ? n + 1 : n, px, py - 14, 1.5 * U * s, 1.28 * U * s, n > 5 ? 4 : 3, 0), E = P.slice(0, n).map(p => pic(k, p[0], p[1], s * .66)), nw = d > 0 ? pic(k, G.p ? 710 : 900, G.p ? 90 : 170, s * .66) : E[n - 1], bx = G.p ? 250 : 1080, by = G.p ? 690 : 250;
      el('div', 'nb', bx, by, dg(n)); el('div', 'rw', bx + (G.p ? 150 : 140), by, '<svg viewBox="0 0 60 30"><path d="M4 15H52M42 5L53 15L42 25"/></svg>'); var a = el('div', 'nb em', bx + (G.p ? 300 : 280), by, ''); if (d > 0) nw.classList.add('wig'); ask(W.moreq(n, d));
      var L = shuf([n + d, n - d, n]).sort((x, y) => x - y); if (n + d - 2 * d < 0) L = [n + d, n];
      nums(L, G.p ? 880 : 520, async (x, b, B) => { if (lock) return; lock = 1; if (x === n + d) { yes(b, B); nw.classList.remove('wig'); if (d > 0) mv(nw, P[n][0], P[n][1]); else { mv(nw, G.p ? 710 : 900, G.p ? 90 : 170); nw.classList.add('half') } a.innerHTML = dg(x); a.classList.remove('em'); $('q').textContent = scr(W.moreok(n, d)); await say(W.moreok(n, d)); if (alive(my)) done() } else { no(b); await recount(d > 0 ? E.concat(nw) : E.slice(0, -1), my); lock = 0 } });
      if (!G.p) B2()
      function B2() { st.querySelectorAll('.nc').forEach(e => e.style.left = parseFloat(e.style.left) + 420 + 'px') }
    },
    zero(o, my) {
      var px = G.p ? 400 : 560, py = G.p ? 360 : 380, c = 3; pic('plate', px, py, 1.12); ask(W.zero()); var N = el('div', 'nb', G.p ? 400 : 1130, G.p ? 780 : 380, dg(3)); N.style.setProperty('--s', 1.5);
      spots(3, px, py - 14, 170, 0, 3).forEach(p => { var e = pic('straw', p[0], p[1], .92, 'button'); e.onclick = async () => { if (e.disabled) return; e.disabled = true; e.classList.add('gone'); c--; N.innerHTML = dg(c); if (c) return say(W.sino(c)); await say(W.sino(0)); if (!alive(my)) return; $('q').textContent = scr(W.zerook()); await say(W.zerook()); if (alive(my)) done() } })
    },
    /* 하나씩 짝 짓기 */
    pair(o, my) {
      var b = o.b || (() => { var x = ri(4, 9), y = ri(2, x - 1); return R() < .5 ? [x, y] : [y, x] })(), k = [kd(), kd()], m = Math.max(b[0], b[1]), gx = G.p ? 750 / m : Math.min(1240 / m, 190), s = Math.min(gx / (2.5 * U), .84), y = G.p ? [200, 490] : [170, 460], x0 = (G.p ? 400 : 700) - gx * (m - 1) / 2, E = [], lock = 1, c = 0, lo = Math.min(b[0], b[1]);
      ask(W.pair()); var sv = D.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'ln'); sv.setAttribute('viewBox', '0 0 ' + G.W + ' ' + G.H); st.append(sv);
      [0, 1].forEach(r => { E[r] = rng(1, b[r]).map(i => pic(k[r], x0 + gx * (i - 1), y[r], s, r ? 'div' : 'button')) });
      E[0].forEach((e, i) => e.onclick = async () => { if (e.disabled) return; e.disabled = true; if (i < b[1]) sv.insertAdjacentHTML('beforeend', '<path d="M' + (x0 + gx * i) + ' ' + (y[0] + 58 * s * 1.3) + 'V' + (y[1] - 62 * s * 1.3) + '"/>'); else e.classList.add('lone'); c++; await say(W.num(c)); if (alive(my) && c === b[0]) { E[1].slice(b[0]).forEach(x => x.classList.add('lone')); two() } });
      function two() { ask(W.pairq()); lock = 0; [0, 1].forEach(r => { var t = el('button', 'nc', G.p ? 260 + 280 * r : 1470, G.p ? 870 : y[r], dg(b[r])); t.setAttribute('aria-label', OB[k[r]] + ' ' + b[r] + '개'); if (G.p) { var q = pic(k[r], 0, 0, .34); q.style.left = '50%'; q.style.top = '-46px'; t.append(q) } t.onclick = async () => { if (lock) return; lock = 1; if (b[r] > lo) { t.classList.add('ok'); $('q').textContent = scr(W.pairok(m, lo)); await say(W.pairok(m, lo)); if (alive(my)) done() } else { no(t); await say(W.yet()); lock = 0 } } }) }
    },
    big(o, my) {
      var c = 0, tot = 4, s = o.small ? 1 : 0, dots = el('div', 'dots', G.W / 2, G.p ? 830 : 660, '<i></i>'.repeat(tot)), B = []; ask(W.big(s)); go();
      function go() { B.forEach(b => b.remove()); var a = ri(1, 9), b; do b = ri(1, 9); while (b === a); var lock = 0; B = [a, b].map((n, i) => { var e = el('button', 'nc xl', G.W / 2 + (i ? 1 : -1) * (G.p ? 190 : 230), G.p ? 430 : 330, dg(n)); e.onclick = async () => { if (lock) return; if ((n > (i ? a : b)) !== !!s) { lock = 1; e.classList.add('ok'); dots.children[c++].className = 'on'; await say(W.sino(n)); await wait(250); if (!alive(my)) return; c < tot ? go() : done() } else { no(e); say(W.yet()) } }; return e }) }
    }
  };
/*@ACTS@*/
  function dir(b) { el('div', 'dr', G.W / 2, G.p ? 330 : 250, '<span' + (b ? '' : ' class="on"') + '>앞</span><svg viewBox="0 0 300 20"><path d="M6 10H294"/><path d="M' + (b ? '16 3L6 10L16 17' : '284 3L294 10L284 17') + '"/></svg><span' + (b ? ' class="on"' : '') + '>뒤</span>') }
  /* 진행 */
  function step(i) {
    run++; sno = i; vq++; SOL = 0; st.innerHTML = ''; $('nx').hidden = 1; var L = UNIT.L[cur]; fit(); $('pg').innerHTML = L.S.map((x, j) => '<i class="' + (j < i ? 'd' : j === i ? 'n' : '') + '"></i>').join('');
    if (i >= L.S.length) return end(); $('nx').firstChild.textContent = '이어서'; T[L.S[i].a](L.S[i], run)
  }
  function end() {
    db[UNIT.id] = db[UNIT.id] || {}; db[UNIT.id][cur] = 1; save(); var L = UNIT.L[cur], t = W.bye(cur); $('q').textContent = L.t; Q = [t]; say(t); el('div', 'fin', G.W / 2, G.H / 2, thumb(cur) + '<p>' + t + '</p>'); $('nx').hidden = 0; $('nx').firstChild.textContent = cur + 1 < UNIT.L.length ? '다음 차시' : '차례로'
  }
  function open_(i) { cur = i; D.body.dataset.v = 'go'; $('nm').textContent = (i + 1) + '차시  ' + UNIT.L[i].t; if (location.hash !== '#' + (i + 1)) history.pushState(0, '', '#' + (i + 1)); shape(); step(0) }
  function home() { run++; vq++; au.pause(); cur = -1; D.body.dataset.v = 'home'; draw(); if (location.hash) history.pushState(0, '', location.pathname) }
  $('nx').onclick = () => { if (sno >= UNIT.L[cur].S.length) cur + 1 < UNIT.L.length ? open_(cur + 1) : home(); else step(sno + 1) };
  $('bk').onclick = e => { if (cur >= 0) { e.preventDefault(); home() } };
  $('sp').onclick = () => { if (db.mute) { db.mute = 0; save(); snd() } if (cur >= 0) say.apply(0, Q) };
  $('mu').onclick = () => { db.mute = db.mute ? 0 : 1; save(); snd(); if (db.mute) { vq++; au.pause() } }; function snd() { D.body.classList.toggle('mute', !!db.mute); $('mu').setAttribute('aria-pressed', !db.mute) } snd();
  $('fu').onclick = () => { D.fullscreenElement ? D.exitFullscreen() : D.documentElement.requestFullscreen && D.documentElement.requestFullscreen().catch(() => { }) };
  function clkh(h, m) { return '<img alt="" draggable="false" src="../img/clk.webp"><svg viewBox="-100 -100 200 200"><path class="hh" d="M0 8V-40" style="transform:rotate(' + (h * 30 + m / 2) + 'deg)"/><path class="hm" d="M0 10V-64" style="transform:rotate(' + m * 6 + 'deg)"/><circle r="6"/></svg>' }
  /* 차례: 차시마다 그 차시의 물건 */
  function th(k, x, y, w) { return '<img alt="" src="../img/' + k + '.webp" style="left:' + x + '%;top:' + y + '%;width:' + w + '%">' }
  function thumb(i) {
    var L = UNIT.L[i], h = ''; if (L.clk) h = '<span class="tk">' + clkh(L.clk[0], L.clk[1]) + '</span>'; else if (L.shp || L.wd || L.rul || L.txt || L.gr) h = th3(L); else if (L.th) h = L.th.map(a => th.apply(0, a)).join(''); else if (L.hole) h = '<span class="thh"><img alt="" src="../img/' + L.hole + '.webp"></span>'; else if (L.eq) h = '<span class="te' + (L.eq.join('').length > 3 ? ' lg' : '') + '">' + L.eq.map(x => typeof x === 'number' ? dg(x) : op(x)).join('') + '</span>'; else if (L.num) h = '<span class="tw t2' + (L.num > 99 ? ' t3' : '') + '">' + dg(L.num) + '</span>'; else if (L.nums) h = '<span class="ts t2' + (L.nums.length > 2 && L.nums[2] > 9 ? ' t3' : '') + '">' + L.nums.map(n => dg(n)).join('') + '</span>'; else if (L.bar) h = '<span class="te">' + dg(L.bar[0]) + '<em></em>' + dg(L.bar[1]) + '</span>'; else if (L.w) h = '<span class="tw">' + dg(L.w) + '</span>'; else if (L.train) h = th('engine', 2, 30, 34) + th('wa', 34, 36, 27) + th('wb', 59, 36, 27) + th('straw', 65, 24, 14); else if (L.seq) h = '<span class="ts">' + L.seq.map(n => dg(n)).join('') + '</span>';
    else if (L.plus) h = th('plate', 4, 14, 74) + th('cookie', 15, 34, 22) + th('cookie', 41, 34, 22) + '<i class="ph"></i>'; else if (L.cmp) h = [0, 1, 2, 3].map(x => th('apple', 5 + x * 23, 8, 21)).join('') + [0, 1, 2].map(x => th('mandarin', 5 + x * 23, 56, 21)).join('');
    else { var n = L.k[1], P = n > 5 ? [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]] : [[0, 0], [1, 0], [2, 0], [.5, 1], [1.5, 1]]; h = P.map(p => th(L.k[0], 12 + p[0] * 26, (n > 5 ? 0 : 12) + p[1] * (n > 5 ? 32 : 40), n > 5 ? 22 : 24)).join('') } return '<span class="th">' + h + '</span>'
  }
  function draw() { var d = db[UNIT.id] || {}, f = 0; $('ls').innerHTML = UNIT.L.map((L, i) => { var n = !d[i] && !f ? (f = 1) : 0; return '<li><a href="#' + (i + 1) + '" class="' + (d[i] ? 'd' : n ? 'n' : '') + '">' + thumb(i) + '<b>' + (i + 1) + '</b><span>' + L.t + '</span>' + (d[i] ? '<em>했어요</em>' : '') + '</a></li>' }).join('') }
  function route() { var m = +location.hash.slice(1); if (m >= 1 && m <= UNIT.L.length) { if (cur !== m - 1) open_(m - 1) } else if (cur >= 0) home() } addEventListener('popstate', route); addEventListener('hashchange', route);
  shape(); draw(); route(); window.G1T = { step: step, db: db, sol: wr => SOL ? SOL(wr) : null }
})();
