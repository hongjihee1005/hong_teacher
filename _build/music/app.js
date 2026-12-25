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
        return '<div class="mu-card' + (it.p ? ' haspic' : '') + '"' + (it.c ? ' style="--cc:' + it.c + '"' : '') + '>' + (it.p ? pic(it.p, it.t) : '') + '<b>' + it.t + '</b>' + (it.sub ? '<span class="sub2">' + it.sub + '</span>' : '') + '<p>' + it.d + '</p>' + (it.snd ? '<button type="button" class="mu-snd" data-snd="' + it.snd + '">▶ 진짜 소리</button>' : '') + (it.pq ? '<a class="mu-yt mu-ph" href="' + gim(it.pq) + '" target="_blank" rel="noopener">📷 사진 찾기</a>' : '') + (it.q ? '<a class="mu-yt" href="' + yt(it.q) + '" target="_blank" rel="noopener">🔎 소리 찾아 듣기</a>' : '') + '</div>';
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

/* 입체 그림(three.js r159, 2026-12-16 — 장구, 12-16 저녁 북·꽹과리·징, 밤에 국악기 나머지 9개 더함): 그림 key가 M3D에 있으면 화면에서만 평면 SVG 대신 손가락·마우스로 돌려 보는 입체 그림.
   three.min.js(../lib/)는 그 그림이 화면 가까이 왔을 때 한 번만 불러옴. WebGL이 없거나 못 불러오면 평면 그림 그대로. 인쇄는 평면 그림. */
