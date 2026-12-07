/* 창의수학게임 › 물통 옮기기: 눈금 없는 물통으로 채우고·비우고·부어서 목표만큼의 물 만들기
   문제 {c:[들이], s:[처음 양], t:수도꼭지 1|0, g:{k:'any'|'two', v}, m:가장 적은 횟수}
   통을 누르면(또는 '붓기') 고르고, 다른 통을 누르면 부음. 키보드: 1·2·3 고르기/붓기, F 채우기, E 비우기, Esc 취소 */
(function () {
  'use strict';
  var P, ctx, host, amt, sel, moves, hist, solved, auto = null, hintMv = null, log;
  function nm(i) { return P.c[i] + ' L 통' }
  function goalOk(s) {
    if (P.g.k === 'any') return s.indexOf(P.g.v) >= 0;
    return s.filter(function (x) { return x === P.g.v }).length >= 2;
  }
  function apply(s, mv) {   // mv: ['f', i] 채우기 · ['e', i] 비우기 · ['p', i, j] 붓기 → 새 상태(못 하면 null)
    var t = s.slice(), i = mv[1];
    if (mv[0] === 'f') { if (!P.t || t[i] === P.c[i]) return null; t[i] = P.c[i] }
    else if (mv[0] === 'e') { if (!P.t || !t[i]) return null; t[i] = 0 }
    else { var j = mv[2], a = Math.min(t[i], P.c[j] - t[j]); if (!a) return null; t[i] -= a; t[j] += a }
    return t;
  }
  function allMoves() {
    var r = [], n = P.c.length;
    for (var i = 0; i < n; i++) { if (P.t) { r.push(['f', i]); r.push(['e', i]) } for (var j = 0; j < n; j++) if (j !== i) r.push(['p', i, j]) }
    return r;
  }
  function path(from) {   // 지금 상태에서 가장 적은 길(동작 목록), 닿을 수 없으면 null
    if (goalOk(from)) return [];
    var key = function (s) { return s.join(',') }, seen = {}, q = [from], prev = {}, ms = allMoves();
    seen[key(from)] = 1;
    for (var h = 0; h < q.length; h++) {
      var u = q[h];
      for (var k = 0; k < ms.length; k++) {
        var v = apply(u, ms[k]); if (!v) continue;
        var kv = key(v); if (seen[kv]) continue; seen[kv] = 1; prev[kv] = [key(u), ms[k]];
        if (goalOk(v)) { var out = [], c = kv; while (c !== key(from)) { out.unshift(prev[c][1]); c = prev[c][0] } return out }
        q.push(v);
      }
    }
    return null;
  }
  function say(mv, before, after) {
    if (mv[0] === 'f') return nm(mv[1]) + '을 가득 채웠어요.';
    if (mv[0] === 'e') return nm(mv[1]) + '을 비웠어요.';
    return nm(mv[1]) + '의 물을 ' + nm(mv[2]) + '에 부었어요. (' + (before[mv[1]] - after[mv[1]]) + ' L 옮김)';
  }
  function goalText() {
    return P.g.k === 'any' ? '어느 한 통에 물을 딱 <b>' + P.g.v + ' L</b> 담아요' : '두 통에 물을 <b>' + P.g.v + ' L</b>씩 똑같이 나누어 담아요';
  }
  function draw() {
    var n = P.c.length, max = Math.max.apply(null, P.c);
    var h = '<p class="wj-goal">' + goalText() + ' <span class="wj-min">· 가장 적은 횟수 <b>' + P.m + '번</b></span></p>'
      + '<p class="wj-tap">' + (P.t ? '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M4 8h18a6 6 0 0 1 6 6v6h-6v-5H4z" fill="currentColor"/><rect x="9" y="3" width="6" height="5" rx="1.5" fill="currentColor"/><rect x="5" y="1" width="14" height="3" rx="1.5" fill="currentColor"/><path d="M25 24q-2 3 0 5q2-2 0-5z" fill="#4AA3E0"/></svg> 수도꼭지가 있어요. 물을 가득 채우거나 버릴 수 있어요.'
        : '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M4 8h18a6 6 0 0 1 6 6v6h-6v-5H4z" fill="currentColor" opacity=".45"/><path d="M4 28L34 4" stroke="var(--bad)" stroke-width="3.5" stroke-linecap="round"/></svg> 수도꼭지가 없어요. 물을 더 넣거나 버릴 수 없어요.').replace('</svg> ', '</svg><span>') + '</span></p>'
      + '<div class="wj-row" style="--n:' + n + '">';
    for (var i = 0; i < n; i++) {
      h += '<div class="wj-col" data-i="' + i + '"><span class="wj-cap">' + nm(i) + '</span>'
        + '<button type="button" class="wj-jug" data-i="' + i + '" style="--h:' + (P.c[i] / max) + '" aria-label="' + nm(i) + ' 고르기"><span class="wj-water"><span class="wj-wave"></span></span><span class="wj-amt"></span></button>'
        + '<span class="wj-acts">' + (P.t ? '<button type="button" class="wj-act" data-a="f" data-i="' + i + '">가득 채우기</button><button type="button" class="wj-act" data-a="e" data-i="' + i + '">비우기</button>' : '')
        + '<button type="button" class="wj-act wj-pour" data-a="p" data-i="' + i + '"></button></span></div>';
    }
    h += '</div><div class="wj-bar"><span class="wj-cnt">옮긴 횟수 <b id="wjMv">0</b>번 <small>/ 가장 적게 ' + P.m + '번</small></span><button type="button" class="wj-btn" id="wjUndo" disabled>한 번 되돌리기</button></div>'
      + '<p class="wj-tip">붓기: 붓는 통을 누르고, 받을 통을 눌러요. 받는 통이 가득 차거나 붓는 통이 빌 때까지 부어요.</p>'
      + '<ol class="wj-log" id="wjLog" aria-live="polite"></ol>';
    host.innerHTML = h; paint();
  }
  function paint() {
    host.querySelectorAll('.wj-col').forEach(function (col) {
      var i = +col.dataset.i, jug = col.querySelector('.wj-jug');
      jug.querySelector('.wj-water').style.height = (100 * amt[i] / P.c[i]) + '%';
      jug.querySelector('.wj-amt').textContent = amt[i] + ' L';
      jug.classList.toggle('wj-empty', !amt[i]); jug.classList.toggle('wj-goalhit', !!solved && amt[i] === P.g.v);
      col.classList.toggle('wj-on', sel === i);
      col.classList.toggle('wj-to', sel !== null && sel !== i);
      col.classList.toggle('wj-hfrom', !!hintMv && hintMv[1] === i);
      col.classList.toggle('wj-hto', !!hintMv && hintMv[0] === 'p' && hintMv[2] === i);
      var pb = col.querySelector('.wj-pour');
      pb.textContent = sel === null ? '붓기' : sel === i ? '붓기 그만' : '여기에 붓기';
      var busy = solved || !!auto;
      col.querySelectorAll('.wj-act').forEach(function (b) {
        var a = b.dataset.a;
        b.disabled = busy || (a === 'f' && amt[i] === P.c[i]) || (a === 'e' && !amt[i])
          || (a === 'p' && (sel === null ? !amt[i] : sel !== i && amt[i] === P.c[i]));
        b.classList.toggle('wj-hint', !!hintMv && ((hintMv[0] === a && hintMv[1] === i && a !== 'p') || (a === 'p' && hintMv[0] === 'p' && (sel === null ? hintMv[1] === i : hintMv[2] === i))));
      });
    });
    host.querySelector('#wjMv').textContent = moves;
    host.querySelector('#wjUndo').disabled = !hist.length || solved || !!auto;
    host.querySelector('#wjLog').innerHTML = log.map(function (t, k) { return '<li><span>' + (k + 1) + '</span>' + t + '</li>' }).join('');
    var lg = host.querySelector('#wjLog'); lg.scrollTop = lg.scrollHeight;
  }
  function act(mv) {
    if (solved) return;
    var t = apply(amt, mv);
    if (!t) {
      ctx.msg(mv[0] === 'f' ? nm(mv[1]) + '은 이미 가득 차 있어요.' : mv[0] === 'e' ? nm(mv[1]) + '은 이미 비어 있어요.'
        : !amt[mv[1]] ? nm(mv[1]) + '에는 부을 물이 없어요.' : nm(mv[2]) + '은 이미 가득 차 있어요.', 'bad');
      sel = null; paint(); return;
    }
    log.push(say(mv, amt, t)); hist.push(amt); amt = t; moves++; sel = null; hintMv = null; ctx.msg(''); paint();
    if (goalOk(amt)) {
      solved = true; paint();
      ctx.done(moves + '번 만에 ' + (P.g.k === 'any' ? P.g.v + ' L를 만들었어요!' : P.g.v + ' L씩 나누었어요!') + ' (가장 적은 횟수 ' + P.m + '번)' + (moves === P.m ? ' 가장 적은 횟수로 해냈어요!' : ''), moves);
    }
  }
  function pick(i) {
    if (solved || auto) return;
    if (sel === null) { if (!amt[i]) { ctx.msg(nm(i) + '에는 부을 물이 없어요.' + (P.t ? ' 먼저 가득 채워 보세요.' : ''), 'bad'); return } sel = i; ctx.msg(nm(i) + '의 물을 어느 통에 부을까요? 받을 통을 눌러요.'); paint(); return }
    if (sel === i) { sel = null; ctx.msg(''); paint(); return }
    act(['p', sel, i]);
  }
  function undo() {
    if (!hist.length || solved || auto) return;
    amt = hist.pop(); moves++; sel = null; hintMv = null; log.push('한 번 되돌렸어요.'); ctx.msg('되돌리기도 한 번 옮긴 것으로 세요.'); paint();
  }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.wj-row')) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    var k = e.key;
    if (/^[1-9]$/.test(k) && +k <= P.c.length) { pick(+k - 1); return }
    if (k === 'Escape' && sel !== null) { sel = null; ctx.msg(''); paint(); return }
    if (sel !== null && P.t && /^[fFㄹ]$/.test(k)) { if (!auto) act(['f', sel]); return }
    if (sel !== null && P.t && /^[eEㄷ]$/.test(k)) { if (!auto) act(['e', sel]); return }
  }
  document.addEventListener('keydown', onKey);
  window.CRG = {
    render: function (h, p, c) {
      if (auto) { clearInterval(auto); auto = null }
      host = h; P = p; ctx = c; amt = p.s.slice(); sel = null; moves = 0; hist = []; solved = false; hintMv = null; log = [];
      draw();
      host.onclick = function (e) {
        if (auto || solved) return;
        var b = e.target.closest('.wj-act');
        if (b && !b.disabled) {
          var i = +b.dataset.i;
          if (b.dataset.a === 'p') return pick(i);
          return act([b.dataset.a, i]);
        }
        var j = e.target.closest('.wj-jug'); if (j) return pick(+j.dataset.i);
        if (e.target.closest('#wjUndo')) undo();
      };
    },
    hint: function () {   // 가장 적은 길의 다음 한 번을 알려 줌
      if (solved || auto) return false;
      var w = path(amt);
      if (!w) { ctx.msg('💡 지금 상태에서는 목표를 만들 수 없어요. 🔄 처음부터 다시 해 보세요.', 'bad'); return true }
      var mv = w[0]; sel = null; hintMv = mv; paint();
      ctx.msg('💡 ' + (mv[0] === 'f' ? nm(mv[1]) + '을 가득 채워 보세요.' : mv[0] === 'e' ? nm(mv[1]) + '을 비워 보세요.' : nm(mv[1]) + '의 물을 ' + nm(mv[2]) + '에 부어 보세요.')
        + ' (여기서부터 가장 적게: ' + w.length + '번)');
      return true;
    },
    reveal: function () {   // 지금 상태(못 가면 처음 상태)에서 가장 적은 길로 저절로 옮겨 보임
      if (solved || auto) return;
      sel = null; hintMv = null;
      var w = path(amt);
      if (!w) { amt = P.s.slice(); hist = []; moves = 0; log = ['처음 상태로 돌아왔어요.']; w = path(amt) }
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      ctx.msg('가장 적은 횟수로 옮기는 방법을 보여 줄게요…'); paint();
      auto = setInterval(function () {
        if (!document.body.contains(host) || !w.length) { clearInterval(auto); auto = null; return }
        var mv = w.shift(), t = apply(amt, mv);
        log.push(say(mv, amt, t)); hist.push(amt); amt = t; moves++; paint();
        if (goalOk(amt)) { clearInterval(auto); auto = null; solved = true; paint(); ctx.done('이렇게 옮기면 돼요. (가장 적은 횟수 ' + P.m + '번)', moves) }
      }, reduce ? 500 : 850);
    }
  };
})();
