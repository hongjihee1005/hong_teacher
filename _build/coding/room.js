/* 미션·마음대로 그리기 화면: 화면 전체가 장소, 왼쪽에 명령 적는 종이 */
(function () {
  'use strict';
  var D = document, $ = function (i) { return D.getElementById(i) }, MS = window.CDR.ms, EX = window.CDR.ex, rec = CD.load(), pl = PL[rec.pl] ? rec.pl : 'sand', mi = 0, prog = [], sel = -1, fresh = true, un = [], anim = null, last = null, sp = rec.sp == null ? 1 : rec.sp;
  var BL = { fd: ['앞으로', '', 100, 1, 300], bk: ['뒤로', '', 50, 1, 300], rt: ['오른쪽으로', '°', 90, 1, 360], lt: ['왼쪽으로', '°', 90, 1, 360], rep: ['반복', '번', 4, 1, 36], end: ['반복 끝'], pu: ['선 멈추기'], pd: ['선 다시 긋기'], col: ['색', '', 1] }, SPN = ['느리게', '보통', '빠르게', '바로'];
  var box = $('cdS'), cb = $('cdB'), ct = $('cdT'), cv = $('cdV'), B, T, V, W, H, view, bgI, car, seen = [];
  function M() { return MS && MS[mi] } function start() { return MS ? M().start : [200, 200, 0] } function goal() { return MS ? CD.run(M().sol, M().start).segs : [] }
  function keep() { rec = CD.load(); rec.pl = pl; rec.sp = sp; if (MS) { rec.last = mi; rec.p = rec.p || {}; rec.p[mi] = prog } else rec.f = prog; CD.save(rec) }
  function push() { un.push(JSON.stringify([prog, sel])); if (un.length > 60) un.shift() }

  /* ── 그림판 ── */
  function look(S) {   // 목표와 내 선이 모두 들어오게
    var s = start(), b = CD.box([goal(), S || [], [[s[0], s[1], s[0], s[1]]]]), wide = innerWidth > 899, L = wide ? $('cdP').getBoundingClientRect().right + 20 : 14, m = Math.min(W, H) * .085, top = $('cdH').offsetHeight + 14 + m; view = CD.fit(b, L + m, top, W - L - 2 * m - (wide ? 30 : 0), H - top - m - (wide ? 78 : 26), MS ? 110 : 230);
  }
  function wd() { return (last && last.segs.length > 24 ? .62 : 1) * Math.max(6, Math.min(26, Math.min(W, H) * .03 * Math.min(1, Math.max(.45, view.z / 2.2)))) } function cs() { return Math.max(48, Math.min(170, Math.min(W, H) * .17 * Math.min(1, Math.max(.6, view.z / 2)))) }
  function pt(x, y) { return [x * view.z + view.x, y * view.z + view.y] }
  function back() { if (!bgI) return; CD.paint(B, bgI, pl, W, H); CD.dots(B, CD.map(goal(), view), PL[pl].dot, Math.max(3.4, wd() * .24), PL[pl].und); ruler() }
  function ruler() { var w = 100 * view.z, r = W - 26, y = H - 30, c = B; if (w > W * .5 || innerWidth < 900) return; c.save(); c.fillStyle = 'rgba(255,254,250,.8)'; c.beginPath(); c.rect(r - w - 12, y - 30, w + 24, 40); c.fill(); c.strokeStyle = PL[pl].ink; c.fillStyle = PL[pl].ink; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(r - w, y - 7); c.lineTo(r - w, y); c.lineTo(r, y); c.lineTo(r, y - 7); c.stroke(); c.font = '800 18px BK,sans-serif'; c.textAlign = 'center'; c.fillText('100', r - w / 2, y - 7); c.restore() }
  function trail(S) { T.clearRect(0, 0, W, H); if (S.length) PL[pl].trail(T, CD.map(S, view), wd()); seen = S }
  function ride(x, y, h, turn) {   // 움직이는 것 + 돌 때 각도
    V.clearRect(0, 0, W, H); var p = pt(x, y); if (turn && Math.abs(turn.v) < 361) { var r = cs() * .92, a = (turn.from - 90) * Math.PI / 180, b = (h - 90) * Math.PI / 180, mid = (a + b) / 2, g = Math.round(Math.abs(h - turn.from)); V.save(); V.lineCap = 'round'; V.lineWidth = 9; V.strokeStyle = 'rgba(255,255,255,.85)'; V.beginPath(); V.arc(p[0], p[1], r, a, b, b < a); V.stroke(); V.lineWidth = 5; V.strokeStyle = '#D2402C'; V.stroke(); V.setLineDash([2, 10]); V.lineWidth = 4; V.beginPath(); V.moveTo(p[0], p[1]); V.lineTo(p[0] + r * 1.35 * Math.cos(a), p[1] + r * 1.35 * Math.sin(a)); V.stroke(); V.setLineDash([]); V.font = '900 ' + Math.round(Math.max(22, cs() * .25)) + 'px BK,sans-serif'; V.textAlign = 'center'; V.textBaseline = 'middle'; V.lineWidth = 8; V.lineJoin = 'round'; V.strokeStyle = '#fff'; V.fillStyle = '#B2321F'; var q = [p[0] + (r + cs() * .3) * Math.cos(mid), p[1] + (r + cs() * .3) * Math.sin(mid)]; q[0] = Math.max(40, Math.min(W - 40, q[0])); if (q[1] > H - 26) { q[1] = H - 26; q[0] += q[0] < p[0] ? -cs() * .28 : cs() * .28 } V.strokeText(g + '°', q[0], q[1]); V.fillText(g + '°', q[0], q[1]); V.restore() }
    if (car) CD.drive(V, car, pl, p[0], p[1], h, cs());
  }
  function rest() { var P = last && last.path[last.path.length - 1], s = start(); if (P) ride(P.x, P.y, P.h); else ride(s[0], s[1], s[2]) }
  function size() { W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; stop(); B = CD.size(cb, W, H); T = CD.size(ct, W, H); V = CD.size(cv, W, H); all() }
  function all() { look(last && last.segs); back(); trail(last ? last.segs : []); rest() }
  function place(k) { pl = k; D.body.dataset.p = k; stop(); D.querySelectorAll('[data-pl]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pl === k)) }); $('cdGo').textContent = PL[k].go; bgI = car = null; CD.bg(k, function (i) { if (pl === k) { bgI = i; if (W) back() } }); CD.car(k, function (i) { if (pl === k) { car = i; if (W) rest() } }); if (W) all() }

  /* ── 움직이기 ── */
  function stop() { if (anim) { cancelAnimationFrame(anim.id); anim = null; line(-1); $('cdGo').textContent = PL[pl].go } }
  function line(i) { D.querySelectorAll('#cdL li').forEach(function (l) { l.classList.toggle('go', +l.dataset.i === i) }); if (i >= 0) { var e = D.querySelector('#cdL li.go'), b = $('cdL'); if (e && b.scrollHeight > b.clientHeight) b.scrollTop = Math.max(0, e.offsetTop - b.clientHeight / 2) } }
  function go(one) {
    if (one && anim && anim.one) { anim.k++; anim.t0 = 0; anim.wait = false; return } if (anim) { stop(); if (!one) { all(); return } } if (!prog.length) { say('먼저 아래 명령을 눌러 적어요.'); return }
    var R = CD.run(prog, start()); if (R.err) { say(R.err); return } say(''); if (innerWidth < 900) scrollTo({ top: 0, behavior: 'smooth' }); last = R; look(R.segs); back(); var L = R.path; if (!L.length) { last = null; trail([]); say('움직이는 명령을 넣어요. 앞으로, 오른쪽으로 같은 명령이에요.'); return } trail([]);
    if (sp === 3 && !one) return done(R);
    var tot = 0, s = start(), v = [100, 230, 620][sp], tv = [90, 200, 560][sp]; L.forEach(function (p) { tot += p.turn != null ? Math.abs(p.turn) / tv + .08 : Math.hypot(p.x - s[0], p.y - s[1]) / v; s = [p.x, p.y] }); var f = one ? 1 : Math.max(1, tot / [40, 16, 7][sp]);
    anim = { k: 0, t0: 0, one: one, id: 0 }; var A = anim; $('cdGo').textContent = '멈추기';
    function from(k) { var p = L[k - 1], q = start(); return p ? [p.x, p.y, p.h] : q }
    function tick(t) {
      if (anim !== A) return; A.id = requestAnimationFrame(tick); if (A.wait) return; var p = L[A.k]; if (!p) { stop(); return done(R) } if (!A.t0) { A.t0 = t; line(p.at) }
      var a = from(A.k), d = p.turn != null ? Math.abs(p.turn) / tv + .08 : Math.hypot(p.x - a[0], p.y - a[1]) / v, q = Math.min(1, Math.max(0, (t - A.t0) / 1000 * f / Math.max(d, .02))), x = a[0] + (p.x - a[0]) * q, y = a[1] + (p.y - a[1]) * q, h = a[2] + (p.h - a[2]) * q;
      if (p.seg >= 0) { var S = R.segs[p.seg]; trail(R.segs.slice(0, p.seg).concat([[S[0], S[1], x, y, S[4]]])) } ride(x, y, h, p.turn != null ? { v: p.turn, from: a[2] } : null);
      if (q >= 1) { if (p.seg < 0 && A.k && !L[A.k - 1]) trail([]); if (one) { A.wait = true; if (A.k === L.length - 1) { A.k++; A.wait = false } } else { A.k++; A.t0 = 0 } }
    } A.id = requestAnimationFrame(tick);
  }
  function done(R) {
    trail(R.segs); rest(); if (!MS) { say('다 그렸어요. 선 ' + R.segs.length + '개'); return } var n = CD.count(prog), best = CD.count(M().sol);
    if (!CD.same(R.segs, goal())) { say('점선과 달라요. 한 칸씩 보며 어디서 달라지는지 찾아봐요.', M().hint ? '<button type="button" id="cdHint">힌트</button>' : '', 'no'); return }
    var hh = $('cdH').offsetHeight, st = n <= best ? 3 : n <= best + 2 ? 2 : 1; rec = CD.load(); rec.s = rec.s || {}; rec.s[mi] = Math.max(rec.s[mi] || 0, st); CD.save(rec);
    say('<b class="s">' + '★★★'.slice(0, st) + '<i>' + '★★★'.slice(st) + '</i></b><span>' + M().idea + (st < 3 ? ' <em>명령 ' + best + '개로도 할 수 있어요.</em>' : '') + '</span>', mi < MS.length - 1 ? '<button type="button" id="cdN">이어서</button>' : '<a href="index.html">모두 해냈어요</a>', 'ok', 1); if ($('cdH').offsetHeight > hh + 26) all();
  }
  function say(t, b, c, html) { var e = $('cdM'); e.className = 'ms ' + (c || ''); e[html ? 'innerHTML' : 'textContent'] = t; if (b) e.insertAdjacentHTML('beforeend', b); if (!t && MS) e.textContent = M().goal; else if (!t) e.textContent = '명령을 이어 무늬를 만들어요' }
  function wipe() {   // 지우기: 장소마다 다르게
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !seen.length) { last = null; all(); return } var S = seen, t0 = 0, k = pl; stop(); last = null; var me = anim = { id: 0 };
    me.id = requestAnimationFrame(function f(t) {
      if (anim !== me) return; if (!t0) t0 = t; var q = Math.min(1, Math.max(0, (t - t0) / 850)); T.clearRect(0, 0, W, H); T.save(); var e = W * (1 - q * 1.35);
      if (k === 'sand') { T.beginPath(); T.rect(0, 0, Math.max(0, e), H); T.clip() } else { T.globalAlpha = 1 - q; if (k === 'sky') T.translate(W * .12 * q, -20 * q) }
      PL[k].trail(T, CD.map(S, view), wd()); T.restore();
      if (k === 'sand') { var g = T.createLinearGradient(e, 0, e + W * .4, 0); g.addColorStop(0, 'rgba(255,254,246,.95)'); g.addColorStop(.06, 'rgba(191,229,221,.85)'); g.addColorStop(.5, 'rgba(120,195,190,.55)'); g.addColorStop(1, 'rgba(120,195,190,0)'); T.fillStyle = g; T.beginPath(); T.moveTo(e + W * .4, 0); for (var y = 0; y <= H; y += 20)T.lineTo(e + 22 * Math.sin(y / 60 + q * 5), y); T.lineTo(e + W * .4, H); T.fill() }
      if (k === 'yard') { T.fillStyle = 'rgba(140,195,225,' + (.8 * Math.sin(q * 3.14)) + ')'; for (var i = 0; i < 70; i++) { T.beginPath(); T.arc((i * 97 % 101) / 101 * W, ((i * 53 % 89) / 89 + q * .25) * H, 3 + i % 5, 0, 7); T.fill() } }
      if (q < 1) me.id = requestAnimationFrame(f); else { anim = null; all() }
    }); rest();
  }

  /* ── 명령 적는 종이 ── */
  function deps(p) { var d = 0, o = []; for (var i = 0; i < p.length; i++) { if (p[i][0] === 'end') d--; if (d < 0) return null; o.push(d); if (p[i][0] === 'rep') d++ } return d ? null : o }
  function pair(i) { var d = 0, s = prog[i][0] === 'rep' ? 1 : -1; for (var j = i; j >= 0 && j < prog.length; j += s) { if (prog[j][0] === 'rep') d++; if (prog[j][0] === 'end') d--; if (!d) return j } return i }
  function list() {
    var o = deps(prog) || [], u = $('cdL'), at = u.scrollTop, C = PL.INK;
    u.innerHTML = prog.map(function (b, i) { var k = b[0], q = BL[k], t = k === 'rep' ? '<b>' + b[1] + '</b>번 반복' : q[0] + (k === 'col' ? '<i class="c" style="background:' + (C[b[1]] || '#fff') + '"></i>' : q[2] != null ? '<b>' + b[1] + q[1] + '</b>' : ''); return '<li data-i="' + i + '" class="k-' + k + (i === sel ? ' on' : '') + '" style="--d:' + o[i] + '"><button type="button" class="r" aria-pressed="' + (i === sel) + '">' + t + '</button>' + (i === sel ? '<span class="op"><button type="button" data-a="up" aria-label="위로">▲</button><button type="button" data-a="dn" aria-label="아래로">▼</button><button type="button" data-a="del" aria-label="지우기">✕</button></span>' : '') + '</li>' }).join('') || '<li class="em">아래 명령을 누르면<br>여기에 차례로 적혀요</li>'; u.scrollTop = at;
    var e = u.querySelector('.on'); if (e) { if (e.offsetTop + e.offsetHeight > u.scrollTop + u.clientHeight) u.scrollTop = e.offsetTop + e.offsetHeight - u.clientHeight + 6; else if (e.offsetTop < u.scrollTop) u.scrollTop = e.offsetTop }
    var b = prog[sel], num = b && BL[b[0]][2] != null && b[0] !== 'col'; $('cdK').hidden = !num; $('cdC').hidden = !(b && b[0] === 'col'); if (num) $('cdKt').innerHTML = BL[b[0]][0] + ' <b>' + b[1] + BL[b[0]][1] + '</b>'; if (b && b[0] === 'col') $('cdC').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.c === b[1])) });
    $('cdU').disabled = !un.length; $('cdX').disabled = !prog.length; if (MS) $('cdQ').innerHTML = '명령 <b>' + CD.count(prog) + '</b>개<span>별 셋 ' + CD.count(M().sol) + '개</span>';
  }
  function edit() { stop(); if (last) { last = null; all(); say('') } keep(); list() }
  function add(k) { push(); var q = BL[k], at = sel >= 0 ? sel + 1 : prog.length; prog.splice(at, 0, q[2] != null ? [k, q[2]] : [k]); if (k === 'rep') prog.splice(at + 1, 0, ['end']); sel = at; fresh = true; edit() }
  function act(a) {
    var i = sel, b = prog[i], j, q; if (!b) return; push(); if (a === 'del') { if (b[0] === 'rep' || b[0] === 'end') { j = pair(i); prog.splice(Math.max(i, j), 1); prog.splice(Math.min(i, j), 1); sel = Math.min(i, j) - 1 } else { prog.splice(i, 1); sel = i - 1 } if (sel < 0 && prog.length) sel = 0; fresh = true; return edit() }
    j = i + (a === 'up' ? -1 : 1); q = prog.slice(); if (j < 0 || j >= q.length) { un.pop(); return } q[i] = prog[j]; q[j] = b; if (!deps(q)) { un.pop(); return } prog = q; sel = j; edit();
  }
  function key(n) { var b = prog[sel], q = b && BL[b[0]]; if (!q || q[2] == null || b[0] === 'col') return; if (fresh || n === '+' || n === '-') push(); var v = b[1]; if (n === '+') v++; else if (n === '-') v--; else if (n === '<') v = Math.floor((fresh ? v : v) / 10); else { v = fresh ? +n : v * 10 + +n; if (v > q[4]) v = +n } fresh = false; if (n === '+' || n === '-') fresh = true; prog[sel] = [b[0], Math.min(q[4], Math.max(n === '+' || n === '-' ? q[3] : 0, v))]; edit() }
  function fix() { prog.forEach(function (b) { var q = BL[b[0]]; if (q[3] && b[1] < q[3]) b[1] = q[3] }) }
  function open(i) { stop(); mi = i; un = []; sel = -1; last = null; prog = ((rec.p || {})[i] || []).slice(); if (!deps(prog)) prog = []; history.replaceState(null, '', '#m' + (i + 1)); $('cdT1').textContent = M().title; $('cdNo').textContent = i + 1; $('cdPv').disabled = !i; $('cdNx').disabled = i === MS.length - 1; D.querySelectorAll('[data-if]').forEach(function (e) { e.hidden = !M()[e.dataset.if] }); say(''); keep(); list(); if (W) all() }

  D.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset, li = b.closest('#cdL li');
    if (d.k) { fix(); add(d.k) } else if (d.a) { fix(); act(d.a) } else if (d.n) key(d.n); else if (d.pl) { place(d.pl); keep(); list() } else if (d.c) { push(); prog[sel] = ['col', +d.c]; edit() } else if (d.ex) { push(); prog = JSON.parse(JSON.stringify(EX[+d.ex].prog)); sel = -1; edit(); go() }
    else if (li && b.classList.contains('r')) { fix(); var i = +li.dataset.i; sel = sel === i ? -1 : i; fresh = true; list() }
    else if (b.id === 'cdGo') { fix(); sel = -1; list(); go() } else if (b.id === 'cdO') { fix(); if (!(anim && anim.one)) { sel = -1; list() } go(1) } else if (b.id === 'cdU') { var u = un.pop(); if (u) { u = JSON.parse(u); prog = u[0]; sel = u[1]; fresh = true; edit() } }
    else if (b.id === 'cdX') { push(); prog = []; sel = -1; keep(); list(); say(''); wipe() } else if (b.id === 'cdSp') { sp = (sp + 1) % 4; b.lastChild.nodeValue = SPN[sp]; keep() } else if (b.id === 'cdHint') { b.outerHTML = '<span>' + M().hint + '</span>' } else if (b.id === 'cdN' || b.id === 'cdNx') open(mi + 1); else if (b.id === 'cdPv') open(mi - 1);
    else if (b.id === 'cdPng') { var c = D.createElement('canvas'); c.width = cb.width; c.height = cb.height; var x = c.getContext('2d'); x.drawImage(cb, 0, 0); x.drawImage(ct, 0, 0); var a = D.createElement('a'); a.download = 'coding-art.png'; a.href = c.toDataURL('image/png'); D.body.appendChild(a); a.click(); a.remove() }
    else if (b.id === 'cdPr') sheet();
  });
  D.addEventListener('keydown', function (e) { if (e.ctrlKey || e.metaKey || e.altKey) return; if (/^\d$/.test(e.key) && sel >= 0) key(e.key); else if (e.key === 'Backspace' && sel >= 0 && prog[sel]) { e.preventDefault(); if (!$('cdK').hidden) key('<'); else act('del') } else if (e.key === 'Delete' && sel >= 0) act('del'); else if (e.key === 'Enter' && sel >= 0 && !(e.target.closest && e.target.closest('button,a,summary') && !e.target.closest('#cdL'))) { e.preventDefault(); fix(); sel = -1; list() } });

  /* ── 활동지 인쇄 ── */
  function sheet() {
    var pg = [], per = 4, i; for (i = 0; i < MS.length; i += per)pg.push(MS.slice(i, i + per).map(function (m, j) {
      var S = CD.run(m.sol, m.start).segs, v = CD.fit(CD.box([S]), 30, 30, 340, 340, 100), q = CD.map(S, v), s = [m.start[0] * v.z + v.x, m.start[1] * v.z + v.y];
      return '<div class="tp-card"><p class="tp-t">미션 ' + (i + j + 1) + '. ' + m.title + '</p><p class="tp-g">' + m.goal + '</p><div class="tp-body"><svg viewBox="0 0 400 400" class="tp-svg">' + q.map(function (l) { return '<line x1="' + l[0].toFixed(1) + '" y1="' + l[1].toFixed(1) + '" x2="' + l[2].toFixed(1) + '" y2="' + l[3].toFixed(1) + '" class="tp-seg"/>' }).join('') + '<path d="M0 -27L15 15L0 6L-15 15Z" transform="translate(' + s[0].toFixed(1) + ' ' + s[1].toFixed(1) + ') rotate(' + m.start[2] + ')" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/></svg><div class="tp-lines">' + Array(9).join('<div class="tp-line"></div>') + '</div></div></div>' }).join(''));
    $('ttSheet').innerHTML = pg.map(function (h) { return '<div class="tp-pg"><div class="tp-hd"><b>그림 미션 활동지</b><span>이름 ______________</span></div><div class="tp-grid">' + h + '</div><p class="tp-ft">화살표에서 출발해요. 명령을 한 줄에 하나씩 써요(예: 앞으로 100 / 오른쪽으로 90° / 4번 반복 … 반복 끝). · 초등교사 홍지희</p></div>' }).join('');
    D.documentElement.classList.add('tt-printing'); var f = function () { D.documentElement.classList.remove('tt-printing'); removeEventListener('afterprint', f) }; addEventListener('afterprint', f); setTimeout(function () { print() }, 80);
  }
  $('cdSp').lastChild.nodeValue = SPN[sp]; if (MS) { var h = /#m(\d+)/.exec(location.hash); place(pl); open(h ? Math.min(MS.length, Math.max(1, +h[1])) - 1 : Math.min(MS.length - 1, rec.last || 0)) } else { prog = rec.f || []; if (!deps(prog)) prog = []; place(pl); say(''); list() }
  addEventListener('hashchange', function () { var h = /#m(\d+)/.exec(location.hash); if (MS && h && +h[1] - 1 !== mi && MS[+h[1] - 1]) open(+h[1] - 1) });
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(size, 80) }); size(); if (D.fonts) D.fonts.ready.then(function () { if (!anim) size() });
})();
