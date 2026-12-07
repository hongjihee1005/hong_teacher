/* 창의수학게임 › 수직선 개구리 (2026-12-05): 연잎이 수직선처럼 놓인 연못에서 개구리가 정해진 만큼씩 뜀
   쉬움: 뛰는 수 카드 하나를 골라 앞으로만 뛰어 목표 연잎에 딱 앉기 · 보통: 앞으로 f칸·뒤로 b칸으로 가장 적게 뛰어 목표에 닿기
   도전: 두(세) 개구리가 0에서 함께 출발 — 처음으로 같이 앉는 연잎(최소공배수)을 골라 맞히기
   그림은 직접 그린 SVG, 뛰는 모습은 포물선(움직임 줄이기 설정이면 바로 옮김) */
(function () {
  'use strict';
  var FROG = [{ nm: '초록', c: '#3E9A3E', d: '#2A6B2A' }, { nm: '주황', c: '#E07B1A', d: '#A3550C' }, { nm: '파랑', c: '#2F7BD0', d: '#1D5494' }];
  var P, ctx, host, lv, busy, solved, timers = [], raf = null;
  var pos, card, jumps, trail, hist, hintStep, moves;          // 쉬움·보통
  var fr, dots, shown, cursor, wrong, presses, nope;          // 도전
  var G = {};                                                  // 그림 자리(geo)

  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t }
  function stop() { timers.forEach(clearTimeout); timers = []; if (raf) cancelAnimationFrame(raf); raf = null; busy = false }
  function calm() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } }
  function alive() { return host && document.body.contains(host) && host.querySelector('.fg-pond') }
  function $(s) { return host.querySelector(s) }
  // 수 뒤의 조사: 받침이 있으면 a, 없으면 b (ㄹ받침이면 rl 자리에 b — '로')
  function batchim(n) { if (n === 0) return 'n'; var d = n % 10; if (d) return [1, 7, 8].indexOf(d) >= 0 ? 'l' : [3, 6].indexOf(d) >= 0 ? 'n' : ''; return 'n' }
  function jo(n, a, b, ro) { var k = batchim(n); return n + (ro ? (k && k !== 'l' ? a : b) : (k ? a : b)) }
  function frogNm(i) { return FROG[i].nm + ' 개구리' }

  /* ---------- 그림 ---------- */
  function frogSvg(i, x, y, s, id) {
    var f = FROG[i];
    return '<g class="fg-frog" id="' + id + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">'
      + '<ellipse cx="-12" cy="-4" rx="8" ry="4.5" fill="' + f.d + '"/><ellipse cx="12" cy="-4" rx="8" ry="4.5" fill="' + f.d + '"/>'
      + '<ellipse cx="0" cy="-14" rx="15" ry="12.5" fill="' + f.c + '"/>'
      + '<ellipse cx="0" cy="-11" rx="9" ry="7.5" fill="#F4F7D9"/>'
      + '<circle cx="-8" cy="-25" r="6.2" fill="' + f.c + '"/><circle cx="8" cy="-25" r="6.2" fill="' + f.c + '"/>'
      + '<circle cx="-8" cy="-25.5" r="4.2" fill="#fff"/><circle cx="8" cy="-25.5" r="4.2" fill="#fff"/>'
      + '<circle cx="-7.2" cy="-25" r="2.1" fill="#1E2420"/><circle cx="8.8" cy="-25" r="2.1" fill="#1E2420"/>'
      + '<path d="M-6 -17.5 Q0 -13.5 6 -17.5" fill="none" stroke="' + f.d + '" stroke-width="1.6" stroke-linecap="round"/>'
      + '<circle cx="-10" cy="-16" r="1.8" fill="#F29BA8" opacity=".8"/><circle cx="10" cy="-16" r="1.8" fill="#F29BA8" opacity=".8"/>'
      + '<ellipse cx="-6" cy="-1.5" rx="4" ry="2.4" fill="' + f.d + '"/><ellipse cx="6" cy="-1.5" rx="4" ry="2.4" fill="' + f.d + '"/></g>';
  }
  function geo() {
    var wrap = $('.fg-pond'), W = Math.max(280, Math.min(1000, wrap.clientWidth || 600)), N = P.N, pad = W < 500 ? 16 : 24;
    var sp = (W - pad * 2) / N, fs = W < 500 ? 13 : 15, need = N >= 10 ? (W < 500 ? 24 : 28) : 18, step = 10;
    [1, 2, 5, 10].some(function (k) { if (sp * k >= need) { step = k; return true } return false });
    var s = W < 500 ? .78 : 1, rx = Math.max(2, Math.min(15, sp * .44)), nf = lv === 'hard' ? P.j.length : 1;
    var frogH = 33 * s, rowGap = frogH + 8, arc = lv === 'hard' ? 34 : 62;
    var lineY = 12 + arc + frogH + (nf - 1) * rowGap + (lv === 'hard' ? 20 : 4);
    var below = lv === 'hard' ? (nf - 1) * 13 + 4 : 0;
    G = { W: W, N: N, pad: pad, sp: sp, fs: fs, step: step, s: s, rx: rx, ry: Math.max(1.6, rx * .48), arc: arc, rowGap: rowGap, lineY: lineY,
      numY: lineY + below + fs + 14, H: lineY + below + fs + 30 };
    return G;
  }
  function X(v) { return G.pad + v * G.sp }
  function frogY(i) { return G.lineY - G.ry - (lv === 'hard' ? 20 : 0) - i * G.rowGap }
  function dotY(i) { return i === 0 ? G.lineY - 13 : G.lineY + 4 + i * 13 }
  function drawPond() {
    if (!alive()) return;
    geo();
    var N = P.N, h = '<svg class="fg-svg" width="' + G.W + '" height="' + G.H + '" viewBox="0 0 ' + G.W + ' ' + G.H + '" role="img" aria-label="0부터 ' + N + '까지 연잎이 놓인 수직선">';
    h += '<rect class="fg-water" x="0" y="0" width="' + G.W + '" height="' + G.H + '" rx="18"/>';
    [[.18, .22], [.62, .14], [.84, .3]].forEach(function (r) { var x = G.W * r[0], y = G.H * r[1]; h += '<path class="fg-wave" d="M' + (x - 22) + ' ' + y + ' q11 -6 22 0 t22 0"/>' });
    var goal = lv === 'hard' ? null : P.t, start = lv === 'hard' ? 0 : P.s;
    // 뛴 자국
    if (lv !== 'hard') trail.forEach(function (tr) {
      var a = X(tr[0]), b = X(tr[1]), m = (a + b) / 2, hh = Math.min(G.arc - 8, 12 + Math.abs(b - a) * .3), y = G.lineY - G.ry - 2;
      h += '<path class="fg-trail' + (tr[1] < tr[0] ? ' fg-back' : '') + '" d="M' + a + ' ' + y + ' Q' + m + ' ' + (y - hh * 2) + ' ' + b + ' ' + y + '"/>';
    });
    // 수직선과 눈금
    h += '<line class="fg-axis" x1="' + (X(0) - 8) + '" y1="' + G.lineY + '" x2="' + (X(N) + 8) + '" y2="' + G.lineY + '"/>';
    for (var v = 0; v <= N; v++) {
      var big = v % 10 === 0 ? 9 : v % 5 === 0 ? 6 : 3.5, x = X(v);
      h += '<line class="fg-tick" x1="' + x + '" y1="' + (G.lineY - big) + '" x2="' + x + '" y2="' + (G.lineY + big) + '"/>';
    }
    if (lv === 'hard' && cursor != null) { var cw = Math.max(12, G.sp); h += '<rect class="fg-cur" x="' + (X(cursor) - cw / 2) + '" y="6" width="' + cw + '" height="' + (G.numY - 10) + '" rx="' + Math.min(6, cw / 2) + '"/>' }
    // 연잎
    for (v = 0; v <= N; v++) {
      x = X(v); var cls = 'fg-pad' + (v === goal ? ' fg-gpad' : '') + (lv === 'hard' && v === cursor ? ' fg-cpad' : '') + (lv === 'hard' && nope[v] ? ' fg-npad' : '');
      var rx = v === goal ? Math.max(G.rx, 9) : G.rx, ry = v === goal ? Math.max(G.ry, 4.5) : G.ry;
      h += '<ellipse class="' + cls + '" cx="' + x + '" cy="' + G.lineY + '" rx="' + rx + '" ry="' + ry + '"/>';
      if (rx >= 7) h += '<path class="fg-notch" d="M' + x + ' ' + G.lineY + ' L' + (x + rx * .95) + ' ' + (G.lineY - ry * .45) + ' L' + (x + rx * .95) + ' ' + (G.lineY + ry * .1) + 'Z"/>';
      if (v === goal) h += '<g class="fg-lotus" transform="translate(' + x + ' ' + (G.lineY - ry + 1) + ')"><path d="M0 0 C-7 -2 -8 -9 -5 -12 C-3 -8 -1 -6 0 -5 C1 -6 3 -8 5 -12 C8 -9 7 -2 0 0Z"/><path class="fg-lotus2" d="M0 -1 C-3 -5 -2 -11 0 -14 C2 -11 3 -5 0 -1Z"/></g>';
    }
    // 수
    var pills = [start]; if (goal != null) pills.push(goal); if (lv === 'hard' && cursor != null) pills.push(cursor);
    var nums = [];
    for (v = 0; v <= N; v += G.step) nums.push(v);
    if (N % G.step && (N % G.step) * G.sp >= 20) nums.push(N);
    nums.forEach(function (v) {
      if (pills.some(function (p) { return p !== v && Math.abs(X(p) - X(v)) < 22 }) || pills.indexOf(v) >= 0) return;
      h += '<text class="fg-num" x="' + X(v) + '" y="' + G.numY + '" font-size="' + G.fs + '">' + v + '</text>';
    });
    function pw(txt) { return Math.max(24, String(txt).length * (G.fs * .62) + 14) }
    function pill(v, cls, txt, dx) {
      var w = pw(txt), x = Math.max(2, Math.min(G.W - w - 2, X(v) - w / 2 + (dx || 0)));
      h += '<g class="' + cls + '"><rect x="' + x + '" y="' + (G.numY - G.fs - 3) + '" width="' + w + '" height="' + (G.fs + 9) + '" rx="' + ((G.fs + 9) / 2) + '"/><text x="' + (x + w / 2) + '" y="' + G.numY + '" font-size="' + G.fs + '">' + txt + '</text></g>';
    }
    if (lv !== 'hard') {   // 출발과 목표가 가까우면 두 이름표를 서로 밀어 겹치지 않게
      var gap = (pw(start) + pw(goal)) / 2 + 3 - Math.abs(X(goal) - X(start)), sd = goal > start ? -1 : 1, push = gap > 0 ? gap / 2 : 0;
      pill(start, 'fg-spill', start, sd * push); pill(goal, 'fg-gpill', goal, -sd * push);
    }
    else { pill(0, 'fg-spill', 0); if (cursor != null && cursor !== 0) pill(cursor, 'fg-cpill', cursor) }
    // 도전: 개구리마다 앉은 연잎에 점
    if (lv === 'hard') {
      P.j.forEach(function (j, i) {
        Object.keys(dots[i]).forEach(function (k) { h += '<circle class="fg-dot" cx="' + X(+k) + '" cy="' + dotY(i) + '" r="' + Math.max(3, Math.min(5.5, G.sp * .4)) + '" fill="' + FROG[i].c + '"/>' });
      });
      Object.keys(nope).forEach(function (k) { var x = X(+k), y = G.lineY; h += '<path class="fg-x" d="M' + (x - 4) + ' ' + (y - 4) + ' l8 8 M' + (x + 4) + ' ' + (y - 4) + ' l-8 8"/>' });
    }
    // 개구리
    if (lv === 'hard') for (var i = P.j.length - 1; i >= 0; i--) h += frogSvg(i, X(fr[i]), frogY(i), G.s, 'fgF' + i);
    else h += frogSvg(0, X(pos), frogY(0), G.s, 'fgF0');
    h += '</svg>';
    $('.fg-pond').innerHTML = h;
  }
  // 포물선으로 뛰기: list = [[개구리, 처음,끝], …]
  function hop(list, cb) {
    if (calm() || !list.length) { cb(); return }
    busy = true;
    var els = list.map(function (m) { return $('#fgF' + m[0]) }), t0 = null, dur = lv === 'hard' ? 460 : 420;
    function f(ts) {
      if (!alive()) { busy = false; raf = null; return }
      if (t0 === null) t0 = ts;
      var u = Math.min(1, (ts - t0) / dur);
      list.forEach(function (m, k) {
        var a = X(m[1]), b = X(m[2]), hh = Math.min(G.arc - 4, 14 + Math.abs(b - a) * .35), x = a + (b - a) * u, y = frogY(m[0]) - hh * 4 * u * (1 - u);
        if (els[k]) els[k].setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + G.s + ')');
      });
      if (u < 1) raf = requestAnimationFrame(f); else { raf = null; busy = false; cb() }
    }
    raf = requestAnimationFrame(f);
  }
  function shake(sel) { var el = $(sel); if (!el) return; el.classList.remove('fg-shk'); void el.offsetWidth; el.classList.add('fg-shk') }

  /* ---------- 쉬움 ---------- */
  function easyHtml() {
    return '<p class="fg-goal">개구리를 <b class="fg-gnum">목표 ' + P.t + '</b> 연잎에 딱 앉혀요. <span class="fg-from">출발 ' + P.s + '</span></p>'
      + '<div class="fg-pond"></div>'
      + '<div class="fg-cards" role="group" aria-label="뛰는 수 카드">' + P.c.map(function (c) { return '<button type="button" class="fg-card" data-c="' + c + '" aria-pressed="false"><b>' + c + '</b><small>칸씩</small></button>' }).join('') + '</div>'
      + '<div class="fg-bar"><span class="fg-stat" id="fgStat"></span><button type="button" class="fg-go" id="fgJump">폴짝!</button></div>'
      + '<p class="fg-tip">카드를 하나 고르고 ‘폴짝!’(스페이스 키)을 눌러요. 개구리는 고른 수만큼씩 앞으로만 뛰어요.</p>';
  }
  function easyStat() {
    $('#fgStat').innerHTML = '지금 <b>' + pos + '</b> · 뛴 횟수 <b>' + jumps + '</b>번';
    host.querySelectorAll('.fg-card').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.c === card)) });
  }
  function easyCard(c) {
    if (busy || solved) return;
    if (card !== c) { card = c; if (pos !== P.s) { pos = P.s; trail = []; ctx.msg('카드를 바꾸면 출발 연잎 ' + jo(P.s, '에서', '에서') + ' 다시 뛰어요.'); drawPond() } else ctx.msg('') }
    easyStat();
  }
  function easyJump(cb) {
    if (busy || solved) return;
    if (!card) { ctx.msg('먼저 뛰는 수 카드를 하나 골라요.', 'bad'); shake('.fg-cards'); return }
    var a = pos, b = pos + card; jumps++;
    hop([[0, a, b]], function () {
      pos = b; trail.push([a, b]); drawPond(); easyStat();
      if (pos === P.t) {
        solved = true; ctx.msg('');
        var f = P.s ? P.s + ' + ' + card + ' × ' + P.k + ' = ' + P.t : card + ' × ' + P.k + ' = ' + P.t;
        ctx.done((cb ? '이렇게 ' : '딱 닿았어요! ') + card + '칸씩 ' + P.k + '번 뛰었어요. <span class="fg-nw">(' + f + ')</span>' + (cb ? '' : ' · 뛴 횟수 모두 ' + jumps + '번'), jumps);
        return;
      }
      if (pos > P.t) {
        ctx.msg(jo(pos, '에', '에') + ' 앉았어요. 목표 ' + jo(P.t, '을', '를') + ' 지나쳤어요! 출발 연잎으로 돌아가요.', 'bad');
        busy = true;
        later(function () { busy = false; if (!alive()) return; pos = P.s; trail = []; drawPond(); easyStat() }, 1300);
        return;
      }
      ctx.msg(''); if (cb) cb();
    });
  }

  /* ---------- 보통 ---------- */
  function normalHtml() {
    return '<p class="fg-goal">개구리를 <b class="fg-gnum">목표 ' + P.t + '</b> 연잎으로! <span class="fg-from">가장 적은 횟수 <b>' + P.m + '번</b></span></p>'
      + '<div class="fg-pond"></div>'
      + '<div class="fg-moves"><button type="button" class="fg-mv fg-bk" data-d="-1">◀ 뒤로 ' + P.b + '칸</button><button type="button" class="fg-mv" data-d="1">앞으로 ' + P.f + '칸 ▶</button></div>'
      + '<div class="fg-bar"><span class="fg-stat" id="fgStat"></span><button type="button" class="fg-btn" id="fgUndo">한 번 되돌리기</button></div>'
      + '<p class="fg-tip">← → 키로도 뛸 수 있어요. 0보다 작거나 ' + P.N + '보다 큰 곳으로는 갈 수 없어요.</p>';
  }
  function normalStat() {
    $('#fgStat').innerHTML = '지금 <b>' + pos + '</b> · 뛴 횟수 <b>' + moves + '</b>번';
    var u = $('#fgUndo'); if (u) u.disabled = !hist.length || solved || busy;
  }
  function route(from) {   // 여기서 목표까지 가장 적은 횟수와 첫 번째로 뛸 방향(앞으로 먼저 살핌)
    var d = {}, first = {}, q = [from]; d[from] = 0;
    while (q.length) {
      var u = q.shift(); if (u === P.t) return { n: d[u], dir: first[u] };
      [[1, u + P.f], [-1, u - P.b]].forEach(function (m) {
        var v = m[1]; if (v < 0 || v > P.N || v in d) return;
        d[v] = d[u] + 1; first[v] = u === from ? m[0] : first[u]; q.push(v);
      });
    }
    return null;
  }
  function normalMove(dir, auto, cb) {
    if (busy || solved) return;
    var a = pos, b = pos + (dir > 0 ? P.f : -P.b);
    if (b < 0) { ctx.msg('0보다 작은 곳으로는 갈 수 없어요.', 'bad'); shake('.fg-bk'); return }
    if (b > P.N) { ctx.msg(P.N + '보다 큰 곳으로는 갈 수 없어요.', 'bad'); shake('.fg-mv[data-d="1"]'); return }
    hist.push(a); moves++; clearHint();
    hop([[0, a, b]], function () {
      pos = b; trail.push([a, b]); drawPond(); normalStat();
      if (pos === P.t) {
        solved = true; normalStat(); ctx.msg('');
        ctx.done(auto ? '이렇게 ' + P.m + '번 만에 닿을 수 있어요.' : moves + '번 만에 목표에 닿았어요! (가장 적은 횟수 ' + P.m + '번)' + (moves === P.m ? ' 가장 적은 횟수로 해냈어요!' : ''), moves);
        return;
      }
      if (!auto) ctx.msg(''); if (cb) cb();
    });
  }
  function clearHint() { host.querySelectorAll('.fg-hint').forEach(function (e) { e.classList.remove('fg-hint') }) }

  /* ---------- 도전 ---------- */
  function hardHtml() {
    var n = P.j.length;
    return '<div class="fg-legend">' + P.j.map(function (j, i) { return '<span class="fg-chip" style="--fc:' + FROG[i].c + '"><svg viewBox="-17 -33 34 35" width="26" height="27" aria-hidden="true">' + frogSvg(i, 0, 0, 1, 'fgL' + i) + '</svg>' + frogNm(i) + ' <b>' + j + '칸씩</b></span>' }).join('') + '</div>'
      + '<p class="fg-goal">' + (n === 2 ? '두' : '세') + ' 개구리가 0에서 함께 출발해요. 0 말고 <b>처음으로 모두 같이 앉는 연잎</b>은 어디일까요?</p>'
      + '<div class="fg-pond"></div>'
      + '<div class="fg-pick"><button type="button" class="fg-btn fg-arr" data-k="-1" aria-label="왼쪽 연잎"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10.5 2.5 5 8l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span class="fg-sel">고른 연잎 <b id="fgSel">?</b></span><button type="button" class="fg-btn fg-arr" data-k="1" aria-label="오른쪽 연잎"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M5.5 2.5 11 8l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="fg-go" id="fgOk" disabled>이 연잎이에요!</button></div>'
      + '<div class="fg-bar"><span class="fg-stat" id="fgStat"></span><button type="button" class="fg-btn" id="fgAll">함께 한 번 뛰기</button></div>'
      + '<p class="fg-tip">연잎을 누르거나 ← → 키로 고르고 ‘이 연잎이에요!’(Enter)를 눌러요. ‘함께 한 번 뛰기’(스페이스 키)로 따라가 볼 수도 있어요. 개구리가 앉은 연잎에는 그 개구리 색 점이 남아요.</p>';
  }
  function hardStat() {
    $('#fgStat').innerHTML = '틀린 횟수 <b>' + wrong + '</b> · 함께 뛴 횟수 <b>' + presses + '</b>';
    $('#fgSel').textContent = cursor == null ? '?' : cursor;
    $('#fgOk').disabled = cursor == null || solved || busy;
  }
  function setCursor(v) { if (solved || busy) return; cursor = Math.max(0, Math.min(P.N, v)); drawPond(); hardStat() }
  function hardAll(auto, cb) {
    if (busy || solved) return;
    var list = [];
    P.j.forEach(function (j, i) { if (fr[i] + j <= P.N && (!auto || fr[i] < P.a)) list.push([i, fr[i], fr[i] + j]) });
    if (!list.length) { if (!auto) ctx.msg('더 뛸 연잎이 없어요. 점을 보고 생각해 봐요.', 'bad'); if (cb) cb(); return }
    if (!auto) presses++;
    hop(list, function () {
      list.forEach(function (m) { fr[m[0]] = m[2]; dots[m[0]][m[2]] = 1 });
      var stay = P.j.map(function (j, i) { return i }).filter(function (i) { return !list.some(function (m) { return m[0] === i }) });
      if (!auto) ctx.msg(stay.length ? stay.map(frogNm).join(', ') + '는 ' + P.N + '보다 멀리 갈 수 없어 그 자리에 있어요.' : '');
      drawPond(); hardStat(); if (cb) cb();
    });
  }
  function hardOk() {
    if (busy || solved || cursor == null) return;
    var x = cursor;
    if (x === 0) { ctx.msg('0은 함께 출발한 연잎이에요. 0 말고 찾아요.', 'bad'); return }
    var on = [], off = [];
    P.j.forEach(function (j, i) { (x % j === 0 ? on : off).push(i) });
    if (!off.length && x === P.a) {
      solved = true; P.j.forEach(function (j, i) { for (var v = j; v <= P.N; v += j) dots[i][v] = 1 }); drawPond(); hardStat();
      ctx.done('정답! 처음으로 모두 같이 앉는 연잎은 ' + jo(x, '이에요', '예요') + '. ' + jo(x, '은', '는') + ' ' + P.j.join(', ') + '의 최소공배수예요. (기록 = 틀린 횟수 + 함께 뛴 횟수: ' + (wrong + presses) + ', 생각만으로 바로 맞히면 0)', wrong + presses);
      return;
    }
    wrong++; nope[x] = 1;
    if (!off.length) ctx.msg('모든 개구리가 ' + jo(x, '에', '에') + ' 앉아요. 그런데 그보다 먼저 모두 같이 앉는 연잎이 있어요!', 'bad');
    else if (!on.length) ctx.msg(jo(x, '에는', '에는') + ' 어느 개구리도 앉지 않아요.', 'bad');
    else ctx.msg(jo(x, '에는', '에는') + ' ' + on.map(frogNm).join(', ') + '만 앉아요. ' + off.map(frogNm).join(', ') + '는 앉지 않아요.', 'bad');
    drawPond(); hardStat();
  }

  /* ---------- 공통 ---------- */
  function onKey(e) {
    if (!alive() || solved) return;
    var tg = (e.target || {}).tagName || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tg)) return;
    var onBtn = tg === 'BUTTON';
    if (e.key === ' ' || e.key === 'Spacebar') {
      if (onBtn) return; e.preventDefault();
      if (lv === 'easy') easyJump(); else if (lv === 'hard') hardAll();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      var d = e.key === 'ArrowRight' ? 1 : -1;
      if (lv === 'normal') { e.preventDefault(); normalMove(d) }
      else if (lv === 'hard') { e.preventDefault(); setCursor(cursor == null ? (d > 0 ? 1 : P.N) : cursor + d) }
    } else if (e.key === 'Enter' && lv === 'hard' && !onBtn) { e.preventDefault(); hardOk() }
  }
  document.addEventListener('keydown', onKey);
  var rz = null;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (alive() && !busy) drawPond() }, 120) });

  window.CRG = {
    render: function (h, p, c) {
      stop(); host = h; P = p; ctx = c; lv = c.level.id; solved = false; hintStep = 0;
      if (lv === 'hard') {
        fr = P.j.map(function () { return 0 }); dots = P.j.map(function () { return {} }); shown = 0; cursor = null; wrong = 0; presses = 0; nope = {};
        host.innerHTML = hardHtml(); drawPond(); hardStat();
      } else {
        pos = P.s; card = null; jumps = 0; trail = []; hist = []; moves = 0;
        host.innerHTML = lv === 'easy' ? easyHtml() : normalHtml(); drawPond();
        if (lv === 'easy') easyStat(); else normalStat();
      }
      host.onclick = function (e) {
        var b;
        if ((b = e.target.closest('.fg-card'))) return easyCard(+b.dataset.c);
        if (e.target.closest('#fgJump')) return easyJump();
        if ((b = e.target.closest('.fg-mv'))) return normalMove(+b.dataset.d);
        if (e.target.closest('#fgUndo')) {
          if (busy || solved || !hist.length) return;
          pos = hist.pop(); trail.pop(); moves++; clearHint(); ctx.msg('되돌리기도 한 번 뛴 것으로 세요.'); drawPond(); normalStat(); return;
        }
        if ((b = e.target.closest('.fg-arr'))) return setCursor(cursor == null ? (+b.dataset.k > 0 ? 1 : P.N) : cursor + +b.dataset.k);
        if (e.target.closest('#fgOk')) return hardOk();
        if (e.target.closest('#fgAll')) return hardAll();
      };
      if (lv === 'hard') host.querySelector('.fg-pond').onpointerdown = function (e) {
        var svg = e.currentTarget.querySelector('svg'); if (!svg) return;
        var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * (G.W / r.width);
        setCursor(Math.round((x - G.pad) / G.sp));
      };
    },
    hint: function () {
      if (solved || busy) return false;
      if (lv === 'easy') {
        var d = P.t - P.s;
        if (hintStep === 0) { hintStep = 1; ctx.msg('💡 ' + (P.s ? '출발 ' + jo(P.s, '에서', '에서') + ' 목표 ' + jo(P.t, '까지는', '까지는') + ' ' + d + '칸이에요.' : '목표까지 ' + d + '칸이에요.') + ' 카드의 수만큼씩 뛰어 세어 ' + jo(d, '에', '에') + ' 딱 맞는 카드를 찾아요.'); return true }
        if (hintStep === 1) { hintStep = 2; var el = host.querySelector('.fg-card[data-c="' + P.a + '"]'); if (el) el.classList.add('fg-hint'); ctx.msg('💡 반짝이는 카드로 뛰면 목표에 딱 닿아요.'); return true }
        return false;
      }
      if (lv === 'normal') {
        var r = route(pos);
        if (!r) { ctx.msg('💡 여기서는 목표에 닿을 수 없어요. ‘한 번 되돌리기’나 ‘처음부터’로 다시 해 봐요.'); return true }
        clearHint(); var bt = host.querySelector('.fg-mv[data-d="' + r.dir + '"]'); if (bt) bt.classList.add('fg-hint');
        ctx.msg('💡 이번에는 <b>' + (r.dir > 0 ? '앞으로 ' + P.f : '뒤로 ' + P.b) + '칸</b> 뛰어 보세요. (여기서부터 가장 적게 ' + r.n + '번)');
        return true;
      }
      if (shown < P.j.length) {
        var i = shown++, j = P.j[i], list = [];
        for (var v = j; v <= P.N; v += j) { dots[i][v] = 1; list.push(v) }
        drawPond();
        ctx.msg('💡 ' + frogNm(i) + '가 앉는 연잎을 모두 점으로 보여 줄게요: ' + list.slice(0, 5).join(', ') + (list.length > 5 ? ', …' : '') + ' (' + j + '의 배수)');
        return true;
      }
      if (hintStep === 0) { hintStep = 1; ctx.msg('💡 모든 개구리의 점이 한 연잎에 함께 모인 곳 가운데 0에서 가장 가까운 곳을 찾아요.'); return true }
      return false;
    },
    reveal: function () {
      if (solved) return;
      stop(); var gap = calm() ? 60 : 520;
      if (lv === 'easy') {
        card = P.a; pos = P.s; trail = []; jumps = 0; drawPond(); easyStat(); ctx.msg(P.a + '칸씩 뛰는 카드로 뛰어 볼게요…');
        (function go() { later(function () { if (alive() && !solved) easyJump(go) }, gap) })();
      } else if (lv === 'normal') {
        moves = 0; hist = []; pos = P.s; trail = []; drawPond(); normalStat(); clearHint();
        ctx.msg('가장 적은 횟수로 가는 방법을 보여 줄게요…');
        (function go() { later(function () { if (!alive() || solved) return; var r = route(pos); if (r) normalMove(r.dir, true, go) }, gap) })();
      } else {
        P.j.forEach(function (j, i) { for (var v = j; v <= P.N; v += j) dots[i][v] = 1 });
        cursor = null; drawPond(); hardStat(); ctx.msg('개구리들이 처음으로 모두 같이 앉는 연잎까지 뛰어 볼게요…');
        (function go() {
          later(function () {
            if (!alive() || solved) return;
            if (fr.every(function (x) { return x === P.a })) { cursor = P.a; drawPond(); solved = true; hardStat(); ctx.done('처음으로 모두 같이 앉는 연잎은 ' + jo(P.a, '이에요', '예요') + '. (' + P.j.join(', ') + '의 최소공배수)', wrong + presses); return }
            hardAll(true, go);
          }, calm() ? 0 : 380);
        })();
      }
    }
  };
})();
