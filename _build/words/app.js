/* 속담·관용어·사자성어 화면 (2026-10-05, 2026-12-26 재디자인 '그림으로 보는 말')
   영역마다 150개를 10개씩 15단계로(쉬운 것부터). 익히기 · 뜻 고르기 · 말 고르기 · 짝 맞추기 · 인쇄
   보기(오답)는 단계·문제 방식마다 정해진 씨앗으로 골라, 화면과 인쇄가 같고 다시 열어도 같습니다.
   기록은 그 기기 localStorage('hj-words-v1')에만. */
(function () {
  'use strict';
  var W = window.WD, $ = function (id) { return document.getElementById(id) };
  var KEY = 'hj-words-v1', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {}
  if (!st[W.area]) st[W.area] = {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  var IT = W.items, LV = [], lv = 0, tab = 'learn';
  for (var i = 0; i < IT.length; i += 10) LV.push({ no: LV.length + 1, from: i, items: IT.slice(i, i + 10) });
  var MODE = { mean: '뜻 고르기', expr: '말 고르기', pair: '짝 맞추기' };
  /* 씨앗 있는 난수 */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
  function rng(seed) { var a = hash(seed); return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  function show(it) { return it.h ? it.t + ' (' + it.h + ')' : it.t }
  function field(it, m) { return m === 'mean' ? it.m : m === 'expr' ? it.t : it.b }
  /* 문제 만들기: 같은 급과 앞뒤 급에서 보기를 고름 */
  function quiz(L, m) {
    var r = rng(W.area + ':' + L.no + ':' + m), out = [];
    L.items.forEach(function (it, k) {
      var gi = L.from + k, pool = [];
      for (var d = 1; pool.length < 40 && d < IT.length; d++) [gi - d, gi + d].forEach(function (j) { if (j >= 0 && j < IT.length) pool.push(IT[j]) });
      var ans = field(it, m), seen = {}, ops = [ans]; seen[ans] = 1;
      var no = {}; (it.x || []).forEach(function (j) { no[j] = 1 });   // 뜻이 같은 말은 보기에서 뺌(답이 둘이 되지 않게)
      pool = pool.filter(function (x) { return !no[IT.indexOf(x)] && !(m === 'pair' && x.a === it.a) });
      shuffle(pool.slice(0, 24), r).forEach(function (x) { var v = field(x, m); if (ops.length < 4 && !seen[v]) { seen[v] = 1; ops.push(v) } });
      ops = shuffle(ops, r);
      var q = m === 'mean' ? show(it) : m === 'expr' ? it.m : it.a + ' (     )';
      out.push({ it: it, q: q, ops: ops, ans: ops.indexOf(ans) });
    });
    return out;
  }

  /* ── 화면 ── (2026-12-26 두 번째 재디자인 '그림으로 보는 말': 한 단계 = 그림 열 장. 그림을 누르면 크게, 말·뜻·예문은 옆에) */
  var ci = 0, view = 'all', hide = false, open = false, Q = null, qi = 0, got = [], TAB = [].slice.call(document.querySelectorAll('#wdTabs [data-t]'));
  function idx(it) { return IT.indexOf(it) }
  function pic(it, big) { var i = idx(it); return '<span class="pc c' + i % 5 + '">' + (it.p ? '<img src="img/' + W.area[0] + ('00' + (i + 1)).slice(-3) + '.webp" alt="" width="640" height="480"' + (big ? '' : ' loading="lazy"') + '>' : '<b class="np">' + esc(it.h || it.a) + '</b>') + '</span>' }
  function stars(no) { var r = st[W.area][no] || {}, n = 0; for (var m in MODE) if (r[m] === 10) n++; return n }
  function lvBar() {
    $('lvNow').textContent = LV[lv].no + '단계'; $('lvPrev').disabled = !lv; $('lvNext').disabled = lv === LV.length - 1;
    $('wdLv').innerHTML = LV.map(function (L, i) { var n = stars(L.no); return '<button type="button" data-l="' + i + '" aria-current="' + (i === lv) + '" aria-label="' + L.no + '단계' + (n ? ', 다 맞힌 놀이 ' + n + '가지' : '') + '"><b>' + L.no + '</b><i class="s' + n + '"><u></u><u></u><u></u></i></button>' }).join('');
  }
  function setLv(i) { if (i < 0 || i >= LV.length) return; lv = i; ci = 0; view = 'all'; render() }
  $('wdLv').onclick = function (e) { var b = e.target.closest('[data-l]'); if (b) { $('wdLv').parentNode.open = false; setLv(+b.dataset.l) } };
  $('lvPrev').onclick = function () { setLv(lv - 1) }; $('lvNext').onclick = function () { setLv(lv + 1) };
  $('wdTabs').onclick = function (e) { var b = e.target.closest('[data-t]'); if (b) { tab = b.dataset.t; view = 'all'; render() } };
  function render() {
    lvBar(); TAB.forEach(function (b) { b.setAttribute('aria-selected', b.dataset.t === tab) });
    $('t-learn').hidden = tab !== 'learn'; $('t-quiz').hidden = !MODE[tab]; $('t-print').hidden = tab !== 'print';
    if (tab === 'learn') learn(); else if (MODE[tab]) play(); else $('prView').innerHTML = sheet(lv, 'sheet');
    addr(); scrollTo(0, 0);
  }
  function addr() { history.replaceState(null, '', '#' + LV[lv].no + (tab !== 'learn' ? '-' + tab : view === 'one' ? '.' + (ci + 1) : '')) }
  function hanja(it) { return '<p class="hz">' + it.c.map(function (c) { var h = '<b class="han">' + esc(c[0]) + '</b><small>' + esc(c[1]) + '</small>'; return c[3] ? '<a href="../hanja/' + c[3] + '#' + encodeURIComponent(c[0]) + '" title="' + esc(c[2]) + ' 한자 익히러 가기">' + h + '</a>' : '<span>' + h + '</span>' }).join('') + '</p>' }
  function say(it, gap) { return '<h2 class="say' + (it.t.length > 15 ? ' long' : '') + '"><span>' + esc(it.a) + '</span>' + (it.c ? '' : ' ') + '<span class="b' + (gap ? ' gap' : '') + '">' + esc(it.b) + '</span></h2>' }

  /* ── 익히기 ── */
  function mark(it) {
    var e = esc(it.e), k = esc(it.t);
    if (e.indexOf(k) >= 0) return e.replace(k, '<mark>' + k + '</mark>');
    var a = esc(it.a), i = e.indexOf(a); if (i < 0) return e;   // 관용어는 활용된 꼴: 첫 낱말부터 다음 낱말까지
    var m = /^\S+(\s+\S+)?/.exec(e.slice(i)); var s = m ? m[0].replace(/[.,?!]+$/, '') : a;
    return e.slice(0, i) + '<mark>' + s + '</mark>' + e.slice(i + s.length);
  }
  /* 외톨이 낱말 막기: 한 글자 낱말은 뒤 낱말과, 마지막 낱말이 짧으면 앞 낱말과 붙는 빈칸으로 이어 함께 줄을 바꿈 */
  function tail(h) {
    for (var n = 0; n < 2; n++) h = h.replace(/(^|[\s(>;])([가-힣]) (?=[가-힣])/g, '$1$2&nbsp;');
    var k = h.lastIndexOf(' '); if (k < 0) return h;
    var last = h.slice(k + 1).replace(/<[^>]+>/g, '').replace(/[.,!?…"'”’)\]]/g, '');
    return last.length <= 4 ? h.slice(0, k) + '&nbsp;' + h.slice(k + 1) : h;
  }
  function rel(it) {   // 비슷한 말·반대말: 이 방에 있으면 눌러서 감
    if (!it.r) return ''; var m = /^(비슷|반대):\s*/.exec(it.r);
    return '<p class="rel"><span>' + (m ? m[1] === '반대' ? '반대말' : '비슷한 말' : '비슷한 말') + '</span>' + it.r.replace(/^(비슷|반대):\s*/, '').split(/\s*[,/]\s*/).map(function (w) { var k = -1; IT.forEach(function (x, i) { if (x.t === w) k = i }); return k < 0 ? '<b>' + esc(w) + '</b>' : '<button type="button" data-go="' + k + '">' + esc(w) + '</button>' }).join(' ') + '</p>';
  }
  function learn() {
    var L = LV[lv], it = L.items[ci];
    $('lnAll').hidden = view !== 'all'; $('lnOne').hidden = view === 'all';
    if (view === 'all') { $('lnAll').innerHTML = L.items.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + pic(x) + '<span class="nm"><span>' + esc(x.a) + '</span>' + (x.c ? '' : ' ') + '<span>' + esc(x.b) + '</span></span></button>' }).join(''); return }
    var cov = hide && !open;
    $('lnOne').className = 'one' + (cov ? ' cov' : ''); $('lnPic').innerHTML = pic(it, true);
    $('lnTxt').innerHTML = say(it, cov && W.area === 'proverb') + (it.c ? hanja(it) : '') + (cov ? '<button type="button" class="wd-go" id="lnSee">' + (W.area === 'proverb' ? '뒷말과 뜻 보기' : '뜻 보기') + '</button>' : '<p class="mean">' + tail(esc(it.m)) + '</p><p class="eg">' + tail(mark(it)) + '</p>' + rel(it));
    $('lnHide').setAttribute('aria-pressed', hide); $('lnNo').textContent = (ci + 1) + ' / ' + L.items.length;
  }
  function go(i) { if (i < 0) i = IT.length - 1; if (i >= IT.length) i = 0; lv = Math.floor(i / 10); ci = i % 10; open = false; view = 'one'; lvBar(); learn(); addr() }
  $('lnAll').onclick = function (e) { var b = e.target.closest('[data-i]'); if (b) { go(lv * 10 + +b.dataset.i); scrollTo(0, 0) } };
  function all() { var k = ci; view = 'all'; learn(); addr(); var b = $('lnAll').children[k]; if (b) b.focus({ preventScroll: true }) }
  $('lnBack').onclick = all;
  $('lnOne').addEventListener('click', function (e) { var g = e.target.closest('[data-go]'); if (g) go(+g.dataset.go); else if (hide && !open && (e.target.id === 'lnSee' || e.target.closest('#lnPic,h2'))) { open = true; learn() } });
  $('lnPrev').onclick = function () { go(lv * 10 + ci - 1) }; $('lnNext').onclick = function () { go(lv * 10 + ci + 1) };
  $('lnHide').onclick = function () { hide = !hide; open = false; learn() };

  /* ── 문제: 한 번에 하나씩. 뜻 고르기·짝 맞추기는 그림을 보고, 말 고르기는 그림 넷에서 고름 ── */
  var NOTE = { mean: '무슨 뜻일까요?', expr: '이런 뜻을 가진 말은 무엇일까요?', pair: '이어지는 말은 무엇일까요?' };
  function play() { Q = quiz(LV[lv], tab); qi = 0; got = []; ask() }
  function dots() { return '<div class="dots" aria-label="' + Q.length + '문제 중 ' + (qi + 1) + '번째">' + Q.map(function (_, i) { return '<i class="' + (got[i] === undefined ? i === qi ? 'now' : '' : got[i] ? 'ok' : 'no') + '"></i>' }).join('') + '</div>' }
  function byT(t) { for (var i = 0; i < IT.length; i++) if (IT[i].t === t) return IT[i] }
  function ask() {
    var q = Q[qi], it = q.it, B = $('qzBox'), E = tab === 'expr'; B.className = 'ask q-' + tab;
    B.innerHTML = '<div class="q">' + (E ? '' : pic(it, true)) + '<div class="qt">' + dots() + '<p class="nt">' + NOTE[tab] + '</p>' + (E ? '<h2 class="mq">' + tail(esc(it.m)) + '</h2>' : say(it, tab === 'pair')) + '</div></div>' +
      '<div class="ops">' + q.ops.map(function (o, j) { return '<button type="button" data-j="' + j + '">' + (E ? pic(byT(o), true) : '') + '<i>' + (j + 1) + '</i><span class="o">' + esc(o) + '</span></button>' }).join('') + '</div><div class="fb" id="qzFb" aria-live="polite"></div>';
    var s = B.querySelector('.gap'); if (s) s.textContent = '';
  }
  function answer(j) {
    var q = Q[qi]; if (!q || got[qi] !== undefined || !$('qzBox').querySelector('[data-j="' + j + '"]')) return; var ok = j === q.ans; got[qi] = ok;
    $('qzBox').querySelectorAll('[data-j]').forEach(function (x) { x.disabled = true; if (+x.dataset.j === q.ans) x.classList.add('ok'); else if (+x.dataset.j === j) x.classList.add('no') });
    $('qzBox').querySelector('.dots').outerHTML = dots();
    if (tab === 'pair') $('qzBox').querySelector('.say').outerHTML = say(q.it);
    if (got.length === Q.length) { var r = st[W.area][LV[lv].no] = st[W.area][LV[lv].no] || {}, sc = got.filter(Boolean).length; if (!(r[tab] >= sc)) { r[tab] = sc; save(); lvBar() } }
    $('qzFb').innerHTML = '<p><b class="' + (ok ? 'y' : 'n') + '">' + (ok ? '맞았어요' : '정답은 ' + (q.ans + 1) + '번') + '</b>' + (tab === 'mean' ? '' : ' ' + (tab === 'expr' ? esc(show(q.it)) : esc(q.it.m))) + '</p><button type="button" class="wd-go" id="qzGo">' + (qi < Q.length - 1 ? '이어서' : '결과 보기') + '</button>'; $('qzGo').focus({ preventScroll: true });
  }
  function result() {
    var sc = got.filter(Boolean).length, bad = Q.filter(function (_, i) { return !got[i] }), more = lv < LV.length - 1; Q = null;
    $('qzBox').className = 'ask end'; $('qzBox').innerHTML = '<h2 class="say">' + sc + '문제 맞혔어요</h2><p class="nt">' + (bad.length ? '다시 볼 말이에요. 그림을 누르면 뜻을 볼 수 있어요.' : LV[lv].no + '단계 ' + MODE[tab] + '를 모두 맞혔어요.') + '</p>' + (bad.length ? '<div class="all">' + bad.map(function (q) { return '<button type="button" data-w="' + idx(q.it) + '">' + pic(q.it) + '<span class="nm">' + esc(q.it.t) + '</span></button>' }).join('') + '</div>' : '') +
      '<div class="fb"><button type="button" id="qzAgain">다시 풀기</button>' + (more ? '<button type="button" class="wd-go" id="qzNext">' + (lv + 2) + '단계 풀기</button>' : '') + '</div>';
  }
  $('qzBox').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return; if (b.dataset.j) answer(+b.dataset.j); else if (b.dataset.w) { tab = 'learn'; render(); go(+b.dataset.w) } else if (b.id === 'qzGo') { if (++qi < Q.length) ask(); else result() } else if (b.id === 'qzAgain') play(); else if (b.id === 'qzNext') { lv++; render() }
  };
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; if (tab === 'learn' && view === 'one') { if (e.key === 'ArrowRight') go(lv * 10 + ci + 1); else if (e.key === 'ArrowLeft') go(lv * 10 + ci - 1); else if (e.key === 'Escape') all() }
    else if (MODE[tab] && Q && /^[1-4]$/.test(e.key)) answer(+e.key - 1);
  });

  /* ── 인쇄 ── */
  function out(html) {   // 한자 글꼴(글자마다 나눠 받음)이 다 받아진 뒤 인쇄 — 안 그러면 처음 쓰는 글자가 빈칸으로 찍힘(2026-10-07)
    $('wdOut').innerHTML = html;
    var go = function () { setTimeout(function () { window.print() }, 150) }, t = setTimeout(go, 5000);
    var txt = $('wdOut').textContent, fl = document.fonts.load('500 40px HZS', txt).catch(function () { });
    fl.then(function () { return document.fonts.ready }).then(function () { clearTimeout(t); go() }, function () { clearTimeout(t); go() });
  }
  var GA = '가나다라마바사아자차';
  function sheet(i, kind) {
    var L = LV[i], key = kind === 'key', Q = quiz(L, 'mean'), P = quiz(L, 'pair');
    var right = shuffle(L.items.map(function (it, k) { return k }), rng(W.area + ':' + L.no + ':line'));
    var h = '<div class="wd-sheet"><div class="sh-hd"><div><b>' + esc(W.name) + ' ' + L.no + '단계 학습지' + (key ? ' · 정답' : '') + '</b><span>' + (L.from + 1) + '~' + (L.from + L.items.length) + '번</span></div>' +
      (key ? '' : '<div class="sh-nm">이름: <i></i> 맞은 개수: <i class="s"></i> / ' + (L.items.length * 2) + '</div>') + '</div>';
    h += '<p class="sh-sec">① 알맞은 뜻을 골라 ○표 해요.</p><ol class="sh-q2">';
    Q.forEach(function (q) { h += '<li><b>' + esc(q.q) + '</b>' + (key ? ' → <b style="color:#C8402F">' + '①②③④'[q.ans] + ' ' + esc(q.ops[q.ans]) + '</b>' : '<br>' + q.ops.map(function (o, j) { return '<span class="o">' + '①②③④'[j] + ' ' + esc(o) + '</span>' }).join('')) + '</li>' });
    h += '</ol><p class="sh-sec">② 앞부분과 뒷부분을 알맞게 선으로 이어요.</p><div class="sh-pair">';
    L.items.forEach(function (it, k) {
      var rk = right[k], pos = right.indexOf(k);
      h += '<div class="l">' + (k + 1) + '. ' + esc(it.a) + (key ? ' → <b style="color:#C8402F">' + GA[pos] + '</b>' : '') + '</div><div class="r">' + GA[k] + '. ' + esc(L.items[rk].b) + '</div>';
    });
    return h + '</div><p class="sh-ft">' + esc(W.name) + ' · 초등교사 홍지희</p></div>';
  }
  function list() {
    var h = '<div class="wd-sheet"><div class="sh-hd"><div><b>' + esc(W.name) + ' ' + IT.length + '개 한눈에 보기</b><span>10개씩 1~' + LV.length + '단계</span></div></div><div class="hm-list">';
    IT.forEach(function (it, i) { h += '<p>' + (i % 10 === 0 ? '<b>[' + (i / 10 + 1) + '단계]</b> ' : '') + (i + 1) + '. <b>' + esc(show(it)) + '</b> — ' + esc(it.m) + '</p>' });
    return h + '</div><p class="sh-ft">' + esc(W.name) + ' · 초등교사 홍지희</p></div>';
  }
  $('prSheet').onclick = function () { out(sheet(lv, 'sheet')) };
  $('prKey').onclick = function () { out(sheet(lv, 'key')) };
  $('prBoth').onclick = function () { out(sheet(lv, 'sheet') + sheet(lv, 'key')) };
  $('prAll').onclick = function () { var h = ''; for (var i = 0; i < LV.length; i++) h += sheet(i, 'sheet'); out(h) };
  $('prAllKey').onclick = function () { var h = ''; for (var i = 0; i < LV.length; i++) h += sheet(i, 'key'); out(h) };
  $('prList').onclick = function () { out(list()) };

  var mm = /^#(\d+)(?:-(\w+)|\.(\d+))?$/.exec(location.hash);   // #3 · #3-mean · #3.5(3단계 다섯째 말)
  if (mm && +mm[1] >= 1 && +mm[1] <= LV.length) { lv = +mm[1] - 1; if (mm[2] && (MODE[mm[2]] || mm[2] === 'print')) tab = mm[2]; if (+mm[3] >= 1 && +mm[3] <= 10) { ci = mm[3] - 1; view = 'one' } }
  render();
})();
