  /* ── 정답 문 달리기 (2026-12-07): 세 갈래 길, 문 세 개가 다가오면 정답 문 쪽 길로 ──
     조작: ←/→(A/D) 길 옮기기, ↑·Space 달려가기, 1~3 그 문으로 바로 달려가기, 화면 단추, 문을 눌러도 그 문으로 달려감.
     보기가 4개면 정답 + 오답 둘을 골라 문 세 개(크기 비교는 >,=,< 그대로). 그대로 두면 문이 다 와서 지금 길의 문으로 지나감. */
  GM.door = {
    init: function () {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // '게임 시작' 단추에 초점이 남아 Space가 새 판을 여는 일 막기
      var self = this, tr = '';
      for (var i = 0; i < 10; i++) tr += '<div class="mg-door-tree" data-ph="' + (i / 5 % 1).toFixed(2) + '" data-side="' + (i < 5 ? -1 : 1) + '">' + this.TREE + '</div>';
      $('mgPlay').innerHTML = '<div class="mg-door-sky"><i class="mg-door-sun"></i><i class="mg-cloud c1"></i><i class="mg-cloud c2"></i></div>' +
        '<div class="mg-door-field" id="mgDoorF"><svg class="mg-door-road" id="mgDoorRoad" aria-hidden="true"></svg>' + tr +
        '<div class="mg-door-doors" id="mgDoorDs"></div><div class="mg-door-kid" id="mgDoorKid">' + this.KID + '</div></div>' +
        '<div class="mg-qbox" id="mgQ"></div>' +
        '<button type="button" class="mg-door-mv l" id="mgDoorL" aria-label="왼쪽 길로 (키 ←)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M25 8 12 20l13 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="mg-door-go" id="mgDoorGo" aria-label="이 문으로 달려가기 (키 ↑ 또는 Space)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 30V10M10 19l10-10 10 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>달려가기</span></button>' +
        '<button type="button" class="mg-door-mv r" id="mgDoorR" aria-label="오른쪽 길로 (키 →)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="m15 8 13 12-13 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
      function bl(e) { var b = e && e.target && e.target.closest && e.target.closest('button'); if (b) b.blur() }
      tap($('mgDoorL'), function (e) { bl(e); self.move(-1) });
      tap($('mgDoorR'), function (e) { bl(e); self.move(1) });
      tap($('mgDoorGo'), function (e) { bl(e); self.dash() });
      this.lane = 1; this.ph = 0; this.ds = []; this.W = 0;
      this.trees = [].slice.call(stage.querySelectorAll('.mg-door-tree')).map(function (el) { return { el: el, ph: +el.dataset.ph, side: +el.dataset.side } });
      this.kidX(); this.layout(); this.scene();
    },
    go: function () { this.next() },
    layout: function () {   // 화면 크기에 맞춰 길 그리기(크기가 바뀔 때만)
      var P = $('mgPlay'), W = P.clientWidth, H = P.clientHeight, q = $('mgQ').getBoundingClientRect(), sr = P.getBoundingClientRect();
      var hz = Math.round(Math.min(H * .55, Math.max(H * .27, q.bottom - sr.top + 16, H - Math.max(W * 1.45, 440))));   // 세로로 긴 화면은 길을 짧게
      if (W === this.W && H === this.H && hz === this.hz) return;
      this.W = W; this.H = H; this.hz = hz;
      var f = $('mgDoorF'); f.style.top = hz + 'px';
      var fh = H - hz, ny = fh * .78, lw = Math.min(W * .3, fh * .64, 380), dw = Math.min(lw * (W < 640 ? .9 : .84), ny * .6);
      this.fh = fh; this.ny = ny; this.lw = lw; this.dw = dw; this.cx = W / 2;
      f.style.setProperty('--dw', dw.toFixed(1) + 'px');
      f.style.setProperty('--tw', (lw * .5).toFixed(1) + 'px');
      var kh = Math.min(fh * .28, lw * .62), ft = Math.max(ny + 8, fh - 92); this.kf = ft / ny; $('mgDoorKid').style.height = kh.toFixed(1) + 'px'; $('mgDoorKid').style.top = (ft - kh).toFixed(1) + 'px';
      this.ds.forEach(function (d) { d.el.style.width = dw + 'px'; d.el.style.height = (dw * 1.32) + 'px' });
      var r = $('mgDoorRoad'); r.setAttribute('width', W); r.setAttribute('height', fh); r.setAttribute('viewBox', '0 0 ' + W + ' ' + fh);
      var cx = this.cx, e = fh / ny, half = 1.5 * lw * 1.06;
      r.innerHTML = '<path d="M' + (cx - 2) + ' 0h4L' + (cx + half * e + 30) + ' ' + fh + 'H' + (cx - half * e - 30) + 'Z" fill="#E4D3B5"/>' +
        '<path d="M' + (cx - 1) + ' 0h2L' + (cx + half * e) + ' ' + fh + 'H' + (cx - half * e) + 'Z" fill="#CDB792"/>' +
        '<g id="mgDoorDash" fill="#FFFDF5"></g>';
      this.kidX();
    },
    at: function (lane, s) { return this.cx + (lane - 1) * this.lw * s },   // 길 가운데 x (s: 0 지평선 → 1 문 지나는 곳)
    kidX: function () { if (!this.lw) return; $('mgDoorKid').style.left = this.at(this.lane, this.kf || 1.1).toFixed(1) + 'px' },
    next: function () {
      var q = this.q = makeP(), self = this; q.t = 0; q.done = false; q.dash = false;
      $('mgQ').innerHTML = qbox(q); this.layout();
      var idx = q.c.opts.map(function (o, i) { return i });
      if (idx.length > 3) { var w = shuf(idx.filter(function (i) { return i !== q.c.ok })).slice(0, 2); idx = [q.c.ok].concat(w) }
      if (!q.c.fixed) shuf(idx);   // 크기 비교는 >,=,< 차례 그대로
      q.lanes = idx; this.dur = speedOf(8.5, .5, 4.2); q.u = 0;
      var box = $('mgDoorDs'); box.innerHTML = ''; var COL = ['#3F7CE0', '#F08A1C', '#8E5BD8'];
      this.ds = idx.map(function (oi, lane) {
        var o = q.c.opts[oi], el = document.createElement('div');
        el.className = 'mg-door-d'; el.style.width = self.dw + 'px'; el.style.height = (self.dw * 1.32) + 'px'; el.style.setProperty('--dc', COL[lane]);
        el.setAttribute('role', 'button'); el.setAttribute('aria-label', (lane + 1) + '번 문 ' + plain(o));
        el.innerHTML = '<i class="mg-door-in"></i><div class="mg-door-p"><span class="mg-door-n">' + (lane + 1) + '</span><span class="mg-door-lab ' + szCls(o) + '">' + aH(o) + '</span><i class="mg-door-k"></i></div>';
        box.appendChild(el); tap(el, function () { self.pick(lane) });
        return { el: el, lane: lane, oi: oi };
      });
      this.place();
    },
    sOf: function (u) { return .2 + .8 * Math.pow(Math.min(u, 1.4), 1.2) },
    place: function () {
      var q = this.q, s = this.sOf(q.u), self = this, y = s * this.ny;
      this.ds.forEach(function (d) {
        d.el.style.transform = 'translate(' + (self.at(d.lane, s) - self.dw / 2).toFixed(1) + 'px,' + (y - self.dw * 1.32).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
        d.el.style.zIndex = q.u > 1.02 ? 6 : 3;
        if (q.u > 1.05) d.el.style.opacity = Math.max(0, 1 - (q.u - 1.05) * 6).toFixed(2);
      });
    },
    move: function (dir) {
      if (!S || S.paused || S.over || S.ending) return;
      var q = this.q; if (q && (q.dash || (q.done && q.u < 1.1))) return;
      var nl = Math.max(0, Math.min(2, this.lane + dir)); if (nl === this.lane) { var k = $('mgDoorKid'); k.classList.remove('mg-door-bump'); void k.offsetWidth; k.classList.add('mg-door-bump'); return }
      this.lane = nl; this.kidX(); sfx('tick');
    },
    dash: function () {
      var q = this.q; if (!S || S.paused || S.over || S.ending || !q || q.done || q.dash) return;
      q.dash = true; q.dashT = q.t; $('mgDoorKid').classList.add('mg-door-run');
    },
    pick: function (lane) {
      var q = this.q; if (!S || S.paused || S.over || S.ending || !q || q.done || q.dash) return;
      if (lane !== this.lane) { this.lane = lane; this.kidX() }
      this.dash();
    },
    judge: function () {
      var q = this.q, d = this.ds[this.lane], k = $('mgDoorKid'); q.done = true; k.classList.remove('mg-door-run');
      if (d.oi === q.c.ok) {
        q.ok = true; d.el.classList.add('open'); sfx('ok'); var c = center(d.el); burst(c[0], c[1], '#FFD93D');
        gain(q.dash ? 1 - q.dashT / this.dur : 0, d.el); S.wait = .75;
        this.ds.forEach(function (x) { if (x !== d) x.el.classList.add('fade') });
      } else {
        d.el.classList.add('bad'); sfx('bonk'); sfx('bad'); k.classList.remove('mg-door-hit'); void k.offsetWidth; k.classList.add('mg-door-hit');
        wrongRec(q, q.c.opts[d.oi]);
        var okd = this.ds.filter(function (x) { return x.oi === q.c.ok })[0]; okd.el.classList.add('hint');
        banner('쿵! 다른 문이었어요<small>정답은 ' + plain(q.c.opts[q.c.ok]) + '</small>', 'ans'); loseLife(); S.wait = 1.6;
      }
    },
    tick: function (dt) {
      this.layout();
      var spd = this.q && this.q.dash ? 4 : 1;
      this.ph = (this.ph + dt * spd / (1.4 * lvf().sp)) % 1; this.scene();
      if (S.ending) return;
      var q = this.q;
      if (S.wait > 0) { if (q.ok) { q.u += dt / .45; this.place() } S.wait -= dt; if (S.wait <= 0) this.next(); return }
      q.t += dt;
      q.u += q.dash ? dt / .35 : dt / this.dur;
      if (q.u >= 1 && !q.done) { q.u = 1; this.judge() }
      this.place();
    },
    scene: function () {   // 길의 점선·길가 나무가 다가옴(달리는 느낌)
      if (!this.lw) return;
      var self = this, g = document.getElementById('mgDoorDash'), h = '', ny = this.ny, lw = this.lw;
      if (g) {
        for (var i = 0; i < 7; i++) {
          var u0 = (i / 7 + this.ph) % 1, a = Math.pow(u0, 2) * 1.3, b = Math.pow(Math.min(1, u0 + .055), 2) * 1.3;
          [-.5, .5].forEach(function (m) {
            var w0 = 3 * a + .4, w1 = 3 * b + .4;
            h += '<path d="M' + (self.cx + m * lw * a - w0) + ' ' + (a * ny) + 'H' + (self.cx + m * lw * a + w0) + 'L' + (self.cx + m * lw * b + w1) + ' ' + (b * ny) + 'H' + (self.cx + m * lw * b - w1) + 'Z"/>';
          });
        }
        g.innerHTML = h;
      }
      this.trees.forEach(function (t) {
        var u = (t.ph + self.ph) % 1, s = Math.pow(u, 2) * 1.35 + .02;
        t.el.style.transform = 'translate(' + (self.cx + t.side * lw * (1.5 * 1.06 + .55) * s).toFixed(1) + 'px,' + (s * ny).toFixed(1) + 'px) translate(-50%,-100%) scale(' + s.toFixed(3) + ')';
        t.el.style.zIndex = s > 1 ? 5 : 1;
      });
    },
    key: function (i) { if (i < 3) this.pick(i) },
    keyAny: function (k) {
      if (k === 'arrowleft' || k === 'a') { this.move(-1); return true }
      if (k === 'arrowright' || k === 'd') { this.move(1); return true }
      if (k === 'arrowup' || k === 'w' || k === ' ') { this.dash(); return true }
      return false;
    },
    TREE: '<svg viewBox="0 0 60 90" aria-hidden="true"><rect x="26" y="56" width="8" height="32" rx="3" fill="#8B5E3C"/><circle cx="30" cy="38" r="24" fill="#4FAF5A"/><circle cx="20" cy="30" r="13" fill="#6CC46F"/><circle cx="40" cy="44" r="12" fill="#3F9A4C"/></svg>',
    KID: '<svg viewBox="0 0 60 100" aria-hidden="true"><g class="mg-door-lg a"><path d="M24 64 21 92" stroke="#3B4A6B" stroke-width="9" stroke-linecap="round"/><ellipse cx="21" cy="94" rx="7" ry="4" fill="#2A221C"/></g>' +
      '<g class="mg-door-lg b"><path d="M36 64l3 28" stroke="#3B4A6B" stroke-width="9" stroke-linecap="round"/><ellipse cx="39" cy="94" rx="7" ry="4" fill="#2A221C"/></g>' +
      '<path d="M16 38 8 58M44 38l8 20" stroke="#FFD9B8" stroke-width="7" stroke-linecap="round"/><path d="M14 34q16-8 32 0l4 32H10Z" fill="#E9524A"/>' +
      '<rect x="18" y="38" width="24" height="22" rx="6" fill="#FFB238"/><path d="M22 38v-4M38 38v-4" stroke="#C47A12" stroke-width="3"/><rect x="22" y="46" width="16" height="7" rx="2" fill="#E59A22"/>' +
      '<circle cx="30" cy="20" r="14" fill="#3B2A20"/><path d="M16 22q-2 6 2 8M44 22q2 6-2 8" stroke="#FFD9B8" stroke-width="4" stroke-linecap="round" fill="none"/></svg>'
  };
