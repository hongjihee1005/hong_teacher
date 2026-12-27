/* 수학 방탈출 · 모둠 대항 점수판 (2026-11-27 선생님 요청, 2026-12-27 '문 앞'으로 다시 짬)
   모둠마다 그 방의 진짜 문 하나. 풀 때마다 노란 자물쇠가 꺼지고, 탈출하면 문이 열림(사진 project/escape/door/<방>_0|1.webp).
   정적 누리집이라 모둠 기기끼리 자동으로 이어지지 않음 → 선생님이 자물쇠 줄을 눌러 줌. 결과 코드를 넣으면 그 기기의 걸린 시간·힌트·틀림으로 순위를 냄.
   자료 window.EB = { rooms:[{i,g,id,title,n(3D 방의 자물쇠·장치 수)}] }. 기록은 이 기기 localStorage(hj-escape-board-v1, 예전 형식 그대로). */
(function () {
  var $ = BK.$, host = $('dr'), op = -1, built = '', late = 0;
  var RM = window.EB.rooms, BYI = {}; RM.forEach(function (r, j) { BYI[r.i] = j }); var KEY = 'hj-escape-board-v1', S, A = document.body;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x] }) }
  function load() { try { S = JSON.parse(localStorage.getItem(KEY)) } catch (e) {} if (!S || !S.teams) S = { room: first(), t0: 0, teams: [1, 2, 3, 4].map(function (i) { return { nm: i + '모둠', p: 0, esc: 0, code: '' } }) } }
  /* 처음 고른 방: 1학년 줄의 첫 방(과자 가게) */
  function first() { var g = Math.min.apply(null, RM.map(function (r) { return r.g })); for (var i = 0; i < RM.length; i++) if (RM[i].g === g) return i; return 0 }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') }
  function now() { return S.t0 ? (Date.now() - S.t0) / 1000 : 0 }
  function stars(h, w) { return h <= 2 && w <= 3 ? 3 : h <= 5 && w <= 8 ? 2 : 1 }
  /* 결과 코드 풀기(escape.js의 rcode와 짝): 숫자 10개 = 값이 1e9보다 작은 코드, 11개 = 1e9부터(방 번호 27 뒤쪽~277) */
  function decode(code) {
    var d = String(code || '').replace(/\D/g, ''); var L = d.length - 1; if (L !== 9 && L !== 10) return { err: '숫자 10개나 11개를 모두 넣어요' };
    var k = 0; for (var i = 0; i < L; i++) k += (+d[i]) * (i % 2 ? 3 : 1); var no = { err: '코드를 다시 확인해요(숫자가 틀린 것 같아요)' }; if ((10 - k % 10) % 10 !== +d[L]) return no;
    var M = BigInt(Math.pow(10, L)), n = Number(((BigInt(d.slice(0, L)) - 123457n + M) * 4940017679n) % M); if (L === 10 && n < 1e9) return no; /* 4940017679 = 7919의 역수 */
    var w = n % 100, h = Math.floor(n / 100) % 100, s = Math.floor(n / 1e4) % 3600, ri = BYI[Math.floor(n / 3.6e7)];
    if (ri == null) return { err: '이 점수판의 방이 아니에요' };
    return { ri: ri, s: s, h: h, w: w, st: stars(h, w) };
  }
  function info(t) { var r = t.code ? decode(t.code) : null; if (r && r.err) r = null; if (r && r.ri !== S.room) return { bad: '다른 방(' + RM[r.ri].title + ')의 코드예요' }; return r || {} }
  /* 결과 코드의 걸린 시간이 선생님 시계(탈출! 누른 시각, 없으면 지금)보다 1분 넘게 길면 알림 */
  function long(r, t) { var c = t.esc || (S.t0 ? now() : 0); return c && r.s > c + 60 }
  function rank() {
    return S.teams.map(function (t, i) { var r = info(t); return { i: i, t: t, s: r.s != null ? r.s : (t.esc || null), r: r } }).filter(function (x) { return x.s != null })
      .sort(function (a, b) { return a.s - b.s || (a.r.h || 0) - (b.r.h || 0) });
  }
  var NTH = ['첫', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'];
  function ic(on) { return '<svg viewBox="0 0 20 24" class="k' + (on ? '' : ' o') + '" aria-hidden="true"><path d="' + (on ? 'M5.5 11V7.5a4.5 4.5 0 0 1 9 0V11' : 'M5.5 11V6a4.5 4.5 0 0 1 8.6-1.8') + '"/><rect x="2.5" y="10.5" width="15" height="11.5" rx="3"/></svg>' }
  function pen() { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>' }
  /* 문은 방이나 모둠 수가 바뀔 때만 새로 놓고, 그 밖에는 아래 글만 바꿈(문 사진이 깜빡이지 않게) */
  function build() {
    var R = RM[S.room], k = R.id + S.teams.length; if (k === built) return; built = k; op = -1;
    host.dataset.n = S.teams.length;
    host.innerHTML = S.teams.map(function (t, i) { return '<section class="d" data-i="' + i + '"><div class="ph"><img alt="" src="door/' + R.id + '_0.webp"><img alt="" class="w" src="door/' + R.id + '_1.webp"></div><div class="in"></div></section>' }).join('');
  }
  function panel(t, i, n, R) {
    var r = info(t), done = t.esc || r.s != null, left = R.n - t.p, h = '<label class="nm" title="눌러서 모둠 이름 고치기"><input data-nm="' + i + '" value="' + esc(t.nm) + '" maxlength="12" size="' + Math.max(3, t.nm.length + 1) + '" aria-label="모둠 이름(눌러서 고치기)">' + pen() + '</label>';
    if (done) h += '<p class="tm">' + mmss(r.s != null ? r.s : t.esc) + '</p><p class="nt"><b>' + NTH[n - 1] + ' 번째</b>로 탈출</p>';
    else {
      var L = ''; for (var j = 0; j < R.n; j++) L += ic(j >= t.p);
      h += '<p class="lf">' + (!S.t0 && !t.p ? '자물쇠 <b>' + R.n + '</b>개' : left ? '<b>' + left + '</b>개 남았어요' : '이제 문을 열어요') + '</p><button type="button" class="ks" data-a="p" data-i="' + i + '"' + (left ? '' : ' disabled') + ' style="--c:' + Math.ceil(R.n / 2) + '" aria-label="' + esc(t.nm) + ' 자물쇠 하나 풀림, 지금 ' + t.p + '개">' + L + '</button>';
    }
    var cd = '<label class="cd">결과 코드<input data-cd="' + i + '" value="' + esc(t.code) + '" inputmode="numeric" placeholder="000-000-0000"></label>', er = r.bad || (t.code && r.s == null ? decode(t.code).err : '') || (r.s != null && long(r, t) ? '코드 시간이 선생님 시계보다 길어요. 먼저 시작했거나 다른 판의 코드인지 봐요.' : '');
    if (r.s != null) h += '<p class="sm">힌트 ' + r.h + ' · 틀림 ' + r.w + ' · 별 ' + r.st + '개' + (t.esc ? ' <i>선생님 시계 ' + mmss(t.esc) + '</i>' : '') + '</p>';
    if (er) h += '<p class="er" role="alert">' + esc(er) + '</p>';
    if (done && r.s == null || op === i || t.code && r.s == null) h += cd;
    h += '<div class="bt">' + (done ? '<button type="button" data-a="undo" data-i="' + i + '">탈출 지우기</button>' : '<button type="button" data-a="m" data-i="' + i + '"' + (t.p ? '' : ' disabled') + '>되돌리기</button>' + (op === i ? '' : '<button type="button" data-a="cd" data-i="' + i + '">코드</button>') + '<button type="button" class="go" data-a="esc" data-i="' + i + '"' + (S.t0 ? '' : ' disabled') + '>탈출!</button>') + '</div>';
    return h;
  }
  function draw() {
    clearTimeout(late); var R = RM[S.room], pos = {}; rank().forEach(function (x, j) { pos[x.i] = j + 1 }); build();
    S.teams.forEach(function (t, i) { var d = host.children[i]; d.classList.toggle('dn', !!pos[i]); d.classList.toggle('ls', !pos[i] && t.p >= R.n); var h = panel(t, i, pos[i], R); if (d.h !== h) d.lastChild.innerHTML = d.h = h });
    A.classList.toggle('run', !!S.t0); $('rn').textContent = R.title; $('rk').textContent = '자물쇠 ' + R.n + '개'; $('tn').textContent = '모둠 ' + S.teams.length; clock();
    $('st').textContent = S.t0 ? '처음부터' : '모두 출발!'; $('st').className = S.t0 ? 'q' : 'go';
    [].forEach.call($('tp').children, function (b) { b.setAttribute('aria-pressed', +b.dataset.n === S.teams.length) });
    [].forEach.call(document.querySelectorAll('[data-r]'), function (b) { b.setAttribute('aria-pressed', +b.dataset.r === S.room) });
    $('or').innerHTML = oneRes(); if ($('oi') !== document.activeElement) $('oi').value = S.one || '';
  }
  function oneRes() {
    if (!S.one) return '';
    var r = decode(S.one); if (r.err) return '<b class="e">' + esc(r.err) + '</b>';
    return '<b>' + esc(RM[r.ri].title) + '</b><br>걸린 시간 <b>' + mmss(r.s) + '</b> · 힌트 ' + r.h + ' · 틀림 ' + r.w + ' · 별 ' + r.st + '개';
  }
  function clock() { $('ck').textContent = S.t0 ? mmss(now()) : '0:00' }
  function zero() { S.teams.forEach(function (x) { x.p = 0; x.esc = 0; x.code = '' }) }
  function busy() { return S.t0 || S.teams.some(function (x) { return x.p || x.esc || x.code }) }
  function pops() { document.querySelectorAll('details.bk-pop[open]').forEach(function (d) { d.open = false }) }
  function done() { save(); draw() }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var a = b.dataset.a, i = +b.dataset.i, t = S.teams[i];
    if (b.id === 'st') { if (!S.t0) { zero(); S.t0 = Date.now(); op = -1; return done() } return BK.ask('시계를 멈추고 모든 기록을 지울까요?', '처음부터', function () { S.t0 = 0; zero(); op = -1; done() }) }
    if (b.dataset.r) { var n = +b.dataset.r; pops(); if (n === S.room) return; var go = function () { S.room = n; S.t0 = 0; zero(); done() }; return busy() ? BK.ask('방을 바꾸면 지금 기록이 지워져요.', '방 바꾸기', go) : go() }
    if (b.dataset.n) { var m = +b.dataset.n, cut = S.teams.slice(m).some(function (x) { return x.p || x.esc || x.code }), g2 = function () { while (S.teams.length < m) S.teams.push({ nm: (S.teams.length + 1) + '모둠', p: 0, esc: 0, code: '' }); S.teams.length = m; done() }; pops(); return cut ? BK.ask('뒤쪽 모둠의 기록이 지워져요.', '모둠 줄이기', g2) : g2() }
    if (a === 'p') { t.p = Math.min(RM[S.room].n, t.p + 1) }
    else if (a === 'm') t.p = Math.max(0, t.p - 1);
    else if (a === 'esc') { t.esc = Math.max(.01, Math.round(now() * 100) / 100); op = -1 }
    else if (a === 'undo') { t.esc = 0; t.code = '' }
    else if (a === 'cd') { op = i; draw(); return host.children[i].querySelector('[data-cd]').focus() }
    else return;
    done(); var q = host.children[i].querySelector('[data-a=' + a + ']:not(:disabled)'); if (q) q.focus({ preventScroll: true });
  });
  document.addEventListener('change', function (e) {
    var el = e.target, d = el.dataset;
    if (d.nm != null) S.teams[+d.nm].nm = el.value.trim() || (+d.nm + 1) + '모둠';
    else if (d.cd != null) { S.teams[+d.cd].code = el.value.trim(); if (!el.value.trim()) op = -1 }
    else if (el.id === 'oi') S.one = el.value.trim();
    else return;
    save(); clearTimeout(late); late = setTimeout(draw, 250); /* 글을 쓰다 바로 다른 단추를 눌러도 그 단추가 눌리게 조금 뒤에 다시 그림 */
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('input')) e.target.blur() });
/* 이름을 처음 누르면 통째로 골라짐 */
  var sel = null; document.addEventListener('pointerdown', function (e) { sel = e.target.dataset && e.target.dataset.nm != null && e.target !== document.activeElement ? e.target : null });
  document.addEventListener('click', function (e) { if (sel && e.target === sel) sel.select(); sel = null });
  $('rd').addEventListener('toggle', function () { if (this.open) this.querySelectorAll('img[data-s]').forEach(function (m) { m.src = m.dataset.s; m.removeAttribute('data-s') }) });
  load(); if (S.room >= RM.length || S.room < 0) S.room = first(); var H = RM.findIndex(function (r) { return r.id === decodeURIComponent(location.hash.slice(1)) }); if (H >= 0 && !busy()) S.room = H;
  draw(); setInterval(clock, 1000);
})();
