/* 창의수학게임 › 숫자 야구: 서로 다른 숫자로 된 숨은 수를 스트라이크·볼 힌트로 추리해 맞힘
   숫자 단추(키보드 숫자)로 넣고 던지기(Enter), 지우기(Backspace). 메모판 숫자 칸은 누를 때마다 모름 → 없음 → 있음 → 모름 */
(function () {
  'use strict';
  var PLACE = ['일', '십', '백', '천'];
  var P, ctx, host, digs, cur, log, memo, solved;
  function jo(w, a, b) { return w + ('013678'.indexOf(String(w).slice(-1)) >= 0 ? a : b) }   // 숫자 읽기 받침: 영·일·삼·육·칠·팔
  function judge(a, g) { var s = 0, b = 0; for (var i = 0; i < g.length; i++) { if (a[i] === g[i]) s++; else if (a.indexOf(g[i]) >= 0) b++ } return [s, b] }
  function resText(s, b) { if (!s && !b) return '아웃'; return (s ? s + '스트라이크' : '') + (s && b ? ' ' : '') + (b ? b + '볼' : '') }
  function placeName(i) { return PLACE[P.n - 1 - i] + '의 자리' }
  function cands() {   // 지금까지의 모든 판정에 맞는 수
    var out = [];
    (function rec(pre) {
      if (pre.length === P.n) { for (var k = 0; k < log.length; k++) { var r = judge(pre, log[k].g); if (r[0] !== log[k].s || r[1] !== log[k].b) return } out.push(pre); return }
      for (var i = 0; i < digs.length; i++) { var d = digs[i]; if (pre.indexOf(d) >= 0 || (!pre && d === '0')) continue; rec(pre + d) }
    })('');
    return out;
  }
  function balls(s, b) {
    var h = '<span class="nb-balls" aria-hidden="true">';
    for (var i = 0; i < s; i++) h += '<i class="nb-dot nb-s">S</i>';
    for (i = 0; i < b; i++) h += '<i class="nb-dot nb-b">B</i>';
    if (!s && !b) h += '<i class="nb-dot nb-o">O</i>';
    return h + '</span>';
  }
  function draw() {
    var h = '<div class="nb-wrap"><div class="nb-left">'
      + '<div class="nb-secret" aria-label="숨은 수">' + '<span class="nb-sl">숨은 수</span><span class="nb-cards">';
    for (var i = 0; i < P.n; i++) h += '<span class="nb-card" data-i="' + i + '">?</span>';
    h += '</span></div><div class="nb-entry" aria-label="던질 수">';
    for (i = 0; i < P.n; i++) h += '<span class="nb-slot"><b data-i="' + i + '"></b><small>' + placeName(i) + '</small></span>';
    h += '</div><div class="nb-pad">';
    for (i = 0; i < digs.length; i++) h += '<button type="button" class="nb-key" data-d="' + digs[i] + '">' + digs[i] + '</button>';
    h += '</div><div class="nb-acts"><button type="button" class="nb-act" id="nbDel">지우기</button><button type="button" class="nb-act nb-go" id="nbGo">던지기</button></div>'
      + '<p class="nb-say" id="nbSay" aria-live="polite"></p><p class="nb-tip">키보드: 숫자 · 지우기 Backspace · 던지기 Enter</p></div>'
      + '<div class="nb-right"><div class="nb-logbox"><table class="nb-log"><thead><tr><th>번</th><th>던진 수</th><th>결과</th></tr></thead><tbody id="nbLog"></tbody></table><p class="nb-empty" id="nbEmpty">아직 던진 수가 없어요. 아무 수나 던져 보세요!</p></div>'
      + '<div class="nb-memo"><p class="nb-mt">메모판 <small>누를 때마다 모름 → 없음 → 있음</small></p><div class="nb-mgrid">';
    for (i = 0; i <= 9; i++) h += '<button type="button" class="nb-m" data-m="' + i + '"' + (digs.indexOf(String(i)) < 0 ? ' hidden' : '') + '>' + i + '</button>';
    h += '</div></div></div></div>';
    host.innerHTML = h; paint();
  }
  function paint() {
    host.querySelectorAll('.nb-slot b').forEach(function (el, i) { el.textContent = cur[i] || ''; el.parentNode.classList.toggle('nb-now', !solved && i === cur.length) });
    host.querySelectorAll('.nb-key').forEach(function (el) {
      var d = el.dataset.d; el.classList.toggle('nb-dim', cur.indexOf(d) >= 0 || (d === '0' && !cur.length)); el.disabled = solved;
    });
    var go = host.querySelector('#nbGo'), del = host.querySelector('#nbDel');
    go.disabled = solved || cur.length !== P.n; del.disabled = solved || !cur.length;
    host.querySelector('#nbLog').innerHTML = log.map(function (r, k) {
      return '<tr' + (r.s === P.n ? ' class="nb-win"' : '') + '><td>' + (k + 1) + '</td><td class="nb-gn">' + r.g + '</td><td>' + balls(r.s, r.b) + '<span class="nb-rt">' + resText(r.s, r.b) + '</span></td></tr>';
    }).join('');
    host.querySelector('#nbEmpty').hidden = log.length > 0;
    host.querySelectorAll('.nb-m').forEach(function (el) {
      var st = memo[+el.dataset.m]; el.classList.toggle('nb-no', st === 1); el.classList.toggle('nb-yes', st === 2);
      el.setAttribute('aria-label', el.dataset.m + ' ' + (st === 1 ? '없음' : st === 2 ? '있음' : '모름'));
    });
    if (solved) host.querySelectorAll('.nb-card').forEach(function (el, i) { el.textContent = P.a[i]; el.classList.add('nb-open') });
  }
  function say(t) { var el = host.querySelector('#nbSay'); if (el) el.textContent = t || '' }   // 입력 잘못은 입력 칸 바로 아래에
  function push(d) {
    if (solved) return;
    if (digs.indexOf(d) < 0) { say('이 단계에서는 ' + digs[0] + '부터 9까지의 숫자만 써요.'); return }
    if (cur.length >= P.n) { say('숫자 ' + P.n + '개를 다 넣었어요. 던지기를 누르거나 지우기로 고쳐요.'); return }
    if (cur.indexOf(d) >= 0) { say('같은 숫자는 두 번 쓸 수 없어요. 숫자가 모두 달라야 해요.'); return }
    if (d === '0' && !cur.length) { say('맨 앞(' + placeName(0) + ')에는 0을 쓸 수 없어요.'); return }
    cur += d; say(''); paint();
  }
  function del() { if (solved || !cur) return; cur = cur.slice(0, -1); say(''); paint() }
  function shoot() {
    if (solved) return;
    if (cur.length !== P.n) { say('숫자 ' + P.n + '개를 넣어야 던질 수 있어요.'); return }
    for (var k = 0; k < log.length; k++) if (log[k].g === cur) { say(jo(cur, '은', '는') + ' 이미 던진 수예요. 기록 표를 살펴보세요.'); return }
    say(''); var r = judge(P.a, cur); log.push({ g: cur, s: r[0], b: r[1] }); var g = cur; cur = '';
    if (r[0] === P.n) { solved = true; paint(); ctx.msg(''); ctx.done(log.length + '번 만에 맞혔어요! 숨은 수는 <b>' + jo(P.a, '</b>이었어요.', '</b>였어요.'), log.length); return }
    ctx.msg(g + ' → <b>' + resText(r[0], r[1]) + '</b>' + (r[0] || r[1] ? '' : ' — ' + jo(g.split('').join(', '), '은', '는') + ' 모두 숨은 수에 없어요.'), '');
    paint();
    var lb = host.querySelector('.nb-logbox'); if (lb) lb.scrollTop = lb.scrollHeight;
  }
  function onKey(e) {
    if (!host || !document.body.contains(host) || !host.querySelector('.nb-pad')) return;
    var t = e.target || {}; if (/INPUT|TEXTAREA|SELECT/.test(t.tagName || '') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) { e.preventDefault(); push(e.key) }
    else if (e.key === 'Backspace') { e.preventDefault(); del() }
    else if (e.key === 'Enter') { if (t.tagName === 'BUTTON' && host.contains(t) || t.tagName === 'BUTTON' && t.closest && t.closest('.cr-bar,.cr-done')) return; e.preventDefault(); shoot() }
  }
  document.addEventListener('keydown', onKey);
  window.CRG = {
    render: function (h, p, c) {
      host = h; P = p; ctx = c; digs = (p.z ? '0123456789' : '123456789').split(''); cur = ''; log = []; memo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; solved = false;
      draw();
      host.onclick = function (e) {
        var bt = e.target.closest('button'); if (bt && e.detail > 0) bt.blur();   // 마우스·터치로 누른 단추는 초점을 놓아 Enter가 던지기로 가게
        var k = e.target.closest('.nb-key'); if (k) return push(k.dataset.d);
        if (e.target.closest('#nbDel')) return del();
        if (e.target.closest('#nbGo')) return shoot();
        var m = e.target.closest('.nb-m'); if (m) { var i = +m.dataset.m; memo[i] = (memo[i] + 1) % 3; paint() }
      };
    },
    hint: function () {   // 남은 후보 수 + 확실히 없는/있는 숫자 하나를 메모판에, 그것도 없으면 후보 하나 제안
      if (solved) return false;
      var ae = document.activeElement; if (ae && ae.id === 'crHint') ae.blur();   // 힌트 뒤 Enter가 다시 힌트를 누르지 않게
      var cs = cands(), n = cs.length, pre = '💡 지금까지의 힌트에 모두 맞는 수가 <b>' + n + '개</b> 남았어요. ';
      for (var i = 0; i < digs.length; i++) {
        var d = digs[i];
        if (memo[+d] !== 1 && cs.every(function (c) { return c.indexOf(d) < 0 })) { memo[+d] = 1; paint(); ctx.msg(pre + '숫자 <b>' + jo(d, '</b>은', '</b>는') + ' 확실히 없어요(메모판에 표시했어요).'); return true }
      }
      for (i = 0; i < digs.length; i++) {
        d = digs[i];
        if (memo[+d] !== 2 && cs.every(function (c) { return c.indexOf(d) >= 0 })) { memo[+d] = 2; paint(); ctx.msg(pre + '숫자 <b>' + jo(d, '</b>은', '</b>는') + ' 확실히 있어요(메모판에 표시했어요).'); return true }
      }
      var thrown = log.map(function (r) { return r.g }), pick = cs[Math.floor(Math.random() * n)];
      ctx.msg(pre + (n === 1 ? '남은 수가 하나뿐이에요. <b>' + jo(pick, '</b>을', '</b>를') + ' 던져 보세요!' : '남은 수 가운데 하나인 <b>' + jo(pick, '</b>을', '</b>를') + ' 던져 보면 어떨까요?'));
      return true;
    },
    reveal: function () { if (solved) return; solved = true; cur = ''; paint(); ctx.done('숨은 수는 <b>' + jo(P.a, '</b>이었어요.', '</b>였어요.')) }
  };
})();
