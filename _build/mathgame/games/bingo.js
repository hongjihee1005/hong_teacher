  /* ── 혼자 빙고 (2026-12-07): 답이 적힌 4×4 판, 문제의 답 칸을 찾아 표시 · 3줄이면 끝 ──
     판의 답은 값이 모두 달라야 해요(값이 같은 소수·분수도 겹치지 않게). 계산 범위가 좁아 16가지가 안 나오면 3×3 판. */
  var BINGO = {
    val: function (a) {   // 값 열쇠: 0.5와 1/2처럼 모양이 달라도 값이 같으면 같은 열쇠
      if (a.t === 'n') return 'v' + a.v;
      if (a.t === 'd') return 'v' + (+(a.v / Math.pow(10, a.p)).toFixed(9));
      if (a.t === 'f') return 'v' + (+(a.n / a.d).toFixed(9));
      return MGC.vkey(a);
    },
    can: function (s, a) { return a.t !== 'cmp' && a.t !== 'list' },
    deal: function () {   // 답이 서로 다른 문제 16개(모자라면 9개)
      var out = [], seenA = {}, seenT = {}, seenQ = {};
      for (var t = 0; t < 1500 && out.length < 16; t++) {
        var q = makeP(), a = q.c.opts[q.c.ok], ka = BINGO.val(q.p.a), kt = plain(a), kq = JSON.stringify(q.p.q || q.p.txt);
        if (seenA[ka] || seenT[kt] || seenQ[kq]) continue;
        seenA[ka] = seenT[kt] = seenQ[kq] = 1; q.ans = a; out.push(q);
      }
      return out.length >= 16 ? out : out.slice(0, 9);
    },
    lines: function (n) {   // 가로·세로·대각선
      var L = [], i, j, r;
      for (i = 0; i < n; i++) { r = []; for (j = 0; j < n; j++) r.push(i * n + j); L.push(r); r = []; for (j = 0; j < n; j++) r.push(j * n + i); L.push(r) }
      r = []; for (i = 0; i < n; i++) r.push(i * n + i); L.push(r); r = []; for (i = 0; i < n; i++) r.push(i * n + n - 1 - i); L.push(r);
      return L;
    },
    fresh: function (n, on, done) {   // 새로 다 찬 줄들(on: 칸 자리 → 칠함)
      return BINGO.lines(n).filter(function (l) { var k = l.join(','); return !done[k] && l.every(function (p) { return on[p] }) });
    },
    cellsH: function (qs, order, pre) {   // order[자리] = 문제 번호
      return order.map(function (qi, pos) {
        var a = qs[qi].ans;
        return '<button type="button" class="mg-bingo-cell" id="' + pre + pos + '" data-p="' + pos + '" data-q="' + qi + '" aria-label="' + esc(plain(a)) + '"><span class="mg-bingo-lab ' + szCls(a) + '">' + aH(a) + '</span></button>';
      }).join('');
    },
    order: function (k) { var o = []; for (var i = 0; i < k; i++) o.push(i); return shuf(o) },
    nav: function (k, pre, n) {   // 방향키로 칸 사이 옮겨 다니기
      var d = { arrowleft: -1, arrowright: 1, arrowup: -n, arrowdown: n }[k]; if (!d) return false;
      var el = document.activeElement, p = el && el.id && el.id.indexOf(pre) === 0 ? +el.dataset.p : -1;
      p = p < 0 ? 0 : Math.max(0, Math.min(n * n - 1, (d === 1 || d === -1) && Math.floor((p + d) / n) !== Math.floor(p / n) ? p : p + d));
      var t = $(pre + p); if (t) t.focus(); return true;
    }
  };

  GM.bingo = {
    GOAL: 3, BONUS: 30,
    can: BINGO.can,
    init: function () {
      $('mgPlay').innerHTML = '<div class="mg-bingo-bg"></div><div class="mg-bingo-wrap">' +
        '<div class="mg-bingo-top"><div class="mg-qbox" id="mgQ"></div><div class="mg-bingo-info"><span class="mg-qt"><i id="mgQt"></i></span><span class="mg-bingo-cnt" id="mgBgCnt"></span></div></div>' +
        '<div class="mg-bingo-area"><div class="mg-bingo-board" id="mgBgB"></div></div></div>';
      this.done = {}; this.nl = 0;
    },
    go: function () {
      var qs = this.qs = BINGO.deal(), self = this;
      this.n = qs.length === 16 ? 4 : 3; this.ord = BINGO.order(qs.length); this.on = {}; this.pos = {};
      this.ord.forEach(function (qi, p) { self.pos[qi] = p });
      var b = $('mgBgB'); b.className = 'mg-bingo-board n' + this.n; b.innerHTML = BINGO.cellsH(qs, this.ord, 'mgBgC');
      [].forEach.call(b.children, function (el) { tap(el, function () { self.hit(+el.dataset.p) }) });
      this.queue = BINGO.order(qs.length); this.cnt(); this.next();
    },
    cnt: function () {
      var h = '<small>빙고</small>'; for (var i = 0; i < this.GOAL; i++) h += '<i class="' + (i < this.nl ? 'on' : '') + '"></i>';
      $('mgBgCnt').innerHTML = h + '<b>' + this.nl + ' / ' + this.GOAL + '줄</b>';
    },
    next: function () {
      if (!this.queue.length) { S.ending = 1; end('판을 모두 채웠어요'); return }
      var qi = this.cur = this.queue.shift(), q = this.q = this.qs[qi]; q.t = 0; q.done = false; q.tried = {};
      this.dur = speedOf(16, .6, 9);
      $('mgQ').innerHTML = qbox(q);
    },
    hit: function (p) {
      var q = this.q; if (!S || S.paused || S.over || S.ending || !q || q.done || S.wait > 0) return;
      var el = $('mgBgC' + p), qi = this.ord[p];
      if (this.on[p] || q.tried[p]) return;
      if (qi === this.cur) {
        q.done = true; this.on[p] = 1; el.classList.add('on'); sfx('ok'); gain(1 - q.t / this.dur, el);
        var nw = BINGO.fresh(this.n, this.on, this.done), self = this;
        if (nw.length) {
          nw.forEach(function (l) { self.done[l.join(',')] = 1; l.forEach(function (x) { $('mgBgC' + x).classList.add('ln') }) });
          this.nl += nw.length; S.score += this.BONUS * nw.length; setHud(); this.cnt();
          var c = center($('mgBgB')); float('+' + this.BONUS * nw.length + '<small>빙고 보너스</small>', c[0], c[1]); burst(c[0], c[1]);
          banner((nw.length > 1 ? nw.length + '줄 ' : '') + '빙고!<small>' + (this.nl >= this.GOAL ? this.GOAL + '줄 완성!' : this.nl + '줄 만들었어요') + '</small>', 'lv'); sfx('up');
          if (this.nl >= this.GOAL) { S.ending = 1; setTimeout(function () { end('빙고 ' + self.GOAL + '줄 완성!') }, 1300); return }
          S.wait = 1.2;
        } else S.wait = .5;
      } else {
        q.tried[p] = 1; el.classList.add('no'); setTimeout(function () { el.classList.remove('no') }, 600); sfx('bad');
        wrongRec(q, this.qs[qi].ans); loseLife();
      }
    },
    tick: function (dt) {
      if (S.ending) return;
      if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.next(); return }
      var q = this.q; if (!q) return; q.t += dt; var L = Math.max(0, 1 - q.t / this.dur);
      $('mgQt').style.width = (L * 100) + '%'; $('mgQt').classList.toggle('low', L < .3);
      if (!q.done && q.t >= this.dur) {   // 시간이 지나면 이 문제는 지나가고 판 뒤쪽 차례로
        q.done = true; wrongRec(q, null); sfx('bad'); this.queue.push(this.cur);
        var el = $('mgBgC' + this.pos[this.cur]); el.classList.add('hint'); setTimeout(function () { el.classList.remove('hint') }, 1500);
        banner('시간이 지났어요<small>정답은 ' + esc(plain(q.ans)) + ' · 나중에 또 나와요</small>', 'ans'); loseLife(); S.wait = 1.6;
      }
    },
    keyAny: function (k) { return BINGO.nav(k, 'mgBgC', this.n || 4) },
    stars: function () { return Math.min(3, this.nl) }
  };
