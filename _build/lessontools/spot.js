/* 교실 도구 · 화면 스팟(2026-12-31 선생님 요청): 스팟을 비출 것 — 그림·PDF, 연결한 수업 화면, 다른 누리집(즐겨찾기 단추). 연 자료는 이 기기 안에서만. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, KEY = 'hj-spot-v1';
  var CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var S = { m: 'light', c: { light: '#FFE03A', dark: '' }, a: { light: 45, dark: 72 }, r: 110 };
  try {
    var o = JSON.parse(localStorage.getItem(KEY) || '{}'), hex = /^#[0-9A-F]{6}$/i, n = function (v, a, b) { return typeof v === 'number' && v >= a && v <= b; };
    if (o.m === 'dark') S.m = 'dark'; if (n(o.r, 30, 500)) S.r = o.r;
    ['light', 'dark'].forEach(function (k) { if (o.c && (hex.test(o.c[k]) || k === 'dark' && o.c[k] === '')) S.c[k] = o.c[k]; if (o.a && n(o.a[k], 10, 95)) S.a[k] = o.a[k]; });
  } catch (e) {}
  function msg(t, c) { var m = $('#spMsg'); m.textContent = t || ''; m.className = 'lt-msg' + (c ? ' ' + c : ''); }

  var stage = $('#spStage'), view = $('#spView'), full = false, sp = null, ctl = null;
  var outs = [], uv = null, HD = { v: false }, FIT = 'width:100%;height:100%;object-fit:contain;display:block';   /* outs: 다른 모니터에 띄운 창들, uv: 자료 안에서 스팟의 자리(0~1) */
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} mark(); all(); }

  /* ---------- 즐겨찾기 단추: 지금 고른 색·크기를 담음, 한 번 더 누르면 꺼짐 ---------- */
  function boot(f, s) { if (window.__hjspot) { window.__hjspot.off(); window.__hjspot = null; return; } window.__hjspot = f({ s: s, bar: true, close: function () { window.__hjspot = null; } }); }
  function mark() { $('#spMark').setAttribute('href', 'javascript:' + encodeURIComponent('(' + boot + ')(' + HJSpot + ',' + JSON.stringify(S) + ');void 0')); }

  function run() {
    if (sp) sp.off();
    var ex = pages.length > 1 ? [['◀ 앞쪽', function () { go(-1); }], ['뒤쪽 ▶', function () { go(1); }]] : [];
    if (full && document.fullscreenEnabled) ex.push(['전체 화면', function () { document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen().catch(function () {}); }]);
    sp = HJSpot({ s: S, host: stage, hold: true, bar: full, extra: ex, save: save, hd: HD, moved: function (x, y) { from(null, x, y); }, close: closeFull, at: [.44, .45] });
    if (!full) { var p = sp.panel(false); if (ctl) ctl.replaceWith(p); else $('#spCtl').appendChild(p); ctl = p; }
    follow(null);
  }
  function openFull() {
    if (full) return; full = true; stage.classList.add('full'); document.documentElement.style.overflow = 'hidden'; run(); show();
    if (stage.requestFullscreen) stage.requestFullscreen().catch(function () {});
  }
  function closeFull() {
    if (!full) return; full = false; stage.classList.remove('full'); document.documentElement.style.overflow = '';
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    run(); show();
  }
  var was = false;
  document.addEventListener('fullscreenchange', function () { var on = !!document.fullscreenElement; if (was && !on) closeFull(); was = on; show(); });
  $('#spFull').onclick = openFull;
  document.querySelectorAll('.sg-sw button').forEach(function (b) { b.onclick = function () { $('#sgPic').src = 'media/spot-app' + b.dataset.p + '.webp'; $('#sgPic').alt = b.dataset.p === '1' ? '수업 화면에서 소화기만 밝게 남기고 둘레를 어둡게 한 모습' : '수업 화면의 소화기에 노란 동그라미를 비춘 모습'; document.querySelectorAll('.sg-sw button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }; });

  /* ---------- 비출 것 ---------- */
  var pages = [], cur = 0, stream = null;   /* 그림이면 {u: 주소}, PDF면 {d: 문서, n: 쪽} */
  function live() { $('#spUse').hidden = false; $('#spIntro').hidden = true; window.scrollTo(0, 0); }   /* 비출 것이 생기면 프로그램 소개 자리에 화면이 나옴 */
  function put(e, v) { (v || view).replaceChildren(e); all(); }
  function show() { paint(view, window); outs.forEach(function (t) { paint(t.view, t.win); }); }
  /* 같은 것을 어느 창에나 그림 : 이 쪽의 칸, 다른 모니터에 띄운 창 */
  function paint(view, win) {
    var doc = win.document;
    if (stream) {
      var v = doc.createElement('video'); v.muted = true; v.playsInline = true; v.autoplay = true; v.srcObject = stream; v.style.cssText = FIT; v.onloadedmetadata = v.onresize = all;
      put(v, view); v.play().catch(function () {}); return;
    }
    if (!pages.length) return;
    var p = pages[cur], me = view.__t = (view.__t || 0) + 1; $('#spNo').textContent = pages.length > 1 ? cur + 1 + ' / ' + pages.length + '쪽' : '';
    if (p.u) { var i = doc.createElement('img'); i.style.cssText = FIT; i.onload = all; i.alt = p.a || '연 그림'; i.src = new URL(p.u, location.href).href; put(i, view); return; }
    p.d.getPage(p.n).then(function (g) {
      var v = g.getViewport({ scale: 1 }), k = Math.min(view.clientWidth / v.width, view.clientHeight / v.height), q = g.getViewport({ scale: k * Math.min(2, Math.max(1.25, win.devicePixelRatio || 1)) });
      var c = document.createElement('canvas'); c.width = q.width; c.height = q.height; c.style.width = v.width * k + 'px'; c.style.height = v.height * k + 'px';
      return g.render({ canvasContext: c.getContext('2d'), viewport: q }).promise.then(function () { if (me !== view.__t) return; if (doc === document) { put(c, view); return; }
        var x = doc.createElement('canvas'); x.width = c.width; x.height = c.height; x.style.cssText = c.style.cssText; x.getContext('2d').drawImage(c, 0, 0); put(x, view); });   /* PDF 글꼴은 이 쪽에만 있어서 여기서 그려 옮김 */
    }).catch(function () { if (me === view.__t) msg('이 쪽을 그리지 못했어요.', 'bad'); });
  }
  function go(d) { var n = Math.max(0, Math.min(pages.length - 1, cur + d)); if (n !== cur) { cur = n; show(); } }
  function use(list) { stop(); pages.forEach(function (p) { if (p.b) URL.revokeObjectURL(p.u); }); pages = list; cur = 0; msg(''); live(); if (full || outs.length) { run(); show(); } else openFull(); }
  var lib = null;
  function pdf() {
    return lib || (lib = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = CDN + 'pdf.min.js';
      s.onload = function () { pdfjsLib.GlobalWorkerOptions.workerSrc = CDN + 'pdf.worker.min.js'; ok(); };
      s.onerror = function () { lib = null; no(new Error('PDF를 여는 도구를 받지 못했어요. 인터넷 연결을 확인하세요.')); };
      document.head.appendChild(s);
    }));
  }
  function open(fs) {
    fs = [].slice.call(fs); if (!fs.length) return;
    var bad = 0; msg('여는 중이에요…');
    fs.reduce(function (pr, f) {
      return pr.then(function (out) {
        if (/^image\//.test(f.type)) return createImageBitmap(f).then(function (b) { b.close(); out.push({ u: URL.createObjectURL(f), b: 1 }); return out; }).catch(function () { bad++; return out; });
        if (f.type !== 'application/pdf' && !/\.pdf$/i.test(f.name)) { bad++; return out; }
        return pdf().then(function () { return f.arrayBuffer(); }).then(function (b) { return pdfjsLib.getDocument({ data: b, cMapUrl: CDN.replace('cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/', 'cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/') + 'cmaps/', cMapPacked: true }).promise; })
          .then(function (d) { for (var i = 1; i <= d.numPages; i++) out.push({ d: d, n: i }); return out; });
      });
    }, Promise.resolve([])).then(function (L) {
      if (!L.length) { msg('그림(JPG·PNG 등)이나 PDF 파일만 열 수 있어요.', 'bad'); return; }
      use(L); if (bad) msg('열지 못한 파일이 ' + bad + '개 있어요.', 'bad');
    }).catch(function (e) { msg(e && e.name === 'PasswordException' ? '암호가 걸린 PDF는 열 수 없어요.' : e && /받지 못/.test(e.message) ? e.message : '파일을 열지 못했어요.', 'bad'); });
  }
  $('#spFileB').onclick = function () { $('#spFile').click(); };
  $('#spFile').onchange = function () { open(this.files); this.value = ''; };
  document.addEventListener('paste', function (e) { var f = [].filter.call(e.clipboardData && e.clipboardData.files || [], function (x) { return /^image\/|pdf$/.test(x.type); }); if (f.length) { e.preventDefault(); open(f); } });
  document.addEventListener('dragover', function (e) { if (e.dataTransfer && [].indexOf.call(e.dataTransfer.types, 'Files') >= 0) e.preventDefault(); });
  document.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); open(e.dataTransfer.files); } });
  document.addEventListener('keydown', function (e) {
    var t = e.composedPath()[0]; if (!full && !outs.length || t && t.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
  });
  var rs = 0; window.addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(show, 200); });

  /* ---------- 수업 화면 연결: 모니터가 한 대면 창·탭만(전체 화면을 고르면 거울처럼 겹쳐 보임), 여러 대면 모니터도 고를 수 있음 ---------- */
  function stop() { if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } }
  $('#spOff').onclick = function () { stop(); pages.forEach(function (p) { if (p.b) URL.revokeObjectURL(p.u); }); pages = []; cur = 0; outs.forEach(function (t) { t.win.close(); }); outs = []; map(); view.replaceChildren(); $('#spUse').hidden = true; $('#spIntro').hidden = false; msg(''); };
  $('#spShare').onclick = function () {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia)) { msg('이 기기에서는 화면 연결이 안 돼요. 그림이나 PDF를 여세요.', 'bad'); return; }
    navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'window', frameRate: 30 }, audio: false, selfBrowserSurface: 'exclude', monitorTypeSurfaces: screen.isExtended ? 'include' : 'exclude' }).then(function (s) {
      stop(); pages = []; stream = s; live(); $('#spNo').textContent = ''; msg('');
      var tr = s.getVideoTracks()[0], mon = tr.getSettings && tr.getSettings().displaySurface === 'monitor'; show();
      tr.addEventListener('ended', function () { if (stream !== s) return; closeFull(); $('#spOff').click(); msg('화면 연결이 끝났어요.'); });
      if (full || outs.length) run(); else if (!mon) openFull();
      if (mon && !outs.length) msg('이제 모니터 그림에서, 연결하지 않은 다른 모니터를 눌러 띄우세요.', 'ok');
    }).catch(function (e) { msg(e && e.name === 'NotAllowedError' ? '화면 연결을 취소했어요.' : '화면을 연결하지 못했어요.', 'bad'); });
  };

  /* ---------- 다른 누리집 ---------- */
  $('#spWebB').onclick = function () { var p = $('#spWeb'); p.hidden = !p.hidden; this.setAttribute('aria-expanded', !p.hidden); };
  $('#spMark').onclick = function (e) { e.preventDefault(); msg('누르지 말고, 즐겨찾기 막대로 끌어다 놓으세요.'); };

  /* ---------- 다른 모니터(2026-12-31 선생님 요청): 모니터마다 창을 하나씩 띄우고 스팟을 함께 움직임 ----------
     모니터 자리는 getScreenDetails(크롬·엣지, 처음 한 번 허락). 안 되는 브라우저는 새 창을 띄워 끌어다 놓게 함.
     화면 가득은 그 창을 한 번 눌러야 됨(브라우저 규칙). 스팟 자리와 크기는 보여 주는 자료를 기준으로 맞춤 — 모니터 크기가 달라도 같은 곳을 비춤. */
  function rect(v) {
    var e = v.firstElementChild, w = v.clientWidth, h = v.clientHeight, a = e && (e.naturalWidth || e.videoWidth || e.width), b = e && (e.naturalHeight || e.videoHeight || e.height);
    if (!a || !b) return { x: 0, y: 0, w: w || 1, h: h || 1 };
    var k = Math.min(w / a, h / b) || 1; return { x: (w - a * k) / 2, y: (h - b * k) / 2, w: a * k, h: b * k };
  }
  function from(t, x, y) { var r = rect(t ? t.view : view); uv = [(x - r.x) / r.w, (y - r.y) / r.h]; if (t) follow(null); outs.forEach(function (q) { if (q !== t) follow(q); }); }
  function follow(t) { var q = t ? t.sp : sp, r = rect(t ? t.view : view); if (q && uv) q.to(r.x + uv[0] * r.w, r.y + uv[1] * r.h); }
  function all() { if (sp) { sp.sync(); follow(null); } outs.forEach(function (t) { if (t.sp) { t.sp.sync(); follow(t); } }); }
  function out(n, s) {
    var f = s ? 'popup,left=' + s.availLeft + ',top=' + s.availTop + ',width=' + s.availWidth + ',height=' + s.availHeight : 'popup,width=1000,height=640';
    var w = window.open('', '', f); if (!w) { msg('새 창이 막혔어요. 주소창 오른쪽의 팝업 표시를 눌러 허용해 주세요.', 'bad'); return; }
    var d = w.document, mk = function (css, p) { var e = d.createElement('div'); e.style.cssText = css; p.appendChild(e); return e; };
    d.title = '화면 스팟' + (n ? ' · 모니터 ' + n : ''); d.documentElement.lang = 'ko';
    d.body.style.cssText = 'margin:0;overflow:hidden;background:#1B2230';
    var st = mk('position:fixed;inset:0;overflow:hidden;background:#1B2230;touch-action:none;user-select:none;-webkit-user-select:none', d.body);
    var t = { win: w, n: n, view: mk('position:absolute;inset:0;display:flex;align-items:center;justify-content:center', st) };
    var tip = mk('position:absolute;z-index:4;left:50%;bottom:28px;transform:translateX(-50%);padding:14px 24px;border-radius:10px;background:#0F1520;color:#fff;font:700 22px/1.4 "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif;white-space:nowrap;pointer-events:none', st);
    tip.textContent = s ? '이 화면을 한 번 누르면 화면 가득 보여요' : '이 창을 보여 줄 모니터로 옮긴 뒤 한 번 누르세요';
    st.addEventListener('click', function () { if (!d.fullscreenElement) d.documentElement.requestFullscreen().catch(function () {}); });
    d.addEventListener('fullscreenchange', function () { tip.style.display = d.fullscreenElement ? 'none' : ''; });
    st.addEventListener('wheel', function (e) { e.preventDefault(); t.sp.size(e.deltaY < 0 ? 12 : -12); }, { passive: false });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1);
      else if (e.code === 'BracketLeft') t.sp.size(-12); else if (e.code === 'BracketRight') t.sp.size(12); else return; e.preventDefault();
    });
    var z = 0; w.addEventListener('resize', function () { clearTimeout(z); z = setTimeout(function () { if (!w.closed) paint(t.view, w); }, 200); });
    outs.push(t); paint(t.view, w);
    t.sp = HJSpot({ s: S, win: w, host: st, hd: HD, hold: function () { return !!d.fullscreenElement; }, k: function () { return rect(t.view).w / rect(view).w; }, save: save, moved: function (x, y) { from(t, x, y); } });
    if (!uv) uv = [.44, .45]; all(); map(); msg('');
  }
  setInterval(function () { var n = outs.length; outs = outs.filter(function (t) { return !t.win.closed; }); if (outs.length !== n) map(); }, 500);
  window.addEventListener('pagehide', function () { outs.forEach(function (t) { t.win.close(); }); });

  var scr = null, mons = $('#spMons');
  function map() {
    if (!scr) return;
    var L = scr.screens.slice().sort(function (a, b) { return a.left - b.left || a.top - b.top; });
    if (L.length < 2) { mons.hidden = true; $('#spMonT').textContent = '모니터가 한 대만 보여요. 윈도우 키 + P를 누르고 \'확장\'을 고르면 다른 모니터가 나타나요.'; return; }
    var x0 = Math.min.apply(0, L.map(function (s) { return s.left; })), y0 = Math.min.apply(0, L.map(function (s) { return s.top; }));
    var W = Math.max.apply(0, L.map(function (s) { return s.left + s.width; })) - x0, H = Math.max.apply(0, L.map(function (s) { return s.top + s.height; })) - y0;
    mons.hidden = false; mons.style.aspectRatio = W + '/' + H; mons.style.width = 'min(100%,' + Math.round(130 * W / H) + 'px)';
    mons.replaceChildren.apply(mons, L.map(function (s, i) {
      var here = s === scr.currentScreen, on = outs.filter(function (t) { return t.n === i + 1; })[0], b = document.createElement('button');
      b.type = 'button'; b.className = 'sp-mon'; b.setAttribute('aria-pressed', !!on);
      b.style.cssText = 'left:' + (s.left - x0) / W * 100 + '%;top:' + (s.top - y0) / H * 100 + '%;width:' + s.width / W * 100 + '%;height:' + s.height / H * 100 + '%';
      var a = document.createElement('b'), c = document.createElement('small'); a.textContent = i + 1; c.textContent = here ? '지금 이 창' : on ? '띄움' : '띄우기'; b.append(a, c);
      b.setAttribute('aria-label', '모니터 ' + (i + 1) + ', ' + c.textContent);
      b.onclick = function () { if (here) openFull(); else if (on) { on.win.close(); outs.splice(outs.indexOf(on), 1); map(); } else out(i + 1, s); };
      return b;
    }));
    $('#spMonT').textContent = '보여 줄 모니터를 누르세요. 다시 누르면 닫혀요. 여러 대에 함께 띄울 수도 있어요.';
  }
  function find() {
    return window.getScreenDetails().then(function (d) {
      scr = d; $('#spMonB').hidden = true; map(); d.addEventListener('screenschange', map); d.addEventListener('currentscreenchange', map);
    });
  }
  $('#spMonB').onclick = function () {
    if (!window.getScreenDetails) { out(0); return; }
    find().catch(function () { msg('모니터 자리를 볼 수 없어 새 창으로 띄울게요. 한 번 더 누르세요.', 'bad'); $('#spMonB').textContent = '새 창으로 띄우기'; $('#spMonB').onclick = function () { out(0); }; });
  };
  if (!window.getScreenDetails) $('#spMonB').textContent = '새 창으로 띄우기';
  else if (navigator.permissions) navigator.permissions.query({ name: 'window-management' }).then(function (p) { if (p.state === 'granted') return find(); }).catch(function () {});

  mark(); run();
})();
