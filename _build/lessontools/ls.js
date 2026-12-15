/* 교실 도구 · 화면 캡처 / 부분 확대 / 띄워 두기 (2026-12-15 선생님 요청)
   화면 연결(getDisplayMedia) → 찍기 → 끌어서 고르기 → 저장·복사·크게 보기·띄워 두기(Document Picture-in-Picture: 다른 프로그램 위에도 떠 있음).
   찍은 화면은 이 기기 안에서만 다룸. */
(function () {
  'use strict';
  var MODE = document.body.dataset.mode || 'capture';   // capture | zoom | pin
  var $ = function (s) { return document.querySelector(s); };
  var stream = null, video = null;
  var shot = null;          // 찍은 그림(캔버스)
  var fromLive = false;     // 연결한 화면에서 찍었는지(움직이는 화면으로 볼 수 있음)
  var sel = null;           // 고른 곳 {x,y,w,h} — 찍은 그림의 화소
  var pending = false;      // 다른 창에 있을 때 찍음 → 돌아오면 고르기
  var timer = null, ac = null;

  function msg(t, c) { var m = $('#lsMsg'); m.textContent = t || ''; m.className = 'lt-msg' + (c ? ' ' + c : ''); }

  /* ---------- 소리(삑·찰칵) ---------- */
  function audio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { ac = null; } return ac; }
  function beep(f, d, v) {
    var a = ac; if (!a) return;
    try {
      var o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v || 0.18, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) {}
  }
  function shutter() { beep(1800, 0.05, 0.2); setTimeout(function () { beep(900, 0.09, 0.2); }, 70); }

  /* ---------- 화면 연결 ---------- */
  function canShare() { return !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia); }
  function surfName(tr) {
    var s = (tr.getSettings && tr.getSettings().displaySurface) || '';
    return s === 'monitor' ? '전체 화면' : s === 'window' ? '창 하나' : s === 'browser' ? '브라우저 탭' : '화면';
  }
  function ui() {
    var on = !!stream;
    $('#lsCon').hidden = !on; $('#lsOff').hidden = !on;
    var st = $('#lsState');
    st.textContent = on ? '✔ 연결됨 · ' + surfName(stream.getVideoTracks()[0]) : '아직 찍을 화면을 고르지 않았어요';
    st.className = 'ls-state' + (on ? ' on' : '');
  }
  function stop() {
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
    stream = null; video = null; ui(); stopLive();
  }
  function connect() {
    if (!canShare()) { msg('이 기기·브라우저에서는 화면 연결이 안 돼요. 아래 \'그림 붙여 넣기\'를 쓰세요.', 'bad'); return Promise.resolve(false); }
    var opt = { video: { displaySurface: 'window', frameRate: 30 }, audio: false, selfBrowserSurface: 'include', surfaceSwitching: 'include', monitorTypeSurfaces: 'include' };
    return navigator.mediaDevices.getDisplayMedia(opt).then(function (s) {
      stop(); stream = s;
      video = document.createElement('video'); video.muted = true; video.playsInline = true; video.srcObject = s;
      var tr = s.getVideoTracks()[0];
      tr.addEventListener('ended', function () { stream = null; video = null; ui(); stopLive(); msg('화면 연결이 끝났어요. \'화면 끌어서 고르기\'를 누르면 다시 고를 수 있어요.'); });
      return new Promise(function (ok) {
        var done = function () { ok(true); };
        video.onloadedmetadata = done; setTimeout(done, 1500);
        video.play().catch(function () {});
      }).then(function () { ui(); msg(''); return new Promise(function (ok) { setTimeout(function () { ok(true); }, 450); }); });
    }).catch(function (e) {
      msg(e && e.name === 'NotAllowedError' ? '화면 연결을 취소했어요.' : '화면을 연결하지 못했어요. (' + (e && e.message || e) + ')', 'bad');
      return false;
    });
  }
  function grab() {
    var tr = stream && stream.getVideoTracks()[0];
    if (!tr) return Promise.reject(new Error('연결된 화면이 없어요'));
    var viaVideo = function () {
      var c = document.createElement('canvas'); c.width = video.videoWidth; c.height = video.videoHeight;
      if (!c.width) throw new Error('화면을 아직 받지 못했어요');
      c.getContext('2d').drawImage(video, 0, 0); return c;
    };
    if (window.ImageCapture) {
      return new ImageCapture(tr).grabFrame().then(function (bm) {
        var c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height;
        c.getContext('2d').drawImage(bm, 0, 0); return c;
      }).catch(viaVideo);
    }
    return Promise.resolve().then(viaVideo);
  }

  /* ---------- 찍기(기다렸다가) ---------- */
  function cancelWait() { if (timer) clearInterval(timer); timer = null; $('#lsCount').hidden = true; }
  function take(wait) {
    audio(); cancelWait();
    var go = stream ? Promise.resolve(true) : connect();
    go.then(function (ok) {
      if (!ok) return;
      if (!wait) { snap(true); return; }
      var left = wait, box = $('#lsCount');
      var show = function () { box.innerHTML = left + '<small>초 뒤 찍어요 · Esc 취소</small>'; };
      box.hidden = false; show(); beep(880, 0.08);
      msg(wait + '초 안에 보여 줄 창으로 가세요.');
      timer = setInterval(function () {
        left--;
        if (left <= 0) { cancelWait(); snap(); return; }
        show(); beep(880, 0.08);
      }, 1000);
    });
  }
  function snap(now) {
    grab().then(function (c) {
      shutter(); shot = c; fromLive = true; sel = null;
      if (document.hidden || (!now && !document.hasFocus())) {
        pending = true; document.title = '📸 찍었어요 · ' + baseTitle;
        msg('찍었어요! 이 창으로 돌아오면 고르는 화면이 열려요.', 'ok');
      } else openSel();
    }).catch(function (e) { msg('찍지 못했어요. (' + e.message + ')', 'bad'); });
  }
  var baseTitle = document.title;
  function back() {
    if (!pending) return;
    pending = false; document.title = baseTitle; msg(''); openSel();
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(back, 120); });
  window.addEventListener('focus', function () { setTimeout(back, 120); });
  setInterval(function () { if (pending && !document.hidden && document.hasFocus()) back(); }, 400);

  /* ---------- 그림 붙여 넣기 ---------- */
  function useBlob(b) {
    if (!b || !/^image\//.test(b.type)) { msg('그림 파일만 쓸 수 있어요.', 'bad'); return; }
    var url = URL.createObjectURL(b), img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0); URL.revokeObjectURL(url);
      shot = c; fromLive = false; sel = null; openSel();
    };
    img.onerror = function () { msg('그림을 열지 못했어요.', 'bad'); };
    img.src = url;
  }
  document.addEventListener('paste', function (e) {
    var it = e.clipboardData && e.clipboardData.items; if (!it) return;
    for (var i = 0; i < it.length; i++) if (it[i].type.indexOf('image/') === 0) { e.preventDefault(); useBlob(it[i].getAsFile()); return; }
  });
  var drop = $('#lsDrop');
  ['dragenter', 'dragover'].forEach(function (k) { drop.addEventListener(k, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (k) { drop.addEventListener(k, function () { drop.classList.remove('over'); }); });
  drop.addEventListener('drop', function (e) { e.preventDefault(); var f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) useBlob(f); });
  $('#lsFileB').onclick = function (e) { e.stopPropagation(); $('#lsFile').click(); };
  $('#lsFile').onchange = function () { if (this.files[0]) useBlob(this.files[0]); this.value = ''; };

  /* ---------- 끌어서 고르기 ---------- */
  var cv = $('#lsCv'), stage = $('#lsStage'), boxEl = $('#lsBox');
  function openSel() {
    cv.width = shot.width; cv.height = shot.height; cv.getContext('2d').drawImage(shot, 0, 0);
    $('#lsSel').hidden = false; boxEl.hidden = true; sel = null; barState();
    $('#lsSelHint').textContent = MODE === 'zoom' ? '크게 볼 부분을 끌어서 네모로 고르세요' : MODE === 'pin' ? '띄워 둘 부분을 끌어서 네모로 고르세요' : '캡처할 부분을 끌어서 네모로 고르세요 · 놓으면 바로 캡처돼요';
  }
  function closeSel() { $('#lsSel').hidden = true; }
  function barState() { [].forEach.call(document.querySelectorAll('#lsBar .need'), function (b) { b.disabled = !sel; }); }
  function drawBox() {
    if (!sel) { boxEl.hidden = true; return; }
    var r = cv.getBoundingClientRect(), sr = stage.getBoundingClientRect(), k = r.width / shot.width;
    boxEl.hidden = false;
    boxEl.style.left = (r.left - sr.left + sel.x * k) + 'px'; boxEl.style.top = (r.top - sr.top + sel.y * k) + 'px';
    boxEl.style.width = sel.w * k + 'px'; boxEl.style.height = sel.h * k + 'px';
  }
  var drag = null;
  function pt(e) {
    var r = cv.getBoundingClientRect(), k = shot.width / r.width;
    return { x: Math.max(0, Math.min(shot.width, (e.clientX - r.left) * k)), y: Math.max(0, Math.min(shot.height, (e.clientY - r.top) * k)) };
  }
  stage.addEventListener('pointerdown', function (e) {
    if (e.button) return; drag = pt(e); stage.setPointerCapture(e.pointerId); sel = { x: drag.x, y: drag.y, w: 0, h: 0 }; drawBox();
  });
  stage.addEventListener('pointermove', function (e) {
    if (!drag) return; var p = pt(e);
    sel = { x: Math.min(drag.x, p.x), y: Math.min(drag.y, p.y), w: Math.abs(p.x - drag.x), h: Math.abs(p.y - drag.y) }; drawBox();
  });
  stage.addEventListener('pointerup', function () {
    if (!drag) return; drag = null;
    var k = shot.width / cv.getBoundingClientRect().width;
    if (!sel || sel.w < 10 * k || sel.h < 10 * k) { sel = null; drawBox(); barState(); return; }
    sel = { x: Math.round(sel.x), y: Math.round(sel.y), w: Math.round(sel.w), h: Math.round(sel.h) };
    barState();
    if (MODE === 'zoom') zoomTop(); else if (MODE === 'pin') pin(); else openEd(true);
  });
  window.addEventListener('resize', drawBox);
  $('#lsSelX').onclick = closeSel;
  $('#lsBar').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var a = b.dataset.act;
    if (a === 'all') { sel = { x: 0, y: 0, w: shot.width, h: shot.height }; drawBox(); barState(); if (MODE === 'zoom') zoomTop(); else if (MODE === 'pin') pin(); else openEd(true); return; }
    if (a === 'zoom') zoomOpen(); else if (a === 'pin') pin(); else if (a === 'copy') copy(b); else if (a === 'save') save(); else if (a === 'edit') openEd(false);
  });

  function crop() {
    var c = document.createElement('canvas'); c.width = sel.w; c.height = sel.h;
    c.getContext('2d').drawImage(shot, sel.x, sel.y, sel.w, sel.h, 0, 0, sel.w, sel.h); return c;
  }
  function blobOf(c) { return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error('그림을 만들지 못했어요')); }, 'image/png'); }); }
  function stamp() { var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()); }
  function save(c) {
    blobOf(c || crop()).then(function (b) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'capture-' + stamp() + '.png';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
    });
  }
  function toast(t) {
    var d = document.createElement('div'); d.className = 'ls-toast'; d.textContent = t; d.setAttribute('role', 'status');
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200);
  }
  function copy(btn, c, quiet) {
    c = c || crop();
    if (!(navigator.clipboard && window.ClipboardItem)) { if (!quiet) alert('이 브라우저에서는 그림 복사가 안 돼요. \'그림 저장\'을 쓰세요.'); return; }
    own = { w: c.width, h: c.height };
    navigator.clipboard.write([new ClipboardItem({ 'image/png': blobOf(c) })]).then(function () {
      if (quiet) { toast('📋 복사했어요 · 한글·PPT 등에 Ctrl+V로 붙여 넣으세요'); return; }
      var o = btn.textContent; btn.textContent = '✔ 복사했어요'; setTimeout(function () { btn.textContent = o; }, 1500);
    }).catch(function () { if (!quiet) alert('그림을 복사하지 못했어요. \'그림 저장\'을 쓰세요.'); });
  }

  /* ---------- 글자·그리기 ---------- */
  var ec = $('#lsEc'), est = $('#lsEStage'), tx = $('#lsTx');
  var base = null, ops = [], tool = 'text', col = '#E5383B', size = 2, cur = null, txAt = null;
  var SZ = { 1: [3, 22], 2: [6, 34], 3: [11, 54] };   // [선 굵기, 글자 크기] — 화면 픽셀
  function kk() { return base.width / ec.getBoundingClientRect().width; }   // 그림 픽셀 / 화면 픽셀
  function epos(e) { var r = ec.getBoundingClientRect(), k = base.width / r.width; return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k }; }
  function rgba(c, a) { var n = parseInt(c.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function edge(c) { return /^#(FFFFFF|FFD23F)$/i.test(c) ? '#111' : '#fff'; }
  var FONT = '"Pretendard Variable",Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif';
  function drawOp(x, o) {
    x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
    if (o.t === 'pen' || o.t === 'hl') {
      x.strokeStyle = o.t === 'hl' ? rgba(o.c, 0.38) : o.c; x.lineWidth = o.w;
      x.beginPath(); o.p.forEach(function (q, i) { i ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); });
      if (o.p.length === 1) x.lineTo(o.p[0].x + 0.1, o.p[0].y);
      x.stroke();
    } else if (o.t === 'rect') {
      x.strokeStyle = o.c; x.lineWidth = o.w; x.strokeRect(Math.min(o.a.x, o.b.x), Math.min(o.a.y, o.b.y), Math.abs(o.b.x - o.a.x), Math.abs(o.b.y - o.a.y));
    } else if (o.t === 'arrow') {
      var ang = Math.atan2(o.b.y - o.a.y, o.b.x - o.a.x), h = o.w * 3.2;
      x.strokeStyle = x.fillStyle = o.c; x.lineWidth = o.w;
      x.beginPath(); x.moveTo(o.a.x, o.a.y); x.lineTo(o.b.x - Math.cos(ang) * h * 0.8, o.b.y - Math.sin(ang) * h * 0.8); x.stroke();
      x.beginPath(); x.moveTo(o.b.x, o.b.y);
      x.lineTo(o.b.x - h * Math.cos(ang - 0.45), o.b.y - h * Math.sin(ang - 0.45));
      x.lineTo(o.b.x - h * Math.cos(ang + 0.45), o.b.y - h * Math.sin(ang + 0.45)); x.closePath(); x.fill();
    } else if (o.t === 'text') {
      x.font = '800 ' + o.s + 'px ' + FONT; x.textBaseline = 'top';
      x.lineWidth = Math.max(2, o.s / 7); x.strokeStyle = edge(o.c); x.fillStyle = o.c;
      o.v.split('\n').forEach(function (ln, i) { var y = o.y + i * o.s * 1.25; x.strokeText(ln, o.x, y); x.fillText(ln, o.x, y); });
    }
    x.restore();
  }
  function render() {
    var x = ec.getContext('2d'); x.clearRect(0, 0, ec.width, ec.height); x.drawImage(base, 0, 0);
    ops.forEach(function (o) { drawOp(x, o); }); if (cur) drawOp(x, cur);
  }
  function result() { commitText(); cur = null; render(); var c = document.createElement('canvas'); c.width = ec.width; c.height = ec.height; c.getContext('2d').drawImage(ec, 0, 0); return c; }
  function openEd(autoCopy) {
    if (!sel) return;
    base = crop(); ops = []; cur = null; ec.width = base.width; ec.height = base.height;
    closeSel(); $('#lsEd').hidden = false; render(); setTool(tool);
    if (autoCopy) copy(null, base, true);
  }
  function closeEd() { commitText(); $('#lsEd').hidden = true; }
  function setTool(t) {
    commitText(); tool = t;
    [].forEach.call(document.querySelectorAll('[data-tool]'), function (b) { b.classList.toggle('on', b.dataset.tool === t); });
    est.classList.toggle('draw', t !== 'text');
    $('#lsEHint').textContent = t === 'text' ? '그림 위를 누르고 글자를 적어요 (Enter: 넣기 · Shift+Enter: 줄 바꿈)' : t === 'pen' ? '끌어서 그려요' : t === 'hl' ? '끌어서 형광펜으로 칠해요' : t === 'rect' ? '끌어서 네모를 그려요' : '끌어서 화살표를 그려요';
  }
  function txStyle() {
    var fs = SZ[size][1]; tx.style.fontSize = fs + 'px'; tx.style.color = col;
    tx.style.background = edge(col) === '#111' ? 'rgba(40,40,40,.75)' : 'rgba(255,255,255,.85)';
  }
  function fitTx() { tx.style.height = 'auto'; tx.style.height = tx.scrollHeight + 'px'; tx.style.width = 'auto'; tx.style.width = Math.max(120, tx.scrollWidth + 8) + 'px'; }
  function startText(e) {
    commitText();
    var p = epos(e), sr = est.getBoundingClientRect();
    txAt = { x: p.x, y: p.y, c: col, s: SZ[size][1] * kk() };
    tx.value = ''; txStyle(); tx.hidden = false;
    tx.style.left = (e.clientX - sr.left) + 'px'; tx.style.top = (e.clientY - sr.top) + 'px';
    fitTx(); tx.focus(); setTimeout(function () { if (txAt) tx.focus(); }, 0);
  }
  function commitText() {
    if (!txAt) return;
    var v = tx.value.replace(/\s+$/, ''); tx.hidden = true;
    if (v) { ops.push({ t: 'text', x: txAt.x + 4 * kk(), y: txAt.y + 2 * kk(), c: txAt.c, s: txAt.s, v: v }); }
    txAt = null; render();
  }
  tx.addEventListener('input', fitTx);
  tx.addEventListener('keydown', function (e) {
    e.stopPropagation();
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); commitText(); }
    else if (e.key === 'Escape') { txAt = null; tx.hidden = true; }
  });
  tx.addEventListener('blur', function () { setTimeout(commitText, 0); });
  est.addEventListener('pointerdown', function (e) {
    if (e.button || e.target === tx || !base) return;
    if (e.target !== ec) { commitText(); return; }
    if (tool === 'text') { e.preventDefault(); startText(e); return; }
    commitText(); est.setPointerCapture(e.pointerId);
    var p = epos(e), w = SZ[size][0] * kk() * (tool === 'hl' ? 3.5 : 1);
    cur = (tool === 'pen' || tool === 'hl') ? { t: tool, c: col, w: w, p: [p] } : { t: tool, c: col, w: w, a: p, b: p };
    render();
  });
  est.addEventListener('pointermove', function (e) {
    if (!cur) return; var p = epos(e);
    if (cur.p) cur.p.push(p); else cur.b = p; render();
  });
  est.addEventListener('pointerup', function () {
    if (!cur) return;
    var ok = cur.p ? true : Math.hypot(cur.b.x - cur.a.x, cur.b.y - cur.a.y) > 4 * kk();
    if (ok) ops.push(cur); cur = null; render();
  });
  [].forEach.call(document.querySelectorAll('[data-tool]'), function (b) { b.onclick = function () { setTool(b.dataset.tool); }; });
  [].forEach.call(document.querySelectorAll('[data-col]'), function (b) {
    b.onclick = function () { col = b.dataset.col; [].forEach.call(document.querySelectorAll('[data-col]'), function (x) { x.classList.toggle('on', x === b); }); if (txAt) { txAt.c = col; txStyle(); tx.focus(); } };
  });
  [].forEach.call(document.querySelectorAll('[data-size]'), function (b) {
    b.onclick = function () { size = +b.dataset.size; [].forEach.call(document.querySelectorAll('[data-size]'), function (x) { x.classList.toggle('on', x === b); }); if (txAt) { txAt.s = SZ[size][1] * kk(); txStyle(); fitTx(); tx.focus(); } };
  });
  $('#lsUndo').onclick = function () { commitText(); ops.pop(); render(); };
  $('#lsClear').onclick = function () { commitText(); if (ops.length && confirm('적은 글자와 그림을 모두 지울까요?')) { ops = []; render(); } };
  $('#lsEdX').onclick = closeEd;
  $('#lsECopy').onclick = function () { copy(this, result()); };
  $('#lsESave').onclick = function () { save(result()); };
  $('#lsEPin').onclick = function () { var c = result(); closeEd(); pin(false, c); };
  $('#lsEZoom').onclick = function () { var c = result(); closeEd(); zoomOpen(c); };
  $('#lsEBack').onclick = function () { closeEd(); openSel(); };
  window.addEventListener('resize', function () { if (txAt) commitText(); });

  /* ---------- 크게 보기 ---------- */
  var zc = $('#lsZc'), live = 0, zsel = null;
  var zGiven = null;
  function zoomOpen(c) {
    if (!sel) return;
    zsel = { x: sel.x, y: sel.y, w: sel.w, h: sel.h };
    zc.width = zsel.w; zc.height = zsel.h;
    if (c && c.getContext) zc.getContext('2d').drawImage(c, 0, 0); else { c = null; zc.getContext('2d').drawImage(shot, zsel.x, zsel.y, zsel.w, zsel.h, 0, 0, zsel.w, zsel.h); }
    $('#lsLiveL').hidden = !(fromLive && stream) || !!c; $('#lsLive').checked = false;
    zGiven = c || null; $('#lsZPin').textContent = MODE === 'zoom' ? '📌 맨 위에 크게 띄우기' : '📌 띄워 두기';
    closeSel(); $('#lsZoom').hidden = false;
    try { if (!document.fullscreenElement && $('#lsZoom').requestFullscreen) $('#lsZoom').requestFullscreen().catch(function () {}); } catch (e) {}
  }
  function zoomClose() {
    stopLive(); $('#lsZoom').hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }
  function stopLive() { if (live) cancelAnimationFrame(live); live = 0; var l = $('#lsLive'); if (l) l.checked = false; }
  function liveLoop() {
    if (!stream || !video || $('#lsZoom').hidden) { stopLive(); return; }
    var sx = video.videoWidth / shot.width;   // 찍은 뒤 화면 크기가 바뀌었을 때
    zc.getContext('2d').drawImage(video, zsel.x * sx, zsel.y * sx, zsel.w * sx, zsel.h * sx, 0, 0, zsel.w, zsel.h);
    live = requestAnimationFrame(liveLoop);
  }
  $('#lsLive').onchange = function () { if (this.checked) { video.play().catch(function () {}); live = requestAnimationFrame(liveLoop); } else stopLive(); };
  $('#lsZX').onclick = zoomClose;
  $('#lsZEd').onclick = function () { zoomClose(); openEd(false); };
  $('#lsZBack').onclick = function () { zoomClose(); openSel(); };
  $('#lsZPin').onclick = function () { var lv = $('#lsLive').checked, g = zGiven; zoomClose(); pin(lv, g, MODE === 'zoom'); };
  function zoomTop() {   // 부분 확대: 고르면 바로 맨 위에 크게 띄움(안 되면 이 창 안에서 크게 보기)
    if (window.documentPictureInPicture && documentPictureInPicture.requestWindow) pin(false, null, true); else zoomOpen();
  }

  /* ---------- 띄워 두기(늘 맨 위) ---------- */
  var pipWin = null, pipVid = null;
  function pinSize(w, h, big) {
    var sw = screen.availWidth || 1280, sh = screen.availHeight || 800;
    var k = big ? Math.min(6, sw * 0.9 / w, (sh * 0.88 - 44) / h) : Math.min(1, sw * 0.45 / w, sh * 0.5 / h);
    return { w: Math.max(240, Math.round(w * k)), h: Math.max(160, Math.round(h * k) + 44) };
  }
  function pin(liveOn, given, big) {
    if (!sel) return;
    var c = given || crop(), z = pinSize(c.width, c.height, big), lsel = { x: sel.x, y: sel.y, w: sel.w, h: sel.h };
    var canLive = fromLive && !!stream && !given;
    if (window.documentPictureInPicture && documentPictureInPicture.requestWindow) {
      documentPictureInPicture.requestWindow({ width: z.w, height: z.h }).then(function (pw) {
        pipWin = pw; fillPip(pw, c, canLive ? lsel : null, liveOn);
        closeSel(); msg(big ? '크게 띄웠어요. 다른 프로그램을 열어도 맨 위에 떠 있어요. 창 가장자리를 끌어 크기를 바꾸고, 휠·＋로 더 키울 수 있어요.' : '띄워 두었어요. 다른 프로그램을 열어도 맨 위에 떠 있어요. 창 가장자리를 끌어 크기를 바꿀 수 있어요.', 'ok');
      }).catch(function () { if (big) zoomOpen(given); else pinVideo(c) || pinPopup(c); });
      return;
    }
    pinVideo(c) || pinPopup(c);
  }
  function fillPip(pw, c, lsel, liveOn) {
    var d = pw.document;
    d.title = '띄운 그림 · 교실 도구';
    var ic = function (path) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>'; };
    d.head.innerHTML = '<meta charset="utf-8"><style>' +
      'html,body{margin:0;height:100%;background:#0E131B;overflow:hidden;font-family:"Pretendard Variable",Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;-webkit-font-smoothing:antialiased}' +
      '.wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;overflow:hidden}' +
      '.wrap.zm{cursor:grab}.wrap.zm:active{cursor:grabbing}' +
      'canvas{width:100%;height:100%;object-fit:contain;transform-origin:center;display:block;transition:transform .12s ease-out}' +
      '.wrap.drag canvas{transition:none}' +
      '.bar{position:absolute;left:50%;bottom:10px;transform:translate(-50%,6px);display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px;background:rgba(15,21,32,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 24px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.1);opacity:0;transition:opacity .18s,transform .18s;white-space:nowrap}' +
      'body:hover .bar,.bar:focus-within,body.peek .bar{opacity:1;transform:translate(-50%,0)}' +
      'button{width:34px;height:34px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:rgba(255,255,255,.88);cursor:pointer;padding:0}' +
      'button:hover{background:rgba(255,255,255,.12);color:#fff}button:focus-visible{outline:2px solid #8DB4FF;outline-offset:-2px}' +
      '.pct{min-width:44px;text-align:center;font-size:12px;font-weight:700;color:rgba(255,255,255,.75);font-variant-numeric:tabular-nums;cursor:pointer;border-radius:6px;padding:4px 2px}.pct:hover{color:#fff}' +
      '.sep{width:1px;height:20px;background:rgba(255,255,255,.14);margin:0 4px}' +
      'label{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:rgba(255,255,255,.8);padding:0 8px;cursor:pointer}' +
      'label input{appearance:none;-webkit-appearance:none;width:26px;height:15px;border-radius:8px;background:rgba(255,255,255,.22);position:relative;margin:0;cursor:pointer;transition:background .15s}' +
      'label input::after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:left .15s}' +
      'label input:checked{background:#3F7BE0}label input:checked::after{left:13px}' +
      '.cl:hover{background:rgba(229,56,59,.85)}' +
      '@media (max-width:300px){.pct,.sep,label{display:none}}' +
      '@media (prefers-reduced-motion:reduce){canvas,.bar{transition:none}}</style>';
    d.body.innerHTML = '<div class="wrap"><canvas></canvas></div><div class="bar" role="toolbar" aria-label="띄운 그림 도구">' +
      (lsel ? '<label title="고른 부분을 실시간으로 보여 줘요"><input type="checkbox" class="lv"> 실시간</label><span class="sep"></span>' : '') +
      '<button class="zo" title="작게" aria-label="작게">' + ic('<path d="M5 12h14"/>') + '</button>' +
      '<span class="pct" title="처음 크기로 (두 번 누르기)" role="button" tabindex="0">100%</span>' +
      '<button class="zi" title="크게 (마우스 휠도 돼요)" aria-label="크게">' + ic('<path d="M12 5v14M5 12h14"/>') + '</button>' +
      '<span class="sep"></span>' +
      '<button class="sv" title="그림 저장" aria-label="그림 저장">' + ic('<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>') + '</button>' +
      '<button class="cl" title="닫기" aria-label="닫기">' + ic('<path d="M6 6l12 12M18 6 6 18"/>') + '</button></div>';
    var pc = d.querySelector('canvas'); pc.width = c.width; pc.height = c.height; pc.getContext('2d').drawImage(c, 0, 0);
    var zoom = 1, ox = 0, oy = 0, raf = 0, pct = d.querySelector('.pct'), wrap = d.querySelector('.wrap');
    var tf = function () { pc.style.transform = 'translate(' + ox + 'px,' + oy + 'px) scale(' + zoom + ')'; pct.textContent = Math.round(zoom * 100) + '%'; wrap.classList.toggle('zm', zoom > 1); };
    var setZ = function (z) { zoom = Math.max(1, Math.min(8, z)); if (zoom === 1) ox = oy = 0; tf(); };
    var reset = function () { setZ(1); };
    d.querySelector('.zi').onclick = function () { setZ(zoom * 1.25); };
    d.querySelector('.zo').onclick = function () { setZ(zoom / 1.25); };
    pct.onclick = reset; pct.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reset(); } };
    d.querySelector('.cl').onclick = function () { pw.close(); };
    d.querySelector('.sv').onclick = function () { save(pc); };
    d.addEventListener('wheel', function (e) { e.preventDefault(); setZ(zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12)); }, { passive: false });
    wrap.addEventListener('dblclick', reset);
    d.body.classList.add('peek'); pw.setTimeout(function () { d.body.classList.remove('peek'); }, 2200);
    var dg = null;
    wrap.addEventListener('pointerdown', function (e) { if (zoom > 1) { dg = { x: e.clientX - ox, y: e.clientY - oy }; wrap.classList.add('drag'); wrap.setPointerCapture(e.pointerId); } });
    wrap.addEventListener('pointermove', function (e) { if (dg) { ox = e.clientX - dg.x; oy = e.clientY - dg.y; tf(); } });
    wrap.addEventListener('pointerup', function () { dg = null; wrap.classList.remove('drag'); });
    var lv = d.querySelector('.lv');
    var loop = function () {
      if (!stream || !video || !lv.checked) { raf = 0; return; }
      var sx = video.videoWidth / shot.width;
      pc.getContext('2d').drawImage(video, lsel.x * sx, lsel.y * sx, lsel.w * sx, lsel.h * sx, 0, 0, lsel.w, lsel.h);
      raf = pw.requestAnimationFrame(loop);
    };
    if (lv) {
      lv.onchange = function () { if (lv.checked && !raf) { video.play().catch(function () {}); raf = pw.requestAnimationFrame(loop); } };
      if (liveOn) { lv.checked = true; lv.onchange(); }
    }
    pw.addEventListener('pagehide', function () { pipWin = null; });
  }
  function pinVideo(c) {   // 그림 PIP(동영상 PIP) — 사파리·옛 크롬
    if (!document.pictureInPictureEnabled || !HTMLCanvasElement.prototype.captureStream) return false;
    try {
      var pc = document.createElement('canvas'); pc.width = c.width; pc.height = c.height;
      var x = pc.getContext('2d'); x.drawImage(c, 0, 0);
      var st = pc.captureStream(2); var tick = setInterval(function () { x.drawImage(c, 0, 0); }, 500);
      pipVid = pipVid || document.createElement('video'); pipVid.muted = true; pipVid.playsInline = true; pipVid.srcObject = st;
      pipVid.play().then(function () { return pipVid.requestPictureInPicture(); }).then(function () {
        closeSel(); msg('띄워 두었어요. 다른 프로그램을 열어도 맨 위에 떠 있어요.', 'ok');
        pipVid.addEventListener('leavepictureinpicture', function () { clearInterval(tick); }, { once: true });
      }).catch(function () { clearInterval(tick); pinPopup(c); });
      return true;
    } catch (e) { return false; }
  }
  function pinPopup(c) {   // 맨 위에 떠 있지는 않는 작은 창
    var z = pinSize(c.width, c.height), w = window.open('', 'hjpin' + Date.now(), 'popup,width=' + z.w + ',height=' + z.h);
    if (!w) { alert('작은 창을 열지 못했어요. 브라우저의 팝업 차단을 풀어 주세요.'); return; }
    w.document.write('<!doctype html><meta charset="utf-8"><title>띄운 그림</title><style>html,body{margin:0;height:100%;background:#0E131B}img{width:100%;height:100%;object-fit:contain;display:block}</style><img src="' + c.toDataURL('image/png') + '">');
    w.document.close();
    closeSel(); msg('이 브라우저는 \'늘 맨 위에 떠 있기\'를 지원하지 않아 작은 창으로 열었어요. 크롬·엣지에서는 다른 프로그램 위에도 떠 있어요.');
  }

  /* ---------- 단추·키 ---------- */
  $('#lsGo').onclick = function () { take(0); };
  $('#lsCon').onclick = function () { audio(); connect().then(function (ok) { if (ok) snap(true); }); };
  $('#lsOff').onclick = function () { stop(); msg('연결을 끊었어요.'); };
  [].forEach.call(document.querySelectorAll('[data-wait]'), function (b) { b.onclick = function () { take(+b.dataset.wait); }; });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (timer) { cancelWait(); msg('찍기를 취소했어요.'); }
    else if (!$('#lsZoom').hidden) zoomClose();
    else if (!$('#lsEd').hidden) closeEd();
    else if (!$('#lsSel').hidden) closeSel();
  });
  if (!canShare()) {
    $('#lsGo').disabled = true; [].forEach.call(document.querySelectorAll('[data-wait]'), function (b) { b.disabled = true; });
    $('#lsState').textContent = '이 기기에서는 화면 연결이 안 돼요 · 아래 \'그림 붙여 넣기\'를 쓰세요';
  }
  /* ---------- Win+Shift+S 잇기: 돌아오면 클립보드 그림을 저절로 ---------- */
  var own = null, sig = null, clipOn = false, reading = false, KEY = 'hj-lsclip';
  function cmsg(t) { var st = $('#lsClipSt'); st.textContent = t; st.className = 'ls-state bad'; }
  function canClip() { return !!(navigator.clipboard && navigator.clipboard.read && window.isSecureContext !== false); }
  function sigOf(b) {
    return b.arrayBuffer().then(function (ab) {
      var u = new Uint8Array(ab), h = 2166136261, st = Math.max(1, Math.floor(u.length / 4096));
      for (var i = 0; i < u.length; i += st) { h ^= u[i]; h = Math.imul(h, 16777619); }
      return u.length + ':' + (h >>> 0);
    });
  }
  function readClip() {
    return navigator.clipboard.read().then(function (items) {
      for (var i = 0; i < items.length; i++) {
        var t = items[i].types.filter(function (x) { return x.indexOf('image/') === 0; })[0];
        if (t) return items[i].getType(t);
      }
      return null;
    });
  }
  function clipUi() {
    var st = $('#lsClipSt'), b = $('#lsClipOn');
    if (!st) return;
    if (!canClip()) { st.textContent = '이 브라우저에서는 저절로 가져오기가 안 돼요 · 찍은 뒤 이 창에서 Ctrl+V를 누르세요'; b.hidden = true; return; }
    st.textContent = clipOn ? '✔ 켜짐 · Win+Shift+S로 찍고 이 창으로 돌아오세요' : '꺼져 있어요';
    st.className = 'ls-state' + (clipOn ? ' on' : '');
    b.textContent = clipOn ? '끄기' : '✅ 켜기';
    b.classList.toggle('go', !clipOn);
  }
  function check(baseline) {
    if (!clipOn || reading || document.hidden || !document.hasFocus()) return;
    if (!$('#lsSel').hidden || !$('#lsEd').hidden || !$('#lsZoom').hidden) return;
    reading = true;
    readClip().then(function (b) {
      if (!b) { if (baseline) sig = 'none'; return; }
      return sigOf(b).then(function (g) {
        if (g === sig) return;
        var first = sig === null; sig = g;
        if (baseline || first) return;
        return createImageBitmap(b).then(function (bm) {
          if (own && own.w === bm.width && own.h === bm.height) { own = null; return; }   // 이 쪽에서 복사한 것
          var c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height;
          c.getContext('2d').drawImage(bm, 0, 0);
          shot = c; fromLive = false; sel = { x: 0, y: 0, w: c.width, h: c.height };
          if (MODE === 'zoom') zoomOpen();
          else if (MODE === 'pin') ready(c);
          else { openEd(false); toast('✏️ 방금 찍은 그림이에요 · 글자를 적어 보세요'); }
        });
      });
    }).catch(function (e) {
      if (e && e.name === 'NotAllowedError') { clipOn = false; localStorage.removeItem(KEY); clipUi(); cmsg('클립보드 보기가 막혀 있어요. 주소창 왼쪽 자물쇠 → \'클립보드\'를 허용으로 바꾼 뒤 다시 켜 주세요.', 'bad'); }
    }).then(function () { reading = false; });
  }
  // 띄워 두기: 찍어 온 그림을 쪽 맨 위 판에 보여 주고, 누르면 띄움(PIP는 누름이 있어야 열림)
  function ready(c) {
    var R = $('#lsReady'); if (!R) { openEd(false); return; }
    var rc = $('#lsRc'); rc.width = c.width; rc.height = c.height; rc.getContext('2d').drawImage(c, 0, 0);
    R.hidden = false; R.classList.remove('ls-flash'); void R.offsetWidth; R.classList.add('ls-flash');
    R.scrollIntoView({ block: 'start', behavior: 'smooth' }); $('#lsRPin').focus({ preventScroll: true });
  }
  if ($('#lsRPin')) {
    var useR = function () { var rc = $('#lsRc'), c = document.createElement('canvas'); c.width = rc.width; c.height = rc.height; c.getContext('2d').drawImage(rc, 0, 0); shot = c; fromLive = false; sel = { x: 0, y: 0, w: c.width, h: c.height }; return c; };
    $('#lsRPin').onclick = function () { pin(false, useR()); };
    $('#lsREd').onclick = function () { useR(); openEd(false); };
    $('#lsRX').onclick = function () { $('#lsReady').hidden = true; };
  }
  if ($('#lsClipOn')) {
    $('#lsClipOn').onclick = function () {
      if (clipOn) { clipOn = false; localStorage.removeItem(KEY); clipUi(); return; }
      readClip().then(function (b) {
        clipOn = true; localStorage.setItem(KEY, '1'); clipUi();
        return b ? sigOf(b).then(function (g) { sig = g; }) : (sig = 'none');
      }).catch(function (e) {
        cmsg(e && e.name === 'NotAllowedError' ? '클립보드 보기를 허용해야 쓸 수 있어요. 주소창 왼쪽 자물쇠 → \'클립보드\' → 허용.' : '클립보드를 읽지 못했어요. (' + (e && e.message || e) + ')', 'bad');
      });
    };
    clipOn = canClip() && localStorage.getItem(KEY) === '1';
    clipUi();
    if (clipOn) setTimeout(function () { check(true); }, 300);
    window.addEventListener('focus', function () { setTimeout(check, 250); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(check, 250); });
    setInterval(check, 1200);
  }
  /* ---------- 다른 방법 칸 펼치기 ---------- */
  var tiles = [].slice.call(document.querySelectorAll('.ls-tile'));
  function openPane(k) {
    tiles.forEach(function (t) { t.setAttribute('aria-expanded', t.dataset.pane === k ? 'true' : 'false'); });
    [].forEach.call(document.querySelectorAll('.ls-pane'), function (p) { p.hidden = p.dataset.pane !== k; });
  }
  tiles.forEach(function (t) { t.onclick = function () { openPane(t.getAttribute('aria-expanded') === 'true' ? '' : t.dataset.pane); }; });
  window.LSTEST = { useCanvas: function (c) { shot = c; fromLive = false; sel = null; openSel(); } };
})();
