/* 화면 스팟의 알맹이(2026-12-31 선생님 요청) — 스팟 하나 + 조절 줄.
   이 함수는 글자 그대로 즐겨찾기 단추(북마클릿)에도 들어가 다른 누리집에서 돌아가므로:
   밖의 것을 쓰지 말 것 · innerHTML/<style>을 쓰지 말 것(누리집의 보안 규칙에 막힘) · 줄 끝 주석(//)을 쓰지 말 것.
   o = {s: 값, host: 스팟이 놓일 칸(없으면 쪽 전체), hold: 눌러서 멈추기·휠로 크기, bar: 아래 조절 줄, extra: [[글, 함수]…], save, close,
   win: 다른 창에 그릴 때 그 창, k: 크기 배율, moved: 움직였을 때, hd: 멈춤을 창끼리 함께 쓰는 것} */
function HJSpot(o) {
  var W = o.win || window, D = W.document, S = o.s, host = o.host || null, subs = [], hd = o.hd || { v: false }, P = { x: 0, y: 0 }, up = false;
  var COL = [['노랑', '#FFE03A'], ['주황', '#FF9F2E'], ['분홍', '#FF6FA5'], ['초록', '#5FDC6B'], ['하늘', '#4FC3FF'], ['보라', '#B08CFF'], ['흰색', '#FFFFFF']];
  function el(t, css, kids) { var e = D.createElement(t); if (css) for (var k in css) e.style.setProperty(k, css[k], 'important'); (kids || []).forEach(function (c) { e.appendChild(typeof c === 'string' ? D.createTextNode(c) : c); }); return e; }
  function rgba(c, a) { var n = parseInt(c.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function box() { return host ? { w: host.clientWidth, h: host.clientHeight } : { w: W.innerWidth, h: W.innerHeight }; }

  var dot = el('div', { position: 'absolute', left: '0', top: '0', 'border-radius': '50%', 'will-change': 'transform' });
  var lay = el('div', { all: 'initial', position: host ? 'absolute' : 'fixed', inset: '0', overflow: 'hidden', 'pointer-events': 'none', 'z-index': host ? '3' : '2147483646', display: 'block' }, [dot]);
  lay.setAttribute('aria-hidden', 'true');
  function rad() { return S.r * (o.k ? o.k() : 1); }
  function draw() {
    var r = rad(), dark = S.m === 'dark', c = S.c[S.m], a = S.a[S.m] / 100, st = dot.style;
    st.setProperty('width', r * 2 + 'px', 'important'); st.setProperty('height', r * 2 + 'px', 'important');
    st.setProperty('background', dark ? (c ? rgba(c, .28) : 'transparent') : rgba(c, a), 'important');
    st.setProperty('box-shadow', dark ? '0 0 0 9999px rgba(0,0,0,' + a + ')' : '0 0 0 1.5px rgba(0,0,0,.14)', 'important');
    move();
  }
  function move() { dot.style.setProperty('transform', 'translate(' + (P.x - rad()) + 'px,' + (P.y - rad()) + 'px)', 'important'); }
  function sync() { draw(); subs.forEach(function (f) { f(); }); }
  function set() { sync(); if (o.save) o.save(S); }
  function size(d) { S.r = Math.max(30, Math.min(500, Math.round(S.r + d))); set(); }

  /* 조절하는 칸 : 쪽의 왼쪽(col)과 아래 줄(row)이 같은 것을 씀. 바깥 CSS가 닿지 않게 그림자 안에 */
  var CSS = ':host{all:initial;display:block;font-family:"Pretendard Variable",Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;--k:var(--ink,#16202E);--l:#CDD5E0;--p:var(--paper,#fff);--p2:var(--p);--n:#1A2E50;--on:#fff;color:var(--k);word-break:keep-all}' +
    '@media(prefers-color-scheme:dark){:host{--n:#8DB4FF;--on:#0F1C33;--l:#4A566B}}' +
    ':host([data-d]){--k:#fff;--l:rgba(255,255,255,.3);--p:transparent;--n:#fff;--on:#0F1C33}' +
    '*{box-sizing:border-box}button,input{font:inherit;color:inherit}button{cursor:pointer}' +
    ':focus-visible{outline:3px solid #5B9BFF;outline-offset:2px}' +
    '.g{display:flex;flex-direction:column;gap:20px}.f{display:block;font-size:15px;font-weight:700}.f>i{font-style:normal;display:flex;justify-content:space-between;margin-bottom:8px}.f output{font-weight:500;opacity:.75}' +
    '.m{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--l);border-radius:8px;overflow:hidden;background:var(--p)}.m button{border:0;background:none;padding:13px 8px;font-size:16px;font-weight:600;white-space:nowrap}.m button[aria-pressed=true]{background:var(--n);color:var(--on)}' +
    '.c{display:flex;flex-wrap:wrap;gap:8px}.c button,.c label{width:36px;height:36px;border-radius:50%;border:1px solid rgba(60,75,95,.35);background:var(--v);padding:0;position:relative;flex:none;cursor:pointer}' +
    '.c [aria-pressed=true]{box-shadow:0 0 0 3px var(--p2,#fff),0 0 0 5.5px var(--n)}:host([data-d]) .c [aria-pressed=true]{box-shadow:0 0 0 2.5px #0F1520,0 0 0 5px #fff}' +
    '.g .c{display:grid;grid-template-columns:repeat(9,minmax(0,38px));gap:7px}.g .c button,.g .c label{width:100%;height:auto;aspect-ratio:1}' +
    '.c .no{background:linear-gradient(45deg,transparent 47%,#D9382E 47% 53%,transparent 53%) #fff}.c label{background:conic-gradient(#f55,#fd4,#5d6,#4cf,#86f,#f6a,#f55)}.c input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}' +
    'input[type=range]{width:100%;height:28px;margin:0;accent-color:var(--n);cursor:pointer;display:block}:host([data-d]) input[type=range]{accent-color:#8DB4FF}' +
    ':host([data-d]){position:fixed;z-index:2147483647;left:50%;bottom:14px;transform:translateX(-50%);max-width:calc(100vw - 16px);width:max-content;transition:opacity .2s}:host([data-up]){bottom:auto;top:14px}' +
    '.b{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 18px;background:#0F1520;border-radius:12px;padding:9px 14px;box-shadow:0 8px 30px rgba(0,0,0,.35)}.b .m button{padding:9px 13px;font-size:15px}.b .c button,.b .c label{width:28px;height:28px}' +
    '.b .f{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;white-space:nowrap}.b .f>i{margin:0}.b output{display:none}.b input[type=range]{width:110px}.e{display:flex;gap:2px}.e button{border:0;background:none;border-radius:8px;padding:9px 11px;font-size:15px;font-weight:600;white-space:nowrap}.e button:hover{background:rgba(255,255,255,.12)}.e .x{background:#fff;color:#0F1C33}.e .x:hover{background:#E3EAF5}' +
    '@media print{:host{display:none}}';
  function panel(row) {
    var h = D.createElement('div'), R = h.attachShadow({ mode: 'open' });
    try { var sh = new W.CSSStyleSheet(); sh.replaceSync(CSS); R.adoptedStyleSheets = [sh]; } catch (e) { var t = D.createElement('style'); t.textContent = CSS; R.appendChild(t); }
    function b(t, fn, c) { var e = el('button', null, [t]); e.type = 'button'; if (c) e.className = c; e.onclick = fn; return e; }
    function range(name, min, max, get, put, txt) {
      var i = D.createElement('input'), n = el('span'), v = el('output'), f = el('label', null, [el('i', null, [n, v]), i]); f.className = 'f';
      i.type = 'range'; i.min = min; i.max = max; i.oninput = function () { put(+i.value); set(); };
      subs.push(function () { n.textContent = typeof name === 'string' ? name : name(); i.value = get(); v.textContent = txt(); }); return f;
    }
    var ms = [['light', '밝은 동그라미'], ['dark', '둘레 어둡게']].map(function (m) { var e = b(m[1], function () { S.m = m[0]; set(); }); subs.push(function () { e.setAttribute('aria-pressed', S.m === m[0]); }); return e; });
    var m = el('div', null, ms); m.className = 'm'; m.setAttribute('role', 'group'); m.setAttribute('aria-label', '스팟 모양');
    var none = b('', function () { S.c.dark = ''; set(); }, 'no'); none.title = '색 없음'; none.setAttribute('aria-label', '색 없음');
    subs.push(function () { none.hidden = S.m !== 'dark'; none.style.display = none.hidden ? 'none' : ''; none.setAttribute('aria-pressed', S.c.dark === ''); });
    var cs = COL.map(function (c) { var e = b('', function () { S.c[S.m] = c[1]; set(); }); e.style.setProperty('--v', c[1]); e.title = c[0]; e.setAttribute('aria-label', c[0]); subs.push(function () { e.setAttribute('aria-pressed', S.c[S.m] === c[1]); }); return e; });
    var pk = D.createElement('input'), pl = el('label', null, [pk]); pk.type = 'color'; pl.title = '다른 색 고르기'; pk.setAttribute('aria-label', '다른 색 고르기');
    pk.oninput = function () { S.c[S.m] = pk.value.toUpperCase(); set(); };
    subs.push(function () { var v = S.c[S.m]; if (v) pk.value = v; pl.setAttribute('aria-pressed', !!v && !COL.some(function (c) { return c[1] === v; })); });
    var c = el('div', null, [none].concat(cs, [pl])); c.className = 'c'; c.setAttribute('role', 'group'); c.setAttribute('aria-label', '스팟 색');
    var z = range('크기', 30, 500, function () { return S.r; }, function (v) { S.r = v; }, function () { return '지름 ' + S.r * 2; });
    var a = range(function () { return S.m === 'dark' ? '어두운 정도' : '진하기'; }, 10, 95, function () { return S.a[S.m]; }, function (v) { S.a[S.m] = v; }, function () { return S.a[S.m] + '%'; });
    var g;
    if (row) {
      var e = el('div', null, (o.extra || []).map(function (x) { return b(x[0], x[1]); }).concat([b('줄 옮기기', function () { up = !up; h.toggleAttribute('data-up', up); }), b('끝내기 (Esc)', function () { end(); }, 'x')])); e.className = 'e';
      g = el('div', null, [m, c, z, a, e]); g.className = 'b'; h.setAttribute('data-d', '');
    } else {
      var cf = el('div', null, [el('i', null, ['색']), c]); cf.className = 'f';
      g = el('div', null, [m, cf, z, a]); g.className = 'g';
    }
    R.appendChild(g); subs.forEach(function (f) { f(); }); return h;
  }

  var bar = o.bar ? panel(true) : null;
  function place() { var f = !host && D.fullscreenElement; f = f && f.tagName !== 'VIDEO' && f.tagName !== 'IFRAME' ? f : null; var p = host || f || D.documentElement; if (lay.parentNode !== p) p.appendChild(lay); if (bar && bar.parentNode !== p) p.appendChild(bar); }
  function at(e) { var b = host ? host.getBoundingClientRect() : { left: 0, top: 0 }; P.x = e.clientX - b.left; P.y = e.clientY - b.top; move(); if (o.moved) o.moved(P.x, P.y); }
  function onBar(e) { return bar && e.composedPath && e.composedPath().indexOf(bar) >= 0; }
  function mv(e) {
    if (bar) { var r = bar.getBoundingClientRect(), n = e.clientY > r.top - 70 && e.clientY < r.bottom + 70; bar.style.opacity = n ? '1' : '.3'; }
    if (!hd.v && !onBar(e)) at(e);
  }
  function dn(e) { if (onBar(e)) return; if (e.pointerType !== 'mouse') { at(e); return; } if (!e.button && (typeof o.hold === 'function' ? o.hold() : o.hold)) { hd.v = !hd.v; at(e); } }
  function wh(e) { if (onBar(e)) return; e.preventDefault(); size(e.deltaY < 0 ? 12 : -12); }
  function ky(e) {
    var t = e.composedPath ? e.composedPath()[0] : e.target;
    if (e.key === 'Escape') { end(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || t && (t.isContentEditable || /^(TEXTAREA|SELECT)$/.test(t.tagName) || t.tagName === 'INPUT' && t.type !== 'range')) return;
    if (e.code === 'BracketLeft') size(-12); else if (e.code === 'BracketRight') size(12);
  }
  function end() { if (o.bar) { off(); if (o.close) o.close(); } }
  var T = host || W;
  function off() { T.removeEventListener('pointermove', mv, true); T.removeEventListener('pointerdown', dn, true); if (o.bar) { W.removeEventListener('keydown', ky, true); T.removeEventListener('wheel', wh, true); } D.removeEventListener('fullscreenchange', place); lay.remove(); if (bar) bar.remove(); }
  T.addEventListener('pointermove', mv, true); T.addEventListener('pointerdown', dn, true);
  if (o.bar) { W.addEventListener('keydown', ky, true); if (o.hold) T.addEventListener('wheel', wh, { passive: false, capture: true }); }
  D.addEventListener('fullscreenchange', place);
  place(); var q = box(); P.x = o.at ? o.at[0] * q.w : q.w / 2; P.y = o.at ? o.at[1] * q.h : q.h / 2; draw();
  return { off: off, panel: panel, state: S, sync: sync, size: size, to: function (x, y) { P.x = x; P.y = y; move(); } };
}
