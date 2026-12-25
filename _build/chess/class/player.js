/* 체스 전자칠판 수업 판 — 선생님이 한 장면씩 넘기며 수업하고, 문제 장면은 반 전체가 판을 직접 눌러 풂.
   장면 자료 window.CLS(build.js가 영상 장면 목록으로 만듦), 판 그림은 학습관과 같은 board.js(window.CB).
   주소 #l3 = 3차시, #l3-12 = 3차시 12번째 장면. 키: → Space PageDown 다음 · ← PageUp 이전 · F 전체 화면 · M 차시 목록 · S 읽어 주기 */
(function () {
  'use strict';
  var D = window.CLS, $ = function (id) { return document.getElementById(id); };
  var KEY = 'hj-chess-cls-v1', ST = {}; try { ST = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  if (ST.tts === undefined) ST.tts = true;
  var CHAPS = ['여는 말', '배워요', '예시', '같이 풀기', '실수', '생각', '정리'];
  var SVG = {
    menu: '<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    fs: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    left: '<svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    spk: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
    mute: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 5M22 9l-5 5"/></svg>',
    ok: '<svg class="i" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    chap: ['<path d="M12 4l2.4 5 5.6.6-4.2 3.8 1.2 5.6L12 16.2 6.9 19l1.2-5.6L4 9.6 9.6 9z"/>', '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5zM4 5.5v16"/>', '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5V4a1.5 1.5 0 0 1 3 0v8M14 11.5V5.5a1.5 1.5 0 0 1 3 0V13M17 9.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-2.7L4.3 14a1.5 1.5 0 0 1 2.5-1.7L8 14"/>',
      '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>', '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>', '<path d="M5 12.5l4.5 4.5L19 7"/>']
  };
  var L = null, idx = 0, solved = false, bv = null, cur = null, place = null, sel = null, found = {}, PL = null;

  /* 1920×1080 무대를 화면에 맞춤 */
  function fit() { var s = Math.min(innerWidth / 1920, innerHeight / 1080); $('stage').style.transform = 'translate(-50%,-50%) scale(' + s + ')'; }
  addEventListener('resize', fit);

  /* 읽어 주기: 크롬의 'Google 한국의' 목소리를 먼저 고름 */
  var voice = null;
  function pickVoice() { var vs = speechSynthesis.getVoices().filter(function (v) { return /^ko/i.test(v.lang); }); voice = vs.filter(function (v) { return /google/i.test(v.name); })[0] || vs[0] || null; }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(list) {
    if (!window.speechSynthesis) return; speechSynthesis.cancel(); if (!ST.tts || !list || !list.length) return;
    list.forEach(function (t) { var u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; if (voice) u.voice = voice; u.rate = 1; speechSynthesis.speak(u); });
  }
  function ttsBtn() { var b = $('ttsBtn'); b.innerHTML = (ST.tts ? SVG.spk + ' 읽어 주기 켜짐' : SVG.mute + ' 읽어 주기 꺼짐'); b.classList.toggle('on', !!ST.tts); }

  function open(id, at) {
    L = D.lessons.filter(function (x) { return x.id === id; })[0] || D.lessons[0];
    show(Math.max(0, Math.min(L.steps.length - 1, at || 0)));
  }
  function setHash() { history.replaceState(null, '', '#l' + L.no + (idx ? '-' + (idx + 1) : '')); }

  function show(i) {
    idx = i; cur = L.steps[i]; solved = false; place = null; sel = null; found = {}; PL = null;
    $('badge').textContent = D.no + '마당 · ' + L.no + '차시'; $('title').textContent = L.title;
    document.title = D.no + '마당 ' + L.no + '차시 ' + L.title + ' · 전자칠판 수업 판';
    var c = cur.chap || 0, firstOf = {};
    L.steps.forEach(function (s, k) { if (!((s.chap || 0) in firstOf)) firstOf[s.chap || 0] = k; });
    $('chaps').innerHTML = CHAPS.map(function (n, k) {
      return '<button data-k="' + k + '" class="' + (k === c ? 'now' : k < c ? 'done' : '') + '"' + (k in firstOf ? '' : ' disabled') + (k === c ? ' aria-current="step"' : '') + '><b><svg class="i" viewBox="0 0 24 24">' + SVG.chap[k] + '</svg></b>' + n + '</button>';
    }).join('');
    [].forEach.call($('chaps').children, function (b) { b.onclick = function () { var k = +b.dataset.k; if (k in firstOf) show(firstOf[k]); }; });
    $('prog').firstChild.style.width = ((i + 1) / L.steps.length * 100) + '%';
    $('cnt').textContent = (i + 1) + ' / ' + L.steps.length;
    $('prevBtn').disabled = i === 0;
    var last = i === L.steps.length - 1, nx = nextLesson();
    $('nextBtn').innerHTML = last ? (nx ? nx.no + '차시로 ' + SVG.right : '차시 목록 ' + SVG.right) : '이어서 ' + SVG.right;
    $('nextBtn').classList.remove('pulse');
    render();
    setHash(); speak(cur.say);
  }
  function nextLesson() { var k = D.lessons.indexOf(L); return D.lessons[k + 1] || null; }

  function boardSet(extra) {
    var b = cur.board; if (!b) return;
    var m = {}; Object.keys(b.marks || {}).forEach(function (k) { m[k] = b.marks[k]; });
    Object.keys(extra || {}).forEach(function (k) { m[k] = (m[k] ? [].concat(m[k]) : []).concat([].concat(extra[k])); });
    var o = {}; Object.keys(b).forEach(function (k) { o[k] = b[k]; }); o.marks = m;
    if (PL) { o.pos = PL.pos.slice(); o.arrows = PL.arrows || []; }
    if (place) { var p = (Array.isArray(b.pos) ? b.pos : CH.board(typeof b.pos === 'string' ? b.pos.split(' ')[0] : '8/8/8/8/8/8/8/8')).slice(); Object.keys(place).forEach(function (sq) { p[CH.idx(sq)] = place[sq]; }); o.pos = p; }
    bv.set(o);
  }

  function render() {
    var S = cur;
    document.body.className = S.card ? 'card' : '';
    if (S.card) { $('card').innerHTML = S.card.split('@LOGO@').join(window.CLS_LOGO); return; }
    var big = $('bigBox'), bb = $('boardBox'), task = S.task && !S.rev ? S.task : null;
    bb.classList.toggle('ask', !!(task && task.type !== 'pick'));
    if (S.big && !S.board) { bb.style.visibility = 'hidden'; big.style.display = 'flex'; big.className = 'n' + Math.min(S.big.length, 6);
      big.innerHTML = S.big.map(function (c) { return '<svg viewBox="0 0 100 100">' + PIECES.svg(c) + '</svg>'; }).join('');
    } else { big.style.display = 'none'; bb.style.visibility = S.board ? 'visible' : 'hidden'; if (S.board) boardSet(S.frameCap ? null : null); }
    $('panel').classList.toggle('wide', !S.board && !S.big);
    var h = '<div class="kick">' + (S.head || '') + '</div>';
    if (S.lines) h += '<div class="ln">' + S.lines.map(function (l, k) { return '<p class="' + (k === S.hl ? 'now' : k < S.hl ? 'past' : '') + '">' + l + '</p>'; }).join('') + '</div>';
    if (S.frameCap) h += '<div class="cap">' + S.frameCap + '</div>';
    if (S.q) h += '<div class="q">' + S.q + '</div>';
    if (S.opts) h += '<div class="opts">' + S.opts.map(function (o) { return '<button data-o="' + o + '" class="' + (S.ans == null ? '' : o === S.ans ? 'ok' : 'dim') + '">' + o + '</button>'; }).join('') + '</div>';
    if (S.tray && task) h += '<div class="tray">' + S.tray.map(function (c, k) { return '<button data-k="' + k + '"><svg viewBox="0 0 100 100">' + PIECES.svg(c) + '</svg>' + (CH.isW(c) ? '백 ' : '흑 ') + PIECES.NAME[c.toUpperCase()] + '</button>'; }).join('') + '</div>';
    if (task) h += '<div class="fb" id="fb">' + (task.type === 'pick' ? '알맞은 답을 눌러 보세요.' : task.type === 'click' ? '판에서 칸을 눌러 보세요.' : task.type === 'play' ? '움직일 내 말(흰색)을 누른 뒤, 갈 칸을 눌러요.' : '말을 고른 뒤 판의 칸을 눌러요.') + '</div>';
    if (S.ansText) h += '<div class="ansB">' + S.ansText + '</div>';
    if (S.why) h += '<div class="why">' + S.why + '</div>';
    if (S.mis) h += S.mis;
    if (task) h += '<div class="act"><button id="showAns">정답 보기</button></div>';
    $('panel').innerHTML = h;
    if (task) wire(task);
  }

  function fb(t, cls) { var e = $('fb'); if (e) { e.textContent = t; e.className = 'fb ' + (cls || ''); } }
  function done() {
    solved = true; fb('정답이에요! 이어서를 누르면 까닭을 함께 봐요.', 'ok'); $('nextBtn').classList.add('pulse');
    say1('정답이에요!');
  }
  function say1(t) { if (!ST.tts || !window.speechSynthesis) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; if (voice) u.voice = voice; speechSynthesis.speak(u); }
  function wire(T) {
    $('showAns').onclick = function () { go(1); };
    if (T.type === 'play') { playWire(T); return; }
    if (T.type === 'pick') [].forEach.call(document.querySelectorAll('.opts button'), function (b) {
      b.onclick = function () { if (solved) return;
        if (b.dataset.o === String(T.ans)) { b.className = 'ok'; [].forEach.call(document.querySelectorAll('.opts button'), function (x) { if (x !== b) x.className = 'dim'; }); done(); }
        else { b.className = ''; void b.offsetWidth; b.className = 'no'; fb('다시 생각해 봐요.', 'no'); } };
    });
    if (T.type === 'click') bv.onSq = function (k) {
      if (solved) return; var sq = CH.name(k), all = T.ans.length >= 64;
      if (all || T.ans.indexOf(sq) >= 0) { found[sq] = 'ok'; boardSet(found);
        var need = T.all && !all ? T.ans.length : 1, got = Object.keys(found).filter(function (s) { return found[s] === 'ok'; }).length;
        if (got >= need) done(); else fb('맞아요! 정답이 ' + (need - got) + '칸 더 있어요.', 'ok');
      } else { var f = {}; Object.keys(found).forEach(function (s) { f[s] = found[s]; }); f[sq] = 'bad'; boardSet(f); fb(sq + '는 아니에요. 다시 찾아봐요.', 'no'); }
    };
    if (T.type === 'place') {
      place = {};
      var tb = document.querySelectorAll('.tray button');
      [].forEach.call(tb, function (b) { b.onclick = function () { if (b.classList.contains('used')) return; [].forEach.call(tb, function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); sel = { c: cur.tray[+b.dataset.k], b: b }; }; });
      if (tb.length === 1) tb[0].click();
      bv.onSq = function (k) {
        if (solved) return; var sq = CH.name(k);
        if (!sel) { fb('먼저 아래에서 놓을 말을 골라요.', 'no'); return; }
        if (T.need[sq] === sel.c && !place[sq]) { place[sq] = sel.c; boardSet(); sel.b.classList.add('used'); sel.b.classList.remove('sel');
          var left = Object.keys(T.need).filter(function (s) { return !place[s]; });
          if (!left.length) done(); else { fb('맞아요! 남은 말도 놓아 봐요.', 'ok'); var nx = [].filter.call(tb, function (x) { return !x.classList.contains('used'); })[0]; if (nx) nx.click(); }
        } else { var f = {}; f[sq] = 'bad'; boardSet(f); fb(sq + '에는 놓을 수 없어요. 다시 생각해 봐요.', 'no'); }
      };
    }
  }

  /* 한 수 두기·여러 수 풀이: 내 말 고르기 → 초록 점 칸 누르기. 좋은 수면 움직이고, 여러 수 풀이는 흑이 대답한 뒤 이어서 */
  function playWire(T) {
    var b = cur.board;
    PL = { st: T.state ? CH.parse(T.state) : null, node: T.tree, sel: -1, busy: false, arrows: [] };
    PL.pos = PL.st ? PL.st.b.slice() : (Array.isArray(b.pos) ? b.pos : CH.board(String(b.pos || '8/8/8/8/8/8/8/8').split(' ')[0])).slice();
    function moves(i) { return PL.st ? CH.legalFrom(PL.st, i) : CH.pieceMoves({ b: PL.pos, turn: 'w', cast: '', ep: -1 }, i); }
    function apply(m) { if (PL.st) { PL.st = CH.make(PL.st, m); PL.pos = PL.st.b.slice(); } else { PL.pos[m.to] = m.promo || PL.pos[m.from]; if (PL.pos[m.to] === 'P' && m.to < 8) PL.pos[m.to] = 'Q'; PL.pos[m.from] = '.'; } }
    function marks() { var o = {}; if (PL.sel >= 0) { o[CH.name(PL.sel)] = 'ring'; moves(PL.sel).forEach(function (m) { o[CH.name(m.to)] = 'dot'; }); } return o; }
    function redraw(extra) { var o = marks(); Object.keys(extra || {}).forEach(function (k) { o[k] = [].concat(o[k] || []).concat(extra[k]); }); boardSet(o); }
    function nm(c) { return PIECES.NAME[c.toUpperCase()]; }
    redraw();
    bv.onSq = function (i) {
      if (solved || PL.busy) return; var pc = PL.pos[i], s = CH.name(i);
      if (pc !== '.' && CH.isW(pc)) { PL.sel = i; redraw(); fb('갈 칸(초록 점)을 눌러요.'); return; }
      if (PL.sel < 0) { fb('먼저 움직일 내 말(흰색)을 눌러요.', 'no'); return; }
      var cand = moves(PL.sel).filter(function (m) { return m.to === i; });
      if (!cand.length) { var bad = {}; bad[s] = 'bad'; redraw(bad); fb(PL.st && CH.pieceMoves(PL.st, PL.sel).some(function (m) { return m.to === i; }) ? '그렇게 두면 내 킹이 공격받아요(체크). 다른 수를 찾아봐요.' : '그 칸으로는 갈 수 없어요. 초록 점이 있는 칸을 눌러요.', 'no'); return; }
      var fr = CH.name(PL.sel), g = PL.node.good.filter(function (x) { return x[0] === fr && x[1] === s; })[0];
      if (!g) { var w = {}; w[s] = 'bad'; PL.sel = -1; redraw(w); fb('그 수도 둘 수는 있지만, 더 좋은 수가 있어요. 다시 생각해 봐요.', 'no'); return; }
      var m = cand.filter(function (x) { return !x.promo || !g[2] || x.promo.toUpperCase() === String(g[2]).toUpperCase(); })[0] || cand[0];
      PL.busy = true; var from = PL.sel; PL.sel = -1; boardSet(); 
      bv.anim(from, i, 380, function () {
        apply(m); var nx = PL.node.next && PL.node.next[fr + s];
        var hl = {}; hl[fr] = 'hi'; hl[s] = 'hi'; redraw(hl);
        if (!nx) { PL.busy = false; done(); return; }
        fb('좋아요! 흑의 차례예요 …', 'ok');
        setTimeout(function () {
          var r = (PL.st ? CH.legal(PL.st) : []).filter(function (x) { return CH.name(x.from) === nx.r[0] && CH.name(x.to) === nx.r[1]; })[0];
          if (!r) { PL.busy = false; done(); return; }
          var who = nm(PL.pos[r.from]);
          bv.anim(r.from, r.to, 380, function () {
            apply(r); PL.node = nx.node; PL.busy = false; var h2 = {}; h2[nx.r[0]] = 'hi'; h2[nx.r[1]] = 'hi'; redraw(h2);
            fb('흑은 ' + PIECES.jo(who, '을') + ' ' + nx.r[1] + PIECES.jo(nx.r[1], '으로').slice(nx.r[1].length) + ' 두었어요. 이어서 두어요!', 'ok');
          });
        }, 650);
      });
    };
  }

  function go(d) {
    if (d > 0 && idx === L.steps.length - 1) { var nx = nextLesson(); if (nx) open(nx.id); else openMenu(); return; }
    var j = idx + d; if (j < 0 || j >= L.steps.length) return; show(j);
  }

  function openMenu() {
    var built = {}; D.lessons.forEach(function (x) { built[x.id] = 1; });
    var h = '<h2>' + D.no + '마당 ' + D.title + ' · 전자칠판 수업 판</h2><p>차시를 누르면 수업 화면이 열려요. 선생님이 장면을 넘기며 설명하고, 문제는 학생이 판을 직접 눌러 풀어요.</p>';
    D.units.forEach(function (u, ui) {
      h += '<h3>' + (ui + 1) + '단원 · ' + u + '</h3><div class="ls">';
      D.all.filter(function (x) { return x.unit === ui; }).forEach(function (x) {
        h += built[x.id] ? '<a href="#l' + x.no + '" data-id="' + x.id + '" class="' + (L && L.id === x.id ? 'now' : '') + '"><i>' + x.no + '</i>' + x.title + '</a>' : '<span title="곧 열려요"><i>' + x.no + '</i>' + x.title + '</span>';
      });
      h += '</div>';
    });
    h += '<div class="links"><button id="mClose">닫기</button><a href="../m' + D.no + '.html">학생용 체스 학습관 ' + D.no + '마당</a><a href="../index.html">체스 메뉴</a><a href="../../../index.html">홈</a></div>';
    h += '<p class="how">쓰는 법: 이어서(→·Space·PageDown) / 이전(←·PageUp) · F 전체 화면 · M 이 목록 · S 읽어 주기 켜고 끄기. 문제 장면에서는 학생이 보기나 판을 직접 누르고, 맞히면 ‘이어서’로 까닭을 함께 봐요. 읽어 주기는 이 기기 브라우저의 한국어 목소리를 써요(크롬은 ‘Google 한국의’).</p>';
    $('mbox').innerHTML = h; $('menu').hidden = false;
    [].forEach.call($('mbox').querySelectorAll('.ls a'), function (a) { a.onclick = function (e) { e.preventDefault(); $('menu').hidden = true; open(a.dataset.id); }; });
    $('mClose').onclick = function () { $('menu').hidden = true; };
  }

  function fullscreen() { var d = document; if (d.fullscreenElement) d.exitFullscreen(); else if (d.documentElement.requestFullscreen) d.documentElement.requestFullscreen(); }

  /* 시작 */
  $('menuBtn').innerHTML = SVG.menu; $('fsBtn').innerHTML = SVG.fs; $('prevBtn').innerHTML = SVG.left;
  $('menuBtn').onclick = openMenu; $('fsBtn').onclick = fullscreen;
  $('ttsBtn').onclick = function () { ST.tts = !ST.tts; save(); ttsBtn(); if (ST.tts) speak(cur && cur.say); else speechSynthesis.cancel(); };
  $('prevBtn').onclick = function () { go(-1); }; $('nextBtn').onclick = function () { go(1); };
  $('menu').onclick = function (e) { if (e.target === $('menu')) $('menu').hidden = true; };
  bv = CB.make($('boardBox'), { onSq: function (k, e) { if (bv.onSq) bv.onSq(k, e); } });
  addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!$('menu').hidden) { if (e.key === 'Escape') $('menu').hidden = true; return; }
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !/BUTTON/.test(document.activeElement.tagName))) { e.preventDefault(); go(1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(-1); }
    else if (k === 'f' || k === 'F') fullscreen();
    else if (k === 'm' || k === 'M') openMenu();
    else if (k === 's' || k === 'S') $('ttsBtn').click();
  });
  ttsBtn(); fit();
  function fromHash() {
    var m = /^#l(\d+)(?:-(\d+))?/.exec(location.hash), first = D.lessons[0];
    if (m) { var w = D.lessons.filter(function (x) { return x.no === +m[1]; })[0]; if (w) first = w; }
    open(first.id, m && m[2] ? +m[2] - 1 : 0); return m;
  }
  addEventListener('hashchange', function () { var m = /^#l(\d+)(?:-(\d+))?/.exec(location.hash); if (m && !(L && L.no === +m[1] && idx === (m[2] ? +m[2] - 1 : 0))) { $('menu').hidden = true; fromHash(); } });
  if (!fromHash()) openMenu();
})();
