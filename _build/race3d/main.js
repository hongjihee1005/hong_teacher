/* 연산 자동차 경주 — 경주 진행과 화면 */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i) }, app = $('app'), KEY = 'hj-race-v1', DB = { g: 3, u: {}, pace: 'm', lv: 'x', riv: 'm', track: 'beach', kind: 'sport', col: 0, star: 0, best: {} };
  try { Object.assign(DB, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)) } catch (e) {} }
  var h = /^#g([3-6])$/.exec(location.hash); if (h) DB.g = +h[1];
  var CALM = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var COL = [['#D8342A', '빨강'], ['#1F6FC4', '파랑'], ['#F2B01E', '노랑'], ['#1E9A6B', '초록'], ['#7B4BC0', '보라', 5], ['#F07FA8', '분홍', 5]], KIND = [['sport', '경주차', 0], ['mini', '꼬마차', 3], ['truck', '짐차', 9]];
  var LVL = [['b', '기본'], ['x', '섞어서'], ['h', '조금 어렵게']];
  var PACE = [['l', '넉넉히', 1.5], ['m', '보통', 1], ['s', '빠르게', .72]], RIV = [['e', '느긋하게', [.98, .92, .86]], ['m', '보통', [1.1, 1.03, .95]], ['h', '빠르게', [1.32, 1.2, 1.08]], ['g', '내 기록']];
  var TRK = [['beach', '바닷가'], ['snow', RTH.snow.green ? (/[am]/.test(RSN.S.set) ? '가을 산' : '푸른 산') : '눈 덮인 산'], ['city', '밤 도시']];
  var STAR = function (on) { return '<svg viewBox="0 0 24 24" class="' + (on ? '' : 'off') + '" aria-hidden="true"><path fill="#F2A71B" d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.4 7.1L12 17.7l-6.4 3.5L7 14.1 1.8 9.2l7.1-.9z"/></svg>' };
  function fit(e) { e.style.fontSize = ''; var k = 0, f = parseFloat(getComputedStyle(e).fontSize); while (e.scrollWidth > e.clientWidth + 1 && k++ < 12) e.style.fontSize = (f *= .94) + 'px' }   // 긴 식은 칸에 맞게
  function unit() { var L = RQ.units[DB.g]; return L.filter(function (u) { return u.id === DB.u[DB.g] })[0] || L[0] }
  function rkey() { return DB.g + '-' + unit().id + '-' + DB.pace + (DB.lv === 'b' ? '' : '-' + DB.lv) }
  function tm(s) { var m = Math.floor(s / 60); return (m ? m + '분 ' : '') + (s - m * 60).toFixed(1) + '초' }
  function btns(el, L, cur, f) { el.innerHTML = L.map(function (q) { return '<button type="button" data-v="' + q[0] + '" aria-pressed="' + (String(q[0]) === String(cur)) + '">' + q[1] + '</button>' }).join(''); el.onclick = function (e) { var b = e.target.closest('[data-v]'); if (b) f(b.dataset.v) } }
  function draw() {
    var u = unit(), b = DB.best[rkey()];
    btns($('gr'), [3, 4, 5, 6].map(function (g) { return [g, g + '학년'] }), DB.g, function (v) { DB.g = +v; save(); draw() });
    btns($('un'), RQ.units[DB.g].map(function (q) { return [q.id, '<small>' + (q.sem ? q.sem.replace(/(\d)학기 (\d)단원/g, '$1-$2').split(' ')[0] : '') + '</small>' + q.nm] }), u.id, function (v) { DB.u[DB.g] = v; save(); draw() });
    btns($('trk'), TRK, DB.track, function (v) { DB.track = v; save(); draw(); RW.build(500, v) }); btns($('lvl'), LVL, DB.lv, function (v) { DB.lv = v; save(); draw() }); btns($('pace'), PACE, DB.pace, function (v) { DB.pace = v; save(); draw() }); btns($('riv'), RIV, DB.riv, function (v) { DB.riv = v; save(); draw() });
    $('rec').textContent = b ? '이 단원 최고 기록 ' + tm(b.t) : DB.riv === 'g' ? '아직 기록이 없어서 처음에는 혼자 달려요' : '문제 ' + plan(u).n + '개, 약 ' + Math.max(1, Math.round(plan(u).t * 1.05 / 60)) + '분';
    $('kinds').innerHTML = KIND.map(function (k) { return '<button type="button" data-k="' + k[0] + '" aria-pressed="' + (k[0] === DB.kind) + '"' + (DB.star < k[2] ? ' aria-disabled="true"' : '') + '>' + k[1] + '</button>' }).join('');
    $('cols').innerHTML = COL.map(function (c, i) { return DB.star < (c[2] || 0) ? '' : '<button type="button" data-c="' + i + '" style="--c:' + c[0] + '" aria-label="' + c[1] + '" aria-pressed="' + (i === DB.col) + '"></button>' }).join('');
    $('stars').innerHTML = STAR(1) + ' 모은 별 ' + DB.star + '개';
  }
  $('ver').innerHTML = '<option value="">오늘 (' + RSN.L[RSN.today].nm + ')</option>' + RSN.order.map(function (k) { return '<option value="' + k + '"' + (RSN.pick === k ? ' selected' : '') + '>' + RSN.L[k].nm + '</option>' }).join(''); $('ver').onchange = function () { save(); if (location.search) history.replaceState(null, '', location.pathname + location.hash); RSN.go(this.value) };
  $('kinds').onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var k = KIND.filter(function (q) { return q[0] === b.dataset.k })[0]; if (DB.star < k[2]) { $('stars').innerHTML = k[1] + '는 별 ' + k[2] + '개를 모으면 열려요'; return } DB.kind = k[0]; save(); draw(); mkMe() };
  $('cols').onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; DB.col = +b.dataset.c; save(); draw(); mkMe() };

  /* ── 경주 ── */
  var CR = 32, me, S = null, HB = null, paused = false;
  function plan(u) { var p = PACE.filter(function (q) { return q[0] === DB.pace })[0][2], t = u.k.reduce(function (a, k) { return a + RQ.SEC[k] }, 0) / u.k.length * p * (1 + (RQ.HT - 1) * RQ.LVN[DB.lv]); t = Math.max(5.5, t); var n = Math.max(5, Math.min(10, Math.round(105 / t))); return { n: n, q: t, t: n * (t + 2.6) + 6 } }
  function mkMe() { if (me) RW.remove(me); me = RW.car(DB.kind, COL[DB.col][0]) }
  function start() {
    RS.on(); var u = unit(), pl = plan(u), qs = RQ.make(u.k, pl.n, Math.random, DB.lv), sum = qs.reduce(function (a, q) { return a + q.sec }, 0), s = 70, gs = [];
    if (S) S.cars.forEach(function (c) { if (c !== S.me) RW.remove(c.o) });
    qs.forEach(function (q) { s += CR * (pl.n * pl.q * (.5 / pl.n + .5 * q.sec / sum) + 2.6); gs.push(s) });
    var len = s + 150; RW.build(len, DB.track);
    S = { qs: qs, gs: gs, len: len, i: -1, t: 0, st: 'count', c: 3.7, cd: 4, wrong: [], right: 0, key: rkey(), log: [], cars: [], gate: null, fb: 0, shake: 0 };
    S.me = { o: me, s: -9, v: 0, lane: 0, lat: 0, me: 1, c: COL[DB.col][0], turbo: 0, slow: 0, boost: false, yaw: 0 }; S.cars.push(S.me);
    if (DB.riv === 'g') { var b = DB.best[S.key]; if (b) { var o = RW.car(b.kind || 'sport', '#EAF4FF'); o.userData.mats.forEach(function (m) { m.transparent = true; m.opacity = .42; m.depthWrite = true }); o.traverse(function (x) { x.castShadow = false }); S.cars.push({ o: o, s: -9, v: 0, lane: 1, lat: RW.LANE * .5, ghost: b, c: '#EAF4FF', turbo: 0 }) } }
    else { var m = RIV.filter(function (q) { return q[0] === DB.riv })[0][2], cs = COL.slice(0, 4).filter(function (c, i) { return i !== DB.col }), ks = ['sport', 'mini', 'truck'], pos = [[0, 1], [-1, -3.5], [1, -3.5]]; m.forEach(function (k, i) { S.cars.push({ o: RW.car(ks[i], cs[i][0]), s: pos[i][1], v: 0, lane: pos[i][0], lat: pos[i][0] * RW.LANE, k: k, ph: i * 2.1, c: cs[i][0], turbo: 0, nx: 0, yaw: 0 }) }) }
    app.className = 'race ' + DB.track; $('hud').hidden = false; $('res').hidden = true; $('pau').hidden = true; $('bPause').hidden = $('bQuit').hidden = false; $('qb').hidden = true; $('bst').disabled = true; $('bst').classList.remove('on'); paused = false; $('pop').hidden = true;
    $('map').innerHTML = gs.map(function (g) { return '<u style="bottom:' + g / len * 100 + '%"></u>' }).join('') + S.cars.map(function (c, i) { return '<i data-i="' + i + '"' + (c.me ? ' class="me"' : '') + ' style="--c:' + c.c + '"></i>' }).join('');
    S.dots = [].slice.call($('map').querySelectorAll('i')); camK = 0; RS.play(); if (document.activeElement) document.activeElement.blur();
  }
  function nextQ() {
    S.i++; var q = S.qs[S.i]; $('qb').className = 'qb'; if (!q) { $('qb').hidden = true; $('bst').disabled = true; return }
    $('qb').hidden = false; $('ask').innerHTML = (q.think ? '<b>생각하는 문제</b> ' : q.hard ? '<b>조금 어려운 문제</b> ' : '') + RQ.ask(q); $('q').innerHTML = RQ.html(q); fit($('q'));
    var lg = [0, 1, 2].some(function (k) { return RQ.optParts(q, k)[0].length > 7 }); $('an').innerHTML = [0, 1, 2].map(function (k) { return '<button type="button" data-l="' + (k - 1) + '"' + (lg ? ' class="lg"' : '') + ' aria-label="' + ['왼쪽', '가운데', '오른쪽'][k] + ' 문">' + RQ.optHtml(q, k) + '</button>' }).join('');
    S.asked = true; $('bst').disabled = false; lane(S.me.lane); S.gate = RW.gate(S.gs[S.i], [0, 1, 2].map(function (k) { return RQ.optParts(q, k) })); S.gate.scale.y = .01;
  }
  function lane(n) { n = Math.max(-1, Math.min(1, n)); if (S.me.lane !== n && S.st === 'run') RS.lane(); S.me.lane = n; if (S.asked) [].forEach.call($('an').children, function (b) { b.setAttribute('aria-pressed', +b.dataset.l === n) }) }
  function boost(on) { if (!S || S.st !== 'run' || !S.asked) on = false; if (S.me.boost !== on && on) RS.boost(); S.me.boost = on; $('bst').classList.toggle('on', on) }
  function pass() {
    var q = S.qs[S.i], k = Math.max(-1, Math.min(1, Math.round(S.me.lat / RW.LANE))) + 1, ok = k === q.ok; S.asked = false; boost(false); $('bst').disabled = true; RW.gateShow(S.gate, q.ok, k); S.old = S.gate; S.gi = S.i;
    [].forEach.call($('an').children, function (b, i) { b.className += i === q.ok ? ' ok' : i === k ? ' no' : ''; b.setAttribute('aria-pressed', false) });
    var p = me.position.clone(); p.y += 1.5; var f = RW.at(S.me.s, 0), d = RW.V(Math.sin(f.th), 0, -Math.cos(f.th));
    if (ok) { S.right++; S.me.turbo = 3; S.fb = 1.3; $('qb').classList.add('good'); $('ask').textContent = '정답! 빨라져요'; $('q').innerHTML = RQ.html(q, 1); fit($('q')); RW.burst(p, 46, 0, d.multiplyScalar(26)); RS.ok() }
    else { S.wrong.push(q); S.me.slow = 2.1; S.me.wob = 1; S.wi = S.wi || []; S.wi.push(k); S.fb = 3; $('qb').classList.add('bad'); $('ask').textContent = '바른 답은 이것이에요. 까닭은 도착해서 봐요'; $('q').innerHTML = RQ.html(q, 1); fit($('q')); RW.burst(p, 30, 1, d.multiplyScalar(14)); RS.no() }
  }
  function rankOf() { return 1 + S.cars.filter(function (c) { return !c.me && (c.fin ? !S.me.fin || c.fin < S.me.fin : c.s > S.me.s) }).length }
  function step(dt) {
    var m = S.me, i;
    if (S.st === 'count') { S.c -= dt; var n = Math.ceil(S.c - .7); if (n !== S.cd) { S.cd = n; $('cnt').innerHTML = n > 0 ? '<span>' + n + '</span>' : '<span>출발!</span>'; RS.beep(n <= 0) } if (S.c <= .7) { S.st = 'run'; setTimeout(function () { $('cnt').innerHTML = '' }, 800); nextQ() } }
    if (S.st === 'run' || S.st === 'end') {
      S.t += dt; var tg = CR * (m.boost ? 1.9 : 1); if (m.turbo > 0) { m.turbo -= dt; tg = Math.max(tg, CR * 1.45) } if (m.slow > 0) { m.slow -= dt; tg = CR * .42 } if (S.st === 'end') tg = Math.max(0, CR * .8 - (S.t - m.fin) * 9);
      m.v += (tg - m.v) * Math.min(1, dt * (tg > m.v ? 1.5 : 2.6)); m.s += m.v * dt;
      if (S.gate && S.gate.scale.y < 1) S.gate.scale.y = Math.min(1, S.gate.scale.y + dt * 2.5);
      if (S.asked && m.s >= S.gs[S.i]) pass();
      if (S.fb > 0) { S.fb -= dt; if (S.fb <= 0) nextQ() }
      if (S.st === 'run') { while (S.log.length * .5 <= S.t) S.log.push(+(m.s / S.len).toFixed(4)) }
      S.cars.forEach(function (c) {
        if (c.me) return; if (c.ghost) { var L = c.ghost.p, x = S.t * 2, j = Math.min(L.length - 1, Math.floor(x)), a = L[j], b = j + 1 < L.length ? L[j + 1] : 1; var ns = x >= L.length ? S.len + (S.t - c.ghost.t) * CR * .5 : (a + (b - a) * (x - j)) * S.len; c.v = Math.max(0, (ns - c.s) / dt); c.s = ns; if (!c.fin && S.t >= c.ghost.t) c.fin = c.ghost.t; return }
        var gap = c.s - m.s, k = c.k * (1 + .07 * Math.sin(S.t * .5 + c.ph)) * Math.max(.88, Math.min(1.12, 1 - gap / 900)); if (c.turbo > 0) { c.turbo -= dt; k *= 1.22 } while (S.gs[c.nx] < c.s) { c.nx++; if (Math.random() < .7) c.turbo = 1.6; if (Math.random() < .5) c.lane = [-1, 0, 1][Math.random() * 3 | 0] }
        var t = c.fin ? Math.max(0, CR * .9 - (S.t - c.fin) * 9) : CR * k; c.v += (t - c.v) * Math.min(1, dt * 1.3); c.s += c.v * dt; if (!c.fin && c.s >= S.len) c.fin = S.t;
        S.cars.forEach(function (o) { if (o === c || o.ghost) return; if (Math.abs(o.s - c.s) < 9 && Math.abs(o.lane - c.lane) < .5 && (o.me || o.k > c.k)) { c.lane = o.lane === 0 ? (c.lat >= o.lat ? 1 : -1) : 0; if (Math.abs(o.s - c.s) < 5.5 && Math.abs(o.lat - c.lat) < 2.3) c.v *= 1 - dt * 1.2 } });
      });
      if (S.st === 'run' && m.s >= S.len) { m.fin = S.t; S.st = 'end'; S.rank = rankOf(); RS.fin(); RW.burst(me.position.clone().add(RW.V(0, 2, 0)), 90, 0, RW.V(0, 3, 0)); setTimeout(result, 2300) }
    }
    S.cars.forEach(function (c) {
      var tx = c.lane * RW.LANE, d = tx - c.lat, mv = Math.max(-1, Math.min(1, d * .55)); if (c.v > 2 || S.st !== 'count') c.lat += Math.max(-13 * dt, Math.min(13 * dt, d * Math.min(1, dt * 4.4))); if (c.wob > 0) c.wob = Math.max(0, c.wob - dt * .55);
      var w = c.wob ? Math.sin(c.wob * 17) * c.wob * .34 : 0; c.yw = (c.yw || 0) + ((mv * .2) - (c.yw || 0)) * Math.min(1, dt * 7);
      RW.pose(c.o, c.s, c.lat, { steer: mv * .4, yaw: c.yw + w, roll: -mv * .055 - w * .15, spd: c.v, dt: dt, boost: c.boost || c.turbo > 0, nose: c.me && c.slow > 0 ? -.02 : (c.boost || c.turbo > 0) ? .015 : 0, hop: c.v > 5 && !CALM ? Math.sin(S.t * 31 + (c.ph || 0)) * .008 : 0 });
    });
    if (S.st !== 'count' && m.v > 0) RS.engine(m.v / (CR * 1.9), m.boost); $('fx').classList.toggle('on', S.st === 'run' && (m.boost || m.turbo > 0));
    $('spd').textContent = Math.round(m.v * 3.6); var r = S.rank || rankOf(); if (S.rk !== r) { S.rk = r; $('rank').firstChild.textContent = r } $('rank').hidden = S.cars.length < 2;
    S.dots.forEach(function (e, j) { e.style.bottom = Math.max(0, Math.min(1, S.cars[j].s / S.len)) * 100 + '%' });
  }
  /* ── 카메라 ── */
  var camK = 0, cp = null, cl = null, fov = 58, spin = 0;
  function camera(dt) {
    var c = RW.cam(), m = S.me, port = c.aspect < .8, sl = m.lat * .72, bk = port ? 13 : 9.6, a = RW.at(m.s - bk, sl), b = RW.at(m.s + 17, sl * .8), P = RW.V(a.x, RW.at(m.s, 0).y * .6 + a.y * .4 + (port ? 6.3 : 4.5), a.z), L = RW.V(b.x, b.y + (port ? 3.6 : 3.1), b.z);
    if (m.fin) { var e = Math.min(1, (S.t - m.fin) / 2.2); e = e * e * (3 - 2 * e); var f = RW.at(m.s + (port ? 13 : 8.5), m.lat - (port ? 5 : 4.5)), g = RW.at(m.s, m.lat + (port ? 0 : -2.4)); P.lerp(RW.V(f.x, f.y + 2.3, f.z), e); L.lerp(RW.V(g.x, g.y + (port ? -2.4 : 1), g.z), Math.min(1, e * 1.5)) }
    if (S.st === 'count') { var q = Math.max(0, Math.min(1, (3.7 - S.c) / 2.4)); q = q * q * (3 - 2 * q); var o = RW.at(m.s + (port ? 25 : 19), port ? 1.5 : 3.4), w = RW.at(m.s + 3, 0); P.lerp(RW.V(o.x, o.y + (port ? 6.5 : 4.6), o.z), 1 - q); L.lerp(RW.V(w.x, w.y + 1, w.z), 1 - q) }
    if (S.old) S.old.visible = m.s - bk < S.gs[S.gi] - 5;   // 카메라가 표지판 속을 지나지 않게
    c.position.copy(P); c.lookAt(L); var ff = (port ? 66 : 56) + (CALM ? 0 : Math.max(0, m.v / CR - .6) * 9); fov += (ff - fov) * Math.min(1, dt * 3); if (Math.abs(c.fov - fov) > .05) { c.fov = fov; c.updateProjectionMatrix() }
  }
  function homeCam(dt) {
    spin += dt * (CALM ? 0 : .16); var c = RW.cam(), port = c.aspect < .8, p = RW.at(20, 0); RW.pose(me, 20, 0, { steer: .28 }); var a = 2.55 + Math.sin(spin) * .75, d = port ? 14 : 7.8, P = RW.V(p.x + Math.sin(a) * d, p.y + 2.1, p.z + Math.cos(a) * d); c.position.copy(P);
    // 왼쪽 판에 가리지 않게 차를 오른쪽(휴대폰은 위쪽)으로
    c.lookAt(p.x, p.y + .8, p.z); var w = innerWidth, h = innerHeight; if (port) c.setViewOffset(w, h, 0, h * .27, w, h); else c.setViewOffset(w, h, -w * .17, 0, w, h); c.fov = 48; fov = 56; c.updateProjectionMatrix();
  }
  /* ── 결과 ── */
  function result() {
    if (!S || S.st !== 'end') return; var n = S.qs.length, r = S.right / n, st = r >= .9 ? 3 : r >= .6 ? 2 : r >= .4 ? 1 : 0, b = DB.best[S.key], nb = !b || S.me.fin < b.t, open = ''; KIND.concat(COL.map(function (c) { return [0, c[1] + ' 차 색', c[2]] })).forEach(function (k) { if (k[2] && DB.star < k[2] && DB.star + st >= k[2]) open += (open ? ', ' : '') + k[1] });
    DB.star += st; if (nb) DB.best[S.key] = { t: +S.me.fin.toFixed(2), p: S.log, kind: DB.kind }; save(); S.st = 'done'; RS.stop();
    S.rv = S.wrong.map(function (q, i) { return { q: q, off: [S.wi[i]], m: RQ.fix(q, S.wi[i]), c: 'no', tw: 0 } }); S.rv0 = S.rv.length; S.rvk = 0; S.txt = (b && nb ? '최고 기록이에요! ' : '') + (open ? '새로 열렸어요: ' + open : ''); S.star = st; paint(); $('hud').hidden = true; $('res').hidden = false; $('bPause').hidden = true;
  }
  function paint() {
    var n = S.qs.length, x = S.rv[0], nm = S.cars.length < 2 ? '도착!' : S.cars[1].ghost ? (S.rank === 1 ? '지난 기록을 이겼어요' : '지난 기록이 조금 빨랐어요') : S.rank + '등으로 도착!';
    $('rbx').innerHTML = '<h2>' + nm + '</h2><div class="st" role="img" aria-label="별 ' + S.star + '개">' + [1, 2, 3].map(function (k) { return STAR(k <= S.star) }).join('') + '</div><div class="tb"><div><b>' + tm(S.me.fin) + '</b>걸린 시간</div><div><b>' + S.right + ' / ' + n + '</b>맞힌 문제</div></div>' + (S.txt ? '<p class="nt">' + S.txt + '</p>' : '') +
      again(x) + '<button type="button" class="go" data-a="again">한 번 더 달리기</button><button type="button" class="lk2" data-a="home">단원 고르기</button>';
    var Q = $('rbx').querySelector('.q'); if (Q) setTimeout(function () { fit(Q) }, 0); if (S.nt) $('rbx').appendChild(S.nt); else S.nt = lnote($('rbx'), 'race');
  }
  /* 틀린 문제: 까닭을 읽고 다시 고르기 → 맞히면 풀이 → 수만 바꾼 같은 꼴 하나(그것도 틀리면 한 번 더) (2026-12-26) */
  function again(x) {
    if (!x) return S.rv0 ? '<div class="rv"><p>놓친 문제를 모두 다시 풀었어요</p><p class="wy" style="text-align:center">같은 꼴 ' + S.rv0 + '개 가운데 ' + S.rvk + '개를 한 번에 맞혔어요.</p></div>' : '';
    var q = x.q, n = S.rv.length;
    return '<div class="rv"><p>' + (x.tw ? '수를 바꾼 같은 꼴' : '놓친 문제 다시 풀기') + (n > 1 ? ' (' + n + '개 남음)' : '') + '</p>' + (RQ.ask(q) ? '<p class="ask">' + RQ.ask(q) + '</p>' : '') + '<div class="q">' + RQ.html(q, x.done ? 1 : 0) + '</div>' +
      (x.done ? '' : '<div class="an">' + [0, 1, 2].map(function (k) { var of = x.off.indexOf(k) >= 0; return '<button type="button" data-r="' + k + '" class="' + (RQ.optParts(q, k)[0].length > 7 ? 'lg' : '') + (of ? ' no' : '') + '"' + (of ? ' disabled' : '') + '>' + RQ.optHtml(q, k) + '</button>' }).join('') + '</div>') +
      '<p class="wy ' + (x.c || '') + '" role="status">' + (x.m || '') + '</p>' + (x.done ? '<button type="button" class="nx" data-a="next">' + (x.tw && x.off.length < 2 || x.tw > 1 ? n > 1 ? '이어서' : '마치기' : '수를 바꾼 문제 풀기') + '</button>' : '') + '</div>';
  }
  function next() { var x = S.rv.shift(); if (x.tw && !x.off.length) S.rvk++; if (!x.tw || x.off.length && x.tw < 2) { var q; for (var i = 0; i < 20; i++) { q = RQ.twin(x.q, Math.random); if (RQ.html(q) !== RQ.html(x.q)) break } S.rv.unshift({ q: q, off: [], tw: x.tw + 1 }) } if (!S.rv.length && S.star < 1) { S.star = 1; DB.star++; save(); S.txt = '놓친 문제를 다 풀어서 별을 받았어요' } paint() }
  $('rbx').onclick = function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled || e.target.closest('.hjln')) return; if (b.dataset.a === 'again') return start(); if (b.dataset.a === 'home') return home(); if (b.dataset.a === 'next') return next(); if (!b.dataset.r) return;
    var x = S.rv[0], q = x.q, k = +b.dataset.r; if (k === q.ok) { RS.ok(); x.done = 1; x.c = 'ok'; x.m = '<b>맞았어요.</b> ' + RQ.work(q) } else { RS.no(); x.off.push(k); x.c = 'no'; if (x.off.length > 1) { x.done = 1; x.m = '<b>이렇게 풀어요.</b> ' + RQ.clue(q) + ' ' + RQ.work(q) } else x.m = RQ.fix(q, k) }
    paint(); var f = $('rbx').querySelector('[data-a=next]') || $('rbx').querySelector('.rv button:not(:disabled)'); if (f) f.focus({ preventScroll: true });
  };
  function home() { RS.stop(); if (S) { S.cars.forEach(function (c) { if (!c.me) RW.remove(c.o) }); S = null; RW.build(500, DB.track) } app.className = 'home'; ['hud', 'res', 'pau', 'bPause', 'bQuit'].forEach(function (i) { $(i).hidden = true }); $('fx').classList.remove('on'); paused = false; draw() }
  function pause(on) { if (!S || (S.st !== 'run' && S.st !== 'count')) return; paused = on; $('pau').hidden = !on; if (on) { RS.stop(); $('bRes').focus() } else { RS.play(); document.activeElement && document.activeElement.blur() } }

  $('bGo').onclick = start; $('bPause').onclick = function () { pause(true) }; $('bRes').onclick = function () { pause(false) }; $('bQuit').onclick = $('bQuit2').onclick = home;
  $('an').addEventListener('pointerdown', function (e) { var b = e.target.closest('[data-l]'); if (b && S && S.asked) { e.preventDefault(); lane(+b.dataset.l) } }); $('an').onclick = function (e) { var b = e.target.closest('[data-l]'); if (b && S && S.asked) lane(+b.dataset.l) };
  $('bst').addEventListener('pointerdown', function (e) { e.preventDefault(); boost(!S.me.boost) }); $('bst').onclick = function (e) { if (e.detail === 0) boost(!S.me.boost) };
  $('cv').addEventListener('pointerdown', function (e) { if (!S || S.st !== 'run') return; lane(S.me.lane + (e.clientX < innerWidth / 2 ? -1 : 1)) });
  addEventListener('keydown', function (e) {
    if (!S || $('res').hidden === false || e.target.closest && e.target.closest('.hjln')) return; var k = e.key; if (k === 'Escape' || k === 'p') return pause(!paused); if (paused || e.target.tagName === 'INPUT') return;
    var f = { ArrowLeft: function () { lane(S.me.lane - 1) }, ArrowRight: function () { lane(S.me.lane + 1) }, 1: function () { lane(-1) }, 2: function () { lane(0) }, 3: function () { lane(1) }, ArrowUp: function () { boost(true) }, ArrowDown: function () { boost(false) } }[k]; if (f && !e.repeat) f(); if (f) e.preventDefault();
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(true) });
  $('bSet').onclick = function () { var o = $('pop').hidden; $('pop').hidden = !o; this.setAttribute('aria-expanded', o) }; $('vol').value = Math.round(RS.vol() * 100); $('vol').oninput = function () { RS.on(); RS.vol(this.value / 100) }; $('mus').checked = RS.music(); $('mus').onchange = function () { RS.music(this.checked) };
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.set')) { $('pop').hidden = true; $('bSet').setAttribute('aria-expanded', false) } if (!e.target.closest('#how')) $('how').open = false });
  if (!document.documentElement.requestFullscreen) $('bFull').hidden = true; $('bFull').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}) }; document.addEventListener('fullscreenchange', function () { $('bFull').textContent = document.fullscreenElement ? '작게 보기' : '크게 보기' });

  var last = 0;
  function loop(t) {
    requestAnimationFrame(loop); if (document.hidden) { last = t; return } var raw = Math.max(0, (t - last) / 1000), dt = Math.min(.1, raw); last = t; if (raw < .5) RW.lighten(raw);
    if (window.RT && RT.fix) dt = RT.fix; tickOnce(dt);
  }
  function tickOnce(dt) {
    var c = RW.cam(); if (S) { if (c.view) { c.clearViewOffset(); c.aspect = innerWidth / innerHeight; c.updateProjectionMatrix() } if (!paused && S.st !== 'done') { var n = Math.ceil(dt / .034), i; for (i = 0; i < n; i++) step(dt / n) } camera(dt) } else homeCam(dt);
    if (!RT.dry) RW.render(me.position, paused ? 0 : dt, S ? S.me.s : 20);
  }
  draw();
  (document.fonts && document.fonts.load ? Promise.race([document.fonts.load('400 40px RaceNum', '출발결승0123456789'), new Promise(function (r) { setTimeout(r, 2500) })]) : Promise.resolve()).then(function () {
    try { RW.init($('cv')); RW.build(500, DB.track); mkMe(); requestAnimationFrame(function (t) { last = t; loop(t) }) } catch (e) { $('rec').textContent = '이 기기에서는 3D 화면을 열 수 없어요'; $('bGo').disabled = true; console.error(e) }
  });
  window.RT = { S: function () { return S }, tick: tickOnce, lane: lane, boost: boost, DB: DB, start: start, draw: draw, fit: fit };
})();
