  /* ── 숫자 먹는 뱀 (2026-12-07): 칸 판에서 움직이는 뱀으로 정답 보기를 먹기 ──
     조작: 방향키·WASD, 화면 십자 단추, 판에서 밀기(스와이프), 판을 누르면 그쪽으로 꺾기.
     정답을 먹으면 한 칸 길어지고 새 문제. 틀린 보기를 먹거나 벽·내 몸에 부딪히면 하트 하나.
     부딪히면 판 가운데 줄 왼쪽에서 오른쪽을 보고 다시 시작(길이는 한 칸 줄이되 3칸 아래로는 안 줄고, 판 너비보다 길지 않게). */
  GM.snake = {
    can: function (s, a) { return a.t !== 'list' },
    COL: ['#E9524A', '#3F7CE0', '#8E5BD8', '#E08A00'],
    init: function () {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // '게임 시작' 단추에 초점이 남아 Space가 새 판을 여는 일 막기
      var P = $('mgPlay'), port = P.clientWidth < P.clientHeight * 1.05;
      this.cols = port ? 8 : 12; this.rows = port ? 10 : 8; this.port = port;
      P.innerHTML = '<div class="mg-snake-bg"></div><div class="mg-qbox" id="mgQ"></div>' +
        '<div class="mg-snake-b" id="mgSnB"><div class="mg-snake-fs" id="mgSnF"></div><div class="mg-snake-ss" id="mgSnS"></div></div>' +
        '<div class="mg-snake-pad' + (port ? ' port' : '') + '" id="mgSnPad">' +
        [['u', 0, -1, '위로 (키 ↑ 또는 W)', 'M20 9v22M10 18l10-10 10 10'], ['l', -1, 0, '왼쪽으로 (키 ← 또는 A)', 'M9 20h22M18 10 8 20l10 10'], ['r', 1, 0, '오른쪽으로 (키 → 또는 D)', 'M31 20H9M22 10l10 10-10 10'], ['d', 0, 1, '아래로 (키 ↓ 또는 S)', 'M20 31V9M10 22l10 10 10-10']].map(function (b) {
          return '<button type="button" class="mg-snake-k ' + b[0] + '" data-dx="' + b[1] + '" data-dy="' + b[2] + '" aria-label="' + b[3] + '"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + b[4] + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
        }).join('') + '</div>';
      var self = this;
      [].forEach.call(P.querySelectorAll('.mg-snake-k'), function (b) { tap(b, function () { b.blur(); self.turn(+b.dataset.dx, +b.dataset.dy) }) });
      var B = $('mgSnB'), sw = null;
      B.addEventListener('pointerdown', function (e) { e.preventDefault(); sw = { x: e.clientX, y: e.clientY, moved: false }; try { B.setPointerCapture(e.pointerId) } catch (er) {} });
      B.addEventListener('pointermove', function (e) {
        if (!sw) return; var dx = e.clientX - sw.x, dy = e.clientY - sw.y, m = Math.max(18, self.c * .45);
        if (Math.abs(dx) < m && Math.abs(dy) < m) return;
        if (Math.abs(dx) > Math.abs(dy)) self.turn(dx > 0 ? 1 : -1, 0); else self.turn(0, dy > 0 ? 1 : -1);
        sw = { x: e.clientX, y: e.clientY, moved: true };
      });
      B.addEventListener('pointerup', function (e) {
        if (!sw) return; var was = sw.moved; sw = null; if (was) return;
        var r = B.getBoundingClientRect(), h = self.body[0], hx = r.left + (h.x + .5) * self.c, hy = r.top + (h.y + .5) * self.c, dx = e.clientX - hx, dy = e.clientY - hy;
        if (self.dir.x) { if (Math.abs(dy) > self.c * .4) self.turn(0, dy > 0 ? 1 : -1) } else if (Math.abs(dx) > self.c * .4) self.turn(dx > 0 ? 1 : -1, 0);
      });
      B.addEventListener('pointercancel', function () { sw = null });
      this.spawn(3); this.foods = []; this.grow = 0; this.acc = 0; this.layout(); this.draw(1);
    },
    spawn: function (L) {   // 가운데 줄 왼쪽에서 오른쪽을 보고
      var y = Math.floor(this.rows / 2), b = []; L = Math.max(3, Math.min(L, this.cols - 4));
      for (var i = 0; i < L; i++) b.push({ x: L - i, y: y });
      this.body = b; this.prev = b.map(function (p) { return { x: p.x, y: p.y } }); this.dir = { x: 1, y: 0 }; this.qd = []; this.acc = 0;
      var S2 = $('mgSnS'); if (S2) S2.innerHTML = '';
    },
    layout: function () {
      var P = $('mgPlay'), W = P.clientWidth, H = P.clientHeight, sr = P.getBoundingClientRect(), q = $('mgQ').getBoundingClientRect();
      var top = Math.max(q.bottom - sr.top + 12, 70), pad = $('mgSnPad'), ph = 0, pw = 0;
      if (this.port) ph = pad.offsetHeight + 18; else pw = pad.offsetWidth + 30;
      var aw = W - 24 - pw * 2, ah = H - top - 14 - ph;
      var c = Math.floor(Math.max(18, Math.min(aw / this.cols, ah / this.rows, 96)));
      if (c === this.c && top === this.top && W === this.W) return;
      this.c = c; this.top = top; this.W = W;
      var B = $('mgSnB'); B.style.width = c * this.cols + 'px'; B.style.height = c * this.rows + 'px'; B.style.top = top + 'px';
      B.style.setProperty('--c', c + 'px');
      this.draw(this.k || 1); this.fpos();
    },
    go: function () { this.next() },
    next: function () {
      var q = this.q = makeP(); q.t = 0; q.done = false; $('mgQ').innerHTML = qbox(q); this.layout();
      this.place(q);
    },
    free: function (x, y) { return !this.body.some(function (p) { return p.x === x && p.y === y }) && !this.foods.some(function (f) { return f.live && f.x === x && f.y === y }) },
    place: function (q) {
      var self = this, F = $('mgSnF'), h = this.body[0], d = this.dir, cols = this.cols, rows = this.rows;
      F.innerHTML = ''; this.foods = [];
      var order = shuf(q.c.opts.map(function (o, i) { return i })), col = shuf(this.COL.slice());
      order.forEach(function (oi, j) {
        var o = q.c.opts[oi], wide = /s[345]/.test(szCls(o)), pos = null;
        for (var t = 0; t < 600 && !pos; t++) {
          var relax = t > 400, x = Math.floor(Math.random() * cols), y = Math.floor(Math.random() * rows);
          if (wide && (x === 0 || x === cols - 1)) continue;
          if (!self.free(x, y)) continue;
          var dx = x - h.x, dy = y - h.y;
          if (!relax && Math.abs(dx) + Math.abs(dy) < 3) continue;
          if (!relax && ((d.x && dy === 0 && dx * d.x > 0 && dx * d.x <= 3) || (d.y && dx === 0 && dy * d.y > 0 && dy * d.y <= 3))) continue;
          if (self.foods.some(function (f) { var ax = Math.abs(f.x - x), ay = Math.abs(f.y - y); return (ax < 2 && ay < 2) || (ay === 0 && ax < 3) || (!relax && ay === 0 && ax < 4) })) continue;
          pos = { x: x, y: y };
        }
        if (!pos) return;
        var el = document.createElement('div'); el.className = 'mg-snake-f'; el.style.setProperty('--fc', col[j % col.length]);
        el.innerHTML = '<span class="mg-snake-lab ' + szCls(o) + '">' + aH(o) + '</span>'; el.setAttribute('aria-label', plain(o));
        F.appendChild(el);
        self.foods.push({ x: pos.x, y: pos.y, oi: oi, el: el, live: true });
      });
      if (!this.foods.some(function (f) { return f.oi === q.c.ok })) { this.foods = []; F.innerHTML = ''; this.place(q); return }   // 정답 자리가 없으면 다시
      this.fpos();
    },
    fpos: function () {
      var c = this.c; if (!c || !this.foods) return;
      this.foods.forEach(function (f) {
        f.el.style.left = ((f.x + .5) * c) + 'px'; f.el.style.top = ((f.y + .5) * c) + 'px';
        var lab = f.el.firstChild; lab.style.transform = '';
        var mw = c * 1.7, mh = c * .8, k = Math.min(1, mw / lab.scrollWidth, mh / lab.scrollHeight); if (k < 1) lab.style.transform = 'scale(' + k.toFixed(3) + ')';   // 긴 수·분수는 칸에 맞게 줄임
      });
    },
    turn: function (dx, dy) {
      if (!S || S.paused || S.over || S.ending || !S.started) return;
      var l = this.qd.length ? this.qd[this.qd.length - 1] : this.dir;
      if ((l.x === dx && l.y === dy) || (l.x === -dx && l.y === -dy)) return;
      if (this.qd.length < 2) this.qd.push({ x: dx, y: dy });
    },
    stepT: function () { return speedOf(.48, .025, .26) },
    step: function () {
      var q = this.q, h = this.body[0];
      if (this.qd.length) this.dir = this.qd.shift();
      var nx = h.x + this.dir.x, ny = h.y + this.dir.y;
      if (nx < 0 || ny < 0 || nx >= this.cols || ny >= this.rows) return this.crash('쿵! 벽에 부딪혔어요');
      var tailMoves = this.grow === 0, body = this.body;
      for (var i = 0; i < body.length - (tailMoves ? 1 : 0); i++) if (body[i].x === nx && body[i].y === ny) return this.crash('앗! 내 몸에 부딪혔어요');
      this.prev = body.map(function (p, i) { return { x: p.x, y: p.y } });
      var nb = [{ x: nx, y: ny }].concat(body.map(function (p) { return { x: p.x, y: p.y } }));
      var prv = nb.map(function (p, i) { return i < body.length ? { x: body[i].x, y: body[i].y } : { x: body[i - 1].x, y: body[i - 1].y } });
      if (this.grow > 0) this.grow--; else { nb.pop(); prv.pop() }
      this.body = nb; this.prev = prv;
      var f = this.foods.filter(function (z) { return z.live && z.x === nx && z.y === ny })[0];
      if (f) this.eat(f);
    },
    eat: function (f) {
      var q = this.q; f.live = false;
      if (f.oi === q.c.ok) {
        q.done = true; this.grow++; f.el.classList.add('ok'); sfx('pop'); sfx('ok');
        var c = center(f.el); burst(c[0], c[1], f.el.style.getPropertyValue('--fc'));
        gain(1 - q.t / (this.stepT() * (this.cols + this.rows) * .8), f.el); S.wait = .7;
        this.foods.forEach(function (z) { if (z !== f) { z.live = false; z.el.classList.add('fade') } });
        $('mgSnB').classList.remove('mg-snake-yum'); void $('mgSnB').offsetWidth; $('mgSnB').classList.add('mg-snake-yum');
      } else {
        f.el.classList.add('bad'); sfx('bad'); wrongRec(q, q.c.opts[f.oi]);
        if (this.body.length > 3) { this.body.pop(); this.prev.pop() }
        var c2 = center(f.el); float('앗!', c2[0], c2[1] - 30, 'minus');
        loseLife(); S.wait = .5;
        setTimeout(function () { f.el.remove() }, 600);
      }
    },
    crash: function (msg) {
      var self = this; sfx('bonk'); sfx('bad'); S.combo = 0;
      $('mgSnB').classList.remove('mg-snake-hit'); void $('mgSnB').offsetWidth; $('mgSnB').classList.add('mg-snake-hit');
      banner(msg + '<small>가운데에서 다시 출발해요</small>', 'ans'); loseLife(); S.wait = 1.4; this.crashed = true;
    },
    respawn: function () {
      this.crashed = false; this.spawn(this.body.length - 1);
      var self = this, row = this.body[0].y;
      this.foods.forEach(function (f) {   // 새 몸 위나 바로 앞에 있는 보기는 옮김
        if (!f.live || f.y !== row || f.x > self.body[0].x + 3) return;
        for (var t = 0; t < 300; t++) {
          var x = Math.floor(Math.random() * self.cols), y = Math.floor(Math.random() * self.rows);
          if (y === row || !self.free(x, y)) continue;
          if (self.foods.some(function (g) { return g !== f && g.live && Math.abs(g.x - x) < 3 && Math.abs(g.y - y) < 2 })) continue;
          f.x = x; f.y = y; break;
        }
      });
      this.fpos(); this.draw(1);
    },
    tick: function (dt) {
      this.layout();
      if (S.ending) return;
      if (S.wait > 0) {
        S.wait -= dt;
        if (S.wait <= 0) { if (this.crashed) this.respawn(); if (this.q.done) this.next() }
        return;
      }
      this.q.t += dt; this.acc += dt;
      var st = this.stepT();
      while (this.acc >= st && !(S.wait > 0) && !S.ending) { this.acc -= st; this.step() }
      if (S.wait > 0) this.acc = 0;
      this.draw(this.crashed ? 0 : Math.min(1, this.acc / st));
    },
    draw: function (k) {   // k: 칸 사이를 미끄러지는 정도(0~1)
      var S2 = $('mgSnS'), c = this.c, b = this.body, pv = this.prev; if (!S2 || !c) return; this.k = k;
      while (S2.children.length < b.length) { var e = document.createElement('i'); e.className = 'mg-snake-s'; S2.appendChild(e) }
      while (S2.children.length > b.length) S2.removeChild(S2.lastChild);
      for (var i = 0; i < b.length; i++) {
        var el = S2.children[i], p = pv[i] || b[i], x = p.x + (b[i].x - p.x) * k, y = p.y + (b[i].y - p.y) * k;
        el.className = 'mg-snake-s' + (i === 0 ? ' h' : i % 2 ? ' o' : '');
        el.style.transform = 'translate(' + (x * c).toFixed(1) + 'px,' + (y * c).toFixed(1) + 'px)' + (i === 0 ? ' rotate(' + Math.atan2(this.dir.y, this.dir.x) * 180 / Math.PI + 'deg)' : '');
        el.style.zIndex = 50 - Math.min(i, 40);
      }
      if (!S2.children[0].innerHTML) S2.children[0].innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="27" cy="12" r="6" fill="#fff"/><circle cx="27" cy="28" r="6" fill="#fff"/><circle cx="29" cy="12" r="3" fill="#1E1A17"/><circle cx="29" cy="28" r="3" fill="#1E1A17"/><path d="M37 20h4" stroke="#E9524A" stroke-width="3" stroke-linecap="round"/></svg>';
    },
    keyAny: function (k) {
      var m = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] }[k];
      if (!m) return false; this.turn(m[0], m[1]); return true;
    }
  };
