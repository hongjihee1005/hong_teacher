/* 공통 › 받아쓰기·맞춤법 화면 (2026-10-05)
   학년마다 35급(10개씩): 낱말 → 어절 → 문장 → 문장 부호
   📖 익히기 · 🎧 받아쓰기(화면에 쓰기 / 공책에 쓰기) · ✅ 맞춤법 고르기 · 🖨️ 인쇄(시험지·정답·급수표)
   읽어 주기는 브라우저의 한국어 음성(speechSynthesis), 기록은 그 기기 localStorage('hj-dict-v1')에만. */
(function () {
  'use strict';
  var D = window.DT, $ = function (id) { return document.getElementById(id) };
  var KEY = 'hj-dict-v2', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {}
  if (!st[D.g]) st[D.g] = {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function pt(s) { return esc(s).replace(/\(' '\)/g, '(\u2018\u00a0\u2019)').replace(/\(&quot; &quot;\)/g, '(\u201c\u00a0\u201d)').replace(/'([^']+)'/g, '<b>$1</b>').replace(/\[([^\]]+)\]/g, '<span class="dt-snd">[$1]</span>') }
  var KIND = D.kinds, LV = [], PK = '문장 부호';   // 종류마다 10개씩 급으로: 낱말 → 어절 → 문장 → 문장 부호
  for (var k = 0; k < KIND.length; k++) for (var j = 0; j * 10 < D.items[k].length; j++) LV.push({ no: LV.length + 1, kind: KIND[k], first: j === 0, items: D.items[k].slice(j * 10, j * 10 + 10) });
  function strip(t) { return String(t).replace(/[·~(]/g, ' ').replace(/[\u2026.,?!"'\u201C\u201D\u2018\u2019:)]/g, '').replace(/ +/g, ' ').trim() }   // build.py의 strip과 같게
  var lv = 0, tab = 'learn';

  /* ── 읽어 주기 ── */
  var SS = window.speechSynthesis, voice = null, rate = 1;
  function pickVoice() { if (!SS) return; var vs = SS.getVoices(); voice = vs.filter(function (v) { return /^ko/i.test(v.lang) })[0] || null; $('dtVoice').hidden = !!voice || !vs.length }
  if (SS) { pickVoice(); SS.onvoiceschanged = pickVoice } else $('dtVoice').hidden = false;
  function rd(it) { return it[3] ? it[0] + '. ' + it[3] + '.' : it[0] }   // 소리가 같은 말이 있는 낱말은 예문을 덧붙여 읽음
  function say(t, slow) {
    if (!SS) return; SS.cancel();
    var u = new SpeechSynthesisUtterance(t.replace(/[.?!]$/, '')); u.lang = 'ko-KR'; if (voice) u.voice = voice;
    u.rate = (slow ? .62 : .9) * rate; SS.speak(u);
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-say]'); if (b) say(b.dataset.say, b.dataset.slow === '1') });

  /* ── 단계 고르기(2026-10-29 교육자팀: 35개를 늘어놓지 않고) — 묶음(낱말·어절·문장·문장 부호) 탭 → 그 묶음의 단계만 ── */
  function lvBar() {
    var cur = LV[lv].kind, h = '<div class="dt-kinds" role="tablist" aria-label="묶음">';
    KIND.forEach(function (k) { h += '<button type="button" role="tab" data-k="' + k + '" aria-selected="' + (k === cur) + '">' + k + '</button>' });
    h += '</div><div class="dt-steps">';
    LV.forEach(function (L, i) {
      if (L.kind !== cur) return;
      var r = st[D.g][L.no];
      h += '<button type="button" data-l="' + i + '" aria-pressed="' + (i === lv) + '" aria-label="' + L.no + '단계' + (r != null ? ', 받아쓰기 10개 중 ' + r + '개 맞힘' : '') + '"' + (r === 10 ? ' class="full"' : '') + '>' + L.no + (r != null ? '<i>' + r + '/10</i>' : '') + '</button>';
    });
    $('dtLv').innerHTML = h + '<span>단계</span></div>';
  }
  $('dtLv').addEventListener('click', function (e) { var g = e.target.closest('[data-k]'); if (!g) return; var k = g.dataset.k, a = LV.map(function (L, i) { return [L, i] }).filter(function (x) { return x[0].kind === k }), f = a.filter(function (x) { return st[D.g][x[0].no] !== 10 })[0] || a[0]; lv = f[1]; show() });
  $('dtLv').onclick = function (e) { var b = e.target.closest('[data-l]'); if (b) { lv = +b.dataset.l; show() } };
  $('dtTabs').onclick = function (e) { var b = e.target.closest('[data-t]'); if (b) { tab = b.dataset.t; show() } };

  function show() {
    if (SS) SS.cancel();
    lvBar();
    document.querySelectorAll('#dtTabs [data-t]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.t === tab ? 'true' : 'false') });
    ['learn', 'dict', 'pick', 'print'].forEach(function (t) { $('t-' + t).hidden = t !== tab });
    var L = LV[lv];
    $('dtTitle').innerHTML = D.name + ' ' + L.no + '단계 <small>' + L.kind + ' 10개</small>';
    $('lnAll').hidden = tab !== 'learn'; $('dtRateW').hidden = tab !== 'learn' && tab !== 'dict'; $('dcMode').hidden = tab !== 'dict';
    ['lnList', 'pkList'].forEach(function (x) { $(x).classList.toggle('long', L.kind === '문장' || L.kind === PK) });
    if (tab === 'learn') learn(); else if (tab === 'dict') dictSetup(); else if (tab === 'pick') pick(); else printSetup();
    history.replaceState(null, '', '#' + L.no + (tab === 'learn' ? '' : '-' + tab));
  }

  /* 틀리기 쉬운 꼴: 바른 글과 다른 어절만 남기고, 다른 글자(빠진 곳은 그 앞 글자)만 빨갛게 */
  function bad(a, b) {
    var p = 0, q = 0, n = b.length;
    while (p < a.length && p < n && a[p] === b[p]) p++;
    while (q < a.length - p && q < n - p && a[a.length - 1 - q] === b[n - 1 - q]) q++;
    var x = p, y = n - q; if (x >= y) { x = Math.max(0, p - 1); y = Math.max(x + 1, y) }
    var s = x, e = y; while (s > 0 && b[s - 1] !== ' ') s--; while (e < n && b[e] !== ' ') e++;
    return '<span class="bad" title="틀리기 쉬운 꼴: ' + esc(b) + '"><span class="bk-sr">틀리기 쉬운 꼴 </span>{i:x}<span>' + esc(b.slice(s, x)) + '<em>' + esc(b.slice(x, y)) + '</em>' + esc(b.slice(y, e)) + '</span></span>';
  }
  function sayB(it) { var t = esc(rd(it)); return '<button type="button" class="dt-ib" data-say="' + t + '" aria-label="듣기" title="듣기">{i:snd}</button><button type="button" class="dt-ib" data-say="' + t + '" data-slow="1" aria-label="천천히 듣기" title="천천히 듣기">{i:slow}</button>' }

  /* ── 익히기 ── */
  function learn() {
    var h = '';
    LV[lv].items.forEach(function (it, i) {
      h += '<li><span class="no">' + (i + 1) + '</span><div class="tx"><p class="w">' + esc(it[0]) + (it[2] ? ' ' + bad(it[0], it[2]) : '') + '</p><p class="pt">' + pt(it[1]) + '</p>' +
        (it[3] ? '<p class="ex">불러 줄 때: ' + esc(it[3]) + '</p>' : '') + '</div><span class="sb">' + sayB(it) + '</span></li>';
    });
    $('lnList').innerHTML = h;
  }
  $('lnAll').onclick = function () {
    if (!SS) return; SS.cancel(); var it = LV[lv].items;
    it.forEach(function (x) { var u = new SpeechSynthesisUtterance(rd(x).replace(/[.?!]$/, '')); u.lang = 'ko-KR'; if (voice) u.voice = voice; u.rate = .85 * rate; SS.speak(u) });
  };

  /* ── 🎧 받아쓰기 ── */
  var mode = 'screen', items = [], k2 = 0, ok = 0, wrong = [], tries = 0, punct = true, marks = [];
  try { mode = localStorage.getItem(KEY + '-m') || 'screen'; punct = localStorage.getItem(KEY + '-p') !== '0' } catch (e) {}
  function norm(s, pk) {
    if (pk) return String(s || '').replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'").replace(/\u2026+|\.{3,}/g, '\u2026').replace(/\u2026\./g, '\u2026').replace(/(\S)\s*-\s*(?=\S)/g, '$1~').replace(/\.(?=["'])/g, '').replace(/\s+/g, ' ').trim();   // 문장 부호 급(물결표 자리의 붙임표 '-', 따옴표 안 마침표 생략도 허용): 부호 모두 채점(줄임표 꼴은 하나로)
    // 다른 급: 소리로 안 들리는 따옴표·줄임표는 채점하지 않음
    s = String(s || '').replace(/[\u2026]+|\.{2,}/g, '').replace(/[.?!,]+(?=["'\u201D\u2019])/g, '').replace(/["'\u201C\u201D\u2018\u2019]/g, '').replace(/\s+/g, ' ').replace(/ ([.?!,])/g, '$1').trim();
    if (!punct) s = s.replace(/[.?!,]/g, '').replace(/\s+/g, ' ').trim(); return s }
  function dictSetup() {
    document.querySelectorAll('#dcMode [data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode ? 'true' : 'false') });
    $('dcPunct').checked = punct; $('dcPunctW').hidden = LV[lv].kind !== '문장';
    if (!$('dcRule').dataset.t) $('dcRule').dataset.t = $('dcRule').textContent;
    $('dcRule').textContent = LV[lv].kind === PK ? '화면의 글에 문장 부호를 넣어 써요. 따옴표·줄임표까지 모두 채점해요(줄임표는 …… · … · ... 모두 돼요).' : $('dcRule').dataset.t;
    items = LV[lv].items.slice(); k2 = 0; ok = 0; wrong = []; marks = []; $('dcOne').hidden = false; $('dcEnd').hidden = true; $('ntAns').hidden = true;
    if (mode === 'screen') { $('dcScreen').hidden = false; $('dcNote').hidden = true; dShow() }
    else { $('dcScreen').hidden = true; $('dcNote').hidden = false; nShow() }
  }
  $('dcMode').onclick = function (e) { var b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; try { localStorage.setItem(KEY + '-m', mode) } catch (er) {} dictSetup() };
  $('dcPunct').onchange = function () { punct = this.checked; try { localStorage.setItem(KEY + '-p', punct ? '1' : '0') } catch (er) {} };
  function dots() { var h = ''; for (var i = 0; i < 10; i++) h += '<li class="' + (marks[i] || (i === k2 ? 'on' : '')) + '"' + (i === k2 ? ' aria-current="step"' : '') + '>' + (i + 1) + '</li>'; $('dcDots').innerHTML = h }
  function dShow() {
    tries = 0; var it = items[k2], pk = LV[lv].kind === PK;
    $('dcHint').hidden = !pk; $('dcIn').placeholder = pk ? '문장 부호를 넣어 여기에 써요' : '들은 말을 여기에 써요'; if (pk) $('dcHint').innerHTML = '문장 부호를 넣어 바르게 써요<b>' + esc(strip(it[0])) + '</b>';
    dots();
    $('dcIn').value = ''; $('dcIn').disabled = false; $('dcMsg').innerHTML = ''; $('dcMsg').className = 'dt-msg';
    $('dcGo').hidden = false; $('dcNext').hidden = true;
    $('dcSay').dataset.say = rd(it); $('dcSlow').dataset.say = rd(it);
    setTimeout(function () { say(rd(it)) }, 250);
    $('dcIn').focus({ preventScroll: true });
  }
  /* 글자 비교(LCS): 정답 기준으로 맞은 글자·빠진 글자, 쓴 글 기준으로 더 쓴 글자 */
  function diff(a, b) {
    var n = a.length, m = b.length, T = [], i, j;
    for (i = 0; i <= n; i++) { T.push(new Array(m + 1).fill(0)) }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i][j] = a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    var ha = '', hb = ''; i = 0; j = 0;
    function c(ch, cls) { var s = ch === ' ' ? (cls ? '∨' : ' ') : esc(ch); return cls ? '<mark class="' + cls + '">' + s + '</mark>' : s }
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { ha += c(a[i]); hb += c(b[j]); i++; j++ }
      else if (j < m && (i >= n || T[i][j + 1] >= T[i + 1][j])) { hb += c(b[j], 'x'); j++ }
      else { ha += c(a[i], 'm'); i++ }
    }
    return [ha, hb];
  }
  function dCheck() {
    if (!$('dcNext').hidden) { dNext(); return }
    var pk = LV[lv].kind === PK, it = items[k2], v = norm($('dcIn').value, pk), ans = norm(it[0], pk), m = $('dcMsg');
    if (!v) { m.textContent = '들은 말을 써 주세요.'; return }
    if (v !== ans && /[!?]$/.test(ans) && v === ans.replace(/[!?]$/, '.')) v = ans;   // 느낌표·물음표 자리의 마침표는 허용(문장 부호 규정)
    if (v === ans) {
      if (tries === 0) ok++; marks[k2] = tries ? 'no' : 'ok'; dots();
      m.innerHTML = '맞았어요! <span class="pt">' + pt(it[1]) + '</span>'; m.className = 'dt-msg ok';
      $('dcIn').disabled = true; $('dcGo').hidden = true; $('dcNext').hidden = false; $('dcNext').focus({ preventScroll: true }); return;
    }
    tries++;
    var d = diff(ans, v), sp = ans.replace(/ /g, '') === v.replace(/ /g, ''), sp2 = strip(ans) === strip(v);
    if (tries === 1) {
      m.innerHTML = (sp ? '글자는 맞았어요. <b>띄어쓰기</b>를 다시 살펴보세요.' : sp2 ? '글자는 맞았어요. <b>문장 부호</b>를 다시 살펴보세요.' : '다시 한 번 들어 보고 고쳐 써 볼까요?') + '<p class="dt-df">내가 쓴 글: ' + d[1] + '</p>';
      m.className = 'dt-msg no'; $('dcIn').focus({ preventScroll: true }); return;
    }
    wrong.push([it, $('dcIn').value]); marks[k2] = 'no'; dots();
    m.innerHTML = '정답: <b class="dt-ans">' + d[0] + '</b><p class="dt-df">내가 쓴 글: ' + d[1] + '</p><span class="pt">' + pt(it[1]) + '</span>';
    m.className = 'dt-msg no'; $('dcIn').disabled = true; $('dcGo').hidden = true; $('dcNext').hidden = false; $('dcNext').focus({ preventScroll: true });
  }
  function dNext() { k2++; if (k2 < 10) dShow(); else dEnd() }
  $('dcGo').onclick = dCheck; $('dcNext').onclick = dNext;
  $('dcIn').onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); dCheck() } };
  function dEnd() {
    $('dcScreen').hidden = true; $('dcEnd').hidden = false;
    var L = LV[lv], best = st[D.g][L.no], nb = best == null || ok > best; if (nb) { st[D.g][L.no] = ok; save(); lvBar() }
    var h = '<p class="big">' + (ok === 10 ? '100점! ' + L.no + '단계 통과!' : ok >= 8 ? '잘했어요!' : '틀린 것을 다시 익혀 봐요.') + '</p><p>10개 중 <b>' + ok + '개</b>를 한 번에 맞혔어요' + (nb && ok ? ', 새 기록이에요.' : '.') + '</p>';
    if (wrong.length) { h += '<h2>다시 볼 것</h2><ol class="dt-wr">'; wrong.forEach(function (w) { h += '<li><b class="w">' + esc(w[0][0]) + '</b><span class="sb">' + sayB(w[0]) + '</span><span class="pt">' + pt(w[0][1]) + '</span></li>' }); h += '</ol>' }
    $('dcRes').innerHTML = h; $('dcNextLv').hidden = lv === LV.length - 1;
  }
  $('dcAgain').onclick = dictSetup;
  $('dcNextLv').onclick = function () { lv++; show() };
  /* 공책에 쓰기: 선생님이 차례로 불러 주고 마지막에 정답 공개 */
  function nShow() {
    $('ntNo').textContent = (k2 + 1) + '번'; $('ntCnt').textContent = (k2 + 1) + ' / 10';
    $('ntPrev').disabled = k2 === 0; $('ntNext').innerHTML = k2 === 9 ? '정답 보기' : '이어서{i:next}';
    
    var it = items[k2], pk = LV[lv].kind === PK; $('ntHint').hidden = !pk; if (pk) $('ntHint').innerHTML = '문장 부호를 넣어 공책에 써요<b>' + esc(strip(it[0])) + '</b>';
    $('ntSay').dataset.say = rd(it); $('ntSlow').dataset.say = rd(it);
    setTimeout(function () { say(rd(it)) }, 250);
  }
  $('ntPrev').onclick = function () { if (k2 > 0) { k2--; nShow() } };
  $('ntNext').onclick = function () {
    if (k2 < 9) { k2++; nShow(); return }
    $('dcOne').hidden = true; var h = '<ol class="dt-two' + (/문장/.test(LV[lv].kind) ? ' long' : '') + '">';
    items.forEach(function (it, i) { h += '<li><span class="no">' + (i + 1) + '</span><div class="tx"><p class="w">' + esc(it[0]) + '</p><p class="pt">' + pt(it[1]) + '</p></div><span class="sb">' + sayB(it) + '</span></li>' });
    $('ntAns').innerHTML = h + '</ol><div class="dt-foot"><button type="button" class="bk-btn q" id="ntAgain">{i:reset}처음부터</button></div>'; $('ntAns').hidden = false;
    $('ntAgain').onclick = dictSetup;
  };

  /* ── ✅ 맞춤법 고르기 ── */
  function pick() {
    var h = '', its = LV[lv].items, sc = 0, n = 0;
    its.forEach(function (it, i) {
      if (!it[2]) return; n++;
      var sw = (i * 7 + lv * 3 + D.g) % 2, o = sw ? [it[2], it[0]] : [it[0], it[2]];
      h += '<li data-i="' + i + '"><span class="no">' + n + '</span><div class="tx"><div class="op">' + o.map(function (x) { return '<button type="button" class="dt-op" data-ok="' + (x === it[0] ? 1 : 0) + '">' + esc(x) + '</button>' }).join('') + '</div><p class="pt" hidden>' + pt(it[1]) + '</p></div></li>';
    });
    $('pkList').innerHTML = h; $('pkList').style.gridTemplateRows = 'repeat(' + Math.ceil(n / 2) + ',auto)'; $('pkScore').textContent = '두 가지 중에서 바르게 쓴 것을 골라요.';
    $('pkList').onclick = function (e) {
      var b = e.target.closest('.dt-op'); if (!b) return; var li = b.closest('li'); if (li.dataset.done) return;
      li.dataset.done = 1; var good = b.dataset.ok === '1'; if (good) sc++;
      li.querySelectorAll('.dt-op').forEach(function (x) { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); else if (x === b) x.classList.add('wrong') });
       li.querySelector('.pt').hidden = false;
      var done = $('pkList').querySelectorAll('li[data-done]').length;
      $('pkScore').textContent = done + '/' + n + '개 풀었고 ' + sc + '개 맞혔어요.' + (done === n && sc === n ? ' 모두 맞혔어요!' : '');
    };
  }
  $('pkAgain').onclick = pick;

  /* ── 🖨️ 인쇄 ── */
  function out(h) { $('dtOut').innerHTML = h; setTimeout(function () { window.print() }, 350) }
  var paper = D.g <= 2 ? 'cell' : 'line';
  function printSetup() {
    document.querySelectorAll('#prPaper [data-p]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.p === paper ? 'true' : 'false') });
    $('prView').innerHTML = sheet(lv, 'test');
  }
  $('prPaper').onclick = function (e) { var b = e.target.closest('[data-p]'); if (b) { paper = b.dataset.p; printSetup() } };
  function cells(n) { var h = ''; for (var i = 0; i < n; i++) h += '<i></i>'; return '<span class="cells" style="--cs:' + Math.min(14, Math.floor(1800 / n) / 10) + 'mm">' + h + '</span>' }
  function sheet(i, kind) {
    var L = LV[i], max = 0; L.items.forEach(function (x) { max = Math.max(max, x[0].length) });
    var per = L.kind === '낱말' ? 10 : 14, rows = Math.ceil((max + 1) / per), pk = L.kind === PK, two = L.kind === '문장' && max > 24;
    // 시험지가 한 장에 넉넉히 들어가지 않으면(문제 하나 높이를 mm로 어림) 5개씩 두 장으로 나눔 — 장마다 꽉 채워 씀
    var one = pk ? 26 : paper === 'cell' ? rows * Math.min(14, Math.floor(1800 / per) / 10) + 7 : (two ? 30 : 18);
    var parts = kind === 'test' && one * 10 > 228 ? [L.items.slice(0, 5), L.items.slice(5)] : [L.items];
    return parts.map(function (items, pi) {
      var h = '<div class="dt-sheet"><div class="sh-hd"><div><b>' + esc(D.name) + ' 받아쓰기 ' + L.no + '단계' + (parts.length > 1 ? ' (' + (pi + 1) + '/' + parts.length + ')' : '') + '</b><span>' + L.kind + ' 10개' + (kind === 'key' ? ' · 정답' : '') + '</span></div>' +
        (kind === 'key' || pi ? '' : '<div class="sh-nm">이름: <i></i> 점수: <i class="s"></i> / 100</div>') + '</div><ol class="sh-list ' + kind + (kind === 'test' ? ' ' + paper : '') + '" start="' + (pi * 5 + 1) + '">';
      items.forEach(function (it) {
        if (pk && kind !== 'key') h += '<li><span class="sh-q">' + esc(strip(it[0])) + '</span><span class="dt-ln"></span></li>';
        else if (kind === 'key') h += '<li><b>' + esc(it[0]) + '</b><small>' + pt(it[1]) + '</small></li>';
        else if (paper === 'cell') { h += '<li>'; for (var r = 0; r < rows; r++) h += cells(per); h += '</li>' }
        else h += '<li><span class="dt-ln"></span>' + (two ? '<span class="dt-ln"></span>' : '') + '</li>';
      });
      return h + '</ol><p class="sh-ft">받아쓰기·맞춤법 · 초등교사 홍지희</p></div>';
    }).join('');
  }
  function home() {   // 가정 학습용 급수표: 15급 전체
    var rg = KIND.map(function (k) { var a = LV.filter(function (L) { return L.kind === k }); return a[0].no + '~' + a[a.length - 1].no + '단계 ' + k }).join(' · ');
    var h = '<div class="dt-sheet home"><div class="sh-hd"><div><b>' + esc(D.name) + ' 받아쓰기 단계표</b><span>집에서 미리 읽고 써 보세요 · ' + rg + '</span></div></div><div class="hm-grid">';
    LV.forEach(function (L) { h += '<section><h4>' + L.no + '단계 <small>' + L.kind + '</small></h4><ol>'; L.items.forEach(function (it) { h += '<li>' + esc(it[0]) + '</li>' }); h += '</ol></section>' });
    return h + '</div><p class="sh-ft">받아쓰기·맞춤법 · 초등교사 홍지희</p></div>';
  }
  $('prTest').onclick = function () { out(sheet(lv, 'test')) };
  $('prKey').onclick = function () { out(sheet(lv, 'key')) };
  $('prBoth').onclick = function () { out(sheet(lv, 'test') + sheet(lv, 'key')) };
  $('prAll').onclick = function () { var h = ''; for (var i = 0; i < LV.length; i++) h += sheet(i, 'test'); out(h) };
  $('prAllKey').onclick = function () { var h = ''; for (var i = 0; i < LV.length; i++) h += sheet(i, 'key'); out(h) };
  $('prHome').onclick = function () { out(home()) };

  $('dtRate').onchange = function () { rate = +this.value };
  var m = /^#(\d+)(?:-(\w+))?$/.exec(location.hash);
  if (m && +m[1] >= 1 && +m[1] <= LV.length) { lv = +m[1] - 1; if (m[2] && /^(dict|pick|print)$/.test(m[2])) tab = m[2] }
  show();
})();
