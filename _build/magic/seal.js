/* 수학 마술 — 봉인된 편지: 해 보기(아이가 계산 → 봉인 풀기) → 비밀 찾기 → 친구에게
   마술마다 tricks/<id>.js의 window.TRICK(api). 기록 localStorage 'hj-magic-v1' { id: {o:1 봉인을 풂, n:'내 생각'} } — 이 기기에만 */
(function () {
  'use strict';
  var M = window.MG, KEY = 'hj-magic-v1', D = document, $ = function (i) { return D.getElementById(i) }, rec = {}, B = $('mlB'), E = $('mlE'), go = $('mlGo'), seen = false, slip = null, run = 0;
  try { rec = JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) {} var me = rec[M.id] || (rec[M.id] = {});
  function save() { try { localStorage.setItem(KEY, JSON.stringify(rec)) } catch (e) {} }
  function el(h) { var d = D.createElement('div'); d.innerHTML = h; return d.firstElementChild }
  function msg(t) { $('mlM').textContent = t || '' }
  function cap(h) { $('mlC').innerHTML = h }
  function focus(i) { if (window.innerWidth >= 1000 && window.matchMedia('(hover:hover)').matches || run > 1) i.focus({ preventScroll: window.innerWidth >= 1000 }) }
  var api = {
    box: B, el: el, msg: msg, cap: cap,
    guide: function (t) { var p = el('<p class="ml-g"></p>'); p.innerHTML = t; B.appendChild(p); return p },
    row: function (l, v) { var r = el('<div class="rw"><span></span><b></b></div>'); r.firstChild.textContent = l; r.lastChild.textContent = v; B.appendChild(r); show(r); return r },
    /* 수 정하기: 자릿수 n, 쓸 수 있는 수인지 ok(v) → 안 되면 까닭 글, 정하면 then(v) */
    pick: function (l, n, ok, rnd, then) {
      var r = el('<div class="rw"><span></span><div class="as"><button type="button" class="tx">아무 수나</button><input inputmode="numeric" autocomplete="off" maxlength="' + n + '">' + (M.fix ? '' : '<button type="button" class="tx ok">정했어요</button>') + '</div></div>'), i = r.querySelector('input'); r.firstChild.textContent = l; i.setAttribute('aria-label', l); B.appendChild(r);
      function done(f) { var v = i.value.replace(/\D/g, ''), why = v.length ? ok(v) : '수를 써 주세요.'; if (why) { if (f) { msg(why); shake(i) } return } msg(''); r.querySelector('.as').outerHTML = '<b></b>'; r.lastChild.textContent = String(+v); then(+v) }
      i.oninput = function () { this.value = this.value.replace(/\D/g, ''); this.classList.remove('no'); msg(''); if (M.fix && this.value.length === n) done(true) };
      i.onkeydown = function (e) { if (e.key === 'Enter') done(true) }; if (!M.fix) r.querySelector('.ok').onclick = function () { done(true) };
      r.querySelector('.tx').onmousedown = function (e) { e.preventDefault() }; r.querySelector('.tx').onclick = function () { i.value = rnd(); done(true) }; focus(i);
    },
    /* 아이가 계산해서 쓰는 줄. 두 번 틀리거나 '대신 계산'을 누르면 답을 넣어 줌 */
    ask: function (l, ex, a, then, box) {
      var r = el('<div class="rw"><span></span><div class="as"><button type="button" class="tx">대신 계산</button><span class="ex"></span><input inputmode="numeric" autocomplete="off" maxlength="5"></div></div>'), i = r.querySelector('input'), bad = 0, end = false; r.firstChild.textContent = l; r.querySelector('.ex').textContent = ex; i.setAttribute('aria-label', (l + ' ' + ex).trim()); (box || B).appendChild(r); show(r);
      function fin() { if (end) return; end = true; msg(''); i.outerHTML = '<b>' + a + '</b>'; r.querySelector('.tx').remove(); then(bad) }
      function chk(f) { var v = i.value; if (!v) return; if (+v === a) { fin(); return } if (!f && v.length < String(a).length) return; bad++; shake(i); if (bad > 1) { fin(); msg('답은 ' + a + (/[136780]$/.test(String(a)) ? '이에요.' : '예요.')) } else msg('다시 계산해 보세요.') }
      i.oninput = function () { this.value = this.value.replace(/\D/g, ''); this.classList.remove('no'); msg(''); chk() };
      i.onkeydown = function (e) { if (e.key === 'Enter') chk(true) }; r.querySelector('.tx').onmousedown = function (e) { e.preventDefault() }; r.querySelector('.tx').onclick = function () { fin() }; focus(i);
    },
    wrote: function (t) { cap(t); E.classList.remove('wr'); void E.offsetWidth; E.classList.add('wr') },   // 마술사가 답을 써서 봉함
    ready: function (v, small, t) { slip = [v, small || '', t]; go.disabled = false; if (B.querySelector('.cs')) return; if (window.innerWidth >= 1000) go.focus({ preventScroll: true }); else show(go) },
    die: function (v, s) { return '<svg viewBox="0 0 60 60" aria-label="' + v + '"><rect x="2" y="2" width="56" height="56" rx="10" fill="#fff" stroke="#3B3A42" stroke-width="3"/>' + api.pips(v) + '</svg>' },
    pips: function (v) { return { 1: [[2, 2]], 2: [[1, 1], [3, 3]], 3: [[1, 1], [2, 2], [3, 3]], 4: [[1, 1], [3, 1], [1, 3], [3, 3]], 5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]], 6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]] }[v].map(function (p) { return '<circle cx="' + p[0] * 15 + '" cy="' + p[1] * 15 + '" r="5.4" fill="' + (v === 1 ? '#B9402F' : '#3B3A42') + '"/>' }).join('') }
  };
  function shake(i) { i.classList.remove('no'); void i.offsetWidth; i.classList.add('no'); i.select && i.select() }
  function show(e) { if (window.innerWidth < 1000 && run) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }
  function start() { run++; seen = false; slip = null; B.innerHTML = ''; msg(''); E.classList.remove('open', 'wr'); go.disabled = true; go.textContent = '봉인 풀기'; $('mlA').hidden = true; cap(M.cap); window.TRICK(api) }
  go.onclick = function () {
    if (seen) { stage(2); return } if (!slip) return; seen = true; E.querySelector('.sp').innerHTML = '<span></span>' + (slip[1] ? '<small></small>' : ''); E.querySelector('.sp span').textContent = slip[0]; if (slip[1]) E.querySelector('.sp small').textContent = slip[1];
    E.classList.add('open'); cap(slip[2]); me.o = 1; save(); locks(); go.textContent = '비밀 찾기'; $('mlA').hidden = false; chime(); if (window.innerWidth < 1000) E.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  $('mlA').onclick = start;
  /* 세 단계 */
  function locks() { D.querySelectorAll('.ml-t button').forEach(function (b, i) { b.classList.toggle('lk', !!i && !me.o); b.querySelector('svg').style.display = i && !me.o ? '' : 'none' }) }
  function stage(n) { D.querySelectorAll('.ml-t button').forEach(function (b, i) { b.setAttribute('aria-selected', String(i + 1 === n)) }); [1, 2, 3].forEach(function (i) { $('v' + i).hidden = i !== n }); window.scrollTo(0, 0) }
  D.querySelectorAll('.ml-t button').forEach(function (b, i) { b.onclick = function () { if (i && !me.o) BK.ask('마술을 먼저 해 보면 더 놀라워요. 그래도 비밀부터 볼까요?', '비밀 보기', function () { stage(i + 1) }); else stage(i + 1) } });
  var N = $('mlN'); N.value = me.n || ''; N.oninput = function () { me.n = N.value.slice(0, 600); save() };
  $('mlU').onclick = function () { $('mlF').hidden = true; $('mlS').hidden = false; if (window.SECRET) { window.SECRET($('mlV'), api); $('mlV').hidden = false } };
  $('ml3').onclick = function () { stage(3) };
  $('mlP').onclick = function () { D.documentElement.classList.add('mj-printing'); setTimeout(function () { window.print(); setTimeout(function () { D.documentElement.classList.remove('mj-printing') }, 500) }, 60) };
  locks(); start();
  var AC = null;
  function chime() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime + .5; [659, 784, 988, 1319].forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .09); g.gain.exponentialRampToValueAtTime(.11, t + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .4); o.connect(g); g.connect(AC.destination); o.start(t + i * .09); o.stop(t + i * .09 + .45) }) } catch (e) {} }
})();
