/* 소리: 모두 이 기기에서 만든 소리(Web Audio). 처음 누른 뒤에만 남. window.RS */
var RS = (function () {
  var C, out, eng, g1, vol = .4, mus = true, tm, st = 0, nx = 0;
  try { var v = parseFloat(localStorage.getItem('hj-race-vol')); if (v >= 0 && v <= 1) vol = v; mus = localStorage.getItem('hj-race-mus') !== '0' } catch (e) {}
  function on() {
    if (C) { if (C.state === 'suspended') C.resume(); return }
    var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    C = new A(); out = C.createGain(); out.gain.value = vol; var k = C.createDynamicsCompressor(); out.connect(k); k.connect(C.destination);
    g1 = C.createGain(); g1.gain.value = 0; var f = C.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; eng = [C.createOscillator(), C.createOscillator()];
    eng[0].type = 'sawtooth'; eng[1].type = 'triangle'; eng.forEach(function (o) { o.connect(f); o.start() }); f.connect(g1); g1.connect(out);
  }
  function note(f, t, d, v, ty, to) { if (!C) return; t += C.currentTime; var o = C.createOscillator(), g = C.createGain(); o.type = ty || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05) }
  function noise(d, v, f0, f1) { if (!C) return; var n = C.sampleRate * d, b = C.createBuffer(1, n, C.sampleRate), a = b.getChannelData(0), i; for (i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); var s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(f0, C.currentTime); f.frequency.exponentialRampToValueAtTime(f1, C.currentTime + d); g.gain.value = v; s.connect(f); f.connect(g); g.connect(out); s.start() }
  var BA = [48, 48, 53, 53, 45, 45, 55, 55], ME = [72, 76, 79, 76, 77, 81, 79, 0, 72, 76, 79, 84, 83, 79, 74, 0];
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12) }
  function tick() { if (!C || !mus) return; while (nx < C.currentTime + .3) { var d = nx - C.currentTime, b = BA[(st >> 3) % 8]; if (d >= 0) { if (st % 2 === 0) note(hz(b - (st % 4 ? 0 : 12)), d, .16, .1, 'triangle'); if (st % 2) note(hz(b + 12 + [0, 4, 7, 4][(st >> 1) % 4]), d, .1, .028, 'triangle'); var m = ME[(st >> 2) % 16]; if (m && st % 4 === 0) note(hz(m), d, .26, .045, 'triangle') } st++; nx += .14 } }
  return {
    on: on, vol: function (v) { if (v === undefined) return vol; vol = v; try { localStorage.setItem('hj-race-vol', v) } catch (e) {} if (out) out.gain.setTargetAtTime(v, C.currentTime, .03) },
    music: function (v) { if (v === undefined) return mus; mus = v; try { localStorage.setItem('hj-race-mus', v ? '1' : '0') } catch (e) {} },
    play: function () { clearInterval(tm); if (C) { nx = C.currentTime + .05; st = 0; tm = setInterval(tick, 90) } }, stop: function () { clearInterval(tm); if (g1) g1.gain.setTargetAtTime(0, C.currentTime, .1) },
    engine: function (v, boost) { if (!C) return; var t = C.currentTime; g1.gain.setTargetAtTime(v > .02 ? .035 + v * .035 : 0, t, .08); eng[0].frequency.setTargetAtTime(48 + v * 62, t, .1); eng[1].frequency.setTargetAtTime(97 + v * 124 + (boost ? 25 : 0), t, .1) },
    beep: function (hi) { note(hi ? 880 : 440, 0, hi ? .6 : .22, .3, 'triangle') }, ok: function () { [659, 784, 1047].forEach(function (f, i) { note(f, i * .08, .3, .2, 'triangle') }); noise(.7, .22, 500, 2600) },
    no: function () { note(240, 0, .28, .22, 'triangle', 150); noise(.45, .12, 900, 260) }, lane: function () { noise(.14, .05, 700, 1200) }, boost: function () { noise(.55, .16, 400, 2200) },
    fin: function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { note(f, i * .13, .4, .2, 'triangle') }) }
  };
})();
