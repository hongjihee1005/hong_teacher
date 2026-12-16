/* 음악이론 주제 페이지: 배우기 · 해 보기 · 연습 문제 · 추천 음악 · 활동지(인쇄) · 슬라이드 (자료 window.MT — topics.py) */
(function () {
  var D = window.MT, $ = function (id) { return document.getElementById(id) }, esc = MU.esc, WS = [];
  function wid(spec) { WS.push(spec); return WS.length - 1 }
  function yt(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) }
  /* 낱말·악기 그림과 사진·영상 찾기(2026-12-13, 그림은 terms.py·pics/) */
  function gim(q) { return 'https://www.google.com/search?tbm=isch&safe=active&q=' + encodeURIComponent(q) }
  function pic(k, alt) { var p = (D.pics || {})[k]; return p ? '<span class="mu-pic" data-k="' + esc(k) + '" role="img" aria-label="' + esc(alt) + ' 그림">' + p + '</span>' : '' }

  /* ── 위젯 ── */
  function staffBox(o, opt) {
    var k = wid(o), names = o.names;
    return '<div class="mu-w mu-stf" data-wid="' + k + '">' + (o.cap ? '<p class="cap">' + o.cap + '</p>' : '') + '<div class="svgw">' + MU.staff(o) + '</div>' +
      ((o.play !== false || o.toggle) ? '<div class="mu-ctl">' + (o.play !== false ? '<button type="button" class="mu-b go" data-act="play">▶ 들어 보기</button><button type="button" class="mu-b" data-act="stop">■ 멈춤</button>' : '') +
        (o.toggle ? '<button type="button" class="mu-b" data-act="names" aria-pressed="' + (names ? 'true' : 'false') + '">' + (o.toggle === 'eum' ? '음이름' : '계이름') + ' 보기</button>' : '') + '</div>' : '') + '</div>';
  }
  var W = {
    staff: staffBox,
    html: function (o) { return '<div class="mu-w">' + o.h + '</div>' },
    compare: function (o) { return '<div class="mu-cmp">' + o.items.map(function (it) { return '<div class="mu-cmpi"><b>' + it.label + '</b>' + staffBox(it) + (it.desc ? '<p class="cap">' + it.desc + '</p>' : '') + '</div>' }).join('') + '</div>' },
    keys: function (o) {
      var k = wid(o), lo = MU.parsePitch(o.from || 'c4'), hi = MU.parsePitch(o.to || 'c6'), wh = '', bl = '', n = 0;
      for (var s = lo.step; s <= hi.step; s++) {
        var l = s % 7, oct = Math.floor(s / 7), p = 'cdefgab'[l] + oct;
        wh += '<button type="button" class="wk" data-act="key" data-p="' + p + '"><span class="g">' + MU.GYE[l] + '</span><span class="e">' + MU.EUM[l] + '·' + MU.EN[l] + '</span></button>';
        if (l !== 2 && l !== 6 && s < hi.step) bl += '<button type="button" class="bk" data-act="key" data-p="' + 'cdefgab'[l] + '#' + oct + '" style="left:calc(' + (n + 1) + ' * var(--kw) - var(--kw) * .3)" aria-label="' + MU.GYE[l] + ' 올림"></button>';
        n++;
      }
      return '<div class="mu-w mu-keys" data-wid="' + k + '"><div class="kb" style="--n:' + n + '">' + wh + bl + '</div><div class="ksf"></div></div>';
    },
    namegame: function (o) {
      var k = wid(o);
      return '<div class="mu-w mu-game" data-wid="' + k + '"><div class="gq"></div><div class="gopts">' + MU.GYE.map(function (g, i) { return '<button type="button" class="mu-b" data-act="gans" data-v="' + i + '">' + g + '</button>' }).join('') +
        '</div><p class="gmsg" aria-live="polite"></p><div class="mu-ctl"><button type="button" class="mu-b" data-act="gnext">다음 음 →</button><span class="gsc"></span></div></div>';
    },
    tempo: function (o) {
      var k = wid(o);
      return '<div class="mu-w" data-wid="' + k + '">' + (o.cap ? '<p class="cap">' + o.cap + '</p>' : '') + '<div class="svgw">' + MU.staff({ n: o.n, key: o.key, clef: o.clef, time: o.time }) + '</div><div class="mu-list">' +
        o.items.map(function (it, i) { return '<button type="button" class="mu-li" data-act="tempo" data-i="' + i + '"><b>' + it[0] + '</b><span>' + it[2] + '</span><i>' + (o.dyn ? '' : '♩ = ' + it[1]) + '</i></button>' }).join('') + '</div><div class="mu-ctl"><button type="button" class="mu-b" data-act="stop">■ 멈춤</button></div></div>';
    },
    meter: function (o) {
      var k = wid(o);
      return '<div class="mu-w" data-wid="' + k + '"><div class="mu-list">' + o.items.map(function (it, i) {
        return '<div class="mu-met"><button type="button" class="mu-li" data-act="meter" data-i="' + i + '"><b>' + it[0] + '</b><span>' + it[2] + '</span></button><div class="beats">' + it[1].map(function (b) { return '<span class="bt ' + (b === '강' ? 's' : b === '중강' ? 'm' : '') + '">' + b + '</span>' }).join('') + '</div></div>';
      }).join('') + '</div></div>';
    },
    jang: function (o) {
      var k = wid(o), per = o.per || 3;
      var cells = o.cells.map(function (c, i) { return '<span class="jc' + (i % per === 0 ? ' b1' : '') + (c && c.length > 2 ? ' long' : '') + '" data-c="' + i + '">' + (c || '·') + '</span>' }).join('');
      return '<div class="mu-w mu-jang" data-wid="' + k + '"><p class="cap"><b>' + o.name + '</b> ' + (o.sub || '') + '</p><div class="jrow" style="--cols:' + o.cells.length + ';--per:' + per + '">' + cells + '</div>' +
        '<div class="mu-ctl"><button type="button" class="mu-b go" data-act="jang">▶ 장단 듣기(2번)</button><button type="button" class="mu-b" data-act="stop">■ 멈춤</button></div></div>';
    },
    terms: function (o) {
      return '<div class="mu-w mu-terms">' + o.items.map(function (it) {
        return '<div class="mu-term">' + pic(it.p, it.t) + '<div class="mu-tt"><b>' + it.t + '</b><p>' + it.d + '</p><span class="mu-tl"><a href="' + gim(it.q) + '" target="_blank" rel="noopener">📷 사진 찾기</a><a href="' + yt(it.q) + '" target="_blank" rel="noopener">🎬 영상 찾기</a></span></div></div>';
      }).join('') + '</div><p class="mu-note mu-tnote">그림은 이해를 돕는 간단한 그림이에요. ‘사진 찾기’·‘영상 찾기’는 검색 결과가 새 창으로 열려요(선생님이 먼저 보고 골라 주세요).</p>';
    },
    cards: function (o) {
      return '<div class="mu-cards">' + o.items.map(function (it) {
        return '<div class="mu-card' + (it.p ? ' haspic' : '') + '"' + (it.c ? ' style="--cc:' + it.c + '"' : '') + '>' + (it.p ? pic(it.p, it.t) : '') + '<b>' + it.t + '</b>' + (it.sub ? '<span class="sub2">' + it.sub + '</span>' : '') + '<p>' + it.d + '</p>' + (it.pq ? '<a class="mu-yt mu-ph" href="' + gim(it.pq) + '" target="_blank" rel="noopener">📷 사진 찾기</a>' : '') + (it.q ? '<a class="mu-yt" href="' + yt(it.q) + '" target="_blank" rel="noopener">🔎 소리 찾아 듣기</a>' : '') + '</div>';
      }).join('') + '</div>';
    },
    round: function (o) {
      var k = wid(o);
      return '<div class="mu-w mu-stf" data-wid="' + k + '">' + (o.cap ? '<p class="cap">' + o.cap + '</p>' : '') + '<div class="svgw">' + MU.staff(o) + '</div>' +
        '<p class="rlg"><span><i style="background:#E0663A"></i>처음 모둠이 부르는 음</span><span><i style="background:#2F74E0"></i>두 번째 모둠이 부르는 음</span></p>' +
        '<div class="mu-ctl"><button type="button" class="mu-b r1" data-act="r1">▶ 처음 모둠</button><button type="button" class="mu-b r2" data-act="r2">▶ 두 번째 모둠</button><button type="button" class="mu-b go" data-act="rall">▶ 함께(돌림노래)</button><button type="button" class="mu-b" data-act="stop">■ 멈춤</button>' + (o.toggle ? '<button type="button" class="mu-b" data-act="names" aria-pressed="false">계이름 보기</button>' : '') + '</div>' +
        '<p class="cap">‘두 번째 모둠’은 ' + (o.delay / (o.beats || 4)) + '마디 동안 똑딱 소리로 박을 세다가 들어가요. ‘함께’는 두 모둠이 겹쳐 부르는 소리예요(두 번째 모둠은 조금 다른 소리로).</p></div>';
    },
    table: function (o) { return '<div class="mu-w mu-tbw"><table class="mu-tb"><thead><tr>' + o.head.map(function (h) { return '<th>' + h + '</th>' }).join('') + '</tr></thead><tbody>' + o.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>' }).join('') + '</tr>' }).join('') + '</tbody></table></div>' }
  };
  function widget(o) { return o ? (W[o.w] || W.html)(o) : '' }

  /* ── 위젯 동작(이벤트는 문서 전체에서 받음: 슬라이드에 복사된 것도 동작) ── */
  function game(box, o) {
    var lo = MU.parsePitch(o.lo || 'c4').step, hi = MU.parsePitch(o.hi || 'c5').step, s = lo + Math.floor(Math.random() * (hi - lo + 1)), p = 'cdefgab'[s % 7] + Math.floor(s / 7);
    if (box._p === p) return game(box, o);
    box._p = p; box._done = false;
    box.querySelector('.gq').innerHTML = MU.staff({ n: p + '/1', clef: o.clef || 'g', key: o.key || 'C' });
    box.querySelector('.gmsg').textContent = '이 음의 계이름은 무엇일까요?';
    box.querySelectorAll('[data-act="gans"]').forEach(function (b) { b.classList.remove('ok', 'no') });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var box = b.closest('[data-wid]'), o = box ? WS[+box.dataset.wid] : null, act = b.dataset.act;
    if (act === 'stop') { MU.stop(); return; }
    if (act === 'r1' || act === 'r2' || act === 'rall') { MU.round(Object.assign({}, o, { el: box.querySelector('svg') }), act === 'r1' ? 1 : act === 'r2' ? 2 : 'all'); return; }
    if (act === 'play') { MU.play({ n: o.n, key: o.key, bpm: o.bpm, el: box.querySelector('svg') }); return; }
    if (act === 'names') {
      var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var o2 = Object.assign({}, o, { names: on ? (o.toggle === 'eum' ? 'eum' : 'gye') : false }); box.querySelector('.svgw').innerHTML = MU.staff(o2); return;
    }
    if (act === 'key') {
      var pp = MU.parsePitch(b.dataset.p); MU.playMidi(MU.midi(pp, 'C'), .8);
      var ks = box.querySelector('.ksf'); ks.innerHTML = MU.staff({ n: b.dataset.p + '/1', clef: o.clef || 'g', names: 'gye' }) + '<p class="cap">' + MU.gyeName(pp, 'C') + (pp.acc ? ' 올림' : '') + ' — 음이름 ' + MU.eumName(pp, 'C') + ' (' + MU.EN[pp.l] + (pp.acc ? '♯' : '') + ')</p>'; return;
    }
    if (act === 'gnext') { game(box, o); return; }
    if (act === 'gans') {
      if (!box._p || box._done) return;
      var pp2 = MU.parsePitch(box._p), right = MU.GYE.indexOf(MU.gyeName(pp2, o.key || 'C')), v = +b.dataset.v;
      MU.playMidi(MU.midi(pp2, o.key || 'C'), .7);
      box._n = (box._n || 0) + 1;
      if (v === right) { b.classList.add('ok'); box._ok = (box._ok || 0) + 1; box._done = true; box.querySelector('.gmsg').textContent = '딩동댕! ' + MU.GYE[right] + '예요.'; MU.later(function () { if (box._done) game(box, o) }, 1100); }
      else { b.classList.add('no'); box.querySelector('.gmsg').textContent = '다시 생각해 봐요. 줄인지 칸인지 세어 보세요.'; }
      box.querySelector('.gsc').textContent = '맞힌 수 ' + (box._ok || 0); return;
    }
    if (act === 'tempo') { var it = o.items[+b.dataset.i]; MU.play({ n: o.n, key: o.key, bpm: o.dyn ? (o.bpm || 100) : it[1], vol: o.dyn ? (typeof it[1] === 'string' ? (function (sp) { var a = sp.split('-').map(Number); return function (k, n) { return a[0] + (a[1] - a[0]) * k / Math.max(1, n - 1) } })(it[1]) : it[1]) : 1, el: box.querySelector('svg') }); return; }
    if (act === 'meter') {
      MU.stop(); var m = o.items[+b.dataset.i], beats = m[1], a = MU.ctx(); if (!a) return; var t0 = a.currentTime + .05, bp = 60 / (m[3] || 100), spans = b.parentNode.querySelectorAll('.bt');
      for (var r = 0; r < 2; r++) beats.forEach(function (x, i) { var t = t0 + (r * beats.length + i) * bp; MU.click(t, x === '강'); (function (ii, tt) { MU.later(function () { spans.forEach(function (sp, j) { sp.classList.toggle('on', j === ii) }) }, (tt - a.currentTime) * 1000) })(i, t) });
      MU.later(function () { spans.forEach(function (sp) { sp.classList.remove('on') }) }, (t0 + beats.length * 2 * bp - a.currentTime) * 1000 + 200); return;
    }
    if (act === 'jang') {
      MU.stop(); var ac = MU.ctx(); if (!ac) return; var c = o.cells, sub = 60 / (o.bpm || 90) / (o.per || 3), t1 = ac.currentTime + .08, cs = box.querySelectorAll('.jc');
      for (var r2 = 0; r2 < 2; r2++) c.forEach(function (x, i) { var t = t1 + (r2 * c.length + i) * sub; if (x) MU.janggu(x, t, sub); (function (ii, tt) { MU.later(function () { cs.forEach(function (sp, j) { sp.classList.toggle('on', j === ii) }) }, (tt - ac.currentTime) * 1000) })(i, t) });
      MU.later(function () { cs.forEach(function (sp) { sp.classList.remove('on') }) }, (t1 + c.length * 2 * sub - ac.currentTime) * 1000 + 300); return;
    }
    if (act === 'qa') {
      var qb = b.closest('.mu-q'), q = D.quiz[+qb.dataset.q], vv = +b.dataset.v;
      qb.querySelectorAll('[data-act="qa"]').forEach(function (x) { x.classList.remove('ok', 'no') });
      b.classList.add(vv === q.a ? 'ok' : 'no');
      qb.querySelector('.qmsg').innerHTML = (vv === q.a ? '⭕ 맞았어요! ' : '❌ 다시 생각해 봐요. ') + (vv === q.a && q.e ? q.e : '');
      if (vv === q.a) qb.dataset.ok = '1';
      var all = document.querySelectorAll('#muQuiz .mu-q'), ok = document.querySelectorAll('#muQuiz .mu-q[data-ok]').length;
      $('muScore').textContent = ok + ' / ' + all.length + ' 문제 맞힘';
      return;
    }
    if (act === 'qplay') { var q2 = D.quiz[+b.closest('.mu-q').dataset.q]; MU.play({ n: q2.play.n, key: q2.play.key, bpm: q2.play.bpm, vol: q2.play.vol }); return; }
  });
  /* 처음 게임 문제 */
  function initGames(root) { root.querySelectorAll('.mu-game').forEach(function (g) { game(g, WS[+g.dataset.wid]) }) }

  /* ── 페이지 그리기 ── */
  var learn = D.learn.map(function (c) { return '<article class="mu-sec"><h3>' + c.h + '</h3>' + (c.p ? '<div class="mu-p">' + c.p + '</div>' : '') + widget(c.w) + '</article>' }).join('');
  var act = D.act.map(function (c) { return '<article class="mu-sec"><h3>' + c.h + '</h3>' + (c.p ? '<div class="mu-p">' + c.p + '</div>' : '') + widget(c.w) + '</article>' }).join('');
  function qcard(q, i) {
    return '<div class="mu-q" data-q="' + i + '"><p class="qq"><b>' + (i + 1) + '.</b> ' + q.q + '</p>' + (q.staff ? '<div class="svgw">' + MU.staff(q.staff) + '</div>' : '') +
      (q.play ? '<div class="mu-ctl"><button type="button" class="mu-b go" data-act="qplay">▶ 듣기</button></div>' : '') +
      '<div class="qopts">' + q.o.map(function (o, k) { return '<button type="button" class="mu-b" data-act="qa" data-v="' + k + '">' + '①②③④⑤'[k] + ' ' + o + '</button>' }).join('') + '</div><p class="qmsg" aria-live="polite"></p></div>';
  }
  var quiz = D.quiz.map(qcard).join('');
  var music = D.music.map(function (m) { return '<div class="mu-card"><b>' + m.t + '</b><span class="sub2">' + m.by + '</span><p>' + m.why + '</p><a class="mu-yt" href="' + yt(m.q || (m.t.replace(/[「」]/g, '') + ' ' + m.by)) + '" target="_blank" rel="noopener">🔎 찾아 듣기</a></div>' }).join('');
  $('muLearn').innerHTML = learn; $('muAct').innerHTML = act; $('muQuiz').innerHTML = quiz; $('muMusic').innerHTML = '<div class="mu-cards">' + music + '</div>';
  $('muSum').innerHTML = '<ul>' + D.sum.map(function (s) { return '<li>' + s + '</li>' }).join('') + '</ul>';
  $('muScore').textContent = '0 / ' + D.quiz.length + ' 문제 맞힘';
  initGames(document);

  /* ── 활동지(인쇄) ── */
  function sheet(key) {
    var n = 0, h = '<div class="ws' + (key ? ' ws-key' : '') + '"><div class="ws-top"><b>음악이론 ' + D.no + '. ' + D.title + ' — 활동지' + (key ? ' (정답)' : '') + '</b><span>' + D.area + '</span></div><p class="ws-name">학년 ___ 반 ___ 번 이름: ______________</p>';
    h += '<div class="ws-sum"><b>핵심 정리</b><ul>' + D.sum.map(function (s) { return '<li>' + s + '</li>' }).join('') + '</ul></div>';
    D.sheet.forEach(function (it) {
      n++; h += '<div class="ws-it' + (it.k === 'write' ? ' ws-wr' : '') + '"><p class="ws-q"><b>' + n + '.</b> ' + it.q + '</p>';
      if (it.k === 'names') h += '<div class="svgw">' + MU.staff(Object.assign({}, it, { names: key ? 'gye' : 'blank' })) + '</div>';
      else if (it.k === 'staff') h += '<div class="svgw">' + MU.staff(it) + '</div>';
      else if (it.k === 'choice') h += '<p class="ws-o">' + it.o.map(function (o, k) { return '<span' + (key && k === it.a ? ' class="key"' : '') + '>' + '①②③④⑤'[k] + ' ' + o + '</span>' }).join('') + '</p>';
      else if (it.k === 'match') h += '<div class="ws-match"><div>' + it.l.map(function (x, i) { return '<p>' + x + ' ●</p>' }).join('') + '</div><div>' + it.r.map(function (x) { return '<p>● ' + x + '</p>' }).join('') + '</div></div>';
      else if (it.k === 'draw') h += '<div class="ws-draw">' + MU.staff({ n: it.n || '', clef: it.clef || 'g', minW: 560, time: it.time }) + '</div>';
      else if (it.k === 'write') h += '<div class="ws-lines" style="--wl:' + ((it.lines || 2) * 10) + 'mm">' + new Array((it.lines || 2) + 1).join('<span></span>') + '</div>';
      if (key && it.a != null && it.k !== 'choice') h += '<p class="ws-a">정답: ' + (Array.isArray(it.a) ? it.a.join(', ') : it.a) + '</p>';
      h += '</div>';
    });
    return h + '<p class="ws-foot">만든 사람: 초등교사 홍지희 · 음악이론</p></div>';
  }
  function out(html) { $('muOut').innerHTML = html; setTimeout(function () { window.print() }, 300) }
  $('muPrint').onclick = function () { out(sheet(false)) };
  $('muPrintKey').onclick = function () { out(sheet(true)) };
  $('muPreview').onclick = function () { var v = $('muSheetView'); v.hidden = !v.hidden; if (!v.hidden) v.innerHTML = sheet(false); this.setAttribute('aria-expanded', v.hidden ? 'false' : 'true') };

  /* ── 슬라이드 ── */
  var SL = [], si = 0;
  function buildSlides() {
    SL = ['<div class="sl-title"><span class="sl-area">' + D.area + ' · ' + D.no + '</span><h2>' + D.title + '</h2><p>' + D.goal + '</p></div>'];
    D.learn.concat(D.act).forEach(function (c) { SL.push('<h2>' + c.h + '</h2>' + (c.p ? '<div class="mu-p">' + c.p + '</div>' : '') + widget(c.w)) });
    D.quiz.forEach(function (q, i) { SL.push('<h2>연습 문제 ' + (i + 1) + '</h2><div id="muQuizS">' + qcard(q, i).replace('class="mu-q"', 'class="mu-q sl-q"') + '</div>') });
    SL.push('<h2>추천 음악</h2><div class="mu-cards">' + music + '</div>');
    SL.push('<h2>핵심 정리</h2><ul class="sl-sum">' + D.sum.map(function (s) { return '<li>' + s + '</li>' }).join('') + '</ul>');
  }
  function showSlide(k) {
    si = Math.max(0, Math.min(SL.length - 1, k)); MU.stop();
    $('slBody').innerHTML = SL[si]; $('slNo').textContent = (si + 1) + ' / ' + SL.length; initGames($('slBody'));
    $('slides').style.setProperty('--slp', ((si + 1) / SL.length * 100) + '%'); $('slPrev').disabled = si === 0; $('slNext').disabled = si === SL.length - 1;
  }
  $('muSlides').onclick = function () { buildSlides(); $('slides').hidden = false; document.body.classList.add('sl-on'); showSlide(0); var el = $('slides'); if (el.requestFullscreen) el.requestFullscreen().catch(function () { }) };
  function closeSlides() { $('slides').hidden = true; document.body.classList.remove('sl-on'); MU.stop(); if (document.fullscreenElement) document.exitFullscreen().catch(function () { }) }
  $('slClose').onclick = closeSlides; $('slPrev').onclick = function () { showSlide(si - 1) }; $('slNext').onclick = function () { showSlide(si + 1) };
  document.addEventListener('keydown', function (e) {
    if ($('slides').hidden) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); showSlide(si + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); showSlide(si - 1) }
    else if (e.key === 'Escape') closeSlides();
  });
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && !$('slides').hidden) { } });
  if (location.hash === '#slides') $('muSlides').click();
})();
(function () {
  var h = location.hostname, ok = location.protocol === 'file:' || /github\.io$/.test(h) || /^localhost$/.test(h) || h === '127.0.0.1';
  if (ok) document.querySelectorAll('.tolist').forEach(function (e) { e.classList.add('on') });
})();
// 차례 막대: 지금 보고 있는 부분 표시(2026-10-29)
(function () {
  var as = [].slice.call(document.querySelectorAll('.mu-toc a')); if (!as.length || !window.IntersectionObserver) return;
  var on = function (id) { as.forEach(function (a) { var m = a.getAttribute('href') === '#' + id; a.classList.toggle('on', m); if (m && a.scrollIntoView && a.parentNode.scrollWidth > a.parentNode.clientWidth) a.parentNode.scrollLeft = a.offsetLeft - 20 }) };
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) on(e.target.id) }) }, { rootMargin: '-30% 0px -60% 0px' });
  as.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s) });
})();

