/* 교육 프로그램 › 타자 연습 화면 (2026-11-29, 2026-12-26 새로 짬)
   ko.html(한글) · en.html(영어): 단계 고르기(과목 × 학년 표에 내 기록이 함께) → 치기(맞게 친 만큼 친구가 달리고, 내 최고 기록이 그림자로 함께 달림) → 결과
   game.html: 낙하산 선물에 적힌 낱말 받기(한글·영어, 쉬움·보통·어려움)
   글자판은 기기 입력기(한/영 상태)와 상관없이 누른 '자리'(e.code)로 읽고, 한글은 hangul.js(HG)로 직접 조합합니다.
   기록은 그 기기 localStorage('hj-typing-v1')에만. 주소 #keys-3 · #words-3 · #short-2 · #long-1은 그 단계, #g3은 3학년으로 고르기, #words는 낱말 고르기. */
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
    ['ShiftLeft', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash', 'ShiftRight'], ['ControlLeft', 'MetaLeft', 'AltLeft', 'Space', 'AltRight', 'Lang2', 'ContextMenu', 'ControlRight']];   // 맨 아랫줄은 모양만(연습에는 띄어쓰기만 씀)
  var WIDE = { Backspace: 2, Tab: 1.5, Backslash: 1.5, CapsLock: 1.75, Enter: 2.25, ShiftLeft: 2.25, ShiftRight: 2.75, Space: 6.25, ControlLeft: 1.25, MetaLeft: 1.25, AltLeft: 1.25, AltRight: 1.25, Lang2: 1.25, ContextMenu: 1.25, ControlRight: 1.25 };
  var LAB = { Backspace: '지우기', Tab: 'Tab', CapsLock: 'Caps', Enter: 'Enter', ShiftLeft: 'Shift', ShiftRight: 'Shift', Space: '', ControlLeft: 'Ctrl', MetaLeft: '⊞', AltLeft: 'Alt', AltRight: '한/영', Lang2: '한자', ContextMenu: '≡', ControlRight: 'Ctrl' };
  var CAPC = { L5: '5', L4: '4', L3: '3', L2: 'l', R2: 'r', R3: '3', R4: '4', R5: '5', T: 't' };   // 키캡 그림(img/kb/<너비>_<색>.webp)
  function kbHTML(ko) {
    var m = mapFor(ko), en = mapFor(false), h = '';
    ROWS.forEach(function (r, ri) {
      h += '<div class="ty-kr">';
      r.forEach(function (c) {
        var p = m[c], lab = LAB[c] || '', sub = '';
        if (p) { lab = ko && KJ[c] ? p[0] : (/^Key/.test(c) ? p[1] : p[0]); sub = ko && KJ[c] ? (p[1] !== p[0] ? p[1] : '') + '<s>' + en[c][1] + '</s>' : (/^Key/.test(c) ? '' : p[1]) }
        var bp = c === 'KeyF' || c === 'KeyJ';
        h += '<span class="ty-k' + (p ? '' : ' fn') + '" data-c="' + c + '" style="--w:' + (WIDE[c] || 1) + ';--i:url(img/kb/' + (WIDE[c] || 1) + '_' + (CAPC[FING[c]] || 'x') + (bp ? '_b' : '') + '.webp)"><b>' + esc(lab) + '</b>' + (sub ? '<i>' + sub + '</i>' : '') + '</span>';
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
    var hint = ''; document.querySelectorAll('.hd i.on').forEach(function (x) { x.classList.remove('on') });
    function fing(f) { document.querySelectorAll('.hd i.f-' + f).forEach(function (x) { x.classList.add('on') }) }
    if (kind === 'bs') { on('Backspace'); hint = '틀렸어요. <b>지우기</b>를 눌러요. 오른손 새끼손가락'; fing('R5') }
    else if (kind === 'enter') { on('Enter'); hint = '<b>Enter</b>를 눌러 ' + (W.page === 'game' ? '선물을 받아요' : '다음 줄로 가요') + '. 오른손 새끼손가락'; fing('R5') }
    else if (ch != null && WHERE[ch]) {
      var w = WHERE[ch]; on(w.code);
      fing(FING[w.code]); hint = (ch === ' ' ? '<b>띄어쓰기</b>' : '<b>' + esc(ch) + '</b>') + ' ' + FNAME[FING[w.code]];
      if (w.shift) { var sh = FING[w.code][0] === 'L' ? 'ShiftRight' : 'ShiftLeft'; on(sh, 1); fing(FING[sh]); hint += '와 <b>Shift</b> ' + (sh === 'ShiftLeft' ? '왼손' : '오른손') + ' 새끼손가락' }
    }
    var hEl = $('tyHint'); if (hEl) hEl.innerHTML = hint || '&nbsp;';
    function on(c, s) { var k = kbEl.querySelector('[data-c="' + c + '"]'); if (k) k.classList.add(s ? 'onS' : 'on') }
  }
  function press(c) { var k = kbEl && kbEl.querySelector('[data-c="' + c + '"]'); if (k) k.classList.add('dn') }
  function flash(code) { press(code); return; if (!kbEl) return; var k = kbEl.querySelector('[data-c="' + code + '"]'); if (k) { k.classList.remove('hit'); void k.offsetWidth; k.classList.add('hit') } }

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

  /* 손 그림: 손가락마다 색 */
  document.querySelectorAll('.hd').forEach(function (h) { var L = h.dataset.h === 'l' ? ['L5', 'L4', 'L3', 'L2', 'T'] : ['T', 'R2', 'R3', 'R4', 'R5']; h.innerHTML = L.map(function (f) { return '<i class="f-' + f + '"></i>' }).join('') });
  function kbToggle() { var b = $('tyKbT'), H = document.documentElement; function set(off) { H.classList.toggle('ty-nokb', off); b.setAttribute('aria-pressed', off ? 'false' : 'true') } try { set(!!localStorage.getItem(KEY + '-nokb')) } catch (e) { set(false) } b.onclick = function () { var off = !H.classList.contains('ty-nokb'); set(off); try { localStorage.setItem(KEY + '-nokb', off ? '1' : '') } catch (e) {} blur() } }
  function blur() { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur() }
  document.addEventListener('keyup', function (e) { if (kbEl) kbEl.querySelectorAll('.dn').forEach(function (x) { x.classList.remove('dn') }) });
  window.addEventListener('blur', function () { if (kbEl) kbEl.querySelectorAll('.dn').forEach(function (x) { x.classList.remove('dn') }) });
  kbToggle();

  if (W.page === 'game') return game();

  /* ── 단계 고르기 ── */
  var B = document.body, tab = 'keys', lv = 0, S = null, gr = 0, NAME = { keys: '자리', words: '낱말', short: '짧은 글', long: '긴 글' };
  try { gr = +localStorage.getItem('hj-grade') || 0 } catch (e) {}
  function sets() { return W.sets[tab] || [] }
  function cell(t, i, lab, sub) { var x = W.sets[t][i], r = rec(t + ':' + x.id); return '<button type="button" data-go="' + t + '-' + i + '"' + (r ? ' class="done" title="정확도 ' + r.acc + '%, ' + r.d + '"' : '') + '>' + (lab ? '<b>' + esc(lab) + '</b>' : '') + (sub ? '<small>' + esc(sub) + '</small>' : '') + '<em>' + (r ? r.cpm + '타' : '') + '</em></button>' }
  function pick() {
    var L = W.sets[tab], h = '';
    document.querySelectorAll('#tyTabs [data-t]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.t === tab ? 'true' : 'false') });
    if (tab === 'keys') h = '<ol class="pk-k">' + L.map(function (x, i) { return '<li>' + cell(tab, i, x.sub, i === L.length - 1 ? (KO ? '배운 자리 모두' : 'a부터 z까지') : x.id === 'k8' && !KO ? 'A부터 Z까지' : x.keys.split('').join(' ')) + '</li>' }).join('') + '</ol>';
    else if (tab === 'long') h = '<ul class="pk-l">' + L.map(function (x, i) { return '<li>' + cell(tab, i, x.name, x.sub) + '</li>' }).join('') + '</ul>';
    else if (!KO) h = '<ol class="pk-k">' + L.map(function (x, i) { return '<li>' + cell(tab, i, x.name, x.sub) + '</li>' }).join('') + '</ol>';
    else {
      var G = []; L.forEach(function (x, i) { if (x.grp === '속담') return; var g = G.filter(function (y) { return y.n === x.grp })[0]; if (!g) G.push(g = { n: x.grp, c: {} }); g.c[+x.name[0]] = i });
      h = '<table class="pk-t"><thead><tr><th></th>' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<th' + (n === gr ? ' class="me"' : '') + '><button type="button" data-gr="' + n + '">' + n + '학년</button></th>' }).join('') + '</tr></thead><tbody>' + G.map(function (g) { return '<tr><th>' + g.n + '</th>' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<td' + (n === gr ? ' class="me"' : '') + '>' + (g.c[n] == null ? '' : cell(tab, g.c[n], '', '').replace('<button', '<button aria-label="' + g.n + ' ' + n + '학년"')) + '</td>' }).join('') + '</tr>' }).join('') + '</tbody></table>';
      if (tab === 'short') h += '<p class="pk-p">속담 ' + L.map(function (x, i) { return x.grp === '속담' ? cell(tab, i, x.name === '속담 1' ? '앞 75개' : '뒤 75개') : '' }).join('') + '</p>';
    }
    $('pkBody').innerHTML = h; $('pkSay').textContent = $('pkSay').dataset[tab]; $('pkBody').scrollLeft = 0;
  }
  function view(v) { B.dataset.v = v; if (v === 'pick') { S = null; pick(); history.replaceState(null, '', '#' + tab) } }
  function go(t, i) { tab = t; lv = Math.max(0, Math.min(i, W.sets[t].length - 1)); var x = sets()[lv]; view('play'); $('tyNow').textContent = NAME[tab] + ', ' + (tab === 'keys' ? x.sub : (x.grp && x.name.indexOf(x.grp) ? x.grp + ' ' : '') + x.name); history.replaceState(null, '', '#' + tab + '-' + (lv + 1)); start() }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go],[data-t],[data-gr],[data-a]'); if (!b) return;
    if (b.dataset.go) { var g = b.dataset.go.split('-'); go(g[0], +g[1]) }
    else if (b.dataset.t) { tab = b.dataset.t; pick(); history.replaceState(null, '', '#' + tab) }
    else if (b.dataset.gr) { gr = +b.dataset.gr; try { localStorage.setItem('hj-grade', gr) } catch (er) {} pick() }
    else if (b.dataset.a === 'pick') view('pick'); else if (b.dataset.a === 'again') { view('play'); start() } else if (b.dataset.a === 'next') go(tab, lv + 1);
    else if (b.dataset.a === 'clr') BK.ask('이 기기에 남은 ' + (KO ? '한글' : '영어') + ' 타자 기록을 모두 지울까요?', '지우기', function () { delete st[W.lang]; save(); pick() });
    else return; blur();
  });

  function start() {
    var set = sets()[lv];
    var lines;
    if (tab === 'keys') lines = drill(set);
    else if (tab === 'long') lines = set.lines.slice();
    else lines = shuffle(set.items).slice(0, tab === 'words' ? 20 : 10);
    S = { set: set, lines: lines, i: 0, k: [], T: tab === 'keys' ? null : keysOf(lines[0]), total: 0, err: 0, good: 0, t0: 0, tl: 0, used: 0, done: false, wrongLines: [], pre: 0 };
    S.sum = tab === 'keys' ? lines.length : lines.reduce(function (a, l) { return a + keysOf(l).length }, 0); var b = rec(tab + ':' + set.id); S.best = b ? b.cpm : 0;
    $('rnG').hidden = !S.best; $('rnS').textContent = S.best ? '흐린 친구는 내 최고 기록 ' + S.best + '타' : '친 만큼 달려요';
    draw(); stat(); run();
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
  /* 달리는 친구: 맞게 친 만큼 앞으로, 흐린 친구는 최고 기록 빠르기로 */
  var step = 0;
  function run(moved) {
    var n = S.pre; if (tab === 'keys') n = S.i; else if (S.T) for (var i = 0; i < S.k.length && S.k[i] === S.T[i]; i++) n++;
    if (moved) { step ^= 1; $('rnM').dataset.s = step }
    $('rnM').style.setProperty('--p', Math.min(1, n / S.sum)); $('rnB').style.setProperty('--p', Math.min(1, n / S.sum)); ghost();
  }
  function ghost() { if (!S || !S.best) return; var p = Math.min(1, mins() * S.best / S.sum), g = $('rnG'); g.style.setProperty('--p', p); g.dataset.s = S.t0 && p < 1 ? Math.floor(mins() * 60 * 4) % 2 : 0 }
  function mins() { return (S.used + (S.t0 ? Date.now() - S.t0 : 0)) / 60000 }
  function stat() {
    var m = mins(), cpm = m > 0.004 ? Math.round(S.good / m) : 0, acc = S.total ? Math.round((S.total - S.err) / S.total * 100) : 100;
    $('tyCpm').textContent = cpm; $('tyAcc').textContent = acc + '%';
    $('tyProg').textContent = Math.min(S.i + (S.done ? 0 : 1), S.lines.length) + ' / ' + S.lines.length;
    var sec = Math.round(m * 60); $('tyTime').textContent = Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2);
    return { cpm: cpm, acc: acc };
  }
  setInterval(function () { if (S && S.t0 && !S.done) { stat(); ghost() } }, 250);

  function input(e) {
    if (!S || S.done || B.dataset.v !== 'play') return;
    var c = e.code;
    if (c === 'Backspace') { e.preventDefault(); press(c); if (tab !== 'keys' && S.k.length) { S.k.pop(); draw(); run() } return }
    if (c === 'Enter' || c === 'NumpadEnter') { e.preventDefault(); if (tab !== 'keys') submit(); return }
    var ch = charOf(e, KO); if (ch == null) return;
    e.preventDefault(); flash(c);
    if (!S.t0) S.t0 = Date.now();
    if (tab === 'keys') {
      S.total++;
      if (ch === S.lines[S.i]) { S.good++; S.i++; if (S.i >= S.lines.length) return finish(); }
      else { S.err++; var b = $('tyBoard'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake') }
      draw(); stat(); run(ch === S.lines[S.i - 1]); return;
    }
    if (ch === ' ' && !S.k.length) return;                     // 줄 처음 띄어쓰기는 무시
    if (ch === ' ' && tab === 'words') return submit();         // 낱말은 띄어쓰기로도 넘어감
    var pre = isPre(S.k, S.T);
    S.total++;
    if (pre && S.k.length < S.T.length && ch === S.T[S.k.length]) S.good++; else if (pre) S.err++;
    S.k.push(ch);
    run(isPre(S.k, S.T)); if (isPre(S.k, S.T) && S.k.length === S.T.length && textOf(S.k) === S.lines[S.i]) { draw(); return setTimeout(next, 140) }
    draw(); stat();
  }
  function submit() { if (!S.k.length) return; var tg = S.lines[S.i], ty = textOf(S.k); if (ty !== tg) S.wrongLines.push([tg, ty]); next() }
  function next() {
    if (!S || S.done) return;
    if (S.T) S.pre += S.T.length; S.i++; S.k = [];
    if (S.i >= S.lines.length) return finish();
    S.T = keysOf(S.lines[S.i]); draw(); stat(); run();
  }
  function finish() {
    S.used += S.t0 ? Date.now() - S.t0 : 0; S.t0 = 0; var r = stat(); S.done = true;
    var best = putRec(tab + ':' + S.set.id, r), sec = Math.round(S.used / 1000);
    var was = S.best, msg = !was ? '끝까지 달렸어요' : r.cpm > was ? '지난 나를 앞질렀어요' : r.acc >= 95 ? '아주 정확했어요' : r.acc >= 85 ? '잘 달렸어요' : '천천히, 정확하게 다시 해 봐요';
    var h = '<h2>' + msg + '</h2><dl><div><dt>타수</dt><dd>' + r.cpm + '</dd></div><div><dt>정확도</dt><dd>' + r.acc + '<small>%</small></dd></div><div><dt>시간</dt><dd>' + Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2) + '</dd></div>' + (KO ? '' : '<div><dt>1분에 친 낱말</dt><dd>' + Math.round(r.cpm / 5) + '</dd></div>') + '</dl><p>' + (!was ? '이 단계의 첫 기록이에요. 다음에는 오늘의 내가 함께 달려요.' : best ? '최고 기록이 ' + was + '타에서 ' + r.cpm + '타가 되었어요.' : '최고 기록은 ' + was + '타예요.') + '</p>';
    if (S.wrongLines.length) h += '<details class="ty-wrong"><summary>다르게 친 것 ' + S.wrongLines.length + '개 보기</summary>' + S.wrongLines.map(function (x) { return '<p><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</p>' }).join('') + '</details>';
    $('tyResBody').innerHTML = h; $('tyNext').hidden = lv >= sets().length - 1; mark(null, null);
    $('rnM').style.setProperty('--p', 1); $('rnB').style.setProperty('--p', 1); setTimeout(function () { if (S && S.done && B.dataset.v === 'play') B.dataset.v = 'end' }, 420);
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
    if (B.dataset.v === 'end') { if (e.code === 'Enter' && !e.target.closest('button,a,summary')) { e.preventDefault(); document.querySelector('[data-a=again]').click() } return }
    input(e);
  });
  touchNote();
  function hash() { var m = /^#(keys|words|short|long)(?:-(\d+))?$/.exec(location.hash), g = /^#g([1-6])$/.exec(location.hash); if (g) { gr = +g[1]; tab = 'words' } if (m) tab = m[1]; if (m && m[2]) go(tab, m[2] - 1); else view('pick') }
  hash(); window.addEventListener('hashchange', hash);

  function touchNote() { var t = $('tyTouch'); if (t && window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches) t.hidden = false }

  /* ── 떨어지는 낱말 게임 ── */
  function game() {
    var G = null, lang = 'ko', lvl = 0, box = $('gmBox'), raf = 0;
    var LV = [{ n: '쉬움', sp: 34, gap: 2600 }, { n: '보통', sp: 44, gap: 2200 }, { n: '어려움', sp: 54, gap: 1900 }];
    var B = document.body;
    function pool() { return W.pools[lang][lvl] }
    function best() { return ((st.game || {})[lang + lvl]) || 0 }
    function setup() {
      document.querySelectorAll('#gmLang [data-g]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === lang ? 'true' : 'false') });
      document.querySelectorAll('#gmLv [data-v]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.v === lvl ? 'true' : 'false') });
      $('gmBest').textContent = best(); KO = lang === 'ko'; MAP = mapFor(KO); WHERE = where(MAP);
      if (kbEl) kbEl.innerHTML = kbHTML(KO);
      $('gmPool').textContent = W.poolNames[lang][lvl];
    }
    $('gmLang').onclick = function (e) { var b = e.target.closest('[data-g]'); if (b) { lang = b.dataset.g; setup() } blur() };
    $('gmLv').onclick = function (e) { var b = e.target.closest('[data-v]'); if (b) { lvl = +b.dataset.v; setup() } blur() };
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'begin') begin(); else if (b.dataset.a === 'pick') { if (G) G.run = false; cancelAnimationFrame(raf); clear(); B.dataset.v = 'pick'; setup() } else if (b.dataset.a === 'pause') hold(!G.pause); blur() });
    function clear() { box.querySelectorAll('.gw').forEach(function (x) { x.remove() }) }
    function hold(p) { if (!G || !G.run) return; G.pause = p; $('gmMsg').textContent = p ? '잠깐 멈췄어요. Esc를 누르면 이어져요.' : ''; $('gmPause').setAttribute('aria-pressed', p) }
    function begin() {
      cancelAnimationFrame(raf); clear(); B.dataset.v = 'play'; $('gmMsg').textContent = '';
      G = { run: true, pause: false, words: [], k: [], score: 0, life: 5, hit: 0, level: 1, sp: LV[lvl].sp, gap: LV[lvl].gap, last: 0, t: performance.now(), bag: [] };
      n = 0; hud(); typed(); raf = requestAnimationFrame(tick);
    }
    var n = 0;
    function word() { if (!G.bag.length) G.bag = shuffle(pool()); return G.bag.pop() }
    function spawn() {
      var w = word(), el = document.createElement('span'); el.className = 'gw'; el.innerHTML = '<img src="img/d' + (n++ % 5) + '.webp" alt=""><b></b>'; el.lastChild.textContent = w; box.appendChild(el);
      var bw = box.clientWidth, ew = el.offsetWidth, x = Math.random() * Math.max(10, bw - ew - 16) + 8;
      for (var tries = 0; tries < 6 && G.words.some(function (o) { return o.y < 40 && Math.abs(o.x - x) < Math.max(ew, o.el.offsetWidth) }); tries++) x = Math.random() * Math.max(10, bw - ew - 16) + 8;
      el.style.left = x + 'px'; G.words.push({ w: w, el: el, x: x, y: -el.offsetHeight });
    }
    function tick(now) {
      if (!G || !G.run) return;
      var dt = Math.min(.05, (now - G.t) / 1000); G.t = now;
      if (!G.pause) {
        G.last += dt * 1000;
        if (G.last >= G.gap || !G.words.length) { G.last = 0; spawn() }
        var H = box.clientHeight - 26;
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
      if (G.hit % 10 === 0) { G.level++; G.sp *= 1.12; G.gap = Math.max(900, G.gap * .9); $('gmMsg').textContent = G.level + '단계, 조금 빨라져요'; setTimeout(function () { $('gmMsg').textContent = '' }, 1200) }
      hud();
    }
    function over() {
      G.run = false; cancelAnimationFrame(raf);
      var b = best(), nb = G.score > b; if (nb) { (st.game = st.game || {})[lang + lvl] = G.score; save() }
      $('tyResBody').innerHTML = '<h2>' + (nb && b ? '새 최고 점수예요' : '선물을 ' + G.hit + '개 받았어요') + '</h2><dl><div><dt>점수</dt><dd>' + G.score + '</dd></div><div><dt>받은 선물</dt><dd>' + G.hit + '</dd></div><div><dt>올라간 단계</dt><dd>' + G.level + '</dd></div></dl><p>' + (nb ? (b ? '지난 최고 점수는 ' + b + '점이었어요.' : '첫 기록이에요.') : '최고 점수는 ' + b + '점이에요.') + '</p>';
      setTimeout(function () { if (!G.run) { clear(); B.dataset.v = 'end' } }, 600);
    }
    function hud() { $('gmScore').textContent = G.score; $('gmLife').innerHTML = [0, 1, 2, 3, 4].map(function (i) { return '<i' + (i < G.life ? '' : ' class="x"') + '></i>' }).join(''); $('gmLife').setAttribute('aria-label', '남은 기회 ' + Math.max(0, G.life) + '번'); $('gmLevel').textContent = G.level }
    function typed() {
      var t = textOf(G.k); $('gmIn').innerHTML = esc(t) + '<span class="caret"></span>';
      var cand = G.words.filter(function (o) { return o.w.indexOf(t) === 0 && t });
      G.words.forEach(function (o) { o.el.classList.toggle('aim', cand.indexOf(o) >= 0) });
      var tgt = cand[0]; if (tgt) { var T = keysOf(tgt.w); mark(isPre(G.k, T) ? (G.k.length < T.length ? T[G.k.length] : null) : null, isPre(G.k, T) ? (G.k.length >= T.length ? 'enter' : null) : 'bs') } else mark(null, G.k.length ? 'bs' : null);
    }
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      if (!G || !G.run) { if (e.code === 'Enter' && !e.target.closest('button')) { e.preventDefault(); begin() } return }
      if (e.code === 'Escape') { hold(!G.pause); return }
      if (G.pause) return;
      if (e.code === 'Backspace') { e.preventDefault(); press('Backspace'); G.k.pop(); typed(); return }
      if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') {
        e.preventDefault(); var t = textOf(G.k); if (!t) return;
        var o = G.words.filter(function (x) { return x.w === t }).sort(function (a, b) { return b.y - a.y })[0];
        if (o) hit(o); else { var I = $('gmIn'); I.classList.remove('shake'); void I.offsetWidth; I.classList.add('shake') }
        G.k = []; typed(); return;
      }
      var ch = charOf(e, KO); if (ch == null) return; e.preventDefault(); flash(e.code); G.k.push(ch); typed();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) hold(true) });
    touchNote(); setup();
  }
})();
