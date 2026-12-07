/* 루빅스 큐브 학습관 — 함께 쓰는 도구(window.CBU): 기록 · 힌트 · 읽어 주기 · 인쇄 · 키보드 */
(function (G) {
  'use strict';
  var C = G.CUBE, S = G.CSOLVE, KEY = 'hj-cube-v1';
  function db() {
    var d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
    ['l', 'ex', 'pass', 'h'].forEach(function (k) { if (!d[k] || typeof d[k] !== 'object') d[k] = {}; });
    if (!Array.isArray(d.rec)) d.rec = [];
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function prime(m) { return String(m).replace(/'/g, '′'); }
  function alg(a) { return '<span class="cb-alg">' + prime(C.str(a)) + '</span>'; }
  var keyFn = null;
  G.addEventListener('keydown', function (e) { if (keyFn) keyFn(e); });
  function keys(fn) { keyFn = fn; }
  /* 읽어 주기(누를 때만) */
  function say(t) {
    if (!G.speechSynthesis) return;
    speechSynthesis.cancel();
    t = String(t).replace(/[′']/g, ' 프라임 ').replace(/[★☆🔊📋▶◀↺🔄↩💡👆🎉📜✓]/g, ' ').replace(/\s+/g, ' ').slice(0, 1500);
    var u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().filter(function (x) { return /^ko/i.test(x.lang); })[0];
    u.lang = 'ko-KR'; if (v) u.voice = v; u.rate = 1;
    speechSynthesis.speak(u);
  }
  var TICO = {helper:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 13V9M9 2h6"/>',cards:'<path d="M7 8V3h10v5M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>',mosaic:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>'};
  function tools() {
    return [['helper.html', '🧩', '큐브 도우미', '내 큐브 색을 넣으면 다음 할 일을 알려 줘요'], ['timer.html', '⏱️', '타이머 · 기록표 · 대회', '기록 재기, 다섯 번 평균, 그래프'], ['cards.html', '🖨️', '공식 카드 · 활동지', '공식 카드, 기록표, 막힘 진단표 인쇄'], ['mosaic.html', '🎨', '큐브 모자이크', '큐브 여러 개로 그림 설계']]
      .map(function (t, i) { return '<a class="cb-tool" href="' + t[0] + '" style="--c:' + ['#3F72B8', '#3E9E6E', '#D27A30', '#CC4B4B'][i] + '"><span class="cb-tico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + TICO[t[0].replace('.html', '')] + '</svg></span><span>' + t[2] + '<small class="cb-cg">' + t[3] + '</small></span></a>'; }).join('');
  }
  /* ---------- 힌트 ---------- */
  var FACE18 = []; 'UDRLFB'.split('').forEach(function (f) { ['', "'", '2'].forEach(function (s) { FACE18.push(f + s); }); });
  function bfs(st, moves, goal, depth, sameOk) {
    if (goal(st)) return [];
    var seen = {}, fr = [{ s: st, p: [] }]; seen[st] = 1;
    for (var d = 0; d < depth; d++) {
      var nx = [];
      for (var i = 0; i < fr.length; i++) {
        var nd = fr[i], last = nd.p[nd.p.length - 1];
        for (var k = 0; k < moves.length; k++) {
          var m = moves[k];
          if (last && !sameOk && last.f && m.f && last.f === m.f) continue;
          var t = C.applyP(nd.s, m.P); if (seen[t]) continue; seen[t] = 1;
          var p = nd.p.concat([m]); if (goal(t)) return p; nx.push({ s: t, p: p });
        }
      }
      fr = nx;
    }
    return null;
  }
  var MV18 = FACE18.map(function (m) { return { a: m, f: m[0], P: C.compose(m) }; });
  var YS = ['', 'y', 'y2', "y'"], YB = ['', "y'", 'y2', 'y'];
  function macros(a, name, reps) {
    var o = [];
    for (var k = 0; k < 4; k++) for (var r = 1; r <= (reps || 1); r++) {
      var s = (YS[k] ? YS[k] + ' ' : '') + '(' + a + ')' + r + (YB[k] ? ' ' + YB[k] : '');
      o.push({ a: s, name: name, base: a, y: k, times: r, P: C.compose(s) });
    }
    return o;
  }
  var UMV = ['U', "U'", 'U2'].map(function (m) { return { a: m, f: 'U', P: C.compose(m) }; });
  var DMV = ['D', "D'", 'D2'].map(function (m) { return { a: m, f: 'D', P: C.compose(m) }; });
  function cornerFace(st, f) { var a = [0, 2, 6, 8].map(function (i) { return st[C.at(f, i)]; }); return a[0] === a[1] && a[1] === a[2] && a[2] === a[3]; }
  var DADJ = ['', 'D', 'D2', "D'"];
  function miniScore(st) { /* 아래층(흰 면) 꼭짓점이 몇 개 맞았나 — 아래층을 D로 돌려 맞춘 것도 인정 */
    return Math.max.apply(null, DADJ.map(function (d) { return C.CHK.c1(d ? C.apply(st, d) : st); }));
  }
  function miniD(st) { return miniScore(st) === 4; }
  function miniUp(st) { return [0, 2, 6, 8].every(function (i) { return st[C.at('U', i)] === 'Y'; }); }
  function miniDone(st) { return C.FACES.split('').every(function (f) { return cornerFace(st, f); }); }
  var SEXY = macros("R U R' U'", '오른손 공식', 5), SUNE = macros("R U R' U R U2 R'", '노란 면 공식', 1), APERM = macros("R' F R' B2 R F' R' B2 R2", '꼭짓점 자리 공식', 1);
  function stepsHtml(title, path, st) {
    return '<b>지금 할 일: ' + title + '</b><ol class="cb-steps">' + path.map(function (m) {
      if (!m.name) return '<li>' + alg(m.a) + ' ' + esc(G.CB_COURSE ? G.CB_COURSE.mvText(m.a) : '') + '</li>';
      return '<li>' + (m.y ? '<b>' + C.CNAME[C.cen(st, S.FRONT[m.y])] + '</b> 면을 앞으로 잡고(' + alg(YS[m.y]) + ') ' : '') + esc(m.name) + ' ' + alg(m.base) + (m.times > 1 ? ' <b>× ' + m.times + '번</b>' : '') + (m.y ? ', 다시 처음처럼 잡기' : '') + '</li>';
    }).join('') + '</ol>';
  }
  function flat(path) { var a = []; path.forEach(function (m) { a = a.concat(C.parse(m.a)); }); return a; }
  function miniHint(st) {
    var p, t;
    if (!miniD(st)) {
      var good = function (x) { return miniScore(x) > miniScore(st); };
      p = bfs(st, UMV.concat(DMV, SEXY), good, 3);
      t = '흰 면 1층 (흰 꼭짓점 넣기)';
      if (!p) return null;
      return { html: stepsHtml(t, p, st), moves: flat(p) };
    }
    if (!miniUp(st)) { p = bfs(st, UMV.concat(SUNE), function (x) { return miniD(x) && miniUp(x); }, 4); t = '노란 면'; }
    else { p = bfs(st, UMV.concat(DMV, APERM), miniDone, 4); t = '꼭짓점 자리'; }
    if (!p) return null;
    return { html: stepsHtml(t, p, st), moves: flat(p) };
  }
  function xcrossHint(st) {
    var base = C.CHK.cross(st), p = bfs(st, MV18, function (x) { return C.CHK.cross(x) > base; }, 4);
    if (!p) return null;
    return { html: stepsHtml('흰 모서리 하나를 아래 제자리로(옆면 색까지)', p, st), moves: flat(p) };
  }
  function hint(st, prob, hist) {
    if (prob.stage === 'none') {
      if (!prob.hintAlg) return null;
      var mv = C.simplify(C.invert(hist || []).concat(C.parse(prob.hintAlg)));
      return { html: '<b>이렇게 돌려 보세요</b><p>' + (mv.length ? alg(mv) : '이미 다 됐어요!') + '</p>', moves: mv };
    }
    if (prob.stage === 'mini1' || prob.stage === 'mini') return miniHint(st) || { html: '<p>도우미가 길을 찾지 못했어요. 🔄 처음 상태로 해 보세요.</p>' };
    if (prob.stage === 'xcross') { var x = xcrossHint(st); if (x) return x; }
    if (prob.stage === 'petals') { /* 흰 꽃: 노란 가운데 둘레 흰 꽃잎을 하나 더(이미 아래로 내린 것은 세지 않음) */
      var b0 = C.CHK.petals(st), pp = bfs(st, MV18, function (x) { return C.CHK.petals(x) > b0; }, 5);
      if (pp) return { html: stepsHtml('흰 꽃잎 하나 더 올리기(흰색이 위를 보게)', pp, st), moves: flat(pp) };
    }
    var r = S.next(st);
    if (r.done) return null;
    if (!r.path) return { html: '<p><b>' + esc(r.name) + '</b> 단계예요. 도우미가 짧은 길을 찾지 못했어요. 🔄 처음 상태로 돌아가 다시 해 보세요.</p>' };
    var p = r.path.map(function (m) { return m.id === 'u' || m.id === 'mv' ? { a: m.alg } : { a: m.alg, name: S.NAME[m.id], base: S.ALG[m.id], y: m.y, times: 1 }; });
    var g = []; p.forEach(function (m) { var l = g[g.length - 1]; if (l && m.name && l.name === m.name && l.y === m.y) { l.times++; l.a += ' ' + m.a; } else g.push(Object.assign({}, m)); });
    return { html: stepsHtml(r.name, g, st), moves: S.movesOf(r.path) };
  }
  /* ---------- 인쇄 ---------- */
  function print(html) {
    var p = document.getElementById('cbPrint'); if (!p) { p = document.createElement('div'); p.id = 'cbPrint'; p.className = 'cb-print'; document.body.appendChild(p); }
    p.innerHTML = html;
    var go = function () { G.print(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(go, 80); }); else setTimeout(go, 80);
  }
  /* ---------- 길잡이 큐비 · 꽃가루 · 돌리기 화살표 ---------- */
  function bot(mood) { /* 큐브 모양 친구 '큐비' — hi 웃음 · think 생각 · wow 신남 */
    var g = '', col = ['#3E9E6E', '#F2CD4B', '#EF9548', '#CC4B4B', '#3F72B8', '#F2CD4B', '#EF9548', '#3E9E6E', '#3F72B8'];
    for (var i = 0; i < 9; i++) g += '<rect x="' + (6 + (i % 3) * 18) + '" y="' + (6 + Math.floor(i / 3) * 18) + '" width="16" height="16" rx="4" fill="' + col[i] + '"/>';
    var eyes = mood === 'wow' ? '<path d="M17 27q4-6 8 0M39 27q4-6 8 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<circle cx="21" cy="26" r="6.5" fill="#fff"/><circle cx="43" cy="26" r="6.5" fill="#fff"/><circle cx="' + (mood === 'think' ? 23 : 21) + '" cy="' + (mood === 'think' ? 24 : 27) + '" r="3.3" fill="#1b1b1b"/><circle cx="' + (mood === 'think' ? 45 : 43) + '" cy="' + (mood === 'think' ? 24 : 27) + '" r="3.3" fill="#1b1b1b"/>';
    var mouth = mood === 'think' ? '<path d="M24 45h14" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="12" r="3" fill="#fff" stroke="#1b1b1b" stroke-width="1.5"/><circle cx="56" cy="5" r="2" fill="#fff" stroke="#1b1b1b" stroke-width="1.2"/>'
      : mood === 'wow' ? '<ellipse cx="32" cy="44" rx="8" ry="7" fill="#7a1a1a" stroke="#1b1b1b" stroke-width="2.5"/><path d="M4 4l4 4M60 4l-4 4M2 32h5M57 32h5" stroke="#D4A83C" stroke-width="3" stroke-linecap="round"/>'
      : '<path d="M22 41q10 10 20 0" stroke="#1b1b1b" stroke-width="3.5" fill="#fff" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="12" fill="#1b1b1b"/>' + g + eyes + mouth + '</svg>';
  }
  var reduce = G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function party(n) { /* 큐브 색 꽃가루 */
    if (reduce) return;
    var box = document.createElement('div'); box.className = 'cb-party'; box.setAttribute('aria-hidden', 'true');
    var cs = ['#F2CD4B', '#3E9E6E', '#EF9548', '#CC4B4B', '#3F72B8', '#FAF8F2'];
    for (var i = 0; i < (n || 46); i++) {
      var e = document.createElement('i'); e.style.left = (Math.random() * 100) + 'vw'; e.style.background = cs[i % 6];
      e.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); e.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      e.style.animationDelay = (Math.random() * .35) + 's'; e.style.animationDuration = (1.2 + Math.random() * .9) + 's'; box.appendChild(e);
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 2600);
  }
  var FCOL = { U: '#F2CD4B', D: '#FAF8F2', F: '#3E9E6E', R: '#EF9548', L: '#CC4B4B', B: '#3F72B8' };
  var ARW = { R: '↑', "R'": '↓', L: '↓', "L'": '↑', U: '←', "U'": '→', D: '→', "D'": '←', F: '↻', "F'": '↺', B: '↺', "B'": '↻', y: '⇐', "y'": '⇒', y2: '⇔', M: '↓', "M'": '↑' };
  function arrow(m) { return ARW[m] || ((ARW[m[0]] || '') + (m.slice(-1) === '2' ? '×2' : '')); }
  /* 기호 하나를 면 색 타일로 */
  function key(m, extra) { return '<i class="cb-key' + (extra || '') + '" style="--f:' + (FCOL[m[0]] || '#C9C3BA') + '"><b>' + prime(m) + '</b><small aria-hidden="true">' + arrow(m) + '</small></i>'; }
  /* 외톨이 낱말 막기: 글의 마지막 낱말들을 붙는 빈칸(U+00A0)으로 이어 마지막 줄에 짧은 낱말 하나만 남지 않게 함 */
  var NOB = 'main p, main li, main td, main th, main button, main label, main summary, main h2, main h3, main .cb-cg, main .cb-msg, main .cb-done, .tl-head p, .tl-how li';
  function nob(root) {
    [].forEach.call((root && root.querySelectorAll ? root : document).querySelectorAll(NOB), function (el) {
      if (el.closest('svg,textarea,.cb-paper,.cb-print')) return;
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), ts = [], n;
      while ((n = w.nextNode())) { if (!n.parentNode.closest('svg,textarea,script,style')) ts.push(n); }
      for (var i = ts.length - 1, later = false; i >= 0; i--) {
        var v = ts[i].nodeValue, t = later ? v : v.replace(/[\s\u00a0]+$/, ''); if (!t.trim()) continue;
        var sp = [], j; for (j = 0; j < t.length; j++) if (t[j] === ' ' || t[j] === '\u00a0') sp.push(j);
        if (!sp.length) { later = true; continue; } /* 뒤 글 조각(굵은 글씨 등)에 빈칸이 없으면 앞 조각으로 */
        /* 늘 같은 자리(끝에서 많아야 세 빈칸)만 붙여, 여러 번 돌아도 결과가 같음 */
        for (var c = 0; c < 3 && c < sp.length; c++) {
          var at = sp[sp.length - 1 - c], from = sp.length - 2 - c >= 0 ? sp[sp.length - 2 - c] + 1 : 0;
          if (t.slice(from).replace(/[^\p{L}\p{N}]/gu, '').length > 10) break; /* 붙인 덩어리가 너무 길면 오히려 낱말 중간에서 잘림 */
          if (/\S/.test(t.slice(0, at)) || i > 0) t = t.slice(0, at) + '\u00a0' + t.slice(at + 1);
          if (t.slice(at + 1).replace(/[^\p{L}\p{N}]/gu, '').length >= 5) break;
        }
        if (t !== v.slice(0, t.length)) ts[i].nodeValue = t + v.slice(t.length);
        return;
      }
    });
  }
  function nobStart() { nob(document); var q = 0; new MutationObserver(function () { if (q) return; q = 1; requestAnimationFrame(function () { q = 0; nob(document); }); }).observe(document.body, { childList: true, subtree: true }); }
  if (G.document) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', nobStart); else setTimeout(nobStart, 0); }
  G.CBU = { nob: nob, bot: bot, party: party, arrow: arrow, key: key, FCOL: FCOL, db: db, save: save, esc: esc, prime: prime, alg: alg, keys: keys, say: say, tools: tools, hint: hint, print: print, bfs: bfs, miniDone: miniDone, miniD: miniD, miniUp: miniUp };
})(window);
