/* 창의수학게임 › 거울 대칭 그림: 반쪽 그림을 보고 나머지를 칠해 대칭인 그림을 완성
   문제 {t, nm, w, h, a:[줄]} — t: v 세로 거울 · h 가로 거울 · r 반 바퀴 돌리기 · vh 대칭축 두 개 · p 대칭의 중심
   주어진 부분(giv)은 누를 수 없고, 나머지 칸을 눌러(끌어서 여러 칸) 칠하고 지움. 키보드: 방향키·Space·Enter.
   기록 = 고친 칸 수(칠한 칸을 지운 수 — 잘못 칠한 칸은 지워야 완성되므로 함께 셈) */
(function () {
  'use strict';
  var P, ctx, host, W, H, T, ans, paint, fixes, solved, auto = null, cur = 0, drag = null, mark = {}, warned = false;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HARD = function () { return T === 'vh' || T === 'p' };
  function giv(i) { var r = Math.floor(i / W), c = i % W; return T === 'h' ? r < H / 2 : T === 'vh' ? r < H / 2 && c < W / 2 : c < W / 2 }
  function src(i) {   // 칠할 칸 i와 짝이 되는 주어진 칸
    var r = Math.floor(i / W), c = i % W;
    if (T === 'v') c = W - 1 - c; else if (T === 'h') r = H - 1 - r;
    else if (T === 'vh') { if (r >= H / 2) r = H - 1 - r; if (c >= W / 2) c = W - 1 - c }
    else { r = H - 1 - r; c = W - 1 - c }
    return r * W + c;
  }
  function dist(i) {   // 거울 선·가운데 점에서 가까운 차례
    var r = Math.floor(i / W) + .5 - H / 2, c = i % W + .5 - W / 2;
    if (T === 'v') return Math.abs(c) * 100 + Math.abs(r);
    if (T === 'h') return Math.abs(r) * 100 + Math.abs(c);
    if (T === 'vh') return Math.min(Math.abs(r), Math.abs(c)) * 100 + Math.max(Math.abs(r), Math.abs(c));
    return r * r + c * c;
  }
  function wrong() { var o = []; for (var i = 0; i < W * H; i++) if (!giv(i) && paint[i] && !ans[i]) o.push(i); return o }
  function missing() { var o = []; for (var i = 0; i < W * H; i++) if (!giv(i) && !paint[i] && ans[i]) o.push(i); return o.sort(function (a, b) { return dist(a) - dist(b) }) }
  function need() { var k = 0; for (var i = 0; i < W * H; i++) if (!giv(i) && ans[i]) k++; return k }
  function nameLine() { return HARD() ? '대칭축' : '거울 선' }
  function goal() {
    return {
      v: '굵은 <b>세로 거울 선</b>에 비춘 것처럼 오른쪽을 칠해 그림을 완성해요.',
      h: '굵은 <b>가로 거울 선</b>에 비춘 것처럼 아래쪽을 칠해 그림을 완성해요.',
      r: '<b>가운데 점</b>을 중심으로 <b>반 바퀴(180°)</b> 돌린 모양이 되게 오른쪽을 칠해요.',
      vh: '<b>대칭축</b> 두 개에 대하여 <b>선대칭도형</b>이 되게 나머지 세 부분을 칠해요.',
      p: '빨간 점을 <b>대칭의 중심</b>으로 하는 <b>점대칭도형</b>이 되게 오른쪽을 칠해요.'
    }[T];
  }
  function overlay() {   // 거울 선·가운데 점(칸 좌표, 판과 같은 비율)
    var s = '<svg class="mr-ov" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">';
    var ln = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="mr-ax" vector-effect="non-scaling-stroke"/>' };
    if (T === 'v' || T === 'vh') s += ln(W / 2, -.0, W / 2, H);
    if (T === 'h' || T === 'vh') s += ln(0, H / 2, W, H / 2);
    if (T === 'r' || T === 'p') s += '<circle cx="' + W / 2 + '" cy="' + H / 2 + '" r=".28" class="mr-pt"/>';
    return s + '</svg>';
  }
  function draw() {
    var h = '<p class="mr-goal">' + goal() + '</p><div class="mr-view"><div class="mr-zoom" hidden><button type="button" class="mr-zb" data-z="big"></button><button type="button" class="mr-zb" data-z="side"></button></div><div class="mr-wrap" style="--w:' + W + ';--h:' + H + '"><div class="mr-board" role="grid" aria-label="모눈 판">';
    for (var i = 0; i < W * H; i++) h += '<button type="button" class="mr-c' + (giv(i) ? ' mr-g' : '') + '" data-i="' + i + '" tabindex="-1"></button>';
    h += '</div>' + overlay() + '</div></div>'
      + '<div class="mr-bar"><span class="mr-cnt">칠할 칸 <b id="mrLeft">0</b>개 남음</span><span class="mr-cnt">고친 칸 <b id="mrFix">0</b>개</span>'
      + '<span class="mr-keys"><span class="mr-key"><i class="mr-k mr-kg"></i>처음 그림</span><span class="mr-key"><i class="mr-k mr-ka"></i>칠하는 곳</span></span></div>'
      + '<p class="mr-tip">칸을 눌러 칠하고, 다시 누르면 지워요. 눌러서 끌면 여러 칸을 한꺼번에 칠해요. 키보드: 방향키로 옮기고 Space·Enter로 칠해요.</p>';
    host.innerHTML = h; show();
  }
  /* 휴대폰: 판 전체를 보이면 한 칸이 43px보다 작을 때 '칸 크게'(46px, 넘치는 쪽은 단추로 왼쪽·오른쪽을 바꿔 봄) */
  var big = false, side = 1; try { big = localStorage.getItem('hj-mirror-big') === '1' } catch (e) {}
  function size() {
    var v = host && host.querySelector('.mr-view'); if (!v) return;
    var w = v.querySelector('.mr-wrap'), z = v.querySelector('.mr-zoom'), room = v.clientWidth, small = window.innerWidth <= 640 && room / W < 43, on = small && big, over = on ? Math.max(0, W * 46 - room) : 0;
    z.hidden = !small; v.classList.toggle('mr-big', on);
    w.style.width = on ? W * 46 + 'px' : ''; w.style.marginLeft = on ? (over ? -side * over : (room - W * 46) / 2) + 'px' : '';
    z.children[0].textContent = on ? '전체 보기' : '칸 크게'; z.children[1].hidden = !over; z.children[1].textContent = side ? '◀ 왼쪽 보기' : '오른쪽 보기 ▶';
  }
  function zoom(e) {
    var b = e.target.closest('.mr-zb'); if (!b) return;
    if (b.dataset.z === 'big') { big = !big; side = 1; try { localStorage.setItem('hj-mirror-big', big ? '1' : '0') } catch (x) {} } else side = side ? 0 : 1;
    size();
  }
  function see(i) { var c = i % W; if (host.querySelector('.mr-big')) { var n = Math.floor(host.querySelector('.mr-view').clientWidth / 46); if (c < W - n) side = 0; else if (c >= n) side = 1; size() } }   // 힌트 칸이 보이는 쪽으로
  window.addEventListener('resize', size);
  function show() {
    var els = host.querySelectorAll('.mr-c'), left = 0;
    for (var i = 0; i < els.length; i++) {
      var el = els[i], g = giv(i), on = g ? ans[i] : paint[i];
      el.classList.toggle('mr-on', !!on); el.classList.toggle('mr-bad', mark[i] === 'bad');
      el.classList.toggle('mr-hint', mark[i] === 'hint'); el.classList.toggle('mr-src', mark[i] === 'src');
      el.tabIndex = i === cur ? 0 : -1;
      el.setAttribute('aria-label', (Math.floor(i / W) + 1) + '줄 ' + (i % W + 1) + '번째 칸, ' + (g ? '처음 그림 ' : '') + (on ? '칠함' : '빈칸'));
      if (g) el.setAttribute('aria-disabled', 'true');
      if (!g && ans[i] && !paint[i]) left++;
    }
    var e = host.querySelector('#mrLeft'); if (e) e.textContent = left;
    e = host.querySelector('#mrFix'); if (e) e.textContent = fixes;
  }
  function set(i, v, byAuto) {
    if (solved || giv(i) || !!paint[i] === v) return;
    if (!v && !byAuto) fixes++;
    paint[i] = v; if (mark[i]) delete mark[i];
    if (!byAuto) { for (var k in mark) if (mark[k] === 'src' || mark[k] === 'hint') delete mark[k] }
  }
  function after(byAuto) {
    show();
    var miss = missing().length, bad = wrong().length;
    if (!miss && !bad) {
      solved = true; if (auto) { clearInterval(auto); auto = null }
      var think = T === 'v' || T === 'h' ? '생각해 봐요: ' + nameLine() + '에서 떨어진 칸 수가 양쪽이 같았나요?'
        : T === 'vh' ? '생각해 봐요: 대칭축으로 접으면 양쪽이 완전히 겹쳐요. 대칭축 두 개로 모두 접어 볼 수 있나요?'
        : '생각해 봐요: 한 칸에서 ' + (HARD() ? '대칭의 중심' : '가운데 점') + '을 지나 같은 거리만큼 반대쪽으로 가면 짝이 되는 칸이 나와요.';
      ctx.done((byAuto ? '이렇게 칠하면 완성이에요. ' : '') + '‘' + P.nm + '’ 그림이 완성되었어요!' + (!byAuto && !fixes ? ' 한 번도 고치지 않았어요!' : '')
        + '<br><small class="mr-think">' + think + '</small>', fixes);
    } else if (!byAuto && !miss && bad && !warned) {
      warned = true; ctx.msg('칠해야 할 칸은 다 칠했어요. 그런데 칠하지 않아야 할 칸이 ' + bad + '개 있어요.', 'bad');
    }
  }
  function cellAt(x, y) { var el = document.elementFromPoint(x, y); el = el && el.closest && el.closest('.mr-c'); return el && host.contains(el) ? el : null }
  function down(e) {
    if (solved || auto) return;
    var el = e.target.closest('.mr-c'); if (!el) return;
    var i = +el.dataset.i; cur = i;
    if (giv(i)) { ctx.msg('이 칸은 처음부터 있던 그림이에요. 색이 옅은 쪽 칸을 칠해요.'); show(); return }
    e.preventDefault(); ctx.msg('');
    drag = { v: !paint[i], id: e.pointerId, last: i }; set(i, drag.v); after();
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var el = cellAt(e.clientX, e.clientY); if (!el) return;
    var i = +el.dataset.i; if (i === drag.last) return; drag.last = i;
    if (!giv(i)) { set(i, drag.v); after() }
  }
  function up() { drag = null }
  function focusCell(i) { cur = i; show(); var el = host.querySelector('.mr-c[data-i="' + i + '"]'); if (el) el.focus() }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.mr-board')) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var inGrid = e.target && e.target.closest && e.target.closest('.mr-board');
    if ((e.key === ' ' || e.key === 'Enter') && inGrid) {
      e.preventDefault(); if (solved || auto) return;
      if (giv(cur)) { ctx.msg('이 칸은 처음부터 있던 그림이에요. 색이 옅은 쪽 칸을 칠해요.'); return }
      ctx.msg(''); set(cur, !paint[cur]); after(); return;
    }
    var d = { ArrowUp: -W, ArrowDown: W, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d === undefined) return;
    e.preventDefault();
    if (!inGrid) return focusCell(cur);
    var r = Math.floor(cur / W), c = cur % W;
    if (d === -1 && c === 0 || d === 1 && c === W - 1 || d === -W && r === 0 || d === W && r === H - 1) return;
    focusCell(cur + d);
  }
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  window.CRG = {
    render: function (h, p, c) {
      if (auto) { clearInterval(auto); auto = null }
      host = h; P = p; ctx = c; W = p.w; H = p.h; T = p.t; ans = []; paint = [];
      p.a.forEach(function (row) { for (var k = 0; k < row.length; k++) { ans.push(row[k] === '#'); paint.push(false) } });
      fixes = 0; solved = false; mark = {}; warned = false; drag = null;
      cur = 0; for (var i = 0; i < W * H; i++) if (!giv(i)) { cur = i; break }
      side = 1; draw(); size();
      host.querySelector('.mr-zoom').addEventListener('click', zoom);
      var b = host.querySelector('.mr-board');
      b.addEventListener('pointerdown', down); b.addEventListener('pointermove', move);
    },
    hint: function () {
      if (solved || auto) return false;
      mark = {};
      var bad = wrong();
      if (bad.length) { bad.sort(function (a, b) { return dist(a) - dist(b) }); mark[bad[0]] = 'bad'; see(bad[0]); show(); ctx.msg('💡 빨간 테두리 칸은 칠하지 않아야 해요. 눌러서 지워 보세요.'); return true }
      var m = missing(); if (!m.length) return false;
      mark[m[0]] = 'hint'; mark[src(m[0])] = 'src'; see(m[0]); show();
      ctx.msg('💡 반짝이는 칸을 칠해야 해요. 점선 칸과 짝이에요 — ' + (T === 'r' || T === 'p' ? (HARD() ? '대칭의 중심' : '가운데 점') + '에서 떨어진 거리' : nameLine() + '에서 떨어진 칸 수') + '를 견주어 보세요.');
      return true;
    },
    reveal: function () {
      if (solved || auto) return;
      mark = {}; var steps = wrong().map(function (i) { return [i, false] }).concat(missing().map(function (i) { return [i, true] }));
      ctx.msg((T === 'r' || T === 'p' ? (HARD() ? '대칭의 중심' : '가운데 점') : nameLine()) + '에서 가까운 칸부터 칠해 볼게요…');
      var k = 0, per = Math.max(1, Math.ceil(steps.length / 30));
      if (still) { steps.forEach(function (s) { set(s[0], s[1], true) }); return after(true) }
      auto = setInterval(function () {
        if (!document.body.contains(host)) { clearInterval(auto); auto = null; return }
        for (var j = 0; j < per && k < steps.length; j++, k++) set(steps[k][0], steps[k][1], true);
        if (k >= steps.length) { clearInterval(auto); auto = null; after(true) } else show();
      }, 90);
    }
  };
})();
