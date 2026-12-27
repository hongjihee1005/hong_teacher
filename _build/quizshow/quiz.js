/* 수학 퀴즈쇼 판: 서랍이나 가려진 그림에서 문제를 꺼내고, 열기구나 구슬 병으로 점수를 봄 (2026-12-27) */
(function () {
  var $ = BK.$, B = window.QB, PIC = window.QP, KEY = 'hj-quiz-v1-' + B.id, EKEY = 'hj-quiz-v1-edit-' + B.id, PTS = [100, 200, 300, 400, 500], COL = QL.COL, L = QL.L;
  function ld(k) { try { return JSON.parse(localStorage.getItem(k) || 'null') } catch (e) { return null } }
  function sv(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function math(t) { return esc(t).replace(/(^|[^\d\/])(\d+)\/(\d+)(?![\d\/])/g, '$1<span class="fr"><i>$2</i><i>$3</i></span>').replace(/\n/g, '<br>') }
  function cut(t) { return esc(t).replace(/·/g, '·<wbr>') }
  function data() { var e = ld(EKEY), d = JSON.parse(JSON.stringify(B.cats)); if (e) d.forEach(function (c, i) { var x = e[i]; if (!x) return; if (x.n != null) c.n = x.n; c.qs.forEach(function (q, j) { var y = x.qs && x.qs[j]; if (y) { if (y.q != null) q.q = y.q; if (y.a != null) q.a = y.a } }) }); return d }
  var D = data(), S = ld(KEY) || { teams: [1, 2, 3, 4].map(function (i) { return { n: i + '모둠', s: 0 } }), used: {}, minus: false, lucky: true, luckyAt: null, timer: 30, log: [] };
  function rnd(n) { return Math.floor(Math.random() * n) }
  function newPic() { var o = S.pic, p; do { p = rnd(PIC.length) } while (PIC.length > 1 && p === o); S.pic = p }
  if (S.pic == null || !PIC[S.pic]) newPic();
  function save() { sv(KEY, S) }
  function on() { return S.log.length > 0 || Object.keys(S.used).length > 0 }
  function ok(c, r) { return String(D[c].qs[r].q).trim() !== '' }
  function left() { var n = 0; for (var c = 0; c < 5; c++) for (var r = 0; r < 5; r++) if (ok(c, r) && !S.used[c + '-' + r]) n++; return n }
  var au; function beep(f, d, w) { try { au = au || new (window.AudioContext || window.webkitAudioContext)(); var t = au.currentTime + (w || 0), o = au.createOscillator(), g = au.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(au.destination); o.start(t); o.stop(t + d) } catch (e) {} }

  /* ---------- 문제 판 ---------- */
  function board(now) {
    var h = '<div class="hd">' + D.map(function (c) { return '<b>' + cut(c.n) + '</b>' }).join('') + '</div><div class="in">';
    if (L.b === 'pic') h += '<div class="im">' + QL.img(PIC[S.pic][0]) + '</div>';
    h += '<div class="gd">';
    for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) {
      var id = c + '-' + r, u = S.used[id], f = ok(c, r), gone = u || (S.show && L.b === 'pic');
      h += '<button type="button" class="q r' + r + (gone ? ' u' : '') + (id === now ? ' now' : '') + (f ? '' : ' e') + '" data-id="' + id + '"' + (f && !gone ? '' : ' disabled') + ' aria-label="' + esc(D[c].n) + ' ' + PTS[r] + '점' + (u ? ', 끝남' : f ? '' : ', 문제 없음') + '"><i><b>' + (f ? PTS[r] : '빈칸') + '</b><u></u></i></button>';
    }
    h += '</div></div>';
    if (L.b === 'pic') h += '<p class="cap" id="cap" aria-live="polite">' + (S.show || S.gs ? esc(PIC[S.pic][1]) : '<button type="button" id="cG" class="gs">무슨 속담일까요? <b>500점</b></button>') + '</p>';
    var b = $('bd'); b.className = 'bd ' + L.b; $('fu').innerHTML = h; $('fu').className = 'fu';
  }
  $('fu').onclick = function (e) { if (e.target.closest('#cG')) { guess(); return } var b = e.target.closest('.q'); if (b && !b.disabled && !Q) open(b.dataset.id) };

  /* ---------- 점수 ---------- */
  function build() {
    var n = S.teams.length, sc = $('sc'); sc.className = 'sc ' + L.s; sc.style.setProperty('--n', n);
    sc.innerHTML = (L.s === 'air' ? '<div class="sky"><i></i><i></i><i></i><u></u></div>' : '') + S.teams.map(function (t, i) {
      return '<div class="t" data-i="' + i + '" style="--c:' + COL[i] + '"><div class="v"></div><div class="p"><input class="nm" value="' + esc(t.n) + '" maxlength="8" aria-label="' + (i + 1) + '번째 모둠 이름">' + (L.s === 'jar' ? '<b class="n"></b>' : '') + '<span class="aj"><button type="button" data-d="-100" aria-label="100점 빼기">−</button><button type="button" data-d="100" aria-label="100점 더하기">+</button></span></div><button type="button" class="hit"><em></em></button></div>';
    }).join('');
    sc.style.setProperty('--h', Math.ceil(n / 2)); if (L.s === 'jar') sc.dataset.r = n < 4 ? 1 : 2; else delete sc.dataset.r;
    last = null; score(); names();
  }
  function names() { [].forEach.call($('sc').querySelectorAll('.nm'), function (e) { e.style.fontSize = ''; var z = parseFloat(getComputedStyle(e).fontSize), n = 0; while (e.scrollWidth > e.clientWidth && z > 9 && n++ < 60) { z -= .75; e.style.fontSize = z + 'px' } }) }
  document.fonts.ready.then(names);
  var last = null;
  function score() {
    var mx = Math.max.apply(null, S.teams.map(function (t) { return t.s }).concat(1000)), top = Math.max(1500, Math.ceil(mx / 500) * 500), r = QL.rad(mx / 100);
    [].forEach.call($('sc').querySelectorAll('.t'), function (e, i) {
      var t = S.teams[i], v = e.querySelector('.v');
      if (L.s === 'air') { if (!v.firstChild) { v.innerHTML = QL.balloon(COL[i], t.s); v.firstChild.style.setProperty('--p', 0) } v.querySelector('text').textContent = t.s; v.firstChild.style.setProperty('--p', Math.max(0, t.s / top)) }
      else { v.innerHTML = QL.jar(Math.max(0, Math.round(t.s / 100)), COL[i], r, last ? Math.max(0, last[i] / 100) : null); e.querySelector('.n').textContent = t.s }
      e.querySelector('.hit').setAttribute('aria-label', t.n);
    });
    last = S.teams.map(function (t) { return t.s });
  }
  $('sc').addEventListener('input', function (e) { if (e.target.className === 'nm') { var i = +e.target.closest('.t').dataset.i; S.teams[i].n = e.target.value.trim() || (i + 1) + '모둠'; save(); names() } });
  $('sc').addEventListener('keydown', function (e) { if (e.target.className === 'nm' && e.key === 'Enter') e.target.blur() });
  $('sc').addEventListener('click', function (e) {
    var t = e.target.closest('.t'); if (!t) return; var i = +t.dataset.i;
    if (e.target.closest('.hit')) { if (!Q) return; Q.v[i] = (Q.v[i] + 1) % (S.minus && !Q.g ? 3 : 2); t.dataset.v = Q.v[i]; t.querySelector('em').textContent = ['', '+' + Q.p, '−' + Q.p][Q.v[i]]; t.querySelector('.hit').setAttribute('aria-pressed', Q.v[i] > 0); if (Q.v[i]) beep(Q.v[i] === 1 ? 660 : 300, .12); if (Q.end) Q.end(); return }
    var b = e.target.closest('[data-d]'); if (b) { S.teams[i].s += +b.dataset.d; S.log.push({ d: [[i, +b.dataset.d]] }); save(); score(); strip() }
  });

  /* ---------- 아래 줄 ---------- */
  var adj = false;
  function strip(msg) {
    var c = $('ct'); $('lf').textContent = on() ? '남은 문제 ' + left() : ''; $('sc').classList.toggle('adj', adj && !Q);
    if (Q) { c.className = 'ct ask'; c.innerHTML = '<p>' + (Q.g ? '속담을 맞힌 모둠을 누르세요' : '맞힌 모둠을 누르세요') + (S.minus && !Q.g ? '<small>한 번 더 누르면 점수를 빼요</small>' : '') + '</p>' + (Q.g ? '<div class="bt"><button type="button" id="gH">첫소리 보기</button><button type="button" id="gA" class="go">정답 보기</button><button type="button" id="gX">그만두기</button></div>' : ''); return }
    if (!on()) {
      c.className = 'ct set';
      c.innerHTML = '<div class="g"><span>모둠 수</span>' + [2, 3, 4, 5, 6].map(function (k) { return '<button type="button" data-n="' + k + '" aria-pressed="' + (k === S.teams.length) + '">' + k + '</button>' }).join('') + '</div><div class="g"><span>생각할 시간</span>' + [0, 20, 30, 60].map(function (k) { return '<button type="button" data-t="' + k + '" aria-pressed="' + (k === S.timer) + '">' + (k ? k + '초' : '없음') + '</button>' }).join('') + '</div><div class="g"><button type="button" class="ck" id="cM" aria-pressed="' + !!S.minus + '">틀리면 점수 빼기</button><button type="button" class="ck" id="cL" aria-pressed="' + !!S.lucky + '">두 배 칸 넣기</button></div>';
    } else {
      c.className = 'ct'; c.innerHTML = '<div class="bt"><button type="button" id="cU"' + (S.log.length ? '' : ' disabled') + '>되돌리기</button><button type="button" id="cJ" class="sw" aria-pressed="' + adj + '">' + (adj ? '100점씩 고치는 중' : '점수 고치기') + '</button><button type="button" id="cN">새로 시작</button><button type="button" id="cR"' + (left() ? '' : ' class="go"') + '>순위 보기</button></div>';
    }
  }
  function fresh() { S.used = {}; S.log = []; S.luckyAt = null; S.gs = S.show = 0; S.teams.forEach(function (t) { t.s = 0 }); newPic(); adj = false; save(); shut(); board(); score(); strip() }
  $('ct').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var i = b.id;
    if (b.dataset.n) { var k = +b.dataset.n; while (S.teams.length < k) S.teams.push({ n: S.teams.length + 1 + '모둠', s: 0 }); S.teams.length = k; save(); build(); strip() }
    else if (b.dataset.t) { S.timer = +b.dataset.t; save(); strip() }
    else if (i === 'cM') { S.minus = !S.minus; save(); strip() } else if (i === 'cL') { S.lucky = !S.lucky; S.luckyAt = null; save(); strip() }
    else if (i === 'cU') { var l = S.log.pop(); if (!l) return; l.d.forEach(function (x) { if (S.teams[x[0]]) S.teams[x[0]].s -= x[1] }); if (l.id) delete S.used[l.id]; if (l.g) S.gs = 0; save(); shut(); board(); score(); strip() }
    else if (i === 'cJ') { adj = !adj; strip() } else if (i === 'cN') BK.ask('점수를 지우고 처음부터 다시 할까요?', '새로 시작', fresh); else if (i === 'cR') rank()
    else if (i === 'gH') $('cap').textContent = cho(PIC[S.pic][1]); else if (i === 'gX') done(false)
    else if (i === 'gA') { $('cap').textContent = PIC[S.pic][1]; beep(880, .25); b.parentNode.innerHTML = '<button type="button" class="go" id="gE"></button>'; Q.end = function () { $('gE').textContent = Q.v.some(Boolean) ? '점수 주기' : '아무도 못 맞혔어요' }; Q.end() } else if (i === 'gE') done(true)
  };

  /* ---------- 문제 종이 ---------- */
  var Q = null, tick = null;
  function hits(v) { document.body.classList.toggle('asking', v); [].forEach.call($('sc').querySelectorAll('.t'), function (t) { delete t.dataset.v; t.querySelector('em').textContent = ''; t.querySelector('.nm').readOnly = v; t.querySelector('.hit').setAttribute('aria-pressed', false) }) }
  function shut() { clearInterval(tick); tick = null; $('pp').hidden = true }
  function fit(p) { var q = p.querySelector('.fi'), z = 1; if (!q) return; while (z > .4 && (q.scrollHeight > q.clientHeight + 1 || q.scrollWidth > q.clientWidth + 1)) { z -= .04; p.style.setProperty('--z', z) } }
  function paper(h, from) {
    var p = $('pp'); p.style.setProperty('--z', 1); p.innerHTML = h; p.hidden = false;
    if (from) { var a = from.getBoundingClientRect(), b = $('bd').getBoundingClientRect(); p.style.transformOrigin = (a.left + a.width / 2 - b.left) + 'px ' + (a.top + a.height / 2 - b.top) + 'px' } else p.style.transformOrigin = '50% 50%';
    p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; fit(p);
  }
  function open(id) {
    var c = +id[0], r = +id[2], q = D[c].qs[r];
    if (S.lucky && S.luckyAt == null) { var f = []; for (var x = 0; x < 5; x++) for (var y = 0; y < 5; y++) if (ok(x, y) && !S.used[x + '-' + y]) f.push(x + '-' + y); S.luckyAt = f[rnd(f.length)]; save() }
    var two = S.lucky && S.luckyAt === id; Q = { id: id, p: PTS[r] * (two ? 2 : 1), v: S.teams.map(function () { return 0 }) };
    paper('<header><span>' + esc(D[c].n) + '</span><b>' + (two ? '<small>두 배 칸</small>' : '') + Q.p + '</b><button type="button" id="pX" aria-label="닫기">✕</button></header><div class="fi"><p class="qq">' + math(q.q) + '</p><p class="aa" id="pA" aria-live="polite"></p></div>' +
      '<footer>' + (S.timer ? '<div class="ck" id="pC"><i></i><b>' + S.timer + '</b></div>' : '') + '<div class="bt">' + (S.timer ? '<button type="button" id="pT">시간 재기</button>' : '') + '<button type="button" id="pS" class="go">정답 보기</button></div></footer>', document.querySelector('.q[data-id="' + id + '"]'));
    hits(true); strip(); beep(two ? 784 : 440, .12); if (two) { beep(988, .14, .13); beep(1175, .3, .27) }
    setTimeout(function () { var b = $('pT') || $('pS'); if (b) b.focus({ preventScroll: true }) }, 60);
  }
  $('pp').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; var i = b.id;
    if (i === 'pX') { if (Q && Q.end) done(true); else if (Q) done(false); else { shut(); strip() } }
    else if (i === 'pT') time(b)
    else if (i === 'pS') { var q = D[+Q.id[0]].qs[+Q.id[2]]; clearInterval(tick); tick = null; $('pA').innerHTML = q.a ? math(q.a) : '(답이 비어 있어요)'; $('pp').classList.add('sh'); beep(880, .25); var f = $('pp').querySelector('footer'); f.innerHTML = '<div class="bt"><button type="button" class="go" id="pE"></button></div>'; Q.end = function () { $('pE').textContent = Q.v.some(Boolean) ? '점수 주기' : '아무도 못 맞혔어요' }; Q.end(); $('pp').style.setProperty('--z', 1); fit($('pp')); $('pE').focus({ preventScroll: true }) }
    else if (i === 'pE') done(true); else if (i === 'rN') BK.ask('점수를 지우고 처음부터 다시 할까요?', '새로 시작', fresh)
    else if (i === 'rP') { S.show = 1; save(); shut(); board('all'); strip() }
  };
  function time(b) {
    var k = $('pC'); if (tick) { clearInterval(tick); tick = null; k.classList.remove('go'); b.textContent = '이어서 재기'; return }
    if (Q.t == null) Q.t = S.timer; b.textContent = '잠깐 멈추기'; var t0 = Date.now(), s = Q.t, was = Math.ceil(s);
    tick = setInterval(function () { Q.t = Math.max(0, s - (Date.now() - t0) / 1000); var n = Math.ceil(Q.t); k.firstChild.style.width = Q.t / S.timer * 100 + '%'; k.lastChild.textContent = n; k.classList.toggle('hu', n <= 5); if (n !== was) { was = n; if (n > 0 && n <= 3) beep(660, .1) } if (!Q.t) { clearInterval(tick); tick = null; k.lastChild.textContent = '끝!'; beep(330, .6); b.hidden = true } }, 100);
  }
  function done(give) {
    var q = Q, d = []; Q = null; $('pp').classList.remove('sh'); shut(); hits(false);
    if (give) { q.v.forEach(function (v, i) { if (v) { var p = v === 1 ? q.p : -q.p; d.push([i, p]); S.teams[i].s += p } }); if (q.g) { S.gs = 1; S.log.push({ d: d, g: 1 }) } else { S.used[q.id] = 1; S.log.push({ d: d, id: q.id }) } save(); if (d.some(function (x) { return x[1] > 0 })) { beep(523, .14); beep(659, .14, .13); beep(784, .3, .26) } }
    board(give ? q.id : null); score(); strip();
  }
  function guess() { Q = { g: 1, p: 500, v: S.teams.map(function () { return 0 }) }; hits(true); $('cap').textContent = ''; strip() }
  function cho(t) { return t.replace(/[가-힣]/g, function (c) { return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((c.charCodeAt(0) - 44032) / 588)] }) }
  function rank() {
    var a = S.teams.map(function (t, i) { return { n: t.n, s: t.s, i: i } }).sort(function (x, y) { return y.s - x.s }), w = a.filter(function (x) { return x.s === a[0].s });
    paper('<header><span>순위</span><button type="button" id="pX" aria-label="닫기">✕</button></header><div class="fi rk"><p class="wi">' + (w.length === a.length ? '모두 같은 점수' : w.map(function (x) { return esc(x.n) }).join(', ') + ' 우승!') + '</p><ol>' + a.map(function (x) { return '<li style="--c:' + COL[x.i] + '"><i>' + (1 + a.filter(function (y) { return y.s > x.s }).length) + '</i><span>' + esc(x.n) + '</span><b>' + x.s + '</b></li>' }).join('') + '</ol></div><footer><div class="bt">' + (L.b === 'pic' && !S.show ? '<button type="button" id="rP">그림 모두 보기</button>' : '') + '<button type="button" class="go" id="rN">새로 시작</button></div></footer>');
    beep(523, .15); beep(659, .15, .16); beep(784, .35, .32);
  }
  document.addEventListener('keydown', function (e) { if (BK.asking() || $('ed').open || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'Escape' && !$('pp').hidden) { e.preventDefault(); $('pX').click() } });
  addEventListener('resize', function () { names(); if (!$('pp').hidden) { $('pp').style.setProperty('--z', 1); fit($('pp')) } });

  /* ---------- 모양 고르기 ---------- */
  function looks() { $('lk').innerHTML = '<p>문제 꺼내기</p>' + QL.pickB() + '<p>점수 보기</p>' + QL.pickS() }
  $('lk').onclick = function (e) { var b = e.target.closest('[data-w]'); if (!b || Q) return; QL.set(b.dataset.k, b.dataset.w); looks(); shut(); board(); build(); strip() };

  /* ---------- 문제 바꾸기 ---------- */
  var ec = 0;
  function edit() {
    $('eT').innerHTML = D.map(function (c, i) { return '<button type="button" data-c="' + i + '" aria-pressed="' + (i === ec) + '">' + (esc(c.n) || '분야 ' + (i + 1)) + '</button>' }).join('');
    $('eB').innerHTML = '<label class="cn">분야 이름<input data-k="n" maxlength="16" value="' + esc(D[ec].n) + '"></label>' + D[ec].qs.map(function (q, j) { return '<div class="er"><b>' + PTS[j] + '</b><textarea data-r="' + j + '" data-k="q" rows="2" placeholder="문제" aria-label="' + PTS[j] + '점 문제">' + esc(q.q) + '</textarea><textarea data-r="' + j + '" data-k="a" rows="2" placeholder="답" aria-label="' + PTS[j] + '점 답">' + esc(q.a) + '</textarea></div>' }).join('');
  }
  function openEd() { if (Q) return; edit(); $('ed').showModal(); document.querySelectorAll('details[open]').forEach(function (d) { d.open = false }) }
  $('eT').onclick = function (e) { var b = e.target.closest('[data-c]'); if (b) { ec = +b.dataset.c; edit() } };
  $('eB').oninput = function (e) { var x = e.target; if (x.dataset.k === 'n') { D[ec].n = x.value; $('eT').children[ec].textContent = x.value || '분야 ' + (ec + 1) } else D[ec].qs[+x.dataset.r][x.dataset.k] = x.value; sv(EKEY, D.map(function (c) { return { n: c.n, qs: c.qs.map(function (q) { return { q: q.q, a: q.a } }) } })) };
  $('eR').onclick = function () { BK.ask('바꾼 문제를 모두 지우고 처음 문제로 되돌릴까요?', '되돌리기', function () { try { localStorage.removeItem(EKEY) } catch (e) {} D = data(); edit() }) };
  $('eX').onclick = function () { $('ed').close() }; $('ed').onclose = function () { board(); strip() };
  $('mE').onclick = openEd;

  /* ---------- 인쇄 ---------- */
  function prt(k) {
    if (k) $('pr').innerHTML = '<div class="qp key"><div class="ph"><b>' + esc(B.title) + ' 문제와 정답</b><span>선생님용</span></div><table><tr><th>분야</th><th>점수</th><th>문제</th><th>정답</th></tr>' + D.map(function (c) { return c.qs.map(function (q, j) { return '<tr>' + (j ? '' : '<td rowspan="5">' + esc(c.n) + '</td>') + '<td class="s">' + PTS[j] + '</td><td>' + math(q.q) + '</td><td><b>' + math(q.a) + '</b></td></tr>' }).join('') }).join('') + '</table><p class="pf">수학 퀴즈쇼 · 초등교사 홍지희</p></div>';
    else $('pr').innerHTML = S.teams.map(function (t) { return '<div class="qp team"><div class="ph"><b>' + esc(B.title) + ' 모둠 답판</b><span>모둠 <u>' + esc(t.n) + '</u> 이름 ____________________</span></div><div class="pg">' + D.map(function (c) { return '<div class="c">' + esc(c.n) + '</div>' }).join('') + PTS.map(function (p) { return D.map(function () { return '<div><span>' + p + '</span></div>' }).join('') }).join('') + '</div><p class="pf">문제를 듣고 칸에 답과 계산을 써요. 수학 퀴즈쇼 · 초등교사 홍지희</p></div>' }).join('');
    var h = document.documentElement; h.classList.add('prt'); var f = function () { h.classList.remove('prt'); removeEventListener('afterprint', f) }; addEventListener('afterprint', f); setTimeout(function () { print() }, 120);
  }
  $('mK').onclick = function () { prt(1) }; $('mT').onclick = function () { prt(0) };

  document.body.insertAdjacentHTML('afterbegin', QL.DEF); looks(); board(); build(); strip();
  if (B.id === 'my' && !left()) setTimeout(function () { if (!left()) openEd() }, 200);
})();
