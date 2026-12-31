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
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} mark(); }

  /* ---------- 즐겨찾기 단추: 지금 고른 색·크기를 담음, 한 번 더 누르면 꺼짐 ---------- */
  function boot(f, s) { if (window.__hjspot) { window.__hjspot.off(); window.__hjspot = null; return; } window.__hjspot = f({ s: s, bar: true, close: function () { window.__hjspot = null; } }); }
  function mark() { $('#spMark').setAttribute('href', 'javascript:' + encodeURIComponent('(' + boot + ')(' + HJSpot + ',' + JSON.stringify(S) + ');void 0')); }

  function run() {
    if (sp) sp.off();
    var ex = pages.length > 1 ? [['◀ 앞쪽', function () { go(-1); }], ['뒤쪽 ▶', function () { go(1); }]] : [];
    if (full && document.fullscreenEnabled) ex.push(['전체 화면', function () { document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen().catch(function () {}); }]);
    sp = HJSpot({ s: S, host: stage, hold: true, bar: full, extra: ex, save: save, close: closeFull, at: [.44, .45] });
    if (!full) { var p = sp.panel(false); if (ctl) ctl.replaceWith(p); else $('#spCtl').appendChild(p); ctl = p; }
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

  /* ---------- 비출 것 ---------- */
  var pages = [], cur = 0, tick = 0, stream = null;   /* 그림이면 {u: 주소}, PDF면 {d: 문서, n: 쪽} */
  function put(e) { view.replaceChildren(e); }
  function show() {
    if (stream || !pages.length) return;
    var p = pages[cur], me = ++tick; $('#spNo').textContent = pages.length > 1 ? cur + 1 + ' / ' + pages.length + '쪽' : '';
    if (p.u) { var i = new Image(); i.alt = p.a || '연 그림'; i.src = p.u; put(i); return; }
    p.d.getPage(p.n).then(function (g) {
      var v = g.getViewport({ scale: 1 }), k = Math.min(view.clientWidth / v.width, view.clientHeight / v.height), q = g.getViewport({ scale: k * Math.min(2, Math.max(1.25, devicePixelRatio || 1)) });
      var c = document.createElement('canvas'); c.width = q.width; c.height = q.height; c.style.width = v.width * k + 'px'; c.style.height = v.height * k + 'px';
      return g.render({ canvasContext: c.getContext('2d'), viewport: q }).promise.then(function () { if (me === tick) put(c); });
    }).catch(function () { if (me === tick) msg('이 쪽을 그리지 못했어요.', 'bad'); });
  }
  function go(d) { var n = Math.max(0, Math.min(pages.length - 1, cur + d)); if (n !== cur) { cur = n; show(); } }
  function use(list) { stop(); pages.forEach(function (p) { if (p.b) URL.revokeObjectURL(p.u); }); pages = list; cur = 0; msg(''); $('#spCap').hidden = true; if (full) { run(); show(); } else openFull(); }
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
    var t = e.composedPath()[0]; if (!full || t && t.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
  });
  var rs = 0; window.addEventListener('resize', function () { clearTimeout(rs); rs = setTimeout(show, 200); });

  /* ---------- 수업 화면 연결: 창·탭만(전체 화면을 고르면 거울처럼 겹쳐 보임) ---------- */
  function stop() { if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; $('#spOff').hidden = true; } }
  $('#spOff').onclick = function () { stop(); pages = SAMPLE; cur = 0; $('#spCap').hidden = false; run(); show(); msg('연결을 끊었어요.'); };
  $('#spShare').onclick = function () {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia)) { msg('이 기기에서는 화면 연결이 안 돼요. 그림이나 PDF를 여세요.', 'bad'); return; }
    navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'window', frameRate: 30 }, audio: false, selfBrowserSurface: 'exclude', monitorTypeSurfaces: 'exclude' }).then(function (s) {
      stop(); pages = []; stream = s; tick++; $('#spOff').hidden = false; $('#spNo').textContent = ''; $('#spCap').hidden = true; msg('');
      var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.autoplay = true; v.srcObject = s; put(v); v.play().catch(function () {});
      s.getVideoTracks()[0].addEventListener('ended', function () { if (stream !== s) return; closeFull(); $('#spOff').click(); msg('화면 연결이 끝났어요.'); });
      if (full) run(); else openFull();
    }).catch(function (e) { msg(e && e.name === 'NotAllowedError' ? '화면 연결을 취소했어요.' : '화면을 연결하지 못했어요.', 'bad'); });
  };

  /* ---------- 다른 누리집 ---------- */
  $('#spWebB').onclick = function () { var p = $('#spWeb'); p.hidden = !p.hidden; this.setAttribute('aria-expanded', !p.hidden); };
  $('#spMark').onclick = function (e) { e.preventDefault(); msg('누르지 말고, 즐겨찾기 막대로 끌어다 놓으세요.'); };

  var SAMPLE = [{ u: stage.dataset.sample, a: '연습 그림' }];
  pages = SAMPLE; mark(); run(); show();
})();
