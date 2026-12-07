/* 루빅스 큐브 학습관 — 마당 쪽 화면(차시 목록 · 차시 진행 · 확인 시험 · 수료증)
   window.CB_PAGE = {mid:'m1'} · 기록 localStorage 'hj-cube-v1' {l:{차시 id: 별}, ex:{마당: 최고 점수}, pass:{마당: true}, nm, h:{체크}, rec:[…]} */
(function (G) {
  'use strict';
  var C = G.CUBE, S = G.CSOLVE, V = G.CVIEW, K = G.CB_COURSE, U = G.CBU;
  var PG = G.CB_PAGE || {}, MAD = K.MAD.filter(function (m) { return m.id === PG.mid; })[0];
  var root = document.getElementById('cbApp');
  if (!root || !MAD) return;
  var DB = U.db(), cleanup = null;
  function save() { U.save(DB); }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  var esc = U.esc, P = U.prime;

  /* ---------- 목록 ---------- */
  function stars(n) { return n ? '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n) : ''; }
  function list() {
    stop(); setHash('');
    var done = MAD.lessons.filter(function (l) { return DB.l[l.id]; }).length, first = MAD.lessons.filter(function (l) { return !DB.l[l.id]; })[0];
    document.body.classList.remove('cb-inles');
    var h = '<div class="cb-hello"><span class="cb-bot">' + U.bot(first ? 'hi' : 'wow') + '</span><div class="cb-bub"><b>' + (first ? (done ? '좋아요! 이제 ' + first.no + '차시를 할 차례예요.' : '안녕! 나는 큐브 친구 큐비야. 1차시부터 같이 해 보자!') : MAD.no + '마당 차시를 모두 마쳤어요! 확인 시험에 도전해 봐요.') + '</b>' +
      '<span class="cb-meter" aria-label="' + done + ' / ' + MAD.lessons.length + '차시 마침">' + MAD.lessons.map(function (l) { return '<i' + (DB.l[l.id] ? ' class="on"' : '') + '></i>'; }).join('') + '<small>' + done + ' / ' + MAD.lessons.length + '</small></span></div>' +
      (first ? '<button class="cb-btn go cb-bigbtn" data-l="' + first.id + '">' + first.no + '차시 시작 ▶</button>' : '<button class="cb-btn go cb-bigbtn" data-go="exam">확인 시험 ▶</button>') + '</div>';
    MAD.units.forEach(function (u) {
      h += '<section class="cb-unit"><h2 class="cb-uh">' + esc(u[0]) + '</h2><div class="cb-list">';
      MAD.lessons.slice(u[1], u[2]).forEach(function (l) {
        h += '<button class="cb-card' + (DB.l[l.id] ? ' done' : '') + (first === l ? ' next' : '') + '" data-l="' + l.id + '" style="--c:' + ['#3F72B8', '#3E9E6E', '#EF9548', '#CC4B4B', '#D4A83C'][l.no % 5] + '">' + (first === l ? '<span class="cb-rib">여기부터!</span>' : '') + '<span class="cb-no">' + (DB.l[l.id] ? '✓' : l.no) + '</span><span><span class="cb-ct">' + esc(l.title) + '</span><span class="cb-cg">' + esc(l.goal) + '</span>' +
          (DB.l[l.id] ? '<span class="cb-st" aria-label="별 ' + DB.l[l.id] + '개">' + stars(DB.l[l.id]) + '</span>' : '') + '</span></button>';
      });
      h += '</div></section>';
    });
    var best = DB.ex[MAD.id];
    h += '<section class="cb-unit"><h2 class="cb-uh">확인과 수료</h2><div class="cb-list">' +
      '<button class="cb-card' + (DB.pass[MAD.id] ? ' done' : '') + '" data-go="exam"><span class="cb-no">✓</span><span><span class="cb-ct">' + MAD.no + '마당 확인 시험</span><span class="cb-cg">10문제 · 힌트 없이 한 번에 · 8문제 이상이면 통과 → ‘' + MAD.rank + '’</span>' +
      (best !== undefined ? '<span class="cb-cg">가장 좋은 점수 ' + best + ' / 10' + (DB.pass[MAD.id] ? ' · 통과!' : '') + '</span>' : '') + '</span></button>' +
      '<button class="cb-card" data-go="cert"><span class="cb-no">📜</span><span><span class="cb-ct">수료증</span><span class="cb-cg">확인 시험을 통과한 마당이 적힌 수료증을 인쇄해요.</span></span></button></div></section>';
    h += '<section class="cb-unit"><h2 class="cb-uh">함께 쓰는 도구</h2><div class="cb-tools">' + U.tools() + '</div></section>';
    root.innerHTML = h;
    root.querySelectorAll('[data-l]').forEach(function (b) { b.onclick = function () { lesson(b.dataset.l); }; });
    root.querySelectorAll('[data-go=exam]').forEach(function (b) { b.onclick = exam; });
    root.querySelector('[data-go=cert]').onclick = cert;
  }
  function setHash(x) { try { history.replaceState(null, '', location.pathname + location.search + (x ? '#' + x : '')); } catch (e) { } }
  function stop() { if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; } U.keys(null); if (G.speechSynthesis) speechSynthesis.cancel(); }
  function top() { var t = root.getBoundingClientRect().top + scrollY - 70; if (scrollY > t) scrollTo({ top: Math.max(0, t), behavior: 'smooth' }); }

  /* ---------- 차시 ---------- */
  var PH = { learn: '① 새로 배우기 · 10분', try: '② 따라 하기·연습 · 25분', check: '③ 확인 · 5분', end: '마무리' };
  function lesson(id) {
    stop();
    var L = K.L.filter(function (x) { return x.id === id; })[0]; if (!L) return list();
    setHash(id);
    var scr = [];
    ['learn', 'try', 'check'].forEach(function (ph) { (L[ph] || []).forEach(function (s) { scr.push({ ph: ph, s: s }); }); });
    scr.push({ ph: 'end', s: { t: 'end' } });
    var idx = 0, score = { n: 0, ok: 0 }, seen = {};
    var box = el('<div class="cb-les"><div class="cb-lh"><h2 class="cb-lt"></h2><button class="cb-btn sm" data-a="tts" title="이 화면 글을 읽어 줘요">🔊 읽어 주기</button><button class="cb-btn sm" data-a="list">📋 차시 목록</button></div>' +
      '<div class="cb-path"></div><div class="cb-body"></div>' +
      '<div class="cb-nav"><button class="cb-btn" data-a="prev">◀ 이전 화면</button><span class="cb-sp"></span><button class="cb-btn sm" data-a="skip" hidden>건너뛰기</button><button class="cb-btn go" data-a="next">이어서 ▶</button></div>' +
      (L.teach ? '<details class="cb-teach"><summary>선생님께</summary><p>' + L.teach + '</p></details>' : '') + '</div>');
    root.innerHTML = ''; root.appendChild(box); document.body.classList.add('cb-inles');
    box.querySelector('.cb-lt').textContent = L.no + '차시 · ' + L.title;
    var body = box.querySelector('.cb-body'), bN = box.querySelector('[data-a=next]'), bP = box.querySelector('[data-a=prev]'), bS = box.querySelector('[data-a=skip]');
    box.querySelector('[data-a=list]').onclick = list;
    box.querySelector('[data-a=tts]').onclick = function () { U.say(body.innerText); };
    bP.onclick = function () { if (idx > 0) { idx--; go(); } };
    bN.onclick = function () { if (idx < scr.length - 1) { idx++; go(); } else list(); };
    bS.onclick = function () { if (cur && cur.skip) cur.skip(); setDone(true); idx++; go(); };
    var cur = null;
    function setDone(d) { bN.disabled = !d; bS.hidden = d; }
    function go() {
      if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; } U.keys(null); if (G.speechSynthesis) speechSynthesis.cancel();
      var it = scr[idx], phs = ['learn', 'try', 'check', 'end'];
      var path = box.querySelector('.cb-path');
      path.innerHTML = '<b class="cb-phn" data-ph="' + it.ph + '">' + PH[it.ph] + '</b><span class="cb-dots">' + scr.map(function (x, i) { return '<button type="button" data-ph="' + x.ph + '" class="' + (i < idx ? 'done' : i === idx ? 'now' : '') + '"' + (seen[i] || i === idx ? '' : ' disabled') + ' aria-label="' + (i + 1) + '번째 화면 · ' + PH[x.ph] + '" data-j="' + i + '">' + (x.ph === 'end' ? '★' : '') + '</button>'; }).join('') + '</span>';
      path.querySelectorAll('[data-j]').forEach(function (b) { b.onclick = function () { var j = +b.dataset.j; if (j !== idx && seen[j]) { idx = j; go(); } }; });
      bP.disabled = idx === 0;
      bN.textContent = '이어서 ▶'; bN.hidden = idx === scr.length - 1; /* 마무리 화면은 안의 단추(이어서·다시)만 */
      body.innerHTML = '';
      var first = !seen[idx]; seen[idx] = 1;
      var ctx = { body: body, done: function () { setDone(true); }, score: first ? function (ok) { score.n++; if (ok) score.ok++; } : function () { } };
      if (it.s.t === 'end') { setDone(true); endScreen(L, score, body); }
      else { cur = R[it.s.t](it.s, ctx) || {}; cleanup = cur.cleanup || null; setDone(!!cur.ready); }
      top();
    }
    go();
  }

  /* 화면 틀: 왼쪽 글 · 오른쪽 큐브 */
  function frame(s, ctx, side) {
    var d = el('<div class="cb-scr' + (side ? '' : ' one') + '"><div class="cb-main"><div class="cb-say"><span class="cb-bot">' + U.bot('hi') + '</span><h3 class="cb-h"></h3></div><div class="cb-txt"></div><div class="cb-extra"></div></div>' + (side ? '<div class="cb-side"><div class="cb-cube"></div><div class="cb-cap"></div><div class="cb-ctl"></div></div>' : '') + '</div>');
    d.querySelector('.cb-h').textContent = s.h || ''; d.querySelector('.cb-txt').innerHTML = s.text || '';
    ctx.body.appendChild(d);
    var botEl = d.querySelector('.cb-bot'), mt = 0;
    function mood(m, back) { botEl.innerHTML = U.bot(m); botEl.classList.remove('cb-hop'); void botEl.offsetWidth; botEl.classList.add('cb-hop'); clearTimeout(mt); if (back) mt = setTimeout(function () { botEl.innerHTML = U.bot('hi'); }, 2200); }
    return { mood: mood, main: d.querySelector('.cb-main'), extra: d.querySelector('.cb-extra'), cube: d.querySelector('.cb-cube'), cap: d.querySelector('.cb-cap'), ctl: d.querySelector('.cb-ctl') };
  }
  function mk(host, o) { o = o || {}; return V.make(host, { state: o.set || C.SOLVED, mini: o.mini, labels: o.labels, mask: o.mask ? K.M[o.mask] : null, rx: o.rx, ry: o.ry }); }
  function linkBtn(f, l) { if (!l) return; f.extra.insertAdjacentHTML('beforeend', '<p><a class="cb-btn sm" href="' + l[0] + '">' + l[1] + '</a></p>'); }
  function algSpans(moves) { return '<div class="cb-keys" aria-label="차례: ' + esc(P(moves.join(' '))) + '">' + moves.map(function (m) { return U.key(m); }).join('') + '</div>'; }
  function mark(host, k, n) { host.querySelectorAll('.cb-keys i').forEach(function (e, i) { e.className = 'cb-key' + (i < k ? ' ok' : i === k && k < n ? ' now' : ''); }); var now = host.querySelector('.cb-keys .now'); if (now && now.scrollIntoView && now.parentNode.scrollWidth > now.parentNode.clientWidth) now.parentNode.scrollLeft = now.offsetLeft - 40; }

  var R = {};
  R.say = function (s, ctx) {
    var f = frame(s, ctx, !!s.cube); linkBtn(f, s.link);
    if (s.cube) {
      var v = mk(f.cube, s.cube); f.cap.innerHTML = s.cap || '끌어서 둘러볼 수 있어요.';
      if (s.toggles) {
        f.ctl.innerHTML = '<div class="cb-row c">' + s.toggles.map(function (t, i) { return '<button class="cb-btn sm" data-i="' + i + '">' + t[0] + '</button>'; }).join('') + '</div>';
        f.ctl.querySelectorAll('button').forEach(function (b) { b.onclick = function () { var t = s.toggles[+b.dataset.i]; v.opt('mask', t[1] ? K.M[t[1]] : null); f.cap.textContent = t[1] ? t[0] + ' 조각을 밝게 보여 줘요.' : '모든 조각을 보여 줘요.'; }; });
      }
    }
    return { ready: true };
  };
  R.more = function (s, ctx) { var f = frame(s, ctx, false); f.main.classList.add('cb-more'); linkBtn(f, s.link); return { ready: true }; };
  R.show = function (s, ctx) {
    var f = frame(s, ctx, true), moves = C.parse(s.alg), k = 0, v = mk(f.cube, s);
    f.extra.insertAdjacentHTML('afterbegin', algSpans(moves));
    linkBtn(f, s.link);
    f.ctl.innerHTML = '<div class="cb-row c"><button class="cb-btn go sm" data-a="play">▶ 처음부터 보기</button><button class="cb-btn sm" data-a="step">한 걸음 ▶</button><button class="cb-btn sm" data-a="reset">↺ 처음으로</button></div>';
    function cap(i) { v.hl(i < moves.length ? moves[i] : null); f.cap.innerHTML = i < moves.length ? U.key(moves[i], ' sm') + ' ' + esc(K.mvText(moves[i])) : '끝! 끌어서 둘러보세요.'; if (i >= moves.length) f.mood('wow', true); }
    function reset() { v.set(s.set || C.SOLVED); v.hl(null); k = 0; mark(f.extra, 0, moves.length); f.cap.textContent = '▶을 눌러 보세요.'; }
    reset();
    if (s.speed) v.speed(s.speed);
    f.ctl.querySelector('[data-a=play]').onclick = function () { reset(); v.play(moves, { each: function (i) { k = i; mark(f.extra, i, moves.length); cap(i); }, gap: 160 }).then(function () { if (k === moves.length - 1) { k = moves.length; mark(f.extra, k, moves.length); cap(k); } }); };
    f.ctl.querySelector('[data-a=step]').onclick = function () { if (v.busy()) return; if (k >= moves.length) reset(); var i = k; mark(f.extra, i, moves.length); cap(i); v.play([moves[i]]).then(function () { k = i + 1; mark(f.extra, k, moves.length); if (k >= moves.length) cap(k); }); };
    f.ctl.querySelector('[data-a=reset]').onclick = reset;
    return { ready: true, cleanup: function () { v.stop(); } };
  };
  /* 돌리기 단추 */
  function pad(host, o, press) { /* o.v(): 지금 큐브 화면, o.now(): 지금 할 기호(빛낼 층) */
    var rows = [['U', "U'", 'U2', 'D', "D'", 'D2'], ['R', "R'", 'R2', 'L', "L'", 'L2'], ['F', "F'", 'F2', 'B', "B'", 'B2']];
    var h = '<div class="cb-pad" role="group" aria-label="돌리기 단추">';
    rows.forEach(function (r) { r.forEach(function (m) { h += '<button data-m="' + m + '" style="--f:' + U.FCOL[m[0]] + '" title="' + esc(K.mvText(m)) + '" aria-label="' + esc(P(m) + ' ' + K.mvText(m)) + '"><b>' + P(m) + '</b><small aria-hidden="true">' + U.arrow(m) + '</small></button>'; }); });
    if (o.y) h += '<button class="wide" data-m="y\'" title="' + esc(K.MV["y'"]) + '">⇒ y′ 돌려 잡기</button><button class="wide" data-m="y2" title="' + esc(K.MV.y2) + '">⇔ y2 반 바퀴</button><button class="wide" data-m="y" title="' + esc(K.MV.y) + '">⇐ y 돌려 잡기</button>';
    h += '<span class="lab">키보드: u d r l f b' + (o.y ? ' y' : '') + ' · Shift를 누르고 치면 ′</span></div>';
    host.insertAdjacentHTML('beforeend', h);
    var p = host.querySelector('.cb-pad');
    function lit(m) { var v = o.v && o.v(); if (v) v.hl(m || (o.now && o.now()) || null); }
    p.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () { press(b.dataset.m); };
      b.onpointerenter = function (e) { if (e.pointerType === 'mouse') lit(b.dataset.m); };
      b.onfocus = function () { try { if (b.matches(':focus-visible')) lit(b.dataset.m); } catch (e) { } };
      b.onpointerleave = b.onblur = function () { lit(null); };
    });
    U.keys(function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
      var f = (e.key || '').toLowerCase(); if ('udrlfb'.indexOf(f) < 0 && !(o.y && f === 'y')) return;
      e.preventDefault(); press((f === 'y' ? 'y' : f.toUpperCase()) + (e.shiftKey ? "'" : ''));
    });
    return {
      hint: function (m) { p.querySelectorAll('button').forEach(function (b) { b.classList.toggle('hint', !!m && b.dataset.m === m); }); },
      shake: function () { p.classList.remove('cb-shake'); void p.offsetWidth; p.classList.add('cb-shake'); }
    };
  }
  /* 반 바퀴는 같은 쪽 한 칸 두 번으로도 */
  function sameFace(a, b) { return a[0] === b[0]; }
  R.follow = function (s, ctx) {
    var f = frame(s, ctx, true), moves = C.parse(s.alg), k = 0, half = null, st = s.set || C.SOLVED, v = mk(f.cube, s), wrong = 0, okAll = true;
    f.extra.insertAdjacentHTML('afterbegin', algSpans(moves) + '<div class="cb-msg" aria-live="polite"></div>');
    var msg = f.extra.querySelector('.cb-msg');
    function cap() { f.cap.innerHTML = k < moves.length ? '지금 누를 단추 ' + U.key(half || moves[k], ' sm') + '<br>' + esc(K.mvText(moves[k])) + ' · 빛나는 층이 움직여요' : '다 했어요!'; }
    mark(f.extra, 0, moves.length); cap();
    v.hl(moves[0]);
    var pd = pad(f.ctl, { y: moves.some(function (m) { return m[0] === 'y'; }), v: function () { return v; }, now: function () { return k < moves.length ? (half || moves[k]) : null; } }, function (m) {
      if (k >= moves.length) return;
      var want = moves[k];
      if (half) want = half;
      if (m === want || (want.slice(-1) === '2' && !half && sameFace(m, want) && m.length === (m.slice(-1) === "'" ? 2 : 1))) {
        if (m !== want) { half = m; st = C.apply1(st, m); v.play([m]); msg.className = 'cb-msg'; msg.textContent = '한 번 더!'; return; }
        half = null; st = C.apply1(st, m); v.play([m]); k++; wrong = 0; pd.hint(null); mark(f.extra, k, moves.length); cap(); v.hl(k < moves.length ? moves[k] : null);
        msg.className = 'cb-msg'; msg.textContent = '';
        if (k >= moves.length) { msg.className = 'cb-msg ok'; msg.textContent = '잘했어요! 끝까지 따라 했어요. 🎉'; f.mood('wow'); U.party(30); ctx.score(okAll); ctx.done(); }
      } else {
        wrong++; okAll = false; pd.shake(); f.mood('think', true); msg.className = 'cb-msg bad';
        msg.innerHTML = '지금은 <b>' + P(want) + '</b>예요 — ' + esc(K.mvText(want)) + (wrong >= 2 ? ' (빛나는 단추)' : '');
        if (wrong >= 2) pd.hint(want);
      }
    });
    return { ready: false, cleanup: function () { v.stop(); }, skip: function () { ctx.score(false); } };
  };
  /* ----- 연습(목표까지 내가 돌림) ----- */
  function cornersSolved(st) { return C.FACES.split('').every(function (f) { var a = [0, 2, 6, 8].map(function (i) { return st[C.at(f, i)]; }); return a[0] === a[1] && a[1] === a[2] && a[2] === a[3]; }); }
  function goalFn(g) {
    if (g === 'solved') return C.isSolved;
    if (g === 'mini') return cornersSolved;
    if (g === 'free') return function () { return false; };
    return g;
  }
  R.task = function (s, ctx) {
    var f = frame(s, ctx, true), n = s.n || 1, k = 0, prob, st, hist, hinted, plan = [], v;
    f.extra.insertAdjacentHTML('beforeend', '<div class="cb-row"><b class="cb-tn"></b><span class="cb-sp"></span><span class="cb-cnt"></span></div><div class="cb-note"></div><div class="cb-msg" aria-live="polite"></div><div class="cb-hint"></div>');
    var msg = f.extra.querySelector('.cb-msg'), hb = f.extra.querySelector('.cb-hint');
    f.ctl.innerHTML = '<div class="cb-row c"><button class="cb-btn sm" data-a="hint">💡 힌트</button><button class="cb-btn sm" data-a="undo">↩ 되돌리기</button><button class="cb-btn sm" data-a="reset">🔄 처음 상태로</button>' + '</div>';
    var pd;
    function setProb() {
      for (var tries = 0; tries < 30; tries++) { prob = s.gen(); if (!prob.goal) prob.goal = s.goal; if (prob.goal === 'free' || !goalFn(prob.goal)(prob.set)) break; } /* 섞었는데 이미 목표면 다시 */
      st = prob.set; hist = []; hinted = false; plan = [];
      v = mk(f.cube, { set: st, mini: prob.mini, mask: prob.mask, rx: prob.rx, ry: prob.ry });
      f.extra.querySelector('.cb-tn').textContent = n > 1 ? '문제 ' + (k + 1) + ' / ' + n : '';
      f.extra.querySelector('.cb-note').innerHTML = prob.note ? '<p>' + prob.note + '</p>' : '';
      msg.className = 'cb-msg'; msg.textContent = ''; hb.innerHTML = ''; upd();
      if (prob.goal === 'free') { msg.innerHTML = '<button class="cb-btn go sm" data-a="free">다 만들었어요</button>'; msg.querySelector('button').onclick = finish; }
    }
    function upd() { f.extra.querySelector('.cb-cnt').textContent = (prob.count || prob.record) ? '돌린 횟수 ' + hist.filter(function (m) { return m[0] !== 'y'; }).length + '번' : ''; if (prob.record) f.extra.querySelector('.cb-note').innerHTML = '<p>내 차례: <span class="cb-alg">' + (hist.length ? hist.map(P).join(' ') : '(아직 없음)') + '</span></p>'; }
    var solvedNow = false;
    function finish() {
      solvedNow = true; pd.hint(null); v.hl(null);
      ctx.score(!hinted); f.mood('wow'); U.party(prob.goal === 'free' ? 30 : 44);
      msg.className = 'cb-msg ok'; msg.innerHTML = (prob.goal === 'free' ? '멋진 무늬예요! 차례를 공책에 적고 이름을 붙여 보세요.' : '성공! 🎉' + (prob.count ? ' (' + hist.filter(function (m) { return m[0] !== 'y'; }).length + '번)' : '')) +
        (k + 1 < n ? ' <button class="cb-btn go sm" data-a="more">문제 하나 더 ▶</button>' : '');
      hb.innerHTML = '';
      if (k + 1 < n) msg.querySelector('[data-a=more]').onclick = function () { k++; solvedNow = false; f.mood('hi'); setProb(); };
      else ctx.done();
    }
    function press(m) {
      if (solvedNow) return;
      st = C.apply1(st, m); hist.push(m); v.play([m]);
      if (plan.length) { if (plan[0] === m) plan.shift(); else plan = []; pd.hint(plan[0] || null); v.hl(plan[0] || null); if (!plan.length) hb.querySelector('.cb-now') && (hb.querySelector('.cb-now').textContent = ''); }
      upd();
      var g = goalFn(prob.goal);
      if (g(st)) setTimeout(finish, 350);
    }
    setProb();
    pd = pad(f.ctl, { y: prob.stage !== 'none', v: function () { return v; }, now: function () { return plan[0]; } }, press); /* 도우미 힌트는 y(돌려 잡기)를 쓸 수 있음 */
    f.ctl.querySelector('[data-a=undo]').onclick = function () { if (solvedNow || !hist.length) return; var m = hist.pop(); st = C.apply1(st, C.inv(m)); v.play([C.inv(m)]); plan = []; pd.hint(null); upd(); };
    f.ctl.querySelector('[data-a=reset]').onclick = function () { if (solvedNow) return; st = prob.set; hist = []; plan = []; pd.hint(null); v.set(st); upd(); hb.innerHTML = ''; };
    f.ctl.querySelector('[data-a=hint]').onclick = function () {
      if (solvedNow) return;
      var hi = U.hint(st, prob, hist); hinted = true; f.mood('think', true);
      if (!hi) { hb.innerHTML = '<div class="cb-tip">이미 목표에 가까워요. 큐브를 둘러보세요.</div>'; return; }
      hb.innerHTML = '<div class="cb-box">' + hi.html + (hi.moves && hi.moves.length ? '<div class="cb-row" style="margin-top:6px"><button class="cb-btn sm" data-a="with">👆 같이 돌리기</button><button class="cb-btn sm" data-a="auto">▶ 대신 보여 주기</button><span class="cb-now"></span></div>' : '') + '</div>';
      if (!hi.moves || !hi.moves.length) return;
      hb.querySelector('[data-a=with]').onclick = function () { plan = hi.moves.slice(); pd.hint(plan[0]); v.hl(plan[0]); hb.querySelector('.cb-now').textContent = '빛나는 단추를 차례로 눌러요.'; };
      hb.querySelector('[data-a=auto]').onclick = function () {
        if (v.busy()) return; plan = []; pd.hint(null);
        hi.moves.forEach(function (m) { st = C.apply1(st, m); hist.push(m); }); upd();
        v.play(hi.moves, { gap: 120 }).then(function () { if (goalFn(prob.goal)(st)) finish(); });
      };
    };
    return { ready: false, cleanup: function () { v.stop(); }, skip: function () { ctx.score(false); } };
  };
  R.quiz = function (s, ctx) { return quizRun(s.ids, ctx, false); };
  function quizRun(ids, ctx, exam, onEnd) {
    var f = frame({ h: exam ? '한 번만 고를 수 있어요. 천천히 생각해요!' : '문제를 풀어 볼까요?', text: '' }, ctx, false), k = 0, ok = 0;
    function one() {
      var q = K.Q[ids[k]](), opts = K.R.shuffle(q.opts), tried = false;
      f.extra.innerHTML = '<p class="cb-tn"><b>문제 ' + (k + 1) + ' / ' + ids.length + '</b></p><p class="cb-q">' + q.q + '</p><div class="cb-opts">' +
        opts.map(function (o, i) { return '<button class="cb-opt" data-i="' + i + '" style="--c:' + ['#3F72B8', '#3E9E6E', '#EF9548', '#CC4B4B', '#9A6B00', '#5B4BB5'][i % 6] + '"><span class="cb-ol">' + '①②③④⑤⑥'[i] + '</span><span>' + o + '</span></button>'; }).join('') + '</div><div class="cb-msg" aria-live="polite"></div><div class="cb-why"></div>';
      var msg = f.extra.querySelector('.cb-msg');
      f.extra.querySelectorAll('.cb-opt').forEach(function (b) {
        b.onclick = function () {
          var right = opts[+b.dataset.i] === q.a;
          if (right) {
            if (!tried) { ok++; if (!exam) ctx.score(true); }
            b.classList.add('ok'); f.extra.querySelectorAll('.cb-opt').forEach(function (x) { x.disabled = true; });
            msg.className = 'cb-msg ok'; msg.textContent = tried ? '맞아요.' : '정답! 🎉'; f.mood('wow', true); if (!tried && !exam) U.party(18);
            after();
          } else {
            b.classList.add('bad'); b.disabled = true; f.mood('think', true);
            if (!tried && !exam) ctx.score(false);
            tried = true;
            if (exam) {
              f.extra.querySelectorAll('.cb-opt').forEach(function (x) { x.disabled = true; if (opts[+x.dataset.i] === q.a) x.classList.add('ok'); });
              msg.className = 'cb-msg bad'; msg.textContent = '아쉬워요.'; after();
            } else { msg.className = 'cb-msg bad'; msg.textContent = '다시 생각해 봐요.'; }
          }
        };
      });
      function after() {
        f.extra.querySelector('.cb-why').innerHTML = '<div class="cb-tip">' + q.why + '</div>' + (k + 1 < ids.length ? '<p><button class="cb-btn go sm">문제 ' + (k + 2) + ' ▶</button></p>' : '');
        if (k + 1 < ids.length) f.extra.querySelector('.cb-why button').onclick = function () { k++; one(); };
        else { if (onEnd) onEnd(ok); else ctx.done(); }
      }
    }
    one();
    return { ready: false, skip: function () { } };
  }
  R.hand = function (s, ctx) {
    var f = frame({ h: s.h, text: s.text }, ctx, false);
    f.extra.innerHTML = '<ul class="cb-hand">' + s.list.map(function (t, i) { var key = s.h + '|' + i; return '<li><label><input type="checkbox" data-k="' + esc(key) + '"' + (DB.h[key] ? ' checked' : '') + '><span>' + t + '</span></label></li>'; }).join('') + '</ul><p class="cb-cg">진짜 큐브로 해 보고 표시해요. 표시하지 않아도 이어서 갈 수 있어요.</p>';
    f.extra.querySelectorAll('input').forEach(function (c) { c.onchange = function () { if (c.checked) DB.h[c.dataset.k] = 1; else delete DB.h[c.dataset.k]; save(); }; });
    return { ready: true };
  };
  function endScreen(L, score, body) {
    var r = score.n ? score.ok / score.n : 1, st = r >= .9 ? 3 : r >= .7 ? 2 : 1;
    if ((DB.l[L.id] || 0) < st) { DB.l[L.id] = st; save(); }
    var nx = K.L[L.no] && MAD.lessons.indexOf(K.L[L.no]) >= 0 ? K.L[L.no] : null;
    var h = '<div class="cb-end"><span class="cb-bot cb-botbig cb-hop">' + U.bot('wow') + '</span><div class="cb-big">' + L.no + '차시 끝!</div><div class="cb-stars" aria-label="별 ' + st + '개">' + stars(st) + '</div>' +
      '<p>' + (score.n ? '한 번에 맞힌 것 ' + score.ok + ' / ' + score.n : '') + '</p><p class="cb-cg">' + esc(L.goal) + '</p>' +
      '<div class="cb-row c">' + (nx ? '<button class="cb-btn go" data-a="nx">이어서 ' + nx.no + '차시 ▶</button>' : '<button class="cb-btn go" data-a="exam">✓ ' + MAD.no + '마당 확인 시험 보기</button>') + '<button class="cb-btn" data-a="again">↺ 이 차시 다시</button></div></div>';
    if ((L.more || []).length) h += '<h3 class="cb-h" style="margin-top:18px">🚀 도전 과제 · 빨리 끝낸 친구</h3>' + L.more.map(function (m) { return '<div class="cb-more"><b>' + esc(m.h) + '</b>' + m.text + (m.link ? '<p><a class="cb-btn sm" href="' + m.link[0] + '">' + m.link[1] + '</a></p>' : '') + '</div>'; }).join('');
    body.innerHTML = h; U.party(90);
    var b = body.querySelector('[data-a=nx]'); if (b) b.onclick = function () { lesson(nx.id); };
    b = body.querySelector('[data-a=exam]'); if (b) b.onclick = exam;
    body.querySelector('[data-a=again]').onclick = function () { lesson(L.id); };
  }

  /* ---------- 확인 시험 ---------- */
  function exam() {
    stop(); setHash('exam');
    var pool = K.R.shuffle(MAD.exam).slice(0, 10);
    root.innerHTML = '<div class="cb-les"><div class="cb-lh"><h2 class="cb-lt">' + MAD.no + '마당 확인 시험</h2><button class="cb-btn sm" data-a="list">📋 차시 목록</button></div><p class="cb-cg">10문제 · 힌트 없이 한 번만 고를 수 있어요 · 8문제 이상 맞히면 통과</p><div class="cb-body"></div></div>';
    root.querySelector('[data-a=list]').onclick = list;
    document.body.classList.add('cb-inles');
    var body = root.querySelector('.cb-body');
    quizRun(pool, { body: body, done: function () { }, score: function () { } }, true, function (ok) {
      var pass = ok >= 8; DB.ex[MAD.id] = Math.max(DB.ex[MAD.id] || 0, ok); if (pass) DB.pass[MAD.id] = true; save();
      if (pass) U.party(100);
      body.insertAdjacentHTML('beforeend', '<div class="cb-end" style="margin-top:16px"><span class="cb-bot cb-botbig cb-hop">' + U.bot(pass ? 'wow' : 'think') + '</span><div class="cb-big">' + ok + ' / 10</div><p>' + (pass ? '통과! 이제 당신은 <b>‘' + MAD.rank + '’</b>이에요. 🎉' : '조금만 더! 틀린 차시를 다시 보고 도전해요(8문제 이상이면 통과).') + '</p>' +
        '<div class="cb-row c">' + (pass ? '<button class="cb-btn go" data-a="cert">📜 수료증</button>' : '') + '<button class="cb-btn" data-a="again">↺ 다시 보기</button><button class="cb-btn" data-a="list2">📋 차시 목록</button></div></div>');
      var c = body.querySelector('[data-a=cert]'); if (c) c.onclick = cert;
      body.querySelector('[data-a=again]').onclick = exam; body.querySelector('[data-a=list2]').onclick = list;
    });
  }
  /* ---------- 수료증 ---------- */
  function cert() {
    stop(); setHash('cert');
    var passed = K.MAD.filter(function (m) { return DB.pass[m.id]; });
    document.body.classList.add('cb-inles');
    root.innerHTML = '<div class="cb-les"><div class="cb-lh"><h2 class="cb-lt">📜 수료증</h2><button class="cb-btn sm" data-a="list">📋 차시 목록</button></div>' +
      (passed.length ? '<p>통과한 마당: <b>' + passed.map(function (m) { return m.no + '마당(' + m.rank + ')'; }).join(' · ') + '</b></p><div class="cb-row"><label>이름 <input class="cb-in" maxlength="12" value="' + esc(DB.nm || '') + '"></label><button class="cb-btn go" data-a="print">🖨️ 수료증 인쇄</button></div><p class="cb-cg">A4 가로 한 장으로 인쇄돼요. 이름은 이 기기에만 저장돼요.</p>'
        : '<p>아직 통과한 마당이 없어요. 마당마다 확인 시험(10문제 중 8문제 이상)을 통과하면 수료증을 인쇄할 수 있어요.</p><p><button class="cb-btn go" data-a="exam">✓ ' + MAD.no + '마당 확인 시험 보기</button></p>') + '</div>';
    root.querySelector('[data-a=list]').onclick = list;
    var e = root.querySelector('[data-a=exam]'); if (e) e.onclick = exam;
    var inp = root.querySelector('.cb-in');
    if (inp) {
      inp.oninput = function () { DB.nm = inp.value.trim(); save(); };
      root.querySelector('[data-a=print]').onclick = function () {
        var top = passed[passed.length - 1], all = passed.length === 3, d = new Date();
        U.print('<div class="pg cb-certpg"><div class="cb-cert"><p style="font-size:13pt;letter-spacing:.3em;margin:0">루빅스 큐브 학습관</p><h2>' + (all ? '수 료 증' : '마 당 수 료 증') + '</h2>' +
          '<p style="font-size:24pt;font-weight:800;margin:4mm 0 6mm">' + esc(DB.nm || '　　　　　') + '</p>' +
          '<p>위 학생은 루빅스 큐브 학습관에서 <b>' + passed.map(function (m) { return m.title.replace(/^\d마당 · /, ''); }).join(', ') + '</b> 과정을 마치고<br>확인 시험을 통과하였기에 ‘<b>' + top.rank + '</b>’ 등급과 함께 이 증서를 드립니다.</p>' +
          '<p style="margin-top:10mm">' + d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일</p><p>선생님 ＿＿＿＿＿＿＿＿</p></div></div>', 'cert');
      };
    }
  }

  /* 주소 #l5 · #exam · #cert */
  function route() {
    var h = (location.hash || '').slice(1);
    if (h === 'exam') return exam();
    if (h === 'cert') return cert();
    if (/^l\d+$/.test(h) && MAD.lessons.some(function (l) { return l.id === h; })) return lesson(h);
    list();
  }
  route();
  G.addEventListener('hashchange', function () { var h = (location.hash || '').slice(1); if (h) route(); });
})(window);