/* 입체 그림(three.js r159, 2026-12-16 — 장구, 12-16 저녁 북·꽹과리·징 더함): 그림 key가 M3D에 있으면 화면에서만 평면 SVG 대신 손가락·마우스로 돌려 보는 입체 그림.
   three.min.js(../lib/)는 그 그림이 화면 가까이 왔을 때 한 번만 불러옴. WebGL이 없거나 못 불러오면 평면 그림 그대로. 인쇄는 평면 그림. */
(function () {
  if (!window.IntersectionObserver || !window.WebGLRenderingContext) return;
  var LIB = '../lib/three.min.js', T, loading = null, LIVE = [], seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var M3D = { janggu: janggu, buk: buk, kkwaenggwari: kkwaenggwari, jing: jing };

  function lib(cb) {
    if (window.THREE) return cb();
    if (!loading) {
      loading = [];
      var sc = document.createElement('script'); sc.src = LIB; sc.async = true;
      sc.onload = function () { var q = loading; loading = 'done'; q.forEach(function (f) { f() }) };
      sc.onerror = function () { loading = 'fail' };
      document.head.appendChild(sc);
    }
    if (loading === 'done') cb(); else if (loading !== 'fail') loading.push(cb);
  }
  function mat(c, o) { o = o || {}; o.color = c; if (o.roughness == null) o.roughness = 0.55; o.metalness = 0; return new T.MeshStandardMaterial(o) }

  /* 장구: 왼쪽 북편(궁편)·오른쪽 채편, 잘록한 허리, 두 가죽면을 잇는 조임줄, 열채·궁채 */
  function janggu(g) {
    var red = mat(0xC8453A, { roughness: 0.38, side: T.DoubleSide }), hide = mat(0xFFF6E2, { roughness: 0.85 }),
      hoop = mat(0x2A2140, { roughness: 0.6 }), cord = mat(0x3B6FB6, { roughness: 0.7 });
    var prof = [[1.0, -2.0], [0.97, -1.78], [0.86, -1.45], [0.64, -1.1], [0.42, -0.78], [0.3, -0.5], [0.23, -0.25], [0.21, 0],
      [0.23, 0.25], [0.29, 0.5], [0.4, 0.78], [0.6, 1.1], [0.81, 1.45], [0.91, 1.78], [0.94, 2.0]].map(function (a) { return new T.Vector2(a[0], a[1]) });
    var body = new T.Mesh(new T.LatheGeometry(prof, 40), red); body.rotation.z = -Math.PI / 2; g.add(body);
    var R = [1.3, 1.2], X = [-2.04, 2.04];
    [0, 1].forEach(function (i) {
      var face = new T.Mesh(new T.CylinderGeometry(R[i], R[i], 0.1, 48), hide); face.rotation.z = Math.PI / 2; face.position.x = X[i]; g.add(face);
      var ring = new T.Mesh(new T.TorusGeometry(R[i], 0.06, 8, 48), hoop); ring.rotation.y = Math.PI / 2; ring.position.x = X[i] + (i ? 0.03 : -0.03); g.add(ring);
      var inner = new T.Mesh(new T.TorusGeometry(R[i] * 0.62, 0.018, 6, 40), hoop); inner.rotation.y = Math.PI / 2; inner.position.x = X[i] + (i ? 0.06 : -0.06); g.add(inner);
    });
    var N = 12, path = new T.CurvePath(), pt = function (i, a) { return new T.Vector3(X[i] + (i ? -0.04 : 0.04), Math.cos(a) * R[i] * 0.97, Math.sin(a) * R[i] * 0.97) };
    for (var k = 0; k < N; k++) {
      var a0 = k * 2 * Math.PI / N, a1 = a0 + Math.PI / N, a2 = a0 + 2 * Math.PI / N;
      path.add(new T.LineCurve3(pt(0, a0), pt(1, a1))); path.add(new T.LineCurve3(pt(1, a1), pt(0, a2)));
    }
    g.add(new T.Mesh(new T.TubeGeometry(path, N * 8, 0.026, 5, false), cord));
    var yeol = new T.Mesh(new T.CylinderGeometry(0.035, 0.045, 2.3, 8), mat(0xE7C36C, { roughness: 0.5 }));
    yeol.rotation.set(0, 0.3, Math.PI / 2); yeol.position.set(1.0, -1.42, 1.45); g.add(yeol);
    var gung = new T.Group(), wood = mat(0xB5763A, { roughness: 0.6 });
    var hd = new T.Mesh(new T.CylinderGeometry(0.045, 0.05, 2.0, 8), wood); hd.rotation.z = Math.PI / 2; gung.add(hd);
    var ball = new T.Mesh(new T.SphereGeometry(0.2, 18, 12), wood); ball.position.x = -1.05; gung.add(ball);
    gung.rotation.y = -0.35; gung.position.set(-0.9, -1.28, 1.45); g.add(gung);
    return { labels: [['북편', -2.3, 1.55, 0], ['채편', 2.25, 1.45, 0]], floor: -1.48 };
  }

  /* 북(소리북·풍물북): 둥근 나무 통, 양쪽 가죽과 둘레의 징(못), 북채 */
  function buk(g) {
    var red = mat(0xC8453A, { roughness: 0.4 }), hide = mat(0xF3C9A1, { roughness: 0.85 }), rim = mat(0xB5763A, { roughness: 0.7 }),
      nail = mat(0x2A2140, { roughness: 0.4 }), gold = mat(0xE7C36C, { roughness: 0.45 }), wood = mat(0xB5763A, { roughness: 0.6 });
    var prof = [[1.36, -1.2], [1.47, -0.84], [1.55, -0.42], [1.57, 0], [1.55, 0.42], [1.47, 0.84], [1.36, 1.2]].map(function (a) { return new T.Vector2(a[0], a[1]) });
    var body = new T.Mesh(new T.LatheGeometry(prof, 48), red); body.rotation.z = -Math.PI / 2; g.add(body);
    [-1, 1].forEach(function (s) {
      var face = new T.Mesh(new T.CylinderGeometry(1.33, 1.33, 0.06, 48), hide); face.rotation.z = Math.PI / 2; face.position.x = s * 1.2; g.add(face);
      var ring = new T.Mesh(new T.TorusGeometry(1.33, 0.05, 8, 48), rim); ring.rotation.y = Math.PI / 2; ring.position.x = s * 1.21; g.add(ring);
      for (var k = 0; k < 20; k++) {
        var a = k * 2 * Math.PI / 20, n = new T.Mesh(new T.SphereGeometry(0.055, 8, 6), nail);
        n.position.set(s * 1.16, Math.cos(a) * 1.44, Math.sin(a) * 1.44); g.add(n);
      }
    });
    var band = new T.Mesh(new T.TorusGeometry(1.555, 0.04, 8, 56), gold); band.rotation.y = Math.PI / 2; band.position.x = 0.5; g.add(band);
    var chae = new T.Mesh(new T.CylinderGeometry(0.06, 0.08, 2.4, 10), wood);
    chae.rotation.set(0.15, 0, -0.95); chae.position.set(1.25, -1.0, 1.75); g.add(chae);
    g.scale.setScalar(0.86);
    return { labels: [['가죽', 1.45, 1.75, 0], ['북채', -0.2, -1.75, 1.9]], floor: -1.38 };
  }

  /* 쇠붙이 악기 모양: 앞은 판판하고 둘레(전)가 뒤로 꺾인 놋쇠 접시 — 꽹과리·징이 함께 씀. 평면 그림처럼 안쪽 테두리와 흰 반짝임을 그림 */
  function gong(R, d, c1, c2) {
    var g = new T.Group(), V = function (a) { return new T.Vector2(a[0], a[1]) };
    var face = mat(c1, { roughness: 0.35, metalness: 0.25, side: T.DoubleSide }), rim = mat(c2, { roughness: 0.4, metalness: 0.25, side: T.DoubleSide });
    var f = new T.Mesh(new T.LatheGeometry([[0, 0.004], [R * 0.5, 0.006], [R * 0.9, 0]].map(V), 64), face),
      e = new T.Mesh(new T.LatheGeometry([[R * 0.9, 0], [R, -0.05], [R * 1.01, -d * 0.6], [R, -d], [R * 0.93, -d * 1.02]].map(V), 64), rim);
    f.rotation.x = e.rotation.x = Math.PI / 2; g.add(f); g.add(e);
    var groove = new T.Mesh(new T.TorusGeometry(R * 0.82, 0.025, 6, 64), rim); groove.position.z = 0.02; g.add(groove);
    var shine = new T.Mesh(new T.TorusGeometry(R * 0.6, 0.035, 6, 24, Math.PI / 3.2), new T.MeshBasicMaterial({ color: 0xFFFDF4 }));
    shine.rotation.z = Math.PI * 0.55; shine.position.z = 0.03; g.add(shine);
    return g;
  }
  function cordLoop(y, w, h, c) {
    var cv = new T.CubicBezierCurve3(new T.Vector3(-w, y, -0.05), new T.Vector3(-w * 0.9, y + h, -0.05), new T.Vector3(w * 0.9, y + h, -0.05), new T.Vector3(w, y, -0.05));
    return new T.Mesh(new T.TubeGeometry(cv, 30, 0.04, 6, false), c);
  }

  /* 꽹과리: 손바닥만 한 놋쇠 꽹과리, 손잡이 끈, 나무 채 */
  function kkwaenggwari(g) {
    var red = mat(0xC8453A, { roughness: 0.7 }), wood = mat(0xB5763A, { roughness: 0.6 });
    g.add(gong(1.25, 0.32, 0xE8C365, 0xC08A2E));
    g.add(cordLoop(1.05, 0.35, 0.95, red));
    var chae = new T.Group(), st = new T.Mesh(new T.CylinderGeometry(0.035, 0.045, 2.2, 8), wood); chae.add(st);
    var head = new T.Mesh(new T.SphereGeometry(0.16, 16, 12), wood); head.position.y = -1.12; chae.add(head);
    chae.rotation.set(0, 0, 0.62); chae.position.set(1.55, -0.45, 0.55); g.add(chae);
    return { labels: [['손잡이 끈', 0, 2.15, 0], ['채', 2.35, 0.55, 0.55]], floor: -1.6 };
  }

  /* 징: 꽹과리보다 훨씬 큰 놋쇠 징, 끈, 끝을 천으로 감은 뭉툭한 채 */
  function jing(g) {
    var red = mat(0xC8453A, { roughness: 0.75 }), wood = mat(0xB5763A, { roughness: 0.6 });
    g.add(gong(1.45, 0.38, 0xE6BE5E, 0xB98431));
    g.add(cordLoop(1.22, 0.4, 0.62, red));
    var chae = new T.Group(), st = new T.Mesh(new T.CylinderGeometry(0.045, 0.055, 2.0, 8), wood); chae.add(st);
    var head = new T.Mesh(new T.SphereGeometry(0.32, 20, 14), red); head.scale.set(1, 0.85, 1); head.position.y = -1.08; chae.add(head);
    chae.rotation.set(0, 0, -0.5); chae.position.set(-1.65, -0.45, 0.8); g.add(chae);
    return { labels: [['끈', 0, 1.95, 0], ['징채', -2.7, -1.0, 0.8]], floor: -1.75 };
  }

  function shadow(y) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(42,33,64,.42)'); gr.addColorStop(1, 'rgba(42,33,64,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    var m = new T.Mesh(new T.PlaneGeometry(6.4, 3.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; return m;
  }

  function mount(box) {
    var k = box.getAttribute('data-k'), cv = document.createElement('canvas'), r;
    try { r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' }) } catch (e) { return }
    if (!r.getContext()) return;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    var sc = new T.Scene(), cam = new T.PerspectiveCamera(28, 4 / 3, 0.1, 50), g = new T.Group();
    sc.add(new T.HemisphereLight(0xFFFFFF, 0xCDB8F0, 2.3));
    var sun = new T.DirectionalLight(0xFFFFFF, 2.5); sun.position.set(-3, 5, 4); sc.add(sun);
    var back = new T.DirectionalLight(0xFFE9C4, 0.8); back.position.set(4, 2, -3); sc.add(back);
    var info = M3D[k](g); sc.add(g); sc.add(shadow(info.floor));
    cam.position.set(1.5, 2.9, 10.6); cam.lookAt(0, -0.3, 0);
    var tags = info.labels.map(function (l) { var s = document.createElement('span'); s.className = 'p3-tag'; s.textContent = l[0]; box.appendChild(s); return { el: s, p: new T.Vector3(l[1], l[2], l[3]) } });
    var hint = document.createElement('span'); hint.className = 'p3-hint'; hint.textContent = '↔ 끌어서 돌려 보기'; box.appendChild(hint);
    box.insertBefore(cv, box.firstChild); box.classList.add('is3d');
    var st = { box: box, r: r, sc: sc, cam: cam, g: g, tags: tags, on: false, spin: !calm, ry: -0.35, rx: 0.08, w: 0, h: 0, last: 0, dirty: true };
    g.rotation.set(st.rx, st.ry, 0);
    var drag = null;
    cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, ry: st.ry, rx: st.rx, id: e.pointerId, moved: false } });
    cv.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      if (!drag.moved) { drag.moved = true; try { cv.setPointerCapture(e.pointerId) } catch (er) {} st.spin = false; hint.style.opacity = 0; box.classList.add('grab') }
      st.ry = drag.ry + dx * 0.012; st.rx = Math.max(-0.45, Math.min(0.6, drag.rx + dy * 0.008)); st.dirty = true; kick(st);
    });
    var up = function () { drag = null; box.classList.remove('grab') };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    LIVE.push(st); vis.observe(box); kick(st);
  }

  function size(st) {
    var w = st.box.clientWidth, h = st.box.querySelector('canvas').clientHeight;
    if (w && h && (w !== st.w || h !== st.h)) { st.w = w; st.h = h; st.r.setSize(w, h, false); st.cam.aspect = w / h; st.cam.fov = w / h < 1.25 ? 36 : 28; st.cam.updateProjectionMatrix(); st.dirty = true }
  }
  function draw(st, now) {
    size(st);
    if (st.spin) { st.ry += Math.min(now - (st.last || now), 50) * 0.00035; st.dirty = true }
    st.last = now;
    if (!st.dirty) return;
    st.g.rotation.set(st.rx, st.ry, 0); st.r.render(st.sc, st.cam); st.dirty = false;
    st.g.updateMatrixWorld();
    st.tags.forEach(function (t) {
      var v = t.p.clone().applyMatrix4(st.g.matrixWorld).project(st.cam);
      t.el.style.left = ((v.x + 1) / 2 * 100).toFixed(1) + '%'; t.el.style.top = ((1 - v.y) / 2 * 100).toFixed(1) + '%';
    });
  }
  var raf = 0;
  function kick() { if (!raf) raf = requestAnimationFrame(loop) }
  function loop(now) {
    raf = 0; var more = false;
    LIVE = LIVE.filter(function (st) {
      if (!document.body.contains(st.box)) { st.r.dispose(); st.r.forceContextLoss && st.r.forceContextLoss(); return false }
      if (st.on && !document.hidden) { draw(st, now); if (st.spin) more = true }
      return true;
    });
    if (more) kick();
  }
  var vis = new IntersectionObserver(function (es) {
    es.forEach(function (e) { LIVE.forEach(function (st) { if (st.box === e.target) { st.on = e.isIntersecting; st.last = 0; st.dirty = true } }) });
    kick();
  });
  var near = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { near.unobserve(e.target); lib(function () { T = window.THREE; mount(e.target) }) } });
  }, { rootMargin: '300px 0px' });
  function scan() {
    [].forEach.call(document.querySelectorAll('.mu-pic[data-k]'), function (b) {
      if (!M3D[b.getAttribute('data-k')] || b.classList.contains('is3d') || (seen ? seen.has(b) : b._p3)) return;
      if (seen) seen.add(b); else b._p3 = 1; near.observe(b);
    });
  }
  scan();
  if (window.MutationObserver) new MutationObserver(function () { scan() }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', function () { LIVE.forEach(function (st) { st.last = 0; st.dirty = true }); kick() });
  window.addEventListener('resize', kick);
})();
