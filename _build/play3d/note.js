/* 배움 노트(2026-12-26 선생님 요청): 활동이 끝나면 '알아낸 것'과 새 상황 물음 → 내 생각을 먼저 쓰고 → 본보기와 견주어 고침. 글은 learn.txt, 기록은 이 기기 hj-note3d에만 */
(function () {
  var LN = window.LEARN, KEY = 'hj-note3d', last = null, dlg0 = K.dlg, $ = function (i) { return document.getElementById(i) };
  if (!LN) return;
  function all() { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { return {} } }
  function get(n) { var a = all()[LN.dir]; return a && a[n] }
  function put(n, v) { var a = all(); (a[LN.dir] = a[LN.dir] || {})[n] = v; try { localStorage.setItem(KEY, JSON.stringify(a)); return 1 } catch (e) { return 0 } }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') }
  K.note = { all: all, get: get, write: write, list: list };
  var acts0 = K.acts; K.acts = function (h, L, cur) { K.cur = (L.concat(K.more)[cur] || [])[0]; acts0(h, L.map(function (a) { return [a[0], function (i) { K.cur = a[0]; a[1](i) }] }), cur); [].slice.call(h.children, L.length).forEach(function (b) { var f = b.onclick; b.onclick = function () { K.cur = b.textContent; f() } }) };
  var fin0 = K.fin; K.fin = function (db, key) { if (LN.k[key]) K.cur = LN.k[key]; fin0.apply(K, arguments) };
  K.dlg = function (o) {
    var e = LN.a[K.cur], end = e && !o.nl && (o.ln || /class="strs/.test(o.pre || '')); if (window.LNLOG && (o.ln || /class="strs/.test(o.pre || ''))) console.log('LN ' + LN.dir + ' | ' + K.cur + ' | ' + (e ? 1 : 0)); if (!end) return dlg0(o);
    var n = K.cur, my = get(n), q = Object.assign({}, o); q.h = (o.h || '') + '<div class="ln"><p class="lk0"><b>알아낸 것</b>' + e[0] + '</p>' + (my ? '<button type="button" class="lnb o">내가 쓴 답 보기</button>' : '<p class="lq"><b>이럴 때는?</b>' + e[1] + '</p><button type="button" class="lnb">내 생각 쓰기</button>') + '</div>';
    dlg0(q); $('ovb').querySelector('.lnb').onclick = function () { K.snd.tap(); last = o; write(n) }
  };
  function back() { var o = last; last = null; o ? K.dlg(o) : list() }
  function write(n) {
    var e = LN.a[n], my = get(n) || {};
    dlg0({ cls: 'nt', t: '배운 것 써 보기', h: '<p class="lq">' + e[1] + '</p>' + (K.canSay() ? '<button type="button" class="lsay">물음 듣기</button>' : '') + '<label class="sr" for="lnA">내 생각</label><textarea id="lnA" rows="3" maxlength="300" placeholder="까닭까지 쓰면 더 좋아요">' + esc(my.a || '') + '</textarea><p class="lm" role="status"></p><div class="lx" hidden><b>본보기</b><p>' + e[2] + '</p><p class="lw">내 글과 견주어 보고, 빠진 까닭이 있으면 위에서 고쳐 써요. 말이 달라도 뜻이 통하면 괜찮아요.</p></div>', b: [['본보기와 견주기'], ['나중에 쓰기', back]], x: back });
    var B = $('ovb'), g = B.querySelector('.go'), A = $('lnA'), x = B.querySelector('.lx'), m = B.querySelector('.lm'), s = B.querySelector('.lsay'), first = my.f || '';
    setTimeout(function () { A.focus({ preventScroll: true }) }, 90); if (s) s.onclick = function () { K.say(e[1]) };
    g.onclick = function () {
      var t = A.value.trim(); if (t.replace(/\s/g, '').length < 4) { m.textContent = '먼저 내 생각을 짧게라도 써 봐요'; A.focus(); return }
      if (x.hidden) { first = first || t; x.hidden = false; m.textContent = ''; g.textContent = '노트에 남기기'; K.snd.tap(); g.scrollIntoView({ block: 'nearest' }); return }
      var ok = put(n, { q: e[1], a: t, f: first, e: e[2], d: new Date().toLocaleDateString('sv') }); K.snd.ok(); back(); K.tell(ok ? '노트에 남겼어요' : '이 기기에는 저장할 수 없어요', ok ? 'ok' : 'bad')
    }
  }
  function list() {
    var N = Object.keys(LN.a), a = all()[LN.dir] || {}, D = N.filter(function (n) { return a[n] }), R = N.filter(function (n) { return !a[n] });
    dlg0({ cls: 'nt nl', t: '배움 노트', h: (D.length ? '<ul class="nls">' + D.map(function (n) { return '<li><b>' + n + '</b><p class="lq">' + esc(a[n].q) + '</p><p class="la">' + esc(a[n].a) + '</p><button type="button" data-n="' + n + '">고쳐 쓰기</button></li>' }).join('') + '</ul>' : '<p>활동을 하나 마치면 배운 것을 써 볼 수 있어요. 쓴 글은 여기에 모여요.</p>') + (R.length ? '<p class="nr"><b>아직 안 쓴 활동</b> ' + R.join(', ') + '</p>' : ''), b: (D.length ? [['노트 인쇄', function () { pr(D, a) }]] : []).concat([['닫기']]) });
    [].forEach.call($('ovb').querySelectorAll('[data-n]'), function (b) { b.onclick = function () { K.snd.tap(); last = null; write(b.dataset.n) } })
  }
  function pr(D, a) { var p = $('prn'); if (!p) { p = document.createElement('div'); p.id = 'prn'; document.body.appendChild(p) } p.innerHTML = '<h1>배움 노트 · ' + document.title + '</h1><p class="pn">(&nbsp;&nbsp;&nbsp;)학년 (&nbsp;&nbsp;&nbsp;)반 (&nbsp;&nbsp;&nbsp;)번 이름 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</p>' + D.map(function (n) { var v = a[n]; return '<section><h2>' + n + '</h2><p><b>물음</b> ' + esc(v.q) + '</p><p><b>내 생각</b> ' + esc(v.a) + '</p>' + (v.f && v.f !== v.a ? '<p class="f"><b>처음 쓴 글</b> ' + esc(v.f) + '</p>' : '') + (v.b ? '<p class="f"><b>다시 떠올린 글</b> ' + esc(v.b) + '</p>' : '') + '<p class="f"><b>본보기</b> ' + esc(v.e) + '</p></section>' }).join('') + '<p class="pm">' + LN.logo + '만든 사람: 초등교사 홍지희</p>'; setTimeout(function () { print() }, 60) }
  /* 다시 떠올리기(2026-12-26): 전에 노트를 쓴 놀이를 다른 날 다시 열면, 그때 물음 하나를 안 보고 답해 본 뒤 지난번 글·본보기와 견줌(하루 한 번, 나중에 해도 됨) */
  function again() {
    var a = all()[LN.dir] || {}, t = new Date().toLocaleDateString('sv'), D = Object.keys(a).filter(function (n) { return (a[n].r || a[n].d || t) < t }), k = 'hj-note3d-r-' + LN.dir; try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, 1) } catch (e) { return } if (!D.length || !$('ov').hidden) return;
    var n = D.sort(function (x, y) { return (a[x].r || a[x].d) < (a[y].r || a[y].d) ? -1 : 1 })[0], v = a[n];
    dlg0({ cls: 'nt', t: '지난번에 배운 것 떠올리기', h: '<p class="lq">' + esc(v.q) + '</p><label class="sr" for="lnA">내 생각</label><textarea id="lnA" rows="3" maxlength="300" placeholder="지난번 글을 보지 않고 써 봐요"></textarea><p class="lm" role="status"></p><div class="lx" hidden><b>지난번에 쓴 글</b><p>' + esc(v.a) + '</p><b>본보기</b><p>' + esc(v.e) + '</p><p class="lw">전보다 또렷해진 것이나 잊은 것이 있나요? 위의 글을 고쳐도 돼요.</p></div>', b: [['지난번 글과 견주기'], ['나중에']] });
    var B = $('ovb'), g = B.querySelector('.go'), A = $('lnA'), x = B.querySelector('.lx'), m = B.querySelector('.lm');
    g.onclick = function () { var t1 = A.value.trim(); if (t1.replace(/\s/g, '').length < 4) { m.textContent = '생각나는 만큼만 써도 괜찮아요'; A.focus(); return } if (x.hidden) { x.hidden = false; m.textContent = ''; g.textContent = '마치기'; K.snd.tap(); g.scrollIntoView({ block: 'nearest' }); return } put(n, Object.assign({}, v, { b: t1, r: t })); K.snd.ok(); K.shut(); K.tell('다시 떠올린 글도 노트에 남겼어요', 'ok') }
  }
  K.note.again = again; var page0 = K.page, once = 0; K.page = function (p) { page0.apply(K, arguments); if (p === 'home' && !once) { once = 1; setTimeout(again, 500) } };
  document.addEventListener('DOMContentLoaded', bt); if (document.readyState !== 'loading') bt();
  function bt() { var h = $('bHow'); if (!h || $('bNote')) return; var b = document.createElement('button'); b.type = 'button'; b.className = 'lk'; b.id = 'bNote'; b.textContent = '배움 노트'; b.dataset.on = 'home'; b.onclick = function () { K.snd.on(); K.snd.tap(); last = null; list() }; h.parentNode.insertBefore(b, h) }
})();
