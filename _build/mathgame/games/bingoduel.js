  /* ── 빙고 대결 (2명, 2026-12-07): 같은 답 16개를 서로 다르게 섞은 판 두 개 · 가운데 같은 문제 ──
     먼저 답 칸을 찾아 누른 사람만 칠하고, 상대 판의 그 칸은 '놓친 칸'이 돼요. 먼저 한 줄을 만들면 승리.
     틀린 칸을 누르면 1.5초 쉼. 아무도 못 찾으면 정답을 보여 주고 그 문제는 나중에 다시 나와요. */
  GM.bingoduel = {
    ANS: 20, FZ: 1.5,
    can: BINGO.can,
    init: function () {
      S.lives = S.maxLives = 0;
      function side(k) {
        return '<div class="mg-bingo-side s' + k + '" id="mgBdS' + k + '" style="' + tv(k) + '"><p class="mg-bingo-tn">' + TEAM[k].nm + ' <b id="mgBdN' + k + '">0</b><small>칸</small></p>' +
          '<div class="mg-bingo-area"><div class="mg-bingo-board" id="mgBdB' + k + '"></div></div><div class="mg-bingo-fz">앗! 잠깐 쉬어요</div></div>';
      }
      $('mgPlay').innerHTML = '<div class="mg-bingo-bg duel"></div><div class="mg-bingo-duel">' + side(0) +
        '<div class="mg-bingo-mid"><p class="mg-bingo-msg" id="mgBdMsg">먼저 찾아 누르면 내 칸!</p><div class="mg-qbox" id="mgQ"></div><span class="mg-qt"><i id="mgQt"></i></span><p class="mg-bingo-rule">먼저 한 줄 빙고를 만들면 이겨요</p></div>' +
        side(1) + '</div>';
      this.fz = [0, 0]; this.cntN = [0, 0]; this.win = -1;
    },
    go: function () {
      var qs = this.qs = BINGO.deal(), self = this;
      this.n = qs.length === 16 ? 4 : 3; this.ord = []; this.pos = []; this.st = [{}, {}];   // st[사람][문제 번호] = 1 칠함 · 2 놓침
      for (var k = 0; k < 2; k++) (function (k) {
        var o = BINGO.order(qs.length), pp = {}; o.forEach(function (qi, p) { pp[qi] = p }); self.ord.push(o); self.pos.push(pp);
        var b = $('mgBdB' + k); b.className = 'mg-bingo-board n' + self.n; b.innerHTML = BINGO.cellsH(qs, o, 'mgBd' + k + 'C');
        [].forEach.call(b.children, function (el) { tap(el, function () { self.hit(k, +el.dataset.p) }) });
      })(k);
      this.queue = BINGO.order(qs.length); this.next();
    },
    msg: function (t, k) { var m = $('mgBdMsg'); m.innerHTML = t; m.style.color = k >= 0 ? TEAM[k].d : '' },
    next: function () {
      if (!this.queue.length) { S.ending = 1; end('판의 칸을 모두 나눠 가졌어요'); return }
      var qi = this.cur = this.queue.shift(), q = this.q = this.qs[qi]; q.t = 0; q.done = false; q.tried = {};
      this.dur = this.ANS * lvf().sp * (D.g <= 2 ? 1.15 : 1);
      $('mgQ').innerHTML = qbox(q); this.msg('먼저 찾아 누르면 내 칸!');
    },
    cell: function (k, qi) { return $('mgBd' + k + 'C' + this.pos[k][qi]) },
    hit: function (k, p) {
      var q = this.q; if (!S || S.paused || S.over || S.ending || !q || q.done || S.wait > 0 || this.fz[k] > 0) return;
      var qi = this.ord[k][p], el = $('mgBd' + k + 'C' + p);
      if (this.st[k][qi]) return;   // 이미 칠했거나 놓친 칸
      if (qi === this.cur) {
        q.done = true; S.right++; sfx('ok');
        this.st[k][qi] = 1; this.st[1 - k][qi] = 2; this.cntN[k]++; $('mgBdN' + k).textContent = this.cntN[k];
        el.classList.add('on'); this.cell(1 - k, qi).classList.add('lost');
        var c = center(el); burst(c[0], c[1], TEAM[k].c);
        var on = {}, self = this; Object.keys(this.st[k]).forEach(function (x) { if (self.st[k][x] === 1) on[self.pos[k][x]] = 1 });
        var nw = BINGO.fresh(this.n, on, {});
        if (nw.length) {
          this.win = k; S.ending = 1; nw.forEach(function (l) { l.forEach(function (x) { $('mgBd' + k + 'C' + x).classList.add('ln') }) });
          banner(TEAM[k].nm + ' 빙고!', 'lv'); sfx('up'); this.msg(TEAM[k].nm + ' 한 줄 완성!', k);
          setTimeout(function () { end('') }, 1500); return;
        }
        this.msg(jo(TEAM[k].nm, '이', '가') + ' 먼저 찾았어요!', k); S.wait = 1;
      } else {
        S.wrong++; sfx('bad'); el.classList.add('no'); setTimeout(function () { el.classList.remove('no') }, 600);
        this.fz[k] = this.FZ; $('mgBdS' + k).classList.add('frozen');
      }
    },
    tick: function (dt) {
      if (S.ending) return;
      for (var k = 0; k < 2; k++) if (this.fz[k] > 0) { this.fz[k] -= dt; if (this.fz[k] <= 0) $('mgBdS' + k).classList.remove('frozen') }
      if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) this.next(); return }
      var q = this.q; if (!q) return; q.t += dt; var L = Math.max(0, 1 - q.t / this.dur);
      $('mgQt').style.width = (L * 100) + '%'; $('mgQt').classList.toggle('low', L < .3);
      if (!q.done && q.t >= this.dur) {
        q.done = true; sfx('bad'); this.queue.push(this.cur);
        for (k = 0; k < 2; k++) (function (el) { el.classList.add('hint'); setTimeout(function () { el.classList.remove('hint') }, 1700) })(this.cell(k, this.cur));
        this.msg('아무도 못 찾았어요 · 정답은 ' + esc(plain(q.ans)) + ' (나중에 또 나와요)'); S.wait = 1.8;
      }
    },
    result: function (why) {
      var w = this.win, c = this.cntN, tie = false;
      if (w < 0) { if (c[0] === c[1]) tie = true; else w = c[0] > c[1] ? 0 : 1 }
      var col = w >= 0 ? TEAM[w] : null;
      return '<div class="mg-card mg-res">' + (why ? '<p class="mg-why">' + esc(why) + '</p>' : '') + '<h2>' + (tie ? '비겼어요!' : TEAM[w].nm + ' 승리!') + '</h2>' +
        '<div class="mg-stars">' + [0, 1, 2].map(function (i) { return '<span class="mg-st on" style="animation-delay:' + (.25 + i * .25) + 's' + (col ? ';--sc:' + col.c + ';--sd:' + col.d : '') + '">' + ICO.star + '</span>' }).join('') + '</div>' +
        '<div class="mg-stats">' + [0, 1].map(function (i) { return '<span style="background:color-mix(in srgb,' + TEAM[i].c + ' 22%,#fff)">' + TEAM[i].nm + ' 칠한 칸 <b>' + c[i] + '</b>' + (i === this.win ? ' · 빙고!' : '') + '</span>' }, this).join('') + '</div>' +
        '<p class="mg-old">' + (this.win >= 0 ? '먼저 한 줄을 만들었어요. 진 사람도 한 판 더 도전해 볼까요?' : tie ? '칠한 칸 수가 똑같아요! 한 판 더 겨뤄 봐요.' : '한 줄은 아무도 못 만들어서 칠한 칸이 많은 쪽이 이겼어요.') + '</p>' +
        '<div class="mg-btns"><button type="button" class="mg-btn go" data-a="again">한 판 더</button><button type="button" class="mg-btn" data-a="menu">게임 고르기로</button></div></div>';
    }
  };
