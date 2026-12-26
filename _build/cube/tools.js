/* 루빅스 큐브 학습관 — 도구 쪽(window.CB_PAGE.tool: helper · timer · cards · mosaic) */
(function (G) {
  'use strict';
  var C = G.CUBE, S = G.CSOLVE, V = G.CVIEW, K = G.CB_COURSE, U = G.CBU, PG = G.CB_PAGE || {};
  var root = document.getElementById('cbApp'); if (!root || !PG.tool) return;
  var DB = U.db(), esc = U.esc, P = U.prime;
  function save() { U.save(DB); }
  var COLS = ['Y', 'W', 'G', 'O', 'R', 'B'];
  function tabs(list, cb) {
    var h = '<div class="cb-th"><h1>' + PG.name + '</h1><div class="cb-tabs" role="tablist">' + list.map(function (t, i) { return '<button role="tab" data-i="' + i + '">' + t + '</button>'; }).join('') + '</div></div><div class="cb-panel"></div>';
    root.innerHTML = h; var panel = root.querySelector('.cb-panel'), bs = root.querySelectorAll('.cb-tabs button');
    function sel(i) { bs.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); }); U.keys(null); panel.innerHTML = ''; cb(i, panel); }
    bs.forEach(function (b, i) { b.onclick = function () { sel(i); }; });
    return sel;
  }
  function pal(host, cur, on) {
    host.innerHTML = '<div class="cb-pal" role="group" aria-label="색 고르기">' + COLS.map(function (c) { return '<button data-c="' + c + '" aria-pressed="' + (c === cur) + '" style="background:' + C.COLORS[c] + '" title="' + C.CNAME[c] + '" aria-label="' + C.CNAME[c] + '"></button>'; }).join('') + '</div>';
    host.querySelectorAll('button').forEach(function (b) { b.onclick = function () { host.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); on(b.dataset.c); }; });
  }
  function ao(list, k) { /* k개 중 가장 빠른·느린 기록을 빼고 평균(ms) */
    if (list.length < k) return null; var a = list.slice(-k).slice().sort(function (x, y) { return x - y; }).slice(1, k - 1);
    return a.reduce(function (s, x) { return s + x; }, 0) / a.length;
  }
  function fmt(ms) { if (ms == null || !isFinite(ms)) return '–'; var s = ms / 1000; return s >= 60 ? Math.floor(s / 60) + ':' + ('0' + (s % 60).toFixed(2)).slice(-5) : s.toFixed(2); }

  /* ================= 큐브 도우미 ================= */
  function checkState(st) {
    var cnt = {}; COLS.forEach(function (c) { cnt[c] = 0; }); var blank = 0;
    for (var i = 0; i < 54; i++) { if (cnt[st[i]] === undefined) blank++; else cnt[st[i]]++; }
    if (blank) return '아직 칠하지 않은 칸이 ' + blank + '개 있어요.';
    var over = COLS.filter(function (c) { return cnt[c] !== 9; });
    if (over.length) return '색마다 9칸이어야 해요: ' + over.map(function (c) { return C.CNAME[c] + ' ' + cnt[c] + '칸'; }).join(', ') + '.';
    var want = {}; C.PIECES.corner.concat(C.PIECES.edge).forEach(function (g) { want[g.map(function (i) { return C.SOLVED[i]; }).sort().join('')] = 0; });
    var badp = [];
    C.PIECES.corner.concat(C.PIECES.edge).forEach(function (g) { var k = g.map(function (i) { return st[i]; }).sort().join(''); if (want[k] === undefined) badp.push(g.map(function (i) { return C.CNAME[st[i]]; }).join('·')); else want[k]++; });
    if (badp.length) return '진짜 큐브에 없는 조각이 있어요: ' + badp.slice(0, 3).join(' / ') + ' — 그 칸들의 색을 다시 확인해요.';
    var dup = Object.keys(want).filter(function (k) { return want[k] !== 1; });
    if (dup.length) return '같은 조각이 두 번 나왔어요(또는 빠졌어요). 색을 다시 확인해요.';
    var r = S.solveAll(st, 80);
    if (!r.ok) return '이 색 배치는 진짜 큐브에서 나올 수 없어요. 조각을 빼서 끼웠거나 꼭짓점이 돌아가 있으면 이렇게 돼요. 칠한 색을 다시 확인해요.';
    return null;
  }
  function helper() {
    var st = C.SOLVED.split('').map(function (c, i) { return i % 9 === 4 ? c : '.'; }).join(''), color = 'Y', v = null;
    tabs(['색 칠해서 묻기', '섞기 기호로 묻기'], function (i, panel) { if (i === 0) paint(panel); else byAlg(panel); })(0);
    function paint(panel) {
      panel.className = 'cb-panel cb-split';
      panel.innerHTML = '<div class="cb-l"><div class="cb-palhost"></div><div class="cb-netin"></div><div class="cb-row c"><button class="cb-btn sm" data-a="solved">맞춘 큐브로 채우기</button><button class="cb-btn sm" data-a="clear">{i:reset}모두 지우기</button></div></div>' +
        '<div class="cb-r"><h2 class="cb-h">내 큐브 색을 그대로 칠해요</h2><div class="cb-txt"><p>진짜 큐브를 <b>노란 면 위, 초록 면 앞</b>으로 들고 같은 색으로 칠해요. 가운데 칸은 정해져 있어요.</p><p class="cb-face">U 위 <i></i> F 앞 <i></i> R 오른쪽 <i></i> B 뒤 <i></i> L 왼쪽 <i></i> D 아래</p></div><p><button class="cb-btn go" data-a="go">도우미에게 묻기{i:next}</button></p><div class="cb-msg" aria-live="polite"></div><div class="cb-res"></div></div>';
      pal(panel.querySelector('.cb-palhost'), color, function (c) { color = c; });
      var net = panel.querySelector('.cb-netin');
      function draw() { net.innerHTML = V.net(st.replace(/\./g, '?'), { cell: 34, letters: true, w: 420 }); net.querySelectorAll('rect[data-i]').forEach(function (r) { var i = +r.getAttribute('data-i'); if (st[i] === '.') r.setAttribute('fill', '#454C58'); r.setAttribute('role', 'button'); r.setAttribute('aria-label', C.ST[i].f + '면 ' + (i % 9 + 1) + '번 칸'); }); }
      draw();
      net.onclick = function (e) { var r = e.target.closest('rect[data-i]'); if (!r) return; var i = +r.getAttribute('data-i'); if (i % 9 === 4) return; st = st.slice(0, i) + color + st.slice(i + 1); draw(); };
      panel.querySelector('[data-a=solved]').onclick = function () { st = C.SOLVED; draw(); };
      panel.querySelector('[data-a=clear]').onclick = function () { st = C.SOLVED.split('').map(function (c, i) { return i % 9 === 4 ? c : '.'; }).join(''); draw(); panel.querySelector('.cb-res').innerHTML = ''; };
      panel.querySelector('[data-a=go]').onclick = function () {
        var m = panel.querySelector('.cb-msg'), e = checkState(st);
        if (e) { m.className = 'cb-msg bad'; m.textContent = e; panel.querySelector('.cb-res').innerHTML = ''; return; }
        m.className = 'cb-msg ok'; m.textContent = '좋아요! 진짜 큐브에서 나올 수 있는 색이에요.';
        guide(panel.querySelector('.cb-res'), st, function (ns) { st = ns; draw(); });
      };
    }
    function byAlg(panel) {
      panel.className = 'cb-panel cb-alone';
      panel.innerHTML = '<h2 class="cb-h">섞기 기호로 큐브를 만들어요</h2><div class="cb-txt"><p>맞춘 큐브를 노란 면 위, 초록 면 앞으로 들고 이 기호대로 섞으면, 도우미가 단계마다 알려 줘요.</p></div><div class="cb-row"><input class="cb-in" style="flex:1 1 300px" aria-label="섞기 기호" placeholder="예: R U R′ U′ F2 …"><button class="cb-btn" data-a="rnd">섞기 만들기</button><button class="cb-btn go" data-a="go">큐브 만들기{i:next}</button></div><div class="cb-msg"></div><div class="cb-res"></div>';
      var inp = panel.querySelector('.cb-in');
      panel.querySelector('[data-a=rnd]').onclick = function () { inp.value = P(K.rs(20)); };
      panel.querySelector('[data-a=go]').onclick = function () {
        var a = C.parse(inp.value).filter(function (m) { return /^[UDRLFB]/.test(m); }), m = panel.querySelector('.cb-msg');
        if (!a.length) { m.className = 'cb-msg bad'; m.textContent = '기호를 읽지 못했어요. U D R L F B와 ′(또는 \'), 2를 써요.'; return; }
        m.className = 'cb-msg'; m.textContent = '읽은 기호 ' + a.length + '개: ' + P(a.join(' '));
        guide(panel.querySelector('.cb-res'), C.apply(C.SOLVED, a));
      };
    }
    function guide(host, st0, onSet) {
      var st = st0;
      host.innerHTML = '<div class="cb-scr"><div class="cb-main"><div class="cb-gd"></div></div><div class="cb-side"><div class="cb-cube"></div><div class="cb-cap">끌어서 둘러볼 수 있어요.</div></div></div>';
      var vv = V.make(host.querySelector('.cb-cube'), { state: st }), gd = host.querySelector('.cb-gd');
      function show() {
        var si = S.stageOf(st), names = S.STAGES.map(function (x) { return x.name; });
        if (si >= names.length) { gd.innerHTML = '<p class="cb-done">다 맞췄어요! 모든 면이 한 색이에요.</p>'; return; }
        var h = U.hint(st, { stage: 'any' }, []);
        gd.innerHTML = '<ol class="cb-stg">' + names.map(function (n, i) { return '<li class="' + (i < si ? 'ok' : i === si ? 'now' : '') + '">' + n + '</li>'; }).join('') + '</ol>' +
          '<div class="cb-box">' + (h ? h.html : '도우미가 길을 찾지 못했어요.') + '</div>' + (h && h.moves ? '<div class="cb-row"><button class="cb-btn go sm" data-a="play">{i:play}보여 주기</button><span class="cb-cg">보여 준 뒤 그 상태에서 이어서 알려 줘요. 진짜 큐브도 똑같이 돌려요.</span></div>' : '');
        var b = gd.querySelector('[data-a=play]');
        if (b) b.onclick = function () { if (vv.busy()) return; b.disabled = true; vv.play(h.moves, { gap: 120 }).then(function () { st = C.apply(st, h.moves); if (onSet) onSet(st); show(); }); };
      }
      show();
    }
  }

  /* ================= 타이머 · 기록표 · 대회 ================= */
  var KINDS = [['all', '처음부터 끝까지'], ['f2l', '두 층까지'], ['cross', '흰 십자까지'], ['mini', '2×2 큐브']];
  function timer() {
    var sel = tabs(['기록 재기', '기록과 그래프', '우리 반 대회'], function (i, panel) { panel.className = 'cb-panel' + (i ? ' cb-alone cb-wide' : ' cb-tm'); [measure, records, contest][i](panel); });
    sel(location.hash === '#contest' ? 2 : 0);
  }
  function measure(panel) {
    var kind = DB.tk || 'all', scr = K.rs(kind === 'mini' ? 10 : 20), state = 'idle', t0 = 0, raf = 0, holdT = 0, insp = !!DB.insp, iT = 0;
    panel.innerHTML = '<div class="cb-row"><label>무엇을 잴까요? <select class="cb-in">' + KINDS.map(function (k) { return '<option value="' + k[0] + '"' + (k[0] === kind ? ' selected' : '') + '>' + k[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="cb-row"><input type="checkbox" class="cb-insp"' + (insp ? ' checked' : '') + '> 15초 살펴보기</label></div>' +
      '<div class="cb-scrrow"><b>섞기</b><span class="cb-alg cb-scr1"></span><button class="cb-btn sm" data-a="new">{i:reset}새 섞기</button></div>' +
      '<div class="cb-clock" tabindex="0" role="button" aria-label="타이머: 꾹 누르고 있다가 떼면 시작, 다시 누르면 멈춤">0.00</div>' +
      '<p class="cb-cg" style="text-align:center">스페이스 바(또는 이 칸)를 <b>꾹 누르고 있다가</b> 초록색이 되면 떼요. 다 맞추면 아무 키나 칸을 눌러 멈춰요.</p>' +
      '<div class="cb-row c"><b class="cb-sum"></b></div><div class="cb-last"></div>';
    var clock = panel.querySelector('.cb-clock'), sc = panel.querySelector('.cb-scr1');
    function setScr() { scr = K.rs(kind === 'mini' ? 10 : 20); sc.textContent = P(scr); }
    setScr();
    panel.querySelector('select').onchange = function (e) { kind = DB.tk = e.target.value; save(); setScr(); summary(); };
    panel.querySelector('.cb-insp').onchange = function (e) { insp = DB.insp = e.target.checked; save(); };
    panel.querySelector('[data-a=new]').onclick = setScr;
    function tick() { if (state === 'run') { clock.textContent = fmt(performance.now() - t0); raf = requestAnimationFrame(tick); } else if (state === 'insp') { var r = 15 - Math.floor((performance.now() - iT) / 1000); clock.textContent = r > 0 ? r : '시작!'; raf = requestAnimationFrame(tick); } }
    function down() {
      if (state === 'run') { cancelAnimationFrame(raf); var ms = performance.now() - t0; state = 'done'; clock.textContent = fmt(ms); clock.className = 'cb-clock'; DB.rec.push({ t: Math.round(ms), d: new Date().toISOString().slice(0, 10), k: kind, s: scr }); if (DB.rec.length > 500) DB.rec.shift(); save(); summary(); setScr(); return; }
      if (state === 'idle' || state === 'done' || state === 'insp') { state = state === 'insp' ? 'holdI' : 'hold'; clock.className = 'cb-clock hold'; holdT = setTimeout(function () { clock.className = 'cb-clock ready'; state = state === 'holdI' ? 'readyI' : 'ready'; }, 300); }
    }
    function up() {
      if (state === 'hold' || state === 'holdI') { clearTimeout(holdT); clock.className = 'cb-clock'; state = state === 'holdI' ? 'insp' : 'idle'; return; }
      if (state === 'ready' && insp) { state = 'insp'; iT = performance.now(); clock.className = 'cb-clock'; tick(); return; }
      if (state === 'ready' || state === 'readyI') { cancelAnimationFrame(raf); state = 'run'; t0 = performance.now(); clock.className = 'cb-clock'; tick(); }
      if (state === 'done') state = 'idle';
    }
    clock.addEventListener('pointerdown', function (e) { e.preventDefault(); down(); });
    clock.addEventListener('pointerup', function (e) { e.preventDefault(); up(); });
    U.keys(function (e) {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (state === 'run') { e.preventDefault(); down(); return; }
      if (e.code === 'Space' && !e.repeat) { e.preventDefault(); down(); }
    });
    G.onkeyup = function (e) { if (e.code === 'Space') { e.preventDefault(); up(); } };
    function summary() {
      var l = DB.rec.filter(function (r) { return r.k === kind; }).map(function (r) { return r.t; });
      panel.querySelector('.cb-sum').textContent = l.length ? '가장 빠름 ' + fmt(Math.min.apply(null, l)) + '초, ' + (ao(l, 5) ? '다섯 번 평균 ' + fmt(ao(l, 5)) + '초' : '다섯 번 재면 평균이 나와요') : '아직 기록이 없어요.';
      panel.querySelector('.cb-last').innerHTML = l.length ? '<div class="cb-time">' + l.slice(-12).map(function (t) { return '<span>' + fmt(t) + '</span>'; }).join('') + '</div>' : '';
    }
    summary();
  }
  function graph(list) {
    if (list.length < 2) return '<p class="cb-cg">기록이 두 개 넘으면 그래프가 나와요.</p>';
    var W = 640, H = 240, pad = 44, mx = Math.max.apply(null, list) * 1.1, n = list.length;
    var x = function (i) { return pad + (W - pad - 12) * (n === 1 ? 0 : i / (n - 1)); }, y = function (t) { return H - 28 - (H - 48) * t / mx; };
    var g = '<svg class="cb-graph" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="기록 그래프(아래로 갈수록 빠름)">';
    for (var k = 0; k <= 4; k++) { var v = mx * k / 4; g += '<line x1="' + pad + '" x2="' + (W - 8) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="currentColor" stroke-opacity=".2"/><text x="' + (pad - 6) + '" y="' + (y(v) + 4) + '" font-size="12" text-anchor="end" fill="currentColor">' + Math.round(v / 1000) + '초</text>'; }
    g += '<polyline fill="none" stroke="#FFD02E" stroke-width="3" points="' + list.map(function (t, i) { return x(i) + ',' + y(t); }).join(' ') + '"/>';
    list.forEach(function (t, i) { g += '<circle cx="' + x(i) + '" cy="' + y(t) + '" r="4" fill="#FFD02E"/>'; });
    var a5 = []; for (var i = 4; i < n; i++) a5.push([i, ao(list.slice(0, i + 1), 5)]);
    if (a5.length > 1) g += '<polyline fill="none" stroke="#6FA8FF" stroke-width="2.5" stroke-dasharray="6 4" points="' + a5.map(function (p) { return x(p[0]) + ',' + y(p[1]); }).join(' ') + '"/>';
    g += '<text x="' + pad + '" y="' + (H - 8) + '" font-size="12" fill="currentColor">처음</text><text x="' + (W - 8) + '" y="' + (H - 8) + '" font-size="12" text-anchor="end" fill="currentColor">최근</text></svg>';
    return g + '<p class="cb-cg">노란 선: 한 번씩 잰 기록, 파란 점선: 다섯 번 평균. 선이 내려갈수록 빨라진 거예요.</p>';
  }
  function records(panel) {
    var kind = DB.tk || 'all';
    function draw() {
      var l = DB.rec.map(function (r, i) { return Object.assign({ i: i }, r); }).filter(function (r) { return r.k === kind; });
      panel.innerHTML = '<div class="cb-row"><label>종류 <select class="cb-in">' + KINDS.map(function (k) { return '<option value="' + k[0] + '"' + (k[0] === kind ? ' selected' : '') + '>' + k[1] + '</option>'; }).join('') + '</select></label><span class="cb-sp"></span><button class="cb-btn sm" data-a="print">{i:print}기록표 인쇄</button><button class="cb-btn sm" data-a="clear">기록 모두 지우기</button></div>' +
        graph(l.map(function (r) { return r.t; })) +
        (l.length ? '<table class="cb-tbl"><thead><tr><th>번</th><th>날짜</th><th>기록(초)</th><th>그때 다섯 번 평균</th><th></th></tr></thead><tbody>' + l.slice().reverse().slice(0, 60).map(function (r, j) { var upto = l.slice(0, l.length - j).map(function (x) { return x.t; }); return '<tr><td>' + (l.length - j) + '</td><td>' + r.d + '</td><td>' + fmt(r.t) + '</td><td>' + fmt(ao(upto, 5)) + '</td><td><button class="cb-btn sm" data-del="' + r.i + '" aria-label="이 기록 지우기">지우기</button></td></tr>'; }).join('') + '</tbody></table>' : '<p>아직 기록이 없어요. ‘기록 재기’에서 재 보세요.</p>') +
        '<p class="cb-cg">기록은 이 기기(브라우저)에만 저장돼요.</p>';
      panel.querySelector('select').onchange = function (e) { kind = DB.tk = e.target.value; save(); draw(); };
      panel.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () { DB.rec.splice(+b.dataset.del, 1); save(); draw(); }; });
      panel.querySelector('[data-a=clear]').onclick = function () { if (confirm('이 기기의 큐브 기록을 모두 지울까요?')) { DB.rec = []; save(); draw(); } };
      panel.querySelector('[data-a=print]').onclick = function () { U.print(recordSheet(l)); };
    }
    draw();
  }
  function recordSheet(l) {
    var rows = ''; for (var i = 0; i < 20; i++) { var r = l && l[i]; rows += '<tr><td>' + (i + 1) + '</td><td>' + (r ? r.d : '') + '</td><td style="height:8.5mm"></td><td>' + (r ? fmt(r.t) : '') + '</td><td></td></tr>'; }
    return '<div class="pg"><p class="cb-ph1">루빅스 큐브 기록표 <span style="font-size:11pt;font-weight:400">이름 ＿＿＿＿＿＿＿</span></p><table class="cb-pt"><thead><tr><th style="width:9mm">번</th><th style="width:28mm">날짜</th><th>무엇을 맞췄나요(전체 · 두 층 · 흰 십자 · 2×2)</th><th style="width:26mm">기록(초)</th><th style="width:40mm">다섯 번 평균</th></tr></thead><tbody>' + rows + '</tbody></table><p style="font-size:10pt">다섯 번 평균: 다섯 기록 중 가장 빠른 것과 가장 느린 것을 빼고 남은 세 기록을 더해 3으로 나눠요.</p></div>';
  }
  function contest(panel) {
    var cs = DB.contest || (DB.contest = { rows: [], scr: [] });
    if (!cs.scr || cs.scr.length !== 5) cs.scr = [0, 1, 2, 3, 4].map(function () { return K.rs(20); });
    function draw() {
      var rk = cs.rows.map(function (r, i) {
        var t = r.t.map(function (x) { var v = String(x || '').trim(); if (!v) return null; if (/^dnf$/i.test(v)) return Infinity; var n = parseFloat(v.replace(',', '.')); return isFinite(n) ? n : null; }).filter(function (x) { return x !== null; });
        var avg = t.length >= 5 ? ao(t, 5) : t.length >= 3 ? t.slice(0, 3).reduce(function (a, b) { return a + b; }, 0) / 3 : null;
        return { i: i, n: r.n, t: t, avg: avg, best: t.length ? Math.min.apply(null, t) : null };
      });
      var order = rk.filter(function (r) { return r.avg != null && isFinite(r.avg); }).sort(function (a, b) { return a.avg - b.avg; });
      panel.innerHTML = '<p><b>대회 약속</b> 모두 같은 섞기 다섯 개로 한 번씩 재요. 다섯 번이면 가장 빠른·느린 기록을 빼고 세 기록 평균, 세 번이면 세 기록 평균으로 순위를 정해요. 못 맞췄으면 DNF라고 써요.</p>' +
        '<details><summary>섞기 다섯 개 보기</summary><ol>' + cs.scr.map(function (s) { return '<li><span class="cb-alg">' + P(s) + '</span></li>'; }).join('') + '</ol><button class="cb-btn sm" data-a="newscr">섞기 새로 만들기</button></details>' +
        '<div style="overflow-x:auto"><table class="cb-tbl"><thead><tr><th>이름</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>평균(초)</th><th>순위</th><th></th></tr></thead><tbody>' +
        rk.map(function (r) { var o = order.indexOf(r) + 1; return '<tr><td><input class="cb-in" style="width:7em" data-n="' + r.i + '" value="' + esc(r.n) + '" aria-label="이름"></td>' + [0, 1, 2, 3, 4].map(function (k) { return '<td><input class="cb-in" style="width:4.6em" inputmode="decimal" data-r="' + r.i + '" data-k="' + k + '" value="' + esc(cs.rows[r.i].t[k] || '') + '" aria-label="' + (k + 1) + '번째 기록"></td>'; }).join('') + '<td>' + (r.avg != null && isFinite(r.avg) ? r.avg.toFixed(2) : '') + '</td><td>' + (o ? o + '등' : '') + '</td><td><button class="cb-btn sm" data-x="' + r.i + '" aria-label="이 줄 지우기">지우기</button></td></tr>'; }).join('') +
        '</tbody></table></div><div class="cb-row"><button class="cb-btn sm" data-a="add">학생 더하기</button><span class="cb-sp"></span><button class="cb-btn sm" data-a="print">{i:print}대회 결과 인쇄</button><button class="cb-btn sm" data-a="sheet">{i:print}빈 대회 기록지</button><button class="cb-btn sm" data-a="clear">대회 지우기</button></div>' +
        '<p class="cb-cg">기록(초)을 쓰고 칸을 벗어나면 평균과 순위가 다시 계산돼요. ‘가장 많이 나아진 상’, ‘끝까지 해낸 상’도 함께 주면 좋아요.</p>';
      panel.querySelectorAll('[data-n]').forEach(function (inp) { inp.onchange = function () { cs.rows[+inp.dataset.n].n = inp.value; save(); }; });
      panel.querySelectorAll('[data-r]').forEach(function (inp) { inp.onchange = function () { cs.rows[+inp.dataset.r].t[+inp.dataset.k] = inp.value; save(); draw(); }; });
      panel.querySelectorAll('[data-x]').forEach(function (b) { b.onclick = function () { cs.rows.splice(+b.dataset.x, 1); save(); draw(); }; });
      panel.querySelector('[data-a=add]').onclick = function () { cs.rows.push({ n: '', t: [] }); save(); draw(); var l = panel.querySelectorAll('[data-n]'); if (l.length) l[l.length - 1].focus(); };
      panel.querySelector('[data-a=newscr]').onclick = function () { cs.scr = [0, 1, 2, 3, 4].map(function () { return K.rs(20); }); save(); draw(); };
      panel.querySelector('[data-a=clear]').onclick = function () { if (confirm('대회 기록을 모두 지울까요?')) { DB.contest = cs = { rows: [], scr: cs.scr }; save(); draw(); } };
      panel.querySelector('[data-a=print]').onclick = function () {
        U.print('<div class="pg"><p class="cb-ph1">우리 반 큐브 대회 결과</p><table class="cb-pt"><thead><tr><th>순위</th><th>이름</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>평균(초)</th></tr></thead><tbody>' +
          order.concat(rk.filter(function (r) { return order.indexOf(r) < 0; })).map(function (r) { var o = order.indexOf(r) + 1; return '<tr><td>' + (o || '') + '</td><td>' + esc(r.n) + '</td>' + [0, 1, 2, 3, 4].map(function (k) { return '<td>' + esc(cs.rows[r.i].t[k] || '') + '</td>'; }).join('') + '<td>' + (r.avg != null && isFinite(r.avg) ? r.avg.toFixed(2) : '') + '</td></tr>'; }).join('') + '</tbody></table></div>');
      };
      panel.querySelector('[data-a=sheet]').onclick = function () {
        var rows = ''; for (var i = 0; i < 24; i++) rows += '<tr><td style="height:8mm"></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>';
        U.print('<div class="pg"><p class="cb-ph1">우리 반 큐브 대회 기록지</p><p style="font-size:10pt">섞기 ① ' + cs.scr.map(function (s, i) { return (i ? ' ' + '②③④⑤'[i - 1] + ' ' : '') + P(s); }).join('<br>') + '</p><table class="cb-pt"><thead><tr><th>이름</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>평균</th><th>순위</th></tr></thead><tbody>' + rows + '</tbody></table></div>');
      };
    }
    save(); draw();
  }

  /* ================= 공식 카드 · 활동지 ================= */
  function cards() {
    var A = S.ALG, E = K.extra;
    function topOf(a, yonly) { return V.top(C.apply(C.SOLVED, C.invert(a)), { cell: 18, yonly: yonly }); }
    function netOf(a) { return V.net(C.apply(C.SOLVED, C.invert(a)), { cell: 8, thin: true }); }
    var SETS = [
      ['처음 맞추기 공식 카드', [
        ['① 흰 꽃 · 흰 십자', '', '노란 가운데 둘레에 흰 꽃잎 4개 → 옆면 색 맞추고(ㅗ) 그 면 두 번(F2)', netOf('F2 R2 B2 L2')],
        ['② 1층 꼭짓점 · 오른손 공식', A.sexy, '흰 꼭짓점을 제자리 위에. 흰색이 오른쪽 1번 · 위 3번 · 앞 5번', netOf(A.sexy)],
        ['③ 2층 · 오른쪽으로 넣기', A.rin, 'ㅗ 모양을 만들고, 윗면 색이 오른쪽 가운데와 같을 때', netOf(A.rin)],
        ['③ 2층 · 왼쪽으로 넣기', A.lin, 'ㅗ 모양을 만들고, 윗면 색이 왼쪽 가운데와 같을 때', netOf(A.lin)],
        ['④ 노란 십자', A.ycross, '점 → ㄱ(뒤-왼쪽) → 일자(가로) → 십자', topOf(A.ycross + ' ' + A.ycross, true)],
        ['⑤ 노란 면', A.sune, '1개: 그 꼭짓점을 앞-왼쪽 · 0개: 앞-왼쪽 노랑이 왼쪽 · 2개: 앞-왼쪽 노랑이 앞', topOf(A.sune, true)],
        ['⑥ 3층 꼭짓점 자리', A.aperm, '같은 색 두 꼭짓점(눈)을 뒤로 → 공식 → U로 맞추기', topOf(A.aperm)],
        ['⑦ 3층 모서리 자리', A.uperm, '다 맞은 면을 뒤로 → 공식(안 되면 한 번 더)', topOf(A.uperm)]]],
      ['더 빠르게 공식 카드(2마당)', [
        ['노란 십자 · ㄱ 모양 한 번에', E.LCROSS, 'ㄱ 모양을 뒤-왼쪽에', topOf(E.LCROSS, true)],
        ['거꾸로 물고기', E.SUNE2, '위 노랑 1개를 뒤-오른쪽, 앞면 왼쪽 위가 노랑', topOf(E.SUNE2, true)],
        ['노란 면 · 양옆 두 쌍', E.HOLL, '왼쪽·오른쪽 면에 노랑 두 쌍', topOf(E.HOLL, true)],
        ['노란 면 · 왼쪽에 한 쌍', E.PI, '왼쪽 면에 한 쌍, 앞·뒤에 하나씩', topOf(E.PI, true)],
        ['모서리 자리 · 반대 방향', E.UB, '다 맞은 면을 뒤, 앞 모서리가 왼쪽으로', topOf(E.UB)],
        ['모서리 · 마주 보는 짝 바꾸기', E.HP, '다 맞은 면이 없고 마주 보는 모서리끼리', topOf(E.HP)],
        ['꼭짓점 자리 · 반대 방향', E.AB, '눈을 오른쪽에', topOf(E.AB)],
        ['큐브 무늬 · 체크무늬', E.CHECKER, '맞춘 큐브에서. 두 번 하면 처음으로', netOf(C.invert(E.CHECKER).join(' '))]]]
    ];
    function cardPage(set) { return '<div class="pg"><p class="cb-ph1">루빅스 큐브 · ' + set[0] + '</p><p style="font-size:10pt;margin:0 0 3mm">노란 면 위 · 초록 면 앞으로 들고 해요. 기호: R 오른쪽 위로 · L 왼쪽 아래로 · U 윗면 왼쪽으로 · D 아랫면 오른쪽으로 · F 앞면 시계 방향 · B 뒷면(뒤에서 볼 때 시계 방향) · ′ 반대로 · 2 반 바퀴</p><div class="cb-cards">' +
      set[1].map(function (c) { return '<div class="cb-pc">' + c[3] + '<div><b>' + c[0] + '</b>' + (c[1] ? '<code>' + P(c[1]) + '</code>' : '') + '<small>' + c[2] + '</small></div></div>'; }).join('') + '</div></div>'; }
    var notation = '<div class="pg"><p class="cb-ph1">큐브 기호 카드</p><div class="cb-cards">' + ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"].map(function (m) {
      return '<div class="cb-pc">' + V.net(C.apply(C.SOLVED, m), { cell: 8, thin: true }) + '<div><b style="font-size:20pt">' + P(m) + '</b><small>' + esc(K.mvText(m)) + '</small></div></div>'; }).join('') + '</div><p style="font-size:10pt">2가 붙으면 반 바퀴(두 번). 큰 돌려 잡기: y 큐브 전체를 왼쪽으로(오른쪽 면이 앞으로), y′ 오른쪽으로.</p></div>';
    var diag = '<div class="pg"><p class="cb-ph1">막힘 진단표 <span style="font-size:11pt;font-weight:400">이름 ＿＿＿＿＿＿＿</span></p><table class="cb-pt"><thead><tr><th>단계</th><th>다 됐는지 확인하는 법</th><th style="width:18mm">✓</th><th style="width:52mm">막혔던 점 · 푼 방법</th></tr></thead><tbody>' +
      [['흰 꽃', '노란 가운데 둘레에 흰 꽃잎 4개(흰색이 위)'], ['흰 십자', '흰 면 십자 + 옆면 가운데 줄 색이 맞음'], ['1층 꼭짓점', '흰 면 다 흰색 + 옆면 아랫줄 색이 맞음'], ['2층 모서리', '옆면 아래 두 줄이 다 맞음'], ['노란 십자', '노란 면 십자(꼭짓점은 몰라도 됨)'], ['노란 면', '노란 면 9칸이 다 노랑'], ['3층 꼭짓점 자리', '네 면 모두 윗줄 양 끝 색이 같고 가운데와 맞음'], ['3층 모서리 자리', '모든 면이 한 색 — 완성!']]
        .map(function (r) { return '<tr><td style="height:16mm"><b>' + r[0] + '</b></td><td style="text-align:left">' + r[1] + '</td><td></td><td></td></tr>'; }).join('') + '</tbody></table><p style="font-size:10pt">막히면: ① 앞 단계가 정말 끝났나? ② 잡는 방향이 맞나(노란 면 위)? ③ 공식을 끝까지 했나?</p></div>';
    var blank = '<div class="pg"><p class="cb-ph1">큐브 펼친 그림 활동지 <span style="font-size:11pt;font-weight:400">이름 ＿＿＿＿＿＿＿</span></p><p style="font-size:10.5pt">내 큐브를 노란 면 위·초록 면 앞으로 들고 색을 칠하거나 색 글자(노·흰·초·주·빨·파)를 써요. 큐브 도우미에 그대로 옮겨 넣을 수 있어요.</p>' +
      [0, 1, 2].map(function () { return '<div style="margin:4mm 0">' + V.net(C.SOLVED.split('').map(function (c, i) { return i % 9 === 4 ? c : '?'; }).join(''), { cell: 22, letters: true, w: 380 }).replace(/fill="#ccc"/g, 'fill="#fff"') + '</div>'; }).join('') + '</div>';
    var ITEMS = [['처음 맞추기 공식 카드', cardPage(SETS[0])], ['더 빠르게 공식 카드', cardPage(SETS[1])], ['기호 카드', notation], ['기록표', recordSheet(null)], ['막힘 진단표', diag], ['펼친 그림 활동지', blank]];
    var WHAT = ['1마당 7단계 공식과 그림', '2마당 공식 여덟 가지', '돌리는 방향 열두 가지', '스무 번 잰 기록 쓰기', '단계마다 확인하고 쓰기', '내 큐브 색 칠하기'];
    root.innerHTML = '<div class="cb-print2"><div class="cb-pl"><h1>' + PG.name + '</h1><p>모두 A4 한 쪽이에요.</p><div class="cb-pick" role="tablist">' + ITEMS.map(function (it, i) { return '<button role="tab" data-i="' + i + '"><b>' + it[0] + '</b><span>' + WHAT[i] + '</span></button>'; }).join('') + '</div><button class="cb-btn go" data-a="print">{i:print}이것 인쇄</button><button class="cb-btn" data-a="all">모두 인쇄 (6쪽)</button></div><div class="cb-prev"></div></div>';
    var cur = 0, prev = root.querySelector('.cb-prev');
    function sel(i) { cur = i; root.querySelectorAll('[data-i]').forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); }); prev.innerHTML = '<div class="cb-paper">' + ITEMS[i][1] + '</div>'; }
    root.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { sel(+b.dataset.i); }; });
    root.querySelector('[data-a=print]').onclick = function () { U.print(ITEMS[cur][1]); };
    root.querySelector('[data-a=all]').onclick = function () { U.print(ITEMS.map(function (x) { return x[1]; }).join('')); };
    sel(0);
  }

  /* ================= 큐브 모자이크 ================= */
  function mosaic() {
    var M = DB.mos || (DB.mos = { w: 4, h: 3, c: '' }), color = 'B', down = false;
    function size() { return { W: M.w * 3, H: M.h * 3 }; }
    function fix() { var s = size(), n = s.W * s.H; if (!M.c || M.c.length !== n) M.c = new Array(n + 1).join('W'); }
    fix();
    var TPL = {
      heart: function (x, y) { var X = (x - .5) * 2.5, Y = (.45 - y) * 2.6; return Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y <= 0 ? 'R' : 'W'; },
      smile: function (x, y) { var dx = x - .5, dy = y - .5, r = Math.sqrt(dx * dx + dy * dy); if (r > .47) return 'B'; if ((Math.abs(dx + .16) < .06 || Math.abs(dx - .16) < .06) && Math.abs(dy + .13) < .09) return 'B'; if (dy > .08 && dy < .26 && Math.abs(r - .25) < .065) return 'R'; return 'Y'; },
      rainbow: function (x, y) { return ['R', 'O', 'Y', 'G', 'B', 'W'][Math.min(5, Math.floor(y * 6))]; },
      checker: function (x, y, i, j) { return (i + j) % 2 ? 'B' : 'Y'; },
      flag: function (x, y) { var dx = (x - .5) * 1.5, dy = y - .5; if (Math.sqrt(dx * dx + dy * dy) < .22) return dy + dx * .4 < 0 ? 'R' : 'B'; return 'W'; }
    };
    root.innerHTML = '<div class="cb-print2 cb-mo"><div class="cb-pl"><h1>' + PG.name + '</h1><div class="cb-sz"><label>큐브 가로 <input class="cb-in" type="number" min="1" max="15" data-k="w" value="' + M.w + '"></label><label>세로 <input class="cb-in" type="number" min="1" max="12" data-k="h" value="' + M.h + '"></label></div><p class="cb-info"></p>' +
      '<h3>색 고르기</h3><div class="cb-palhost"></div><button class="cb-btn sm" data-a="fill">고른 색으로 모두 칠하기</button><h3>본보기에서 시작하기</h3><div class="cb-tp">' + [['heart', '하트'], ['smile', '웃는 얼굴'], ['rainbow', '무지개 줄'], ['checker', '체크'], ['flag', '태극 무늬']].map(function (t) { return '<button data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '<label>그림 파일로<input type="file" accept="image/*" hidden></label></div>' +
      '<button class="cb-btn go" data-a="print">{i:print}설계도 인쇄</button></div>' +
      '<div class="cb-prev"><div class="cb-mos" role="grid" aria-label="모자이크 칸(누르거나 끌어서 칠하기)"></div><p class="cb-cg">칸을 누르거나 끌어서 칠해요. 검은 틀 하나가 큐브 한 개예요. 그림 파일은 이 기기 안에서만 읽어요.</p><div class="cb-cnt"></div></div></div>';
    pal(root.querySelector('.cb-palhost'), color, function (c) { color = c; });
    var grid = root.querySelector('.cb-mos');
    function draw() {
      var s = size(), box = root.querySelector('.cb-prev'), wide = innerWidth > 860, cw = Math.max(9, Math.min(64, Math.floor(((box.clientWidth || 340) - 24 - M.w * 7) / s.W) - 2, wide ? Math.floor((innerHeight - 200 - M.h * 7) / s.H) - 2 : 64));
      grid.style.gridTemplateColumns = 'repeat(' + M.w + ',auto)'; grid.style.width = 'max-content'; grid.style.setProperty('--cw', cw + 'px');
      var h = '';
      for (var cy = 0; cy < M.h; cy++) for (var cx = 0; cx < M.w; cx++) {
        h += '<span class="cb-mcube">';
        for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) { var p = (cy * 3 + j) * s.W + cx * 3 + i; h += '<i data-p="' + p + '" style="background:' + C.COLORS[M.c[p]] + '"></i>'; }
        h += '</span>';
      }
      grid.innerHTML = h;
      root.querySelector('.cb-info').textContent = '큐브 ' + (M.w * M.h) + '개, 모두 ' + (s.W * s.H) + '칸';
      var cnt = {}; COLS.forEach(function (c) { cnt[c] = 0; }); M.c.split('').forEach(function (c) { cnt[c]++; });
      root.querySelector('.cb-cnt').innerHTML = '<p class="cb-cg">' + COLS.map(function (c) { return C.CNAME[c] + ' ' + cnt[c] + '칸'; }).join(', ') + '</p>';
    }
    function setP(p) { if (M.c[p] === color) return; M.c = M.c.slice(0, p) + color + M.c.slice(p + 1); var e = grid.querySelector('[data-p="' + p + '"]'); if (e) e.style.background = C.COLORS[color]; }
    grid.addEventListener('pointerdown', function (e) { var t = e.target.closest('[data-p]'); if (!t) return; down = true; setP(+t.dataset.p); e.preventDefault(); });
    grid.addEventListener('pointermove', function (e) { if (!down) return; var t = document.elementFromPoint(e.clientX, e.clientY); t = t && t.closest && t.closest('[data-p]'); if (t) setP(+t.dataset.p); });
    G.addEventListener('pointerup', function () { if (down) { down = false; save(); draw(); } });
    root.querySelectorAll('input[data-k]').forEach(function (inp) { inp.onchange = function () { var v = Math.max(1, Math.min(inp.dataset.k === 'w' ? 15 : 12, parseInt(inp.value, 10) || 1)); inp.value = v; M[inp.dataset.k] = v; M.c = ''; fix(); save(); draw(); }; });
    root.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { var s = size(), f = TPL[b.dataset.t], o = ''; for (var j = 0; j < s.H; j++) for (var i = 0; i < s.W; i++) o += f((i + .5) / s.W, (j + .5) / s.H, i, j); M.c = o; save(); draw(); }; });
    root.querySelector('[data-a=fill]').onclick = function () { var s = size(); M.c = new Array(s.W * s.H + 1).join(color); save(); draw(); };
    root.querySelector('input[type=file]').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return; var img = new Image(), url = URL.createObjectURL(f);
      img.onload = function () {
        var s = size(), cv = document.createElement('canvas'); cv.width = s.W; cv.height = s.H; var x = cv.getContext('2d');
        var r = Math.max(s.W / img.width, s.H / img.height), w = img.width * r, h = img.height * r; x.drawImage(img, (s.W - w) / 2, (s.H - h) / 2, w, h);
        var d = x.getImageData(0, 0, s.W, s.H).data, rgb = COLS.map(function (c) { var hx = C.COLORS[c]; return [parseInt(hx.substr(1, 2), 16), parseInt(hx.substr(3, 2), 16), parseInt(hx.substr(5, 2), 16)]; }), o = '';
        for (var p = 0; p < s.W * s.H; p++) { var b = 0, bd = 1e9; for (var k = 0; k < 6; k++) { var dr = d[p * 4] - rgb[k][0], dg = d[p * 4 + 1] - rgb[k][1], db = d[p * 4 + 2] - rgb[k][2], dd = dr * dr * .3 + dg * dg * .59 + db * db * .11; if (dd < bd) { bd = dd; b = k; } } o += COLS[b]; }
        M.c = o; save(); draw(); URL.revokeObjectURL(url);
      };
      img.src = url; e.target.value = '';
    };
    root.querySelector('[data-a=print]').onclick = function () {
      var s = size(), cell = Math.min(10, 180 / s.W), h = '<div class="pg"><p class="cb-ph1">큐브 모자이크 설계도 · 큐브 ' + (M.w * M.h) + '개</p><div style="display:grid;grid-template-columns:repeat(' + M.w + ',auto);gap:1.2mm;width:max-content;margin:0 auto">';
      var short = { Y: '노', W: '흰', G: '초', O: '주', R: '빨', B: '파' };
      function cube(cx, cy, mm, lab) { var o = '<div style="display:grid;grid-template-columns:repeat(3,' + mm + 'mm);gap:.3mm;border:.4mm solid #222;padding:.3mm;position:relative">'; for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) { var c = M.c[(cy * 3 + j) * s.W + cx * 3 + i]; o += '<span style="height:' + mm + 'mm;background:' + C.COLORS[c] + ';font-size:' + (mm * 1.6) + 'pt;display:grid;place-items:center;color:' + (c === 'B' || c === 'R' ? '#fff' : '#222') + '">' + (lab ? short[c] : '') + '</span>'; } return o + '</div>'; }
      for (var cy = 0; cy < M.h; cy++) for (var cx = 0; cx < M.w; cx++) h += '<div style="text-align:center;font-size:8pt">' + (cy * M.w + cx + 1) + cube(cx, cy, cell / 3 * 2.4, false) + '</div>';
      h += '</div><p style="font-size:10pt">번호 = 큐브 번호(왼쪽 위부터). 다음 쪽부터 큐브마다 앞면 9칸 카드가 있어요. 가운데 칸 색의 면을 앞으로 하고 나머지 8칸을 맞춰요.</p></div>';
      var all = [], per = 20; for (var n = 0; n < M.w * M.h; n++) all.push(n);
      for (var pg = 0; pg < all.length; pg += per) {
        h += '<div class="pg"><p class="cb-ph1">큐브별 앞면 카드</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5mm">' + all.slice(pg, pg + per).map(function (n) { return '<div style="text-align:center"><b>' + (n + 1) + '번 큐브</b>' + cube(n % M.w, Math.floor(n / M.w), 10, true) + '</div>'; }).join('') + '</div></div>';
      }
      U.print(h);
    };
    draw();
  }

  ({ helper: helper, timer: timer, cards: cards, mosaic: mosaic })[PG.tool]();
})(window);
