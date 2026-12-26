/* 한자 급수 페이지: 한자 익히기 · 쓰기 연습지 · 모의 시험 20회 (자료 window.HZ — gen.py가 만듦) */
(function () {
  var D = window.HZ, L = D.learn, $ = function (id) { return document.getElementById(id) };
  var KEY = 'hj-hanja-v1', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { st = {} }
  st[D.id] = st[D.id] || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) { } }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function hn(t, c) { return '<span class="han' + (c ? ' ' + c : '') + '">' + esc(t) + '</span>' }
  function hun(x) { return x[1].map(function (m) { return m[0].join('·') + ' ' + m[1].join('·') }).join(', ') }
  /* 훈음 표시: 훈(뜻)은 조금 작고 진한 회색, 음(소리)은 굵게, 사이를 조금 띄움 */
  function he(h, e) { return '<span class="hu">' + esc(h) + '</span><span class="eu">' + esc(e) + '</span>' }
  function heStr(t) { t = String(t); var k = t.lastIndexOf(' '); return k < 0 ? esc(t) : he(t.slice(0, k), t.slice(k + 1)) }
  function heAll(x) { return x[1].map(function (m) { return he(m[0].join('·'), m[1].join('·')) }).join('<span class="sep">, </span>') }
  /* 획순 그림: 1~upto획(upto번째 획은 강조색). nums면 획 번호 */
  function strokeSvg(P, upto, cls, nums) {
    var s = '<path class="hz-gd" d="M54.5 2V107M2 54.5H107"/>';
    P.forEach(function (d, i) { if (i < upto) s += '<path class="' + (i === upto - 1 ? 'hz-now' : 'hz-done') + '" d="' + d + '"/>' });
    if (nums) P.forEach(function (d, i) { var m = /^M(-?[\d.]+),(-?[\d.]+)/.exec(d); if (m) s += '<text x="' + (+m[1] - 5) + '" y="' + (+m[2] - 2) + '">' + (i + 1) + '</text>' });
    return '<svg class="' + cls + '" viewBox="0 0 109 109" aria-hidden="true">' + s + '</svg>';
  }
  function steps(P, cls) { var h = ''; for (var k = 1; k <= P.length; k++) h += '<span class="' + cls + '">' + strokeSvg(P, k, 'hzst') + '<i>' + k + '</i></span>'; return h }
  var CIR = '①②③④';

  /* ── 탭 ── */
  var TABS = { learn: 'tLearn', sheet: 'tSheet', exam: 'tExam' };
  function tab(t, keep) {
    document.querySelectorAll('.hz-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false') });
    for (var k in TABS) $(TABS[k]).hidden = k !== t;
    if (!keep) history.replaceState(null, '', '#' + t);
  }
  document.querySelectorAll('.hz-tabs button').forEach(function (b) { b.onclick = function () { tab(b.dataset.tab); if (b.dataset.tab === 'exam') closeExam(true) } });

  /* ── 한자 익히기 ── (2026-12-26 재디자인: 화선지 한 장에 글자 하나, 아래는 고른 묶음의 글자들) */
  var GS = D.groups || [['모든 글자', L.length]], g0 = [], cg = 0, ci = 0, found = null;
  (function () { var p = 0; GS.forEach(function (g) { g0.push(p); p += g[1] }) })();
  function gname(g) { return g[0].replace(/^부수 /, '') }
  function card(i, day) { var x = L[i]; return '<button type="button" class="hz-card" data-i="' + i + '"' + (i === ci ? ' aria-current="true"' : '') + '>' + (day ? '<i>' + day + '일</i>' : '') + '<span class="h han">' + esc(x[0]) + '</span><span class="m">' + he(x[1][0][0][0], x[1][0][1][0]) + '</span></button>' }
  function groups() {
    $('hzGroups').innerHTML = GS.map(function (g, k) { return '<button type="button" role="tab" data-g="' + k + '" aria-selected="' + (k === cg && !found) + '">' + (/^부수 /.test(g[0]) ? hn(gname(g)) : esc(g[0])) + '<small>' + g[1] + '</small></button>' }).join('');
    var b = $('hzGroups').children[cg]; if (b) $('hzGroups').scrollLeft = b.offsetLeft - $('hzGroups').clientWidth / 2 + b.offsetWidth / 2;
  }
  function cards() {
    var a = []; if (found) a = found; else for (var k = 0; k < GS[cg][1]; k++) a.push(g0[cg] + k);
    $('hzGrid').innerHTML = a.map(function (i) { return card(i, !found && i % 5 === 0 ? i / 5 + 1 : 0) }).join('') || '<p class="hz-note">찾는 글자가 이 급에 없어요.</p>';
    $('hzCount').textContent = found ? a.length + '자 찾음' : '';
    seen();
  }
  function seen() { var c = $('hzGrid').querySelector('[aria-current]'); if (c) { var G = $('hzGrid'); G.scrollLeft = c.offsetLeft - G.clientWidth / 2 + c.offsetWidth / 2; if (G.scrollHeight > G.clientHeight + 4) G.scrollTop = c.offsetTop - G.clientHeight / 2 + c.offsetHeight / 2 } }
  /* 묶음 확인: 글자를 보고 훈음 고르기(보기 4개, 같은 급 글자에서) */
  function gquiz(gi) {
    var s0 = 0; for (var k = 0; k < gi; k++) s0 += D.groups[k][1];
    var idx = []; for (k = 0; k < D.groups[gi][1]; k++) idx.push(s0 + k);
    idx.sort(function () { return Math.random() - .5 }); idx = idx.slice(0, 5);
    var qi = 0, ok = 0, box = document.createElement('div'); box.className = 'hz-qz'; document.body.appendChild(box);
    function hunOf(i) { var x = L[i]; return x[1][0][0][0] + ' ' + x[1][0][1][0] }
    function close() { box.remove() }
    function q() {
      if (qi >= idx.length) { box.innerHTML = '<div class="hz-qzc"><p class="hz-qzt">' + esc(gname(D.groups[gi])) + ' 확인</p><p class="hz-qzr">' + idx.length + '문제 중 <b>' + ok + '</b>문제 맞힘' + (ok === idx.length ? '. 모두 맞혔어요!' : '') + '</p><div class="hz-bar"><button type="button" class="hz-btn" data-x="again">다시 하기</button><button type="button" class="hz-btn go" data-x="close">닫기</button></div></div>'; return }
      var a = idx[qi], opts = [a], pool = L.map(function (x, i) { return i }).filter(function (i) { return i !== a && hunOf(i) !== hunOf(a) });
      pool.sort(function () { return Math.random() - .5 }); opts = opts.concat(pool.slice(0, 3)).sort(function () { return Math.random() - .5 });
      box.innerHTML = '<div class="hz-qzc"><p class="hz-qzt">' + esc(gname(D.groups[gi])) + ' 확인 <small>' + (qi + 1) + ' / ' + idx.length + '</small></p><div class="hz-qzh">' + hn(L[a][0]) + '</div><p class="hz-qzp">알맞은 훈(뜻)과 음(소리)을 골라요.</p><div class="hz-qzo">' +
        opts.map(function (o) { return '<button type="button" data-o="' + o + '">' + heStr(hunOf(o)) + '</button>' }).join('') + '</div><button type="button" class="hz-qzx" data-x="close" aria-label="닫기">{i:x}</button></div>';
    }
    box.onclick = function (e) {
      var x = e.target.closest('[data-x]'); if (x) { if (x.dataset.x === 'close') close(); else { qi = 0; ok = 0; q() } return }
      if (e.target === box) return close();
      var b = e.target.closest('[data-o]'); if (!b || box.querySelector('[data-o].ok,[data-o].no')) return;
      var right = +b.dataset.o === idx[qi]; if (right) ok++;
      b.classList.add(right ? 'ok' : 'no'); if (!right) box.querySelector('[data-o="' + idx[qi] + '"]').classList.add('ok');
      setTimeout(function () { qi++; q() }, right ? 600 : 1300);
    };
    q();
  }
  /* 화선지: 글자(붓글씨체) · 획순(한 획씩) · 따라 쓰기(손가락·펜·마우스로) */
  var mode = 'see', ink = null;
  function paperMode(m) {
    var x = L[ci]; if (m === 'order' && !x[5]) m = 'see'; mode = m; clearTimeout(timer);
    document.querySelectorAll('#hzMode button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m); if (b.dataset.m === 'order') b.disabled = !x[5] });
    $('hzPaper').className = 'hz-big m-' + m;
    $('hzPaper').innerHTML = hn(x[0]) + (m === 'order' ? strokeSvg(x[5], x[5].length, 'hzan', true) : '') + (m === 'write' ? '<canvas></canvas>' : '');
    $('hzAgain').hidden = m === 'see'; $('hzAgain').querySelector('span').textContent = m === 'write' ? '지우고 다시 쓰기' : '획순 다시 보기';
    $('hzNo').textContent = x[5] ? '' : '이 글자는 한국 획수와 맞는 획순 자료가 없어요. 교재의 획순을 참고해 주세요.';
    if (m === 'order') play($('hzPaper').querySelector('svg.hzan')); if (m === 'write') brush($('hzPaper').querySelector('canvas'));
  }
  function brush(c) {
    var k = Math.min(2, window.devicePixelRatio || 1), W = c.clientWidth, x = c.getContext('2d'), l = null, w = 0; c.width = W * k; c.height = c.clientHeight * k; x.scale(k, k); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = '#1C1916';
    function at(e) { var b = c.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top, e.timeStamp] }
    c.onpointerdown = function (e) { if (l) return; e.preventDefault(); try { c.setPointerCapture(e.pointerId) } catch (_) { } l = at(e); l.id = e.pointerId; w = W * .038; x.beginPath(); x.arc(l[0], l[1], w / 2, 0, 7); x.fill() };
    c.onpointermove = function (e) {
      if (!l || e.pointerId !== l.id) return; var L2 = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; if (!L2.length) L2 = [e];
      L2.forEach(function (q) { var p = at(q), d = Math.hypot(p[0] - l[0], p[1] - l[1]), v = d / Math.max(1, p[2] - l[2]) / W * 1000; if (d < 1) return; w += (Math.max(.018, .046 - v * .009) * W - w) * .28; x.lineWidth = w; x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(p[0], p[1]); x.stroke(); p.id = l.id; l = p });
    };
    c.onpointerup = c.onpointercancel = function () { l = null };
  }
  function detail(i) {
    ci = i; var x = L[i]; if (!found) { var k = 0; while (k < GS.length - 1 && i >= g0[k + 1]) k++; if (k !== cg) { cg = k; groups(); cards() } }
    $('hzInfo').innerHTML = '<h2>' + heAll(x) + '</h2><p class="hz-pt"><span>부수 ' + hn(x[2]) + '</span><span>' + x[3] + '획</span></p>' +
      (x[4].length ? '<ul class="hz-words">' + x[4].map(function (w) { return '<li>' + hn(w[0]) + '<b>' + esc(w[1]) + '</b></li>' }).join('') + '</ul>' : '');
    document.querySelectorAll('.hz-card').forEach(function (c) { if (+c.dataset.i === i) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current') });
    $('hzQz').hidden = !!found; seen(); paperMode(mode);
  }
  function step(d) { var a = found && found.length ? found : null; if (a) { var k = a.indexOf(ci); detail(a[(k + d + a.length) % a.length]) } else detail((ci + d + L.length) % L.length) }
  var timer = null;
  function play(svg) {
    clearTimeout(timer); if (!svg) return;
    var ps = [].slice.call(svg.querySelectorAll('path:not(.hz-gd)')), ts = [].slice.call(svg.querySelectorAll('text')), k = 0;
    ps.forEach(function (p) { var n = p.getTotalLength(); p.style.transition = 'none'; p.style.strokeDasharray = n + ' ' + n; p.style.strokeDashoffset = n; p.setAttribute('class', 'hz-done') });
    ts.forEach(function (t) { t.style.opacity = 0 });
    (function next() {
      if (k >= ps.length) { ps.forEach(function (q) { q.setAttribute('class', 'hz-done') }); return; }
      var p = ps[k], n = p.getTotalLength(), sec = Math.max(.3, n / 120);
      ps.forEach(function (q, j) { q.setAttribute('class', j === k ? 'hz-now' : 'hz-done') });
      if (ts[k]) ts[k].style.opacity = 1;
      p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset ' + sec + 's linear'; p.style.strokeDashoffset = 0;
      k++; timer = setTimeout(next, sec * 1000 + 260);
    })();
  }
  groups(); cards(); if (L.length) detail(0);
  $('hzGroups').onclick = function (e) { var b = e.target.closest('[data-g]'); if (!b) return; found = null; $('hzFind').value = ''; cg = +b.dataset.g; ci = g0[cg]; groups(); cards(); detail(ci) };
  $('hzGrid').onclick = function (e) { var c = e.target.closest('.hz-card'); if (c) detail(+c.dataset.i) };
  $('hzMode').onclick = function (e) { var b = e.target.closest('[data-m]'); if (b) paperMode(b.dataset.m) };
  $('hzAgain').onclick = function () { paperMode(mode) };
  $('hzPrev').onclick = function () { step(-1) }; $('hzNext').onclick = function () { step(1) };
  $('hzQz').onclick = function () { gquiz(cg) };
  document.addEventListener('keydown', function (e) { if ($('tLearn').hidden || e.target.closest('input') || document.querySelector('.hz-qz') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1) });
  $('hzFind').oninput = function () {
    var q = this.value.replace(/\s+/g, ''); found = q ? L.map(function (x, i) { return i }).filter(function (i) { var x = L[i]; return (x[0] + hun(x).replace(/\s+/g, '')).indexOf(q) >= 0 }) : null;
    groups(); cards(); if (!found) detail(ci); else if (found.length) detail(found[0]);
  };

  /* ── 쓰기 연습지 ── */
  var PER = 8, NP = Math.ceil(L.length / PER), sp = 0;
  function sheet(p) {
    var rows = L.slice(p * PER, p * PER + PER).map(function (x) {
      var b = '<div class="hz-box k">' + hn(x[0]) + '</div>';
      for (var k = 0; k < 3; k++) b += '<div class="hz-box">' + hn(x[0]) + '</div>';
      for (k = 0; k < 5; k++) b += '<div class="hz-box"></div>';
      return '<div class="hz-row"><div class="lab">' + hn(x[0]) + '<small>' + he(x[1][0][0][0], x[1][0][1][0]) + '</small><i>' + hn(x[2]) + '부 · ' + x[3] + '획</i></div><div class="hz-rt">' + (x[5] ? '<div class="sh-steps">' + steps(x[5], 'sh-s') + '</div>' : '<div class="sh-steps none">획순: 교재 참고</div>') + '<div class="hz-boxes">' + b + '</div></div></div>';
    }).join('');
    return '<div class="hz-sheet"><div class="sh-top"><span>' + esc(D.name) + ' 한자 쓰기 ' + (p + 1) + '쪽 / ' + NP + '쪽</span><span>이름: ____________</span></div>' + rows + '</div>';
  }
  function showSheet(p) {
    sp = p; $('shView').innerHTML = sheet(p);
    $('shTitle').textContent = (p + 1) + '쪽 · ' + L[p * PER][0] + ' ~ ' + L[Math.min(L.length, p * PER + PER) - 1][0];
    document.querySelectorAll('#shPages button').forEach(function (b) { b.setAttribute('aria-current', +b.dataset.p === p ? 'true' : 'false') });
  }
  var pg = ''; for (var p = 0; p < NP; p++) pg += '<button type="button" data-p="' + p + '" aria-label="' + (p + 1) + '쪽">' + (p + 1) + '</button>';
  $('shPages').innerHTML = pg;
  $('shPages').onclick = function (e) { var b = e.target.closest('button'); if (b) { showSheet(+b.dataset.p); history.replaceState(null, '', '#sheet-' + (+b.dataset.p + 1)) } };
  showSheet(0);
  function out(html) {   // 한자 글꼴(글자마다 나눠 받음)이 다 받아진 뒤 인쇄 — 안 그러면 처음 쓰는 글자가 빈칸으로 찍힘(2026-10-07)
    $('hzOut').innerHTML = html;
    var go = function () { setTimeout(function () { window.print() }, 150) }, t = setTimeout(go, 5000);
    var txt = $('hzOut').textContent, fl = document.fonts && document.fonts.load ? Promise.all(['Noto Serif KR', 'Noto Serif JP', 'Noto Serif TC'].map(function (f) { return document.fonts.load('500 40px "' + f + '"', txt).catch(function () { }) })) : Promise.resolve();
    fl.then(function () { return document.fonts.ready }).then(function () { clearTimeout(t); go() }, function () { clearTimeout(t); go() });
  }
  $('shPrint').onclick = function () { out(sheet(sp)) };
  $('shAll').onclick = function () {
    if (NP > 20 && !confirm('모두 ' + NP + '쪽이에요. 한꺼번에 인쇄할까요?')) return;
    var h = ''; for (var p = 0; p < NP; p++) h += sheet(p); out(h);
  };

  /* ── 모의 시험 ── */
  var E = D.exams, cur = -1, ans = {}, self = {}, graded = false, keyOn = false;
  function norm(s) { return String(s || '').replace(/[\s·,.]/g, '') }
  function list() {
    $('exInfo').innerHTML = esc(D.name) + ' 시험은 ' + D.total + '문항이고, ' + D.pass_ + '문항 이상 맞히면 합격 기준을 넘어요.';
    var h = ''; for (var e = 0; e < E.length; e++) { var r = st[D.id][e]; h += '<button type="button" class="hz-eq' + (r ? r >= D.pass_ ? ' pass' : ' done' : '') + '" data-e="' + e + '"><b>' + (e + 1) + '회</b><span>' + (r ? '최고 ' + r + '점 / ' + D.total + (r >= D.pass_ ? ' · 합격' : '') : D.total + '문항') + '</span></button>' }
    $('exList').innerHTML = h;
  }
  function flat(e) { var a = []; E[e].forEach(function (s) { s.items.forEach(function (x) { a.push([s.t, x]) }) }); return a }
  function correct(t, x, v) {
    if (t === 'R') return norm(v) === norm(x.a);
    if (t === 'H') return x.a.some(function (a) { return norm(a) === norm(v) });
    if (t === 'W') return null;
    return v === x.a;
  }
  function ansText(t, x) {
    if (t === 'R') return esc(x.a);
    if (t === 'H') return heStr(x.a[0]);
    if (t === 'W') return hn(x.a);
    if (t === 'C') return CIR[x.a] + ' ' + hn(x.o[x.a]) + ' (' + hn(x.w) + ' ' + esc(x.r) + ')';
    if (t === 'S') return CIR[x.a] + ' ' + hn(x.o[x.a]) + ' (' + esc(x.r) + ')';
    return CIR[x.a] + ' ' + (t === 'B' ? esc(x.o[x.a]) : hn(x.o[x.a]));
  }
  function qhtml(t, x, n, pr) {
    var q;
    if (t === 'W') q = '<span class="q t">' + heStr(x.q) + '</span>';
    else if (t === 'C') q = '<span class="q han">' + esc(x.q) + '</span><span class="rd">[' + esc(x.r) + ']</span>';
    else q = '<span class="q han">' + esc(x.q) + '</span>';
    var h = '<div class="ex-it" data-n="' + n + '"><span class="no">' + (n + 1) + '.</span>' + q;
    if (x.o) h += '<div class="ex-opts">' + x.o.map(function (o, k) { return '<button type="button" data-k="' + k + '" aria-pressed="' + (ans[n] === k ? 'true' : 'false') + '">' + CIR[k] + ' ' + (t === 'B' ? esc(o) : hn(o)) + '</button>' }).join('') + '</div>';
    else if (pr) h += '<span class="pr-blank"></span>';
    else if (t === 'W') h += '<span class="wbox" aria-hidden="true"></span><span class="hz-note" style="margin:0">종이에 써 보세요</span>';
    else h += '<input type="text" autocomplete="off" spellcheck="false" lang="ko" data-n="' + n + '" value="' + esc(ans[n] || '') + '" aria-label="' + (n + 1) + '번 답" placeholder="' + (t === 'H' ? '뜻 소리' : '읽는 소리') + '">';
    return h + '</div>';
  }
  function paper(e, pr) {
    var n = 0, h = '<div class="ex-head"><b>' + esc(D.name) + ' 모의 시험 ' + (e + 1) + '회</b><span>' + D.total + '문항 · 합격 ' + D.pass_ + '문항 이상' + (pr ? ' · 이름: ____________ · 점수: ______' : '') + '</span></div>';
    E[e].forEach(function (s) {
      var a = n + 1, b = n + s.items.length;
      h += '<div class="ex-sec"><p>[' + a + '~' + b + '] ' + esc(s.g) + '</p><div class="ex-items' + (s.t === 'C' || s.t === 'S' || s.t === 'A' || s.t === 'B' || s.t === 'Y' ? ' wide' : '') + '">';
      s.items.forEach(function (x) { h += qhtml(s.t, x, n, pr); n++ });
      h += '</div></div>';
    });
    return h;
  }
  function keySheet(e) {
    var h = '<div class="ex-head"><b>' + esc(D.name) + ' 모의 시험 ' + (e + 1) + '회 정답</b><span>' + D.total + '문항 · 합격 ' + D.pass_ + '문항 이상</span></div><div class="ex-items">';
    flat(e).forEach(function (p, n) { h += '<div class="ex-it"><span class="no">' + (n + 1) + '.</span><span>' + ansText(p[0], p[1]) + '</span></div>' });
    return '<div class="pr-key">' + h + '</div></div>';
  }
  function openExam(e) {
    cur = e; ans = {}; self = {}; graded = false; keyOn = false;
    $('exPick').hidden = true; $('exView').hidden = false; $('exResult').hidden = true;
    $('exTitle').textContent = D.name + ' 모의 시험 ' + (e + 1) + '회';
    $('exKey').setAttribute('aria-pressed', 'false');
    $('exPaper').innerHTML = paper(e);
    $('exPrev').disabled = e === 0; $('exNext').disabled = e === E.length - 1;
    history.replaceState(null, '', '#exam-' + (e + 1)); window.scrollTo(0, 0);
  }
  function closeExam(quiet) { cur = -1; $('exView').hidden = true; $('exPick').hidden = false; list(); if (!quiet) history.replaceState(null, '', '#exam') }
  function mark(show) {
    var F = flat(cur), ok = 0, need = 0, by = {};
    F.forEach(function (p, n) {
      var t = p[0], x = p[1], el = document.querySelector('.ex-it[data-n="' + n + '"]'), c = correct(t, x, ans[n]);
      if (c === null) c = self[n] === true ? true : self[n] === false ? false : null;
      by[t] = by[t] || [0, 0]; by[t][1]++;
      if (c) { ok++; by[t][0]++ }
      if (c === null) need++;
      el.classList.toggle('ok', show && c === true); el.classList.toggle('no', show && c === false);
      var a = el.querySelector('.ex-ans'); if (a) a.remove();
      if (show || keyOn) {
        var d = document.createElement('div'); d.className = 'ex-ans';
        d.innerHTML = '정답: ' + ansText(t, x) + (t === 'W' && show ? ' <span class="ex-self"><button type="button" data-self="1" aria-pressed="' + (self[n] === true) + '">맞게 썼어요</button><button type="button" data-self="0" aria-pressed="' + (self[n] === false) + '">틀렸어요</button></span>' : '');
        el.appendChild(d);
      }
    });
    return { ok: ok, need: need, by: by };
  }
  var TN = { R: '독음', H: '훈음', W: '한자 쓰기', A: '반대·상대', C: '한자어 완성', B: '부수', S: '동음이의어', Y: '약자' };
  function grade(quiet) {
    graded = true; var r = mark(true), pass = r.ok >= D.pass_;
    $('exResult').innerHTML = '<b>' + r.ok + '점 / ' + D.total + '점</b><p>' + (pass ? '합격 기준(' + D.pass_ + '문항)을 넘었어요!' : '합격 기준은 ' + D.pass_ + '문항이에요. 틀린 문제를 다시 살펴봐요.') + '</p>' +
      (r.need ? '<p>한자 쓰기 ' + r.need + '문제는 정답을 보고 맞았는지 눌러 주세요. 누르면 점수가 바로 바뀌어요.</p>' : '') +
      '<p class="hz-note">' + Object.keys(r.by).map(function (t) { return TN[t] + ' ' + r.by[t][0] + '/' + r.by[t][1] }).join(' · ') + '</p>';
    $('exResult').hidden = false;
    if (!st[D.id][cur] || r.ok > st[D.id][cur]) { st[D.id][cur] = r.ok; save() }
    if (quiet !== true) $('exResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('exList').onclick = function (e) { var b = e.target.closest('[data-e]'); if (b) openExam(+b.dataset.e) };
  $('exBack').onclick = function () { closeExam() };
  $('exGrade').onclick = $('exGrade2').onclick = function () { grade() };
  $('exReset').onclick = function () { if (confirm('쓴 답을 모두 지우고 처음부터 풀까요?')) openExam(cur) };
  $('exKey').onclick = function () { keyOn = !keyOn; this.setAttribute('aria-pressed', keyOn ? 'true' : 'false'); mark(graded) };
  $('exPrev').onclick = function () { if (cur > 0) openExam(cur - 1) };
  $('exNext').onclick = function () { if (cur < E.length - 1) openExam(cur + 1) };
  $('exPrint').onclick = function () { out('<div class="pr-exam">' + paper(cur, true) + '</div>') };
  $('exPrintKey').onclick = function () { out(keySheet(cur)) };
  $('exPaper').addEventListener('input', function (e) { var i = e.target.closest('input[data-n]'); if (i) ans[+i.dataset.n] = i.value });
  $('exPaper').addEventListener('click', function (e) {
    var o = e.target.closest('.ex-opts button');
    if (o) { var it = o.closest('.ex-it'), n = +it.dataset.n; ans[n] = +o.dataset.k; it.querySelectorAll('.ex-opts button').forEach(function (b) { b.setAttribute('aria-pressed', b === o ? 'true' : 'false') }); if (graded) grade(true); return; }
    var s = e.target.closest('[data-self]');
    if (s) { self[+s.closest('.ex-it').dataset.n] = s.dataset.self === '1'; grade(true); }
  });
  $('exPaper').addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return; var i = e.target.closest('input[data-n]'); if (!i) return;
    e.preventDefault(); var all = [].slice.call(document.querySelectorAll('#exPaper input')), k = all.indexOf(i); if (all[k + 1]) all[k + 1].focus(); else i.blur();
  });
  list();

  /* 주소 뒤 #learn · #sheet-3 · #exam · #exam-5 */
  var h = location.hash.slice(1), m;
  if ((m = /^sheet(?:-(\d+))?$/.exec(h))) { tab('sheet', true); if (m[1]) showSheet(Math.max(0, Math.min(NP - 1, m[1] - 1))) }
  else if ((m = /^exam(?:-(\d+))?$/.exec(h))) { tab('exam', true); if (m[1]) openExam(Math.max(0, Math.min(E.length - 1, m[1] - 1))) }
  else if (h) { try { m = decodeURIComponent(h) } catch (e) { m = '' } L.forEach(function (x, i) { if (x[0] === m) detail(i) }) }   /* #春 → 그 글자(사자성어 방에서 옴) */
  /* 이 급의 한자를 미리 불러와 글꼴이 바뀌어 보이지 않게 */
  if (document.fonts && document.fonts.load) document.fonts.load('500 40px "Noto Serif KR"', L.map(function (x) { return x[0] }).join('')).catch(function () { });
})();
