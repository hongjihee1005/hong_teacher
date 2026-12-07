  /* ── 모둠 이어 풀기 (2~4명 협동, 2026-12-07) ──
     한 화면에서 1번 → 2번 → … 차례대로 한 문제씩. 맞히면 바통을 넘기고 모둠 칸이 하나 찹니다.
     틀리면 같은 사람이 한 번 더, 또 틀리면 정답을 보여 주고 바통만 넘김(칸은 안 참). 20칸을 시간 안에 채우면 성공. */
  GM.relay = {
    GOAL: 20,
    init: function () {
      var n = this.n = S.np, i, ps = '', bs = '', self = this;
      this.T = Math.round(180 * lvf().sp * (D.g <= 2 ? 1.15 : 1));   // 기초 234초 · 기본 180초 · 심화 153초(1·2학년은 조금 더)
      for (i = 0; i < n; i++) ps += '<div class="mg-relay-p" id="mgRyP' + i + '" style="' + tv(i) + '"><span class="mg-relay-av">' + kidSvg(TEAM[i].c) + '</span><b>' + TEAM[i].nm + '</b><span class="mg-relay-pg">맞힌 문제 <i id="mgRyG' + i + '">0</i></span></div>';
      for (i = 0; i < this.GOAL; i++) bs += '<i class="mg-relay-bd" id="mgRyB' + i + '"></i>';
      $('mgPlay').innerHTML = '<div class="mg-relay">' +
        '<div class="mg-relay-team n' + n + '" id="mgRyTeam">' + ps + '<span class="mg-relay-bt" id="mgRyBt" aria-hidden="true"><svg viewBox="0 0 40 16"><rect x="1" y="1" width="38" height="14" rx="7" fill="#FFC530" stroke="#B57A00" stroke-width="2"/><path d="M12 2v12M28 2v12" stroke="#B57A00" stroke-width="2"/></svg></span></div>' +
        '<div class="mg-relay-prog"><span class="mg-relay-pl">우리 모둠</span><div class="mg-relay-beads">' + bs + '</div><span class="mg-relay-cnt"><b id="mgRyN">0</b> / ' + this.GOAL + '</span></div>' +
        '<div class="mg-relay-card" id="mgRyCard"><p class="mg-relay-who" id="mgRyWho"></p><div class="mg-qbox" id="mgQ"></div><div class="mg-opts" id="mgOpts"></div></div></div>';
      this.turn = 0; this.done = 0; this.got = []; for (i = 0; i < n; i++) this.got.push(0);
      this.left = this.T; this.lastSec = -1; this.wait = 0; this.used = 0; this.q = null; this.started = 0;
      $('mgTime').textContent = this.T + '초';
      this.onRs = function () { self.baton(true) }; window.addEventListener('resize', this.onRs);
    },
    go: function () { this.setTurn(0) },
    stop: function () { window.removeEventListener('resize', this.onRs) },
    baton: function (now) {   // 바통을 지금 차례 친구 손으로
      var t = $('mgRyTeam'), p = $('mgRyP' + this.turn), b = $('mgRyBt'); if (!t || !p) return;
      var tr = t.getBoundingClientRect(), r = p.querySelector('.mg-relay-av').getBoundingClientRect();
      if (now) b.classList.add('now'); b.style.left = (r.left - tr.left + r.width * .62) + 'px'; b.style.top = (r.top - tr.top + r.height * .42) + 'px';
      if (now) { void b.offsetWidth; b.classList.remove('now') }
    },
    setTurn: function (t) {
      this.turn = t; var c = TEAM[t];
      for (var i = 0; i < this.n; i++) $('mgRyP' + i).classList.toggle('turn', i === t);
      $('mgRyCard').setAttribute('style', tv(t)); this.baton(!this.started); this.started = 1;
      $('mgRyWho').innerHTML = '<span class="mg-relay-tag">' + c.nm + '</span> 차례예요! 바통을 받았어요';
      var q = this.q = makeP(), self = this; q.tries = 0; q.done = false;
      $('mgQ').innerHTML = qbox(q); optBtns($('mgOpts'), q, function (j) { self.hit(j) }, true);
    },
    hit: function (j) {
      var q = this.q; if (!S || S.paused || S.over || S.ending || !q || q.done || this.wait > 0) return;
      var bs = $('mgOpts').children, t = this.turn, who = TEAM[t].nm;
      if (bs[j].classList.contains('mg-dead')) return;
      if (j === q.c.ok) {
        q.done = true; bs[j].classList.add('right'); sfx('ok'); S.right++;
        this.got[t]++; $('mgRyG' + t).textContent = this.got[t];
        var bd = $('mgRyB' + this.done); bd.setAttribute('style', tv(t)); bd.classList.add('on'); this.done++; $('mgRyN').textContent = this.done;
        var c = center(bs[j]); float('+1', c[0], c[1] - 20);
        if (this.done >= this.GOAL) { S.ending = 1; this.used = this.T - this.left; sfx('up'); burst(c[0], c[1]); $('mgRyWho').innerHTML = '다 채웠어요! 모두 함께 해냈어요'; setTimeout(function () { end('') }, 1000); return }
        $('mgRyWho').innerHTML = '<span class="mg-relay-tag">' + who + '</span> 정답! 바통을 넘겨요';
        this.wait = .8;
      } else {
        q.tries++; S.wrong++; sfx('bad'); bs[j].classList.add('wrong', 'mg-dead');
        if (q.tries < 2) { $('mgRyWho').innerHTML = '<span class="mg-relay-tag">' + who + '</span> 앗! 한 번 더 생각해 봐요'; return }
        q.done = true; bs[q.c.ok].classList.add('right');
        $('mgRyWho').innerHTML = '정답은 <b>' + aH(q.c.opts[q.c.ok]) + '</b> · 괜찮아요, 친구에게 바통을 넘겨요';
        this.wait = 2;
      }
    },
    tick: function (dt) {
      this.left -= dt; var L = Math.max(0, this.left), s = Math.ceil(L);
      $('mgTime').textContent = s + '초'; if (s !== this.lastSec && s <= 5 && s > 0 && !S.ending) sfx('tick'); this.lastSec = s;
      if (S.ending) return;
      if (L <= 0) { end('시간이 다 됐어요'); return }
      if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) { this.wait = 0; sfx('pull'); this.setTurn((this.turn + 1) % this.n) } }
    },
    key: function (i) { if (this.q && i < this.q.c.opts.length) this.hit(i) },
    result: function (why) {
      var ok = this.done >= this.GOAL, st, i, u = Math.round(this.used), sh = '', ch = '';
      st = ok ? (this.used <= this.T * .6 ? 3 : this.used <= this.T * .8 ? 2 : 1) : (this.done >= this.GOAL * .75 ? 1 : 0);
      for (i = 0; i < 3; i++) sh += '<span class="mg-st' + (i < st ? ' on' : '') + '" style="animation-delay:' + (.25 + i * .25) + 's">' + ICO.star + '</span>';
      for (i = 0; i < this.n; i++) ch += '<span style="background:color-mix(in srgb,' + TEAM[i].c + ' 22%,#fff)">' + TEAM[i].nm + ' 맞힌 문제 <b>' + this.got[i] + '</b></span>';
      var tm = (u >= 60 ? Math.floor(u / 60) + '분 ' : '') + (u % 60 ? u % 60 + '초' : u >= 60 ? '' : '0초');
      return '<div class="mg-card mg-res">' + (why ? '<p class="mg-why">' + esc(why) + '</p>' : '') + '<h2>' + (ok ? '모둠 성공!' : '아쉬워요, 조금만 더!') + '</h2><div class="mg-stars">' + sh + '</div>' +
        (ok ? '<p class="mg-big"><b>' + tm.trim() + '</b><br>만에 ' + this.GOAL + '문제를 모두 채웠어요</p>' : '<p class="mg-big"><b>' + this.done + '</b>/ ' + this.GOAL + '문제를 채웠어요</p>') +
        '<div class="mg-stats">' + ch + '</div>' +
        '<p class="mg-old">' + (ok ? '바통을 이어 받아 다 함께 해냈어요! 한 판 더 해서 우리 모둠 기록을 줄여 볼까요?' : '모두 힘을 모았어요. 서로 응원하며 한 판 더 하면 꼭 채울 수 있어요!') + '</p>' +
        '<div class="mg-btns"><button type="button" class="mg-btn go" data-a="again">한 판 더</button><button type="button" class="mg-btn" data-a="menu">게임 고르기로</button></div></div>';
    }
  };
