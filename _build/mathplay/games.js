/* 화면에서 바로 하는 놀이 일곱: GP[놀이](A) — A = {S 설정, el 놀이 자리, side 칠판 옆 자리, score, turn, end, pad, live} (2026-12-27) */
var GP = (function () {
  var CN = PA.CN, C = PA.C;
  function $q(e, s) { return e.querySelector(s) }
  function later(A, f, t) { setTimeout(function () { if (A.live()) f() }, t) }
  /* 주사위 둘: 몇 번 굴러 보이다가 멈춤 */
  function roll(A, box, cb) { var n = 0, v; box.classList.add('go'); A.beep(200, .05); (function step() { if (!A.live()) return; v = [1 + CP.rnd(6), 1 + CP.rnd(6)]; box.innerHTML = v.map(PA.dieSvg).join(''); if (++n < (A.still ? 1 : 8)) { A.beep(180 + n * 20, .04); setTimeout(step, 55 + n * 12) } else { box.classList.remove('go'); cb(v) } })() }
  /* 숫자판: 답을 쓰고 확인 */
  function pad(A, el, out, cb) {
    var v = ''; el.innerHTML = '<div class="kp">' + [7, 8, 9, 4, 5, 6, 1, 2, 3, 'x', 0, 'ok'].map(function (k) { return '<button type="button" data-k="' + k + '"' + (k === 'ok' ? ' class="go"' : k === 'x' ? ' class="tx"' : '') + '>' + (k === 'ok' ? '확인' : k === 'x' ? '지우기' : k) + '</button>' }).join('') + '</div>';
    function key(k) { if (k === 'ok') { if (v !== '') cb(+v) } else if (k === 'x') v = v.slice(0, -1); else if (v.length < 3) { v = (v === '0' ? '' : v) + k; A.beep(740, .03) } show() }
    function show() { var o = out(); if (o) o.textContent = v }
    el.onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) key(b.dataset.k) };
    A.key = function (e) { if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('x'); else if (e.key === 'Enter') key('ok'); else return; e.preventDefault() };
    return function () { v = ''; show() };
  }
  function nopad(A, el) { el.innerHTML = ''; el.onclick = null; A.key = null }
  function josa(n, a, b) { return '013678'.indexOf(String(n).slice(-1)) >= 0 ? a : b }

  return {
    /* 주사위 경주판 */
    race: function (A) {
      var o = A.S.o, n = A.S.p, P = [], sk = [], t = 0, el = A.el, h = '', i;
      for (i = 0; i < 30; i++) { var r = Math.floor(i / 6), c = r % 2 ? 5 - i % 6 : i % 6; h += '<div class="sq' + (MP.SP[i] ? ' sp' : i === 0 ? ' st' : i === 29 ? ' en' : '') + '" style="grid-row:' + (5 - r) + ';grid-column:' + (c + 1) + '"><b>' + (i === 0 ? '출발' : i === 29 ? '도착' : i) + '</b>' + (MP.SP[i] ? '<small>' + MP.SP[i] + '</small>' : '') + '</div>' }
      el.innerHTML = '<div class="tr"><div class="bd">' + h + '</div>' + CN.slice(0, n).map(function (x, i) { return '<svg class="pw" viewBox="-24 -56 48 68" role="img" aria-label="' + x + ' 말">' + PA.pawn(C[i]) + '</svg>' }).join('') + '</div><div class="rs"><div class="ds">' + PA.dieSvg(6) + PA.dieSvg(4) + '</div><p class="say" aria-live="polite"></p><div class="ac"></div></div>';
      for (i = 0; i < n; i++) { P.push(0); sk.push(0) }
      var ds = $q(el, '.ds'), say = $q(el, '.say'), ac = $q(el, '.ac'), pw = el.querySelectorAll('.pw');
      function put(i) { var r = Math.floor(P[i] / 6), c = r % 2 ? 5 - P[i] % 6 : P[i] % 6, same = P.filter(function (x) { return x === P[i] }).length > 1; pw[i].style.left = ((c + .5) / 6 * 100 + (same ? (i % 2 ? 4 : -4) : 0)) + '%'; pw[i].style.top = ((4 - r + .5) / 5 * 100 + (same ? (i > 1 ? 4 : -3) : 0)) + '%' }
      for (i = 0; i < n; i++) put(i);
      function ready(m) { while (sk[t]) { sk[t] = 0; m = CN[t] + ' 한 번 쉬어요'; t = (t + 1) % n } A.turn(n, t); say.innerHTML = m || ''; nopad(A, ac); ac.innerHTML = '<button type="button" class="go big">주사위 굴리기</button>'; $q(ac, 'button').onclick = go }
      function go() {
        A.moved(); ac.innerHTML = ''; say.innerHTML = '&nbsp;'; roll(A, ds, function (v) {
          var a = Math.max(v[0], v[1]), b = Math.min(v[0], v[1]), x = o === '−' ? a : v[0], y = o === '−' ? b : v[1], an = o === '+' ? x + y : o === '×' ? x * y : x - y;
          say.innerHTML = '<span class="eq">' + x + ' ' + o + ' ' + y + ' = <u></u></span>'; pad(A, ac, function () { return $q(say, 'u') }, function (k) { nopad(A, ac); $q(say, 'u').textContent = an; $q(say, 'u').className = k === an ? 'ok' : 'no'; if (k !== an) { A.beep(280, .2); say.insertAdjacentHTML('beforeend', '<small>답은 ' + an + ', 제자리예요</small>'); return later(A, pass, 1700) } A.good(); say.insertAdjacentHTML('beforeend', '<small>큰 눈 ' + a + '칸 앞으로</small>'); later(A, function () { walk(a, 1) }, 500) });
        });
      }
      function pass() { t = (t + 1) % n; ready() }
      function walk(k, first) {
        var d = k > 0 ? 1 : -1; if (k && !(P[t] === 29 && d > 0)) { P[t] = Math.max(0, P[t] + d); put(t); A.beep(500 + P[t] * 12, .06); return later(A, function () { walk(k - d, first) }, A.still ? 20 : 260) }
        if (P[t] === 29) return later(A, function () { A.end(t, CN[t] + '이 도착했어요!') }, 500);
        var s = first && MP.SP[P[t]]; if (!s) return later(A, pass, 500);
        say.innerHTML = '<b>' + s + '</b>'; if (P[t] === 11) { sk[t] = 1; return later(A, pass, 1200) } if (P[t] === 21) return later(A, function () { ready('한 번 더!') }, 900);
        later(A, function () { walk({ 5: 2, 16: -2, 26: -3 }[P[t]], 0) }, 900);
      }
      ready();
    },
    /* 짝 맞추기: 여덟 짝 */
    pairs: function (A) {
      var n = A.S.p, sc = [], t = 0, up = [], left = 8, i, Q = CP.shuffle(MP.K[A.S.k].mk(A.S.v)).slice(0, 8), cs = []; for (i = 0; i < n; i++) sc.push(0);
      Q.forEach(function (p, i) { cs.push([MP.face(p[0]), i, 0], [MP.face(p[1]), i, 1]) }); cs = CP.shuffle(cs);
      A.el.innerHTML = '<div class="cg">' + cs.map(function (c, i) { return '<button type="button" class="cd" data-i="' + i + '" aria-label="뒤집힌 카드 ' + (i + 1) + '" style="--r:' + [-2, 1.5, -1, 2, 1, -1.5][i * 5 % 6] + 'deg"><span class="in"><span class="bk">?</span><span class="ft' + (c[2] ? ' b' : '') + '">' + c[0] + '</span></span></button>' }).join('') + '</div><p class="nt" aria-live="polite">' + ((MP.K[A.S.k].note || [])[A.S.v] || '두 장을 뒤집어 짝을 찾아요') + '</p>'; A.turn(n, 0, sc);
      var B = A.el.querySelectorAll('.cd');
      A.el.onclick = function (e) {
        var b = e.target.closest('.cd'); if (!b || up.length === 2 || b.classList.contains('up')) return; A.moved(); b.classList.add('up'); b.setAttribute('aria-label', cs[+b.dataset.i][0].replace(/<svg.*/, '그림').replace(/<[^>]+>/g, ' ')); A.beep(560, .05); up.push(+b.dataset.i); if (up.length < 2) return;
        var x = up[0], y = up[1]; if (cs[x][1] === cs[y][1]) { later(A, function () { sc[t]++; [x, y].forEach(function (i) { B[i].classList.add('got'); B[i].style.setProperty('--c', C[t]) }); A.good(); up = []; left--; A.turn(n, t, sc); if (!left) later(A, function () { var m = Math.max.apply(0, sc), w = sc.map(function (s, i) { return s === m ? i : -1 }).filter(function (i) { return i >= 0 }); A.end(w.length > 1 ? -1 : w[0], w.length > 1 ? '비겼어요!' : CN[w[0]] + '이 이겼어요!') }, 700) }, 450) }
        else later(A, function () { B[x].classList.remove('up'); B[y].classList.remove('up'); B[x].setAttribute('aria-label', '뒤집힌 카드'); B[y].setAttribute('aria-label', '뒤집힌 카드'); up = []; t = (t + 1) % n; A.turn(n, t, sc) }, 1700);
      };
    },
    /* 도미노: 이어지는 끝에 맞는 조각 찾기 */
    domino: function (A) {
      var n = A.S.p, T = MP.tiles(A.S.k, A.S.v), sc = [], t = 0, ch = [0], i, tray = CP.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), lock = 0; for (i = 0; i < n; i++) sc.push(0);
      A.el.innerHTML = '<div class="dc"></div><p class="nt" aria-live="polite"></p><div class="dt"></div>'; var dc = $q(A.el, '.dc'), dt = $q(A.el, '.dt'), nt = $q(A.el, '.nt');
      function tile(d, rev, c) { var l = '<span class="hf">' + d.l + '</span>', r = '<span class="hf">' + d.r + '</span>'; return (rev ? r + l : l + r) }
      function draw(nw) {
        dc.innerHTML = Array.from({ length: 12 }, function (_, i) { var r = Math.floor(i / 4), rev = r % 2, c = rev ? 3 - i % 4 : i % 4, d = T[ch[i]], pos = 'style="grid-row:' + (r + 1) + ';grid-column:' + (c + 1) + '"'; return d ? '<div class="dm' + (rev ? ' rv' : '') + (i === ch.length - 1 ? ' last' : '') + (nw && i === ch.length - 1 ? ' nw' : '') + '" ' + pos + '>' + tile(d, rev) + '</div>' : '<div class="dh' + (i === ch.length ? ' nx' : '') + '" ' + pos + '></div>' }).join('');
        dt.innerHTML = tray.map(function (x) { return '<button type="button" class="dm" data-x="' + x + '">' + tile(T[x], 0) + '</button>' }).join('');
      }
      draw(); A.turn(n, 0, sc); nt.textContent = '깜빡이는 끝과 짝이 되는 조각을 골라요';
      dt.onclick = function (e) {
        var b = e.target.closest('.dm'); if (!b || lock) return; A.moved(); var x = +b.dataset.x, last = T[ch[ch.length - 1]];
        /* 정삼각형 그림에 '삼각형'처럼 틀리지는 않은 이름이면 차례를 넘기지 않음 */
        var nm = function (h) { return h.replace(/<[^>]+>/g, '') }, pn = nm(T.filter(function (d) { return d.li === last.ri })[0].l), xn = nm(T[x].l);
        if ((MP.ALSO[xn] || '').split(' ').indexOf(pn) >= 0) { A.beep(440, .15); nt.textContent = xn + '도 맞는 말이지만, 더 꼭 맞는 이름이 있어요'; return }
        if (T[x].li !== last.ri) { b.classList.add('no'); A.beep(280, .2); lock = 1; nt.textContent = '짝이 아니에요. 차례가 넘어가요'; return later(A, function () { lock = 0; b.classList.remove('no'); t = (t + 1) % n; A.turn(n, t, sc); nt.textContent = '깜빡이는 끝과 짝이 되는 조각을 골라요' }, 1300) }
        ch.push(x); tray.splice(tray.indexOf(x), 1); sc[t]++; A.good(); draw(1); t = (t + 1) % n; A.turn(n, t, sc);
        if (!tray.length) { nt.textContent = '처음과 끝도 짝이에요. 한 바퀴가 이어졌어요!'; later(A, function () { var m = Math.max.apply(0, sc), w = sc.map(function (s, i) { return s === m ? i : -1 }).filter(function (i) { return i >= 0 }); A.end(w.length > 1 ? -1 : w[0], '한 바퀴를 이었어요!', w.length > 1 ? '가장 많이 이은 수가 같아요' : CN[w[0]] + '이 가장 많이 이었어요') }, 1600) }
      };
    },
    /* 분수 카드 대결 */
    fracwar: function (A) {
      var D = CP.shuffle(MP.LS[A.S.v]), k = 0, sc = [0, 0], pot = 0, cur, el = A.el, pic = A.S.b, open = 0; A.turn(2, -1, sc);
      el.innerHTML = '<div class="fv"><button type="button" class="fc" data-s="0"></button><b class="vs"></b><button type="button" class="fc" data-s="1"></button></div><p class="nt" aria-live="polite"></p><div class="ac"></div>'; var F = el.querySelectorAll('.fc'), vs = $q(el, '.vs'), nt = $q(el, '.nt'), ac = $q(el, '.ac');
      function face(p, w) { return '<span class="ffr" style="color:' + w + '"><i>' + p[0] + '</i><i>' + p[1] + '</i></span><span class="fb">' + MP.bar(p[0], p[1], w, 'x') + '</span>' }
      function deal() { cur = null; open = 0; [0, 1].forEach(function (i) { F[i].className = 'fc dn'; F[i].style.setProperty('--c', C[i]); F[i].innerHTML = '<span>' + CN[i] + '</span>'; F[i].setAttribute('aria-label', CN[i] + ' 카드') }); vs.textContent = ''; nt.innerHTML = (pot ? '전쟁! 쌓인 카드 ' + pot + '장까지 걸려 있어요' : '남은 카드 ' + (24 - k) / 2 + '장씩'); ac.innerHTML = '<button type="button" class="go big">함께 뒤집기</button>'; $q(ac, 'button').onclick = flip }
      function flip() { A.moved(); cur = [D[k], D[k + 1]]; k += 2; open = 1; A.beep(560, .08); [0, 1].forEach(function (i) { F[i].className = 'fc' + (pic ? '' : ' nb'); F[i].innerHTML = face(cur[i], C[i]); F[i].setAttribute('aria-label', CN[i] + ' ' + cur[i][1] + '분의 ' + cur[i][0]) }); nt.textContent = '더 큰 분수를 눌러요'; ac.innerHTML = '<button type="button" class="big">크기가 같아요</button>'; $q(ac, 'button').onclick = function () { pick(-1) } }
      function pick(s) {
        if (!open) return; var x = cur[0][0] * cur[1][1], y = cur[1][0] * cur[0][1], w = x > y ? 0 : x < y ? 1 : -1; if (s !== w) { A.beep(280, .2); F[0].classList.remove('nb'); F[1].classList.remove('nb'); nt.textContent = '다시 볼까요? 색칠한 길이를 견주어 봐요'; return }
        open = 0; A.good(); vs.textContent = w < 0 ? '=' : w ? '<' : '>'; F[0].classList.remove('nb'); F[1].classList.remove('nb'); pot += 2; if (w < 0) nt.textContent = '크기가 같아요. 전쟁!'; else { F[w].classList.add('win'); sc[w] += pot; pot = 0; nt.textContent = CN[w] + '이 카드를 가져가요'; A.turn(2, -1, sc) }
        if (k >= 24) { ac.innerHTML = ''; return later(A, function () { A.end(sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1, sc[0] === sc[1] ? '비겼어요!' : CN[sc[0] > sc[1] ? 0 : 1] + '이 이겼어요!', '빨강 ' + sc[0] + '장, 파랑 ' + sc[1] + '장') }, 1500) }
        ac.innerHTML = '<button type="button" class="go big">이어서</button>'; $q(ac, 'button').onclick = deal;
      }
      F[0].onclick = function () { pick(0) }; F[1].onclick = function () { pick(1) }; deal();
    },
    /* 넓이 땅따먹기: 화면 판은 가로 14칸 세로 10칸 */
    area: function (A) {
      var W = 14, H = 10, g = [], t = 0, sc = [0, 0], miss = 0, v = null, at = null, el = A.el, tries, i; for (i = 0; i < W * H; i++) g.push(-1);
      el.innerHTML = '<div class="ab"><svg viewBox="0 0 ' + W * 40 + ' ' + H * 40 + '" role="img" aria-label="모눈 땅"><rect width="' + W * 40 + '" height="' + H * 40 + '" fill="#fff"/><g class="ld"></g><path d="' + Array.from({ length: W + 1 }, function (_, i) { return 'M' + i * 40 + ' 0V' + H * 40 }).join('') + Array.from({ length: H + 1 }, function (_, i) { return 'M0 ' + i * 40 + 'H' + W * 40 }).join('') + '" stroke="#8FA3AB" stroke-width="1.500"/><g class="gh"></g></svg></div><div class="rs"><div class="ds">' + PA.dieSvg(4) + PA.dieSvg(3) + '</div><p class="say" aria-live="polite"></p><div class="ac"></div></div>';
      var sv = $q(el, 'svg'), ld = $q(el, '.ld'), gh = $q(el, '.gh'), ds = $q(el, '.ds'), say = $q(el, '.say'), ac = $q(el, '.ac');
      function free(x, y, w, h) { if (x < 0 || y < 0 || x + w > W || y + h > H) return false; for (var a = x; a < x + w; a++) for (var b = y; b < y + h; b++) if (g[b * W + a] >= 0) return false; return true }
      function any(w, h) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (free(x, y, w, h)) return true; return false }
      function rect(x, y, w, h, c, o, tx) { return '<rect x="' + x * 40 + '" y="' + y * 40 + '" width="' + w * 40 + '" height="' + h * 40 + '" fill="' + c + '" fill-opacity="' + o + '" stroke="' + c + '" stroke-width="5"/>' + (tx ? '<text x="' + (x + w / 2) * 40 + '" y="' + ((y + h / 2) * 40 + 10) + '" font-size="' + (w < 3 && tx.length > 3 ? 18 : 30) + '" fill="#fff" text-anchor="middle">' + tx + '</text>' : '') }
      function ready(m) { A.turn(2, t, sc); v = at = null; gh.innerHTML = ''; nopad(A, ac); say.innerHTML = m || ''; ac.innerHTML = '<button type="button" class="go big">주사위 굴리기</button>'; $q(ac, 'button').onclick = go }
      function go() { A.moved(); ac.innerHTML = ''; say.innerHTML = '&nbsp;'; roll(A, ds, function (r) { v = r; if (!any(v[0], v[1]) && !any(v[1], v[0])) { miss++; if (miss > 1) return fin(); say.innerHTML = '<b>놓을 자리가 없어요</b><small>한 번 쉬어요</small>'; t = 1 - t; return later(A, function () { ready() }, 1700) } miss = 0; if (!any(v[0], v[1])) v = [v[1], v[0]]; aim() }) }
      function aim() { say.innerHTML = '<b>가로 ' + v[0] + '칸, 세로 ' + v[1] + '칸</b><small>땅에서 놓을 곳을 눌러요</small>'; ac.innerHTML = '<button type="button" class="big" data-r>돌리기</button><button type="button" class="go big" data-p disabled>여기에 놓기</button>'; $q(ac, '[data-r]').onclick = function () { v = [v[1], v[0]]; if (at) place(at[2], at[3]); aim2() }; $q(ac, '[data-p]').onclick = put; aim2() }
      function aim2() { $q(say, 'b').textContent = '가로 ' + v[0] + '칸, 세로 ' + v[1] + '칸'; $q(ac, '[data-p]').disabled = !(at && free(at[0], at[1], v[0], v[1])) }
      function place(px, py) { var x = Math.max(0, Math.min(W - v[0], Math.round(px - v[0] / 2))), y = Math.max(0, Math.min(H - v[1], Math.round(py - v[1] / 2))); at = [x, y, px, py]; var ok = free(x, y, v[0], v[1]); gh.innerHTML = rect(x, y, v[0], v[1], ok ? C[t] : '#8C8C8C', .45) }
      sv.onclick = function (e) { if (!v || !$q(ac, '[data-p]')) return; var r = sv.getBoundingClientRect(); place((e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H); aim2() };
      function put() { tries = 0; var ar = v[0] * v[1]; say.innerHTML = '<span class="eq">' + v[0] + ' × ' + v[1] + ' = <u></u></span>'; var clr = pad(A, ac, function () { return $q(say, 'u') }, function (k) { if (k !== ar && !tries++) { A.beep(280, .2); clr(); if (!$q(say, 'small')) say.insertAdjacentHTML('beforeend', '<small>한 줄에 ' + v[0] + '칸씩 ' + v[1] + '줄이에요</small>'); return } if (k === ar) A.good(); else A.beep(280, .2); for (var a = 0; a < v[0]; a++) for (var b = 0; b < v[1]; b++) g[(at[1] + b) * W + at[0] + a] = t; sc[t] += ar; ld.innerHTML += rect(at[0], at[1], v[0], v[1], C[t], .82, String(ar)); t = 1 - t; ready(k === ar ? '' : '<small>답은 ' + ar + josa(ar, '이에요', '예요') + '</small>') }) }
      function fin() { v = null; ac.innerHTML = ''; A.turn(2, -1, sc); say.innerHTML = '<b>둘 다 놓을 자리가 없어요</b>'; later(A, function () { A.end(sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1, sc[0] === sc[1] ? '비겼어요!' : CN[sc[0] > sc[1] ? 0 : 1] + '의 땅이 더 넓어요!', '빨강 ' + sc[0] + '칸, 파랑 ' + sc[1] + '칸') }, 1500) }
      ready();
    },
    /* 수학 빙고: 통을 돌려 문제 뽑기, 화면에는 두 모둠의 판 */
    bingo: function (A) {
      var S = A.S, n = S.n, pool = [], dr = [], done = {}, show = 0, B = [0, 1].map(function () { return MP.board(S.t, S.v, n) }), M = [{}, {}], won = {}, el = A.el, spin = 0;
      el.innerHTML = '<div class="bs">' + [0, 1].map(function (k) { return '<div class="bb" style="--c:' + C[k] + '"><b>' + CN[k] + ' 모둠</b><div class="bgd" style="--n:' + n + '">' + B[k].map(function (v, i) { return '<button type="button" data-b="' + k + '" data-i="' + i + '">' + v + '</button>' }).join('') + '</div></div>' }).join('') + '</div><div class="bq"><p class="q" aria-live="polite">통을 돌려요</p><button type="button" class="an" aria-pressed="false">답 보이기</button><p class="hs"></p></div>'; A.turn(0);
      var q = $q(el, '.q'), hs = $q(el, '.hs'), an = $q(el, '.an');
      function qs() { var x = dr[dr.length - 1]; q.innerHTML = x ? x[0] + ' = ' + (show ? '<u>' + x[1] + '</u>' : '?') : '통을 돌려요'; hs.textContent = dr.length ? '뽑은 문제 ' + dr.length + '개: ' + dr.slice().reverse().map(function (x) { return x[0] + (show ? '=' + x[1] : '') }).join(', ') : '' }
      an.onclick = function () { show = 1 - show; an.setAttribute('aria-pressed', !!show); an.textContent = show ? '답 가리기' : '답 보이기'; qs() };
      A.drum = function () { if (spin) return; spin = 1; A.moved(); if (!pool.length) pool = CP.shuffle(MP.TOP[S.t].all(S.v)); q.textContent = '두구두구'; later(A, function () { spin = 0; var x = pool.pop(); dr.push(x); done[x[1]] = 1; A.beep(660, .15); qs() }, A.still ? 20 : 900) }; A.dl('통 돌리기');
      function line(m) { var L = [], i, j, a, b, c = [], d = []; for (i = 0; i < n; i++) { a = []; b = []; for (j = 0; j < n; j++) { a.push(i * n + j); b.push(j * n + i) } L.push(a, b); c.push(i * n + i); d.push(i * n + n - 1 - i) } L.push(c, d); return L.filter(function (l) { return l.every(function (x) { return m[x] }) })[0] }
      $q(el, '.bs').onclick = function (e) {
        var b = e.target.closest('[data-b]'); if (!b) return; var k = +b.dataset.b, i = +b.dataset.i; if (M[k][i]) return; if (!done[B[k][i]]) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); A.beep(280, .15); return }
        M[k][i] = 1; b.classList.add('ok'); A.beep(700, .08); var l = line(M[k]); if (l && !won[k]) { won[k] = 1; l.forEach(function (x) { el.querySelector('[data-b="' + k + '"][data-i="' + x + '"]').classList.add('ln') }); later(A, function () { A.end(k, CN[k] + ' 모둠 빙고!', '동그라미 한 수의 문제를 다시 말해 봐요', 1) }, 700) }
      };
    },
    /* 가장 큰 수 만들기 */
    bignum: function (A) {
      var S = A.S, D = S.d, deck, got, put, cur, spin = 0, el = A.el, big = S.g === 'big', BC = [C[3], C[2], C[1], C[0], '#8A6BA8', '#C77A3F'];
      el.innerHTML = '<p class="q">' + (big ? '가장 큰' : '가장 작은') + ' 수를 만들어요</p><div class="sl" style="--n:' + D + '"></div><p class="hs" aria-live="polite"></p>'; A.turn(0); var sl = $q(el, '.sl'), hs = $q(el, '.hs');
      function start() { deck = CP.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); got = []; put = {}; cur = null; draw(); A.card(''); A.dl('통 돌리기'); hs.textContent = '뽑은 숫자는 바로 놓고, 바꿀 수 없어요' }
      function draw() { sl.innerHTML = Array.from({ length: D }, function (_, i) { var p = D - 1 - i; return '<button type="button" data-p="' + p + '" style="--c:' + BC[p] + '"' + (put[p] !== undefined ? ' class="on"' : cur !== null ? ' class="can"' : '') + ' aria-label="' + MP.PL[p] + '의 자리"><span>' + (put[p] !== undefined ? put[p] : '') + '</span><b>' + MP.PL[p] + '</b></button>' }).join('') }
      function best(b) { var a = got.slice().sort(function (x, y) { return b ? y - x : x - y }); if (!b) { var i = a.findIndex(function (x) { return x > 0 }); if (i > 0) a.unshift(a.splice(i, 1)[0]) } return a.join('') }
      A.drum = function () {
        if (spin) return; if (got.length >= D) { if (cur !== null && Object.keys(put).length + 1 === D) { hs.textContent = '마지막 숫자를 먼저 놓아요'; return } return start() } spin = 1; A.moved(); cur = null; A.card(''); later(A, function () { spin = 0; cur = deck.pop(); got.push(cur); A.beep(660, .15); A.card(cur); draw(); hs.textContent = '어디에 놓을까요?'; if (Object.keys(put).length + 1 < got.length) { hs.textContent = '뽑은 숫자: ' + got.join(', '); if (got.length === D) { A.dl('새 판'); A.rest(); res() } } }, A.still ? 20 : 900);
      };
      function res() { hs.innerHTML = '뽑은 숫자 ' + got.join(', ') + '<br>만들 수 있던 가장 큰 수 <b>' + num(best(1)) + '</b>, 가장 작은 수 <b>' + num(best(0)) + '</b>' }
      function num(s) { return String(+s).replace(/\B(?=(\d{3})+$)/g, ',') }
      sl.onclick = function (e) { var b = e.target.closest('[data-p]'), p = b && +b.dataset.p; if (!b || cur === null || put[p] !== undefined) return; put[p] = cur; cur = null; A.card(''); A.beep(520, .08); draw(); if (Object.keys(put).length === D) { A.dl('새 판'); A.rest(); var s = '', i; for (i = D - 1; i >= 0; i--) s += put[i]; var w = +best(big) === +s && !(!big && s[0] === '0'); if (w) A.good(); hs.innerHTML = (s[0] === '0' ? '맨 앞이 0이라 ' : '') + '<b>' + num(s) + '</b> ' + read(+s) + '<br>' + (w ? '만들 수 있는 ' + (big ? '가장 큰' : '가장 작은') + ' 수예요!' : '만들 수 있던 ' + (big ? '가장 큰' : '가장 작은') + ' 수는 <b>' + num(best(big)) + '</b>') } else if (got.length === D) res(); else hs.textContent = '통을 돌려 이어서 뽑아요' };
      function read(v) { var N = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'], U = ['', '십', '백', '천'], four = function (x) { var s = '', i; for (i = 3; i >= 0; i--) { var d = Math.floor(x / Math.pow(10, i)) % 10; if (d) s += (d === 1 && i ? '' : N[d]) + U[i] } return s }, a = Math.floor(v / 1e4), b = v % 1e4; return (a ? (a === 1 ? '' : four(a)) + '만' + (b ? ' ' : '') : '') + four(b) || '영' }
      GP.read = read; start();
    }
  };
})();
