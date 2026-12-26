/* 바둑 학습관 공통 틀(2026-12-26 화면 새로: 돌 징검다리 정원·판과 바둑통, 기록과 주소는 예전 그대로) — 체스 학습관(_build/chess/learn.js)과 같은 짜임: 걸음 목록(진도 지도) · 걸음 진행(설명·예시·따라 하기·연습·마무리) · 저절로 힌트 · 읽어 주기 · 확인 시험 · 다시 보기 · 수료증
   마당 자료는 window.MADANG = {id:'m1', no:1, title, rank:'새싹', units:[{title, lessons:[…]}]}  (m1.js …)
   걸음 = {id, title, kind:'easy'|'one'|'deep', screens:[…], practice:{n, gen(R)}, sum}
   화면 = {t:'say', text, board} | {t:'ex', text, board, frames:[{pos, marks, lines, put:[점, 'b'|'w'], cap}]} | {t:'do', task}
   판 = {pos:'판 글' 또는 배열, n, marks, lines, coords}
   문제(task) = {type:'click'|'pick'|'stone'|'game', q, board, ans, all, opts, good, hint:[글, {text, marks}], why(답)→{text, marks}, ok:'맞혔을 때 풀이'}
     click: 점 누르기(ans 점 이름들, all이면 모두) · pick: 보기 고르기 · stone: 흑돌 하나 놓기(good 좋은 점들, 놓으면 따낸 돌을 들어냄)
     game: 따먹기 바둑 {game:{n, goal, lv, pos}} — 학생 흑, 먼저 goal점을 따내면 이김(패 규칙 지킴)
     line: 여러 수 이어 두기(2마당~) {good(p, ko)→좋은 점 이름들, reply(p, ko, 흑이 둔 점)→백이 둘 점(없으면 -1), done(p, 따낸 수)→성공, after(p)→안내 글}
     stone·line에 ko:'점 이름'을 주면 그 점은 패라서 바로 되따낼 수 없음 */
