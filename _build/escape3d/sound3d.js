/* 3D판 소리: 효과음을 키우는 공통 출구 + 직접 만든 배경음악(류트풍) + 친구 말소리(또르르) + 발소리. 바깥 소리 파일 없음 */
var SND3 = (function () {
  var C = null, vol = .4, vg, out, mus, vo, vv, vin, SRC = null, ptok = 0, bufs = {}, dk = 0, dt = null, on = true, bgm = true, tm = null, step = 0, next = 0, W = null;
  try { bgm = localStorage.getItem('hj-escape-bgm') !== '0' } catch (e) {}
  try { var v0 = parseFloat(localStorage.getItem('hj-escape-vol')); if (v0 >= 0 && v0 <= 1) vol = v0 } catch (e) {}
  /* 아이폰·아이패드: 무음 스위치가 켜져 있어도 게임 소리가 나게(지원하는 기기만) */
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch (e) {}
  /* 크기: 효과음 SFX · 음악 MUS(말하는 동안은 MUS × .35) */
  var SFX = 1.6, MUS = .3; function vvol() { return Math.min(.8, vol * 1.5) }
  function duck(v) { dk = v; clearTimeout(dt); sync() }
  function bus(a) {
    if (C === a) return out; C = a; var k = a.createDynamicsCompressor(); k.threshold.value = -16; k.ratio.value = 8; k.attack.value = .002;
    /* 크게 키우되 찢어지지 않게: 부드러운 한계(tanh) 뒤에 사용자 음량 */
    var ws = a.createWaveShaper(), cv = new Float32Array(2049); for (var i = 0; i < 2049; i++) cv[i] = Math.tanh((i / 1024 - 1) * 2.2) / Math.tanh(2.2); ws.curve = cv; vg = a.createGain(); vg.gain.value = vol; k.connect(ws); ws.connect(vg); vg.connect(a.destination);
    out = a.createGain(); out.gain.value = SFX; out.connect(k);
    /* 말소리는 효과음·음악과 따로 — 음량 막대보다 1.5배 크게(80%까지) */
    var w2 = a.createWaveShaper(); w2.curve = cv; vo = a.createGain(); vo.gain.value = 9; vv = a.createGain(); vv.gain.value = vvol(); vo.connect(w2); vin = w2; w2.connect(vv); vv.connect(a.destination); mus = a.createGain(); mus.gain.value = 0; mus.connect(k); sync(); return out;
  }
  function pluck(f, t, v, d) { [[1, 'triangle', 1], [2, 'sine', .35], [3, 'sine', .12]].forEach(function (h) { var o = C.createOscillator(), g = C.createGain(); o.type = h[1]; o.frequency.value = f * h[0]; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v * h[2], t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d / h[0]); o.connect(g); g.connect(mus); o.start(t); o.stop(t + d + .05) }) }
  var hz = function (n) { return 440 * Math.pow(2, (n - 69) / 12) };
  /* 라 도리안 여덟 마디: 화음 뜯기 + 가락 */
  var CH = [[50, 57, 62, 65], [48, 55, 60, 64], [46, 53, 58, 62], [45, 52, 57, 61], [50, 57, 62, 65], [53, 60, 65, 69], [43, 50, 58, 62], [45, 52, 57, 61]],
    ME = [74, 0, 77, 76, 74, 0, 72, 0, 76, 0, 72, 0, 70, 0, 74, 72, 69, 0, 0, 0, 73, 0, 76, 0, 77, 0, 81, 79, 77, 76, 77, 0, 74, 0, 70, 0, 69, 0, 0, 0], PT = [0, 2, 1, 3, 2, 1];
  var BT = .29;
  function tick() { if (!C || C.state !== 'running') return; if (next < C.currentTime) next = C.currentTime + .08; while (next < C.currentTime + .5) { var bar = Math.floor(step / 6) % 8, i = step % 6; pluck(hz(CH[bar][PT[i]]), next, i ? .1 : .17, 1.5); var m = MEL[bar * 6 + i]; if (m && Math.floor(step / 48) % 2) pluck(hz(m), next, .17, 1.3); next += BT; step++ } }
  var MEL = []; CH.forEach(function (_, b) { for (var i = 0; i < 6; i++) MEL.push(i === 5 || i === 1 ? 0 : ME[(b * 5 + i) % ME.length] || 0) });
  function sync() {
    if (!C) return; var play = on && bgm && !document.hidden; out.gain.value = on ? SFX : 0; mus.gain.cancelScheduledValues(C.currentTime); mus.gain.setTargetAtTime(play ? MUS * (dk ? .35 : 1) : 0, C.currentTime, .12);
    if (play && !tm) { next = 0; tm = setInterval(tick, 120); tick() } if (!play && tm) { clearInterval(tm); tm = null }
  }
  document.addEventListener('visibilitychange', sync);
  /* 기기가 소리를 멈췄으면(전화·다른 앱) 다음에 누를 때 다시 켬 */
  document.addEventListener('click', function () { if (C && C.state !== 'running') C.resume().then(sync, function () {}) }, true);
  function osc(type, f, f2, t, d, v, to) { var o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.linearRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(to || out); o.start(t); o.stop(t + d + .02) }
  var VB = null; function hush() { ptok++; if (SRC) { SRC.onended = null; try { SRC.stop() } catch (e) {} SRC = null; duck(0) } clearInterval(W); W = null; if (VB) { VB.disconnect(); VB = null } }
  return {
    bus: bus, hush: hush, duck: duck,
    /* 한국어 음성: 기기 음성은 원래 작으므로 막대 40이면 최대로 */
    tts: function () { return Math.min(1, vol * 2.5) },
    set: function (v) { on = v; if (!v) hush(); sync() },
    /* 미리 녹음한 자연스러운 목소리(window.V3V = {'누구:글자만': mp3 base64}) — 있으면 틀고 true */
    play: function (w, text, cb) {
      var k = w + ':' + text.replace(/[^가-힣A-Za-z0-9]/g, ''), V = window.V3V || {}; if (!C || !on) return false; if (!V[k]) { (window.V3MISS = window.V3MISS || []).push(k); return false }
      hush(); var me = ptok, go = function (b) { bufs[k] = b; if (me !== ptok || !on) return; SRC = C.createBufferSource(); SRC.buffer = b; SRC.connect(vin); SRC.onended = function () { SRC = null; duck(0); cb && cb() }; duck(1); SRC.start(); (window.V3HIT = window.V3HIT || []).push(k) };
      if (bufs[k]) go(bufs[k]); else { var s = atob(V[k]), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); C.decodeAudioData(u.buffer, go, function () { if (me === ptok && cb) cb() }) } return true;
    },
    /* 말소리: 한국어 목소리가 없을 때 글자마다 짧은 소리 — 마법사 높게, 기사 낮게, 성주 목소리는 더 낮게 */
    say: function (w, n) {
      hush(); if (!C || !on) return; n = Math.min(n, 60);
      /* 소리 장치가 켜진 다음, 조금 앞서 한꺼번에 예약 — 느린 기기에서도 빠지지 않게 */
      var go = function () { hush(); if (!on) return; var v = VB = C.createGain(); v.connect(vo); duck(1); dt = setTimeout(function () { duck(0) }, n * 88 + 350); for (var k = 0; k < n; k++) { if (k % 6 === 5) continue; var b = w === 'tori' ? 620 : w === 'momo' ? 340 : 440, f = b * (1 + (Math.random() - .5) * .35); osc('triangle', f, f * 1.12, C.currentTime + .15 + k * .088, .075, .08, v) } };
      if (C.state === 'running' && C.currentTime > .1) go(); else W = setInterval(function () { if (C.state === 'running' && C.currentTime > .1) go() }, 60);
    },
    foot: function (m) { if (!C || !on || C.state !== 'running') return; var t = C.currentTime; osc('triangle', m ? 150 : 190, 60, t, .06, m ? .05 : .035); if (m) osc('square', 1900, 1500, t, .02, .004) },
    vol: function (v) { if (v == null) return vol; vol = v; if (vg) { vg.gain.setTargetAtTime(v, C.currentTime, .02); vv.gain.setTargetAtTime(vvol(), C.currentTime, .02) } try { localStorage.setItem('hj-escape-vol', v) } catch (e) {} },
    ding: function () { if (C && on && C.state === 'running') { osc('triangle', 784, 784, C.currentTime + .03, .16, .1); osc('triangle', 1047, 1047, C.currentTime + .16, .22, .1) } },
    bgm: function (v) { if (v == null) return bgm; bgm = v; try { localStorage.setItem('hj-escape-bgm', v ? '1' : '0') } catch (e) {} sync() }
  };
})();
