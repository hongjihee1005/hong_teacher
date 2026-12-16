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
    daegeum: daegeum, sogeum: sogeum, danso: danso, piri: piri, taepyeongso: taepyeongso, orch: orch };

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
    try { R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }) } catch (e) { return null }
    if (!R.getContext()) { R = null; return null }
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
    st.last = now;
    if (!st.dirty) return;
    var r = rend(); if (!r || !st.w) return;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.setSize(st.w, st.h, false);
    st.g.rotation.set(st.rx, st.ry, 0); r.render(st.sc, st.cam); st.dirty = false;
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
      if (st.on && !document.hidden) { draw(st, now); if (st.spin || st.anim) more = true }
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

// 악기 카드 크게 보기(2026-12-16): 그림 있는 카드를 누르면 가운데에 크게 떠요
(function () {
  var ov = null, last = null;
  function close() { if (!ov) return; ov.remove(); ov = null; document.body.classList.remove('mu-popon'); if (last) try { last.focus() } catch (e) {} }
  function open(card) {
    close(); last = card;
    var sv = card.querySelector('.mu-pic>svg'), pc = card.querySelector('.mu-pic');
    var body = document.createElement('div'); body.className = 'mu-popc mu-card haspic'; body.style.cssText = card.getAttribute('style') || '';
    var html = '';
    if (sv) html += '<span class="mu-pic" data-k="' + pc.getAttribute('data-k') + '" role="img" aria-label="' + (pc.getAttribute('aria-label') || '') + '">' + sv.outerHTML + '</span>';
    [].forEach.call(card.children, function (c) { if (!c.classList.contains('mu-pic')) html += c.outerHTML });
    body.innerHTML = html;
    ov = document.createElement('div'); ov.className = 'mu-pop'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    var t = card.querySelector('b'); ov.setAttribute('aria-label', (t ? t.textContent : '') + ' 크게 보기');
    var x = document.createElement('button'); x.type = 'button'; x.className = 'mu-popx'; x.setAttribute('aria-label', '닫기'); x.textContent = '✕';
    body.insertBefore(x, body.firstChild); ov.appendChild(body); document.body.appendChild(ov);
    document.body.classList.add('mu-popon'); x.onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov) close() });
    x.focus();
  }
  function prep() {
    document.querySelectorAll('.mu-card.haspic:not([data-pop])').forEach(function (c) {
      if (c.closest('#slides') || c.closest('.mu-pop')) return;
      c.setAttribute('data-pop', '1'); c.tabIndex = 0; c.setAttribute('role', 'button');
      var t = c.querySelector('b'); c.setAttribute('aria-label', (t ? t.textContent : '') + ' 크게 보기');
    });
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('.mu-card[data-pop]'); if (!c || e.target.closest('a, button')) return;
    var pc = c.querySelector('.mu-pic'); if (pc && pc._drag && Date.now() - pc._drag < 500) return;
    open(c);
  });
  document.addEventListener('keydown', function (e) {
    if (ov && e.key === 'Escape') { close(); return }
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
