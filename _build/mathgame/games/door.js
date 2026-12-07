  /* ── 정답 문 달리기 (2026-12-07): 세 갈래 길, 문 세 개가 다가오면 정답 문 쪽 길로 ──
     조작: ←/→(A/D) 길 옮기기, ↑·Space 달려가기, 1~3 그 문으로 바로 달려가기, 화면 단추, 문을 눌러도 그 문으로 달려감.
     보기가 4개면 정답 + 오답 둘을 골라 문 세 개(크기 비교는 >,=,< 그대로). 그대로 두면 문이 다 와서 지금 길의 문으로 지나감. */
  GM.door = {
    init: function () {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // '게임 시작' 단추에 초점이 남아 Space가 새 판을 여는 일 막기
      var self = this, tr = ''; $('mgPlay').dataset.g = 'n';
      var self0 = this, GR = {   // 장면마다 길가 물건 [그림, 길에서 떨어진 정도, 크기] — 왼쪽 넷 · 오른쪽 넷을 두 번씩
        n: [[['TREE', .6, 1], ['FLOW', .16, .42], ['PINE', 1.05, .9], ['BUSH', .2, .62]], [['BUSH', .24, .58], ['TREE', 1.15, 1.1], ['FLOW', .12, .38], ['PINE', .62, .95]]],
        b: [[['UMB', .45, .62], ['PALM', 1.1, 1.15], ['UMB', .5, .58], ['PALM', .95, 1]], [['PALM', .7, 1.1], ['BUSH', .22, .55], ['PALM', 1.25, 1.2], ['FLOW', .14, .4]]],
        r: [[['TREE', .6, 1], ['FLOW', .16, .42], ['PINE', 1.05, .9], ['BUSH', .2, .62]], [['REED', .22, .5], ['TREE', 3.4, 1.1], ['REED', .38, .45], ['PINE', 3.7, 1]]],
        c: [[['LAMP', .22, .55], ['BLDG', 1.5, 1.7], ['TREE', .55, .7], ['BLDG2', 1.6, 1.6]], [['LAMP', .22, .55], ['BLDG2', 1.55, 1.65], ['TREE', .55, .72], ['BLDG', 1.5, 1.75]]]
      };
      Object.keys(GR).forEach(function (g) { for (var sd = 0; sd < 2; sd++) for (var i = 0; i < 8; i++) { var kd = GR[g][sd][i % 4];
        tr += '<div class="mg-door-tree" data-g="' + g + '" data-k="' + kd[0] + '" style="width:calc(var(--tw,120px) * ' + kd[2] + ')" data-ph="' + (i / 8 + sd * .06).toFixed(3) + '" data-side="' + (sd ? 1 : -1) + '" data-off="' + kd[1] + '">' + self0[kd[0]] + '</div>'; } });
      $('mgPlay').innerHTML = '<div class="mg-door-sky">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return '<i class="mg-door-skyl" data-i="' + k + '"></i>' }).join('') + '<i class="mg-door-sun"></i><i class="mg-door-moon"></i><i class="mg-cloud c1"></i><i class="mg-cloud c2"></i>' + this.BIRDS + '</div>' +
        [['n', 'HILLS'], ['b', 'HZ_B'], ['r', 'HZ_R'], ['c', 'HZ_C']].map(function (h) { return '<svg class="mg-door-hz" data-g="' + h[0] + '" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">' + self0[h[1]] + '</svg>' }).join('') +
        '<div class="mg-door-field" id="mgDoorF">' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { return '<i class="mg-door-gl" data-i="' + k + '"></i>' }).join('') + '<svg class="mg-door-road" id="mgDoorRoad" aria-hidden="true"></svg>' + tr +
        '<div class="mg-door-doors" id="mgDoorDs"></div><div class="mg-door-kid" id="mgDoorKid">' + this.KID + '</div></div>' +
        '<i class="mg-door-snow"></i><div class="mg-door-cap" id="mgDoorCap"></div><div class="mg-qbox" id="mgQ"></div>' +
        '<button type="button" class="mg-door-mv l" id="mgDoorL" aria-label="왼쪽 길로 (키 ←)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M25 8 12 20l13 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="mg-door-go" id="mgDoorGo" aria-label="이 문으로 달려가기 (키 ↑ 또는 Space)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 30V10M10 19l10-10 10 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>달려가기</span></button>' +
        '<button type="button" class="mg-door-mv r" id="mgDoorR" aria-label="오른쪽 길로 (키 →)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="m15 8 13 12-13 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
      function bl(e) { var b = e && e.target && e.target.closest && e.target.closest('button'); if (b) b.blur() }
      tap($('mgDoorL'), function (e) { bl(e); self.move(-1) });
      tap($('mgDoorR'), function (e) { bl(e); self.move(1) });
      tap($('mgDoorGo'), function (e) { bl(e); self.dash() });
      this.lane = 1; this.ph = 0; this.ds = []; this.W = 0; this.cnt = 0; this.th = 0; $('mgPlay').dataset.th = 0; $('mgPlay').dataset.g = 'n';
      this.trees = [].slice.call(stage.querySelectorAll('.mg-door-tree')).map(function (el) { return { el: el, ph: +el.dataset.ph, side: +el.dataset.side, off: +el.dataset.off } });
      this.kidX(); this.layout(); this.scene();
    },
    go: function () { this.next() },
    layout: function () {   // 화면 크기에 맞춰 길 그리기(크기가 바뀔 때만)
      var P = $('mgPlay'), W = P.clientWidth, H = P.clientHeight, q = $('mgQ').getBoundingClientRect(), sr = P.getBoundingClientRect();
      var hz = Math.round(Math.min(H * .55, Math.max(H * .27, q.bottom - sr.top + 16, H - Math.max(W * 1.45, 440))));   // 세로로 긴 화면은 길을 짧게
      if (W === this.W && H === this.H && hz === this.hz) return;
      this.W = W; this.H = H; this.hz = hz;
      var f = $('mgDoorF'); f.style.top = hz + 'px';
      var hh = Math.round(Math.min(H * .16, 120, Math.max(40, W * .09))), HF = { n: 1, b: .75, r: 1.5, c: 1.7 };
      [].forEach.call($('mgPlay').querySelectorAll('.mg-door-hz'), function (el) { var h = Math.round(Math.min(hh * HF[el.dataset.g], hz - 70)); el.style.top = (hz - h + 2) + 'px'; el.style.height = h + 'px' }); $('mgDoorCap').style.top = (hz - hh * .55) + 'px';
      var fh = H - hz, ny = fh * .78, lw = Math.min(W * .3, fh * .64, 380), dw = Math.min(lw * (W < 640 ? .9 : .84), ny * .6);
      this.fh = fh; this.ny = ny; this.lw = lw; this.dw = dw; this.cx = W / 2;
      f.style.setProperty('--dw', dw.toFixed(1) + 'px');
      f.style.setProperty('--tw', (lw * .5).toFixed(1) + 'px');
      var kh = Math.min(fh * .28, lw * .62), ft = Math.max(ny + 8, fh - 92); this.kf = ft / ny; $('mgDoorKid').style.height = kh.toFixed(1) + 'px'; $('mgDoorKid').style.top = (ft - kh).toFixed(1) + 'px';
      this.ds.forEach(function (d) { d.el.style.width = dw + 'px'; d.el.style.height = (dw * 1.32) + 'px' });
      var r = $('mgDoorRoad'); r.setAttribute('width', W); r.setAttribute('height', fh); r.setAttribute('viewBox', '0 0 ' + W + ' ' + fh);
      var cx = this.cx, e = fh / ny, half = 1.5 * lw * 1.06;
      var ex = half * e, k = 30, L = function (dx, h) { return 'M' + (cx - h) + ' 0h' + (2 * h) + 'L' + (cx + ex + dx) + ' ' + fh + 'H' + (cx - ex - dx) + 'Z' };
      r.innerHTML = '<defs><linearGradient id="mgDoorRG" x1="0" y1="0" x2="0" y2="1"><stop class="rg1" offset="0" stop-color="#EFE5CF"/><stop class="rg2" offset=".45" stop-color="#E2CFA8"/><stop class="rg3" offset="1" stop-color="#D2B98D"/></linearGradient>' +
        '<linearGradient id="mgDoorCG" x1="0" y1="0" x2="0" y2="1"><stop class="cg1" offset="0" stop-color="#F6EEDC"/><stop class="cg2" offset="1" stop-color="#E6D6B6"/></linearGradient></defs>' +
        '<linearGradient id="mgDoorSG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD6F4"/><stop offset="1" stop-color="#2E98D4"/></linearGradient>' +
        '<linearGradient id="mgDoorVG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9DEF3"/><stop offset="1" stop-color="#4AA8DC"/></linearGradient>' +
        '<g class="mg-door-sc" data-g="b"><path d="M' + cx + ' 0L' + (cx - 1.4 * lw * e * 1.59) + ' ' + fh + 'H' + (cx - 2.75 * lw * e * 1.59 * 1.6) + 'Z" fill="#F1E0B4"/>' +
          '<path d="M' + cx + ' 0L' + (cx - 2.75 * lw * e * 1.59 * 1.6 + 2) + ' ' + fh + 'H0V0Z" fill="url(#mgDoorSG)"/><g id="mgDoorWave" fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity=".8"></g></g>' +
        '<g class="mg-door-sc" data-g="r"><path d="M' + cx + ' 0L' + (cx + 2.35 * lw * e) + ' ' + fh + 'H' + (cx + 4.7 * lw * e) + 'Z" fill="#C7B488"/>' +
          '<path d="M' + cx + ' 0L' + (cx + 2.5 * lw * e) + ' ' + fh + 'H' + (cx + 4.55 * lw * e) + 'Z" fill="url(#mgDoorVG)"/><g id="mgDoorRip" fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity=".75"></g></g>' +
        '<path d="' + L(k + 18, 3) + '" class="rs" fill="rgba(70,120,50,.18)"/>' +   // 길가 풀 그림자
        '<path d="' + L(k, 2.5) + '" fill="url(#mgDoorCG)"/>' +             // 연석
        '<path d="' + L(k * .35, 2) + '" class="ce" fill="#BFA47A"/>' +
        '<path d="' + L(0, 1.4) + '" fill="url(#mgDoorRG)"/>' +
        '<g id="mgDoorDash" fill="#FFFBF0" opacity=".95"></g><g id="mgDoorDots" fill="#C9AE83" opacity=".55"></g>';
      this.kidX();
    },
    at: function (lane, s) { return this.cx + (lane - 1) * this.lw * s },   // 길 가운데 x (s: 0 지평선 → 1 문 지나는 곳)
    kidX: function () { if (!this.lw) return; $('mgDoorKid').style.left = this.at(this.lane, this.kf || 1.1).toFixed(1) + 'px' },
    next: function () {
      this.cnt++; if (this.cnt > 1 && (this.cnt - 1) % 3 === 0) this.theme((this.th + 1) % this.THEMES.length);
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
        el.innerHTML = '<i class="mg-door-sh"></i><i class="mg-door-in"></i><div class="mg-door-p"><i class="mg-door-pn"></i><span class="mg-door-n">' + (lane + 1) + '</span><span class="mg-door-lab ' + szCls(o) + '">' + aH(o) + '</span><i class="mg-door-k"></i></div>';
        box.appendChild(el); tap(el, function () { self.pick(lane) });
        return { el: el, lane: lane, oi: oi };
      });
      this.place();
    },
    THEMES: ['초록 들판', '바닷가', '벚꽃 길', '강가', '단풍 숲길', '도시', '눈 내리는 길', '노을 길', '별밤 도시'],
    TG: 'nbnrncnnc',
    theme: function (n) {   // 문 세 개를 지날 때마다 배경이 바뀜(하늘·땅·나무 색이 천천히 바뀜)
      this.th = n; $('mgPlay').dataset.th = n; $('mgPlay').dataset.g = this.TG[n];
      var c = $('mgDoorCap'); c.textContent = this.THEMES[n]; c.classList.remove('on'); void c.offsetWidth; c.classList.add('on');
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
        var dt = document.getElementById('mgDoorDots'), pd = '', PX = [-1.2, -.85, -.2, .25, .9, 1.25, -.6, .6];   // 길 위 작은 돌(다가옴)
        var g2 = $('mgPlay').dataset.g, wv = document.getElementById(g2 === 'b' ? 'mgDoorWave' : g2 === 'r' ? 'mgDoorRip' : ''), wh = '';
        if (wv) { var e2 = this.fh / ny;
          for (var w = 0; w < 9; w++) { var uw = ((w * .41) % 1 + this.ph * .6) % 1, aw = Math.pow(uw, 2) * e2 * 1.05, yy = aw * ny, sw = (1.4 * aw + .3).toFixed(2);
            if (g2 === 'b') { var x0 = self.cx - (3.2 + (w % 3) * 1.3) * lw * aw * 1.6, ww = lw * aw * (.9 + (w % 2) * .5); wh += '<path d="M' + (x0 - ww).toFixed(1) + ' ' + yy.toFixed(1) + 'q' + (ww / 2).toFixed(1) + ' ' + (-4 * aw - 1).toFixed(1) + ' ' + ww.toFixed(1) + ' 0" stroke-width="' + sw + '"/>' }
            else { var x1 = self.cx + (2.9 + (w % 3) * .5) * lw * aw, w1 = lw * aw * .35; wh += '<path d="M' + x1.toFixed(1) + ' ' + yy.toFixed(1) + 'h' + w1.toFixed(1) + '" stroke-width="' + sw + '"/>' } }
          wv.innerHTML = wh }
        if (dt) { for (var j = 0; j < 8; j++) { var uu = ((j * .37) % 1 + this.ph) % 1, aa = Math.pow(uu, 2) * 1.3; pd += '<ellipse cx="' + (self.cx + PX[j] * lw * aa).toFixed(1) + '" cy="' + (aa * ny).toFixed(1) + '" rx="' + (4 * aa + .3).toFixed(1) + '" ry="' + (1.8 * aa + .2).toFixed(1) + '"/>' } dt.innerHTML = pd }
      }
      this.trees.forEach(function (t) {
        var u = (t.ph + self.ph) % 1, s = Math.pow(u, 2) * 1.35 + .02;
        t.el.style.transform = 'translate(' + (self.cx + t.side * lw * (1.5 * 1.06 + t.off) * s).toFixed(1) + 'px,' + (s * ny).toFixed(1) + 'px) translate(-50%,-100%) scale(' + s.toFixed(3) + ')';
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
    TREE: '<svg viewBox="0 0 60 92" aria-hidden="true"><ellipse cx="30" cy="89" rx="17" ry="3" fill="rgba(40,80,30,.22)"/><path d="M27 54h6l1.5 34h-9Z" fill="#8B5E3C"/><path d="M27 54h2.5l-.5 34h-3Z" fill="#A9774F"/>' +
      '<circle cx="30" cy="42" r="23" class="f1" fill="#3C9549"/><circle cx="19" cy="36" r="15" class="f2" fill="#4FAA59"/><circle cx="41" cy="33" r="14" class="f2" fill="#48A353"/><circle cx="30" cy="22" r="15" class="f3" fill="#5EBC66"/><circle cx="24" cy="17" r="7" class="f4" fill="#7FD07F" opacity=".8"/>' +
      '<circle cx="17" cy="45" r="2.6" class="fr" fill="#F0605A"/><circle cx="41" cy="44" r="2.6" class="fr" fill="#F0605A"/><circle cx="33" cy="31" r="2.6" class="fr" fill="#F0605A"/><circle cx="22" cy="26" r="2.2" class="fr" fill="#F0605A"/></svg>',
    PINE: '<svg viewBox="0 0 50 100" aria-hidden="true"><ellipse cx="25" cy="97" rx="15" ry="3" fill="rgba(40,80,30,.22)"/><rect x="22" y="80" width="6" height="17" rx="2" fill="#7A5232"/>' +
      '<path d="M25 3 9 34h8L4 58h10L2 82h46L36 58h10L33 34h8Z" class="p1" fill="#2E8446"/><path d="M25 3 9 34h8L4 58h10L2 82h23Z" class="p2" fill="#3D9E57"/><path d="M25 3 16 21h6Z" class="p3" fill="#5BBB6E"/></svg>',
    BUSH: '<svg viewBox="0 0 64 38" aria-hidden="true"><ellipse cx="32" cy="35" rx="29" ry="3" fill="rgba(40,80,30,.2)"/><circle cx="17" cy="24" r="12" class="b1" fill="#469F51"/><circle cx="33" cy="19" r="15" class="b2" fill="#56B05E"/><circle cx="48" cy="25" r="11" class="b1" fill="#4AA555"/><circle cx="28" cy="13" r="6" class="b3" fill="#74C978" opacity=".8"/>' +
      '<g fill="#FF8FB1"><circle cx="15" cy="20" r="2.6"/><circle cx="38" cy="14" r="2.6"/><circle cx="49" cy="23" r="2.4"/></g><g fill="#FFE16B"><circle cx="15" cy="20" r="1"/><circle cx="38" cy="14" r="1"/><circle cx="49" cy="23" r="1"/><circle cx="27" cy="27" r="2"/></g></svg>',
    FLOW: '<svg viewBox="0 0 44 30" aria-hidden="true"><path d="M8 29q1-9 2-14M20 29q0-11-1-18M32 29q-1-8 1-13" stroke="#3F9A4C" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 27q4-5 6-3M26 27q-4-4-6-2" stroke="#4FAF5A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<g fill="#FF7A9C"><circle cx="10" cy="11" r="3"/><circle cx="7" cy="14" r="3"/><circle cx="13" cy="14" r="3"/><circle cx="10" cy="17" r="3"/></g><circle cx="10" cy="14" r="2" fill="#FFE16B"/>' +
      '<g fill="#FFFFFF"><circle cx="19" cy="5" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="22" cy="8" r="3"/><circle cx="19" cy="11" r="3"/></g><circle cx="19" cy="8" r="2" fill="#FFC23D"/>' +
      '<g fill="#B48CFF"><circle cx="33" cy="12" r="3"/><circle cx="30" cy="15" r="3"/><circle cx="36" cy="15" r="3"/><circle cx="33" cy="18" r="3"/></g><circle cx="33" cy="15" r="2" fill="#FFE16B"/></svg>',
    HILLS: '<path d="M0 70Q90 18 200 52T420 40T640 50T850 30T1000 46V120H0Z" class="h1" fill="#B9DFC0"/><path d="M0 70Q90 18 200 52T420 40T640 50T850 30T1000 46" fill="none" class="h1s" stroke="#D3ECD5" stroke-width="3"/>' +
      '<path d="M0 92Q120 54 260 84T520 74T770 86T1000 70V120H0Z" class="h2" fill="#9CD38E"/>' +
      '<g class="h2t" fill="#6FB46C"><circle cx="300" cy="80" r="7"/><circle cx="312" cy="82" r="5"/><circle cx="610" cy="78" r="6"/><circle cx="900" cy="74" r="7"/><circle cx="890" cy="77" r="5"/><circle cx="120" cy="76" r="5"/></g>' +
      '<path d="M0 106Q160 88 330 102T660 98T1000 96V120H0Z" class="h3" fill="#B4E096"/>',
    PALM: '<svg viewBox="0 0 70 110" aria-hidden="true"><ellipse cx="34" cy="107" rx="18" ry="3" fill="rgba(90,70,20,.22)"/><path d="M33 104q-2-40 6-66" stroke="#A9773F" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M31 92h5M31 80h5M32 68h5M33 56h5" stroke="#8A5E2E" stroke-width="2"/>' +
      '<path d="M39 38Q22 22 4 34Q22 26 39 38ZM39 38Q30 14 12 12Q30 18 39 38ZM39 38Q48 14 64 16Q48 20 39 38ZM39 38Q58 28 68 44Q56 32 39 38ZM39 38Q40 20 38 6Q44 22 39 38Z" class="pm" fill="#3FA552" stroke="#2F8A44" stroke-width="2" stroke-linejoin="round"/><circle cx="36" cy="41" r="3.5" fill="#7A5230"/><circle cx="42" cy="42" r="3.5" fill="#6A4628"/></svg>',
    UMB: '<svg viewBox="0 0 70 70" aria-hidden="true"><ellipse cx="35" cy="66" rx="24" ry="3.5" fill="rgba(90,70,20,.2)"/><path d="M35 30v36" stroke="#8A8F99" stroke-width="3"/><path d="M6 30Q35 0 64 30Z" fill="#FF6B6B"/><path d="M6 30Q20 8 35 5Q27 15 25 30ZM45 30Q43 15 35 5Q52 8 64 30Z" fill="#FFFFFF"/><path d="M6 30q5 3 10 0 4.5 3 9.5 0 5 3 10 0 5 3 10 0 4.5 3 9.5 0 4.5 3 9 0" fill="none" stroke="#E35050" stroke-width="2"/><rect x="18" y="56" width="34" height="7" rx="3" fill="#5BC0EB"/></svg>',
    REED: '<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M8 60q2-24 0-40M18 60q-1-30 2-48M28 60q1-22-2-36M34 60q0-16 3-26" stroke="#5E9A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M4 60q6-12 12-18M24 60q6-10 14-14" stroke="#79B25E" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="5.5" y="18" width="5" height="12" rx="2.5" fill="#8A5A34"/><rect x="17.5" y="9" width="5" height="13" rx="2.5" fill="#7A4E2C"/><rect x="23.5" y="22" width="5" height="11" rx="2.5" fill="#8A5A34"/></svg>',
    LAMP: '<svg viewBox="0 0 40 110" aria-hidden="true"><ellipse cx="20" cy="107" rx="10" ry="2.5" fill="rgba(0,0,0,.2)"/><circle class="lg" cx="20" cy="14" r="16" fill="#FFE27A" opacity="0"/><rect x="17.5" y="20" width="5" height="86" rx="2" fill="#4A5568"/><rect x="13" y="100" width="14" height="6" rx="2" fill="#3A4454"/><path d="M11 20h18l-3-12H14Z" fill="#3A4454"/><rect class="lt" x="14" y="12" width="12" height="8" rx="2" fill="#FFF6D2"/></svg>',
    BLDG: '<svg viewBox="0 0 70 110" aria-hidden="true"><ellipse cx="35" cy="107" rx="34" ry="3" fill="rgba(0,0,0,.18)"/><rect class="bd1" x="4" y="18" width="62" height="89" rx="3" fill="#F2B880"/><rect class="bd2" x="2" y="12" width="66" height="9" rx="2" fill="#D9925A"/>' +
      '<g class="win" fill="#EAF5FF"><rect x="12" y="28" width="12" height="12" rx="2"/><rect x="29" y="28" width="12" height="12" rx="2"/><rect x="46" y="28" width="12" height="12" rx="2"/><rect x="12" y="48" width="12" height="12" rx="2"/><rect x="29" y="48" width="12" height="12" rx="2"/><rect x="46" y="48" width="12" height="12" rx="2"/><rect x="12" y="68" width="12" height="12" rx="2"/><rect x="46" y="68" width="12" height="12" rx="2"/></g>' +
      '<rect x="28" y="84" width="14" height="23" rx="2" fill="#8A5A34"/><path d="M24 84h22" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/></svg>',
    BLDG2: '<svg viewBox="0 0 60 130" aria-hidden="true"><ellipse cx="30" cy="127" rx="30" ry="3" fill="rgba(0,0,0,.18)"/><rect class="bd3" x="4" y="10" width="52" height="117" rx="3" fill="#8DB3D9"/><rect class="bd4" x="4" y="10" width="14" height="117" fill="#7AA1C9"/>' +
      '<g class="win" fill="#EAF5FF"><rect x="22" y="20" width="10" height="9" rx="1.5"/><rect x="38" y="20" width="10" height="9" rx="1.5"/><rect x="22" y="38" width="10" height="9" rx="1.5"/><rect x="38" y="38" width="10" height="9" rx="1.5"/><rect x="22" y="56" width="10" height="9" rx="1.5"/><rect x="38" y="56" width="10" height="9" rx="1.5"/><rect x="22" y="74" width="10" height="9" rx="1.5"/><rect x="38" y="74" width="10" height="9" rx="1.5"/><rect x="22" y="92" width="10" height="9" rx="1.5"/><rect x="38" y="92" width="10" height="9" rx="1.5"/></g>' +
      '<rect x="24" y="110" width="20" height="17" rx="2" fill="#3E5A7A"/></svg>',
    HZ_B: '<path d="M0 96H1000V120H0Z" fill="#5BB8E6"/><path d="M0 96H1000" stroke="#BFE7F8" stroke-width="2"/><path d="M560 96Q640 52 720 70T860 56T1000 64V96Z" class="h2" fill="#9CD38E"/><path d="M600 96q50-22 110-14" fill="none" stroke="#B9E3AC" stroke-width="3"/>' +
      '<path d="M200 90l14-10 10 10ZM212 80v-14l12 12Z" fill="#FFFFFF"/><path d="M196 90h32l-4 5h-24Z" fill="#E86A4A"/><path d="M60 100h40M300 104h60M430 99h30" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".7"/>',
    HZ_R: '<path d="M0 100L120 40L200 74L320 18L430 70L520 36L640 80L760 26L880 66L1000 44V120H0Z" class="mt1" fill="#A9C7D9"/><path d="M320 18l-24 24h14l10-8 12 10h14ZM760 26l-22 22h12l10-8 12 10h12Z" fill="#FFFFFF" opacity=".85"/>' +
      '<path d="M0 104Q150 70 300 96T600 90T1000 92V120H0Z" class="h2" fill="#9CD38E"/><path d="M0 112Q200 98 420 108T1000 104V120H0Z" class="h3" fill="#B4E096"/>',
    HZ_C: '<g class="k1" fill="#B7C3D3"><rect x="20" y="40" width="70" height="80"/><rect x="180" y="20" width="60" height="100"/><rect x="330" y="50" width="80" height="70"/><rect x="520" y="10" width="54" height="110"/><rect x="700" y="34" width="72" height="86"/><rect x="880" y="24" width="60" height="96"/></g>' +
      '<g class="k2" fill="#9FB0C4"><rect x="90" y="60" width="90" height="60"/><rect x="240" y="44" width="60" height="76"/><rect x="420" y="30" width="70" height="90"/><rect x="600" y="56" width="90" height="64"/><rect x="780" y="50" width="80" height="70"/><rect x="940" y="60" width="60" height="60"/><rect x="0" y="70" width="30" height="50"/></g>' +
      '<g class="win" fill="#E8F1FA"><rect x="190" y="30" width="8" height="8"/><rect x="210" y="30" width="8" height="8"/><rect x="190" y="50" width="8" height="8"/><rect x="226" y="70" width="8" height="8"/><rect x="530" y="22" width="7" height="8"/><rect x="550" y="40" width="7" height="8"/><rect x="530" y="60" width="7" height="8"/><rect x="890" y="36" width="8" height="8"/><rect x="910" y="56" width="8" height="8"/><rect x="430" y="44" width="8" height="8"/><rect x="452" y="64" width="8" height="8"/><rect x="712" y="48" width="8" height="8"/><rect x="740" y="70" width="8" height="8"/><rect x="34" y="54" width="8" height="8"/><rect x="60" y="76" width="8" height="8"/></g>' +
      '<rect x="545" y="0" width="4" height="12" class="k2" fill="#9FB0C4"/>',
    BIRDS: '<svg class="mg-door-birds" viewBox="0 0 120 40" aria-hidden="true"><path d="M10 20q6-7 12 0q6-7 12 0M52 10q5-6 10 0q5-6 10 0M86 26q4-5 8 0q4-5 8 0" fill="none" stroke="#5A6B85" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    KID: '<svg viewBox="0 0 60 100" aria-hidden="true"><ellipse cx="30" cy="96" rx="18" ry="3.6" fill="rgba(0,0,0,.2)"/>' +
      '<g class="mg-door-lg a"><path d="M24 62 21.5 88" stroke="#34436A" stroke-width="10" stroke-linecap="round"/><path d="M22 62v10" stroke="#46598A" stroke-width="3" stroke-linecap="round"/><path d="M13.5 93q0-7 8-7t8 7Z" fill="#E9524A"/><rect x="13" y="92" width="17" height="3.4" rx="1.7" fill="#F5F0E8"/></g>' +
      '<g class="mg-door-lg b"><path d="M36 62l2.5 26" stroke="#34436A" stroke-width="10" stroke-linecap="round"/><path d="M38 62v10" stroke="#46598A" stroke-width="3" stroke-linecap="round"/><path d="M30.5 93q0-7 8-7t8 7Z" fill="#E9524A"/><rect x="30" y="92" width="17" height="3.4" rx="1.7" fill="#F5F0E8"/></g>' +
      '<g class="mg-door-arm a"><path d="M15 38 9 55" stroke="#E9524A" stroke-width="8.5" stroke-linecap="round"/><circle cx="8.5" cy="57.5" r="4.2" fill="#FFD3AE"/></g>' +
      '<g class="mg-door-arm b"><path d="M45 38l6 17" stroke="#E9524A" stroke-width="8.5" stroke-linecap="round"/><circle cx="51.5" cy="57.5" r="4.2" fill="#FFD3AE"/></g>' +
      '<path d="M13 35q17-9 34 0l3 30H10Z" fill="#E9524A"/><path d="M11.5 55h37M11 61h38" stroke="#FFFFFF" stroke-width="3" opacity=".5"/>' +
      '<path d="M20 36q-2-6 3-8M40 36q2-6-3-8" stroke="#C47A12" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<rect x="16.5" y="35" width="27" height="25" rx="7.5" fill="#FFB238"/><path d="M16.5 42.5a7.5 7.5 0 0 1 7.5-7.5h12a7.5 7.5 0 0 1 7.5 7.5Z" fill="#FFC85C"/><rect x="21" y="47" width="18" height="10" rx="3.5" fill="#F29C1F"/><path d="M26.5 51.5h7" stroke="#FFF3D6" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="38.5" r="1.6" fill="#FFF3D6"/>' +
      '<rect x="25" y="26" width="10" height="7" rx="2" fill="#F2BF97"/><circle cx="16.5" cy="21" r="4" fill="#FFD3AE"/><circle cx="43.5" cy="21" r="4" fill="#FFD3AE"/>' +
      '<circle cx="30" cy="18" r="14.5" fill="#3B2A20"/><path d="M19 13q9-8 21-2" stroke="#6E5240" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M27 4.5q3 2.5 1 6" stroke="#3B2A20" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
  };
