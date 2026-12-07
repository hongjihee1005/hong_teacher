  /* ── 다 같이 보스 물리치기 (반 전체 2~6모둠, 선생님 진행, 2026-12-07) ──
     문제를 크게 보여 주고(보기 ①~④) 모둠은 답판에 번호를 씀 → 생각할 시간이 끝나거나 선생님이 '정답 보기' →
     선생님이 맞힌 모둠 단추를 누르고 '공격!' → 맞힌 모둠 수만큼 보스 체력이 줄고(모든 모둠이 맞히면 +1) 모둠마다 맞힌 수가 올라감.
     기기끼리 이어지지 않으므로 선생님이 누르는 방식. 체력은 모둠 수 × 10문제 × 맞히는 비율(기초 .5·기본 .6·심화 .7), 15문제까지. */
  GM.boss = {
    MAXQ: 15,
    COL: [TEAM[0], TEAM[1], TEAM[2], TEAM[3], { nm: '보라', c: '#B07CFF', d: '#7A45D1' }, { nm: '주황', c: '#FF8C42', d: '#B8560F' }],
    NO: ['①', '②', '③', '④', '⑤'],
    init: function () {
      var n = this.n = S.np, i, gs = '', self = this;
      this.HP = this.hp = Math.max(n, Math.round(n * 10 * ({ b: .5, m: .6, h: .7 }[lvSel] || .6)));
      this.TH = Math.round(30 * lvf().sp * (D.g <= 2 ? 1.15 : 1));   // 생각할 시간: 기초 39초 · 기본 30초 · 심화 26초
      for (i = 0; i < n; i++) gs += '<button type="button" class="mg-boss-g" id="mgBg' + i + '" data-g="' + i + '" style="--pc:' + this.COL[i].c + ';--pd:' + this.COL[i].d + '" aria-pressed="false" disabled><span class="mg-boss-gk" aria-hidden="true"></span><b>' + (i + 1) + '모둠</b><small>맞힌 문제 <i id="mgBgs' + i + '">0</i></small></button>';
      $('mgPlay').innerHTML = '<div class="mg-boss-sky" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="mg-boss">' +
        '<div class="mg-boss-arena"><div class="mg-boss-hp"><span class="mg-boss-hpl">보스 체력</span><span class="mg-boss-bar"><i id="mgBhp"></i></span><b id="mgBhpN"></b></div>' +
        '<div class="mg-boss-mon" id="mgBmon">' + BOSS_SVG() + '</div></div>' +
        '<div class="mg-boss-panel"><p class="mg-boss-step"><b id="mgBno"></b><span id="mgBmsg"></span></p><div class="mg-qbox" id="mgQ"></div><div class="mg-opts" id="mgOpts"></div><span class="mg-qt"><i id="mgQt"></i></span>' +
        '<div class="mg-boss-ctl"><div class="mg-boss-gs n' + n + '" id="mgBgsW">' + gs + '</div><button type="button" class="mg-boss-act" id="mgBact"></button></div>' +
        '<p class="mg-boss-note">기기끼리 이어지지 않아요 · 선생님이 정답을 보여 주고 맞힌 모둠을 눌러요</p></div></div>';
      this.pts = []; for (i = 0; i < n; i++) this.pts.push(0);
      this.no = 0; this.phase = ''; this.last = 0; this.dealt = 0;
      for (i = 0; i < n; i++) (function (k) { tap($('mgBg' + k), function () { self.toggle(k) }) })(i);
      tap($('mgBact'), function () { self.act() });
      this.hpShow();
    },
    go: function () { this.next() },
    hpShow: function () { $('mgBhp').style.width = Math.max(0, this.hp / this.HP) * 100 + '%'; $('mgBhp').classList.toggle('low', this.hp <= this.HP * .3); $('mgBhpN').textContent = Math.max(0, this.hp) + ' / ' + this.HP },
    msg: function (t) { $('mgBmsg').innerHTML = t },
    next: function () {
      var q = this.q = makeP(), self = this, i; this.no++; this.phase = 'think'; this.t = 0;
      $('mgBno').textContent = this.no + '번째 문제';
      this.msg('모둠끼리 의논해서 답판에 <b>번호</b>를 써요');
      $('mgQ').innerHTML = qbox(q);
      var box = $('mgOpts'); box.className = 'mg-opts mg-boss-opts n' + q.c.opts.length;
      box.innerHTML = q.c.opts.map(function (o, i) { return '<div class="mg-opt" role="note" aria-label="' + (i + 1) + '번 ' + esc(plain(o)) + '"><span class="mg-boss-no" aria-hidden="true">' + self.NO[i] + '</span><span class="mg-lab ' + szCls(o) + '">' + aH(o) + '</span></div>' }).join('');
      for (i = 0; i < this.n; i++) { var g = $('mgBg' + i); g.disabled = true; g.setAttribute('aria-pressed', 'false') }
      $('mgBgsW').classList.remove('open');
      $('mgBact').textContent = '정답 보기'; $('mgBact').className = 'mg-boss-act';
      $('mgQt').style.width = '100%'; $('mgQt').classList.remove('low');
      $('mgBmon').className = 'mg-boss-mon';
    },
    reveal: function (late) {
      if (this.phase !== 'think') return; this.phase = 'reveal'; var q = this.q, i;
      [].forEach.call($('mgOpts').children, function (b, i) { b.classList.add(i === q.c.ok ? 'right' : 'mg-boss-dim') });
      sfx(late ? 'bad' : 'go');
      this.msg((late ? '시간 끝! ' : '') + '정답은 <b>' + this.NO[q.c.ok] + ' ' + aH(q.c.opts[q.c.ok]) + '</b> · 맞힌 모둠을 모두 눌러요');
      for (i = 0; i < this.n; i++) $('mgBg' + i).disabled = false;
      $('mgBgsW').classList.add('open');
      $('mgBact').textContent = '공격!'; $('mgBact').className = 'mg-boss-act hit';
      $('mgQt').style.width = '0%';
    },
    toggle: function (k) {
      if (!S || S.paused || S.over || S.ending || this.phase !== 'reveal') return;
      var g = $('mgBg' + k), on = g.getAttribute('aria-pressed') !== 'true'; g.setAttribute('aria-pressed', on); sfx(on ? 'tick' : 'pop');
      var c = 0; for (var i = 0; i < this.n; i++) if ($('mgBg' + i).getAttribute('aria-pressed') === 'true') c++;
      $('mgBact').textContent = c ? c + '모둠 공격!' : '공격!';
    },
    act: function () {
      if (!S || S.paused || S.over || S.ending) return;
      var now = Date.now(); if (now - this.last < 350) return; this.last = now;   // Enter·클릭이 한꺼번에 들어와도 한 번만
      if (this.phase === 'think') this.reveal(false);
      else if (this.phase === 'reveal') this.attack();
      else if (this.phase === 'after') this.next();
    },
    attack: function () {
      this.phase = 'hitting'; var self = this, hits = [], i, mon = $('mgBmon');
      for (i = 0; i < this.n; i++) { var g = $('mgBg' + i); g.disabled = true; if (g.getAttribute('aria-pressed') === 'true') hits.push(i) }
      $('mgBgsW').classList.remove('open');
      $('mgBact').textContent = '공격 중…'; $('mgBact').className = 'mg-boss-act busy';
      var all = hits.length === this.n, dmg = hits.length + (all ? 1 : 0);
      if (!hits.length) {
        sfx('bad'); mon.className = 'mg-boss-mon smug'; S.wrong++;
        this.msg('이번에는 쉬어 가요. 다음 문제에서 힘을 모아요!'); this.after(); return;
      }
      var mc = center(mon.querySelector('svg')), quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
      hits.forEach(function (k, n) {
        self.pts[k]++; $('mgBgs' + k).textContent = self.pts[k]; S.right++;
        if (quiet) return;
        var c = center($('mgBg' + k)), s = document.createElement('i'); s.className = 'mg-boss-shot'; s.style.left = c[0] + 'px'; s.style.top = c[1] + 'px'; s.style.background = self.COL[k].c;
        s.style.setProperty('--dx', mc[0] - c[0] + 'px'); s.style.setProperty('--dy', mc[1] - c[1] + 'px'); s.style.animationDelay = n * .07 + 's';
        stage.appendChild(s); setTimeout(function () { s.remove() }, 900);
      });
      setTimeout(function () {
        if (!S || S.over || S.game !== 'boss') return;
        self.hp -= dmg; self.dealt += dmg; self.hpShow(); sfx('pop'); sfx('bonk');
        mon.className = 'mg-boss-mon'; void mon.offsetWidth; mon.className = 'mg-boss-mon hit';
        float('−' + dmg + (all ? '<small>모두 함께 +1</small>' : ''), mc[0], mc[1] - 40, 'minus');
        if (!quiet) burst(mc[0], mc[1], '#FFD166');
        if (self.hp <= 0) {
          S.ending = 1; self.msg('<b>보스가 빙글빙글 어지러워요!</b>');
          setTimeout(function () { if (S && S.game === 'boss') { mon.className = 'mg-boss-mon down'; sfx('up') } }, 500);
          setTimeout(function () { end('') }, 1900); return;
        }
        self.msg(all ? '<b>모든 모둠이 맞혔어요!</b> 힘이 하나 더해졌어요' : '<b>' + hits.length + '모둠</b>의 공격 성공! 보스 체력이 ' + dmg + ' 줄었어요');
        self.after();
      }, quiet ? 150 : 650);
    },
    after: function () {
      if (this.no >= this.MAXQ) { S.ending = 1; setTimeout(function () { end('문제를 모두 풀었어요') }, 1300); return }
      this.phase = 'after'; $('mgBact').textContent = '문제 이어서'; $('mgBact').className = 'mg-boss-act';
    },
    tick: function (dt) {
      if (S.ending || this.phase !== 'think') return;
      this.t += dt; var L = Math.max(0, 1 - this.t / this.TH), bar = $('mgQt'); bar.style.width = L * 100 + '%'; bar.classList.toggle('low', L < .3);
      if (this.t >= this.TH) this.reveal(true);
    },
    keyAny: function (k) {
      if (/^[1-6]$/.test(k)) { if (this.phase === 'reveal' && +k <= this.n) { this.toggle(+k - 1); return true } return this.phase === 'reveal' }
      if (k === 'enter' || k === ' ') { if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.mg-boss-g')) return false; this.act(); return true }
      return false;
    },
    result: function (why) {
      var win = this.hp <= 0, i, ch = '', sh = '', st = win ? 3 : this.dealt >= this.HP * .7 ? 2 : this.dealt >= this.HP * .4 ? 1 : 0;
      for (i = 0; i < 3; i++) sh += '<span class="mg-st' + (i < st ? ' on' : '') + '" style="animation-delay:' + (.25 + i * .25) + 's">' + ICO.star + '</span>';
      for (i = 0; i < this.n; i++) ch += '<span style="background:color-mix(in srgb,' + this.COL[i].c + ' 22%,#fff)">' + (i + 1) + '모둠 <b>' + this.pts[i] + '</b>문제</span>';
      return '<div class="mg-card mg-res mg-boss-res">' + (why ? '<p class="mg-why">' + esc(why) + '</p>' : '') +
        '<div class="mg-boss-rmon' + (win ? ' down' : '') + '">' + BOSS_SVG() + '</div>' +
        '<h2>' + (win ? '보스를 물리쳤어요!' : '보스가 많이 지쳤어요!') + '</h2><div class="mg-stars">' + sh + '</div>' +
        '<p class="mg-big">' + (win ? '<b>' + this.no + '</b>문제 만에 다 함께' : '보스 체력 <b>' + Math.max(0, this.hp) + '</b>만큼 남았어요') + '</p>' +
        '<p class="mg-old">모둠마다 맞힌 문제</p><div class="mg-stats">' + ch + '</div>' +
        '<p class="mg-old">' + (win ? '모든 모둠이 힘을 모아 해냈어요. 서로에게 박수!' : '모두 힘을 모았어요. 한 판 더 하면 꼭 물리칠 수 있어요!') + '</p>' +
        '<div class="mg-btns"><button type="button" class="mg-btn go" data-a="again">한 판 더</button><button type="button" class="mg-btn" data-a="menu">게임 고르기로</button></div></div>';
    }
  };