(function () {
  'use strict';
  var GO = window.GO, GB = window.GB, MD = window.MADANG, jo = GO.jo;
  var KEY = 'hj-baduk-v1';
  var TIMES = { easy: [10, 10, 10], one: [15, 15, 15], deep: [20, 20, 20] };
  var SPEED = { f: .5, n: 1, s: 2, off: 0 }, SPNAME = { f: '빠르게', n: '보통', s: '느긋하게', off: '끄기' };
  var RANKS = ['새싹', '잎새', '꽃', '열매', '나무', '숲'];
  var PHASE = { say: '설명', ex: '예시', do: '따라 하기', pr: '연습', sum: '마무리' };
  var PT = window.BDPTS, IMG = 'img/', BAR = document.getElementById('csBar'), BODY = document.body;

  /* ---------- 기록 ---------- */
  var DB = {};
  try { DB = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { DB = {}; }
  DB.l = DB.l || {}; DB.wr = DB.wr || {}; DB.pass = DB.pass || {}; DB.ex = DB.ex || {};
  if (DB.tts === undefined) DB.tts = 1; if (!DB.sp) DB.sp = 'n';
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } }

  /* ---------- 걸음 목록 ---------- */
  var LES = [];
  MD.units.forEach(function (u, ui) { u.lessons.forEach(function (l) { l.unit = ui; l.no = LES.length + 1; LES.push(l); }); });
  function done(l) { return !!DB.l[l.id]; }
  function allDone() { return LES.every(done); }

  /* ---------- 무작위 ---------- */
  var R = {
    int: function (n) { return Math.floor(Math.random() * n); },
    pick: function (a) { return a[R.int(a.length)]; },
    shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R.int(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
    opts: function (ans, pool, n) { var o = [ans]; R.shuffle(pool).forEach(function (x) { if (o.length < (n || 4) && o.indexOf(x) < 0) o.push(x); }); return R.shuffle(o); }
  };
  window.BDR = R;

  /* ---------- 읽어 주기 ---------- */
  var SS = window.speechSynthesis, voice = null;
  function pickVoice() { if (!SS) return; var v = SS.getVoices().filter(function (x) { return /^ko/i.test(x.lang); }); voice = v[0] || null; }
  if (SS) { pickVoice(); SS.onvoiceschanged = pickVoice; }
  function plain(t) { var d = document.createElement('div'); d.innerHTML = String(t || ''); return d.textContent.replace(/[←-⇿☀-➿️‍]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function canSpeak() { return !!(SS && DB.tts); }
  var spkId = 0;
  function speak(t, cb) {
    var my = ++spkId, txt = plain(t), fired = false;
    function fin() { if (fired || my !== spkId) return; fired = true; if (cb) cb(); }
    if (!canSpeak() || !txt) { if (cb) setTimeout(fin, 0); return; }
    try { SS.cancel(); } catch (e) { }
    var u = new SpeechSynthesisUtterance(txt); u.lang = 'ko-KR'; if (voice) u.voice = voice; u.rate = .95;
    u.onend = fin; u.onerror = fin;
    setTimeout(function () { try { SS.speak(u); } catch (e) { fin(); } }, 60);
    setTimeout(fin, (txt.length / 3 + 6) * 1000);
  }
  function hush() { spkId++; try { if (SS) SS.cancel(); } catch (e) { } }

  /* ---------- 화면 뼈대 ---------- */
  var app = document.getElementById('csApp');
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function btn(txt, cls, fn) { var b = h('button', 'cs-btn ' + (cls || ''), txt); b.type = 'button'; if (fn) b.onclick = fn; return b; }

  /* ---------- 힌트 타이머 ---------- */
  var HT = { lv: 0, t: 0, task: null, on: false, wait: 0 }, TASKTOK = 0;
  function stopTimer() { clearTimeout(HT.t); HT.on = false; }
  function armTimer() {
    clearTimeout(HT.t); if (!HT.task || !HT.on || HT.lv >= 3) return;
    var sp = SPEED[DB.sp]; if (!sp) return;
    var sec = (TIMES[HT.task.kind] || TIMES.easy)[HT.lv] * sp;
    HT.t = setTimeout(function () { if (HT.task && HT.task.hint) HT.task.hint(HT.lv + 1, true); }, sec * 1000 + HT.wait);
    HT.wait = 0;
  }
  function startTimer(task, text, auto) {
    stopTimer(); HT.task = task; HT.lv = 0; if (!auto) return;
    var go = function () { if (HT.task === task) { HT.on = true; armTimer(); } };
    if (canSpeak()) speak(text, go);
    else { HT.wait = Math.max(3, plain(text).length / 5) * 1000; go(); }
  }
  ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { if (HT.on) armTimer(); }, true); });

  function boardOf(b) { b = b || {}; var p = b.pos !== undefined ? (typeof b.pos === 'string' ? GO.parse(b.pos) : b.pos.slice()) : GO.empty(b.n || 9); return p; }

  /* ---------- 문제 하나 ---------- */
  function runTask(T, view, panel, opt) {
    var tries = 0, revealed = false, finished = false, found = {}, hintMarks = {}, over = false;
    var ans = T.ans === undefined ? [] : Array.isArray(T.ans) ? T.ans.slice() : [T.ans];
    var B = T.board || {}, baseMarks = Object.assign({}, B.marks || {});
    var pos = boardOf(B), n = GO.sizeOf(pos), start = pos.slice();
    var q = h('div', 'cs-q', T.q), fb = h('div', 'cs-fb'), hb = h('div', 'cs-hint'), area = h('div', 'cs-area'), nextRow = h('div', 'cs-row');
    hb.hidden = true;
    panel.appendChild(q); panel.appendChild(area); panel.appendChild(hb); panel.appendChild(fb); panel.appendChild(nextRow);
    var gm = T.type === 'game' ? newGame() : null, busy = false, lko = T.ko ? GO.idx(T.ko, n) : -1, lcap = 0, lastPt = -1;
    function newGame() { var g = T.game; pos = g.pos ? boardOf({ pos: g.pos }) : GO.empty(g.n); n = GO.sizeOf(pos); return { p: pos, cap: { b: 0, w: 0 }, last: -1, moves: 0, over: false, ko: -1 }; }
    function add(m, src) { Object.keys(src || {}).forEach(function (k) { var key = /^\d+$/.test(k) ? GO.name(+k, n) : k, v = src[k]; m[key] = (m[key] || []).concat(Array.isArray(v) ? v : [v]); }); }
    function draw(extra) {
      var m = {}; add(m, baseMarks); add(m, dynMarks()); add(m, hintMarks); Object.keys(found).forEach(function (s) { add(m, objOf(s, 'ok')); }); add(m, extra);
      view.set({ pos: gm ? gm.p : pos, marks: m, lines: B.lines || [], coords: !!B.coords });
    }
    function dynMarks() { var m = {}; if (gm && gm.last >= 0 && gm.p[gm.last] !== '.') m[GO.name(gm.last, n)] = 'tri'; if (T.type === 'line' && lastPt >= 0 && pos[lastPt] !== '.') m[GO.name(lastPt, n)] = 'tri'; return m; }
    function objOf(k, v) { var o = {}; o[k] = v; return o; }
    var lastExtra = {};
    function show(extra) { lastExtra = extra || {}; draw(lastExtra); }
    function hint(lv, auto) {
      if (finished || lv <= HT.lv && auto) return; lv = Math.min(3, lv); HT.lv = Math.max(HT.lv, lv);
      var H = (T.hint || [])[lv - 1], text, marks = {};
      if (lv === 3) { revealed = true; text = '정답을 보여 줄게요. ' + (T.type === 'pick' ? '반짝이는 답을 눌러 보세요.' : T.type === 'click' ? '반짝이는 점을 눌러 보세요.' : '반짝이는 점에 흑돌을 놓아 보세요.'); answerMarks(marks); }
      else if (H) { if (typeof H === 'string') text = H; else { text = H.text; marks = H.marks || {}; } }
      else text = lv === 1 ? '문제를 천천히 다시 읽어 보세요.' : '설명에서 본 것을 떠올려 보세요.';
      hintMarks = marks; hb.hidden = false; hb.innerHTML = '<b>힌트 ' + lv + '</b> ' + text;
      if (T.type === 'pick') area.querySelectorAll('.cs-opt').forEach(function (b) { b.classList.toggle('cs-blink2', lv === 3 && ans.indexOf(b.dataset.v) >= 0); });
      draw(lastExtra);
      if (auto && canSpeak()) { HT.on = false; speak(text, function () { HT.on = true; armTimer(); }); } else armTimer();
    }
    function answerMarks(m) {
      if (T.type === 'click') ans.forEach(function (s) { if (!found[s]) m[s] = 'hint'; });
      if (T.type === 'stone' && T.good && T.good.length) m[T.good[0]] = 'hint';
      if (T.type === 'game' && !gm.over) { var a = GO.ai(gm.p, n, 'b', 9, null, gm.ko); if (a >= 0) m[GO.name(a, n)] = 'hint'; }
      if (T.type === 'line' && !over) { var g0 = T.good(pos, lko); if (g0.length) m[g0[0]] = 'hint'; }
    }
    T.kind = T.kind || opt.kind; window.csNow = T;
    var tok = ++TASKTOK, timerTask = { kind: T.kind, hint: hint };
    function finish() {
      finished = true; stopTimer(); hb.hidden = true; hintMarks = {};
      var first = tries === 0 && !revealed && !over;
      fb.className = 'cs-fb cs-good'; fb.innerHTML = (first ? '<b>맞아요!</b> ' : '<b>잘했어요.</b> ') + (T.ok || '');
      draw(T.okMarks || {});
      if (opt.onEnd) opt.onEnd(first, nextRow);
      var msg = (first ? '맞아요! ' : '잘했어요. ') + plain(T.ok || '');
      var fire = function () { if (tok !== TASKTOK) return; var g = app.querySelector('.cs-go:not([disabled])'); if (g) g.click(); };
      if (canSpeak()) speak(msg, function () { setTimeout(fire, 400); });
      else setTimeout(fire, Math.min(4000, 1000 + plain(T.ok || '').length * 55));
    }
    function wrong(info) {
      tries++; if (opt.onWrong) opt.onWrong();
      if (opt.once) {
        finished = true; stopTimer(); var am = {}; answerMarks(am); hintMarks = am;
        if (T.type === 'pick') area.querySelectorAll('.cs-opt').forEach(function (b) { b.disabled = true; if (ans.indexOf(b.dataset.v) >= 0) b.classList.add('cs-right'); });
        fb.className = 'cs-fb cs-badfb'; fb.innerHTML = '<b>아쉬워요.</b> ' + ((info || {}).text || '') + (T.type === 'pick' ? ' 초록 답이 정답이에요.' : ' 반짝이는 점이 정답이에요.');
        show((info || {}).marks || {}); if (opt.onEnd) opt.onEnd(false, nextRow); return;
      }
      fb.className = 'cs-fb cs-badfb';
      var w = info || {}; fb.innerHTML = '<b>' + (tries === 1 ? '다시 생각해 봐요.' : '괜찮아요, 같이 봐요.') + '</b> ' + (w.text || '');
      show(w.marks || {});
      if (tries === 1) { if (HT.lv < 1) hint(1); else speak(w.text || ''); }
      else if (!revealed) hint(3);
      else speak(w.text || '');
    }
    if (T.type === 'pick') {
      var row = h('div', 'cs-opts'); area.appendChild(row);
      T.opts.forEach(function (o) {
        var b = btn(o, 'cs-opt'); b.dataset.v = o; row.appendChild(b);
        b.onclick = function () {
          if (finished) return;
          if (ans.indexOf(o) >= 0) { b.classList.add('cs-right'); finish(); }
          else { b.classList.add('cs-wrong'); b.disabled = true; wrong(T.why ? T.why(o) : { text: '‘' + o + '’' + jo(o, '이').slice(o.length) + ' 아니에요.' }); }
        };
      });
    }
    /* 따먹기 바둑 */
      function capText() { return '먼저 ' + T.game.goal + '점을 따내면 이겨요.'; }
    function gameOver(r) {
      gm.over = true;
      if (r === 'b') { T.ok = (T.winText || '이겼어요!'); return finish(); }
      tries++; if (opt.onWrong) opt.onWrong(); stopTimer();
      fb.className = 'cs-fb cs-badfb'; fb.innerHTML = (r === 'd' ? '<b>비겼어요.</b> 먼저 따내야 이겨요. ' : '<b>아쉬워요, 인공지능이 먼저 따냈어요.</b> ') + (T.loseTip || '');
      var sk, b = btn('한 판 더', 'cs-main', function () { b.remove(); if (sk) sk.remove(); gm = newGame(); busy = false; caps(0, 0, 1); fb.className = 'cs-fb'; fb.innerHTML = '내가 먼저 둬요(흑). 돌을 놓을 점을 눌러요.'; HT.lv = 0; HT.on = true; armTimer(); show({}); });
      nextRow.appendChild(b);
      if (opt.onEnd) { sk = btn('건너뛰기', '', function () { sk.remove(); b.remove(); finished = true; stopTimer(); opt.onEnd(false, nextRow); }); nextRow.appendChild(sk); }
    }
    function gameMove(i, c, cb) {
      var r = GO.play(gm.p, n, i, c, gm.ko); busy = true;
      view.put(i, c, r.cap, 260, function () {
        if (finished) return;
        gm.p = r.p; gm.ko = r.ko; gm.last = i; gm.moves++; gm.cap[c] += r.cap.length; busy = false; caps(gm.cap.b, gm.cap.w, 1); show({});
        if (gm.cap[c] >= T.game.goal) return gameOver(c);
        if (gm.moves >= (T.game.max || 80)) return gameOver('d');
        cb();
      });
    }
    view.onPt = function (i) {
      if (finished || busy) return; var s = GO.name(i, n);
      if (T.type === 'game') {
        if (gm.over) return;
        var r = GO.play(gm.p, n, i, 'b', gm.ko);
        if (r.err) { fb.className = 'cs-fb cs-badfb'; fb.innerHTML = r.err === 'occ' ? '그 점에는 벌써 돌이 있어요. 빈 점에 놓아요.' : r.err === 'ko' ? '<b>패</b>예요. 상대가 방금 따낸 돌을 바로 되따낼 수 없어요. 다른 곳에 한 번 두고 와요.' : '그 점에 놓으면 내 돌이 숨 쉴 곳(활로)이 하나도 없어서 놓을 수 없어요.'; return; }
        hintMarks = {};
        gameMove(i, 'b', function () {
          fb.className = 'cs-fb'; fb.innerHTML = '인공지능 차례예요 …'; busy = true;
          setTimeout(function () {
            if (finished || gm.over) return;
            var a = GO.ai(gm.p, n, 'w', T.game.lv || 1, null, gm.ko);
            if (a < 0) { busy = false; return gameOver('d'); }
            gameMove(a, 'w', function () { fb.className = 'cs-fb'; fb.innerHTML = '내 차례예요. ' + capText(); if (HT.lv < 3) HT.lv = 0; else { var mm = {}; answerMarks(mm); hintMarks = mm; show({}); } armTimer(); });
          }, 420);
        });
        return;
      }
      if (T.type === 'stone') {
        var r2 = GO.play(pos, n, i, 'b', T.ko ? GO.idx(T.ko, n) : undefined);
        if (r2.err === 'occ') { fb.className = 'cs-fb cs-badfb'; fb.innerHTML = '그 점에는 벌써 돌이 있어요. 돌은 <b>빈 점</b>에만 놓아요.'; show(objOf(s, 'bad')); return; }
        if (T.good.indexOf(s) < 0) return wrong(T.why ? T.why(s) : { text: '그 점이 아니에요.', marks: objOf(s, 'bad') });
        if (r2.err) return wrong({ text: r2.err === 'ko' ? '패라서 바로 되따낼 수 없어요.' : '그 점에는 놓을 수 없어요.', marks: objOf(s, 'bad') });
        busy = true; hintMarks = {};
        view.put(i, 'b', r2.cap, 320, function () { if (tok !== TASKTOK) return; pos = r2.p; busy = false; finish(); });
        return;
      }
      if (T.type === 'line') {
        var r3 = GO.play(pos, n, i, 'b', lko);
        if (r3.err === 'occ') { fb.className = 'cs-fb cs-badfb'; fb.innerHTML = '그 점에는 벌써 돌이 있어요. 돌은 <b>빈 점</b>에만 놓아요.'; show(objOf(s, 'bad')); return; }
        if (T.good(pos, lko).indexOf(s) < 0) return wrong(T.why ? T.why(s, pos) : { text: r3.err === 'ko' ? '패라서 바로 되따낼 수 없어요.' : r3.err ? '그 점에는 놓을 수 없어요.' : '그 수로는 안 돼요.', marks: objOf(s, 'bad') });
        busy = true; hintMarks = {};
        view.put(i, 'b', r3.cap, 320, function () {
          if (tok !== TASKTOK) return; pos = r3.p; lko = r3.ko; lcap += r3.cap.length; lastPt = i;
          if (T.done(pos, lcap)) { busy = false; return finish(); }
          var w = T.reply(pos, lko, i);
          if (w < 0) { busy = false; show({}); return; }
          setTimeout(function () {
            if (tok !== TASKTOK) return; var rw = GO.play(pos, n, w, 'w', lko);
            view.put(w, 'w', rw.cap, 320, function () {
              if (tok !== TASKTOK) return; pos = rw.p; lko = rw.ko; lastPt = w; busy = false;
              fb.className = 'cs-fb'; fb.innerHTML = T.after ? T.after(pos) : '백이 두었어요. 이어서 흑돌을 놓아요.';
              if (HT.lv >= 3) { var mm = {}; answerMarks(mm); hintMarks = mm; } show({}); armTimer();
            });
          }, 380);
        });
        return;
      }
      if (T.type === 'click') {
        if (ans.indexOf(s) >= 0) {
          if (found[s]) return; found[s] = 1; delete hintMarks[s];
          if (!T.all || ans.every(function (a) { return found[a]; })) finish();
          else { fb.className = 'cs-fb cs-good'; fb.innerHTML = '좋아요! <b>' + Object.keys(found).length + '</b> / ' + ans.length + '개 찾았어요.'; show({}); }
        } else wrong(T.why ? T.why(s) : { text: '그 점이 아니에요.', marks: objOf(s, 'bad') });
      }
    };
    if (gm) { fb.innerHTML = '내가 먼저 둬요(흑). 돌을 놓을 점을 눌러요. ' + capText(); }
    caps(0, 0, gm); show({});
    startTimer(timerTask, plain(T.q), opt.auto);
    return { hint: hint, stop: function () { finished = true; stopTimer(); if (tok === TASKTOK) TASKTOK++; } };
  }

  /* ---------- 공통 머리 ---------- */
  var cur = null, view = null;
  function clear(inLesson) {
    hush(); stopTimer(); HT.task = null; if (cur && cur.stop) cur.stop(); cur = null; app.innerHTML = ''; BAR.innerHTML = '';
    BODY.dataset.v = inLesson ? 'play' : 'pick'; window.scrollTo(0, 0);
  }
  function plant(n, cls) { return '<img class="' + (cls || '') + '" src="' + IMG + 'p' + n + '.webp" alt="">'; }
  function bar(small, title, withHint) {
    var a = btn('{i:back}<span class="bk-hide">걸음 목록</span>', '', function () { location.hash = ''; }); a.setAttribute('aria-label', '걸음 목록으로'); BAR.appendChild(a);
    BAR.appendChild(h('i')); BAR.appendChild(h('div', 'cs-lt', '<b>' + title + '</b><small>' + small + '</small>'));
    var ph = h('ol', 'cs-ph'); BAR.appendChild(ph); BAR.appendChild(h('span', 'bk-sp'));
    var tt = btn('', '', function () { DB.tts = DB.tts ? 0 : 1; save(); lab(); if (!DB.tts) hush(); });
    function lab() { tt.innerHTML = (DB.tts ? '{i:snd}' : '{i:mute}') + '<span class="bk-hide">' + (DB.tts ? '읽어 주기 켜짐' : '읽어 주기 꺼짐') + '</span>'; tt.setAttribute('aria-pressed', DB.tts ? 'true' : 'false'); tt.setAttribute('aria-label', '읽어 주기'); }
    lab(); tt.disabled = !SS; BAR.appendChild(tt);
    if (withHint) { var hb = btn('{i:hint}<span>힌트</span>', 'cs-hb', function () { if (cur && cur.hint) cur.hint(HT.lv + 1); }); BAR.appendChild(hb); }
    return ph;
  }
  /* 판 자리: 가운데 큰 판, 옆에 바둑통 둘(따먹기 바둑에서는 따낸 돌 수) */
  function table() {
    var run = h('div', 'cs-run'), panel = h('div', 'cs-panel'), tb = h('div', 'cs-tb'), bh = h('div', 'cs-bwrap');
    tb.innerHTML = '<div class="cs-bowl cs-bw"><img src="' + IMG + 'bw.webp" alt=""><span></span></div>'; tb.appendChild(bh); tb.appendChild(h('div', 'cs-bowl cs-bb', '<img src="' + IMG + 'bb.webp" alt=""><span></span>'));
    run.appendChild(panel); run.appendChild(tb); app.appendChild(run);
    view = GB.make(bh, { onPt: function (i, e) { if (view.onPt) view.onPt(i, e); } }); view.tb = tb;
    return { run: run, panel: panel, tb: tb };
  }
  function caps(b, w, g) { if (!view || !view.tb) return; var t = view.tb.querySelectorAll('.cs-bowl span'); t[0].innerHTML = g ? '백이 따낸 돌 <b>' + w + '</b>' : ''; t[1].innerHTML = g ? '내가 따낸 돌 <b>' + b + '</b>' : ''; view.tb.classList.toggle('cs-gm', !!g); }

  /* ---------- 걸음 목록: 돌 징검다리 정원 ---------- */
  function hub() {
    clear();
    var n = LES.filter(done).length, pass = DB.pass[MD.id], nx = LES.findIndex(function (l) { return !done(l); }), k = 0;
    function map(id) {
      var p = PT[MD.id + id], el = h('div', 'gd-map gd-' + id);
      el.style.cssText = '--a:' + p.a + ';--x:' + p.x + ';--w:' + p.w;
      var o = '<img class="gd-bg" src="' + IMG + MD.id + id + '.webp" alt="">';
      MD.units.forEach(function (u, i) { o += '<h2 class="gd-s" style="left:' + p.s[i][0] + '%;top:' + p.s[i][1] + '%">' + u.title + '</h2>'; });
      LES.forEach(function (l, i) {
        var d = DB.l[l.id], st = '';
        for (k = 0; d && k < d.s; k++) st += plant(MD.no, 'gd-pl gd-pl' + k);
        o += '<a class="gd-l' + (i % 2 ? ' gd-wt' : '') + (d ? ' gd-dn' : '') + (i === nx ? ' gd-nx' : '') + '" href="#l' + l.no + '" style="left:' + p.l[i][0] + '%;top:' + p.l[i][1] + '%"' + (i === nx ? ' aria-current="step"' : '') + '>' + st + '<b>' + l.no + '</b><span>' + l.title + '</span>' + (d ? '<i class="cs-sr">마침, 별 ' + d.s + '개</i>' : '') + '</a>';
      });
      o += '<a class="gd-e' + (p.d ? ' gd-el' : '') + '" href="#exam" style="left:' + p.e[0] + '%;top:' + p.e[1] + '%"><span>' + (pass ? '확인 시험 통과' : '확인 시험') + '</span><small>' + (DB.ex[MD.id] !== undefined ? '최고 ' + DB.ex[MD.id] + ' / ' + EXAM_N : EXAM_N + '문제') + '</small></a>';
      el.innerHTML = o; return el;
    }
    var g = h('section', 'gd'), top = h('div', 'gd-h');
    top.innerHTML = '<h1><small>' + MD.no + '마당</small>' + MD.title + '</h1>';
    var row = h('div', 'gd-b');
    row.appendChild(btn(nx < 0 ? '확인 시험 보기{i:next}' : LES[nx].no + '걸음 ' + (n ? '이어서 배우기' : '배우기') + '{i:next}', 'cs-main', function () { location.hash = nx < 0 ? 'exam' : 'l' + LES[nx].no; }));
    if (n) row.appendChild(btn('배운 것 다시 보기', 'cs-tx', function () { location.hash = 'review'; }));
    if (pass) row.appendChild(btn('수료증 만들기', 'cs-tx', function () { location.hash = 'cert'; }));
    top.appendChild(row); top.appendChild(h('p', '', n ? LES.length + '걸음 가운데 ' + n + '걸음을 마쳤어요.' : '걸음을 마치면 돌 옆에 ' + jo(['새싹', '잎', '꽃', '열매나무', '나무', '숲'][MD.no - 1], '이') + ' 돋아요.'));
    g.appendChild(top); g.appendChild(map('w')); g.appendChild(map('p')); app.appendChild(g);
  }
  function settings() {
    var dl = document.createElement('dialog'), box = h('div', 'cs-mbox'); dl.className = 'bk-dlg cs-set';
    function again() { dl.close(); settings(); }
    function pick(L, on, cb) { var r = h('div', 'cs-pk'); L.forEach(function (x) { var b = btn(x[1], '', function () { cb(x[0]); save(); again(); }); b.setAttribute('aria-pressed', on === x[0] ? 'true' : 'false'); r.appendChild(b); }); return r; }
    box.innerHTML = '<h2>선생님 설정</h2><h3>저절로 나오는 힌트</h3>';
    box.appendChild(pick(Object.keys(SPNAME).map(function (k) { return [k, SPNAME[k]]; }), DB.sp, function (k) { DB.sp = k; }));
    box.appendChild(h('p', 'cs-small', '보통은 쉬운 문제 10초, 한 수 생각 15초, 깊은 생각 20초 뒤에 나와요. 빠르게는 그 절반, 느긋하게는 두 배예요.'));
    if (SS) { box.appendChild(h('h3', '', '읽어 주기')); box.appendChild(pick([[1, '켜기'], [0, '끄기']], DB.tts ? 1 : 0, function (k) { DB.tts = k; if (!k) hush(); })); }
    box.appendChild(h('h3', '', '기록')); box.appendChild(h('p', 'cs-small', '걸음과 시험 기록은 이 기기에만 저장돼요.'));
    var r3 = h('div', 'cs-row');
    r3.appendChild(btn('바둑 기록 지우기', 'cs-tx', function () { BK.ask('이 기기에 저장된 바둑 학습관 기록(별, 시험 점수, 등급)을 모두 지울까요?', '지우기', function () { DB = { l: {}, wr: {}, pass: {}, ex: {}, tts: DB.tts, sp: DB.sp }; save(); dl.close(); route(); }); }));
    r3.appendChild(btn('닫기', 'cs-main', function () { dl.close(); })); box.appendChild(r3);
    dl.appendChild(box); dl.onclick = function (e) { if (e.target === dl) dl.close(); }; dl.addEventListener('close', function () { dl.remove(); }); document.body.appendChild(dl); dl.showModal();
  }
  document.getElementById('csSet').onclick = settings;

  /* ---------- 걸음 진행 ---------- */
  function lessonView(l) {
    clear(true);
    var steps = l.screens.slice(), nPr = l.practice ? l.practice.n : 0;
    steps = steps.concat(nPr ? [{ t: 'pr' }] : []).concat([{ t: 'sum' }]);
    var si = 0, score = { ok: 0, n: 0 }, practiced = false;
    var ph = bar(MD.no + '마당 ' + l.no + '걸음', l.title, true), T0 = table(), run = T0.run, panel = T0.panel;
    /* 단계 = 놓아 가는 돌: 지난 화면은 흰 돌, 지금은 검은 돌, 남은 화면은 빈 점 */
    function phases(t) {
      ph.innerHTML = ''; steps.forEach(function (s, i) { var li = h('li', i < si ? 'cs-o1' : i === si ? 'cs-o2' : ''), b = btn('<span>' + PHASE[s.t] + '</span>', '', function () { si = i; go(); }); b.setAttribute('aria-label', (i + 1) + '. ' + jo(PHASE[s.t], '으로') + ' 가기'); if (i === si) b.setAttribute('aria-current', 'step'); li.appendChild(b); ph.appendChild(li); });
    }
    function nav(canBack) {
      var row = h('div', 'cs-row cs-navrow');
      if (canBack && si > 0) row.appendChild(btn('{i:prev}이전', 'cs-prev', function () { si--; go(); }));
      row.appendChild(btn(si === steps.length - 1 ? '걸음 마치기' : '이어서{i:next}', 'cs-main cs-go', function () { if (si === steps.length - 1) { location.hash = ''; } else { si++; go(); } }));
      return row;
    }
    var goId = 0;
    function go() {
      goId++; var op = T0.tb.querySelector('.cs-pot'); if (op) op.remove(); hush(); stopTimer(); HT.task = null; if (cur && cur.stop) cur.stop(); cur = null; view.onPt = null;
      var s = steps[si]; panel.innerHTML = ''; phases(s.t);
      panel.appendChild(h('div', 'cs-phl', PHASE[s.t]));
      caps(); run.classList.remove('cs-nob');
      if (s.t === 'say' || s.t === 'ex') {
        panel.appendChild(h('div', 'cs-text', s.text));
        if (s.board) view.set(s.board); else run.classList.add('cs-nob');
        var capEl = h('div', 'cs-cap'); panel.appendChild(capEl);
        if (s.t === 'ex' && s.frames) {
          var rr = h('div', 'cs-row'); rr.appendChild(btn('{i:reset}예시 다시 보기', 'cs-replay', function () { play(); })); panel.appendChild(rr);
          var myGo = goId;
          var play = function () {
            if (goId !== myGo) return;
            var k = 0; hush(); view.set(s.board); capEl.innerHTML = '';
            var cp = boardOf(s.board), cn = GO.sizeOf(cp);
            (function frame() {
              if (goId !== myGo || k >= s.frames.length) return;
              var f = s.frames[k++];
              if (f.pos !== undefined) { cp = boardOf({ pos: f.pos }); cn = GO.sizeOf(cp); }
              var b = { pos: cp, marks: f.marks || {}, lines: f.lines || s.board.lines || [], coords: s.board.coords };
              var after = function () { if (f.cap) capEl.innerHTML = f.cap; if (canSpeak() && f.cap) speak(f.cap, function () { setTimeout(frame, 500); }); else setTimeout(frame, f.cap ? 1700 + plain(f.cap).length * 40 : 1200); };
              if (f.put) {
                var i = GO.idx(f.put[0], cn), r = GO.play(cp, cn, i, f.put[1]), np = r.p || cp.slice();
                if (!r.p) np[i] = f.put[1];
                view.set({ pos: cp, marks: {}, lines: b.lines, coords: b.coords });
                view.put(i, f.put[1], r.cap || [], 450, function () { if (goId !== myGo) return; cp = np; b.pos = cp; view.set(b); after(); });
              } else { view.set(b); after(); }
            })();
          };
          if (canSpeak()) speak(s.text, function () { if (goId === myGo) play(); }); else setTimeout(play, 900);
        } else speak(s.text);
        panel.appendChild(nav(true));
      } else if (s.t === 'do') {
        var T = typeof s.task === 'function' ? s.task(R) : s.task;
        var nr = nav(true), gob = nr.querySelector('.cs-go');
        cur = runTask(T, view, panel, { kind: l.kind || 'easy', auto: true, onEnd: function () { gob.focus(); } });
        panel.appendChild(nr);
      } else if (s.t === 'pr') practice();
      else if (s.t === 'sum') summary();
    }
    function practice() {
      var n = l.practice.n, k = 0, extra = 0;
      score = { ok: 0, n: n }; practiced = false;
      function one(isExtra) {
        hush(); stopTimer(); if (cur && cur.stop) cur.stop(); panel.innerHTML = ''; phases('pr');
        panel.appendChild(h('div', 'cs-phl', PHASE.pr + ' <span class="cs-cnt">' + (isExtra ? '비슷한 문제 하나 더' : (k + 1) + ' / ' + n) + '</span>'));
        var T = l.practice.gen(R), wrongs = 0, nr = h('div', 'cs-row cs-navrow');
        cur = runTask(T, view, panel, {
          kind: l.kind || 'easy', auto: true,
          onWrong: function () { wrongs++; },
          onEnd: function (first) {
            if (!isExtra) { if (first) score.ok++; k++; }
            if (k >= n) practiced = true;
            if (!first) { DB.wr[l.id] = (DB.wr[l.id] || 0) + 1; save(); }
            var more = !isExtra && wrongs >= 2 && extra < 3 && T.type !== 'game';
            var b = btn(k >= n && !more ? '마무리 보기{i:next}' : '이어서{i:next}', 'cs-main cs-go', function () { if (more) { extra++; one(true); } else if (k >= n) { si++; go(); } else one(false); });
            nr.appendChild(b); b.focus();
          }
        });
        panel.appendChild(nr);
      }
      one(false);
    }
    function summary() {
      var fin = !nPr || practiced, st = nPr ? (score.ok / score.n >= .9 ? 3 : score.ok / score.n >= .7 ? 2 : 1) : 3, old = DB.l[l.id];
      if (fin) { DB.l[l.id] = { s: Math.max(st, old ? old.s : 0) }; save(); }
      run.classList.add('cs-nob');
      var box = h('div', 'cs-sum'), pic = '';
      for (var a = 0; a < 3; a++) pic += plant(MD.no, 'cs-gp' + (fin && a < st ? ' cs-up' : '')).replace('<img', '<img style="--d:' + a * .22 + 's"');
      T0.tb.insertBefore(h('div', 'cs-pot', pic), T0.tb.firstChild);
      box.innerHTML = (fin ? '<h2>' + jo(l.title, '을') + ' 마쳤어요</h2>' + (nPr ? '<p>연습 ' + score.n + '문제 가운데 <b>' + score.ok + '</b>문제를 한 번에 맞혔어요.</p>' : '')
        : '<h2>아직 연습이 남았어요</h2><p>연습을 끝까지 하면 돌 옆에 식물이 돋아요.' + (old ? ' 전에 받은 것은 그대로 있어요.' : '') + '</p>') + '<h3>오늘 배운 것</h3><p class="cs-lrn">' + l.sum + '</p>';
      panel.appendChild(box);
      speak('오늘 배운 것. ' + plain(l.sum));
      var row = h('div', 'cs-row cs-navrow');
      if (nPr) row.appendChild(btn(fin ? '연습 한 번 더' : '연습하러 가기{i:next}', fin ? 'cs-tx' : 'cs-main', function () { si = steps.length - 2; go(); }));
      var nx = LES[l.no];
      row.appendChild(btn('걸음 목록', 'cs-tx', function () { location.hash = ''; }));
      if (nx) row.appendChild(btn(nx.no + '걸음 ' + nx.title + '{i:next}', fin ? 'cs-main' : 'cs-tx', function () { location.hash = 'l' + nx.no; }));
      else row.appendChild(btn('확인 시험 보기{i:next}', fin ? 'cs-main' : 'cs-tx', function () { location.hash = 'exam'; }));
      panel.appendChild(row); var mb = row.querySelector('.cs-main'); if (mb) mb.focus();
    }
    go();
  }

  /* ---------- 확인 시험 · 다시 보기 ---------- */
  var EXAM_N = MD.examN || 15, EXAM_PASS = Math.ceil(EXAM_N * .8);
  function quiz(kind) {
    clear(true);
    var pool = LES.filter(function (l) { return l.practice && !l.noExam && (kind === 'exam' || done(l)); });
    var list;
    if (kind === 'exam') { list = []; var sh = R.shuffle(pool); while (list.length < EXAM_N) list = list.concat(R.shuffle(sh)); list = list.slice(0, EXAM_N).sort(function (a, b) { return a.no - b.no; }); }
    else { list = pool.slice().sort(function (a, b) { return ((DB.wr[b.id] || 0) - (DB.wr[a.id] || 0)) || (Math.random() - .5); }).slice(0, 6); list = R.shuffle(list).slice(0, 3); }
    if (!list.length) { location.hash = ''; return; }
    var ph = kind === 'exam' ? bar(MD.no + '마당, 힌트 없이 풀어요', '확인 시험', false) : bar('배운 걸음에서 골랐어요', '다시 보기', true), T0 = table(), run = T0.run, panel = T0.panel, mark = [];
    function dots() { ph.innerHTML = ''; ph.className = 'cs-ph cs-qz'; list.forEach(function (_, i) { ph.appendChild(h('li', i < k ? (mark[i] ? 'cs-o1' : 'cs-ox') : i === k ? 'cs-o2' : '', '<span class="cs-sr">' + (i + 1) + '번' + (i < k ? (mark[i] ? ' 맞음' : ' 다시 볼 것') : '') + '</span>')); }); }
    var k = 0, ok = 0, miss = [];
    function one() {
      hush(); stopTimer(); if (cur && cur.stop) cur.stop(); panel.innerHTML = ''; caps(); dots(); run.classList.remove('cs-nob');
      var l = list[k];
      panel.appendChild(h('div', 'cs-phl', (k + 1) + ' / ' + list.length + ' <span class="cs-cnt">' + l.no + '걸음 ' + l.title + '</span>'));
      var T = l.practice.gen(R), nr = h('div', 'cs-row cs-navrow');
      if (kind === 'exam') T.hint = [];
      cur = runTask(T, view, panel, {
        kind: l.kind || 'easy', auto: kind !== 'exam', once: kind === 'exam',
        onEnd: function (first) {
          mark[k] = first; if (first) ok++; else { miss.push(l); if (kind !== 'exam') { DB.wr[l.id] = (DB.wr[l.id] || 0) + 1; save(); } }
          k++; var b = btn(k >= list.length ? '결과 보기{i:next}' : '이어서{i:next}', 'cs-main cs-go', function () { if (k >= list.length) result(); else one(); }); nr.appendChild(b); b.focus();
        }
      });
      if (kind === 'exam') cur.hint = null;
      panel.appendChild(nr);
    }
    function result() {
      hush(); stopTimer(); panel.innerHTML = ''; dots(); run.classList.add('cs-nob');
      var box = h('div', 'cs-sum');
      if (kind === 'exam') {
        var pass = ok >= EXAM_PASS, before = DB.pass[MD.id];
        DB.ex[MD.id] = Math.max(DB.ex[MD.id] || 0, ok); if (pass) DB.pass[MD.id] = 1; save();
        box.innerHTML = '<h2>' + (pass ? '통과했어요' : '조금만 더 하면 돼요') + '</h2><p>' + list.length + '문제 가운데 <b>' + ok + '</b>문제를 한 번에 맞혔어요.</p>' +
          (pass ? '<p>' + (before ? '' : '이제 <b>' + MD.rank + ' 등급</b>이에요. ') + '수료증을 만들 수 있어요.</p>' : '<p>' + EXAM_PASS + '문제 이상이면 통과예요. 틀린 걸음을 다시 보고 도전해요.</p>') +
          (miss.length ? '<h3>다시 보면 좋은 걸음</h3><p class="cs-lrn">' + miss.filter(function (x, i, a) { return a.indexOf(x) === i; }).map(function (x) { return '<a href="#l' + x.no + '">' + x.no + '. ' + x.title + '</a>'; }).join('<br>') + '</p>' : '');
        var pic = ''; for (var a = 0; a < 3; a++) pic += plant(MD.no, 'cs-gp' + (pass ? ' cs-up' : '')).replace('<img', '<img style="--d:' + a * .22 + 's"'); T0.tb.insertBefore(h('div', 'cs-pot', pic), T0.tb.firstChild);
        speak(list.length + '문제 중 ' + ok + '문제를 맞혔어요. ' + (pass ? '통과예요!' : '다시 도전해요.'));
      } else {
        box.innerHTML = '<h2>다시 보기를 마쳤어요</h2><p>' + list.length + '문제 가운데 <b>' + ok + '</b>문제를 한 번에 맞혔어요.</p>';
        speak(list.length + '문제 중 ' + ok + '문제를 맞혔어요.');
      }
      panel.appendChild(box);
      var row = h('div', 'cs-row cs-navrow');
      row.appendChild(btn(kind === 'exam' ? '시험 한 번 더' : '한 번 더 하기', 'cs-tx', function () { quiz(kind); }));
      if (kind === 'exam' && DB.pass[MD.id]) row.appendChild(btn('수료증 만들기', 'cs-tx', function () { location.hash = 'cert'; }));
      row.appendChild(btn('걸음 목록', 'cs-main', function () { location.hash = ''; }));
      panel.appendChild(row);
    }
    one();
  }

  /* ---------- 수료증 ---------- */
  function cert() {
    clear();
    if (!DB.pass[MD.id]) { location.hash = ''; return; }
    bar(MD.no + '마당 ' + MD.title, '수료증 만들기', false); BODY.dataset.v = 'cert';
    var f = h('div', 'cs-certform');
    f.innerHTML = '<label>이름 <input id="csName" maxlength="12" autocomplete="off"></label>';
    var row = h('div', 'cs-row'); f.appendChild(row); app.appendChild(f);
    var c = h('div', 'cs-cert'); app.appendChild(c);
    var d = new Date(), ds = d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    var ico = '<img src="' + IMG + 'g' + MD.no + '.webp" alt="">';
    function draw() {
      var nm = (document.getElementById('csName').value || '').trim();
      c.innerHTML = '<div class="cs-cin"><div class="cs-cico">' + ico + '</div><h2>수 료 증</h2><p class="cs-cnm"><span>' + (nm ? nm.replace(/[<>&]/g, '') : '　') + '</span></p>' +
        '<p>위 어린이는 바둑 학습관 <b>' + MD.no + '마당 「' + MD.title + '」</b>의 ' + LES.length + '걸음을 모두 배우고<br>확인 시험을 통과하여 <b>' + MD.rank + ' 등급</b>이 되었기에 이 증서를 줍니다.</p><p class="cs-cdate">' + ds + '</p><p class="cs-cby">바둑 학습관 · 초등교사 홍지희</p></div>';
    }
    var inp = document.getElementById('csName'); inp.value = DB.nm || ''; inp.oninput = function () { DB.nm = inp.value; save(); draw(); };
    row.appendChild(btn('인쇄하기', 'cs-main', function () { window.print(); }));
    draw();
  }

  function route() {
    var hs = location.hash.replace('#', ''), m = /^l(\d+)$/.exec(hs);
    if (m) { var i = +m[1] - 1; if (LES[i]) return lessonView(LES[i]); location.hash = ''; return; }
    if (hs === 'exam') return quiz('exam');
    if (hs === 'review') return quiz('review');
    if (hs === 'cert') return cert();
    hub();
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || /INPUT|TEXTAREA|BUTTON/.test((e.target || {}).tagName || '')) return;
    var g = app.querySelector('.cs-go:not([disabled])'); if (g) { e.preventDefault(); g.click(); }
  });
  route();
})();