(function () {
  if (!window.IntersectionObserver || !window.WebGLRenderingContext) return;
  var LIB = '../lib/three.min.js', T, loading = null, LIVE = [], seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var M3D = { janggu: janggu, buk: buk, kkwaenggwari: kkwaenggwari, jing: jing, gayageum: gayageum, geomungo: geomungo, haegeum: haegeum, ajaeng: ajaeng,
    daegeum: daegeum, sogeum: sogeum, danso: danso, piri: piri, taepyeongso: taepyeongso, orch: orch,
    violin: violin, viola: viola, cello: cello, contrabass: contrabass, harp: harp, flute: wflute, oboe: oboe, clarinet: clarinet, bassoon: bassoon,
    trumpet: trumpet, horn: horn, trombone: trombone, tuba: tuba, timpani: timpani, percussion: percussion, xylophone: xylophone, piano: piano,
    sorikkun: sorikkun, aniri: aniri, ballim: ballim, gosu: gosu, chuimsae: chuimsae, aria: aria, choir: choir, unison: unison, smallgroup: smallgroup, round: round,
    chamber: chamber, concerto: concerto, orchestra: orchestra, windband: windband,
    arrange: arrange, automaton: automaton, ball: ballS, ballerino: ballerino, broadway: broadway, choreo: choreo, colorscreen: colorscreen, comedy: comedy, conductor: conductor, corps: corps,
    costume: costume, crescendo: crescendo, curtaincall: curtaincall, dancemove: dancemove, dualrole: dualrole, duet: duet, ensemble: ensemble, exhibition: exhibition, fan: fanS, filmmusical: filmmusical,
    folkdance: folkdance, fouette: fouette, habanera: habanera, hansam: hansam, jajin: jajin, jinyang: jinyang, leitmotif: leitmotif, madang: madang, march: march, mask: maskS,
    matador: matador, midnight: midnight, mime: mime, musical: musical, narrator: narrator, number: numberS, orphanage: orphanage, overture: overture, pansori: pansori, pasdedeux: pasdedeux,
    pointe: pointe, prologue: prologue, promenade: promenade, pungmul: pungmul, puppet: puppet, sangsoe: sangsoe, seated: seated, set: setS, solfa: solfa, solo: solo,
    standing: standing, suite: suite, theatermusic: theatermusic, themesong: themesong, tonepoem: tonepoem, tornado: tornado, triumph: triumph, waltz: waltz, wanchang: wanchang, westend: westend,
    woodwinds: woodwinds };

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

  /* ── 국악기 나머지(12-16 밤): 가야금·거문고·아쟁(누워 있는 줄 악기), 해금, 대금·소금·단소·피리·태평소 ── */
  function rod(a, b, r, m, r2) {
    var d = new T.Vector3().subVectors(b, a), L = d.length(), c = new T.Mesh(new T.CylinderGeometry(r2 == null ? r : r2, r, L, 8), m);
    c.position.copy(a).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return c;
  }
  function pin(t, o, x, y, z) { o.updateWorldMatrix(true, false); var v = o.localToWorld(new T.Vector3(x, y, z)); return [t, v.x, v.y, v.z] }
  var SILK = 0xFFF6E2, BAMBOO = 0xE7C36C, NODE = 0xB98431, INK = 0x2A2140;

  /* 누워 있는 줄 악기의 몸통: 윗면이 볼록한 긴 나무 통, 양 끝, 줄, 줄을 받치는 기러기발(안족), 왼쪽 끝에 늘어진 부들 */
  function zither(o) {
    var w = new T.Group(), L = o.L, W = o.W, H = o.H, sh = new T.Shape();
    sh.moveTo(-W / 2, 0); sh.lineTo(W / 2, 0); sh.lineTo(W / 2, H * 0.6); sh.quadraticCurveTo(0, H * 1.25, -W / 2, H * 0.6); sh.lineTo(-W / 2, 0);
    var geo = new T.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false, curveSegments: 16 }); geo.translate(0, 0, -L / 2);
    var body = new T.Mesh(geo, mat(o.body, { roughness: 0.6 })); body.rotation.y = Math.PI / 2; w.add(body);
    var surf = function (z) { var t = (1 - 2 * Math.min(Math.abs(z), W / 2) / W) / 2; return 0.6 * H * ((1 - t) * (1 - t) + t * t) + 2.5 * H * t * (1 - t) };
    var end = mat(o.end, { roughness: 0.55 }), sY = surf(0) + o.lift, x0 = -L / 2 + 0.32, x1 = L / 2 - 0.42;
    var cap = new T.Mesh(new T.BoxGeometry(0.3, H * 1.2, W * 1.03), end); cap.position.set(L / 2 - 0.15, H * 0.6, 0); w.add(cap);
    var cap2 = new T.Mesh(new T.BoxGeometry(0.2, H * 1.1, W * 1.03), end); cap2.position.set(-L / 2 + 0.1, H * 0.55, 0); w.add(cap2);
    [x0, x1].forEach(function (x) { var b = new T.Mesh(new T.BoxGeometry(0.06, sY - H * 0.5, W * 0.92), end); b.position.set(x, (sY + H * 0.5) / 2, 0); w.add(b) });
    var silk = mat(SILK, { roughness: 0.5 }), foot = mat(0xF3E6C8, { roughness: 0.5 }), Z = [];
    for (var i = 0; i < o.n; i++) {
      var z = -o.sw / 2 + i * o.sw / (o.n - 1); Z.push(z);
      w.add(rod(new T.Vector3(x0, sY, z), new T.Vector3(x1, sY, z), o.sr, silk));
      w.add(rod(new T.Vector3(x0, sY, z), new T.Vector3(-L / 2 - 0.45, -0.3, z * 0.75), 0.016, silk));
      var bx = o.br && o.br(i);
      if (bx != null) { var hb = sY - surf(z) + 0.01, c = new T.Mesh(new T.ConeGeometry(0.06, hb, 4), foot); c.position.set(bx, surf(z) + hb / 2 - 0.005, z); c.rotation.y = Math.PI / 4; w.add(c) }
    }
    return { w: w, sY: sY, Z: Z, surf: surf };
  }
  function lay(g, z, tilt, slant) { var m = new T.Group(); z.w.rotation.x = tilt; m.add(z.w); m.rotation.z = slant; m.scale.setScalar(1.28); m.position.y = -0.2; g.add(m); return m }

  /* 가야금: 오동나무 통, 열두 줄, 줄마다 기러기발(안족)이 비스듬히 줄지어 섬 */
  function gayageum(g) {
    var z = zither({ L: 4.8, W: 1.0, H: 0.22, n: 12, sw: 0.78, sr: 0.011, lift: 0.13, body: 0xB98146, end: 0x6E4320, br: function (i) { return -1.0 + i * 0.19 } });
    lay(g, z, 0.85, 0.14);
    return { labels: [pin('안족', z.w, -0.6, z.sY + 0.12, -0.75), pin('줄 12개', z.w, 1.2, z.sY, 0.75)], floor: -1.25 };
  }
  /* 거문고: 짙은 몸통, 여섯 줄, 가운데 줄들 밑의 괘, 대나무 술대 */
  function geomungo(g) {
    var z = zither({ L: 4.8, W: 0.95, H: 0.24, n: 6, sw: 0.66, sr: 0.016, lift: 0.17, body: 0x8A5428, end: 0x4E2E14, br: function (i) { return i === 0 || i > 3 ? -1.45 - i * 0.04 : null } });
    var gwae = mat(0xE7C36C, { roughness: 0.55 }), zA = z.Z[1] - 0.06, zB = z.Z[3] + 0.06;
    for (var k = 0; k < 11; k++) {
      var x = -0.95 + k * 0.27 - k * k * 0.006, h = z.sY - z.surf(0) - 0.012 - k * 0.004, b = new T.Mesh(new T.BoxGeometry(0.06, h, zB - zA), gwae);
      b.position.set(x, z.surf(0) + h / 2, (zA + zB) / 2); z.w.add(b);
    }
    var dm = new T.Mesh(new T.BoxGeometry(0.5, 0.02, 0.7), mat(0x3A2412, { roughness: 0.8 })); dm.position.set(1.75, z.surf(0) + 0.005, 0); z.w.add(dm);
    z.w.add(rod(new T.Vector3(0.9, z.sY + 0.5, 0.85), new T.Vector3(2.5, z.sY + 0.22, 0.25), 0.04, mat(0xE7C36C, { roughness: 0.5 }), 0.025));
    lay(g, z, 0.85, 0.14);
    return { labels: [pin('괘', z.w, 0.1, z.sY + 0.12, -0.75), pin('술대', z.w, 2.75, z.sY + 0.25, 0.25)], floor: -1.25 };
  }
  /* 아쟁: 굵은 줄, 기러기발, 줄을 문지르는 개나리 활대 */
  function ajaeng(g) {
    var z = zither({ L: 4.6, W: 1.0, H: 0.26, n: 7, sw: 0.74, sr: 0.02, lift: 0.16, body: 0x7A4A22, end: 0x4E2E14, br: function (i) { return -0.6 + i * 0.16 } });
    var bow = mat(0xE7C36C, { roughness: 0.65 }), a = new T.Vector3(0.85, z.sY + 0.04, 1.05), b = new T.Vector3(1.65, z.sY + 0.04, -1.15);
    z.w.add(rod(a, b, 0.04, bow));
    [0.25, 0.55, 0.8].forEach(function (t) { var n = new T.Mesh(new T.TorusGeometry(0.045, 0.012, 6, 12), mat(NODE)); n.position.lerpVectors(a, b, t); n.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3().subVectors(b, a).normalize()); z.w.add(n) });
    lay(g, z, 0.85, 0.14);
    return { labels: [pin('안족', z.w, -0.6, z.sY + 0.12, -0.8), pin('활대', z.w, 1.95, z.sY + 0.1, -1.2)], floor: -1.25 };
  }

  /* 해금: 세로로 선 대(입죽), 아래 둥근 울림통, 두 줄, 두 줄 사이에 낀 활대, 줄을 감는 주아, 줄을 대에 묶는 산성 */
  function haegeum(g) {
    var dark = mat(0x6E4320, { roughness: 0.6 }), wood = mat(0xB5763A, { roughness: 0.6 }), silk = mat(SILK, { roughness: 0.5 });
    var tong = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.5, 40), dark); tong.rotation.x = Math.PI / 2; tong.position.set(0, -1.0, 0); g.add(tong);
    var face = new T.Mesh(new T.CylinderGeometry(0.43, 0.43, 0.02, 40), mat(0xF3C9A1, { roughness: 0.8 })); face.rotation.x = Math.PI / 2; face.position.set(0, -1.0, 0.255); g.add(face);
    g.add(rod(new T.Vector3(0, -0.52, -0.02), new T.Vector3(0, 2.0, -0.02), 0.055, dark, 0.045));
    [1.68, 1.4].forEach(function (y) { g.add(rod(new T.Vector3(-0.1, y, -0.02), new T.Vector3(0.48, y, -0.02), 0.04, wood, 0.05)); var k = new T.Mesh(new T.SphereGeometry(0.07, 12, 8), wood); k.position.set(0.5, y, -0.02); g.add(k) });
    var br = new T.Mesh(new T.BoxGeometry(0.16, 0.08, 0.26), mat(0xF3E6C8)); br.position.set(0, -0.86, 0.38); g.add(br);
    [[0.32, 1.68], [0.48, 1.4]].forEach(function (s) {
      g.add(rod(new T.Vector3(0, -1.5, 0.27), new T.Vector3(0, -0.82, s[0]), 0.016, silk));
      g.add(rod(new T.Vector3(0, -0.82, s[0]), new T.Vector3(0, s[1], 0.04), 0.016, silk));
    });
    var san = new T.Mesh(new T.TorusGeometry(0.13, 0.03, 8, 20), mat(0xC8453A, { roughness: 0.7 })); san.rotation.x = Math.PI / 2; san.position.set(0, 0.95, 0.08); g.add(san);
    var hz = 0.4, hy = -0.36;
    g.add(rod(new T.Vector3(-1.85, hy, hz), new T.Vector3(1.85, hy, hz), 0.02, silk));
    var cv = new T.QuadraticBezierCurve3(new T.Vector3(-1.92, hy + 0.02, hz), new T.Vector3(0, hy + 0.32, hz + 0.32), new T.Vector3(1.92, hy + 0.02, hz));
    g.add(new T.Mesh(new T.TubeGeometry(cv, 40, 0.04, 6, false), wood));
    return { labels: [['울림통', 0.95, -1.25, 0.1], ['활대', -2.15, -0.15, 0.4]], floor: -1.55 };
  }

  /* 대나무 관(세로로 세운 모양): 마디, 구멍(손가락 구멍·취구), 열린 끝 */
  function pipe(o) {
    var p = new T.Group(), L = o.L, r = o.r, ink = mat(INK, { roughness: 0.8 });
    var tube = new T.Mesh(new T.CylinderGeometry(r, r * (o.taper || 1), L, 28), mat(o.c || BAMBOO, { roughness: 0.45 })); p.add(tube);
    var endD = new T.Mesh(new T.CircleGeometry(r * 0.62, 20), ink); endD.rotation.x = Math.PI / 2; endD.position.y = -L / 2 - 0.002; p.add(endD);
    (o.nodes || []).forEach(function (y) { var n = new T.Mesh(new T.TorusGeometry(r * 1.01, r * 0.11, 6, 28), mat(NODE, { roughness: 0.5 })); n.rotation.x = Math.PI / 2; n.position.y = y; p.add(n) });
    (o.holes || []).forEach(function (h) {
      var d = new T.Vector3(Math.sin(h.a), 0, Math.cos(h.a)), m = new T.Mesh(new T.CylinderGeometry(h.s, h.s, 0.03, 16), h.c ? mat(h.c, { roughness: 0.7 }) : ink);
      m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); m.position.copy(d).multiplyScalar(r * 0.99); m.position.y = h.y; if (h.e) m.scale.set(1, 1, h.e); p.add(m);
      if (h.ring) { var rg = new T.Mesh(new T.TorusGeometry(h.s * 1.15, 0.012, 6, 18), ink); rg.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d); rg.position.copy(m.position).addScaledVector(d, 0.01); p.add(rg) }
    });
    return p;
  }
  /* 가로로 부는 관: 세로 관을 눕혀 구멍이 위·앞을 보게 함 */
  function flute(g, o, slant) {
    var a = -0.85, H = [{ y: o.chwi, a: a, s: o.r * 0.42, e: 1.35 }];
    if (o.cheong != null) H.push({ y: o.cheong, a: a, s: o.r * 0.55, c: 0xFFF6E2, ring: 1 });
    o.fing.forEach(function (y) { H.push({ y: y, a: a, s: o.r * 0.33 }) });
    var p = pipe({ L: o.L, r: o.r, nodes: o.nodes, holes: H }), m = new T.Group();
    p.rotation.z = -Math.PI / 2; m.add(p); m.rotation.z = slant; m.scale.setScalar(o.k || 1.3); m.position.y = -0.1; g.add(m); return p;
  }

  /* 대금: 가로로 긴 대나무 관, 취구, 갈대 막(청)을 붙인 청공, 손가락 구멍 여섯 */
  function daegeum(g) {
    var o = { L: 4.7, r: 0.19, chwi: -1.85, cheong: -1.2, fing: [-0.1, 0.25, 0.6, 0.95, 1.3, 1.65], nodes: [-1.55, -0.45, 0.78, 1.95] };
    var p = flute(g, o, 0.16);
    return { labels: [pin('취구', p, -0.5, -1.95, 0.3), pin('청공', p, 0.45, -1.2, 0.3)], floor: -1.1 };
  }
  /* 소금: 대금보다 짧고 가는 가로 관 */
  function sogeum(g) {
    var o = { L: 3.0, r: 0.13, k: 1.45, chwi: -1.1, fing: [-0.2, 0.08, 0.36, 0.64, 0.92, 1.2], nodes: [-0.75, 0.5] };
    var p = flute(g, o, 0.16);
    return { labels: [pin('취구', p, -0.42, -1.15, 0.2), pin('손가락 구멍', p, 0.42, 0.5, 0.25)], floor: -1.0 };
  }
  /* 단소: 세로로 짧은 대나무 관, 위 끝을 비스듬히 깎은 취구 */
  function danso(g) {
    var L = 2.9, r = 0.14, p = pipe({ L: L, r: r, nodes: [-1.0, 0.95], holes: [-0.75, -0.35, 0.05, 0.45].map(function (y) { return { y: y, a: 0.15, s: 0.05 } }).concat([{ y: 0.72, a: Math.PI, s: 0.045 }]) });
    var top = p.children[0].geometry, pos = top.attributes.position;
    for (var i = 0; i < pos.count; i++) if (pos.getY(i) > L / 2 - 0.001) { var zz = pos.getZ(i) / r; pos.setY(i, L / 2 - 0.22 * (1 + zz) / 2); }
    pos.needsUpdate = true; top.computeVertexNormals();
    var mouth = new T.Mesh(new T.CircleGeometry(r * 0.66, 24), mat(INK, { roughness: 0.8 })); mouth.scale.set(1, 1.05, 1);
    mouth.rotation.x = -Math.PI / 2 + Math.atan(0.11 / r); mouth.position.y = L / 2 - 0.11 + 0.004; p.add(mouth);
    var notch = new T.Mesh(new T.BoxGeometry(0.07, 0.07, 0.03), mat(INK)); notch.position.set(0, L / 2 - 0.25, r * 0.97); p.add(notch);
    p.rotation.z = 0.06; p.scale.setScalar(1.15); p.position.y = -0.15; g.add(p);
    return { labels: [pin('취구', p, 0.5, L / 2 - 0.05, 0), pin('손가락 구멍', p, 0.95, -0.35, 0)], floor: -1.85 };
  }
  /* 피리: 짧은 대나무 관에 갈대로 만든 굵은 겹서를 꽂음 */
  function piri(g) {
    var L = 2.0, r = 0.12, H = [-0.75, -0.55, -0.3, -0.1, 0.12, 0.32, 0.52].map(function (y) { return { y: y, a: 0.15, s: 0.042 } }).concat([{ y: 0.7, a: Math.PI, s: 0.04 }]);
    var p = pipe({ L: L, r: r, nodes: [-0.42, 0.22], holes: H });
    var band = new T.Mesh(new T.CylinderGeometry(0.095, 0.1, 0.14, 20), mat(0xC8453A, { roughness: 0.6 })); band.position.y = L / 2 + 0.07; p.add(band);
    var ring = new T.Mesh(new T.CylinderGeometry(0.075, 0.09, 0.06, 20), mat(INK)); ring.position.y = L / 2 + 0.17; p.add(ring);
    var reed = new T.Mesh(new T.CylinderGeometry(0.26, 0.08, 0.72, 24), mat(0xB5763A, { roughness: 0.55 })); reed.scale.z = 0.3; reed.position.y = L / 2 + 0.56; p.add(reed);
    p.scale.setScalar(1.25); p.position.y = -0.6; p.rotation.z = 0.05; g.add(p);
    return { labels: [pin('겹서', p, 0.85, L / 2 + 0.62, 0), pin('대나무 관', p, 0.85, -0.45, 0)], floor: -1.95 };
  }
  /* 태평소: 나무 관 위에 작은 서, 아래에 쇠로 만든 나팔(동팔랑) */
  function taepyeongso(g) {
    var p = new T.Group(), V = function (a) { return new T.Vector2(a[0], a[1]) }, gold = mat(0xE0A83C, { roughness: 0.32, metalness: 0.35, side: T.DoubleSide });
    var rr = function (y) { return 0.075 + (1.25 - y) / 1.8 * 0.085 };
    p.add(new T.Mesh(new T.LatheGeometry([[0.06, 1.25], [0.075, 1.25], [rr(-0.55), -0.55], [0.05, -0.55]].map(function (a) { return V(a) }), 28), mat(0x7A4A22, { roughness: 0.55 })));
    p.add(new T.Mesh(new T.LatheGeometry([[0.14, -0.48], [0.17, -0.7], [0.26, -0.98], [0.45, -1.28], [0.78, -1.5], [1.0, -1.58]].map(V), 48), gold));
    var lip = new T.Mesh(new T.TorusGeometry(1.0, 0.025, 6, 48), gold); lip.rotation.x = Math.PI / 2; lip.position.y = -1.58; p.add(lip);
    p.add(rod(new T.Vector3(0, 1.22, 0), new T.Vector3(0, 1.62, 0), 0.06, gold, 0.045));
    var disc = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.03, 28), gold); disc.position.y = 1.55; p.add(disc);
    var seo = new T.Mesh(new T.CylinderGeometry(0.06, 0.035, 0.3, 12), mat(0xEAD9A8, { roughness: 0.6 })); seo.scale.z = 0.45; seo.position.y = 1.76; p.add(seo);
    var ink = mat(INK), rim = mat(0xE7C36C, { roughness: 0.4 });
    [1.0, 0.78, 0.56, 0.34, 0.12, -0.1, -0.32].forEach(function (y) {
      var d = new T.Vector3(0.15, 0, 0.99).normalize(), R = rr(y), h = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.02, 12), ink);
      h.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); h.position.copy(d).multiplyScalar(R); h.position.y = y; p.add(h);
      var t = new T.Mesh(new T.TorusGeometry(0.042, 0.013, 6, 16), rim); t.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d); t.position.copy(d).multiplyScalar(R + 0.005); t.position.y = y; p.add(t);
    });
    p.rotation.z = 0.2; p.position.set(0.15, 0.05, 0); g.add(p);
    return { labels: [pin('서', p, 0.35, 1.8, 0), pin('동팔랑', p, 1.35, -1.25, 0)], floor: -1.6 };
  }


  /* ── 서양 악기 17개(음악이론 19, 12-17 새벽): 현악기·목관·금관·타악기·건반 ── */
  var METAL = 0xD8DCE4, BRASS = 0xE2B44A, EBONY = 0x1E1A22, VARN = 0xB4622A;
  function gloss(c) { return mat(c, { roughness: 0.26, metalness: 0.55, side: T.DoubleSide }) }
  function bell(r0, r1, L, m, seg) { /* 나팔 모양: y=0(좁은 쪽)에서 y=L(넓은 쪽)으로 벌어짐 */
    var P = []; for (var i = 0; i <= 12; i++) { var t = i / 12; P.push(new T.Vector2(r0 + (r1 - r0) * Math.pow(t, 3.2), L * t)) }
    var b = new T.Mesh(new T.LatheGeometry(P, seg || 36), m), lip = new T.Mesh(new T.TorusGeometry(r1, Math.max(0.018, r1 * 0.035), 6, seg || 36), m);
    lip.rotation.x = Math.PI / 2; lip.position.y = L; var o = new T.Group(); o.add(b); o.add(lip); return o;
  }
  function aim(o, a, b) { var d = new T.Vector3().subVectors(b, a); o.position.copy(a); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return o }
  function pipeTo(pts, r, m) { var c = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0) })); return new T.Mesh(new T.TubeGeometry(c, Math.max(24, pts.length * 12), r, 10, false), m) }

  /* 바이올린 무리 몸통: 허리가 잘록한 울림통, f구멍, 지판, 줄받침, 줄걸이, 줄 4개, 줄감개집과 소용돌이 */
  function bowed(o) {
    var L = o.L, w = new T.Group(), wood = mat(o.c || VARN, { roughness: 0.32 }), ink = mat(EBONY, { roughness: 0.45 }), pale = mat(0xF0E0BE, { roughness: 0.6 });
    var R = [[-0.5, 0], [-0.47, 0.18], [-0.38, 0.29], [-0.24, 0.31], [-0.12, 0.27], [-0.04, 0.2], [0.04, 0.19], [0.12, 0.22], [0.24, o.up || 0.26], [0.36, (o.up || 0.26) - 0.02], [0.45, 0.15], [0.5, 0]];
    var pts = R.map(function (q) { return new T.Vector2(q[1] * L, q[0] * L) }), back = R.slice(1, -1).reverse().map(function (q) { return new T.Vector2(-q[1] * L, q[0] * L) });
    var sh = new T.Shape(); sh.moveTo(0, -0.5 * L); sh.splineThru(pts.slice(1).concat(back).concat([new T.Vector2(0, -0.5 * L)]));
    var th = o.th * L, geo = new T.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: 0.025 * L, bevelSize: 0.02 * L, bevelSegments: 3, curveSegments: 40 });
    geo.translate(0, 0, -th / 2); w.add(new T.Mesh(geo, wood));
    var fz = th / 2 + 0.026 * L;
    [-1, 1].forEach(function (s) { /* f구멍 */
      var f = pipeTo([[s * 0.1 * L, 0.09 * L, fz], [s * 0.125 * L, 0.03 * L, fz], [s * 0.1 * L, -0.04 * L, fz], [s * 0.125 * L, -0.12 * L, fz]], 0.008 * L, ink); w.add(f);
      [0.09, -0.12].forEach(function (y) { var d = new T.Mesh(new T.SphereGeometry(0.013 * L, 8, 6), ink); d.position.set(s * (y > 0 ? 0.1 : 0.125) * L, y * L, fz); w.add(d) });
    });
    var nk = o.neck * L, top = 0.5 * L + nk;
    var neck = new T.Mesh(new T.BoxGeometry(0.075 * L, nk, 0.06 * L), wood); neck.position.set(0, 0.5 * L + nk / 2, 0); w.add(neck);
    var fb = new T.Mesh(new T.BoxGeometry(0.085 * L, nk + 0.42 * L, 0.025 * L), ink); fb.position.set(0, 0.5 * L + nk / 2 - 0.21 * L, fz + 0.03 * L); fb.rotation.x = -0.035; w.add(fb);
    var pb = new T.Mesh(new T.BoxGeometry(0.07 * L, 0.2 * L, 0.07 * L), wood); pb.position.set(0, top + 0.1 * L, -0.01 * L); w.add(pb);
    var sc = new T.Mesh(new T.TorusGeometry(0.045 * L, 0.025 * L, 8, 20), wood); sc.rotation.y = Math.PI / 2; sc.position.set(0, top + 0.24 * L, 0); w.add(sc);
    [0.05, 0.12].forEach(function (y) { [-1, 1].forEach(function (s) { var p = new T.Mesh(new T.CylinderGeometry(0.012 * L, 0.01 * L, 0.13 * L, 8), ink); p.rotation.z = Math.PI / 2; p.position.set(s * 0.08 * L, top + y * L, -0.01 * L); w.add(p) }) });
    var br = new T.Mesh(new T.BoxGeometry(0.2 * L, 0.012 * L, 0.09 * L), pale); br.position.set(0, -0.08 * L, fz + 0.045 * L); w.add(br);
    var tp = new T.Mesh(new T.CylinderGeometry(0.06 * L, 0.03 * L, 0.27 * L, 3), ink); tp.scale.z = 0.25; tp.position.set(0, -0.33 * L, fz + 0.025 * L); tp.rotation.y = Math.PI; w.add(tp);
    var silver = mat(METAL, { roughness: 0.3, metalness: 0.5 });
    for (var i = 0; i < 4; i++) {
      var x0 = (i - 1.5) * 0.028 * L, x1 = (i - 1.5) * 0.017 * L;
      w.add(rod(new T.Vector3(x0 * 1.3, -0.22 * L, fz + 0.04 * L), new T.Vector3(x0 * 1.6, -0.08 * L, fz + 0.09 * L), 0.0045 * L, silver));
      w.add(rod(new T.Vector3(x0 * 1.6, -0.08 * L, fz + 0.09 * L), new T.Vector3(x1, top - 0.01 * L, fz + 0.045 * L), 0.0045 * L, silver));
    }
    if (o.pin) { var ep = rod(new T.Vector3(0, -0.5 * L, 0), new T.Vector3(0, -0.5 * L - o.pin * L, 0), 0.012 * L, silver, 0.005 * L); w.add(ep) }
    if (o.chin) { var cr = new T.Mesh(new T.CylinderGeometry(0.09 * L, 0.09 * L, 0.03 * L, 20), ink); cr.scale.x = 1.3; cr.rotation.x = Math.PI / 2; cr.position.set(-0.13 * L, -0.42 * L, fz + 0.02 * L); w.add(cr) }
    return { w: w, top: top, fz: fz };
  }
  function bowStick(len, m) { /* 활: 나무 막대 + 흰 말총 + 손잡이 쪽 개구리 */
    var b = new T.Group(), stick = mat(0x6E3A1A, { roughness: 0.4 }), hair = mat(0xFFF6E2, { roughness: 0.7 });
    b.add(rod(new T.Vector3(0, 0, 0), new T.Vector3(0, len, 0), 0.018, stick, 0.01));
    b.add(rod(new T.Vector3(0, 0.05, -0.09), new T.Vector3(0, len - 0.03, -0.04), 0.011, hair));
    var frog = new T.Mesh(new T.BoxGeometry(0.05, 0.18, 0.1), mat(EBONY)); frog.position.set(0, 0.12, -0.05); b.add(frog);
    var tip = new T.Mesh(new T.BoxGeometry(0.03, 0.06, 0.06), stick); tip.position.set(0, len - 0.01, -0.03); b.add(tip);
    return b;
  }
  function violin(g) {
    var v = bowed({ L: 2.0, th: 0.09, neck: 0.36, chin: 1 }); v.w.rotation.set(0, 0, -0.95); v.w.position.set(0.1, -0.05, 0); g.add(v.w);
    var b = bowStick(3.6); b.rotation.set(0, 0, 0.75); b.position.set(-0.4, -1.5, 0.45); g.add(b);
    return { labels: [pin('줄 4개', v.w, 0, 0.55, v.fz + 0.1), pin('활', b, 0, 2.6, 0)], floor: -1.6 };
  }
  function viola(g) {
    var v = bowed({ L: 2.25, th: 0.1, neck: 0.33, chin: 1, c: 0x9E5423 }); v.w.rotation.set(0, 0, -0.95); v.w.position.set(0.1, -0.05, 0); g.add(v.w);
    var b = bowStick(3.5); b.rotation.set(0, 0, 0.75); b.position.set(-0.4, -1.55, 0.45); g.add(b);
    return { labels: [pin('바이올린보다 큰 몸통', v.w, 0.45, -0.75, 0.2), pin('활', b, 0, 2.6, 0)], floor: -1.6 };
  }
  function cello(g) {
    var v = bowed({ L: 2.1, th: 0.16, neck: 0.32, up: 0.24, pin: 0.28, c: 0xA65A26 }); v.w.rotation.z = 0.1; v.w.position.y = -0.15; v.w.scale.setScalar(0.95); g.add(v.w);
    var b = bowStick(2.8); b.rotation.set(0, 0, 1.25); b.position.set(1.35, -0.55, 0.42); g.add(b);
    return { labels: [pin('엔드핀', v.w, 0.35, -1.3, 0), pin('활', b, 0, 2.3, 0)], floor: -1.95, cam: [1.2, 2.2, 11.5], look: [0, -0.1, 0] };
  }
  function contrabass(g) {
    var v = bowed({ L: 2.35, th: 0.2, neck: 0.42, up: 0.2, pin: 0.2, c: 0x7E4220 }); v.w.rotation.z = 0.08; v.w.position.y = -0.4; v.w.scale.setScalar(0.92); g.add(v.w);
    var b = bowStick(2.4); b.rotation.set(0, 0, 1.3); b.position.set(1.3, -1.0, 0.5); g.add(b);
    return { labels: [pin('가장 큰 현악기', v.w, 0.6, 0.35, 0.2), pin('엔드핀', v.w, 0.35, -1.38, 0)], floor: -2.35, cam: [1.2, 2.0, 12.5], look: [0, -0.15, 0] };
  }
  /* 하프: 앞 기둥, 위 목(구부러진 머리), 비스듬한 울림통, 길이가 다른 세로 줄(도는 빨강, 파는 파랑), 아래 페달 */
  function harp(g) {
    var gold = mat(0xE2B44A, { roughness: 0.3, metalness: 0.45 }), wood = mat(0xC98B4A, { roughness: 0.45 }), silk = mat(0xFFF6E2, { roughness: 0.5 }),
      red = mat(0xC8453A, { roughness: 0.5 }), blue = mat(0x3B6FB6, { roughness: 0.5 });
    var sb = function (x) { return -1.55 + (x + 0.8) / 1.95 * 2.85 }, nk = function (x) { return 2.0 - 0.55 * (x + 0.95) / 2.1 + 0.32 * Math.sin((x + 0.95) / 2.1 * Math.PI * 1.6) };
    g.add(rod(new T.Vector3(-1.05, -1.65, 0), new T.Vector3(-1.05, 2.05, 0), 0.09, gold, 0.11));
    var crown = new T.Mesh(new T.CylinderGeometry(0.17, 0.12, 0.25, 16), gold); crown.position.set(-1.05, 2.15, 0); g.add(crown);
    var N = []; for (var x = -1.05; x <= 1.25; x += 0.115) N.push([x, nk(x) + 0.08, 0]);
    g.add(pipeTo(N, 0.08, wood));
    var box = rod(new T.Vector3(-0.85, -1.62, -0.08), new T.Vector3(1.22, 1.35, -0.08), 0.2, wood, 0.08); box.scale.z = 1.2; g.add(box);
    var base = new T.Mesh(new T.BoxGeometry(0.95, 0.18, 0.6), wood); base.position.set(-0.75, -1.72, 0); g.add(base);
    for (var k = 0; k < 7; k++) { var pd = new T.Mesh(new T.BoxGeometry(0.06, 0.03, 0.2), gold); pd.position.set(-1.05 + k * 0.1, -1.66, 0.36); g.add(pd) }
    var i = 0;
    for (var sx = -0.78; sx < 1.08; sx += 0.062, i++) {
      var y0 = sb(sx) + 0.12, y1 = nk(sx) - 0.02; if (y1 - y0 < 0.15) continue;
      g.add(rod(new T.Vector3(sx, y0, 0.02), new T.Vector3(sx, y1, 0.02), 0.011, i % 7 === 0 ? red : i % 7 === 3 ? blue : silk));
    }
    g.scale.setScalar(0.92);
    return { labels: [['줄', 0.1, 0.75, 0.1], ['페달', -0.6, -1.95, 0.4]], floor: -1.8, cam: [1.0, 2.2, 11.6], look: [0, 0.05, 0], ry: -0.25 };
  }

  /* 목관악기: 관(세로), 키, 리드 */
  function keyed(o) {
    var p = new T.Group(), body = mat(o.c, { roughness: o.c === METAL ? 0.25 : 0.35, metalness: o.c === METAL ? 0.55 : 0.05 }), key = gloss(METAL);
    var P = o.prof.map(function (q) { return new T.Vector2(q[0], q[1]) });
    p.add(new T.Mesh(new T.LatheGeometry(P, 28), body));
    (o.rings || []).forEach(function (y) { var r = new T.Mesh(new T.TorusGeometry(o.r(y) * 1.03, 0.014, 6, 24), key); r.rotation.x = Math.PI / 2; r.position.y = y; p.add(r) });
    (o.keys || []).forEach(function (y, i) {
      var a = i % 3 === 2 ? 0.7 : 0, d = new T.Vector3(Math.sin(a), 0, Math.cos(a)), R = o.r(y), cup = new T.Mesh(new T.CylinderGeometry(o.cup || 0.07, o.cup || 0.07, 0.035, 16), key);
      cup.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d); cup.position.copy(d).multiplyScalar(R + 0.01); cup.position.y = y; p.add(cup);
    });
    (o.rods || []).forEach(function (q) { var r = rod(new T.Vector3(0.05, q[0], o.r(q[0]) + 0.05), new T.Vector3(0.05, q[1], o.r(q[1]) + 0.05), 0.012, key); p.add(r) });
    return p;
  }
  function wflute(g) {
    var r = function () { return 0.1 }, p = keyed({ c: METAL, r: r, prof: [[0.08, -2.35], [0.1, -2.33], [0.1, 2.25], [0.11, 2.32], [0.0, 2.33]], rings: [1.45, -1.55], keys: [-1.95, -1.6, -1.2, -0.9, -0.6, -0.15, 0.15, 0.45, 0.75, 1.05], cup: 0.075, rods: [[-1.3, 1.15]] });
    var lp = new T.Mesh(new T.BoxGeometry(0.2, 0.32, 0.03), gloss(METAL)); lp.position.set(0, 1.9, 0.11); p.add(lp);
    var hole = new T.Mesh(new T.CircleGeometry(0.045, 16), mat(EBONY)); hole.scale.y = 1.5; hole.position.set(0, 1.9, 0.127); p.add(hole);
    p.rotation.z = -Math.PI / 2 + 0.16; p.scale.setScalar(0.98); p.position.y = 0.0; g.add(p);
    return { labels: [pin('입 대는 곳', p, 0.55, 1.9, 0), pin('키', p, -0.35, -0.6, 0.1)], floor: -0.95, cam: [0.8, 2.5, 10.6] };
  }
  function oboe(g) {
    var r = function (y) { return 0.075 + (1.4 - y) * 0.022 }, p = keyed({ c: EBONY, r: r, prof: [[0.03, 1.42], [0.075, 1.42], [0.085, 0.95], [0.1, 0.0], [0.11, -0.95], [0.13, -1.35], [0.2, -1.55], [0.24, -1.62], [0.18, -1.62], [0.05, -1.6]], rings: [0.98, 0.94, -0.92, -0.96, -1.38], keys: [-1.15, -0.75, -0.45, -0.15, 0.2, 0.5, 0.8, 1.15], cup: 0.06, rods: [[-1.2, 1.2]] });
    var stp = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 0.22, 10), mat(0xC9A060, { roughness: 0.5 })); stp.position.y = 1.53; p.add(stp);
    var reed = new T.Mesh(new T.CylinderGeometry(0.06, 0.025, 0.22, 12), mat(0xE7C36C, { roughness: 0.5 })); reed.scale.z = 0.25; reed.position.y = 1.75; p.add(reed);
    var th = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.08, 10), mat(0xC8453A)); th.position.y = 1.62; p.add(th);
    p.rotation.z = 0.25; p.scale.setScalar(1.12); p.position.y = 0.05; g.add(p);
    return { labels: [pin('겹리드', p, 0.5, 1.75, 0), pin('키', p, -0.55, -0.3, 0.1)], floor: -1.95 };
  }
  function clarinet(g) {
    var r = function (y) { return y < -1.2 ? 0.12 : 0.1 }, p = keyed({ c: EBONY, r: r, prof: [[0.04, 1.55], [0.09, 1.5], [0.11, 1.25], [0.11, 1.05], [0.1, 1.0], [0.1, -1.15], [0.13, -1.3], [0.2, -1.55], [0.28, -1.7], [0.22, -1.7], [0.06, -1.68]], rings: [1.27, 1.03, 0.0, -1.18, -1.69], keys: [-0.95, -0.65, -0.35, -0.05, 0.3, 0.55, 0.8], cup: 0.065, rods: [[-1.0, 0.9]] });
    var lig = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.09, 16), gloss(METAL)); lig.position.y = 1.38; p.add(lig);
    var reed = new T.Mesh(new T.BoxGeometry(0.11, 0.42, 0.015), mat(0xE7C36C, { roughness: 0.5 })); reed.position.set(0, 1.4, -0.1); reed.rotation.x = 0.08; p.add(reed);
    p.rotation.z = 0.25; p.scale.setScalar(1.1); p.position.y = 0.05; g.add(p);
    return { labels: [pin('홑리드', p, 0.5, 1.45, 0), pin('나팔 모양 끝', p, 0.65, -1.6, 0)], floor: -2.0 };
  }
  function bassoon(g) {
    var wood = mat(0x9E4E22, { roughness: 0.35 }), key = gloss(METAL), p = new T.Group();
    p.add(rod(new T.Vector3(-0.15, -1.85, 0), new T.Vector3(-0.15, 0.6, 0), 0.16, wood, 0.15));
    p.add(rod(new T.Vector3(0.17, -1.85, 0), new T.Vector3(0.17, 2.05, 0), 0.13, wood, 0.11));
    var boot = new T.Mesh(new T.BoxGeometry(0.66, 0.42, 0.36), wood); boot.position.set(0.01, -1.98, 0); p.add(boot);
    var bl = new T.Mesh(new T.CylinderGeometry(0.15, 0.13, 0.22, 20), mat(0xF3E6C8, { roughness: 0.5 })); bl.position.set(0.17, 2.15, 0); p.add(bl);
    [-1.3, -0.4].forEach(function (y) { var r = new T.Mesh(new T.TorusGeometry(0.17, 0.015, 6, 20), key); r.rotation.x = Math.PI / 2; r.position.set(-0.15, y, 0); p.add(r) });
    [-1.45, -1.1, -0.8, -0.2, 0.2].forEach(function (y) { var c = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.03, 14), key); c.rotation.x = Math.PI / 2; c.position.set(-0.15, y, 0.17); p.add(c) });
    p.add(pipeTo([[-0.15, 0.62, 0], [-0.2, 0.95, 0.05], [-0.45, 1.2, 0.15], [-0.85, 1.25, 0.2]], 0.022, key));
    var reed = new T.Mesh(new T.CylinderGeometry(0.06, 0.03, 0.2, 12), mat(0xE7C36C, { roughness: 0.5 })); reed.scale.z = 0.3; reed.rotation.z = Math.PI / 2; reed.position.set(-0.97, 1.25, 0.2); p.add(reed);
    p.rotation.z = 0.12; p.scale.setScalar(0.92); p.position.y = 0.05; g.add(p);
    return { labels: [pin('겹리드', p, -1.05, 1.5, 0.2), pin('긴 관(접혀 있음)', p, 0.75, -1.0, 0)], floor: -2.05, cam: [1.2, 2.2, 11.4], look: [0, -0.05, 0] };
  }

  /* 금관악기: 놋쇠 관, 피스톤, 벨 */
  function valves(p, xs, y0, y1, z, m) {
    xs.forEach(function (x) {
      p.add(rod(new T.Vector3(x, y0, z), new T.Vector3(x, y1, z), 0.085, m));
      var cap = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.05, 16), m); cap.position.set(x, y1 + 0.02, z); p.add(cap);
      p.add(rod(new T.Vector3(x, y1, z), new T.Vector3(x, y1 + 0.2, z), 0.02, m));
      var btn = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.04, 16), mat(0xFFF6E2, { roughness: 0.4 })); btn.position.set(x, y1 + 0.22, z); p.add(btn);
      var cap2 = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 0.05, 16), m); cap2.position.set(x, y0 - 0.02, z); p.add(cap2);
    });
  }
  function trumpet(g) {
    var b = gloss(BRASS), p = new T.Group();
    p.add(pipeTo([[-2.35, 0.25], [-1.2, 0.25], [-0.45, 0.2]], 0.04, b));
    var mp = bell(0.03, 0.09, 0.22, b, 20); mp.rotation.z = Math.PI / 2; mp.position.set(-2.33, 0.25, 0); p.add(mp);
    valves(p, [-0.35, -0.1, 0.15], -0.45, 0.42, 0, b);
    p.add(pipeTo([[-0.45, -0.05], [0.5, -0.05], [1.05, -0.05]], 0.045, b));
    p.add(pipeTo([[-0.35, -0.08], [-1.4, -0.08], [-1.68, -0.32], [-1.4, -0.56], [-0.35, -0.56]], 0.042, b));
    p.add(pipeTo([[-0.1, -0.45], [-0.1, -0.72], [0.15, -0.72], [0.15, -0.45]], 0.032, b));
    var bl = bell(0.05, 0.56, 1.35, b); bl.rotation.z = -Math.PI / 2; bl.position.set(1.0, -0.05, 0); p.add(bl);
    p.rotation.z = 0.08; p.scale.setScalar(1.18); p.position.set(-0.05, 0.25, 0); g.add(p);
    return { labels: [pin('피스톤 3개', p, -0.1, 0.9, 0), pin('나팔(벨)', p, 2.1, 0.75, 0)], floor: -0.95 };
  }
  function horn(g) {
    var b = gloss(BRASS), p = new T.Group();
    [0.95, 0.82, 0.7].forEach(function (r, i) { var t = new T.Mesh(new T.TorusGeometry(r, 0.045, 10, 64), b); t.position.z = (i - 1) * 0.06; p.add(t) });
    [[-0.28, 0.32], [-0.02, 0.36], [0.24, 0.32]].forEach(function (q) { var v = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.22, 16), b); v.rotation.x = Math.PI / 2; v.position.set(q[0], q[1], 0.12); p.add(v) });
    p.add(pipeTo([[-0.7, 0.62], [-1.15, 0.95], [-1.55, 1.05]], 0.04, b));
    var mp = bell(0.03, 0.09, 0.2, b, 20); mp.rotation.z = Math.PI / 2 - 0.25; mp.position.set(-1.55, 1.05, 0); p.add(mp);
    p.add(pipeTo([[0.7, -0.62], [0.95, -0.9], [1.15, -1.05]], 0.07, b));
    var bl = bell(0.08, 0.78, 1.2, b); bl.rotation.z = -Math.PI / 2 - 0.65; bl.position.set(1.1, -1.0, 0); p.add(bl);
    p.scale.setScalar(1.05); p.position.set(-0.25, 0.25, 0); g.add(p);
    return { labels: [pin('둥글게 감긴 관', p, 0, 1.25, 0), pin('나팔(벨)', p, 2.1, -1.7, 0)], floor: -1.7 };
  }
  function trombone(g) {
    var b = gloss(BRASS), p = new T.Group();
    p.add(pipeTo([[0.55, -0.3], [-2.25, -0.3]], 0.04, b)); p.add(pipeTo([[0.55, -0.62], [-2.25, -0.62]], 0.04, b));
    p.add(pipeTo([[-2.25, -0.3], [-2.45, -0.46], [-2.25, -0.62]], 0.045, b));
    var brace = new T.Mesh(new T.CylinderGeometry(0.025, 0.025, 0.32, 8), b); brace.position.set(-0.6, -0.46, 0); p.add(brace);
    var brace2 = brace.clone(); brace2.position.x = 0.35; p.add(brace2);
    var mp = bell(0.035, 0.1, 0.22, b, 20); mp.rotation.z = -Math.PI / 2; mp.position.set(0.55, -0.3, 0); p.add(mp);
    p.add(pipeTo([[0.55, -0.62], [1.15, -0.6], [1.4, -0.25], [1.15, 0.15], [0.4, 0.18], [-0.35, 0.2]], 0.045, b));
    var bl = bell(0.05, 0.6, 1.25, b); bl.rotation.z = Math.PI / 2; bl.position.set(-0.3, 0.2, 0); p.add(bl);
    p.scale.setScalar(1.12); p.position.set(0.15, 0.2, 0); g.add(p);
    return { labels: [pin('슬라이드(밀고 당김)', p, -1.3, -0.95, 0), pin('나팔(벨)', p, -1.6, 0.95, 0)], floor: -1.0 };
  }
  function tuba(g) {
    var b = gloss(BRASS), p = new T.Group();
    var main = new T.Mesh(new T.CylinderGeometry(0.3, 0.16, 2.1, 28), b); main.position.set(0.3, -0.35, 0); p.add(main);
    var bl = bell(0.3, 0.78, 1.05, b, 48); bl.position.set(0.3, 0.7, 0); p.add(bl);
    p.add(pipeTo([[0.3, -1.4], [0.15, -1.72], [-0.2, -1.78], [-0.42, -1.5], [-0.42, -0.6]], 0.15, b));
    valves(p, [-0.62, -0.38, -0.14, 0.1], -0.45, 0.35, 0.32, b);
    p.add(pipeTo([[-0.42, -0.6], [-0.5, 0.25], [-0.75, 0.75], [-1.05, 0.85]], 0.06, b));
    var mp = bell(0.035, 0.12, 0.25, b, 20); mp.rotation.z = Math.PI / 2; mp.position.set(-1.02, 0.85, 0); p.add(mp);
    p.add(pipeTo([[-0.62, -0.5], [-0.62, -0.95], [-0.14, -0.95], [-0.14, -0.5]], 0.05, b));
    p.position.y = -0.05; g.add(p);
    return { labels: [pin('위로 향한 큰 벨', p, 1.35, 1.75, 0), pin('피스톤', p, -1.15, 0.0, 0.32)], floor: -1.95, cam: [1.4, 2.5, 11.2] };
  }

  /* 타악기 */
  function kettle(r, m) { var P = []; for (var i = 0; i <= 14; i++) { var a = i / 14 * Math.PI / 2; P.push(new T.Vector2(Math.sin(a) * r, -Math.cos(a) * r * 0.85)) } var k = new T.Mesh(new T.LatheGeometry(P, 48), m); return k }
  function mallet(len, hr, c) { var m = new T.Group(), s = rod(new T.Vector3(0, 0, 0), new T.Vector3(0, len, 0), 0.025, mat(0xE7C36C, { roughness: 0.5 })); m.add(s); var h = new T.Mesh(new T.SphereGeometry(hr, 16, 12), mat(c, { roughness: 0.8 })); h.position.y = len; m.add(h); return m }
  function timpani(g) {
    var cu = mat(0xC7774A, { roughness: 0.28, metalness: 0.5, side: T.DoubleSide }), hide = mat(0xFFF6E2, { roughness: 0.85 }), dark = mat(0x2A2140, { roughness: 0.6 }), steel = gloss(METAL);
    var k = kettle(1.35, cu); k.position.y = 0.4; g.add(k);
    var head = new T.Mesh(new T.CylinderGeometry(1.36, 1.36, 0.03, 48), hide); head.position.y = 0.42; g.add(head);
    var hoop = new T.Mesh(new T.TorusGeometry(1.38, 0.05, 8, 48), steel); hoop.rotation.x = Math.PI / 2; hoop.position.y = 0.44; g.add(hoop);
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + 0.2, l = rod(new T.Vector3(Math.cos(a) * 1.42, 0.46, Math.sin(a) * 1.42), new T.Vector3(Math.cos(a) * 1.36, -0.05, Math.sin(a) * 1.36), 0.025, steel); g.add(l) }
    for (var j = 0; j < 3; j++) { var b2 = j * 2 * Math.PI / 3 + 0.5; g.add(rod(new T.Vector3(Math.cos(b2) * 0.75, -0.55, Math.sin(b2) * 0.75), new T.Vector3(Math.cos(b2) * 0.95, -1.6, Math.sin(b2) * 0.95), 0.05, dark)) }
    var pedal = new T.Mesh(new T.BoxGeometry(0.4, 0.06, 0.7), dark); pedal.position.set(0, -1.55, 1.05); pedal.rotation.x = -0.25; g.add(pedal);
    [[-0.45, 0.6], [0.45, -0.6]].forEach(function (q) { var m = mallet(1.5, 0.13, 0xFFF6E2); m.rotation.set(0, 0, Math.PI / 2 + q[1] * 0.4); m.position.set(q[0] * 2.2, 0.62, 0.55); g.add(m) });
    return { labels: [['가죽', 0, 0.95, 0], ['페달', 0.6, -1.5, 1.2]], floor: -1.62, cam: [1.4, 3.6, 10.4], look: [0, -0.4, 0] };
  }
  function percussion(g) {
    var dark = mat(0x2A2140, { roughness: 0.6 }), hide = mat(0xFFF6E2, { roughness: 0.85 }), steel = gloss(METAL), gold = gloss(0xE2B44A), red = mat(0xC0503A, { roughness: 0.45 });
    var bd = new T.Group(), shell = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 0.55, 40), red); shell.rotation.x = Math.PI / 2; bd.add(shell);
    [-1, 1].forEach(function (s) { var f = new T.Mesh(new T.CylinderGeometry(0.88, 0.88, 0.02, 40), hide); f.rotation.x = Math.PI / 2; f.position.z = s * 0.28; bd.add(f); var h = new T.Mesh(new T.TorusGeometry(0.9, 0.04, 8, 40), steel); h.position.z = s * 0.28; bd.add(h) });
    bd.add(rod(new T.Vector3(-0.5, -0.85, 0), new T.Vector3(-0.7, -1.4, 0), 0.03, dark)); bd.add(rod(new T.Vector3(0.5, -0.85, 0), new T.Vector3(0.7, -1.4, 0), 0.03, dark));
    bd.position.set(-1.25, 0.0, -0.4); bd.rotation.y = 0.35; g.add(bd);
    var sn = new T.Group(), s2 = new T.Mesh(new T.CylinderGeometry(0.45, 0.45, 0.22, 32), steel); sn.add(s2);
    var top = new T.Mesh(new T.CylinderGeometry(0.44, 0.44, 0.02, 32), hide); top.position.y = 0.115; sn.add(top);
    [0, 2.1, 4.2].forEach(function (a) { sn.add(rod(new T.Vector3(Math.cos(a) * 0.1, -0.12, Math.sin(a) * 0.1), new T.Vector3(Math.cos(a) * 0.45, -1.1, Math.sin(a) * 0.45), 0.02, dark)) });
    [0.3, -0.3].forEach(function (x) { var st = rod(new T.Vector3(x, 0.15, 0.1), new T.Vector3(x * 2.2, 0.55, 0.45), 0.02, mat(0xE7C36C, { roughness: 0.5 })); sn.add(st) });
    sn.position.set(0.4, -0.35, 0.65); g.add(sn);
    var cy = new T.Group(); [-1, 1].forEach(function (s) { var c = new T.Mesh(new T.CylinderGeometry(0.55, 0.62, 0.04, 36), gold); c.rotation.z = Math.PI / 2 + s * 0.25; c.position.x = s * 0.12; cy.add(c); var bo = new T.Mesh(new T.SphereGeometry(0.12, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), gold); bo.rotation.z = -s * Math.PI / 2; bo.position.x = s * 0.15; cy.add(bo) });
    cy.position.set(1.7, 0.55, -0.2); g.add(cy);
    var tri = new T.Group(), A = [[-0.3, -0.25], [0.3, -0.25], [0, 0.3]];
    tri.add(rod(new T.Vector3(A[0][0], A[0][1], 0), new T.Vector3(A[1][0], A[1][1], 0), 0.018, steel)); tri.add(rod(new T.Vector3(A[1][0], A[1][1], 0), new T.Vector3(A[2][0], A[2][1], 0), 0.018, steel)); tri.add(rod(new T.Vector3(A[2][0], A[2][1], 0), new T.Vector3(A[0][0] + 0.06, A[0][1] + 0.08, 0), 0.018, steel));
    tri.add(rod(new T.Vector3(0, 0.3, 0), new T.Vector3(0, 0.55, 0), 0.008, mat(0xC8453A)));
    var be = rod(new T.Vector3(0.45, -0.1, 0.1), new T.Vector3(0.9, 0.2, 0.1), 0.012, steel); tri.add(be);
    tri.position.set(1.55, -0.75, 0.7); g.add(tri);
    return { labels: [['큰북', -1.25, 1.15, -0.4], ['작은북', -0.1, -0.35, 0.7], ['심벌즈', 1.7, 1.35, -0.2], ['트라이앵글', 2.1, -0.55, 0.7]], floor: -1.45, ry: -0.15 };
  }
  /* 실로폰: 길이가 차츰 짧아지는 나무 건반 한 줄, 건반을 받치는 두 줄 받침(마디 자리), 밑에 매달린 울림관, 양 끝 다리, 건반 위에 얹은 채 두 개 */
  function xylophone(g) {
    var rail = mat(0x5B3519, { roughness: 0.6 }), steel = gloss(METAL), felt = mat(0xC8453A, { roughness: 0.85 }), stick = mat(0xE7C36C, { roughness: 0.5 }), N = 15, W = 4.0;
    var X = function (i) { return -W / 2 + i * W / (N - 1) }, Lf = function (i) { return 1.45 - i * 0.04 };
    for (var i = 0; i < N; i++) {
      var L = Lf(i), b = new T.Mesh(new T.BoxGeometry(0.23, 0.09, L), mat(i % 2 ? 0xB0622E : 0xA45628, { roughness: 0.42 })); b.position.set(X(i), 0.12, 0); g.add(b);
      var tl = 0.95 - i * 0.04, t = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, tl, 14), steel); t.position.set(X(i), -0.06 - tl / 2, 0); g.add(t);
    }
    [-1, 1].forEach(function (s) { g.add(rod(new T.Vector3(X(0) - 0.2, 0.04, s * 0.28 * Lf(0)), new T.Vector3(X(N - 1) + 0.2, 0.04, s * 0.28 * Lf(N - 1)), 0.05, rail)) });
    /* 양 끝 다리: 받침 끝에서 바닥으로 벌어지는 두 다리, 그 사이 가로대, 두 가로대를 잇는 긴 막대 */
    var YB = -1.15, f = (0.02 - YB) / 1.44;
    [[0, -0.2], [N - 1, 0.2]].forEach(function (q) {
      var x = X(q[0]) + q[1], z0 = 0.28 * Lf(q[0]);
      [-1, 1].forEach(function (s) { g.add(rod(new T.Vector3(x, 0.02, s * z0), new T.Vector3(x + q[1] * 0.4, -1.42, s * 0.55), 0.045, rail)) });
      var xb = x + q[1] * 0.4 * f, zb = z0 + (0.55 - z0) * f; g.add(rod(new T.Vector3(xb, YB, -zb), new T.Vector3(xb, YB, zb), 0.035, rail));
    });
    g.add(rod(new T.Vector3(X(0) - 0.2 - 0.08 * f, YB, 0), new T.Vector3(X(N - 1) + 0.2 + 0.08 * f, YB, 0), 0.04, rail));
    /* 채 두 개: 머리는 건반 위에 얹고 자루는 앞으로 */
    [[X(4), -0.15, X(2) - 0.15, 1.05], [X(10), -0.2, X(12) + 0.15, 1.0]].forEach(function (q) {
      q = [q[0], 0.27, q[1], q[2], 0.21, q[3]];
      var h = new T.Mesh(new T.SphereGeometry(0.11, 16, 12), felt); h.position.set(q[0], q[1], q[2]); g.add(h);
      g.add(rod(new T.Vector3(q[0], q[1], q[2]), new T.Vector3(q[3], q[4], q[5]), 0.025, stick));
    });
    return { labels: [['나무 건반', 0.2, 0.5, -0.7], ['채', -1.6, 0.45, 1.05], ['울림관', 1.7, -0.85, 0.3]], floor: -1.45, cam: [1.0, 4.4, 9.8], look: [0, -0.4, 0], ry: -0.3 };
  }
  /* 피아노(그랜드): 건반이 앞(+z), 굽은 몸통은 뒤로 뻗음. 왼쪽 긴 쪽에 경첩, 오른쪽을 받침대로 연 뚜껑, 안쪽의 줄과 해머, 다리 셋과 페달 */
  function piano(g) {
    var blk = mat(0x1A1620, { roughness: 0.25 }), lidm = mat(0x1A1620, { roughness: 0.25, side: T.DoubleSide }), ivory = mat(0xFFFDF6, { roughness: 0.4 }),
      gold = mat(0xD9B25A, { roughness: 0.35, metalness: 0.4, side: T.DoubleSide }), felt = mat(0xC8453A, { roughness: 0.9 }), wire = mat(0xE8E2D4, { roughness: 0.3, metalness: 0.4 }), p = new T.Group();
    var sh = new T.Shape(); sh.moveTo(-1.1, 0); sh.lineTo(1.1, 0); sh.lineTo(1.1, 0.35); sh.bezierCurveTo(1.1, 1.2, 0.0, 1.0, -0.2, 2.2); sh.quadraticCurveTo(-0.4, 2.85, -1.1, 2.85); sh.lineTo(-1.1, 0);
    var hole = new T.Path(); hole.moveTo(-1.02, 0.08); hole.lineTo(1.02, 0.08); hole.lineTo(1.02, 0.35); hole.bezierCurveTo(1.02, 1.15, -0.06, 0.98, -0.27, 2.18); hole.quadraticCurveTo(-0.45, 2.77, -1.02, 2.77); hole.lineTo(-1.02, 0.08); sh.holes.push(hole);
    /* 눕힌 모양: 모양의 y가 뒤(-z)로, 두께는 위(+y)로 */
    var cs = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 0.42, bevelEnabled: false, curveSegments: 30 }), blk); cs.rotation.x = -Math.PI / 2; p.add(cs);
    var base = new T.Mesh(new T.ShapeGeometry(new T.Shape(sh.getPoints()), 30), blk); base.rotation.x = -Math.PI / 2; base.position.y = 0.01; p.add(base);
    var plate = new T.Mesh(new T.ShapeGeometry(new T.Shape(hole.getPoints()), 30), gold); plate.rotation.x = -Math.PI / 2; plate.position.y = 0.12; p.add(plate);
    var HP = hole.getPoints(60), far = function (x) { var m = 0.3; HP.forEach(function (q) { if (Math.abs(q.x - x) < 0.07 && q.y > m) m = q.y }); return m };
    for (var i = 0; i < 18; i++) { var x = -0.95 + i * 0.11, len = far(x) - 0.42; p.add(rod(new T.Vector3(x, 0.17, -0.3), new T.Vector3(x - 0.04, 0.17, -0.3 - len), 0.008, wire)) }
    for (var h = 0; h < 20; h++) { var hm = new T.Mesh(new T.BoxGeometry(0.06, 0.07, 0.06), felt); hm.position.set(-0.95 + h * 0.1, 0.22, -0.2); p.add(hm) }
    /* 건반: 몸통 앞에 튀어나온 건반 받침과 양 끝 막음 */
    var kb = new T.Mesh(new T.BoxGeometry(2.2, 0.14, 0.55), blk); kb.position.set(0, 0.17, 0.27); p.add(kb);
    [-1.05, 1.05].forEach(function (x) { var c = new T.Mesh(new T.BoxGeometry(0.1, 0.24, 0.55), blk); c.position.set(x, 0.24, 0.27); p.add(c) });
    var NW = 21, KW = 2.0 / NW; for (var k = 0; k < NW; k++) { var wk = new T.Mesh(new T.BoxGeometry(KW - 0.012, 0.06, 0.42), ivory); wk.position.set(-1.0 + (k + 0.5) * KW, 0.27, 0.32); p.add(wk); if ([0, 1, 3, 4, 5].indexOf(k % 7) >= 0 && k < NW - 1) { var bk = new T.Mesh(new T.BoxGeometry(0.055, 0.07, 0.26), blk); bk.position.set(-1.0 + (k + 1) * KW, 0.31, 0.24); p.add(bk) } }
    var fb = new T.Mesh(new T.BoxGeometry(2.0, 0.2, 0.05), blk); fb.position.set(0, 0.38, 0.06); p.add(fb);
    /* 뚜껑: 왼쪽 곧은 옆면(x=-1.1)에 경첩, 오른쪽을 올려 받침대로 받침 */
    var A = 0.6, lid = new T.Group(), ls = new T.Mesh(new T.ShapeGeometry(new T.Shape(sh.getPoints()), 30), lidm); ls.rotation.x = -Math.PI / 2; ls.position.x = 1.1; lid.add(ls);
    lid.position.set(-1.1, 0.43, 0); lid.rotation.z = A; p.add(lid);
    var d = 1.7; p.add(rod(new T.Vector3(0.5, 0.42, -0.95), new T.Vector3(-1.1 + d * Math.cos(A), 0.43 + d * Math.sin(A) - 0.02, -0.95), 0.018, blk));
    [[-0.92, -0.25], [0.92, -0.25], [-0.75, -2.45]].forEach(function (q) { p.add(rod(new T.Vector3(q[0], 0.0, q[1]), new T.Vector3(q[0], -1.3, q[1]), 0.06, blk, 0.085)) });
    var ly = new T.Mesh(new T.BoxGeometry(0.2, 1.05, 0.04), blk); ly.position.set(0, -0.72, -0.1); p.add(ly);
    [-0.07, 0, 0.07].forEach(function (x) { var pd = new T.Mesh(new T.BoxGeometry(0.04, 0.03, 0.16), gold); pd.position.set(x, -1.22, 0.0); p.add(pd) });
    p.scale.setScalar(1.2); p.position.set(0, 0.1, 1.3); g.add(p);
    return { labels: [['건반', 0.7, 0.5, 2.0], ['줄과 해머(안쪽)', -0.55, 0.5, -0.5]], floor: -1.48, cam: [2.6, 4.8, 9.4], look: [0, -0.2, 0], ry: 0.15 };
  }

  /* ── 사람이 나오는 그림(판소리 18, 합주 20, 목소리 21): 단순한 도형으로 만든 사람 ──
     fig(o): 얼굴이 앞(+z)을 봄. pose: 'stand'(서기) · 'floor'(바닥에 앉기) · 'chair'(의자에 앉기)
     o.L / o.R: 화면 왼쪽/오른쪽 손 위치(사람 기준 좌표). o.ins: 든 악기. o.sing: 입 벌림. o.gat: 갓. o.han: 한복 소매 */
  var SKIN = 0xF0C9A4, HAIR = 0x231C2A;
  function V(x, y, z) { return new T.Vector3(x, y, z) }
  function fig(o) {
    o = o || {};
    var w = new T.Group(), sk = mat(o.skin || SKIN, { roughness: 0.8 }), cl = mat(o.c || 0x6B3F86, { roughness: 0.75 }), dk = mat(HAIR, { roughness: 0.6 }),
      pose = o.pose || 'stand', hy = pose === 'floor' ? 1.72 : pose === 'chair' ? 2.36 : 2.86, sy = hy - 0.48, gold = mat(0xE2B44A, { roughness: 0.28, metalness: 0.55 }),
      wood = mat(0xA9582A, { roughness: 0.45 }), blk = mat(0x1E1A22, { roughness: 0.5 }), silver = mat(0xD8DCE4, { roughness: 0.25, metalness: 0.6 });
    function add(geo, m, x, y, z) { var s = new T.Mesh(geo, m); s.position.set(x, y, z); w.add(s); return s }
    if (pose === 'floor') {
      var lap = add(new T.CylinderGeometry(0.62, 0.7, 0.36, 20), cl, 0, 0.18, 0.15); lap.scale.z = 0.8;
      add(new T.CylinderGeometry(0.3, 0.42, 1.0, 18), cl, 0, 0.8, 0);
    } else if (pose === 'chair') {
      var ch = mat(0x3A2F4A, { roughness: 0.7 });
      add(new T.BoxGeometry(0.72, 0.08, 0.7), ch, 0, 0.84, 0.12); add(new T.BoxGeometry(0.72, 0.62, 0.06), ch, 0, 1.2, -0.24);
      [[-0.3, -0.18], [0.3, -0.18], [-0.3, 0.42], [0.3, 0.42]].forEach(function (q) { w.add(rod(V(q[0], 0, q[1]), V(q[0], 0.82, q[1]), 0.03, ch)) });
      add(new T.BoxGeometry(0.6, 0.26, 0.78), mat(o.c2 || 0x2A2140, { roughness: 0.7 }), 0, 1.0, 0.28);
      [-0.16, 0.16].forEach(function (x) { w.add(rod(V(x, 0.95, 0.62), V(x, 0.06, 0.66), 0.095, mat(o.c2 || 0x2A2140, { roughness: 0.7 }))); var s = add(new T.SphereGeometry(0.12, 10, 8), blk, x, 0.05, 0.76); s.scale.set(0.9, 0.5, 1.4) });
      add(new T.CylinderGeometry(0.3, 0.36, 0.85, 18), cl, 0, 1.5, 0);
    } else if (pose === 'dance') { /* 다리가 보이는 무용수: o.LL/o.RL 발 위치, o.tutu 튀튀 색 */
      var lg = mat(o.leg || 0xF7D9DF, { roughness: 0.6 });
      add(new T.CylinderGeometry(0.3, 0.25, 0.75, 18), cl, 0, 2.1, 0);
      [[-1, o.LL || [-0.2, 0.04, 0.05]], [1, o.RL || [0.2, 0.04, 0.05]]].forEach(function (q) {
        var Hp = V(0.14 * q[0], 1.75, 0), F = V(q[1][0], q[1][1], q[1][2]), K = Hp.clone().add(F).multiplyScalar(0.5).add(V(0.04 * q[0], 0, 0.06));
        w.add(rod(Hp, K, 0.11, lg, 0.13)); w.add(rod(K, F, 0.075, lg, 0.105));
        var ft = add(new T.SphereGeometry(0.1, 10, 8), mat(o.shoe || 0xF2A7B5, { roughness: 0.5 }), F.x, F.y, F.z); ft.scale.set(0.8, 0.8, 1.3);
      });
      if (o.tutu) { add(new T.CylinderGeometry(0.95, 0.32, 0.16, 32), mat(o.tutu, { roughness: 0.85 }), 0, 1.78, 0); add(new T.CylinderGeometry(1.06, 0.9, 0.05, 32), mat(o.tutu, { roughness: 0.85, transparent: true, opacity: 0.75 }), 0, 1.72, 0) }
      else add(new T.CylinderGeometry(0.29, 0.3, 0.28, 16), mat(o.c2 || 0x2A2140, { roughness: 0.7 }), 0, 1.72, 0);
    } else {
      add(new T.CylinderGeometry(0.34, o.dress ? 0.74 : 0.56, 1.75, 20), o.dress || o.han ? cl : mat(o.c2 || 0x2A2140, { roughness: 0.7 }), 0, 0.9, 0);
      add(new T.CylinderGeometry(0.3, 0.34, 0.75, 18), cl, 0, 2.1, 0);
      [-0.17, 0.17].forEach(function (x) { var s = add(new T.SphereGeometry(0.13, 12, 8), mat(o.han ? 0xFFFFFF : 0x1E1A22, { roughness: 0.6 }), x, 0.06, 0.14); s.scale.set(0.9, 0.55, 1.5) });
    }
    if (o.han) { /* 한복: 흰 동정과 고름 */
      var col = add(new T.TorusGeometry(0.22, 0.045, 6, 20), mat(0xFFFFFF, { roughness: 0.7 }), 0, sy + 0.03, 0.02); col.rotation.x = Math.PI / 2;
      w.add(rod(V(0.05, sy - 0.28, 0.33), V(0.12, sy - 0.75, 0.36), 0.035, mat(o.c2 || 0x8E2F45)));
      w.add(rod(V(0.05, sy - 0.28, 0.33), V(-0.02, sy - 0.62, 0.38), 0.035, mat(o.c2 || 0x8E2F45)));
    } else if (!o.dress) { /* 양복: 흰 깃 */
      var sh = add(new T.ConeGeometry(0.13, 0.36, 3), mat(0xFFFFFF, { roughness: 0.7 }), 0, sy - 0.12, 0.27); sh.rotation.set(Math.PI, 0, 0); sh.scale.z = 0.3;
    }
    add(new T.CylinderGeometry(0.1, 0.12, 0.2, 10), sk, 0, hy - 0.34, 0);
    add(new T.SphereGeometry(0.3, 20, 16), sk, 0, hy, 0);
    var hr = add(new T.SphereGeometry(0.315, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), dk, 0, hy + 0.02, -0.02); hr.rotation.x = -0.4;
    if (o.bun) add(new T.SphereGeometry(0.16, 12, 10), dk, 0, hy + 0.1, -0.28);
    [-0.1, 0.1].forEach(function (x) { add(new T.SphereGeometry(0.036, 8, 6), dk, x, hy + 0.03, 0.27) });
    var mo = add(new T.SphereGeometry(o.sing ? 0.07 : 0.045, 10, 8), mat(0x8E2F45, { roughness: 0.6 }), 0, hy - 0.13, 0.275); mo.scale.set(1, o.sing ? 1.25 : 0.4, 0.5);
    if (o.mask) { /* 탈: 얼굴을 덮는 둥근 탈, 굵은 눈썹, 붉은 볼, 웃는 입 */
      var mk = add(new T.SphereGeometry(0.335, 22, 16), mat(o.mask, { roughness: 0.55 }), 0, hy, 0.05); mk.scale.set(1, 1.15, 0.95);
      [-0.13, 0.13].forEach(function (x) { var br = add(new T.BoxGeometry(0.17, 0.05, 0.05), dk, x, hy + 0.14, 0.34); br.rotation.z = x > 0 ? -0.35 : 0.35; add(new T.SphereGeometry(0.04, 8, 6), dk, x, hy + 0.04, 0.35); add(new T.SphereGeometry(0.06, 8, 6), mat(0xE06A6A), x * 1.5, hy - 0.1, 0.3) });
      var sm = add(new T.TorusGeometry(0.11, 0.025, 6, 16, Math.PI), mat(0x8E2F45), 0, hy - 0.12, 0.35); sm.rotation.z = Math.PI;
    }
    if (o.sangmo) { /* 상모: 작은 검은 모자와 긴 흰 끈이 돌며 그리는 원 */
      add(new T.SphereGeometry(0.32, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), dk, 0, hy + 0.12, 0);
      var sp = []; for (var si = 0; si <= 40; si++) { var t = si / 40, an = t * Math.PI * 2.2; sp.push(V(Math.cos(an) * (0.2 + t * 1.2), hy + 0.5 + Math.sin(t * Math.PI) * 0.25, Math.sin(an) * (0.2 + t * 1.2))) }
      w.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sp), 80, 0.05, 8), mat(0xFFFFFF, { roughness: 0.5, emissive: 0x222222 })));
    }
    if (o.gat) {
      var gm = mat(0x1E1A22, { roughness: 0.4, transparent: true, opacity: 0.82 });
      add(new T.CylinderGeometry(0.64, 0.64, 0.025, 36), gm, 0, hy + 0.22, 0);
      add(new T.CylinderGeometry(0.2, 0.25, 0.38, 22), gm, 0, hy + 0.41, 0);
      w.add(rod(V(-0.27, hy + 0.2, 0.1), V(-0.12, hy - 0.4, 0.22), 0.012, gm)); w.add(rod(V(0.27, hy + 0.2, 0.1), V(0.12, hy - 0.4, 0.22), 0.012, gm));
    }
    /* 악기에 맞춘 손 자리와 악기 */
    var L = o.L, R = o.R, mouth = V(0, hy - 0.13, 0.3);
    function bell(r, l, m) { return new T.Mesh(new T.ConeGeometry(r, l, 18, 1, true), m) }
    if (o.ins === 'vln' || o.ins === 'vla') {
      var s = o.ins === 'vla' ? 1.12 : 1, vb = add(new T.SphereGeometry(0.3 * s, 16, 12), wood, -0.3, sy + 0.02, 0.34); vb.scale.set(0.75, 0.3, 1.2); vb.rotation.y = 0.55;
      w.add(rod(V(-0.3, sy + 0.04, 0.34), V(-0.62, sy + 0.1, 0.92), 0.03, blk));
      L = L || [-0.62, sy + 0.04, 0.9]; R = R || [0.42, sy - 0.3, 0.55];
      w.add(rod(V(R[0], R[1], R[2]), V(-0.62, sy + 0.32, 0.18), 0.014, mat(0x6B4426)));
    } else if (o.ins === 'vc' || o.ins === 'cb') {
      var big = o.ins === 'cb', cy = big ? 1.25 : 0.95, cb = add(new T.SphereGeometry(big ? 0.5 : 0.42, 18, 12), wood, 0, cy, 0.78); cb.scale.set(0.78, 1.45, 0.42);
      w.add(rod(V(0, cy + 0.5, 0.76), V(0, cy + (big ? 1.75 : 1.4), 0.64), 0.035, blk)); w.add(rod(V(0, cy - 0.55, 0.8), V(0, 0, 0.84), 0.015, silver));
      L = L || [-0.08, cy + (big ? 1.2 : 1.05), 0.72]; R = R || [0.55, cy - 0.05, 0.98];
      w.add(rod(V(R[0], R[1], R[2]), V(-0.5, cy + 0.1, 0.98), 0.014, mat(0x6B4426)));
    } else if (o.ins === 'tp') {
      w.add(rod(mouth, V(0, hy - 0.22, 1.05), 0.035, gold)); var tb = bell(0.17, 0.32, gold); tb.rotation.x = -Math.PI / 2; tb.position.set(0, hy - 0.23, 1.18); w.add(tb);
      [0, 0.1, 0.2].forEach(function (d) { add(new T.CylinderGeometry(0.035, 0.035, 0.18, 8), gold, 0, hy - 0.12, 0.55 + d) });
      L = L || [-0.12, hy - 0.3, 0.55]; R = R || [0.1, hy - 0.26, 0.75];
    } else if (o.ins === 'hn') {
      var to = add(new T.TorusGeometry(0.28, 0.05, 8, 28), gold, 0.18, sy - 0.42, 0.42); to.rotation.y = 1.25;
      w.add(rod(mouth, V(0.08, sy - 0.2, 0.55), 0.03, gold));
      var hb = bell(0.2, 0.36, gold); hb.rotation.z = -1.9; hb.position.set(0.55, sy - 0.62, 0.28); w.add(hb);
      L = L || [-0.05, sy - 0.32, 0.6]; R = R || [0.58, sy - 0.62, 0.3];
    } else if (o.ins === 'tu') {
      var tbd = add(new T.CylinderGeometry(0.2, 0.27, 1.0, 16), gold, 0.08, sy - 0.62, 0.5);
      var tub = bell(0.42, 0.42, gold); tub.rotation.x = Math.PI; tub.position.set(0.08, sy + 0.1, 0.5); w.add(tub);
      w.add(rod(mouth, V(0.0, sy - 0.4, 0.45), 0.03, gold));
      L = L || [-0.2, sy - 0.55, 0.55]; R = R || [0.3, sy - 0.75, 0.6];
    } else if (o.ins === 'cl') {
      var ce = V(0, sy - 0.88, 0.88); w.add(rod(mouth, ce, 0.045, blk)); var cbl = bell(0.11, 0.2, blk); cbl.position.copy(ce).add(V(0, -0.06, 0.06)); cbl.rotation.x = 0.8; w.add(cbl);
      L = L || [-0.06, hy - 0.5, 0.48]; R = R || [0.06, sy - 0.55, 0.72];
    } else if (o.ins === 'fl') {
      w.add(rod(V(-0.15, hy - 0.12, 0.32), V(0.95, hy - 0.22, 0.32), 0.03, silver));
      L = L || [0.25, hy - 0.3, 0.38]; R = R || [0.7, hy - 0.32, 0.38];
    } else if (o.ins === 'baton') {
      R = R || [0.55, sy + 0.42, 0.42];
      w.add(rod(V(R[0], R[1], R[2]), V(R[0] + 0.3, R[1] + 0.32, R[2] + 0.3), 0.012, mat(0xFFFFFF)));
      L = L || [-0.55, sy + 0.1, 0.4];
    }
    var dh = pose === 'chair' ? [[-0.26, 1.2, 0.52], [0.26, 1.2, 0.52]] : pose === 'floor' ? [[-0.32, 0.45, 0.55], [0.32, 0.45, 0.55]] : [[-0.48, sy - 1.0, 0.1], [0.48, sy - 1.0, 0.1]];
    L = L || dh[0]; R = R || dh[1];
    var hands = {};
    [[-1, L, 'L'], [1, R, 'R']].forEach(function (q) {
      var S = V(0.36 * q[0], sy, 0), H = V(q[1][0], q[1][1], q[1][2]), E = S.clone().add(H).multiplyScalar(0.5).add(V(0.14 * q[0], -0.12, -0.06));
      w.add(rod(S, E, 0.1, cl)); w.add(rod(E, H, o.han ? 0.1 : 0.085, cl, o.han ? 0.17 : 0.09));
      var hd = add(new T.SphereGeometry(0.095, 12, 10), sk, H.x, H.y, H.z); if (o['palm' + q[2]]) hd.scale.set(1.1, 1.35, 0.5);
      hands[q[2]] = H;
      if (o.hansam) { /* 한삼: 손끝에 달린 긴 흰 천이 물결침 */
        var hp = []; for (var hi = 0; hi <= 12; hi++) { var u = hi / 12; hp.push(V(H.x + q[0] * u * 0.9, H.y - u * 1.1 + Math.sin(u * 7 + q[0]) * 0.15, H.z + Math.cos(u * 5) * 0.2)) }
        w.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(hp), 40, 0.09, 8), mat(0xFFFFFF, { roughness: 0.7 })));
      }
    });
    if (o.scale) w.scale.setScalar(o.scale);
    return { g: w, hy: hy, sy: sy, hand: hands, mouth: mouth };
  }
  /* 판소리 부채: 접은 것(막대)과 편 것(부챗살이 보이는 반원). 손잡이가 원점, 위(+y)로 펼쳐짐 */
  function fan(open, r) {
    var f = new T.Group(), rib = mat(0x6B4426, { roughness: 0.6 });
    if (!open) { f.add(rod(V(0, 0, 0), V(0, r, 0), 0.05, rib, 0.075)); return f }
    var a0 = Math.PI / 2 - 1.15, al = 2.3;
    f.add(new T.Mesh(new T.RingGeometry(r * 0.32, r, 28, 1, a0, al), mat(0xF6E2B8, { roughness: 0.8, side: T.DoubleSide })));
    var bd = new T.Mesh(new T.RingGeometry(r * 0.8, r * 0.88, 28, 1, a0, al), mat(0x8E2F45, { side: T.DoubleSide })); bd.position.z = 0.006; f.add(bd);
    for (var i = 0; i <= 9; i++) { var a = a0 + al * i / 9; f.add(rod(V(0, 0, 0.012), V(Math.cos(a) * r, Math.sin(a) * r, 0.012), 0.011, rib)) }
    return f;
  }
  function note(x, y, z, c, s) {
    var n = new T.Group(), m = mat(c || 0x6B3F86, { roughness: 0.4 });
    var hd = new T.Mesh(new T.SphereGeometry(0.13, 14, 10), m); hd.scale.set(1.3, 0.95, 0.6); hd.rotation.z = 0.4; n.add(hd);
    n.add(rod(V(0.14, 0.02, 0), V(0.14, 0.6, 0), 0.025, m)); n.add(rod(V(0.14, 0.6, 0), V(0.34, 0.36, 0), 0.03, m));
    n.position.set(x, y, z); if (s) n.scale.setScalar(s); return n;
  }
  /* 말풍선: 흰 타원 + 꼬리 + 글줄 */
  function bubble(lines, tail) {
    var b = new T.Group(), wh = mat(0xFFFFFF, { roughness: 0.6 }), e = new T.Mesh(new T.SphereGeometry(0.55, 24, 14), wh); e.scale.set(1, 0.62, 0.2); b.add(e);
    var tl = new T.Mesh(new T.ConeGeometry(0.12, 0.38, 10), wh); tl.position.set(0.25 * (tail || 1), -0.38, 0); tl.rotation.z = 0.6 * (tail || 1); b.add(tl);
    for (var i = 0; i < (lines || 0); i++) { var l = 0.62 - i * 0.14; b.add(rod(V(-l / 2, 0.12 - i * 0.12, 0.11), V(l / 2, 0.12 - i * 0.12, 0.11), 0.022, mat(0x2A2140))) }
    return b;
  }
  /* 소리북: 옆으로 누운 붉은 통, 양쪽 가죽, 쇠못 */
  function sbuk() {
    var b = new T.Group(), body = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.56, 30), mat(0xB8402F, { roughness: 0.5 })); body.rotation.z = Math.PI / 2; b.add(body);
    [-1, 1].forEach(function (sd) {
      var hd = new T.Mesh(new T.CylinderGeometry(0.53, 0.53, 0.04, 30), mat(0xF3E3C0, { roughness: 0.85 })); hd.rotation.z = Math.PI / 2; hd.position.x = 0.29 * sd; b.add(hd);
      for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, t = new T.Mesh(new T.SphereGeometry(0.03, 6, 5), mat(0xE2B44A, { metalness: 0.5, roughness: 0.3 })); t.position.set(0.25 * sd, Math.sin(a) * 0.5, Math.cos(a) * 0.5); b.add(t) }
    });
    return b;
  }
  function mat2(w, d, c) { var m = new T.Mesh(new T.BoxGeometry(w, 0.05, d), mat(c || 0xE2C98C, { roughness: 0.9 })); m.position.y = 0.025; return m }
  function mstand(x, z, ry) {
    var s = new T.Group(), k = mat(0x2A2140, { roughness: 0.5 }); s.add(rod(V(0, 0, 0), V(0, 1.55, 0), 0.03, k));
    var bd = new T.Mesh(new T.BoxGeometry(0.62, 0.42, 0.03), k); bd.position.set(0, 1.7, 0); bd.rotation.x = -0.55; s.add(bd);
    s.position.set(x, 0, z); s.rotation.y = ry || 0; return s;
  }
  function face(o, x, z) { o.lookAt(x, o.position.y, z) }

  /* 판소리 ① 소리꾼: 갓·옥색 두루마기, 접은 부채, 노래하는 입 */
  function sorikkun(g) {
    var p = fig({ pose: 'stand', han: 1, gat: 1, sing: 1, c: 0xCFE3DA, R: [0.62, 2.25, 0.55], L: [-0.6, 1.6, 0.4], palmL: 1 });
    var f = fan(false, 0.75); f.position.set(0.62, 2.2, 0.55); f.rotation.z = -0.35; p.g.add(f);
    p.g.add(note(-0.75, 2.95, 0.5)); p.g.add(note(-1.15, 3.35, 0.4, 0x3E8E6B, 0.8));
    p.g.position.y = -1.95; g.add(p.g);
    return { labels: [pin('갓', p.g, -0.85, 3.25, 0), pin('접은 부채', p.g, 1.25, 2.85, 0.6), pin('두루마기', p.g, -0.55, 0.7, 0.5)], floor: -1.95, ry: -0.2 };
  }
  /* ② 아니리: 손을 펴고 말하듯 이야기 */
  function aniri(g) {
    var p = fig({ pose: 'stand', han: 1, gat: 1, sing: 0, c: 0xCFE3DA, L: [-0.88, 2.05, 0.62], palmL: 1, R: [0.5, 1.3, 0.25] });
    var f = fan(false, 0.7); f.position.set(0.5, 1.28, 0.28); f.rotation.z = Math.PI - 0.15; p.g.add(f);
    var b = bubble(3, 1); b.position.set(-0.95, 3.45, 0.35); p.g.add(b);
    p.g.position.y = -1.95; g.add(p.g);
    return { labels: [pin('말로 이야기해요', p.g, -0.95, 4.0, 0.4), pin('편 손', p.g, -1.15, 1.75, 0.65)], floor: -1.95, ry: -0.1 };
  }
  /* ③ 발림: 부채를 펴고 크게 몸짓 */
  function ballim(g) {
    var p = fig({ pose: 'stand', han: 1, gat: 1, sing: 1, c: 0xCFE3DA, R: [0.78, 3.05, 0.35], L: [-1.05, 2.25, 0.3], palmL: 1 });
    var f = fan(true, 0.9); f.position.set(0.78, 3.0, 0.38); f.rotation.z = -0.45; p.g.add(f);
    p.g.rotation.z = 0.06; p.g.position.set(-0.15, -1.95, 0); g.add(p.g);
    return { labels: [pin('펼친 부채', p.g, 1.3, 3.75, 0.4), pin('크게 벌린 팔', p.g, -1.2, 2.6, 0.3)], floor: -1.95, ry: -0.15 };
  }
  /* 고수 자리(④ 고수, ⑤ 추임새 같이 씀): 돗자리에 앉은 사람과 소리북 */
  function gosuSeat(g, up) {
    var s = new T.Group(); s.add(mat2(3.0, 2.3));
    var p = fig({ pose: 'floor', han: 1, gat: 1, sing: !!up, c: 0xCBD5E6, L: up ? [-0.6, 2.35, 0.35] : [-0.6, 0.72, 0.95], palmL: 1, R: [0.62, 1.45, 0.85] });
    s.add(p.g);
    var bk = sbuk(); bk.scale.setScalar(0.85); bk.position.set(-0.3, 0.47, 1.05); s.add(bk);
    s.add(rod(V(0.62, 1.45, 0.85), V(0.05, 0.9, 1.05), 0.028, mat(0x6B4426))); /* 북채 */
    s.scale.setScalar(1.3); s.position.y = -1.65; g.add(s);
    return { s: s, p: p };
  }
  function gosu(g) {
    var q = gosuSeat(g, false);
    return { labels: [pin('소리북', q.s, -1.05, 1.15, 1.05), pin('북채', q.s, 1.0, 1.7, 0.85), pin('돗자리', q.s, 1.25, 0.05, 0.95)], floor: -1.65, ry: -0.45, cam: [1.5, 3.2, 10.6], look: [0, -0.2, 0] };
  }
  function chuimsae(g) {
    var q = gosuSeat(g, true), b = bubble(0, -1); b.position.set(-1.25, 3.0, 0.3); q.s.add(b);
    return { labels: [pin('얼씨구!', q.s, -1.25, 3.0, 0.45), pin('고수', q.s, 1.0, 1.9, 0.2), pin('소리북', q.s, -1.05, 0.55, 1.3)], floor: -1.65, ry: -0.3, cam: [1.5, 3.2, 10.6], look: [0, -0.1, 0] };
  }

  /* 목소리 21 ① 독창(아리아): 조명 아래 혼자 노래 */
  function aria(g) {
    var s = new T.Group(), st = new T.Mesh(new T.CylinderGeometry(1.6, 1.7, 0.22, 40), mat(0x6B3F86, { roughness: 0.6 })); st.position.y = 0.11; s.add(st);
    var p = fig({ pose: 'stand', dress: 1, bun: 1, sing: 1, c: 0xB23A5E, L: [-0.08, 2.05, 0.38], R: [0.8, 2.15, 0.5], palmR: 1 }); p.g.position.y = 0.22; s.add(p.g);
    var lt = new T.Mesh(new T.ConeGeometry(1.5, 4.6, 32, 1, true), new T.MeshBasicMaterial({ color: 0xFFE7A0, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide })); lt.position.y = 2.5; s.add(lt);
    s.add(note(-0.85, 3.15, 0.5)); s.add(note(-1.3, 3.6, 0.3, 0x3E8E6B, 0.8));
    s.scale.setScalar(0.88); s.position.y = -2.0; g.add(s);
    return { labels: [pin('혼자 노래(독창)', s, 1.45, 2.85, 0.4), pin('무대 조명', s, -1.3, 4.3, 0)], floor: -2.0, ry: -0.15 };
  }
  var CLOTH = [0x6B3F86, 0x3E8E6B, 0xC0503A, 0x2F6DB5, 0xD4A325];
  /* ② 합창: 층계에 세 줄로 선 여러 사람 */
  function choir(g) {
    var s = new T.Group(), rs = mat(0xB98450, { roughness: 0.7 });
    [[0, 1.0, 0], [1, 0.2, 0.32], [2, -0.6, 0.64]].forEach(function (r) {
      var bx = new T.Mesh(new T.BoxGeometry(5.2, 0.32 * (r[0] + 1), 0.8), rs); bx.position.set(0, 0.16 * (r[0] + 1) - 0.32, r[1]); if (r[0]) s.add(bx);
      var n = 5 + r[0];
      for (var i = 0; i < n; i++) { var p = fig({ pose: 'stand', sing: 1, c: 0x6B3F86, c2: 0x2A2140, scale: 0.4, L: [-0.15, 1.95, 0.45], R: [0.15, 1.95, 0.45] }); p.g.position.set((i - (n - 1) / 2) * 0.72, r[2], r[1]); s.add(p.g) }
    });
    s.add(note(-2.0, 2.4, 0)); s.add(note(1.6, 2.55, -0.3, 0x3E8E6B)); s.add(note(2.4, 2.2, 0, 0xC0503A));
    s.position.y = -1.6; g.add(s);
    return { labels: [pin('앞줄', s, -2.3, 0.7, 1.0), pin('가운데 줄', s, 2.75, 1.05, 0.2), pin('뒷줄', s, -0.3, 2.4, -0.6)], floor: -1.6, ry: -0.2 };
  }
  /* ③ 제창: 한 줄로 서서 모두 같은 음 */
  function unison(g) {
    var s = new T.Group();
    for (var i = 0; i < 5; i++) { var p = fig({ pose: 'stand', sing: 1, c: CLOTH[i], scale: 0.55 }); p.g.position.x = (i - 2) * 0.95; s.add(p.g); s.add(note((i - 2) * 0.95 - 0.1, 2.15, 0, 0x6B3F86, 0.85)) }
    s.add(rod(V(-2.3, 2.12, -0.05), V(2.3, 2.12, -0.05), 0.015, mat(0x6B3F86, { transparent: true, opacity: 0.45 })));
    s.position.y = -1.9; g.add(s);
    return { labels: [pin('모두 같은 높이의 음', s, 0, 3.05, 0), pin('여러 사람', s, -2.2, 0.4, 0.3)], floor: -1.9, ry: -0.15 };
  }
  /* ④ 중창: 세 사람이 서로 다른 높이 */
  function smallgroup(g) {
    var s = new T.Group(), H = [[0xC0503A, 3.25, '높은 소리'], [0x3E8E6B, 2.65, '가운데 소리'], [0x2F6DB5, 2.05, '낮은 소리']];
    H.forEach(function (h, i) { var p = fig({ pose: 'stand', sing: 1, c: h[0], scale: 0.62 }); p.g.position.x = (i - 1) * 1.7; s.add(p.g); s.add(note((i - 1) * 1.7 + 0.3, h[1], 0, h[0])) });
    s.position.y = -1.95; g.add(s);
    return { labels: H.map(function (h, i) { return pin(h[2], s, (i - 1) * 1.7 + 0.45, h[1] + 0.9, 0) }), floor: -1.95, ry: -0.1, cam: [1.2, 3.0, 10.0], look: [0, -0.2, 0] };
  }
  /* ⑤ 돌림노래: 두 모둠이 시간 차로 같은 노래 */
  function round(g) {
    var s = new T.Group(), A = 0x3E8E6B, B = 0xD4A325;
    [[-1.85, A], [-1.0, A], [1.0, B], [1.85, B]].forEach(function (q) { var p = fig({ pose: 'stand', sing: 1, c: q[1], scale: 0.5 }); p.g.position.x = q[0]; s.add(p.g) });
    [0, 1, 2, 3].forEach(function (i) { s.add(note(-2.3 + i * 0.6, 2.05 + [0, 0.25, 0.45, 0.2][i], 0, A, 0.75)); if (i < 3) s.add(note(0.75 + i * 0.6, 2.05 + [0, 0.25, 0.45][i], 0, B, 0.75)) });
    var ar = new T.Mesh(new T.TorusGeometry(0.75, 0.05, 8, 40, Math.PI * 0.85), mat(0x6B3F86)); ar.position.set(0, 2.25, 0); ar.rotation.z = Math.PI * 0.08; s.add(ar);
    var hd = new T.Mesh(new T.ConeGeometry(0.13, 0.28, 12), mat(0x6B3F86)); hd.position.set(0.72, 2.12, 0); hd.rotation.z = Math.PI; s.add(hd);
    s.position.y = -1.9; g.add(s);
    return { labels: [pin('먼저 시작', s, -1.45, 3.35, 0), pin('뒤따라 시작', s, 1.45, 3.1, 0)], floor: -1.9, ry: -0.1 };
  }

  /* 합주 20: 연주자들은 앞쪽 한 점(CZ)을 중심으로 반원으로 앉음. 뒷줄은 반원 모양 단 위 */
  var BZ = 1.4;
  function arcRiser(s, r0, r1, h, deg) {
    var sh = new T.Shape(), A0 = (-deg - 90) * Math.PI / 180, A1 = (deg - 90) * Math.PI / 180;
    sh.absarc(0, 0, r1, A0, A1, false); sh.absarc(0, 0, r0, A1, A0, true);
    var m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 40 }), mat(0xB98450, { roughness: 0.7 }));
    m.rotation.x = Math.PI / 2; m.position.set(0, h, BZ); s.add(m);
  }
  function band(s, rows, sc) {
    rows.forEach(function (r) {
      var n = r.ins.length, y = r.y || 0;
      if (y) arcRiser(s, r.r - 0.5, r.r + 0.5, y, (n - 1) / 2 * r.step + 10);
      r.ins.forEach(function (ins, i) {
        var a = (i - (n - 1) / 2) * r.step * Math.PI / 180, p = fig({ pose: 'chair', ins: ins, c: r.c, scale: sc });
        p.g.position.set(Math.sin(a) * r.r, y, -Math.cos(a) * r.r + BZ); p.g.rotation.y = -a; s.add(p.g);
      });
    });
  }
  function at2(r, deg) { var a = deg * Math.PI / 180; return [Math.sin(a) * r, -Math.cos(a) * r + BZ] }
  /* ① 실내악: 네 사람(바이올린 둘·비올라·첼로) */
  function chamber(g) {
    var s = new T.Group(), P = [['vln', -60, '바이올린'], ['vln', -20, '바이올린'], ['vla', 20, '비올라'], ['vc', 60, '첼로']], out = [];
    P.forEach(function (q, i) {
      var a = q[1] * Math.PI / 180, x = Math.sin(a) * 1.9, z = -Math.cos(a) * 1.9 + BZ + 0.4, p = fig({ pose: 'chair', ins: q[0], c: CLOTH[i], scale: 0.72 });
      p.g.position.set(x, 0, z); p.g.rotation.y = -a; s.add(p.g);
      var ms = mstand(x + Math.sin(a) * -0.75, z + Math.cos(a) * 0.75, -a + Math.PI); ms.scale.setScalar(0.72); s.add(ms);
      out.push([q[2], x, 2.0 + (i % 2) * 0.42, z]);
    });
    s.position.y = -1.6; g.add(s);
    return { labels: out.map(function (l) { return pin(l[0], s, l[1], l[2], l[3]) }), floor: -1.6, ry: -0.1, cam: [1.0, 3.8, 9.2], look: [0, -0.5, 0] };
  }
  /* ② 협주곡: 앞에 선 독주자 + 뒤의 오케스트라 */
  function concerto(g) {
    var s = new T.Group();
    band(s, [{ ins: ['vln', 'vln', 'vla', 'vla', 'vc', 'vc'], r: 1.7, step: 21, c: 0x5C5470 }, { ins: ['fl', 'cl', 'tp', 'hn', 'tu'], r: 2.6, step: 17, c: 0x5C5470, y: 0.25 }], 0.42);
    var p = fig({ pose: 'stand', ins: 'vln', dress: 1, bun: 1, c: 0xC0503A, scale: 0.68 }); p.g.position.set(0.75, 0, 1.95); p.g.rotation.y = -0.25; s.add(p.g);
    var cd = fig({ pose: 'stand', ins: 'baton', c: 0x2A2140, scale: 0.55 }); cd.g.position.set(-0.35, 0, 1.55); cd.g.rotation.y = Math.PI; s.add(cd.g);
    s.position.y = -1.6; g.add(s);
    return { labels: [pin('독주자', s, 1.55, 1.9, 1.95), pin('오케스트라', s, 0.3, 2.15, -1.2), pin('지휘자', s, -1.15, 1.8, 1.55)], floor: -1.6, ry: -0.12, cam: [1.0, 4.0, 9.4], look: [0, -0.6, -0.2] };
  }
  /* ③ 오케스트라: 지휘자 + 현악·목관·금관 */
  function orchestra(g) {
    var s = new T.Group();
    band(s, [{ ins: ['vln', 'vln', 'vln', 'vla', 'vla', 'vc', 'vc'], r: 1.6, step: 22, c: 0xC98B4A },
      { ins: ['fl', 'fl', 'cl', 'cl', 'cl', 'fl'], r: 2.4, step: 17, c: 0x3E8E6B, y: 0.22 },
      { ins: ['hn', 'tp', 'tp', 'tu', 'hn'], r: 3.2, step: 15, c: 0xD4A325, y: 0.44 }], 0.38);
    var cd = fig({ pose: 'stand', ins: 'baton', c: 0x2A2140, scale: 0.5 }); cd.g.position.set(0, 0, BZ + 0.15); cd.g.rotation.y = Math.PI; s.add(cd.g);
    s.position.y = -1.5; g.add(s);
    return { labels: [pin('지휘자', s, 0.75, 1.55, BZ + 0.2), pin('현악기', s, -1.75, 1.2, 0.6), pin('목관악기', s, 2.25, 1.55, 0.2), pin('금관악기', s, 2.55, 2.05, -1.0)], floor: -1.5, ry: -0.1, cam: [0.8, 4.8, 9.2], look: [0, -0.9, -0.6] };
  }
  /* ④ 관악합주: 관악기만 모인 합주 */
  function windband(g) {
    var s = new T.Group();
    band(s, [{ ins: ['fl', 'cl', 'cl', 'cl', 'fl'], r: 1.7, step: 24, c: 0x3E8E6B }, { ins: ['tp', 'tp', 'hn', 'hn', 'tu'], r: 2.6, step: 19, c: 0xD4A325, y: 0.25 }], 0.48);
    s.position.y = -1.6; g.add(s);
    var t = at2(1.7, 0), tp = at2(2.6, -38), hn = at2(2.6, 9.5), tu = at2(2.6, 38);
    return { labels: [pin('클라리넷', s, t[0], 1.55, t[1]), pin('트럼펫', s, tp[0] - 0.3, 2.2, tp[1]), pin('호른', s, hn[0], 2.25, hn[1]), pin('튜바', s, tu[0] + 0.3, 2.35, tu[1])], floor: -1.6, ry: -0.1, cam: [1.0, 4.0, 9.4], look: [0, -0.6, -0.2] };
  }

  /* ── 감상실(w01-w25) 그림: 발레·오페라·뮤지컬·탈춤·풍물 장면과 물건 ── */
  function lab(s, a) { return a.map(function (q) { return pin(q[0], s, q[1], q[2], q[3]) }) }
  function put(g, s, y, sc) { if (sc) s.scale.setScalar(sc); s.position.y = y; g.add(s); return s }
  function mini(fn, sc) { var i = new T.Group(), o = new T.Group(); fn(i); o.add(i); o.scale.setScalar(sc); return o }
  function tubeP(pts, r, m) { return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 64, r, 8), m) }
  function mesh(geo, m, x, y, z) { var o = new T.Mesh(geo, m); o.position.set(x || 0, y || 0, z || 0); return o }
  function floor3(s, w, d, c) { s.add(mesh(new T.BoxGeometry(w, 0.24, d), mat(c || 0x9A6540, { roughness: 0.6 }), 0, -0.12, 0)) }
  function curtains(s, w, h, open, z) {
    var m = mat(0xB0283A, { roughness: 0.7 });
    [-1, 1].forEach(function (sd) { var cw = w / 2 * (1 - open), n = Math.max(2, Math.round(cw / 0.24)); for (var i = 0; i < n; i++) s.add(mesh(new T.CylinderGeometry(0.14, 0.14, h, 10), m, sd * (w / 2 - (i + 0.5) * cw / n), h / 2, z)) });
    s.add(mesh(new T.BoxGeometry(w + 0.3, 0.42, 0.32), m, 0, h, z));
  }
  function spot(s, x, z, h, r) { var c = mesh(new T.ConeGeometry(r, h, 32, 1, true), new T.MeshBasicMaterial({ color: 0xFFE7A0, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide }), x, h / 2, z); s.add(c); return c }
  function footp(s, x, z, ry, c) { var f = new T.Group(), m = mat(c || 0x6B3F86, { roughness: 0.6 }), a = mesh(new T.SphereGeometry(0.12, 12, 8), m); a.scale.set(0.75, 0.15, 1.3); f.add(a); var b = mesh(new T.SphereGeometry(0.08, 10, 8), m, 0, 0, -0.24); b.scale.set(0.9, 0.15, 0.8); f.add(b); f.position.set(x, 0.02, z); f.rotation.y = ry || 0; s.add(f) }
  function frame(w, h, c, c2) {
    var f = new T.Group(); f.add(mesh(new T.BoxGeometry(w + 0.16, h + 0.16, 0.08), mat(0xC99A3A, { roughness: 0.35, metalness: 0.4 })));
    f.add(mesh(new T.PlaneGeometry(w, h), mat(c, { roughness: 0.9 }), 0, 0, 0.045));
    var sun = mesh(new T.CircleGeometry(Math.min(w, h) * 0.18, 20), mat(c2 || 0xFFFFFF), w * 0.18, h * 0.15, 0.05); f.add(sun);
    var hill = mesh(new T.CircleGeometry(w * 0.45, 24, 0, Math.PI), mat(0x3E8E6B), -w * 0.1, -h / 2, 0.048); f.add(hill); return f;
  }
  function clockF(r) {
    var c = new T.Group(); c.add(mesh(new T.CylinderGeometry(r, r, 0.12, 48), mat(0xFFFFFF, { roughness: 0.5 })).rotateX(Math.PI / 2));
    var rim = mesh(new T.TorusGeometry(r, r * 0.07, 10, 48), mat(0x6B3F86, { roughness: 0.4 })); c.add(rim);
    for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2, t = mesh(new T.BoxGeometry(r * 0.05, r * (i % 3 ? 0.1 : 0.18), 0.03), mat(0x2A2140), Math.sin(a) * r * 0.82, Math.cos(a) * r * 0.82, 0.07); t.rotation.z = -a; c.add(t) }
    c.add(mesh(new T.BoxGeometry(r * 0.08, r * 0.55, 0.03), mat(0x2A2140), 0, r * 0.27, 0.09)); c.add(mesh(new T.BoxGeometry(r * 0.05, r * 0.75, 0.03), mat(0xC0503A), 0, r * 0.37, 0.11));
    c.add(mesh(new T.SphereGeometry(r * 0.06, 10, 8), mat(0x2A2140), 0, 0, 0.1)); return c;
  }
  function starG(r, c, d) { var sh = new T.Shape(); for (var i = 0; i < 10; i++) { var a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; i ? sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, Math.sin(a) * rr) } var m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: d || 0.2, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }), mat(c || 0xF2C230, { roughness: 0.35, metalness: 0.2 })); return m }
  function houseG(w, h, d, c, rows) {
    var b = new T.Group(); b.add(mesh(new T.BoxGeometry(w, h, d), mat(c || 0xF2E2C4, { roughness: 0.8 }), 0, h / 2, 0));
    var rf = mesh(new T.ConeGeometry(Math.max(w, d) * 0.75, h * 0.45, 4), mat(0xC0503A, { roughness: 0.6 }), 0, h + h * 0.22, 0); rf.rotation.y = Math.PI / 4; rf.scale.z = d / w; b.add(rf);
    var nr = rows || 2, nc = Math.max(2, Math.round(w / 0.55));
    for (var i = 0; i < nr; i++) for (var j = 0; j < nc; j++) b.add(mesh(new T.BoxGeometry(0.26, 0.3, 0.03), mat(0x2F6DB5, { roughness: 0.3 }), (j - (nc - 1) / 2) * w / nc, h * (i + 0.6) / (nr + 0.3), d / 2 + 0.01));
    return b;
  }
  function bookG(w, h, c) { var b = new T.Group(), cv = mat(c || 0x6B3F86, { roughness: 0.6 }), pg = mat(0xFFFDF5, { roughness: 0.9 });
    [-1, 1].forEach(function (sd) { var p = mesh(new T.BoxGeometry(w / 2, 0.05, h), pg, sd * w / 4, 0.06, 0); p.rotation.z = -sd * 0.12; b.add(p); var k = mesh(new T.BoxGeometry(w / 2 + 0.06, 0.03, h + 0.06), cv, sd * w / 4, 0.02, 0); k.rotation.z = -sd * 0.12; b.add(k);
      for (var i = 0; i < 4; i++) { var l = mesh(new T.BoxGeometry(w * 0.32, 0.01, 0.03), mat(0x9A8FB0), sd * w / 4, 0.09 + Math.abs(sd) * 0.0, -h * 0.3 + i * h * 0.2); l.rotation.z = -sd * 0.12; b.add(l) } });
    return b }
  function sheetG(w, h) { var s = new T.Group(); s.add(mesh(new T.BoxGeometry(w, h, 0.02), mat(0xFFFDF5, { roughness: 0.9 }))); for (var i = 0; i < 5; i++) s.add(mesh(new T.BoxGeometry(w * 0.8, 0.015, 0.01), mat(0x2A2140), 0, h * 0.3 - i * h * 0.09, 0.015)); s.add(note(-w * 0.2, -h * 0.25, 0.02, 0x2A2140, 0.4)); s.add(note(w * 0.1, -h * 0.3, 0.02, 0x2A2140, 0.4)); return s }
  function wreath(r) { var w = new T.Group(), lf = mat(0x3E8E6B, { roughness: 0.5 }); w.add(mesh(new T.TorusGeometry(r, 0.04, 8, 40), mat(0x6B4426)));
    for (var i = 0; i < 26; i++) { var a = i / 26 * Math.PI * 2, l = mesh(new T.SphereGeometry(0.13, 10, 8), lf, Math.cos(a) * r, Math.sin(a) * r, 0); l.scale.set(0.45, 1.0, 0.25); l.rotation.z = a + (i % 2 ? 0.6 : -0.6); w.add(l) } return w }
  function flagP(h, c) { var f = new T.Group(); f.add(rod(V(0, 0, 0), V(0, h, 0), 0.04, mat(0x6B4426))); var fl = mesh(new T.PlaneGeometry(0.9, 0.6, 8, 1), mat(c, { side: T.DoubleSide, roughness: 0.7 }), 0.47, h - 0.35, 0); var pa = fl.geometry.attributes.position; for (var i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 5) * 0.06); f.add(fl); f.add(mesh(new T.SphereGeometry(0.07, 10, 8), mat(0xE2B44A), 0, h, 0)); return f }
  function sparkle(x, y, z, c) { var o = mesh(new T.OctahedronGeometry(0.11), mat(c || 0xF2C230, { roughness: 0.3, emissive: 0x553300 }), x, y, z); o.scale.y = 1.6; return o }
  var PINK = 0xF6C9D6, WHITE = 0xFFFFFF;

  function arrange(g) {
    var s = new T.Group(), pn = mini(piano, 0.4); pn.position.set(-1.85, 0.9, 0); s.add(pn);
    var ar = rod(V(-0.75, 0.95, 0), V(0.1, 0.95, 0), 0.06, mat(0x6B3F86)); s.add(ar); var ah = mesh(new T.ConeGeometry(0.16, 0.32, 12), mat(0x6B3F86), 0.25, 0.95, 0); ah.rotation.z = -Math.PI / 2; s.add(ah);
    var v = mini(violin, 0.3); v.position.set(0.95, 1.55, 0); s.add(v); var t = mini(trumpet, 0.3); t.position.set(2.0, 1.6, 0); s.add(t); var d = mini(timpani, 0.28); d.position.set(1.5, 0.45, 0.2); s.add(d);
    put(g, s, -1.7);
    return { labels: lab(s, [['피아노 곡', -1.85, 2.0, 0], ['여러 악기로', 1.45, 2.35, 0]]), floor: -1.7, ry: -0.1 };
  }
  function automaton(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', dress: 1, c: 0x2F6DB5, bun: 1 }); s.add(p.g);
    [-0.17, 0.17].forEach(function (x) { p.g.add(mesh(new T.SphereGeometry(0.07, 10, 8), mat(0xF08A9A), x, p.hy - 0.06, 0.25)) });
    var key = new T.Group(); key.add(rod(V(0, 0, 0), V(0, 0, -0.45), 0.04, mat(0xE2B44A, { metalness: 0.5, roughness: 0.3 })));
    [-1, 1].forEach(function (sd) { var r = mesh(new T.TorusGeometry(0.17, 0.045, 8, 20), mat(0xE2B44A, { metalness: 0.5, roughness: 0.3 }), sd * 0.2, 0, -0.5); r.rotation.y = Math.PI / 2; key.add(r) });
    key.position.set(0, 2.1, -0.3); p.g.add(key);
    put(g, s, -1.95);
    return { labels: lab(s, [['태엽 열쇠', 0.75, 2.3, -0.7], ['인형', -0.85, 2.85, 0]]), floor: -1.95, ry: 0.9 };
  }
  function ballS(g) {
    var s = new T.Group(), a = fig({ pose: 'stand', dress: 1, bun: 1, c: 0x7FB3E6, R: [0.42, 2.35, 0.25], L: [-0.2, 2.2, 0.4], scale: 0.62 }), b = fig({ pose: 'stand', c: 0x2A2140, L: [-0.42, 2.35, 0.25], R: [0.2, 2.2, 0.4], scale: 0.62 });
    a.g.position.set(-0.45, 0, 0); a.g.rotation.y = 1.2; b.g.position.set(0.45, 0, 0); b.g.rotation.y = -1.2; s.add(a.g); s.add(b.g);
    var ch = new T.Group(), gl = mat(0xF2D27A, { roughness: 0.25, metalness: 0.5 }); ch.add(mesh(new T.TorusGeometry(0.75, 0.04, 8, 40), gl).rotateX(Math.PI / 2));
    for (var i = 0; i < 10; i++) { var an = i / 10 * Math.PI * 2; ch.add(mesh(new T.SphereGeometry(0.09, 10, 8), mat(0xFFF6D0, { emissive: 0x997733 }), Math.cos(an) * 0.75, -0.15, Math.sin(an) * 0.75)) }
    ch.add(rod(V(0, 0, 0), V(0, 0.9, 0), 0.03, gl)); ch.add(mesh(new T.SphereGeometry(0.2, 14, 10), mat(0xFFF6D0, { emissive: 0x997733 }), 0, -0.2, 0)); ch.position.y = 2.85; s.add(ch);
    floor3(s, 4.4, 2.6, 0xC9955E); put(g, s, -1.75);
    return { labels: lab(s, [['샹들리에', 1.3, 3.2, 0], ['춤추는 한 쌍', -1.7, 1.2, 0.4]]), floor: -1.75, ry: -0.2 };
  }
  function ballerino(g) {
    var s = new T.Group(), p = fig({ pose: 'dance', c: 0x2F6DB5, leg: 0xEEEAF5, shoe: 0xFFFFFF, LL: [-0.2, 1.55, 1.15], RL: [0.2, 1.35, -1.05], L: [-0.85, 3.2, 0.2], R: [0.85, 3.2, 0.2] });
    p.g.position.y = 0.3; s.add(p.g);
    [0.15, 0.3, 0.45].forEach(function (y, i) { s.add(rod(V(-0.5 + i * 0.5, y - 0.4, 0), V(-0.5 + i * 0.5, y, 0), 0.025, mat(0x9A8FB0))) });
    put(g, s, -1.95, 0.92);
    return { labels: lab(s, [['높이 뛰기', -0.2, 0.5, 1.6], ['쭉 뻗은 다리', 0.3, 1.2, -1.7]]), floor: -1.95, ry: 1.45, spin: false };
  }
  function marquee(s, w) {
    var m = new T.Group(); m.add(mesh(new T.BoxGeometry(w, 0.85, 0.22), mat(0xC0503A, { roughness: 0.5 })));
    m.add(mesh(new T.BoxGeometry(w - 0.3, 0.5, 0.05), mat(0xFFF6E2), 0, 0, 0.12));
    for (var i = 0; i < 2; i++) m.add(mesh(new T.BoxGeometry(w * 0.6 - i * w * 0.2, 0.06, 0.02), mat(0x2A2140), 0, 0.08 - i * 0.16, 0.15));
    var n = Math.round(w / 0.22); for (var j = 0; j < n; j++) [-0.38, 0.38].forEach(function (y) { m.add(mesh(new T.SphereGeometry(0.045, 8, 6), mat(0xFFF2A8, { emissive: 0xAA8800 }), -w / 2 + 0.11 + j * (w - 0.22) / (n - 1), y, 0.13)) });
    s.add(m); return m;
  }
  function theatre(s, w) { var b = houseG(w, 1.9, 1.2, 0xE8D7F0, 2); b.children[1].visible = false; s.add(b); var d = mesh(new T.BoxGeometry(0.7, 0.9, 0.05), mat(0x6B3F86), 0, 0.45, 0.62); s.add(d); var mq = marquee(s, w * 0.9); mq.position.set(0, 2.25, 0.4); return mq }
  function broadway(g) {
    var s = new T.Group(); theatre(s, 2.4);
    [[-2.2, 3.6, 0x9A8FB0], [-1.4, 4.4, 0x7F77A0], [1.5, 4.0, 0x8C84B0], [2.3, 3.2, 0x9A8FB0]].forEach(function (q) { var b = houseG(0.75, q[1], 0.7, q[2], 6); b.children[1].visible = false; b.position.set(q[0], 0, -0.8); s.add(b) });
    put(g, s, -1.8, 0.95);
    return { labels: lab(s, [['극장 간판', 0, 3.0, 0.5], ['높은 빌딩', 2.2, 3.6, -0.8]]), floor: -1.8, ry: -0.1 };
  }
  function choreo(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', c: 0xC0503A, L: [-1.0, 2.6, 0.2], R: [0.95, 2.2, 0.3], scale: 0.7 }); p.g.position.set(-1.2, 0, -0.3); s.add(p.g);
    var pts = [[-0.3, 0.7], [0.4, 0.3], [1.0, 0.8], [1.7, 0.3]];
    pts.forEach(function (q, i) { footp(s, q[0] - 0.1, q[1], -0.6 + i * 0.4, 0xC0503A); footp(s, q[0] + 0.12, q[1] - 0.15, -0.6 + i * 0.4, 0xC0503A); if (i < 3) { var a = V(q[0] + 0.15, 0.03, q[1]), b = V(pts[i + 1][0] - 0.15, 0.03, pts[i + 1][1]); for (var k = 0; k < 3; k++) s.add(rod(a.clone().lerp(b, k / 3), a.clone().lerp(b, k / 3 + 0.18), 0.025, mat(0x6B3F86))) } });
    floor3(s, 4.6, 2.6, 0xD9B98F); put(g, s, -1.7);
    return { labels: lab(s, [['발자국 순서', 0.9, 0.35, 1.0], ['뻗은 팔', -1.95, 2.25, -0.2]]), floor: -1.7, ry: -0.1, rx: 0.35 };
  }
  function colorscreen(g) {
    var s = new T.Group(), tv = mat(0x8E5A34, { roughness: 0.5 }); s.add(mesh(new T.BoxGeometry(3.6, 2.6, 1.2), tv, 0, 1.6, 0));
    var gr = [0x555555, 0x777777, 0x999999], rb = [0xE8443A, 0xF39A2B, 0xF2D33C, 0x4FB36B, 0x3E7FD6, 0x7B4FC0];
    for (var i = 0; i < 3; i++) s.add(mesh(new T.PlaneGeometry(1.4, 0.68), mat(gr[i], { roughness: 0.4 }), -0.75, 2.3 - i * 0.68, 0.61));
    for (var j = 0; j < 6; j++) s.add(mesh(new T.PlaneGeometry(1.4, 0.34), mat(rb[j], { roughness: 0.4 }), 0.75, 2.47 - j * 0.34, 0.61));
    [-0.6, 0.6].forEach(function (x) { s.add(rod(V(x * 0.3, 2.9, 0), V(x * 1.3, 4.0, -0.2), 0.03, mat(0x2A2140))); s.add(rod(V(x * 2.2, 0.3, 0.3), V(x * 2.5, 0, 0.5), 0.06, tv)) });
    put(g, s, -1.7, 0.9);
    return { labels: lab(s, [['흑백', -1.45, 3.2, 0.6], ['컬러', 1.45, 3.2, 0.6]]), floor: -1.7, ry: -0.2 };
  }
  function comedy(g) {
    var s = new T.Group(), m = mesh(new T.SphereGeometry(1.5, 36, 24, 0, Math.PI * 2, 0, Math.PI / 1.7), mat(0xF2C230, { roughness: 0.45, side: T.DoubleSide })); m.rotation.x = Math.PI / 2; m.scale.set(1, 0.55, 1.2); s.add(m);
    [-0.55, 0.55].forEach(function (x) { var e = mesh(new T.TorusGeometry(0.28, 0.1, 10, 24, Math.PI), mat(0x2A2140), x, 0.35, 0.72); s.add(e); var ck = mesh(new T.SphereGeometry(0.2, 12, 8), mat(0xF08A6A), x * 1.4, -0.3, 0.65); ck.scale.z = 0.4; s.add(ck) });
    var sm = mesh(new T.TorusGeometry(0.62, 0.12, 10, 28, Math.PI), mat(0xB8402F), 0, -0.35, 0.72); sm.rotation.z = Math.PI; s.add(sm);
    var rp = []; for (var i = 0; i <= 10; i++) rp.push(V(1.4 + i * 0.08, -0.2 - i * 0.18, Math.sin(i) * 0.15)); s.add(tubeP(rp, 0.05, mat(0x6B3F86)));
    put(g, s, 0.1);
    return { labels: lab(s, [['웃는 가면', 0, 1.85, 0]]), floor: -1.6, ry: -0.35 };
  }
  function conductor(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', ins: 'baton', c: 0x1E1A22 }); s.add(p.g);
    var tail = mesh(new T.BoxGeometry(0.5, 1.1, 0.05), mat(0x1E1A22, { roughness: 0.6 }), 0, 1.25, -0.33); tail.rotation.x = 0.12; s.add(tail);
    var ms = mstand(0, 1.3, Math.PI); s.add(ms); s.add(mesh(new T.BoxGeometry(0.55, 0.38, 0.02), mat(0xFFFDF5), 0, 1.72, 1.27).rotateX(-0.55));
    put(g, s, -1.95, 0.95);
    return { labels: lab(s, [['지휘봉', 1.3, 3.5, 0.7], ['보면대', 0.8, 1.6, 1.3]]), floor: -1.95, ry: 1.2 };
  }
  function dancer(o) { o.pose = 'dance'; o.bun = 1; return fig(o) }
  function corps(g) {
    var s = new T.Group();
    for (var i = 0; i < 5; i++) { var p = dancer({ c: WHITE, tutu: WHITE, L: [-0.7, 2.9, 0.2], R: [0.7, 2.9, 0.2], RL: [0.55, 0.6, 0.1], scale: 0.5 }); p.g.position.set((i - 2) * 1.0, 0, 0); s.add(p.g) }
    floor3(s, 5.6, 1.6, 0x8A5A3B); put(g, s, -1.6);
    return { labels: lab(s, [['같은 동작', 0, 2.25, 0], ['흰 튀튀', -2.35, 0.55, 0.5]]), floor: -1.6, ry: -0.15 };
  }
  function costume(g) {
    var s = new T.Group(), hm = mat(0x8E5A34, { roughness: 0.4 }); s.add(mesh(new T.TorusGeometry(0.15, 0.03, 6, 16, Math.PI * 1.4), mat(0xAAAAAA, { metalness: 0.6, roughness: 0.3 }), 0, 3.55, 0));
    s.add(rod(V(-0.9, 2.85, 0), V(0, 3.4, 0), 0.05, hm)); s.add(rod(V(0.9, 2.85, 0), V(0, 3.4, 0), 0.05, hm)); s.add(rod(V(-0.9, 2.85, 0), V(0.9, 2.85, 0), 0.04, hm));
    s.add(mesh(new T.CylinderGeometry(0.42, 0.34, 1.0, 20), mat(PINK, { roughness: 0.6 }), 0, 2.3, 0));
    [-0.22, 0.22].forEach(function (x) { s.add(rod(V(x, 2.8, 0.05), V(x * 1.6, 3.0, 0), 0.04, mat(PINK))) });
    s.add(mesh(new T.CylinderGeometry(1.35, 0.4, 0.22, 36), mat(PINK, { roughness: 0.85 }), 0, 1.75, 0)); s.add(mesh(new T.CylinderGeometry(1.5, 1.25, 0.06, 36), mat(0xFBE3EA, { transparent: true, opacity: 0.8 }), 0, 1.66, 0));
    put(g, s, -1.9);
    return { labels: lab(s, [['튀튀(발레 치마)', 1.55, 1.5, 0.4], ['옷걸이', -1.15, 3.2, 0]]), floor: -1.9, ry: -0.25 };
  }
  function crescendo(g) {
    var s = new T.Group(), m = mat(0x6B3F86, { roughness: 0.4 });
    s.add(rod(V(-2.2, 0.75, 0), V(2.2, 0.05, 0), 0.08, m)); s.add(rod(V(-2.2, 0.75, 0), V(2.2, 1.45, 0), 0.08, m));
    [[-1.7, 0.6], [-0.7, 0.85], [0.4, 1.15], [1.6, 1.45]].forEach(function (q) { s.add(note(q[0], 1.9, 0, 0xC0503A, q[1])) });
    put(g, s, -1.2);
    return { labels: lab(s, [['점점 세게', 0, -0.35, 0], ['작게', -2.2, 1.15, 0], ['크게', 2.3, 2.0, 0]]), floor: -1.3, ry: 0, rx: 0, spin: false };
  }
  function curtaincall(g) {
    var s = new T.Group(); floor3(s, 5.2, 2.2, 0x8A5A3B); curtains(s, 5.2, 3.6, 0.55, -0.7);
    [-1, 0, 1].forEach(function (i) { var p = fig({ pose: 'stand', c: CLOTH[i + 1], L: [-0.6, 1.4, 0.35], R: [0.6, 1.4, 0.35], scale: 0.6 }); p.g.position.set(i * 0.9, 0, 0); p.g.rotation.x = 0.3; s.add(p.g) });
    var fl = new T.Group(); fl.add(rod(V(0, 0, 0), V(0.3, 0.6, 0), 0.025, mat(0x3E8E6B))); fl.add(mesh(new T.SphereGeometry(0.16, 12, 8), mat(0xE8443A), 0.3, 0.65, 0)); fl.position.set(1.6, 2.4, 0.8); fl.rotation.z = 0.8; s.add(fl);
    put(g, s, -1.7);
    return { labels: lab(s, [['열린 막', -2.25, 3.0, -0.7], ['인사', 0, 2.0, 0.3], ['꽃', 1.9, 3.2, 0.8]]), floor: -1.7, ry: -0.1 };
  }
  function dancemove(g) {
    var s = new T.Group(), p = fig({ pose: 'dance', c: 0xF2F0E8, c2: 0xF2F0E8, leg: 0xF2F0E8, shoe: 0xFFFFFF, mask: 0xF7EBD8, L: [-1.05, 3.0, 0.2], R: [1.05, 2.65, 0.25], RL: [0.55, 1.1, 0.5], hansam: 1 });
    s.add(rod(V(-0.3, 2.4, 0.33), V(0.3, 1.8, 0.33), 0.06, mat(0xC0503A))); s.add(p.g);
    put(g, s, -1.95, 0.92);
    return { labels: lab(s, [['크게 벌린 팔', -1.55, 3.4, 0], ['든 다리', 1.2, 1.1, 0.5], ['탈', 0.7, 3.35, 0]]), floor: -1.95, ry: -0.2 };
  }
  function wing(c, sd) { var w = new T.Group(); for (var i = 0; i < 6; i++) { var f = mesh(new T.SphereGeometry(0.5, 14, 10), mat(c, { roughness: 0.6 }), sd * (0.35 + i * 0.22), 0.25 - i * 0.12, -0.1 - i * 0.02); f.scale.set(0.9, 0.22, 0.35); f.rotation.z = sd * (0.5 - i * 0.18); w.add(f) } return w }
  function dualrole(g) {
    var s = new T.Group(), p = dancer({ c: 0xD8D4E8, tutu: 0xD8D4E8, L: [-0.9, 2.8, 0], R: [0.9, 2.8, 0] }); s.add(p.g);
    var lw = wing(0xFFFFFF, -1); lw.position.set(-0.3, 2.4, -0.2); s.add(lw); var rw = wing(0x2A2140, 1); rw.position.set(0.3, 2.4, -0.2); s.add(rw);
    put(g, s, -1.9, 0.82);
    return { labels: lab(s, [['흰 백조 오데트', -2.0, 3.3, 0], ['검은 백조 오딜', 2.0, 3.3, 0]]), floor: -1.9, ry: 0, spin: false };
  }
  function duet(g) {
    var s = new T.Group(), a = fig({ pose: 'stand', dress: 1, bun: 1, sing: 1, c: 0xB23A5E, R: [0.6, 2.2, 0.4], palmR: 1, scale: 0.72 }), b = fig({ pose: 'stand', sing: 1, c: 0x2F6DB5, L: [-0.6, 2.2, 0.4], palmL: 1, scale: 0.72 });
    a.g.position.x = -1.05; a.g.rotation.y = 0.75; b.g.position.x = 1.05; b.g.rotation.y = -0.75; s.add(a.g); s.add(b.g);
    s.add(note(-0.45, 2.55, 0.3, 0xB23A5E, 0.8)); s.add(note(0.2, 2.55, 0.3, 0x2F6DB5, 0.8));
    put(g, s, -1.95);
    return { labels: lab(s, [['두 사람이 함께 노래', 0, 3.4, 0.3]]), floor: -1.95, ry: -0.1 };
  }
  function ensemble(g) {
    var s = new T.Group();
    for (var i = 0; i < 6; i++) { var p = fig({ pose: 'stand', sing: 1, c: CLOTH[i % 5], L: [-0.65, 3.1, 0.2], R: [0.65, 3.1, 0.2], scale: 0.5 }); p.g.position.set((i - 2.5) * 0.85, 0, (i % 2) * -0.5); s.add(p.g) }
    floor3(s, 5.6, 2.0, 0x8A5A3B); put(g, s, -1.7);
    return { labels: lab(s, [['같은 동작으로 함께', 0, 2.25, 0]]), floor: -1.7, ry: -0.1 };
  }
  function exhibition(g) {
    var s = new T.Group(); s.add(mesh(new T.BoxGeometry(5.2, 3.0, 0.1), mat(0xEFE6F5, { roughness: 0.9 }), 0, 1.5, -0.6));
    [[-1.6, 0xBFD9EA, 0xF2C230], [0, 0xF6DCC2, 0xC0503A], [1.6, 0xD9EAD0, 0xFFFFFF]].forEach(function (q) { var f = frame(1.1, 0.85, q[1], q[2]); f.position.set(q[0], 2.0, -0.5); s.add(f) });
    var p = fig({ pose: 'stand', c: 0x3E8E6B, scale: 0.55 }); p.g.position.set(0.4, 0, 0.8); p.g.rotation.y = Math.PI - 0.3; s.add(p.g);
    floor3(s, 5.2, 2.6, 0xC9955E); put(g, s, -1.7);
    return { labels: lab(s, [['액자(그림)', -1.6, 2.75, -0.5], ['감상하는 사람', 1.4, 1.2, 0.8]]), floor: -1.7, ry: -0.1 };
  }
  function fanS(g) {
    var s = new T.Group(), f = fan(true, 2.4); f.position.set(0, -0.2, 0); s.add(f);
    put(g, s, -1.1);
    return { labels: lab(s, [['펼친 부채', 0, 2.55, 0], ['부챗살', 1.25, 0.5, 0.1]]), floor: -1.5, ry: -0.25 };
  }
  function filmmusical(g) {
    var s = new T.Group(), dk = mat(0x2A2140, { roughness: 0.4, metalness: 0.3 });
    [-1.15, 1.15].forEach(function (x) { var r = new T.Group(); r.add(mesh(new T.CylinderGeometry(0.85, 0.85, 0.16, 36), dk).rotateX(Math.PI / 2));
      for (var i = 0; i < 5; i++) { var a = i / 5 * Math.PI * 2; r.add(mesh(new T.CylinderGeometry(0.2, 0.2, 0.2, 16), mat(0xFFF6E2), Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0).rotateX(Math.PI / 2)) }
      r.position.set(x, 2.0, 0); s.add(r) });
    var st = mesh(new T.BoxGeometry(4.2, 0.62, 0.03), mat(0x3A3048), 0, 0.55, 0.3); st.rotation.x = -0.4; s.add(st);
    for (var j = 0; j < 4; j++) { s.add(note(-1.45 + j * 0.95, 0.42, 0.4, [0xF2C230, 0xE8443A, 0x4FB36B, 0x7FB3E6][j], 0.55)) }
    put(g, s, -1.5);
    return { labels: lab(s, [['필름 릴', -1.15, 3.1, 0], ['필름 위 음표', 1.6, -0.05, 0.5]]), floor: -1.6, ry: -0.2 };
  }
  function folkdance(g) {
    var s = new T.Group();
    for (var i = 0; i < 3; i++) { var a = i / 3 * Math.PI * 2, p = fig({ pose: 'stand', han: 1, dress: i !== 1, c: [0xF2A7B5, 0xCFE3DA, 0xF6D77A][i], L: [-0.75, 1.75, -0.2], R: [0.75, 1.75, -0.2], scale: 0.62 }); p.g.position.set(Math.sin(a) * 0.95, 0, Math.cos(a) * 0.95); p.g.rotation.y = a; s.add(p.g) }
    var ar = mesh(new T.TorusGeometry(1.9, 0.05, 8, 48, Math.PI * 1.3), mat(0x6B3F86), 0, 0.1, 0); ar.rotation.x = Math.PI / 2; s.add(ar);
    put(g, s, -1.7);
    return { labels: lab(s, [['손잡고 둥글게', 0, 2.5, 0]]), floor: -1.7, ry: 0, rx: 0.3 };
  }
  function fouette(g) {
    var s = new T.Group(), p = dancer({ c: 0xC0503A, tutu: 0xE8443A, RL: [1.15, 1.6, 0.1], LL: [0, 0.02, 0.05], L: [-0.75, 2.3, 0.4], R: [0.45, 2.2, 0.5] }); s.add(p.g);
    var ar = mesh(new T.TorusGeometry(1.25, 0.05, 8, 48, Math.PI * 1.5), mat(0x6B3F86), 0, 0.3, 0); ar.rotation.x = Math.PI / 2; s.add(ar);
    var h = mesh(new T.ConeGeometry(0.13, 0.3, 12), mat(0x6B3F86), 0, 0.3, -1.25); h.rotation.z = Math.PI / 2; s.add(h);
    put(g, s, -1.95, 0.9);
    return { labels: lab(s, [['한 발로 서기', -1.15, 0.6, 0.8], ['옆으로 뻗은 다리', 1.6, 2.1, 0], ['빙글 회전', 1.35, 0.3, 0.8]]), floor: -1.95, ry: -0.1 };
  }
  function habanera(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', dress: 1, bun: 1, c: 0xD0283A, L: [-0.95, 2.95, 0.3], R: [0.6, 1.6, 0.45] }); s.add(p.g);
    var fl = mesh(new T.SphereGeometry(0.15, 12, 8), mat(0xF2C230), -0.28, p.hy + 0.25, 0.05); s.add(fl);
    var f = fan(true, 0.8); f.position.set(-0.95, 2.95, 0.32); f.rotation.z = 0.4; s.add(f);
    put(g, s, -1.95, 0.95);
    return { labels: lab(s, [['빨간 치마', 0.95, 0.75, 0.5], ['부채', -1.45, 3.9, 0.3], ['꽃', 0.4, 3.3, 0]]), floor: -1.95, ry: -0.2 };
  }
  function hansam(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', han: 1, c: 0xF2F0E8, mask: 0xF7EBD8, L: [-1.1, 3.05, 0.2], R: [1.0, 2.2, 0.35], hansam: 1 }); s.add(p.g);
    put(g, s, -1.95, 0.9);
    return { labels: lab(s, [['한삼(긴 흰 천)', -1.75, 3.3, 0.2], ['탈', 0.75, 3.3, 0]]), floor: -1.95, ry: -0.15 };
  }
  function animal(kind) {
    var a = new T.Group();
    if (kind === 'rabbit') { var w = mat(0xFFFFFF, { roughness: 0.7 }); var b = mesh(new T.SphereGeometry(0.5, 16, 12), w, 0, 0.6, 0); b.scale.set(0.8, 0.75, 1.1); a.add(b); a.add(mesh(new T.SphereGeometry(0.32, 14, 10), w, 0, 1.05, 0.45));
      [-0.12, 0.12].forEach(function (x) { var e = mesh(new T.SphereGeometry(0.1, 10, 8), w, x, 1.55, 0.35); e.scale.set(0.6, 2.6, 0.5); a.add(e); a.add(mesh(new T.SphereGeometry(0.035, 8, 6), mat(0x2A2140), x * 1.1, 1.12, 0.73)) });
      a.add(mesh(new T.SphereGeometry(0.14, 10, 8), w, 0, 0.7, -0.55)); a.rotation.x = -0.3 }
    else { var sh = mesh(new T.SphereGeometry(0.75, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x3E8E6B, { roughness: 0.6 }), 0, 0.2, 0); sh.scale.z = 1.2; a.add(sh); var gm = mat(0x9CC48A, { roughness: 0.7 }); a.add(mesh(new T.SphereGeometry(0.24, 14, 10), gm, 0, 0.35, 1.0));
      [[-0.5, 0.55], [0.5, 0.55], [-0.5, -0.55], [0.5, -0.55]].forEach(function (q) { a.add(mesh(new T.SphereGeometry(0.15, 10, 8), gm, q[0], 0.12, q[1])) }); a.add(mesh(new T.SphereGeometry(0.035, 8, 6), mat(0x2A2140), 0.1, 0.42, 1.2)) }
    return a;
  }
  function beatDots(s, n, gap, y) { for (var i = 0; i < n; i++) s.add(mesh(new T.SphereGeometry(0.12, 12, 8), mat(0x6B3F86), (i - (n - 1) / 2) * gap, y, 0.6)) }
  function jajin(g) {
    var s = new T.Group(), r = animal('rabbit'); r.position.set(-1.4, 0.55, 0); s.add(r); var j = mini(janggu, 0.32); j.position.set(1.25, 0.55, 0); s.add(j); beatDots(s, 12, 0.36, -0.1);
    put(g, s, -1.4);
    return { labels: lab(s, [['빠르게 뛰는 토끼', -1.4, 2.6, 0], ['촘촘한 박', 1.9, -0.1, 0.6]]), floor: -1.6, ry: -0.2 };
  }
  function jinyang(g) {
    var s = new T.Group(), t = animal('turtle'); t.position.set(-1.35, 0.4, 0); t.rotation.y = 0.9; s.add(t); var j = mini(janggu, 0.32); j.position.set(1.25, 0.55, 0); s.add(j); beatDots(s, 3, 1.6, -0.1);
    put(g, s, -1.4);
    return { labels: lab(s, [['느릿한 거북이', -1.35, 1.75, 0], ['넓은 간격', 0, -0.55, 0.6]]), floor: -1.6, ry: -0.2 };
  }
  function leitmotif(g) {
    var s = new T.Group();
    var bd = new T.Group(); bd.add(mesh(new T.SphereGeometry(0.42, 16, 12), mat(0x7FB3E6))); bd.add(mesh(new T.ConeGeometry(0.1, 0.3, 8), mat(0xF2C230), 0, 0, 0.5).rotateX(Math.PI / 2)); bd.position.set(-2.0, 2.0, 0); s.add(bd);
    var dk = new T.Group(); dk.add(mesh(new T.SphereGeometry(0.45, 16, 12), mat(0xF6E27A))); var bk = mesh(new T.SphereGeometry(0.2, 12, 8), mat(0xF39A2B), 0, -0.08, 0.45); bk.scale.set(1.2, 0.4, 1.2); dk.add(bk); dk.position.set(-2.0, 0.85, 0); s.add(dk);
    var wf = new T.Group(), gr = mat(0x7A7488); wf.add(mesh(new T.SphereGeometry(0.48, 16, 12), gr)); wf.add(mesh(new T.ConeGeometry(0.2, 0.5, 10), gr, 0, -0.1, 0.5).rotateX(Math.PI / 2)); [-0.25, 0.25].forEach(function (x) { wf.add(mesh(new T.ConeGeometry(0.14, 0.35, 8), gr, x, 0.5, 0)) }); wf.position.set(-2.0, -0.3, 0); s.add(wf);
    [bd, dk, wf].forEach(function (o) { [-0.15, 0.15].forEach(function (x) { o.add(mesh(new T.SphereGeometry(0.05, 8, 6), mat(0x2A2140), x, 0.12, 0.42)) }) });
    [[2.0, 0x7FB3E6, [0.3, 0.5, 0.2, 0.45]], [0.85, 0xF39A2B, [0, -0.1, 0.05, -0.15]], [-0.3, 0x7A7488, [-0.2, -0.3, -0.1, -0.35]]].forEach(function (q) { q[2].forEach(function (d, i) { s.add(note(-1.0 + i * 0.85, q[0] - 0.2 + d * 0.5, 0, q[1], 0.6)) }) });
    put(g, s, -0.75);
    return { labels: lab(s, [['새', -2.65, 2.4, 0], ['오리', -2.75, 1.2, 0], ['늑대', -2.75, 0.0, 0]]), floor: -1.2, ry: -0.15 };
  }
  function madang(g) {
    var s = new T.Group(), d = mesh(new T.CylinderGeometry(1.45, 1.5, 0.08, 40), mat(0xC9955E, { roughness: 0.95 }), 0, 0.04, 0); s.add(d);
    for (var i = 0; i < 9; i++) { var a = (i / 9) * Math.PI * 2 + 0.3; if (Math.cos(a) > 0.75) continue; var p = fig({ pose: 'floor', han: 1, c: CLOTH[i % 5], scale: 0.42 }); p.g.position.set(Math.sin(a) * 2.1, 0, Math.cos(a) * 2.1 * 0.8); p.g.lookAt(0, 0, 0); s.add(p.g) }
    var dn = fig({ pose: 'dance', c: 0xF2F0E8, c2: 0xF2F0E8, leg: 0xF2F0E8, shoe: 0xFFFFFF, mask: 0xC0503A, L: [-1.0, 2.9, 0.2], R: [1.0, 2.6, 0.2], RL: [0.5, 0.9, 0.4], hansam: 1, scale: 0.55 }); s.add(dn.g);
    put(g, s, -1.6);
    return { labels: lab(s, [['흙마당', 0.9, 0.1, 1.2], ['구경꾼', -2.2, 0.9, 0.4], ['탈춤 춤꾼', 0.8, 2.1, 0]]), floor: -1.6, ry: -0.1, rx: 0.35 };
  }
  function march(g) {
    var s = new T.Group(), p = fig({ pose: 'dance', c: 0xC0503A, c2: 0x2A2140, leg: 0x2A2140, shoe: 0x1E1A22, LL: [-0.18, 0.04, 0.45], RL: [0.18, 0.25, -0.4], L: [-0.25, 1.85, 0.7], R: [0.3, 1.85, 0.7] }); s.add(p.g);
    var dr = mesh(new T.CylinderGeometry(0.42, 0.42, 0.32, 28), mat(0xF2F0E8), 0, 1.55, 0.62); s.add(dr); [-0.16, 0.16].forEach(function (y) { s.add(mesh(new T.TorusGeometry(0.42, 0.03, 6, 28), mat(0xC0503A), 0, 1.55 + y, 0.62).rotateX(Math.PI / 2)) });
    s.add(rod(V(-0.3, 2.35, 0.25), V(0.35, 1.7, 0.62), 0.025, mat(0xFFFFFF)));
    [0.9, 1.4, 1.9, 2.4].forEach(function (z, i) { footp(s, i % 2 ? 0.15 : -0.15, z, 0) });
    put(g, s, -1.95, 0.85);
    return { labels: lab(s, [['작은북', 0.9, 1.6, 0.6], ['앞쪽 발자국', -0.9, 0.1, 2.2]]), floor: -1.95, ry: 0.7 };
  }
  function maskS(g) {
    var s = new T.Group(), fc = mesh(new T.SphereGeometry(1.4, 32, 24), mat(0xF7EBD8, { roughness: 0.55 })); fc.scale.set(1, 1.15, 0.55); s.add(fc);
    [-0.5, 0.5].forEach(function (x) { var br = mesh(new T.BoxGeometry(0.75, 0.2, 0.2), mat(0x1E1A22), x, 0.55, 0.72); br.rotation.z = x > 0 ? -0.3 : 0.3; s.add(br); s.add(mesh(new T.SphereGeometry(0.15, 12, 8), mat(0x1E1A22), x, 0.2, 0.74)); var ck = mesh(new T.SphereGeometry(0.25, 12, 8), mat(0xE06A6A), x * 1.4, -0.35, 0.62); ck.scale.z = 0.4; s.add(ck) });
    var ns = mesh(new T.SphereGeometry(0.28, 14, 10), mat(0xF0D8BC), 0, -0.05, 0.82); ns.scale.set(0.8, 1.2, 0.9); s.add(ns);
    var mo = mesh(new T.TorusGeometry(0.45, 0.09, 10, 24, Math.PI), mat(0xB8402F), 0, -0.6, 0.66); mo.rotation.z = Math.PI; s.add(mo);
    put(g, s, 0.05);
    return { labels: lab(s, [['굵은 눈썹', -1.45, 1.1, 0.5], ['웃는 입', 1.25, -1.0, 0.5]]), floor: -1.7, ry: -0.3 };
  }
  function matador(g) {
    var s = new T.Group(), p = fig({ pose: 'dance', c: 0xE2B44A, c2: 0x2A2140, leg: 0xF2A7B5, shoe: 0x1E1A22, L: [-1.1, 2.1, 0.4], R: [-0.6, 2.35, 0.6] }); p.g.position.x = 0.4; s.add(p.g);
    s.add(mesh(new T.CylinderGeometry(0.34, 0.3, 0.2, 16), mat(0x1E1A22), 0.4, p.hy + 0.28, 0));
    var cp = mesh(new T.PlaneGeometry(1.3, 1.6, 10, 10), mat(0xD0283A, { side: T.DoubleSide, roughness: 0.6 }), -0.45, 1.55, 0.55); var pa = cp.geometry.attributes.position; for (var i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 4) * 0.12); s.add(cp);
    var bull = new T.Group(), bm = mat(0x3A3048, { roughness: 0.7 }); bull.add(mesh(new T.BoxGeometry(1.4, 0.7, 0.6), bm, 0, 0.75, 0)); bull.add(mesh(new T.BoxGeometry(0.45, 0.45, 0.45), bm, -0.85, 0.9, 0));
    [-0.15, 0.15].forEach(function (z) { bull.add(rod(V(-0.95, 1.1, z), V(-1.15, 1.35, z * 2.5), 0.04, mat(0xF2F0E8), 0.015)) }); [[-0.5, -0.2], [-0.5, 0.2], [0.5, -0.2], [0.5, 0.2]].forEach(function (q) { bull.add(rod(V(q[0], 0.45, q[1]), V(q[0], 0, q[1]), 0.08, bm)) });
    bull.position.set(-1.9, 0, -0.6); bull.scale.setScalar(0.85); s.add(bull);
    put(g, s, -1.95, 0.88);
    return { labels: lab(s, [['빨간 망토', -0.5, 0.55, 0.7], ['소', -2.4, 1.5, -0.6], ['반짝이는 옷', 1.45, 2.6, 0]]), floor: -1.95, ry: 0.15 };
  }
  function midnight(g) {
    var s = new T.Group(), c = clockF(1.45); c.position.set(-0.4, 0.2, 0); s.add(c);
    var mn = mesh(new T.TorusGeometry(0.42, 0.14, 12, 30, Math.PI * 1.1), mat(0xF2D33C, { emissive: 0x554400 }), 1.75, 1.2, 0); mn.rotation.z = -0.4; s.add(mn);
    [[1.6, -0.4], [2.2, 0.3], [2.1, 2.0]].forEach(function (q) { s.add(starG(0.18, 0xF2D33C, 0.06).translateX(q[0]).translateY(q[1])) });
    put(g, s, -0.3);
    return { labels: lab(s, [['열두 시(자정)', -0.4, 1.95, 0.2], ['달', 1.8, 1.95, 0]]), floor: -1.9, ry: -0.2 };
  }
  function mime(g) {
    var s = new T.Group(), p = dancer({ c: 0x7FB3E6, tutu: 0xCFE3F5, L: [-0.1, 2.25, 0.38], R: [0.8, 2.25, 0.75], palmR: 1 }); s.add(p.g);
    [[1.1, 2.6, 0.9], [1.25, 2.0, 0.7], [-0.4, 2.6, 0.5]].forEach(function (q) { s.add(sparkle(q[0], q[1], q[2])) });
    put(g, s, -1.95, 0.92);
    return { labels: lab(s, [['몸짓으로 말해요', 0, 3.6, 0], ['가슴에 손', -0.85, 2.1, 0.4]]), floor: -1.95, ry: -0.35 };
  }
  function musical(g) {
    var s = new T.Group(); floor3(s, 5.0, 2.2, 0x8A5A3B); curtains(s, 5.0, 3.6, 0.7, -0.8);
    var a = fig({ pose: 'stand', sing: 1, c: 0x2F6DB5, R: [0.7, 2.3, 0.4], palmR: 1, scale: 0.62 }); a.g.position.x = -0.9; s.add(a.g); s.add(note(-0.3, 2.3, 0.2)); s.add(note(0.05, 2.75, 0, 0x3E8E6B, 0.7));
    var b = dancer({ c: 0xC0503A, tutu: 0xE8443A, L: [-0.8, 3.0, 0.2], R: [0.8, 2.6, 0.2], RL: [0.6, 1.0, 0.3], scale: 0.62 }); b.g.position.x = 1.0; s.add(b.g);
    put(g, s, -1.7);
    return { labels: lab(s, [['노래', -1.55, 2.25, 0], ['춤', 1.9, 2.0, 0]]), floor: -1.7, ry: -0.1 };
  }
  function narrator(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', sing: 1, c: 0x3E8E6B, L: [-0.35, 1.75, 0.6], R: [0.35, 1.75, 0.6] }); s.add(p.g);
    var bk = bookG(1.0, 0.7, 0xC0503A); bk.position.set(0, 1.78, 0.68); bk.rotation.x = 1.1; s.add(bk);
    [0.35, 0.55, 0.75].forEach(function (r) { var w = mesh(new T.TorusGeometry(r, 0.03, 6, 20, Math.PI * 0.6), mat(0x6B3F86), 0.15, p.hy - 0.13, 0.3); w.rotation.set(0, -Math.PI / 2 + 0.3, -Math.PI * 0.3); s.add(w) });
    put(g, s, -1.95, 0.95);
    return { labels: lab(s, [['펼친 책', -0.95, 1.65, 0.7], ['말하는 입', 1.15, 3.0, 0.6]]), floor: -1.95, ry: -0.5 };
  }
  function numberS(g) {
    var s = new T.Group(); floor3(s, 4.6, 2.2, 0x8A5A3B); spot(s, 0, 0, 4.4, 1.3);
    var mc = new T.Group(), dk = mat(0x2A2140, { roughness: 0.4, metalness: 0.4 }); mc.add(rod(V(0, 0, 0), V(0, 2.2, 0), 0.04, dk)); mc.add(mesh(new T.CylinderGeometry(0.35, 0.4, 0.05, 20), dk, 0, 0.03, 0)); var hd = mesh(new T.SphereGeometry(0.16, 14, 10), mat(0xAAAAB8, { metalness: 0.6, roughness: 0.3 }), 0, 2.45, 0.1); hd.scale.y = 1.4; mc.add(hd); mc.add(rod(V(0, 2.2, 0), V(0, 2.35, 0.1), 0.035, dk)); s.add(mc);
    var sh = new T.Group(); sh.add(mesh(new T.BoxGeometry(0.9, 1.15, 0.02), mat(0xFFFDF5)));
    [-0.15, 0.15].forEach(function (x) { sh.add(mesh(new T.BoxGeometry(0.06, 0.6, 0.02), mat(0x6B3F86), x, 0, 0.02)) }); [-0.12, 0.12].forEach(function (y) { var b = mesh(new T.BoxGeometry(0.62, 0.07, 0.02), mat(0x6B3F86), 0, y, 0.02); b.rotation.z = 0.15; sh.add(b) });
    sh.position.set(1.45, 1.4, 0.3); sh.rotation.set(-0.15, -0.3, 0.12); s.add(sh);
    put(g, s, -1.7);
    return { labels: lab(s, [['마이크', -0.75, 2.4, 0], ['노래 번호(#) 악보', 1.55, 2.3, 0.3]]), floor: -1.7, ry: -0.1 };
  }
  function orphanage(g) {
    var s = new T.Group(), h = houseG(3.6, 2.2, 1.2, 0xF2E2C4, 2); h.position.z = -0.6; s.add(h);
    [-0.8, 0, 0.8].forEach(function (x, i) { var p = fig({ pose: 'stand', c: CLOTH[i + 1], scale: 0.4 }); p.g.position.set(x, 0, 0.6); s.add(p.g) });
    floor3(s, 4.6, 2.6, 0x9CC48A); put(g, s, -1.7);
    return { labels: lab(s, [['창문 많은 집', -1.3, 3.2, -0.6], ['아이들', 1.35, 1.1, 0.6]]), floor: -1.7, ry: -0.15 };
  }
  function overture(g) {
    var s = new T.Group(); s.add(mesh(new T.BoxGeometry(5.4, 1.0, 1.8), mat(0x8A5A3B, { roughness: 0.6 }), 0, 0.5, -0.9)); var cu = new T.Group(); curtains(cu, 5.2, 2.6, 0, 0); cu.position.set(0, 1.0, -0.4); s.add(cu);
    s.add(mesh(new T.BoxGeometry(5.4, 0.1, 1.5), mat(0x3A3048, { roughness: 0.8 }), 0, 0.05, 0.8));
    ['vln', 'vln', 'fl', 'tp', 'vc'].forEach(function (ins, i) { var p = fig({ pose: 'chair', ins: ins, c: 0x2A2140, scale: 0.34 }); p.g.position.set((i - 2) * 0.9, 0.1, 0.8); s.add(p.g) });
    put(g, s, -1.7);
    return { labels: lab(s, [['닫힌 막', -1.6, 3.2, -0.4], ['오케스트라 자리', 0, 1.3, 1.1]]), floor: -1.7, ry: -0.1 };
  }
  function screen8(s) { for (var i = 0; i < 5; i++) { var p = mesh(new T.BoxGeometry(0.85, 2.2, 0.06), mat(i % 2 ? 0xF5E7C8 : 0xEFD9AE, { roughness: 0.9 }), (i - 2) * 0.82, 1.1, -1.0 + (i % 2) * 0.22); p.rotation.y = (i % 2 ? -1 : 1) * 0.28; s.add(p); s.add(mesh(new T.CircleGeometry(0.2, 16), mat(0xC0503A), (i - 2) * 0.82, 1.5, -0.96 + (i % 2) * 0.22)) } }
  function pansori(g) {
    var s = new T.Group(); s.add(mat2(4.2, 2.4)); screen8(s);
    var a = fig({ pose: 'stand', han: 1, gat: 1, sing: 1, c: 0xCFE3DA, R: [0.6, 2.2, 0.5], scale: 0.62 }); a.g.position.set(-0.85, 0, 0.2); s.add(a.g); var f = fan(true, 0.6); f.position.set(-0.85 + 0.6 * 0.62, 2.2 * 0.62, 0.2 + 0.5 * 0.62); f.rotation.z = -0.4; s.add(f);
    var b = fig({ pose: 'floor', han: 1, gat: 1, c: 0xCBD5E6, L: [-0.6, 0.72, 0.95], R: [0.62, 1.45, 0.85], scale: 0.62 }); b.g.position.set(1.05, 0, 0.1); b.g.rotation.y = -0.5; s.add(b.g); var bk = sbuk(); bk.scale.setScalar(0.5); bk.position.set(0.85, 0.27, 0.72); bk.rotation.y = -0.5; s.add(bk);
    put(g, s, -1.7);
    return { labels: lab(s, [['소리꾼', -1.75, 1.9, 0.2], ['고수', 1.85, 1.35, 0.1], ['병풍', 0, 2.5, -1.0]]), floor: -1.7, ry: -0.1 };
  }
  function pasdedeux(g) {
    var s = new T.Group(), a = dancer({ c: 0xFBE3EA, tutu: 0xFBE3EA, LL: [0, 0.04, 0.05], RL: [0.25, 0.95, -0.55], L: [-0.7, 3.25, 0.1], R: [0.7, 3.25, 0.1] }); a.g.position.set(0, 0.12, 0.35); s.add(a.g);
    var b = fig({ pose: 'dance', c: 0x2F6DB5, leg: 0xEEEAF5, shoe: 0xFFFFFF, L: [-0.3, 2.05, 0.6], R: [0.3, 2.05, 0.6] }); b.g.position.set(0, 0, -0.35); s.add(b.g);
    put(g, s, -1.95, 0.85);
    return { labels: lab(s, [['발끝으로 선 무용수', -2.0, 0.4, 0.35], ['받쳐 주는 무용수', 2.0, 2.7, -0.35]]), floor: -1.95, ry: -0.4 };
  }
  function pointe(g) {
    var s = new T.Group(), pk = mat(0xF2A7B5, { roughness: 0.35 });
    [-0.55, 0.55].forEach(function (x, i) { var sh = new T.Group(); var b = mesh(new T.SphereGeometry(0.5, 20, 14), pk); b.scale.set(0.55, 0.45, 1.5); sh.add(b); sh.add(mesh(new T.CylinderGeometry(0.22, 0.22, 0.04, 16), mat(0xF7D2DA), 0, 0.03, 0.3).rotateX(-0.25)); sh.position.set(x, 0.3, 0); sh.rotation.set(i ? -0.8 : 0, i ? 0.2 : -0.3, 0); s.add(sh);
      [[1, 0x3], [-1, 0x2]].forEach(function (q) { var pts = []; for (var k = 0; k <= 10; k++) { var u = k / 10; pts.push(V(x + q[0] * (0.25 + u * 0.6), 0.45 - u * 0.4 + Math.sin(u * 6) * 0.1, 0.2 + u * 0.5)) } s.add(tubeP(pts, 0.035, mat(0xF7C1CE))) }) });
    put(g, s, -1.0, 1.45);
    return { labels: lab(s, [['토슈즈', -0.6, 1.35, 0], ['리본 끈', 1.45, 0.3, 0.6]]), floor: -1.0, ry: -0.3 };
  }
  function prologue(g) {
    var s = new T.Group(); s.add(mesh(new T.BoxGeometry(5.0, 0.5, 1.5), mat(0x8A5A3B), 0, 0.25, -0.7)); var cu = new T.Group(); curtains(cu, 5.0, 2.9, 0.15, 0); cu.position.set(0, 0.5, -0.6); s.add(cu);
    s.add(mesh(new T.PlaneGeometry(0.8, 2.6), mat(0xFFE7A0, { emissive: 0x665500 }), 0, 1.8, -1.2));
    var bk = bookG(2.4, 1.5, 0x3E8E6B); bk.position.set(0, 0.06, 1.0); s.add(bk); s.add(note(-0.6, 0.6, 1.0, 0xC0503A, 0.7));
    put(g, s, -1.6);
    return { labels: lab(s, [['살짝 열리는 막', -1.5, 3.6, -0.6], ['그림책', 1.5, 0.4, 1.0]]), floor: -1.6, ry: -0.1, rx: 0.22 };
  }
  function promenade(g) {
    var s = new T.Group(); [-1, 1].forEach(function (sd) { s.add(mesh(new T.BoxGeometry(0.1, 2.6, 4.4), mat(0xEFE6F5, { roughness: 0.9 }), sd * 2.0, 1.3, 0)); [-1.2, 0.2, 1.5].forEach(function (z, i) { var f = frame(0.8, 0.65, [0xBFD9EA, 0xF6DCC2, 0xD9EAD0][i], 0xF2C230); f.position.set(sd * 1.93, 1.8, z); f.rotation.y = -sd * Math.PI / 2; s.add(f) }) });
    var p = fig({ pose: 'dance', c: 0x6B3F86, LL: [-0.18, 0.04, 0.35], RL: [0.18, 0.2, -0.3], scale: 0.55 }); p.g.position.z = 0.3; s.add(p.g);
    [1.1, 1.5, 1.9].forEach(function (z, i) { footp(s, i % 2 ? 0.15 : -0.15, z, 0) });
    floor3(s, 4.2, 4.4, 0xC9955E); put(g, s, -1.6);
    return { labels: lab(s, [['그림', -1.9, 2.5, -1.2], ['걸어가는 사람', 0.95, 1.7, 0.3]]), floor: -1.6, ry: 0.35, rx: 0.2 };
  }
  function pungmul(g) {
    var s = new T.Group(); var fp = fig({ pose: 'stand', han: 1, c: 0xF2F0E8, R: [0.4, 1.8, 0.35], scale: 0.55 }); fp.g.position.set(-1.7, 0, 0.3); s.add(fp.g);
    var fl = flagP(3.2, 0xC0503A); fl.position.set(-1.7 + 0.4 * 0.55, 0, 0.3 + 0.35 * 0.55); s.add(fl);
    var jp = fig({ pose: 'stand', han: 1, c: 0xF2F0E8, c2: 0x2F6DB5, scale: 0.55, L: [-0.55, 1.55, 0.6], R: [0.6, 1.6, 0.6] }); jp.g.position.set(0, 0, 0); s.add(jp.g); var jg = mini(janggu, 0.17); jg.position.set(0, 0.85, 0.38); s.add(jg);
    var kp = fig({ pose: 'stand', han: 1, c: 0xF2F0E8, c2: 0xC0503A, scale: 0.55, L: [-0.3, 2.1, 0.55], R: [0.45, 2.3, 0.5] }); kp.g.position.set(1.7, 0, -0.3); s.add(kp.g); var kw = mini(kkwaenggwari, 0.13); kw.position.set(1.55, 1.2, 0.05); kw.rotation.y = 0.5; s.add(kw);
    put(g, s, -1.7);
    return { labels: lab(s, [['깃발', -1.0, 3.25, 0.3], ['장구', 0, 1.55, 0.5], ['꽹과리', 1.75, 2.0, 0]]), floor: -1.7, ry: -0.15 };
  }
  function puppet(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', c: 0x2A2140, L: [-0.55, 2.9, 0.35], R: [0.55, 2.7, 0.4], scale: 0.7 }); p.g.position.set(0, 0, -0.4); s.add(p.g);
    var bd = new T.Group(), bm = mat(0xE8443A, { roughness: 0.6 }); var bdy = mesh(new T.SphereGeometry(0.55, 18, 12), bm); bdy.scale.set(1.3, 0.8, 0.8); bd.add(bdy);
    bd.add(tubeP([V(0.6, 0.1, 0), V(0.9, 0.6, 0), V(1.0, 1.0, 0.05)], 0.1, bm)); bd.add(mesh(new T.SphereGeometry(0.2, 14, 10), bm, 1.0, 1.1, 0.05)); bd.add(mesh(new T.ConeGeometry(0.07, 0.3, 8), mat(0xF2C230), 1.25, 1.1, 0.05).rotateZ(-Math.PI / 2));
    [-1, 1].forEach(function (sd) { var w = mesh(new T.SphereGeometry(0.6, 14, 8), mat(0xF39A2B), -0.1, 0.25, sd * 0.6); w.scale.set(0.9, 0.12, 1.0); w.rotation.x = sd * -0.5; bd.add(w) });
    bd.position.set(0, 3.2, 0.4); s.add(bd);
    [[-0.55 * 0.7, 2.9 * 0.7, 0.35 * 0.7 - 0.4], [0.55 * 0.7, 2.7 * 0.7, 0.4 * 0.7 - 0.4]].forEach(function (h, i) { s.add(rod(V(h[0], h[1], h[2]), V(i ? 0.6 : -0.3, 2.85, 0.4), 0.025, mat(0x6B4426))) });
    put(g, s, -1.95, 0.8);
    return { labels: lab(s, [['커다란 새 인형', 2.1, 3.0, 0.4], ['막대', -0.9, 2.3, 0.2]]), floor: -1.85, ry: -0.2 };
  }
  function sangsoe(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', han: 1, c: 0xF2F0E8, c2: 0xC0503A, sangmo: 1, L: [-0.45, 2.3, 0.55], R: [0.55, 2.45, 0.5] }); s.add(p.g);
    var kw = mini(kkwaenggwari, 0.22); kw.position.set(-0.35, 2.25, 0.6); kw.rotation.y = 0.4; s.add(kw);
    put(g, s, -1.95, 0.85);
    return { labels: lab(s, [['상모(긴 끈)', 1.6, 3.6, 0], ['꽹과리', -1.1, 2.4, 0.6]]), floor: -1.95, ry: -0.15 };
  }
  function seated(g) {
    var s = new T.Group(); s.add(mat2(5.4, 2.2));
    [[janggu, 0.17, '장구'], [buk, 0.17, '북'], [kkwaenggwari, 0.12, '꽹과리'], [jing, 0.13, '징']].forEach(function (q, i) {
      var x = (i - 1.5) * 1.3, p = fig({ pose: 'floor', han: 1, c: 0xF2F0E8, c2: [0x2F6DB5, 0xC0503A, 0xD4A325, 0x3E8E6B][i], scale: 0.55, L: [-0.45, 0.95, 0.75], R: [0.45, 1.05, 0.75] }); p.g.position.set(x, 0, -0.2); s.add(p.g);
      var m = mini(q[0], q[1]); m.position.set(x, i < 2 ? 0.35 : 0.75, 0.35); if (i >= 2) m.rotation.y = 0.3; s.add(m);
    });
    put(g, s, -1.5);
    return { labels: lab(s, [['장구', -1.95, 1.55, 0.3], ['북', -0.65, 1.55, 0.3], ['꽹과리', 0.65, 1.55, 0.3], ['징', 1.95, 1.55, 0.3]]), floor: -1.5, ry: -0.1, rx: 0.2 };
  }
  function setS(g) {
    var s = new T.Group(); floor3(s, 5.0, 2.6, 0x8A5A3B);
    var hw = new T.Group(); hw.add(mesh(new T.BoxGeometry(2.0, 2.0, 0.06), mat(0xF2E2C4), 0, 1.0, 0)); hw.add(mesh(new T.BoxGeometry(0.55, 0.9, 0.02), mat(0x8E5A34), -0.35, 0.45, 0.04)); hw.add(mesh(new T.BoxGeometry(0.5, 0.45, 0.02), mat(0x2F6DB5), 0.45, 1.3, 0.04)); var rf = mesh(new T.ConeGeometry(1.25, 0.7, 3), mat(0xC0503A), 0, 2.32, 0); rf.scale.z = 0.05; hw.add(rf); hw.position.set(-1.0, 0, -0.3); s.add(hw);
    var tr = new T.Group(); tr.add(mesh(new T.BoxGeometry(0.2, 1.1, 0.06), mat(0x8E5A34), 0, 0.55, 0)); var cr = mesh(new T.CircleGeometry(0.75, 20), mat(0x3E8E6B, { side: T.DoubleSide }), 0, 1.6, 0); tr.add(cr); tr.position.set(1.4, 0, 0); s.add(tr);
    [[-1.6, -0.3], [-0.4, -0.3], [1.4, 0]].forEach(function (q) { s.add(rod(V(q[0], 1.2, q[1] - 0.04), V(q[0], 0, q[1] - 0.75), 0.04, mat(0x6B4426))) });
    put(g, s, -1.7);
    return { labels: lab(s, [['집 벽(판)', -1.0, 2.9, -0.3], ['나무 판', 1.4, 2.55, 0], ['받침대', -0.1, 0.35, -1.0]]), floor: -1.7, ry: 0.55 };
  }
  function solfa(g) {
    var s = new T.Group(), C = [0xE8443A, 0xF39A2B, 0xF2D33C, 0x4FB36B, 0x3E7FD6, 0x2F4FA0, 0x7B4FC0];
    C.forEach(function (c, i) { s.add(mesh(new T.BoxGeometry(0.7, 0.3 + i * 0.4, 1.0), mat(0xEFE6F5, { roughness: 0.8 }), -2.1 + i * 0.7, (0.3 + i * 0.4) / 2, 0)); s.add(note(-2.2 + i * 0.7, 0.45 + i * 0.4, 0.1, c, 0.65)) });
    put(g, s, -1.7);
    return { labels: lab(s, [['도', -2.5, 1.3, 0.3], ['시', 1.6, 3.6, 0.3], ['한 칸씩 올라가요', 1.0, 0.5, 0.6]]), floor: -1.7, ry: -0.25 };
  }
  function solo(g) {
    var s = new T.Group(); floor3(s, 4.6, 2.2, 0x3A3048); spot(s, 0, 0, 4.4, 1.3);
    var p = dancer({ c: WHITE, tutu: WHITE, L: [-0.55, 3.25, 0.1], R: [0.55, 3.25, 0.1], RL: [0.3, 0.9, -0.3], scale: 0.85 }); s.add(p.g);
    put(g, s, -1.75);
    return { labels: lab(s, [['혼자 추는 춤', 1.45, 2.4, 0], ['조명 하나', -1.3, 3.8, 0]]), floor: -1.75, ry: -0.15 };
  }
  function standing(g) {
    var s = new T.Group(), p = fig({ pose: 'dance', han: 1, c: 0xF2F0E8, c2: 0x2F6DB5, leg: 0xF2F0E8, shoe: 0xFFFFFF, sangmo: 0, LL: [-0.2, 0.04, 0.35], RL: [0.25, 0.4, -0.2], L: [-0.85, 1.75, 0.5], R: [0.85, 1.85, 0.5] }); s.add(p.g);
    var jg = mini(janggu, 0.3); jg.position.set(0, 1.55, 0.5); s.add(jg);
    [0.9, 1.15, 1.4].forEach(function (r) { var a = mesh(new T.TorusGeometry(r, 0.03, 6, 24, Math.PI * 0.35), mat(0x6B3F86), -0.2, 1.4, -0.2); a.rotation.z = Math.PI * 0.85; s.add(a) });
    put(g, s, -1.95, 0.9);
    return { labels: lab(s, [['장구를 메고', 1.35, 1.95, 0.5], ['움직임', -1.6, 2.3, 0]]), floor: -1.95, ry: -0.2 };
  }
  function suite(g) {
    var s = new T.Group();
    for (var i = 0; i < 5; i++) { var sh = sheetG(1.5, 2.0); sh.position.set(0, 1.0, i * 0.03); sh.rotation.z = (i - 2) * 0.28; sh.translateY(0.6); s.add(sh) }
    var rb = mesh(new T.TorusGeometry(0.22, 0.07, 8, 20), mat(0xC0503A), 0, 0.55, 0.2); s.add(rb); [-1, 1].forEach(function (sd) { s.add(tubeP([V(0, 0.5, 0.22), V(sd * 0.3, 0.1, 0.3), V(sd * 0.45, -0.2, 0.25)], 0.05, mat(0xC0503A))) });
    put(g, s, -1.5);
    return { labels: lab(s, [['여러 곡을 한 묶음', 0, 3.5, 0], ['리본', 0.85, 0.35, 0.2]]), floor: -1.8, ry: -0.2 };
  }
  function theatermusic(g) {
    var s = new T.Group(); s.add(mesh(new T.BoxGeometry(5.0, 0.8, 1.6), mat(0x8A5A3B), 0, 0.4, -0.6));
    [[-0.7, 0x2F6DB5, [0.6, 2.2, 0.3]], [0.7, 0xC0503A, [-0.6, 2.2, 0.3]]].forEach(function (q) { var p = fig({ pose: 'stand', sing: 1, c: q[1], scale: 0.55, R: q[0] < 0 ? q[2] : null, L: q[0] > 0 ? q[2] : null }); p.g.position.set(q[0], 0.8, -0.6); p.g.rotation.y = -q[0] * 0.8; s.add(p.g) });
    ['vln', 'fl'].forEach(function (ins, i) { var p = fig({ pose: 'chair', ins: ins, c: 0x2A2140, scale: 0.36 }); p.g.position.set(-0.6 + i * 1.2, 0, 0.75); s.add(p.g) });
    s.add(note(0.2, 2.65, -0.4, 0x6B3F86, 0.7)); s.add(note(1.7, 1.2, 0.7, 0x3E8E6B, 0.6));
    put(g, s, -1.7);
    return { labels: lab(s, [['연극 배우', -1.5, 2.55, -0.6], ['연주자', -1.4, 0.8, 0.75]]), floor: -1.7, ry: -0.15 };
  }
  function themesong(g) {
    var s = new T.Group(), st = starG(1.9, 0xF2C230, 0.35); st.position.z = -0.2; s.add(st); s.add(note(-0.25, -0.5, 0.35, 0x6B3F86, 1.5));
    put(g, s, -0.1);
    return { labels: lab(s, [['주제곡(대표 노래)', 0, 2.25, 0]]), floor: -2.0, ry: -0.3 };
  }
  function tonepoem(g) {
    var s = new T.Group(), bk = bookG(2.8, 1.8, 0x2F6DB5); s.add(bk);
    [[-0.6, 0.8, 0.2, 0xE8443A], [0.2, 1.4, -0.1, 0xF39A2B], [0.9, 2.1, 0.1, 0x4FB36B], [-0.2, 2.6, 0, 0x7B4FC0]].forEach(function (q) { s.add(note(q[0], q[1], q[2], q[3], 0.8)) });
    s.add(sparkle(1.3, 1.2, 0.3)); s.add(sparkle(-1.0, 1.8, 0));
    put(g, s, -1.5);
    return { labels: lab(s, [['펼친 이야기책', -1.4, 0.0, 0.9], ['날아오르는 음표', 1.4, 2.8, 0]]), floor: -1.5, ry: -0.2, rx: 0.25 };
  }
  function tornado(g) {
    var s = new T.Group(), m = mat(0x9A95A8, { roughness: 0.8, transparent: true, opacity: 0.85 });
    for (var i = 0; i < 9; i++) { var r = 0.15 + i * i * 0.025 + i * 0.05, t = mesh(new T.TorusGeometry(r, 0.06 + i * 0.012, 8, 32), m, Math.sin(i * 0.7) * 0.15, 0.3 + i * 0.42, 0); t.rotation.x = Math.PI / 2; s.add(t) }
    var h = houseG(0.7, 0.55, 0.55, 0xF2E2C4, 1); h.position.set(1.7, 2.8, 0.2); h.rotation.set(0.4, 0.3, -0.6); s.add(h);
    put(g, s, -1.7);
    return { labels: lab(s, [['회오리바람', -1.7, 2.6, 0], ['날아가는 집', 1.8, 3.65, 0.2]]), floor: -1.7, ry: -0.1 };
  }
  function triumph(g) {
    var s = new T.Group(), w = wreath(1.0); w.position.set(0, 1.65, 0.2); s.add(w);
    [[-1.9, 0xC0503A, 0.2], [1.6, 0x2F6DB5, -0.2]].forEach(function (q) { var f = flagP(3.2, q[1]); f.position.set(q[0], 0, -0.2); f.rotation.z = q[2] * 0.4; s.add(f) });
    put(g, s, -1.6);
    return { labels: lab(s, [['월계관', 0, 3.0, 0.2], ['깃발', -1.4, 3.4, -0.2]]), floor: -1.6, ry: -0.15 };
  }
  function waltz(g) {
    var s = new T.Group(), a = fig({ pose: 'stand', dress: 1, bun: 1, c: 0xF2A7B5, R: [0.45, 2.35, 0.25], L: [-0.2, 2.2, 0.4], scale: 0.62 }), b = fig({ pose: 'stand', c: 0x2A2140, L: [-0.45, 2.35, 0.25], R: [0.2, 2.2, 0.4], scale: 0.62 });
    a.g.position.set(-0.45, 0, 0); a.g.rotation.y = 1.2; b.g.position.set(0.45, 0, 0); b.g.rotation.y = -1.2; s.add(a.g); s.add(b.g);
    var ar = mesh(new T.TorusGeometry(1.45, 0.05, 8, 48, Math.PI * 1.5), mat(0x6B3F86), 0, 0.08, 0); ar.rotation.x = Math.PI / 2; s.add(ar);
    [0, 1, 2].forEach(function (i) { s.add(mesh(new T.SphereGeometry(i ? 0.1 : 0.16, 12, 8), mat(0xC0503A), -0.6 + i * 0.6, 0.06, 1.65)) });
    put(g, s, -1.75);
    return { labels: lab(s, [['빙글빙글', 1.6, 0.45, 0.6], ['쿵 짝 짝(세 박)', -0.2, -0.05, 2.1]]), floor: -1.75, ry: -0.1, rx: 0.25 };
  }
  function wanchang(g) {
    var s = new T.Group(), p = fig({ pose: 'stand', han: 1, gat: 1, sing: 1, c: 0xCFE3DA, R: [0.6, 2.2, 0.5], scale: 0.75 }); p.g.position.x = -1.0; s.add(p.g); var f = fan(true, 0.65); f.position.set(-1.0 + 0.45, 1.65, 0.38); f.rotation.z = -0.4; s.add(f);
    var c = clockF(0.95); c.position.set(1.3, 1.75, 0); s.add(c); var ar = mesh(new T.TorusGeometry(1.2, 0.05, 8, 48, Math.PI * 1.75), mat(0xC0503A), 1.3, 1.75, 0.1); s.add(ar);
    var ah = mesh(new T.ConeGeometry(0.14, 0.3, 10), mat(0xC0503A), 1.3 + 1.2, 1.75, 0.1); s.add(ah);
    put(g, s, -1.85);
    return { labels: lab(s, [['처음부터 끝까지', 1.3, 3.25, 0], ['소리꾼', -1.8, 2.6, 0]]), floor: -1.85, ry: -0.1 };
  }
  function westend(g) {
    var s = new T.Group(); var mq = theatre(s, 2.4); s.children[0].position.x = -0.9; mq.position.x = -0.9; s.children[1].position.x = -0.9;
    var tw = new T.Group(), sm = mat(0xD9C08A, { roughness: 0.7 }); tw.add(mesh(new T.BoxGeometry(0.75, 3.2, 0.75), sm, 0, 1.6, 0)); var cf = clockF(0.28); cf.position.set(0, 2.7, 0.39); tw.add(cf); tw.add(mesh(new T.ConeGeometry(0.55, 1.1, 4), mat(0x5C7A6A), 0, 3.75, 0).rotateY(Math.PI / 4)); tw.position.set(1.8, 0, -0.4); s.add(tw);
    put(g, s, -1.8, 0.92);
    return { labels: lab(s, [['극장 간판', -0.9, 3.0, 0.5], ['시계탑', 2.55, 2.6, -0.4]]), floor: -1.8, ry: -0.1 };
  }
  function woodwinds(g) {
    var s = new T.Group(), L = [[wflute, '플루트', 0.55, 1], [oboe, '오보에', 0.6, 0], [clarinet, '클라리넷', 0.6, 0], [bassoon, '바순', 0.55, 0]];
    L.forEach(function (q, i) { var m = mini(q[0], q[2]); if (q[3]) m.rotation.z = Math.PI / 2; m.position.set(-2.1 + i * 1.4, 1.75, 0); s.add(m) });
    put(g, s, -1.65);
    return { labels: lab(s, L.map(function (q, i) { return [q[1], -2.1 + i * 1.4, i % 2 ? -0.4 : 0.35, 0.4] })), floor: -1.75, ry: -0.1, spin: false };
  }

  /* 오케스트라 자리(음악이론 20, 2026-12-16 밤): 무대 위 반원 자리 — 지휘자 앞 현악기, 그 뒤 목관, 금관, 맨 뒤 타악기(뒤로 갈수록 높은 단).
     연주자를 누르면 그 악기, 지휘자를 누르면 모두 함께 소리(window.MUorch — 아래 소리 단추와 함께 씀). 소리 나는 무리는 빛나며 들썩임. */
  function orch(g) {
    var ORC = window.MUorch = window.MUorch || { hl: [] };
    var CZ = 2.7, FAM = { str: 0xC98B4A, ww: 0x3E8E6B, br: 0xD4A325, pc: 0xC0503A },
      wood = mat(0x8E5427, { roughness: 0.45 }), dark = mat(0x2A2140, { roughness: 0.7 }), skin = mat(0xE9C4A0, { roughness: 0.8 }),
      gold = mat(0xE2B44A, { roughness: 0.28, metalness: 0.55 }), silver = mat(0xD8DCE4, { roughness: 0.25, metalness: 0.6 }),
      black = mat(0x1E1A22, { roughness: 0.5 }), copper = mat(0xC7774A, { roughness: 0.3, metalness: 0.45 }), hide = mat(0xFFF6E2, { roughness: 0.85 }),
      PL = [], cond = null;
    function at(r, deg) { var a = deg * Math.PI / 180; return [Math.sin(a) * r, -Math.cos(a) * r + CZ] }
    function riser(r0, r1, h, a0, a1, c) {
      var sh = new T.Shape(), A0 = (a0 - 90) * Math.PI / 180, A1 = (a1 - 90) * Math.PI / 180;
      sh.absarc(0, 0, r1, A0, A1, false); sh.absarc(0, 0, r0, A1, A0, true);
      var m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 40 }), mat(c, { roughness: 0.7 }));
      m.rotation.x = Math.PI / 2; m.position.set(0, h, CZ); g.add(m);
    }
    /* 연주자 한 명: 의자·몸·머리 + 악기 모양. sit=false면 서서 연주 */
    function man(sec, ins, r, deg, y) {
      var p = at(r, deg), w = new T.Group(), body = mat(FAM[sec], { roughness: 0.6 }), sit = !/cb|timp|bd|cym/.test(ins), b0 = sit ? 0.3 : 0.05;
      w.position.set(p[0], y, p[1]);
      if (sit) {
        var seat = new T.Mesh(new T.BoxGeometry(0.3, 0.05, 0.28), dark); seat.position.y = 0.26; w.add(seat);
        var back = new T.Mesh(new T.BoxGeometry(0.3, 0.3, 0.04), dark); back.position.set(0, 0.42, 0.13); w.add(back);
        [[-0.12, -0.11], [0.12, -0.11], [-0.12, 0.11], [0.12, 0.11]].forEach(function (q) { var l = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, 0.26, 6), dark); l.position.set(q[0], 0.13, q[1]); w.add(l) });
      }
      var tor = new T.Mesh(new T.CylinderGeometry(0.11, 0.15, 0.42, 14), body); tor.position.y = b0 + 0.24; w.add(tor);
      var head = new T.Mesh(new T.SphereGeometry(0.105, 16, 12), skin); head.position.y = b0 + 0.56; w.add(head);
      var hair = new T.Mesh(new T.SphereGeometry(0.108, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), black); hair.position.y = b0 + 0.575; hair.rotation.x = 0.25; w.add(hair);
      if (!sit) { [-0.06, 0.06].forEach(function (x) { var l = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.3, 8), black); l.position.set(x, 0.18, 0); w.add(l) }); tor.position.y = 0.5; head.position.y = 0.82; hair.position.y = 0.835 }
      var hy = head.position.y;
      function add(geo, m, x, yy, z, rx, ry, rz) { var o = new T.Mesh(geo, m); o.position.set(x, yy, z); o.rotation.set(rx || 0, ry || 0, rz || 0); w.add(o); return o }
      if (ins === 'vln' || ins === 'vla') {
        var s = ins === 'vla' ? 1.15 : 1, v = add(new T.SphereGeometry(0.1, 14, 10), wood, -0.12, hy - 0.12, -0.08, 0, 0, 0.5); v.scale.set(0.75 * s, 0.4 * s, 1.15 * s);
        add(new T.CylinderGeometry(0.006, 0.006, 0.42, 4), dark, 0.08, hy - 0.16, -0.16, 1.2, 0, 1.1);
      } else if (ins === 'vc') {
        var c = add(new T.SphereGeometry(0.16, 16, 12), wood, 0, 0.42, -0.2); c.scale.set(0.8, 1.45, 0.45);
        add(new T.CylinderGeometry(0.012, 0.012, 0.36, 6), dark, 0, 0.78, -0.2);
      } else if (ins === 'cb') {
        var d = add(new T.SphereGeometry(0.2, 16, 12), wood, 0.08, 0.52, -0.2); d.scale.set(0.85, 1.75, 0.45);
        add(new T.CylinderGeometry(0.014, 0.014, 0.5, 6), dark, 0.08, 1.06, -0.2);
      } else if (ins === 'fl') add(new T.CylinderGeometry(0.014, 0.014, 0.5, 8), silver, 0.16, hy - 0.08, -0.1, 0, 0, Math.PI / 2 - 0.15);
      else if (ins === 'ob' || ins === 'cl') { add(new T.CylinderGeometry(0.018, 0.03, 0.4, 8), black, 0, hy - 0.22, -0.2, 0.55) }
      else if (ins === 'bn') add(new T.CylinderGeometry(0.035, 0.035, 0.75, 10), wood, 0.1, hy - 0.18, -0.12, 0.2, 0, -0.25);
      else if (ins === 'hn') { add(new T.TorusGeometry(0.13, 0.03, 8, 24), gold, 0.12, hy - 0.3, -0.12, 0, 1.2); add(new T.ConeGeometry(0.08, 0.14, 14, 1, true), gold, 0.24, hy - 0.36, -0.02, 0, 0, -1.2) }
      else if (ins === 'tp') { add(new T.CylinderGeometry(0.02, 0.02, 0.3, 8), gold, 0, hy - 0.04, -0.26, Math.PI / 2 - 0.2); add(new T.ConeGeometry(0.06, 0.1, 14, 1, true), gold, 0, hy - 0.08, -0.44, -Math.PI / 2 - 0.2) }
      else if (ins === 'tb') { add(new T.CylinderGeometry(0.02, 0.02, 0.6, 8), gold, 0, hy - 0.12, -0.38, Math.PI / 2 - 0.3); add(new T.ConeGeometry(0.08, 0.14, 14, 1, true), gold, 0, hy - 0.2, -0.7, -Math.PI / 2 - 0.3) }
      else if (ins === 'tu') { add(new T.CylinderGeometry(0.07, 0.11, 0.5, 14), gold, 0.02, 0.6, -0.18); add(new T.ConeGeometry(0.17, 0.2, 18, 1, true), gold, 0.02, 0.92, -0.18, Math.PI) }
      else if (ins === 'timp') {
        [[-0.36, -0.36, 0.3], [0, -0.48, 0.34], [0.36, -0.36, 0.3]].forEach(function (q) {
          var k = add(new T.SphereGeometry(q[2], 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), copper, q[0], 0.62, q[1]); k.material.side = T.DoubleSide;
          add(new T.CylinderGeometry(q[2], q[2], 0.02, 24), hide, q[0], 0.63, q[1]);
          add(new T.CylinderGeometry(0.02, 0.02, 0.3, 6), dark, q[0], 0.17, q[1]);
        });
      } else if (ins === 'bd') {
        add(new T.CylinderGeometry(0.34, 0.34, 0.24, 24), mat(0xF2E7D3, { roughness: 0.8 }), 0, 0.52, -0.38, 0, 0, Math.PI / 2);
        add(new T.TorusGeometry(0.34, 0.025, 8, 28), mat(FAM.pc), 0.12, 0.52, -0.38, 0, Math.PI / 2); add(new T.TorusGeometry(0.34, 0.025, 8, 28), mat(FAM.pc), -0.12, 0.52, -0.38, 0, Math.PI / 2);
      } else if (ins === 'cym') {
        [-0.2, 0.2].forEach(function (x) { add(new T.CylinderGeometry(0.17, 0.17, 0.012, 24), gold, x, 0.75, -0.18, 0, 0, Math.PI / 2 + (x > 0 ? -0.3 : 0.3)) });
      }
      w.lookAt(0, y, CZ); /* 지휘자 쪽 보기 */
      w.rotation.y += Math.PI;
      w.userData.pick = { sec: sec, ins: ins }; w.userData.y = y; w.userData.mats = [body];
      g.add(w); PL.push(w); return w;
    }
    /* 무대·단 */
    var stage = new T.Mesh(new T.CylinderGeometry(6.6, 6.7, 0.18, 72, 1, false, Math.PI / 2, Math.PI), mat(0xC9955E, { roughness: 0.6 }));
    stage.position.set(0, -0.09, CZ); g.add(stage);
    var apron = new T.Mesh(new T.BoxGeometry(13.4, 0.18, 0.8), mat(0xC9955E, { roughness: 0.6 })); apron.position.set(0, -0.09, CZ + 0.4); g.add(apron);
    riser(2.95, 3.85, 0.18, -52, 52, 0xB98450); riser(3.85, 4.85, 0.36, -62, 62, 0xAE7A47); riser(4.85, 6.0, 0.54, -50, 50, 0xA2703F);
    /* 현악기: 앞 두 줄(왼쪽 바이올린 → 비올라 → 첼로, 오른쪽 끝 콘트라베이스) */
    [['vln', -74], ['vln', -54], ['vln', -34], ['vln', -14], ['vla', 8], ['vla', 28], ['vc', 50], ['vc', 72]].forEach(function (q) { man('str', q[0], 1.75, q[1], 0) });
    [['vln', -70], ['vln', -54], ['vln', -38], ['vln', -22], ['vla', -4], ['vla', 12], ['vc', 30], ['vc', 46], ['cb', 64], ['cb', 78]].forEach(function (q) { man('str', q[0], 2.5, q[1], 0) });
    /* 목관: 플루트·오보에 / 클라리넷·바순 */
    [['fl', -36], ['fl', -24], ['ob', -12], ['ob', 0], ['cl', 12], ['cl', 24], ['bn', 36], ['bn', 47]].forEach(function (q) { man('ww', q[0], 3.4, q[1], 0.18) });
    /* 금관: 왼쪽 호른, 가운데 트럼펫, 오른쪽 트롬본·튜바 */
    [['hn', -54], ['hn', -44], ['hn', -34], ['tp', -14], ['tp', -4], ['tp', 6], ['tb', 22], ['tb', 32], ['tb', 42], ['tu', 54]].forEach(function (q) { man('br', q[0], 4.35, q[1], 0.36) });
    /* 타악기: 큰북 · 팀파니 · 심벌즈 */
    man('pc', 'bd', 5.45, -26, 0.54); man('pc', 'timp', 5.45, 0, 0.54); man('pc', 'cym', 5.45, 26, 0.54);
    /* 지휘자: 지휘대 위, 관객을 등지고 섬 */
    cond = new T.Group(); cond.position.set(0, 0, CZ);
    var pod = new T.Mesh(new T.BoxGeometry(0.62, 0.2, 0.62), mat(0x6B3F86, { roughness: 0.55 })); pod.position.y = 0.1; cond.add(pod);
    var cb2 = mat(0x2A2140, { roughness: 0.55 });
    [-0.07, 0.07].forEach(function (x) { var l = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 0.36, 8), black); l.position.set(x, 0.38, 0); cond.add(l) });
    var ct = new T.Mesh(new T.CylinderGeometry(0.13, 0.17, 0.5, 14), cb2); ct.position.y = 0.8; cond.add(ct);
    var ch = new T.Mesh(new T.SphereGeometry(0.12, 16, 12), skin); ch.position.y = 1.16; cond.add(ch);
    var chh = new T.Mesh(new T.SphereGeometry(0.124, 16, 8, 0, Math.PI * 2, 0, Math.PI / 1.6), black); chh.position.y = 1.17; chh.rotation.x = -0.3; cond.add(chh);
    var arm = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.4, 8), cb2); arm.position.set(0.2, 1.0, -0.12); arm.rotation.set(-0.9, 0, -0.5); cond.add(arm);
    var baton = new T.Mesh(new T.CylinderGeometry(0.006, 0.01, 0.38, 6), mat(0xFFFFFF)); baton.position.set(0.3, 1.2, -0.36); baton.rotation.set(-1.0, 0, -0.4); cond.add(baton);
    cond.userData.pick = { sec: 'all' }; g.add(cond);

    /* 소리 나는 동안 빛나고 들썩이기 */
    var on = null, sts = [];
    function hi(x) {
      on = x;
      PL.forEach(function (w) {
        var p = w.userData.pick, lit = x && (x.sec === 'all' || (p.sec === x.sec && (!x.ins || x.ins === p.ins)));
        w.userData.lit = !!lit; w.userData.mats[0].emissive.setHex(lit ? FAM[p.sec] : 0); w.userData.mats[0].emissiveIntensity = lit ? 0.9 : 0; w.scale.setScalar(lit ? 1.12 : 1);
        if (!lit) w.position.y = w.userData.y;
      });
      sts.forEach(function (o) { o.st.dirty = true; o.st.anim = x ? bob : null; o.kick() });
    }
    function bob(now) {
      var t = now / 1000;
      PL.forEach(function (w, i) { if (w.userData.lit) w.position.y = w.userData.y + Math.abs(Math.sin(t * 5 + i * 0.7)) * 0.05 });
      baton.rotation.z = -0.4 + Math.sin(t * 4) * 0.35;
      return !!on;
    }
    ORC.hl.push(hi);
    return {
      labels: [['현악기', at(2.1, -48)[0], 1.05, at(2.1, -48)[1]], ['목관악기', 0, 1.25, at(3.4, 0)[1]], ['금관악기', at(4.35, -44)[0], 1.5, at(4.35, -44)[1]],
        ['타악기', 0, 1.75, at(5.45, 0)[1]], ['지휘자', 0, 1.55, CZ]],
      floor: null, cam: [0, 5.6, 9.4], look: [0, 0.35, -0.35], spin: false, ry: 0, rx: 0, ryLim: 0.7, rxLim: [-0.15, 0.25],
      hint: '누르면 소리 · 끌어서 돌려 보기',
      fov: function (a) { return Math.max(28, 2 * Math.atan(Math.tan(23.5 * Math.PI / 180) / a) * 180 / Math.PI) }, /* 좁은 화면에서도 양 끝이 보이게 */
      pick: function (p) { if (ORC.play) ORC.play(p.sec, p.ins) },
      live: function (st, kick) { sts.push({ st: st, kick: kick }) }
    };
  }

  function shadow(y) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 32);
    gr.addColorStop(0, 'rgba(42,33,64,.42)'); gr.addColorStop(1, 'rgba(42,33,64,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    var m = new T.Mesh(new T.PlaneGeometry(6.4, 3.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; return m;
  }

  /* 그리는 판(WebGL)은 쪽 전체에서 하나만 만들어 함께 씀: 브라우저가 한 쪽에 여는 WebGL 판 수에 한도가 있어(휴대폰은 더 적음)
     그림마다 하나씩 열면 국악기 13개 쪽에서 먼저 연 그림이 하얗게 사라짐. 각 그림 칸에는 보통 캔버스를 두고 그린 결과를 옮겨 그림. */
  var R = null;
  function rend() {
    if (R) return R;
    try { R = new T.HJRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }) } catch (e) { return null }
    if (!R.getContext()) { R = null; return null }
    R.hjReady = function () { LIVE.forEach(function (st) { st.dirty = true; kick(st) }) };
    R.domElement.addEventListener('webglcontextlost', function (e) { e.preventDefault(); R = null; LIVE.forEach(function (st) { st.dirty = true }) });
    return R;
  }
  function mount(box) {
    var k = box.getAttribute('data-k'), cv = document.createElement('canvas'), r = rend(), c2 = cv.getContext('2d');
    if (!r || !c2) return;
    var sc = new T.Scene(), cam = new T.PerspectiveCamera(28, 4 / 3, 0.1, 50), g = new T.Group();
    sc.add(new T.HemisphereLight(0xFFFFFF, 0xCDB8F0, 2.3));
    var sun = new T.DirectionalLight(0xFFFFFF, 2.5); sun.position.set(-3, 5, 4); sc.add(sun);
    var back = new T.DirectionalLight(0xFFE9C4, 0.8); back.position.set(4, 2, -3); sc.add(back);
    var info = M3D[k](g); sc.add(g); if (info.floor != null) sc.add(shadow(info.floor));
    var cp = info.cam || [1.5, 2.9, 10.6], lk = info.look || [0, -0.3, 0]; cam.position.set(cp[0], cp[1], cp[2]); cam.lookAt(lk[0], lk[1], lk[2]);
    var tags = info.labels.map(function (l) { var s = document.createElement('span'); s.className = 'p3-tag'; s.textContent = l[0]; box.appendChild(s); return { el: s, p: new T.Vector3(l[1], l[2], l[3]) } });
    var hint = document.createElement('span'); hint.className = 'p3-hint'; hint.textContent = info.hint || '↔ 끌어서 돌려 보기'; box.appendChild(hint);
    box.insertBefore(cv, box.firstChild); box.classList.add('is3d');
    var st = { box: box, cv: cv, c2: c2, sc: sc, cam: cam, g: g, tags: tags, on: false, spin: !calm && info.spin !== false, ry: info.ry == null ? -0.35 : info.ry, rx: info.rx == null ? 0.08 : info.rx, w: 0, h: 0, last: 0, dirty: true, anim: null, fov: info.fov };
    var yl = info.ryLim || 99, xl = info.rxLim || [-0.45, 0.6];
    g.rotation.set(st.rx, st.ry, 0);
    /* 크게 보기 창의 돌리기 단추(2026-12-17): 천천히 돌아 그 각도에 멈춤 */
    var ry0 = st.ry, rx0 = st.rx;
    function tween(ry, rx) {
      var a = st.ry, b = st.rx, t0 = 0; st.spin = false; hint.style.opacity = 0;
      st.tw = function (now) { if (!t0) t0 = now; var k = calm ? 1 : Math.min(1, (now - t0) / 360); k = 1 - Math.pow(1 - k, 3); st.ry = a + (ry - a) * k; st.rx = b + (rx - b) * k; return k < 1 };
      kick();
    }
    box._p3 = {
      turn: function (d) { tween(Math.max(-yl, Math.min(yl, st.ry + d)), st.rx) },
      tilt: function (d) { tween(st.ry, Math.max(xl[0], Math.min(xl[1], st.rx + d))) },
      home: function () { tween(ry0, rx0) }
    };
    var drag = null;
    cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, ry: st.ry, rx: st.rx, id: e.pointerId, moved: false } });
    cv.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
      if (!drag.moved) { drag.moved = true; try { cv.setPointerCapture(e.pointerId) } catch (er) {} st.spin = false; hint.style.opacity = 0; box.classList.add('grab') }
      st.ry = Math.max(-yl, Math.min(yl, drag.ry + dx * 0.012)); st.rx = Math.max(xl[0], Math.min(xl[1], drag.rx + dy * 0.008)); st.dirty = true; kick(st);
    });
    /* 누를 수 있는 입체 그림(오케스트라): 끌지 않고 누르면 그 자리의 물체를 info.pick에 알려 줌 */
    function hit(e) {
      var rc = cv.getBoundingClientRect(), v = new T.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1), ray = new T.Raycaster();
      g.updateMatrixWorld(); ray.setFromCamera(v, cam); var h = ray.intersectObjects(g.children, true);
      for (var i = 0; i < h.length; i++) { var o = h[i].object; while (o && !o.userData.pick) o = o.parent; if (o) return o.userData.pick }
      return null;
    }
    if (info.pick) cv.addEventListener('pointermove', function (e) { if (!drag && e.pointerType === 'mouse') cv.style.cursor = hit(e) ? 'pointer' : '' });
    var up = function (e) {
      if (drag && drag.moved) box._drag = Date.now();
      else if (drag && info.pick && e && e.type === 'pointerup') { var p = hit(e); if (p) info.pick(p) }
      drag = null; box.classList.remove('grab');
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    if (info.live) info.live(st, function () { kick() });
    LIVE.push(st); vis.observe(box); kick(st);
  }

  function size(st) {
    var w = st.box.clientWidth, h = st.cv.clientHeight, pr = Math.min(window.devicePixelRatio || 1, 2);
    if (w && h && (w !== st.w || h !== st.h)) { st.w = w; st.h = h; st.cv.width = Math.round(w * pr); st.cv.height = Math.round(h * pr); st.cam.aspect = w / h; st.cam.fov = st.fov ? st.fov(w / h) : w / h < 1.25 ? 36 : 28; st.cam.updateProjectionMatrix(); st.dirty = true }
  }
  function draw(st, now) {
    size(st);
    if (st.spin) { st.ry += Math.min(now - (st.last || now), 50) * 0.00035; st.dirty = true }
    if (st.anim) { if (st.anim(now) === false) st.anim = null; st.dirty = true }
    if (st.tw) { if (st.tw(now) === false) st.tw = null; st.dirty = true }
    st.last = now;
    if (!st.dirty) return;
    var r = rend(); if (!r || !st.w) return;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.setSize(st.w, st.h, false);
    st.g.rotation.set(st.rx, st.ry, 0); r.hjFix = { w: st.w, h: st.h, at: 'tl' }; r.render(st.sc, st.cam); st.dirty = false;
    st.c2.clearRect(0, 0, st.cv.width, st.cv.height); st.c2.drawImage(r.domElement, 0, 0, st.cv.width, st.cv.height);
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
      if (!document.body.contains(st.box)) return false;
      if (st.on && !document.hidden) { draw(st, now); if (st.spin || st.anim || st.tw) more = true }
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

// 그림 크게 보기(2026-12-16 악기 카드, 2026-12-17 선생님: '음악감상실 설명 그림을 누르면 팝업처럼 크게 돌려 보게'):
// 그림 있는 카드(.mu-card.haspic)와 낱말 그림 카드(.mu-term)를 누르거나 그림 왼쪽 아래 '크게 보기' 단추를 누르면 가운데 창에 크게 떠요.
// 창 안 입체 그림은 끌어서 돌리고, 밑 단추로 왼쪽·오른쪽·위·아래로 돌리거나 처음 모습으로. Esc·바깥·✕로 닫힘.
(function () {
  var ov = null, last = null, SEL = '.mu-card.haspic, .mu-term';
  function close() { if (!ov) return; ov.remove(); ov = null; document.body.classList.remove('mu-popon'); if (last) try { last.focus() } catch (e) {} }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') }
  function open(card, from) {
    close(); last = from || card;
    var term = card.classList.contains('mu-term');
    var sv = card.querySelector('.mu-pic>svg'), pc = card.querySelector('.mu-pic');
    var body = document.createElement('div'); body.className = 'mu-popc mu-card haspic' + (term ? ' mu-popt' : ''); body.style.cssText = card.getAttribute('style') || '';
    var html = '';
    if (sv) html += '<span class="mu-pic" data-k="' + esc(pc.getAttribute('data-k')) + '" role="img" aria-label="' + esc(pc.getAttribute('aria-label') || '') + '">' + sv.outerHTML + '</span>'
      + '<div class="mu-p3c" role="group" aria-label="그림 돌리기"><span class="mu-p3l">돌려 보기</span>'
      + '<button type="button" data-t="-0.79" aria-label="왼쪽으로 돌리기">◀ 왼쪽</button><button type="button" data-t="0.79" aria-label="오른쪽으로 돌리기">오른쪽 ▶</button>'
      + '<button type="button" data-x="0.3" aria-label="위에서 보기">▲ 위</button><button type="button" data-x="-0.3" aria-label="아래에서 보기">▼ 아래</button>'
      + '<button type="button" class="q" data-h="1">↺ 처음 모습</button></div>';
    var src = term ? card.querySelector('.mu-tt') : card;
    [].forEach.call(src ? src.children : [], function (c) { if (!c.classList.contains('mu-pic') && !c.classList.contains('mu-zoom')) html += c.outerHTML });
    body.innerHTML = html;
    ov = document.createElement('div'); ov.className = 'mu-pop'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    var t = card.querySelector('b'); ov.setAttribute('aria-label', (t ? t.textContent : '') + ' 크게 보기');
    var x = document.createElement('button'); x.type = 'button'; x.className = 'mu-popx'; x.setAttribute('aria-label', '닫기'); x.textContent = '✕';
    body.insertBefore(x, body.firstChild); ov.appendChild(body); document.body.appendChild(ov);
    document.body.classList.add('mu-popon'); x.onclick = close;
    ov.addEventListener('click', function (e) {
      if (e.target === ov) { close(); return }
      var bt = e.target.closest && e.target.closest('.mu-p3c button'), big = body.querySelector('.mu-pic');
      if (!bt || !big || !big._p3) return;
      if (bt.hasAttribute('data-h')) big._p3.home();
      else if (bt.hasAttribute('data-x')) big._p3.tilt(+bt.getAttribute('data-x'));
      else big._p3.turn(+bt.getAttribute('data-t'));
    });
    x.focus();
  }
  function prep() {
    document.querySelectorAll(SEL).forEach(function (c) {
      if (c.hasAttribute('data-pop') || c.closest('#slides') || c.closest('.mu-pop')) return;
      var pc = c.querySelector('.mu-pic'); if (!pc) return;
      c.setAttribute('data-pop', '1');
      var t = c.querySelector('b'), name = (t ? t.textContent : '') + ' 크게 보기';
      if (!c.classList.contains('mu-term')) { c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', name) }
      var z = document.createElement('button'); z.type = 'button'; z.className = 'mu-zoom'; z.setAttribute('aria-label', name); z.innerHTML = '<span aria-hidden="true">⤢</span> 크게 보기';
      pc.appendChild(z);
    });
  }
  document.addEventListener('click', function (e) {
    var z = e.target.closest && e.target.closest('.mu-zoom');
    if (z) { var zc = z.closest('[data-pop]'); if (zc) { e.preventDefault(); open(zc, z) } return }
    var c = e.target.closest && e.target.closest('.mu-card[data-pop], .mu-term[data-pop]'); if (!c || e.target.closest('a, button')) return;
    var pc = c.querySelector('.mu-pic'); if (pc && pc._drag && Date.now() - pc._drag < 500) return;
    open(c);
  });
  document.addEventListener('keydown', function (e) {
    if (ov && e.key === 'Escape') { close(); return }
    if (ov && e.key === 'Tab') { var f = ov.querySelectorAll('button, a[href]'); if (f.length) { var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() } } return }
    var c = document.activeElement; if (c && c.matches && c.matches('.mu-card[data-pop]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(c) }
  });
  prep(); if (window.MutationObserver) new MutationObserver(prep).observe(document.body, { childList: true, subtree: true });
})();

// 오케스트라 진짜 소리(2026-12-16 밤): 악기 무리 단추(음악이론 20 자리 그림 밑) · 서양 악기 카드의 ▶ 진짜 소리(19). 녹음은 VSCO 2 CE(CC0, ../lib/orch/)
(function () {
  if (!window.MU || !MU.inst) return;
  var ORC = window.MUorch = window.MUorch || { hl: [] };
  var NAME = { vln: '바이올린', vla: '비올라', vc: '첼로', cb: '콘트라베이스', hp: '하프', fl: '플루트', ob: '오보에', cl: '클라리넷', bn: '바순', hn: '호른', tp: '트럼펫', tb: '트롬본', tu: '튜바',
    timp: '팀파니', bd: '큰북', sn: '작은북', cym: '심벌즈', tri: '트라이앵글', xy: '실로폰' };
  var SEC = { str: ['현악기', ['vln', 'vla', 'vc', 'cb']], ww: ['목관악기', ['fl', 'ob', 'cl', 'bn']], br: ['금관악기', ['hn', 'tp', 'tb', 'tu']], pc: ['타악기', ['timp', 'bd', 'cym', 'tri']] };
  var SEMI = { vln: 2, vc: -2, cb: 1, ob: -2, tp: -2 }; /* 함께 울릴 때 바장조 화음(파·라·도)이 되도록 반음 옮김 */
  var OF = {}; Object.keys(SEC).forEach(function (s) { SEC[s][1].forEach(function (k) { OF[k] = s }) });
  function tune(sec) {
    var ks = SEC[sec][1], L = [], t = ks.length * 1.05 + 0.15;
    ks.forEach(function (k, i) { L.push({ k: k, at: i * 1.05, dur: 0.95, semi: SEMI[k] || 0, sec: sec, ins: k, name: NAME[k] }) });
    if (sec === 'pc') L.push({ k: 'timp', at: t, dur: 2.4, vol: 0.8, sec: sec, name: '타악기 모두 함께' }, { k: 'bd', at: t, vol: 0.6 }, { k: 'cym', at: t, dur: 2.6, vol: 0.45 });
    else ks.forEach(function (k, i) { L.push({ k: k, at: t, dur: 2.6, vol: 0.45, semi: SEMI[k] || 0, sec: sec, name: i ? '' : SEC[sec][0] + ' 모두 함께' }) });
    return L;
  }
  function all() {
    var L = [{ k: 'timp', at: 0, dur: 2.8, vol: 0.75, sec: 'all', name: '오케스트라 모두 함께' }, { k: 'cym', at: 0, dur: 2.8, vol: 0.35 }];
    ['str', 'ww', 'br'].forEach(function (s) { SEC[s][1].forEach(function (k) { L.push({ k: k, at: 0, dur: 2.8, vol: 0.27, semi: SEMI[k] || 0 }) }) });
    return L;
  }
  var cur = null;
  function show(x, btn) {
    if (x && !x.name) return;
    document.querySelectorAll('.orch-now').forEach(function (e) { e.textContent = x ? '지금 소리: ' + x.name : '' });
    ORC.hl.forEach(function (f) { f(x || null) });
    if (!x && cur) { cur.classList.remove('on'); cur = null }
  }
  function go(L, btn) {
    if (cur) cur.classList.remove('on');
    cur = btn || null; if (cur) cur.classList.add('on');
    MU.inst(L, function (x) { show(x) });
  }
  /* 3D 그림에서 누른 연주자(ins) 하나, 또는 무리 전체 */
  ORC.play = function (sec, ins, btn) {
    if (sec === 'all') return go(all(), btn);
    if (ins) return go([{ k: ins, at: 0, dur: 2.4, sec: sec, ins: ins, name: NAME[ins] }], btn);
    go(tune(sec), btn);
  };
  function snd(key) {
    if (key === 'perc') return [{ k: 'sn', at: 0, dur: 0.8, name: '작은북' }, { k: 'bd', at: 0.85, dur: 0.8, name: '큰북' }, { k: 'cym', at: 1.7, dur: 1.3, name: '심벌즈' }, { k: 'tri', at: 3.0, dur: 2, name: '트라이앵글' }];
    return [{ k: key, at: 0, dur: 2.6, name: NAME[key] }];
  }

  /* 음악이론 20: 납작한 자리 그림 위에 입체 그림 칸, 밑에 무리별 소리 단추 */
  document.querySelectorAll('.orch').forEach(function (o) {
    var box = document.createElement('div'); box.className = 'mu-pic orch3d'; box.setAttribute('data-k', 'orch');
    box.setAttribute('role', 'img'); box.setAttribute('aria-label', '오케스트라 자리 입체 그림: 지휘자 앞부터 현악기, 목관악기, 금관악기, 타악기');
    if (window.WebGLRenderingContext && window.IntersectionObserver) {
      o.parentNode.insertBefore(box, o);
      /* 입체 그림을 못 그리면(WebGL 판을 못 열거나 three.js를 못 불러옴) 빈 칸을 거두고 납작한 그림만 둠 */
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(function () { if (!box.classList.contains('is3d')) box.remove() }, 9000) } });
      io.observe(box);
    }
    var row = document.createElement('div'); row.className = 'orch-btns'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', '악기 무리 진짜 소리 듣기');
    row.innerHTML = [['str', '바이올린·비올라·첼로·콘트라베이스'], ['ww', '플루트·오보에·클라리넷·바순'], ['br', '호른·트럼펫·트롬본·튜바'], ['pc', '팀파니·큰북·심벌즈·트라이앵글'], ['all', '지휘자 손짓에 맞춰 다 같이']].map(function (q) {
      return '<button type="button" class="orch-b o-' + q[0] + '" data-sec="' + q[0] + '"><b>▶ ' + (q[0] === 'all' ? '모두 함께' : SEC[q[0]][0]) + '</b><span>' + q[1] + '</span></button>';
    }).join('');
    var now = document.createElement('p'); now.className = 'orch-now'; now.setAttribute('aria-live', 'polite');
    o.parentNode.insertBefore(now, o.nextSibling); o.parentNode.insertBefore(row, o.nextSibling);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.orch-b, .mu-snd'); if (!b) return;
    if (b.classList.contains('on')) { MU.stop(); show(null); return }
    if (b.classList.contains('orch-b')) return ORC.play(b.getAttribute('data-sec'), null, b);
    var k = b.getAttribute('data-snd');
    if (k === 'pno') {
      MU.stop(); if (cur) cur.classList.remove('on'); cur = null;
      [60, 64, 67, 72].forEach(function (m, i) { setTimeout(function () { MU.playMidi(m, i < 3 ? 0.5 : 1.4) }, i * 380) });
      setTimeout(function () { [60, 64, 67].forEach(function (m) { MU.playMidi(m, 1.6) }) }, 1600);
      return;
    }
    go(snd(k), b);
  });
})();
