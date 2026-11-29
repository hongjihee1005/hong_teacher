/* 기초 학습 › 타자 연습 화면 (2026-11-29)
   ko.html(한글) · en.html(영어): ⌨️ 자리 익히기 · 🔤 낱말 · 📝 짧은 글 · 📄 긴 글 · 🏆 내 기록
   game.html: 떨어지는 낱말 게임(한글·영어, 쉬움·보통·어려움)
   글자판은 기기 입력기(한/영 상태)와 상관없이 누른 '자리'(e.code)로 읽고, 한글은 hangul.js(HG)로 직접 조합합니다.
   그래서 한/영 키를 누르지 않아도 한글 쪽에서는 한글, 영어 쪽에서는 영어가 쳐집니다.
   기록은 그 기기 localStorage('hj-typing-v1')에만. */
(function () {
  'use strict';
  var W = window.TY, $ = function (id) { return document.getElementById(id) };
  var KEY = 'hj-typing-v1', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  var KO = W.lang === 'ko' || W.page === 'game';

  /* ── 글자판 자리 ── e.code → [보통, 윗쇠] */
  var EN = { Backquote: '`~', Digit1: '1!', Digit2: '2@', Digit3: '3#', Digit4: '4$', Digit5: '5%', Digit6: '6^', Digit7: '7&', Digit8: '8*', Digit9: '9(', Digit0: '0)', Minus: '-_', Equal: '=+',
    KeyQ: 'qQ', KeyW: 'wW', KeyE: 'eE', KeyR: 'rR', KeyT: 'tT', KeyY: 'yY', KeyU: 'uU', KeyI: 'iI', KeyO: 'oO', KeyP: 'pP', BracketLeft: '[{', BracketRight: ']}', Backslash: '\\|',
    KeyA: 'aA', KeyS: 'sS', KeyD: 'dD', KeyF: 'fF', KeyG: 'gG', KeyH: 'hH', KeyJ: 'jJ', KeyK: 'kK', KeyL: 'lL', Semicolon: ';:', Quote: '\'"',
    KeyZ: 'zZ', KeyX: 'xX', KeyC: 'cC', KeyV: 'vV', KeyB: 'bB', KeyN: 'nN', KeyM: 'mM', Comma: ',<', Period: '.>', Slash: '/?' };
  var KJ = { KeyQ: 'ㅂㅃ', KeyW: 'ㅈㅉ', KeyE: 'ㄷㄸ', KeyR: 'ㄱㄲ', KeyT: 'ㅅㅆ', KeyY: 'ㅛㅛ', KeyU: 'ㅕㅕ', KeyI: 'ㅑㅑ', KeyO: 'ㅐㅒ', KeyP: 'ㅔㅖ',
    KeyA: 'ㅁㅁ', KeyS: 'ㄴㄴ', KeyD: 'ㅇㅇ', KeyF: 'ㄹㄹ', KeyG: 'ㅎㅎ', KeyH: 'ㅗㅗ', KeyJ: 'ㅓㅓ', KeyK: 'ㅏㅏ', KeyL: 'ㅣㅣ',
    KeyZ: 'ㅋㅋ', KeyX: 'ㅌㅌ', KeyC: 'ㅊㅊ', KeyV: 'ㅍㅍ', KeyB: 'ㅠㅠ', KeyN: 'ㅜㅜ', KeyM: 'ㅡㅡ' };
  var FING = {};   // 손가락: L5 L4 L3 L2 · R2 R3 R4 R5 · T(엄지)
  [['L5', 'Backquote Digit1 KeyQ KeyA KeyZ Tab CapsLock ShiftLeft'], ['L4', 'Digit2 KeyW KeyS KeyX'], ['L3', 'Digit3 KeyE KeyD KeyC'], ['L2', 'Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB'],
   ['R2', 'Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM'], ['R3', 'Digit8 KeyI KeyK Comma'], ['R4', 'Digit9 KeyO KeyL Period'], ['R5', 'Digit0 Minus Equal KeyP BracketLeft BracketRight Backslash Semicolon Quote Slash Enter ShiftRight Backspace'], ['T', 'Space']]
    .forEach(function (r) { r[1].split(' ').forEach(function (c) { FING[c] = r[0] }) });
  var FNAME = { L5: '왼손 새끼손가락', L4: '왼손 약손가락', L3: '왼손 가운뎃손가락', L2: '왼손 집게손가락', R2: '오른손 집게손가락', R3: '오른손 가운뎃손가락', R4: '오른손 약손가락', R5: '오른손 새끼손가락', T: '엄지손가락' };
  function mapFor(ko) { var m = {}; for (var c in EN) m[c] = ko && KJ[c] ? KJ[c] : EN[c]; return m }
  var MAP = mapFor(KO);
  var WHERE = {};   // 글자 → {code, shift}
  function where(map) { var w = {}; for (var c in map) { var p = map[c]; if (!(p[0] in w)) w[p[0]] = { code: c, shift: false }; if (p[1] !== p[0] && !(p[1] in w)) w[p[1]] = { code: c, shift: true } } w[' '] = { code: 'Space', shift: false }; return w }
  WHERE = where(MAP);

  /* 누른 자리 → 글자 (한글 쪽은 영문 자리도 한글 자모로) */
  function charOf(e, ko) {
    if (e.code === 'Space') return ' ';
    var m = ko ? MAP : mapFor(false), p = m[e.code]; if (!p) return null;
    var sh = e.shiftKey;
    if (!ko && /^Key/.test(e.code) && e.getModifierState && e.getModifierState('CapsLock')) sh = !sh;
    return sh ? p[1] : p[0];
  }

  /* ── 화면 글자판 ── */
  var ROWS = [['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
    ['Tab', 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
    ['CapsLock', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Enter'],
    ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'], ['Space']];
  var WIDE = { Backspace: 2, Tab: 1.5, Backslash: 1.5, CapsLock: 1.8, Enter: 2.2, ShiftLeft: 2.4, ShiftRight: 2.6, Space: 7 };
  var LAB = { Backspace: '⌫', Tab: 'Tab', CapsLock: 'Caps', Enter: 'Enter', ShiftLeft: 'Shift', ShiftRight: 'Shift', Space: '띄어쓰기' };
  function kbHTML(ko) {
    var m = mapFor(ko), en = mapFor(false), h = '';
    ROWS.forEach(function (r, ri) {
      h += '<div class="ty-kr">';
      r.forEach(function (c) {
        var p = m[c], lab = LAB[c] || '', sub = '';
        if (p) { lab = ko && KJ[c] ? p[0] : (/^Key/.test(c) ? p[1] : p[0]); sub = ko && KJ[c] ? (p[1] !== p[0] ? p[1] : '') + '<s>' + en[c][1] + '</s>' : (/^Key/.test(c) ? '' : p[1]) }
        h += '<span class="ty-k f-' + (FING[c] || 'X') + (c === 'KeyF' || c === 'KeyJ' ? ' bump' : '') + '" data-c="' + c + '" style="--w:' + (WIDE[c] || 1) + '"><b>' + esc(lab) + '</b>' + (sub ? '<i>' + sub + '</i>' : '') + '</span>';
      });
      h += '</div>';
    });
    return h;
  }
  var kbEl = $('tyKb');
  if (kbEl) kbEl.innerHTML = kbHTML(KO && W.page !== 'game' ? true : KO);
  function mark(ch, kind) {   // kind: 'next' | 'bs' | 'enter' | null
    if (!kbEl) return;
    kbEl.querySelectorAll('.on,.onS').forEach(function (x) { x.classList.remove('on', 'onS') });
    var hint = '';
    if (kind === 'bs') { on('Backspace'); hint = '틀렸어요. <b>⌫ 지우기</b>(오른손 새끼손가락)로 지워요.' }
    else if (kind === 'enter') { on('Enter'); hint = '<b>Enter</b>(오른손 새끼손가락)를 눌러 다음 줄로 가요.' }
    else if (ch != null && WHERE[ch]) {
      var w = WHERE[ch]; on(w.code);
      hint = (ch === ' ' ? '<b>띄어쓰기</b>' : '<b>' + esc(ch) + '</b>') + ' — ' + FNAME[FING[w.code]];
      if (w.shift) { var sh = FING[w.code][0] === 'L' ? 'ShiftRight' : 'ShiftLeft'; on(sh, 1); hint += ' + <b>Shift</b>(' + (sh === 'ShiftLeft' ? '왼손' : '오른손') + ' 새끼손가락)' }
    }
    var hEl = $('tyHint'); if (hEl) hEl.innerHTML = hint || '&nbsp;';
    function on(c, s) { var k = kbEl.querySelector('[data-c="' + c + '"]'); if (k) k.classList.add(s ? 'onS' : 'on') }
  }
  function flash(code) { if (!kbEl) return; var k = kbEl.querySelector('[data-c="' + code + '"]'); if (k) { k.classList.remove('hit'); void k.offsetWidth; k.classList.add('hit') } }

  /* ── 한 줄 비교 ── */
  function keysOf(s) { return KO ? HG.decompose(s) : s.split('') }
  function textOf(k) { return KO ? HG.compose(k) : k.join('') }
  function isPre(k, T) { for (var i = 0; i < k.length; i++) if (k[i] !== T[i]) return false; return k.length <= T.length }

  /* 기록 */
  function rec(id) { return (st[W.lang] = st[W.lang] || {})[id] || null }
  function putRec(id, r) {
    var o = (st[W.lang] = st[W.lang] || {}), b = o[id];
    var better = !b || r.cpm > b.cpm || (r.cpm === b.cpm && r.acc > b.acc);
    if (better) o[id] = { cpm: r.cpm, acc: r.acc, d: new Date().toISOString().slice(0, 10) };
    (st.n = st.n || {})[W.lang] = ((st.n || {})[W.lang] || 0) + 1;
    save(); return better;
  }

  if (W.page === 'game') return game();

  /* ── 연습 화면 ── */
  var TABS = W.tabs, tab = 'keys', lv = 0, S = null;
  function sets() { return W.sets[tab] || [] }
  function render() {
    document.querySelectorAll('#tyTabs [data-t]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.t === tab ? 'true' : 'false') });
    var isRec = tab === 'rec';
    $('tyLv').hidden = isRec; $('tyStage').hidden = isRec; $('tyRec').hidden = !isRec; $('tyResult').hidden = true;
    if (isRec) { records(); history.replaceState(null, '', '#rec'); return }
    var L = sets(); if (lv >= L.length) lv = 0;
    var h = '', gp = null;
    L.forEach(function (s, i) {
      if (s.grp && s.grp !== gp) { h += (gp ? '</span>' : '') + '<span class="ty-g"><span class="ty-lk">' + esc(s.grp) + '</span>'; gp = s.grp }
      var r = rec(tab + ':' + s.id);
      h += '<button type="button" data-l="' + i + '" aria-pressed="' + (i === lv ? 'true' : 'false') + '"' + (r ? ' class="done"' : '') + '><b>' + esc(s.name) + '</b>' + (s.sub ? '<small>' + esc(s.sub) + '</small>' : '') + (r ? '<i>' + r.cpm + '타</i>' : '') + '</button>';
    });
    if (gp) h += '</span>';
    $('tyLv').innerHTML = h;
    history.replaceState(null, '', '#' + tab + '-' + (lv + 1));
    start();
  }
  $('tyTabs').onclick = function (e) { var b = e.target.closest('[data-t]'); if (b) { tab = b.dataset.t; lv = 0; render(); blur() } };
  $('tyLv').onclick = function (e) { var b = e.target.closest('[data-l]'); if (b) { lv = +b.dataset.l; render(); blur() } };
  function blur() { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur() }

  function start() {
    var set = sets()[lv];
    var lines;
    if (tab === 'keys') lines = drill(set);
    else if (tab === 'long') lines = set.lines.slice();
    else lines = shuffle(set.items).slice(0, tab === 'words' ? 20 : 10);
    S = { set: set, lines: lines, i: 0, k: [], T: tab === 'keys' ? null : keysOf(lines[0]), total: 0, err: 0, good: 0, t0: 0, tl: 0, used: 0, done: false, wrongLines: [] };
    $('tyResult').hidden = true; $('tyStage').classList.remove('ended');
    draw(); stat();
  }
  /* 자리 익히기: 새로 배우는 자리 60%, 앞에서 배운 자리 40% · 같은 글자 세 번 이어 나오지 않게 */
  function drill(set) {
    var nw = set.keys.split(''), old = (set.old || '').split('').filter(Boolean), out = [];
    while (out.length < 40) {
      var pool = old.length && Math.random() < .4 ? old : nw, ch = pool[Math.floor(Math.random() * pool.length)];
      if (out.length >= 2 && out[out.length - 1] === ch && out[out.length - 2] === ch) continue;
      out.push(ch);
    }
    return out;
  }

  function draw() {
    var b = $('tyBoard');
    if (tab === 'keys') {
      var h = '<div class="ty-drill">';
      for (var j = Math.max(0, S.i - 2); j < Math.min(S.lines.length, S.i + 10); j++) h += '<span class="' + (j < S.i ? 'past' : j === S.i ? 'now' : '') + '">' + esc(S.lines[j] === ' ' ? '␣' : S.lines[j]) + '</span>';
      b.innerHTML = h + '</div>';
      mark(S.lines[S.i], null); return;
    }
    var tg = S.lines[S.i], typed = textOf(S.k), pre = isPre(S.k, S.T), h2 = '';
    for (var i = 0; i < tg.length; i++) {
      var cl = '';
      if (i < typed.length) cl = pre && i === typed.length - 1 && S.k.length < S.T.length ? 'cur' : typed[i] === tg[i] ? 'ok' : 'no';
      else if (i === typed.length) cl = 'nx';
      h2 += '<span class="' + cl + (tg[i] === ' ' ? ' sp' : '') + '">' + esc(tg[i]) + '</span>';
    }
    var more = typed.length > tg.length ? '<span class="no">' + esc(typed.slice(tg.length)) + '</span>' : '';
    var nextLines = '';
    for (var n = S.i + 1; n < Math.min(S.lines.length, S.i + (tab === 'long' ? 3 : 2)); n++) nextLines += '<p class="ty-nx">' + esc(S.lines[n]) + '</p>';
    b.innerHTML = '<p class="ty-tg' + (tab === 'words' ? ' big' : '') + '">' + h2 + more + '</p><p class="ty-in' + (tab === 'words' ? ' big' : '') + '">' + esc(typed) + '<span class="caret"></span></p>' + nextLines;
    if (!pre) mark(null, 'bs');
    else if (S.k.length >= S.T.length) mark(null, 'enter');
    else mark(S.T[S.k.length], null);
  }
  function mins() { return (S.used + (S.t0 ? Date.now() - S.t0 : 0)) / 60000 }
  function stat() {
    var m = mins(), cpm = m > 0.004 ? Math.round(S.good / m) : 0, acc = S.total ? Math.round((S.total - S.err) / S.total * 100) : 100;
    $('tyCpm').textContent = cpm; $('tyAcc').textContent = acc + '%';
    $('tyProg').textContent = Math.min(S.i + (S.done ? 0 : 1), S.lines.length) + ' / ' + S.lines.length;
    var sec = Math.round(m * 60); $('tyTime').textContent = Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2);
    return { cpm: cpm, acc: acc };
  }
  setInterval(function () { if (S && S.t0 && !S.done) stat() }, 500);

  function input(e) {
    if (!S || S.done || tab === 'rec') return;
    var c = e.code;
    if (c === 'Backspace') { e.preventDefault(); if (tab !== 'keys' && S.k.length) { S.k.pop(); draw() } return }
    if (c === 'Enter' || c === 'NumpadEnter') { e.preventDefault(); if (tab !== 'keys') submit(); return }
    var ch = charOf(e, KO); if (ch == null) return;
    e.preventDefault(); flash(c);
    if (!S.t0) S.t0 = Date.now();
    if (tab === 'keys') {
      S.total++;
      if (ch === S.lines[S.i]) { S.good++; S.i++; if (S.i >= S.lines.length) return finish(); }
      else { S.err++; var b = $('tyBoard'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake') }
      draw(); stat(); return;
    }
    if (ch === ' ' && !S.k.length) return;                     // 줄 처음 띄어쓰기는 무시
    if (ch === ' ' && tab === 'words') return submit();         // 낱말은 띄어쓰기로도 넘어감
    var pre = isPre(S.k, S.T);
    S.total++;
    if (pre && S.k.length < S.T.length && ch === S.T[S.k.length]) S.good++; else if (pre) S.err++;
    S.k.push(ch);
    if (isPre(S.k, S.T) && S.k.length === S.T.length && textOf(S.k) === S.lines[S.i]) { draw(); return setTimeout(next, 140) }
    draw(); stat();
  }
  function submit() { if (!S.k.length) return; var tg = S.lines[S.i], ty = textOf(S.k); if (ty !== tg) S.wrongLines.push([tg, ty]); next() }
  function next() {
    if (!S || S.done) return;
    S.i++; S.k = [];
    if (S.i >= S.lines.length) return finish();
    S.T = keysOf(S.lines[S.i]); draw(); stat();
  }
  function finish() {
    S.used += S.t0 ? Date.now() - S.t0 : 0; S.t0 = 0; var r = stat(); S.done = true;
    var best = putRec(tab + ':' + S.set.id, r), sec = Math.round(S.used / 1000);
    var msg = r.acc >= 95 ? '🌟 아주 정확해요!' : r.acc >= 85 ? '👍 잘했어요!' : '💪 천천히, 정확하게 다시 해 봐요.';
    var h = '<p class="ty-big">' + msg + '</p><div class="ty-sum"><div><b>' + r.cpm + '</b><span>타수(1분에 누른 글자판)</span></div><div><b>' + r.acc + '%</b><span>정확도</span></div><div><b>' + Math.floor(sec / 60) + '분 ' + sec % 60 + '초</b><span>걸린 시간</span></div>' + (W.lang === 'en' ? '<div><b>' + Math.round(r.cpm / 5) + '</b><span>WPM(1분에 친 낱말)</span></div>' : '') + '</div>' +
      (best ? '<p class="ty-best">🏆 이 단계 내 최고 기록이에요!</p>' : '<p class="ty-note">이 단계 최고 기록: ' + rec(tab + ':' + S.set.id).cpm + '타 · ' + rec(tab + ':' + S.set.id).acc + '%</p>');
    if (S.wrongLines.length) h += '<details class="ty-wrong"><summary>다르게 친 줄 ' + S.wrongLines.length + '개 보기</summary>' + S.wrongLines.map(function (x) { return '<p><b>' + esc(x[0]) + '</b><br>→ ' + esc(x[1]) + '</p>' }).join('') + '</details>';
    $('tyResBody').innerHTML = h; $('tyResult').hidden = false; $('tyStage').classList.add('ended');
    $('tyNext').hidden = lv >= sets().length - 1; mark(null, null); render0();
    $('tyResult').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function render0() { var b = $('tyLv').querySelector('[data-l="' + lv + '"]'); if (b) { var r = rec(tab + ':' + S.set.id); b.classList.add('done'); var i = b.querySelector('i') || b.appendChild(document.createElement('i')); i.textContent = r.cpm + '타' } }
  $('tyAgain').onclick = function () { start(); blur() };
  $('tyAgain2').onclick = function () { start(); blur() };
  $('tyNext').onclick = function () { lv++; render(); blur(); scrollTo(0, 0) };
  $('tyKbT').onclick = function () { var on = document.documentElement.classList.toggle('ty-nokb'); this.setAttribute('aria-pressed', on ? 'false' : 'true'); try { localStorage.setItem(KEY + '-nokb', on ? '1' : '') } catch (e) {} blur() };
  try { if (localStorage.getItem(KEY + '-nokb')) { document.documentElement.classList.add('ty-nokb'); $('tyKbT').setAttribute('aria-pressed', 'false') } } catch (e) {}

  function records() {
    var h = '';
    TABS.forEach(function (t) {
      if (!W.sets[t[0]]) return;
      h += '<h3>' + esc(t[1]) + '</h3><table class="ty-rt"><tr><th>단계</th><th>최고 타수</th><th>정확도</th><th>날짜</th></tr>';
      W.sets[t[0]].forEach(function (s) { var r = rec(t[0] + ':' + s.id); h += '<tr><td>' + esc(s.grp && s.name.indexOf(s.grp) ? s.grp + ' ' + s.name : s.name) + (s.sub ? ' <small>' + esc(s.sub) + '</small>' : '') + '</td><td>' + (r ? r.cpm + '타' : '-') + '</td><td>' + (r ? r.acc + '%' : '-') + '</td><td>' + (r ? r.d : '') + '</td></tr>' });
      h += '</table>';
    });
    var g = (st.game || {});
    h += '<p class="ty-note">타자 게임 최고 점수는 게임 화면에서 볼 수 있어요. 기록은 이 기기에만 저장돼요.</p><button type="button" class="ty-b" id="tyClr">🗑️ ' + (W.lang === 'ko' ? '한글' : '영어') + ' 기록 지우기</button>';
    $('tyRecBody').innerHTML = h;
    $('tyClr').onclick = function () { if (confirm('이 기기에 저장된 ' + (W.lang === 'ko' ? '한글' : '영어') + ' 타자 기록을 모두 지울까요?')) { delete st[W.lang]; save(); records() } };
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
    input(e);
  });
  touchNote();
  var m = /^#(keys|words|short|long|rec)(?:-(\d+))?$/.exec(location.hash);
  if (m) { tab = m[1]; lv = Math.max(0, (+m[2] || 1) - 1) }
  render();
  var hh = location.hostname; if (location.protocol === 'file:' || /github\.io$/.test(hh) || hh === 'localhost' || hh === '127.0.0.1') document.querySelectorAll('.tolist').forEach(function (e) { e.classList.add('on') });

  function touchNote() { var t = $('tyTouch'); if (t && window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches) t.hidden = false }

  /* ── 떨어지는 낱말 게임 ── */
  function game() {
    var G = null, lang = 'ko', lvl = 0, box = $('gmBox'), raf = 0;
    var LV = [{ n: '쉬움', sp: 34, gap: 2600 }, { n: '보통', sp: 44, gap: 2200 }, { n: '어려움', sp: 54, gap: 1900 }];
    function pool() { return W.pools[lang][lvl] }
    function best() { return ((st.game || {})[lang + lvl]) || 0 }
    function setup() {
      document.querySelectorAll('#gmLang [data-g]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === lang ? 'true' : 'false') });
      document.querySelectorAll('#gmLv [data-v]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.v === lvl ? 'true' : 'false') });
      $('gmBest').textContent = best(); KO = lang === 'ko'; MAP = mapFor(KO); WHERE = where(MAP);
      if (kbEl) kbEl.innerHTML = kbHTML(KO);
      $('gmPool').textContent = W.poolNames[lang][lvl];
    }
    $('gmLang').onclick = function (e) { var b = e.target.closest('[data-g]'); if (b && !(G && G.run)) { lang = b.dataset.g; setup() } blur() };
    $('gmLv').onclick = function (e) { var b = e.target.closest('[data-v]'); if (b && !(G && G.run)) { lvl = +b.dataset.v; setup() } blur() };
    $('gmStart').onclick = function () { begin(); blur() };
    function begin() {
      cancelAnimationFrame(raf); box.querySelectorAll('.gw').forEach(function (x) { x.remove() });
      G = { run: true, pause: false, words: [], k: [], score: 0, life: 5, hit: 0, level: 1, sp: LV[lvl].sp, gap: LV[lvl].gap, last: 0, t: performance.now(), bag: [] };
      $('gmOver').hidden = true; $('gmStart').textContent = '🔄 처음부터'; hud(); typed(); raf = requestAnimationFrame(tick);
    }
    function word() { if (!G.bag.length) G.bag = shuffle(pool()); return G.bag.pop() }
    function spawn() {
      var w = word(), el = document.createElement('span'); el.className = 'gw'; el.textContent = w; box.appendChild(el);
      var bw = box.clientWidth, ew = el.offsetWidth, x = Math.random() * Math.max(10, bw - ew - 16) + 8;
      for (var tries = 0; tries < 6 && G.words.some(function (o) { return o.y < 60 && Math.abs(o.x - x) < Math.max(ew, o.el.offsetWidth) }); tries++) x = Math.random() * Math.max(10, bw - ew - 16) + 8;
      el.style.left = x + 'px'; G.words.push({ w: w, el: el, x: x, y: -30 });
    }
    function tick(now) {
      if (!G || !G.run) return;
      var dt = Math.min(.05, (now - G.t) / 1000); G.t = now;
      if (!G.pause) {
        G.last += dt * 1000;
        if (G.last >= G.gap || !G.words.length) { G.last = 0; spawn() }
        var H = box.clientHeight - 6;
        G.words.slice().forEach(function (o) {
          o.y += G.sp * dt; o.el.style.transform = 'translateY(' + o.y + 'px)';
          if (o.y + o.el.offsetHeight >= H) { miss(o) }
        });
      }
      if (G.run) raf = requestAnimationFrame(tick);
    }
    function miss(o) {
      o.el.classList.add('gone'); setTimeout(function () { o.el.remove() }, 300); G.words.splice(G.words.indexOf(o), 1);
      G.life--; hud(); box.classList.remove('hurt'); void box.offsetWidth; box.classList.add('hurt');
      if (G.life <= 0) over();
    }
    function hit(o) {
      o.el.classList.add('pop'); setTimeout(function () { o.el.remove() }, 350); G.words.splice(G.words.indexOf(o), 1);
      G.score += keysOf(o.w).length * 10 * G.level; G.hit++;
      if (G.hit % 10 === 0) { G.level++; G.sp *= 1.12; G.gap = Math.max(900, G.gap * .9); $('gmMsg').textContent = '⬆️ ' + G.level + '단계!' ; setTimeout(function () { $('gmMsg').textContent = '' }, 1200) }
      hud();
    }
    function over() {
      G.run = false; cancelAnimationFrame(raf);
      var b = best(), nb = G.score > b; if (nb) { (st.game = st.game || {})[lang + lvl] = G.score; save() }
      $('gmOverBody').innerHTML = '<p class="ty-big">게임 끝!</p><div class="ty-sum"><div><b>' + G.score + '</b><span>점수</span></div><div><b>' + G.hit + '</b><span>맞힌 낱말</span></div><div><b>' + G.level + '</b><span>올라간 단계</span></div></div>' + (nb ? '<p class="ty-best">🏆 새 최고 점수!</p>' : '<p class="ty-note">최고 점수: ' + b + '</p>');
      $('gmOver').hidden = false; $('gmBest').textContent = best(); $('gmStart').textContent = '▶ 다시 시작';
    }
    function hud() { $('gmScore').textContent = G.score; $('gmLife').textContent = '❤'.repeat(Math.max(0, G.life)) + '♡'.repeat(5 - Math.max(0, G.life)); $('gmLevel').textContent = G.level }
    function typed() {
      var t = textOf(G.k); $('gmIn').innerHTML = esc(t) + '<span class="caret"></span>';
      var cand = G.words.filter(function (o) { return o.w.indexOf(t) === 0 && t });
      G.words.forEach(function (o) { o.el.classList.toggle('aim', cand.indexOf(o) >= 0) });
      var tgt = cand[0]; if (tgt) { var T = keysOf(tgt.w); mark(isPre(G.k, T) ? (G.k.length < T.length ? T[G.k.length] : null) : null, isPre(G.k, T) ? (G.k.length >= T.length ? 'enter' : null) : 'bs') } else mark(null, G.k.length ? 'bs' : null);
    }
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      if (!G || !G.run) { if (e.code === 'Enter' && !e.target.closest('button')) { e.preventDefault(); begin() } return }
      if (e.code === 'Escape') { G.pause = !G.pause; $('gmMsg').textContent = G.pause ? '⏸ 잠깐 멈춤 (Esc를 누르면 계속)' : ''; return }
      if (G.pause) return;
      if (e.code === 'Backspace') { e.preventDefault(); G.k.pop(); typed(); return }
      if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') {
        e.preventDefault(); var t = textOf(G.k); if (!t) return;
        var o = G.words.filter(function (x) { return x.w === t }).sort(function (a, b) { return b.y - a.y })[0];
        if (o) hit(o); else { var I = $('gmIn'); I.classList.remove('shake'); void I.offsetWidth; I.classList.add('shake') }
        G.k = []; typed(); return;
      }
      var ch = charOf(e, KO); if (ch == null) return; e.preventDefault(); flash(e.code); G.k.push(ch); typed();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden && G && G.run && !G.pause) { G.pause = true; $('gmMsg').textContent = '⏸ 잠깐 멈춤 (Esc를 누르면 계속)' } });
    touchNote(); setup();
    var hh = location.hostname; if (location.protocol === 'file:' || /github\.io$/.test(hh) || hh === 'localhost' || hh === '127.0.0.1') document.querySelectorAll('.tolist').forEach(function (e) { e.classList.add('on') });
  }
})();
