/* 생활 속 수학 진행: 열 문제, 종이의 노란 칸에 바로 쓰고, 틀리면 그림으로 까닭을 봄 (2026-12-27) */
(function () {
  var $ = BK.$, ID = window.LID, DAY = ID === 'day', SEQ = ['shop', 'change', 'recipe', 'time', 'allow'], LV = ['쉬움', '보통', '도전'], LK = 'hj-life-lv', lv = 1, k, log, a, P, V, cur, tr, fin;
  function ld() { try { return JSON.parse(localStorage.getItem(LK) || '{}') || {} } catch (e) { return {} } }
  var o = ld()[ID]; if (o >= 0 && o <= 2) lv = o;
  var au; function beep(f, d, w) { try { au = au || new (window.AudioContext || window.webkitAudioContext)(); var t = au.currentTime + (w || 0), o = au.createOscillator(), g = au.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(au.destination); o.start(t); o.stop(t + d) } catch (e) {} }
  function right() { return log.filter(function (x) { return x.r }).length }
  function begin() { k = 0; log = []; $('en').hidden = true; next() }
  function bar() { $('kk').textContent = k < 10 ? k + 1 + ' / 10' : '끝'; $('ss').textContent = '맞힘 ' + right(); if (DAY) $('dy').innerHTML = SEQ.map(function (s, i) { var c = Math.floor(k / 2); return '<li class="' + (i < c ? 'dn' : i === c ? 'on' : '') + '"><i></i><span>' + LACT[s].place + '</span></li>' }).join('') }
  function next() {
    if (k >= 10) return finish();
    a = DAY ? SEQ[Math.floor(k / 2)] : ID; P = LACT[a].make(lv); V = P.money ? [] : P.ans.map(function () { return '' }); cur = 0; tr = 0; fin = false; bar();
    document.body.dataset.a = a; $('pl').innerHTML = '<b>' + LACT[a].at + '</b> ' + LACT[a].place;
    $('pp').className = 'pp ' + P.cls; $('pp').innerHTML = P.paper.replace(/\[\[(\d)\]\]/g, function (_, i) { return '<button type="button" class="in" data-i="' + i + '" aria-label="' + P.lab[i] + '"></button>' });
    $('pp').style.animation = 'none'; void $('pp').offsetWidth; $('pp').style.animation = '';
    $('qq').textContent = P.q; $('ms').innerHTML = ''; $('ms').className = 'ms'; pad(); show(); fit();
  }
  function pad() {
    $('pd').className = 'pd' + (P.money ? ' wa' : '');
    $('pd').innerHTML = P.money ? '<div class="wl">' + P.money.map(function (u) { return '<button type="button" data-u="' + u + '" aria-label="' + LA.won(u) + '원">' + LA.money(u) + '</button>' }).join('') + '</div><div class="wb"><button type="button" data-k="del">하나 빼기</button><button type="button" class="go" data-k="ok">건네주기</button></div>'
      : ['7', '8', '9', '4', '5', '6', '1', '2', '3', 'del', '0', 'ok'].map(function (c) { return '<button type="button" data-k="' + c + '"' + (c === 'ok' ? ' class="go"' : c === 'del' ? ' class="tx"' : '') + '>' + (c === 'ok' ? '확인' : c === 'del' ? '지우기' : c) + '</button>' }).join('');
  }
  function show(add) {
    if (P.money) { var s = V.reduce(function (x, y) { return x + y }, 0), t = $('ty'); t.innerHTML = '<div class="co">' + V.map(function (u, i) { return '<button type="button" data-r="' + i + '" aria-label="' + LA.won(u) + '원 빼기"' + (add && i === V.length - 1 ? ' class="nw"' : '') + '>' + LA.money(u) + '</button>' }).join('') + '</div><p>' + (V.length ? '준 돈 <b>' + LA.won(s) + '원</b>' : '여기에 거스름돈을 놓아요') + '</p>'; t.classList.toggle('mn', V.length > 5); return }
    [].forEach.call($('pp').querySelectorAll('.in'), function (b, i) { b.innerHTML = V[i] === '' ? '' : LA.won(V[i]); b.classList.toggle('cu', !fin && i === cur) });
  }
  function key(c) {
    if (fin) return; if (P.money) { if (c === 'del') { V.pop(); show() } else if (c === 'ok') check(); return }
    if (c === 'del') { V[cur] = V[cur].slice(0, -1); clr(); show() }
    else if (c === 'ok') { var e = V.indexOf(''); if (V[cur] !== '' && e >= 0 && e !== cur && !P.zero) { cur = e; show() } else if (P.zero && cur === 0 && V[0] !== '' && V[1] === '' && !P.z1) { P.z1 = 1; cur = 1; show() } else check() }
    else if (V[cur].length < 6) { V[cur] = (V[cur] === '0' ? '' : V[cur]) + c; clr(); show(); beep(740, .03) }
  }
  function clr() { var b = $('pp').querySelectorAll('.in')[cur]; if (b) b.classList.remove('no') }
  $('pd').onclick = function (e) { var b = e.target.closest('button'); if (!b || fin) return; if (b.dataset.u) { if (V.length < 24) { V.push(+b.dataset.u); beep(+b.dataset.u > 999 ? 440 : 880, .06); show(1) } } else if (b.dataset.k) key(b.dataset.k) };
  $('pp').addEventListener('click', function (e) { if (fin) return; var b = e.target.closest('.in'); if (b) { cur = +b.dataset.i; show(); return } b = e.target.closest('[data-r]'); if (b) { V.splice(+b.dataset.r, 1); show() } });
  document.addEventListener('keydown', function (e) { if (BK.asking() || !$('en').hidden || e.ctrlKey || e.metaKey || e.altKey) return; if (/^\d$/.test(e.key) && !P.money) { e.preventDefault(); key(e.key) } else if (e.key === 'Backspace') { e.preventDefault(); key('del') } else if (e.key === 'Enter' && !fin && !e.target.closest('.tb,[data-u],[data-r]')) { e.preventDefault(); key('ok') } else if (/^Arrow(Up|Down|Left|Right)$/.test(e.key) && !fin && !P.money && V.length > 1) { cur = (cur + 1) % V.length; show() } });
  function check() {
    var v = V.slice(); if (P.money ? !v.length : v[0] === '' && !(P.zero && v[1] !== '')) return; if (!P.money) { if (!P.zero && v.indexOf('') >= 0) return; v = v.map(Number) }
    var r = P.ok(v), good = r.every(Boolean), h; tr++;
    if (!good && tr < 2) {
      h = P.hint(v); beep(300, .16); $('ms').className = 'ms no'; $('ms').innerHTML = '<p><b>다시 볼까요?</b> ' + h[0] + '</p>' + h[1]; [].forEach.call($('pp').querySelectorAll('.in'), function (b, i) { b.classList.toggle('no', !r[i]) });
      var f = r.indexOf(false); if (!P.money && f >= 0) { cur = f; V[f] = ''; show() } fit(); return;
    }
    fin = true; log.push({ a: a, r: good && tr === 1 }); if (good) { beep(523, .12); beep(659, .12, .12); beep(784, .25, .24) } else beep(300, .2);
    if (!P.money) { P.ans.forEach(function (x, i) { V[i] = String(x) }) } show(); [].forEach.call($('pp').querySelectorAll('.in'), function (b, i) { b.classList.remove('no'); b.classList.add(good || r[i] ? 'ye' : 'fx'); b.disabled = true });
    h = P.sol(); $('ms').className = 'ms ' + (good ? 'ye' : 'fx'); $('ms').innerHTML = '<p><b>' + (good ? '맞아요!' : '이렇게 풀어요') + '</b> ' + h[0] + '</p>' + h[1];
    $('pd').className = 'pd nx'; $('pd').innerHTML = '<button type="button" class="go" id="nx">' + (k < 9 ? (DAY && k % 2 ? LACT[SEQ[(k + 1) / 2]].place + (/[가-힣]$/.test(LACT[SEQ[(k + 1) / 2]].place) && (LACT[SEQ[(k + 1) / 2]].place.slice(-1).charCodeAt(0) - 0xAC00) % 28 ? '으로' : '로') + ' 가기' : '이어서') : '결과 보기') + '</button>';
    $('nx').onclick = function () { k++; next() }; bar(); fit(); setTimeout(function () { var b = $('nx'); if (b) b.focus({ preventScroll: true }) }, 400);
  }
  /* 종이와 그림이 자리에 들어오게 */
  function fit() { var p = $('pp'), b = $('pw'); var z = 1.4; p.style.setProperty('--z', z); while (z > .45 && (p.offsetHeight > b.clientHeight + 1 || wide(p))) { z -= .03; p.style.setProperty('--z', z.toFixed(2)) } }
  function wide(p) { var e = p.getBoundingClientRect().right - parseFloat(getComputedStyle(p).paddingRight) + 1; var g = p.querySelector('.gd'); return p.scrollWidth > p.clientWidth + 1 || g && g.scrollWidth > g.clientWidth + 1 || [].some.call(p.children, function (c) { return c.getBoundingClientRect().right > e && !/^(svg|IMG)$/.test(c.tagName) }) }
  addEventListener('resize', fit); document.fonts.ready.then(fit);
  function finish() {
    var n = right(), s = ''; bar(); document.body.dataset.a = DAY ? 'allow' : ID;
    if (DAY) s = '<ol class="ds">' + SEQ.map(function (x) { var L = log.filter(function (y) { return y.a === x }); return '<li><b>' + LACT[x].place + '</b><span>' + LACT[x].name + '</span>' + L.map(function (y) { return '<i class="' + (y.r ? 'y' : '') + '"></i>' }).join('') + '</li>' }).join('') + '</ol>'; else s = '<p class="ts">' + log.map(function (y) { return '<i class="' + (y.r ? 'y' : '') + '"></i>' }).join('') + '</p>';
    $('en').hidden = false; $('en').innerHTML = '<div class="pp ep"><h3>' + (DAY ? '하루가 끝났어요' : LACT[ID].name + ' 끝') + '</h3><p class="bn"><b>' + n + '</b> / 10</p><p>' + (n >= 9 ? '생활 수학 달인이에요!' : n >= 6 ? '잘했어요!' : '한 번 더 해 보면 더 잘할 수 있어요.') + ' <small>' + LV[lv] + '</small></p>' + s + '<div class="bt"><a href="index.html">다른 활동</a><button type="button" class="go" id="ag">다시 하기</button></div></div>';
    $('ag').onclick = begin; $('ag').focus({ preventScroll: true }); if (n >= 6) [523, 659, 784, 1047].forEach(function (f, i) { beep(f, .2, i * .13) });
  }
  function lvs() { $('lv').innerHTML = LV.map(function (n, i) { return '<button type="button" data-l="' + i + '" aria-pressed="' + (i === lv) + '"' + (DAY ? '' : ' title="' + LACT[ID].lv[i] + '"') + '>' + n + '</button>' }).join('') }
  $('lv').onclick = function (e) { var b = e.target.closest('[data-l]'), n = b && +b.dataset.l; if (!b || n === lv) return; function go() { lv = n; var o = ld(); o[ID] = n; try { localStorage.setItem(LK, JSON.stringify(o)) } catch (e) {} lvs(); begin() } k > 0 && k < 10 ? BK.ask('첫 문제부터 다시 할까요?', LV[n] + ' 시작', go) : go() };
  if ($('pt')) $('pt').onclick = function () { var h = document.documentElement; h.classList.add('prt'); var f = function () { h.classList.remove('prt'); removeEventListener('afterprint', f) }; addEventListener('afterprint', f); setTimeout(function () { print() }, 100) };
  document.body.insertAdjacentHTML('afterbegin', LA.DEF); lvs(); begin();
  window.LT = { get P() { return P }, get k() { return k } };
})();
