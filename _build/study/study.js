/* 기초 학습 › 일일학습 (2026-11-29)
   학년마다 날짜별로: ① 수학 10문제(일일수학과 같은 문제 — skills.js의 daily) ② 교과 낱말과 뜻(국어·수학·사회·과학, 1·2학년은 국어·수학·통합)
   ③ 속담 하나 ④ 사자성어 하나(5·6학년) ⑤ 영어 낱말 다섯(3~6학년) — 같은 학년·같은 날이면 누구나 같은 내용.
   1·2학년은 ①②③, 3·4학년은 ①②③⑤, 5·6학년은 다섯 가지 모두(SD.saja·SD.en이 비면 그 가지를 뺌).
   ②~⑤는 정해진 차례(학년·묶음마다 씨앗으로 섞은 차례)를 날짜 순서로 돌아가며 씀.
   화면: 따라 적으면 ✔, 다섯 가지를 다 하면 도장. 인쇄: 하루 2쪽(앞 수학, 뒤 따라 쓰기), 수학 정답, 이번 주(월~금).
   기록은 그 기기 localStorage('hj-study-v1')에만. 수학 그리기·채점은 기초연산 app.js의 window.ARX를 씀. */
window.STUDY = function (G) {
  'use strict';
  var AR = window.AR, X = window.ARX, D0 = window.SD, $ = function (id) { return document.getElementById(id) }, esc = X.esc;
  var KEY = 'hj-study-v1', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) {} }
  var R = st[G] = st[G] || {};
  var WD = '일월화수목금토', ymd = '', ps = [], graded = false, cur = null;
  function p2(n) { return (n < 10 ? '0' : '') + n }
  function fmt(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) }
  function parse(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null }
  function today() { return fmt(new Date()) }
  function kr(s) { var d = parse(s); return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')' }
  function shift(s, k) { var d = parse(s); d.setDate(d.getDate() + k); return fmt(d) }
  function dayNo(s) { var d = parse(s); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 864e5) }

  /* 씨앗 있는 섞기 — 묶음마다 차례를 한 번 정하고 날짜로 돌아가며 고름 */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
  function rng(seed) { var a = hash(seed); return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
  var PERM = {};
  function perm(name, n) { if (PERM[name]) return PERM[name]; var a = [], r = rng('study:' + G + ':' + name), i; for (i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return (PERM[name] = a) }
  function pick(name, L, s, k) { var n = L.length, P = perm(name, n), d = ((dayNo(s) * (k || 1)) % n + n) % n; return L[P[d]] }
  function day(s) {
    var o = { m: AR.daily(G, s), w: [], p: pick('p', D0.prov, s), s: D0.saja.length ? pick('s', D0.saja, s) : null, e: [] };
    var skip = G <= 2 ? ((dayNo(s) % 3) + 3) % 3 : -1;   // 1·2학년은 하루에 두 과목(국어·수학·통합 중 날마다 하나씩 돌아가며 쉼 — 칸을 크게 하려고)
    D0.subj.forEach(function (sb, i) { if (i === skip) return; var w = pick('w' + sb[0], sb[1], s); o.w.push({ sb: sb[0], w: w[0], m: w[1], pic: w[2] || '' }) });
    var P = perm('e', D0.en.length), d0 = dayNo(s) * 5; for (var i = 0; i < 5 && D0.en.length; i++) o.e.push(D0.en[P[((d0 + i) % D0.en.length + D0.en.length) % D0.en.length]]);
    return o;
  }

  /* ── 학년마다 하는 가지 ── */
  var K = ['m', 'w', 'p'].concat(D0.saja.length ? ['s'] : [], D0.en.length ? ['e'] : []), NK = K.length;
  var LBL = { m: '수학 ', w: '교과 낱말', p: '속담', s: '사자성어', e: '영어 낱말' }, CIR = '①②③④⑤';
  var KW = ['', '', '두', '세', '네', '다섯'][NK];
  /* 한 번에 한 가지씩(2026-12-26 재디자인): 위 줄에서 고르고, 마치면 '이어서' */
  var SEC = { m: 'sdS1', w: 'sdS2', p: 'sdS3', s: 'sdS4', e: 'sdS5' }, NM = { m: '수학', w: '교과 낱말', p: '속담', s: '사자성어', e: '영어' }, tab = 'm';
  Object.keys(SEC).forEach(function (k) { if (K.indexOf(k) < 0) { $(SEC[k]).innerHTML = ''; $(SEC[k]).hidden = true } });
  $('sdNav').innerHTML = K.map(function (k) { return '<button type="button" role="tab" data-k="' + k + '">' + NM[k] + '<span class="sd-ok" data-k="' + k + '"></span></button>' }).join('');
  function go(k) { tab = k; K.forEach(function (x) { $(SEC[x]).hidden = x !== k }); [].forEach.call($('sdNav').children, function (b) { b.setAttribute('aria-selected', b.dataset.k === k ? 'true' : 'false') }) }
  $('sdNav').onclick = function (e) { var b = e.target.closest('button'); if (b) go(b.dataset.k) };
  document.querySelectorAll('.sd-nx').forEach(function (b) { b.onclick = function () { go(K[K.indexOf(tab) + 1]); scrollTo(0, 0); var f = $(SEC[tab]).querySelector('.sd-in'); if (f) f.focus({ preventScroll: true }) } });
  document.querySelector('.sd-calnote').textContent = '동그라미는 ' + KW + ' 가지를 모두 마친 날이에요. 기록은 이 기기에만 저장돼요.';

  /* ── 화면 ── */
  function norm(t) { return String(t).toLowerCase().replace(/[\s.,!?·'"“”‘’()~\-]/g, '') }
  function rec() { return R[ymd] = R[ymd] || {} }
  function mark() {
    var r = R[ymd] || {}, n = 0;
    K.forEach(function (k) { var ok = k === 'm' ? r.m != null : !!r[k]; if (ok) n++; var el = document.querySelector('.sd-ok[data-k="' + k + '"]'); if (el) el.textContent = ok ? (k === 'm' ? r.m + '/10' : '마침') : '' });
    $('sdProg').innerHTML = '<b>' + n + '</b> / ' + NK + ' 가지 마쳤어요' + '<span class="sd-bar"><i style="width:' + Math.round(n * 100 / NK) + '%"></i></span>';
    $('sdDone').hidden = n < NK;
    if (n === NK) $('sdDone').innerHTML = '<p class="big">오늘 학습을 모두 마쳤어요!</p><p>' + K.map(function (k) { return k === 'm' ? '수학 ' + r.m + '/10' : LBL[k] }).join(' · ') + '</p>';
    K.forEach(function (k, i) { var b = $(SEC[k]).querySelector('.sd-nx'); if (b) b.hidden = i === NK - 1 || !(k === 'm' ? r.m != null && (graded || r.m === 10) : r[k]) });
    cal();
  }
  function copyBox(label, target, cls) {
    return '<label class="sd-cp' + (cls ? ' ' + cls : '') + '"><span>' + label + '</span><span class="sd-fw"><span class="sd-gh" aria-hidden="true">' + esc(target) + '</span><input class="sd-in" data-t="' + esc(target) + '" autocomplete="off" spellcheck="false" aria-label="' + label + ' 따라 적기"></span><i class="sd-ck" aria-hidden="true"></i></label>';
  }
  function bind(box, key, n) {   // box 안의 칸이 모두 같게 적히면 그 가지를 마침
    var ins = [].slice.call(box.querySelectorAll('.sd-in'));
    function chk() {
      var all = true;
      ins.forEach(function (x) { var ok = norm(x.value) === norm(x.dataset.t) && x.value.trim(); x.parentNode.classList.toggle('ok', !!ok); if (!ok) all = false });
      var r = rec(); if (all && !r[key]) { r[key] = 1; save(); mark() }
    }
    ins.forEach(function (x) { x.oninput = chk; x.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); var j = ins.indexOf(x); if (ins[j + 1]) ins[j + 1].focus() } } });
    if ((R[ymd] || {})[key]) ins.forEach(function (x) { x.value = x.dataset.t; x.parentNode.classList.add('ok') });
  }
  function pic(e, cls) {
    if (!e) return '';
    if (e.indexOf('fig:') === 0) { var f = window.FIG && FIG[e.slice(4)]; return f ? '<span class="' + (cls ? 'sdp-fig' : 'sd-fig') + '" aria-hidden="true">' + f() + '</span>' : '' }   // 수학 낱말: 그림 수학 사전 그림
    return '<span class="' + (cls || 'sd-pic') + '" aria-hidden="true">' + esc(e.replace(/\uFE0F/g, '')) + '</span>';
  }   // 낱말 옆 그림(이모지, data/pics.txt)
  function say(t) { try { if (!window.speechSynthesis) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = .85; speechSynthesis.speak(u) } catch (e) {} }

  function load(s) {
    ymd = s; cur = day(s); ps = cur.m; graded = false;
    $('sdDate').value = ymd; $('sdRes').hidden = true; $('sdKey').setAttribute('aria-pressed', 'false');
    $('sdTitle').textContent = kr(ymd); go('m'); $('sdToday').hidden = ymd === today();
    $('sdGrade').hidden = false; $('sdAgain').hidden = true;
    $('sdInfo').textContent = '같은 날 같은 학년이면 누구나 같은 내용이에요. 차례대로 하고, 학습지로 인쇄해도 돼요.';
    var h = '<ol class="ex-ps">';
    ps.forEach(function (p, i) { h += '<li data-i="' + i + '"><span class="ex-mk"></span>' + X.hintH(p) + X.qH(p, 'live') + '</li>' });
    $('sdPaper').innerHTML = h + '</ol>';
    $('sdPaper').querySelectorAll('li').forEach(function (li) {
      li.querySelectorAll('.ar-cb').forEach(function (b) { b.onclick = function () { if (graded) return; var c = li.querySelector('.ar-circ'); c.dataset.v = b.dataset.v; c.textContent = b.dataset.v; li.querySelectorAll('.ar-cb').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false') }) } });
      li.querySelectorAll('.ar-in').forEach(function (x) { x.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); var all = [].slice.call($('sdPaper').querySelectorAll('.ar-in')), j = all.indexOf(x); if (all[j + 1]) all[j + 1].focus() } } });
    });
    window.ARok = grade;
    // ② 교과 낱말
    h = '';
    cur.w.forEach(function (o) { h += '<div class="sd-item"><p class="sd-show"><span class="sd-tag sd-' + o.sb + '">' + esc(D0.name[o.sb]) + '</span>' + pic(o.pic) + '<b>' + esc(o.w) + '</b><span class="sd-mean">' + esc(o.m) + '</span></p>' + copyBox('낱말', o.w, 'w') + copyBox('뜻', o.m) + '</div>' });
    $('sdWords').innerHTML = h; bind($('sdWords'), 'w');
    // ③ 속담
    $('sdProv').innerHTML = '<div class="sd-item"><p class="sd-show"><b>' + esc(cur.p[0]) + '</b><span class="sd-mean">' + esc(cur.p[1]) + '</span></p>' + copyBox('속담', cur.p[0]) + copyBox('뜻', cur.p[1]) + '</div>';
    bind($('sdProv'), 'p');
    // ④ 사자성어(5·6학년)
    if (cur.s) $('sdSaja').innerHTML = '<div class="sd-item"><p class="sd-show"><b>' + esc(cur.s[0]) + '</b><span class="sd-hz">' + esc(cur.s[1]) + '</span><span class="sd-hun">' + esc(cur.s[3]) + '</span><span class="sd-mean">' + esc(cur.s[2]) + '</span></p>' + copyBox('사자성어', cur.s[0], 'w') + copyBox('뜻', cur.s[2]) + '</div>';
    if (cur.s) bind($('sdSaja'), 's');
    // ⑤ 영어(3~6학년)
    h = ''; if (cur.e.length) {
    cur.e.forEach(function (o, i) { h += '<div class="sd-er"><button type="button" class="ar-b sd-say" data-w="' + esc(o[0]) + '" aria-label="' + esc(o[0]) + ' 듣기">{i:sound}</button><b lang="en">' + pic(o[2]) + esc(o[0]) + '</b><span class="sd-mean">' + esc(o[1]) + '</span>' + copyBox('따라 적기', o[0], 'en') + '</div>' });
    $('sdEn').innerHTML = h; bind($('sdEn'), 'e');
    $('sdEn').querySelectorAll('.sd-say').forEach(function (b) { b.onclick = function () { say(b.dataset.w) } }); }
    var r = R[ymd] || {};
    if (r.m != null) { $('sdRes').hidden = false; $('sdRes').className = 'ar-res pass'; $('sdRes').innerHTML = '<p>이 날 수학은 <b>' + r.m + '/10</b> 맞혔어요. 다시 풀어도 돼요.</p>' }
    X.kpApply(); mark();
    history.replaceState(null, '', '#' + ymd);
  }
  function grade() {
    if (graded) return; var sc = 0, empty = 0;
    $('sdPaper').querySelectorAll('li').forEach(function (li) { var p = ps[+li.dataset.i]; if (AR.judge(p.a, X.readSlot(li, p.a)).empty) empty++ });
    if (empty && !confirm('아직 안 푼 문제가 ' + empty + '개 있어요. 채점할까요?')) return;
    graded = true;
    $('sdPaper').querySelectorAll('li').forEach(function (li) {
      var p = ps[+li.dataset.i], j = AR.judge(p.a, X.readSlot(li, p.a)), mk = li.querySelector('.ex-mk');
      if (j.ok) sc++;
      li.classList.add(j.ok ? 'ok' : 'no'); mk.innerHTML = j.ok ? X.MKO : X.MKX;
      if (!j.ok) { var d = document.createElement('div'); d.className = 'ex-ans'; d.innerHTML = (j.near ? esc(j.near) + ' ' : '') + '정답: <b class="ar-key">' + X.ansH(p.a) + '</b>'; li.appendChild(d) }
      li.querySelectorAll('.ar-in').forEach(function (x) { x.disabled = true });
    });
    var r = rec(); if (r.m == null || sc > r.m) { r.m = sc; save() }
    $('sdRes').hidden = false; $('sdRes').className = 'ar-res ' + (sc >= 7 ? 'pass' : 'fail');
    $('sdRes').innerHTML = '<p class="big">' + (sc === 10 ? '모두 맞혔어요!' : sc >= 7 ? '잘했어요!' : '틀린 문제를 다시 살펴봐요') + '</p><p>10문제 중 <b>' + sc + '문제</b> 맞힘</p>';
    $('sdGrade').hidden = true; $('sdAgain').hidden = false;
    window.ARok = null; mark();
  }
  function cal() {
    var d0 = parse(ymd), y = d0.getFullYear(), m = d0.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), td = today(), h = '';
    $('sdCalT').textContent = y + '년 ' + (m + 1) + '월';
    for (var i = 0; i < 7; i++) h += '<span class="dy-wd">' + WD[i] + '</span>';
    for (i = 0; i < first.getDay(); i++) h += '<span></span>';
    for (var dd = 1; dd <= days; dd++) {
      var s = y + '-' + p2(m + 1) + '-' + p2(dd), r = R[s], n = r ? K.filter(function (k) { return k === 'm' ? r.m != null : r[k] }).length : 0;
      h += '<button type="button" class="dy-day' + (s === ymd ? ' dy-cur' : '') + (s === td ? ' dy-td' : '') + (n >= NK ? ' dy-star' : n ? ' dy-done' : '') + '" data-d="' + s + '"><b>' + dd + '</b><small>' + (n >= NK ? X.MKO : n ? n + '가지' : '') + '</small></button>';
    }
    $('sdCal').innerHTML = h;
  }
  $('sdCal').onclick = function (e) { var b = e.target.closest('[data-d]'); if (b) { load(b.dataset.d); scrollTo(0, 0) } };
  $('sdPrev').onclick = function () { load(shift(ymd, -1)) };
  $('sdNext').onclick = function () { load(shift(ymd, 1)) };
  $('sdToday').onclick = function () { load(today()) };
  $('sdDate').onchange = function () { if (parse(this.value)) load(this.value) };
  $('sdGrade').onclick = grade;
  $('sdAgain').onclick = function () { var y = scrollY; load(ymd); scrollTo(0, y) };
  $('sdKey').onclick = function () {
    var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on ? 'true' : 'false');
    $('sdPaper').querySelectorAll('li').forEach(function (li) { var old = li.querySelector('.ex-k'); if (old) old.remove(); if (on) { var d = document.createElement('div'); d.className = 'ex-k'; d.innerHTML = '정답: <b class="ar-key">' + X.ansH(ps[+li.dataset.i].a) + '</b>'; li.appendChild(d) } });
  };

  /* ── 인쇄: 하루 2쪽 ── */
  function head(s, what, nm) {
    return '<div class="sh-hd"><div><b>' + G + '학년 일일학습 · ' + kr(s) + '</b><span>' + what + '</span></div>' + (nm ? '<div class="sh-nm">이름: <i></i>' + nm + '</div>' : '') + '</div>';
  }
  function mathPage(s, key) {
    var q = AR.daily(G, s), h = '<div class="ar-sheet sd-sh' + (key ? ' key' : '') + '">' + head(s, key ? '① 수학 정답' : '① 수학 10문제 · 계산은 문제 아래 빈 곳에', key ? '' : '맞은 개수: <i class="s"></i> / 10') + '<ol class="sh-ps c2 exm">';
    q.forEach(function (p) { h += '<li>' + X.hintH(p) + X.qH(p, key ? 'key' : 'print') + '</li>' });
    return h + '</ol><p class="sh-ft">일일학습 · 초등교사 홍지희</p></div>';
  }
  function tr(t, cls) { return '<div class="sdp-pair' + (cls ? ' ' + cls : '') + '"><p class="sdp-tr">' + esc(t) + '</p><p class="sdp-bl" aria-hidden="true">' + esc(t) + '</p></div>' }
  /* 1·2학년: 줄 대신 칸(한 글자에 한 칸) — 흐린 글씨 칸 줄 + 같은 칸 수의 빈 칸 줄. 낱말이 칸 줄 끝에서 잘리지 않게 나눔 */
  function rows(t, n) {   // 원고지처럼 글자를 줄 끝까지 이어 쓰고, 줄 첫 칸에 오는 띄어쓰기 칸은 버림
    var out = [], cur = '';
    for (var i = 0; i < t.length; i++) { var ch = t[i]; if (ch === ' ' && !cur) continue; cur += ch; if (cur.length === n) { out.push(cur); cur = '' } }
    if (cur.trim()) out.push(cur);
    return out;
  }
  function boxRow(t, n, fill) { var h = '<div class="sdp-bx' + (fill ? ' tr' : '') + '">'; for (var i = 0; i < n; i++) h += '<i>' + (fill && t[i] && t[i] !== ' ' ? esc(t[i]) : '') + '</i>'; return h + '</div>' }
  function bx(t, n) { return '<div class="sdp-bxs">' + rows(t, n).map(function (r) { return boxRow(r, n, 1) + boxRow('', n) }).join('') + '</div>' }
  function copyPage(s, cell) {
    var o = day(s), box = G <= 2, c = cell || 13.5, nTag = Math.floor((182 - 15) / c), nFull = Math.floor(182 / c), no = 1;
    var nFig = Math.floor((182 - 23) / c);   // 수학 그림이 있는 줄은 왼쪽 칸이 넓음(20mm)
    var tw = function (t, tag) { return box ? bx(t, tag === 2 ? nFig : tag ? nTag : nFull) : tr(t) };
    var last = CIR[K.length - 1];
    var h = '<div class="ar-sheet sd-sh sdp b' + Math.ceil(G / 2) + (box ? ' box' : '') + '" data-s="' + s + '" style="--bx:' + c + 'mm">' + head(s, '② ~ ' + last + ' 흐린 글씨를 따라 쓰고, 아래 빈 ' + (box ? '칸' : '줄') + '에 한 번 더 써요 (속담' + (o.s ? '·사자성어' : '') + '는 뜻을 써요)', '');
    h += '<p class="sdp-h"><b>' + CIR[no++] + '</b> 교과 낱말과 뜻</p>';
    o.w.forEach(function (w) { var fg = w.pic.indexOf('fig:') === 0; h += '<div class="sdp-row' + (fg ? ' fg' : '') + '"><span class="sdp-lc"><span class="sdp-tag">' + esc(D0.name[w.sb]) + '</span>' + pic(w.pic, 'sdp-pic') + '</span>' + tw(w.w + (box ? ' ' : '\u2003') + w.m, fg ? 2 : 1) + '</div>' });
    h += '<p class="sdp-h"><b>' + CIR[no++] + '</b> 속담 <span class="sdp-say">' + esc(o.p[0]) + '</span></p>' + tw(o.p[1]);
    if (o.s) h += '<p class="sdp-h"><b>' + CIR[no++] + '</b> 사자성어 <span class="sdp-say">' + esc(o.s[0]) + '</span> <small><span class="sdp-hz">' + esc(o.s[1]) + '</span> · ' + esc(o.s[3]) + '</small></p>' + tw(o.s[2]);
    if (o.e.length) {
      h += '<p class="sdp-h"><b>' + CIR[no++] + '</b> 영어 낱말 <small>흐린 글씨를 따라 쓰고 빈칸에 한 번 더</small></p><div class="sdp-en">';
      o.e.forEach(function (e) { h += '<div class="sdp-er"><span class="sdp-ew"><b lang="en">' + pic(e[2], 'sdp-pic') + esc(e[0]) + '</b><small>' + esc(e[1]) + '</small></span><span class="sdp-4l"><i lang="en">' + esc(e[0]) + '</i></span><span class="sdp-4l"><i lang="en">' + esc(e[0]) + '</i></span><span class="sdp-4l"></span></div>' });
      h += '</div>';
    }
    return h + '<p class="sh-ft">일일학습 · 초등교사 홍지희</p></div>';
  }
  /* 인쇄 전에 따라 쓰기 쪽이 A4 한 장(글 넓이 182mm, 높이 262mm)에 들어가는지 재고, 넘치는 날만 줄 높이·글자를 조금씩 줄임 */
  var BAND = { 1: [11, 14.5, 13, 24], 2: [11, 14, 12.5, 22], 3: [9.5, 12.5, 11, 20] }, MINLH = { 1: 10, 2: 9.5, 3: 8 };
  function fit() {
    var o = $('arOut'), keep = o.getAttribute('style') || '', mm = 96 / 25.4;
    o.style.cssText = 'display:block;position:absolute;left:-9999px;top:0;width:182mm';
    o.querySelectorAll('.sdp').forEach(function (sh) {
      if (sh.classList.contains('box')) {   // 칸 공책: 칸 크기를 10mm에서 8mm까지 줄이며 다시 그림
        for (var c = 13.5; c > 11.5 && sh.scrollHeight > 262 * mm; c -= .5) { var t = document.createElement('div'); t.innerHTML = copyPage(sh.dataset.s, c - .5); var nw = t.firstChild; sh.replaceWith(nw); sh = nw }
        return;
      }
      var b = BAND[Math.ceil(G / 2)].slice();
      function set() { sh.style.setProperty('--lh', b[0] + 'mm'); sh.style.setProperty('--fs', b[1] + 'pt'); sh.style.setProperty('--el', b[2] + 'mm'); sh.style.setProperty('--ef', b[3] + 'pt') }
      set();
      for (var k = 0; k < 16 && sh.scrollHeight > 262 * mm && b[0] > MINLH[Math.ceil(G / 2)]; k++) { b[0] = Math.max(MINLH[Math.ceil(G / 2)], b[0] - .5); b[1] = Math.max(11, b[1] - .4); b[2] = Math.max(9.5, b[2] - .5); b[3] = Math.max(17, b[3] - .8); set() }
    });
    o.setAttribute('style', keep);
  }
  function print(html) { X.out(html); fit() }
  window.SDfit = function () { return [].map.call(document.querySelectorAll('#arOut .sdp'), function (sh) { return [sh.dataset.s, (sh.classList.contains('box') ? sh.style.getPropertyValue('--bx') : sh.style.getPropertyValue('--lh')), Math.round(sh.scrollHeight / (96 / 25.4))] }) };   // 점검용
  function week() { var d = parse(ymd), k = (d.getDay() + 6) % 7, mon = shift(ymd, -k), o = []; for (var i = 0; i < 5; i++) o.push(shift(mon, i)); return o }
  $('sdPrint').onclick = function () { print(mathPage(ymd) + copyPage(ymd)) };
  $('sdPrintKey').onclick = function () { X.out(mathPage(ymd, 1)) };
  $('sdWeek').onclick = function () { print(week().map(function (s) { return mathPage(s) + copyPage(s) }).join('')) };
  $('sdWeekKey').onclick = function () { X.out(week().map(function (s) { return mathPage(s, 1) }).join('')) };
  window.SDday = day;   // 점검(Playwright)용
  var m = /^#(\d{4}-\d\d-\d\d)$/.exec(location.hash);
  load(m && parse(m[1]) ? m[1] : today());
};
