/* 수학 보드게임 '농장' 진행(2026-12-27): 열면 바로 한 판이 놓여 있음. 컴퓨터와(단계 1~10) · 친구와. 규칙·인공지능은 <놀이>_engine.js, 그림은 window.VIEW */
(function () {
  var D = window.FD, V = window.VIEW, E = window[D.make](), A = FA, KEY = 'hj-board-v1', $ = BK.$, sv = $('bd'), Z = V.size(), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function ld() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { return {} } }
  var rec = ld(), R = rec[D.id] = rec[D.id] || { clear: 0, win: 0, lose: 0 }, mode = 'ai', lv = Math.min(R.clear + 1, 10), two = { t: 0, n: ['친구 1', '친구 2'] }, G = null, tick = null, aud = null;
  (V.opts || []).forEach(function (o) { two[o.id] = o.def });
  function save() { var o = ld(); o[D.id] = R; try { localStorage.setItem(KEY, JSON.stringify(o)) } catch (e) { } }
  function snd(f, d) { try { aud = aud || new (window.AudioContext || window.webkitAudioContext)(); var o = aud.createOscillator(), g = aud.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.value = .13; o.connect(g); g.connect(aud.destination); o.start(); g.gain.exponentialRampToValueAtTime(.001, aud.currentTime + d); o.stop(aud.currentTime + d) } catch (e) { } }
  /* 컴퓨터는 워커에서 생각함(화면이 멈추지 않게). 워커가 안 되면 화면에서 */
  var wk = null, cb = null;
  function mk() { try { wk = new Worker(URL.createObjectURL(new Blob([window.ENG_SRC + '\nvar E=' + D.make + '();onmessage=function(e){postMessage(E.ai(e.data.st,e.data.lv))}'], { type: 'text/javascript' }))); wk.onmessage = function (e) { var f = cb; cb = null; if (f) f(e.data) }; wk.onerror = function () { wk = null; if (cb) { var f = cb; cb = null; f(E.ai(G.st, G.lv)) } } } catch (e) { wk = null } }
  mk();
  function think(st, l, f) { cb = f; if (wk) wk.postMessage({ st: st, lv: l }); else setTimeout(function () { if (cb === f) { cb = null; f(E.ai(st, l)) } }, 30) }
  function halt() { clearInterval(tick); tick = null; if (cb && wk) { wk.terminate(); mk() } cb = null }

  $('ld').innerHTML = A.DEF + A.land(D.seed, D.trees); sv.setAttribute('viewBox', (-D.pad) + ' ' + (-D.pad) + ' ' + (Z[0] + D.pad * 2) + ' ' + (Z[1] + D.pad * 2));
  function me() { return G && !G.res && !G.busy && (G.mode === 'two' || G.st.turn === 1) }
  function nm(p) { return G.mode === 'ai' ? ['나', '컴퓨터'][p] : two.n[p] || ['친구 1', '친구 2'][p] }
  function ui() { return { sel: G.sel, human: me(), legal: me() ? G.legal : [], over: G.res, secret: G.secret, shake: G.shake } }
  function draw() { var f = document.activeElement, k = f && sv.contains(f) && f.dataset.k; sv.innerHTML = V.draw(G.st, ui(), E); if (k) { var n = sv.querySelector('[data-k=' + k + ']'); if (n && n.focus) n.focus({ preventScroll: true }) } G.shake = 0 }
  function say(t, bad) { var m = $('ms'); m.textContent = t; m.className = bad ? 'bad' : '' }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';' }) }
  function side() {
    var t = $('tn'), r = G.res, w = r && r.w, c = V.score(G.st, E);
    t.textContent = r ? (G.mode === 'ai' ? ['비겼어요', '이겼어요!', '졌어요'][w] : w ? nm(w - 1) + ' 승리!' : '비겼어요') : G.mode === 'ai' ? (G.st.turn === 1 ? '내 차례' : '컴퓨터 차례') : nm(G.st.turn - 1) + ' 차례';
    t.className = r ? 'end' : 't' + G.st.turn; $('fx').textContent = V.big(G.st);
    if (!$('sc').contains(document.activeElement) || document.activeElement.tagName !== 'INPUT') $('sc').innerHTML = [0, 1].map(function (p) { return '<div class="' + (!r && G.st.turn === p + 1 ? 'on' : r && w === p + 1 ? 'on' : '') + '"><i>' + V.icon(p + 1) + '</i>' + (G.mode === 'two' ? '<input value="' + esc(nm(p)) + '" maxlength="8" data-p="' + p + '" aria-label="' + ['파란', '주황'][p] + ' 쪽 이름">' : '<b>' + nm(p) + '</b>') + '<u aria-label="' + V.unit[p] + '">' + c[p] + '</u></div>' }).join('');
    else [].forEach.call($('sc').querySelectorAll('u'), function (u, p) { u.textContent = c[p] });
    $('nx').innerHTML = r ? '<button type="button" data-a="again" class="go">한 판 더</button>' + (G.mode === 'ai' && G.lv < 10 && R.clear >= G.lv ? '<button type="button" data-a="up" class="go">' + (G.lv + 1) + '단계로</button>' : '') : '';
    $('ct').innerHTML = r || !G.hist.length ? '' : (G.mode === 'two' ? '<button type="button" data-a="undo">한 수 무르기</button>' : '') + '<button type="button" data-a="stop">새로 시작하기</button>';
  }
  function plant(k) { return '<svg viewBox="0 0 60 64" aria-hidden="true">' + A.C(30, 34, 27, '#5f3d22', 'opacity=".35"') + A.C(30, 31, 27, '#8E633F') + (k > 1 ? A.G(30, 30, 1, 0, [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cy="-13" rx="10" ry="13" fill="#6F96D0" transform="rotate(' + a + ')"/>' }).join('') + A.C(0, 0, 13, '#fff')) : k ? A.G(30, 30, 1, 0, '<ellipse cx="-14" cy="-6" rx="14" ry="7" fill="#8DBB5F" transform="rotate(28 -14 -6)"/><ellipse cx="14" cy="-6" rx="14" ry="7" fill="#A5CD78" transform="rotate(-28 14 -6)"/>' + A.C(0, 0, 14, '#FFE27A')) : '') + '</svg>' }
  function opts() {
    [].forEach.call($('md').children, function (b) { b.setAttribute('aria-pressed', b.dataset.m === mode) });
    if (mode === 'ai') { var L = D.levels[lv - 1]; $('op').innerHTML = '<div class="lv">' + D.levels.map(function (x, i) { var n = i + 1, k = n > R.clear + 1; return '<button type="button" data-l="' + n + '" aria-pressed="' + (n === lv) + '" aria-label="' + n + '단계 ' + x.name + (k ? ', 아직 잠겨 있어요' : n <= R.clear ? ', 이겼어요' : '') + '"' + (k ? ' disabled' : '') + '>' + plant(k ? 0 : n <= R.clear ? 2 : 1) + '<span>' + n + '</span></button>' }).join('') + '</div><p><b>' + lv + '단계 ' + L.name + '</b><br>' + L.info + (L.drawOk ? '<br>비기기만 해도 통과' : '') + '</p>' }
    else $('op').innerHTML = [{ id: 't', label: '한 수 시간', choices: [[0, '없음'], [15, '15초'], [30, '30초'], [60, '60초']] }].concat(V.opts || []).map(function (o) { return '<div class="ch"><em>' + o.label + '</em>' + o.choices.map(function (c) { return '<button type="button" data-o="' + o.id + '" data-v="' + c[0] + '" aria-pressed="' + (two[o.id] === c[0]) + '">' + c[1] + '</button>' }).join('') + '</div>' }).join('');
  }
  /* ── 한 판 ── */
  function start() {
    halt(); if (V.init) V.init(); var L = mode === 'ai' ? D.levels[lv - 1] : null;
    G = { mode: mode, lv: lv, L: L, st: E.init(L ? L.opt : two), hist: [], sel: null, res: null, sec: L ? L.t : two.t }; opts(); turn();
  }
  function clock(l) { $('tm').innerHTML = G.sec && !G.res ? '<b>' + Math.max(0, Math.ceil(l)) + '초</b><i class="' + (l <= 5 ? 'hu' : '') + '"><s style="width:' + Math.max(0, l / G.sec * 100) + '%"></s></i>' : '' }
  function turn(note) {
    clearInterval(tick); tick = null; G.sel = null; var o = E.over(G.st); if (o) { G.legal = []; return end(o, V.why(o, G.st, E)) }
    G.legal = E.moves(G.st);
    if (!G.legal.length) { var who = nm(G.st.turn - 1); G.hist.push(G.st); G.st = E.play(G.st, -1); return turn((who === '나' ? '나는' : who + ' 쪽은') + ' 심을 곳이 없어 차례를 넘겨요. ') }
    var ai = G.mode === 'ai' && G.st.turn === 2; G.busy = ai; side(); draw(); clock(G.sec);
    if (ai) { say((note || '') + '컴퓨터가 생각하고 있어요.'); var t0 = Date.now(), g = G; return think(G.st, G.lv, function (m) { setTimeout(function () { if (G !== g || G.res) return; G.busy = false; put(G.legal.indexOf(m) >= 0 ? m : G.legal[0], 400) }, still ? 0 : Math.max(0, 800 - (Date.now() - t0))) }) }
    say((note || '') + V.how(G.st)); if (!G.sec || !G.hist.length) return;   // 첫 수에는 시간이 흐르지 않음
    var l = G.sec, p = Date.now(), s = l; tick = setInterval(function () { var n = Date.now(); if (!BK.asking() && !document.querySelector('.bk-how[open]') && !document.hidden) l -= (n - p) / 1000; p = n; clock(l); if (l <= 5 && Math.ceil(l) !== s) { s = Math.ceil(l); if (s > 0) snd(880, .08) } if (l <= 0) end({ w: 3 - G.st.turn }, '시간이 다 됐어요.') }, 200);
  }
  function put(m, f) { var a = G.st; G.hist.push(a); G.st = E.play(a, m); if (V.keep) V.keep(a, G.st); snd(f || 520, .09); turn() }
  function end(o, why) {
    clearInterval(tick); tick = null; G.busy = false; G.res = o; clock(0); var w = o.w, t = why, g = G;
    if (G.mode === 'ai') { var ok = w === 1 || (!w && G.L.drawOk), nw = ok && G.lv > R.clear; if (w === 1) R.win++; if (w === 2) R.lose++; if (nw) R.clear = G.lv; save(); if (!w && ok) t += ' 이 단계는 비겨도 통과예요.'; if (nw) t += G.lv < 10 ? ' ' + (G.lv + 1) + '단계가 열렸어요.' : ' 열 단계를 모두 이겼어요!'; opts() }
    side(); draw(); say(t); $('tm').innerHTML = '';
    if (G.mode === 'two' ? w : w === 1) { [523, 659, 784].forEach(function (f, i) { setTimeout(function () { snd(f, .28) }, i * 150) }); party(w) } else snd(300, .35);
    if (V.reveal) setTimeout(function () { if (G !== g) return; V.reveal(sv, E); setTimeout(function () { if (G !== g) return; G.secret = 1; draw(); say(t + ' ' + V.secret) }, still ? 0 : 1000) }, still ? 0 : 1900);
  }
  function party(w) { if (still) return; var b = '', i; for (i = 0; i < 26; i++) b += '<i style="left:' + (i * 3.9 + 1) + '%;animation-delay:' + (i * 7 % 13) / 10 + 's;--r:' + (i % 2 ? 300 : -260) + 'deg">' + (D.id === 'fifteen' ? '<svg viewBox="-15 -17 30 34"><use href="#fa"/></svg>' : '<svg viewBox="-17 -17 34 34">' + [0, 60, 120, 180, 240, 300].map(function (a) { return '<ellipse cy="-9" rx="6.500" ry="8" fill="' + (w === 1 ? '#6F96D0' : '#F0A24E') + '" transform="rotate(' + a + ')"/>' }).join('') + A.C(0, 0, 5, '#fff') + '</svg>') + '</i>'; var p = $('pt'); p.innerHTML = b; setTimeout(function () { p.innerHTML = '' }, 4600) }
  function sure(f) { if (G && !G.res && G.hist.length) BK.ask('지금 하던 판을 그만하고 새로 할까요?', '새로 하기', f); else f() }
  function hitK(k) { if (!me()) { if (G.res || k[0] !== 'a' && k[0] !== 'b') return } var r = V.hit(k, G.st, ui(), E); if (!r) return; if ('mv' in r) { if (G.legal.indexOf(r.mv) >= 0) put(r.mv); return } if ('sel' in r) G.sel = r.sel; if (r.shake) G.shake = 1; if (r.msg) say(r.msg, 1); else { var no = G.sel != null && !G.legal.some(function (m) { return ((m / 10) | 0) === G.sel }); say(G.sel == null ? V.how(G.st) : no ? '이 물뿌리개로는 심을 밭이 없어요. 다른 물뿌리개를 눌러요.' : '이 물뿌리개를 어느 수로 옮길까요?', no) } draw() }
  sv.addEventListener('click', function (e) { var k = e.target.closest('[data-k]'); if (k) hitK(k.dataset.k) });
  sv.addEventListener('keydown', function (e) { var k = e.target.closest('[data-k]'); if (k && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); hitK(k.dataset.k) } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.m && d.m !== mode) sure(function () { mode = d.m; start() });
    else if (d.l) sure(function () { lv = +d.l; start() });
    else if (d.o) { if (d.o === 't') { two.t = +d.v; G.sec = two.t; opts(); turn() } else sure(function () { two[d.o] = +d.v; start() }) }
    else if (d.a === 'again') start(); else if (d.a === 'up') { lv++; start() } else if (d.a === 'stop') sure(start);
    else if (d.a === 'undo') { G.st = G.hist.pop(); while (G.hist.length && !E.moves(G.st).length) G.st = G.hist.pop(); turn() }
    else if (d.a === 'open') BK.ask('모든 단계를 열까요? 이 기기의 기록이 바뀌어요.', '모두 열기', function () { R.clear = Math.max(R.clear, 9); save(); opts() });
  });
  $('sc').addEventListener('input', function (e) { two.n[+e.target.dataset.p] = e.target.value.trim(); if (!G.res) $('tn').textContent = nm(G.st.turn - 1) + ' 차례' });
  start();
})();
