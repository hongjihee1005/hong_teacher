/* 창의수학게임 › 빛 거울 길: 손전등의 빛을 거울로 꺾어 모든 전구에 닿게 하기
   문제 {g:[줄 글자], d:손전등 방향 0위·1오른쪽·2아래·3왼쪽, m:거울 수, h:나누는 거울 수, s:[[풀이 [줄,칸,'m'|'h',0('/')|1('\')]…]…]}
   판 글자 '.' 빈칸 '#' 벽 'S' 손전등 'T' 전구 'a'/'b' 고정 거울 / \ · 'A'/'B' 고정 나누는 거울 / \
   조작: 상자의 거울을 누르고 빈칸을 누르거나 끌어 놓기, 놓인 거울을 누르면 방향이 바뀜, 길게 누르거나 판 밖으로 끌면 빼기.
   키보드: 방향키로 칸, Space·Enter 놓기/돌리기, Delete·Backspace 빼기, M·H 거울 종류 고르기.
   판정은 빛 흉내(전구가 모두 켜지면 성공) — 주어진 거울 수 안에서 되는 어떤 배치든 맞음. 기록 = 놓기·돌리기·옮기기·빼기 횟수 */
(function () {
  'use strict';
  var DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1], CS = 60;
  var FIX = { a: ['m', 0], b: ['m', 1], A: ['h', 0], B: ['h', 1] };
  var P, ctx, host, W, H, pl, acts, solved, auto = null, cur, sel, pick, hintKey = null, beamN = null, drag = null, lpT = null, kbd = false;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function refl(o, d) { return o === 0 ? d ^ 1 : 3 - d }
  function K(r, c) { return r + ',' + c }
  function at(r, c) { return P.g[r].charAt(c) }
  function cntT(t) { var k = 0; for (var x in pl) if (pl[x].t === t) k++; return k }
  function left(t) { return (t === 'm' ? P.m : P.h) - cntT(t) }
  function nTarget() { var k = 0; P.g.forEach(function (row) { k += row.split('T').length - 1 }); return k }
  function src() { for (var r = 0; r < H; r++) { var c = P.g[r].indexOf('S'); if (c >= 0) return [r, c] } }

  function shine() {   // → {seg:[[x1,y1,x2,y2]…] (칸 단위), lit:{키:1}}
    var s = src(), beams = [[s[0], s[1], P.d]], seen = {}, seg = [], lit = {};
    while (beams.length) {
      var b = beams.shift(), r = b[0], c = b[1], d = b[2];
      for (var guard = 0; guard < 400; guard++) {
        var nr = r + DR[d], nc = c + DC[d], x1 = c + .5, y1 = r + .5;
        if (nr < 0 || nr >= H || nc < 0 || nc >= W || '#S'.indexOf(at(nr, nc)) >= 0) { seg.push([x1, y1, x1 + DC[d] * .5, y1 + DR[d] * .5]); break }
        var sk = nr + ',' + nc + ',' + d; if (seen[sk]) { seg.push([x1, y1, nc + .5, nr + .5]); break }
        seen[sk] = 1; seg.push([x1, y1, nc + .5, nr + .5]); r = nr; c = nc;
        var ch = at(r, c);
        if (ch === 'T') { lit[K(r, c)] = 1; continue }
        var p = FIX[ch] ? { t: FIX[ch][0], o: FIX[ch][1] } : pl[K(r, c)];
        if (p) { if (p.t === 'h') beams.push([r, c, d]); d = refl(p.o, d) }
      }
    }
    return { seg: seg, lit: lit };
  }

  /* ---------- 그림 ---------- */
  function mirrorSvg(cx, cy, o, t, fixed, cls) {
    var e = CS * .36, x1 = cx - e, x2 = cx + e, y1 = o === 0 ? cy + e : cy - e, y2 = o === 0 ? cy - e : cy + e;
    var ln = 'x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"';
    var h = '<g class="lz-pc ' + (t === 'h' ? 'lz-half' : 'lz-mir') + (fixed ? ' lz-fixed' : '') + (cls ? ' ' + cls : '') + '">';
    if (fixed) h += '<rect x="' + (cx - CS / 2 + 3) + '" y="' + (cy - CS / 2 + 3) + '" width="' + (CS - 6) + '" height="' + (CS - 6) + '" rx="8" class="lz-fixbg"/>';
    h += '<line ' + ln + ' class="lz-back"/><line ' + ln + ' class="lz-face"/>';
    if (fixed) h += '<circle cx="' + x1 + '" cy="' + y1 + '" r="3.6" class="lz-bolt"/><circle cx="' + x2 + '" cy="' + y2 + '" r="3.6" class="lz-bolt"/>';
    return h + '</g>';
  }
  function torch(r, c, d) {
    var cx = c * CS + CS / 2, cy = r * CS + CS / 2, rot = [-90, 0, 90, 180][d];
    return '<g class="lz-torch" transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ')">'
      + '<rect x="-24" y="-9" width="30" height="18" rx="5" class="lz-tbody"/><path d="M6 -9 L20 -16 L20 16 L6 9 Z" class="lz-thead"/>'
      + '<rect x="19" y="-16" width="5" height="32" rx="2" class="lz-tlens"/><rect x="-16" y="-3" width="9" height="6" rx="2" class="lz-tbtn"/></g>';
  }
  function bulb(r, c, on) {
    var cx = c * CS + CS / 2, cy = r * CS + CS / 2 - 4;
    return '<g class="lz-bulb' + (on ? ' lz-lit' : '') + '">' + (on ? '<circle cx="' + cx + '" cy="' + cy + '" r="24" class="lz-glow"/>' : '')
      + '<circle cx="' + cx + '" cy="' + cy + '" r="14" class="lz-glass"/><path d="M' + (cx - 5) + ' ' + (cy + 1) + ' l3 6 l2 -6 l2 6 l3 -6" class="lz-fil"/>'
      + '<rect x="' + (cx - 7) + '" y="' + (cy + 13) + '" width="14" height="10" rx="2" class="lz-base"/></g>';
  }
  function wall(r, c) {
    var x = c * CS, y = r * CS, h = '<g class="lz-wall"><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (CS - 4) + '" height="' + (CS - 4) + '" rx="5"/>';
    h += '<path d="M' + (x + 2) + ' ' + (y + 20) + 'H' + (x + CS - 2) + 'M' + (x + 2) + ' ' + (y + 40) + 'H' + (x + CS - 2)
      + 'M' + (x + 30) + ' ' + (y + 2) + 'V' + (y + 20) + 'M' + (x + 16) + ' ' + (y + 20) + 'V' + (y + 40) + 'M' + (x + 44) + ' ' + (y + 20) + 'V' + (y + 40) + 'M' + (x + 30) + ' ' + (y + 40) + 'V' + (y + CS - 2) + '"/></g>';
    return h;
  }
  function boardSvg(sh) {
    var h = '<svg class="lz-svg" viewBox="0 0 ' + W * CS + ' ' + H * CS + '" tabindex="0" role="grid" aria-label="빛 거울 판, ' + H + '줄 ' + W + '칸">'
      + '<rect width="' + W * CS + '" height="' + H * CS + '" rx="14" class="lz-floor"/>';
    for (var r = 0; r < H; r++) for (var c = 0; c < W; c++) h += '<rect x="' + (c * CS + 2) + '" y="' + (r * CS + 2) + '" width="' + (CS - 4) + '" height="' + (CS - 4) + '" rx="7" class="lz-cell"/>';
    for (r = 0; r < H; r++) for (c = 0; c < W; c++) { var ch = at(r, c); if (ch === '#') h += wall(r, c) }
    // 빛
    var segs = sh.seg, n = beamN == null ? segs.length : Math.min(beamN, segs.length), d1 = '';
    for (var i = 0; i < n; i++) { var s = segs[i]; d1 += 'M' + s[0] * CS + ' ' + s[1] * CS + 'L' + s[2] * CS + ' ' + s[3] * CS }
    if (d1) h += '<path d="' + d1 + '" class="lz-glowline"/><path d="' + d1 + '" class="lz-beam"/>';
    for (r = 0; r < H; r++) for (c = 0; c < W; c++) {
      ch = at(r, c); var cx = c * CS + CS / 2, cy = r * CS + CS / 2;
      if (ch === 'S') h += torch(r, c, P.d);
      else if (ch === 'T') h += bulb(r, c, !!sh.lit[K(r, c)] && beamN == null);
      else if (FIX[ch]) h += mirrorSvg(cx, cy, FIX[ch][1], FIX[ch][0], true);
      else if (pl[K(r, c)]) { var p = pl[K(r, c)]; h += mirrorSvg(cx, cy, p.o, p.t, false, (sel === K(r, c) ? 'lz-sel' : '') + (drag && drag.from === K(r, c) && drag.moved ? ' lz-dim' : '')) }
    }
    if (hintKey) { var hk = hintKey.split(','); h += '<rect x="' + (hk[1] * CS + 4) + '" y="' + (hk[0] * CS + 4) + '" width="' + (CS - 8) + '" height="' + (CS - 8) + '" rx="8" class="lz-hint"/>' }
    if (cur && kbd) h += '<rect x="' + (cur[1] * CS + 2) + '" y="' + (cur[0] * CS + 2) + '" width="' + (CS - 4) + '" height="' + (CS - 4) + '" rx="8" class="lz-cur"/>';
    return h + '</svg>';
  }
  function trayPiece(t) {
    return '<svg viewBox="0 0 60 60" aria-hidden="true">' + mirrorSvg(30, 30, 0, t, false) + '</svg>';
  }

  function draw() {
    var nt = nTarget(), h = '<p class="lz-goal">전구 <b>' + nt + '개</b>를 모두 켜요 · 쓸 수 있는 거울 <b>' + (P.m + P.h) + '개</b>'
      + (P.h ? ' <span class="lz-small">(빛을 나누는 거울 ' + P.h + '개 포함)</span>' : '') + '</p>'
      + '<div class="lz-wrap"><div class="lz-board" id="lzBoard" style="--lzn:' + W + '"></div><div class="lz-side">'
      + '<div class="lz-tray" id="lzTray" aria-label="거울 상자"></div>'
      + '<p class="lz-cnt">켜진 전구 <b id="lzLit">0</b> / ' + nt + '</p><p class="lz-cnt">놓고 돌린 횟수 <b id="lzAct">0</b>번</p>'
      + '<button type="button" class="lz-btn" id="lzDel" disabled>고른 거울 빼기</button></div></div>'
      + '<div class="lz-legend" aria-hidden="true"><span><svg viewBox="0 0 60 60">' + torch(0, 0, 1) + '</svg>손전등</span><span><svg viewBox="0 0 60 60">' + bulb(0, 0, true) + '</svg>전구</span>'
      + (/#/.test(P.g.join('')) ? '<span><svg viewBox="0 0 60 60">' + wall(0, 0) + '</svg>벽</span>' : '') + (/[abAB]/.test(P.g.join('')) ? '<span><svg viewBox="0 0 60 60">' + mirrorSvg(30, 30, 0, /[ab]/.test(P.g.join('')) ? 'm' : 'h', true) + '</svg>고정된 거울(움직일 수 없음)</span>' : '')
      + (P.h || /[AB]/.test(P.g.join('')) ? '<span><svg viewBox="0 0 60 60">' + mirrorSvg(30, 30, 0, 'h', false) + '</svg>빛을 나누는 거울</span>' : '') + '</div>'
      + '<p class="lz-tip">거울을 고르고 빈칸을 누르거나 끌어다 놓아요. 놓인 거울을 누르면 방향이 바뀌고, 길게 누르거나 판 밖으로 끌면 빠져요. 키보드: 방향키로 칸을 옮기고 Space로 놓기·돌리기, Delete로 빼기.</p>';
    host.innerHTML = h; paint();
  }
  function paint() {
    if (!host || !host.querySelector('#lzBoard')) return;
    var sh = shine(); host.querySelector('#lzBoard').innerHTML = boardSvg(sh);
    var tr = '';
    ['m', 'h'].forEach(function (t) {
      var tot = t === 'm' ? P.m : P.h; if (!tot) return;
      var l = left(t);
      tr += '<button type="button" class="lz-tp' + (pick === t ? ' lz-pick' : '') + '" data-t="' + t + '"' + (l ? '' : ' disabled') + ' aria-pressed="' + (pick === t) + '">'
        + trayPiece(t) + '<span>' + (t === 'm' ? '거울' : '나누는 거울') + '<b>' + l + '개 남음</b></span></button>';
    });
    host.querySelector('#lzTray').innerHTML = tr;
    var nl = 0; for (var k in sh.lit) nl++;
    host.querySelector('#lzLit').textContent = beamN == null ? nl : 0;
    host.querySelector('#lzAct').textContent = acts;
    host.querySelector('#lzDel').disabled = !sel || !pl[sel] || solved || !!auto;
    return sh;
  }
  function check() {
    var sh = shine(), n = 0; for (var k in sh.lit) n++;
    if (n === nTarget() && !solved) {
      solved = true; sel = null; hintKey = null; paint();
      var t = auto ? '이렇게 놓으면 빛이 모든 전구에 닿아요.' : acts + '번 놓고 돌려서 빛을 모든 전구에 보냈어요!';
      var q = ctx.level && ctx.level.id === 'hard' ? '생각해 봐요: 거울에 닿아 빛이 되돌아 나오는 것을 빛의 반사라고 해요. 빛이 거울에서 꺾이는 각은 언제나 몇 도일까요?'
        : '생각해 봐요: 빛은 거울에 닿으면 어느 쪽으로 꺾일까요? 꺾이기 전과 뒤의 빛길이 이루는 각은 몇 도일까요?';
      ctx.done(t + '<br><small class="lz-think">' + q + '</small>', acts);
    }
  }
  function canPlace(r, c) { return r >= 0 && r < H && c >= 0 && c < W && at(r, c) === '.' && !pl[K(r, c)] }
  function act(fn, say) { if (solved || auto) return; fn(); acts++; hintKey = null; ctx.msg(say || ''); paint(); check() }
  function place(r, c, t) {
    t = t && left(t) > 0 ? t : (pick && left(pick) > 0 ? pick : (left('m') > 0 ? 'm' : left('h') > 0 ? 'h' : null));
    if (!t) { ctx.msg('남은 거울이 없어요. 놓인 거울을 옮기거나 빼 보세요.', 'bad'); return }
    act(function () { pl[K(r, c)] = { t: t, o: 0 }; sel = K(r, c) });
  }
  function rotate(k) { act(function () { pl[k].o ^= 1; sel = k }) }
  function remove(k) { act(function () { delete pl[k]; if (sel === k) sel = null }, '거울을 상자에 넣었어요.') }
  function move(from, r, c) { act(function () { pl[K(r, c)] = pl[from]; delete pl[from]; sel = K(r, c) }) }

  /* ---------- 누르기·끌기 ---------- */
  function cellAt(x, y) {
    var sv = host.querySelector('.lz-svg'); if (!sv) return null;
    var b = sv.getBoundingClientRect(); if (x < b.left || x > b.right || y < b.top || y > b.bottom) return null;
    return [Math.min(H - 1, Math.floor((y - b.top) / b.height * H)), Math.min(W - 1, Math.floor((x - b.left) / b.width * W))];
  }
  function ghost(t, x, y) {
    var g = document.getElementById('lzGhost');
    if (!g) { g = document.createElement('div'); g.id = 'lzGhost'; g.className = 'lz-ghost'; document.body.appendChild(g) }
    var sv = host.querySelector('.lz-svg'), s = sv ? sv.getBoundingClientRect().width / W : 50;
    g.style.width = g.style.height = s + 'px'; g.innerHTML = '<svg viewBox="0 0 60 60">' + mirrorSvg(30, 30, drag && drag.o || 0, t, false) + '</svg>';
    g.style.left = (x - s / 2) + 'px'; g.style.top = (y - s / 2) + 'px';
  }
  function unghost() { var g = document.getElementById('lzGhost'); if (g) g.remove() }
  function endDrag() { document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerup', onUp); document.removeEventListener('pointercancel', onCancel); clearTimeout(lpT); unghost() }
  function onMove(e) {
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 9) { drag.moved = true; clearTimeout(lpT); if (drag.from) paint() }
    if (drag.moved) { e.preventDefault(); ghost(drag.t, e.clientX, e.clientY) }
  }
  function onCancel() { endDrag(); drag = null; paint() }
  function onUp(e) {
    var d = drag; endDrag(); drag = null; if (!d || d.done) { paint(); return }
    var cell = cellAt(e.clientX, e.clientY);
    if (d.from) {   // 판 위의 거울
      if (!d.moved) return rotate(d.from);
      if (!cell) return remove(d.from);
      if (K(cell[0], cell[1]) === d.from) return paint();
      if (canPlace(cell[0], cell[1])) return move(d.from, cell[0], cell[1]);
      ctx.msg('그 칸에는 놓을 수 없어요. 빈칸에 놓아요.', 'bad'); return paint();
    }
    if (d.tray) {   // 상자의 거울
      if (!d.moved) { pick = d.t; ctx.msg('판의 빈칸을 눌러 ' + (d.t === 'm' ? '거울' : '빛을 나누는 거울') + '을 놓아요.'); return paint() }
      if (cell && canPlace(cell[0], cell[1])) { pick = d.t; return place(cell[0], cell[1], d.t) }
      return paint();
    }
    // 빈칸 누르기
    if (!d.moved && cell && K(cell[0], cell[1]) === d.key && canPlace(cell[0], cell[1])) { cur = cell; place(cell[0], cell[1]) }
  }
  function onDown(e) {
    kbd = false;
    if (solved || auto || (e.button != null && e.button > 0)) return;
    var tb = e.target.closest('.lz-tp');
    if (tb) { if (tb.disabled) return; drag = { tray: true, t: tb.dataset.t, x: e.clientX, y: e.clientY } }
    else {
      if (!e.target.closest('.lz-svg')) return;
      var cell = cellAt(e.clientX, e.clientY); if (!cell) return;
      var k = K(cell[0], cell[1]); cur = cell;
      if (pl[k]) {
        drag = { from: k, t: pl[k].t, o: pl[k].o, x: e.clientX, y: e.clientY };
        lpT = setTimeout(function () { if (drag && !drag.moved && drag.from === k) { drag.done = true; remove(k) } }, 600);
      } else if (canPlace(cell[0], cell[1])) drag = { key: k, x: e.clientX, y: e.clientY };
      else { ctx.msg(at(cell[0], cell[1]) === '.' ? '' : '이 칸은 움직일 수 없어요. 빈칸에 거울을 놓아요.'); paint(); return }
    }
    e.preventDefault();
    document.addEventListener('pointermove', onMove, { passive: false }); document.addEventListener('pointerup', onUp); document.addEventListener('pointercancel', onCancel);
  }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.lz-svg')) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var inB = e.target && e.target.closest && e.target.closest('.lz-board');
    if (inB || /^Arrow/.test(e.key)) kbd = true;
    var mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (mv) {
      e.preventDefault();
      if (!cur) cur = [Math.floor(H / 2), Math.floor(W / 2)];
      else if (inB) cur = [Math.max(0, Math.min(H - 1, cur[0] + mv[0])), Math.max(0, Math.min(W - 1, cur[1] + mv[1]))];
      sel = pl[K(cur[0], cur[1])] ? K(cur[0], cur[1]) : sel; paint(); host.querySelector('.lz-svg').focus(); return;
    }
    if (!inB) return;
    if ((e.key === 'm' || e.key === 'M' || e.key === 'h' || e.key === 'H') && !solved) { var t = e.key.toLowerCase(); if ((t === 'm' ? P.m : P.h)) { pick = t; paint(); host.querySelector('.lz-svg').focus() } return }
    if (!cur) return;
    var k = K(cur[0], cur[1]);
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (pl[k]) rotate(k); else if (canPlace(cur[0], cur[1])) place(cur[0], cur[1]); host.querySelector('.lz-svg').focus() }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && pl[k]) { e.preventDefault(); remove(k); host.querySelector('.lz-svg').focus() }
  }
  document.addEventListener('keydown', onKey);

  function stop() { if (auto) { clearInterval(auto); auto = null } }
  window.CRG = {
    render: function (h, p, c) {
      stop(); endDrag(); drag = null;
      host = h; P = p; ctx = c; W = p.g[0].length; H = p.g.length; pl = {}; acts = 0; solved = false; cur = null; sel = null; hintKey = null; beamN = null;
      pick = p.m ? 'm' : 'h';
      draw();
      host.onpointerdown = onDown;
      host.onclick = function (e) {
        var tb = e.target.closest('.lz-tp');
        if (tb && e.detail === 0 && !tb.disabled) { pick = tb.dataset.t; paint(); return }   // 키보드로 고르기
        if (e.target.closest('#lzDel') && sel && pl[sel]) remove(sel);
      };
    },
    hint: function () {   // 지금 놓인 것과 가장 많이 맞는 풀이에서 거울 하나를 제자리에
      if (solved || auto) return false;
      var best = null, bs = -1;
      P.s.forEach(function (s) { var k = 0; s.forEach(function (q) { var x = pl[K(q[0], q[1])]; if (x && x.t === q[2] && x.o === q[3]) k++ }); if (k > bs) { bs = k; best = s } });
      if (!best) return false;
      var want = {}; best.forEach(function (q) { want[K(q[0], q[1])] = q });
      var q = best.filter(function (q) { var x = pl[K(q[0], q[1])]; return !(x && x.t === q[2] && x.o === q[3]) })[0];
      if (!q) return false;
      var k = K(q[0], q[1]);
      if (pl[k] && pl[k].t !== q[2]) delete pl[k];
      if (!pl[k] && left(q[2]) <= 0) {   // 상자가 비었으면 풀이에 없는 거울 하나를 뺌
        for (var x in pl) if (pl[x].t === q[2] && !(want[x] && want[x][2] === pl[x].t && want[x][3] === pl[x].o)) { delete pl[x]; break }
      }
      pl[k] = { t: q[2], o: q[3] }; sel = k; hintKey = k; acts++;
      ctx.msg('💡 빛나는 칸에 ' + (q[2] === 'm' ? '거울' : '빛을 나누는 거울') + '을 놓아 두었어요. 나머지도 찾아보세요.');
      paint(); check(); return true;
    },
    reveal: function () {   // 풀이대로 놓고 빛이 차례로 나아가는 모습을 보여 줌
      if (solved || auto) return;
      pl = {}; P.s[0].forEach(function (q) { pl[K(q[0], q[1])] = { t: q[2], o: q[3] } });
      sel = null; hintKey = null; cur = null;
      var n = shine().seg.length;
      ctx.msg('거울을 이렇게 놓으면 빛이 이렇게 나아가요…');
      if (still) { beamN = null; paint(); auto = 1; check(); auto = null; return }
      beamN = 0; paint();
      auto = setInterval(function () {
        if (!document.body.contains(host)) return stop();
        beamN++; if (beamN >= n) { beamN = null; paint(); var a = auto; check(); clearInterval(a); auto = null; return }
        paint();
      }, 90);
    }
  };
})();
