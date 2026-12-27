/* 음악이론·음악 감상실 화면(2026-12-26 재디자인): 한 장면씩 — 표지 · 배우기 · 해 보기 · 문제 · 들어 볼 음악 · 정리. 아래 악보의 음표(감상실은 무대 조명)가 차례. 활동지 인쇄. 자료 window.MT, 입체 악기는 model3d.js */
(function () {
  var D = window.MT, $ = function (id) { return document.getElementById(id) }, esc = MU.esc, WS = [];
  function wid(spec) { WS.push(spec); return WS.length - 1 }
  function yt(q) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) }
  /* 낱말·악기 그림과 사진·영상 찾기(2026-12-13, 그림은 terms.py·pics/) */
  function gim(q) { return 'https://www.google.com/search?tbm=isch&safe=active&q=' + encodeURIComponent(q) }
  function pic(k, alt) { var p = (D.pics || {})[k]; return p ? '<span class="mu-pic" data-k="' + esc(k) + '" role="img" aria-label="' + esc(alt) + ' 그림">' + p + '</span>' : '' }

  var FIND = '소리 찾아 듣기';
  function links(l, big) { return l.length ? '<span class="lk' + (big ? ' big' : '') + '">' + l.map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener">' + x[0] + '{i:out}</a>' }).join('') + '</span>' : '' }
  /* 그림 있는 낱말·악기: 하나를 크게(입체로 돌려 보기), 나머지는 아래 이름을 눌러 바꿈 */
  function gone(x) { return '<div class="gp">' + pic(x.p, x.t) + '</div><div class="gt"><strong>' + x.t + '</strong>' + (x.sub ? '<em>' + x.sub + '</em>' : '') + '<p>' + x.d + '</p>' + (x.snd ? '<button type="button" class="mu-snd" data-snd="' + x.snd + '">{i:play}진짜 소리</button>' : '') + links(x.l) + '<div class="tn"><button type="button" data-act="turn" data-t="-.79" aria-label="왼쪽으로 돌리기">{i:prev}</button><button type="button" data-act="turn" data-t=".79" aria-label="오른쪽으로 돌리기">{i:next}</button><span>끌어서 돌려 봐요</span></div></div>' }
  function gal(L) { var k = wid({ L: L }); return '<div class="gal" data-wid="' + k + '"><nav>' + L.map(function (x, i) { return '<button type="button" data-act="pick" data-i="' + i + '"' + (i ? '' : ' aria-current="true"') + '>' + x.t + '</button>' }).join('') + '</nav><div class="gv">' + gone(L[0]) + '</div></div>' }
  /* ── 위젯 ── */
  function staffBox(o, opt) {
    var k = wid(o), names = o.names;
    return '<div class="mu-w mu-stf" data-wid="' + k + '">' + (o.cap ? '<p class="cap">' + o.cap + '</p>' : '') + '<div class="svgw">' + MU.staff(o) + '</div>' +
      ((o.play !== false || o.toggle) ? '<div class="mu-ctl">' + (o.play !== false ? '<button type="button" class="mu-b go" data-act="play">{i:play}들어 보기</button><button type="button" class="mu-b" data-act="stop">멈춤</button>' : '') +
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
        '</div><p class="gmsg" aria-live="polite"></p><div class="mu-ctl"><button type="button" class="mu-b" data-act="gnext">다른 음</button><span class="gsc"></span></div></div>';
    },
    tempo: function (o) {
      var k = wid(o);
      return '<div class="mu-w" data-wid="' + k + '">' + (o.cap ? '<p class="cap">' + o.cap + '</p>' : '') + '<div class="svgw">' + MU.staff({ n: o.n, key: o.key, clef: o.clef, time: o.time }) + '</div><div class="mu-list">' +
        o.items.map(function (it, i) { return '<button type="button" class="mu-li" data-act="tempo" data-i="' + i + '"><b>' + it[0] + '</b><span>' + it[2] + '</span><i>' + (o.dyn ? '' : '♩ = ' + it[1]) + '</i></button>' }).join('') + '</div><div class="mu-ctl"><button type="button" class="mu-b" data-act="stop">멈춤</button></div></div>';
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
        '<div class="mu-ctl"><button type="button" class="mu-b go" data-act="jang">{i:play}장단 듣기(2번)</button><button type="button" class="mu-b" data-act="stop">멈춤</button></div></div>';
    },
    terms: function (o) { return gal(o.items.map(function (it) { return { t: it.t, d: it.d, p: it.p, l: [['사진 찾기', gim(it.q)], ['영상 찾기', yt(it.q)]] } })) },
    cards: function (o) {
      var L = o.items.map(function (it) { return { t: it.t, sub: it.sub, d: it.d, p: it.p, c: it.c, snd: it.snd, l: (it.pq ? [['사진 찾기', gim(it.pq)]] : []).concat(it.q ? [[FIND, yt(it.q)]] : []) } });
      if (L.every(function (x) { return x.p })) return gal(L);
      if (L.length === 1) return '<div class="fd"><p>' + L[0].d + '</p>' + links(L[0].l, 1) + '</div>';
      return '<ul class="cl" style="--n:' + (L.length > 5 ? 4 : L.length === 5 ? 5 : L.length) + '">' + L.map(function (x) { return '<li style="--k:' + (x.c || 'var(--c)') + '"><strong>' + x.t + '</strong>' + (x.sub ? '<em>' + x.sub + '</em>' : '') + '<p>' + x.d + '</p>' + links(x.l) + '</li>' }).join('') + '</ul>';
    },
    round: function (o) {
      var k = wid(o);
      return '<div class="mu-w mu-stf" data-wid="' + k + '">' + (o.cap ? '<p class="cap">' + o.cap + '</p>' : '') + '<div class="svgw">' + MU.staff(o) + '</div>' +
        '<p class="rlg"><span><i style="background:#E0663A"></i>처음 모둠이 부르는 음</span><span><i style="background:#2F74E0"></i>두 번째 모둠이 부르는 음</span></p>' +
        '<div class="mu-ctl"><button type="button" class="mu-b r1" data-act="r1">처음 모둠</button><button type="button" class="mu-b r2" data-act="r2">두 번째 모둠</button><button type="button" class="mu-b go" data-act="rall">{i:play}함께(돌림노래)</button><button type="button" class="mu-b" data-act="stop">멈춤</button>' + (o.toggle ? '<button type="button" class="mu-b" data-act="names" aria-pressed="false">계이름 보기</button>' : '') + '</div>' +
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
    if (act === 'pick') { MU.stop(); var i = +b.dataset.i; box.querySelectorAll('nav button').forEach(function (x, j) { x.toggleAttribute('aria-current', j === i); if (j === i) x.setAttribute('aria-current', 'true') }); box.querySelector('.gv').innerHTML = gone(o.L[i]); fit(); return; }
    if (act === 'turn') { var p3 = box.querySelector('.mu-pic'); if (p3 && p3._p3 && p3._p3.turn) p3._p3.turn(+b.dataset.t); return; }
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
      var qb = b.closest('.mu-q'), n = +qb.dataset.q, q = D.quiz[n], vv = +b.dataset.v, good = vv === q.a;
      if (QOK[n] === 2) return;
      b.classList.add(good ? 'ok' : 'no'); QOK[n] = good ? (QOK[n] === undefined ? 2 : 2) : 1;
      if (good) QS[n] = QS[n] === undefined ? 1 : QS[n]; else QS[n] = 0;
      var m = qb.querySelector('.qmsg'); m.className = 'qmsg ' + (good ? 'g' : 'r'); m.innerHTML = good ? '맞았어요! ' + (q.e || '') : '다시 생각해 봐요.'; if (good) document.body.classList.add('ready');
      fit(); return;
    }
    if (act === 'qplay') { var q2 = D.quiz[+b.closest('.mu-q').dataset.q]; MU.play({ n: q2.play.n, key: q2.play.key, bpm: q2.play.bpm, vol: q2.play.vol }); return; }
  });
  /* 처음 게임 문제 */
  function initGames(root) { root.querySelectorAll('.mu-game').forEach(function (g) { game(g, WS[+g.dataset.wid]) }) }

  /* ── 장면 ── */
  var QOK = {}, QS = {}, S = [], cur = -1, IMG = D.img, SEC = D.sec, SAVE = 'hj-music-v1';
  function sec(c, i, k) {
    var w = widget(c.w), one = !c.w;
    return { k: k, t: c.h, h: function () { return one ? '<div class="tw"><div class="tx"><h2>' + c.h + '</h2><div class="mu-p">' + c.p + '</div></div><img src="' + IMG + '" alt="" width="640" height="480"></div>' : '<div class="hd"><h2>' + c.h + '</h2>' + (c.p ? '<div class="mu-p">' + c.p + '</div>' : '') + '</div>' + w } };
  }
  function qcard(q, i) {
    var done = QOK[i] === 2;
    return '<div class="mu-q" data-q="' + i + '"><p class="qn">' + D.quiz.length + '문제 가운데 ' + (i + 1) + '번</p><h2 class="qq">' + q.q + '</h2>' + (q.staff ? '<div class="svgw">' + MU.staff(q.staff) + '</div>' : '') +
      (q.play ? '<div class="mu-ctl"><button type="button" class="mu-b go" data-act="qplay">{i:play}듣기</button></div>' : '') +
      '<div class="qopts">' + q.o.map(function (o, k) { return '<button type="button" data-act="qa" data-v="' + k + '"' + (done && k === q.a ? ' class="ok"' : '') + '><i>' + (k + 1) + '</i>' + o + '</button>' }).join('') + '</div><p class="qmsg' + (done ? ' g' : '') + '" aria-live="polite">' + (done ? '맞았어요! ' + (q.e || '') : '') + '</p></div>';
  }
  S.push({ k: 0, t: '표지', h: function () { return '<div class="cv"><div><p class="ar">' + D.area + '</p><h1>' + D.title + '</h1>' + (D.by ? '<p class="by">' + D.by + '</p>' : '') + '<p class="go">' + D.goal + '</p><p class="gr">추천 ' + D.gr + '학년</p><button type="button" class="st" data-act="next">시작하기</button></div><img src="' + IMG + '" alt="" width="640" height="480"></div>' } });
  D.learn.forEach(function (c, i) { S.push(sec(c, i, 1)) }); D.act.forEach(function (c, i) { S.push(sec(c, i, 2)) });
  D.quiz.forEach(function (q, i) { S.push({ k: 3, t: (i + 1) + '번 문제', h: function () { return qcard(q, i) } }) });
  S.push({ k: 4, t: SEC[3], h: function () { return '<div class="hd"><h2>' + SEC[3] + '</h2><div class="mu-p"><p>' + D.mnote + '</p></div></div><ul class="cl ms" style="--n:' + D.music.length + '">' + D.music.map(function (m) { return '<li><strong>' + m.t + '</strong><em>' + m.by + '</em><p>' + m.why + '</p>' + links([['찾아 듣기', yt(m.q || (m.t.replace(/[「」]/g, '') + ' ' + m.by))]]) + '</li>' }).join('') + '</ul>' } });
  S.push({ k: 5, t: '정리', h: function () {
    var n = D.quiz.length, ok = Object.keys(QS).filter(function (k) { return QS[k] }).length, tr = Object.keys(QS).length;
    try { var s = JSON.parse(localStorage.getItem(SAVE) || '{}'); s[D.id] = Math.max(s[D.id] || 0, tr === n ? 2 : 1); localStorage.setItem(SAVE, JSON.stringify(s)) } catch (e) { }
    return '<div class="tw fin"><div class="tx"><h2>꼭 기억해요</h2><ul class="sm">' + D.sum.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ul></div><div><img src="' + IMG + '" alt="" width="640" height="480"><p class="res">' + (tr ? n + '문제 가운데 ' + ok + '문제를 한 번에 맞혔어요.' : '문제를 아직 풀지 않았어요.') + '</p><p class="nx"><button type="button" data-act="sheet">활동지 보기</button>' + (D.next ? '<a href="' + D.next[0] + '">' + D.next[1] + '{i:next}</a>' : '') + '</p></div></div>';
  } });
  var N = S.length, nav = $('nv'), Y = [0, 2, 1, 3, 2, 4, 3, 5, 4, 3, 5, 4, 6, 5, 7, 6, 5, 7];
  (function () {
    var h = '', g = '', k0 = -1;
    S.forEach(function (x, i) { h += '<button type="button" data-go="' + i + '" style="--y:' + Y[i % Y.length] + '" aria-label="' + x.t.replace(/<[^>]+>/g, '') + '" title="' + x.t.replace(/<[^>]+>/g, '') + '"' + (x.k !== k0 && i ? ' class="b"' : '') + '><svg viewBox="0 0 26 50" aria-hidden="true"><path d="M20 40V6"/><ellipse cx="12.5" cy="41" rx="8.6" ry="6.4" transform="rotate(-20 12.5 41)"/></svg></button>'; k0 = x.k });
    for (var k = 1; k <= 5; k++) { var c = S.filter(function (x) { return x.k === k }).length; g += '<span data-k="' + k + '" style="flex:' + c + '">' + (k === 5 ? '정리' : SEC[k - 1]) + '</span>' }
    nav.querySelector('.nt').innerHTML = h; nav.querySelector('.ng').innerHTML = '<span style="flex:1"></span>' + g;
  })();
  function fit() {
    var el = $('sc'), f = 1; el.style.setProperty('--f', 1);
    while (f > .62 && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) { f -= .04; el.style.setProperty('--f', f.toFixed(2)) }
  }
  function show(i, first) {
    i = Math.max(0, Math.min(N - 1, i)); MU.stop(); var same = i === cur; cur = i; var x = S[i], el = $('sc');
    if (!same) { el.innerHTML = '<div class="sn">' + x.h() + '</div>'; el.scrollTop = 0; initGames(el) }
    document.body.dataset.k = x.k; document.body.classList.toggle('ready', x.k !== 3 || QOK[i - 1 - D.learn.length - D.act.length] === 2);
    nav.querySelectorAll('.nt button').forEach(function (b, j) { b.dataset.s = j < i ? 'p' : j === i ? 'n' : ''; if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current') });
    nav.querySelectorAll('.ng span[data-k]').forEach(function (s) { s.classList.toggle('on', +s.dataset.k === x.k) });
    $('nP').disabled = i === 0; $('nN').disabled = i === N - 1; $('nNo').textContent = (i + 1) + ' / ' + N;
    if (!first) history.replaceState(null, '', i ? '#' + i : location.pathname + location.search);
    fit(); setTimeout(fit, 350); setTimeout(fit, 1500); setTimeout(fit, 4000);
  }
  function view(v) { document.body.dataset.v = v; if (v === 'sheet') { MU.stop(); $('muSheetView').innerHTML = sheet(false); window.scrollTo(0, 0) } else if (cur < 0) show(0, true); else fit() }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'); if (g) { show(+g.dataset.go); return }
    var a = e.target.closest('[data-act="next"],[data-act="sheet"],[data-act="les"]'); if (!a) return;
    if (a.dataset.act === 'next') show(cur + 1); else view(a.dataset.act === 'sheet' ? 'sheet' : 'les');
  });
  $('nP').onclick = function () { show(cur - 1) }; $('nN').onclick = function () { show(cur + 1) };
  document.addEventListener('keydown', function (e) {
    if (document.body.dataset.v !== 'les' || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); show(cur + 1) } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1) }
  });
  window.addEventListener('resize', fit); if (document.fonts) document.fonts.ready.then(fit);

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
  function start() { var h = location.hash.slice(1); if (h === 'sheet') { view('sheet'); show(0, true); return } document.body.dataset.v = 'les'; show(/^\d+$/.test(h) ? +h : 0, true) }
  start(); window.addEventListener('hashchange', start);
})();
