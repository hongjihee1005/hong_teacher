/* 바둑 학습관 › 반 대회 점수판 (2026-12-07, 선생님용)
   리그전: 조를 나눠 조 안에서 모두와 한 번씩(원탁 방식 대진, 사람 수가 홀수면 판마다 한 명 쉼) — 이김 2·비김 1·짐 0점,
          같으면 ① 둘만 같을 때 둘의 경기 결과 ② 따낸 돌 차 ③ 따낸 돌 수 (이 자료에서 정한 순서).
   토너먼트: 2의 거듭제곱 칸에 시드 차례로 놓고 모자란 칸은 부전승. 비기면 다시 둠(이긴 사람만 고름).
   기록은 이 기기 localStorage hj-baduk-league-v1(파일로 저장·불러오기 가능). */
(function () {
  'use strict';
  var KEY = 'hj-baduk-league-v1';
  var RULES = {
    '5-1': '5줄 따먹기 바둑 · 먼저 1개 따내면 이김',
    '7-3': '7줄 따먹기 바둑 · 먼저 3개 따내면 이김',
    '9-5': '9줄 따먹기 바둑 · 먼저 5개 따내면 이김',
    '9-0': '9줄 바둑 · 집과 돌을 세어 많은 쪽이 이김'
  };
  var st = load();
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.v === 1) return o; } catch (e) {} return null; }
  function save() { try { if (st) localStorage.setItem(KEY, JSON.stringify(st)); else localStorage.removeItem(KEY); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s) { return document.querySelector(s); }
  function jo(w, a, b) { var c = w.charCodeAt(w.length - 1); return w + ((c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28) ? a : b); }

  /* ---------- 대진 만들기 ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function roundRobin(ids) { /* 원탁 방식 — 첫 자리는 그대로, 나머지는 한 칸씩 돎 */
    var a = ids.slice(); if (a.length % 2) a.push(-1);
    var n = a.length, rounds = [];
    for (var r = 0; r < n - 1; r++) {
      var ps = [], rest = -1;
      for (var i = 0; i < n / 2; i++) {
        var x = a[i], y = a[n - 1 - i];
        if (x < 0 || y < 0) { rest = x < 0 ? y : x; continue; }
        ps.push([x, y]);
      }
      rounds.push({ ps: ps, rest: rest });
      a = [a[0], a[n - 1]].concat(a.slice(1, n - 1));
    }
    /* 흑을 덜 맡은 사람이 흑(같으면 흑과 백 차이가 큰 쪽을 맞춤) */
    var bl = {}, gm = {};
    rounds.forEach(function (rd) { rd.ps.forEach(function (m) {
      var x = m[0], y = m[1], bx = bl[x] || 0, by = bl[y] || 0, gx = gm[x] || 0, gy = gm[y] || 0;
      if (by * 2 - gy < bx * 2 - gx) { m[0] = y; m[1] = x; }
      bl[m[0]] = (bl[m[0]] || 0) + 1; gm[x] = gx + 1; gm[y] = gy + 1;
    }); });
    return rounds;
  }
  function seedOrder(P) { var s = [1]; while (s.length < P) { var m = s.length * 2 + 1; s = [].concat.apply([], s.map(function (x) { return [x, m - x]; })); } return s; }
  function makeCup(ids, title) {
    var P = 2; while (P < ids.length) P *= 2;
    return { title: title, slots: seedOrder(P).map(function (k) { return k <= ids.length ? ids[k - 1] : -1; }), w: {} };
  }
  /* 토너먼트 판마다 두 사람과 이긴 사람을 계산(앞 판 결과를 바꾸면 뒤 판의 맞지 않는 결과는 저절로 빠짐) */
  function cupRounds(cup) {
    var cur = cup.slots.slice(), out = [], r = 0;
    while (cur.length > 1) {
      var ms = [], nx = [];
      for (var i = 0; i < cur.length; i += 2) {
        var a = cur[i], b = cur[i + 1], id = r + '-' + (i / 2), w = null, bye = false;
        if (a === null || b === null) w = null;
        else if (a < 0 && b < 0) { w = -1; bye = true; }
        else if (a < 0 || b < 0) { w = a < 0 ? b : a; bye = true; }
        else if (cup.w[id] === a || cup.w[id] === b) w = cup.w[id];
        ms.push({ id: id, a: a, b: b, w: w, bye: bye }); nx.push(w);
      }
      out.push(ms); cur = nx; r++;
    }
    return out;
  }

  /* ---------- 리그 순위 ---------- */
  function standings(g) {
    var rows = {};
    g.ids.forEach(function (p) { rows[p] = { p: p, gm: 0, w: 0, d: 0, l: 0, pt: 0, cap: 0, lost: 0 }; });
    g.rounds.forEach(function (rd, ri) {
      rd.ps.forEach(function (m, mi) {
        var res = st.res[g.no + '-' + ri + '-' + mi]; if (!res || !res.r) return;
        var B = rows[m[0]], W = rows[m[1]];
        B.gm++; W.gm++;
        if (res.r === 'b') { B.w++; B.pt += 2; W.l++; } else if (res.r === 'w') { W.w++; W.pt += 2; B.l++; } else { B.d++; W.d++; B.pt++; W.pt++; }
        var cb = +res.cb || 0, cw = +res.cw || 0; B.cap += cb; B.lost += cw; W.cap += cw; W.lost += cb;
      });
    });
    function h2h(x, y) { /* x가 y를 이겼으면 1 */
      var v = 0;
      g.rounds.forEach(function (rd, ri) { rd.ps.forEach(function (m, mi) {
        var res = st.res[g.no + '-' + ri + '-' + mi]; if (!res || !res.r || res.r === 'd') return;
        var win = res.r === 'b' ? m[0] : m[1], lose = res.r === 'b' ? m[1] : m[0];
        if (win === x && lose === y) v = 1; if (win === y && lose === x) v = -1;
      }); });
      return v;
    }
    var L = Object.keys(rows).map(function (k) { return rows[k]; });
    L.sort(function (a, b) {
      if (b.pt !== a.pt) return b.pt - a.pt;
      var same = L.filter(function (x) { return x.pt === a.pt; }).length;
      if (same === 2) { var h = h2h(a.p, b.p); if (h) return -h; }
      if ((b.cap - b.lost) !== (a.cap - a.lost)) return (b.cap - b.lost) - (a.cap - a.lost);
      if (b.cap !== a.cap) return b.cap - a.cap;
      return a.p - b.p;
    });
    L.forEach(function (x, i) {
      var y = L[i - 1];
      x.rk = (y && y.pt === x.pt && y.cap - y.lost === x.cap - x.lost && y.cap === x.cap && !(L.filter(function (z) { return z.pt === x.pt; }).length === 2 && h2h(y.p, x.p))) ? y.rk : i + 1;
    });
    return L;
  }

  /* ---------- 화면 ---------- */
  var setup = $('#lgSetup'), board = $('#lgBoard');
  function nm(p) { return p < 0 ? '부전승' : esc(st.names[p]); }

  function parseNames(t) {
    var seen = {}, out = [];
    t.split(/[\n,]/).forEach(function (s) {
      s = s.replace(/\s+/g, ' ').trim().slice(0, 20); if (!s) return;
      var k = s, n = 2; while (seen[k]) k = s + ' ' + (n++);
      seen[k] = 1; out.push(k);
    });
    return out.slice(0, 40);
  }
  function fromClass() {
    try {
      var D = JSON.parse(localStorage.getItem('hj-class-v1') || 'null'); if (!D) return '';
      if (D.names && String(D.names).trim()) return String(D.names).split('\n').map(function (l) { l = l.trim(); var m = l.match(/^(\d+)번\s*(.*)$/); return m ? (m[2] || m[1] + '번') : l; }).filter(Boolean).join('\n');
      var n = Math.max(1, Math.min(40, +D.count || 0)), a = []; for (var i = 1; i <= n; i++) a.push(i + '번'); return D.count ? a.join('\n') : '';
    } catch (e) { return ''; }
  }

  function showSetup() {
    board.hidden = true; setup.hidden = false;
    var ta = $('#lgNames');
    if (!ta.value && st) ta.value = st.names.join('\n');
    countNames();
  }
  function countNames() {
    var n = parseNames($('#lgNames').value).length, fmt = val('fmt'), k = +val('size');
    var msg = n + '명';
    if (n >= 2 && fmt === 'league') { var g = Math.ceil(n / k), mx = Math.ceil(n / g); msg += ' → ' + g + '개 조(조마다 ' + Math.floor(n / g) + (n % g ? '~' + mx : '') + '명), 한 사람이 ' + (mx - 1) + '판쯤 둬요'; }
    if (n >= 2 && fmt === 'cup') { var P = 2, R = 1; while (P < n) { P *= 2; R++; } msg += ' → ' + R + '판 이기면 우승' + (P - n ? ', 부전승 ' + (P - n) + '명' : ''); }
    if (n < 2) msg += ' · 두 명 이상 적어 주세요';
    $('#lgCount').textContent = msg;
  }
  function val(k) { var b = document.querySelector('[data-set="' + k + '"].lg-on'); return b ? b.dataset.v : ''; }

  function start() {
    var names = parseNames($('#lgNames').value);
    if (names.length < 2) { alert('참가하는 사람을 두 명 이상 적어 주세요.'); return; }
    if (st && !confirm('지금 대회 기록을 지우고 새 대회를 만들까요?')) return;
    var ids = names.map(function (_, i) { return i; }), mix = val('order') === 'mix';
    if (mix) ids = shuffle(ids);
    var fmt = val('fmt');
    st = { v: 1, title: ($('#lgTitle').value.trim() || '우리 반 바둑 대회').slice(0, 30), rule: val('rule'), fmt: fmt, names: names, res: {}, groups: [], cup: null, made: new Date().toISOString().slice(0, 10) };
    if (fmt === 'league') {
      var k = +val('size'), G = Math.ceil(names.length / k), gs = [];
      for (var g = 0; g < G; g++) gs.push([]);
      ids.forEach(function (p, i) { gs[i % G].push(p); }); /* 고루 나눔 */
      st.groups = gs.map(function (m, g) { return { no: g, ids: m, rounds: roundRobin(m) }; });
    } else st.cup = makeCup(ids, '토너먼트');
    save(); render();
  }

  function render() {
    if (!st) { showSetup(); return; }
    setup.hidden = true; board.hidden = false;
    var h = '<div class="lg-head"><h2>' + esc(st.title) + '</h2><p>' + esc(RULES[st.rule] || '') + ' · 만든 날 ' + st.made + '</p></div>';
    if (st.fmt === 'league') {
      var done = 0, all = 0;
      st.groups.forEach(function (g) { g.rounds.forEach(function (rd, ri) { rd.ps.forEach(function (m, mi) { all++; var r = st.res[g.no + '-' + ri + '-' + mi]; if (r && r.r) done++; }); }); });
      h += '<p class="lg-prog">결과를 적은 판 <b>' + done + '</b> / ' + all + '</p><div class="lg-groups">' + st.groups.map(groupHTML).join('') + '</div>';
      if (st.groups.length > 1) h += '<div class="lg-final"><button type="button" data-act="final">조 1등끼리 결승 토너먼트 ' + (st.cup ? '다시 ' : '') + '만들기</button>' + (st.cup ? '' : '<small>모든 조의 판을 마친 뒤에 눌러요.</small>') + '</div>';
    }
    if (st.cup) h += cupHTML(st.cup);
    board.querySelector('.lg-out').innerHTML = h;
  }

  function groupHTML(g) {
    var L = standings(g), G = st.groups.length > 1 ? (g.no + 1) + '조' : '순위표';
    var t = '<section class="lg-group"><h3>' + G + '</h3><table class="lg-tab"><thead><tr><th scope="col">순위</th><th scope="col">이름</th><th scope="col">판</th><th scope="col">이김</th><th scope="col">비김</th><th scope="col">짐</th><th scope="col">점수</th><th scope="col" title="따낸 돌 − 따인 돌">따낸 돌</th></tr></thead><tbody>' +
      L.map(function (x) {
        return '<tr' + (x.rk === 1 && x.gm ? ' class="lg-top"' : '') + '><td>' + (x.gm ? x.rk : '·') + '</td><th scope="row">' + nm(x.p) + '</th><td>' + x.gm + '</td><td>' + x.w + '</td><td>' + x.d + '</td><td>' + x.l + '</td><td class="lg-pt">' + x.pt + '</td><td>' + x.cap + (x.gm ? ' <small>(' + (x.cap - x.lost >= 0 ? '+' : '') + (x.cap - x.lost) + ')</small>' : '') + '</td></tr>';
      }).join('') + '</tbody></table>';
    t += g.rounds.map(function (rd, ri) {
      return '<div class="lg-round"><h4>' + (ri + 1) + '회전</h4>' + rd.ps.map(function (m, mi) {
        var id = g.no + '-' + ri + '-' + mi, r = st.res[id] || {};
        function b(v, txt) { return '<button type="button" class="lg-r' + (r.r === v ? ' lg-on' : '') + '" data-res="' + id + '" data-v="' + v + '" aria-pressed="' + (r.r === v) + '">' + txt + '</button>'; }
        return '<div class="lg-match' + (r.r ? ' lg-done' : '') + '"><span class="lg-pl lg-b"><i aria-hidden="true"></i>' + nm(m[0]) + '</span>' +
          '<span class="lg-rs" role="group" aria-label="' + nm(m[0]) + ' 대 ' + nm(m[1]) + ' 결과">' + b('b', '흑 이김') + b('d', '비김') + b('w', '백 이김') + '</span>' +
          '<span class="lg-pl lg-w"><i aria-hidden="true"></i>' + nm(m[1]) + '</span>' +
          '<span class="lg-cap">따낸 돌 <input type="number" min="0" max="99" inputmode="numeric" data-cap="' + id + '" data-c="cb" value="' + (r.cb != null ? r.cb : '') + '" aria-label="' + nm(m[0]) + '(흑)이 따낸 돌"> : <input type="number" min="0" max="99" inputmode="numeric" data-cap="' + id + '" data-c="cw" value="' + (r.cw != null ? r.cw : '') + '" aria-label="' + nm(m[1]) + '(백)이 따낸 돌"></span></div>';
      }).join('') + (rd.rest >= 0 ? '<p class="lg-rest">쉬는 사람: ' + nm(rd.rest) + '</p>' : '') + '</div>';
    }).join('');
    return t + '</section>';
  }

  function cupHTML(cup) {
    var R = cupRounds(cup), n = R.length, champ = R[n - 1][0].w;
    function rname(r) { var left = n - r; return left === 1 ? '결승' : left === 2 ? '준결승' : Math.pow(2, left) + '강'; }
    var h = '<section class="lg-cup"><h3>' + esc(cup.title) + '</h3><p class="lg-note">이긴 사람 이름을 눌러요. 비기면 다시 둬요. 위에 적힌 사람이 흑(먼저)이에요.</p><div class="lg-bracket">';
    R.forEach(function (ms, r) {
      h += '<div class="lg-col"><h4>' + rname(r) + '</h4><div class="lg-cms">' + ms.map(function (m) {
        if (m.bye && m.w === -1) return '<div class="lg-cm lg-empty"></div>';
        function side(p, color) {
          if (p === null) return '<span class="lg-cp lg-tbd">' + '<i class="st-' + color + '"></i>기다리는 중</span>';
          if (p < 0) return '<span class="lg-cp lg-bye">부전승</span>';
          var on = m.w === p;
          return '<button type="button" class="lg-cp' + (on ? ' lg-on' : '') + (m.w !== null && !on ? ' lg-lose' : '') + '" ' + (m.bye ? 'disabled' : 'data-cup="' + m.id + '" data-p="' + p + '"') + ' aria-pressed="' + on + '">' + '<i class="st-' + color + '"></i>' + nm(p) + '</button>';
        }
        return '<div class="lg-cm">' + side(m.a, 'b') + side(m.b, 'w') + '</div>';
      }).join('') + '</div></div>';
    });
    h += '<div class="lg-col lg-champ"><h4>우승</h4><div class="lg-cms"><div class="lg-cm">' + (champ !== null && champ >= 0 ? '<span class="lg-win"><img src="img/league.webp" alt="">' + nm(champ) + '</span>' : '<span class="lg-cp lg-tbd">?</span>') + '</div></div></div></div></section>';
    return h;
  }

  /* ---------- 누르기 ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-set]');
    if (t) { [].forEach.call(document.querySelectorAll('[data-set="' + t.dataset.set + '"]'), function (b) { var on = b === t; b.classList.toggle('lg-on', on); b.setAttribute('aria-pressed', on); }); syncSetup(); countNames(); return; }
    if (e.target.closest('#lgClass')) { var s = fromClass(); if (!s) alert('이 기기의 우리 반 교실에 학생 명단이 없어요. 이름을 직접 적어 주세요.'); else { $('#lgNames').value = s; countNames(); } return; }
    if (e.target.closest('#lgStart')) { start(); return; }
    var r = e.target.closest('[data-res]');
    if (r) { var o = st.res[r.dataset.res] || (st.res[r.dataset.res] = {}); o.r = o.r === r.dataset.v ? null : r.dataset.v; save(); keep(render); return; }
    var c = e.target.closest('[data-cup]');
    if (c) { var cup = st.cup, p = +c.dataset.p; cup.w[c.dataset.cup] = cup.w[c.dataset.cup] === p ? null : p; save(); keep(render); return; }
    var a = e.target.closest('[data-act]'); if (!a) return;
    var act = a.dataset.act;
    if (act === 'final') {
      var tops = st.groups.map(function (g) { var L = standings(g); return L[0]; });
      var left = 0; st.groups.forEach(function (g) { g.rounds.forEach(function (rd, ri) { rd.ps.forEach(function (m, mi) { var x = st.res[g.no + '-' + ri + '-' + mi]; if (!x || !x.r) left++; }); }); });
      var tie = st.groups.some(function (g) { var L = standings(g); return L[1] && L[1].rk === 1; });
      if ((left || tie) && !confirm((left ? '아직 결과를 적지 않은 판이 ' + left + '개 있어요. ' : '') + (tie ? '1등이 둘 이상인 조가 있어요(맨 위 사람으로 만들어요). ' : '') + '그래도 만들까요?')) return;
      if (st.cup && !confirm('지금 결승 토너먼트 기록을 지우고 다시 만들까요?')) return;
      st.cup = makeCup(tops.map(function (x) { return x.p; }), '조 1등 결승 토너먼트'); save(); render();
      var cupEl = board.querySelector('.lg-cup'); if (cupEl) cupEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (act === 'edit') { $('#lgNames').value = st.names.join('\n'); $('#lgTitle').value = st.title; showSetup(); }
    if (act === 'big') { document.body.classList.toggle('lg-big'); a.textContent = document.body.classList.contains('lg-big') ? '보통 크기로' : '크게 보기'; if (document.body.classList.contains('lg-big') && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); else if (document.fullscreenElement) document.exitFullscreen(); }
    if (act === 'print') window.print();
    if (act === 'save') {
      var blob = new Blob([JSON.stringify(st, null, 1)], { type: 'application/json' }), u = URL.createObjectURL(blob), l = document.createElement('a');
      l.href = u; l.download = 'baduk-league-' + st.made + '.json'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
    }
    if (act === 'load') $('#lgFile').click();
    if (act === 'reset' && confirm('대회 기록을 모두 지울까요? 지우면 되돌릴 수 없어요.')) { st = null; save(); $('#lgNames').value = ''; showSetup(); }
  });
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && document.body.classList.contains('lg-big')) { document.body.classList.remove('lg-big'); var a = document.querySelector('[data-act="big"]'); if (a) a.textContent = '크게 보기'; } });
  document.addEventListener('change', function (e) {
    var c = e.target.closest('[data-cap]');
    if (c) { var o = st.res[c.dataset.cap] || (st.res[c.dataset.cap] = {}); var v = c.value === '' ? null : Math.max(0, Math.min(99, Math.round(+c.value) || 0)); o[c.dataset.c] = v; save(); keep(render); }
    if (e.target.id === 'lgFile' && e.target.files[0]) {
      var rd = new FileReader();
      rd.onload = function () {
        try { var o = JSON.parse(rd.result); if (!o || o.v !== 1 || !Array.isArray(o.names)) throw 0; if (st && !confirm('지금 대회 기록 대신 이 파일의 대회를 불러올까요?')) return; st = o; save(); render(); }
        catch (x) { alert('이 점수판에서 저장한 파일이 아니에요.'); }
      };
      rd.readAsText(e.target.files[0]); e.target.value = '';
    }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'lgNames') countNames(); });
  function keep(fn) { var y = window.scrollY, f = document.activeElement, sel = f && f.dataset ? (f.dataset.res ? '[data-res="' + f.dataset.res + '"][data-v="' + f.dataset.v + '"]' : f.dataset.cap ? '[data-cap="' + f.dataset.cap + '"][data-c="' + f.dataset.c + '"]' : f.dataset.cup ? '[data-cup="' + f.dataset.cup + '"][data-p="' + f.dataset.p + '"]' : '') : ''; fn(); window.scrollTo(0, y); if (sel) { var n = document.querySelector(sel); if (n) n.focus({ preventScroll: true }); } }
  function syncSetup() { var lg = val('fmt') === 'league'; $('#lgSizeRow').hidden = !lg; }

  syncSetup();
  if (st) render(); else showSetup();
  window.LG = { roundRobin: roundRobin, seedOrder: seedOrder, cupRounds: cupRounds, makeCup: makeCup }; /* 점검용 */
})();
